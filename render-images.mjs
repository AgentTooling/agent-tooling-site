// Renders the org logo, per-repo social preview cards, and the site's Open Graph image with headless Chrome.
// Usage: node render-images.mjs   (macOS; set CHROME to override the browser path)
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { C, SIX, badge, esc, logoSvg, mark, tools } from "./brand.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const brandDir = join(root, "brand");
const assetsDir = join(root, "docs", "assets");
mkdirSync(brandDir, { recursive: true });
mkdirSync(assetsDir, { recursive: true });
const scratch = mkdtempSync(join(tmpdir(), "agenttooling-render-"));

const CHROME = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const base = `
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{background:${C.ink}}
  body{font-family:system-ui,-apple-system,"Helvetica Neue",sans-serif;-webkit-font-smoothing:antialiased;color:${C.text};overflow:hidden}
  .mono{font-family:ui-monospace,"SF Mono",Menlo,monospace}`;

const cardCss = (accent) => `
  .card{position:relative;width:1280px;height:640px;overflow:hidden;
    background:
      radial-gradient(circle at 1px 1px, rgba(236,232,223,.07) 1px, transparent 0) 0 0/28px 28px,
      radial-gradient(900px 520px at 100% 40%, ${accent}1f, transparent 70%),
      ${C.ink}}
  .stripe{position:absolute;left:0;right:0;bottom:0;height:8px;background:${accent}}
  .top{position:absolute;left:80px;right:80px;top:64px;display:flex;align-items:center;justify-content:space-between}
  .org{display:flex;align-items:center;gap:14px;font-size:26px;font-weight:600;letter-spacing:-.01em}
  .url{font-size:19px;color:${C.muted}}
  .foot{position:absolute;left:80px;bottom:56px;display:flex;align-items:center;gap:10px;flex-wrap:wrap;max-width:1120px}
  .foot b{font-size:17px;font-weight:600;color:${C.muted};margin-right:6px;letter-spacing:.02em}
  .chip{font-size:17px;font-weight:550;color:${C.text};border:1.5px solid ${C.line};background:rgba(255,255,255,.03);padding:7px 14px;border-radius:999px}`;

const chips = (label, list) =>
  `<div class="foot"><b>${label}</b>${list.map((h) => `<span class="chip">${esc(h)}</span>`).join("")}</div>`;

function repoCard(t) {
  const len = t.name.length;
  const size = len > 20 ? 76 : len > 14 ? 86 : 96;
  return `<!doctype html><html><head><meta charset="utf-8"><style>${base}${cardCss(t.accent)}
  .body{position:absolute;left:80px;top:168px;width:720px}
  .kind{font-size:19px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:${t.accent};margin-bottom:18px}
  h1{font-size:${size}px;line-height:1.02;font-weight:750;letter-spacing:-.035em;margin-bottom:26px}
  .tag{font-size:29px;line-height:1.38;color:${C.body};max-width:690px}
  .art{position:absolute;right:70px;top:150px}
  </style></head><body><div class="card">
  <div class="top"><div class="org">${mark(44)}AgentTooling</div>
    <div class="url mono">github.com/AgentTooling/${esc(t.name)}</div></div>
  <div class="body"><div class="kind">${esc(t.kind)}</div><h1>${esc(t.name).replace(/-/g, "-<wbr>")}</h1><p class="tag">${esc(t.tagline)}</p></div>
  <div class="art">${badge(t.name, t.accent, 380)}</div>
  ${chips(t.harnessLabel ?? "Works with", t.harnesses ?? SIX)}
  <div class="stripe"></div></div></body></html>`;
}

function orgCard() {
  return `<!doctype html><html><head><meta charset="utf-8"><style>${base}${cardCss(C.brand)}
  .body{position:absolute;left:80px;top:150px;width:760px}
  h1{font-size:96px;line-height:1;font-weight:750;letter-spacing:-.035em;margin-bottom:28px}
  .tag{font-size:32px;line-height:1.35;color:${C.body};max-width:720px}
  .art{position:absolute;right:90px;top:140px}
  </style></head><body><div class="card">
  <div class="top"><div class="org"></div><div class="url mono">github.com/AgentTooling</div></div>
  <div class="body"><h1>AgentTooling</h1>
    <p class="tag">Skills, rules, and installers for coding agents, written once and used in every harness.</p></div>
  <div class="art">${mark(360)}</div>
  ${chips("Works with", SIX)}
  <div class="stripe"></div></div></body></html>`;
}

function shoot(html, outFile, w, h) {
  const page = join(scratch, `page-${w}x${h}-${Math.random().toString(36).slice(2)}.html`);
  writeFileSync(page, html);
  execFileSync(CHROME, ["--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
    `--window-size=${w},${h}`, `--screenshot=${outFile}`, `file://${page}`], { stdio: "ignore" });
}

try {
  writeFileSync(join(brandDir, "agenttooling-logo.svg"), logoSvg());
  for (const px of [1024, 512]) {
    shoot(`<!doctype html><html><head><style>${base}svg{display:block;width:${px}px;height:${px}px}</style></head><body>${logoSvg()}</body></html>`,
      join(brandDir, `agenttooling-logo-${px}.png`), px, px);
  }
  for (const t of tools) shoot(repoCard(t), join(brandDir, `social-${t.name}.png`), 1280, 640);
  shoot(orgCard(), join(assetsDir, "og.png"), 1280, 640);
  console.log(`rendered ${3 + tools.length} images`);
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
