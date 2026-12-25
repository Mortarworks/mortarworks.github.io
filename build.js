// Mortarworks site by generalwrex. Created 2026-12-05.
// Read the LICENSE file before using any of this code.
//
// Builds the site from src\ into docs\ (GitHub Pages serves docs\ as it is).
//   node build.js           build once
//   node build.js --serve   build, serve http://127.0.0.1:8795/ and rebuild when src\ changes
//
// A page is src\<section>\<name>.md (or src\index.md) with a small header:
//   ---
//   title: Logic
//   description: one line for search results
//   ---
// Sections and their menus are in src\nav.json.

const fs = require("fs");
const path = require("path");
const http = require("http");
const { marked } = require("marked");

const SRC = path.join(__dirname, "src");
// A preview copy can live under a folder of the real site: BASE=/newsite OUT=preview\newsite node build.js
// (every local link gets the folder in front, and the pages ask search engines not to list them).
const BASE = (process.env.BASE || "").replace(/\/$/, "");
const OUT = process.env.OUT ? path.resolve(process.env.OUT) : path.join(__dirname, "docs");
const PORT = Number(process.env.PORT) || 8795;

// The real address of the site. mortarworks.github.io serves the same files as a backup;
// every page names this one as canonical so search results point here.
const CSS_V = require("crypto").createHash("md5").update(fs.readFileSync(path.join(__dirname, "src", "assets", "style.css"))).digest("hex").slice(0, 8);
const SITE = "https://mortarworks.dev";

// Visitor stats: GoatCounter (no cookies, dashboard with a login at https://<code>.goatcounter.com).
// Empty = off. Counts page views, plus clicks on links and buttons as events ("click: <where>").
const GOATCOUNTER = "mortarworks";

function statsScript() {
  if (!GOATCOUNTER) return "";
  return `<script data-goatcounter="https://${GOATCOUNTER}.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<script>
document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest("a, button");
  if (!a || !window.goatcounter || !window.goatcounter.count) return;
  var href = a.getAttribute("href") || "";
  var where = href ? (href.charAt(0) === "#" ? location.pathname + href : href) : (a.getAttribute("aria-label") || a.textContent.trim()).slice(0, 60);
  window.goatcounter.count({ path: "click: " + where, title: (a.textContent || "").trim().slice(0, 80) + " (on " + location.pathname + ")", event: true });
});
</script>`;
}

marked.use({ gfm: true });

// headings get ids so pages can link to #parts
marked.use({
  renderer: {
    heading({ tokens, depth }) {
      const text = this.parser.parseInline(tokens);
      const id = text.replace(/<[^>]+>/g, "").toLowerCase().replace(/&[a-z]+;/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
      return `<h${depth} id="${id}">${text}</h${depth}>\n`;
    },
    // pictures open full size when clicked
    image({ href, title, text }) {
      return `<a class="pic" href="${href}" target="_blank" rel="noopener"><img src="${href}" alt="${esc(text)}"${title ? ` title="${esc(title)}"` : ""} loading="lazy"></a>`;
    },
  },
});

function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

function readPage(file) {
  let text = fs.readFileSync(file, "utf8").replace(/^﻿/, "");
  const meta = {};
  const m = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  if (m) {
    for (const line of m[1].split(/\r?\n/)) {
      const kv = line.match(/^(\w+):\s*(.*)$/);
      if (kv) meta[kv[1]] = kv[2].trim().replace(/^"(.*)"$/, "$1");
    }
    text = text.slice(m[0].length);
  }
  return { meta, body: marked.parse(text) };
}

function urlOf(rel) {
  rel = rel.replace(/\\/g, "/").replace(/\.md$/, ".html");
  if (rel === "index.html") return "/";
  if (rel.endsWith("/index.html")) return "/" + rel.slice(0, -"index.html".length);
  return "/" + rel;
}

function layout(page, nav) {
  const sec = page.section && nav[page.section];
  const title = [page.meta.title, sec && sec.name, "Mortarworks"].filter(Boolean)
    .filter((t, i, a) => a.indexOf(t) === i).join(" - ");
  let side = "", pager = "", links = "", crumb = "", menu = "";
  if (sec) {
    crumb = `<a class="crumb" href="${sec.pages[0].url}"><img src="${sec.icon}" alt=""><span>${esc(sec.name)}</span></a>`;
    const own = (sec.curse ? `<a href="${sec.curse}">CurseForge</a>` : "") +
      (sec.play ? `<a href="${sec.play}">Google Play</a>` : "") +
      (sec.repo ? `<a href="${sec.repo}">GitHub</a><a href="${sec.repo}/issues">Issues</a>` : "");
    if (own) links = `<nav class="links">${own}</nav><span class="bar-sep"></span>`;
    menu = `<button class="menu" aria-label="Pages" onclick="document.body.classList.toggle('nav-open')">&#9776;</button>`;
    side = `<aside class="side"><div class="side-title"><img src="${sec.icon}" alt=""> ${esc(sec.name)}</div><nav>` +
      sec.pages.map(p => p.group
        ? `<div class="side-group">${esc(p.group)}</div>`
        : `<a href="${p.url}"${p.url === page.url ? ' class="on"' : ""}>${esc(p.title)}</a>`).join("") +
      `</nav></aside>`;
    const list = sec.pages.filter(p => p.url);
    const i = list.findIndex(p => p.url === page.url);
    if (i >= 0) {
      const prev = list[i - 1], next = list[i + 1];
      pager = `<div class="pager">${prev ? `<a href="${prev.url}">&larr; ${esc(prev.title)}</a>` : "<span></span>"}` +
        `${next ? `<a href="${next.url}">${esc(next.title)} &rarr;</a>` : ""}</div>`;
    }
  }
  // Sections without a public repo (apps) send bugs to the Discord instead.
  const bug = !sec ? "" : sec.repo ? ` Found a bug or have an idea? <a href="${sec.repo}/issues/new/choose">Open an issue</a>.`
    : ` Found a bug or have an idea? Tell me on <a href="https://discord.gg/FcyJtQF74K">Discord</a>.`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
${BASE ? '<meta name="robots" content="noindex">\n' : ""}<meta name="description" content="${esc(page.meta.description || "Mortarworks: WoW Forever addons, tools for addon makers and Android apps by generalwrex (Natop in game).")}">
<link rel="canonical" href="${SITE}${page.url}">
<link rel="icon" href="${sec ? sec.icon : "/assets/mortarworks-64.png"}">
<link rel="stylesheet" href="/assets/style.css?v=${CSS_V}">${statsScript() ? "\n" + statsScript() : ""}
</head>
<body${sec ? ' class="has-side"' : ""}>
<header class="top">
<a class="brand" href="/"><img src="/assets/mortarworks-64.png" alt=""><span>Mortarworks</span></a>${crumb}
<span class="grow"></span>${links}<nav class="site"><a href="/projects.html"${page.url === "/projects.html" ? ' aria-current="page"' : ""}>Projects</a><a class="gold" href="https://discord.gg/FcyJtQF74K">Discord</a></nav>${menu}
</header>
<div class="wrap">${side}
<main class="content">
${page.body}${pager}
<footer>Made by generalwrex (Natop in game) at Mortarworks. Come hang out on <a href="https://discord.gg/FcyJtQF74K">Discord</a>.${bug}</footer>
</main>
</div>
<div id="zoom" role="dialog" aria-modal="true" aria-label="Pictures" hidden><div class="strip"></div><button class="z-x" aria-label="Close">&#10005;</button><button class="z-go z-back" aria-label="Previous picture">&#8249;</button><button class="z-go z-next" aria-label="Next picture">&#8250;</button><p class="z-text"></p></div>
<script>
// Pictures open full screen in a strip that scrolls sideways, so a finger can swipe through them (iPad, phone),
// and arrows, keys or the buttons do the same on a PC. Pictures that belong together are in one strip.
(() => {
  const box = document.getElementById("zoom"), strip = box.querySelector(".strip"), text = box.querySelector(".z-text");
  const back = box.querySelector(".z-back"), next = box.querySelector(".z-next");
  const groups = new Map();
  let opener = null, at = 0, count = 0;
  document.querySelectorAll(".phones img, .tk-row > img, .sw-row > img, .shots img, .tk-banner").forEach(img => {
    const key = img.closest(".shots, .phones") || document.body;
    if (!groups.has(key)) groups.set(key, []);
    const group = groups.get(key), index = group.push(img) - 1;
    img.classList.add("zoomable");
    img.addEventListener("click", e => { e.preventDefault(); open(group, index, img); });
  });
  // The picture in view and the ones beside it are loaded, the rest wait until they're close.
  const show = index => {
    at = index;
    [at, at + 1, at - 1].forEach(i => { const pic = strip.children[i] && strip.children[i].firstElementChild; if (pic && !pic.src) pic.src = pic.dataset.src; });
    text.textContent = strip.children[at].firstElementChild.alt + (count > 1 ? "  " + (at + 1) + " / " + count : "");
    back.hidden = at === 0; next.hidden = at >= count - 1;
  };
  const go = (index, smooth) => {
    if (index < 0 || index >= count) return;
    strip.scrollTo({ left: index * strip.clientWidth, behavior: smooth ? "smooth" : "instant" });
    show(index);
  };
  const open = (group, index, from) => {
    opener = from; count = group.length;
    strip.replaceChildren(...group.map(img => {
      const slide = document.createElement("div"), pic = document.createElement("img");
      slide.className = "slide"; pic.dataset.src = img.dataset.full || img.src; pic.alt = img.alt; pic.draggable = false;
      slide.append(pic); return slide;
    }));
    box.hidden = false; document.documentElement.classList.add("zoomed");
    go(index, false);
    box.querySelector(".z-x").focus({ preventScroll: true });
    requestAnimationFrame(() => box.classList.add("on"));
  };
  const close = () => {
    box.classList.remove("on"); document.documentElement.classList.remove("zoomed");
    setTimeout(() => { box.hidden = true; strip.replaceChildren(); }, 180);
    // Back on the page, the last picture looked at is in view.
    if (opener) opener.scrollIntoView({ block: "nearest" });
  };
  strip.addEventListener("scroll", () => {
    if (box.hidden || !strip.clientWidth || !strip.children.length) return;
    const index = Math.min(count - 1, Math.max(0, Math.round(strip.scrollLeft / strip.clientWidth)));
    if (index !== at) show(index);
  }, { passive: true });
  // Turning the iPad changes the width: stay on the same picture.
  let turning = 0;
  new ResizeObserver(() => { if (!box.hidden) { const keep = turning ? turning.keep : at; if (turning) clearTimeout(turning.timer); strip.scrollTo({ left: keep * strip.clientWidth, behavior: "instant" }); turning = { keep, timer: setTimeout(() => { go(keep, false); turning = 0; }, 250) }; } }).observe(strip);
  box.addEventListener("click", e => { if (e.target.closest(".z-back")) go(at - 1, true); else if (e.target.closest(".z-next")) go(at + 1, true); else if (e.target.tagName !== "IMG") close(); });
  addEventListener("keydown", e => {
    if (box.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") { e.preventDefault(); go(at - 1, true); }
    if (e.key === "ArrowRight") { e.preventDefault(); go(at + 1, true); }
  });
})();
</script>
</body>
</html>
`;
}

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, out); else out.push(p);
  }
  return out;
}

function build() {
  const nav = JSON.parse(fs.readFileSync(path.join(SRC, "nav.json"), "utf8"));
  fs.rmSync(OUT, { recursive: true, force: true });
  fs.mkdirSync(OUT, { recursive: true });
  let pages = 0, files = 0;
  const known = new Set();
  for (const file of walk(SRC)) {
    const rel = path.relative(SRC, file);
    if (rel === "nav.json") continue;
    const dest = path.join(OUT, rel.replace(/\.md$/, ".html"));
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    if (file.endsWith(".md")) {
      const { meta, body } = readPage(file);
      const first = rel.replace(/\\/g, "/").split("/");
      const page = { meta, body, url: urlOf(rel), section: first.length > 1 ? first[0] : null };
      known.add(page.url);
      fs.writeFileSync(dest, layout(page, nav));
      pages++;
    } else {
      fs.copyFileSync(file, dest);
      known.add("/" + rel.replace(/\\/g, "/"));
      files++;
    }
  }
  fs.writeFileSync(path.join(OUT, ".nojekyll"), "");
  // every local link and picture must exist
  const bad = [];
  for (const file of walk(OUT).filter(f => f.endsWith(".html"))) {
    const html = fs.readFileSync(file, "utf8");
    for (const m of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
      const u = m[1];
      if (!known.has(u) && !known.has(u.replace(/\/$/, "/index.html").replace(/^\/$/, "/")))
        bad.push(path.relative(OUT, file) + " -> " + u);
    }
  }
  if (BASE) for (const file of walk(OUT).filter(f => f.endsWith(".html") || f.endsWith(".css"))) {
    const text = fs.readFileSync(file, "utf8")
      .replace(/(href|src)="\/(?!\/)/g, `$1="${BASE}/`)
      .replace(/url\(\/(?!\/)/g, `url(${BASE}/`);
    fs.writeFileSync(file, text);
  }
  console.log(`built ${pages} pages, ${files} files` + (bad.length ? `\nBROKEN LINKS:\n  ${bad.join("\n  ")}` : ", links ok"));
  return bad.length;
}

function serve() {
  const types = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".png": "image/png", ".js": "text/javascript", ".svg": "image/svg+xml", ".ico": "image/x-icon" };
  http.createServer((req, res) => {
    let u = decodeURIComponent(req.url.split("?")[0]);
    if (u.endsWith("/")) u += "index.html";
    const file = path.join(OUT, u);
    if (!file.startsWith(OUT) || !fs.existsSync(file)) { res.writeHead(404); return res.end("not found"); }
    res.writeHead(200, { "Content-Type": types[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-store" });
    fs.createReadStream(file).pipe(res);
  }).listen(PORT, "127.0.0.1", () => console.log(`serving http://127.0.0.1:${PORT}/`));
  let t;
  fs.watch(SRC, { recursive: true }, () => { clearTimeout(t); t = setTimeout(() => { try { build(); } catch (e) { console.error(e.message); } }, 150); });
}

const broken = build();
if (process.argv.includes("--serve")) serve(); else process.exitCode = broken ? 1 : 0;
