/* =============================================================================
   PORTFOLIO BEHAVIOUR
   -----------------------------------------------------------------------------
   Everything on the page is wired up here. Project content itself lives in
   assets/js/projects.js. This file only renders it.

   SECTIONS
   1. Theme toggle
   2. Clipboard + toast
   3. Navigation drawer
   4. Engagement matcher
   5. Project rendering (cards, filters, counts, modal, deep links)
   6. Interactive engineering simulations
   7. Experience timeline tabs
   8. Skills search
   9. Inquiry composer
   ========================================================================== */

(function () {
  'use strict';

  /* --------------------------------------------------------------------------
     0. CONTACT DATA — single source of truth
  -------------------------------------------------------------------------- */
  const CONTACT = {
    name: 'Smart Ayomide Ayodele',
    role: 'AI Automation Specialist',
    email: 'ayosmart129@gmail.com',
    phoneDisplay: '+234 903 664 4559',
    phoneE164: '+2349036644559',
    whatsapp: '2349036644559',
    location: 'Abuja, Nigeria (WAT)',
    linkedin: 'linkedin.com/in/bigsmartt',
    github: 'github.com/BigSmartt01'
  };

  function hydrateContact() {
    document.querySelectorAll('a[href^="tel:"]').forEach((a) => {
      a.href = 'tel:' + CONTACT.phoneE164;
    });
    document.querySelectorAll('a[href^="https://wa.me/"]').forEach((a) => {
      try {
        const u = new URL(a.href);
        const text = u.searchParams.get('text');
        a.href = 'https://wa.me/' + CONTACT.whatsapp + (text ? '?text=' + encodeURIComponent(text) : '');
      } catch (_) {}
    });
    document.querySelectorAll('[data-contact="phone"]').forEach((el) => {
      el.textContent = CONTACT.phoneDisplay;
    });
    document.querySelectorAll('[data-contact="email"]').forEach((el) => {
      el.textContent = CONTACT.email;
    });
  }
  hydrateContact();

  /* --------------------------------------------------------------------------
     1. THEME TOGGLE (OSCILLOSCOPE DARK <-> DATASHEET CLEAN)
  -------------------------------------------------------------------------- */
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeLabel = document.getElementById('theme-label');
  const themeIndicator = document.getElementById('theme-indicator');

  function applyTheme(mode) {
    if (mode === 'light') {
      htmlEl.classList.add('light-theme');
      htmlEl.classList.remove('dark');
      themeLabel.textContent = 'Datasheet Clean';
      themeIndicator.style.backgroundColor = 'var(--accent-primary)';
      themeToggleBtn.setAttribute('aria-pressed', 'true');
    } else {
      htmlEl.classList.remove('light-theme');
      htmlEl.classList.add('dark');
      themeLabel.textContent = 'Oscilloscope Dark';
      themeIndicator.style.backgroundColor = 'var(--accent-amber)';
      themeToggleBtn.setAttribute('aria-pressed', 'false');
    }
    try { localStorage.setItem('smart_ayodele_theme', mode); } catch (_) {}
  }

  try {
    const saved = localStorage.getItem('smart_ayodele_theme');
    if (saved === 'light' || saved === 'dark') applyTheme(saved);
  } catch (_) {}

  themeToggleBtn.addEventListener('click', () => {
    const isLight = htmlEl.classList.contains('light-theme');
    applyTheme(isLight ? 'dark' : 'light');
  });

  /* --------------------------------------------------------------------------
     2. CLIPBOARD HELPER & TOAST FEEDBACK
  -------------------------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimeout = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toastEl.classList.add('hidden'), 2500);
  }

  function copyToClipboard(text, label) {
    const fallback = () => {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        showToast(`Copied ${label}: ${text}`);
      } catch (_) {
        showToast('Unable to copy automatically');
      }
      document.body.removeChild(ta);
    };

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(() => showToast(`Copied ${label}: ${text}`))
        .catch(fallback);
    } else {
      fallback();
    }
  }

  document.getElementById('nav-copy-email').addEventListener('click', () => copyToClipboard(CONTACT.email, 'Email'));
  document.getElementById('hero-copy-email').addEventListener('click', () => copyToClipboard(CONTACT.email, 'Email'));
  document.getElementById('contact-copy-email').addEventListener('click', () => copyToClipboard(CONTACT.email, 'Email'));
  document.getElementById('contact-copy-phone').addEventListener('click', () => copyToClipboard(CONTACT.phoneDisplay, 'Phone'));

  /* --------------------------------------------------------------------------
     3. MOBILE NAVIGATION DRAWER
  -------------------------------------------------------------------------- */
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  mobileBtn.addEventListener('click', () => {
    const open = mobileDrawer.classList.contains('hidden');
    mobileDrawer.classList.toggle('hidden', !open);
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  mobileDrawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      mobileDrawer.classList.add('hidden');
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  /* --------------------------------------------------------------------------
     4. BUILD DIRECTION / ENGAGEMENT MATCHER
  -------------------------------------------------------------------------- */
  const BUILD_DIRECTIONS = {
    ai: {
      badge: 'AI OPERATIONS · N8N, MCP & CRAWL4AI',
      title: 'Autonomous Multi-Agent Workflows & Self-Hosted Data Pipelines',
      desc: 'Production AI automation systems integrating n8n orchestration, Model Context Protocol (MCP) tool servers, Crawl4AI extraction, and self-hosted CRM/database infrastructure.',
      filterDomain: 'automation',
      filterLabel: 'Filter AI & Automation Systems',
      inquiryTrack: 'AI Automation Build',
      inquireLabel: 'Pre-Fill AI Automation Scope',
      deliverables: [
        'Self-hosted Docker infrastructure running n8n, PostgreSQL, Crawl4AI, and Twenty CRM',
        'Custom MCP server integrations connecting LLMs directly to internal tools and APIs',
        'Conversational sales & checkout workflows (Telegram/WhatsApp + Paystack + automated email)',
        'Automated B2B contact scraping, verification, deduplication, and scheduled cloud backups'
      ]
    },
    iot: {
      badge: 'INDUSTRIAL IOT · DC METERING & MODBUS RTU',
      title: 'High-Voltage Solar dMRV, Telemetry & Remote Fleet Infrastructure',
      desc: 'Resilient field monitoring gateways built for harsh power environments, multi-string DC energy accounting, and zero-data-loss cloud synchronization.',
      filterDomain: 'embedded',
      filterLabel: 'Inspect Solar & Telemetry Builds',
      inquiryTrack: 'Embedded/PCB Consulting',
      inquireLabel: 'Pre-Fill Industrial IoT Scope',
      deliverables: [
        'Dual-channel RS485/Modbus energy accounting with NVS baseline snapshots & rollover detection',
        'Priority/backup power muxing, ideal-diode protection, and isolated DC-DC rails',
        'IP-rated enclosure & multi-radio (Wi-Fi / Cellular / BLE) field gateway architecture',
        'Automated GitHub Actions CI/CD release gates with SHA-256 manifest verification'
      ]
    },
    role: {
      badge: 'FULL-TIME R&D · ZEPHYR RTOS & ESP32-S3',
      title: 'Production Embedded Systems & Fault-Tolerant Firmware Engineering',
      desc: 'End-to-end ownership from schematic review and board bring-up to deterministic RTOS task scheduling, certificate-verified OTA updates, and encrypted field telemetry.',
      filterDomain: 'embedded',
      filterLabel: 'Filter Embedded Builds',
      inquiryTrack: 'Full-Time Role',
      inquireLabel: 'Pre-Fill Full-Time Inquiry',
      deliverables: [
        'Deterministic Zephyr RTOS / FreeRTOS firmware in C/C++ with watchdog and brownout recovery',
        'MCUboot dual-slot OTA pipelines with SHA-256 verification and automatic rollback',
        'Encrypted BLE provisioning, NVS wear-leveled persistence, and TLS cloud ingestion',
        'Industrial solar dMRV platform work at Vectar Energy'
      ]
    },
    pcb: {
      badge: 'HARDWARE & BIOMEDICAL · KICAD + EDGE TINYML',
      title: 'Custom PCB Design, Clinical Fail-Safes & On-Device Edge AI',
      desc: 'From schematic capture and JLCPCB fabrication packages to quantized int8 neural networks running on low-power microcontrollers for biomedical and safety systems.',
      filterDomain: 'biomedical',
      filterLabel: 'Filter PCB & Biomedical Systems',
      inquiryTrack: 'Embedded/PCB Consulting',
      inquireLabel: 'Pre-Fill Hardware / PCB Scope',
      deliverables: [
        'KiCad schematic capture, custom sensor footprints, analog/digital isolation & Gerber/BOM outputs',
        'Quantized int8 CNN & signal-processing models on ESP32-C3 / Raspberry Pi',
        'Autonomous hardware relay fail-safes & GSM SMS/voice alerts for critical medical equipment',
        'Multi-probe cold-chain telemetry hardware with MOSFET power switching & GPS tracking'
      ]
    }
  };

  const bdTabs = Array.from(document.querySelectorAll('.bd-tab'));
  const bdBadge = document.getElementById('bd-badge');
  const bdTitle = document.getElementById('bd-title');
  const bdDesc = document.getElementById('bd-desc');
  const bdDeliverables = document.getElementById('bd-deliverables');
  const bdFilterJump = document.getElementById('bd-filter-jump');
  const bdFilterLabel = document.getElementById('bd-filter-label');
  const bdInquireJump = document.getElementById('bd-inquire-jump');
  const bdInquireLabel = document.getElementById('bd-inquire-label');

  bdTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const key = tab.getAttribute('data-bd');
      const cfg = BUILD_DIRECTIONS[key];
      if (!cfg) return;

      bdTabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.classList.toggle('btn-primary', active);
        t.classList.toggle('surface-card', !active);
        t.classList.toggle('hover-tint', !active);
        const sub = t.querySelector('div:first-child');
        if (sub) sub.classList.toggle('text-secondary-custom', !active);
      });

      bdBadge.textContent = cfg.badge;
      bdTitle.textContent = cfg.title;
      bdDesc.textContent = cfg.desc;
      bdFilterJump.setAttribute('data-jump-domain', cfg.filterDomain);
      bdFilterLabel.textContent = cfg.filterLabel;
      bdInquireJump.setAttribute('data-set-track', cfg.inquiryTrack);
      bdInquireLabel.textContent = cfg.inquireLabel;
      bdDeliverables.innerHTML = cfg.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join('');
    });
  });

  /* --------------------------------------------------------------------------
     5. PROJECT RENDERING
  -------------------------------------------------------------------------- */
  const CATEGORIES = {
    all: 'All Projects',
    automation: 'AI & Automation',
    embedded: 'Embedded & Industrial IoT',
    biomedical: 'Biomedical & Edge AI',
    hardware: 'PCB & Hardware'
  };

  const TYPE_LABELS = {
    professional: 'Professional Work',
    'self-initiated': 'Self-Initiated Build',
    academic: 'Academic Project',
    prototype: 'Prototype',
    engineering: 'Engineering Build'
  };

  const grid = document.getElementById('projects-grid');
  const tabsEl = document.getElementById('project-filter-tabs');
  const countEl = document.getElementById('project-filter-count');
  const disclosureBar = document.getElementById('projects-disclosure-bar');
  const toggleMoreBtn = document.getElementById('btn-toggle-more-projects');
  const toggleMoreLabel = document.getElementById('toggle-more-label');
  const toggleMoreIcon = document.getElementById('toggle-more-icon');

  const PROJECTS = (window.PORTFOLIO_PROJECTS || []).filter((p) => p.visible !== false);

  let activeDomain = 'all';
  let showAllProjects = false;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function typeChipClass(type) {
    return type === 'professional' || type === 'self-initiated'
      ? 'accent-emerald'
      : 'accent-amber';
  }

  function cardHtml(p) {
    const tech = (p.technologies || [])
      .map((t) => `<span class="px-2 py-1 rounded chip-pill">${escapeHtml(t)}</span>`)
      .join('');

    return `
      <article data-project-id="${escapeHtml(p.id)}" data-category="${escapeHtml(p.category)}" data-featured="${p.featured ? 'true' : 'false'}"
        class="project-card surface-card rounded-2xl p-6 flex flex-col justify-between">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-1.5 mb-3 font-mono text-[11px] leading-none">
            <span class="px-2.5 py-1 rounded-md chip-pill ${typeChipClass(p.projectType)} font-semibold">${escapeHtml(CATEGORIES[p.category] || p.category)}</span>
            <span class="px-2.5 py-1 rounded-md chip-pill ${typeChipClass(p.projectType)} font-bold">${escapeHtml(TYPE_LABELS[p.projectType] || p.projectType)}</span>
          </div>
          <h3 class="font-display font-bold text-xl leading-snug">
            ${escapeHtml(p.title)}${p.subtitle ? ` <span class="text-sm font-normal text-secondary-custom">(${escapeHtml(p.subtitle)})</span>` : ''}
          </h3>
          <p class="text-sm text-secondary-custom mt-3 leading-relaxed">${escapeHtml(p.shortDescription)}</p>
        </div>
        <div class="pt-5 mt-6 border-t border-subtle space-y-4">
          <div class="flex flex-wrap gap-1.5 font-mono text-[11px] text-secondary-custom">${tech}</div>
          <button type="button" data-project="${escapeHtml(p.id)}" class="inspect-btn w-full py-2.5 px-4 rounded-xl border border-subtle font-mono text-xs font-semibold accent-emerald hover-tint flex items-center justify-between no-print">
            <span>Inspect Architecture</span>
            <span aria-hidden="true">-&gt;</span>
          </button>
        </div>
      </article>`;
  }

  function renderTabs() {
    const counts = { all: PROJECTS.length };
    Object.keys(CATEGORIES).forEach((key) => {
      if (key !== 'all') counts[key] = PROJECTS.filter((p) => p.category === key).length;
    });

    tabsEl.innerHTML = Object.keys(CATEGORIES)
      .filter((key) => key === 'all' || counts[key] > 0)
      .map((key) => {
        const active = key === activeDomain;
        const label = key === 'all' ? `${CATEGORIES[key]} (${counts[key]})` : CATEGORIES[key];
        return `<button type="button" data-domain="${key}" aria-pressed="${active}"
          class="domain-tab px-3.5 py-2 rounded-xl ${active ? 'btn-primary font-semibold' : 'surface-card text-secondary-custom hover:text-current'}">${escapeHtml(label)}</button>`;
      })
      .join('');
  }

  function renderProjects() {
    let visible = 0;
    let domainMatches = 0;

    grid.querySelectorAll('.project-card').forEach((card) => {
      const category = card.getAttribute('data-category');
      const isFeatured = card.getAttribute('data-featured') === 'true';
      const matches = activeDomain === 'all' || category === activeDomain;
      if (matches) domainMatches++;

      const shouldShow = matches && (activeDomain !== 'all' || showAllProjects || isFeatured);
      card.classList.toggle('hidden', !shouldShow);
      if (shouldShow) visible++;
    });

    if (activeDomain === 'all') {
      disclosureBar.classList.remove('hidden');
      toggleMoreBtn.setAttribute('aria-expanded', showAllProjects ? 'true' : 'false');
      toggleMoreLabel.textContent = showAllProjects
        ? `Show Featured View (${PROJECTS.filter((p) => p.featured).length} systems)`
        : `View All ${PROJECTS.length} Builds (+${PROJECTS.length - PROJECTS.filter((p) => p.featured).length} more)`;
      toggleMoreIcon.style.transform = showAllProjects ? 'rotate(180deg)' : 'rotate(0deg)';
      countEl.textContent = showAllProjects
        ? `Showing all ${visible} of ${PROJECTS.length} build${PROJECTS.length === 1 ? '' : 's'} · All Projects`
        : `Showing ${visible} featured of ${PROJECTS.length} builds · All Projects`;
    } else {
      disclosureBar.classList.add('hidden');
      countEl.textContent = `Showing ${visible} of ${domainMatches} matching build${domainMatches === 1 ? '' : 's'} · ${CATEGORIES[activeDomain]}`;
    }
  }

  function selectDomain(domain) {
    activeDomain = domain;
    renderTabs();
    bindTabHandlers();
    renderProjects();
  }

  function bindTabHandlers() {
    tabsEl.querySelectorAll('.domain-tab').forEach((tab) => {
      tab.addEventListener('click', () => selectDomain(tab.getAttribute('data-domain')));
    });
  }

  /* ---- Detail modal ---- */
  const archModal = document.getElementById('arch-modal');
  const archTitle = document.getElementById('arch-modal-title');
  const archTags = document.getElementById('arch-modal-tags');
  const archContent = document.getElementById('arch-modal-content');
  const closeArchBtn = document.getElementById('close-arch-modal');
  let lastTrigger = null;

  function listBlock(label, items, accent) {
    if (!items || !items.length) return '';
    return `
      <div class="py-4 border-t border-subtle">
        <div class="font-mono text-[11px] ${accent} font-semibold mb-2">${label}</div>
        <ul class="space-y-2 text-secondary-custom list-disc list-inside">
          ${items.map((i) => `<li>${escapeHtml(i)}</li>`).join('')}
        </ul>
      </div>`;
  }

  function openProject(id) {
    const p = PROJECTS.find((x) => x.id === id);
    if (!p) return;

    lastTrigger = document.activeElement;
    archTitle.textContent = p.title + (p.subtitle ? ` · ${p.subtitle}` : '');
    archTags.textContent = `${CATEGORIES[p.category] || p.category} · ${TYPE_LABELS[p.projectType] || p.projectType} · ${p.status}`;

    const links = [];
    if (p.githubUrl) links.push(`<a href="${escapeHtml(p.githubUrl)}" target="_blank" rel="noopener noreferrer" class="underline accent-emerald">Repository</a>`);
    if (p.demoUrl) links.push(`<a href="${escapeHtml(p.demoUrl)}" target="_blank" rel="noopener noreferrer" class="underline accent-emerald">Demo</a>`);

    archContent.innerHTML = `
      <div class="pb-4">
        <div class="font-mono text-[11px] accent-amber font-semibold mb-1">OVERVIEW</div>
        <p class="text-secondary-custom">${escapeHtml(p.fullDescription || p.shortDescription)}</p>
        ${links.length ? `<p class="mt-3 font-mono text-[11px]"><span class="text-secondary-custom">Links:</span> ${links.join(' · ')}</p>` : ''}
      </div>
      ${listBlock('TECHNOLOGIES', p.technologies, 'accent-emerald')}
      ${listBlock('MY RESPONSIBILITIES', p.responsibilities, 'accent-amber')}
      ${listBlock('ARCHITECTURE &amp; DEEP-DIVE', p.architecture, 'accent-emerald')}
      ${listBlock('EVIDENCE', p.evidence, 'accent-amber')}
    `;

    archModal.classList.remove('hidden');
    archModal.classList.add('flex');
    document.body.style.overflow = 'hidden';
    closeArchBtn.focus();
  }

  function closeArchModal() {
    if (archModal.classList.contains('hidden')) return;
    archModal.classList.add('hidden');
    archModal.classList.remove('flex');
    document.body.style.overflow = '';
    if (lastTrigger && typeof lastTrigger.focus === 'function') lastTrigger.focus();
    if (window.location.hash.startsWith('#project=')) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function bindCardHandlers() {
    grid.querySelectorAll('.inspect-btn').forEach((btn) => {
      btn.addEventListener('click', () => openProject(btn.getAttribute('data-project')));
    });
  }

  toggleMoreBtn.addEventListener('click', () => {
    showAllProjects = !showAllProjects;
    renderProjects();
  });

  bdFilterJump.addEventListener('click', () => {
    selectDomain(bdFilterJump.getAttribute('data-jump-domain') || 'all');
    document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
  });

  closeArchBtn.addEventListener('click', closeArchModal);
  archModal.addEventListener('click', (e) => { if (e.target === archModal) closeArchModal(); });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeArchModal();
    if (e.key === 'Tab' && !archModal.classList.contains('hidden')) {
      const focusables = archModal.querySelectorAll('button, a[href]');
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---- Initial render ---- */
  grid.innerHTML = PROJECTS.map(cardHtml).join('');
  renderTabs();
  bindTabHandlers();
  bindCardHandlers();
  renderProjects();

  /* ---- Deep links: #project=<id> ---- */
  function openFromHash() {
    const match = window.location.hash.match(/^#project=([\w-]+)$/);
    if (match) openProject(match[1]);
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();

  /* --------------------------------------------------------------------------
     6. INTERACTIVE ENGINEERING SIMULATIONS (browser-only, no hardware)
  -------------------------------------------------------------------------- */
  const tbTabs = Array.from(document.querySelectorAll('.tb-tab'));
  const tbPanels = Array.from(document.querySelectorAll('.tb-panel'));

  tbTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tb');
      tbTabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.style.borderBottomColor = active ? 'var(--accent-primary)' : 'transparent';
        t.style.backgroundColor = active ? 'var(--bg-elevated)' : 'transparent';
        t.classList.toggle('text-secondary-custom', !active);
        const span = t.querySelector('span');
        if (span) span.classList.toggle('accent-emerald', active);
      });
      tbPanels.forEach((p) => {
        p.classList.toggle('hidden', p.id !== `tb-panel-${target}`);
      });
    });
  });

  // Simulation A: Secure OTA & Rollback Fault Simulator
  const uartConsole = document.getElementById('uart-console');
  const otaBar = document.getElementById('ota-bar');
  const otaPctText = document.getElementById('ota-pct-text');
  const otaShaComputed = document.getElementById('ota-sha-computed');
  const partOta0 = document.getElementById('part-ota0');
  const partOta0Ver = document.getElementById('part-ota0-ver');
  const partOta1 = document.getElementById('part-ota1');
  const partOta1Badge = document.getElementById('part-ota1-badge');
  const partOta1Ver = document.getElementById('part-ota1-ver');
  const btnOtaNormal = document.getElementById('btn-ota-normal');
  const btnOtaPower = document.getElementById('btn-ota-power');
  const btnOtaCorrupt = document.getElementById('btn-ota-corrupt');
  let otaBusy = false;

  function logUart(ts, msg, color = '#E2E8F0') {
    const line = document.createElement('div');
    line.style.color = color;
    line.textContent = `[${ts}] ${msg}`;
    uartConsole.appendChild(line);
    uartConsole.scrollTop = uartConsole.scrollHeight;
  }

  document.getElementById('btn-clear-uart').addEventListener('click', () => {
    uartConsole.innerHTML = '';
    logUart('00:00.000', 'uart: Console cleared. Ready for OTA simulation.', '#94A3B8');
  });

  function setOtaControlsDisabled(disabled) {
    btnOtaNormal.disabled = disabled;
    btnOtaPower.disabled = disabled;
    btnOtaCorrupt.disabled = disabled;
  }

  function resetPartitionVisuals() {
    partOta0.className = 'p-3.5 rounded-xl';
    partOta0.style.background = 'var(--accent-primary-soft)';
    partOta0.style.boxShadow = 'inset 0 -2px 0 var(--accent-primary)';
    partOta0Ver.textContent = 'v3.4.2-verified';
    partOta1.className = 'p-3.5';
    partOta1Badge.className = 'text-[11px] text-secondary-custom';
    partOta1Badge.textContent = 'STANDBY SLOT';
    partOta1Ver.textContent = 'receiving...';
  }

  btnOtaNormal.addEventListener('click', () => {
    if (otaBusy) return;
    otaBusy = true;
    setOtaControlsDisabled(true);
    resetPartitionVisuals();
    otaBar.style.backgroundColor = 'var(--accent-primary)';
    otaBar.style.width = '10%';
    otaPctText.textContent = '10% // TLS HANDSHAKE';
    otaPctText.className = 'font-bold accent-emerald';
    otaShaComputed.textContent = 'calculating stream digest...';
    otaShaComputed.className = 'text-secondary-custom truncate';

    logUart('00:02.110', 'ota_mgr: Staged rollout triggered (Target group: Site-Cluster-NG04)', '#10B981');
    setTimeout(() => {
      otaBar.style.width = '55%';
      otaPctText.textContent = '55% // WRITING OTA_1';
      partOta1Ver.textContent = 'v3.5.0 (55%)';
      logUart('00:03.420', 'flash: Streaming signed Zephyr image to partition OTA_1 (680/1240 KB)...', '#94A3B8');
    }, 550);

    setTimeout(() => {
      otaBar.style.width = '90%';
      otaPctText.textContent = '90% // SHA-256 VERIFY';
      otaShaComputed.textContent = 'e3b0c44298fc1c149afbf4c8996fb924 [MATCH]';
      otaShaComputed.className = 'accent-emerald truncate';
      logUart('00:04.780', 'crypto: On-device SHA-256 digest verified against release manifest!', '#10B981');
    }, 1150);

    setTimeout(() => {
      otaBar.style.width = '100%';
      otaPctText.textContent = '100% // SWAP CONFIRMED';
      partOta0.className = 'p-3.5';
      partOta0.style.background = '';
      partOta0.style.boxShadow = '';
      partOta1.className = 'p-3.5';
      partOta1Badge.className = 'text-[11px] accent-emerald font-semibold';
      partOta1Badge.textContent = 'ACTIVE BOOT';
      partOta1Ver.textContent = 'v3.5.0-verified';
      logUart('00:05.600', 'mcuboot: Rebooted into OTA_1 (v3.5.0). Health self-test passed -> image confirmed.', '#10B981');
      otaBusy = false;
      setOtaControlsDisabled(false);
    }, 1750);
  });

  btnOtaPower.addEventListener('click', () => {
    if (otaBusy) return;
    otaBusy = true;
    setOtaControlsDisabled(true);
    resetPartitionVisuals();
    otaBar.style.backgroundColor = 'var(--accent-amber)';
    otaBar.style.width = '42%';
    otaPctText.textContent = '42% // STREAMING';
    otaPctText.className = 'font-bold accent-amber';
    logUart('00:06.100', 'ota_mgr: Downloading v3.5.0 binary to OTA_1...', '#94A3B8');

    setTimeout(() => {
      otaBar.style.width = '48%';
      otaPctText.textContent = '48% // BROWNOUT RESET';
      otaShaComputed.textContent = 'INCOMPLETE IMAGE (TRUNCATED @ 595 KB)';
      otaShaComputed.className = 'accent-amber truncate';
      partOta1.className = 'p-3.5';
      partOta1Badge.className = 'text-[11px] accent-amber font-semibold';
      partOta1Badge.textContent = 'INCOMPLETE';
      partOta1Ver.textContent = 'partial write';
      logUart('00:06.840', 'pwr_mon: Brownout detected! Input rail dropped mid-flash at 48%.', '#F59E0B');
    }, 650);

    setTimeout(() => {
      logUart('00:07.520', 'mcuboot: Power restored. OTA_1 magic/trailer invalid -> aborting swap.', '#F59E0B');
      logUart('00:07.890', 'rollback: Bootloader reverted cleanly to verified OTA_0 (v3.4.2). Zero downtime.', '#10B981');
      otaBusy = false;
      setOtaControlsDisabled(false);
    }, 1450);
  });

  btnOtaCorrupt.addEventListener('click', () => {
    if (otaBusy) return;
    otaBusy = true;
    setOtaControlsDisabled(true);
    resetPartitionVisuals();
    otaBar.style.backgroundColor = 'var(--accent-danger)';
    otaBar.style.width = '100%';
    otaPctText.textContent = '100% // HASH MISMATCH';
    otaPctText.style.color = 'var(--accent-danger)';
    otaShaComputed.textContent = '9f86d081884c7d659a2feaa0c55ad015 [MISMATCH]';
    otaShaComputed.style.color = 'var(--accent-danger)';
    partOta1.className = 'p-3.5';
    partOta1Badge.className = 'text-[11px] accent-amber font-semibold';
    partOta1Badge.textContent = 'REJECTED';
    partOta1Ver.textContent = 'corrupt digest';

    logUart('00:08.200', 'ota_mgr: Received 1240 KB payload into OTA_1. Running SHA-256 check...', '#94A3B8');
    setTimeout(() => {
      logUart('00:08.750', 'crypto: ERROR! Computed SHA-256 != signed manifest digest (bit-flip detected).', '#EF4444');
      logUart('00:09.120', 'rollback: OTA_1 invalidated. Active partition locked to OTA_0 (v3.4.2-verified).', '#10B981');
      otaPctText.style.color = '';
      otaShaComputed.style.color = '';
      otaBusy = false;
      setOtaControlsDisabled(false);
    }, 750);
  });

  // Simulation B: Dual-Channel Solar dMRV & Edge Telemetry
  const sliderVa = document.getElementById('slider-va');
  const sliderIa = document.getElementById('slider-ia');
  const sliderVb = document.getElementById('slider-vb');
  const sliderIb = document.getElementById('slider-ib');
  const valVa = document.getElementById('val-va');
  const valIa = document.getElementById('val-ia');
  const valVb = document.getElementById('val-vb');
  const valIb = document.getElementById('val-ib');
  const strAKw = document.getElementById('str-a-kw');
  const strBKw = document.getElementById('str-b-kw');
  const dmrvTotalKw = document.getElementById('dmrv-total-kw');
  const dmrvNvsKwh = document.getElementById('dmrv-nvs-kwh');
  const dmrvDelta = document.getElementById('dmrv-delta');
  const dmrvFlag = document.getElementById('dmrv-flag');
  const dmrvLog = document.getElementById('dmrv-log');

  let nvsBaselineKwh = 142860.5;
  let currentDelta = 1.84;

  function appendDmrvLog(msg, color = '#E2E8F0') {
    const div = document.createElement('div');
    div.style.color = color;
    div.textContent = msg;
    dmrvLog.appendChild(div);
    dmrvLog.scrollTop = dmrvLog.scrollHeight;
  }

  function updateDmrvTelemetry() {
    const va = Number(sliderVa.value);
    const ia = Number(sliderIa.value);
    const vb = Number(sliderVb.value);
    const ib = Number(sliderIb.value);

    valVa.textContent = `${va} V`;
    valIa.textContent = `${ia} A`;
    valVb.textContent = `${vb} V`;
    valIb.textContent = `${ib} A`;

    const kwA = (va * ia) / 1000;
    const kwB = (vb * ib) / 1000;
    const totalKw = kwA + kwB;

    strAKw.textContent = `${kwA.toFixed(2)} kW`;
    strBKw.textContent = `${kwB.toFixed(2)} kW`;
    dmrvTotalKw.textContent = `${totalKw.toFixed(2)} kW`;

    currentDelta = +(totalKw * 0.0046).toFixed(2);
    dmrvDelta.textContent = `+${currentDelta.toFixed(2)} kWh`;
  }

  [sliderVa, sliderIa, sliderVb, sliderIb].forEach((s) => {
    s.addEventListener('input', updateDmrvTelemetry);
  });

  document.getElementById('btn-sim-drift').addEventListener('click', () => {
    dmrvDelta.textContent = '-142,860.5 kWh (RESET)';
    dmrvDelta.className = 'text-lg font-bold accent-amber mt-1';
    dmrvFlag.textContent = 'ANOMALY // ROLLOVER';
    dmrvFlag.className = 'text-lg font-bold accent-amber mt-1';
    appendDmrvLog('[WARN] DJSF1352 Slave 01 energy register dropped to 0.00 kWh (meter replacement/reset detected)!', '#F59E0B');
    appendDmrvLog(`[NVS] Preserved cumulative baseline (${nvsBaselineKwh.toLocaleString('en-US', { minimumFractionDigits: 1 })} kWh). Offset applied; zero carbon credit loss.`, '#10B981');
  });

  document.getElementById('btn-commit-nvs').addEventListener('click', () => {
    nvsBaselineKwh = +(nvsBaselineKwh + currentDelta).toFixed(1);
    dmrvNvsKwh.textContent = `${nvsBaselineKwh.toLocaleString('en-US', { minimumFractionDigits: 1 })} kWh`;
    dmrvDelta.textContent = '+0.00 kWh';
    dmrvDelta.className = 'text-lg font-bold mt-1';
    dmrvFlag.textContent = 'NOMINAL // SYNCED';
    dmrvFlag.className = 'text-lg font-bold accent-emerald mt-1';
    appendDmrvLog(`[NVS] Committed snapshot: ${nvsBaselineKwh.toLocaleString('en-US', { minimumFractionDigits: 1 })} kWh | CRC32 verified | dMRV packet queued.`, '#10B981');
  });

  /* --------------------------------------------------------------------------
     7. EXPERIENCE & EDUCATION TIMELINE TABS
  -------------------------------------------------------------------------- */
  const tlTabs = Array.from(document.querySelectorAll('.tl-tab'));
  const tlPanels = Array.from(document.querySelectorAll('.tl-panel'));

  tlTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.getAttribute('data-tl');
      tlTabs.forEach((t) => {
        const active = t === tab;
        t.setAttribute('aria-selected', active ? 'true' : 'false');
        t.classList.toggle('btn-primary', active);
        t.classList.toggle('font-semibold', active);
        t.classList.toggle('surface-card', !active);
        t.classList.toggle('text-secondary-custom', !active);
      });
      tlPanels.forEach((p) => {
        p.classList.toggle('hidden', p.id !== `tl-panel-${target}`);
      });
    });
  });

  /* --------------------------------------------------------------------------
     8. SEARCHABLE SKILLS MATRIX
  -------------------------------------------------------------------------- */
  const skillSearch = document.getElementById('skill-search');
  const skillGroups = Array.from(document.querySelectorAll('.skill-group'));
  const skillsEmpty = document.getElementById('skills-empty');

  skillSearch.addEventListener('input', (e) => {
    const q = e.target.value.toLowerCase().trim();
    let visibleGroups = 0;

    skillGroups.forEach((group) => {
      const tags = Array.from(group.querySelectorAll('.skill-tag'));
      let groupMatches = 0;
      tags.forEach((tag) => {
        const match = !q || tag.textContent.toLowerCase().includes(q);
        tag.classList.toggle('hidden', !match);
        if (match) groupMatches++;
      });
      group.classList.toggle('hidden', groupMatches === 0);
      if (groupMatches > 0) visibleGroups++;
    });

    skillsEmpty.classList.toggle('hidden', visibleGroups > 0);
  });

  /* --------------------------------------------------------------------------
     9. STRUCTURED INQUIRY COMPOSER
  -------------------------------------------------------------------------- */
  const trackBtns = Array.from(document.querySelectorAll('.track-btn'));
  const inqName = document.getElementById('inq-name');
  const inqEmail = document.getElementById('inq-email');
  const inqNotes = document.getElementById('inq-notes');
  const inqPreview = document.getElementById('inq-preview');
  const mailtoLink = document.getElementById('btn-launch-mailto');
  const whatsappScopeLink = document.getElementById('btn-launch-whatsapp-scope');
  let selectedTrack = 'Full-Time Role';

  function selectEngagementTrack(track) {
    selectedTrack = track;
    trackBtns.forEach((b) => {
      const active = b.getAttribute('data-track') === track;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.classList.toggle('btn-primary', active);
      b.classList.toggle('font-bold', active);
      b.classList.toggle('surface-elevated', !active);
      b.classList.toggle('text-secondary-custom', !active);
    });
    updateInquiryComposer();
  }

  function updateInquiryComposer() {
    const sender = inqName.value.trim() || '[Your Name / Organization]';
    const retEmail = inqEmail.value.trim() || '[Your Return Email]';
    const scope = inqNotes.value.trim() || 'Interested in discussing AI automation, embedded systems, or PCB hardware collaboration.';

    const subject = `[${selectedTrack}] Engineering Inquiry · ${sender}`;
    const body = [
      'Hello Smart Ayomide Ayodele,',
      '',
      `Engagement Track : ${selectedTrack}`,
      `From             : ${sender}`,
      `Return Email     : ${retEmail}`,
      '',
      'Technical Scope:',
      scope,
      '',
      'Best regards,',
      sender
    ].join('\n');

    inqPreview.textContent = `To: ayosmart129@gmail.com\nSubject: ${subject}\n\n${body}`;
    mailtoLink.href = `mailto:ayosmart129@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    whatsappScopeLink.href = `https://wa.me/2349036644559?text=${encodeURIComponent(body)}`;
    return `Subject: ${subject}\n\n${body}`;
  }

  trackBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      selectEngagementTrack(btn.getAttribute('data-track'));
    });
  });

  bdInquireJump.addEventListener('click', () => {
    const track = bdInquireJump.getAttribute('data-set-track') || 'Full-Time Role';
    selectEngagementTrack(track);
    document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
  });

  [inqName, inqEmail, inqNotes].forEach((el) => {
    el.addEventListener('input', updateInquiryComposer);
  });

  document.getElementById('btn-copy-inquiry').addEventListener('click', () => {
    const formatted = updateInquiryComposer();
    copyToClipboard(formatted, 'Structured Inquiry');
  });

  updateInquiryComposer();

  /* --------------------------------------------------------------------------
     10. SYSTEMS TOPOLOGY: ONE GEOMETRY, TWO SYSTEMS
  -------------------------------------------------------------------------- */
  const topoCard = document.getElementById('topology-card');
  const topoLabel = document.getElementById('topo-state-label');
  const topoCaption = document.getElementById('topo-caption');
  const topoTabs = Array.from(document.querySelectorAll('.topo-tab'));
  const topoStates = Array.from(document.querySelectorAll('.topo-state'));

  const TOPOLOGY_META = {
    embedded: { label: 'EMBEDDED', accent: 'accent-amber', caption: 'ESP32 · Zephyr · certificate-verified OTA' },
    automation: { label: 'AUTOMATION', accent: 'accent-emerald', caption: 'n8n · MCP · Crawl4AI · Docker' }
  };

  let topoIndex = 0;
  let topoTimer = null;
  const topoReduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  function setTopology(key) {
    const meta = TOPOLOGY_META[key];
    if (!meta) return;
    topoIndex = key === 'embedded' ? 0 : 1;
    topoStates.forEach((g) => g.classList.toggle('is-active', g.getAttribute('data-state') === key));
    topoTabs.forEach((t) => {
      const active = t.getAttribute('data-topo') === key;
      t.setAttribute('aria-selected', active ? 'true' : 'false');
      t.classList.toggle('text-secondary-custom', !active);
    });
    topoLabel.textContent = meta.label;
    topoLabel.className = meta.accent + ' font-semibold';
    topoCaption.textContent = meta.caption;
  }

  function restartTopoCycle() {
    clearInterval(topoTimer);
    if (topoReduced.matches) return;
    topoTimer = setInterval(() => {
      setTopology(topoIndex === 0 ? 'automation' : 'embedded');
    }, 7000);
  }

  topoTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setTopology(tab.getAttribute('data-topo'));
      restartTopoCycle();
    });
  });
  if (topoCard) {
    topoCard.addEventListener('mouseenter', () => clearInterval(topoTimer));
    topoCard.addEventListener('mouseleave', restartTopoCycle);
    topoCard.addEventListener('focusin', () => clearInterval(topoTimer));
    topoCard.addEventListener('focusout', restartTopoCycle);
    restartTopoCycle();
  }

  /* --------------------------------------------------------------------------
     11. DELIVERY PIPELINE LANE FILTER
  -------------------------------------------------------------------------- */
  const pipelineEl = document.getElementById('pipeline');
  const laneBtns = Array.from(document.querySelectorAll('.lane-filter'));

  function setLane(lane) {
    if (!pipelineEl) return;
    pipelineEl.setAttribute('data-lane', lane);
    laneBtns.forEach((b) => {
      const active = b.getAttribute('data-lane-filter') === lane;
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
      b.style.backgroundColor = active ? 'var(--bg-surface)' : 'transparent';
      b.style.border = '1px solid ' + (active ? 'var(--border-subtle)' : 'transparent');
      b.classList.toggle('text-secondary-custom', !active);
    });
  }

  laneBtns.forEach((b) => {
    b.addEventListener('click', () => setLane(b.getAttribute('data-lane-filter')));
  });

  /* --------------------------------------------------------------------------
     12. PRINT DOCUMENTS: RESUME, CV, PORTFOLIO OVERVIEW
  -------------------------------------------------------------------------- */
  const docRoot = document.getElementById('doc-root');
  const printBtn = document.getElementById('btn-print-brief');
  const printMenu = document.getElementById('print-menu');
  const printMenuWrap = document.getElementById('print-menu-wrap');

  const PROFILE = {
    summaryShort:
      'AI automation specialist building the systems small businesses run on: n8n workflows, AI agents and MCP integrations that qualify leads, answer customers and move data between the tools a team already pays for. Embedded engineer by background, so I understand the systems I automate down to the sensor.',
    summaryLong:
      'AI automation specialist with an engineering foundation. I design and operate the automation layer a small business runs on: n8n workflow orchestration, AI agents, Model Context Protocol tool servers, and scraping pipelines that keep CRM and operational data current. Before automation, I worked the hardware side: high-voltage DC sensing, RTOS firmware, PCB design and clinical device engineering. That background is the difference between an automation that works in a demo and one that survives a field condition, a dropped network and a bad input.',
    competencies: [
      'n8n workflow orchestration',
      'AI agents and MCP tool servers',
      'Python and data pipelines',
      'Zephyr / FreeRTOS firmware',
      'ESP32 hardware bring-up',
      'KiCad schematic and PCB',
      'Modbus / RS485 telemetry',
      'Clinical device engineering'
    ],
    experience: [
      {
        title: 'Lead Electrical & Embedded Systems Engineer',
        org: 'Vectar Energy · Innov8 Hub, Abuja',
        date: 'Nov 2025 – Present',
        resumeBullets: 2,
        bullets: [
          'Sole technical representative in the nine-month All On Innovation Ecosystem Development Programme (AO-IEDP).',
          'Lead ESP32-S3 hardware V2/V3 architecture for 1000 V / 500 A DC sensing across 59 solar sites.',
          'Migrated firmware to Zephyr RTOS and built certificate-verified OTA updates with encrypted BLE provisioning.',
          'Own dMRV telemetry: dual-channel RS485/Modbus energy accounting with local baseline snapshots and rollover detection.'
        ]
      },
      {
        title: 'Founder & Electronics Engineer',
        org: 'Smart Fix · Ilorin, Nigeria',
        date: '2024 – Present',
        resumeBullets: 1,
        bullets: [
          'Component-level diagnostics, fault tracing and repair for consumer and institutional electronics.',
          'Custom embedded prototyping, from circuit design through firmware and hand-over.'
        ]
      },
      {
        title: 'Clinical Engineering Intern',
        org: 'Ekiti State University Teaching Hospital · Ado-Ekiti',
        date: 'Apr 2024 – Sep 2024',
        resumeBullets: 1,
        bullets: [
          'Installation, calibration and preventive maintenance on patient monitors, infusion pumps and diagnostic systems.',
          'Ran electrical and functional safety checks across critical hospital units.'
        ]
      },
      {
        title: 'Biomedical Engineering Intern',
        org: 'Federal Teaching Hospital · Ido-Ekiti',
        date: 'Jul 2023 – Oct 2023',
        resumeBullets: 1,
        bullets: [
          'Calibration, servicing and readiness documentation for patient-care devices.',
          'Supported clinical uptime and safety compliance across hospital units.'
        ]
      }
    ],
    education: {
      degree: 'B.Eng. Biomedical Engineering',
      school: 'University of Ilorin',
      detail: 'Second Class Honours, Upper Division · CGPA 4.44 / 5.00',
      date: 'Awarded August 2025',
      coursework:
        'Relevant coursework: Biomedical Instrumentation, Medical Device Design, Systems Bioengineering, Electronic Circuits, Engineering Economics.'
    },
    projects: [
      {
        title: 'EcoMini AutoCloser',
        oneLiner: 'Conversational commerce engine carrying a Telegram enquiry through Paystack checkout, orchestrated in n8n.'
      },
      {
        title: 'Crawl4AI Lead Intelligence',
        oneLiner: 'Self-hosted scraping, verification and deduplication pipeline syncing structured contacts into Twenty CRM.'
      },
      {
        title: 'Autonomous AI & Workflow Infrastructure',
        oneLiner: 'n8n, MCP tool servers, Crawl4AI and PostgreSQL running as a self-hosted Docker stack.'
      },
      {
        title: 'ecoWise Industrial Solar dMRV Platform',
        oneLiner: 'Dual-channel DC energy accounting and field telemetry across 59 solar sites for Vectar Energy.'
      }
    ],
    certifications: [
      'Anthropic: AI Fluency for Educators; Introduction to Agent Skills; Claude Code in Action',
      'EF SET English Certificate, 73/100 (CEFR C2 Proficient), Apr 2026',
      'Cisco: Introduction to IoT, Nov 2024',
      'Engineering Mentor, NSBE University of Ilorin Chapter (Certificate of Service), Oct 2025',
      'Unistream & Innov8Hub: AI for Entrepreneurs Bootcamp',
      'McGeorge Consulting: Integrated Marketing, Media & Strategy Bootcamp, Oct 2025',
      'YALI Network Certifications, Jan 2024',
      'Jobberman Soft Skills Certification, Oct 2023'
    ],
    skills: [
      { label: 'Automation', items: 'n8n, MCP, Crawl4AI, Docker, GitHub Actions CI/CD, Twenty CRM, Paystack, Telegram and WhatsApp integrations' },
      { label: 'Embedded', items: 'C / C++, ESP32-S3 / C3, Zephyr RTOS, FreeRTOS, ESP-IDF, MCUboot OTA, NVS, STM32, Raspberry Pi' },
      { label: 'Hardware', items: 'KiCad schematic and PCB, 1000 V / 500 A DC sensing, power muxing, isolated DC-DC, JLCPCB Gerber and BOM, ECG / SpO2 analog front-end' },
      { label: 'Protocols', items: 'Modbus RTU / RS485, MQTT, HTTPS / TLS, encrypted BLE provisioning, UART / SPI / I2C, GSM SMS and voice' },
      { label: 'Data & AI', items: 'Python, Pandas / NumPy / SciPy, TinyML / TFLite Micro, INT8 quantisation, signal processing' },
      { label: 'Clinical', items: 'Medical device calibration, preventive maintenance, electrical safety testing, patient monitoring systems' }
    ]
  };

  function docHeader() {
    return `<header class="doc-head">
      <h1>${CONTACT.name}</h1>
      <p class="doc-role">AI Automation Specialist · Electrical &amp; Embedded Systems Engineer</p>
      <p class="doc-meta">${CONTACT.email} · ${CONTACT.phoneDisplay} · ${CONTACT.location}<br>${CONTACT.linkedin} · ${CONTACT.github}</p>
    </header>`;
  }

  function docSection(title, inner) {
    return `<section><h2>${title}</h2>${inner}</section>`;
  }

  function docEntry(job, bulletLimit) {
    const bullets = job.bullets.slice(0, bulletLimit).map((b) => `<li>${b}</li>`).join('');
    return `<div class="doc-entry">
      <div class="doc-row"><h3>${job.title} · ${job.org}</h3><span class="doc-date">${job.date}</span></div>
      <ul>${bullets}</ul>
    </div>`;
  }

  function docEducation(includeCoursework) {
    const ed = PROFILE.education;
    return `<div class="doc-entry">
      <div class="doc-row"><h3>${ed.degree} · ${ed.school}</h3><span class="doc-date">${ed.date}</span></div>
      <div class="doc-sub">${ed.detail}</div>
      ${includeCoursework ? `<div class="doc-sub">${ed.coursework}</div>` : ''}
    </div>`;
  }

  function renderResume() {
    return `<article class="doc">
      ${docHeader()}
      ${docSection('Summary', `<p>${PROFILE.summaryShort}</p>`)}
      ${docSection('Core Competencies', `<div class="doc-skills">${PROFILE.competencies.map((c) => `<div>${c}</div>`).join('')}</div>`)}
      ${docSection('Experience', PROFILE.experience.map((j) => docEntry(j, j.resumeBullets || 1)).join(''))}
      ${docSection('Education', docEducation(false))}
      ${docSection('Selected Projects', PROFILE.projects.slice(0, 3).map((p) => `<p class="doc-proj"><strong>${p.title}.</strong> ${p.oneLiner}</p>`).join(''))}
      ${docSection('Certifications', `<div class="doc-skills">${PROFILE.certifications.slice(0, 4).map((c) => `<div>${c}</div>`).join('')}</div>`)}
    </article>`;
  }

  function renderCv() {
    return `<article class="doc">
      ${docHeader()}
      ${docSection('Summary', `<p>${PROFILE.summaryLong}</p>`)}
      ${docSection('Experience', PROFILE.experience.map((j) => docEntry(j, 4)).join(''))}
      ${docSection('Selected Projects', PROFILE.projects.map((p) => `<p class="doc-proj"><strong>${p.title}.</strong> ${p.oneLiner}</p>`).join(''))}
      ${docSection('Education', docEducation(true))}
      ${docSection('Certifications', `<ul>${PROFILE.certifications.map((c) => `<li>${c}</li>`).join('')}</ul>`)}
      ${docSection('Technical Skills', `<div class="doc-skills">${PROFILE.skills.map((s) => `<div><strong>${s.label}:</strong> ${s.items}</div>`).join('')}</div>`)}
    </article>`;
  }

  function renderOverview() {
    return `<article class="doc">
      ${docHeader()}
      ${docSection('Profile', `<p>${PROFILE.summaryShort}</p>`)}
      ${docSection('Experience', PROFILE.experience.map((j) => docEntry(j, 2)).join(''))}
      ${docSection('Selected Projects', PROFILE.projects.map((p) => `<p class="doc-proj"><strong>${p.title}.</strong> ${p.oneLiner}</p>`).join(''))}
      ${docSection('Contact', `<p>${CONTACT.email} · ${CONTACT.phoneDisplay} · ${CONTACT.location} · ${CONTACT.linkedin} · ${CONTACT.github}</p>`)}
    </article>`;
  }

  function openPrintMenu() {
    printMenu.classList.remove('hidden');
    printBtn.setAttribute('aria-expanded', 'true');
    const first = printMenu.querySelector('[role="menuitem"]');
    if (first) first.focus();
  }

  function closePrintMenu(restoreFocus) {
    if (!printMenu || printMenu.classList.contains('hidden')) return;
    printMenu.classList.add('hidden');
    printBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) printBtn.focus();
  }

  function printDocument(kind) {
    closePrintMenu();
    const renderers = { resume: renderResume, cv: renderCv, overview: renderOverview };
    const render = renderers[kind] || renderResume;
    docRoot.innerHTML = render();
    document.body.setAttribute('data-print-mode', 'doc');
    const fire = () => setTimeout(() => window.print(), 40);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(fire).catch(fire);
    } else {
      fire();
    }
  }

  if (printBtn && printMenu) {
    printBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (printMenu.classList.contains('hidden')) openPrintMenu();
      else closePrintMenu();
    });
    printMenu.querySelectorAll('[data-print]').forEach((item) => {
      item.addEventListener('click', () => printDocument(item.getAttribute('data-print')));
    });
    document.addEventListener('click', (e) => {
      if (printMenuWrap && !printMenuWrap.contains(e.target)) closePrintMenu();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && printMenu && !printMenu.classList.contains('hidden')) {
        e.preventDefault();
        closePrintMenu(true);
      }
    });
    window.addEventListener('afterprint', () => {
      document.body.removeAttribute('data-print-mode');
    });
  }
})();
