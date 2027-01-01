"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { usePortfolioMotion } from "./usePortfolioMotion";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  Mail,
  Phone,
  Linkedin,
  Menu,
  X,
  Check,
  Search,
  FileText,
  Database,
  CalendarCheck,
  Compass,
  GraduationCap,
  Globe2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Pause,
  Play,
  Layers3,
} from "lucide-react";
import {
  identity,
  expertise,
  experience,
  education,
  certificates,
  projects,
  digitalProjects,
  gallery,
  type Locale,
  type CertificateCategory,
} from "../data/portfolio";

const copy = {
  ar: {
    nav: ["المشاريع", "نبذة", "المهارات", "الخبرات", "الأعمال", "الشهادات", "التواصل"],
    label: "العمليات · البيانات · المشاريع الرقمية",
    name: "عبدالرحمن محمد",
    surname: "القاسمي",
    hero: "من البيانات إلى\nأثرٍ واضح.",
    intro:
      "أجمع بين الدقة العلمية ومراقبة البيانات التشغيلية وتنظيم السجلات وتنسيق المشاريع الرقمية، لتحويل المعلومات إلى أدوات وتقارير واضحة وقابلة للاستخدام.",
    cv: "تحميل السيرة العربية",
    explore: "استعرض مشاريعي",
    location: "صحم / مسقط، سلطنة عُمان",
    portrait: "صورة عبدالرحمن القاسمي",
    profile: "ملف مهني",
    focus: "توجّه مهني",
    focusText: "العمليات والبيانات والمشاريع الرقمية",
    supporting: "خبرة داعمة في البيانات والجيولوجيا والتواصل البصري",
    aboutLabel: "٠٢ / نبذة مهنية",
    about: "التنظيم أساس العمل الجيد.",
    aboutText:
      "أعمل عند تقاطع العمليات والبيانات والتقنية. اكتسبت خبرة في السجلات الإدارية والمالية لدى إشراقة أمل، وتنسيق المشاريع الرقمية في جامعة السلطان قابوس، وأعمل حاليًا في مراقبة بيانات الآبار لدى شركة نزوى للطاقة. أستخدم خلفيتي العلمية والتواصل البصري لبناء حلول واضحة ومنظمة.",
    facts: ["سجلات دقيقة", "متابعة منظّمة", "تقارير واضحة"],
    skillsLabel: "٠٣ / مجالات المساهمة",
    skills: "ما أقدّمه لفريق العمل.",
    skillsSub: "مهارات تستند إلى الخبرات المسجّلة والتعلّم والتطبيق.",
    expLabel: "٠٤ / الخبرات",
    exp: "خبرة متنوّعة. قيمة مشتركة.",
    expSub:
      "العمل الحالي في قطاع الطاقة، ثم الخبرات الإدارية والرقمية.",
    related: "الخبرات الإدارية والرقمية",
    current: "العمل الحالي · قطاع الطاقة",
    edu: "المؤهل العلمي",
    credsLabel: "٠٦ / التعليم والتطوير",
    creds: "معرفة تتّسع مع التجربة.",
    certs: "الشهادات والمشاركات",
    certSub:
      "تدريب وتقدير ومشاركات من الأرشيف الشخصي. شهادة المشاركة لا تعني اعتمادًا مهنيًا.",
    all: "الكل",
    tech: "التقنية",
    geology: "الجيولوجيا",
    leadership: "القيادة والتنظيم",
    community: "المجتمع",
    learning: "التعلّم",
    search: "ابحث في الشهادات",
    results: "نتيجة",
    empty: "لا توجد شهادات تطابق البحث.",
    more: "عرض جميع النتائج",
    less: "عرض أقل",
    view: "معاينة الشهادة",
    close: "إغلاق المعاينة",
    prev: "الشهادة السابقة",
    next: "الشهادة التالية",
    original: "فتح الصورة الأصلية",
    workLabel: "٠٥ / مساحة إبداعية",
    work: "جانب آخر من الحكاية.",
    workSub: "هوية بصرية وتصوير من الأرشيف الشخصي، إلى جانب المسار المهني.",
    contactLabel: "٠٧ / لنتواصل",
    contact: "لنبدأ حديثًا مهنيًا.",
    contactText:
      "أرحّب بالتواصل بشأن فرص العمليات والبيانات والتقنية والإدارة وتنسيق المشاريع، والتعاون الإبداعي.",
    email: "البريد الإلكتروني",
    phone: "الهاتف",
    cvTitle: "السيرة الذاتية",
    cvSub: "نسختان بالعربية والإنجليزية",
    cvAR: "العربية",
    cvEN: "English",
    rights: "عبدالرحمن القاسمي",
    top: "للأعلى",
    skip: "تجاوز إلى المحتوى",
    menu: "فتح القائمة",
    closeMenu: "إغلاق القائمة",
    help: "استخدم السهمين للتنقل أو Escape للإغلاق.",
  },
  en: {
    nav: [
      "Projects",
      "About",
      "Capabilities",
      "Experience",
      "Creative work",
      "Credentials",
      "Contact",
    ],
    label: "OPERATIONS · DATA · DIGITAL PROJECTS",
    name: "Abdulrahman",
    surname: "Al-Qasmi",
    hero: "From data to\nclear impact.",
    intro:
      "I bring scientific precision, operational data monitoring, recordkeeping and digital project coordination together to turn information into useful tools and clear reporting.",
    cv: "Download English CV",
    explore: "Explore my projects",
    location: "Saham / Muscat, Sultanate of Oman",
    portrait: "Portrait of Abdulrahman Al-Qasmi",
    profile: "PROFESSIONAL PROFILE",
    focus: "CAREER DIRECTION",
    focusText: "Operations, data & digital projects",
    supporting: "Supported by data, geology and visual communication",
    aboutLabel: "02 / PROFESSIONAL PROFILE",
    about: "Good work starts with structure.",
    aboutText:
      "I work at the intersection of operations, data and technology. My experience spans administrative and financial records at Ishraqat Amal, digital project coordination at Sultan Qaboos University and current wellsite data monitoring at Nizwa Energy. I combine scientific training with visual communication to build clear, structured solutions.",
    facts: ["Accurate records", "Organized follow-up", "Clear reporting"],
    skillsLabel: "03 / CAPABILITIES",
    skills: "What I bring to a team.",
    skillsSub:
      "Capabilities grounded in recorded experience, learning and practice.",
    expLabel: "04 / EXPERIENCE",
    exp: "Different settings. Shared purpose.",
    expSub:
      "My current energy-sector role, followed by administrative and digital experience.",
    related: "ADMINISTRATIVE & DIGITAL EXPERIENCE",
    current: "CURRENT ROLE · ENERGY SECTOR",
    edu: "EDUCATION",
    credsLabel: "06 / EDUCATION & DEVELOPMENT",
    creds: "A foundation. Always growing.",
    certs: "Certificates & participation",
    certSub:
      "Training, recognition and participation from my personal archive. Participation certificates do not imply professional accreditation.",
    all: "All",
    tech: "Technology",
    geology: "Geology",
    leadership: "Leadership & organizing",
    community: "Community",
    learning: "Learning",
    search: "Search certificates",
    results: "results",
    empty: "No certificates match your search.",
    more: "Show all results",
    less: "Show fewer",
    view: "Preview certificate",
    close: "Close preview",
    prev: "Previous certificate",
    next: "Next certificate",
    original: "Open original image",
    workLabel: "05 / CREATIVE PRACTICE",
    work: "Another side of the story.",
    workSub:
      "Personal visual identity and photography alongside my professional career.",
    contactLabel: "07 / CONNECT",
    contact: "Let’s start a professional conversation.",
    contactText:
      "I welcome opportunities across operations, data, technology, administration and digital project coordination, as well as creative collaboration.",
    email: "Email",
    phone: "Phone",
    cvTitle: "Curriculum vitae",
    cvSub: "Available in Arabic and English",
    cvAR: "العربية",
    cvEN: "English",
    rights: "Abdulrahman Al-Qasmi",
    top: "Back to top",
    skip: "Skip to content",
    menu: "Open menu",
    closeMenu: "Close menu",
    help: "Use arrow keys to browse or Escape to close.",
  },
};
const anchors = [
  "projects",
  "about",
  "capabilities",
  "experience",
  "work",
  "credentials",
  "contact",
];
const categories: Array<"all" | CertificateCategory> = [
  "all",
  "tech",
  "leadership",
  "learning",
  "community",
  "geology",
];
const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH || ""}${path}`;
const icons = [FileText, Database, CalendarCheck, Compass];

export default function Portfolio() {
  const [locale, setLocale] = useState<Locale>("ar");
  const portfolio = useRef<HTMLDivElement>(null);
  const [motionEnabled, setMotionEnabled] = useState(true);
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setSystemReducedMotion(preference.matches);
    change();
    preference.addEventListener("change", change);
    try { if (localStorage.getItem("aq-motion") === "off") setMotionEnabled(false); } catch {}
    return () => preference.removeEventListener("change", change);
  }, []);
  function toggleMotion() {
    setMotionEnabled(previous => {
      try { localStorage.setItem("aq-motion", previous ? "off" : "on"); } catch {}
      return !previous;
    });
  }
  usePortfolioMotion(portfolio, motionEnabled && !systemReducedMotion);
  const [menu, setMenu] = useState(false);
  const [category, setCategory] = useState<"all" | CertificateCategory>("all");
  const [query, setQuery] = useState("");
  const [expanded, setExpanded] = useState(false);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const selected = certificates.find((c) => c.id === selectedId);
  const t = copy[locale];
  const filtered = useMemo(
    () =>
      certificates.filter(
        (c) =>
          (category === "all" || c.category === category) &&
          `${c.title.ar} ${c.title.en} ${c.issuer.ar} ${c.issuer.en}`
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
      ),
    [category, query],
  );
  const visible = expanded ? filtered : filtered.slice(0, 3);
  useEffect(() => {
    const param = new URLSearchParams(location.search).get("lang");
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("aq-locale");
    } catch {}
    if (param === "ar" || param === "en") setLocale(param);
    else if (saved === "ar" || saved === "en") setLocale(saved);
  }, []);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
    document.title =
      locale === "ar"
        ? "عبدالرحمن القاسمي | العمليات والبيانات والمشاريع الرقمية"
        : "Abdulrahman Al-Qasmi | Operations · Data · Digital Projects";
    try {
      localStorage.setItem("aq-locale", locale);
    } catch {}
  }, [locale]);
  useEffect(() => {
    if (selectedId === null) return;
    const el = dialog.current;
    if (!el) return;
    if (!el.open) el.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [selectedId]);
  function close() {
    dialog.current?.close();
    setSelectedId(null);
    opener.current?.focus();
  }
  function navigate(step: number) {
    if (!selected) return;
    const i = filtered.findIndex((c) => c.id === selected.id);
    setSelectedId(filtered[(i + step + filtered.length) % filtered.length].id);
  }
  function toggle() {
    const next = locale === "ar" ? "en" : "ar";
    setLocale(next);
    setMenu(false);
    const u = new URL(location.href);
    u.searchParams.set("lang", next);
    history.replaceState(null, "", u);
  }
  return (
    <div className="portfolio aq-motion" ref={portfolio}>
      <div className="ambient-stage" aria-hidden="true"><i/><i/><i/></div>
      <div className="scroll-progress" aria-hidden="true"><i/></div>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header className="header">
        <div className="header-inner wrap">
          <a className="brand" href="#home" aria-label={t.rights}>
            <span dir="ltr">
              AQ<span className="brand-dot">.</span>
            </span>
            <span className="brand-small" dir="ltr">
              ABDULRAHMAN
              <br />
              AL-QASMI
            </span>
          </a>
          <nav
            id="navigation"
            className={menu ? "navigation is-open" : "navigation"}
            aria-label={locale === "ar" ? "التنقل الرئيسي" : "Main navigation"}
          >
            {anchors.map((a, i) => (
              <a href={`#${a}`} key={a} onClick={() => setMenu(false)}>
                {t.nav[i]}
              </a>
            ))}
          </nav>
          <div className="header-controls">
            <button
              className="motion-toggle"
              onClick={toggleMotion}
              disabled={systemReducedMotion}
              aria-pressed={motionEnabled && !systemReducedMotion}
              aria-label={locale === "ar" ? "الحركة والمؤثرات" : "Motion effects"}
              title={locale === "ar" ? "تشغيل أو إيقاف المؤثرات" : "Toggle motion effects"}
            >
              {motionEnabled && !systemReducedMotion ? <Pause size={15} /> : <Play size={15} />}
              <span>{locale === "ar" ? "الحركة" : "Motion"}</span>
            </button>
            <button
              className="language"
              onClick={toggle}
              lang={locale === "ar" ? "en" : "ar"}
            >
              <Globe2 size={16} />
              {locale === "ar" ? "English" : "العربية"}
            </button>
            <button
              className="menu-button"
              aria-label={menu ? t.closeMenu : t.menu}
              aria-expanded={menu}
              aria-controls="navigation"
              onClick={() => setMenu(!menu)}
            >
              {menu ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      <main id="main" tabIndex={-1}>
        <section id="home" className="hero wrap">
          <div className="hero-orbit" aria-hidden="true"><i/><i/><i/><span>AQ.</span></div>
          <div className="hero-copy">
            <div className="edition-pill" dir="ltr"><Sparkles size={14}/><span>AQ / MOTION EDITION</span><b>2027</b></div>
            <p className="eyebrow">
              <span />
              {t.label}
            </p>
            <h1 className="hero-name">
              {t.name} <strong>{t.surname}</strong>
            </h1>
            <p className="hero-statement">
              {t.hero.split("\n").map((line, i) => (
                <span key={line} className={i ? "accent" : ""}>
                  {line}
                </span>
              ))}
            </p>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                {t.explore}
                <ArrowUpRight size={18} />
              </a>
              <a className="button outline" href={asset(identity.cv[locale])} download>
                <Download size={18} />
                {t.cv}
              </a>
            </div>
            <div className="hero-proof">
              <span><strong>02</strong>{locale === "ar" ? "مشروعان رقميان" : "Digital projects"}</span>
              <span><strong>21</strong>{locale === "ar" ? "شهادة ومشاركة" : "Credentials"}</span>
              <span><strong>SQU</strong>{locale === "ar" ? "بكالوريوس العلوم" : "BSc graduate"}</span>
            </div>
            <p className="location">
              <span className="location-dot" />
              {t.location}
            </p>
          </div>
          <div className="portrait-composition" data-depth>
            <div className="portrait-glow" aria-hidden="true"/>
            <div className="portrait-orbit" aria-hidden="true"><i/><i/><i/></div>
            <div className="portrait-card">
            <div className="portrait-rule" aria-hidden="true" />
            <div className="portrait">
              <img
                src={asset(identity.portrait)}
                alt={t.portrait}
                width="800"
                height="1000"
                fetchPriority="high"
              />
              <span className="portrait-index" dir="ltr">
                AQ / 01
              </span>
            </div>
            <div className="portrait-bottom">
              <span>{t.profile}</span>
              <span dir="ltr">OMAN — 2027</span>
            </div>
            <div className="portrait-stamp" aria-hidden="true">
              AQ<span>.</span>
            </div>
            </div>
            <div className="floating-card floating-location">
              <span className="floating-icon"><Compass size={21}/></span>
              <span><small>{locale === "ar" ? "عُمان" : "SULTANATE OF OMAN"}</small><strong>{locale === "ar" ? "صحم · مسقط" : "Saham · Muscat"}</strong></span>
            </div>
            <div className="floating-card floating-discipline">
              <span className="floating-icon"><Layers3 size={21}/></span>
              <span><small>{locale === "ar" ? "مجالات العمل" : "MULTIDISCIPLINARY"}</small><strong>{locale === "ar" ? "بيانات · تصميم · عمليات" : "Data · Design · Operations"}</strong></span>
            </div>
          </div>
          <a className="hero-scroll" href="#projects"><span>{locale === "ar" ? "استكشف أعمالي" : "Scroll to explore"}</span><ArrowDown size={18}/></a>
        </section>
        <div className="focus-strip">
          <div className="wrap focus-inner">
            <span className="eyebrow">{t.focus}</span>
            <strong>{t.focusText}</strong>
            <span>{t.supporting}</span>
            <a href="#about" aria-label={t.nav[1]}>
              <ArrowDown size={22} />
            </a>
          </div>
        </div>
        <section id="projects" className="section wrap featured-projects">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">{locale === "ar" ? "٠١ / مشاريع مختارة" : "01 / SELECTED PROJECTS"}</p>
              <h2>{locale === "ar" ? "أفكار تتحوّل إلى أدوات." : "Ideas turned into useful tools."}</h2>
            </div>
            <p>{locale === "ar" ? "تطبيقات عملية للبيانات والتحليل والتجربة الرقمية. شاهد ما يمكن أن أقدّمه." : "Practical explorations in data, analysis and digital products. Explore the work behind the profile."}</p>
          </div>
          <div className="featured-grid">
            {digitalProjects.map((p, index) => (
              <article className={"feature-card feature-" + p.id} key={p.id} data-reveal>
                <a href={p.url} target="_blank" rel="noreferrer" className="feature-image" aria-label={p.title[locale]} data-depth>
                  <div className="project-index" aria-hidden="true" dir="ltr">0{index + 1} / PROJECT</div>
                  <div className="preview-chrome" aria-hidden="true"><i/><i/><i/><span>{p.id === "gis" ? "GEO//OMAN" : "MUDLOG / STUDIO"}</span></div>
                  <img src={asset(p.image)} alt={p.title[locale]} width="1100" height="688" loading="lazy"/>
                </a>
                <div className="feature-copy">
                  <div className="feature-status"><span/>{locale === "ar" ? "مشروع تفاعلي" : "INTERACTIVE PROJECT"}</div>
                  <p className="eyebrow">{p.category[locale]}</p>
                  <h3>{p.title[locale]}</h3>
                  <p>{p.description[locale]}</p>
                  <ul>{p.highlights.map(h => <li key={h.en}><Check size={16}/>{h[locale]}</li>)}</ul>
                  <div className="feature-tags">{p.tools.map(tool => <span key={tool} dir="ltr">{tool}</span>)}</div>
                  <p className="feature-note">{p.note[locale]}</p>
                  <div className="feature-actions">
                    <a className="button primary" href={p.url} target="_blank" rel="noreferrer">{locale === "ar" ? "جرّب المشروع" : "Live project"} <ArrowUpRight size={16}/></a>
                    <a className="text-link" href={p.source} target="_blank" rel="noreferrer">{locale === "ar" ? "الكود والمصادر" : "Source & docs"} <ArrowUpRight size={16}/></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="section wrap about" data-reveal>
          <div>
            <p className="eyebrow">{t.aboutLabel}</p>
            <h2>{t.about}</h2>
          </div>
          <div>
            <p className="large-copy">{t.aboutText}</p>
            <div className="principles">
              {t.facts.map((x) => (
                <span key={x}>
                  <Check size={16} />
                  {x}
                </span>
              ))}
            </div>
            <div className="about-education" data-depth>
              <GraduationCap size={23} />
              <div>
                <strong>{education.degree[locale]}</strong>
                <span>
                  {education.school[locale]} · {education.graduation[locale]}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section id="capabilities" className="section capabilities">
          <div className="wrap">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">{t.skillsLabel}</p>
                <h2>{t.skills}</h2>
              </div>
              <p>{t.skillsSub}</p>
            </div>
            <div className="skills-grid">
              {expertise.map((e, i) => {
                const Icon = icons[i];
                return (
                  <article className="skill" key={e.id} data-reveal>
                    <div className="skill-top">
                      <Icon size={25} />
                      <span dir="ltr">/{e.id}</span>
                    </div>
                    <h3>{e.title[locale]}</h3>
                    <p>{e.description[locale]}</p>
                    <div className="tags">
                      {e.tags.map((tag) => (
                        <span key={tag} dir="ltr">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
        <section id="experience" className="section wrap">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">{t.expLabel}</p>
              <h2>{t.exp}</h2>
            </div>
            <p>{t.expSub}</p>
          </div>
          <div className="experience-layout">
            <aside>
              <span className="section-number" aria-hidden="true">
                04
              </span>
              <p>{t.label}</p>
            </aside>
            <div className="jobs">
              {experience.map((job, i) => (
                <article className="job" key={job.role.en} data-reveal>
                  <p className="job-kind">
                    {i === 0 ? t.current : i === 1 ? t.related : ""}
                  </p>
                  <div className="job-heading">
                    <div>
                      <p className="job-org">{job.org[locale]}</p>
                      <h3>{job.role[locale]}</h3>
                    </div>
                    <span className="period">{job.period[locale]}</span>
                  </div>
                  <p>{job.description[locale]}</p>
                  <ul>
                    {job.bullet.map((b) => (
                      <li key={b.en}>{b[locale]}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section id="work" className="section wrap">
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">{t.workLabel}</p>
              <h2>{t.work}</h2>
            </div>
            <p>{t.workSub}</p>
          </div>
          <div className="work-grid">
            {projects.map((p) => (
              <article className="work" key={p.id} data-reveal>
                <a
                  href={asset(p.image)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.title[locale]} · ${t.original}`}
                  data-depth
                >
                  <img
                    src={asset(p.image)}
                    alt={p.title[locale]}
                    width="800"
                    height="600"
                    loading="lazy"
                  />
                  <span>
                    <ArrowUpRight size={24} />
                  </span>
                </a>
                <p className="eyebrow">
                  {p.category[locale]} / {p.meta[locale]}
                </p>
                <h3>{p.title[locale]}</h3>
                <p>{p.description[locale]}</p>
              </article>
            ))}
          </div>
          <div className="archive">
            {gallery.map((g) => (
              <a
                href={asset(g.image)}
                key={g.image}
                target="_blank"
                rel="noreferrer"
                aria-label={`${g.alt[locale]} · ${t.original}`}
              >
                <img
                  src={asset(g.image)}
                  alt={g.alt[locale]}
                  width="400"
                  height="400"
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        </section>
        <section id="credentials" className="section credentials">
          <div className="wrap">
            <div className="section-heading" data-reveal>
              <div>
                <p className="eyebrow">{t.credsLabel}</p>
                <h2>{t.creds}</h2>
              </div>
            </div>
            <article className="education" data-reveal>
              <div className="education-icon">
                <GraduationCap size={36} />
              </div>
              <div>
                <p className="eyebrow">{t.edu}</p>
                <h3>{education.degree[locale]}</h3>
                <p>
                  {education.school[locale]} · {education.graduation[locale]}
                </p>
                <p>{education.focus[locale]}</p>
              </div>
              <span className="education-monogram" aria-hidden="true">
                SQU
              </span>
            </article>
            <div className="cert-heading" data-reveal>
              <div>
                <h3>{t.certs}</h3>
                <p>{t.certSub}</p>
              </div>
              <label className="search">
                <Search size={18} />
                <span className="sr-only">{t.search}</span>
                <input
                  type="search"
                  value={query}
                  placeholder={t.search}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setExpanded(false);
                  }}
                />
              </label>
            </div>
            <div className="filters" role="group" aria-label={t.certs}>
              {categories.map((cat) => (
                <button
                  key={cat}
                  aria-pressed={category === cat}
                  onClick={() => {
                    setCategory(cat);
                    setExpanded(false);
                  }}
                >
                  {t[cat]}
                </button>
              ))}
            </div>
            <p className="result-count" role="status">
              {filtered.length} {t.results}
            </p>
            <div className="cert-grid">
              {visible.map((c) => (
                <button
                  className="certificate"
                  key={c.id}
                  onClick={(e) => {
                    opener.current = e.currentTarget;
                    setSelectedId(c.id);
                  }}
                  aria-label={`${t.view}: ${c.title[locale]}`}
                >
                  <span className="certificate-image">
                    <img
                      src={asset(c.preview || c.image)}
                      alt=""
                      width="600"
                      height="420"
                      loading="lazy"
                    />
                  </span>
                  <span className="certificate-copy">
                    <span className="eyebrow">
                      {t[c.category]}
                      {c.year ? ` / ${c.year}` : ""}
                    </span>
                    <strong>{c.title[locale]}</strong>
                    <span>{c.issuer[locale]}</span>
                    <span className="certificate-link">
                      {t.view}
                      <ArrowUpRight size={16} />
                    </span>
                  </span>
                </button>
              ))}
            </div>
            {filtered.length === 0 && <p className="empty">{t.empty}</p>}
            {filtered.length > 3 && (
              <div className="show-more">
                <button
                  className="button outline"
                  onClick={() => setExpanded(!expanded)}
                  aria-expanded={expanded}
                >
                  {expanded ? t.less : t.more}
                  <ArrowDown size={17} />
                </button>
              </div>
            )}
          </div>
        </section>
        <section id="contact" className="section contact">
          <div className="wrap contact-grid" data-reveal>
            <div>
              <p className="eyebrow">{t.contactLabel}</p>
              <h2>{t.contact}</h2>
              <p>{t.contactText}</p>
              <a className="contact-email" href={`mailto:${identity.email}`}>
                <span dir="ltr">{identity.email}</span>
                <ArrowUpRight />
              </a>
              <div className="contact-links">
                <a href={identity.phoneHref}>
                  <Phone size={18} />
                  <span dir="ltr">{identity.phoneDisplay}</span>
                </a>
                <a href={identity.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={18} />
                  LinkedIn
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
            <div className="cv-card">
              <span className="edition-pill cv-edition" dir="ltr">AQ / CV 2027</span>
              <FileText size={34} />
              <h3>{t.cvTitle}</h3>
              <p>{t.cvSub}</p>
              <a
                className="button"
                href={asset(identity.cv.ar)}
                download
                lang="ar"
              >
                {t.cvAR}
                <Download size={17} />
              </a>
              <a
                className="button"
                href={asset(identity.cv.en)}
                download
                lang="en"
              >
                {t.cvEN}
                <Download size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <a className="brand" href="#home" aria-label={t.top} dir="ltr">
          AQ.
        </a>
        <p>© 2027 {t.rights} · AQ Motion</p>
        <a href="#home">
          {t.top}
          <ArrowUp size={17} />
        </a>
      </footer>
      <dialog
        ref={dialog}
        className="certificate-dialog"
        onCancel={(e) => {
          e.preventDefault();
          close();
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        onKeyDown={(e) => {
          if (e.key === "Tab") {
            const controls = Array.from(
              e.currentTarget.querySelectorAll<HTMLElement>("button,a[href]"),
            );
            const first = controls[0],
              last = controls[controls.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last?.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first?.focus();
            }
          }
          if (e.key === "ArrowRight") navigate(locale === "ar" ? -1 : 1);
          if (e.key === "ArrowLeft") navigate(locale === "ar" ? 1 : -1);
        }}
        aria-labelledby="dialog-title"
        aria-describedby="dialog-help"
      >
        {selected && (
          <>
            <div className="dialog-header">
              <h2 id="dialog-title">{selected.title[locale]}</h2>
              <button autoFocus onClick={close} aria-label={t.close}>
                <X />
              </button>
            </div>
            <div className="dialog-image">
              <img
                src={asset(selected.preview || selected.image)}
                alt={selected.title[locale]}
              />
            </div>
            <div className="dialog-bottom">
              <button onClick={() => navigate(-1)} aria-label={t.prev}>
                <ChevronLeft />
              </button>
              <div>
                <p>{selected.issuer[locale]}</p>
                <p id="dialog-help">{t.help}</p>
                {selected.note && <p className="certificate-note">{selected.note[locale]}</p>}
                <a
                  href={asset(selected.image)}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t.original}
                  <ArrowUpRight size={14} />
                </a>
              </div>
              <button onClick={() => navigate(1)} aria-label={t.next}>
                <ChevronRight />
              </button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
