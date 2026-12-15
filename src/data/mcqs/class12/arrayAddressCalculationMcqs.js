export const c12ArrayAddressCalculationMcqs = {
  id: 'c12-array-address-calculation',
  title: 'Array Memory Address Calculation (1D & 2D Row/Column-Major)',
  shortTitle: 'Array Address Calculation',
  description:
    'Contiguous memory & Java primitive sizes, 1D address formulas (0-based, 1-based & negative lower bounds), 2D Row-Major & Column-Major calculations, reverse base/dimension problems & square matrix properties.',
  questions: [
    // =========================================================================
    // SECTION 1: MEMORY FUNDAMENTALS, SIZES & BOUNDS (Q1–Q6)
    // =========================================================================
    {
      id: 'C12-AC-01',
      number: 1,
      question: 'Why does accessing any element arr[i] in a 1D array take constant O(1) time regardless of the array length?',
      options: [
        'Because arrays are stored as binary search trees in RAM',
        'Because elements are stored in contiguous memory locations of equal byte width, allowing direct offset arithmetic',
        'Because the JVM caches every index in CPU registers',
        'Because arrays automatically sort themselves in memory',
      ],
      correctIndex: 1,
      explanation:
        'Contiguous allocation with uniform element width W lets the processor compute Address(arr[i]) = Base + W × (i − L) in one arithmetic step without traversing earlier elements.',
    },
    {
      id: 'C12-AC-02',
      number: 2,
      question: 'In Java (ISC specification), what are the exact memory sizes (W) in bytes of char, int, float, and double respectively?',
      options: [
        '1, 2, 4, and 8 bytes',
        '2, 4, 4, and 8 bytes',
        '2, 2, 4, and 8 bytes',
        '1, 4, 8, and 8 bytes',
      ],
      correctIndex: 1,
      explanation:
        'In Java: byte = 1, short = 2, char = 2 (UTF-16), int = 4, float = 4, long = 8, and double = 8 bytes.',
    },
    {
      id: 'C12-AC-03',
      number: 3,
      question: 'How many total bytes of memory are occupied by a 1D array declared with bounds double arr[-12 ... 18]?',
      options: [
        '240 bytes',
        '248 bytes',
        '256 bytes',
        '124 bytes',
      ],
      correctIndex: 1,
      explanation:
        'Total elements N = U − L + 1 = 18 − (−12) + 1 = 31 elements. Since double takes W = 8 bytes, total memory = 31 × 8 = 248 bytes.',
    },
    {
      id: 'C12-AC-04',
      number: 4,
      question: 'A 2D character array in Java has bounds char grid[-3 ... 4][2 ... 9]. What is the total memory occupied by this array?',
      options: [
        '64 bytes',
        '112 bytes',
        '128 bytes',
        '256 bytes',
      ],
      correctIndex: 2,
      explanation:
        'Rows R = 4 − (−3) + 1 = 8; Columns C = 9 − 2 + 1 = 8. Total elements = 8 × 8 = 64. With char size W = 2 bytes, total memory = 64 × 2 = 128 bytes.',
    },
    {
      id: 'C12-AC-05',
      number: 5,
      question: 'In which order are 2D array elements stored in memory in Row-Major Order versus Column-Major Order?',
      options: [
        'Row-Major stores entire columns consecutively; Column-Major stores entire rows consecutively',
        'Row-Major stores elements row-by-row (rightmost subscript varies fastest); Column-Major stores column-by-column (leftmost subscript varies fastest)',
        'Both store diagonal elements first followed by upper and lower triangles',
        'Row-Major is used only for 1D arrays; Column-Major is used only for 3D arrays',
      ],
      correctIndex: 1,
      explanation:
        'In Row-Major order (used by C, C++, Java), all elements of row 0 are placed first, then row 1, etc. In Column-Major order (used by Fortran, MATLAB), all elements of column 0 are placed first, then column 1.',
    },
    {
      id: 'C12-AC-06',
      number: 6,
      question: 'For a 2D array A[Lr ... Ur][Lc ... Uc], what are the exact formulas for the total number of rows (R) and total number of columns (C)?',
      options: [
        'R = Ur − Lr   and   C = Uc − Lc',
        'R = Ur − Lr + 1   and   C = Uc − Lc + 1',
        'R = Ur + Lr + 1   and   C = Uc + Lc + 1',
        'R = Uc − Lr + 1   and   C = Ur − Lc + 1',
      ],
      correctIndex: 1,
      explanation:
        'Because both lower and upper bounds are inclusive, the count of indices along any dimension is always (Upper Bound − Lower Bound + 1).',
    },

    // =========================================================================
    // SECTION 2: 1D ARRAY ADDRESS CALCULATIONS (Q7–Q12)
    // =========================================================================
    {
      id: 'C12-AC-07',
      number: 7,
      question: 'A 0-indexed integer array int arr[25] has Base Address B = 2000 and element size W = 4 bytes. What is the memory address of arr[14]?',
      options: [
        '2052',
        '2056',
        '2060',
        '2014',
      ],
      correctIndex: 1,
      explanation:
        'Address(arr[14]) = B + W × (i − L) = 2000 + 4 × (14 − 0) = 2000 + 56 = 2056.',
    },
    {
      id: 'C12-AC-08',
      number: 8,
      question: 'A 1D array of long integers (W = 8 bytes) is declared with bounds long data[-10 ... 20] and Base Address B = 5000. Find the address of data[5].',
      options: [
        '5040',
        '5080',
        '5120',
        '5128',
      ],
      correctIndex: 2,
      explanation:
        'Address(data[5]) = 5000 + 8 × (5 − (−10)) = 5000 + 8 × 15 = 5000 + 120 = 5120.',
    },
    {
      id: 'C12-AC-09',
      number: 9,
      question: 'In a 1D float array val[4 ... 30] (W = 4 bytes), the element val[19] is stored at memory address 3160. What is the Base Address (B) of the array?',
      options: [
        '3084',
        '3100',
        '3104',
        '3220',
      ],
      correctIndex: 1,
      explanation:
        '3160 = B + 4 × (19 − 4) = B + 4 × 15 = B + 60 ⇒ B = 3160 − 60 = 3100.',
    },
    {
      id: 'C12-AC-10',
      number: 10,
      question: 'In a 1D array A[1 ... 50], element A[10] is stored at address 1045 and A[22] is stored at address 1141. What is the size W of each element?',
      options: [
        '2 bytes (short / char)',
        '4 bytes (int / float)',
        '8 bytes (long / double)',
        '12 bytes',
      ],
      correctIndex: 2,
      explanation:
        'Address difference = 1141 − 1045 = 96 bytes across (22 − 10) = 12 elements. Therefore W = 96 / 12 = 8 bytes (long or double).',
    },
    {
      id: 'C12-AC-11',
      number: 11,
      question: 'What is the byte distance in memory between arr[6] and arr[21] in a 1D short array (W = 2 bytes)?',
      options: [
        '15 bytes',
        '30 bytes',
        '32 bytes',
        '60 bytes',
      ],
      correctIndex: 1,
      explanation:
        'Byte distance = |21 − 6| × W = 15 × 2 = 30 bytes.',
    },
    {
      id: 'C12-AC-12',
      number: 12,
      question: 'An integer array int scores[10 ... 40] (W = 4 bytes) starts at Base Address 4200. Which element is stored at memory address 4272?',
      options: [
        'scores[18]',
        'scores[27]',
        'scores[28]',
        'scores[29]',
      ],
      correctIndex: 2,
      explanation:
        'Offset = 4272 − 4200 = 72 bytes = 72 / 4 = 18 positions from lower bound 10. Thus index i = 10 + 18 = 28 (scores[28]).',
    },

    // =========================================================================
    // SECTION 3: 2D ARRAY — ROW-MAJOR ORDER CALCULATIONS (Q13–Q20)
    // =========================================================================
    {
      id: 'C12-AC-13',
      number: 13,
      question: 'Which formula gives the memory address of element A[i][j] in a 2D array A[Lr ... Ur][Lc ... Uc] stored in ROW-MAJOR order (with R rows, C columns, Base B, and width W)?',
      options: [
        'B + W × [R × (j − Lc) + (i − Lr)]',
        'B + W × [C × (i − Lr) + (j − Lc)]',
        'B + W × [C × (j − Lc) + (i − Lr)]',
        'B + W × [R × (i − Lr) + (j − Lc)]',
      ],
      correctIndex: 1,
      explanation:
        'In Row-Major order, skipping (i − Lr) complete rows skips C × (i − Lr) elements, plus (j − Lc) elements in the target row: Address = B + W × [C × (i − Lr) + (j − Lc)].',
    },
    {
      id: 'C12-AC-14',
      number: 14,
      question: 'A 0-indexed Java 2D integer array int M[6][8] (W = 4 bytes) has Base Address B = 1000 and is stored in Row-Major order. Find the address of M[3][5].',
      options: [
        '1116',
        '1132',
        '1096',
        '1124',
      ],
      correctIndex: 0,
      explanation:
        'Here C = 8, Lr = 0, Lc = 0. Address(M[3][5]) = 1000 + 4 × [8 × 3 + 5] = 1000 + 4 × 29 = 1000 + 116 = 1116.',
    },
    {
      id: 'C12-AC-15',
      number: 15,
      question: 'A 2D array double D[1 ... 10][1 ... 12] (W = 8 bytes) is stored in Row-Major order with Base Address B = 3000. Calculate the address of D[4][7].',
      options: [
        '3336',
        '3504',
        '3432',
        '3384',
      ],
      correctIndex: 0,
      explanation:
        'Columns C = 12 − 1 + 1 = 12. Address(D[4][7]) = 3000 + 8 × [12 × (4 − 1) + (7 − 1)] = 3000 + 8 × [36 + 6] = 3000 + 8 × 42 = 3336.',
    },
    {
      id: 'C12-AC-16',
      number: 16,
      question: 'An ISC 2D integer array has bounds int X[-5 ... 5][-3 ... 6] (W = 4 bytes) and Base Address B = 2500. Find the address of X[2][4] in Row-Major order.',
      options: [
        '2772',
        '2808',
        '2840',
        '2780',
      ],
      correctIndex: 1,
      explanation:
        'Columns C = 6 − (−3) + 1 = 10. Row offset = 2 − (−5) = 7; Col offset = 4 − (−3) = 7. Address = 2500 + 4 × [10 × 7 + 7] = 2500 + 4 × 77 = 2500 + 308 = 2808.',
    },
    {
      id: 'C12-AC-17',
      number: 17,
      question: 'A 2D integer array int P[1 ... 8][1 ... 6] (W = 4 bytes) is stored in Row-Major order. If P[5][3] is located at address 1208, what is the Base Address B?',
      options: [
        '1088',
        '1104',
        '1112',
        '1128',
      ],
      correctIndex: 1,
      explanation:
        'Columns C = 6. Element offset = 6 × (5 − 1) + (3 − 1) = 24 + 2 = 26 elements = 26 × 4 = 104 bytes. Thus B = 1208 − 104 = 1104.',
    },
    {
      id: 'C12-AC-18',
      number: 18,
      question: 'A 0-indexed 2D integer array A[0 ... 9][0 ... C−1] (W = 4 bytes) is stored in Row-Major order. If A[2][3] is at 2092 and A[5][1] is at 2180, how many columns (C) does the array have?',
      options: [
        '6',
        '7',
        '8',
        '9',
      ],
      correctIndex: 2,
      explanation:
        'Byte difference = 2180 − 2092 = 88 bytes = 88 / 4 = 22 elements. Thus (5C + 1) − (2C + 3) = 22 ⇒ 3C − 2 = 22 ⇒ 3C = 24 ⇒ C = 8.',
    },
    {
      id: 'C12-AC-19',
      number: 19,
      question: 'A 2D short array S[0 ... 4][0 ... 5] (W = 2 bytes) is stored in Row-Major order starting at Base Address 4000. Which element is stored at address 4038?',
      options: [
        'S[3][1]',
        'S[3][2]',
        'S[2][4]',
        'S[4][1]',
      ],
      correctIndex: 0,
      explanation:
        'Offset = (4038 − 4000) / 2 = 19 elements. Since C = 6 columns per row, 19 = 6 × 3 + 1, which corresponds to row i = 3 and column j = 1 → S[3][1].',
    },
    {
      id: 'C12-AC-20',
      number: 20,
      question: 'A 2D character array char T[2 ... 9][5 ... 11] (W = 2 bytes) is stored in Row-Major order with Base Address 6000. Find the address of T[6][8].',
      options: [
        '6054',
        '6062',
        '6066',
        '6070',
      ],
      correctIndex: 1,
      explanation:
        'Columns C = 11 − 5 + 1 = 7. Address(T[6][8]) = 6000 + 2 × [7 × (6 − 2) + (8 − 5)] = 6000 + 2 × [28 + 3] = 6000 + 62 = 6062.',
    },

    // =========================================================================
    // SECTION 4: 2D ARRAY — COLUMN-MAJOR ORDER CALCULATIONS (Q21–Q26)
    // =========================================================================
    {
      id: 'C12-AC-21',
      number: 21,
      question: 'Which formula computes the memory address of A[i][j] in a 2D array A[Lr ... Ur][Lc ... Uc] stored in COLUMN-MAJOR order (with R rows, C columns, Base B, and width W)?',
      options: [
        'B + W × [C × (i − Lr) + (j − Lc)]',
        'B + W × [R × (j − Lc) + (i − Lr)]',
        'B + W × [C × (j − Lc) + (i − Lr)]',
        'B + W × [R × (i − Lr) + (j − Lc)]',
      ],
      correctIndex: 1,
      explanation:
        'In Column-Major order, skipping (j − Lc) complete columns skips R × (j − Lc) elements, plus (i − Lr) elements down the target column: Address = B + W × [R × (j − Lc) + (i − Lr)].',
    },
    {
      id: 'C12-AC-22',
      number: 22,
      question: 'A 0-indexed 2D integer array int M[6][8] (W = 4 bytes) has Base Address B = 1000 and is stored in Column-Major order. Find the address of M[3][5].',
      options: [
        '1116',
        '1132',
        '1140',
        '1168',
      ],
      correctIndex: 1,
      explanation:
        'Rows R = 6, Lr = 0, Lc = 0. Address(M[3][5]) = 1000 + 4 × [6 × 5 + 3] = 1000 + 4 × 33 = 1000 + 132 = 1132.',
    },
    {
      id: 'C12-AC-23',
      number: 23,
      question: 'A 2D array double D[1 ... 10][1 ... 12] (W = 8 bytes) is stored in Column-Major order with Base Address B = 3000. Find the address of D[4][7].',
      options: [
        '3336',
        '3480',
        '3504',
        '3568',
      ],
      correctIndex: 2,
      explanation:
        'Rows R = 10 − 1 + 1 = 10. Address(D[4][7]) = 3000 + 8 × [10 × (7 − 1) + (4 − 1)] = 3000 + 8 × [60 + 3] = 3000 + 8 × 63 = 3504.',
    },
    {
      id: 'C12-AC-24',
      number: 24,
      question: 'A 2D float array has bounds float F[-4 ... 6][2 ... 9] (W = 4 bytes) and Base Address B = 1500. Calculate the address of F[2][6] in Column-Major order.',
      options: [
        '1652',
        '1684',
        '1700',
        '1716',
      ],
      correctIndex: 2,
      explanation:
        'Rows R = 6 − (−4) + 1 = 11. Col offset = 6 − 2 = 4; Row offset = 2 − (−4) = 6. Address = 1500 + 4 × [11 × 4 + 6] = 1500 + 4 × 50 = 1700.',
    },
    {
      id: 'C12-AC-25',
      number: 25,
      question: 'A 2D integer array int K[1 ... 7][1 ... 9] (W = 4 bytes) is stored in Column-Major order. If K[4][6] is located at address 5152, find the Base Address B.',
      options: [
        '4984',
        '5000',
        '5012',
        '5024',
      ],
      correctIndex: 1,
      explanation:
        'Rows R = 7. Element offset = 7 × (6 − 1) + (4 − 1) = 35 + 3 = 38 elements = 38 × 4 = 152 bytes. Therefore B = 5152 − 152 = 5000.',
    },
    {
      id: 'C12-AC-26',
      number: 26,
      question: 'A 0-indexed 2D integer array B_arr[0 ... R−1][0 ... 9] (W = 4 bytes) is stored in Column-Major order. If B_arr[2][1] is at 3044 and B_arr[4][4] is at 3160, how many rows (R) does the array have?',
      options: [
        '8',
        '9',
        '10',
        '11',
      ],
      correctIndex: 1,
      explanation:
        'Byte difference = 3160 − 3044 = 116 bytes = 116 / 4 = 29 elements. Thus (4R + 4) − (1R + 2) = 29 ⇒ 3R + 2 = 29 ⇒ 3R = 27 ⇒ R = 9.',
    },

    // =========================================================================
    // SECTION 5: COMPARING ROW-MAJOR VS COLUMN-MAJOR & PROPERTIES (Q27–Q30)
    // =========================================================================
    {
      id: 'C12-AC-27',
      number: 27,
      question: 'For a square matrix int SQ[1 ... 10][1 ... 10] with B = 1000 and W = 4, which element has the EXACT SAME memory address in both Row-Major and Column-Major order?',
      options: [
        'SQ[2][8]',
        'SQ[6][6]',
        'SQ[1][10]',
        'SQ[4][7]',
      ],
      correctIndex: 1,
      explanation:
        'In any square matrix (R = C), Row-Major offset C·(i − Lr) + (j − Lc) equals Column-Major offset R·(j − Lc) + (i − Lr) whenever (i − Lr) = (j − Lc) — i.e., along the main diagonal such as SQ[6][6] (address 1220 in both).',
    },
    {
      id: 'C12-AC-28',
      number: 28,
      question: 'For a 0-indexed integer array int G[5][7] (R = 5, C = 7, B = 2000, W = 4), what is the absolute difference |Address_Row(G[2][4]) − Address_Col(G[2][4])|?',
      options: [
        '4 bytes',
        '8 bytes',
        '16 bytes',
        '24 bytes',
      ],
      correctIndex: 2,
      explanation:
        'Row-Major: 2000 + 4 × (7 × 2 + 4) = 2000 + 72 = 2072. Column-Major: 2000 + 4 × (5 × 4 + 2) = 2000 + 88 = 2088. Absolute difference = |2072 − 2088| = 16 bytes.',
    },
    {
      id: 'C12-AC-29',
      number: 29,
      question: 'In a 2D array A[0 ... 4][0 ... 5] (not at the end of a row or column), which element sits immediately AFTER A[2][3] in physical memory under Row-Major vs. Column-Major order respectively?',
      options: [
        'A[3][3] in Row-Major, and A[2][4] in Column-Major',
        'A[2][4] in Row-Major, and A[3][3] in Column-Major',
        'A[2][4] in both Row-Major and Column-Major',
        'A[3][4] in Row-Major, and A[2][2] in Column-Major',
      ],
      correctIndex: 1,
      explanation:
        'Row-Major moves horizontally across columns first (so A[2][3] is followed by A[2][4]), whereas Column-Major moves vertically down rows first (so A[2][3] is followed by A[3][3]).',
    },
    {
      id: 'C12-AC-30',
      number: 30,
      question: 'Why does a 1D array NOT distinguish between Row-Major and Column-Major storage?',
      options: [
        'Because 1D arrays cannot store numbers',
        'Because a 1D array has only a single subscript, so elements are always laid out linearly from lower bound L to upper bound U',
        'Because Java stores 1D arrays in reverse order',
        'Because 1D arrays use dynamic linked pointers',
      ],
      correctIndex: 1,
      explanation:
        'Row-Major and Column-Major define the linearization order of multiple dimensions (rows vs. columns); a 1D array is already single-dimensional and linear.',
    },
  ],
};