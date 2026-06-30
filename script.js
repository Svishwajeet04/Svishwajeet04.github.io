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
    { icon: '⚔️', name: 'GOLANG',     rarity: '#00f5d4', tag: 'Legendary' },
    { icon: '☕', name: 'JAVA',        rarity: '#ffd23f', tag: 'Epic' },
    { icon: '💎', name: 'RUBY / RAILS',rarity: '#ff2e97', tag: 'Epic' },
    { icon: '🐍', name: 'PYTHON',      rarity: '#00f5d4', tag: 'Rare' },
    { icon: '🟨', name: 'JAVASCRIPT',  rarity: '#ffd23f', tag: 'Rare' },
    { icon: '🤖', name: 'MCP AGENTS',  rarity: '#7b5cff', tag: 'Mythic', items: 'Bland AI · Msg91' },
    { icon: '🌱', name: 'SPRING BOOT', rarity: '#00f5d4', tag: 'Epic' },
    { icon: '⚡', name: 'SPARK + KAFKA',rarity: '#ff2e97', tag: 'Legendary' },
    { icon: '🖼️', name: 'VUE · REACT', rarity: '#00f5d4', tag: 'Rare' },
    { icon: '📊', name: 'CLICKHOUSE',  rarity: '#ffd23f', tag: 'Epic', items: 'OpenSearch' },
    { icon: '🗄️', name: 'POSTGRES · REDIS', rarity: '#7b5cff', tag: 'Rare', items: 'Mongo · Neo4j' },
    { icon: '🔱', name: 'JANUSGRAPH',  rarity: '#00f5d4', tag: 'Rare' },
    { icon: '🐳', name: 'DOCKER · K8S', rarity: '#7b5cff', tag: 'Epic' },
    { icon: '🏗️', name: 'BAZEL',       rarity: '#ffd23f', tag: 'Rare' },
    { icon: '☁️', name: 'AWS CLOUD',   rarity: '#ff2e97', tag: 'Epic' },
    { icon: '🧩', name: 'MICROSERVICES',rarity: '#00f5d4', tag: 'Legendary', items: 'System Design' },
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

  /* ---------------- BACKGROUND CANVAS ---------------- */
  (function bg() {
    const c = $('#bg-canvas');
    const ctx = c.getContext('2d');
    let w, h, stars, t = 0;
    function resize() {
      w = c.width = innerWidth; h = c.height = innerHeight;
      const count = Math.min(120, Math.floor((w * h) / 14000));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        z: Math.random() * 0.8 + 0.2, s: Math.random() * 1.6 + 0.4,
        tw: Math.random() * Math.PI * 2,
      }));
    }
    resize();
    addEventListener('resize', resize);

    function draw() {
      ctx.clearRect(0, 0, w, h);
      // grid floor
      ctx.strokeStyle = 'rgba(0,245,212,0.06)';
      ctx.lineWidth = 1;
      const horizon = h * 0.66;
      const spacing = 46;
      for (let x = -w; x < w * 2; x += spacing) {
        ctx.beginPath();
        ctx.moveTo(w / 2 + (x - w / 2) * 0.18, horizon);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      const moveY = reduceMotion ? 0 : (t * 0.6) % spacing;
      for (let i = 0, y = horizon; y < h; i++) {
        y = horizon + (Math.pow(i, 1.7) * 2.4) + moveY;
        ctx.globalAlpha = Math.max(0, 1 - (y - horizon) / (h - horizon));
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // stars
      stars.forEach((st) => {
        const tw = reduceMotion ? 0.7 : (Math.sin(t * 0.04 + st.tw) * 0.4 + 0.6);
        ctx.fillStyle = `rgba(170,200,255,${tw * st.z})`;
        ctx.fillRect(st.x, st.y, st.s, st.s);
        if (!reduceMotion) { st.y += st.z * 0.18; if (st.y > horizon) { st.y = 0; st.x = Math.random() * w; } }
      });

      t++;
      requestAnimationFrame(draw);
    }
    draw();
  })();
})();
