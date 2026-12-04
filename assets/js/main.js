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

  document.getElementById('nav-copy-email').addEventListener('click', () => copyToClipboard('ayosmart129@gmail.com', 'Email'));
  document.getElementById('hero-copy-email').addEventListener('click', () => copyToClipboard('ayosmart129@gmail.com', 'Email'));
  document.getElementById('contact-copy-email').addEventListener('click', () => copyToClipboard('ayosmart129@gmail.com', 'Email'));
  document.getElementById('contact-copy-phone').addEventListener('click', () => copyToClipboard('+234 903 664 4559', 'Phone'));
  document.getElementById('btn-print-brief').addEventListener('click', () => window.print());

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
      .map((t) => `<span class="px-2 py-1 rounded surface-elevated">${escapeHtml(t)}</span>`)
      .join('');

    return `
      <article data-project-id="${escapeHtml(p.id)}" data-category="${escapeHtml(p.category)}" data-featured="${p.featured ? 'true' : 'false'}"
        class="project-card surface-card rounded-2xl p-6 flex flex-col justify-between">
        <div>
          <div class="flex flex-wrap items-center justify-between gap-1.5 mb-3 font-mono text-[10px]">
            <span class="px-2.5 py-1 rounded-md surface-elevated ${typeChipClass(p.projectType)} font-semibold">${escapeHtml(CATEGORIES[p.category] || p.category)}</span>
            <span class="px-2.5 py-1 rounded-md surface-elevated border border-subtle ${typeChipClass(p.projectType)} font-bold">${escapeHtml(TYPE_LABELS[p.projectType] || p.projectType)}</span>
          </div>
          <h3 class="font-display font-bold text-xl leading-snug">
            ${escapeHtml(p.title)}${p.subtitle ? ` <span class="text-sm font-normal text-secondary-custom">(${escapeHtml(p.subtitle)})</span>` : ''}
          </h3>
          <p class="text-sm text-secondary-custom mt-3 leading-relaxed">${escapeHtml(p.shortDescription)}</p>
        </div>
        <div class="pt-5 mt-6 border-t border-subtle space-y-4">
          <div class="flex flex-wrap gap-1.5 font-mono text-[10px] text-secondary-custom">${tech}</div>
          <button type="button" data-project="${escapeHtml(p.id)}" class="inspect-btn w-full py-2.5 px-4 rounded-xl surface-elevated font-mono text-xs font-semibold accent-emerald hover-tint flex items-center justify-between no-print">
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
      <div class="p-4 rounded-xl surface-elevated">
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
      <div class="p-4 rounded-xl surface-elevated">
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
    partOta0.className = 'p-3.5 rounded-xl bg-emerald-soft border';
    partOta0Ver.textContent = 'v3.4.2-verified';
    partOta1.className = 'p-3.5 rounded-xl surface-elevated';
    partOta1Badge.className = 'text-[10px] text-secondary-custom';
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
      partOta0.className = 'p-3.5 rounded-xl surface-elevated';
      partOta1.className = 'p-3.5 rounded-xl bg-emerald-soft border';
      partOta1Badge.className = 'text-[10px] accent-emerald font-semibold';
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
      partOta1.className = 'p-3.5 rounded-xl bg-amber-soft border';
      partOta1Badge.className = 'text-[10px] accent-amber font-semibold';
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
    partOta1.className = 'p-3.5 rounded-xl bg-amber-soft border';
    partOta1Badge.className = 'text-[10px] accent-amber font-semibold';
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
})();
