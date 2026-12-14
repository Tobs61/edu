import { SubjectNode } from '../types';

export const PHYSICS: SubjectNode = {
  id: 'physics',
  name: 'Physics',
  code: 'PHYS-11/12',
  units: '2 Units',
  accentHex: '#2DD4BF',
  overview:
    'NESA Physics Stage 6 Syllabus (2017) integrating Working Scientifically skills across Year 11 (Kinematics, Dynamics, Waves and Thermodynamics, Electricity and Magnetism) and Year 12 (Advanced Mechanics, Electromagnetism, The Nature of Light, From the Universe to the Atom).',
  examFormat: 'Year 11 (120 hrs, 15 hrs depth studies) · Year 12 (120 hrs, 15 hrs depth studies)',
  modules: [
    {
      id: 'ph-kinematics',
      code: 'MOD 1',
      title: 'Kinematics',
      year: 'Year 11',
      hours: 'Part of 60 hrs (Mods 1–2)',
      summary:
        'Describing, measuring and analysing uniform straight-line (rectilinear) motion and motion on a plane using scalar and vector quantities, graphs and equations of motion.',
      syllabusSections: [
        {
          heading: 'Motion in a Straight Line',
          inquiryQuestion: 'How is the motion of an object moving in a straight line described and predicted?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'describe uniform straight-line (rectilinear) motion and uniformly accelerated motion through:',
              subPoints: ['qualitative descriptions', 'the use of scalar and vector quantities (ACSPH060)'],
            },
            {
              text: 'conduct a practical investigation to gather data to facilitate the analysis of instantaneous and average velocity through:',
              subPoints: [
                'quantitative, first-hand measurements',
                'the graphical representation and interpretation of data (ACSPH061)',
              ],
            },
            'calculate the relative velocity of two objects moving along the same line using vector analysis',
            {
              text: 'conduct practical investigations, selecting from a range of technologies, to record and analyse the motion of objects in a variety of situations in one dimension in order to measure or calculate:',
              subPoints: ['time', 'distance', 'displacement', 'speed', 'velocity', 'acceleration'],
            },
            {
              text: 'use mathematical modelling and graphs, selected from a range of technologies, to analyse and derive relationships between time, distance, displacement, speed, velocity and acceleration in rectilinear motion, including:',
              subPoints: [
                '$s = ut + \\frac{1}{2}at^2$',
                '$v = u + at$',
                '$v^2 = u^2 + 2as$ (ACSPH061)',
              ],
            },
          ],
        },
        {
          heading: 'Motion on a Plane',
          inquiryQuestion: 'How is the motion of an object that changes its direction of movement on a plane described?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'analyse vectors in one and two dimensions to:',
              subPoints: [
                'resolve a vector into two perpendicular components',
                'add two perpendicular vector components to obtain a single vector (ACSPH061)',
              ],
            },
            {
              text: 'represent the distance and displacement of objects moving on a horizontal plane using:',
              subPoints: ['vector addition', 'resolution of components of vectors (ACSPH060)'],
            },
            {
              text: 'describe and analyse algebraically, graphically and with vector diagrams, the ways in which the motion of objects changes, including:',
              subPoints: ['velocity', 'displacement (ACSPH060, ACSPH061)'],
            },
            'describe and analyse, using vector analysis, the relative positions and motions of one object relative to another object on a plane (ACSPH061)',
            {
              text: 'analyse the relative motion of objects in two dimensions in a variety of situations, for example:',
              subPoints: [
                'a boat on a flowing river relative to the bank',
                'two moving cars',
                'an aeroplane in a crosswind relative to the ground (ACSPH060, ACSPH132)',
              ],
            },
          ],
        },
      ],
      formulas: [
        '$s = ut + \\frac{1}{2}at^2$',
        '$v = u + at$',
        '$v^2 = u^2 + 2as$',
      ],
    },
    {
      id: 'ph-dynamics',
      code: 'MOD 2',
      title: 'Dynamics',
      year: 'Year 11',
      hours: 'Part of 60 hrs (Mods 1–2)',
      summary:
        'Examining forces, Newton’s Laws of Motion, work, mechanical energy, average power, momentum and impulse in simple closed systems.',
      syllabusSections: [
        {
          heading: 'Forces',
          inquiryQuestion: 'How are forces produced between objects and what effects do forces produce?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'using Newton’s Laws of Motion, describe static and dynamic interactions between two or more objects and the changes that result from:',
              subPoints: ['a contact force', 'a force mediated by fields'],
            },
            {
              text: 'explore the concept of net force and equilibrium in one-dimensional and simple two-dimensional contexts using: (ACSPH050)',
              subPoints: ['algebraic addition', 'vector addition', 'vector addition by resolution into components'],
            },
            {
              text: 'solve problems or make quantitative predictions about resultant and component forces by applying the following relationships:',
              subPoints: [
                '$\\vec{F}_{\\text{AB}} = -\\vec{F}_{\\text{BA}}$',
                '$F_x = F\\cos\\theta,\\; F_y = F\\sin\\theta$',
              ],
            },
            'conduct a practical investigation to explain and predict the motion of objects on inclined planes (ACSPH098)',
          ],
        },
        {
          heading: 'Forces, Acceleration and Energy',
          inquiryQuestion: 'How can the motion of objects be explained and analysed?',
          leadIn: 'Students:',
          dotPoints: [
            'apply Newton’s first two laws of motion to a variety of everyday situations, including both static and dynamic examples, and include the role played by friction $\\vec{f}_{\\text{friction}} = \\mu\\vec{F}_N$ (ACSPH063)',
            {
              text: 'investigate, describe and analyse the acceleration of a single object subjected to a constant net force and relate the motion of the object to Newton’s Second Law of Motion through the use of: (ACSPH062, ACSPH063)',
              subPoints: [
                'qualitative descriptions',
                'graphs and vectors',
                'deriving relationships from graphical representations including $\\vec{F}_{\\text{net}} = m\\vec{a}$ and relationships of uniformly accelerated motion',
              ],
            },
            {
              text: 'apply the special case of conservation of mechanical energy to the quantitative analysis of motion involving:',
              subPoints: [
                'work done and change in the kinetic energy of an object undergoing accelerated rectilinear motion in one dimension $W = F_\\parallel s = Fs\\cos\\theta$',
                'changes in gravitational potential energy of an object in a uniform field $\\Delta U = mg\\Delta h$',
              ],
            },
            {
              text: 'conduct investigations over a range of mechanical processes to analyse qualitatively and quantitatively the concept of average power $P = \\frac{\\Delta E}{\\Delta t}$, $P = F_\\parallel v = Fv\\cos\\theta$ including but not limited to:',
              subPoints: [
                'uniformly accelerated rectilinear motion',
                'objects raised against the force of gravity',
                'work done against air resistance, rolling resistance and friction',
              ],
            },
          ],
        },
        {
          heading: 'Momentum, Energy and Simple Systems',
          inquiryQuestion: 'How is the motion of objects in a simple system dependent on the interaction between the objects?',
          leadIn: 'Students:',
          dotPoints: [
            'conduct an investigation to describe and analyse one-dimensional (collinear) and two-dimensional interactions of objects in simple closed systems (ACSPH064)',
            'analyse quantitatively and predict, using the law of conservation of momentum $\\sum m\\vec{v}_{\\text{before}} = \\sum m\\vec{v}_{\\text{after}}$ and, where appropriate, conservation of kinetic energy $\\sum \\frac{1}{2}mv^2_{\\text{before}} = \\sum \\frac{1}{2}mv^2_{\\text{after}}$, the results of interactions in elastic collisions (ACSPH066)',
            'investigate the relationship and analyse information obtained from graphical representations of force as a function of time',
            'evaluate the effects of forces involved in collisions and other interactions, and analyse quantitatively the interactions using the concept of impulse $\\Delta\\vec{p} = \\vec{F}_{\\text{net}}\\Delta t$',
            'analyse and compare the momentum and kinetic energy of elastic and inelastic collisions (ACSPH066)',
          ],
        },
      ],
      formulas: [
        '$\\vec{F}_{\\text{AB}} = -\\vec{F}_{\\text{BA}}, \\quad F_x = F\\cos\\theta, \\quad F_y = F\\sin\\theta$',
        '$\\vec{f}_{\\text{friction}} = \\mu\\vec{F}_N, \\quad \\vec{F}_{\\text{net}} = m\\vec{a}$',
        '$W = F_\\parallel s = Fs\\cos\\theta, \\quad \\Delta U = mg\\Delta h$',
        '$P = \\frac{\\Delta E}{\\Delta t}, \\quad P = F_\\parallel v = Fv\\cos\\theta$',
        '$\\sum m\\vec{v}_{\\text{before}} = \\sum m\\vec{v}_{\\text{after}}, \\quad \\Delta\\vec{p} = \\vec{F}_{\\text{net}}\\Delta t$',
      ],
    },
    {
      id: 'ph-waves',
      code: 'MOD 3',
      title: 'Waves and Thermodynamics',
      year: 'Year 11',
      hours: 'Part of 60 hrs (Mods 3–4)',
      summary:
        'Wave properties, wave behaviour, sound waves, the ray model of light, temperature, thermal equilibrium, specific heat, latent heat and thermal conductivity.',
      syllabusSections: [
        {
          heading: 'Wave Properties',
          inquiryQuestion: 'What are the properties of all waves and wave motion?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'conduct a practical investigation involving the creation of mechanical waves in a variety of situations in order to explain:',
              subPoints: [
                'the role of the medium in the propagation of mechanical waves',
                'the transfer of energy involved in the propagation of mechanical waves (ACSPH067, ACSPH070)',
              ],
            },
            {
              text: 'conduct practical investigations to explain and analyse the differences between:',
              subPoints: [
                'transverse and longitudinal waves (ACSPH068)',
                'mechanical and electromagnetic waves (ACSPH070, ACSPH074)',
              ],
            },
            {
              text: 'construct and/or interpret graphs of displacement as a function of time and as a function of position of transverse and longitudinal waves, and relate the features of those graphs to the following wave characteristics:',
              subPoints: [
                'velocity',
                'frequency',
                'period',
                'wavelength',
                'displacement and amplitude (ACSPH069)',
              ],
            },
            {
              text: 'solve problems and/or make predictions by modelling and applying the following relationships to a variety of situations:',
              subPoints: ['$v = f\\lambda$', '$f = \\frac{1}{T}$'],
            },
          ],
        },
        {
          heading: 'Wave Behaviour',
          inquiryQuestion: 'How do waves behave?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'explain the behaviour of waves in a variety of situations by investigating the phenomena of:',
              subPoints: ['reflection', 'refraction', 'diffraction', 'wave superposition (ACSPH071, ACSPH072)'],
            },
            'conduct an investigation to distinguish between progressive and standing waves (ACSPH072)',
            {
              text: 'conduct an investigation to explore resonance in mechanical systems and the relationships between:',
              subPoints: [
                'driving frequency',
                'natural frequency of the oscillating system',
                'amplitude of motion',
                'transfer/transformation of energy within the system (ACSPH073)',
              ],
            },
          ],
        },
        {
          heading: 'Sound Waves',
          inquiryQuestion: 'What evidence suggests that sound is a mechanical wave?',
          leadIn: 'Students:',
          dotPoints: [
            'conduct a practical investigation to relate the pitch and loudness of a sound to its wave characteristics',
            'model the behaviour of sound in air as a longitudinal wave',
            'relate the displacement of air molecules to variations in pressure (ACSPH070)',
            'investigate quantitatively the relationship between distance and intensity of sound',
            'conduct investigations to analyse the reflection, diffraction, resonance and superposition of sound waves (ACSPH071)',
            'investigate and model the behaviour of standing waves on strings and/or in pipes to relate quantitatively the fundamental and harmonic frequencies of the waves that are produced to the physical characteristics (eg length, mass, tension, wave velocity) of the medium (ACSPH072)',
            {
              text: 'analyse qualitatively and quantitatively the relationships of the wave nature of sound to explain:',
              subPoints: [
                'beats $f_{\\text{beat}} = |f_2 - f_1|$',
                "the Doppler effect $f' = f\\frac{(v_{\\text{wave}} + v_{\\text{observer}})}{(v_{\\text{wave}} - v_{\\text{source}})}$",
              ],
            },
          ],
        },
        {
          heading: 'Ray Model of Light',
          inquiryQuestion: 'What properties can be demonstrated when using the ray model of light?',
          leadIn: 'Students:',
          dotPoints: [
            'conduct a practical investigation to analyse the formation of images in mirrors and lenses via reflection and refraction using the ray model of light (ACSPH075)',
            'conduct investigations to examine qualitatively and quantitatively the refraction and total internal reflection of light (ACSPH075, ACSPH076)',
            'predict quantitatively, using Snell’s Law, the refraction and total internal reflection of light in a variety of situations',
            'conduct a practical investigation to demonstrate and explain the phenomenon of the dispersion of light',
            'conduct an investigation to demonstrate the relationship between inverse square law, the intensity of light and the transfer of energy (ACSPH077)',
            {
              text: 'solve problems or make quantitative predictions in a variety of situations by applying the following relationships to:',
              subPoints: [
                '$n_x = \\frac{c}{v_x}$ – for the refractive index of medium $x$, $v_x$ is the speed of light in the medium',
                '$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ (Snell’s Law)',
                '$\\sin\\theta_c = \\frac{n_2}{n_1}$',
                '$I_1 r_1^2 = I_2 r_2^2$ – to compare the intensity of light at two points, $r_1$ and $r_2$',
              ],
            },
          ],
        },
        {
          heading: 'Thermodynamics',
          inquiryQuestion: 'How are temperature, thermal energy and particle motion related?',
          leadIn: 'Students:',
          dotPoints: [
            'explain the relationship between the temperature of an object and the kinetic energy of the particles within it (ACSPH018)',
            'explain the concept of thermal equilibrium (ACSPH022)',
            'analyse the relationship between the change in temperature of an object and its specific heat capacity through the equation $Q = mc\\Delta T$ (ACSPH020)',
            {
              text: 'investigate energy transfer by the process of:',
              subPoints: ['conduction', 'convection', 'radiation (ACSPH016)'],
            },
            'conduct an investigation to analyse qualitatively and quantitatively the latent heat involved in a change of state',
            'model and predict quantitatively energy transfer from hot objects by the process of thermal conductivity',
            {
              text: 'apply the following relationships to solve problems and make quantitative predictions in a variety of situations:',
              subPoints: [
                '$Q = mc\\Delta T$, where $c$ is the specific heat capacity of a substance',
                '$\\frac{Q}{t} = \\frac{kA\\Delta T}{d}$ where $k$ is the thermal conductivity of a material',
              ],
            },
          ],
        },
      ],
      formulas: [
        '$v = f\\lambda, \\quad f = \\frac{1}{T}$',
        "$f_{\\text{beat}} = |f_2 - f_1|, \\quad f' = f\\frac{(v_{\\text{wave}} + v_{\\text{observer}})}{(v_{\\text{wave}} - v_{\\text{source}})}$",
        '$n_x = \\frac{c}{v_x}, \\quad n_1\\sin\\theta_1 = n_2\\sin\\theta_2, \\quad \\sin\\theta_c = \\frac{n_2}{n_1}, \\quad I_1 r_1^2 = I_2 r_2^2$',
        '$Q = mc\\Delta T, \\quad \\frac{Q}{t} = \\frac{kA\\Delta T}{d}$',
      ],
    },
    {
      id: 'ph-elec',
      code: 'MOD 4',
      title: 'Electricity and Magnetism',
      year: 'Year 11',
      hours: 'Part of 60 hrs (Mods 3–4)',
      summary:
        'Electrostatics and electric field models, electric current, Ohm’s Law, series and parallel electric circuits, and magnetic fields produced by magnets, wires and solenoids.',
      syllabusSections: [
        {
          heading: 'Electrostatics',
          inquiryQuestion: 'How do charged objects interact with other charged objects and with neutral objects?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'conduct investigations to describe and analyse qualitatively and quantitatively:',
              subPoints: [
                'processes by which objects become electrically charged (ACSPH002)',
                'the forces produced by other objects as a result of their interactions with charged objects (ACSPH103)',
                'variables that affect electrostatic forces between those objects (ACSPH103)',
              ],
            },
            {
              text: 'using the electric field lines representation, model qualitatively the direction and strength of electric fields produced by:',
              subPoints: ['simple point charges', 'pairs of charges', 'dipoles', 'parallel charged plates'],
            },
            {
              text: 'apply the electric field model to account for and quantitatively analyse interactions between charged objects using:',
              subPoints: [
                '$\\vec{F} = q\\vec{E}$ (ACSPH103, ACSPH104)',
                '$E = \\frac{V}{d}$',
                '$F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}$ (ACSPH102)',
              ],
            },
            {
              text: 'analyse the effects of a moving charge in an electric field, in order to relate potential energy, work and equipotential lines, by applying: (ACSPH105)',
              subPoints: ['$V = \\frac{\\Delta U}{q}$, where $U$ is potential energy and $q$ is the charge'],
            },
          ],
        },
        {
          heading: 'Electric Circuits',
          inquiryQuestion: 'How do the processes of the transfer and the transformation of energy occur in electric circuits?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'investigate the flow of electric current in metals and apply models to represent current, including:',
              subPoints: ['$I = \\frac{q}{t}$ (ACSPH038)'],
            },
            {
              text: 'investigate quantitatively the current–voltage relationships in ohmic and non-ohmic resistors to explore the usefulness and limitations of Ohm’s Law using:',
              subPoints: ['$W = qV$', '$V = IR$ (ACSPH003, ACSPH041, ACSPH043)'],
            },
            'investigate quantitatively and analyse the rate of conversion of electrical energy in components of electric circuits, including the production of heat and light, by applying $P = VI$ and $E = Pt$ and variations that involve Ohm’s Law (ACSPH042)',
            {
              text: 'investigate qualitatively and quantitatively series and parallel circuits to relate the flow of current through the individual components, the potential differences across those components and the rate of energy conversion by the components to the laws of conservation of charge and energy, by deriving the following relationships: (ACSPH038, ACSPH039, ACSPH044)',
              subPoints: [
                '$\\Sigma I = 0$ (Kirchhoff’s current law – conservation of charge)',
                '$\\Sigma V = 0$ (Kirchhoff’s voltage law – conservation of energy)',
                '$R_{\\text{Series}} = R_1 + R_2 + \\dots + R_n$',
                '$\\frac{1}{R_{\\text{Parallel}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots + \\frac{1}{R_n}$',
              ],
            },
            'investigate quantitatively the application of the law of conservation of energy to the heating effects of electric currents, including the application of $P = VI$ and variations of this involving Ohm’s Law (ACSPH043)',
          ],
        },
        {
          heading: 'Magnetism',
          inquiryQuestion: 'How do magnetised and magnetic objects interact?',
          leadIn: 'Students:',
          dotPoints: [
            'investigate and describe qualitatively the force produced between magnetised and magnetic materials in the context of ferromagnetic materials (ACSPH079)',
            'use magnetic field lines to model qualitatively the direction and strength of magnetic fields produced by magnets, current-carrying wires and solenoids and relate these fields to their effect on magnetic materials that are placed within them (ACSPH083)',
            {
              text: 'conduct investigations into and describe quantitatively the magnetic fields produced by wires and solenoids, including: (ACSPH106, ACSPH107)',
              subPoints: ['$B = \\frac{\\mu_0 I}{2\\pi r}$', '$B = \\frac{\\mu_0 NI}{L}$'],
            },
            'investigate and explain the process by which ferromagnetic materials become magnetised (ACSPH083)',
            'apply models to represent qualitatively and describe quantitatively the features of magnetic fields',
          ],
        },
      ],
      formulas: [
        '$\\vec{F} = q\\vec{E}, \\quad E = \\frac{V}{d}, \\quad F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}, \\quad V = \\frac{\\Delta U}{q}$',
        '$I = \\frac{q}{t}, \\quad W = qV, \\quad V = IR, \\quad P = VI, \\quad E = Pt$',
        '$R_{\\text{Series}} = R_1 + \\dots + R_n, \\quad \\frac{1}{R_{\\text{Parallel}}} = \\frac{1}{R_1} + \\dots + \\frac{1}{R_n}$',
        '$B = \\frac{\\mu_0 I}{2\\pi r}, \\quad B = \\frac{\\mu_0 NI}{L}$',
      ],
    },
    {
      id: 'ph-adv-mech',
      code: 'MOD 5',
      title: 'Advanced Mechanics',
      year: 'Year 12',
      hours: 'Part of 60 hrs (Mods 5–6)',
      summary:
        'Projectile motion, uniform circular motion, torque, Newton’s Law of Universal Gravitation, Kepler’s Laws of Planetary Motion and gravitational potential energy.',
      syllabusSections: [
        {
          heading: 'Projectile Motion',
          inquiryQuestion: 'How can models that are used to explain projectile motion be used to analyse and make predictions?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'analyse the motion of projectiles by resolving the motion into horizontal and vertical components, making the following assumptions:',
              subPoints: ['a constant vertical acceleration due to gravity', 'zero air resistance'],
            },
            {
              text: 'apply the modelling of projectile motion to quantitatively derive the relationships between the following variables:',
              subPoints: [
                'initial velocity',
                'launch angle',
                'maximum height',
                'time of flight',
                'final velocity',
                'launch height',
                'horizontal range of the projectile (ACSPH099)',
              ],
            },
            'conduct a practical investigation to collect primary data in order to validate the relationships derived above.',
            'solve problems, create models and make quantitative predictions by applying the equations of motion relationships for uniformly accelerated and constant rectilinear motion',
          ],
        },
        {
          heading: 'Circular Motion',
          inquiryQuestion: 'Why do objects move in circles?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'conduct investigations to explain and evaluate, for objects executing uniform circular motion, the relationships that exist between:',
              subPoints: ['centripetal force', 'mass', 'speed', 'radius'],
            },
            {
              text: 'analyse the forces acting on an object executing uniform circular motion in a variety of situations, for example:',
              subPoints: [
                'cars moving around horizontal circular bends',
                'a mass on a string',
                'objects on banked tracks (ACSPH100)',
              ],
            },
            {
              text: 'solve problems, model and make quantitative predictions about objects executing uniform circular motion in a variety of situations, using the following relationships:',
              subPoints: [
                '$a_c = \\frac{v^2}{r}$',
                '$v = \\frac{2\\pi r}{T}$',
                '$F_c = \\frac{mv^2}{r}$',
                '$\\omega = \\frac{\\Delta\\theta}{t}$',
              ],
            },
            'investigate the relationship between the total energy and work done on an object executing uniform circular motion',
            {
              text: 'investigate the relationship between the rotation of mechanical systems and the applied torque',
              subPoints: ['$\\tau = r_\\perp F = rF\\sin\\theta$'],
            },
          ],
        },
        {
          heading: 'Motion in Gravitational Fields',
          inquiryQuestion: 'How does the force of gravity determine the motion of planets and satellites?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'apply qualitatively and quantitatively Newton’s Law of Universal Gravitation to:',
              subPoints: [
                'determine the force of gravity between two objects $F = \\frac{GMm}{r^2}$',
                'investigate the factors that affect the gravitational field strength $g = \\frac{GM}{r^2}$',
                'predict the gravitational field strength at any point in a gravitational field, including at the surface of a planet (ACSPH094, ACSPH095, ACSPH097)',
              ],
            },
            {
              text: 'investigate the orbital motion of planets and artificial satellites when applying the relationships between the following quantities:',
              subPoints: [
                'gravitational force',
                'centripetal force',
                'centripetal acceleration',
                'mass',
                'orbital radius',
                'orbital velocity',
                'orbital period',
              ],
            },
            'predict quantitatively the orbital properties of planets and satellites in a variety of situations, including near the Earth and geostationary orbits, and relate these to their uses (ACSPH101)',
            {
              text: 'investigate the relationship of Kepler’s Laws of Planetary Motion to the forces acting on, and the total energy of, planets in circular and non-circular orbits using: (ACSPH101)',
              subPoints: ['$v = \\frac{2\\pi r}{T}$', '$\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}$'],
            },
            {
              text: 'derive quantitatively and apply the concepts of gravitational force and gravitational potential energy in radial gravitational fields to a variety of situations, including but not limited to:',
              subPoints: [
                'the concept of escape velocity $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}$',
                'total potential energy of a planet or satellite in its orbit $U = -\\frac{GMm}{r}$',
                'total energy of a planet or satellite in its orbit $U + K = -\\frac{GMm}{2r}$',
                'energy changes that occur when satellites move between orbits (ACSPH096)',
                'Kepler’s Laws of Planetary Motion (ACSPH101)',
              ],
            },
          ],
        },
      ],
      formulas: [
        '$a_c = \\frac{v^2}{r}, \\quad v = \\frac{2\\pi r}{T}, \\quad F_c = \\frac{mv^2}{r}, \\quad \\omega = \\frac{\\Delta\\theta}{t}, \\quad \\tau = r_\\perp F = rF\\sin\\theta$',
        '$F = \\frac{GMm}{r^2}, \\quad g = \\frac{GM}{r^2}, \\quad \\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}$',
        '$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}, \\quad U = -\\frac{GMm}{r}, \\quad U + K = -\\frac{GMm}{2r}$',
      ],
    },
    {
      id: 'ph-em',
      code: 'MOD 6',
      title: 'Electromagnetism',
      year: 'Year 12',
      hours: 'Part of 60 hrs (Mods 5–6)',
      summary:
        'Interactions of charged particles in electric and magnetic fields, the motor effect, Faraday’s and Lenz’s Laws, transformers, DC motors, AC/DC generators and AC induction motors.',
      syllabusSections: [
        {
          heading: 'Charged Particles, Conductors and Electric and Magnetic Fields',
          inquiryQuestion: 'What happens to stationary and moving charged particles when they interact with an electric or magnetic field?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'investigate and quantitatively derive and analyse the interaction between charged particles and uniform electric fields, including: (ACSPH083)',
              subPoints: [
                'electric field between parallel charged plates $E = \\frac{V}{d}$',
                'acceleration of charged particles by the electric field $\\vec{F}_{\\text{net}} = m\\vec{a}$, $\\vec{F} = q\\vec{E}$',
                'work done on the charge $W = qV$, $W = qEd$, $K = \\frac{1}{2}mv^2$',
              ],
            },
            'model qualitatively and quantitatively the trajectories of charged particles in electric fields and compare them with the trajectories of projectiles in a gravitational field',
            {
              text: 'analyse the interaction between charged particles and uniform magnetic fields, including: (ACSPH083)',
              subPoints: [
                'acceleration, perpendicular to the field, of charged particles',
                'the force on the charge $F = qv_\\perp B = qvB\\sin\\theta$',
              ],
            },
            {
              text: 'compare the interaction of charged particles moving in magnetic fields to:',
              subPoints: [
                'the interaction of charged particles with electric fields',
                'other examples of uniform circular motion (ACSPH108)',
              ],
            },
          ],
        },
        {
          heading: 'The Motor Effect',
          inquiryQuestion: 'Under what circumstances is a force produced on a current-carrying conductor in a magnetic field?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'investigate qualitatively and quantitatively the interaction between a current-carrying conductor and a uniform magnetic field $F = lI_\\perp B = lIB\\sin\\theta$ to establish: (ACSPH080, ACSPH081)',
              subPoints: [
                'conditions under which the maximum force is produced',
                'the relationship between the directions of the force, magnetic field strength and current',
                'conditions under which no force is produced on the conductor',
              ],
            },
            'conduct a quantitative investigation to demonstrate the interaction between two parallel current-carrying wires',
            'analyse the interaction between two parallel current-carrying wires $\\frac{F}{l} = \\frac{\\mu_0}{2\\pi}\\frac{I_1 I_2}{r}$ and determine the relationship between the International System of Units (SI) definition of an ampere and Newton’s Third Law of Motion (ACSPH081, ACSPH106)',
          ],
        },
        {
          heading: 'Electromagnetic Induction',
          inquiryQuestion: 'How are electric and magnetic fields related?',
          leadIn: 'Students:',
          dotPoints: [
            'describe how magnetic flux can change, with reference to the relationship $\\Phi = B_\\parallel A = BA\\cos\\theta$ (ACSPH083, ACSPH107, ACSPH109)',
            {
              text: "analyse qualitatively and quantitatively, with reference to energy transfers and transformations, examples of Faraday’s Law and Lenz’s Law $\\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}$, including but not limited to: (ACSPH081, ACSPH110)",
              subPoints: [
                'the generation of an electromotive force (emf) and evidence for Lenz’s Law produced by the relative movement between a magnet, straight conductors, metal plates and solenoids',
                'the generation of an emf produced by the relative movement or changes in current in one solenoid in the vicinity of another solenoid',
              ],
            },
            {
              text: 'analyse quantitatively the operation of ideal transformers through the application of: (ACSPH110)',
              subPoints: ['$\\frac{V_p}{V_s} = \\frac{N_p}{N_s}$', '$V_p I_p = V_s I_s$'],
            },
            {
              text: 'evaluate qualitatively the limitations of the ideal transformer model and the strategies used to improve transformer efficiency, including but not limited to:',
              subPoints: ['incomplete flux linkage', 'resistive heat production and eddy currents'],
            },
            {
              text: 'analyse applications of step-up and step-down transformers, including but not limited to:',
              subPoints: ['the distribution of energy using high-voltage transmission lines'],
            },
          ],
        },
        {
          heading: 'Applications of the Motor Effect',
          inquiryQuestion: 'How has knowledge about the Motor Effect been applied to technological advances?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'investigate the operation of a simple DC motor to analyse:',
              subPoints: [
                'the functions of its components',
                'production of a torque $\\tau = nIA_\\perp B = nIAB\\sin\\theta$',
                'effects of back emf (ACSPH108)',
              ],
            },
            'analyse the operation of simple DC and AC generators and AC induction motors (ACSPH110)',
            {
              text: 'relate Lenz’s Law to the law of conservation of energy and apply the law of conservation of energy to:',
              subPoints: ['DC motors and', 'magnetic braking'],
            },
          ],
        },
      ],
      formulas: [
        '$F = qv_\\perp B = qvB\\sin\\theta, \\quad F = lI_\\perp B = lIB\\sin\\theta, \\quad \\frac{F}{l} = \\frac{\\mu_0}{2\\pi}\\frac{I_1 I_2}{r}$',
        '$\\Phi = B_\\parallel A = BA\\cos\\theta, \\quad \\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}$',
        '$\\frac{V_p}{V_s} = \\frac{N_p}{N_s}, \\quad V_p I_p = V_s I_s, \\quad \\tau = nIA_\\perp B = nIAB\\sin\\theta$',
      ],
    },
    {
      id: 'ph-light',
      code: 'MOD 7',
      title: 'The Nature of Light',
      year: 'Year 12',
      hours: 'Part of 60 hrs (Mods 7–8)',
      summary:
        'Maxwell’s electromagnetic theory, spectroscopy, the wave and quantum models of light, and Einstein’s special theory of relativity.',
      syllabusSections: [
        {
          heading: 'Electromagnetic Spectrum',
          inquiryQuestion: 'What is light?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'investigate Maxwell’s contribution to the classical theory of electromagnetism, including:',
              subPoints: [
                'unification of electricity and magnetism',
                'prediction of electromagnetic waves',
                'prediction of velocity (ACSPH113)',
              ],
            },
            'describe the production and propagation of electromagnetic waves and relate these processes qualitatively to the predictions made by Maxwell’s electromagnetic theory (ACSPH112, ACSPH113)',
            'conduct investigations of historical and contemporary methods used to determine the speed of light and its current relationship to the measurement of time and distance (ACSPH082)',
            'conduct an investigation to examine a variety of spectra produced by discharge tubes, reflected sunlight or incandescent filaments',
            {
              text: 'investigate how spectroscopy can be used to provide information about:',
              subPoints: ['the identification of elements'],
            },
            {
              text: 'investigate how the spectra of stars can provide information on:',
              subPoints: [
                'surface temperature',
                'rotational and translational velocity',
                'density',
                'chemical composition',
              ],
            },
          ],
        },
        {
          heading: 'Light: Wave Model',
          inquiryQuestion: 'What evidence supports the classical wave model of light and what predictions can be made using this model?',
          leadIn: 'Students:',
          dotPoints: [
            'conduct investigations to analyse qualitatively the diffraction of light (ACSPH048, ACSPH076)',
            'conduct investigations to analyse quantitatively the interference of light using double slit apparatus and diffraction gratings $d\\sin\\theta = m\\lambda$ (ACSPH116, ACSPH117, ACSPH140)',
            'analyse the experimental evidence that supported the models of light that were proposed by Newton and Huygens (ACSPH050, ACSPH118, ACSPH123)',
            'conduct investigations quantitatively using the relationship of Malus’ Law $I = I_{\\max}\\cos^2\\theta$ for plane polarisation of light, to evaluate the significance of polarisation in developing a model for light (ACSPH050, ACSPH076, ACSPH120)',
          ],
        },
        {
          heading: 'Light: Quantum Model',
          inquiryQuestion: 'What evidence supports the particle model of light and what are the implications of this evidence for the development of the quantum model of light?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: "analyse the experimental evidence gathered about black body radiation, including Wien’s Law related to Planck's contribution to a changed model of light (ACSPH137)",
              subPoints: ['$\\lambda_{\\max} = \\frac{b}{T}$'],
            },
            'investigate the evidence from photoelectric effect investigations that demonstrated inconsistency with the wave model for light (ACSPH087, ACSPH123, ACSPH137)',
            'analyse the photoelectric effect $K_{\\max} = hf - \\phi$ as it occurs in metallic elements by applying the law of conservation of energy and the photon model of light, (ACSPH119)',
          ],
        },
        {
          heading: 'Light and Special Relativity',
          inquiryQuestion: 'How does the behaviour of light affect concepts of time, space and matter?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'analyse and evaluate the evidence confirming or denying Einstein’s two postulates:',
              subPoints: [
                'the speed of light in a vacuum is an absolute constant',
                'all inertial frames of reference are equivalent (ACSPH131)',
              ],
            },
            {
              text: 'investigate the evidence, from Einstein’s thought experiments and subsequent experimental validation, for time dilation $t = \\frac{t_0}{\\sqrt{\\left(1 - \\frac{v^2}{c^2}\\right)}}$ and length contraction $l = l_0\\sqrt{\\left(1 - \\frac{v^2}{c^2}\\right)}$, and analyse quantitatively situations in which these are observed, for example:',
              subPoints: [
                'observations of cosmic-origin muons at the Earth’s surface',
                'atomic clocks (Hafele–Keating experiment)',
                'evidence from particle accelerators',
                'evidence from cosmological studies',
              ],
            },
            {
              text: 'describe the consequences and applications of relativistic momentum with reference to:',
              subPoints: [
                '$p_v = \\frac{m_0 v}{\\sqrt{\\left(1 - \\frac{v^2}{c^2}\\right)}}$',
                'the limitation on the maximum velocity of a particle imposed by special relativity (ACSPH133)',
              ],
            },
            {
              text: 'Use Einstein’s mass–energy equivalence relationship $E = mc^2$ to calculate the energy released by processes in which mass is converted to energy, for example: (ACSPH134)',
              subPoints: [
                'production of energy by the sun',
                'particle–antiparticle interactions, eg positron–electron annihilation',
                'combustion of conventional fuel',
              ],
            },
          ],
        },
      ],
      formulas: [
        '$d\\sin\\theta = m\\lambda, \\quad I = I_{\\max}\\cos^2\\theta$',
        '$\\lambda_{\\max} = \\frac{b}{T}, \\quad K_{\\max} = hf - \\phi$',
        '$t = \\frac{t_0}{\\sqrt{\\left(1 - \\frac{v^2}{c^2}\\right)}}, \\quad l = l_0\\sqrt{\\left(1 - \\frac{v^2}{c^2}\\right)}, \\quad p_v = \\frac{m_0 v}{\\sqrt{\\left(1 - \\frac{v^2}{c^2}\\right)}}, \\quad E = mc^2$',
      ],
    },
    {
      id: 'ph-atom',
      code: 'MOD 8',
      title: 'From the Universe to the Atom',
      year: 'Year 12',
      hours: 'Part of 60 hrs (Mods 7–8)',
      summary:
        'Origins of the elements, structure of the atom, quantum mechanical nature of the atom, properties of the nucleus and deep inside the atom (Standard Model).',
      syllabusSections: [
        {
          heading: 'Origins of the Elements',
          inquiryQuestion: 'What evidence is there for the origins of the elements?',
          leadIn: 'Students:',
          dotPoints: [
            "investigate the processes that led to the transformation of radiation into matter that followed the ‘Big Bang’",
            'investigate the evidence that led to the discovery of the expansion of the Universe by Hubble (ACSPH138)',
            'analyse and apply Einstein’s description of the equivalence of energy and mass and relate this to the nuclear reactions that occur in stars (ACSPH031)',
            'account for the production of emission and absorption spectra and compare these with a continuous black body spectrum (ACSPH137)',
            'investigate the key features of stellar spectra and describe how these are used to classify stars',
            {
              text: 'investigate the Hertzsprung-Russell diagram and how it can be used to determine the following about a star:',
              subPoints: [
                'characteristics and evolutionary stage',
                'surface temperature',
                'colour',
                'luminosity',
              ],
            },
            {
              text: 'investigate the types of nucleosynthesis reactions involved in Main Sequence and Post-Main Sequence stars, including but not limited to:',
              subPoints: ['proton–proton chain', 'CNO (carbon-nitrogen-oxygen) cycle'],
            },
          ],
        },
        {
          heading: 'Structure of the Atom',
          inquiryQuestion: 'How is it known that atoms are made up of protons, neutrons and electrons?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'investigate, assess and model the experimental evidence supporting the existence and properties of the electron, including:',
              subPoints: [
                'early experiments examining the nature of cathode rays',
                'Thomson’s charge-to-mass experiment',
                "Millikan's oil drop experiment (ACSPH026)",
              ],
            },
            {
              text: 'investigate, assess and model the experimental evidence supporting the nuclear model of the atom, including:',
              subPoints: [
                'the Geiger-Marsden experiment',
                'Rutherford’s atomic model',
                'Chadwick’s discovery of the neutron (ACSPH026)',
              ],
            },
          ],
        },
        {
          heading: 'Quantum Mechanical Nature of the Atom',
          inquiryQuestion: 'How is it known that classical physics cannot explain the properties of the atom?',
          leadIn: 'Students:',
          dotPoints: [
            'assess the limitations of the Rutherford and Bohr atomic models',
            'investigate the line emission spectra to examine the Balmer series in hydrogen (ACSPH138)',
            {
              text: 'relate qualitatively and quantitatively the quantised energy levels of the hydrogen atom and the law of conservation of energy to the line emission spectrum of hydrogen using:',
              subPoints: [
                '$E = hf$',
                '$E = \\frac{hc}{\\lambda}$',
                '$\\frac{1}{\\lambda} = R\\left[\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right]$ (ACSPH136)',
              ],
            },
            {
              text: 'investigate de Broglie’s matter waves, and the experimental evidence that developed the following formula:',
              subPoints: ['$\\lambda = \\frac{h}{mv}$ (ACSPH140)'],
            },
            'analyse the contribution of Schrödinger to the current model of the atom',
          ],
        },
        {
          heading: 'Properties of the Nucleus',
          inquiryQuestion: 'How can the energy of the atomic nucleus be harnessed?',
          leadIn: 'Students:',
          dotPoints: [
            'analyse the spontaneous decay of unstable nuclei, and the properties of the alpha, beta and gamma radiation emitted (ACSPH028, ACSPH030)',
            {
              text: 'examine the model of half-life in radioactive decay and make quantitative predictions about the activity or amount of a radioactive sample using the following relationships:',
              subPoints: [
                '$N_t = N_o e^{-\\lambda t}$',
                '$\\lambda = \\frac{\\ln 2}{t_{1/2}}$',
                'where $N_t =$ number of particles at time $t$, $N_0 =$ number of particles present at $t = 0$, $\\lambda =$ decay constant, $t_{1/2} =$ time for half the radioactive amount to decay (ACSPH029)',
              ],
            },
            'model and explain the process of nuclear fission, including the concepts of controlled and uncontrolled chain reactions, and account for the release of energy in the process (ACSPH033, ACSPH034)',
            'analyse relationships that represent conservation of mass-energy in spontaneous and artificial nuclear transmutations, including alpha decay, beta decay, nuclear fission and nuclear fusion (ACSPH032)',
            'account for the release of energy in the process of nuclear fusion (ACSPH035, ACSPH036)',
            {
              text: 'predict quantitatively the energy released in nuclear decays or transmutations, including nuclear fission and nuclear fusion, by applying: (ACSPH031, ACSPH035, ACSPH036)',
              subPoints: [
                'the law of conservation of energy',
                'mass defect',
                'binding energy',
                'Einstein’s mass–energy equivalence relationship $E = mc^2$',
              ],
            },
          ],
        },
        {
          heading: 'Deep inside the Atom',
          inquiryQuestion: 'How is it known that human understanding of matter is still incomplete?',
          leadIn: 'Students:',
          dotPoints: [
            {
              text: 'analyse the evidence that suggests:',
              subPoints: [
                'that protons and neutrons are not fundamental particles',
                'the existence of subatomic particles other than protons, neutrons and electrons',
              ],
            },
            {
              text: 'investigate the Standard Model of matter, including:',
              subPoints: [
                'quarks, and the quark composition hadrons',
                'leptons',
                'fundamental forces (ACSPH141, ACSPH142)',
              ],
            },
            'investigate the operation and role of particle accelerators in obtaining evidence that tests and/or validates aspects of theories, including the Standard Model of matter (ACSPH120, ACSPH121, ACSPH122, ACSPH146)',
          ],
        },
      ],
      formulas: [
        '$E = hf, \\quad E = \\frac{hc}{\\lambda}, \\quad \\frac{1}{\\lambda} = R\\left[\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right], \\quad \\lambda = \\frac{h}{mv}$',
        '$N_t = N_o e^{-\\lambda t}, \\quad \\lambda = \\frac{\\ln 2}{t_{1/2}}, \\quad E = mc^2$',
      ],
    },
  ],
};
