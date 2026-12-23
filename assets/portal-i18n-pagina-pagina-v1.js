// PORTAL-TRADUCAO-v2: uma camada complementar; dados e React preservados.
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
  for (const row of EXTRA_ROWS) DICT.set(row[0], row);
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
  const KEYS = [...new Set([...DICT.keys(), ...REVERSE.keys()])]
    .filter(text => text.length >= 3).sort((a, b) => b.length - a.length);
  const escapeRegex = text => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const MATCHER = new RegExp("(^|[^\\p{L}\\p{N}_])(" + KEYS.map(escapeRegex).join("|") + ")(?=$|[^\\p{L}\\p{N}_])", "gu");
  const lookup = text => DICT.get(text) || REVERSE.get(text);
  const normalizeLocale = value => {
    if (LOCALES.includes(value)) return value;
    return LOCALES.find(code => code.slice(0, 2) === value) || null;
  };
  const STORE_KEYS = ["ayppa-portal-locale", "ayppa.portal.language", "ayppa-app-language", "ayppa-gandin-locale"];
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
    } catch (_) {}
  }
  function translateValue(value) {
    if (typeof value !== "string" || !value.trim()) return value;
    const index = LOCALES.indexOf(locale);
    const text = value.trim();
    const exact = lookup(text);
    if (exact) return value.replace(text, exact[index]);
    // Uma única passagem sobre a origem; nunca retraduz o que acabou de escrever.
    return value.replace(MATCHER, (match, boundary, key) => boundary + lookup(key)[index]);
  }
  const originals = new WeakMap();
  const attributes = new WeakMap();
  const EXCLUDE = ".language-panel,.ayppa-clock-menu,[data-ayppa-no-translate],[contenteditable='true']";
  const ATTRS = ["placeholder", "aria-label", "title", "alt"];
  let applying = false;
  let frame = null;
  let started = false;
  let observer = null;
  let titleSource = document.title;
  let titleApplied = titleSource;
  const OBSERVE = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ATTRS };
  function observe() { if (observer && document.body) observer.observe(document.body, OBSERVE); }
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
      if (document.title !== titleApplied && document.title !== titleSource) titleSource = document.title;
      titleApplied = translateValue(titleSource);
      if (document.title !== titleApplied) document.title = titleApplied;
      if (document.documentElement.lang !== locale) document.documentElement.lang = locale;
      const direction = locale === "ar-AE" ? "rtl" : "ltr";
      if (document.documentElement.dir !== direction) document.documentElement.dir = direction;
      // O seletor e suas marcas pertencem ao React: esta camada não recria nós.
      window.__ayppaPortalI18nPagina = "v3-unificado";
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
    if (!option) return;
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
    version: "PORTAL-TRADUCAO-v2",
    getLocale: () => locale,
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
