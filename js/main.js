const labsData = [
      {
        id: 'proj-1', category: 'networking', tag: 'Cisco Packet Tracer',
        title: 'Networking Practice & Topology Lab',
        summary: 'Practiced end-to-end network topology setup, IP addressing, and basic router and switch configuration in Cisco Packet Tracer.',
        tags: ['Packet Tracer', 'Router', 'Switch', 'IPv4'],
        svg: `<svg viewBox="0 0 520 140" class="w-full max-w-lg h-auto" fill="none" stroke-width="1.8">
          <circle cx="110" cy="70" r="30" stroke="#38bdf8" fill="rgba(56,189,248,0.12)"/><text x="110" y="74" text-anchor="middle" font-size="11" fill="#f8fafc" font-family="monospace">Router</text>
          <rect x="220" y="50" width="100" height="40" rx="8" stroke="#10b981" fill="rgba(16,185,129,0.12)"/><text x="270" y="74" text-anchor="middle" font-size="11" fill="#f8fafc" font-family="monospace">Switch</text>
          <rect x="380" y="50" width="100" height="40" rx="8" stroke="#94a3b8" fill="rgba(148,163,184,0.08)"/><text x="430" y="74" text-anchor="middle" font-size="11" fill="#f8fafc" font-family="monospace">End Hosts</text>
          <line x1="140" y1="70" x2="220" y2="70" stroke="#38bdf8"/><line x1="320" y1="70" x2="380" y2="70" stroke="#10b981"/>
        </svg>`,
        cli: `enable\nconfigure terminal\nhostname R1\ninterface GigabitEthernet0/0\n ip address 192.168.1.1 255.255.255.0\n no shutdown\nend\nwrite memory`
      },
      {
        id: 'proj-2', category: 'cse', tag: 'Deep Learning • Python',
        title: 'AI-Based Plant Disease Detection',
        summary: 'Completed a group project classifying plant leaf diseases across 23 classes using the PlantVillage dataset, image preprocessing, and evaluation (accuracy, precision, recall, F1-score, confusion matrix).',
        tags: ['Python', 'Deep Learning', 'PlantVillage', '23 Classes'],
        svg: `<svg viewBox="0 0 520 140" class="w-full max-w-lg h-auto" fill="none" stroke-width="1.8">
          <rect x="35" y="48" width="120" height="44" rx="8" stroke="#10b981" fill="rgba(16,185,129,0.12)"/><text x="95" y="74" text-anchor="middle" font-size="11" fill="#f8fafc" font-family="monospace">PlantVillage</text>
          <rect x="200" y="48" width="120" height="44" rx="8" stroke="#a855f7" fill="rgba(168,85,247,0.14)"/><text x="260" y="74" text-anchor="middle" font-size="11" fill="#f8fafc" font-family="monospace">CNN Model</text>
          <rect x="365" y="48" width="120" height="44" rx="8" stroke="#38bdf8" fill="rgba(56,189,248,0.12)"/><text x="425" y="74" text-anchor="middle" font-size="11" fill="#f8fafc" font-family="monospace">F1 / Matrix</text>
          <line x1="155" y1="70" x2="200" y2="70" stroke="#10b981"/><line x1="320" y1="70" x2="365" y2="70" stroke="#a855f7"/>
        </svg>`,
        cli: `# Model Evaluation Metrics\nfrom sklearn.metrics import classification_report, confusion_matrix\nprint(classification_report(y_true, y_pred))\nprint(confusion_matrix(y_true, y_pred))`
      },
      {
        id: 'proj-3', category: 'cse', tag: 'Web Application',
        title: 'Calculator Web Application',
        summary: 'Built a responsive web calculator using HTML, CSS, and JavaScript to perform common arithmetic operations through a clean user interface.',
        tags: ['HTML', 'CSS', 'JavaScript'],
        svg: `<svg viewBox="0 0 520 140" class="w-full max-w-lg h-auto" fill="none" stroke-width="1.8">
          <rect x="170" y="20" width="180" height="100" rx="12" stroke="#38bdf8" fill="rgba(56,189,248,0.10)"/>
          <rect x="190" y="34" width="140" height="24" rx="4" stroke="#818cf8" fill="rgba(129,140,248,0.12)"/>
          <text x="260" y="50" text-anchor="middle" font-size="11" fill="#f8fafc" font-family="monospace">128 + 64 = 192</text>
          <text x="260" y="92" text-anchor="middle" font-size="11" fill="#94a3b8" font-family="monospace">[ + ] [ - ] [ * ] [ / ]</text>
        </svg>`,
        cli: `function calculate(a, b, op) {\n  if (op === '+') return a + b;\n  if (op === '-') return a - b;\n  if (op === '*') return a * b;\n  return b !== 0 ? a / b : 'Error';\n}`
      }
    ];

    const cliCommands = {
      basic: [
        { cmd: 'show ip interface brief', note: 'Verify interface IP addresses and up/up status' },
        { cmd: 'show running-config', note: 'Inspect active router/switch configuration' },
        { cmd: 'show vlan brief', note: 'Check VLAN assignments and switch ports' }
      ],
      troubleshoot: [
        { cmd: 'ping <destination-ip>', note: 'Test end-to-end IP reachability' },
        { cmd: 'traceroute <destination-ip>', note: 'Trace hop-by-hop path across routers' },
        { cmd: 'show ip route', note: 'Inspect routing table entries' }
      ]
    };

    const themes = {
      obsidian: { label: 'Obsidian', a1: '#38bdf8', a2: '#818cf8', a3: '#e879f9', g1: 'rgba(56,189,248,0.16)', g2: 'rgba(168,85,247,0.14)' },
      emerald:  { label: 'Emerald',  a1: '#34d399', a2: '#10b981', a3: '#38bdf8', g1: 'rgba(16,185,129,0.16)', g2: 'rgba(56,189,248,0.12)' },
      amethyst: { label: 'Amethyst', a1: '#c084fc', a2: '#a855f7', a3: '#f472b6', g1: 'rgba(168,85,247,0.18)', g2: 'rgba(244,114,182,0.14)' },
      solar:    { label: 'Solar',    a1: '#fbbf24', a2: '#f97316', a3: '#fb7185', g1: 'rgba(245,158,11,0.16)', g2: 'rgba(249,115,22,0.14)' }
    };

    let activeLabFilter = 'all';

    function showToast(msg) {
      const t = document.getElementById('toast');
      document.getElementById('toast-msg').textContent = msg;
      t.classList.remove('hidden'); t.classList.add('flex');
      clearTimeout(window._tt);
      window._tt = setTimeout(() => { t.classList.add('hidden'); t.classList.remove('flex'); }, 2500);
    }

    function copyText(text, label) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(label)).catch(() => fallbackCopy(text, label));
      } else { fallbackCopy(text, label); }
    }
    function fallbackCopy(text, label) {
      const ta = document.createElement('textarea'); ta.value = text;
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast(label); } catch (e) {}
      document.body.removeChild(ta);
    }

    function renderLabs() {
      const grid = document.getElementById('labs-grid');
      const filtered = activeLabFilter === 'all' ? labsData : labsData.filter(l => l.category === activeLabFilter);
      grid.innerHTML = filtered.map(l => `
        <article class="glass-card rounded-2xl p-6 flex flex-col justify-between gap-4 transition-all">
          <div>
            <div class="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-400 flex items-center justify-center mb-3">
              <i data-lucide="folder-git-2" class="w-5 h-5"></i>
            </div>
            <span class="text-[11px] font-mono uppercase tracking-wider text-sky-400">${l.tag}</span>
            <h3 class="text-base font-bold text-white mt-1 mb-2">${l.title}</h3>
            <p class="text-xs text-slate-400 leading-relaxed mb-4">${l.summary}</p>
            <div class="flex flex-wrap gap-1.5">
              ${l.tags.map(t => `<span class="px-2 py-0.5 rounded-md text-[10px] font-mono bg-slate-900 text-slate-300 border border-slate-800">${t}</span>`).join('')}
            </div>
          </div>
          <div class="pt-3 border-t border-slate-800/80 flex items-center justify-between">
            <button type="button" data-open-lab="${l.id}" class="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 hover:text-sky-300">
              <span>View Details</span>
              <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
            </button>
          </div>
        </article>
      `).join('');
      if (window.lucide) lucide.createIcons();
    }

    function renderCli(cat) {
      document.getElementById('cli-list').innerHTML = cliCommands[cat].map(item => `
        <div class="p-3 rounded-xl border border-slate-800 bg-slate-950/80 flex items-center justify-between gap-3">
          <div class="min-w-0">
            <div class="font-mono text-xs font-semibold text-sky-400 truncate">${item.cmd}</div>
            <div class="text-xs text-slate-400 mt-0.5">${item.note}</div>
          </div>
          <button type="button" data-copy-cmd="${item.cmd}" class="shrink-0 p-1.5 rounded-lg hover:bg-slate-800 text-slate-400" title="Copy">
            <i data-lucide="copy" class="w-3.5 h-3.5"></i>
          </button>
        </div>
      `).join('');
      if (window.lucide) lucide.createIcons();
    }

    function calculateSubnet() {
      const ipStr = document.getElementById('subnet-ip').value.trim();
      const cidr = parseInt(document.getElementById('subnet-cidr').value, 10);
      const err = document.getElementById('subnet-error');
      const parts = ipStr.split('.');
      if (parts.length !== 4 || parts.some(p => !/^\d+$/.test(p) || +p < 0 || +p > 255)) {
        err.classList.remove('hidden'); return;
      }
      err.classList.add('hidden');
      const ipInt = ((+parts[0] << 24) | (+parts[1] << 16) | (+parts[2] << 8) | (+parts[3])) >>> 0;
      const mask = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
      const net = (ipInt & mask) >>> 0;
      const bcast = (net | (~mask >>> 0)) >>> 0;
      const wild = (~mask) >>> 0;
      const hosts = cidr >= 31 ? 0 : Math.pow(2, 32 - cidr) - 2;
      const toIp = n => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.');
      document.getElementById('res-network').textContent = toIp(net) + '/' + cidr;
      document.getElementById('res-broadcast').textContent = toIp(bcast);
      document.getElementById('res-range').textContent = hosts > 0 ? `${toIp(net + 1)} – ${toIp(bcast - 1)}` : 'P2P';
      document.getElementById('res-hosts').textContent = `${hosts} | ${toIp(wild)}`;
    }

    // Typewriter animation
    const roles = ['Networking Enthusiast', 'CSE Student at DIU', 'IT Support Candidate', 'Cisco Packet Tracer Practitioner'];
    let roleIdx = 0;
    setInterval(() => {
      roleIdx = (roleIdx + 1) % roles.length;
      const el = document.getElementById('typewriter-text');
      if (el) el.textContent = roles[roleIdx];
    }, 2600);

    // Preloader
    function hidePreloader() {
      const p = document.getElementById('preloader');
      if (!p || p.style.display === 'none') return;
      p.style.opacity = '0';
      setTimeout(() => { p.style.display = 'none'; }, 400);
    }
    setTimeout(() => { const b = document.getElementById('preloader-bar'); if (b) b.style.width = '100%'; }, 150);
    setTimeout(hidePreloader, 1000);
    document.getElementById('btn-skip-intro').addEventListener('click', hidePreloader);

    // Scroll-spy & progress bar
    window.addEventListener('scroll', () => {
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? Math.min(100, Math.round((window.scrollY / docH) * 100)) : 0;
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.height = pct + '%';

      const sections = ['home', 'about', 'resume', 'certificates', 'services', 'portfolio', 'toolkit', 'contact'];
      let current = 'home';
      sections.forEach(id => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) current = id;
      });
      document.querySelectorAll('.nav-link').forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + current);
      });
    });

    document.getElementById('btn-mobile-menu').addEventListener('click', () => document.getElementById('mobile-menu').classList.toggle('hidden'));
    document.getElementById('btn-download-cv').addEventListener('click', () => window.print());
    document.getElementById('btn-copy-email').addEventListener('click', () => copyText('mehedihasansikder123@gmail.com', 'Email copied to clipboard'));

    document.getElementById('btn-theme-studio').addEventListener('click', () => {
      const m = document.getElementById('theme-modal'); m.classList.remove('hidden'); m.classList.add('flex');
    });
    document.getElementById('btn-close-theme').addEventListener('click', () => {
      const m = document.getElementById('theme-modal'); m.classList.add('hidden'); m.classList.remove('flex');
    });
    document.getElementById('theme-presets').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-theme]');
      if (!btn) return;
      const t = themes[btn.dataset.theme];
      if (!t) return;
      const r = document.documentElement.style;
      r.setProperty('--accent-1', t.a1); r.setProperty('--accent-2', t.a2); r.setProperty('--accent-3', t.a3);
      r.setProperty('--glow-1', t.g1); r.setProperty('--glow-2', t.g2);
      document.getElementById('theme-label').textContent = t.label;
      const m = document.getElementById('theme-modal'); m.classList.add('hidden'); m.classList.remove('flex');
      showToast(`Theme switched to ${t.label}`);
    });

    document.getElementById('lab-filters').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-lab]');
      if (!btn) return;
      activeLabFilter = btn.dataset.lab;
      document.querySelectorAll('.lab-filter-btn').forEach(b => {
        b.className = 'lab-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold glass-card text-slate-300';
      });
      btn.className = 'lab-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold gradient-btn text-slate-950';
      document.getElementById('certificates').addEventListener('click', (e) => {
      const el = e.target.closest('[data-cert-img]');
      if (!el) return;
      document.getElementById('cert-modal-img').src = el.dataset.certImg;
      document.getElementById('cert-modal-title').textContent = el.dataset.certTitle;
      const m = document.getElementById('cert-modal'); m.classList.remove('hidden'); m.classList.add('flex');
    });
    document.getElementById('btn-close-cert').addEventListener('click', () => {
      const m = document.getElementById('cert-modal'); m.classList.add('hidden'); m.classList.remove('flex');
    });

    renderLabs();
    });

    document.getElementById('labs-grid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-open-lab]');
      if (!btn) return;
      const lab = labsData.find(l => l.id === btn.dataset.openLab);
      if (!lab) return;
      document.getElementById('modal-lab-tag').textContent = lab.tag;
      document.getElementById('modal-lab-title').textContent = lab.title;
      document.getElementById('modal-lab-desc').textContent = lab.summary;
      document.getElementById('modal-lab-svg').innerHTML = lab.svg;
      document.getElementById('modal-lab-cli').textContent = lab.cli;
      const m = document.getElementById('lab-modal'); m.classList.remove('hidden'); m.classList.add('flex');
    });
    document.getElementById('btn-close-lab').addEventListener('click', () => {
      const m = document.getElementById('lab-modal'); m.classList.add('hidden'); m.classList.remove('flex');
    });
    document.getElementById('btn-copy-cli').addEventListener('click', () => copyText(document.getElementById('modal-lab-cli').textContent, 'Copied to clipboard'));

    document.getElementById('cli-category').addEventListener('change', (e) => renderCli(e.target.value));
    document.getElementById('cli-list').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-copy-cmd]');
      if (btn) copyText(btn.dataset.copyCmd, 'Command copied');
    });

    document.getElementById('btn-calc-subnet').addEventListener('click', calculateSubnet);
    document.getElementById('subnet-cidr').addEventListener('change', calculateSubnet);
    document.getElementById('contact-form').addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Message ready! Reach out to mehedihasansikder123@gmail.com');
      e.target.reset();
    });

    renderLabs();
    renderCli('basic');
    calculateSubnet();
    if (window.lucide) lucide.createIcons();
