import { ModuleNotes, SubjectNotes } from '../notesTypes';

export const PHYSICS_NOTE_MODULES: ModuleNotes[] = [
  {
    moduleId: 'ph-kinematics',
    code: 'MOD 1',
    title: 'Kinematics',
    year: 'Year 11',
    hours: 'Part of 60 hrs (Mods 1–2)',
    overview:
      'Describes and predicts uniform rectilinear motion and two-dimensional motion on a plane using scalar and vector quantities, motion graphs, vector resolution, relative velocity, and the SUVAT equations of motion.',
    examFocus: [
      'Always distinguish scalar quantities (distance, speed — magnitude only) from vectors (displacement, velocity, acceleration — magnitude and direction).',
      'Read motion graphs systematically: gradient of $s$–$t$ = velocity; gradient of $v$–$t$ = acceleration; area under $v$–$t$ = displacement; area under $a$–$t$ = $\\Delta v$.',
      'Relative velocity: $\\vec{v}_{A\\text{ rel }B} = \\vec{v}_A - \\vec{v}_B$ (reverse $\\vec{v}_B$ and add head-to-tail or via perpendicular components).',
      'Only apply SUVAT formulas when acceleration $a$ is strictly constant.',
    ],
    sections: [
      {
        id: 'ph-kin-rectilinear',
        title: 'Motion in a straight line & motion graphs',
        syllabusTag: 'MOD 1 · Rectilinear motion, graphs & SUVAT equations',
        summary:
          'Rectilinear kinematics analyses one-dimensional displacement, velocity, and constant acceleration algebraically and graphically.',
        points: [
          {
            heading: 'Scalars, vectors & average vs instantaneous velocity',
            explanation:
              'Distance ($d$) measures total path length travelled, whereas displacement ($\\vec{s}$) is the straight-line vector from initial to final position.',
            bullets: [
              'Average velocity $\\vec{v}_{\\text{avg}} = \\frac{\\Delta\\vec{s}}{\\Delta t}$ depends only on net displacement; average speed $= \\frac{\\text{total distance}}{\\Delta t}$.',
              'Instantaneous velocity is the tangent gradient of a displacement–time ($s$–$t$) graph at a single instant $t$.',
              'Uniform rectilinear motion has $a = 0$ (straight sloped $s$–$t$ line, horizontal $v$–$t$ line). Uniformly accelerated motion has constant $a \\ne 0$ (parabolic $s$–$t$ curve, linear $v$–$t$ line).',
            ],
            example:
              'A runner completes one full $400\\text{ m}$ lap in $50\\text{ s}$: average speed $= 8.0\\text{ m s}^{-1}$, but net displacement $= 0\\text{ m}$ so average velocity $= 0\\text{ m s}^{-1}$.',
          },
          {
            heading: 'Interpreting $s$–$t$, $v$–$t$ and $a$–$t$ graphs',
            explanation:
              'Derivatives move down ($s \\to v \\to a$ via gradients) while integrals move up ($a \\to v \\to s$ via signed areas).',
            bullets: [
              'Displacement–time ($s$–$t$): gradient $= v$; zero gradient indicates instantaneous rest (turning point).',
              'Velocity–time ($v$–$t$): gradient $= a$; signed area between curve and time axis $= \\Delta s$ (negative area means moving backwards relative to the positive axis).',
              'Acceleration–time ($a$–$t$): area under curve $= \\Delta v = v - u$.',
            ],
          },
        ],
        formulas: [
          '$v = u + at \\qquad s = ut + \\frac{1}{2}at^2 \\qquad v^2 = u^2 + 2as$',
          '$v_{\\text{avg}} = \\frac{u + v}{2} = \\frac{\\Delta s}{\\Delta t}, \\qquad a_{\\text{avg}} = \\frac{v - u}{\\Delta t}$',
        ],
        table: {
          caption: 'Graphical relationships in 1D kinematics',
          headers: ['Graph Type', 'Gradient Represents', 'Area Under Curve Represents'],
          rows: [
            ['Displacement vs Time ($s$–$t$)', 'Instantaneous velocity ($v$)', 'Not physically meaningful'],
            ['Velocity vs Time ($v$–$t$)', 'Instantaneous acceleration ($a$)', 'Net displacement ($\\Delta s$)'],
            ['Acceleration vs Time ($a$–$t$)', 'Jerk (rate of change of $a$)', 'Change in velocity ($\\Delta v$)'],
          ],
        },
      },
      {
        id: 'ph-kin-plane',
        title: 'Motion on a plane & relative velocity',
        syllabusTag: 'MOD 1 · 2D vectors, components & relative motion',
        summary:
          'Two-dimensional motion decomposes vectors into perpendicular $x$ and $y$ axes so each axis can be solved independently before recombining with Pythagoras and trigonometry.',
        points: [
          {
            heading: 'Vector resolution & addition',
            explanation:
              'Any vector $\\vec{A}$ at angle $\\theta$ to the horizontal splits into orthogonal components $A_x = A\\cos\\theta$ and $A_y = A\\sin\\theta$.',
            bullets: [
              'To add non-perpendicular vectors: resolve every vector into $(x, y)$ components, sum $\\sum A_x$ and $\\sum A_y$, then find resultant magnitude $R = \\sqrt{R_x^2 + R_y^2}$ and bearing $\\theta = \\tan^{-1}(|R_y|/|R_x|)$.',
              'Change in velocity $\\Delta\\vec{v} = \\vec{v}_{\\text{final}} - \\vec{v}_{\\text{initial}} = \\vec{v}_f + (-\\vec{v}_i)$: an object turning at constant speed still accelerates because direction changes.',
            ],
          },
          {
            heading: 'Relative motion in 1D and 2D',
            explanation:
              'Velocity depends on the observer’s frame of reference; velocities add vectorially across frames.',
            bullets: [
              'Boat in a river or plane in crosswind: $\\vec{v}_{\\text{ground}} = \\vec{v}_{\\text{craft/medium}} + \\vec{v}_{\\text{medium/ground}}$.',
              'Minimum crossing time across a river occurs by aiming straight perpendicular to the bank; shortest path (zero downstream drift) requires angling upstream so the upstream component cancels river current ($v_{\\text{boat}}\\sin\\theta = v_{\\text{river}}$).',
            ],
          },
        ],
        formulas: [
          '$A_x = A\\cos\\theta, \\quad A_y = A\\sin\\theta, \\quad |\\vec{R}| = \\sqrt{R_x^2 + R_y^2}$',
          '$\\vec{v}_{A\\text{ rel }B} = \\vec{v}_A - \\vec{v}_B$',
        ],
        recall: [
          {
            question: 'Can an object have constant speed yet non-zero acceleration?',
            answer:
              'Yes. Velocity is a vector; changing direction changes the velocity vector ($\\Delta\\vec{v} = \\vec{v}_f - \\vec{v}_i \\ne 0$), which produces acceleration (e.g., turning a corner or uniform circular motion).',
          },
          {
            question: 'A boat capable of $5\\text{ m s}^{-1}$ crosses a $3\\text{ m s}^{-1}$ east-flowing river. How should it steer to land directly opposite?',
            answer:
              'Steer upstream (west of north) at $\\theta = \\arcsin(3/5) \\approx 36.9^\\circ$ west of north, leaving a net northward crossing speed of $\\sqrt{5^2 - 3^2} = 4\\text{ m s}^{-1}$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ph-dynamics',
    code: 'MOD 2',
    title: 'Dynamics',
    year: 'Year 11',
    hours: 'Part of 60 hrs (Mods 1–2)',
    overview:
      'Investigates forces as contact or field interactions, Newton’s three laws of motion, inclined planes, mechanical work, energy conservation, average power, impulse, and momentum conservation in collisions.',
    examFocus: [
      'Action–reaction pairs ($\\vec{F}_{AB} = -\\vec{F}_{BA}$) ALWAYS act on two different objects; weight and normal force on the same book are NOT a Third Law pair.',
      'On an inclined plane of angle $\\theta$, resolve weight into $mg\\sin\\theta$ parallel down the slope and $mg\\cos\\theta$ perpendicular into the slope.',
      'Momentum is conserved in ALL isolated collisions (elastic and inelastic); kinetic energy is conserved ONLY in elastic collisions.',
      'Area under a Force–Time ($F$–$t$) graph gives impulse $\\Delta\\vec{p} = \\vec{F}_{\\text{net}}\\Delta t$; area under a Force–Displacement ($F$–$s$) graph gives work done $W$.',
    ],
    sections: [
      {
        id: 'ph-dyn-forces',
        title: 'Newton’s Laws, equilibrium & inclined planes',
        syllabusTag: 'MOD 2 · Forces, friction & 2D components',
        summary:
          'Forces are vector interactions that alter an object’s state of motion whenever vector addition yields a non-zero net force.',
        points: [
          {
            heading: 'Newton’s three laws of motion',
            explanation:
              'Forces arise either by direct physical contact (normal, tension, friction) or across space via fields (gravitational, electric, magnetic).',
            bullets: [
              'First Law (Inertia): an object remains at rest or constant velocity unless acted upon by a non-zero net external force ($\\sum\\vec{F} = 0 \\iff \\vec{a} = 0$, static or dynamic equilibrium).',
              'Second Law: acceleration is directly proportional to net force and inversely proportional to mass, $\\vec{F}_{\\text{net}} = m\\vec{a}$.',
              'Third Law: whenever body $A$ exerts force $\\vec{F}_{AB}$ on body $B$, $B$ simultaneously exerts equal and opposite force $\\vec{F}_{BA} = -\\vec{F}_{AB}$ on $A$.',
            ],
          },
          {
            heading: 'Friction & inclined planes',
            explanation:
              'Sliding or impending slip is opposed by friction proportional to the normal reaction force $F_N$.',
            bullets: [
              'Kinetic/limiting friction magnitude: $f_{\\text{friction}} = \\mu F_N$.',
              'Inclined plane at angle $\\theta$: $F_N = mg\\cos\\theta$ (if no other perpendicular force acts) and gravity down the ramp $= mg\\sin\\theta$. Net force down ramp $= mg\\sin\\theta - f_{\\text{friction}}$.',
            ],
          },
        ],
        formulas: [
          '$\\vec{F}_{\\text{net}} = m\\vec{a}, \\qquad \\vec{F}_{AB} = -\\vec{F}_{BA}, \\qquad f_{\\text{friction}} = \\mu F_N$',
          '$F_{\\parallel} = mg\\sin\\theta, \\qquad F_{\\perp} = mg\\cos\\theta$',
        ],
      },
      {
        id: 'ph-dyn-energy',
        title: 'Work, mechanical energy, power & momentum',
        syllabusTag: 'MOD 2 · Work-energy theorem, power, impulse & collisions',
        summary:
          'Energy and momentum provide conservation frameworks to analyse acceleration, lifting, collisions, and vehicle safety systems.',
        points: [
          {
            heading: 'Work, kinetic/potential energy & power',
            explanation:
              'Mechanical work transfers energy when a force component acts through a displacement.',
            bullets: [
              'Work $W = Fs\\cos\\theta = \\Delta K = \\frac{1}{2}mv^2 - \\frac{1}{2}mu^2$ (Work–Energy Theorem). Zero work is done when $\\theta = 90^\\circ$ (e.g., centripetal or normal force perpendicular to motion).',
              'Gravitational potential energy change near Earth’s surface: $\\Delta U = mg\\Delta h$. In a conservative system (no friction), $K_i + U_i = K_f + U_f$.',
              'Power is the rate of energy transfer: $P = \\frac{\\Delta E}{\\Delta t} = F_{\\parallel}v = Fv\\cos\\theta$.',
            ],
          },
          {
            heading: 'Impulse & collisions in closed systems',
            explanation:
              'In the absence of external net forces, total vector momentum remains invariant during every interaction.',
            bullets: [
              'Impulse $\\Delta\\vec{p} = \\vec{F}_{\\text{net}}\\Delta t = m\\vec{v} - m\\vec{u}$: airbags and crumple zones extend collision duration $\\Delta t$ for a fixed $\\Delta\\vec{p}$, reducing peak force $\\vec{F}_{\\text{net}}$ on passengers.',
              'Conservation of momentum: $\\sum m\\vec{v}_{\\text{before}} = \\sum m\\vec{v}_{\\text{after}}$ (applies component-wise in 2D collisions).',
            ],
          },
        ],
        formulas: [
          '$W = Fs\\cos\\theta = \\Delta K, \\qquad \\Delta U = mg\\Delta h, \\qquad P = \\frac{\\Delta E}{\\Delta t} = Fv\\cos\\theta$',
          '$\\vec{p} = m\\vec{v}, \\qquad \\Delta\\vec{p} = \\vec{F}_{\\text{net}}\\Delta t, \\qquad \\sum m\\vec{v}_{\\text{before}} = \\sum m\\vec{v}_{\\text{after}}$',
        ],
        table: {
          caption: 'Elastic vs inelastic collisions in closed systems',
          headers: ['Collision Type', 'Total Momentum ($\\sum\\vec{p}$)', 'Total Kinetic Energy ($\\sum K$)', 'Example'],
          rows: [
            ['Elastic', 'Conserved', 'Conserved ($\\sum K_i = \\sum K_f$)', 'Hard billiard balls, atomic gas collisions'],
            ['Inelastic', 'Conserved', 'Not conserved (converted to heat/sound/deformation)', 'Car crash, clay lumps sticking together (perfectly inelastic)'],
          ],
        },
        recall: [
          {
            question: 'Why do crumple zones and airbags reduce injury during a car crash?',
            answer:
              'For a given mass and initial velocity, stopping requires a fixed impulse $\\Delta\\vec{p} = m\\Delta\\vec{v}$. Increasing the stopping time $\\Delta t$ decreases average net force since $\\vec{F}_{\\text{net}} = \\Delta\\vec{p} / \\Delta t$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ph-waves',
    code: 'MOD 3',
    title: 'Waves and Thermodynamics',
    year: 'Year 11',
    hours: 'Part of 60 hrs (Mods 3–4)',
    overview:
      'Covers mechanical vs electromagnetic wave propagation, superposition, standing waves, resonance, sound (beats and Doppler effect), the ray model of light (Snell’s Law, TIR, inverse square law), and thermal energy transfer.',
    examFocus: [
      'When a wave crosses into a different medium, frequency $f$ stays constant while speed $v$ and wavelength $\\lambda$ change proportionally ($v = f\\lambda$).',
      'Standing wave harmonics: strings fixed at both ends and open–open pipes support all harmonics ($L = \\frac{n\\lambda}{2}$); open–closed pipes support ONLY odd harmonics ($L = \\frac{(2m-1)\\lambda}{4}$).',
      'Total Internal Reflection (TIR) occurs ONLY when light travels from higher to lower refractive index ($n_1 > n_2$) AND $\\theta_1 \\ge \\theta_c = \\arcsin(n_2/n_1)$.',
      'Distinguish latent heat ($Q = mL$, phase change at constant temperature) from specific heat capacity ($Q = mc\\Delta T$, temperature change in a single phase).',
    ],
    sections: [
      {
        id: 'ph-wav-properties',
        title: 'Wave properties, superposition, resonance & sound',
        syllabusTag: 'MOD 3 · Mechanical waves, standing waves, beats & Doppler effect',
        summary:
          'Waves transfer energy and momentum without net transport of medium particles, exhibiting interference, diffraction, and resonance.',
        points: [
          {
            heading: 'Transverse vs longitudinal & mechanical vs EM waves',
            explanation:
              'Mechanical waves require an elastic medium; electromagnetic waves propagate as self-sustaining orthogonal $\\vec{E}$ and $\\vec{B}$ fields through vacuum at $c = 3.00 \\times 10^8\\text{ m s}^{-1}$.',
            bullets: [
              'Transverse waves: particle oscillation is perpendicular to energy propagation (strings, water ripples, EM waves).',
              'Longitudinal waves: particle oscillation is parallel to propagation, creating alternating compressions (high pressure) and rarefactions (low pressure) — e.g., sound waves in air.',
              'Graphs: displacement–position ($y$–$x$) reveals wavelength $\\lambda$ and amplitude $A$; displacement–time ($y$–$t$) reveals period $T$ and frequency $f = 1/T$.',
            ],
          },
          {
            heading: 'Superposition, standing waves & sound phenomena',
            explanation:
              'By the principle of superposition, overlapping waves add algebraically ($y_{\\text{net}} = y_1 + y_2$).',
            bullets: [
              'Progressive vs standing waves: progressive waves transfer energy outward with equal amplitude at every point; standing waves trap energy between nodes (zero displacement) and antinodes (maximum displacement).',
              'Resonance: when driving frequency matches a system’s natural frequency, energy transfers efficiently and oscillation amplitude peaks dramatically.',
              'Beats: two nearly equal frequencies interfere to produce periodic loudness modulation at $f_{\\text{beat}} = |f_2 - f_1|$.',
              'Doppler effect: relative motion between source and observer compresses or stretches wavefronts, shifting observed frequency $f\'$.',
            ],
          },
        ],
        formulas: [
          '$v = f\\lambda, \\qquad f = \\frac{1}{T}, \\qquad f_{\\text{beat}} = |f_2 - f_1|$',
          "$f' = f\\frac{v_{\\text{wave}} + v_{\\text{observer}}}{v_{\\text{wave}} - v_{\\text{source}}}$ (use $+$ observer / $-$ source when moving closer)",
        ],
      },
      {
        id: 'ph-wav-ray',
        title: 'Ray model of light & Snell’s Law',
        syllabusTag: 'MOD 3 · Reflection, refraction, TIR, dispersion & inverse square law',
        summary:
          'Light rays bend at optical boundaries due to speed differences across media and spread geometrically according to the inverse square law.',
        points: [
          {
            heading: 'Refraction, dispersion & total internal reflection',
            explanation:
              'Refractive index $n_x = c / v_x$ measures how much a medium slows light relative to vacuum.',
            bullets: [
              'Snell’s Law: $n_1\\sin\\theta_1 = n_2\\sin\\theta_2$ (all angles measured to the normal, NOT the surface).',
              'Dispersion: glass has slightly higher $n$ for violet (shorter $\\lambda$) than red (longer $\\lambda$), so violet refracts more strongly through a prism.',
              'Total internal reflection ($\theta_1 > \\theta_c$ when $n_1 > n_2$) traps light inside optical fibres for high-bandwidth telecommunications.',
              'Inverse square law: as light radiates spherically from a point source, energy spreads over surface area $4\\pi r^2$, so $I \\propto 1/r^2$ ($I_1 r_1^2 = I_2 r_2^2$).',
            ],
          },
        ],
        formulas: [
          '$n_x = \\frac{c}{v_x}, \\qquad n_1\\sin\\theta_1 = n_2\\sin\\theta_2, \\qquad \\sin\\theta_c = \\frac{n_2}{n_1} \\;(n_1 > n_2), \\qquad I_1 r_1^2 = I_2 r_2^2$',
        ],
        widget: 'snell-optics',
      },
      {
        id: 'ph-wav-thermo',
        title: 'Thermodynamics & heat transfer',
        syllabusTag: 'MOD 3 · Kinetic theory, thermal equilibrium, specific & latent heat, conduction',
        summary:
          'Temperature measures average translational kinetic energy of particles, and thermal energy flows spontaneously from hotter to colder bodies until thermal equilibrium is reached.',
        points: [
          {
            heading: 'Specific heat capacity, latent heat & transfer modes',
            explanation:
              'Heating either increases kinetic energy ($\\Delta T$) or breaks intermolecular bonds (phase change at constant $T$).',
            bullets: [
              'Thermal equilibrium: two bodies in thermal contact exchange net heat until they share the same temperature (Zeroth Law).',
              'Specific heat capacity: $Q = mc\\Delta T$ ($c_{\\text{water}} = 4180\\text{ J kg}^{-1}\\text{ K}^{-1}$).',
              'Latent heat: $Q = mL$ (fusion for solid $\\leftrightarrow$ liquid; vaporisation for liquid $\\leftrightarrow$ gas) increases potential energy without changing temperature.',
              'Heat transfer mechanisms: conduction (direct particle collisions/free electrons in solids, $\\frac{Q}{t} = \\frac{kA\\Delta T}{d}$, where $k$ is the material’s thermal conductivity in $\\text{W m}^{-1}\\text{ K}^{-1}$, $A$ cross-sectional area, $\\Delta T$ temperature difference, and $d$ thickness), convection (bulk fluid density currents), and radiation (EM infrared waves requiring no medium).',
            ],
          },
        ],
        formulas: [
          '$Q = mc\\Delta T, \\qquad Q = mL, \\qquad \\frac{Q}{t} = \\frac{kA\\Delta T}{d}$',
        ],
        recall: [
          {
            question: 'What happens to a sound wave’s wavelength and frequency when it passes from air ($340\\text{ m s}^{-1}$) into water ($1480\\text{ m s}^{-1}$)?',
            answer:
              'Frequency $f$ remains unchanged (set by the source), while speed $v$ increases roughly $4.35\\times$, so wavelength $\\lambda = v/f$ also increases by $4.35\\times$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ph-elec',
    code: 'MOD 4',
    title: 'Electricity and Magnetism',
    year: 'Year 11',
    hours: 'Part of 60 hrs (Mods 3–4)',
    overview:
      'Covers electrostatics and electric fields, current, voltage, resistance (ohmic and non-ohmic), Kirchhoff’s laws in series/parallel circuits, electrical power, and magnetic fields around magnets, straight wires, and solenoids.',
    examFocus: [
      'Electric field direction is ALWAYS defined as the force on a small POSITIVE test charge ($+$ to $-$).',
      'Series circuits share the same current $I$ and divide voltage ($V_{\\text{tot}} = \\sum V_i$); parallel branches share the same voltage $V$ and divide current ($I_{\\text{tot}} = \\sum I_i$).',
      'Ohmic conductors give a straight line through the origin on a $V$–$I$ graph (constant $R$); non-ohmic components (filament globes, diodes) curve as $R$ varies with temperature or bias.',
      'Use the right-hand grip rule carefully: thumb = conventional current ($+$ to $-$) for straight wires (fingers curl in $\\vec{B}$), or fingers = current around a solenoid (thumb points to North pole).',
    ],
    sections: [
      {
        id: 'ph-el-static',
        title: 'Electrostatics & electric field models',
        syllabusTag: 'MOD 4 · Charge, Coulomb’s Law, field lines & electric potential',
        summary:
          'Stationary charges interact via electric fields whose strength equals force per unit positive charge.',
        points: [
          {
            heading: 'Charging, field geometry & work in an electric field',
            explanation:
              'Objects acquire net charge via friction (electron transfer), contact (conduction), or electrostatic induction (charge separation without contact).',
            bullets: [
              'Point charge fields radiate outward from $+q$ and inward toward $-q$; electric dipoles (equal and opposite charges $+q$ and $-q$ separated by a short distance) produce curved field lines looping from $+q$ to $-q$; parallel plates produce a uniform electric field $E = V/d$ perpendicular to the plates (neglecting edge fringing).',
              'Coulomb’s Law gives the inverse-square electrostatic force between two point charges $q_1, q_2$ separated by $r$: $F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}$.',
              'Electric potential difference (voltage) is electrical potential energy transferred per coulomb: $V = \\frac{\\Delta U}{q} = \\frac{W}{q}$. Moving perpendicular to field lines follows an equipotential ($W = 0$).',
            ],
          },
        ],
        formulas: [
          '$\\vec{F} = q\\vec{E}, \\qquad E = \\frac{V}{d}, \\qquad F = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2}, \\qquad V = \\frac{\\Delta U}{q}$',
        ],
      },
      {
        id: 'ph-el-circuits',
        title: 'Electric circuits, Kirchhoff’s laws & power',
        syllabusTag: 'MOD 4 · Current, Ohm’s Law, series/parallel circuits & heating',
        summary:
          'Circuit analysis applies conservation of charge (Kirchhoff’s Current Law) and conservation of energy (Kirchhoff’s Voltage Law).',
        points: [
          {
            heading: 'Current, Ohm’s Law & conservation laws',
            explanation:
              'Electric current $I = q/t$ represents net charge flow past a cross-section per second (conventional current flows $+$ to $-$, opposite to electron drift).',
            bullets: [
              'Ohm’s Law ($V = IR$) holds only at constant temperature for ohmic resistors.',
              'Kirchhoff’s Current Law (KCL): $\\sum I = 0$ at any junction (conservation of charge).',
              'Kirchhoff’s Voltage Law (KVL): $\\sum V = 0$ around any closed loop (conservation of energy).',
              'Electrical power and heating: $P = VI = I^2R = \\frac{V^2}{R}$, and energy $E = Pt = VIt$.',
            ],
          },
        ],
        formulas: [
          '$I = \\frac{q}{t}, \\qquad V = IR, \\qquad P = VI = I^2R = \\frac{V^2}{R}, \\qquad E = Pt$',
          '$R_{\\text{series}} = R_1 + R_2 + \\dots + R_n, \\qquad \\frac{1}{R_{\\text{parallel}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\dots + \\frac{1}{R_n}$',
        ],
        table: {
          caption: 'Series vs parallel circuit properties',
          headers: ['Quantity', 'Series Connection', 'Parallel Connection'],
          rows: [
            ['Current ($I$)', 'Identical through every component', 'Splits across branches ($I_{\\text{tot}} = I_1 + I_2$)'],
            ['Voltage ($V$)', 'Divides across components ($V_{\\text{tot}} = V_1 + V_2$)', 'Identical across every branch'],
            ['Equivalent Resistance', 'Increases ($R_{\\text{eq}} > \\text{largest } R$)', 'Decreases ($R_{\\text{eq}} < \\text{smallest } R$)'],
          ],
        },
      },
      {
        id: 'ph-el-mag',
        title: 'Magnetism, current-carrying wires & solenoids',
        syllabusTag: 'MOD 4 · Ferromagnetism, field lines, B around wires & solenoids',
        summary:
          'Moving electric charges generate magnetic fields whose geometry depends on conductor shape.',
        points: [
          {
            heading: 'Ferromagnetism & quantitative magnetic fields',
            explanation:
              'Unpaired electron spins align within microscopic magnetic domains inside iron, nickel, and cobalt.',
            bullets: [
              'An external magnetic field aligns domains in ferromagnetic materials, turning them into temporary or permanent magnets; heating past the Curie temperature or hammering randomises domains.',
              'Long straight wire: circular concentric $\\vec{B}$ loops with magnitude $B = \\frac{\\mu_0 I}{2\\pi r}$ (weakens as $1/r$).',
              'Solenoid (helical coil): uniform internal field $B = \\frac{\\mu_0 NI}{L}$ parallel to the axis, resembling a bar magnet outside.',
            ],
          },
        ],
        formulas: [
          '$B_{\\text{wire}} = \\frac{\\mu_0 I}{2\\pi r}, \\qquad B_{\\text{solenoid}} = \\frac{\\mu_0 NI}{L}$',
        ],
        recall: [
          {
            question: 'Adding another resistor in parallel to a circuit with a fixed ideal battery decreases total resistance—what happens to total current and power drawn?',
            answer:
              'Total resistance $R_{\\text{eq}}$ drops while supply voltage $V$ stays constant, so total current $I = V/R_{\\text{eq}}$ increases and total power $P = VI$ increases.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ph-adv-mech',
    code: 'MOD 5',
    title: 'Advanced Mechanics',
    year: 'Year 12',
    hours: 'Part of 60 hrs (Mods 5–6)',
    overview:
      'Applies vector mechanics to 2D projectile motion, uniform circular motion and banked tracks, rotational torque, Newton’s Law of Universal Gravitation, Kepler’s planetary laws, escape velocity, and orbital energy transitions.',
    examFocus: [
      'In ideal projectile motion, $a_x = 0$ (constant $u_x = u\\cos\\theta$) and $a_y = -g$ act independently over the SAME time variable $t$.',
      'Centripetal force $F_c = \\frac{mv^2}{r}$ is NOT a separate force—it is the net radial resultant of tension, gravity, friction, or horizontal normal force component.',
      'For orbital energy, gravitational potential energy $U = -\\frac{GMm}{r}$ is negative (zero at $\\infty$), kinetic energy $K = +\\frac{GMm}{2r}$, so total mechanical energy $E = U + K = -\\frac{GMm}{2r}$.',
      'Distinguish Low Earth Orbit (LEO: $200$–$2000\\text{ km}$, fast period $\\sim 90\\text{ min}$, low latency/imaging) from Geostationary Orbit (GEO: $T = 24\\text{ h}$, equatorial, $\\approx 35{,}786\\text{ km}$ altitude, fixed above one point).',
    ],
    sections: [
      {
        id: 'ph-am-proj',
        title: 'Projectile motion',
        syllabusTag: 'MOD 5 · Independence of horizontal & vertical motion',
        summary:
          'Under uniform gravity and negligible air resistance, a projectile traces a parabola formed by uniform horizontal velocity and uniformly accelerated vertical motion.',
        points: [
          {
            heading: 'Horizontal and vertical decomposition',
            explanation:
              'Resolving launch speed $u$ at angle $\\theta$ gives $u_x = u\\cos\\theta$ and $u_y = u\\sin\\theta$.',
            bullets: [
              'At maximum height ($H_{\\max}$), instantaneous vertical velocity $v_y = 0$, while horizontal velocity remains $v_x = u_x$ and vertical acceleration remains $-9.8\\text{ m s}^{-2}$.',
              'For level ground launch ($\\Delta y = 0$), trajectory is symmetric: $t_{\\text{flight}} = 2 t_{\\text{peak}}$ and maximum range occurs at $\\theta = 45^\\circ$ (or $< 45^\\circ$ when launching from a cliff height $h_0 > 0$).',
              'Galileo’s insight: horizontal and vertical motions are completely independent except for shared time $t$.',
            ],
          },
        ],
        formulas: [
          '$u_x = u\\cos\\theta, \\quad u_y = u\\sin\\theta, \\quad \\Delta x = u_x t$',
          '$v_y = u_y + a_y t, \\quad \\Delta y = u_y t + \\frac{1}{2}a_y t^2, \\quad v_y^2 = u_y^2 + 2a_y\\Delta y \\;(a_y = -9.8\\text{ m s}^{-2})$',
        ],
        widget: 'projectile-motion',
      },
      {
        id: 'ph-am-circ',
        title: 'Uniform circular motion & torque',
        syllabusTag: 'MOD 5 · Centripetal force, banked tracks & rotational torque',
        summary:
          'An object moving at constant speed in a circle continuously accelerates radially inward toward the centre of curvature.',
        points: [
          {
            heading: 'Centripetal force, banked tracks & zero work',
            explanation:
              'Because centripetal acceleration $\\vec{a}_c$ points radially inward perpendicular to instantaneous tangential velocity $\\vec{v}$, centripetal force does zero work ($W = F_c s\\cos 90^\\circ = 0$), keeping kinetic energy constant.',
            bullets: [
              'Flat circular road: static friction provides $F_c = \\mu mg = \\frac{mv^2}{r}$.',
              'Frictionless banked track at angle $\\theta$: $F_N\\cos\\theta = mg$ vertically and $F_N\\sin\\theta = \\frac{mv^2}{r}$ radially, giving optimal design speed $\\tan\\theta = \\frac{v^2}{rg}$.',
              'Torque measures the turning effect of a force about a pivot: $\\tau = r_{\\perp}F = rF\\sin\\theta$ (units $\\text{N m}$).',
            ],
          },
        ],
        formulas: [
          '$a_c = \\frac{v^2}{r}, \\qquad F_c = \\frac{mv^2}{r}, \\qquad v = \\frac{2\\pi r}{T}, \\qquad \\omega = \\frac{\\Delta\\theta}{t}, \\qquad \\tau = rF\\sin\\theta$',
        ],
      },
      {
        id: 'ph-am-grav',
        title: 'Gravitational fields, Kepler’s Laws & orbital energy',
        syllabusTag: 'MOD 5 · Universal gravitation, satellites & escape velocity',
        summary:
          'Gravity acts as the centripetal force binding moons, planets, and satellites into circular or elliptical orbits.',
        points: [
          {
            heading: 'Universal gravitation, Kepler’s Third Law & satellite orbits',
            explanation:
              'Equating gravitational force $\\frac{GMm}{r^2}$ with centripetal force $\\frac{mv^2}{r}$ yields orbital velocity $v = \\sqrt{\\frac{GM}{r}}$ (independent of satellite mass $m$).',
            bullets: [
              'Substituting $v = \\frac{2\\pi r}{T}$ derives Kepler’s Third Law: $\\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}$.',
              'Gravitational potential energy $U = -\\frac{GMm}{r}$ is negative because work must be done ON a satellite to separate it to zero potential at $r \\to \\infty$.',
              'Escape velocity: setting total energy $K + U = \\frac{1}{2}mv_{\\text{esc}}^2 - \\frac{GMm}{r} = 0$ gives $v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}$.',
              'Orbital decay (atmospheric drag in LEO): drag removes total mechanical energy ($E$ becomes MORE negative), causing orbital radius $r$ to shrink and orbital speed $v = \\sqrt{GM/r}$ to actually INCREASE as $U$ converts into $K$ and heat.',
            ],
          },
        ],
        formulas: [
          '$F = \\frac{GMm}{r^2}, \\qquad g = \\frac{GM}{r^2}, \\qquad \\frac{r^3}{T^2} = \\frac{GM}{4\\pi^2}, \\qquad v_{\\text{orb}} = \\sqrt{\\frac{GM}{r}}$',
          '$v_{\\text{esc}} = \\sqrt{\\frac{2GM}{r}}, \\qquad U = -\\frac{GMm}{r}, \\qquad E_{\\text{total}} = U + K = -\\frac{GMm}{2r}$',
        ],
        recall: [
          {
            question: 'When a satellite moves from a lower orbit to a higher stable circular orbit, how do $U$, $K$, and total energy $E$ change?',
            answer:
              'As $r$ increases, $U = -GMm/r$ becomes less negative ($U$ increases), orbital speed $v = \\sqrt{GM/r}$ decreases ($K$ decreases), and total energy $E = -GMm/(2r)$ increases (work must be supplied by thrusters).',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ph-em',
    code: 'MOD 6',
    title: 'Electromagnetism',
    year: 'Year 12',
    hours: 'Part of 60 hrs (Mods 5–6)',
    overview:
      'Compares charged-particle trajectories in uniform electric vs magnetic fields, explains the motor effect and parallel-wire forces, applies Faraday’s and Lenz’s Laws to induction and transformers, and analyses DC motors, AC/DC generators, magnetic braking, and AC induction motors.',
    examFocus: [
      'A charge in a uniform electric field undergoes constant acceleration $\\vec{a} = q\\vec{E}/m$ (parabolic trajectory); in a perpendicular uniform magnetic field, $\\vec{F} = q\\vec{v}\\times\\vec{B}$ stays perpendicular to $\\vec{v}$, causing uniform circular motion ($r = \\frac{mv}{qB}$) with NO change in speed or kinetic energy.',
      'Explain Lenz’s Law via conservation of energy: the induced current’s magnetic field ALWAYS opposes the change in flux that created it—otherwise kinetic energy could be created out of nothing.',
      'Parallel current-carrying wires attract when currents flow in the SAME direction and repel when currents flow in OPPOSITE directions.',
      'In a DC motor, split-ring commutator reverses coil current every half-turn to keep torque unidirectional; back emf reduces net armature current as rotational speed rises ($I = (V_{\\text{supply}} - \\varepsilon_{\\text{back}})/R$).',
    ],
    sections: [
      {
        id: 'ph-em-fields',
        title: 'Charged particles in electric & magnetic fields',
        syllabusTag: 'MOD 6 · Parallel plates, parabolic deflection & Lorentz circular motion',
        summary:
          'Electric fields accelerate charges linearly along field lines and do work, whereas magnetic fields deflect only moving charges perpendicular to both velocity and $\\vec{B}$.',
        points: [
          {
            heading: 'Electric deflection vs magnetic circular motion',
            explanation:
              'Contrast these two field interactions explicitly in extended-response questions.',
            bullets: [
              'Uniform electric field ($E = V/d$): $\\vec{F} = q\\vec{E}$ is constant regardless of velocity; work $W = qV = qEd = \\Delta K$ changes speed; perpendicular entry produces a parabola analogous to a projectile in gravity.',
              'Uniform magnetic field ($F = qvB\\sin\\theta$): force is zero if $v = 0$ or parallel to $\\vec{B}$ ($\\theta = 0^\\circ, 180^\\circ$). At $\\theta = 90^\\circ$, magnetic force provides centripetal force $qvB = \\frac{mv^2}{r}$, giving circular path radius $r = \\frac{mv}{qB}$ and zero work done ($\\Delta K = 0$).',
            ],
          },
        ],
        formulas: [
          '$E = \\frac{V}{d}, \\quad W = qV = qEd = \\frac{1}{2}mv^2, \\quad F_B = qvB\\sin\\theta, \\quad r = \\frac{mv}{qB}$',
        ],
        table: {
          caption: 'Charged particle in uniform $\\vec{E}$ vs uniform $\\vec{B}$ field',
          headers: ['Property', 'Uniform Electric Field ($\\vec{E}$)', 'Uniform Magnetic Field ($\\vec{B}$)'],
          rows: [
            ['Force on stationary charge', 'Non-zero ($F = qE$)', 'Zero ($F = qvB\\sin\\theta = 0$)'],
            ['Force direction', 'Parallel (or antiparallel) to $\\vec{E}$', 'Perpendicular to BOTH $\\vec{v}$ and $\\vec{B}$'],
            ['Work done / Kinetic energy', 'Does work ($W = qV$), changes speed', 'Zero work, speed and $K$ stay constant'],
            ['Perpendicular entry path', 'Parabolic trajectory', 'Circular arc ($r = mv / qB$)'],
          ],
        },
      },
      {
        id: 'ph-em-motor-wire',
        title: 'The motor effect & two parallel wires',
        syllabusTag: 'MOD 6 · Force on current-carrying conductors & SI ampere',
        summary:
          'A current-carrying conductor in an external magnetic field experiences a macroscopic Lorentz force on its drifting charge carriers.',
        points: [
          {
            heading: 'Conductor force & parallel-wire interaction',
            explanation:
              'By the right-hand palm rule, fingers point along $\\vec{B}$, thumb along conventional current $I$, and palm pushes in the direction of force $\\vec{F}$.',
            bullets: [
              'Conductor force: $F = lIB\\sin\\theta$ is maximum when conductor is perpendicular to $\\vec{B}$ ($\\theta = 90^\\circ$) and zero when parallel ($\\theta = 0^\\circ$).',
              'Two parallel wires: Wire 1 creates $B_1 = \\frac{\\mu_0 I_1}{2\\pi r}$ at Wire 2, exerting equal-and-opposite Newton’s Third Law forces per unit length $\\frac{F}{l} = \\frac{\\mu_0}{2\\pi}\\frac{I_1 I_2}{r}$ (same direction = attract; opposite = repel).',
            ],
          },
        ],
        formulas: [
          '$F = lIB\\sin\\theta, \\qquad \\frac{F}{l} = \\frac{\\mu_0}{2\\pi}\\frac{I_1 I_2}{r}$',
        ],
      },
      {
        id: 'ph-em-induction',
        title: 'Electromagnetic induction, transformers & electric machines',
        syllabusTag: 'MOD 6 · Faraday/Lenz Laws, transformers, DC/AC motors & generators',
        summary:
          'Changing magnetic flux induces an electromotive force (emf) whose opposing polarity underpins electrical power generation, high-voltage transmission, and electromagnetic braking.',
        points: [
          {
            heading: 'Faraday’s & Lenz’s Laws + high-voltage transformers',
            explanation:
              'Magnetic flux $\\Phi = BA\\cos\\theta$ (in Webers, $\\text{Wb}$) counts field lines threading area $A$ (where $\\theta$ is the angle between $\\vec{B}$ and the area NORMAL).',
            bullets: [
              'Faraday’s Law: induced emf $\\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}$ depends on rate of flux change (changing $B$, area $A$, or angle $\\theta$).',
              'Lenz’s Law (the minus sign): induced current creates a magnetic field opposing the flux change (e.g., eddy currents in a solid plate moving through $\\vec{B}$ create magnetic braking drag; slotting the plate interrupts eddy-current loops).',
              'Transformers operate ONLY on AC (continually changing flux): step-up ($N_s > N_p$) raises voltage and lowers current ($I = P/V$) for long-distance transmission so resistive power loss $P_{\\text{loss}} = I^2 R_{\\text{line}}$ drops dramatically.',
              'Real transformer losses: eddy currents in the iron core (minimised by laminating the core with thin insulated sheets), resistive $I^2R$ copper heating, and incomplete flux linkage.',
            ],
          },
          {
            heading: 'DC motors, generators & AC induction motors',
            explanation:
              'Motors convert electrical energy to mechanical torque; generators convert mechanical rotation into electrical emf.',
            bullets: [
              'DC motor torque: $\\tau = nIAB\\sin\\theta$ (where $\\theta$ is angle between $\\vec{B}$ and the coil NORMAL; max torque occurs when the coil plane is parallel to $\\vec{B}$). Split-ring commutator flips current every $180^\\circ$.',
              'Back emf: as the motor spins, its coil cuts flux and induces an opposing emf; if stalled ($\\varepsilon_{\\text{back}} = 0$), current spikes and can burn out windings.',
              'DC generator uses a split-ring commutator (pulsating DC output); AC alternator uses slip rings (sinusoidal AC output).',
              'AC induction motor: three-phase stator coils create a rotating magnetic field that induces eddy currents in the squirrel-cage rotor, which by Lenz’s Law chases the rotating field without brushes.',
            ],
          },
        ],
        formulas: [
          '$\\Phi = BA\\cos\\theta, \\qquad \\varepsilon = -N\\frac{\\Delta\\Phi}{\\Delta t}, \\qquad \\tau = nIAB\\sin\\theta$',
          '$\\frac{V_p}{V_s} = \\frac{N_p}{N_s}, \\qquad V_p I_p = V_s I_s \\;(\\text{ideal}), \\qquad P_{\\text{loss}} = I^2 R$',
        ],
        flow: {
          caption: 'AC Power Transmission Efficiency Chain',
          steps: [
            { title: 'AC Generator', detail: 'Slip rings output high-current AC' },
            { title: 'Step-Up Transformer', detail: 'Raises $V$, lowers $I$ ($N_s > N_p$)' },
            { title: 'Transmission Lines', detail: 'Minimises $P_{\\text{loss}} = I^2 R$' },
            { title: 'Step-Down Substation', detail: 'Reduces $V$ safely to $230\\text{ V}$ AC' },
          ],
        },
        recall: [
          {
            question: 'Why are transformer iron cores laminated rather than solid blocks?',
            answer:
              'Changing AC flux induces swirling eddy currents inside the conductive core, wasting energy as $I^2R$ heat. Slicing the core into thin insulated laminations increases electrical resistance perpendicular to the eddy loops, dramatically reducing energy loss.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ph-light',
    code: 'MOD 7',
    title: 'The Nature of Light',
    year: 'Year 12',
    hours: 'Part of 60 hrs (Mods 7–8)',
    overview:
      'Traces Maxwell’s unification of electromagnetism and light, spectroscopy of stars, experimental evidence for the wave model (diffraction, interference, polarisation) vs quantum model (black body radiation, photoelectric effect), and Einstein’s special theory of relativity.',
    examFocus: [
      'Distinguish Newton’s corpuscular model (predicted light speeds up in denser media — later disproven by Foucault) from Huygens’ wave model (explained diffraction and Young’s double-slit interference).',
      'Polarisation (Malus’ Law $I = I_{\\max}\\cos^2\\theta$) proves light is a TRANSVERSE wave; longitudinal waves cannot be plane-polarised.',
      'Photoelectric effect proves light carries energy in discrete quanta ($E = hf$): below threshold frequency $f_0 = \\phi/h$, NO electrons are emitted regardless of intensity; higher intensity at $f > f_0$ increases photocurrent but NOT $K_{\\max}$.',
      'In special relativity, proper time $t_0$ and proper length $l_0$ are ALWAYS measured in the frame at rest relative to the clock/object being measured.',
    ],
    sections: [
      {
        id: 'ph-lt-em',
        title: 'Maxwell’s electromagnetic waves & stellar spectroscopy',
        syllabusTag: 'MOD 7 · Unification of E&M, speed of light & astronomical spectra',
        summary:
          'Maxwell predicted self-propagating electromagnetic waves travelling at $c = 1/\\sqrt{\\mu_0\\varepsilon_0} \\approx 3.00\\times 10^8\\text{ m s}^{-1}$, and spectroscopy decodes stellar light.',
        points: [
          {
            heading: 'Maxwell’s synthesis & measuring $c$',
            explanation:
              'A changing electric field induces a magnetic field and a changing magnetic field induces an electric field, sustaining transverse EM waves across vacuum.',
            bullets: [
              'Historical measurements: Rømer (Io’s eclipses, first finite value), Fizeau (toothed rotating wheel), Foucault (rotating mirror — showed light slows in water), Michelson–Morley (null aether drift), and modern laser interferometry.',
              'Current SI definition: $c = 299{,}792{,}458\\text{ m s}^{-1}$ is exact, defining the metre via the caesium-133 atomic second.',
            ],
          },
          {
            heading: 'Spectra types & information extracted from stellar spectra',
            explanation:
              'Comparing spectra from incandescent filaments (continuous black-body rainbow), discharge tubes (discrete bright emission lines from excited low-pressure atoms), and reflected sunlight (solar absorption spectrum altered by surface reflectance) underpins astronomical spectroscopy.',
            bullets: [
              'Surface temperature: peak wavelength $\\lambda_{\\max}$ via Wien’s Law ($\lambda_{\\max} = b/T$).',
              'Chemical composition: unique wavelengths absorbed by electrons in the star’s cooler outer atmosphere match laboratory element spectra.',
              'Translational & rotational velocity: Doppler redshift/blueshift shifts line centres (radial velocity) and broadens lines (spin).',
              'Density/pressure: higher photospheric pressure causes greater collisional (pressure) broadening of spectral lines.',
            ],
          },
        ],
        formulas: [
          '$c = f\\lambda = 3.00 \\times 10^8\\text{ m s}^{-1}, \\qquad \\lambda_{\\max} = \\frac{b}{T} \\;(b = 2.898 \\times 10^{-3}\\text{ m K})$',
        ],
      },
      {
        id: 'ph-lt-wave-quantum',
        title: 'Wave model vs quantum model of light',
        syllabusTag: 'MOD 7 · Young’s double slit, Malus’ Law, Planck & photoelectric effect',
        summary:
          'Interference and polarisation confirmed light’s transverse wave nature, yet black-body spectra and the photoelectric effect forced physics to quantise electromagnetic energy into photons.',
        points: [
          {
            heading: 'Wave evidence: diffraction, interference & polarisation',
            explanation:
              'Waves passing through narrow slits or gratings spread (diffract) and overlap to form constructive ($\\Delta\\text{path} = m\\lambda$) and destructive ($\\Delta\\text{path} = (m + \\frac{1}{2})\\lambda$) fringes.',
            bullets: [
              'Double slit & grating maxima: $d\\sin\\theta = m\\lambda$ (for small angles on a distant screen, fringe spacing $\\Delta y \\approx \\frac{\\lambda L}{d}$).',
              'Malus’ Law: unpolarised light passing an ideal first polariser halves in intensity ($I_1 = \\frac{1}{2}I_0$); passing a second analyser rotated by $\\theta$ gives $I = I_{\\max}\\cos^2\\theta$.',
            ],
          },
          {
            heading: 'Quantum evidence: ultraviolet catastrophe & Einstein’s photons',
            explanation:
              'Classical wave theory predicted infinite radiated intensity at short UV wavelengths (the Ultraviolet Catastrophe) and predicted that bright red light should eventually eject photoelectrons.',
            bullets: [
              'Planck (1900): proposed cavity oscillators emit/absorb energy only in discrete packets $E = hf$, resolving the black-body curve.',
              'Einstein (1905) & Lenard’s photoelectric experiment: each photon transfers its full energy $hf$ in a one-to-one instantaneous collision with a single surface electron. Surplus energy above work function $\\phi$ becomes maximum kinetic energy $K_{\\max} = hf - \\phi = q V_{\\text{stop}}$.',
              'On a $K_{\\max}$ vs $f$ graph: gradient $= h$ (identical for all metals), $y$-intercept $= -\\phi$, and $x$-intercept $= f_0 = \\phi/h$.',
            ],
          },
        ],
        formulas: [
          '$d\\sin\\theta = m\\lambda, \\qquad I = I_{\\max}\\cos^2\\theta, \\qquad K_{\\max} = hf - \\phi = qV_{\\text{stop}}$',
        ],
        timeline: {
          caption: 'Evolution of models of light',
          events: [
            { date: '1672–1704', title: 'Newton vs Huygens', detail: 'Newton proposed elastic particles (corpuscles); Huygens proposed longitudinal wavelets explaining reflection & refraction.' },
            { date: '1801', title: 'Thomas Young Double-Slit', detail: 'Observed bright/dark interference fringes, providing decisive evidence for wave superposition.' },
            { date: '1865 / 1887', title: 'Maxwell & Hertz', detail: 'Maxwell predicted EM waves at speed $c$; Hertz experimentally generated radio waves and noticed UV sparks (photoelectric effect).' },
            { date: '1900–1905', title: 'Planck & Einstein', detail: 'Energy quantisation ($E = hf$) explained black-body radiation and the instantaneous photoelectric effect.' },
          ],
        },
      },
      {
        id: 'ph-lt-relativity',
        title: 'Special Relativity & mass–energy equivalence',
        syllabusTag: 'MOD 7 · Einstein’s postulates, time dilation, length contraction & E = mc²',
        summary:
          'Holding the vacuum speed of light constant for all inertial observers forces time intervals, spatial lengths, and momentum to become frame-dependent.',
        points: [
          {
            heading: 'Postulates, relativistic kinematics & experimental tests',
            explanation:
              'Special relativity rests on two postulates: (1) the laws of physics are identical in every inertial frame; (2) the speed of light in vacuum $c$ is constant for all inertial observers regardless of source motion.',
            bullets: [
              'Time dilation: moving clocks run slow as viewed by a stationary observer ($t = \\gamma t_0 > t_0$, where $t_0$ is proper time measured at rest relative to the events).',
              'Length contraction: moving objects contract ONLY along the axis of relative motion ($l = l_0 / \\gamma < l_0$, where $l_0$ is proper length in the object’s rest frame).',
              'Cosmic-ray muons ($t_0 \\approx 2.2\\,\\mu\\text{s}$): reach Earth’s surface because Earth observers see muon decay time dilated ($\\gamma t_0$), while the muon frame sees atmospheric thickness length-contracted ($l_0/\\gamma$).',
              'Other validations: Hafele–Keating flown caesium atomic clocks, particle accelerators (requiring $\\gamma m_0 v$ magnetic bending and confirming $v < c$ limit as $p_v \\to \\infty$), and $E = mc^2$ in solar fusion and $e^- / e^+$ annihilation.',
            ],
          },
        ],
        formulas: [
          '$t = \\frac{t_0}{\\sqrt{1 - \\frac{v^2}{c^2}}}, \\qquad l = l_0\\sqrt{1 - \\frac{v^2}{c^2}}, \\qquad p_v = \\frac{m_0 v}{\\sqrt{1 - \\frac{v^2}{c^2}}}, \\qquad E = mc^2$',
        ],
        widget: 'special-relativity',
        recall: [
          {
            question: 'How does increasing light intensity (at fixed $f > f_0$) vs increasing light frequency affect photoelectric emission?',
            answer:
              'Higher intensity supplies more photons per second, increasing photocurrent without changing $K_{\\max}$. Higher frequency increases each photon’s energy ($hf$), increasing $K_{\\max} = hf - \\phi$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ph-atom',
    code: 'MOD 8',
    title: 'From the Universe to the Atom',
    year: 'Year 12',
    hours: 'Part of 60 hrs (Mods 7–8)',
    overview:
      'Connects Big Bang nucleosynthesis, Hubble expansion, stellar evolution on the H–R diagram, landmark subatomic discovery experiments, Bohr–de Broglie–Schrödinger quantum models, nuclear decay/fission/fusion mass defect, and the Standard Model of quarks, leptons, and force bosons.',
    examFocus: [
      'Hertzsprung–Russell (H–R) diagram: temperature DECREASES to the right ($O\\,B\\,A\\,F\\,G\\,K\\,M$), while luminosity increases upward; Main Sequence stars fuse H $\\to$ He via proton–proton chain or CNO cycle.',
      'Compare Rutherford ($+$ nucleus, unstable orbiting electrons), Bohr (quantised stationary states $L = nh/2\\pi$, explained H spectra but failed multi-electron atoms), de Broglie (standing matter waves $\\lambda = h/mv$ justify Bohr’s orbits), and Schrödinger (3D probability orbitals).',
      'Mass defect $\\Delta m = (\\text{total reactant mass} - \\text{total product mass})$ converts directly into binding/released energy via $E = \\Delta m c^2$ ($1\\text{ u} \\approx 931.5\\text{ MeV}$).',
      'Standard Model: 6 quarks (protons = $uud$, neutrons = $udd$), 6 leptons (electron, muon, tau + 3 neutrinos), and gauge bosons (gluon = strong, photon = EM, $W^\\pm/Z^0$ = weak).',
    ],
    sections: [
      {
        id: 'ph-at-origins',
        title: 'Origins of the elements & stellar nucleosynthesis',
        syllabusTag: 'MOD 8 · Big Bang, Hubble expansion, H–R diagram & stellar fusion',
        summary:
          'Cosmological redshift and cosmic microwave background radiation point to an expanding Universe that cooled from radiation into light elements before stars forged heavier nuclei.',
        points: [
          {
            heading: 'Big Bang, Hubble’s Law & stellar life cycles',
            explanation:
              'As the early Universe expanded and cooled, $E = mc^2$ pair-production froze into protons, neutrons, and primordial H ($\sim 75\\%$) and He ($\sim 25\\%$).',
            bullets: [
              'Hubble’s discovery: distant galaxies exhibit cosmological redshift proportional to distance ($v = H_0 d$), proving space itself is expanding.',
              'H–R diagram regions: Main Sequence (diagonal band, H fusion), Red Giants / Supergiants (cool, huge radius, high luminosity, triple-alpha He $\\to$ C fusion), and White Dwarfs (hot, tiny radius, low luminosity, no fusion).',
              'Core fusion pathways: low/medium-mass stars ($\\le 1.3 M_\\odot$, like the Sun) use the proton–proton chain; hotter massive stars use the CNO cycle (carbon–nitrogen–oxygen catalyst). Post-main-sequence fusion reaches $^{56}\\text{Fe}$ (peak binding energy per nucleon); heavier elements form in supernovae and neutron-star mergers.',
            ],
          },
        ],
        flow: {
          caption: 'Stellar Mass Determines Evolutionary Fate',
          steps: [
            { title: 'Protostar & Main Sequence', detail: 'Core fuses $4\\,^1\\text{H} \\to {^4\\text{He}}$' },
            { title: 'Red Giant / Supergiant', detail: 'Shell H fusion + core He $\\to$ C/O' },
            { title: 'Low-Mass End (< 8 M☉)', detail: 'Planetary nebula $\\to$ White Dwarf' },
            { title: 'High-Mass End (> 8 M☉)', detail: 'Fe core collapse $\\to$ Supernova $\\to$ Neutron Star / Black Hole' },
          ],
        },
      },
      {
        id: 'ph-at-subatomic',
        title: 'Structure of the atom & quantum mechanical models',
        syllabusTag: 'MOD 8 · Electron/nucleus experiments, Bohr, Rydberg & de Broglie',
        summary:
          'Cathode-ray, oil-drop, and alpha-scattering experiments revealed a tiny positive nucleus surrounded by quantised electron matter waves.',
        points: [
          {
            heading: 'Quantum energy levels, Balmer series & matter waves',
            explanation:
              'Classical electrodynamics predicted accelerating orbiting electrons would radiate continuously and spiral into the nucleus in $< 10^{-11}\\text{ s}$.',
            bullets: [
              'Bohr’s postulates (1913): electrons occupy discrete stationary orbits without radiating; photons are emitted or absorbed only during jumps ($\\Delta E = E_i - E_f = hf = hc/\\lambda$).',
              'Balmer series: visible hydrogen emission lines produced by transitions dropping down to $n_f = 2$ (calculated via Rydberg’s equation).',
              'de Broglie (1924): all moving particles have wave properties $\\lambda = h/mv$; stable Bohr orbits correspond to standing electron waves satisfying $n\\lambda = 2\\pi r$ (no destructive self-interference). Validated by Davisson–Germer electron diffraction off nickel crystal.',
              'Schrödinger (1926): replaced fixed circular orbits with 3D wavefunctions ($\\psi$) whose squared amplitude gives electron probability clouds (orbitals), explaining subshells and spectral intensities.',
            ],
          },
        ],
        formulas: [
          '$E = hf = \\frac{hc}{\\lambda}, \\qquad \\frac{1}{\\lambda} = R\\left(\\frac{1}{n_f^2} - \\frac{1}{n_i^2}\\right) \\;(R = 1.097 \\times 10^7\\text{ m}^{-1}), \\qquad \\lambda = \\frac{h}{mv}$',
        ],
        authorities: {
          caption: 'Landmark Atomic Discovery Experiments',
          items: [
            {
              name: 'Thomson’s $q/m$ Cathode Ray Experiment (1897)',
              kind: 'Experiment',
              summary: 'Balanced electric ($qE$) and magnetic ($qvB$) deflections ($v = E/B$) to prove cathode rays are negatively charged particles (electrons) with $q/m \\approx 1.76 \\times 10^{11}\\text{ C kg}^{-1}$—over $1800\\times$ lighter than hydrogen.',
            },
            {
              name: 'Millikan’s Oil Drop Experiment (1909)',
              kind: 'Experiment',
              summary: 'Suspended charged oil droplets between plates ($qE = mg$) and showed every droplet’s charge is an integer multiple of $e = 1.602 \\times 10^{-19}\\text{ C}$, quantifying electron mass.',
            },
            {
              name: 'Geiger–Marsden Gold Foil Experiment (1909–1911)',
              kind: 'Experiment',
              summary: 'Alpha particles mostly passed straight through gold foil, but $\\sim 1$ in $8000$ deflected $> 90^\\circ$—leading Rutherford to replace Thomson’s plum pudding with a dense, tiny positive nucleus.',
            },
            {
              name: 'Chadwick’s Discovery of the Neutron (1932)',
              kind: 'Experiment',
              summary: 'Bombarded beryllium with alpha particles, knocking protons out of paraffin wax; applied momentum and energy conservation to prove the mystery penetrating radiation was an uncharged particle of proton mass.',
            },
          ],
        },
      },
      {
        id: 'ph-at-nucleus-standard',
        title: 'Nuclear physics & the Standard Model',
        syllabusTag: 'MOD 8 · Decay, half-life, fission/fusion, quarks, leptons & bosons',
        summary:
          'Nuclear reactions release millions of times more energy per kilogram than chemical reactions via mass–energy conversion, while high-energy accelerators probe fundamental quarks and leptons.',
        points: [
          {
            heading: 'Radioactive decay, fission, fusion & binding energy',
            explanation:
              'Unstable nuclei spontaneously emit $\\alpha$ ($^4_2\\text{He}$), $\\beta^-$ ($^0_{-1}e + \\bar{\\nu}_e$), $\\beta^+$ ($^0_{+1}e + \\nu_e$), or $\\gamma$ photons until reaching nuclear stability.',
            bullets: [
              'Exponential decay: $N_t = N_0 e^{-\\lambda t}$ where decay constant $\\lambda = \\ln 2 / t_{1/2}$.',
              'Fission (splitting heavy nuclei like $^{235}\\text{U}$): controlled in reactors using control rods (absorb excess neutrons) and a moderator (slows fast neutrons to thermal energies); uncontrolled in weapons.',
              'Fusion (joining light nuclei like $^2\\text{H} + {}^3\\text{H} \\to {}^4\\text{He} + n$): requires ultra-high temperatures ($> 10^7\\text{ K}$) to overcome electrostatic Coulomb repulsion before the strong nuclear force engages.',
              'Mass defect & binding energy: products have slightly less total mass than reactants (higher binding energy per nucleon); $\\Delta E = \\Delta m c^2$.',
            ],
          },
          {
            heading: 'Deep inside the atom: the Standard Model',
            explanation:
              'Deep inelastic scattering in particle accelerators (like CERN’s LHC) showed protons and neutrons are composite hadrons made of point-like quarks.',
            bullets: [
              'Matter fermions (12 total): 6 quarks (up/down, charm/strange, top/bottom) carrying fractional charges ($+\\frac{2}{3}e$ or $-\\frac{1}{3}e$) and 6 leptons (electron, muon, tau + respective neutrinos).',
              'Hadrons: baryons contain 3 quarks (proton $= uud \\Rightarrow +1$; neutron $= udd \\Rightarrow 0$); mesons contain 1 quark + 1 antiquark.',
              'Force-carrier bosons: gluon (strong force binding quarks/nucleons), photon (electromagnetic), $W^\\pm, Z^0$ (weak force driving $\\beta$ decay), plus the Higgs boson giving mass to elementary particles. (Gravity is not yet unified into the Standard Model).',
            ],
          },
        ],
        formulas: [
          '$N_t = N_0 e^{-\\lambda t}, \\qquad \\lambda = \\frac{\\ln 2}{t_{1/2}}, \\qquad \\Delta E = \\Delta m c^2$',
        ],
        table: {
          caption: 'Comparison of alpha, beta-minus, and gamma radiation',
          headers: ['Radiation', 'Nature & Charge', 'Ionising Power', 'Penetrating Ability / Shielding'],
          rows: [
            ['Alpha ($\\alpha$)', 'Helium-4 nucleus ($^4_2\\text{He}$, $+2e$)', 'Very high', 'Low — stopped by a sheet of paper or skin'],
            ['Beta ($\\beta^-$)', 'Fast electron ($^0_{-1}e$, $-1e$) + $\\bar{\\nu}_e$', 'Moderate', 'Medium — stopped by a few mm of aluminium'],
            ['Gamma ($\\gamma$)', 'High-energy EM photon ($0$ charge)', 'Low', 'Very high — reduced by thick lead or concrete'],
          ],
        },
        recall: [
          {
            question: 'Both nuclear fission of $^{235}\\text{U}$ and fusion of $^2\\text{H}$ release energy—how is that possible?',
            answer:
              'Binding energy per nucleon peaks near $^{56}\\text{Fe}$. Splitting very heavy nuclei (fission) and combining very light nuclei (fusion) both move products UP the curve toward iron, increasing total binding energy and reducing total mass ($\\Delta E = \\Delta m c^2$).',
          },
          {
            question: 'What is the quark transformation during $\\beta^-$ decay ($n \\to p + e^- + \\bar{\\nu}_e$)?',
            answer:
              'Inside the neutron ($udd$), one down quark ($-\\frac{1}{3}e$) transforms via the weak force ($W^-$ boson) into an up quark ($+\\frac{2}{3}e$), producing a proton ($uud$), an electron, and an electron antineutrino.',
          },
        ],
      },
    ],
  },
];

export const PHYSICS_NOTES: SubjectNotes = {
  subjectId: 'physics',
  subjectName: 'Physics',
  code: 'PHYS-11/12',
  overview:
    'Complete NESA Stage 6 Physics (2017) study notes across Year 11 (Kinematics, Dynamics, Waves & Thermodynamics, Electricity & Magnetism) and Year 12 (Advanced Mechanics, Electromagnetism, The Nature of Light, From the Universe to the Atom), complete with interactive simulators, key formulas, landmark experiments, and active recall checks.',
  modules: PHYSICS_NOTE_MODULES,
};
