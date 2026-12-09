// Reproducible bilingual CVs. Facts come from the preserved V4 CVs and portfolio data.
import { chromium } from "@playwright/test";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import {
  identity,
  experience,
  education,
  expertise,
  certificates,
} from "../src/data/portfolio.ts";
const escape = (s) =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const font = async (family, subset, weight) =>
  `@font-face{font-family:CV;src:url(data:font/woff2;base64,${(await readFile(`node_modules/@fontsource/${family}/files/${family}-${subset}-${weight}-normal.woff2`)).toString("base64")}) format('woff2');font-weight:${weight}}`;
const browser = await chromium.launch({
  headless: true,
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH }
    : {}),
});
await mkdir("public/documents", { recursive: true });
await mkdir("docs/previews", { recursive: true });
for (const lang of ["ar", "en"]) {
  const ar = lang === "ar";
  const L = (value) => escape(value[lang]);
  const labels = ar
    ? {
        profile: "الملخص المهني",
        related: "الخبرات الإدارية والرقمية",
        current: "الخبرة الحالية في قطاع الطاقة",
        education: "التعليم",
        skills: "المهارات ومجالات المساهمة",
        certs: "شهادات مختارة وتطوير مهني",
        activities: "الأنشطة والتواصل البصري",
        languages: "اللغات ومعلومات إضافية",
        summary:
          "أتطلع إلى توظيف خبرتي في السجلات الإدارية والمالية، وتنسيق المشاريع الرقمية، والمراسلات وإعداد التقارير ضمن دور إداري. أحمل بكالوريوس العلوم في الجيولوجيا من جامعة السلطان قابوس، وأعمل حاليًا في تسجيل بيانات الآبار لدى شركة نزوى للطاقة؛ وهي خبرة تعزز اهتمامي بالدقة وجودة البيانات والتوثيق.",
        activity:
          "المشاركة في أنشطة جماعة علوم الأرض بجامعة السلطان قابوس والمبادرات التعليمية والمجتمعية. مهارات في التواصل البصري باستخدام Photoshop وIllustrator وInDesign، واهتمام بالتصوير الفوتوغرافي والهوية البصرية.",
        language: "العربية: اللغة الأم · الإنجليزية: إجادة مهنية",
        additional:
          "عُماني الجنسية · رخصة قيادة عُمانية للمركبات الخفيفة (ناقل حركة أوتوماتيكي)",
        note: "تتوفر بقية الشهادات والمشاركات في البورتفوليو. شهادات المشاركة لا تعني اعتمادًا مهنيًا.",
        footer: "عبدالرحمن القاسمي · السيرة الذاتية",
        title: "الإدارة · البيانات والتقارير · تنسيق المشاريع",
      }
    : {
        profile: "PROFESSIONAL PROFILE",
        related: "ADMINISTRATIVE & DIGITAL EXPERIENCE",
        current: "CURRENT ENERGY-SECTOR EXPERIENCE",
        education: "EDUCATION",
        skills: "CAPABILITIES & TOOLS",
        certs: "SELECTED CERTIFICATES & DEVELOPMENT",
        activities: "ACTIVITIES & VISUAL COMMUNICATION",
        languages: "LANGUAGES & ADDITIONAL INFORMATION",
        summary:
          "Seeking to contribute experience in administrative and financial records, digital project coordination, correspondence and reporting to an administrative role. A BSc Geology graduate of Sultan Qaboos University, currently working as a Mud Logger at Nizwa Energy, with a consistent focus on accurate data, documentation and structured reporting.",
        activity:
          "Engagement with the Earth Sciences Group at Sultan Qaboos University and educational and community initiatives. Visual communication using Photoshop, Illustrator and InDesign, with interests in photography and personal visual identity.",
        language: "Arabic: native · English: professional working proficiency",
        additional:
          "Omani national · Omani light vehicle driving licence (automatic)",
        note: "Additional certificates and participation records are available in the portfolio. Participation does not imply professional accreditation.",
        footer: "ABDULRAHMAN AL-QASMI · CURRICULUM VITAE",
        title: "ADMINISTRATION · DATA & REPORTING · PROJECT COORDINATION",
      };
  const job = (j) =>
    `<article class="job"><div class="row"><h3>${L(j.role)}</h3><span class="period">${L(j.period)}</span></div><p class="org">${L(j.org)}</p><ul>${j.bullet.map((b) => `<li>${L(b)}</li>`).join("")}</ul></article>`;
  const foot = (n) =>
    `<footer><span>${labels.footer}</span><span dir="ltr">${n} / 2</span></footer>`;
  const css = `${await font(ar ? "ibm-plex-sans-arabic" : "manrope", ar ? "arabic" : "latin", 400)}${ar ? await font("ibm-plex-sans-arabic", "latin", 400) : ""}${await font(ar ? "ibm-plex-sans-arabic" : "manrope", ar ? "arabic" : "latin", 600)}${ar ? await font("ibm-plex-sans-arabic", "latin", 600) : ""}
 @page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;color:#142e38;font-family:CV,Arial,sans-serif;font-size:${ar ? "11.5" : "10.5"}px;line-height:${ar ? "1.9" : "1.8"};-webkit-print-color-adjust:exact;print-color-adjust:exact}.sheet{width:210mm;height:297mm;padding:15mm 18mm 16mm;position:relative;break-after:page;background:#fff}.sheet:last-child{break-after:auto}h1,h2,h3,p{margin:0}h1{font-size:${ar ? "29" : "26"}px;line-height:1.5;font-weight:600;letter-spacing:${ar ? "0" : "-.6px"}}.title{font-size:9px;color:#85633c;letter-spacing:${ar ? "0" : "1px"};margin-block:4px 15px;font-weight:600}.contact{display:flex;flex-wrap:wrap;gap:5px 18px;font-size:9px;line-height:1.8;padding-bottom:17px;border-bottom:2px solid #142e38}.contact a{color:inherit;text-decoration:none}h2{font-size:${ar ? "14" : "11"}px;letter-spacing:${ar ? "0" : "1px"};font-weight:600;margin-block:22px 9px;color:#85633c}.row{display:flex;justify-content:space-between;gap:20px;align-items:baseline}h3{font-size:${ar ? "13" : "12"}px;line-height:1.8;font-weight:600}.period{white-space:nowrap;color:#59676c;font-size:9px}.org{font-size:10px;color:#59676c}ul{margin:5px 0 0;padding-inline-start:17px}li{padding-inline-start:2px;line-height:1.8;margin-block:2px}li::marker{color:#85633c}.job{margin-bottom:16px}.education{border-top:1px solid #d7ddd8;padding-top:2px}.sheet-heading{font-size:10px;color:#59676c;border-bottom:2px solid #142e38;padding-bottom:13px}.skill{margin-bottom:15px}.skill h3{margin-bottom:3px}.skill p{color:#40555c}.certs li{margin-bottom:6px}.note{font-size:9px;color:#59676c;margin-top:10px}footer{position:absolute;bottom:10mm;inset-inline:18mm;display:flex;justify-content:space-between;border-top:1px solid #d7ddd8;padding-top:9px;font-size:8px;color:#59676c}.additional p{margin-bottom:5px}.main-name{direction:${ar ? "rtl" : "ltr"}}`;
  const selectedIds = [2, 16, 22, 14, 3, 20, 17];
  const html = `<!doctype html><html lang="${lang}" dir="${ar ? "rtl" : "ltr"}"><head><meta charset="utf-8"><title>${L(identity.name)} — CV</title><style>${css}</style></head><body><section class="sheet"><header><h1 class="main-name">${L(identity.name)}</h1><p class="title">${labels.title}</p><div class="contact"><span>${L(identity.location)}</span><a dir="ltr" href="${identity.phoneHref}">${identity.phoneDisplay}</a><a dir="ltr" href="mailto:${identity.email}">${identity.email}</a><a dir="ltr" href="${identity.linkedin}">linkedin.com/in/abdulrahman-alqasmi</a></div></header><h2>${labels.profile}</h2><p>${labels.summary}</p><h2>${labels.related}</h2>${job(experience[1])}${job(experience[2])}<h2>${labels.current}</h2>${job(experience[0])}<div class="education"><h2>${labels.education}</h2><div class="row"><h3>${L(education.degree)}</h3><span class="period">${L(education.graduation)}</span></div><p>${L(education.school)}</p><p class="note">${L(education.focus)}</p></div>${foot(1)}</section><section class="sheet"><div class="sheet-heading">${L(identity.name)} · ${labels.title}</div><h2>${labels.skills}</h2>${expertise.map((e) => `<article class="skill"><h3>${L(e.title)}</h3><p>${L(e.description)}</p></article>`).join("")}<h2>${labels.certs}</h2><ul class="certs">${selectedIds
    .map((id) => {
      const c = certificates.find((c) => c.id === id);
      return `<li><strong>${L(c.title)}</strong> — ${L(c.issuer)}${c.year ? ` (${c.year})` : ""}.</li>`;
    })
    .join(
      "",
    )}</ul><p class="note">${labels.note}</p><h2>${labels.activities}</h2><p>${labels.activity}</p><h2>${labels.languages}</h2><div class="additional"><p>${labels.language}</p><p>${labels.additional}</p></div>${foot(2)}</section></body></html>`;
  const page = await browser.newPage({
    viewport: { width: 794, height: 1123 },
    deviceScaleFactor: 1.3,
  });
  await page.setContent(html);
  await page.evaluate(() => document.fonts.ready);
  await page.emulateMedia({ media: "print" });
  const overflow = await page
    .locator(".sheet")
    .evaluateAll((els) =>
      els.map((el) => ({
        height: el.clientHeight,
        scroll: el.scrollHeight,
        footer: el.querySelector("footer").getBoundingClientRect().top,
        content: el
          .querySelector("footer")
          .previousElementSibling.getBoundingClientRect().bottom,
      })),
    );
  if (overflow.some((o) => o.scroll > o.height || o.content > o.footer - 12))
    throw new Error(`CV overflow: ${lang} ${JSON.stringify(overflow)}`);
  await page.pdf({
    path: `public/documents/Abdulrahman_AlQasmi_CV_${lang.toUpperCase()}.pdf`,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
  });
  for (let i = 0; i < 2; i++)
    await page
      .locator(".sheet")
      .nth(i)
      .screenshot({ path: `docs/previews/cv-${lang}-${i + 1}.png` });
  await writeFile(
    `public/documents/Abdulrahman_AlQasmi_CV_${lang.toUpperCase()}.html`,
    html,
  );
  console.log(`${lang}: 2 pages, layout verified`, overflow);
  await page.close();
}
await browser.close();
