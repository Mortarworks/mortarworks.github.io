// Makes src/starwright/modding.html, the modding API reference, out of the game's MODDING.md, so the page is never
// older than the guide. deploy-dev.ps1 runs it. The plans under "Coming later" stay off the site.
const fs = require("fs"), path = require("path");
const { marked } = require(require.resolve("marked", { paths: ["L:/AISANDBOX/Mortarworks/site"] }));
const GUIDE = process.argv[2] || "L:/AISANDBOX/StarwrightCopies/game-test/MODDING.md";
let md = fs.readFileSync(GUIDE, "utf8").replace(/\r\n/g, "\n").split("\n## Coming later")[0];

// Steam isn't switched on in the game yet, so nobody can upload to the Workshop or get mods from it. Until then the page
// says so instead of what the guide says about it. Once it works: true.
const WORKSHOP = false;
if (!WORKSHOP) {
  const swap = (find, text) => { if (!find.test(md)) throw new Error("the guide changed, look at the Workshop parts: " + find); md = md.replace(find, () => text); };
  swap(/- Mods that are on the Steam Workshop come from there[\s\S]*?sent by the host's game\.\n/, "- The mods are sent by the host's game, and they're only used in that game.\n");
  swap(/That's also where it is for mods from the Workshop and for a host's mods\./, "That's also where it is for a host's mods.");
  swap(/When you play through Steam, your own mods have[\s\S]*?one Workshop item:/, "You can't upload mods from the game yet. This is how to lay one out so it's ready: one mod is one folder, and that\nfolder is one Workshop item.");
  swap(/### Uploading it\n[\s\S]*?(?=\n## What mods can't do)/, "Only put in what you made yourself or are allowed to share.\n");
}

const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slug = s => s.toLowerCase().replace(/`/g, "").replace(/[^\w\- ]/g, "").trim().replace(/ /g, "-");

// The page's order, and what each part is called in the list on the left.
const GROUPS = [
  ["Getting started", { "Your first mod": "", "mod.json": "", "The Lua editor": "" }],
  ["API reference", { "Your mod": "mod", "Events": "", "The game's tables": "Game, Crew, Jobs...", "Jobs": "Jobs.add", "Planets": "Planets.addPlanet",
    "Landing sites": "Planets.addLandingSite", "Items": "Planets.addItem", "Screens": "", "Keys": "", "The ship": "Ship", "Mail": "Letters", "Red alerts": "", "Scenarios": "",
    "Pictures and sounds": "", "Settings": "", "Chat commands": "", "Saved data": "", "Saving data": "", "Pages from the internet": "", "Data files": "" }],
  ["Sharing your mod", { "Playing together": "Co-op", "When something goes wrong": "Finding mistakes", "Getting ready for the Steam Workshop": "Steam Workshop", "What mods can't do": "Limits" }],
];
// What each part is about, as code, on top of it.
const CALLS = {
  "Jobs": ["Jobs.add{ caller, pitch, cargo, station, ... } -> id"], "Planets": ["Planets.addPlanet{ id, name, ... }"],
  "Landing sites": ["Planets.addLandingSite{ planet, name, ... } -> number"], "Items": ["Planets.addItem{ id, name, ... } -> id"],
  "Keys": ["mod:key(name, key, fn)"], "Tweaks": ["mod:tweak(name, value)", "mod:tweak(name) -> value"],
  "Mail": ["mod:letter{ id, from, text, answers, ... } -> letter", "letter:send() -> sent", "letter:answer() -> number or nil"],
  "Red alerts": ["mod:alert{ title, call, ... } -> alert", "alert:start() -> started"],
  "Pictures and sounds": ["mod:sound(file, volume)", "screen:picture(file, options) -> widget"],
  "Settings": ["mod.settings.<id> -> value"], "Chat commands": ["mod:command(name, about, fn)"],
  "Saved data": ["mod.savedData -> table"], "Data files": ["mod:data(file) -> table"], "Dialogs": ["mod:dialog{ title, text, player, choices } -> shown"],
};

// Colors for Lua and JSON.
function paint(code, lang) {
  if (lang !== "lua" && lang !== "json") return esc(code);
  const lua = /(--[^\n]*)|("(?:\\.|[^"\\\n])*")|\b(\d+(?:\.\d+)?)\b|\b(local|function|end|if|then|else|elseif|return|for|in|do|while|and|or|not|repeat|until|break)\b|\b(true|false|nil)\b|\b(Game|Crew|Jobs|Planets|Stations|Shift|Ship|Starwright)\b|([A-Za-z_]\w*)(?=\s*[({])|([A-Za-z_]\w*)(?=\s*=[^=])/g;
  const json = /()("(?:\\.|[^"\\\n])*")(?=\s*:)|("(?:\\.|[^"\\\n])*")|\b(\d+(?:\.\d+)?)\b|\b(true|false|null)\b/g;
  const names = lang === "lua" ? ["c", "s", "n", "k", "n", "g", "f", "p"] : ["c", "p", "s", "n", "n"];
  let out = "", at = 0;
  for (const m of code.matchAll(lang === "lua" ? lua : json)) {
    out += esc(code.slice(at, m.index));
    const which = m.slice(1).findIndex(x => x);
    out += `<i class="${names[which]}">${esc(m[0])}</i>`;
    at = m.index + m[0].length;
  }
  return out + esc(code.slice(at));
}
const codeBlock = (text, lang) => `<div class="code"><div class="code-top"><span>${lang === "lua" ? "Lua" : lang === "json" ? "mod.json" : lang || ""}</span><button type="button" class="copy">Copy</button></div><pre><code>${paint(text, lang)}</code></pre></div>`;
const call = text => { const [a, b] = text.split(" -> "); return `<code class="call">${paint(a, "lua")}${b ? `<span class="gives"> &rarr; ${esc(b)}</span>` : ""}</code>`; };

const links = {};               // the guide's #names -> the page's
const functions = {};           // part -> its functions, for the list on the left
const used = new Set();
function newId(name) { let id = name, n = 2; while (used.has(id)) id = name + "-" + n++; used.add(id); return id; }
let part = "";
const inline = text => marked.parseInline(text);

// "Host only." and the like, as small labels.
function labels(text) {
  let tags = "";
  const take = (re, name, cls) => { if (re.test(text)) { text = text.replace(re, "").trim(); tags += `<span class="tag ${cls}">${name}</span>`; } };
  take(/\s*Host only\.?/, "host only", "host"); take(/\s*While loading only\.?/, "while loading", "load"); take(/\s*Needed\.$/, "required", "need");
  take(/\s*Needs `"\w+"` under `uses`\.?/, "needs uses", "load");
  return [text, tags];
}
function table(token) {
  const head = token.header.map(c => c.text), rows = token.rows.map(r => r.map(c => c.text));
  const calls = rows.length && rows.every(r => /^`(mod[:.]|screen:|Ship\.|Game\.|Crew\.|Jobs\.|Planets\.|Stations\.|Shift\.)/.test(r[0]));
  if (calls) return `<div class="fns">` + rows.map(r => {
    const sigs = [...r[0].matchAll(/`([^`]+)`/g)].map(m => m[1]);
    const [about, tags] = labels(r[1]);
    const ids = sigs.map(s => { const name = s.match(/^[\w.:]+/)[0]; const id = newId(name.replace(":", ".")); (functions[part] ||= []).push([name, id]); return id; });
    return `<article class="fn" id="${ids[0]}">${ids.slice(1).map(i => `<a id="${i}"></a>`).join("")}<div class="sig"><div>${sigs.map(call).join("")}</div>${tags}<a class="here" href="#${ids[0]}" aria-label="Link">#</a></div><p>${inline(about)}</p>${r[2] ? `<p class="limit">${esc(head[2])}: ${inline(r[2])}</p>` : ""}</article>`;
  }).join("") + `</div>`;
  if (head[0] === "Event") return `<div class="fns">` + rows.map(r => {
    const name = r[0].replace(/`/g, ""), id = newId(name), [about, tags] = labels(r[1]);
    (functions[part] ||= []).push([name, id]);
    return `<article class="fn" id="${id}"><div class="sig"><div><code class="call ev">${name}</code></div>${tags}<a class="here" href="#${id}" aria-label="Link">#</a></div><p>${inline(about)}</p><p class="has"><b>e</b> ${inline(r[2])}</p></article>`;
  }).join("") + `</div>`;
  return `<div class="tbl"><table class="props"><thead><tr>${head.map(h => `<th>${inline(h)}</th>`).join("")}</tr></thead><tbody>` + rows.map(r => {
    return "<tr>" + r.map((c, i) => { const [text, tags] = i === r.length - 1 ? labels(c) : [c, ""]; return `<td>${inline(text)}${tags ? " " + tags : ""}</td>`; }).join("") + "</tr>";
  }).join("") + `</tbody></table></div>`;
}
marked.use({ gfm: true, renderer: {
  code({ text, lang }) { return codeBlock(text, lang); },
  table(token) { return table(token); },
  heading({ text, depth }) {
    const id = newId(slug(text)); links[slug(text)] = id;
    return `<h${depth} id="${id}">${inline(text)}<a class="here" href="#${id}" aria-label="Link">#</a></h${depth}>` + (depth === 3 && CALLS[text] ? `<div class="calls">${CALLS[text].map(call).join("")}</div>` : "");
  },
} });

const [top, ...rest] = md.split(/\n(?=## )/);
const intro = top.replace(/^# .*\n/, "").replace(/\n- \[[\s\S]*$/, "").trim();
const parts = {}; for (const text of rest) parts[text.match(/^## (.*)/)[1]] = text.replace(/^## .*\n/, "");
let main = "", side = "";
for (const [group, list] of GROUPS) {
  main += `<div class="group">${group}</div>`; side += `<div class="side-group">${group}</div>`;
  for (const [name, label] of Object.entries(list)) {
    if (!parts[name]) throw new Error("the guide has no part called " + name);
    part = name; const id = newId(slug(name)); links[slug(name)] = id;
    // (**Crew** on a line of its own is a small heading)
    const text = parts[name].replace(/^\*\*([^*]+)\*\*$/gm, "### $1");
    const body = marked.parse(text);
    main += `<section id="${id}" data-name="${esc(name)}"><h2>${esc(/^(mod|Ship)$/.test(label) ? name : name)}<a class="here" href="#${id}" aria-label="Link">#</a></h2>` +
      (CALLS[name] ? `<div class="calls">${CALLS[name].map(call).join("")}</div>` : "") + body + `</section>`;
    side += `<div class="part"><a href="#${id}">${esc(name)}</a>` + (functions[name] ? `<div class="subs">${functions[name].map(([n, i]) => `<a href="#${i}">${esc(n)}</a>`).join("")}</div>` : "") + `</div>`;
    delete parts[name];
  }
}
if (Object.keys(parts).length) throw new Error("not on the page: " + Object.keys(parts));
const fix = html => html.replace(/href="#([^"]+)"/g, (all, id) => { const to = links[id] || (used.has(id) ? id : null); if (!to) throw new Error("nowhere to go: #" + id); return `href="#${to}"`; });
main = fix(main); side = fix(side);
const version = (md.match(/Which version of this API the game has \((\d+) now\)/) || [, "1"])[1];

const css = `
:root{--bg:#0f0e12;--panel:#17151b;--line:#2a2731;--text:#ddd8cf;--dim:#968f86;--gold:#e2b94f;--code:#0a090c}
*{box-sizing:border-box}html{scroll-padding-top:76px;-webkit-text-size-adjust:100%;color-scheme:dark}
body{margin:0;background:var(--bg);color:var(--text);font:15.5px/1.65 "Segoe UI",system-ui,sans-serif}
a{color:#f0c75e;text-decoration:none}a:hover{text-decoration:underline}
.bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;gap:14px;height:58px;padding:0 22px;background:#0c0b0ef2;border-bottom:1px solid #3a3020}
.bar img{width:28px;height:28px;border-radius:6px;display:block}.bar .name{display:flex;gap:10px;align-items:center;color:var(--gold);font-weight:700;font-size:17px}
.bar .v{font:12px Consolas,monospace;color:var(--dim);border:1px solid var(--line);border-radius:5px;padding:1px 7px}
.bar .find{margin-left:auto;width:min(320px,46vw);background:var(--panel);border:1px solid var(--line);border-radius:7px;color:var(--text);font:14px "Segoe UI",sans-serif;padding:8px 12px}
.find:focus{outline:2px solid var(--gold);outline-offset:-1px}.menu{display:none;background:var(--panel);border:1px solid var(--line);border-radius:7px;color:var(--text);font-size:17px;padding:4px 11px}
.page{display:flex}.side{position:sticky;top:58px;align-self:flex-start;width:290px;flex:none;height:calc(100vh - 58px);overflow-y:auto;padding:20px 10px 40px 22px;border-right:1px solid var(--line);scrollbar-width:thin;scrollbar-color:#3a3542 transparent}
.side-group,.group{font-size:12px;font-weight:700;letter-spacing:.09em;text-transform:uppercase;color:var(--dim)}.side-group{margin:20px 0 6px 10px}.side-group:first-child{margin-top:0}
.side a{display:block;padding:4px 10px;border-radius:6px;color:#bdb6ac;overflow-wrap:anywhere}.side a:hover{background:var(--panel);color:#fff;text-decoration:none}
.side .part.on>a{color:var(--gold);background:#211c12}.subs{display:none;margin:2px 0 6px 12px;border-left:1px solid var(--line);padding-left:4px}.part.on .subs,.finding .subs{display:block}
.subs a{font:13px/1.5 Consolas,monospace;padding:2px 9px;color:var(--dim)}.subs a.on{color:var(--gold)}.none{padding:6px 10px;color:var(--dim)}[hidden]{display:none!important}
main{flex:1;min-width:0;max-width:980px;padding:34px 48px 80px}h1{font-size:34px;line-height:1.2;color:#fff;margin:0 0 12px}.intro{color:#b9b2a8;font-size:17px;max-width:70ch}
.group{margin:52px 0 0;padding-bottom:8px;border-bottom:1px solid var(--line);color:var(--gold)}section{padding-top:8px}h2{font-size:26px;color:#fff;margin:32px 0 12px}h3{font-size:18px;color:#fff;margin:34px 0 10px}
section>p,section>ul,section>ol{max-width:78ch}.here{opacity:0;margin-left:9px;color:var(--dim);font-weight:400}h2:hover .here,h3:hover .here,.fn:hover .here,.here:focus{opacity:1}
code{font:13.5px Consolas,"Cascadia Mono",monospace;background:#1d1a22;border-radius:4px;padding:1.5px 5px;color:#eadcb4;overflow-wrap:anywhere}
.code{border:1px solid var(--line);border-radius:9px;margin:16px 0;background:var(--code);overflow:hidden}.code-top{display:flex;justify-content:space-between;align-items:center;padding:5px 8px 5px 14px;background:var(--panel);border-bottom:1px solid var(--line);font-size:12.5px;color:var(--dim)}
.copy{background:none;border:1px solid transparent;border-radius:5px;color:var(--dim);font:12.5px "Segoe UI",sans-serif;padding:3px 9px;cursor:pointer}.copy:hover{color:#fff;border-color:var(--line)}
pre{margin:0;padding:14px 16px;overflow-x:auto}pre code{background:none;padding:0;color:#d6d0c6;font-size:13.8px;line-height:1.6;overflow-wrap:normal}
i{font-style:normal}i.c{color:#7d8a72}i.s{color:#a8cf8e}i.n{color:#e79a6b}i.k{color:#c79be8}i.g{color:#f0c75e}i.f{color:#7fc0f0}i.p{color:#9fd3d6}
.calls{display:grid;gap:8px;background:#1a1712;border:1px solid #3a3020;border-left:3px solid var(--gold);border-radius:8px;padding:12px 16px;margin:0 0 18px}
code.call{display:block;background:none;padding:0;font-size:15px;color:#e8e2d7}.gives{color:var(--dim)}.call.ev{color:#a8cf8e}
.fns{border:1px solid var(--line);border-radius:10px;margin:16px 0;overflow:hidden;background:#131117}.fn{padding:13px 18px;border-top:1px solid var(--line);scroll-margin-top:76px}.fn:first-child{border-top:0}.fn:target{background:#211c12}
.sig{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.sig>div{display:grid;gap:3px;min-width:0}.fn p{margin:5px 0 0;color:#b9b2a8}.fn .has b{font:700 13px Consolas,monospace;color:#7fc0f0;margin-right:4px}.limit{font-size:14px}
.tag{font-size:11.5px;line-height:1.5;border:1px solid;border-radius:5px;padding:0 6px;white-space:nowrap}.tag.host{color:#7fc0f0}.tag.load{color:#c79be8}.tag.need{color:#e79a6b}
.tbl{overflow-x:auto;border:1px solid var(--line);border-radius:10px;margin:16px 0}table{border-collapse:collapse;width:100%}th{font-size:12.5px;text-align:left;color:var(--dim);background:var(--panel);font-weight:600}th,td{padding:9px 14px;vertical-align:top;border-top:1px solid var(--line)}tr:first-child th{border-top:0}
.props td:first-child{min-width:150px}.props td:first-child code{color:#9fd3d6;background:none;padding:0}footer{margin-top:60px;padding-top:18px;border-top:1px solid var(--line);color:var(--dim);font-size:14px}
@media(max-width:900px){.menu{display:block}.side{display:none;position:fixed;top:58px;left:0;right:0;bottom:0;width:auto;height:auto;background:var(--bg);z-index:4;border:0}.nav-open .side{display:block}main{padding:24px 16px 60px}.bar{padding:0 14px;gap:10px}.bar .name span,.bar .v{display:none}.bar .find{flex:1;width:auto;min-width:0;font-size:16px}h1{font-size:28px}.fn{padding:12px 14px}.fn .here{display:none}}`;

const js = `
const side=document.querySelector('.side'),find=document.querySelector('.find'),parts=[...side.querySelectorAll('.part')],none=side.querySelector('.none');
document.querySelector('.menu').onclick=()=>document.body.classList.toggle('nav-open');
side.addEventListener('click',e=>{if(e.target.closest('a'))document.body.classList.remove('nav-open')});
const words=Object.fromEntries([...document.querySelectorAll('section')].map(s=>[s.id,s.textContent.toLowerCase()]));
find.oninput=()=>{const q=find.value.trim().toLowerCase();let any=false;side.classList.toggle('finding',!!q);if(q&&innerWidth<=900)document.body.classList.add('nav-open');
 for(const p of parts){const a=p.firstElementChild,own=a.textContent.toLowerCase().includes(q);let hit=false;for(const s of p.querySelectorAll('.subs a')){const h=s.textContent.toLowerCase().includes(q);s.hidden=!!q&&!h&&!own;hit=hit||h}
  p.hidden=!!q&&!own&&!hit&&!words[a.hash.slice(1)].includes(q);any=any||!p.hidden}
 for(const g of side.querySelectorAll('.side-group')){let n=g.nextElementSibling,v=false;while(n&&n.classList.contains('part')){v=v||!n.hidden;n=n.nextElementSibling}g.hidden=!v}none.hidden=any};
find.onkeydown=e=>{if(e.key==='Enter'){const q=find.value.trim().toLowerCase();const a=[...side.querySelectorAll('.part:not([hidden]) .subs a:not([hidden])')].find(x=>x.textContent.toLowerCase().includes(q))||side.querySelector('.part:not([hidden])>a');if(a&&q){location.hash=a.hash;find.blur();document.body.classList.remove('nav-open')}}if(e.key==='Escape'){find.value='';find.oninput();find.blur()}};
addEventListener('keydown',e=>{if(e.key==='/'&&document.activeElement!==find){e.preventDefault();find.focus()}});
document.addEventListener('click',async e=>{const b=e.target.closest('.copy');if(!b)return;try{await navigator.clipboard.writeText(b.closest('.code').querySelector('code').textContent);b.textContent='Copied'}catch{b.textContent="Couldn't copy"}setTimeout(()=>b.textContent='Copy',1500)});
const spots=[...document.querySelectorAll('section,.fn')];let wait=false;
function mark(){wait=false;let sec=null,fn=null;for(const s of spots){if(s.getBoundingClientRect().top>110)break;if(s.tagName==='SECTION'){sec=s;fn=null}else fn=s}
 for(const p of parts){const on=sec&&p.firstElementChild.hash==='#'+sec.id;if(on&&!p.classList.contains('on')){p.classList.add('on');if(innerWidth>900){const r=p.getBoundingClientRect();if(r.top<80||r.top>innerHeight-120)side.scrollTop+=r.top-innerHeight/3}}else if(!on)p.classList.remove('on')}
 for(const a of side.querySelectorAll('.subs a'))a.classList.toggle('on',!!fn&&a.hash==='#'+fn.id)}
addEventListener('scroll',()=>{if(!wait){wait=true;requestAnimationFrame(mark)}},{passive:true});mark();`;

const page = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Starwright modding API</title>
<meta name="robots" content="noindex">
<meta name="description" content="How to make mods for Starwright in Lua: every function, event and field.">
<link rel="icon" href="/assets/starwright/icon-64.png">
<style>${css}</style>
</head>
<body>
<header class="bar"><button class="menu" aria-label="Contents">&#9776;</button><a class="name" href="/starwright/"><img src="/assets/starwright/icon-64.png" alt="Starwright"><span>Starwright modding API</span></a><span class="v">api ${version}</span><input class="find" type="search" placeholder="Search functions and events" aria-label="Search functions and events"></header>
<div class="page">
<nav class="side" aria-label="Contents">${side}<div class="none" hidden>Nothing found</div></nav>
<main><h1>Starwright modding API</h1><div class="intro">${fix(marked.parse(intro))}</div>
${main}
<footer>Made by generalwrex at Mortarworks. Stuck, or found a mistake? Ask on <a href="https://discord.gg/FcyJtQF74K">Discord</a>.</footer></main>
</div>
<script>${js}</script>
</body>
</html>
`;
fs.writeFileSync(path.join(__dirname, "src/starwright/modding.html"), page);
console.log("modding page: " + Object.values(functions).flat().length + " functions and events");
