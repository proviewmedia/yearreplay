(function () {
  var R = window.REPLAY;
  var $ = function (id) { return document.getElementById(id); };
  var reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var DURATION = (R.secondsPerMoment || 6) * 1000;
  var all = R.moments.slice(); // shown in the order written in content.js
  var moments = all.filter(function (m) { return !m.pageOnly; });     // the replay: highlights and stats
  var pageMoments = all.filter(function (m) { return !m.replayOnly; }); // the scroll page: everything, more context
  function pics(m) { return m.photos || (m.photo ? [m.photo] : []); }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Colour set: each moment takes the next colour in turn.
  var COLORS = ["tomato", "marigold", "cobalt", "rose"];
  function col(i) { return "c-" + COLORS[i % COLORS.length]; }
  function season(m) { return m <= 2 || m === 12 ? "winter" : m <= 5 ? "spring" : m <= 8 ? "summer" : "fall"; }
  function img(src, m) { return '<img src="' + esc(src) + '" alt="' + esc(m.title) + '" loading="lazy">'; }
  // One photo fills the card. Two or three of the same event sit as a small stack of prints.
  function media(m) {
    var p = pics(m);
    if (!p.length) return '<div class="ph ph-' + season(m.month || 6) + '"><span>Photo</span></div>';
    if (p.length === 1) return img(p[0], m);
    return p.slice(0, 3).map(function (src, i) { return '<figure class="sk sk' + (i + 1) + '">' + img(src, m) + "</figure>"; }).join("");
  }
  function stackCls(m) { var n = Math.min(pics(m).length, 3); return n > 1 ? " stacked n" + n : ""; }

  // ---------- Summary (shared by the last slide and the top of the page) ----------
  function summary() {
    return '<p class="kicker">' + esc(R.from) + "</p>" +
      "<h2>" + esc(R.summary.title) + "</h2>" +
      '<div class="sum-stats">' + R.summary.stats.map(function (s, i) {
        return '<div class="sum-stat ' + col(i) + '"><b>' + esc(s.number) + "</b><span>" + esc(s.label) + "</span></div>";
      }).join("") + "</div>";
  }

  // ---------- Build ----------
  $("cv-kicker").textContent = R.cover.kicker;
  $("collage").innerHTML = (R.cover.collage || []).slice(0, 10).map(function (src) {
    return '<span class="cp"><img src="' + esc(src) + '" alt=""></span>';
  }).join("");
  $("cv-year").innerHTML = String(R.year).split("").map(function (d, i) { return '<span class="' + col(i) + '">' + esc(d) + "</span>"; }).join("");
  $("cv-title").innerHTML = esc(R.cover.title).replace(/\n/g, "<br>");

  var slideHtml = moments.map(function (m, i) {
    if (m.type === "stat") {
      return '<article class="slide slide-stat ' + col(i) + '" aria-hidden="true">' +
        '<div class="stat-body">' +
          '<p class="stat-num">' + esc(m.number) + "</p>" +
          '<p class="stat-label">' + esc(m.label) + "</p>" +
          '<p class="stat-text">' + esc(m.text) + "</p>" +
        "</div></article>";
    }
    return '<article class="slide slide-photo ' + col(i) + '" aria-hidden="true">' +
      '<div class="slide-media' + stackCls(m) + '">' + media(m) + "</div>" +
      '<div class="slide-text">' +
        "<h2>" + esc(m.title) + "</h2>" +
        "<p>" + esc(m.short || m.text) + "</p>" +
      "</div></article>";
  }).join("");
  slideHtml += '<article class="slide slide-summary" aria-hidden="true"><div class="summary">' + summary() + "</div></article>";
  $("slides").innerHTML = slideHtml;

  var total = moments.length + 1; // moments plus the summary
  $("segments").innerHTML = new Array(total + 1).join('<span class="seg"><i></i></span>');


  // Scroll page
  $("page-summary").innerHTML = summary();
  $("year").innerHTML = pageMoments.map(function (m, i) {
    if (m.type === "stat") {
      return '<article class="row row-stat ' + col(i) + ' reveal">' +
        '<p class="stat-num">' + esc(m.number) + "</p>" +
        '<p class="stat-label">' + esc(m.label) + "</p>" +
        '<p class="stat-text">' + esc(m.text) + "</p></article>";
    }
    return '<article class="row row-photo' + (i % 2 ? " flip" : "") + ' reveal">' +
      '<div class="row-media' + stackCls(m) + '">' + media(m) + "</div>" +
      '<div class="row-text">' +
        "<h3>" + esc(m.title) + "</h3>" +
        "<p>" + esc(m.text) + "</p>" +
      "</div></article>";
  }).join("");
  $("cl-title").textContent = R.closing.title;
  $("cl-text").textContent = R.closing.text;
  $("cl-signoff").textContent = R.closing.signoff;
  $("cl-from").textContent = R.from;
  var foot = $("foot");
  var fromLine = document.createElement("p");
  fromLine.textContent = R.from + " / " + R.year;
  var credit = document.createElement("p");
  credit.className = "credit";
  credit.appendChild(document.createTextNode("Designed and created by "));
  var a = document.createElement("a");
  a.href = "https://www.proviewstudio.com";
  a.target = "_blank";
  a.rel = "noopener";
  a.textContent = "Proview Studio";
  credit.appendChild(a);
  credit.appendChild(document.createTextNode(". Want your own? We can make one for anyone, or you can make your own."));
  foot.appendChild(fromLine);
  foot.appendChild(credit);

  var slides = Array.prototype.slice.call(document.querySelectorAll(".slide"));
  var segs = Array.prototype.slice.call(document.querySelectorAll(".seg i"));

  // ---------- Modes ----------
  var idx = 0, playing = false, elapsed = 0, last = 0, raf = 0, mode = "page";

  function setMode(m) {
    mode = m;
    document.body.classList.toggle("is-playing", m === "player");
    $("page").setAttribute("aria-hidden", m === "player" ? "true" : "false");
    $("stage").setAttribute("aria-hidden", m === "player" ? "false" : "true");
  }


  function go(i) {
    if (i < 0) i = 0;
    if (i >= total) return toPage(true);
    idx = i; elapsed = 0;
    slides.forEach(function (s, j) {
      var on = j === i;
      s.classList.toggle("is-active", on);
      s.setAttribute("aria-hidden", on ? "false" : "true");
      if (on) { s.classList.remove("push"); void s.offsetWidth; s.classList.add("push"); }
    });
    segs.forEach(function (g, j) { g.style.width = j < i ? "100%" : "0%"; });
    $("player").classList.toggle("on-summary", i === moments.length);
    var nx = moments[i + 1];
    if (nx) pics(nx).forEach(function (src) { var im = new Image(); im.src = src; });
  }

  function tick(t) {
    if (!playing) return;
    if (last) elapsed += t - last;
    last = t;
    var f = Math.min(elapsed / DURATION, 1);
    segs[idx].style.width = f * 100 + "%";
    if (f >= 1) {
      // The summary waits a little longer, then opens into the page.
      if (idx === moments.length) { toPage(true); return; }
      go(idx + 1);
    }
    raf = requestAnimationFrame(tick);
  }
  // ---------- Music ----------
  // Jingle Bells, US Air Force Band of Mid-America (public domain). Plays across the whole site on repeat.
  // Browsers only allow sound after a tap, click or key, so it starts on the first one anywhere.
  var music = new Audio(), muted = false;
  music.preload = "auto";
  if (R.music) music.src = R.music;
  music.loop = true;
  music.id = "music"; music.hidden = true; document.body.appendChild(music);
  try { muted = localStorage.getItem("yr-muted") === "1"; } catch (e) {}
  var soundBtns = [$("sound"), $("page-sound")];
  function syncSound() {
    soundBtns.forEach(function (b) {
      b.classList.toggle("is-muted", muted);
      b.setAttribute("aria-pressed", muted ? "false" : "true");
      b.setAttribute("aria-label", muted ? "Turn music on" : "Turn music off");
    });
  }
  function musicOn() {
    if (muted || !R.music) return;
    music.volume = 0.7;
    var p = music.play(); if (p && p.catch) p.catch(function () {});
  }
  // Show "Play music" on the page button until sound is actually playing.
  music.addEventListener("playing", function () { document.body.classList.add("music-on"); });
  music.addEventListener("pause", function () { document.body.classList.remove("music-on"); });
  function musicOff() { music.pause(); }
  syncSound();
  soundBtns.forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      // If sound is on but the browser has not let it start yet, this tap just starts it.
      if (!muted && music.paused) { musicOn(); return; }
      muted = !muted;
      try { localStorage.setItem("yr-muted", muted ? "1" : "0"); } catch (err) {}
      syncSound();
      if (muted) musicOff(); else musicOn();
    });
  });
  // Try right away (some desktop browsers allow it), then on the first touch, click or key of any kind.
  var gestures = ["pointerdown", "pointerup", "mousedown", "touchstart", "touchend", "click", "keydown"];
  function firstGesture(e) {
    if (e.target.closest && e.target.closest("#sound, #page-sound")) return; // those buttons handle it themselves
    if (music.paused) musicOn();
  }
  gestures.forEach(function (t) { document.addEventListener(t, firstGesture, true); });
  // Stop listening once sound has actually started.
  music.addEventListener("playing", function () {
    gestures.forEach(function (t) { document.removeEventListener(t, firstGesture, true); });
  });
  musicOn();
  // Stop when the tab is hidden, pick back up when it returns.
  var wasOn = false;
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { wasOn = !music.paused; music.pause(); }
    else if (wasOn) musicOn();
  });

  function play() {
    playing = true; last = 0;
    $("player").classList.remove("is-paused");
    $("pause").setAttribute("aria-label", "Pause");
    cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
  }
  function pause() {
    playing = false; cancelAnimationFrame(raf);
    $("player").classList.add("is-paused");
    $("pause").setAttribute("aria-label", "Play");
  }

  // Analytics events: who pressed Play, and who watched to the end.
  function track(name, params) { if (typeof window.gtag === "function") window.gtag("event", name, params || {}); }

  function startReplay() {
    track("replay_start");
    setMode("player");
    musicOn();
    go(0); play();
  }

  // Leave the player. After a full replay, land on the summary near the end of the page.
  function toPage(finished) {
    if (finished) track("replay_complete");
    setMode("page");
    pause();
    if (finished) {
      var el = $("summary");
      el.querySelectorAll(".reveal").forEach(function (r) { r.classList.add("in"); });
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY, behavior: "instant" });
    }
  }

  // ---------- Scroll reveals (one time each) ----------
  var io = null;
  function revealAll() {
    var els = document.querySelectorAll(".reveal:not(.in)");
    if (reduced || !("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("in"); }); return; }
    if (!io) io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
    }, { threshold: 0.2 });
    els.forEach(function (e) { io.observe(e); });
  }

  // ---------- Input ----------
  function next() {
    if (idx === moments.length) return toPage(true);
    go(idx + 1); if (playing) play();
  }
  function prev() { go(elapsed > 1500 ? idx : idx - 1); if (playing) play(); }
  $("play").addEventListener("click", startReplay);
  $("close").addEventListener("click", function () { toPage(false); });
  $("again").addEventListener("click", startReplay);
  $("next").addEventListener("click", next);
  $("prev").addEventListener("click", prev);
  $("a-next").addEventListener("click", next);
  $("a-prev").addEventListener("click", prev);
  $("pause").addEventListener("click", function () { playing ? pause() : play(); });

  document.addEventListener("keydown", function (e) {
    if (mode !== "player") return;
    if (e.key === "ArrowRight") next();
    else if (e.key === "ArrowLeft") prev();
    else if (e.key === " ") { e.preventDefault(); playing ? pause() : play(); }
    else if (e.key === "Escape") toPage(false);
  });

  var sx = 0, sy = 0;
  $("player").addEventListener("touchstart", function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  $("player").addEventListener("touchend", function (e) {
    var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { e.preventDefault(); dx < 0 ? next() : prev(); }
  });

  document.addEventListener("visibilitychange", function () { if (document.hidden && playing) pause(); });

  // ---------- Start ----------
  setMode("page");
  revealAll();
})();
