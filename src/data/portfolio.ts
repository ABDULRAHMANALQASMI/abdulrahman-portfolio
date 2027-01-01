/**
 * Public portfolio data, curated from the owner's four CV files and certificate archive.
 * Do not add client names, private wellsite data, IDs, private certificates or unverified claims.
 * V6 incorporates the owner's January 2027 portfolio review and approved updates.
 */
export type Locale = "en" | "ar";
export type Localized = { en: string; ar: string };
export type CertificateCategory =
  "tech" | "geology" | "leadership" | "community" | "learning";

export const identity = {
  name: { en: "Abdulrahman Mohammed Al-Qasmi", ar: "عبدالرحمن محمد القاسمي" },
  shortName: "ABDULRAHMAN AL-QASMI",
  title: {
    en: "Operations · Data · Digital Projects",
    ar: "العمليات · البيانات · المشاريع الرقمية",
  },
  location: {
    en: "Saham / Muscat, Sultanate of Oman",
    ar: "صحم / مسقط، سلطنة عُمان",
  },
  email: "alqasimi68@gmail.com",
  phoneDisplay: "+968 9404 2762",
  phoneHref: "tel:+96894042762",
  linkedin: "https://www.linkedin.com/in/abdulrahman-alqasmi/",
  cv: {
    en: "/documents/Abdulrahman_AlQasmi_CV_EN.pdf",
    ar: "/documents/Abdulrahman_AlQasmi_CV_AR.pdf",
  },
  portrait: "/images/portrait-main.webp",
};

export const expertise: {
  id: string;
  title: Localized;
  description: Localized;
  tags: string[];
}[] = [
  {
    id: "01",
    title: { en: "Administration & records", ar: "الإدارة وتنظيم السجلات" },
    description: {
      en: "Organizing administrative and financial records, preparing formal correspondence and maintaining accurate, consistent information.",
      ar: "تنظيم السجلات الإدارية والمالية وإعداد المراسلات الرسمية، مع العناية بدقة المعلومات واتساقها.",
    },
    tags: ["Records", "Correspondence", "Confidentiality"],
  },
  {
    id: "02",
    title: { en: "Data & reporting", ar: "البيانات وإعداد التقارير" },
    description: {
      en: "Data collection, quality control and structured reporting. Strong Excel proficiency, foundational Python and basic SQL and Power BI.",
      ar: "جمع البيانات وضبط جودتها وإعداد التقارير المنظمة، مع إجادة قوية لبرنامج Excel، ومعرفة تأسيسية بـ Python وأساسية بـ SQL وPower BI.",
    },
    tags: ["Excel · proficient", "Python · foundational", "SQL / Power BI · basic"],
  },
  {
    id: "03",
    title: { en: "Digital project coordination", ar: "تنسيق المشاريع الرقمية" },
    description: {
      en: "Following up project tasks, schedules and documentation, alongside visual materials for educational and institutional initiatives.",
      ar: "متابعة مهام المشاريع والجداول والوثائق، وإعداد أكثر من ١٠ مواد بصرية للمبادرات التعليمية والمؤسسية.",
    },
    tags: ["Coordination", "Documentation", "Visual communication"],
  },
  {
    id: "04",
    title: {
      en: "Geology & spatial analysis",
      ar: "الجيولوجيا والتحليل المكاني",
    },
    description: {
      en: "Wellsite data monitoring and geological reports, supported by geological mapping and spatial interpretation using QGIS and ArcGIS / ArcMap.",
      ar: "مراقبة بيانات الآبار والتقارير الجيولوجية، إلى جانب إعداد الخرائط وتفسير البيانات المكانية باستخدام QGIS وArcGIS / ArcMap.",
    },
    tags: ["Mud logging", "QGIS", "ArcGIS / ArcMap"],
  },
];

export const experience: {
  role: Localized;
  org: Localized;
  period: Localized;
  description: Localized;
  bullet: { en: string; ar: string }[];
}[] = [
  {
    role: { en: "Mud Logger", ar: "مسجّل بيانات آبار النفط والغاز" },
    org: { en: "Nizwa Energy", ar: "شركة نزوى للطاقة" },
    period: { en: "Jun 2026 — Present", ar: "يونيو ٢٠٢٦ — حتى الآن" },
    description: {
      en: "Wellsite geology and operational data monitoring.",
      ar: "الجيولوجيا الميدانية ومراقبة البيانات التشغيلية.",
    },
    bullet: [
      {
        en: "Monitor drilling parameters and lithological rock cuttings.",
        ar: "مراقبة معلمات الحفر ووصف الفتات الصخري.",
      },
      {
        en: "Track hydrocarbon gas readings, calculate lag time and prepare daily reports.",
        ar: "متابعة قراءات الغازات وحساب زمن التأخر وإعداد التقارير اليومية.",
      },
      {
        en: "Maintain records with attention to HSE procedures.",
        ar: "توثيق البيانات مع الالتزام بإجراءات الصحة والسلامة والبيئة.",
      },
    ],
  },
  {
    role: {
      en: "Administrative & Financial Data Officer",
      ar: "مسؤول البيانات الإدارية والمالية",
    },
    org: { en: "Ishraqat Amal", ar: "إشراقة أمل" },
    period: { en: "2025", ar: "٢٠٢٥" },
    description: {
      en: "Structured administrative data and reporting.",
      ar: "تنظيم البيانات الإدارية وإعداد التقارير.",
    },
    bullet: [
      {
        en: "Maintained administrative and financial records and supported data accuracy.",
        ar: "تنظيم السجلات الإدارية والمالية والتحقق من دقتها.",
      },
      {
        en: "Prepared correspondence and concise reports for operational workflows.",
        ar: "إعداد المراسلات والتقارير الموجزة لدعم سير العمل.",
      },
    ],
  },
  {
    role: { en: "Digital Projects Coordinator", ar: "منسّق المشاريع الرقمية" },
    org: { en: "Sultan Qaboos University", ar: "جامعة السلطان قابوس" },
    period: { en: "2024", ar: "٢٠٢٤" },
    description: {
      en: "Digital coordination and institutional visual communication.",
      ar: "تنسيق المبادرات الرقمية والتواصل البصري المؤسسي.",
    },
    bullet: [
      {
        en: "Tracked assignments, schedules and project documentation.",
        ar: "متابعة المهام والجداول الزمنية ووثائق المشاريع.",
      },
      {
        en: "Created 10+ visual materials for educational and institutional initiatives.",
        ar: "إعداد أكثر من ١٠ مواد بصرية للمبادرات التعليمية والمؤسسية.",
      },
    ],
  },
];

export const education = {
  degree: {
    en: "Bachelor of Science in Earth Sciences (Geology)",
    ar: "بكالوريوس العلوم في علوم الأرض (الجيولوجيا)",
  },
  school: { en: "Sultan Qaboos University", ar: "جامعة السلطان قابوس" },
  graduation: { en: "February 2026", ar: "فبراير ٢٠٢٦" },
  focus: {
    en: "Geological mapping, spatial analysis, data interpretation and computer applications.",
    ar: "الخرائط الجيولوجية والتحليل المكاني وتفسير البيانات والتطبيقات الحاسوبية.",
  },
};

/** Visual work only: supplied original photographs and AQ personal identity. */
export const projects: {
  id: string;
  category: Localized;
  title: Localized;
  description: Localized;
  image: string;
  meta: Localized;
}[] = [
  {
    id: "identity",
    category: { en: "Visual identity", ar: "الهوية البصرية" },
    title: { en: "The AQ identity", ar: "الهوية البصرية AQ" },
    description: {
      en: "A personal identity exploring the relationship between earth sciences, spatial structure and contemporary design.",
      ar: "هوية شخصية تستكشف العلاقة بين علوم الأرض والبنية المكانية والتصميم المعاصر.",
    },
    image: "/images/monogram-identity.webp",
    meta: { en: "Personal visual study", ar: "مشروع هوية شخصية" },
  },
  {
    id: "portraits",
    category: { en: "Photography", ar: "التصوير الفوتوغرافي" },
    title: { en: "Portrait archive", ar: "أرشيف الصور الشخصية" },
    description: {
      en: "A curated selection of portrait photography from the supplied personal archive.",
      ar: "مختارات منتقاة من التصوير الشخصي ضمن الأرشيف المصوّر المرفق.",
    },
    image: "/images/portrait-editorial.webp",
    meta: { en: "Original personal archive", ar: "الأرشيف الشخصي الأصلي" },
  },
];

export const gallery: { image: string; alt: Localized; shape?: string }[] = [
  {
    image: "/images/portrait-event.webp",
    alt: { en: "Personal event portrait", ar: "صورة شخصية في مناسبة" },
    shape: "portrait",
  },
  {
    image: "/images/brand-identity.webp",
    alt: { en: "AQ brand identity artwork", ar: "لوحة الهوية البصرية AQ" },
  },
  {
    image: "/images/portrait-graduation.webp",
    alt: {
      en: "Personal graduation portrait",
      ar: "صورة شخصية بمناسبة التخرج",
    },
    shape: "portrait",
  },
  {
    image: "/images/monogram-identity.webp",
    alt: { en: "AQ visual identity", ar: "هوية AQ البصرية" },
  },
];

export const digitalProjects: {
  id: string; title: Localized; category: Localized; description: Localized;
  image: string; url: string; source: string; highlights: Localized[];
  tools: string[]; note: Localized;
}[] = [
  {
    id: "gis", title: { en: "Geological GIS Explorer — Oman", ar: "مستكشف جيولوجيا عُمان ونظم المعلومات الجغرافية" },
    category: { en: "Spatial data / Research", ar: "البيانات المكانية / البحث" },
    description: { en: "A bilingual research and mapping workbench that organizes Oman's geological history, stratigraphy and petroleum context alongside practical spatial analysis.", ar: "منصة ثنائية اللغة تجمع تاريخ عُمان الجيولوجي وطبقاتها وسياق البترول مع أدوات التحليل المكاني." },
    image: "/images/projects/gis-explorer.webp",
    url: "https://abdulrahmanalqasmi.github.io/Geological-GIS-Explorer-Oman/",
    source: "https://github.com/ABDULRAHMANALQASMI/Geological-GIS-Explorer-Oman",
    highlights: [
      { en: "Spatial imports: GeoJSON, KML, CSV, Shapefile", ar: "استيراد بيانات GeoJSON وKML وCSV وShapefile" },
      { en: "Measurement, polygon intersection and cited geological catalog", ar: "القياس وتقاطع المضلعات وفهرس جيولوجي موثّق" }
    ],
    tools: ["GIS", "JavaScript", "GeoJSON", "Turf.js"],
    note: { en: "Research prototype; dated public sources, not an authoritative live register.", ar: "نموذج بحثي بمصادر عامة مؤرخة، وليس سجلًا رسميًا مباشرًا." }
  },
  {
    id: "mudlog", title: { en: "Mudlog Intelligence Studio", ar: "استوديو ذكاء تسجيل بيانات الآبار" },
    category: { en: "Data products / Learning", ar: "منتجات البيانات / التعلّم" },
    description: { en: "A bilingual interactive simulator for exploring drilling parameters, gas readings, lithology, training reports and operational data workflows.", ar: "محاكٍ تفاعلي ثنائي اللغة لاستكشاف معلمات الحفر وقراءات الغاز والليثولوجيا والتقارير التدريبية وسير البيانات التشغيلية." },
    image: "/images/projects/mudlog-studio.webp",
    url: "https://abdulrahmanalqasmi.github.io/mudlogging-intelligence-dashboard/",
    source: "https://github.com/ABDULRAHMANALQASMI/mudlogging-intelligence-dashboard",
    highlights: [
      { en: "14 integrated pages and 8 educational calculators", ar: "١٤ صفحة متكاملة و٨ حاسبات تعليمية" },
      { en: "Reproducible simulation, charts and CSV export", ar: "محاكاة قابلة للتكرار ورسوم بيانية وتصدير CSV" }
    ],
    tools: ["TypeScript", "Data visualization", "CSV", "IndexedDB"],
    note: { en: "Training only. Uses synthetic well data; not an operational or safety system.", ar: "للتدريب فقط، ببيانات آبار اصطناعية؛ ليس نظام تشغيل أو سلامة." }
  },
];

export type Certificate = {
  id: number;
  title: Localized;
  issuer: Localized;
  category: CertificateCategory;
  image: string;
  preview?: string;
  year?: string;
  note?: Localized;
};
/** The health cash form (archive #1) and HSE passport containing ID/QR (archive #12) are intentionally excluded. */
export const certificates: Certificate[] = [
  {
    id: 23,
    title: { en: "Overview of AI", ar: "نظرة عامة على الذكاء الاصطناعي" },
    issuer: { en: "Huawei ICT Academy · Course completion", ar: "أكاديمية هواوي لتقنية المعلومات والاتصالات · إتمام دورة" },
    category: "tech",
    year: "2026",
    image: "/certificates/certificate-23.webp",
    note: { en: "Issued 6 December 2026. Course completion, not Huawei professional certification; verification details withheld for privacy.", ar: "صدرت في ٦ ديسمبر ٢٠٢٦. شهادة إتمام دورة وليست اعتماد هواوي المهني؛ حُجبت بيانات التحقق حفاظًا على الخصوصية." },
  },
  {
    id: 2,
    title: { en: "Elements of AI", ar: "عناصر الذكاء الاصطناعي" },
    issuer: {
      en: "University of Helsinki / Reaktor",
      ar: "جامعة هلسنكي / Reaktor",
    },
    category: "tech",
    year: "2021",
    image: "/certificates/certificate-02.webp",
  },
  {
    id: 16,
    title: {
      en: "Introduction to Cybersecurity",
      ar: "مقدمة في الأمن السيبراني",
    },
    issuer: { en: "Cisco Networking Academy", ar: "أكاديمية سيسكو للشبكات" },
    category: "tech",
    year: "2021",
    image: "/certificates/certificate-16.webp",
  },
  {
    id: 14,
    title: { en: "Youth Hackathon 2024", ar: "هاكاثون الشباب ٢٠٢٤" },
    issuer: { en: "UNESCO · Participation", ar: "اليونسكو · مشاركة" },
    category: "tech",
    year: "2024",
    image: "/certificates/certificate-14.webp",
  },
  {
    id: 3,
    title: {
      en: "Geological outreach recognition",
      ar: "تقدير للمشاركة في نشر الوعي الجيولوجي",
    },
    issuer: {
      en: "Oman Geological Society",
      ar: "الجمعية الجيولوجية العُمانية",
    },
    category: "geology",
    year: "2025",
    image: "/certificates/certificate-03.webp",
  },
  {
    id: 22,
    title: { en: "Next Generation Course", ar: "برنامج الجيل القادم" },
    issuer: { en: "Outward Bound Oman", ar: "تحدي عُمان" },
    category: "leadership",
    image: "/certificates/certificate-22.webp",
    preview: "/certificate-previews/certificate-22.webp",
  },
  {
    id: 4,
    title: {
      en: "Injaz Oman — Recognition",
      ar: "إنجاز عُمان — شهادة شكر وتقدير",
    },
    issuer: { en: "Injaz Oman", ar: "إنجاز عُمان" },
    category: "leadership",
    image: "/certificates/certificate-04.webp",
  },
  {
    id: 5,
    title: {
      en: "Geology Group — Recognition",
      ar: "جماعة الجيولوجيا — شهادة تقدير",
    },
    issuer: { en: "University activities", ar: "الأنشطة الجامعية" },
    category: "geology",
    image: "/certificates/certificate-05.webp",
    preview: "/certificate-previews/certificate-05.webp",
  },
  {
    id: 6,
    title: {
      en: "College of Agricultural & Marine Sciences — Recognition",
      ar: "جماعة كلية الزراعة — شهادة تقدير",
    },
    issuer: { en: "University activities", ar: "الأنشطة الجامعية" },
    category: "community",
    image: "/certificates/certificate-06.webp",
    preview: "/certificate-previews/certificate-06.webp",
  },
  {
    id: 7,
    title: {
      en: "Taawon Volunteering — Participation",
      ar: "تعاون للتطوع — شهادة مشاركة",
    },
    issuer: { en: "Community initiative", ar: "مبادرة مجتمعية" },
    category: "community",
    image: "/certificates/certificate-07.webp",
    preview: "/certificate-previews/certificate-07.webp",
  },
  {
    id: 8,
    title: {
      en: "Mathematics Group — Recognition",
      ar: "جماعة الرياضيات — شهادة تقدير",
    },
    issuer: { en: "University activities", ar: "الأنشطة الجامعية" },
    category: "community",
    image: "/certificates/certificate-08.webp",
  },
  {
    id: 9,
    title: {
      en: "Voice of Society — Appreciation",
      ar: "صوت المجتمع — شهادة مشاركة",
    },
    issuer: { en: "Community initiative", ar: "مبادرة مجتمعية" },
    category: "community",
    image: "/certificates/certificate-09.webp",
    preview: "/certificate-previews/certificate-09.webp",
  },
  {
    id: 10,
    title: { en: "Financial Awareness", ar: "الوعي المالي للمبتدئين" },
    issuer: { en: "Training course", ar: "دورة تدريبية" },
    category: "learning",
    year: "2022",
    image: "/certificates/certificate-10.webp",
  },
  {
    id: 11,
    title: { en: "Campus Treasure 6", ar: "كنز في الجامعة ٦" },
    issuer: { en: "University activity", ar: "نشاط جامعي" },
    category: "community",
    image: "/certificates/certificate-11.webp",
    preview: "/certificate-previews/certificate-11.webp",
  },
  {
    id: 13,
    title: { en: "Campus Treasure 5", ar: "كنز في الجامعة ٥" },
    issuer: { en: "University activity", ar: "نشاط جامعي" },
    category: "community",
    image: "/certificates/certificate-13.webp",
    preview: "/certificate-previews/certificate-13.webp",
  },
  {
    id: 15,
    title: { en: "Voice of Society 2", ar: "صوت المجتمع ٢" },
    issuer: { en: "Community initiative", ar: "مبادرة مجتمعية" },
    category: "community",
    image: "/certificates/certificate-15.webp",
    preview: "/certificate-previews/certificate-15.webp",
  },
  {
    id: 17,
    title: { en: "Ottoman Archives Workshop", ar: "ورشة الأرشيف العثماني" },
    issuer: { en: "Workshop participation", ar: "مشاركة في ورشة" },
    category: "learning",
    image: "/certificates/certificate-17.webp",
    preview: "/certificate-previews/certificate-17.webp",
  },
  {
    id: 18,
    title: { en: "Spanish Language Workshop", ar: "ورشة اللغة الإسبانية" },
    issuer: { en: "Workshop participation", ar: "مشاركة في ورشة" },
    category: "learning",
    image: "/certificates/certificate-18.webp",
  },
  {
    id: 19,
    title: { en: "ETS — University Activity", ar: "ETS — نشاط جامعي" },
    issuer: { en: "University activities", ar: "الأنشطة الجامعية" },
    category: "community",
    image: "/certificates/certificate-19.webp",
    preview: "/certificate-previews/certificate-19.webp",
  },
  {
    id: 20,
    title: {
      en: "Majors Fair — Organizing",
      ar: "معرض التخصصات — المشاركة في التنظيم",
    },
    issuer: { en: "Career Guidance Center", ar: "مركز التوجيه الوظيفي" },
    category: "leadership",
    year: "2022",
    image: "/certificates/certificate-20.webp",
  },
  {
    id: 21,
    title: {
      en: "4000 English Vocabulary Words — Level 1",
      ar: "٤٠٠٠ كلمة إنجليزية أساسية — المستوى الأول",
    },
    issuer: { en: "Course completion", ar: "إتمام دورة" },
    category: "learning",
    year: "2021",
    image: "/certificates/certificate-21.webp",
  },
];
