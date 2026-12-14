import { ModuleNotes, SubjectNotes } from '../notesTypes';

export const MATH_ADVANCED_NOTE_MODULES: ModuleNotes[] = [
  {
    moduleId: 'ma-working-with-functions',
    code: 'MAV-11-01 / 02',
    title: 'Working with functions',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Builds core algebraic fluency (indices, surd rationalisation, discriminant, quadratics) alongside function notation, domain/range, linear, quadratic, cubic, reciprocal, direct/inverse variation, circle/semicircle, piecewise, and absolute value functions.',
    examFocus: [
      'When rationalising denominators of the form $\\frac{a}{\\sqrt{b} \\pm \\sqrt{c}}$, multiply top and bottom by the conjugate $\\sqrt{b} \\mp \\sqrt{c}$ using difference of two squares.',
      'Vertical line test verifies whether a graph is a function (every $x$ maps to at most one $y$); $y = \\pm\\sqrt{r^2 - x^2}$ splits a circle into two semicircle functions.',
      'For quadratic inequalities (e.g. $x^2 - 5x + 4 < 0$), ALWAYS sketch the parabola or sign diagram—never divide by a variable expression that could be negative.',
      'Remember $\\sqrt{x^2} = |x|$, NOT $x$, when solving equations or simplifying surds containing pronumerals.',
    ],
    sections: [
      {
        id: 'ma-fn-algebra',
        title: 'Algebraic techniques, surds & quadratics',
        syllabusTag: 'MAV-11-01 · Indices, conjugates & discriminant',
        summary:
          'Exact algebraic manipulation underpins calculus, trigonometry, and coordinate geometry across Stage 6.',
        points: [
          {
            heading: 'Index laws, conjugates & quadratic discriminant',
            explanation:
              'Fractional and negative indices unify roots and reciprocals under $a^{-n} = \\frac{1}{a^n}$ and $a^{m/n} = (\\sqrt[n]{a})^m$.',
            bullets: [
              'Surd rationalisation: multiply $\\frac{1}{\\sqrt{b} + \\sqrt{c}}$ by $\\frac{\\sqrt{b} - \\sqrt{c}}{\\sqrt{b} - \\sqrt{c}}$ to obtain $\\frac{\\sqrt{b} - \\sqrt{c}}{b - c}$.',
              'Solving $ax^2 + bx + c = 0$: factorise first, complete the square to find vertex form $a(x - h)^2 + k$, or use the quadratic formula.',
              'Discriminant $\\Delta = b^2 - 4ac$: $\\Delta > 0$ gives 2 distinct real roots (rational if $\\Delta$ is a perfect square); $\\Delta = 0$ gives 1 repeated root (tangent to $x$-axis); $\\Delta < 0$ gives no real roots (positive definite if $a > 0$, negative definite if $a < 0$).',
            ],
            example:
              'Find $k$ so $x^2 + kx + 9 = 0$ has equal roots: set $\\Delta = k^2 - 36 = 0 \\implies k = \\pm 6$.',
          },
        ],
        formulas: [
          '$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}, \\qquad \\Delta = b^2 - 4ac$',
          '$(\\sqrt{a} + \\sqrt{b})(\\sqrt{a} - \\sqrt{b}) = a - b$',
        ],
      },
      {
        id: 'ma-fn-families',
        title: 'Function properties, families, variation & circles',
        syllabusTag: 'MAV-11-02 · Domain/range, symmetry, composites, circles & |x|',
        summary:
          'Every function maps inputs from its domain to unique outputs in its range, with distinct graphical features and parity symmetries.',
        points: [
          {
            heading: 'Core function families & variation models',
            explanation:
              'Recognise the algebraic signature, intercepts, and asymptotes of each standard curve.',
            bullets: [
              'Relations & functions: a relation is any association between elements of two sets; a function restricts this so every input $x$ maps to at most one output $y$ (vertical line test).',
              'Linear: $y = mx + c$, point–gradient $y - y_1 = m(x - x_1)$; parallel lines satisfy $m_1 = m_2$, perpendicular lines satisfy $m_1 m_2 = -1$.',
              'Parabola: axis of symmetry $x = -\\frac{b}{2a}$; cubics $f(x) = k(x-a)(x-b)(x-c)$ cross the $x$-axis at $a, b, c$.',
              'Hyperbola ($f(x) = k/x$): vertical asymptote $x = 0$, horizontal asymptote $y = 0$ since $f(x) \\to 0$ as $x \\to \\pm\\infty$.',
              'Direct variation ($y = kx^n$) vs inverse variation ($y = k/x^n$): substitute one known data pair $(x_0, y_0)$ to lock down constant $k$.',
              'Circles & semicircles: $x^2 + y^2 = r^2$ has centre $(0,0)$ and radius $r$; $y = \\sqrt{r^2 - x^2}$ is the upper semicircle ($y \\ge 0$) and $x = -\\sqrt{r^2 - y^2}$ is the left semicircle ($x \\le 0$).',
            ],
          },
          {
            heading: 'Parity, composites, piecewise & absolute value functions',
            explanation:
              'Symmetry tests and domain restrictions govern composite, piecewise, and parity problems.',
            bullets: [
              'Even & odd functions: $f(-x) = f(x)$ ($y$-axis symmetry) vs $f(-x) = -f(x)$ (origin rotational symmetry). Use parity to solve problems—e.g. finding unknown coefficients, deducing $f(-a)$ from $f(a)$, or knowing an odd continuous function passes through $(0,0)$.',
              'Composite $f(g(x))$ feeds the output of $g$ into $f$ (generally $f(g(x)) \\neq g(f(x))$).',
              'Piecewise functions switch rules across sub-domains; jump or hole discontinuities occur where left and right limits disagree.',
              'Absolute value $|ax + b|$ creates a V-shaped corner at $x = -b/a$; solve $|ax + b| = k$ ($k \\ge 0$) via two branches $ax + b = k$ and $ax + b = -k$.',
            ],
          },
        ],
        formulas: [
          '$y - y_1 = m(x - x_1), \\qquad x_{\\text{vertex}} = -\\frac{b}{2a}, \\qquad x^2 + y^2 = r^2$',
          '$|x| = \\begin{cases} x, & x \\ge 0 \\\\ -x, & x < 0 \\end{cases} \\qquad \\sqrt{x^2} = |x|$',
        ],
        table: {
          caption: 'Quick reference for standard Year 11 functions',
          headers: ['Function', 'Natural Domain', 'Natural Range', 'Key Feature'],
          rows: [
            ['$y = ax^2 + bx + c\\,(a>0)$', '$(-\\infty, \\infty)$', '$[y_{\\text{min}}, \\infty)$', 'Vertex at $x = -b/(2a)$'],
            ['$y = k/x$', '$x \\neq 0$', '$y \\neq 0$', 'Asymptotes $x = 0, y = 0$'],
            ['$y = \\sqrt{r^2 - x^2}$', '$[-r, r]$', '$[0, r]$', 'Upper semicircle of radius $r$'],
            ['$y = |ax + b|$', '$(-\\infty, \\infty)$', '$[0, \\infty)$', 'Sharp corner (non-differentiable) at $x = -b/a$'],
          ],
        },
        recall: [
          {
            question: 'When is a parabola $y = ax^2 + bx + c$ positive definite (strictly $> 0$ for all real $x$)?',
            answer:
              'When $a > 0$ (concave up) AND $\\Delta = b^2 - 4ac < 0$ (no $x$-intercepts, so the entire curve lies above the $x$-axis).',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-trig-angles',
    code: 'MAV-11-04',
    title: 'Trigonometry and measure of angles',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Covers exact ratios ($30^\\circ, 45^\\circ, 60^\\circ$), 2D bearings, unit-circle definitions for angles of any magnitude, non-right-angled triangle laws (sine rule including ambiguous case, cosine rule, area), radian measure, arc length, and sector/segment areas.',
    examFocus: [
      'Always check the ambiguous case of the Sine Rule when given two sides and a non-included acute angle (SSA): if $\\sin\\theta = k$ has an acute solution $\\theta_1$, test whether $\\theta_2 = 180^\\circ - \\theta_1$ fits inside $\\triangle ABC$ ($\\theta_2 + \\text{given angle} < 180^\\circ$).',
      'Arc length $l = r\\theta$ and sector area $A = \\frac{1}{2}r^2\\theta$ ONLY work when $\\theta$ is measured in RADIANS.',
      'Minor segment area = Sector area $-$ Triangle area $= \\frac{1}{2}r^2(\\theta - \\sin\\theta)$ (with $\\theta$ in radians).',
    ],
    sections: [
      {
        id: 'ma-trig-unit',
        title: 'Angles of any magnitude, ASTC & triangle rules',
        syllabusTag: 'MAV-11-04 · Unit circle, related angles, sine & cosine rules',
        summary:
          'Defining $\\cos\\theta = x/r$ and $\\sin\\theta = y/r$ on a circle of radius $r$ extends trigonometry smoothly beyond $90^\\circ$.',
        points: [
          {
            heading: 'Quadrant signs (ASTC) & parity',
            explanation:
              'Determine sign from the quadrant (All, Sin, Tan, Cos) and magnitude from the acute related angle to the $x$-axis.',
            bullets: [
              'Even/odd trig symmetry: $\\cos(-\\theta) = \\cos\\theta$ (even), while $\\sin(-\\theta) = -\\sin\\theta$ and $\\tan(-\\theta) = -\\tan\\theta$ (both odd).',
              'Use Sine Rule when you know an opposite side–angle pair; use Cosine Rule for SAS (two sides + included angle) or SSS (all three sides).',
            ],
          },
        ],
        formulas: [
          '$\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}, \\qquad c^2 = a^2 + b^2 - 2ab\\cos C, \\qquad A = \\frac{1}{2}ab\\sin C$',
        ],
        widget: 'trig-unit-circle',
      },
      {
        id: 'ma-trig-rad',
        title: 'Radian measure, sectors, segments & basic graphs',
        syllabusTag: 'MAV-11-04 · Radian conversions, l = rθ & A = ½r²θ',
        summary:
          'One radian is the angle subtending an arc equal in length to the radius ($\\pi\\text{ rad} = 180^\\circ$), making calculus formulas clean.',
        points: [
          {
            heading: 'Conversions, circle geometry & standard graphs',
            explanation:
              'Multiply degrees by $\\frac{\\pi}{180}$ to get radians; multiply radians by $\\frac{180}{\\pi}$ to get degrees.',
            bullets: [
              '$y = \\sin x$ (odd, period $2\\pi$, range $[-1,1]$) and $y = \\cos x$ (even, period $2\\pi$, range $[-1,1]$).',
              '$y = \\tan x$ (odd, period $\\pi$, range $(-\\infty,\\infty)$, vertical asymptotes at $x = \\frac{\\pi}{2} + k\\pi$).',
            ],
          },
        ],
        formulas: [
          '$\\pi\\text{ rad} = 180^\\circ, \\qquad l = r\\theta, \\qquad A_{\\text{sector}} = \\frac{1}{2}r^2\\theta, \\qquad A_{\\text{segment}} = \\frac{1}{2}r^2(\\theta - \\sin\\theta)$',
        ],
        table: {
          caption: 'Exact trigonometric values (first quadrant)',
          headers: ['Angle $\\theta$', 'Radians', '$\\sin\\theta$', '$\\cos\\theta$', '$\\tan\\theta$'],
          rows: [
            ['$0^\\circ$', '$0$', '$0$', '$1$', '$0$'],
            ['$30^\\circ$', '$\\pi/6$', '$1/2$', '$\\sqrt{3}/2$', '$1/\\sqrt{3}$'],
            ['$45^\\circ$', '$\\pi/4$', '$1/\\sqrt{2}$', '$1/\\sqrt{2}$', '$1$'],
            ['$60^\\circ$', '$\\pi/3$', '$\\sqrt{3}/2$', '$1/2$', '$\\sqrt{3}$'],
            ['$90^\\circ$', '$\\pi/2$', '$1$', '$0$', 'Undefined'],
          ],
        },
        recall: [
          {
            question: 'A sector of radius $6\\text{ cm}$ has arc length $9\\text{ cm}$. Find its area without converting to degrees.',
            answer:
              'Angle $\\theta = l/r = 9/6 = 1.5\\text{ rad}$. Sector area $A = \\frac{1}{2}r^2\\theta = \\frac{1}{2}(36)(1.5) = 27\\text{ cm}^2$ (or simply $\\frac{1}{2}rl$).',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-trig-identities',
    code: 'MAV-11-05',
    title: 'Trigonometric identities and equations',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Introduces reciprocal ratios ($\\sec, \\operatorname{cosec}, \\cot$), complementary angle identities, Pythagorean identities, proving identities, and solving linear and quadratic trigonometric equations on restricted domains.',
    examFocus: [
      'When proving identities ($\\text{LHS} = \\text{RHS}$), start from the more complex side and work independently—NEVER move terms across the equals sign as if solving an equation.',
      'To obtain $\\sec^2 x = 1 + \\tan^2 x$, divide $\\cos^2 x + \\sin^2 x = 1$ by $\\cos^2 x$; divide by $\\sin^2 x$ for $1 + \\cot^2 x = \\operatorname{cosec}^2 x$.',
      'When solving $\\sin(kx) = c$ on $[0, 2\\pi]$, ALWAYS adjust the domain to $[0, 2k\\pi]$ BEFORE taking inverse sine so you never miss solutions.',
    ],
    sections: [
      {
        id: 'ma-tid-main',
        title: 'Reciprocal ratios, Pythagorean identities & trig equations',
        syllabusTag: 'MAV-11-05 · Identities & solving equations on restricted domains',
        summary:
          'Reciprocal ratios and Pythagorean identities let you convert mixed expressions into single-ratio equations or quadratic forms.',
        points: [
          {
            heading: 'Identity toolkit & quadratic trig equations',
            explanation:
              'Convert unfamiliar terms into $\\sin x$ and $\\cos x$ when stuck on a proof, or substitute a Pythagorean identity when squared and linear ratios are mixed.',
            bullets: [
              'Reciprocals: $\\sec\\theta = 1/\\cos\\theta$, $\\operatorname{cosec}\\theta = 1/\\sin\\theta$, $\\cot\\theta = 1/\\tan\\theta = \\cos\\theta/\\sin\\theta$ (note excluded angles where denominator $= 0$).',
              'Complementary relations: $\\sin(\\frac{\\pi}{2} - \\theta) = \\cos\\theta$, $\\tan(\\frac{\\pi}{2} - \\theta) = \\cot\\theta$, $\\sec(\\frac{\\pi}{2} - \\theta) = \\operatorname{cosec}\\theta$.',
              'Solving $2\\cos^2 x + 3\\sin x - 3 = 0$: replace $\\cos^2 x = 1 - \\sin^2 x$ to obtain a quadratic in $u = \\sin x$, factorise, and reject roots outside $[-1, 1]$.',
            ],
          },
        ],
        formulas: [
          '$\\cos^2 x + \\sin^2 x = 1, \\qquad 1 + \\tan^2 x = \\sec^2 x, \\qquad 1 + \\cot^2 x = \\operatorname{cosec}^2 x$',
          '$\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}, \\qquad \\cot\\theta = \\frac{\\cos\\theta}{\\sin\\theta}$',
        ],
        recall: [
          {
            question: 'How many solutions does $\\sin(2x) = \\frac{1}{2}$ have on $0 \\le x \\le 2\\pi$?',
            answer:
              'Adjust domain: $0 \\le 2x \\le 4\\pi$ (two full revolutions). There are $4$ solutions: $2x = \\frac{\\pi}{6}, \\frac{5\\pi}{6}, \\frac{13\\pi}{6}, \\frac{17\\pi}{6}$, giving $x = \\frac{\\pi}{12}, \\frac{5\\pi}{12}, \\frac{13\\pi}{12}, \\frac{17\\pi}{12}$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-intro-diff',
    code: 'MAV-11-06',
    title: 'Introduction to differentiation',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Connects average rate of change (secant gradient) to instantaneous rate of change (tangent gradient), first-principles differentiation, power/product/quotient/chain rules, tangents and normals, stationary points, and rectilinear velocity.',
    examFocus: [
      'First principles questions MUST show the explicit limit $f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}$ and cancel $h$ before evaluating $h \\to 0$.',
      'Always rewrite roots and denominators into index form BEFORE differentiating with $\\frac{d}{dx}(x^n) = nx^{n-1}$ (e.g. $\\frac{3}{\\sqrt{x}} = 3x^{-1/2}$).',
      'Normal gradient $m_N = -\\frac{1}{m_T}$ (assuming $m_T \\ne 0$). Angle of inclination $\\theta$ satisfies $\\tan\\theta = m_T$.',
    ],
    sections: [
      {
        id: 'ma-idiff-rules',
        title: 'First principles, derivative rules & tangents/normals',
        syllabusTag: 'MAV-11-06 · Limits, product, quotient, chain rules & kinematics',
        summary:
          'The derivative $f\'(x)$ measures the instantaneous rate of change of $f$ with respect to $x$ at each differentiable point.',
        points: [
          {
            heading: 'Rates of change, differentiation rules & rectilinear motion',
            explanation:
              'Average rate on $[a,b]$ is $\\frac{f(b)-f(a)}{b-a}$; letting $h = b - a \\to 0$ yields the instantaneous derivative.',
            bullets: [
              'Chain rule: $\\frac{d}{dx}[f(g(x))] = f\'(g(x))g\'(x)$ — differentiate the outer function, then multiply by the derivative of the inside.',
              'Product rule: $(uv)\' = u\'v + uv\'$. Quotient rule: $(u/v)\' = \\frac{vu\' - uv\'}{v^2}$.',
              'Graphical behaviour: $f\'(c) > 0 \\implies$ increasing; $f\'(c) < 0 \\implies$ decreasing; $f\'(c) = 0 \\implies$ stationary point (horizontal tangent).',
              'Rectilinear motion: $v(t) = \\frac{dx}{dt} = \\dot{x}$; particle is instantaneously at rest when $v = 0$, moving right when $v > 0$, and speed $= |v|$.',
            ],
          },
        ],
        formulas: [
          '$f\'(x) = \\lim_{h \\to 0} \\frac{f(x+h) - f(x)}{h}, \\qquad \\frac{d}{dx}(x^n) = nx^{n-1}$',
          '$\\frac{d}{dx}(uv) = u\\frac{dv}{dx} + v\\frac{du}{dx}, \\qquad \\frac{d}{dx}\\left(\\frac{u}{v}\\right) = \\frac{v\\frac{du}{dx} - u\\frac{dv}{dx}}{v^2}, \\qquad \\frac{dy}{dx} = \\frac{dy}{du}\\frac{du}{dx}$',
        ],
        recall: [
          {
            question: 'Differentiate $y = (3x^2 - 1)^5$ and explain which rule applies.',
            answer:
              'Use the chain rule: $\\frac{dy}{dx} = 5(3x^2 - 1)^4 \\cdot (6x) = 30x(3x^2 - 1)^4$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-exp-log',
    code: 'MAV-11-07 / 08',
    title: 'Exponential and logarithmic functions',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Explores exponential graphs $y = k(a^x)$, Euler’s number $e$ where $e^x$ is its own derivative, logarithmic inverse definitions, log laws, change of base, and solving exponential/log equations.',
    examFocus: [
      'Always state domain restrictions when solving logarithmic equations: the argument of $\\log_a(\\text{expr})$ MUST be strictly positive ($> 0$), so check and reject extraneous roots.',
      'Euler’s number $e \\approx 2.71828$ is defined by the unique property that the tangent to $y = e^x$ at $(0,1)$ has gradient $1$, so $\\frac{d}{dx}(e^x) = e^x$.',
      'Graphs of $y = a^x$ (horizontal asymptote $y = 0$, passes through $(0,1)$) and $y = \\log_a x$ (vertical asymptote $x = 0$, passes through $(1,0)$) are inverse reflections across $y = x$.',
    ],
    sections: [
      {
        id: 'ma-explog-core',
        title: 'Euler’s number $e$, log laws & inverse graphs',
        syllabusTag: 'MAV-11-07 / 08 · Exponentials, logarithms & change of base',
        summary:
          'Logarithms invert exponentiation ($y = a^x \\iff x = \\log_a y$), converting multiplication into addition and exponents into scalar multipliers.',
        points: [
          {
            heading: 'Essential log laws & solving $a^x = b$',
            explanation:
              'Taking $\\ln$ or $\\log_{10}$ of both sides drops unknown exponents down using $\\log(m^n) = n\\log m$.',
            bullets: [
              'Product/quotient/power laws: $\\log_a(mn) = \\log_a m + \\log_a n$, $\\log_a(m/n) = \\log_a m - \\log_a n$, $\\log_a(m^n) = n\\log_a m$.',
              'Identity cancellations: $\\log_a(a^x) = x$ and $a^{\\log_a x} = x\\,(x>0)$, plus $\\log_a 1 = 0$ and $\\log_a a = 1$.',
              'Change of base: $\\log_a x = \\frac{\\ln x}{\\ln a}$ lets you evaluate any log base on a scientific calculator.',
              'Asymptotic behaviour ($a > 1$): for $y = k(a^x)$, $y \\to 0$ as $x \\to -\\infty$ and $|y| \\to \\infty$ as $x \\to \\infty$; for $y = k(a^{-x})$, $y \\to 0$ as $x \\to \\infty$ and $|y| \\to \\infty$ as $x \\to -\\infty$.',
            ],
            example:
              'Solve $5^x = 18$: $x\\ln 5 = \\ln 18 \\implies x = \\frac{\\ln 18}{\\ln 5} \\approx 1.796$.',
          },
        ],
        formulas: [
          '$\\frac{d}{dx}(e^x) = e^x, \\qquad y = a^x \\iff x = \\log_a y, \\qquad \\log_a x = \\frac{\\log_b x}{\\log_b a}$',
          '$\\log_a(mn) = \\log_a m + \\log_a n, \\quad \\log_a\\left(\\frac{m}{n}\\right) = \\log_a m - \\log_a n, \\quad \\log_a(m^n) = n\\log_a m$',
        ],
        recall: [
          {
            question: 'Solve $\\log_2(x) + \\log_2(x - 2) = 3$.',
            answer:
              'Combine logs: $\\log_2[x(x-2)] = 3 \\implies x^2 - 2x = 8 \\implies (x-4)(x+2) = 0$. Since the log domain requires $x > 2$, reject $x = -2$; only $x = 4$ is valid.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-graph-transformations',
    code: 'MAV-11-03',
    title: 'Graph transformations',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Systematises reflections, translations, and horizontal/vertical dilations on functions and relations, including order of transformations and general circles $(x - a)^2 + (y - b)^2 = r^2$.',
    examFocus: [
      'Remember horizontal transformations act OPPOSITE to intuition: $f(x - a)$ shifts RIGHT by $a$; $f(x/k)$ stretches horizontally by factor $k$ (so $f(2x)$ compresses by $1/2$).',
      'Order matters! Going from $f(x)$ to $f(2x - 6) = f(2(x - 3))$: either translate right $6$ THEN compress horizontally by $1/2$, OR compress horizontally by $1/2$ THEN translate right $3$.',
      'For general circle $x^2 + y^2 + ax + by + c = 0$, complete the square on both $x$ and $y$ to extract centre $(-a/2, -b/2)$ and radius $r$.',
    ],
    sections: [
      {
        id: 'ma-gt-main',
        title: 'Reflections, translations, dilations & translated circles',
        syllabusTag: 'MAV-11-03 · Algebraic transformations & circle equations',
        summary:
          'Replacing $x$ or $y$ systematically transforms any parent curve along with its domain, range, intercepts, and asymptotes.',
        points: [
          {
            heading: 'Transformation substitutions & translated circles',
            explanation:
              'Every geometric transformation corresponds to a direct algebraic replacement in the equation.',
            bullets: [
              'Reflections: $x \\mapsto -x$ reflects in $y$-axis; $y \\mapsto -y$ (i.e. $y = -f(x)$) reflects in $x$-axis.',
              'Translations: $x \\mapsto x - a$ shifts $a$ units right; $y \\mapsto y - b$ (i.e. $y = f(x) + b$) shifts $b$ units up.',
              'Dilations: $y \\mapsto y/l$ ($y = l f(x)$) stretches vertically by factor $l$; $x \\mapsto x/k$ ($y = f(x/k)$) stretches horizontally by factor $k$.',
              'Translated circle $(x - a)^2 + (y - b)^2 = r^2$ has centre $(a,b)$, radius $r$, domain $[a - r, a + r]$, and range $[b - r, b + r]$.',
            ],
          },
        ],
        formulas: [
          '$(x - a)^2 + (y - b)^2 = r^2 \\qquad \\longleftrightarrow \\qquad x^2 + y^2 + ax + by + c = 0$',
        ],
        table: {
          caption: 'Summary of graph transformations on y = f(x)',
          headers: ['Geometric Action', 'Algebraic Replacement', 'Resulting Equation'],
          rows: [
            ['Reflect in $y$-axis / $x$-axis', '$x \\to -x$ / $y \\to -y$', '$y = f(-x)$ / $y = -f(x)$'],
            ['Translate right $a$, up $b$', '$x \\to x - a,\\; y \\to y - b$', '$y = f(x - a) + b$'],
            ['Horizontal stretch $k$', '$x \\to x/k$', '$y = f(x/k)$'],
            ['Vertical stretch $l$', '$y \\to y/l$', '$y = l\\,f(x)$'],
          ],
        },
        recall: [
          {
            question: 'Find the centre and radius of $x^2 + y^2 - 6x + 4y - 3 = 0$.',
            answer:
              'Complete the square: $(x - 3)^2 - 9 + (y + 2)^2 - 4 - 3 = 0 \\implies (x - 3)^2 + (y + 2)^2 = 16$. Centre $(3, -2)$, radius $r = 4$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-prob-data',
    code: 'MAV-11-09 / 10',
    title: 'Probability and data',
    year: 'Year 11',
    hours: 'Part of 120 hrs',
    overview:
      'Establishes set notation, Venn diagrams, addition rule, conditional probability, formal independence tests, and organising discrete/continuous frequency distributions.',
    examFocus: [
      'Do NOT confuse mutually exclusive ($A \\cap B = \\emptyset$, so $P(A \\cap B) = 0$) with independent ($P(A \\cap B) = P(A)P(B)$). Two events with non-zero probabilities CANNOT be both mutually exclusive and independent.',
      'Conditional probability restricts the sample space to $B$: $P(A|B) = \\frac{P(A \\cap B)}{P(B)}$ (order of $A$ and $B$ matters: $P(A|B) \\neq P(B|A)$ in general).',
      'On a cumulative frequency polygon (ogive), the median corresponds to $50\\%$ of total frequency.',
    ],
    sections: [
      {
        id: 'ma-pd-main',
        title: 'Sets, conditional probability, independence & data displays',
        syllabusTag: 'MAV-11-09 / 10 · Venn diagrams, P(A|B) & frequency tables',
        summary:
          'Probability formalises chance using subset sizes and conditional restrictions, while frequency tables summarise empirical data.',
        points: [
          {
            heading: 'Probability rules & random variables',
            explanation:
              'Use Venn diagrams or two-way tables to track complements ($\\overline{A}$), intersections ($A \\cap B$), and unions ($A \\cup B$).',
            bullets: [
              'Addition rule: $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$. Complement: $P(\\overline{A}) = 1 - P(A)$.',
              'Independence test: prove $P(A \\cap B) = P(A)\\times P(B)$ OR $P(A|B) = P(A)$.',
              'Discrete vs continuous data: discrete random variables take countable values (dice roll, defective count); continuous variables take any value in an interval (height, reaction time).',
            ],
          },
        ],
        formulas: [
          '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B), \\qquad P(A|B) = \\frac{P(A \\cap B)}{P(B)}$',
          '$\\text{Independent} \\iff P(A \\cap B) = P(A)P(B) \\iff P(A|B) = P(A)$',
        ],
        recall: [
          {
            question: 'If $P(A) = 0.4$, $P(B) = 0.5$, and $P(A \\cup B) = 0.7$, are $A$ and $B$ independent?',
            answer:
              '$P(A \\cap B) = 0.4 + 0.5 - 0.7 = 0.2$. Since $P(A) \\times P(B) = 0.4 \\times 0.5 = 0.2 = P(A \\cap B)$, YES—$A$ and $B$ are independent.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-further-graph',
    code: 'MAV-12-01 / 02',
    title: 'Further graph transformations and modelling',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Applies amplitude, period, phase shift, and vertical shift transformations to trigonometric functions to model tides, daylight, and oscillations, and applies logarithmic scales to decibels, earthquakes, stars, and pH.',
    examFocus: [
      'For $y = k\\sin(a(x + b)) + c$: amplitude $= |k|$, period $= \\frac{2\\pi}{|a|}$ (or $\\frac{\\pi}{|a|}$ for $\\tan$), phase shift $= -b$, vertical shift (centre line) $= c$.',
      'Always factor out $a$ inside brackets before reading phase shift: $\\cos(2x - \\pi) = \\cos\\left(2\\left(x - \\frac{\\pi}{2}\\right)\\right)$ shifts RIGHT by $\\frac{\\pi}{2}$, NOT $\\pi$.',
      'Logarithmic scales convert multiplicative $10\\times$ jumps into equal additive steps (e.g. $+10\\text{ dB} = 10\\times$ sound intensity; $+1$ Richter $= 10\\times$ wave amplitude).',
    ],
    sections: [
      {
        id: 'ma-fg-main',
        title: 'Transformed trig curves & logarithmic scales',
        syllabusTag: 'MAV-12-01 / 02 · Periodic modelling & log scales',
        summary:
          'Combining dilations and shifts models cyclical real-world data with trig functions and extreme magnitude ranges with logarithmic scales.',
        points: [
          {
            heading: 'Fitting periodic models & interpreting log scales',
            explanation:
              'From a tide/temperature max $M$ and min $m$: amplitude $k = \\frac{M - m}{2}$ and centre line $c = \\frac{M + m}{2}$.',
            bullets: [
              'Period $T$ between consecutive maxima fixes frequency parameter $a = \\frac{2\\pi}{T}$.',
              'Logarithmic applications: acoustics $L = 10\\log_{10}(I/I_0)$ dB, seismic Richter $M = \\log_{10}(A/A_0)$, chemistry $\\text{pH} = -\\log_{10}[\\text{H}^+]$, and stellar apparent magnitude.',
            ],
          },
        ],
        formulas: [
          '$y = k\\sin(a(x + b)) + c: \\quad \\text{Amplitude} = |k|, \\quad \\text{Period} = \\frac{2\\pi}{|a|}, \\quad \\text{Centre} = c$',
        ],
        recall: [
          {
            question: 'State the amplitude and period of $y = -4\\cos(3x + \\pi) + 2$.',
            answer:
              'Amplitude $= |-4| = 4$; Period $= \\frac{2\\pi}{3}$; Centre line $y = 2$; Phase shift $\\frac{\\pi}{3}$ left (since $3x + \\pi = 3(x + \\pi/3)$).',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-sequences-series',
    code: 'MAV-12-03',
    title: 'Sequences and series',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Develops sigma summation notation, arithmetic progressions (APs), geometric progressions (GPs), and infinite limiting sums $S_\\infty$ when $|r| < 1$.',
    examFocus: [
      'Arithmetic test: verify $a_2 - a_1 = a_3 - a_2 = d$ (linear growth). Geometric test: verify $a_2/a_1 = a_3/a_2 = r$ (exponential growth/decay).',
      'Watch $S_n - S_{n-1} = a_n$ ($n \\ge 2$) and $S_1 = a_1$: exam questions often give $S_n$ and ask for the $n$th term $a_n$.',
      'Infinite limiting sum $S_\\infty = \\frac{a}{1 - r}$ exists ONLY when $-1 < r < 1$ ($|r| < 1$).',
    ],
    sections: [
      {
        id: 'ma-ss-main',
        title: 'Arithmetic & geometric sequences and series',
        syllabusTag: 'MAV-12-03 · Sigma notation, AP, GP & limiting sums',
        summary:
          'Sequences model discrete linear or exponential steps, forming the algebraic engine behind financial compound interest and annuities.',
        points: [
          {
            heading: 'Sigma notation, AP, GP & limiting sums',
            explanation:
              'Carefully count the number of terms in $\\sum_{k=i}^{j} a_k$ as $(j - i + 1)$.',
            bullets: [
              'AP: $a_n = a + (n-1)d$, partial sum $S_n = \\frac{n}{2}(a + a_n) = \\frac{n}{2}[2a + (n-1)d]$.',
              'GP: $a_n = ar^{n-1}$, partial sum $S_n = \\frac{a(1 - r^n)}{1 - r} = \\frac{a(r^n - 1)}{r - 1}$. When $|r| < 1$, $r^n \\to 0$ as $n \\to \\infty$, so $a_n \\to 0$ and $S_n \\to S_\\infty = \\frac{a}{1 - r}$.',
              'Repeating decimals (e.g. $0.\\dot{3}\\dot{6} = 0.36 + 0.0036 + \\dots$) convert cleanly to exact fractions via $S_\\infty = \\frac{a}{1 - r}$.',
            ],
          },
        ],
        formulas: [
          '$a_n = a + (n-1)d, \\qquad S_n = \\frac{n}{2}[2a + (n-1)d] = \\frac{n}{2}(a + l)$',
          '$a_n = ar^{n-1}, \\qquad S_n = \\frac{a(1 - r^n)}{1 - r}, \\qquad S_\\infty = \\frac{a}{1 - r} \\;(|r| < 1)$',
        ],
        recall: [
          {
            question: 'A ball bounces back to $75\\%$ of its previous height after each drop from $12\\text{ m}$. Find the total vertical distance travelled before stopping.',
            answer:
              'First drop $= 12\\text{ m}$, then rebounds up and down: $12 + 2\\left(\\frac{9}{1 - 0.75}\\right) = 12 + 2(36) = 84\\text{ m}$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-diff-calc',
    code: 'MAV-12-04',
    title: 'Differential calculus',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Extends differentiation to exponential ($e^{f(x)}, a^x$), logarithmic ($\\ln f(x), \\log_a x$), and trigonometric ($\\sin, \\cos, \\tan, \\sec, \\operatorname{cosec}, \\cot$) functions combined with product, quotient, and chain rules.',
    examFocus: [
      'Always simplify logarithms BEFORE differentiating! For instance, $\\frac{d}{dx}\\ln\\left(\\frac{x^3}{\\sqrt{x+1}}\\right) = \\frac{d}{dx}\\left[3\\ln x - \\frac{1}{2}\\ln(x+1)\\right] = \\frac{3}{x} - \\frac{1}{2(x+1)}$ avoids messy quotient rules.',
      'Trigonometric derivative formulas assume angles are in RADIANS.',
      'Differentiating general base: $\\frac{d}{dx}(a^x) = (\\ln a)a^x$ and $\\frac{d}{dx}(\\log_a x) = \\frac{1}{x\\ln a}$.',
    ],
    sections: [
      {
        id: 'ma-dc-main',
        title: 'Derivatives of exponential, logarithmic & trigonometric functions',
        syllabusTag: 'MAV-12-04 · Chain, product & quotient rules on transcendental functions',
        summary:
          'Combining transcendental derivatives with the chain rule unlocks rates of change and tangents across periodic and exponential curves.',
        points: [
          {
            heading: 'Standard transcendental derivatives',
            explanation:
              'Pair each base derivative directly with its chain-rule composite version.',
            bullets: [
              'Exponential: $\\frac{d}{dx}[e^{f(x)}] = f\'(x)e^{f(x)}$ and $\\frac{d}{dx}(a^x) = (\\ln a)a^x$.',
              'Logarithmic: $\\frac{d}{dx}[\\ln f(x)] = \\frac{f\'(x)}{f(x)}$ and $\\frac{d}{dx}(\\log_a x) = \\frac{1}{x\\ln a}$.',
              'Trigonometric: $(\\sin f)\' = f\'\\cos f$, $(\\cos f)\' = -f\'\\sin f$, $(\\tan f)\' = f\'\\sec^2 f$. Reciprocal trig derivatives come from applying the quotient/chain rule to $1/\\cos x$, $1/\\sin x$, $1/\\tan x$.',
            ],
          },
        ],
        formulas: [
          '$\\frac{d}{dx}(e^{f(x)}) = f\'(x)e^{f(x)}, \\qquad \\frac{d}{dx}(\\ln f(x)) = \\frac{f\'(x)}{f(x)}$',
          '$\\frac{d}{dx}(\\sin f(x)) = f\'(x)\\cos f(x), \\quad \\frac{d}{dx}(\\cos f(x)) = -f\'(x)\\sin f(x), \\quad \\frac{d}{dx}(\\tan f(x)) = f\'(x)\\sec^2 f(x)$',
        ],
        table: {
          caption: 'Reciprocal trigonometric derivatives (derived via quotient/chain rule)',
          headers: ['Function $y$', 'Rewrite', 'Derivative $\\frac{dy}{dx}$'],
          rows: [
            ['$\\sec x$', '$(\\cos x)^{-1}$', '$\\sec x\\tan x$'],
            ['$\\operatorname{cosec} x$', '$(\\sin x)^{-1}$', '$-\\operatorname{cosec} x\\cot x$'],
            ['$\\cot x$', '$\\frac{\\cos x}{\\sin x}$', '$-\\operatorname{cosec}^2 x$'],
          ],
        },
        recall: [
          {
            question: 'Find the derivative of $y = e^{2x}\\sin(3x)$.',
            answer:
              'Apply the product rule: $\\frac{dy}{dx} = 2e^{2x}\\sin(3x) + 3e^{2x}\\cos(3x) = e^{2x}(2\\sin 3x + 3\\cos 3x)$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-integral-calc',
    code: 'MAV-12-05',
    title: 'Integral calculus',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Covers primitives, Riemann sums, the Fundamental Theorem of Calculus, indefinite and definite integrals of power, exponential, logarithmic ($f\'(x)/f(x)$), and trig functions, areas bounded by $x$- or $y$-axes, symmetry, and the Trapezoidal rule.',
    examFocus: [
      'A definite integral $\\int_a^b f(x)\\,dx$ equals SIGNED area (above $x$-axis minus below $x$-axis). To find geometric AREA when a curve crosses the $x$-axis, split at $x$-intercepts and take absolute values.',
      'Even function ($f(-x) = f(x)$): $\\int_{-a}^{a} f(x)\\,dx = 2\\int_0^a f(x)\\,dx$. Odd function ($f(-x) = -f(x)$): $\\int_{-a}^{a} f(x)\\,dx = 0$.',
      'Watch the Trapezoidal rule: $n$ subintervals require $(n + 1)$ function values ($y_0, y_1, \\dots, y_n$) with step $h = \\frac{b-a}{n}$.',
    ],
    sections: [
      {
        id: 'ma-ic-primitives',
        title: 'Primitives, Fundamental Theorem & standard integrals',
        syllabusTag: 'MAV-12-05 · Reverse chain rule, exp, ln|f(x)| & trig integrals',
        summary:
          'Integration reverses differentiation, recovering quantities from rates and evaluating exact areas under continuous curves.',
        points: [
          {
            heading: 'Standard integration toolkit',
            explanation:
              'Always include $+ C$ for indefinite integrals (solving for $C$ using an initial point $F(a)=b$); omit $+ C$ when evaluating $[F(x)]_a^b = F(b) - F(a)$.',
            bullets: [
              'Linear substitution ($n \\ne -1$): $\\int (ax + b)^n\\,dx = \\frac{(ax+b)^{n+1}}{a(n+1)} + C$.',
              'Logarithmic form ($n = -1$): $\\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$ (adjust constants outside the integral to create $f\'(x)$ on top).',
              'Exponential & trig: $\\int e^{ax+b}\\,dx = \\frac{1}{a}e^{ax+b} + C$, $\\int \\sin(ax+b)\\,dx = -\\frac{1}{a}\\cos(ax+b) + C$, $\\int \\cos(ax+b)\\,dx = \\frac{1}{a}\\sin(ax+b) + C$, $\\int \\sec^2(ax+b)\\,dx = \\frac{1}{a}\\tan(ax+b) + C$.',
            ],
          },
        ],
        formulas: [
          '$\\int_a^b f(x)\\,dx = [F(x)]_a^b = F(b) - F(a)$',
          '$\\int f\'(x)[f(x)]^n\\,dx = \\frac{[f(x)]^{n+1}}{n+1} + C \\;(n \\ne -1), \\qquad \\int \\frac{f\'(x)}{f(x)}\\,dx = \\ln|f(x)| + C$',
        ],
      },
      {
        id: 'ma-ic-areas',
        title: 'Areas between curves, axes & Trapezoidal rule',
        syllabusTag: 'MAV-12-05 · Signed area, y-axis areas, inverse symmetry & approximations',
        summary:
          'Definite integrals compute areas relative to the $x$-axis, relative to the $y$-axis ($\\int x\\,dy$), or numerically via trapezia.',
        points: [
          {
            heading: 'Areas & numerical integration',
            explanation:
              'Choose horizontal slices ($\\int_c^d x\\,dy$) when integrating functions like $\\ln x$ directly or when curves are easier to express as $x = g(y)$.',
            bullets: [
              'Area between two curves: $\\int_a^b (f_{\\text{top}}(x) - f_{\\text{bottom}}(x))\\,dx$ where $a, b$ are intersection $x$-coordinates.',
              'Exponential/log reflection: the area under $y = \\ln x$ between $1$ and $e$ plus the area under $y = e^x$ between $0$ and $1$ tiles a rectangle of area $1 \\times e = e$.',
              'Trapezoidal rule for $n$ subintervals ($h = \\frac{b-a}{n}$): $\\int_a^b f(x)\\,dx \\approx \\frac{h}{2}[y_0 + y_n + 2(y_1 + y_2 + \\dots + y_{n-1})]$. Overestimates when curve is concave up; underestimates when concave down.',
            ],
          },
        ],
        formulas: [
          '$\\int_a^b f(x)\\,dx \\approx \\frac{b - a}{2n}\\left[f(x_0) + 2f(x_1) + \\dots + 2f(x_{n-1}) + f(x_n)\\right]$',
        ],
        recall: [
          {
            question: 'Evaluate $\\int_0^1 \\frac{x}{x^2 + 1}\\,dx$.',
            answer:
              'Rewrite numerator with derivative $2x$: $\\frac{1}{2}\\int_0^1 \\frac{2x}{x^2 + 1}\\,dx = \\frac{1}{2}[\\ln(x^2 + 1)]_0^1 = \\frac{1}{2}(\\ln 2 - \\ln 1) = \\frac{1}{2}\\ln 2$.',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-apps-calc',
    code: 'MAV-12-06',
    title: 'Applications of calculus',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Applies first and second derivatives to classify stationary points and inflection points, sketch curves, solve constrained global optimisation problems, model exponential growth/decay ($Q = Ae^{kt}$), and connect $x, v, a$ in rectilinear motion.',
    examFocus: [
      'A point of inflection requires concavity ($f\'\'(x)$) to CHANGE SIGN across the point—merely finding $f\'\'(c) = 0$ is NOT sufficient (e.g. $y = x^4$ at $x=0$ is a minimum, not an inflection).',
      'In global optimisation on a closed interval $[a, b]$, you MUST check endpoints $f(a), f(b)$ and any non-differentiable corners in addition to stationary points.',
      'For exponential decay/growth $\\frac{dQ}{dt} = kQ \\implies Q = Ae^{kt}$, remember $k = \\frac{\\ln 2}{t_{\\text{double}}}$ or $k = -\\frac{\\ln 2}{t_{1/2}}$.',
    ],
    sections: [
      {
        id: 'ma-ac-sketching',
        title: 'Stationary points, concavity & curve sketching',
        syllabusTag: 'MAV-12-06 · Second derivative test, inflections & graph sketching',
        summary:
          'First derivative sign governs increasing/decreasing slope; second derivative sign governs concavity (upward vs downward bend).',
        points: [
          {
            heading: 'Classifying stationary & inflection points',
            explanation:
              'If $f\'(c) = 0$ and $f\'\'(c) > 0$ (concave up), $c$ is a local minimum; if $f\'(c) = 0$ and $f\'\'(c) < 0$ (concave down), $c$ is a local maximum.',
            bullets: [
              'If $f\'\'(c) = 0$ (or undefined), test $f\'(x)$ or $f\'\'(x)$ at $c^-$ and $c^+$: opposite signs in $f\'\'$ confirm an inflection point; same sign in $f\'$ at a stationary point confirms a horizontal point of inflection.',
              'Sketching $y = f\'(x)$ and $y = f\'\'(x)$ from a graph of $y = f(x)$: stationary points of $f$ become $x$-intercepts of $f\'$; where $f$ increases/decreases, $f\'$ is above/below the $x$-axis; inflections of $f$ become local extrema of $f\'$ and $x$-intercepts of $f\'\'$; concave up/down intervals of $f$ correspond to $f\'\' > 0$ / $f\'\' < 0$.',
              'Differentiability implies continuity, but continuity does NOT imply differentiability (sharp corners like $|x|$ or vertical tangents like $x^{1/3}$ are continuous yet non-differentiable).',
            ],
          },
        ],
        widget: 'calculus-curve',
        flow: {
          caption: 'Systematic HSC Curve Sketching & Optimisation Workflow',
          steps: [
            { title: 'Domain & Symmetry', detail: 'Check restrictions, asymptotes, even/odd parity' },
            { title: 'Stationary Points', detail: 'Solve $f\'(x) = 0$; test sign or $f\'\'(x)$' },
            { title: 'Inflections', detail: 'Solve $f\'\'(x) = 0$ & verify sign change' },
            { title: 'Bounds & Limits', detail: 'Check $x \\to \\pm\\infty$ and domain endpoints' },
          ],
        },
      },
      {
        id: 'ma-ac-rates',
        title: 'Optimisation, growth/decay & rectilinear motion',
        syllabusTag: 'MAV-12-06 · Global extrema, dQ/dt = kQ & kinematics',
        summary:
          'Differentiation locates optimal dimensions or profits, while integration recovers displacement from acceleration or velocity.',
        points: [
          {
            heading: 'Exponential models & particle motion',
            explanation:
              'Whenever rate of change is proportional to current size ($\\frac{dQ}{dt} = kQ$), the exact solution is $Q(t) = Ae^{kt}$.',
            bullets: [
              'Optimisation: write the objective quantity in terms of ONE variable using geometric constraints, differentiate, verify maximum/minimum via $f\'\'$ or sign table, and state realistic domain bounds.',
              'Kinematics: $x(t) \\xrightarrow{d/dt} v(t) \\xrightarrow{d/dt} a(t)$ and $a(t) \\xrightarrow{\\int} v(t) \\xrightarrow{\\int} x(t)$ (find $+C$ at each step from initial conditions).',
              'Total distance travelled on $[t_1, t_2]$ equals $\\int_{t_1}^{t_2} |v(t)|\\,dt$—split the integral whenever the particle turns around ($v(t) = 0$).',
            ],
          },
        ],
        formulas: [
          '$\\frac{dQ}{dt} = kQ \\iff Q(t) = Ae^{kt}, \\qquad v = \\dot{x} = \\frac{dx}{dt}, \\qquad a = \\ddot{x} = \\frac{d^2x}{dt^2}$',
        ],
        recall: [
          {
            question: 'A particle moves with velocity $v(t) = 2t - 6\\text{ m s}^{-1}$. Find the total distance travelled in the first $5$ seconds.',
            answer:
              'Particle stops and reverses at $v = 0 \\implies t = 3\\text{ s}$. Distance $= \\left|\\int_0^3 (2t-6)\\,dt\\right| + \\int_3^5 (2t-6)\\,dt = |-9| + 4 = 13\\text{ m}$ (whereas net displacement is $-5\\text{ m}$).',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-random-vars',
    code: 'MAV-12-07',
    title: 'Random variables',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Analyses discrete probability distributions ($E(X), \\operatorname{Var}(X)$), continuous probability density functions (PDFs) and cumulative distribution functions (CDFs), quartiles/medians, and normal distributions $X \\sim N(\\mu, \\sigma^2)$ with $z$-scores.',
    examFocus: [
      'A valid PDF $f(x)$ MUST satisfy BOTH $f(x) \\ge 0$ everywhere on $[a, b]$ AND $\\int_a^b f(x)\\,dx = 1$.',
      'For ANY continuous random variable, $P(X = c) = 0$, so $P(a < X < b) = P(a \\le X \\le b) = F(b) - F(a)$.',
      'To find the median $m$ of a continuous PDF, solve $F(m) = \\int_a^m f(x)\\,dx = 0.5$ (whereas Mode is the value $x$ that maximises $f(x)$).',
      'Know the Empirical Rule ($68\\%$ within $\\mu \\pm 1\\sigma$, $95\\%$ within $\\mu \\pm 2\\sigma$, $99.7\\%$ within $\\mu \\pm 3\\sigma$) and use $z$-scores to compare across different tests.',
    ],
    sections: [
      {
        id: 'ma-rv-discrete-cont',
        title: 'Discrete vs continuous random variables (PDF & CDF)',
        syllabusTag: 'MAV-12-07 · Expectation, variance, PDFs & CDFs',
        summary:
          'Probability distributions replace discrete summation ($\\Sigma$) with continuous integration ($\\int$) while preserving the same rules for centre and spread.',
        points: [
          {
            heading: 'Expectation, variance, CDFs & PDFs',
            explanation:
              'The CDF $F(x) = P(X \\le x) = \\int_a^x f(t)\\,dt$ accumulates probability from left to right and differentiates back to the PDF ($f(x) = F\'(x)$).',
            bullets: [
              'Discrete distribution: $\\sum P(x) = 1$, mean $\\mu = E(X) = \\sum xP(x)$, variance $\\sigma^2 = \\sum x^2 P(x) - \\mu^2$.',
              'Continuous uniform distribution on $[a, b]$: $f(x) = \\frac{1}{b-a}$, $\\mu = \\frac{a+b}{2}$.',
              'Continuous mean & variance: $E(X) = \\int_a^b x f(x)\\,dx$ and $\\operatorname{Var}(X) = \\int_a^b x^2 f(x)\\,dx - \\mu^2$. Standard deviation $\\sigma = \\sqrt{\\operatorname{Var}(X)}$.',
            ],
          },
        ],
        formulas: [
          '$E(X) = \\sum xP(x), \\qquad \\operatorname{Var}(X) = \\sum x^2P(x) - \\mu^2$',
          '$F(x) = \\int_a^x f(t)\\,dt, \\qquad f(x) = F\'(x), \\qquad E(X) = \\int_a^b xf(x)\\,dx$',
        ],
      },
      {
        id: 'ma-rv-normal',
        title: 'The normal distribution & $z$-scores',
        syllabusTag: 'MAV-12-07 · Normal curve, empirical rule & standard normal table',
        summary:
          'Symmetric bell-shaped normal distributions $X \\sim N(\\mu, \\sigma^2)$ map onto the standard normal $Z \\sim N(0, 1)$ via $z = (x - \\mu)/\\sigma$.',
        points: [
          {
            heading: 'Properties of the normal curve & standardising',
            explanation:
              'Mean, median, and mode coincide at the peak $x = \\mu$, with two points of inflection located at $x = \\mu \\pm \\sigma$.',
            bullets: [
              'Empirical rule (68–95–99.7): by symmetry, $P(0 < Z < 1) \\approx 34\\%$, $P(1 < Z < 2) \\approx 13.5\\%$, $P(2 < Z < 3) \\approx 2.35\\%$, and each outer tail $> 3\\sigma$ is $\\approx 0.15\\%$.',
              'Inverse normal problems: given a tail probability $p$, read the corresponding $z$-score from the standard normal table (using negative $z$ for lower tails) and solve $x = \\mu + z\\sigma$.',
            ],
          },
        ],
        formulas: [
          '$z = \\frac{x - \\mu}{\\sigma}, \\qquad f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}$',
        ],
        widget: 'normal-zscore',
        recall: [
          {
            question: 'A student scores $78$ in Physics ($\\mu=68, \\sigma=8$) and $84$ in English ($\\mu=76, \\sigma=10$). Which result is relatively stronger?',
            answer:
              'Physics $z = (78-68)/8 = +1.25$; English $z = (84-76)/10 = +0.80$. Physics is relatively stronger ($1.25$ SDs above mean vs $0.80$ SDs).',
          },
        ],
      },
    ],
  },
  {
    moduleId: 'ma-financial-maths',
    code: 'MAV-12-08',
    title: 'Financial mathematics',
    year: 'Year 12',
    hours: 'Part of 120 hrs',
    overview:
      'Models reducing balance loans and investment/superannuation annuities explicitly from first principles using geometric series rather than black-box calculators alone.',
    examFocus: [
      'ALWAYS convert annual interest rate $r$ and years $n$ to match the compounding/repayment period (e.g. monthly: $r_{\\text{month}} = r_{\\text{annual}}/12$, $n = 12 \\times \\text{years}$).',
      'Reducing balance loan balance after $n$ repayments: $A_n = P(1+r)^n - M\\frac{(1+r)^n - 1}{r}$ (interest accrues BEFORE each end-of-period repayment $M$ is subtracted).',
      'Watch timing in annuities: if deposits are made at the END of each period, the last deposit earns $0$ interest; if at the START of each period, every term is multiplied by an extra $(1+r)$.',
      'Total interest paid on a loan $= (\\text{number of repayments} \\times M) - P$ (adjusting if the final repayment is partial).',
    ],
    sections: [
      {
        id: 'ma-fin-loans-annuities',
        title: 'Reducing balance loans & annuities via geometric series',
        syllabusTag: 'MAV-12-08 · Recurrence relations, GP sums, repayments & future value',
        summary:
          'Iterating $A_k = A_{k-1}(1+r) \\pm M$ generates a geometric series whose closed-form sum solves loan repayments, balances, durations, and superannuation growth.',
        points: [
          {
            heading: 'Deriving loans & annuities from recurrence',
            explanation:
              'HSC markers award method marks when you build $A_1, A_2, A_3$ step-by-step and factor out the geometric series.',
            bullets: [
              'Reducing balance loan ($A_0 = P$): $A_1 = P(1+r) - M$, $A_2 = P(1+r)^2 - M(1 + (1+r))$, leading to $A_n = P(1+r)^n - M\\left[1 + (1+r) + \\dots + (1+r)^{n-1}\\right]$. Setting $A_N = 0$ gives the exact payoff repayment $M$ or loan term $N$ (solve for $N$ using $\\ln$).',
              'Future value of an ordinary annuity (end-of-period contribution $M$): $FV = M\\frac{(1+r)^n - 1}{r}$.',
              'Present value of an annuity (single lump sum $P$ funding regular withdrawals $M$): identical algebra to a reducing balance loan with $A_n = 0$, giving $P = M\\frac{1 - (1+r)^{-n}}{r}$.',
              'Sensitivity: increasing periodic repayment $M$ or reducing interest rate $r$ cuts both total interest paid and loan duration dramatically because principal falls earlier.',
            ],
          },
        ],
        formulas: [
          '$A_n = P(1+r)^n - M\\frac{(1+r)^n - 1}{r} \\qquad (\\text{Loan balance after } n \\text{ periods})$',
          '$FV = M\\frac{(1+r)^n - 1}{r}, \\qquad PV = M\\frac{1 - (1+r)^{-n}}{r}$',
        ],
        flow: {
          caption: 'Deriving a Reducing Balance Loan Formula in an Exam',
          steps: [
            { title: 'Convert Rate & Periods', detail: 'Match $r$ and $n$ to compounding frequency' },
            { title: 'Write $A_1, A_2, A_3$', detail: 'Multiply previous balance by $(1+r)$, subtract $M$' },
            { title: 'Spot Geometric Series', detail: 'Factor $-M[1 + (1+r) + \\dots + (1+r)^{n-1}]$' },
            { title: 'Apply GP Sum Formula', detail: 'Set $A_n = 0$ and solve for $M$ or $n$ (using logs)' },
          ],
        },
        recall: [
          {
            question: 'How do you find the time $n$ needed to pay off a reducing balance loan once you have $A_n = P(1+r)^n - M\\frac{(1+r)^n - 1}{r} = 0$?',
            answer:
              'Isolate $(1+r)^n = \\frac{M}{M - Pr}$, then take natural logarithms on both sides: $n = \\frac{\\ln\\left(\\frac{M}{M - Pr}\\right)}{\\ln(1+r)}$ (rounding up if a partial final payment is needed).',
          },
        ],
      },
    ],
  },
];

export const MATH_ADVANCED_NOTES: SubjectNotes = {
  subjectId: 'math-advanced',
  subjectName: 'Mathematics Advanced',
  code: 'MA-11/12',
  overview:
    'Complete NESA Stage 6 Mathematics Advanced (2024) study notes spanning all 14 Year 11 and Year 12 topics: Functions, Trigonometry, Differentiation, Exponentials & Logarithms, Graph Transformations, Probability & Data, Sequences & Series, Differential & Integral Calculus, Applications of Calculus, Random Variables, and Financial Mathematics.',
  modules: MATH_ADVANCED_NOTE_MODULES,
};
