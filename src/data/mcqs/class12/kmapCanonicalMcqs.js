export const c12KmapCanonicalMcqs = {
  id: 'c12-kmap-canonical',
  title: 'Canonical Forms (SOP/POS) & Karnaugh Maps',
  shortTitle: 'SOP/POS & K-Maps',
  description:
    'Minterms & Maxterms, Canonical vs. Cardinal SOP/POS conversions, Gray Code K-Map rules, 3-variable & 4-variable SOP/POS reductions, corner wrap-around rolling, redundant groups, Don’t-Cares & ISC Board problems.',
  questions: [
    // =========================================================================
    // SECTION 1: MINTERMS, MAXTERMS & CANONICAL / CARDINAL FORMS (Q1–Q9)
    // =========================================================================
    {
      id: 'C12-KM-01',
      number: 1,
      question: 'For a 3-variable Boolean function F(A, B, C), what is the algebraic minterm corresponding to m₅?',
      options: [
        "A'·B·C'",
        "A·B'·C",
        "A' + B + C'",
        "A + B' + C",
      ],
      correctIndex: 1,
      explanation:
        '5 in 3-bit binary is 101 (A = 1, B = 0, C = 1). In a minterm (product term), 1 is written uncomplemented and 0 is complemented, giving A·B\'·C.',
    },
    {
      id: 'C12-KM-02',
      number: 2,
      question: 'For a 3-variable Boolean function F(A, B, C), what is the algebraic maxterm corresponding to M₅?',
      options: [
        "A·B'·C",
        "A + B' + C",
        "A' + B + C'",
        "A'·B·C'",
      ],
      correctIndex: 2,
      explanation:
        '5 in binary is 101 (A = 1, B = 0, C = 1). In a maxterm (sum term), 0 is uncomplemented and 1 is complemented, so M₅ = A\' + B + C\'.',
    },
    {
      id: 'C12-KM-03',
      number: 3,
      question: 'What is the decimal index of the 4-variable minterm A\'·B·C·D\'?',
      options: [
        'm₅',
        'm₆',
        'm₉',
        'm₁₀',
      ],
      correctIndex: 1,
      explanation:
        'For minterms, complemented = 0 and uncomplemented = 1. Thus A\'·B·C·D\' maps to binary 0110, which equals decimal 6 (m₆).',
    },
    {
      id: 'C12-KM-04',
      number: 4,
      question: 'What is the decimal index of the 4-variable maxterm (A + B\' + C + D\')?',
      options: [
        'M₅',
        'M₆',
        'M₁₀',
        'M₁₂',
      ],
      correctIndex: 0,
      explanation:
        'For maxterms, uncomplemented = 0 and complemented = 1. Thus (A + B\' + C + D\') maps to binary 0101, which equals decimal 5 (M₅).',
    },
    {
      id: 'C12-KM-05',
      number: 5,
      question: 'By De Morgan’s Law, taking the complement of any minterm mᵢ produces:',
      options: [
        'The same minterm mᵢ',
        'The corresponding maxterm Mᵢ with the same index i',
        'The minterm m_(n - i)',
        'Always 0',
      ],
      correctIndex: 1,
      explanation:
        'For example, (m₅)\' = (A·B\'·C)\' = A\' + B + C\' = M₅. In general, (mᵢ)\' = Mᵢ and (Mᵢ)\' = mᵢ.',
    },
    {
      id: 'C12-KM-06',
      number: 6,
      question: 'Which of the following 3-variable expressions in (A, B, C) is written in Canonical (Standard) SOP form?',
      options: [
        "A·B + B'·C + A·B·C",
        "(A + B' + C) · (A' + B + C')",
        "A·B'·C + A'·B·C' + A·B·C",
        "A·B' + A'·C",
      ],
      correctIndex: 2,
      explanation:
        'In Canonical SOP form, every product term (minterm) must contain all variables of the function in either true or complemented form. Only A·B\'·C + A\'·B·C\' + A·B·C satisfies this.',
    },
    {
      id: 'C12-KM-07',
      number: 7,
      question: 'Convert the non-canonical expression F(A, B, C) = A·B + B\'·C into its Canonical SOP cardinal form:',
      options: [
        'Σ(1, 3, 6, 7)',
        'Σ(1, 5, 6, 7)',
        'Σ(0, 2, 4, 5)',
        'Σ(2, 5, 6, 7)',
      ],
      correctIndex: 1,
      explanation:
        'Expand missing literals: A·B = A·B·(C + C\') = A·B·C (111 = 7) + A·B·C\' (110 = 6); B\'·C = (A + A\')·B\'·C = A·B\'·C (101 = 5) + A\'·B\'·C (001 = 1). Combining gives Σ(1, 5, 6, 7).',
    },
    {
      id: 'C12-KM-08',
      number: 8,
      question: 'If a 3-variable function is given by F(A, B, C) = Σ(0, 2, 4, 5, 7), what is its equivalent Canonical POS cardinal form?',
      options: [
        'Π(0, 2, 4, 5, 7)',
        'Π(1, 3, 6)',
        'Π(1, 3, 5)',
        'Π(2, 4, 6)',
      ],
      correctIndex: 1,
      explanation:
        'For 3 variables, total indices are 0 through 7. The POS form Π lists all remaining indices not present in Σ: {0..7} − {0, 2, 4, 5, 7} = {1, 3, 6}, so F = Π(1, 3, 6).',
    },
    {
      id: 'C12-KM-09',
      number: 9,
      question: 'If F(A, B, C, D) = Π(0, 1, 4, 5, 8, 9, 12, 13), what is the Canonical SOP cardinal expression for its COMPLEMENT F\'(A, B, C, D)?',
      options: [
        'Σ(2, 3, 6, 7, 10, 11, 14, 15)',
        'Σ(0, 1, 4, 5, 8, 9, 12, 13)',
        'Π(0, 1, 4, 5, 8, 9, 12, 13)',
        'Σ(0, 2, 4, 6, 8, 10, 12, 14)',
      ],
      correctIndex: 1,
      explanation:
        'F = Π(0, 1, 4, 5, 8, 9, 12, 13) means F evaluates to 0 at those exact indices. Therefore its complement F\' evaluates to 1 at those same indices, giving F\' = Σ(0, 1, 4, 5, 8, 9, 12, 13).',
    },

    // =========================================================================
    // SECTION 2: KARNAUGH MAP FUNDAMENTALS & GROUPING RULES (Q10–Q16)
    // =========================================================================
    {
      id: 'C12-KM-10',
      number: 10,
      question: 'Why are the rows and columns of a 4-variable Karnaugh Map labeled in the sequence 00, 01, 11, 10 instead of 00, 01, 10, 11?',
      options: [
        'To sort minterms in ascending decimal order',
        'Because Gray Code ensures any two adjacent cells differ in exactly one variable',
        'To reduce the number of cells from 16 to 12',
        'Because binary 10 cannot be represented next to 01 in hardware',
      ],
      correctIndex: 1,
      explanation:
        'Gray Code guarantees that every pair of horizontally or vertically adjacent cells (including wrap-around edges) differs by only 1 bit, allowing that variable to be eliminated via A + A\' = 1.',
    },
    {
      id: 'C12-KM-11',
      number: 11,
      question: 'In a 4-variable Karnaugh Map, how many variables are eliminated by a Pair (2 cells), a Quad (4 cells), and an Octet (8 cells) respectively?',
      options: [
        '2, 4, and 8 variables',
        '3, 2, and 1 variables',
        '1, 2, and 3 variables',
        '1, 3, and 4 variables',
      ],
      correctIndex: 2,
      explanation:
        'A group of 2^k cells always eliminates k variables: a Pair (2¹) eliminates 1 variable (leaving 3 literals), a Quad (2²) eliminates 2 variables (leaving 2 literals), and an Octet (2³) eliminates 3 variables (leaving 1 literal).',
    },
    {
      id: 'C12-KM-12',
      number: 12,
      question: 'Which of the following cell counts is NOT a valid group size in a Karnaugh Map?',
      options: [
        '2',
        '4',
        '6',
        '8',
      ],
      correctIndex: 2,
      explanation:
        'K-Map groups must strictly contain a power-of-2 number of adjacent cells (1, 2, 4, 8, or 16). A 6-cell rectangle (3×2) is invalid because 6 is not a power of 2.',
    },
    {
      id: 'C12-KM-13',
      number: 13,
      question: 'In a standard 4-variable K-Map (rows AB = 00, 01, 11, 10; columns CD = 00, 01, 11, 10), which four cell indices form the 4-corner wrap-around Quad?',
      options: [
        '0, 3, 12, 15',
        '0, 2, 8, 10',
        '0, 2, 12, 14',
        '1, 3, 9, 11',
      ],
      correctIndex: 1,
      explanation:
        'The four corner coordinates are (00,00) = 0, (00,10) = 2, (10,00) = 8, and (10,10) = 10. Because the top/bottom and left/right edges roll around, cells 0, 2, 8, and 10 are mutually adjacent.',
    },
    {
      id: 'C12-KM-14',
      number: 14,
      question: 'What defines a REDUNDANT group in a Karnaugh Map?',
      options: [
        'Any group formed by wrapping around the edges of the K-Map',
        'Any group that overlaps with another group in at least one cell',
        'A group whose cells are ALL already covered by other essential groups',
        'A single isolated cell (1-cell group) that cannot pair with any neighbor',
      ],
      correctIndex: 2,
      explanation:
        'Overlapping is allowed when it creates a larger group to cover an uncovered cell, but a group is redundant if EVERY one of its cells is already covered by other chosen groups. Redundant groups must be dropped for minimal reduction.',
    },
    {
      id: 'C12-KM-15',
      number: 15,
      question: 'When reducing a Canonical POS expression F(A, B, C, D) = Π(...) on a Karnaugh Map, which convention is followed?',
      options: [
        'Plot 1s in the listed cells; 0 means complemented and 1 means uncomplemented',
        'Plot 0s in the listed cells; 0 means uncomplemented and 1 means complemented',
        'Plot 0s in the listed cells; 0 means complemented and 1 means uncomplemented',
        'Plot 1s in all cells and group only diagonally adjacent cells',
      ],
      correctIndex: 1,
      explanation:
        'In a POS K-Map, 0s are plotted in the specified maxterm cells and grouped into sum terms where 0 = uncomplemented literal and 1 = complemented literal (e.g., AB = 01 maps to A + B\').',
    },
    {
      id: 'C12-KM-16',
      number: 16,
      question: 'If all 16 cells of a 4-variable SOP Karnaugh Map contain 1s, what is the minimized Boolean expression?',
      options: [
        '0',
        '1',
        'A + B + C + D',
        'A·B·C·D',
      ],
      correctIndex: 1,
      explanation:
        'A 16-cell group (2⁴) eliminates all 4 variables, reducing the function to the constant tautology 1.',
    },

    // =========================================================================
    // SECTION 3: 3-VARIABLE & 4-VARIABLE SOP K-MAP REDUCTIONS (Q17–Q23)
    // =========================================================================
    {
      id: 'C12-KM-17',
      number: 17,
      question: 'Reduce the 3-variable SOP expression F(A, B, C) = Σ(0, 1, 2, 3, 6, 7) using a Karnaugh Map:',
      options: [
        "A' + B",
        "A + B'",
        "A'·B + C",
        "B + C'",
      ],
      correctIndex: 0,
      explanation:
        'Cells (0, 1, 2, 3) form a Quad covering the entire A = 0 row → A\'. Cells (2, 3, 6, 7) form a Quad covering the B = 1 columns → B. Combined minimal SOP = A\' + B.',
    },
    {
      id: 'C12-KM-18',
      number: 18,
      question: 'In a 4-variable SOP K-Map for F(A, B, C, D), what single reduced product term is obtained by grouping the 4 corner cells m₀, m₂, m₈, and m₁₀?',
      options: [
        "A'·C'",
        "B'·D'",
        'B·D',
        "B' + D'",
      ],
      correctIndex: 1,
      explanation:
        'Writing the 4 corners in binary: 0000 (0), 0010 (2), 1000 (8), 1010 (10). Variables A and C change, while B = 0 and D = 0 stay constant across all four cells, yielding B\'·D\'.',
    },
    {
      id: 'C12-KM-19',
      number: 19,
      question: 'Reduce the 4-variable SOP expression F(A, B, C, D) = Σ(0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 14):',
      options: [
        "A' + C'",
        "A' + D'",
        "A'·D'",
        "A + D'",
      ],
      correctIndex: 1,
      explanation:
        'Cells (0, 1, 2, 3, 4, 5, 6, 7) form an Octet with A = 0 → A\'. Cells (0, 2, 4, 6, 8, 10, 12, 14) form a wrap-around Octet across columns CD = 00 and 10 (where D = 0) → D\'. Total = A\' + D\'.',
    },
    {
      id: 'C12-KM-20',
      number: 20,
      question: 'Reduce the 4-variable SOP expression F(A, B, C, D) = Σ(0, 1, 4, 5, 10, 11, 14, 15):',
      options: [
        "A'·B' + A·B",
        "A'·C' + A·C",
        "B'·D' + B·D",
        "A'·D' + A·D",
      ],
      correctIndex: 1,
      explanation:
        'Quad 1 (0, 1, 4, 5) has A = 0 and C = 0 constant → A\'·C\'. Quad 2 (10, 11, 14, 15) has A = 1 and C = 1 constant → A·C. Minimal SOP = A\'·C\' + A·C.',
    },
    {
      id: 'C12-KM-21',
      number: 21,
      question: 'For F(A, B, C, D) = Σ(3, 4, 5, 7, 9, 13, 14, 15), the four essential pairs (4,5), (3,7), (9,13), and (14,15) cover all 1s. Which group is REDUNDANT and must be omitted?',
      options: [
        'Pair (4, 5) = A\'·B·C\'',
        'Pair (3, 7) = A\'·C·D',
        'Central Quad (5, 7, 13, 15) = B·D',
        'Pair (14, 15) = A·B·C',
      ],
      correctIndex: 2,
      explanation:
        'Cells 4, 3, 9, and 14 can each only be covered by their unique essential pairs (4,5), (3,7), (9,13), and (14,15). Because those four pairs already cover 5, 7, 13, and 15, the tempting central Quad (5, 7, 13, 15) = B·D is completely redundant.',
    },
    {
      id: 'C12-KM-22',
      number: 22,
      question: 'Reduce the 4-variable SOP expression F(A, B, C, D) = Σ(0, 2, 5, 7, 8, 10, 13, 15):',
      options: [
        "B'·D' + B·D",
        "A'·C' + A·C",
        "B'·C' + B·C",
        "B'·D + B·D'",
      ],
      correctIndex: 0,
      explanation:
        'The 4-corner wrap-around Quad (0, 2, 8, 10) reduces to B\'·D\', and the central 2×2 Quad (5, 7, 13, 15) reduces to B·D. Together they give B\'·D\' + B·D.',
    },
    {
      id: 'C12-KM-23',
      number: 23,
      question: 'Reduce the 4-variable SOP expression F(A, B, C, D) = Σ(0, 1, 2, 3, 8, 9, 12, 13):',
      options: [
        "A'·B' + B'·C'",
        "A'·B' + A·C'",
        "A'·B' + A·C' + B'·C'",
        "A'·C' + A·B'",
      ],
      correctIndex: 1,
      explanation:
        'Row Quad (0, 1, 2, 3) yields A\'·B\', and Quad (8, 9, 12, 13) yields A·C\'. The third possible Quad (0, 1, 8, 9) = B\'·C\' is redundant because all its cells are already covered.',
    },

    // =========================================================================
    // SECTION 4: POS K-MAPS, DON'T-CARES & ISC BOARD WORD PROBLEMS (Q24–Q30)
    // =========================================================================
    {
      id: 'C12-KM-24',
      number: 24,
      question: 'Reduce the 3-variable POS expression F(A, B, C) = Π(0, 1, 4, 5) using a Karnaugh Map:',
      options: [
        "B'",
        'B',
        'A + B',
        "B + C'",
      ],
      correctIndex: 1,
      explanation:
        'Plotting 0s at M₀ (000), M₁ (001), M₄ (100), and M₅ (101) forms a Quad where A and C vary while B = 0 stays constant. In POS, 0 is uncomplemented, so the reduced expression is simply B.',
    },
    {
      id: 'C12-KM-25',
      number: 25,
      question: 'In a 4-variable POS K-Map for F(A, B, C, D), grouping the four corner 0s at cells M₀, M₂, M₈, and M₁₀ produces which reduced sum term?',
      options: [
        "B'·D'",
        "B' + D'",
        'B + D',
        'A + C',
      ],
      correctIndex: 2,
      explanation:
        'Across cells 0000 (0), 0010 (2), 1000 (8), and 1010 (10), only B = 0 and D = 0 remain fixed. In POS form, 0 maps to an uncomplemented variable in a sum term, giving (B + D).',
    },
    {
      id: 'C12-KM-26',
      number: 26,
      question: 'Reduce the 4-variable POS expression F(A, B, C, D) = Π(0, 2, 4, 5, 6, 7, 8, 10, 12, 13, 14, 15):',
      options: [
        "B' · D",
        "B · D'",
        "B' + D",
        "A' · D",
      ],
      correctIndex: 0,
      explanation:
        'Octet 1 (4, 5, 6, 7, 12, 13, 14, 15) fixes B = 1 → B\'. Wrap-around Octet 2 (0, 2, 4, 6, 8, 10, 12, 14) fixes D = 0 → D. Multiplying the two POS terms gives B\' · D.',
    },
    {
      id: 'C12-KM-27',
      number: 27,
      question: 'Reduce the 4-variable POS expression F(A, B, C, D) = Π(0, 1, 4, 5, 10, 11, 14, 15):',
      options: [
        "(A' + C') · (A + C)",
        "(A' + B') · (A + B)",
        "(A + D) · (A' + D')",
        "A'·C' + A·C",
      ],
      correctIndex: 0,
      explanation:
        'Quad 1 (0, 1, 4, 5) fixes A = 0, C = 0 → (A + C). Quad 2 (10, 11, 14, 15) fixes A = 1, C = 1 → (A\' + C\'). Multiplying gives (A + C)·(A\' + C\') — equivalent to (A\' + C\')·(A + C).',
    },
    {
      id: 'C12-KM-28',
      number: 28,
      question: 'What is the correct rule for using Don’t-Care (× or d) cells while simplifying a Karnaugh Map?',
      options: [
        'Every Don’t-Care cell MUST be covered inside at least one group',
        'Don’t-Care cells must always be treated as 0',
        'Include a Don’t-Care cell ONLY when it helps form a larger valid group, and never make a group of only Don’t-Cares',
        'Don’t-Care cells can only be used in 3-variable K-Maps',
      ],
      correctIndex: 2,
      explanation:
        'Don’t-Care outputs can freely act as 1 or 0 to enlarge essential groups (eliminating more literals), but uncovered Don’t-Cares should simply be ignored.',
    },
    {
      id: 'C12-KM-29',
      number: 29,
      question: 'Using the Don’t-Care condition, minimize F(A, B, C, D) = Σ(0, 2, 8) + d(10):',
      options: [
        "A'·B'·D' + B'·C'·D'",
        "B'·D'",
        "A'·B'·C'·D'",
        "B' + D'",
      ],
      correctIndex: 1,
      explanation:
        'Treating Don’t-Care cell d(10) as 1 completes the 4-corner wrap-around Quad (0, 2, 8, 10), simplifying the entire expression cleanly to B\'·D\'.',
    },
    {
      id: 'C12-KM-30',
      number: 30,
      question: 'A university scholarship (X = 1) is granted if a candidate has high grades (G = 1) AND good attendance (A = 1), OR has sports excellence (S = 1) AND is NOT disqualified (D = 0). Which SOP expression models X(G, A, S, D)?',
      options: [
        "X = (G + A) · (S + D')",
        "X = G·A + S·D",
        "X = G·A + S·D'",
        "X = G'·A' + S·D'",
      ],
      correctIndex: 2,
      explanation:
        '"High grades AND good attendance" translates to G·A; "sports excellence AND NOT disqualified" translates to S·D\'. Combining both conditions with OR gives X = G·A + S·D\'.',
    },
  ],
};