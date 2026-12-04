import { getCountryFlag } from "./common.js";
const homeCopy = {
  es: {"heroTitle": "Exámenes de práctica gratuitos en línea", "heroSlogan": "Practica. Prepárate. Aprueba.", "heroDescription": "Prepárate para tu examen con preguntas gratuitas de conducción, ciudadanía y certificación profesional.", "searchPlaceholder": "Buscar exámenes...", "searchAria": "Buscar exámenes", "searchButton": "Buscar", "categoryAll": "Todos los exámenes", "categoryDriving": "Exámenes de conducir", "categoryImmigration": "Ciudadanía e inmigración", "categoryProfessional": "Certificación profesional", "categoryOther": "Otros exámenes", "footerDescription": "Recursos gratuitos de preparación para exámenes.", "about": "Acerca de", "privacy": "Política de privacidad", "contact": "Contacto", "footerNav": "Información", "disclaimer": "ExamHere es un recurso educativo independiente, sin afiliación gubernamental.", "copyright": "© 2026 ExamHere. Todos los derechos reservados.", "brandHome": "Inicio de ExamHere", "pageTitle": "ExamHere – Exámenes de práctica gratuitos", "metaDescription": "Prepárate con preguntas gratuitas.", "categoryHeading": "Explora por categoría", "categoryIntro": "Elige una categoría.", "showAll": "Ver todos los exámenes ↓", "countryHeading": "Exámenes por país", "countryIntro": "Encuentra exámenes por país y región.", "popularHeading": "Exámenes populares", "popularIntro": "Practica a tu ritmo.", "preparationHeading": "Cómo prepararte", "prep1Title": "Conoce el formato", "prep1Text": "Consulta los requisitos oficiales.", "prep2Title": "Practica", "prep2Text": "Responde preguntas de práctica.", "prep3Title": "Repasa", "prep3Text": "Revisa las respuestas y explicaciones.", "faqHeading": "Preguntas frecuentes", "faq1q": "¿Son gratuitos?", "faq1a": "Sí, las preguntas disponibles son gratuitas.", "faq2q": "¿Debo registrarme?", "faq2a": "No necesitas una cuenta.", "faq3q": "¿Son preguntas oficiales?", "faq3a": "No. Consulta los requisitos de la autoridad correspondiente.", "faq4q": "¿Qué exámenes están disponibles?", "faq4a": "Consulta el catálogo.", "faq5q": "¿Qué idiomas se ofrecen?", "faq5a": "Los idiomas disponibles varían según el examen."},
  fr: {
    heroTitle: "Tests de préparation gratuits aux examens du monde entier",
    heroSlogan: "Pratiquez. Préparez-vous. Réussissez.",
    heroDescription: "Préparez votre examen avec des questions gratuites : permis de conduire, citoyenneté, certifications professionnelles et autres examens, par pays et région.",
    searchPlaceholder: "Rechercher un examen...", searchAria: "Rechercher des examens", searchButton: "Rechercher",
    categoryHeading: "Explorer par catégorie", categoryAll: "Tous les examens", categoryDriving: "Permis de conduire et tests théoriques", categoryImmigration: "Tests d’immigration et de citoyenneté", categoryProfessional: "Certifications et licences professionnelles", categoryOther: "Autres examens et tests de connaissances",
    footerDescription: "Des ressources gratuites de préparation aux examens pour les apprenants du monde entier.",
    about: "À propos", privacy: "Politique de confidentialité", contact: "Contact", footerNav: "Informations",
    disclaimer: "ExamHere est une ressource éducative indépendante, sans affiliation avec un gouvernement ou un organisme d’examen.",
    copyright: "© 2026 ExamHere. Tous droits réservés.",
    brandHome: "Accueil de ExamHere", pageTitle: "ExamHere – Tests pratiques gratuits en ligne",
    metaDescription: "Préparez votre examen avec des questions gratuites : permis de conduire, citoyenneté, certifications professionnelles et autres examens, par pays et région."
  },
  en: {
    heroTitle: "Free Online Practice Tests for Exams Worldwide",
    heroSlogan: "Practice. Prepare. Succeed.",
    heroDescription: "Prepare for your next exam with free online practice questions. Explore driver’s license, citizenship, professional certification and other exams by country and region.",
    searchPlaceholder: "Search for exams...",
    searchAria: "Search exams",
    searchButton: "Search",
    categoryHeading: "Browse by Exam Category", categoryAll: "All Exams", categoryDriving: "Driving & Driver's License Tests", categoryImmigration: "Immigration & Citizenship Tests", categoryProfessional: "Professional Certification & Licensing", categoryOther: "Other Exams & Knowledge Tests",
    footerDescription: "Free online exam practice resources for learners worldwide.",
    about: "About",
    privacy: "Privacy Policy",
    contact: "Contact",
    footerNav: "Information",
    disclaimer: "ExamHere is an independent educational resource and is not affiliated with any government agency or examination authority.",
    copyright: "© 2026 ExamHere. All rights reserved.",
    brandHome: "ExamHere Home",
    pageTitle: "ExamHere – Free Online Practice Tests Worldwide",
    metaDescription: "Prepare for your next exam with free online practice questions. Explore driver’s license, citizenship, professional certification and other exams by country and region."
  },
  "zh-CN": {
    heroTitle: "全球免费在线考试练习",
    heroSlogan: "练习 · 准备 · 成功",
    heroDescription: "通过免费在线练习题准备驾照笔试、入籍考试、职业资格及其他考试，按国家和地区查找备考资源。",
    searchPlaceholder: "搜索考试...",
    searchAria: "搜索考试",
    searchButton: "搜索",
    categoryHeading: "按考试类别浏览", categoryAll: "全部考试", categoryDriving: "驾照考试与驾考模拟题", categoryImmigration: "移民与入籍考试", categoryProfessional: "职业资格与执照考试", categoryOther: "其他考试与知识测试",
    footerDescription: "为全球学习者提供免费的在线考试练习资源。",
    about: "关于我们",
    privacy: "隐私政策",
    contact: "联系我们",
    footerNav: "信息",
    disclaimer: "ExamHere 是一个独立的教育资源平台，与任何政府机构或考试管理机构均无关联。",
    copyright: "© 2026 ExamHere。保留所有权利。",
    brandHome: "ExamHere 首页",
    pageTitle: "ExamHere – 全球免费在线考试练习",
    metaDescription: "通过免费在线练习题准备驾照笔试、入籍考试、职业资格及其他考试，按国家和地区查找备考资源。"
  },
  "zh-TW": {
    heroTitle: "全球免費線上考試練習",
    heroSlogan: "練習 · 準備 · 成功",
    heroDescription: "透過免費線上練習題準備駕照筆試、入籍考試、職業資格及其他考試，依國家和地區查找備考資源。",
    searchPlaceholder: "搜尋考試...",
    searchAria: "搜尋考試",
    searchButton: "搜尋",
    categoryHeading: "依考試類別瀏覽", categoryAll: "全部考試", categoryDriving: "駕照考試與駕考模擬題", categoryImmigration: "移民與入籍考試", categoryProfessional: "職業資格與執照考試", categoryOther: "其他考試與知識測驗",
    footerDescription: "為全球學習者提供免費的線上考試練習資源。",
    about: "關於我們",
    privacy: "隱私權政策",
    contact: "聯絡我們",
    footerNav: "資訊",
    disclaimer: "ExamHere 是獨立的教育資源平台，與任何政府機關或考試管理機構均無關聯。",
    copyright: "© 2026 ExamHere。保留所有權利。",
    brandHome: "ExamHere 首頁",
    pageTitle: "ExamHere – 全球免費線上考試練習",
    metaDescription: "透過免費線上練習題準備駕照筆試、入籍考試、職業資格及其他考試，依國家和地區查找備考資源。"
  }
};


// Homepage sections: translated content remains consistent with the language selector.
Object.assign(homeCopy["en"], {"categoryHeading": "Browse Free Practice Tests by Exam Category", "categoryIntro": "Explore driving knowledge tests, citizenship exams, professional certifications, and other standardized exams. Choose a category to browse practice tests by country and region.", "showAll": "View all practice tests ↓", "countryHeading": "Explore Practice Tests by Country", "countryIntro": "Find free practice tests organized by country, province and state. Select an exam to start preparing.", "popularHeading": "Popular Practice Tests", "popularIntro": "Start with a published practice test and review questions at your own pace.", "preparationHeading": "How to Prepare for Your Exam", "prep1Title": "Know the Exam Format", "prep1Text": "Check the official exam format, time limit, passing score and topics before you begin studying.", "prep2Title": "Practice with Questions", "prep2Text": "Use online practice questions to become familiar with the subject matter and test-style questions.", "prep3Title": "Review and Improve", "prep3Text": "Review answers and explanations, identify weak areas and repeat practice as needed.", "faqHeading": "Frequently Asked Questions", "faq1q": "Are the practice tests free?", "faq1a": "Yes. You can access the available online practice questions for free.", "faq2q": "Do I need to create an account?", "faq2a": "No account is required to start using the available practice tests.", "faq3q": "Are these official exam questions?", "faq3a": "No. These are independent study resources, not official examination questions. Always consult the relevant official exam authority for current requirements.", "faq4q": "Which exams can I practice?", "faq4a": "Browse the country directory above for currently available driving and citizenship practice tests. More exam categories will be added.", "faq5q": "Which languages are supported?", "faq5a": "The website supports English, French, Simplified Chinese and Traditional Chinese. Available languages can vary by exam."});
Object.assign(homeCopy["zh-CN"], {"categoryHeading": "按考试类别浏览免费练习题", "categoryIntro": "探索驾照理论考试、入籍考试、职业资格认证及其他标准化考试。选择类别，按国家和地区浏览已上线的练习题。", "showAll": "查看全部考试练习 ↓", "countryHeading": "按国家浏览考试练习", "countryIntro": "按照国家、省份和州查找免费练习题，选择考试开始备考。", "popularHeading": "热门考试练习", "popularIntro": "选择已发布的考试，按照自己的节奏进行练习。", "preparationHeading": "如何准备考试", "prep1Title": "了解考试形式", "prep1Text": "先查看官方考试题型、时间限制、及格分数和考试范围。", "prep2Title": "通过练习题备考", "prep2Text": "使用在线练习题熟悉知识点和考试题型。", "prep3Title": "复习并提高", "prep3Text": "查看答案和解析，找出薄弱知识点并重复练习。", "faqHeading": "常见问题", "faq1q": "练习题免费吗？", "faq1a": "是的，网站提供的在线练习题可以免费使用。", "faq2q": "需要注册账号吗？", "faq2a": "不需要注册账号即可开始练习。", "faq3q": "这些是官方考试原题吗？", "faq3a": "不是。这些是独立的学习资源，并非官方考试题目。最新考试要求请以主管机构公布的信息为准。", "faq4q": "目前可以练习哪些考试？", "faq4a": "请查看上方国家目录，了解已上线的驾考和入籍考试练习。其他类别将陆续增加。", "faq5q": "支持哪些语言？", "faq5a": "网站支持英语、法语、简体中文和繁体中文；具体考试可用语言可能不同。"});
Object.assign(homeCopy["zh-TW"], {"categoryHeading": "依考試類別瀏覽免費練習題", "categoryIntro": "探索駕照筆試、入籍考試、職業資格認證及其他標準化考試。選擇類別，依國家和地區瀏覽已上線的練習題。", "showAll": "查看全部考試練習 ↓", "countryHeading": "依國家瀏覽考試練習", "countryIntro": "依國家、省份和州尋找免費練習題，選擇考試開始準備。", "popularHeading": "熱門考試練習", "popularIntro": "選擇已發布的考試，依照自己的步調練習。", "preparationHeading": "如何準備考試", "prep1Title": "了解考試形式", "prep1Text": "先查看官方考試題型、時間限制、及格分數和考試範圍。", "prep2Title": "透過練習題準備", "prep2Text": "使用線上練習題熟悉知識點和考試題型。", "prep3Title": "複習並進步", "prep3Text": "查看答案與解析，找出薄弱環節並重複練習。", "faqHeading": "常見問題", "faq1q": "練習題免費嗎？", "faq1a": "是的，網站提供的線上練習題可以免費使用。", "faq2q": "需要註冊帳號嗎？", "faq2a": "不需要註冊帳號即可開始練習。", "faq3q": "這些是官方考試原題嗎？", "faq3a": "不是。這些是獨立的學習資源，並非官方考試題目。最新考試要求請以主管機關公布的資訊為準。", "faq4q": "目前可以練習哪些考試？", "faq4a": "請查看上方國家目錄，了解已上線的駕考和入籍考試練習。其他類別將陸續增加。", "faq5q": "支援哪些語言？", "faq5a": "網站支援英語、法語、簡體中文和繁體中文；各考試可用語言可能不同。"});
Object.assign(homeCopy["fr"], {"categoryHeading": "Explorer les tests gratuits par catégorie", "categoryIntro": "Découvrez les examens de conduite, de citoyenneté, les certifications professionnelles et autres tests. Sélectionnez une catégorie pour découvrir les examens disponibles.", "showAll": "Voir tous les tests pratiques ↓", "countryHeading": "Explorer les examens par pays", "countryIntro": "Trouvez des tests gratuits par pays et région. Sélectionnez un examen pour commencer.", "popularHeading": "Tests populaires", "popularIntro": "Choisissez un test disponible et entraînez-vous à votre rythme.", "preparationHeading": "Comment préparer votre examen", "prep1Title": "Connaître le format", "prep1Text": "Consultez le format officiel, la durée, le seuil de réussite et les sujets abordés.", "prep2Title": "S’entraîner avec des questions", "prep2Text": "Utilisez des questions en ligne pour vous familiariser avec les sujets et les types de questions.", "prep3Title": "Réviser et progresser", "prep3Text": "Vérifiez les réponses et les explications, puis travaillez vos points faibles.", "faqHeading": "Questions fréquentes", "faq1q": "Les tests sont-ils gratuits ?", "faq1a": "Oui. Les questions d’entraînement disponibles sont gratuites.", "faq2q": "Dois-je créer un compte ?", "faq2a": "Non, aucun compte n’est nécessaire pour commencer.", "faq3q": "S’agit-il de questions officielles ?", "faq3a": "Non. Ce sont des ressources pédagogiques indépendantes et non des questions officielles. Consultez les autorités compétentes pour les exigences actuelles.", "faq4q": "Quels examens sont disponibles ?", "faq4a": "Consultez la liste par pays ci-dessus pour voir les tests de conduite et de citoyenneté disponibles.", "faq5q": "Quelles langues sont proposées ?", "faq5a": "Le site propose l’anglais, le français, le chinois simplifié et le chinois traditionnel. Les langues disponibles varient selon l’examen."});
const benefitCopy = {
  es: ["Práctica gratuita", "Sin registro", "Varios idiomas", "English · Español · Français · 中文", "Varios tipos de examen", "Conducción · Ciudadanía · Certificación", "Estudia cuando quieras", "En computadora, tableta o celular"],
  en: ["Free Practice Tests", "No registration required", "Multilingual Support", "English · Français · 中文", "Multiple Exam Types", "Driving · Citizenship · Certification", "Study Anytime", "On desktop, tablet or mobile"],
  "zh-CN": ["免费练习题", "无需注册", "多语言支持", "英语 · 法语 · 中文", "多种考试类型", "驾考 · 入籍 · 职业资格", "随时学习", "支持电脑、平板和手机"],
  "zh-TW": ["免費練習題", "無需註冊", "多語言支援", "英語 · 法語 · 中文", "多種考試類型", "駕考 · 入籍 · 職業資格", "隨時學習", "支援電腦、平板和手機"],
  fr: ["Tests gratuits", "Sans inscription", "Plusieurs langues", "English · Français · 中文", "Divers types d’examens", "Conduite · Citoyenneté · Certification", "Étudiez à tout moment", "Sur ordinateur, tablette ou mobile"]
};
for (const [language, values] of Object.entries(benefitCopy)) {
  Object.assign(homeCopy[language], Object.fromEntries(
    ["benefitFree", "benefitFreeSub", "benefitLanguage", "benefitLanguageSub", "benefitTypes", "benefitTypesSub", "benefitAnytime", "benefitAnytimeSub"].map((key, i) => [key, values[i]])
  ));
}

// Shared, lightweight SVG icons for the homepage (no external icon library).
const homeIconPaths = {
  graduation: '<path d="m2 9 10-5 10 5-10 5L2 9Z"/><path d="M6 11v6c3 3 9 3 12 0v-6"/><path d="M22 9v7"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c-5 5-5 13 0 18M12 3c5 5 5 13 0 18"/>',
  star: '<path d="m12 2 3.1 6.5 7.2 1-5.2 5.1 1.2 7.2-6.3-3.4-6.3 3.4 1.2-7.2L1.7 9.5l7.2-1L12 2Z"/>',
  book: '<path d="M12 6c-3-2-7-2-10-1v14c3-1 7-1 10 1 3-2 7-2 10-1V5c-3-1-7-1-10 1ZM12 6v14"/>',
  help: '<circle cx="12" cy="12" r="10"/><path d="M9.4 9a2.7 2.7 0 1 1 4.8 1.7c-.7.9-2.2 1.2-2.2 3.3M12 17.5h.01"/>',
  car: '<path d="m5 11 1.6-5h10.8L19 11M5 11H3v7h18v-7h-2M5 11h14M7 18v2M17 18v2"/><circle cx="7" cy="15" r="1"/><circle cx="17" cy="15" r="1"/>',
  id: '<rect x="2" y="4" width="20" height="16" rx="2"/><circle cx="8" cy="10" r="2"/><path d="M4.5 16c.7-2.5 6.3-2.5 7 0M14 9h5M14 13h5M14 17h4"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V4h8v3M2 13c6 4 14 4 20 0M12 12v5"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  landmark: '<path d="m2 9 10-6 10 6H2ZM4 21h16M6 11v8M11 11v8M16 11v8M21 11v8"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  truck: '<path d="M2 6h12v12H2zM14 10h4l4 4v4h-8"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/><path d="m12 12 8-8"/>',
  file: '<path d="M5 2h9l5 5v15H5zM14 2v5h5M8 12h8M8 16h8"/>',
  chart: '<path d="M4 20V4M4 20h17M8 17v-5M13 17V8M18 17V5"/>',
};

const categoryDescriptions = {
  es: ["Practica las reglas de tránsito y señales.", "Prepárate para ciudadanía.", "Practica para certificaciones profesionales.", "Explora otros exámenes."],
  fr: ["Préparez le permis de conduire, les tests théoriques G1, ICBC et CDL : signalisation et sécurité routière.", "Préparez les tests de citoyenneté : histoire, gouvernement, droits et responsabilités civiques.", "Explorez les examens de certification, de permis professionnels et de sécurité au travail.", "Découvrez les tests de permis de navigation, de sécurité alimentaire et autres examens de connaissances."],
  en: ["Free driver's license and driving licence practice tests, including learner’s permit, G1, ICBC and CDL knowledge tests. Study road signs and road rules.", "Prepare for citizenship and naturalization tests. Study history, government, civic rights and responsibilities.", "Explore professional certification, occupational licensing and workplace safety exams.", "Explore boating licence, food safety and other knowledge-based practice tests."],
  "zh-CN": ["免费驾照笔试模拟题，涵盖学习驾照、G1、ICBC、CDL 等理论考试，练习交通标志和道路规则。", "准备入籍考试，学习历史、政府、公民权利与责任。", "探索职业资格认证、职业执照及工作场所安全考试。", "探索船舶驾照、食品安全及其他知识类考试练习。"],
  "zh-TW": ["免費駕照筆試模擬題，涵蓋學習駕照、G1、ICBC、CDL 等理論考試，練習交通標誌與道路規則。", "準備入籍考試，學習歷史、政府、公民權利與責任。", "探索職業資格認證、職業執照及工作場所安全考試。", "探索船舶駕照、食品安全及其他知識類考試練習。"]
};

const labels = {
  loading: {
    es: "Cargando exámenes...",
    fr: "Chargement des examens...",
    en: "Loading exams...",
    "zh-CN": "正在加载考试目录...",
    "zh-TW": "正在載入考試目錄..."
  },
  noResults: {
    es: "No se encontraron exámenes.",
    fr: "Aucun examen correspondant.",
    en: "No matching exams found.",
    "zh-CN": "没有找到匹配的考试。",
    "zh-TW": "沒有找到符合的考試。"
  },
  loadError: {
    es: "No se pudo cargar el catálogo.",
    fr: "Impossible de charger les examens. Veuillez réessayer.",
    en: "Unable to load the exam catalog. Please try again later.",
    "zh-CN": "暂时无法加载考试目录，请稍后再试。",
    "zh-TW": "暫時無法載入考試目錄，請稍後再試。"
  },
    viewMore: {
    es: "Ver más exámenes",
    fr: "Voir plus d’examens",
    en: "View more exams",
    "zh-CN": "查看更多考试",
    "zh-TW": "查看更多考試"
  },
  viewLess: {
    es: "Ver menos exámenes",
    fr: "Voir moins d’examens",
    en: "View fewer exams",
    "zh-CN": "收起考试",
    "zh-TW": "收起考試"
  },
  otherCountries: {
    es: "Otros países",
    fr: "Autres pays",
    en: "Other Countries",
    "zh-CN": "其他国家",
    "zh-TW": "其他國家"
  },
  otherCountriesDescription: {
    es: "Se añadirán más países y recursos.",
    fr: "D’autres pays et ressources seront ajoutés.",
    en: "More countries and exam resources will be added.",
    "zh-CN": "我们将陆续添加更多国家和考试资源。",
    "zh-TW": "我們將陸續新增更多國家和考試資源。"
  }
};




const categoryDefinitions = [
  { slug: "all", label: "categoryAll", icon: "🌐" },
  { slug: "driving", label: "categoryDriving", icon: "🚗" },
  { slug: "immigration-citizenship", label: "categoryImmigration", icon: "🏛️" },
  { slug: "professional-certification", label: "categoryProfessional", icon: "💼" },
  { slug: "other", label: "categoryOther", icon: "📚" }
];
const knownCategorySlugs = new Set(categoryDefinitions.map(item => item.slug));
function matchesCategory(exam, slug) {
  if (slug === "all") return true;
  if (slug === "other") return !knownCategorySlugs.has(exam.category_slug) || exam.category_slug === "other";
  // Backwards compatibility for catalogs still carrying the legacy slug.
  if (slug === "driving") return ["driving", "car-driving", "motorcycle", "truck-driving"].includes(exam.category_slug);
  return exam.category_slug === slug;
}

const browseCopy = {
  es: ["Comenzar práctica", "Elige una categoría", "Selecciona una categoría para practicar gratis.", "Ver exámenes", "examen", "exámenes"],
  en: ['Start Practicing', 'Choose Your Exam Category', 'Select a category below to find your exam and start practicing for free.', 'View Exams', 'exam', 'exams'],
  fr: ['Commencer à s’entraîner', 'Choisissez votre catégorie d’examen', 'Sélectionnez une catégorie pour trouver votre examen et vous entraîner gratuitement.', 'Voir les examens', 'examen', 'examens'],
  'zh-CN': ['开始练习', '选择考试类别', '选择下方的考试类别，找到你的考试并开始免费练习。', '查看考试', '项考试', '项考试'],
  'zh-TW': ['開始練習', '選擇考試類別', '選擇下方的考試類別，找到你的考試並開始免費練習。', '查看考試', '項考試', '項考試']
};
for (const [language, [start, heading, intro, view]] of Object.entries(browseCopy)) {
  Object.assign(homeCopy[language], {startPracticing: start + ' ↓', categoryHeading: heading, categoryIntro: intro, viewExams: view + ' →'});
}
export function categoryCount(lang, count) {
  const c = browseCopy[lang] || browseCopy.en;
  return `${count} ${c[count === 1 ? 4 : 5]}`;
}

export { homeCopy, homeIconPaths, categoryDescriptions, labels, getCountryFlag, categoryDefinitions, matchesCategory };

// Shared by SSR and browser: only link to an enabled exam language.
export function examLinkLanguages(exam) {
  const codes = Array.isArray(exam.supported_languages) ? exam.supported_languages : String(exam.supported_languages || '').split(',');
  return ['en', 'zh-CN', 'zh-TW', 'fr', 'es'].filter(code => codes.includes(code));
}
export function examLinkLanguage(exam, lang) {
  const codes = examLinkLanguages(exam);
  return codes.includes(lang) ? lang : codes.includes('en') ? 'en' : codes.includes(exam.default_language) ? exam.default_language : codes[0];
}
export function examLinkPath(exam, lang) {
  const prefix = {en:'', 'zh-CN':'/zh', 'zh-TW':'/zh-tw', fr:'/fr', es:'/es'}[lang] || '';
  return `${prefix}/${encodeURIComponent(exam.slug)}`;
}
