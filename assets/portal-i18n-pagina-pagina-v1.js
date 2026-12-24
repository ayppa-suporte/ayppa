// PORTAL-TRADUCAO-CONSOLIDADA-v5: uma camada complementar; dados e React preservados.
(()=>{"use strict";
const ROWS=[["EMPREENDIMENTO + UNIDADES", "DEVELOPMENT + UNITS", "PROYECTO + UNIDADES", "PROJET + UNITÉS", "BAUPROJEKT + EINHEITEN", "PROGETTO + UNITÀ", "المشروع + الوحدات", "ПРОЕКТ + ОБЪЕКТЫ"], ["Construtoras", "Developers", "Constructoras", "Promoteurs", "Bauträger", "Costruttori", "المطورون العقاريون", "Застройщики"], ["Portfólio", "Portfolio", "Portafolio", "Portefeuille", "Portfolio", "Portafoglio", "المحفظة", "Портфолио"], ["Empreendimento", "Development", "Proyecto", "Projet", "Bauprojekt", "Progetto", "المشروع", "Проект"], ["Unidades", "Units", "Unidades", "Unités", "Einheiten", "Unità", "الوحدات", "Объекты"], ["Loja oficial da Gandin", "Official Gandin store", "Tienda oficial de Gandin", "Boutique officielle Gandin", "Offizieller Gandin-Shop", "Negozio ufficiale Gandin", "متجر Gandin الرسمي", "Официальный магазин Gandin"], ["Retorno", "Back", "Volver", "Retour", "Zurück", "Indietro", "رجوع", "Назад"], ["Fotos", "Photos", "Fotos", "Photos", "Fotos", "Foto", "الصور", "Фото"], ["Tour", "Tour", "Tour", "Visite", "Tour", "Tour", "جولة", "Тур"], ["Tabela Vendas", "Sales table", "Tabla de ventas", "Tableau des ventes", "Verkaufstabelle", "Tabella vendite", "جدول المبيعات", "Таблица продаж"], ["PLATAFORMA", "PLATFORM", "PLATAFORMA", "PLATEFORME", "PLATTFORM", "PIATTAFORMA", "المنصة", "ПЛАТФОРМА"], ["AYPPA OFICIAL", "OFFICIAL AYPPA", "AYPPA OFICIAL", "AYPPA OFFICIEL", "OFFIZIELLES AYPPA", "AYPPA UFFICIALE", "AYPPA الرسمية", "ОФИЦИАЛЬНЫЙ AYPPA"], ["Identidade institucional AYPPA", "AYPPA institutional identity", "Identidad institucional AYPPA", "Identité institutionnelle AYPPA", "Institutionelle Identität von AYPPA", "Identità istituzionale AYPPA", "الهوية المؤسسية لـ AYPPA", "Корпоративная идентичность AYPPA"], ["Buscar imóveis", "Search properties", "Buscar inmuebles", "Rechercher des biens", "Immobilien suchen", "Cerca immobili", "البحث عن عقارات", "Поиск недвижимости"], ["Notificações de novos lançamentos", "New development notifications", "Notificaciones de nuevos proyectos", "Notifications de nouveaux projets", "Benachrichtigungen zu neuen Projekten", "Notifiche di nuovi progetti", "إشعارات المشاريع الجديدة", "Уведомления о новых проектах"], ["Perfil visitante", "Visitor profile", "Perfil de visitante", "Profil visiteur", "Besucherprofil", "Profilo visitatore", "ملف الزائر", "Профиль посетителя"], ["Caminho da curadoria", "Curation navigation", "Navegación de la curaduría", "Navigation de la sélection", "Navigation der Auswahl", "Navigazione della selezione", "مسار المحتوى المختار", "Навигация по подборке"], ["Conteúdo do empreendimento", "Development content", "Contenido del proyecto", "Contenu du projet", "Projektinhalte", "Contenuti del progetto", "محتوى المشروع", "Материалы проекта"], ["Imagem grande do empreendimento", "Large development image", "Imagen grande del proyecto", "Grande image du projet", "Großes Projektbild", "Immagine grande del progetto", "صورة كبيرة للمشروع", "Большое изображение проекта"], ["Identificação do empreendimento", "Development identification", "Identificación del proyecto", "Identification du projet", "Projektidentifikation", "Identificazione del progetto", "تعريف المشروع", "Информация о проекте"], ["Selo oficial do empreendimento", "Official development mark", "Sello oficial del proyecto", "Marque officielle du projet", "Offizielles Projektzeichen", "Marchio ufficiale del progetto", "العلامة الرسمية للمشروع", "Официальный знак проекта"], ["Foto anterior do empreendimento", "Previous development photo", "Foto anterior del proyecto", "Photo précédente du projet", "Vorheriges Projektfoto", "Foto precedente del progetto", "الصورة السابقة للمشروع", "Предыдущее фото проекта"], ["Próxima foto do empreendimento", "Next development photo", "Siguiente foto del proyecto", "Photo suivante du projet", "Nächstes Projektfoto", "Foto successiva del progetto", "الصورة التالية للمشروع", "Следующее фото проекта"], ["Fotos do empreendimento", "Development photos", "Fotos del proyecto", "Photos du projet", "Projektfotos", "Foto del progetto", "صور المشروع", "Фото проекта"], ["Selecione uma ou mais fotos para compartilhar.", "Select one or more photos to share.", "Seleccione una o más fotos para compartir.", "Sélectionnez une ou plusieurs photos à partager.", "Wählen Sie ein oder mehrere Fotos zum Teilen aus.", "Seleziona una o più foto da condividere.", "اختر صورة أو أكثر للمشاركة.", "Выберите одно или несколько фото для отправки."], ["selecionadas", "selected", "seleccionadas", "sélectionnées", "ausgewählt", "selezionate", "محددة", "выбрано"], ["Mídia do empreendimento", "Development media", "Medios del proyecto", "Médias du projet", "Projektmedien", "Media del progetto", "وسائط المشروع", "Медиа проекта"], ["Mídia e curadoria", "Media and curation", "Medios y curaduría", "Médias et sélection", "Medien und Auswahl", "Media e selezione", "الوسائط والمحتوى المختار", "Медиа и подборка"], ["Ver informações", "View information", "Ver información", "Voir les informations", "Informationen ansehen", "Visualizza informazioni", "عرض المعلومات", "Просмотреть информацию"], ["Informações do empreendimento", "Development information", "Información del proyecto", "Informations sur le projet", "Projektinformationen", "Informazioni sul progetto", "معلومات المشروع", "Информация о проекте"], ["Informações • Villa Maiorca", "Information • Villa Maiorca", "Información • Villa Maiorca", "Informations • Villa Maiorca", "Informationen • Villa Maiorca", "Informazioni • Villa Maiorca", "المعلومات • Villa Maiorca", "Информация • Villa Maiorca"], ["O empreendimento", "The development", "El proyecto", "Le projet", "Das Bauprojekt", "Il progetto", "المشروع", "Проект"], ["Lazer e rooftop", "Amenities and rooftop", "Ocio y azotea", "Loisirs et rooftop", "Freizeit und Dachterrasse", "Servizi e selezione", "المرافق والسطح", "Досуг и терраса на крыше"], ["Características da residência", "Residence features", "Características de la vivienda", "Caractéristiques du logement", "Wohnungsmerkmale", "Caratteristiche della residenza", "خصائص المسكن", "Характеристики жилья"], ["Informações documentais", "Document information", "Información documental", "Informations documentaires", "Dokumenteninformationen", "Informazioni documentali", "معلومات المستندات", "Информация о документах"], ["Unidades • tabela de vendas", "Units • sales table", "Unidades • tabla de ventas", "Unités • tableau des ventes", "Einheiten • Verkaufstabelle", "Unità • tabella vendite", "الوحدات • جدول المبيعات", "Объекты • таблица продаж"], ["Buscar unidade", "Search unit", "Buscar unidad", "Rechercher une unité", "Einheit suchen", "Cerca unità", "البحث عن وحدة", "Поиск объекта"], ["Unidade", "Unit", "Unidad", "Unité", "Einheit", "Unità", "الوحدة", "Объект"], ["Suítes", "En-suite bedrooms", "Dormitorios en suite", "Chambres avec salle de bains", "Schlafzimmer mit Bad", "Camere con bagno", "غرف بحمام خاص", "Спальни с ванной"], ["Vagas", "Parking spaces", "Plazas de estacionamiento", "Places de parking", "Stellplätze", "Posti auto", "مواقف السيارات", "Парковочные места"], ["Metragem", "Area", "Superficie", "Surface", "Fläche", "Superficie", "المساحة", "Площадь"], ["Valor", "Price", "Precio", "Prix", "Preis", "Prezzo", "السعر", "Цена"], ["Status", "Status", "Estado", "Statut", "Status", "Stato", "الحالة", "Статус"], ["Tenho Interesse", "I am interested", "Me interesa", "Je suis intéressé", "Ich bin interessiert", "Sono interessato", "أنا مهتم", "Я заинтересован"], ["Disponíveis", "Available", "Disponibles", "Disponibles", "Verfügbar", "Disponibili", "متاحة", "Доступные"], ["disponíveis •", "available •", "disponibles •", "disponibles •", "verfügbar •", "disponibili •", "متاحة •", "доступно •"], ["registros", "records", "registros", "fiches", "Datensätze", "schede", "سجلات", "записей"], ["Disponível", "Available", "Disponible", "Disponible", "Verfügbar", "Disponibile", "متاح", "Доступен"], ["Vendido", "Sold", "Vendido", "Vendu", "Verkauft", "Venduto", "تم البيع", "Продан"], ["Reservado", "Reserved", "Reservado", "Réservé", "Reserviert", "Riservato", "محجوز", "Зарезервирован"], ["Sob Consulta", "On request", "A consultar", "Sur demande", "Auf Anfrage", "Su richiesta", "عند الطلب", "По запросу"], ["Nenhuma unidade corresponde à busca.", "No units match your search.", "Ninguna unidad coincide con la búsqueda.", "Aucune unité ne correspond à la recherche.", "Keine Einheit entspricht der Suche.", "Nessuna unità corrisponde alla ricerca.", "لا توجد وحدة تطابق البحث.", "Нет объектов, соответствующих поиску."], ["Abrir arquivo original", "Open original file", "Abrir archivo original", "Ouvrir le fichier original", "Originaldatei öffnen", "Apri file originale", "فتح الملف الأصلي", "Открыть исходный файл"], ["Compartilhar Unidade", "Share unit", "Compartir unidad", "Partager une unité", "Einheit teilen", "Condividi unità", "مشاركة الوحدة", "Поделиться объектом"], ["Compartilhar esta unidade", "Share this unit", "Compartir esta unidad", "Partager cette unité", "Diese Einheit teilen", "Condividi questa unità", "مشاركة هذه الوحدة", "Поделиться этим объектом"], ["Criar AYPPA° Card", "Create AYPPA° Card", "Crear AYPPA° Card", "Créer AYPPA° Card", "AYPPA° Card erstellen", "Crea AYPPA° Card", "إنشاء AYPPA° Card", "Создать AYPPA° Card"], ["Criar Curadoria AYPPA°", "Create AYPPA° Curation", "Crear Curaduría AYPPA°", "Créer une sélection AYPPA°", "AYPPA° Auswahl erstellen", "Crea selezione AYPPA°", "إنشاء محتوى مختار AYPPA°", "Создать подборку AYPPA°"], ["CRIAR CURADORIA AYPPA°", "CREATE AYPPA° CURATION", "CREAR CURADURÍA AYPPA°", "CRÉER UNE SÉLECTION AYPPA°", "AYPPA° AUSWAHL ERSTELLEN", "CREA SELEZIONE AYPPA°", "إنشاء محتوى مختار AYPPA°", "СОЗДАТЬ ПОДБОРКУ AYPPA°"], ["Fechar ficha do empreendimento", "Close development details", "Cerrar ficha del proyecto", "Fermer la fiche du projet", "Projektdetails schließen", "Chiudi scheda del progetto", "إغلاق تفاصيل المشروع", "Закрыть сведения о проекте"], ["Retornar aos empreendimentos", "Back to developments", "Volver a los proyectos", "Retour aux projets", "Zurück zu den Projekten", "Torna ai progetti", "العودة إلى المشاريع", "Вернуться к проектам"], ["Voltar ao empreendimento", "Back to development", "Volver al proyecto", "Retour au projet", "Zurück zum Projekt", "Torna al progetto", "العودة إلى المشروع", "Вернуться к проекту"], ["Voltar à tabela de unidades", "Back to the units table", "Volver a la tabla de unidades", "Retour au tableau des unités", "Zurück zur Einheitentabelle", "Torna alla tabella delle unità", "العودة إلى جدول الوحدات", "Вернуться к таблице объектов"], ["Retornar à tabela de unidades", "Back to the units table", "Volver a la tabla de unidades", "Retour au tableau des unités", "Zurück zur Einheitentabelle", "Torna alla tabella delle unità", "العودة إلى جدول الوحدات", "Вернуться к таблице объектов"], ["Não há imagem vinculada a este empreendimento.", "No image is linked to this development.", "No hay imagen vinculada a este proyecto.", "Aucune image liée à ce projet.", "Mit diesem Projekt ist kein Bild verknüpft.", "Nessuna immagine collegata a questo progetto.", "لا توجد صورة مرتبطة بهذا المشروع.", "К этому проекту не привязано изображение."], ["Não há galeria vinculada a este empreendimento.", "No gallery is linked to this development.", "No hay galería vinculada a este proyecto.", "Aucune galerie liée à ce projet.", "Mit diesem Projekt ist keine Galerie verknüpft.", "Nessuna galleria collegata a questo progetto.", "لا يوجد معرض مرتبط بهذا المشروع.", "К этому проекту не привязана галерея."], ["Tour ainda não vinculado a este empreendimento.", "No tour linked to this development yet.", "El tour aún no está vinculado a este proyecto.", "Aucune visite encore liée à ce projet.", "Mit diesem Projekt ist noch keine Tour verknüpft.", "Tour non ancora collegato a questo progetto.", "لا توجد جولة مرتبطة بهذا المشروع بعد.", "Тур ещё не привязан к этому проекту."], ["Vídeo oficial da Gandin Construtora, incorporado nesta tela.", "Official Gandin Construtora video embedded in this screen.", "Vídeo oficial de Gandin Construtora integrado en esta pantalla.", "Vidéo officielle de Gandin Construtora intégrée à cet écran.", "Offizielles Video von Gandin Construtora, in diese Ansicht eingebettet.", "Video ufficiale di Gandin Construtora incorporato in questa schermata.", "فيديو Gandin Construtora الرسمي المضمّن في هذه الشاشة.", "Официальное видео Gandin Construtora, встроенное в эту страницу."], ["Use os controles do player para iniciar. Esta apresentação em vídeo não é um tour 360° arrastável.", "Use the player controls to start. This video presentation is not a draggable 360° tour.", "Use los controles del reproductor para iniciar. Esta presentación no es un tour 360° arrastrable.", "Utilisez les commandes du lecteur pour démarrer. Cette vidéo n’est pas une visite 360° interactive.", "Starten Sie mit den Player-Steuerelementen. Dieses Video ist keine verschiebbare 360°-Tour.", "Usa i controlli del player per iniziare. Questo video non è un tour 360° trascinabile.", "استخدم أدوات المشغل للبدء. هذا العرض ليس جولة 360° قابلة للسحب.", "Используйте элементы плеера для запуска. Это видео, а не интерактивный тур 360°."], ["Percentual de obra não informado", "Construction percentage not provided", "Porcentaje de obra no informado", "Pourcentage des travaux non renseigné", "Baufortschritt nicht angegeben", "Percentuale dei lavori non indicata", "لم تُذكر نسبة تقدم البناء", "Процент готовности не указан"], ["da obra", "of construction", "de la obra", "des travaux", "Baufortschritt", "dei lavori", "من البناء", "готовности"], ["Material do empreendimento", "Development material", "Material del proyecto", "Documentation du projet", "Projektmaterial", "Materiale del progetto", "مواد المشروع", "Материалы проекта"], ["Foto vinculada à unidade", "Photo linked to the unit", "Foto vinculada a la unidad", "Photo liée à l’unité", "Mit der Einheit verknüpftes Foto", "Foto collegata all’unità", "صورة مرتبطة بالوحدة", "Фото, привязанное к объекту"], ["Apresentação do empreendimento", "Development presentation", "Presentación del proyecto", "Présentation du projet", "Projektpräsentation", "Presentazione del progetto", "عرض المشروع", "Презентация проекта"], ["Vídeo oficial Gandin • apresentação do empreendimento", "Official Gandin video • development presentation", "Vídeo oficial Gandin • presentación del proyecto", "Vidéo officielle Gandin • présentation du projet", "Offizielles Gandin-Video • Projektpräsentation", "Video ufficiale Gandin • presentazione del progetto", "فيديو Gandin الرسمي • عرض المشروع", "Официальное видео Gandin • презентация проекта"], ["Fachada do Villa Maiorca", "Villa Maiorca façade", "Fachada de Villa Maiorca", "Façade de Villa Maiorca", "Fassade von Villa Maiorca", "Facciata di Villa Maiorca", "واجهة Villa Maiorca", "Фасад Villa Maiorca"], ["Exterior • empreendimento e entorno", "Exterior • development and surroundings", "Exterior • proyecto y entorno", "Extérieur • projet et alentours", "Außenansicht • Projekt und Umgebung", "Esterno • progetto e dintorni", "الخارج • المشروع والمحيط", "Экстерьер • проект и окрестности"], ["Rooftop com vista para o mar", "Rooftop with sea view", "Azotea con vista al mar", "Rooftop avec vue sur la mer", "Dachterrasse mit Meerblick", "Rooftop con vista mare", "سطح بإطلالة على البحر", "Терраса на крыше с видом на море"], ["Living com vista para o mar", "Living room with sea view", "Sala de estar con vista al mar", "Séjour avec vue sur la mer", "Wohnzimmer mit Meerblick", "Soggiorno con vista mare", "غرفة معيشة بإطلالة على البحر", "Гостиная с видом на море"], ["Vista urbana à beira-mar", "Urban waterfront view", "Vista urbana junto al mar", "Vue urbaine en bord de mer", "Stadtansicht am Meer", "Vista urbana sul lungomare", "إطلالة حضرية على الواجهة البحرية", "Городской вид у моря"], ["Abrir unidade", "Open unit", "Abrir unidad", "Ouvrir l’unité", "Einheit öffnen", "Apri unità", "فتح الوحدة", "Открыть объект"], ["Selecionar foto", "Select photo", "Seleccionar foto", "Sélectionner une photo", "Foto auswählen", "Seleziona foto", "اختيار صورة", "Выбрать фото"], ["Abrir informações:", "Open information:", "Abrir información:", "Ouvrir les informations :", "Informationen öffnen:", "Apri informazioni:", "فتح المعلومات:", "Открыть информацию:"], ["Fechar", "Close", "Cerrar", "Fermer", "Schließen", "Chiudi", "إغلاق", "Закрыть"], ["Recolher aba Tour", "Close Tour tab", "Cerrar pestaña Tour", "Fermer l’onglet Visite", "Tour-Tab schließen", "Chiudi scheda Tour", "إغلاق علامة تبويب الجولة", "Закрыть вкладку тура"], ["CURADORIA", "CURATION", "CURADURÍA", "SÉLECTION", "AUSWAHL", "SELEZIONE", "المختارات", "ПОДБОРКА"], ["CONSTRUTORAS", "DEVELOPERS", "CONSTRUCTORAS", "PROMOTEURS", "BAUTRÄGER", "COSTRUTTORI", "المطورون العقاريون", "ЗАСТРОЙЩИКИ"], ["PORTFÓLIO", "PORTFOLIO", "PORTAFOLIO", "PORTEFEUILLE", "PORTFOLIO", "PORTAFOGLIO", "المحفظة", "ПОРТФОЛИО"], ["Empreendimentos", "Developments", "Proyectos", "Projets", "Projekte", "Progetti", "المشاريع", "Проекты"], ["empreendimento no portfólio", "development in the portfolio", "proyecto en el portafolio", "projet dans le portefeuille", "Projekt im Portfolio", "progetto nel portafoglio", "مشروع في المحفظة", "проект в портфолио"], ["empreendimentos no portfólio", "developments in the portfolio", "proyectos en el portafolio", "projets dans le portefeuille", "Projekte im Portfolio", "progetti nel portafoglio", "مشاريع في المحفظة", "проектов в портфолио"], ["escolha para explorar as unidades", "choose one to explore the units", "elija para explorar las unidades", "choisissez pour découvrir les unités", "auswählen, um die Einheiten zu entdecken", "scegli per esplorare le unità", "اختر لاستكشاف الوحدات", "выберите проект, чтобы посмотреть объекты"], ["Voltar à página", "Back to page", "Volver a la página", "Retour à la page", "Zurück zur Seite", "Torna alla pagina", "العودة إلى الصفحة", "Вернуться на страницу"], ["Mapa da construtora", "Developer map", "Mapa de la constructora", "Carte du promoteur", "Bauträger-Karte", "Mappa del costruttore", "خريطة المطور العقاري", "Карта застройщика"], ["1. Escolha o empreendimento • 2. Explore suas unidades", "1. Choose a development • 2. Explore its units", "1. Elija el proyecto • 2. Explore sus unidades", "1. Choisissez un projet • 2. Découvrez ses unités", "1. Projekt auswählen • 2. Einheiten entdecken", "1. Scegli il progetto • 2. Esplora le sue unità", "1. اختر المشروع • 2. استكشف وحداته", "1. Выберите проект • 2. Посмотрите его объекты"], ["Buscar empreendimento", "Search developments", "Buscar proyecto", "Rechercher un projet", "Projekt suchen", "Cerca progetto", "البحث عن مشروع", "Поиск проекта"], ["Nome ou cidade", "Name or city", "Nombre o ciudad", "Nom ou ville", "Name oder Stadt", "Nome o città", "الاسم أو المدينة", "Название или город"], ["VER UNIDADES", "VIEW UNITS", "VER UNIDADES", "VOIR LES UNITÉS", "EINHEITEN ANSEHEN", "VEDI UNITÀ", "عرض الوحدات", "СМОТРЕТЬ ОБЪЕКТЫ"], ["Ver unidades de", "View units in", "Ver unidades de", "Voir les unités de", "Einheiten ansehen in", "Vedi le unità di", "عرض وحدات", "Посмотреть объекты в"], ["unidade", "unit", "unidad", "unité", "Einheit", "unità", "وحدة", "объект"], ["unidades", "units", "unidades", "unités", "Einheiten", "unità", "وحدات", "объектов"], ["Nenhum empreendimento encontrado", "No developments found", "No se encontraron proyectos", "Aucun projet trouvé", "Keine Projekte gefunden", "Nessun progetto trovato", "لم يتم العثور على مشاريع", "Проекты не найдены"], ["Portfólio em curadoria", "Portfolio under curation", "Portafolio en curaduría", "Portefeuille en cours de sélection", "Portfolio in Auswahl", "Portafoglio in selezione", "المحفظة قيد الاختيار", "Портфолио формируется"], ["Tente outro nome ou cidade.", "Try another name or city.", "Pruebe otro nombre o ciudad.", "Essayez un autre nom ou une autre ville.", "Versuchen Sie einen anderen Namen oder eine andere Stadt.", "Prova un altro nome o città.", "جرّب اسمًا أو مدينة أخرى.", "Попробуйте другое название или город."], ["Os empreendimentos aparecerão aqui após seu cadastro e liberação para divulgação.", "Developments will appear here after registration and approval for publication.", "Los proyectos aparecerán aquí tras su registro y autorización para difusión.", "Les projets apparaîtront ici après leur inscription et autorisation de publication.", "Projekte erscheinen hier nach Registrierung und Freigabe zur Veröffentlichung.", "I progetti appariranno qui dopo la registrazione e l’autorizzazione alla pubblicazione.", "ستظهر المشاريع هنا بعد تسجيلها والموافقة على نشرها.", "Проекты появятся здесь после регистрации и разрешения на публикацию."], ["Limpar busca", "Clear search", "Limpiar búsqueda", "Effacer la recherche", "Suche löschen", "Cancella ricerca", "مسح البحث", "Очистить поиск"], ["Imagem específica a cadastrar", "Specific image to be added", "Imagen específica por registrar", "Image spécifique à ajouter", "Spezifisches Bild noch hinzuzufügen", "Immagine specifica da aggiungere", "صورة محددة ستُضاف", "Изображение будет добавлено"], ["Imagem específica não anexada", "Specific image not attached", "Imagen específica no adjunta", "Image spécifique non jointe", "Spezifisches Bild nicht angehängt", "Immagine specifica non allegata", "لم تُرفق صورة محددة", "Изображение не прикреплено"], ["Imagem específica", "Specific image", "Imagen específica", "Image spécifique", "Spezifisches Bild", "Immagine specifica", "الصورة المحددة", "Изображение"], ["não anexada", "not attached", "no adjunta", "non jointe", "nicht angehängt", "non allegata", "غير مرفقة", "не прикреплено"], ["indisponível neste navegador", "unavailable in this browser", "no disponible en este navegador", "indisponible dans ce navigateur", "in diesem Browser nicht verfügbar", "non disponibile in questo browser", "غير متاحة في هذا المتصفح", "недоступно в этом браузере"], ["Área comum do empreendimento", "Development common area", "Área común del proyecto", "Parties communes du projet", "Gemeinschaftsbereich des Projekts", "Area comune del progetto", "المساحة المشتركة للمشروع", "Общая зона проекта"], ["Perspectiva", "Rendering", "Perspectiva", "Perspective", "Visualisierung", "Prospettiva", "تصور", "Визуализация"], ["© 2026 Todos os direitos reservados.", "© 2026 All rights reserved.", "© 2026 Todos los derechos reservados.", "© 2026 Tous droits réservés.", "© 2026 Alle Rechte vorbehalten.", "© 2026 Tutti i diritti riservati.", "© 2026 جميع الحقوق محفوظة.", "© 2026 Все права защищены."], ["CURADORIA CONSTRUTORAS", "DEVELOPER CURATION", "CURADURÍA DE CONSTRUCTORAS", "SÉLECTION DE PROMOTEURS", "BAUTRÄGER-AUSWAHL", "SELEZIONE COSTRUTTORI", "مختارات المطورين العقاريين", "ПОДБОРКА ЗАСТРОЙЩИКОВ"], ["Escolha o card da construtora para explorar seus empreendimentos e depois as unidades.", "Choose the developer card to explore its developments and then the units.", "Elija la tarjeta de la constructora para explorar sus proyectos y después las unidades.", "Choisissez la carte du promoteur pour découvrir ses projets, puis les unités.", "Wählen Sie die Bauträger-Karte, um die Projekte und anschließend die Einheiten zu erkunden.", "Scegli la scheda del costruttore per esplorare i suoi progetti e poi le unità.", "اختر بطاقة المطور لاستكشاف مشاريعه ثم الوحدات.", "Выберите карточку застройщика, чтобы посмотреть его проекты, а затем объекты."], ["VER EMPREENDIMENTOS", "VIEW DEVELOPMENTS", "VER PROYECTOS", "VOIR LES PROJETS", "PROJEKTE ANSEHEN", "VEDI PROGETTI", "عرض المشاريع", "ПОСМОТРЕТЬ ПРОЕКТЫ"], ["Ver empreendimentos de", "View developments by", "Ver proyectos de", "Voir les projets de", "Projekte ansehen von", "Vedi i progetti di", "عرض مشاريع", "Посмотреть проекты"], ["empreendimento", "development", "proyecto", "projet", "Projekt", "progetto", "مشروع", "проект"], ["empreendimentos", "developments", "proyectos", "projets", "Projekte", "progetti", "مشاريع", "проектов"], ["SUA PRÓXIMA DESCOBERTA", "YOUR NEXT DISCOVERY", "SU PRÓXIMO DESCUBRIMIENTO", "VOTRE PROCHAINE DÉCOUVERTE", "IHRE NÄCHSTE ENTDECKUNG", "LA TUA PROSSIMA SCOPERTA", "اكتشافك القادم", "ВАШЕ СЛЕДУЮЩЕЕ ОТКРЫТИЕ"], ["Apresentação da construtora selecionada", "Selected developer presentation", "Presentación de la constructora seleccionada", "Présentation du promoteur sélectionné", "Vorstellung des ausgewählten Bauträgers", "Presentazione del costruttore selezionato", "عرض المطور المختار", "Презентация выбранного застройщика"], ["empreendimento no catálogo", "development in the catalogue", "proyecto en el catálogo", "projet au catalogue", "Projekt im Katalog", "progetto nel catalogo", "مشروع في الكتالوج", "проект в каталоге"], ["empreendimentos no catálogo", "developments in the catalogue", "proyectos en el catálogo", "projets au catalogue", "Projekte im Katalog", "progetti nel catalogo", "مشاريع في الكتالوج", "проектов в каталоге"], ["Conheça os empreendimentos desta construtora, compare as unidades e siga para a loja com a sua seleção.", "Explore this developer’s developments, compare the units and continue to the store with your selection.", "Conozca los proyectos de esta constructora, compare las unidades y siga a la tienda con su selección.", "Découvrez les projets de ce promoteur, comparez les unités et poursuivez vers la boutique avec votre sélection.", "Entdecken Sie die Projekte dieses Bauträgers, vergleichen Sie die Einheiten und gehen Sie mit Ihrer Auswahl zum Shop.", "Scopri i progetti di questo costruttore, confronta le unità e prosegui al negozio con la tua selezione.", "اكتشف مشاريع هذا المطور وقارن الوحدات ثم انتقل إلى المتجر باختياراتك.", "Познакомьтесь с проектами этого застройщика, сравните объекты и перейдите в магазин с выбранными вариантами."], ["Próximos passos da curadoria", "Next curation steps", "Próximos pasos de la curaduría", "Prochaines étapes de la sélection", "Nächste Schritte der Auswahl", "Prossimi passi della selezione", "الخطوات التالية للاختيار", "Следующие шаги подбора"], ["Loja da construtora", "Developer store", "Tienda de la constructora", "Boutique du promoteur", "Bauträger-Shop", "Negozio del costruttore", "متجر المطور العقاري", "Магазин застройщика"], ["Catálogo • disponibilidade a confirmar", "Catalogue • availability to be confirmed", "Catálogo • disponibilidad por confirmar", "Catalogue • disponibilité à confirmer", "Katalog • Verfügbarkeit zu bestätigen", "Catalogo • disponibilità da confermare", "الكتالوج • يجب تأكيد التوفر", "Каталог • наличие уточняется"], ["Imagem do empreendimento a cadastrar", "Development image to be added", "Imagen del proyecto por registrar", "Image du projet à ajouter", "Projektbild noch hinzuzufügen", "Immagine del progetto da aggiungere", "صورة المشروع ستُضاف", "Изображение проекта будет добавлено"], ["Curadoria", "Curation", "Curaduría", "Sélection", "Auswahl", "Selezione", "المختارات", "Подборка"], ["Selecione seu idioma", "Select your language", "Seleccione su idioma", "Sélectionnez votre langue", "Wählen Sie Ihre Sprache", "Seleziona la tua lingua", "اختر لغتك", "Выберите язык"], ["Hora local", "Local time", "Hora local", "Heure locale", "Ortszeit", "Ora locale", "الوقت المحلي", "Местное время"], ["Esta tela ainda não tem todas as traduções.", "Not all translations are available on this screen yet.", "Esta pantalla aún no tiene todas las traducciones.", "Toutes les traductions ne sont pas encore disponibles sur cet écran.", "Für diese Ansicht sind noch nicht alle Übersetzungen verfügbar.", "Non tutte le traduzioni sono ancora disponibili in questa schermata.", "ليست جميع الترجمات متاحة في هذه الشاشة بعد.", "Для этого экрана пока доступны не все переводы."], ["Informações", "Information", "Información", "Informations", "Informationen", "Informazioni", "المعلومات", "Информация"], ["Tabelas", "Tables", "Tablas", "Tableaux", "Tabellen", "Tabelle", "الجداول", "Таблицы"], ["OBRAS", "CONSTRUCTION", "OBRAS", "TRAVAUX", "BAU", "CANTIERE", "الأعمال", "СТРОИТЕЛЬСТВО"], ["Obras", "Construction", "Obras", "Travaux", "Bau", "Cantiere", "الأعمال", "Строительство"], ["Andamento", "Progress", "Avance", "Avancement", "Fortschritt", "Avanzamento", "التقدم", "Ход работ"], ["Plantas", "Floor plans", "Planos", "Plans", "Grundrisse", "Planimetrie", "المخططات", "Планировки"], ["Abrir original", "Open original", "Abrir original", "Ouvrir l’original", "Original öffnen", "Apri originale", "فتح الأصل", "Открыть оригинал"], ["Catálogo", "Catalogue", "Catálogo", "Catalogue", "Katalog", "Catalogo", "الكتالوج", "Каталог"], ["disponíveis", "available", "disponibles", "disponibles", "verfügbar", "disponibili", "متاحة", "доступно"], ["Compartilhar", "Share", "Compartir", "Partager", "Teilen", "Condividi", "مشاركة", "Поделиться"], ["Abrir tabela", "Open table", "Abrir tabla", "Ouvrir le tableau", "Tabelle öffnen", "Apri tabella", "فتح الجدول", "Открыть таблицу"], ["Somente disponíveis", "Available only", "Solo disponibles", "Disponibles uniquement", "Nur verfügbar", "Solo disponibili", "المتاحة فقط", "Только доступные"], ["Loja oficial", "Official store", "Tienda oficial", "Boutique officielle", "Offizieller Shop", "Negozio ufficiale", "المتجر الرسمي", "Официальный магазин"], ["Voltar à tabela", "Back to table", "Volver a la tabla", "Retour au tableau", "Zurück zur Tabelle", "Torna alla tabella", "العودة إلى الجدول", "Вернуться к таблице"], ["dormitórios", "bedrooms", "dormitorios", "chambres", "Schlafzimmer", "camere", "غرف نوم", "спален"], ["suítes", "suites", "suites", "suites", "Suiten", "suite", "أجنحة", "сьютов"], ["vagas", "parking spaces", "plazas", "places", "Stellplätze", "posti auto", "مواقف", "мест"], ["Entrega", "Delivery", "Entrega", "Livraison", "Fertigstellung", "Consegna", "التسليم", "Сдача"], ["Incorporação", "Registration", "Incorporación", "Enregistrement", "Registrierung", "Registrazione", "التسجيل", "Регистрация"], ["Reservada", "Reserved", "Reservada", "Réservée", "Reserviert", "Riservata", "محجوزة", "Забронирована"], ["Vendida", "Sold", "Vendida", "Vendue", "Verkauft", "Venduta", "مباعة", "Продана"], ["Reservadas", "Reserved", "Reservadas", "Réservées", "Reserviert", "Riservate", "محجوزة", "Забронированы"], ["Vendidas", "Sold", "Vendidas", "Vendues", "Verkauft", "Vendute", "مباعة", "Проданы"], ["Indisponível", "Unavailable", "No disponible", "Indisponible", "Nicht verfügbar", "Non disponibile", "غير متاحة", "Недоступно"], ["Indisponíveis", "Unavailable", "No disponibles", "Indisponibles", "Nicht verfügbar", "Non disponibili", "غير متاحة", "Недоступны"], ["Tenho interesse", "I'm interested", "Me interesa", "Je suis intéressé", "Ich habe Interesse", "Mi interessa", "أنا مهتم", "Мне интересно"], ["Buscar por unidade", "Search by unit", "Buscar por unidad", "Rechercher par unité", "Nach Einheit suchen", "Cerca per unità", "البحث حسب الوحدة", "Поиск по объекту"], ["Valor/m²", "Price/m²", "Precio/m²", "Prix/m²", "Preis/m²", "Prezzo/m²", "السعر/م²", "Цена/м²"], ["Valor por m²", "Price per m²", "Precio por m²", "Prix par m²", "Preis pro m²", "Prezzo al m²", "السعر لكل م²", "Цена за м²"], ["Condições e observações", "Terms and notes", "Condiciones y observaciones", "Conditions et remarques", "Konditionen und Hinweise", "Condizioni e note", "الشروط والملاحظات", "Условия и примечания"], ["Condições", "Terms", "Condiciones", "Conditions", "Konditionen", "Condizioni", "الشروط", "Условия"], ["Observações", "Notes", "Observaciones", "Remarques", "Hinweise", "Note", "ملاحظات", "Примечания"], ["Dormitórios", "Bedrooms", "Dormitorios", "Chambres", "Schlafzimmer", "Camere da letto", "غرف النوم", "Спальни"], ["Área privativa", "Private area", "Superficie privada", "Surface privative", "Private Fläche", "Superficie privata", "المساحة الخاصة", "Частная площадь"], ["Área total", "Total area", "Superficie total", "Surface totale", "Gesamtfläche", "Superficie totale", "المساحة الإجمالية", "Общая площадь"], ["Andar", "Floor", "Piso", "Étage", "Etage", "Piano", "الطابق", "Этаж"], ["Bloco", "Block", "Bloque", "Bloc", "Block", "Blocco", "المبنى", "Корпус"], ["Torre", "Tower", "Torre", "Tour", "Turm", "Torre", "البرج", "Башня"], ["Cobertura", "Penthouse", "Ático", "Penthouse", "Penthouse", "Attico", "بنتهاوس", "Пентхаус"], ["Frente mar", "Oceanfront", "Frente al mar", "Face à la mer", "Direkt am Meer", "Fronte mare", "على البحر مباشرة", "На берегу моря"], ["Vista mar", "Ocean view", "Vista al mar", "Vue mer", "Meerblick", "Vista mare", "إطلالة على البحر", "Вид на море"], ["Mobiliado", "Furnished", "Amueblado", "Meublé", "Möbliert", "Arredato", "مفروش", "С мебелью"], ["Lançamento", "New development", "Lanzamiento", "Lancement", "Neubauprojekt", "Nuovo progetto", "إطلاق جديد", "Новостройка"], ["Pronto para morar", "Ready to move in", "Listo para vivir", "Prêt à habiter", "Bezugsfertig", "Pronto da abitare", "جاهز للسكن", "Готово к заселению"], ["Em obras", "Under construction", "En construcción", "En construction", "Im Bau", "In costruzione", "قيد الإنشاء", "Строится"], ["Entrega prevista", "Expected delivery", "Entrega prevista", "Livraison prévue", "Voraussichtliche Fertigstellung", "Consegna prevista", "التسليم المتوقع", "Плановая сдача"], ["Preço a confirmar", "Price to be confirmed", "Precio por confirmar", "Prix à confirmer", "Preis auf Anfrage", "Prezzo da confermare", "السعر قيد التأكيد", "Цена уточняется"], ["disponibilidade a confirmar", "availability to be confirmed", "disponibilidad por confirmar", "disponibilité à confirmer", "Verfügbarkeit auf Anfrage", "disponibilità da confermare", "التوفر قيد التأكيد", "наличие уточняется"], ["A confirmar", "To be confirmed", "Por confirmar", "À confirmer", "Auf Anfrage", "Da confermare", "قيد التأكيد", "Уточняется"], ["Ver detalhes", "View details", "Ver detalles", "Voir les détails", "Details ansehen", "Vedi dettagli", "عرض التفاصيل", "Подробнее"], ["Detalhes da unidade", "Unit details", "Detalles de la unidad", "Détails de l'unité", "Details zur Einheit", "Dettagli dell'unità", "تفاصيل الوحدة", "Детали объекта"], ["Ficha da unidade", "Unit sheet", "Ficha de la unidad", "Fiche de l'unité", "Einheitenblatt", "Scheda dell'unità", "بطاقة الوحدة", "Карточка объекта"], ["A conexão não foi concluída. Use o perfil para reconectar.", "The connection was not completed. Use your profile to reconnect.", "La conexión no se completó. Use su perfil para reconectarse.", "La connexion n'a pas abouti. Utilisez votre profil pour vous reconnecter.", "Die Verbindung wurde nicht abgeschlossen. Nutzen Sie Ihr Profil, um sich erneut zu verbinden.", "La connessione non è stata completata. Usa il profilo per riconnetterti.", "لم يكتمل الاتصال. استخدم ملفك الشخصي لإعادة الاتصال.", "Подключение не завершено. Используйте профиль для повторного подключения."], ["Não foi possível validar o acesso. Tente novamente pelo perfil.", "Access could not be validated. Try again from your profile.", "No se pudo validar el acceso. Inténtelo de nuevo desde su perfil.", "L'accès n'a pas pu être validé. Réessayez depuis votre profil.", "Der Zugriff konnte nicht bestätigt werden. Versuchen Sie es erneut über Ihr Profil.", "Non è stato possibile convalidare l'accesso. Riprova dal profilo.", "تعذر التحقق من الوصول. حاول مرة أخرى من ملفك الشخصي.", "Не удалось подтвердить доступ. Попробуйте снова через профиль."], ["Carregando empreendimentos…", "Loading developments…", "Cargando proyectos…", "Chargement des projets…", "Bauprojekte werden geladen…", "Caricamento progetti…", "جارٍ تحميل المشاريع…", "Загрузка проектов…"], ["Conexão owner indisponível nesta sessão.", "Owner connection unavailable in this session.", "Conexión del propietario no disponible en esta sesión.", "Connexion propriétaire indisponible dans cette session.", "Eigentümerverbindung in dieser Sitzung nicht verfügbar.", "Connessione proprietario non disponibile in questa sessione.", "اتصال المالك غير متاح في هذه الجلسة.", "Подключение владельца недоступно в этой сессии."], ["Acesso restrito", "Restricted access", "Acceso restringido", "Accès restreint", "Eingeschränkter Zugriff", "Accesso limitato", "وصول مقيد", "Ограниченный доступ"], ["Autentique-se pelo perfil proprietário para abrir este empreendimento.", "Sign in with the owner profile to open this development.", "Inicie sesión con el perfil del propietario para abrir este proyecto.", "Connectez-vous avec le profil propriétaire pour ouvrir ce projet.", "Melden Sie sich mit dem Eigentümerprofil an, um dieses Bauprojekt zu öffnen.", "Accedi con il profilo proprietario per aprire questo progetto.", "سجّل الدخول بملف المالك لفتح هذا المشروع.", "Войдите через профиль владельца, чтобы открыть этот проект."], ["Acesso proprietário · perfil", "Owner access · profile", "Acceso del propietario · perfil", "Accès propriétaire · profil", "Eigentümerzugang · Profil", "Accesso proprietario · profilo", "وصول المالك · الملف الشخصي", "Доступ владельца · профиль"], ["Portal Global", "Global Portal", "Portal Global", "Portail Mondial", "Globales Portal", "Portale Globale", "البوابة العالمية", "Глобальный портал"], ["PORTAL GLOBAL", "GLOBAL PORTAL", "PORTAL GLOBAL", "PORTAIL MONDIAL", "GLOBALES PORTAL", "PORTALE GLOBALE", "البوابة العالمية", "ГЛОБАЛЬНЫЙ ПОРТАЛ"], ["Technology Platform", "Technology Platform", "Plataforma Tecnológica", "Plateforme Technologique", "Technologieplattform", "Piattaforma Tecnologica", "منصة التكنولوجيا", "Технологическая платформа"], ["VITRINE", "SHOWCASE", "VITRINA", "VITRINE", "VITRINE", "VETRINA", "الواجهة", "ВИТРИНА"], ["Vitrine", "Showcase", "Vitrina", "Vitrine", "Vitrine", "Vetrina", "الواجهة", "Витрина"], ["EM DESTAQUE", "FEATURED", "DESTACADO", "À LA UNE", "EMPFOHLEN", "IN EVIDENZA", "مميز", "РЕКОМЕНДУЕМ"], ["CARROSSEL", "CAROUSEL", "CARRUSEL", "CARROUSEL", "KARUSSELL", "CAROSELLO", "العارض", "КАРУСЕЛЬ"], ["FILTRAR IMÓVEIS", "FILTER PROPERTIES", "FILTRAR INMUEBLES", "FILTRER LES BIENS", "IMMOBILIEN FILTERN", "FILTRA IMMOBILI", "تصفية العقارات", "ФИЛЬТР НЕДВИЖИМОСТИ"], ["INVESTIDOR", "INVESTOR", "INVERSOR", "INVESTISSEUR", "INVESTOR", "INVESTITORE", "المستثمر", "ИНВЕСТОР"], ["LIQUIDAÇÃO E PROMOÇÕES", "CLEARANCE AND PROMOTIONS", "LIQUIDACIÓN Y PROMOCIONES", "LIQUIDATION ET PROMOTIONS", "AUSVERKAUF UND AKTIONEN", "LIQUIDAZIONE E PROMOZIONI", "التصفية والعروض", "РАСПРОДАЖА И АКЦИИ"], ["MAPA GLOBAL DIGITAL TWIN", "GLOBAL DIGITAL TWIN MAP", "MAPA GLOBAL DIGITAL TWIN", "CARTE MONDIALE DIGITAL TWIN", "GLOBALER DIGITALER ZWILLING", "MAPPA GLOBALE DIGITAL TWIN", "الخريطة العالمية الرقمية", "ГЛОБАЛЬНАЯ ЦИФРОВАЯ КАРТА"], ["empreendimentos no acervo", "developments in the collection", "proyectos en la colección", "projets dans la collection", "Projekte im Bestand", "progetti nella collezione", "مشروعًا في المجموعة", "проектов в каталоге"], ["Portfólio MOCK • demonstração", "MOCK portfolio • demo", "Portafolio MOCK • demostración", "Portefeuille MOCK • démo", "MOCK-Portfolio • Demo", "Portafoglio MOCK • demo", "محفظة تجريبية • عرض", "MOCK-портфолио • демо"], ["Explorar Folha", "Explore Sheet", "Explorar Hoja", "Explorer la Fiche", "Blatt erkunden", "Esplora Scheda", "استكشاف الورقة", "Открыть лист"], ["Indicadores MOCK • demonstração", "MOCK indicators • demo", "Indicadores MOCK • demostración", "Indicateurs MOCK • démo", "MOCK-Indikatoren • Demo", "Indicatori MOCK • demo", "مؤشرات تجريبية • عرض", "MOCK-индикаторы • демо"], ["lojas • curadoria", "stores • curation", "tiendas • curaduría", "boutiques • sélection", "Shops • Kuration", "negozi • selezione", "متاجر • تنسيق", "магазинов • подборка"], ["INDUSTRIAL • GALPÕES", "INDUSTRIAL • WAREHOUSES", "INDUSTRIAL • GALPONES", "INDUSTRIEL • ENTREPÔTS", "INDUSTRIE • HALLEN", "INDUSTRIALE • CAPANNONI", "صناعي • مستودعات", "ПРОМЫШЛЕННОСТЬ • СКЛАДЫ"], ["GALPÕES E SALAS", "WAREHOUSES AND ROOMS", "GALPONES Y SALAS", "ENTREPÔTS ET SALLES", "HALLEN UND RÄUME", "CAPANNONI E SALE", "المستودعات والقاعات", "СКЛАДЫ И ПОМЕЩЕНИЯ"], ["LOTEAMENTOS • TERRENOS", "SUBDIVISIONS • LAND", "LOTEAMIENTOS • TERRENOS", "LOTISSEMENTS • TERRAINS", "BAUGEBIETE • GRUNDSTÜCKE", "LOTTIZZAZIONI • TERRENI", "التقسيمات • الأراضي", "ПОСЁЛКИ • УЧАСТКИ"], ["LOTEAMENTOS", "SUBDIVISIONS", "LOTEAMIENTOS", "LOTISSEMENTS", "BAUGEBIETE", "LOTTIZZAZIONI", "التقسيمات", "ПОСЁЛКИ"], ["Acessar", "Access", "Acceder", "Accéder", "Öffnen", "Accedi", "دخول", "Открыть"], ["Fotografias reais de categoria • Unsplash • imagens de apresentação, não imóveis cadastrados", "Real category photographs • Unsplash • presentation images, not registered properties", "Fotografías reales de categoría • Unsplash • imágenes de presentación, no inmuebles registrados", "Photographies réelles de catégorie • Unsplash • images de présentation, pas de biens enregistrés", "Echte Kategoriefotos • Unsplash • Präsentationsbilder, keine registrierten Immobilien", "Fotografie reali di categoria • Unsplash • immagini di presentazione, non immobili registrati", "صور حقيقية للفئة • Unsplash • صور عرض، ليست عقارات مسجلة", "Настоящие фото категории • Unsplash • презентационные изображения, не зарегистрированные объекты"], ["Retomar", "Resume", "Continuar", "Reprendre", "Fortsetzen", "Riprendi", "استئناف", "Продолжить"], ["Retornar à vitrine", "Back to showcase", "Volver a la vitrina", "Retour à la vitrine", "Zurück zur Vitrine", "Torna alla vetrina", "العودة إلى الواجهة", "Назад к витрине"], ["Voltar", "Back", "Volver", "Retour", "Zurück", "Indietro", "رجوع", "Назад"], ["Escolha a construtora para explorar seu portfólio", "Choose a developer to explore its portfolio", "Elija la constructora para explorar su portafolio", "Choisissez un promoteur pour explorer son portefeuille", "Wählen Sie einen Bauträger, um sein Portfolio zu erkunden", "Scegli un costruttore per esplorare il suo portafoglio", "اختر مطورًا لاستكشاف محفظته", "Выберите застройщика, чтобы посмотреть его портфолио"], ["construtoras no cadastro", "registered developers", "constructoras registradas", "promoteurs enregistrés", "registrierte Bauträger", "costruttori registrati", "مطورًا مسجلًا", "застройщиков в каталоге"], ["CONSTRUTORAS NO CADASTRO", "REGISTERED DEVELOPERS", "CONSTRUCTORAS REGISTRADAS", "PROMOTEURS ENREGISTRÉS", "REGISTRIERTE BAUTRÄGER", "COSTRUTTORI REGISTRATI", "المطورون المسجلون", "ЗАСТРОЙЩИКОВ В КАТАЛОГЕ"], ["Selecione uma marca para continuar", "Select a brand to continue", "Seleccione una marca para continuar", "Sélectionnez une marque pour continuer", "Wählen Sie eine Marke, um fortzufahren", "Seleziona un marchio per continuare", "اختر علامة للمتابعة", "Выберите бренд, чтобы продолжить"], ["HORÁRIO LOCAL", "LOCAL TIME", "HORA LOCAL", "HEURE LOCALE", "ORTSZEIT", "ORA LOCALE", "الوقت المحلي", "МЕСТНОЕ ВРЕМЯ"], ["Mostrador", "Watch face", "Esfera", "Cadran", "Zifferblatt", "Quadrante", "الميناء", "Циферблат"], ["Selecionar idioma", "Select language", "Seleccionar idioma", "Sélectionner la langue", "Sprache auswählen", "Seleziona lingua", "اختر اللغة", "Выбрать язык"], ["Escolha seu idioma", "Choose your language", "Elija su idioma", "Choisissez votre langue", "Wählen Sie Ihre Sprache", "Scegli la tua lingua", "اختر لغتك", "Выберите язык"], ["Buscar construtora ou cidade", "Search developer or city", "Buscar constructora o ciudad", "Rechercher un promoteur ou une ville", "Bauträger oder Stadt suchen", "Cerca costruttore o città", "ابحث عن مطور أو مدينة", "Поиск застройщика или города"], ["Digite o nome da construtora aqui", "Type the developer name here", "Escriba el nombre de la constructora aquí", "Saisissez le nom du promoteur ici", "Geben Sie hier den Bauträgernamen ein", "Digita qui il nome del costruttore", "اكتب اسم المطور هنا", "Введите название застройщика"], ["Nenhuma construtora encontrada.", "No developers found.", "Ninguna constructora encontrada.", "Aucun promoteur trouvé.", "Keine Bauträger gefunden.", "Nessun costruttore trovato.", "لم يتم العثور على مطورين.", "Застройщики не найдены."], ["CADASTRO CENTRAL • CURADORIA", "CENTRAL DIRECTORY • CURATION", "REGISTRO CENTRAL • CURADURÍA", "REGISTRE CENTRAL • SÉLECTION", "ZENTRALES VERZEICHNIS • KURATION", "REGISTRO CENTRALE • SELEZIONE", "السجل المركزي • التنسيق", "ЦЕНТРАЛЬНЫЙ КАТАЛОГ • ПОДБОРКА"], ["Página anterior", "Previous page", "Página anterior", "Page précédente", "Vorherige Seite", "Pagina precedente", "الصفحة السابقة", "Предыдущая страница"], ["Próxima página", "Next page", "Página siguiente", "Page suivante", "Nächste Seite", "Pagina successiva", "الصفحة التالية", "Следующая страница"], ["Primeira página", "First page", "Primera página", "Première page", "Erste Seite", "Prima pagina", "الصفحة الأولى", "Первая страница"], ["Última página", "Last page", "Última página", "Dernière page", "Letzte Seite", "Ultima pagina", "الصفحة الأخيرة", "Последняя страница"], ["Ver empreendimentos", "View developments", "Ver proyectos", "Voir les projets", "Projekte ansehen", "Vedi progetti", "عرض المشاريع", "Смотреть проекты"], ["Financiamento", "Financing", "Financiamiento", "Financement", "Finanzierung", "Finanziamento", "التمويل", "Финансирование"], ["por mês", "per month", "por mes", "par mois", "pro Monat", "al mese", "شهريًا", "в месяц"], ["anos", "years", "años", "ans", "Jahre", "anni", "سنوات", "лет"], ["Entrada", "Down payment", "Entrada", "Apport", "Anzahlung", "Acconto", "الدفعة الأولى", "Первоначальный взнос"], ["Em breve", "Coming soon", "Próximamente", "Bientôt", "Demnächst", "Prossimamente", "قريبًا", "Скоро"], ["em breve", "coming soon", "próximamente", "bientôt", "demnächst", "prossimamente", "قريبًا", "скоро"], ["Entrar", "Sign in", "Ingresar", "Se connecter", "Anmelden", "Accedi", "تسجيل الدخول", "Войти"], ["Começar grátis", "Start free", "Empezar gratis", "Commencer gratuitement", "Kostenlos starten", "Inizia gratis", "ابدأ مجانًا", "Начать бесплатно"], ["Comprar", "Buy", "Comprar", "Acheter", "Kaufen", "Compra", "شراء", "Купить"], ["Alugar", "Rent", "Alquilar", "Louer", "Mieten", "Affitta", "إيجار", "Арендовать"], ["Lançamentos", "New developments", "Lanzamientos", "Nouveautés", "Neubauprojekte", "Nuovi progetti", "المشاريع الجديدة", "Новостройки"], ["Bairros", "Neighborhoods", "Barrios", "Quartiers", "Stadtteile", "Quartieri", "الأحياء", "Районы"], ["Sobre nós", "About us", "Sobre nosotros", "À propos", "Über uns", "Chi siamo", "من نحن", "О нас"], ["Buscar", "Search", "Buscar", "Rechercher", "Suchen", "Cerca", "بحث", "Поиск"], ["Favoritos", "Favorites", "Favoritos", "Favoris", "Favoriten", "Preferiti", "المفضلة", "Избранное"], ["Agendar visita", "Schedule a visit", "Agendar visita", "Planifier une visite", "Besichtigung vereinbaren", "Prenota visita", "حجز زيارة", "Записаться на просмотр"], ["Falar com corretor", "Talk to an agent", "Hablar con un corredor", "Parler à un agent", "Mit Makler sprechen", "Parla con un agente", "التحدث مع وسيط", "Связаться с агентом"], ["Salvar", "Save", "Guardar", "Enregistrer", "Speichern", "Salva", "حفظ", "Сохранить"], ["Abrir", "Open", "Abrir", "Ouvrir", "Öffnen", "Apri", "فتح", "Открыть"], ["Ver mais", "See more", "Ver más", "Voir plus", "Mehr sehen", "Vedi altro", "عرض المزيد", "Показать ещё"], ["Comparar", "Compare", "Comparar", "Comparer", "Vergleichen", "Confronta", "مقارنة", "Сравнить"], ["Mapa", "Map", "Mapa", "Carte", "Karte", "Mappa", "الخريطة", "Карта"], ["Global Map", "Global Map", "Mapa Global", "Carte Mondiale", "Globale Karte", "Mappa Globale", "الخريطة العالمية", "Глобальная карта"], ["Coleções", "Collections", "Colecciones", "Collections", "Kollektionen", "Collezioni", "المجموعات", "Коллекции"], ["Imóveis", "Properties", "Inmuebles", "Biens", "Immobilien", "Immobili", "العقارات", "Недвижимость"], ["Imóvel", "Property", "Inmueble", "Bien", "Immobilie", "Immobile", "عقار", "Объект"], ["Corretores", "Agents", "Corredores", "Agents", "Makler", "Agenti", "الوسطاء", "Агенты"], ["Corretor", "Agent", "Corredor", "Agent", "Makler", "Agente", "وسيط", "Агент"], ["Investidores", "Investors", "Inversores", "Investisseurs", "Investoren", "Investitori", "المستثمرون", "Инвесторы"], ["Famílias", "Families", "Familias", "Familles", "Familien", "Famiglie", "العائلات", "Семьи"], ["Preço", "Price", "Precio", "Prix", "Preis", "Prezzo", "السعر", "Цена"], ["A partir de", "Starting at", "Desde", "À partir de", "Ab", "A partire da", "ابتداءً من", "От"], ["Documentos", "Documents", "Documentos", "Documents", "Dokumente", "Documenti", "المستندات", "Документы"], ["Vídeo", "Video", "Video", "Vidéo", "Video", "Video", "فيديو", "Видео"], ["Vídeos", "Videos", "Videos", "Vidéos", "Videos", "Video", "مقاطع الفيديو", "Видео"], ["Instalar AYPPA°", "Install AYPPA°", "Instalar AYPPA°", "Installer AYPPA°", "AYPPA° installieren", "Installa AYPPA°", "تثبيت AYPPA°", "Установить AYPPA°"], ["Assistente", "Assistant", "Asistente", "Assistant", "Assistent", "Assistente", "المساعد", "Ассистент"], ["Notificações", "Notifications", "Notificaciones", "Notifications", "Benachrichtigungen", "Notifiche", "الإشعارات", "Уведомления"], ["Perfil", "Profile", "Perfil", "Profil", "Profil", "Profilo", "الملف الشخصي", "Профиль"], ["Minha conta", "My account", "Mi cuenta", "Mon compte", "Mein Konto", "Il mio account", "حسابي", "Мой аккаунт"], ["Sair", "Sign out", "Salir", "Se déconnecter", "Abmelden", "Esci", "تسجيل الخروج", "Выйти"], ["Carregando", "Loading", "Cargando", "Chargement", "Laden", "Caricamento", "جارٍ التحميل", "Загрузка"], ["Todos os direitos reservados", "All rights reserved", "Todos los derechos reservados", "Tous droits réservés", "Alle Rechte vorbehalten", "Tutti i diritti riservati", "جميع الحقوق محفوظة", "Все права защищены"], ["MARCAS CURADAS", "CURATED BRANDS", "MARCAS CURADAS", "MARQUES SÉLECTIONNÉES", "KURATIERTE MARKEN", "MARCHI SELEZIONATI", "علامات مختارة", "ОТОБРАННЫХ БРЕНДОВ"], ["PORTFÓLIO GLOBAL", "GLOBAL PORTFOLIO", "PORTAFOLIO GLOBAL", "PORTEFEUILLE MONDIAL", "GLOBALES PORTFOLIO", "PORTAFOGLIO GLOBALE", "المحفظة العالمية", "ГЛОБАЛЬНОЕ ПОРТФОЛИО"], ["pessoas vendo agora", "people viewing now", "personas viendo ahora", "personnes regardent maintenant", "Personen sehen jetzt zu", "persone stanno guardando", "شخصًا يشاهد الآن", "человек смотрят сейчас"], ["valorização hoje", "appreciation today", "valorización hoy", "valorisation aujourd'hui", "Wertsteigerung heute", "valorizzazione oggi", "ارتفاع اليوم", "рост сегодня"], ["dia / valorização", "day / appreciation", "día / valorización", "jour / valorisation", "Tag / Wertsteigerung", "giorno / valorizzazione", "يوم / ارتفاع", "день / рост"], ["Américas", "Americas", "Américas", "Amériques", "Amerika", "Americhe", "الأمريكتان", "Америка"], ["Europa / Ásia / ME", "Europe / Asia / ME", "Europa / Asia / ME", "Europe / Asie / MO", "Europa / Asien / ME", "Europa / Asia / ME", "أوروبا / آسيا / الشرق الأوسط", "Европа / Азия / БВ"], ["Brasil", "Brazil", "Brasil", "Brésil", "Brasilien", "Brasile", "البرازيل", "Бразилия"], ["Apresentação institucional", "Institutional presentation", "Presentación institucional", "Présentation institutionnelle", "Institutionelle Präsentation", "Presentazione istituzionale", "عرض مؤسسي", "Институциональная презентация"], ["fotografia real do acervo", "real photograph from the collection", "fotografía real de la colección", "photographie réelle de la collection", "echtes Foto aus dem Bestand", "fotografia reale della collezione", "صورة حقيقية من المجموعة", "настоящее фото из каталога"], ["EFEITO KEN BURNS", "KEN BURNS EFFECT", "EFECTO KEN BURNS", "EFFET KEN BURNS", "KEN-BURNS-EFFEKT", "EFFETTO KEN BURNS", "تأثير كين بيرنز", "ЭФФЕКТ КЕНА БЁРНСА"], ["Anterior", "Previous", "Anterior", "Précédent", "Zurück", "Precedente", "السابق", "Назад"], ["Próximo", "Next", "Siguiente", "Suivant", "Weiter", "Successivo", "التالي", "Далее"], ["Pausar", "Pause", "Pausar", "Pause", "Pause", "Pausa", "إيقاف مؤقت", "Пауза"], ["Continuar", "Continue", "Continuar", "Continuer", "Weiter", "Continua", "متابعة", "Продолжить"], ["Cancelar", "Cancel", "Cancelar", "Annuler", "Abbrechen", "Annulla", "إلغاء", "Отмена"], ["Confirmar", "Confirm", "Confirmar", "Confirmer", "Bestätigen", "Conferma", "تأكيد", "Подтвердить"], ["Enviar", "Send", "Enviar", "Envoyer", "Senden", "Invia", "إرسال", "Отправить"], ["Nome", "Name", "Nombre", "Nom", "Name", "Nome", "الاسم", "Имя"], ["E-mail", "Email", "Correo electrónico", "E-mail", "E-Mail", "Email", "البريد الإلكتروني", "Эл. почта"], ["Telefone", "Phone", "Teléfono", "Téléphone", "Telefon", "Telefono", "الهاتف", "Телефон"], ["Cidade", "City", "Ciudad", "Ville", "Stadt", "Città", "المدينة", "Город"], ["Endereço", "Address", "Dirección", "Adresse", "Adresse", "Indirizzo", "العنوان", "Адрес"], ["Quartos", "Bedrooms", "Dormitorios", "Chambres", "Schlafzimmer", "Camere", "غرف النوم", "Спальни"], ["Banheiros", "Bathrooms", "Baños", "Salles de bain", "Badezimmer", "Bagni", "الحمامات", "Ванные"], ["Área", "Area", "Área", "Surface", "Fläche", "Superficie", "المساحة", "Площадь"], ["Ao vivo", "Live", "En vivo", "En direct", "Live", "Dal vivo", "مباشر", "В эфире"], ["AO VIVO", "LIVE", "EN VIVO", "EN DIRECT", "LIVE", "DAL VIVO", "مباشر", "В ЭФИРЕ"], ["Entrar ao vivo", "Join live", "Entrar en vivo", "Rejoindre le direct", "Live beitreten", "Entra dal vivo", "الانضمام مباشرة", "Войти в эфир"], ["Rede de corretores", "Agent network", "Red de corredores", "Réseau d'agents", "Maklernetzwerk", "Rete di agenti", "شبكة الوسطاء", "Сеть агентов"], ["Estúdio", "Studio", "Estudio", "Studio", "Studio", "Studio", "الاستوديو", "Студия"], ["Minha loja", "My store", "Mi tienda", "Ma boutique", "Mein Shop", "Il mio negozio", "متجري", "Мой магазин"], ["Lojas", "Stores", "Tiendas", "Boutiques", "Shops", "Negozi", "المتاجر", "Магазины"], ["Imobiliárias", "Real estate agencies", "Inmobiliarias", "Agences immobilières", "Immobilienagenturen", "Agenzie immobiliari", "الوكالات العقارية", "Агентства недвижимости"], ["Incorporadoras", "Developers", "Incorporadoras", "Promoteurs", "Projektentwickler", "Incorporatrici", "المطورون", "Девелоперы"], ["Categorias", "Categories", "Categorías", "Catégories", "Kategorien", "Categorie", "الفئات", "Категории"], ["Explorar", "Explore", "Explorar", "Explorer", "Erkunden", "Esplora", "استكشاف", "Исследовать"], ["Descobrir", "Discover", "Descubrir", "Découvrir", "Entdecken", "Scopri", "اكتشاف", "Открыть"], ["Começar", "Start", "Empezar", "Commencer", "Starten", "Inizia", "ابدأ", "Начать"], ["Saiba mais", "Learn more", "Más información", "En savoir plus", "Mehr erfahren", "Scopri di più", "اعرف المزيد", "Подробнее"], ["Fale conosco", "Contact us", "Contáctenos", "Contactez-nous", "Kontaktieren Sie uns", "Contattaci", "تواصل معنا", "Свяжитесь с нами"], ["Privacidade", "Privacy", "Privacidad", "Confidentialité", "Datenschutz", "Privacy", "الخصوصية", "Конфиденциальность"], ["Termos de uso", "Terms of use", "Términos de uso", "Conditions d'utilisation", "Nutzungsbedingungen", "Termini di utilizzo", "شروط الاستخدام", "Условия использования"], ["Retornar", "Back", "Volver", "Retour", "Zurück", "Indietro", "عودة", "Назад"], ["← Retornar", "← Back", "← Volver", "← Retour", "← Zurück", "← Indietro", "← عودة", "← Назад"], ["VOLTAR À PÁGINA", "BACK TO PAGE", "VOLVER A LA PÁGINA", "RETOUR À LA PAGE", "ZURÜCK ZUR SEITE", "TORNA ALLA PAGINA", "العودة إلى الصفحة", "НАЗАД НА СТРАНИЦУ"], ["MAPA DA CONSTRUTORA", "DEVELOPER MAP", "MAPA DE LA CONSTRUCTORA", "CARTE DU PROMOTEUR", "KARTE DES BAUTRÄGERS", "MAPPA DELL'IMPRESA", "خريطة المطور", "КАРТА ЗАСТРОЙЩИКА"], ["GANDIN • CURADORIA | PORTFÓLIO", "GANDIN • CURATION | PORTFOLIO", "GANDIN • CURADURÍA | PORTAFOLIO", "GANDIN • SÉLECTION | PORTEFEUILLE", "GANDIN • KURATION | PORTFOLIO", "GANDIN • CURATELA | PORTFOGLIO", "GANDIN • التنسيق | المحفظة", "GANDIN • КУРАТОРСТВО | ПОРТФОЛИО"], ["CURADORIA | PORTFÓLIO", "CURATION | PORTFOLIO", "CURADURÍA | PORTAFOLIO", "SÉLECTION | PORTEFEUILLE", "KURATION | PORTFOLIO", "CURATELA | PORTFOGLIO", "التنسيق | المحفظة", "КУРАТОРСТВО | ПОРТФОЛИО"], ["GANDIN • Empreendimentos", "GANDIN • Developments", "GANDIN • Proyectos", "GANDIN • Projets", "GANDIN • Bauprojekte", "GANDIN • Progetti", "GANDIN • المشاريع", "GANDIN • Проекты"], ["FACHADA DO VILLA MAIORCA", "VILLA MAIORCA FACADE", "FACHADA DE VILLA MAIORCA", "FAÇADE DE VILLA MAIORCA", "FASSADE DER VILLA MAIORCA", "FACCIATA DI VILLA MAIORCA", "واجهة فيلا مايوركا", "ФАСАД VILLA MAIORCA"], ["Exterior • empreendimento e entorno", "Exterior • development and surroundings", "Exterior • proyecto y entorno", "Extérieur • projet et environs", "Außenbereich • Projekt und Umgebung", "Esterno • progetto e dintorni", "الخارج • المشروع والمحيط", "Экстерьер • проект и окружение"], ["FRENTE AVENIDA ALTO PADRÃO", "AVENUE FRONTAGE, HIGH STANDARD", "FRENTE A LA AVENIDA, ALTO ESTÁNDAR", "FACE AVENUE, HAUT STANDING", "AVENUEFRONT, HOHER STANDARD", "FRONTE VIALE, ALTO LIVELLO", "واجهة على الجادة، مستوى راقٍ", "ФАСАД НА ПРОСПЕКТ, ВЫСОКИЙ СТАНДАРТ"], ["PLATAFORMA AYPPA OFICIAL", "OFFICIAL AYPPA PLATFORM", "PLATAFORMA OFICIAL AYPPA", "PLATEFORME OFFICIELLE AYPPA", "OFFIZIELLE AYPPA-PLATTFORM", "PIATTAFORMA UFFICIALE AYPPA", "منصة AYPPA الرسمية", "ОФИЦИАЛЬНАЯ ПЛАТФОРМА AYPPA"], ["3 pessoas vendo agora", "3 people viewing now", "3 personas viendo ahora", "3 personnes regardent maintenant", "3 Personen sehen gerade zu", "3 persone stanno guardando", "3 أشخاص يشاهدون الآن", "3 человека смотрят сейчас"], ["Obras (WORKS)", "WORKS", "OBRAS", "TRAVAUX", "BAUARBEITEN", "LAVORI", "الأعمال", "РАБОТЫ"], ["Information", "Information", "Información", "Informations", "Informationen", "Informazioni", "المعلومات", "Информация"], ["Tables", "Tables", "Tablas", "Tableaux", "Tabellen", "Tabelle", "الجداول", "Таблицы"], ["Back to showcase", "Back to showcase", "Volver a la vitrina", "Retour à la vitrine", "Zurück zur Vitrine", "Torna alla vetrina", "العودة إلى العرض", "Назад к витрине"], ["View curation panel", "View curation panel", "Ver panel de curaduría", "Voir le panneau de sélection", "Kurationspanel ansehen", "Vedi pannello di curatela", "عرض لوحة التنسيق", "Открыть панель кураторства"], ["Select your language", "Select your language", "Seleccione su idioma", "Sélectionnez votre langue", "Sprache auswählen", "Seleziona la tua lingua", "اختر لغتك", "Выберите язык"], ["Local time", "Local time", "Hora local", "Heure locale", "Ortszeit", "Ora locale", "الوقت المحلي", "Местное время"], ["Choose a developer to explore its portfolio", "Choose a developer to explore its portfolio", "Elija una constructora para explorar su portafolio", "Choisissez un promoteur pour explorer son portefeuille", "Wählen Sie einen Bauträger und entdecken Sie sein Portfolio", "Scegli un'impresa per esplorare il suo portafoglio", "اختر مطورًا لاستكشاف محفظته", "Выберите застройщика, чтобы изучить его портфолио"]];
  const LOCALES = ["pt-BR", "en-US", "es-ES", "fr-FR", "de-DE", "it-IT", "ar-AE", "ru-RU"];
  const EXTRA_ROWS = [
  [
    "Relógio e idiomas",
    "Clock and languages",
    "Reloj e idiomas",
    "Horloge et langues",
    "Uhr und Sprachen",
    "Orologio e lingue",
    "الساعة واللغات",
    "Часы и языки"
  ],
  [
    "Hora local",
    "Local time",
    "Hora local",
    "Heure locale",
    "Ortszeit",
    "Ora locale",
    "الوقت المحلي",
    "Местное время"
  ],
  [
    "HORÁRIO LOCAL",
    "LOCAL TIME",
    "HORA LOCAL",
    "HEURE LOCALE",
    "ORTSZEIT",
    "ORA LOCALE",
    "الوقت المحلي",
    "МЕСТНОЕ ВРЕМЯ"
  ],
  [
    "Mago da Ayppa",
    "AYPPA Mago",
    "Mago de AYPPA",
    "Mago d’AYPPA",
    "AYPPA Mago",
    "Mago di AYPPA",
    "ماغو AYPPA",
    "Маго AYPPA"
  ],
  [
    "Abrir Leque do Mago",
    "Open the Mago menu",
    "Abrir el menú del Mago",
    "Ouvrir le menu du Mago",
    "Mago-Menü öffnen",
    "Apri il menu del Mago",
    "فتح قائمة ماغو",
    "Открыть меню Маго"
  ],
  [
    "Abrir AYPPA° FLYP°",
    "Open AYPPA° FLYP°",
    "Abrir AYPPA° FLYP°",
    "Ouvrir AYPPA° FLYP°",
    "AYPPA° FLYP° öffnen",
    "Apri AYPPA° FLYP°",
    "فتح AYPPA° FLYP°",
    "Открыть AYPPA° FLYP°"
  ],
  [
    "Pausar faixa de lojas",
    "Pause the store ticker",
    "Pausar la franja de tiendas",
    "Mettre en pause le bandeau des boutiques",
    "Ladenlaufband pausieren",
    "Metti in pausa la fascia dei negozi",
    "إيقاف شريط المتاجر مؤقتًا",
    "Приостановить строку магазинов"
  ],
  [
    "Selecione uma construtora • Abra a curadoria • Explorar empreendimentos e unidades",
    "Select a developer • Open the curated collection • Explore developments and units",
    "Seleccione una constructora • Abra la selección • Explore proyectos y unidades",
    "Sélectionnez un promoteur • Ouvrez la sélection • Explorez les projets et les logements",
    "Bauträger auswählen • Auswahl öffnen • Projekte und Einheiten erkunden",
    "Seleziona un costruttore • Apri la selezione • Esplora progetti e unità",
    "اختر شركة إنشاءات • افتح المجموعة المختارة • استكشف المشاريع والوحدات",
    "Выберите застройщика • Откройте подборку • Изучите проекты и объекты"
  ],
  [
    "Relógio estático GANDIM · Idioma",
    "GANDIM static clock · Language",
    "Reloj estático GANDIM · Idioma",
    "Horloge statique GANDIM · Langue",
    "Statische GANDIM-Uhr · Sprache",
    "Orologio statico GANDIM · Lingua",
    "ساعة GANDIM الثابتة · اللغة",
    "Статичные часы GANDIM · Язык"
  ],
  [
    "Carregando imagem…",
    "Loading image…",
    "Cargando imagen…",
    "Chargement de l’image…",
    "Bild wird geladen…",
    "Caricamento immagine…",
    "جارٍ تحميل الصورة…",
    "Загрузка изображения…"
  ],
  [
    "Confirmação da ficha indisponível no momento.",
    "Record confirmation is currently unavailable.",
    "La confirmación de la ficha no está disponible en este momento.",
    "La confirmation de la fiche est actuellement indisponible.",
    "Die Bestätigung des Datensatzes ist derzeit nicht verfügbar.",
    "La conferma della scheda non è al momento disponibile.",
    "تأكيد السجل غير متاح حاليًا.",
    "Подтверждение карточки сейчас недоступно."
  ],
  [
    "Confirmação pendente; os dados continuam protegidos.",
    "Confirmation pending; the data remains protected.",
    "Confirmación pendiente; los datos siguen protegidos.",
    "Confirmation en attente ; les données restent protégées.",
    "Bestätigung ausstehend; die Daten bleiben geschützt.",
    "Conferma in attesa; i dati restano protetti.",
    "التأكيد قيد الانتظار؛ تظل البيانات محمية.",
    "Подтверждение ожидается; данные остаются защищёнными."
  ],
  [
    "Derivado do snapshot canônico desta sessão.",
    "Derived from the official data snapshot for this session.",
    "Derivado de la instantánea de datos oficiales de esta sesión.",
    "Issu de l’instantané des données officielles de cette session.",
    "Aus dem offiziellen Datenstand dieser Sitzung abgeleitet.",
    "Derivato dall’istantanea dei dati ufficiali di questa sessione.",
    "مستمد من لقطة البيانات الرسمية لهذه الجلسة.",
    "Получено из снимка официальных данных текущего сеанса."
  ],
  [
    "Ficha confirmada nesta sessão.",
    "Record confirmed in this session.",
    "Ficha confirmada en esta sesión.",
    "Fiche confirmée dans cette session.",
    "Datensatz in dieser Sitzung bestätigt.",
    "Scheda confermata in questa sessione.",
    "تم تأكيد السجل في هذه الجلسة.",
    "Карточка подтверждена в этом сеансе."
  ],
  [
    "Imagem indisponível nesta sessão.",
    "Image unavailable in this session.",
    "Imagen no disponible en esta sesión.",
    "Image indisponible dans cette session.",
    "Bild in dieser Sitzung nicht verfügbar.",
    "Immagine non disponibile in questa sessione.",
    "الصورة غير متاحة في هذه الجلسة.",
    "Изображение недоступно в этом сеансе."
  ],
  [
    "Imagem não cadastrada",
    "No image on record",
    "Imagen no registrada",
    "Aucune image enregistrée",
    "Kein Bild hinterlegt",
    "Immagine non registrata",
    "لا توجد صورة مسجلة",
    "Изображение не зарегистрировано"
  ],
  [
    "Imagens não cadastradas nesta ficha.",
    "No images on record for this listing.",
    "No hay imágenes registradas en esta ficha.",
    "Aucune image enregistrée dans cette fiche.",
    "Für diesen Datensatz sind keine Bilder hinterlegt.",
    "Nessuna immagine registrata in questa scheda.",
    "لا توجد صور مسجلة في هذه البطاقة.",
    "В этой карточке нет зарегистрированных изображений."
  ],
  [
    "Não foi possível abrir a ficha privada nesta sessão.",
    "The private record could not be opened in this session.",
    "No se pudo abrir la ficha privada en esta sesión.",
    "Impossible d’ouvrir la fiche privée dans cette session.",
    "Der private Datensatz konnte in dieser Sitzung nicht geöffnet werden.",
    "Non è stato possibile aprire la scheda privata in questa sessione.",
    "تعذر فتح السجل الخاص في هذه الجلسة.",
    "Не удалось открыть закрытую карточку в этом сеансе."
  ],
  [
    "PDF original não cadastrado nesta ficha.",
    "No original PDF on record for this listing.",
    "No hay un PDF original registrado en esta ficha.",
    "Aucun PDF original enregistré dans cette fiche.",
    "Für diesen Datensatz ist keine Original-PDF hinterlegt.",
    "Nessun PDF originale registrato in questa scheda.",
    "لا يوجد ملف PDF أصلي مسجل في هذه البطاقة.",
    "В этой карточке нет зарегистрированного оригинального PDF."
  ],
  [
    "Plantas não cadastradas nesta ficha.",
    "No floor plans on record for this listing.",
    "No hay planos registrados en esta ficha.",
    "Aucun plan enregistré dans cette fiche.",
    "Für diesen Datensatz sind keine Grundrisse hinterlegt.",
    "Nessuna planimetria registrata in questa scheda.",
    "لا توجد مخططات مسجلة في هذه البطاقة.",
    "В этой карточке нет зарегистрированных планировок."
  ],
  [
    "Tabela",
    "Table",
    "Tabla",
    "Tableau",
    "Tabelle",
    "Tabella",
    "جدول",
    "Таблица"
  ],
  [
    "Tour não cadastrado nesta ficha.",
    "No tour on record for this listing.",
    "No hay una visita registrada en esta ficha.",
    "Aucune visite enregistrée dans cette fiche.",
    "Für diesen Datensatz ist keine Besichtigung hinterlegt.",
    "Nessun tour registrato in questa scheda.",
    "لا توجد جولة مسجلة في هذه البطاقة.",
    "В этой карточке нет зарегистрированного тура."
  ],
  [
    "Unidades não cadastradas nesta ficha.",
    "No units on record for this listing.",
    "No hay unidades registradas en esta ficha.",
    "Aucun logement enregistré dans cette fiche.",
    "Für diesen Datensatz sind keine Einheiten hinterlegt.",
    "Nessuna unità registrata in questa scheda.",
    "لا توجد وحدات مسجلة في هذه البطاقة.",
    "В этой карточке нет зарегистрированных объектов."
  ],
  [
    "Não foi possível carregar os empreendimentos. Reabra esta página para tentar novamente.",
    "The developments could not be loaded. Reopen this page to try again.",
    "No se pudieron cargar los proyectos. Vuelva a abrir esta página para intentarlo de nuevo.",
    "Impossible de charger les projets. Rouvrez cette page pour réessayer.",
    "Die Projekte konnten nicht geladen werden. Öffnen Sie diese Seite erneut, um es noch einmal zu versuchen.",
    "Impossibile caricare i progetti. Riapri questa pagina per riprovare.",
    "تعذر تحميل المشاريع. أعد فتح هذه الصفحة للمحاولة مرة أخرى.",
    "Не удалось загрузить проекты. Откройте эту страницу снова, чтобы повторить попытку."
  ],
  [
    "Reforços",
    "Additional payments",
    "Pagos adicionales",
    "Versements complémentaires",
    "Zusätzliche Zahlungen",
    "Pagamenti aggiuntivi",
    "دفعات إضافية",
    "Дополнительные платежи"
  ],
  [
    "Não previsto na tabela (R$ 0,00)",
    "Not provided for in the table (R$ 0,00)",
    "No previsto en la tabla (R$ 0,00)",
    "Non prévu dans le tableau (R$ 0,00)",
    "In der Tabelle nicht vorgesehen (R$ 0,00)",
    "Non previsto nella tabella (R$ 0,00)",
    "غير منصوص عليه في الجدول (R$ 0,00)",
    "Не предусмотрено в таблице (R$ 0,00)"
  ],
  [
    "Permutas máximas de 50% com avaliação da GANDIN",
    "Trade-ins up to 50%, subject to GANDIN valuation",
    "Permutas de hasta el 50%, sujetas a valoración de GANDIN",
    "Échanges jusqu’à 50 %, sous réserve de l’évaluation de GANDIN",
    "Tauschgeschäfte bis zu 50%, vorbehaltlich der Bewertung durch GANDIN",
    "Permute fino al 50%, soggette alla valutazione di GANDIN",
    "مبادلات حتى 50%، وفق تقييم GANDIN",
    "Обмен до 50% при оценке GANDIN"
  ],
  [
    "Os preços e condições de pagamentos poderão ser alterados pela construtora, sem prévia comunicação às imobiliárias",
    "Prices and payment terms may be changed by the developer without prior notice to real estate agencies",
    "La constructora podrá modificar los precios y las condiciones de pago sin aviso previo a las inmobiliarias",
    "Le promoteur peut modifier les prix et les conditions de paiement sans préavis aux agences immobilières",
    "Preise und Zahlungsbedingungen können vom Bauträger ohne vorherige Mitteilung an die Immobilienagenturen geändert werden",
    "Il costruttore può modificare prezzi e condizioni di pagamento senza preavviso alle agenzie immobiliari",
    "قد تغير شركة الإنشاءات الأسعار وشروط الدفع دون إخطار مسبق للوكالات العقارية",
    "Застройщик может изменить цены и условия оплаты без предварительного уведомления агентств недвижимости"
  ],
  [
    "Informações dos documentos cadastrados. Disponibilidade e condições sujeitas à confirmação com a construtora; não é estoque ao vivo.",
    "Information from the documents on record. Availability and terms are subject to confirmation with the developer; this is not live inventory.",
    "Información de los documentos registrados. La disponibilidad y las condiciones deben confirmarse con la constructora; no es un inventario en tiempo real.",
    "Informations issues des documents enregistrés. La disponibilité et les conditions sont à confirmer avec le promoteur ; il ne s’agit pas d’un inventaire en temps réel.",
    "Informationen aus den hinterlegten Dokumenten. Verfügbarkeit und Bedingungen müssen beim Bauträger bestätigt werden; dies ist kein Live-Bestand.",
    "Informazioni dai documenti registrati. Disponibilità e condizioni devono essere confermate con il costruttore; non è un inventario in tempo reale.",
    "معلومات من الوثائق المسجلة. يجب تأكيد التوفر والشروط مع شركة الإنشاءات؛ هذا ليس مخزونًا مباشرًا.",
    "Информация из зарегистрированных документов. Наличие и условия необходимо подтвердить у застройщика; это не данные о наличии в реальном времени."
  ],
  [
    "área de lazer de",
    "leisure area of",
    "zona de ocio de",
    "espace de loisirs de",
    "Freizeitbereich von",
    "area ricreativa di",
    "مساحة ترفيهية تبلغ",
    "зона отдыха площадью"
  ],
  [
    "piscina adulto com bar molhado",
    "adult swimming pool with a swim-up bar",
    "piscina para adultos con bar acuático",
    "piscine pour adultes avec bar aquatique",
    "Erwachsenenpool mit Poolbar",
    "piscina per adulti con bar acquatico",
    "مسبح للكبار مع بار داخل المسبح",
    "бассейн для взрослых с баром в воде"
  ],
  [
    "piscina infantil",
    "children’s pool",
    "piscina infantil",
    "piscine pour enfants",
    "Kinderpool",
    "piscina per bambini",
    "مسبح للأطفال",
    "детский бассейн"
  ],
  [
    "salão de festas",
    "party room",
    "salón de fiestas",
    "salle de réception",
    "Veranstaltungsraum",
    "sala per feste",
    "قاعة احتفالات",
    "зал для мероприятий"
  ],
  [
    "sala de jogos/Pub",
    "games room/pub",
    "sala de juegos/pub",
    "salle de jeux/pub",
    "Spielzimmer/Pub",
    "sala giochi/pub",
    "غرفة ألعاب/حانة",
    "игровая комната/паб"
  ],
  [
    "academia e playground",
    "gym and playground",
    "gimnasio y parque infantil",
    "salle de sport et aire de jeux",
    "Fitnessraum und Spielplatz",
    "palestra e parco giochi",
    "صالة رياضية ومنطقة ألعاب",
    "тренажёрный зал и игровая площадка"
  ],
  [
    "tipologia geral",
    "general configuration",
    "configuración general",
    "configuration générale",
    "allgemeine Aufteilung",
    "configurazione generale",
    "التكوين العام",
    "общая планировка"
  ],
  [
    "apartamentos por andar",
    "apartments per floor",
    "apartamentos por planta",
    "appartements par étage",
    "Wohnungen pro Etage",
    "appartamenti per piano",
    "شقق في كل طابق",
    "квартиры на этаже"
  ],
  [
    "obra concluída em dezembro de",
    "construction completed in December",
    "obra terminada en diciembre de",
    "construction achevée en décembre",
    "Bau fertiggestellt im Dezember",
    "costruzione completata a dicembre",
    "اكتمل البناء في ديسمبر",
    "строительство завершено в декабре"
  ]
];
  // Preserva o dicionário existente e completa mensagens de interface sem alterar cadastros.
  const DICT = new Map();
  for (const existing of ROWS) {
    if (!Array.isArray(existing) || existing.length !== LOCALES.length) continue;
    const row = existing.slice();
    if (row[0] === "Lazer e rooftop") row[5] = "Servizi ricreativi e terrazza panoramica";
    DICT.set(row[0], row);
  }
  const ENTRY_ROWS = [
  [
    "Autorização de divulgação declarada pelo usuário deste projeto em 09/10/2026. A fonte verifica a procedência da imagem; não comprova KYC, título de propriedade ou disponibilidade.",
    "Permission to publish declared by this project's user on 09/10/2026. The source verifies the image's provenance; it does not establish KYC, ownership title or availability.",
    "Autorización de difusión declarada por el usuario de este proyecto el 09/10/2026. La fuente verifica la procedencia de la imagen; no acredita KYC, el título de propiedad ni la disponibilidad.",
    "Autorisation de diffusion déclarée par l’utilisateur de ce projet le 09/10/2026. La source vérifie la provenance de l’image ; elle ne prouve pas le KYC, le titre de propriété ou la disponibilité.",
    "Der Nutzer dieses Projekts erklärte am 09/10/2026 die Genehmigung zur Veröffentlichung. Die Quelle bestätigt die Herkunft des Bildes; sie belegt weder KYC noch Eigentumstitel oder Verfügbarkeit.",
    "Autorizzazione alla pubblicazione dichiarata dall’utente di questo progetto il 09/10/2026. La fonte verifica la provenienza dell’immagine; non comprova KYC, titolo di proprietà o disponibilità.",
    "إذن النشر مُعلن من مستخدم هذا المشروع بتاريخ 09/10/2026. يتحقق المصدر من منشأ الصورة؛ ولا يثبت إجراءات KYC أو سند الملكية أو التوفر.",
    "Разрешение на публикацию заявлено пользователем этого проекта 09/10/2026. Источник подтверждает происхождение изображения, но не подтверждает KYC, документ о праве собственности или наличие."
  ],
  [
    "A página parceira aberta não mostra preço; mostra “Consulte disponibilidade”. Portanto priceBRL é null e não foi usado o R$ 5.490.000 fornecido no contexto.",
    "The partner page that was opened does not show a price; it says “Check availability”. Therefore priceBRL is null, and the R$ 5.490.000 provided in the context was not used.",
    "La página asociada abierta no muestra un precio; indica “Consulte disponibilidad”. Por tanto, priceBRL es null y no se utilizó el R$ 5.490.000 proporcionado en el contexto.",
    "La page partenaire ouverte n’affiche aucun prix ; elle indique « Consultez la disponibilité ». Ainsi, priceBRL est null et le montant R$ 5.490.000 fourni dans le contexte n’a pas été utilisé.",
    "Die geöffnete Partnerseite zeigt keinen Preis, sondern „Verfügbarkeit anfragen“. Daher ist priceBRL null, und die im Kontext angegebenen R$ 5.490.000 wurden nicht verwendet.",
    "La pagina partner aperta non mostra un prezzo; indica “Verificare la disponibilità”. Pertanto priceBRL è null e non è stato utilizzato l’importo R$ 5.490.000 fornito nel contesto.",
    "صفحة الشريك المفتوحة لا تعرض سعرًا؛ بل تعرض «استفسر عن التوفر». لذلك فإن priceBRL هو null، ولم يُستخدم المبلغ R$ 5.490.000 الوارد في السياق.",
    "Открытая страница партнёра не указывает цену; на ней написано «Уточните наличие». Поэтому priceBRL имеет значение null, а сумма R$ 5.490.000 из контекста не использовалась."
  ],
  [
    "Não validei uma contagem de 26 fotos: a galeria DOM nativa verificável da unidade 401 contém cinco links. Não foram incluídas miniaturas, srcset, cover de compartilhamento nem variantes responsivas como imagens adicionais.",
    "I did not validate a count of 26 photos: the verifiable native DOM gallery for unit 401 contains five links. Thumbnails, srcset, sharing covers and responsive variants were not included as additional images.",
    "No validé un total de 26 fotos: la galería DOM nativa verificable de la unidad 401 contiene cinco enlaces. No se incluyeron miniaturas, srcset, portadas para compartir ni variantes adaptables como imágenes adicionales.",
    "Je n’ai pas validé un total de 26 photos : la galerie DOM native vérifiable du logement 401 contient cinq liens. Les miniatures, srcset, couvertures de partage et variantes adaptatives n’ont pas été incluses comme images supplémentaires.",
    "Ich habe eine Anzahl von 26 Fotos nicht bestätigt: Die überprüfbare native DOM-Galerie der Einheit 401 enthält fünf Links. Vorschaubilder, srcset, Titelbilder zum Teilen und responsive Varianten wurden nicht als zusätzliche Bilder berücksichtigt.",
    "Non ho convalidato un totale di 26 foto: la galleria DOM nativa verificabile dell’unità 401 contiene cinque link. Miniature, srcset, copertine di condivisione e varianti responsive non sono state incluse come immagini aggiuntive.",
    "لم أتحقق من عدد يبلغ 26 صورة: يحتوي معرض DOM الأصلي القابل للتحقق للوحدة 401 على خمسة روابط. لم تُحتسب الصور المصغرة أو srcset أو صور المشاركة أو النسخ المتجاوبة كصور إضافية.",
    "Я не подтвердил количество в 26 фотографий: проверяемая нативная DOM-галерея объекта 401 содержит пять ссылок. Миниатюры, srcset, обложки для публикации и адаптивные варианты не включались как дополнительные изображения."
  ],
  [
    "Foram excluídos logos, avatares, imagens de decorados de outras unidades e plantas DWV, pois não são links nativos da galeria de fotos da unidade 401.",
    "Logos, avatars, images of show-apartment interiors from other units and DWV floor plans were excluded because they are not native links from unit 401's photo gallery.",
    "Se excluyeron logos, avatares, imágenes de apartamentos decorados de otras unidades y planos DWV, porque no son enlaces nativos de la galería de fotos de la unidad 401.",
    "Les logos, avatars, images d’appartements témoins d’autres logements et plans DWV ont été exclus, car ils ne sont pas des liens natifs de la galerie de photos du logement 401.",
    "Logos, Avatare, Bilder von Musterwohnungen anderer Einheiten und DWV-Grundrisse wurden ausgeschlossen, da sie keine nativen Links der Fotogalerie der Einheit 401 sind.",
    "Sono stati esclusi loghi, avatar, immagini di appartamenti arredati di altre unità e planimetrie DWV, perché non sono link nativi della galleria fotografica dell’unità 401.",
    "استُبعدت الشعارات والصور الرمزية وصور الشقق النموذجية لوحدات أخرى ومخططات DWV، لأنها ليست روابط أصلية في معرض صور الوحدة 401.",
    "Логотипы, аватары, изображения демонстрационных интерьеров других объектов и планы DWV исключены, поскольку они не являются нативными ссылками фотогалереи объекта 401."
  ],
  [
    "Nuvem Imobiliária foi tratada apenas como fonte parceira pública; não foi feita afirmação de certificação legal. Nenhum arquivo foi baixado, projeto foi editado, formulário enviado ou login solicitado.",
    "Nuvem Imobiliária was treated only as a public partner source; no claim of legal certification was made. No file was downloaded, no project was edited, no form was submitted and no login was requested.",
    "Nuvem Imobiliária se trató únicamente como una fuente asociada pública; no se afirmó ninguna certificación legal. No se descargó ningún archivo, editó ningún proyecto, envió ningún formulario ni solicitó ningún inicio de sesión.",
    "Nuvem Imobiliária a été traitée uniquement comme une source partenaire publique ; aucune certification juridique n’a été affirmée. Aucun fichier n’a été téléchargé, aucun projet modifié, aucun formulaire envoyé et aucune connexion demandée.",
    "Nuvem Imobiliária wurde ausschließlich als öffentliche Partnerquelle behandelt; eine rechtliche Zertifizierung wurde nicht behauptet. Es wurde keine Datei heruntergeladen, kein Projekt bearbeitet, kein Formular versendet und keine Anmeldung angefordert.",
    "Nuvem Imobiliária è stata trattata solo come fonte partner pubblica; non è stata dichiarata alcuna certificazione legale. Nessun file è stato scaricato, nessun progetto modificato, nessun modulo inviato e nessun accesso richiesto.",
    "عوملت Nuvem Imobiliária فقط كمصدر شريك عام؛ ولم يُدّعَ وجود اعتماد قانوني. لم يُنزّل أي ملف، ولم يُعدّل أي مشروع، ولم يُرسل أي نموذج، ولم يُطلب تسجيل دخول.",
    "Nuvem Imobiliária рассматривалась только как открытый источник партнёра; заявление о юридической сертификации не делалось. Файлы не загружались, проекты не редактировались, формы не отправлялись и вход в аккаунт не запрашивался."
  ],
  [
    "Tipos finais das mídias conferidos visualmente após download; documentos e renders não contam como fotografias.",
    "Final media types checked visually after downloading; documents and renders do not count as photographs.",
    "Tipos finales de los medios comprobados visualmente tras la descarga; los documentos y renders no cuentan como fotografías.",
    "Types définitifs des médias vérifiés visuellement après téléchargement ; les documents et rendus ne comptent pas comme photographies.",
    "Die endgültigen Medientypen wurden nach dem Download visuell geprüft; Dokumente und Renderings zählen nicht als Fotografien.",
    "Tipi finali dei contenuti multimediali verificati visivamente dopo il download; documenti e rendering non contano come fotografie.",
    "تم التحقق بصريًا من الأنواع النهائية للوسائط بعد التنزيل؛ ولا تُحتسب المستندات والتصييرات كصور فوتوغرافية.",
    "Окончательные типы медиа визуально проверены после загрузки; документы и рендеры не считаются фотографиями."
  ],
  [
    "Ver fonte e resolução de cada imagem",
    "View the source and resolution of each image",
    "Ver la fuente y la resolución de cada imagen",
    "Voir la source et la résolution de chaque image",
    "Quelle und Auflösung jedes Bildes ansehen",
    "Vedi la fonte e la risoluzione di ogni immagine",
    "عرض مصدر كل صورة ودقتها",
    "Посмотреть источник и разрешение каждого изображения"
  ],
  [
    "unidades com preço · VGV do acervo curado tabelado",
    "units with a listed price · VGV of the curated inventory with listed prices",
    "unidades con precio · VGV del inventario curado con precios tabulados",
    "logements avec un prix · VGV de l’inventaire sélectionné avec prix indiqués",
    "Einheiten mit Preis · VGV des kuratierten Bestands mit ausgewiesenen Preisen",
    "unità con prezzo · VGV dell’inventario selezionato con prezzi indicati",
    "وحدات ذات سعر مُدرج · VGV للمخزون المنتقى ذي الأسعار المُدرجة",
    "объекты с указанной ценой · VGV отобранного фонда с указанными ценами"
  ],
  [
    "· previsão registrada no PDF:",
    "· expected date recorded in the PDF:",
    "· fecha prevista registrada en el PDF:",
    "· date prévue indiquée dans le PDF :",
    "· voraussichtliches Datum laut PDF:",
    "· data prevista riportata nel PDF:",
    "· الموعد المتوقع المسجل في ملف PDF:",
    "· ожидаемая дата, указанная в PDF:"
  ],
  [
    "Soma nominal do fluxo:",
    "Nominal payment schedule total:",
    "Total nominal del calendario de pagos:",
    "Total nominal de l’échéancier de paiement :",
    "Nominalsumme des Zahlungsplans:",
    "Totale nominale del piano di pagamento:",
    "الإجمالي الاسمي لجدول الدفعات:",
    "Номинальная сумма графика платежей:"
  ],
  [
    "Informações institucionais",
    "Institutional information",
    "Información institucional",
    "Informations institutionnelles",
    "Institutionelle Informationen",
    "Informazioni istituzionali",
    "معلومات مؤسسية",
    "Информация об организации"
  ],
  [
    "Administração",
    "Administration",
    "Administración",
    "Administration",
    "Verwaltung",
    "Amministrazione",
    "الإدارة",
    "Управление"
  ],
  [
    "Informações institucionais fornecidas pelo titular do projeto. Esta página não substitui documentos de registro da empresa, termos contratuais ou política de privacidade.",
    "Institutional information provided by the project owner. This page does not replace company registration documents, contractual terms or the privacy policy.",
    "Información institucional proporcionada por el titular del proyecto. Esta página no sustituye los documentos de registro de la empresa, las condiciones contractuales ni la política de privacidad.",
    "Informations institutionnelles fournies par le titulaire du projet. Cette page ne remplace pas les documents d’immatriculation de l’entreprise, les conditions contractuelles ou la politique de confidentialité.",
    "Institutionelle Informationen des Projektinhabers. Diese Seite ersetzt weder Unternehmensregistrierungsdokumente noch Vertragsbedingungen oder Datenschutzrichtlinien.",
    "Informazioni istituzionali fornite dal titolare del progetto. Questa pagina non sostituisce i documenti di registrazione dell’azienda, le condizioni contrattuali o l’informativa sulla privacy.",
    "معلومات مؤسسية مقدمة من صاحب المشروع. لا تحل هذه الصفحة محل مستندات تسجيل الشركة أو الشروط التعاقدية أو سياسة الخصوصية.",
    "Информация об организации предоставлена владельцем проекта. Эта страница не заменяет регистрационные документы компании, договорные условия или политику конфиденциальности."
  ],
  [
    "A prévia é exclusivamente frontend. Não realiza pagamentos, assinatura de contratos ou envio automático de cadastros.",
    "The preview is frontend only. It does not process payments, sign contracts or automatically submit registrations.",
    "La vista previa es exclusivamente frontend. No procesa pagos, firma contratos ni envía registros automáticamente.",
    "L’aperçu est exclusivement frontend. Il ne traite aucun paiement, ne signe aucun contrat et n’envoie aucune inscription automatiquement.",
    "Die Vorschau umfasst ausschließlich das Frontend. Sie verarbeitet keine Zahlungen, unterzeichnet keine Verträge und übermittelt keine Registrierungen automatisch.",
    "L’anteprima è esclusivamente frontend. Non elabora pagamenti, firma contratti o invia registrazioni automaticamente.",
    "المعاينة واجهة أمامية فقط. لا تعالج المدفوعات أو توقّع العقود أو ترسل التسجيلات تلقائيًا.",
    "Предварительная версия содержит только frontend. Она не обрабатывает платежи, не подписывает договоры и не отправляет регистрации автоматически."
  ],
  [
    "dezembro 2020",
    "December 2020",
    "diciembre 2020",
    "décembre 2020",
    "Dezember 2020",
    "dicembre 2020",
    "ديسمبر 2020",
    "декабрь 2020"
  ],
  [
    ". A tabela não comprova entrega concluída; disponibilidade sujeita a confirmação.",
    ". The table is not proof of completed handover; availability is subject to confirmation.",
    ". La tabla no acredita una entrega completada; la disponibilidad está sujeta a confirmación.",
    ". Le tableau ne prouve pas que la livraison est achevée ; la disponibilité reste à confirmer.",
    ". Die Tabelle belegt keine abgeschlossene Übergabe; die Verfügbarkeit muss bestätigt werden.",
    ". La tabella non prova che la consegna sia stata completata; la disponibilità è soggetta a conferma.",
    ". الجدول لا يثبت اكتمال التسليم؛ ويخضع التوفر للتأكيد.",
    ". Таблица не подтверждает завершённую передачу объекта; наличие требует подтверждения."
  ],
  [
    ". Não inclui correções futuras. Repasse40% do modelo não foi aplicado ao fluxo do PDF.",
    ". Does not include future adjustments. The model's Repasse40% was not applied to the payment schedule in the PDF.",
    ". No incluye ajustes futuros. El Repasse40% del modelo no se aplicó al calendario de pagos del PDF.",
    ". N’inclut pas les ajustements futurs. Le Repasse40% du modèle n’a pas été appliqué à l’échéancier du PDF.",
    ". Zukünftige Anpassungen sind nicht enthalten. Repasse40% des Modells wurde nicht auf den Zahlungsplan im PDF angewendet.",
    ". Non include adeguamenti futuri. Il Repasse40% del modello non è stato applicato al piano di pagamento del PDF.",
    ". لا يشمل التعديلات المستقبلية. لم يُطبّق Repasse40% الخاص بالنموذج على جدول الدفعات في ملف PDF.",
    ". Будущие корректировки не включены. Repasse40% модели не применялся к графику платежей в PDF."
  ]
];
  const PUBLIC_ROWS = [
  [
    "pessoas",
    "people",
    "personas",
    "personnes",
    "Personen",
    "persone",
    "أشخاص",
    "человек"
  ],
  [
    "vendo agora",
    "viewing now",
    "viendo ahora",
    "consultent maintenant",
    "sehen gerade zu",
    "stanno guardando",
    "يشاهدون الآن",
    "смотрят сейчас"
  ],
  [
    "apresentação institucional",
    "institutional presentation",
    "presentación institucional",
    "présentation institutionnelle",
    "Unternehmenspräsentation",
    "presentazione istituzionale",
    "عرض مؤسسي",
    "презентация компании"
  ],
  [
    "Regiões do globo",
    "World regions",
    "Regiones del mundo",
    "Régions du monde",
    "Weltregionen",
    "Regioni del mondo",
    "مناطق العالم",
    "Регионы мира"
  ],
  [
    "Indicador MOCK • valorização diária",
    "MOCK indicator • daily appreciation",
    "Indicador MOCK • valorización diaria",
    "Indicateur MOCK • appréciation quotidienne",
    "MOCK-Indikator • tägliche Wertsteigerung",
    "Indicatore MOCK • rivalutazione giornaliera",
    "مؤشر MOCK • ارتفاع القيمة اليومي",
    "Индикатор MOCK • ежедневный рост стоимости"
  ],
  [
    "lojas em curadoria",
    "curated stores",
    "tiendas seleccionadas",
    "boutiques sélectionnées",
    "kuratierte Shops",
    "negozi selezionati",
    "متاجر مختارة",
    "отобранные магазины"
  ],
  [
    "Galpões",
    "Warehouses",
    "Naves industriales",
    "Entrepôts",
    "Lagerhallen",
    "Capannoni",
    "مستودعات",
    "Складские помещения"
  ],
  [
    "Galpão logístico e caminhão",
    "Logistics warehouse and truck",
    "Nave logística y camión",
    "Entrepôt logistique et camion",
    "Logistiklager und Lastwagen",
    "Magazzino logistico e camion",
    "مستودع لوجستي وشاحنة",
    "Логистический склад и грузовик"
  ],
  [
    "Opções",
    "Options",
    "Opciones",
    "Options",
    "Optionen",
    "Opzioni",
    "خيارات",
    "Варианты"
  ],
  [
    "opção",
    "option",
    "opción",
    "option",
    "Option",
    "opzione",
    "خيار",
    "вариант"
  ],
  [
    "suporte",
    "support",
    "soporte",
    "assistance",
    "Support",
    "assistenza",
    "دعم",
    "поддержка"
  ],
  [
    "instalação",
    "installation",
    "instalación",
    "installation",
    "Installation",
    "installazione",
    "تثبيت",
    "установка"
  ],
  [
    "Galeria oficial",
    "Official gallery",
    "Galería oficial",
    "Galerie officielle",
    "Offizielle Galerie",
    "Galleria ufficiale",
    "معرض رسمي",
    "Официальная галерея"
  ],
  [
    "detalhe arquitetônico",
    "architectural detail",
    "detalle arquitectónico",
    "détail architectural",
    "architektonisches Detail",
    "dettaglio architettonico",
    "تفصيل معماري",
    "архитектурная деталь"
  ],
  [
    "Detalhe",
    "Detail",
    "Detalle",
    "Détail",
    "Detail",
    "Dettaglio",
    "تفصيل",
    "Деталь"
  ],
  [
    "Parcelas",
    "Installments",
    "Cuotas",
    "Échéances",
    "Raten",
    "Rate",
    "أقساط",
    "Платежи в рассрочку"
  ],
  [
    "Chaves / repasse",
    "Handover / final settlement",
    "Entrega de llaves / liquidación final",
    "Remise des clés / règlement final",
    "Schlüsselübergabe / Schlusszahlung",
    "Consegna delle chiavi / saldo finale",
    "تسليم المفاتيح / التسوية النهائية",
    "Передача ключей / окончательный расчёт"
  ],
  [
    "foto nativa",
    "native photo",
    "foto nativa",
    "photo native",
    "Originalfoto",
    "foto nativa",
    "صورة أصلية",
    "исходная фотография"
  ],
  [
    "da galeria",
    "from the gallery",
    "de la galería",
    "de la galerie",
    "aus der Galerie",
    "della galleria",
    "من المعرض",
    "из галереи"
  ],
  [
    "referência da unidade",
    "unit reference",
    "referencia de la unidad",
    "référence du lot",
    "Referenz der Einheit",
    "riferimento dell'unità",
    "مرجع الوحدة",
    "ссылка на объект"
  ],
  [
    "Abrir galeria do empreendimento",
    "Open development gallery",
    "Abrir galería del desarrollo",
    "Ouvrir la galerie du programme",
    "Projektgalerie öffnen",
    "Aprire la galleria del progetto",
    "فتح معرض المشروع",
    "Открыть галерею проекта"
  ],
  [
    "Sobre o empreendimento",
    "About the development",
    "Acerca del desarrollo",
    "À propos du programme",
    "Über das Projekt",
    "Informazioni sul progetto",
    "حول المشروع",
    "О проекте"
  ],
  [
    "fornecida pelo usuário",
    "provided by the user",
    "proporcionada por el usuario",
    "fournie par l'utilisateur",
    "vom Nutzer bereitgestellt",
    "fornita dall'utente",
    "مقدمة من المستخدم",
    "предоставлено пользователем"
  ],
  [
    "fornecida",
    "provided",
    "proporcionada",
    "fournie",
    "bereitgestellt",
    "fornita",
    "مقدمة",
    "предоставлено"
  ],
  [
    "Outubro",
    "October",
    "Octubre",
    "Octobre",
    "Oktober",
    "Ottobre",
    "أكتوبر",
    "Октябрь"
  ],
  [
    "confirmar disponibilidade atual",
    "confirm current availability",
    "confirmar disponibilidad actual",
    "confirmer la disponibilité actuelle",
    "aktuelle Verfügbarkeit bestätigen",
    "confermare la disponibilità attuale",
    "تأكيد التوفر الحالي",
    "подтвердить текущую доступность"
  ],
  [
    "Abrir opções da imagem",
    "Open image options",
    "Abrir opciones de la imagen",
    "Ouvrir les options de l'image",
    "Bildoptionen öffnen",
    "Aprire le opzioni dell'immagine",
    "فتح خيارات الصورة",
    "Открыть параметры изображения"
  ],
  [
    "material do empreendimento, não de unidade específica",
    "development material, not specific to an individual unit",
    "material del desarrollo, no de una unidad específica",
    "documentation du programme, non spécifique à un lot",
    "Projektmaterial, nicht für eine bestimmte Einheit",
    "materiale del progetto, non di un'unità specifica",
    "مواد المشروع وليست لوحدة محددة",
    "материалы проекта, а не конкретного объекта"
  ],
  [
    "Abrir navegação das fotos",
    "Open photo navigation",
    "Abrir navegación de fotos",
    "Ouvrir la navigation des photos",
    "Fotonavigation öffnen",
    "Aprire la navigazione delle foto",
    "فتح التنقل بين الصور",
    "Открыть навигацию по фотографиям"
  ],
  [
    "Valor e condições da unidade",
    "Unit price and terms",
    "Precio y condiciones de la unidad",
    "Prix et conditions du lot",
    "Preis und Bedingungen der Einheit",
    "Prezzo e condizioni dell'unità",
    "سعر الوحدة وشروطها",
    "Цена и условия объекта"
  ],
  [
    "DIVULGAÇÃO AUTORIZADA · INFORMADA PELO USUÁRIO",
    "AUTHORIZED DISCLOSURE · REPORTED BY THE USER",
    "DIVULGACIÓN AUTORIZADA · INFORMADA POR EL USUARIO",
    "DIFFUSION AUTORISÉE · DÉCLARÉE PAR L'UTILISATEUR",
    "AUTORISIERTE VERÖFFENTLICHUNG · VOM NUTZER ANGEGEBEN",
    "DIVULGAZIONE AUTORIZZATA · DICHIARATA DALL'UTENTE",
    "نشر مصرح به · حسب إفادة المستخدم",
    "ПУБЛИКАЦИЯ РАЗРЕШЕНА · ПО СООБЩЕНИЮ ПОЛЬЗОВАТЕЛЯ"
  ],
  [
    "LOJA MÃE",
    "PARENT STORE",
    "TIENDA PRINCIPAL",
    "BOUTIQUE PRINCIPALE",
    "HAUPTSHOP",
    "NEGOZIO PRINCIPALE",
    "المتجر الرئيسي",
    "ОСНОВНОЙ МАГАЗИН"
  ],
  [
    "Tabela recebida",
    "Received price table",
    "Tabla de precios recibida",
    "Grille de prix reçue",
    "Erhaltene Preistabelle",
    "Listino ricevuto",
    "جدول الأسعار المستلم",
    "Полученная таблица цен"
  ],
  [
    "Condições da construtora",
    "Developer terms",
    "Condiciones de la constructora",
    "Conditions du promoteur",
    "Bedingungen des Bauträgers",
    "Condizioni del costruttore",
    "شروط المطور",
    "Условия застройщика"
  ],
  [
    "Cada",
    "Each",
    "Cada",
    "Chacun",
    "Jeweils",
    "Ciascuno",
    "لكل منها",
    "Каждый"
  ],
  [
    "Buscar unidade ou situação",
    "Search unit or status",
    "Buscar unidad o estado",
    "Rechercher un lot ou un statut",
    "Einheit oder Status suchen",
    "Cercare unità o stato",
    "البحث عن وحدة أو حالة",
    "Поиск объекта или статуса"
  ],
  [
    "Situação",
    "Status",
    "Estado",
    "Statut",
    "Status",
    "Stato",
    "الحالة",
    "Статус"
  ],
  [
    "Chaves",
    "Handover",
    "Entrega de llaves",
    "Remise des clés",
    "Schlüsselübergabe",
    "Consegna delle chiavi",
    "تسليم المفاتيح",
    "Передача ключей"
  ],
  [
    "linhas Vendido/Reservado sem preço: excluídas do VGV.",
    "Sold/Reserved rows without a price: excluded from VGV.",
    "filas Vendido/Reservado sin precio: excluidas del VGV.",
    "lignes Vendu/Réservé sans prix : exclues du VGV.",
    "Zeilen Verkauft/Reserviert ohne Preis: vom VGV ausgeschlossen.",
    "righe Venduto/Riservato senza prezzo: escluse dal VGV.",
    "صفوف مباع/محجوز دون سعر: مستبعدة من VGV.",
    "строки Продано/Зарезервировано без цены: исключены из VGV."
  ],
  [
    "A exclusividade de vendas é reservada a GANDIN e MGV CONSTRUTORA E INCORPORADORA LTDA, por eventuais intermediações de outras\nimobiliárias serão de 5%.",
    "Sales exclusivity is reserved for GANDIN and MGV CONSTRUTORA E INCORPORADORA LTDA; any brokerage by other real estate agencies will be at 5%.",
    "La exclusividad de ventas está reservada a GANDIN y MGV CONSTRUTORA E INCORPORADORA LTDA; las intermediaciones de otras inmobiliarias serán del 5%.",
    "L'exclusivité des ventes est réservée à GANDIN et MGV CONSTRUTORA E INCORPORADORA LTDA ; toute intermédiation d'autres agences immobilières sera de 5%.",
    "Die Verkaufsexklusivität bleibt GANDIN und MGV CONSTRUTORA E INCORPORADORA LTDA vorbehalten; Vermittlungen durch andere Immobilienagenturen betragen 5%.",
    "L'esclusiva di vendita è riservata a GANDIN e MGV CONSTRUTORA E INCORPORADORA LTDA; eventuali intermediazioni di altre agenzie immobiliari saranno del 5%.",
    "حصرية البيع محفوظة لـ GANDIN وMGV CONSTRUTORA E INCORPORADORA LTDA؛ وتبلغ الوساطة من شركات عقارية أخرى 5%.",
    "Эксклюзивное право продажи закреплено за GANDIN и MGV CONSTRUTORA E INCORPORADORA LTDA; посредничество других агентств недвижимости составляет 5%."
  ],
  [
    "Não serão considerados para cálculo de comissões os valores representados por permuta, as comissões referentes aos imóveis que fizerem parte do\npagamento do preço serão pagas pelo comprador e não pela construtora.",
    "Amounts represented by trade-ins will not be included in commission calculations; commissions relating to properties used as part of the price payment will be paid by the buyer, not by the developer.",
    "Los valores representados por permutas no se incluirán en el cálculo de comisiones; las comisiones de los inmuebles utilizados como parte del pago del precio serán pagadas por el comprador, no por la constructora.",
    "Les montants correspondant à des échanges ne seront pas inclus dans le calcul des commissions ; les commissions relatives aux biens utilisés pour payer une partie du prix seront réglées par l'acheteur, et non par le promoteur.",
    "Tauschwerte werden bei der Provisionsberechnung nicht berücksichtigt; Provisionen für Immobilien, die einen Teil des Kaufpreises begleichen, werden vom Käufer und nicht vom Bauträger bezahlt.",
    "I valori rappresentati da permute non saranno inclusi nel calcolo delle commissioni; le commissioni relative agli immobili utilizzati per pagare parte del prezzo saranno pagate dall'acquirente, non dal costruttore.",
    "لن تُدرج مبالغ المقايضة في حساب العمولات؛ ويدفع المشتري، لا المطور، العمولات المتعلقة بالعقارات المستخدمة لدفع جزء من السعر.",
    "Стоимость обмена не учитывается при расчёте комиссий; комиссии по недвижимости, используемой для оплаты части цены, оплачивает покупатель, а не застройщик."
  ],
  [
    "Imagens da fonte · galeria identificada",
    "Source images · identified gallery",
    "Imágenes de la fuente · galería identificada",
    "Images de la source · galerie identifiée",
    "Quellbilder · identifizierte Galerie",
    "Immagini della fonte · galleria identificata",
    "صور المصدر · معرض محدد",
    "Изображения источника · установленная галерея"
  ],
  [
    "fachada institucional",
    "institutional façade",
    "fachada institucional",
    "façade institutionnelle",
    "Unternehmensfassade",
    "facciata istituzionale",
    "واجهة مؤسسية",
    "фасад из корпоративных материалов"
  ],
  [
    "área de lazer, arquivo JPG nativo",
    "leisure area, native JPG file",
    "zona de ocio, archivo JPG nativo",
    "espace de loisirs, fichier JPG natif",
    "Freizeitbereich, Original-JPG-Datei",
    "area ricreativa, file JPG originale",
    "منطقة ترفيه، ملف JPG أصلي",
    "зона отдыха, исходный файл JPG"
  ],
  [
    "slide promocional",
    "promotional slide",
    "diapositiva promocional",
    "diapositive promotionnelle",
    "Werbefolie",
    "diapositiva promozionale",
    "شريحة ترويجية",
    "рекламный слайд"
  ],
  [
    "área de lazer, arquivo WebP nativo",
    "leisure area, native WebP file",
    "zona de ocio, archivo WebP nativo",
    "espace de loisirs, fichier WebP natif",
    "Freizeitbereich, Original-WebP-Datei",
    "area ricreativa, file WebP originale",
    "منطقة ترفيه، ملف WebP أصلي",
    "зона отдыха, исходный файл WebP"
  ],
  [
    "imagem promocional da tipologia",
    "promotional image of the unit type",
    "imagen promocional de la tipología",
    "image promotionnelle de la typologie",
    "Werbebild des Einheitstyps",
    "immagine promozionale della tipologia",
    "صورة ترويجية لنوع الوحدة",
    "рекламное изображение типа объекта"
  ],
  [
    "Mapa · endereço identificado",
    "Map · identified address",
    "Mapa · dirección identificada",
    "Carte · adresse identifiée",
    "Karte · identifizierte Adresse",
    "Mappa · indirizzo identificato",
    "خريطة · عنوان محدد",
    "Карта · установленный адрес"
  ],
  [
    "Origem e autorização",
    "Origin and authorization",
    "Origen y autorización",
    "Origine et autorisation",
    "Herkunft und Genehmigung",
    "Origine e autorizzazione",
    "المصدر والتصريح",
    "Происхождение и разрешение"
  ],
  [
    "A página oficial informa Registro de Incorporação Imobiliária nº",
    "The official page reports real estate development registration no.",
    "La página oficial informa el registro de incorporación inmobiliaria nº",
    "La page officielle indique l'enregistrement du programme immobilier nº",
    "Die offizielle Seite nennt die Immobilienprojektregistrierung Nr.",
    "La pagina ufficiale riporta la registrazione del progetto immobiliare nº",
    "تذكر الصفحة الرسمية رقم تسجيل المشروع العقاري",
    "На официальной странице указан номер регистрации проекта недвижимости"
  ],
  [
    "e contém aviso de que as ilustrações têm caráter de sugestão; por isso imagens oficiais genéricas não foram atribuídas à unidade",
    "and states that the illustrations are suggestions; therefore generic official images were not attributed to unit",
    "y advierte que las ilustraciones son sugerencias; por ello las imágenes oficiales genéricas no se atribuyeron a la unidad",
    "et précise que les illustrations sont des suggestions ; les images officielles génériques n'ont donc pas été attribuées au lot",
    "und weist darauf hin, dass die Illustrationen Vorschläge darstellen; allgemeine offizielle Bilder wurden daher nicht der Einheit zugeordnet",
    "e avverte che le illustrazioni sono indicative; le immagini ufficiali generiche non sono quindi state attribuite all'unità",
    "وتوضح أن الرسوم توضيحية؛ لذلك لم تُنسب الصور الرسمية العامة إلى الوحدة",
    "и предупреждает, что иллюстрации носят рекомендательный характер; общие официальные изображения поэтому не отнесены к объекту"
  ],
  [
    "A fonte parceira pública exata",
    "The exact public partner source",
    "La fuente pública exacta del socio",
    "La source publique exacte du partenaire",
    "Die genaue öffentliche Partnerquelle",
    "La fonte pubblica esatta del partner",
    "المصدر العام المحدد للشريك",
    "Точный публичный источник партнёра"
  ],
  [
    "identifica",
    "identifies",
    "identifica",
    "identifie",
    "identifiziert",
    "identifica",
    "يحدد",
    "указывает"
  ],
  [
    "endereço",
    "address",
    "dirección",
    "adresse",
    "Adresse",
    "indirizzo",
    "عنوان",
    "адрес"
  ],
  [
    "e incorporação",
    "and registration",
    "e incorporación",
    "et enregistrement",
    "und Registrierung",
    "e registrazione",
    "ورقم التسجيل",
    "и регистрация"
  ],
  [
    "A galeria DOM da página da unidade",
    "The DOM gallery on the page for unit",
    "La galería DOM de la página de la unidad",
    "La galerie DOM de la page du lot",
    "Die DOM-Galerie auf der Seite der Einheit",
    "La galleria DOM della pagina dell'unità",
    "معرض DOM في صفحة الوحدة",
    "Галерея DOM на странице объекта"
  ],
  [
    "expõe exatamente cinco links nativos de imagem",
    "exposes exactly five native image links",
    "muestra exactamente cinco enlaces nativos de imagen",
    "présente exactement cinq liens natifs d'image",
    "zeigt genau fünf Originalbildlinks",
    "mostra esattamente cinque collegamenti nativi a immagini",
    "يعرض خمسة روابط صور أصلية بالضبط",
    "содержит ровно пять исходных ссылок на изображения"
  ],
  [
    "variantes responsivas e imagens de plantas DWV não foram contadas como galeria.",
    "responsive variants and DWV floor-plan images were not counted as gallery images.",
    "las variantes adaptables y las imágenes de planos DWV no se contaron como galería.",
    "les variantes responsives et les images de plans DWV n'ont pas été comptées dans la galerie.",
    "responsive Varianten und DWV-Grundrissbilder wurden nicht zur Galerie gezählt.",
    "le varianti responsive e le immagini delle planimetrie DWV non sono state conteggiate nella galleria.",
    "لم تُحتسب النسخ المتجاوبة وصور مخططات DWV ضمن المعرض.",
    "адаптивные варианты и изображения планов DWV не включены в галерею."
  ],
  [
    "A página oficial de decorados lista",
    "The official furnished-unit page lists",
    "La página oficial de unidades decoradas enumera",
    "La page officielle des lots meublés répertorie",
    "Die offizielle Seite der möblierten Einheiten listet",
    "La pagina ufficiale delle unità arredate elenca",
    "تسرد الصفحة الرسمية للوحدات المؤثثة",
    "На официальной странице меблированных объектов перечислены"
  ],
  [
    "a unidade",
    "unit",
    "la unidad",
    "le lot",
    "die Einheit",
    "l'unità",
    "الوحدة",
    "объект"
  ],
  [
    "não aparece.",
    "does not appear.",
    "no aparece.",
    "n'apparaît pas.",
    "ist nicht aufgeführt.",
    "non compare.",
    "غير مدرجة.",
    "не указан."
  ],
  [
    "Imagens dos decorados",
    "Images of the furnished units",
    "Imágenes de las unidades decoradas",
    "Images des lots meublés",
    "Bilder der möblierten Einheiten",
    "Immagini delle unità arredate",
    "صور الوحدات المؤثثة",
    "Изображения меблированных объектов"
  ],
  [
    "foram excluídas para não atribuir outra unidade ao alvo.",
    "were excluded to avoid attributing another unit to the target.",
    "se excluyeron para no atribuir otra unidad al objetivo.",
    "ont été exclues pour ne pas attribuer un autre lot à la cible.",
    "wurden ausgeschlossen, um der Zielimmobilie keine andere Einheit zuzuordnen.",
    "sono state escluse per non attribuire un'altra unità al destinatario.",
    "استُبعدت لتجنب نسبة وحدة أخرى إلى الوحدة المستهدفة.",
    "исключены, чтобы не приписывать целевому объекту другой объект."
  ],
  [
    "Ampliar",
    "Enlarge",
    "Ampliar",
    "Agrandir",
    "Vergrößern",
    "Ingrandire",
    "تكبير",
    "Увеличить"
  ],
  [
    "Identificação institucional AYPPA",
    "AYPPA institutional identification",
    "Identificación institucional AYPPA",
    "Identification institutionnelle AYPPA",
    "AYPPA-Unternehmensidentifikation",
    "Identificazione istituzionale AYPPA",
    "الهوية المؤسسية لـ AYPPA",
    "Корпоративные сведения AYPPA"
  ],
  [
    "Sobre esta prévia",
    "About this preview",
    "Acerca de esta vista previa",
    "À propos de cet aperçu",
    "Über diese Vorschau",
    "Informazioni su questa anteprima",
    "حول هذه المعاينة",
    "Об этом предварительном просмотре"
  ],
  [
    "Acervo Curado aprovado do IMOB CRM",
    "Approved curated inventory from IMOB CRM",
    "Inventario seleccionado aprobado del IMOB CRM",
    "Inventaire sélectionné approuvé de l'IMOB CRM",
    "Genehmigter kuratierter Bestand des IMOB CRM",
    "Inventario selezionato approvato dell'IMOB CRM",
    "المخزون المختار المعتمد من IMOB CRM",
    "Утверждённый отобранный каталог IMOB CRM"
  ],
  [
    "Global Map · regiões e heatmap",
    "Global Map · regions and heatmap",
    "Global Map · regiones y mapa de calor",
    "Global Map · régions et carte thermique",
    "Global Map · Regionen und Heatmap",
    "Global Map · regioni e mappa di calore",
    "Global Map · المناطق والخريطة الحرارية",
    "Global Map · регионы и тепловая карта"
  ],
  [
    "EUROPA · referência de satélite",
    "EUROPE · satellite reference",
    "EUROPA · referencia satelital",
    "EUROPE · référence satellite",
    "EUROPA · Satellitenreferenz",
    "EUROPA · riferimento satellitare",
    "أوروبا · مرجع صور الأقمار الصناعية",
    "ЕВРОПА · спутниковая справка"
  ],
  [
    "DUBAI / ÁSIA · referência de satélite",
    "DUBAI / ASIA · satellite reference",
    "DUBÁI / ASIA · referencia satelital",
    "DUBAÏ / ASIE · référence satellite",
    "DUBAI / ASIEN · Satellitenreferenz",
    "DUBAI / ASIA · riferimento satellitare",
    "دبي / آسيا · مرجع صور الأقمار الصناعية",
    "ДУБАЙ / АЗИЯ · спутниковая справка"
  ],
  [
    "AMERICAS · referência de satélite",
    "AMERICAS · satellite reference",
    "AMÉRICAS · referencia satelital",
    "AMÉRIQUES · référence satellite",
    "AMERIKA · Satellitenreferenz",
    "AMERICHE · riferimento satellitare",
    "الأمريكتان · مرجع صور الأقمار الصناعية",
    "АМЕРИКИ · спутниковая справка"
  ],
  [
    "HEATMAP BUSCA · concentração de imóveis · CATÁLOGO DEMO (21) · azul: menor, ouro: intermediária, coral: maior · não ao vivo",
    "SEARCH HEATMAP · property concentration · DEMO CATALOG (21) · blue: lower, gold: intermediate, coral: higher · not live",
    "MAPA DE CALOR DE BÚSQUEDA · concentración de inmuebles · CATÁLOGO DEMO (21) · azul: menor, dorado: intermedia, coral: mayor · no en vivo",
    "CARTE THERMIQUE DE RECHERCHE · concentration de biens · CATALOGUE DÉMO (21) · bleu : faible, or : intermédiaire, corail : élevée · pas en direct",
    "SUCH-HEATMAP · Immobilienkonzentration · DEMO-KATALOG (21) · Blau: niedriger, Gold: mittel, Koralle: höher · nicht live",
    "MAPPA DI CALORE DI RICERCA · concentrazione di immobili · CATALOGO DEMO (21) · blu: minore, oro: intermedia, corallo: maggiore · non in diretta",
    "خريطة حرارة البحث · تركز العقارات · كتالوج تجريبي (21) · أزرق: أقل، ذهبي: متوسط، مرجاني: أعلى · ليست مباشرة",
    "ТЕПЛОВАЯ КАРТА ПОИСКА · концентрация недвижимости · ДЕМО-КАТАЛОГ (21) · синий: ниже, золотой: средний, коралловый: выше · не в прямом эфире"
  ],
  [
    "Comparação demonstrativa CNA Cartier Residence e Monaco",
    "Demonstration comparison of CNA Cartier Residence and Monaco",
    "Comparación demostrativa de CNA Cartier Residence y Monaco",
    "Comparaison de démonstration de CNA Cartier Residence et Monaco",
    "Demonstrativer Vergleich von CNA Cartier Residence und Monaco",
    "Confronto dimostrativo di CNA Cartier Residence e Monaco",
    "مقارنة توضيحية بين CNA Cartier Residence وMonaco",
    "Демонстрационное сравнение CNA Cartier Residence и Monaco"
  ],
  [
    "Perfil ilustrativo Camila Rocha — dados de demonstração",
    "Illustrative profile of Camila Rocha — demonstration data",
    "Perfil ilustrativo de Camila Rocha — datos de demostración",
    "Profil illustratif de Camila Rocha — données de démonstration",
    "Illustratives Profil von Camila Rocha — Demonstrationsdaten",
    "Profilo illustrativo di Camila Rocha — dati dimostrativi",
    "ملف توضيحي لـ Camila Rocha — بيانات تجريبية",
    "Иллюстративный профиль Camila Rocha — демонстрационные данные"
  ],
  [
    "EMPREENDIMENTOS",
    "DEVELOPMENTS",
    "DESARROLLOS",
    "PROGRAMMES IMMOBILIERS",
    "BAUPROJEKTE",
    "PROGETTI IMMOBILIARI",
    "المشاريع",
    "ПРОЕКТЫ"
  ],
  [
    "Conheça os espaços com Camila Rocha em uma visita privada.",
    "Explore the spaces with Camila Rocha on a private visit.",
    "Conozca los espacios con Camila Rocha en una visita privada.",
    "Découvrez les espaces avec Camila Rocha lors d'une visite privée.",
    "Entdecken Sie die Räume mit Camila Rocha bei einer privaten Besichtigung.",
    "Scopri gli spazi con Camila Rocha durante una visita privata.",
    "استكشف المساحات مع Camila Rocha في زيارة خاصة.",
    "Познакомьтесь с пространствами вместе с Camila Rocha во время частного визита."
  ],
  [
    "PRÉVIA FOTOGRÁFICA · não é panorama 360°",
    "PHOTOGRAPHIC PREVIEW · not a 360° panorama",
    "VISTA PREVIA FOTOGRÁFICA · no es un panorama 360°",
    "APERÇU PHOTOGRAPHIQUE · pas un panorama 360°",
    "FOTOGRAFISCHE VORSCHAU · kein 360°-Panorama",
    "ANTEPRIMA FOTOGRAFICA · non è un panorama 360°",
    "معاينة فوتوغرافية · ليست بانوراما 360°",
    "ФОТОГРАФИЧЕСКИЙ ПРОСМОТР · не панорама 360°"
  ],
  [
    "Status informado pelo proprietário; não consultado em provedor KYC",
    "Owner-reported status; no KYC provider queried",
    "Estado informado por el propietario; no consultado en proveedor KYC",
    "Statut déclaré par le propriétaire ; aucun fournisseur KYC consulté",
    "Vom Eigentümer gemeldeter Status; kein KYC-Anbieter abgefragt",
    "Stato dichiarato dal proprietario; nessun fornitore KYC consultato",
    "الحالة حسب إفادة المالك؛ لم يُستعلم لدى مزود KYC",
    "Статус сообщён владельцем; запрос поставщику KYC не выполнялся"
  ],
  [
    "Lojas do shopping AYPPA",
    "AYPPA shopping mall stores",
    "Tiendas del centro comercial AYPPA",
    "Boutiques du centre commercial AYPPA",
    "Shops im AYPPA-Einkaufszentrum",
    "Negozi del centro commerciale AYPPA",
    "متاجر مركز AYPPA التجاري",
    "Магазины торгового центра AYPPA"
  ],
  [
    "A página oficial da Gandin informa",
    "The official Gandin page reports",
    "La página oficial de Gandin informa",
    "La page officielle de Gandin indique",
    "Die offizielle Gandin-Seite nennt",
    "La pagina ufficiale di Gandin riporta",
    "تذكر صفحة Gandin الرسمية",
    "На официальной странице Gandin указано"
  ],
  [
    "informa também",
    "also reports",
    "informa también",
    "indique également",
    "nennt außerdem",
    "riporta anche",
    "وتذكر أيضًا",
    "также указано"
  ],
  [
    "e obra concluída em dezembro de 2020",
    "and construction completed in December 2020",
    "y obra finalizada en diciembre de 2020",
    "et travaux achevés en décembre 2020",
    "und Fertigstellung im Dezember 2020",
    "e lavori completati a dicembre 2020",
    "واكتمال البناء في ديسمبر 2020",
    "и строительство завершено в декабре 2020"
  ],
  [
    "A galeria DOM da página da unidade 401 expõe exatamente cinco links nativos de imagem: nuvem-581011-0.jpg, -1.jpg, -2-scaled.jpg, -3-scaled.jpg e -4.jpg; variantes responsivas e imagens de plantas DWV não foram contadas como galeria.",
    "The DOM gallery on the page for unit 401 exposes exactly five native image links: nuvem-581011-0.jpg, -1.jpg, -2-scaled.jpg, -3-scaled.jpg and -4.jpg; responsive variants and DWV floor-plan images were not counted as gallery images.",
    "La galería DOM de la página de la unidad 401 muestra exactamente cinco enlaces nativos de imagen: nuvem-581011-0.jpg, -1.jpg, -2-scaled.jpg, -3-scaled.jpg y -4.jpg; las variantes adaptables y las imágenes de planos DWV no se contaron como galería.",
    "La galerie DOM de la page du lot 401 présente exactement cinq liens natifs d'image : nuvem-581011-0.jpg, -1.jpg, -2-scaled.jpg, -3-scaled.jpg et -4.jpg ; les variantes responsives et les images de plans DWV n'ont pas été comptées dans la galerie.",
    "Die DOM-Galerie auf der Seite der Einheit 401 zeigt genau fünf Originalbildlinks: nuvem-581011-0.jpg, -1.jpg, -2-scaled.jpg, -3-scaled.jpg und -4.jpg; responsive Varianten und DWV-Grundrissbilder wurden nicht zur Galerie gezählt.",
    "La galleria DOM della pagina dell'unità 401 mostra esattamente cinque collegamenti nativi a immagini: nuvem-581011-0.jpg, -1.jpg, -2-scaled.jpg, -3-scaled.jpg e -4.jpg; le varianti responsive e le immagini delle planimetrie DWV non sono state conteggiate nella galleria.",
    "يعرض معرض DOM في صفحة الوحدة 401 خمسة روابط صور أصلية بالضبط: nuvem-581011-0.jpg و-1.jpg و-2-scaled.jpg و-3-scaled.jpg و-4.jpg؛ ولم تُحتسب النسخ المتجاوبة وصور مخططات DWV ضمن المعرض.",
    "Галерея DOM на странице объекта 401 содержит ровно пять исходных ссылок на изображения: nuvem-581011-0.jpg, -1.jpg, -2-scaled.jpg, -3-scaled.jpg и -4.jpg; адаптивные варианты и изображения планов DWV не включены в галерею."
  ],
  [
    "A página oficial de decorados lista 102, 201, 202, 301, 601, 602, 701, 702, 1102, 1401, 1402 e 1601; a unidade 401 não aparece. Imagens dos decorados 102/1402 foram excluídas para não atribuir outra unidade ao alvo.",
    "The official furnished-unit page lists 102, 201, 202, 301, 601, 602, 701, 702, 1102, 1401, 1402 and 1601; unit 401 does not appear. Images of furnished units 102/1402 were excluded to avoid attributing another unit to the target.",
    "La página oficial de unidades decoradas enumera 102, 201, 202, 301, 601, 602, 701, 702, 1102, 1401, 1402 y 1601; la unidad 401 no aparece. Se excluyeron las imágenes de las unidades decoradas 102/1402 para no atribuir otra unidad al objetivo.",
    "La page officielle des lots meublés répertorie 102, 201, 202, 301, 601, 602, 701, 702, 1102, 1401, 1402 et 1601 ; le lot 401 n'apparaît pas. Les images des lots meublés 102/1402 ont été exclues pour ne pas attribuer un autre lot à la cible.",
    "Die offizielle Seite der möblierten Einheiten listet 102, 201, 202, 301, 601, 602, 701, 702, 1102, 1401, 1402 und 1601; die Einheit 401 ist nicht aufgeführt. Bilder der möblierten Einheiten 102/1402 wurden ausgeschlossen, um der Zielimmobilie keine andere Einheit zuzuordnen.",
    "La pagina ufficiale delle unità arredate elenca 102, 201, 202, 301, 601, 602, 701, 702, 1102, 1401, 1402 e 1601; l'unità 401 non compare. Le immagini delle unità arredate 102/1402 sono state escluse per non attribuire un'altra unità al destinatario.",
    "تسرد الصفحة الرسمية للوحدات المؤثثة 102 و201 و202 و301 و601 و602 و701 و702 و1102 و1401 و1402 و1601؛ ولا تظهر الوحدة 401. استُبعدت صور الوحدتين المؤثثتين 102/1402 لتجنب نسبة وحدة أخرى إلى الوحدة المستهدفة.",
    "На официальной странице меблированных объектов перечислены 102, 201, 202, 301, 601, 602, 701, 702, 1102, 1401, 1402 и 1601; объект 401 не указан. Изображения меблированных объектов 102/1402 исключены, чтобы не приписывать целевому объекту другой объект."
  ],
  [
    "Há discrepância entre o contexto (188 m²) e a fonte parceira aberta (187 m²); foi preservado o valor verificável de 187 m².",
    "There is a discrepancy between the context (188 m²) and the public partner source (187 m²); the verifiable value of 187 m² was preserved.",
    "Existe una discrepancia entre el contexto (188 m²) y la fuente pública del socio (187 m²); se preservó el valor verificable de 187 m².",
    "Il existe une divergence entre le contexte (188 m²) et la source publique du partenaire (187 m²) ; la valeur vérifiable de 187 m² a été conservée.",
    "Zwischen dem Kontext (188 m²) und der öffentlichen Partnerquelle (187 m²) besteht eine Abweichung; der überprüfbare Wert von 187 m² wurde beibehalten.",
    "Esiste una discrepanza tra il contesto (188 m²) e la fonte pubblica del partner (187 m²); è stato preservato il valore verificabile di 187 m².",
    "يوجد اختلاف بين السياق (188 m²) والمصدر العام للشريك (187 m²)؛ وقد حُفظت القيمة القابلة للتحقق البالغة 187 m².",
    "Есть расхождение между контекстом (188 m²) и публичным источником партнёра (187 m²); сохранено проверяемое значение 187 m²."
  ]
];
  const MAIORCA_ROWS = [
  [
    "Planta • Apartamento tipo",
    "Floor plan • Standard apartment",
    "Plano • Apartamento tipo",
    "Plan • Appartement type",
    "Grundriss • Standardwohnung",
    "Planimetria • Appartamento tipo",
    "مخطط • شقة نموذجية",
    "План • Типовая квартира"
  ],
  [
    "Planta • Cobertura",
    "Floor plan • Penthouse",
    "Plano • Ático",
    "Plan • Penthouse",
    "Grundriss • Penthouse",
    "Planimetria • Attico",
    "مخطط • بنتهاوس",
    "План • Пентхаус"
  ],
  [
    "Planta • Penthouse",
    "Floor plan • Penthouse",
    "Plano • Ático",
    "Plan • Penthouse",
    "Grundriss • Penthouse",
    "Planimetria • Attico",
    "مخطط • بنتهاوس",
    "План • Пентхаус"
  ],
  [
    "Planta",
    "Floor plan",
    "Plano",
    "Plan",
    "Grundriss",
    "Planimetria",
    "مخطط",
    "План"
  ],
  [
    "Miniatura",
    "Thumbnail",
    "Miniatura",
    "Miniature",
    "Vorschaubild",
    "Miniatura",
    "صورة مصغرة",
    "Миниатюра"
  ],
  [
    "galeria pública DWV",
    "public DWV gallery",
    "galería pública DWV",
    "galerie publique DWV",
    "öffentliche DWV-Galerie",
    "galleria pubblica DWV",
    "معرض DWV العام",
    "публичная галерея DWV"
  ],
  [
    "Esta imagem da fonte está indisponível. As demais fotos continuam na galeria.",
    "This source image is unavailable. The other photos remain in the gallery.",
    "Esta imagen de la fuente no está disponible. Las demás fotos permanecen en la galería.",
    "Cette image de la source est indisponible. Les autres photos restent dans la galerie.",
    "Dieses Quellbild ist nicht verfügbar. Die anderen Fotos bleiben in der Galerie.",
    "Questa immagine della fonte non è disponibile. Le altre foto rimangono nella galleria.",
    "هذه الصورة من المصدر غير متاحة. تبقى الصور الأخرى في المعرض.",
    "Это изображение источника недоступно. Остальные фотографии остаются в галерее."
  ],
  [
    "Criar AYPPA° Card e ver modelo",
    "Create AYPPA° Card and view the example",
    "Crear AYPPA° Card y ver el ejemplo",
    "Créer AYPPA° Card et voir l'exemple",
    "AYPPA° Card erstellen und Beispiel ansehen",
    "Creare AYPPA° Card e vedere l'esempio",
    "إنشاء AYPPA° Card وعرض المثال",
    "Создать AYPPA° Card и посмотреть пример"
  ],
  [
    "e ver modelo",
    "and view the example",
    "y ver el ejemplo",
    "et voir l'exemple",
    "und Beispiel ansehen",
    "e vedere l'esempio",
    "وعرض المثال",
    "и посмотреть пример"
  ]
];
  // Textos reais do editor; a prévia do cliente mantém seu tradutor nativo.
  const CARD_EDITOR_ROWS = [
  [
    "Voltar à página anterior",
    "Back to the previous page",
    "Volver a la página anterior",
    "Retour à la page précédente",
    "Zurück zur vorherigen Seite",
    "Torna alla pagina precedente",
    "العودة إلى الصفحة السابقة",
    "Вернуться на предыдущую страницу"
  ],
  [
    "O empreendimento já está contextualizado. Escolha apenas uma unidade da tabela aprovada.",
    "The development is already selected. Choose a unit from the approved table.",
    "El proyecto ya está seleccionado. Elija una unidad de la tabla aprobada.",
    "Le projet est déjà sélectionné. Choisissez un bien dans le tableau approuvé.",
    "Das Bauprojekt ist bereits ausgewählt. Wählen Sie eine Einheit aus der freigegebenen Tabelle.",
    "Il progetto è già selezionato. Scegli un'unità dalla tabella approvata.",
    "المشروع محدد بالفعل. اختر وحدة من الجدول المعتمد.",
    "Проект уже выбран. Выберите объект из утверждённой таблицы."
  ],
  [
    "Empreendimento contextual",
    "Selected development",
    "Proyecto seleccionado",
    "Projet sélectionné",
    "Ausgewähltes Bauprojekt",
    "Progetto selezionato",
    "المشروع المحدد",
    "Выбранный проект"
  ],
  [
    "Catálogo Gandin • tabelas fornecidas • Outubro/2026",
    "Gandin catalogue • supplied tables • October/2026",
    "Catálogo Gandin • tablas proporcionadas • octubre/2026",
    "Catalogue Gandin • tableaux fournis • octobre/2026",
    "Gandin-Katalog • bereitgestellte Tabellen • Oktober/2026",
    "Catalogo Gandin • tabelle fornite • ottobre/2026",
    "كتالوج Gandin • الجداول المقدمة • أكتوبر/2026",
    "Каталог Gandin • предоставленные таблицы • октябрь/2026"
  ],
  [
    "Buscar identificador",
    "Search identifier",
    "Buscar identificador",
    "Rechercher un identifiant",
    "Kennung suchen",
    "Cerca identificativo",
    "البحث عن المعرّف",
    "Поиск идентификатора"
  ],
  [
    "Buscar identificador da unidade",
    "Search unit identifier",
    "Buscar identificador de la unidad",
    "Rechercher l'identifiant du bien",
    "Einheitenkennung suchen",
    "Cerca identificativo dell'unità",
    "البحث عن معرّف الوحدة",
    "Поиск идентификатора объекта"
  ],
  [
    "Escolher unidade",
    "Choose a unit",
    "Elegir unidad",
    "Choisir un bien",
    "Einheit wählen",
    "Scegli unità",
    "اختيار وحدة",
    "Выбрать объект"
  ],
  [
    "Escolha a unidade",
    "Choose a unit",
    "Elija la unidad",
    "Choisissez un bien",
    "Wählen Sie eine Einheit",
    "Scegli l'unità",
    "اختر الوحدة",
    "Выберите объект"
  ],
  [
    "Modelo real exibido para análise. Escolha uma unidade válida para liberar a geração final.",
    "An existing example is shown for review. Choose a valid unit to enable final generation.",
    "Se muestra un ejemplo existente para su revisión. Elija una unidad válida para habilitar la generación final.",
    "Un exemple existant est affiché pour révision. Choisissez un bien valide pour activer la génération finale.",
    "Ein vorhandenes Beispiel wird zur Prüfung angezeigt. Wählen Sie eine gültige Einheit, um die endgültige Erstellung freizugeben.",
    "È mostrato un esempio esistente per la revisione. Scegli un'unità valida per abilitare la generazione finale.",
    "يُعرض نموذج موجود للمراجعة. اختر وحدة صالحة لإتاحة الإنشاء النهائي.",
    "Для проверки показан существующий пример. Выберите допустимый объект для окончательного создания."
  ],
  [
    "Escolha uma unidade válida para liberar a geração final.",
    "Choose a valid unit to enable final generation.",
    "Elija una unidad válida para habilitar la generación final.",
    "Choisissez un bien valide pour activer la génération finale.",
    "Wählen Sie eine gültige Einheit, um die endgültige Erstellung freizugeben.",
    "Scegli un'unità valida per abilitare la generazione finale.",
    "اختر وحدة صالحة لإتاحة الإنشاء النهائي.",
    "Выберите допустимый объект для окончательного создания."
  ],
  [
    "Personalização",
    "Customization",
    "Personalización",
    "Personnalisation",
    "Anpassung",
    "Personalizzazione",
    "التخصيص",
    "Настройка"
  ],
  [
    "Nome, assinatura e marca do empreendimento",
    "Name, signature and development branding",
    "Nombre, firma y marca del proyecto",
    "Nom, signature et marque du projet",
    "Name, Signatur und Projektmarke",
    "Nome, firma e marchio del progetto",
    "الاسم والتوقيع وعلامة المشروع",
    "Название, подпись и бренд проекта"
  ],
  [
    "Adicionar nome ao meu AYPPA° Card",
    "Add a name to my AYPPA° Card",
    "Añadir un nombre a mi AYPPA° Card",
    "Ajouter un nom à mon AYPPA° Card",
    "Meiner AYPPA° Card einen Namen hinzufügen",
    "Aggiungi un nome al mio AYPPA° Card",
    "إضافة اسم إلى AYPPA° Card الخاص بي",
    "Добавить название в мой AYPPA° Card"
  ],
  [
    "Nome do AYPPA° Card (opcional)",
    "AYPPA° Card name (optional)",
    "Nombre del AYPPA° Card (opcional)",
    "Nom de l'AYPPA° Card (facultatif)",
    "Name der AYPPA° Card (optional)",
    "Nome dell'AYPPA° Card (facoltativo)",
    "اسم AYPPA° Card (اختياري)",
    "Название AYPPA° Card (необязательно)"
  ],
  [
    "Incluir assinatura editorial AYPPA°",
    "Include the AYPPA° editorial signature",
    "Incluir la firma editorial AYPPA°",
    "Inclure la signature éditoriale AYPPA°",
    "Die redaktionelle Signatur AYPPA° einschließen",
    "Includi la firma editoriale AYPPA°",
    "تضمين التوقيع التحريري لـ AYPPA°",
    "Включить редакционную подпись AYPPA°"
  ],
  [
    "Marca do empreendimento e posição no card",
    "Development branding and position on the card",
    "Marca del proyecto y posición en el card",
    "Marque du projet et position sur le card",
    "Projektmarke und Position auf der Card",
    "Marchio del progetto e posizione nel card",
    "علامة المشروع وموضعها في البطاقة",
    "Бренд проекта и положение на карточке"
  ],
  [
    "Marca",
    "Brand",
    "Marca",
    "Marque",
    "Marke",
    "Marchio",
    "العلامة",
    "Бренд"
  ],
  [
    "dentro do card",
    "inside the card",
    "dentro del card",
    "dans le card",
    "auf der Card",
    "nel card",
    "داخل البطاقة",
    "на карточке"
  ],
  [
    "Marca d'água oficial dentro do card",
    "Official watermark inside the card",
    "Marca de agua oficial dentro del card",
    "Filigrane officiel dans le card",
    "Offizielles Wasserzeichen auf der Card",
    "Filigrana ufficiale nel card",
    "العلامة المائية الرسمية داخل البطاقة",
    "Официальный водяной знак на карточке"
  ],
  [
    "Em cima",
    "At the top",
    "Arriba",
    "En haut",
    "Oben",
    "In alto",
    "في الأعلى",
    "Сверху"
  ],
  [
    "Embaixo",
    "At the bottom",
    "Abajo",
    "En bas",
    "Unten",
    "In basso",
    "في الأسفل",
    "Снизу"
  ],
  [
    "Conteúdo / fotos",
    "Content / photos",
    "Contenido / fotos",
    "Contenu / photos",
    "Inhalt / Fotos",
    "Contenuto / foto",
    "المحتوى / الصور",
    "Содержание / фото"
  ],
  [
    "Escolha o que aparece no AYPPA° Card",
    "Choose what appears on the AYPPA° Card",
    "Elija qué aparece en el AYPPA° Card",
    "Choisissez le contenu de l'AYPPA° Card",
    "Wählen Sie den Inhalt der AYPPA° Card",
    "Scegli cosa mostrare nell'AYPPA° Card",
    "اختر ما يظهر في AYPPA° Card",
    "Выберите содержание AYPPA° Card"
  ],
  [
    "O que compartilhar?",
    "What should be shared?",
    "¿Qué desea compartir?",
    "Que souhaitez-vous partager ?",
    "Was möchten Sie teilen?",
    "Cosa vuoi condividere?",
    "ماذا تريد مشاركته؟",
    "Чем вы хотите поделиться?"
  ],
  [
    "Localização",
    "Location",
    "Ubicación",
    "Localisation",
    "Standort",
    "Posizione",
    "الموقع",
    "Расположение"
  ],
  [
    "Características",
    "Features",
    "Características",
    "Caractéristiques",
    "Merkmale",
    "Caratteristiche",
    "الخصائص",
    "Характеристики"
  ],
  [
    "Descrição",
    "Description",
    "Descripción",
    "Description",
    "Beschreibung",
    "Descrizione",
    "الوصف",
    "Описание"
  ],
  [
    "Materiais do empreendimento; não comprovam o interior desta unidade. Até 32 imagens por AYPPA° Card.",
    "Development materials; they do not establish the interior of this unit. Up to 32 images per AYPPA° Card.",
    "Materiales del proyecto; no acreditan el interior de esta unidad. Hasta 32 imágenes por AYPPA° Card.",
    "Documents du projet ; ils ne confirment pas l'intérieur de ce bien. Jusqu'à 32 images par AYPPA° Card.",
    "Projektmaterialien; sie belegen nicht das Innere dieser Einheit. Bis zu 32 Bilder pro AYPPA° Card.",
    "Materiali del progetto; non attestano gli interni di questa unità. Fino a 32 immagini per AYPPA° Card.",
    "مواد المشروع لا تثبت التصميم الداخلي لهذه الوحدة. حتى 32 صورة لكل AYPPA° Card.",
    "Материалы проекта не подтверждают интерьер этого объекта. До 32 изображений на AYPPA° Card."
  ],
  [
    "Selecionar todas (limite 32)",
    "Select all (limit 32)",
    "Seleccionar todas (límite 32)",
    "Tout sélectionner (limite 32)",
    "Alle auswählen (höchstens 32)",
    "Seleziona tutte (limite 32)",
    "تحديد الكل (الحد 32)",
    "Выбрать все (не более 32)"
  ],
  [
    "Limpar seleção",
    "Clear selection",
    "Borrar selección",
    "Effacer la sélection",
    "Auswahl löschen",
    "Cancella selezione",
    "مسح التحديد",
    "Очистить выбор"
  ],
  [
    "Revisão antes da geração",
    "Review before generation",
    "Revisión antes de generar",
    "Révision avant génération",
    "Prüfung vor der Erstellung",
    "Revisione prima della generazione",
    "المراجعة قبل الإنشاء",
    "Проверка перед созданием"
  ],
  [
    "Revise o card no preview",
    "Review the card in the preview",
    "Revise el card en la vista previa",
    "Vérifiez le card dans l'aperçu",
    "Prüfen Sie die Card in der Vorschau",
    "Controlla il card nell'anteprima",
    "راجع البطاقة في المعاينة",
    "Проверьте карточку в предварительном просмотре"
  ],
  [
    "Primeiro revise a apresentação completa. Nenhum link é criado ao abrir a prévia.",
    "Review the complete presentation first. Opening the preview does not create a link.",
    "Primero revise la presentación completa. Abrir la vista previa no crea ningún enlace.",
    "Vérifiez d'abord la présentation complète. L'ouverture de l'aperçu ne crée aucun lien.",
    "Prüfen Sie zuerst die gesamte Präsentation. Das Öffnen der Vorschau erstellt keinen Link.",
    "Controlla prima l'intera presentazione. Aprire l'anteprima non crea alcun link.",
    "راجع العرض الكامل أولاً. فتح المعاينة لا ينشئ أي رابط.",
    "Сначала проверьте всю презентацию. Открытие предварительного просмотра не создаёт ссылку."
  ],
  [
    "Revisar AYPPA° Card",
    "Review AYPPA° Card",
    "Revisar AYPPA° Card",
    "Vérifier AYPPA° Card",
    "AYPPA° Card prüfen",
    "Controlla AYPPA° Card",
    "مراجعة AYPPA° Card",
    "Проверить AYPPA° Card"
  ],
  [
    "Finalizar e compartilhar AYPPA° Card",
    "Finalize and share AYPPA° Card",
    "Finalizar y compartir AYPPA° Card",
    "Finaliser et partager AYPPA° Card",
    "AYPPA° Card fertigstellen und teilen",
    "Finalizza e condividi AYPPA° Card",
    "إنهاء AYPPA° Card ومشاركته",
    "Завершить и поделиться AYPPA° Card"
  ],
  [
    "Falta escolher uma unidade válida para criar o AYPPA° Card.",
    "Choose a valid unit before creating the AYPPA° Card.",
    "Debe elegir una unidad válida para crear el AYPPA° Card.",
    "Choisissez un bien valide avant de créer l'AYPPA° Card.",
    "Wählen Sie eine gültige Einheit, bevor Sie die AYPPA° Card erstellen.",
    "Scegli un'unità valida prima di creare l'AYPPA° Card.",
    "اختر وحدة صالحة قبل إنشاء AYPPA° Card.",
    "Выберите допустимый объект перед созданием AYPPA° Card."
  ],
  [
    "Prévia do AYPPA° Card",
    "AYPPA° Card preview",
    "Vista previa del AYPPA° Card",
    "Aperçu de l'AYPPA° Card",
    "Vorschau der AYPPA° Card",
    "Anteprima dell'AYPPA° Card",
    "معاينة AYPPA° Card",
    "Предварительный просмотр AYPPA° Card"
  ],
  [
    "Modelo real para análise. Escolha uma unidade para gerar o AYPPA° Card final.",
    "An existing example is shown for review. Choose a unit to generate the final AYPPA° Card.",
    "Se muestra un ejemplo existente para su revisión. Elija una unidad para generar el AYPPA° Card final.",
    "Un exemple existant est affiché pour révision. Choisissez un bien pour générer l'AYPPA° Card final.",
    "Ein vorhandenes Beispiel wird zur Prüfung angezeigt. Wählen Sie eine Einheit, um die endgültige AYPPA° Card zu erstellen.",
    "È mostrato un esempio esistente per la revisione. Scegli un'unità per generare l'AYPPA° Card finale.",
    "يُعرض نموذج موجود للمراجعة. اختر وحدة لإنشاء AYPPA° Card النهائي.",
    "Для проверки показан существующий пример. Выберите объект для создания окончательного AYPPA° Card."
  ],
  [
    "Ampliar prévia",
    "Expand preview",
    "Ampliar vista previa",
    "Agrandir l'aperçu",
    "Vorschau vergrößern",
    "Espandi anteprima",
    "تكبير المعاينة",
    "Развернуть предварительный просмотр"
  ],
  [
    "Reiniciar prévia",
    "Restart preview",
    "Reiniciar vista previa",
    "Réinitialiser l'aperçu",
    "Vorschau neu starten",
    "Riavvia anteprima",
    "إعادة تشغيل المعاينة",
    "Перезапустить предварительный просмотр"
  ],
  [
    "Modelo",
    "Model",
    "Modelo",
    "Modèle",
    "Modell",
    "Modello",
    "نموذج",
    "Модель"
  ],
  [
    "Dados da tabela • amplie para navegar no card completo",
    "Table data • expand to browse the complete card",
    "Datos de la tabla • amplíe para navegar por el card completo",
    "Données du tableau • agrandissez pour parcourir le card complet",
    "Tabellendaten • vergrößern, um die gesamte Card anzusehen",
    "Dati della tabella • espandi per esplorare il card completo",
    "بيانات الجدول • كبّر لتصفح البطاقة كاملة",
    "Данные таблицы • разверните, чтобы просмотреть всю карточку"
  ],
  [
    "Revisão interativa: formulários podem ser testados, sem gravar contatos, solicitações ou visitas. Amplie para navegar no mesmo card, sem sair deste editor.",
    "Interactive review: forms can be tested without saving contacts, requests or visits. Expand to browse the same card without leaving this editor.",
    "Revisión interactiva: puede probar los formularios sin guardar contactos, solicitudes ni visitas. Amplíe para navegar por el mismo card sin salir de este editor.",
    "Révision interactive : les formulaires peuvent être testés sans enregistrer de contacts, demandes ou visites. Agrandissez pour parcourir le même card sans quitter cet éditeur.",
    "Interaktive Prüfung: Formulare können ohne Speicherung von Kontakten, Anfragen oder Besuchen getestet werden. Vergrößern Sie die Ansicht, um dieselbe Card zu nutzen, ohne diesen Editor zu verlassen.",
    "Revisione interattiva: puoi provare i moduli senza salvare contatti, richieste o visite. Espandi per esplorare lo stesso card senza uscire da questo editor.",
    "مراجعة تفاعلية: يمكن اختبار النماذج دون حفظ جهات اتصال أو طلبات أو زيارات. كبّر لتصفح البطاقة نفسها دون مغادرة هذا المحرر.",
    "Интерактивная проверка: формы можно тестировать без сохранения контактов, запросов или посещений. Разверните, чтобы просмотреть ту же карточку, не выходя из редактора."
  ],
  [
    "Voltar ao editor do AYPPA° Card",
    "Back to the AYPPA° Card editor",
    "Volver al editor del AYPPA° Card",
    "Retour à l'éditeur AYPPA° Card",
    "Zurück zum AYPPA° Card-Editor",
    "Torna all'editor AYPPA° Card",
    "العودة إلى محرر AYPPA° Card",
    "Вернуться в редактор AYPPA° Card"
  ],
  [
    "Fechar prévia",
    "Close preview",
    "Cerrar vista previa",
    "Fermer l'aperçu",
    "Vorschau schließen",
    "Chiudi anteprima",
    "إغلاق المعاينة",
    "Закрыть предварительный просмотр"
  ],
  [
    "Fechar editor",
    "Close editor",
    "Cerrar editor",
    "Fermer l'éditeur",
    "Editor schließen",
    "Chiudi editor",
    "إغلاق المحرر",
    "Закрыть редактор"
  ],
  [
    "Opções do AYPPA° Card",
    "AYPPA° Card options",
    "Opciones del AYPPA° Card",
    "Options de l'AYPPA° Card",
    "Optionen der AYPPA° Card",
    "Opzioni dell'AYPPA° Card",
    "خيارات AYPPA° Card",
    "Параметры AYPPA° Card"
  ],
  [
    "Dados aprovados do empreendimento",
    "Approved development data",
    "Datos aprobados del proyecto",
    "Données approuvées du projet",
    "Freigegebene Projektdaten",
    "Dati approvati del progetto",
    "بيانات المشروع المعتمدة",
    "Утверждённые данные проекта"
  ],
  [
    "Dados da unidade selecionada",
    "Selected unit data",
    "Datos de la unidad seleccionada",
    "Données du bien sélectionné",
    "Daten der ausgewählten Einheit",
    "Dati dell'unità selezionata",
    "بيانات الوحدة المحددة",
    "Данные выбранного объекта"
  ],
  [
    "Condições da tabela:",
    "Table terms:",
    "Condiciones de la tabla:",
    "Conditions du tableau :",
    "Tabellenkonditionen:",
    "Condizioni della tabella:",
    "شروط الجدول:",
    "Условия таблицы:"
  ],
  [
    "O título não incluirá preço quando Valor estiver desmarcado.",
    "The title will not include the price when Price is unchecked.",
    "El título no incluirá el precio cuando Precio esté desmarcado.",
    "Le titre n'inclura pas le prix si Prix est décoché.",
    "Der Titel enthält keinen Preis, wenn Preis nicht ausgewählt ist.",
    "Il titolo non includerà il prezzo se Prezzo non è selezionato.",
    "لن يتضمن العنوان السعر عند إلغاء تحديد السعر.",
    "Заголовок не будет включать цену, если пункт «Цена» не выбран."
  ],
  [
    "Falta selecionar ao menos um campo visível para criar o AYPPA° Card.",
    "Select at least one visible field to create the AYPPA° Card.",
    "Seleccione al menos un campo visible para crear el AYPPA° Card.",
    "Sélectionnez au moins un champ visible pour créer l'AYPPA° Card.",
    "Wählen Sie mindestens ein sichtbares Feld, um die AYPPA° Card zu erstellen.",
    "Seleziona almeno un campo visibile per creare l'AYPPA° Card.",
    "حدد حقلاً مرئياً واحداً على الأقل لإنشاء AYPPA° Card.",
    "Выберите хотя бы одно видимое поле для создания AYPPA° Card."
  ],
  [
    "Falta selecionar ao menos uma foto para criar o AYPPA° Card.",
    "Select at least one photo to create the AYPPA° Card.",
    "Seleccione al menos una foto para crear el AYPPA° Card.",
    "Sélectionnez au moins une photo pour créer l'AYPPA° Card.",
    "Wählen Sie mindestens ein Foto, um die AYPPA° Card zu erstellen.",
    "Seleziona almeno una foto per creare l'AYPPA° Card.",
    "حدد صورة واحدة على الأقل لإنشاء AYPPA° Card.",
    "Выберите хотя бы одно фото для создания AYPPA° Card."
  ]
];
  const CARD_PREVIEW_ROWS = [
  [
    "Conheça a Villa em detalhes — Living • Espaço gourmet • Rooftop",
    "Discover the Villa in detail — Living • Gourmet area • Rooftop",
    "Descubra la Villa en detalle — Sala de estar • Espacio gourmet • Rooftop",
    "Découvrez la Villa en détail — Séjour • Espace gastronomique • Rooftop",
    "Entdecken Sie die Villa im Detail — Wohnbereich • Gourmetbereich • Rooftop",
    "Scopri la Villa in dettaglio — Living • Spazio gourmet • Rooftop",
    "اكتشف Villa بالتفصيل — غرفة المعيشة • مساحة الذواقة • السطح",
    "Познакомьтесь с Villa подробнее — Гостиная • Гурме-зона • Rooftop"
  ],
  [
    "Fale com a AYPPA°",
    "Talk to AYPPA°",
    "Hable con AYPPA°",
    "Contactez AYPPA°",
    "Sprechen Sie mit AYPPA°",
    "Parla con AYPPA°",
    "تواصل مع AYPPA°",
    "Свяжитесь с AYPPA°"
  ],
  [
    "O canal público de contato está em preparação. Esta página não coleta nem salva dados pessoais.",
    "The public contact channel is being prepared. This page does not collect or save personal data.",
    "El canal público de contacto está en preparación. Esta página no recopila ni guarda datos personales.",
    "Le canal public de contact est en préparation. Cette page ne collecte ni n'enregistre de données personnelles.",
    "Der öffentliche Kontaktkanal wird vorbereitet. Diese Seite erfasst oder speichert keine personenbezogenen Daten.",
    "Il canale pubblico di contatto è in preparazione. Questa pagina non raccoglie né salva dati personali.",
    "قناة التواصل العامة قيد الإعداد. هذه الصفحة لا تجمع البيانات الشخصية ولا تحفظها.",
    "Публичный канал связи готовится. Эта страница не собирает и не сохраняет персональные данные."
  ],
  [
    "Canal de contato indisponível",
    "Contact channel unavailable",
    "Canal de contacto no disponible",
    "Canal de contact indisponible",
    "Kontaktkanal nicht verfügbar",
    "Canale di contatto non disponibile",
    "قناة التواصل غير متاحة",
    "Канал связи недоступен"
  ]
];
  const FINAL_ROWS = [
  [
    "Não indicado nessa condição",
    "Not specified for these terms",
    "No indicado para estas condiciones",
    "Non indiqué pour ces conditions",
    "Für diese Bedingungen nicht angegeben",
    "Non indicato per queste condizioni",
    "غير محدد لهذه الشروط",
    "Не указано для этих условий"
  ],
  [
    "Correção indicada: CUB/SINDUSCON/SC. Valores transcritos, sujeitos ao arredondamento da fonte.",
    "Stated adjustment: CUB/SINDUSCON/SC. Transcribed amounts, subject to rounding in the source.",
    "Actualización indicada: CUB/SINDUSCON/SC. Importes transcritos, sujetos al redondeo de la fuente.",
    "Révision indiquée : CUB/SINDUSCON/SC. Montants transcrits, sous réserve des arrondis de la source.",
    "Angegebene Anpassung: CUB/SINDUSCON/SC. Übertragene Beträge, vorbehaltlich der Rundung in der Quelle.",
    "Adeguamento indicato: CUB/SINDUSCON/SC. Importi trascritti, soggetti all'arrotondamento della fonte.",
    "التعديل المذكور: CUB/SINDUSCON/SC. المبالغ منقولة وتخضع للتقريب في المصدر.",
    "Указанная индексация: CUB/SINDUSCON/SC. Суммы перенесены с учётом возможного округления в источнике."
  ],
  [
    "Situação e previsão conforme tabela Outubro/2026; não é monitoramento de estoque ao vivo.",
    "Status and expected delivery according to the October/2026 table; this is not live inventory monitoring.",
    "Situación y previsión según la tabla de Octubre/2026; no es un seguimiento del inventario en tiempo real.",
    "Situation et prévision selon le barème d'Octobre/2026 ; il ne s'agit pas d'un suivi des disponibilités en direct.",
    "Status und Prognose laut Tabelle Oktober/2026; keine Bestandsüberwachung in Echtzeit.",
    "Stato e previsione secondo la tabella di Ottobre/2026; non è un monitoraggio delle disponibilità in tempo reale.",
    "الحالة والتوقع وفق جدول أكتوبر/2026؛ ليست متابعة مباشرة للمخزون.",
    "Статус и прогноз по таблице за Октябрь/2026; это не мониторинг наличия в реальном времени."
  ],
  [
    "O endereço do catálogo não desloca automaticamente o pin de referência do mapa.",
    "The catalog address does not automatically move the reference pin on the map.",
    "La dirección del catálogo no desplaza automáticamente el marcador de referencia (pin) del mapa.",
    "L'adresse du catalogue ne déplace pas automatiquement le repère de référence (pin) sur la carte.",
    "Die Katalogadresse verschiebt die Referenzmarkierung (pin) auf der Karte nicht automatisch.",
    "L'indirizzo del catalogo non sposta automaticamente il segnaposto di riferimento (pin) sulla mappa.",
    "عنوان الكتالوج لا ينقل علامة الموقع المرجعية (pin) على الخريطة تلقائيًا.",
    "Адрес из каталога не перемещает автоматически опорную метку (pin) на карте."
  ],
  [
    "43 pavimentos • altura aproximada de 160 m",
    "43 floors • approximate height of 160 m",
    "43 plantas • altura aproximada de 160 m",
    "43 étages • hauteur approximative de 160 m",
    "43 Stockwerke • ungefähre Höhe von 160 m",
    "43 piani • altezza approssimativa di 160 m",
    "43 طابقًا • ارتفاع تقريبي 160 m",
    "43 этажа • приблизительная высота 160 m"
  ],
  [
    "1.763,65 m² de lazer em 2 pavimentos • 23 ambientes decorados",
    "1.763,65 m² of amenities across 2 floors • 23 furnished spaces",
    "1.763,65 m² de ocio en 2 plantas • 23 espacios decorados",
    "1.763,65 m² de loisirs sur 2 étages • 23 espaces aménagés",
    "1.763,65 m² Freizeitfläche auf 2 Etagen • 23 ausgestattete Bereiche",
    "1.763,65 m² di svago su 2 piani • 23 ambienti arredati",
    "1.763,65 m² للمرافق الترفيهية على 2 طابق • 23 مساحة مجهزة",
    "1.763,65 m² зон отдыха на 2 этажах • 23 оформленных пространства"
  ],
  [
    "3 elevadores de alta performance • hall com pé-direito duplo",
    "3 high-performance elevators • double-height lobby",
    "3 ascensores de alto rendimiento • vestíbulo de doble altura",
    "3 ascenseurs haute performance • hall à double hauteur",
    "3 Hochleistungsaufzüge • Lobby mit doppelter Raumhöhe",
    "3 ascensori ad alte prestazioni • hall a doppia altezza",
    "3 مصاعد عالية الأداء • ردهة بسقف مزدوج الارتفاع",
    "3 высокопроизводительных лифта • вестибюль с двойной высотой потолка"
  ],
  [
    "2 piscinas aquecidas com diferentes posições solares",
    "2 heated pools with different sun exposures",
    "2 piscinas climatizadas con distintas orientaciones solares",
    "2 piscines chauffées avec différentes expositions au soleil",
    "2 beheizte Pools mit unterschiedlicher Sonnenausrichtung",
    "2 piscine riscaldate con diverse esposizioni solari",
    "2 مسبح مدفأ باتجاهات شمسية مختلفة",
    "2 бассейна с подогревом и разной ориентацией к солнцу"
  ],
  [
    "Rooftop a 150 m • Sky Pub • Sunset Bar • Wine Lounge • Sky Garden",
    "Rooftop at 150 m • Sky Pub • Sunset Bar • Wine Lounge • Sky Garden",
    "Rooftop a 150 m • Sky Pub • Sunset Bar • Wine Lounge • Sky Garden",
    "Rooftop à 150 m • Sky Pub • Sunset Bar • Wine Lounge • Sky Garden",
    "Rooftop auf 150 m • Sky Pub • Sunset Bar • Wine Lounge • Sky Garden",
    "Rooftop a 150 m • Sky Pub • Sunset Bar • Wine Lounge • Sky Garden",
    "سطح على ارتفاع 150 m • Sky Pub • Sunset Bar • Wine Lounge • Sky Garden",
    "Rooftop на высоте 150 m • Sky Pub • Sunset Bar • Wine Lounge • Sky Garden"
  ],
  [
    "Salão de festas • cozinha • cinema • academia • espaço pilates",
    "Event room • kitchen • cinema • gym • Pilates space",
    "Salón de fiestas • cocina • cine • gimnasio • espacio de pilates",
    "Salle de réception • cuisine • cinéma • salle de sport • espace Pilates",
    "Veranstaltungsraum • Küche • Kino • Fitnessraum • Pilatesbereich",
    "Sala per feste • cucina • cinema • palestra • spazio Pilates",
    "قاعة مناسبات • مطبخ • سينما • صالة رياضية • مساحة بيلاتس",
    "Зал для мероприятий • кухня • кинотеатр • спортзал • зона пилатеса"
  ],
  [
    "SPA piscina • piscina gourmet • quiosque com piscina • sauna",
    "Pool spa • gourmet pool • poolside pavilion • sauna",
    "Spa de piscina • piscina gourmet • quiosco con piscina • sauna",
    "Spa de piscine • piscine gourmet • kiosque avec piscine • sauna",
    "Pool-Spa • Gourmet-Pool • Pavillon mit Pool • Sauna",
    "Spa in piscina • piscina gourmet • padiglione con piscina • sauna",
    "سبا المسبح • مسبح غورميه • جناح مع مسبح • ساونا",
    "Спа-бассейн • бассейн gourmet • павильон с бассейном • сауна"
  ],
  [
    "Sala de jogos • playground • espaço Kids • espaço Pet • espaço Horta",
    "Games room • playground • Kids area • Pet area • vegetable garden area",
    "Sala de juegos • parque infantil • espacio Kids • espacio Pet • huerto",
    "Salle de jeux • aire de jeux • espace Kids • espace Pet • potager",
    "Spielzimmer • Spielplatz • Kids-Bereich • Haustierbereich • Gemüsegarten",
    "Sala giochi • parco giochi • spazio Kids • spazio Pet • orto",
    "غرفة ألعاب • ملعب أطفال • مساحة Kids • مساحة حيوانات أليفة • حديقة خضروات",
    "Игровая комната • детская площадка • зона Kids • зона для питомцев • огород"
  ],
  [
    "Bicicletário • gerador para áreas comuns e elevador de emergência",
    "Bicycle storage • generator for common areas and emergency elevator",
    "Aparcamiento de bicicletas • generador para zonas comunes y ascensor de emergencia",
    "Local à vélos • groupe électrogène pour parties communes et ascenseur de secours",
    "Fahrradraum • Generator für Gemeinschaftsbereiche und Notfallaufzug",
    "Deposito biciclette • generatore per aree comuni e ascensore di emergenza",
    "موقف دراجات • مولد للمناطق المشتركة ومصعد الطوارئ",
    "Велопарковка • генератор для общих зон и аварийного лифта"
  ],
  [
    "Escada pressurizada • rampas de acessibilidade • subestação de energia",
    "Pressurized stairwell • accessible ramps • electrical substation",
    "Escalera presurizada • rampas accesibles • subestación eléctrica",
    "Escalier pressurisé • rampes d'accessibilité • poste électrique",
    "Druckbelüftetes Treppenhaus • barrierefreie Rampen • Umspannstation",
    "Scala pressurizzata • rampe accessibili • sottostazione elettrica",
    "درج مضغوط • منحدرات ميسرة • محطة كهرباء فرعية",
    "Лестница с подпором воздуха • доступные пандусы • электроподстанция"
  ],
  [
    "Características: catálogo Villa Maiorca • preço/condições: PDF vigente recebido • Outubro/2026 • Incorporação 74979 • novembro de 2027 • disponibilidade documental, não monitoramento ao vivo",
    "Features: Villa Maiorca catalog • price/terms: supplied current PDF • October/2026 • Registration 74979 • November 2027 • documented availability, not live monitoring",
    "Características: catálogo Villa Maiorca • precio/condiciones: PDF vigente recibido • Octubre/2026 • Registro 74979 • noviembre de 2027 • disponibilidad documental, sin seguimiento en tiempo real",
    "Caractéristiques : catalogue Villa Maiorca • prix/conditions : PDF en vigueur reçu • Octobre/2026 • Enregistrement 74979 • novembre 2027 • disponibilité documentaire, sans suivi en direct",
    "Merkmale: Katalog Villa Maiorca • Preis/Bedingungen: erhaltenes gültiges PDF • Oktober/2026 • Registrierung 74979 • November 2027 • dokumentierte Verfügbarkeit, keine Live-Überwachung",
    "Caratteristiche: catalogo Villa Maiorca • prezzo/condizioni: PDF vigente ricevuto • Ottobre/2026 • Registrazione 74979 • novembre 2027 • disponibilità documentale, non monitoraggio in tempo reale",
    "الخصائص: كتالوج Villa Maiorca • السعر/الشروط: ملف PDF ساري مستلم • أكتوبر/2026 • التسجيل 74979 • نوفمبر 2027 • توفر موثق وليس متابعة مباشرة",
    "Характеристики: каталог Villa Maiorca • цена/условия: полученный действующий PDF • Октябрь/2026 • Регистрация 74979 • ноябрь 2027 • документальное наличие, не мониторинг в реальном времени"
  ],
  [
    "imagem",
    "image",
    "imagen",
    "image",
    "Bild",
    "immagine",
    "صورة",
    "изображение"
  ],
  [
    "Imagens vinculadas",
    "Linked images",
    "Imágenes vinculadas",
    "Images liées",
    "Verknüpfte Bilder",
    "Immagini collegate",
    "صور مرتبطة",
    "Связанные изображения"
  ],
  [
    "Fotografia",
    "Photograph",
    "Fotografía",
    "Photographie",
    "Fotografie",
    "Fotografia",
    "صورة فوتوغرافية",
    "Фотография"
  ],
  [
    "Leque do Mago",
    "Mage menu",
    "Menú del Mago",
    "Menu du Mage",
    "Magiermenü",
    "Menu del Mago",
    "قائمة الساحر",
    "Меню Мага"
  ],
  [
    "VILLA MAIORCA • FICHA ESSENCIAL",
    "VILLA MAIORCA • KEY FACTS",
    "VILLA MAIORCA • DATOS ESENCIALES",
    "VILLA MAIORCA • FICHE ESSENTIELLE",
    "VILLA MAIORCA • ECKDATEN",
    "VILLA MAIORCA • DATI ESSENZIALI",
    "VILLA MAIORCA • المعلومات الأساسية",
    "VILLA MAIORCA • ОСНОВНЫЕ ДАННЫЕ"
  ],
  [
    "Uma torre residencial contemporânea, de frente para a avenida, em Meia Praia.",
    "A contemporary residential tower facing the avenue in Meia Praia.",
    "Una torre residencial contemporánea frente a la avenida, en Meia Praia.",
    "Une tour résidentielle contemporaine donnant sur l'avenue, à Meia Praia.",
    "Ein moderner Wohnturm mit Blick zur Allee in Meia Praia.",
    "Una torre residenziale contemporanea affacciata sul viale, a Meia Praia.",
    "برج سكني معاصر يطل على الجادة في Meia Praia.",
    "Современная жилая башня, обращённая к проспекту, в Meia Praia."
  ],
  [
    "pavimentos",
    "floors",
    "plantas",
    "étages",
    "Stockwerke",
    "piani",
    "طوابق",
    "этажи"
  ],
  [
    "Torre residencial",
    "Residential tower",
    "Torre residencial",
    "Tour résidentielle",
    "Wohnturm",
    "Torre residenziale",
    "برج سكني",
    "Жилая башня"
  ],
  [
    "altura aproximada",
    "approximate height",
    "altura aproximada",
    "hauteur approximative",
    "ungefähre Höhe",
    "altezza approssimativa",
    "الارتفاع التقريبي",
    "приблизительная высота"
  ],
  [
    "Frente Avenida",
    "Avenue frontage",
    "Frente a la avenida",
    "Façade sur l'avenue",
    "Zur Allee ausgerichtet",
    "Fronte viale",
    "واجهة الجادة",
    "Фасад на проспект"
  ],
  [
    "unidades residenciais",
    "residential units",
    "unidades residenciales",
    "logements",
    "Wohneinheiten",
    "unità residenziali",
    "وحدات سكنية",
    "жилые квартиры"
  ],
  [
    "68 apartamentos tipo + 4 penthouses",
    "68 standard apartments + 4 penthouses",
    "68 apartamentos tipo + 4 penthouses",
    "68 appartements types + 4 penthouses",
    "68 Standardwohnungen + 4 Penthouses",
    "68 appartamenti tipo + 4 attici",
    "68 شقة نموذجية + 4 بنتهاوس",
    "68 типовых квартир + 4 пентхауса"
  ],
  [
    "ENDEREÇO & IDENTIDADE",
    "ADDRESS & IDENTITY",
    "DIRECCIÓN E IDENTIDAD",
    "ADRESSE ET IDENTITÉ",
    "ADRESSE & IDENTITÄT",
    "INDIRIZZO E IDENTITÀ",
    "العنوان والهوية",
    "АДРЕС И ИДЕНТИЧНОСТЬ"
  ],
  [
    "Fachada contemporânea • torre totalmente pastilhada",
    "Contemporary façade • fully tiled tower",
    "Fachada contemporánea • torre totalmente revestida de mosaico",
    "Façade contemporaine • tour entièrement revêtue de mosaïque",
    "Moderne Fassade • vollständig mit Mosaik verkleideter Turm",
    "Facciata contemporanea • torre interamente rivestita a mosaico",
    "واجهة معاصرة • برج مكسو بالكامل بالبلاط",
    "Современный фасад • башня полностью облицована плиткой"
  ],
  [
    "Hall com pé-direito duplo",
    "Double-height lobby",
    "Vestíbulo de doble altura",
    "Hall à double hauteur",
    "Lobby mit doppelter Raumhöhe",
    "Hall a doppia altezza",
    "ردهة بسقف مزدوج الارتفاع",
    "Вестибюль с двойной высотой потолка"
  ],
  [
    "FICHA TÉCNICA",
    "TECHNICAL FACTS",
    "FICHA TÉCNICA",
    "FICHE TECHNIQUE",
    "TECHNISCHE DATEN",
    "SCHEDA TECNICA",
    "البيانات الفنية",
    "ТЕХНИЧЕСКИЕ ДАННЫЕ"
  ],
  [
    "3 elevadores",
    "3 elevators",
    "3 ascensores",
    "3 ascenseurs",
    "3 Aufzüge",
    "3 ascensori",
    "3 مصاعد",
    "3 лифта"
  ],
  [
    "Fonte: Catálogo p. 8 e 36 + site oficial da Gandin.",
    "Source: catalog pp. 8 and 36 + Gandin official website.",
    "Fuente: catálogo pp. 8 y 36 + sitio oficial de Gandin.",
    "Source : catalogue p. 8 et 36 + site officiel de Gandin.",
    "Quelle: Katalog S. 8 und 36 + offizielle Website von Gandin.",
    "Fonte: catalogo pp. 8 e 36 + sito ufficiale Gandin.",
    "المصدر: الكتالوج ص. 8 و36 + موقع Gandin الرسمي.",
    "Источник: каталог, с. 8 и 36 + официальный сайт Gandin."
  ],
  [
    "VILLA MAIORCA • EXPERIÊNCIAS COMPARTILHADAS",
    "VILLA MAIORCA • SHARED EXPERIENCES",
    "VILLA MAIORCA • EXPERIENCIAS COMPARTIDAS",
    "VILLA MAIORCA • EXPÉRIENCES PARTAGÉES",
    "VILLA MAIORCA • GEMEINSAME ERLEBNISSE",
    "VILLA MAIORCA • ESPERIENZE CONDIVISE",
    "VILLA MAIORCA • تجارب مشتركة",
    "VILLA MAIORCA • ОБЩИЕ ВПЕЧАТЛЕНИЯ"
  ],
  [
    "LAZER & ROOFTOP",
    "AMENITIES & ROOFTOP",
    "OCIO Y ROOFTOP",
    "LOISIRS ET ROOFTOP",
    "FREIZEIT & ROOFTOP",
    "SVAGO E ROOFTOP",
    "الترفيه والسطح",
    "ОТДЫХ И ROOFTOP"
  ],
  [
    "Ambientes decorados distribuídos em dois pavimentos, com rooftop a 150 m.",
    "Furnished spaces across two floors, with a rooftop at 150 m.",
    "Espacios decorados distribuidos en dos plantas, con rooftop a 150 m.",
    "Espaces aménagés sur deux étages, avec un rooftop à 150 m.",
    "Ausgestattete Bereiche auf zwei Etagen, mit Rooftop auf 150 m.",
    "Ambienti arredati su due piani, con rooftop a 150 m.",
    "مساحات مجهزة موزعة على طابقين مع سطح على ارتفاع 150 m.",
    "Оформленные пространства на двух этажах с rooftop на высоте 150 m."
  ],
  [
    "de lazer",
    "of amenities",
    "de ocio",
    "de loisirs",
    "Freizeitfläche",
    "di svago",
    "للترفيه",
    "для отдыха"
  ],
  [
    "Área de lazer",
    "Amenities area",
    "Zona de ocio",
    "Espace de loisirs",
    "Freizeitbereich",
    "Area svago",
    "منطقة ترفيهية",
    "Зона отдыха"
  ],
  [
    "dedicados ao lazer",
    "dedicated to leisure",
    "dedicadas al ocio",
    "consacrés aux loisirs",
    "für Freizeitangebote",
    "dedicati allo svago",
    "مخصصة للترفيه",
    "отведены для отдыха"
  ],
  [
    "ambientes decorados",
    "furnished spaces",
    "espacios decorados",
    "espaces aménagés",
    "ausgestattete Bereiche",
    "ambienti arredati",
    "مساحات مجهزة",
    "оформленные пространства"
  ],
  [
    "composição do empreendimento",
    "development configuration",
    "composición del proyecto",
    "configuration du programme",
    "Zusammensetzung des Bauprojekts",
    "composizione del complesso",
    "تكوين المشروع",
    "состав комплекса"
  ],
  [
    "Rooftop a 150 m",
    "Rooftop at 150 m",
    "Rooftop a 150 m",
    "Rooftop à 150 m",
    "Rooftop auf 150 m",
    "Rooftop a 150 m",
    "سطح على ارتفاع 150 m",
    "Rooftop на высоте 150 m"
  ],
  [
    "2 piscinas aquecidas",
    "2 heated pools",
    "2 piscinas climatizadas",
    "2 piscines chauffées",
    "2 beheizte Pools",
    "2 piscine riscaldate",
    "2 مسبح مدفأ",
    "2 бассейна с подогревом"
  ],
  [
    "Wine Lounge e espaço gourmet",
    "Wine Lounge and gourmet area",
    "Wine Lounge y espacio gourmet",
    "Wine Lounge et espace gastronomique",
    "Wine Lounge und Gourmetbereich",
    "Wine Lounge e spazio gourmet",
    "Wine Lounge ومساحة غورميه",
    "Wine Lounge и зона gourmet"
  ],
  [
    "Academia e espaço Pilates",
    "Gym and Pilates studio",
    "Gimnasio y espacio de Pilates",
    "Salle de sport et espace Pilates",
    "Fitnessraum und Pilatesbereich",
    "Palestra e spazio Pilates",
    "صالة رياضية واستوديو بيلاتس",
    "Спортзал и студия пилатеса"
  ],
  [
    "Cinema, jogos e espaço Kids",
    "Cinema, games and Kids area",
    "Cine, juegos y espacio Kids",
    "Cinéma, jeux et espace Kids",
    "Kino, Spiele und Kids-Bereich",
    "Cinema, giochi e spazio Kids",
    "سينما وألعاب ومساحة Kids",
    "Кинотеатр, игры и зона Kids"
  ],
  [
    "Fonte: Catálogo + site oficial da Gandin.",
    "Source: catalog + Gandin official website.",
    "Fuente: catálogo + sitio oficial de Gandin.",
    "Source : catalogue + site officiel de Gandin.",
    "Quelle: Katalog + offizielle Website von Gandin.",
    "Fonte: catalogo + sito ufficiale Gandin.",
    "المصدر: الكتالوج + موقع Gandin الرسمي.",
    "Источник: каталог + официальный сайт Gandin."
  ],
  [
    "VILLA MAIORCA • TIPOLOGIAS",
    "VILLA MAIORCA • RESIDENCE TYPES",
    "VILLA MAIORCA • TIPOLOGÍAS",
    "VILLA MAIORCA • TYPOLOGIES",
    "VILLA MAIORCA • WOHNUNGSTYPEN",
    "VILLA MAIORCA • TIPOLOGIE",
    "VILLA MAIORCA • أنواع الوحدات",
    "VILLA MAIORCA • ТИПЫ КВАРТИР"
  ],
  [
    "Duas configurações residenciais apresentadas no catálogo técnico do empreendimento.",
    "Two residence configurations presented in the development's technical catalog.",
    "Dos configuraciones residenciales presentadas en el catálogo técnico del proyecto.",
    "Deux configurations résidentielles présentées dans le catalogue technique du programme.",
    "Zwei Wohnkonfigurationen aus dem technischen Katalog des Bauprojekts.",
    "Due configurazioni residenziali presentate nel catalogo tecnico del complesso.",
    "تكوينان للوحدات السكنية معروضان في الكتالوج الفني للمشروع.",
    "Две конфигурации жилья, представленные в техническом каталоге комплекса."
  ],
  [
    "RESIDÊNCIAS",
    "RESIDENCES",
    "RESIDENCIAS",
    "RÉSIDENCES",
    "WOHNEINHEITEN",
    "RESIDENZE",
    "الوحدات السكنية",
    "РЕЗИДЕНЦИИ"
  ],
  [
    "APARTAMENTO TIPO",
    "STANDARD APARTMENT",
    "APARTAMENTO TIPO",
    "APPARTEMENT TYPE",
    "STANDARDWOHNUNG",
    "APPARTAMENTO TIPO",
    "شقة نموذجية",
    "ТИПОВАЯ КВАРТИРА"
  ],
  [
    "apartamentos por andar",
    "apartments per floor",
    "apartamentos por planta",
    "appartements par étage",
    "Wohnungen pro Etage",
    "appartamenti per piano",
    "شقق في كل طابق",
    "квартир на этаже"
  ],
  [
    "apartamento por andar",
    "apartment per floor",
    "apartamento por planta",
    "appartement par étage",
    "Wohnung pro Etage",
    "appartamento per piano",
    "شقة في كل طابق",
    "квартира на этаже"
  ],
  [
    "2 a 3",
    "2 to 3",
    "2 a 3",
    "2 à 3",
    "2 bis 3",
    "2 a 3",
    "2 إلى 3",
    "от 2 до 3"
  ],
  [
    "Living integrado",
    "Integrated living area",
    "Sala de estar integrada",
    "Séjour intégré",
    "Integrierter Wohnbereich",
    "Zona living integrata",
    "منطقة معيشة متكاملة",
    "Объединённая гостиная"
  ],
  [
    "Churrasqueira a carvão",
    "Charcoal barbecue",
    "Barbacoa de carbón",
    "Barbecue au charbon",
    "Holzkohlegrill",
    "Barbecue a carbone",
    "شواية فحم",
    "Угольный гриль"
  ],
  [
    "SPA na sacada",
    "Balcony spa",
    "Spa en el balcón",
    "Spa sur le balcon",
    "Spa auf dem Balkon",
    "Spa sul balcone",
    "سبا في الشرفة",
    "Спа на балконе"
  ],
  [
    "LEITURA DAS TIPOLOGIAS",
    "RESIDENCE TYPE DETAILS",
    "DETALLES DE LAS TIPOLOGÍAS",
    "DÉTAIL DES TYPOLOGIES",
    "DETAILS ZU DEN WOHNUNGSTYPEN",
    "DETTAGLI DELLE TIPOLOGIE",
    "تفاصيل أنواع الوحدات",
    "ОПИСАНИЕ ТИПОВ КВАРТИР"
  ],
  [
    "Apartamento tipo • living integrado + churrasqueira a carvão",
    "Standard apartment • integrated living area + charcoal barbecue",
    "Apartamento tipo • sala de estar integrada + barbacoa de carbón",
    "Appartement type • séjour intégré + barbecue au charbon",
    "Standardwohnung • integrierter Wohnbereich + Holzkohlegrill",
    "Appartamento tipo • zona living integrata + barbecue a carbone",
    "شقة نموذجية • منطقة معيشة متكاملة + شواية فحم",
    "Типовая квартира • объединённая гостиная + угольный гриль"
  ],
  [
    "Cobertura • SPA na sacada + office + espaço gourmet",
    "Penthouse • balcony spa + office + gourmet area",
    "Ático • spa en el balcón + despacho + espacio gourmet",
    "Penthouse • spa sur le balcon + bureau + espace gastronomique",
    "Penthouse • Spa auf dem Balkon + Büro + Gourmetbereich",
    "Attico • spa sul balcone + studio + spazio gourmet",
    "بنتهاوس • سبا في الشرفة + مكتب + مساحة غورميه",
    "Пентхаус • спа на балконе + кабинет + зона gourmet"
  ],
  [
    "Características das tipologias conforme catálogo. Área, vagas e condições de cada unidade devem ser conferidas na tabela vigente.",
    "Residence type features according to the catalog. Area, parking spaces and terms for each unit must be checked against the current table.",
    "Características de las tipologías según el catálogo. La superficie, las plazas y las condiciones de cada unidad deben comprobarse en la tabla vigente.",
    "Caractéristiques des typologies selon le catalogue. La surface, le stationnement et les conditions de chaque logement doivent être vérifiés dans le barème en vigueur.",
    "Merkmale der Wohnungstypen laut Katalog. Fläche, Stellplätze und Bedingungen jeder Einheit sind anhand der gültigen Tabelle zu prüfen.",
    "Caratteristiche delle tipologie secondo il catalogo. Superficie, posti auto e condizioni di ogni unità vanno verificati nella tabella vigente.",
    "خصائص أنواع الوحدات وفق الكتالوج. يجب التحقق من مساحة كل وحدة ومواقفها وشروطها في الجدول الساري.",
    "Характеристики типов квартир по каталогу. Площадь, парковочные места и условия каждой квартиры следует сверять с действующей таблицей."
  ],
  [
    "Fonte: Catálogo Villa Maiorca, p. 34–35.",
    "Source: Villa Maiorca catalog, pp. 34–35.",
    "Fuente: catálogo Villa Maiorca, pp. 34–35.",
    "Source : catalogue Villa Maiorca, p. 34–35.",
    "Quelle: Katalog Villa Maiorca, S. 34–35.",
    "Fonte: catalogo Villa Maiorca, pp. 34–35.",
    "المصدر: كتالوج Villa Maiorca، ص. 34–35.",
    "Источник: каталог Villa Maiorca, с. 34–35."
  ],
  [
    "VILLA MAIORCA • REFERÊNCIA DOCUMENTAL",
    "VILLA MAIORCA • DOCUMENTARY REFERENCE",
    "VILLA MAIORCA • REFERENCIA DOCUMENTAL",
    "VILLA MAIORCA • RÉFÉRENCE DOCUMENTAIRE",
    "VILLA MAIORCA • DOKUMENTENREFERENZ",
    "VILLA MAIORCA • RIFERIMENTO DOCUMENTALE",
    "VILLA MAIORCA • المرجع الوثائقي",
    "VILLA MAIORCA • ДОКУМЕНТАЛЬНЫЙ ИСТОЧНИК"
  ],
  [
    "Registro e aviso legal transcritos para consulta, sem substituir a verificação cartorial.",
    "Registration and legal notice transcribed for reference, without replacing a land registry check.",
    "Registro y aviso legal transcritos para consulta, sin sustituir la verificación registral.",
    "Enregistrement et mentions légales transcrits pour consultation, sans remplacer la vérification au registre foncier.",
    "Registrierung und rechtliche Hinweise zur Einsicht übertragen; sie ersetzen keine Grundbuchprüfung.",
    "Registrazione e avvertenza legale trascritte per consultazione, senza sostituire la verifica presso il registro immobiliare.",
    "نقل التسجيل والإشعار القانوني للرجوع إليهما دون أن يحلا محل التحقق لدى السجل العقاري.",
    "Регистрация и юридическое уведомление приведены для справки и не заменяют проверку в реестре недвижимости."
  ],
  [
    "REGISTRO DE INCORPORAÇÃO",
    "DEVELOPMENT REGISTRATION",
    "REGISTRO DEL PROYECTO",
    "ENREGISTREMENT DU PROGRAMME",
    "REGISTRIERUNG DES BAUPROJEKTS",
    "REGISTRAZIONE DEL COMPLESSO",
    "تسجيل المشروع العقاري",
    "РЕГИСТРАЦИЯ ПРОЕКТА"
  ],
  [
    "Número informado no site oficial da Gandin; não substitui certidão ou consulta ao cartório.",
    "Number stated on Gandin's official website; it does not replace a certificate or a registry inquiry.",
    "Número indicado en el sitio oficial de Gandin; no sustituye un certificado ni una consulta al registro.",
    "Numéro indiqué sur le site officiel de Gandin ; ne remplace pas un certificat ou une consultation du registre.",
    "Auf der offiziellen Website von Gandin angegebene Nummer; ersetzt weder Bescheinigung noch Registerauskunft.",
    "Numero indicato sul sito ufficiale Gandin; non sostituisce un certificato o una consultazione del registro.",
    "الرقم المذكور في موقع Gandin الرسمي؛ لا يغني عن شهادة أو استعلام لدى السجل العقاري.",
    "Номер с официального сайта Gandin; не заменяет выписку или запрос в реестр."
  ],
  [
    "AVISO LEGAL",
    "LEGAL NOTICE",
    "AVISO LEGAL",
    "MENTIONS LÉGALES",
    "RECHTLICHER HINWEIS",
    "AVVERTENZA LEGALE",
    "إشعار قانوني",
    "ЮРИДИЧЕСКОЕ УВЕДОМЛЕНИЕ"
  ],
  [
    "De acordo com a lei nº 4591/64, informamos que as ilustrações contidas nesta página possuem apenas caráter de sugestão.",
    "Under Law No. 4591/64, the illustrations on this page are indicative only.",
    "De acuerdo con la ley nº 4591/64, las ilustraciones de esta página tienen únicamente carácter orientativo.",
    "Conformément à la loi nº 4591/64, les illustrations de cette page sont fournies à titre indicatif uniquement.",
    "Gemäß Gesetz Nr. 4591/64 dienen die Abbildungen auf dieser Seite lediglich der Veranschaulichung.",
    "Ai sensi della legge n. 4591/64, le illustrazioni presenti in questa pagina hanno solo valore indicativo.",
    "وفقًا للقانون رقم 4591/64، فإن الرسوم الواردة في هذه الصفحة استرشادية فقط.",
    "В соответствии с законом № 4591/64 иллюстрации на этой странице носят исключительно ориентировочный характер."
  ],
  [
    "Os móveis, assim como alguns materiais de acabamento representados nas ilustrações e plantas, não constituem parte integrante do contrato.",
    "The furniture and some finishing materials shown in the illustrations and floor plans are not included in the contract.",
    "Los muebles y algunos materiales de acabado representados en las ilustraciones y planos no forman parte del contrato.",
    "Les meubles et certains matériaux de finition représentés dans les illustrations et les plans ne font pas partie du contrat.",
    "Die in Abbildungen und Grundrissen dargestellten Möbel sowie einige Ausbaumaterialien sind nicht Bestandteil des Vertrags.",
    "I mobili e alcuni materiali di finitura rappresentati nelle illustrazioni e nelle planimetrie non fanno parte del contratto.",
    "الأثاث وبعض مواد التشطيب المعروضة في الرسوم والمخططات ليست جزءًا من العقد.",
    "Мебель и некоторые отделочные материалы, показанные на иллюстрациях и планах, не являются частью договора."
  ],
  [
    "O imóvel será entregue conforme especificado no memorial descritivo, podendo haver modificações do projeto estrutural sem aviso prévio.",
    "The property will be delivered according to the specifications, and the structural design may change without prior notice.",
    "El inmueble se entregará según lo especificado en la memoria descriptiva, y el proyecto estructural podrá modificarse sin previo aviso.",
    "Le bien sera livré conformément au descriptif, et le projet structurel pourra être modifié sans préavis.",
    "Die Immobilie wird gemäß Baubeschreibung übergeben; Änderungen an der Tragwerksplanung sind ohne vorherige Ankündigung möglich.",
    "L'immobile sarà consegnato secondo il capitolato; il progetto strutturale potrà essere modificato senza preavviso.",
    "سيُسلّم العقار وفق المواصفات الوصفية، وقد تطرأ تعديلات على التصميم الإنشائي دون إشعار مسبق.",
    "Объект будет передан согласно описанию; возможны изменения конструктивного проекта без предварительного уведомления."
  ],
  [
    "Fonte: construtoragandin.com.br/villa-maiorca/ • consulta em 19/10/2026",
    "Source: construtoragandin.com.br/villa-maiorca/ • consulted on 19/10/2026",
    "Fuente: construtoragandin.com.br/villa-maiorca/ • consulta del 19/10/2026",
    "Source : construtoragandin.com.br/villa-maiorca/ • consultation du 19/10/2026",
    "Quelle: construtoragandin.com.br/villa-maiorca/ • abgerufen am 19/10/2026",
    "Fonte: construtoragandin.com.br/villa-maiorca/ • consultato il 19/10/2026",
    "المصدر: construtoragandin.com.br/villa-maiorca/ • تمت المراجعة في 19/10/2026",
    "Источник: construtoragandin.com.br/villa-maiorca/ • дата обращения 19/10/2026"
  ],
  [
    "Quiosque com piscina",
    "Pool pavilion",
    "Quiosco con piscina",
    "Kiosque avec piscine",
    "Pavillon mit Pool",
    "Padiglione con piscina",
    "جناح مع مسبح",
    "Павильон с бассейном"
  ],
  [
    "Academia Villa Maiorca",
    "Villa Maiorca gym",
    "Gimnasio Villa Maiorca",
    "Salle de sport Villa Maiorca",
    "Fitnessraum Villa Maiorca",
    "Palestra Villa Maiorca",
    "صالة Villa Maiorca الرياضية",
    "Спортзал Villa Maiorca"
  ],
  [
    "Espaço gourmet envidraçado",
    "Glass-enclosed gourmet area",
    "Espacio gourmet acristalado",
    "Espace gastronomique vitré",
    "Verglaster Gourmetbereich",
    "Spazio gourmet vetrato",
    "مساحة غورميه محاطة بالزجاج",
    "Застеклённая зона gourmet"
  ],
  [
    "Salão de festas elegante",
    "Elegant event room",
    "Elegante salón de fiestas",
    "Élégante salle de réception",
    "Eleganter Veranstaltungsraum",
    "Elegante sala per feste",
    "قاعة مناسبات أنيقة",
    "Элегантный зал для мероприятий"
  ],
  [
    "Escolha um assunto para abrir a leitura.",
    "Choose a topic to open its details.",
    "Elija un tema para abrir su lectura.",
    "Choisissez un sujet pour en ouvrir les détails.",
    "Wählen Sie ein Thema, um die Details zu öffnen.",
    "Scegli un argomento per aprirne i dettagli.",
    "اختر موضوعًا لفتح تفاصيله.",
    "Выберите тему, чтобы открыть описание."
  ],
  [
    "Espaço gourmet",
    "Gourmet area",
    "Espacio gourmet",
    "Espace gastronomique",
    "Gourmetbereich",
    "Spazio gourmet",
    "مساحة غورميه",
    "Зона gourmet"
  ],
  [
    "72 unidades residenciais: 68 tipos e 4 penthouses",
    "72 residential units: 68 standard apartments and 4 penthouses",
    "72 unidades residenciales: 68 apartamentos tipo y 4 penthouses",
    "72 logements : 68 appartements types et 4 penthouses",
    "72 Wohneinheiten: 68 Standardwohnungen und 4 Penthouses",
    "72 unità residenziali: 68 appartamenti tipo e 4 attici",
    "72 وحدة سكنية: 68 شقة نموذجية و4 بنتهاوس",
    "72 жилые квартиры: 68 типовых квартир и 4 пентхауса"
  ],
  [
    "COMODIDADES DO EMPREENDIMENTO",
    "DEVELOPMENT AMENITIES",
    "SERVICIOS DEL PROYECTO",
    "ÉQUIPEMENTS DU PROGRAMME",
    "AUSSTATTUNG DES BAUPROJEKTS",
    "SERVIZI DEL COMPLESSO",
    "مرافق المشروع",
    "УДОБСТВА КОМПЛЕКСА"
  ],
  [
    "privativos",
    "private area",
    "superficie privada",
    "surface privative",
    "Privatfläche",
    "superficie privata",
    "المساحة الخاصة",
    "частная площадь"
  ],
  [
    "SPA na sacada + office + espaço gourmet",
    "balcony spa + office + gourmet area",
    "spa en el balcón + despacho + espacio gourmet",
    "spa sur le balcon + bureau + espace gastronomique",
    "Spa auf dem Balkon + Büro + Gourmetbereich",
    "spa sul balcone + studio + spazio gourmet",
    "سبا في الشرفة + مكتب + مساحة غورميه",
    "спа на балконе + кабинет + зона gourmet"
  ],
  [
    "Incluir foto",
    "Include photo",
    "Incluir foto",
    "Inclure la photo",
    "Foto einbeziehen",
    "Includi foto",
    "تضمين الصورة",
    "Включить фото"
  ],
  [
    "Dependência de empregada",
    "Staff quarters",
    "Dependencia de servicio",
    "Chambre de service",
    "Personalzimmer",
    "Alloggio di servizio",
    "غرفة العاملين",
    "Помещение для персонала"
  ],
  [
    "Sacada com SPA integrado",
    "Balcony with integrated spa",
    "Balcón con spa integrado",
    "Balcon avec spa intégré",
    "Balkon mit integriertem Spa",
    "Balcone con spa integrata",
    "شرفة مع سبا مدمج",
    "Балкон со встроенным спа"
  ],
  [
    "Office",
    "Office",
    "Despacho",
    "Bureau",
    "Büro",
    "Studio",
    "مكتب",
    "Кабинет"
  ],
  [
    "Home Office",
    "Home office",
    "Oficina en casa",
    "Bureau à domicile",
    "Homeoffice",
    "Ufficio in casa",
    "مكتب منزلي",
    "Домашний офис"
  ],
  [
    "Living",
    "Living area",
    "Sala de estar",
    "Séjour",
    "Wohnbereich",
    "Zona living",
    "منطقة معيشة",
    "Гостиная"
  ],
  [
    "Lavabo",
    "Powder room",
    "Aseo de cortesía",
    "Toilettes invités",
    "Gäste-WC",
    "Bagno di servizio",
    "دورة مياه للضيوف",
    "Гостевой туалет"
  ],
  [
    "Cozinha",
    "Kitchen",
    "Cocina",
    "Cuisine",
    "Küche",
    "Cucina",
    "مطبخ",
    "Кухня"
  ],
  [
    "Área de Serviço",
    "Laundry area",
    "Zona de servicio",
    "Buanderie",
    "Hauswirtschaftsbereich",
    "Zona lavanderia",
    "منطقة غسيل",
    "Хозяйственная зона"
  ],
  [
    "Banheiro de Serviço",
    "Service bathroom",
    "Baño de servicio",
    "Salle d'eau de service",
    "Personalbad",
    "Bagno di servizio",
    "حمام الخدمة",
    "Служебный санузел"
  ],
  [
    "Infraestrutura para água quente",
    "Hot-water infrastructure",
    "Infraestructura para agua caliente",
    "Installation pour l'eau chaude",
    "Warmwasserinfrastruktur",
    "Predisposizione per acqua calda",
    "بنية تحتية للمياه الساخنة",
    "Инфраструктура горячего водоснабжения"
  ],
  [
    "Espera para split",
    "Split air-conditioning provision",
    "Preinstalación para aire acondicionado split",
    "Prééquipement pour climatisation split",
    "Vorbereitung für Split-Klimaanlage",
    "Predisposizione per climatizzatore split",
    "تجهيز لتركيب مكيف سبليت",
    "Подготовка под сплит-систему"
  ],
  [
    "Acabamento em gesso",
    "Plaster finish",
    "Acabado en yeso",
    "Finition en plâtre",
    "Gipsausbau",
    "Finiture in gesso",
    "تشطيب بالجص",
    "Гипсовая отделка"
  ],
  [
    "Churrasqueira",
    "Barbecue",
    "Barbacoa",
    "Barbecue",
    "Grill",
    "Barbecue",
    "شواية",
    "Гриль"
  ],
  [
    "Porcelanato",
    "Porcelain tile finish",
    "Revestimiento porcelánico",
    "Revêtement en grès cérame",
    "Feinsteinzeug",
    "Gres porcellanato",
    "بلاط بورسلان",
    "Керамогранит"
  ],
  [
    "Hidromassagem",
    "Whirlpool",
    "Hidromasaje",
    "Bain à remous",
    "Whirlpool",
    "Idromassaggio",
    "حوض تدليك مائي",
    "Гидромассаж"
  ],
  [
    "Hidrômetro individual",
    "Individual water meter",
    "Contador de agua individual",
    "Compteur d'eau individuel",
    "Eigener Wasserzähler",
    "Contatore dell'acqua individuale",
    "عداد مياه فردي",
    "Индивидуальный счётчик воды"
  ],
  [
    "Sala de Estar",
    "Lounge",
    "Sala de estar",
    "Salon",
    "Aufenthaltsraum",
    "Salotto",
    "صالة جلوس",
    "Гостиная зона"
  ],
  [
    "Interfone",
    "Intercom",
    "Interfono",
    "Interphone",
    "Gegensprechanlage",
    "Citofono",
    "جهاز اتصال داخلي",
    "Домофон"
  ],
  [
    "Circuito TV",
    "CCTV",
    "Circuito cerrado de TV",
    "Vidéosurveillance",
    "Videoüberwachung",
    "Videosorveglianza",
    "دائرة تلفزيونية مغلقة",
    "Видеонаблюдение"
  ],
  [
    "Sala de jantar",
    "Dining room",
    "Comedor",
    "Salle à manger",
    "Esszimmer",
    "Sala da pranzo",
    "غرفة طعام",
    "Столовая"
  ],
  [
    "Escritório",
    "Study",
    "Despacho",
    "Bureau",
    "Arbeitszimmer",
    "Studio",
    "غرفة مكتب",
    "Рабочий кабинет"
  ],
  [
    "Cozinha Americana",
    "Open-plan kitchen",
    "Cocina abierta",
    "Cuisine ouverte",
    "Offene Küche",
    "Cucina a vista",
    "مطبخ مفتوح",
    "Кухня открытой планировки"
  ],
  [
    "Banheiro Social",
    "Guest bathroom",
    "Baño de invitados",
    "Salle de bains invités",
    "Gästebad",
    "Bagno per gli ospiti",
    "حمام الضيوف",
    "Гостевой санузел"
  ],
  [
    "Varanda Gourmet",
    "Gourmet balcony",
    "Balcón gourmet",
    "Balcon gastronomique",
    "Gourmetbalkon",
    "Balcone gourmet",
    "شرفة غورميه",
    "Балкон gourmet"
  ],
  [
    "Vista Panorâmica",
    "Panoramic view",
    "Vista panorámica",
    "Vue panoramique",
    "Panoramablick",
    "Vista panoramica",
    "إطلالة بانورامية",
    "Панорамный вид"
  ],
  [
    "Gás Individual",
    "Individual gas supply",
    "Suministro de gas individual",
    "Alimentation en gaz individuelle",
    "Eigene Gasversorgung",
    "Fornitura individuale di gas",
    "إمداد غاز فردي",
    "Индивидуальное газоснабжение"
  ],
  [
    "Aquecimento a Gás",
    "Gas heating",
    "Calefacción de gas",
    "Chauffage au gaz",
    "Gasheizung",
    "Riscaldamento a gas",
    "تدفئة بالغاز",
    "Газовое отопление"
  ],
  [
    "Rooftop a150m • Sky Pub • Sunset Bar",
    "Rooftop at 150 m • Sky Pub • Sunset Bar",
    "Rooftop a 150 m • Sky Pub • Sunset Bar",
    "Rooftop à 150 m • Sky Pub • Sunset Bar",
    "Rooftop auf 150 m • Sky Pub • Sunset Bar",
    "Rooftop a 150 m • Sky Pub • Sunset Bar",
    "سطح على ارتفاع 150 m • Sky Pub • Sunset Bar",
    "Rooftop на высоте 150 m • Sky Pub • Sunset Bar"
  ],
  [
    "2 piscinas aquecidas • SPA • sauna",
    "2 heated pools • spa • sauna",
    "2 piscinas climatizadas • spa • sauna",
    "2 piscines chauffées • spa • sauna",
    "2 beheizte Pools • Spa • Sauna",
    "2 piscine riscaldate • spa • sauna",
    "2 مسبح مدفأ • سبا • ساونا",
    "2 бассейна с подогревом • спа • сауна"
  ],
  [
    "Academia • pilates • cinema",
    "Gym • Pilates studio • cinema",
    "Gimnasio • pilates • cine",
    "Salle de sport • Pilates • cinéma",
    "Fitnessraum • Pilates • Kino",
    "Palestra • Pilates • cinema",
    "صالة رياضية • بيلاتس • سينما",
    "Спортзал • пилатес • кинотеатр"
  ],
  [
    "1.763,65m² de lazer em2pavimentos",
    "1.763,65m² of amenities across 2 floors",
    "1.763,65m² de ocio en 2 plantas",
    "1.763,65m² de loisirs sur 2 étages",
    "1.763,65m² Freizeitfläche auf 2 Etagen",
    "1.763,65m² di svago su 2 piani",
    "1.763,65m² للمرافق الترفيهية على 2 طابق",
    "1.763,65m² зон отдыха на 2 этажах"
  ],
  [
    "23 ambientes de lazer decorados",
    "23 decorated common areas",
    "23 espacios de ocio decorados",
    "23 espaces de loisirs aménagés",
    "23 ausgestattete Freizeitbereiche",
    "23 ambienti di svago arredati",
    "23 مساحة ترفيهية مجهزة",
    "23 оформленных зоны отдыха"
  ],
  [
    "piscina infantil",
    "Children's pool",
    "Piscina infantil",
    "Piscine pour enfants",
    "Kinderpool",
    "Piscina per bambini",
    "مسبح أطفال",
    "Детский бассейн"
  ],
  [
    "Hidromassagem na piscina",
    "Pool whirlpool",
    "Hidromasaje en la piscina",
    "Bain à remous dans la piscine",
    "Whirlpool im Pool",
    "Idromassaggio in piscina",
    "تدليك مائي في المسبح",
    "Гидромассаж в бассейне"
  ],
  [
    "Piscina térmica",
    "Heated pool",
    "Piscina climatizada",
    "Piscine chauffée",
    "Beheizter Pool",
    "Piscina riscaldata",
    "مسبح مدفأ",
    "Бассейн с подогревом"
  ],
  [
    "Academia",
    "Gym",
    "Gimnasio",
    "Salle de sport",
    "Fitnessraum",
    "Palestra",
    "صالة رياضية",
    "Спортзал"
  ],
  [
    "Sala de jogos",
    "Games room",
    "Sala de juegos",
    "Salle de jeux",
    "Spielzimmer",
    "Sala giochi",
    "غرفة ألعاب",
    "Игровая комната"
  ],
  [
    "Playground",
    "Playground",
    "Parque infantil",
    "Aire de jeux",
    "Spielplatz",
    "Parco giochi",
    "ملعب أطفال",
    "Детская площадка"
  ],
  [
    "Spa",
    "Spa",
    "Spa",
    "Spa",
    "Spa",
    "Spa",
    "سبا",
    "Спа"
  ],
  [
    "Sauna",
    "Sauna",
    "Sauna",
    "Sauna",
    "Sauna",
    "Sauna",
    "ساونا",
    "Сауна"
  ],
  [
    "salão de festas",
    "Event lounge",
    "Salón de fiestas",
    "Salle de réception",
    "Veranstaltungsraum",
    "Sala per feste",
    "قاعة مناسبات",
    "Зал для мероприятий"
  ],
  [
    "Guarita de segurança",
    "Security gatehouse",
    "Garita de seguridad",
    "Poste de sécurité",
    "Sicherheitspforte",
    "Portineria di sicurezza",
    "غرفة حراسة أمنية",
    "Пост охраны"
  ],
  [
    "Bicicletário",
    "Bicycle storage",
    "Aparcamiento de bicicletas",
    "Local à vélos",
    "Fahrradraum",
    "Deposito biciclette",
    "موقف دراجات",
    "Велопарковка"
  ],
  [
    "Entrada p/ banhistas e box de praia",
    "Beachgoer entrance and beach storage",
    "Entrada para bañistas y taquilla de playa",
    "Entrée des baigneurs et rangement de plage",
    "Strandzugang und Strandabstellraum",
    "Ingresso bagnanti e deposito attrezzatura da spiaggia",
    "مدخل للمستحمين وخزانة لأغراض الشاطئ",
    "Вход для купающихся и пляжная кладовая"
  ],
  [
    "Medidores de água, luz e gás individuais",
    "Individual water, power and gas meters",
    "Contadores individuales de agua, electricidad y gas",
    "Compteurs individuels d'eau, d'électricité et de gaz",
    "Eigene Wasser-, Strom- und Gaszähler",
    "Contatori individuali di acqua, elettricità e gas",
    "عدادات مياه وكهرباء وغاز فردية",
    "Индивидуальные счётчики воды, электричества и газа"
  ],
  [
    "Piscina adulto com borda infinita",
    "Adults' infinity pool",
    "Piscina de adultos con borde infinito",
    "Piscine à débordement pour adultes",
    "Infinitypool für Erwachsene",
    "Piscina a sfioro per adulti",
    "مسبح للكبار بحافة لا نهائية",
    "Пейзажный бассейн для взрослых"
  ],
  [
    "Estúdio de pilates",
    "Pilates studio",
    "Estudio de pilates",
    "Studio Pilates",
    "Pilatesstudio",
    "Studio Pilates",
    "استوديو بيلاتس",
    "Студия пилатеса"
  ],
  [
    "Bar",
    "Bar",
    "Bar",
    "Bar",
    "Bar",
    "Bar",
    "بار",
    "Бар"
  ],
  [
    "Sala de games",
    "Gaming room",
    "Sala de videojuegos",
    "Salle de jeux vidéo",
    "Gamingraum",
    "Sala videogiochi",
    "غرفة ألعاب إلكترونية",
    "Комната видеоигр"
  ],
  [
    "Brinquedoteca",
    "Children's playroom",
    "Ludoteca",
    "Salle de jeux pour enfants",
    "Kinderspielzimmer",
    "Ludoteca",
    "غرفة لعب للأطفال",
    "Детская игровая комната"
  ],
  [
    "Elevador",
    "Elevator",
    "Ascensor",
    "Ascenseur",
    "Aufzug",
    "Ascensore",
    "مصعد",
    "Лифт"
  ],
  [
    "Alarme",
    "Alarm",
    "Alarma",
    "Alarme",
    "Alarmanlage",
    "Allarme",
    "جهاز إنذار",
    "Сигнализация"
  ],
  [
    "Piscina",
    "Pool",
    "Piscina",
    "Piscine",
    "Pool",
    "Piscina",
    "مسبح",
    "Бассейн"
  ],
  [
    "Internet",
    "Internet",
    "Internet",
    "Internet",
    "Internet",
    "Internet",
    "الإنترنت",
    "Интернет"
  ],
  [
    "Jacuzzi",
    "Jacuzzi",
    "Jacuzzi",
    "Jacuzzi",
    "Jacuzzi",
    "Jacuzzi",
    "جاكوزي",
    "Джакузи"
  ],
  [
    "Estar Social",
    "Social lounge",
    "Sala de estar común",
    "Salon commun",
    "Gemeinschaftslounge",
    "Salotto comune",
    "صالة اجتماعية",
    "Общая гостиная"
  ],
  [
    "Piscina adulto",
    "Adults' pool",
    "Piscina de adultos",
    "Piscine pour adultes",
    "Pool für Erwachsene",
    "Piscina per adulti",
    "مسبح للكبار",
    "Бассейн для взрослых"
  ]
];
  for (const row of [...EXTRA_ROWS, ...ENTRY_ROWS, ...PUBLIC_ROWS, ...MAIORCA_ROWS, ...CARD_EDITOR_ROWS, ...CARD_PREVIEW_ROWS, ...FINAL_ROWS]) DICT.set(row[0], row);
  // O Card nativo fornece estes rótulos também em inglês, inclusive quando
  // o cliente escolhe outros idiomas. Equivalências exatas, sem IA/rede.
  const NATIVE_CARD_LABELS = ["Staff quarters", "Balcony with integrated spa", "Office", "Home office", "Living area", "Powder room", "Kitchen", "Laundry area", "Service bathroom", "Hot-water infrastructure", "Split air-conditioning provision", "Plaster finish", "Barbecue", "Porcelain tile finish", "Whirlpool", "Individual water meter", "Lounge", "Intercom", "CCTV", "Dining room", "Study", "Open-plan kitchen", "Guest bathroom", "Gourmet balcony", "Panoramic view", "Individual gas supply", "Gas heating", "Rooftop at 150 m • Sky Pub • Sunset Bar", "2 heated pools • spa • sauna", "Gym • Pilates studio • cinema", "1.763,65m² of amenities across 2 floors", "23 decorated common areas", "Children's pool", "Pool whirlpool", "Heated pool", "Gym", "Games room", "Playground", "Spa", "Sauna", "Event lounge", "Security gatehouse", "Bicycle storage", "Beachgoer entrance and beach storage", "Individual water, power and gas meters", "Adults' infinity pool", "Pilates studio", "Bar", "Gaming room", "Children's playroom", "Elevator", "Alarm", "Pool", "Internet", "Jacuzzi", "Social lounge", "Adults' pool"];
  for (const label of NATIVE_CARD_LABELS) {
    const row = FINAL_ROWS.find(item => item[1] === label);
    if (row) DICT.set(label, row);
  }
  const REVERSE = new Map();
  const AMBIGUOUS = new Set();
  for (const row of DICT.values()) {
    for (const text of row) {
      if (!text || DICT.has(text)) continue;
      if (REVERSE.has(text) && REVERSE.get(text)[0] !== row[0]) {
        AMBIGUOUS.add(text);
      } else REVERSE.set(text, row);
    }
  }
  for (const text of AMBIGUOUS) REVERSE.delete(text);
  const KEYS = [...new Set([...DICT.keys(), ...REVERSE.keys(), ...[...DICT.keys()].filter(key => key.length <= 80).flatMap(key => [key.toUpperCase(), key.toLowerCase()])])]
    .filter(text => text.length >= 3).sort((a, b) => b.length - a.length);
  const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const MATCHER = new RegExp("(^|[^\\p{L}\\p{N}_])(" + KEYS.map(escapeRegex).join("|") + ")(?=$|[^\\p{L}\\p{N}_])", "gu");
  // Variações de caixa somente da origem portuguesa. Reversos continuam exatos.
  const CASE_PT = new Map();
  const CASE_AMBIGUOUS = new Set();
  for (const row of DICT.values()) {
    const key = row[0].toLocaleLowerCase('pt-BR');
    const previous = CASE_PT.get(key);
    if (previous && previous.some((v, i) => v.toLowerCase() !== row[i].toLowerCase())) CASE_AMBIGUOUS.add(key);
    else CASE_PT.set(key, row);
  }
  for (const key of CASE_AMBIGUOUS) CASE_PT.delete(key);
  const lookup = text => DICT.get(text) || REVERSE.get(text) || CASE_PT.get(text.toLocaleLowerCase('pt-BR'));
  // Tokens de fonte, nomes legais e identificadores não podem virar tradução.
  const PROTECT = /https?:\/\/[^\s<>"']+|www\.[^\s<>"']+|[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}|[A-Za-z0-9_-]+\.(?:jpe?g|png|webp|svg|pdf|mp4|webm|xlsx|docx)\b|AYPPA PORTAL GLOBAL LLC|MGV CONSTRUTORA E INCORPORADORA LTDA|Residencial Villa de Siena|CNA Cartier Residence|Camila Rocha|Nuvem Imobiliária|AYPPA GLOBAL TECHNOLOGY|AYPPA PRIME USA|AYPPA ESTATE|IMOB CRM|Mapbox|Maxar|OpenStreetMap|\b(?:NU-\d+|exact-unit-\d+|building-common|marketing-render|priceBRL|Repasse40%|PIN)\b/giu;
  function protectedTokens(text) { return [...text.matchAll(PROTECT)]; }
  function preservesSources(source, target) { return protectedTokens(source).every(token => target.includes(token[0])); }
  function renderTranslation(key, row, index) {
    const result = row[index];
    // Mantém cabeçalhos em caixa alta sem alterar nomes dentro de frases longas.
    if (key.length <= 80 && /\p{L}/u.test(key) && key === key.toUpperCase() && key !== key.toLowerCase()) {
      const upper = result.toUpperCase();
      if (preservesSources(key, upper)) return upper;
    }
    return result;
  }
  const normalizeLocale = value => {
    if (LOCALES.includes(value)) return value;
    return LOCALES.find(code => code.slice(0, 2) === value) || null;
  };
  const BROKER_PAGE = /^\/(?:crm(?:\/|$)|r\/gand(?:in|im)(?:\/|$))/.test(location.pathname);
  const STORE_KEYS = BROKER_PAGE
    ? ["ayppa-broker-language", "ayppa.portal.language", "ayppa-app-language", "ayppa-portal-locale", "ayppa-gandin-locale"]
    : ["ayppa.portal.language", "ayppa-app-language", "ayppa-broker-language", "ayppa-portal-locale", "ayppa-gandin-locale"];
  let locale = "pt-BR";
  try {
    for (const key of STORE_KEYS) {
      const saved = normalizeLocale(localStorage.getItem(key));
      if (saved) { locale = saved; break; }
    }
  } catch (_) {}
  function persistLocale() {
    try {
      localStorage.setItem("ayppa-portal-locale", locale);
      localStorage.setItem("ayppa-gandin-locale", locale);
      localStorage.setItem("ayppa.portal.language", locale);
      localStorage.setItem("ayppa-app-language", locale.slice(0, 2));
      localStorage.setItem("ayppa-broker-language", locale);
    } catch (_) {}
  }
  const MEMO = new Map(LOCALES.map(code => [code, new Map()]));
  function translateValue(value, targetLocale = locale) {
    if (typeof value !== 'string' || !value.trim()) return value;
    const code = normalizeLocale(targetLocale);
    if (!code) return value;
    const cache = MEMO.get(code);
    if (cache.has(value)) return cache.get(value);
    const result = translateFresh(value, code);
    if (cache.size >= 1024) cache.delete(cache.keys().next().value);
    cache.set(value, result);
    return result;
  }
  function translateFresh(value, targetLocale) {
    if (typeof value !== 'string' || !value.trim()) return value;
    const index = LOCALES.indexOf(targetLocale);
    const text = value.trim();
    // O modelo nativo concatena UNIDADE e o identificador sem espaço.
    // Traduz somente os rótulos, preservando o identificador integral.
    const model = /^MODELO • UNIDADE([A-Za-z0-9-]+)$/.exec(text);
    if (model) {
      const label = DICT.get("Modelo")[index].toUpperCase();
      const unit = DICT.get("Unidade")[index].toUpperCase();
      return value.replace(text, label + " • " + unit + model[1]);
    }
    const exact = lookup(text);
    if (exact) {
      const result = renderTranslation(text, exact, index);
      if (preservesSources(text, result)) return value.replace(text, result);
    }
    const spans = protectedTokens(value);
    // Uma única passagem. Um match parcial dentro de URL/arquivo/nome legal é recusado.
    return value.replace(MATCHER, (match, boundary, key, offset) => {
      const row = lookup(key);
      if (!row) return match;
      const result = renderTranslation(key, row, index);
      const from = offset + boundary.length, to = from + key.length;
      const overlap = spans.filter(token => token.index < to && token.index + token[0].length > from);
      if (overlap.some(token => !result.includes(token[0]))) return match;
      return boundary + result;
    });
  }
  const originals = new WeakMap();
  const attributes = new WeakMap();
  // O Card do cliente tem locale, lang, dir e relógio próprios no React.
  const CLIENT_CONTENT = ".curadoria-page[data-ayppa-card-mother='true']";
  const EXCLUDE = ".language-panel,.ayppa-clock-menu,[data-ayppa-no-translate],[contenteditable='true']," + CLIENT_CONTENT;
  function isClientLanguageControl(element) {
    if (!element?.closest) return false;
    if (element.closest(CLIENT_CONTENT)) return true;
    // O painel nativo é um portal no body. Sua identidade é o aria-controls
    // do relógio da própria prévia; não assumir que todo menu aberto é dela.
    const panel = element.closest(".language-panel,.ayppa-clock-menu");
    if (!panel?.id) return false;
    return [...document.querySelectorAll(CLIENT_CONTENT + " [aria-controls]")]
      .some(trigger => trigger.getAttribute("aria-controls") === panel.id);
  }
  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  let applying = false;
  let frame = null;
  let started = false;
  let observer = null;
  let titleSource = document.title;
  let titleApplied = titleSource;
  const OBSERVE = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: [...ATTRS, "lang"] };
  function observe() { if (observer && document.body) observer.observe(document.body, OBSERVE); }
  function applyClientPreviews() {
    const clientExclude = ".language-panel,.ayppa-clock-menu,[data-ayppa-no-translate],[contenteditable='true']";
    for (const root of document.querySelectorAll(CLIENT_CONTENT)) {
      const code = normalizeLocale(root.getAttribute("lang"));
      if (!code) continue;
      // O React é o único controlador do locale, lang e dir desta prévia.
      // Reaproveita o dicionário sem mudar locale global nem preferências.
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(parent.tagName) || parent.closest(clientExclude) || parent.closest(CLIENT_CONTENT) !== root) return NodeFilter.FILTER_REJECT;
          return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      for (const node of nodes) {
        let record = originals.get(node);
        if (!record || (node.nodeValue !== record.applied && node.nodeValue !== record.source)) {
          record = { source: node.nodeValue, applied: node.nodeValue };
          originals.set(node, record);
        }
        const next = translateValue(record.source, code);
        if (node.nodeValue !== next) node.nodeValue = next;
        record.applied = next;
      }
      for (const element of root.querySelectorAll("[placeholder],[aria-label],[title],[alt]")) {
        if (element.closest(clientExclude) || element.closest(CLIENT_CONTENT) !== root) continue;
        let records = attributes.get(element);
        if (!records) { records = new Map(); attributes.set(element, records); }
        for (const name of ATTRS) {
          const current = element.getAttribute(name);
          if (current === null) continue;
          let record = records.get(name);
          if (!record || (current !== record.applied && current !== record.source)) {
            record = { source: current, applied: current };
            records.set(name, record);
          }
          const next = translateValue(record.source, code);
          if (current !== next) element.setAttribute(name, next);
          record.applied = next;
        }
      }
    }
  }
  function apply() {
    frame = null;
    if (applying || !document.body) return;
    applying = true;
    observer?.disconnect();
    try {
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const parent = node.parentElement;
          if (!parent || /^(SCRIPT|STYLE|TEXTAREA|CODE|PRE)$/.test(parent.tagName) || parent.closest(EXCLUDE)) return NodeFilter.FILTER_REJECT;
          return node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
        }
      });
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      for (const node of nodes) {
        let record = originals.get(node);
        if (!record || (node.nodeValue !== record.applied && node.nodeValue !== record.source)) {
          record = { source: node.nodeValue, applied: node.nodeValue };
          originals.set(node, record);
        }
        const next = translateValue(record.source);
        if (node.nodeValue !== next) node.nodeValue = next;
        record.applied = next;
      }
      for (const element of document.querySelectorAll("[placeholder],[aria-label],[title],[alt]")) {
        if (element.closest(EXCLUDE)) continue;
        let records = attributes.get(element);
        if (!records) { records = new Map(); attributes.set(element, records); }
        for (const name of ATTRS) {
          const current = element.getAttribute(name);
          if (current === null) continue;
          let record = records.get(name);
          if (!record || (current !== record.applied && current !== record.source)) {
            record = { source: current, applied: current };
            records.set(name, record);
          }
          const next = translateValue(record.source);
          if (current !== next) element.setAttribute(name, next);
          record.applied = next;
        }
      }
      applyClientPreviews();
      if (document.title !== titleApplied && document.title !== titleSource) titleSource = document.title;
      titleApplied = translateValue(titleSource);
      if (document.title !== titleApplied) document.title = titleApplied;
      if (document.documentElement.lang !== locale) document.documentElement.lang = locale;
      const direction = locale === "ar-AE" ? "rtl" : "ltr";
      if (document.documentElement.dir !== direction) document.documentElement.dir = direction;
      // O seletor e suas marcas pertencem ao React: esta camada não recria nós.
      window.__ayppaPortalI18nPagina = "v5-consolidada";
    } finally {
      applying = false;
      observe();
    }
  }
  function schedule() { if (frame === null) frame = requestAnimationFrame(apply); }
  function setLocale(value, persist = true) {
    const code = normalizeLocale(value);
    if (!code) return false;
    locale = code;
    if (persist) persistLocale();
    schedule();
    return true;
  }
  document.addEventListener("click", event => {
    const option = event.target.closest?.(".language-option,button[lang],[role=option][lang],[role=menuitemradio][lang]");
    if (!option || isClientLanguageControl(option)) return;
    // Não impede o clique: o onSelect nativo atualiza estado, teclado e fecha o menu.
    setLocale(option.getAttribute("lang"));
  }, true);
  addEventListener("ayppa-app-language", event => setLocale(event.detail));
  addEventListener("ayppa-broker-language", event => setLocale(event.detail));
  addEventListener("storage", event => {
    if (STORE_KEYS.includes(event.key)) setLocale(event.newValue, true);
  });
  for (const event of ["popstate", "pageshow", "ayppa:route-change", "ayppa:hive-route-change"]) addEventListener(event, schedule);
  function start() {
    if (started || !document.body) return;
    started = true;
    // Alinha os códigos curto/completo antes de uma nova tela nativa montar.
    persistLocale();
    observer = new MutationObserver(schedule);
    apply();
  }
  window.__AYPPA_PORTAL_I18N_V3__ = Object.freeze({
    version: "PORTAL-TRADUCAO-CONSOLIDADA-v5",
    getLocale: () => locale,
    isClientLanguageControl,
    setLocale,
    translateValue,
    apply,
    dictionarySize: DICT.size,
    // Esta métrica é tamanho de dicionário, não cobertura total do Portal.
    ambiguousCount: AMBIGUOUS.size
  });
  if (document.body) start();
  else addEventListener("DOMContentLoaded", start, { once: true });
})();
