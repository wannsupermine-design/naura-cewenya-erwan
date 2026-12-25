/* ═══════════════════════════════════════════════════════════
   MAIN.JS — semua interaksi & animasi (vanilla JS, tanpa library)
   Ubah konten lewat config.js, bukan di sini.
   ═══════════════════════════════════════════════════════════ */
(() => {
  "use strict";

  const CFG = window.CONFIG || {};
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(pointer: fine)").matches;

  const HEART_COLORS = ["#ff6b9d", "#ffb3c9", "#c9a7ff", "#ffd9a0", "#ff8fb5"];
  const HEART_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 21s-7.5-4.9-10-9.2C.4 8.6 1.7 4.9 5 4.1c2-.5 4 .3 5 2 1-1.7 3-2.5 5-2 3.3.8 4.6 4.5 3 7.7C19.5 16.1 12 21 12 21z"/></svg>';

  /* ─────────────────────────────────────────────
     1. PERSONALISASI
  ───────────────────────────────────────────── */
  function personalize() {
    const partner = CFG.partnerName || "Kamu";
    const you = CFG.yourName || "Aku";
    document.title = `Untuk ${partner} ❤️`;
    $("#brand-name").textContent = partner;
    $("#hero-title").innerHTML = `Hai, <em>${esc(partner)}</em> ✨`;
    $("#footer-name").textContent = you;
    $("#footer-partner").textContent = partner;
    const p = CFG.promise || {};
    $("#promise-question").textContent = p.question || "Mau nggak, nemenin aku terus?";
    $("#btn-yes").textContent = p.yesText || "Mau! 💖";
    $("#btn-no").textContent = p.noText || "Nggak 😜";
    $("#celebration-title").textContent = p.successTitle || "YEAY! 🎉";
    $("#celebration-message").textContent = p.successMessage || "Aku janji bakal selalu milih kamu. ❤️";
  }

  /* ─────────────────────────────────────────────
     2. KANVAS LATAR (bintang, kelopak, hati)
  ───────────────────────────────────────────── */
  const ambient = $("#ambient-canvas");
  const actx2d = ambient.getContext("2d");
  const fx = $("#fx-canvas");
  const fctx = fx.getContext("2d");
  let W = innerWidth, H = innerHeight, DPR = 1;
  let stars = [], petals = [], floaters = [];

  function fitCanvas(cv, ctx) {
    DPR = Math.min(devicePixelRatio || 1, 2);
    cv.width = W * DPR; cv.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  }

  function seedAmbient() {
    const starCount = clamp(Math.round((W * H) / 9000), 60, 170);
    stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: rand(0.4, 1.6), ph: rand(0, Math.PI * 2), sp: rand(0.4, 1.4),
    }));
    const petalCount = W < 640 ? 10 : 18;
    petals = Array.from({ length: petalCount }, () => newPetal(true));
    floaters = Array.from({ length: 6 }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      s: rand(5, 11), vy: rand(8, 20), sway: rand(0, Math.PI * 2), sp: rand(0.3, 0.8),
    }));
  }

  function newPetal(anywhere) {
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : -20,
      s: rand(4, 9), vy: rand(18, 42), vx: rand(-12, 12),
      rot: rand(0, Math.PI * 2), vr: rand(-1.2, 1.2),
      sway: rand(0, Math.PI * 2), a: rand(0.25, 0.6),
    };
  }

  function heartPath(ctx, s) {
    ctx.beginPath();
    ctx.moveTo(0, s * 0.3);
    ctx.bezierCurveTo(-s * 0.5, -s * 0.3, -s, s * 0.1, 0, s * 0.8);
    ctx.bezierCurveTo(s, s * 0.1, s * 0.5, -s * 0.3, 0, s * 0.3);
    ctx.closePath();
  }

  function drawAmbient(t, dt) {
    actx2d.clearRect(0, 0, W, H);
    // bintang berkedip
    for (const s of stars) {
      const a = reduced ? 0.55 : 0.25 + 0.6 * Math.abs(Math.sin(t * s.sp + s.ph));
      actx2d.globalAlpha = a;
      actx2d.fillStyle = "#fff5f8";
      actx2d.beginPath();
      actx2d.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      actx2d.fill();
    }
    if (reduced) { actx2d.globalAlpha = 1; return; }
    // kelopak jatuh
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.vy * dt;
      p.sway += dt * 1.4;
      p.x += (p.vx + Math.sin(p.sway) * 16) * dt;
      p.rot += p.vr * dt;
      if (p.y > H + 24 || p.x < -30 || p.x > W + 30) petals[i] = newPetal(false);
      actx2d.save();
      actx2d.translate(p.x, p.y);
      actx2d.rotate(p.rot);
      actx2d.globalAlpha = p.a;
      actx2d.fillStyle = "#ffb3c9";
      actx2d.beginPath();
      actx2d.ellipse(0, 0, p.s, p.s * 0.55, 0, 0, Math.PI * 2);
      actx2d.fill();
      actx2d.restore();
    }
    // hati melayang naik
    for (const f of floaters) {
      f.y -= f.vy * dt;
      f.sway += dt * f.sp;
      if (f.y < -24) { f.y = H + 24; f.x = Math.random() * W; }
      actx2d.save();
      actx2d.translate(f.x + Math.sin(f.sway) * 22, f.y);
      actx2d.globalAlpha = 0.22;
      actx2d.fillStyle = "#ff6b9d";
      heartPath(actx2d, f.s);
      actx2d.fill();
      actx2d.restore();
    }
    actx2d.globalAlpha = 1;
  }

  /* ─────────────────────────────────────────────
     3. KANVAS EFEK (ledakan & hujan hati)
  ───────────────────────────────────────────── */
  let particles = [];

  function spawnBurst(x, y, n = 26) {
    if (reduced) n = Math.min(n, 8);
    for (let i = 0; i < n; i++) {
      particles.push({
        x, y,
        vx: rand(-170, 170), vy: rand(-280, -60),
        g: 330, s: rand(6, 14), rot: rand(-0.6, 0.6), vr: rand(-3, 3),
        life: rand(0.9, 1.7), max: 1.7,
        color: pick(HEART_COLORS),
      });
    }
  }

  function spawnRain(n = 120) {
    if (reduced) n = 24;
    for (let i = 0; i < n; i++) {
      particles.push({
        x: Math.random() * W, y: rand(-H * 0.4, -10),
        vx: rand(-30, 30), vy: rand(70, 170),
        g: 36, s: rand(7, 16), rot: rand(-0.5, 0.5), vr: rand(-2, 2),
        life: rand(2.6, 4.6), max: 4.6,
        color: pick(HEART_COLORS),
      });
    }
  }

  function drawFX(dt) {
    fctx.clearRect(0, 0, W, H);
    if (!particles.length) return;
    particles = particles.filter((p) => p.life > 0 && p.y < H + 60);
    for (const p of particles) {
      p.life -= dt;
      p.vy += p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rot += p.vr * dt;
      fctx.save();
      fctx.translate(p.x, p.y);
      fctx.rotate(p.rot);
      fctx.globalAlpha = clamp(p.life / 0.5, 0, 1);
      fctx.fillStyle = p.color;
      heartPath(fctx, p.s);
      fctx.fill();
      fctx.restore();
    }
    fctx.globalAlpha = 1;
  }

  /* ─────────────────────────────────────────────
     4. PARALLAX 2.5D (mouse / gyro / sentuh + scroll)
  ───────────────────────────────────────────── */
  const layers = $$("[data-depth]");
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };

  function initParallax() {
    if (reduced) return;
    if (finePointer) {
      addEventListener("mousemove", (e) => {
        target.x = (e.clientX / W - 0.5) * 2;
        target.y = (e.clientY / H - 0.5) * 2;
      }, { passive: true });
    }
    addEventListener("deviceorientation", (e) => {
      if (e.gamma == null || e.beta == null) return;
      target.x = clamp(e.gamma / 28, -1, 1);
      target.y = clamp((e.beta - 45) / 28, -1, 1);
    }, { passive: true });
    // fallback sentuh: geser jari di area hero
    const hero = $("#hero");
    hero.addEventListener("touchmove", (e) => {
      const t = e.touches[0];
      if (!t) return;
      target.x = (t.clientX / W - 0.5) * 2;
      target.y = (t.clientY / H - 0.5) * 2;
    }, { passive: true });
  }

  function updateParallax() {
    if (reduced) return;
    current.x = lerp(current.x, target.x, 0.06);
    current.y = lerp(current.y, target.y, 0.06);
    const sy = scrollY;
    if (sy > H * 1.4) return; // hero sudah lewat, hemat kerja
    for (const el of layers) {
      const d = parseFloat(el.dataset.depth) || 0;
      const x = current.x * d * 38;
      const y = current.y * d * 26 + sy * d * 0.22;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
    }
  }

  /* ─────────────────────────────────────────────
     5. REVEAL SAAT SCROLL
  ───────────────────────────────────────────── */
  const revealObserver = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.isIntersecting) {
        en.target.classList.add("visible");
        revealObserver.unobserve(en.target);
      }
    }
  }, { threshold: 0.15 });

  function observeReveals(root = document) {
    $$(".reveal", root).forEach((el) => revealObserver.observe(el));
  }

  /* ─────────────────────────────────────────────
     6. TYPEWRITER HERO
  ───────────────────────────────────────────── */
  function startHeroTypewriter() {
    const el = $("#hero-typewriter");
    const phrases = CFG.heroPhrases || ["aku sayang kamu. ❤️"];
    if (reduced) { el.textContent = phrases[0]; return; }
    let pi = 0, ci = 0, deleting = false;
    (function tick() {
      const phrase = phrases[pi];
      if (!deleting) {
        ci++;
        el.textContent = phrase.slice(0, ci);
        if (ci >= phrase.length) { deleting = true; setTimeout(tick, 2000); return; }
        setTimeout(tick, 52);
      } else {
        ci--;
        el.textContent = phrase.slice(0, ci);
        if (ci <= 0) { deleting = false; pi = (pi + 1) % phrases.length; setTimeout(tick, 420); return; }
        setTimeout(tick, 26);
      }
    })();
  }

  /* ─────────────────────────────────────────────
     7. PENGHITUNG WAKTU
  ───────────────────────────────────────────── */
  function initCounter() {
    const start = new Date(CFG.startDate || "2023-02-14T00:00:00");
    const els = { d: $("#cnt-days"), h: $("#cnt-hours"), m: $("#cnt-mins"), s: $("#cnt-secs") };
    const pad = (n) => String(n).padStart(2, "0");
    function tick() {
      let diff = Date.now() - start.getTime();
      const future = diff < 0;
      if (future) {
        $("#counter-title").textContent = "Menuju hari spesial kita…";
        $("#counter-note").textContent = "sebentar lagi, cerita kita dimulai ✨";
      }
      diff = Math.abs(diff);
      const d = Math.floor(diff / 864e5);
      const h = Math.floor(diff / 36e5) % 24;
      const m = Math.floor(diff / 6e4) % 60;
      const s = Math.floor(diff / 1e3) % 60;
      els.d.textContent = d.toLocaleString("id-ID");
      els.h.textContent = pad(h);
      els.m.textContent = pad(m);
      els.s.textContent = pad(s);
    }
    tick();
    setInterval(tick, 1000);
  }

  /* ─────────────────────────────────────────────
     8. TIMELINE CERITA KITA
  ───────────────────────────────────────────── */
  function buildTimeline() {
    const wrap = $("#timeline");
    (CFG.milestones || []).forEach((ms, i) => {
      const item = document.createElement("div");
      item.className = `tl-item reveal ${i % 2 ? "right" : ""}`;
      item.style.setProperty("--d", `${(i % 2) * 0.08}s`);
      const dot = document.createElement("span"); dot.className = "tl-dot";
      const card = document.createElement("div"); card.className = "tl-card";
      const date = document.createElement("span"); date.className = "tl-date"; date.textContent = ms.date;
      const title = document.createElement("h3"); title.className = "tl-title";
      const em = document.createElement("span"); em.className = "tl-emoji"; em.textContent = ms.emoji;
      title.append(em, document.createTextNode(ms.title));
      const text = document.createElement("p"); text.className = "tl-text"; text.textContent = ms.text;
      card.append(date, title, text);
      item.append(dot, card);
      wrap.appendChild(item);
    });
  }

  /* ─────────────────────────────────────────────
     9. GALERI POLAROID + TILT + LIGHTBOX
  ───────────────────────────────────────────── */
  const lightbox = $("#lightbox");

  function makePlaceholder(note) {
    const ph = document.createElement("div");
    ph.className = "photo-placeholder";
    ph.innerHTML = HEART_SVG;
    const small = document.createElement("small");
    small.textContent = note || "taruh foto kalian di folder assets/photos/";
    ph.appendChild(small);
    return ph;
  }

  function buildGallery() {
    const wall = $("#polaroid-wall");
    (CFG.photos || []).forEach((photo, i) => {
      const card = document.createElement("figure");
      card.className = "polaroid reveal";
      card.style.setProperty("--rot", `${rand(-5, 5).toFixed(2)}deg`);
      card.style.setProperty("--d", `${(i % 3) * 0.1}s`);
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", `Lihat foto: ${photo.caption}`);

      const frame = document.createElement("div");
      frame.className = "photo-frame";
      const img = new Image();
      img.loading = "lazy";
      img.alt = photo.caption;
      img.src = photo.src;
      img.addEventListener("error", () => {
        img.remove();
        frame.appendChild(makePlaceholder(`foto "${photo.src.split("/").pop()}" belum ada — ganti dengan foto kalian ya`));
      });
      frame.appendChild(img);

      const cap = document.createElement("figcaption");
      cap.className = "polaroid-caption";
      cap.textContent = photo.caption;
      card.append(frame, cap);
      wall.appendChild(card);

      const open = () => openLightbox(photo, img);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });

      // tilt 2.5D saat hover (desktop)
      if (finePointer && !reduced) {
        card.addEventListener("mouseenter", () => card.style.transition = "transform 0.18s ease-out, box-shadow 0.55s");
        card.addEventListener("mousemove", (e) => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width - 0.5;
          const py = (e.clientY - r.top) / r.height - 0.5;
          card.style.transform =
            `rotate(0deg) perspective(900px) rotateX(${(-py * 10).toFixed(2)}deg) rotateY(${(px * 10).toFixed(2)}deg) translateY(-10px) scale(1.05)`;
        });
        card.addEventListener("mouseleave", () => {
          card.style.transition = "";
          card.style.transform = "";
        });
      }
    });
  }

  function openLightbox(photo, img) {
    const box = $("#lightbox-photo");
    box.innerHTML = "";
    if (img && img.naturalWidth > 0) {
      const big = new Image();
      big.src = photo.src;
      big.alt = photo.caption;
      box.appendChild(big);
    } else {
      box.appendChild(makePlaceholder("foto ini belum ditambahkan — tapi bingkainya tetap buat kamu ❤"));
    }
    $("#lightbox-caption").textContent = photo.caption;
    lightbox.classList.add("show");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("show");
    document.body.style.overflow = "";
  }

  function initLightbox() {
    $("#lightbox-close").addEventListener("click", closeLightbox);
    lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });
  }

  /* ─────────────────────────────────────────────
     10. KARTU ALASAN (FLIP)
  ───────────────────────────────────────────── */
  function buildReasons() {
    const grid = $("#reason-grid");
    (CFG.reasons || []).forEach((r, i) => {
      const card = document.createElement("div");
      card.className = "flip-card reveal";
      card.style.setProperty("--d", `${(i % 3) * 0.09}s`);
      card.tabIndex = 0;
      card.setAttribute("role", "button");
      card.setAttribute("aria-pressed", "false");
      card.setAttribute("aria-label", `Alasan ${i + 1}: ${r.front}. Ketuk untuk membalik kartu.`);
      card.innerHTML = `
        <div class="flip-inner">
          <div class="flip-face flip-front">
            <span class="flip-num">alasan ${String(i + 1).padStart(2, "0")}</span>
            <span class="flip-heart">❤</span>
            <span class="flip-question">${esc(r.front)}</span>
            <span class="flip-hint">ketuk untuk buka</span>
          </div>
          <div class="flip-face flip-back">
            <span class="flip-back-eyebrow">jawabannya…</span>
            <p class="flip-back-text">${esc(r.back)}</p>
            <span class="flip-back-hearts">💗</span>
          </div>
        </div>`;
      const toggle = () => {
        card.classList.toggle("flipped");
        card.setAttribute("aria-pressed", card.classList.contains("flipped"));
      };
      card.addEventListener("click", toggle);
      card.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
      grid.appendChild(card);
    });
  }

  /* ─────────────────────────────────────────────
     11. SURAT CINTA (typewriter saat terlihat)
  ───────────────────────────────────────────── */
  function initLetter() {
    const L = CFG.letter || {};
    const paras = L.paragraphs || [];
    $("#letter-greeting").textContent = L.greeting || "";
    $("#letter-signature").textContent = L.signature || "";
    const body = $("#letter-body");
    const pEls = paras.map(() => {
      const p = document.createElement("p");
      body.appendChild(p);
      return p;
    });
    const caret = document.createElement("span");
    caret.className = "caret";
    const skipBtn = $("#letter-skip");

    let started = false, finished = false, skipped = false;

    function finish() {
      if (finished) return;
      finished = true;
      caret.remove();
      pEls.forEach((p, i) => { p.textContent = paras[i]; });
      $("#letter-signature").classList.add("show");
      skipBtn.classList.add("hide");
    }

    function type() {
      if (skipped || reduced) { finish(); return; }
      let pi = 0, ci = 0;
      pEls[0].appendChild(caret);
      (function step() {
        if (skipped) { finish(); return; }
        const text = paras[pi];
        ci++;
        pEls[pi].textContent = text.slice(0, ci);
        pEls[pi].appendChild(caret);
        if (ci >= text.length) {
          pi++; ci = 0;
          if (pi >= paras.length) { finish(); return; }
          pEls[pi].appendChild(caret);
          setTimeout(step, 380);
          return;
        }
        const ch = text[ci - 1];
        setTimeout(step, /[.,!?…]/.test(ch) ? 230 : 24);
      })();
    }

    skipBtn.addEventListener("click", () => {
      skipped = true;
      if (started) finish();
      else { started = true; finish(); }
    });

    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !started) {
        started = true;
        io.disconnect();
        setTimeout(type, 400);
      }
    }, { threshold: 0.35 });
    io.observe($("#letter-paper"));
  }

  /* ─────────────────────────────────────────────
     12. TOMBOL KANGEN
  ───────────────────────────────────────────── */
  function initMissButton() {
    const btn = $("#miss-btn");
    const bubble = $("#miss-bubble");
    const countEl = $("#miss-count");
    const msgs = CFG.sweetMessages || ["Aku sayang kamu. ❤️"];
    let count = 0, lastIdx = -1;
    btn.addEventListener("click", () => {
      count++;
      let idx;
      do { idx = Math.floor(Math.random() * msgs.length); } while (idx === lastIdx && msgs.length > 1);
      lastIdx = idx;
      bubble.textContent = msgs[idx];
      bubble.classList.remove("show");
      void bubble.offsetWidth; // restart transisi
      bubble.classList.add("show");
      countEl.textContent = `kamu sudah kangen aku ${count} kali 🤭`;
      const r = btn.getBoundingClientRect();
      spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 30);
    });
  }

  /* ─────────────────────────────────────────────
     13. KUPON GOSOK (scratch canvas)
  ───────────────────────────────────────────── */
  function buildCoupons() {
    const row = $("#coupon-row");
    (CFG.coupons || []).forEach((c, i) => {
      const el = document.createElement("div");
      el.className = "coupon reveal";
      el.style.setProperty("--d", `${i * 0.1}s`);
      el.innerHTML = `
        <div class="coupon-content">
          <span class="coupon-emoji">${esc(c.emoji)}</span>
          <span class="coupon-name">${esc(c.title)}</span>
          <span class="coupon-desc">${esc(c.desc)}</span>
          <span class="coupon-stamp">✓ siap ditukarkan</span>
        </div>`;
      const cv = document.createElement("canvas");
      cv.className = "scratch";
      el.appendChild(cv);
      row.appendChild(el);
      setupScratch(cv, el);
    });
  }

  function setupScratch(cv, coupon) {
    const ctx = cv.getContext("2d");
    let scratching = false, lastPt = null, strokes = 0, done = false;

    function paint() {
      const r = coupon.getBoundingClientRect();
      const dpr = Math.min(devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(r.width * dpr));
      cv.height = Math.max(1, Math.round(r.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const g = ctx.createLinearGradient(0, 0, r.width, r.height);
      g.addColorStop(0, "#8a5aa8");
      g.addColorStop(0.5, "#b06a9a");
      g.addColorStop(1, "#7a4f9e");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, r.width, r.height);
      // kilau diagonal
      ctx.fillStyle = "rgba(255,255,255,0.08)";
      for (let x = -r.height; x < r.width; x += 26) {
        ctx.beginPath();
        ctx.moveTo(x, 0); ctx.lineTo(x + 12, 0);
        ctx.lineTo(x + 12 + r.height, r.height); ctx.lineTo(x + r.height, r.height);
        ctx.closePath(); ctx.fill();
      }
      ctx.fillStyle = "rgba(255,245,248,0.92)";
      ctx.font = "600 15px Quicksand, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✨ gosok di sini ✨", r.width / 2, r.height / 2 - 8);
      ctx.font = "500 11px Quicksand, sans-serif";
      ctx.fillStyle = "rgba(255,245,248,0.65)";
      ctx.fillText("pakai jari atau mouse", r.width / 2, r.height / 2 + 14);
    }

    function eraseAt(x, y) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 24, 0, Math.PI * 2);
      ctx.fill();
    }

    function eraseLine(from, to) {
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const steps = Math.max(1, Math.floor(dist / 8));
      for (let i = 0; i <= steps; i++) {
        eraseAt(lerp(from.x, to.x, i / steps), lerp(from.y, to.y, i / steps));
      }
    }

    function pos(e) {
      const r = cv.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }

    function checkProgress() {
      if (done) return;
      const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let clear = 0, total = 0;
      const step = 16 * 4; // sampling tiap 16 piksel
      for (let i = 3; i < data.length; i += step) {
        total++;
        if (data[i] < 64) clear++;
      }
      if (total && clear / total > 0.55) {
        done = true;
        cv.classList.add("done");
        coupon.classList.add("revealed");
        const r = coupon.getBoundingClientRect();
        spawnBurst(r.left + r.width / 2, r.top + r.height / 2, 20);
      }
    }

    cv.addEventListener("pointerdown", (e) => {
      if (done) return;
      scratching = true;
      cv.setPointerCapture(e.pointerId);
      lastPt = pos(e);
      eraseAt(lastPt.x, lastPt.y);
      e.preventDefault();
    });
    cv.addEventListener("pointermove", (e) => {
      if (!scratching || done) return;
      const p = pos(e);
      eraseLine(lastPt, p);
      lastPt = p;
      if (++strokes % 14 === 0) checkProgress();
      e.preventDefault();
    });
    const end = () => { if (scratching) { scratching = false; checkProgress(); } };
    cv.addEventListener("pointerup", end);
    cv.addEventListener("pointercancel", end);

    // repaint saat ukuran berubah (selama belum terbuka)
    addEventListener("resize", () => { if (!done) { strokes = 0; paint(); } }, { passive: true });
    requestAnimationFrame(paint);
  }

  /* ─────────────────────────────────────────────
     14. PERTANYAAN TERAKHIR (tombol "Nggak" kabur)
  ───────────────────────────────────────────── */
  function initPromise() {
    const yes = $("#btn-yes");
    const no = $("#btn-no");
    const arena = $("#promise-btns");
    let dodges = 0;

    function dodge() {
      dodges++;
      const ar = arena.getBoundingClientRect();
      const nr = no.getBoundingClientRect();
      const maxX = Math.max(40, ar.width / 2 - nr.width / 2 - 8);
      const maxY = Math.max(30, ar.height / 2 - nr.height / 2 - 4);
      const dx = rand(-maxX, maxX);
      const dy = rand(-maxY, maxY);
      const scale = Math.max(0.5, 1 - dodges * 0.1);
      no.style.transform = `translate(${dx.toFixed(0)}px, ${dy.toFixed(0)}px) scale(${scale.toFixed(2)})`;
      yes.style.transform = `scale(${Math.min(1.35, 1 + dodges * 0.06).toFixed(2)})`;
      if (dodges === 3) no.textContent = "Yakin? 🥺";
      if (dodges === 5) no.textContent = "Nggak bisa 😝";
      if (dodges >= 6) { no.style.pointerEvents = "none"; no.style.opacity = "0.45"; }
    }

    no.addEventListener("pointerenter", dodge);
    no.addEventListener("click", (e) => { e.preventDefault(); dodge(); });
    no.addEventListener("touchstart", (e) => { e.preventDefault(); dodge(); }, { passive: false });

    yes.addEventListener("click", () => {
      $("#celebration").classList.add("show");
      document.body.style.overflow = "hidden";
      spawnRain(140);
      spawnBurst(W / 2, H * 0.4, 40);
    });
    $("#celebration-close").addEventListener("click", () => {
      $("#celebration").classList.remove("show");
      document.body.style.overflow = "";
    });
  }

  /* ─────────────────────────────────────────────
     15. MUSIK KOTAK MUSIK (WebAudio, tanpa file)
  ───────────────────────────────────────────── */
  const Music = (() => {
    let ctx = null, master = null, timer = null;
    let playing = false, nextTime = 0, idx = 0, beatPos = 0;
    const BPM = 76, BEAT = 60 / BPM;
    const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);

    // melodi kotak musik lembut (32 ketuk, 8 birama)
    const MELODY = [
      [72,1],[76,1],[79,1],[76,1],
      [69,1],[72,1],[76,1],[72,1],
      [65,1],[69,1],[72,1],[69,1],
      [67,1],[71,1],[74,1],[71,1],
      [72,1],[76,1],[79,2],
      [69,1],[72,1],[76,2],
      [65,1],[69,1],[72,1],[74,1],
      [71,1],[67,1],[72,2],
    ];
    const CHORDS = [
      [48,55,64],[45,52,60],[41,48,57],[43,50,59],
      [48,55,64],[45,52,60],[41,48,57],[43,50,59],
    ];

    function build() {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      // gema lembut
      const delay = ctx.createDelay(1);
      delay.delayTime.value = 0.3;
      const fb = ctx.createGain(); fb.gain.value = 0.3;
      const wet = ctx.createGain(); wet.gain.value = 0.22;
      delay.connect(fb); fb.connect(delay);
      delay.connect(wet); wet.connect(master);
      build._delay = delay;
    }

    function note(midi, t, dur) {
      const f = midiHz(midi);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.5, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(1.4, dur * 1.6));
      const o1 = ctx.createOscillator(); o1.type = "sine"; o1.frequency.value = f;
      const o2 = ctx.createOscillator(); o2.type = "sine"; o2.frequency.value = f * 3;
      const g2 = ctx.createGain(); g2.gain.value = 0.1;
      o1.connect(g); o2.connect(g2); g2.connect(g);
      g.connect(master); g.connect(build._delay);
      o1.start(t); o2.start(t);
      o1.stop(t + 2.2); o2.stop(t + 2.2);
    }

    function pad(chord, t, dur) {
      chord.forEach((m) => {
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(0.035, t + 0.5);
        g.gain.setValueAtTime(0.035, t + dur - 0.6);
        g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.4);
        const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = midiHz(m);
        o.connect(g); g.connect(master);
        o.start(t); o.stop(t + dur + 0.6);
      });
    }

    function schedule() {
      while (nextTime < ctx.currentTime + 0.8) {
        const [midi, beats] = MELODY[idx];
        const dur = beats * BEAT;
        note(midi, nextTime, dur);
        if (beatPos % 4 === 0) pad(CHORDS[Math.floor(beatPos / 4) % 8], nextTime, 4 * BEAT);
        nextTime += dur;
        beatPos = (beatPos + beats) % 32;
        idx = (idx + 1) % MELODY.length;
      }
    }

    function start() {
      if (!ctx) build();
      ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.14, ctx.currentTime, 0.4);
      nextTime = ctx.currentTime + 0.1;
      if (!timer) timer = setInterval(schedule, 200);
      playing = true;
      $("#music-toggle").classList.add("playing");
    }

    function stop() {
      if (!ctx) return;
      master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.25);
      clearInterval(timer); timer = null;
      playing = false;
      $("#music-toggle").classList.remove("playing");
    }

    function toggle() { playing ? stop() : start(); }
    return { start, stop, toggle, get playing() { return playing; } };
  })();

  /* ─────────────────────────────────────────────
     16. JEJAK KURSOR HATI (desktop)
  ───────────────────────────────────────────── */
  function initCursorTrail() {
    if (!finePointer || reduced) return;
    const root = $("#cursor-trail-root");
    let lastSpawn = 0;
    addEventListener("mousemove", (e) => {
      const now = performance.now();
      if (now - lastSpawn < 48 || root.childElementCount > 36) return;
      lastSpawn = now;
      const s = document.createElement("span");
      s.className = "trail-heart";
      s.textContent = Math.random() < 0.8 ? "❤" : "✦";
      s.style.left = e.clientX + "px";
      s.style.top = e.clientY + "px";
      s.style.fontSize = rand(9, 16).toFixed(0) + "px";
      root.appendChild(s);
      s.addEventListener("animationend", () => s.remove());
    }, { passive: true });
  }

  /* ─────────────────────────────────────────────
     17. NAVIGASI TITIK + PROGRESS SCROLL
  ───────────────────────────────────────────── */
  function initNav() {
    const nav = $("#dot-nav");
    const sections = $$("[data-nav]");
    const dots = sections.map((sec) => {
      const b = document.createElement("button");
      b.className = "dot";
      b.dataset.label = sec.dataset.nav;
      b.setAttribute("aria-label", `Ke bagian ${sec.dataset.nav}`);
      b.addEventListener("click", () => sec.scrollIntoView({ behavior: reduced ? "auto" : "smooth" }));
      nav.appendChild(b);
      return b;
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          const i = sections.indexOf(en.target);
          dots.forEach((d, j) => d.classList.toggle("active", i === j));
        }
      });
    }, { rootMargin: "-45% 0px -45% 0px" });
    sections.forEach((s) => io.observe(s));

    const bar = $("#scroll-progress-bar");
    addEventListener("scroll", () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
    }, { passive: true });
  }

  /* ─────────────────────────────────────────────
     18. AMPLOP PEMBUKA
  ───────────────────────────────────────────── */
  function initEnvelope() {
    const overlay = $("#envelope-overlay");
    const env = $("#envelope");
    let opened = false;
    overlay.setAttribute("role", "button");
    overlay.tabIndex = 0;

    function open() {
      if (opened) return;
      opened = true;
      env.classList.add("open");
      overlay.classList.add("open");
      Music.start(); // gestur pengguna → audio diizinkan
      // izin gyro untuk iOS (harus dari gestur pengguna)
      try {
        if (typeof DeviceOrientationEvent !== "undefined" &&
            typeof DeviceOrientationEvent.requestPermission === "function") {
          DeviceOrientationEvent.requestPermission().catch(() => {});
        }
      } catch (_) { /* abaikan */ }
      setTimeout(() => overlay.classList.add("fade"), 1050);
      setTimeout(() => {
        overlay.remove();
        document.body.classList.add("opened");
        scrollTo(0, 0);
        startHeroTypewriter();
      }, 2000);
    }

    overlay.addEventListener("click", open);
    overlay.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  }

  /* ─────────────────────────────────────────────
     19. LOOP RENDER UTAMA + RESIZE
  ───────────────────────────────────────────── */
  function resize() {
    W = innerWidth; H = innerHeight;
    fitCanvas(ambient, actx2d);
    fitCanvas(fx, fctx);
    seedAmbient();
  }

  let lastT = performance.now();
  function frame(t) {
    const dt = Math.min((t - lastT) / 1000, 0.05);
    lastT = t;
    updateParallax();
    drawAmbient(t / 1000, dt);
    drawFX(dt);
    requestAnimationFrame(frame);
  }

  let resizeTimer = null;
  addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resize, 180);
  }, { passive: true });

  /* ─────────────────────────────────────────────
     MULAI
  ───────────────────────────────────────────── */
  function init() {
    personalize();
    resize();
    buildTimeline();
    buildGallery();
    buildReasons();
    buildCoupons();
    initCounter();
    initLetter();
    initMissButton();
    initPromise();
    initLightbox();
    initParallax();
    initCursorTrail();
    initNav();
    initEnvelope();
    $("#music-toggle").addEventListener("click", Music.toggle);
    observeReveals();
    requestAnimationFrame(frame);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();