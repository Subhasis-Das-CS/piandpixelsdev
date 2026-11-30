export const nestedLoopsPatternsTopic = {
  id: 'c9-nested-loops-patterns',
  title: 'Nested Loops, Patterns & Nested-Loop Programming',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: FUNDAMENTALS, DEPENDENT VS INDEPENDENT & LABELLING
    // =========================================================================
    {
      id: 'c9-nested-fundamentals-labelling',
      title: '1. Structure, Execution Count, Dependent vs Independent & Labelling',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'What is a Nested Loop?',
          paragraphs: [
            'A nested loop is a loop placed completely inside the body of another loop ("a loop inside a loop"). The enclosing loop is called the Outer Loop, and the enclosed loop is called the Inner Loop.',
            'Golden Execution Rule: For EVERY SINGLE iteration of the outer loop, the inner loop starts fresh from its initialization and runs through ALL of its iterations from start to end (unless interrupted by a jump statement).',
          ],
          codeTitle: 'Common Nested Loop Combinations (for, while, do-while)',
          code: `// 1. for inside for (Most common in ICSE patterns & ranges)
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= m; j++) {
        // Inner body
    }
}

// 2. while inside while
int i = 1;
while (i <= n) {
    int j = 1; // MUST reset j inside outer loop!
    while (j <= m) {
        // Inner body
        j++;
    }
    i++;
}

// 3. while inside for (e.g., extracting digits of every number i in a range)
for (int num = 1; num <= 500; num++) {
    int temp = num;
    while (temp > 0) {
        int d = temp % 10;
        temp /= 10;
    }
}`,
          callout: {
            type: 'warning',
            title: 'Two Classic Beginner Bugs in Nested Loops',
            text: '(1) Never reuse the same control variable name (e.g., i) in both outer and inner loops — Java throws a compile-time "variable i is already defined" error.\n(2) In nested while / do-while loops, ALWAYS initialize the inner counter (int j = 1;) INSIDE the outer loop — initializing j before the outer loop makes the inner loop run only during the 1st outer iteration!',
          },
        },
        {
          heading: 'Execution Count Property',
          bullets: [
            'Independent Nested Loops: If the outer loop runs n times and the inner loop runs a fixed m times, the inner body executes exactly n × m times.',
            'Example: Outer loop i = 1..3 (3 times) + Inner loop j = 1..4 (4 times) → System.out.println("HI"); runs 3 × 4 = 12 times.',
            'Dependent Triangular Loop: If outer runs i = 1..n and inner runs j = 1..i, total inner executions = 1 + 2 + 3 + ... + n = n × (n + 1) / 2 (e.g., for n = 5 → 15 executions).',
          ],
        },
        {
          heading: 'Dependent vs Independent Nested Loops (From Class Notes)',
          table: {
            headers: ['Type', 'Definition', 'Examples'],
            rows: [
              [
                'Dependent Nested Loop',
                'The inner loop’s start value, end condition, or update step DEPENDS on the outer loop’s control variable (i).',
                '1) for (int j = 1; j <= i; j++)\n2) for (int j = i; j <= 5; j++)\n3) for (int j = 1; j <= 5; j += i)',
              ],
              [
                'Independent Nested Loop',
                'Both outer and inner loops run for fixed counts — the inner loop does NOT depend on the outer loop’s control variable.',
                '1) for (int i = 1; i <= 5; i++) { for (int j = 1; j <= 4; j++) ... }\n2) for (int i = 1; i <= 5; i++) { for (int j = 1; j <= 5; j += 3) ... }\n3) for (int i = 1; i <= 5; i++) { for (int j = 2; j <= 5; j++) ... }',
              ],
            ],
          },
        },
        {
          heading: 'Labelling of Loops (Controlling Outer Loops From Inside Inner Loops)',
          paragraphs: [
            'Without a label, break and continue affect ONLY the innermost loop in which they are written. Java allows attaching an identifier label (followed by a colon :) directly before a loop so you can break or continue an outer loop from inside an inner loop.',
          ],
          codeTitle: 'Labelled break vs Labelled continue vs Unlabelled break',
          code: `// Syntax: LabelName: for (...) { ... }

// Example 1: break outerloop; (Terminates BOTH inner and outer loops at j == 5)
outerloop:
for (int i = 1; i <= 5; i++) {
    innerloop:
    for (int j = 1; j <= 5; j++) {
        if (j == 5) {
            break outerloop;
        }
        System.out.print(j);
    }
}
// Output 1: 1234

System.out.println();

// Example 2: continue outerloop; (Skips rest of inner loop & jumps to next i)
outerloop:
for (int i = 1; i <= 5; i++) {
    innerloop:
    for (int j = 1; j <= 5; j++) {
        if (j == 5) {
            continue outerloop;
        }
        System.out.print(j);
    }
}
// Output 2: 12341234123412341234`,
          output: `1234
12341234123412341234`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: SYMBOL & STAR PATTERNS (INCLUDING INDEX MAP METHOD)
    // =========================================================================
    {
      id: 'c9-nested-symbol-patterns',
      title: '2. Symbol & Star Patterns (Independent, Dependent, Mixed & Index Map Method)',
      readTime: '14 min read',
      blocks: [
        {
          heading: '1. Independent Loop Symbol Patterns (Rectangles & Grids)',
          steps: [
            'Count the number of rows (R) and run the outer loop (i) R times.',
            'Count the number of columns (C) per row and run the inner loop (j) C times.',
            'Print the symbol inside the inner loop using System.out.print() (NO line break).',
            'Move to the next line in the outer loop using System.out.println().',
          ],
          codeTitle: 'Independent Symbol Grids (Constant, Alternating Columns & Alternating Rows)',
          code: `// 1. Solid 4 x 5 Star Rectangle
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= 5; j++) System.out.print("* ");
    System.out.println();
}

// 2. Column-Alternating Pattern (Worksheet Q1: A B A B A  /  * # * # *)
//    Depends on j (column index): odd j -> 'A', even j -> 'B'
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= 5; j++) {
        System.out.print((j % 2 == 1) ? "A " : "B ");
    }
    System.out.println();
}

// 3. Row-Alternating Pattern (Worksheet Q1: * * * * * / @ @ @ @ @)
//    Depends on i (row index): odd i -> '*', even i -> '@'
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= 5; j++) {
        System.out.print((i % 2 == 1) ? "* " : "@ ");
    }
    System.out.println();
}`,
        },
        {
          heading: '2. Dependent Loop Symbol Patterns (Your 5-Step Recipe)',
          steps: [
            'Count the number of symbols on each line and write down that sequence (e.g., 1, 2, 3, 4, 5  or  1, 3, 5, 7  or  9, 7, 5, 3, 1).',
            'Turn that sequence into the outer loop (control variable i).',
            'Write an inner loop (j = 1 to i) that runs exactly i times.',
            'Print the symbol inside the inner loop without changing the line (using j % 2 for column alternation or i % 2 for row alternation).',
            'Call System.out.println(); in the outer loop to move to the next row.',
          ],
          codeTitle: 'Core Dependent Symbol Patterns (From Class Notes & Homework)',
          code: `// Example 1: Standard Right Triangle (1, 2, 3, 4, 5)
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) System.out.print("* ");
    System.out.println();
}

// Example 2: Odd-Count Triangle (1, 3, 5, 7)
for (int i = 1; i <= 7; i += 2) {
    for (int j = 1; j <= i; j++) System.out.print("* ");
    System.out.println();
}

// Example 3 (Depends on j): * / * # / * # * / * # * # / * # * # *
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print((j % 2 == 0) ? "# " : "* ");
    }
    System.out.println();
}

// Example 3.1 (Depends on i): * / # # / * * * / # # # # / * * * * *
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print((i % 2 == 0) ? "# " : "* ");
    }
    System.out.println();
}`,
        },
        {
          heading: '3. Mixed Dependent Patterns (Two Inner Loops: Spaces + Symbols / Pyramids / Diamonds)',
          paragraphs: [
            'Whenever a row has TWO distinct horizontal zones — such as leading spaces followed by stars, or @ symbols followed by # symbols (like Worksheet Section 3) — place TWO sequential inner loops inside the same outer loop! The first inner loop prints the left part (spaces or first symbol), and the second inner loop prints the right part.',
          ],
          codeTitle: 'Right-Aligned Triangle, Centered Pyramid, Diamond & Mixed @/# Grid',
          code: `// 1. Mixed Dependent Split (@ decreasing 5..1, # increasing 1..5)
//    @ @ @ @ @ #
//    @ @ @ @ # #
//    @ @ @ # # #
//    @ @ # # # #
//    @ # # # # #
for (int i = 1; i <= 5; i++) {
    for (int s = 1; s <= 6 - i; s++) System.out.print("@ ");
    for (int j = 1; j <= i; j++)     System.out.print("# ");
    System.out.println();
}

// 2. Centered Star Pyramid (n = 5 rows -> spaces: n - i, stars: 2*i - 1)
int n = 5;
for (int i = 1; i <= n; i++) {
    for (int s = 1; s <= n - i; s++)     System.out.print("  ");
    for (int j = 1; j <= 2 * i - 1; j++) System.out.print("* ");
    System.out.println();
}

// 3. Full Diamond Pattern (Upper pyramid 1..n + Lower inverted pyramid n-1..1)
for (int i = 1; i <= n; i++) {
    for (int s = 1; s <= n - i; s++)     System.out.print("  ");
    for (int j = 1; j <= 2 * i - 1; j++) System.out.print("* ");
    System.out.println();
}
for (int i = n - 1; i >= 1; i--) {
    for (int s = 1; s <= n - i; s++)     System.out.print("  ");
    for (int j = 1; j <= 2 * i - 1; j++) System.out.print("* ");
    System.out.println();
}`,
        },
        {
          heading: '4. The Index Map Method (Hollow Shapes, X, +, Z & Custom Grids)',
          paragraphs: [
            'From your Symbol Pattern Worksheet (Section 4): Instead of counting spaces manually, imagine the entire pattern as an R × C coordinate grid of (i, j) cells (1-indexed from 1..N). Write ONE independent nested loop over all (i, j) cells and use an if-condition on (i, j) to decide whether to print a symbol or a space!',
          ],
          table: {
            headers: ['Shape (N × N Grid, i & j from 1 to N)', 'Exact Index Map Condition (Print * if true, else space)'],
            rows: [
              ['Hollow Square (Border Only)', 'i == 1 || i == N || j == 1 || j == N'],
              ['X Pattern (Both Diagonals)', 'i == j || i + j == N + 1'],
              ['Hollow Box with Both Diagonals', 'i == 1 || i == N || j == 1 || j == N || i == j || i + j == N + 1'],
              ['Plus (+) Pattern (Odd N, mid = N/2 + 1)', 'i == (N / 2 + 1) || j == (N / 2 + 1)'],
              ['Hollow Right Triangle (Left)', 'j == 1 || i == N || i == j'],
              ['Z Pattern', 'i == 1 || i == N || i + j == N + 1'],
              ['Checkerboard (* and #)', 'if ((i + j) % 2 == 0) print("* ") else print("# ")'],
            ],
          },
          codeTitle: 'IndexMapPatterns.java (Hollow Square, X Pattern & Checkerboard)',
          code: `class IndexMapPatterns {
    public static void main(String[] args) {
        int N = 5;

        // 1. Hollow Square using Index Map
        System.out.println("--- Hollow Square ---");
        for (int i = 1; i <= N; i++) {
            for (int j = 1; j <= N; j++) {
                if (i == 1 || i == N || j == 1 || j == N) System.out.print("* ");
                else System.out.print("  ");
            }
            System.out.println();
        }

        // 2. X Pattern using Index Map
        System.out.println("--- X Pattern ---");
        for (int i = 1; i <= N; i++) {
            for (int j = 1; j <= N; j++) {
                if (i == j || i + j == N + 1) System.out.print("* ");
                else System.out.print("  ");
            }
            System.out.println();
        }

        // 3. Two-Row Band / Half-Split Grid (Worksheet Sec 4: top rows *, bottom rows #)
        System.out.println("--- Split Grid ---");
        for (int i = 1; i <= 4; i++) {
            for (int j = 1; j <= 6; j++) {
                if (i <= 2) System.out.print("* ");
                else System.out.print("# ");
            }
            System.out.println();
        }
    }
}`,
          output: `--- Hollow Square ---
* * * * * 
*       * 
*       * 
*       * 
* * * * * 
--- X Pattern ---
*       * 
  *   *   
    *     
  *   *   
*       * 
--- Split Grid ---
* * * * * * 
* * * * * * 
# # # # # # 
# # # # # # `,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: NUMBER & CHARACTER PATTERNS (ALL TYPES + FLOYD & PASCAL)
    // =========================================================================
    {
      id: 'c9-nested-number-char-patterns',
      title: '3. Number & Character Patterns (All 4 Dependent Types, Floyd’s, Pascal’s & Alphabets)',
      readTime: '14 min read',
      blocks: [
        {
          heading: 'Dependent Number Patterns — All 4 Types (From Class Notes)',
          table: {
            headers: ['Pattern Type', 'How to Identify It', 'Core Strategy'],
            rows: [
              ['Type 1: One Side Constant, One Side Variable', 'Every row either starts at the same number (e.g., 1) OR ends at the same number (e.g., 1 or 5), while the other end changes.', 'Outer loop defines the variable end (i); inner loop j runs from left bound to right bound; print j.'],
              ['Type 2: Both Sides Variable', 'BOTH the starting number AND the ending number change on every row (e.g., 1 / 2 3 / 3 4 5 / 4 5 6 7).', 'Run TWO parallel variables (i and k) in the outer loop header; inner loop j runs from i to k; print j.'],
              ['Type 3: Printing Same Elements per Row', 'Every number within a single row is identical (e.g., 1 / 2 2 / 3 3 3 / 4 4 4 4 / 5 5 5 5 5).', 'Shape like a symbol pattern; declare n = 1 before loops; print n inside inner loop; update n++ in OUTER loop.'],
              ['Type 4: Printing Consecutive Elements (Floyd’s Triangle)', 'Numbers keep incrementing across cells continuously without resetting on new lines (1 / 2 3 / 4 5 6 / 7 8 9 10).', 'Shape like a symbol pattern; declare n = 1 before loops; print n and update n++ inside INNER loop!'],
            ],
          },
          codeTitle: 'All 4 Dependent Number Pattern Types in Java',
          code: `// TYPE 1A (Right Side Variable): 1 / 1 2 / 1 2 3 / 1 2 3 4 / 1 2 3 4 5
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) System.out.print(j + " ");
    System.out.println();
}

// TYPE 1B (Left Side Variable): 5 4 3 2 1 / 4 3 2 1 / 3 2 1 / 2 1 / 1
for (int i = 5; i >= 1; i--) {
    for (int j = i; j >= 1; j--) System.out.print(j + " ");
    System.out.println();
}

// TYPE 2 (Both Sides Variable — Parallel Outer Variables i and k):
// 1 / 2 3 / 3 4 5 / 4 5 6 7
for (int i = 1, k = 1; i <= 4; i++, k += 2) {
    for (int j = i; j <= k; j++) System.out.print(j + " ");
    System.out.println();
}

// TYPE 3 (Same Elements per Row): 1 / 2 2 / 3 3 3 / 4 4 4 4 / 5 5 5 5 5
int n3 = 1;
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) System.out.print(n3 + " ");
    System.out.println();
    n3++; // Updated in OUTER loop
}

// TYPE 4A (Floyd's Triangle — 5 rows: 1 to 15)
int n4 = 1;
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(n4 + " ");
        n4++; // Updated in INNER loop
    }
    System.out.println();
}

// TYPE 4B (Reversed Floyd's Triangle — From Test on Patterns Q4: 15 down to 1)
int rf = 15;
for (int i = 5; i >= 1; i--) {
    for (int j = 1; j <= i; j++) {
        System.out.print(rf + " ");
        rf--;
    }
    System.out.println();
}`,
        },
        {
          heading: 'Independent Number Patterns (Fixed R × C Grids)',
          codeTitle: 'Type 1 (Same Series per Row) & Type 2 (Same Value per Row)',
          code: `// Independent Type 1: 1 2 3 4 5 printed on 4 rows
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= 5; j++) System.out.print(j + " ");
    System.out.println();
}

// Independent Type 2: 11111 / 22222 / 33333 / 44444 / 55555
// Approach A (using i directly — cleanest!)
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= 5; j++) System.out.print(i + " ");
    System.out.println();
}`,
        },
        {
          heading: 'Bonus High-Scoring ICSE Patterns: Alphabet Triangles, Palindrome Pyramid & Pascal’s Triangle',
          codeTitle: 'Alphabet, Binary 0-1, Palindrome Pyramid & Pascal’s Triangle',
          code: `// 1. Alphabet Triangle (Type 1 with char): A / A B / A B C / A B C D / A B C D E
for (char i = 'A'; i <= 'E'; i++) {
    for (char j = 'A'; j <= i; j++) System.out.print(j + " ");
    System.out.println();
}

// 2. Continuous Alphabet Floyd's Triangle: A / B C / D E F / G H I J
char ch = 'A';
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(ch + " ");
        ch++;
    }
    System.out.println();
}

// 3. Binary Alternating Triangle: 1 / 0 1 / 1 0 1 / 0 1 0 1 / 1 0 1 0 1
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(((i + j) % 2 == 0) ? "1 " : "0 ");
    }
    System.out.println();
}

// 4. Palindromic Number Pyramid:
//        1
//      1 2 1
//    1 2 3 2 1
//  1 2 3 4 3 2 1
for (int i = 1; i <= 4; i++) {
    for (int s = 1; s <= 4 - i; s++) System.out.print("  ");
    for (int j = 1; j <= i; j++)     System.out.print(j + " ");
    for (int j = i - 1; j >= 1; j--) System.out.print(j + " ");
    System.out.println();
}

// 5. Pascal's Triangle (5 rows: 1 / 1 1 / 1 2 1 / 1 3 3 1 / 1 4 6 4 1)
for (int i = 1; i <= 5; i++) {
    int val = 1;
    for (int s = 1; s <= 5 - i; s++) System.out.print(" ");
    for (int j = 1; j <= i; j++) {
        System.out.print(val + " ");
        val = val * (i - j) / j;
    }
    System.out.println();
}`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: MATHEMATICAL NESTED SERIES (SIGMA & PI NOTATION)
    // =========================================================================
    {
      id: 'c9-nested-series-sigma-pi',
      title: '4. Mathematical Nested Series (Sigma Σ & Pi Π Notation to Nested Loops)',
      readTime: '12 min read',
      blocks: [
        {
          heading: 'Understanding Sigma (Σ) and Pi (Π) Notation (From Class Notes)',
          paragraphs: [
            'To convert complex multi-term series cleanly into nested loops, express each inner term and the outer sum using two standard mathematical symbols: Capital Sigma (Σ) for summation (+) and Capital Pi (Π) for product (×).',
          ],
          table: {
            headers: ['Symbol', 'Meaning', 'Accumulator Init', 'Examples & Java Single-Loop Equivalent'],
            rows: [
              ['Σ (Capital Sigma)', 'Summation (adds terms from lower limit to upper limit)', 'int s = 0; (or double s = 0.0;)', 'Σ(i=1..n) i = 1+2+...+n  →  s += i;\nΣ(i=1..n) i² = 1²+2²+...+n²  →  s += i*i;\nΣ(i=1..n) 2i = 2+4+...+2n  →  s += 2*i;\nΣ(i=1..n) (2i-1) = 1+3+...+(2n-1)  →  s += 2*i - 1;'],
              ['Π (Capital Pi)', 'Product (multiplies terms from lower limit to upper limit)', 'int p = 1; (or long p = 1;)', 'Π(i=1..n) i = 1×2×...×n = n!  →  p *= i;\nΠ(i=1..n) 2i = 2×4×...×2n  →  p *= 2*i;'],
            ],
          },
        },
        {
          heading: '5-Step Method to Convert Any Nested Series Into Code',
          steps: [
            'Look at the operator INSIDE each bracketed term: "+" means inner loop is a Sum (s1 = 0, s1 += j); "×" (or factorial !) means inner loop is a Product (p = 1, p *= j).',
            'Identify the lower limit (usually constant, like 1) and the upper limit (varies from term to term → call it i).',
            'Observe the range of i across all terms (e.g., 1 to n, or 2 to n) — that becomes your OUTER loop.',
            'Reset the inner accumulator (s1 = 0 or p = 1) INSIDE the outer loop right before the inner loop starts!',
            'Combine the term into the outer sum s (use double and 1.0 / ... whenever there is division!).',
          ],
          callout: {
            type: 'warning',
            title: 'Critical Double-Division Rule for Fractional Nested Series!',
            text: 'In fractional series like S = 1/1 + 1/(1+2) + 1/(1+2+3) + ... or S = 1/1! + 1/2! + ... + 1/n!, NEVER write "int s = 0; int term = 1 / s1;" — integer division makes 1 / 3 = 0! Always use "double s = 0.0;" and "1.0 / s1" or "(double) s1 / p".',
          },
        },
        {
          heading: 'All 6 Classic Nested Series Solved (From Notes & Test on Patterns/Series)',
          codeTitle: 'NestedSeriesSuite.java',
          code: `class NestedSeriesSuite {
    public static void main(String[] args) {
        int n = 5;
        double x = 2.0;

        // Series 1: S = 1 + (1+2) + (1+2+3) + ... + (1+2+...+n)  [Σ(i=1..n) Σ(j=1..i) j]
        int s1 = 0;
        for (int i = 1; i <= n; i++) {
            int innerSum = 0;
            for (int j = 1; j <= i; j++) innerSum += j;
            s1 += innerSum;
        }
        System.out.println("Series 1 = " + s1); // 35

        // Series 2: S = (1*2) + (1*2*3) + ... + (1*2*...*n)  [Σ(i=2..n) Π(j=1..i) j]
        long s2 = 0;
        for (int i = 2; i <= n; i++) {
            long p = 1;
            for (int j = 1; j <= i; j++) p *= j;
            s2 += p;
        }
        System.out.println("Series 2 = " + s2); // 2 + 6 + 24 + 120 = 152

        // Series 3: S = 1/1 + 1/(1+2) + 1/(1+2+3) + ... + 1/(1+2+...+n)
        double s3 = 0.0;
        for (int i = 1; i <= n; i++) {
            int innerSum = 0;
            for (int j = 1; j <= i; j++) innerSum += j;
            s3 += 1.0 / innerSum;
        }
        System.out.println("Series 3 = " + s3);

        // Series 4: S = 1/1! + 1/2! + 1/3! + ... + 1/n!
        double s4 = 0.0;
        for (int i = 1; i <= n; i++) {
            long p = 1;
            for (int j = 1; j <= i; j++) p *= j;
            s4 += 1.0 / p;
        }
        System.out.println("Series 4 = " + s4);

        // Series 5: S = 1/1 + (1+2)/(1*2) + (1+2+3)/(1*2*3) + ... + (1+..+n)/(1*..*n)
        double s5 = 0.0;
        for (int i = 1; i <= n; i++) {
            int innerSum = 0;
            long p = 1;
            for (int j = 1; j <= i; j++) {
                innerSum += j;
                p *= j;
            }
            s5 += (double) innerSum / p;
        }
        System.out.println("Series 5 = " + s5);

        // Series 6 (From Test on Patterns Q6-b): S = x/2! + x^2/3! + x^3/4! + ... + x^n/(n+1)!
        double s6 = 0.0;
        for (int i = 1; i <= n; i++) {
            long fact = 1;
            for (int j = 1; j <= i + 1; j++) fact *= j;
            s6 += Math.pow(x, i) / fact;
        }
        System.out.println("Series 6 = " + s6);
    }
}`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: NESTED LOOP PROGRAMMING (ALGORITHMS, RANGES & APPLICATIONS)
    // =========================================================================
    {
      id: 'c9-nested-loop-programming',
      title: '5. Nested Loop Programming (Ranges, Primes, Special Numbers, Tables & Triplets)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Beyond Patterns: Where Real Programs Use Nested Loops',
          paragraphs: [
            'Nested loops are not just for printing stars and triangles! In real programming and ICSE exams, whenever you need to run a loop-based test (like Prime check, Perfect check, Armstrong check, Factorial, or Digit Frequency) across EVERY number in a range [a, b] — or check all pairs/triplets of numbers — you naturally get a nested loop: the outer loop iterates over candidates, and the inner loop tests each candidate.',
          ],
          callout: {
            type: 'tip',
            title: 'The #1 Rule of Range-Based Nested Loop Programs',
            text: 'Whenever you put a counter or accumulator (like factors = 0, sum = 0, rev = 0, fact = 1) inside an outer range loop, ALWAYS reset it INSIDE the outer loop before the inner loop starts — otherwise values from the previous number bleed into the next number!',
          },
        },
        {
          heading: 'Programs 1 & 2: Primes in Range [a, b] (Sum & Count) + Twin Prime Pairs',
          paragraphs: [
            'Program 1 (From Test on Loops Class 9 Q3): Accept two integers a and b; print all prime numbers between a and b (both inclusive), along with their count and sum.\nProgram 2 (Bonus ICSE Favourite): Print all Twin Prime pairs (two prime numbers differing by 2, such as (3, 5), (5, 7), (11, 13)) in [a, b].',
          ],
          qa: [
            {
              question: 'Show Complete Solutions: Primes in [a, b] & Twin Primes in [a, b]',
              answer: 'Outer loop walks num from start to end; inner loop counts factors of num. Notice we reset factors = 0 inside the outer loop every time!',
              code: `import java.util.Scanner;

// Program 1: Print, Count & Sum All Prime Numbers Between a and b (Inclusive)
class PrimesInRange {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter range a and b: ");
        int a = sc.nextInt(), b = sc.nextInt();

        int start = Math.min(a, b), end = Math.max(a, b);
        int sum = 0, count = 0;

        System.out.print("Primes: ");
        for (int num = start; num <= end; num++) {
            int factors = 0; // Reset for EVERY candidate num!
            for (int i = 1; i <= num; i++) {
                if (num % i == 0) factors++;
            }
            if (factors == 2) {
                System.out.print(num + " ");
                sum += num;
                count++;
            }
        }
        System.out.println("\\nCount = " + count + ", Sum = " + sum);
    }
}

// Program 2: Twin Prime Pairs in Range [a, b] (using previous-prime tracking)
class TwinPrimesInRange {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter range a and b: ");
        int a = sc.nextInt(), b = sc.nextInt();

        int prevPrime = -1;
        System.out.println("Twin Prime Pairs:");
        for (int num = Math.max(2, a); num <= b; num++) {
            int factors = 0;
            for (int i = 1; i <= num; i++) {
                if (num % i == 0) factors++;
            }
            if (factors == 2) {
                if (prevPrime != -1 && num - prevPrime == 2) {
                    System.out.println("(" + prevPrime + ", " + num + ")");
                }
                prevPrime = num;
            }
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 3 & 4: Perfect Numbers (1–1000) & Armstrong / Prime-Palindrome Numbers in a Range',
          paragraphs: [
            'Program 3: Print all Perfect Numbers between 1 and 1000 (sum of proper divisors == number → 6, 28, 496).\nProgram 4: Print all Armstrong Numbers (1–1000) and all Prime-Palindrome Numbers (10–1000) using nested for + while loops.',
          ],
          qa: [
            {
              question: 'Show Complete Solutions: Perfect Numbers, Armstrong & Prime-Palindromes in Range',
              answer: 'Shows combining a for outer loop with an inner for loop (divisors) or an inner while loop (digit extraction).',
              code: `// Program 3: All Perfect Numbers from 1 to 1000
class PerfectInRange {
    public static void main(String[] args) {
        System.out.print("Perfect Numbers (1..1000): ");
        for (int num = 1; num <= 1000; num++) {
            int sum = 0;
            for (int i = 1; i <= num / 2; i++) {
                if (num % i == 0) sum += i;
            }
            if (sum == num) System.out.print(num + " "); // 6 28 496
        }
        System.out.println();
    }
}

// Program 4: Prime-Palindrome Numbers between 10 and 1000
class PrimePalindromeRange {
    public static void main(String[] args) {
        System.out.print("Prime-Palindromes (10..1000): ");
        for (int num = 10; num <= 1000; num++) {
            // Inner Loop 1: Reverse digits using while
            int temp = num, rev = 0;
            while (temp > 0) {
                rev = rev * 10 + (temp % 10);
                temp /= 10;
            }
            if (rev != num) continue; // Skip non-palindromes immediately!

            // Inner Loop 2: Check primality only for palindromes
            int factors = 0;
            for (int i = 1; i <= num; i++) {
                if (num % i == 0) factors++;
            }
            if (factors == 2) System.out.print(num + " ");
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 5 & 6: Krishnamurthy (Special) Numbers in Range & Digit Frequency (No Arrays!)',
          paragraphs: [
            'Program 5 (3-Level Nested Loop!): Find all Special / Krishnamurthy Numbers between 1 and 50000 (where sum of factorials of digits == number, e.g., 1, 2, 145, 40585).\nProgram 6 (Clever Class 9 Technique): Input a positive integer (e.g., 2425024) and print the frequency of EVERY digit 0–9 WITHOUT using arrays — outer loop checks each digit d from 0 to 9, inner while loop scans the number’s digits!',
          ],
          qa: [
            {
              question: 'Show Complete Solutions: Krishnamurthy Range & Array-Free Digit Frequency',
              answer: 'Notice how clean the array-free digit frequency algorithm is: outer loop d = 0..9 guarantees output is automatically sorted from 0 to 9!',
              code: `import java.util.Scanner;

// Program 5: Krishnamurthy (Special) Numbers from 1 to 50000 (3-level nested loop)
class KrishnamurthyRange {
    public static void main(String[] args) {
        System.out.print("Special/Krishnamurthy Numbers (1..50000): ");
        for (int num = 1; num <= 50000; num++) {
            int temp = num, sum = 0;
            while (temp > 0) {
                int d = temp % 10;
                int fact = 1;
                for (int i = 1; i <= d; i++) fact *= i; // Innermost factorial loop
                sum += fact;
                temp /= 10;
            }
            if (sum == num) System.out.print(num + " "); // 1 2 145 40585
        }
        System.out.println();
    }
}

// Program 6: Frequency of Each Digit (0-9) in a Number WITHOUT Arrays
class DigitFrequencyNested {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        long num = sc.nextLong();

        System.out.println("Digit\\tFrequency");
        for (int d = 0; d <= 9; d++) {
            long temp = num;
            int count = 0;
            if (num == 0 && d == 0) count = 1;
            while (temp > 0) {
                if (temp % 10 == d) count++;
                temp /= 10;
            }
            if (count > 0) System.out.println(d + "\\t" + count);
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 7 & 8: Multiplication Tables Grid, Factor Table & Pythagorean Triplets',
          paragraphs: [
            'Program 7: Accept a and b and print multiplication tables from a to b (1 to 10 each).\nProgram 8: Accept N and print all Pythagorean Triplets (a, b, c) satisfying a² + b² = c² with 1 <= a < b < c <= N (e.g., (3, 4, 5), (5, 12, 13), (6, 8, 10)).',
          ],
          qa: [
            {
              question: 'Show Complete Solutions: Multiplication Tables Grid & Pythagorean Triplets',
              answer: 'For Pythagorean Triplets, looping b from a + 1 avoids duplicate permutations like (3,4,5) and (4,3,5)!',
              code: `import java.util.Scanner;

// Program 7: Multiplication Tables from a to b
class MultiplicationTables {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter starting table a and ending table b: ");
        int a = sc.nextInt(), b = sc.nextInt();

        for (int num = a; num <= b; num++) {
            System.out.println("--- Table of " + num + " ---");
            for (int i = 1; i <= 10; i++) {
                System.out.println(num + " x " + i + " = " + (num * i));
            }
        }
    }
}

// Program 8: Pythagorean Triplets (a^2 + b^2 == c^2) up to N
class PythagoreanTriplets {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter upper limit N: ");
        int N = sc.nextInt();

        System.out.println("Pythagorean Triplets up to " + N + ":");
        for (int a = 1; a <= N; a++) {
            for (int b = a + 1; b <= N; b++) {
                int sumSq = a * a + b * b;
                int c = (int) Math.sqrt(sumSq);
                if (c <= N && c * c == sumSq) {
                    System.out.println("(" + a + ", " + b + ", " + c + ")");
                }
            }
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 9: First N Prime Numbers & Composite Numbers Menu (ICSE Section B Format)',
          paragraphs: [
            'Write a menu-driven program using switch-case and nested loops to:\n(1) Print the FIRST N Prime numbers (e.g., N = 6 → 2, 3, 5, 7, 11, 13 — uses an outer while loop until count == N!).\n(2) Input a and b and print all Composite numbers (integers > 1 with more than 2 factors) between a and b along with their factors.',
          ],
          qa: [
            {
              question: 'Show Complete Solution for Menu-Driven First N Primes / Composite Factors',
              answer: 'Choice 1 shows why outer while + inner for is essential when you want a specific COUNT of matches rather than a fixed upper limit.',
              code: `import java.util.Scanner;

class PrimeCompositeMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Print first N Prime numbers");
        System.out.println("2. Print Composite numbers & their factors in range [a, b]");
        System.out.print("Enter choice (1 or 2): ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                System.out.print("Enter N: ");
                int n = sc.nextInt();
                int found = 0, num = 2;
                System.out.print("First " + n + " primes: ");
                while (found < n) {
                    int factors = 0;
                    for (int i = 1; i <= num; i++) if (num % i == 0) factors++;
                    if (factors == 2) {
                        System.out.print(num + " ");
                        found++;
                    }
                    num++;
                }
                System.out.println();
                break;

            case 2:
                System.out.print("Enter a and b: ");
                int a = sc.nextInt(), b = sc.nextInt();
                for (int x = Math.max(4, a); x <= b; x++) {
                    int factors = 0;
                    for (int i = 1; i <= x; i++) if (x % i == 0) factors++;
                    if (factors > 2) {
                        System.out.print(x + " -> Factors: ");
                        for (int i = 1; i <= x; i++) if (x % i == 0) System.out.print(i + " ");
                        System.out.println();
                    }
                }
                break;

            default:
                System.out.println("Invalid Choice!");
        }
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE MCQ BANK & THEORY Q&A (16 MCQS + THEORY)
    // =========================================================================
    {
      id: 'c9-nested-mcqs-theory',
      title: '6. Complete MCQ Bank & Theory Q&A (16 Board Questions)',
      readTime: '14 min read',
      blocks: [
        {
          heading: 'Part A: 12 Targeted Nested-Loop MCQs',
          qa: [
            {
              question: 'MCQ 1. How many times will the inner println execute?\nfor (int i = 1; i <= 3; i++) { for (int j = 1; j <= 2; j++) { System.out.println("Hello"); } }\nA. 3   B. 2   C. 5   D. 6',
              answer: 'Correct Option: D. 6 (3 × 2 = 6).',
            },
            {
              question: 'MCQ 2. What is the output?\nfor (int i = 1; i <= 3; i++) { for (int j = 1; j <= i; j++) System.out.print("*"); System.out.println(); }\nA. * / ** / ***   B. *** / ** / *   C. *** / *** / ***   D. Compiler error',
              answer: 'Correct Option: A. Right-angled triangle (* on row 1, ** on row 2, *** on row 3).',
            },
            {
              question: 'MCQ 3. Which statement is used to terminate an OUTER loop directly from inside an INNER loop?\nA. break;   B. labelled break (e.g., break outer;);   C. continue;   D. exit;',
              answer: 'Correct Option: B. Labelled break (e.g., break outer;).',
            },
            {
              question: 'MCQ 4. How many times does the inner body execute in:\nfor (int i = 1; i <= 4; i++) { for (int j = 1; j <= i; j++) { /* body */ } }\nA. 16   B. 8   C. 10   D. 12',
              answer: 'Correct Option: C. 10 (1 + 2 + 3 + 4 = 10; formula n(n + 1)/2 = 4 × 5 / 2 = 10).',
            },
            {
              question: 'MCQ 5. If an inner loop depends on the outer loop’s control variable (e.g., j <= i), it is called a:\nA. Fixed nested loop   B. Dependent nested loop   C. Independent nested loop   D. Infinite loop',
              answer: 'Correct Option: B. Dependent nested loop.',
            },
            {
              question: 'MCQ 6. What happens if an unlabelled "break;" is executed inside an inner loop?\nA. Both outer and inner loops terminate   B. Only the inner loop terminates; outer loop continues normally   C. Program exits completely   D. Compile-time error',
              answer: 'Correct Option: B. Only the inner loop terminates; control returns to the remaining statements of the outer loop.',
            },
            {
              question: 'MCQ 7. In Floyd’s Triangle (1 / 2 3 / 4 5 6 / 7 8 9 10), where is the counter variable n++ updated?\nA. Outside both loops   B. In the outer loop only   C. Inside the inner loop   D. In the main() header',
              answer: 'Correct Option: C. Inside the inner loop (so numbers increment continuously on every print).',
            },
            {
              question: 'MCQ 8. In the pattern 1 / 2 2 / 3 3 3 / 4 4 4 4, using a third variable n = 1, where must n++ be updated?\nA. Inside the inner loop   B. In the outer loop (after the inner loop finishes)   C. Before the outer loop   D. Inside an if statement',
              answer: 'Correct Option: B. In the outer loop (so the value changes only when the row changes).',
            },
            {
              question: 'MCQ 9. Which condition represents the X-pattern (both diagonals) in an N × N 1-indexed Index Map grid (i, j from 1 to N)?\nA. i == j && i + j == N   B. i == j || i + j == N + 1   C. i == 1 || j == N   D. i + j == N - 1',
              answer: 'Correct Option: B. i == j || i + j == N + 1. (Note: for 0-indexed arrays 0..N-1 it is i + j == N - 1; for 1-indexed patterns 1..N it is i + j == N + 1!)',
            },
            {
              question: 'MCQ 10. How many times does "Hi" print?\nfor (int i = 1; i <= 3; i++) { for (int j = 5; j >= 2; j--) System.out.println("Hi"); }\nA. 9   B. 12   C. 15   D. 7',
              answer: 'Correct Option: B. 12. Outer runs 3 times; inner j takes 5, 4, 3, 2 (4 times) → 3 × 4 = 12.',
            },
            {
              question: 'MCQ 11. What is the mathematical symbol Π (Capital Pi) used for in nested series?\nA. Addition of terms   B. Division of terms   C. Product (multiplication) of terms   D. Modulus',
              answer: 'Correct Option: C. Product (multiplication) of terms.',
            },
            {
              question: 'MCQ 12. What happens if you write: for (int i = 1; i <= 3; i++) { for (int i = 1; i <= 3; i++) System.out.print(i); }\nA. Prints 123 three times   B. Infinite loop   C. Compile-time error (duplicate local variable i)   D. Prints nothing',
              answer: 'Correct Option: C. Compile-time error — local variable i is already declared in the enclosing scope.',
            },
          ],
        },
        {
          heading: 'Part B: Essential Theory Q&A (From Exam On For Loop & Class Notes)',
          qa: [
            {
              question: '1. Differentiate between Nested Loop and Non-Nested Loop.',
              answer: 'A Non-Nested loop is a single standalone loop executing a block of statements repeatedly. A Nested loop consists of one loop (inner loop) placed completely inside the body of another loop (outer loop), where the inner loop finishes all its iterations for each single iteration of the outer loop.',
            },
            {
              question: '2. Differentiate between Outer Loop and Inner Loop.',
              answer: 'The Outer loop controls the overarching repetition (for example, the rows of a pattern or the candidate numbers in a range). The Inner loop resides inside the outer loop’s body and completes its entire cycle for every single step of the outer loop (for example, printing columns within a row or testing divisors of a candidate number).',
            },
            {
              question: '3. Differentiate between Dependent and Independent Nested Loops with one example each.',
              answer: 'In a Dependent nested loop, the inner loop depends on the outer loop’s control variable (e.g., for (int i = 1; i <= 5; i++) for (int j = 1; j <= i; j++)). In an Independent nested loop, both loops run for fixed counts independent of each other (e.g., for (int i = 1; i <= 4; i++) for (int j = 1; j <= 5; j++)).',
            },
            {
              question: '4. What is the difference between break and labelled break (e.g., break outer;) in nested loops?',
              answer: 'Unlabelled break exits ONLY the innermost enclosing loop, letting the outer loop continue. Labelled break (break outer;) immediately exits the specified outer loop as well, terminating the entire nested structure.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: SOLVED OUTPUT & ERROR DRILLS (ALL 16 DRIVE SNIPPETS)
    // =========================================================================
    {
      id: 'c9-nested-output-drills',
      title: '7. Solved Output & Error Drills (All 16 Drive Nested-Loop Snippets)',
      readTime: '16 min read',
      blocks: [
        {
          heading: 'Set A: All 6 Nested Loop Snippets (From Snippets Class 9 Sheet)',
          qa: [
            {
              question: 'S1 (while inside for):\nfor (int i = 1; i <= 3; i++) {\n    int j = 1;\n    while (j <= 2) { System.out.print(i + " " + j + " "); j++; }\n}',
              answer: 'Outer i = 1, 2, 3; inner j = 1, 2 for each i (total 6 prints on one line):',
              code: `1 1 1 2 2 1 2 2 3 1 3 2 `,
            },
            {
              question: 'S2 (for inside while):\nint i = 1;\nwhile (i <= 2) {\n    for (int j = 1; j <= 2; j++) System.out.print(i + " " + j + " ");\n    i++;\n}',
              answer: 'Outer i = 1, 2; inner j = 1, 2 (4 prints on one line):',
              code: `1 1 1 2 2 1 2 2 `,
            },
            {
              question: 'S3 (do-while inside for):\nfor (int i = 1; i <= 2; i++) {\n    int j = 1;\n    do { System.out.print(i + " " + j + " "); j++; } while (j <= 2);\n}',
              answer: 'Identical output to S2 (total 4 inner iterations):',
              code: `1 1 1 2 2 1 2 2 `,
            },
            {
              question: 'S4 (do-while inside while):\nint i = 1;\nwhile (i <= 3) {\n    int j = 1;\n    do { System.out.print(i + " " + j + " "); j++; } while (j <= 3);\n    i++;\n}',
              answer: '3 × 3 = 9 pairs printed on one line:',
              code: `1 1 1 2 1 3 2 1 2 2 2 3 3 1 3 2 3 3 `,
            },
            {
              question: 'S5 (while inside while):\nint i = 1;\nwhile (i <= 2) {\n    int j = 1;\n    while (j <= 2) { System.out.print(i + " " + j + " "); j++; }\n    i++;\n}',
              answer: '2 × 2 = 4 pairs:',
              code: `1 1 1 2 2 1 2 2 `,
            },
            {
              question: 'S6 (Labelled outer — WITH & WITHOUT j++ trap!):\nouter:\nfor (int i = 2, k = 3; i <= 5; i++, k += 3) {\n    int j = 1;\n    while (j <= i) {\n        if (i == 3) break outer;\n        System.out.print(k + " ");\n        j++;\n    }\n    System.out.println();\n}',
              answer: '• With j++ inside while: When i = 2, k = 3, inner runs for j = 1 and j = 2 printing "3 3 ", then newline. Next iteration i = 3, k = 6 enters while (1 <= 3), hits "if (i == 3) break outer;" and immediately exits BOTH loops!\n• Exam Trap Note: If j++ is forgotten inside while(j <= i), j stays 1 forever at i = 2, causing an INFINITE LOOP printing "3 3 3 3 ..."!',
              code: `3 3 `,
            },
          ],
        },
        {
          heading: 'Set B: All 5 Nested Loop Snippets (From Test on Loops Class 9)',
          qa: [
            {
              question: 'T-Q4:\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 2; j++) System.out.print(i + "" + j + " ");\n    System.out.println("*");\n}',
              answer: 'Each row prints two ij pairs followed by * and a newline:',
              code: `11 12 *
21 22 *
31 32 *`,
            },
            {
              question: 'T-Q5:\nint i = 1;\nwhile (i <= 3) {\n    int j = 1;\n    while (j <= i) { System.out.print(j + " "); j++; }\n    i++;\n}',
              answer: 'Notice there is NO System.out.println() in the outer loop! Everything prints on ONE single line:',
              code: `1 1 2 1 2 3 `,
            },
            {
              question: 'T-Q8 (Unlabelled break in inner loop):\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (j == 2) break;\n        System.out.print(i + "" + j + " ");\n    }\n}',
              answer: 'Unlabelled break exits ONLY the inner loop when j == 2, so j = 1 prints for EVERY outer iteration (i = 1, 2, 3):',
              code: `11 21 31 `,
            },
            {
              question: 'T-Q9 (Labelled break outer):\nouter:\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (i == 2 && j == 2) break outer;\n        System.out.print(i + "" + j + " ");\n    }\n}',
              answer: 'Runs all of i = 1 (11, 12, 13), then i = 2 prints 21, and at (i = 2, j = 2) breaks out of BOTH loops:',
              code: `11 12 13 21 `,
            },
            {
              question: 'T-Q10 (Labelled continue outer):\nouter:\nfor (int i = 1; i <= 3; i++) {\n    for (int j = 1; j <= 3; j++) {\n        if (j == 2) continue outer;\n        System.out.print(i + "" + j + " ");\n    }\n}',
              answer: 'Whenever j == 2, skips the rest of the inner loop and jumps straight to the next outer i (same output as T-Q8 here because nothing follows the inner loop):',
              code: `11 21 31 `,
            },
          ],
        },
        {
          heading: 'Set C: 5 More Classic Nested Snippets (Word Pattern, Pair Grid & Error Traps)',
          qa: [
            {
              question: 'C1 (Loop Snippets Practice Set Q18):\nString word = "JAVA";\nfor (int i = 0; i < word.length(); i++) {\n    for (int j = 0; j <= i; j++) System.out.print(word.charAt(j));\n    System.out.println();\n}',
              answer: 'Builds prefix triangle of "JAVA":',
              code: `J
JA
JAV
JAVA`,
            },
            {
              question: 'C2 (Loop Snippets Answer Key Pattern):\nfor (int i = 1; i <= 5; i++) {\n    for (int j = i; j <= 5; j++) System.out.print(i + "" + j);\n    System.out.println();\n}',
              answer: 'Prints paired indices (i, j) for upper-triangle pairs j >= i:',
              code: `1112131415
22232425
333435
4445
55`,
            },
            {
              question: 'C3 (Find Output — Unreset Inner Counter Trap):\nint i = 1, j = 1;\nwhile (i <= 3) {\n    while (j <= 2) { System.out.print(i + "" + j + " "); j++; }\n    i++;\n}',
              answer: 'Because j = 1 is declared OUTSIDE the outer loop and never reset, j becomes 3 after i = 1 and the inner loop NEVER runs for i = 2 or i = 3! Output:',
              code: `11 12 `,
            },
            {
              question: 'C4 (Find Output — Inner Loop Modifying Outer Variable!):\nfor (int i = 1; i <= 5; i++) {\n    for (int j = 1; j <= 2; j++) {\n        System.out.print(i + " ");\n        i++;\n    }\n}',
              answer: 'Trace carefully! Start i=1: j=1 prints 1 (i→2), j=2 prints 2 (i→3); outer i++ makes i=4. Next i=4: j=1 prints 4 (i→5), j=2 prints 5 (i→6); outer i++ makes i=7 (loop stops). Output:',
              code: `1 2 4 5 `,
            },
            {
              question: 'C5 (Execution Count — Non-Unit Step):\nint count = 0;\nfor (int i = 10; i >= 1; i -= 3) {\n    for (int j = 1; j <= i; j += 2) count++;\n}\nSystem.out.println(count);',
              answer: 'i takes 10, 7, 4, 1.\n• i=10 → j: 1,3,5,7,9 (5)\n• i=7  → j: 1,3,5,7 (4)\n• i=4  → j: 1,3 (2)\n• i=1  → j: 1 (1)\nTotal count = 5 + 4 + 2 + 1 = 12.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 8: COMPLETE PATTERN WORKSHEET & EXAM SOLUTIONS (ALL DRIVE SHEETS)
    // =========================================================================
    {
      id: 'c9-nested-complete-worksheet',
      title: '8. Complete Pattern Exam & Homework Solutions (All Drive Worksheets)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Part A: Star Pattern Homework Sheet (All 7 Homework Patterns Solved)',
          bullets: [
            'Dependent HW 1: Stars increasing by +3 per row (1, 4, 7, 10 stars).',
            'Dependent HW 2: Stars decreasing by -3 per row (10, 7, 4, 1 stars).',
            'Dependent HW 3: Inverted triangle (5, 4, 3, 2, 1 stars).',
            'Dependent HW 4: Alternating * and # triangle using j % 2 even/odd logic.',
            'Independent HW 1: 4 × 4 star square.',
            'Independent HW 2: 4 × 5 column-alternating (* # * # *).',
            'Independent HW 3: 4 × 5 row-alternating (* * * * * / # # # # #).',
          ],
          qa: [
            {
              question: 'Show Complete Solutions for All 7 Star Homework Patterns',
              answer: 'Notice how cleanly the +3 and -3 dependent triangles work by changing only the outer loop step!',
              code: `// Dependent HW 1 (1, 4, 7, 10 stars)
for (int i = 1; i <= 10; i += 3) {
    for (int j = 1; j <= i; j++) System.out.print("*");
    System.out.println();
}

// Dependent HW 2 (10, 7, 4, 1 stars)
for (int i = 10; i >= 1; i -= 3) {
    for (int j = 1; j <= i; j++) System.out.print("*");
    System.out.println();
}

// Dependent HW 3 (5, 4, 3, 2, 1 stars)
for (int i = 5; i >= 1; i--) {
    for (int j = 1; j <= i; j++) System.out.print("*");
    System.out.println();
}

// Dependent HW 4 (* / * # / * # * / * # * # / * # * # *)
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) System.out.print((j % 2 == 1) ? "* " : "# ");
    System.out.println();
}

// Independent HW 1 (4 x 4 stars)
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= 4; j++) System.out.print("* ");
    System.out.println();
}

// Independent HW 2 (4 x 5: * # * # *)
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= 5; j++) System.out.print((j % 2 == 1) ? "* " : "# ");
    System.out.println();
}

// Independent HW 3 (4 x 5: row 1,3 -> * ; row 2,4 -> #)
for (int i = 1; i <= 4; i++) {
    for (int j = 1; j <= 5; j++) System.out.print((i % 2 == 1) ? "* " : "# ");
    System.out.println();
}`,
            },
          ],
        },
        {
          heading: 'Part B: Test on Patterns Q3 & Test on Loops Q5 (All 6 Exam Number Patterns)',
          codeTitle: 'Exam Number Patterns Preview',
          code: `(1) Odd Shrinking     (2) 1..5 Shrinking     (3) Left-Right Mirror / Inverted
1 3 5 7 9             1 2 3 4 5              5 5 5 5 5
3 5 7 9               1 2 3 4                4 4 4 4
5 7 9                 1 2 3                  3 3 3
7 9                   1 2                    2 2
9                     1                      1

(4) 54321 Shrinking   (5) Mirror Number      (6) Right-Aligned Stars
5 4 3 2 1             1 2 3 4 5              * * * * *
5 4 3 2               1 2 3 4 4                * * * *
5 4 3                 1 2 3 4 3                  * * *
5 4                   1 2 4 3 2                    * *
5                     1 4 3 2 1                      *`,
          qa: [
            {
              question: 'Show Complete Java Solutions for All 6 Exam Number & Star Patterns',
              answer: 'All 6 follow Type 1 (one side constant, one side variable), Type 3 (same element per row), or 2-inner-loop split logic.',
              code: `// Pattern (1): 1 3 5 7 9 / 3 5 7 9 / 5 7 9 / 7 9 / 9
for (int i = 1; i <= 9; i += 2) {
    for (int j = i; j <= 9; j += 2) System.out.print(j + " ");
    System.out.println();
}

// Pattern (2): 1 2 3 4 5 / 1 2 3 4 / 1 2 3 / 1 2 / 1
for (int i = 5; i >= 1; i--) {
    for (int j = 1; j <= i; j++) System.out.print(j + " ");
    System.out.println();
}

// Pattern (3): 5 5 5 5 5 / 4 4 4 4 / 3 3 3 / 2 2 / 1
for (int i = 5; i >= 1; i--) {
    for (int j = 1; j <= i; j++) System.out.print(i + " ");
    System.out.println();
}

// Pattern (4) [Exam On For Loop Q22]: 54321 / 5432 / 543 / 54 / 5
for (int i = 1; i <= 5; i++) {
    for (int j = 5; j >= i; j--) System.out.print(j);
    System.out.println();
}

// Pattern (5) [Test on Patterns Q3(3) & Test on Loops Q5]:
// Row i prints ascending 1..(6-i), then descending 4..(6-i+1) — wait:
// Row 1: 1 2 3 4 5  |  Row 2: 1 2 3 4  4  |  Row 3: 1 2 3  4 3
// Row 4: 1 2  4 3 2 |  Row 5: 1  4 3 2 1
for (int i = 5; i >= 1; i--) {
    for (int j = 1; j <= i; j++)     System.out.print(j + " ");
    for (int j = 4; j >= i; j--)     System.out.print(j + " ");
    System.out.println();
}

// Pattern (6): Right-aligned inverted star triangle
for (int i = 5; i >= 1; i--) {
    for (int s = 1; s <= 5 - i; s++) System.out.print("  ");
    for (int j = 1; j <= i; j++)     System.out.print("* ");
    System.out.println();
}`,
            },
          ],
        },
        {
          heading: 'Part C: Symbol Pattern Worksheet Q2 & Q3 (All Remaining Dependent & Mixed Patterns)',
          qa: [
            {
              question: 'Show Solutions: Inverted Odd Stars (9,7,5,3,1), #/* Alternating Triangle & @@ / #### Alternating Even-Count Triangle',
              answer: 'From Symbol Pattern Worksheet Section 2 — demonstrates shrinking odd steps, column alternation, and even-count row alternation (2, 4, 6, 8).',
              code: `// 1. Inverted Odd Stars (9, 7, 5, 3, 1)
for (int i = 9; i >= 1; i -= 2) {
    for (int j = 1; j <= i; j++) System.out.print("*");
    System.out.println();
}

// 2. # / # * / # * # / # * # * / # * # * #
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) System.out.print((j % 2 == 1) ? "# " : "* ");
    System.out.println();
}

// 3. Even-Count Alternating Rows: @@ / #### / @@@@@@ / ########
for (int row = 1; row <= 4; row++) {
    char sym = (row % 2 == 1) ? '@' : '#';
    for (int j = 1; j <= row * 2; j++) System.out.print(sym);
    System.out.println();
}`,
            },
          ],
        },
      ],
    },
  ],
};