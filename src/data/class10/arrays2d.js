export const arrays2dTopic = {
  id: 'c10-arrays-2d',
  title: 'Two-Dimensional (2D) Arrays',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: FUNDAMENTALS, MEMORY MODEL, ORDER, SIZE & JAGGED ARRAYS
    // =========================================================================
    {
      id: 'c10-arrays2d-fundamentals',
      title: '1. Fundamentals, Memory Structure, Order, Size & Jagged Arrays',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'What is a Two-Dimensional (2D) Array?',
          paragraphs: [
            'A Two-Dimensional (2D) array — also called a Double-Dimensional Array (DDA) or Matrix — organizes homogeneous elements into a tabular grid of rows and columns. Each element is accessed using two subscripts: a[row][col] (commonly written a[i][j]).',
            'In Java, a 2D array is NOT stored as one flat static matrix block. Instead, int[][] arr = new int[n][m]; is stored in Heap Memory as an "array of arrays": one outer array of n reference variables, where each reference points to a separate 1D array of m integers.',
          ],
          bullets: [
            'Order (Dimensions): Written as Rows × Columns (R × C). Always state rows first, columns second.',
            'Row Count: arr.length returns the total number of rows.',
            'Column Count: arr[i].length returns the number of columns in row i (for a regular R × C matrix, arr[0].length gives the column count).',
            'Total Elements: For a regular R × C matrix, total elements = R × C.',
            'Physical Size in Bytes: Total Elements × Size of Data Type in Bytes (int/float: 4B, char/short: 2B, long/double: 8B, byte: 1B). Multiply by 8 for bits.',
            'Default Values: Uninitialized 2D array slots automatically receive Java default values (0 for int, 0.0 for double, \'\\u0000\' for char, false for boolean, null for String).',
          ],
        },
        {
          heading: 'Declaration, Initialization & Jagged Arrays',
          codeTitle: 'Creating Regular & Jagged 2D Arrays in Java',
          code: `// 1. Dynamic Allocation (3 rows, 4 columns -> all initialized to 0)
int[][] mat = new int[3][4];
// mat.length == 3 (rows), mat[0].length == 4 (columns)
// Physical size = 3 * 4 * 4 bytes = 48 bytes

// 2. Static Initialization (Order: 3 x 4)
int a[][] = {
    { 1,   4,   3,   0 },
    { 1,   8,  10,  10 },
    { 100, 200, 300, 400 }
};

// 3. Single-Column Matrix (Order: 4 x 1, NOT 1 x 4!)
int colMat[][] = { {2}, {4}, {5}, {6} };

// 4. Jagged Array (rows with different column counts!)
int[][] jagged = {
    { 2, 3 },          // jagged[0].length == 2
    { 5, 6, 7, 8 },    // jagged[1].length == 4
    { 9, 0, 2 },       // jagged[2].length == 3
    { 3 }              // jagged[3].length == 1
};
// Total elements = 2 + 4 + 3 + 1 = 10 ints -> 10 * 4 = 40 bytes`,
        },
        {
          heading: 'Standard Input & Matrix Display Template (ICSE Format)',
          codeTitle: 'MatrixIO.java — Reading & Displaying an R × C Matrix',
          code: `import java.util.Scanner;

class MatrixIO {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter rows (R) and columns (C): ");
        int R = sc.nextInt();
        int C = sc.nextInt();

        int a[][] = new int[R][C];

        // Input using nested loops (outer = rows, inner = columns)
        System.out.println("Enter " + (R * C) + " elements:");
        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                a[i][j] = sc.nextInt();
            }
        }

        // Display in matrix format
        System.out.println("Matrix:");
        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                System.out.print(a[i][j] + "\\t");
            }
            System.out.println();
        }
    }
}`,
          callout: {
            type: 'warning',
            title: 'Two Runtime Errors to Watch Out For in 2D Arrays',
            text: '(1) ArrayIndexOutOfBoundsException: Thrown at runtime when you access an invalid row or column index — e.g., running i < mat[0].length on a 2 × 3 matrix and accessing mat[i][i] crashes at i = 2 because row 2 does not exist. (2) NullPointerException: Thrown at runtime if you allocate rows only (int[][] a = new int[3][];) and access a[0][0] before initializing row 0 (null row).',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: MATRIX GEOMETRY & INDEX CONDITIONS (MASTER REFERENCE)
    // =========================================================================
    {
      id: 'c10-arrays2d-geometry',
      title: '2. Matrix Geometry & Index Conditions (Diagonals, Triangles, Boundary)',
      readTime: '8 min read',
      blocks: [
        {
          heading: 'Visual Index Map of a Square n × n Matrix',
          paragraphs: [
            'Memorizing the relationship between row index i and column index j makes every ICSE 2D array question straightforward. Here is a 4 × 4 matrix (n = 4, last index = n - 1 = 3):',
          ],
          codeTitle: 'Index Coordinates (i, j) for n = 4',
          code: `          Col 0    Col 1    Col 2    Col 3
Row 0 ->  (0,0)    (0,1)    (0,2)    (0,3)
Row 1 ->  (1,0)    (1,1)    (1,2)    (1,3)
Row 2 ->  (2,0)    (2,1)    (2,2)    (2,3)
Row 3 ->  (3,0)    (3,1)    (3,2)    (3,3)

Primary (Left) Diagonal (i == j):         (0,0), (1,1), (2,2), (3,3)
Secondary (Right) Diagonal (i + j == 3):  (0,3), (1,2), (2,1), (3,0)
Four Corners:                             (0,0), (0,3), (3,0), (3,3)
Inner (Non-Boundary) Elements:            (1,1), (1,2), (2,1), (2,2)`,
        },
        {
          heading: 'Master Table of Matrix Conditions (Square N × N & Rectangular R × C)',
          table: {
            headers: ['Matrix Region', 'Condition (Square n × n)', 'Condition (Rectangular R × C)'],
            rows: [
              ['Primary (Left / Main) Diagonal', 'i == j', 'Square matrices only (or up to min(R, C))'],
              ['Secondary (Right) Diagonal', 'i + j == n - 1', 'Square matrices only'],
              ['Upper Primary Triangle (incl. diagonal)', 'i <= j  (strictly above: i < j)', 'i <= j'],
              ['Lower Primary Triangle (incl. diagonal)', 'i >= j  (strictly below: i > j)', 'i >= j'],
              ['Upper Secondary Triangle (incl. diagonal)', 'i + j <= n - 1  (strictly above: i + j < n - 1)', 'Square matrices only'],
              ['Lower Secondary Triangle (incl. diagonal)', 'i + j >= n - 1  (strictly below: i + j > n - 1)', 'Square matrices only'],
              ['Boundary (Border) Elements', 'i == 0 || i == n - 1 || j == 0 || j == n - 1', 'i == 0 || i == R - 1 || j == 0 || j == C - 1'],
              ['Inner (Non-Boundary) Elements', 'i > 0 && i < n - 1 && j > 0 && j < n - 1', 'i > 0 && i < R - 1 && j > 0 && j < C - 1'],
              ['Four Corner Elements', '(i==0 && j==0) || (i==0 && j==n-1) || (i==n-1 && j==0) || (i==n-1 && j==n-1)', '(i==0 && j==0) || (i==0 && j==C-1) || (i==R-1 && j==0) || (i==R-1 && j==C-1)'],
              ['Middle Element (exists only if R & C are odd)', 'a[n / 2][n / 2] (when n % 2 == 1)', 'a[R / 2][C / 2] (when R % 2 == 1 && C % 2 == 1)'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Quick Trick to Never Confuse i <= j and i >= j',
            text: 'Test the top-right corner (0, n - 1): here i = 0 is smaller than j = n - 1, so i <= j is ALWAYS the Upper Primary Triangle! Test the bottom-left corner (n - 1, 0): here i > j, so i >= j is ALWAYS the Lower Primary Triangle.',
          },
        },
        {
          heading: 'Interactive Drill: Match the Columns (From Test 1 & Test 2 Q2.7)',
          qa: [
            {
              question: 'Match all 8 Java conditions to their exact matrix region:\n1) i == j\n2) i + j == n - 1\n3) i <= j\n4) i >= j\n5) i + j <= n - 1\n6) i + j >= n - 1\n7) i == 0 || i == n - 1 || j == 0 || j == n - 1\n8) (i==0 && j==0) || (i==0 && j==n-1) || (i==n-1 && j==0) || (i==n-1 && j==n-1)',
              answer: '1) Primary (Left) Diagonal\n2) Secondary (Right) Diagonal\n3) Upper Primary Diagonal (including diagonal)\n4) Lower Primary Diagonal (including diagonal)\n5) Upper Secondary Diagonal (including diagonal)\n6) Lower Secondary Diagonal (including diagonal)\n7) Boundary Elements\n8) Corner Elements',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: CORE MATRIX OPERATIONS (SUMS, DIAGONALS, MIN/MAX, TRANSPOSE)
    // =========================================================================
    {
      id: 'c10-arrays2d-core-ops',
      title: '3. Core Operations: Row/Col Sums, Diagonals, Boundary, Min/Max & Transpose',
      readTime: '14 min read',
      blocks: [
        {
          heading: '1. Sum of All Elements, Trace & Row/Column Sums (Square vs Rectangular)',
          paragraphs: [
            'The Trace of a square matrix is the sum of its primary diagonal elements. For Row and Column sums, notice an important distinction: summing a[i][j] and a[j][i] inside one single loop works ONLY when R == C (square matrix). For a general R × C rectangular matrix, compute row sums and column sums in two separate nested loops so you never trigger ArrayIndexOutOfBoundsException.',
          ],
          codeTitle: 'RowColAndTrace.java (Works for ANY R × C Matrix)',
          code: `import java.util.Scanner;

class RowColAndTrace {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter R and C: ");
        int R = sc.nextInt(), C = sc.nextInt();
        int a[][] = new int[R][C];

        System.out.println("Enter elements:");
        for (int i = 0; i < R; i++)
            for (int j = 0; j < C; j++)
                a[i][j] = sc.nextInt();

        // 1. Sum of all elements & Sum of each row + Row with Maximum Sum
        int totalSum = 0;
        int maxRowSum = Integer.MIN_VALUE, maxRowIdx = 0;
        for (int i = 0; i < R; i++) {
            int rowSum = 0;
            for (int j = 0; j < C; j++) {
                rowSum += a[i][j];
                totalSum += a[i][j];
            }
            System.out.println("Sum of Row " + i + " = " + rowSum);
            if (rowSum > maxRowSum) {
                maxRowSum = rowSum;
                maxRowIdx = i;
            }
        }
        System.out.println("Total Sum = " + totalSum);
        System.out.println("Row with Maximum Sum = Row " + maxRowIdx + " (Sum = " + maxRowSum + ")");

        // 2. Sum of each column (separate loop -> safe for rectangular R x C!)
        for (int j = 0; j < C; j++) {
            int colSum = 0;
            for (int i = 0; i < R; i++) {
                colSum += a[i][j];
            }
            System.out.println("Sum of Column " + j + " = " + colSum);
        }

        // 3. Trace (Primary diagonal sum — valid when R == C)
        if (R == C) {
            int trace = 0;
            for (int i = 0; i < R; i++) trace += a[i][i];
            System.out.println("Trace = " + trace + " (" + (trace % 2 == 0 ? "Even" : "Odd") + ")");
        }
    }
}`,
        },
        {
          heading: '2. Diagonals, Boundary, Corners & Middle Element',
          codeTitle: 'DiagonalsBoundaryCorners.java',
          code: `class DiagonalsBoundaryCorners {
    public static void main(String[] args) {
        int a[][] = {
            { 1, 2, 3 },
            { 4, 5, 6 },
            { 7, 8, 9 }
        };
        int R = a.length, C = a[0].length;

        // 1. Boundary Sum (works for any R x C)
        int boundarySum = 0;
        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                if (i == 0 || j == 0 || i == R - 1 || j == C - 1) {
                    boundarySum += a[i][j];
                }
            }
        }
        System.out.println("Boundary Sum = " + boundarySum); // 40

        // 2. Primary & Secondary Diagonal Sums (for square matrix R == C)
        int sld = 0, srd = 0;
        if (R == C) {
            for (int i = 0; i < R; i++) {
                sld += a[i][i];             // Primary diagonal
                srd += a[i][R - 1 - i];     // Secondary diagonal
            }
            System.out.println("Primary Diagonal = " + sld + ", Secondary Diagonal = " + srd);
            System.out.println(sld == srd ? "Diagonals are Equal" : "Diagonals are NOT Equal");
            System.out.println("Boundary + Primary - Secondary = " + (boundarySum + sld - srd));
            System.out.println((sld + srd == boundarySum)
                ? "Sum of diagonals equals boundary sum"
                : "Sum of diagonals does NOT equal boundary sum");
        }

        // 3. Corner Elements + Middle Element (if R and C are odd)
        int cornerSum = a[0][0] + a[0][C - 1] + a[R - 1][0] + a[R - 1][C - 1];
        System.out.println("Corner Sum = " + cornerSum); // 1 + 3 + 7 + 9 = 20
        if (R % 2 == 1 && C % 2 == 1) {
            int mid = a[R / 2][C / 2];
            System.out.println("Corners + Middle = " + (cornerSum + mid)); // 20 + 5 = 25
        }
    }
}`,
          output: `Boundary Sum = 40
Primary Diagonal = 15, Secondary Diagonal = 15
Diagonals are Equal
Boundary + Primary - Secondary = 40
Sum of diagonals does NOT equal boundary sum
Corner Sum = 20
Corners + Middle = 25`,
        },
        {
          heading: '3. Largest, Smallest & Second Largest Element With Coordinates',
          codeTitle: 'MinMaxSecondMax.java (Includes Coordinates)',
          code: `class MinMaxSecondMax {
    public static void main(String[] args) {
        int a[][] = {
            { 12, 45, 7 },
            { 89, 23, 64 },
            { 5,  89, 31 }
        };
        int R = a.length, C = a[0].length;

        int min = Integer.MAX_VALUE, minR = -1, minC = -1;
        int max = Integer.MIN_VALUE, maxR = -1, maxC = -1;
        int secMax = Integer.MIN_VALUE, secR = -1, secC = -1;

        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                if (a[i][j] < min) {
                    min = a[i][j]; minR = i; minC = j;
                }
                if (a[i][j] > max) {
                    secMax = max; secR = maxR; secC = maxC;
                    max = a[i][j]; maxR = i; maxC = j;
                } else if (a[i][j] > secMax && a[i][j] < max) {
                    secMax = a[i][j]; secR = i; secC = j;
                }
            }
        }

        System.out.println("Smallest = " + min + " at (" + minR + ", " + minC + ")");
        System.out.println("Largest = " + max + " at (" + maxR + ", " + maxC + ")");
        if (secR != -1) {
            System.out.println("Second Largest = " + secMax + " at (" + secR + ", " + secC + ")");
        }
    }
}`,
          output: `Smallest = 5 at (2, 0)
Largest = 89 at (1, 0)
Second Largest = 64 at (1, 2)`,
        },
        {
          heading: '4. Matrix Transpose (R × C → C × R), Addition & Subtraction',
          paragraphs: [
            'The transpose of an R × C matrix A is a C × R matrix AT where rows become columns: at[j][i] = a[i][j]. Matrix Addition and Subtraction require both matrices to have the exact same order R × C.',
          ],
          codeTitle: 'TransposeAndAddSub.java',
          code: `class TransposeAndAddSub {
    public static void main(String[] args) {
        // Transpose of a 3 x 3 (or any R x C) matrix
        int a[][] = {
            { 5, 10, 15 },
            { 20, 30, 40 },
            { 1, 2, 3 }
        };
        int R = a.length, C = a[0].length;
        int at[][] = new int[C][R]; // Note: dimensions flip to C x R!

        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                at[j][i] = a[i][j];
            }
        }

        System.out.println("Transpose Matrix:");
        for (int i = 0; i < C; i++) {
            for (int j = 0; j < R; j++) {
                System.out.print(at[i][j] + "\\t");
            }
            System.out.println();
        }

        // Matrix Addition & Subtraction (same order R x C)
        int b[][] = {
            { 1, 1, 1 },
            { 2, 2, 2 },
            { 3, 3, 3 }
        };
        int add[][] = new int[R][C];
        int sub[][] = new int[R][C];
        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                add[i][j] = a[i][j] + b[i][j];
                sub[i][j] = a[i][j] - b[i][j];
            }
        }
    }
}`,
          output: `Transpose Matrix:
5	20	1	
10	30	2	
15	40	3	`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: SPECIAL MATRIX CHECKS
    // =========================================================================
    {
      id: 'c10-arrays2d-special-matrices',
      title: '4. Special Matrices: Symmetric, Identity, Diagonal, Sparse, Triangular & Magic Square',
      readTime: '14 min read',
      blocks: [
        {
          heading: 'Quick Reference: All 8 Special Matrix Definitions',
          table: {
            headers: ['Matrix Type', 'Must Be Square?', 'Mathematical / Java Condition'],
            rows: [
              ['Symmetric Matrix', 'Yes (M × M)', 'A = A^T  →  a[i][j] == a[j][i] for all i, j'],
              ['Skew-Symmetric Matrix', 'Yes (M × M)', 'A^T = −A  →  a[i][j] == -a[j][i] for all i, j (forces all diagonal elements to be 0)'],
              ['Identity (Unit) Matrix', 'Yes (M × M)', 'a[i][j] == 1 when i == j, AND a[i][j] == 0 when i != j'],
              ['Diagonal Matrix', 'Yes (M × M)', 'a[i][j] == 0 for ALL non-diagonal positions (i != j)'],
              ['Upper Triangular Matrix', 'Yes (M × M)', 'All elements strictly below primary diagonal are 0: a[i][j] == 0 whenever i > j'],
              ['Lower Triangular Matrix', 'Yes (M × M)', 'All elements strictly above primary diagonal are 0: a[i][j] == 0 whenever i < j'],
              ['Sparse Matrix', 'No (any R × C)', 'Count of 0 elements > Count of non-zero elements (zeros > (R * C) / 2)'],
              ['Magic Square', 'Yes (M × M)', 'Every row sum, every column sum, primary diagonal sum, and secondary diagonal sum are ALL equal'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'SP-Equivalent Matrix (From Test 1 Q3.2)',
            text: 'An R × C matrix is called an SP-Equivalent Matrix if the Sum of all its elements equals the Product of all its elements (e.g., {{1, 2}, {3, 0}} fails since product=0, while {{1, 2}, {1, 4}} has sum=8, product=8!).',
          },
        },
        {
          heading: '1. Symmetric, Skew-Symmetric, Identity & Diagonal Checks',
          codeTitle: 'SquareMatrixChecks.java',
          code: `class SquareMatrixChecks {
    static boolean isSymmetric(int a[][]) {
        int n = a.length;
        if (n != a[0].length) return false; // Must be square!
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) { // Checking above diagonal is sufficient
                if (a[i][j] != a[j][i]) return false;
            }
        }
        return true;
    }

    static boolean isSkewSymmetric(int a[][]) {
        int n = a.length;
        if (n != a[0].length) return false;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (a[i][j] != -a[j][i]) return false; // Also enforces a[i][i] == 0
            }
        }
        return true;
    }

    static boolean isIdentity(int a[][]) {
        int n = a.length;
        if (n != a[0].length) return false;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i == j && a[i][j] != 1) return false;
                if (i != j && a[i][j] != 0) return false;
            }
        }
        return true;
    }

    static boolean isDiagonal(int a[][]) {
        int n = a.length;
        if (n != a[0].length) return false;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i != j && a[i][j] != 0) return false;
            }
        }
        return true;
    }

    public static void main(String[] args) {
        int sym[][] = { {1, 2, 3}, {2, 5, 6}, {3, 6, 9} };
        int id[][]  = { {1, 0, 0}, {0, 1, 0}, {0, 0, 1} };
        System.out.println("Symmetric? " + isSymmetric(sym)); // true
        System.out.println("Identity?  " + isIdentity(id));   // true
        System.out.println("Diagonal?  " + isDiagonal(id));   // true
    }
}`,
          output: `Symmetric? true
Identity?  true
Diagonal?  true`,
        },
        {
          heading: '2. Upper/Lower Triangular, Sparse, SP-Equivalent & Magic Square',
          codeTitle: 'AdvancedMatrixChecks.java',
          code: `class AdvancedMatrixChecks {
    // Upper Triangular, Lower Triangular, or Neither (Revision Q11)
    static void checkTriangular(int a[][]) {
        int n = a.length;
        boolean upper = true, lower = true;
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i > j && a[i][j] != 0) upper = false; // Non-zero below diagonal
                if (i < j && a[i][j] != 0) lower = false; // Non-zero above diagonal
            }
        }
        if (upper && lower) System.out.println("Both Upper and Lower Triangular (Diagonal Matrix)");
        else if (upper) System.out.println("Upper Triangular Matrix");
        else if (lower) System.out.println("Lower Triangular Matrix");
        else System.out.println("Neither Upper nor Lower Triangular");
    }

    // Sparse Matrix (zeros > non-zeros) & SP-Equivalent (sum == product)
    static void checkSparseAndSP(int a[][]) {
        int zeros = 0, nonZeros = 0, sum = 0;
        long prod = 1;
        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < a[i].length; j++) {
                if (a[i][j] == 0) zeros++;
                else nonZeros++;
                sum += a[i][j];
                prod *= a[i][j];
            }
        }
        System.out.println(zeros > nonZeros ? "Sparse Matrix" : "Not a Sparse Matrix");
        System.out.println(sum == prod ? "SP-Equivalent Matrix" : "Not SP-Equivalent");
    }

    // Magic Square Check (Q18)
    static boolean isMagicSquare(int a[][]) {
        int n = a.length;
        if (n != a[0].length) return false;

        int target = 0, sld = 0, srd = 0;
        for (int j = 0; j < n; j++) target += a[0][j]; // Reference sum from Row 0

        for (int i = 0; i < n; i++) {
            int rowSum = 0, colSum = 0;
            for (int j = 0; j < n; j++) {
                rowSum += a[i][j];
                colSum += a[j][i];
            }
            if (rowSum != target || colSum != target) return false;
            sld += a[i][i];
            srd += a[i][n - 1 - i];
        }
        return (sld == target && srd == target);
    }

    public static void main(String[] args) {
        int magic[][] = { {2, 7, 6}, {9, 5, 1}, {4, 3, 8} };
        System.out.println("Magic Square? " + isMagicSquare(magic)); // true (all sums = 15)
        checkTriangular(new int[][]{{1, 2, 3}, {0, 4, 5}, {0, 0, 6}});
        checkSparseAndSP(new int[][]{{0, 0, 3}, {0, 5, 0}});
    }
}`,
          output: `Magic Square? true
Upper Triangular Matrix
Sparse Matrix
Not SP-Equivalent`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: MATRIX TRANSFORMATIONS, SORTING & MULTIPLICATION
    // =========================================================================
    {
      id: 'c10-arrays2d-transformations',
      title: '5. Transformations: Mirror, Row/Diagonal Swap, Sorting, 90° Rotate & Multiplication',
      readTime: '14 min read',
      blocks: [
        {
          heading: '1. Mirror Matrix, Swap First & Last Rows, Swap Diagonals & Even/Odd Mask',
          paragraphs: [
            'Mirror Matrix reverses every row from left to right: m[i][j] = a[i][C - 1 - j]. Swapping the first and last rows swaps a[0][j] with a[R - 1][j] for every column j. Swapping the left and right diagonals swaps a[i][i] with a[i][n - 1 - i] for every row i.',
          ],
          codeTitle: 'MatrixTransformations.java (Q13, Q19, Revision Q12 & SwapDiag)',
          code: `class MatrixTransformations {
    static void printMatrix(int a[][]) {
        for (int i = 0; i < a.length; i++) {
            for (int j = 0; j < a[i].length; j++) System.out.print(a[i][j] + "\\t");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        // 1. Mirror Matrix (Q13)
        int a[][] = {
            { 5, 10, 15 },
            { 20, 25, 30 },
            { 35, 40, 45 }
        };
        int R = a.length, C = a[0].length;
        int mirror[][] = new int[R][C];
        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                mirror[i][j] = a[i][C - 1 - j];
            }
        }
        System.out.println("Mirror Matrix:");
        printMatrix(mirror);

        // 2. Swap First and Last Rows (Q19)
        for (int j = 0; j < C; j++) {
            int temp = a[0][j];
            a[0][j] = a[R - 1][j];
            a[R - 1][j] = temp;
        }

        // 3. Swap Left & Right Diagonals (Square matrix)
        for (int i = 0; i < R; i++) {
            int temp = a[i][i];
            a[i][i] = a[i][R - 1 - i];
            a[i][R - 1 - i] = temp;
        }

        // 4. Replace Even with 0 and Odd with 1 (Revision Q12)
        int mod[][] = { {4, 7, 2}, {9, 6, 1} };
        for (int i = 0; i < mod.length; i++) {
            for (int j = 0; j < mod[i].length; j++) {
                mod[i][j] = (mod[i][j] % 2 == 0) ? 0 : 1;
            }
        }
        System.out.println("Even->0 / Odd->1 Matrix:");
        printMatrix(mod);
    }
}`,
          output: `Mirror Matrix:
15	10	5	
30	25	20	
45	40	35	
Even->0 / Odd->1 Matrix:
0	1	0	
1	0	1	`,
        },
        {
          heading: '2. Sorting All Matrix Elements (Q11) & Sorting Each Row Individually',
          paragraphs: [
            'To sort ALL elements of an R × C matrix in ascending order: (1) Flatten all R × C elements into a 1D array temp[], (2) Sort temp[] using Selection or Bubble Sort, and (3) Copy temp[] back row-by-row into the 2D array.',
          ],
          codeTitle: 'MatrixSorting.java (Full Matrix Sort & Row-Wise Sort)',
          code: `class MatrixSorting {
    // Q11: Sort ALL elements of an R x C matrix in ascending order
    static void sortFullMatrix(int a[][]) {
        int R = a.length, C = a[0].length;
        int temp[] = new int[R * C];
        int k = 0;

        // Step 1: Flatten 2D -> 1D
        for (int i = 0; i < R; i++)
            for (int j = 0; j < C; j++)
                temp[k++] = a[i][j];

        // Step 2: Sort 1D array (Selection Sort)
        for (int i = 0; i < temp.length - 1; i++) {
            int m = i;
            for (int j = i + 1; j < temp.length; j++)
                if (temp[j] < temp[m]) m = j;
            int t = temp[i]; temp[i] = temp[m]; temp[m] = t;
        }

        // Step 3: Refill 1D -> 2D
        k = 0;
        for (int i = 0; i < R; i++)
            for (int j = 0; j < C; j++)
                a[i][j] = temp[k++];
    }

    // Bonus: Sort EACH individual row in ascending order (in-place)
    static void sortEachRow(int grid[][]) {
        for (int i = 0; i < grid.length; i++) {
            int cols = grid[i].length;
            for (int p = 0; p < cols - 1; p++) {
                for (int q = 0; q < cols - 1 - p; q++) {
                    if (grid[i][q] > grid[i][q + 1]) {
                        int t = grid[i][q];
                        grid[i][q] = grid[i][q + 1];
                        grid[i][q + 1] = t;
                    }
                }
            }
        }
    }

    public static void main(String[] args) {
        int m[][] = { {9, 3, 5}, {2, 8, 1}, {7, 4, 6} };
        sortFullMatrix(m);
        for (int i = 0; i < m.length; i++) {
            for (int j = 0; j < m[i].length; j++) System.out.print(m[i][j] + " ");
            System.out.println();
        }
    }
}`,
          output: `1 2 3 
4 5 6 
7 8 9 `,
        },
        {
          heading: '3. Bonus Challenges: 90° Clockwise Rotation, Inner-Zero Boundary & Matrix Multiplication',
          qa: [
            {
              question: 'Show Solution: Rotate a Square Matrix 90° Clockwise + Replace Inner Elements with 0',
              answer: 'Trick for 90° Clockwise Rotation: Step 1 — Take Transpose of the matrix; Step 2 — Reverse every row (Mirror)! Or directly place rot[j][n - 1 - i] = a[i][j].',
              code: `class RotateAndBoundary {
    // 90 degrees clockwise rotation in-place (Transpose + Mirror)
    static void rotate90Clockwise(int a[][]) {
        int n = a.length;
        // Step 1: Transpose in-place (swap only above diagonal: j = i + 1)
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                int t = a[i][j]; a[i][j] = a[j][i]; a[j][i] = t;
            }
        }
        // Step 2: Reverse each row (Mirror)
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n / 2; j++) {
                int t = a[i][j]; a[i][j] = a[i][n - 1 - j]; a[i][n - 1 - j] = t;
            }
        }
    }

    // Replace all non-boundary (inner) elements with 0
    static void zeroInnerElements(int a[][]) {
        int n = a.length;
        for (int i = 1; i < n - 1; i++) {
            for (int j = 1; j < n - 1; j++) {
                a[i][j] = 0;
            }
        }
    }
}`,
            },
            {
              question: 'Show Solution: Matrix Multiplication (m × n multiplied by n × p → m × p)',
              answer: 'Two matrices A (m × n) and B (n × p) can be multiplied only when columns of A == rows of B. Each cell res[i][j] is the dot product of row i of A and column j of B.',
              code: `class MatMult {
    static int[][] multiply(int mat1[][], int mat2[][]) {
        int m = mat1.length;
        int n = mat1[0].length;
        int p = mat2[0].length;
        int res[][] = new int[m][p];

        for (int i = 0; i < m; i++) {
            for (int j = 0; j < p; j++) {
                int sum = 0;
                for (int k = 0; k < n; k++) {
                    sum += mat1[i][k] * mat2[k][j];
                }
                res[i][j] = sum;
            }
        }
        return res;
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE MCQ BANK (ALL DRIVE 2D ARRAY MCQS)
    // =========================================================================
    {
      id: 'c10-arrays2d-mcqs',
      title: '6. Complete MCQ Bank (20 Board-Style Questions)',
      readTime: '12 min read',
      blocks: [
        {
          heading: 'Part A: Test Paper 1 & Board MCQs (Q1 – Q11)',
          qa: [
            {
              question: 'MCQ 1. int a[][] = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} }; int s = a[0][2] + a[2][0]; System.out.println(s);\n(a) 11   (b) 7   (c) 10   (d) 12',
              answer: 'Correct Option: (c) 10. a[0][2] = 3 and a[2][0] = 7 → 3 + 7 = 10.',
            },
            {
              question: 'MCQ 2. int a[][] = { {1, 4, 6, 2}, {3, 1, 5, 3}, {9, 3, 3, 2}, {2, 4, 8, 10} }; Size of this array is:\n(a) 16 bytes   (b) 32 bytes   (c) 64 bytes   (d) 128 bytes',
              answer: 'Correct Option: (c) 64 bytes. Order is 4 × 4 = 16 integers; 16 × 4 bytes = 64 bytes.',
            },
            {
              question: 'MCQ 3. int a[][] = { {1, 4, 3, 0}, {1, 8, 10, 10}, {100, 200, 300, 400} }; Order of this array is:\n(a) 4 × 3   (b) 3 × 4   (c) 3 × 3   (d) 4 × 4',
              answer: 'Correct Option: (b) 3 × 4 (3 rows, 4 columns).',
            },
            {
              question: 'MCQ 4. int a[][] = new int[3][8]; System.out.println(a.length);\n(a) 8   (b) 3   (c) 24   (d) 11',
              answer: 'Correct Option: (b) 3. a.length always gives the number of rows.',
            },
            {
              question: 'MCQ 5. int a[][] = new int[5][7]; System.out.println(a[2].length);\n(a) 5   (b) 35   (c) 12   (d) 7',
              answer: 'Correct Option: (d) 7. a[2].length gives the number of columns in row 2.',
            },
            {
              question: 'MCQ 6. Which type of error is thrown when you try to access an element in a null row of a 2D array?\n(a) Compilation Error   (b) Runtime Error   (c) Logical Error   (d) No Error',
              answer: 'Correct Option: (b) Runtime Error (specifically NullPointerException).',
            },
            {
              question: 'MCQ 7. Which condition must always be true for a square 2D array arr[n][n] to be symmetric?\n(a) arr[i][j] == arr[i][j+1]   (b) arr[i][j] == arr[j][i] for all i, j   (c) arr[i][i] == 0   (d) arr[i][j] == arr[n-i][n-j]',
              answer: 'Correct Option: (b) arr[i][j] == arr[j][i] for all i, j.',
            },
            {
              question: 'MCQ 8. Which of the following must be true for a 2D integer array arr[n][n] to be an identity matrix?\n(a) arr[i][j] == 0 for all i != j and arr[i][i] == 1   (b) arr[i][j] == i * j   (c) arr[i][j] == 1 for all i, j   (d) arr[i][j] == i + j',
              answer: 'Correct Option: (a) arr[i][j] == 0 for all i != j and arr[i][i] == 1.',
            },
            {
              question: 'MCQ 9. Which best describes the memory structure of int[][] arr = new int[n][m]; in Java?\n(a) n*m linear memory spaces   (b) A 1D array of size n*m   (c) An array of n references to arrays of m integers   (d) A static matrix of fixed memory size',
              answer: 'Correct Option: (c) An array of n references to arrays of m integers.',
            },
            {
              question: 'MCQ 10. Size of int a[][] = { {2, 4, 6, 8}, {1, 3, 7, 9} }; is: (Full Syllabus Test)\n(a) 32 bytes   (b) 64 bytes   (c) 16 bytes   (d) 8 bytes',
              answer: 'Correct Option: (a) 32 bytes. 2 rows × 4 columns = 8 ints × 4 bytes = 32 bytes.',
            },
            {
              question: 'MCQ 11. Find the order of int array[][] = { {2}, {4}, {5}, {6} }; (CP2)\n(a) 1 × 4   (b) 4 × 1   (c) 4 × 4   (d) 1 × 1',
              answer: 'Correct Option: (b) 4 × 1 (4 rows, each containing 1 element).',
            },
          ],
        },
        {
          heading: 'Part B: Test Paper 2 & Assertion-Reason MCQs (Q12 – Q20)',
          qa: [
            {
              question: 'MCQ 12. int b[][] = { {5, 6, 7}, {8, 9, 10}, {11, 12, 13} }; int s = b[0][1] + b[2][1]; System.out.println(s);\n(a) 15   (b) 18   (c) 20   (d) 17',
              answer: 'Correct Option: (b) 18. b[0][1] = 6 and b[2][1] = 12 → 6 + 12 = 18.',
            },
            {
              question: 'MCQ 13. int a[][] = { {2, 3}, {5, 6, 7, 8}, {9, 0, 2}, {3} }; What is the size of this jagged array?\n(a) 40 bytes   (b) 20 bytes   (c) 80 bytes   (d) 10 bytes',
              answer: 'Correct Option: (a) 40 bytes. Total elements = 2 + 4 + 3 + 1 = 10 integers; 10 × 4 bytes = 40 bytes.',
            },
            {
              question: 'MCQ 14. int a[][] = { {2, 4, 6, 8}, {1, 3, 5, 7}, {0, 9, 11, 13}, {5, 4, 3, 2} }; Order of this array?\n(a) 3 × 3   (b) 3 × 4   (c) 2 × 6   (d) 4 × 4',
              answer: 'Correct Option: (d) 4 × 4 (4 rows and 4 columns).',
            },
            {
              question: 'MCQ 15. int x[][] = new int[4][6]; System.out.println(x.length);\n(a) 6   (b) 24   (c) 4   (d) 10',
              answer: 'Correct Option: (c) 4.',
            },
            {
              question: 'MCQ 16. int x[][] = new int[6][10]; System.out.println(x[1].length);\n(a) 6   (b) 10   (c) 60   (d) 16',
              answer: 'Correct Option: (b) 10.',
            },
            {
              question: 'MCQ 17. int a[][] = { {2, 3, 4}, {5, 6, 7}, {8, 9, 10} }; int sum = a[1][2] + a[0][0]; System.out.println(sum);\n(a) 5   (b) 10   (c) 11   (d) 9',
              answer: 'Correct Option: (d) 9. a[1][2] = 7 and a[0][0] = 2 → 7 + 2 = 9.',
            },
            {
              question: 'MCQ 18. What type of error is thrown when you access an element outside of a row in a 2D array?\n(a) Compile-Time Error   (b) Runtime Error   (c) No Error   (d) Syntax Error',
              answer: 'Correct Option: (b) Runtime Error (ArrayIndexOutOfBoundsException).',
            },
            {
              question: 'MCQ 19. Assertion (A): Nested loops are used to traverse a 2D matrix.\nReason (R): A matrix has rows and columns.\n(a) Both A and R are true, and R correctly explains A   (b) Both true, R does not explain A   (c) A true, R false   (d) A false, R true',
              answer: 'Correct Option: (a) Both A and R are true, and R is the correct explanation of A (outer loop iterates rows, inner loop iterates columns).',
            },
            {
              question: 'MCQ 20. A 2D array represents data in a:\n(a) Linear form   (b) Tabular (Row × Column) form   (c) Single-variable form   (d) Pointer form',
              answer: 'Correct Option: (b) Tabular (Row × Column) form.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: FIND OUTPUT & FIND ERRORS (ALL 22 SOLVED SNIPPETS)
    // =========================================================================
    {
      id: 'c10-arrays2d-output-errors',
      title: '7. Find Output & Find Errors (All 22 Solved Snippets)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Set A: Test Paper 1 Snippets & SAQs (9 Solved Drills)',
          qa: [
            {
              question: 'T1-Q1. Find output:\nint[][] m = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };\nint sum = 0;\nfor (int i = 0; i < m.length; i++) sum += m[i][i] - m[i][m.length - i - 1];\nSystem.out.println(sum);',
              answer: 'i=0: m[0][0] - m[0][2] = 1 - 3 = -2\ni=1: m[1][1] - m[1][1] = 5 - 5 = 0\ni=2: m[2][2] - m[2][0] = 9 - 7 = 2\nTotal = -2 + 0 + 2 = 0.',
              code: `0`,
            },
            {
              question: 'T1-Q2. Find output (Jagged Array):\nint[][] arr = { {1, 2, 3}, {4, 5}, {6} };\nint x = 0;\nfor (int i = 0; i < arr.length; i++) x += arr[i][0];\nSystem.out.println(x);',
              answer: 'Sums the first element of each row: arr[0][0]=1, arr[1][0]=4, arr[2][0]=6 → 1 + 4 + 6 = 11.',
              code: `11`,
            },
            {
              question: 'T1-Q3. Find output:\nint[][] m = new int[3][3];\nfor (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) m[i][j] = (i + 1) * (j + 1);\nSystem.out.println(m[1][2] + m[2][1]);',
              answer: 'm[1][2] = (1 + 1) * (2 + 1) = 2 * 3 = 6.\nm[2][1] = (2 + 1) * (1 + 1) = 3 * 2 = 6.\nSum = 6 + 6 = 12.',
              code: `12`,
            },
            {
              question: 'T1-Q4. Find output:\nint[][] mat = new int[3][3]; int k = 7;\nfor (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) mat[i][j] = (i + j) % k;\nSystem.out.println(mat[2][2] + mat[0][2]);',
              answer: 'mat[2][2] = (2 + 2) % 7 = 4.\nmat[0][2] = (0 + 2) % 7 = 2.\nSum = 4 + 2 = 6.',
              code: `6`,
            },
            {
              question: 'T1-Q5. Find output:\nint[][] m = { {1, 2, 3}, {6, 5, 4}, {7, 8, 9} };\nint sum = 0;\nfor (int i = 0; i < 3; i++) sum += m[i][i];\nSystem.out.println(sum);',
              answer: 'Primary diagonal sum: m[0][0]=1 + m[1][1]=5 + m[2][2]=9 = 15.',
              code: `15`,
            },
            {
              question: 'T1-Q6. Find Error:\nint[][] mat = { {1, 2, 3}, {4, 5, 6} };\nint sum = 0;\nfor (int i = 0; i < mat[0].length; i++) sum += mat[i][i];',
              answer: 'Runtime Error: ArrayIndexOutOfBoundsException! The matrix mat has 2 rows (indices 0, 1) and 3 columns (mat[0].length == 3). When i reaches 2, mat[2][2] tries to access non-existent row 2. Fix: use i < mat.length (or ensure the matrix is square).',
            },
            {
              question: 'T1-Q8. Does this logic correctly check if a square n × n array is symmetric? Justify.\nboolean symmetric = true;\nfor (int i = 0; i < n; i++) for (int j = 0; j < n; j++) if (arr[i][j] != arr[j][i]) symmetric = false;',
              answer: 'YES — for a square n × n matrix it is logically correct because it verifies arr[i][j] == arr[j][i] for every pair (i, j) and sets symmetric = false if any mismatch occurs.\nOptimization note: Checking only the upper triangle (j = i + 1 to n - 1) and breaking on the first mismatch does half the work. Also, for a rectangular R × C matrix, you must check R == C first.',
            },
            {
              question: 'T1-Q9. Find output (Jagged Array):\nint[][] arr = { {1, 2, 3}, {4, 5}, {6, 7, 8, 9} };\nint sum = 0;\nfor (int i = 0; i < arr.length; i++) sum += arr[i][arr[i].length - 1];\nSystem.out.println(sum);',
              answer: 'Sums the LAST element of each row: arr[0][2]=3, arr[1][1]=5, arr[2][3]=9 → 3 + 5 + 9 = 17.',
              code: `17`,
            },
            {
              question: 'T1-Q10. Find output (Nested Indexing):\nint a[][] = { {1, 2, 3}, {2, 3, 4}, {3, 4, 5}, {4, 5, 6} };\nSystem.out.println( a[a[0][0]][1] + a[a[2][2] - 2][a[3].length - 1] );',
              answer: 'Step 1: a[0][0] = 1 → a[1][1] = 3.\nStep 2: a[2][2] = 5 → 5 - 2 = 3; a[3].length = 3 → 3 - 1 = 2 → a[3][2] = 6.\nStep 3: 3 + 6 = 9.',
              code: `9`,
            },
          ],
        },
        {
          heading: 'Set B: Test Paper 2 Snippets (9 Solved Drills)',
          qa: [
            {
              question: 'T2-Q1. Find output:\nint[][] mat = { {2, 4, 6}, {1, 3, 5}, {0, 2, 4} };\nint sum = 0;\nfor (int i = 0; i < mat.length; i++) sum += mat[i][1];\nSystem.out.println(sum);',
              answer: 'Sums column 1: 4 + 3 + 2 = 9.',
              code: `9`,
            },
            {
              question: 'T2-Q2. Find output:\nint[][] a = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };\nint s = 0;\nfor (int i = 0; i < 3; i++) for (int j = i; j < 3; j++) s += a[i][j];\nSystem.out.println(s);',
              answer: 'Sums upper primary triangle (j starts at i):\ni=0: 1+2+3 = 6\ni=1: 5+6 = 11\ni=2: 9 = 9\nTotal = 6 + 11 + 9 = 26.',
              code: `26`,
            },
            {
              question: 'T2-Q3. Find output:\nint[][] a = { {2, 1, 4}, {3, 2, 5}, {6, 7, 2} };\nint product = 1;\nfor (int i = 0; i < 3; i++) if (a[i][i] % 2 == 0) product *= a[i][i];\nSystem.out.println(product);',
              answer: 'Primary diagonal elements are 2, 2, 2 (all even). Product = 2 × 2 × 2 = 8.',
              code: `8`,
            },
            {
              question: 'T2-Q4. Find output:\nint[][] m = { {3, 3, 3}, {4, 4, 4}, {5, 5, 5} };\nint total = 0;\nfor (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) if (i==0 || j==0 || i==2 || j==2) total += m[i][j];\nSystem.out.println(total);',
              answer: 'Boundary sum (everything except center m[1][1] = 4): Row 0 (9) + Row 1 ends (4+4=8) + Row 2 (15) = 32.',
              code: `32`,
            },
            {
              question: 'T2-Q5. Find output:\nint[][] m = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };\nint sum = 0;\nfor (int j = 0; j < m[2].length; j++) sum += m[2][j];\nSystem.out.println(sum);',
              answer: 'Sums row 2: 7 + 8 + 9 = 24.',
              code: `24`,
            },
            {
              question: 'T2-Q6. Find output:\nint[][] a = { {3, 5, 10}, {4, 2, 9}, {7, 4, 8} };\nfor (int i = 0; i < 3; i++) { for (int j = 0; j <= i; j++) System.out.print(a[i][j] + " "); System.out.println(); }',
              answer: 'Prints the lower primary triangle row by row:',
              code: `3 
4 2 
7 4 8 `,
            },
            {
              question: 'T2-Q8. Find output:\nint[][] a = { {5, 3, 8}, {1, 4, 7}, {2, 9, 6} };\nint sum = 0;\nfor (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) if ((i + j) % 2 == 0) sum += a[i][j];\nSystem.out.println(sum);',
              answer: 'Cells where (i + j) is even: (0,0)=5, (0,2)=8, (1,1)=4, (2,0)=2, (2,2)=6 → 5 + 8 + 4 + 2 + 6 = 25.',
              code: `25`,
            },
            {
              question: 'T2-Q9. Find output (Jagged Array):\nint[][] data = { {10}, {5, 15}, {2, 4, 6}, {1, 3, 5, 7} };\nint total = 0;\nfor (int i = 0; i < data.length; i++) total += data[i][data[i].length - 1];\nSystem.out.println(total);',
              answer: 'Last element of each row: 10 + 15 + 6 + 7 = 38.',
              code: `38`,
            },
            {
              question: 'T2-Q10. Find output (Nested Indexing):\nint[][] a = { {2, 1, 0}, {3, 5, 7}, {1, 4, 6}, {0, 2, 8} };\nSystem.out.println( a[a[1][0]][0] + a[a[2][1] - 2][a[0].length - 1] );',
              answer: 'Step 1: a[1][0] = 3 → a[3][0] = 0.\nStep 2: a[2][1] = 4 → 4 - 2 = 2; a[0].length = 3 → 3 - 1 = 2 → a[2][2] = 6.\nStep 3: 0 + 6 = 6.',
              code: `6`,
            },
          ],
        },
        {
          heading: 'Set C: Revision Snippets & Full Syllabus Test Drills (4 Solved Drills)',
          qa: [
            {
              question: 'Rev 1. Find output:\nint a[][] = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };\nint s = 0;\nfor (int i = 0; i < 3; i++) for (int j = i; j < 3; j++) s += a[i][j];\nSystem.out.println("Sum=" + s);',
              answer: 'Upper primary triangle sum: (1+2+3) + (5+6) + 9 = 26.',
              code: `Sum=26`,
            },
            {
              question: 'Rev 2. Find output:\nint a[][] = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };\nint n = 3, s = 0, s1 = 0;\nfor (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) { if (i==0 || i==n-1 || j==0 || j==n-1) s += a[i][j]; s1 += a[i][j]; }\nSystem.out.println(s1 - s);',
              answer: 's1 (total sum) = 45, s (boundary sum) = 40. s1 - s = 45 - 40 = 5 (the inner non-boundary element a[1][1]).',
              code: `5`,
            },
            {
              question: 'Rev 3. Find output:\nint a[][] = { {1, 2, 3}, {4, 5, 6}, {7, 8, 9} };\nfor (int i = 0; i < 3; i++) for (int j = 0; j < 3; j++) System.out.println(a[j][i]);',
              answer: 'Because indices are swapped as a[j][i], elements print column by column (transpose order), each on a new line: 1, 4, 7, 2, 5, 8, 3, 6, 9.',
            },
            {
              question: 'Full Test Q2(vi). int x[][] = { {1, 2, 4}, {2, 3, 4}, {4, 5, 6}, {5, 6, 7} };\na) What is the order of the array?\nb) What is the value of x[0][2] + x[3][0]?',
              answer: 'a) Order is 4 × 3 (4 rows, 3 columns).\nb) x[0][2] = 4 and x[3][0] = 5 → 4 + 5 = 9.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 8: COMPLETE 33-QUESTION PRACTICE WORKSHEET + REMAINING SOLUTIONS
    // =========================================================================
    {
      id: 'c10-arrays2d-worksheet',
      title: '8. Complete Practice Worksheet (All 20 Core + 13 Revision Questions)',
      readTime: '16 min read',
      blocks: [
        {
          heading: 'Part 1: Two-Dimensional Array 20-Question Core Sheet',
          steps: [
            'Take a matrix of R × C order and find sum of boundary elements.',
            'Take a matrix of M × M size, find sum of both diagonals, and check if they are equal.',
            'Take a matrix of R × C order and print its transpose.',
            'Take a matrix of order M × M and check if it is Symmetric (A == A^T).',
            'Take a matrix of order M × M and check if it is Skew-Symmetric (A^T == −A).',
            'Take a matrix of order R × C and print sum of each row and each column.',
            'Take a matrix of order R × C and find the largest and smallest element (with positions).',
            'Take a square matrix of size N × N and check if sum of upper primary diagonal elements equals sum of lower primary diagonal elements.',
            'Take a square matrix of size N × N and check if sum of upper secondary diagonal elements equals sum of lower secondary diagonal elements.',
            'Take a matrix of order R × C and find sum of all corner elements.',
            'Take a matrix of order R × C and sort all its elements in ascending order.',
            'Take two matrices of order R × C and find their addition and subtraction.',
            'Initialize {{5, 10, 15}, {20, 25, 30}, {35, 40, 45}} and find its mirror matrix.',
            'Take a square matrix of order M × M and check if it is an Identity matrix.',
            'Take a matrix of order R × C and check if it is a Sparse matrix (zeros > non-zeros).',
            'Take a matrix of order R × C, print all prime numbers present, and display their count.',
            'Take a matrix of order R × C and display the row number with the maximum sum.',
            'Take a square matrix of order M × M and check if it is a Magic Square.',
            'Take a matrix of order R × C and swap the first and last rows.',
            'Take a square matrix of order M × M and check if it is a Diagonal matrix.',
          ],
        },
        {
          heading: 'Part 2: Revision Worksheet (13 Additional Questions)',
          steps: [
            'Take a matrix of order N × N and compute s = (sum of boundary elements) + (sum of primary diagonal) − (sum of secondary diagonal).',
            'Find the transpose of the given matrix: {{5, 10, 15}, {20, 30, 40}, {1, 2, 3}}.',
            'Take a matrix of order R × C from the user and check if it is Symmetric (verify R == C first!).',
            'Take a matrix and check if ALL elements in the matrix are prime.',
            'Take a matrix and check if the sum of squares of all elements is even or odd.',
            'Take a matrix from the user and find sum of all elements, sum of each row, and sum of each column.',
            'Take two matrices of the same order and find their addition and subtraction.',
            'Take a matrix from the user and print the sum of ONLY prime numbers.',
            'Take a matrix and check if it is a Sparse matrix.',
            'Take a matrix and find its smallest, largest, and second largest element along with their coordinates.',
            'Take a square matrix and check if it is Upper Triangular, Lower Triangular, or neither.',
            'Take a matrix of order R × C, replace every even element by 0 and odd element by 1, and print the modified matrix.',
            'Take a matrix and find the sum of corner elements + middle element (if a middle element exists).',
          ],
        },
        {
          heading: 'Solved Solutions for Remaining Worksheet Problems (Primes, Triangles & Squares)',
          qa: [
            {
              question: 'Show Solution: Matrix Primes — Print, Count, Sum & Check if ALL Are Prime (Q16, Rev Q4 & Q8)',
              answer: 'Uses one clean boolean isPrime(int n) helper method for all four prime checks in a single traversal.',
              code: `import java.util.Scanner;

class MatrixPrimes {
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter R and C: ");
        int R = sc.nextInt(), C = sc.nextInt();
        int a[][] = new int[R][C];
        for (int i = 0; i < R; i++)
            for (int j = 0; j < C; j++)
                a[i][j] = sc.nextInt();

        int primeCount = 0, primeSum = 0;
        boolean allPrime = true;

        System.out.print("Prime numbers in matrix: ");
        for (int i = 0; i < R; i++) {
            for (int j = 0; j < C; j++) {
                if (isPrime(a[i][j])) {
                    System.out.print(a[i][j] + " ");
                    primeCount++;
                    primeSum += a[i][j];
                } else {
                    allPrime = false;
                }
            }
        }
        System.out.println();
        System.out.println("Prime Count = " + primeCount);
        System.out.println("Sum of Primes = " + primeSum);
        System.out.println(allPrime ? "ALL elements are prime" : "Not all elements are prime");
    }
}`,
            },
            {
              question: 'Show Solution: Upper vs Lower Primary & Secondary Diagonal Sums + Sum of Squares (Q8, Q9, Rev Q5)',
              answer: 'Remember: excluding the diagonal uses strict < and > (i < j vs i > j, and i + j < n - 1 vs i + j > n - 1). Including the diagonal gives the exact same comparison result since the diagonal adds equally to both sides.',
              code: `class TriangleSumsAndSquares {
    public static void main(String[] args) {
        int a[][] = {
            { 1, 2, 3 },
            { 4, 5, 6 },
            { 7, 8, 9 }
        };
        int n = a.length;

        int upPrim = 0, lowPrim = 0, upSec = 0, lowSec = 0;
        long sumSq = 0;

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n; j++) {
                if (i < j) upPrim += a[i][j];
                if (i > j) lowPrim += a[i][j];
                if (i + j < n - 1) upSec += a[i][j];
                if (i + j > n - 1) lowSec += a[i][j];
                sumSq += (long) a[i][j] * a[i][j];
            }
        }

        System.out.println("Upper Primary = " + upPrim + ", Lower Primary = " + lowPrim
            + " -> " + (upPrim == lowPrim ? "Equal" : "Not Equal"));
        System.out.println("Upper Secondary = " + upSec + ", Lower Secondary = " + lowSec
            + " -> " + (upSec == lowSec ? "Equal" : "Not Equal"));
        System.out.println("Sum of Squares = " + sumSq + " (" + (sumSq % 2 == 0 ? "Even" : "Odd") + ")");
    }
}`,
            },
          ],
        },
      ],
    },
  ],
};