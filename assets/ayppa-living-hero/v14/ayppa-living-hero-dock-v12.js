/* V12 privada: move o portal nativo inteiro, sem clonar botões/eventos nem conectar serviços. */
(function(){
  'use strict';
  if(window.__AYPPA_LIVING_DOCK_V12__)return;
  var stopped=false,portal=null,dock=null,placeholder=null,originalParent=null;
  var oldPortalAttr=null,oldDockAttr=null,home=null,lastReason=null;
  var opening=false,transitionTimer=null;
  var api=window.__AYPPA_LIVING_HERO_EXPANDED__;
  var savedOpen=api&&api.open,wrappedOpen=null;
  function restoreAttr(node,key,value){if(!node)return;if(value===null)node.removeAttribute(key);else node.setAttribute(key,value);}
  function restore(){
    opening=false;
    if(transitionTimer!==null){clearTimeout(transitionTimer);transitionTimer=null;}
    if(portal){
      if(placeholder&&placeholder.parentNode)placeholder.parentNode.insertBefore(portal,placeholder);
      else if(originalParent&&originalParent.isConnected)originalParent.appendChild(portal);
      restoreAttr(portal,'data-living-dock-portal',oldPortalAttr);
      restoreAttr(dock,'data-living-expanded-dock',oldDockAttr);
    }
    if(placeholder)placeholder.remove();
    portal=dock=placeholder=originalParent=home=null;
  }
  function prepare(){
    if(stopped||location.pathname!=='/crm')return false;
    if(portal&&portal.isConnected)return true;
    var nextHome=document.querySelector('.cv-home');
    var nextDock=document.querySelector('.ayppa-utility-dock[data-ayppa-floating-v1="true"]');
    if(!nextHome||!nextDock){lastReason='missing-native-controls';return false;}
    var parent=nextDock.parentElement;
    // O container conserva o listener React do portal e toda a ancestralidade dos botões.
    if(!parent||parent.parentElement!==document.body||parent.children.length!==1||parent.firstElementChild!==nextDock){lastReason='unsupported-native-portal';return false;}
    if(parent.inert||nextDock.inert||parent.closest('[inert]')){lastReason='native-portal-already-inert';return false;}
    portal=parent;dock=nextDock;home=nextHome;originalParent=parent.parentNode;
    oldPortalAttr=portal.getAttribute('data-living-dock-portal');oldDockAttr=dock.getAttribute('data-living-expanded-dock');
    placeholder=document.createComment('ayppa-v12-native-portal-position');originalParent.insertBefore(placeholder,portal);
    portal.setAttribute('data-living-dock-portal','v12');dock.setAttribute('data-living-expanded-dock','v12');
    opening=true;home.appendChild(portal);lastReason=null;return true;
  }
  function afterTransition(){
    if(stopped||opening)return;
    var expanded=!!(api&&api.getStatus().expanded);
    if(!expanded||!home||!home.isConnected||location.pathname!=='/crm')restore();
  }
  function captureClick(event){
    var target=event.target instanceof Element?event.target:null;if(!target)return;
    if(target.closest('.living-expand-hitbox')&&api&&!api.getStatus().expanded){
      prepare();
      // Microtasks podem rodar entre listeners do mesmo clique: aguardar o handler nativo.
      transitionTimer=setTimeout(function(){transitionTimer=null;opening=false;afterTransition();},0);
    }
    else if(target.closest('.living-expanded-close,.cv-entry-actions a'))restore();
  }
  if(savedOpen){
    wrappedOpen=function(){prepare();var result;try{result=savedOpen.apply(api,arguments);}catch(error){restore();throw error;}opening=false;afterTransition();return result;};
    api.open=wrappedOpen;
  }
  var observer=new MutationObserver(afterTransition);
  observer.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['data-living-expanded-home']});
  document.addEventListener('click',captureClick,true);
  window.addEventListener('popstate',restore,true);window.addEventListener('hashchange',restore,true);
  window.__AYPPA_LIVING_DOCK_V12__={
    getStatus:function(){return{version:'v12',moved:!!portal,portalEventRootPreserved:true,nativeButtonsCloned:false,reason:lastReason,backendWrites:false,servicesTested:false};},
    destroy:function(){stopped=true;observer.disconnect();document.removeEventListener('click',captureClick,true);window.removeEventListener('popstate',restore,true);window.removeEventListener('hashchange',restore,true);restore();if(api&&api.open===wrappedOpen)api.open=savedOpen;delete window.__AYPPA_LIVING_DOCK_V12__;}
  };
})();
