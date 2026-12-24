import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";

const root = path.resolve("out");
const files = await readdir(root, { recursive: true });
const pages = files.filter((file) => file.endsWith(".html"));
const failures = [];
const checked = new Set();
for (const file of pages) {
  const html = await readFile(path.join(root, file), "utf8");
  if ((html.match(/<h1[\s>]/g) || []).length !== 1)
    failures.push(file + ": expected one main heading");
  if (!html.includes('id="main"'))
    failures.push(file + ": missing skip-link destination");
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const value = match[1].replaceAll("&amp;", "&");
    if (!value.startsWith("/") && !value.startsWith("#")) continue;
    const url = new URL(value, "https://portfolio.test/" + file);
    let target = path.join(root, decodeURIComponent(url.pathname));
    try {
      const info = await stat(target);
      if (info.isDirectory()) target = path.join(target, "index.html");
      await stat(target);
      if (url.hash && target.endsWith(".html")) {
        const destination = await readFile(target, "utf8");
        if (!destination.includes('id="' + decodeURIComponent(url.hash.slice(1)) + '"')) {
          failures.push(file + ": missing anchor " + value);
        }
      }
      checked.add(target);
    } catch {
      failures.push(file + ": missing internal destination " + value);
    }
  }
}

const resumes = [
  "Mriganka-Mondal-Resume.pdf",
  "Mriganka-Mondal-Resume-Backend-SWE.pdf",
  "Mriganka-Mondal-Resume-Applied-AI.pdf",
  "Mriganka-Mondal-Resume-FDE.pdf",
];
for (const name of resumes) {
  try {
    const pdf = await readFile(path.join(root, name));
    if (pdf.subarray(0, 5).toString() !== "%PDF-") failures.push(name + " is not a PDF");
  } catch {
    failures.push(name + " is missing from the export");
  }
}
await stat(path.join(root, "social-card.png"));
if (failures.length) throw new Error([...new Set(failures)].join("\n"));
console.log(
  "Verified " + pages.length + " HTML pages, " + checked.size + " internal destinations (including anchors) and " + resumes.length + " resume PDFs.",
);
