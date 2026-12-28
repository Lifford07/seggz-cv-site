/* ==========================================================================
   SEGUN JUNAID - SITE CONTENT (the only file you need to edit)
   ========================================================================== */
window.CONTENT = {

  flags: {
    hideUnconfirmed: true,
    showFingerprintOfPeace: true
  },

  site: {
    url: "https://segunj.dev",
    email: "segunjunaid1@gmail.com",
    liffordEmail: "segun@liffordsystems.com",
    liffordUrl: "https://liffordsystems.com",
    linkedin: "https://www.linkedin.com/in/segunjunaid",
    linkedinConfirmed: false,
    instagram: "https://www.instagram.com/ochre_canvas/",
    store: "https://www.ochrestore.co.uk",
    cvPdf: "",
    location: "Coventry, West Midlands, UK"
  },

  hero: {
    kicker: "Founder · Lifford Systems & Ochré",
    name: "Segun Junaid",
    roles: ["DevSecOps Security Architect", "Automated Compliance for Agentic Workflows", "Founder of Lifford Systems & Ochré"],
    line: [
      "I build AI agent governance and DevSecOps tools that keep agentic workflows controlled, auditable and safe to ship.",
      "Application engineer for around seven years. Through Ochré, I also design glass, canvas and acrylic work — 167+ pieces for 170+ clients — and run community workshops."
    ],
    buttons: [
      { label: "Hire Me", href: "#contact", external: false },
      { label: "View GitHub (lifford-audit)", href: "https://github.com/Lifford07/lifford-audit", external: true },
      { label: "Explore Ochré", href: "https://www.ochrestore.co.uk", external: true }
    ],
    portrait: "ws-fop-flowers.svg",
    portraitAlt: "Segun Junaid in black holding a bouquet beside the Fingerprint of Peace piece on its easel",
    stats: [
      { n: "~7 yrs", l: "Application engineering" },
      { n: "167+ pieces", l: "For 170+ clients across the UK, Europe, US & Canada" },
      { n: "Node.js & Redis", l: "AI agent guardrails" },
      { n: "BEng + Crypto", l: "Computer Engineering & Cryptography" }
    ]
  },

  about: [
    "I'm Segun. I build systems from scratch, both in code and in the real world.",
    "I have 7+ years of experience working between customers and live production systems. That includes NHS IT engineering (Azure Security Centre, endpoint tooling, and IIS service recovery), Tier 2 escalations for SCADA and SaaS platforms, and blockchain API/webhook troubleshooting with Postman, SQL, and Python.",
    "Right now I'm focused on two builds:",
    "Lifford Systems: An open-source Node.js and Redis Lua governance layer that stops AI payment agents from racing spending limits, replaying approvals, or leaking secrets.",
    "Ochré (6+ years): My own creative studio and online store. I take a rough brief, design it digitally, work through production snags, and ship the finished piece. Over six years, I have delivered 167+ custom commissions to clients across the UK, Europe, the US, and Canada.",
    "Whether I'm tracking down a broken webhook, fixing a bottleneck in a fulfilment workflow, or walking a client from an idea to a finished piece, I work the same way: own the whole process, document it clearly, and get it shipped."
  ],

  interests: "",

  experience: [
    { when: "2026 – Present", role: "Founder & Builder", org: "Lifford Systems", tag: "tech",
      pts: ["Built an open-source AI agent governance and audit-traceability middleware (lifford-audit) in Node.js and Redis Lua.",
            "Stops concurrent spend race conditions, enforces single-use approval mandates, redacts PII and API keys, and writes SHA-256 tamper-evident audit logs with Slack alerts."] },
    { when: "2019 – Present", role: "Founder, Systems Builder & Creative Director", org: "Ochré (Ochre Store Ltd)", tag: "design",
      pts: ["End-to-end delivery: Scoped, designed, and shipped 167+ custom digital-to-physical commissions across the UK, Ireland, Germany, Canada, and the US, handling client discovery, prototyping, fabrication, and international delivery.",
            "Process & QA: Used root-cause analysis and practical QA checks to cut down production defects, tighten supplier handoffs, and standardise custom order workflows.",
            "Storefront & payments: Built the Ochré storefront and payment setup, connecting Stripe checkout, Shopify catalogue feeds, custom personalisation tools, and ACP/UCP/Base agent discovery."] },
    { when: "2026", role: "Tier 2 Technical Support", org: "Hapana · contract, remote", tag: "tech",
      pts: ["Remote Tier 2 support for a fitness SaaS platform.",
            "Used SQL to extract data and presented findings to managers."] },
    { when: "2025", role: "SCADA support · Tier 2 escalations", org: "Mitsubishi Electric ICONICS Digital Solutions UK · Dudley", tag: "tech",
      pts: ["SCADA support and Tier 2 escalations.",
            "Used SQL to extract data and presented findings to managers."] },
    { when: "2024", role: "Technical support", org: "Defactor · blockchain SaaS, remote", tag: "tech",
      pts: ["API and webhook troubleshooting with Postman.",
            "Knowledge-base articles and video tutorials."] },
    { when: "Apr 2023 – Nov 2023", role: "Application Support", org: "UTRACK", tag: "tech",
      pts: ["Used PuTTY (SSH) to reach databases, run scripts and import client TXC transport files.",
            "Postman for client API issues, Navicat for SQL, WinSCP and FileZilla for file edits.",
            "AWS, Confluence, Jira, Firebase/Firestore and Zabbix for data, docs, bugs and service status."] },
    { when: "Nov 2022 – Apr 2023", role: "IT Engineer", org: "NHS · Coventry", tag: "tech",
      pts: ["Managed and secured network assets: laptops, iPads and mobile devices.",
            "Monitored Azure Security Centre and endpoint tooling (SCCM / Microsoft Endpoint, PowerShell, Apple DEP and MDM); restarted and recovered crashed IIS services to keep systems up.",
            "Diagnosed hardware and software faults; supported Office, Windows, macOS and VPNs."] },
    { when: "2022", role: "Founder", org: "Ochré IT · automation agency", tag: "design",
      pts: ["Digitised manufacturing companies’ paper-and-pen processes.", "Automated their workflows with Make.com and n8n."] },
    { when: "Jun 2021 – Feb 2022", role: "QA Analyst", org: "Sitel", tag: "tech",
      pts: ["Compiled and analysed statistical data for management; SQL, data cleansing in Excel and Python.",
            "Daily, weekly and monthly reporting in Power BI."] },
    { when: "Sep 2017 – Oct 2020", role: "2nd Line Support", org: "SSP Group IT", tag: "tech",
      pts: ["Troubleshot with support teams, developers and customers; documented fixes in the knowledge base.",
            "Configured and supported kiosks, self-checkouts and EPOS.",
            "Laptop builds, asset management, on-prem server maintenance, application upgrades and mail/domain migrations."] }
  ],

  education: [
    "BEng Computer Engineering, 2018",
    "Leaving Certificate · CBS Ennis, Co. Clare, 2012",
    "ITIL Foundation V4 · 2019",
    "Introduction to Cryptography · Open University, 2017",
    "IT Essentials · Cisco, 2015",
    "Ethereum Developer Certification (Solidity) · HackQuest",
    "An Introduction to Glass Gilding · David Adrian Smith MBE, 2026 (in progress)"
  ],

  skillsIntro: "Security and governance first, built on application engineering: agentic workflows, APIs, production systems and the controls that keep them trustworthy.",
  highlights: [
    { t: "AI agent governance & guardrails", d: "Built atomic Redis Lua rate limits, single-use mandate verification, PII/secret redaction, and SHA-256 hash-chained audit logs for payment workflows." },
    { t: "Application engineering, front to back", d: "From networks, security/compliance audits, and databases through APIs and smart contracts to the front and back end of applications, plus the systems, protocols and SLAs that keep them running." }
  ],
  skills: [
    { h: "Agentic workflows & DevSecOps", items: ["Node.js", "Redis (Lua)", "Python", "FastAPI", "LangGraph", "MCP (FastMCP)", "SQL / MySQL", "Solidity", "Rust", "Stripe API", "Webhooks & Postman", "SHA-256 Hash Chaining", "Audit logging & compliance controls", "JavaScript", "Power BI", "PowerShell"] },
    { h: "Systems & Networks", items: ["Back-end networking", "Databases", "Front-end & back-end applications", "Protocols", "SLAs", "Systems administration"] },
    { h: "Automation & support tooling", items: ["Make.com & n8n automation", "Ticket handling", "Knowledge bases", "Jira", "Confluence", "Zendesk", "Salesforce", "Zabbix", "Firebase / Firestore", "AWS", "PuTTY / SSH", "Navicat"] },
    { h: "Platforms & Security", items: ["Security & compliance gap analysis", "Windows / Windows Server", "IIS Service Recovery", "macOS", "Linux", "Azure AD", "Azure Security Centre", "Intune", "SCCM / Microsoft Endpoint", "Apple DEP / MDM", "VPNs", "DHCP", "Microsoft 365"] }
  ],

  work: [
    { group: "AI governance, systems & creative commerce", items: [
      {
        t: "1. Lifford Systems (lifford-audit): AI Agent Governance Middleware",
        problem: "When AI agents are connected to payment APIs, concurrent calls can bypass spending limits, replay single-use approvals, or leak credentials into logs.",
        built: "A lightweight Node.js middleware backed by a single atomic Redis Lua script (EVAL) that serialises concurrent requests, locks mandates to exact tools and amounts, flags settlement drift, and writes every action to a SHA-256 hash-chained JSONL log.",
        stack: "Node.js · Redis (Lua) · SHA-256 · Stripe API · Slack Block Kit",
        link: "https://github.com/Lifford07/lifford-audit",
        cta: "View Code & Concurrency Stress Test →"
      },
      {
        t: "2. SJ's Dashboard — Command Centre",
        scope: "The app I use every day — and have used nearly every day since I built it. Made specifically for ADHD and visual learners, like me.",
        built: "A place to dump thoughts from my memory, remind myself what matters, and run my day more efficiently.",
        stack: "HTML · CSS · JavaScript · localStorage · GitHub Pages",
        link: "https://lifford07.github.io/command-centre/",
        cta: "Open Live Dashboard →"
      },
      {
        t: "3. Ochré: Creative Studio & Agentic Commerce Platform",
        scope: "Built an independent design studio and online store from scratch, combining digital design, physical fabrication, and payment infrastructure.",
        craft: "Shipped 167+ custom commissions across Europe and North America, handling client scoping, root-cause fixes, and workflow updates across both the physical supply chain and the web storefront (Stripe, Shopify, ACP/UCP/Base).",
        link: "https://www.ochrestore.co.uk",
        cta: "Visit Ochré Creative & Storefront →"
      },
      {
        t: "4. Ochré IT: Manufacturing Workflow Automation",
        built: "Moved paper-based manufacturing operations into automated API pipelines with Make.com and n8n, cutting out manual handoffs and reporting errors.",
        stack: "Make.com · n8n · REST APIs · SQL · Process Automation"
      },
      {
        t: "5. The Visual Vault: Personal Inspiration Archive (2019–2026)",
        scope: "A personal archive of 2,925 saved posts collected over six to seven years and sorted into 59 themed batches — fashion, outfits, art, rooms, shoes, music, craft, and more — with a picture, video frame, and short brief for every single post.",
        built: "Built like a codebase and organised like GitHub branches, designed to be flipped through like a mood board. Exported from Instagram saved posts, classified into collections, media downloaded and framed, with briefs written beside each picture.",
        craft: "Six years of taste in one place — the raw material behind the next Ochré piece and the next Oak store idea, not just the finished work. Shown publicly as a curated, credited preview; the full 1.2 GB archive stays private.",
        stack: "2,925 Saves · 59 Themed Batches · Automated Media Framing · Curated PDF Archive"
      },
      {
        t: "6. Ochré Reel Builder: Automated 4K Vertical Video Pipeline",
        problem: "Manually cutting, colour-matching, captioning, and audio-ducking multi-clip workshop footage into 9:16 social reels takes hours per edit.",
        built: "A Python + FFmpeg mastering pipeline that assembles 90-second 4K (2160×3840) vertical reels with Lanczos upscaling, programmatic ASS subtitles and review cards, sidechain audio ducking (sidechaincompress), EBU R128 loudness normalisation (-14 LUFS), and optional speech-to-text testimonial extraction.",
        stack: "Python · FFmpeg · ASS Subtitles · Sidechain Audio Ducking · Speech-to-Text",
        link: "https://github.com/Lifford07/ochre-reel-builder",
        cta: "View Pipeline on GitHub →"
      },
      {
        t: "7. Ochré DeFiLlama Dashboard: Capital Accumulation Radar",
        problem: "Short term crypto hype hides whether real capital is actually accumulating on a network.",
        built: "A DeFiLlama dashboard filtering TVL, stablecoin cash and app fees across 365 to 30 day windows, with an Accumulation Index, BTC dominance and coin versus BTC relative performance, live chart links and an honest dated snapshot fallback.",
        stack: "JavaScript · DeFiLlama API · TradingView · DexScreener",
        link: "https://segunj.dev/ochre-defillama-dashboard/",
        cta: "Open Live Dashboard →"
      },
      {
        t: "8. Ochré Agent Ops: Verified Catalog MCP & Tier 2 Order Triage",
        problem: "AI shopping agents can invent prices, paper weights and stock status, while post-purchase print faults can trigger costly replacement dispatches before anyone checks payment or supplier state.",
        built: "Built a FastMCP server exposing four verified Ochré SKUs through UCP catalog tools, plus a LangGraph + FastAPI workflow that separates address and payment faults from supplier defects. Low-value reprints auto-approve; any replacement over £40 pauses at a human-approval interrupt before dispatch. Covered by 18 offline pytest evaluations.",
        stack: "Python · FastMCP (MCP) · LangGraph · FastAPI · Pydantic v2 · pytest",
        link: "https://github.com/Lifford07/ochre_agent_ops",
        cta: "View Ochré Agent Ops on GitHub →"
      }
    ]}
  ],

  workshopsIntro: "Fingerprint workshops for community spaces, festivals and schools: people choose the words that matter to them and build them into a fingerprint, then make the work by hand.",
  workshops: [
    { t: "Earth Marks", when: "25 Nov 2026 · 4:30–6pm", where: "With Coventry Artspace · Foleshill Community Centre, Coventry",
      d: "Participants make paint from earth pigments and build a fingerprint from words.", quotes: [] },
    { t: "Fingerprint of Peace", when: "14 Nov 2026", where: "Coventry Peace Festival · LTB Showrooms, Coventry", fop: true,
      d: "Funded by a Coventry City Council Peace Festival grant. About 16 to 17 people answered four questions on peace, read them aloud, then made one shared fingerprint artwork. People called it therapeutic and refreshing.",
      quotes: ["Take the pain and make champagne", "Life is worth living", "IMMOVABLE"] },
    { t: "The Crest I Never Had", when: "In development", where: "Coventry",
      d: "Heritage and identity workshops with Black and diaspora families.", quotes: [] }
  ],

  gallery: [
    { img: "ws-welcome.svg", ratio: 0.75, alt: "Segun Junaid in a striped apron beside a workshop participant, in front of a Welcome sign" },
    { img: "ws-fop-easel.svg", ratio: 0.75, alt: "Seggz with two guests beside the Fingerprint of Peace piece on its easel", fop: true },
    { img: "ws-seggz",  ratio: 0.75, alt: "Seggz beside the Fingerprint of Peace piece on its easel", fop: true },
    { img: "ws-table",  ratio: 0.75, alt: "Participants around the table answering the four questions on peace", fop: true },
    { img: "ws-fop-ilera.svg", ratio: 0.75, alt: "Seggz with flowers and the group beside the ILERA board and Fingerprint of Peace piece", fop: true },
    { img: "ws-making", ratio: 0.75,  alt: "Participants gathered at the making table", fop: true },
    { img: "ws-group",  ratio: 0.75,   alt: "Families making the group piece (children's faces blurred)", fop: true },
    { img: "ws-piece",  ratio: 0.75, alt: "The group fingerprint piece in progress", fop: true },
    { img: "ws-easel",  ratio: 0.75, alt: "Fingerprint of Peace on an easel with the OCHRÉ wordmark", fop: true },
    { img: "portrait",  ratio: 0.75, alt: "Portrait of Segun Junaid" }
  ],
  gallerySlots: [],

  building: [
    { t: "Lifford Systems (lifford-audit)", d: "Open-source Node.js and Redis Lua governance layer for AI agent spend limits, mandate replay protection, and audit-ready trails.", link: "https://liffordsystems.com" },
    { t: "Ochré storefront", d: "Full-stack commerce infrastructure with Stripe checkout, Shopify catalogue feeds, and ACP/UCP/Base agent discovery.", link: "https://www.ochrestore.co.uk" },
    { t: "Ochré Agent Ops", d: "Verified UCP catalog tools over MCP and a LangGraph order-triage flow that pauses replacement prints over £40 for human approval before any supplier dispatch.", link: "https://github.com/Lifford07/ochre_agent_ops" },
    { t: "The Visual Vault", d: "Turning six years of saved inspiration into one searchable archive. 2,925 posts, filed by theme, every one pictured and briefed. Coming to Selected Work soon." }
  ],

  contact: {
    heading: "Need agentic workflows you can trust?",
    line: "Talk to me about DevSecOps, AI agent governance or application engineering work — or an agent readiness check before you ship.",
    ctas: [
      { label: "Hire Me", href: "mailto:segunjunaid1@gmail.com?subject=Hiring%20Inquiry%20-%20segunj.dev", external: false },
      { label: "Book an agent readiness check", href: "mailto:segun@liffordsystems.com,segunjunaid1@gmail.com?subject=AI%20Agent%20Readiness%20Audit", external: false },
      { label: "Visit Lifford Systems", href: "https://liffordsystems.com", external: true }
    ]
  }
};
