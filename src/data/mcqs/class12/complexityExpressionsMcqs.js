export const c12ComplexityExpressionsMcqs = {
  id: 'c12-complexity-expressions',
  title: 'Computational Complexity (Big-O) & Infix / Prefix / Postfix Expressions',
  shortTitle: 'Big-O & Expressions',
  description:
    'Asymptotic analysis, Big-O growth hierarchy, best/average/worst cases, loop & recurrence time complexity tracing, sorting/searching complexities, Infix ↔ Postfix / Prefix conversions & stack evaluation.',
  questions: [
    // =========================================================================
    // SECTION 1: BIG-O FUNDAMENTALS, GROWTH RATES & ALGORITHMS (Q1–Q8)
    // =========================================================================
    {
      id: 'C12-CE-01',
      number: 1,
      question: 'What does Big-O notation O(f(n)) formally represent in algorithm analysis?',
      options: [
        'The exact execution time of a program in milliseconds',
        'An asymptotic UPPER BOUND on the growth rate of an algorithm’s time or space requirement as input size n grows large',
        'A strict lower bound on best-case memory consumption only',
        'The total number of lines of Java source code',
      ],
      correctIndex: 1,
      explanation:
        'Big-O gives the worst-case / upper-bound asymptotic growth rate independent of CPU speed or hardware, focusing on how work scales as n → ∞.',
    },
    {
      id: 'C12-CE-02',
      number: 2,
      question: 'If an algorithm performs T(n) = 5n³ + 120n² + 8n log n + 500 basic operations, what is its Big-O time complexity?',
      options: [
        'O(5n³)',
        'O(n²)',
        'O(n³)',
        'O(n³ + n²)',
      ],
      correctIndex: 2,
      explanation:
        'In Big-O analysis, keep only the fastest-growing (dominant) term and drop all lower-order terms and constant multipliers: 5n³ + 120n² + 8n log n + 500 simplifies to O(n³).',
    },
    {
      id: 'C12-CE-03',
      number: 3,
      question: 'Arrange the following Big-O time complexities in strictly INCREASING order of growth rate (fastest / most efficient to slowest):',
      options: [
        'O(1) < O(n) < O(log n) < O(n log n) < O(n²) < O(2ⁿ)',
        'O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(2ⁿ)',
        'O(log n) < O(1) < O(n) < O(n²) < O(n log n) < O(2ⁿ)',
        'O(1) < O(log n) < O(n²) < O(n) < O(n log n) < O(2ⁿ)',
      ],
      correctIndex: 1,
      explanation:
        'As n grows large, Constant O(1) < Logarithmic O(log n) < Linear O(n) < Linearithmic O(n log n) < Quadratic O(n²) < Exponential O(2ⁿ) < Factorial O(n!).',
    },
    {
      id: 'C12-CE-04',
      number: 4,
      question: 'What are the BEST-case and WORST-case time complexities of Linear Search on an unsorted array of n elements respectively?',
      options: [
        'O(log n) and O(n)',
        'O(1) and O(n)',
        'O(n) and O(n²)',
        'O(1) and O(log n)',
      ],
      correctIndex: 1,
      explanation:
        'Linear Search finds the target at index 0 in 1 comparison — O(1) best case — and checks all n elements when the target is at the end or absent — O(n) worst case.',
    },
    {
      id: 'C12-CE-05',
      number: 5,
      question: 'What are the BEST-case and WORST-case time complexities of Binary Search on a sorted array of n elements respectively?',
      options: [
        'O(1) and O(log n)',
        'O(log n) and O(n)',
        'O(1) and O(n)',
        'O(n) and O(n log n)',
      ],
      correctIndex: 0,
      explanation:
        'Best case occurs when the target sits right at the first middle element — O(1). Worst case halves the array repeatedly until 1 element remains — O(log₂ n).',
    },
    {
      id: 'C12-CE-06',
      number: 6,
      question: 'Which standard sorting algorithm ALWAYS runs in O(n²) time across Best, Average, and Worst cases (even when the input array is already sorted)?',
      options: [
        'Insertion Sort',
        'Selection Sort',
        'Optimized Bubble Sort (with swapped flag)',
        'Merge Sort',
      ],
      correctIndex: 1,
      explanation:
        'Selection Sort always scans the entire unsorted suffix to find the minimum in every pass, executing n(n − 1)/2 comparisons regardless of input order — Θ(n²) in all cases.',
    },
    {
      id: 'C12-CE-07',
      number: 7,
      question: 'Which asymptotic notation represents a TIGHT bound (both upper and lower bound, meaning best and worst growth rates match)?',
      options: [
        'Big-O — O(f(n))',
        'Big-Omega — Ω(f(n))',
        'Big-Theta — Θ(f(n))',
        'Little-o — o(f(n))',
      ],
      correctIndex: 2,
      explanation:
        'Big-O gives an upper bound, Big-Omega (Ω) gives a lower bound, and Big-Theta (Θ) gives a tight bound when an algorithm grows at the exact same asymptotic rate from above and below.',
    },
    {
      id: 'C12-CE-08',
      number: 8,
      question: 'A recursive factorial method int fact(int n) makes n recursive calls before hitting the base case n == 0. What is its AUXILIARY SPACE complexity due to the call stack?',
      options: [
        'O(1)',
        'O(log n)',
        'O(n)',
        'O(n²)',
      ],
      correctIndex: 2,
      explanation:
        'Each pending recursive call pushes one activation record (stack frame) onto the JVM Call Stack up to depth n, requiring O(n) auxiliary space.',
    },

    // =========================================================================
    // SECTION 2: LOOP & RECURRENCE TIME COMPLEXITY TRACING (Q9–Q16)
    // =========================================================================
    {
      id: 'C12-CE-09',
      number: 9,
      question: 'Find the Big-O time complexity of the following Java loop:\nfor (int i = 1; i <= n; i = i * 2) {\n    System.out.println(i);\n}',
      options: [
        'O(1)',
        'O(log n)',
        'O(n)',
        'O(n / 2)',
      ],
      correctIndex: 1,
      explanation:
        'Variable i doubles every iteration: 1, 2, 4, 8, ..., 2^k ≤ n. Solving 2^k = n gives k = log₂ n iterations → O(log n).',
    },
    {
      id: 'C12-CE-10',
      number: 10,
      question: 'Find the Big-O time complexity of this triangular nested loop:\nfor (int i = 0; i < n; i++) {\n    for (int j = 0; j < i; j++) {\n        sum++;\n    }\n}',
      options: [
        'O(n)',
        'O(n log n)',
        'O(n²)',
        'O(2ⁿ)',
      ],
      correctIndex: 2,
      explanation:
        'The inner statement runs 0 + 1 + 2 + ... + (n − 1) = n(n − 1)/2 = (n² − n)/2 times, which simplifies to O(n²).',
    },
    {
      id: 'C12-CE-11',
      number: 11,
      question: 'Find the Big-O time complexity of this loop (used in optimized prime testing):\nfor (int i = 1; i * i <= n; i++) {\n    if (n % i == 0) count++;\n}',
      options: [
        'O(log n)',
        'O(√n)',
        'O(n)',
        'O(n²)',
      ],
      correctIndex: 1,
      explanation:
        'The loop terminates when i² > n, i.e., i > √n. Therefore it executes ⌊√n⌋ times, giving O(√n).',
    },
    {
      id: 'C12-CE-12',
      number: 12,
      question: 'Find the Big-O time complexity of these two SEQUENTIAL (non-nested) loops:\nfor (int i = 0; i < n; i++) { a++; }\nfor (int j = 0; j < n; j++) {\n    for (int k = 0; k < n; k++) { b++; }\n}',
      options: [
        'O(n)',
        'O(n²)',
        'O(n³)',
        'O(2n)',
      ],
      correctIndex: 1,
      explanation:
        'Sequential blocks ADD their complexities: O(n) + O(n²) = O(n²), because the quadratic term dominates the linear term.',
    },
    {
      id: 'C12-CE-13',
      number: 13,
      question: 'Find the Big-O time complexity of the following nested loop:\nfor (int i = 1; i <= n; i++) {\n    for (int j = 1; j <= n; j = j * 2) {\n        ops++;\n    }\n}',
      options: [
        'O(n)',
        'O(n log n)',
        'O(n²)',
        'O(log² n)',
      ],
      correctIndex: 1,
      explanation:
        'The outer loop executes n times, and for each iteration the inner doubling loop executes log₂ n times. Multiplying gives O(n log n).',
    },
    {
      id: 'C12-CE-14',
      number: 14,
      question: 'Tricky ISC Complexity Question — Find the Big-O time complexity of:\nfor (int i = n; i >= 1; i = i / 2) {\n    for (int j = 0; j < i; j++) {\n        ops++;\n    }\n}',
      options: [
        'O(log n)',
        'O(n)',
        'O(n log n)',
        'O(n²)',
      ],
      correctIndex: 1,
      explanation:
        'Total inner executions form a geometric series: n + n/2 + n/4 + n/8 + ... + 1 < 2n. Dropping the constant factor 2 gives O(n), NOT O(n log n)!',
    },
    {
      id: 'C12-CE-15',
      number: 15,
      question: 'What is the time complexity of the naive recursive Fibonacci method:\nint fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}',
      options: [
        'O(n)',
        'O(n log n)',
        'O(n²)',
        'O(2ⁿ)',
      ],
      correctIndex: 3,
      explanation:
        'Each call branches into two recursive subcalls, forming an exponential recursion tree whose size grows as O(2ⁿ) (tightly Θ(1.618ⁿ)).',
    },
    {
      id: 'C12-CE-16',
      number: 16,
      question: 'Which recurrence relation models Binary Search, and what is its closed-form Big-O solution?',
      options: [
        'T(n) = 2T(n/2) + O(n)  ⇒  O(n log n)',
        'T(n) = T(n/2) + O(1)   ⇒  O(log n)',
        'T(n) = T(n - 1) + O(1) ⇒  O(n)',
        'T(n) = T(n - 1) + O(n) ⇒  O(n²)',
      ],
      correctIndex: 1,
      explanation:
        'Binary Search performs O(1) comparison work at mid and recurses on ONLY ONE half of size n/2: T(n) = T(n/2) + O(1), which resolves to O(log n).',
    },

    // =========================================================================
    // SECTION 3: INFIX, PREFIX (POLISH) & POSTFIX CONVERSIONS (Q17–Q24)
    // =========================================================================
    {
      id: 'C12-CE-17',
      number: 17,
      question: 'What is the primary advantage of Prefix (Polish) and Postfix (Reverse Polish) notations over Infix notation for compilers and computers?',
      options: [
        'They require fewer operands to represent an expression',
        'They completely eliminate the need for parentheses and operator-precedence rules during evaluation',
        'They can only evaluate addition and subtraction',
        'They allow expressions to be evaluated without using any stack or memory',
      ],
      correctIndex: 1,
      explanation:
        'In Polish and Reverse Polish notations, the exact order of operations is unambiguously encoded in operator placement, requiring no parentheses and enabling single-pass stack evaluation.',
    },
    {
      id: 'C12-CE-18',
      number: 18,
      question: 'Which binary arithmetic operator is RIGHT-TO-LEFT associative in standard Infix-to-Postfix/Prefix conversion?',
      options: [
        'Addition (+)',
        'Subtraction (-)',
        'Multiplication (*)',
        'Exponentiation (^)',
      ],
      correctIndex: 3,
      explanation:
        'Arithmetic operators +, -, *, / are left-to-right associative, whereas exponentiation (^) is right-to-left associative: A ^ B ^ C means A ^ (B ^ C).',
    },
    {
      id: 'C12-CE-19',
      number: 19,
      question: 'Convert the Infix expression  A + B * C - D / E  into its equivalent Postfix expression:',
      options: [
        'AB+C*DE/-',
        'ABC*+DE/-',
        'ABC*+D-E/',
        'A+BC*-DE/',
      ],
      correctIndex: 1,
      explanation:
        'Parenthesize by precedence: ((A + (B * C)) - (D / E)) → (A (BC*) +) (DE/) - → ABC*+DE/-.',
    },
    {
      id: 'C12-CE-20',
      number: 20,
      question: 'Convert the Infix expression  (A + B) * (C - D) ^ E  into its equivalent Postfix expression:',
      options: [
        'AB+CD-*E^',
        'AB+CD-E^*',
        'ABCD-*+E^',
        'AB+CDE^-*',
      ],
      correctIndex: 1,
      explanation:
        'Exponentiation (^) has higher precedence than multiplication (*): ((A + B) * ((C - D) ^ E)) → (AB+) * ((CD-) E ^) → AB+CD-E^*.',
    },
    {
      id: 'C12-CE-21',
      number: 21,
      question: 'Convert the right-associative Infix expression  A ^ B ^ C  into its equivalent Postfix expression:',
      options: [
        'AB^C^',
        'ABC^^',
        '^A^BC',
        'A^BC^',
      ],
      correctIndex: 1,
      explanation:
        'Because ^ is right-associative, A ^ B ^ C groups as A ^ (B ^ C). Converting inner first gives A ^ (BC^) → ABC^^.',
    },
    {
      id: 'C12-CE-22',
      number: 22,
      question: 'Convert the Infix expression  A * (B + C * D) + E  into Postfix notation:',
      options: [
        'ABC+D**E+',
        'ABCD*+*E+',
        'ABCD+*+E*',
        'AB+CD**E+',
      ],
      correctIndex: 1,
      explanation:
        'Inside parentheses: B + (C * D) → BCD*+. Multiply by A → ABCD*+*. Finally add E → ABCD*+*E+.',
    },
    {
      id: 'C12-CE-23',
      number: 23,
      question: 'Convert the Infix expression  (A + B) * C - D  into its equivalent Prefix (Polish) expression:',
      options: [
        '-*+ABCD',
        '*-+ABCD',
        '+AB*C-D',
        '-+*ABCD',
      ],
      correctIndex: 0,
      explanation:
        'Group as (((A + B) * C) - D). Step-by-step: (+AB) * C → *+ABC; then (*+ABC) - D → -*+ABCD.',
    },
    {
      id: 'C12-CE-24',
      number: 24,
      question: 'Convert the Infix expression  A + B * C / D  into its equivalent Prefix (Polish) expression:',
      options: [
        '+A*/BCD',
        '+A/*BCD',
        '/*+ABCD',
        '*+AB/CD',
      ],
      correctIndex: 1,
      explanation:
        '* and / have equal precedence and associate left-to-right: A + ((B * C) / D) → A + ((*BC) / D) → A + (/*BCD) → +A/*BCD.',
    },

    // =========================================================================
    // SECTION 4: POSTFIX & PREFIX STACK EVALUATION (Q25–Q30)
    // =========================================================================
    {
      id: 'C12-CE-25',
      number: 25,
      question: 'While evaluating a Postfix expression from left to right using a Stack, when the subtraction operator "-" is encountered, the first popped value is y and the second popped value is x. Which value must be pushed back onto the stack?',
      options: [
        'y - x',
        'x - y',
        'x + y',
        '|x - y|',
      ],
      correctIndex: 1,
      explanation:
        'In Postfix evaluation, the FIRST popped operand (y) is the RIGHT operand and the SECOND popped operand (x) is the LEFT operand. Thus push (x op y) = x - y.',
    },
    {
      id: 'C12-CE-26',
      number: 26,
      question: 'Evaluate the Postfix expression (comma-separated tokens):   5, 3, 2, *, +, 8, 4, /, -',
      options: [
        '7',
        '9',
        '14',
        '13',
      ],
      correctIndex: 1,
      explanation:
        'Trace: push 5, 3, 2 → * gives 3×2 = 6 (stack: 5, 6) → + gives 5+6 = 11 (stack: 11) → push 8, 4 → / gives 8/4 = 2 (stack: 11, 2) → - gives 11 − 2 = 9.',
    },
    {
      id: 'C12-CE-27',
      number: 27,
      question: 'Evaluate the Postfix expression:   12, 6, 2, -, /',
      options: [
        '0',
        '3',
        '4',
        '-3',
      ],
      correctIndex: 1,
      explanation:
        'Push 12, 6, 2. On "-", pop 2 (right) and 6 (left) → 6 − 2 = 4 (stack: 12, 4). On "/", pop 4 (right) and 12 (left) → 12 / 4 = 3.',
    },
    {
      id: 'C12-CE-28',
      number: 28,
      question: 'Evaluate the Postfix expression:   2, 3, 2, ^, *',
      options: [
        '12',
        '18',
        '36',
        '64',
      ],
      correctIndex: 1,
      explanation:
        'Push 2, 3, 2. On "^", pop 2 (exponent) and 3 (base) → 3² = 9 (stack: 2, 9). On "*", compute 2 × 9 = 18.',
    },
    {
      id: 'C12-CE-29',
      number: 29,
      question: 'In which direction is a Prefix expression scanned when evaluating it using a Stack, and what is the value of:   - + * 4 3 6 / 8 2 ?',
      options: [
        'Left-to-right; evaluates to 10',
        'Right-to-left; evaluates to 14',
        'Right-to-left; evaluates to 22',
        'Left-to-right; evaluates to 14',
      ],
      correctIndex: 1,
      explanation:
        'Prefix evaluation scans RIGHT-to-LEFT (so the first popped operand is the LEFT operand!). Equivalent Infix: ((4 * 3) + 6) − (8 / 2) = (12 + 6) − 4 = 18 − 4 = 14.',
    },
    {
      id: 'C12-CE-30',
      number: 30,
      question: 'Convert the Postfix expression  A B + C D - *  back into its parenthesized Infix form:',
      options: [
        'A + B * C - D',
        '(A + B) * (C - D)',
        '(A * B) + (C - D)',
        '(A + B - C) * D',
      ],
      correctIndex: 1,
      explanation:
        'Push A, B → "+" combines them into "(A + B)". Push C, D → "-" combines them into "(C - D)". Finally "*" combines both into "(A + B) * (C - D)".',
    },
  ],
};