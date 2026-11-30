export const booleanKmapsTopic = {
  id: 'c12-boolean-kmaps',
  title: 'Boolean Algebra, Canonical SOP/POS & Karnaugh Maps (K-Maps)',
  seo: {
    slug: 'isc-class-12-boolean-algebra-karnaugh-maps-kmap-sop-pos',
    title: 'Boolean Algebra, Canonical SOP/POS & Karnaugh Maps (K-Maps) | ISC Class 12 CS Notes',
    h1: 'Boolean Algebra, Canonical SOP/POS & Karnaugh Maps (K-Maps) — ISC Class 12 Computer Science',
    description:
      'Complete ISC Class 12 Computer Science notes on Minterms, Maxterms, Canonical & Cardinal SOP/POS, visual 3-variable and 4-variable Karnaugh Maps (K-Maps), Don’t Care conditions, redundant groups, and solved board problems.',
    keywords: [
      'ISC Class 12 Computer Science',
      'Karnaugh Map K-Map',
      'Canonical SOP and POS',
      'Minterms and Maxterms',
      '4-variable K-Map solved examples',
      'Boolean Algebra ISC Class 12',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: CANONICAL VS CARDINAL FORMS — MINTERMS, MAXTERMS, SOP & POS
    // =========================================================================
    {
      id: 'c12-kmap-canonical-cardinal',
      title: '1. Canonical vs Cardinal Forms: Minterms, Maxterms, SOP (Σ) & POS (Π)',
      readTime: '11 min read',
      seo: {
        slug: 'isc-class-12-canonical-cardinal-sop-pos-minterms-maxterms',
        title: 'Minterms, Maxterms, Canonical & Cardinal SOP/POS | ISC Class 12 CS',
        h1: 'Minterms, Maxterms, Canonical & Cardinal SOP and POS Forms',
        description:
          'Learn the difference between Minterms and Maxterms, Canonical vs Cardinal Boolean expressions, and SOP (Σ) vs POS (Π) notation for ISC Class 12 Computer Science.',
        keywords: ['Minterms', 'Maxterms', 'Canonical SOP', 'Canonical POS', 'Cardinal form ISC'],
      },
      blocks: [
        {
          heading: 'What are Minterms and Maxterms?',
          paragraphs: [
            'In Class 12 ISC Boolean Algebra, every Boolean function of n variables can be expressed in two standardized forms: Sum of Products (SOP) built from Minterms, and Product of Sums (POS) built from Maxterms.',
            'A Canonical (Standard) Expression is a Boolean expression in which EVERY single term contains ALL variables of the function (either in uncomplemented or complemented form).',
          ],
          table: {
            headers: ['Feature', 'Minterm (SOP — Sum of Products)', 'Maxterm (POS — Product of Sums)'],
            rows: [
              ['Definition', 'A product (AND) term containing all n variables of the function.', 'A sum (OR) term containing all n variables of the function.'],
              ['Bit Convention (CRITICAL!)', '1 → Uncomplemented (A)\n0 → Complemented (A\')', '0 → Uncomplemented (A)\n1 → Complemented (A\')  [OPPOSITE of Minterms!]'],
              ['Truth Table Output Used', 'Collect rows where output F = 1.', 'Collect rows where output F = 0.'],
              ['Symbolic Notation', 'Lowercase m_i and Sigma: F = Σ(m_i)', 'Uppercase M_i and Pi: F = Π(M_i)'],
              ['Example for Row (1, 0, 1)', 'm₅ = A · B\' · C', 'M₅ = (A\' + B + C\')'],
              ['Relationship', 'm_i = (M_i)\'  (Every Minterm is the De Morgan complement of the same-indexed Maxterm!)', 'M_i = (m_i)\''],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Most Common ISC Exam Mistake: Mixing Up Minterm vs Maxterm Bit Rules!',
            text: 'Memorize this anchor:\n• Minterm (SOP, output = 1): 1 = Letter (A), 0 = Prime (A\'). Why? Because A·B\'·C evaluates to 1 when A=1, B=0, C=1.\n• Maxterm (POS, output = 0): 0 = Letter (A), 1 = Prime (A\'). Why? Because (A\' + B + C\') evaluates to 0 when A=1, B=0, C=1!',
          },
        },
        {
          heading: 'Complete 3-Variable Minterm & Maxterm Reference Table',
          table: {
            headers: ['Index', 'A B C', 'Minterm (m_i) — for F = 1', 'Maxterm (M_i) — for F = 0'],
            rows: [
              ['0', '0 0 0', 'm₀ = A\'B\'C\'', 'M₀ = A + B + C'],
              ['1', '0 0 1', 'm₁ = A\'B\'C', 'M₁ = A + B + C\''],
              ['2', '0 1 0', 'm₂ = A\'BC\'', 'M₂ = A + B\' + C'],
              ['3', '0 1 1', 'm₃ = A\'BC', 'M₃ = A + B\' + C\''],
              ['4', '1 0 0', 'm₄ = AB\'C\'', 'M₄ = A\' + B + C'],
              ['5', '1 0 1', 'm₅ = AB\'C', 'M₅ = A\' + B + C\''],
              ['6', '1 1 0', 'm₆ = ABC\'', 'M₆ = A\' + B\' + C'],
              ['7', '1 1 1', 'm₇ = ABC', 'M₇ = A\' + B\' + C\''],
            ],
          },
        },
        {
          heading: 'Canonical Form vs Cardinal Form',
          mathBlocks: [
            {
              label: 'SOP: Canonical vs Cardinal Representation',
              latex: String.raw`\text{Canonical SOP: } F(A, B, C) = A'B'C + AB'C' + ABC \quad \Longleftrightarrow \quad \text{Cardinal SOP: } F(A, B, C) = \sum(1, 4, 7)`,
            },
            {
              label: 'POS: Canonical vs Cardinal Representation',
              latex: String.raw`\text{Canonical POS: } F(A, B, C) = (A+B+C)(A+B'+C)(A'+B+C') \quad \Longleftrightarrow \quad \text{Cardinal POS: } F(A, B, C) = \prod(0, 2, 5)`,
            },
          ],
          bullets: [
            'Canonical Form: Lists every complete minterm or maxterm explicitly using literals (variables and their complements).',
            'Cardinal Form (Shorthand): Lists ONLY the decimal indices of the minterms with Σ(...) or maxterms with Π(...).',
            'Total Minterms/Maxterms for n Variables: Always 2ⁿ (8 for 3 variables: 0–7; 16 for 4 variables: 0–15).',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: ALGEBRAIC CONVERSION TO CANONICAL FORM & SOP <-> POS
    // =========================================================================
    {
      id: 'c12-kmap-canonical-conversions',
      title: '2. Converting Any Expression to Canonical SOP/POS & SOP ↔ POS Interconversion',
      readTime: '11 min read',
      seo: {
        slug: 'isc-class-12-convert-canonical-sop-pos-interconversion',
        title: 'Convert to Canonical SOP & POS + SOP to POS Conversion | ISC Class 12 CS',
        h1: 'Algebraic Conversion to Canonical SOP/POS & SOP ↔ POS Interconversion',
        description:
          'Step-by-step method to expand non-canonical Boolean expressions into Canonical SOP and Canonical POS forms, plus fast Cardinal SOP to POS conversion.',
        keywords: ['Convert to Canonical SOP', 'Convert to Canonical POS', 'SOP to POS conversion', 'ISC Boolean Algebra'],
      },
      blocks: [
        {
          heading: '1. Expanding Any Expression to Canonical SOP (Multiply Missing Variables by V + V\')',
          steps: [
            'Identify which variable(s) of the function are missing from each product term.',
            'Multiply (AND) the term by (V + V\') = 1 for every missing variable V (Identity & Complement Laws).',
            'Expand using the Distributive Law.',
            'Drop duplicate minterms using the Idempotent Law (X + X = X) and arrange in ascending binary order.',
          ],
          codeTitle: 'Worked Example (Worksheet Section C Q1): Canonical SOP of F(X, Y, Z) = X + Y\'Z',
          code: `Given: F(X, Y, Z) = X + Y'Z

Term 1 (X) is missing Y and Z:
  X = X · (Y + Y') · (Z + Z')
    = (XY + XY') · (Z + Z')
    = XYZ + XYZ' + XY'Z + XY'Z'        -> minterms m7, m6, m5, m4

Term 2 (Y'Z) is missing X:
  Y'Z = (X + X') · Y'Z
      = XY'Z + X'Y'Z                   -> minterms m5, m1

Combine and remove duplicate XY'Z (Idempotent Law: m5 + m5 = m5):
  Canonical SOP: F(X, Y, Z) = X'Y'Z + XY'Z' + XY'Z + XYZ' + XYZ
  Cardinal SOP : F(X, Y, Z) = Σ(1, 4, 5, 6, 7)`,
        },
        {
          heading: '2. Expanding Any Expression to Canonical POS (Add Missing Variables as V · V\')',
          steps: [
            'Identify which variable(s) are missing from each sum term.',
            'Add (OR) the term with (V · V\') = 0 for every missing variable V (Identity & Complement Laws).',
            'Split using the 2nd Distributive Law: A + (V · V\') = (A + V)(A + V\').',
            'Remove duplicate maxterms using the Idempotent Law (M · M = M).',
          ],
          codeTitle: 'Worked Example: Convert F(A, B, C) = (A + B)(B\' + C) to Canonical POS',
          code: `Given: F(A, B, C) = (A + B) · (B' + C)

Term 1 (A + B) is missing C:
  A + B = (A + B) + (C · C')
        = (A + B + C)(A + B + C')           -> M0, M1

Term 2 (B' + C) is missing A:
  B' + C = (A · A') + (B' + C)
         = (A + B' + C)(A' + B' + C)        -> M2, M6

Canonical POS: F(A, B, C) = (A + B + C)(A + B + C')(A + B' + C)(A' + B' + C)
Cardinal POS : F(A, B, C) = Π(0, 1, 2, 6)`,
        },
        {
          heading: '3. Fast SOP ↔ POS Interconversion Rule (Complement of Index Sets!)',
          paragraphs: [
            'Every row of a truth table produces EITHER output 1 (a Minterm) OR output 0 (a Maxterm) — never both! Therefore, the cardinal SOP indices and cardinal POS indices of the SAME function are exact set complements inside {0, 1, ..., 2ⁿ − 1}.',
          ],
          mathBlocks: [
            {
              label: 'SOP ↔ POS Complementary Index Identity',
              latex: String.raw`\sum(S) \equiv \prod\!\left(\{0, 1, \dots, 2^n - 1\} \setminus S\right)`,
            },
          ],
          codeTitle: 'Worked Examples (Worksheet Section C Q2, Q3 & Q4)',
          code: `1) Worksheet C-Q2: Cardinal expression of F(A,B,C) = (A+B+C)(A+B'+C)(A'+B+C')
   Convert each maxterm (0 = letter, 1 = prime):
     (A+B+C) -> 000 = M0,   (A+B'+C) -> 010 = M2,   (A'+B+C') -> 101 = M5
   Cardinal POS: F(A, B, C) = Π(0, 2, 5)
   Equivalent Cardinal SOP  = Σ(1, 3, 4, 6, 7)

2) Worksheet C-Q3: Canonical POS of F(P, Q, R) = Π(0, 2, 5, 7)
   M0(000) = (P+Q+R),   M2(010) = (P+Q'+R),   M5(101) = (P'+Q+R'),   M7(111) = (P'+Q'+R')
   Canonical POS: F(P, Q, R) = (P+Q+R)(P+Q'+R)(P'+Q+R')(P'+Q'+R')

3) Worksheet C-Q4: Convert F(A,B,C,D) = Σ(1, 3, 5, 7, 9, 11) to Cardinal POS
   Universe for 4 variables = {0, 1, ..., 15}
   Missing indices = {0, 2, 4, 6, 8, 10, 12, 13, 14, 15}
   Cardinal POS: F(A, B, C, D) = Π(0, 2, 4, 6, 8, 10, 12, 13, 14, 15)`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: KARNAUGH MAPS (K-MAPS) FUNDAMENTALS & 3-VARIABLE K-MAPS
    // =========================================================================
    {
      id: 'c12-kmap-fundamentals-3var',
      title: '3. Karnaugh Maps (K-Maps) Fundamentals: Gray Code, Grouping Rules & 3-Variable K-Maps',
      readTime: '12 min read',
      seo: {
        slug: 'isc-class-12-karnaugh-map-gray-code-rules-3-variable',
        title: 'Karnaugh Map (K-Map) Rules, Gray Code & 3-Variable K-Maps | ISC Class 12',
        h1: 'Karnaugh Maps (K-Maps) Fundamentals, Gray Code Ordering & 3-Variable K-Maps',
        description:
          'Understand Gray Code numbering (00, 01, 11, 10), Octet/Quad/Pair elimination rules, and visual solved 3-variable SOP & POS K-Map examples for ISC Class 12.',
        keywords: ['Karnaugh Map rules', 'Gray code K-Map', '3-variable K-Map', 'Octet Quad Pair'],
      },
      blocks: [
        {
          heading: 'Why K-Maps Use Gray Code (00, 01, 11, 10) Instead of Binary Order',
          paragraphs: [
            'A Karnaugh Map (K-Map), invented by Maurice Karnaugh, is a graphical grid method for simplifying Boolean expressions systematically without guessing algebraic laws. Each cell corresponds to one row of the truth table (one minterm or maxterm).',
            'Adjacent rows and columns are ordered in Gray Code: 00 → 01 → 11 → 10 (NOT 00, 01, 10, 11!). In Gray Code, any two neighboring cells — INCLUDING wrap-around edges (top↔bottom, left↔right) — differ in ONLY ONE variable, allowing that variable to cancel out via (X + X\') = 1 or (X · X\') = 0!',
          ],
          table: {
            headers: ['Group Size (2^k cells)', 'Group Name', 'Variables Eliminated (k)', 'Remaining Literals in 4-Var Map', 'Remaining Literals in 3-Var Map'],
            rows: [
              ['16 cells (2⁴)', 'Full Map (16-cell)', '4 variables', 'Constant 1 (SOP) or 0 (POS)', '—'],
              ['8 cells (2³)', 'Octet', '3 variables', '1 literal (e.g., B\')', 'Constant 1 (SOP) or 0 (POS)'],
              ['4 cells (2²)', 'Quad', '2 variables', '2 literals (e.g., A\'C\')', '1 literal (e.g., C\')'],
              ['2 cells (2¹)', 'Pair', '1 variable', '3 literals (e.g., AB\'D)', '2 literals (e.g., A\'C)'],
              ['1 cell (2⁰)', 'Single (Isolated)', '0 variables', '4 literals (full minterm/maxterm)', '3 literals'],
            ],
          },
        },
        {
          heading: 'The 7 Golden Rules of K-Map Grouping (ISC Marking Scheme)',
          steps: [
            'Plot 1s for SOP (Σ) or 0s for POS (Π) into their exact decimal cell positions.',
            'Every group MUST be rectangular (horizontal/vertical ONLY — NEVER diagonal!) and contain a power-of-2 count of cells: 16, 8 (Octet), 4 (Quad), 2 (Pair), or 1.',
            'Always aim for the LARGEST possible valid groups first (Octets before Quads, Quads before Pairs) — larger groups eliminate more variables.',
            'Map Rolling (Wrap-Around): The top row is adjacent to the bottom row, the leftmost column is adjacent to the rightmost column, and all 4 corners form a valid Quad!',
            'Overlapping Is Allowed: A cell may belong to multiple groups IF doing so makes a group larger (e.g., turning a Pair into a Quad).',
            'Drop Redundant Groups: NEVER include a group whose cells are ALREADY 100% covered by other essential groups!',
            'Check Final Form: For SOP, AND common literals inside each group (1=A, 0=A\') then OR all groups. For POS, OR common literals inside each group (0=A, 1=A\') then AND all groups.',
          ],
        },
        {
          heading: '3-Variable K-Map Cell Reference & Visual Solved SOP / POS Examples',
          kmaps: [
            {
              title: '3-Variable K-Map Cell Index Reference — F(A, B, C)',
              subtitle: 'Notice Column 3 (11) and Column 4 (10) swap places due to Gray Code (0, 1, 3, 2 / 4, 5, 7, 6)',
              vars: ['A', 'B', 'C'],
              mode: 'SOP',
              showIndexOnly: true,
            },
            {
              title: 'Example 1 (3-Variable SOP): F(A, B, C) = Σ(0, 2, 3, 4, 6, 7)',
              subtitle: 'Left–Right wrap-around Quad {m0, m2, m4, m6} overlaps with Quad {m2, m3, m6, m7}',
              vars: ['A', 'B', 'C'],
              mode: 'SOP',
              ones: [0, 2, 3, 4, 6, 7],
              groups: [
                {
                  color: 'blue',
                  label: "Quad 1 (Left–Right Roll): {0, 2, 4, 6} → C'",
                  rects: [
                    { r1: 0, c1: 0, r2: 1, c2: 0, openLeft: true },
                    { r1: 0, c1: 3, r2: 1, c2: 3, openRight: true },
                  ],
                },
                {
                  color: 'emerald',
                  label: 'Quad 2 (Cols 11 & 10): {2, 3, 6, 7} → B',
                  rects: [{ r1: 0, c1: 2, r2: 1, c2: 3 }],
                },
              ],
              result: "F(A, B, C) = B + C'",
            },
            {
              title: 'Example 2 (3-Variable POS): F(A, B, C) = Π(0, 1, 4, 5, 7)',
              subtitle: 'Group 0s; remember POS labels use 0 = uncomplemented and 1 = complemented',
              vars: ['A', 'B', 'C'],
              mode: 'POS',
              zeros: [0, 1, 4, 5, 7],
              groups: [
                {
                  color: 'purple',
                  label: 'Quad 1 (Cols 00 & 01): {M0, M1, M4, M5} → (B)',
                  rects: [{ r1: 0, c1: 0, r2: 1, c2: 1 }],
                },
                {
                  color: 'amber',
                  label: "Pair 1 (Row 1, Cols 01 & 11): {M5, M7} → (A' + C')",
                  rects: [{ r1: 1, c1: 1, r2: 1, c2: 2 }],
                },
              ],
              result: "F(A, B, C) = B · (A' + C')",
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: 4-VARIABLE SOP K-MAPS (OCTETS, QUADS, ROLLING & REDUNDANCY)
    // =========================================================================
    {
      id: 'c12-kmap-4var-sop',
      title: '4. 4-Variable SOP K-Map Minimization (Octets, Quads, 4-Corner Rolling & Redundant Groups)',
      readTime: '14 min read',
      seo: {
        slug: 'isc-class-12-4-variable-sop-kmap-minimization-examples',
        title: '4-Variable SOP K-Map Minimization & Redundant Groups | ISC Class 12',
        h1: '4-Variable SOP Karnaugh Map Minimization — Octets, Quads, Map Rolling & Redundant Groups',
        description:
          'Master 4-variable SOP Karnaugh Maps with visual Gray Code cell indices (0–15), roll-over octets, 4-corner quads, and how to detect and eliminate redundant groups.',
        keywords: ['4-variable SOP K-Map', 'K-Map map rolling', 'Redundant group K-Map', 'ISC Class 12 K-Map'],
      },
      blocks: [
        {
          heading: 'Standard 4-Variable SOP K-Map Grid (Memorize Cell Positions 0–15!)',
          paragraphs: [
            'In a 4-variable K-Map, BOTH Row 3/Row 4 (11 before 10) AND Column 3/Column 4 (11 before 10) swap places according to Gray Code. Memorize this exact index layout before plotting any problem:',
          ],
          kmaps: [
            {
              title: '4-Variable SOP K-Map Cell Index Map — F(A, B, C, D)',
              subtitle: 'Row order: 00 (0–3), 01 (4–7), 11 (12–15), 10 (8–11)',
              vars: ['A', 'B', 'C', 'D'],
              mode: 'SOP',
              showIndexOnly: true,
            },
          ],
        },
        {
          heading: 'Solved Problem 1 (Worksheet Section E Q1 — Roll-Over Octet + Overlapping Quad)',
          paragraphs: [
            'Reduce F(A, B, C, D) = Σ(0, 1, 2, 3, 4, 5, 8, 9, 10, 11) using a 4-variable SOP K-Map. Notice how Row 00 and Row 10 roll around the top and bottom edges to form an 8-cell Octet!',
          ],
          kmaps: [
            {
              title: 'Worksheet E1: F(A, B, C, D) = Σ(0, 1, 2, 3, 4, 5, 8, 9, 10, 11)',
              subtitle: 'Top–Bottom Roll-Over Octet eliminates 3 variables (A, C, D), leaving only B\'',
              vars: ['A', 'B', 'C', 'D'],
              mode: 'SOP',
              ones: [0, 1, 2, 3, 4, 5, 8, 9, 10, 11],
              groups: [
                {
                  color: 'blue',
                  label: "Octet (Top–Bottom Roll): {0, 1, 2, 3, 8, 9, 10, 11} → B'",
                  rects: [
                    { r1: 0, c1: 0, r2: 0, c2: 3, openTop: true },
                    { r1: 3, c1: 0, r2: 3, c2: 3, openBottom: true },
                  ],
                },
                {
                  color: 'emerald',
                  label: "Quad (Overlapping): {0, 1, 4, 5} → A'C'",
                  rects: [{ r1: 0, c1: 0, r2: 1, c2: 1 }],
                },
              ],
              result: "F(A, B, C, D) = B' + A'C'",
            },
          ],
        },
        {
          heading: 'Solved Problem 2 (Worksheet Section E Q3 — All 3 Map-Rolling Types + 4-Corner Quad)',
          paragraphs: [
            'A truth table has output 1 for inputs (A,B,C,D): 0000, 0001, 0010, 0100, 0101, 0110, 1000, 1001, 1010 — i.e., F(A, B, C, D) = Σ(0, 1, 2, 4, 5, 6, 8, 9, 10). This classic problem exercises normal grouping, left–right rolling, top–bottom rolling, AND 4-corner rolling all in one map!',
          ],
          kmaps: [
            {
              title: 'Worksheet E3: F(A, B, C, D) = Σ(0, 1, 2, 4, 5, 6, 8, 9, 10)',
              subtitle: 'All 4 Quads are essential: m5, m6, m9, and m10 each have only ONE Quad covering them',
              vars: ['A', 'B', 'C', 'D'],
              mode: 'SOP',
              ones: [0, 1, 2, 4, 5, 6, 8, 9, 10],
              groups: [
                {
                  color: 'blue',
                  label: "Quad 1 (Top-Left): {0, 1, 4, 5} → A'C'",
                  rects: [{ r1: 0, c1: 0, r2: 1, c2: 1 }],
                },
                {
                  color: 'emerald',
                  label: "Quad 2 (Left–Right Roll): {0, 2, 4, 6} → A'D'",
                  rects: [
                    { r1: 0, c1: 0, r2: 1, c2: 0, openLeft: true },
                    { r1: 0, c1: 3, r2: 1, c2: 3, openRight: true },
                  ],
                },
                {
                  color: 'amber',
                  label: "Quad 3 (Top–Bottom Roll): {0, 1, 8, 9} → B'C'",
                  rects: [
                    { r1: 0, c1: 0, r2: 0, c2: 1, openTop: true },
                    { r1: 3, c1: 0, r2: 3, c2: 1, openBottom: true },
                  ],
                },
                {
                  color: 'purple',
                  label: "Quad 4 (4-Corner Roll): {0, 2, 8, 10} → B'D'",
                  rects: [
                    { r1: 0, c1: 0, r2: 0, c2: 0, openTop: true, openLeft: true },
                    { r1: 0, c1: 3, r2: 0, c2: 3, openTop: true, openRight: true },
                    { r1: 3, c1: 0, r2: 3, c2: 0, openBottom: true, openLeft: true },
                    { r1: 3, c1: 3, r2: 3, c2: 3, openBottom: true, openRight: true },
                  ],
                },
              ],
              result: "F(A, B, C, D) = A'C' + A'D' + B'C' + B'D'",
            },
          ],
        },
        {
          heading: 'Crucial Board Trap: Identifying & Eliminating a Redundant Group!',
          paragraphs: [
            'A Redundant Group is a group whose 1s (or 0s) are EVERY ONE already covered by other essential groups. In the K-Map below, the tempting dashed red central Quad {5, 7, 13, 15} (= BD) MUST BE DROPPED because every one of its four 1s is already covered by the four essential outer Pairs!',
          ],
          kmaps: [
            {
              title: 'Redundant-Quad Trap: F(A, B, C, D) = Σ(1, 5, 6, 7, 11, 12, 13, 15)',
              subtitle: 'Dashed red Quad BD is 100% covered by the 4 essential outer pairs — DO NOT include it!',
              vars: ['A', 'B', 'C', 'D'],
              mode: 'SOP',
              ones: [1, 5, 6, 7, 11, 12, 13, 15],
              groups: [
                {
                  color: 'blue',
                  label: "Pair 1 (Essential for m1): {1, 5} → A'C'D",
                  rects: [{ r1: 0, c1: 1, r2: 1, c2: 1 }],
                },
                {
                  color: 'emerald',
                  label: "Pair 2 (Essential for m6): {6, 7} → A'BC",
                  rects: [{ r1: 1, c1: 2, r2: 1, c2: 3 }],
                },
                {
                  color: 'amber',
                  label: "Pair 3 (Essential for m12): {12, 13} → ABC'",
                  rects: [{ r1: 2, c1: 0, r2: 2, c2: 1 }],
                },
                {
                  color: 'purple',
                  label: 'Pair 4 (Essential for m11): {11, 15} → ACD',
                  rects: [{ r1: 2, c1: 2, r2: 3, c2: 2 }],
                },
                {
                  color: 'rose',
                  dashed: true,
                  label: 'DROP REDUNDANT QUAD: {5, 7, 13, 15} (BD — already 100% covered!)',
                  rects: [{ r1: 1, c1: 1, r2: 2, c2: 2 }],
                },
              ],
              result: "F(A, B, C, D) = A'C'D + A'BC + ABC' + ACD  (4 terms, NOT 5!)",
            },
          ],
          callout: {
            type: 'warning',
            title: '3-Second Redundancy Check Before Writing Your Final Answer',
            text: 'After circling all groups, check each group one by one: "Does this group contain AT LEAST ONE cell that no other group covers?" If the answer is NO, erase that group!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: 4-VARIABLE POS K-MAPS & DON'T CARE CONDITIONS (d)
    // =========================================================================
    {
      id: 'c12-kmap-4var-pos-dontcare',
      title: '5. 4-Variable POS K-Map Minimization & Don’t Care Conditions (d / X)',
      readTime: '13 min read',
      seo: {
        slug: 'isc-class-12-4-variable-pos-kmap-dont-care-conditions',
        title: '4-Variable POS K-Map & Don’t Care Conditions | ISC Class 12 CS Notes',
        h1: '4-Variable POS Karnaugh Map Minimization & Don’t Care Conditions (d)',
        description:
          'Visual guide to minimizing Product of Sums (POS) Boolean expressions using 4-variable K-Maps, converting SOP to POS on K-Maps, and handling Don’t Care conditions.',
        keywords: ['POS K-Map', '4-variable POS Karnaugh Map', 'Dont Care conditions K-Map', 'ISC Class 12 POS'],
      },
      blocks: [
        {
          heading: 'Standard 4-Variable POS K-Map Layout (Remember: 0 = Letter, 1 = Prime!)',
          paragraphs: [
            'For POS K-Maps, plot 0s at every Maxterm index Π(...), group adjacent 0s into Octets/Quads/Pairs, OR together the constant literals inside each group (0 = uncomplemented, 1 = complemented), and multiply (AND) all sum terms together.',
          ],
          kmaps: [
            {
              title: '4-Variable POS K-Map Cell Index Reference — F(A, B, C, D) = Π(...)',
              subtitle: '0 = uncomplemented literal (A, B, C, D) | 1 = complemented literal (A\', B\', C\', D\')',
              vars: ['A', 'B', 'C', 'D'],
              mode: 'POS',
              showIndexOnly: true,
            },
          ],
        },
        {
          heading: 'Solved POS Problems (Worksheet Section E Q2 & Q5)',
          paragraphs: [
            'In Worksheet E5, the problem gives SOP indices Σ(5, 6, 7, 8, 9, 12, 13, 14, 15) and asks for POS minimization — so first take the complement set inside {0..15} to obtain F(A, B, C, D) = Π(0, 1, 2, 3, 4, 10, 11).',
          ],
          kmaps: [
            {
              title: 'Worksheet E2 (POS): F(W, X, Y, Z) = Π(0, 2, 8, 10, 14, 15)',
              subtitle: '4-Corner Roll-Over Quad {M0, M2, M8, M10} + Pair {M14, M15}',
              vars: ['W', 'X', 'Y', 'Z'],
              mode: 'POS',
              zeros: [0, 2, 8, 10, 14, 15],
              groups: [
                {
                  color: 'purple',
                  label: 'Quad (4-Corner Roll): {M0, M2, M8, M10} → (X + Z)',
                  rects: [
                    { r1: 0, c1: 0, r2: 0, c2: 0, openTop: true, openLeft: true },
                    { r1: 0, c1: 3, r2: 0, c2: 3, openTop: true, openRight: true },
                    { r1: 3, c1: 0, r2: 3, c2: 0, openBottom: true, openLeft: true },
                    { r1: 3, c1: 3, r2: 3, c2: 3, openBottom: true, openRight: true },
                  ],
                },
                {
                  color: 'amber',
                  label: "Pair (Row 11): {M14, M15} → (W' + X' + Y')",
                  rects: [{ r1: 2, c1: 2, r2: 2, c2: 3 }],
                },
              ],
              result: "F(W, X, Y, Z) = (X + Z) · (W' + X' + Y')",
            },
            {
              title: 'Worksheet E5 (SOP → POS): F(A, B, C, D) = Π(0, 1, 2, 3, 4, 10, 11)',
              subtitle: 'Converted from Σ(5, 6, 7, 8, 9, 12, 13, 14, 15) by taking missing indices',
              vars: ['A', 'B', 'C', 'D'],
              mode: 'POS',
              zeros: [0, 1, 2, 3, 4, 10, 11],
              groups: [
                {
                  color: 'blue',
                  label: 'Quad 1 (Row 00): {M0, M1, M2, M3} → (A + B)',
                  rects: [{ r1: 0, c1: 0, r2: 0, c2: 3 }],
                },
                {
                  color: 'emerald',
                  label: "Quad 2 (Top–Bottom Roll): {M2, M3, M10, M11} → (B + C')",
                  rects: [
                    { r1: 0, c1: 2, r2: 0, c2: 3, openTop: true },
                    { r1: 3, c1: 2, r2: 3, c2: 3, openBottom: true },
                  ],
                },
                {
                  color: 'amber',
                  label: 'Pair 1 (Col 00): {M0, M4} → (A + C + D)',
                  rects: [{ r1: 0, c1: 0, r2: 1, c2: 0 }],
                },
              ],
              result: "F(A, B, C, D) = (A + B) · (B + C') · (A + C + D)",
            },
          ],
        },
        {
          heading: 'Don’t Care Conditions — d(...) / X (Worksheet Section E Q4)',
          paragraphs: [
            'In digital hardware (such as BCD 0–9 circuits where binary 10–15 never occur), certain input combinations are impossible or their output does not matter. These are called Don’t Care conditions, denoted by d(...) and marked as X on the K-Map.',
          ],
          bullets: [
            'Golden Rule of Don’t Cares: Treat an X as 1 (in SOP) or 0 (in POS) ONLY IF it helps enlarge a group covering mandatory 1s/0s!',
            'NEVER form a group made EXCLUSIVELY of Don’t Cares, and leave unused X cells uncovered.',
          ],
          kmaps: [
            {
              title: 'Worksheet E4 (Don’t Cares): F(A, B, C, D) = Σ(1, 3, 7, 11, 15) + d(0, 2, 5)',
              subtitle: 'Mandatory 1s = {1, 3, 7, 11, 15}; m1 can pair with Don’t Cares in TWO equally minimal ways',
              vars: ['A', 'B', 'C', 'D'],
              mode: 'SOP',
              ones: [1, 3, 7, 11, 15],
              dontCares: [0, 2, 5],
              groups: [
                {
                  color: 'blue',
                  label: 'Essential Quad (Col 11): {3, 7, 11, 15} → CD',
                  rects: [{ r1: 0, c1: 2, r2: 3, c2: 2 }],
                },
                {
                  color: 'emerald',
                  label: "Option A Quad (Row 00, uses d0 & d2): {d0, 1, 3, d2} → A'B'",
                  rects: [{ r1: 0, c1: 0, r2: 0, c2: 3 }],
                },
                {
                  color: 'amber',
                  dashed: true,
                  label: "Option B Alt. Quad (uses d5 instead): {1, 3, d5, 7} → A'D",
                  rects: [{ r1: 0, c1: 1, r2: 1, c2: 2 }],
                },
              ],
              result: "F = CD + A'B'   (OR equally minimal: F = CD + A'D)",
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: ISC 10-MARK BOARD PROBLEMS (WORD PROBLEM -> K-MAP -> CIRCUIT)
    // =========================================================================
    {
      id: 'c12-kmap-isc-word-problems',
      title: '6. ISC 10-Mark Board Problems: Word Problem → Truth Table → K-Map → Logic Circuit',
      readTime: '14 min read',
      seo: {
        slug: 'isc-class-12-kmap-word-problems-truth-table-logic-circuit',
        title: 'ISC Class 12 10-Mark K-Map Word Problems & Logic Circuits | Pi & Pixels',
        h1: 'ISC Class 12 10-Mark Board Problems: Real-World Scenario to K-Map & Logic Gate Circuit',
        description:
          'Full solved 10-mark ISC Class 12 Section A word problems covering 16-row truth tables, visual SOP/POS K-Map minimization, and Basic / NAND-only / NOR-only gate circuits.',
        keywords: ['ISC 10 mark K-Map question', 'Truth table to K-Map', 'NAND only circuit', 'NOR only circuit'],
      },
      blocks: [
        {
          heading: 'ISC Section A 10-Mark Question Blueprint',
          steps: [
            'Part (a) [5 Marks]: Carefully read every approval/alarm criterion, construct the complete 16-row truth table (0000 to 1111) with output column X, and list the SOP expression Σ(...) (or POS Π(...)).',
            'Part (b) [5 Marks]: Plot the 4-variable K-Map with proper Gray Code labels, clearly name every Octet/Quad/Pair and its cell numbers, write the final reduced expression, and draw the required logic gate diagram (Basic Gates, NAND-only, or NOR-only).',
          ],
        },
        {
          heading: 'Board Problem 1 (SOP + NAND-Only): Automated Exam Hall Verification System',
          paragraphs: [
            'An automated exam hall gate opens (X = 1) for a candidate based on 4 binary inputs (1 = YES, 0 = NO): I (Valid Student ID), A (Admit Card present), U (Proper Uniform), L (Arrived Late). The gate opens if ANY of the following criteria is met:',
          ],
          bullets: [
            'Criterion 1: Candidate has a Valid ID AND Admit Card (regardless of uniform or lateness).',
            'Criterion 2: Candidate has Admit Card, Proper Uniform, AND is NOT Late.',
            'Criterion 3: Candidate has Valid ID, Proper Uniform, AND is NOT Late.',
            'Criterion 4: Candidate has NEITHER Valid ID NOR Admit Card, but wears Proper Uniform AND is NOT Late (temporary verification pass).',
          ],
          qa: [
            {
              question: 'Show Complete 10-Mark Solution (Truth Table, Visual K-Map Reduction & 3-Gate NAND-Only Circuit)',
              answer: 'Checking all 16 combinations yields X = 1 at indices 2, 6, 10, 12, 13, 14, 15. On the K-Map below, Row 11 forms Quad IA and Column 10 forms Quad UL\', collapsing the entire system to X = I·A + U·L\'!',
              kmap: {
                title: 'Board Problem 1 (SOP): X(I, A, U, L) = Σ(2, 6, 10, 12, 13, 14, 15)',
                subtitle: 'Two clean Quads eliminate 2 variables each',
                vars: ['I', 'A', 'U', 'L'],
                mode: 'SOP',
                ones: [2, 6, 10, 12, 13, 14, 15],
                groups: [
                  {
                    color: 'blue',
                    label: 'Quad 1 (Row 11): {12, 13, 14, 15} → I · A',
                    rects: [{ r1: 2, c1: 0, r2: 2, c2: 3 }],
                  },
                  {
                    color: 'emerald',
                    label: "Quad 2 (Col 10): {2, 6, 10, 14} → U · L'",
                    rects: [{ r1: 0, c1: 3, r2: 3, c2: 3 }],
                  },
                ],
                result: "X(I, A, U, L) = I·A + U·L'",
              },
              code: `Step 1: Minterms where X = 1
  • Criterion 1 (I·A)        -> 1100(12), 1101(13), 1110(14), 1111(15)
  • Criterion 2 (A·U·L')     -> 0110(6),  1110(14)
  • Criterion 3 (I·U·L')     -> 1010(10), 1110(14)
  • Criterion 4 (I'·A'·U·L') -> 0010(2)
  Cardinal SOP: X(I, A, U, L) = Σ(2, 6, 10, 12, 13, 14, 15)

Step 2: NAND-Only Logic Circuit (Double Complement: X = ((IA)' · (UL')')')
  Gate 1 (NAND): inputs (I, A)   -->  (I · A)'
  Gate 2 (NAND): inputs (U, L')  -->  (U · L')'
  Gate 3 (NAND): inputs (G1, G2) -->  ((I·A)' · (U·L')')' = I·A + U·L'`,
            },
          ],
        },
        {
          heading: 'Board Problem 2 (Classic ISC POS + NOR-Only): F(A, B, C, D) = Π(0, 1, 2, 3, 5, 7, 8, 9, 10, 11)',
          qa: [
            {
              question: 'Show Complete Visual POS K-Map Reduction & NOR-Only Circuit Blueprint',
              answer: 'Forms one Top–Bottom Roll-Over Octet (Rows 00 & 10) and one Quad (Cols 01 & 11 of Rows 00 & 01), reducing to just two sum terms: B · (A + D\')!',
              kmap: {
                title: 'Board Problem 2 (POS): F(A, B, C, D) = Π(0, 1, 2, 3, 5, 7, 8, 9, 10, 11)',
                subtitle: 'Top–Bottom Roll-Over Octet + Overlapping Quad of 0s',
                vars: ['A', 'B', 'C', 'D'],
                mode: 'POS',
                zeros: [0, 1, 2, 3, 5, 7, 8, 9, 10, 11],
                groups: [
                  {
                    color: 'purple',
                    label: 'Octet (Top–Bottom Roll): {M0, M1, M2, M3, M8, M9, M10, M11} → (B)',
                    rects: [
                      { r1: 0, c1: 0, r2: 0, c2: 3, openTop: true },
                      { r1: 3, c1: 0, r2: 3, c2: 3, openBottom: true },
                    ],
                  },
                  {
                    color: 'amber',
                    label: "Quad (Rows 00, 01 & Cols 01, 11): {M1, M3, M5, M7} → (A + D')",
                    rects: [{ r1: 0, c1: 1, r2: 1, c2: 2 }],
                  },
                ],
                result: "F(A, B, C, D) = B · (A + D')",
              },
              code: `NOR-Only Logic Circuit (Double Complement: F = ( B' + (A + D')' )')
  Gate 1 (NOR): inputs (A, D')   -->  (A + D')'
  Gate 2 (NOR): inputs (B', G1)  -->  (B' + (A + D')')' = B · (A + D')
  (Only 2 NOR gates when complemented inputs B', D' are available!)`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: COMPLETE PRACTICE BANK (ALL WORKSHEET SECTIONS A-F + 20 MCQS)
    // =========================================================================
    {
      id: 'c12-kmap-practice-bank',
      title: '7. Complete Practice Bank (ISC Worksheet Sections A–F Solved + 20 Board MCQs)',
      readTime: '22 min read',
      seo: {
        slug: 'isc-class-12-boolean-kmap-worksheet-solutions-mcqs',
        title: 'ISC Class 12 Boolean Algebra & K-Map Solved Worksheet + 20 MCQs',
        h1: 'ISC Class 12 Boolean Algebra & K-Map Complete Solved Worksheet & 20 Board MCQs',
        description:
          'Verified step-by-step solutions to ISC Class 12 Boolean Algebra & Karnaugh Map worksheet questions plus 20 exam-focused Multiple Choice Questions.',
        keywords: ['ISC Class 12 K-Map MCQs', 'Boolean Algebra worksheet answers', 'ISC Computer Science practice'],
      },
      blocks: [
        {
          heading: 'Part A: Remaining Worksheet Solutions (Sections A, B, D & F — Complete Verification)',
          qa: [
            {
              question: 'Section A (Propositional Logic Review — Q1, Q2, Q3):\n1) Write Converse, Inverse & Contrapositive of: "If a student studies consistently, then they will score high marks."\n2) State Converse & Contrapositive of p → (~q ∨ r).\n3) Is the contrapositive logically equivalent to the original statement?',
              answer: '1) Let p: "A student studies consistently", q: "They will score high marks".\n• Converse (q → p): "If a student scores high marks, then they study consistently."\n• Inverse (~p → ~q): "If a student does not study consistently, then they will not score high marks."\n• Contrapositive (~q → ~p): "If a student does not score high marks, then they did not study consistently."\n\n2) Given p → (~q ∨ r):\n• Converse: (~q ∨ r) → p\n• Contrapositive: ~(~q ∨ r) → ~p  ≡  (q ∧ ~r) → ~p (by De Morgan’s Law).\n\n3) YES — truth table columns for (p → q) and (~q → ~p) are both [1, 1, 0, 1] across rows (00, 01, 10, 11), proving logical equivalence.',
            },
            {
              question: 'Section B Q1: Find the complement of F(A, B, C) = (A + B\') · (A\' + C) · B and simplify it.',
              answer: 'Two equivalent routes both yield F\' = A\' + B\' + C\':',
              code: `Method 1 (De Morgan directly):
  F' = [(A + B') · (A' + C) · B]'
     = (A + B')' + (A' + C)' + B'      [De Morgan's Law]
     = A'B + AC' + B'                  [De Morgan's & Involution]
     = (B' + A'B) + AC'                [Commutative & Associative]
     = B' + A' + AC'                   [Elimination: B' + BA' = B' + A']
     = B' + (A' + C')                  [Elimination: A' + AC' = A' + C']
     = A' + B' + C'

Method 2 (Simplify F first, then complement):
  F  = (A + B') · B · (A' + C) = (AB + BB')(A' + C) = AB(A' + C) = ABC
  F' = (ABC)' = A' + B' + C'`,
            },
            {
              question: 'Section B (Q2–Q5), Section D (Q1–Q2) & Section F (Consensus Theorem + Dual): Show Compact Verified Solutions.',
              answer: 'All algebraic identities verified with Boolean law names:',
              code: `• B-Q2 Dual of X·(Y + Z) = (X·Y) + (X·Z):   X + (Y · Z) = (X + Y) · (X + Z)
• B-Q3 A + A'B = (A + A')(A + B) = 1·(A + B) = A + B   [2nd Dist, Comp, Identity]
• B-Q4 (X + Y)(X + Y') = X + Y·Y' = X + 0 = X          [2nd Dist, Comp, Identity]
• B-Q5 AB + AB' + A'C = A(B + B') + A'C = A + A'C = A + C
• D-Q1 P'Q'R' + P'Q'R + P'QR + P'QR' = P'Q'(R'+R) + P'Q(R+R') = P'(Q'+Q) = P'
• D-Q2 XYZ + XYZ' + XY'Z + X'YZ = XY + XZ + YZ         [Idempotent duplication of XYZ]
• F-Q1 Consensus: AB + A'C + BC = AB + A'C + BC(A + A')
       = AB(1 + C) + A'C(1 + B) = AB + A'C
       Dual Consensus: (A + B)(A' + C)(B + C) = (A + B)(A' + C)`,
            },
          ],
        },
        {
          heading: 'Part B: 20 ISC Class 12 Board-Style MCQs (Canonical Forms & K-Maps)',
          qa: [
            {
              question: 'MCQ 1. What is the Maxterm corresponding to binary input (A=1, B=0, C=1) i.e., M₅?\n(a) A·B\'·C   (b) A\' + B + C\'   (c) A + B\' + C   (d) A\'·B·C\'',
              answer: 'Correct Option: (b) A\' + B + C\' (In Maxterms: 0 = uncomplemented, 1 = complemented).',
            },
            {
              question: 'MCQ 2. What is the Minterm corresponding to binary input (A=0, B=1, C=1, D=0) i.e., m₆?\n(a) A + B\' + C\' + D   (b) A\'BCD\'   (c) AB\'C\'D   (d) A\'B\'CD',
              answer: 'Correct Option: (b) A\'BCD\' (In Minterms: 1 = uncomplemented, 0 = complemented).',
            },
            {
              question: 'MCQ 3. In a 4-variable K-Map, how many variables are eliminated by an Octet (8-cell group)?\n(a) 1   (b) 2   (c) 3   (d) 4',
              answer: 'Correct Option: (c) 3 variables (since 8 = 2³), leaving 4 − 3 = 1 literal.',
            },
            {
              question: 'MCQ 4. In a 4-variable K-Map, a Quad (4-cell group) leaves how many literals in its reduced term?\n(a) 1   (b) 2   (c) 3   (d) 4',
              answer: 'Correct Option: (b) 2 literals (eliminates 2 variables since 4 = 2²).',
            },
            {
              question: 'MCQ 5. Why do rows and columns of a K-Map follow the sequence 00, 01, 11, 10?\n(a) Binary order   (b) Gray Code — adjacent cells differ by strictly 1 bit   (c) Octal order   (d) Random order',
              answer: 'Correct Option: (b) Gray Code — ensures adjacent cells differ in only one variable so it cancels out.',
            },
            {
              question: 'MCQ 6. If F(A, B, C) = Σ(0, 2, 5, 7), then its equivalent Cardinal POS expression is:\n(a) Π(0, 2, 5, 7)   (b) Π(1, 3, 4, 6)   (c) Π(1, 3, 5, 7)   (d) Π(0, 4, 6)',
              answer: 'Correct Option: (b) Π(1, 3, 4, 6) (missing indices from {0..7}).',
            },
            {
              question: 'MCQ 7. In a 4-variable SOP K-Map, which 4 cells form the 4-Corner Roll-Over Quad?\n(a) {0, 1, 2, 3}   (b) {0, 2, 8, 10}   (c) {0, 4, 8, 12}   (d) {5, 7, 13, 15}',
              answer: 'Correct Option: (b) {0, 2, 8, 10} — reduces to B\'D\' in SOP (or B + D in POS).',
            },
            {
              question: 'MCQ 8. What is the reduced SOP term for the 4-Corner Quad {m0, m2, m8, m10} in F(A, B, C, D)?\n(a) BD   (b) B\'D\'   (c) A\'C\'   (d) AC',
              answer: 'Correct Option: (b) B\'D\' (Rows 00 & 10 keep B=0; Cols 00 & 10 keep D=0).',
            },
            {
              question: 'MCQ 9. What is the reduced POS sum term for the 4-Corner Quad {M0, M2, M8, M10} in F(A, B, C, D)?\n(a) (B\' + D\')   (b) (B + D)   (c) (A + C)   (d) (B · D)',
              answer: 'Correct Option: (b) (B + D) (B=0 and D=0 stay uncomplemented in POS!).',
            },
            {
              question: 'MCQ 10. A Boolean expression in which EVERY term contains ALL variables of the function is called:\n(a) Minimal form   (b) Canonical (Standard) form   (c) Cardinal form   (d) Redundant form',
              answer: 'Correct Option: (b) Canonical (Standard) form.',
            },
            {
              question: 'MCQ 11. How many total cells does a 4-variable Karnaugh Map contain?\n(a) 4   (b) 8   (c) 12   (d) 16',
              answer: 'Correct Option: (d) 16 (2⁴ = 16).',
            },
            {
              question: 'MCQ 12. Which of the following is NOT a valid K-Map group size?\n(a) 2   (b) 4   (c) 6   (d) 8',
              answer: 'Correct Option: (c) 6 (valid sizes must strictly be powers of 2: 1, 2, 4, 8, 16).',
            },
            {
              question: 'MCQ 13. What is the relationship between Minterm m_k and Maxterm M_k of the same decimal index k?\n(a) m_k = M_k   (b) m_k = (M_k)\'   (c) m_k + M_k = 0   (d) No relation',
              answer: 'Correct Option: (b) m_k = (M_k)\' (by De Morgan’s Law).',
            },
            {
              question: 'MCQ 14. In a K-Map, a group whose cells are ALL already covered by other essential groups is called:\n(a) Essential Prime Implicant   (b) Redundant Group   (c) Octet   (d) Don’t Care Group',
              answer: 'Correct Option: (b) Redundant Group (must be dropped for minimal expression).',
            },
            {
              question: 'MCQ 15. Which rule about Don’t Care (X) cells on a K-Map is TRUE?\n(a) Every X MUST be covered in the final expression   (b) X cells can form a group by themselves   (c) X cells are included ONLY when they enlarge a group covering mandatory 1s/0s   (d) X cells are always treated as 0 in SOP',
              answer: 'Correct Option: (c) X cells are used only to create larger valid groups for mandatory 1s (SOP) or 0s (POS).',
            },
            {
              question: 'MCQ 16. If ALL 16 cells of a 4-variable SOP K-Map contain 1, the minimized expression is:\n(a) 0   (b) 1   (c) A + B + C + D   (d) ABCD',
              answer: 'Correct Option: (b) 1 (tautology — all 4 variables are eliminated).',
            },
            {
              question: 'MCQ 17. What is the Canonical SOP cardinal form of F(A, B, C) = A?\n(a) Σ(0, 1, 2, 3)   (b) Σ(4, 5, 6, 7)   (c) Σ(1, 3, 5, 7)   (d) Σ(2, 3, 6, 7)',
              answer: 'Correct Option: (b) Σ(4, 5, 6, 7) (all 4 binary rows where MSB A = 1: 100, 101, 110, 111).',
            },
            {
              question: 'MCQ 18. To expand a missing variable Z inside a POS sum term (X + Y), we apply:\n(a) (X + Y) · (Z + Z\')   (b) (X + Y) + (Z · Z\')   (c) (X + Y) + (Z + Z\')   (d) (X + Y) · Z',
              answer: 'Correct Option: (b) (X + Y) + (Z · Z\') = (X + Y + Z)(X + Y + Z\').',
            },
            {
              question: 'MCQ 19. In a 4-variable SOP K-Map, Row 11 (AB) consists of which decimal minterm indices?\n(a) 8, 9, 10, 11   (b) 12, 13, 14, 15   (c) 4, 5, 6, 7   (d) 0, 1, 2, 3',
              answer: 'Correct Option: (b) 12, 13, 14, 15 (placed left-to-right as 12, 13, 15, 14).',
            },
            {
              question: 'MCQ 20. Which 2-level universal gate structure directly implements a minimized POS expression like (A + B)(C + D\')?\n(a) NAND-NAND   (b) NOR-NOR   (c) XOR-AND   (d) AND-NOT only',
              answer: 'Correct Option: (b) NOR-NOR (whereas minimized SOP maps directly to NAND-NAND!).',
            },
          ],
        },
      ],
    },
  ],
};