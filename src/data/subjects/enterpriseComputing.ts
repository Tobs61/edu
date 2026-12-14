import { SubjectNode } from '../types';

export const ENTERPRISE_COMPUTING: SubjectNode = {
  id: 'enterprise-computing',
  name: 'Enterprise Computing',
  code: 'EC-11/12',
  units: '2 Units',
  accentHex: '#A3A3A3',
  overview:
    'NESA Enterprise Computing 11–12 Syllabus (2022) covering Year 11 Interactive media and the user experience, Networking systems and social computing, and Principles of cybersecurity, and Year 12 Data science, Data visualisation, Intelligent systems, and Enterprise project.',
  examFormat: 'Year 11 (120 hrs) · Year 12 (120 hrs) · Major Enterprise Project',
  modules: [
    {
      id: 'ec-interactive-media',
      code: 'EC-11-01–11',
      title: 'Interactive media and the user experience',
      year: 'Year 11',
      hours: '40 hrs',
      summary:
        'Ubiquity of interactive media, human behaviour and digital identities, capturing and digitising assets, and designing UX/UI web-based interactive media systems.',
      syllabusSections: [
        {
          heading: 'Ubiquity of interactive media',
          dotPoints: [
            'Investigate how interactive media and the user experience (UX) is used to communicate information to an audience',
            'Investigate social, ethical and legal issues when developing and implementing interactive media systems',
            {
              text: 'Research the evolution of interactive media',
              subHeading: 'Including:',
              subPoints: [
                'prevalence of blogs, online video and digital radio',
                'privacy issues and the use of intellectual property, including Indigenous Cultural and Intellectual Property (ICIP)',
              ],
            },
            {
              text: 'Describe the contribution of interactive media systems to a range of enterprises',
              subHeading: 'Including:',
              subPoints: [
                'how simulation, gamification and augmented reality (AR) support online training and learning',
                'how streaming services, gaming and virtual reality (VR) improve access to entertainment',
                'how specialist apps support delivery tracking, advertising and communication',
              ],
            },
            'Evaluate the performance requirements of hardware for specific interactive media projects',
            {
              text: 'Explain how interactive media systems can support creative processes',
              subHeading: 'Including:',
              subPoints: ['sandbox gaming', 'social media', 'digital creative commons'],
            },
            'Examine how human behaviour may be influenced by interactive media, including opportunities for people with disability to explore and participate in their environment',
            {
              text: 'Investigate how digital marketing techniques influence consumer behaviour',
              subHeading: 'Including:',
              subPoints: [
                'guided choice (nudging)',
                'default settings, including cookies',
                'autofill',
                'pop-ups promoting online shopping',
              ],
            },
            {
              text: 'Evaluate social media applications that encourage human connections',
              subHeading: 'Including:',
              subPoints: [
                'crowdsourcing through a social media app',
                'learning via massive online open courses (MOOCs)',
                'gaming platforms that encourage massive multiplayer online games (MMOGs)',
              ],
            },
            {
              text: 'Explore how interactive media platforms support the creation of digital identities',
              subHeading: 'Including:',
              subPoints: [
                'personal e-profiles',
                'identifier versus identity',
                'profiling and auto-profiling',
                'privacy settings',
              ],
            },
          ],
        },
        {
          heading: 'Capture, store and integrate data',
          dotPoints: [
            'Select and use appropriate file formats for a defined purpose',
            'Use software to develop elements of interactive media in a project',
            'Use hardware and software to digitise assets for use in interactive media systems, including lossy and lossless data compression',
            'Explain how the user interface (UI) impacts on the user experience (UX)',
            'Apply design tools and techniques to develop an engaging UI',
          ],
        },
        {
          heading: 'Create interactive media systems',
          dotPoints: [
            'Apply design thinking to develop a front-end, web-based interactive media system incorporating UX and UI principles',
            'Develop and publish an interactive work of data journalism',
            'Select an appropriate project management approach to develop an interactive media-based solution',
            {
              text: 'Apply features of user interaction and UX within web-based systems',
              subHeading: 'Including:',
              subPoints: [
                'communication processes via social media',
                'search, sort and selection processes via online retail services',
                'online gaming platforms',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'ec-networking',
      code: 'EC-11-01–11',
      title: 'Networking systems and social computing',
      year: 'Year 11',
      hours: '40 hrs',
      summary:
        'Human-centric computing, IoT/IoMe, cloud storage and digital workflows, network architecture and graph theory, and creating secure networks.',
      syllabusSections: [
        {
          heading: 'Introduction to human-centric computing',
          dotPoints: [
            {
              text: 'Investigate the effects of disruptive technology on everyday computing',
              subHeading: 'Including:',
              subPoints: [
                'effects on the individual',
                'innovations in infrastructure, hardware and software',
                'trends and technology buzzwords',
              ],
            },
            'Investigate the application of graph and network theory in the design of social networks',
            'Describe how web applications and dedicated apps for mobile devices influence the success of social networking',
            {
              text: 'Investigate how the development of hardware and software has influenced the adoption of the Internet of Things (IoT) and the Internet of Me (IoMe)',
              subHeading: 'Including:',
              subPoints: [
                'impact on the individual',
                'impact on enterprise, including edge computing',
                'hardware infrastructure',
                'software protocols',
                'data backup',
                'regulation, compliance and cybersecurity',
              ],
            },
            'Outline the business and individual cultural characteristics that contribute to the success of start-ups',
          ],
        },
        {
          heading: 'Storage and workflow in enterprise networks',
          dotPoints: [
            {
              text: 'Investigate how the developments in network connectivity and speed have influenced work practices within an enterprise',
              subHeading: 'Including:',
              subPoints: [
                'remote working opportunities',
                'file sharing',
                'task delegation and monitoring',
              ],
            },
            'Examine the benefits and limitations of digital workflows operating in an enterprise',
            {
              text: 'Investigate data storage requirements for an enterprise',
              subHeading: 'Including:',
              subPoints: ['capacity', 'accessibility', 'location', 'security'],
            },
            {
              text: 'Explore cloud computing services',
              subHeading: 'Including:',
              subPoints: [
                'Infrastructure as a Service (IaaS)',
                'Software as a Service (SaaS)',
                'Platform as a Service (PaaS)',
              ],
            },
            {
              text: 'Compare different types of cloud-based data storage in terms of access and services',
              subHeading: 'Including:',
              subPoints: [
                'public cloud',
                'private cloud',
                'hybrid cloud',
                'non-cloud on premises',
              ],
            },
          ],
        },
        {
          heading: 'Network architecture and infrastructure',
          dotPoints: [
            {
              text: 'Describe key components of an organisation’s information technology infrastructure',
              subHeading: 'Including:',
              subPoints: [
                'networking, including servers, storage and end-point devices',
                'on-premises computing',
                'cloud computing',
              ],
            },
            'Describe how transmission media is used in networks',
            {
              text: 'Explain factors that interfere with the transmission of data across a computer and social network',
              subHeading: 'Including:',
              subPoints: ['distance', 'topography', 'physical barriers', 'environmental barriers'],
            },
            {
              text: 'Investigate ways to improve data flow within a system, considering proximity and modes of connectivity',
              subHeading: 'Including:',
              subPoints: [
                'size, location and power of antennae when using satellite and microwave',
                'traffic filtering',
                'flow scheduling and traffic monitoring on telecommunications, including wireless broadband for mobile devices (3G→), Bluetooth and wi-fi',
              ],
            },
            {
              text: 'Investigate the application of graph theory and network theory in the design of optimised computer networks',
              subHeading: 'Including:',
              subPoints: ['adjacency', 'centrality', 'connectedness', 'weighted graphs'],
            },
            'Explore device interoperability within an Internet of Things (IoT) based enterprise network, including supervisory control and data acquisition (SCADA)',
            'Investigate communication protocols between devices in an Internet of Things (IoT) network',
            {
              text: 'Explore the benefits of interfacing machine learning (ML) with IoT',
              subHeading: 'Including:',
              subPoints: [
                'data-driven optimisation to enable predictive maintenance and logistics in manufacturing',
                'data acquired from medical imaging to improve accuracy of diagnosis',
                'improving traffic control through ML and sensors',
                'automating soil moisture data collection to manage farm irrigation',
              ],
            },
            {
              text: 'Investigate security measures used to control access to networks',
              subHeading: 'Including:',
              subPoints: [
                'password systems',
                'biometric measures',
                'CAPTCHA',
                'trusted Platform Module (TPM)',
                'automatic software updates',
              ],
            },
            {
              text: 'Examine data security for an intelligent home network',
              subHeading: 'Including:',
              subPoints: [
                'access levels, including universal plug and play (UPnP)',
                'passwords and firewalls',
                'port management on routers and switches',
                'wi-fi device positioning',
                'virtual private networks (VPNs) and hidden networks',
                'backup and disaster recovery',
              ],
            },
          ],
        },
        {
          heading: 'Creating a network',
          dotPoints: [
            'Design and model a network of interconnected devices for a specific purpose',
            'Apply appropriate project management tools to develop a project',
            {
              text: 'Configure devices within a network',
              subHeading: 'Including:',
              subPoints: [
                'naming the device',
                'updating the device',
                'configuring security protocols',
                'connecting to the internet',
              ],
            },
            'Implement procedures and security protocols considering cybersecurity',
            {
              text: 'Explore opportunities for optimising network performance',
              subHeading: 'Including:',
              subPoints: ['improving bandwidth', 'updating drivers and firmware'],
            },
            {
              text: 'Evaluate the role of hardware and software related to the transmission of data',
              subHeading: 'Including:',
              subPoints: ['unsecured data', 'encrypted data', 'infrastructure'],
            },
          ],
        },
      ],
    },
    {
      id: 'ec-cybersecurity',
      code: 'EC-11-01/03/04/06/07/09',
      title: 'Principles of cybersecurity',
      year: 'Year 11',
      hours: '40 hrs',
      summary:
        'Privacy and security principles, social networking vulnerabilities, cybercrime threats, risk matrices, data protection strategies and cyber law and ethics.',
      syllabusSections: [
        {
          heading: 'Understanding privacy and security',
          dotPoints: [
            'Explain privacy, trust and freedom of information with respect to people, systems and data',
            'Describe privacy and security principles associated with access, storage and permissions used by enterprises to collect and interpret data',
            'Investigate how an individual can contribute to maintaining the privacy of their own data',
            {
              text: 'Explore security vulnerabilities of social networking to both an individual and an enterprise',
              subHeading: 'Including:',
              subPoints: [
                'account access',
                'account behaviour',
                'hosting platform security',
                'identity theft',
                'phishing',
                'evil twins',
              ],
            },
            {
              text: 'Describe the attributes of a cybersecurity breach',
              subHeading: 'Including:',
              subPoints: [
                'confidentiality of information',
                'integrity of information',
                'availability of information',
                'privacy implications',
              ],
            },
            {
              text: 'Investigate vulnerabilities exploited by the threat actor involved in a breach, such as the impact on various elements',
              subHeading: 'Including:',
              subPoints: ['data', 'people', 'processes', 'technology'],
            },
          ],
        },
        {
          heading: 'Security awareness',
          dotPoints: [
            {
              text: 'Investigate cybercrime threats to an enterprise',
              subHeading: 'Including:',
              subPoints: [
                'hacking',
                'phishing, including smishing',
                'scamming',
                'bots and botnets',
                'employee action causing a vulnerability',
              ],
            },
            {
              text: 'Research hardware and software strategies used to protect data',
              subHeading: 'Including:',
              subPoints: [
                'isolation',
                'physical security',
                'biometrics',
                'password protection, encryption and permissions',
                'multi-factor authentication',
                'back up and disaster recovery',
                'firewalls',
                'antivirus and anti-malware',
              ],
            },
            {
              text: 'Investigate cyber risk management',
              subHeading: 'Including:',
              subPoints: [
                'implementing a cybersecurity strategy with ongoing training',
                'identifying and managing vulnerabilities',
                'assessing the impact of a breach',
                'controlling damage and loss',
              ],
            },
            {
              text: 'Assess cyber risk by implementing risk-management strategies using a risk matrix',
              subHeading: 'Including:',
              subPoints: [
                'internal and external vulnerabilities',
                'threat landscape',
                'impact of exposure',
                'likelihood of exploitation',
              ],
            },
          ],
        },
        {
          heading: 'Cyber law and ethics',
          dotPoints: [
            {
              text: 'Explain impacts of cybersecurity breaches on the individual, organisation and society',
              subHeading: 'Including:',
              subPoints: [
                'financial loss',
                'reputational damage',
                'operational disruptions',
                'legal and regulatory ramifications',
              ],
            },
            'Identify laws and legislation associated with cybersecurity',
            'Explore current and emerging cybercrime threats to an enterprise',
          ],
        },
      ],
    },
    {
      id: 'ec-data-science',
      code: 'EC-12-01–08/10/11',
      title: 'Data science',
      year: 'Year 12',
      hours: '30 hrs',
      summary:
        'Collecting, storing and analysing structured and unstructured data, blockchain, big data, data quality and sovereignty, spreadsheets, relational databases (SQL) and ML analytics.',
      syllabusSections: [
        {
          heading: 'Collecting, storing and analysing data',
          dotPoints: [
            'Explore the difference between quantitative and qualitative data',
            'Determine which data types are used to represent quantitative and qualitative data',
            'Explore nominal, ordinal, interval and ratio levels of measurement applied to data',
            'Investigate data sampling, including manual and computerised methods of active and passive data collection',
            'Assess the relevance, accuracy, validity and reliability of primary and secondary data',
            'Investigate how informatics supports the development of a deeper understanding of data',
            'Interpret and present data using graphs, infographics, dashboards, reports, network diagrams and maps',
            'Investigate structured and unstructured datasets',
            'Explore the use of likes, emoticons and memes as forms of alternative data as sources of feedback',
            {
              text: 'Examine the impact of errors, uncertainty and limitations in data',
              subHeading: 'Including:',
              subPoints: ['data sources', 'raw data versus processed data', 'data bias'],
            },
            {
              text: 'Explain how blockchain technology is used to manage and verify data',
              subHeading: 'Including:',
              subPoints: [
                'online voting',
                'online identities',
                'tracking items of value',
                'recordkeeping',
              ],
            },
            {
              text: 'Examine software features that affect the privacy and security of data',
              subHeading: 'Including:',
              subPoints: [
                'autofill',
                'public or private connections',
                'checkbox',
                'terms of agreement',
              ],
            },
            'Explore the use of big data and data warehousing, considering volume, variety and velocity',
            'Explore the risks and benefits of data mining',
            {
              text: 'Analyse the impact of data scale',
              subHeading: 'Including:',
              subPoints: [
                'volume of raw data',
                'storage',
                'real-time and continuous streaming',
                'opportunities for machine learning (ML)',
                'changes in human behaviour',
                'ethical implications, including digital footprints',
              ],
            },
            {
              text: 'Evaluate the effectiveness of different methods for data storage',
              subHeading: 'Including:',
              subPoints: [
                'local storage',
                'cloud storage',
                'portable storage media',
                'data warehouses',
              ],
            },
          ],
        },
        {
          heading: 'Data quality',
          dotPoints: [
            'Investigate the ethical use of data for social or enterprise research purposes',
            {
              text: 'Explore social, ethical and legal issues associated with using data',
              subHeading: 'Including:',
              subPoints: [
                'bias',
                'accuracy of the collected data',
                'metadata',
                'copyright and acknowledgement of source data',
                'intellectual property and respect for ownership, including Indigenous Cultural and Intellectual Property (ICIP)',
                'permissions, rights and privacy of individuals, including cultural responsibility',
                'security',
              ],
            },
            {
              text: 'Investigate the legal issues surrounding data collection and handling',
              subHeading: 'Including:',
              subPoints: [
                'legislation',
                'authorities responsible for data protection',
                'data sovereignty of Aboriginal and Torres Strait Islander Peoples',
              ],
            },
            {
              text: 'Investigate the influence of curated and communicated data on social behaviour',
              subHeading: 'Including:',
              subPoints: [
                'data literacy',
                'timeframes',
                'signals impacting on behaviour',
                'data swamps',
                'educating users',
              ],
            },
          ],
        },
        {
          heading: 'Processing and presenting data',
          dotPoints: [
            'Summarise data using a spreadsheet',
            'Collate information using spreadsheet analysis features, including charts, statistical analysis and what-if modelling',
            {
              text: 'Filter, group and sort data in a spreadsheet to process and display information',
              subHeading: 'Including:',
              subPoints: [
                'linking multiple sheets to extract data and create summaries',
                'applying conditional formatting',
                'making data comparisons',
                'designing forms and reports',
              ],
            },
            {
              text: 'Apply spreadsheet analysis features to develop a data dashboard',
              subHeading: 'Including:',
              subPoints: ['graphs', 'pivot tables and slicers'],
            },
            'Develop a flat-file database',
            {
              text: 'Apply computational thinking to design a relational database with appropriate user views',
              subHeading: 'Including:',
              subPoints: [
                'develop a data dictionary',
                'linking tables via key fields',
                'sort and search data, including using structured query language (SQL)',
                'using forms and reports',
              ],
            },
            'Explore how machine learning and statistical modelling are used in data analytics to analyse big data, and as a prediction tool',
          ],
        },
      ],
    },
    {
      id: 'ec-data-vis',
      code: 'EC-12-01–08/10/11',
      title: 'Data visualisation',
      year: 'Year 12',
      hours: '30 hrs',
      summary:
        'Telling stories with data, OLAP, data integrity and warehousing, bias, interrogating data visualisations, UX/UI design and creating predictive visualisations.',
      syllabusSections: [
        {
          heading: 'Using data to tell a story',
          dotPoints: [
            {
              text: 'Explain the purposes of data visualisation',
              subHeading: 'Including:',
              subPoints: [
                'simplifying understanding',
                'telling a story',
                'highlighting significant results',
              ],
            },
            'Describe how features of software contribute to a better understanding of datasets through data visualisation, including spreadsheets, creative design applications and combining applications to track trends and forecast',
            'Identify patterns in data by interpreting and comparing datasets for an enterprise, social or ethical issue to highlight trends and for predictive data analytics',
            {
              text: 'Investigate the impact of the evolution of hardware and software on the field of data analytics',
              subHeading: 'Including:',
              subPoints: ['processing power', 'storage/memory', 'communication media'],
            },
            'Describe online analytical processing (OLAP)',
            {
              text: 'Assess data integrity in the development of a data visualisation',
              subHeading: 'Including:',
              subPoints: ['ownership', 'source', 'validation', 'risk'],
            },
            {
              text: 'Explain the impact of enterprise data warehousing on data visualisation',
              subHeading: 'Including:',
              subPoints: [
                'analysis and use of historical data trends and patterns',
                'correlation with current data',
                'data refinement/optimisation',
              ],
            },
            {
              text: 'Explain how big data affects the design and development of data visualisation',
              subHeading: 'Including:',
              subPoints: [
                'scope of visible information',
                'types and depth of insight provided by the data',
              ],
            },
            {
              text: 'Evaluate bias in data collection, storage and analysis when developing visualisations',
              subHeading: 'Including:',
              subPoints: ['accuracy', 'audience', 'data source', 'unconscious bias'],
            },
          ],
        },
        {
          heading: 'Interpreting data visualisations',
          dotPoints: [
            {
              text: 'Evaluate the effectiveness of software tools used to develop data visualisations',
              subHeading: 'Including:',
              subPoints: [
                'spreadsheets used to develop dashboards',
                'presentation software used to present data analysis',
                'business analytics services, including ‘as a service’ products',
                'custom software solutions',
              ],
            },
            {
              text: 'Interrogate data from a data visualisation',
              subHeading: 'Including:',
              subPoints: [
                'interpreting what you see',
                'aggregation',
                'filtering',
                'the effect of outliers',
                'reasoning',
              ],
            },
          ],
        },
        {
          heading: 'Designing for user experience',
          dotPoints: [
            'Use graphic design tools to assist in the graphic development of a data visualisation',
            {
              text: 'Explain how user experience (UX) influences the development of effective data visualisations',
              subHeading: 'Including:',
              subPoints: [
                'relevance to the audience',
                'audience interpretation',
                'customisation',
                'live analysis',
              ],
            },
            'Develop and implement criteria for evaluating the effectiveness of user experiences',
            'Investigate the impact of emerging hardware and software technologies on user interface (UI) and UX design and development',
          ],
        },
        {
          heading: 'Creating data visualisations',
          dotPoints: [
            'Research, source, organise and store data appropriate for a data visualisation',
            'Design and develop a data visualisation for a specific scenario to represent trends, patterns and relationships, and illustrate predictive analysis incorporating big data',
            {
              text: 'Investigate and implement methods to maintain data security',
              subHeading: 'Including:',
              subPoints: ['cybersecurity', 'data backup'],
            },
          ],
        },
      ],
    },
    {
      id: 'ec-intelligent-systems',
      code: 'EC-12-01–08/10/11',
      title: 'Intelligent systems',
      year: 'Year 12',
      hours: '30 hrs',
      summary:
        'Decision support and expert systems, inference engines, intelligent hardware, IoT and AI infrastructure, surveillance, rule bases and automated smart systems.',
      syllabusSections: [
        {
          heading: 'Systems and their applications',
          dotPoints: [
            'Investigate applications of decision support systems',
            {
              text: 'Describe categories of decision-making within decision support systems',
              subHeading: 'Including:',
              subPoints: [
                'an infinite set of instructions where judgement may be required (unstructured)',
                'use of a specified set of finite instructions (semi-structured)',
                'automated decisions (structured)',
              ],
            },
            {
              text: 'Investigate common applications of expert systems',
              subHeading: 'Including:',
              subPoints: ['diagnosis', 'monitoring', 'process control', 'scheduling and planning'],
            },
            {
              text: 'Describe key features of an expert system',
              subHeading: 'Including:',
              subPoints: [
                'knowledge base',
                'inference engine, including forward chaining and backward chaining',
                'user interface (UI)',
              ],
            },
            {
              text: 'Research factors that have allowed expert systems to advance from rule-based systems to integrate probability',
              subHeading: 'Including:',
              subPoints: [
                'processing power',
                'data availability and access',
                'hardware costs',
                'neural networks',
                'webometrics',
              ],
            },
            {
              text: 'Describe how people’s changing needs have shaped the proliferation of expert systems',
              subHeading: 'Including:',
              subPoints: [
                'the Internet of Things (IoT)',
                'Internet of Me (IoMe)',
                'Industry 4.0',
              ],
            },
            'Describe the operation of simplistic and complex intelligent agents used by search engines, including predictive search strings and the use of voice assistants to initiate interaction',
            {
              text: 'Compare techniques used by different inference engines',
              subHeading: 'Including:',
              subPoints: [
                'truth maintenance',
                'hypothetical reasoning',
                'heuristic knowledge and fuzzy logic',
                'ontology classification',
              ],
            },
            {
              text: 'Investigate the hardware used in an intelligent system',
              subHeading: 'Including:',
              subPoints: [
                'biometrics',
                'haptics',
                'touch and gesture',
                'virtual and augmented reality (VR/AR)',
                'voice and sound',
                'microcontrollers',
                'sensors, actuators and motors',
              ],
            },
            {
              text: 'Explore how computational thinking can be integrated into the design and development of an intelligent system',
              subHeading: 'Including:',
              subPoints: ['decomposition', 'pattern recognition', 'abstraction', 'algorithms'],
            },
            'Communicate the logical processes performed by an intelligent system by using flowcharts, data flow diagrams and infographics',
            {
              text: 'Investigate the disruptive effects of intelligent systems',
              subHeading: 'Including:',
              subPoints: [
                'multitasking versus digital distraction',
                'working differently to complete the same task',
                'automation of enterprise and manufacturing processes',
                'impact of artificial intelligence (AI) on employment',
              ],
            },
            'Investigate social and ethical issues to be considered when developing, implementing and using intelligent systems',
            'Investigate current and emerging technologies associated with intelligent systems, including AI',
            'Explain how intelligent systems combine innovative techniques and technologies to meet the needs of enterprise',
          ],
        },
        {
          heading: 'Data and intelligent systems',
          dotPoints: [
            {
              text: 'Investigate the infrastructure requirements for an intelligent network in an enterprise with devices linked through an Internet of Things (IoT)',
              subHeading: 'Including:',
              subPoints: [
                'networks with servers, local and cloud storage, and end-point devices',
                'communication links that enable the efficient control and flow of data',
              ],
            },
            'Explore collection, type, storage, processing, application and transmission of relevant and surplus data in an intelligent IoT network',
            {
              text: 'Investigate the application of simulation, data modelling and the automation of systems in a range of enterprises',
              subHeading: 'Including:',
              subPoints: ['education and training', 'business analytics', 'high-risk applications'],
            },
            {
              text: 'Explain the role of intelligent systems in surveillance',
              subHeading: 'Including:',
              subPoints: [
                'closed circuit television (CCTV)',
                'biometric scanning',
                'customer loyalty schemes',
                'fraud prevention',
                'sniffing',
                'trolling',
              ],
            },
            'Explain how AI supports efficiency in an IoT network',
          ],
        },
        {
          heading: 'Creating intelligent systems',
          dotPoints: [
            'Develop a set of rules and facts that could be used within an expert system to draw conclusions',
            'Apply certainty factors to construct a decision tree for a proposed expert system',
            'Verify the sources of data used in a decision support system',
            'Use a flowchart to develop a knowledge base of IF-THEN rules to be used by an expert system',
            'Design and model an automated smart system using a range of inputs and outputs',
            'Implement automated processing using software',
            'Assess the output produced by a decision support system, including graphing to detail the success of decisions, and comparing the proposed versus the actual outputs',
            {
              text: 'Explain how expert systems contribute to the efficiency of intelligent systems',
              subHeading: 'Including:',
              subPoints: [
                'supercomputers',
                'digital assistants',
                'autonomous vehicles',
                'streaming services',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'ec-project',
      code: 'EC-12-06–11',
      title: 'Enterprise project',
      year: 'Year 12',
      hours: '30 hrs',
      summary:
        'Managing and documenting a major enterprise computing project through identifying and defining, researching and planning, producing and implementing, and testing and evaluating.',
      syllabusSections: [
        {
          heading: 'Identifying and defining',
          dotPoints: [
            {
              text: 'Describe the tools and processes used to manage and document the development of an enterprise system',
              subHeading: 'Including:',
              subPoints: [
                'problem definition',
                'time and resource management, including Gantt charts',
                'an iterative approach',
                'production process and technical skills',
                'testing and evaluation',
              ],
            },
            {
              text: 'Explain the effect of the changing nature of enterprise on the development of projects',
              subHeading: 'Including:',
              subPoints: [
                'offshore development',
                'working remotely',
                'freelance work',
                'enabling the growth of start-ups',
              ],
            },
          ],
        },
        {
          heading: 'Researching and planning',
          dotPoints: [
            {
              text: 'Investigate tools that support the design and development of an enterprise system',
              subHeading: 'Including:',
              subPoints: [
                'online collaboration',
                'time/task action plans',
                'process diary, including ongoing evaluation',
                'budget',
                'system flowcharts',
                'data flow diagrams',
                'decision trees',
              ],
            },
            'Describe how computational, design and systems thinking skills are used in the design and development of an enterprise system',
            {
              text: 'Select key collaborating and managing criteria appropriate to the development of an enterprise project',
              subHeading: 'Including:',
              subPoints: [
                'designing for ease of operation and maintenance',
                'clarifying each of the relevant informatics within the new system',
                'outlining the role of the participants, data and components used in the system',
                'negotiating user/client needs and wants',
                'working collaboratively',
              ],
            },
          ],
        },
        {
          heading: 'Producing and implementing',
          dotPoints: [
            {
              text: 'Apply tools to inform the requirements and limitations of an enterprise system',
              subHeading: 'Including:',
              subPoints: [
                'interviews',
                'surveys',
                'analytical reports',
                'prototypes',
                'presentations of research results',
              ],
            },
            {
              text: 'Explore and apply the most suitable development approach to develop, modify and implement an enterprise system',
              subHeading: 'Including:',
              subPoints: [
                'waterfall (structured)',
                'agile',
                'prototyping',
                'end-user',
                'outsourcing',
              ],
            },
            {
              text: 'Develop an implementation plan and test its feasibility for an enterprise computing system',
              subHeading: 'Including:',
              subPoints: [
                'design thinking',
                'thinking and design tools, including storyboards, Gantt chart, decision tree',
                'risk analysis',
                'hardware and software integration',
                'training',
                'preferred system implementation method',
                'methodology for testing the system',
              ],
            },
          ],
        },
        {
          heading: 'Testing and evaluating',
          dotPoints: [
            {
              text: 'Verify and validate an enterprise computing system',
              subHeading: 'Including:',
              subPoints: [
                'evaluating test data',
                'trialling the operation and maintenance documentation',
                'reviewing the impact of system implementation within relevant environments',
                'modifying designs to improve functionality',
                'testing, evaluating and maintaining the developed enterprise computing system',
              ],
            },
          ],
        },
      ],
    },
  ],
};
