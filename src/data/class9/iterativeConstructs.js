export const iterativeConstructsTopic = {
  id: 'c9-iterative-constructs',
  title: 'Iterative Constructs (Loops, Sequences, Series & Special Numbers)',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: FUNDAMENTALS, ENTRY VS EXIT CONTROLLED, CONVERSIONS & TRAPS
    // =========================================================================
    {
      id: 'c9-iter-fundamentals',
      title: '1. Loop Fundamentals: Entry vs Exit Controlled, Syntax, Iterations & Traps',
      readTime: '11 min read',
      blocks: [
        {
          heading: 'What is a Loop (Iteration) in Java?',
          paragraphs: [
            'A loop (iterative construct) is a control-flow statement that executes a block of code repeatedly as long as a given boolean condition remains true. Loops automate repetitive tasks cleanly without duplicating statements.',
            'Every loop has four essential parts: (1) Initialization (starting value of the control variable), (2) Test Condition (boolean check controlling repetition), (3) Loop Body (statements repeated), and (4) Update Statement (increment/decrement moving the control variable toward termination).',
          ],
          table: {
            headers: ['Category', 'Loops', 'When Condition is Checked', 'Minimum Executions (if initially false)'],
            rows: [
              ['Entry-Controlled Loops', 'for, while', 'Checked FIRST (at the entry) BEFORE running the loop body.', '0 times (body is skipped completely).'],
              ['Exit-Controlled Loop', 'do-while', 'Checked AFTER running the loop body (at the exit).', 'At least 1 time — even if the condition is initially false!'],
            ],
          },
        },
        {
          heading: 'Side-by-Side Syntax & Loop Conversions (for ↔ while ↔ do-while)',
          paragraphs: [
            'Notice that all three loops use the exact same initialization, condition, and update statement — only their placement changes. Notice also that do-while is the ONLY loop that ends with a semicolon (;) after while(condition);.',
          ],
          codeTitle: 'Printing 1 to 10 Using All Three Loop Structures',
          code: `// 1. for loop (Best when number of iterations is KNOWN beforehand)
// Syntax: for (initialization; condition; update) { // body }
for (int i = 1; i <= 10; i++) {
    System.out.println(i);
}

// 2. while loop (Best when number of iterations is UNKNOWN — e.g., digit extraction)
// Syntax: initialization; while (condition) { // body; update; }
int j = 1;
while (j <= 10) {
    System.out.println(j);
    j++;
}

// 3. do-while loop (Best when body MUST execute at least once — e.g., menus)
// Syntax: initialization; do { // body; update; } while (condition);
int k = 1;
do {
    System.out.println(k);
    k++;
} while (k <= 10);`,
        },
        {
          heading: 'Forward, Backward, Step & Floating-Point Loops + Iteration Count Formula',
          codeTitle: 'Four Classic for-Loop Variations (From Class Notes)',
          code: `// 1. Forward loop (step +1) -> 1 2 3 4 5
for (int i = 1; i <= 5; i++) System.out.print(i + " ");

// 2. Odd-step loop (step +2) -> 1 3 5 7 9
for (int i = 1; i <= 10; i += 2) System.out.print(i + " ");

// 3. Backward loop (step -1) -> 10 9 8 7 6 5 4 3 2 1
for (int i = 10; i >= 1; i--) System.out.print(i + " ");

// 4. Floating-point loop (step +0.5) -> 0.0 0.5 1.0 1.5 2.0
for (double d = 0.0; d <= 2.0; d += 0.5) System.out.print(d + " ");`,
          bullets: [
            'Iteration Count Formula (valid when NO jump statements alter flow): For for (int i = a; i <= b; i += k), Number of Iterations = |(b − a) / k| + 1 (using integer division when b − a is not divisible by k).',
            'Example: for (int i = 1; i <= 10; i++) → |(10 − 1) / 1| + 1 = 10 iterations.',
            'Example: for (int i = 1; i <= 10; i += 2) → |(10 − 1) / 2| + 1 = 4 + 1 = 5 iterations (1, 3, 5, 7, 9).',
            'for vs while: Both are entry-controlled, but for puts initialization, condition, and update neatly in one header (fixed iterations), whereas while puts only the condition in its header (ideal for condition-driven loops).',
            'while vs do-while: Both repeat while a condition is true, but while checks BEFORE executing (0+ runs) while do-while checks AFTER executing (1+ runs).',
          ],
        },
        {
          heading: 'Three Critical Exam Traps: Brace-Less Loops, Null Loops & Infinite Loops',
          codeTitle: 'Watch Out for These 3 High-Frequency Board Traps!',
          code: `// TRAP 1: With Braces { } vs Without Braces
int a = 5, b = 5;
for (int i = 1; i <= 10; i++) {
    a++;
    b++;
}
// Here BOTH a++ and b++ run 10 times -> a = 15, b = 15!

int p = 5, q = 5;
for (int i = 1; i <= 10; i++)
    p++;   // ONLY this 1st line is inside the loop!
    q++;   // Outside the loop -> runs only ONCE!
// After loop -> p = 15, q = 6!

// TRAP 2: Null Loop (Empty Loop — Semicolon directly after loop header!)
int i, x = 5;
for (i = 1; i <= 5; i++); // <-- Semicolon ends the loop with an EMPTY body!
x++;                      // Runs ONCE after the loop finishes!
// Loop runs 5 times (i = 1..5), fails when i = 6 -> After loop: x = 6, i = 6!

// TRAP 3: Infinite Loops (Condition NEVER becomes false — Logical Error!)
// Way 1: while (true) { ... }        (runs forever unless stopped by break)
// Way 2: for (int m = 1; ; m++) { }  (omitted condition defaults to true)
// Way 3: for (int m = 10; m >= 1; m++) { } (wrong update direction!)`,
          callout: {
            type: 'warning',
            title: 'Null Loop in while (count <= 10);',
            text: 'A trailing semicolon on a for loop (for (i = 1; i <= 5; i++);) still terminates because i++ runs in the header. However, a trailing semicolon on a while loop — while (count <= 10); { count++; } — creates an INFINITE LOOP because count++ is outside the loop and count never changes!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: JUMP STATEMENTS (BREAK, CONTINUE, RETURN)
    // =========================================================================
    {
      id: 'c9-iter-jump-statements',
      title: '2. Jump Statements: break, continue & return',
      readTime: '6 min read',
      blocks: [
        {
          heading: 'Three Jump Statements in Java',
          paragraphs: [
            'Jump statements alter the normal top-to-bottom sequential flow of loops and methods by transferring program control immediately to another point.',
          ],
          table: {
            headers: ['Jump Statement', 'What It Does', 'Where Used'],
            rows: [
              ['break', 'Immediately terminates the innermost enclosing loop (or switch) and moves control to the first statement AFTER that loop.', 'for, while, do-while, switch'],
              ['continue', 'Skips all remaining statements below it in the CURRENT iteration and jumps immediately to the NEXT iteration (update in for; condition in while/do-while).', 'for, while, do-while ONLY (NOT switch)'],
              ['return', 'Immediately exits the ENTIRE enclosing method (and optionally sends a value back to the caller).', 'Any method'],
            ],
          },
        },
        {
          heading: 'Side-by-Side Comparison: break vs continue',
          codeTitle: 'BreakVsContinue.java (From Class Notes)',
          code: `// 1. Using break -> terminates loop completely when i == 5
for (int i = 1; i <= 10; i++) {
    if (i == 5) break;
    System.out.print(i + " ");
}
// Output: 1 2 3 4

System.out.println();

// 2. Using continue -> skips printing ONLY for i == 5, then continues 6..10
for (int i = 1; i <= 10; i++) {
    if (i == 5) continue;
    System.out.print(i + " ");
}
// Output: 1 2 3 4 6 7 8 9 10`,
          output: `1 2 3 4 
1 2 3 4 6 7 8 9 10 `,
          callout: {
            type: 'warning',
            title: 'Infinite Loop Danger: continue Inside while / do-while!',
            text: 'In a for loop, "continue" still runs the header update (i++). In a while or do-while loop, "continue" jumps straight back to the condition — so if you put i++ AFTER continue (at the bottom of the loop), i never updates and the loop runs FOREVER! Always increment i BEFORE calling continue inside while / do-while.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: SEQUENCES, SERIES & 20 APPLIED MATH CHALLENGES
    // =========================================================================
    {
      id: 'c9-iter-sequences-series',
      title: '3. Sequences, Series (Fibonacci, Pell, Factorials) & 20 State-Tracking Series',
      readTime: '16 min read',
      blocks: [
        {
          heading: 'Sequence vs Series (The Golden Rule of Printing)',
          table: {
            headers: ['Concept', 'Definition', 'Where to Put System.out.println()'],
            rows: [
              ['Sequence', 'An ordered list of terms following a specific rule or pattern (e.g., 1, 2, 4, 8, 16, 32, 64).', 'INSIDE the loop block (prints every term).'],
              ['Series', 'The SUM of the terms of a sequence (e.g., S = 1 + 2 + 3 + 4 + 5 or S = 1/1 + 1/3 + 1/5 + ...).', 'OUTSIDE the loop block (accumulates in s inside the loop, prints total s once after the loop).'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Fractional Series Integer Division Trap!',
            text: 'Never write "int s = 0; s += 1 / i;" for a fractional series like 1/1 + 1/3 + 1/5 + ... + 1/13! In Java, integer division 1 / 3 evaluates to 0, so s would end up as just 1! Always declare "double s = 0.0;" and write "s += 1.0 / i;".',
          },
        },
        {
          heading: '1. Essential Sequences (Powers, Cubes, Squares, Fibonacci & Pell)',
          codeTitle: 'ClassicSequences.java (From Class Notes, Factors Sheet & Tests)',
          code: `// 1. Powers of 2: 1, 2, 4, 8, 16, 32, 64 -> 2^i for i in [0, 6]
for (int i = 0; i <= 6; i++) {
    System.out.print((int) Math.pow(2, i) + (i < 6 ? ", " : "\n"));
}

// 2. Cubes + 1: 2, 9, 28, 65, 126 -> i^3 + 1 for i in [1, 5]
for (int i = 1; i <= 5; i++) {
    System.out.print((i * i * i + 1) + " ");
}
System.out.println();

// 3. Squares - 1: 0, 3, 8, 15, 24, ..., 99 -> i^2 - 1 for i in [1, 10]
for (int i = 1; i <= 10; i++) {
    System.out.print((i * i - 1) + " ");
}
System.out.println();

// 4. Squares + 1: 2, 5, 10, 17, 26, ..., 101 -> i^2 + 1 for i in [1, 10]
for (int i = 1; i <= 10; i++) {
    System.out.print((i * i + 1) + " ");
}
System.out.println();

// 5. Fibonacci Sequence (n terms): 0 1 1 2 3 5 8 13 ... (each term = sum of previous 2)
int n = 8, n1 = 0, n2 = 1;
System.out.print("Fibonacci: ");
for (int i = 1; i <= n; i++) {
    System.out.print(n1 + " ");
    int next = n1 + n2;
    n1 = n2;
    n2 = next;
}
System.out.println();

// 6. Pell Series (n terms): 0 1 2 5 12 29 ... (next = secondLast + 2 * last)
int p1 = 0, p2 = 1;
System.out.print("Pell: ");
for (int i = 1; i <= 6; i++) {
    System.out.print(p1 + " ");
    int next = p1 + 2 * p2;
    p1 = p2;
    p2 = next;
}`,
          output: `1, 2, 4, 8, 16, 32, 64
2 9 28 65 126 
0 3 8 15 24 35 48 63 80 99 
2 5 10 17 26 37 50 65 82 101 
Fibonacci: 0 1 1 2 3 5 8 13 
Pell: 0 1 2 5 12 29 `,
        },
        {
          heading: '2. Essential Series (Fractional, Alternating, Running Sum & Factorial Series)',
          codeTitle: 'ClassicSeries.java (From Notes, Exam on For Loop & Pattern/Series Test)',
          code: `int n = 5;
double x = 2.0, a = 3.0;

// 1. Odd Reciprocal Series: S = 1/1 + 1/3 + 1/5 + ... + 1/13
double s1 = 0.0;
for (int i = 1; i <= 13; i += 2) s1 += 1.0 / i;

// 2. Alternating Harmonic Series: S = 1 - 1/2 + 1/3 - 1/4 + ... +/- 1/n
double s2 = 0.0;
for (int i = 1; i <= n; i++) {
    s2 += (i % 2 == 1) ? (1.0 / i) : -(1.0 / i);
}

// 3. Running-Sum Series: S = 1 + (1+2) + (1+2+3) + ... + (1+2+...+n)
int s3 = 0, termSum = 0;
for (int i = 1; i <= n; i++) {
    termSum += i; // Running inner sum avoids nested loops!
    s3 += termSum;
}

// 4. Ratio-of-Sums Alternating Series (Test on Loops Q1-ii):
//    S = (1+2)/(2+3) - (2+3)/(3+4) + (3+4)/(4+5) - ... up to n terms
double s4 = 0.0;
for (int i = 1; i <= n; i++) {
    double term = (double) (i + (i + 1)) / ((i + 1) + (i + 2));
    s4 += (i % 2 == 1) ? term : -term;
}

// 5. Power-over-Denominator Series: S = 1 + x/2 + x^2/3 + x^3/4 + ... up to n terms
double s5 = 0.0;
for (int i = 1; i <= n; i++) {
    s5 += Math.pow(x, i - 1) / i;
}

// 6. Factorial Series (Exam on For Loop Q24 — running factorial f avoids inner loop!):
//    (a) S = 1 + 3/2! + 5/3! + 7/4! + ... + (2n-1)/n!
//    (b) S = a - a/2! + a/3! - a/4! + ... up to n terms
double sa = 0.0, sb = 0.0;
long fact = 1;
for (int i = 1; i <= n; i++) {
    fact *= i; // i! maintained incrementally in O(1) per iteration!
    sa += (2.0 * i - 1) / fact;
    sb += (i % 2 == 1) ? (a / fact) : -(a / fact);
}
System.out.println("s1=" + s1 + " | s2=" + s2 + " | s3=" + s3 + " | s4=" + s4);`,
        },
        {
          heading: '3. Applied Mathematics: 20 Iterative State-Tracking Series Challenges',
          paragraphs: [
            'From your Applied Mathematics in Programming sheet — master maintaining running multipliers, roots, dual variables (x, y), and alternating signs inside a single clean loop without calling Math.pow() repeatedly:',
          ],
          bullets: [
            'Category 1 (Power & Root):  (1) S = x/√2 − x³/√4 + x⁵/√6 − x⁷/√8 + ...   (2) S = 2x² + 4x⁴ + 6x⁶ + 8x⁸ + ...   (3) S = x²/√(1+2) − x⁴/√(2+3) + x⁶/√(3+4) − ...   (4) S = 1 − √2/x² + √3/x⁴ − √4/x⁶ + ...   (5) S = 1x/2 + 3x²/4 + 5x³/6 + 7x⁴/8 + ...',
            'Category 2 (Dual Variable x & y):  (1) S = x/y² − x²/y⁴ + x³/y⁶ − ...   (2) S = x/y + x²/y³ + x³/y⁵ + ...   (3) S = (x+1)/√y − (x²+2)/√y² + (x³+3)/√y³ − ...   (4) S = 1x/2y + 3x²/4y² + 5x³/6y³ + ...   (5) S = x/y − y²/x² + x³/y³ − y⁴/x⁴ + ...',
            'Category 3 (Logic Breakers):  (1) S = x/(1²+1) − x³/(2²+2) + x⁵/(3²+3) − ...   (2) S = 2x/√(y+1) + 4x²/√(y²+2) + 6x³/√(y³+3) + ...   (3) S = x + x² − x³ − x⁴ + x⁵ + x⁶ − ... (sign flips every 2 terms!)   (4) S = x^N/1 − x^(N−1)/2 + x^(N−2)/3 − ...   (5) S = x√2/(y²+1) − x³√4/(y⁴+3) + x⁵√6/(y⁶+5) − ...',
            'Category 4 (Capstone):  (1) S = (x+y) − (x²+y²) + (x³+y³) − ...   (2) S = x/1² + x²/3² + x³/5² + ...   (3) S = (1·x)/√2 + (2·x²)/√4 + (3·x³)/√8 + (4·x⁴)/√16 + ...   (4) S = √x/y − √(x³)/y³ + √(x⁵)/y⁵ − ...   (5) S = x²/(y√1) − x⁴/(y²√3) + x⁶/(y³√5) − ...',
          ],
          qa: [
            {
              question: 'Show Reference Solutions for 3 Tricky State-Tracking Series (Cat 1 #1, Cat 3 #3, Cat 4 #5)',
              answer: 'Notice how Cat 3 #3 flips sign every TWO terms using ((i - 1) / 2) % 2 == 0 (for i=1,2 → +; i=3,4 → −; i=5,6 → +), and running accumulators track powers cleanly!',
              code: `class StateTrackingSeries {
    public static void main(String[] args) {
        double x = 2.0, y = 3.0;
        int n = 6;

        // Cat 1 #1: S = x/√2 - x^3/√4 + x^5/√6 - ... (running xPow *= x*x)
        double s1 = 0.0, xPow = x;
        int sign = 1;
        for (int i = 1; i <= n; i++) {
            s1 += sign * (xPow / Math.sqrt(2 * i));
            xPow *= (x * x);
            sign = -sign;
        }

        // Cat 3 #3: S = x + x^2 - x^3 - x^4 + x^5 + x^6 - ... (pair-wise sign flip!)
        double s2 = 0.0, p = x;
        for (int i = 1; i <= n; i++) {
            if (((i - 1) / 2) % 2 == 0) s2 += p;
            else s2 -= p;
            p *= x;
        }

        // Cat 4 #5: S = x^2/(y*√1) - x^4/(y^2*√3) + x^6/(y^3*√5) - ...
        double s3 = 0.0, x2Pow = x * x, yPow = y;
        sign = 1;
        for (int i = 1; i <= n; i++) {
            s3 += sign * (x2Pow / (yPow * Math.sqrt(2 * i - 1)));
            x2Pow *= (x * x);
            yPow *= y;
            sign = -sign;
        }
        System.out.println("s1 = " + s1 + "\\ns2 = " + s2 + "\\ns3 = " + s3);
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: FACTORS, PRIMES, DIGIT EXTRACTION & ALL 13 SPECIAL NUMBERS
    // =========================================================================
    {
      id: 'c9-iter-special-numbers',
      title: '4. Factors, Primes, Digit Extraction & All 13 Classic Special Numbers',
      readTime: '18 min read',
      blocks: [
        {
          heading: '1. Factor-Based Programs (Factors, Sum, Count, Prime & Perfect Number)',
          paragraphs: [
            'A positive integer i is a factor (divisor) of n if n % i == 0. Four core ICSE programs — printing factors, summing factors, Prime check, and Perfect number check — all share this exact loop structure.',
          ],
          codeTitle: 'FactorsPrimePerfect.java (From Questions with Factors Sheet)',
          code: `import java.util.Scanner;

class FactorsPrimePerfect {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        int count = 0, sumAll = 0, sumProper = 0;

        System.out.print("Factors of " + n + ": ");
        for (int i = 1; i <= n; i++) {
            if (n % i == 0) {
                System.out.print(i + " ");
                count++;
                sumAll += i;
                if (i < n) sumProper += i; // Proper divisors exclude n itself
            }
        }
        System.out.println();
        System.out.println("Count of factors = " + count + ", Sum of all factors = " + sumAll);

        // Prime Number: exactly 2 factors (1 and itself)
        System.out.println(count == 2 ? n + " is a Prime Number" : n + " is NOT Prime");

        // Perfect Number: sum of proper divisors == n (e.g., 6 = 1+2+3, 28 = 1+2+4+7+14)
        System.out.println(sumProper == n && n > 0 ? n + " is a Perfect Number" : n + " is NOT Perfect");
    }
}`,
        },
        {
          heading: '2. Master Reference Table of All 13 ICSE Special Numbers',
          paragraphs: [
            'Nearly every special number program uses either the Digit Extraction while-loop template (d = temp % 10; temp /= 10;) or a factor/range loop. Always copy n into a temporary variable (int temp = n;) before dividing so you do not destroy the original number n!',
          ],
          table: {
            headers: ['Special Number', 'Definition', 'Examples'],
            rows: [
              ['1. Prime Number', 'Positive integer with exactly 2 distinct factors: 1 and itself (1 is NOT prime).', '2, 3, 5, 7, 11, 13, 17'],
              ['2. Perfect Number', 'Sum of proper divisors (all factors strictly less than n) equals n.', '6 (1+2+3), 28 (1+2+4+7+14)'],
              ['3. Palindrome Number', 'Number reads the exact same forward and backward (reverse == n).', '121, 1331, 454'],
              ['4. Prime-Palindrome', 'A number that is BOTH Prime AND a Palindrome.', '2, 3, 5, 7, 11, 101, 131, 151'],
              ['5. Armstrong Number', 'Sum of cubes of its digits (3-digit) equals the original number itself.', '153 (1³+5³+3³), 370, 371, 407'],
              ['6. Niven / Harshad Number', 'Integer divisible by the sum of its digits (n % digitSum == 0).', '18 (1+8=9, 18%9==0), 126'],
              ['7. Spy Number', 'Sum of its digits equals the product of its digits.', '1124 (1+1+2+4=8, 1×1×2×4=8), 123'],
              ['8. Special 2-Digit Number', '2-digit number where (sum of digits) + (product of digits) == original number.', '59 ((5+9)+(5×9) = 14+45 = 59), 19, 29'],
              ['9. Duck Number', 'Positive integer containing at least one digit 0, but NOT starting with 0.', '1023, 405, 700 (NOT 0123)'],
              ['10. Pronic (Oblong) Number', 'Product of two consecutive integers: n = k × (k + 1).', '0 (0×1), 2 (1×2), 6 (2×3), 12 (3×4), 20'],
              ['11. Automorphic Number', 'Its square (n²) ends with the exact same digits as n itself.', '5 (25), 6 (36), 25 (625), 76 (5776)'],
              ['12. Tech Number', 'Even number of digits split into two equal halves where (half1 + half2)² == n.', '2025 ((20+25)² = 45² = 2025), 3025, 9801'],
              ['13. Special / Krishnamurthy', 'Sum of factorials of its digits equals the original number.', '145 (1! + 4! + 5! = 1+24+120 = 145)'],
            ],
          },
        },
        {
          heading: '3. Digit Extraction Template + Solved Code for Armstrong, Niven, Spy, Special 2-Digit & Duck',
          codeTitle: 'DigitBasedNumbers.java',
          code: `class DigitBasedNumbers {
    public static void main(String[] args) {
        int n = 153; // Change n to test each check!

        // Core Digit Extraction Template (always preserve original n using temp!)
        int temp = n, sum = 0, prod = 1, rev = 0, cubeSum = 0, digits = 0;
        boolean hasZero = false;

        while (temp > 0) {
            int d = temp % 10;       // Extract last digit
            sum += d;
            prod *= d;
            rev = rev * 10 + d;      // Build reversed number
            cubeSum += d * d * d;
            if (d == 0) hasZero = true;
            digits++;
            temp /= 10;              // Remove last digit
        }

        System.out.println("Palindrome?     " + (rev == n));
        System.out.println("Armstrong?      " + (cubeSum == n));
        System.out.println("Niven/Harshad?  " + (sum != 0 && n % sum == 0));
        System.out.println("Spy Number?     " + (sum == prod));
        System.out.println("Special 2-Digit?" + (n >= 10 && n <= 99 && (sum + prod == n)));
        System.out.println("Duck Number?    " + (n > 0 && hasZero)); // Leading 0s drop in int; use String if checking "0123"
    }
}`,
        },
        {
          heading: '4. Solved Code for Pronic, Automorphic, Tech & Armstrong Range (1–500)',
          codeTitle: 'PronicAutomorphicTech.java',
          code: `class PronicAutomorphicTech {
    public static void main(String[] args) {
        // 1. Pronic Number Check (n = k * (k + 1))
        int n1 = 12;
        boolean pronic = false;
        for (int k = 0; k * (k + 1) <= n1; k++) {
            if (k * (k + 1) == n1) { pronic = true; break; }
        }
        System.out.println(n1 + (pronic ? " is Pronic" : " is NOT Pronic"));

        // 2. Automorphic Number Check (n^2 ends with n)
        int n2 = 76;
        int temp = n2, pow10 = 1;
        while (temp > 0) { pow10 *= 10; temp /= 10; }
        long sq = (long) n2 * n2;
        System.out.println(n2 + (sq % pow10 == n2 ? " is Automorphic" : " is NOT Automorphic"));

        // 3. Tech Number Check (even digits, (leftHalf + rightHalf)^2 == n)
        int n3 = 2025;
        int t = n3, count = 0;
        while (t > 0) { count++; t /= 10; }
        if (count % 2 == 0 && count > 0) {
            int div = (int) Math.pow(10, count / 2);
            int left = n3 / div;
            int right = n3 % div;
            int halfSum = left + right;
            System.out.println(n3 + (halfSum * halfSum == n3 ? " is a Tech Number" : " is NOT a Tech Number"));
        } else {
            System.out.println(n3 + " is NOT a Tech Number (odd digit count)");
        }

        // 4. All Armstrong Numbers between 1 and 500 (Exam on For Loop Q16)
        System.out.print("Armstrong numbers (1..500): ");
        for (int num = 1; num <= 500; num++) {
            int x = num, s = 0;
            while (x > 0) { int d = x % 10; s += d * d * d; x /= 10; }
            if (s == num) System.out.print(num + " ");
        }
    }
}`,
          output: `12 is Pronic
76 is Automorphic
2025 is a Tech Number
Armstrong numbers (1..500): 1 153 370 371 407 `,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: COMPLETE MCQ BANK & THEORY Q&A
    // =========================================================================
    {
      id: 'c9-iter-mcqs-theory',
      title: '5. Complete MCQ Bank & Theory Q&A (From Class 9 Loop Exams)',
      readTime: '14 min read',
      blocks: [
        {
          heading: 'Part A: 14 Board-Style MCQs (From Test on Loops Class 9 + Essentials)',
          qa: [
            {
              question: 'MCQ 1. Which loop in Java ALWAYS executes its body at least once?\nA. for   B. while   C. do-while   D. for-each',
              answer: 'Correct Option: C. do-while (exit-controlled loop).',
            },
            {
              question: 'MCQ 2. Output of: int i = 1; while (i < 4) { System.out.print(i + " "); i++; }\nA. 1 2 3   B. 1 2 3 4   C. 2 3 4   D. Infinite loop',
              answer: 'Correct Option: A. 1 2 3.',
            },
            {
              question: 'MCQ 3. Which jump statement is used to skip the rest of the current iteration and move to the next?\nA. stop   B. break   C. continue   D. skip',
              answer: 'Correct Option: C. continue.',
            },
            {
              question: 'MCQ 4. What is the purpose of the break statement inside a loop?\nA. Skips the next iteration   B. Terminates the loop immediately   C. Restarts the loop   D. Pauses the loop',
              answer: 'Correct Option: B. Terminates the loop immediately.',
            },
            {
              question: 'MCQ 5. Output of: for (int i = 1; i <= 5; i++) { if (i == 3) break; System.out.print(i + " "); }\nA. 1 2 3 4 5   B. 1 2   C. 1 2 3   D. 3 4 5',
              answer: 'Correct Option: B. 1 2.',
            },
            {
              question: 'MCQ 6. Which statement is TRUE about Java loops?\nA. A while loop runs only when the condition becomes false.   B. A for loop cannot be used without initialization.   C. The do-while loop checks the condition after executing the body.   D. Java does not support nested loops.',
              answer: 'Correct Option: C. The do-while loop checks the condition after executing the body.',
            },
            {
              question: 'MCQ 7. Which jump statement transfers control back to the next iteration (top/update) of the loop?\nA. return   B. goto   C. continue   D. stop',
              answer: 'Correct Option: C. continue.',
            },
            {
              question: 'MCQ 8. Identify the CORRECT statement about infinite loops:\nA. They occur only in while loops.   B. They cannot exist in Java.   C. They occur when the condition always becomes false.   D. They occur when the loop condition never becomes false.',
              answer: 'Correct Option: D. They occur when the loop condition never becomes false.',
            },
            {
              question: 'MCQ 9. A loop terminated immediately by a semicolon with an empty body (e.g., for (int i = 1; i <= 5; i++);) is called a:\nA. Dead loop   B. Null (Empty) loop   C. Exit loop   D. Syntax error',
              answer: 'Correct Option: B. Null (Empty) loop.',
            },
            {
              question: 'MCQ 10. How many times does "for (int i = 2; i <= 20; i += 3)" execute?\nA. 6   B. 7   C. 8   D. 19',
              answer: 'Correct Option: B. 7. Values: 2, 5, 8, 11, 14, 17, 20. Formula: |(20 − 2) / 3| + 1 = 6 + 1 = 7.',
            },
            {
              question: 'MCQ 11. Which loop requires a trailing semicolon (;) after its condition?\nA. for   B. while   C. do-while   D. All loops',
              answer: 'Correct Option: C. do-while.',
            },
            {
              question: 'MCQ 12. In a Series sum program, where must System.out.println(s); be placed?\nA. Inside the loop before updating s   B. Inside the loop after updating s   C. Outside the loop after the loop finishes   D. Inside the loop header',
              answer: 'Correct Option: C. Outside the loop after the loop finishes.',
            },
            {
              question: 'MCQ 13. An unintentional infinite loop in a program is classified as which type of error?\nA. Syntax (Compilation) Error   B. Logical Error   C. Keyword Error   D. Not an error of any kind',
              answer: 'Correct Option: B. Logical Error (it compiles fine, but logic prevents termination).',
            },
            {
              question: 'MCQ 14. What is printed by: int i = 10; do { System.out.print(i); i++; } while (i < 5);\nA. Nothing   B. 10   C. 10 11   D. Infinite loop',
              answer: 'Correct Option: B. 10. do-while executes once before testing (11 < 5) which is false.',
            },
          ],
        },
        {
          heading: 'Part B: Essential Theory Questions (From Exam On For Loop)',
          qa: [
            {
              question: '1. What is an infinite loop? Give two examples in two different ways. Is it an error?',
              answer: 'An infinite loop is a loop whose terminating condition never becomes false, causing it to repeat endlessly.\nTwo examples:\n1) while (true) { System.out.println("Hi"); }\n2) for (int i = 1; ; i++) { System.out.println(i); }  (or for (int i = 10; i >= 1; i++) { })\nError status: It is NOT a compile-time/syntax error, but an unintended infinite loop is a Logical Error.',
            },
            {
              question: '2. Write one similarity and one difference between for() and while().',
              answer: 'Similarity: Both are entry-controlled loops (condition is tested before executing the body; both can execute 0 times).\nDifference: for() combines initialization, condition, and update inside one header and is preferred for fixed/known iteration counts; while() takes only the condition in its header and is preferred when iteration count is unknown beforehand.',
            },
            {
              question: '3. Write one similarity and one difference between do-while() and while().',
              answer: 'Similarity: Both execute a block repeatedly while a boolean condition holds true and place initialization before the loop and update inside the body.\nDifference: while() is entry-controlled (executes 0 times if condition is initially false), whereas do-while() is exit-controlled (executes at least once even if condition is initially false).',
            },
            {
              question: '4. Define Forward Loop and Backward Loop with examples.',
              answer: 'Forward Loop: Control variable increases from a smaller start value to a larger limit (e.g., for (int i = 1; i <= 5; i++)).\nBackward Loop: Control variable decreases from a larger start value down to a smaller limit (e.g., for (int i = 5; i >= 1; i--)).',
            },
            {
              question: '5. Trace output & executions (Exam Q5, Q6, Q7):\n(a) int i = 1; while (i++ < 6) System.out.print(i);\n(b) int i = 1; while (++i < 6) System.out.print(i);',
              answer: '(a) Postfix i++ tests 1,2,3,4,5 (<6 true) and increments BEFORE printing → prints 23456 (executes 5 times).\n(b) Prefix ++i increments first to 2,3,4,5 (<6 true), fails at 6 → prints 2345 (executes 4 times).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: SOLVED SNIPPETS — LEVEL 1 (SNIPPETS CLASS 9 & TEST ON LOOPS)
    // =========================================================================
    {
      id: 'c9-iter-snippets-level1',
      title: '6. Solved Loop Snippets — Level 1 (24 Core for, while & do-while Drills)',
      readTime: '16 min read',
      blocks: [
        {
          heading: 'Set A: Loop Conversions (From Snippets Class 9)',
          qa: [
            {
              question: 'Conv 1: Convert to while() and do-while():\nint a = 10;\nfor (int i = 1; i < a / 2; i++) { a += i; }',
              answer: 'Equivalent while and do-while loops (note: i < a / 2 is initially 1 < 5 = true, so do-while is safe here):',
              code: `// Using while:
int a = 10, i = 1;
while (i < a / 2) {
    a += i;
    i++;
}

// Using do-while:
int a = 10, i = 1;
do {
    a += i;
    i++;
} while (i < a / 2);`,
            },
            {
              question: 'Conv 2: Convert to for() and do-while():\nint k = 0;\nwhile (k <= 50) { System.out.println("Loop"); k = k + 5; }',
              answer: 'Equivalent for and do-while loops:',
              code: `// Using for:
for (int k = 0; k <= 50; k += 5) {
    System.out.println("Loop");
}

// Using do-while:
int k = 0;
do {
    System.out.println("Loop");
    k = k + 5;
} while (k <= 50);`,
            },
          ],
        },
        {
          heading: 'Set B: All 6 for-Loop Snippets (From Snippets Class 9)',
          qa: [
            {
              question: 'F1:\nfor (int m = 5; m <= 20; m += 5) { if (m % 3 == 0) break; if (m % 5 == 0) System.out.println(m); }',
              answer: 'm=5 prints 5; m=10 prints 10; m=15 hits (15 % 3 == 0) and breaks! Output:\n5\n10',
            },
            {
              question: 'F2:\nfor (int i = 1; i <= 10; i++) { if (i % 3 == 0) continue; System.out.print(i + " "); }',
              answer: 'Skips 3, 6, 9. Output: 1 2 4 5 7 8 10',
            },
            {
              question: 'F3:\nfor (int i = 1; i <= 10; i++) { if (i * i > 30) break; System.out.print(i + " "); }',
              answer: 'Breaks at i = 6 (36 > 30). Output: 1 2 3 4 5',
            },
            {
              question: 'F4 (Body modifies i!):\nfor (int i = 1; i <= 10; i++) { if (i % 2 == 0) i++; System.out.print(i + " "); }',
              answer: 'Trace carefully! i=1 prints 1; i=2 becomes 3 prints 3 (header i++ -> 4); i=4 becomes 5 prints 5 (header -> 6); i=6 becomes 7 prints 7 (header -> 8); i=8 becomes 9 prints 9 (header -> 10); i=10 becomes 11 prints 11! Output: 1 3 5 7 9 11',
            },
            {
              question: 'F5:\nfor (int i = 10; i >= 1; i--) { if (i % 4 == 0) continue; if (i == 5) break; System.out.print(i + " "); }',
              answer: '10 prints, 9 prints, 8 skipped, 7 prints, 6 prints, 5 breaks! Output: 10 9 7 6',
            },
            {
              question: 'F6:\nfor (int i = 1; ; i++) { if (i % 7 == 0) { System.out.print("Lucky! "); break; } System.out.print(i + " "); }',
              answer: 'Prints 1 through 6, then at i = 7 prints "Lucky! " and breaks. Output: 1 2 3 4 5 6 Lucky!',
            },
          ],
        },
        {
          heading: 'Set C: All 5 while-Loop & 4 do-while Snippets (From Snippets Class 9)',
          qa: [
            {
              question: 'W1 & W2:\n1) i=1; while (i<=10) { if (i%3==0) { i++; continue; } print(i + " "); i++; }\n2) i=1; while (true) { if (i*i > 20) break; print(i + " "); i++; }',
              answer: 'W1: 1 2 4 5 7 8 10\nW2: 1 2 3 4 (breaks at i = 5 since 25 > 20)',
            },
            {
              question: 'W3:\nint i = 1; while (i <= 15) { if (i % 4 == 0) { i += 2; continue; } System.out.print(i + " "); i++; }',
              answer: '1 2 3 (4->6) 6 7 (8->10) 10 11 (12->14) 14 15. Output: 1 2 3 6 7 10 11 14 15',
            },
            {
              question: 'W4 & W5:\n4) i=5; while (true) { if (i%7==0) { print("Found it: " + i); break; } i++; }\n5) i=10; while (i > 0) { if (i%2==0) { i -= 3; continue; } print(i + " "); i--; }',
              answer: 'W4: Found it: 7\nW5 trace: 10 (even -> 7), 7 prints (7->6), 6 (even -> 3), 3 prints (3->2), 2 (even -> -1), loop ends! Output: 7 3',
            },
            {
              question: 'DW1–DW4 (do-while snippets):\n1) i=1; do { if (i==4) { i++; continue; } print(i+" "); i++; } while (i<=6);\n2) i=1; do { if (i==5) break; print(i+" "); i++; } while (i<=10);\n3) i=1; do { if (i%2==0) { i++; continue; } print(i+" "); i++; } while (i<=10);\n4) i=1; do { if (i==3) { i++; continue; } if (i==6) break; print(i+" "); i++; } while (i<=10);',
              answer: 'DW1: 1 2 3 5 6\nDW2: 1 2 3 4\nDW3: 1 3 5 7 9\nDW4: 1 2 4 5',
            },
            {
              question: 'Test on Loops (Section B — Non-Nested Q1, Q2, Q3, Q6, Q7):\n1) for (int i=1; i<=5; i+=2) print(i+" ");\n2) int x=5; while (x>0) x=x-2; print(x+" ");  (NOTE: no braces!)\n3) int n=10; do { print(n+" "); n+=5; } while (n<20);\n6) for (int i=1; i<=6; i++) { if (i==4) continue; print(i+" "); }\n7) int a=1; while (a<=10) { if (a==5) break; print(a+" "); a++; }',
              answer: '1) 1 3 5\n2) -1  (Careful! Without braces, print is OUTSIDE the while loop! x goes 5→3→1→-1, then prints -1 once!)\n3) 10 15\n6) 1 2 3 5 6\n7) 1 2 3 4',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: SOLVED SNIPPETS — LEVEL 2 (LOOP SNIPPETS + PRACTICE SET + FINAL BOSS)
    // =========================================================================
    {
      id: 'c9-iter-snippets-level2',
      title: '7. Solved Loop Snippets — Level 2 (37 Hard Drills + Final Boss)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Set A: All 17 Drills from Loop Snippets Sheet (Solved & Error-Checked)',
          qa: [
            {
              question: 'LS 1 & LS 2 (Conversions + Bug Checks):\n1) int i = 0, x = 0; while (i <= 20) { println(i); x++; i++; } -> Convert to for.\n2) for (int x = 0, c = 0; c <= 10; c = c - 2) x++; -> Note syntax fix & convert to do-while.',
              answer: '1) for (int i = 0, x = 0; i <= 20; i++, x++) System.out.println(i);\n2) Note: Original "for (int x=0; int c=0; ...)" has a syntax error (cannot use two semicolons/types in init; use comma: int x = 0, c = 0). Also c = c - 2 makes c go 0, -2, -4... causing an infinite loop since c <= 10 stays true! Do-while conversion:\nint x = 0, c = 0; do { x++; c = c - 2; } while (c <= 10);',
            },
            {
              question: 'LS 3 (Null Loop):\nint m = 2, n = 15;\nfor (int i = 1; i < 5; i++); m++; --n;\nSystem.out.println("m=" + m); System.out.println("n=" + n);',
              answer: 'Null loop terminates at ";". Both m++ and --n run ONCE after the loop: m=3, n=14.',
            },
            {
              question: 'LS 4 & LS 5 (Rewrite & Output):\n4) int f=1; for (int i=1; i<5; i++) { f*=i; println(f); } -> while\n5) for (int i=5; i>=0; i-=2) { println(i*i); } -> do-while',
              answer: '4) while: int f=1, i=1; while (i<5) { f*=i; println(f); i++; }  → Output: 1, 2, 6, 24\n5) do-while: int i=5; do { println(i*i); i-=2; } while (i>=0);  → Output: 25, 9, 1',
            },
            {
              question: 'LS 6 & LS 7:\n6) int n1 = 20, n2 = 30; for (int i = 1; i < n1 - n2; i++) println(n1 - i);\n7) Assuming int a = 0, b = 5: for (int i = 0; i < 6; i++, a++) a += 3; b--; println("a=" + a + ", b=" + b);',
              answer: '6) n1 - n2 = -10. Condition 1 < -10 is FALSE immediately → 0 executions, NO output!\n7) Without braces, ONLY "a += 3;" is inside the loop (6 iterations × (+3 +1) = +24 → a = 24), and b-- runs ONCE outside (b = 4).',
            },
            {
              question: 'LS 8 (Tricky Body Modification):\nfor (int i = 15; i > 1; i -= 2) { if (i > 10) System.out.println(i++); else System.out.println(i--); }',
              answer: 'When i > 10, net change per step is (+1 − 2) = −1. When i <= 10, net change is (−1 − 2) = −3!\nOutput (on separate lines): 15, 14, 13, 12, 11, 10, 7, 4',
            },
            {
              question: 'LS 9, LS 10 & LS 11 (Output + Execution Count):\n9) int p = 200; while (true) { if (p < 100) break; p -= 20; } println(p);\n10) int x = 5, y = 50; while (x <= y) { y /= x; println(y); }\n11) int k = 1, i = 2; while (++i < 6) k *= i; println(k);',
              answer: '9) Output: 80 | Loop entered 7 times (6 subtractions 200→180→160→140→120→100→80, breaks on 7th).\n10) Output: 10 then 2 | Executed 2 times.\n11) Output: 60 (1×3×4×5) | Executed 3 times.',
            },
            {
              question: 'LS 12 & LS 13 (Postfix Condition Traps):\n12) int i = 1; while (i++ < 3) { i++; print(i + " "); } print(i);\n13) int i = 1; while (i++ < 1) { i++; print(i + " "); } print(i);',
              answer: '12) Check 1: 1<3 true (i→2), body i++→3 prints "3 ". Check 2: 3<3 false (i→4), loop ends, prints 4 → Output: 3 4\n13) Check 1: 1<1 false (i→2), body runs 0 times, prints 2 → Output: 2',
            },
            {
              question: 'LS 14 & LS 15 (Find Errors):\n14) while (ctr != 10); { ctr = 1; sum = sum + a; ctr = ctr + 1; }\n15) int x = 50, y = 5; while (x >= y) { Y = x / y; println(y + " "); }',
              answer: '14) Two errors: (1) Semicolon after while(ctr != 10); creates an infinite null loop! (2) Resetting ctr = 1 inside the loop would ALSO cause an infinite loop (initialize ctr = 1 BEFORE the loop!).\n15) Compile-time error: uppercase Y is undeclared (case-sensitivity!). Even if fixed to y = x / y, y oscillates 10 → 5 → 10 → 5 forever (infinite loop)!',
            },
            {
              question: 'LS 16 & LS 17 (Output + Execution Count):\n16) int x = 1, i = 1; while (i++ < 5) { if (i == 2) continue; x *= i; } println(x);\n17) int x = 1000, y = 9, z = 5; do { x = x / y; z = z++ + 1; } while (y <= x); println(x); println(z);',
              answer: '16) i becomes 2 (skipped), 3 (x=3), 4 (x=12), 5 (x=60). Output: 60 (4 iterations).\n17) Trace: Iter 1: x=111, z=6; Iter 2: x=12, z=7; Iter 3: x=1, z=8 (9<=1 false). Executed 3 times. Output: 1 then 8.',
            },
          ],
        },
        {
          heading: 'Set B: Practice Set Drills (Q1 – Q18) + New Level Unlocked (Q19–Q20) + Final Boss',
          qa: [
            {
              question: 'PS Q1–Q6 (Conversions & Errors):\n1) Convert to while: for (int j = 10; j > 0; j -= 2) println(j);\n2) Convert to do-while: int x = 0; while (x < 15) x += 3;\n3) Rewrite as for & output: int a = 5, b = 12; while (a <= b) { println("a = " + a); a += 2; b--; }\n5) Fix error: int count = 1; while (count <= 10); { println(count); count++; }\n6) Rewrite as while & output: int m = 4; for (int n = 1; n <= 3; n++) m += n; println("m = " + m);',
              answer: '1) int j = 10; while (j > 0) { println(j); j -= 2; }\n2) int x = 0; do { x += 3; } while (x < 15);\n3) for (int a = 5, b = 12; a <= b; a += 2, b--) println("a = " + a); → Prints a = 5, a = 7, a = 9 (stops when a=11, b=9).\n5) Remove the semicolon after while (count <= 10) — otherwise infinite null loop!\n6) int m = 4, n = 1; while (n <= 3) { m += n; n++; } println("m = " + m); → Output: m = 10.',
            },
            {
              question: 'PS Q7–Q10 (Output + Executions):\n7) int a=2, b=8; while (a < b) { a *= 2; b -= 3; println("a = " + a + ", b = " + b); }\n8) int k=3; for (int i=1; i<=4; i++) { k += i; println("k = " + k); }\n9) Fix error: int ctr=0; while (ctr != 5) ctr++; { println("Counter: " + ctr); }\n10) int p=50; while (p >= 5) { p /= 2; println(p); }',
              answer: '7) 2 runs → "a = 4, b = 5" then "a = 8, b = 2".\n8) 4 runs → k = 4, 6, 9, 13.\n9) Logical error: ctr++ is the sole body of while, so { println... } runs only ONCE after loop (prints Counter: 5). Put ctr++ inside the braces!\n10) 4 runs → 25, 12, 6, 3.',
            },
            {
              question: 'PS Q11–Q18 (Output + Executions):\n11) int a=2, b=1; while (b++ < 5) a *= b; println(a);\n12) int x=10; while (--x > 5) print(x + " "); print(x);\n13) int n=3, m=2; while (n-- > 0) { m += n; print(m + " "); } println(n);\n14) int p=4, q=1; while (q++ < p) { p--; print(p + " "); } println(q);\n15) int a=50; while (true) { if (a <= 0) break; a -= 15; } println(a);\n16) int n=300; while (true) { if (n <= 50) break; n -= 60; } println(n);\n17) int a=1; for (int i=1; i<5; i++) { if (i == 3) continue; a *= i; } println(a);\n18) int p=5, k=1; while (k++ < 4) { if (k == 2) continue; p -= k; } println(p);',
              answer: '11) 240 (4 runs: 2×2×3×4×5)\n12) 9 8 7 6 5 (4 runs)\n13) 4 5 5 -1 (3 runs)\n14) 3 2 4 (2 runs)\n15) -10 (entered 5 times)\n16) 0 (entered 6 times)\n17) 8 (1×2×4)\n18) -2 (3 runs: skips k=2, subtracts 3 and 4 from 5)',
            },
            {
              question: 'NEW LEVEL UNLOCKED — Q19:\nint a = 1, b = 10;\nfor (int i = 1; i <= 4; i++) {\n    while (b-- > 5) {\n        if (b % 2 == 0) continue;\n        a += b;\n        if (a % 3 == 0) break;\n    }\n    a *= i;\n}\nSystem.out.println("a = " + a); System.out.println("b = " + b);',
              answer: 'Dry Run:\n• i=1: b-- tests 10(b→9, a=10), 9(b→8 skip), 8(b→7, a=17), 7(b→6 skip), 6(b→5, a=22), 5>5 FALSE (b→4!). a *= 1 → 22.\n• i=2: 4>5 FALSE (b→3!). a *= 2 → 44.\n• i=3: 3>5 FALSE (b→2!). a *= 3 → 132.\n• i=4: 2>5 FALSE (b→1!). a *= 4 → 528.\nNotice b-- STILL decrements every time the while condition fails!',
              code: `a = 528
b = 1`,
            },
            {
              question: 'NEW LEVEL UNLOCKED — Q20:\nint x = 2, y = 8, z = 1;\nfor (int i = 1; i <= 3; i++) {\n    while (x < y) {\n        if (x % 2 != 0) { x += 3; continue; }\n        z += x; x++;\n        if (z % 4 == 0) { z /= 2; break; }\n    }\n    y -= i; x += y;\n}\nSystem.out.println("x = " + x + ", y = " + y + ", z = " + z);',
              answer: 'Dry Run:\n• i=1: x=2(even)→z=3,x=3; x=3(odd)→x=6; x=6(even)→z=9,x=7; x=7(odd)→x=10 (10<8 false). Then y=8-1=7, x=10+7=17.\n• i=2: 17<7 false. y=7-2=5, x=17+5=22.\n• i=3: 22<5 false. y=5-3=2, x=22+2=24.',
              code: `x = 24, y = 2, z = 9`,
            },
            {
              question: 'FINAL BOSS!! Trace result and sum:\nString result = ""; int sum = 0;\nouterLoop: for (int i = 65; i < 70; i++) {\n    int x = i, y = 0;\n    while (x > 60) {\n        if (x % 2 == 0) { x -= 3; continue outerLoop; }\n        char ch = (char) x;\n        y = ch + i;\n        result += Integer.toString(y).charAt(1);\n        if (y % 5 == 0) { sum += y; x -= 2; } else { x -= 4; }\n    }\n    if (result.length() % 2 == 0) continue outerLoop;\n    sum += i;\n}\nSystem.out.println("Result: " + result);\nSystem.out.println("Sum: " + sum);',
              answer: 'Step-by-Step Trace:\n• i=65: x=65→y=130(charAt(1)=\'3\', sum=130, x=63) → y=128(\'2\', x=59). result="32" (len 2 even → skips +65).\n• i=66: x=66 even → continue outerLoop immediately.\n• i=67: x=67→y=134(\'3\', x=63) → y=130(\'3\', sum=260, x=61) → y=128(\'2\', x=57). result="32332" (len 5 odd → sum += 67 → 327).\n• i=68: x=68 even → continue outerLoop immediately.\n• i=69: x=69→y=138(\'3\', x=65) → y=134(\'3\', x=61) → y=130(\'3\', sum=457, x=59). result="32332333" (len 8 even → skips +69).',
              code: `Result: 32332333
Sum: 457`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 8: COMPLETE PROGRAMMING BANK (ALL DRIVE LOOP EXAM PROGRAMS)
    // =========================================================================
    {
      id: 'c9-iter-programming-bank',
      title: '8. Complete Programming Bank (All 9 Solved Class 9 Loop Exam Programs)',
      readTime: '20 min read',
      blocks: [
        {
          heading: 'Programs 1 to 4 (From TEST ON PROGRAMMING — Class 9 Loops)',
          bullets: [
            'Program 1 (Menu): Check whether an input number is a Niven (Harshad) Number or a Perfect Number based on user’s choice.',
            'Program 2 (Menu): Check whether an input number is a Spy Number or a Special 2-Digit Number based on user’s choice.',
            'Program 3: Check whether a number is a Prime-Palindrome Number (both Prime and Palindrome).',
            'Program 4: Input marks of 30 students and calculate Class Average, Highest Marks, and Lowest Marks.',
          ],
          qa: [
            {
              question: 'Show Solutions: Programs 1 & 2 (Menu: Niven/Perfect & Spy/Special 2-Digit)',
              answer: 'Clean switch-case menus with digit extraction and proper-divisor loops.',
              code: `import java.util.Scanner;

// Program 1: Menu — Niven (Harshad) or Perfect Number
class NivenOrPerfect {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();
        System.out.println("1. Check Niven Number\\n2. Check Perfect Number");
        System.out.print("Enter choice: ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                int temp = n, dSum = 0;
                while (temp > 0) { dSum += temp % 10; temp /= 10; }
                System.out.println(dSum != 0 && n % dSum == 0 ? "Niven Number" : "Not a Niven Number");
                break;
            case 2:
                int fSum = 0;
                for (int i = 1; i < n; i++) if (n % i == 0) fSum += i;
                System.out.println(fSum == n && n > 0 ? "Perfect Number" : "Not a Perfect Number");
                break;
            default:
                System.out.println("Invalid choice!");
        }
    }
}

// Program 2: Menu — Spy Number or Special 2-Digit Number
class SpyOrSpecial {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();
        System.out.println("1. Check Spy Number\\n2. Check Special 2-Digit Number");
        System.out.print("Enter choice: ");
        int ch = sc.nextInt();

        int temp = n, sum = 0, prod = 1;
        while (temp > 0) { int d = temp % 10; sum += d; prod *= d; temp /= 10; }

        switch (ch) {
            case 1:
                System.out.println(sum == prod ? "Spy Number" : "Not a Spy Number");
                break;
            case 2:
                if (n >= 10 && n <= 99 && (sum + prod == n))
                    System.out.println("Special 2-Digit Number");
                else
                    System.out.println("Not a Special 2-Digit Number");
                break;
            default:
                System.out.println("Invalid choice!");
        }
    }
}`,
            },
            {
              question: 'Show Solutions: Programs 3 & 4 (Prime-Palindrome & 30-Student Class Stats)',
              answer: 'In Class Stats, initialize highest = Integer.MIN_VALUE and lowest = Integer.MAX_VALUE so any valid mark range works cleanly.',
              code: `import java.util.Scanner;

// Program 3: Prime-Palindrome Check
class PrimePalindrome {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        int n = sc.nextInt();

        int factors = 0;
        for (int i = 1; i <= n; i++) if (n % i == 0) factors++;

        int temp = n, rev = 0;
        while (temp > 0) { rev = rev * 10 + (temp % 10); temp /= 10; }

        if (factors == 2 && rev == n) System.out.println(n + " is a Prime-Palindrome Number.");
        else System.out.println(n + " is NOT a Prime-Palindrome Number.");
    }
}

// Program 4: Marks of 30 Students (Average, Highest, Lowest)
class ClassMarksStats {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        double total = 0;
        double highest = Double.NEGATIVE_INFINITY;
        double lowest = Double.POSITIVE_INFINITY;

        for (int i = 1; i <= 30; i++) {
            System.out.print("Enter marks of student " + i + ": ");
            double m = sc.nextDouble();
            total += m;
            if (m > highest) highest = m;
            if (m < lowest) lowest = m;
        }

        System.out.println("Class Average = " + (total / 30.0));
        System.out.println("Highest Marks = " + highest);
        System.out.println("Lowest Marks  = " + lowest);
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 5 to 9 (Digit Factorials, Duck/Pronic, Automorphic/Tech & Prime Range Sum)',
          bullets: [
            'Program 5 (Loops Test Q5): Input a number and print the factorial of EACH digit (d! = 1 × 2 × ... × d; note 0! = 1).',
            'Program 6 (Loops Test Q6 — Menu): Check Duck Number (contains 0, does not start with 0) or Pronic Number (k × (k + 1)).',
            'Program 7 (Loops Test Q7 — Menu): Check Automorphic Number or Tech Number.',
            'Program 8 (Test on Loops Q3): Input two integers a and b; calculate and display the sum of all prime numbers between a and b (both inclusive).',
            'Program 9 (Menu Series): Input choice — (1) Print 0, 3, 8, 15... up to Nth term; (2) Find S = (1+2)/(2+3) − (2+3)/(3+4) + (3+4)/(4+5) − ... up to Nth term.',
          ],
          qa: [
            {
              question: 'Show Solutions: Programs 5 & 8 (Factorial of Each Digit & Sum of Primes in [a, b])',
              answer: 'In Program 5, initializing long f = 1; handles 0! = 1 automatically because the loop 1..0 executes 0 times.',
              code: `import java.util.Scanner;

// Program 5: Factorial of Each Digit
class DigitFactorials {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        if (n == 0) {
            System.out.println("0! = 1");
            return;
        }
        while (n > 0) {
            int d = n % 10;
            long f = 1;
            for (int i = 1; i <= d; i++) f *= i;
            System.out.println(d + "! = " + f);
            n /= 10;
        }
    }
}

// Program 8: Sum of All Prime Numbers Between a and b (Both Inclusive)
class PrimeRangeSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a and b: ");
        int a = sc.nextInt(), b = sc.nextInt();

        int start = Math.min(a, b), end = Math.max(a, b);
        int sum = 0;

        for (int num = start; num <= end; num++) {
            int c = 0;
            for (int i = 1; i <= num; i++) if (num % i == 0) c++;
            if (c == 2) sum += num;
        }
        System.out.println("Sum of primes between " + start + " and " + end + " = " + sum);
    }
}`,
            },
            {
              question: 'Show Solutions: Programs 6 & 7 (Menu: Duck/Pronic & Automorphic/Tech)',
              answer: 'For Duck Number, reading the input as a String or checking leading zero handles cases like "0123" accurately!',
              code: `import java.util.Scanner;

// Program 6: Menu — Duck Number or Pronic Number
class DuckOrPronic {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Check Duck Number\\n2. Check Pronic Number");
        System.out.print("Enter choice: ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                System.out.print("Enter number: ");
                String s = sc.next();
                boolean isDuck = (s.charAt(0) != '0' && s.indexOf('0') != -1);
                System.out.println(isDuck ? "Duck Number" : "Not a Duck Number");
                break;
            case 2:
                System.out.print("Enter number: ");
                int n = sc.nextInt();
                boolean isPronic = false;
                for (int k = 0; k * (k + 1) <= n; k++) {
                    if (k * (k + 1) == n) { isPronic = true; break; }
                }
                System.out.println(isPronic ? "Pronic Number" : "Not a Pronic Number");
                break;
            default:
                System.out.println("Invalid choice!");
        }
    }
}

// Program 7: Menu — Automorphic Number or Tech Number
class AutomorphicOrTech {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();
        System.out.println("1. Check Automorphic Number\\n2. Check Tech Number");
        System.out.print("Enter choice: ");
        int ch = sc.nextInt();

        int temp = n, digits = 0, pow10 = 1;
        while (temp > 0) { digits++; pow10 *= 10; temp /= 10; }

        switch (ch) {
            case 1:
                long sq = (long) n * n;
                System.out.println(sq % pow10 == n ? "Automorphic Number" : "Not an Automorphic Number");
                break;
            case 2:
                if (digits > 0 && digits % 2 == 0) {
                    int div = (int) Math.pow(10, digits / 2);
                    int h1 = n / div, h2 = n % div;
                    System.out.println((h1 + h2) * (h1 + h2) == n ? "Tech Number" : "Not a Tech Number");
                } else {
                    System.out.println("Not a Tech Number");
                }
                break;
            default:
                System.out.println("Invalid choice!");
        }
    }
}`,
            },
          ],
        },
      ],
    },
  ],
};