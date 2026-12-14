import { ModuleNotes, SubjectNotes } from '../notesTypes';

export const ENGLISH_STANDARD_NOTE_MODULES: ModuleNotes[] = [
  {
    moduleId: 'es-reading-to-write',
    code: 'EST-11-01–06',
    title: 'Reading to write: Transition to English Standard',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Builds close-reading habits across diverse prose, poetry, nonfiction, and visual texts so you can explain how mode, medium, and language choices construct meaning—and transfer those mentor-text techniques into your own imaginative, discursive, persuasive, and reflective writing.',
    examFocus: [
      'Move beyond plot summary: anchor every analytical claim in HOW a specific language device, syntax choice, or structural shift creates an effect for a target audience.',
      'Understand the difference between mode (written, spoken, visual, audio, gestural, spatial) and medium (print novel, podcast, feature film, digital essay).',
      'In reflective writing, use precise metalanguage (e.g. parataxis, focalisation, anaphora, pathetic fallacy) alongside short quotes from your own composition.',
      'Edit recursively across three distinct passes: macro structure/concept, sentence rhythm/syntax, and surface mechanics (punctuation, tense consistency).',
    ],
    sections: [
      {
        id: 'es-rw-reading',
        title: 'Close reading, mode, medium & context',
        syllabusTag: 'EST-11-01–06 · Understanding how language shapes meaning',
        summary:
          'Texts are deliberate constructions shaped by a composer’s context, intended audience, and the affordances of their chosen mode and medium.',
        points: [
          {
            heading: 'Deconstructing unseen and familiar texts',
            explanation:
              'Strong analytical readers treat every sentence and visual frame as an intentional stylistic choice rather than transparent reality.',
            bullets: [
              'Context shapes values: personal, social, cultural, and historical contexts determine which assumptions a text affirms or challenges.',
              'Mode vs medium: a single story told in print prose relies on interior monologue and syntax, whereas a radio broadcast/podcast uses vocal tone, silence, and diegetic sound.',
              'Syntax as meaning: short paratactic sentences accelerate tension or signal emotional numbness; long periodic/cumulative sentences build reflection, complexity, or claustrophobia.',
              'Figurative architecture: extended metaphors, motifs, and juxtaposition link concrete imagery to abstract thematic concerns.',
            ],
          },
        ],
        table: {
          caption: 'Core analytical metalanguage toolkit',
          headers: ['Device / Feature', 'Definition', 'Typical Analytical Effect'],
          rows: [
            ['Focalisation', 'The perspective/consciousness through which narrative events are filtered', 'Controls reader empathy, bias, and dramatic irony'],
            ['Parataxis / Hypotaxis', 'Short clauses without subordinating conjunctions vs layered subordinate clauses', 'Parataxis conveys urgency or stark detachment; hypotaxis conveys nuanced reflection'],
            ['Juxtaposition', 'Placing contrasting images, characters, or ideas side by side', 'Highlights hypocrisy, tension, or ironic contrast'],
            ['Modality (High / Low)', 'Degree of certainty in verbs/adverbs ("must", "never" vs "perhaps", "might")', 'High modality establishes authority; low modality evokes vulnerability or doubt'],
            ['Motif', 'A recurring image, object, sound, or phrase across a text', 'Tracks psychological shift or central thematic conflict over time'],
          ],
        },
      },
      {
        id: 'es-rw-writing',
        title: 'Transforming reading into purposeful composition',
        syllabusTag: 'EST-11-01–06 · Drafting, editing & reflective metalanguage',
        summary:
          'Reading like a writer means borrowing structural rhythms, narrative openings, and figurative strategies from mentor texts and refining them through recursive drafting.',
        points: [
          {
            heading: 'From mentor text to original composition',
            explanation:
              'Rather than writing an entire life story, zoom into a single resonant moment or tension and let sensory details carry the emotional weight.',
            bullets: [
              'Show, don’t tell: replace abstract labels ("he felt anxious") with observable physical cues and environmental detail ("he rotated his brass key three times before knocking").',
              'Register & audience alignment: calibrate diction (colloquial, academic, lyrical, ironic) to match your genre and persona.',
              'Recursive drafting: treat first drafts as discovery, second drafts as structural surgery (cutting weak openings/endings), and final drafts as precision line-editing.',
            ],
          },
        ],
        flow: {
          caption: 'Recursive Writing & Editing Workflow',
          steps: [
            { title: 'Deconstruct Stimulus', detail: 'Identify concept, form, persona, and audience' },
            { title: 'Micro-Scene Draft', detail: 'Write in media res using sensory motif and voice' },
            { title: 'Structural Revision', detail: 'Cut exposition; sharpen turning points & pacing' },
            { title: 'Metalanguage Audit', detail: 'Verify intentional devices you can justify in reflection' },
          ],
        },
        keyTerms: [
          {
            term: 'Metalanguage',
            definition: 'The vocabulary used to discuss how language and texts work (e.g., anaphora, diegetic sound, caesura, polyphony).',
          },
          {
            term: 'In media res',
            definition: 'Opening a narrative directly in the middle of action or dialogue rather than starting with background exposition.',
          },
        ],
        recall: [
          {
            question: 'Why is "showing" via physical detail and syntax stronger than "telling" in imaginative writing?',
            answer:
              'Showing invites the responder to infer emotion actively through sensory imagery, subtext, and pacing, creating deeper immersion and demonstrating genuine compositional control.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'es-contemporary-possibilities',
    code: 'EST-11-01–06',
    title: 'Contemporary possibilities',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Examines how digital technologies, interactive media, film, graphic novels, and transmedia platforms transform traditional storytelling, alongside intertextuality, pop-culture appropriations, and embedded cultural values.',
    examFocus: [
      'NEVER analyse a multimodal or digital text as if it were just a print script: evaluate visual, audio, spatial, interactive, and hypertextual affordances together.',
      'Explain WHY a composer appropriates a classic text (e.g. re-contextualising a myth or Shakespearean plot for modern youth or digital politics) rather than merely listing similarities.',
      'Interrogate assumptions: digital interfaces and algorithms are not neutral—they frame user attention, privilege certain voices, and shape social norms.',
    ],
    sections: [
      {
        id: 'es-cp-multimodal',
        title: 'Multimodal storytelling, digital affordances & appropriation',
        syllabusTag: 'EST-11-01–06 · Digital texts, intertextuality & values',
        summary:
          'New communication technologies multiply how narratives are sequenced, interacted with, and reinterpreted across cultural contexts.',
        points: [
          {
            heading: 'Analysing multimodal, film & interactive texts',
            explanation:
              'Meaning emerges from the synergy (or deliberate friction) between words, visuals, sound, and layout.',
            bullets: [
              'Visual & spatial design: salience (focal weight), framing (close-up intimacy vs wide-shot isolation), colour symbolism, vector lines guiding the eye, and typography.',
              'Audio & filmic design: diegetic sound (world-internal dialogue/footsteps) vs non-diegetic score, J-cuts/L-cuts, jump cuts (fragmented time), and chiaroscuro lighting.',
              'Digital affordances: branching non-linear navigation, hyperlinks, real-time notifications, comment threads, and user agency turning passive readers into co-participants.',
              'Appropriation & intertextuality: adapting a canonical source text into a new medium or social context reshapes character agency and exposes shifting moral values.',
            ],
          },
        ],
        table: {
          caption: 'Visual, filmic & digital metalanguage checklist',
          headers: ['Mode', 'Key Techniques', 'Analytical Questions to Ask'],
          rows: [
            ['Visual / Graphic', 'Salience, gaze (demand vs offer), colour palette, gutters/panel size', 'Where is the viewer positioned? What power relation does the camera angle create?'],
            ['Audio / Film', 'Diegetic vs non-diegetic sound, montage, tracking shot, voiceover', 'Does sound reinforce or ironically undercut the visual frame?'],
            ['Digital / Interactive', 'Hypertext, scrolling parallax, UI chrome, multi-voiced feeds', 'How does pacing or user interaction mimic distraction, surveillance, or intimacy?'],
          ],
        },
        recall: [
          {
            question: 'What distinguishes appropriation from simple allusion?',
            answer:
              'An allusion briefly references another text, whereas an appropriation takes a whole existing text, myth, or structure and reimagines it within a new context, medium, or value system to generate fresh meaning.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'es-close-study-y11',
    code: 'EST-11-01–06',
    title: 'Close study of literature',
    year: 'Year 11',
    hours: '40 hrs',
    overview:
      'Focuses on deep, sustained study of ONE complete literary print text (novel, play, or poetry suite) to build your Year 11 essay-writing foundation: balancing form, language, structure, and informed personal response.',
    examFocus: [
      'A close study demands whole-text awareness: trace how an opening motif or character flaw transforms by the climax and resolution.',
      'Analyse form-specific conventions: stanza breaks/caesura/enjambment in poetry; stage directions/soliloquy/dialogue in drama; narrative voice/structure in fiction.',
      'Always clarify whether a text conforms to OR subverts its genre conventions (e.g., gothic, tragedy, bildungsroman, Australian bush yarn).',
    ],
    sections: [
      {
        id: 'es-cs11-form',
        title: 'Form, convention & constructing sustained literary essays',
        syllabusTag: 'EST-11-01–06 · Whole-text structure & personal interpretation',
        summary:
          'Literary meaning is inseparable from how a text is structured—chapter pacing, poetic form, and dramatic staging actively position readers.',
        points: [
          {
            heading: 'Form conventions & balanced essay architecture',
            explanation:
              'Treat your prescribed text as a unified artistic construction rather than a bag of isolated quotes.',
            bullets: [
              'Prose fiction: narrative reliability, free indirect discourse, structural framing (circular vs fragmented), setting as psychological mirror.',
              'Poetry: stanza regularity vs free verse, enjambment (overflow/urgency), caesura (hesitation/fracture), tone shifts (volta), sound patterns (assonance, sibilance, plosives).',
              'Drama: subtext beneath dialogue, blocking and stagecraft (lighting, props, silence), dramatic irony where audience knowledge exceeds character awareness.',
              'Personal voice in essays: avoid mechanical "I think" statements; assert authoritative judgement using evaluative adverbs ("compellingly", "unsettlingly", "deliberately").',
            ],
          },
        ],
        keyTerms: [
          {
            term: 'Free indirect discourse',
            definition: 'Third-person narration that absorbs a character’s inner diction and emotional bias without quotation marks.',
          },
          {
            term: 'Volta',
            definition: 'A distinct rhetorical or emotional turning point within a poem where tone, perspective, or argument shifts.',
          },
        ],
        recall: [
          {
            question: 'Why must a Close Study essay analyse textual structure alongside micro-language quotes?',
            answer:
              'Macro-structural choices—like non-linear chronology, cyclical endings, or poetic stanza shifts—govern how ideas evolve across the entire work, proving genuine engagement with the complete text.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'es-human-experiences',
    code: 'EST-12-01–06',
    title: 'Texts and human experiences',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'HSC Common Module exploring how texts represent individual and collective human experiences, human qualities and emotions, anomalies, paradoxes and inconsistencies in behaviour, and how texts invite us to see the world differently.',
    examFocus: [
      'Master Paper 1 Section I (Unseen Texts, ~45 mins): allocate reading time carefully, answer strictly to the mark value (e.g. 3 marks = clear point + 2 brief analysed quotes; 5–6 marks = mini-essay thesis + multiple analysed examples).',
      'In Paper 1 Section II (Extended Response, ~45 mins), directly unpack key rubric concepts: individual vs collective experience, anomalies (deviations from norms), paradoxes (contradictory truths coexisting), and inconsistencies in human motivation.',
      'Be ready for curveball essay questions that specify a particular focus (e.g. storytelling, memory, resilience, conformity) rather than dumping a pre-memorised generic essay.',
    ],
    sections: [
      {
        id: 'es-he-rubric',
        title: 'Rubric concepts & Paper 1 unseen-text strategy',
        syllabusTag: 'EST-12-01–06 · Common Module rubric & Paper 1 mastery',
        summary:
          'Every question in Paper 1 tests how composers represent messy, contradictory human experiences and challenge responders’ assumptions.',
        points: [
          {
            heading: 'Unpacking anomalies, paradoxes & inconsistencies',
            explanation:
              'Great texts avoid flat stereotypes; they probe why humans act against their stated values or find strength inside vulnerability.',
            bullets: [
              'Individual vs collective: personal grief, memory, or rebellion weighed against shared community myths, institutional conformity, or historical trauma.',
              'Anomalies: moments or figures breaking expected social patterns to reveal deeper truths about belonging or alienation.',
              'Paradoxes & inconsistencies: how silence can communicate more than speech, how protecting someone can stifle them, or how nostalgia distorts memory.',
              'Unseen text attack plan (Section I): identify Text Type + Audience + Purpose first; underline 2–3 high-leverage language/visual devices per mark tier; end every paragraph with HOW it shapes our understanding of a human experience.',
            ],
          },
        ],
        widget: 'essay-architect',
      },
      {
        id: 'es-he-prescribed',
        title: 'Prescribed texts spotlight (2027–2030)',
        syllabusTag: 'EST-12-01–06 · NESA 2027–2030 HSC Common Module prescriptions',
        summary:
          'Know the genre, historical/cultural context, and core human-experience tensions of your school’s selected prescribed text.',
        points: [
          {
            heading: 'Connecting form and human experience across the prescribed list',
            explanation:
              'Pair thematic concepts directly with each composer’s signature formal mechanics.',
            bullets: [
              'Prose fiction: Jessica Au’s Cold Enough for Snow (spare, restrained prose on mother–daughter distance and cultural inheritance); David Malouf’s An Imaginary Life (poetic novella on exile, language, and transcendence); Henry Lawson’s The Penguin Henry Lawson Short Stories — ‘The Drover’s Wife’, ‘The Union Buries Its Dead’, ‘Shooting the Moon’, ‘Our Pipes’, ‘The Loaded Dog’ (laconic bush realism exposing colonial hardship, mateship, and isolation).',
              'Poetry: Rosemary Dobson (‘Young Girl at a Window’, ‘Summer’s End’, ‘Cock Crow’, ‘A Fine Thing’, ‘Child of Our Time’, ‘Piltdown Man’, ‘Every Man His Own Sculptor’); Gwen Harwood (‘The Glass Jar’, ‘The Violets’, ‘At Mornington’, ‘Father and Child, I and II’, ‘A Valediction’, ‘Beyond Metaphor’, ‘The Sharpness of Death’); Samuel Wagan Watson (‘The Remedy of Butterflies’, ‘Finn’, ‘Let’s Talk!’, ‘El Diablo Highway’, ‘Blacktracker... Blackwriter... Blacksubject’, ‘End of Days’, ‘Addendum’).',
              'Nonfiction / Drama / Film: Richard Flanagan’s Question 7 (hybrid memoir/history confronting memory, war, and moral responsibility); Michael Gow’s Away (metatheatrical Shakespearean motifs exploring 1960s Australian grief and reconciliation); Rachel Perkins’ One Night the Moon (musical film using song vs silence to confront colonial racism and grief).',
            ],
          },
        ],
        authorities: {
          caption: 'Selected Common Module Prescribed Texts (2027–2030)',
          items: [
            {
              name: 'Cold Enough for Snow — Jessica Au',
              kind: 'Case Study',
              summary: 'Novella tracing an unnamed narrator and her mother travelling through Tokyo; understated tone and art motifs expose the paradox of closeness and emotional opacity.',
            },
            {
              name: 'Selected Poems — Gwen Harwood',
              kind: 'Case Study',
              summary: 'Uses shifting personas and formal rhyme/stanza tensions to probe childhood innocence, ageing, artistic aspiration, and grief.',
            },
            {
              name: 'Away — Michael Gow',
              kind: 'Case Study',
              summary: '1986 Australian play framing three families’ 1967 summer holidays through Shakespearean allusions and tempest metaphors to trace emotional healing.',
            },
            {
              name: 'One Night the Moon — Rachel Perkins',
              kind: 'Case Study',
              summary: 'Musical drama contrasting sparse dialogue, wide outback cinematography, and haunting songs to dramatise prejudice, loss, and Indigenous connection to Country.',
            },
          ],
        },
        recall: [
          {
            question: 'How do you tackle a 5-mark Paper 1 Section I question comparing two unseen texts?',
            answer:
              'Open with a concise comparative thesis linking both texts to the question’s human-experience focus, then devote one tight analytical paragraph to each text (2+ quotes/visual features each) using comparative connectives ("whereas", "similarly").',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'es-language-identity',
    code: 'EST-12-01–06',
    title: 'Language, identity and culture',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Module A examines how language, dialect, bilingualism, silence, and cultural storytelling shape personal and collective identity—and how texts affirm, question, or disrupt prevailing cultural assumptions.',
    examFocus: [
      'Module A is NOT just "about identity"—always link IDENTITY directly to LANGUAGE (code-switching, idioms, silence, translation loss, naming, accent, storytelling authority).',
      'Explain clearly which cultural assumptions the composer affirms, challenges, or disrupts, and how historical/social context shapes those tensions.',
      'Analyse how voice (monologue, multilingual dialogue, film framing, poetic cadence) gives power to marginalised or hybrid perspectives.',
    ],
    sections: [
      {
        id: 'es-li-core',
        title: 'Language as power, hybridity & cultural disruption',
        syllabusTag: 'EST-12-01–06 · Module A rubric & 2027–2030 texts',
        summary:
          'Language simultaneously anchors cultural memory and mediates belonging, exclusion, and cross-generational negotiation.',
        points: [
          {
            heading: 'Core Module A analytical lenses',
            explanation:
              'Trace how characters or speakers use language to claim selfhood or resist assimilation.',
            bullets: [
              'Naming, accent & translation: names carry ancestral history; bilingual tension or untranslated words force outsiders to confront cultural specificity.',
              'Silence & marginalisation: when dominant institutions suppress a dialect or mother tongue, non-verbal gestures, visual framing, or fragmented syntax articulate unspoken resistance.',
              'Intergenerational friction: first- and second-generation voices clash over tradition vs assimilation, revealing identity as dynamic rather than static.',
            ],
          },
        ],
        authorities: {
          caption: 'Module A Prescribed Texts (2027–2030)',
          items: [
            {
              name: 'The Namesake — Jhumpa Lahiri',
              kind: 'Case Study',
              summary: 'Follows Gogol Ganguli between Bengali heritage and American life; motifs of naming, food, and dual language capture diasporic hybridity.',
            },
            {
              name: 'Swallow the Air — Tara June Winch',
              kind: 'Case Study',
              summary: 'Vignette-structured coming-of-age novel blending lyrical First Nations imagery and vernacular voice to reclaim kinship, Country, and identity.',
            },
            {
              name: 'The Perseverance — Raymond Antrobus',
              kind: 'Case Study',
              summary: 'Deaf British-Jamaican poetry (‘Echo’, ‘Jamaican British’, ‘Ode to My Hair’, ‘Dear Hearing World’, ‘The Ghost of Laura Bridgman Warns Helen Keller About Fame’, ‘Dr Marigold Reevaluated’, ‘To Sweeten Bitter’) challenging ableist and racial assumptions via experimental typography and sign/sound imagery.',
            },
            {
              name: 'Contemporary Asian Australian Poets — Aitken, Boey & Cahill (eds)',
              kind: 'Case Study',
              summary: 'Anthology (‘Stamp Collecting’, ‘The Onyx Ring’, ‘Bumboat Cruise on the Singapore River’, ‘Airforce Ones’, ‘New Accents’, ‘Circular Breathing’, ‘Translucent Jade’) probing migration, accent, memory, and bicultural identity.',
            },
            {
              name: 'The Quiet Girl (film) / Shafana & Aunt Sarrinah (drama)',
              kind: 'Case Study',
              summary: 'Explores quiet Irish-language intimacy (Colm Bairéad) and cross-generational Muslim-Australian dialogue on faith, hijab, and belonging (Alana Valentine).',
            },
          ],
        },
        recall: [
          {
            question: 'Why must a Module A essay focus on "cultural assumptions" alongside character identity?',
            answer:
              'The syllabus asks how texts affirm, ignore, or disrupt cultural assumptions; showing how language challenges stereotypes proves deeper conceptual mastery than merely describing a character’s heritage.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'es-close-study-y12',
    code: 'EST-12-01–06',
    title: 'Close study of literature',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Module B requires rigorous, independent literary appreciation of ONE substantial prescribed text—examining how form, structure, characterisation, and stylistic craft sustain enduring meaning and invite multiple interpretations.',
    examFocus: [
      'Module B essays must feel deeply grounded in the text’s WHOLE architecture: cite early, middle, and late moments cleanly and address form-specific features throughout.',
      'Explain textual integrity—how every element (structure, voice, imagery, motif, resolution) works together coherently to shape responder reaction.',
      'Be prepared to address a specific scene, extract, poem, or thematic lens given in the HSC Paper 2 question rather than writing a one-size-fits-all summary.',
    ],
    sections: [
      {
        id: 'es-cs12-core',
        title: 'Textual integrity, critical interpretation & 2027–2030 texts',
        syllabusTag: 'EST-12-01–06 · Module B critical appreciation',
        summary:
          'Evaluates how composers manipulate literary, dramatic, or cinematic conventions to provoke lasting emotional and intellectual engagement.',
        points: [
          {
            heading: 'Demonstrating genuine close study',
            explanation:
              'Distinguish Module B from Common Module/Module A by focusing sharply on artistic craft, structural unity, and why the text endures.',
            bullets: [
              'If given an extract/poem in the exam question: analyse that extract explicitly first (quoting from it) AND integrate 2–3 other key scenes/poems from across the whole text.',
              'Consider shifting critical perspectives: e.g., how contemporary audiences read Much Ado About Nothing’s gender double standards differently from Elizabethan spectators.',
              'Track subtle tone shifts: notice where satire turns poignant, or where dialogue breaks down into silence.',
            ],
          },
        ],
        authorities: {
          caption: 'Module B Prescribed Texts (2027–2030)',
          items: [
            {
              name: 'Feed — MT Anderson',
              kind: 'Case Study',
              summary: 'Satirical dystopian fiction narrated in fragmented corporate-slang vernacular, critiquing hyper-consumerism, surveillance capitalism, and linguistic decay.',
            },
            {
              name: 'Limberlost — Robbie Arnott',
              kind: 'Case Study',
              summary: 'Tasmanian literary novel using tactile ecological imagery and cyclical structure to examine masculinity, wartime trauma, and quiet resilience.',
            },
            {
              name: 'Carol Ann Duffy / Oodgeroo Noonuccal (Poetry)',
              kind: 'Case Study',
              summary: 'Duffy’s Collected Poems (‘War Photographer’, ‘Stealing’, ‘In Mrs Tilscher’s Class’, ‘We Remember Your Childhood Well’, ‘The Good Teachers’, ‘Little Red-Cap’, ‘Mrs Midas’) dissect myth, memory, and violence; Oodgeroo’s My People (‘Corroboree’, ‘Ballad of Totems’, ‘No More Boomerang’, ‘Son of Mine’, ‘We Are Going’, ‘The Past’, ‘Reed Flute Cave’) fuses rhythmic clarity with First Nations advocacy.',
            },
            {
              name: 'Much Ado About Nothing (Shakespeare) / Arrival (Villeneuve)',
              kind: 'Case Study',
              summary: 'Shakespeare pairs sparkling prose wit with dark honour tragedy; Villeneuve pairs non-linear circular editing and atmospheric sound with grief and linguistic determinism.',
            },
          ],
        },
        recall: [
          {
            question: 'What should you do immediately if the HSC Module B question prints a specific poem or scene extract?',
            answer:
              'Make that named poem/extract a central pillar of your argument with close micro-analysis, while weaving in 2–3 complementary moments/poems from elsewhere in the text to prove whole-text mastery.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'es-craft-of-writing',
    code: 'EST-12-01–06',
    title: 'The craft of writing',
    year: 'Year 12',
    hours: '30 hrs',
    overview:
      'Module C develops flexible writing mastery across imaginative, discursive, persuasive, and reflective forms—often tested in HSC Paper 2 as a two-part composition + reflection task linked to a stimulus.',
    examFocus: [
      'READ THE QUESTION CAREFULLY: Module C may mandate ONE specific form (e.g. discursive OR imaginative) or allow choice—writing a narrative when asked for persuasive/discursive caps marks severely.',
      'Integrate the stimulus authentically as a conceptual motif, opening line, or thematic anchor rather than dropping a quote awkwardly at the end.',
      'Never neglect Part (b) Reflection: budget 12–15 minutes if split 12/8 marks. Quote your own writing directly, name exact devices, and explain the intended effect on your audience.',
      'Avoid melodramatic clichés (waking up from a dream, sudden car crashes, "it was all in my head")—subtle human tension always scores higher.',
    ],
    sections: [
      {
        id: 'es-cw-modes',
        title: 'Imaginative, discursive, persuasive & reflective craft',
        syllabusTag: 'EST-12-01–06 · Module C composition & reflection strategy',
        summary:
          'Great writers adapt persona, structure, and syntax deliberately to match their purpose, audience, and chosen text type.',
        points: [
          {
            heading: 'Mastering Part (a) composition & Part (b) reflection',
            explanation:
              'Plan both the creative/discursive piece and your justification together so your draft contains clear, deliberate language features ready to cite.',
            bullets: [
              'Imaginative: narrow scope (1–2 characters, tight timeframe), tactile imagery, subtext, and a resonant motif that shifts meaning by the end.',
              'Discursive: intellectually curious tone, conversational rhythm, unexpected connections/allusions, weighing multiple perspectives without preachy certainty.',
              'Persuasive: clear rhetorical stance, credible ethos, structural momentum (anaphora, antithesis), and direct engagement with counter-arguments.',
              'Reflective (Part b): structure as Purpose/Audience → 2–3 specific self-quotes with named devices + effect → brief link to how a studied text inspired your craft.',
            ],
          },
        ],
        widget: 'craft-modes',
        recall: [
          {
            question: 'What is the #1 mistake students make in Module C Part (b) reflections?',
            answer:
              'Retelling what their piece is about instead of quoting exact phrases from their own piece, naming the language/structural technique used, and analysing how it achieves a specific effect for the reader.',
          },
        ],
      },
    ],
  },
];

export const ENGLISH_STANDARD_NOTES: SubjectNotes = {
  subjectId: 'english-standard',
  subjectName: 'English Standard',
  code: 'EST-11/12',
  overview:
    'Complete NESA Stage 6 English Standard (2024 Syllabus) study notes across Year 11 (Reading to Write, Contemporary Possibilities, Close Study of Literature) and Year 12 (Common Module: Texts and Human Experiences, Module A: Language, Identity & Culture, Module B: Close Study of Literature, Module C: The Craft of Writing), updated for 2027–2030 prescriptions.',
  modules: ENGLISH_STANDARD_NOTE_MODULES,
};
