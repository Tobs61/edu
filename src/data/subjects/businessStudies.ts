import { SubjectNode } from '../types';

export const BUSINESS_STUDIES: SubjectNode = {
  id: 'business-studies',
  name: 'Business Studies',
  code: 'BUS-11/12',
  units: '2 Units',
  accentHex: '#FBBF24',
  overview:
    'NESA Business Studies Stage 6 Syllabus (2010, updated August 2013) covering Preliminary (Nature of business, Business management, Business planning) and HSC (Operations, Marketing, Finance, Human resources).',
  examFormat: 'Preliminary (120 hrs, SME focus) · HSC (120 hrs, large/global business focus)',
  modules: [
    {
      id: 'bs-nature',
      code: 'PRELIM 9.1',
      title: 'Nature of business',
      year: 'Year 11',
      hours: '24 hrs (20%)',
      summary: 'The focus of this topic is the role and nature of business in a changing business environment.',
      syllabusSections: [
        {
          heading: 'Students learn to: examine contemporary business issues to:',
          dotPoints: [
            'discuss the global expansion of one Australian business',
            'discuss the expansion into Australia of one global business',
            'explain how changes in external influences have contributed to the growth of the tertiary, quaternary and quinary industries in Australia',
            'identify problems that arise for stakeholders when companies go into liquidation',
          ],
        },
        {
          heading: 'Students learn to: investigate aspects of business using hypothetical situations and actual business case studies to:',
          dotPoints: [
            'distinguish between the different types of businesses',
            'identify actual businesses at different stages in the business life cycle',
            'outline possible business strategies appropriate for different stages in the business life cycle',
          ],
        },
        {
          heading: 'Students learn about: role of business',
          dotPoints: [
            {
              text: 'the nature of a business',
              subPoints: [
                'producing goods and services',
                'profit, employment, incomes, choice, innovation, entrepreneurship and risk, wealth and quality of life',
              ],
            },
          ],
        },
        {
          heading: 'Students learn about: types of businesses',
          dotPoints: [
            {
              text: 'classification of business',
              subPoints: [
                'size – small to medium enterprises (SMEs), large',
                'local, national, global',
                'industry – primary, secondary, tertiary, quaternary, quinary',
                'legal structure – sole trader, partnership, private company, public company, government enterprise',
              ],
            },
            {
              text: 'factors influencing choice of legal structure',
              subPoints: ['size, ownership, finance'],
            },
          ],
        },
        {
          heading: 'Students learn about: influences in the business environment',
          dotPoints: [
            'external influences – economic, financial, geographic, social, legal, political, institutional, technological, competitive situation, markets',
            'internal influences – products, location, resources, management and business culture',
            'stakeholders',
          ],
        },
        {
          heading: 'Students learn about: business growth and decline',
          dotPoints: [
            {
              text: 'stages of the business life cycle',
              subPoints: ['establishment', 'growth', 'maturity', 'post-maturity'],
            },
            'responding to challenges at each stage of the business life cycle',
            'factors that can contribute to business decline',
            'voluntary and involuntary cessation – liquidation',
          ],
        },
      ],
    },
    {
      id: 'bs-management',
      code: 'PRELIM 9.2',
      title: 'Business management',
      year: 'Year 11',
      hours: '48 hrs (40%)',
      summary: 'The focus of this topic is the nature and responsibilities of management in the business environment.',
      syllabusSections: [
        {
          heading: 'Students learn to: examine contemporary business issues to:',
          dotPoints: [
            'discuss strategies that could reconcile the conflicting interests of stakeholders',
            'compare and contrast approaches to management',
            'explain the benefits of quality management practices',
          ],
        },
        {
          heading: 'Students learn to: investigate aspects of business using hypothetical situations and actual business case studies to:',
          dotPoints: [
            'identify the qualities of managers who have exhibited high personal and ethical standards',
            'analyse different ways of coordinating key business functions for an SME',
            'examine effective cash flow management',
            'assess the role of the income statement and the balance sheet when describing the financial performance of a business',
            'explain how SMEs manage change effectively',
          ],
        },
        {
          heading: 'Students learn about: nature of management',
          dotPoints: [
            'features of effective management',
            {
              text: 'skills of management',
              subPoints: [
                'interpersonal, communication, strategic thinking, vision, problem-solving, decision-making, flexibility, adaptability to change, reconciling the conflicting interests of stakeholders',
              ],
            },
            {
              text: 'achieving business goals',
              subPoints: [
                'profits, market share, growth, share price, social, environmental',
                'achieving a mix of the above goals',
                'staff involvement – innovation, motivation, mentoring, training',
              ],
            },
          ],
        },
        {
          heading: 'Students learn about: management approaches',
          dotPoints: [
            {
              text: 'classical approach',
              subPoints: [
                'management as planning, organising and controlling',
                'hierarchical organisational structure',
                'autocratic leadership style',
              ],
            },
            {
              text: 'behavioural approach',
              subPoints: [
                'management as leading, motivating, communicating',
                'teams',
                'participative/democratic leadership style',
              ],
            },
            {
              text: 'contingency approach',
              subPoints: ['adapting to changing circumstances'],
            },
          ],
        },
        {
          heading: 'Students learn about: management process',
          dotPoints: [
            'coordinating key business functions and resources',
            {
              text: 'operations',
              subPoints: ['goods and/or services', 'the production process', 'quality management'],
            },
            {
              text: 'marketing',
              subPoints: ['identification of the target market', 'marketing mix'],
            },
            {
              text: 'finance',
              subPoints: ['cash flow statement', 'income statement', 'balance sheet'],
            },
            {
              text: 'human resources',
              subPoints: [
                'recruitment',
                'training',
                'employment contracts',
                'separation – voluntary/involuntary',
              ],
            },
            'ethical business behaviour',
          ],
        },
        {
          heading: 'Students learn about: management and change',
          dotPoints: [
            'responding to internal and external influences',
            {
              text: 'managing change effectively',
              subPoints: [
                {
                  text: 'identifying the need for change',
                  subPoints: ['business information systems'],
                },
                'setting achievable goals',
                'resistance to change',
                'management consultants',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'bs-planning',
      code: 'PRELIM 9.3',
      title: 'Business planning',
      year: 'Year 11',
      hours: '48 hrs (40%)',
      summary: 'The focus of this topic is the processes of establishing and planning a small to medium enterprise.',
      syllabusSections: [
        {
          heading: 'Students learn to: examine contemporary business issues to:',
          dotPoints: [
            'discuss the influence of government on SMEs',
            'assess the effect of two changes in the business environment on SMEs',
          ],
        },
        {
          heading: 'Students learn to: investigate aspects of business using hypothetical situations and actual business case studies to:',
          dotPoints: [
            'explain how the business plan is determined in at least one SME',
            'explain how SMEs can enter the global market for long-term growth',
            'identify ways that SMEs gain a competitive advantage',
          ],
        },
        {
          heading: 'Students learn to: prepare a small business plan:',
          dotPoints: [
            'based on a hypothetical or actual business',
            'presented in a business plan/report format',
          ],
        },
        {
          heading: 'Students learn about: Small to medium enterprises',
          dotPoints: ['definition', 'role', 'economic contribution', 'success and/or failure'],
        },
        {
          heading: 'Students learn about: influences in establishing a small to medium enterprise',
          dotPoints: [
            'personal qualities – qualifications, skills, motivation, entrepreneurship, cultural background, gender',
            'sources of information',
            'the business idea – competition',
            'establishment options – new, existing, franchise',
            'market – goods and/or services, price, location',
            'finance – source, cost',
            'legal – business name, zoning, health and other regulations',
            {
              text: 'human resources',
              subPoints: ['skills', 'costs – wage and non-wage'],
            },
            'taxation – federal and state taxes, local rates and charges',
          ],
        },
        {
          heading: 'Students learn about: the business planning process',
          dotPoints: [
            {
              text: 'sources of planning ideas',
              subPoints: ['situational analysis'],
            },
            {
              text: 'vision, goals and/or objectives',
              subPoints: ['vision', 'business goals', 'long-term growth'],
            },
            {
              text: 'organising resources',
              subPoints: ['operations', 'marketing', 'finance', 'human resources'],
            },
            {
              text: 'forecasting',
              subPoints: [
                'total revenue, total cost',
                'break-even analysis',
                'cash flow projections',
              ],
            },
            {
              text: 'monitoring and evaluations',
              subPoints: ['sales', 'budgets', 'profit'],
            },
            'taking corrective action',
          ],
        },
        {
          heading: 'Students learn about: critical issues in business success and failure',
          dotPoints: [
            'importance of a business plan',
            'management – staffing and teams',
            'trend analysis',
            'identifying and sustaining competitive advantage',
            'avoiding over-extension of finance and other resources',
            'using technology',
            'economic conditions',
          ],
        },
      ],
    },
    {
      id: 'bs-operations',
      code: 'HSC 10.1',
      title: 'Operations',
      year: 'Year 12',
      hours: '30 hrs (25%)',
      summary: 'The focus of this topic is the strategies for effective operations management in large businesses.',
      syllabusSections: [
        {
          heading: 'Students learn to: examine contemporary business issues to:',
          dotPoints: [
            'discuss the balance between cost and quality in operations strategy',
            'examine the impact of globalisation on operations strategy',
            'identify the breadth of government policies that affect operations management',
            'explain why corporate social responsibility is a key concern in operations management',
          ],
        },
        {
          heading: 'Students learn to: investigate aspects of business using hypothetical situations and actual business case studies to:',
          dotPoints: [
            'describe the features of operations management for businesses in a tertiary industry',
            'assess the relationship between operations and the other key business functions in two actual businesses',
            'explain how operations strategy can help a business sustain its competitive advantage',
            'recommend possible operations strategies for one hypothetical business',
          ],
        },
        {
          heading: 'Students learn about: role of operations management',
          dotPoints: [
            'strategic role of operations management – cost leadership, good/service differentiation',
            'goods and/or services in different industries',
            'interdependence with other key business functions',
          ],
        },
        {
          heading: 'Students learn about: influences',
          dotPoints: [
            'globalisation, technology, quality expectations, cost-based competition, government policies, legal regulation, environmental sustainability',
            {
              text: 'corporate social responsibility',
              subPoints: [
                'the difference between legal compliance and ethical responsibility',
                'environmental sustainability and social responsibility',
              ],
            },
          ],
        },
        {
          heading: 'Students learn about: operations processes',
          dotPoints: [
            {
              text: 'inputs',
              subPoints: [
                'transformed resources (materials, information, customers)',
                'transforming resources (human resources, facilities)',
              ],
            },
            {
              text: 'transformation processes',
              subPoints: [
                'the influence of volume, variety, variation in demand and visibility (customer contact)',
                'sequencing and scheduling – Gantt charts, critical path analysis',
                'technology, task design and process layout',
                'monitoring, control and improvement',
              ],
            },
            {
              text: 'outputs',
              subPoints: ['customer service', 'warranties'],
            },
          ],
        },
        {
          heading: 'Students learn about: operations strategies',
          dotPoints: [
            'performance objectives – quality, speed, dependability, flexibility, customisation, cost',
            'new product or service design and development',
            'supply chain management – logistics, e-commerce, global sourcing',
            'outsourcing – advantages and disadvantages',
            'technology – leading edge, established',
            'inventory management – advantages and disadvantages of holding stock, LIFO (last-in-first-out), FIFO (first-in-first-out), JIT (just-in-time)',
            {
              text: 'quality management',
              subPoints: ['control', 'assurance', 'improvement'],
            },
            'overcoming resistance to change – financial costs, purchasing new equipment, redundancy payments, retraining, reorganising plant layout, inertia',
            'global factors – global sourcing, economies of scale, scanning and learning, research and development',
          ],
        },
      ],
    },
    {
      id: 'bs-marketing',
      code: 'HSC 10.2',
      title: 'Marketing',
      year: 'Year 12',
      hours: '30 hrs (25%)',
      summary: 'The focus of this topic is the main elements involved in the development and implementation of successful marketing strategies.',
      syllabusSections: [
        {
          heading: 'Students learn to: examine contemporary business issues to:',
          dotPoints: [
            'explain why goods and/or services are central to both marketing and operations',
            'examine why ethical behaviour and government regulation are important in marketing',
            'assess why a mix of promotional strategies is important in the marketing of goods and services',
          ],
        },
        {
          heading: 'Students learn to: investigate aspects of business using hypothetical situations and actual business case studies to:',
          dotPoints: [
            'evaluate the marketing strategies for a good or service',
            'analyse a marketing plan for a business',
            'explain how globalisation has affected marketing management',
          ],
        },
        {
          heading: 'Students learn about: role of marketing',
          dotPoints: [
            'strategic role of marketing goods and services',
            'interdependence with other key business functions',
            'production, selling, marketing approaches',
            'types of markets – resource, industrial, intermediate, consumer, mass, niche',
          ],
        },
        {
          heading: 'Students learn about: influences on marketing',
          dotPoints: [
            'factors influencing customer choice – psychological, sociocultural, economic, government',
            {
              text: 'consumer laws',
              subPoints: [
                'deceptive and misleading advertising',
                'price discrimination',
                'implied conditions',
                'warranties',
              ],
            },
            'ethical – truth, accuracy and good taste in advertising, products that may damage health, engaging in fair competition, sugging',
          ],
        },
        {
          heading: 'Students learn about: marketing process',
          dotPoints: [
            'situational analysis – SWOT, product life cycle',
            'market research',
            'establishing market objectives',
            'identifying target markets',
            'developing marketing strategies',
            'implementation, monitoring and controlling – developing a financial forecast; comparing actual and planned results, revising the marketing strategy',
          ],
        },
        {
          heading: 'Students learn about: marketing strategies',
          dotPoints: [
            'market segmentation, product/service differentiation and positioning',
            {
              text: 'products – goods and/or services',
              subPoints: ['branding', 'packaging'],
            },
            {
              text: 'price including pricing methods – cost, market, competition-based',
              subPoints: [
                'pricing strategies – skimming, penetration, loss leaders, price points',
                'price and quality interaction',
              ],
            },
            {
              text: 'promotion',
              subPoints: [
                'elements of the promotion mix – advertising, personal selling and relationship marketing, sales promotions, publicity and public relations',
                'the communication process – opinion leaders, word of mouth',
              ],
            },
            {
              text: 'place/distribution',
              subPoints: [
                'distribution channels',
                'channel choice – intensive, selective, exclusive',
                'physical distribution issues – transport, warehousing, inventory',
              ],
            },
            'people, processes and physical evidence',
            'e-marketing',
            {
              text: 'global marketing',
              subPoints: [
                'global branding',
                'standardisation',
                'customisation',
                'global pricing',
                'competitive positioning',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'bs-finance',
      code: 'HSC 10.3',
      title: 'Finance',
      year: 'Year 12',
      hours: '30 hrs (25%)',
      summary: 'The focus of this topic is the role of interpreting financial information in the planning and management of a business.',
      syllabusSections: [
        {
          heading: 'Students learn to: examine contemporary business issues to:',
          dotPoints: [
            'explain potential conflicts between short-term and long-term financial objectives',
            'analyse the influence of government and the global market on financial management',
            'identify the limitations of financial reporting',
            'compare the risks involved in domestic and global financial transactions',
          ],
        },
        {
          heading: 'Students learn to: investigate aspects of business using hypothetical situations and actual business case studies to:',
          dotPoints: [
            'calculate key financial ratios',
            'assess business performance using comparative ratio analysis',
            'recommend strategies to improve financial performance',
            'examine ethical financial reporting practices',
          ],
        },
        {
          heading: 'Students learn about: role of financial management',
          dotPoints: [
            'strategic role of financial management',
            {
              text: 'objectives of financial management',
              subPoints: [
                'profitability, growth, efficiency, liquidity, solvency',
                'short-term and long-term',
              ],
            },
            'interdependence with other key business functions',
          ],
        },
        {
          heading: 'Students learn about: influences on financial management',
          dotPoints: [
            'internal sources of finance – retained profits',
            {
              text: 'external sources of finance',
              subPoints: [
                'debt – short-term borrowing (overdraft, commercial bills, factoring), long-term borrowing (mortgage, debentures, unsecured notes, leasing)',
                'equity – ordinary shares (new issues, rights issues, placements, share purchase plans), private equity',
              ],
            },
            'financial institutions – banks, investment banks, finance companies, superannuation funds, life insurance companies, unit trusts and the Australian Securities Exchange',
            'influence of government – Australian Securities and Investments Commission, company taxation',
            'global market influences – economic outlook, availability of funds, interest rates',
          ],
        },
        {
          heading: 'Students learn about: processes of financial management',
          dotPoints: [
            {
              text: 'planning and implementing – financial needs, budgets, record systems, financial risks, financial controls',
              subPoints: [
                'debt and equity financing – advantages and disadvantages of each',
                'matching the terms and source of finance to business purpose',
              ],
            },
            'monitoring and controlling – cash flow statement, income statement, balance sheet',
            {
              text: 'financial ratios',
              subPoints: [
                'liquidity – current ratio ($\\text{current assets} \\div \\text{current liabilities}$)',
                'gearing – debt to equity ratio ($\\text{total liabilities} \\div \\text{total equity}$)',
                'profitability – gross profit ratio ($\\text{gross profit} \\div \\text{sales}$); net profit ratio ($\\text{net profit} \\div \\text{sales}$); return on equity ratio ($\\text{net profit} \\div \\text{total equity}$)',
                'efficiency – expense ratio ($\\text{total expenses} \\div \\text{sales}$), accounts receivable turnover ratio ($\\text{sales} \\div \\text{accounts receivable}$)',
                'comparative ratio analysis – over different time periods, against standards, with similar businesses',
              ],
            },
            'limitations of financial reports – normalised earnings, capitalising expenses, valuing assets, timing issues, debt repayments, notes to the financial statements',
            'ethical issues related to financial reports',
          ],
        },
        {
          heading: 'Students learn about: financial management strategies',
          dotPoints: [
            {
              text: 'cash flow management',
              subPoints: [
                'cash flow statements',
                'distribution of payments, discounts for early payment, factoring',
              ],
            },
            {
              text: 'working capital management',
              subPoints: [
                'control of current assets – cash, receivables, inventories',
                'control of current liabilities – payables, loans, overdrafts',
                'strategies – leasing, sale and lease back',
              ],
            },
            {
              text: 'profitability management',
              subPoints: [
                'cost controls – fixed and variable, cost centres, expense minimisation',
                'revenue controls – marketing objectives',
              ],
            },
            {
              text: 'global financial management',
              subPoints: [
                'exchange rates',
                'interest rates',
                'methods of international payment – payment in advance, letter of credit, clean payment, bill of exchange',
                'hedging',
                'derivatives',
              ],
            },
          ],
        },
      ],
      formulas: [
        '$\\text{Current Ratio} = \\frac{\\text{current assets}}{\\text{current liabilities}}$',
        '$\\text{Debt to Equity Ratio} = \\frac{\\text{total liabilities}}{\\text{total equity}}$',
        '$\\text{Gross Profit Ratio} = \\frac{\\text{gross profit}}{\\text{sales}}, \\quad \\text{Net Profit Ratio} = \\frac{\\text{net profit}}{\\text{sales}}, \\quad \\text{Return on Equity} = \\frac{\\text{net profit}}{\\text{total equity}}$',
        '$\\text{Expense Ratio} = \\frac{\\text{total expenses}}{\\text{sales}}, \\quad \\text{Accounts Receivable Turnover} = \\frac{\\text{sales}}{\\text{accounts receivable}}$',
      ],
    },
    {
      id: 'bs-hr',
      code: 'HSC 10.4',
      title: 'Human resources',
      year: 'Year 12',
      hours: '30 hrs (25%)',
      summary: 'The focus of this topic is the contribution of human resource management to business performance.',
      syllabusSections: [
        {
          heading: 'Students learn to: examine contemporary business issues to:',
          dotPoints: [
            'discuss the influence of government on the process of determining employment contracts',
            'explain how businesses exhibit corporate social responsibility in the management of human resources',
            'analyse the causes of two workplace disputes and the strategies used to resolve them',
            'examine the advantages of a diverse, culturally competent workforce for a global business',
          ],
        },
        {
          heading: 'Students learn to: investigate aspects of business using hypothetical situations and actual business case studies to:',
          dotPoints: [
            'explain the interdependence between human resources and other key business functions',
            'compare the process of negotiating enterprise/collective agreements with the negotiation of individual contracts',
            'discuss the advantages and disadvantages of outsourcing in the global market',
            'evaluate the effectiveness of human resource management for one business and recommend appropriate alternative strategies',
          ],
        },
        {
          heading: 'Students learn about: role of human resource management',
          dotPoints: [
            'strategic role of human resources',
            'interdependence with other key business functions',
            {
              text: 'outsourcing',
              subPoints: ['human resource functions', 'using contractors – domestic, global'],
            },
          ],
        },
        {
          heading: 'Students learn about: key influences',
          dotPoints: [
            'stakeholders – employers, employees, employer associations, unions, government organisations, society',
            {
              text: 'legal – the current legal framework',
              subPoints: [
                'the employment contract – common law (rights and obligations of employers and employees), minimum employment standards, minimum wage rates, awards, enterprise agreements, other employment contracts',
                'work health and safety and workers compensation',
                'antidiscrimination and equal employment opportunity',
              ],
            },
            'economic',
            'technological',
            'social – changing work patterns, living standards',
            'ethics and corporate social responsibility',
          ],
        },
        {
          heading: 'Students learn about: processes of human resource management',
          dotPoints: ['acquisition', 'development', 'maintenance', 'separation'],
        },
        {
          heading: 'Students learn about: strategies in human resource management',
          dotPoints: [
            'leadership style',
            'job design – general or specific tasks',
            'recruitment – internal or external, general or specific skills',
            'training and development – current or future skills',
            'performance management – developmental or administrative',
            'rewards – monetary and non-monetary, individual or group, performance pay',
            'global – costs, skills, supply',
            {
              text: 'workplace disputes',
              subPoints: [
                'resolution – negotiation, mediation, grievance procedures, involvement of courts and tribunals',
              ],
            },
          ],
        },
        {
          heading: 'Students learn about: effectiveness of human resource management',
          dotPoints: [
            {
              text: 'indicators',
              subPoints: [
                'corporate culture',
                'benchmarking key variables',
                'changes in staff turnover',
                'absenteeism',
                'accidents',
                'levels of disputation',
                'worker satisfaction',
              ],
            },
          ],
        },
      ],
    },
  ],
};
