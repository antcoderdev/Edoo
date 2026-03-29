import { TechGiant } from "./types";

export const TECH_GIANTS: TechGiant[] = [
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
  }
];
