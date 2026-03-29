import { CategoryItem, Domain } from "./types";

export const DOMAINS: Domain[] = [
  { 
    id: "tech", 
    label: "Outils Tech", 
    icon: "Zap", 
    description: "Les géants de la technologie et leurs services numériques." 
  },
  { 
    id: "countries", 
    label: "Pays Influents", 
    icon: "Globe", 
    description: "Accès direct aux portails gouvernementaux des nations majeures." 
  },
  { 
    id: "sports", 
    label: "Clubs de Sport", 
    icon: "Trophy", 
    description: "Les plus grands clubs et organisations sportives mondiales." 
  },
  { 
    id: "people", 
    label: "Hommes Influents", 
    icon: "Users", 
    description: "Les figures les plus marquantes : richesse, sagesse et popularité." 
  }
];

export const TECH_DATA: CategoryItem[] = [
  {
    id: "google",
    name: "Google",
    logo: "https://www.google.com/favicon.ico",
    color: "#4285F4",
    country: "USA",
    history: "Fondée en 1998 par Larry Page et Sergey Brin dans un garage, Google est devenue le leader mondial de la recherche et de la publicité en ligne, avant de se diversifier dans le cloud, l'IA et le matériel.",
    apps: [
      { id: "g-search", name: "Google Search", url: "https://www.google.com", description: "Moteur de recherche", category: "Search", icon: "https://www.google.com/favicon.ico" },
      { id: "g-gmail", name: "Gmail", url: "https://mail.google.com", description: "Service de messagerie", category: "Communication", icon: "https://mail.google.com/favicon.ico" },
      { id: "g-maps", name: "Google Maps", url: "https://maps.google.com", description: "Cartographie et navigation", category: "Navigation", icon: "https://maps.google.com/favicon.ico" },
      { id: "g-youtube", name: "YouTube", url: "https://www.youtube.com", description: "Plateforme vidéo", category: "Entertainment", icon: "https://www.youtube.com/favicon.ico" },
      { id: "g-drive", name: "Google Drive", url: "https://drive.google.com", description: "Stockage cloud", category: "Productivity", icon: "https://ssl.gstatic.com/docs/doclist/images/drive_2020q4_32dp.png" },
      { id: "g-photos", name: "Google Photos", url: "https://photos.google.com", description: "Gestion de photos", category: "Productivity", icon: "https://photos.google.com/favicon.ico" },
      { id: "g-calendar", name: "Google Calendar", url: "https://calendar.google.com", description: "Agenda en ligne", category: "Productivity", icon: "https://calendar.google.com/favicon.ico" },
      { id: "g-meet", name: "Google Meet", url: "https://meet.google.com", description: "Visioconférence", category: "Communication", icon: "https://meet.google.com/favicon.ico" },
      { id: "g-translate", name: "Google Translate", url: "https://translate.google.com", description: "Traduction en ligne", category: "Utilities", icon: "https://translate.google.com/favicon.ico" },
      { id: "g-cloud", name: "Google Cloud", url: "https://console.cloud.google.com", description: "Services cloud computing", category: "Developer", icon: "https://cloud.google.com/favicon.ico" },
      { id: "g-keep", name: "Google Keep", url: "https://keep.google.com", description: "Prise de notes", category: "Productivity", icon: "https://www.gstatic.com/images/branding/product/1x/keep_2020q4_48dp.png" },
      { id: "g-docs", name: "Google Docs", url: "https://docs.google.com", description: "Traitement de texte", category: "Productivity", icon: "https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico" },
    ]
  },
  {
    id: "microsoft",
    name: "Microsoft",
    logo: "https://www.microsoft.com/favicon.ico",
    color: "#00A4EF",
    country: "USA",
    history: "Créée en 1975 par Bill Gates et Paul Allen, Microsoft a dominé l'ère du PC avec Windows et Office. Aujourd'hui, elle est un acteur majeur du cloud (Azure) et de l'IA.",
    apps: [
      { id: "m-outlook", name: "Outlook", url: "https://outlook.live.com", description: "Messagerie et calendrier", category: "Communication", icon: "https://outlook.live.com/favicon.ico" },
      { id: "m-office", name: "Office 365", url: "https://www.office.com", description: "Suite bureautique", category: "Productivity", icon: "https://www.office.com/favicon.ico" },
      { id: "m-onedrive", name: "OneDrive", url: "https://onedrive.live.com", description: "Stockage cloud", category: "Productivity", icon: "https://onedrive.live.com/favicon.ico" },
      { id: "m-teams", name: "Microsoft Teams", url: "https://teams.microsoft.com", description: "Collaboration d'équipe", category: "Communication", icon: "https://teams.microsoft.com/favicon.ico" },
      { id: "m-azure", name: "Azure", url: "https://portal.azure.com", description: "Cloud computing", category: "Developer", icon: "https://portal.azure.com/favicon.ico" },
      { id: "m-bing", name: "Bing", url: "https://www.bing.com", description: "Moteur de recherche", category: "Search", icon: "https://www.bing.com/favicon.ico" },
      { id: "m-github", name: "GitHub", url: "https://github.com", description: "Hébergement de code", category: "Developer", icon: "https://github.com/favicon.ico" },
      { id: "m-linkedin", name: "LinkedIn", url: "https://www.linkedin.com", description: "Réseau professionnel", category: "Social", icon: "https://www.linkedin.com/favicon.ico" },
    ]
  },
  {
    id: "tencent",
    name: "Tencent",
    logo: "https://www.tencent.com/favicon.ico",
    color: "#0052D9",
    country: "Chine",
    history: "Fondée en 1998, Tencent est devenue le plus grand éditeur de jeux vidéo au monde et possède WeChat, l'application indispensable en Chine pour tout faire.",
    apps: [
      { id: "tn-wechat", name: "WeChat", url: "https://www.wechat.com", description: "Super-app de messagerie et services", category: "Social", icon: "https://www.wechat.com/favicon.ico" },
      { id: "tn-qq", name: "QQ", url: "https://www.qq.com", description: "Service de messagerie instantanée", category: "Communication", icon: "https://www.qq.com/favicon.ico" },
      { id: "tn-games", name: "Tencent Games", url: "https://www.tencentgames.com", description: "Leader mondial du jeu vidéo", category: "Entertainment", icon: "https://www.tencentgames.com/favicon.ico" },
    ]
  },
  {
    id: "alibaba",
    name: "Alibaba",
    logo: "https://www.alibaba.com/favicon.ico",
    color: "#FF6600",
    country: "Chine",
    history: "Lancée en 1999 par Jack Ma, Alibaba a révolutionné le commerce électronique en Chine et s'est étendue aux services financiers et au cloud.",
    apps: [
      { id: "ali-shop", name: "Alibaba.com", url: "https://www.alibaba.com", description: "B2B E-commerce", category: "Shopping", icon: "https://www.alibaba.com/favicon.ico" },
      { id: "ali-express", name: "AliExpress", url: "https://www.aliexpress.com", description: "B2C E-commerce international", category: "Shopping", icon: "https://www.aliexpress.com/favicon.ico" },
      { id: "ali-pay", name: "Alipay", url: "https://www.alipay.com", description: "Plateforme de paiement", category: "Finance", icon: "https://www.alipay.com/favicon.ico" },
      { id: "ali-cloud", name: "Alibaba Cloud", url: "https://www.alibabacloud.com", description: "Services cloud", category: "Developer", icon: "https://www.alibabacloud.com/favicon.ico" },
    ]
  },
  {
    id: "samsung",
    name: "Samsung",
    logo: "https://www.samsung.com/favicon.ico",
    color: "#1428A0",
    country: "Corée du Sud",
    history: "D'abord une petite société de négoce en 1938, Samsung est devenue un conglomérat mondial leader dans l'électronique grand public et les semi-conducteurs.",
    apps: [
      { id: "sam-shop", name: "Samsung Shop", url: "https://www.samsung.com/shop", description: "Boutique officielle", category: "Shopping", icon: "https://www.samsung.com/favicon.ico" },
      { id: "sam-pay", name: "Samsung Pay", url: "https://www.samsung.com/samsung-pay/", description: "Paiement mobile", category: "Finance", icon: "https://www.samsung.com/favicon.ico" },
      { id: "sam-health", name: "Samsung Health", url: "https://www.samsung.com/samsung-health/", description: "Santé et fitness", category: "Health", icon: "https://www.samsung.com/favicon.ico" },
    ]
  },
  {
    id: "spotify",
    name: "Spotify",
    logo: "https://www.spotify.com/favicon.ico",
    color: "#1DB954",
    country: "Suède",
    history: "Lancée en 2008 en réponse au piratage musical, Spotify a transformé l'industrie de la musique avec son modèle de streaming par abonnement.",
    apps: [
      { id: "spo-web", name: "Spotify Web Player", url: "https://open.spotify.com", description: "Streaming musical", category: "Entertainment", icon: "https://www.spotify.com/favicon.ico" },
      { id: "spo-artists", name: "Spotify for Artists", url: "https://artists.spotify.com", description: "Outils pour créateurs", category: "Creativity", icon: "https://artists.spotify.com/favicon.ico" },
    ]
  },
  {
    id: "sap",
    name: "SAP",
    logo: "https://www.sap.com/favicon.ico",
    color: "#008FD3",
    country: "Allemagne",
    history: "Fondée en 1972 par d'anciens employés d'IBM, SAP est le leader mondial des logiciels de gestion d'entreprise (ERP).",
    apps: [
      { id: "sap-erp", name: "SAP ERP", url: "https://www.sap.com/products/erp.html", description: "Gestion d'entreprise", category: "Productivity", icon: "https://www.sap.com/favicon.ico" },
      { id: "sap-cloud", name: "SAP Cloud Platform", url: "https://www.sap.com/products/technology-platform.html", description: "Plateforme cloud", category: "Developer", icon: "https://www.sap.com/favicon.ico" },
    ]
  },
  {
    id: "bytedance",
    name: "ByteDance",
    logo: "https://www.tiktok.com/favicon.ico",
    color: "#000000",
    country: "Chine",
    history: "Fondée en 2012, ByteDance a connu un succès fulgurant avec TikTok, utilisant des algorithmes d'IA puissants pour personnaliser le contenu.",
    apps: [
      { id: "bd-tiktok", name: "TikTok", url: "https://www.tiktok.com", description: "Vidéos courtes", category: "Social", icon: "https://www.tiktok.com/favicon.ico" },
      { id: "bd-douyin", name: "Douyin", url: "https://www.douyin.com", description: "Version chinoise de TikTok", category: "Social", icon: "https://www.douyin.com/favicon.ico" },
    ]
  },
  {
    id: "sony",
    name: "Sony",
    logo: "https://www.sony.com/favicon.ico",
    color: "#000000",
    country: "Japon",
    history: "Née des ruines de la Seconde Guerre mondiale, Sony a révolutionné l'audio avec le Walkman avant de devenir un géant du jeu vidéo et du divertissement.",
    apps: [
      { id: "sn-ps", name: "PlayStation", url: "https://www.playstation.com", description: "Jeux vidéo et services", category: "Entertainment", icon: "https://www.playstation.com/favicon.ico" },
      { id: "sn-music", name: "Sony Music", url: "https://www.sonymusic.com", description: "Production musicale", category: "Entertainment", icon: "https://www.sonymusic.com/favicon.ico" },
    ]
  },
  {
    id: "tcs",
    name: "TCS",
    logo: "https://www.tcs.com/favicon.ico",
    color: "#1B365D",
    country: "Inde",
    history: "Tata Consultancy Services, fondée en 1968, est l'un des plus grands fournisseurs mondiaux de services informatiques et de conseil.",
    apps: [
      { id: "tcs-services", name: "TCS Services", url: "https://www.tcs.com", description: "Services IT mondiaux", category: "Developer", icon: "https://www.tcs.com/favicon.ico" },
    ]
  },
  {
    id: "yandex",
    name: "Yandex",
    logo: "https://yandex.ru/favicon.ico",
    color: "#FF0000",
    country: "Russie",
    history: "Souvent appelée le 'Google russe', Yandex domine le marché de la recherche en Russie et propose une large gamme de services numériques.",
    apps: [
      { id: "yx-search", name: "Yandex Search", url: "https://yandex.ru", description: "Moteur de recherche", category: "Search", icon: "https://yandex.ru/favicon.ico" },
      { id: "yx-mail", name: "Yandex Mail", url: "https://mail.yandex.ru", description: "Messagerie", category: "Communication", icon: "https://mail.yandex.ru/favicon.ico" },
      { id: "yx-maps", name: "Yandex Maps", url: "https://yandex.ru/maps", description: "Navigation", category: "Navigation", icon: "https://yandex.ru/maps/favicon.ico" },
    ]
  },
  {
    id: "mercadolibre",
    name: "Mercado Libre",
    logo: "https://www.mercadolibre.com/favicon.ico",
    color: "#FFE600",
    country: "Argentine",
    history: "Fondée en 1999, Mercado Libre est la plus grande plateforme d'e-commerce et de paiements en Amérique Latine.",
    apps: [
      { id: "ml-shop", name: "Mercado Libre", url: "https://www.mercadolibre.com", description: "E-commerce leader en Amérique Latine", category: "Shopping", icon: "https://www.mercadolibre.com/favicon.ico" },
      { id: "ml-pay", name: "Mercado Pago", url: "https://www.mercadopago.com", description: "Services financiers", category: "Finance", icon: "https://www.mercadopago.com/favicon.ico" },
    ]
  },
  {
    id: "jumia",
    name: "Jumia",
    logo: "https://www.jumia.com.ng/favicon.ico",
    color: "#F68B1E",
    country: "Nigeria",
    history: "Lancée en 2012 au Nigeria, Jumia est devenue la première licorne technologique africaine, connectant les consommateurs et les vendeurs à travers le continent.",
    apps: [
      { id: "jm-shop", name: "Jumia Shopping", url: "https://www.jumia.com", description: "E-commerce leader en Afrique", category: "Shopping", icon: "https://www.jumia.com/favicon.ico" },
      { id: "jm-pay", name: "JumiaPay", url: "https://pay.jumia.com", description: "Paiement en ligne", category: "Finance", icon: "https://pay.jumia.com/favicon.ico" },
    ]
  },
  {
    id: "safaricom",
    name: "Safaricom",
    logo: "https://www.safaricom.co.ke/favicon.ico",
    color: "#49AA44",
    country: "Kenya",
    history: "Opérateur télécom leader au Kenya, Safaricom a révolutionné l'inclusion financière mondiale avec le lancement de M-Pesa en 2007.",
    apps: [
      { id: "sf-mpesa", name: "M-Pesa", url: "https://www.safaricom.co.ke/personal/m-pesa", description: "Paiement mobile révolutionnaire", category: "Finance", icon: "https://www.safaricom.co.ke/favicon.ico" },
    ]
  },
  {
    id: "rakuten",
    name: "Rakuten",
    logo: "https://www.rakuten.co.jp/favicon.ico",
    color: "#BF0000",
    country: "Japon",
    history: "Fondée en 1997, Rakuten est un géant japonais de l'e-commerce et des services en ligne, connu pour son programme de fidélité puissant.",
    apps: [
      { id: "rk-shop", name: "Rakuten Ichiba", url: "https://www.rakuten.co.jp", description: "E-commerce géant", category: "Shopping", icon: "https://www.rakuten.co.jp/favicon.ico" },
      { id: "rk-viber", name: "Viber", url: "https://www.viber.com", description: "Messagerie et appels", category: "Communication", icon: "https://www.viber.com/favicon.ico" },
      { id: "rk-tv", name: "Rakuten TV", url: "https://tv.rakuten.co.jp", description: "Streaming vidéo", category: "Entertainment", icon: "https://tv.rakuten.co.jp/favicon.ico" },
    ]
  },
  {
    id: "booking",
    name: "Booking.com",
    logo: "https://www.booking.com/favicon.ico",
    color: "#003580",
    country: "Pays-Bas",
    history: "Née d'une petite start-up néerlandaise en 1996, Booking.com est devenue la plateforme de réservation d'hébergement la plus populaire au monde.",
    apps: [
      { id: "bk-hotels", name: "Booking.com", url: "https://www.booking.com", description: "Réservation de voyages", category: "Navigation", icon: "https://www.booking.com/favicon.ico" },
    ]
  },
  {
    id: "reliance",
    name: "Reliance Jio",
    logo: "https://www.jio.com/favicon.ico",
    color: "#003876",
    country: "Inde",
    history: "Lancée en 2016 par le conglomérat Reliance, Jio a transformé le paysage numérique indien en rendant les données mobiles abordables pour des millions de personnes.",
    apps: [
      { id: "jio-web", name: "MyJio", url: "https://www.jio.com", description: "Services numériques et télécoms", category: "Utilities", icon: "https://www.jio.com/favicon.ico" },
      { id: "jio-cinema", name: "JioCinema", url: "https://www.jiocinema.com", description: "Streaming vidéo", category: "Entertainment", icon: "https://www.jiocinema.com/favicon.ico" },
    ]
  },
  {
    id: "meta",
    name: "Meta",
    logo: "https://www.facebook.com/favicon.ico",
    color: "#0668E1",
    country: "USA",
    history: "Fondée par Mark Zuckerberg en 2004 sous le nom de Facebook, l'entreprise a acquis Instagram et WhatsApp avant de se renommer Meta pour se concentrer sur le métavers.",
    apps: [
      { id: "meta-fb", name: "Facebook", url: "https://www.facebook.com", description: "Réseau social", category: "Social", icon: "https://www.facebook.com/favicon.ico" },
      { id: "meta-ig", name: "Instagram", url: "https://www.instagram.com", description: "Partage de photos/vidéos", category: "Social", icon: "https://www.instagram.com/favicon.ico" },
      { id: "meta-wa", name: "WhatsApp", url: "https://web.whatsapp.com", description: "Messagerie instantanée", category: "Communication", icon: "https://web.whatsapp.com/favicon.ico" },
      { id: "meta-msg", name: "Messenger", url: "https://www.messenger.com", description: "Messagerie Facebook", category: "Communication", icon: "https://www.messenger.com/favicon.ico" },
      { id: "meta-threads", name: "Threads", url: "https://www.threads.net", description: "Réseau social textuel", category: "Social", icon: "https://www.threads.net/favicon.ico" },
    ]
  },
  {
    id: "amazon",
    name: "Amazon",
    logo: "https://www.amazon.com/favicon.ico",
    color: "#FF9900",
    country: "USA",
    history: "D'abord une librairie en ligne lancée par Jeff Bezos en 1994, Amazon est devenue le plus grand détaillant en ligne et un leader du cloud avec AWS.",
    apps: [
      { id: "amz-shop", name: "Amazon Shopping", url: "https://www.amazon.com", description: "E-commerce", category: "Shopping", icon: "https://www.amazon.com/favicon.ico" },
      { id: "amz-aws", name: "AWS", url: "https://console.aws.amazon.com", description: "Services cloud", category: "Developer", icon: "https://aws.amazon.com/favicon.ico" },
      { id: "amz-prime", name: "Prime Video", url: "https://www.primevideo.com", description: "Streaming vidéo", category: "Entertainment", icon: "https://www.primevideo.com/favicon.ico" },
      { id: "amz-twitch", name: "Twitch", url: "https://www.twitch.tv", description: "Streaming live", category: "Entertainment", icon: "https://www.twitch.tv/favicon.ico" },
      { id: "amz-audible", name: "Audible", url: "https://www.audible.com", description: "Livres audio", category: "Entertainment", icon: "https://www.audible.com/favicon.ico" },
    ]
  },
  {
    id: "apple",
    name: "Apple",
    logo: "https://www.apple.com/favicon.ico",
    color: "#000000",
    country: "USA",
    history: "Fondée par Steve Jobs et Steve Wozniak en 1976, Apple a redéfini l'informatique personnelle, la musique (iPod) et la téléphonie mobile (iPhone).",
    apps: [
      { id: "apl-icloud", name: "iCloud", url: "https://www.icloud.com", description: "Services cloud Apple", category: "Productivity", icon: "https://www.icloud.com/favicon.ico" },
      { id: "apl-music", name: "Apple Music", url: "https://music.apple.com", description: "Streaming musical", category: "Entertainment", icon: "https://music.apple.com/favicon.ico" },
      { id: "apl-tv", name: "Apple TV+", url: "https://tv.apple.com", description: "Streaming vidéo", category: "Entertainment", icon: "https://tv.apple.com/favicon.ico" },
      { id: "apl-store", name: "App Store", url: "https://www.apple.com/app-store/", description: "Boutique d'applications", category: "Utilities", icon: "https://www.apple.com/favicon.ico" },
    ]
  },
  {
    id: "adobe",
    name: "Adobe",
    logo: "https://www.adobe.com/favicon.ico",
    color: "#FF0000",
    country: "USA",
    history: "Fondée en 1982, Adobe est le standard de l'industrie pour la création de contenu numérique avec des outils comme Photoshop et le format PDF.",
    apps: [
      { id: "adb-cc", name: "Creative Cloud", url: "https://creativecloud.adobe.com", description: "Suite créative", category: "Creativity", icon: "https://www.adobe.com/favicon.ico" },
      { id: "adb-ps", name: "Photoshop Web", url: "https://photoshop.adobe.com", description: "Édition d'images", category: "Creativity", icon: "https://www.adobe.com/favicon.ico" },
      { id: "adb-acrobat", name: "Acrobat", url: "https://acrobat.adobe.com", description: "Gestion de PDF", category: "Productivity", icon: "https://www.adobe.com/favicon.ico" },
    ]
  },
  {
    id: "openai",
    name: "OpenAI",
    logo: "https://openai.com/favicon.ico",
    color: "#74aa9c",
    country: "USA",
    history: "D'abord une organisation de recherche à but non lucratif en 2015, OpenAI a déclenché la révolution de l'IA générative avec le lancement de ChatGPT en 2022.",
    apps: [
      { id: "oa-chatgpt", name: "ChatGPT", url: "https://chatgpt.com", description: "IA conversationnelle", category: "AI", icon: "https://chatgpt.com/favicon.ico" },
    ]
  },
  {
    id: "anthropic",
    name: "Anthropic",
    logo: "https://www.anthropic.com/favicon.ico",
    color: "#D97757",
    country: "USA",
    history: "Fondée en 2021 par d'anciens cadres d'OpenAI, Anthropic se concentre sur la création d'IA sûres et interprétables avec sa famille de modèles Claude.",
    apps: [
      { id: "ant-claude", name: "Claude AI", url: "https://claude.ai", description: "IA conversationnelle avancée", category: "AI", icon: "https://claude.ai/favicon.ico" },
      { id: "ant-code", name: "Claude Code", url: "https://claude.ai/code", description: "Outils d'IA pour le développement", category: "Developer", icon: "https://claude.ai/favicon.ico" },
    ]
  },
  {
    id: "nvidia",
    name: "NVIDIA",
    logo: "https://www.nvidia.com/favicon.ico",
    color: "#76B900",
    country: "USA",
    history: "Fondée en 1993, NVIDIA a inventé le GPU et est devenue le moteur de la révolution de l'IA grâce à ses puces de calcul haute performance.",
    apps: [
      { id: "nv-web", name: "NVIDIA Official", url: "https://www.nvidia.com", description: "Site officiel et pilotes", category: "Utilities", icon: "https://www.nvidia.com/favicon.ico" },
      { id: "nv-gfn", name: "GeForce NOW", url: "https://www.nvidia.com/en-us/geforce-now/", description: "Cloud gaming", category: "Entertainment", icon: "https://www.nvidia.com/favicon.ico" },
      { id: "nv-broadcast", name: "NVIDIA Broadcast", url: "https://www.nvidia.com/en-us/geforce/broadcasting/broadcast-app/", description: "Outils de streaming IA", category: "Utilities", icon: "https://www.nvidia.com/favicon.ico" },
    ]
  },
  {
    id: "canva",
    name: "Canva",
    logo: "https://www.canva.com/favicon.ico",
    color: "#00C4CC",
    country: "Australie",
    history: "Lancée en 2013, Canva a démocratisé le design graphique en proposant une plateforme simple et intuitive accessible à tous.",
    apps: [
      { id: "can-web", name: "Canva", url: "https://www.canva.com", description: "Outil de design graphique en ligne", category: "Creativity", icon: "https://www.canva.com/favicon.ico" },
    ]
  },
  {
    id: "mistral",
    name: "Mistral AI",
    logo: "https://mistral.ai/favicon.ico",
    color: "#000000",
    country: "France",
    history: "Fondée en 2023 par des chercheurs de Meta et Google DeepMind, Mistral AI est le champion européen de l'intelligence artificielle open-source.",
    apps: [
      { id: "mis-web", name: "Mistral AI", url: "https://mistral.ai", description: "IA générative européenne", category: "AI", icon: "https://mistral.ai/favicon.ico" },
      { id: "mis-chat", name: "Le Chat", url: "https://chat.mistral.ai", description: "Assistant IA conversationnel", category: "AI", icon: "https://chat.mistral.ai/favicon.ico" },
    ]
  },
  {
    id: "tsmc",
    name: "TSMC",
    logo: "https://www.tsmc.com/favicon.ico",
    color: "#000000",
    country: "Taïwan",
    history: "Fondée en 1987, TSMC est la plus grande fonderie de semi-conducteurs au monde, produisant les puces les plus avancées pour Apple, NVIDIA et bien d'autres.",
    apps: [
      { id: "tsmc-web", name: "TSMC Official", url: "https://www.tsmc.com", description: "Leader mondial des semi-conducteurs", category: "Hardware", icon: "https://www.tsmc.com/favicon.ico" },
    ]
  },
  {
    id: "asml",
    name: "ASML",
    logo: "https://www.asml.com/favicon.ico",
    color: "#002244",
    country: "Pays-Bas",
    history: "ASML est le seul fabricant au monde de machines de lithographie EUV, indispensables à la fabrication des puces les plus performantes du marché.",
    apps: [
      { id: "asml-web", name: "ASML Official", url: "https://www.asml.com", description: "Lithographie pour semi-conducteurs", category: "Hardware", icon: "https://www.asml.com/favicon.ico" },
    ]
  }
];

export const COUNTRIES_DATA: CategoryItem[] = [
  {
    id: "usa",
    name: "États-Unis",
    logo: "https://www.whitehouse.gov/wp-content/uploads/2021/01/favicon.ico",
    color: "#002868",
    country: "Amérique du Nord",
    history: "Première puissance mondiale, les États-Unis disposent d'un écosystème numérique gouvernemental très avancé pour servir leurs citoyens et le monde.",
    apps: [
      { id: "us-whitehouse", name: "White House", url: "https://www.whitehouse.gov", description: "Site officiel de la Maison Blanche", category: "Government", icon: "https://www.whitehouse.gov/favicon.ico" },
      { id: "us-gov", name: "USA.gov", url: "https://www.usa.gov", description: "Portail officiel du gouvernement", category: "Government", icon: "https://www.usa.gov/favicon.ico" },
      { id: "us-state", name: "State Department", url: "https://www.state.gov", description: "Affaires étrangères", category: "Diplomacy", icon: "https://www.state.gov/favicon.ico" },
      { id: "us-nasa", name: "NASA", url: "https://www.nasa.gov", description: "Agence spatiale", category: "Science", icon: "https://www.nasa.gov/favicon.ico" },
    ]
  },
  {
    id: "france",
    name: "France",
    logo: "https://www.gouvernement.fr/favicon.ico",
    color: "#002395",
    country: "Europe",
    history: "La France a entrepris une transformation numérique massive de ses services publics, centralisant l'accès aux droits et démarches administratives.",
    apps: [
      { id: "fr-gov", name: "Gouvernement.fr", url: "https://www.gouvernement.fr", description: "Portail du Gouvernement", category: "Government", icon: "https://www.gouvernement.fr/favicon.ico" },
      { id: "fr-sp", name: "Service-Public.fr", url: "https://www.service-public.fr", description: "Le site officiel de l'administration", category: "Services", icon: "https://www.service-public.fr/favicon.ico" },
      { id: "fr-elysee", name: "Élysée", url: "https://www.elysee.fr", description: "Présidence de la République", category: "Government", icon: "https://www.elysee.fr/favicon.ico" },
      { id: "fr-francefr", name: "France.fr", url: "https://www.france.fr", description: "Tourisme et culture", category: "Tourism", icon: "https://www.france.fr/favicon.ico" },
    ]
  },
  {
    id: "china",
    name: "Chine",
    logo: "http://www.gov.cn/favicon.ico",
    color: "#EE1C25",
    country: "Asie",
    history: "Deuxième puissance économique mondiale, la Chine utilise le numérique comme un pilier central de sa gouvernance et de son développement technologique.",
    apps: [
      { id: "cn-gov", name: "Gov.cn", url: "http://www.gov.cn", description: "Portail du Conseil d'État", category: "Government", icon: "http://www.gov.cn/favicon.ico" },
      { id: "cn-mfa", name: "MFA China", url: "https://www.mfa.gov.cn", description: "Ministère des Affaires Étrangères", category: "Diplomacy", icon: "https://www.mfa.gov.cn/favicon.ico" },
    ]
  },
  {
    id: "uk",
    name: "Royaume-Uni",
    logo: "https://www.gov.uk/favicon.ico",
    color: "#00247D",
    country: "Europe",
    history: "Le Royaume-Uni est pionnier dans le concept de 'Government as a Platform' avec son portail GOV.UK, référence mondiale en UX publique.",
    apps: [
      { id: "uk-gov", name: "GOV.UK", url: "https://www.gov.uk", description: "Services et informations publics", category: "Government", icon: "https://www.gov.uk/favicon.ico" },
      { id: "uk-parliament", name: "UK Parliament", url: "https://www.parliament.uk", description: "Site officiel du Parlement", category: "Government", icon: "https://www.parliament.uk/favicon.ico" },
      { id: "uk-nhs", name: "NHS", url: "https://www.nhs.uk", description: "Service National de Santé", category: "Health", icon: "https://www.nhs.uk/favicon.ico" },
    ]
  },
  {
    id: "russia",
    name: "Russie",
    logo: "http://gov.ru/favicon.ico",
    color: "#D52B1E",
    country: "Europe/Asie",
    history: "Plus grand pays du monde par sa superficie, la Russie est une superpuissance énergétique, premier exportateur mondial de gaz naturel et acteur majeur des ressources minérales.",
    apps: [
      { id: "ru-gov", name: "Gov.ru", url: "http://gov.ru", description: "Portail officiel du gouvernement", category: "Government", icon: "http://gov.ru/favicon.ico" },
      { id: "ru-kremlin", name: "Kremlin", url: "http://kremlin.ru", description: "Présidence de la Fédération de Russie", category: "Government", icon: "http://kremlin.ru/favicon.ico" },
    ]
  },
  {
    id: "saudi-arabia",
    name: "Arabie Saoudite",
    logo: "https://www.gov.sa/favicon.ico",
    color: "#006C35",
    country: "Moyen-Orient",
    history: "Premier exportateur mondial de pétrole, le Royaume d'Arabie Saoudite est le pilier de l'économie énergétique mondiale et investit massivement dans sa transformation numérique (Vision 2030).",
    apps: [
      { id: "sa-gov", name: "GOV.SA", url: "https://www.gov.sa", description: "Portail national unifié", category: "Government", icon: "https://www.gov.sa/favicon.ico" },
      { id: "sa-mfa", name: "MFA Saudi", url: "https://www.mofa.gov.sa", description: "Ministère des Affaires Étrangères", category: "Diplomacy", icon: "https://www.mofa.gov.sa/favicon.ico" },
    ]
  },
  {
    id: "brazil",
    name: "Brésil",
    logo: "https://www.gov.br/favicon.ico",
    color: "#009739",
    country: "Amérique du Sud",
    history: "Géant agricole et minier, le Brésil est le premier producteur mondial de café et de canne à sucre, et l'un des plus grands exportateurs de minerai de fer.",
    apps: [
      { id: "br-gov", name: "Gov.br", url: "https://www.gov.br", description: "Portail du gouvernement brésilien", category: "Government", icon: "https://www.gov.br/favicon.ico" },
      { id: "br-presidency", name: "Planalto", url: "https://www.gov.br/planalto", description: "Présidence de la République", category: "Government", icon: "https://www.gov.br/favicon.ico" },
    ]
  },
  {
    id: "australia",
    name: "Australie",
    logo: "https://www.australia.gov.au/favicon.ico",
    color: "#00008B",
    country: "Océanie",
    history: "L'Australie est une puissance minière de premier plan, premier producteur mondial de lithium et de minerai de fer, essentielle à la transition énergétique mondiale.",
    apps: [
      { id: "au-gov", name: "Australia.gov.au", url: "https://www.australia.gov.au", description: "Portail du gouvernement australien", category: "Government", icon: "https://www.australia.gov.au/favicon.ico" },
      { id: "au-pm", name: "PM.gov.au", url: "https://www.pm.gov.au", description: "Premier Ministre d'Australie", category: "Government", icon: "https://www.australia.gov.au/favicon.ico" },
    ]
  },
  {
    id: "drc",
    name: "RD Congo",
    logo: "https://www.presidence.cd/favicon.ico",
    color: "#007FFF",
    country: "Afrique",
    history: "La République Démocratique du Congo possède les plus grandes réserves mondiales de cobalt, métal critique indispensable à la fabrication des batteries de voitures électriques et des smartphones.",
    apps: [
      { id: "cd-pres", name: "Présidence RDC", url: "https://www.presidence.cd", description: "Site officiel de la Présidence", category: "Government", icon: "https://www.presidence.cd/favicon.ico" },
      { id: "cd-prim", name: "Primature RDC", url: "https://www.primature.cd", description: "Portail du Premier Ministre", category: "Government", icon: "https://www.presidence.cd/favicon.ico" },
    ]
  },
  {
    id: "germany",
    name: "Allemagne",
    logo: "https://www.bundesregierung.de/favicon.ico",
    color: "#000000",
    country: "Europe",
    history: "Première économie d'Europe, l'Allemagne est une puissance industrielle mondiale, leader dans l'automobile et les machines-outils de haute précision.",
    apps: [
      { id: "de-gov", name: "Bundesregierung", url: "https://www.bundesregierung.de", description: "Gouvernement fédéral", category: "Government", icon: "https://www.bundesregierung.de/favicon.ico" },
      { id: "de-bundestag", name: "Bundestag", url: "https://www.bundestag.de", description: "Parlement allemand", category: "Government", icon: "https://www.bundestag.de/favicon.ico" },
    ]
  },
  {
    id: "india-gov",
    name: "Inde",
    logo: "https://www.india.gov.in/favicon.ico",
    color: "#FF9933",
    country: "Asie",
    history: "Pays le plus peuplé au monde, l'Inde est une puissance technologique et agricole majeure, premier producteur mondial de lait et de légumineuses, et leader des services IT.",
    apps: [
      { id: "in-gov", name: "India.gov.in", url: "https://www.india.gov.in", description: "Portail national de l'Inde", category: "Government", icon: "https://www.india.gov.in/favicon.ico" },
      { id: "in-pmo", name: "PM India", url: "https://www.pmindia.gov.in", description: "Bureau du Premier Ministre", category: "Government", icon: "https://www.india.gov.in/favicon.ico" },
    ]
  },
  {
    id: "cote-divoire",
    name: "Côte d'Ivoire",
    logo: "https://www.gouv.ci/favicon.ico",
    color: "#FF8200",
    country: "Afrique",
    history: "La Côte d'Ivoire est le premier producteur mondial de cacao, fournissant plus de 40% de la production mondiale, et est l'une des économies les plus dynamiques d'Afrique de l'Ouest.",
    apps: [
      { id: "ci-gov", name: "Gouv.ci", url: "https://www.gouv.ci", description: "Portail officiel du gouvernement", category: "Government", icon: "https://www.gouv.ci/favicon.ico" },
      { id: "ci-pres", name: "Présidence", url: "http://www.presidence.ci", description: "Présidence de la République", category: "Government", icon: "https://www.gouv.ci/favicon.ico" },
    ]
  },
  {
    id: "japan",
    name: "Japon",
    logo: "https://www.japan.go.jp/favicon.ico",
    color: "#BC002D",
    country: "Asie",
    history: "Troisième économie mondiale, le Japon est un leader technologique et industriel, notamment dans l'automobile et la robotique de pointe.",
    apps: [
      { id: "jp-gov", name: "Japan.go.jp", url: "https://www.japan.go.jp", description: "Portail officiel du Japon", category: "Government", icon: "https://www.japan.go.jp/favicon.ico" },
      { id: "jp-kantei", name: "Kantei", url: "https://www.kantei.go.jp", description: "Bureau du Premier Ministre", category: "Government", icon: "https://www.japan.go.jp/favicon.ico" },
    ]
  },
  {
    id: "canada",
    name: "Canada",
    logo: "https://www.canada.ca/favicon.ico",
    color: "#FF0000",
    country: "Amérique du Nord",
    history: "Le Canada est une puissance énergétique et minérale majeure, possédant les troisièmes plus grandes réserves de pétrole au monde et étant un leader dans la production d'uranium et de potasse.",
    apps: [
      { id: "ca-gov", name: "Canada.ca", url: "https://www.canada.ca", description: "Services et informations publics", category: "Government", icon: "https://www.canada.ca/favicon.ico" },
    ]
  },
  {
    id: "south-africa",
    name: "Afrique du Sud",
    logo: "https://www.gov.za/favicon.ico",
    color: "#007A4D",
    country: "Afrique",
    history: "L'Afrique du Sud est le premier producteur mondial de platine et un acteur majeur de l'or et des diamants, représentant la puissance industrielle du continent africain.",
    apps: [
      { id: "za-gov", name: "Gov.za", url: "https://www.gov.za", description: "Portail du gouvernement sud-africain", category: "Government", icon: "https://www.gov.za/favicon.ico" },
    ]
  }
];

export const SPORTS_DATA: CategoryItem[] = [
  {
    id: "real-madrid",
    name: "Real Madrid CF",
    logo: "https://www.realmadrid.com/favicon.ico",
    color: "#FEBE10",
    country: "Espagne",
    history: "Élu meilleur club du XXe siècle, le Real Madrid est une institution mondiale du football avec un record de victoires en Ligue des Champions.",
    apps: [
      { id: "rm-web", name: "Site Officiel", url: "https://www.realmadrid.com", description: "Actualités et billetterie", category: "Football", icon: "https://www.realmadrid.com/favicon.ico" },
      { id: "rm-tv", name: "Real Madrid TV", url: "https://play.realmadrid.com", description: "Streaming et vidéos", category: "Media", icon: "https://www.realmadrid.com/favicon.ico" },
    ]
  },
  {
    id: "lakers",
    name: "LA Lakers",
    logo: "https://www.nba.com/lakers/favicon.ico",
    color: "#552583",
    country: "USA",
    history: "L'une des franchises les plus titrées de la NBA, les Lakers sont synonymes de 'Showtime' et de légendes du basketball mondial.",
    apps: [
      { id: "lak-web", name: "Lakers.com", url: "https://www.nba.com/lakers", description: "Site officiel NBA", category: "Basketball", icon: "https://www.nba.com/favicon.ico" },
    ]
  },
  {
    id: "ferrari",
    name: "Scuderia Ferrari",
    logo: "https://www.ferrari.com/favicon.ico",
    color: "#EF1A2D",
    country: "Italie",
    history: "Symbole de l'excellence automobile italienne, Ferrari est l'écurie la plus ancienne et la plus titrée de l'histoire de la Formule 1.",
    apps: [
      { id: "fer-f1", name: "Ferrari F1", url: "https://www.ferrari.com/en-EN/formula1", description: "Écurie de Formule 1", category: "Motorsport", icon: "https://www.ferrari.com/favicon.ico" },
      { id: "fer-store", name: "Ferrari Store", url: "https://store.ferrari.com", description: "Boutique officielle", category: "Shopping", icon: "https://www.ferrari.com/favicon.ico" },
    ]
  },
  {
    id: "all-blacks",
    name: "All Blacks",
    logo: "https://www.allblacks.com/favicon.ico",
    color: "#000000",
    country: "Nouvelle-Zélande",
    history: "L'équipe nationale de rugby de Nouvelle-Zélande est célèbre pour son Haka et son taux de victoire exceptionnel, dominant le rugby mondial.",
    apps: [
      { id: "ab-web", name: "AllBlacks.com", url: "https://www.allblacks.com", description: "Site officiel du rugby NZ", category: "Rugby", icon: "https://www.allblacks.com/favicon.ico" },
    ]
  },
  {
    id: "fc-barcelona",
    name: "FC Barcelona",
    logo: "https://www.fcbarcelona.com/favicon.ico",
    color: "#A50044",
    country: "Espagne",
    history: "L'un des clubs les plus emblématiques au monde, le Barça est célèbre pour son style de jeu et son centre de formation, la Masia.",
    apps: [
      { id: "bar-web", name: "Site Officiel", url: "https://www.fcbarcelona.com", description: "Actualités et billetterie", category: "Football", icon: "https://www.fcbarcelona.com/favicon.ico" },
    ]
  },
  {
    id: "man-united",
    name: "Manchester United",
    logo: "https://www.manutd.com/favicon.ico",
    color: "#DA291C",
    country: "Royaume-Uni",
    history: "Les 'Red Devils' sont l'un des clubs les plus populaires et les plus titrés d'Angleterre, avec une histoire riche et une base de fans mondiale.",
    apps: [
      { id: "mu-web", name: "ManUtd.com", url: "https://www.manutd.com", description: "Site officiel du club", category: "Football", icon: "https://www.manutd.com/favicon.ico" },
    ]
  }
];

export const PEOPLE_DATA: CategoryItem[] = [
  {
    id: "elon-musk",
    name: "Elon Musk",
    logo: "https://x.com/favicon.ico",
    color: "#000000",
    country: "USA / Afrique du Sud",
    history: "Entrepreneur visionnaire, Elon Musk a révolutionné les paiements (PayPal), l'automobile (Tesla), l'espace (SpaceX) et les réseaux sociaux (X). Il est l'un des hommes les plus riches et influents au monde.",
    apps: [
      { id: "em-tesla", name: "Tesla", url: "https://www.tesla.com", description: "Véhicules électriques et énergie", category: "Company", icon: "https://www.tesla.com/favicon.ico" },
      { id: "em-spacex", name: "SpaceX", url: "https://www.spacex.com", description: "Exploration spatiale", category: "Company", icon: "https://www.spacex.com/favicon.ico" },
      { id: "em-x", name: "X (Twitter)", url: "https://x.com", description: "Réseau social mondial", category: "Social", icon: "https://x.com/favicon.ico" },
      { id: "em-neuralink", name: "Neuralink", url: "https://www.neuralink.com", description: "Interfaces cerveau-machine", category: "Tech", icon: "https://www.neuralink.com/favicon.ico" },
    ]
  },
  {
    id: "bill-gates",
    name: "Bill Gates",
    logo: "https://www.gatesfoundation.org/favicon.ico",
    color: "#00A4EF",
    country: "USA",
    history: "Co-fondateur de Microsoft, Bill Gates a dominé l'informatique personnelle avant de se consacrer à la philanthropie mondiale via sa fondation, luttant contre les maladies et la pauvreté.",
    apps: [
      { id: "bg-blog", name: "GatesNotes", url: "https://www.gatesnotes.com", description: "Blog personnel et réflexions", category: "Personal", icon: "https://www.gatesnotes.com/favicon.ico" },
      { id: "bg-foundation", name: "Gates Foundation", url: "https://www.gatesfoundation.org", description: "Philanthropie mondiale", category: "Organization", icon: "https://www.gatesfoundation.org/favicon.ico" },
      { id: "bg-microsoft", name: "Microsoft", url: "https://www.microsoft.com", description: "Logiciels et services", category: "Company", icon: "https://www.microsoft.com/favicon.ico" },
    ]
  },
  {
    id: "warren-buffett",
    name: "Warren Buffett",
    logo: "https://www.berkshirehathaway.com/favicon.ico",
    color: "#003876",
    country: "USA",
    history: "Considéré comme l'un des plus grands investisseurs de l'histoire, l'Oracle d'Omaha dirige Berkshire Hathaway et est célèbre pour sa sagesse financière et sa frugalité.",
    apps: [
      { id: "wb-berkshire", name: "Berkshire Hathaway", url: "https://www.berkshirehathaway.com", description: "Conglomérat d'investissement", category: "Company", icon: "https://www.berkshirehathaway.com/favicon.ico" },
    ]
  },
  {
    id: "marcus-aurelius",
    name: "Marc Aurèle",
    logo: "https://picsum.photos/seed/marcus/100/100",
    color: "#8B0000",
    country: "Empire Romain",
    history: "Empereur romain et philosophe stoïcien, auteur des 'Pensées pour moi-même'. Il incarne la sagesse au pouvoir et la résilience face à l'adversité.",
    apps: [
      { id: "ma-meditations", name: "Meditations (Online)", url: "https://classics.mit.edu/Antoninus/meditations.html", description: "Ses écrits philosophiques", category: "Wisdom", icon: "https://picsum.photos/seed/wisdom/32/32" },
    ]
  },
  {
    id: "nelson-mandela",
    name: "Nelson Mandela",
    logo: "https://www.nelsonmandela.org/favicon.ico",
    color: "#007A4D",
    country: "Afrique du Sud",
    history: "Symbole mondial de la lutte contre l'apartheid et de la réconciliation, Mandela a passé 27 ans en prison avant de devenir le premier président noir d'Afrique du Sud.",
    apps: [
      { id: "nm-foundation", name: "Mandela Foundation", url: "https://www.nelsonmandela.org", description: "Héritage et dialogue", category: "Organization", icon: "https://www.nelsonmandela.org/favicon.ico" },
    ]
  },
  {
    id: "steve-jobs",
    name: "Steve Jobs",
    logo: "https://www.apple.com/favicon.ico",
    color: "#000000",
    country: "USA",
    history: "Co-fondateur d'Apple, Steve Jobs était un visionnaire qui a transformé l'informatique, la musique, la téléphonie et l'animation (Pixar) par son obsession du design et de l'innovation.",
    apps: [
      { id: "sj-apple", name: "Apple", url: "https://www.apple.com", description: "Innovation technologique", category: "Company", icon: "https://www.apple.com/favicon.ico" },
      { id: "sj-pixar", name: "Pixar", url: "https://www.pixar.com", description: "Studio d'animation", category: "Company", icon: "https://www.pixar.com/favicon.ico" },
    ]
  },
  {
    id: "jeff-bezos",
    name: "Jeff Bezos",
    logo: "https://www.amazon.com/favicon.ico",
    color: "#FF9900",
    country: "USA",
    history: "Fondateur d'Amazon, il a transformé le commerce mondial. Il dirige également Blue Origin pour l'exploration spatiale et possède le Washington Post.",
    apps: [
      { id: "jb-amazon", name: "Amazon", url: "https://www.amazon.com", description: "E-commerce et Cloud", category: "Company", icon: "https://www.amazon.com/favicon.ico" },
      { id: "jb-blue", name: "Blue Origin", url: "https://www.blueorigin.com", description: "Aérospatiale", category: "Company", icon: "https://www.blueorigin.com/favicon.ico" },
      { id: "jb-post", name: "Washington Post", url: "https://www.washingtonpost.com", description: "Journalisme", category: "Media", icon: "https://www.washingtonpost.com/favicon.ico" },
    ]
  },
  {
    id: "mark-zuckerberg",
    name: "Mark Zuckerberg",
    logo: "https://www.facebook.com/favicon.ico",
    color: "#0668E1",
    country: "USA",
    history: "Fondateur de Facebook (Meta), il a redéfini la communication sociale mondiale et se concentre désormais sur le métavers et l'IA.",
    apps: [
      { id: "mz-meta", name: "Meta", url: "https://about.meta.com", description: "Technologies sociales", category: "Company", icon: "https://www.facebook.com/favicon.ico" },
      { id: "mz-chan", name: "Chan Zuckerberg", url: "https://chanzuckerberg.com", description: "Initiative philanthropique", category: "Organization", icon: "https://chanzuckerberg.com/favicon.ico" },
    ]
  },
  {
    id: "bernard-arnault",
    name: "Bernard Arnault",
    logo: "https://www.lvmh.fr/favicon.ico",
    color: "#000000",
    country: "France",
    history: "Président de LVMH, il a bâti le premier empire mondial du luxe, regroupant des marques prestigieuses comme Louis Vuitton, Dior et Moët & Chandon.",
    apps: [
      { id: "ba-lvmh", name: "LVMH", url: "https://www.lvmh.fr", description: "Leader mondial du luxe", category: "Company", icon: "https://www.lvmh.fr/favicon.ico" },
    ]
  },
  {
    id: "oprah-winfrey",
    name: "Oprah Winfrey",
    logo: "https://www.oprah.com/favicon.ico",
    color: "#5C2D91",
    country: "USA",
    history: "Animatrice, productrice et philanthrope, Oprah est l'une des femmes les plus influentes au monde, connue pour son impact culturel et son empathie.",
    apps: [
      { id: "ow-web", name: "Oprah.com", url: "https://www.oprah.com", description: "Média et inspiration", category: "Personal", icon: "https://www.oprah.com/favicon.ico" },
      { id: "ow-own", name: "OWN Network", url: "https://www.oprah.com/app/own-tv.html", description: "Chaîne de télévision", category: "Media", icon: "https://www.oprah.com/favicon.ico" },
    ]
  }
];

export const DATA_BY_DOMAIN: Record<string, CategoryItem[]> = {
  tech: TECH_DATA,
  countries: COUNTRIES_DATA,
  sports: SPORTS_DATA,
  people: PEOPLE_DATA
};
