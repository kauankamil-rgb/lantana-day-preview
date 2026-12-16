/* Natal Lantana · interações e motion
   Sem dependências. Respeita prefers-reduced-motion. */
(() => {
  'use strict';

  const CFG = window.LANTANA_NATAL || {};
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');

  /* ---------- Links comerciais ---------- */
  const wa = (msg) => `https://api.whatsapp.com/send?phone=${CFG.whatsapp}&text=${encodeURIComponent(msg)}`;

  if (CFG.whatsapp) {
    document.querySelectorAll('[data-wa="geral"]').forEach((a) => {
      a.href = wa(CFG.mensagemGeral);
      a.target = '_blank';
      a.rel = 'noopener';
    });
    document.querySelectorAll('[data-produto]').forEach((a) => {
      const p = (CFG.produtos || {})[a.dataset.produto];
      if (!p) return;
      a.href = p.link || wa(p.mensagem);
      a.target = '_blank';
      a.rel = 'noopener';
    });
  }
  document.querySelectorAll('[data-link]').forEach((a) => {
    const url = CFG[a.dataset.link];
    if (url) a.href = url;
  });

  /* ---------- Topo: fundo ao rolar ---------- */
  const topbar = document.getElementById('topbar');
  const onScroll = () => topbar.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Revelação ao rolar ---------- */
  const reveals = document.querySelectorAll('.reveal, .ribbon-divider, .finale');
  document.querySelectorAll('.offers__grid > .reveal').forEach((el, i) => {
    el.style.setProperty('--stagger', `${(i % 3) * 110}ms`);
  });
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Barra fixa no celular ---------- */
  const dock = document.getElementById('dock');
  const hero = document.querySelector('.hero');
  const finale = document.querySelector('.finale');
  if (dock && 'IntersectionObserver' in window) {
    const state = { hero: true, finale: false };
    const dio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { state[e.target === hero ? 'hero' : 'finale'] = e.isIntersecting; });
      dock.classList.toggle('is-on', !state.hero && !state.finale);
    }, { threshold: 0.05 });
    dio.observe(hero);
    dio.observe(finale);
  }

  /* ---------- Luz que segue o cursor nos cards ---------- */
  if (finePointer.matches) {
    document.querySelectorAll('.card').forEach((card) => {
      card.addEventListener('pointermove', (ev) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${ev.clientX - r.left}px`);
        card.style.setProperty('--my', `${ev.clientY - r.top}px`);
      });
    });
  }

  /* ---------- Parallax do hero (desktop) ---------- */
  const layers = [...document.querySelectorAll('.hero [data-depth]')];
  if (finePointer.matches && !reduce.matches && layers.length) {
    let tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;
    const tick = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      layers.forEach((el) => {
        const d = parseFloat(el.dataset.depth);
        el.style.translate = `${(cx * d * 18).toFixed(2)}px ${(cy * d * 12).toFixed(2)}px`;
      });
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.001 ? requestAnimationFrame(tick) : 0;
    };
    hero.addEventListener('pointermove', (ev) => {
      tx = (ev.clientX / innerWidth - 0.5) * 2;
      ty = (ev.clientY / innerHeight - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    });
    hero.addEventListener('pointerleave', () => {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    });
  }

  /* ---------- Poeira dourada (canvas) ---------- */
  const canvas = document.getElementById('dust');
  const ctx = canvas && canvas.getContext('2d');
  if (!ctx) return;

  let W = 0, H = 0, DPR = 1, parts = [], running = false, last = 0;

  // Sprite de luz suave, desenhado uma vez e reutilizado
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 64;
  const sg = sprite.getContext('2d');
  const grad = sg.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, 'rgba(255,240,205,1)');
  grad.addColorStop(0.25, 'rgba(241,223,181,.55)');
  grad.addColorStop(1, 'rgba(216,184,120,0)');
  sg.fillStyle = grad;
  sg.fillRect(0, 0, 64, 64);

  const rand = (a, b) => a + Math.random() * (b - a);

  function build() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth;
    H = innerHeight;
    canvas.width = Math.round(W * DPR);
    canvas.height = Math.round(H * DPR);
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.round(Math.min(W < 640 ? 34 : 80, (W * H) / 16000));
    parts = Array.from({ length: n }, () => {
      const bokeh = Math.random() < 0.14;
      return {
        x: rand(0, W),
        y: rand(0, H),
        z: rand(0.25, 1),                      // profundidade: muda tamanho e velocidade
        r: bokeh ? rand(10, 26) : rand(1.2, 4),
        a: bokeh ? rand(0.05, 0.12) : rand(0.25, 0.75),
        vy: rand(4, 14),                       // px/s subindo
        sway: rand(6, 22),
        ph: rand(0, Math.PI * 2),
        tw: rand(0.6, 1.6)                     // velocidade do cintilar
      };
    });
  }

  function draw(t) {
    const dt = Math.min((t - last) / 1000 || 0, 0.05);
    last = t;
    ctx.clearRect(0, 0, W, H);
    const sy = window.scrollY;
    for (const p of parts) {
      if (!reduce.matches) {
        p.y -= p.vy * p.z * dt;
        if (p.y < -40) { p.y = H + 40; p.x = rand(0, W); }
      }
      const time = t / 1000;
      const x = p.x + Math.sin(time * 0.3 + p.ph) * p.sway * p.z;
      let y = (p.y - sy * 0.15 * p.z) % (H + 80);
      if (y < -40) y += H + 80;
      const twinkle = reduce.matches ? 1 : 0.55 + 0.45 * Math.sin(time * p.tw + p.ph);
      const s = p.r * (0.6 + p.z * 0.6);
      ctx.globalAlpha = p.a * twinkle;
      ctx.drawImage(sprite, x - s, y - s, s * 2, s * 2);
    }
    ctx.globalAlpha = 1;
    if (running) requestAnimationFrame(draw);
  }

  function start() {
    if (running || reduce.matches) return;
    running = true;
    last = performance.now();
    requestAnimationFrame(draw);
  }
  function stop() { running = false; }

  build();
  if (reduce.matches) draw(performance.now()); else start();

  let rt;
  addEventListener('resize', () => {
    clearTimeout(rt);
    rt = setTimeout(() => { build(); if (!running) draw(performance.now()); }, 150);
  });
  // Desenha de novo ao rolar quando a animação está parada (movimento reduzido)
  addEventListener('scroll', () => { if (!running) requestAnimationFrame(draw); }, { passive: true });
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
  reduce.addEventListener?.('change', () => (reduce.matches ? stop() : start()));
})();
