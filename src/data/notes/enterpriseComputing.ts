import { ModuleNotes, SubjectNotes } from '../notesTypes';

export const ENTERPRISE_COMPUTING_NOTE_MODULES: ModuleNotes[] = [
  {
    moduleId: 'ec-interactive-media',
    code: 'EC-11-01–11',
    title: 'Interactive media and the user experience',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Explores how interactive media systems communicate, shape human behaviour and digital identities, how audio/visual assets are digitised and compressed, and how design thinking creates accessible UX/UI front-end experiences.',
    examFocus: [
      'Distinguish lossy (JPEG, MP3, MP4 — permanently discards data for smaller files) vs lossless compression (PNG, FLAC, ZIP — reconstructs original bit-for-bit).',
      'Explain how UI (surface layout, typography, controls) directly determines UX (overall emotional & functional satisfaction), including accessibility (WCAG contrast, alt text, screen readers).',
      'Identify dark patterns & digital marketing nudges: default cookies, autofill, pop-ups, and guided choice.',
      'Explain Indigenous Cultural and Intellectual Property (ICIP) and Creative Commons licensing when sourcing media assets.',
    ],
    sections: [
      {
        id: 'ec-im-ubiquity',
        title: 'Ubiquity of interactive media & digital identities',
        syllabusTag: '11.1.1 · Communication, enterprise impact, marketing & identity',
        summary:
          'Interactive media combines text, graphics, audio, video, and user input across web and mobile platforms to inform, entertain, market, and connect users globally.',
        points: [
          {
            heading: 'Evolution, enterprise contributions & creative processes',
            explanation:
              'Interactive media transformed passive consumption (print/broadcast) into two-way participation via blogs, online video, podcasts/digital radio, and specialist enterprise apps.',
            bullets: [
              'Training & learning: simulations, gamification (badges/leaderboards), MOOCs, and Augmented Reality (AR) overlays lower training risk and cost.',
              'Entertainment & commerce: streaming platforms, Virtual Reality (VR), MMOGs, live delivery tracking, and targeted advertising.',
              'Creativity, connection & disability access: sandbox gaming, social media communities, crowdsourcing through social media apps, Digital Creative Commons licensing, and assistive UI (voice control, captions, tactile haptics) empower people with disability.',
              'Social, ethical & legal issues: Privacy Act 1988 compliance, copyright/attribution, and Indigenous Cultural and Intellectual Property (ICIP) requiring community consent and cultural respect.',
            ],
          },
          {
            heading: 'Digital marketing techniques & digital identities',
            explanation:
              'Platforms actively steer user behaviour while constructing detailed digital profiles.',
            bullets: [
              'Digital nudging (guided choice): highlighting "recommended" paid tiers, urgency timers, pre-ticked opt-in defaults (cookies), autofill convenience, and promotional pop-ups.',
              'Identifier vs Identity: an identifier is a label/token (username, email, IP address, passport number), whereas digital identity is the broader sum of online activity, preferences, and inferred profile.',
              'Profiling & auto-profiling: algorithms track clicks, dwell time, and purchases to build behavioural profiles—making explicit privacy settings essential.',
            ],
          },
        ],
        keyTerms: [
          {
            term: 'ICIP',
            definition: 'Indigenous Cultural and Intellectual Property—First Nations communities’ rights to protect and control traditional stories, art, symbols, and knowledge.',
          },
          {
            term: 'Auto-profiling',
            definition: 'Automated algorithmic collection and analysis of user interactions to infer preferences, demographics, or behaviour without explicit user input.',
          },
        ],
      },
      {
        id: 'ec-im-capture',
        title: 'Capture, store and integrate data',
        syllabusTag: '11.1.2 · File formats, compression, digitisation & UI/UX',
        summary:
          'Digitising physical media requires sampling and quantising analogue signals into binary formats balanced for visual fidelity, file size, and browser compatibility.',
        points: [
          {
            heading: 'File formats, digitisation & compression',
            explanation:
              'Selecting the right format prevents bloated load times or irreversible quality degradation.',
            bullets: [
              'Digitising assets: converting analogue sound (ADC sampling rate & bit depth), images (raster pixel grid × colour depth vs mathematical SVG vectors), and video (frame rate fps × resolution).',
              'Lossless compression (PNG, WebP lossless, FLAC, WAV, SVG): eliminates statistical redundancy without losing a single bit—ideal for text, UI logos, medical scans, and archival masters.',
              'Lossy compression (JPEG, WebP lossy, MP3, AAC, MP4/H.264): discards imperceptible frequencies or colour detail for dramatic size reduction—ideal for web photos and video streaming.',
              'Hardware requirements: high-resolution video/3D rendering demands fast multi-core CPUs, dedicated GPUs, high-speed NVMe SSDs, and colour-calibrated displays.',
            ],
          },
          {
            heading: 'How UI impacts UX & design tools',
            explanation:
              'User Interface (UI) is the visual and interactive controls; User Experience (UX) is how efficient, intuitive, and satisfying the product feels.',
            bullets: [
              'Clear hierarchy, consistent navigation, responsive layouts, readable contrast (WCAG AA), and fast feedback reduce cognitive load and improve UX.',
              'Design tools & techniques: personas, user journey maps, low-fidelity wireframes, interactive prototypes, storyboards, and usability testing.',
            ],
          },
        ],
        formulas: [
          '$\\text{Uncompressed Image (bytes)} = \\frac{\\text{Width} \\times \\text{Height} \\times \\text{Bit Depth}}{8}$',
          '$\\text{Uncompressed Audio (bytes)} = \\text{Sample Rate (Hz)} \\times \\text{Bit Depth (bits)} \\times \\text{Channels} \\times \\frac{\\text{Duration (s)}}{8}$',
        ],
        table: {
          caption: 'Common interactive media file formats',
          headers: ['Media Type', 'Lossless / Vector', 'Lossy', 'Primary Enterprise Use'],
          rows: [
            ['Graphics / Icons', 'SVG (vector), PNG (transparency)', 'JPEG, WebP', 'SVG for crisp UI logos; WebP/JPEG for photography'],
            ['Audio', 'WAV, FLAC', 'MP3, AAC', 'WAV/FLAC for editing masters; AAC/MP3 for streaming'],
            ['Video', 'Uncompressed RAW / ProRes', 'MP4 (H.264 / H.265), WebM', 'RAW for editing; MP4/WebM for web playback'],
          ],
        },
      },
      {
        id: 'ec-im-create',
        title: 'Create interactive media systems',
        syllabusTag: '11.1.3 · Design thinking, data journalism & interaction patterns',
        summary:
          'Building web-based interactive media applies design thinking iteratively alongside search, sort, filtering, and collaborative workflows.',
        points: [
          {
            heading: 'Design thinking & data journalism',
            explanation:
              'Interactive works combine user-centred iteration with clear visual storytelling.',
            bullets: [
              'Data journalism: sourcing verified datasets, uncovering trends, and publishing interactive charts/maps where readers filter and inspect values directly.',
              'Core web interaction patterns: social communication feeds, e-commerce search/sort/filter facets, and real-time game loops.',
            ],
          },
        ],
        flow: {
          caption: 'Design Thinking Process for UX/UI Systems',
          steps: [
            { title: 'Empathise', detail: 'User interviews, observation & accessibility needs' },
            { title: 'Define', detail: 'Synthesise pain points & core problem statement' },
            { title: 'Ideate', detail: 'Sketch wireframes, user flows & information architecture' },
            { title: 'Prototype', detail: 'Build interactive front-end mockups & assets' },
            { title: 'Test', detail: 'Usability trials, heuristic checks & iterate' },
          ],
        },
        recall: [
          {
            question: 'Why should an enterprise store its original product photos in PNG/RAW while serving WebP/JPEG on its storefront?',
            answer: 'PNG/RAW preserves lossless master quality for future editing without generation loss, while lossy WebP/JPEG dramatically shrinks file sizes for fast page loads and lower bandwidth costs.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ec-networking',
    code: 'EC-11-01–11',
    title: 'Networking systems and social computing',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Covers disruptive human-centric computing, IoT/IoMe and edge computing, cloud service models (IaaS, PaaS, SaaS) and workflows, network infrastructure, graph theory optimisation, SCADA, and securing enterprise and home networks.',
    examFocus: [
      'Clearly distinguish Cloud Service Models (IaaS, PaaS, SaaS) and Cloud Deployment Models (Public, Private, Hybrid, On-Premises).',
      'Apply the 4 Graph Theory concepts (adjacency, centrality, connectedness, weighted graphs) to optimising network routing and social networks.',
      'Explain how IoT + Edge Computing + Machine Learning enable predictive maintenance and real-time automation (including SCADA).',
      'Identify specific transmission barriers (distance, topography, physical/environmental interference) and mitigation strategies (fibre, repeaters, antenna alignment, QoS traffic scheduling).',
    ],
    sections: [
      {
        id: 'ec-net-human-centric',
        title: 'Human-centric computing, IoT & workflows',
        syllabusTag: '11.2.1–2 · Disruptive tech, IoT/IoMe, cloud & digital workflows',
        summary:
          'High-speed networks shifted computing from isolated desktops to mobile ecosystems, cloud workflows, and billions of connected IoT sensors.',
        points: [
          {
            heading: 'Disruptive technology, IoT / IoMe & start-up culture',
            explanation:
              'Connected devices personalise services while pushing computation closer to data sources.',
            bullets: [
              'IoT vs IoMe: Internet of Things (IoT) connects physical sensors/actuators in factories, farms, and cities; Internet of Me (IoMe) centres wearable and personal smart devices around an individual user.',
              'Edge computing: processing IoT sensor data locally near the device (e.g. autonomous car or factory controller) instead of sending every byte to distant cloud data centres—slashing latency and bandwidth.',
              'Start-up culture: lean agility, tolerance for rapid iteration/failure, collaborative flat teams, and cloud-native scalability.',
            ],
          },
          {
            heading: 'Enterprise workflows & cloud storage',
            explanation:
              'Cloud platforms enable real-time remote collaboration, though raising governance, latency, and vendor lock-in considerations.',
            bullets: [
              'Digital workflows: automated task delegation, versioned file sharing, and remote monitoring improve speed and flexibility, yet risk digital burnout and single-vendor dependence.',
              'Data storage criteria: Capacity (scaling petabytes), Accessibility (role-based remote access), Location (data sovereignty/jurisdiction), Security (encryption at rest/in transit).',
            ],
          },
        ],
        table: {
          caption: 'Cloud service & deployment models',
          headers: ['Model', 'What Provider Manages', 'Enterprise Example & Use Case'],
          rows: [
            ['IaaS (Infrastructure)', 'Servers, storage, networking, virtualisation', 'AWS EC2 / Azure VMs — custom OS & app hosting'],
            ['PaaS (Platform)', 'Hardware + OS + runtime + database engine', 'Heroku / Cloud Run — devs deploy code rapidly'],
            ['SaaS (Software)', 'Entire application stack via browser/app', 'Microsoft 365, Xero, Salesforce — ready to use'],
            ['Public vs Private vs Hybrid', 'Shared multi-tenant vs dedicated vs mixed', 'Hybrid keeps sensitive DBs on-prem & bursts web load to public cloud'],
          ],
        },
      },
      {
        id: 'ec-net-architecture',
        title: 'Network architecture, graph theory & security',
        syllabusTag: '11.2.3–4 · Transmission, graph theory, SCADA, ML & network config',
        summary:
          'Enterprise networks combine physical transmission media, graph-based routing optimisation, IoT/SCADA protocols, and layered access controls.',
        points: [
          {
            heading: 'Transmission media, interference & optimisation',
            explanation:
              'Physical media choice dictates bandwidth, distance limits, and susceptibility to electromagnetic or environmental interference.',
            bullets: [
              'Transmission media: Twisted pair (Cat6/6a copper—cheap, short <100m runs, EMI-sensitive), Coaxial, Fibre-optic (light pulses—highest bandwidth, long distance, immune to EMI), Wireless (Wi-Fi, Bluetooth, 4G/5G cellular, Microwave/Satellite).',
              'Interference factors: Distance (attenuation/signal loss), Topography (hills/valleys blocking line-of-sight), Physical barriers (concrete/metal walls), Environmental barriers (rain fade on satellite, solar interference).',
              'Improving data flow: directional/high-gain antennae placement, traffic filtering, QoS flow scheduling, upgrading firmware/drivers, and reducing congestion.',
            ],
          },
          {
            heading: 'Graph theory, IoT interoperability & ML integration',
            explanation:
              'Graph theory models networks mathematically as nodes (vertices) and links (edges) to optimise reliability and speed.',
            bullets: [
              'Adjacency: which nodes are directly connected to one another.',
              'Centrality: identifying critical hub nodes (routers or key influencers) whose failure disrupts the whole network.',
              'Connectedness: ensuring redundant alternate paths so single link failures do not isolate nodes.',
              'Weighted graphs: assigning cost/latency/bandwidth weights to edges to compute shortest/fastest paths.',
              'SCADA & IoT protocols: SCADA (Supervisory Control and Data Acquisition) monitors industrial plants/grids via protocols like MQTT, CoAP, HTTP, and Zigbee; pairing IoT with Machine Learning enables predictive maintenance, medical imaging support, smart traffic lights, and automated farm irrigation.',
            ],
          },
          {
            heading: 'Access control & securing enterprise / smart home networks',
            explanation:
              'Every connected endpoint introduces an attack surface requiring layered defence.',
            bullets: [
              'Authentication & hardware trust: strong passwords, biometrics, CAPTCHA (bot prevention), Trusted Platform Module (TPM cryptographic hardware chip), and automatic security patching.',
              'Router, transmission & network hygiene: evaluating unsecured vs encrypted data transmission across infrastructure, disabling risky Universal Plug and Play (UPnP), configuring firewalls and port forwarding strictly, WPA3 Wi-Fi + strategic router positioning, VPNs for encrypted tunnelling, and automated off-site backups.',
            ],
          },
        ],
        formulas: [
          '$\\text{Transmission Time (s)} = \\frac{\\text{File Size (bits)}}{\\text{Bandwidth (bits/s)}}$',
        ],
        recall: [
          {
            question: 'Why is Edge Computing preferred over pure cloud processing in an autonomous factory SCADA network?',
            answer: 'Edge nodes process sensor telemetry locally with near-zero latency, enabling split-second safety shutoffs even if external internet connectivity drops, while reducing raw bandwidth uploaded to the cloud.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ec-cybersecurity',
    code: 'EC-11-01/03/04/06/07/09',
    title: 'Principles of cybersecurity',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Investigates the CIA triad (Confidentiality, Integrity, Availability), privacy principles, social engineering and cybercrime threats, layered hardware/software defences, quantitative risk matrices, and Australian cyber law and ethics.',
    examFocus: [
      'Always map every cybersecurity breach onto the CIA Triad (Confidentiality, Integrity, Availability) and the 4 affected elements (Data, People, Processes, Technology).',
      'Distinguish phishing (email), smishing (SMS), vishing (voice), and evil twins (rogue Wi-Fi hotspots mimicking legitimate networks).',
      'Evaluate risks using Likelihood × Impact on a Risk Matrix and justify layered controls (MFA, least privilege, encryption, 3-2-1 backups, firewalls).',
      'Cite key Australian legislation: Privacy Act 1988 (Cth) + Notifiable Data Breaches (NDB) scheme, Cybercrime Act 2001 (Cth), and Security of Critical Infrastructure Act 2018 (Cth).',
    ],
    sections: [
      {
        id: 'ec-sec-privacy',
        title: 'Understanding privacy, CIA triad & vulnerabilities',
        syllabusTag: '11.3.1 · CIA triad, privacy, social networking & breach impacts',
        summary:
          'Security protects enterprise systems across Confidentiality, Integrity, and Availability while upholding user privacy and trust.',
        points: [
          {
            heading: 'Privacy, trust & the CIA triad',
            explanation:
              'Every security breach compromises one or more core pillars of information assurance.',
            bullets: [
              'Confidentiality: ensuring data is only accessible to authorised parties (enforced via encryption, RBAC permissions, MFA).',
              'Integrity: ensuring data remains accurate, complete, and unaltered in transit or storage (verified via cryptographic hashes, digital signatures, checksums).',
              'Availability: ensuring systems and data remain reliably accessible when needed (protected via redundancy, DDoS mitigation, UPS, backups).',
              'Social networking vulnerabilities: weak account access/password reuse, oversharing (OSINT reconnaissance), hosting platform flaws, identity theft, phishing, and evil twin rogue Wi-Fi hotspots intercepting login traffic.',
              'Threat actor targets: Data (exfiltration/encryption), People (social engineering), Processes (weak onboarding/approval workflows), Technology (unpatched software/misconfigured cloud buckets).',
            ],
          },
        ],
      },
      {
        id: 'ec-sec-awareness',
        title: 'Security awareness, defences & risk management',
        syllabusTag: '11.3.2 · Threats, layered controls & cyber risk matrix',
        summary:
          'Effective cyber risk management combines technical defences with ongoing staff awareness and structured risk-matrix prioritisation.',
        points: [
          {
            heading: 'Cybercrime threats & defence-in-depth strategies',
            explanation:
              'Enterprises counter external attackers and insider mistakes with overlapping physical, network, and identity controls.',
            bullets: [
              'Threats: Hacking (unauthorised intrusion), Phishing & Smishing (fraudulent emails/SMS), Scamming (BEC invoice fraud), Bots & Botnets (compromised zombie networks launching DDoS), and Insider/employee error (clicking malicious links, misdelivery).',
              'Hardware & software controls: Isolation/network segmentation (VLANs, DMZ, air-gapping), Physical security (server cage locks, CCTV, swipe cards), Biometrics & Multi-Factor Authentication (MFA: something you know + have + are), Passwords & AES/TLS Encryption, Least-privilege permissions, 3-2-1 Backup & Disaster Recovery, Firewalls (packet filtering/stateful), and Antivirus/EDR anti-malware.',
            ],
          },
        ],
        widget: 'risk-matrix',
      },
      {
        id: 'ec-sec-law-ethics',
        title: 'Cyber law and ethics',
        syllabusTag: '11.3.3 · Breach impacts, legislation & ethical disclosure',
        summary:
          'Breaches trigger cascading financial, operational, reputational, and statutory consequences under Australian privacy and cybercrime laws.',
        points: [
          {
            heading: 'Impacts of breaches & statutory obligations',
            explanation:
              'Organisations face strict legal reporting duties and major regulatory penalties when personal data is exposed.',
            bullets: [
              'Breach impacts: Financial loss (ransom demands, remediation, share drop, fines), Reputational damage (customer churn), Operational disruption (halted manufacturing/services), Legal & regulatory action (OAIC penalties, class actions).',
              'Ethical vs malicious hacking: ethical/white-hat penetration testing operates with explicit written authorisation and responsible vulnerability disclosure.',
            ],
          },
        ],
        authorities: {
          caption: 'Key Australian Cyber & Privacy Legislation',
          items: [
            { name: 'Privacy Act 1988 (Cth) & APPs', kind: 'Legislation', summary: 'Regulates how APP entities collect, store, use, and secure personal information, including the Notifiable Data Breaches (NDB) scheme.' },
            { name: 'Cybercrime Act 2001 (Cth)', kind: 'Legislation', summary: 'Criminalises unauthorised access, modification, or impairment of computer data and electronic communications.' },
            { name: 'SOCI Act 2018 (Cth)', kind: 'Legislation', summary: 'Imposes mandatory cyber risk management and incident reporting on critical infrastructure (energy, health, banking, telecoms).' },
            { name: 'Spam Act 2003 (Cth)', kind: 'Legislation', summary: 'Prohibits unsolicited commercial electronic messages without consent and functional unsubscribe mechanisms.' },
          ],
        },
        recall: [
          {
            question: 'What must an Australian organisation do under the Notifiable Data Breaches (NDB) scheme if an eligible breach occurs?',
            answer: 'If unauthorised access or disclosure is likely to result in serious harm to individuals, the organisation must promptly notify affected individuals and the Office of the Australian Information Commissioner (OAIC).',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ec-data-science',
    code: 'EC-12-01–08/10/11',
    title: 'Data science',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Covers data types and measurement scales (nominal, ordinal, interval, ratio), structured vs unstructured datasets, Big Data (3Vs), blockchain verification, data quality/ethics/Indigenous data sovereignty, spreadsheets/dashboards, and relational SQL databases.',
    examFocus: [
      'Identify the 4 levels of measurement accurately: Nominal (categories), Ordinal (ranked order), Interval (equal intervals, arbitrary zero e.g. °C), Ratio (true zero e.g. income, weight).',
      'Explain the 3Vs of Big Data (Volume, Variety, Velocity) and distinguish data warehouses (structured, schema-on-write) from data swamps (unmanaged data lakes).',
      'Design a normalised relational database using Primary Keys (PK), Foreign Keys (FK), Data Dictionaries, and SQL (SELECT, FROM, WHERE, JOIN, ORDER BY, GROUP BY).',
      'Explain Indigenous Data Sovereignty (CARE Principles alongside FAIR) and ICIP obligations.',
    ],
    sections: [
      {
        id: 'ec-ds-collect-store',
        title: 'Collecting, storing and analysing data',
        syllabusTag: '12.1.1 · Measurement scales, Big Data, blockchain & storage',
        summary:
          'Modern enterprises collect structured and unstructured data at massive scale, requiring sound sampling, verification, and fit-for-purpose storage architectures.',
        points: [
          {
            heading: 'Data types, measurement levels & quality criteria',
            explanation:
              'Choosing valid statistical methods depends on whether data is qualitative or quantitative and its measurement scale.',
            bullets: [
              'Qualitative (categorical) vs Quantitative (discrete integers vs continuous decimals).',
              'Structured vs Unstructured: structured data fits fixed relational tables (SQL rows/columns); unstructured data lacks predefined schema (videos, emails, social posts, memes, emoticons, likes).',
              'Evaluating sources & informatics: informatics applies computational analysis to uncover deeper understanding across Relevance, Accuracy, Validity (measures what it claims), and Reliability (consistent repeatability), while watching for errors, uncertainty, sampling bias, and raw vs processed manipulation.',
            ],
          },
          {
            heading: 'Big Data, data warehousing, blockchain & storage methods',
            explanation:
              'Scale introduces major engineering and ethical trade-offs.',
            bullets: [
              'Big Data 3Vs: Volume (terabytes/petabytes), Variety (structured + unstructured streams), Velocity (real-time streaming speed).',
              'Privacy & security UI features: autofill convenience (risking sensitive exposure), public vs private connections, opt-in/opt-out checkboxes, and opaque terms of agreement.',
              'Data warehousing & data mining: centralising cleaned historical enterprise data from multiple sources to discover hidden correlations via ML—requiring safeguards against digital-footprint overreach.',
              'Blockchain: distributed, cryptographically linked immutable ledger verifying transactions without a central authority—applied to online voting, verifiable digital identities, supply-chain tracking, and tamper-evident recordkeeping.',
              'Storage evaluation: Local storage (low latency, single-point failure), Cloud storage (elastic scalability, remote access, recurring opex), Portable media (offline transport, high loss/theft risk), Data warehouses (optimised for analytical queries across historical data).',
            ],
          },
        ],
        table: {
          caption: 'Stevens’ 4 Levels of Measurement',
          headers: ['Level', 'Properties', 'Permitted Operations', 'Examples'],
          rows: [
            ['Nominal', 'Named categories; no order', 'Count / Mode', 'Postcodes, eye colour, product category'],
            ['Ordinal', 'Ordered ranks; unequal gaps', 'Median / Rank', 'Likert scale (1–5), star ratings, finishing place'],
            ['Interval', 'Equal intervals; no true zero', 'Mean / + / -', 'Temperature (°C / °F), calendar years'],
            ['Ratio', 'Equal intervals; true zero exists', 'Ratios / × / ÷', 'Revenue ($), file size (MB), age, response time'],
          ],
        },
      },
      {
        id: 'ec-ds-quality',
        title: 'Data quality, ethics & data sovereignty',
        syllabusTag: '12.1.2 · Bias, privacy, ICIP & Indigenous Data Sovereignty',
        summary:
          'High-integrity data governance addresses algorithmic bias, metadata transparency, copyright, and Indigenous Data Sovereignty.',
        points: [
          {
            heading: 'Ethical, legal & cultural responsibilities',
            explanation:
              'Poorly curated datasets create "data swamps" and perpetuate real-world discrimination.',
            bullets: [
              'Social & ethical risks: biased training sets skewing predictions, stripping context metadata, ignoring copyright/attribution, misleading timeframes or behavioural signals, educating users to raise data literacy, and weak governance creating data swamps.',
              'Indigenous Data Sovereignty: the right of Aboriginal and Torres Strait Islander Peoples to govern the collection, ownership, and application of data about their communities, lands, and resources (guided by CARE Principles: Collective benefit, Authority to control, Responsibility, Ethics).',
            ],
          },
        ],
      },
      {
        id: 'ec-ds-processing',
        title: 'Processing and presenting data (Spreadsheets & SQL)',
        syllabusTag: '12.1.3 · Dashboards, data dictionaries, relational DBs & ML',
        summary:
          'Spreadsheets enable rapid what-if modelling and pivot dashboards, while relational databases eliminate redundancy using linked tables and SQL.',
        points: [
          {
            heading: 'Spreadsheets vs Flat-File vs Relational Databases',
            explanation:
              'Relational architecture prevents update, insertion, and deletion anomalies common in flat spreadsheets.',
            bullets: [
              'Spreadsheets: multi-sheet linking, conditional formatting, data comparisons, statistical functions, what-if goal seek, pivot tables, slicers, forms/reports, and charts.',
              'Flat-file vs Relational: a flat-file stores everything in one table (causing duplicate data); a relational database splits entities into normalised tables linked via Primary Keys (unique row ID) and Foreign Keys (matching PK in another table), documented in a Data Dictionary (field name, data type, format, size, validation rules) and surfaced through user forms and reports.',
              'ML & statistical modelling: regression, classification, and clustering uncover non-obvious patterns in big data to forecast churn, demand, or fraud.',
            ],
          },
        ],
        widget: 'sql-sandbox',
        recall: [
          {
            question: 'What is the difference between a Primary Key and a Foreign Key in a relational database?',
            answer: 'A Primary Key uniquely identifies every record within its own table (never null or duplicated), whereas a Foreign Key is a field in a child table referencing the Primary Key of a parent table to link related records.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ec-data-vis',
    code: 'EC-12-01–08/10/11',
    title: 'Data visualisation',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Examines how visualisations simplify complex datasets to tell accurate stories, Online Analytical Processing (OLAP), data integrity and bias, interrogating outliers, and designing user-centred dashboards.',
    examFocus: [
      'Explain OLAP (Online Analytical Processing) operations—Slice, Dice, Roll-up, Drill-down, Pivot—for multi-dimensional analysis across data warehouses.',
      'Spot misleading visualisations and bias: truncated y-axes, cherry-picked timeframes, misleading area scaling, or ignored outliers.',
      'Select the right chart type for the data relationship (line = time trend, bar = category comparison, scatter = correlation, choropleth/map = spatial, treemap = hierarchy).',
    ],
    sections: [
      {
        id: 'ec-dv-story',
        title: 'Using data to tell a story & OLAP',
        syllabusTag: '12.2.1 · Purposes, OLAP, warehousing, integrity & bias',
        summary:
          'Data visualisation translates dense tables into immediate visual insight while demanding rigorous checks for integrity, source ownership, and bias.',
        points: [
          {
            heading: 'Purpose, OLAP & enterprise warehousing',
            explanation:
              'Visual analytics connects historical warehouse trends with live operational metrics.',
            bullets: [
              'Purposes: simplifying complex numbers, telling a clear narrative, highlighting anomalies/key findings, and supporting rapid executive decisions.',
              'OLAP (Online Analytical Processing): multi-dimensional data cube exploration allowing users to Slice (select one dimension), Dice (filter multiple dimensions), Drill-down (summary → granular detail), Roll-up (aggregate detail → summary), and Pivot (rotate axes).',
              'Data integrity & bias: verify ownership, authoritative source, validation rules, and guard against unconscious selection bias or misleading axis scaling.',
            ],
          },
        ],
      },
      {
        id: 'ec-dv-interpret-ux',
        title: 'Interpreting visualisations, UX & creation',
        syllabusTag: '12.2.2–4 · Software tools, interrogation, UX/UI & security',
        summary:
          'Effective dashboards pair appropriate analytics tools with interactive filtering, outlier awareness, accessible colour palettes, and secure data pipelines.',
        points: [
          {
            heading: 'Software tools, interrogation & UX design',
            explanation:
              'Analysts must question what is shown—and what is hidden—before drawing conclusions.',
            bullets: [
              'Tool comparison: Spreadsheets (fast internal dashboards), Presentation software (static storytelling), Analytics-as-a-Service (Power BI, Tableau, Looker—live cloud connectors), Custom software (D3.js/WebGL for bespoke interactive journalism).',
              'Interrogating data: examine aggregation level (averages can hide bimodal splits), filters applied, and outliers (genuine breakthroughs vs sensor glitches distorting means).',
              'UX/UI principles: match visual complexity to audience expertise, support live drill-down customisation, avoid colour-only encoding (use labels/shapes for colour-blind accessibility), and protect underlying data via RBAC and encrypted backups.',
            ],
          },
        ],
        table: {
          caption: 'Selecting the right chart for data stories',
          headers: ['Chart Type', 'Best Suited For', 'Watch Out For'],
          rows: [
            ['Line Chart', 'Continuous trends over time', 'Truncated y-axis exaggerating small shifts'],
            ['Bar / Column Chart', 'Comparing discrete categories', 'Non-zero baseline distorting bar ratios'],
            ['Scatter Plot', 'Correlation & outliers between 2 numeric variables', 'Confusing correlation with causation'],
            ['Pie / Donut Chart', 'Simple part-to-whole (≤ 5 slices)', 'Too many slices or 3D tilt distortion'],
            ['Heatmap / Choropleth', 'Density or geographic variation', 'Raw counts vs per-capita normalisation'],
          ],
        },
        recall: [
          {
            question: 'How does drilling down in an OLAP dashboard help an enterprise manager?',
            answer: 'Drilling down moves from a high-level summary (e.g. annual national sales) down to granular levels (state → store → product SKU → daily transactions) to pinpoint exactly where performance changed.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ec-intelligent-systems',
    code: 'EC-12-01–08/10/11',
    title: 'Intelligent systems',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Explores Decision Support Systems (DSS), rule-based vs probabilistic Expert Systems, inference engines (forward & backward chaining), intelligent hardware (sensors, actuators, biometrics, haptics), computational thinking, IoT/AI surveillance, and building smart systems.',
    examFocus: [
      'Distinguish Decision Support Systems (help humans decide structured/semi-structured/unstructured problems) from Expert Systems (emulate specialist human reasoning using Knowledge Base + Inference Engine + UI).',
      'Compare Forward Chaining (data-driven: facts → rules → conclusion) vs Backward Chaining (goal-driven: hypothesis → rules → verify facts).',
      'Explain how expert systems evolved from deterministic IF-THEN rules to probabilistic neural networks and fuzzy logic (certainty factors).',
      'Use all 4 pillars of Computational Thinking (Decomposition, Pattern Recognition, Abstraction, Algorithms) when designing smart systems.',
    ],
    sections: [
      {
        id: 'ec-is-applications',
        title: 'Systems, expert architectures & hardware',
        syllabusTag: '12.3.1 · DSS, expert systems, inference engines & hardware',
        summary:
          'Intelligent systems combine domain knowledge bases, inference engines, machine learning, and physical sensors/actuators to automate decisions and augment human judgement.',
        points: [
          {
            heading: 'Decision Support Systems & Expert Systems',
            explanation:
              'Enterprises classify decisions by predictability before choosing automated or human-assisted tools.',
            bullets: [
              'Decision types: Structured (automated, deterministic—e.g. reorder stock when qty < 50), Semi-structured (finite rules + human judgement—e.g. loan approval scoring), Unstructured (complex open-ended judgement—e.g. corporate M&A strategy).',
              'Expert system components: Knowledge Base (domain facts + IF-THEN rules / certainty factors), Inference Engine (reasoning mechanism), and User Interface (queries user and explains reasoning).',
              'Inference techniques: Forward vs Backward chaining, Truth maintenance (updating conclusions when facts change), Hypothetical reasoning (testing "what-if" scenarios), Heuristic rules-of-thumb & Fuzzy logic (degrees of truth 0.0–1.0 rather than strict binary), and Ontology classification (formal concept hierarchies).',
              'Evolution to probability, IoT & Industry 4.0: faster GPUs, vast datasets, cheaper hardware, neural networks, webometrics, IoT/IoMe, and Industry 4.0 smart manufacturing shifted systems from rigid rules to scheduling, planning, and probabilistic learning.',
            ],
          },
          {
            heading: 'Intelligent hardware, computational thinking & disruption',
            explanation:
              'Physical smart systems bridge software reasoning and real-world action.',
            bullets: [
              'Hardware: Sensors (detect light, temp, motion, moisture) → Microcontrollers (Arduino/ESP32/PLC process inputs) → Actuators & Motors (execute physical movement/valves), alongside Biometrics, Haptics, Touch and gesture, VR/AR, and Voice interfaces.',
              'Computational thinking: Decomposition (breaking big system into sub-problems), Pattern recognition (spotting recurring trends), Abstraction (hiding irrelevant detail), Algorithms (step-by-step logic/flowcharts/DFDs).',
              'Disruptive & ethical impacts: workforce automation/reskilling, algorithmic bias, deepfakes, digital distraction vs multitasking, and accountability when autonomous systems fail.',
            ],
          },
        ],
        table: {
          caption: 'Categories of organisational decision-making',
          headers: ['Decision Category', 'Characteristics', 'Supporting System'],
          rows: [
            ['Structured', 'Routine, repeatable, clear rules', 'Automated rule-based / TPS'],
            ['Semi-Structured', 'Mix of data models & human judgement', 'Decision Support System (DSS)'],
            ['Unstructured', 'Novel, ambiguous, strategic judgement', 'Executive dashboards + human expertise'],
          ],
        },
      },
      {
        id: 'ec-is-data-create',
        title: 'Data, surveillance & creating intelligent systems',
        syllabusTag: '12.3.2–3 · IoT networks, surveillance, IF-THEN rules & certainty factors',
        summary:
          'Smart networks filter relevant from surplus sensor telemetry, power large-scale monitoring/surveillance, and apply certainty-weighted IF-THEN trees.',
        points: [
          {
            heading: 'IoT infrastructure, surveillance & building smart systems',
            explanation:
              'Intelligent networks require careful filtering of surplus telemetry and clear ethical guardrails around surveillance.',
            bullets: [
              'Relevant vs surplus data: edge filtering discards redundant background sensor noise while forwarding critical anomalies for AI optimisation.',
              'Simulation, analytics & efficiency: education and training flight/medical simulators, business analytics, digital twins, supercomputers, digital assistants, autonomous vehicles, and streaming services.',
              'Surveillance applications: closed circuit television (CCTV) facial recognition, biometric scanning, customer loyalty schemes, fraud prevention, alongside malicious network sniffing and online trolling.',
              'Building expert logic: writing verified IF-THEN rule bases, assigning Certainty Factors ($CF \\in [-1, +1]$) to handle uncertainty, and evaluating predicted vs actual outcomes.',
            ],
          },
        ],
        widget: 'expert-system',
        recall: [
          {
            question: 'When is Backward Chaining preferred over Forward Chaining in an expert system?',
            answer: 'Backward chaining is preferred in diagnostic or verification tasks (e.g. medical diagnosis or troubleshooting a specific fault) where there are fewer target hypotheses than raw input facts.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ec-project',
    code: 'EC-12-06–11',
    title: 'Enterprise project',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Guides the end-to-end planning, development, implementation, and evaluation of a major enterprise computing solution—integrating Gantt charts, DFDs, development methodologies, conversion strategies, and verification/validation.',
    examFocus: [
      'Know the 5 Development Approaches (Waterfall, Agile, Prototyping, End-User, Outsourcing) and justify which suits changing vs fixed client requirements.',
      'Distinguish Verification ("Did we build the system right?" — meets specs, unit/system testing) from Validation ("Did we build the right system?" — meets real user needs, UAT).',
      'Compare the 4 System Implementation / Conversion methods (Direct, Parallel, Phased, Pilot) by risk, cost, and downtime.',
    ],
    sections: [
      {
        id: 'ec-proj-define-plan',
        title: 'Identifying, defining, researching & planning',
        syllabusTag: '12.4.1–2 · Problem definition, Gantt charts, DFDs & global teams',
        summary:
          'Successful enterprise projects begin with clear client scope, realistic scheduling, system modelling diagrams, and distributed collaboration tools.',
        points: [
          {
            heading: 'Project management tools & modern enterprise work',
            explanation:
              'Projects increasingly span remote, freelance, and offshore teams using cloud collaboration.',
            bullets: [
              'Planning tools: Gantt charts (visualising task durations, dependencies, and critical path), time/task action plans, budgets, process diaries (tracking ongoing decisions and evaluations), and online collaboration (Git, Jira, Kanban boards).',
              'Requirements & system modelling: stakeholder interviews, surveys, analytical reports, Context Diagrams & Data Flow Diagrams (DFDs—showing external entities, processes, data stores, and data flows), System Flowcharts (physical hardware/media/logic), and Decision Trees.',
              'Changing enterprise nature: remote work, freelance contractors, offshore development (24-hour follow-the-sun coding vs timezone/communication challenges), and lean start-up agility.',
            ],
          },
        ],
        flow: {
          caption: 'Enterprise Project Lifecycle',
          steps: [
            { title: '1. Identify & Define', detail: 'Problem statement, feasibility & Gantt schedule' },
            { title: '2. Research & Plan', detail: 'Interviews, DFDs, system flowcharts & budget' },
            { title: '3. Produce & Implement', detail: 'Build via Agile/Waterfall, train & convert' },
            { title: '4. Test & Evaluate', detail: 'Test data verification, validation & maintenance' },
          ],
        },
      },
      {
        id: 'ec-proj-build-test',
        title: 'Producing, implementing, testing & evaluating',
        syllabusTag: '12.4.3–4 · Development approaches, conversion & verification/validation',
        summary:
          'Selecting the right development and rollout methodology minimises operational risk while thorough test data confirms accuracy and usability.',
        points: [
          {
            heading: 'Development approaches & implementation conversion',
            explanation:
              'Teams choose development and cutover methods based on budget, deadline, and risk tolerance.',
            bullets: [
              'Implementation planning: applying design thinking, storyboards, risk analysis, hardware/software integration, and user training before rollout.',
              'Testing methodologies: unit/module testing, integration testing, volume/stress testing, and User Acceptance Testing (UAT) using normal, boundary, and erroneous test data.',
              'Verification vs Validation: Verification checks technical compliance with specifications; Validation confirms the live system solves the client’s actual business problem.',
              'Ongoing maintenance: modifying designs to improve functionality alongside corrective (bug fixes), adaptive (new OS/laws), and perfective (performance/UX enhancements) maintenance, supported by clear user and technical documentation.',
            ],
          },
        ],
        table: {
          caption: 'Development methodologies & system conversion methods',
          headers: ['Method', 'How It Works', 'Key Trade-off'],
          rows: [
            ['Waterfall (Structured)', 'Sequential stages signed off in order', 'Clear documentation; inflexible to late requirement changes'],
            ['Agile', 'Short iterative sprints with continuous client feedback', 'Highly adaptive; requires active client involvement'],
            ['Prototyping', 'Working mockup refined with users before final build', 'Clarifies UX early; risk of shipping messy prototype code'],
            ['Direct Conversion', 'Old system switched off, new on immediately', 'Lowest cost; highest risk if new system fails'],
            ['Parallel Conversion', 'Both old and new run together temporarily', 'Safest fallback; double data-entry workload & cost'],
            ['Phased Conversion', 'Roll out module-by-module over time', 'Lower risk per step; prolonged transition period'],
            ['Pilot Conversion', 'Full new system trialled in one branch/department first', 'Tests real-world bugs safely before enterprise rollout'],
          ],
        },
        recall: [
          {
            question: 'Which system conversion method should a major hospital choose for a new patient records system, and why?',
            answer: 'Parallel or Pilot conversion—Parallel keeps the legacy system active as a live safety net so zero patient data is lost during cutover, while Pilot limits any initial teething issues to a single ward before full rollout.',
          },
        ],
      },
    ],
  },
];

export const ENTERPRISE_COMPUTING_NOTES: SubjectNotes = {
  subjectId: 'enterprise-computing',
  subjectName: 'Enterprise Computing',
  code: 'EC-11/12',
  overview:
    'Complete NESA Stage 6 Enterprise Computing (2022) study notes covering Year 11 (Interactive media & UX, Networking systems & social computing, Cybersecurity) and Year 12 (Data science, Data visualisation, Intelligent systems, Enterprise project).',
  modules: ENTERPRISE_COMPUTING_NOTE_MODULES,
};
