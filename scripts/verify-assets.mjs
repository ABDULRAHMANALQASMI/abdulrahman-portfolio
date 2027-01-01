import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const publicDir = join(root, "public");
const content = readFileSync(join(root, "src", "data", "portfolio.ts"), "utf8");
const component = readFileSync(
  join(root, "src", "components", "Portfolio.tsx"),
  "utf8",
);
const refs = new Set(
  [
    ...content.matchAll(
      /['"](\/(?:images|certificates|certificate-previews|documents)\/[^'"]+)['"]/g,
    ),
  ].map((m) => m[1]),
);
const problems = [];
const preserved = JSON.parse(
  readFileSync(join(root, "docs/source-records/asset-sha256.json"), "utf8"),
);
for (const [file, expected] of Object.entries(preserved)) {
  const fullPath = join(root, file);
  if (
    !existsSync(fullPath) ||
    createHash("sha256").update(readFileSync(fullPath)).digest("hex") !==
      expected
  ) {
    problems.push(`Original asset was changed or removed: ${file}`);
  }
}
for (const file of refs) {
  if (!existsSync(join(publicDir, file.slice(1))))
    problems.push(`Missing public asset: ${file}`);
}
for (const file of [
  "Abdulrahman_AlQasmi_CV_AR.pdf",
  "Abdulrahman_AlQasmi_CV_EN.pdf",
]) {
  const path = join(publicDir, "documents", file);
  if (!existsSync(path)) problems.push(`Missing CV: ${file}`);
  else if (readFileSync(path).subarray(0, 5).toString() !== "%PDF-")
    problems.push(`Invalid PDF signature: ${file}`);
}
if (/[╪┘╬]/.test(content))
  problems.push("Mojibake characters remain in localized content.");
for (const banned of ["certificate-01.webp", "certificate-12.webp"]) {
  if (existsSync(join(publicDir, "certificates", banned)))
    problems.push(`Private document published: ${banned}`);
}
const githubLinks = [...content.matchAll(/https:\/\/github\.com\/[^"\s]+/g)].map(m => m[0]);
for (const url of githubLinks) {
  if (!["https://github.com/ABDULRAHMANALQASMI/Geological-GIS-Explorer-Oman", "https://github.com/ABDULRAHMANALQASMI/mudlogging-intelligence-dashboard"].includes(url))
    problems.push("Unapproved GitHub project URL: " + url);
}
for (const file of readdirSync(join(publicDir, "certificates"))) {
  if (!/\.webp$/.test(file))
    problems.push(`Unexpected certificate file: ${file}`);
}
if (problems.length) {
  console.error("QA FAILED:\n" + problems.map((x) => `- ${x}`).join("\n"));
  process.exit(1);
}
console.log(
  `Public asset verification passed (${refs.size} referenced assets, bilingual CV PDFs, no sensitive previews).`,
);
