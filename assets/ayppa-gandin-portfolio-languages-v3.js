// Interface copy only; registered names, files, numbers and sources remain intact.
import { gandinMobileText, gandinMobileLocales } from './ayppa-gandin-mobile-languages-v1.js?v=gandin-cabecalho-idiomas-mobile-v1';
export const portfolioMobileLocales = gandinMobileLocales;
const rows = [
 ['CURADORIA CONSTRUTORAS','DEVELOPER CURATION','CURADURÍA DE CONSTRUCTORAS','SÉLECTION DE PROMOTEURS','BAUTRÄGER-AUSWAHL','SELEZIONE COSTRUTTORI','مختارات المطورين العقاريين','ПОДБОРКА ЗАСТРОЙЩИКОВ'],
 ['Escolha o card da construtora para explorar seus empreendimentos e depois as unidades.','Choose the developer card to explore its developments and then the units.','Elija la tarjeta de la constructora para explorar sus proyectos y después las unidades.','Choisissez la carte du promoteur pour découvrir ses projets, puis les unités.','Wählen Sie die Bauträger-Karte, um die Projekte und anschließend die Einheiten zu erkunden.','Scegli la scheda del costruttore per esplorare i suoi progetti e poi le unità.','اختر بطاقة المطور لاستكشاف مشاريعه ثم الوحدات.','Выберите карточку застройщика, чтобы посмотреть его проекты, а затем объекты.'],
 ['VER EMPREENDIMENTOS','VIEW DEVELOPMENTS','VER PROYECTOS','VOIR LES PROJETS','PROJEKTE ANSEHEN','VEDI PROGETTI','عرض المشاريع','ПОСМОТРЕТЬ ПРОЕКТЫ'],
 ['Ver empreendimentos de','View developments by','Ver proyectos de','Voir les projets de','Projekte ansehen von','Vedi i progetti di','عرض مشاريع','Посмотреть проекты'],
 ['empreendimento','development','proyecto','projet','Projekt','progetto','مشروع','проект'],
 ['empreendimentos','developments','proyectos','projets','Projekte','progetti','مشاريع','проектов'],
 ['SUA PRÓXIMA DESCOBERTA','YOUR NEXT DISCOVERY','SU PRÓXIMO DESCUBRIMIENTO','VOTRE PROCHAINE DÉCOUVERTE','IHRE NÄCHSTE ENTDECKUNG','LA TUA PROSSIMA SCOPERTA','اكتشافك القادم','ВАШЕ СЛЕДУЮЩЕЕ ОТКРЫТИЕ'],
 ['Apresentação da construtora selecionada','Selected developer presentation','Presentación de la constructora seleccionada','Présentation du promoteur sélectionné','Vorstellung des ausgewählten Bauträgers','Presentazione del costruttore selezionato','عرض المطور المختار','Презентация выбранного застройщика'],
 ['empreendimento no catálogo','development in the catalogue','proyecto en el catálogo','projet au catalogue','Projekt im Katalog','progetto nel catalogo','مشروع في الكتالوج','проект в каталоге'],
 ['empreendimentos no catálogo','developments in the catalogue','proyectos en el catálogo','projets au catalogue','Projekte im Katalog','progetti nel catalogo','مشاريع في الكتالوج','проектов в каталоге'],
 ['Conheça os empreendimentos desta construtora, compare as unidades e siga para a loja com a sua seleção.','Explore this developer’s developments, compare the units and continue to the store with your selection.','Conozca los proyectos de esta constructora, compare las unidades y siga a la tienda con su selección.','Découvrez les projets de ce promoteur, comparez les unités et poursuivez vers la boutique avec votre sélection.','Entdecken Sie die Projekte dieses Bauträgers, vergleichen Sie die Einheiten und gehen Sie mit Ihrer Auswahl zum Shop.','Scopri i progetti di questo costruttore, confronta le unità e prosegui al negozio con la tua selezione.','اكتشف مشاريع هذا المطور وقارن الوحدات ثم انتقل إلى المتجر باختياراتك.','Познакомьтесь с проектами этого застройщика, сравните объекты и перейдите в магазин с выбранными вариантами.'],
 ['Próximos passos da curadoria','Next curation steps','Próximos pasos de la curaduría','Prochaines étapes de la sélection','Nächste Schritte der Auswahl','Prossimi passi della selezione','الخطوات التالية للاختيار','Следующие шаги подбора'],
 ['Loja da construtora','Developer store','Tienda de la constructora','Boutique du promoteur','Bauträger-Shop','Negozio del costruttore','متجر المطور العقاري','Магазин застройщика'],
 ['Catálogo • disponibilidade a confirmar','Catalogue • availability to be confirmed','Catálogo • disponibilidad por confirmar','Catalogue • disponibilité à confirmer','Katalog • Verfügbarkeit zu bestätigen','Catalogo • disponibilità da confermare','الكتالوج • يجب تأكيد التوفر','Каталог • наличие уточняется'],
 ['Imagem do empreendimento a cadastrar','Development image to be added','Imagen del proyecto por registrar','Image du projet à ajouter','Projektbild noch hinzuzufügen','Immagine del progetto da aggiungere','صورة المشروع ستُضاف','Изображение проекта будет добавлено'],
 ['Curadoria','Curation','Curaduría','Sélection','Auswahl','Selezione','المختارات','Подборка'],
];
const translations = new Map(rows.map(row => [row[0], row]));
export function portfolioMobileText(locale, value, enabled = true) {
 if (!enabled || typeof value !== 'string') return value;
 const index = portfolioMobileLocales.indexOf(locale);
 if (index < 1) return value;
 const key = value.trim(), row = translations.get(key);
 if (row) return value.replace(key, row[index]);
 const heading = key.match(/^(.*?) • CURADORIA \|(?: PORTFÓLIO)?$/);
 if (heading) return value.replace(key, heading[1] + ' • ' + gandinMobileText(locale, 'CURADORIA') + ' |' + (key.endsWith('PORTFÓLIO') ? ' ' + gandinMobileText(locale, 'PORTFÓLIO') : ''));
 const steps = key.match(/^←\s*(Voltar à página)$/);
 if (steps) return value.replace(key, '← ' + gandinMobileText(locale, steps[1]));
 return gandinMobileText(locale, value);
}
