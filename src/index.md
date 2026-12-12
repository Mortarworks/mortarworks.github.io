---
title: Mortarworks
description: Mortarworks is where everything generalwrex makes lives: apps like the Tonekeeper equalizer for Android, game addons, and tools that help people build their own.
---

<section class="mw-hero">
  <div class="mw-wall" aria-hidden="true"></div>
  <div class="mw-text">
    <p class="eyebrow">Mortarworks</p>
    <h1>I build <span class="shine" id="mw-word">things.</span></h1>
    <p class="lead">I'm generalwrex. Games, apps for your phone, addons, and tools that help other people build their own. Brick by brick, it all lives here.</p>
    <p class="buttons">
      <a class="btn big" href="/projects.html">See everything</a>
      <a class="btn ghost big" href="https://discord.gg/FcyJtQF74K">Join the Discord</a>
    </p>
    <div class="lately">
      <span>Lately</span>
      <a href="/starcourier/" title="Star Courier"><img src="/assets/starcourier/icon-64.png" alt="Star Courier"></a>
      <a href="/tonekeeper/" title="Tonekeeper"><img src="/assets/tonekeeper-64.png" alt="Tonekeeper"></a>
      <a href="/framesmith/" title="Framesmith"><img src="/assets/framesmith-64.png" alt="Framesmith"></a>
      <a href="https://www.curseforge.com/wow/addons/scrollkeeper" title="Scrollkeeper"><img src="/assets/home/scrollkeeper-128.png" alt="Scrollkeeper"></a>
      <a href="https://www.curseforge.com/wow/addons/wowsims-gear-sync" title="WoWSims Gear Sync"><img src="/assets/home/gearsync-128.png" alt="WoWSims Gear Sync"></a>
      <a href="https://github.com/Mortarworks/AddonMockeryForever" title="Addon Mockery Forever"><img src="/assets/mortarworks-64.png" alt="Addon Mockery Forever"></a>
    </div>
  </div>
  <img class="mw-logo" src="/assets/mortarworks-256.png" alt="">
</section>

<a class="sc-band" href="/starcourier/">
  <img class="sc-band-bg" src="/assets/starcourier/cover.jpg" alt="">
  <div class="sc-band-text">
    <img src="/assets/starcourier/logo.png" alt="Star Courier">
    <p>Fly cargo between seven worlds with real gravity. Six degrees of freedom, dampeners optional, pirates included.</p>
    <span class="sc-badge">Coming soon to Steam</span>
  </div>
</a>

<div class="areas">
  <a class="area violet" href="/projects.html#games">
    <span class="icons"><img src="/assets/starcourier/icon-64.png" alt=""></span>
    <h3>Games</h3>
    <p>My own games. The first one is a space trucker with real physics.</p>
    <span class="more">Coming soon to Steam &rarr;</span>
  </a>
  <a class="area teal" href="/projects.html#apps">
    <span class="icons"><img src="/assets/tonekeeper-64.png" alt=""></span>
    <h3>Apps</h3>
    <p>Phone apps that do their one thing really well. No ads, no accounts, nothing collected.</p>
    <span class="more">1 app, more coming &rarr;</span>
  </a>
  <a class="area" href="/projects.html#game-addons">
    <span class="icons"><img src="/assets/home/scrollkeeper-128.png" alt=""><img src="/assets/home/gearsync-128.png" alt=""></span>
    <h3>WoW addons</h3>
    <p>Addons for World of Warcraft Forever that I use every day, free on CurseForge.</p>
    <span class="more">2 addons &rarr;</span>
  </a>
  <a class="area ember" href="/projects.html#tools-for-makers">
    <span class="icons"><img src="/assets/framesmith-64.png" alt=""><img src="/assets/mortarworks-64.png" alt=""></span>
    <h3>Tools for makers</h3>
    <p>Design, test and ship your own WoW addons, with or without writing code.</p>
    <span class="more">3 tools &rarr;</span>
  </a>
</div>

## Featured

<div class="cards feature">
  <a class="card" href="/tonekeeper/">
    <img class="thumb" src="/assets/home/tonekeeper-card.png" alt="" loading="lazy">
    <h3><img src="/assets/tonekeeper-64.png" alt=""> Tonekeeper <span class="tag">Android</span></h3>
    <p>An audiophile equalizer: 30-band EQ drawn over the live spectrum, Smart EQ, a multiband compressor, VU meters, and sound that follows each song and each pair of headphones. No ads, ever.</p>
    <span class="more">Coming to Google Play &rarr;</span>
  </a>
  <a class="card" href="/framesmith/">
    <img class="thumb" src="/assets/home/framesmith-card.jpg" alt="" loading="lazy">
    <h3><img src="/assets/framesmith-64.png" alt=""> Framesmith <span class="tag">WoW addon</span></h3>
    <p>Design addon windows right on the game screen. Drag parts in, connect logic boxes, press Test, then export a working addon. No code needed, but it's all there if you want it.</p>
    <span class="more">Guides &rarr;</span>
  </a>
</div>

<section class="discord-band">
  <div>
    <h2>One Discord for everything</h2>
    <p>Help and bug channels for every project, plus general chat, screenshots and pets. Pick the projects you use when you join and you'll only see those.</p>
  </div>
  <a class="btn" href="https://discord.gg/FcyJtQF74K">Join the Discord</a>
</section>

<script>
(function () {
  var hero = document.querySelector(".mw-hero"), wall = document.querySelector(".mw-wall"), word = document.getElementById("mw-word");
  if (!hero) return;
  // the light follows the mouse over the wall, and drifts on its own again when the mouse leaves
  hero.addEventListener("mousemove", function (e) {
    var r = hero.getBoundingClientRect();
    wall.style.setProperty("--x", ((e.clientX - r.left) / r.width * 100) + "%");
    wall.style.setProperty("--y", ((e.clientY - r.top) / r.height * 100) + "%");
    hero.classList.add("live");
  });
  hero.addEventListener("mouseleave", function () { hero.classList.remove("live"); wall.style.removeProperty("--x"); wall.style.removeProperty("--y"); });
  // I build apps. addons. tools. things.
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var words = ["games.", "apps.", "addons.", "tools.", "things."], i = 0;
  function next() {
    word.classList.add("out");
    setTimeout(function () {
      i = (i + 1) % words.length; word.textContent = words[i]; word.classList.remove("out");
      setTimeout(next, words[i] === "things." ? 4200 : 1500);
    }, 260);
  }
  setTimeout(next, 2600);
})();
</script>
