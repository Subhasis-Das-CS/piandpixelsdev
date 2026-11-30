export const recursionTopic = {
  id: 'c11-recursion',
  title: 'Recursion (Recurrence Relations & ISC Programs)',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: THEORY, CALL STACK, TYPES & RECURSION VS ITERATION
    // =========================================================================
    {
      id: 'c11-recursion-theory-stack',
      title: '1. Recursion Theory: Base Case, Call Stack, Types & Recursion vs Iteration',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'What is Recursion in Java?',
          paragraphs: [
            'Recursion is a programming technique in which a method calls itself — either directly or indirectly — to solve a problem by breaking it down into smaller sub-problems of the exact same type until a stopping condition (base case) is met.',
            'Every recursive algorithm is modeled formally as a piecewise mathematical Recurrence Relation: defining a function f(n) directly at its base case(s) and expressing f(n) in terms of f applied to strictly smaller inputs.',
          ],
          callout: {
            type: 'tip',
            title: 'Full Companion Lecture Video (Subhasis Sir — 1 hr 3 min)',
            text: 'Watch the complete live class "Recursion ISC | JAVA (Recursion with Recurrence Relations)" at: https://youtu.be/NVbuFYrKRdg — every mathematical derivation, dry run, and Java function from the lecture is covered in Subtopics 2 & 3 below.',
          },
        },
        {
          heading: 'Two Essential Components of Every Recursive Method',
          steps: [
            'Base Case (Stopping Condition): The simplest input whose value is known directly without further recursion (for example, n = 0 returning 0 for additive recurrences or 1 for multiplicative recurrences). Prevents infinite recursion and StackOverflowError.',
            'Recursive Case (Inductive Step): Expresses the current problem in terms of one or more strictly smaller instances of the same function, guaranteeing convergence toward the base case.',
          ],
        },
        {
          heading: 'How Recursion Works in JVM Memory (Call Stack & Stack Unwinding)',
          paragraphs: [
            'Every time a recursive method calls itself, the JVM pushes a new Stack Frame (holding its own copy of parameters, local variables, and return address) onto the Call Stack (following the LIFO — Last-In, First-Out principle).',
            'Once the base case is reached, calls stop stacking and begin returning values in reverse order — popping frames off the stack one by one. This return phase is called Stack Unwinding (Backtracking).',
          ],
          codeTitle: 'Call Stack Growth & Unwinding Trace for sum(5) = 15',
          code: `PUSHING FRAMES (Winding Down)            POPPING FRAMES (Stack Unwinding)
sum(5) = 5 + sum(4)                      5 + 10 = 15  <-- Final Return!
  sum(4) = 4 + sum(3)                    4 + 6  = 10
    sum(3) = 3 + sum(2)                  3 + 3  = 6
      sum(2) = 2 + sum(1)                2 + 1  = 3
        sum(1) = 1 + sum(0)              1 + 0  = 1
          sum(0) --> BASE CASE returns 0 ----------------^`,
        },
        {
          heading: 'Four Types of Recursion & Choosing void vs Returning Methods',
          table: {
            headers: ['Type of Recursion', 'Definition', 'Example'],
            rows: [
              ['1. Direct Recursion', 'A method calls itself directly inside its own body.', 'fact(n) calls fact(n - 1).'],
              ['2. Indirect Recursion', 'Method A calls Method B, and Method B calls Method A (mutual recursion).', 'isEven(n) calls isOdd(n - 1), and isOdd(n) calls isEven(n - 1).'],
              ['3. Tail Recursion', 'The recursive call is the VERY LAST operation executed before returning — no pending computation remains after the call returns.', 'return reverse(n / 10, r * 10 + n % 10);'],
              ['4. Non-Tail (Head) Recursion', 'Additional computation remains AFTER the recursive call returns (during stack unwinding).', 'return n * fact(n - 1);'],
            ],
          },
          bullets: [
            'When to use a Returning Recursive Method (int, double, boolean, String): Whenever you need a single final accumulated value (sum, factorial, power, palindrome check, reverse, base conversion).',
            'When to use a void Recursive Method: Whenever there is no single accumulated return value — e.g., printing sequences/patterns directly or mutating an array in-place.',
            'Tail-Call Optimization in Java: The JVM does NOT perform automatic tail-call optimization — excessively deep recursion will still throw StackOverflowError.',
          ],
        },
        {
          heading: 'Recursion vs Iteration (ISC 2-Mark Table)',
          table: {
            headers: ['Basis of Difference', 'Recursion', 'Iteration (Loops)'],
            rows: [
              ['Mechanism', 'Method calls itself repeatedly.', 'Repeats a block using for, while, or do-while.'],
              ['Termination', 'Controlled by a Base Case.', 'Controlled by a loop test condition.'],
              ['Memory Usage', 'High — each call allocates a new Stack Frame on the Call Stack.', 'Low — reuses the same local variables in O(1) stack space.'],
              ['Speed / Overhead', 'Slower due to repeated method call/return overhead.', 'Faster (no stack frame push/pop overhead).'],
              ['Infinite Failure Mode', 'Throws StackOverflowError once stack memory fills.', 'Runs endlessly (infinite loop) without stack overflow.'],
              ['Best Suited For', 'Naturally recursive / hierarchical problems (Fibonacci, Trees, Tower of Hanoi, Divide & Conquer).', 'Simple linear counting and large input ranges where speed/memory matter.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: LECTURE MASTERCLASS PART 1 — MATHEMATICAL RECURRENCE RELATIONS
    // =========================================================================
    {
      id: 'c11-recursion-lecture-part1',
      title: '2. Lecture Masterclass Part 1: Recurrence Relations (Sum, Factorial, Power, Series & Fibonacci)',
      readTime: '14 min read',
      blocks: [
        {
          heading: '1. Sum of First n Natural Numbers',
          paragraphs: [
            'Since the sum of the first 5 numbers equals 5 plus the sum of the first 4 numbers, generalizing for any non-negative integer n yields a first-order additive recurrence with base case 0 (the additive identity):',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — Sum of First n Natural Numbers',
              latex: String.raw`S(n) = \begin{cases} 0 & \text{if } n = 0 \\ n + S(n - 1) & \text{if } n \ge 1 \end{cases}`,
            },
          ],
          codeTitle: 'Java Implementation — sum(int n)',
          code: `static int sum(int n) {
    if (n == 0) {
        return 0;
    } else {
        return n + sum(n - 1);
    }
}`,
        },
        {
          heading: '2. Factorial (n!) and Exponentiation (a^b)',
          paragraphs: [
            'For any product-based recurrence, the base case returns 1 (the multiplicative identity — returning 0 would collapse the entire product to 0).',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — Factorial F(n) = n!',
              latex: String.raw`F(n) = \begin{cases} 1 & \text{if } n = 0 \\ n \cdot F(n - 1) & \text{if } n \ge 1 \end{cases}`,
            },
            {
              label: 'Recurrence Relation — Power P(a, b) = a^b',
              latex: String.raw`P(a, b) = \begin{cases} 1 & \text{if } b = 0 \\ a \cdot P(a, b - 1) & \text{if } b \ge 1 \end{cases}`,
            },
          ],
          codeTitle: 'Java Implementation — fact(int n) & power(int a, int b)',
          code: `static int fact(int n) {
    if (n == 0) {
        return 1;
    } else {
        return n * fact(n - 1);
    }
}

static int power(int a, int b) {
    if (b == 0) {
        return 1;
    } else {
        return a * power(a, b - 1);
    }
}`,
        },
        {
          heading: '3. Fractional Custom Series (Non-Zero Starting Term)',
          paragraphs: [
            'Consider the series starting at n = 2. Stripping off the n-th term leaves the sum up to n − 1. Because the first valid term is at n = 2, the base case stops whenever n < 2 by returning 0.',
          ],
          mathBlocks: [
            {
              label: 'Series Expansion',
              latex: String.raw`S(x, y, n) = \frac{x^2}{y^3} + \frac{x^3}{y^4} + \frac{x^4}{y^5} + \dots + \frac{x^n}{y^{n+1}}`,
            },
            {
              label: 'Recurrence Relation — Custom Fractional Series',
              latex: String.raw`S(x, y, n) = \begin{cases} 0 & \text{if } n < 2 \\[6pt] \dfrac{x^n}{y^{n+1}} + S(x, y, n - 1) & \text{if } n \ge 2 \end{cases}`,
            },
          ],
          codeTitle: 'Java Implementation — seriesSum(double x, double y, int n)',
          code: `static double seriesSum(double x, double y, int n) {
    if (n < 2) {
        return 0.0;
    } else {
        return (Math.pow(x, n) / Math.pow(y, n + 1)) + seriesSum(x, y, n - 1);
    }
}`,
        },
        {
          heading: '4. Second-Order Recurrence: n-th Fibonacci Term & Pure-Recursive Fibonacci Sum',
          paragraphs: [
            'In the 0-indexed Fibonacci sequence (0, 1, 1, 2, 3, 5, 8, ...), each term depends on two preceding terms, making it a second-order recurrence with two base cases. Combining F(n) with a second recurrence computes the cumulative Fibonacci sum without loops.',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — n-th Fibonacci Term',
              latex: String.raw`F(n) = \begin{cases} 0 & \text{if } n = 0 \\ 1 & \text{if } n = 1 \\ F(n - 1) + F(n - 2) & \text{if } n \ge 2 \end{cases}`,
            },
            {
              label: 'Recurrence Relation — Sum of Fibonacci Terms F(0) through F(n)',
              latex: String.raw`S_F(n) = \begin{cases} 0 & \text{if } n = 0 \\ F(n) + S_F(n - 1) & \text{if } n \ge 1 \end{cases}`,
            },
          ],
          codeTitle: 'Java Implementation — fib(int n) & sumFib(int n)',
          code: `static int fib(int n) {
    if (n == 0) return 0;
    else if (n == 1) return 1;
    else return fib(n - 1) + fib(n - 2);
}

static int sumFib(int n) {
    if (n == 0) return 0;
    else return fib(n) + sumFib(n - 1);
}`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: LECTURE MASTERCLASS PART 2 — DIGITS, STRINGS, PRIMES & BASES
    // =========================================================================
    {
      id: 'c11-recursion-lecture-part2',
      title: '3. Lecture Masterclass Part 2: Digits, Palindromes, √n Prime & Base Conversions',
      readTime: '16 min read',
      blocks: [
        {
          heading: '1. Digit-Oriented Recursion: Sum & Product of Digits',
          paragraphs: [
            'For any positive integer n, integer division by 10 separates the last digit (n mod 10) from the remaining prefix (⌊n / 10⌋), immediately defining both digit recurrences.',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — Sum of Digits',
              latex: String.raw`D_{\text{sum}}(n) = \begin{cases} 0 & \text{if } n = 0 \\[6pt] (n \bmod 10) + D_{\text{sum}}\!\left(\left\lfloor \dfrac{n}{10} \right\rfloor\right) & \text{if } n > 0 \end{cases}`,
            },
            {
              label: 'Recurrence Relation — Product of Digits (for n > 0)',
              latex: String.raw`D_{\text{prod}}(n) = \begin{cases} 1 & \text{if } n = 0 \\[6pt] (n \bmod 10) \cdot D_{\text{prod}}\!\left(\left\lfloor \dfrac{n}{10} \right\rfloor\right) & \text{if } n > 0 \end{cases}`,
            },
          ],
          codeTitle: 'Java Implementation — sumDigits(int n) & prodDigits(int n)',
          code: `static int sumDigits(int n) {
    if (n == 0) return 0;
    else return (n % 10) + sumDigits(n / 10);
}

static int prodDigits(int n) {
    if (n == 0) return 1;
    else return (n % 10) * prodDigits(n / 10);
}`,
        },
        {
          heading: '2. Reverse a Number & Number Palindrome (Tail-Recursive Accumulator)',
          paragraphs: [
            'Passing an accumulator r (initialized to 0) eliminates global variables completely. For Number Palindrome, a third parameter N preserves the original number down to the base case for direct comparison.',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — Reverse of a Number (Initial Call: R(n, 0))',
              latex: String.raw`R(n, r) = \begin{cases} r & \text{if } n = 0 \\[6pt] R\!\left(\left\lfloor \dfrac{n}{10} \right\rfloor,\; 10r + (n \bmod 10)\right) & \text{if } n > 0 \end{cases}`,
            },
            {
              label: 'Recurrence Relation — Number Palindrome Check (Initial Call: Pal(N, 0, N))',
              latex: String.raw`\operatorname{Pal}(n, r, N) = \begin{cases} (r = N) & \text{if } n = 0 \\[6pt] \operatorname{Pal}\!\left(\left\lfloor \dfrac{n}{10} \right\rfloor,\; 10r + (n \bmod 10),\; N\right) & \text{if } n > 0 \end{cases}`,
            },
          ],
          codeTitle: 'Java Implementation — reverse(int n, int r) & pal(int n, int r, int num)',
          code: `static int reverse(int n, int r) {
    if (n == 0) return r;
    int d = n % 10;
    return reverse(n / 10, r * 10 + d);
}

static boolean pal(int n, int r, int num) {
    if (n == 0) {
        return r == num;
    }
    int d = n % 10;
    return pal(n / 10, r * 10 + d, num);
}`,
        },
        {
          heading: '3. String Palindrome Check (Two-Pointer Approach)',
          paragraphs: [
            'Start with left pointer f = 0 and right pointer l = |s| − 1. Compare symmetric characters s[f] and s[l] while shrinking inward; crossing pointers (f ≥ l) proves symmetry without allocating extra Strings.',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — Two-Pointer String Palindrome (Initial Call: f = 0, l = |s| − 1)',
              latex: String.raw`\operatorname{isPalin}(s, f, l) = \begin{cases} \text{true} & \text{if } f \ge l \\ \text{false} & \text{if } f < l \text{ and } s[f] \neq s[l] \\ \operatorname{isPalin}(s, f + 1, l - 1) & \text{if } f < l \text{ and } s[f] = s[l] \end{cases}`,
            },
          ],
          codeTitle: 'Java Implementation — isPalin(String s, int f, int l)',
          code: `static boolean isPalin(String s, int f, int l) {
    if (f >= l) {
        return true;
    } else if (s.charAt(f) != s.charAt(l)) {
        return false;
    } else {
        return isPalin(s, f + 1, l - 1);
    }
}`,
        },
        {
          heading: '4. Optimized Recursive Prime Check (√n Factor-Pairing Logic)',
          paragraphs: [
            'Divisors of any composite number occur in symmetric pairs around √n. Testing candidate divisors i = 2, 3, ... up to i² ≤ n suffices to determine primality.',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — √n Prime Check (Initial Call: isPrime(n, 2))',
              latex: String.raw`\operatorname{isPrime}(n, i) = \begin{cases} \text{false} & \text{if } n < 2 \\ \text{true} & \text{if } n \ge 2 \text{ and } i^2 > n \\ \text{false} & \text{if } n \ge 2,\; i^2 \le n \text{ and } n \bmod i = 0 \\ \operatorname{isPrime}(n, i + 1) & \text{otherwise} \end{cases}`,
            },
          ],
          codeTitle: 'Java Implementation — isPrime(int n, int i)',
          code: `static boolean isPrime(int n, int i) {
    if (n < 2) {
        return false;
    }
    if (i * i > n) {
        return true;
    }
    if (n % i == 0) {
        return false;
    }
    return isPrime(n, i + 1);
}`,
          callout: {
            type: 'warning',
            title: 'Base-Case Order Matters for n = 1',
            text: 'Always check n < 2 BEFORE i * i > n. Otherwise, calling isPrime(1, 2) evaluates 2² > 1 as true and wrongly classifies 1 as prime.',
          },
        },
        {
          heading: '5. Recursive Number System Conversions (Decimal ↔ Binary)',
          paragraphs: [
            'Decimal-to-Binary shifts the recursive binary prefix left by one decimal place (multiplying by 10) and appends the remainder bit (n mod 2). Binary-to-Decimal can be written either with positional weight 2^k or in the 1-parameter factored form.',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — Decimal to Binary',
              latex: String.raw`B(n) = \begin{cases} 0 & \text{if } n = 0 \\[6pt] 10 \cdot B\!\left(\left\lfloor \dfrac{n}{2} \right\rfloor\right) + (n \bmod 2) & \text{if } n > 0 \end{cases}`,
            },
            {
              label: 'Recurrence Relation — Binary to Decimal (2-Parameter Positional Form, Initial k = 0)',
              latex: String.raw`D(n, k) = \begin{cases} 0 & \text{if } n = 0 \\[6pt] D\!\left(\left\lfloor \dfrac{n}{10} \right\rfloor,\; k + 1\right) + (n \bmod 10) \cdot 2^k & \text{if } n > 0 \end{cases}`,
            },
            {
              label: 'Recurrence Relation — Binary to Decimal (1-Parameter Factored Form)',
              latex: String.raw`D(n) = \begin{cases} 0 & \text{if } n = 0 \\[6pt] 2 \cdot D\!\left(\left\lfloor \dfrac{n}{10} \right\rfloor\right) + (n \bmod 10) & \text{if } n > 0 \end{cases}`,
            },
          ],
          codeTitle: 'Java Implementation — decToBin, binToDec & binToDecFast',
          code: `static int decToBin(int n) {
    if (n == 0) return 0;
    else return decToBin(n / 2) * 10 + (n % 2);
}

static int binToDec(int n, int k) {
    if (n == 0) return 0;
    else return binToDec(n / 10, k + 1) + (n % 10) * (int) Math.pow(2, k);
}

static int binToDecFast(int n) {
    if (n == 0) return 0;
    else return 2 * binToDecFast(n / 10) + (n % 10);
}`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: ISC CLASS-DESIGN RECURSION PROGRAMS — SET A (ALL 5 DRIVE Qs)
    // =========================================================================
    {
      id: 'c11-recursion-isc-programs-a',
      title: '4. ISC Board Recursion Programs — Set A (Perni, Emirp, Happy, Combination, SeriesSum)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Question 1: Perni (Pernicious Binary Number — Recursive countOne)',
          paragraphs: [
            'A Pernicious Number (as defined in ISC) is a binary number having at least 2 digits and a PRIME number of 1s (e.g., 101 has two 1s → Pernicious; 10110 has three 1s → Pernicious; 1111 has four 1s → NOT Pernicious).',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — countOne(k)',
              latex: String.raw`C_1(k) = \begin{cases} 0 & \text{if } k = 0 \\[6pt] 1 + C_1\!\left(\left\lfloor \dfrac{k}{10} \right\rfloor\right) & \text{if } k > 0 \text{ and } k \bmod 10 = 1 \\[6pt] C_1\!\left(\left\lfloor \dfrac{k}{10} \right\rfloor\right) & \text{if } k > 0 \text{ and } k \bmod 10 = 0 \end{cases}`,
            },
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Perni (Class 11 Recursion Q1)',
              answer: 'Checks binary validity (0s/1s only), minimum 2 digits, counts 1s recursively via countOne(k), and tests whether that count is prime.',
              code: `import java.util.Scanner;

class Perni {
    int num;

    Perni() {
        num = 0;
    }

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a binary number (0s and 1s only): ");
        num = sc.nextInt();
    }

    int countOne(int k) {
        if (k == 0) return 0;
        return (k % 10 == 1 ? 1 : 0) + countOne(k / 10);
    }

    void check() {
        int temp = num, digits = 0;
        boolean validBin = true;
        while (temp > 0) {
            int d = temp % 10;
            if (d != 0 && d != 1) validBin = false;
            digits++;
            temp /= 10;
        }
        if (!validBin || digits < 2) {
            System.out.println(num + " is NOT a valid Pernicious binary number.");
            return;
        }

        int ones = countOne(num);
        boolean isPrime = (ones >= 2);
        for (int i = 2; i * i <= ones; i++) {
            if (ones % i == 0) { isPrime = false; break; }
        }

        if (isPrime) System.out.println(num + " is a Pernicious Number (1s count = " + ones + ").");
        else System.out.println(num + " is NOT a Pernicious Number (1s count = " + ones + ").");
    }

    public static void main(String[] args) {
        Perni ob = new Perni();
        ob.accept();
        ob.check();
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 2: Emirp (Prime Forwards & Backwards — Instance Divisor f)',
          paragraphs: [
            'An Emirp Number is prime both forwards and backwards (e.g., 13 and 31). Class Emirp maintains instance divisor f = 2 and tests both n and its reverse using recursive isprime(int x).',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — isprime(x) with Divisor State f (Initial f = 2)',
              latex: String.raw`\operatorname{isprime}(x, f) = \begin{cases} 0 & \text{if } x < 2 \\ 1 & \text{if } x \ge 2 \text{ and } f^2 > x \\ 0 & \text{if } x \ge 2,\; f^2 \le x \text{ and } x \bmod f = 0 \\ \operatorname{isprime}(x, f + 1) & \text{otherwise} \end{cases}`,
            },
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Emirp (Class 11 Recursion Q2)',
              answer: 'Reset instance variable f = 2 before calling isprime(rev) so the second check does not reuse the final divisor left over from checking n.',
              code: `import java.util.Scanner;

class Emirp {
    int n, rev, f;

    Emirp(int nn) {
        n = nn;
        rev = 0;
        f = 2;
    }

    int isprime(int x) {
        if (x < 2) return 0;
        if (f * f > x) return 1;
        if (x % f == 0) return 0;
        f++;
        return isprime(x);
    }

    void isEmirp() {
        int temp = n;
        rev = 0;
        while (temp > 0) {
            rev = rev * 10 + (temp % 10);
            temp /= 10;
        }

        f = 2;
        int p1 = isprime(n);

        f = 2;
        int p2 = isprime(rev);

        if (p1 == 1 && p2 == 1) System.out.println(n + " is an Emirp Number.");
        else System.out.println(n + " is NOT an Emirp Number.");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        Emirp ob = new Emirp(sc.nextInt());
        ob.isEmirp();
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 3: Happy (Eventual Sum of Squared Digits = 1)',
          paragraphs: [
            'A Happy Number eventually reduces to 1 under repeated application of the sum-of-squared-digits function Q(x) (e.g., 28 → 68 → 100 → 1). Every unhappy number enters the cycle containing 4.',
          ],
          mathBlocks: [
            {
              label: 'Recurrence Relation — sum_sq_digits(x)',
              latex: String.raw`Q(x) = \begin{cases} 0 & \text{if } x = 0 \\[6pt] (x \bmod 10)^2 + Q\!\left(\left\lfloor \dfrac{x}{10} \right\rfloor\right) & \text{if } x > 0 \end{cases}`,
            },
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Happy (Class 11 Recursion Q3)',
              answer: 'Looping while (temp != 1 && temp != 4) handles all positive integers accurately, including single-digit happy numbers like 7.',
              code: `import java.util.Scanner;

class Happy {
    int n;

    Happy() {
        n = 0;
    }

    void getnum(int nn) {
        n = nn;
    }

    int sum_sq_digits(int x) {
        if (x == 0) return 0;
        int d = x % 10;
        return (d * d) + sum_sq_digits(x / 10);
    }

    void ishappy() {
        int temp = n;
        while (temp != 1 && temp != 4) {
            temp = sum_sq_digits(temp);
        }
        if (temp == 1) System.out.println(n + " is a Happy Number.");
        else System.out.println(n + " is NOT a Happy Number.");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Happy ob = new Happy();
        System.out.print("Enter a positive integer: ");
        ob.getnum(sc.nextInt());
        ob.ishappy();
    }
}`,
            },
          ],
        },
        {
          heading: 'Questions 4 & 5: Combination C(n, k) & SeriesSum',
          mathBlocks: [
            {
              label: 'Combination Formula & Factorial Recurrence',
              latex: String.raw`C(n, k) = \frac{F(n)}{F(k) \cdot F(n - k)}, \qquad F(x) = \begin{cases} 1 & \text{if } x \le 1 \\ x \cdot F(x - 1) & \text{if } x > 1 \end{cases}`,
            },
            {
              label: 'SeriesSum Mathematical Definition',
              latex: String.raw`S(X, n) = \frac{X^2}{1!} + \frac{X^4}{3!} + \frac{X^6}{5!} + \dots + \frac{X^n}{(n - 1)!} = \sum_{\substack{i = 2 \\ i \text{ even}}}^{n} \frac{P(X, i)}{F(i - 1)}`,
            },
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Combination & SeriesSum (Class 11 Recursion Q4 & Q5)',
              answer: 'Both invoke recursive factorial and power helpers cleanly inside compute() and calculate().',
              code: `import java.util.Scanner;

class Combination {
    int n, k;
    double comb;

    Combination() {
        n = 0;
        k = 0;
        comb = 0.0;
    }

    void read() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter n and k (n >= k >= 0): ");
        n = sc.nextInt();
        k = sc.nextInt();
    }

    int fact(int x) {
        if (x <= 1) return 1;
        return x * fact(x - 1);
    }

    void compute() {
        comb = (double) fact(n) / (fact(k) * fact(n - k));
    }

    void display() {
        System.out.println("C(" + n + ", " + k + ") = " + comb);
    }

    public static void main(String[] args) {
        Combination ob = new Combination();
        ob.read();
        ob.compute();
        ob.display();
    }
}

class SeriesSum {
    int X, n;
    double sum;

    SeriesSum(int xx, int nn) {
        X = xx;
        n = nn;
        sum = 0.0;
    }

    double findfact(int m) {
        if (m <= 1) return 1.0;
        return m * findfact(m - 1);
    }

    double power(int x, int y) {
        if (y == 0) return 1.0;
        return x * power(x, y - 1);
    }

    void calculate() {
        sum = 0.0;
        for (int i = 2; i <= n; i += 2) {
            sum += power(X, i) / findfact(i - 1);
        }
    }

    void display() {
        System.out.println("Sum of Series = " + sum);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter X and even limit n: ");
        SeriesSum ob = new SeriesSum(sc.nextInt(), sc.nextInt());
        ob.calculate();
        ob.display();
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: ISC BOARD RECURSION PROGRAMS — SET B (ARMNUM, DECIOCT, NUMDUDE, BINSEARCH, HANOI)
    // =========================================================================
    {
      id: 'c11-recursion-isc-programs-b',
      title: '5. ISC Board Recursion Programs — Set B (ArmNum, DeciOct, NumDude, Binary Search & Tower of Hanoi)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Programs 1, 2 & 3: ArmNum, DeciOct & NumDude (ISC Board Archive)',
          mathBlocks: [
            {
              label: 'ArmNum — Recursive Power Sum of Digits (Length l)',
              latex: String.raw`A_l(i) = \begin{cases} 0 & \text{if } i = 0 \\[6pt] (i \bmod 10)^l + A_l\!\left(\left\lfloor \dfrac{i}{10} \right\rfloor\right) & \text{if } i > 0 \end{cases}`,
            },
            {
              label: 'DeciOct — Decimal to Octal Recurrence',
              latex: String.raw`O(n) = \begin{cases} 0 & \text{if } n = 0 \\[6pt] 10 \cdot O\!\left(\left\lfloor \dfrac{n}{8} \right\rfloor\right) + (n \bmod 8) & \text{if } n > 0 \end{cases}`,
            },
            {
              label: 'NumDude (ISC 2023) — Dudeney Condition via Recursive Digit Sum',
              latex: String.raw`D_{\text{sum}}(x) = \begin{cases} 0 & \text{if } x = 0 \\[6pt] (x \bmod 10) + D_{\text{sum}}\!\left(\left\lfloor \dfrac{x}{10} \right\rfloor\right) & \text{if } x > 0 \end{cases}, \qquad \text{Dudeney} \iff D_{\text{sum}}(N) = \sqrt[3]{N} \in \mathbb{Z}`,
            },
          ],
          qa: [
            {
              question: 'Show Complete Solutions: ArmNum, DeciOct & NumDude',
              answer: 'In DeciOct, save rem = n % 8 in a local frame variable BEFORE calling n /= 8; deci_oct(); and append oct = oct * 10 + rem AFTER the recursive call returns (during stack unwinding).',
              code: `import java.util.Scanner;

class ArmNum {
    int n, l;

    ArmNum(int nn) {
        n = nn;
        l = String.valueOf(n).length();
    }

    int sum_pow(int i) {
        if (i == 0) return 0;
        return (int) Math.pow(i % 10, l) + sum_pow(i / 10);
    }

    void isArmstrong() {
        if (sum_pow(n) == n) System.out.println(n + " is an Armstrong Number.");
        else System.out.println(n + " is NOT an Armstrong Number.");
    }
}

class DeciOct {
    int n, oct;

    DeciOct() { n = 0; oct = 0; }
    void getnum(int nn) { n = nn; }

    void deci_oct() {
        if (n > 0) {
            int rem = n % 8;
            n = n / 8;
            deci_oct();
            oct = oct * 10 + rem;
        }
    }

    void show() {
        System.out.println("Decimal Number = " + n);
        deci_oct();
        System.out.println("Octal Equivalent = " + oct);
    }
}

class NumDude {
    int num;

    NumDude() { num = 0; }
    void input() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        num = sc.nextInt();
    }

    int sumDigits(int x) {
        if (x == 0) return 0;
        return (x % 10) + sumDigits(x / 10);
    }

    void isDude() {
        int cbrt = (int) Math.round(Math.cbrt(num));
        if (cbrt * cbrt * cbrt == num && sumDigits(num) == cbrt) {
            System.out.println(num + " is a Dudeney Number.");
        } else {
            System.out.println(num + " is NOT a Dudeney Number.");
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 4 & 5: Recursive Binary Search, Euclidean GCD & Tower of Hanoi',
          mathBlocks: [
            {
              label: 'Recurrence Relation — Binary Search on Sorted Array A',
              latex: String.raw`\operatorname{BS}(A, L, H, k) = \begin{cases} -1 & \text{if } L > H \\ m & \text{if } L \le H \text{ and } A[m] = k \\ \operatorname{BS}(A, m + 1, H, k) & \text{if } L \le H \text{ and } k > A[m] \\ \operatorname{BS}(A, L, m - 1, k) & \text{if } L \le H \text{ and } k < A[m] \end{cases}, \quad m = \left\lfloor \frac{L + H}{2} \right\rfloor`,
            },
            {
              label: 'Recurrence Relation — Euclidean GCD',
              latex: String.raw`\gcd(a, b) = \begin{cases} a & \text{if } b = 0 \\ \gcd(b,\; a \bmod b) & \text{if } b > 0 \end{cases}`,
            },
            {
              label: 'Recurrence Relation — Tower of Hanoi Minimum Moves T(n)',
              latex: String.raw`T(n) = \begin{cases} 1 & \text{if } n = 1 \\ 2\,T(n - 1) + 1 & \text{if } n \ge 2 \end{cases} \quad \Longrightarrow \quad T(n) = 2^n - 1`,
            },
          ],
          qa: [
            {
              question: 'Show Complete Solutions: Recursive Binary Search, Euclidean GCD & Tower of Hanoi',
              answer: 'All three are staple ISC Class 11 & 12 divide-and-conquer / classical recursive algorithms.',
              code: `class ClassicRecursiveAlgos {
    static int binarySearch(int a[], int low, int high, int key) {
        if (low > high) return -1;
        int mid = (low + high) / 2;
        if (a[mid] == key) return mid;
        else if (key > a[mid]) return binarySearch(a, mid + 1, high, key);
        else return binarySearch(a, low, mid - 1, key);
    }

    static int gcd(int a, int b) {
        if (b == 0) return a;
        return gcd(b, a % b);
    }

    static void hanoi(int n, char src, char aux, char dest) {
        if (n == 1) {
            System.out.println("Move disk 1 from " + src + " to " + dest);
            return;
        }
        hanoi(n - 1, src, dest, aux);
        System.out.println("Move disk " + n + " from " + src + " to " + dest);
        hanoi(n - 1, aux, src, dest);
    }

    public static void main(String[] args) {
        int arr[] = {10, 20, 30, 40, 50, 60};
        System.out.println("Binary Search 40 -> index " + binarySearch(arr, 0, arr.length - 1, 40));
        System.out.println("GCD(48, 18) = " + gcd(48, 18));
        System.out.println("--- Tower of Hanoi (n = 3) ---");
        hanoi(3, 'A', 'B', 'C');
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: RECURSIVE OUTPUT TRACING & DRY-RUN DRILLS (ALL DRIVE SNIPPETS)
    // =========================================================================
    {
      id: 'c11-recursion-dry-run-snippets',
      title: '6. Recursive Output Tracing & Dry-Run Drills (All 8 Drive Board Snippets)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Set A: All 5 Snippets from Drive Recursion Snippet Test',
          qa: [
            {
              question: 'Snippet 1 (Infinite Recursion Trap):\npublic static int mystery(int n) {\n    if (n == 0) return 1;\n    return n * mystery(n - 2);\n}\nWhat happens when mystery(5) is called? What if mystery(6) is called?',
              mathLabel: 'Mathematical Form (Corrected Base Case n ≤ 0)',
              math: String.raw`M(n) = \begin{cases} 1 & \text{if } n \le 0 \\ n \cdot M(n - 2) & \text{if } n > 0 \end{cases}`,
              answer: 'With the original base case (n == 0): odd input n = 5 traces 5 → 3 → 1 → -1 → -3 → ... skipping 0 completely and throwing StackOverflowError! Even input mystery(6) returns 6 × 4 × 2 × 1 = 48. Changing the base case to n <= 0 makes mystery(5) = 5 × 3 × 1 = 15.',
            },
            {
              question: 'Snippet 2 (Fibonacci-Like Series):\npublic static int series(int n) {\n    if (n <= 1) return n;\n    return series(n - 1) + series(n - 2) + 1;\n}\nFind output of series(5).',
              mathLabel: 'Recurrence Relation',
              math: String.raw`S(n) = \begin{cases} n & \text{if } n \le 1 \\ S(n - 1) + S(n - 2) + 1 & \text{if } n \ge 2 \end{cases}`,
              answer: 'S(0) = 0, S(1) = 1 → S(2) = 2 → S(3) = 4 → S(4) = 7 → S(5) = 12.',
              code: `12`,
            },
            {
              question: 'Snippet 3 (Recursive String Reversal):\npublic static String reverse(String s) {\n    if (s.length() <= 1) return s;\n    return reverse(s.substring(1)) + s.charAt(0);\n}\nFind output of reverse("recursion").',
              mathLabel: 'Recurrence Relation',
              math: String.raw`\operatorname{rev}(s) = \begin{cases} s & \text{if } |s| \le 1 \\ \operatorname{rev}(s[1\dots]) \Vert s[0] & \text{if } |s| > 1 \end{cases}`,
              answer: 'Peels off the first character on every frame and appends it on the right during stack unwinding, reversing the entire String:',
              code: `noisrucer`,
            },
            {
              question: 'Snippet 4 (Array Recursion):\npublic static int sumArray(int[] arr, int n) {\n    if (n < 0) return 0;\n    return arr[n] + sumArray(arr, n - 1);\n}\nOutput for arr = {1, 2, 3, 4, 5}, n = arr.length - 1?',
              mathLabel: 'Recurrence Relation',
              math: String.raw`\operatorname{sumArray}(A, n) = \begin{cases} 0 & \text{if } n < 0 \\ A[n] + \operatorname{sumArray}(A, n - 1) & \text{if } n \ge 0 \end{cases}`,
              answer: 'A[4] + A[3] + A[2] + A[1] + A[0] + 0 = 5 + 4 + 3 + 2 + 1 + 0 = 15.',
              code: `15`,
            },
            {
              question: 'Snippet 5 (Nested Recursion — McCarthy 91 Function):\npublic static int nested(int n) {\n    if (n > 100) return n - 10;\n    return nested(nested(n + 11));\n}\nTrace nested(95).',
              mathLabel: 'McCarthy 91 Recurrence Relation',
              math: String.raw`M(n) = \begin{cases} n - 10 & \text{if } n > 100 \\ M(M(n + 11)) & \text{if } n \le 100 \end{cases}`,
              answer: 'M(95) = M(M(106)) = M(96) = M(97) = M(98) = M(99) = M(100) = M(M(111)) = M(101) = 101 − 10 = 91.',
              code: `91`,
            },
          ],
        },
        {
          heading: 'Set B: 3 ISC Board Dry-Run Questions (fun1/fun2, someFun & jolly)',
          qa: [
            {
              question: 'ISC Board Drill 1 (char[] Swap Recursion):\nvoid fun1(char s[], int x) {\n    System.out.println(s);\n    if (x < s.length / 2) {\n        char temp = s[x]; s[x] = s[s.length - x - 1]; s[s.length - x - 1] = temp;\n        fun1(s, x + 1);\n    }\n}\nvoid fun2(String n) { char c[] = n.toCharArray(); fun1(c, 0); }\n(i) Output of fun1({\'J\',\'U\',\'N\',\'E\'}, 1)?   (ii) Output of fun2("SCROLL")?   (iii) What does fun1() do?',
              answer: '(i) For "JUNE", length/2 = 2: x=1 prints JUNE & swaps index 1,2 → x=2 prints JNUE & stops.\n(ii) For "SCROLL", length/2 = 3: prints SCROLL → swaps 0,5 (LCROLS) → swaps 1,4 (LLROCS) → swaps 2,3 (LLORCS) & stops.\n(iii) Apart from recursion, fun1() reverses the character array from index x inward by swapping symmetric ends (displaying each intermediate state).',
              code: `(i)         (ii)
JUNE        SCROLL
JNUE        LCROLS
            LLROCS
            LLORCS`,
            },
            {
              question: 'ISC Board Drill 2 (someFun):\nvoid someFun(int x, int y) {\n    if (x > 1) {\n        if (x % y == 0) { System.out.print(y + " "); someFun(x / y, y); }\n        else someFun(x, y + 1);\n    }\n}\n(i) Output of someFun(24, 2)?   (ii) Output of someFun(84, 2)?   (iii) What does someFun() perform?',
              answer: '(i) 24→12(2)→6(2)→3(2)→1(3) → Output: 2 2 2 3\n(ii) 84→42(2)→21(2)→7(3)→1(7) → Output: 2 2 3 7\n(iii) Prints all prime factors (prime factorization) of x in ascending order.',
            },
            {
              question: 'ISC Board Drill 3 (ISC 2024 — jolly):\nint jolly(int[] x, int n, int m) {\n    if (n < 0) return m;\n    else if (n < x.length) m = (x[n] > m) ? x[n] : m;\n    return jolly(x, n - 1, m);\n}\n(a) Output for x = {6, 3, 4, 7, 1}, n = 4, m = 0?   (b) What does jolly() perform?',
              mathLabel: 'Recurrence Relation — jolly(X, n, m)',
              math: String.raw`J(X, n, m) = \begin{cases} m & \text{if } n < 0 \\ J(X,\; n - 1,\; \max(X[n], m)) & \text{if } 0 \le n < |X| \end{cases}`,
              answer: '(a) Dry run: n=4 (m=1) → n=3 (m=7) → n=2 (m=7) → n=1 (m=7) → n=0 (m=7) → n=-1 returns 7.\n(b) Finds and returns the largest element in the integer array x[].',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: ISC PRACTICE MCQS & THEORY Q&A (15 QUESTIONS)
    // =========================================================================
    {
      id: 'c11-recursion-mcqs',
      title: '7. Complete Practice Bank (15 ISC Board MCQs & Theory Questions)',
      readTime: '14 min read',
      blocks: [
        {
          heading: '15 ISC Board-Style MCQs on Recursion',
          qa: [
            {
              question: 'MCQ 1. Which data structure is used internally by the JVM to manage recursive method calls?\n(a) Queue (FIFO)   (b) Stack (LIFO)   (c) Linked List   (d) Binary Tree',
              answer: 'Correct Option: (b) Stack (LIFO — Call Stack).',
            },
            {
              question: 'MCQ 2 (ISC 2024 Board Assertion-Reason). Assertion (A): Recursive calls follow the LIFO principle.\nReason (R): Execution of recursive code follows the concept of the Queue data structure.\n(a) Both A and R true, R explains A   (b) Both true, R does not explain A   (c) A is true, R is false   (d) A is false, R is true',
              answer: 'Correct Option: (c) A is true, but R is false (recursive execution uses a Stack, NOT a Queue!).',
            },
            {
              question: 'MCQ 3. What runtime error occurs if a recursive function lacks a reachable base case?\n(a) OutOfMemoryError   (b) ArithmeticException   (c) StackOverflowError   (d) NullPointerException',
              answer: 'Correct Option: (c) StackOverflowError.',
            },
            {
              question: 'MCQ 4. When method A calls method B and method B calls method A, it is known as:\n(a) Direct Recursion   (b) Indirect (Mutual) Recursion   (c) Tail Recursion   (d) Infinite Loop',
              answer: 'Correct Option: (b) Indirect (Mutual) Recursion.',
            },
            {
              question: 'MCQ 5. In which type of recursion is the recursive call the VERY LAST operation executed before returning?\n(a) Head Recursion   (b) Tree Recursion   (c) Tail Recursion   (d) Indirect Recursion',
              answer: 'Correct Option: (c) Tail Recursion.',
            },
            {
              question: 'MCQ 6. How many base cases are required in the standard recursive Fibonacci function F(n) = F(n − 1) + F(n − 2)?\n(a) 0   (b) 1   (c) 2   (d) 3',
              answer: 'Correct Option: (c) 2 (for n = 0 and n = 1 — second-order recurrence).',
            },
            {
              question: 'MCQ 7. Which base-case return value is required for a recursive PRODUCT computation (like factorial or product of digits)?\n(a) 0   (b) 1   (c) -1   (d) n',
              answer: 'Correct Option: (b) 1 (multiplicative identity).',
            },
            {
              question: 'MCQ 8. What is the minimum number of moves required to solve Tower of Hanoi for n = 4 disks?\n(a) 8   (b) 15   (c) 16   (d) 31',
              answer: 'Correct Option: (b) 15 (T(4) = 2⁴ − 1 = 15).',
            },
            {
              question: 'MCQ 9. Does the Java compiler/JVM perform automatic Tail-Call Optimization (TCO)?\n(a) Yes, always   (b) No   (c) Only for void methods   (d) Only for static methods',
              answer: 'Correct Option: (b) No.',
            },
            {
              question: 'MCQ 10. In the √n recursive prime check isPrime(n, i), what is the stopping condition indicating n is prime (assuming n ≥ 2)?\n(a) i == n / 2   (b) i * i > n   (c) n % i == 0   (d) i == 0',
              answer: 'Correct Option: (b) i * i > n (equivalent to i > √n without floating-point sqrt).',
            },
            {
              question: 'MCQ 11. In recursive decimal-to-binary conversion B(n) = 10 · B(⌊n / 2⌋) + (n mod 2), what does B(5) return?\n(a) 101   (b) 110   (c) 111   (d) 100',
              answer: 'Correct Option: (a) 101. B(5) = 10·B(2) + 1 = 10·(10·B(1) + 0) + 1 = 101.',
            },
            {
              question: 'MCQ 12. What happens to local variables declared inside a recursive method on each recursive call?\n(a) Shared across all calls   (b) A fresh independent copy is created on each new Stack Frame   (c) Overwritten in Heap   (d) Automatically made static',
              answer: 'Correct Option: (b) Each call gets its own independent copy inside its Stack Frame.',
            },
            {
              question: 'MCQ 13. What does reverse("ISC") return for rev(s) = rev(s[1...]) || s[0] with base case |s| ≤ 1?\n(a) ISC   (b) CSI   (c) SIC   (d) ICS',
              answer: 'Correct Option: (b) CSI.',
            },
            {
              question: 'MCQ 14. In Euclidean recursive GCD — gcd(a, b) = gcd(b, a mod b) with gcd(a, 0) = a — what is the sequence of calls for gcd(18, 12)?\n(a) (18,12) → (12,6) → (6,0) → returns 6   (b) (18,12) → (6,12) → (0,6)   (c) (18,12) → (12,18) → infinite   (d) Returns 12',
              answer: 'Correct Option: (a) (18,12) → (12,6) → (6,0) → returns 6.',
            },
            {
              question: 'MCQ 15. Why is recursive F(n) = n · F(n − 1) classified as Non-Tail Recursion?\n(a) It has no base case   (b) It calls itself twice   (c) Multiplication by n must happen AFTER F(n − 1) returns   (d) It uses int return type',
              answer: 'Correct Option: (c) Multiplication by n happens during stack unwinding AFTER the recursive call returns.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 8: COMPLETE 80-QUESTION RECURSION PRACTICE BANK
    // =========================================================================
    {
      id: 'c11-recursion-80-question-bank',
      title: '8. Complete 80-Question Recursion Practice Bank (All 13 Categories)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Categories I – V: Digits, Number Properties, Math, Fibonacci & Base Conversions (Q1 – Q42)',
          bullets: [
            'I. Recursion on Digits (28 Qs): (1) Sum of digits, (2) Product of digits, (3) Sum of cubes of digits, (4) Reverse a number, (5) Palindrome number check, (6) Count even digits, (7) Count odd digits, (8) Largest digit, (9) Smallest digit, (10) All digits odd?, (11) All digits even?, (12) Frequency of a given digit, (13) GCD of all digits, (14) LCM of all digits, (15) All digits unique?, (16) Sum of prime digits, (17) Sum of factorials of digits, (18) Armstrong number check, (19) Strong/Special number check, (20) Count zeros in a number, (21) Count total digits, (22) Sum of squares of digits, (23) Harshad/Niven check, (24) Duck number check, (25) Digital root, (26) Neon number check, (27) Spy number check, (28) Count prime digits.',
            'II. Number Properties (5 Qs): (29) Perfect number check, (30) Prime check (√n method), (31) Print all divisors, (32) Count divisors, (33) Generate all factors of a number.',
            'III. Mathematical Recursion (2 Qs): (34) Factorial n!, (35) Power a^b.',
            'IV. Fibonacci Problems (3 Qs): (36) n-th Fibonacci term, (37) Sum of Fibonacci series up to n terms, (38) Print Fibonacci series up to n terms.',
            'V. Number System Conversion (4 Qs): (39) Decimal to Binary, (40) Decimal to Octal, (41) Decimal to Hexadecimal, (42) Sum of binary digits (number of 1s) of a binary number.',
          ],
        },
        {
          heading: 'Categories VI – XIII: Printing, Summations, Series, Strings, Arrays, Matrix, Patterns & Classical (Q43 – Q80)',
          bullets: [
            'VI. Printing Numbers (4 Qs): (43) Print 1 to N, (44) Print N to 1, (45) Print even numbers 1 to N, (46) Print odd numbers 1 to N.',
            'VII. Summations (3 Qs): (47) Sum of first N natural numbers, (48) Sum of first N even numbers, (49) Sum of first N odd numbers.',
            'VIII. Recursive Series Evaluation (7 Qs): (50) Harmonic series, (51) Sum of squares, (52) Sum of cubes, (53) Alternating harmonic series, (54) k / k! series, (55) (k + 1)^k / k series, (56) Radical series up to N terms.',
            'IX. String Recursion (9 Qs): (57) String palindrome check (two-pointer), (58) Count vowels, (59) Count consonants, (60) Reverse a String, (61) Remove all spaces, (62) Count occurrences of a character, (63) Find String length without length(), (64) Check if String contains only digits, (65) Convert numeric String to int.',
            'X. Array Recursion (12 Qs): (66) Sum of elements, (67) Largest element, (68) Smallest element, (69) Count even elements, (70) Count odd elements, (71) Search element, (72) Reverse an array in-place, (73) Product of elements, (74) Check if sorted ascending, (75) Second largest element, (76) Recursive Linear Search, (77) Recursive Binary Search.',
            'XI – XIII. Matrix, Patterns & Classical (3 Qs): (78) Sum of diagonal elements of a matrix, (79) Print star pattern using recursion, (80) Tower of Hanoi.',
          ],
        },
      ],
    },
  ],
};