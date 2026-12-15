// ============================================================================
// VISUAL DIAGRAM DEFINITIONS FOR ISC BOARD PYQ MARATHON
// ============================================================================

const CIRCUIT_NOR_SERIES = {
  type: 'circuit',
  preset: 'nor-series',
  caption: 'ISC Board Logic Hardware: Two 2-input NOR gates connected in series',
};

const CIRCUIT_THREE_GATE = {
  type: 'circuit',
  preset: 'three-gate-isc24',
  caption: 'ISC Combinational Circuit with inputs X, Y\' and Z\'',
};

const CIRCUIT_NAND_NAND = {
  type: 'circuit',
  preset: 'nand-nand-sop',
  caption: 'Two-level Universal NAND–NAND Network',
};

const KMAP_SOP_PYQ = {
  type: 'kmap',
  mode: 'SOP',
  rowVars: 'AB',
  colVars: 'CD',
  cells: [0, 1, 2, 3, 5, 7, 13, 15],
  groups: [
    { r: 0, c: 0, rs: 1, cs: 4, color: 'rgba(37, 99, 235, 0.14)', stroke: '#2563eb' },
    { r: 1, c: 1, rs: 2, cs: 2, color: 'rgba(5, 150, 105, 0.14)', stroke: '#059669' },
  ],
  caption: '4-Variable SOP Karnaugh Map for F(A, B, C, D) = Σ(0, 1, 2, 3, 5, 7, 13, 15)',
};

const KMAP_POS_PYQ = {
  type: 'kmap',
  mode: 'POS',
  rowVars: 'AB',
  colVars: 'CD',
  cells: [0, 1, 2, 3, 4, 6, 8, 10, 12, 14],
  groups: [
    { r: 0, c: 0, rs: 1, cs: 4, color: 'rgba(225, 29, 72, 0.11)', stroke: '#e11d48' },
  ],
  caption: '4-Variable POS Karnaugh Map for F(A, B, C, D) = Π(0, 1, 2, 3, 4, 6, 8, 10, 12, 14)',
};

const TREE_ISC_PYQ_1 = {
  type: 'tree',
  caption: 'ISC Board Binary Tree (Root: A — Level 0)',
  nodes: [
    { id: 'A', x: 270, y: 40, type: 'root' },
    { id: 'B', x: 150, y: 104, type: 'internal' },
    { id: 'C', x: 390, y: 104, type: 'internal' },
    { id: 'D', x: 95, y: 170, type: 'internal' },
    { id: 'E', x: 205, y: 170, type: 'leaf' },
    { id: 'F', x: 335, y: 170, type: 'internal' },
    { id: 'G', x: 445, y: 170, type: 'leaf' },
    { id: 'H', x: 52, y: 236, type: 'leaf' },
    { id: 'I', x: 138, y: 236, type: 'leaf' },
    { id: 'J', x: 380, y: 236, type: 'leaf' },
  ],
  edges: [
    ['A', 'B'], ['A', 'C'],
    ['B', 'D'], ['B', 'E'],
    ['D', 'H'], ['D', 'I'],
    ['C', 'F'], ['C', 'G'],
    ['F', 'J'],
  ],
};

const TREE_ISC_PYQ_2 = {
  type: 'tree',
  caption: 'ISC Board Binary Tree (Root: K — Level 0)',
  nodes: [
    { id: 'K', x: 270, y: 40, type: 'root' },
    { id: 'P', x: 155, y: 106, type: 'internal' },
    { id: 'Q', x: 385, y: 106, type: 'internal' },
    { id: 'R', x: 100, y: 172, type: 'internal' },
    { id: 'T', x: 330, y: 172, type: 'internal' },
    { id: 'U', x: 440, y: 172, type: 'leaf' },
    { id: 'S', x: 150, y: 238, type: 'leaf' },
    { id: 'V', x: 280, y: 238, type: 'leaf' },
  ],
  edges: [
    ['K', 'P'], ['K', 'Q'],
    ['P', 'R'],
    ['R', 'S'],
    ['Q', 'T'], ['Q', 'U'],
    ['T', 'V'],
  ],
};

export const c12BoardPyqsMcqs = {
  id: 'c12-board-pyqs',
  title: 'ISC Board PYQs & Mixed Mastery Marathon (2023–2026 Pattern)',
  shortTitle: 'ISC Board PYQs',
  description:
    'Authentic CISCE Class 12 Part I & Part II Board patterns: Assertion–Reason MCQs, Boolean Duality/Complement, Logic Circuits & K-Maps, Recursion dry-runs, ?1?/?2?/?3? code completion, 2D Address & Binary Tree PYQs.',
  questions: [
    // =========================================================================
    // SECTION 1: ISC 2024–2026 ASSERTION–REASON BOARD MCQS (Q1–Q8)
    // =========================================================================
    {
      id: 'C12-BQ-01',
      number: 1,
      question:
        '[ISC 2025 Pattern] Read Assertion (A) and Reason (R) carefully:\nAssertion (A): The expression ~(X ∨ Y) is logically equivalent to (~X ∧ ~Y).\nReason (R): The Commutative Law states that the order of operands does not change the result of a binary operation.',
      options: [
        'Both Assertion and Reason are true, and Reason is the correct explanation for Assertion',
        'Both Assertion and Reason are true, but Reason is NOT the correct explanation for Assertion',
        'Assertion is true, but Reason is false',
        'Both Assertion and Reason are false',
      ],
      correctIndex: 1,
      explanation:
        'Assertion is true by De Morgan’s First Law, and Reason accurately defines the Commutative Law — so BOTH are true, but Commutative Law does NOT explain De Morgan’s Law.',
    },
    {
      id: 'C12-BQ-02',
      number: 2,
      question:
        '[ISC 2026 Pattern] Given propositions P = "You practice regularly" and Q = "You become skilled", consider S1 = (P ⇒ Q) and S2 = (~P ∨ Q):\nAssertion (A): S1 and S2 are logically equivalent.\nReason (R): A conditional implication (P ⇒ Q) is defined equivalently as (~P ∨ Q).',
      options: [
        'Both Assertion and Reason are true, and Reason is the correct explanation for Assertion',
        'Both Assertion and Reason are true, but Reason is NOT the correct explanation for Assertion',
        'Assertion is true, but Reason is false',
        'Assertion is false, but Reason is true',
      ],
      correctIndex: 0,
      explanation:
        'Both statements are true, and the conditional equivalence identity (P ⇒ Q ≡ ~P ∨ Q) directly explains why S1 and S2 have identical truth tables.',
    },
    {
      id: 'C12-BQ-03',
      number: 3,
      question:
        '[ISC 2026 Pattern] Analyze the Java return-statement Assertion and Reason:\nAssertion (A): The return statement exits control immediately from the current method back to its caller.\nReason (R): If a method’s return type is void, it can still contain the statement "return 0;" to return nothing.',
      options: [
        'Both Assertion and Reason are true, and Reason is the correct explanation for Assertion',
        'Both Assertion and Reason are true, but Reason is NOT the correct explanation for Assertion',
        'Assertion is true, but Reason is false',
        'Both Assertion and Reason are false',
      ],
      correctIndex: 2,
      explanation:
        'Assertion is true. Reason is FALSE: a void method may contain a bare "return;" statement, but writing "return 0;" inside a void method causes a compilation error.',
    },
    {
      id: 'C12-BQ-04',
      number: 4,
      question:
        '[ISC 2025 Pattern] Analyze the Assertion and Reason regarding Java’s break statement:\nAssertion (A): The break statement prevents the fall-through effect in a switch-case construct.\nReason (R): The break statement causes immediate termination (unnatural exit) of an enclosing loop.',
      options: [
        'Both Assertion and Reason are true, and Reason is the correct explanation for Assertion',
        'Both Assertion and Reason are true, but Reason is NOT the correct explanation for Assertion',
        'Assertion is true, but Reason is false',
        'Both Assertion and Reason are false',
      ],
      correctIndex: 1,
      explanation:
        'Both statements describe valid independent behaviors of break (one inside switch-case and one inside loops), so both are true, yet loop termination does not explain switch fall-through.',
    },
    {
      id: 'C12-BQ-05',
      number: 5,
      question:
        '[ISC 2024 Specimen Pattern] Analyze the Assertion and Reason on Minterms:\nAssertion (A): For A = 0, B = 1, C = 0, D = 1, the corresponding 4-variable minterm is A\'·B·C\'·D.\nReason (R): In a minterm, variables with value 0 are complemented so that the final product term evaluates to 0.',
      options: [
        'Both Assertion and Reason are true, and Reason is the correct explanation for Assertion',
        'Both Assertion and Reason are true, but Reason is NOT the correct explanation for Assertion',
        'Assertion is true, but Reason is false',
        'Assertion is false, but Reason is true',
      ],
      correctIndex: 2,
      explanation:
        'Assertion is true (0→primed, 1→unprimed gives A\'·B·C\'·D). Reason is FALSE: variables with value 0 are complemented so that the minterm product evaluates to 1 (not 0) for that row!',
    },
    {
      id: 'C12-BQ-06',
      number: 6,
      question:
        '[ISC 2025 Pattern] Consider Q = "It is a Sunday", P = "It is a holiday", and the implication (Q ⇒ P):\nAssertion (A): The Inverse of (Q ⇒ P) is "If it is not a holiday, then it is not a Sunday" (~P ⇒ ~Q).\nReason (R): The Inverse of an implication is formed by interchanging the antecedent and consequent.',
      options: [
        'Both Assertion and Reason are true, and Reason is the correct explanation for Assertion',
        'Both Assertion and Reason are true, but Reason is NOT the correct explanation for Assertion',
        'Assertion is true, but Reason is false',
        'Both Assertion and Reason are false',
      ],
      correctIndex: 3,
      explanation:
        'Both are FALSE! ~P ⇒ ~Q is the Contrapositive (not Inverse, which is ~Q ⇒ ~P), and interchanging antecedent and consequent forms the Converse (P ⇒ Q), not the Inverse.',
    },
    {
      id: 'C12-BQ-07',
      number: 7,
      question:
        '[ISC 2025 Specimen Pattern] Analyze Recursion vs. Iteration:\nAssertion (A): Recursion generally consumes more memory than an equivalent iterative loop.\nReason (R): Every recursive call pushes a new activation record (stack frame) onto the JVM Call Stack until the base case is reached.',
      options: [
        'Both Assertion and Reason are true, and Reason is the correct explanation for Assertion',
        'Both Assertion and Reason are true, but Reason is NOT the correct explanation for Assertion',
        'Assertion is true, but Reason is false',
        'Assertion is false, but Reason is true',
      ],
      correctIndex: 0,
      explanation:
        'Both Assertion and Reason are true, and storing pending local variables and return addresses as Call Stack frames is the exact reason recursion uses O(depth) extra memory.',
    },
    {
      id: 'C12-BQ-08',
      number: 8,
      question:
        '[ISC 2026 Pattern] Analyze the Assertion and Reason on Java Interfaces:\nAssertion (A): A Java class uses the keyword "implements" to adopt an interface, whereas one interface uses "extends" to inherit another interface.\nReason (R): Java interfaces allow a single class to inherit multiple abstract specifications without the Diamond Problem of multiple class inheritance.',
      options: [
        'Both Assertion and Reason are true, and Reason is the correct explanation for Assertion',
        'Both Assertion and Reason are true, but Reason is NOT the correct explanation for Assertion',
        'Assertion is true, but Reason is false',
        'Both Assertion and Reason are false',
      ],
      correctIndex: 1,
      explanation:
        'Both statements are completely true, though Reason explains the purpose of interfaces rather than the syntax distinction between implements and extends.',
    },

    // =========================================================================
    // SECTION 2: BOOLEAN ALGEBRA, LOGIC CIRCUITS & K-MAPS WITH SVGS (Q9–Q16)
    // =========================================================================
    {
      id: 'C12-BQ-09',
      number: 9,
      question: '[ISC 2025 Board PYQ] Find the COMPLEMENT of the Boolean expression:  (A · B\') + (B\' · C)',
      options: [
        '(A + B\') · (B\' + C)',
        '(A\' · B) + (B · C\')',
        '(A\' + B) · (B + C\')',
        '(A · B\') + (B · C\')',
      ],
      correctIndex: 2,
      explanation:
        'Applying De Morgan’s Law: [(A·B\') + (B\'·C)]\' = (A·B\')\' · (B\'·C)\' = (A\' + B) · (B + C\').',
    },
    {
      id: 'C12-BQ-10',
      number: 10,
      question: '[ISC 2026 Board PYQ] According to the Principle of Duality, the Boolean equation  Q\'·0 + P\'·Q\' + P\'·Q = P\'  is equivalent to:',
      options: [
        'Q·1 + P·Q + P·Q\' = P',
        '(Q\' + 1) · (P\' + Q\') · (P\' + Q) = P\'',
        '(Q + 1) · (P + Q) · (P + Q\') = P',
        '(Q\' · 1) + (P\' · Q\') + (P\' · Q) = P\'',
      ],
      correctIndex: 1,
      explanation:
        'Duality swaps (·) ↔ (+) and 0 ↔ 1 while keeping every literal (P\', Q\', Q) unchanged and preserving precedence with parentheses: (Q\' + 1) · (P\' + Q\') · (P\' + Q) = P\'.',
    },
    {
      id: 'C12-BQ-11',
      number: 11,
      question: '[ISC 2023 Board PYQ] What is the Contrapositive of the implication  (~p ⇒ ~q), and how is the Boolean expression  (A + A\')\'  classified?',
      options: [
        'Contrapositive: p ⇒ q   |   (A + A\')\' is a Tautology',
        'Contrapositive: q ⇒ p   |   (A + A\')\' is a Contradiction',
        'Contrapositive: ~q ⇒ ~p |   (A + A\')\' is a Contingency',
        'Contrapositive: q ⇒ p   |   (A + A\')\' is a Tautology',
      ],
      correctIndex: 1,
      explanation:
        'Contrapositive of (~p ⇒ ~q) swaps and negates both sides: ~(~q) ⇒ ~(~p) ≡ q ⇒ p. And (A + A\')\' = (1)\' = 0 always, which is a Contradiction.',
    },
    {
      id: 'C12-BQ-12',
      number: 12,
      question: '[ISC 2024 Board PYQ] Study the circuit below showing two 2-input NOR gates connected in series (second gate inputs tied together). Which single BASIC logic gate is this circuit equivalent to?',
      visual: CIRCUIT_NOR_SERIES,
      options: [
        'AND gate',
        'OR gate',
        'NOT gate',
        'XOR gate',
      ],
      correctIndex: 1,
      explanation:
        'Output (1) = (A + B)\'. Feeding (1) into both inputs of the second NOR gate inverts it: F = ((A + B)\')\' = A + B, which is a standard OR gate.',
    },
    {
      id: 'C12-BQ-13',
      number: 13,
      question: '[ISC 2024 Specimen Pattern] Trace the 3-gate combinational circuit below. What are the simplified Boolean expressions for outputs (1), (2), and final output F?',
      visual: CIRCUIT_THREE_GATE,
      options: [
        '(1) = X\'·Y,   (2) = X·Z\',   F = X\'·Y + X·Z\'',
        '(1) = X + Y\', (2) = X·Z\',   F = X + Y\' + X·Z\'',
        '(1) = X\'·Y\',  (2) = X + Z\', F = X\'·Y\' + X + Z\'',
        '(1) = X·Y\',   (2) = X\'·Z,   F = X·Y\' + X\'·Z',
      ],
      correctIndex: 0,
      explanation:
        'Gate 1 (NOR of X and Y\') gives (X + Y\')\' = X\'·(Y\')\' = X\'·Y. Gate 2 (AND of X and Z\') gives X·Z\'. Gate 3 (OR) sums them to F = X\'·Y + X·Z\'.',
    },
    {
      id: 'C12-BQ-14',
      number: 14,
      question: 'Refer to the two-level universal NAND–NAND logic diagram below. What Boolean expression F(A, B, C, D) does it implement?',
      visual: CIRCUIT_NAND_NAND,
      options: [
        'F = (A + B) · (C + D)',
        'F = A·B + C·D',
        'F = A\'·B\' + C\'·D\'',
        'F = (A·B·C·D)\'',
      ],
      correctIndex: 1,
      explanation:
        'Output (1) = (A·B)\' and Output (2) = (C·D)\'. Gate 3 computes ((A·B)\' · (C·D)\')\' = ((A·B)\')\' + ((C·D)\')\' = A·B + C·D by De Morgan’s Law.',
    },
    {
      id: 'C12-BQ-15',
      number: 15,
      question: 'Inspect the 4-variable SOP Karnaugh Map shown below with two highlighted Quads. What is the minimal reduced SOP expression for F(A, B, C, D)?',
      visual: KMAP_SOP_PYQ,
      options: [
        'A\'·B\' + B·D',
        'A\'·B + B\'·D\'',
        'A\'·B\' + C·D',
        '(A + B) · (B\' + D\')',
      ],
      correctIndex: 0,
      explanation:
        'Blue horizontal Quad (0, 1, 3, 2) keeps A = 0, B = 0 constant → A\'·B\'. Green central 2×2 Quad (5, 7, 13, 15) keeps B = 1, D = 1 constant → B·D. Minimal SOP = A\'·B\' + B·D.',
    },
    {
      id: 'C12-BQ-16',
      number: 16,
      question: 'Inspect the 4-variable POS Karnaugh Map below for F(A, B, C, D) = Π(0, 1, 2, 3, 4, 6, 8, 10, 12, 14). Combining the highlighted Row-0 Quad with the wrap-around Octet (cols 00 & 10) produces which minimal POS expression?',
      visual: KMAP_POS_PYQ,
      options: [
        '(A\' + B\') · D\'',
        '(A + B) · D',
        'A\'·B\' + D\'',
        '(A + B) · (C + D)',
      ],
      correctIndex: 1,
      explanation:
        'In POS K-Maps, 0 = uncomplemented literal. Row-0 Quad (0, 1, 3, 2) fixes A = 0, B = 0 → (A + B). Wrap-around Octet (0, 4, 12, 8, 2, 6, 14, 10) fixes D = 0 → D. Minimal POS = (A + B) · D.',
    },

    // =========================================================================
    // SECTION 3: RECURSION DRY-RUN, ?1?/?2?/?3? CODE & 2D ADDRESS PYQS (Q17–Q23)
    // =========================================================================
    {
      id: 'C12-BQ-17',
      number: 17,
      question:
        '[ISC Part I Q2 Pattern] Dry-run the recursive Java method below and find the exact return value of solve(6):\nint solve(int n) {\n    if (n <= 1) return 1;\n    if (n % 2 == 0) return solve(n / 2) + 2;\n    return solve(n - 1) + 3;\n}',
      options: [
        '6',
        '7',
        '8',
        '10',
      ],
      correctIndex: 2,
      explanation:
        'solve(6) = solve(3) + 2 → solve(3) = solve(2) + 3 → solve(2) = solve(1) + 2 → solve(1) = 1. Unwinding: 1 + 2 = 3; 3 + 3 = 6; 6 + 2 = 8.',
    },
    {
      id: 'C12-BQ-18',
      number: 18,
      question:
        '[ISC Part I Q2 Pattern] What does quiz(36924) return, and what task does quiz() perform apart from recursion?\nint quiz(int n) {\n    if (n == 0) return 0;\n    int d = n % 10;\n    return (d % 2 == 0 ? d : 0) + quiz(n / 10);\n}',
      options: [
        'Returns 24; computes the sum of all digits of n',
        'Returns 12; computes the sum of all EVEN digits of n',
        'Returns 12; computes the sum of all ODD digits of n',
        'Returns 3; counts the number of even digits in n',
      ],
      correctIndex: 1,
      explanation:
        'Even digits in 36924 are 6, 2, and 4 (odd digits 3 and 9 contribute 0), giving 6 + 2 + 4 = 12 — the sum of all even digits of n.',
    },
    {
      id: 'C12-BQ-19',
      number: 19,
      question:
        '[ISC Recursion Output Classic] Predict the exact output printed by calling show(13):\nvoid show(int n) {\n    if (n > 0) {\n        show(n / 2);\n        System.out.print(n % 2);\n    }\n}',
      options: [
        '1011',
        '1101',
        '13631',
        '01101',
      ],
      correctIndex: 1,
      explanation:
        'Because System.out.print(n % 2) executes AFTER the recursive call show(n / 2), remainders print while unwinding from deepest call upward: 1, 1, 0, 1 → "1101" (binary equivalent of 13).',
    },
    {
      id: 'C12-BQ-20',
      number: 20,
      question:
        '[ISC 2026 Board Pattern] A Tech Number has an even number of digits and equals the square of the sum of its two equal halves (e.g., 2025 → (20 + 25)² = 2025). Fill in ?1?, ?2?, and ?3?:\nboolean isTech(int n) {\n    int len = Integer.toString(n).length();\n    if (len % 2 != 0) return false;\n    int div = (int) Math.pow(10, ?1?);\n    int left = n / div;\n    int right = ?2?;\n    int sum = left + right;\n    return ?3?;\n}',
      options: [
        '?1? = len,       ?2? = n / div,  ?3? = sum == n',
        '?1? = len / 2,   ?2? = n % div,  ?3? = sum * sum == n',
        '?1? = len - 1,   ?2? = n % 10,   ?3? = sum * sum == n',
        '?1? = len / 2,   ?2? = n % 100,  ?3? = Math.sqrt(n) == sum',
      ],
      correctIndex: 1,
      explanation:
        'For a 4-digit number (2025), len/2 = 2 so div = 10² = 100; left = 2025/100 = 20, right = n % div = 25, sum = 45, and sum * sum == n returns true.',
    },
    {
      id: 'C12-BQ-21',
      number: 21,
      question: '[ISC 2025 Board PYQ] A matrix M[-1 ... 10][4 ... 13] is stored in memory with each element requiring W = 2 bytes. If Base Address B = 1200, find the address of M[2][7] when stored in ROW-MAJOR order:',
      options: [
        '1260',
        '1266',
        '1272',
        '1278',
      ],
      correctIndex: 1,
      explanation:
        'Columns C = 13 − 4 + 1 = 10. Row offset = 2 − (−1) = 3; Col offset = 7 − 4 = 3. Address(M[2][7]) = 1200 + 2 × [10 × 3 + 3] = 1200 + 66 = 1266.',
    },
    {
      id: 'C12-BQ-22',
      number: 22,
      question: '[ISC 2024 Specimen PYQ] A 0-indexed matrix N[11][8] requires W = 2 bytes per element and is stored in ROW-MAJOR order. If the address of N[2][3] is 2140, find the address of N[7][5]:',
      options: [
        '2220',
        '2224',
        '2254',
        '2182',
      ],
      correctIndex: 1,
      explanation:
        'Using the Relative Anchor shortcut (C = 8): Δelements = 8 × (7 − 2) + (5 − 3) = 40 + 2 = 42 elements. Address(N[7][5]) = 2140 + 2 × 42 = 2140 + 84 = 2224.',
    },
    {
      id: 'C12-BQ-23',
      number: 23,
      question: '[ISC 2024 Pattern] What is the exact precedence grouping of the unparenthesized propositional expression  P ∧ Q ∨ ~P ∧ ~Q, and what Boolean law does  A + (B · C) = (A + B) · (A + C)  represent?',
      options: [
        '((P ∧ Q) ∨ ~P) ∧ ~Q   |   Associative Law',
        '(P ∧ Q) ∨ (~P ∧ ~Q)   |   Distributive Law',
        'P ∧ (Q ∨ ~P) ∧ ~Q     |   Absorption Law',
        '(P ∧ Q) ∨ (~P ∧ ~Q)   |   Commutative Law',
      ],
      correctIndex: 1,
      explanation:
        'Precedence order is NOT (~) > AND (∧) > OR (∨), so both conjunctions bind tighter than disjunction: (P ∧ Q) ∨ (~P ∧ ~Q). And A + B·C = (A + B)·(A + C) is the Second Distributive Law.',
    },

    // =========================================================================
    // SECTION 4: PREFIX/POSTFIX, SECTION C ENTITIES & BINARY TREE SVGS (Q24–Q30)
    // =========================================================================
    {
      id: 'C12-BQ-24',
      number: 24,
      question: '[ISC 2023 Board PYQ] Convert the Infix expression  ((A - B) / C) * (D + E)  into its equivalent PREFIX (Polish) notation:',
      options: [
        '* / - A B C + D E',
        '/ - A B C * + D E',
        '* - / A B C + D E',
        'A B - C / D E + *',
      ],
      correctIndex: 0,
      explanation:
        'Convert innermost subexpressions first: (A - B) → -AB; (-AB / C) → /-ABC; (D + E) → +DE. Finally multiply both: * /-ABC +DE → */-ABC+DE.',
    },
    {
      id: 'C12-BQ-25',
      number: 25,
      question: '[ISC 2024 Specimen PYQ] Convert the Infix expression  (P / Q - R) * (S + T)  into its equivalent POSTFIX (Reverse Polish) notation:',
      options: [
        'P Q R - / S T + *',
        'P Q / R - S T + *',
        'P Q / R S T + - *',
        '* - / P Q R + S T',
      ],
      correctIndex: 1,
      explanation:
        'Inside left parentheses, / precedes -: ((P / Q) - R) → PQ/R-. Right parentheses: (S + T) → ST+. Multiplying both gives PQ/R-ST+*.',
    },
    {
      id: 'C12-BQ-26',
      number: 26,
      question: '[ISC 2026 Section C PYQ] A class Browser stores visited URLs in an array with methods void visit(String url) (adds at top) and String back() (removes and returns the most recently visited URL). Name the data structure entity and its governing principle:',
      options: [
        'Linear Queue — FIFO (First In, First Out)',
        'Stack — LIFO (Last In, First Out)',
        'Deque — Input-Restricted Queue',
        'Binary Search Tree — Hierarchical Ordering',
      ],
      correctIndex: 1,
      explanation:
        'Adding and removing the most recent entry at the same end (top) defines a Stack operating on the LIFO (Last In, First Out) principle.',
    },
    {
      id: 'C12-BQ-27',
      number: 27,
      question: '[ISC 2025 Section C Pattern] Study the Binary Tree below (Root: A at Level 0). Identify: (i) External (leaf) nodes of the LEFT subtree, and (ii) Internal nodes of the RIGHT subtree:',
      visual: TREE_ISC_PYQ_1,
      options: [
        '(i) {H, I, E}   |   (ii) {C, F}',
        '(i) {H, I, D}   |   (ii) {C, F, G}',
        '(i) {H, I, E}   |   (ii) {A, C, F}',
        '(i) {B, D, E}   |   (ii) {F, J}',
      ],
      correctIndex: 0,
      explanation:
        'Left subtree of A = {B, D, E, H, I}; its leaves (0 children) are {H, I, E}. Right subtree of A = {C, F, G, J}; its internal nodes (at least 1 child) are {C, F}.',
    },
    {
      id: 'C12-BQ-28',
      number: 28,
      question: '[ISC 2025/2026 Section C Pattern] For the same Binary Tree below (Root: A at Level 0), state: (i) Size of Left Subtree & Right Subtree, and (ii) Level (depth) of node J:',
      visual: TREE_ISC_PYQ_1,
      options: [
        'Left size = 5, Right size = 4   |   Level of J = 3',
        'Left size = 4, Right size = 4   |   Level of J = 3',
        'Left size = 5, Right size = 4   |   Level of J = 4',
        'Left size = 6, Right size = 4   |   Level of J = 2',
      ],
      correctIndex: 0,
      explanation:
        'Left subtree {B, D, E, H, I} has 5 nodes; Right subtree {C, F, G, J} has 4 nodes. Counting edges from Root A (Level 0): C (1) → F (2) → J (3).',
    },
    {
      id: 'C12-BQ-29',
      number: 29,
      question: '[ISC 2026 Section C Pattern] Determine the PREORDER traversal (Root → Left → Right) of the Binary Tree with Root K shown below:',
      visual: TREE_ISC_PYQ_2,
      options: [
        'R S P K V T Q U',
        'K P R S Q T V U',
        'S R P V T U Q K',
        'K P Q R T U S V',
      ],
      correctIndex: 1,
      explanation:
        'Preorder visits K → Left subtree (P → R → S) → Right subtree (Q → T → V → U) = K P R S Q T V U.',
    },
    {
      id: 'C12-BQ-30',
      number: 30,
      question: '[ISC Section C Pattern] Determine the POSTORDER traversal (Left → Right → Root) of the Binary Tree with Root K shown below:',
      visual: TREE_ISC_PYQ_2,
      options: [
        'R S P V T U Q K',
        'S R P V T U Q K',
        'S R P V U T Q K',
        'K P R S Q T V U',
      ],
      correctIndex: 1,
      explanation:
        'Left subtree of K: (S → R) → P = S R P. Right subtree of K: (V → T) → U → Q = V T U Q. Finally Root K → S R P V T U Q K.',
    },
  ],
};