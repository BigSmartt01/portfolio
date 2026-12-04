/* =============================================================================
   PORTFOLIO PROFILE DATA
   -----------------------------------------------------------------------------
   Single source of truth for the personal/contact data used by the portfolio
   UI and the generated documents (Resume / CV / Overview). No location,
   timezone or address data is stored here by policy.
   ========================================================================== */

window.PORTFOLIO_PROFILE = {
  name: 'Smart Ayomide Ayodele',
  title: 'AI Automation Specialist',
  roles: 'AI Automation Specialist · Electrical & Embedded Systems Engineer',
  email: 'ayosmart129@gmail.com',
  phoneDisplay: '+234 903 664 4559',
  phoneE164: '+2349036644559',
  whatsapp: '2349036644559',
  linkedin: 'linkedin.com/in/bigsmartt',
  github: 'github.com/BigSmartt01',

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
      org: 'Vectar Energy · Innov8 Hub',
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
      org: 'Smart Fix',
      date: '2024 – Present',
      resumeBullets: 1,
      bullets: [
        'Component-level diagnostics, fault tracing and repair for consumer and institutional electronics.',
        'Custom embedded prototyping, from circuit design through firmware and hand-over.'
      ]
    },
    {
      title: 'Clinical Engineering Intern',
      org: 'Ekiti State University Teaching Hospital',
      date: 'Apr 2024 – Sep 2024',
      resumeBullets: 1,
      bullets: [
        'Installation, calibration and preventive maintenance on patient monitors, infusion pumps and diagnostic systems.',
        'Ran electrical and functional safety checks across critical hospital units.'
      ]
    },
    {
      title: 'Biomedical Engineering Intern',
      org: 'Federal Teaching Hospital',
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

  research: [
    'Sole technical representative for Vectar Energy in the nine-month All On Innovation Ecosystem Development Programme (AO-IEDP).',
    'Received the NSBE University of Ilorin Chapter Certificate of Service for engineering mentorship, Oct 2025.',
    'Delivered 59-site dMRV telemetry architecture combining dual-channel RS485/Modbus accounting with NVS-backed baselines.'
  ],

  leadership: [
    'Engineering Mentor, NSBE University of Ilorin Chapter',
    'Sole technical representative, All On Innovation Ecosystem Development Programme (AO-IEDP)',
    'Founder, Smart Fix electronics repair and embedded prototyping practice'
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
