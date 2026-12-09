"use client";

import { useEffect, useMemo, useRef, useState } from "react";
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
} from "lucide-react";
import {
  identity,
  expertise,
  experience,
  education,
  certificates,
  projects,
  gallery,
  type Locale,
  type CertificateCategory,
} from "../data/portfolio";

const copy = {
  ar: {
    nav: ["نبذة", "المهارات", "الخبرات", "الشهادات", "الأعمال", "التواصل"],
    label: "الإدارة · البيانات · تنسيق المشاريع",
    name: "عبدالرحمن محمد",
    surname: "القاسمي",
    hero: "دقة في التفاصيل.\nوضوح في العمل.",
    intro:
      "أجمع بين تنظيم السجلات الإدارية والمالية، وتنسيق المشاريع الرقمية، وإعداد التقارير. خلفية علمية تدعم الدقة، واهتمام بصري يساعد على تقديم المعلومات بوضوح.",
    cv: "تحميل السيرة العربية",
    explore: "اكتشف خبراتي",
    location: "صحم / مسقط، سلطنة عُمان",
    portrait: "صورة عبدالرحمن القاسمي",
    profile: "ملف مهني",
    focus: "توجّه مهني",
    focusText: "الإدارة والعمليات المؤسسية",
    supporting: "خبرة داعمة في البيانات والجيولوجيا والتواصل البصري",
    aboutLabel: "٠١ / نبذة مهنية",
    about: "التنظيم أساس العمل الجيد.",
    aboutText:
      "أوجّه مساري نحو الفرص الإدارية التي تتطلب عناية بالسجلات والبيانات، ومتابعة المهام، وإعداد المراسلات والتقارير. اكتسبت خبرة في البيانات الإدارية والمالية لدى إشراقة أمل، وتنسيق المشاريع الرقمية في جامعة السلطان قابوس، وأعمل حاليًا في تسجيل بيانات الآبار لدى شركة نزوى للطاقة.",
    facts: ["سجلات دقيقة", "متابعة منظّمة", "تقارير واضحة"],
    skillsLabel: "٠٢ / مجالات المساهمة",
    skills: "ما أقدّمه لفريق العمل.",
    skillsSub: "مهارات تستند إلى الخبرات المسجّلة والتعلّم والتطبيق.",
    expLabel: "٠٣ / الخبرات",
    exp: "خبرة متنوّعة. قيمة مشتركة.",
    expSub:
      "الخبرات الأقرب للمسار الإداري أولًا، يليها العمل الحالي في قطاع الطاقة.",
    related: "الخبرات الإدارية والرقمية",
    current: "العمل الحالي · قطاع الطاقة",
    edu: "المؤهل العلمي",
    credsLabel: "٠٤ / التعليم والتطوير",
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
    contactLabel: "٠٦ / لنتواصل",
    contact: "لنبدأ حديثًا مهنيًا.",
    contactText:
      "أرحّب بالتواصل بشأن الفرص الإدارية وتنظيم البيانات وتنسيق المشاريع.",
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
      "About",
      "Capabilities",
      "Experience",
      "Credentials",
      "Creative work",
      "Contact",
    ],
    label: "ADMINISTRATION · DATA · PROJECT COORDINATION",
    name: "Abdulrahman",
    surname: "Al-Qasmi",
    hero: "Care in the details.\nClarity in the work.",
    intro:
      "Bringing together administrative and financial records, digital project coordination and reporting. A scientific foundation for accuracy, with a visual perspective that makes information clear.",
    cv: "Download English CV",
    explore: "Explore experience",
    location: "Saham / Muscat, Sultanate of Oman",
    portrait: "Portrait of Abdulrahman Al-Qasmi",
    profile: "PROFESSIONAL PROFILE",
    focus: "CAREER DIRECTION",
    focusText: "Administration & operations",
    supporting: "Supported by data, geology and visual communication",
    aboutLabel: "01 / PROFESSIONAL PROFILE",
    about: "Good work starts with structure.",
    aboutText:
      "I am focusing my career on administrative opportunities that call for careful recordkeeping, task follow-up, correspondence and reporting. My experience spans administrative and financial data at Ishraqat Amal, digital project coordination at Sultan Qaboos University, and my current mud logging role at Nizwa Energy.",
    facts: ["Accurate records", "Organized follow-up", "Clear reporting"],
    skillsLabel: "02 / CAPABILITIES",
    skills: "What I bring to a team.",
    skillsSub:
      "Capabilities grounded in recorded experience, learning and practice.",
    expLabel: "03 / EXPERIENCE",
    exp: "Different settings. Shared purpose.",
    expSub:
      "Administrative and digital experience first, followed by my current energy-sector role.",
    related: "ADMINISTRATIVE & DIGITAL EXPERIENCE",
    current: "CURRENT ROLE · ENERGY SECTOR",
    edu: "EDUCATION",
    credsLabel: "04 / EDUCATION & DEVELOPMENT",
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
    contactLabel: "06 / CONNECT",
    contact: "Let’s start a professional conversation.",
    contactText:
      "I welcome conversations about administrative opportunities, data organization and project coordination.",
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
  "about",
  "capabilities",
  "experience",
  "credentials",
  "work",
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
  const visible = expanded ? filtered : filtered.slice(0, 6);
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
        ? "عبدالرحمن القاسمي | الإدارة والبيانات"
        : "Abdulrahman Al-Qasmi | Administration & Data";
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
    <div className="portfolio">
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
          <div className="hero-copy">
            <p className="eyebrow">
              <span />
              {t.label}
            </p>
            <p className="hero-name">
              {t.name} <strong>{t.surname}</strong>
            </p>
            <h1>
              {t.hero.split("\n").map((line, i) => (
                <span key={line} className={i ? "accent" : ""}>
                  {line}
                </span>
              ))}
            </h1>
            <p className="hero-intro">{t.intro}</p>
            <div className="hero-actions">
              <a
                className="button primary"
                href={asset(identity.cv[locale])}
                download
              >
                <Download size={18} />
                {t.cv}
              </a>
              <a className="text-link" href="#experience">
                {t.explore}
                <ArrowUpRight size={18} />
              </a>
            </div>
            <p className="location">
              <span className="location-dot" />
              {t.location}
            </p>
          </div>
          <div className="portrait-composition">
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
              <span dir="ltr">OMAN — 2026</span>
            </div>
            <div className="portrait-stamp" aria-hidden="true">
              AQ<span>.</span>
            </div>
          </div>
        </section>
        <div className="focus-strip">
          <div className="wrap focus-inner">
            <span className="eyebrow">{t.focus}</span>
            <strong>{t.focusText}</strong>
            <span>{t.supporting}</span>
            <a href="#about" aria-label={t.nav[0]}>
              <ArrowDown size={22} />
            </a>
          </div>
        </div>
        <section id="about" className="section wrap about">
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
            <div className="about-education">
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
            <div className="section-heading">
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
                  <article className="skill" key={e.id}>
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
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.expLabel}</p>
              <h2>{t.exp}</h2>
            </div>
            <p>{t.expSub}</p>
          </div>
          <div className="experience-layout">
            <aside>
              <span className="section-number" aria-hidden="true">
                03
              </span>
              <p>{t.label}</p>
            </aside>
            <div className="jobs">
              {[experience[1], experience[2], experience[0]].map((job, i) => (
                <article className="job" key={job.role.en}>
                  <p className="job-kind">
                    {i === 0 ? t.related : i === 2 ? t.current : ""}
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
        <section id="credentials" className="section credentials">
          <div className="wrap">
            <div className="section-heading">
              <div>
                <p className="eyebrow">{t.credsLabel}</p>
                <h2>{t.creds}</h2>
              </div>
            </div>
            <article className="education">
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
            <div className="cert-heading">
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
            {filtered.length > 6 && (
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
        <section id="work" className="section wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t.workLabel}</p>
              <h2>{t.work}</h2>
            </div>
            <p>{t.workSub}</p>
          </div>
          <div className="work-grid">
            {projects.map((p) => (
              <article className="work" key={p.id}>
                <a
                  href={asset(p.image)}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${p.title[locale]} · ${t.original}`}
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
        <section id="contact" className="section contact">
          <div className="wrap contact-grid">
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
        <p>© 2026 {t.rights}</p>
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
