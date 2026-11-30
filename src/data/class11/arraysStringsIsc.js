export const arraysStringsIscTopic = {
  id: 'c11-arrays-strings-isc',
  title: 'Arrays (1D & 2D), Insertion Sort & Strings (StringTokenizer)',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: INSERTION SORT & MASTER SORTING COMPARISON
    // =========================================================================
    {
      id: 'c11-insertion-sort',
      title: '1. Insertion Sort (Algorithm, Dry Run, Code & Sorting Comparison)',
      readTime: '11 min read',
      blocks: [
        {
          heading: 'How Insertion Sort Works (New in ISC Class 11)',
          paragraphs: [
            'Insertion Sort works the exact same way you sort a hand of playing cards. It divides the array into two conceptual regions: a sorted left portion (initially just index 0) and an unsorted right portion (indices 1 to n − 1).',
            'In each pass i, it picks the next unsorted element key = a[i], shifts all elements in the sorted left region that are greater than key one position to the right, and inserts key into the exact empty slot left behind.',
          ],
          codeTitle: 'Step-by-Step Dry Run on a[] = {12, 11, 13, 5, 6} (Ascending)',
          code: `Initial Array : [ 12 | 11, 13, 5, 6 ]     (Sorted | Unsorted)

Pass 1 (i = 1, key = 11):
  Compare 12 > 11 -> shift 12 right; insert 11 at index 0
  Result: [ 11, 12 | 13, 5, 6 ]

Pass 2 (i = 2, key = 13):
  Compare 12 > 13 is FALSE -> no shifts needed; 13 stays at index 2
  Result: [ 11, 12, 13 | 5, 6 ]

Pass 3 (i = 3, key = 5):
  Shift 13, 12, 11 right -> insert 5 at index 0
  Result: [ 5, 11, 12, 13 | 6 ]

Pass 4 (i = 4, key = 6):
  Shift 13, 12, 11 right -> stop at 5 (5 > 6 is FALSE) -> insert 6 at index 1
  Final Sorted Array: [ 5, 6, 11, 12, 13 ]`,
        },
        {
          heading: 'Java Implementation: Insertion Sort (Ascending, Descending & Strings)',
          codeTitle: 'InsertionSortDemo.java',
          code: `class InsertionSortDemo {
    // 1. Ascending Insertion Sort on int[]
    static void insertionSortAsc(int a[]) {
        for (int i = 1; i < a.length; i++) {
            int key = a[i];
            int j = i - 1;
            // Shift elements greater than key one position to the right
            while (j >= 0 && a[j] > key) { // Change '>' to '<' for Descending!
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = key; // Insert key at its rightful sorted position
        }
    }

    // 2. Alphabetical Insertion Sort on String[]
    static void insertionSortString(String a[]) {
        for (int i = 1; i < a.length; i++) {
            String key = a[i];
            int j = i - 1;
            while (j >= 0 && a[j].compareToIgnoreCase(key) > 0) {
                a[j + 1] = a[j];
                j--;
            }
            a[j + 1] = key;
        }
    }

    public static void main(String[] args) {
        int nums[] = {12, 11, 13, 5, 6};
        insertionSortAsc(nums);
        for (int x : nums) System.out.print(x + " ");
        System.out.println();

        String names[] = {"Zoya", "Aarav", "Meera", "Kabir"};
        insertionSortString(names);
        for (String s : names) System.out.print(s + " ");
    }
}`,
          output: `5 6 11 12 13 
Aarav Kabir Meera Zoya `,
          callout: {
            type: 'warning',
            title: 'Short-Circuit Condition Order in while (j >= 0 && a[j] > key)',
            text: 'ALWAYS write "j >= 0" BEFORE "a[j] > key"! Because && short-circuits left-to-right, writing "a[j] > key && j >= 0" evaluates a[-1] when j becomes -1 and crashes with ArrayIndexOutOfBoundsException!',
          },
        },
        {
          heading: 'Master Comparison: Bubble Sort vs Selection Sort vs Insertion Sort (ISC Theory)',
          table: {
            headers: ['Property', 'Bubble Sort', 'Selection Sort', 'Insertion Sort'],
            rows: [
              ['Core Technique', 'Adjacent comparisons & swaps; largest bubbles to end each pass.', 'Selects minimum from unsorted part; swaps into front of unsorted part.', 'Inserts each unsorted element into its sorted left partition by shifting.'],
              ['Best Case Time', 'O(N²) standard / O(N) with swapped flag', 'O(N²) always', 'O(N) — already sorted array performs 0 shifts!'],
              ['Average & Worst Time', 'O(N²)', 'O(N²)', 'O(N²) (worst case: reverse-sorted array)'],
              ['Auxiliary Space', 'O(1) (In-place)', 'O(1) (In-place)', 'O(1) (In-place)'],
              ['Stable Sort?', 'Yes (equal items keep relative order)', 'No (long-distance swaps can reorder equal items)', 'Yes (shifts only when strictly > key)'],
              ['Best Use Case', 'Teaching / tiny arrays', 'When write/swap cost is expensive (at most N − 1 swaps)', 'Small arrays OR nearly sorted data (online sorting)'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: ISC 1D ARRAY CLASS-DESIGN PROGRAMS (ALL 5 DRIVE QUESTIONS)
    // =========================================================================
    {
      id: 'c11-1d-array-isc-programs',
      title: '2. ISC 1D Array Class-Design Programs (MergeArray, BinArray, PalinList, Intersect, Rearrange)',
      readTime: '20 min read',
      blocks: [
        {
          heading: 'Question 1: MergeArray (Merge Two Sorted Arrays in O(n) Time)',
          paragraphs: [
            'Design class MergeArray with int arr1[], arr2[], arr3[], int size; constructor MergeArray(int s) allocating arr1 and arr2 of size s and arr3 of size 2*s; void readArrays(); void merge(); void display(); and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for MergeArray (Standard Practice Q1)',
              answer: 'Uses the linear two-pointer merge algorithm: compares arr1[i] and arr2[j], copies the smaller into arr3[k++], then flushes whichever input array has remaining elements.',
              code: `import java.util.Scanner;

class MergeArray {
    int arr1[], arr2[], arr3[];
    int size;

    MergeArray(int s) {
        size = s;
        arr1 = new int[size];
        arr2 = new int[size];
        arr3 = new int[2 * size];
    }

    void readArrays() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + size + " ascending integers for arr1:");
        for (int i = 0; i < size; i++) arr1[i] = sc.nextInt();
        System.out.println("Enter " + size + " ascending integers for arr2:");
        for (int i = 0; i < size; i++) arr2[i] = sc.nextInt();
    }

    void merge() {
        int i = 0, j = 0, k = 0;
        while (i < size && j < size) {
            if (arr1[i] <= arr2[j]) arr3[k++] = arr1[i++];
            else arr3[k++] = arr2[j++];
        }
        while (i < size) arr3[k++] = arr1[i++];
        while (j < size) arr3[k++] = arr2[j++];
    }

    void display() {
        System.out.print("Merged Sorted Array: ");
        for (int i = 0; i < arr3.length; i++) System.out.print(arr3[i] + " ");
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter size of each array: ");
        MergeArray ob = new MergeArray(sc.nextInt());
        ob.readArrays();
        ob.merge();
        ob.display();
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 2: BinArray (Decimal Array → Binary Array Using Recursion)',
          paragraphs: [
            'Design class BinArray with int decArr[], binArr[], int size; constructor BinArray(int s); void fillArray(); recursive int decToBin(int n); void convert(); void show(); and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for BinArray (Standard Practice Q2)',
              answer: 'Recursive relation: decToBin(n) = (n % 2) + 10 * decToBin(n / 2), with base case n == 0 returning 0.',
              code: `import java.util.Scanner;

class BinArray {
    int decArr[], binArr[];
    int size;

    BinArray(int s) {
        size = s;
        decArr = new int[size];
        binArr = new int[size];
    }

    void fillArray() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + size + " non-negative decimal integers:");
        for (int i = 0; i < size; i++) decArr[i] = sc.nextInt();
    }

    int decToBin(int n) {
        if (n == 0) return 0;
        return (n % 2) + 10 * decToBin(n / 2);
    }

    void convert() {
        for (int i = 0; i < size; i++) {
            binArr[i] = decToBin(decArr[i]);
        }
    }

    void show() {
        System.out.println("Decimal\\tBinary");
        for (int i = 0; i < size; i++) {
            System.out.println(decArr[i] + "\\t" + binArr[i]);
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter array size: ");
        BinArray ob = new BinArray(sc.nextInt());
        ob.fillArray();
        ob.convert();
        ob.show();
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 3: PalinList (Extract Palindrome Words Recursively)',
          paragraphs: [
            'Design class PalinList with String words[], palinWords[], int size, count; PalinList(int s); void readWords(); recursive boolean isPalin(String s, int left, int right); void extractPalindromes(); void printList(); and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for PalinList (Standard Practice Q3)',
              answer: 'Base case: left >= right returns true; mismatch returns false; otherwise recurses inward with (left + 1, right - 1).',
              code: `import java.util.Scanner;

class PalinList {
    String words[], palinWords[];
    int size, count;

    PalinList(int s) {
        size = s;
        count = 0;
        words = new String[size];
        palinWords = new String[size];
    }

    void readWords() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + size + " words:");
        for (int i = 0; i < size; i++) words[i] = sc.next();
    }

    boolean isPalin(String s, int left, int right) {
        if (left >= right) return true;
        if (Character.toLowerCase(s.charAt(left)) != Character.toLowerCase(s.charAt(right))) {
            return false;
        }
        return isPalin(s, left + 1, right - 1);
    }

    void extractPalindromes() {
        for (int i = 0; i < size; i++) {
            if (isPalin(words[i], 0, words[i].length() - 1)) {
                palinWords[count++] = words[i];
            }
        }
    }

    void printList() {
        System.out.println("Palindrome Words (" + count + " found):");
        for (int i = 0; i < count; i++) System.out.println(palinWords[i]);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of words: ");
        PalinList ob = new PalinList(sc.nextInt());
        ob.readWords();
        ob.extractPalindromes();
        ob.printList();
    }
}`,
            },
          ],
        },
        {
          heading: 'Questions 4 & 5: IntersectArray (Set Intersection) & Rearrange (Evens Before Odds)',
          qa: [
            {
              question: 'Show Complete Java Solution for IntersectArray (Standard Practice Q4)',
              answer: 'Compares each element of arr1 against arr2; when matched, stores in common[count++] and breaks out of the inner loop.',
              code: `import java.util.Scanner;

class IntersectArray {
    int arr1[], arr2[], common[];
    int size, count;

    IntersectArray(int s) {
        size = s;
        count = 0;
        arr1 = new int[size];
        arr2 = new int[size];
        common = new int[size];
    }

    void inputArrays() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + size + " unique elements for Set 1:");
        for (int i = 0; i < size; i++) arr1[i] = sc.nextInt();
        System.out.println("Enter " + size + " unique elements for Set 2:");
        for (int i = 0; i < size; i++) arr2[i] = sc.nextInt();
    }

    void findCommon() {
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) {
                if (arr1[i] == arr2[j]) {
                    common[count++] = arr1[i];
                    break;
                }
            }
        }
    }

    void display() {
        if (count == 0) {
            System.out.println("No common elements found.");
        } else {
            System.out.print("Common Elements: ");
            for (int i = 0; i < count; i++) System.out.print(common[i] + " ");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter size of each set: ");
        IntersectArray ob = new IntersectArray(sc.nextInt());
        ob.inputArrays();
        ob.findCommon();
        ob.display();
    }
}`,
            },
            {
              question: 'Show Complete Java Solution for Rearrange (Standard Practice Q5)',
              answer: 'Copies all even elements first, then all odd elements into a temporary array, and writes back into arr[] — preserving original relative order!',
              code: `import java.util.Scanner;

class Rearrange {
    int arr[];
    int size;

    Rearrange(int s) {
        size = s;
        arr = new int[size];
    }

    void readArray() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + size + " integers:");
        for (int i = 0; i < size; i++) arr[i] = sc.nextInt();
    }

    void arrangeEvensOdds() {
        int temp[] = new int[size];
        int k = 0;
        for (int i = 0; i < size; i++) if (arr[i] % 2 == 0) temp[k++] = arr[i];
        for (int i = 0; i < size; i++) if (arr[i] % 2 != 0) temp[k++] = arr[i];
        for (int i = 0; i < size; i++) arr[i] = temp[i];
    }

    void show() {
        System.out.print("Rearranged Array (Evens then Odds): ");
        for (int i = 0; i < size; i++) System.out.print(arr[i] + " ");
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter size: ");
        Rearrange ob = new Rearrange(sc.nextInt());
        ob.readArray();
        ob.arrangeEvensOdds();
        ob.show();
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: ISC 2D ARRAY CLASS-DESIGN PROGRAMS (ALL 6 STANDARD MATRIX Qs)
    // =========================================================================
    {
      id: 'c11-2d-array-isc-programs',
      title: '3. ISC 2D Matrix Class-Design Programs (MatMult, Boundary, 90° Rotate, SwapDiag, SortRow, ArrayMax)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Question 6: MatMult (Matrix Multiplication: m × n by n × p → m × p)',
          paragraphs: [
            'Two matrices mat1 (order m × n) and mat2 (order n × p) can be multiplied ONLY when the number of columns of mat1 equals the number of rows of mat2 (n == n). The resulting matrix res has order m × p, where each cell res[i][j] = Σ (k = 0 to n − 1) mat1[i][k] × mat2[k][j].',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for MatMult (Standard Practice Q6)',
              answer: 'Uses three nested loops: i (0..m-1), j (0..p-1), and dot-product index k (0..n-1).',
              code: `import java.util.Scanner;

class MatMult {
    int mat1[][], mat2[][], res[][];
    int m, n, p;

    MatMult(int r1, int c1, int c2) {
        m = r1; n = c1; p = c2;
        mat1 = new int[m][n];
        mat2 = new int[n][p];
        res = new int[m][p];
    }

    void inputMatrices() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter elements of Matrix 1 (" + m + "x" + n + "):");
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++) mat1[i][j] = sc.nextInt();

        System.out.println("Enter elements of Matrix 2 (" + n + "x" + p + "):");
        for (int i = 0; i < n; i++)
            for (int j = 0; j < p; j++) mat2[i][j] = sc.nextInt();
    }

    void multiply() {
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < p; j++) {
                int sum = 0;
                for (int k = 0; k < n; k++) {
                    sum += mat1[i][k] * mat2[k][j];
                }
                res[i][j] = sum;
            }
        }
    }

    void display() {
        System.out.println("Product Matrix (" + m + "x" + p + "):");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < p; j++) System.out.print(res[i][j] + "\\t");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter m, n, p: ");
        MatMult ob = new MatMult(sc.nextInt(), sc.nextInt(), sc.nextInt());
        ob.inputMatrices();
        ob.multiply();
        ob.display();
    }
}`,
            },
          ],
        },
        {
          heading: 'Questions 7 & 8: BoundaryElements (Zero Inner Elements) & Rotate (90° Clockwise)',
          qa: [
            {
              question: 'Show Complete Java Solution for BoundaryElements & Rotate (Standard Practice Q7 & Q8)',
              answer: 'In Rotate, rotating 90° clockwise in-place takes two crisp steps: (1) Transpose across the main diagonal, then (2) Reverse every row (mirror)! (For 90° anti-clockwise, reverse each row first, then transpose.)',
              code: `import java.util.Scanner;

// Q7: BoundaryElements (set all inner elements to 0)
class BoundaryElements {
    int arr[][];
    int size;

    BoundaryElements(int s) {
        size = s;
        arr = new int[size][size];
    }

    void fillArray() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + (size * size) + " elements:");
        for (int i = 0; i < size; i++)
            for (int j = 0; j < size; j++) arr[i][j] = sc.nextInt();
    }

    void formBoundary() {
        for (int i = 1; i < size - 1; i++) {
            for (int j = 1; j < size - 1; j++) {
                arr[i][j] = 0;
            }
        }
    }

    void show() {
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) System.out.print(arr[i][j] + "\\t");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter order of square matrix: ");
        BoundaryElements ob = new BoundaryElements(sc.nextInt());
        ob.fillArray();
        ob.formBoundary();
        ob.show();
    }
}

// Q8: Rotate (90 degrees clockwise in-place: Transpose + Mirror)
class Rotate {
    int arr[][];
    int size;

    Rotate(int s) {
        size = s;
        arr = new int[size][size];
    }

    void readMat() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + (size * size) + " elements:");
        for (int i = 0; i < size; i++)
            for (int j = 0; j < size; j++) arr[i][j] = sc.nextInt();
    }

    void rotateMatrix() {
        // Step 1: In-place Transpose (swap only upper triangle j > i)
        for (int i = 0; i < size; i++) {
            for (int j = i + 1; j < size; j++) {
                int t = arr[i][j]; arr[i][j] = arr[j][i]; arr[j][i] = t;
            }
        }
        // Step 2: Mirror each row left-to-right
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size / 2; j++) {
                int t = arr[i][j];
                arr[i][j] = arr[i][size - 1 - j];
                arr[i][size - 1 - j] = t;
            }
        }
    }

    void printMat() {
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) System.out.print(arr[i][j] + "\\t");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter size of square matrix: ");
        Rotate ob = new Rotate(sc.nextInt());
        ob.readMat();
        ob.rotateMatrix();
        System.out.println("Matrix Rotated 90° Clockwise:");
        ob.printMat();
    }
}`,
            },
          ],
        },
        {
          heading: 'Questions 9, 10 & 11: SwapDiag, SortRowMat & ArrayMax (Specimen Q9)',
          qa: [
            {
              question: 'Show Complete Java Solutions for SwapDiag, SortRowMat & ArrayMax',
              answer: 'SortRowMat demonstrates applying Insertion Sort independently on each row grid[i] in-place!',
              code: `import java.util.Scanner;

// Q9: SwapDiag (Swap Primary & Secondary Diagonals)
class SwapDiag {
    int mat[][];
    int size;

    SwapDiag(int s) { size = s; mat = new int[size][size]; }

    void fill() {
        Scanner sc = new Scanner(System.in);
        for (int i = 0; i < size; i++)
            for (int j = 0; j < size; j++) mat[i][j] = sc.nextInt();
    }

    void exchange() {
        for (int i = 0; i < size; i++) {
            int temp = mat[i][i];
            mat[i][i] = mat[i][size - 1 - i];
            mat[i][size - 1 - i] = temp;
        }
    }

    void display() {
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) System.out.print(mat[i][j] + "\\t");
            System.out.println();
        }
    }
}

// Q10: SortRowMat (Sort each individual row using Insertion Sort)
class SortRowMat {
    int grid[][];
    int m, n;

    SortRowMat(int r, int c) { m = r; n = c; grid = new int[m][n]; }

    void inputGrid() {
        Scanner sc = new Scanner(System.in);
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++) grid[i][j] = sc.nextInt();
    }

    void sort() {
        for (int i = 0; i < m; i++) {
            // Insertion Sort on row i
            for (int k = 1; k < n; k++) {
                int key = grid[i][k];
                int j = k - 1;
                while (j >= 0 && grid[i][j] > key) {
                    grid[i][j + 1] = grid[i][j];
                    j--;
                }
                grid[i][j + 1] = key;
            }
        }
    }

    void show() {
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) System.out.print(grid[i][j] + "\\t");
            System.out.println();
        }
    }
}

// Q11 (ISC Specimen Paper Q9): ArrayMax — Largest element in each row
class ArrayMax {
    int arr[][];
    int m;

    ArrayMax(int mm) { m = mm; arr = new int[m][m]; }

    void readarray() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + (m * m) + " integers:");
        for (int i = 0; i < m; i++)
            for (int j = 0; j < m; j++) arr[i][j] = sc.nextInt();
    }

    void large() {
        for (int i = 0; i < m; i++) {
            int max = arr[i][0];
            for (int j = 1; j < m; j++) {
                if (arr[i][j] > max) max = arr[i][j];
            }
            System.out.println("Largest element in Row " + i + " = " + max);
        }
    }

    void display() {
        System.out.println("Matrix:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < m; j++) System.out.print(arr[i][j] + "\\t");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter order m: ");
        ArrayMax ob = new ArrayMax(sc.nextInt());
        ob.readarray();
        ob.display();
        ob.large();
    }
}`,
            },
          ],
        },
        {
          heading: 'Preview: 2D Array Memory Address Formulas (Row-Major & Column-Major)',
          paragraphs: [
            'For a 2D array A[Lr..Ur][Lc..Uc] with Base Address B, element size W bytes, total rows R = Ur − Lr + 1, and total columns C = Uc − Lc + 1 (covered in depth in Class 12):',
          ],
          bullets: [
            'Row-Major Order: Address(A[i][j]) = B + W × [ C × (i − Lr) + (j − Lc) ]',
            'Column-Major Order: Address(A[i][j]) = B + W × [ (i − Lr) + R × (j − Lc) ]',
            'Quick Example: For int M[10][10] (0-based, W = 4 bytes, B = 1840) in Row-Major Order, Address(M[4][8]) = 1840 + 4 × (10 × 4 + 8) = 1840 + 192 = 2032.',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: STRINGTOKENIZER, STRINGBUFFER & STRINGBUILDER
    // =========================================================================
    {
      id: 'c11-stringtokenizer-buffer',
      title: '4. StringTokenizer, StringBuffer & StringBuilder (ISC Class 11 Additions)',
      readTime: '11 min read',
      blocks: [
        {
          heading: '1. The java.util.StringTokenizer Class',
          paragraphs: [
            'In Class 10, extracting words from sentences with multiple spaces or punctuation (commas, periods, question marks) required manual character-by-character loops. In ISC Class 11, java.util.StringTokenizer lets you split any String cleanly into tokens using one or more custom delimiter characters!',
            'Because StringTokenizer lives in java.util (NOT java.lang), you MUST write "import java.util.StringTokenizer;" or "import java.util.*;" at the top of your file.',
          ],
          table: {
            headers: ['Constructor / Method', 'Return Type', 'Purpose & Behaviour'],
            rows: [
              ['StringTokenizer(String str)', 'Constructor', 'Splits str using default whitespace delimiters (" \\t\\n\\r\\f").'],
              ['StringTokenizer(String str, String delim)', 'Constructor', 'Splits str using EVERY individual character inside delim as a separator (e.g., " ,.?!").'],
              ['StringTokenizer(String str, String delim, boolean returnDelims)', 'Constructor', 'If returnDelims is true, delimiter characters themselves are also returned as separate tokens.'],
              ['hasMoreTokens()', 'boolean', 'Returns true if at least one more token remains to be extracted.'],
              ['nextToken()', 'String', 'Extracts and returns the next token (throws NoSuchElementException if none left!).'],
              ['nextToken(String delim)', 'String', 'Changes the delimiter set permanently and returns the next token.'],
              ['countTokens()', 'int', 'Returns the number of REMAINING tokens left to read (decreases after each nextToken() call!).'],
            ],
          },
          codeTitle: 'StringTokenizerDemo.java (Default, Multi-Delimiter & returnDelims)',
          code: `import java.util.StringTokenizer;

class StringTokenizerDemo {
    public static void main(String[] args) {
        // 1. Default whitespace delimiters (automatically ignores multiple spaces!)
        String sent = "   Java   is   powerful   ";
        StringTokenizer st1 = new StringTokenizer(sent);
        System.out.println("Word count = " + st1.countTokens()); // 3
        while (st1.hasMoreTokens()) {
            System.out.println(st1.nextToken());
        }

        // 2. Custom multi-character delimiters (space + punctuation)
        String line = "HTML, CSS; Java? Python!";
        StringTokenizer st2 = new StringTokenizer(line, " ,;?!.");
        while (st2.hasMoreTokens()) {
            System.out.print("[" + st2.nextToken() + "] ");
        }
        System.out.println();

        // 3. Returning delimiters as tokens (returnDelims = true)
        StringTokenizer st3 = new StringTokenizer("A+B-C", "+-", true);
        System.out.println("Tokens with delims = " + st3.countTokens()); // 5
        while (st3.hasMoreTokens()) {
            System.out.print(st3.nextToken() + " | ");
        }
    }
}`,
          output: `Word count = 3
Java
is
powerful
[HTML] [CSS] [Java] [Python] 
Tokens with delims = 5
A | + | B | - | C | `,
          callout: {
            type: 'warning',
            title: 'Classic ISC Trap: Never Put st.countTokens() Inside a for-Loop Condition!',
            text: 'Writing "for (int i = 0; i < st.countTokens(); i++) { st.nextToken(); }" SKIPS HALF THE WORDS! Why? Because every call to nextToken() shrinks countTokens() by 1 while i grows by 1! Always store "int n = st.countTokens();" BEFORE the loop, OR simply use "while (st.hasMoreTokens())".',
          },
        },
        {
          heading: '2. String vs StringBuffer vs StringBuilder (Mutable Strings)',
          paragraphs: [
            'Regular java.lang.String objects are immutable — concatenating inside a loop creates a new String object every iteration. Java provides two mutable character-sequence classes in java.lang: StringBuffer and StringBuilder, which modify characters in-place without allocating new objects.',
          ],
          table: {
            headers: ['Feature', 'String', 'StringBuffer', 'StringBuilder'],
            rows: [
              ['Mutability', 'Immutable (cannot be modified in-place)', 'Mutable (in-place modification)', 'Mutable (in-place modification)'],
              ['Thread Safety', 'Thread-safe (immutable)', 'Thread-safe (synchronized methods)', 'NOT thread-safe (unsynchronized)'],
              ['Performance (Heavy Concat)', 'Slowest (creates many temporary objects)', 'Faster than String', 'Fastest (no synchronization overhead)'],
              ['Useful Methods', 'length, charAt, substring, indexOf, replace', 'append, insert, delete, reverse, setCharAt, toString', 'Same API as StringBuffer'],
            ],
          },
          codeTitle: 'StringBuffer Quick Methods Demo',
          code: `StringBuffer sb = new StringBuffer("ISC");
sb.append(" Java");        // "ISC Java"
sb.insert(4, "Class 11 "); // "ISC Class 11 Java"
sb.reverse();              // "avaJ 11 ssalC CSI" (in-place!)
String result = sb.toString();`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: ISC CLASS-DESIGN STRING PROGRAMS (BOARD-STYLE SUITE)
    // =========================================================================
    {
      id: 'c11-string-isc-programs',
      title: '5. ISC Class-Design String Programs (WordWise, Sentence Validation, Sorting & Ciphers)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Program 1: WordWise (ISC Class XI Specimen Paper Q7 — Using StringTokenizer)',
          paragraphs: [
            'Design class WordWise with String str; default constructor WordWise(); void readsent(); int freq_vowel(String w) returning count of vowels in w; void arrange() printing each word on a separate line with its vowel frequency; and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for WordWise (Specimen Paper Q7)',
              answer: 'Tokenizes str cleanly using StringTokenizer(str, " .,?!") so punctuation attached to words is stripped automatically.',
              code: `import java.util.*;

class WordWise {
    String str;

    WordWise() {
        str = "";
    }

    void readsent() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        str = sc.nextLine();
    }

    int freq_vowel(String w) {
        String vowels = "AEIOUaeiou";
        int count = 0;
        for (int i = 0; i < w.length(); i++) {
            if (vowels.indexOf(w.charAt(i)) != -1) count++;
        }
        return count;
    }

    void arrange() {
        StringTokenizer st = new StringTokenizer(str, " .,?!");
        System.out.println("Word\\t\\tVowel Frequency");
        while (st.hasMoreTokens()) {
            String word = st.nextToken();
            System.out.println(word + "\\t\\t" + freq_vowel(word));
        }
    }

    public static void main(String[] args) {
        WordWise ob = new WordWise();
        ob.readsent();
        ob.arrange();
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 2: Sentence Validation (. ? !) + Sort Words by Length & Alphabetically (Classic ISC 10-Marker)',
          paragraphs: [
            'Accept a sentence terminated strictly by \'.\', \'?\', or \'!\' (otherwise display "INVALID INPUT"). Separate words using StringTokenizer, sort them in ascending order of length (and alphabetically when two words have the same length) using Insertion Sort, capitalize the first letter of the reconstructed sentence, and append the original terminating mark.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for SortSentence',
              answer: 'Demonstrates ISC’s signature sentence-termination validation, StringTokenizer extraction, multi-key Insertion Sort, and clean reconstruction.',
              code: `import java.util.*;

class SortSentence {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence terminated by '.', '?' or '!': ");
        String s = sc.nextLine().trim();

        if (s.isEmpty()) {
            System.out.println("INVALID INPUT");
            return;
        }

        char last = s.charAt(s.length() - 1);
        if (last != '.' && last != '?' && last != '!') {
            System.out.println("INVALID INPUT");
            return;
        }

        String body = s.substring(0, s.length() - 1);
        StringTokenizer st = new StringTokenizer(body, " ");
        int n = st.countTokens();
        String words[] = new String[n];
        for (int i = 0; i < n; i++) {
            words[i] = st.nextToken().toLowerCase();
        }

        // Insertion Sort: primary key = length, secondary key = alphabetical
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

        // Reconstruct with capitalized first letter & original terminator
        StringBuffer out = new StringBuffer();
        for (int i = 0; i < n; i++) {
            if (i == 0) {
                out.append(Character.toUpperCase(words[i].charAt(0)))
                   .append(words[i].substring(1));
            } else {
                out.append(" ").append(words[i]);
            }
        }
        out.append(last);

        System.out.println("Sorted Sentence: " + out.toString());
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 3: Vowel-Bounded Word Rearrangement (ISC Board Classic)',
          paragraphs: [
            'Accept an uppercase sentence terminated by \'.\', \'?\', or \'!\'. Count the number of words that BOTH begin AND end with a vowel, and display a new sentence placing all vowel-bounded words first followed by the remaining words in their original order.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for VowelBoundedSentence',
              answer: 'Uses two StringBuffers (vowelWords and otherWords) in a single StringTokenizer pass.',
              code: `import java.util.*;

class VowelBoundedSentence {
    static boolean isVowel(char ch) {
        return "AEIOU".indexOf(ch) != -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an UPPERCASE sentence ending with '.', '?' or '!': ");
        String s = sc.nextLine().trim();

        char end = s.charAt(s.length() - 1);
        if (end != '.' && end != '?' && end != '!') {
            System.out.println("INVALID INPUT");
            return;
        }

        StringTokenizer st = new StringTokenizer(s.substring(0, s.length() - 1), " ");
        StringBuffer vWords = new StringBuffer();
        StringBuffer oWords = new StringBuffer();
        int count = 0;

        while (st.hasMoreTokens()) {
            String w = st.nextToken().toUpperCase();
            if (isVowel(w.charAt(0)) && isVowel(w.charAt(w.length() - 1))) {
                count++;
                vWords.append(w).append(" ");
            } else {
                oWords.append(w).append(" ");
            }
        }

        System.out.println("NUMBER OF WORDS BEGINNING AND ENDING WITH A VOWEL = " + count);
        System.out.println((vWords.toString() + oWords.toString()).trim() + end);
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 4: K-Position Word Circular Shift & Caesar Cipher Decoder (ISC Practical Style)',
          qa: [
            {
              question: 'Show Complete Java Solution for Word Circular Shift by k (StringTokenizer) & Caesar Shift',
              answer: 'Uses StringTokenizer to load words into an array, handles k >= n safely via k = k % n, and prints rotated order cleanly.',
              code: `import java.util.*;

class WordRotateAndCipher {
    static String rotateRight(String sentence, int k) {
        StringTokenizer st = new StringTokenizer(sentence);
        int n = st.countTokens();
        if (n == 0) return "";
        String words[] = new String[n];
        for (int i = 0; i < n; i++) words[i] = st.nextToken();

        k = ((k % n) + n) % n; // Safe even if k > n
        StringBuffer res = new StringBuffer();
        for (int i = n - k; i < n; i++) res.append(words[i]).append(" ");
        for (int i = 0; i < n - k; i++) res.append(words[i]).append(" ");
        return res.toString().trim();
    }

    // Shift every letter by +shift (use 13 for ROT13, or 26 - shift to decode)
    static String caesar(String text, int shift) {
        StringBuffer sb = new StringBuffer();
        for (int i = 0; i < text.length(); i++) {
            char ch = text.charAt(i);
            if (ch >= 'A' && ch <= 'Z') sb.append((char) ((ch - 'A' + shift) % 26 + 'A'));
            else if (ch >= 'a' && ch <= 'z') sb.append((char) ((ch - 'a' + shift) % 26 + 'a'));
            else sb.append(ch);
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        System.out.println(rotateRight("Java is very powerful", 2)); // very powerful Java is
        System.out.println(caesar("Hello, ISC 11!", 13));            // Uryyb, VFP 11!
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: HIGH-ORDER STRING & TOKENIZER OUTPUT SNIPPETS
    // =========================================================================
    {
      id: 'c11-string-traps-snippets',
      title: '6. High-Order String, StringTokenizer & StringBuffer Output Drills (14 Snippets)',
      readTime: '15 min read',
      blocks: [
        {
          heading: 'Set A: All 10 ISC String Trap Snippets (Solved Step-by-Step)',
          qa: [
            {
              question: 'Trap 1:\nString str = " Programming "; // 1 leading & 1 trailing space\nint index = str.indexOf(\'g\');\nSystem.out.println("" + str.trim().charAt(index) + str.length());',
              answer: 'index = 4 on untrimmed str (0:\' \',1:P,2:r,3:o,4:g). On trimmed "Programming", charAt(4) is \'r\'! str.length() = 13. Output:',
              code: `r13`,
            },
            {
              question: 'Trap 2:\nString s1 = "Concept", s2 = " First";\nboolean result = s1.concat(s2).substring(3, 8).equalsIgnoreCase(s1.substring(3).concat(" F"));\nSystem.out.println(result);',
              answer: '"Concept First".substring(3, 8) = "cept " (length 5), whereas "cept".concat(" F") = "cept F" (length 6) → false.',
            },
            {
              question: 'Trap 3:\nString word = "abracadabra";\nint start = word.indexOf(\'a\', 4);\nSystem.out.println(word.substring(start, word.length() - 2).indexOf("cad"));',
              answer: 'start = 5 → word.substring(5, 9) = "adab" → "cad" is absent → -1.',
            },
            {
              question: 'Trap 4:\nString x = "Logic", y = "Logid";\nSystem.out.println(x.compareTo(y) + x.length() * 2);',
              answer: 'x.compareTo(y) = \'c\'(99) - \'d\'(100) = -1; x.length() * 2 = 10 → -1 + 10 = 9.',
            },
            {
              question: 'Trap 5:\nString path = " /user/local/bin ";\nString clean = path.trim();\nboolean check = clean.startsWith("/", clean.indexOf(\'u\')) || path.endsWith("bin");\nSystem.out.println(check);',
              answer: 'clean = "/user/local/bin"; clean.indexOf(\'u\') = 1. At offset 1, clean starts with \'u\', not \'/\' (false). Untrimmed path ends with a space, not "bin" (false) → false.',
            },
            {
              question: 'Trap 6:\nString a = "Code", b = "Logic";\nSystem.out.println(a.concat(b).substring(a.length() - 1, b.length() + 2).charAt(2));',
              answer: '"CodeLogic".substring(3, 7) = "eLog" → charAt(2) = o.',
            },
            {
              question: 'Trap 7:\nString str1 = " Java", str2 = "java ";\nSystem.out.println((str1.trim().length() + str2.length()) == str1.concat(str2).trim().length());',
              answer: 'LHS = 4 + 5 = 9. RHS = " Javajava ".trim().length() = "Javajava".length() = 8 → 9 == 8 → false.',
            },
            {
              question: 'Trap 8:\nString s = "Mississippi";\nint val1 = s.indexOf(\'s\', s.indexOf(\'i\') + 2);\nint val2 = s.substring(val1).compareTo("sippi");\nSystem.out.println(val2);',
              answer: 's.indexOf(\'i\') = 1 → indexOf(\'s\', 3) = 3 → "sissippi".compareTo("sippi") → mismatch at index 2: \'s\'(115) − \'p\'(112) = 3.',
            },
            {
              question: 'Trap 9:\nString text = "ObjectOriented";\nboolean isMatch = text.substring(text.indexOf(\'O\', 1)).endsWith(text.substring(text.length() - 3));\nSystem.out.println(isMatch);',
              answer: 'indexOf(\'O\', 1) = 6 → "Oriented".endsWith("ted") → true.',
            },
            {
              question: 'Trap 10:\nString base = " Substrings ";\nString p1 = base.trim().substring(3, 6);\nString p2 = base.substring(base.indexOf(\'t\')).trim();\nSystem.out.println(p1.concat(p2).equalsIgnoreCase("STRrings") + "-" + base.charAt(p1.length() + p2.length()));',
              answer: 'p1 = "str" (len 3), p2 = "trings" (len 6) → "strtrings".equalsIgnoreCase("STRrings") is false; base.charAt(9) = \'g\' → Output:',
              code: `false-g`,
            },
          ],
        },
        {
          heading: 'Set B: 4 StringTokenizer & StringBuffer Dry-Run Drills',
          qa: [
            {
              question: 'ST-1 (The countTokens() Loop Bug!):\nStringTokenizer st = new StringTokenizer("One Two Three Four");\nfor (int i = 0; i < st.countTokens(); i++) {\n    System.out.print(st.nextToken() + " ");\n}',
              answer: 'i=0: 0 < 4 prints "One" (remaining 3); i=1: 1 < 3 prints "Two" (remaining 2); i=2: 2 < 2 FALSE (loop ends!). Skips "Three" and "Four"! Output:',
              code: `One Two `,
            },
            {
              question: 'ST-2 (Multi-Character Delimiters):\nStringTokenizer st = new StringTokenizer("2026-11-27:ISC", "-:");\nSystem.out.print(st.countTokens() + " -> ");\nwhile (st.hasMoreTokens()) System.out.print(st.nextToken() + "/");',
              answer: 'Splits on BOTH \'-\' and \':\' into 4 tokens:',
              code: `4 -> 2026/11/27/ISC/`,
            },
            {
              question: 'ST-3 (returnDelims = true):\nStringTokenizer st = new StringTokenizer("X*Y", "*", true);\nSystem.out.println(st.countTokens());\nwhile (st.hasMoreTokens()) System.out.print("[" + st.nextToken() + "]");',
              answer: 'Delimiter \'*\' is returned as its own token → 3 tokens total:',
              code: `3
[X][*][Y]`,
            },
            {
              question: 'SB-4 (StringBuffer In-Place Mutation):\nStringBuffer sb = new StringBuffer("CODE");\nsb.append("11").insert(4, "-").delete(0, 2).reverse();\nSystem.out.println(sb);',
              answer: 'Trace: "CODE" → "CODE11" → "CODE-11" → delete(0,2) removes "CO" → "DE-11" → reverse() → "11-ED":',
              code: `11-ED`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: ISC PRACTICE BANK (15 MCQS & DRY-RUN SAQS)
    // =========================================================================
    {
      id: 'c11-arrays-strings-mcqs',
      title: '7. Complete Practice Bank (15 ISC MCQs & Dry-Run SAQs)',
      readTime: '15 min read',
      blocks: [
        {
          heading: 'Part A: 15 ISC Board-Style MCQs',
          qa: [
            {
              question: 'MCQ 1. What is the BEST-CASE time complexity of Insertion Sort (when the array is already sorted)?\n(a) O(1)   (b) O(log N)   (c) O(N)   (d) O(N²)',
              answer: 'Correct Option: (c) O(N) — each element makes just 1 comparison and 0 shifts.',
            },
            {
              question: 'MCQ 2. Which sorting algorithm is NOT stable in its standard array implementation?\n(a) Bubble Sort   (b) Insertion Sort   (c) Selection Sort   (d) All are stable',
              answer: 'Correct Option: (c) Selection Sort.',
            },
            {
              question: 'MCQ 3. In Insertion Sort on {9, 4, 7, 2}, what is the array immediately after Pass 2 (i = 2)?\n(a) {4, 9, 7, 2}   (b) {4, 7, 9, 2}   (c) {2, 4, 7, 9}   (d) {4, 7, 2, 9}',
              answer: 'Correct Option: (b) {4, 7, 9, 2}. Pass 1 sorts {4, 9}; Pass 2 inserts 7 between 4 and 9.',
            },
            {
              question: 'MCQ 4. Which sorting algorithm performs the FEWEST swaps (at most N − 1) in the worst case?\n(a) Bubble Sort   (b) Selection Sort   (c) Insertion Sort   (d) All perform equal swaps',
              answer: 'Correct Option: (b) Selection Sort (at most 1 swap per pass).',
            },
            {
              question: 'MCQ 5. To multiply matrix A (m × n) and matrix B (p × q), which condition MUST hold, and what is the product order?\n(a) m == p; order n × q   (b) n == p; order m × q   (c) m == q; order n × p   (d) n == q; order m × p',
              answer: 'Correct Option: (b) n == p; resulting product order is m × q.',
            },
            {
              question: 'MCQ 6. Which two in-place operations applied in sequence rotate a square matrix 90° CLOCKWISE?\n(a) Mirror rows, then Transpose   (b) Transpose, then Mirror (reverse) each row   (c) Swap diagonals, then Mirror   (d) Sort rows, then Transpose',
              answer: 'Correct Option: (b) Transpose first, then reverse each row left-to-right! (Reversing rows first then transposing rotates 90° anti-clockwise.)',
            },
            {
              question: 'MCQ 7. Which package must be imported to use StringTokenizer?\n(a) java.lang   (b) java.io   (c) java.util   (d) java.text',
              answer: 'Correct Option: (c) java.util.',
            },
            {
              question: 'MCQ 8. What exception is thrown if st.nextToken() is called when st.hasMoreTokens() is false?\n(a) NullPointerException   (b) StringIndexOutOfBoundsException   (c) NoSuchElementException   (d) EOFException',
              answer: 'Correct Option: (c) NoSuchElementException (java.util.NoSuchElementException).',
            },
            {
              question: 'MCQ 9. What does st.countTokens() return?\n(a) Total original words permanently   (b) Number of remaining tokens left to read   (c) Total number of characters   (d) Number of delimiters',
              answer: 'Correct Option: (b) Number of remaining tokens left to read (decreases as nextToken() is called).',
            },
            {
              question: 'MCQ 10. StringTokenizer st = new StringTokenizer("A,B;C", ",;"); — how many tokens are produced?\n(a) 1   (b) 2   (c) 3   (d) 5',
              answer: 'Correct Option: (c) 3 ("A", "B", "C"). Each individual character in ",;" acts as a delimiter.',
            },
            {
              question: 'MCQ 11. Which class is BOTH mutable AND thread-safe (synchronized)?\n(a) String   (b) StringBuffer   (c) StringBuilder   (d) StringTokenizer',
              answer: 'Correct Option: (b) StringBuffer.',
            },
            {
              question: 'MCQ 12. Which method does StringBuffer have that java.lang.String does NOT have?\n(a) length()   (b) charAt()   (c) reverse()   (d) substring()',
              answer: 'Correct Option: (c) reverse() (reverses the character sequence in-place!).',
            },
            {
              question: 'MCQ 13. Merging two already-sorted arrays of sizes m and n into a sorted array takes how much time using two pointers?\n(a) O(m × n)   (b) O(m + n)   (c) O(log(m + n))   (d) O((m + n)²)',
              answer: 'Correct Option: (b) O(m + n) linear time.',
            },
            {
              question: 'MCQ 14. In Row-Major Order storage of int A[5][4] (0-based, W = 4 bytes, B = 1000), Address(A[2][3]) is:\n(a) 1044   (b) 1056   (c) 1068   (d) 1036',
              answer: 'Correct Option: (a) 1044. B + W × [C × i + j] = 1000 + 4 × [4 × 2 + 3] = 1000 + 44 = 1044.',
            },
            {
              question: 'MCQ 15. If a square matrix of order N = 4 has inner (non-boundary) elements replaced by 0, how many cells are set to 0?\n(a) 16   (b) 12   (c) 4   (d) 8',
              answer: 'Correct Option: (c) 4. Inner elements form an (N − 2) × (N − 2) = 2 × 2 = 4-cell submatrix.',
            },
          ],
        },
        {
          heading: 'Part B: 4 ISC Short-Answer & Dry-Run Drills',
          qa: [
            {
              question: 'SAQ 1. Differentiate between String and StringBuffer (any 2 points).',
              answer: '1) String is immutable (every modification creates a new String object in memory), whereas StringBuffer is mutable (modifies the character sequence in-place).\n2) String lacks in-place mutator methods like append(), insert(), delete(), and reverse(), which StringBuffer provides.',
            },
            {
              question: 'SAQ 2. Trace Insertion Sort on {20, 15, 30, 10} showing the array after EACH pass.',
              answer: 'Initial: {20, 15, 30, 10}\n• Pass 1 (i = 1, key = 15): {15, 20, 30, 10}\n• Pass 2 (i = 2, key = 30): {15, 20, 30, 10}\n• Pass 3 (i = 3, key = 10): {10, 15, 20, 30}',
            },
            {
              question: 'SAQ 3. What is the difference between StringTokenizer(str, " ,.") and StringTokenizer(str, " ,.", true)?',
              answer: 'The 2-argument constructor discards all delimiter characters (\' \', \',\', \'.\') and returns only the words between them. Setting the 3rd boolean argument to true returns the delimiter characters themselves as individual tokens alongside the words.',
            },
            {
              question: 'SAQ 4. Trace this 2D Matrix Multiplication snippet:\nint A[][] = {{1, 2}, {3, 4}}; int B[][] = {{2, 0}, {1, 2}};\nCompute res[0][0], res[0][1], res[1][0], res[1][1].',
              answer: 'res[0][0] = 1×2 + 2×1 = 4  |  res[0][1] = 1×0 + 2×2 = 4\nres[1][0] = 3×2 + 4×1 = 10 |  res[1][1] = 3×0 + 4×2 = 8\nResult Matrix = {{4, 4}, {10, 8}}.',
            },
          ],
        },
      ],
    },
  ],
};