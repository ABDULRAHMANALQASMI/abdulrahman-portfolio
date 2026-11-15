'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Award, Camera,
  ChevronDown, ChevronLeft, ChevronRight, ChevronUp, Download, ExternalLink,
  FileDown, Globe2, Layers3, Linkedin, Mail, MapPin, Menu, Phone, X,
  Database, Palette, GraduationCap, ShieldCheck, Check, Image as PictureIcon,
} from 'lucide-react';
import {
  identity, education, expertise, experience, gallery, projects, certificates,
  type Certificate, type CertificateCategory, type Locale, type Localized,
} from '../data/portfolio';

const dict = {
  en: {
    nav:['Home','About','Expertise','Experience','Work','Credentials','Contact'],
    eyebrow:'GEOLOGY  /  GIS & DATA  /  DESIGN',
    heroA:'Grounded in earth.', heroB:'Driven by ideas.',
    heroText:'Geologist and mud logger, connecting wellsite insight, spatial data and creative visual thinking.',
    work:'Explore my work', download:'Download résumé', contact:'Get in touch', scroll:'Scroll to discover',
    eyebrowAbout:'01 / INTRODUCTION', aboutTitle:'A different way of seeing the world.',
    aboutA:'Science in perspective.', aboutB:'Creativity in practice.',
    aboutText:'I am a geology graduate of Sultan Qaboos University working in mud logging. My perspective is shaped by geological observation, structured data, GIS and an enduring interest in graphic design and photography.',
    based:'Based in', degree:'Academic foundation',
    archive:'VISUAL JOURNAL', archiveTitle:'Fragments of a wider story.', archiveText:'Original portraits and visual identity material from my personal archive.',
    eyebrowExpertise:'02 / PRACTICE', expertiseTitle:'Areas of expertise.',
    expertiseSubtitle:'Four connected disciplines, grounded in real learning and professional practice.',
    eyebrowExperience:'03 / JOURNEY', experienceTitle:'Experience that informs perspective.',
    eyebrowWork:'04 / SELECTED WORK', workTitle:'Work & visual studies.',
    workSub:'Original visual material from my archive. Client and confidential wellsite materials are not displayed.',
    projectView:'Explore visual',
    eyebrowCredentials:'05 / CREDENTIALS', credsTitle:'Learning never stops.',
    education:'Education', certificateTitle:'Certificates & participation', certNote:'Selected non-sensitive certificate previews from the supplied archive.',
    searchAll:'All', tech:'Technology', geology:'Geology', leadership:'Leadership', community:'Community', learning:'Learning',
    preview:'View certificate', viewMore:'Show more', viewLess:'Show fewer', items:'of', shown:'Showing',
    next:'Next certificate', previous:'Previous certificate', close:'Close preview',
    eyebrowContact:'06 / CONNECT', contactTitle:'Ideas are better shared.',
    contactText:'Available for professional conversations and creative collaboration in geology, data, GIS and design.',
    email:'Email', phone:'Phone', linkedin:'LinkedIn', letsTalk:'Start a conversation',
    cvEN:'English résumé', cvAR:'Arabic résumé', bothCvs:'DOWNLOAD MY CV',
    rights:'All rights reserved.', top:'Back to top', location:'Oman',
    photoAlt:'View image', closePhoto:'Close image',
    certificateHelp:'Use the left/right arrows to browse previews. Press Escape to close.',
  },
  ar: {
    nav:['الرئيسية','نبذة عني','التخصصات','الخبرات','الأعمال','الشهادات','التواصل'],
    eyebrow:'الجيولوجيا  /  البيانات ونظم المعلومات الجغرافية  /  التصميم',
    heroA:'جذوري في الأرض.', heroB:'وطموحي في الأفكار.',
    heroText:'جيولوجي ومسجّل بيانات آبار النفط والغاز، أجمع بين الرؤية الميدانية والتحليل المكاني والإبداع البصري.',
    work:'استكشف أعمالي', download:'تحميل السيرة الذاتية', contact:'تواصل معي', scroll:'مرّر لاكتشاف المزيد',
    eyebrowAbout:'٠١ / نبذة عني', aboutTitle:'رؤية مختلفة للعالم من حولنا.',
    aboutA:'العلوم أساس رؤيتي.', aboutB:'والإبداع وسيلتي للتعبير.',
    aboutText:'خريج جيولوجيا من جامعة السلطان قابوس وأعمل في مجال تسجيل بيانات آبار النفط والغاز. تتشكل خبرتي من الرصد الجيولوجي وتنظيم البيانات ونظم المعلومات الجغرافية، إلى جانب اهتمام مستمر بالتصميم الجرافيكي والتصوير الفوتوغرافي.',
    based:'الموقع', degree:'المؤهل العلمي',
    archive:'أرشيف بصري', archiveTitle:'تفاصيل تحكي حكاية أوسع.', archiveText:'صور شخصية وعناصر هوية بصرية أصلية من أرشيفي الخاص.',
    eyebrowExpertise:'٠٢ / التخصصات', expertiseTitle:'مجالات الممارسة والخبرة.',
    expertiseSubtitle:'أربعة مجالات مترابطة تستند إلى الدراسة والتطبيق والخبرة المهنية الفعلية.',
    eyebrowExperience:'٠٣ / المسيرة', experienceTitle:'خبرات تصنع منظوراً أوسع.',
    eyebrowWork:'٠٤ / الأعمال المختارة', workTitle:'أعمال ودراسات بصرية.',
    workSub:'مواد بصرية أصلية من أرشيفي. لا تُعرض بيانات الآبار أو المواد المهنية السرية.',
    projectView:'استعرض العمل',
    eyebrowCredentials:'٠٥ / المؤهلات', credsTitle:'التعلّم رحلة مستمرة.',
    education:'التعليم', certificateTitle:'الشهادات والمشاركات', certNote:'معاينات منتقاة من أرشيف الشهادات بعد استبعاد المستندات الحساسة.',
    searchAll:'الكل', tech:'التقنية', geology:'الجيولوجيا', leadership:'القيادة', community:'المجتمع', learning:'التعلّم',
    preview:'معاينة الشهادة', viewMore:'عرض المزيد', viewLess:'عرض أقل', items:'من', shown:'عرض',
    next:'الشهادة التالية', previous:'الشهادة السابقة', close:'إغلاق المعاينة',
    eyebrowContact:'٠٦ / تواصل معي', contactTitle:'الأفكار الجميلة تبدأ بحوار.',
    contactText:'يسعدني التواصل المهني والتعاون في مجالات الجيولوجيا والبيانات ونظم المعلومات الجغرافية والتصميم.',
    email:'البريد الإلكتروني', phone:'الهاتف', linkedin:'لينكدإن', letsTalk:'ابدأ التواصل',
    cvEN:'السيرة الإنجليزية', cvAR:'السيرة العربية', bothCvs:'حمّل سيرتي الذاتية',
    rights:'جميع الحقوق محفوظة.', top:'العودة للأعلى', location:'سلطنة عُمان',
    photoAlt:'تكبير الصورة', closePhoto:'إغلاق الصورة',
    certificateHelp:'تنقّل بين الشهادات باستخدام السهمين، واضغط Escape للإغلاق.',
  },
};
const anchors = ['home','about','expertise','experience','work','credentials','contact'] as const;
const categories: Array<'all'|CertificateCategory> = ['all','tech','geology','leadership','community','learning'];
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';
function asset(path:string){return `${basePath}${path}`;}
function T({value,locale}:{value:Localized;locale:Locale}){return <>{value[locale]}</>;}

export default function Portfolio(){
  const [locale,setLocale] = useState<Locale>('en');
  const [menuOpen,setMenuOpen] = useState(false);
  const [progress,setProgress] = useState(0);
  const [category,setCategory] = useState<'all'|CertificateCategory>('all');
  const [visibleCount,setVisibleCount] = useState(6);
  const [activeCertificate,setActiveCertificate] = useState<number|null>(null);
  const [activePhoto,setActivePhoto] = useState<number|null>(null);
  const [activeSection,setActiveSection] = useState('home');
  const modalCloseRef=useRef<HTMLButtonElement|null>(null);
  const t=dict[locale];
  const isAr=locale==='ar';

  useEffect(()=>{
    try { const saved=window.localStorage.getItem('aq-locale');if(saved==='ar'||saved==='en')setLocale(saved); }
    catch {/* Storage may be disabled. */}
  },[]);
  useEffect(()=>{
    document.documentElement.setAttribute('lang',locale);
    document.documentElement.setAttribute('dir',isAr?'rtl':'ltr');
    document.title=isAr?'عبدالرحمن القاسمي | بورتفوليو':'Abdulrahman Al-Qasmi | Portfolio';
    try { window.localStorage.setItem('aq-locale',locale); }catch {/* Not needed for navigation. */}
  },[locale,isAr]);
  useEffect(()=>{
    let frame=0;
    const update=()=>{
      if(frame)return;
      frame=window.requestAnimationFrame(()=>{
        const max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
        setProgress(Math.min(100,Math.round(window.scrollY/max*100)));
        frame=0;
      });
    };
    window.addEventListener('scroll',update,{passive:true});update();
    return()=>{window.removeEventListener('scroll',update);if(frame)cancelAnimationFrame(frame);};
  },[]);
  useEffect(()=>{
    const elements=document.querySelectorAll<HTMLElement>('[data-reveal]');
    if(!('IntersectionObserver' in window)){elements.forEach(el=>el.classList.add('appeared'));return;}
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('appeared');observer.unobserve(entry.target);}});
    },{threshold:0.08,rootMargin:'0px 0px -30px 0px'});
    elements.forEach(el=>{if(!el.classList.contains('appeared'))observer.observe(el);});
    return()=>observer.disconnect();
  },[locale,visibleCount,category]);
  useEffect(()=>{
    if(!('IntersectionObserver' in window))return;
    const observer=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting)setActiveSection(e.target.id);});
    },{rootMargin:'-26% 0px -62% 0px'});
    anchors.forEach(a=>{const node=document.getElementById(a);if(node)observer.observe(node);});
    return()=>observer.disconnect();
  },[]);
  const filtered=useMemo(()=>category==='all'?certificates:certificates.filter(c=>c.category===category),[category]);
  const visible=useMemo(()=>filtered.slice(0,visibleCount),[filtered,visibleCount]);
  const selected=activeCertificate!==null?certificates.find(c=>c.id===activeCertificate)||null:null;
  const setFilter=(next:'all'|CertificateCategory)=>{setCategory(next);setVisibleCount(6);};
  const navigateCertificate=useCallback((direction:number)=>{
    setActiveCertificate(id=>{
      if(id===null||!filtered.length)return id;
      const index=filtered.findIndex(c=>c.id===id);
      return filtered[(index+direction+filtered.length)%filtered.length]?.id ?? id;
    });
  },[filtered]);
  useEffect(()=>{
    if(activeCertificate===null&&activePhoto===null)return;
    const original=document.body.style.overflow;
    document.body.style.overflow='hidden';
    modalCloseRef.current?.focus();
    const onKey=(event:KeyboardEvent)=>{
      if(event.key==='Escape'){setActiveCertificate(null);setActivePhoto(null);}
      if(activeCertificate!==null&&event.key==='ArrowRight')navigateCertificate(isAr?-1:1);
      if(activeCertificate!==null&&event.key==='ArrowLeft')navigateCertificate(isAr?1:-1);
      if(activePhoto!==null&&event.key==='ArrowRight')setActivePhoto(i=>i===null?null:(i+1)%gallery.length);
      if(activePhoto!==null&&event.key==='ArrowLeft')setActivePhoto(i=>i===null?null:(i-1+gallery.length)%gallery.length);
    };
    document.addEventListener('keydown',onKey);
    return()=>{document.body.style.overflow=original;document.removeEventListener('keydown',onKey);};
  },[activeCertificate,activePhoto,isAr,navigateCertificate]);
  const toggleLanguage=()=>{setLocale(v=>v==='en'?'ar':'en');setMenuOpen(false);};
  const cvMain=asset(identity.cv[locale]);
  const expertiseIcons=[<Layers3 key="geology"/>,<Database key="data"/>,<Palette key="design"/>,<Camera key="photo"/>];
  return <div className="site" dir={isAr?'rtl':'ltr'}>
    <a className="skip-link" href="#main">{isAr?'تجاوز إلى المحتوى':'Skip to content'}</a>
    <div className="scroll-progress" style={{width:`${progress}%`}} aria-hidden="true"/>
    <header className="header">
      <div className="header-shell">
        <a className="brand" href="#home" aria-label={isAr?'العودة إلى الرئيسية':'Go to homepage'} onClick={()=>setMenuOpen(false)}>
          <span className="brand-symbol" dir="ltr">AQ<span>.</span></span>
          <span className="brand-caption" dir="ltr">ABDULRAHMAN<br/>AL-QASMI</span>
        </a>
        <nav className={menuOpen?'nav open':'nav'} aria-label={isAr?'التنقل الرئيسي':'Main navigation'} id="site-navigation">
          {anchors.map((a,i)=><a className={activeSection===a?'nav-active':''} key={a} href={`#${a}`} onClick={()=>setMenuOpen(false)}>{t.nav[i]}</a>)}
          <a className="mobile-nav-cv" href={cvMain} download onClick={()=>setMenuOpen(false)}><Download size={16}/>{t.download}</a>
        </nav>
        <div className="header-actions">
          <button type="button" className="language control" onClick={toggleLanguage} aria-label={isAr?'Switch to English':'التبديل إلى العربية'}><Globe2 size={17}/><span>{isAr?'EN':'عربي'}</span></button>
          <a className="header-contact control" href="#contact">{t.contact}<ArrowUpRight size={16}/></a>
          <button type="button" className="menu-toggle control" aria-label={menuOpen?(isAr?'إغلاق القائمة':'Close menu'):(isAr?'فتح القائمة':'Open menu')} aria-controls="site-navigation" aria-expanded={menuOpen} onClick={()=>setMenuOpen(v=>!v)}>{menuOpen?<X size={20}/>:<Menu size={20}/>}</button>
        </div>
      </div>
    </header>
    {menuOpen&&<button className="menu-scrim" aria-label={isAr?'إغلاق القائمة':'Close menu'} onClick={()=>setMenuOpen(false)}/>}
    <main id="main">
      <section className="hero" id="home">
        <div className="hero-ambient" aria-hidden="true"/>
        <div className="hero-container">
          <div className="hero-content">
            <div className="eyebrow"><span className="small-line"/>{t.eyebrow}</div>
            <p className="hero-name" dir="ltr">ABDULRAHMAN MOHAMMED AL-QASMI</p>
            <h1><span>{t.heroA}</span><span className="hero-highlight">{t.heroB}</span></h1>
            <p className="hero-description">{t.heroText}</p>
            <div className="hero-cta">
              <a className="btn btn-primary" href="#work">{t.work}<ArrowUpRight size={18}/></a>
              <a className="btn btn-outline" href={cvMain} download><FileDown size={18}/>{t.download}</a>
            </div>
            <div className="hero-meta"><div><span className="meta-dot"/>{isAr?'سلطنة عُمان':'Sultanate of Oman'}</div><span className="meta-divider"/><span>{isAr?'الجيولوجيا · البيانات · التصميم':'Geology · Data · Design'}</span></div>
          </div>
          <div className="hero-visual" aria-label={isAr?'الصورة الشخصية':'Personal portrait'}>
            <div className="visual-orbit orbit-a" aria-hidden="true"/><div className="visual-orbit orbit-b" aria-hidden="true"/>
            <div className="portrait-frame"><img src={asset(identity.portrait)} alt={isAr?'صورة عبدالرحمن القاسمي':'Portrait of Abdulrahman Al-Qasmi'} fetchPriority="high"/></div>
            <div className="portrait-caption" dir="ltr"><span>AQ. / 01</span><span>OMAN</span></div>
          </div>
        </div>
        <a className="scroll-guide" href="#about"><ArrowDown size={16}/>{t.scroll}</a>
      </section>

      <section className="section about-section" id="about">
        <div className="section-inner about-grid">
          <div data-reveal className="about-art"><img src={asset('/images/portrait-editorial.webp')} alt={isAr?'صورة شخصية من الأرشيف':'Personal editorial portrait'} loading="lazy"/><div className="about-art-tag" dir="ltr">AQ. <span>THE HUMAN SIDE</span></div></div>
          <div data-reveal className="about-main">
            <span className="overline">{t.eyebrowAbout}</span>
            <h2 className="display-heading">{t.aboutTitle}</h2>
            <p className="about-punch"><span>{t.aboutA}</span><br/>{t.aboutB}</p>
            <p className="body-copy">{t.aboutText}</p>
            <div className="about-facts">
              <div><span><MapPin size={16}/>{t.based}</span><strong><T value={identity.location} locale={locale}/></strong></div>
              <div><span><GraduationCap size={17}/>{t.degree}</span><strong><T value={education.degree} locale={locale}/></strong></div>
            </div>
            <a className="inline-link" href={cvMain} download>{t.download}<ArrowUpRight size={18}/></a>
          </div>
        </div>
      </section>

      <section className="visual-journal" aria-label={t.archive}>
        <div className="section-inner"><div className="journal-header" data-reveal><div><span className="overline">{t.archive}</span><h2 className="journal-title">{t.archiveTitle}</h2></div><p>{t.archiveText}</p></div>
          <div className="journal-grid">{gallery.map((g,i)=><button type="button" data-reveal key={g.image} className={`journal-image ${g.shape==='portrait'?'journal-portrait':''}`} onClick={()=>setActivePhoto(i)} aria-label={`${t.photoAlt}: ${g.alt[locale]}`}><img src={asset(g.image)} alt={g.alt[locale]} loading="lazy"/><span className="journal-open"><ArrowUpRight size={20}/></span></button>)}</div>
        </div>
      </section>

      <section className="section expertise-section" id="expertise"><div className="section-inner">
        <div className="section-intro" data-reveal><span className="overline">{t.eyebrowExpertise}</span><h2 className="display-heading">{t.expertiseTitle}</h2><p>{t.expertiseSubtitle}</p></div>
        <div className="expertise-grid">{expertise.map((e,i)=><article className="expertise-card" data-reveal key={e.id}><div className="expertise-top"><span className="expertise-icon">{expertiseIcons[i]}</span><span className="card-index">/{e.id}</span></div><h3><T value={e.title} locale={locale}/></h3><p><T value={e.description} locale={locale}/></p><div className="skill-tags">{e.tags.map(tag=><span key={tag} dir="ltr">{tag}</span>)}</div></article>)}</div>
      </div></section>

      <section className="section experience-section" id="experience"><div className="section-inner">
        <div className="section-intro" data-reveal><span className="overline">{t.eyebrowExperience}</span><h2 className="display-heading">{t.experienceTitle}</h2></div>
        <div className="experience-list">{experience.map((job,i)=><article className="experience-row" data-reveal key={job.period.en}>
          <div className="experience-year"><span className="timeline-dot"/>{job.period[locale]}</div>
          <div className="experience-info"><span className="job-index">0{i+1} / <T value={job.org} locale={locale}/></span><h3><T value={job.role} locale={locale}/></h3><p className="job-summary"><T value={job.description} locale={locale}/></p><ul>{job.bullet.map((b,j)=><li key={j}>{b[locale]}</li>)}</ul></div>
          <ArrowUpRight className="experience-arrow" size={22}/>
        </article>)}</div>
      </div></section>

      <section className="section work-section" id="work"><div className="section-inner">
        <div className="section-intro work-heading" data-reveal><span className="overline">{t.eyebrowWork}</span><h2 className="display-heading">{t.workTitle}</h2><p>{t.workSub}</p></div>
        <div className="work-grid">{projects.map((p,i)=><article className="work-card" data-reveal key={p.id}>
          <div className="work-image"><img src={asset(p.image)} loading="lazy" alt={p.title[locale]}/><span className="work-no">0{i+1}</span></div>
          <div className="work-info"><div><span className="work-category"><T value={p.category} locale={locale}/></span><h3><T value={p.title} locale={locale}/></h3><p><T value={p.description} locale={locale}/></p></div><span className="work-view"><ArrowUpRight size={20}/></span></div>
        </article>)}</div>
      </div></section>

      <section className="section credentials-section" id="credentials"><div className="section-inner">
        <div className="section-intro" data-reveal><span className="overline">{t.eyebrowCredentials}</span><h2 className="display-heading">{t.credsTitle}</h2></div>
        <div className="education-card" data-reveal><div className="education-icon"><GraduationCap size={29}/></div><div className="education-data"><span className="eyebrow-small">{t.education}</span><h3><T value={education.degree} locale={locale}/></h3><p><T value={education.school} locale={locale}/> · <T value={education.graduation} locale={locale}/></p><small><T value={education.focus} locale={locale}/></small></div><span className="education-mark" dir="ltr">SQU / GEOLOGY</span></div>
        <div className="certification-header" data-reveal><div><h3>{t.certificateTitle}</h3><p>{t.certNote}</p></div><span className="cert-counter" dir="ltr">{String(certificates.length).padStart(2,'0')} / CERTIFICATES</span></div>
        <div className="cert-filters" role="group" aria-label={isAr?'تصفية الشهادات':'Filter certificates'}>{categories.map(cat=><button key={cat} type="button" className={category===cat?'filter-chip selected':'filter-chip'} aria-pressed={category===cat} onClick={()=>setFilter(cat)}>{t[cat==='all'?'searchAll':cat]}{category===cat&&<Check size={14}/>}</button>)}</div>
        <div className="cert-grid">{visible.map((c:Certificate)=><button key={c.id} type="button" data-reveal className="cert-card" onClick={()=>setActiveCertificate(c.id)} aria-label={`${t.preview}: ${c.title[locale]}`}>
          <span className="cert-art"><img src={asset(c.image)} alt="" loading="lazy"/><span className="cert-magnify"><PictureIcon size={19}/></span></span>
          <span className="cert-details"><span className="cert-kicker">{t[c.category]}{c.year?` · ${c.year}`:''}</span><strong>{c.title[locale]}</strong><span className="cert-issuer">{c.issuer[locale]}</span><span className="cert-open">{t.preview}<ArrowUpRight size={15}/></span></span>
        </button>)}</div>
        <div className="cert-bottom"><p>{t.shown} <strong>{visible.length}</strong> {t.items} {filtered.length}</p>{filtered.length>6&&<button className="btn btn-outline btn-more" type="button" onClick={()=>setVisibleCount(n=>n>=filtered.length?6:Math.min(filtered.length,n+6))}>{visibleCount>=filtered.length?t.viewLess:t.viewMore} {visibleCount>=filtered.length?<ChevronUp size={18}/>:<ChevronDown size={18}/>}</button>}</div>
      </div></section>

      <section className="contact-section" id="contact"><div className="contact-ambient" aria-hidden="true"/><div className="section-inner contact-layout">
        <div className="contact-lead" data-reveal><span className="overline">{t.eyebrowContact}</span><h2>{t.contactTitle}</h2><p>{t.contactText}</p><a className="btn btn-primary" href={`mailto:${identity.email}`}>{t.letsTalk}<ArrowUpRight size={19}/></a></div>
        <div className="contact-cards" data-reveal>
          <a className="contact-card" href={`mailto:${identity.email}`}><Mail size={21}/><span><small>{t.email}</small><strong dir="ltr">{identity.email}</strong></span><ArrowUpRight size={20}/></a>
          <a className="contact-card" href={identity.phoneHref}><Phone size={21}/><span><small>{t.phone}</small><strong dir="ltr">{identity.phoneDisplay}</strong></span><ArrowUpRight size={20}/></a>
          <a className="contact-card" href={identity.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={21}/><span><small>{t.linkedin}</small><strong dir="ltr">abdulrahman-alqasmi</strong></span><ExternalLink size={18}/></a>
          <div className="cv-download-box"><div><FileDown size={23}/><span>{t.bothCvs}</span></div><div className="cv-link-row"><a href={asset(identity.cv.en)} download>EN <Download size={16}/></a><a href={asset(identity.cv.ar)} download>عربي <Download size={16}/></a></div></div>
        </div>
      </div></section>
    </main>
    <footer className="footer"><div className="footer-inner"><a className="footer-logo" href="#home" dir="ltr">AQ<span>.</span></a><p>© {new Date().getFullYear()} ABDULRAHMAN AL-QASMI · {t.rights}</p><a className="back-to-top" href="#home">{t.top}<ArrowUp size={17}/></a></div></footer>

    {selected&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setActiveCertificate(null);}}>
      <div className="modal-dialog" role="dialog" aria-modal="true" aria-label={selected.title[locale]} aria-describedby="certificate-navigation-help">
        <div className="modal-toolbar"><span className="modal-title">{selected.title[locale]}</span><button type="button" className="modal-close" ref={modalCloseRef} onClick={()=>setActiveCertificate(null)} aria-label={t.close}><X size={21}/></button></div>
        <div className="modal-image"><img src={asset(selected.image)} alt={selected.title[locale]}/></div>
        <div className="modal-footer"><button className="modal-arrow" type="button" onClick={()=>navigateCertificate(-1)} aria-label={t.previous}><ChevronLeft size={22}/></button><p id="certificate-navigation-help">{selected.issuer[locale]}<span>{t.certificateHelp}</span></p><button className="modal-arrow" type="button" onClick={()=>navigateCertificate(1)} aria-label={t.next}><ChevronRight size={22}/></button></div>
      </div></div>}

    {activePhoto!==null&&<div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setActivePhoto(null);}}><div className="modal-dialog photo-dialog" role="dialog" aria-modal="true" aria-label={gallery[activePhoto].alt[locale]}>
      <div className="modal-toolbar"><span>{gallery[activePhoto].alt[locale]}</span><button type="button" className="modal-close" ref={modalCloseRef} onClick={()=>setActivePhoto(null)} aria-label={t.closePhoto}><X size={21}/></button></div><div className="modal-image"><img src={asset(gallery[activePhoto].image)} alt={gallery[activePhoto].alt[locale]}/></div><div className="modal-footer"><button className="modal-arrow" type="button" onClick={()=>setActivePhoto((activePhoto-1+gallery.length)%gallery.length)} aria-label={t.previous}><ChevronLeft/></button><span>{activePhoto+1} / {gallery.length}</span><button className="modal-arrow" type="button" onClick={()=>setActivePhoto((activePhoto+1)%gallery.length)} aria-label={t.next}><ChevronRight/></button></div>
    </div></div>}
  </div>;
}
