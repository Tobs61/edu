import { SubjectNode } from '../types';

export const ENGLISH_STANDARD: SubjectNode = {
  id: 'english-standard',
  name: 'English Standard',
  code: 'EST-11/12',
  units: '2 Units',
  accentHex: '#F472B6',
  overview:
    'NESA English Standard 11–12 Syllabus (2024) focusing on Understanding and responding to texts across Year 11 (Reading to write, Contemporary possibilities, Close study of literature) and Year 12 (Texts and human experiences, Language, identity and culture, Close study of literature, The craft of writing).',
  examFormat: 'Year 11 (120 hrs) · Year 12 (120 hrs) · 3 Prescribed Texts (2027–2030)',
  modules: [
    {
      id: 'es-reading-to-write',
      code: 'EST-11-01–06',
      title: 'Reading to write: Transition to English Standard',
      year: 'Year 11',
      hours: '40 hrs',
      summary:
        'Close reading of quality texts from a variety of modes and mediums to develop capacity to respond perceptively through thoughtful writing and reflection.',
      syllabusSections: [
        {
          heading: 'Understanding',
          dotPoints: [
            'The power of language to shape and influence meaning',
            'The ways mode, medium and context shape meaning',
            'The ways various language features, including figurative elements, shape ideas, perspectives and experiences',
            'The ways close analysis of language and literary devices informs interpretations of familiar and unfamiliar texts',
            'The ways personal experience is transformed into imaginative texts across a range of purposes, audiences and contexts',
            'The similarities and differences in language forms, features and structures within and between texts',
          ],
        },
        {
          heading: 'Responding',
          dotPoints: [
            'Compose persuasive, discursive and imaginative texts that explore increasingly complex ideas',
            'Compose texts that make thematic and stylistic connections with other texts',
            'Compose texts that explore a range of values and perspectives, including their own',
            'Compose texts that integrate different modes and mediums for a range of purposes and audiences',
            'Draft, edit, revise and refine texts for a range of purposes and audiences',
            'Use appropriate metalanguage to assess and reflect on the value of writing',
            'Use accurate spelling, punctuation, syntax and metalanguage in creating critical and creative texts',
          ],
        },
      ],
    },
    {
      id: 'es-contemporary-possibilities',
      code: 'EST-11-01–06',
      title: 'Contemporary possibilities',
      year: 'Year 11',
      hours: '40 hrs',
      summary:
        'Creative possibilities of storytelling in evolving technologies and new modes of communication, including detailed study of ONE complex multimodal text and a range of other texts.',
      syllabusSections: [
        {
          heading: 'Understanding',
          dotPoints: [
            'The language features, text structures and stylistic choices that influence narratives from a range of modes and mediums, including digital texts',
            'The ways different mediums and technologies shape meaning and influence storytelling',
            'The ways composers transform and adapt texts for different contexts, purposes and audiences, including appropriations in popular culture',
            'The impact of intertextuality on purpose, audience and content',
            'The values and assumptions that are represented and communicated in texts from emerging modes and mediums',
          ],
        },
        {
          heading: 'Responding',
          dotPoints: [
            'Experiment with text structures and language features related to specific genres and modes and mediums',
            'Compose logical, ordered and cohesive texts that build effective arguments in response to the ideas generated through texts',
            'Compose critical and creative texts that reflect particular values and perspectives, including their own',
            'Compose texts that reflect on the processes of composition in different mediums and technologies',
            'Use different processes and technologies to generate, investigate, clarify, organise, refine and present information and ideas',
          ],
        },
      ],
    },
    {
      id: 'es-close-study-y11',
      code: 'EST-11-01–06',
      title: 'Close study of literature',
      year: 'Year 11',
      hours: '40 hrs',
      summary:
        'Close study of ONE substantial literary print text (prose fiction, drama or poetry) in its entirety to examine conventions, language features and personal interpretations.',
      syllabusSections: [
        {
          heading: 'Understanding',
          dotPoints: [
            'The ways textual forms and language features, including style, tone and point of view, shape meaning',
            'The relationship between language and content in a literary text',
            'The ways language forms, features and structure conform to, or challenge, accepted conventions',
            'The ways that different perspectives can affect interpretations of a text',
          ],
        },
        {
          heading: 'Responding',
          dotPoints: [
            'Select, interpret and use appropriate textual evidence to support informed personal interpretations of a literary text',
            'Compose logical, ordered and cohesive texts that build effective arguments in response to the ideas generated from a literary text',
            'Compose critical and creative texts that reflect particular values and perspectives, including their own',
          ],
        },
      ],
    },
    {
      id: 'es-human-experiences',
      code: 'EST-12-01–06',
      title: 'Texts and human experiences',
      year: 'Year 12',
      hours: '30 hrs',
      summary:
        'Representation of individual and collective human experiences, emotions, agency and conformity, and paradoxes of motivation and behaviour.',
      syllabusSections: [
        {
          heading: 'Understanding',
          dotPoints: [
            'The language, forms and features of texts that shape meaning for different audiences and purposes in familiar and unfamiliar texts',
            'The language, forms and features of texts that shape a range of perspectives, personal and public worlds, and diverse human experiences',
            'The aesthetic qualities of texts and the power of language to express personal ideas and experiences',
            'Language used for making connections, questioning, affirming, challenging and speculating about texts',
            'The evaluative language and metalanguage used to make informed judgements about texts and express personal perspectives',
          ],
        },
        {
          heading: 'Responding',
          dotPoints: [
            'Develop creative, informed and sustained interpretations of texts, supported by close textual analysis',
            'Compose creative and critical texts that affirm or challenge ideas, values and perspectives represented in a range of texts',
            'Compose texts using structures, language features and stylistic elements for specific audiences, to reinterpret ideas and perspectives',
          ],
        },
        {
          heading: 'Prescriptions (2027–2030)',
          leadIn: 'These prescriptions are now being taught and will be examined in the HSC from 2027.',
          dotPoints: [
            {
              text: 'Prose fiction',
              subPoints: [
                'Au, Jessica, Cold Enough for Snow (Giramondo Publishing, 2022, ISBN: 9781925818925)',
                'Malouf, David, An Imaginary Life (Random House UK, 1999, ISBN: 9780099273844)',
                'Lawson, Henry, The Penguin Henry Lawson Short Stories (Penguin, 2009, ISBN: 9780143180128) — ‘The Drover’s Wife’, ‘The Union Buries Its Dead’, ‘Shooting the Moon’, ‘Our Pipes’, ‘The Loaded Dog’',
              ],
            },
            {
              text: 'Poetry',
              subPoints: [
                'Dobson, Rosemary, Selected poems of Rosemary Dobson (NESA, 2026) — ‘Young Girl at a Window’, ‘Summer’s End’, ‘Cock Crow’, ‘A Fine Thing’, ‘Child of Our Time’, ‘Piltdown Man’, ‘Every Man His Own Sculptor’',
                'Harwood, Gwen, Selected Poems (Penguin Books, 2001, ISBN: 9780141006680) — ‘The Glass Jar’, ‘The Violets’, ‘At Mornington’, ‘Father and Child, I and II’, ‘A Valediction’, ‘Beyond Metaphor’, ‘The Sharpness of Death’',
                'Watson, Samuel Wagan, Love Poems and Death Threats (University of Queensland Press, 2014, ISBN: 9780702253270) — ‘The Remedy of Butterflies’, ‘Finn’, ‘Let’s Talk!’, ‘El Diablo Highway’, ‘Blacktracker... Blackwriter... Blacksubject’, ‘End of Days’, ‘Addendum’',
              ],
            },
            {
              text: 'Drama, film, media or nonfiction',
              subPoints: [
                'Flanagan, Richard, Question 7 (nonfiction) (Random House Australia, 2024, ISBN: 9781761343483)',
                'Gow, Michael, Away (drama) (Currency Press, 1988, ISBN: 9780868192116)',
                'Perkins, Rachel, One Night the Moon (film) (2001)',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'es-language-identity',
      code: 'EST-12-01–06',
      title: 'Language, identity and culture',
      year: 'Year 12',
      hours: '30 hrs',
      summary:
        'How language reflects and shapes individual and collective identity, and how texts affirm, ignore, challenge or disrupt cultural assumptions.',
      syllabusSections: [
        {
          heading: 'Understanding',
          dotPoints: [
            'The ways personal, social, cultural and historical contexts shape meaning in texts',
            'The ways specific language features and forms of texts influence perceptions of ourselves, other people and a range of cultural perspectives',
            'The ways mode and medium shape meaning',
            'The ways context and implicit cultural assumptions influence the perspectives and ideas of authors',
            'The ways content shapes the social, moral and ethical positions represented in texts',
          ],
        },
        {
          heading: 'Responding',
          dotPoints: [
            'Develop an understanding of the ways language features, text structures and stylistic choices shape points of view and influence audiences',
            'Use information and ideas for a range of purposes including the development of sustained, evidence-based, logical and complex arguments',
            'Develop an understanding of how different perspectives, attitudes and values can be represented in texts for meaning and purpose',
            'Compose informed and cohesive interpretations of texts, supported by close textual analysis',
          ],
        },
        {
          heading: 'Prescriptions (2027–2030)',
          leadIn: 'These prescriptions are now being taught and will be examined in the HSC from 2027.',
          dotPoints: [
            {
              text: 'Prose fiction',
              subPoints: [
                'Lahiri, Jhumpa, The Namesake (HarperCollins, 2004, ISBN: 9780006551805)',
                'Winch, Tara June, Swallow the Air (University of Queensland Press, 2021, ISBN: 9780702263309)',
              ],
            },
            {
              text: 'Poetry',
              subPoints: [
                'Antrobus, Raymond, The Perseverance (Tin House Books, 2021, ISBN: 9781951142421) — ‘Echo’, ‘Jamaican British’, ‘Ode to My Hair’, ‘Dear Hearing World’, ‘The Ghost of Laura Bridgman Warns Helen Keller About Fame’, ‘Dr Marigold Reevaluated’, ‘To Sweeten Bitter’',
                'Aitken, Adam, Boey, Kim Cheng and Cahill, Michelle (eds), Contemporary Asian Australian Poets (Puncher and Wattmann, 2013, ISBN: 9781921450655) — Boey, Kim Cheng, ‘Stamp Collecting’; Khokhar, Misbah, ‘The Onyx Ring’; Wei Wei Lo, Miriam, ‘Bumboat Cruise on the Singapore River’; Musa, Omar, ‘Airforce Ones’; Yu, Ouyang, ‘New Accents’; Savige, Jaya, ‘Circular Breathing’; Ten, Maureen (Ten Ch’in Ü), ‘Translucent Jade’',
              ],
            },
            {
              text: 'Drama, film, media or nonfiction',
              subPoints: [
                'Bairéad, Colm, The Quiet Girl (film) (2022)',
                'Valentine, Alana, Shafana and Aunt Sarrinah (drama) (Currency Press, 2010, ISBN: 9780868198828)',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'es-close-study-y12',
      code: 'EST-12-01–06',
      title: 'Close study of literature',
      year: 'Year 12',
      hours: '30 hrs',
      summary:
        'Extensive exploration and interpretation of ONE prescribed substantial literary text, analysing the interplay between ideas, form and language.',
      syllabusSections: [
        {
          heading: 'Understanding',
          dotPoints: [
            'The ways texts influence and position readers',
            'The ways textual forms, language and stylistic choices shape meaning',
            'The ways mode and medium shape meaning and influence personal responses',
            'The relationship between text and context',
            'The ways texts conform to, or challenge, accepted conventions through their textual forms, language and stylistic choices',
          ],
        },
        {
          heading: 'Responding',
          dotPoints: [
            'Compose texts that demonstrate their understanding of and appreciation for how language features, form and stylistic choices are effectively integrated to shape meaning and influence responses',
            'Consider different interpretations of texts derived from a range of perspectives',
            'Compose informed personal interpretations of a literary text, supported by close textual analysis',
            'Compose logical, ordered and cohesive texts that build arguments in response to the ideas generated from a literary text',
          ],
        },
        {
          heading: 'Prescriptions (2027–2030)',
          leadIn: 'These prescriptions are now being taught and will be examined in the HSC from 2027.',
          dotPoints: [
            {
              text: 'Prose fiction',
              subPoints: [
                'Anderson, MT, Feed (Candlewick Press, 2012, ISBN: 9780763662622)',
                'Arnott, Robbie, Limberlost (Text Publishing, 2023, ISBN: 9781922458766)',
              ],
            },
            {
              text: 'Poetry',
              subPoints: [
                'Duffy, Carol Ann, Collected Poems (Pan MacMillan Paperbacks, 2019, ISBN: 9781447231752) — ‘War Photographer’, ‘Stealing’, ‘In Mrs Tilscher’s Class’, ‘We Remember Your Childhood Well’, ‘The Good Teachers’, ‘Little Red-Cap’, ‘Mrs Midas’',
                'Noonuccal, Oodgeroo, My People (Wiley, 2020, ISBN: 9780730391081) — ‘Corroboree’, ‘Ballad of Totems’, ‘No More Boomerang’, ‘Son of Mine’, ‘We Are Going’, ‘The Past’, ‘Reed Flute Cave’',
              ],
            },
            {
              text: 'Drama, film, media or nonfiction',
              subPoints: [
                'Shakespeare, William, Much Ado About Nothing (drama) (Cambridge University Press, 1998, ISBN: 9781107619890)',
                'Villeneuve, Denis, Arrival (film) (2016)',
              ],
            },
          ],
        },
      ],
    },
    {
      id: 'es-craft-of-writing',
      code: 'EST-12-01–06',
      title: 'The craft of writing',
      year: 'Year 12',
      hours: '30 hrs',
      summary:
        'Strengthening writing craft across imaginative, discursive, persuasive and reflective texts through close study of quality texts and recursive drafting.',
      syllabusSections: [
        {
          heading: 'Understanding',
          dotPoints: [
            'The power of language to express ideas, perspectives and experiences',
            'The forms, language features and stylistic choices that shape imaginative, discursive, persuasive and reflective texts',
          ],
        },
        {
          heading: 'Responding',
          dotPoints: [
            'Use different processes to generate, investigate, clarify, organise, refine and present information and ideas',
            'Use and manipulate genre in a range of modes and mediums for a range of purposes and audiences',
            'Compose texts by changing context, perspective or point of view, and assess the effectiveness of these changes',
            'Compose imaginative, discursive, persuasive and reflective texts that make thematic or stylistic connections with other texts and reflect particular values and perspectives, including their own',
            'Use appropriate metalanguage to assess and reflect on the ways meaning is made in their own writing and the writing of others',
            'Draft, reflect, edit, refine, revise and present texts for a range of purposes and audiences',
          ],
        },
      ],
    },
  ],
};
