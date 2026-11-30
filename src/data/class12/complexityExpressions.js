export const complexityExpressionsTopic = {
  id: 'c12-complexity-expressions',
  title: 'Computational Complexity (Big-O, Summations & Integrals) & Polish Expressions',
  seo: {
    slug: 'isc-class-12-time-complexity-big-o-summations-integrals-infix-postfix-prefix',
    title: 'Time Complexity (Big-O, Summations, Integrals, Master Theorem) & Infix/Postfix/Prefix | ISC Class 12 CS',
    h1: 'Computational Complexity Analysis (Big-O, Summations & Integrals) & Infix / Prefix / Postfix Expressions',
    description:
      'In-depth ISC Class 12 Computer Science notes covering Big-O/Omega/Theta, calculus integral bounds, harmonic & geometric summations, all 20 loop complexity problems, Master Theorem recurrences, and Infix/Prefix/Postfix conversion & stack evaluation.',
    keywords: [
      'ISC Class 12 Computer Science',
      'Time Complexity Big O notation',
      'Summations and Integrals time complexity',
      'Master Theorem recurrence relations',
      'Infix to Postfix conversion stack Java',
      'Postfix expression evaluation ISC',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: ASYMPTOTIC ANALYSIS DEEP-DIVE, LIMIT TEST & SPACE COMPLEXITY
    // =========================================================================
    {
      id: 'c12-comp-asymptotic-foundations',
      title: '1. Asymptotic Analysis Deep-Dive (O, Ω, Θ), Limit Test, Cases & Space Complexity',
      readTime: '14 min read',
      seo: {
        slug: 'isc-class-12-asymptotic-notations-big-o-omega-theta-space-complexity',
        title: 'Big-O, Big-Omega, Big-Theta, Limit Test & Space Complexity | ISC Class 12 CS',
        h1: 'Asymptotic Analysis Foundations: Big-O, Big-Ω, Big-Θ, Best/Average/Worst Cases & Space Complexity',
        description:
          'Formal mathematical definitions of O, Ω, and Θ, growth rate curves, L’Hôpital limit comparison test, auxiliary space complexity, and searching/sorting complexity tables.',
        keywords: ['Big O Big Omega Big Theta', 'Limit test asymptotic comparison', 'Auxiliary space complexity', 'Sorting time complexity ISC'],
      },
      blocks: [
        {
          heading: 'Why Measure Complexity Asymptotically Instead of Wall-Clock Seconds?',
          paragraphs: [
            'Measuring an algorithm in milliseconds depends on CPU speed, RAM bandwidth, compiler optimizations, and background processes. Computational Complexity abstracts away hardware by counting dominant elementary operations $T(n)$ as a mathematical function of the input size $n$, focusing strictly on how $T(n)$ scales as $n \\to \\infty$.',
            'When simplifying $T(n)$ into Big-$O$, apply two golden rules: (1) Drop all constant multiplicative coefficients ($5n^2 \\to O(n^2)$), and (2) Keep ONLY the fastest-growing dominant term ($3n^2 + 100n + 5000 \\to O(n^2)$).',
          ],
          diagram: {
            id: 'comp-growth-curves',
            caption: 'Asymptotic Growth Rate Hierarchy from O(1) constant time up to O(n!) factorial explosion',
          },
          table: {
            headers: ['Complexity Class', 'Name', 'Operations at $n = 1000$', 'Classic Algorithm Examples'],
            rows: [
              ['$O(1)$', 'Constant', '$1$', 'Array index lookup arr[i][j], Stack push/pop, Swapping 2 variables'],
              ['$O(\\log \\log n)$', 'Double-Logarithmic', '$\\approx 3$', 'Interpolation Search (uniform data), loop with i = i * i'],
              ['$O(\\log n)$', 'Logarithmic', '$\\approx 10$', 'Binary Search, Balanced BST search, halving/doubling loops'],
              ['$O(\\sqrt{n})$', 'Sub-linear (Root)', '$\\approx 32$', 'Trial-division Primality Check (for i*i <= n)'],
              ['$O(n)$', 'Linear', '$1{,}000$', 'Linear Search, Finding max/min, Single array traversal'],
              ['$O(n \\log n)$', 'Linearithmic', '$\\approx 10{,}000$', 'Merge Sort, Heap Sort, Quick Sort (avg), Harmonic loops'],
              ['$O(n^2)$', 'Quadratic', '$1{,}000{,}000$', 'Bubble Sort, Selection Sort, Insertion Sort, $n \\times n$ matrix scan'],
              ['$O(n^3)$', 'Cubic', '$10^9$', 'Standard Matrix Multiplication, Floyd-Warshall all-pairs shortest path'],
              ['$O(2^n)$', 'Exponential', '$\\approx 10^{301}$', 'Naive recursive Fibonacci, Generating all subsets (Power Set)'],
              ['$O(n!)$', 'Factorial', '$\\approx 4 \\times 10^{2567}$', 'Brute-force Travelling Salesman, Generating all $n!$ permutations'],
            ],
          },
        },
        {
          heading: 'Formal Definitions of $O$, $\\Omega$, $\\Theta$ & The Limit Comparison Test',
          diagram: {
            id: 'comp-asymptotic-bounds',
            caption: 'Graphical meaning of Big-O (asymptotic upper bound), Big-Ω (lower bound), and Big-Θ (tight sandwich bound) for n ≥ n₀',
          },
          mathBlocks: [
            {
              label: 'Formal Mathematical Definitions (for non-negative f(n), g(n))',
              latex: String.raw`\begin{aligned}
\textbf{Big-}O\text{ (Upper Bound):} &\quad f(n) = O(g(n)) \iff \exists\, c > 0,\; n_0 \ge 1 \text{ such that } 0 \le f(n) \le c \cdot g(n) \;\;\forall\, n \ge n_0 \\[4pt]
\textbf{Big-}\Omega\text{ (Lower Bound):} &\quad f(n) = \Omega(g(n)) \iff \exists\, c > 0,\; n_0 \ge 1 \text{ such that } 0 \le c \cdot g(n) \le f(n) \;\;\forall\, n \ge n_0 \\[4pt]
\textbf{Big-}\Theta\text{ (Tight Bound):} &\quad f(n) = \Theta(g(n)) \iff \exists\, c_1, c_2 > 0,\; n_0 \ge 1 \text{ such that } c_1 g(n) \le f(n) \le c_2 g(n) \;\;\forall\, n \ge n_0
\end{aligned}`,
            },
            {
              label: 'Calculus Limit Comparison Test (With L’Hôpital’s Rule for Comparing Any Two Functions!)',
              latex: String.raw`\text{Compute } L = \lim_{n \to \infty} \frac{f(n)}{g(n)} \implies
\begin{cases}
L = 0 & \implies f(n) = o(g(n)) \subset O(g(n)) \quad (\text{strictly smaller growth}) \\
0 < L < \infty & \implies f(n) = \Theta(g(n)) \quad (\text{same asymptotic order}) \\
L = \infty & \implies f(n) = \omega(g(n)) \subset \Omega(g(n)) \quad (\text{strictly larger growth})
\end{cases}`,
            },
          ],
          callout: {
            type: 'tip',
            title: 'Two Essential Logarithmic Identities Every CS Student Must Know',
            text: '1) Base Independence: $\\log_a n = \\frac{\\log_b n}{\\log_b a} = \\text{const} \\cdot \\log_b n$, so $O(\\log_2 n) = O(\\log_3 n) = O(\\ln n) = O(\\log n)$! (WARNING: NEVER drop constants in exponents — $2^{2n} = 4^n \\ne O(2^n)$!)\n2) Polylog vs Polynomial: For EVERY $k > 0$ and EVERY $\\epsilon > 0$, $(\\log n)^k = o(n^\\epsilon)$ — e.g., $(\\log n)^{100}$ still grows strictly slower than $n^{0.01}$ (proved by repeated L’Hôpital’s Rule)!',
          },
        },
        {
          heading: 'Best, Average & Worst Cases + Space Complexity (Searching & Sorting Master Table)',
          bullets: [
            'Best Case: Minimum operations on the most favorable input (e.g., Linear Search finds target at index $0 \\implies O(1)$; Optimized Bubble Sort / Insertion Sort on an already sorted array $\\implies O(n)$).',
            'Worst Case: Maximum operations on the most adversarial input — guaranteed upper bound (e.g., Linear Search misses target $\\implies O(n)$; Binary Search misses target $\\implies \\lfloor \\log_2 n \\rfloor + 1 = O(\\log n)$).',
            'Average Case: Expected running time averaged over all equally likely inputs (e.g., Linear Search checks $\\frac{n+1}{2}$ elements on average $\\implies O(n)$).',
            'Space Complexity = Input Space + Auxiliary Space (extra RAM allocated for temporary arrays, variables, or the Recursive Call Stack! For instance, iterative Binary Search uses $O(1)$ auxiliary space, while recursive Binary Search uses $O(\\log n)$ stack space).',
          ],
          table: {
            headers: ['Algorithm', 'Best Case', 'Average Case', 'Worst Case', 'Auxiliary Space'],
            rows: [
              ['Linear Search', '$O(1)$', '$O(n)$', '$O(n)$', '$O(1)$'],
              ['Binary Search (Iterative / Recursive)', '$O(1)$', '$O(\\log n)$', '$O(\\log n)$', '$O(1)$ / $O(\\log n)$'],
              ['Bubble Sort (Standard / Flag-Optimized)', '$O(n^2)$ / $O(n)$', '$O(n^2)$', '$O(n^2)$', '$O(1)$'],
              ['Selection Sort', '$O(n^2)$', '$O(n^2)$', '$O(n^2)$', '$O(1)$'],
              ['Insertion Sort', '$O(n)$', '$O(n^2)$', '$O(n^2)$', '$O(1)$'],
              ['Merge Sort', '$O(n \\log n)$', '$O(n \\log n)$', '$O(n \\log n)$', '$O(n)$'],
              ['Quick Sort', '$O(n \\log n)$', '$O(n \\log n)$', '$O(n^2)$', '$O(\\log n)$ avg'],
              ['Heap Sort', '$O(n \\log n)$', '$O(n \\log n)$', '$O(n \\log n)$', '$O(1)$'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: MATHEMATICAL TOOLKIT — SUMMATIONS & INTEGRAL BOUNDS (CALCULUS)
    // =========================================================================
    {
      id: 'c12-comp-summations-integrals',
      title: '2. Mathematical Toolkit: Summations, Harmonic Series & Integral Bounds (Calculus Method)',
      readTime: '16 min read',
      seo: {
        slug: 'isc-class-12-time-complexity-summations-harmonic-series-integral-bounds',
        title: 'Time Complexity Using Summations & Integrals (Harmonic, Stirling, Power) | Pi & Pixels',
        h1: 'Using Summations, Harmonic Series & Calculus Integrals to Derive Exact Time Complexity',
        description:
          'Learn how to turn dependent nested loops into summations and evaluate them tightly using Riemann integral bounds, Harmonic Series H_n, Stirling’s log(n!) approximation, and geometric series.',
        keywords: ['Integral bounds summation time complexity', 'Harmonic series O(n log n)', 'Stirling approximation log n factorial', 'Nested loop summation complexity'],
      },
      blocks: [
        {
          heading: '1. Essential Summation Identities for Algorithm Analysis',
          paragraphs: [
            'Whenever an inner loop’s bound depends on the outer loop variable (such as j <= i, j += i, or j*j <= i), you CANNOT simply multiply the two loop counts! Instead, express the total execution count as an exact nested summation $\\sum$ and simplify it using algebraic series or calculus integral bounds.',
          ],
          table: {
            headers: ['Series Name', 'Exact Summation / Asymptotic Closed Form', 'Asymptotic Class'],
            rows: [
              ['Arithmetic Series', '$\\sum_{i=1}^{n} i = \\frac{n(n+1)}{2} = \\frac{1}{2}n^2 + \\frac{1}{2}n$', '$\\Theta(n^2)$'],
              ['Sum of Squares', '$\\sum_{i=1}^{n} i^2 = \\frac{n(n+1)(2n+1)}{6} = \\frac{1}{3}n^3 + O(n^2)$', '$\\Theta(n^3)$'],
              ['General $p$-th Power ($p > -1$)', '$\\sum_{i=1}^{n} i^p \\approx \\int_0^n x^p\\,dx = \\frac{n^{p+1}}{p+1}$', '$\\Theta(n^{p+1})$'],
              ['Harmonic Series ($H_n$)', '$H_n = \\sum_{i=1}^{n} \\frac{1}{i} = \\ln n + \\gamma + O(1/n) \\quad (\\gamma \\approx 0.5772)$', '$\\Theta(\\log n)$'],
              ['Log-Factorial (Stirling’s Bound)', '$\\sum_{i=1}^{n} \\ln i = \\ln(n!) = n\\ln n - n + \\Theta(\\log n)$', '$\\Theta(n \\log n)$'],
              ['Geometric Series ($r > 1$)', '$\\sum_{k=0}^{m} r^k = \\frac{r^{m+1} - 1}{r - 1}$ (dominated by LAST term $r^m$!)', '$\\Theta(r^m)$'],
              ['Decreasing Geometric ($0 < r < 1$)', '$\\sum_{k=0}^{\\infty} r^k = \\frac{1}{1 - r}$ (dominated by FIRST term!)', '$\\Theta(1)$'],
              ['Arithmetico-Geometric', '$\\sum_{k=1}^{\\infty} k \\cdot r^k = \\frac{r}{(1 - r)^2}$ (for $|r| < 1$; e.g. $r=\\frac{1}{2} \\implies 2$)', '$\\Theta(1)$'],
            ],
          },
        },
        {
          heading: '2. The Calculus Integral Bounding Theorem (Turning $\\sum$ Into $\\int$)',
          paragraphs: [
            'When a summation $\\sum_{i=a}^{b} f(i)$ has no neat elementary formula (such as $\\sum \\sqrt{i}$, $\\sum \\frac{1}{i}$, $\\sum \\ln i$, or $\\sum \\frac{1}{i \\ln i}$), treat each term $f(i)$ as the area of a width-$1$ rectangle and sandwich the sum between two continuous definite integrals!',
          ],
          diagram: {
            id: 'comp-integral-bounds',
            caption: 'Riemann rectangle bounds: bounding an increasing sum (left) and the decreasing Harmonic series 1/x (right) with definite integrals',
          },
          mathBlocks: [
            {
              label: 'Integral Approximation Theorems for Monotonic Functions f(x)',
              latex: String.raw`\begin{aligned}
\text{If } f(x) \text{ is monotonically INCREASING:} &\qquad \int_{a-1}^{b} f(x)\,dx \;\le\; \sum_{i=a}^{b} f(i) \;\le\; \int_{a}^{b+1} f(x)\,dx \\[8pt]
\text{If } f(x) \text{ is monotonically DECREASING:} &\qquad \int_{a}^{b+1} f(x)\,dx \;\le\; \sum_{i=a}^{b} f(i) \;\le\; \int_{a-1}^{b} f(x)\,dx
\end{aligned}`,
            },
          ],
        },
        {
          heading: '3. Six Classic Problem Discussions Requiring Summations & Calculus Integration',
          qa: [
            {
              question: 'Problem 1 (Harmonic / Sieve-Like Loop — Looks $O(n^2)$ But Is Actually $O(n \\log n)$!):\nfor (int i = 1; i <= n; i++)\n    for (int j = 1; j <= n; j += i)\n        count++;',
              answer: 'For each fixed $i$, the inner loop steps by $+i$ up to $n$, executing $\\lfloor n/i \\rfloor$ times. Summing over $i = 1 \\dots n$ yields $n$ times the Harmonic Series $H_n$, bounded via $\\int \\frac{1}{x}\\,dx = \\ln x$:',
              mathLabel: 'Harmonic Integral Proof → Θ(n log n)',
              math: String.raw`\begin{aligned}
T(n) &= \sum_{i=1}^{n} \left\lfloor \frac{n}{i} \right\rfloor \approx n \sum_{i=1}^{n} \frac{1}{i} = n \cdot H_n \\[4pt]
\text{Since } f(x) = \frac{1}{x} \text{ is decreasing:} &\quad \int_{1}^{n+1} \frac{1}{x}\,dx \le \sum_{i=1}^{n} \frac{1}{i} \le 1 + \int_{1}^{n} \frac{1}{x}\,dx \\
&\implies \ln(n+1) \le H_n \le 1 + \ln n \\[4pt]
\therefore\; T(n) &= \mathbf{\Theta(n \log n)} \qquad (\text{NOT } O(n^2)!)
\end{aligned}`,
            },
            {
              question: 'Problem 2 (Triangular Logarithmic Loop — Integration by Parts & Stirling’s Bound):\nfor (int i = 1; i <= n; i++)\n    for (int j = 1; j <= i; j *= 2)\n        count++;',
              answer: 'For each outer $i$, the inner loop doubles $j$ until $2^k > i$, running $\\lfloor \\log_2 i \\rfloor + 1$ times. Evaluate $\\sum_{i=1}^{n} \\ln i$ via Integration by Parts ($\\int \\ln x\\,dx = x\\ln x - x$):',
              mathLabel: 'Integration by Parts Proof → Θ(n log n)',
              math: String.raw`\begin{aligned}
T(n) &= \sum_{i=1}^{n} \bigl(\lfloor \log_2 i \rfloor + 1\bigr) = \Theta\!\left(\sum_{i=1}^{n} \ln i\right) = \Theta(\ln n!) \\[4pt]
\int_{1}^{n} \ln x\,dx &= \Bigl[ x \ln x - x \Bigr]_{1}^{n} = n \ln n - n + 1 \\[4pt]
\therefore\; \frac{n \ln n - n + 1}{\ln 2} &\le \sum_{i=1}^{n} \log_2 i \le \frac{(n+1)\ln(n+1) - n}{\ln 2} \implies T(n) = \mathbf{\Theta(n \log n)}
\end{aligned}`,
            },
            {
              question: 'Problem 3 (Fractional Power / Square-Root Dependent Loop — Power Rule Integration):\nfor (int i = 1; i <= n; i++)\n    for (int j = 1; j * j <= i; j++)\n        count++;',
              answer: 'For each $i$, the inner loop stops when $j^2 > i$, running $\\lfloor \\sqrt{i} \\rfloor$ times. Since $f(x) = x^{1/2}$ is monotonically increasing, apply the integral bound directly:',
              mathLabel: 'Power-Rule Integral Proof → Θ(n^(3/2))',
              math: String.raw`\begin{aligned}
T(n) &= \sum_{i=1}^{n} \lfloor \sqrt{i} \rfloor \approx \int_{0}^{n} x^{1/2}\,dx = \left[ \frac{x^{3/2}}{3/2} \right]_{0}^{n} = \frac{2}{3}\, n^{3/2} \\[4pt]
\text{More generally, } \sum_{i=1}^{n} i^{1/k} &\approx \int_{0}^{n} x^{1/k}\,dx = \frac{k}{k+1}\,n^{1 + 1/k} = \Theta\!\left(n^{1 + 1/k}\right) \\
\therefore\; T(n) &= \mathbf{\Theta\!\left(n^{3/2}\right)} = \mathbf{\Theta(n\sqrt{n})}
\end{aligned}`,
            },
            {
              question: 'Problem 4 (Triple Dependent Triangular Loop — Nested Summation & Polynomial Integration):\nfor (int i = 1; i <= n; i++)\n    for (int j = 1; j <= i; j++)\n        for (int k = 1; k <= j; k++)\n            count++;',
              answer: 'Work from the innermost summation outward — or use continuous integration as a fast sanity check:',
              mathLabel: 'Exact Nested Summation & Integral Check → Θ(n³)',
              math: String.raw`\begin{aligned}
T(n) &= \sum_{i=1}^{n} \sum_{j=1}^{i} \sum_{k=1}^{j} 1 = \sum_{i=1}^{n} \sum_{j=1}^{i} j = \sum_{i=1}^{n} \frac{i(i+1)}{2} \\[4pt]
&= \frac{1}{2}\left(\frac{n(n+1)(2n+1)}{6} + \frac{n(n+1)}{2}\right) = \frac{n(n+1)(n+2)}{6} = \binom{n+2}{3} \\[4pt]
\text{Integral check: } &\int_{0}^{n} \frac{x^2}{2}\,dx = \frac{n^3}{6} \implies T(n) = \mathbf{\Theta(n^3)}
\end{aligned}`,
            },
            {
              question: 'Problem 5 (Geometric Decay Trap — Outer Halves $i$, Inner Runs $i$ Times!):\nfor (int i = n; i >= 1; i /= 2)\n    for (int j = 1; j <= i; j++)\n        count++;',
              answer: 'CAUTION: A naive "outer $\\times$ inner" guess says $O(n \\log n)$ — which is WRONG! Because $i$ takes values $n, n/2, n/4, \\dots, 1$, the total work is a strictly decaying geometric series summing to just $2n$:',
              mathLabel: 'Geometric Series Collapse → Θ(n) (Linear!)',
              math: String.raw`\begin{aligned}
T(n) &= n + \frac{n}{2} + \frac{n}{4} + \frac{n}{8} + \dots + 1 = n \sum_{k=0}^{\lfloor \log_2 n \rfloor} \left(\frac{1}{2}\right)^k \\[4pt]
&< n \cdot \frac{1}{1 - \tfrac{1}{2}} = 2n \implies T(n) = \mathbf{\Theta(n)}
\end{aligned}`,
            },
            {
              question: 'Problem 6 (Double-Logarithmic Loop & Prime-Reciprocal / $u$-Substitution Integral):\n(a) for (long i = 2; i <= n; i = i * i) count++;\n(b) Bound the summation $S(n) = \\sum_{i=2}^{n} \\frac{1}{i \\ln i}$ using calculus substitution.',
              answer: 'In (a), squaring repeatedly gives $2, 2^2, 2^4, 2^8, \\dots, 2^{2^k} \\le n$. In (b), let $u = \\ln x \\implies du = \\frac{dx}{x}$:',
              mathLabel: 'Double-Logarithmic Derivation & u-Substitution Integral → Θ(log log n)',
              math: String.raw`\begin{aligned}
\text{(a) } 2^{2^k} \le n &\implies 2^k \le \log_2 n \implies k \le \log_2(\log_2 n) \implies T(n) = \mathbf{\Theta(\log \log n)} \\[6pt]
\text{(b) } \sum_{i=2}^{n} \frac{1}{i \ln i} &\approx \int_{2}^{n} \frac{dx}{x \ln x} \;\stackrel{u = \ln x}{=}\; \int_{\ln 2}^{\ln n} \frac{du}{u} = \Bigl[\ln u\Bigr]_{\ln 2}^{\ln n} = \ln(\ln n) - \ln(\ln 2) = \mathbf{\Theta(\log \log n)}
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: ALL 20 DRIVE LOOP TIME COMPLEXITY QUESTIONS + TRICKY TRAP
    // =========================================================================
    {
      id: 'c12-comp-20-loop-drills',
      title: '3. Complete Loop Analysis Drill: All 20 Drive Worksheet Loops Solved Step-by-Step',
      readTime: '18 min read',
      seo: {
        slug: 'isc-class-12-20-loop-time-complexity-questions-solved',
        title: '20 Loop Time Complexity Questions Solved Step-by-Step | ISC Class 12 CS',
        h1: '20 Essential Loop Time Complexity Problems — Complete Step-by-Step Derivations',
        description:
          'Every single loop time complexity pattern solved: arithmetic steps, multiplicative/halving loops, nested mixed loops, cube/square roots, log-squared/cubed, and variable-mutation traps.',
        keywords: ['Loop time complexity questions', 'Time complexity of nested loops', 'O(n^(1/3)) loop', 'O(n^(4/3)) loop'],
      },
      blocks: [
        {
          heading: 'Part A: Worksheet Loops Q1 – Q10 (Single, Nested, Sequential & Root-Bound Loops)',
          qa: [
            {
              question: 'Q1 – Q5:\nQ1: for(int i = 5; i <= n; i += 3) print(i);\nQ2: for(int i = 1; i <= n; i = i * 3) print(i);\nQ3: for(int i = n; i >= 1; i = i / 2) print(i);\nQ4: for(int i = 1; i <= n; i++) for(int j = 1; j <= n; j = j * 2) print(i, j);\nQ5: for(int i = 1; i <= n; i++) for(int j = 1; j <= n; j++) for(int k = 1; k <= n; k = k * 2) print(i+j+k);',
              answer: 'Exact iteration counts & Big-$O$ answers:',
              mathLabel: 'Derivations Q1 – Q5',
              math: String.raw`\begin{aligned}
\text{Q1: } &\text{Steps of }+3 \text{ from } 5 \text{ to } n \implies \left\lfloor \frac{n - 5}{3} \right\rfloor + 1 = \mathbf{O(n)} \\
\text{Q2: } &i = 1, 3, 3^2, \dots, 3^k \le n \implies k = \lfloor \log_3 n \rfloor \implies \mathbf{O(\log n)} \\
\text{Q3: } &i = n, \frac{n}{2}, \dots, \frac{n}{2^k} \ge 1 \implies k = \lfloor \log_2 n \rfloor \implies \mathbf{O(\log n)} \\
\text{Q4: } &\text{Outer } n \times \text{Inner } (\lfloor \log_2 n \rfloor + 1) \implies \mathbf{O(n \log n)} \\
\text{Q5: } &\text{Outer } n \times \text{Mid } n \times \text{Inner } (\lfloor \log_2 n \rfloor + 1) \implies \mathbf{O(n^2 \log n)}
\end{aligned}`,
            },
            {
              question: 'Q6 – Q10:\nQ6: for(i=1..n) print(i);  followed by  for(j=1..n; j*=2) print(j);\nQ7: for(int i = 1; i * i * i <= n; i++) print(i);\nQ8: for(int i = 1; i * i <= n; i++) print(i);\nQ9: for(int i = 1; i <= n; i = i * 2) for(int j = 1; j <= n; j = j * 2) print(i, j);\nQ10: for(int i = 1; i <= n; i++) for(int j = 1; j <= n; j += 2) print(i + j);',
              answer: 'Remember: SEQUENTIAL loops ADD ($T_1 + T_2$, keep dominant), whereas NESTED independent loops MULTIPLY ($T_1 \\times T_2$):',
              mathLabel: 'Derivations Q6 – Q10',
              math: String.raw`\begin{aligned}
\text{Q6: } &\text{Sequential: } O(n) + O(\log n) = O(n + \log n) = \mathbf{O(n)} \\
\text{Q7: } &i^3 \le n \implies i \le n^{1/3} = \sqrt[3]{n} \implies \mathbf{O\!\left(n^{1/3}\right)} \\
\text{Q8: } &i^2 \le n \implies i \le \sqrt{n} \implies \mathbf{O(\sqrt{n})} \\
\text{Q9: } &(\log_2 n) \times (\log_2 n) = (\log_2 n)^2 \implies \mathbf{O\!\left(\log^2 n\right)} \\
\text{Q10: } &n \times \left\lceil \frac{n}{2} \right\rceil = \frac{n^2}{2} \implies \mathbf{O(n^2)}
\end{aligned}`,
            },
          ],
        },
        {
          heading: 'Part B: Worksheet Loops Q11 – Q20 + Tricky Variable-Mutation Trap (Drive Snippet Test)',
          qa: [
            {
              question: 'Q11 – Q15:\nQ11: for(int i = n; i >= 1; i--) for(int j = 1; j <= i; j = j * 2) print(i + j);\nQ12: for(i=1..n; i*=2) print(i);  followed by  for(j=1..n; j++) print(j);\nQ13: for(int i = 1; i <= n; i = i * 2) for(int j = 1; j <= n; j++) print(i + j);\nQ14: Triple nested for(i=1..n) for(j=1..n) for(k=1..n) print(i+j+k);\nQ15: Triple nested for(i=1..n; i*=2) for(j=1..n; j*=2) for(k=1..n; k*=2) print(i+j+k);',
              answer: 'Watch Q11 — proved via Stirling’s sum $\\sum_{i=1}^{n} \\log_2 i = \\log_2(n!) = \\Theta(n \\log n)$!',
              mathLabel: 'Derivations Q11 – Q15',
              math: String.raw`\begin{aligned}
\text{Q11: } &\sum_{i=1}^{n} (\lfloor \log_2 i \rfloor + 1) = n + \sum_{i=1}^{n} \lfloor \log_2 i \rfloor = \Theta(\log n!) = \mathbf{O(n \log n)} \\
\text{Q12: } &\text{Sequential: } O(\log n) + O(n) = \mathbf{O(n)} \\
\text{Q13: } &(\log_2 n) \times n \implies \mathbf{O(n \log n)} \\
\text{Q14: } &n \times n \times n \implies \mathbf{O(n^3)} \\
\text{Q15: } &(\log_2 n) \times (\log_2 n) \times (\log_2 n) \implies \mathbf{O\!\left(\log^3 n\right)}
\end{aligned}`,
            },
            {
              question: 'Q16 – Q20:\nQ16: for(int i = 1; i <= n; i++) for(int j = 1; j <= n * n; j = j * 2) print(i + j);\nQ17: for(i=1..n) print(i);  followed by  for(j=1; j*j <= n; j++) print(j);\nQ18: for(int i = 1; i <= n * n; i++) print(i);\nQ19: for(int i = 1; i <= n; i = i * 2) for(int j = 1; j <= n * n; j++) print(i + j);\nQ20: for(int i = 1; i * i * i <= n; i++) for(int j = 1; j <= n; j++) print(i + j);',
              answer: 'Watch Q16 — because $\\log_2(n^2) = 2 \\log_2 n$, the inner bound $n^2$ ONLY doubles the log count, keeping it $O(n \\log n)$!',
              mathLabel: 'Derivations Q16 – Q20',
              math: String.raw`\begin{aligned}
\text{Q16: } &n \times \bigl(\lfloor \log_2(n^2) \rfloor + 1\bigr) = n \times (2\log_2 n + 1) \implies \mathbf{O(n \log n)} \\
\text{Q17: } &\text{Sequential: } O(n) + O(\sqrt{n}) = \mathbf{O(n)} \\
\text{Q18: } &\text{Single loop up to } n^2 \implies \mathbf{O(n^2)} \\
\text{Q19: } &(\log_2 n) \times n^2 \implies \mathbf{O(n^2 \log n)} \\
\text{Q20: } &n^{1/3} \times n^1 = n^{4/3} \implies \mathbf{O\!\left(n^{4/3}\right)}
\end{aligned}`,
            },
            {
              question: 'Bonus Exam Trap (From Class 12 Test Snippets): Find the EXACT time complexity of:\nfor (int i = 1; i <= n; i++) {\n    while (n > 0) {\n        n /= 2;\n    }\n}',
              answer: 'Careful! Many students rush and write $O(n \\log n)$ — which is WRONG! On the VERY FIRST iteration ($i = 1$), the inner while loop repeatedly divides the SAME variable $n$ by $2$ until $n$ becomes $0$ (taking $\\lfloor \\log_2 n \\rfloor + 1$ steps). When the outer loop increments to $i = 2$, the condition $2 \\le 0$ is IMMEDIATELY FALSE and the outer loop terminates! Therefore, the exact time complexity is $\\mathbf{O(\\log n)}$!',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: RECURRENCE RELATIONS, RECURSION TREES & MASTER THEOREM
    // =========================================================================
    {
      id: 'c12-comp-recurrences-master',
      title: '4. Recurrence Relations, Recursion Trees & The Master Theorem (10 Solved Problems)',
      readTime: '14 min read',
      seo: {
        slug: 'isc-class-12-recurrence-relations-master-theorem-solved-examples',
        title: 'Recurrence Relations & Master Theorem Solved Examples | ISC & CS Prep',
        h1: 'Solving Recursive Time Complexity: Master Theorem & Recursion Tree Method',
        description:
          'Master the 3 cases of the Master Theorem (plus extended log case) and solve 10 classic divide-and-conquer recurrence relations including unequal splits like T(n/3) + T(2n/3) + n.',
        keywords: ['Master Theorem cases', 'Solve recurrence relations', 'T(n/3) + T(2n/3) + n', 'Divide and conquer complexity'],
      },
      blocks: [
        {
          heading: '1. The Master Theorem for Divide-and-Conquer Recurrences',
          paragraphs: [
            'For recursive algorithms that split a problem of size $n$ into $a \\ge 1$ subproblems each of size $n/b$ ($b > 1$) with non-recursive combine cost $f(n)$, compare $f(n)$ directly against the critical polynomial (leaf work) $n^{\\log_b a}$:',
          ],
          mathBlocks: [
            {
              label: 'Master Theorem: T(n) = a · T(n / b) + f(n)   (a ≥ 1, b > 1)',
              latex: String.raw`\text{Let } c_{\text{crit}} = \log_b a. \quad
\begin{cases}
\textbf{Case 1 (Leaf-Heavy):} & f(n) = O\!\left(n^{c_{\text{crit}} - \epsilon}\right) \text{ for some } \epsilon > 0 \implies T(n) = \Theta\!\left(n^{\log_b a}\right) \\[6pt]
\textbf{Case 2 (Balanced):} & f(n) = \Theta\!\left(n^{c_{\text{crit}}} \log^k n\right) \text{ for } k \ge 0 \implies T(n) = \Theta\!\left(n^{\log_b a} \log^{k+1} n\right) \\[6pt]
\textbf{Case 3 (Root-Heavy):} & f(n) = \Omega\!\left(n^{c_{\text{crit}} + \epsilon}\right) \text{ and } a f(n/b) \le c f(n)\;(c < 1) \implies T(n) = \Theta\bigl(f(n)\bigr)
\end{cases}`,
            },
          ],
        },
        {
          heading: '2. All 9 Unique Recurrences From Your Drive Sheet Solved Step-by-Step',
          qa: [
            {
              question: 'Master Theorem Set (R1 – R6):\n1) $T(n) = 2T(n/2) + n$\n2) $T(n) = 4T(n/2) + n^2$\n3) $T(n) = 3T(n/4) + n \\log n$\n4) $T(n) = 5T(n/5) + \\log n$\n5) $T(n) = 2T(n/4) + \\sqrt{n}$\n6) $T(n) = T(n/2) + n^2$',
              answer: 'Compare $f(n)$ against $n^{\\log_b a}$ in each case:',
              mathLabel: 'Master Theorem Solutions R1 – R6',
              math: String.raw`\begin{aligned}
\text{1) } a=2,b=2 &\implies n^{\log_2 2} = n;\; f(n)=n \;\text{[Case 2, }k=0\text{]} \implies \mathbf{\Theta(n \log n)} \\
\text{2) } a=4,b=2 &\implies n^{\log_2 4} = n^2;\; f(n)=n^2 \;\text{[Case 2, }k=0\text{]} \implies \mathbf{\Theta(n^2 \log n)} \\
\text{3) } a=3,b=4 &\implies n^{\log_4 3} \approx n^{0.79};\; f(n)=n\log n \gg n^{0.79} \;\text{[Case 3]} \implies \mathbf{\Theta(n \log n)} \\
\text{4) } a=5,b=5 &\implies n^{\log_5 5} = n^1;\; f(n)=\log n = O(n^{1-\epsilon}) \;\text{[Case 1]} \implies \mathbf{\Theta(n)} \\
\text{5) } a=2,b=4 &\implies n^{\log_4 2} = n^{1/2} = \sqrt{n};\; f(n)=\sqrt{n} \;\text{[Case 2, }k=0\text{]} \implies \mathbf{\Theta(\sqrt{n}\log n)} \\
\text{6) } a=1,b=2 &\implies n^{\log_2 1} = n^0 = 1;\; f(n)=n^2 \gg 1 \;\text{[Case 3]} \implies \mathbf{\Theta(n^2)}
\end{aligned}`,
            },
            {
              question: 'Advanced / Unequal-Split Recurrences (R7 – R9 — Recursion Tree & Master Case 3):\n7) $T(n) = T(n/3) + T(2n/3) + n$\n8) $T(n) = T(n/2) + T(n/4) + T(n/8) + n$\n9) $T(n) = 3T(n/4) + \\dfrac{n^2}{\\log n}$',
              answer: 'Unequal splits like R7 and R8 cannot use the standard Master Theorem — analyze level-by-level sums on the Recursion Tree!',
              mathLabel: 'Recursion Tree & Geometric Sum Solutions R7 – R9',
              math: String.raw`\begin{aligned}
\text{7) } &\text{At every full level: } \frac{n}{3} + \frac{2n}{3} = n. \text{ Shortest branch depth } = \log_3 n,\; \text{longest } = \log_{3/2} n \\
&\implies n\log_3 n \le T(n) \le n\log_{3/2} n \implies T(n) = \mathbf{\Theta(n \log n)} \\[6pt]
\text{8) } &\text{Level 0: } n,\;\; \text{Level 1: } \left(\frac{1}{2}+\frac{1}{4}+\frac{1}{8}\right)n = \frac{7}{8}n,\;\; \text{Level } k: \left(\frac{7}{8}\right)^k n \\
&\implies T(n) \le n \sum_{k=0}^{\infty} \left(\frac{7}{8}\right)^k = \frac{n}{1 - 7/8} = 8n \implies T(n) = \mathbf{\Theta(n)} \\[6pt]
\text{9) } &a=3,b=4 \implies n^{\log_4 3} \approx n^{0.79}. \text{ Since } \frac{n^2}{\log n} = \Omega\!\left(n^{0.79 + 1}\right) \text{ and regularity holds [Case 3]:} \\
&\implies T(n) = \mathbf{\Theta\!\left(\frac{n^2}{\log n}\right)}
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: POLISH NOTATIONS (INFIX, PREFIX & POSTFIX) & CONVERSIONS
    // =========================================================================
    {
      id: 'c12-expr-polish-conversions',
      title: '5. Infix, Prefix & Postfix Notations: Precedence, Associativity & Conversions',
      readTime: '14 min read',
      seo: {
        slug: 'isc-class-12-infix-prefix-postfix-conversion-stack-algorithm',
        title: 'Infix to Postfix & Infix to Prefix Conversion (Stack Method) | ISC Class 12 CS',
        h1: 'Polish Notations: Infix, Prefix & Postfix Expressions, Precedence & Stack Conversions',
        description:
          'Complete ISC Class 12 guide to Infix, Prefix (Polish), and Postfix (Reverse Polish) notations with expression tree diagram, associativity rules, and step-by-step stack traces.',
        keywords: ['Infix to Postfix ISC', 'Infix to Prefix ISC', 'Operator precedence associativity', 'Polish Reverse Polish notation'],
      },
      blocks: [
        {
          heading: '1. Why Polish (Prefix) & Reverse Polish (Postfix) Notations Matter',
          paragraphs: [
            'Humans write arithmetic in Infix Notation (operator between operands, e.g., $(A + B) * (C - D)$), which requires parentheses and precedence rules to avoid ambiguity. Polish mathematician Jan Łukasiewicz invented Prefix (Polish) and Postfix (Reverse Polish) notations, which encode operator precedence directly into the token order — requiring ZERO parentheses and evaluating in a single $O(n)$ left-to-right (or right-to-left) pass using a Stack!',
          ],
          diagram: {
            id: 'expr-tree-stack-flow',
            caption: 'Expression tree for (A + B) * (C − D) showing Preorder (Prefix) & Postorder (Postfix) traversals (left) and Postfix stack operand order (right)',
          },
          table: {
            headers: ['Precedence Level', 'Operators', 'Associativity', 'Exam Trap to Watch!'],
            rows: [
              ['1 (Highest)', '( )  Parentheses', 'Innermost first', 'Always evaluated before surrounding operators'],
              ['2', '^  (or $ for Exponentiation)', 'RIGHT-to-LEFT', 'A ^ B ^ C = A ^ (B ^ C) → Postfix: A B C ^ ^ (NOT A B ^ C ^)!'],
              ['3', '*   /   %', 'LEFT-to-RIGHT', 'A / B * C = (A / B) * C → Postfix: A B / C *'],
              ['4 (Lowest)', '+   -', 'LEFT-to-RIGHT', 'A - B + C = (A - B) + C → Postfix: A B - C +'],
            ],
          },
        },
        {
          heading: '2. Stack Algorithm: Infix $\\rightarrow$ Postfix (ISC Board 2–3 Mark Guaranteed Question)',
          steps: [
            'Scan the Infix expression from LEFT to RIGHT, one token at a time (or append a closing ) after pushing an opening ( onto the stack).',
            'If token is an Operand (letter/digit): append it directly to the Postfix output.',
            'If token is (: push it onto the operator stack.',
            'If token is ): pop and append operators from the stack to Postfix until the matching ( is popped (discard both parentheses).',
            'If token is an Operator op: while the stack is non-empty AND top is NOT ( AND [precedence(top) > precedence(op) OR (precedence(top) == precedence(op) AND op is LEFT-associative)], pop top to Postfix. Then push op onto the stack.',
            'After scanning all tokens, pop and append every remaining operator from the stack to Postfix.',
          ],
          table: {
            headers: ['Scanned Token', 'Stack (Bottom → Top)', 'Postfix Output Built'],
            rows: [
              ['A', 'empty', 'A'],
              ['+', '+', 'A'],
              ['(', '+ (', 'A'],
              ['B', '+ (', 'A B'],
              ['*', '+ ( *', 'A B'],
              ['C', '+ ( *', 'A B C'],
              ['-', '+ ( -   [pop *]', 'A B C *'],
              ['(', '+ ( - (', 'A B C *'],
              ['D', '+ ( - (', 'A B C * D'],
              ['/', '+ ( - ( /', 'A B C * D'],
              ['E', '+ ( - ( /', 'A B C * D E'],
              ['^', '+ ( - ( / ^', 'A B C * D E'],
              ['F', '+ ( - ( / ^', 'A B C * D E F'],
              [')', '+ ( -   [pop ^, /, (]', 'A B C * D E F ^ /'],
              ['*', '+ ( - *', 'A B C * D E F ^ /'],
              ['G', '+ ( - *', 'A B C * D E F ^ / G'],
              [')', '+   [pop *, -, (]', 'A B C * D E F ^ / G * -'],
              ['*', '+ *', 'A B C * D E F ^ / G * -'],
              ['H', '+ *', 'A B C * D E F ^ / G * - H'],
              ['End of Input', 'empty  [pop *, +]', 'A B C * D E F ^ / G * - H * +'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Fastest Exam Trick for Infix $\\rightarrow$ Prefix (Zero Mistakes!)',
            text: 'To convert Infix $\\rightarrow$ Prefix reliably every single time:\n1) Reverse the entire Infix string AND swap every ( with ) and ) with (.\n2) Run Infix $\\rightarrow$ Postfix on the reversed string — remembering that when popping equal-precedence operators, ONLY pop if the operator is RIGHT-associative (^), and DO NOT pop equal-precedence left-associative (+, -, *, /) operators!\n3) Reverse the resulting string — that is your exact Prefix expression!',
          },
        },
        {
          heading: '3. Reverse Conversions: Postfix $\\rightarrow$ Infix & Prefix $\\rightarrow$ Infix',
          bullets: [
            'Postfix $\\rightarrow$ Infix (Scan LEFT to RIGHT): Push operands onto a String stack. When an operator op arrives, pop op2 (first) and op1 (second), combine into "(" + op1 + " " + op + " " + op2 + ")", and push the string back.',
            'Prefix $\\rightarrow$ Infix (Scan RIGHT to LEFT): Push operands onto a String stack. When an operator op arrives, pop op1 (first!) and op2 (second!), combine into "(" + op1 + " " + op + " " + op2 + ")", and push back.',
          ],
          mathBlocks: [
            {
              label: 'Worked Conversion Checks (ISC Board Favorites)',
              latex: String.raw`\begin{aligned}
\text{1) Infix } (A + B) * (C - D) / E &\implies \text{Postfix: } A\,B\,+\,C\,D\,-\,*\,E\,/ \quad\mid\quad \text{Prefix: } /\,*\,+\,A\,B\,-\,C\,D\,E \\[4pt]
\text{2) Right-Assoc. } A \wedge B \wedge C &\implies \text{Postfix: } A\,B\,C\,\wedge\,\wedge \quad\mid\quad \text{Prefix: } \wedge\,A\,\wedge\,B\,C \\[4pt]
\text{3) Postfix } A\,B\,+\,C\,*\,D\,E\,-\,/ &\implies \text{Infix: } ((A + B) * C) / (D - E)
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: STACK EVALUATION & COMPLETE JAVA IMPLEMENTATION
    // =========================================================================
    {
      id: 'c12-expr-evaluation-java',
      title: '6. Evaluating Postfix & Prefix Expressions + Complete Java Implementation',
      readTime: '14 min read',
      seo: {
        slug: 'isc-class-12-postfix-prefix-evaluation-java-stack-program',
        title: 'Postfix & Prefix Evaluation Stack Trace + Java Program | ISC Class 12 CS',
        h1: 'Stack-Based Evaluation of Postfix & Prefix Expressions With Complete Java Code',
        description:
          'Step-by-step stack trace for evaluating Postfix and Prefix expressions, avoiding the op1 vs op2 subtraction/division trap, plus complete Java code for Infix-to-Postfix and Evaluation.',
        keywords: ['Postfix evaluation Java', 'Prefix evaluation stack trace', 'Infix to Postfix Java code ISC'],
      },
      blocks: [
        {
          heading: '1. Step-by-Step Trace: Evaluating Postfix "5 6 2 + * 12 4 / -"',
          paragraphs: [
            'Scan the Postfix expression LEFT to RIGHT. Push numbers onto an operand stack. Whenever an operator op arrives, pop the top element as op2 (right operand) and the next element as op1 (left operand), compute op1 op op2, and push the result back!',
          ],
          table: {
            headers: ['Token Read', 'Action Taken', 'Operand Stack (Bottom → Top)'],
            rows: [
              ['5', 'Push 5', '[ 5 ]'],
              ['6', 'Push 6', '[ 5, 6 ]'],
              ['2', 'Push 2', '[ 5, 6, 2 ]'],
              ['+', 'Pop op2=2, op1=6 → push 6 + 2 = 8', '[ 5, 8 ]'],
              ['*', 'Pop op2=8, op1=5 → push 5 * 8 = 40', '[ 40 ]'],
              ['12', 'Push 12', '[ 40, 12 ]'],
              ['4', 'Push 4', '[ 40, 12, 4 ]'],
              ['/', 'Pop op2=4, op1=12 → push 12 / 4 = 3', '[ 40, 3 ]'],
              ['-', 'Pop op2=3, op1=40 → push 40 − 3 = 37', '[ 37 ]  ← Final Answer!'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Prefix Evaluation Difference (Scan RIGHT to LEFT!)',
            text: 'When evaluating a Prefix expression such as "- * 5 + 6 2 / 12 4", scan from RIGHT to LEFT. Because the left operand is pushed AFTER the right operand, the FIRST popped element is op1 (left) and the SECOND popped element is op2 (right) — computing op1 op op2!',
          },
        },
        {
          heading: '2. Complete Java Implementation: Infix $\\rightarrow$ Postfix Converter & Postfix Evaluator',
          codeTitle: 'ExpressionEngine.java (Handles Precedence, Right-Associative ^ & Integer Evaluation)',
          code: `import java.util.Stack;

class ExpressionEngine {
    static int precedence(char op) {
        if (op == '^') return 3;
        if (op == '*' || op == '/' || op == '%') return 2;
        if (op == '+' || op == '-') return 1;
        return 0;
    }

    static String infixToPostfix(String infix) {
        Stack<Character> st = new Stack<>();
        StringBuilder out = new StringBuilder();

        for (int i = 0; i < infix.length(); i++) {
            char ch = infix.charAt(i);
            if (ch == ' ') continue;

            if (Character.isLetterOrDigit(ch)) {
                out.append(ch).append(' ');
            } else if (ch == '(') {
                st.push(ch);
            } else if (ch == ')') {
                while (!st.isEmpty() && st.peek() != '(') {
                    out.append(st.pop()).append(' ');
                }
                if (!st.isEmpty()) st.pop(); // discard '('
            } else {
                // Pop while top has higher prec, or equal prec and ch is left-associative
                while (!st.isEmpty() && st.peek() != '('
                        && (precedence(st.peek()) > precedence(ch)
                        || (precedence(st.peek()) == precedence(ch) && ch != '^'))) {
                    out.append(st.pop()).append(' ');
                }
                st.push(ch);
            }
        }
        while (!st.isEmpty()) {
            out.append(st.pop()).append(' ');
        }
        return out.toString().trim();
    }

    static int evaluatePostfix(String postfix) {
        Stack<Integer> st = new Stack<>();
        String[] tokens = postfix.trim().split("\\\\s+");

        for (String tok : tokens) {
            if (tok.length() == 1 && "+-*/%^".indexOf(tok.charAt(0)) != -1) {
                int op2 = st.pop(); // 1st pop = right operand
                int op1 = st.pop(); // 2nd pop = left operand
                switch (tok.charAt(0)) {
                    case '+': st.push(op1 + op2); break;
                    case '-': st.push(op1 - op2); break;
                    case '*': st.push(op1 * op2); break;
                    case '/': st.push(op1 / op2); break;
                    case '%': st.push(op1 % op2); break;
                    case '^': st.push((int) Math.pow(op1, op2)); break;
                }
            } else {
                st.push(Integer.parseInt(tok));
            }
        }
        return st.pop();
    }

    public static void main(String[] args) {
        System.out.println("Postfix: " + infixToPostfix("(A+B)*(C-D)/E"));
        System.out.println("Eval   : " + evaluatePostfix("5 6 2 + * 12 4 / -"));
    }
}`,
          output: `Postfix: A B + C D - * E /
Eval   : 37`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: COMPLETE PRACTICE BANK (ISC BOARD PYQS + 20 MCQS)
    // =========================================================================
    {
      id: 'c12-comp-expr-practice-bank',
      title: '7. Complete Practice Bank (ISC Board PYQs Solved + 20 Board-Style MCQs)',
      readTime: '20 min read',
      seo: {
        slug: 'isc-class-12-complexity-infix-postfix-pyqs-mcqs',
        title: 'ISC Class 12 Complexity & Polish Notation PYQs + 20 MCQs | Pi & Pixels',
        h1: 'Computational Complexity & Polish Notations — Solved ISC PYQs & 20 MCQs',
        description:
          'Practice solved ISC Board questions on Infix-to-Postfix/Prefix conversion, Postfix evaluation, and Big-O complexity plus 20 exam-focused MCQs.',
        keywords: ['ISC Infix to Postfix PYQs', 'Big O complexity MCQs ISC', 'Postfix evaluation questions'],
      },
      blocks: [
        {
          heading: 'Part A: Official ISC Board PYQs (Infix/Postfix/Prefix & Complexity)',
          qa: [
            {
              question: 'PYQ 1 (ISC 2020 Q2b [2 Marks]): Convert the following Infix notation to Postfix form:\n(A + B * C) - (E * F / H) + J',
              answer: 'Step-by-step grouping: (A + (B * C)) = A B C * +;  ((E * F) / H) = E F * H /.\nLeft-to-right subtraction then addition:\n((A B C * +) - (E F * H /)) + J  $\\implies$  A B C * + E F * H / - J +',
            },
            {
              question: 'PYQ 2 (ISC 2019 Q2b [2 Marks]): Convert the following Infix notation to Postfix form:\n(P + Q * R - S) / T * U',
              answer: 'Inside parentheses: P + (Q * R) - S $\\implies$ P Q R * + S -.\nOutside (left-to-right / then *): ((P Q R * + S -) / T) * U  $\\implies$  P Q R * + S - T / U *',
            },
            {
              question: 'PYQ 3 (ISC 2018 Q2b [2 Marks]): Convert the following Infix notation to Prefix form:\n(X + Y) / (Z * W / V)',
              answer: 'Left group: + X Y. Right group (left-to-right): (Z * W) / V $\\implies$ / * Z W V.\nCombine with /:  / + X Y / * Z W V',
            },
            {
              question: 'PYQ 4 (ISC 2023 Pattern [2 Marks]): Evaluate the Postfix expression showing stack states at each step:\n4, 5, 2, ^, +, 10, 2, /, -',
              answer: 'Trace: push 4, 5, 2 $\\to$ ^ pops 2, 5 $\\implies 5^2 = 25$ (stack: [4, 25]) $\\to$ + gives $4 + 25 = 29$ (stack: [29]) $\\to$ push 10, 2 $\\to$ / pops 2, 10 $\\implies 10 / 2 = 5$ (stack: [29, 5]) $\\to$ - pops 5, 29 $\\implies 29 - 5 = \\mathbf{24}$.',
            },
            {
              question: 'PYQ 5 (ISC Theory [2 Marks]): What is Big-O notation? Arrange the following growth rates in ascending order of complexity:\n$O(n^2),\\; O(1),\\; O(n \\log n),\\; O(2^n),\\; O(\\log n),\\; O(n),\\; O(\\sqrt{n})$.',
              answer: 'Big-$O$ notation expresses the asymptotic upper bound (worst-case growth rate) of an algorithm’s running time as input size $n \\to \\infty$, ignoring lower-order terms and constant factors.\nAscending order: $O(1) < O(\\log n) < O(\\sqrt{n}) < O(n) < O(n \\log n) < O(n^2) < O(2^n)$.',
            },
          ],
        },
        {
          heading: 'Part B: 20 ISC Board-Style MCQs (Complexity, Summations & Polish Notations)',
          qa: [
            {
              question: 'MCQ 1. What is the Big-O complexity of $T(n) = 7n^3 + 400n^2 \\log n + 99999$?\n(a) $O(n^2 \\log n)$   (b) $O(n^3)$   (c) $O(7n^3)$   (d) $O(n^5)$',
              answer: 'Correct Option: (b) $O(n^3)$ (drop lower-order terms and constant factor $7$).',
            },
            {
              question: 'MCQ 2. Which asymptotic notation represents a TIGHT bound (both upper and lower bound)?\n(a) Big-$O$   (b) Big-$\\Omega$   (c) Big-$\\Theta$   (d) Little-$o$',
              answer: 'Correct Option: (c) Big-$\\Theta$.',
            },
            {
              question: 'MCQ 3. What is the time complexity of: for(int i = 1; i * i <= n; i++) sum += i;?\n(a) $O(n)$   (b) $O(\\log n)$   (c) $O(\\sqrt{n})$   (d) $O(n^2)$',
              answer: 'Correct Option: (c) $O(\\sqrt{n})$.',
            },
            {
              question: 'MCQ 4. What is the time complexity of the Harmonic loop: for(i=1..n) for(j=1..n; j+=i) c++;?\n(a) $O(n)$   (b) $O(n \\log n)$   (c) $O(n\\sqrt{n})$   (d) $O(n^2)$',
              answer: 'Correct Option: (b) $O(n \\log n)$ (since $\\sum_{i=1}^n n/i = n H_n \\approx n \\ln n$).',
            },
            {
              question: 'MCQ 5. What is the time complexity of: for(i=n; i>=1; i/=2) for(j=1; j<=i; j++) c++;?\n(a) $O(\\log n)$   (b) $O(n)$   (c) $O(n \\log n)$   (d) $O(n^2)$',
              answer: 'Correct Option: (b) $O(n)$ (geometric series $n + n/2 + n/4 + \\dots < 2n$).',
            },
            {
              question: 'MCQ 6. Using the integral $\\int_1^n \\ln x\\,dx = n\\ln n - n + 1$, the complexity of $\\log_2(n!)$ is:\n(a) $O(n)$   (b) $O(\\log n)$   (c) $O(n \\log n)$   (d) $O(n^2)$',
              answer: 'Correct Option: (c) $O(n \\log n)$ (Stirling’s approximation).',
            },
            {
              question: 'MCQ 7. What is the time complexity of: for(i=1; i<=n; i++) for(j=1; j<=n*n; j*=2) c++;?\n(a) $O(n^2)$   (b) $O(n^2 \\log n)$   (c) $O(n \\log n)$   (d) $O(n^3)$',
              answer: 'Correct Option: (c) $O(n \\log n)$ (since $\\log_2(n^2) = 2\\log_2 n$).',
            },
            {
              question: 'MCQ 8. What is the time complexity of: for(i=1; i*i*i <= n; i++) for(j=1; j<=n; j++) c++;?\n(a) $O(n \\log n)$   (b) $O(n^{4/3})$   (c) $O(n^{3/2})$   (d) $O(n^2)$',
              answer: 'Correct Option: (b) $O(n^{4/3})$ ($n^{1/3} \\times n = n^{4/3}$).',
            },
            {
              question: 'MCQ 9. Using the Master Theorem, the solution to $T(n) = 2T(n/2) + n$ is:\n(a) $\\Theta(n)$   (b) $\\Theta(n \\log n)$   (c) $\\Theta(n^2)$   (d) $\\Theta(\\log n)$',
              answer: 'Correct Option: (b) $\\Theta(n \\log n)$ (Master Theorem Case 2).',
            },
            {
              question: 'MCQ 10. Using the Master Theorem, the solution to $T(n) = 4T(n/2) + n$ is:\n(a) $\\Theta(n)$   (b) $\\Theta(n \\log n)$   (c) $\\Theta(n^2)$   (d) $\\Theta(n^2 \\log n)$',
              answer: 'Correct Option: (c) $\\Theta(n^2)$ (Case 1: $n^{\\log_2 4} = n^2 \\gg n$).',
            },
            {
              question: 'MCQ 11. What is the BEST-case time complexity of Insertion Sort on an already sorted array of size $n$?\n(a) $O(1)$   (b) $O(\\log n)$   (c) $O(n)$   (d) $O(n^2)$',
              answer: 'Correct Option: (c) $O(n)$ (inner while loop makes only $1$ comparison per pass and never shifts).',
            },
            {
              question: 'MCQ 12. Which sorting algorithm ALWAYS runs in $\\Theta(n^2)$ in Best, Average, AND Worst cases?\n(a) Insertion Sort   (b) Selection Sort   (c) Merge Sort   (d) Optimized Bubble Sort',
              answer: 'Correct Option: (b) Selection Sort (always scans the entire unsorted suffix to find the minimum).',
            },
            {
              question: 'MCQ 13. Which pair correctly compares the growth of $(\\log n)^{10}$ and $n^{0.1}$ as $n \\to \\infty$?\n(a) $(\\log n)^{10} = \\Omega(n^{0.1})$   (b) $(\\log n)^{10} = O(n^{0.1})$   (c) Both are $\\Theta$-equivalent   (d) Cannot be compared',
              answer: 'Correct Option: (b) $(\\log n)^{10} = O(n^{0.1})$ — every positive power of $n$ eventually dominates every polylogarithm.',
            },
            {
              question: 'MCQ 14. Which data structure is used internally to convert an Infix expression to Postfix and evaluate it?\n(a) Queue   (b) Stack   (c) Binary Search Tree   (d) Linked List only',
              answer: 'Correct Option: (b) Stack (LIFO).',
            },
            {
              question: 'MCQ 15. Another standard name for Postfix notation is:\n(a) Polish Notation   (b) Reverse Polish Notation (RPN)   (c) Cambridge Notation   (d) Parenthesized Notation',
              answer: 'Correct Option: (b) Reverse Polish Notation (RPN) — whereas Prefix is Polish Notation.',
            },
            {
              question: 'MCQ 16. What is the Postfix equivalent of the right-associative expression A ^ B ^ C?\n(a) A B ^ C ^   (b) A B C ^ ^   (c) ^ ^ A B C   (d) ^ A ^ B C',
              answer: 'Correct Option: (b) A B C ^ ^ (since $A \\wedge (B \\wedge C)$ evaluates $B \\wedge C$ first).',
            },
            {
              question: 'MCQ 17. Evaluate the Postfix expression: 10 2 3 * + 4 -\n(a) $12$   (b) $32$   (c) $20$   (d) $8$',
              answer: 'Correct Option: (a) $12$. $2 * 3 = 6 \\to 10 + 6 = 16 \\to 16 - 4 = 12$.',
            },
            {
              question: 'MCQ 18. Evaluate the Postfix expression: 15 3 / 2 -\n(a) $-3$   (b) $3$   (c) $5$   (d) $1$',
              answer: 'Correct Option: (b) $3$. $15 / 3 = 5 \\to 5 - 2 = 3$ (remember: $op_1 - op_2$, NOT $2 - 5$!).',
            },
            {
              question: 'MCQ 19. Which tree traversal of an Expression Tree yields the exact Prefix expression?\n(a) Inorder   (b) Preorder   (c) Postorder   (d) Level-order',
              answer: 'Correct Option: (b) Preorder (Root → Left → Right). Postorder gives Postfix!',
            },
            {
              question: 'MCQ 20. What is the Prefix form of (A + B) * C?\n(a) + A B * C   (b) * + A B C   (c) A B + C *   (d) * A + B C',
              answer: 'Correct Option: (b) * + A B C.',
            },
          ],
        },
      ],
    },
  ],
};