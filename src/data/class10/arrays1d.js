export const arrays1dTopic = {
  id: 'c10-arrays-1d',
  title: 'One-Dimensional (1D) Arrays',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: FUNDAMENTALS, DECLARATION, MEMORY & EXCEPTIONS
    // =========================================================================
    {
      id: 'c10-arrays1d-fundamentals',
      title: '1. Fundamentals, Declaration, Memory Size & Exceptions',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'What is a One-Dimensional (1D) Array?',
          paragraphs: [
            'An array is a fixed-size, contiguous collection of homogeneous elements (all of the exact same data type) stored under a single common name. Each individual element is accessed by its position number called an index or subscript.',
            'Because elements are accessed with a single subscript such as a[0], a[1], ..., a[n - 1], a 1D array is also called a Subscripted Variable or Indexed Variable.',
          ],
          bullets: [
            'Composite / Non-Primitive Data Type: In Java, an array is an object (reference/composite type) stored in Heap Memory, even when it holds primitive values like int or double.',
            'Fixed Size: Once an array is created with new, its size CANNOT be increased or decreased.',
            'Zero-Based Indexing: If an array has n elements, valid indices run from 0 to n - 1. The nth element is at index n - 1.',
            'Array Size & Last Index: If the last index is i, the size (number of elements) is i + 1. Use arrayName.length to get the size.',
            'Reference & Object Count: Writing int[] a = new int[3]; creates 1 reference variable (a) pointing to 1 array object in Heap Memory holding 3 int slots.',
            'Pass by Reference: When an array is passed to a method, its memory reference is passed — any modification to array elements inside the method reflects directly on the original array.',
          ],
        },
        {
          heading: 'Valid vs Invalid Ways to Declare & Initialize a 1D Array',
          codeTitle: 'Array Creation Syntax in Java',
          code: `// 1. Dynamic Allocation (all elements automatically initialized to default value 0)
int[] arr1 = new int[5];
int arr2[] = new int[5];

// 2. Separate Declaration and Allocation
int[] arr3;
arr3 = new int[5];

// 3. Static Initialization (size inferred automatically from list)
int[] arr4 = {10, 20, 30, 40, 50};

// 4. Re-assigning an existing reference with an anonymous array
arr3 = new int[]{1, 2, 3, 4, 5};

// --- INVALID SYNTAX (COMPILE-TIME ERRORS) ---
// int a[5];                    // Error: cannot specify size in declaration
// int arr[5] = new int[];      // Error: size must be on the right with new
// int arr[5] = {1,2,3,4,5};    // Error: cannot combine size and initializer list
// int a[] = new int[5];
// a = {1, 2, 3, 4, 5};         // Error: shorthand { } only allowed at declaration`,
        },
        {
          heading: 'Default Values, Physical Size (Bytes/Bits) & Memory Address',
          paragraphs: [
            'Because arrays are objects in Heap Memory, uninitialized array elements automatically receive Java default values (0 for int/byte/short/long, 0.0 for float/double, \'\\u0000\' for char, false for boolean, null for String/Objects).',
          ],
          table: {
            headers: ['Data Type', 'Size (Bytes)', 'Size (Bits)', 'Physical Size Formula (for N elements)'],
            rows: [
              ['byte', '1 byte', '8 bits', 'N × 1 bytes'],
              ['short / char', '2 bytes', '16 bits', 'N × 2 bytes'],
              ['int / float', '4 bytes', '32 bits', 'N × 4 bytes'],
              ['long / double', '8 bytes', '64 bits', 'N × 8 bytes'],
            ],
          },
          bullets: [
            'Physical Size Formula: Total Bytes = array.length × size of data type; Total Bits = Total Bytes × 8.',
            'Example: double d[] = {3.5, 2.3, 1.4, 5.0, 9.2, 4.8}; has 6 elements → 6 × 8 = 48 bytes (384 bits).',
            '1D Memory Address Formula (0-based): Address(A[i]) = Base Address + (i × size of each element).',
            'Example: For an int array A with Base Address 200, Address(A[5]) = 200 + (5 × 4) = 220.',
          ],
        },
        {
          heading: 'High-Frequency Exam Distinctions & ArrayIndexOutOfBoundsException',
          table: {
            headers: ['Comparison', 'Key Difference'],
            rows: [
              ['length  vs  length()', 'array.length is a property/field giving array size; str.length() is a method returning String character count.'],
              ['a[1 + 2]  vs  a[1] + a[2]', 'a[1 + 2] evaluates the index first → accesses a[3]. a[1] + a[2] fetches both values and adds them.'],
              ['a[a[3]] (Nested Indexing)', 'Evaluate inner subscript a[3] first, then use that value as the index into a[]. If a[3] >= a.length, throws an exception!'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'ArrayIndexOutOfBoundsException (Runtime Error)',
            text: 'Thrown at runtime (NOT compile time) whenever you access an index that is: (1) Negative like a[-1], (2) Equal to array length like a[a.length] (e.g., a[5] for a 5-element array), or (3) Greater than the last index. Common mistake: writing "i <= arr.length" instead of "i < arr.length" in a for loop.',
          },
        },
        {
          heading: 'Comparison Logic Equivalence (Primitives vs Strings)',
          paragraphs: [
            'Every searching and sorting algorithm works identically on numeric/char arrays and String arrays — you only swap the comparison operator using the table below:',
          ],
          table: {
            headers: ['Primitives (int, double, char)', 'String (Alphabetical / Lexicographical)', 'Meaning'],
            rows: [
              ['a < b', 'a.compareTo(b) < 0', 'a comes before b (smaller)'],
              ['a > b', 'a.compareTo(b) > 0', 'a comes after b (greater)'],
              ['a == b', 'a.compareTo(b) == 0  OR  a.equals(b)', 'a and b are identical'],
              ['Case-insensitive equality', 'a.equalsIgnoreCase(b)  /  a.compareToIgnoreCase(b)', 'Ignores uppercase vs lowercase'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: SEARCHING ALGORITHMS (LINEAR & BINARY SEARCH)
    // =========================================================================
    {
      id: 'c10-arrays1d-searching',
      title: '2. Searching Algorithms (Linear Search & Binary Search)',
      readTime: '12 min read',
      blocks: [
        {
          heading: 'Linear Search vs Binary Search (ICSE 2-Mark Comparison)',
          table: {
            headers: ['Feature', 'Linear Search', 'Binary Search'],
            rows: [
              ['Algorithm Type', 'Brute Force / Exhaustive / Sequential Search', 'Divide and Conquer'],
              ['Array Prerequisite', 'Works on BOTH sorted and unsorted arrays.', 'Works ONLY on sorted arrays (ascending or descending).'],
              ['How It Works', 'Compares target sequentially with each element from index 0 to n - 1.', 'Compares target with middle element; discards half of the remaining search space each step.'],
              ['Speed / Time Complexity', 'Slower — Best: O(1), Average & Worst: O(N)', 'Much faster — Best: O(1), Average & Worst: O(log N)'],
              ['When Preferred', 'Small or unsorted arrays.', 'Large sorted arrays (e.g., roll numbers, years, dictionary).'],
            ],
          },
        },
        {
          heading: '1. Linear Search (Numerical & String Arrays)',
          paragraphs: [
            'Linear search checks every element one by one until a match is found or the end of the array is reached. Always use a flag variable (boolean found = false; or int found = 0;) and break once found.',
          ],
          codeTitle: 'LinearSearch.java (Numerical Array & String Array)',
          code: `import java.util.Scanner;

class LinearSearchDemo {
    // Numerical Linear Search
    static void searchInt() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of elements: ");
        int n = sc.nextInt();
        int a[] = new int[n];
        System.out.println("Enter " + n + " integers:");
        for (int i = 0; i < a.length; i++) a[i] = sc.nextInt();

        System.out.print("Enter value to find: ");
        int search = sc.nextInt();

        boolean found = false;
        for (int i = 0; i < a.length; i++) {
            if (a[i] == search) {
                System.out.println(search + " found at index " + i);
                found = true;
                break;
            }
        }
        if (!found) System.out.println(search + " is not present in the array.");
    }

    // String Linear Search
    static void searchString() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of names: ");
        int n = sc.nextInt();
        sc.nextLine(); // Crucial: consume leftover newline after nextInt()

        String a[] = new String[n];
        System.out.println("Enter " + n + " strings:");
        for (int i = 0; i < a.length; i++) a[i] = sc.nextLine();

        System.out.print("Enter string to find: ");
        String search = sc.nextLine();

        boolean found = false;
        for (int i = 0; i < a.length; i++) {
            if (a[i].equalsIgnoreCase(search)) { // Use .equals() for case-sensitive match
                System.out.println(search + " found at index " + i);
                found = true;
                break;
            }
        }
        if (!found) System.out.println(search + " is not present in the array.");
    }

    public static void main(String[] args) {
        searchInt();
    }
}`,
        },
        {
          heading: '2. Binary Search (Ascending, Descending, String & Char Arrays)',
          paragraphs: [
            'Binary Search maintains two pointers: first = 0 and last = a.length - 1. While first <= last, it calculates mid = (first + last) / 2 and compares the search key s with a[mid].',
          ],
          bullets: [
            'Ascending Order Rule: If s > a[mid], move right (first = mid + 1); else move left (last = mid - 1).',
            'Descending Order Rule: Flip the direction! If s < a[mid], move right (first = mid + 1); else move left (last = mid - 1).',
            'Not Found Condition: If the loop ends naturally without finding the key, first becomes greater than last (first > last) and flag found remains false.',
          ],
          codeTitle: 'BinarySearch.java (Ascending int, Descending int, String & Char)',
          code: `import java.util.Scanner;

class BinarySearchDemo {
    // 1. Standard Binary Search (Ascending int array)
    static void binarySearchAscending(int a[], int s) {
        int first = 0, last = a.length - 1;
        boolean found = false;
        while (first <= last) {
            int mid = (first + last) / 2;
            if (a[mid] == s) {
                System.out.println("Found at index " + mid);
                found = true;
                break;
            } else if (s > a[mid]) {
                first = mid + 1;
            } else {
                last = mid - 1;
            }
        }
        if (!found) System.out.println("Element not found");
    }

    // 2. Binary Search on Descending Array (e.g., {90, 80, 70, 60, 50, 40, 30, 20, 10})
    static void binarySearchDescending(int a[], int s) {
        int first = 0, last = a.length - 1;
        boolean found = false;
        while (first <= last) {
            int mid = (first + last) / 2;
            if (a[mid] == s) {
                System.out.println("Found at position (index) " + mid);
                found = true;
                break;
            } else if (s < a[mid]) { // Reversed condition for descending order!
                first = mid + 1;
            } else {
                last = mid - 1;
            }
        }
        if (!found) System.out.println("Element not found");
    }

    // 3. Binary Search on Sorted String Array (Ascending Alphabetical)
    static void binarySearchString(String a[], String s) {
        int first = 0, last = a.length - 1;
        boolean found = false;
        while (first <= last) {
            int mid = (first + last) / 2;
            int r = s.compareToIgnoreCase(a[mid]);
            if (r == 0) {
                System.out.println("Found at index " + mid);
                found = true;
                break;
            } else if (r > 0) {
                first = mid + 1;
            } else {
                last = mid - 1;
            }
        }
        if (!found) System.out.println("Not found");
    }

    public static void main(String[] args) {
        int desc[] = {90, 80, 70, 60, 50, 40, 30, 20, 10};
        binarySearchDescending(desc, 40);

        char letters[] = {'A', 'D', 'E', 'G', 'I', 'J', 'K', 'Y', 'Z'};
        int f = 0, l = letters.length - 1, pos = -1;
        char target = 'K';
        while (f <= l) {
            int mid = (f + l) / 2;
            if (letters[mid] == target) { pos = mid; break; }
            else if (target > letters[mid]) f = mid + 1;
            else l = mid - 1;
        }
        System.out.println(pos != -1 ? target + " found at index " + pos : "Not found");
    }
}`,
          output: `Found at position (index) 5
K found at index 6`,
        },
        {
          heading: '3. Exam Variations: First & Last Occurrence + Rotated Sorted Array',
          paragraphs: [
            'From Exam on Array Algorithm (Q2 & Q9) — two popular board/olympiad extensions of Linear and Binary Search:',
          ],
          qa: [
            {
              question: 'Show Solution: First & Last Occurrence via Linear Search (Exam Q2)',
              answer: 'Initialize first = -1 and last = -1. Do NOT break on the first match — set first only when first == -1, and update last on every match.',
              code: `import java.util.Scanner;

class FirstLastOccurrence {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter N: ");
        int n = sc.nextInt();
        int a[] = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        System.out.print("Enter key to search: ");
        int key = sc.nextInt();

        int first = -1, last = -1;
        for (int i = 0; i < n; i++) {
            if (a[i] == key) {
                if (first == -1) first = i;
                last = i;
            }
        }
        if (first == -1) System.out.println("Key not found in array.");
        else System.out.println("First index = " + first + ", Last index = " + last);
    }
}`,
            },
            {
              question: 'Show Solution: Binary Search on a Rotated Sorted Array [5, 6, 7, 8, 1, 2, 3] (Exam Q9)',
              answer: 'Step 1: Find the pivot (index of the smallest element, here index 4 where value is 1). Step 2: Decide whether target s lies in the left sorted half [0..pivot-1] or right sorted half [pivot..n-1], then call binarySearch(a, first, last, s).',
              code: `import java.util.Scanner;

class RotatedBinarySearch {
    static int binarySearch(int a[], int first, int last, int s) {
        while (first <= last) {
            int mid = (first + last) / 2;
            if (a[mid] == s) return mid;
            else if (s > a[mid]) first = mid + 1;
            else last = mid - 1;
        }
        return -1;
    }

    public static void main(String[] args) {
        int a[] = {5, 6, 7, 8, 1, 2, 3};
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter element to search: ");
        int s = sc.nextInt();

        // Find pivot (index of smallest element)
        int pivot = 0;
        for (int i = 1; i < a.length; i++) {
            if (a[i] < a[pivot]) pivot = i;
        }

        int idx;
        if (s >= a[pivot] && s <= a[a.length - 1]) {
            idx = binarySearch(a, pivot, a.length - 1, s);
        } else {
            idx = binarySearch(a, 0, pivot - 1, s);
        }

        System.out.println(idx != -1 ? "Found at index " + idx : "Element not found");
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: SORTING ALGORITHMS (SELECTION SORT & BUBBLE SORT)
    // =========================================================================
    {
      id: 'c10-arrays1d-sorting',
      title: '3. Sorting Algorithms (Selection Sort, Bubble Sort & Parallel Arrays)',
      readTime: '14 min read',
      blocks: [
        {
          heading: 'Selection Sort vs Bubble Sort (Key Theory & Complexity)',
          table: {
            headers: ['Feature', 'Selection Sort', 'Bubble Sort'],
            rows: [
              ['Core Idea', 'Finds the minimum (or maximum) element in the unsorted part and swaps it into the beginning of the unsorted part.', 'Repeatedly compares adjacent elements (a[j] and a[j+1]) and swaps them if out of order.'],
              ['After 1st Pass (Ascending)', 'The SMALLEST element reaches index 0 (beginning).', 'The LARGEST element bubbles to index n - 1 (end).'],
              ['Number of Passes', 'n - 1 passes', 'n - 1 passes'],
              ['Swaps (Exchanges)', 'At most 1 swap per pass (max n - 1 swaps total).', 'Up to n(n - 1) / 2 swaps in worst case (e.g., for n = 10, max = 45 exchanges).'],
              ['Time Complexity', 'Best / Average / Worst: O(N²)', 'Standard: O(N²); Optimized (with swapped flag): Best Case O(N).'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Ascending vs Descending in One Character!',
            text: 'In Selection Sort: use a[j] < a[m] for Ascending, and a[j] > a[m] for Descending. In Bubble Sort: use a[j + 1] < a[j] (or a[j] > a[j + 1]) for Ascending, and a[j + 1] > a[j] (or a[j] < a[j + 1]) for Descending.',
          },
        },
        {
          heading: '1. Selection Sort (Numerical & String Arrays)',
          codeTitle: 'SelectionSort.java (Ascending int & Alphabetical String)',
          code: `import java.util.Scanner;

class SelectionSortDemo {
    // Ascending Selection Sort (for Descending, change < to >)
    static void sortInt(int a[]) {
        for (int i = 0; i < a.length - 1; i++) {
            int m = i; // Assume index i holds the smallest element
            for (int j = i + 1; j < a.length; j++) {
                if (a[j] < a[m]) {
                    m = j;
                }
            }
            int temp = a[i];
            a[i] = a[m];
            a[m] = temp;
        }
    }

    // Alphabetical Selection Sort on String array
    static void sortString(String a[]) {
        for (int i = 0; i < a.length - 1; i++) {
            int m = i;
            for (int j = i + 1; j < a.length; j++) {
                if (a[j].compareTo(a[m]) < 0) { // Use > 0 for Z-to-A descending
                    m = j;
                }
            }
            String temp = a[i];
            a[i] = a[m];
            a[m] = temp;
        }
    }

    public static void main(String[] args) {
        int nums[] = {64, 25, 12, 22, 11};
        sortInt(nums);
        for (int x : nums) System.out.print(x + " ");
        System.out.println();

        String names[] = {"Subhradipto", "Ashmita", "Urjita", "Bidisha", "Aadi"};
        sortString(names);
        for (String s : names) System.out.print(s + " ");
    }
}`,
          output: `11 12 22 25 64 
Aadi Ashmita Bidisha Subhradipto Urjita `,
        },
        {
          heading: '2. Bubble Sort (Numerical, String, Exchange Counter & Optimized)',
          codeTitle: 'BubbleSort.java (Ascending, Descending, String & Exchange Count)',
          code: `class BubbleSortDemo {
    // Ascending Bubble Sort + Counting Exact Number of Exchanges (Exam Q1)
    static void bubbleSortWithCount(int a[]) {
        int exchanges = 0;
        for (int i = 0; i < a.length - 1; i++) {
            boolean swapped = false; // Optimization for O(N) best case
            for (int j = 0; j < a.length - 1 - i; j++) {
                if (a[j + 1] < a[j]) { // Change < to > for Descending
                    int temp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = temp;
                    exchanges++;
                    swapped = true;
                }
            }
            if (!swapped) break; // Already sorted!
        }
        System.out.print("Sorted: ");
        for (int x : a) System.out.print(x + " ");
        System.out.println("| Exchanges = " + exchanges);
    }

    // Alphabetical Bubble Sort on String Array
    static void bubbleSortString(String a[]) {
        for (int i = 0; i < a.length - 1; i++) {
            for (int j = 0; j < a.length - 1 - i; j++) {
                if (a[j + 1].compareTo(a[j]) < 0) {
                    String temp = a[j];
                    a[j] = a[j + 1];
                    a[j + 1] = temp;
                }
            }
        }
    }

    public static void main(String[] args) {
        int arr[] = {5, 1, 4, 2, 8};
        bubbleSortWithCount(arr);
    }
}`,
          output: `Sorted: 1 2 4 5 8 | Exchanges = 4`,
        },
        {
          heading: '3. Parallel Array Sorting & Partial-Array Sorting (High-Frequency Board Patterns)',
          paragraphs: [
            'In ICSE Board exams, you are frequently given 2 or 3 parallel arrays (like roll[], total[], per[]) and asked to sort one array while keeping the corresponding records aligned. The golden rule: whenever you swap indices in the primary array, perform the EXACT same swap on every companion array.',
          ],
          qa: [
            {
              question: 'Show Solution: Merit List Sorting Across 3 Parallel Arrays (Q23–Q25)',
              answer: 'Sorts per[] in descending order using Selection Sort and swaps roll[] and total[] in lockstep.',
              code: `class MeritList {
    static void generateMeritList(long roll[], double total[], double per[]) {
        int n = per.length;
        for (int i = 0; i < n - 1; i++) {
            int maxIdx = i;
            for (int j = i + 1; j < n; j++) {
                if (per[j] > per[maxIdx]) maxIdx = j; // Descending order
            }
            // Swap percentage
            double tp = per[i]; per[i] = per[maxIdx]; per[maxIdx] = tp;
            // Swap companion roll[]
            long tr = roll[i]; roll[i] = roll[maxIdx]; roll[maxIdx] = tr;
            // Swap companion total[]
            double tt = total[i]; total[i] = total[maxIdx]; total[maxIdx] = tt;
        }

        System.out.println("Roll\\tTotal\\tPercentage");
        for (int i = 0; i < n; i++) {
            System.out.println(roll[i] + "\\t" + total[i] + "\\t" + per[i] + "%");
        }
    }

    public static void main(String[] args) {
        long roll[] = {101, 102, 103};
        double total[] = {450, 495, 470};
        double per[] = {90.0, 99.0, 94.0};
        generateMeritList(roll, total, per);
    }
}`,
            },
            {
              question: 'Show Solution: Sort First K Elements Ascending & Rest Descending (Exam Q3 / Q43)',
              answer: 'Run Selection Sort twice: first on indices [0 .. k - 1] with < (ascending), then on indices [k .. n - 1] with > (descending). For "first half ascending, second half descending", simply set k = a.length / 2.',
              code: `class SplitSort {
    static void sortSplit(int a[], int k) {
        // First K elements (0 to k-1) in Ascending order
        for (int i = 0; i < k - 1; i++) {
            int m = i;
            for (int j = i + 1; j < k; j++) {
                if (a[j] < a[m]) m = j;
            }
            int temp = a[i]; a[i] = a[m]; a[m] = temp;
        }

        // Remaining elements (k to a.length-1) in Descending order
        for (int i = k; i < a.length - 1; i++) {
            int m = i;
            for (int j = i + 1; j < a.length; j++) {
                if (a[j] > a[m]) m = j;
            }
            int temp = a[i]; a[i] = a[m]; a[m] = temp;
        }
    }

    public static void main(String[] args) {
        int a[] = {40, 10, 30, 20, 5, 90, 60, 80};
        sortSplit(a, 4); // First 4 asc -> 10 20 30 40 | Last 4 desc -> 90 80 60 5
        for (int x : a) System.out.print(x + " ");
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: CLASSIC ARRAY MANIPULATIONS
    // =========================================================================
    {
      id: 'c10-arrays1d-manipulations',
      title: '4. Duplicates, Reversal, Insertion, Deletion & Merging',
      readTime: '14 min read',
      blocks: [
        {
          heading: '1. Duplicate Removal (Two Standard Approaches)',
          paragraphs: [
            'Approach A (Unsorted — Preserves Original Order): Maintain a result array b[] and a counter k of unique elements added so far. For each a[i], check only indices 0 to k - 1 of b[]. If not present, add b[k++] = a[i].',
            'Approach B (Sorted Method): Sort the array first so duplicates become adjacent, then copy a[i] whenever a[i] != a[i + 1], and finally copy the last element a[n - 1].',
          ],
          callout: {
            type: 'warning',
            title: 'Watch Out for Two Common Duplicate-Removal Bugs!',
            text: '(1) In the Unsorted method, always loop j < k (NOT j < b.length) when checking if a[i] is already in b[] — because unused slots of b[] default to 0, checking j < b.length would falsely drop 0 if the input contains 0! (2) In the Sorted method, when printing b[], loop i <= x (or increment x after storing the last element) so the final unique element is not missed.',
          },
          codeTitle: 'DuplicateRemoval.java (Both Unsorted & Sorted Approaches)',
          code: `class DuplicateRemovalDemo {
    // Approach A: Without sorting (preserves original order)
    static void removeDuplicatesUnsorted(int a[]) {
        int b[] = new int[a.length];
        int k = 0;

        for (int i = 0; i < a.length; i++) {
            boolean found = false;
            for (int j = 0; j < k; j++) { // Check ONLY filled slots 0..k-1
                if (a[i] == b[j]) {
                    found = true;
                    break;
                }
            }
            if (!found) b[k++] = a[i];
        }

        System.out.print("Unique (original order): ");
        for (int i = 0; i < k; i++) System.out.print(b[i] + " ");
        System.out.println();
    }

    // Approach B: Sort first, then remove adjacent duplicates
    static void removeDuplicatesSorted(int arr[]) {
        // Selection Sort
        for (int i = 0; i < arr.length - 1; i++) {
            int m = i;
            for (int j = i + 1; j < arr.length; j++) {
                if (arr[j] < arr[m]) m = j;
            }
            int t = arr[i]; arr[i] = arr[m]; arr[m] = t;
        }

        int b[] = new int[arr.length];
        int x = 0;
        for (int i = 0; i < arr.length - 1; i++) {
            if (arr[i] != arr[i + 1]) b[x++] = arr[i];
        }
        b[x++] = arr[arr.length - 1]; // Include the last element!

        System.out.print("Unique (sorted): ");
        for (int i = 0; i < x; i++) System.out.print(b[i] + " ");
    }

    public static void main(String[] args) {
        int data[] = {5, 0, 2, 5, 8, 2, 0, 9};
        removeDuplicatesUnsorted(data);
        removeDuplicatesSorted(data);
    }
}`,
          output: `Unique (original order): 5 0 2 8 9 
Unique (sorted): 0 2 5 8 9 `,
        },
        {
          heading: '2. Duplicate Collection (Keep Only Repeated Elements — Once Each)',
          paragraphs: [
            'Unlike Duplicate Removal (which outputs all distinct elements), Duplicate Collection stores ONLY elements that appear more than once (frequency > 1), making sure no duplicate is stored twice in the output array.',
          ],
          codeTitle: 'DuplicateCollection.java',
          code: `class DuplicateCollection {
    public static void main(String[] args) {
        int a[] = {4, 2, 7, 4, 8, 2, 4, 9, 7};
        int b[] = new int[a.length];
        int k = 0;

        for (int i = 0; i < a.length; i++) {
            int count = 0;
            for (int j = 0; j < a.length; j++) {
                if (a[i] == a[j]) count++;
            }
            if (count > 1) {
                boolean alreadyAdded = false;
                for (int j = 0; j < k; j++) {
                    if (a[i] == b[j]) {
                        alreadyAdded = true;
                        break;
                    }
                }
                if (!alreadyAdded) b[k++] = a[i];
            }
        }

        System.out.print("Duplicate elements: ");
        for (int i = 0; i < k; i++) System.out.print(b[i] + " ");
    }
}`,
          output: `Duplicate elements: 4 2 7 `,
        },
        {
          heading: '3. Array Reversal (In-Place Without Second Array vs With Second Array)',
          codeTitle: 'ArrayReversal.java (Two-Pointer In-Place Swap)',
          code: `class ArrayReversal {
    public static void main(String[] args) {
        int a[] = {10, 20, 30, 40, 50};

        // In-place reversal without a second array (swap from both ends)
        int f = 0, l = a.length - 1;
        while (f < l) {
            int temp = a[f];
            a[f] = a[l];
            a[l] = temp;
            f++;
            l--;
        }

        System.out.print("Reversed in-place: ");
        for (int x : a) System.out.print(x + " ");
    }
}`,
          output: `Reversed in-place: 50 40 30 20 10 `,
        },
        {
          heading: '4. Insertion, Deletion, Merging & Even-Left / Odd-Right Arrangement',
          paragraphs: [
            'Covers Q14, Q33, Q38, Q39, Q40 from your Custom Worksheet and Exam Q8:',
          ],
          qa: [
            {
              question: 'Show Solution: Insert m at index k, Delete at index k, and Delete value p (Q38–Q40 / Exam Q8)',
              answer: 'Because Java arrays have fixed size, insertion creates a new array of size n + 1 (shifting elements right from index k), while deletion creates a new array of size n - 1 (or tracks effective size after shifting elements left).',
              code: `class InsertDeleteArray {
    // Q38: Insert number m at index k
    static int[] insertAt(int a[], int m, int k) {
        int b[] = new int[a.length + 1];
        for (int i = 0; i < k; i++) b[i] = a[i];
        b[k] = m;
        for (int i = k; i < a.length; i++) b[i + 1] = a[i];
        return b;
    }

    // Q39: Delete element at index k
    static int[] deleteAt(int a[], int k) {
        int b[] = new int[a.length - 1];
        for (int i = 0, j = 0; i < a.length; i++) {
            if (i != k) b[j++] = a[i];
        }
        return b;
    }

    // Q40 & Exam Q8: Delete all occurrences (or first occurrence) of value p
    static void deleteValue(int a[], int p) {
        int count = 0;
        for (int x : a) if (x == p) count++;
        if (count == 0) {
            System.out.println(p + " not found in array.");
            return;
        }
        int b[] = new int[a.length - count];
        int j = 0;
        for (int x : a) if (x != p) b[j++] = x;
        for (int x : b) System.out.print(x + " ");
        System.out.println();
    }

    public static void main(String[] args) {
        int a[] = {2, 5, 4, 1, 6, 8, 5};
        int ins[] = insertAt(a, 99, 2); // 2 5 99 4 1 6 8 5
        int del[] = deleteAt(a, 3);     // 2 5 4 6 8 5
        for (int x : ins) System.out.print(x + " ");
        System.out.println();
        for (int x : del) System.out.print(x + " ");
        System.out.println();
        deleteValue(a, 5);              // 2 4 1 6 8
    }
}`,
            },
            {
              question: 'Show Solution: Merge P[6] & Q[4] into R[10] (Q33) + Even Left-to-Right & Odd Right-to-Left (Q14)',
              answer: 'In Q14, use two pointers on the destination array b[]: left = 0 moving forward for evens, and right = n - 1 moving backward for odds.',
              code: `class MergeAndArrange {
    public static void main(String[] args) {
        // Q33: Merge P and Q into R
        int P[] = {1, 2, 3, 4, 5, 6};
        int Q[] = {7, 8, 9, 10};
        int R[] = new int[P.length + Q.length];
        for (int i = 0; i < P.length; i++) R[i] = P[i];
        for (int i = 0; i < Q.length; i++) R[P.length + i] = Q[i];

        System.out.print("Merged R: ");
        for (int x : R) System.out.print(x + " ");
        System.out.println();

        // Q14: Evens from left-to-right, Odds from right-to-left
        int a[] = {3, 8, 5, 2, 9, 4, 7, 6};
        int b[] = new int[a.length];
        int left = 0, right = a.length - 1;
        for (int i = 0; i < a.length; i++) {
            if (a[i] % 2 == 0) b[left++] = a[i];
            else b[right--] = a[i];
        }

        System.out.print("Evens Left / Odds Right: ");
        for (int x : b) System.out.print(x + " "); // 8 2 4 6 7 9 5 3
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: PRACTICE MCQS (ALL 30 DRIVE MCQS)
    // =========================================================================
    {
      id: 'c10-arrays1d-mcqs',
      title: '5. Complete MCQ Bank (30 Board-Style Questions)',
      readTime: '15 min read',
      blocks: [
        {
          heading: 'Part A: 1D Array Fundamentals MCQs (20 Questions)',
          qa: [
            {
              question: 'MCQ 1. Array is also known as:\n(a) Subscripted Variable   (b) Indexed Variable   (c) Linear Variable   (d) None',
              answer: 'Correct Option: (a) Subscripted Variable (in ICSE terminology; Indexed Variable is also descriptive since elements are accessed via indices).',
            },
            {
              question: 'MCQ 2. Array is a ______ (Multiple Answers):\n(a) Built-in data type   (b) User-defined Data Type   (c) Primitive Data Type   (d) Composite Data Type',
              answer: 'Correct Options: (d) Composite Data Type (and built-in reference type in Java — NOT primitive). In ICSE textbooks, arrays are strictly classified as Composite / Non-Primitive / Reference data types.',
            },
            {
              question: 'MCQ 3. Size of an array in Java:\n(a) Can be modified   (b) Can’t be modified   (c) Decreased only   (d) Increased only',
              answer: 'Correct Option: (b) Can’t be modified (arrays have fixed length once allocated).',
            },
            {
              question: 'MCQ 4. double a[] = {3.5, 2.3, 1.4, 5.0, 9.2, 4.8}; — Physical size of this array is:\n(a) 24 bytes   (b) 48 bytes   (c) 96 bytes   (d) 12 bytes',
              answer: 'Correct Option: (b) 48 bytes. There are 6 double elements, and each double takes 8 bytes: 6 × 8 = 48 bytes.',
            },
            {
              question: 'MCQ 5. An int array A has base address 200. Physical address of A[5] is:\n(a) 224   (b) 216   (c) 220   (d) 228',
              answer: 'Correct Option: (c) 220. Formula: Base + (index × size) = 200 + (5 × 4) = 220.',
            },
            {
              question: 'MCQ 6. Maximum number of exchanges possible in Bubble Sort on an array of size 10:\n(a) 55   (b) 45   (c) 35   (d) 66',
              answer: 'Correct Option: (b) 45. Formula for maximum swaps/comparisons: n(n - 1) / 2 = (10 × 9) / 2 = 45.',
            },
            {
              question: 'MCQ 7. Which of the following is TRUE about arrays in Java?\n(a) Java arrays are passed by reference to methods.   (b) Java arrays can hold elements of different types.   (c) Array index starts from 1.   (d) Java automatically resizes arrays.',
              answer: 'Correct Option: (a) Java arrays are passed by reference to methods.',
            },
            {
              question: 'MCQ 8. Which statement correctly creates an array of 5 integers initialized to 0?\n(a) int arr[5] = new int[];   (b) int[] arr = new int[5];   (c) int arr = int[5];   (d) int arr[] = new int(5);',
              answer: 'Correct Option: (b) int[] arr = new int[5];',
            },
            {
              question: 'MCQ 9. Default value of an uninitialized element in an int array in Java:\n(a) 0   (b) null   (c) Garbage Value   (d) Depends on compiler',
              answer: 'Correct Option: (a) 0.',
            },
            {
              question: 'MCQ 10. Which of the following is NOT a valid way to declare an array in Java?\n(a) int[] a = new int[5];   (b) int a[] = new int[5];   (c) int a[5];   (d) int[] a; a = new int[5];',
              answer: 'Correct Option: (c) int a[5]; — Java forbids putting the size inside brackets during declaration (that is C/C++ syntax).',
            },
            {
              question: 'MCQ 11. Which of the following throws an ArrayIndexOutOfBoundsException?\n(a) Accessing arr[-1]   (b) Accessing arr[arr.length - 1]   (c) Accessing arr[0] in a 5-element array   (d) Initializing an array with size 0',
              answer: 'Correct Option: (a) Accessing arr[-1]. (Note: new int[0] is completely valid in Java!)',
            },
            {
              question: 'MCQ 12. Consider: int[] a = new int[3]; How many reference variables and objects are created?\n(a) 1 reference, 1 object   (b) 3 references, 1 object   (c) 1 reference, 3 objects   (d) 3 references, 3 objects',
              answer: 'Correct Option: (a) 1 reference, 1 object. "a" is 1 reference variable pointing to 1 array object containing 3 primitive ints.',
            },
            {
              question: 'MCQ 13. What does arr[arr.length] do?\n(a) Returns the last element   (b) Throws ArrayIndexOutOfBoundsException   (c) Returns garbage value   (d) Resets the array',
              answer: 'Correct Option: (b) Throws ArrayIndexOutOfBoundsException, because valid indices stop at arr.length - 1.',
            },
            {
              question: 'MCQ 14. int a[] = {4, 5, 6, 7, 2, 1}; int s = a[1] + a[2] + a[1+2]; Value of s?\n(a) 22   (b) 18   (c) 17   (d) 21',
              answer: 'Correct Option: (b) 18. a[1] = 5, a[2] = 6, a[1+2] = a[3] = 7 → 5 + 6 + 7 = 18.',
            },
            {
              question: 'MCQ 15. Binary Search requires:\n(a) sorted array   (b) unsorted array   (c) array sorted in ascending order only   (d) array sorted in descending order only',
              answer: 'Correct Option: (a) sorted array (works on either ascending OR descending order with the appropriate comparison).',
            },
            {
              question: 'MCQ 16. What happens when you pass an array to a method in Java?\n(a) A copy is passed   (b) A reference to the array is passed   (c) Converted to a list   (d) Only first element is passed',
              answer: 'Correct Option: (b) A reference to the array is passed.',
            },
            {
              question: 'MCQ 17. What will arr[arr.length - 1] return?\n(a) First element   (b) Middle element   (c) Last element   (d) Index out of range',
              answer: 'Correct Option: (c) Last element.',
            },
            {
              question: 'MCQ 18. Which keyword is used to allocate memory for an array?\n(a) create   (b) make   (c) allocate   (d) new',
              answer: 'Correct Option: (d) new.',
            },
            {
              question: 'MCQ 19. int[] a = {10, 20, 30}; System.out.println(a[2]); prints:\n(a) 10   (b) 20   (c) 30   (d) Error',
              answer: 'Correct Option: (c) 30.',
            },
            {
              question: 'MCQ 20. int a[] = {1, 2, 3, 4, 5}; System.out.println(a[a[3]]); prints:\n(a) 4   (b) 5   (c) 3   (d) Error',
              answer: 'Correct Option: (b) 5. Inner a[3] = 4, then outer a[4] = 5.',
            },
          ],
        },
        {
          heading: 'Part B: 1D Array Algorithms MCQs (10 Questions)',
          qa: [
            {
              question: 'MCQ 21. Which searching algorithm compares each element of the array sequentially?\n(a) Binary Search   (b) Linear Search   (c) Selection Sort   (d) Bubble Sort',
              answer: 'Correct Option: (b) Linear Search.',
            },
            {
              question: 'MCQ 22. Binary Search works only on __________ arrays.\n(a) Random   (b) Sorted   (c) Reversed   (d) Unsized',
              answer: 'Correct Option: (b) Sorted.',
            },
            {
              question: 'MCQ 23. In Selection Sort (ascending), at every pass the smallest element is placed at:\n(a) End of the array   (b) Beginning of the unsorted part   (c) Middle of the array   (d) Random position',
              answer: 'Correct Option: (b) Beginning of the unsorted part.',
            },
            {
              question: 'MCQ 24. In Bubble Sort (ascending), after the first pass, the __________ element reaches its correct position.\n(a) Smallest   (b) Largest   (c) Middle   (d) Random',
              answer: 'Correct Option: (b) Largest (at the very end, index n - 1).',
            },
            {
              question: 'MCQ 25. Which algorithm repeatedly compares adjacent elements and swaps them if out of order?\n(a) Bubble Sort   (b) Selection Sort   (c) Linear Search   (d) Binary Search',
              answer: 'Correct Option: (a) Bubble Sort.',
            },
            {
              question: 'MCQ 26. Which correctly compares String array elements a[i] and a[j] (where i < j) to swap into ascending order?\n(a) if(a[i] > a[j])   (b) if(a[i].compareTo(a[j]) > 0)   (c) if(a[i].equals(a[j]))   (d) if(a[i].compareTo(a[j]) < 0)',
              answer: 'Correct Option: (b) if(a[i].compareTo(a[j]) > 0) — if earlier element a[i] is lexicographically greater than a[j], they are out of ascending order and must be swapped (or in Selection Sort checking a[j].compareTo(a[m]) < 0).',
            },
            {
              question: 'MCQ 27. Collecting duplicates means:\n(a) Keeping only repeated values   (b) Removing repeated values   (c) Sorting array   (d) Reversing array',
              answer: 'Correct Option: (a) Keeping only repeated values (values appearing more than once).',
            },
            {
              question: 'MCQ 28. To reverse an array without using a second array, we must:\n(a) Use recursion   (b) Swap elements from both ends   (c) Sort in descending order   (d) Delete elements from start',
              answer: 'Correct Option: (b) Swap elements from both ends (two-pointer swap).',
            },
            {
              question: 'MCQ 29. For comparing two Strings in Java alphabetically, we use:\n(a) ==   (b) equals()   (c) compareTo()   (d) compare()',
              answer: 'Correct Option: (c) compareTo().',
            },
            {
              question: 'MCQ 30. Which of the following is NOT a searching algorithm?\n(a) Linear Search   (b) Binary Search   (c) Selection Sort   (d) None of these',
              answer: 'Correct Option: (c) Selection Sort (it is a sorting algorithm).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: FIND OUTPUT & FIND ERRORS (ALL 37 SOLVED SNIPPETS)
    // =========================================================================
    {
      id: 'c10-arrays1d-output-errors',
      title: '6. Find Output & Find Errors (All 37 Solved Snippets)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Set A: Revision Snippets (4 Board Drills)',
          qa: [
            {
              question: 'Rev 1. Find output:\nint a[] = {1, 2, 4, 8, 16, 32};\nfor(int i = a.length - 1; i >= 0; i--) System.out.print(a[i] * i);',
              answer: 'i=5: 32×5=160 | i=4: 16×4=64 | i=3: 8×3=24 | i=2: 4×2=8 | i=1: 2×1=2 | i=0: 1×0=0. Because print() has no space, all numbers join together:',
              code: `1606424820`,
            },
            {
              question: 'Rev 2. Find size in bytes and bits:\nchar ch[] = {\'A\', \'$\', \'@\', \'K\'};\ndouble d[] = {12.3, 45.3, 18.8};\nint a[] = {6, 5, 3, 4, 1};',
              answer: 'ch[]: 4 × 2 = 8 bytes (64 bits) | d[]: 3 × 8 = 24 bytes (192 bits) | a[]: 5 × 4 = 20 bytes (160 bits).',
            },
            {
              question: 'Rev 3. Find output:\nint a[] = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10};\nfor(int i = 0; i < a.length; i = a[i]) System.out.println(a[i]);',
              answer: 'At i=0, prints a[0]=1 and updates i=1; at i=1 prints 2 and updates i=2; ... at i=9 prints 10 and updates i=10 (loop stops). Prints 1 to 10 on separate lines.',
            },
            {
              question: 'Rev 4. Find output / error:\nint a[] = {2, 4, 6, 8, 10};\nSystem.out.println(a[a[3]]);',
              answer: 'Runtime Error: ArrayIndexOutOfBoundsException! Because a[3] is 8, Java tries to access a[8], which is outside valid indices 0..4.',
            },
          ],
        },
        {
          heading: 'Set B: Array Snippets Sheet (All 13 Snippets)',
          qa: [
            {
              question: 'Snippet 1:\nint[] arr = {3, 6, 9, 12, 15};\nfor (int i = 0; i < arr.length - 1; i += 2) arr[i] = arr[i] + arr[i + 1];\n(Print all elements)',
              answer: 'i=0: arr[0] = 3+6 = 9; i=2: arr[2] = 9+12 = 21. Output: 9 6 21 12 15',
            },
            {
              question: 'Snippet 2:\nint[] nums = {2, 4, 6, 8, 10, 12};\nfor (int i = 1; i < nums.length - 1; i += 3) { int t = nums[i]; nums[i] = nums[i+1]; nums[i+1] = t; }',
              answer: 'i=1 swaps indices 1 & 2 (4, 6); i=4 swaps indices 4 & 5 (10, 12). Output: 2 6 4 8 12 10',
            },
            {
              question: 'Snippet 3:\nint[] data = {1, 2, 3, 4, 5, 6, 7}; int sum = 0;\nfor (int i = 0; i < data.length; i += 3) sum += data[i]; System.out.println(sum);',
              answer: 'Indices visited: 0 (1), 3 (4), 6 (7). Sum = 1 + 4 + 7 = 12.',
            },
            {
              question: 'Snippet 4:\nint[] values = {5, 10, 15, 20, 25};\nfor (int i = values.length - 1; i > 0; i--) values[i] = values[i - 1];\nvalues[0] = 0;',
              answer: 'Shifts every element one position to the right and puts 0 at index 0. Output: 0 5 10 15 20',
            },
            {
              question: 'Snippet 5:\nint[] arr = {7, 14, 21, 28, 35, 42};\nfor (int i = 1; i < arr.length; i += 2) arr[i] = 0;',
              answer: 'Replaces all odd-index elements (1, 3, 5) with 0. Output: 7 0 21 0 35 0',
            },
            {
              question: 'Snippet 6:\nint[] nums = {1, 3, 5, 7, 9, 11};\nfor (int i = 0; i < nums.length; i += 2) nums[i] = nums[i] * 2;',
              answer: 'Doubles all even-index elements (0, 2, 4). Output: 2 3 10 7 18 11',
            },
            {
              question: 'Snippet 7:\nint[] arr = {10, 20, 30, 40, 50, 60};\nfor (int i = 0; i < arr.length - 1; i += 2) { int t = arr[i]; arr[i] = arr[i+1]; arr[i+1] = t; }',
              answer: 'Swaps every adjacent pair: (10,20), (30,40), (50,60). Output: 20 10 40 30 60 50',
            },
            {
              question: 'Snippet 8:\nint[] nums = {1, 1, 1, 1, 1};\nfor (int i = 1; i < nums.length; i++) nums[i] = nums[i] + nums[i - 1];',
              answer: 'Prefix sum: each element adds the updated previous element. Output: 1 2 3 4 5',
            },
            {
              question: 'Snippet 9:\nint[] arr = {9, 8, 7, 6, 5, 4}; int n = arr.length / 2;\nfor (int i = 0; i < n / 2; i++) { int t = arr[i]; arr[i] = arr[n - 1 - i]; arr[n - 1 - i] = t; }',
              answer: 'n = 3, n/2 = 1. Only i=0 runs: swaps arr[0] (9) and arr[2] (7), reversing the first half only. Output: 7 8 9 6 5 4',
            },
            {
              question: 'Snippet 10:\nint[] data = {2, 4, 6, 8, 10};\nfor (int i = 1; i < data.length; i += 2) data[i] = data[i] * 2;',
              answer: 'Doubles odd indices 1 (4→8) and 3 (8→16). Output: 2 8 6 16 10',
            },
            {
              question: 'Snippet 11 (Pass by Reference): Processor.modify(int[] arr) multiplies even indices by 2 on a = {1, 2, 3, 4, 5, 6}.',
              answer: 'Because arrays are passed by reference, modifying arr changes a directly. Output: 2 2 6 4 10 6',
            },
            {
              question: 'Snippet 12 (Pass by Reference + Enhanced For): Increaser.increase(x) does arr[i]++ on x = {5, 10, 15}.',
              answer: 'Increments every element in-place. Output: 6 11 16',
            },
            {
              question: 'Snippet 13 (Pass by Reference): Modifier.addValue(a, 5) adds 5 to every element of a = {2, 4, 6}.',
              answer: 'Output: 7 9 11',
            },
          ],
        },
        {
          heading: 'Set C: Test SAQs — Batch 1 (10 Questions)',
          qa: [
            {
              question: '1. int[] arr = {2, 4, 6, 8, 10}; int sum = 0; for (int i = 0; i < arr.length; i += 2) sum += arr[i] * 2; System.out.println(sum);',
              answer: 'i=0: 2×2=4; i=2: 6×2=12; i=4: 10×2=20. Total = 36.',
            },
            {
              question: '2. int[] arr = {5, 10, 15, 20, 25}; for (int i = 1; i < arr.length; i++) arr[i] = arr[i] + arr[i - 1]; What is arr[2]?',
              answer: 'arr[1] = 10+5 = 15; arr[2] = 15+15 = 30. Value of arr[2] is 30.',
            },
            {
              question: '3. int[] arr = new int[6]; arr[0] = 3; for (int i = 1; i < arr.length; i++) arr[i] = arr[i - 1] + 3; System.out.println(arr[5]);',
              answer: 'Array becomes {3, 6, 9, 12, 15, 18}. Prints arr[5] = 18.',
            },
            {
              question: '4. int function(int[] arr) finds index of minimum element. If arr = {8, 3, 6, 2, 9}, what is returned?',
              answer: 'Smallest element is 2 at index 3. Returns 3.',
            },
            {
              question: '5. int change(int[] arr) { arr[1] = arr[0] * arr[2]; return arr[1]; } called on a = {2, 3, 4}. System.out.println(a[1] + " " + x);',
              answer: 'arr[1] becomes 2 * 4 = 8 (mutates a[1] via reference) and returns 8 into x. Output: 8 8',
            },
            {
              question: '6. Product.multiply(a) multiplies all elements of a = {1, 2, 3, 2}.',
              answer: '1 × 2 × 3 × 2 = 12.',
            },
            {
              question: '7. CheckEven.function(a) returns false if any element is odd, else true. Called on a = {2, 4, 6, 8}.',
              answer: 'All elements are even → prints true.',
            },
            {
              question: '8. int[] arr = {2, 4, 6, 8, 10}; for (int i = 1; i < arr.length; i++) arr[i] = arr[i] - arr[i - 1]; System.out.println(arr[4]);',
              answer: 'Careful dry run! i=1: arr[1]=4-2=2 | i=2: arr[2]=6-2=4 | i=3: arr[3]=8-4=4 | i=4: arr[4]=10-4=6. Output: 6.',
            },
            {
              question: '9. int[] a = {10, 20, 30, 40}; for (int i = a.length - 1; i > 0; i--) a[i - 1] = a[i] / 2; (Print all elements)',
              answer: 'Backward loop! i=3: a[2]=40/2=20 | i=2: a[1]=20/2=10 | i=1: a[0]=10/2=5. Output: 5 10 20 40',
            },
            {
              question: '10. Find Errors:\nint arr[5] = {1, 2, 3, 4, 5};\nfor (int i = 0; i <= arr.length; i++) System.out.println(arr[i]);',
              answer: 'Two errors: (1) Compile-time error: int arr[5] = ... cannot specify size inside brackets when initializing; write int arr[] = {1, 2, 3, 4, 5};. (2) Runtime error: i <= arr.length accesses arr[5], causing ArrayIndexOutOfBoundsException; change to i < arr.length.',
            },
          ],
        },
        {
          heading: 'Set D: Test SAQs — Batch 2 (10 Questions)',
          qa: [
            {
              question: '1. int[] arr = {3, 1, 4, 1, 5, 9}; int result = 0; for (int i = 1; i < arr.length; i += 2) result += arr[i] * arr[i - 1]; System.out.println(result);',
              answer: 'i=1: 1×3=3 | i=3: 1×4=4 | i=5: 9×5=45. Total = 3 + 4 + 45 = 52.',
            },
            {
              question: '2. int[] arr = {10, 20, 30, 40, 50}; for (int i = 0; i < arr.length - 1; i++) arr[i + 1] = arr[i] - arr[i + 1]; Value of arr[3]?',
              answer: 'i=0: arr[1]=10-20=-10 | i=1: arr[2]=-10-30=-40 | i=2: arr[3]=-40-40=-80. Value of arr[3] is -80.',
            },
            {
              question: '3. int[] arr = new int[5]; arr[0] = 1; for (int i = 1; i < arr.length; i++) arr[i] = arr[i - 1] * 2; System.out.println(arr[4]);',
              answer: 'Array becomes {1, 2, 4, 8, 16}. Prints arr[4] = 16.',
            },
            {
              question: '4. int function(int[] arr) updates index if (arr[i] > arr[index]). Called on arr = {5, 10, 7, 10, 3}. Return value?',
              answer: 'Because it uses strict > (not >=), the second 10 at index 3 does NOT replace index 1. Returns 1.',
            },
            {
              question: '5. modify(a) sets arr[2] = arr[0] + arr[1] and returns arr[2] on a = {4, 5, 6}. System.out.println(a[2] + " " + x);',
              answer: 'arr[2] becomes 4 + 5 = 9. Output: 9 9',
            },
            {
              question: '6. ArraySum.sArray(a) sums a = {1, 2, 3, 4}.',
              answer: '1 + 2 + 3 + 4 = 10.',
            },
            {
              question: '7. ArrayCheck.function(a) returns false if any element <= 0, else true. Called on a = {5, 3, 2, -1}.',
              answer: 'Encounters -1 <= 0 → prints false.',
            },
            {
              question: '8. int[] arr = {1, 2, 3, 4, 5}; for (int i = arr.length - 2; i >= 0; i--) arr[i] = arr[i] + arr[i + 1]; System.out.println(arr[3]);',
              answer: 'Suffix sum: arr[3] = 4 + 5 = 9 (and arr becomes {15, 14, 12, 9, 5}). Prints 9.',
            },
            {
              question: '9. int[] a = {2, 3, 5, 7, 11}; for (int i = 0; i < a.length - 1; i++) a[i + 1] = a[i + 1] - a[i]; (Print with System.out.print(a[i]))',
              answer: 'i=0: a[1]=3-2=1 | i=1: a[2]=5-1=4 | i=2: a[3]=7-4=3 | i=3: a[4]=11-3=8. No space in print() → Output: 21438',
            },
            {
              question: '10. Find Error:\nint a[] = new int[5];\na = {1, 2, 3, 4, 5};',
              answer: 'Compile-time Error: Array constants {1, 2, 3, 4, 5} can only be used in initializers at declaration. Fix: Either write "int a[] = {1, 2, 3, 4, 5};" OR "a = new int[]{1, 2, 3, 4, 5};".',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: SOLVED CORE PROGRAMMING BANK
    // =========================================================================
    {
      id: 'c10-arrays1d-core-programs',
      title: '7. Solved Core Programs (Statistics, Frequency, Primes & Student Reports)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Program 1: Mean, Median & Mode of an Array (Test Q1 / Custom Q42)',
          paragraphs: [
            'Initialize [2, 4, 6, 8, 15, 17, 20, 25, 30, 35] (or take N elements) and compute Mean (average), Median (middle value after sorting — average of middle two if N is even), and Mode (most frequent value).',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Mean, Median & Mode',
              answer: 'Handles both even and odd lengths for Median, and detects when all elements appear once (No Mode).',
              code: `class MeanMedianMode {
    public static void main(String[] args) {
        int a[] = {2, 4, 6, 8, 15, 17, 20, 25, 30, 35};
        int n = a.length;

        // 1. Sort array first (needed for Median)
        for (int i = 0; i < n - 1; i++) {
            int m = i;
            for (int j = i + 1; j < n; j++) if (a[j] < a[m]) m = j;
            int t = a[i]; a[i] = a[m]; a[m] = t;
        }

        // 2. Mean
        double sum = 0;
        for (int x : a) sum += x;
        double mean = sum / n;

        // 3. Median
        double median = (n % 2 == 1)
            ? a[n / 2]
            : (a[n / 2 - 1] + a[n / 2]) / 2.0;

        // 4. Mode
        int mode = a[0], maxFreq = 0;
        for (int i = 0; i < n; i++) {
            int freq = 0;
            for (int j = 0; j < n; j++) if (a[j] == a[i]) freq++;
            if (freq > maxFreq) {
                maxFreq = freq;
                mode = a[i];
            }
        }

        System.out.println("Mean = " + mean);
        System.out.println("Median = " + median);
        System.out.println(maxFreq > 1 ? "Mode = " + mode : "Mode = No mode (all unique)");
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 2: Frequency of Each Single-Digit Number & Digit Occurrence (Test Q2 / Custom Q15–Q16)',
          qa: [
            {
              question: 'Show Solution: void Frequency(int arr[]) & void show(int num[], int d)',
              answer: 'Frequency() loops digit d from 0 to 9 and counts matching single-digit elements. show() extracts digits of every number in num[] to count occurrences of digit d.',
              code: `class DigitFrequency {
    // Q16 & Test Q2: Frequency of each single-digit number (0..9) in arr[]
    static void Frequency(int arr[]) {
        for (int d = 0; d <= 9; d++) {
            int count = 0;
            for (int i = 0; i < arr.length; i++) {
                if (arr[i] == d) count++;
            }
            if (count > 0) System.out.println("Digit " + d + " -> " + count + " times");
        }
    }

    // Q15: Count occurrences of digit d across ALL elements of num[]
    static void show(int num[], int d) {
        int count = 0;
        for (int x : num) {
            int temp = Math.abs(x);
            if (temp == 0 && d == 0) count++;
            while (temp > 0) {
                if (temp % 10 == d) count++;
                temp /= 10;
            }
        }
        System.out.println("Occurrence of digit " + d + " = " + count);
    }

    public static void main(String[] args) {
        int a[] = {2, 5, 2, 12, 0, 5, 9, 2};
        Frequency(a);
        show(a, 2);
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 3: Primes, Largest/Smallest, Twin Primes & Index-Based Sum/Product (Test Q3–Q4 / Custom Q13, Q46)',
          qa: [
            {
              question: 'Show Solution: Primes + Min/Max + Twin Primes + Odd/Even Index Rules',
              answer: 'Uses a helper isPrime() and initializes min/max to a[0] (never to 0, which fails for all-negative or all-positive arrays!).',
              code: `import java.util.Scanner;

class ArrayNumberLogic {
    static boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;
        return true;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter N: ");
        int n = sc.nextInt();
        int a[] = new int[n];
        for (int i = 0; i < n; i++) a[i] = sc.nextInt();

        int min = a[0], max = a[0];
        int sumEvenAtOddIdx = 0;
        long prodOddAtEvenIdx = 1;
        boolean hasOddAtEven = false;

        System.out.print("Prime elements: ");
        for (int i = 0; i < n; i++) {
            if (isPrime(a[i])) System.out.print(a[i] + " ");
            if (a[i] < min) min = a[i];
            if (a[i] > max) max = a[i];

            if (i % 2 == 1 && a[i] % 2 == 0) sumEvenAtOddIdx += a[i];
            if (i % 2 == 0 && a[i] % 2 != 0) {
                prodOddAtEvenIdx *= a[i];
                hasOddAtEven = true;
            }
        }
        System.out.println();
        System.out.println("Smallest = " + min + ", Largest = " + max);
        System.out.println("Sum of even numbers at odd indices = " + sumEvenAtOddIdx);
        System.out.println("Product of odd numbers at even indices = " + (hasOddAtEven ? prodOddAtEvenIdx : 0));

        // Q46: Twin Prime pairs present in the array
        System.out.println("Twin Prime Pairs in array:");
        for (int i = 0; i < n; i++) {
            for (int j = i + 1; j < n; j++) {
                if (isPrime(a[i]) && isPrime(a[j]) && Math.abs(a[i] - a[j]) == 2) {
                    System.out.println("(" + a[i] + ", " + a[j] + ")");
                }
            }
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 4: Student Marks, Average Remarks & Parallel Binary Search (Test Q5 / Custom Q18, Q30–Q31, Q37)',
          table: {
            headers: ['Average Marks', 'Remark'],
            rows: [
              ['85 – 100', 'EXCELLENT'],
              ['75 – 84', 'DISTINCTION'],
              ['60 – 74', 'FIRST CLASS'],
              ['40 – 59', 'PASS'],
              ['Less than 40', 'FAIL'],
            ],
          },
          qa: [
            {
              question: 'Show Solution: 4-Array Student Report & Remarks (Q37) + Parallel BinSearch (Q30)',
              answer: 'Stores roll[], m1[], m2[], m3[] in four parallel arrays and displays average + remark for every student.',
              code: `import java.util.Scanner;

class StudentReport {
    static int BinSearch(int Roll[], int Marks[], int rn) {
        int f = 0, l = Roll.length - 1;
        while (f <= l) {
            int mid = (f + l) / 2;
            if (Roll[mid] == rn) {
                System.out.println("Roll " + rn + " Marks = " + Marks[mid]);
                return mid;
            } else if (rn > Roll[mid]) f = mid + 1;
            else l = mid - 1;
        }
        System.out.println("Search unsuccessful");
        return -1;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter number of students: ");
        int n = sc.nextInt();

        int roll[] = new int[n];
        int subA[] = new int[n], subB[] = new int[n], subC[] = new int[n];

        for (int i = 0; i < n; i++) {
            System.out.print("Enter Roll, Marks A, B, C: ");
            roll[i] = sc.nextInt();
            subA[i] = sc.nextInt();
            subB[i] = sc.nextInt();
            subC[i] = sc.nextInt();
        }

        for (int i = 0; i < n; i++) {
            double avg = (subA[i] + subB[i] + subC[i]) / 3.0;
            String remark;
            if (avg >= 85) remark = "EXCELLENT";
            else if (avg >= 75) remark = "DISTINCTION";
            else if (avg >= 60) remark = "FIRST CLASS";
            else if (avg >= 40) remark = "PASS";
            else remark = "FAIL";
            System.out.println("Roll: " + roll[i] + " | Avg: " + avg + " | Remark: " + remark);
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 5: Special Numbers, Identical Arrays & Pairwise GCD (Custom Q9, Q19, Q20)',
          qa: [
            {
              question: 'Show Solution: Identical Check, Pairwise GCD & Special Numbers (e.g. 145 = 1! + 4! + 5!)',
              answer: 'All three frequently appear in ICSE school pre-boards and practicals.',
              code: `class SpecialAndGCD {
    static int factorial(int x) {
        int f = 1;
        for (int i = 1; i <= x; i++) f *= i;
        return f;
    }

    // Q20: Print Special numbers (sum of factorials of digits == number)
    static void isSpecial(int arr[]) {
        System.out.print("Special numbers: ");
        for (int n : arr) {
            int temp = n, sum = 0;
            while (temp > 0) { sum += factorial(temp % 10); temp /= 10; }
            if (sum == n && n > 0) System.out.print(n + " ");
        }
        System.out.println();
    }

    // Q19: Read every two integers from 8-element array and print GCD
    static void findGCD(int N[]) {
        for (int i = 0; i < N.length - 1; i += 2) {
            int a = Math.abs(N[i]), b = Math.abs(N[i + 1]);
            while (b != 0) { int t = b; b = a % b; a = t; }
            System.out.println("GCD(" + N[i] + ", " + N[i + 1] + ") = " + a);
        }
    }

    // Q9: Check if two N-size arrays are identical
    static boolean areIdentical(int A[], int B[]) {
        if (A.length != B.length) return false;
        for (int i = 0; i < A.length; i++) if (A[i] != B[i]) return false;
        return true;
    }

    public static void main(String[] args) {
        int arr[] = {1, 2, 145, 200, 40585};
        isSpecial(arr);
        findGCD(new int[]{12, 18, 25, 35, 14, 21, 9, 27});
        System.out.println("Identical? " + areIdentical(new int[]{1, 2, 3}, new int[]{1, 2, 3}));
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 8: COMPLETE 46-QUESTION WORKSHEET CHECKLIST
    // =========================================================================
    {
      id: 'c10-arrays1d-46-worksheet',
      title: '8. Complete 46-Question 1D Array Practice Worksheet',
      readTime: '15 min read',
      blocks: [
        {
          heading: 'Part 1: Traversal, Conditions & Number Logic (Q1 – Q20)',
          steps: [
            'Take 20 integers in D[]. Print sum of all even and product of all odd numbers.',
            'Take 15 integers in an array and print count of positive and negative numbers.',
            'Take N integers from user and find the smallest and greatest elements.',
            'Store marks of 50 students in a 1D array and print student counts in two columns for slabs: 1–30, 31–50, 51–70, 71–85, 86–100.',
            'Take N real numbers (double) in an array and print only those that are prime integers (hint: check x == (int)x and isPrime((int)x)).',
            'Create an array of 20 integers and print count of double-digit (10–99) and triple-digit (100–999) integers.',
            'Create an array of N real numbers and print the rounded value (Math.round()) of numbers whose fractional part (x - Math.floor(x)) >= 0.5.',
            'Input AR[50], remove all duplicate elements so each appears only once, and print both original and modified arrays.',
            'Take two arrays A[] and B[] of size N and check whether both are identical.',
            'Take N integers and print only Armstrong numbers (e.g., 153).',
            'Take N integers and print only Palindrome numbers (e.g., 121).',
            'Take N integers and print sum of negative, positive even, and positive odd numbers separately.',
            'Take N integers and print sum of integers at odd indices and product of odd elements at even indices.',
            'Take N integers and build a second array with even elements placed left-to-right and odd elements placed right-to-left.',
            'Design void show(int num[], int d) to count occurrences of digit d across all numbers in num[]. Call from main().',
            'Design void Frequency(int arr[]) to count and print frequency of each single-digit number (0–9) in arr[].',
            'Take N integers and an index k from user; print the multiplication table (1–10) of a[k].',
            'Annual exam results of 50 students (Roll, Sub A, Sub B, Sub C): print (a) each student’s average, (b) roll & avg > 80, (c) roll & avg < 40, (d) roll of highest average scorer.',
            'Design void findGCD(int N[]) taking 8 integers; read every consecutive pair and print their GCD/HCF.',
            'Design int factorial(int x) and void isSpecial(int arr[]) to print Special numbers (sum of digit factorials == number, e.g., 145).',
          ],
        },
        {
          heading: 'Part 2: Sorting, Searching & Parallel Arrays (Q21 – Q37)',
          steps: [
            'Take N integers and sort in ascending order using Bubble Sort; print original and sorted arrays.',
            'Take N integers and sort in ascending order using Selection Sort; print original and sorted arrays.',
            'Store roll[] and marks[] of N students; sort roll[] in ascending order along with marks[] using Selection Sort.',
            'Design void Sort(int total[], double per[]) to sort per[] in descending order along with total[] using Bubble Sort.',
            'Store roll[] (long), total[] (double), per[] (double) of 40 students and print a Merit List (descending by percentage).',
            'Input 20 integers and key num; search using Linear Search and print index or "Number not found".',
            'Design int Search(int num[], int D) using Linear Search; return index if found else -1.',
            'Class Bsearch: initialize val[15] in ascending order, input num, and find index using Binary Search.',
            'Design void Search(int num[], int V) to sort num[] in descending order first, then Binary Search for V.',
            'Design int BinSearch(int Roll[], int Marks[], int rn) where Roll[] is ascending; return index or print "Search unsuccessful" and return -1.',
            'Design void BinarySearch(double total[], double percentage[], double pr) where percentage[] is descending; print total, percentage & index or "Search unsuccessful".',
            'Binary Search on {5, 7, 9, 11, 15, 20, 30, 45, 89, 97} and print element with position or "Search element not found".',
            'Store 6 elements in P[] and 4 in Q[]; merge all elements into R[10] and display R.',
            'Input weights of 10 people and sort in descending order using Selection Sort.',
            'Input 10 integers and sort in descending order using Bubble Sort.',
            'Binary Search user-input graduation year in {1982, 1987, 1993, 1996, 1999, 2003, 2006, 2007, 2009, 2010} → print "Record exists" or "Record does not exist".',
            'Input Roll and 3 subject marks of N students in 4 parallel arrays and display remark: 85–100 EXCELLENT, 75–84 DISTINCTION, 60–74 FIRST CLASS, 40–59 PASS, <40 FAIL.',
          ],
        },
        {
          heading: 'Part 3: Insert, Delete, Stats & Advanced Manipulations (Q38 – Q46)',
          steps: [
            'Initialize {2, 5, 4, 1, 6, 8, 5} and insert user-given number m at index k.',
            'Initialize {2, 5, 4, 1, 6, 8, 5} and delete element stored at user-given index k.',
            'Initialize {2, 5, 4, 1, 6, 8, 5} and delete user-given element p.',
            'Take N elements and store only duplicate elements (appearing more than once) in another array (each once).',
            'Take 100 elements and compute Mean, Median, and Mode.',
            'Take 50 integers; sort first half (0..24) ascending and second half (25..49) descending.',
            'Take an array of size N, reverse it, and store in a second array.',
            'Take an array of size N and reverse it in-place without using a second array.',
            'Take N integers and print all Twin Prime pairs (both prime and differing by 2) that exist in the array.',
          ],
        },
      ],
    },
  ],
};