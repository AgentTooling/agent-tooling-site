// Shared brand data for the site and the rendered images: palette, logo mark, icons, and the tool list.

export const SITE_URL = "https://agenttooling.lazyway.io/";
export const ORG_URL = "https://github.com/AgentTooling";

export const C = {
  ink: "#11151B",
  raised: "#171C24",
  line: "#262D38",
  text: "#ECE8DF",
  body: "#C3C8CF",
  muted: "#9AA3AF",
  brand: "#F2A93B",
};

export const SIX = ["Claude Code", "Codex", "Gemini CLI", "Antigravity", "Cline", "OpenCode"];

// Point-top hexagon path centred on (cx, cy).
export const hex = (cx, cy, r) =>
  [-90, -30, 30, 90, 150, 210]
    .map((a, i) => {
      const t = (a * Math.PI) / 180;
      return `${i ? "L" : "M"}${(cx + r * Math.cos(t)).toFixed(1)} ${(cy + r * Math.sin(t)).toFixed(1)}`;
    })
    .join(" ") + " Z";

const markPaths = (nut, prompt) => `
  <path d="${hex(256, 256, 170)}" fill="none" stroke="${nut}" stroke-width="34" stroke-linejoin="round"/>
  <path d="M190 204 L248 256 L190 308" fill="none" stroke="${prompt}" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/>
  <path d="M276 308 H330" stroke="${prompt}" stroke-width="32" stroke-linecap="round"/>`;

// The mark alone, transparent background.
export const mark = (size, attrs = "") =>
  `<svg width="${size}" height="${size}" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"${attrs}>${markPaths(C.brand, C.text)}</svg>`;

// The avatar: mark on a full-bleed ink square.
export const logoSvg = (size = 1024) =>
  `<svg width="${size}" height="${size}" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><rect width="512" height="512" fill="${C.ink}"/>${markPaths(C.brand, C.text)}</svg>`;

// Line icons in a 200x200 box, stroked with currentColor.
export const glyphs = {
  dox: `<path d="M64 52 V148 M64 84 H112 M64 148 H112 M112 84 V116 H148"/>
        <circle cx="64" cy="44" r="12" fill="currentColor"/><circle cx="120" cy="84" r="9" fill="currentColor"/>
        <circle cx="120" cy="148" r="9" fill="currentColor"/><circle cx="156" cy="116" r="9" fill="currentColor"/>`,
  "goal-ledger": `<rect x="44" y="28" width="112" height="144" rx="12"/>
        <path d="M62 64 L70 72 L84 56 M98 64 H138 M62 100 L70 108 L84 92 M98 100 H138 M98 136 H138"/>
        <circle cx="72" cy="136" r="9"/>`,
  "agentic-tests": `<path d="M100 28 L156 48 V98 C156 136 132 158 100 172 C68 158 44 136 44 98 V48 Z"/>
        <path d="M74 100 L92 118 L128 80"/>`,
  "playwright-fieldkit": `<rect x="28" y="40" width="144" height="116" rx="12"/><path d="M28 70 H172"/>
        <circle cx="46" cy="55" r="3" fill="currentColor"/><circle cx="58" cy="55" r="3" fill="currentColor"/>
        <path d="M94 88 V140 L106 128 L116 148 L126 143 L116 123 L133 122 Z" fill="currentColor" stroke-width="4"/>`,
  "compose-helper": `<rect x="44" y="36" width="112" height="36" rx="8"/><rect x="44" y="82" width="112" height="36" rx="8"/>
        <rect x="44" y="128" width="112" height="36" rx="8"/>
        <path d="M72 46 V62 M92 46 V62 M72 92 V108 M92 92 V108 M72 138 V154 M92 138 V154"/>`,
  "portable-agent-authoring": `<path d="M56 28 H116 L148 60 V172 H56 Z"/><path d="M116 28 V60 H148"/>
        <path d="M76 92 H128 M76 116 H128 M76 140 H108"/>`,
  "herdr-subagent": `<rect x="28" y="40" width="144" height="120" rx="12"/><path d="M100 40 V160 M100 100 H172"/>
        <path d="M46 78 L60 90 L46 102 M68 102 H82"/><path d="M116 70 H152 M116 130 H144"/>`,
  "anthropic-document-skills": `<path d="M78 40 H134 L156 62 V150"/><path d="M64 54 H120 L142 76 V164"/>
        <path d="M44 68 H104 L128 92 V178 H44 Z"/><path d="M62 112 H108 M62 134 H108 M62 156 H92"/>`,
  "agent-guardrails": `<path d="M48 56 V164 M152 56 V164 M36 84 H164 M36 124 H164"/>
        <circle cx="48" cy="50" r="8" fill="currentColor"/><circle cx="152" cy="50" r="8" fill="currentColor"/>`,
};

// Icon inside a faint hex, sized to `size` px.
export const badge = (name, accent, size) => `
<svg width="${size}" height="${size}" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="color:${accent}">
  <path d="${hex(200, 200, 190)}" fill="${accent}" fill-opacity=".08" stroke="${accent}" stroke-opacity=".4" stroke-width="${size < 120 ? 10 : 3}" stroke-linejoin="round"/>
  <g transform="translate(80 80) scale(1.2)" fill="none" stroke="currentColor" stroke-width="${size < 120 ? 11 : 7}" stroke-linecap="round" stroke-linejoin="round">${glyphs[name]}</g>
</svg>`;

// group: where the tool sits on the site. install: README anchor of its install section.
// needs: an extra prerequisite worth stating up front.
export const tools = [
  { name: "dox", group: "toolkits", accent: "#5BB4F0", kind: "Agent Skills toolkit",
    install: "install-for-antigravity-cli-codex-claude-code-gemini-cli-cline-and-opencode",
    tagline: "A documentation tree that gives coding agents precise project context, walked root to leaf before every edit." },
  { name: "goal-ledger", group: "toolkits", accent: "#6FCF8E", kind: "Agent Skills toolkit", install: "install",
    tagline: "A git-tracked execution record for multi-phase agent work: crash recovery, handoff, branch isolation, safe squash." },
  { name: "agentic-tests", group: "toolkits", accent: "#B6DD6A", kind: "Agent Skills toolkit", install: "install",
    tagline: "Lock down your code, refactor without fear: behavior-locking tests, mutation checks, frozen-suite refactoring." },
  { name: "playwright-fieldkit", group: "toolkits", accent: "#45CDBE", kind: "Agent Skills toolkit", install: "quick-start",
    needs: "Node.js 18+ and a Playwright browser",
    tagline: "Hands and eyes on the web: crawl, debug, record, and test live sites through deterministic Playwright scripts." },
  { name: "compose-helper", group: "toolkits", accent: "#8F96F5", kind: "Agent Skills toolkit", install: "quick-install",
    needs: "Docker Compose",
    tagline: "A safe docker compose wrapper, plus the rules that stop agents from wiping volumes or hanging on logs." },
  { name: "portable-agent-authoring", group: "authors", accent: "#C792EA", kind: "Authoring guides & skills",
    install: "install-the-guides-as-skills",
    tagline: "Vendor-neutral guides for writing skills, rules, and workflows that run in every harness." },
  { name: "herdr-subagent", group: "more", accent: "#F29BC0", kind: "Agent Skill", install: "install",
    harnesses: ["opencode", "agy", "codex", "claude"], harnessLabel: "Drives", needs: "herdr",
    tagline: "Run another coding agent as a visible, steerable pseudo-subagent in a herdr pane, reporting back through a compact file." },
  { name: "agent-guardrails", group: "more", accent: "#F2786D", kind: "Permissions & hooks", install: "install",
    tagline: "Scoped permission allowlists and a protected-branch push guard, for teams that can't use bypass mode." },
  { name: "anthropic-document-skills", group: "more", accent: "#E8CF6A", kind: "Unofficial packaging", install: "install",
    needs: "LibreOffice, Poppler, and other system tools",
    tagline: "Anthropic's docx, pptx, xlsx & pdf skills, with an installer and runtime for every harness." },
];

export const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
