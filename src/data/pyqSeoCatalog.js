// Verified public metadata, exam blueprints & sample previews for ICSE Class 10 & ISC Class 12
// Board PYQ Papers (2023–2026). Used by both PyqShowcasePage.jsx and scripts/generate-pyq-seo.mjs.

export const PYQ_TRACKS = [
  {
    slug: 'icse-class-10',
    classId: 'class-10',
    board: 'ICSE',
    classLabel: 'Class 10',
    subject: 'Computer Applications',
    paperCodePrefix: 'Code 861',
    maxMarks: 100,
    timeAllowed: '2 Hours (+ 15 min reading time)',
    structureSummary: 'Section A (40 Marks Compulsory: 20 MCQs + 10 Short Qs) • Section B (60 Marks: Attempt any 4 of 6 Java Programs with VDT)',
    seoTitle: 'ICSE Class 10 Computer Applications PYQ Papers (2023–2026) with Solutions | Pi & Pixels',
    seoDescription:
      'Practice official ICSE Class 10 Computer Applications board question papers (2023, 2024, 2025, 2026) in authentic CISCE exam format with hidden Java solutions, Variable Description Tables (VDT) & instant reveal.',
    keywords: [
      'ICSE Class 10 Computer Applications PYQ',
      'ICSE Computer Applications previous year question papers',
      'ICSE 2026 Computer Applications solved paper',
      'ICSE 2025 Computer Applications question paper',
      'ICSE Java board paper solutions',
      'Subhasis Sir Pi and Pixels',
    ],
  },
  {
    slug: 'isc-class-12',
    classId: 'class-12',
    board: 'ISC',
    classLabel: 'Class 12',
    subject: 'Computer Science — Paper 1 (Theory)',
    paperCodePrefix: 'Code 868',
    maxMarks: 70,
    timeAllowed: '3 Hours (+ 15 min reading time)',
    structureSummary: 'Part I (20 Marks Compulsory) • Part II (50 Marks: Section A K-Maps & Logic [20], Section B Java [20], Section C DSA/Inheritance/Trees [10])',
    seoTitle: 'ISC Class 12 Computer Science PYQ Papers (2023–2026) with Solutions | Pi & Pixels',
    seoDescription:
      'Practice official ISC Class 12 Computer Science Paper 1 Theory board question papers (2023, 2024, 2025, 2026) with interactive 4-variable SVG K-Maps, Boolean reductions, Java programs, VDTs & Binary Trees.',
    keywords: [
      'ISC Class 12 Computer Science PYQ',
      'ISC Computer Science Paper 1 previous year papers',
      'ISC 2026 Computer Science solved paper',
      'ISC 2025 Computer Science question paper',
      'ISC K-Map Boolean Algebra solutions',
      'Subhasis Sir Pi and Pixels',
    ],
  },
];

export const PYQ_PAPER_CATALOG = [
  // ========================== ICSE CLASS 10 ==========================
  {
    id: 'class-10-2026',
    trackSlug: 'icse-class-10',
    classId: 'class-10',
    board: 'ICSE',
    classLabel: 'Class 10',
    year: 2026,
    paperCode: 'T26 861',
    examTitle: 'ICSE 2026 Board Examination',
    subject: 'Computer Applications',
    maxMarks: 100,
    timeAllowed: 'Two hours',
    questionCountLabel: '20 MCQs + 10 Short Qs + 6 Java Programs',
    seoTitle: 'ICSE 2026 Computer Applications Question Paper (T26 861) with Solutions | Pi & Pixels',
    seoDescription:
      'Official ICSE 2026 Class 10 Computer Applications board paper (T26 861) in exam format with hidden step-by-step solutions, Java programs (StepTracker, Sparse Matrix, Mark Number, Symbolic Word) & VDTs.',
    highlights: [
      'Section A: 20 MCQs incl. JVM, escape-char 2-byte storage, Math.pow(36, 6/5), Assertion–Reason & Bubble Sort trace',
      'Section A Q2: while-to-for loop, expression evaluation (a*b%(++c)+(++a)+(--b)), ternary eligibility, factorial logical error fix',
      'Section B Programs: StepTracker class, 100 Employee Designations counter, 4×5 Sparse Matrix, Mark Number (246), Overloaded format(), Symbolic Word (AIRWAYS → RWAYSAITR)',
    ],
    sampleQuestions: [
      {
        tag: 'Section A • Q1(v) [1 Mark]',
        prompt: 'What is the output of the statement Math.pow(36, 6 / 5)?',
        options: ['(a) 36.0', '(b) 1.0', '(c) 73.71', '(d) 6.0'],
      },
      {
        tag: 'Section A • Q1(xiv) [1 Mark]',
        prompt: 'To extract the word NOW from "ACKNOWLEDGEMENT", "ACKNOWLEDGEMENT".substring(3, ____) is used. Choose the correct number.',
        options: ['(a) 6', '(b) 7', '(c) 5', '(d) 8'],
      },
      {
        tag: 'Section B • Q8 [15 Marks]',
        prompt: 'Accept a word and print its Symbolic word: extract characters from the first consonant, append characters before it, and end with "TR" (e.g., AIRWAYS → RWAYSAITR).',
      },
    ],
  },
  {
    id: 'class-10-2025',
    trackSlug: 'icse-class-10',
    classId: 'class-10',
    board: 'ICSE',
    classLabel: 'Class 10',
    year: 2025,
    paperCode: 'T25 861',
    examTitle: 'ICSE 2025 Board Examination',
    subject: 'Computer Applications',
    maxMarks: 100,
    timeAllowed: 'Two hours',
    questionCountLabel: '20 MCQs + 10 Short Qs + 6 Java Programs',
    seoTitle: 'ICSE 2025 Computer Applications Question Paper (T25 861) with Solutions | Pi & Pixels',
    seoDescription:
      'Official ICSE 2025 Class 10 Computer Applications board paper (T25 861) with hidden solutions, Java code & VDTs for CloudStorage, 4×4 Matrix NORM, Super String, Binary Search & Overloaded print().',
    highlights: [
      'Section A: 20 MCQs incl. 2×3 Peripherals array index, switch fall-through Assertion–Reason, null for-loop trap & "ANGER".compareTo("ANGEL")',
      'Section A Q2: do..while exit-controlled conversion, Constructor overloading output (report class), Cone surface area error fix, 3×2 odd numbers array',
      'Section B Programs: CloudStorage slab billing, 4×4 Matrix NORM, Super String, Character Binary Search, Overloaded print(), Largest + Smallest Digit Sum Even/Odd',
    ],
    sampleQuestions: [
      {
        tag: 'Section A • Q1(ii) [1 Mark]',
        prompt: "System.out.println('Z' + 32); will display:",
        options: ['(a) z', '(b) Z', '(c) 122', '(d) 154'],
      },
      {
        tag: 'Section A • Q1(xix) [1 Mark]',
        prompt: 'What is the output of "ANGER".compareTo("ANGEL")?',
        options: ['(a) 3', '(b) -6', '(c) 6', '(d) 0'],
      },
      {
        tag: 'Section B • Q4 [15 Marks]',
        prompt: 'Accept values into a 4×4 integer array and calculate and print the NORM of the array (square root of sum of squares of all elements).',
      },
    ],
  },
  {
    id: 'class-10-2024',
    trackSlug: 'icse-class-10',
    classId: 'class-10',
    board: 'ICSE',
    classLabel: 'Class 10',
    year: 2024,
    paperCode: 'T24 861',
    examTitle: 'ICSE 2024 Board Examination',
    subject: 'Computer Applications',
    maxMarks: 100,
    timeAllowed: 'Two hours',
    questionCountLabel: '20 MCQs + 10 Short Qs + 6 Java Programs',
    seoTitle: 'ICSE 2024 Computer Applications Question Paper (T24 861) with Solutions | Pi & Pixels',
    seoDescription:
      'Official ICSE 2024 Class 10 Computer Applications board paper (T24 861) with hidden solutions, Java code & VDTs for DTDC Courier, EvenPal Number, 4×4 Diagonal Array, Selection Sort Pin Codes & Gmail Validator.',
    highlights: [
      'Section A: 20 MCQs incl. Polygon class/object diagram, "CONCENTRATION".indexOf("T"), "talent".compareTo("genius"), 4×3 char array bytes & Static Assertion–Reason',
      'Section A Q2: |a+b|/√(a²+b²) expression, x += x++ * ++x % 2, Boxing vs Unboxing, compareTo() syntax error fix ("KING" vs "KINGDOM")',
      'Section B Programs: DTDC courier class, Overloaded perform(), EvenPal Number (121), 4×4 DIAGONAL Array, Selection Sort on Pin Codes, Gmail ID Validation',
    ],
    sampleQuestions: [
      {
        tag: 'Section A • Q1(v) [1 Mark]',
        prompt: 'The output of the statement "talent".compareTo("genius") is:',
        options: ['(a) 11', '(b) -11', '(c) 0', '(d) 13'],
      },
      {
        tag: 'Section A • Q1(xi) [1 Mark]',
        prompt: 'The number of bytes occupied by a character array of four rows and three columns are:',
        options: ['(a) 12', '(b) 24', '(c) 96', '(d) 48'],
      },
      {
        tag: 'Section B • Q5 [15 Marks]',
        prompt: 'Accept a number from the user and check if it is an EvenPal number (both a palindrome and has an even sum of digits, e.g., 121).',
      },
    ],
  },
  {
    id: 'class-10-2023',
    trackSlug: 'icse-class-10',
    classId: 'class-10',
    board: 'ICSE',
    classLabel: 'Class 10',
    year: 2023,
    paperCode: 'T23 861',
    examTitle: 'ICSE 2023 Board Examination',
    subject: 'Computer Applications',
    maxMarks: 100,
    timeAllowed: 'Two hours',
    questionCountLabel: '20 MCQs + 10 Short Qs + 6 Java Programs',
    seoTitle: 'ICSE 2023 Computer Applications Question Paper (T23 861) with Solutions | Pi & Pixels',
    seoDescription:
      'Official ICSE 2023 Class 10 Computer Applications board paper (T23 861) with hidden solutions, Java code & VDTs for Student Stream Allocation, Character Bubble Sort, Lead Number & Linear Search.',
    highlights: [
      'Section A: 20 MCQs incl. Inheritance, Math.sqrt(Math.ceil(15.3)), infinite loop, "COMPOSITION".substring(3,6), switch fall-through & Unboxing',
      'Section A Q2: (a+b)^x expression, x *= --x + x++ + x, "COMMENCEMENT".lastIndexOf("M"), "devote".compareTo("DEVOTE"), char arithmetic',
      'Section B Programs: Student stream allocation class, Bubble Sort on 10 characters, Overloaded print() & Lead Number (3669), Digit/Alphabet/Special Counter, Double Linear Search, 1-Digit & 2-Digit Array Sums',
    ],
    sampleQuestions: [
      {
        tag: 'Section A • Q1(v) [1 Mark]',
        prompt: 'What value will Math.sqrt(Math.ceil(15.3)) return?',
        options: ['(a) 16.0', '(b) 16', '(c) 4.0', '(d) 5.0'],
      },
      {
        tag: 'Section A • Q1(xii) [1 Mark]',
        prompt: 'The output of the function "COMPOSITION".substring(3, 6):',
        options: ['(a) POSI', '(b) POS', '(c) MPO', '(d) MPOS'],
      },
      {
        tag: 'Section B • Q5 [15 Marks]',
        prompt: 'Overload print(): print a 5×4 row-number pattern and check whether an integer is a Lead Number (sum of even digits equals sum of odd digits, e.g., 3669).',
      },
    ],
  },

  // ========================== ISC CLASS 12 ==========================
  {
    id: 'class-12-2026',
    trackSlug: 'isc-class-12',
    classId: 'class-12',
    board: 'ISC',
    classLabel: 'Class 12',
    year: 2026,
    paperCode: '1226-868A',
    examTitle: 'ISC 2026 Board Examination',
    subject: 'Computer Science — Paper 1 (Theory)',
    maxMarks: 70,
    timeAllowed: 'Three hours',
    questionCountLabel: 'Part I (20 Marks) + Part II Sec A, B & C (50 Marks)',
    seoTitle: 'ISC 2026 Computer Science Question Paper (1226-868A) with Solutions | Pi & Pixels',
    seoDescription:
      'Official ISC 2026 Class 12 Computer Science Theory paper (1226-868A) with hidden SVG K-Maps, Boolean Chain Rule proof, Dragon Warrior truth table, TimeOp, Trimorphic, PendulumS, Browser Stack & Hotel Inheritance.',
    highlights: [
      'Part I: Duality, static final, Implication equivalence, O(n²) complexity, Infix→Prefix, Column-Major base address (5952), Recursive Hex converter workOut(220) & isTech()',
      'Part II Section A: 4-to-Hex Decoder, Chain Rule Boolean proof, Dragon Warrior truth table, Full Adder, 4-Var POS SVG K-Map Π(0,1,2,3,7,8,9,10,11,12,13,15) & 3-NOR AND gate',
      'Part II Section B & C: TimeOp time addition, Recursive Trimorphic, PendulumS ASCII pendulum sort, Browser Stack, Customer extends Hotel, Linked List consonant counter & Binary Tree',
    ],
    sampleQuestions: [
      {
        tag: 'Part I • Q2(ii) [2 Marks]',
        prompt: 'A matrix G[3...7, 2...5] requires 4 bytes per element. If Loc(G[5][4]) = 6000 in Column-Major order, find the base address.',
      },
      {
        tag: 'Part II Sec A • Q5(i) [5 Marks]',
        prompt: 'Reduce F(A, B, C, D) = Π(0, 1, 2, 3, 7, 8, 9, 10, 11, 12, 13, 15) using a 4-variable Karnaugh map and draw the reduced logic gate diagram.',
      },
      {
        tag: 'Part II Sec B • Q8 [10 Marks]',
        prompt: 'Design class PendulumS to rearrange an uppercase word by placing the lowest ASCII character at the centre, 2nd lowest to its right, 3rd to its left, etc. (COMPUTER → TPMCEORU).',
      },
    ],
  },
  {
    id: 'class-12-2025',
    trackSlug: 'isc-class-12',
    classId: 'class-12',
    board: 'ISC',
    classLabel: 'Class 12',
    year: 2025,
    paperCode: '1225-868A',
    examTitle: 'ISC 2025 Board Examination',
    subject: 'Computer Science — Paper 1 (Theory)',
    maxMarks: 70,
    timeAllowed: 'Three hours',
    questionCountLabel: 'Part I (20 Marks) + Part II Sec A, B & C (50 Marks)',
    seoTitle: 'ISC 2025 Computer Science Question Paper (1225-868A) with Solutions | Pi & Pixels',
    seoDescription:
      'Official ISC 2025 Class 12 Computer Science Theory paper (1225-868A) with interactive SVG K-Maps, NOR/NAND-only realizations, Avengers access truth table, Perni, Colsum, Flipgram, CirQueue & Flight/Passenger.',
    highlights: [
      'Part I: De Morgan complement, Duality, Associative Law, Big-O O(P×Q), Infix→Postfix, Row-Major M[2][7]=1266, recursive square-root solve(16,1) & duck() blanks',
      'Part II Section A: Avengers facility POS K-Map + NOR-only circuit, SOP K-Map Σ(0,1,2,5,7,8,9,10,13,15) + NAND-only circuit, 8:3 Octal Encoder & XOR gate outputs',
      'Part II Section B & C: Perni recursive binary counter, Colsum matrix column sums, Flipgram half-flip, CirQueue circular queue, Passenger extends Flight, Linked List lowercase ASCII sum & Binary Tree',
    ],
    sampleQuestions: [
      {
        tag: 'Part I • Q2(i) [2 Marks]',
        prompt: 'Convert the following infix notation to postfix form: (A - B / C) + (D * E / F) * G',
      },
      {
        tag: 'Part II Sec A • Q4(i) [5 Marks]',
        prompt: 'Reduce F(P, Q, R, S) = Σ(0, 1, 2, 5, 7, 8, 9, 10, 13, 15) using a 4-variable K-Map and draw the logic gate diagram using NAND gates only.',
      },
      {
        tag: 'Part II Sec B • Q8 [10 Marks]',
        prompt: 'Design class Flipgram to flip the left and right halves of a non-heterogram word (BETTER → TERBET, NEVER → ERVNE, THAN → HETEROGRAM).',
      },
    ],
  },
  {
    id: 'class-12-2024',
    trackSlug: 'isc-class-12',
    classId: 'class-12',
    board: 'ISC',
    classLabel: 'Class 12',
    year: 2024,
    paperCode: 'ISC SPECIMEN 2024 — 868',
    examTitle: 'ISC 2024 Specimen Question Paper',
    subject: 'Computer Science — Paper 1 (Theory)',
    maxMarks: 70,
    timeAllowed: 'Three hours',
    questionCountLabel: 'Part I (20 Marks) + Part II Sec A, B & C (50 Marks)',
    seoTitle: 'ISC 2024 Computer Science Specimen Paper (868) with Solutions | Pi & Pixels',
    seoDescription:
      'Official CISCE ISC 2024 Class 12 Computer Science Specimen Paper (868) with SVG K-Maps, Football win/draw truth table, Hex Encoder, Evil, Composite Matrix, Encode, Shelf Queue & Volume extends Circle.',
    highlights: [
      'Part I: Absorption Law, Minterm Assertion–Reason, Duality, Infix→Postfix, Row-Major base address (3952), Recursive char swap Try()/Try1() & power(p,q) blanks',
      'Part II Section A: Football coach SOP K-Map, 4-Var POS K-Map Π(0,1,2,3,4,6,9,11,13), Logic circuit reduction to Implication (Z⇒X) & Hex-to-Binary Encoder',
      'Part II Section B & C: Recursive Evil number, Column-wise Composite matrix, Encode cyclic vowel shift, Shelf Queue, Volume extends Circle, Constant Factor Big-O & Binary Tree',
    ],
    sampleQuestions: [
      {
        tag: 'Part I • Q2(ii) [2 Marks]',
        prompt: 'An array ARR[-4...6, -2...12] stores elements Row-Major wise (W = 2 bytes) with Loc(ARR[2][3]) = 4142. Find the Base Address.',
      },
      {
        tag: 'Part II Sec A • Q4(i) [5 Marks]',
        prompt: 'Reduce F(A, B, C, D) = Π(0, 1, 2, 3, 4, 6, 9, 11, 13) using a 4-variable Karnaugh map and draw its logic gate diagram.',
      },
      {
        tag: 'Part II Sec B • Q8 [10 Marks]',
        prompt: 'Design class Encode to cyclically shift every vowel in a word to the next vowel (Institution → Onstotatoun).',
      },
    ],
  },
  {
    id: 'class-12-2023',
    trackSlug: 'isc-class-12',
    classId: 'class-12',
    board: 'ISC',
    classLabel: 'Class 12',
    year: 2023,
    paperCode: '1223-868A',
    examTitle: 'ISC 2023 Board Examination',
    subject: 'Computer Science — Paper 1 (Theory)',
    maxMarks: 70,
    timeAllowed: 'Three hours',
    questionCountLabel: 'Part I (20 Marks) + Part II Sec A, B & C (50 Marks)',
    seoTitle: 'ISC 2023 Computer Science Question Paper (1223-868A) with Solutions | Pi & Pixels',
    seoDescription:
      'Official ISC 2023 Class 12 Computer Science Theory paper (1223-868A) with SVG SOP & POS K-Maps, Full Adder, 4:1 MUX, NumDude, Trans Matrix, SortAlpha, deQueue & Supply extends Demand.',
    highlights: [
      'Part I: De Morgan, Duality, Contrapositive, multi-level extends, Infix→Prefix (*/-ABC+DE), Column-Major M[4][8]=1337, Automorphic dry-run & recursive Euclid GCD',
      'Part II Section A: 4-Var SOP K-Map Σ(2,3,6,7,8,10,12,14,15), 4-Var POS K-Map Π(0,1,2,4,5,8,10,11,14,15) with 4-corner wrap, Shopping Mall POS truth table, Full Adder & 4:1 MUX',
      'Part II Section B & C: NumDude recursive Dudeney number, Trans matrix transpose, SortAlpha word sort, deQueue (addFront/popFront), Supply extends Demand, Linked List addNode & Binary Tree',
    ],
    sampleQuestions: [
      {
        tag: 'Part I • Q2(i) [2 Marks]',
        prompt: 'Convert the following infix notation to prefix notation: (A - B) / C * (D + E)',
      },
      {
        tag: 'Part II Sec A • Q3(ii) [5 Marks]',
        prompt: 'Reduce F(A, B, C, D) = Π(0, 1, 2, 4, 5, 8, 10, 11, 14, 15) using a 4-variable K-Map (showing octals, quads, and pairs) and draw the reduced logic gate diagram.',
      },
      {
        tag: 'Part II Sec B • Q6 [10 Marks]',
        prompt: 'Design class NumDude using recursion (sumDigits) to check if a positive integer is a Dudeney number (e.g., 5832 = (5+8+3+2)³ = 18³).',
      },
    ],
  },
];

export const PYQ_FAQS = [
  {
    q: 'Are the ICSE Class 10 and ISC Class 12 Board PYQ Papers (2023–2026) free?',
    a: 'Yes. All verified 2023–2026 ICSE Computer Applications and ISC Computer Science board papers and hidden step-by-step solutions are 100% free to access inside the Pi & Pixels Student Portal using Google Sign-In.',
  },
  {
    q: 'Are answers hidden initially so I can practice like a real board exam?',
    a: 'Yes. Every paper loads in authentic CISCE exam-sheet format with all answers hidden by default. You can reveal individual solutions one by one with Show Solution, or toggle Show All Solutions and Print / PDF anytime.',
  },
  {
    q: 'Do the Java solutions include Variable Description Tables (VDT) and SVG K-Maps?',
    a: 'Yes. Every Section B / Part II Java program includes a complete Variable Description Table (VDT) as expected by CISCE examiners, and ISC Class 12 papers include color-coded 4-variable SVG Karnaugh Maps and logic gate diagrams.',
  },
  {
    q: 'Are Sample Papers available for Classes 8, 9, and 11 as well?',
    a: 'Yes. Students in Classes 8, 9, and 11 get dedicated full-syllabus CISCE-pattern Sample Question Papers with hidden model solutions inside the same Student Portal.',
  },
];
