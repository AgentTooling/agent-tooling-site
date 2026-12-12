// Generates the static site in ./docs (the GitHub Pages source). No dependencies.
// Usage: node build-site.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { C, ORG_URL, SITE_URL, SIX, badge, esc, mark, tools } from "./brand.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const docs = join(root, "docs");
mkdirSync(join(docs, "assets"), { recursive: true });

const title = "AgentTooling";
const description =
  "Open-source skills, rules, and agent-guided installers that give coding agents project context, durable plans, disciplined tests, and safe defaults in every harness.";

const repo = (t) => `${ORG_URL}/${t.name}`;

function card(t) {
  const works = t.harnesses ? `${t.harnessLabel} ${t.harnesses.join(", ")}` : "All six harnesses";
  return `
      <article class="tool" style="--accent:${t.accent}">
        <div class="tool-head">
          ${badge(t.name, t.accent, 56)}
          <div>
            <p class="kind">${esc(t.kind)}</p>
            <h3><a href="${repo(t)}">${esc(t.name)}</a></h3>
          </div>
        </div>
        <p class="tagline">${esc(t.tagline)}</p>
        <dl class="meta">
          <div><dt>Works with</dt><dd>${esc(works)}</dd></div>${t.needs ? `
          <div><dt>Needs</dt><dd>${esc(t.needs)}</dd></div>` : ""}
        </dl>
        <div class="links">
          <a class="btn btn-small" href="${repo(t)}#${t.install}">Install</a>
          <a class="text-link" href="${repo(t)}">Repository</a>
        </div>
      </article>`;
}

const section = (id, heading, intro, group) => `
    <section class="group" id="${id}" aria-labelledby="${id}-h">
      <div class="group-head">
        <h2 id="${id}-h">${heading}</h2>
        <p>${intro}</p>
      </div>
      <div class="grid">${tools.filter((t) => t.group === group).map(card).join("")}
      </div>
    </section>`;

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="${C.ink}">
<script>try{var t=localStorage.getItem("at-theme");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-theme",t);}catch(e){}</script>
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="canonical" href="${SITE_URL}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${SITE_URL}">
<meta property="og:image" content="${SITE_URL}assets/og.png">
<meta property="og:image:width" content="1280">
<meta property="og:image:height" content="640">
<meta name="twitter:card" content="summary_large_image">
<style>
  :root{
    --ink:${C.ink};--raised:${C.raised};--line:${C.line};--text:${C.text};--body:${C.body};--muted:${C.muted};--brand:${C.brand};
    --btn-ink:${C.ink};--btn-bg:rgba(255,255,255,.03);--dot:rgba(236,232,223,.06);--glow:rgba(242,169,59,.12);--step-bg:rgba(242,169,59,.14);
    --kind-mix:var(--accent);
    color-scheme:dark;
  }
  @media (prefers-color-scheme:light){
    :root:not([data-theme="dark"]){
      --ink:#FAF8F4;--raised:#FFFFFF;--line:#E3DDD2;--text:#14181F;--body:#373E49;--muted:#5E6775;--brand:#B8700A;
      --btn-ink:#FFFFFF;--btn-bg:rgba(20,24,31,.03);--dot:rgba(20,24,31,.07);--glow:rgba(217,138,24,.14);--step-bg:rgba(184,112,10,.12);
      --kind-mix:color-mix(in srgb, var(--accent) 68%, #11151B);
      color-scheme:light;
    }
  }
  :root[data-theme="light"]{
    --ink:#FAF8F4;--raised:#FFFFFF;--line:#E3DDD2;--text:#14181F;--body:#373E49;--muted:#5E6775;--brand:#B8700A;
    --btn-ink:#FFFFFF;--btn-bg:rgba(20,24,31,.03);--dot:rgba(20,24,31,.07);--glow:rgba(217,138,24,.14);--step-bg:rgba(184,112,10,.12);
    --kind-mix:color-mix(in srgb, var(--accent) 68%, #11151B);
    color-scheme:light;
  }
  *{box-sizing:border-box}
  html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}
  body{margin:0;background:var(--ink);color:var(--body);font:16px/1.6 system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",sans-serif;-webkit-font-smoothing:antialiased}
  a{color:inherit}
  h1,h2,h3{color:var(--text);margin:0;letter-spacing:-.02em}
  .wrap{width:100%;max-width:1120px;margin:0 auto;padding:0 24px}
  .skip{position:absolute;left:-9999px}
  .skip:focus{left:16px;top:16px;background:var(--brand);color:var(--ink);padding:8px 12px;border-radius:6px;z-index:10}
  :focus-visible{outline:2px solid var(--brand);outline-offset:3px;border-radius:4px}

  .top{border-bottom:1px solid var(--line)}
  .top .wrap{display:flex;align-items:center;justify-content:space-between;gap:16px;height:64px}
  .brand{display:flex;align-items:center;gap:10px;color:var(--text);font-weight:650;font-size:18px;text-decoration:none}
  .brand svg path[stroke="${C.text}"], .hero-mark path[stroke="${C.text}"]{stroke:var(--text)}
  .nav{display:flex;align-items:center;gap:22px;font-size:15px}
  .nav a{color:var(--muted);text-decoration:none}
  .nav a:hover{color:var(--text)}
  .theme-btn{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;padding:0;border-radius:999px;border:1.5px solid var(--line);background:var(--btn-bg);color:var(--muted);cursor:pointer;font-size:15px;line-height:1;transition:border-color .15s,color .15s}
  .theme-btn:hover{border-color:var(--muted);color:var(--text)}

  .hero{padding:88px 0 72px;background:
      radial-gradient(circle at 1px 1px, var(--dot) 1px, transparent 0) 0 0/28px 28px,
      radial-gradient(700px 420px at 85% 30%, var(--glow), transparent 70%)}
  .hero .wrap{display:grid;grid-template-columns:1fr auto;gap:48px;align-items:center}
  .eyebrow{display:inline-block;font-size:13px;font-weight:650;letter-spacing:.12em;text-transform:uppercase;color:var(--brand);margin:0 0 18px}
  .hero h1{font-size:clamp(36px,6vw,60px);line-height:1.05;font-weight:750;letter-spacing:-.035em;max-width:14em}
  .lede{font-size:clamp(17px,2.2vw,20px);max-width:36em;margin:22px 0 30px}
  .cta{display:flex;flex-wrap:wrap;gap:12px}
  .btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 20px;border-radius:10px;font-weight:600;font-size:15px;text-decoration:none;border:1.5px solid var(--line);color:var(--text);background:var(--btn-bg)}
  .btn:hover{border-color:var(--muted)}
  .btn-primary{background:var(--brand);border-color:var(--brand);color:var(--btn-ink)}
  .btn-primary:hover{filter:brightness(1.08);border-color:var(--brand)}
  .harnesses{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:36px;padding:0;list-style:none}
  .harnesses li{font-size:14px;font-weight:550;color:var(--text);border:1.5px solid var(--line);padding:4px 12px;border-radius:999px}
  .harnesses .label{border:0;padding:0 4px 0 0;color:var(--muted);font-weight:500}
  .hero-mark{width:220px;height:220px}

  main section{padding:64px 0 8px}
  .group-head{display:flex;flex-wrap:wrap;align-items:baseline;justify-content:space-between;gap:8px 24px;margin-bottom:24px}
  .group-head h2{font-size:28px}
  .group-head p{margin:0;color:var(--muted);max-width:40em}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:16px}
  .tool{display:flex;flex-direction:column;gap:14px;background:var(--raised);border:1px solid var(--line);border-top:3px solid var(--accent);border-radius:14px;padding:22px}
  .tool-head{display:flex;align-items:center;gap:14px}
  .tool-head svg{flex:none}
  .kind{margin:0;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--kind-mix)}
  .tool h3{font-size:21px;line-height:1.25;overflow-wrap:anywhere}
  .tool h3 a{text-decoration:none}
  .tool h3 a:hover{text-decoration:underline;text-decoration-color:var(--accent);text-underline-offset:4px}
  .tagline{margin:0;flex:1}
  .meta{margin:0;display:grid;gap:4px;font-size:14px}
  .meta div{display:flex;gap:8px}
  .meta dt{color:var(--muted);min-width:5.5em}
  .meta dd{margin:0;color:var(--text)}
  .links{display:flex;align-items:center;gap:18px;padding-top:4px}
  .btn-small{min-height:40px;padding:0 16px;font-size:14px}
  .text-link{font-size:14px;color:var(--muted);text-underline-offset:4px}
  .text-link:hover{color:var(--text)}

  .steps{list-style:none;padding:0;margin:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px;counter-reset:step}
  .steps li{counter-increment:step;background:var(--raised);border:1px solid var(--line);border-radius:14px;padding:22px}
  .steps li::before{content:counter(step);display:inline-grid;place-items:center;width:32px;height:32px;border-radius:50%;background:var(--step-bg);color:var(--brand);font-weight:700;margin-bottom:12px}
  .steps h3{font-size:18px;margin-bottom:6px}
  .steps p{margin:0}

  footer.site{margin-top:72px;border-top:1px solid var(--line);padding:32px 0 48px;font-size:14px;color:var(--muted)}
  footer.site .wrap{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px 32px}
  footer.site p{margin:0;max-width:44em}
  footer.site a{color:var(--text);text-underline-offset:3px}

  @media (max-width:760px){
    .hero .wrap{grid-template-columns:1fr}
    .hero-mark{display:none}
    .hero{padding:56px 0 48px}
  }
  @media (max-width:600px){
    .wrap{padding:0 16px}
    .nav{gap:16px}
    .nav .optional{display:none}
  }
  @media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="./" aria-label="AgentTooling home">${mark(30, ' aria-hidden="true"')}AgentTooling</a>
    <nav class="nav" aria-label="Main">
      <a href="#toolkits">Toolkits</a>
      <a class="optional" href="#how">How installs work</a>
      <a href="${ORG_URL}">GitHub</a>
      <button class="theme-btn" id="theme-toggle" type="button" aria-label="Toggle light or dark theme" title="Toggle theme">◐</button>
    </nav>
  </div>
</header>

<main id="main">
  <div class="hero">
    <div class="wrap">
      <div>
        <p class="eyebrow">Open source · every harness</p>
        <h1>Skills, rules, and installers for coding agents.</h1>
        <p class="lede">Toolkits that give your agent project context, durable plans, disciplined tests, and safe defaults. Each is written once as portable Agent Skills and installs into every harness you use.</p>
        <div class="cta">
          <a class="btn btn-primary" href="#toolkits">Browse the toolkits</a>
          <a class="btn" href="${ORG_URL}">View on GitHub</a>
        </div>
        <ul class="harnesses" aria-label="Supported harnesses">
          <li class="label">Works with</li>${SIX.map((h) => `<li>${h}</li>`).join("")}
        </ul>
      </div>
      ${mark(220, ' class="hero-mark" aria-hidden="true"')}
    </div>
  </div>

  <div class="wrap">${section("toolkits", "Toolkits", "Install any one on its own. Each repository has an install prompt you paste into your agent.", "toolkits")}
${section("authors", "For toolkit authors", "The guides every toolkit here is built to, installable as skills.", "authors")}
${section("more", "More tools", "Narrower tools for specific setups.", "more")}

    <section id="how" aria-labelledby="how-h">
      <div class="group-head">
        <h2 id="how-h">How installs work</h2>
        <p>Your agent does the install, and you stay in control of what changes.</p>
      </div>
      <ol class="steps">
        <li><h3>Paste the prompt</h3><p>Copy the install prompt from a toolkit's README into your coding agent. Prompts pin a release tag, so you know exactly what you get.</p></li>
        <li><h3>Your agent clones and reads</h3><p>It clones the repository with git and your existing credentials, then follows the toolkit's <code>AGENT-INSTALL.md</code> step by step.</p></li>
        <li><h3>You choose, it reports</h3><p>It asks which harnesses you use, merges into your instruction files instead of overwriting them, and reports every file it touched.</p></li>
      </ol>
    </section>
  </div>
</main>

<footer class="site">
  <div class="wrap">
    <p>Built to the <a href="${ORG_URL}/portable-agent-authoring">Portable Agent Authoring</a> guides. anthropic-document-skills is an unofficial packaging and is not affiliated with Anthropic.</p>
    <p><a href="${ORG_URL}">github.com/AgentTooling</a></p>
  </div>
</footer>
<script>
(function(){
  var btn=document.getElementById("theme-toggle");
  if(!btn)return;
  btn.addEventListener("click",function(){
    var r=document.documentElement,cur=r.getAttribute("data-theme");
    var sysLight=window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches;
    var next=(cur?cur==="light":sysLight)?"dark":"light";
    r.setAttribute("data-theme",next);
    try{localStorage.setItem("at-theme",next);}catch(e){}
  });
})();
</script>
</body>
</html>
`;

writeFileSync(join(docs, "index.html"), html);
writeFileSync(join(docs, "favicon.svg"), mark(64));
writeFileSync(join(docs, "CNAME"), new URL(SITE_URL).hostname + "\n");
writeFileSync(join(docs, ".nojekyll"), "");
console.log("built docs/");
