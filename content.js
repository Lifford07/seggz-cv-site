/* ==========================================================================
   SEGGZ JUNAID — SITE CONTENT (the only file you need to edit)
   ========================================================================== */
window.CONTENT = {

  flags: {
    hideUnconfirmed: true,
    showFingerprintOfPeace: true
  },

  site: {
    url: "https://segunj.dev",
    email: "segunjunaid1@gmail.com",
    linkedin: "https://www.linkedin.com/in/segunjunaid",
    linkedinConfirmed: false,
    instagram: "https://www.instagram.com/ochre_canvas/",
    store: "https://www.ochrestore.co.uk",
    cvPdf: "",
    location: "Coventry, West Midlands, UK"
  },

  hero: {
    kicker: "Segun “Seggz” Junaid · SJ",
    name: "Segun Junaid",
    roles: ["Application Engineer. Creator. Designer. CEO of Ochre."],
    line: "7+ years as an Application & Software Support Engineer across enterprise SaaS, APIs, and IT systems. Specialist in technical troubleshooting, data analysis, and identifying real-world security & compliance gaps. Also 9 years of blockchain experience. Proficient in Solidity (HackQuest cert) and Rust, and have shipped two blockchain applications, with one currently live.",
    portrait: "portrait",
    portraitAlt: "Portrait of Segun Junaid",
    stats: [
      { n: "7+ yrs", l: "application & software support" },
      { n: "9 yrs",  l: "blockchain experience (Solidity & Rust)" },
      { n: "2",      l: "blockchain apps shipped (1 live)" },
      { n: "4",      l: "lines at Ochré: Art, Home, Garms, Jewellery" }
    ]
  },

  about: [
    "I’m Seggz. I fix systems, build software, and make things people keep.",
    "I have 7+ years of experience as an Application & Software Support Engineer across enterprise SaaS, APIs, and IT systems, from 2nd line support on a multi-site retail estate to NHS endpoint security, transport-software application support, SCADA escalations, and Tier 2 support for SaaS and blockchain platforms. My work centres on technical troubleshooting, data analysis, and identifying security and compliance gaps. Python and SQL are my everyday tools, and clear documentation is my habit.",
    "I also bring 9 years of blockchain experience, including Solidity (HackQuest certified) and Rust, with two blockchain apps shipped and one currently live.",
    "Alongside my engineering work, I’ve run an art practice since 2019, worked with AI tools since around 2021, and in 2022 founded an agency that digitised and automated workflows for manufacturing companies. Today that creative work lives in Ochré (Ochre Store Ltd), where I serve as CEO: made-to-order art, home objects, garments, and jewellery. My signature is the fingerprint, built from the words that matter to a person, so each piece is one of one. I designed and built the Ochré storefront myself.",
    "I’ve also done the physical work: warehouse operations for major UK logistics names, and two years in a suit shop while at university. Six to seven years of speech and drama mean I’m at home in front of a room, whether that’s a stakeholder update or a community workshop."
  ],

  interests: "",

  experience: [
    { when: "2019 – now", role: "CEO, Founder & Artist", org: "Ochré · Ochre Store Ltd", tag: "design",
      pts: ["Made-to-order house with four lines: Art, Home, Garms and Jewellery.",
            "Fingerprint and portrait commissions in real glass, acrylic glass, canvas and museum-grade prints; handmade rugs.",
            "Designed and built the online storefront; training in verre églomisé (reverse glass gilding)."] },
    { when: "2017 – 2026", role: "Warehouse operations", org: "Amazon · DHL · DPD · UPS · Geodis · DX", tag: "logistics",
      pts: ["Picking, packing, stowing, loading and unloading to daily targets, from my first agency stint at Amazon in summer 2017 to Geodis in late 2026.",
            "Seeing goods move from shelf to van taught me how logistics and the back end of a business really run. It’s where my hands-on work and my technical work meet."] },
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
            "Monitored Azure Security Centre; SCCM / Microsoft Endpoint, PowerShell, Apple DEP and MDM.",
            "Diagnosed hardware and software faults; supported Office, Windows, macOS and VPNs."] },
    { when: "2022", role: "Founder", org: "Ochré IT · automation agency", tag: "design",
      pts: ["Digitised manufacturing companies’ paper-and-pen processes.", "Automated their workflows with Make.com."] },
    { when: "Jun 2021 – Feb 2022", role: "QA Analyst", org: "Sitel", tag: "tech",
      pts: ["Compiled and analysed statistical data for management; SQL, data cleansing in Excel and Python.",
            "Daily, weekly and monthly reporting in Power BI."] },
    { when: "Sep 2017 – Oct 2020", role: "2nd Line Support", org: "SSP Group IT", tag: "tech",
      pts: ["Troubleshot with support teams, developers and customers; documented fixes in the knowledge base.",
            "Configured and supported kiosks, self-checkouts and EPOS.",
            "Laptop builds, asset management, on-prem server maintenance, application upgrades and mail/domain migrations."] },
    { when: "2 years, during university", role: "Sales", org: "Best Menswear · Athlone", tag: "retail",
      pts: ["Suit shop. Top salesperson for a year; fitting and tailoring customers came naturally."] },
    { when: "May 2016 – Sep 2016", role: "Data Entry Administrator", org: "Arvato", tag: "tech",
      pts: ["Data entry and administration."] }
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

  skillsIntro: "Picked up across every role I’ve had, from enterprise SaaS, APIs, and blockchain engineering to service desks, data analysis, and my own studio.",
  highlights: [
    { t: "PPE data analysis", d: "Hired on government work to analyse PPE data and track where it was going. I cleaned and correlated the data, then turned it into pie charts and visual reports for my manager." },
    { t: "Front to back", d: "From networks, security/compliance audits, and databases through APIs and smart contracts to the front and back end of applications, plus the systems, protocols and SLAs that keep them running." }
  ],
  skills: [
    { h: "Data, code & blockchain", items: ["Data analysis & visual reporting", "Python", "SQL / MySQL", "Solidity", "Rust", "Blockchain Development", "Power BI", "Excel", "JavaScript", "CSS", "HTML / JSON", "APIs & Postman", "PowerShell", "Java", "MATLAB"] },
    { h: "Systems & networks", items: ["Back-end networking", "Databases", "Front-end & back-end applications", "Protocols", "SLAs", "Systems administration"] },
    { h: "Support & tooling", items: ["Make.com automation", "Ticket handling", "Knowledge bases", "Jira", "Confluence", "Zendesk", "Salesforce", "Zabbix", "Firebase / Firestore", "AWS (database review)", "PuTTY / SSH", "Navicat"] },
    { h: "Platforms & security", items: ["Security & compliance gap analysis", "Windows / Windows Server", "macOS", "Linux", "Azure AD", "Azure Security Centre", "Intune", "SCCM / Microsoft Endpoint", "Apple DEP / MDM", "VPNs", "DHCP", "Dynamics 365", "Microsoft 365"] },
    { h: "Hardware", items: ["Servers", "Routers & switches", "Firewalls", "Kiosks, self-checkouts & EPOS", "Laptop builds & assets", "Engineering drawings"] },
    { h: "Design & making", items: ["Visual design", "Brand identity", "Typography", "Crests & heraldry", "Fingerprint typography", "Portraiture", "AI image direction (since ~2021)", "Glass, acrylic & canvas", "Verre églomisé (training)"] },
    { h: "People & business", items: ["Customer service", "Sales", "Marketing", "Speech & drama (6–7 yrs)", "Workshop facilitation", "Plain-English updates"] },
    { h: "Logistics", items: ["Warehouse operations", "Picking, packing & stowing", "Loading & unloading", "Working to daily targets"] }
  ],

  work: [
    { group: "Ochré Art", items: [
      { img: "siochain", ratio: 0.711, t: "Síocháin — Gilded Irish", d: "Irish words carried through a fingerprint." },
      { img: "coventry", ratio: 1.38,  t: "Fingerprint of Peace — Coventry", d: "Group piece made by about 17 people, 14 Nov 2026.", fop: true },
      { img: "lilac",    ratio: 0.75,  t: "Portrait in Lilac", d: "Portrait commission, delivered." },
      { img: "braids",   ratio: 0.546, t: "Portrait — Braids", d: "Digital portrait beside its sitter." },
      { img: "together", ratio: 0.562, t: "Together — Family Portrait", d: "Delivered and unwrapped at home." },
      { img: "fog",      ratio: 0.833, t: "Fingerprint of God", d: "Signature series: a fingerprint formed from the words that matter. This edition sets the 114 surah names." }
    ]},
    { group: "Identity", items: [
      { img: "crest",   ratio: 1, t: "House of Junaid crest", d: "Laurel, fingerprint medallion and SJ monogram. Motto Ó CHRÉ. Vector redraw in progress." },
      { img: "abhaile", ratio: 1, t: "Abhaile / Ilé", d: "Irish and Yoruba for home. 30×30 in print." }
    ]},
    { group: "Ochré Home · concepts", items: [
      { img: "home-room",     ratio: 1.5,   t: "The O room", d: "Whorl-O speakers in a porcelain room scene." },
      { img: "home-floating", ratio: 1.875, t: "Floating objects", d: "Whorl-O tray, crest halo, ochre stone and glass." },
      { img: "home-tray",     ratio: 1.818, t: "TV tray series", d: "Porcelain classic, gamer lounger and caddy set. Builds planned from 2027." }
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
    { img: "ws-seggz",  ratio: 0.667, alt: "Seggz beside the Fingerprint of Peace piece on its easel", fop: true },
    { img: "ws-table",  ratio: 1.731, alt: "Participants around the table answering the four questions on peace", fop: true },
    { img: "ws-making", ratio: 1.26,  alt: "Participants gathered at the making table", fop: true },
    { img: "ws-group",  ratio: 1.5,   alt: "Families making the group piece (children's faces blurred)", fop: true },
    { img: "ws-piece",  ratio: 0.667, alt: "The group fingerprint piece in progress", fop: true },
    { img: "ws-easel",  ratio: 0.667, alt: "Fingerprint of Peace on an easel with the OCHRÉ wordmark", fop: true }
  ],
  gallerySlots: [],

  building: [
    { t: "Ochré storefront", d: "Designed and built myself: personalisation, an image editor and Solana payments in the build.", link: "https://www.ochrestore.co.uk" },
    { t: "Verre églomisé", d: "Training in reverse glass gilding as a signature technique, with a provenance passport planned for one-off gilded originals." },
    { t: "Ochré Home", d: "A weekly concept practice now; physical builds in acrylic, brass and glass planned from 2027." },
    { t: "Workshops", d: "Earth Marks with Coventry Artspace, and The Crest I Never Had in development." }
  ],

  contact: {
    line: "Hiring for IT or support? Commissioning a piece? Planning a workshop? Write to me.",
    ctas: ["Commission", "Hire", "Collaborate"]
  }
};