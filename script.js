/* ============================================================
   VISHWEJEET SINGH — Gaming Portfolio · interactions
   ============================================================ */
(function () {
  'use strict';
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- DATA ---------------- */
  const SKILLS = [
    { icon: '⚔️', name: 'GOLANG',     rarity: '#08b4a0', tag: 'Legendary' },
    { icon: '☕', name: 'JAVA',        rarity: '#d98a00', tag: 'Epic' },
    { icon: '💎', name: 'RUBY / RAILS',rarity: '#e21d7c', tag: 'Epic' },
    { icon: '🐍', name: 'PYTHON',      rarity: '#08b4a0', tag: 'Rare' },
    { icon: '🟨', name: 'JAVASCRIPT',  rarity: '#d98a00', tag: 'Rare' },
    { icon: '🤖', name: 'MCP AGENTS',  rarity: '#6d4bff', tag: 'Mythic', items: 'Bland AI · Msg91' },
    { icon: '🌱', name: 'SPRING BOOT', rarity: '#08b4a0', tag: 'Epic' },
    { icon: '⚡', name: 'SPARK + KAFKA',rarity: '#e21d7c', tag: 'Legendary' },
    { icon: '🖼️', name: 'VUE · REACT', rarity: '#08b4a0', tag: 'Rare' },
    { icon: '📊', name: 'CLICKHOUSE',  rarity: '#d98a00', tag: 'Epic', items: 'OpenSearch' },
    { icon: '🗄️', name: 'POSTGRES · REDIS', rarity: '#6d4bff', tag: 'Rare', items: 'Mongo · Neo4j' },
    { icon: '🔱', name: 'JANUSGRAPH',  rarity: '#08b4a0', tag: 'Rare' },
    { icon: '🐳', name: 'DOCKER · K8S', rarity: '#6d4bff', tag: 'Epic' },
    { icon: '🏗️', name: 'BAZEL',       rarity: '#d98a00', tag: 'Rare' },
    { icon: '☁️', name: 'AWS CLOUD',   rarity: '#e21d7c', tag: 'Epic' },
    { icon: '🧩', name: 'MICROSERVICES',rarity: '#08b4a0', tag: 'Legendary', items: 'System Design' },
  ];

  const QUESTS = [
    {
      co: 'SUPERAGI / CONTLO', loc: 'Bangalore', date: 'APR 2025 — MAY 2026',
      role: 'SDE-II · Full-Stack Engineer', badge: 'BOSS CLEARED',
      points: [
        'Architected an <b>AI Chatbot MCP backend</b> for Instagram — real-time commerce via webhooks, product tagging & order retrieval from agent definitions.',
        'Built a <b>Marketing Campaign Engine</b> reaching millions across Email & WhatsApp with sub-second event tracking & analytics.',
        'Shipped <b>Bland AI</b> integration for automated lead journeys via AI voice calls across the CRM stack.',
        'Integrated <b>Msg91</b> as a core WhatsApp vendor — full-stack in Vue.js, Golang & Rails for clients like Giva Jewellery & XYXX.',
      ],
    },
    {
      co: 'IOT 83', loc: 'Gurugram', date: 'JUL 2023 — APR 2025',
      role: 'Senior Software Engineer', badge: 'BOSS CLEARED',
      points: [
        '<b>Truemfg:</b> Architected streaming + batch <b>Spark/Kafka ETL</b> ingesting telemetry from <b>100k+</b> industrial refrigerators worldwide.',
        'Built a real-time state-transition engine processing <b>50M+ daily events</b>, powering mission-critical failure alerting.',
        'Designed two proprietary <b>Java/Spring Boot + Quartz</b> libraries — cut new ETL onboarding time by <b>40%</b>.',
        'Refactored storage into a unified multi-cloud adapter (<b>S3, Azure Blob, HDFS</b>) via the Factory Pattern; overhauled <b>Spring ACL</b> for multi-tenant access.',
      ],
    },
    {
      co: 'MANTYS (YC W23)', loc: 'Bangalore', date: 'NOV 2022 — JUL 2023',
      role: 'Founding Backend & Data Engineer', badge: 'BOSS CLEARED',
      points: [
        'Engineered core backend & SQL aggregation for <b>financial dashboards</b> — ARR, MRR, Churn & CAC.',
        'Architected <b>Spring Batch ETL</b> syncing Salesforce, HubSpot & Zoho with 100% data consistency.',
        'Owned the full API layer, <b>PostgreSQL</b> schema design & <b>Spring Security</b> infrastructure.',
        'Led deep-dive data auditing & query optimization to resolve customer-facing financial KPI discrepancies.',
      ],
    },
  ];

  const TAGLINES = [
    'Architecting high-scale distributed systems.',
    'Shipping AI agents & MCP workflows.',
    'Taming Spark/Kafka ETL at 50M+ events/day.',
    'Pioneering vibe-coding across any stack.',
  ];

  /* ---------------- BUILD: skills ---------------- */
  const invGrid = $('#inv-grid');
  SKILLS.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = 'inv reveal';
    el.style.setProperty('--rarity', s.rarity);
    el.style.transitionDelay = (i % 8) * 40 + 'ms';
    el.innerHTML = `
      <div class="inv__icon">${s.icon}</div>
      <div class="inv__name">${s.name}</div>
      <div class="inv__tag">★ ${s.tag}</div>
      ${s.items ? `<div class="inv__items">+ ${s.items}</div>` : ''}`;
    invGrid.appendChild(el);
  });

  /* ---------------- BUILD: quests ---------------- */
  const questsWrap = $('#quests');
  QUESTS.forEach((q) => {
    const el = document.createElement('article');
    el.className = 'quest reveal';
    el.innerHTML = `
      <div class="quest__head">
        <span class="quest__co">${q.co} · ${q.loc}</span>
        <span class="quest__date">${q.date}</span>
      </div>
      <div class="quest__role">${q.role}</div>
      <span class="quest__badge cleared">✓ ${q.badge}</span>
      <ul class="quest__list">${q.points.map((p) => `<li>${p}</li>`).join('')}</ul>`;
    questsWrap.appendChild(el);
  });

  /* ---------------- BOOT SEQUENCE ---------------- */
  const boot = $('#boot');
  const fill = $('#boot-fill');
  const pct = $('#boot-pct');
  const status = $('#boot-status');
  const pressStart = $('#press-start');
  const messages = ['LOADING ASSETS', 'COMPILING SKILLS', 'SPAWNING QUESTS', 'CALIBRATING HUD', 'READY'];
  let p = 0;

  function runBoot() {
    const step = reduceMotion ? 25 : 4 + Math.random() * 6;
    p = Math.min(100, p + step);
    fill.style.width = p + '%';
    pct.textContent = Math.floor(p) + '%';
    status.textContent = messages[Math.min(messages.length - 1, Math.floor(p / 22))];
    if (p < 100) {
      setTimeout(runBoot, reduceMotion ? 60 : 90 + Math.random() * 90);
    } else {
      pressStart.hidden = false;
    }
  }

  function startGame() {
    boot.classList.add('is-hidden');
    $('#hud').hidden = false;
    $('#game').hidden = false;
    setTimeout(() => { boot.style.display = 'none'; }, 600);
    initAfterStart();
  }

  pressStart.addEventListener('click', startGame);
  document.addEventListener('keydown', (e) => {
    if (!boot.classList.contains('is-hidden') && !pressStart.hidden &&
        (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); startGame(); }
  });
  runBoot();

  /* ---------------- POST-START INIT ---------------- */
  let started = false;
  function initAfterStart() {
    if (started) return; started = true;
    revealObserver();
    typeTagline();
    coinCounter();
    navSpy();
    typeConsole();
  }

  /* reveal on scroll + trigger bars/counters */
  function revealObserver() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        $$('.bar', en.target).forEach((b) => b.classList.add('in'));
        if (en.target.classList.contains('stat')) countUp(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.18 });

    $$('.reveal').forEach((el) => io.observe(el));
    $$('.char-card, .stat, .quest, .edu-card').forEach((el) => { el.classList.add('reveal'); io.observe(el); });
    $$('.char-card .bar').forEach((b) => io.observe(b.closest('.char-card')));
  }

  function countUp(stat) {
    const target = +stat.dataset.target;
    const suffix = stat.dataset.suffix || '';
    const numEl = $('.stat__num', stat);
    const dur = 1100; const t0 = performance.now();
    function tick(now) {
      const k = Math.min(1, (now - t0) / dur);
      const val = Math.floor((1 - Math.pow(1 - k, 3)) * target);
      numEl.textContent = val + suffix;
      if (k < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  /* typing tagline */
  function typeTagline() {
    const el = $('#typed');
    let li = 0;
    function loop() {
      const line = TAGLINES[li];
      let i = 0;
      const typing = setInterval(() => {
        el.textContent = line.slice(0, ++i);
        if (i >= line.length) {
          clearInterval(typing);
          setTimeout(erase, 1700);
        }
      }, 45);
      function erase() {
        const er = setInterval(() => {
          el.textContent = line.slice(0, --i);
          if (i <= 0) { clearInterval(er); li = (li + 1) % TAGLINES.length; setTimeout(loop, 250); }
        }, 22);
      }
    }
    loop();
  }

  /* coin counter ticks up with scroll depth */
  function coinCounter() {
    const coin = $('#coin-count');
    function update() {
      const max = document.body.scrollHeight - innerHeight;
      const pctScroll = max > 0 ? scrollY / max : 0;
      coin.textContent = String(Math.round(pctScroll * 99)).padStart(2, '0');
    }
    addEventListener('scroll', update, { passive: true });
    update();
  }

  /* nav active-section highlight */
  function navSpy() {
    const links = $$('.hud__nav a');
    const map = links.map((l) => ({ l, sec: $(l.getAttribute('href')) })).filter((x) => x.sec);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        links.forEach((l) => l.classList.remove('active'));
        const m = map.find((x) => x.sec === en.target);
        if (m) m.l.classList.add('active');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((x) => io.observe(x.sec));
  }

  /* contact console typewriter */
  function typeConsole() {
    const body = $('#console-body');
    const lines = [
      '<span class="c-muted">$</span> whoami',
      '<span class="c-gold">vishwejeet_singh</span> — full-stack engineer // distributed systems + AI',
      '<span class="c-muted">$</span> status --availability',
      '<span class="c-gold">▶ OPEN TO CO-OP</span> : roles, collabs & hard problems',
      '<span class="c-muted">$</span> contact --list',
      'email   : singhvishwejeet04@gmail.com',
      'github  : github.com/Svishwajeet04',
      'linkedin: linkedin.com/in/singh-vishwejeet',
      '<span class="c-muted">$</span> <span class="c-gold">press a button below to connect ▼</span>',
    ];
    let done = false;
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !done) {
        done = true; render();
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(body);

    function render() {
      let i = 0;
      (function next() {
        if (i >= lines.length) return;
        body.innerHTML += (i ? '\n' : '') + lines[i] + '\n';
        i++;
        setTimeout(next, 320);
      })();
    }
  }

  /* ---------------- BACKGROUND · FISH-SWARM DASHES ---------------- */
  (function bg() {
    const c = $('#bg-canvas');
    const ctx = c.getContext('2d');
    const DPR = Math.min(devicePixelRatio || 1, 2);

    // light-theme palette — indigo/blue dominant, teal/purple/pink accents
    const COLORS = [
      [70, 96, 226], [70, 96, 226], [70, 96, 226], [70, 96, 226],
      [8, 160, 146], [124, 70, 235], [226, 29, 124],
    ];

    let w, h, dots = [];
    const mouse = { x: -9999, y: -9999, active: false };

    function build() {
      w = innerWidth; h = innerHeight;
      c.width = w * DPR; c.height = h * DPR;
      c.style.width = w + 'px'; c.style.height = h + 'px';
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      // adaptive density — gap derived from a capped target count
      const target = Math.min(2600, Math.floor((w * h) / 2100));
      const gap = Math.sqrt((w * h) / target);
      dots = [];
      for (let gx = gap * 0.5; gx < w; gx += gap) {
        for (let gy = gap * 0.5; gy < h; gy += gap) {
          dots.push({
            x: gx + (Math.random() - 0.5) * gap * 0.6,
            y: gy + (Math.random() - 0.5) * gap * 0.6,
            base: Math.random() * Math.PI * 2,  // resting orientation
            ang:  Math.random() * Math.PI * 2,  // current orientation
            ox: 0, oy: 0,                        // displacement
            ph: Math.random() * Math.PI * 2,    // shimmer phase
            cv: (Math.random() * 2 - 1) * 0.9,  // curvature (± bow of the spike)
            col: COLORS[(Math.random() * COLORS.length) | 0],
          });
        }
      }
    }

    function onMove(e) {
      const p = e.touches ? e.touches[0] : e;
      mouse.x = p.clientX; mouse.y = p.clientY; mouse.active = true;
    }
    addEventListener('pointermove', onMove, { passive: true });
    addEventListener('touchmove', onMove, { passive: true });
    addEventListener('pointerout', () => { mouse.active = false; });
    addEventListener('blur', () => { mouse.active = false; });

    const R = 210, R2 = R * R;       // cursor influence radius
    let t = 0;

    function lerpAngle(a, b, f) {
      let d = b - a;
      while (d >  Math.PI) d -= Math.PI * 2;
      while (d < -Math.PI) d += Math.PI * 2;
      return a + d * f;
    }

    function frame() {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      t += 0.016;

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        // neutral: a slow flow-field makes orientations undulate across space
        const flow = Math.sin(d.x * 0.0055 + t * 0.35) + Math.cos(d.y * 0.0055 - t * 0.28);
        let target = d.base + flow * 0.5 + Math.sin(t * 0.6 + d.ph) * 0.14;
        let infl = 0, len = 11, lw = 1.4;

        if (mouse.active) {
          const dx = d.x - mouse.x, dy = d.y - mouse.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < R2) {
            const dist = Math.sqrt(dist2) || 1;
            infl = 1 - dist / R;
            infl *= infl;                       // ease falloff
            target = Math.atan2(dy, dx);        // orient away from cursor
            // part outward like a swarm making way
            d.ox += ((dx / dist) * infl * 28 - d.ox) * 0.12;
            d.oy += ((dy / dist) * infl * 28 - d.oy) * 0.12;
            len = 11 + infl * 20;
            lw  = 1.4 + infl * 2.2;
          }
        }
        if (infl === 0) {
          // gentle perpetual drift so the field keeps flowing at rest
          const fx = Math.cos(d.y * 0.012 + t * 0.5 + d.ph) * 2.4;
          const fy = Math.sin(d.x * 0.012 - t * 0.45 + d.ph) * 2.4;
          d.ox += (fx - d.ox) * 0.05;
          d.oy += (fy - d.oy) * 0.05;
        }

        d.ang = lerpAngle(d.ang, target, 0.18);

        const cx = d.x + d.ox, cy = d.y + d.oy;
        const ca = Math.cos(d.ang), sa = Math.sin(d.ang), half = len / 2;
        // bow about the spike's perpendicular. far away → gentle random idle curl;
        // near the cursor → a coherent swirl so all curves focus on the pointer.
        const bow = len * 0.5 * (d.cv * 0.55 * (1 - infl) + (0.65 + infl) * infl);
        const mx = cx + (-sa) * bow, my = cy + ca * bow;   // control point
        const a = 0.16 + infl * 0.72;

        ctx.strokeStyle = `rgba(${d.col[0]},${d.col[1]},${d.col[2]},${a})`;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(cx - ca * half, cy - sa * half);
        ctx.quadraticCurveTo(mx, my, cx + ca * half, cy + sa * half);
        ctx.stroke();
      }
      requestAnimationFrame(frame);
    }

    build();
    addEventListener('resize', build);

    if (reduceMotion) {
      ctx.lineCap = 'round';
      dots.forEach((d) => {
        const ca = Math.cos(d.base), sa = Math.sin(d.base), half = 5.5;
        const bow = 11 * 0.5 * d.cv * 0.55;
        ctx.strokeStyle = `rgba(${d.col[0]},${d.col[1]},${d.col[2]},0.2)`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(d.x - ca * half, d.y - sa * half);
        ctx.quadraticCurveTo(d.x + (-sa) * bow, d.y + ca * bow, d.x + ca * half, d.y + sa * half);
        ctx.stroke();
      });
    } else {
      frame();
    }
  })();
})();
