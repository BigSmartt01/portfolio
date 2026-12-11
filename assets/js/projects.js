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
    title: 'SmartFlow — Multi-Tenant AI Sales & Operations Engine',
    subtitle: 'Booking & Payment Automation · Vectar EcoMini, Tenant #1',
    category: 'automation',
    projectType: 'professional',
    status: 'Production system',
    shortDescription:
      'A single-engine, multi-tenant conversational commerce platform: brands onboard in under 10 minutes with automated product discovery, Paystack checkout, verified branded invoicing and peak-hour follow-ups from one self-hosted VPS.',
    fullDescription:
      'SmartFlow is a multi-tenant AI sales, booking and payment automation engine built as Systems Architect & Automation Engineer. Small and mid-sized businesses lose high-intent buyers to slow replies, manual transfer checks and fragile single-client bots that leak API keys or rack up runaway AI and WhatsApp API bills. SmartFlow runs one core engine across e-commerce, appointment-based and B2B retainer models, live with reference Tenant #1 — Vectar EcoMini — and onboarded in one command via SF-05_Tenant_Provisioning.',
    technologies: ['n8n', 'Node.js (AES-256-GCM Proxy)', 'Docker', 'Gemini 3.5 Flash-Lite', 'Paystack API', 'Telegram Bot API', 'WhatsApp Cloud API', 'Google Workspace API', 'Cloudflare R2', 'Linux / Contabo VPS'],
    responsibilities: [
      'Architected SmartFlow as Systems Architect & Automation Engineer: one core engine, three reusable sales models',
      'Built the zero-secret Node.js Secrets Proxy (AES-256-GCM) so client Paystack, Gemini and WhatsApp keys never touch workflow databases or Google Sheets',
      'Built the Safe-Sync Firewall mirroring Google Sheets catalogs into 6 local n8n Data Tables, with a $0 deterministic fast-path and local caching',
      'Integrated Paystack Standard Checkout (Card + Bank Transfer) with HMAC-SHA512 webhook verification and per-SKU itemized HTML invoices',
      'Shipped 1-command tenant provisioning via SF-05_Tenant_Provisioning, live with Vectar EcoMini as Tenant #1'
    ],
    architecture: [
      'Zero-Secret Vault Isolation: private, zero-dependency Node.js Secrets Proxy on a self-hosted Contabo VPS with AES-256-GCM encryption — client Paystack, Gemini and WhatsApp keys never touch workflow databases or Google Sheets',
      '$0 Deterministic Fast-Path + Local Caching: Google Sheets catalogs mirrored into 6 local n8n Data Tables via a Safe-Sync Firewall (blocking price errors and accidental sheet wipeouts), resolving routine FAQ/pricing queries in <1s at zero LLM token cost',
      '3 reusable sales models from one core engine: E-Commerce (physical_product), Universal Bookings & Ateliers (appointment_deposit, with opt-in clinical PII scrubbing), and B2B Retainers (b2b_quote_retainer) — dynamically adapting prompts, checkout logic and invoice templates',
      'Nigerian market conversational standards: <10s responses, register matching across Nigerian English, Pidgin, Yoruba, Hausa and Igbo, progressive commitment, 2-turn stuck-loop human escalation, and peak WAT follow-up windows (7–9 AM / 7–9 PM WAT) protected by a WhatsApp 24-Hour Cost Guard',
      'Verified commerce: Paystack Standard Checkout (Card + Bank Transfer) with 24-hour idempotent link reuse, HMAC-SHA512 webhook verification, per-SKU itemized HTML invoices, instant in-chat payment confirmation and automated cadence stop'
    ],
    evidence: ['Live with reference Tenant #1 (Vectar EcoMini); workflow export and screenshots available on request.'],
    githubUrl: '',
    demoUrl: '',
    featured: true,
    visible: true
  },
  {
    id: 'crmpipeline',
    title: 'Crawl4AI Lead Intelligence',
    subtitle: 'Self-Hosted Twenty CRM Sync',
    category: 'automation',
    projectType: 'self-initiated',
    status: 'Reference architecture',
    shortDescription:
      'Automated B2B prospect research and ingestion pipeline combining Crawl4AI headless extraction, Google Places discovery, email verification and deduplication into a self-hosted Twenty CRM.',
    fullDescription:
      'A self-initiated lead intelligence system. Crawl4AI renders target sites headlessly and extracts structured company and contact fields; results are verified, deduplicated and written into a self-hosted Twenty CRM running alongside n8n and PostgreSQL in Docker.',
    technologies: ['Crawl4AI', 'Twenty CRM', 'PostgreSQL', 'Python', 'Docker', 'rclone'],
    responsibilities: [
      'Defined the extraction schema and crawler configuration',
      'Built verification and deduplication logic before CRM ingestion',
      'Configured self-hosted Twenty CRM, PostgreSQL and scheduled backups'
    ],
    architecture: [
      'Crawl4AI headless rendering → structured JSON extraction per target',
      'Google Places used for discovery of candidate companies',
      'Email verification filters invalid records before write-back',
      'Dedupe pass against existing CRM records, then batched ingestion',
      'Daily PostgreSQL dumps mirrored to cloud storage via rclone'
    ],
    evidence: ['Pipeline runs on self-hosted Docker infrastructure; schema and sample records available on request.'],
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
