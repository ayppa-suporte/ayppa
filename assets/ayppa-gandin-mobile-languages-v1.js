// Interface copy only. Registered development names, counts, files and sources stay intact.
import { galleryMobileText, galleryMobileLocales } from './ayppa-gallery-mobile-languages-v1.js?v=galeria-idiomas-mobile-v1';
export const gandinMobileLocales = galleryMobileLocales;
const rows = [
 ['CURADORIA','CURATION','CURADURÍA','SÉLECTION','AUSWAHL','SELEZIONE','المختارات','ПОДБОРКА'],
 ['CONSTRUTORAS','DEVELOPERS','CONSTRUCTORAS','PROMOTEURS','BAUTRÄGER','COSTRUTTORI','المطورون العقاريون','ЗАСТРОЙЩИКИ'],
 ['PORTFÓLIO','PORTFOLIO','PORTAFOLIO','PORTEFEUILLE','PORTFOLIO','PORTAFOGLIO','المحفظة','ПОРТФОЛИО'],
 ['Empreendimentos','Developments','Proyectos','Projets','Projekte','Progetti','المشاريع','Проекты'],
 ['empreendimento no portfólio','development in the portfolio','proyecto en el portafolio','projet dans le portefeuille','Projekt im Portfolio','progetto nel portafoglio','مشروع في المحفظة','проект в портфолио'],
 ['empreendimentos no portfólio','developments in the portfolio','proyectos en el portafolio','projets dans le portefeuille','Projekte im Portfolio','progetti nel portafoglio','مشاريع في المحفظة','проектов в портфолио'],
 ['escolha para explorar as unidades','choose one to explore the units','elija para explorar las unidades','choisissez pour découvrir les unités','auswählen, um die Einheiten zu entdecken','scegli per esplorare le unità','اختر لاستكشاف الوحدات','выберите проект, чтобы посмотреть объекты'],
 ['Voltar à página','Back to page','Volver a la página','Retour à la page','Zurück zur Seite','Torna alla pagina','العودة إلى الصفحة','Вернуться на страницу'],
 ['Mapa da construtora','Developer map','Mapa de la constructora','Carte du promoteur','Bauträger-Karte','Mappa del costruttore','خريطة المطور العقاري','Карта застройщика'],
 ['1. Escolha o empreendimento • 2. Explore suas unidades','1. Choose a development • 2. Explore its units','1. Elija el proyecto • 2. Explore sus unidades','1. Choisissez un projet • 2. Découvrez ses unités','1. Projekt auswählen • 2. Einheiten entdecken','1. Scegli il progetto • 2. Esplora le sue unità','1. اختر المشروع • 2. استكشف وحداته','1. Выберите проект • 2. Посмотрите его объекты'],
 ['Buscar empreendimento','Search developments','Buscar proyecto','Rechercher un projet','Projekt suchen','Cerca progetto','البحث عن مشروع','Поиск проекта'],
 ['Nome ou cidade','Name or city','Nombre o ciudad','Nom ou ville','Name oder Stadt','Nome o città','الاسم أو المدينة','Название или город'],
 ['VER UNIDADES','VIEW UNITS','VER UNIDADES','VOIR LES UNITÉS','EINHEITEN ANSEHEN','VEDI UNITÀ','عرض الوحدات','СМОТРЕТЬ ОБЪЕКТЫ'],
 ['Ver unidades de','View units in','Ver unidades de','Voir les unités de','Einheiten ansehen in','Vedi le unità di','عرض وحدات','Посмотреть объекты в'],
 ['unidade','unit','unidad','unité','Einheit','unità','وحدة','объект'],
 ['unidades','units','unidades','unités','Einheiten','unità','وحدات','объектов'],
 ['Nenhum empreendimento encontrado','No developments found','No se encontraron proyectos','Aucun projet trouvé','Keine Projekte gefunden','Nessun progetto trovato','لم يتم العثور على مشاريع','Проекты не найдены'],
 ['Portfólio em curadoria','Portfolio under curation','Portafolio en curaduría','Portefeuille en cours de sélection','Portfolio in Auswahl','Portafoglio in selezione','المحفظة قيد الاختيار','Портфолио формируется'],
 ['Tente outro nome ou cidade.','Try another name or city.','Pruebe otro nombre o ciudad.','Essayez un autre nom ou une autre ville.','Versuchen Sie einen anderen Namen oder eine andere Stadt.','Prova un altro nome o città.','جرّب اسمًا أو مدينة أخرى.','Попробуйте другое название или город.'],
 ['Os empreendimentos aparecerão aqui após seu cadastro e liberação para divulgação.','Developments will appear here after registration and approval for publication.','Los proyectos aparecerán aquí tras su registro y autorización para difusión.','Les projets apparaîtront ici après leur inscription et autorisation de publication.','Projekte erscheinen hier nach Registrierung und Freigabe zur Veröffentlichung.','I progetti appariranno qui dopo la registrazione e l’autorizzazione alla pubblicazione.','ستظهر المشاريع هنا بعد تسجيلها والموافقة على نشرها.','Проекты появятся здесь после регистрации и разрешения на публикацию.'],
 ['Limpar busca','Clear search','Limpiar búsqueda','Effacer la recherche','Suche löschen','Cancella ricerca','مسح البحث','Очистить поиск'],
 ['Imagem específica a cadastrar','Specific image to be added','Imagen específica por registrar','Image spécifique à ajouter','Spezifisches Bild noch hinzuzufügen','Immagine specifica da aggiungere','صورة محددة ستُضاف','Изображение будет добавлено'],
 ['Imagem específica não anexada','Specific image not attached','Imagen específica no adjunta','Image spécifique non jointe','Spezifisches Bild nicht angehängt','Immagine specifica non allegata','لم تُرفق صورة محددة','Изображение не прикреплено'],
 ['Imagem específica','Specific image','Imagen específica','Image spécifique','Spezifisches Bild','Immagine specifica','الصورة المحددة','Изображение'],
 ['não anexada','not attached','no adjunta','non jointe','nicht angehängt','non allegata','غير مرفقة','не прикреплено'],
 ['indisponível neste navegador','unavailable in this browser','no disponible en este navegador','indisponible dans ce navigateur','in diesem Browser nicht verfügbar','non disponibile in questo browser','غير متاحة في هذا المتصفح','недоступно в этом браузере'],
 ['Área comum do empreendimento','Development common area','Área común del proyecto','Parties communes du projet','Gemeinschaftsbereich des Projekts','Area comune del progetto','المساحة المشتركة للمشروع','Общая зона проекта'],
 ['Perspectiva','Rendering','Perspectiva','Perspective','Visualisierung','Prospettiva','تصور','Визуализация'],
 ['© 2026 Todos os direitos reservados.','© 2026 All rights reserved.','© 2026 Todos los derechos reservados.','© 2026 Tous droits réservés.','© 2026 Alle Rechte vorbehalten.','© 2026 Tutti i diritti riservati.','© 2026 جميع الحقوق محفوظة.','© 2026 Все права защищены.'],
];
const translations = new Map(rows.map(row => [row[0], row]));
export function gandinMobileText(locale, value, enabled = true) {
 if (!enabled || typeof value !== 'string') return value;
 const index = gandinMobileLocales.indexOf(locale);
 if (index < 1) return value;
 const key = value.trim(), row = translations.get(key);
 if (row) return value.replace(key, row[index]);
 if (value.includes(' • ')) return value.split(' • ').map(part => gandinMobileText(locale, part)).join(' • ');
 const unit = key.match(/^Unidade\s+(.+)$/);
 if (unit) return value.replace(key, galleryMobileText(locale, 'Unidade') + ' ' + unit[1]);
 return galleryMobileText(locale, value);
}
