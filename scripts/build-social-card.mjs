import sharp from "sharp";
import { fileURLToPath } from "node:url";

// 1200×630 Open Graph card: the waterline hero in Dark Charcoal & Electric Lemon.
const W = 1200;
const H = 630;
const SEAM = Math.round(H * 0.54);
const font = "Bahnschrift, 'Arial Narrow', 'Roboto Condensed', Arial, sans-serif";
const headline = (fill, stroke) => `
  <g font-family="${font}" font-weight="700" font-size="150" text-anchor="middle" letter-spacing="-4" fill="${fill}" ${stroke ? `stroke="${stroke}" stroke-width="5" paint-order="stroke" stroke-linejoin="round"` : ""}>
    <text x="${W / 2}" y="${SEAM - 78}">BUILD FAST.</text>
    <text x="${W / 2}" y="${SEAM + 52}">FAIL CLOSED.</text>
  </g>`;

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <clipPath id="above"><rect width="${W}" height="${SEAM}"/></clipPath>
    <clipPath id="below"><rect y="${SEAM}" width="${W}" height="${H - SEAM}"/></clipPath>
  </defs>
  <rect width="${W}" height="${H}" fill="#131311"/>
  <rect y="${SEAM}" width="${W}" height="${H - SEAM}" fill="#e6f438"/>
  <text x="64" y="74" font-family="${font}" font-size="26" font-weight="600" fill="#f0efe9">Mriganka Mondal</text>
  <text x="${W - 64}" y="74" text-anchor="end" font-family="${font}" font-size="22" fill="#9e9d95">github.com/ClawdBuilder</text>
  <g clip-path="url(#above)">${headline("#f0efe9")}</g>
  <g clip-path="url(#below)">${headline("#e6f438", "#131311")}</g>
  <text x="64" y="${SEAM + 108}" font-family="${font}" font-size="15" font-weight="600" letter-spacing="2.5" fill="#131311">BACKEND SYSTEMS · AI GUARDRAILS</text>
  <text x="${W - 64}" y="${SEAM + 108}" text-anchor="end" font-family="${font}" font-size="15" font-weight="600" letter-spacing="2.5" fill="#131311">NEARLY 4 YRS · JAVA, TS, PYTHON, RUST</text>
  <text x="64" y="${H - 52}" font-family="${font}" font-size="31" font-weight="600" fill="#131311">Mriganka Mondal — Backend Distributed Systems &amp; Applied AI</text>
</svg>`;

await sharp(Buffer.from(svg))
  .png()
  .toFile(fileURLToPath(new URL("../public/social-card.png", import.meta.url)));
console.log("Social card created");
