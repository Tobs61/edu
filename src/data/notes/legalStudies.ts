import { ModuleNotes, SubjectNotes } from '../notesTypes';

export const LEGAL_STUDIES_NOTE_MODULES: ModuleNotes[] = [
  {
    moduleId: 'ls-legal-system',
    code: 'PRELIM PART I',
    title: 'The legal system',
    year: 'Year 11',
    hours: '40% of course time',
    overview:
      'Examines the nature and purpose of law, sources of contemporary Australian law (common law, statute law, the Constitution, Aboriginal and Torres Strait Islander customary law, and international law), classification of public and private law, and how law reform occurs—including the mandatory study of native title.',
    examFocus: [
      'Always distinguish the Division of Powers (ss 51, 52, 109 between Commonwealth and States) from the Separation of Powers (Chapters I–III: Legislature, Executive, Judiciary).',
      'Memorise key Native Title milestones in sequence: Terra Nullius → Mabo (No 2) (1992) → Native Title Act 1993 (Cth) → Wik (1996) → Native Title Amendment Act 1998 (Cth) → Yorta Yorta (2002).',
      'Compare Common Law systems (adversarial, precedent, judge-made law) with Civil Law systems (inquisitorial, codified statutes).',
      'Link every law reform example to the three core elements: Conditions (social values, justice concepts, technology) → Agencies (ALRC/NSWLRC, media, NGOs, parliamentary committees) → Mechanisms (courts, parliaments, UN/IGOs).',
    ],
    sections: [
      {
        id: 'ls-basic-concepts',
        title: '1. Basic legal concepts',
        syllabusTag: 'Part I.1 · Law, justice, procedural fairness & rule of law',
        summary:
          'Laws are enforceable rules made by a sovereign authority to regulate society, uphold collective values, and balance individual rights against community order.',
        points: [
          {
            heading: 'Customs, rules, laws, values and ethics',
            explanation:
              'Society relies on overlapping norms, yet only laws carry state-backed sanctions enforced uniformly across the community.',
            bullets: [
              'Customs: traditional ways of behaving developed over time within a group (enforced by social pressure).',
              'Rules: directives governing specific groups or situations (e.g. school or sports rules), enforceable only within that institution.',
              'Law: a formal system of rules imposed on all members of a community, officially recognised, binding, and enforceable by courts and police.',
              'Values and ethics: society’s moral principles of right and wrong; laws evolve to reflect changing ethics (e.g. marriage equality, criminalisation of marital rape).',
            ],
          },
          {
            heading: 'Characteristics of just laws & nature of justice',
            explanation:
              'For a law to be regarded as just, it must satisfy core standards of equality, fairness, and accessibility.',
            bullets: [
              'Just laws: treat everyone equally, reflect widely held values, are utilitarian (greatest good), redress inequalities, minimise delay, are non-retrospective, and are widely known.',
              'Equality: all people are treated equally before the law without arbitrary discrimination (formal equality), while accommodating real differences (substantive equality).',
              'Fairness: freedom from bias, dishonesty, or injustice; laws must produce equitable outcomes.',
              'Access: individuals must be able to understand their legal rights and afford/reach legal assistance and courts (e.g. Legal Aid, community legal centres).',
            ],
          },
          {
            heading: 'Procedural fairness, rule of law, anarchy & tyranny',
            explanation:
              'Procedural safeguards prevent arbitrary abuse of state power and distinguish lawful order from chaos or dictatorship.',
            bullets: [
              'Procedural fairness (natural justice): two pillars—the right to be heard (fair opportunity to present one’s case and know the allegations) and the right to an unbiased decision-maker (nemo judex in causa sua).',
              'Rule of law: no one is above the law, including lawmakers, police, and judges; laws must be clear, public, and applied consistently.',
              'Anarchy: the absence of laws and government, leading to disorder and inability to protect individual rights.',
              'Tyranny: rule by a single leader or regime holding unlimited, arbitrary power without constitutional checks or rule of law.',
            ],
          },
        ],
        keyTerms: [
          {
            term: 'Natural justice',
            definition: 'Procedural fairness requiring an impartial decision-maker and a fair hearing before an adverse decision is made.',
          },
          {
            term: 'Rule of law',
            definition: 'The principle that all citizens and government officials are equally subject to and accountable under the law.',
          },
        ],
      },
      {
        id: 'ls-sources-law',
        title: '2. Sources of contemporary Australian law',
        syllabusTag: 'Part I.2 · Common law, statute, Constitution, ATSI & international law',
        summary:
          'Australian law draws from five pillars: British-derived common law and equity, parliamentary statutes, the Australian Constitution, Aboriginal and Torres Strait Islander customary laws, and international law.',
        points: [
          {
            heading: 'Common law: Origins, equity, precedent & adversarial trial',
            explanation:
              'Common law originated in 11th-century England when travelling royal judges applied uniform customs ("common" to the realm) and recorded decisions.',
            bullets: [
              'Equity: developed by the Court of Chancery to soften the harsh rigidity of early common law through fairness and remedies such as injunctions and specific performance; today common law and equity are administered together (equity prevails in conflict).',
              'Doctrine of precedent (stare decisis): courts must follow legal principles (ratio decidendi — binding reason for decision) established by higher courts in the same hierarchy; persuasive comments are obiter dicta.',
              'Adversarial system of trial: two opposing parties present evidence and cross-examine witnesses before an impartial judge (and jury in indictable trials) who acts as a referee, unlike the European inquisitorial system where the judge investigates.',
            ],
          },
          {
            heading: 'State & Federal court hierarchy',
            explanation:
              'Courts have original jurisdiction (hearing a matter for the first time) and appellate jurisdiction (reviewing appeals from lower courts).',
            bullets: [
              'NSW Inferior/Lower Courts: Local Court (summary offences, committal hearings, civil claims up to $100k), Coroner’s Court (unexplained deaths/fires), Children’s Court (offenders under 18), Drug Court.',
              'NSW Intermediate Court: District Court (most indictable crimes except murder/treason, civil claims up to $750k, appeals from Local Court).',
              'NSW Superior Court: Supreme Court & Court of Appeal / Court of Criminal Appeal (murder, treason, unlimited civil claims, state appeals).',
              'Federal Courts: Federal Circuit and Family Court of Australia (family law, migration, bankruptcy), Federal Court of Australia (trade practices, native title, federal administrative law), High Court of Australia (final court of appeal on all state/federal law and exclusive interpreter of the Constitution).',
            ],
          },
          {
            heading: 'Statute law & delegated legislation',
            explanation:
              'Statute law (Acts of Parliament) overrides common law where any conflict exists because Parliament is the supreme law-making body.',
            bullets: [
              'Structure of Parliament: Bicameral in NSW (Legislative Assembly + Legislative Council) and Commonwealth (House of Representatives + Senate), plus the King’s representative (Governor / Governor-General).',
              'Legislative process: Cabinet/private bill drafted → First Reading → Second Reading (debate on principles) → Committee stage (clause-by-clause) → Third Reading → passed to Upper House (repeats process) → Royal Assent → proclaimed into law.',
              'Delegated legislation: laws made by non-parliamentary bodies (e.g. ministers, local councils, government departments) under an enabling Act—Regulations, Ordinances, Rules, and By-laws. Saves parliamentary time and uses specialist expertise, though carries weaker democratic scrutiny.',
            ],
          },
          {
            heading: 'The Constitution: Division & separation of powers, High Court',
            explanation:
              'The Commonwealth of Australia Constitution Act 1900 (UK) created Australia’s federal system and limits government power.',
            bullets: [
              'Division of powers: divides law-making authority between the Commonwealth and States—Exclusive powers (s 52, e.g. defence, currency, customs), Concurrent powers (s 51, shared; under s 109 federal law prevails over inconsistent state law), and Residual powers (left to States, e.g. criminal law, education, health).',
              'Separation of powers: splits federal authority across three independent arms—Legislature (Parliament makes law), Executive (Cabinet/Ministers/Police administer law), and Judiciary (Courts interpret and apply law). Crucial to prevent concentration of power and protect judicial independence (only Chapter III courts exercise judicial power: Boilermakers’ Case 1956).',
              'Role of the High Court: interprets constitutional meaning, resolves Commonwealth–State disputes (e.g. Tasmanian Dam Case 1983 expanded external affairs power s 51(xxix)), and implies rights such as freedom of political communication (Lange v ABC 1997).',
            ],
          },
          {
            heading: 'Aboriginal and Torres Strait Islander Peoples’ customary laws',
            explanation:
              'Diverse, orally transmitted legal systems practised for tens of thousands of years across hundreds of First Nations clans and language groups.',
            bullets: [
              'Characteristics: spiritual basis (Dreaming/Dreamtime), custodial relationship with land and water (no individual land ownership), kinship obligations determining rights/responsibilities, ritual and oral transmission, and sanctions (shaming, ridicule, compensation, spearing, exile) resolved through mediation and elders.',
              'Relevance to contemporary law: partial recognition via Circle Sentencing, Youth Justice Conferences, customary marriage recognition in limited contexts, and Native Title (Mabo).',
            ],
          },
          {
            heading: 'International law & state sovereignty',
            explanation:
              'Governs relationships between nation-states and international organisations, relying heavily on voluntary compliance.',
            bullets: [
              'Domestic vs International law: domestic law applies within a state and is enforced by police/courts; international law applies between states and lacks a central global police force.',
              'State sovereignty: a nation’s independent authority to govern its territory without external interference—both enables treaties (states consent to sign) and impedes enforcement (states can refuse ratification or ignore rulings).',
              'Sources: International customary law (consistent state practice accepted as law—opinio juris), Instruments—Treaties (binding bilateral/multilateral agreements) and Declarations (non-binding statements of principle, e.g. UDHR), plus legal decisions (ICJ) and academic writings.',
              'Key bodies: United Nations (Security Council, General Assembly, ICJ), Courts/Tribunals (ICJ for state disputes; ICC for individuals), IGOs (EU, ASEAN, WTO), NGOs (Amnesty International, Red Cross).',
              'Incorporation into Australian law: Australia has a dualist system—signing/ratifying a treaty does not automatically make it domestic law until Parliament passes implementing legislation (e.g. Racial Discrimination Act 1975 implementing ICERD).',
            ],
          },
        ],
        widget: 'court-hierarchy',
        flow: {
          caption: 'Parliamentary Legislative Process',
          steps: [
            { title: 'Bill Drafted', detail: 'Cabinet or private member initiates bill' },
            { title: 'Lower House', detail: '1st, 2nd Reading, Committee, 3rd Reading' },
            { title: 'Upper House', detail: 'Senate / Legislative Council scrutiny & vote' },
            { title: 'Royal Assent', detail: 'Governor-General / Governor signs into Act' },
          ],
        },
        table: {
          caption: 'Division of Powers vs Separation of Powers',
          headers: ['Concept', 'What It Divides', 'Constitutional Mechanism'],
          rows: [
            ['Division of Powers', 'Commonwealth vs State law-making areas', 'ss 51 (Concurrent), 52 (Exclusive), 109 (Federal prevails), Residual'],
            ['Separation of Powers', 'Legislature vs Executive vs Judiciary', 'Chapters I, II, III of the Constitution (independent judiciary)'],
          ],
        },
      },
      {
        id: 'ls-classification-law',
        title: '3. Classification of law',
        syllabusTag: 'Part I.3 · Public/private, court procedures & legal systems',
        summary:
          'Law is divided into public law (state vs individual) and private/civil law (individual vs individual), each operating with distinct court procedures, standards of proof, and personnel.',
        points: [
          {
            heading: 'Public law vs Private (civil) law',
            explanation:
              'Classifying an action determines which court hears the matter, who brings the case, and what remedies apply.',
            bullets: [
              'Public law: Criminal law (offences against society punished by the state), Administrative law (challenging government agency decisions via merits/judicial review), Constitutional law (validity of legislation under the Constitution).',
              'Private (civil) law: Contract law (legally binding agreements—offer, acceptance, consideration), Tort law (civil wrongs such as negligence, nuisance, trespass, defamation), Property law (real property/land and intellectual property).',
            ],
          },
          {
            heading: 'Criminal vs Civil procedures & legal personnel',
            explanation:
              'Criminal trials test guilt beyond reasonable doubt; civil trials resolve disputes on the balance of probabilities.',
            bullets: [
              'Criminal procedure: Prosecutor (Police Prosecutor or DPP) vs Defendant; burden on prosecution; standard of proof = beyond reasonable doubt; outcome = guilty/not guilty + punishment.',
              'Civil procedure: Plaintiff vs Defendant (statement of claim → defence → discovery → trial); burden on plaintiff; standard = balance of probabilities; outcome = liable/not liable + damages or injunction.',
              'Legal personnel: Magistrate (Local Court, decides guilt & sentence without jury), Judge (District/Supreme, rules on law/evidence, directs jury, passes sentence), Police Prosecutor / DPP / Crown Prosecutor, Public Defenders, Barristers (advocacy) & Solicitors (advice, preparation).',
              'Common vs Civil law systems: Common law (Australia, UK, US) uses adversarial trials and binding judicial precedent; Civil law (France, Germany, Japan) relies on comprehensive statutory codes and inquisitorial judges actively investigating facts.',
            ],
          },
        ],
        table: {
          caption: 'Criminal vs Civil court procedures',
          headers: ['Feature', 'Criminal Law', 'Civil Law'],
          rows: [
            ['Parties', 'Prosecutor (State / R) vs Defendant', 'Plaintiff vs Defendant'],
            ['Standard of Proof', 'Beyond reasonable doubt', 'Balance of probabilities'],
            ['Jury', '12 jurors (indictable trials)', 'Rare (4–6 jurors in specific defamation/civil claims)'],
            ['Outcome / Remedy', 'Conviction + sentence (fine, ICO, prison)', 'Damages (compensation) or equitable remedy (injunction)'],
          ],
        },
      },
      {
        id: 'ls-law-reform',
        title: '4. Law reform & 5. Law reform in action',
        syllabusTag: 'Part I.4–5 · Conditions, agencies, mechanisms & Native Title',
        summary:
          'Law reform keeps legal rules aligned with society through changing values, new justice concepts, and technology—illustrated mandatorily by Native Title alongside contemporary reform issues.',
        points: [
          {
            heading: 'Conditions, Agencies & Mechanisms of reform',
            explanation:
              'Reform only occurs when societal pressures trigger institutional review and binding legal change.',
            bullets: [
              'Conditions: Changing social values (e.g. recognition of same-sex marriage 2017), New concepts of justice (shift toward rehabilitation/restorative justice, abolition of capital punishment), New technology (DNA evidence, cyberbullying, AI/drones).',
              'Agencies: Law Reform Commissions (ALRC, NSWLRC—independent research and recommendations), Parliamentary committees, Media (raising public awareness and political pressure), NGOs (lobbying and advocacy).',
              'Mechanisms: Courts (developing precedent—e.g. Mabo overturning terra nullius), Parliaments (passing amending statutes—most effective mechanism), United Nations & IGOs (treaties guiding domestic reform).',
            ],
          },
          {
            heading: 'Mandatory Study A: Native Title',
            explanation:
              'Aboriginal and Torres Strait Islander land rights required overcoming the legal fiction of terra nullius through High Court activism and federal legislation.',
            bullets: [
              'Terra nullius ("land belonging to no one"): British legal fiction applied in 1788 denying Indigenous ownership and preventing native title claims (upheld in Milirrpum v Nabalco 1971).',
              'Mabo v Queensland (No 2) (1992): High Court overturned terra nullius, recognising native title where traditional connection to land was continuously maintained and not extinguished by valid government grants.',
              'Native Title Act 1993 (Cth): Federal Parliament codified Mabo, established the National Native Title Tribunal (NNTT), and provided procedures to claim native title.',
              'Wik Peoples v Queensland (1996): High Court held that pastoral leases do not automatically extinguish native title; both can coexist (pastoral rights prevail if inconsistent).',
              'Native Title Amendment Act 1998 (Cth): introduced the "10-point plan" raising registration thresholds and strengthening pastoralists’ rights.',
              'Yorta Yorta (2002): High Court ruled claimants must prove uninterrupted adherence to traditional laws since sovereignty—making claims harder for displaced groups in south-eastern Australia. Overall effectiveness: strong symbolic recognition and substantial land determinations, yet slow, costly, and strict continuity hurdles remain.',
            ],
          },
          {
            heading: 'Contemporary law reform example B (Young drivers / Sport / Animal welfare / Drug use)',
            explanation:
              'Apply the same Conditions → Agencies → Mechanisms → Effectiveness rubric to a contemporary reform area.',
            bullets: [
              'Example — Young drivers & the law: Conditions (high P-plate crash fatalities, peer distractions, speeding technology); Agencies (NSW Centre for Road Safety, media campaigns, NRMA); Mechanisms (Road Transport Legislation Amendment statutes introducing Graduated Licensing Scheme, zero BAC, mobile phone ban, passenger limits for P1 drivers); Effectiveness (substantial fall in young-driver fatalities, though enforcement and rural compliance gaps persist).',
            ],
          },
        ],
        timeline: {
          caption: 'Native Title Law Reform Timeline',
          events: [
            { date: '1788', title: 'Terra Nullius Applied', detail: 'British settlement declares land "belonging to no one", denying First Nations title.' },
            { date: '1971', title: 'Milirrpum v Nabalco', detail: 'Gove Land Rights case upholds terra nullius as precedent, prompting political activism.' },
            { date: '1992', title: 'Mabo v Queensland (No 2)', detail: 'High Court overturns terra nullius and recognises native title at common law.' },
            { date: '1993', title: 'Native Title Act 1993 (Cth)', detail: 'Federal Parliament codifies Mabo and establishes the National Native Title Tribunal.' },
            { date: '1996', title: 'Wik Peoples v Queensland', detail: 'High Court holds pastoral leases do not automatically extinguish native title.' },
            { date: '1998', title: 'Native Title Amendment Act', detail: '"10-point plan" tightens claim thresholds and expands pastoralists’ rights.' },
            { date: '2002', title: 'Yorta Yorta v Victoria', detail: 'Requires uninterrupted observance of traditional laws since sovereignty.' },
          ],
        },
        recall: [
          {
            question: 'Why did Australia require federal legislation after Mabo (No 2) (1992)?',
            answer: 'While the High Court established native title as a common law principle, Parliament was needed to create an accessible national framework, claims tribunal (NNTT), and validation rules via the Native Title Act 1993 (Cth).',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ls-individual-law',
    code: 'PRELIM PART II',
    title: 'The individual and the law',
    year: 'Year 11',
    hours: '30% of course time',
    overview:
      'Investigates individual rights and responsibilities, mechanisms for resolving disputes between individuals and against the state (legal and non-legal), and how emerging technologies challenge privacy, copyright, and enforcement.',
    examFocus: [
      'Contrast Alternative Dispute Resolution (negotiation, mediation, conciliation, arbitration) by cost, time, enforceability, and third-party role.',
      'Distinguish legal (internal review, AAT/NCAT merits review, judicial review, Ombudsman, AHRC, ICAC, Royal Commissions) vs non-legal (media, MPs, unions, NGOs) methods for challenging state decisions.',
      'Explain why technology outpaces statute law (jurisdictional borders, anonymity, rapid innovation) and evaluate recent statutory responses.',
    ],
    sections: [
      {
        id: 'ls-rights-responsibilities',
        title: '1. Your rights and responsibilities',
        syllabusTag: 'Part II.1 · Nature and interrelationship of rights & duties',
        summary:
          'Rights are legal or moral entitlements owed to individuals, whereas responsibilities are legal or moral obligations individuals owe to others and society.',
        points: [
          {
            heading: 'Types of rights & relationship with responsibilities',
            explanation:
              'Australia protects rights through a patchwork of constitutional provisions, statutes, common law, and international treaties rather than a single national Bill of Rights.',
            bullets: [
              'Types of rights: Express constitutional rights (trial by jury s 80, freedom of religion s 116, just terms compensation s 51(xxxi), right to vote s 41), Implied rights (freedom of political communication), Statutory rights (anti-discrimination, consumer guarantees), and Common law rights (presumption of innocence, right to silence).',
              'Responsibilities: Statutory duties (paying taxes, obeying criminal laws, voting, jury duty) and Moral/social duties (caring for children, environmental stewardship).',
              'Interrelationship: one person’s right creates a corresponding responsibility on others and the state (e.g. a citizen’s right to a fair trial requires the state to provide procedural fairness and legal protection; freedom of speech is balanced by defamation and hate-speech responsibilities).',
            ],
          },
        ],
      },
      {
        id: 'ls-resolving-disputes',
        title: '2. Resolving disputes',
        syllabusTag: 'Part II.2 · Police, individual ADR/courts & challenging the state',
        summary:
          'Disputes are resolved differently depending on whether the conflict is between private individuals or between an individual and a government body.',
        points: [
          {
            heading: 'Law enforcement agencies',
            explanation:
              'Police and specialist agencies investigate breaches of criminal law and maintain public order.',
            bullets: [
              'State & Territory Police (e.g. NSW Police Force): enforce state criminal law, road safety, and ADVOs under LEPRA 2002.',
              'Australian Federal Police (AFP): enforce federal criminal law (terrorism, cybercrime, drug importation, people smuggling) and international peacekeeping.',
              'Specialist agencies: Australian Border Force (ABF), ASIO (national security intelligence), Australian Criminal Intelligence Commission (ACIC), ATO.',
            ],
          },
          {
            heading: 'Resolving disputes between individuals',
            explanation:
              'Parties are encouraged to resolve civil disputes outside formal courts to save time, cost, and relationships.',
            bullets: [
              'Alternative Dispute Resolution (ADR): Negotiation (parties talk directly—cheapest, non-binding), Mediation (neutral third party facilitates communication—confidential, non-binding unless signed), Conciliation (third party actively advises solutions—used by Fair Work/AHRC), Arbitration (independent arbitrator hears evidence and makes a legally binding decision).',
              'Tribunals: e.g. NSW Civil and Administrative Tribunal (NCAT)—informal, inexpensive, fast resolution of tenancy, consumer, and strata disputes without lawyers.',
              'Courts: formal, costly, adversarial, strict rules of evidence, binding enforceable precedent (e.g. Local/District/Supreme Court civil divisions).',
            ],
          },
          {
            heading: 'Resolving disputes with the state (Non-legal & Legal)',
            explanation:
              'Citizens can challenge unfair government decisions or corruption using informal pressure or formal review institutions.',
            bullets: [
              'Non-legal methods: Media (investigative journalism exposing injustice), Members of Parliament (raising issues in Parliament or with Ministers), Trade Unions (collective industrial/WHS advocacy), Interest groups & NGOs (GetUp!, Choice, Amnesty—lobbying and public campaigns).',
              'Legal — Internal review: same government department reviews its own decision (fast and free, though perception of bias).',
              'Legal — External review (Administrative): merits review by NCAT or the Administrative Review Tribunal (ART, replacing AAT), reconsidering facts to make the "correct or preferable" decision.',
              'Legal — Judicial review: Supreme/Federal/High Court examines whether a decision was made lawfully (procedural fairness, ultra vires)—cannot remake the merits, only quash unlawful decisions.',
              'Ombudsman (NSW & Commonwealth): investigates complaints of maladministration; makes recommendations (persuasive, not binding).',
              'Statutory bodies: Australian Human Rights Commission (AHRC—conciliates discrimination complaints), Independent Commission Against Corruption (ICAC—investigates NSW public sector corruption), Royal Commissions (high-level independent public inquiries with coercive powers, e.g. Banking or Institutional Child Sexual Abuse Royal Commissions).',
            ],
          },
        ],
        table: {
          caption: 'ADR mechanisms compared',
          headers: ['Method', 'Third-Party Role', 'Binding Outcome?', 'Cost & Formality'],
          rows: [
            ['Negotiation', 'None (parties directly)', 'Only if formalised in contract', 'Lowest cost; informal'],
            ['Mediation', 'Facilitates discussion; no advice', 'Only if settlement deed signed', 'Low cost; confidential'],
            ['Conciliation', 'Suggests options & legal context', 'Usually non-binding unless agreed', 'Low–moderate; statutory use'],
            ['Arbitration', 'Hears evidence & decides outcome', 'Yes (legally binding award)', 'Moderate–high; formal'],
          ],
        },
      },
      {
        id: 'ls-technology',
        title: '3. Contemporary issue: The individual and technology',
        syllabusTag: 'Part II.3 · Impacts, legal gaps, enforcement & law reform',
        summary:
          'Digital technologies create borderless harms—cyberbullying, identity theft, surveillance, and digital piracy—that constantly test traditional territorially bound laws.',
        points: [
          {
            heading: 'Legal implications & enforcement difficulties',
            explanation:
              'Technology evolves exponentially while statutory law reform is slow and constrained by national borders.',
            bullets: [
              'Key issues: misuse of interactive technologies, cyberbullying and image-based abuse, cyberspace jurisdiction, mobile phones and location tracking, online privacy/data harvesting, state/corporate surveillance (metadata retention), genetic profiling, and copyright piracy.',
              'Difficulties enforcing rights: Anonymity and encryption hide perpetrators; cross-border jurisdiction means servers and offenders sit overseas outside Australian police reach; digital content spreads instantaneously and permanently.',
              'Law reform responses: Online Safety Act 2021 (Cth) empowering the eSafety Commissioner to order takedowns of cyberbullying/harmful content; Privacy Act 1988 (Cth) reforms and mandatory data breach notifications; Copyright Amendment (Online Infringement) laws enabling ISP site-blocking; Crimes Amendment (Intimate Images) offences in NSW. Reform improves responsiveness, yet global enforcement and rapid AI/deepfake evolution remain major challenges.',
            ],
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ls-law-in-practice',
    code: 'PRELIM PART III',
    title: 'Law in practice',
    year: 'Year 11',
    hours: '30% of course time',
    overview:
      'Applies core legal concepts to at least two real contemporary issues involving Australian citizens domestically or overseas, evaluating legal and non-legal responses against formal effectiveness criteria.',
    examFocus: [
      'Memorise the 8 NESA evaluation criteria (resource efficiency, accessibility, enforceability, responsiveness, protection of individual rights, meeting society’s needs, application of rule of law, has justice been achieved?)—they are the backbone of HSC extended responses too.',
      'Always evaluate BOTH legal responses (courts, statutes, Royal Commissions, tribunals) and non-legal responses (media, NGOs, advocacy groups).',
    ],
    sections: [
      {
        id: 'ls-evaluation-framework',
        title: 'Evaluating justice in contemporary issues',
        syllabusTag: 'Part III · Effectiveness criteria & disadvantaged groups',
        summary:
          'Law in practice tests how responsive and accessible the legal system actually is for vulnerable groups, citizens overseas, or individuals in conflict with the state.',
        points: [
          {
            heading: 'The 8 effectiveness criteria (Exam Evaluation Toolkit)',
            explanation:
              'Every Legal Studies evaluation essay should assess legal and non-legal measures explicitly against these criteria.',
            bullets: [
              'Resource efficiency: does the response avoid unnecessary financial cost and court delay?',
              'Accessibility: can ordinary or disadvantaged people afford, understand, and reach legal remedies?',
              'Enforceability: can rulings and penalties be compelled and monitored effectively?',
              'Responsiveness: did the legal system react promptly to changing social needs or crises?',
              'Protection of individual rights: are suspects’, victims’, and minorities’ fundamental rights safeguarded?',
              'Meeting society’s needs: does the outcome reflect community expectations and safety?',
              'Application of the rule of law: is power exercised transparently and equally without arbitrariness?',
              'Has justice been achieved?: balanced final judgment weighing competing interests.',
            ],
          },
          {
            heading: 'Focus areas & case-study structure',
            explanation:
              'At least two contemporary issues must be examined across groups experiencing disadvantage or landmark legal events.',
            bullets: [
              'Groups experiencing disadvantage: Aboriginal and Torres Strait Islander Peoples (e.g. over-representation in custody, Royal Commission into Aboriginal Deaths in Custody), people with mental illness/disability (diversion under Mental Health and Cognitive Impairment Forensic Provisions Act 2020 (NSW)), migrants/asylum seekers, socioeconomically disadvantaged (Legal Aid funding limits), and women (domestic violence / equal pay).',
              'Events / Individuals in conflict with the state: e.g. Australians detained abroad (consular assistance limits vs state sovereignty), wrongful convictions (e.g. Kathleen Folbigg 2023 judicial inquiry & pardon highlighting appellate/forensic reform), or public-interest whistleblowers.',
            ],
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ls-crime',
    code: 'HSC CORE I',
    title: 'Crime',
    year: 'Year 12',
    hours: '30% of course time',
    overview:
      'Investigates the entire criminal justice lifecycle—from the elements and prevention of crime, police investigation powers, trial procedures and defences, through to sentencing, young offenders, and international crime.',
    examFocus: [
      'Embed the syllabus Themes & Challenges in essays: police/prosecutorial/judicial discretion, compliance vs non-compliance, balancing rights of victims, offenders and society, and effectiveness of legal/non-legal measures.',
      'Quote key NSW legislation & cases: Crimes Act 1900 (NSW), LEPRA 2002 (NSW), Bail Act 2013 (NSW) ("unacceptable risk" + show-cause test), Evidence Act 1995 (NSW), Crimes (Sentencing Procedure) Act 1999 (NSW), Young Offenders Act 1997 (NSW).',
      'Know the exact distinction between Complete Defences (acquittal) and Partial Defences to Murder (reduces murder to manslaughter).',
      'For Young Offenders, emphasise doli incapax (10–14 rebuttable presumption), Children’s Court emphasis on rehabilitation, and YJC diversion.',
    ],
    sections: [
      {
        id: 'crime-nature',
        title: '1. The nature of crime',
        syllabusTag: 'Core I.1 · Elements, categories, parties & prevention',
        summary:
          'A crime is an act or omission against the community at large, punishable by the state, usually requiring both a guilty act and a guilty mind.',
        points: [
          {
            heading: 'Elements of crime, strict liability & causation',
            explanation:
              'To secure a conviction for most offences, the prosecution must prove both physical and mental elements beyond reasonable doubt.',
            bullets: [
              'Actus reus (guilty act): voluntary physical commission (or omission/negligence) of the prohibited act.',
              'Mens rea (guilty mind): mental state—intention (deliberate), recklessness (foreseeing risk and proceeding anyway), or criminal negligence (gross failure to exercise care).',
              'Strict liability offences: only actus reus needs proof (no mens rea required)—used for minor regulatory efficiency (e.g. speeding, selling alcohol to minors).',
              'Causation: prosecution must prove a direct causal link between the accused’s act and the resulting harm (e.g. R v Blaue 1975).',
            ],
          },
          {
            heading: 'Categories, Summary vs Indictable & Parties to a crime',
            explanation:
              'Crimes are grouped by harm caused, tried according to seriousness, and extend liability to participants.',
            bullets: [
              'Categories (7): Offences against the person (homicide, assault, sexual assault), Offences against the sovereign (treason, sedition), Economic offences (property—larceny/robbery/break-and-enter; white collar—embezzlement/insider trading/tax evasion; computer—hacking/cyberfraud), Drug offences (possession, trafficking, cultivation), Driving offences, Public order offences (offensive conduct, affray, riot), Preliminary crimes (attempts and conspiracy).',
              'Summary offences: less serious (drink driving, minor assault), heard in Local Court by a Magistrate without a jury.',
              'Indictable offences: serious crimes (murder, sexual assault, armed robbery), heard in District or Supreme Court before a Judge and jury (after a committal process).',
              'Parties to a crime: Principal in the first degree (commits the actual act), Principal in the second degree (present and assisting), Accessory before the fact (helps plan/encourage beforehand), Accessory after the fact (assists offender afterwards to evade justice).',
            ],
          },
          {
            heading: 'Factors affecting criminal behaviour & crime prevention',
            explanation:
              'Understanding root causes guides both physical deterrence and long-term social policy.',
            bullets: [
              'Factors: psychological, social (family/peer environment), economic (poverty, unemployment), genetic/substance abuse, political protest, and self-interest.',
              'Situational crime prevention: making crime harder or riskier in immediate settings (CCTV, street lighting, security tags, alcohol lockout laws).',
              'Social crime prevention: addressing underlying disadvantage (early education, youth mentorship, employment programs, mental health/rehab services).',
            ],
          },
        ],
      },
      {
        id: 'crime-investigation',
        title: '2. The criminal investigation process',
        syllabusTag: 'Core I.2 · Police powers, bail, detention & suspect rights',
        summary:
          'Governed primarily by the Law Enforcement (Powers and Responsibilities) Act 2002 (NSW) (LEPRA), investigation procedures balance effective evidence gathering against civil liberties.',
        points: [
          {
            heading: 'Police powers, reporting & gathering evidence',
            explanation:
              'Police exercise significant discretion when investigating reported offences, regulated by statutory safeguards.',
            bullets: [
              'Police powers (LEPRA): stop, search and detain on "reasonable grounds"; arrest without warrant when reasonably suspected; enter premises with warrant or in emergencies; demand ID; use reasonable force.',
              'Reporting crime: many crimes (especially sexual assault and domestic violence) go under-reported; Crime Stoppers encourages anonymous tips.',
              'Gathering evidence & technology: witness statements, crime scene preservation, DNA/forensics (Crimes (Forensic Procedures) Act 2000), CCTV, phone/digital metadata (Evidence Act 1995 excludes illegally obtained evidence unless public interest outweighs impropriety).',
              'Search, seizure & warrants: judicial warrants require sworn evidence of reasonable suspicion—protecting citizens from arbitrary police intrusion.',
            ],
          },
          {
            heading: 'Arrest, charge, bail/remand & detention/interrogation',
            explanation:
              'Strict time limits and caution rules protect suspects from coerced confessions.',
            bullets: [
              'Arrest & charge: police must inform suspect of reason for arrest; minor matters use a Court Attendance Notice (CAN) / summons instead of arrest.',
              'Bail or remand: under the Bail Act 2013 (NSW), bail assesses "unacceptable risk" (failing to appear, reoffending, endangering victims/witnesses); serious "show cause" offences shift the onus onto the accused to justify why detention is unjustified. Refusal places the accused on remand.',
              'Detention & interrogation: LEPRA limits investigative detention to 6 hours (extendable by warrant); suspects must be cautioned (right to silence—subject to qualified adverse inference in serious indictable cases where legal advice is present) and interviews electronically recorded (ERISP).',
            ],
          },
        ],
        flow: {
          caption: 'Criminal Investigation & Pre-Trial Flow',
          steps: [
            { title: 'Report / Detect', detail: 'Police exercise LEPRA powers' },
            { title: 'Investigate', detail: 'Warrants, forensics, ERISP interview' },
            { title: 'Arrest & Charge', detail: 'CAN issued or accused charged' },
            { title: 'Bail / Remand', detail: 'Bail Act 2013 unacceptable risk & show cause' },
          ],
        },
        authorities: {
          caption: 'Key Criminal Investigation Authorities',
          items: [
            { name: 'LEPRA 2002 (NSW)', kind: 'Legislation', summary: 'Codifies police powers of search, arrest, warrants, and 6-hour detention limits.' },
            { name: 'Bail Act 2013 (NSW)', kind: 'Legislation', summary: 'Applies "unacceptable risk" test and reverses onus for serious "show cause" offences.' },
          ],
        },
      },
      {
        id: 'crime-trial',
        title: '3. Criminal trial process',
        syllabusTag: 'Core I.3 · Courts, personnel, pleas, proof, defences & juries',
        summary:
          'In the adversarial trial, an impartial court tests prosecution evidence against the presumption of innocence, supported by legal representation, statutory defences, and citizen juries.',
        points: [
          {
            heading: 'Court jurisdiction, adversary system & personnel',
            explanation:
              'Trials operate across Local, District, Supreme, and appellate courts with clearly defined professional roles.',
            bullets: [
              'Jurisdiction: Local Court (summary & committals), District Court (most indictable), Supreme Court (murder/treason/manslaughter), Court of Criminal Appeal (NSWCCA), High Court.',
              'Adversary system: prosecution and defence control evidence presentation; preserves impartiality though creates unequal outcomes if one side has better lawyers.',
              'Personnel: Magistrate, Judge, Police Prosecutor (Local Court), Office of the Director of Public Prosecutions (ODPP—indictable offences), Public Defenders (salaried barristers representing Legal Aid clients).',
            ],
          },
          {
            heading: 'Pleas, charge negotiation, representation & proof',
            explanation:
              'Most criminal matters resolve before a full jury trial via guilty pleas and negotiated charges.',
            bullets: [
              'Pleas & charge negotiation (plea bargaining): accused pleads guilty (often receiving up to 25% sentencing discount for early guilty plea under NSW EAGP reforms) in exchange for dropping or downgrading charges. Saves court resources, yet critics argue it pressures innocent defendants or denies victims full accountability.',
              'Legal representation & Legal Aid: Dietrich v The Queen (1992) established that an indigent accused facing a serious trial without representation should receive a stay unless representation is arranged. Legal Aid NSW faces strict means and merit tests.',
              'Burden & standard of proof: prosecution bears the burden ("presumption of innocence") to prove guilt beyond reasonable doubt.',
              'Evidence & witnesses: real, documentary, and witness testimony (cross-examination), governed by the Evidence Act 1995 (NSW).',
            ],
          },
          {
            heading: 'Defences to criminal charges & the jury system',
            explanation:
              'Defences justify or excuse conduct—either resulting in complete acquittal or reducing murder to manslaughter.',
            bullets: [
              'Complete defences (full acquittal): Mental illness / Insanity (M’Naghten test—did not understand nature/wrongfulness of act), Automatism (involuntary act, e.g. sleepwalking), Mistake (honest & reasonable mistake of fact), Self-defence (reasonable force believed necessary), Necessity (lesser of two evils), Duress (acting under threat of death/serious harm), Consent (e.g. lawful contact sport, NOT murder).',
              'Partial defences to murder (reduces murder → manslaughter): Extreme provocation (victim’s serious indictable conduct caused loss of self-control—reformed in NSW in 2014 to stop "gay panic"/minor insults excuses) and Substantial impairment because of mental health/cognitive impairment.',
              'Juries & verdicts: 12 randomly selected citizens decide facts and deliver a verdict (unanimous, or 11–1 majority verdict allowed after 8+ hours deliberation in NSW under Jury Amendment (Verdicts) Act 2006). Reflects community standards, though risks bias, media influence, and comprehension difficulties.',
            ],
          },
        ],
        authorities: {
          caption: 'Key Trial Process Authorities',
          items: [
            { name: 'Dietrich v The Queen (1992)', kind: 'Case', summary: 'No automatic right to state-funded counsel, but serious trials should be stayed if indigent accused lacks representation.' },
            { name: 'Evidence Act 1995 (NSW)', kind: 'Legislation', summary: 'Governs admissibility, hearsay, and exclusion of improperly obtained evidence (s 138).' },
            { name: 'Jury Amendment (Verdicts) Act 2006', kind: 'Legislation', summary: 'Permits 11–1 majority verdicts after at least 8 hours deliberation in NSW criminal trials.' },
            { name: 'Crimes Act 1900 (NSW)', kind: 'Legislation', summary: 'Sets out major indictable offences and statutory defences (e.g. extreme provocation).' },
          ],
        },
        recall: [
          {
            question: 'How does a complete defence differ from a partial defence to murder?',
            answer: 'A complete defence (e.g. self-defence, mental illness, duress) results in a full acquittal, whereas a partial defence to murder (extreme provocation or substantial impairment) reduces a murder charge to manslaughter.',
          },
        ],
      },
      {
        id: 'crime-sentencing',
        title: '4. Sentencing and punishment',
        syllabusTag: 'Core I.4 · Guidelines, purposes, penalties & post-sentencing',
        summary:
          'Governed by the Crimes (Sentencing Procedure) Act 1999 (NSW), judges balance statutory limits, offender rehabilitation, victim impact, and community protection.',
        points: [
          {
            heading: 'Guidelines, purposes & sentencing factors',
            explanation:
              'Judges exercise structured discretion within maximum penalties, standard non-parole periods (SNPPs), and guideline judgments.',
            bullets: [
              '4 Purposes of punishment: Deterrence (specific—deterring this offender; general—deterring society), Retribution (just punishment proportional to harm), Rehabilitation (reforming offender to prevent reoffending), Incapacitation (protecting community by removing offender’s freedom).',
              'Aggravating factors (increase sentence): gratuitous violence, weapon use, victim vulnerability, breach of trust, prior record, hate motivation.',
              'Mitigating factors (reduce sentence): remorse, early guilty plea, good character, duress/provocation, youth, strong rehabilitation prospects.',
              'Role of the victim: Victim Impact Statements (VIS) allow victims/families to describe harm before sentencing.',
              'Appeals: offender or Crown may appeal against conviction (error of law/unsafe verdict) or sentence (manifestly excessive/inadequate).',
            ],
          },
          {
            heading: 'Penalties, alternative sentencing & post-sentencing',
            explanation:
              'Modern sentencing combines traditional imprisonment with community-based corrections, restorative justice, and post-sentence public protection.',
            bullets: [
              'Types of penalties: Caution, Criminal Infringement Notice (on-the-spot fine), No conviction recorded (s 10 dismissal / Conditional Release Order without conviction), Fine (calculated in penalty units, currently $110 in NSW), Conditional Release Order (CRO—replaced good behaviour bonds), Community Correction Order (CCO—replaced community service orders and probation), Intensive Correction Order (ICO—replaced suspended sentences, home detention, and periodic detention, served in community with strict conditions/electronic monitoring), Forfeiture of assets (proceeds of crime), Imprisonment (last resort, full-time custody), Diversionary programs (MERIT, Drug Court).',
              'Alternative sentencing: Circle Sentencing (for Indigenous offenders in Local Court involving elders and victims to improve cultural legitimacy and reduce recidivism) and Restorative Justice (facilitated victim–offender conferencing).',
              'Post-sentencing considerations: Security classification (max/med/min), Protective custody (at-risk inmates), Parole (conditional early release after non-parole period), Preventative & Continued detention (detaining high-risk sex/violent offenders past sentence expiry under Crimes (High Risk Offenders) Act 2006—controversial clash with rule of law/double punishment), Sexual Offenders Registration (Child Protection Register), and Deportation (cancelling visas of non-citizens sentenced to 12+ months under Migration Act s 501).',
            ],
          },
        ],
      },
      {
        id: 'crime-young-offenders',
        title: '5. Young offenders',
        syllabusTag: 'Core I.5 · Doli incapax, rights, Children’s Court & diversion',
        summary:
          'Recognising cognitive immaturity and high rehabilitation potential, juvenile justice prioritises diversion and welfare over punitive custody.',
        points: [
          {
            heading: 'Age of criminal responsibility & protections',
            explanation:
              'Children under 18 receive heightened legal protections during questioning, trial, and sentencing.',
            bullets: [
              'Age of criminal responsibility: under 10 cannot be charged; aged 10–13 protected by doli incapax (rebuttable presumption that child did not know the act was seriously wrong, not merely naughty—RP v The Queen 2016); 14–17 fully criminally liable though tried as juveniles.',
              'Rights when questioned/arrested: must have an adult/guardian/lawyer present during police interviews (Children (Criminal Proceedings) Act 1987); names cannot be published.',
              'Children’s Court: closed court, non-adversarial informal tone, specialist magistrate, no jury (except serious homicide/aggravated sexual assault tried in Supreme Court).',
              'Penalties & alternatives: Young Offenders Act 1997 (NSW) establishes a diversionary hierarchy—Warnings → Cautions → Youth Justice Conferences (YJC), keeping youth out of custody (control orders in Youth Justice centres are strictly a last resort).',
            ],
          },
        ],
      },
      {
        id: 'crime-international',
        title: '6. International crime',
        syllabusTag: 'Core I.6 · International community vs transnational crimes',
        summary:
          'Cross-border crimes challenge state sovereignty and require domestic legislation alongside multilateral treaties, Interpol, and the International Criminal Court.',
        points: [
          {
            heading: 'Categories, measures & limitations',
            explanation:
              'International crimes split into atrocity crimes against humanity and profit-driven cross-border offences.',
            bullets: [
              'Crimes against the international community: Genocide, War Crimes, Crimes Against Humanity, Crime of Aggression—prosecuted by the International Criminal Court (ICC, Rome Statute 1998/2002) under the principle of complementarity (ICC steps in only when domestic courts are unwilling or unable).',
              'Transnational crimes: drug trafficking, human trafficking, cybercrime, money laundering, people smuggling—crossing national borders.',
              'Domestic & international measures: Mutual Assistance in Criminal Matters Act, Extradition Act 1988, AFP international liaison network, INTERPOL, UNTOC (Palermo Convention), ICC and ad hoc tribunals (ICTY, ICTR).',
              'Limitations: state sovereignty (major powers like US, China, Russia are non-parties to the Rome Statute), lack of an independent international police force, slow costly trials, and non-extradition barriers.',
            ],
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ls-human-rights',
    code: 'HSC CORE II',
    title: 'Human rights',
    year: 'Year 12',
    hours: '20% of course time',
    overview:
      'Explores the philosophical and historical evolution of universal human rights, international and domestic mechanisms for promoting and enforcing them, the Charter of Rights debate in Australia, and a contemporary human rights issue.',
    examFocus: [
      'Trace how the 7 historical rights (slavery abolition, trade unionism, universal suffrage, universal education, self-determination, environmental rights, peace rights) evolved into the International Bill of Rights (UDHR + ICCPR + ICESCR).',
      'Evaluate state sovereignty as a double-edged sword: it enables treaty ratification, yet shields violators from binding external enforcement.',
      'Be ready to present balanced arguments FOR and AGAINST an Australian Charter of Rights.',
      'Use concrete contemporary cases/legislation (e.g. Modern Slavery Act 2018 (Cth), R v Tang 2008) for the contemporary issue.',
    ],
    sections: [
      {
        id: 'hr-nature-development',
        title: '1. Nature and development of human rights',
        syllabusTag: 'Core II.1 · Definition, 7 evolving rights & International Bill of Rights',
        summary:
          'Human rights are universal, inalienable, inherent, and indivisible entitlements belonging to every human being simply by virtue of being human.',
        points: [
          {
            heading: 'Developing recognition of human rights (7 areas)',
            explanation:
              'Human rights expanded gradually from civil/political liberties to economic, social, cultural, and collective third-generation rights.',
            bullets: [
              'Abolition of slavery: transatlantic slave trade abolished (UK Slavery Abolition Act 1833), prohibited globally under UDHR Art 4 and ICCPR Art 8 (yet modern slavery/human trafficking persists).',
              'Trade unionism & labour rights: Industrial Revolution abuses sparked unions (Trade Unions Act 1871 UK), ILO creation (1919), and UDHR Arts 23–24 (fair pay, safe conditions, right to join unions).',
              'Universal suffrage: right of all adult citizens to vote regardless of property, gender (NZ 1893, Australia 1902 for most women), or race (Indigenous Australians gained full federal vote 1962).',
              'Universal education: free, compulsory primary schooling (NSW Public Instruction Act 1880; UDHR Art 26; ICESCR Art 13).',
              'Self-determination (collective right): right of peoples to freely determine political status and pursue economic/cultural development (UN Charter Art 1, ICCPR/ICESCR Art 1, UNDRIP 2007).',
              'Environmental rights (collective/third-generation): right to a clean, healthy, sustainable environment (Stockholm 1972, Rio 1992, Paris Agreement 2015, UNGA 2022 resolution).',
              'Peace rights (collective): right of peoples to live free from armed aggression (UN Charter 1945, UN Declaration on the Right of Peoples to Peace 1984).',
            ],
          },
          {
            heading: 'Formal statements (International Bill of Rights)',
            explanation:
              'Adopted post-WWII to prevent future atrocities and codify universal standards.',
            bullets: [
              'Universal Declaration of Human Rights (UDHR, 1948): non-binding "soft law" declaration of 30 articles setting the moral benchmark; widely accepted as customary international law.',
              'International Covenant on Civil and Political Rights (ICCPR, 1966 / in force 1976): binding "hard law" treaty protecting first-generation rights (life, free speech, fair trial, no torture, voting).',
              'International Covenant on Economic, Social and Cultural Rights (ICESCR, 1966 / in force 1976): binding "hard law" treaty protecting second-generation rights (education, health, work, adequate standard of living).',
            ],
          },
        ],
        timeline: {
          caption: 'Evolution of International Human Rights Instruments',
          events: [
            { date: '1945', title: 'UN Charter', detail: 'Commits member states to promoting human rights and fundamental freedoms.' },
            { date: '1948', title: 'UDHR Adopted', detail: '30-article foundational soft-law declaration establishing universal human rights standards.' },
            { date: '1966', title: 'ICCPR & ICESCR Signed', detail: 'Translates UDHR principles into two legally binding international covenants.' },
            { date: '1976', title: 'Covenants Enter Force', detail: 'Creates the International Bill of Rights alongside the UDHR.' },
            { date: '2007', title: 'UNDRIP Adopted', detail: 'Affirms collective self-determination, land, and cultural rights of Indigenous peoples.' },
          ],
        },
      },
      {
        id: 'hr-promoting-enforcing',
        title: '2. Promoting and enforcing human rights',
        syllabusTag: 'Core II.2 · International & Australian mechanisms + Charter debate',
        summary:
          'Promotion and enforcement rely on treaties, UN bodies, courts, NGOs, and media globally, and on constitutional, statutory, and common law protections domestically.',
        points: [
          {
            heading: 'International community: Sovereignty, UN, IGOs, Courts, NGOs & Media',
            explanation:
              'International enforcement is constrained by state sovereignty, making moral persuasion and domestic implementation crucial.',
            bullets: [
              'State sovereignty: protects nations from foreign interference, yet allows abusive states to refuse treaty ratification or block UN scrutiny.',
              'United Nations: UNGA, UN Security Council (binding sanctions/peacekeeping, weakened by P5 veto), Office of the High Commissioner for Human Rights (OHCHR), and UN Human Rights Council (Universal Periodic Review).',
              'IGOs: Commonwealth of Nations, African Union, European Union (strong regional enforcement via European Court of Human Rights).',
              'Courts, tribunals & statutory authorities: ICJ (advisory/state disputes—e.g. Israel West Bank wall advisory opinion), ICC (prosecutes individuals for genocide/war crimes), UN Human Rights Committee (hears individual complaints under ICCPR Optional Protocol—e.g. Toonen v Australia 1994 leading to decriminalisation of homosexuality in Tasmania).',
              'NGOs & Media: Amnesty International, Human Rights Watch, ICRC name-and-shame violators and lobby governments; free media investigates and mobilises public opinion.',
            ],
          },
          {
            heading: 'In Australia: Incorporation, Constitution, Statute, Common law & Charter of Rights',
            explanation:
              'Australia’s dualist system requires parliamentary statutes to give domestic force to ratified treaties.',
            bullets: [
              'Constitution: Division of powers (external affairs power s 51(xxix) lets Commonwealth legislate treaties); Separation of powers (protects independent judiciary); limited Express rights (ss 41, 51(xxxi), 80, 116, 117) and Implied freedom of political communication (Lange v ABC).',
              'Statute law (primary protector): Racial Discrimination Act 1975, Sex Discrimination Act 1984, Disability Discrimination Act 1992, Age Discrimination Act 2004, Australian Human Rights Commission Act 1986, Modern Slavery Act 2018.',
              'Common law: presumption of innocence, right to silence, natural justice, Mabo native title—yet vulnerable to being overridden by explicit parliamentary statutes.',
              'Courts & tribunals: High Court (constitutional review), AHRC (conciliation & inquiry reports—cannot issue binding orders), ACT/Vic/Qld have statutory Human Rights Charters.',
              'Charter of Rights debate — FOR: addresses gaps in common law/statute, protects marginalised minorities, aligns Australia with comparable democracies, educates public. AGAINST: existing common law/statute works well, transfers excessive power from elected Parliament to unelected judges, rigid rights quickly date, creates expensive litigation.',
            ],
          },
        ],
      },
      {
        id: 'hr-contemporary-issue',
        title: '3. Contemporary human rights issue',
        syllabusTag: 'Core II.3 · Investigation framework (e.g. Human trafficking & slavery)',
        summary:
          'Evaluating a contemporary issue demonstrates the gap between formal international declarations and practical domestic enforcement.',
        points: [
          {
            heading: 'Case model: Human trafficking and modern slavery',
            explanation:
              'Syllabus issue options include genocide, treatment of refugees and asylum seekers, child soldiers, abuse of children, torture, capital punishment, arbitrary detention, religious discrimination, discrimination against women, exploitation of workers, limitations on free speech, or human trafficking and slavery—illustrated below via modern slavery.',
            bullets: [
              'Legal responses (International): UN Protocol to Prevent, Suppress and Punish Trafficking in Persons (Palermo Protocol 2000), ILO Forced Labour Convention.',
              'Legal responses (Domestic): Criminal Code Act 1995 (Cth) Divisions 270–271 criminalising slavery, sexual servitude, and forced marriage (e.g. R v Tang 2008—first High Court slavery conviction); Modern Slavery Act 2018 (Cth) requiring large businesses (>$100m revenue) to publish annual supply-chain Modern Slavery Statements.',
              'Non-legal responses: Anti-Slavery Australia, Walk Free Foundation (Global Slavery Index), International Justice Mission, investigative media.',
              'Effectiveness evaluation: Strong criminalisation and corporate transparency laws raise awareness, yet under-reporting by fearful/undocumented victims, lack of penalties in the 2018 reporting regime (until ongoing reform), and weak enforcement in source countries limit full eradication.',
            ],
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ls-options',
    code: 'HSC PART III',
    title: 'Options (Choose Two)',
    year: 'Year 12',
    hours: '25% each (50% total)',
    overview:
      'Comprehensive notes for all seven HSC Part III Options—Consumers, Global environmental protection, Family, Indigenous peoples, Shelter, Workplace, and World order—covering nature, legal/non-legal responses, and all mandatory contemporary issues.',
    examFocus: [
      'In the HSC exam, answer ONLY the TWO Options you studied in depth (worth 25 marks each = 50 marks).',
      'Always weave in the 5 Option Themes & Challenges: cooperation vs conflict, compliance/non-compliance, changing values/ethics, law reform, and effectiveness of legal & non-legal responses.',
      'Support every paragraph with specific legislation, cases, media/NGO examples, and explicit judgment against the 8 effectiveness criteria.',
    ],
    sections: [
      {
        id: 'opt-consumers',
        title: 'Option 1: Consumers',
        syllabusTag: 'Option 1 · Consumer protection, remedies & 4 contemporary issues',
        summary:
          'Covers how contract law, tort negligence, and the Australian Consumer Law (ACL) protect buyers from unfair practices, plus credit, product certification, marketing innovations, and technology.',
        points: [
          {
            heading: '1. Nature of consumer law',
            explanation:
              'Moved from caveat emptor ("buyer beware") to comprehensive statutory protections addressing unequal bargaining power.',
            bullets: [
              'Contracts: Simple vs formal; essential elements (intention, offer, acceptance, consideration, capacity, genuine consent); express vs implied terms; exclusion clauses (construed narrowly against drafter; cannot exclude ACL guarantees).',
              'Statutory standards (Australian Consumer Law — Schedule 2 of Competition and Consumer Act 2010 (Cth)): consumer guarantees of acceptable quality, fit for purpose, match description, and due care/skill for services.',
              'Unjust contracts: common law (undue influence, unconscionability—Commercial Bank of Australia v Amadio 1983) and statutory (Contracts Review Act 1980 (NSW), ACL unfair contract terms).',
              'Negligence: manufacturer owes duty of care to end consumers (Donoghue v Stevenson 1932; Grant v Australian Knitting Mills 1936).',
              'Marketing, advertising & occupational licensing: ACL bans misleading/deceptive conduct, bait advertising, and unconscionable conduct; Ad Standards handles self-regulation; occupational licensing (builders, real estate agents, mechanics) ensures competence.',
            ],
          },
          {
            heading: '2. Consumer redress and remedies',
            explanation:
              'Consumers pursue remedies from self-help up to regulator penalties and tribunal/court orders.',
            bullets: [
              'Self-help & awareness: contacting business directly for repair, replacement, or refund.',
              'State & Federal organisations: NSW Fair Trading, ACCC, ASIC (financial consumers).',
              'Industry, Tribunals & Courts: Ombudsman schemes (AFCA, TIO), NCAT (cheap, accessible up to $100k), Federal/State Courts.',
              'NGOs & Media: Choice magazine, media consumer watchdogs (e.g. ABC Checkout), naming and shaming poor conduct.',
              'Remedies: Individual (refund, repair, replacement, damages, rescission) and Society (fines, injunctions, corrective advertising, product recalls).',
            ],
          },
          {
            heading: '3. Contemporary issues (4 mandatory issues)',
            explanation:
              'Four areas testing how well consumer law adapts to commercial complexity.',
            bullets: [
              'Credit: National Consumer Credit Protection Act 2009 (Cth) requires responsible lending; Buy Now Pay Later (BNPL) reforms closing regulatory gaps.',
              'Product certification: mandatory safety standards (ACCC recalls, e.g. Takata airbags) vs voluntary marks (Heart Foundation tick, Australian Made)—risk of misleading "greenwashing" logos.',
              'Marketing innovations: influencer undisclosed sponsorships, personalised algorithmic pricing, subscription traps, and drip pricing.',
              'Technology: e-commerce cross-border scams, clickwrap unfair terms, data harvesting; ACCC Digital Platforms Inquiry driving reform.',
            ],
          },
        ],
      },
      {
        id: 'opt-environment',
        title: 'Option 2: Global environmental protection',
        syllabusTag: 'Option 2 · ESD principles, responses & 4 contemporary issues',
        summary:
          'Examines international and Australian environmental governance, Ecologically Sustainable Development (ESD), and tensions between resource extraction and planetary protection.',
        points: [
          {
            heading: '1. Nature of global environmental protection & ESD',
            explanation:
              'Transboundary harm (climate change, ocean plastics, ozone depletion) requires cooperative international law.',
            bullets: [
              'Ecologically Sustainable Development (ESD) — 4 core principles: Biodiversity conservation, Intergenerational equity (preserving environment for future generations), Intragenerational equity (fair access for all people today, North vs South), and Precautionary principle (lack of full scientific certainty must not postpone action against serious/irreversible harm).',
            ],
          },
          {
            heading: '2. Responses to global environmental protection',
            explanation:
              'State sovereignty limits binding global action, while Australia’s federal constitution splits environmental authority.',
            bullets: [
              'Sovereignty & UN: UNEP, UNFCCC (COP summits), Montreal Protocol 1987 (highly effective phasing out CFCs), Kyoto Protocol 1997, Paris Agreement 2015 (nationally determined contributions, non-binding targets).',
              'Courts, IGOs, NGOs & Media: ICJ (Whaling in the Antarctic: Australia v Japan 2014), Greenpeace, WWF, Extinction Rebellion, documentary media.',
              'Australia’s federal structure: States hold primary land/water powers (residual), while Commonwealth uses External Affairs power (s 51(xxix)) and EPBC Act 1999 (Cth) for matters of national environmental significance (Tasmanian Dam Case 1983).',
            ],
          },
          {
            heading: '3. Contemporary issues (4 mandatory issues)',
            explanation:
              'Evaluate effectiveness across the four mandatory environmental challenges.',
            bullets: [
              'Global threats: climate change, biodiversity loss, marine pollution.',
              'Conflict between resource demand & protection: coal/gas approvals, deforestation, deep-sea mining vs Net Zero targets.',
              'Australia’s responses: Safeguard Mechanism reforms, Net Zero 2050 legislation, Murray-Darling Basin Plan—criticised for fossil fuel subsidies alongside renewable investment.',
              'Barriers to international response: state sovereignty, economic self-interest (developing vs developed nations), non-binding soft law, enforcement gaps.',
            ],
          },
        ],
      },
      {
        id: 'opt-family',
        title: 'Option 3: Family',
        syllabusTag: 'Option 3 · Marriage, separation, DV & 4 contemporary issues',
        summary:
          'Investigates legal definitions of family, marriage and de facto rights, parenting and property division upon separation, domestic violence protection, and modern family law reforms.',
        points: [
          {
            heading: '1. Nature of family law',
            explanation:
              'Family law balances private autonomy with state protection of vulnerable spouses and children.',
            bullets: [
              'Federal vs State jurisdiction: Commonwealth (Family Law Act 1975 (Cth)) covers marriage, divorce, parenting, and de facto property/maintenance; States retain adoption, surrogacy, child protection, and domestic violence orders (though ADVOs are now nationally recognised).',
              'Legal requirements of valid marriage (Marriage Act 1961 (Cth)): union of two people to the exclusion of all others, voluntarily entered for life; marriageable age (18+, or 16–17 with exceptional court order); not within prohibited degrees; valid notice & ceremony (Hyde v Hyde evolution → Marriage Amendment (Definition and Religious Freedoms) Act 2017).',
              'Alternative relationships: de facto (including same-sex, living together 2+ years or child/substantial contribution), Aboriginal customary marriages (recognised for limited purposes), single-parent and blended families.',
              'Rights/obligations of parents & children: CROC principles ("best interests of the child"), parental responsibility until 18, Education Act duties, Adoption Act 2000 (NSW).',
            ],
          },
          {
            heading: '2. Responses to problems in family relationships',
            explanation:
              'No-fault divorce, compulsory mediation, and protective orders aim to minimise trauma and litigation.',
            bullets: [
              'Divorce: Family Law Act 1975 introduced "no-fault" divorce—sole ground is irretrievable breakdown proven by 12 months separation (with kiss-and-make-up clause).',
              'Consequences — Children & Property: Parenting plans/consent orders; Family Law Amendment Act 2023 abolished the presumption of equal shared parental responsibility, refocusing strictly on safety and best interests of the child. Property division follows a 4-step process (asset pool → financial & non-financial/homemaker contributions → future needs s 75(2) → just and equitable).',
              'Domestic violence: Apprehended Domestic Violence Orders (ADVOs) under Crimes (Domestic and Personal Violence) Act 2007 (NSW)—quick, lower civil burden of proof, yet breaching an ADVO is a criminal offence. National Domestic Violence Order Scheme enables cross-border enforcement; coercive control criminalised in NSW (2024).',
              'Courts, ADR, NGOs & Media: Federal Circuit and Family Court of Australia (FCFCOA), Family Dispute Resolution (FDR—compulsory before parenting litigation unless DV/urgency), Women’s Legal Service, White Ribbon, Rosie Batty advocacy.',
            ],
          },
          {
            heading: '3. Contemporary issues (4 mandatory issues)',
            explanation:
              'Examine law reform effectiveness across four evolving family areas.',
            bullets: [
              'Recognition of same-sex relationships: Property (Relationships) Amendment 1999 (NSW), Family Law Amendment (De Facto Financial Matters) 2008 (Cth), Marriage Amendment Act 2017 (Cth).',
              'Changing nature of parental responsibility: shift from "parental rights" to "parental responsibilities", 2006 shared-care reforms vs 2011 family-violence focus vs 2023 safety-centred amendments.',
              'Surrogacy & birth technologies: Surrogacy Act 2010 (NSW) allows altruistic surrogacy (parentage orders) while criminalising commercial surrogacy—creating tensions with overseas commercial arrangements.',
              'Care & protection of children: Children and Young Persons (Care and Protection) Act 1998 (NSW), mandatory reporting, FACS/DCJ resourcing challenges.',
            ],
          },
        ],
      },
      {
        id: 'opt-indigenous',
        title: 'Option 4: Indigenous peoples',
        syllabusTag: 'Option 4 · Self-determination, responses & 4 contemporary issues',
        summary:
          'Investigates legal recognition and global struggles of Indigenous peoples—focused on UNDRIP, sovereignty, federalism, and cultural, land, resource, and intellectual property rights.',
        points: [
          {
            heading: '1. Nature of the law and indigenous peoples',
            explanation:
              'Indigenous peoples share historical continuity with pre-colonial societies, distinct cultures, and enduring vulnerability to dispossession.',
            bullets: [
              'Loss of rights: colonisation, forced assimilation, stolen generations, denial of citizenship, and extinguishment of land/language.',
              'Legal recognition & self-determination: intrinsic collective right to govern own political, social, cultural, and economic futures (ICCPR Art 1; UNDRIP Art 3).',
            ],
          },
          {
            heading: '2. Responses to indigenous peoples',
            explanation:
              'Non-binding international declarations contrast with domestic constitutional and statutory limits.',
            bullets: [
              'State sovereignty & UN: UN Declaration on the Rights of Indigenous Peoples (UNDRIP, 2007—non-binding soft law endorsed by Australia in 2009); ILO Convention 169 (binding, not ratified by Australia); UN Permanent Forum on Indigenous Issues.',
              'Courts, IGOs, NGOs & Media: domestic landmark rulings (Mabo, Lovelace v Canada before UNHRC); Survival International, Reconciliation Australia; Indigenous media (NITV).',
              'Australia’s federal structure: 1967 Referendum granted Commonwealth concurrent race power (s 51(xxvi)) to legislate for Indigenous peoples, yet state/federal responsibility splits create policy overlap and inconsistent outcomes; 2023 Voice to Parliament referendum rejected.',
            ],
          },
          {
            heading: '3. Contemporary issues (4 mandatory issues)',
            explanation:
              'Assess protection gaps across four core Indigenous rights domains.',
            bullets: [
              'Loss of cultural rights including language: Aboriginal Languages Act 2017 (NSW) vs rapid language extinction.',
              'Land rights: Native Title Act 1993 (Cth), Aboriginal Land Rights Act 1983 (NSW)—high proof burdens vs successful Indigenous Land Use Agreements (ILUAs).',
              'Legal rights to natural resources: Indigenous Protected Areas, water rights exclusion, Juukan Gorge destruction (2020) exposing weak heritage laws.',
              'Intellectual property rights: Western IP law protects individual time-limited ownership rather than communal, timeless Indigenous Cultural and Intellectual Property (ICIP)—e.g. Milpurrurru v Indofurn (1994) "Carpets Case" vs ongoing misappropriation.',
            ],
          },
        ],
      },
      {
        id: 'opt-shelter',
        title: 'Option 5: Shelter',
        syllabusTag: 'Option 5 · Purchasing, leasing, remedies & 4 contemporary issues',
        summary:
          'Examines the right to shelter, legal mechanisms for buying and renting property, protection for vulnerable tenants and boarders, and contemporary crises in affordability and homelessness.',
        points: [
          {
            heading: '1. Nature of shelter',
            explanation:
              'Recognised internationally as a basic human right (UDHR Art 25, ICESCR Art 11), though not constitutionally enforceable in Australia.',
            bullets: [
              'Obligation to provide shelter: states manage residential tenancy, planning, and public housing; Commonwealth funds rental assistance, homelessness agreements, and housing supply schemes.',
              'Types of shelter: separate dwellings (Torrens title), shared/strata title, community title, social/public housing, boarding houses, retirement villages, and informal squats.',
            ],
          },
          {
            heading: '2. Legal protection & remedies',
            explanation:
              'Distinct legal rules regulate buying real estate, renting, and resolving landlord–tenant disputes.',
            bullets: [
              'Purchasing: Private treaty (5-business-day cooling-off period in NSW) vs Auction (no cooling-off; legally binding on fall of hammer); Torrens Title system (indefeasible state-guaranteed register under Real Property Act 1900 (NSW)); finance (mortgages regulated by NCCP Act); buyer protections against gazumping/misleading info.',
              'Leasing: Residential Tenancies Act 2010 (NSW)—written standard agreements, bond held by Rental Bond Board, notice periods, repairs, and recent reforms banning "no-grounds" evictions; Boarding Houses Act 2012 (NSW) protecting boarders/lodgers.',
              'Other shelter: Retirement Villages Act 1999, Residential (Land Lease) Communities Act 2013, adverse possession/squatting.',
              'Dispute resolution: Fair Trading mediation, NCAT Consumer and Commercial Division (cheap, accessible), Courts, Tenants’ Union NSW, NGOs (Mission Australia, Homelessness NSW).',
            ],
          },
          {
            heading: '3. Contemporary issues (4 mandatory issues)',
            explanation:
              'Evaluate legal/non-legal responses across four systemic housing pressures.',
            bullets: [
              'Affordability: rising house prices/rents vs wages; negative gearing, stamp duty vs land tax, Housing Australia Future Fund.',
              'Discrimination: Anti-Discrimination Act 1977 (NSW) prohibits refusal based on race, sex, disability, or family status—yet hidden rental-application discrimination remains hard to prove.',
              'Homelessness: criminalisation of rough sleeping vs Specialist Homelessness Services and Housing First models.',
              'Social housing: public, community, and cooperative housing—severe waiting lists (10+ years in high-demand areas) reflecting chronic underfunding.',
            ],
          },
        ],
      },
      {
        id: 'opt-workplace',
        title: 'Option 6: Workplace',
        syllabusTag: 'Option 6 · Contracts, IR framework & 4 contemporary issues',
        summary:
          'Covers the shift from laissez-faire common law to Australia’s federal Fair Work system, contracts of/for service, dispute resolution, wage setting, and four critical workplace issues.',
        points: [
          {
            heading: '1. Nature of workplace law',
            explanation:
              'Balances managerial prerogative and business flexibility against worker safety nets.',
            bullets: [
              'Contracts: Contract of service (employee—control test, PAYG tax, super, NES protection) vs Contract for services (independent contractor—ABN, invoices, bears own risk; sham contracting is illegal under Fair Work Act 2009). Express vs implied common law terms (employer: pay wages, safe system; employee: obey lawful orders, fidelity).',
              'Awards, agreements & statutory conditions: 11 National Employment Standards (NES), Modern Awards (industry minimums), Enterprise Agreements (must pass BOOT test).',
            ],
          },
          {
            heading: '2. Regulation of the workplace',
            explanation:
              'A national industrial relations system governs most private-sector employees through collective bargaining, statutory regulators, and tribunals.',
            bullets: [
              'State & Federal framework: NSW referred private-sector IR powers to Commonwealth (Fair Work Act 2009 (Cth)); NSW Industrial Relations Act 1996 retains NSW public-sector/local-government coverage.',
              'Dispute resolution: negotiation → mediation/grievance procedures → Fair Work Commission (conciliation then binding arbitration); protected industrial action only during enterprise bargaining.',
              'Key bodies: FWC, Fair Work Ombudsman (FWO), Trade Unions (ACTU), Employer Associations (Ai Group, ACCI), NGOs, Media.',
              'Remuneration: Annual Wage Review by FWC Expert Panel, award penalty rates, "Same Job, Same Pay" labour-hire closing loopholes (2023/2024).',
            ],
          },
          {
            heading: '3. Contemporary issues (4 mandatory issues)',
            explanation:
              'Assess effectiveness of workplace protections across four core challenges.',
            bullets: [
              'Discrimination: Anti-Discrimination Act 1977 (NSW), Fair Work Act General Protections, Respect@Work positive duty to prevent sexual harassment.',
              'Safety: Work Health and Safety Act 2011 (NSW)—primary duty of care on PCBUs, industrial manslaughter laws (2024), SafeWork NSW, Workers Compensation.',
              'Termination of employment: unfair dismissal (harsh, unjust or unreasonable—Small Business Fair Dismissal Code gives 12-month qualifying period vs 6 months), unlawful termination, redundancy pay.',
              'Leave: NES annual, personal/carer’s, 10 days paid family and domestic violence leave (2023), long service leave, Right to Disconnect (2024).',
            ],
          },
        ],
      },
      {
        id: 'opt-world-order',
        title: 'Option 7: World order',
        syllabusTag: 'Option 7 · Conflict, UN/R2P, responses & 4 contemporary issues',
        summary:
          'Investigates international mechanisms for maintaining peace, resolving inter-state and intra-state conflicts, regulating warfare, and addressing the tension between state sovereignty and global security.',
        points: [
          {
            heading: '1. Nature of world order',
            explanation:
              'World order refers to the balance of power and rules governing peaceful relations among nation-states in an interdependent world.',
            bullets: [
              'Evolution: Peace of Westphalia (1648 — birth of state sovereignty) → League of Nations (1919 — failed without enforcement) → United Nations Charter (1945 — outlawing aggressive force under Art 2(4) except self-defence Art 51 or Security Council Ch VII authorisation).',
              'Nature of conflict: Inter-state (war between sovereign nations, e.g. Russia–Ukraine) vs Intra-state (civil wars, ethnic/religious conflict, terrorism, failed states—now the majority of conflicts).',
              'Resource conflict: competition over oil, water, rare-earth minerals, and arable land frequently drives armed conflict.',
            ],
          },
          {
            heading: '2. Responses to world order',
            explanation:
              'Diplomatic persuasion and multilateral institutions compete with power politics and the UN Security Council veto.',
            bullets: [
              'State sovereignty: grants states legal equality yet lets aggressors block intervention.',
              'United Nations: Security Council (5 permanent veto powers: US, UK, France, Russia, China—veto frequently paralyses action in Syria, Gaza, Ukraine), UN General Assembly (Uniting for Peace), Peacekeeping operations.',
              'Instruments, Courts & IGOs: Geneva Conventions (1949), Nuclear Non-Proliferation Treaty (NPT), ICJ (state disputes), ICC (war crimes), NATO, ASEAN, EU.',
              'Australia, NGOs & Media: Australia participates in UN peacekeeping, ANZUS/AUKUS/Quad alliances, and foreign aid; NGOs (ICRC, International Crisis Group) provide relief and early warning; Media shapes global public opinion (e.g. CNN effect).',
              'Negotiation, persuasion & use of force: diplomatic sanctions and dialogue are preferred before Chapter VII military enforcement.',
            ],
          },
          {
            heading: '3. Contemporary issues (4 mandatory issues)',
            explanation:
              'Evaluate global success and failure across the four mandatory world order issues.',
            bullets: [
              'Responsibility to Protect (R2P, 2005): three-pillar doctrine—state protects own population → international community assists → timely decisive collective action (including force) if state manifestly fails to stop genocide/war crimes/ethnic cleansing (applied in Libya 2011, yet paralysed in Syria/Myanmar).',
              'Regional & global threats: nuclear proliferation (North Korea, Iran), cyber warfare, climate-driven displacement, Ukraine and Middle East conflicts.',
              'Success of global cooperation: effective in peacekeeping stabilisation (e.g. Timor-Leste INTERFET 1999) and treaties like Ottawa Landmines Treaty, yet undermined by P5 rivalry.',
              'Rules regarding conduct of hostilities (International Humanitarian Law): Geneva Conventions distinguish combatants from civilians, prohibit torture/chemical weapons, and require proportionality—heavily strained by asymmetric/urban warfare.',
            ],
          },
        ],
      },
    ],
  },
];

export const LEGAL_STUDIES_NOTES: SubjectNotes = {
  subjectId: 'legal-studies',
  subjectName: 'Legal Studies',
  code: 'LEG-11/12',
  overview:
    'Complete NESA Stage 6 Legal Studies study notes covering Preliminary Parts I–III (The legal system, The individual and the law, Law in practice), HSC Core I & II (Crime, Human rights), and all seven HSC Part III Options.',
  modules: LEGAL_STUDIES_NOTE_MODULES,
};
