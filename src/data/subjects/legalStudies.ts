import { SubjectNode } from '../types';

export const LEGAL_STUDIES: SubjectNode = {
  id: 'legal-studies',
  name: 'Legal Studies',
  code: 'LEG-11/12',
  units: '2 Units',
  accentHex: '#A78BFA',
  overview:
    'NESA Legal Studies Stage 6 Syllabus (2009) covering Preliminary (The legal system, The individual and the law, Law in practice) and HSC (Crime, Human rights, and Options: Consumers, Global environmental protection, Family, Indigenous peoples, Shelter, Workplace, World order).',
  examFormat: '3 hrs + 5 min reading · Core I & II (50 marks) · Two Options (50 marks)',
  modules: [
    {
      id: 'ls-legal-system',
      code: 'PRELIM PART I',
      title: 'The legal system',
      year: 'Year 11',
      hours: '40% of course time',
      summary:
        'Principal focus: Students develop an understanding of the nature and functions of law through the examination of the law-making processes and institutions.',
      syllabusSections: [
        {
          heading: 'Themes and challenges to be incorporated throughout this topic',
          dotPoints: [
            'the need for law in the operation of society',
            'the importance of the rule of law for society',
            'the relationship between different legal institutions and jurisdictions',
            'the development of law as a reflection of society',
            'influences on the Australian legal system.',
          ],
        },
        {
          heading: '1. Basic legal concepts — Students learn about:',
          dotPoints: [
            'meaning of law',
            'customs, rules and law',
            'values and ethics',
            'characteristics of just laws',
            {
              text: 'nature of justice:',
              subPoints: ['equality', 'fairness', 'access'],
            },
            'procedural fairness (principles of natural justice)',
            'rule of law',
            'anarchy',
            'tyranny',
          ],
        },
        {
          heading: '1. Basic legal concepts — Students learn to:',
          dotPoints: [
            'define law',
            'distinguish between customs, rules, laws, values and ethics',
            'describe the characteristics of just laws and the nature of justice',
            'define and investigate procedural fairness and the rule of law',
            'define anarchy and tyranny',
          ],
        },
        {
          heading: '2. Sources of contemporary Australian law — Students learn about:',
          dotPoints: [
            {
              text: 'common law — British origins, including:',
              subPoints: ['development of common law', 'equity, precedent', 'adversarial system of trial'],
            },
            {
              text: 'common law — court hierarchy:',
              subPoints: ['jurisdiction of state and federal courts'],
            },
            {
              text: 'statute law:',
              subPoints: ['role and structure of parliament', 'legislative process', 'delegated legislation'],
            },
            {
              text: 'the constitution:',
              subPoints: ['division of powers', 'separation of powers', 'role of the High Court'],
            },
            {
              text: 'Aboriginal and Torres Strait Islander Peoples’ customary laws:',
              subPoints: [
                'diverse nature of customary laws',
                'spiritual basis, significance of land and water',
                'family and kinship',
                'ritual and oral traditions',
                'mediation and sanctions',
                'relevance to contemporary Australian law',
              ],
            },
            {
              text: 'international law:',
              subPoints: [
                'differences between domestic and international law',
                'state sovereignty',
                {
                  text: 'sources, including:',
                  subPoints: [
                    'international customary law',
                    'instruments (declarations and treaties)',
                    'legal decisions, writings',
                  ],
                },
                {
                  text: 'role of:',
                  subPoints: [
                    'United Nations',
                    'courts and tribunals',
                    'intergovernmental organisations',
                    'non-government organisations',
                  ],
                },
                'relevance to contemporary Australian law',
              ],
            },
          ],
        },
        {
          heading: '2. Sources of contemporary Australian law — Students learn to:',
          dotPoints: [
            'outline the origin of common law',
            'examine the hierarchy and jurisdiction of state and federal courts',
            'outline the role and structure of parliament and the legislative process',
            'describe the function of delegated legislation',
            'explain the difference between division and separation of powers',
            'examine the role of the High Court in the interpretation of the constitution',
            'examine the characteristics of Aboriginal and Torres Strait Islander Peoples’ customary laws',
            'outline the extent to which Aboriginal and Torres Strait Islander Peoples’ customary laws have been integrated into Australian law',
            'distinguish between domestic and international law and examine the impact of state sovereignty',
            'examine the sources of international law',
            'describe the role of the various organisations involved in international law',
            'examine how international law impacts on and is incorporated into Australian law',
          ],
        },
        {
          heading: '3. Classification of law — Students learn about:',
          dotPoints: [
            {
              text: 'public law',
              subPoints: ['criminal law', 'administrative law', 'constitutional law'],
            },
            {
              text: 'private law (civil law)',
              subPoints: ['contract law', 'tort law', 'property law'],
            },
            'criminal and civil court procedures including legal personnel',
            'common and civil law systems',
            'It is strongly recommended that if possible students should have the opportunity to observe the operation of one or more courts or tribunals in civil and criminal cases.',
          ],
        },
        {
          heading: '3. Classification of law — Students learn to:',
          dotPoints: [
            'outline different types of law',
            'compare the purpose of different types of law',
            'distinguish between civil and criminal court procedures',
            'identify the role of legal personnel involved in the court process',
            'compare and contrast common and civil law systems',
          ],
        },
        {
          heading: '4. Law reform — Students learn about:',
          dotPoints: [
            'conditions that give rise to law reform including: changing social values, new concepts of justice, new technology',
            'agencies of reform including law reform commissions, parliamentary committees, the media, non-government organisations',
            'mechanisms of reform including courts, parliaments, United Nations intergovernmental organizations',
          ],
        },
        {
          heading: '4. Law reform — Students learn to:',
          dotPoints: [
            'examine the conditions that give rise to law reform',
            'describe the role of agencies involved in law reform',
            'examine the operation of the different mechanisms of reform',
          ],
        },
        {
          heading: '5. Law reform in action — Students learn about:',
          leadIn:
            'Two examples of law reform must be studied. Law reform in relation to native title is mandatory. Another example may be taken from list B or may be a topic of the student’s choice.',
          dotPoints: [
            {
              text: 'A) native title',
              subPoints: [
                'terra nullius',
                'the roles of the High Court and federal parliament',
                'major native title decisions',
                'legislation',
              ],
            },
            {
              text: 'B) a contemporary law reform issue (examples of topics that may be studied):',
              subPoints: [
                'young drivers and the law',
                'sport and the law',
                'animal welfare',
                'drug use and the law.',
              ],
            },
          ],
        },
        {
          heading: '5. Law reform in action — Students learn to:',
          dotPoints: [
            'explain why terra nullius was an obstacle to achieving native title',
            'examine the roles of the High Court and federal parliament in recognising native title',
            'examine major Australian native title decisions',
            'assess the effectiveness of the law reform process in achieving just outcomes in regard to native title',
            'identify and investigate a contemporary law reform issue',
            'examine the conditions that give rise to the need for law reform, the agencies of reform and mechanisms of reform',
            'assess the effectiveness of law reform in achieving just outcomes with regard to a contemporary law reform issue.',
          ],
        },
      ],
    },
    {
      id: 'ls-individual-law',
      code: 'PRELIM PART II',
      title: 'The individual and the law',
      year: 'Year 11',
      hours: '30% of course time',
      summary:
        'Principal focus: Students investigate the way in which the law impacts on individuals by referring to legal and non-legal institutions, laws and media reports.',
      syllabusSections: [
        {
          heading: 'Themes and challenges to be incorporated throughout this topic',
          dotPoints: [
            'relationship between justice, law and society',
            'relationship between rights and responsibilities',
            'balancing the rights of individuals with the needs of the state',
            'role of the law in regulating technology',
            'effectiveness of legal mechanisms for achieving justice for individuals and society.',
          ],
        },
        {
          heading: '1. Your rights and responsibilities — Students learn about:',
          dotPoints: [
            'the nature of individual rights',
            'relationship between rights and responsibilities',
          ],
        },
        {
          heading: '1. Your rights and responsibilities — Students learn to:',
          dotPoints: [
            'identify the types of rights to which individuals are entitled',
            'outline the responsibilities of citizens within a society',
            'explain the interrelationship between rights and responsibilities',
          ],
        },
        {
          heading: '2. Resolving disputes — Students learn about:',
          dotPoints: [
            'the roles of the federal and state police and other law enforcement agencies',
            {
              text: 'resolving disputes between individuals:',
              subPoints: ['alternative dispute resolution', 'tribunals', 'courts'],
            },
            {
              text: 'resolving disputes with the state:',
              subPoints: [
                {
                  text: 'non-legal methods:',
                  subPoints: [
                    'media',
                    'members of parliament',
                    'trade unions',
                    'interest groups, including non-government organisations',
                  ],
                },
                {
                  text: 'legal methods:',
                  subPoints: [
                    'internal review',
                    'external review: administrative, judicial, ombudsman, statutory bodies including Australian Human Rights Commission, Independent Commission against Corruption (ICAC), Royal Commissions',
                  ],
                },
              ],
            },
          ],
        },
        {
          heading: '2. Resolving disputes — Students learn to:',
          dotPoints: [
            'outline the roles of law enforcement agencies',
            'identify and examine methods of resolving disputes between individuals',
            'compare and contrast disputes between individuals and those between individuals and the state',
            'assess the effectiveness of methods of resolving disputes',
            'distinguish between non-legal and legal methods of enforcing rights and resolving disputes',
            'assess the effectiveness of dispute resolution processes in achieving justice for and between individuals',
          ],
        },
        {
          heading: '3. Contemporary issue: The individual and technology — Students learn about:',
          dotPoints: [
            'impacts of technology on the individual',
            'legal implications',
            'difficulties with enforcing rights',
            'future directions – the role of law reform',
            {
              text: 'Examples that may be studied could include:',
              subPoints: [
                'misuse of interactive technologies',
                'cyber-bullying',
                'genetic profiling',
                'cyberspace',
                'privacy issues',
                'security and surveillance',
                'mobile phones',
                'copyright.',
              ],
            },
          ],
        },
        {
          heading: '3. Contemporary issue: The individual and technology — Students learn to:',
          dotPoints: [
            'explain the difficulties with enforcing rights',
            'assess the role of law reform in addressing emerging technological issues and enforcing rights',
            'discuss the legal implications of the use of technology and its impact on the individual.',
          ],
        },
      ],
    },
    {
      id: 'ls-law-in-practice',
      code: 'PRELIM PART III',
      title: 'Law in practice',
      year: 'Year 11',
      hours: '30% of course time',
      summary:
        'Principal focus: students investigate contemporary issues that illustrate how the law operates in practice. Can be integrated with Part I and/or Part II of the Preliminary course, or treated as a separate unit.',
      syllabusSections: [
        {
          heading: 'Themes and challenges to be incorporated throughout this topic',
          dotPoints: [
            'the relationship between justice, law and society',
            'the development and reform of law as a reflection of society',
            'the importance of the rule of law',
            'the responsiveness of the legal system in dealing with issues',
            'the effectiveness of legal and non-legal mechanisms in achieving justice for individuals and society.',
          ],
        },
        {
          heading: 'Students learn about:',
          leadIn:
            'Issues that involve an Australian in a domestic jurisdiction, or Australian citizen(s) in another jurisdiction, focusing on the mechanisms for achieving justice and the responsiveness of the legal system when attempts are made to achieve justice. At least TWO contemporary issues should be studied.',
          dotPoints: [
            {
              text: 'Topics that may be studied include — groups or individuals suffering disadvantage:',
              subPoints: [
                'Aboriginal and Torres Strait Islander Peoples',
                'people who have a mental illness or an intellectual or physical disability',
                'migrants',
                'people who are socioeconomically disadvantaged',
                'members of other groups covered by human rights legislation, including anti-discrimination legislation',
                'women',
              ],
            },
            'events which highlight legal issues',
            'individuals or groups in conflict with the state',
            'criminal or civil cases that raise issues of interest to students.',
          ],
        },
        {
          heading: 'Students learn to:',
          dotPoints: [
            'examine at least two contemporary issues that involve Australian citizen(s) in either a domestic or another jurisdiction',
            'describe the legal and non-legal responses to this issue',
            {
              text: 'evaluate the effectiveness of the legal and non-legal responses to this issue.',
              subHeading: 'Criteria to evaluate effectiveness could include:',
              subPoints: [
                'resource efficiency',
                'accessibility',
                'enforceability',
                'responsiveness',
                'protection of individual rights',
                'meeting society’s needs',
                'application of the rule of law',
                'has justice been achieved?',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'ls-crime',
      code: 'HSC CORE I',
      title: 'Crime',
      year: 'Year 12',
      hours: '30% of course time',
      summary:
        'Principal focus: Through the use of a range of contemporary examples, students investigate criminal law, processes and institutions and the tension between community interests and individual rights and freedoms.',
      syllabusSections: [
        {
          heading: 'Themes and challenges to be incorporated throughout this topic',
          dotPoints: [
            'the role of discretion in the criminal justice system',
            'issues of compliance and non-compliance in regard to criminal law',
            'the extent to which law reflects moral and ethical standards',
            'the role of law reform in the criminal justice system',
            'the extent to which the law balances the rights of victims, offenders and society',
            'the effectiveness of legal and non-legal measures in achieving justice.',
          ],
        },
        {
          heading: '1. The nature of crime — Students learn about:',
          dotPoints: [
            'the meaning of crime',
            'the elements of crime: actus reus, mens rea',
            'strict liability offences',
            'causation',
            'categories of crime including offences against the person, offences against the sovereign, economic offences (property/white collar/computer), drug offences, driving offences, public order offences, preliminary crimes (attempts and conspiracy)',
            'summary and indictable offences',
            'parties to a crime including principal in the first degree, principal in the second degree, accessory before the fact, accessory after the fact',
            'factors affecting criminal behaviour',
            'crime prevention: situational and social',
          ],
        },
        {
          heading: '1. The nature of crime — Students learn to:',
          dotPoints: [
            'describe the nature of crime',
            'recognise the different categories of crime',
            'define summary and indictable offences',
            'examine a range of factors that may lead to criminal behaviour',
            'investigate a range of situational and social crime prevention techniques',
          ],
        },
        {
          heading: '2. The criminal investigation process — Students learn about:',
          dotPoints: [
            'police powers',
            'reporting crime',
            'investigating crime: gathering evidence, use of technology, search and seizure, use of warrants',
            'arrest and charge, summons, warrants',
            'bail or remand',
            'detention and interrogation, rights of suspects',
          ],
        },
        {
          heading: '2. The criminal investigation process — Students learn to:',
          dotPoints: [
            'discuss the powers of police in the criminal process',
            'examine the reporting and investigating of crime',
            'assess the effectiveness of the criminal investigation process as a means of achieving justice',
          ],
        },
        {
          heading: '3. Criminal trial process — Students learn about:',
          dotPoints: [
            'court jurisdiction',
            'the adversary system',
            'legal personnel: magistrate, judge, police prosecutor, Director of Public Prosecution, Public Defenders',
            'pleas, charge negotiation',
            'legal representation, including legal aid',
            'burden and standard of proof',
            'use of evidence, including witnesses',
            {
              text: 'defences to criminal charges:',
              subPoints: ['complete defences', 'partial defences to murder'],
            },
            'the role of juries, including verdicts',
          ],
        },
        {
          heading: '3. Criminal trial process — Students learn to:',
          dotPoints: [
            'describe the role of courts in the criminal justice process',
            'discuss the use of the adversary system as a means of achieving justice',
            'examine the role of legal representation in the criminal trial',
            'assess the use of defences to criminal charges in achieving justice',
            'evaluate the effectiveness of the jury system in the criminal trial',
            'assess the effectiveness of the criminal trial process as a means of achieving justice',
          ],
        },
        {
          heading: '4. Sentencing and punishment — Students learn about:',
          dotPoints: [
            'statutory and judicial guidelines',
            'the purposes of punishment: deterrence (specific and general), retribution, rehabilitation, incapacitation',
            'factors affecting a sentencing decision: aggravating and mitigating circumstances',
            'the role of the victim in sentencing',
            'appeals',
            'types of penalties including: no conviction recorded, caution, fine, bond, suspended sentence, probation, criminal infringement notice, penalty units, community service order, home detention, periodic detention, forfeiture of assets, imprisonment, diversionary programs',
            'alternative methods of sentencing including circle sentencing, restorative justice',
            'post-sentencing considerations, including security classification, protective custody, parole, preventative detention, continued detention, sexual offenders’ registration, deportation',
          ],
        },
        {
          heading: '4. Sentencing and punishment — Students learn to:',
          dotPoints: [
            'discuss factors that affect sentencing decisions, including the purposes of punishment and the role of the victim',
            'evaluate the effectiveness of different types of penalties, including diversionary programs',
            'assess the roles of alternative methods of sentencing',
            'examine the implications of post-sentencing considerations in achieving justice',
            'evaluate the effectiveness of sentencing and punishment as a means of achieving justice',
          ],
        },
        {
          heading: '5. Young offenders — Students learn about:',
          dotPoints: [
            'age of criminal responsibility',
            'the rights of children when questioned or arrested',
            'Children’s Court – procedures and operation',
            'penalties for children',
            'alternatives to court',
          ],
        },
        {
          heading: '5. Young offenders — Students learn to:',
          dotPoints: [
            'discuss the issues surrounding the age of criminal responsibility',
            'explain why young offenders are treated differently in the criminal justice system',
            'assess the effectiveness of the criminal justice system when dealing with young offenders',
          ],
        },
        {
          heading: '6. International crime — Students learn about:',
          dotPoints: [
            {
              text: 'categories of international crime, including:',
              subPoints: ['crimes against the international community', 'transnational crimes'],
            },
            {
              text: 'dealing with international crime:',
              subPoints: ['domestic and international measures', 'limitations.'],
            },
          ],
        },
        {
          heading: '6. International crime — Students learn to:',
          dotPoints: [
            'define international crime',
            'describe the various measures used to deal with international crime',
            'evaluate the effectiveness of the domestic and international legal systems in dealing with international crime.',
          ],
        },
      ],
    },
    {
      id: 'ls-human-rights',
      code: 'HSC CORE II',
      title: 'Human rights',
      year: 'Year 12',
      hours: '20% of course time',
      summary:
        'Principal focus: Through the use of a range of contemporary examples, students investigate the notion of human rights and assess the extent to which legal systems embody such human rights and promote them in practice.',
      syllabusSections: [
        {
          heading: 'Themes and challenges to be incorporated throughout this topic',
          dotPoints: [
            'the changing understanding of the relationship between state sovereignty and human rights',
            'issues of compliance and non-compliance in relation to human rights',
            'the development of human rights as a reflection of changing values and ethical standards',
            'the role of law reform in protecting human rights',
            'the effectiveness of legal and non-legal measures in protecting human rights.',
          ],
        },
        {
          heading: '1. The nature and development of human rights — Students learn about:',
          dotPoints: [
            'the definition of human rights',
            {
              text: 'developing recognition of human rights',
              subPoints: [
                'the abolition of slavery',
                'trade unionism and labour rights',
                'universal suffrage',
                'universal education',
                'self-determination',
                'environmental rights',
                'peace rights',
              ],
            },
            {
              text: 'formal statements of human rights',
              subPoints: [
                'Universal Declaration of Human Rights',
                'International Covenant on Civil and Political Rights',
                'International Covenant on Economic, Social and Cultural Rights',
              ],
            },
          ],
        },
        {
          heading: '1. The nature and development of human rights — Students learn to:',
          dotPoints: [
            'define human rights',
            'outline how human rights have changed and developed over time',
            'investigate the evolving recognition and importance of universal human rights',
            'examine major human rights documents and explain their contribution to the development of human rights',
          ],
        },
        {
          heading: '2. Promoting and enforcing human rights — Students learn about:',
          dotPoints: [
            {
              text: 'In the international community — state sovereignty and the roles of:',
              subPoints: [
                'the United Nations',
                'intergovernmental organisations',
                'courts, tribunals and independent statutory authorities',
                'non-government organisations',
                'the media',
              ],
            },
            'In Australia — the incorporation of human rights into domestic law',
            {
              text: 'In Australia — the roles of:',
              subPoints: [
                'the Constitution, including division of powers and separation of powers',
                'statute law',
                'common law',
                'courts and tribunals',
                'non-government organisations',
                'the media',
                'a Charter of Rights (arguments for and against)',
              ],
            },
          ],
        },
        {
          heading: '2. Promoting and enforcing human rights — Students learn to:',
          dotPoints: [
            'assess the role of state sovereignty in promoting and enforcing human rights',
            'evaluate the effectiveness of international responses in promoting and enforcing human rights',
            'outline how human rights are incorporated into Australian domestic law',
            'evaluate the effectiveness of Australian responses in promoting and enforcing human rights',
            'discuss the arguments for and against a Charter of Rights for Australia',
          ],
        },
        {
          heading: '3. Investigate a contemporary issue which illustrates the promotion and/or enforcement of human rights',
          dotPoints: [
            {
              text: 'Students learn about — Issues could include:',
              subPoints: [
                'genocide',
                'treatment of refugees',
                'asylum seekers',
                'child soldiers',
                'abuse of children',
                'torture',
                'capital punishment',
                'arbitrary detention',
                'religious discrimination',
                'discrimination against women',
                'exploitation of workers',
                'human trafficking and slavery',
                'limitations on free speech.',
              ],
            },
            'Students learn to — investigate a contemporary human rights issue and evaluate the effectiveness of legal and non-legal responses to the issue.',
          ],
        },
      ],
    },
    {
      id: 'ls-options',
      code: 'HSC PART III',
      title: 'Options (Choose Two)',
      year: 'Year 12',
      hours: '25% each (50% total)',
      summary:
        'Students must study TWO of the seven Options: Option 1 Consumers, Option 2 Global environmental protection, Option 3 Family, Option 4 Indigenous peoples, Option 5 Shelter, Option 6 Workplace, and Option 7 World order.',
      syllabusSections: [
        {
          heading: 'Option 1: Consumers — Principal focus & Themes and challenges',
          leadIn:
            'Principal focus: Through the use of contemporary examples, students investigate the legal rights of consumers and the effectiveness of the law in achieving justice for consumers.',
          dotPoints: [
            'the role of the law in encouraging cooperation and resolving conflict in regard to consumers',
            'issues of compliance and non-compliance',
            'laws relating to consumers as a reflection of changing values and ethical standards',
            'the role of law reform in recognising the rights of consumers',
            'the effectiveness of legal and non-legal responses in achieving justice for consumers.',
          ],
        },
        {
          heading: 'Option 1: Consumers — Content (Students learn about / Students learn to)',
          dotPoints: [
            {
              text: '1. The nature of consumer law — Students learn about:',
              subPoints: [
                'the developing need for consumer protection',
                'the definition of consumer',
                'objectives of consumer laws',
                'contracts – types, elements, terms, exclusion clauses',
                'standards implied by statutes',
                'unjust contracts – common law and statutory protection',
                'the role of negligence in consumer protection',
                'regulation of marketing and advertising: statutory protection, non-statutory controls on advertising',
                'occupational licensing',
              ],
            },
            {
              text: '1. The nature of consumer law — Students learn to:',
              subPoints: [
                'outline the developing need for consumer protection',
                'outline the objectives of consumer law',
                'examine the nature, function and regulation of contracts',
                'evaluate the effectiveness of the regulation of marketing, advertising and product certification in achieving consumer protection',
                'examine the role of occupational licensing in achieving consumer protection',
              ],
            },
            {
              text: '2. Consumer redress and remedies — Students learn about:',
              subPoints: [
                'awareness and self-help',
                'state government organisations',
                'federal government organisations',
                'industry organisations',
                'the role of tribunals and courts',
                'the role of non-government organisations',
                'the role of the media',
                'consumer remedies: individual, society',
              ],
            },
            {
              text: '2. Consumer redress and remedies — Students learn to:',
              subPoints: [
                'recognise the importance of awareness and self-help',
                'examine the range of different remedies available to consumers',
                'evaluate the effectiveness of non-legal and legal measures in achieving justice for consumers',
              ],
            },
            {
              text: '3. Contemporary issues concerning consumers — Issues that must be studied:',
              subPoints: ['credit', 'product certification', 'marketing innovations', 'technology.'],
            },
            {
              text: '3. Contemporary issues concerning consumers — Students learn to:',
              subPoints: [
                'identify and investigate these contemporary issues involving the protection of consumers and evaluate the effectiveness of legal and non-legal responses to these issues.',
              ],
            },
          ],
        },
        {
          heading: 'Option 2: Global environmental protection — Principal focus & Themes and challenges',
          leadIn:
            'Principal focus: Through the use of contemporary examples, students investigate the effectiveness of legal and non-legal processes in promoting and achieving environmental protection.',
          dotPoints: [
            'the impact of state sovereignty on international cooperation and the resolution of conflict in regard to environmental protection',
            'issues of compliance and non-compliance',
            'the impact of changing values and ethical standards on environmental protection',
            'the role of law reform in protecting the global environment',
            'the effectiveness of legal and non-legal responses in protecting the environment.',
          ],
        },
        {
          heading: 'Option 2: Global environmental protection — Content (Students learn about / Students learn to)',
          dotPoints: [
            {
              text: '1. The nature of global environmental protection — Students learn about:',
              subPoints: [
                'the definition of global environmental protection',
                'the development of global environmental law',
                'the need for global environmental protection',
                'the importance of ecologically sustainable development: biodiversity, intergenerational equity, intragenerational equity, the precautionary principle',
              ],
            },
            {
              text: '1. The nature of global environmental protection — Students learn to:',
              subPoints: [
                'define global environmental protection',
                'outline the development of global environmental law',
                'outline the need for laws to protect the global environment',
              ],
            },
            {
              text: '2. Responses to global environmental protection — Students learn about (The roles of):',
              subPoints: [
                'nation state and state sovereignty',
                'the United Nations',
                'international instruments',
                'courts and conferences',
                'intergovernmental organisations',
                'non-government organisations',
                'the media',
                'Australia’s federal structure',
              ],
            },
            {
              text: '2. Responses to global environmental protection — Students learn to:',
              subPoints: [
                'examine the role of sovereignty in assisting and impeding the resolution of global environmental protection issues',
                'outline the structure and function of the United Nations in relation to environmental protection',
                'explain the effects of Australia’s federal structure in responding to global environmental protection',
                'evaluate the effectiveness of legal and non-legal measures in protecting the global environment',
              ],
            },
            {
              text: '3. Contemporary issues concerning global environmental protection — Issues that must be studied:',
              subPoints: [
                'the role of the law in relation to global threats to the environment',
                'legal responses to conflict between the demand for resources and global environmental protection',
                'Australia’s responses to international initiatives for global environmental protection',
                'barriers to achieving an international response to global environmental protection.',
              ],
            },
            {
              text: '3. Contemporary issues concerning global environmental protection — Students learn to:',
              subPoints: [
                'identify and investigate these contemporary issues involving the protection of the global environment and evaluate the effectiveness of legal and non-legal responses to these issues.',
              ],
            },
          ],
        },
        {
          heading: 'Option 3: Family — Principal focus & Themes and challenges',
          leadIn:
            'Principal focus: Through the use of contemporary examples, students investigate the legal nature of family relationships and the effectiveness of the law in achieving justice.',
          dotPoints: [
            'the role of the law in encouraging cooperation and resolving conflict in regard to family',
            'issues of compliance and non-compliance',
            'changes to family law as a response to changing values in the community',
            'the role of law reform in achieving just outcomes for family members and society',
            'the effectiveness of legal and non-legal responses in achieving just outcomes for family members.',
          ],
        },
        {
          heading: 'Option 3: Family — Content (Students learn about / Students learn to)',
          dotPoints: [
            {
              text: '1. The nature of family law — Students learn about:',
              subPoints: [
                'the concept of family law',
                'legal requirements of marriage',
                'alternative family relationships',
                'legal rights and obligations of parents and children',
                'adoption',
              ],
            },
            {
              text: '1. The nature of family law — Students learn to:',
              subPoints: [
                'discuss the difficulty of defining ‘family’ and the changing concepts of family',
                'distinguish between state and federal jurisdiction in family law',
                'outline the legal requirements of a valid marriage',
                'explain the legal rights and obligations of parents and children, including those derived from international law',
              ],
            },
            {
              text: '2. Responses to problems in family relationships — Students learn about:',
              subPoints: [
                'divorce',
                {
                  text: 'legal consequences of separation',
                  subPoints: ['children', 'property'],
                },
                'dealing with domestic violence',
                {
                  text: 'the roles of:',
                  subPoints: [
                    'courts and dispute resolution',
                    'methods',
                    'non-government organisations',
                    'the media',
                  ],
                },
              ],
            },
            {
              text: '2. Responses to problems in family relationships — Students learn to:',
              subPoints: [
                'outline the legal processes involved in dealing with problems in family relationships',
                'evaluate the effectiveness of the law in protecting victims of domestic violence',
                'examine the role of non-government organisations and the media in relation to family law',
                'evaluate the effectiveness of the law in achieving justice for parties involved in relationship breakdowns',
              ],
            },
            {
              text: '3. Contemporary issues concerning family law — Issues that must be studied:',
              subPoints: [
                'recognition of same-sex relationships',
                'the changing nature of parental responsibility',
                'surrogacy and birth technologies',
                'care and protection of children.',
              ],
            },
            {
              text: '3. Contemporary issues concerning family law — Students learn to:',
              subPoints: [
                'identify and investigate these contemporary issues relating to family law and evaluate the effectiveness of legal and non-legal responses to these issues.',
              ],
            },
          ],
        },
        {
          heading: 'Option 4: Indigenous peoples — Principal focus & Themes and challenges',
          leadIn:
            'Principal focus: Through the use of contemporary examples, students investigate the effectiveness of legal and non-legal processes in achieving justice for indigenous peoples globally.',
          dotPoints: [
            'the impact of state sovereignty in encouraging cooperation and resolving conflict regarding indigenous peoples',
            'issues of compliance and non-compliance',
            'laws relating to indigenous peoples as a reflection of changing values and ethical standards',
            'the role of law reform in recognising the rights of indigenous peoples',
            'the effectiveness of legal and non-legal responses in achieving justice for indigenous peoples.',
          ],
        },
        {
          heading: 'Option 4: Indigenous peoples — Content (Students learn about / Students learn to)',
          dotPoints: [
            {
              text: '1. Nature of the law and indigenous peoples — Students learn about:',
              subPoints: [
                'definition of ‘indigenous peoples’',
                'loss of rights of indigenous peoples over time',
                'legal recognition of indigenous peoples',
                'importance of the right to self-determination',
              ],
            },
            {
              text: '1. Nature of the law and indigenous peoples — Students learn to:',
              subPoints: [
                'define ‘indigenous peoples’',
                'outline the loss of rights of indigenous peoples globally',
                'outline the need for legal recognition of indigenous peoples',
                'explain the difficulties faced by indigenous peoples in determining their own future',
              ],
            },
            {
              text: '2. Responses to indigenous peoples — Students learn about:',
              subPoints: [
                {
                  text: 'The roles of:',
                  subPoints: [
                    'the nation state and state sovereignty',
                    'the United Nations',
                    'international instruments',
                    'courts',
                    'intergovernmental organisations',
                    'non-government organisations',
                    'the media',
                  ],
                },
                'Australia’s federal structure',
              ],
            },
            {
              text: '2. Responses to indigenous peoples — Students learn to:',
              subPoints: [
                'examine the role of sovereignty in assisting and impeding the recognition of the rights of indigenous peoples',
                'evaluate the effectiveness of legal and non-legal measures in achieving justice for indigenous peoples',
                'explain the role of Australia’s federal structure in responding to the needs of indigenous peoples',
              ],
            },
            {
              text: '3. Contemporary issues concerning indigenous peoples — Issues that must be studied:',
              subPoints: [
                'loss of cultural rights including language',
                'land rights',
                'legal rights to natural resources',
                'intellectual property rights.',
              ],
            },
            {
              text: '3. Contemporary issues concerning indigenous peoples — Students learn to:',
              subPoints: [
                'identify and investigate these contemporary issues involving the rights of indigenous peoples and evaluate the effectiveness of legal and non-legal responses to these issues.',
              ],
            },
          ],
        },
        {
          heading: 'Option 5: Shelter — Principal focus & Themes and challenges',
          leadIn:
            'Principal focus: Through the use of contemporary examples, students investigate the legal means of securing shelter and the effectiveness of the law in achieving justice for people seeking and providing shelter.',
          dotPoints: [
            'the role of the law in encouraging cooperation and resolving conflict in regard to shelter',
            'issues of compliance and non-compliance',
            'laws relating to shelter as a reflection of changing values and ethical standards',
            'the role of law reform in protecting the rights of those seeking shelter',
            'the effectiveness of the legal and non-legal responses in achieving just outcomes regarding the provision of shelter.',
          ],
        },
        {
          heading: 'Option 5: Shelter — Content (Students learn about / Students learn to)',
          dotPoints: [
            {
              text: '1. The nature of shelter — Students learn about:',
              subPoints: [
                'definition of ‘shelter’',
                'right to shelter',
                'obligation to provide shelter',
                'types of shelter',
              ],
            },
            {
              text: '1. The nature of shelter — Students learn to:',
              subPoints: [
                'define ‘shelter’ and outline the extent of laws concerning shelter',
                'discuss the right to shelter according to international law',
                'examine the obligation of state and federal governments to provide shelter',
                'describe the types of shelter',
              ],
            },
            {
              text: '2. Legal protection and remedies associated with securing shelter — Students learn about:',
              subPoints: [
                {
                  text: 'purchasing including:',
                  subPoints: [
                    'separate dwelling or shared space',
                    'private treaty or auction',
                    'systems of registration',
                    'sources of finance',
                    'protection for buyers',
                  ],
                },
                {
                  text: 'leasing including:',
                  subPoints: [
                    'rights and obligations of landlords and tenants',
                    'protection for tenants, landlords, boarders and lodgers',
                  ],
                },
                'securing other types of shelter such as: aged care, residential parks and squats',
                'dispute resolution mechanisms',
                {
                  text: 'the roles of:',
                  subPoints: [
                    'courts and tribunals',
                    'alternative dispute resolution',
                    'government organisations',
                    'non-governmental organisations',
                    'the media',
                  ],
                },
              ],
            },
            {
              text: '2. Legal protection and remedies associated with securing shelter — Students learn to:',
              subPoints: [
                'outline the process of securing shelter',
                'assess the role of the legal system in protecting those securing and providing shelter',
                'evaluate the effectiveness of legal and non-legal measures in achieving justice for people seeking shelter',
              ],
            },
            {
              text: '3. Contemporary issues concerning shelter — Issues that must be studied:',
              subPoints: [
                'affordability',
                'discrimination',
                'homelessness',
                'social housing including public housing, cooperative housing and community housing.',
              ],
            },
            {
              text: '3. Contemporary issues concerning shelter — Students learn to:',
              subPoints: [
                'identify and investigate these contemporary issues involving the provision of shelter and evaluate the effectiveness of legal and non-legal responses to these issues.',
              ],
            },
          ],
        },
        {
          heading: 'Option 6: Workplace — Principal focus & Themes and challenges',
          leadIn:
            'Principal focus: Through the use of contemporary examples, students investigate legal rights and responsibilities and the effectiveness of the law in achieving justice in the workplace.',
          dotPoints: [
            'the role of the law in encouraging cooperation and resolving conflict in the workplace',
            'issues of compliance and non-compliance',
            'laws relating to the workplace as a reflection of changing values and ethical standards',
            'the role of law reform in recognising rights and enforcing responsibilities in the workplace',
            'the effectiveness of legal and non-legal responses in achieving justice in the workplace.',
          ],
        },
        {
          heading: 'Option 6: Workplace — Content (Students learn about / Students learn to)',
          dotPoints: [
            {
              text: '1. The nature of workplace law — Students learn about:',
              subPoints: [
                'the changing nature of workplace law over time',
                {
                  text: 'contracts:',
                  subPoints: ['of service', 'for services', 'express and implied terms'],
                },
                'awards and agreements',
                'statutory conditions',
              ],
            },
            {
              text: '1. The nature of workplace law — Students learn to:',
              subPoints: [
                'outline the developing need for workplace law',
                'outline the sources of workplace regulations',
                'describe the rights and responsibilities of employers and employees in the workplace',
              ],
            },
            {
              text: '2. Regulation of the workplace — Students learn about:',
              subPoints: [
                'industrial relations – the state and federal framework',
                'negotiations between employers and employees',
                'dispute resolution mechanisms',
                {
                  text: 'the roles of:',
                  subPoints: [
                    'courts and tribunals',
                    'governmental organisations',
                    'trade unions',
                    'employer associations',
                    'non-government organisations',
                    'the media',
                  ],
                },
                'remuneration',
              ],
            },
            {
              text: '2. Regulation of the workplace — Students learn to:',
              subPoints: [
                'examine the legal framework for workplace law',
                'evaluate the effectiveness of dispute resolution processes',
                'assess the role of the legal system in regulating the workplace',
                'outline how remuneration is determined',
                'evaluate the effectiveness of legal and non-legal measures in protecting and recognising workplace rights',
              ],
            },
            {
              text: '3. Contemporary issues concerning the workplace — Issues that must be studied:',
              subPoints: ['discrimination', 'safety', 'termination of employment', 'leave.'],
            },
            {
              text: '3. Contemporary issues concerning the workplace — Students learn to:',
              subPoints: [
                'identify and investigate these contemporary issues involving workplace law and evaluate the effectiveness of legal and non-legal responses to these issues.',
              ],
            },
          ],
        },
        {
          heading: 'Option 7: World order — Principal focus & Themes and challenges',
          leadIn:
            'Principal focus: Through the use of contemporary examples, students investigate the effectiveness of legal and non-legal measures in promoting peace and resolving conflict between nation states.',
          dotPoints: [
            'the role of law in encouraging cooperation and resolving conflict in regard to world order',
            'issues of compliance and non-compliance',
            'the impact of changing values and ethical standards on world order',
            'the role of law reform in promoting and maintaining world order',
            'the effectiveness of legal and non-legal responses in promoting and maintaining world order.',
          ],
        },
        {
          heading: 'Option 7: World order — Content (Students learn about / Students learn to)',
          dotPoints: [
            {
              text: '1. The nature of world order — Students learn about:',
              subPoints: [
                'the meaning of ‘world order’',
                'the need for world order',
                'the development of world order over time',
                'the nature of conflict: inter-state and intra-state',
                'access to resources as a source of conflict',
              ],
            },
            {
              text: '1. The nature of world order — Students learn to:',
              subPoints: [
                'discuss the concept of ‘world order’',
                'outline the evolving nature of world order',
                'describe the need for world order',
                'explain the implications of the nature of conflict on achieving world order',
              ],
            },
            {
              text: '2. Responses to world order — Students learn about:',
              subPoints: [
                {
                  text: 'the roles of:',
                  subPoints: [
                    'the nation state and state sovereignty',
                    'the United Nations',
                    'international instruments',
                    'courts and tribunals',
                    'intergovernmental organisations',
                    'non-government organisations',
                    'Australia’s federal government',
                    'the media',
                  ],
                },
                'political negotiation, persuasion and the use of force',
              ],
            },
            {
              text: '2. Responses to world order — Students learn to:',
              subPoints: [
                'examine the role of sovereignty in assisting and impeding the resolution of world order issues',
                'explain the role of Australia’s federal government in responding to world order',
                'evaluate the effectiveness of legal and non-legal measures in resolving conflict and working towards world order',
              ],
            },
            {
              text: '3. Contemporary issues concerning world order — Issues that must be studied:',
              subPoints: [
                'the principle of ‘responsibility to protect’',
                'regional and global situations that threaten peace and security',
                'the success of global cooperation in achieving world order',
                'rules regarding the conduct of hostilities.',
              ],
            },
            {
              text: '3. Contemporary issues concerning world order — Students learn to:',
              subPoints: [
                'identify and investigate these contemporary issues involving world order and evaluate the effectiveness of legal and non-legal responses to these issues.',
              ],
            },
          ],
        },
      ],
    },
  ],
};
