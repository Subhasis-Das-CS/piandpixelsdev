export const c12ArraysPracticalMcqs = {
  id: 'c12-arrays-practical',
  title: '1D & 2D Array Algorithms, Matrix Operations & ISC Practicals',
  shortTitle: 'Arrays & Matrices',
  description:
    'Java 2D heap layout & jagged arrays, Insertion/Selection/Bubble Sort, Binary Search, merging, matrix diagonals/boundaries/transpose/90° rotation, Saddle Point, multiplication, StringTokenizer & ISC Practical algorithms.',
  questions: [
    // =========================================================================
    // SECTION 1: JAVA 1D & 2D ARRAY INTERNALS & JAGGED ARRAYS (Q1–Q7)
    // =========================================================================
    {
      id: 'C12-AP-01',
      number: 1,
      question: 'How does the Java Virtual Machine (JVM) internally represent a 2D array declared as int[][] mat = new int[4][5];?',
      options: [
        'As a single flat primitive block of 20 integers without row objects',
        'As an "array of arrays": a 1D array of 4 references, each pointing to a separate 1D int array of length 5 on the Heap',
        'As a linked list of 4 column nodes stored on the Stack',
        'As a Column-Major table stored in MetaSpace',
      ],
      correctIndex: 1,
      explanation:
        'In Java, 2D arrays are implemented as an array of 1D array references on the Heap. That is why rows can even have different lengths (jagged arrays).',
    },
    {
      id: 'C12-AP-02',
      number: 2,
      question: 'Given the jagged array:\nint[][] jag = { {10, 20}, {30, 40, 50, 60}, {70} };\nWhat is the output of System.out.println(jag.length + " " + jag[1].length + " " + jag[2][0]);?',
      options: [
        '3 2 70',
        '3 4 70',
        '7 4 70',
        '3 3 70',
      ],
      correctIndex: 1,
      explanation:
        'jag.length gives the number of rows (3), jag[1].length gives the length of row index 1 ({30, 40, 50, 60} → 4), and jag[2][0] accesses 70.',
    },
    {
      id: 'C12-AP-03',
      number: 3,
      question: 'What happens if you declare int[][] grid = new int[3][]; and immediately execute System.out.println(grid[0].length);?',
      options: [
        'Prints 0',
        'Compilation error',
        'Throws NullPointerException at runtime',
        'Throws ArrayIndexOutOfBoundsException at runtime',
      ],
      correctIndex: 2,
      explanation:
        'new int[3][] allocates 3 row references initialized to null. Accessing grid[0].length dereferences null, throwing a NullPointerException.',
    },
    {
      id: 'C12-AP-04',
      number: 4,
      question: 'In Java, when an array int[] arr is passed as an argument to a method void modify(int[] x), what happens if the method executes x[0] = 99;?',
      options: [
        'arr[0] remains unchanged because Java passes a full copy of the array',
        'arr[0] becomes 99 because the object reference to the same Heap array is passed',
        'Compilation error because arrays are immutable',
        'A new array is automatically returned to the caller',
      ],
      correctIndex: 1,
      explanation:
        'Java passes the array reference by value, meaning both arr and x point to the exact same array object in Heap memory. Modifying elements via x[0] mutates the original array.',
    },
    {
      id: 'C12-AP-05',
      number: 5,
      question: 'Consider:\nint[] a = {2, 4, 6};\nint[] b = a;\nb[1] = 40;\nSystem.out.println(a[1]);\nWhat is printed?',
      options: [
        '4',
        '40',
        '0',
        'Compilation error',
      ],
      correctIndex: 1,
      explanation:
        'int[] b = a; copies only the reference, not the elements (reference aliasing). Changing b[1] directly updates a[1] to 40.',
    },
    {
      id: 'C12-AP-06',
      number: 6,
      question: 'For a rectangular matrix int[][] M = new int[R][C] where R != C, which nested loop structure correctly computes the sum of EACH COLUMN without throwing ArrayIndexOutOfBoundsException?',
      options: [
        'Outer loop i from 0 to R-1; inner loop j from 0 to C-1; accumulate M[j][i]',
        'Outer loop j from 0 to C-1; inner loop i from 0 to R-1; accumulate M[i][j]',
        'Outer loop j from 0 to R-1; inner loop i from 0 to C-1; accumulate M[i][j]',
        'Single loop i from 0 to R-1; accumulate M[i][i]',
      ],
      correctIndex: 1,
      explanation:
        'To sum column-by-column in an R × C matrix, keep the column index j (0 to C-1) in the outer loop and sweep row index i (0 to R-1) in the inner loop, accessing M[i][j].',
    },
    {
      id: 'C12-AP-07',
      number: 7,
      question: 'Which statement correctly checks whether an element at position (i, j) is one of the FOUR CORNERS of an M × N matrix?',
      options: [
        '(i == 0 || i == M - 1) || (j == 0 || j == N - 1)',
        '(i == 0 || i == M - 1) && (j == 0 || j == N - 1)',
        '(i == 0 && j == 0) && (i == M - 1 && j == N - 1)',
        'i == j || i + j == N - 1',
      ],
      correctIndex: 1,
      explanation:
        'A corner must simultaneously lie on the first or last row (i == 0 || i == M - 1) AND on the first or last column (j == 0 || j == N - 1). Using || between them would select the entire boundary instead.',
    },

    // =========================================================================
    // SECTION 2: 1D ARRAY ALGORITHMS — SORTING, SEARCHING & MERGING (Q8–Q14)
    // =========================================================================
    {
      id: 'C12-AP-08',
      number: 8,
      question: 'Trace Insertion Sort (ascending) on the array {9, 5, 1, 4, 3}. What is the state of the array immediately after placing key = 1 (end of pass i = 2)?',
      options: [
        '{5, 9, 1, 4, 3}',
        '{1, 5, 9, 4, 3}',
        '{1, 4, 5, 9, 3}',
        '{1, 3, 4, 5, 9}',
      ],
      correctIndex: 1,
      explanation:
        'Pass i = 1 inserts 5 before 9 → {5, 9, 1, 4, 3}. Pass i = 2 takes key = 1, shifts 9 and 5 right, and inserts 1 at index 0 → {1, 5, 9, 4, 3}.',
    },
    {
      id: 'C12-AP-09',
      number: 9,
      question: 'Which sorting algorithm achieves O(n) best-case time complexity (only n − 1 comparisons and 0 shifts) when the input array is ALREADY sorted?',
      options: [
        'Selection Sort',
        'Insertion Sort',
        'Standard non-optimized Bubble Sort without a swapped flag',
        'Both Selection Sort and Merge Sort',
      ],
      correctIndex: 1,
      explanation:
        'In Insertion Sort, the inner while loop terminates immediately on the first comparison for each of the n − 1 elements when already sorted, taking linear O(n) time. Selection Sort always takes O(n²).',
    },
    {
      id: 'C12-AP-10',
      number: 10,
      question: 'In Selection Sort on an array of n distinct elements, what is the MAXIMUM number of element swaps performed across the entire sort?',
      options: [
        'n − 1 swaps',
        'n(n − 1) / 2 swaps',
        'n² swaps',
        'log₂ n swaps',
      ],
      correctIndex: 0,
      explanation:
        'Selection Sort performs at most 1 swap per outer pass (placing the minimum element into position i), resulting in at most n − 1 swaps total — far fewer writes than Bubble or Insertion Sort.',
    },
    {
      id: 'C12-AP-11',
      number: 11,
      question: 'Which precondition MUST be satisfied before applying Binary Search to a 1D array?',
      options: [
        'The array length must be a power of 2',
        'All elements must be positive integers',
        'The array must be sorted in ascending or descending order',
        'The array must contain no negative indices',
      ],
      correctIndex: 2,
      explanation:
        'Binary Search eliminates half the search space each iteration by comparing the target with arr[mid], which is only valid when the array is sorted.',
    },
    {
      id: 'C12-AP-12',
      number: 12,
      question: 'While merging two sorted ascending arrays A (size m) and B (size n) into array C using three pointers (i, j, k), why are two extra while loops required after the main while (i < m && j < n) loop finishes?',
      options: [
        'To sort array C again using Bubble Sort',
        'To copy any remaining unvisited tail elements from whichever array (A or B) was not exhausted first',
        'To remove duplicate values from A and B',
        'To reverse the order of elements in C',
      ],
      correctIndex: 1,
      explanation:
        'The main loop stops as soon as either i == m or j == n. The two trailing loops flush the leftover sorted elements from the remaining array directly into C in O(m + n) total time.',
    },
    {
      id: 'C12-AP-13',
      number: 13,
      question: 'Consider right-rotating a 1D array A of length n by 1 position (moving A[n-1] to A[0] and shifting others right). In which order should the shift loop run so no elements are overwritten prematurely?',
      options: [
        'Forward: for (int i = 0; i < n - 1; i++) A[i + 1] = A[i];',
        'Backward: for (int i = n - 1; i > 0; i--) A[i] = A[i - 1];',
        'Middle outward: from n / 2 to n - 1',
        'Order does not matter for right-shifting',
      ],
      correctIndex: 1,
      explanation:
        'Shifting forward overwrites every slot with A[0]. Saving temp = A[n-1] first, then shifting backward from n-1 down to 1, and finally setting A[0] = temp preserves every element.',
    },
    {
      id: 'C12-AP-14',
      number: 14,
      question: 'To remove duplicate values from a sorted 1D array A of size n in-place (keeping unique elements at the front), which condition identifies a new unique element at index i (for i >= 1)?',
      options: [
        'A[i] == A[i - 1]',
        'A[i] != A[i - 1]',
        'A[i] > A[0]',
        'A[i] % 2 != 0',
      ],
      correctIndex: 1,
      explanation:
        'In a sorted array, all identical values sit consecutively. Whenever A[i] != A[i - 1], A[i] is guaranteed to be a brand-new unique element.',
    },

    // =========================================================================
    // SECTION 3: 2D MATRIX REGIONS, SYMMETRY, TRANSPOSE & ROTATIONS (Q15–Q23)
    // =========================================================================
    {
      id: 'C12-AP-15',
      number: 15,
      question: 'In an N × N square matrix (0-indexed), what are the exact index conditions for the Primary (Left) Diagonal and Secondary (Right) Diagonal respectively?',
      options: [
        'i == j   and   i + j == N',
        'i == j   and   i + j == N - 1',
        'i + j == N - 1   and   i == j',
        'i == 0   and   j == N - 1',
      ],
      correctIndex: 1,
      explanation:
        'Primary (main/left) diagonal runs from (0,0) to (N-1,N-1) where i == j. Secondary (anti/right) diagonal runs from (0,N-1) to (N-1,0) where i + j == N - 1.',
    },
    {
      id: 'C12-AP-16',
      number: 16,
      question: 'When computing the combined sum of BOTH diagonals of an N × N matrix without double-counting any element, what happens when N is ODD (e.g., N = 5)?',
      options: [
        'No element overlaps between the two diagonals',
        'The center element M[N/2][N/2] lies on BOTH diagonals and must be added only once (e.g., using an if-else or subtracting it once)',
        'All four corners lie on both diagonals',
        'The entire middle row lies on both diagonals',
      ],
      correctIndex: 1,
      explanation:
        'When N is odd, index i = j = N / 2 satisfies both i == j and i + j == N - 1. Using if (i == j || i + j == N - 1) in a nested loop automatically counts that center cell only once.',
    },
    {
      id: 'C12-AP-17',
      number: 17,
      question: 'Which condition selects ONLY the NON-BOUNDARY (strictly interior) elements of an M × N matrix?',
      options: [
        'i == 0 || i == M - 1 || j == 0 || j == N - 1',
        'i > 0 && i < M - 1 && j > 0 && j < N - 1',
        'i >= 0 && i <= M - 1 && j >= 0 && j <= N - 1',
        'i > 0 || j > 0',
      ],
      correctIndex: 1,
      explanation:
        'Boundary elements lie on row 0, row M-1, col 0, or col N-1. The interior (non-boundary) submatrix runs strictly over 1 <= i <= M - 2 and 1 <= j <= N - 2.',
    },
    {
      id: 'C12-AP-18',
      number: 18,
      question: 'An N × N square matrix A is called a SYMMETRIC matrix if and only if for all valid indices (i, j):',
      options: [
        'A[i][j] == A[N - 1 - i][N - 1 - j]',
        'A[i][j] == A[j][i]',
        'A[i][j] == -A[j][i]',
        'A[i][j] == 0 whenever i != j',
      ],
      correctIndex: 1,
      explanation:
        'A matrix is symmetric when it equals its own transpose (A = Aᵀ), i.e., A[i][j] == A[j][i] for every pair of indices.',
    },
    {
      id: 'C12-AP-19',
      number: 19,
      question: 'To transpose an N × N square matrix IN-PLACE (without creating a second array), what MUST the inner loop start at when swapping A[i][j] with A[j][i]?',
      options: [
        'for (int j = 0; j < N; j++)',
        'for (int j = i + 1; j < N; j++)',
        'for (int j = 0; j < N - i; j++)',
        'for (int j = N - 1; j >= 0; j--)',
      ],
      correctIndex: 1,
      explanation:
        'If j runs from 0 to N-1, every off-diagonal pair (i, j) and (j, i) gets swapped TWICE, restoring the original matrix! Starting at j = i + 1 swaps only the upper triangle with the lower triangle once.',
    },
    {
      id: 'C12-AP-20',
      number: 20,
      question: 'Which index mapping rotates an N × N square matrix A by 90° CLOCKWISE into a new matrix B?',
      options: [
        'B[j][i] = A[i][j]',
        'B[j][N - 1 - i] = A[i][j]',
        'B[N - 1 - j][i] = A[i][j]',
        'B[N - 1 - i][N - 1 - j] = A[i][j]',
      ],
      correctIndex: 1,
      explanation:
        'In a 90° clockwise rotation, row 0 becomes the last column (N - 1), and element (i, j) moves to row j and column (N - 1 - i). (Equivalently: Transpose followed by reversing each row.)',
    },
    {
      id: 'C12-AP-21',
      number: 21,
      question: 'Which index mapping rotates an N × N square matrix A by 90° ANTI-CLOCKWISE (counter-clockwise) into matrix B?',
      options: [
        'B[j][N - 1 - i] = A[i][j]',
        'B[N - 1 - j][i] = A[i][j]',
        'B[i][N - 1 - j] = A[i][j]',
        'B[N - 1 - i][j] = A[i][j]',
      ],
      correctIndex: 1,
      explanation:
        'In a 90° anti-clockwise rotation, element (i, j) moves to (N - 1 - j, i). Notice that row 0 becomes column 0 from bottom to top.',
    },
    {
      id: 'C12-AP-22',
      number: 22,
      question: 'What defines a SADDLE POINT in a 2D matrix A[M][N] (classic ISC Board question)?',
      options: [
        'An element that is the maximum in both its row and its column',
        'An element that is the MINIMUM in its row and simultaneously the MAXIMUM in its column',
        'The center element of an odd-order square matrix',
        'Any element lying on both diagonals whose value is 0',
      ],
      correctIndex: 1,
      explanation:
        'In ISC Computer Science, a Saddle Point is an entry A[r][c] that is the smallest value in row r AND the largest value in column c (some matrices have no saddle point).',
    },
    {
      id: 'C12-AP-23',
      number: 23,
      question: 'Matrix A has order (3 × 4) and Matrix B has order (4 × 5). What is the order of the product matrix C = A × B, and how many scalar multiplications compute ONE cell C[i][j]?',
      options: [
        'Order (3 × 5) and 4 multiplications per cell',
        'Order (4 × 4) and 3 multiplications per cell',
        'Order (3 × 5) and 5 multiplications per cell',
        'Multiplication is impossible because A and B are not square',
      ],
      correctIndex: 0,
      explanation:
        'Multiplying (M × P) by (P × N) is valid because the inner dimensions match (P = 4), yielding an (M × N) = (3 × 5) matrix where each cell sums P = 4 products: C[i][j] += A[i][k] * B[k][j].',
    },

    // =========================================================================
    // SECTION 4: ISC PRACTICAL ALGORITHMS & STRINGTOKENIZER (Q24–Q30)
    // =========================================================================
    {
      id: 'C12-AP-24',
      number: 24,
      question: 'In the ISC Practical "Sort Only Non-Boundary Elements" of an M × N matrix (M, N > 2), how many interior elements are extracted into a temporary 1D array for sorting?',
      options: [
        'M × N',
        '(M − 1) × (N − 1)',
        '(M − 2) × (N − 2)',
        '2M + 2N − 4',
      ],
      correctIndex: 2,
      explanation:
        'Removing the top & bottom rows leaves (M − 2) rows, and removing the left & right columns leaves (N − 2) columns — giving (M − 2) × (N − 2) non-boundary elements. (The boundary itself has 2M + 2N − 4 elements.)',
    },
    {
      id: 'C12-AP-25',
      number: 25,
      question: 'In a clockwise Spiral Matrix fill of an N × N grid (using four bounds top, bottom, left, right), what are the four traversal directions in exact order per layer?',
      options: [
        'Top row (left→right), Right col (top→bottom), Bottom row (right→left), Left col (bottom→top)',
        'Left col (top→bottom), Bottom row (left→right), Right col (bottom→top), Top row (right→left)',
        'Top row (left→right), Bottom row (left→right), Left col (top→bottom), Right col (top→bottom)',
        'Primary diagonal, Secondary diagonal, Boundary, Interior',
      ],
      correctIndex: 0,
      explanation:
        'Clockwise spiral filling sweeps Top (left→right, top++), Right (top→bottom, right--), Bottom (right→left, bottom--), and Left (bottom→top, left++) until the bounds cross.',
    },
    {
      id: 'C12-AP-26',
      number: 26,
      question: 'In the ISC ISBN-10 Validator practical, a 10-character ISBN ending in "X" is valid when the weighted sum (10·d₁ + 9·d₂ + ... + 1·d₁₀) is divisible by 11. What numeric value does the final character \'X\' represent?',
      options: [
        '0',
        '1',
        '10',
        '11',
      ],
      correctIndex: 2,
      explanation:
        'In ISBN-10, only the 10th check position may hold \'X\' (Roman numeral 10), contributing 1 × 10 = 10 to the weighted sum modulo 11.',
    },
    {
      id: 'C12-AP-27',
      number: 27,
      question: 'A positive integer n (having d digits) is a Kaprekar Number if splitting n² into a right part of d digits and a left part of the remaining digits gives left + right == n. Which number is a valid Kaprekar number?',
      options: [
        '25 (25² = 625 → 6 + 25 = 31)',
        '45 (45² = 2025 → 20 + 25 = 45)',
        '12 (12² = 144 → 1 + 44 = 45)',
        '15 (15² = 225 → 2 + 25 = 27)',
      ],
      correctIndex: 1,
      explanation:
        '45 has d = 2 digits; 45² = 2025. Taking 2025 % 100 = 25 (right) and 2025 / 100 = 20 (left), we get 20 + 25 = 45 == n.',
    },
    {
      id: 'C12-AP-28',
      number: 28,
      question: 'In the ISC "Day Number to Date + N Days" practical, which Java boolean expression accurately checks whether a given year y is a Leap Year?',
      options: [
        'y % 4 == 0',
        '(y % 4 == 0 && y % 100 != 0) || (y % 400 == 0)',
        '(y % 4 == 0 || y % 100 == 0) && (y % 400 == 0)',
        'y % 4 == 0 && y % 400 == 0',
      ],
      correctIndex: 1,
      explanation:
        'Century years (like 1900) are NOT leap years unless divisible by 400 (like 2000). Therefore: (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0).',
    },
    {
      id: 'C12-AP-29',
      number: 29,
      question: 'What is the output of the following Java snippet using StringTokenizer?\nStringTokenizer st = new StringTokenizer("JAVA,ISC;2026!  CODE", ",;! ");\nSystem.out.println(st.countTokens());',
      options: [
        '2',
        '3',
        '4',
        '6',
      ],
      correctIndex: 2,
      explanation:
        'Every character in the delimiter string ",;! " acts as a separate delimiter, and consecutive delimiters (like "!  ") are skipped automatically, yielding 4 tokens: "JAVA", "ISC", "2026", "CODE".',
    },
    {
      id: 'C12-AP-30',
      number: 30,
      question: 'In the ISC Sentence Word-Length Sorter (ascending by word length, breaking ties alphabetically), which swap condition between words[j] and words[j + 1] is correct?',
      options: [
        'words[j].length() > words[j + 1].length() || words[j].compareTo(words[j + 1]) > 0',
        'words[j].length() > words[j + 1].length() || (words[j].length() == words[j + 1].length() && words[j].compareTo(words[j + 1]) > 0)',
        'words[j].length() < words[j + 1].length() && words[j].compareTo(words[j + 1]) < 0',
        'words[j].compareTo(words[j + 1]) > 0',
      ],
      correctIndex: 1,
      explanation:
        'You must check lexicographical order (compareTo > 0) ONLY when both words have the exact same length; otherwise a shorter word like "ZOO" would be wrongly swapped after a longer word like "APPLE".',
    },
  ],
};