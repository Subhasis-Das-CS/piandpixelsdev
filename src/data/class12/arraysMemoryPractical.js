export const arraysMemoryPracticalTopic = {
  id: 'c12-arrays-memory-practical',
  title: '2D Array Memory Address Calculation & ISC Practical Programming Suite',
  seo: {
    slug: 'isc-class-12-2d-array-address-calculation-row-column-major-practical-java',
    title: '2D Array Address Calculation (Row & Column Major) & ISC Practical Programs | Class 12 CS',
    h1: '2D Array Memory Address Calculation (RMO & CMO) & ISC Class 12 Practical Programming Suite',
    description:
      'Complete ISC Class 12 Computer Science notes with visual SVG memory layouts, LaTeX derivations of Row-Major & Column-Major formulas, 25 solved ISC PYQ & worksheet address problems, and 8 full Practical Java programs.',
    keywords: [
      'ISC Class 12 Computer Science',
      'Row Major Order formula',
      'Column Major Order formula',
      '2D Array memory address calculation ISC',
      'ISC Practical Java programs',
      'Day number to date Java ISC',
      'Matrix 90 degree rotation Java',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: LINEAR MEMORY MAPPING, RMO VS CMO & DERIVATIONS
    // =========================================================================
    {
      id: 'c12-arr-address-derivations',
      title: '1. Linear Memory Mapping: Row-Major (RMO) vs Column-Major (CMO) & Derivations',
      readTime: '13 min read',
      seo: {
        slug: 'isc-class-12-row-major-column-major-address-derivation',
        title: 'Row-Major & Column-Major Address Formulas & Derivation | ISC Class 12 CS',
        h1: 'First-Principles Derivation of 1D & 2D Array Memory Address Formulas (RMO vs CMO)',
        description:
          'Understand how 2D matrices map onto 1D linear RAM in Row-Major and Column-Major order with visual diagrams, LaTeX proofs, Relative Anchor Theorem, and Java heap layout.',
        keywords: ['Row Major derivation', 'Column Major derivation', 'Java primitive byte sizes', 'Jagged array memory'],
      },
      blocks: [
        {
          heading: 'Why Do We Need Address Calculation Formulas?',
          paragraphs: [
            'Although programmers visualize a 2D array $A[M][N]$ as a rectangular grid of rows and columns, physical computer memory (RAM) is strictly a one-dimensional linear sequence of byte addresses. To access any element $A[i][j]$ in $O(1)$ constant time, the compiler computes its exact byte offset from the array’s starting memory address — called the Base Address ($B$).',
            'Before computing any 2D address, know the exact Word Size ($W$, in bytes) of Java’s primitive types, because ISC questions often write "contains double type elements" or "character array" without explicitly stating the byte size:',
          ],
          table: {
            headers: ['Java Data Type', 'Word Size ($W$)', 'Java Data Type', 'Word Size ($W$)'],
            rows: [
              ['byte', '$1$ byte', 'int / float', '$4$ bytes'],
              ['short / char', '$2$ bytes', 'long / double', '$8$ bytes'],
            ],
          },
        },
        {
          heading: '1. 1D Array Address Formula & Generalized Bounds',
          paragraphs: [
            'For a 1D array $A[L \\dots U]$ with lower bound $L$, upper bound $U$, Base Address $B$ (address of $A[L]$), and element size $W$ bytes, there are exactly $(i - L)$ elements stored ahead of $A[i]$:',
          ],
          mathBlocks: [
            {
              label: '1D Array Size & Direct Memory Address Formula',
              latex: String.raw`\begin{aligned}
\text{Total Elements } N &= U - L + 1 \\[4pt]
\text{Address}\bigl(A[i]\bigr) &= B + W \times (i - L) \\[4pt]
\text{Total Memory Occupied} &= N \times W \text{ bytes}
\end{aligned}`,
            },
          ],
        },
        {
          heading: '2. Visualizing 2D Storage: Row-Major Order (RMO) vs Column-Major Order (CMO)',
          paragraphs: [
            'There are two standard conventions for flattening a 2D matrix into 1D RAM: Row-Major Order (RMO) stores entire rows sequentially one after another (used by C, C++, Python/NumPy), whereas Column-Major Order (CMO) stores entire columns sequentially one after another (used by Fortran, MATLAB, R).',
          ],
          diagram: {
            id: 'arr-rmo-vs-cmo',
            caption: 'Side-by-side linear RAM layout of A[3][4] (W = 4 bytes, Base = 1000) in Row-Major Order vs Column-Major Order',
          },
        },
        {
          heading: '3. First-Principles Geometric Proof of RMO & CMO Formulas',
          paragraphs: [
            'Consider a general 2D array $A[L_r \\dots U_r][L_c \\dots U_c]$ where row indices span $L_r$ to $U_r$ (possibly negative!) and column indices span $L_c$ to $U_c$. First compute the exact dimensions:',
          ],
          diagram: {
            id: 'arr-derivation-geometry',
            caption: 'Geometric derivation of the number of elements skipped before target cell A[i][j] in RMO (left) and CMO (right)',
          },
          mathBlocks: [
            {
              label: 'Master 2D Array Address Formulas (Row-Major, Column-Major & Relative Offset Theorem)',
              latex: String.raw`\begin{aligned}
\text{Total Rows } R &= U_r - L_r + 1, \qquad \text{Total Columns } C = U_c - L_c + 1 \\[8pt]
\textbf{Row-Major Order (RMO):} \quad \text{Addr}\bigl(A[i][j]\bigr) &= B + W \times \Bigl[ C \cdot (i - L_r) + (j - L_c) \Bigr] \\[6pt]
\textbf{Column-Major Order (CMO):} \quad \text{Addr}\bigl(A[i][j]\bigr) &= B + W \times \Bigl[ (i - L_r) + R \cdot (j - L_c) \Bigr] \\[8pt]
\textbf{Relative Anchor Theorem } &\text{(When address of any reference cell } A[i_0][j_0] \text{ is given):} \\
\text{RMO: } \text{Addr}\bigl(A[i][j]\bigr) &= \text{Addr}\bigl(A[i_0][j_0]\bigr) + W \times \Bigl[ C \cdot (i - i_0) + (j - j_0) \Bigr] \\
\text{CMO: } \text{Addr}\bigl(A[i][j]\bigr) &= \text{Addr}\bigl(A[i_0][j_0]\bigr) + W \times \Bigl[ (i - i_0) + R \cdot (j - j_0) \Bigr]
\end{aligned}`,
            },
          ],
          callout: {
            type: 'warning',
            title: '3-Second Memory Hook: Which Dimension Multiplies Which Index?',
            text: '• In ROW-Major, you skip complete rows — each row has $C$ (number of Columns) elements $\\implies$ multiply $(i - L_r)$ by $C$!\n• In COLUMN-Major, you skip complete columns — each column has $R$ (number of Rows) elements $\\implies$ multiply $(j - L_c)$ by $R$!\n• Notice why the Relative Anchor Theorem works: subtracting $\\text{Addr}(A[i_0][j_0])$ cancels $L_r$ and $L_c$ identically — crucial for ISC 2020 & 2022 questions where the anchor is given at MAT[1][2] or B[2][1]!',
          },
        },
        {
          heading: '4. Reverse Lookup (Finding Coordinates $(i, j)$ From a Memory Address) & Java’s Heap Model',
          mathBlocks: [
            {
              label: 'Reverse Coordinate Lookup Formula (0-Based Array A[R][C])',
              latex: String.raw`\begin{aligned}
\text{Let linear element offset } k &= \frac{\text{Addr} - B}{W} \\[4pt]
\text{In Row-Major Order:} \quad i &= \left\lfloor \frac{k}{C} \right\rfloor, \qquad j = k \bmod C \\[4pt]
\text{In Column-Major Order:} \quad j &= \left\lfloor \frac{k}{R} \right\rfloor, \qquad i = k \bmod R
\end{aligned}`,
            },
          ],
          paragraphs: [
            'Important Java Theory Distinction (High-Frequency ISC MCQ): While C/C++ allocate a 2D array as one flat contiguous block in RAM, Java implements a 2D array int[][] arr = new int[R][C] as an array of $R$ references, where each reference points to an independent 1D int[] array object on the Heap. This is why Java naturally supports Jagged Arrays where different rows have different lengths (arr[0].length != arr[1].length).',
          ],
          diagram: {
            id: 'arr-java-jagged-memory',
            caption: 'How Java stores 2D and Jagged Arrays in memory: an outer array of row references pointing to separate 1D row arrays',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: ALL 6 ISC ADDRESS CALCULATION ARCHETYPES (WORKED GUIDE)
    // =========================================================================
    {
      id: 'c12-arr-six-archetypes',
      title: '2. Master Problem-Solving Guide: All 6 ISC Address Calculation Archetypes',
      readTime: '12 min read',
      seo: {
        slug: 'isc-class-12-array-address-calculation-types-worked-examples',
        title: '6 Types of ISC 2D Array Address Calculation Problems Solved | Class 12 CS',
        h1: 'How to Solve Every Type of ISC 2D Array Address Calculation Problem',
        description:
          'Step-by-step templates for all 6 ISC exam archetypes: negative bounds, arbitrary anchor element, finding Base Address, finding Order/Bounds, finding Word Size, and Reverse Lookup.',
        keywords: ['Find base address 2D array', 'Find order of matrix CMO', 'Negative bounds RMO CMO', 'ISC address calculation'],
      },
      blocks: [
        {
          heading: 'Archetypes 1, 2 & 3: Direct Address, Arbitrary Anchor & Solving for Base Address $B$',
          mathBlocks: [
            {
              label: 'Archetype 1 — Negative Bounds in CMO (ISC 2023): M[-6…10, 4…15], W = 4, B = 1025 → Find M[4][8]',
              latex: String.raw`\begin{aligned}
L_r &= -6,\;\; U_r = 10 \implies R = 10 - (-6) + 1 = 17, \qquad L_c = 4 \\[4pt]
\text{Addr}\bigl(M[4][8]\bigr) &= 1025 + 4 \times \Bigl[(4 - (-6)) + 17 \times (8 - 4)\Bigr] \\
&= 1025 + 4 \times (10 + 68) = 1025 + 312 = \mathbf{1337}
\end{aligned}`,
            },
            {
              label: 'Archetype 2 — Arbitrary Reference Anchor (ISC 2022): MAT[10][15], RMO, W = 2, MAT[1][2] = 2215 → Find MAT[3][7]',
              latex: String.raw`\begin{aligned}
C &= 15,\;\; (i_0, j_0) = (1, 2),\;\; (i, j) = (3, 7) \\[4pt]
\text{Addr}\bigl(\text{MAT}[3][7]\bigr) &= 2215 + 2 \times \Bigl[15 \times (3 - 1) + (7 - 2)\Bigr] \\
&= 2215 + 2 \times (30 + 5) = 2215 + 70 = \mathbf{2285}
\end{aligned}`,
            },
            {
              label: 'Archetype 3 — Finding Unknown Base Address B (ISC 2014): AR[-4…6, -2…12], RMO, W = 2, AR[2][3] = 4142',
              latex: String.raw`\begin{aligned}
L_r &= -4,\;\; L_c = -2,\;\; U_c = 12 \implies C = 12 - (-2) + 1 = 15 \\[4pt]
4142 &= B + 2 \times \Bigl[15 \times (2 - (-4)) + (3 - (-2))\Bigr] \\
4142 &= B + 2 \times (90 + 5) = B + 190 \implies B = 4142 - 190 = \mathbf{3952}
\end{aligned}`,
            },
          ],
        },
        {
          heading: 'Archetypes 4, 5 & 6: Finding Matrix Order, Unknown Index/Word Size & Reverse Lookup',
          mathBlocks: [
            {
              label: 'Archetype 4 — Finding Order of Square Matrix (ISC 2018): A[m][m], CMO, W = 4, A[1][1] = 1500, A[4][5] = 1608',
              latex: String.raw`\begin{aligned}
1608 &= 1500 + 4 \times \Bigl[(4 - 1) + m \times (5 - 1)\Bigr] \\
108 &= 4 \times (3 + 4m) \implies 27 = 3 + 4m \implies 4m = 24 \implies m = 6 \\
\therefore\; &\text{Order of square matrix } A = \mathbf{6 \times 6}
\end{aligned}`,
            },
            {
              label: 'Archetype 5 — Finding Unknown Row Index x (ISC 2012): B[10][7], CMO, W = 2, B[x][1] = 1012, B[7][3] = 1060',
              latex: String.raw`\begin{aligned}
R &= 10 \implies 1060 = 1012 + 2 \times \Bigl[(7 - x) + 10 \times (3 - 1)\Bigr] \\
48 &= 2 \times (27 - x) \implies 24 = 27 - x \implies \mathbf{x = 3}
\end{aligned}`,
            },
            {
              label: 'Archetype 6 — Reverse Coordinate Lookup: arr[10][10] (0-based), RMO, B = 5000, W = 2 → Which element is at 5104?',
              latex: String.raw`\begin{aligned}
k &= \frac{5104 - 5000}{2} = \frac{104}{2} = 52 \text{ elements after } \text{arr}[0][0] \\[4pt]
i &= \left\lfloor \frac{52}{10} \right\rfloor = 5, \qquad j = 52 \bmod 10 = 2 \implies \textbf{arr[5][2]}
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: COMPLETE SOLVED ISC PYQ & WORKSHEET BANK (25 SOLVED PROBLEMS)
    // =========================================================================
    {
      id: 'c12-arr-pyq-worksheet-bank',
      title: '3. Complete Solved ISC PYQ & Worksheet Bank (All 15 Board PYQs 2011–2023 + 10 Worksheet Qs)',
      readTime: '22 min read',
      seo: {
        slug: 'isc-class-12-array-address-calculation-pyqs-worksheet-solutions',
        title: '25 Solved ISC 2D Array Address Calculation PYQs (2011–2023) & Worksheet | Pi & Pixels',
        h1: 'ISC Class 12 2D Array Memory Address Calculation — 25 Verified Solved Problems',
        description:
          'Complete step-by-step verified solutions for 15 official ISC Board PYQ address calculation problems (2011–2023) and 10 comprehensive worksheet problems.',
        keywords: ['ISC 2023 address calculation', 'ISC 2022 address calculation', 'ISC 2011 to 2023 array address'],
      },
      blocks: [
        {
          heading: 'Part A: All 15 ISC Board PYQ Address Calculation Questions (2011 – 2023)',
          qa: [
            {
              question: 'PYQ Set 1 (Q1 – Q5):\n1) ARR[-5…15, 10…20], RMO, $W = 2, B = 2500 \\to$ find ARR[10][15].\n2) M[-6…10, 4…15], CMO, $W = 4, B = 1025 \\to$ find M[4][8] [ISC 2023].\n3) MAT[10][15], RMO, $W = 2$, MAT[1][2] $= 2215 \\to$ find MAT[3][7] [ISC 2022].\n4) M[-2…7, 2…10], RMO, $W = 2, B = 2140 \\to$ find M[5][6].\n5) B[10][20], CMO, $W = 2$, B[2][1] $= 2140 \\to$ find B[5][4] [ISC 2020].',
              answer: 'Step-by-step verified calculations:',
              mathLabel: 'Verified Solutions — PYQ Q1 to Q5',
              math: String.raw`\begin{aligned}
\text{1) } C &= 20 - 10 + 1 = 11 \implies 2500 + 2\,[11(10 - (-5)) + (15 - 10)] = 2500 + 2(170) = \mathbf{2840} \\
\text{2) } R &= 10 - (-6) + 1 = 17 \implies 1025 + 4\,[(4 - (-6)) + 17(8 - 4)] = 1025 + 4(78) = \mathbf{1337} \\
\text{3) } C &= 15 \implies 2215 + 2\,[15(3 - 1) + (7 - 2)] = 2215 + 2(35) = \mathbf{2285} \\
\text{4) } C &= 10 - 2 + 1 = 9 \implies 2140 + 2\,[9(5 - (-2)) + (6 - 2)] = 2140 + 2(67) = \mathbf{2274} \\
\text{5) } R &= 10 \implies 2140 + 2\,[(5 - 2) + 10(4 - 1)] = 2140 + 2(33) = \mathbf{2206}
\end{aligned}`,
            },
            {
              question: 'PYQ Set 2 (Q6 – Q10):\n6) ARR[-4…6, 3…8], RMO, $W = 4, B = 1430 \\to$ find ARR[3][6] [ISC 2019].\n7) A[m][m], CMO, $W = 4$, A[1][1] $= 1500$, A[4][5] $= 1608 \\to$ find order [ISC 2018].\n8) P[15][10], RMO, $W = 8$, P[0][0] $= 1400 \\to$ find P[10][7] [ISC 2017].\n9) A[m][n], CMO, $W = 4$, A[1][1] $= 1500$, A[4][5] $= 1608 \\to$ find rows $m$ [ISC 2016].\n10) D[-2…10][3…8] (double, $W = 8$), CMO, $B = 4110 \\to$ find D[4][5] [ISC 2015].',
              answer: 'Note Q10 uses Java’s double size ($W = 8$ bytes):',
              mathLabel: 'Verified Solutions — PYQ Q6 to Q10',
              math: String.raw`\begin{aligned}
\text{6) } C &= 8 - 3 + 1 = 6 \implies 1430 + 4\,[6(3 - (-4)) + (6 - 3)] = 1430 + 4(45) = \mathbf{1610} \\
\text{7) } 1608 &= 1500 + 4\,[(4 - 1) + m(5 - 1)] \implies 27 = 3 + 4m \implies m = 6 \implies \mathbf{6 \times 6} \\
\text{8) } C &= 10 \implies 1400 + 8\,[10(10) + 7] = 1400 + 856 = \mathbf{2256} \\
\text{9) } 1608 &= 1500 + 4\,[3 + 4m] \implies m = \mathbf{6\text{ rows}} \\
\text{10) } R &= 10 - (-2) + 1 = 13,\; W = 8 \implies 4110 + 8\,[(4 - (-2)) + 13(5 - 3)] = 4110 + 256 = \mathbf{4366}
\end{aligned}`,
            },
            {
              question: 'PYQ Set 3 (Q11 – Q15):\n11) AR[-4…6, -2…12], RMO, $W = 2$, AR[2][3] $= 4142 \\to$ find Base Address [ISC 2014].\n12) Square M[10][10], RMO, $W = 4$, M[0][0] $= 1840 \\to$ find M[4][8] [ISC 2013].\n13) B[10][7], CMO, $W = 2$, B[x][1] $= 1012$, B[7][3] $= 1060 \\to$ find $x$ [ISC 2012].\n14) Square A[m × m], CMO, $W = 2$, A[1][1] $= 1098$, A[4][5] $= 1144 \\to$ find order [ISC 2011].\n15) char B[7][6] ($W = 2$), CMO, B[0][0] $= 1046 \\to$ find B[2][3].',
              answer: 'All five verified:',
              mathLabel: 'Verified Solutions — PYQ Q11 to Q15',
              math: String.raw`\begin{aligned}
\text{11) } C &= 15 \implies 4142 = B + 2\,[15(6) + 5] = B + 190 \implies B = \mathbf{3952} \\
\text{12) } C &= 10 \implies 1840 + 4\,[10(4) + 8] = 1840 + 192 = \mathbf{2032} \\
\text{13) } R &= 10 \implies 1060 = 1012 + 2\,[(7 - x) + 10(2)] \implies 24 = 27 - x \implies \mathbf{x = 3} \\
\text{14) } 1144 &= 1098 + 2\,[3 + 4m] \implies 23 = 3 + 4m \implies m = 5 \implies \mathbf{5 \times 5} \\
\text{15) } R &= 7 \implies 1046 + 2\,[2 + 7(3)] = 1046 + 46 = \mathbf{1092}
\end{aligned}`,
            },
          ],
        },
        {
          heading: 'Part B: All 10 Address Calculation Worksheet Problems (Complete Solutions)',
          qa: [
            {
              question: 'Worksheet Q1 – Q5 (RMO, CMO, Base Address, 1-Based Index & Matrix Order):\n1) ARR[-5…5][10…20], RMO, $B = 1000, W = 2 \\to$ find ARR[0][15].\n2) MAT[15][20] (0-based), CMO, $B = 2500, W = 4 \\to$ find MAT[10][12].\n3) B[-2…8][-5…5], RMO, B[5][0] $= 4000, W = 4 \\to$ find Base Address $B$.\n4) DATA[20][30] (1-based DATA[1][1]), CMO, $W = 2$, DATA[10][15] $= 1500 \\to$ find $B$.\n5) GRID[-10…10][5…25] $\\to$ find Rows, Cols, Order, and Total Elements.',
              answer: 'Step-by-step solutions:',
              mathLabel: 'Worksheet Solutions Q1 – Q5',
              math: String.raw`\begin{aligned}
\text{1) } C &= 11 \implies 1000 + 2\,[11(5) + 5] = 1000 + 120 = \mathbf{1120} \\
\text{2) } R &= 15 \implies 2500 + 4\,[10 + 15(12)] = 2500 + 760 = \mathbf{3260} \\
\text{3) } C &= 11 \implies 4000 = B + 4\,[11(7) + 5] = B + 328 \implies B = \mathbf{3672} \\
\text{4) } R &= 20 \implies 1500 = B + 2\,[(10 - 1) + 20(15 - 1)] = B + 578 \implies B = \mathbf{922} \\
\text{5) } R &= 10 - (-10) + 1 = 21,\;\; C = 25 - 5 + 1 = 21 \implies \text{Order } \mathbf{21 \times 21},\;\; \mathbf{441}\text{ elements}
\end{aligned}`,
            },
            {
              question: 'Worksheet Q6 – Q10 (Word Size, Negative CMO, RMO vs CMO Diff, Unknown $U_c$ & Unknown $M$):\n6) MATRIX[10][15] (0-based), RMO, $B = 100$, MATRIX[5][5] $= 420 \\to$ find Word Size $W$.\n7) SCORE[1…10][-5…5], CMO, $B = 500, W = 8 \\to$ find SCORE[8][-2].\n8) PIXELS[25][40] (0-based), $W = 1, B = 2000 \\to$ find $|\\text{RMO} - \\text{CMO}|$ for PIXELS[10][20].\n9) TABLE[0…9][0…Uc], RMO, $B = 1000, W = 4$, TABLE[5][5] $= 1420 \\to$ find $C$ and $U_c$.\n10) A[-5…M][2…10], CMO, $B = 3000, W = 2$, A[2][8] $= 3194 \\to$ find $M$ and final order.',
              answer: 'Step-by-step solutions:',
              mathLabel: 'Worksheet Solutions Q6 – Q10',
              math: String.raw`\begin{aligned}
\text{6) } 420 &= 100 + W\,[15(5) + 5] = 100 + 80W \implies W = \frac{320}{80} = \mathbf{4\text{ bytes}} \\
\text{7) } R &= 10 \implies 500 + 8\,[(8 - 1) + 10(-2 - (-5))] = 500 + 8(37) = \mathbf{796} \\
\text{8) } \text{RMO} &= 2000 + (40 \times 10 + 20) = 2420;\;\; \text{CMO} = 2000 + (10 + 25 \times 20) = 2510 \\
&\implies |2420 - 2510| = \mathbf{90\text{ bytes}} \\
\text{9) } 1420 &= 1000 + 4\,[5C + 5] \implies 105 = 5C + 5 \implies C = \mathbf{20},\;\; U_c = C - 1 = \mathbf{19} \\
\text{10) } 3194 &= 3000 + 2\,[(2 - (-5)) + R(8 - 2)] \implies 97 = 7 + 6R \implies R = 15 \\
R &= M - (-5) + 1 = M + 6 = 15 \implies \mathbf{M = 9},\;\; \text{Order} = \mathbf{15 \times 9}
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: MATRIX GEOMETRY & ISC PRACTICAL 2D MATRIX PROGRAMS (4 FULL)
    // =========================================================================
    {
      id: 'c12-arr-practical-matrices',
      title: '4. Matrix Geometry & ISC Class 12 Practical 2D Matrix Programs (4 Full Programs)',
      readTime: '20 min read',
      seo: {
        slug: 'isc-class-12-practical-2d-matrix-java-programs-rotation-boundary-spiral',
        title: 'ISC Class 12 Practical 2D Matrix Java Programs (Rotation, Boundary Sort, Spiral)',
        h1: 'Matrix Index Geometry & 4 Flagship ISC Class 12 Practical 2D Matrix Java Programs',
        description:
          'Visual square matrix region cheat sheet plus complete ISC Class 12 Practical Java programs for 90° clockwise rotation, non-boundary sorting, symmetric/mirror matrix, and spiral filling.',
        keywords: ['ISC matrix 90 degree rotation', 'Non boundary sorting Java ISC', 'Spiral matrix Java ISC', 'Matrix diagonal conditions'],
      },
      blocks: [
        {
          heading: 'Visual Cheat Sheet: Square Matrix ($N \\times N$) Index Conditions & Transformations',
          diagram: {
            id: 'arr-matrix-regions',
            caption: 'Index conditions for Diagonals, Upper/Lower Triangles, Boundary vs Interior, and Corner Elements in an N × N matrix',
          },
          table: {
            headers: ['Matrix Region / Operation', 'Exact Index Condition / Formula (0-Based $N \\times N$)'],
            rows: [
              ['Primary (Left) Diagonal / Secondary (Right) Diagonal', '$i == j$   |   $i + j == N - 1$'],
              ['Upper / Lower Primary Triangle (including diagonal)', '$i \\le j$   |   $i \\ge j$'],
              ['Upper / Lower Secondary Triangle (including diagonal)', '$i + j \\le N - 1$   |   $i + j \\ge N - 1$'],
              ['Boundary Elements vs Interior (Non-Boundary) Elements', 'Boundary: $i == 0 \\lor i == N-1 \\lor j == 0 \\lor j == N-1$\nInterior: $0 < i < N - 1 \\land 0 < j < N - 1$'],
              ['Transpose / Mirror Image (Horizontal Flip)', 'Transpose: $T[j][i] = A[i][j]$   |   Mirror: $M[i][N - 1 - j] = A[i][j]$'],
              ['$90^\\circ$ Clockwise Rotation / $90^\\circ$ Counter-Clockwise', 'CW: $R[j][N - 1 - i] = A[i][j]$   |   CCW: $R[N - 1 - j][i] = A[i][j]$'],
            ],
          },
        },
        {
          heading: 'Practical Program 1: $90^\\circ$ Clockwise Matrix Rotation & Sum of Corner Elements (ISC Practical Classic)',
          paragraphs: [
            'Accept a square matrix A[M][M] where $2 < M < 10$ (otherwise print "SIZE OUT OF RANGE"). Rotate the matrix by $90^\\circ$ clockwise, display both original and rotated matrices, and print the sum of the four corner elements.',
          ],
          qa: [
            {
              question: 'Show Complete ISC Practical Java Solution — RotateMatrix90.java',
              answer: 'Maps every (i, j) directly to rot[j][m - 1 - i] (notice column j becomes the new row, and row i reverses into column m - 1 - i).',
              code: `import java.util.Scanner;

class RotateMatrix90 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter order M (2 < M < 10): ");
        int m = sc.nextInt();

        if (m <= 2 || m >= 10) {
            System.out.println("SIZE OUT OF RANGE");
            return;
        }

        int[][] a = new int[m][m];
        int[][] rot = new int[m][m];

        System.out.println("Enter " + (m * m) + " matrix elements:");
        for (int i = 0; i < m; i++)
            for (int j = 0; j < m; j++) a[i][j] = sc.nextInt();

        // 90-degree clockwise rotation: (i, j) -> (j, m - 1 - i)
        for (int i = 0; i < m; i++)
            for (int j = 0; j < m; j++) rot[j][m - 1 - i] = a[i][j];

        System.out.println("ORIGINAL MATRIX:");
        printMatrix(a, m);

        System.out.println("MATRIX AFTER 90° CLOCKWISE ROTATION:");
        printMatrix(rot, m);

        int cornerSum = a[0][0] + a[0][m - 1] + a[m - 1][0] + a[m - 1][m - 1];
        System.out.println("SUM OF THE CORNER ELEMENTS = " + cornerSum);
    }

    static void printMatrix(int[][] mat, int m) {
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < m; j++) System.out.print(mat[i][j] + "\\t");
            System.out.println();
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Practical Program 2: Sort Non-Boundary (Interior) Elements & Print Diagonals + Sum (ISC Practical Classic)',
          paragraphs: [
            'Accept a square matrix A[M][M] ($3 < M < 10$). Extract ONLY the non-boundary (interior) elements into a 1D array, sort them in ascending order using Insertion Sort, place them back row-wise into the interior, and display: (1) Original Matrix, (2) Rearranged Matrix, and (3) Only Diagonal Elements along with their sum (avoiding double-counting the center element when $M$ is odd!).',
          ],
          qa: [
            {
              question: 'Show Complete ISC Practical Java Solution — SortInteriorMatrix.java',
              answer: 'There are exactly $(M - 2)^2$ interior elements at $1 \\le i \\le M - 2$ and $1 \\le j \\le M - 2$. When summing diagonals, using if (i == j || i + j == m - 1) automatically prevents double-counting the center cell!',
              code: `import java.util.Scanner;

class SortInteriorMatrix {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter M (3 < M < 10): ");
        int m = sc.nextInt();

        if (m <= 3 || m >= 10) {
            System.out.println("THE MATRIX SIZE IS OUT OF RANGE");
            return;
        }

        int[][] a = new int[m][m];
        System.out.println("Enter " + (m * m) + " positive integers:");
        for (int i = 0; i < m; i++)
            for (int j = 0; j < m; j++) a[i][j] = sc.nextInt();

        System.out.println("ORIGINAL MATRIX:");
        display(a, m);

        // Step 1: Extract (m - 2)^2 interior elements
        int[] inner = new int[(m - 2) * (m - 2)];
        int k = 0;
        for (int i = 1; i < m - 1; i++)
            for (int j = 1; j < m - 1; j++) inner[k++] = a[i][j];

        // Step 2: Insertion Sort ascending
        for (int i = 1; i < inner.length; i++) {
            int key = inner[i], j = i - 1;
            while (j >= 0 && inner[j] > key) {
                inner[j + 1] = inner[j];
                j--;
            }
            inner[j + 1] = key;
        }

        // Step 3: Put sorted elements back into interior
        k = 0;
        for (int i = 1; i < m - 1; i++)
            for (int j = 1; j < m - 1; j++) a[i][j] = inner[k++];

        System.out.println("REARRANGED MATRIX:");
        display(a, m);

        // Step 4: Display ONLY diagonal elements & compute their sum
        System.out.println("DIAGONAL ELEMENTS:");
        int diagSum = 0;
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < m; j++) {
                if (i == j || i + j == m - 1) {
                    System.out.print(a[i][j] + "\\t");
                    diagSum += a[i][j];
                } else {
                    System.out.print("\\t");
                }
            }
            System.out.println();
        }
        System.out.println("SUM OF THE DIAGONAL ELEMENTS = " + diagSum);
    }

    static void display(int[][] mat, int m) {
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < m; j++) System.out.print(mat[i][j] + "\\t");
            System.out.println();
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Practical Program 3: Symmetric Matrix Checker & Mirror Image Matrix (ISC Practical Classic)',
          paragraphs: [
            'Accept an $M \\times M$ square matrix ($2 < M < 10$), check whether it is Symmetric ($A[i][j] == A[j][i]$ for all $i, j$), and display its Mirror Image Matrix (reversing every row left-to-right).',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution — SymmetricAndMirror.java',
              answer: 'Checks only the upper triangle (j = i + 1 to m - 1) for $2\\times$ faster symmetry checking, then prints the mirror matrix by scanning columns right-to-left.',
              code: `import java.util.Scanner;

class SymmetricAndMirror {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter M (2 < M < 10): ");
        int m = sc.nextInt();
        if (m <= 2 || m >= 10) {
            System.out.println("SIZE OUT OF RANGE");
            return;
        }

        int[][] a = new int[m][m];
        System.out.println("Enter elements:");
        for (int i = 0; i < m; i++)
            for (int j = 0; j < m; j++) a[i][j] = sc.nextInt();

        boolean sym = true;
        for (int i = 0; i < m && sym; i++) {
            for (int j = i + 1; j < m; j++) {
                if (a[i][j] != a[j][i]) {
                    sym = false;
                    break;
                }
            }
        }

        System.out.println(sym ? "THE GIVEN MATRIX IS SYMMETRIC" : "THE GIVEN MATRIX IS NOT SYMMETRIC");

        System.out.println("MIRROR IMAGE MATRIX:");
        for (int i = 0; i < m; i++) {
            for (int j = m - 1; j >= 0; j--) System.out.print(a[i][j] + "\\t");
            System.out.println();
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Practical Program 4: Spiral / Circular Matrix Filler ($1$ to $N^2$)',
          paragraphs: [
            'Given $N$ ($2 \\le N \\le 10$), fill an $N \\times N$ matrix with consecutive integers $1$ to $N^2$ moving in a clockwise inward spiral using four shrinking boundary pointers (top, bottom, left, right).',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution — SpiralMatrix.java',
              answer: 'Four clean directional sweeps shrink the active rectangle layer by layer until val > n * n.',
              code: `import java.util.Scanner;

class SpiralMatrix {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter N (2 <= N <= 10): ");
        int n = sc.nextInt();
        if (n < 2 || n > 10) {
            System.out.println("INVALID SIZE");
            return;
        }

        int[][] mat = new int[n][n];
        int top = 0, bottom = n - 1, left = 0, right = n - 1;
        int val = 1;

        while (val <= n * n) {
            for (int j = left; j <= right && val <= n * n; j++) mat[top][j] = val++;
            top++;
            for (int i = top; i <= bottom && val <= n * n; i++) mat[i][right] = val++;
            right--;
            for (int j = right; j >= left && val <= n * n; j--) mat[bottom][j] = val++;
            bottom--;
            for (int i = bottom; i >= top && val <= n * n; i--) mat[i][left] = val++;
            left++;
        }

        System.out.println("SPIRAL MATRIX:");
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) System.out.print(mat[i][j] + "\\t");
            System.out.println();
        }
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: FLAGSHIP ISC PRACTICAL PROGRAMS (DATES, NUMBERS & STRINGS)
    // =========================================================================
    {
      id: 'c12-arr-practical-suite',
      title: '5. Flagship ISC Practical Suite: Date Calculation, Kaprekar, ISBN-10 & Sentence Sorting',
      readTime: '22 min read',
      seo: {
        slug: 'isc-class-12-practical-java-programs-date-kaprekar-isbn-sentence-sort',
        title: 'ISC Class 12 Practical Java Programs: Date + N Days, Kaprekar, ISBN-10 & Word Sort',
        h1: '4 Essential ISC Class 12 Practical Java Programs (Dates, Numbers & Strings)',
        description:
          'Complete, bug-free Java implementations of the top ISC Class 12 Practical questions: Day Number to Date + N Days, Kaprekar Numbers, ISBN-10 Validator, and Length-Wise Word Sorter.',
        keywords: ['ISC Day Number to Date Java', 'Kaprekar Number Java ISC', 'ISBN 10 validation Java', 'ISC Sentence sorting Java'],
      },
      blocks: [
        {
          heading: 'Practical Program 5: Day Number to Calendar Date + Future Date After $N$ Days (#1 ISC Practical Favorite!)',
          paragraphs: [
            'Accept a Day Number ($1$ to $366$), a 4-digit Year, and an integer $N$ ($1 \\le N \\le 100$). Validate all inputs (checking Leap Year properly), display the corresponding calendar date (e.g., 25TH DECEMBER, 2026), and also display the exact date after $N$ days (properly rolling over into the next year if needed!).',
          ],
          qa: [
            {
              question: 'Show Complete ISC Practical Java Solution — DayToDate.java',
              answer: 'Uses a reusable formatDate(int dayNum, int yr) helper with leap-year check (y % 400 == 0 || (y % 4 == 0 && y % 100 != 0)) and handles year rollover cleanly with a while loop.',
              code: `import java.util.Scanner;

class DayToDate {
    static boolean isLeap(int y) {
        return (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0);
    }

    static String getSuffix(int d) {
        if (d >= 11 && d <= 13) return "TH";
        switch (d % 10) {
            case 1: return "ST";
            case 2: return "ND";
            case 3: return "RD";
            default: return "TH";
        }
    }

    static String formatDate(int dayNum, int year) {
        String[] months = {
            "JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE",
            "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"
        };
        int[] daysInMonth = {
            31, isLeap(year) ? 29 : 28, 31, 30, 31, 30,
            31, 31, 30, 31, 30, 31
        };

        int m = 0;
        while (dayNum > daysInMonth[m]) {
            dayNum -= daysInMonth[m];
            m++;
        }
        return dayNum + getSuffix(dayNum) + " " + months[m] + ", " + year;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("DAY NUMBER: ");
        int day = sc.nextInt();
        System.out.print("YEAR: ");
        int year = sc.nextInt();
        System.out.print("DATE AFTER (N DAYS): ");
        int n = sc.nextInt();

        int maxDays = isLeap(year) ? 366 : 365;
        if (year < 1000 || year > 9999) {
            System.out.println("YEAR OUT OF RANGE");
            return;
        }
        if (day < 1 || day > maxDays) {
            System.out.println("DAY NUMBER OUT OF RANGE");
            return;
        }
        if (n < 1 || n > 100) {
            System.out.println("DATE AFTER (N DAYS) OUT OF RANGE");
            return;
        }

        System.out.println("DATE: " + formatDate(day, year));

        int futureDay = day + n;
        int futureYear = year;
        while (futureDay > (isLeap(futureYear) ? 366 : 365)) {
            futureDay -= isLeap(futureYear) ? 366 : 365;
            futureYear++;
        }
        System.out.println("DATE AFTER " + n + " DAYS: " + formatDate(futureDay, futureYear));
    }
}`,
            },
          ],
        },
        {
          heading: 'Practical Program 6: Kaprekar Numbers in Range $[p, q]$',
          paragraphs: [
            'A positive whole number $n$ with $d$ digits is a Kaprekar Number if splitting $n^2$ into a right-hand piece of $d$ digits ($R = n^2 \\bmod 10^d$) and a left-hand piece of the remaining digits ($L = \\lfloor n^2 / 10^d \\rfloor$) satisfies $L + R = n$ (Example: $45$ has $d = 2$, $45^2 = 2025 \\implies 20 + 25 = 45$; $1$ is also Kaprekar since $1^2 = 1 \\implies 0 + 1 = 1$).',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution — KaprekarRange.java',
              answer: 'Uses long for sq = (long) n * n so squares of larger numbers like $4999$ never overflow 32-bit int!',
              code: `import java.util.Scanner;

class KaprekarRange {
    static boolean isKaprekar(int n) {
        if (n == 1) return true;
        long sq = (long) n * n;
        int digits = String.valueOf(n).length();
        long pow10 = (long) Math.pow(10, digits);
        long right = sq % pow10;
        long left = sq / pow10;
        return (left + right == n);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter p and q (p < q < 5000): ");
        int p = sc.nextInt(), q = sc.nextInt();

        if (p >= q || p < 1 || q >= 5000) {
            System.out.println("INVALID RANGE");
            return;
        }

        System.out.println("THE KAPREKAR NUMBERS ARE:");
        int freq = 0;
        for (int i = p; i <= q; i++) {
            if (isKaprekar(i)) {
                System.out.print((freq > 0 ? ", " : "") + i);
                freq++;
            }
        }
        if (freq == 0) System.out.print("NIL");
        System.out.println("\\nFREQUENCY OF KAPREKAR NUMBERS IS: " + freq);
    }
}`,
            },
          ],
        },
        {
          heading: 'Practical Program 7: ISBN-10 Code Validator (Weighted Sum Mod 11 with Trailing X)',
          paragraphs: [
            "A valid 10-character ISBN code consists of 9 digits (0–9) followed by a 10th check character (0–9 or 'X', where 'X' represents value $10$). Computing the weighted sum $S = \\sum_{k=1}^{10} (11 - k) \\cdot d_k$ (i.e., $10 d_1 + 9 d_2 + \\dots + 1 d_{10}$), the ISBN is valid if and only if $S \\bmod 11 == 0$.",
          ],
          qa: [
            {
              question: 'Show Complete Java Solution — IsbnValidator.java',
              answer: "Validates exact length 10, ensures positions 0..8 are digits, accepts 0..9 or 'X' at index 9, and checks sum % 11 == 0.",
              code: `import java.util.Scanner;

class IsbnValidator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("INPUT CODE: ");
        String code = sc.nextLine().trim().toUpperCase();

        if (code.length() != 10) {
            System.out.println("INVALID INPUT (Must be 10 characters)");
            return;
        }

        int sum = 0;
        for (int i = 0; i < 10; i++) {
            char ch = code.charAt(i);
            int digit;
            if (Character.isDigit(ch)) {
                digit = ch - '0';
            } else if (i == 9 && ch == 'X') {
                digit = 10;
            } else {
                System.out.println("INVALID INPUT (Illegal character)");
                return;
            }
            sum += (10 - i) * digit;
        }

        System.out.println("SUM = " + sum);
        if (sum % 11 == 0) {
            System.out.println("LEAVES NO REMAINDER - VALID ISBN CODE");
        } else {
            System.out.println("LEAVES REMAINDER - INVALID ISBN CODE");
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Practical Program 8: Length-Wise & Alphabetical Sentence Word Sorter (ISC Practical Classic)',
          paragraphs: [
            "Accept a sentence terminated strictly by '.', '?', or '!' (otherwise print \"INVALID INPUT\"). Extract words using StringTokenizer, sort words in ascending order of word length — breaking ties alphabetically — capitalize the first letter of the rearranged sentence, and preserve the original terminating punctuation.",
          ],
          qa: [
            {
              question: 'Show Complete Java Solution — SortSentenceByLength.java',
              answer: 'Combines StringTokenizer with Insertion Sort using a compound length-then-alphabetical comparison key.',
              code: `import java.util.*;

class SortSentenceByLength {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence ending with '.', '?' or '!': ");
        String s = sc.nextLine().trim();

        if (s.isEmpty() || ".?!".indexOf(s.charAt(s.length() - 1)) == -1) {
            System.out.println("INVALID INPUT");
            return;
        }

        char end = s.charAt(s.length() - 1);
        String body = s.substring(0, s.length() - 1).toLowerCase();
        StringTokenizer st = new StringTokenizer(body, " ");
        int n = st.countTokens();
        String[] words = new String[n];

        for (int i = 0; i < n; i++) words[i] = st.nextToken();

        // Insertion Sort: primary key = length ascending, tie-breaker = alphabetical
        for (int i = 1; i < n; i++) {
            String key = words[i];
            int j = i - 1;
            while (j >= 0 && (words[j].length() > key.length()
                    || (words[j].length() == key.length() && words[j].compareTo(key) > 0))) {
                words[j + 1] = words[j];
                j--;
            }
            words[j + 1] = key;
        }

        // Capitalize first word and rebuild sentence
        if (n > 0) {
            words[0] = Character.toUpperCase(words[0].charAt(0)) + words[0].substring(1);
        }
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            out.append(words[i]);
            if (i < n - 1) out.append(" ");
        }
        out.append(end);
        System.out.println("REARRANGED SENTENCE: " + out.toString());
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE PRACTICE BANK (20 ISC MCQS + 2D ARRAY SNIPPETS)
    // =========================================================================
    {
      id: 'c12-arr-practice-bank',
      title: '6. Complete Practice Bank (20 ISC MCQs + 6 Tricky 2D Array Dry-Run Snippets)',
      readTime: '18 min read',
      seo: {
        slug: 'isc-class-12-2d-array-address-calculation-mcqs-snippets',
        title: 'ISC Class 12 2D Array Address Calculation MCQs & Output Snippets | Pi & Pixels',
        h1: 'ISC Class 12 2D Array Memory Address Calculation — 20 MCQs & 6 Dry-Run Snippets',
        description:
          'Practice 20 ISC board-style MCQs on Row-Major, Column-Major, Java 2D heap layout, and matrix properties plus 6 tricky 2D array dry-run & error-spotting snippets.',
        keywords: ['ISC 2D array MCQs', 'Row Major Column Major MCQs', 'Java 2D array output snippets'],
      },
      blocks: [
        {
          heading: 'Part A: 20 ISC Board-Style MCQs (Address Calculation & 2D Arrays)',
          qa: [
            {
              question: 'MCQ 1. In Row-Major Order (RMO), the offset of A[i][j] in $A[L_r \\dots U_r][L_c \\dots U_c]$ multiplies $(i - L_r)$ by:\n(a) Total Rows $R$   (b) Total Columns $C$   (c) Word Size $W$ only   (d) $R \\times C$',
              answer: 'Correct Option: (b) Total Columns $C = U_c - L_c + 1$.',
            },
            {
              question: 'MCQ 2. In Column-Major Order (CMO), the offset of A[i][j] multiplies $(j - L_c)$ by:\n(a) Total Rows $R$   (b) Total Columns $C$   (c) $U_r$   (d) $L_r$',
              answer: 'Correct Option: (a) Total Rows $R = U_r - L_r + 1$.',
            },
            {
              question: 'MCQ 3. How many total elements can int M[-4…6][2…10] store?\n(a) $80$   (b) $90$   (c) $99$   (d) $110$',
              answer: 'Correct Option: (c) $99$. $R = 6 - (-4) + 1 = 11$, $C = 10 - 2 + 1 = 9 \\implies 11 \\times 9 = 99$.',
            },
            {
              question: 'MCQ 4. How many bytes of memory does double D[8][12] occupy in Java?\n(a) $96$ bytes   (b) $192$ bytes   (c) $384$ bytes   (d) $768$ bytes',
              answer: 'Correct Option: (d) $768$ bytes ($8 \\times 12 \\times 8 = 768$).',
            },
            {
              question: 'MCQ 5. A 0-based int A[5][8] ($W = 4$) has Base Address $1000$. What is the RMO address of A[2][3]?\n(a) $1076$   (b) $1068$   (c) $1084$   (d) $1044$',
              answer: 'Correct Option: (a) $1076$. $1000 + 4 \\times (8 \\times 2 + 3) = 1000 + 4 \\times 19 = 1076$.',
            },
            {
              question: 'MCQ 6. For the SAME array int A[5][8] ($B = 1000, W = 4$), what is the CMO address of A[2][3]?\n(a) $1076$   (b) $1068$   (c) $1084$   (d) $1052$',
              answer: 'Correct Option: (b) $1068$. $1000 + 4 \\times (2 + 5 \\times 3) = 1000 + 4 \\times 17 = 1068$.',
            },
            {
              question: 'MCQ 7. Which condition guarantees that A[i][j] has the EXACT SAME memory address in both RMO and CMO for a square 0-based matrix $A[N][N]$?\n(a) $i + j = N - 1$   (b) $i == j$ (Primary Diagonal!)   (c) $i == 0$   (d) Never equal',
              answer: 'Correct Option: (b) $i == j$! When $R = C = N$ and $i = j$, $N \\cdot i + j = N \\cdot j + i$ identically!',
            },
            {
              question: 'MCQ 8. What is the time complexity of accessing arr[i][j] once its indices are known?\n(a) $O(1)$   (b) $O(\\log N)$   (c) $O(N)$   (d) $O(N^2)$',
              answer: 'Correct Option: (a) $O(1)$ — direct arithmetic address calculation.',
            },
            {
              question: 'MCQ 9. Which description accurately captures how Java stores int[][] arr = new int[n][m]; in memory?\n(a) One flat static block of $n \\times m$ ints   (b) An array of $n$ references to 1D arrays of $m$ integers   (c) A linked list of rows   (d) Column-Major flat storage',
              answer: 'Correct Option: (b) An array of $n$ references to 1D arrays of $m$ integers.',
            },
            {
              question: 'MCQ 10. Given int[][] x = new int[5][7];, what are the values of x.length and x[2].length?\n(a) $7$ and $5$   (b) $5$ and $7$   (c) $35$ and $7$   (d) $5$ and $35$',
              answer: 'Correct Option: (b) $5$ (number of rows) and $7$ (columns in row 2).',
            },
            {
              question: 'MCQ 11. What exception is thrown if you access arr[1][0] when row arr[1] is null in a Java 2D array?\n(a) ArrayIndexOutOfBoundsException   (b) NullPointerException   (c) ArithmeticException   (d) Compile-Time Error',
              answer: 'Correct Option: (b) NullPointerException (runtime exception).',
            },
            {
              question: 'MCQ 12. Which condition defines a Symmetric Matrix A[n][n]?\n(a) $A[i][j] == -A[j][i]$   (b) $A[i][j] == A[j][i]$ for all $i, j$   (c) $A[i][i] == 1$   (d) $A[i][j] == A[i][n-1-j]$',
              answer: 'Correct Option: (b) $A[i][j] == A[j][i]$ for all $i, j$ ($A = A^T$).',
            },
            {
              question: 'MCQ 13. Which condition defines an Identity Matrix A[n][n]?\n(a) $A[i][j] == 1$ everywhere   (b) $A[i][i] == 1$ and $A[i][j] == 0$ for all $i \\ne j$   (c) $A[i][i] == 0$   (d) $A[i][j] == i + j$',
              answer: 'Correct Option: (b) $1$s on the primary diagonal ($i == j$) and $0$s everywhere else ($i \\ne j$).',
            },
            {
              question: 'MCQ 14. In a $90^\\circ$ clockwise rotation of an $N \\times N$ matrix, element A[i][j] moves to:\n(a) R[j][i]   (b) R[j][N - 1 - i]   (c) R[N - 1 - j][i]   (d) R[i][N - 1 - j]',
              answer: 'Correct Option: (b) R[j][N - 1 - i].',
            },
            {
              question: 'MCQ 15. How many interior (non-boundary) elements exist inside an $M \\times N$ matrix ($M, N \\ge 2$)?\n(a) $MN - 4$   (b) $(M - 1)(N - 1)$   (c) $(M - 2)(N - 2)$   (d) $2(M + N)$',
              answer: 'Correct Option: (c) $(M - 2)(N - 2)$.',
            },
            {
              question: 'MCQ 16. A matrix is called a Sparse Matrix when:\n(a) All elements are prime   (b) Number of $0$s is strictly greater than number of non-zero elements   (c) Rows equal columns   (d) All diagonals are $1$',
              answer: 'Correct Option: (b) Number of $0$ elements $>$ number of non-zero elements.',
            },
            {
              question: 'MCQ 17. What is the exact byte size of char in Java (needed when calculating character array addresses)?\n(a) $1$ byte   (b) $2$ bytes   (c) $4$ bytes   (d) $8$ bytes',
              answer: 'Correct Option: (b) $2$ bytes (16-bit UTF-16).',
            },
            {
              question: 'MCQ 18. In an $N \\times N$ matrix, the index condition for the Secondary (Right) Diagonal is:\n(a) $i == j$   (b) $i + j == N$   (c) $i + j == N - 1$   (d) $i - j == N - 1$',
              answer: 'Correct Option: (c) $i + j == N - 1$.',
            },
            {
              question: 'MCQ 19. An array A[10][10] (0-based, RMO, $B = 2000, W = 4$) has an element stored at address $2148$. Which element is it?\n(a) A[3][7]   (b) A[7][3]   (c) A[4][7]   (d) A[3][8]',
              answer: 'Correct Option: (a) A[3][7]. Offset $k = (2148 - 2000)/4 = 37 \\implies i = 37 / 10 = 3,\\; j = 37 \\bmod 10 = 7$.',
            },
            {
              question: 'MCQ 20. For a 1-based matrix A[1…R][1…C], why does ISC’s Relative Anchor Formula $\\text{Addr}(i, j) = \\text{Addr}(i_0, j_0) + W[C(i - i_0) + (j - j_0)]$ work even if lower bounds are unknown?\n(a) Because $W$ cancels out   (b) Because $L_r$ and $L_c$ cancel out identically when taking the difference   (c) Only for square matrices   (d) Only when $B = 0$',
              answer: 'Correct Option: (b) Subtracting the two address equations cancels $B$, $L_r$, and $L_c$ identically!',
            },
          ],
        },
        {
          heading: 'Part B: 6 Tricky 2D Array Dry-Run & Error-Spotting Snippets (From Drive 2D Tests)',
          qa: [
            {
              question: 'Snippet 1 (Jagged Array Last-Element Sum):\nint[][] arr = { {1, 2, 3}, {4, 5}, {6, 7, 8, 9} };\nint sum = 0;\nfor (int i = 0; i < arr.length; i++) sum += arr[i][arr[i].length - 1];\nSystem.out.println(sum);',
              answer: 'Adds the last element of each jagged row: arr[0][2] ($3$) + arr[1][1] ($5$) + arr[2][3] ($9$) = $17$.',
            },
            {
              question: 'Snippet 2 (Nested Indexing Trap):\nint[][] a = { {1, 2, 3}, {2, 3, 4}, {3, 4, 5}, {4, 5, 6} };\nSystem.out.println(a[a[0][0]][1] + a[a[2][2] - 2][a[3].length - 1]);',
              answer: 'Evaluate inner lookups first: a[0][0] $= 1 \\implies$ a[1][1] $= 3$. Next, a[2][2] $- 2 = 5 - 2 = 3$ and a[3].length $- 1 = 3 - 1 = 2 \\implies$ a[3][2] $= 6$. Output: $3 + 6 = 9$.',
            },
            {
              question: 'Snippet 3 (Find the Runtime Error!):\nint[][] mat = { {1, 2, 3}, {4, 5, 6} };\nint sum = 0;\nfor (int i = 0; i < mat[0].length; i++) sum += mat[i][i];',
              answer: 'Runtime Error (ArrayIndexOutOfBoundsException): mat is a $2 \\times 3$ rectangular matrix (mat.length == 2, mat[0].length == 3). When $i = 2$, mat[2][2] crashes because valid row indices are only $0$ and $1$! Fix: loop up to Math.min(mat.length, mat[0].length).',
            },
            {
              question: 'Snippet 4 (Primary Minus Secondary Diagonal Difference):\nint[][] m = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };\nint sum = 0;\nfor (int i = 0; i < m.length; i++) sum += m[i][i] - m[i][m.length - 1 - i];\nSystem.out.println(sum);',
              answer: 'Row 0: $1 - 3 = -2$; Row 1: $5 - 5 = 0$; Row 2: $9 - 7 = +2$. Total sum $= -2 + 0 + 2 = 0$.',
            },
            {
              question: 'Snippet 5 (Upper Triangle Sum):\nint[][] a = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };\nint s = 0;\nfor (int i = 0; i < 3; i++)\n    for (int j = i; j < 3; j++) s += a[i][j];\nSystem.out.println(s);',
              answer: 'Sums $i \\le j$: $(1 + 2 + 3) + (5 + 6) + (9) = 6 + 11 + 9 = 26$.',
            },
            {
              question: 'Snippet 6 (Checkerboard Parity Sum (i + j) % 2 == 0):\nint[][] a = { {5, 3, 8}, {1, 4, 7}, {2, 9, 6} };\nint sum = 0;\nfor (int i = 0; i < 3; i++)\n    for (int j = 0; j < 3; j++)\n        if ((i + j) % 2 == 0) sum += a[i][j];\nSystem.out.println(sum);',
              answer: 'Selects (0,0)=5, (0,2)=8, (1,1)=4, (2,0)=2, (2,2)=6 (corners + center!). Output: $5 + 8 + 4 + 2 + 6 = 25$.',
            },
          ],
        },
      ],
    },
  ],
};