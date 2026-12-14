import { ModuleNotes, SubjectNotes } from '../notesTypes';

export const BUSINESS_STUDIES_NOTE_MODULES: ModuleNotes[] = [
  {
    moduleId: 'bs-nature',
    code: 'PRELIM 9.1',
    title: 'Nature of business',
    year: 'Year 11',
    hours: '24 hrs (20%)',
    overview:
      'Explores why businesses exist, how they are classified by size, reach, industry sector and legal structure, the external and internal influences shaping their decisions, and how managers respond across the business life cycle.',
    examFocus: [
      'Be ready to justify the most appropriate legal structure (sole trader, partnership, Pty Ltd, Ltd) based on size, desired ownership/control, and finance needs.',
      'Distinguish between unlimited liability (unincorporated) and limited liability (incorporated separate legal entity).',
      'Link external influences (especially economic, legal, technological and social) directly to business growth in tertiary, quaternary and quinary sectors.',
      'Explain strategies for each stage of the business life cycle and distinguish voluntary vs involuntary cessation (liquidation, receivership, bankruptcy).',
    ],
    sections: [
      {
        id: 'role-of-business',
        title: 'Role of business',
        syllabusTag: '9.1.1 · The nature of a business',
        summary:
          'A business is the organised effort of individuals to produce and sell, for a profit, the products (goods and services) that satisfy individuals’ needs and wants.',
        points: [
          {
            heading: 'Producing goods and services',
            explanation:
              'Businesses combine inputs (raw materials, labour, capital, enterprise) through production to create tangible goods (e.g. smartphones, bread) or intangible services (e.g. accounting, haircuts) that add value for customers.',
            bullets: [
              'Finished product: a good or service ready for customers to buy and use.',
              'Value adding: transforming inputs so the final output is worth more than the sum of its raw inputs.',
            ],
          },
          {
            heading: 'Socio-economic roles of business',
            explanation:
              'Beyond generating profit for owners, businesses drive national living standards through seven interconnected contributions.',
            bullets: [
              'Profit: the return (sales revenue minus operating expenses) that rewards owners for taking financial risk and funds reinvestment.',
              'Employment: businesses employ the majority of the Australian labour force, reducing unemployment and building workforce skills.',
              'Incomes: employees receive wages/salaries, shareholders receive dividends, and lenders receive interest—fueling household spending.',
              'Choice: competition encourages businesses to offer varied features, quality levels, and price points.',
              'Innovation: research and development (R&D) creates new products or improves production methods (e.g. online banking, electric vehicles).',
              'Entrepreneurship and risk: entrepreneurs coordinate resources and accept the risk of financial loss to bring new ideas to market.',
              'Wealth and quality of life: business taxes fund hospitals, schools and infrastructure, while goods/services raise overall wellbeing.',
            ],
          },
        ],
        keyTerms: [
          {
            term: 'Profit',
            definition: 'What remains after all business expenses have been deducted from sales revenue ($\\text{Profit} = \\text{Revenue} - \\text{Expenses}$).',
          },
          {
            term: 'Entrepreneur',
            definition: 'Someone who starts, operates and assumes the risk of a business venture in the hope of making a profit.',
          },
        ],
      },
      {
        id: 'types-of-businesses',
        title: 'Types of businesses',
        syllabusTag: '9.1.2 · Classification & legal structure',
        summary:
          'Businesses are classified by size, geographical spread, industry sector, and legal structure. Each classification determines regulation, tax, liability, and access to finance.',
        points: [
          {
            heading: 'Classification by size and geographical spread',
            explanation:
              'The Australian Bureau of Statistics (ABS) classifies business size by employee headcount (alongside qualitative indicators such as ownership, market share and decision-making). Geographical spread reflects where a business operates and sells.',
            bullets: [
              'Micro business: fewer than 5 employees (including non-employing sole traders).',
              'Small business: 5–19 employees (non-manufacturing) or <100 (manufacturing); independently owned and managed.',
              'Medium business: 20–199 employees; more formalised management structure.',
              'Large business: 200+ employees; often public companies with complex operations and economies of scale.',
              'Local: serves a surrounding suburb or town (e.g. a neighbourhood bakery).',
              'National: operates across one country (e.g. Coles, Commonwealth Bank).',
              'Global (TNC/MNC): operates across multiple nations with branches or subsidiaries overseas (e.g. Atlassian, Woolworths/Aldi, Apple).',
            ],
          },
          {
            heading: 'Classification by industry sector',
            explanation:
              'Industries are grouped by the stage of production and type of output. Australia has experienced major structural change away from primary/secondary manufacturing toward services.',
            bullets: [
              'Primary: extraction of raw materials and natural resources (farming, mining, forestry, fishing).',
              'Secondary: manufacturing and processing raw materials into finished or semi-finished goods (steelmaking, car assembly, food processing).',
              'Tertiary: performing services for others (retail, transport, banking, health, education).',
              'Quaternary (sub-sector of tertiary): services involving the transfer and processing of information and knowledge (IT, consulting, finance, media).',
              'Quinary (sub-sector of tertiary): domestic and personal services traditionally performed in the home (hospitality, childcare, aged care, cleaning).',
            ],
            example:
              'External influences such as rising dual-income households (social), automation/offshoring (technological), and ageing demographics have driven rapid growth in Australia’s quaternary (tech/finance) and quinary (aged care/hospitality) industries.',
          },
          {
            heading: 'Legal structure and factors influencing choice',
            explanation:
              'Choosing a legal structure is one of the most consequential establishment decisions. The key divide is between unincorporated entities (no separate legal identity; unlimited liability) and incorporated companies (separate legal entity; limited liability).',
            bullets: [
              'Sole trader: 1 owner, unincorporated, unlimited liability, simplest/cheapest to set up, owner keeps all profit and pays personal income tax.',
              'Partnership: 2–20 owners (more for certain professions like law/medicine), unincorporated, unlimited liability, shared workload and capital, risk of disputes.',
              'Private company (Pty Ltd): 1–50 private shareholders, incorporated, limited liability, shares not traded on ASX, greater compliance under the Corporations Act 2001.',
              'Public company (Ltd): minimum 1 shareholder (no maximum), listed on the ASX, limited liability, raises large equity capital from the public, must publish audited financial reports.',
              'Government Business Enterprise (GBE): government-owned and operated businesses providing essential services (e.g. Australia Post, Sydney Water); some are privatised over time (e.g. Qantas, Telstra).',
              'Factors influencing choice: Size (micro/small suit sole traders; large expansion suits companies), Ownership (desire for total control favours sole trader or Pty Ltd; public float dilutes control), Finance (limited bank lending pushes growing firms to incorporate and issue shares).',
            ],
          },
        ],
        table: {
          caption: 'Comparison of business legal structures',
          headers: ['Structure', 'Incorporation', 'Liability', 'Owners / Shareholders', 'Finance Access'],
          rows: [
            ['Sole Trader', 'Unincorporated', 'Unlimited', '1 owner', 'Limited (personal savings, bank loans)'],
            ['Partnership', 'Unincorporated', 'Unlimited', '2–20 partners', 'Moderate (pooled partner capital)'],
            ['Private Company (Pty Ltd)', 'Incorporated', 'Limited', '1–50 private shareholders', 'Higher (private investors, retained profit)'],
            ['Public Company (Ltd)', 'Incorporated', 'Limited', 'Unlimited (ASX listed)', 'Highest (public share issues, debentures)'],
            ['Government Enterprise', 'Incorporated / Statutory', 'Limited (Govt backed)', 'Federal/State Government', 'Government funding & revenue'],
          ],
        },
        keyTerms: [
          {
            term: 'Unlimited liability',
            definition: 'The owner is personally responsible for all debts of the business; personal assets (house, car) can be seized to repay creditors.',
          },
          {
            term: 'Limited liability',
            definition: 'Shareholders’ financial liability is limited strictly to the amount unpaid on their shares; personal assets are protected.',
          },
          {
            term: 'Incorporation',
            definition: 'The legal process by which a business becomes a registered company—a separate legal entity from its owners with perpetual succession.',
          },
        ],
      },
      {
        id: 'influences-business-environment',
        title: 'Influences in the business environment',
        syllabusTag: '9.1.3 · External, internal & stakeholders',
        summary:
          'Business performance depends on external influences (largely outside management control), internal influences (within management control), and managing competing stakeholder expectations.',
        points: [
          {
            heading: 'External influences (10 factors)',
            explanation:
              'External forces shape opportunities and threats in a business’s operating environment.',
            bullets: [
              'Economic: fluctuations in the economic cycle (booms increase consumer spending and expansion; recessions reduce demand and tighten credit).',
              'Financial: deregulation of financial markets, global capital flows, and RBA cash rate/interest rate changes affecting borrowing costs.',
              'Geographic: Australia’s location in the Asia-Pacific region, natural resource endowments, and demographic shifts (ageing population, urbanisation).',
              'Social: changing consumer tastes, health consciousness, environmental awareness, and work-life balance expectations.',
              'Legal: statutory obligations including Competition and Consumer Act 2010 (ACL), WHS Act 2011, Fair Work Act 2009, and environmental laws.',
              'Political: government policies, fiscal budgets, taxation changes (company tax, GST), free trade agreements, and labour market reforms.',
              'Institutional: regulatory bodies (ACCC, ASIC, ATO, Fair Work Commission), employer associations, and trade unions.',
              'Technological: automation, AI, e-commerce, and cloud computing lowering costs and disrupting traditional business models.',
              'Competitive situation: number of competitors, market concentration (monopoly, oligopoly, monopolistic competition, perfect competition), ease of entry, and local/foreign rivalry.',
              'Markets: changes in financial/capital markets, labour markets (skilled migration), and consumer markets (online global marketplaces).',
            ],
          },
          {
            heading: 'Internal influences (5 factors)',
            explanation:
              'Internal influences stem from decisions made by owners and managers inside the firm.',
            bullets: [
              'Products: the type, range, and complexity of goods/services produced directly affect layout, technology, and staffing.',
              'Location: proximity to customers (visibility/foot traffic for retail), suppliers (transport costs), support services, and cost of rent/zoning.',
              'Resources: four categories—human resources (skills/staff), information resources (market research/data), physical resources (machinery/buildings), and financial resources (funds).',
              'Management: flatter, collaborative structures allow faster innovation compared to rigid hierarchical chains.',
              'Business culture: the shared values, ideas, expectations, and unwritten rules (symbols, rituals, heroes) shaping how staff behave.',
            ],
          },
          {
            heading: 'Stakeholders',
            explanation:
              'A stakeholder is any group or individual who has an interest in or is affected by the activities of a business. Conflict often arises between short-term shareholder returns and other stakeholders.',
            bullets: [
              'Internal stakeholders: shareholders (dividends & share price growth), managers (profitability & career security), employees (fair wages, safe workplace, job security).',
              'External stakeholders: customers (quality, fair price, ethical sourcing), suppliers (timely payment, ongoing orders), society/community (local jobs, charity, ethical conduct), environment (sustainable resource use, low emissions).',
            ],
          },
        ],
      },
      {
        id: 'business-growth-and-decline',
        title: 'Business growth and decline',
        syllabusTag: '9.1.4 · Life cycle & cessation',
        summary:
          'Businesses progress through four life-cycle stages—each with distinct cash flow, sales, and management challenges—and may ultimately renew, stagnate, or cease operations.',
        points: [
          {
            heading: 'Stages of the business life cycle & responses',
            explanation:
              'Managers must match strategies to the current life-cycle stage to avoid failure.',
            bullets: [
              '1. Establishment: slow sales, high start-up costs, negative cash flow, high failure risk. Strategy: build brand awareness, carefully manage cash flow, establish customer base.',
              '2. Growth: rapid sales rise, improving profitability, need for extra staff and finance, risk of overtrading. Strategy: introduce formal management systems, diversify products, expand distribution, consider incorporating (Pty Ltd).',
              '3. Maturity: sales plateau as market saturates and competition intensifies. Strategy: focus on cost cutting, product differentiation, customer loyalty programs, and operational efficiency.',
              '4. Post-maturity: three possible paths—Steady state (maintaining market share), Decline (falling sales, obsolete products, mounting debt), or Renewal (new products, new markets, restructuring to spark a new growth phase).',
            ],
          },
          {
            heading: 'Factors contributing to business decline',
            explanation:
              'Most business failures result from compounding internal weaknesses and unaddressed external shocks.',
            bullets: [
              'Undercapitalisation: lacking sufficient starting or working capital to survive early cash-flow deficits.',
              'Poor cash flow management: high receivables, excessive debt, or inability to pay short-term bills as they fall due.',
              'Lack of management expertise: failing to prepare a business plan, poor financial controls, or ignoring market trends.',
              'Failure to adapt: ignoring new technology, shifting consumer preferences, or aggressive competitors.',
            ],
          },
          {
            heading: 'Voluntary and involuntary cessation',
            explanation:
              'Cessation ends a business’s operations either by the owner’s choice or by external creditor action when insolvent (unable to pay debts when due).',
            bullets: [
              'Voluntary cessation: owner chooses to close (retirement, lifestyle change, pursuing another venture, or winding up before debts spiral).',
              'Involuntary cessation: forced closure initiated by creditors.',
              'Unincorporated (sole trader/partnership) → Bankruptcy: court declares owner bankrupt; trustee sells both business and personal assets to pay creditors.',
              'Incorporated (company) → Voluntary Administration (independent administrator tries to trade out of trouble), Receivership (secured creditor appoints receiver to sell specific assets), or Liquidation (liquidator sells all company assets, pays creditors in legal priority, and deregisters the company).',
              'Problems for stakeholders on liquidation: employees lose jobs and may await unpaid entitlements; unsecured creditors/suppliers often receive cents in the dollar; shareholders usually lose their entire investment; customers lose warranties and service support.',
            ],
          },
        ],
        timeline: {
          caption: 'Business Life Cycle Trajectory',
          events: [
            { date: 'Stage 1', title: 'Establishment', detail: 'Slow sales, high start-up costs, negative cash flow; focus on customer base & survival.' },
            { date: 'Stage 2', title: 'Growth', detail: 'Rapid revenue expansion; introduce formal systems, extra staff, and incorporate (Pty Ltd).' },
            { date: 'Stage 3', title: 'Maturity', detail: 'Sales plateau in saturated market; defend share via efficiency, differentiation & loyalty.' },
            { date: 'Stage 4', title: 'Post-Maturity', detail: 'Diverges into Steady State, Decline (cessation/liquidation), or Renewal (new products/markets).' },
          ],
        },
        recall: [
          {
            question: 'What is the key difference between Voluntary Administration, Receivership, and Liquidation?',
            answer: 'Voluntary Administration brings in an independent administrator to try trading the company out of trouble; Receivership occurs when a secured creditor appoints a receiver to sell specific secured assets; Liquidation winds up the entire company, sells all assets, pays creditors in priority, and deregisters the company.',
          },
          {
            question: 'Why does limited liability protect shareholders in a Pty Ltd or Ltd company?',
            answer: 'Because an incorporated company is a separate legal entity—shareholders’ personal assets cannot be seized for company debts beyond any unpaid amount on their shares.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'bs-management',
    code: 'PRELIM 9.2',
    title: 'Business management',
    year: 'Year 11',
    hours: '48 hrs (40%)',
    overview:
      'Examines what makes managers effective, compares classical, behavioural and contingency approaches, analyses the coordination of the four key business functions, and explains how businesses manage internal and external change.',
    examFocus: [
      'Contrast Classical (scientific/hierarchical/autocratic), Behavioural (teams/motivation/democratic), and Contingency (flexible/situational) approaches.',
      'Know how to interpret and construct basic Cash Flow Statements, Income Statements (COGS, Gross Profit, Net Profit), and Balance Sheets (A = L + OE).',
      'Explain how the 4 key business functions (Operations, Marketing, Finance, HR) are interdependent in an SME.',
      'Analyse causes of resistance to change (financial costs, inertia, retraining, redundancy) and strategies to overcome them.',
    ],
    sections: [
      {
        id: 'nature-of-management',
        title: 'Nature of management',
        syllabusTag: '9.2.1 · Effective management, skills & goals',
        summary:
          'Management is the process of working with and through other people to achieve business goals efficiently and effectively in a rapidly changing environment.',
        points: [
          {
            heading: 'Features of effective management',
            explanation:
              'Effective management achieves the right goals (effectiveness), while efficient management minimises wasted resources and costs (efficiency).',
            bullets: [
              'Planning, organising, leading, and controlling resources toward shared objectives.',
              'Balancing short-term operational demands with long-term strategic direction.',
            ],
          },
          {
            heading: 'Skills of management (9 core skills)',
            explanation:
              'Strong managers combine interpersonal awareness with analytical and strategic capability.',
            bullets: [
              'Interpersonal (people) skills: working empathetically, building trust, motivating and resolving conflict.',
              'Communication: clear two-way transfer of information, active listening, and non-verbal awareness.',
              'Strategic thinking: seeing the "big picture" and long-term positioning across 3–5 years.',
              'Vision: communicating a compelling shared sense of direction that inspires staff.',
              'Problem-solving: systematic process—identify problem, gather info, develop alternatives, choose and implement.',
              'Decision-making: selecting the best course of action within time and risk constraints.',
              'Flexibility and adaptability to change: proactively adjusting plans when technology or markets shift.',
              'Reconciling conflicting interests of stakeholders: finding solutions (e.g. sustainable operations, profit-sharing, transparent reporting) that balance shareholders, staff, customers, and community.',
            ],
          },
          {
            heading: 'Achieving business goals & staff involvement',
            explanation:
              'Businesses pursue a mix of financial, social, and environmental goals, increasingly measured against the Triple Bottom Line (profit, people, planet).',
            bullets: [
              'Financial goals: Maximising profits ($\\text{Revenue} - \\text{Expenses}$), increasing market share, growth (internal expansion or mergers/acquisitions), and maximising share price (for public companies).',
              'Social goals: community service, fair employment, cultural diversity, and social justice.',
              'Environmental goals: sustainable development, reducing carbon emissions, recycling, and waste minimisation.',
              'Achieving a mix of goals: goals can conflict in the short term (e.g. installing solar panels increases short-term cost) yet align long term (lower energy costs and stronger brand reputation).',
              'Staff involvement: involving employees in decision-making boosts motivation and productivity via innovation (intrapreneurship), motivation (monetary & non-monetary rewards), mentoring (experienced staff coaching new hires), and training (multiskilling).',
            ],
          },
        ],
      },
      {
        id: 'management-approaches',
        title: 'Management approaches',
        syllabusTag: '9.2.2 · Classical, Behavioural & Contingency',
        summary:
          'Management theory evolved from rigid efficiency-focused hierarchies (Classical) to human-centred collaboration (Behavioural) and adaptive situational leadership (Contingency).',
        points: [
          {
            heading: 'Classical approach (Scientific & Administrative)',
            explanation:
              'Developed during the Industrial Revolution (Frederick Taylor, Henri Fayol), treating efficiency and productivity as the primary goal through specialisation and strict control.',
            bullets: [
              'Management as planning (strategic, tactical, operational), organising (translating plans into tasks), and controlling (comparing actual output against standards).',
              'Hierarchical organisational structure: tall pyramid with many layers of management, clear chain of command, and narrow span of control.',
              'Autocratic leadership style: manager makes all decisions unilaterally, gives strict instructions, and expects compliance—useful in emergencies or for unskilled repetitive work, but lowers morale.',
            ],
          },
          {
            heading: 'Behavioural approach',
            explanation:
              'Pioneered by Elton Mayo (Hawthorne Studies), recognising that social needs, teamwork, and motivation drive productivity.',
            bullets: [
              'Management as leading (inspiring and mentoring), motivating (intrinsic & extrinsic drivers), and communicating (open two-way dialogue).',
              'Teams & flatter structure: wider span of control, fewer layers of management, multi-skilled work teams with greater autonomy.',
              'Participative / democratic leadership style: manager consults employees and shares decision-making—boosts engagement, innovation and retention, though slower in crises.',
            ],
          },
          {
            heading: 'Contingency approach',
            explanation:
              'Argues there is no single "best" management style; managers must adapt structures and leadership styles to changing circumstances.',
            bullets: [
              'Adapting to changing circumstances: a manager may use classical autocratic direction during an urgent safety crisis, and behavioural teamwork during product design.',
              'Encourages flexibility, continuous scanning of external influences, and tailored problem-solving.',
            ],
          },
        ],
        table: {
          caption: 'Comparison of the three management approaches',
          headers: ['Feature', 'Classical', 'Behavioural', 'Contingency'],
          rows: [
            ['Key functions', 'Planning, Organising, Controlling', 'Leading, Motivating, Communicating', 'Adapting to circumstances'],
            ['Organisational structure', 'Tall, rigid hierarchy; narrow span', 'Flat structure; teams; wide span', 'Flexible, depends on environment'],
            ['Leadership style', 'Autocratic', 'Participative / Democratic', 'Situational (switches as needed)'],
            ['Strengths', 'Clear roles, fast crisis decisions, high efficiency', 'High morale, creativity, lower turnover', 'Highly responsive to rapid change'],
            ['Limitations', 'Low morale, stifles innovation, slow upward comms', 'Slower decisions, possible role ambiguity', 'Demands highly skilled managers'],
          ],
        },
      },
      {
        id: 'management-process',
        title: 'Management process & key business functions',
        syllabusTag: '9.2.3 · Operations, Marketing, Finance, HR & Ethics',
        summary:
          'Effective managers coordinate the four interdependent key business functions—Operations, Marketing, Finance, and Human Resources—while upholding ethical business behaviour.',
        points: [
          {
            heading: 'Coordinating key business functions (Interdependence)',
            explanation:
              'Interdependence means the four functions rely on each other to succeed. For example, Marketing cannot launch a promotional campaign unless Operations can produce the extra stock, Finance approves the budget, and HR hires/trains sales staff.',
          },
          {
            heading: 'Operations',
            explanation:
              'Manages the business processes that transform inputs into finished goods or services.',
            bullets: [
              'Goods vs services: goods are tangible and can be stored; services are intangible and consumed simultaneously as produced.',
              'Production process: Inputs (raw materials, labour, equipment) → Transformation (value-adding assembly/delivery) → Outputs (finished goods/services).',
              'Quality management: Quality Control (inspections at end to detect defects), Quality Assurance (pre-set systems/ISO standards to prevent defects), Total Quality Management / TQM (company-wide continuous improvement led by all employees).',
            ],
          },
          {
            heading: 'Marketing',
            explanation:
              'Identifies customer needs and develops strategies to satisfy them profitably.',
            bullets: [
              'Target market selection: Mass marketing (one product for everyone), Market segmentation (dividing market into demographic, geographic, psychographic or behavioural groups), Niche marketing (narrow, specialised segment).',
              'Marketing mix (4Ps): Product (features, quality, branding, packaging), Price (cost-plus, market, competition-based, penetration/skimming), Promotion (advertising, personal selling, sales promotions, PR), Place (distribution channels and physical logistics).',
            ],
          },
          {
            heading: 'Finance (Accounting statements)',
            explanation:
              'Provides the funds and financial reports needed for planning, monitoring, and control.',
            bullets: [
              'Cash Flow Statement: tracks cash inflows (cash sales, receivables collected) and cash outflows (wages, rent, suppliers) over a period to safeguard liquidity. $\\text{Closing Cash} = \\text{Opening Cash} + \\text{Inflows} - \\text{Outflows}$.',
              'Income Statement (Revenue Statement): measures profitability over a period. $\\text{COGS} = \\text{Opening Stock} + \\text{Purchases} - \\text{Closing Stock}$; $\\text{Gross Profit} = \\text{Sales} - \\text{COGS}$; $\\text{Net Profit} = \\text{Gross Profit} - \\text{Expenses}$.',
              'Balance Sheet: snapshot of financial position at a specific date showing Assets (current & non-current), Liabilities (current & non-current), and Owners’ Equity. Must balance: $\\text{Assets} = \\text{Liabilities} + \\text{Owners’ Equity}$.',
            ],
          },
          {
            heading: 'Human Resources & Ethical business behaviour',
            explanation:
              'Manages the employment cycle from hiring through to separation while ensuring fair, ethical conduct.',
            bullets: [
              'Recruitment: internal (promotion/transfer) vs external (job boards, agencies), followed by selection (interviews, testing).',
              'Training & development: induction, on-the-job and off-the-job training to build productivity and retention.',
              'Employment contracts: Modern Awards (industry minimum conditions), Enterprise Agreements (negotiated workplace agreements), Common Law Contracts (individual contracts above award minimums).',
              'Separation: Voluntary (retirement, resignation, voluntary redundancy) vs Involuntary (retrenchment due to lack of work, involuntary redundancy, summary or unfair dismissal).',
              'Ethical business behaviour: acting fairly and transparently beyond bare legal minimums (honest advertising, fair wages, sustainable sourcing, accurate financial reporting).',
            ],
          },
        ],
        formulas: [
          '$\\text{COGS} = \\text{Opening Stock} + \\text{Purchases} - \\text{Closing Stock}$',
          '$\\text{Gross Profit} = \\text{Sales Revenue} - \\text{COGS}, \\quad \\text{Net Profit} = \\text{Gross Profit} - \\text{Expenses}$',
          '$\\text{Assets} = \\text{Liabilities} + \\text{Owners\' Equity}$',
          '$\\text{Closing Cash Balance} = \\text{Opening Cash Balance} + \\text{Cash Inflows} - \\text{Cash Outflows}$',
        ],
      },
      {
        id: 'management-and-change',
        title: 'Management and change',
        syllabusTag: '9.2.4 · Responding to influences & managing change',
        summary:
          'Change is any alteration in the internal or external environments. Proactive managers use data, realistic goals, communication, and change agents to overcome resistance.',
        points: [
          {
            heading: 'Identifying the need for change & Business Information Systems (BIS)',
            explanation:
              'Managers must monitor internal performance and external shifts rather than reacting only after sales collapse.',
            bullets: [
              'Holistic view: recognising how change in one function (e.g. new software) affects HR, Finance, and Operations.',
              'Business Information Systems (BIS): digital systems that gather, store, analyse, and report operational, sales, and financial data so managers spot trends early.',
            ],
          },
          {
            heading: 'Setting achievable goals & overcoming resistance to change',
            explanation:
              'Resistance occurs because change threatens security, habits, or budgets. Unaddressed resistance undermines implementation.',
            bullets: [
              'Setting achievable SMART goals (Specific, Measurable, Achievable, Realistic, Time-bound) breaks large transformations into manageable milestones.',
              'Common sources of resistance: financial costs of change, purchasing new equipment, redundancy payments, retraining staff, reorganising plant layout, and psychological inertia (fear of the unknown).',
              'Strategies to overcome resistance: two-way communication, staff participation in planning, providing training and support, gradual implementation, and using change agents.',
              'Management consultants: external specialists who bring objective analysis, industry benchmarking, and change-management frameworks.',
            ],
          },
        ],
      },
    ],
  },
  {
    moduleId: 'bs-planning',
    code: 'PRELIM 9.3',
    title: 'Business planning',
    year: 'Year 11',
    hours: '48 hrs (40%)',
    overview:
      'Focuses on establishing and planning a Small to Medium Enterprise (SME): their economic role, establishment choices, legal/tax obligations, the business planning process (including break-even forecasting), and critical drivers of SME success or failure.',
    examFocus: [
      'Memorise SME economic contributions (employment, ~50%+ GDP contribution, exports/Balance of Payments, R&D/innovation).',
      'Compare the 3 establishment options (new business, buying an existing business, buying a franchise) with clear pros and cons.',
      'Calculate Break-Even Point in units and dollars, Total Revenue, and Total Cost accurately.',
      'Explain critical SME issues: avoiding over-extension (excess stock/debt), maintaining a business plan, trend analysis, and sustaining competitive advantage.',
    ],
    sections: [
      {
        id: 'smes-role-contribution',
        title: 'Small to medium enterprises (SMEs)',
        syllabusTag: '9.3.1 · Definition, role, contribution & survival',
        summary:
          'SMEs form over 97% of all Australian businesses and act as the engine room of employment, local innovation, and regional growth.',
        points: [
          {
            heading: 'Definition & role of SMEs',
            explanation:
              'Quantitatively, the ABS defines SMEs as firms with fewer than 200 employees. Qualitatively, they are independently owned and operated, closely controlled by owners who supply most capital, and have a small share of the total market.',
            bullets: [
              'Employ roughly two-thirds of Australia’s private-sector workforce.',
              'Supply inputs to large businesses and service niche consumer segments too small for TNCs.',
            ],
          },
          {
            heading: 'Economic contribution & keys to success/failure',
            explanation:
              'SMEs contribute substantially to macroeconomic performance, yet face high early failure rates (often within the first 3–5 years).',
            bullets: [
              'GDP: produce over half of Australia’s gross domestic product.',
              'Employment: major creator of new jobs and apprenticeships.',
              'Balance of Payments (BoP): exporting SMEs (especially tech, agribusiness, specialised services) bring export income into Australia.',
              'Invention & innovation: flexible structures let SMEs commercialise new ideas faster than large bureaucracies.',
              'Five keys to SME success: entrepreneurial abilities, access to information, flexibility, focus on a market niche, and reputation.',
              'Main causes of SME failure: lack of planning, undercapitalisation, poor cash flow, failure to seek advice, and location/marketing missteps.',
            ],
          },
        ],
      },
      {
        id: 'influences-establishing-sme',
        title: 'Influences in establishing an SME',
        syllabusTag: '9.3.2 · Establishment options, market, finance, legal, HR & tax',
        summary:
          'Launching an SME requires evaluating personal readiness, choosing an entry pathway, securing finance, complying with zoning and registration laws, budgeting HR on-costs, and meeting federal, state, and local taxes.',
        points: [
          {
            heading: 'Personal qualities, sources of information & the business idea',
            explanation:
              'Entrepreneurs must realistically assess their capabilities and research market gaps before committing capital.',
            bullets: [
              'Personal qualities: qualifications, transferable skills, motivation, entrepreneurship (risk tolerance), cultural background, and gender.',
              'Sources of information: professional advisers (accountants, solicitors, bank managers), government agencies (Business.gov.au, NSW Fair Trading, ABS), chambers of commerce, and trade associations.',
              'The business idea & competition: identifying a market gap or delivering better quality/lower cost than existing rivals.',
            ],
          },
          {
            heading: 'Establishment options: New vs Existing vs Franchise',
            explanation:
              'Owners choose between starting from scratch, purchasing an established operation, or buying into a proven franchise system.',
            bullets: [
              'Starting from scratch: maximum freedom, low goodwill cost, no inherited bad habits—but slow customer growth and uncertain cash flow.',
              'Buying an existing business: immediate cash flow, existing customer base, trained staff, established suppliers—but high goodwill price and risk of hidden debts or poor reputation.',
              'Buying a franchise: proven brand, turnkey systems, group marketing, supplier discounts—but upfront franchise fees, ongoing royalties, and strict operational restrictions.',
            ],
          },
          {
            heading: 'Market, finance, legal & HR considerations',
            explanation:
              'Operational viability depends on matching location, capital structure, regulatory compliance, and true staffing costs.',
            bullets: [
              'Market: deciding goods/services, setting price (cost-based, market-based, competition-based), and choosing location (shopping centre, retail strip, online, home-based).',
              'Finance: Debt (overdraft, term loan, mortgage—retains ownership, incurs interest) vs Equity (personal savings, family/friends, venture capital—no interest, dilutes ownership).',
              'Legal: registering a business name with ASIC, checking local council zoning laws, obtaining licences/permits, and complying with health, food safety, and WHS regulations.',
              'Human resources: hiring staff with needed skills and budgeting both wage costs and non-wage "on-costs" (superannuation, workers’ compensation insurance, annual/long-service leave, payroll tax).',
            ],
          },
          {
            heading: 'Taxation obligations',
            explanation:
              'Businesses collect and pay taxes across all three levels of Australian government.',
            bullets: [
              'Federal taxes: Income tax / Company tax (25% base-rate entity or 30%), Goods and Services Tax (GST—10% broad-based tax collected via BAS), PAYG withholding (deducted from employee wages), Fringe Benefits Tax (FBT), and Capital Gains Tax (CGT).',
              'State taxes: Payroll tax (when total wages exceed state threshold), Stamp duty (on property/leases), and Land tax.',
              'Local government: council rates (property-based) and charges for water, waste collection, and parking/signage permits.',
            ],
          },
        ],
        table: {
          caption: 'Comparison of SME establishment options',
          headers: ['Option', 'Key Advantages', 'Key Disadvantages'],
          rows: [
            ['New Business', 'Full creative control; no goodwill paid; tailor location & culture', 'High risk; slow initial revenue; hard to secure finance'],
            ['Existing Business', 'Immediate cash flow; existing customers, stock & suppliers', 'Goodwill cost; possible hidden liabilities or outdated equipment'],
            ['Franchise', 'Recognised brand; training & systems; lower failure rate', 'Franchise fee & royalties; strict rules; limited independence'],
          ],
        },
      },
      {
        id: 'business-planning-process',
        title: 'The business planning process',
        syllabusTag: '9.3.3 · SWOT, goals, organising, forecasting & control',
        summary:
          'A business plan is a living roadmap translating market research into clear goals, resource allocation, financial forecasts, and ongoing performance monitoring.',
        points: [
          {
            heading: 'Situational analysis (SWOT) & vision/goals',
            explanation:
              'Planning begins by assessing internal capabilities against external conditions.',
            bullets: [
              'SWOT analysis: Internal Strengths & Weaknesses (control of business) and External Opportunities & Threats (outside control).',
              'Vision statement: broad, inspirational statement of what the business aspires to become.',
              'Business goals & long-term growth: specific financial, social, and personal goals, plus long-term growth strategies (customer service, total quality management, diversification, expansion).',
            ],
          },
          {
            heading: 'Organising resources',
            explanation:
              'Managers allocate tasks and resources across all four business functions so plans are executable.',
            bullets: [
              'Operations: premises, equipment, suppliers, quality systems.',
              'Marketing: target market profile, promotional schedule, pricing.',
              'Finance: funding mix, accounting software, budgets.',
              'Human resources: organisation chart, job descriptions, recruitment & training.',
            ],
          },
          {
            heading: 'Forecasting: Revenue, Costs, Break-Even & Cash Flow',
            explanation:
              'Quantitative forecasts test whether a business idea is financially viable before launch.',
            bullets: [
              'Total Revenue ($TR$): selling price multiplied by quantity sold ($TR = P \\times Q$).',
              'Total Cost ($TC$): Fixed Costs (do not vary with output, e.g. rent, insurance) plus Variable Costs (vary with output, e.g. raw materials, packaging): $TC = FC + (VC_{\\text{unit}} \\times Q)$.',
              'Break-even analysis: calculates the exact sales volume where $TR = TC$ (zero profit, zero loss). Contribution margin per unit $= P - VC_{\\text{unit}}$.',
              'Cash flow projections: month-by-month estimate of cash inflows and outflows to flag seasonal cash shortfalls early.',
            ],
          },
          {
            heading: 'Monitoring, evaluating & taking corrective action',
            explanation:
              'Planning is cyclical—actual outcomes must be compared regularly against targets.',
            bullets: [
              'Monitoring & evaluating: tracking actual vs budgeted sales, operating budgets, and profit margins.',
              'Corrective action: modifying inputs, cutting expenses, adjusting prices, or retraining staff whenever actual performance falls below budget.',
            ],
          },
        ],
        widget: 'break-even',
        formulas: [
          '$\\text{Total Revenue (TR)} = \\text{Price (P)} \\times \\text{Quantity (Q)}$',
          '$\\text{Total Cost (TC)} = \\text{Fixed Costs (FC)} + \\text{Total Variable Costs (VC)}$',
          '$\\text{Break-Even Quantity (Q)} = \\frac{\\text{Total Fixed Costs}}{\\text{Unit Price} - \\text{Unit Variable Cost}}$',
        ],
        recall: [
          {
            question: 'A café has Fixed Costs of $12,000/month, sells coffee for $5, and incurs $2 variable cost per cup. What is its monthly break-even point?',
            answer: 'Contribution margin $= \\$5 - \\$2 = \\$3$ per cup. Break-even quantity $= \\$12,000 \\div \\$3 = 4,000$ cups (or $\\$20,000$ in sales revenue).',
          },
        ],
      },
      {
        id: 'critical-issues-sme-success-failure',
        title: 'Critical issues in business success and failure',
        syllabusTag: '9.3.4 · Critical success factors',
        summary:
          'Long-term SME survival depends on disciplined planning, skilled people, reading market trends, sustaining a competitive edge, and avoiding financial over-extension.',
        points: [
          {
            heading: 'Seven critical success and failure factors',
            explanation:
              'Each factor can determine whether an SME thrives or collapses under pressure.',
            bullets: [
              '1. Importance of a business plan: clarifies goals, tests feasibility, and is essential when applying for bank loans or investor equity.',
              '2. Management – staffing and teams: hiring motivated staff, delegating effectively, and building collaborative teams increases productivity.',
              '3. Trend analysis: examining past and current data (sales, demographics, consumer tastes) to forecast future demand.',
              '4. Identifying and sustaining competitive advantage: outperforming rivals via price/cost leadership (efficiency, economies of scale) or differentiation (superior quality, service, design).',
              '5. Avoiding over-extension of finance and other resources: resisting excessive borrowing, over-leasing expensive premises, carrying too much slow-moving stock, or over-hiring.',
              '6. Using technology: adopting e-commerce, cloud accounting, POS analytics, and digital marketing reduces costs and reaches wider markets.',
              '7. Economic conditions: adjusting credit, inventory, and pricing proactively during booms (expand carefully) and downturns (protect cash flow, offer value).',
            ],
          },
        ],
      },
    ],
  },
  {
    moduleId: 'bs-operations',
    code: 'HSC 10.1',
    title: 'Operations',
    year: 'Year 12',
    hours: '30 hrs (25%)',
    overview:
      'Focuses on how large and global businesses manage operations strategically to achieve cost leadership or product differentiation—from influences and CSR through inputs, transformation processes, outputs, and operations strategies.',
    examFocus: [
      'Explicitly link operations strategies (e.g. JIT, leading-edge technology, global sourcing, quality improvement) back to cost leadership and/or good/service differentiation.',
      'Be able to draw and interpret Gantt charts and Critical Path Analysis (CPA): remember the critical path is the LONGEST path (shortest completion time).',
      'Distinguish legal compliance (mandatory minimum) from ethical responsibility (voluntary best practice beyond law) under CSR.',
      'Explain all 6 performance objectives (quality, speed, dependability, flexibility, customisation, cost) and how trade-offs arise between cost and quality.',
    ],
    sections: [
      {
        id: 'ops-role',
        title: 'Role of operations management',
        syllabusTag: '10.1.1 · Strategic role, goods/services & interdependence',
        summary:
          'Operations transforms inputs into finished goods and services. Strategically, it sustains competitive advantage through lower costs or superior product value.',
        points: [
          {
            heading: 'Strategic role: Cost leadership vs Good/service differentiation',
            explanation:
              'Operations decisions directly shape profitability and market positioning across two core strategic pathways.',
            bullets: [
              'Cost leadership: producing at the lowest possible unit cost via economies of scale, standardised processes, global sourcing, and lean inventory (e.g. Aldi, Kmart).',
              'Good/service differentiation: offering superior features, quality, customisation, speed, or service that justify a premium price (e.g. Apple, Rolex, Qantas Business Class).',
            ],
          },
          {
            heading: 'Goods and/or services in different industries & interdependence',
            explanation:
              'Manufacturing goods and delivering services have different operational demands, yet modern firms often bundle both.',
            bullets: [
              'Standardised goods: mass-produced, uniform, low unit cost, capital-intensive (e.g. bottled water).',
              'Customised goods: tailored to customer specifications, higher price, flexible processes (e.g. custom kitchens).',
              'Perishable goods (fresh food) require rapid cold-chain logistics; non-perishable goods allow bulk warehousing.',
              'Services: self-service (ATMs, self-checkouts) vs customised professional services (medical, legal).',
              'Interdependence: Operations relies on Finance for capital investment in machinery, Marketing to forecast demand and specify product features, and HR to recruit, train, and motivate skilled operational staff.',
            ],
          },
        ],
      },
      {
        id: 'ops-influences',
        title: 'Influences on operations',
        syllabusTag: '10.1.2 · Globalisation, CSR & external forces',
        summary:
          'External forces compel operations managers to redesign supply chains, adopt cleaner technologies, comply with regulation, and demonstrate genuine Corporate Social Responsibility.',
        points: [
          {
            heading: 'Key external influences',
            explanation:
              'Seven major external pressures reshape how operations are structured globally.',
            bullets: [
              'Globalisation: opens global supply chains, offshore manufacturing, and international markets—increasing competition and requiring global standardisation or adaptation.',
              'Technology: robotics, CAD/CAM, AI forecasting, and automation raise productivity and precision while demanding heavy upfront capital.',
              'Quality expectations: consumers demand durability, reliability, and intuitive design in goods, and professionalism/responsiveness in services.',
              'Cost-based competition: global price pressure forces firms to cut waste, automate, or outsource lower-value tasks.',
              'Government policies: trade tariffs, subsidies, carbon/emissions policies, and R&D grants shape factory location and production choices.',
              'Legal regulation: mandatory compliance with WHS Act 2011, Fair Work laws, environmental protection, and product safety rules.',
              'Environmental sustainability: reducing energy/water consumption, renewable power, recyclable packaging, and circular supply chains.',
            ],
          },
          {
            heading: 'Corporate Social Responsibility (CSR)',
            explanation:
              'CSR is open and accountable business action based on respect for people, community, and the broader environment—evaluated via the Triple Bottom Line.',
            bullets: [
              'Legal compliance vs ethical responsibility: legal compliance is following the minimum rules required by law (e.g. paying minimum wage, meeting emissions caps); ethical responsibility goes further voluntarily (e.g. paying a living wage in developing countries, auditing tier-2 suppliers against modern slavery).',
              'Environmental sustainability & social responsibility: reducing carbon footprint, fair trade sourcing, and safe working conditions build brand loyalty and lower long-term regulatory risk.',
            ],
            example:
              'Apple publishes annual Supplier Responsibility Progress Reports auditing global assembly partners on underage labour, working hours, and renewable energy transition—going beyond domestic legal minimums.',
          },
        ],
      },
      {
        id: 'ops-processes',
        title: 'Operations processes',
        syllabusTag: '10.1.3 · Inputs, transformation processes & outputs',
        summary:
          'Operations processes turn transformed and transforming inputs into value-added outputs through managed scheduling, layout, technology, and continuous monitoring.',
        points: [
          {
            heading: 'Inputs: Transformed vs Transforming resources',
            explanation:
              'Inputs are divided into resources that are changed during production and resources that carry out the change.',
            bullets: [
              'Transformed resources (MIC): Materials (raw materials and intermediate goods), Information (market research, KPIs, customer specs), Customers (their choices/bodies/circumstances are transformed—e.g. airlines, hospitals, salons).',
              'Transforming resources: Human resources (staff skills and labour) and Facilities (factories, machinery, warehouses, retail stores).',
            ],
          },
          {
            heading: 'Transformation processes: The 4Vs',
            explanation:
              'Four operational characteristics determine production design, flexibility, and unit cost.',
            bullets: [
              'Volume: how much is produced. High volume allows capital-intensive automation and economies of scale (low unit cost).',
              'Variety: range of products offered. High variety (e.g. custom builder) requires flexible equipment and multiskilled staff; low variety allows assembly lines.',
              'Variation in demand: seasonal or sudden demand spikes require flexible rosters, casual staff, or buffer inventory.',
              'Visibility (customer contact): high visibility (restaurants, hospitals) demands strong customer service and attractive physical layout; low visibility (factories) prioritises speed and cost.',
            ],
          },
          {
            heading: 'Sequencing, scheduling, technology, task design & layout',
            explanation:
              'Managers sequence tasks efficiently to eliminate bottlenecks and reduce idle time.',
            bullets: [
              'Gantt charts: bar charts plotting activities against time, showing task order, durations, and overlapping tasks.',
              'Critical Path Analysis (CPA): network diagram mapping all tasks and dependencies. The Critical Path is the LONGEST path through the network—giving the minimum time needed to finish the project. Non-critical tasks have "float/slack" time.',
              'Technology: office tech (ERP, cloud collaboration) and manufacturing tech (robotics, CAD Computer-Aided Design, CAM Computer-Aided Manufacturing, 3D printing).',
              'Task design & process layout: Task design breaks jobs into clear steps (linking to skills audit/HR); layouts include Process layout (machines grouped by function, e.g. hospital wards), Product layout (assembly line for high-volume uniform goods), Fixed-position layout (product stays stationary, e.g. shipbuilding/bridges), and Office layout (open-plan/modular desks).',
              'Monitoring, control & improvement: measuring KPIs (lead times, defect rates, capacity utilisation), taking corrective action, and pursuing continuous improvement (Kaizen).',
            ],
          },
          {
            heading: 'Outputs: Customer service & warranties',
            explanation:
              'Outputs extend beyond the physical good or core service to post-sale support that builds trust.',
            bullets: [
              'Customer service: responsiveness, courtesy, and after-sales support that differentiate the brand.',
              'Warranties: statutory and voluntary promises to repair or replace defective goods—high warranty claims signal quality failures in transformation.',
            ],
          },
        ],
        flow: {
          caption: 'Operations Transformation Process',
          steps: [
            { title: 'Inputs', detail: 'Transformed (Materials, Info, Customers) + Transforming (HR, Facilities)' },
            { title: 'Transformation', detail: '4Vs (Volume, Variety, Variation, Visibility), Gantt/CPA, Tech & Layout' },
            { title: 'Outputs', detail: 'Finished goods/services + Customer service & Warranties' },
          ],
        },
        recall: [
          {
            question: 'In Critical Path Analysis (CPA), why is the critical path the LONGEST path rather than the shortest?',
            answer: 'Because all parallel tasks must finish before the project is complete—the longest sequence of dependent tasks dictates the minimum possible total completion time.',
          },
        ],
      },
      {
        id: 'ops-strategies',
        title: 'Operations strategies',
        syllabusTag: '10.1.4 · Performance objectives to global factors',
        summary:
          'Operations strategies translate strategic goals into concrete competitive capabilities across quality, speed, supply chains, technology, inventory, and global scale.',
        points: [
          {
            heading: 'Performance objectives (6 KPIs)',
            explanation:
              'Operations targets six interconnected objectives to build competitive advantage.',
            bullets: [
              'Quality: design, conformance to specs, and service reliability.',
              'Speed: time from customer order to delivery (reducing wait/lead times).',
              'Dependability: consistency and reliability (on-time delivery, low failure rate).',
              'Flexibility: ability to adapt rapidly to volume changes or new product specs.',
              'Customisation: tailoring outputs to individual customer needs (mass customisation).',
              'Cost: minimising operational expenses to enable competitive pricing and higher margins.',
            ],
          },
          {
            heading: 'Product design, Supply Chain Management & Outsourcing',
            explanation:
              'Design and supply chain decisions lock in both cost structure and responsiveness.',
            bullets: [
              'New product/service design & development: consumer-driven (market research) or technology-driven (R&D), balancing explicit/implicit service quality and cost.',
              'Supply chain management (SCM): integrating Logistics (transport, warehousing, distribution), E-commerce (B2B electronic ordering/EDI & B2C online sales), and Global sourcing (buying inputs worldwide for lower cost or specialist expertise).',
              'Outsourcing: contracting non-core business functions to external specialists. Advantages: lower costs, access to global expertise, focus on core business. Disadvantages: loss of quality control, communication/cultural barriers, security risks, job losses/morale issues.',
            ],
          },
          {
            heading: 'Technology & Inventory management',
            explanation:
              'Balancing innovation risk against working capital efficiency.',
            bullets: [
              'Leading-edge vs established technology: leading-edge offers first-mover advantage and high speed but carries high cost and technical risk; established tech is proven and reliable.',
              'Holding stock: Advantages—meets sudden demand, avoids stockouts, bulk-buy discounts. Disadvantages—storage/insurance costs, obsolescence/perishability, ties up working capital.',
              'Inventory valuation & control: LIFO (Last-In-First-Out—used conceptually for non-perishables, inflates COGS during inflation), FIFO (First-In-First-Out—essential for perishables like food), and JIT (Just-In-Time—receiving inputs only as needed in production, slashing holding costs but vulnerable to supply chain disruptions).',
            ],
          },
          {
            heading: 'Quality management, Resistance to change & Global factors',
            explanation:
              'Sustaining excellence requires embedding quality systems, managing staff change, and leveraging global scale.',
            bullets: [
              'Quality management: Quality Control (reactive inspection/testing after production), Quality Assurance (proactive system/ISO 9001 standards preventing defects), Quality Improvement (continuous improvement / Kaizen & Total Quality Management involving all staff).',
              'Overcoming resistance to change: addressing financial costs (purchasing new equipment, redundancy payouts, retraining staff, reorganising plant layout) and psychological inertia via clear communication, phased rollouts, and change agents.',
              'Global factors: Global sourcing (cost/resource access), Economies of scale (lower average cost per unit at higher global output), Scanning and learning (adopting global best practices like Japanese Kaizen), and Research & Development (innovating patented products/processes).',
            ],
          },
        ],
        table: {
          caption: 'Quality management approaches compared',
          headers: ['Approach', 'Timing & Focus', 'Key Method'],
          rows: [
            ['Quality Control (QC)', 'Reactive · Post-production', 'Sampling, inspections, rejecting defective batches'],
            ['Quality Assurance (QA)', 'Proactive · During processes', 'Documented standards (e.g. ISO 9001) to prevent errors'],
            ['Quality Improvement (QI / TQM)', 'Continuous · Organisation-wide', 'Kaizen teams, employee empowerment, zero-defect culture'],
          ],
        },
      },
    ],
  },
  {
    moduleId: 'bs-marketing',
    code: 'HSC 10.2',
    title: 'Marketing',
    year: 'Year 12',
    hours: '30 hrs (25%)',
    overview:
      'Examines how businesses identify customer wants, segment markets, comply with consumer law and marketing ethics, implement the marketing plan, and coordinate the 7Ps plus e-marketing and global marketing strategies.',
    examFocus: [
      'Always connect marketing strategies back to the situational analysis (SWOT + Product Life Cycle stage) and target market.',
      'Know the 4 consumer law breaches under the Australian Consumer Law (deceptive/misleading advertising, price discrimination, implied conditions, warranties) vs ethical concerns (sugging, good taste, health products).',
      'Distinguish the 3 pricing methods (cost, market, competition) from the 4 pricing strategies (skimming, penetration, loss leaders, price points).',
      'Understand the extended 7Ps (Product, Price, Promotion, Place + People, Processes, Physical evidence) especially for service businesses.',
    ],
    sections: [
      {
        id: 'mkt-role',
        title: 'Role of marketing',
        syllabusTag: '10.2.1 · Strategic role, approaches & market types',
        summary:
          'Marketing is a total system of interacting activities designed to plan, price, promote, and distribute products to present and potential customers.',
        points: [
          {
            heading: 'Strategic role & interdependence',
            explanation:
              'Marketing drives revenue growth, brand equity, and market share by matching business capabilities to customer demand.',
            bullets: [
              'Interdependence: Marketing depends on Operations to design and supply quality goods on time, Finance to fund campaigns and approve credit/pricing margins, and HR to recruit customer-facing staff and sales teams.',
            ],
          },
          {
            heading: 'Evolution of marketing approaches',
            explanation:
              'Business philosophy shifted from factory-centric production toward long-term customer relationships.',
            bullets: [
              'Production approach (1820s–1920s): "If we make it, they will buy it"—focused purely on production volume and efficiency.',
              'Selling approach (1920s–1960s): intensified advertising and persuasive sales teams to push existing output onto buyers.',
              'Marketing approach (1960s–present): begins with market research into customer needs, integrates CSR, customer orientation, and relationship marketing (loyalty programs, repeat business).',
            ],
          },
          {
            heading: 'Types of markets (6 classifications)',
            explanation:
              'Markets are grouped by who buys the product and how it is used.',
            bullets: [
              'Resource market: primary production buyers (mining, agriculture, forestry).',
              'Industrial market: businesses buying components/raw materials to make other goods (e.g. steel bought by carmakers).',
              'Intermediate market: wholesalers and retailers buying finished goods to resell.',
              'Consumer market: individuals and households buying for personal consumption.',
              'Mass market: broad demand for uniform everyday staples (electricity, milk, petrol).',
              'Niche market: narrowly defined segment with specific needs (gluten-free artisan bakery, luxury electric sports cars).',
            ],
          },
        ],
      },
      {
        id: 'mkt-influences',
        title: 'Influences on marketing',
        syllabusTag: '10.2.2 · Customer choice, consumer laws & ethics',
        summary:
          'Effective marketers understand the psychological and economic drivers behind customer decisions while strictly obeying Australian Consumer Law and ethical standards.',
        points: [
          {
            heading: 'Factors influencing customer choice',
            explanation:
              'Four forces shape why customers choose one brand over another.',
            bullets: [
              'Psychological: perception, motives (comfort, prestige, safety), attitudes, personality/self-image, and learning from past experiences.',
              'Sociocultural: social class, culture and subculture, family roles, and peer/reference groups.',
              'Economic: boom periods boost confidence and discretionary luxury spending; downturns push consumers toward value and essentials.',
              'Government: fiscal and monetary policies (interest rates, tax cuts), age restrictions, and health warnings.',
            ],
          },
          {
            heading: 'Consumer laws (Competition and Consumer Act 2010 / ACL)',
            explanation:
              'Enforced by the ACCC and NSW Fair Trading, consumer laws protect buyers from unfair practices.',
            bullets: [
              'Deceptive and misleading advertising: false claims, bait-and-switch pricing, fine print hiding true cost (heavy fines apply).',
              'Price discrimination: charging different prices for identical goods to different buyers where it substantially lessens competition.',
              'Implied conditions: unspoken consumer guarantees that goods are of acceptable quality, fit for purpose, and match description/sample.',
              'Warranties: businesses must honour statutory consumer guarantees regardless of store "no refund" signs.',
            ],
          },
          {
            heading: 'Ethical influences in marketing',
            explanation:
              'Ethical marketing goes beyond strict legality to build long-term community trust.',
            bullets: [
              'Truth, accuracy and good taste in advertising: avoiding hidden fees, exaggerated puffery, or offensive imagery (self-regulated by Ad Standards).',
              'Products that may damage health: ethical scrutiny around marketing junk food to children, gambling, alcohol, and vaping.',
              'Engaging in fair competition: avoiding cartel collusion, predatory pricing, or disparaging competitors falsely.',
              'Sugging: "Selling Under the Guise of a Survey"—disguising a sales pitch as market research, which damages trust in genuine research.',
            ],
          },
        ],
      },
      {
        id: 'mkt-process',
        title: 'Marketing process',
        syllabusTag: '10.2.3 · SMEIDI planning framework',
        summary:
          'The marketing plan follows a structured sequence: Situational analysis, Market research, Establishing objectives, Identifying target markets, Developing strategies, and Implementation/monitoring/controlling.',
        points: [
          {
            heading: 'Situational analysis (SWOT & Product Life Cycle)',
            explanation:
              'Diagnoses the current market position before setting targets.',
            bullets: [
              'SWOT analysis: internal Strengths & Weaknesses paired with external Opportunities & Threats.',
              'Product Life Cycle (PLC): Introduction (slow sales, heavy promo, skimming/penetration), Growth (rising sales, competitors enter, expand distribution), Maturity (peak sales, intense price competition, differentiation needed), Decline (falling sales, cost-cutting or product renewal/deletion).',
            ],
          },
          {
            heading: 'Market research & establishing market objectives',
            explanation:
              'Systematic data collection reduces the risk of launching unwanted products.',
            bullets: [
              'Market research steps: 1. Determine information needs → 2. Collect Primary data (surveys, focus groups, observation, experiments) & Secondary data (ABS census, industry reports, internal sales data) → 3. Analyse and interpret data.',
              'Market objectives: specific measurable goals such as increasing market share, expanding geographic markets, or maximising product mix.',
            ],
          },
          {
            heading: 'Target markets, strategies & implementation/control',
            explanation:
              'Translates objectives into marketing mix actions and tracks financial results.',
            bullets: [
              'Identifying target markets: Mass marketing (single mix), Market segmentation (multiple distinct segments), or Niche approach.',
              'Developing marketing strategies: coordinating the 7Ps to reach the chosen target market.',
              'Implementation, monitoring & controlling: creating a financial forecast (expected costs vs projected revenue), comparing actual vs planned results (sales analysis, market share analysis, marketing profitability analysis), and revising the marketing strategy whenever variances appear.',
            ],
          },
        ],
        flow: {
          caption: 'Marketing Planning Process (SMEIDI)',
          steps: [
            { title: 'Situational Analysis', detail: 'SWOT & Product Life Cycle' },
            { title: 'Market Research', detail: 'Primary & Secondary data' },
            { title: 'Objectives', detail: 'Market share & growth goals' },
            { title: 'Target Markets', detail: 'Mass, Segmented, or Niche' },
            { title: 'Strategies (7Ps)', detail: 'Product, Price, Promo, Place + 3Ps' },
            { title: 'Implement & Control', detail: 'Forecasts, variances & revision' },
          ],
        },
      },
      {
        id: 'mkt-strategies',
        title: 'Marketing strategies',
        syllabusTag: '10.2.4 · Segmentation, 7Ps, e-marketing & global marketing',
        summary:
          'Businesses combine market segmentation, differentiation, the extended 7Ps marketing mix, digital channels, and global adaptation to capture and retain customers.',
        points: [
          {
            heading: 'Segmentation, differentiation & positioning',
            explanation:
              'Selecting the right audience and carving out a clear mental space relative to competitors.',
            bullets: [
              'Market segmentation bases: Demographic (age, gender, income, occupation), Geographic (urban/rural, climate, region), Psychographic (lifestyle, personality, values), Behavioural (purchase occasion, loyalty status, benefits sought).',
              'Product/service differentiation: distinguishing the offering via customer service, environmental credentials, convenience, or social value.',
              'Positioning: creating an image/identity in the consumer’s mind (e.g. Volvo = safety, Aldi = low price + quality).',
            ],
          },
          {
            heading: 'Product & Price',
            explanation:
              'Core offering attributes and pricing architecture signal brand value.',
            bullets: [
              'Product: tangible/intangible benefits plus Branding (trademarks, symbols, brand equity) and Packaging (protects product, attracts attention, communicates usage/sustainability).',
              'Pricing methods: Cost-based (cost + markup %), Market-based (supply and demand), Competition-based (matching, undercutting, or pricing above rivals).',
              'Pricing strategies: Price skimming (high initial price for innovative tech), Price penetration (low initial price to rapidly gain market share), Loss leader (selling one item below cost to attract foot traffic for high-margin items), Price points (preset price tiers like $49, $79, $99).',
              'Price and quality interaction: consumers often use high price as a cue for superior prestige/quality (prestige pricing).',
            ],
          },
          {
            heading: 'Promotion & Place (Distribution)',
            explanation:
              'Communicating value persuasively and moving goods efficiently to point of purchase.',
            bullets: [
              'Promotion mix: Advertising (paid mass/digital media), Personal selling & relationship marketing (face-to-face tailored advice + loyalty programs), Sales promotions (coupons, samples, rebates), Publicity & Public Relations (earned media, press releases, sponsorships).',
              'Communication process: leveraging Opinion leaders (credible experts/influencers) and Word of mouth (organic peer recommendations).',
              'Distribution channels: Producer → Consumer (direct), Producer → Retailer → Consumer, Producer → Wholesaler → Retailer → Consumer, Producer → Agent → Wholesaler → Retailer → Consumer.',
              'Channel choice (market coverage): Intensive (everywhere—soft drinks, snacks), Selective (moderate number of outlets—clothing, electronics), Exclusive (one outlet per region—luxury watches, cars).',
              'Physical distribution issues: transport (rail, road, air, sea), warehousing, and inventory control.',
            ],
          },
          {
            heading: 'Extended 3Ps, E-marketing & Global marketing',
            explanation:
              'Service-dominant firms and multinational brands rely on people, digital platforms, and global positioning.',
            bullets: [
              'People, Processes & Physical evidence: People (trained, courteous staff), Processes (efficient booking, checkout, delivery systems), Physical evidence (store design, website UX, uniforms, receipts reassuring quality).',
              'E-marketing: web pages, email/EDM, social media marketing, podcasts, SEO/SEM, location-based mobile marketing—offering global reach and precise analytics.',
              'Global marketing: Global branding (consistent worldwide name/logo like Nike), Standardisation (uniform product & campaign globally for economies of scale), Customisation (adapting product/promo to local culture/laws, e.g. McDonald’s menus), Global pricing (customised, market-customised, standard worldwide), Competitive positioning (adapting position to local rivals).',
            ],
          },
        ],
        table: {
          caption: 'Pricing strategies & market coverage summary',
          headers: ['Strategy / Choice', 'How It Works', 'Best Used When'],
          rows: [
            ['Price Skimming', 'High launch price, lowered gradually', 'Innovative product with few immediate rivals'],
            ['Price Penetration', 'Low launch price to win share fast', 'Mass-market entry with strong competition'],
            ['Loss Leader', 'Sold at or below cost', 'Supermarkets/retailers driving store traffic'],
            ['Intensive Distribution', 'Maximum possible retail outlets', 'Convenience goods (drinks, confectionary)'],
            ['Selective Distribution', 'Curated group of outlets', 'Shopping goods (fashion, appliances)'],
            ['Exclusive Distribution', 'Single authorised dealer per area', 'Luxury/specialty goods requiring expert service'],
          ],
        },
      },
    ],
  },
  {
    moduleId: 'bs-finance',
    code: 'HSC 10.3',
    title: 'Finance',
    year: 'Year 12',
    hours: '30 hrs (25%)',
    overview:
      'Covers how businesses source funds, manage liquidity, solvency, profitability and efficiency using financial statements and ratio analysis, address reporting limitations, and deploy cash flow, working capital, cost/revenue, and global hedging strategies.',
    examFocus: [
      'Memorise all 7 HSC financial ratios, their exact formulas, units (ratio vs % vs times), and whether higher or lower is favourable.',
      'Be able to recommend specific strategies directly tied to weak ratios (e.g. low Current Ratio → factoring, sale-and-leaseback, distribution of payments; high Debt-to-Equity → issue equity/retain profits).',
      'Always address limitations of financial reports (normalised earnings, capitalising expenses, valuing assets, timing issues, debt repayments, notes).',
      'Order the 4 international payment methods accurately from lowest to highest risk for the exporter (Payment in advance → Letter of credit → Bill of exchange → Clean payment).',
    ],
    sections: [
      {
        id: 'fin-role',
        title: 'Role of financial management',
        syllabusTag: '10.3.1 · Strategic role, 5 objectives & interdependence',
        summary:
          'Financial management plans, monitors, and controls a business’s monetary resources to achieve both immediate liquidity and long-term solvency and growth.',
        points: [
          {
            heading: 'Strategic role & the 5 objectives of financial management',
            explanation:
              'Financial strategy ensures funds are available when needed at minimal cost while maximising returns to owners.',
            bullets: [
              'Profitability: ability to maximise earnings relative to sales and equity (measured by GPR, NPR, ROE).',
              'Growth: ability to expand size, market share, and asset base sustainably over time.',
              'Efficiency: minimising costs and managing assets/receivables quickly (Expense ratio, Accounts receivable turnover).',
              'Liquidity: ability to meet short-term financial obligations (<12 months) as they fall due (Current ratio).',
              'Solvency: ability to meet long-term financial obligations (>12 months), indicating gearing and stability (Debt-to-equity ratio).',
            ],
          },
          {
            heading: 'Short-term vs long-term objectives & interdependence',
            explanation:
              'Conflicts frequently emerge between immediate cash/profit pressure and multi-year strategic investment.',
            bullets: [
              'Short-term vs long-term conflict: cutting R&D, staff training, or maintenance boosts short-term net profit, yet damages long-term growth and competitiveness; conversely, borrowing heavily to expand strains short-term liquidity.',
              'Interdependence: Finance supplies budgets to Operations (new machinery), Marketing (ad campaigns), and HR (wages/training), while relying on those functions to generate sales and control costs.',
            ],
          },
        ],
      },
      {
        id: 'fin-influences',
        title: 'Influences on financial management',
        syllabusTag: '10.3.2 · Sources of finance, institutions, govt & global markets',
        summary:
          'Financial choices depend on internal retained earnings versus external debt and equity markets, Australian regulators, and global interest/credit conditions.',
        points: [
          {
            heading: 'Internal & external sources of finance',
            explanation:
              'Managers weigh cost, risk, flexibility, and ownership dilution across internal and external funding options.',
            bullets: [
              'Internal source: Retained profits (net profit kept in the business rather than paid as dividends—no interest or ownership dilution, though limited by past earnings).',
              'External Short-term Debt (<12 months): Overdraft (flexible bank credit up to an agreed limit for temporary cash shortfalls), Commercial bills (short-term IOU bills issued by large firms for $100k+ over 30–180 days), Factoring (selling accounts receivable at a discount to a factoring firm for immediate cash).',
              'External Long-term Debt (>12 months): Mortgage (secured against real estate/property), Debentures (secured corporate bonds at fixed interest), Unsecured notes (higher-interest loans not backed by specific assets), Leasing (paying regular rent for equipment/vehicles without upfront capital outlay—operating vs finance lease).',
              'External Equity: Ordinary shares on ASX—New issues (IPO/primary issue), Rights issues (existing shareholders offered extra shares pro-rata), Placements (allotting shares directly to institutional investors at a discount), Share purchase plans (allowing existing retail shareholders to buy up to a capped dollar value brokerage-free)—plus Private equity (capital from private equity firms in exchange for partial ownership).',
            ],
          },
          {
            heading: 'Financial institutions, Government & Global market influences',
            explanation:
              'Institutions channel savings to businesses while domestic regulators and global capital flows dictate cost and availability of funds.',
            bullets: [
              'Financial institutions: Banks (main deposit/loan providers), Investment banks (corporate M&A, underwriting share issues), Finance companies (higher-interest business loans/leasing), Superannuation funds & Life insurance companies (major institutional investors in shares/bonds), Unit trusts (pooled investor funds), and the ASX (primary & secondary stock exchange).',
              'Influence of government: ASIC (enforces Corporations Act 2001, combats corporate fraud/insider trading) and Company taxation (25% small/base-rate or 30% standard rate, reducing post-tax retained earnings).',
              'Global market influences: Global economic outlook (recessions shrink export demand and credit), Availability of funds (global credit crises tighten lending), and Overseas interest rates (borrowing offshore can be cheaper, though exposed to exchange rate shifts).',
            ],
          },
        ],
        table: {
          caption: 'Debt vs Equity financing compared',
          headers: ['Criteria', 'Debt Financing', 'Equity Financing'],
          rows: [
            ['Ownership & Control', 'No dilution of ownership', 'Dilutes existing owner control & voting'],
            ['Repayment Obligation', 'Compulsory interest & principal repayments', 'No fixed repayment; dividends optional'],
            ['Tax Treatment', 'Interest payments are tax-deductible', 'Dividends are paid from after-tax profit'],
            ['Financial Risk', 'Increases gearing & insolvency risk', 'Lower financial risk; strengthens balance sheet'],
          ],
        },
      },
      {
        id: 'fin-processes',
        title: 'Processes of financial management',
        syllabusTag: '10.3.3 · Planning, statements, ratios, limitations & ethics',
        summary:
          'Financial processes ensure funds are matched to asset lifespans, monitored via statements and ratio analysis, and interpreted critically despite accounting limitations.',
        points: [
          {
            heading: 'Planning, implementing & matching finance',
            explanation:
              'Businesses assess financial needs, prepare operating/financial budgets, maintain accurate record systems, manage financial risks, and enforce internal controls.',
            bullets: [
              'Matching principle: short-term assets/needs (inventory, seasonal wages) should be funded by short-term finance (overdraft), while long-term assets (factory, land) should be funded by long-term finance (mortgage, equity).',
            ],
          },
          {
            heading: 'Financial ratios & comparative analysis',
            explanation:
              'Ratios convert raw accounting numbers into meaningful benchmarks across time periods, industry standards, and similar competitors.',
            bullets: [
              'Liquidity — Current ratio ($\\text{Current Assets} \\div \\text{Current Liabilities}$): benchmark typically $1.5:1$ to $2:1$ (below $1:1$ signals severe liquidity risk; very high may indicate idle cash/excess stock).',
              'Gearing — Debt to Equity ratio ($\\text{Total Liabilities} \\div \\text{Total Equity}$): measures reliance on external debt vs owner equity. Lower is safer (<100% / $1:1$); high gearing amplifies returns in booms but risks insolvency when interest rates rise.',
              'Profitability — Gross Profit Ratio ($\\text{GP} \\div \\text{Sales} \\times 100$), Net Profit Ratio ($\\text{NP} \\div \\text{Sales} \\times 100$), and Return on Equity ($\\text{NP} \\div \\text{Total Equity} \\times 100$): higher percentages indicate stronger margins and owner return (compare ROE against bank deposit rates).',
              'Efficiency — Expense Ratio ($\\text{Total Expenses} \\div \\text{Sales} \\times 100$): lower is better (less revenue consumed by costs). Accounts Receivable Turnover ($\\text{Sales} \\div \\text{Accounts Receivable}$): measures how many times per year credit customers pay; divide $365$ by this ratio to get average collection days (compare against credit terms, e.g. 30 days).',
            ],
          },
          {
            heading: 'Limitations of financial reports & ethical issues',
            explanation:
              'Financial statements can legally or misleadingly distort a business’s true financial health.',
            bullets: [
              'Normalised earnings: stripping out one-off items (e.g. selling land or flood losses) can make earnings look artificially smooth or optimistic.',
              'Capitalising expenses: recording an expense (like R&D or repairs) as an asset on the balance sheet inflates short-term profit.',
              'Valuing assets: historical cost undervalues appreciating property; intangible assets (goodwill, patents) are subjective.',
              'Timing issues: delaying or bringing forward revenue/expenses across 30 June distorts the year’s profit.',
              'Debt repayments: balance sheets do not reveal when loans fall due or the rollover risk of short-term debt.',
              'Notes to the financial statements: vital context (contingent liabilities, accounting methods) is often buried in small-print notes.',
              'Ethical issues: audited accounts (independent verification), avoiding creative accounting/inappropriate cut-off periods, and preventing misuse of corporate funds.',
            ],
          },
        ],
        widget: 'financial-ratios',
        formulas: [
          '$\\text{Current Ratio} = \\frac{\\text{Current Assets}}{\\text{Current Liabilities}}$',
          '$\\text{Debt to Equity Ratio} = \\frac{\\text{Total Liabilities}}{\\text{Total Equity}}$',
          '$\\text{Gross Profit Ratio} = \\frac{\\text{Gross Profit}}{\\text{Sales}} \\times 100\\%, \\quad \\text{Net Profit Ratio} = \\frac{\\text{Net Profit}}{\\text{Sales}} \\times 100\\%$',
          '$\\text{Return on Equity (ROE)} = \\frac{\\text{Net Profit}}{\\text{Total Equity}} \\times 100\\%$',
          '$\\text{Expense Ratio} = \\frac{\\text{Total Expenses}}{\\text{Sales}} \\times 100\\%, \\quad \\text{AR Turnover} = \\frac{\\text{Sales}}{\\text{Accounts Receivable}} \\;\\;\\left(\\text{Days} = \\frac{365}{\\text{AR Turnover}}\\right)$',
        ],
        recall: [
          {
            question: 'If a business has a Current Ratio of 0.85:1 and AR Turnover of 5 times/year, which financial strategies should it prioritise?',
            answer: 'Improve liquidity and collections via factoring accounts receivable, offering early-payment discounts, distributing supplier payments, or sale-and-leaseback of non-current assets.',
          },
        ],
      },
      {
        id: 'fin-strategies',
        title: 'Financial management strategies',
        syllabusTag: '10.3.4 · Cash flow, working capital, profitability & global',
        summary:
          'Targeted financial strategies protect short-term liquidity, trim operating costs, boost sales margins, and shield international transactions from currency and default risks.',
        points: [
          {
            heading: 'Cash flow management',
            explanation:
              'Ensures cash is on hand at the right time to pay wages, suppliers, and tax without costly emergency borrowing.',
            bullets: [
              'Cash flow statements: forecasting seasonal surpluses and deficits.',
              'Distribution of payments: spreading supplier and expense payments evenly across the year rather than in single lump sums.',
              'Discounts for early payment: offering a small discount (e.g. 2% for payment within 7 days) to speed up debtor collections.',
              'Factoring: selling receivables to a specialist finance firm for immediate cash (typically 80–90% upfront minus fees).',
            ],
          },
          {
            heading: 'Working capital management',
            explanation:
              'Working capital is the funds available for day-to-day operations ($\\text{Net Working Capital} = \\text{Current Assets} - \\text{Current Liabilities}$).',
            bullets: [
              'Control of current assets: Cash (budgets, keeping minimal idle cash), Receivables (credit checks, clear credit policies, reminders, factoring), Inventories (JIT, regular stocktakes, avoiding excess/obsolete stock).',
              'Control of current liabilities: Payables (stretching credit terms without hurting supplier goodwill, taking supplier discounts), Loans (comparing interest rates and establishment fees), Overdrafts (using strictly for short-term troughs and repaying quickly).',
              'Strategies: Leasing (frees up cash and preserves working capital) and Sale and lease-back (selling an owned building/asset for a lump-sum cash injection and leasing it back long term).',
            ],
          },
          {
            heading: 'Profitability management',
            explanation:
              'Improves profit margins from both the cost side and the revenue side.',
            bullets: [
              'Cost controls: distinguishing Fixed costs (rent, insurance) from Variable costs (materials, casual labour); creating Cost centres (making specific departments accountable for budgets); Expense minimisation (cutting waste, outsourcing, energy efficiency).',
              'Revenue controls: setting clear sales/marketing objectives (sales mix, pricing reviews, expanding high-margin product lines).',
            ],
          },
          {
            heading: 'Global financial management',
            explanation:
              'Cross-border trade introduces currency fluctuations, overseas interest rate changes, and buyer non-payment risk.',
            bullets: [
              'Exchange rates: an appreciation of the AUD makes imports cheaper (lower input costs) but makes Australian exports more expensive overseas; a depreciation has the opposite effect.',
              'Interest rates: borrowing in low-interest foreign currencies saves interest only if exchange rates remain stable.',
              'Methods of international payment (ordered lowest → highest risk for exporter): 1. Payment in advance (buyer pays before shipping—zero risk to exporter); 2. Letter of credit (importer’s bank guarantees payment once shipping docs are presented); 3. Bill of exchange (bank acts as intermediary releasing shipping title docs against payment or acceptance); 4. Clean payment (exporter ships goods and sends invoice—highest risk for exporter).',
              'Hedging & derivatives: Hedging reduces currency risk (natural hedging via matching foreign revenues/costs, or financial hedging). Derivatives are contracts used to lock in rates: Forward exchange contracts (agreeing today on an exchange rate for a future date), Options contracts (right, not obligation, to buy/sell currency at an agreed rate), and Swap contracts (exchanging currency/interest obligations between two parties).',
            ],
          },
        ],
        table: {
          caption: 'Methods of international payment (Exporter risk spectrum)',
          headers: ['Method', 'Risk to Exporter', 'Risk to Importer', 'Mechanism'],
          rows: [
            ['Payment in Advance', 'Lowest', 'Highest', 'Importer pays full amount before goods ship'],
            ['Letter of Credit', 'Low', 'Low–Moderate', 'Importer’s bank guarantees payment on valid shipping docs'],
            ['Bill of Exchange', 'Moderate', 'Moderate', 'Exporter’s bank forwards docs against payment/acceptance'],
            ['Clean Payment', 'Highest', 'Lowest', 'Goods shipped first; importer pays on invoice credit terms'],
          ],
        },
      },
    ],
  },
  {
    moduleId: 'bs-hr',
    code: 'HSC 10.4',
    title: 'Human resources',
    year: 'Year 12',
    hours: '30 hrs (25%)',
    overview:
      'Investigates how businesses manage their workforce strategically—balancing legal obligations, stakeholders, the 4 HR processes (acquisition, development, maintenance, separation), HR strategies, dispute resolution, and effectiveness indicators.',
    examFocus: [
      'Master Australia’s current legal framework: Common Law (employer/employee duties), 11 National Employment Standards (NES), Modern Awards, Enterprise Agreements (BOOT test), and Individual Common Law Contracts.',
      'Be able to link HR strategies (job design, training, performance pay, leadership style) directly to the 7 effectiveness indicators (turnover, absenteeism, accidents, disputes, corporate culture, benchmarking, worker satisfaction).',
      'Know the dispute resolution escalation pathway: Negotiation → Mediation → Grievance procedures → Courts and Tribunals (Fair Work Commission: Conciliation then Arbitration).',
      'Evaluate global HR strategies and outsourcing (costs vs skills vs supply, ethical/CSR risks in offshore contractors).',
    ],
    sections: [
      {
        id: 'hr-role',
        title: 'Role of human resource management',
        syllabusTag: '10.4.1 · Strategic role, interdependence & outsourcing',
        summary:
          'Strategic HRM treats employees as a core source of sustainable competitive advantage rather than merely a cost to be minimised.',
        points: [
          {
            heading: 'Strategic role & interdependence',
            explanation:
              'Aligns workforce capabilities, motivation, and culture with long-term business goals.',
            bullets: [
              'Strategic role: attracting, developing, and retaining skilled, engaged staff who drive productivity, innovation, and customer satisfaction.',
              'Interdependence: HR recruits and trains operational staff (Operations), builds skilled customer service/sales teams (Marketing), and works within wage budgets and superannuation/workers’ comp forecasts (Finance).',
            ],
          },
          {
            heading: 'Outsourcing HR & using contractors',
            explanation:
              'Businesses increasingly contract specialist HR functions or labour to external providers domestically or offshore.',
            bullets: [
              'Outsourcing HR functions: payroll processing, recruitment, WHS auditing, and training—freeing internal managers for strategic work.',
              'Using contractors (domestic & global): Domestic contractors fill short-term specialist gaps with fewer ongoing on-costs; Global contractors/offshoring reduce labour costs and access 24/7 skill pools, though introducing quality, communication, cultural, and CSR/exploitation risks.',
            ],
          },
        ],
      },
      {
        id: 'hr-influences',
        title: 'Key influences on HRM',
        syllabusTag: '10.4.2 · Stakeholders, legal framework, economic, social & ethics',
        summary:
          'HRM operates inside a tightly regulated industrial relations system shaped by unions, employer groups, tribunals, economic cycles, technology, and evolving work expectations.',
        points: [
          {
            heading: 'Stakeholders in HRM',
            explanation:
              'Six stakeholder groups interact continuously—sometimes cooperatively, sometimes in conflict.',
            bullets: [
              'Employers: seek higher productivity, flexibility, and controlled labour costs.',
              'Employees: seek fair pay, safe conditions, job security, and work-life balance.',
              'Employer associations: represent businesses in award reviews and policy lobbying (e.g. ACCI, Ai Group).',
              'Trade unions: represent workers collectively in enterprise bargaining, disputes, and WHS advocacy (e.g. ACTU, SDA).',
              'Government organisations: legislate rules and administer enforcement via the Fair Work Commission (FWC — national workplace tribunal) and Fair Work Ombudsman (FWO — compliance & education).',
              'Society: expects fair pay, diversity, and ethical treatment of workers.',
            ],
          },
          {
            heading: 'Legal framework: Employment contracts, WHS & anti-discrimination',
            explanation:
              'Under the Fair Work Act 2009, Australian workplaces are governed by a safety net of minimum standards alongside negotiated agreements.',
            bullets: [
              'Common law (rights & obligations): Employers must pay wages, provide work, maintain a safe workplace, and cover expenses; Employees must obey lawful/reasonable instructions, use reasonable care/skill, and act in good faith/confidentiality.',
              'National Employment Standards (NES): 11 legislated minimum entitlements covering maximum 38-hour week, flexible working requests, parental leave, 4 weeks annual leave, personal/carer’s leave, community service leave, long service leave, public holidays, notice of termination/redundancy pay, and Fair Work Information Statement.',
              'Minimum wage rates: reviewed annually by the Fair Work Commission’s Expert Panel.',
              'Modern Awards: legally enforceable industry/occupation minimum pay and conditions (penalty rates, allowances, overtime).',
              'Enterprise Agreements (EAs): collective agreements negotiated between an employer and employees/unions; must pass the Better Off Overall Test (BOOT) against the relevant Award and be approved by the FWC.',
              'Other employment contracts: Individual Common Law Contracts (for high-income or non-award staff, cannot undermine NES/award minimums) and Independent Contractors (for-service contracts with ABN, bearing own tax/super/insurance).',
              'WHS & Workers Compensation: Work Health and Safety Act 2011 mandates safe systems of work (SafeWork NSW); compulsory workers’ compensation insurance funds medical/wage support for workplace injuries.',
              'Anti-discrimination & Equal Employment Opportunity (EEO): unlawful to discriminate on sex, race, age, disability, religion, or sexual orientation (Sex Discrimination Act, Disability Discrimination Act, Workplace Gender Equality Act).',
            ],
          },
          {
            heading: 'Economic, technological, social & ethical influences',
            explanation:
              'Macro shifts continually reshape staffing levels and workplace norms.',
            bullets: [
              'Economic: low unemployment creates skill shortages and wage pressure; downturns trigger hiring freezes or redundancies.',
              'Technological: automation replaces routine jobs while creating demand for digital skills and enabling remote/hybrid work.',
              'Social: rising female participation, ageing workforce, casualisation/gig work, and demand for flexible hours and work-life balance.',
              'Ethics & CSR: committing to fair wages across global supply chains, mental health support, meaningful diversity/inclusion, and transparent redundancies.',
            ],
          },
        ],
      },
      {
        id: 'hr-processes',
        title: 'Processes of human resource management',
        syllabusTag: '10.4.3 · Acquisition, Development, Maintenance & Separation',
        summary:
          'The human resource cycle manages employees across four sequential stages from workforce planning through to respectful exit.',
        points: [
          {
            heading: '1. Acquisition',
            explanation:
              'Identifying staffing needs and hiring the right talent.',
            bullets: [
              'Identifying staffing needs: forecasting demand, job analysis, job descriptions, and job specifications.',
              'Recruitment: attracting internal or external applicants.',
              'Selection: screening resumes, interviewing, psychometric/aptitude testing, and reference checks.',
            ],
          },
          {
            heading: '2. Development',
            explanation:
              'Enhancing employee skills, engagement, and long-term career capability.',
            bullets: [
              'Induction: introducing new hires to culture, policies, WHS, and colleagues.',
              'Training & organisational development: job rotation, mentoring, coaching, and succession planning.',
              'Performance appraisal: evaluating current performance to plan skill development.',
            ],
          },
          {
            heading: '3. Maintenance',
            explanation:
              'Retaining productive, loyal employees by sustaining positive working conditions.',
            bullets: [
              'Communication & workplace culture: regular feedback, team recognition, and inclusive values.',
              'Employee participation: involving staff in continuous improvement and decision-making.',
              'Monetary & non-monetary benefits, flexible hours, and strict compliance with NES/WHS.',
            ],
          },
          {
            heading: '4. Separation',
            explanation:
              'Ending the employment relationship fairly and legally.',
            bullets: [
              'Voluntary separation: retirement, resignation, or voluntary redundancy.',
              'Involuntary separation: retrenchment (job no longer exists due to restructuring/downturn), involuntary redundancy, or dismissal (summary dismissal for serious misconduct, or dismissal on notice after formal warnings). Unfair dismissal occurs when termination is harsh, unjust, or unreasonable.',
            ],
          },
        ],
        flow: {
          caption: 'The Human Resource Cycle',
          steps: [
            { title: '1. Acquisition', detail: 'Planning, recruitment & selection' },
            { title: '2. Development', detail: 'Induction, training & appraisals' },
            { title: '3. Maintenance', detail: 'Culture, rewards, NES & WHS' },
            { title: '4. Separation', detail: 'Voluntary or involuntary exit' },
          ],
        },
      },
      {
        id: 'hr-strategies',
        title: 'Strategies in human resource management',
        syllabusTag: '10.4.4 · Leadership, design, rewards, global & dispute resolution',
        summary:
          'HR managers deploy tailored workforce strategies to lift productivity, resolve workplace conflict constructively, and secure global talent.',
        points: [
          {
            heading: 'Leadership style & Job design',
            explanation:
              'How managers direct staff and structure daily tasks strongly impacts motivation.',
            bullets: [
              'Leadership style: Autocratic (directive, fast in crises/unskilled tasks) vs Participative/Democratic (collaborative, boosts autonomy and retention).',
              'Job design: General tasks (job enlargement, job rotation, job enrichment—reduces boredom and builds engagement) vs Specific tasks (scientific specialisation—fast efficiency for repetitive roles).',
            ],
          },
          {
            heading: 'Recruitment, Training & Performance management',
            explanation:
              'Matching talent sourcing and appraisal to strategic goals.',
            bullets: [
              'Recruitment: Internal (cheaper, boosts morale/loyalty, limited fresh ideas) vs External (new skills/perspectives, higher cost/onboarding time); General skills (adaptability, teamwork) vs Specific skills (technical certifications/experience).',
              'Training & development: Current skills (immediate job competence) vs Future skills (preparing staff for AI/digital transformation and leadership succession).',
              'Performance management: Developmental (coaching, feedback, career growth) vs Administrative (evaluating pay rises, bonuses, promotions, or disciplinary action).',
            ],
          },
          {
            heading: 'Rewards & Global HR strategies',
            explanation:
              'Incentives and global staffing must balance cost discipline with motivation and cultural competence.',
            bullets: [
              'Rewards: Monetary (base wage, bonuses, commissions, profit-sharing) vs Non-monetary (recognition, flexible work, extra leave, career development); Individual vs Group/team rewards; Performance pay (linking pay to KPIs—motivates high performers but can breed unhealthy competition if poorly designed).',
              'Global HR: balancing lower labour Costs offshore, access to scarce global Skills (e.g. software engineers), and reliable labour Supply—selecting between ethnocentric (home-country managers), polycentric (local managers), or geocentric (best talent regardless of nationality) staffing.',
            ],
          },
          {
            heading: 'Workplace disputes & resolution',
            explanation:
              'Conflict manifests overtly (strikes, lockouts, pickets, stop-work meetings) or covertly (absenteeism, sabotage, high turnover). Effective resolution moves from cooperative internal discussion to external tribunal orders.',
            bullets: [
              '1. Negotiation: direct discussion between employer and employees/unions to reach mutually acceptable terms.',
              '2. Mediation: neutral third party assists disputing parties to reach their own voluntary agreement.',
              '3. Grievance procedures: formal internal step-by-step complaint process (employee → supervisor → HR → senior management/union).',
              '4. Involvement of courts & tribunals: Fair Work Commission conducts Conciliation (facilitates compromise) and, if unresolved, Arbitration (legally binding decision imposed by commissioner), alongside common law courts for contract breaches.',
            ],
          },
        ],
      },
      {
        id: 'hr-effectiveness',
        title: 'Effectiveness of human resource management',
        syllabusTag: '10.4.5 · Seven indicators of HR effectiveness',
        summary:
          'Businesses evaluate whether their HR strategies are working by tracking seven quantitative and qualitative workforce indicators against internal targets and industry benchmarks.',
        points: [
          {
            heading: 'The 7 indicators of HR effectiveness',
            explanation:
              'Rising negative metrics signal failing HR strategies and prompt corrective action across recruitment, training, rewards, or culture.',
            bullets: [
              '1. Corporate culture: the shared values, attitudes, and norms of the workplace; strong positive culture drives collaboration, loyalty, and discretionary effort.',
              '2. Benchmarking key variables: comparing HR metrics (labour cost per unit, sales per employee, turnover) against industry best practice and historical performance.',
              '3. Changes in staff turnover: rate at which staff leave and must be replaced. High turnover signals poor leadership, uncompetitive pay, or toxic culture and incurs heavy recruitment/training costs.',
              '4. Absenteeism: unplanned employee absences. High rates indicate low morale, burnout, poor job design, or unsafe conditions.',
              '5. Accidents: workplace injuries and lost-time injury frequency rates (LTIFR). Rising accidents highlight weak WHS training or inadequate safety equipment.',
              '6. Levels of disputation: frequency and severity of formal grievances, strikes, stop-work meetings, and FWC claims.',
              '7. Worker satisfaction: measured via engagement surveys, exit interviews, and feedback—strongly correlated with productivity and customer service quality.',
            ],
          },
        ],
        table: {
          caption: 'Diagnostic link between HR indicators and corrective strategies',
          headers: ['Indicator Warning Sign', 'Likely Underlying Cause', 'Recommended HR Strategy'],
          rows: [
            ['Rising staff turnover', 'Uncompetitive pay, poor leadership, lack of growth', 'Review rewards, leadership training, career pathways'],
            ['High absenteeism', 'Burnout, boredom, low morale, stress', 'Job enrichment, flexible hours, participative leadership'],
            ['Increasing accidents', 'Inadequate WHS training or equipment', 'WHS audit, mandatory induction & refresher training'],
            ['Frequent disputes', 'Breakdown in trust or unfair conditions', 'Open negotiation, mediation, formal grievance procedures'],
          ],
        },
      },
    ],
  },
];

export const BUSINESS_STUDIES_NOTES: SubjectNotes = {
  subjectId: 'business-studies',
  subjectName: 'Business Studies',
  code: 'BUS-11/12',
  overview:
    'Complete NESA Stage 6 Business Studies study notes covering all Preliminary (9.1–9.3) and HSC (10.1–10.4) modules, key terms, formulas, ratios, and exam frameworks.',
  modules: BUSINESS_STUDIES_NOTE_MODULES,
};
