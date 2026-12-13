/* =============================================================================
   PORTFOLIO PROJECT DATA
   -----------------------------------------------------------------------------
   This is the single source of truth for every project on the site.
   Add, edit, hide or remove a project here only. Nothing else needs to change:
   the grid, filter tabs, counts, featured selection and detail modals are all
   generated from this array.

   FIELDS
   ------
   id              string   unique slug, used for deep links (#project=<id>)
   title           string   project headline
   subtitle        string   small qualifier shown next to the title
   category        string   one of: automation | embedded | biomedical | hardware
   projectType     string   one of: professional | self-initiated | academic |
                            prototype | engineering
   status          string   short deployment / maturity label, e.g. "Demonstration"
   shortDescription string  one or two sentences for the card
   fullDescription string   longer framing shown in the modal overview
   technologies    string[] chips shown on the card
   responsibilities string[] what you personally owned
   architecture    string[] technical deep-dive bullets
   evidence        string[] links or notes proving the work (see evidenceUrl)
   githubUrl       string   optional, "" if none
   demoUrl         string   optional, "" if none
   featured        boolean  true = shown in the compact default view
   visible         boolean  false = kept in the file but hidden everywhere

   Keep claims factual. Do not add metrics you cannot show.
   ========================================================================== */

window.PORTFOLIO_PROJECTS = [
  /* ----------------------------- AI AUTOMATION ---------------------------- */
  {
    id: 'ecomini',
    title: 'SmartFlow: Multi-Tenant AI Sales, Booking & B2B Engine',
    subtitle: 'First Client: Vectar EcoMini · Sales, Booking & B2B Models',
    category: 'automation',
    projectType: 'professional',
    status: 'Production system',
    shortDescription:
      'Six-workflow multi-tenant automation engine running e-commerce sales, appointment bookings, and B2B quotes from one self-hosted VPS, first deployed for Vectar EcoMini with 1-run onboarding, Safe-Sync catalog firewall, and Paystack verification.',
    fullDescription:
      'Businesses lose warm buyers to slow replies and manual transfer checks, while naive single-client chatbots expose API keys and run up runaway LLM and WhatsApp template bills. SmartFlow is a six-workflow multi-tenant engine (SF-00 through SF-05 plus SF-99 error monitoring) that runs e-commerce sales, appointment bookings, and B2B quote retainers on one shared self-hosted core. First client Vectar EcoMini runs live alongside multi-brand tenants onboarded in a single run via SF-05_Tenant_Provisioning.',
    technologies: ['n8n (6 Modular Workflows)', 'Node.js (AES-256-GCM Proxy)', 'Docker', 'Gemini Flash-Lite', 'Paystack API', 'WhatsApp Cloud / WasenderAPI', 'Telegram Bot API', 'Google Sheets & Drive', 'Cloudflare R2'],
    responsibilities: [
      'Architected SmartFlow across 6 coordinated n8n workflows covering catalog sync, fast-path ingress, dynamic AI sales/booking/B2B routing, Paystack verification, staggered follow-ups, and 1-run onboarding',
      'Built the AES-256-GCM Node.js Secrets Proxy so client Paystack, Gemini, and WhatsApp keys stay isolated in an encrypted vault outside workflow databases and Google Sheets',
      'Built SF-00_Safe_Sync_Firewall to validate Google Sheets catalog and FAQ updates every 5 minutes, block bad prices or accidental wipeouts, prune stale rows, and email a sync fix guide on error',
      'Engineered SF-03_Checkout_And_Payment_Verifier with Paystack HMAC-SHA512 signature checks, strict order idempotency, auto-cancelled follow-up cadences, and branded multi-channel receipts',
      'Deployed Vectar EcoMini as the first live client on SmartFlow and verified multi-brand onboarding via SF-05_Tenant_Provisioning'
    ],
    architecture: [
      'Zero-Secret Vault Isolation: private Node.js Secrets Proxy with AES-256-GCM encryption signs all Paystack, Gemini, and WhatsApp API calls so client keys never touch n8n execution logs or spreadsheets',
      'Safe-Sync Catalog Firewall + <10ms Fast-Path (SF-00 & SF-01): validates client Sheets into local Data Tables every 5 minutes; deterministic ingress resolves opt-outs, emergencies, greetings, FAQs, and prices in under 10ms at $0 LLM cost across Telegram, WhatsApp, WasenderAPI, and web webhooks',
      'Three Sales Models on One Engine (SF-02): switches prompt logic, PII clinical scrubbing, checkout triggers, and R2 proof-photo dispatch dynamically between E-Commerce sales, appointment bookings, and B2B retainers',
      'Verified Checkout & Receipt Loop (SF-03): generates Paystack checkout links, enforces HMAC-SHA512 webhook verification and strict customer/operator notification locks, closes the lead cadence immediately, and sends branded HTML emails plus in-chat receipts',
      'WhatsApp 24-Hour Cost Guard & 1-Run Provisioning (SF-04 & SF-05): batch-1 off-hour (:17/:47) follow-ups pick free WhatsApp service windows vs NGN threshold checks vs $0 email fallback (max 3 touches); new clients get vault keys, Drive folder, cloned CMS sheet, and live routing in one webhook call'
    ],
    evidence: ['Live in production across 6 active SmartFlow workflows with Vectar EcoMini as first client; architecture walkthrough and screenshots available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: true,
    visible: true
  },
  {
    id: 'bankreceipt',
    title: 'Zero-Spoof Bank Alert Auto-Receipt Engine',
    subtitle: 'Crypto Verification, Branded PNG Receipts & Ledger Sync',
    category: 'automation',
    projectType: 'professional',
    status: 'Production system',
    shortDescription:
      'Turns raw Nigerian bank alert emails into verified, branded PNG receipts on Telegram in under 5 seconds at $0 LLM cost, while blocking spoofed transfer alerts, filtering debits and newsletters, and locking out duplicates.',
    fullDescription:
      'Merchants taking bank transfers bleed time and money from two sides: dispatch stalls while staff open banking apps to confirm alerts by hand, and scammers slip forged HTML alerts from lookalike domains past busy teams. Built across three live n8n workflows, this engine validates Cloudflare Email Ingress headers against a constant-time webhook secret and topmost DKIM/DMARC records across an official 14-bank Nigerian allowlist, parses credits deterministically at $0 LLM cost, enforces two-tier idempotency, renders branded 800x1040 PNG receipts via Crawl4AI, reconciles missed Google Sheets rows every 15 minutes, and fires a 21:00 WAT daily ledger digest.',
    technologies: ['n8n', 'Cloudflare Email Routing', 'DKIM / DMARC', 'Crawl4AI', 'Telegram Bot API', 'Google Sheets', 'n8n Data Tables'],
    responsibilities: [
      'Built the cryptographic security gate checking constant-time webhook secrets, raw MIME parts, and topmost Authentication-Results DKIM/DMARC against a 14-bank allowlist',
      'Engineered deterministic Nigerian bank adapters and two-tier idempotency (Tier-1 bank::NIP_SESSION_ID, Tier-2 minute-bucket hash) at $0 LLM cost',
      'Built sub-5s HTML-to-PNG branded receipt rendering in headless Chromium (Crawl4AI) with automatic text-receipt fallback on render degradation',
      'Built the 15-minute self-healing Google Sheets backfill worker, 21:00 WAT daily reconciliation digest, and a 7-scenario chaos test harness'
    ],
    architecture: [
      'Zero-Trust Email Ingress: constant-time X-Webhook-Secret gate + topmost Cloudflare Authentication-Results parsing (dkim=pass, dmarc=pass, header.d in 14-bank allowlist covering GTBank, OPay, Zenith, Kuda, Access, Moniepoint, UBA, FirstBank, Fidelity, Wema/ALAT, Stanbic IBTC, Sterling, FCMB, PalmPay)',
      'Fake Alert & Noise Isolation: spoofed lookalike domains (e.g. gtbank-verify.com) trigger instant owner Telegram red alerts; debits, reversals, bank charges, and newsletters drop silently without cluttering staff chats; unparsed bank layout changes route to a Template Drift dead-letter alert',
      'Two-Tier Idempotency Lock: deduplicates replayed webhooks via bank::NIP_SESSION_ID or deterministic SHA-style hash over bank, exact amount, minute bucket, and sender when a bank omits a reference',
      'Branded Sub-5s PNG Receipts: renders an 800x1040 dark-theme receipt showing NGN amount, sender, receiving bank, narration, NIP reference, and verification seal via self-hosted Crawl4AI -> Telegram binary dispatch (with automatic text fallback)',
      'Self-Healing Reconciliation + 21:00 WAT Digest: failed Google Sheets writes are flagged in n8n Data Tables and retried every 15 minutes; nightly 21:00 WAT digest totals inflow by bank alongside blocked fake alerts, duplicates dropped, and sync health'
    ],
    evidence: ['Live in n8n (Core Pipeline, 15-min Self-Heal Reconciliation + 21:00 WAT Digest, and 7-Scenario Chaos Test Harness); receipt samples and workflow export available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: true,
    visible: true
  },
  {
    id: 'ois',
    title: 'Opportunity Intelligence: Radar & Pitch Engine',
    subtitle: 'Automated Opportunity Monitoring, Scoring & Proposal System',
    category: 'automation',
    projectType: 'professional',
    status: 'Production system',
    shortDescription:
      'Stops high-value contracts, RFPs, grants, and specialized roles from slipping past missed deadlines. Scans portals daily, ranks best-fit matches before touching AI budget, syncs Google Calendar alerts, and prepares evidence-backed pitch packs for 1-tap approval.',
    fullDescription:
      'Agencies, consulting teams, nonprofits, and B2B sales operators lose profitable tenders, grants, and high-value openings every week because listings sit buried across dozens of portals while deadlines sneak up in spreadsheets. Opportunity Intelligence (running live across 11 coordinated workflows) scans target portals every morning, filters and ranks opportunities by business fit at $0 AI cost before shortlisting edge cases, syncs Google Calendar and Telegram deadline nudges, and drafts custom proposals, application packs, and outreach emails grounded in verified company proof. Built so nothing goes out unapproved and no high-value deadline gets missed.',
    technologies: ['Daily Portal Monitoring', 'Deterministic Fit Scoring', 'Telegram Approval Bot', 'Google Sheets & Docs', 'Google Calendar Alerts', 'Gmail Outreach & Reply Tracking'],
    responsibilities: [
      'Built multi-tier portal discovery with duplicate tracking so old listings never clutter your daily queue',
      'Built deterministic fit filtering upfront so off-target opportunities are skipped automatically before any AI tokens are spent',
      'Engineered an Evidence-Bank drafting flow that builds tailored proposals, CVs, and pitch emails into branded Docs and PDFs for 1-tap approval',
      'Built automatic cleanup, Google Calendar deadline sync, escalating reminders, and real-time inbox reply detection across multiple client accounts'
    ],
    architecture: [
      'Low-Cost Daily Scanning: reads target sources directly first, falls back to headless browser extraction only when portals block simple reads, and pre-filters by exact criteria',
      'Proof-Backed Drafting (No Made-Up Claims): merges verified Evidence Bank items into reusable Google Docs and PDF packages inside a dedicated client folder',
      '1-Tap Human Approval Gate: sends structured Telegram review cards with approve, revise, and draft buttons so zero pitches go out without sign-off',
      'Self-Cleaning Lifecycle & Calendar Shield: reconciles manual spreadsheet edits, archives expired deadlines safely, syncs Calendar alerts, and flags genuine replies',
      'Multi-Client Subscriber Routing: one discovery pass feeds personalized matches, isolated tracking sheets, and tailored briefs per client account'
    ],
    evidence: ['Live in production across 11 coordinated Opportunity Intelligence workflows (discovery, scoring, drafting, lifecycle, reply detection, and multi-tenant delivery); sample briefs available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: true,
    visible: true
  },
  {
    id: 'crmpipeline',
    title: 'Automated B2B Lead Finder & Outreach Queue',
    subtitle: 'Daily Local Prospecting, Verified Contacts & 1-Tap DM Dispatch',
    category: 'automation',
    projectType: 'professional',
    status: 'Production system',
    shortDescription:
      'Stops your team burning hours hunting directories by hand. Discovers local businesses daily across target cities and niches, verifies emails, WhatsApp, Instagram, and LinkedIn links, blocks repeat outreach, and queues personalized emails plus 1-tap DM cards.',
    fullDescription:
      'Service and B2B teams lose full afternoons copy-pasting business listings and accidentally emailing the same prospect twice. This system runs on a daily schedule across rotating high-value niches and cities, inspects business websites automatically for working emails, WhatsApp numbers, Instagram DM handles, and LinkedIn pages, deduplicates against your master sheet so nobody is pitched twice, scores buyer fit, and delivers personalized emails with niche demo GIFs alongside 1-tap Telegram DM cards for fast personal outreach.',
    technologies: ['Daily Local Discovery', 'Website Contact Extractor', 'Gmail Outreach + GIFs', '1-Tap DM Deep-Links', 'Duplicate Pitch Guard', 'CRM & Google Sheets Sync'],
    responsibilities: [
      'Built rotating niche and city discovery tailored to clinics, solar firms, stores, and B2B agencies',
      'Built deterministic contact extraction (filtering invalid/noreply addresses and normalizing WhatsApp and Instagram DM deep-links)',
      'Engineered repeat-pitch protection against existing lead sheets before drafting or sending any outreach',
      'Paired niche-matched demo GIF email dispatch with a Telegram 1-tap copy and direct-link queue for human DM outreach'
    ],
    architecture: [
      'Daily Rotating Search Engine: cycles target business categories and cities while filtering out previously contacted names, domains, phones, and emails',
      'Automatic Website Enrichment: extracts verified business emails, clickable WhatsApp links, Instagram ig.me/m DM links, and LinkedIn profiles',
      'Buyer Fit Scoring & Tailored Hook Drafting: scores buyer fit (1-10) and writes observation-led first lines tied to their local market and cost of delay',
      'Channel-Smart Dispatch: automatically sends matched visual GIF cold emails where valid emails exist and queues 1-tap DM deep-link cards in Telegram for warm social outreach'
    ],
    evidence: ['Live in production feeding daily B2B outreach and CRM sync; sample lead sheets and outreach cards available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: true,
    visible: true
  },
  {
    id: 'automation',
    title: 'Autonomous AI & Workflow Infrastructure',
    subtitle: 'n8n · MCP · Docker',
    category: 'automation',
    projectType: 'professional',
    status: 'Production system',
    shortDescription:
      'The self-hosted foundation underneath the automation work: n8n orchestration, custom Model Context Protocol tool servers, Crawl4AI scrapers and CI/CD release workflows running in Docker.',
    fullDescription:
      'The infrastructure layer that every other automation build sits on. Self-hosted Docker services for n8n, PostgreSQL and Crawl4AI, plus custom MCP servers that expose internal tools and APIs to LLM agents.',
    technologies: ['n8n', 'MCP Servers', 'Crawl4AI', 'Docker', 'Python', 'Cloudflare Tunnel'],
    responsibilities: [
      'Provisioned and hardened the self-hosted Docker stack',
      'Built custom MCP servers exposing internal tools to agents',
      'Maintained workflow versioning, backups and release flow'
    ],
    architecture: [
      'Docker Compose stack: n8n, PostgreSQL, Crawl4AI, reverse proxy',
      'MCP servers wrap internal APIs so agents call them as tools',
      'Scheduled workflows with retry, backoff and error-trigger handlers',
      'Crawl4AI workers isolated from the orchestration layer'
    ],
    evidence: ['Architecture notes available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: true,
    visible: true
  },

  /* --------------------- EMBEDDED & INDUSTRIAL SYSTEMS -------------------- */
  {
    id: 'ecowise',
    title: 'ecoWise Industrial Solar dMRV Platform',
    subtitle: 'Vectar Energy',
    category: 'embedded',
    projectType: 'professional',
    status: 'Professional work',
    shortDescription:
      'Lead electrical and firmware engineering on an ESP32-S3 industrial solar monitoring platform built for digital Monitoring, Reporting and Verification (dMRV) across a multi-site solar fleet.',
    fullDescription:
      'Professional engagement as lead electrical and firmware engineer. The platform meters DC energy at the string level, buffers cumulative totals in non-volatile storage, and reports telemetry to a cloud dMRV backend over cellular. Firmware updates ship through a signed over-the-air pipeline with rollback.',
    technologies: ['ESP32-S3', 'Zephyr RTOS', 'FreeRTOS', 'Modbus RTU', 'SHA-256 OTA', 'KiCad'],
    responsibilities: [
      'Owned schematic review, board bring-up and firmware architecture',
      'Built the RS485/Modbus energy accounting and NVS snapshot layer',
      'Delivered the certificate-verified OTA pipeline with rollback',
      'Led the FreeRTOS to Zephyr RTOS migration'
    ],
    architecture: [
      'Dual-channel RS485/Modbus accounting using DJSF1352 DC meters with NVS-backed baselines and meter-reset drift detection',
      'Signed OTA updates with staged rollout, targeted device selection, on-device SHA-256 verification and automatic rollback',
      'Encrypted BLE provisioning with on-device passkey display',
      'Hardware V2: multi-string DC sensing, priority/backup power muxing, ideal-diode backfeed protection, isolated DC-DC rails, per-string breakers',
      'GitHub Actions release workflow with checksum verification and manual approval gate'
    ],
    evidence: ['Architecture summary available on request; production hardware is client property.'],
    githubUrl: '',
    demoUrl: '',
    featured: true,
    visible: true
  },
  {
    id: 'otapipeline',
    title: 'Certificate-Verified OTA Release Pipeline',
    subtitle: 'Firmware Security',
    category: 'embedded',
    projectType: 'professional',
    status: 'Professional work',
    shortDescription:
      'Zero-brick over-the-air firmware deployment: GitHub Actions build, SHA-256 manifest signing, manual approval gate, and dual-slot MCUboot rollback for remote gateways.',
    fullDescription:
      'A release pipeline built for remote solar gateway fleets where a failed update means a site visit. Builds are compiled in CI, hashed, signed into a manifest and promoted only after manual approval; the device boots a new image only after its hash matches.',
    technologies: ['GitHub Actions', 'MCUboot', 'SHA-256', 'Zephyr', 'BLE Passkey'],
    responsibilities: [
      'Built the CI build and manifest signing workflow',
      'Designed the dual-slot partition layout and rollback policy'
    ],
    architecture: [
      'GitHub Actions compiles Zephyr binaries, generates SHA-256 digests and gates promotion behind manual approval',
      'Dual-slot MCUboot layout (Factory, OTA_0, OTA_1) with automatic rollback on incomplete transfer, brownout or hash mismatch',
      'Encrypted BLE passkey provisioning for on-site commissioning'
    ],
    evidence: ['Workflow files available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: false,
    visible: true
  },

  /* ------------------------ BIOMEDICAL & EDGE AI -------------------------- */
  {
    id: 'fall',
    title: 'Wearable Fall Detection System',
    subtitle: 'TinyML / Edge AI',
    category: 'biomedical',
    projectType: 'engineering',
    status: 'Engineering build',
    shortDescription:
      'ESP32-C3 wearable running a quantized int8 convolutional network on-device for real-time fall detection from 6-axis inertial data.',
    fullDescription:
      'An edge-AI wearable that classifies falls locally rather than streaming raw inertial data to a server. The model is post-training quantized to int8 so inference fits the microcontroller budget.',
    technologies: ['ESP32-C3', 'INT8 CNN', '6-Axis IMU', 'Wi-Fi Telemetry'],
    responsibilities: [
      'Inertial data collection and windowing',
      'Model training, quantization and on-device deployment'
    ],
    architecture: [
      'Continuous 6-axis IMU sampling on the ESP32-C3',
      'Post-training int8 quantization for low-latency inference and battery life',
      'False-positive filtering across walking, sitting and postural transitions',
      'Wi-Fi telemetry to a caregiver dashboard'
    ],
    evidence: ['Accuracy figures are reported from the development dataset and need re-verification before publication.'],
    githubUrl: '',
    demoUrl: '',
    featured: false,
    visible: true
  },
  {
    id: 'biopcb',
    title: 'Multi-Parameter Patient Monitoring PCB',
    subtitle: 'Arrhythmia Edge Node',
    category: 'hardware',
    projectType: 'engineering',
    status: 'Fabricated prototype',
    shortDescription:
      'Custom single-layer patient-side PCB in KiCad integrating ECG, SpO2, body temperature and blood pressure sensors, paired with a Raspberry Pi node for arrhythmia classification.',
    fullDescription:
      'A patient-side sensor board designed for clean biopotential capture, paired with a Raspberry Pi edge node that runs arrhythmia classification on the acquired signal.',
    technologies: ['KiCad', 'ECG', 'SpO2', 'Raspberry Pi', 'JLCPCB'],
    responsibilities: [
      'Schematic capture and custom symbol/footprint creation',
      'Ground partitioning for biopotential signal integrity',
      'Gerber, drill and BOM output for fabrication'
    ],
    architecture: [
      'Analog and digital ground isolation to preserve ECG signal integrity',
      'Sensor breakout footprints built from datasheet dimensions',
      'JLCPCB-ready Gerber files, drill maps and BOM',
      'Raspberry Pi edge node running real-time arrhythmia classification'
    ],
    evidence: ['Board files available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: false,
    visible: true
  },
  {
    id: 'phototherapy',
    title: 'IoMT Neonatal Phototherapy System',
    subtitle: 'Closed-Loop Safety',
    category: 'biomedical',
    projectType: 'academic',
    status: 'B.Eng. capstone',
    shortDescription:
      'Embedded monitoring and closed-loop control prototype for neonatal jaundice treatment with real-time thermal and irradiance safety feedback.',
    fullDescription:
      'Final-year engineering capstone. A closed-loop controller regulates delivered therapeutic irradiance while monitoring surface temperature, with alarms that stop treatment outside safe bounds.',
    technologies: ['Closed-Loop Control', 'Thermal Safety', 'Irradiance Sensing', 'IoMT Logging'],
    responsibilities: [
      'Control loop design and safety threshold definition',
      'Sensor integration and treatment logging'
    ],
    architecture: [
      'Closed-loop control of therapeutic irradiance delivery',
      'Thermal and irradiance thresholds trigger alarms outside safe bounds',
      'IoMT telemetry logging for treatment auditability'
    ],
    evidence: ['Capstone report available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: false,
    visible: true
  },
  {
    id: 'oxygen',
    title: 'IoT PSA Oxygen Concentrator Safety Monitor',
    subtitle: 'Clinical Fail-Safe',
    category: 'biomedical',
    projectType: 'prototype',
    status: 'Prototype',
    shortDescription:
      'Non-invasive ESP32 safety monitor for hospital PSA oxygen concentrators with GSM SMS/voice alerts and autonomous relay cutoff when purity drops.',
    fullDescription:
      'A safety unit that sits beside the concentrator rather than inside it, so it keeps working if the concentrator controller fails. Purity drops trigger alerts and an automatic compressor cutoff.',
    technologies: ['ESP32', 'GSM SMS/Voice', 'Relay Cutoff', 'Fail-Safe Design'],
    responsibilities: [
      'Sensor and GSM integration',
      'Fail-safe relay logic'
    ],
    architecture: [
      'Monitors independently of the concentrator internal controller',
      'Autonomous relay-controlled compressor cutoff below safe purity limits',
      'Tested against simulated purity drops and degraded GSM link latency'
    ],
    evidence: ['Test notes available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: false,
    visible: true
  },
  {
    id: 'afrovax',
    title: 'Afrovax Cold-Chain Telemetry Node',
    subtitle: 'Vaccine Cooler Hardware',
    category: 'hardware',
    projectType: 'prototype',
    status: 'Hardware prototype',
    shortDescription:
      'Telemetry hardware for passive ice-pack vaccine carriers: ESP32 with SIM808 GPS/GSM, four moisture-resistant probes, lid reed switch and a low-power display.',
    fullDescription:
      'Cold-chain visibility for carriers that have none. The node logs multi-point chamber temperature, reports position over GSM, and runs from a rechargeable 18650 pack.',
    technologies: ['ESP32', 'SIM808', '4x Temp Probes', 'IRLZ44N MOSFET', '18650 Pack'],
    responsibilities: [
      'Circuit design and power path',
      'Firmware for sensor sampling and GSM reporting'
    ],
    architecture: [
      'ESP32 with SIM808 cellular/GPS module for transit visibility',
      'Four moisture-resistant temperature sensors with pull-ups for multi-point monitoring',
      'TM1637 display, lid reed switch and battery voltage dividers',
      'MOSFET power switching with Schottky protection, TP4056 charging and boost converter'
    ],
    evidence: ['Schematic and build photos available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: false,
    visible: true
  }
];
