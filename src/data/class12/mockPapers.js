export const mockPapersTopic12 = {
  id: 'c12-mock-papers',
  title: 'Full-Syllabus ISC Board Mock Papers (2 × 70-Mark Solved Papers)',
  seo: {
    slug: 'isc-class-12-computer-science-mock-papers-70-marks-solved',
    title: 'ISC Class 12 Computer Science 70-Mark Mock Papers (Solved) | Pi & Pixels',
    h1: 'ISC Class 12 Computer Science (868) — Two Complete 70-Mark Board Mock Papers With Solutions',
    description:
      'Practice two full-length 70-mark ISC Class 12 Computer Science Theory Mock Papers following the exact CISCE blueprint (Part I 20M + Sections A, B, C 50M) with visual K-Maps, tree diagrams, and complete Java solutions.',
    keywords: [
      'ISC Class 12 Computer Science Mock Paper',
      'ISC 868 Sample Paper 70 marks solved',
      'ISC Computer Science Specimen Paper practice',
      'ISC Class 12 K-Map Java Section B Section C solutions',
    ],
  },
  subtopics: [
    // =========================================================================
    // MOCK PAPER 1 — COMPLETE 70-MARK ISC CLASS 12 THEORY PAPER
    // =========================================================================
    {
      id: 'c12-mock-paper-1',
      title: 'Mock Paper 1: ISC Class 12 Computer Science (70 Marks • 3 Hours)',
      readTime: '35 min review',
      seo: {
        slug: 'isc-class-12-computer-science-mock-paper-1-solved',
        title: 'ISC Class 12 Computer Science Mock Paper 1 (70 Marks Solved) | Pi & Pixels',
        h1: 'Mock Paper 1 — ISC Class 12 Computer Science Theory (70 Marks, Full Solutions)',
        description:
          'Complete solved 70-mark ISC Class 12 CS Mock Paper 1 covering K-Maps (SOP & POS), 3×8 Decoder, Full Adder, Disarium, ShiftMat, Rearrange, Worker-Wages, BookShelf, Linked List & Binary Tree.',
        keywords: ['ISC Class 12 CS Mock Paper 1', 'Disarium Java ISC', 'ShiftMat ISC', 'Worker Wages inheritance ISC'],
      },
      blocks: [
        {
          heading: 'Exam Blueprint & Instructions (Time: 3 Hours | Maximum Marks: 70)',
          table: {
            headers: ['Section', 'Questions Included', 'Attempt Rule', 'Marks'],
            rows: [
              ['Part I (Compulsory)', 'Question 1 (10 × 1M) & Question 2 (2 + 2 + 3 + 3M)', 'Attempt ALL questions', '20 Marks'],
              ['Part II — Section A', 'Questions 3, 4 & 5 (K-Maps, Hardware, Logic)', 'Answer any TWO (2 × 10M)', '20 Marks'],
              ['Part II — Section B', 'Questions 6, 7 & 8 (Recursion, 2D Array, String Classes)', 'Answer any TWO (2 × 10M)', '20 Marks'],
              ['Part II — Section C', 'Questions 9, 10 & 11 (Inheritance, Stack/Queue, LL & Tree)', 'Answer any TWO (2 × 5M)', '10 Marks'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'How to Use This Mock Paper Effectively',
            text: 'Attempt every question on paper under a 3-hour timer BEFORE expanding "Show Answer". All 3 choices in Sections A, B, and C are fully solved below so you can verify every path!',
          },
        },

        // ---------------------------------------------------------------------
        // MOCK 1 — PART I (20 MARKS COMPULSORY)
        // ---------------------------------------------------------------------
        {
          heading: 'PART I (20 Marks) — Answer All Questions',
          qa: [
            {
              question: 'Question 1 [10 × 1 = 10 Marks]:\n(i) Assertion (A): Every term in a Canonical SOP expression contains all variables of the function.\n    Reason (R): Each term in a Canonical SOP is a Minterm.\n    (a) Both A and R true, R explains A   (b) Both true, R does not explain A   (c) A true, R false   (d) A false, R true\n(ii) Write the Dual of the Boolean equation: $A + B \\cdot C\' = 1$.\n(iii) State the Contrapositive of: "If it rains, then the match is cancelled."\n(iv) Minimum number of 2-input NAND gates required to build a 2-input XOR gate is: (a) 2  (b) 3  (c) 4  (d) 5\n(v) State the Big-$O$ time complexity of: for(int i=1; i<=n; i*=2) for(int j=1; j<=n; j++) sum++;\n(vi) Where MUST super(...) be placed inside a Java subclass constructor?\n(vii) State the Overflow condition for an array-based Circular Queue of size N (with front = rear = -1 initially).\n(viii) How many null child pointers exist in ANY Binary Tree having $10$ nodes?\n(ix) Write the Maxterm $M_6$ for a 3-variable function $F(A, B, C)$.\n(x) Which traversal of a Binary Search Tree (BST) prints elements in ascending sorted order?',
              answer: '(i) (a) Both A and R are true, and R is the correct explanation of A.\n(ii) Dual: $A \\cdot (B + C\') = 0$ (swap $+ \\leftrightarrow \\cdot$ and $1 \\leftrightarrow 0$; keep variables & primes unchanged).\n(iii) Contrapositive ($\\neg q \\Rightarrow \\neg p$): "If the match is not cancelled, then it does not rain."\n(iv) (c) $4$ NAND gates.\n(v) $O(n \\log n)$ (outer loop runs $\\log_2 n$ times, inner loop runs $n$ times).\n(vi) Strictly as the VERY FIRST executable statement inside the subclass constructor.\n(vii) (rear + 1) % N == front.\n(viii) $N + 1 = 10 + 1 = 11$ null pointers.\n(ix) $6 = 110_2 \\implies M_6 = (A\' + B\' + C)$ (in Maxterms: $1 = \\text{prime},\\; 0 = \\text{uncomplemented}$).\n(x) Inorder Traversal (Left → Root → Right).',
            },
            {
              question: 'Question 2(i) [2 Marks]: Convert the following Infix expression to Postfix notation:\n(A - B) * (C + D / E) ^ F',
              answer: 'Grouping by precedence (^ > * / > + -): (A - B) → A B -;  (C + (D / E)) → C D E / +;  power ^ binds before * → (C D E / +) F ^.\nMultiply both parts:  A B - C D E / + F ^ *',
            },
            {
              question: 'Question 2(ii) [2 Marks]: A matrix double M[-3…8][2…11] is stored in Column-Major Order (CMO) with Base Address $2000$ ($W = 8$ bytes per double). Calculate the memory address of M[4][6].',
              answer: 'Using the Column-Major formula with $L_r = -3, U_r = 8, L_c = 2$:',
              mathLabel: 'Mock 1 — Q2(ii) CMO Address Calculation',
              math: String.raw`\begin{aligned}
R &= 8 - (-3) + 1 = 12, \qquad W = 8 \text{ bytes} \\[4pt]
\text{Addr}\bigl(M[4][6]\bigr) &= 2000 + 8 \times \Bigl[(4 - (-3)) + 12 \times (6 - 2)\Bigr] \\
&= 2000 + 8 \times (7 + 48) = 2000 + 440 = \mathbf{2440}
\end{aligned}`,
            },
            {
              question: 'Question 2(iii) [3 Marks]: Trace the following recursive method and state: (a) mystery(7), (b) mystery(12), and (c) its worst-case Big-$O$ time complexity.\nint mystery(int n) {\n    if (n <= 1) return n;\n    if (n % 2 == 0) return n + mystery(n / 2);\n    else return mystery(n - 1);\n}',
              answer: '(a) mystery(7) → mystery(6) → 6 + mystery(3) → 6 + mystery(2) → 6 + 2 + mystery(1) = 6 + 2 + 1 = 9.\n(b) mystery(12) → 12 + mystery(6) = 12 + 9 = 21.\n(c) Time Complexity: $O(\\log n)$ — every even call halves $n$, and an odd call turns $n$ even in 1 step, so at most $2 \\log_2 n$ recursive calls occur.',
            },
            {
              question: 'Question 2(iv) [3 Marks]: Trace the recursive string method for transform("JaVa") and state in one sentence what the function computes.\nString transform(String s) {\n    if (s.length() == 0) return "";\n    char ch = s.charAt(0);\n    char toggled = Character.isUpperCase(ch) ? Character.toLowerCase(ch) : Character.toUpperCase(ch);\n    return transform(s.substring(1)) + toggled;\n}',
              answer: 'Dry Run:\n• transform("JaVa") = transform("aVa") + \'j\'\n• transform("aVa") = transform("Va") + \'A\'\n• transform("Va") = transform("a") + \'v\'\n• transform("a") = transform("") + \'A\'\n• transform("") = ""\nUnwinding returns: "AvAj".\nPurpose: It reverses the string while toggling the case of every letter.',
            },
          ],
        },

        // ---------------------------------------------------------------------
        // MOCK 1 — SECTION A (20 MARKS: ANSWER ANY 2 OF Q3, Q4, Q5)
        // ---------------------------------------------------------------------
        {
          heading: 'PART II — SECTION A (20 Marks • Answer Any TWO of Q3, Q4, Q5)',
          qa: [
            {
              question: 'Question 3 [5 + 5 = 10 Marks]:\n(a) Reduce $F(A, B, C, D) = \\sum(0, 2, 4, 5, 6, 7, 8, 10, 13, 15)$ using a 4-variable SOP K-Map and state the basic-gate circuit.\n(b) Reduce $F(P, Q, R, S) = \\prod(0, 1, 2, 3, 4, 6, 8, 9, 10, 11)$ using a 4-variable POS K-Map and state the basic-gate circuit.',
              answer: '(a) SOP K-Map forms 3 essential Quads (including the 4-Corner Roll-Over Quad), reducing to $F(A, B, C, D) = B\'D\' + A\'B + BD$ (3 AND gates + 1 three-input OR gate).\n(b) POS K-Map forms 1 Top–Bottom Roll-Over Octet $(Q)$ and 1 Left–Right Roll-Over Quad $(P + S)$, reducing to $F(P, Q, R, S) = Q \\cdot (P + S)$ (1 OR gate + 1 AND gate). Visual K-Map for Part (a) below:',
              kmap: {
                title: 'Mock 1 — Q3(a) SOP K-Map: F(A, B, C, D) = Σ(0, 2, 4, 5, 6, 7, 8, 10, 13, 15)',
                subtitle: '3 Essential Quads — 4-Corner Roll-Over + Row 01 + Vertical Overlap',
                vars: ['A', 'B', 'C', 'D'],
                mode: 'SOP',
                ones: [0, 2, 4, 5, 6, 7, 8, 10, 13, 15],
                groups: [
                  {
                    color: 'purple',
                    label: "Quad 1 (4-Corner Roll): {0, 2, 8, 10} → B'D'",
                    rects: [
                      { r1: 0, c1: 0, r2: 0, c2: 0, openTop: true, openLeft: true },
                      { r1: 0, c1: 3, r2: 0, c2: 3, openTop: true, openRight: true },
                      { r1: 3, c1: 0, r2: 3, c2: 0, openBottom: true, openLeft: true },
                      { r1: 3, c1: 3, r2: 3, c2: 3, openBottom: true, openRight: true },
                    ],
                  },
                  {
                    color: 'blue',
                    label: "Quad 2 (Row 01): {4, 5, 6, 7} → A'B",
                    rects: [{ r1: 1, c1: 0, r2: 1, c2: 3 }],
                  },
                  {
                    color: 'emerald',
                    label: 'Quad 3 (Cols 01, 11): {5, 7, 13, 15} → BD',
                    rects: [{ r1: 1, c1: 1, r2: 2, c2: 2 }],
                  },
                ],
                result: "F(A, B, C, D) = B'D' + A'B + BD",
              },
            },
            {
              question: 'Question 3(b) Visual K-Map Verification: Show the POS K-Map for $F(P, Q, R, S) = \\prod(0, 1, 2, 3, 4, 6, 8, 9, 10, 11)$.',
              answer: 'Top–Bottom Roll-Over Octet yields $(Q)$ and Left–Right Roll-Over Quad yields $(P + S)$:',
              kmap: {
                title: 'Mock 1 — Q3(b) POS K-Map: F(P, Q, R, S) = Π(0, 1, 2, 3, 4, 6, 8, 9, 10, 11)',
                subtitle: '1 Roll-Over Octet + 1 Roll-Over Quad of 0s',
                vars: ['P', 'Q', 'R', 'S'],
                mode: 'POS',
                zeros: [0, 1, 2, 3, 4, 6, 8, 9, 10, 11],
                groups: [
                  {
                    color: 'purple',
                    label: 'Octet (Top–Bottom Roll): {M0, M1, M2, M3, M8, M9, M10, M11} → (Q)',
                    rects: [
                      { r1: 0, c1: 0, r2: 0, c2: 3, openTop: true },
                      { r1: 3, c1: 0, r2: 3, c2: 3, openBottom: true },
                    ],
                  },
                  {
                    color: 'amber',
                    label: 'Quad (Left–Right Roll): {M0, M2, M4, M6} → (P + S)',
                    rects: [
                      { r1: 0, c1: 0, r2: 1, c2: 0, openLeft: true },
                      { r1: 0, c1: 3, r2: 1, c2: 3, openRight: true },
                    ],
                  },
                ],
                result: 'F(P, Q, R, S) = Q · (P + S)',
              },
            },
            {
              question: 'Question 4 [5 + 5 = 10 Marks]:\n(a) A university grants a Merit Scholarship ($X = 1$) based on 4 inputs: $G$ (Grades $\\ge 90\\%$), $S$ (National Sports), $E$ (Economically Weak), $D$ (Clean Discipline). Scholarship is granted if: (1) $G=1$ and $D=1$, OR (2) $S=1, E=1, D=1$, OR (3) $G=1$ and $E=1$ even if $S=0$. Write the Cardinal SOP $\\sum(...)$ and minimal SOP.\n(b) Differentiate between a $3 \\times 8$ Decoder and an $8:1$ Multiplexer. Draw the logic circuit of a $3 \\times 8$ Decoder and explain its working for input $(1, 0, 1)_2$.',
              answer: '(a) Terms: $G \\cdot D \\to \\{9, 11, 13, 15\\}$; $S \\cdot E \\cdot D \\to \\{7, 15\\}$; $G \\cdot E \\to \\{10, 11, 14, 15\\}$.\nCardinal SOP: $X(G, S, E, D) = \\sum(7, 9, 10, 11, 13, 14, 15)$.\nMinimal SOP: $X = GD + GE + SED$.\n(b) Decoder has $n$ inputs and $2^n$ outputs (no select lines; activates 1 minterm line); MUX has $2^n$ data inputs, $n$ select lines, and strictly $1$ output. For $(A,B,C)=(1,0,1)_2 = 5$, only AND gate $D_5 = A \\cdot B\' \\cdot C$ receives $(1,1,1)$ and outputs $1$.',
              diagram: {
                id: 'comb-decoder-3to8',
                caption: 'Mock 1 — Q4(b): 3×8 Binary-to-Octal Decoder Circuit Diagram',
              },
            },
            {
              question: 'Question 5 [5 + 5 = 10 Marks]:\n(a) Verify using a truth table that Modus Tollens $[\\neg q \\land (p \\Rightarrow q)] \\Rightarrow \\neg p$ is a Tautology. Also write the Converse, Inverse, and Contrapositive of $p \\Rightarrow (\\neg q \\land r)$.\n(b) Draw the logic circuit of a Full Adder built using TWO Half Adders and ONE OR Gate, and algebraically show that $C_{\\text{out}} = AB + C_{\\text{in}}(A \\oplus B)$.',
              answer: '(a) Modus Tollens truth table evaluates to all $1$s across rows $(00, 01, 10, 11)$ $\\implies$ Tautology! Variants of $p \\Rightarrow (\\neg q \\land r)$: Converse $(\\neg q \\land r) \\Rightarrow p$; Inverse $\\neg p \\Rightarrow (q \\lor \\neg r)$; Contrapositive $(q \\lor \\neg r) \\Rightarrow \\neg p$.\n(b) $C_{\\text{out}} = A\'BC_{\\text{in}} + AB\'C_{\\text{in}} + ABC_{\\text{in}}\' + ABC_{\\text{in}} = C_{\\text{in}}(A\'B + AB\') + AB(C_{\\text{in}}\' + C_{\\text{in}}) = AB + C_{\\text{in}}(A \\oplus B)$.',
              diagram: {
                id: 'logic-full-adder',
                caption: 'Mock 1 — Q5(b): Full Adder Constructed From Two Half Adders and One OR Gate',
              },
            },
          ],
        },

        // ---------------------------------------------------------------------
        // MOCK 1 — SECTION B (20 MARKS: ANSWER ANY 2 OF Q6, Q7, Q8)
        // ---------------------------------------------------------------------
        {
          heading: 'PART II — SECTION B (20 Marks • Answer Any TWO of Q6, Q7, Q8)',
          qa: [
            {
              question: 'Question 6 [10 Marks — Recursive Number Class]: Design a class Disarium to check whether a number is a Disarium number (sum of digits powered by their respective 1-based positions equals the number, e.g., $135 = 1^1 + 3^2 + 5^3$). Members: int num, int size; Disarium(int nn); void countDigit(); int sumOfDigits(int n, int p) [RECURSIVE]; void check(); and main().',
              answer: 'Complete 10-mark ISC Section B solution using recursion from rightmost digit (position p) down to position 1:',
              code: `import java.util.Scanner;

class Disarium {
    int num;
    int size;

    Disarium(int nn) {
        num = nn;
        size = 0;
    }

    void countDigit() {
        int temp = num;
        size = 0;
        while (temp > 0) {
            size++;
            temp /= 10;
        }
    }

    int sumOfDigits(int n, int p) {
        if (n == 0) return 0;
        return (int) Math.pow(n % 10, p) + sumOfDigits(n / 10, p - 1);
    }

    void check() {
        countDigit();
        if (sumOfDigits(num, size) == num) {
            System.out.println(num + " is a Disarium Number.");
        } else {
            System.out.println(num + " is NOT a Disarium Number.");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        Disarium obj = new Disarium(sc.nextInt());
        obj.check();
    }
}`,
            },
            {
              question: 'Question 7 [10 Marks — 2D Matrix Class with Object Passing]: Design a class ShiftMat (int mat[][], int m, int n) that accepts an $m \\times n$ matrix and shifts every row UP cyclically by one position (Row 0 moves to Row $m - 1$) via method void cyclic(ShiftMat P) storing the result in the current object, plus input(), display(), and main().',
              answer: 'Using modulo index `(i + 1) % m` copies Row `i + 1` of `P` cleanly into Row `i` of `this.mat` (wrapping Row 0 into Row `m - 1`):',
              code: `import java.util.Scanner;

class ShiftMat {
    int[][] mat;
    int m, n;

    ShiftMat(int mm, int nn) {
        m = mm;
        n = nn;
        mat = new int[m][n];
    }

    void input() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + (m * n) + " elements:");
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++) mat[i][j] = sc.nextInt();
    }

    void cyclic(ShiftMat P) {
        for (int i = 0; i < m; i++) {
            int srcRow = (i + 1) % m;
            for (int j = 0; j < n; j++) {
                this.mat[i][j] = P.mat[srcRow][j];
            }
        }
    }

    void display() {
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) System.out.print(mat[i][j] + "\\t");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter rows m and cols n: ");
        int r = sc.nextInt(), c = sc.nextInt();
        ShiftMat orig = new ShiftMat(r, c);
        ShiftMat shifted = new ShiftMat(r, c);
        orig.input();
        shifted.cyclic(orig);
        System.out.println("ORIGINAL MATRIX:");
        orig.display();
        System.out.println("CYCLICALLY SHIFTED MATRIX:");
        shifted.display();
    }
}`,
            },
            {
              question: 'Question 8 [10 Marks — String Manipulation Class]: Design a class Rearrange (String wrd, String newwrd) that reads an uppercase word (readword()), counts vowels & consonants (freq_vow_con()), builds newwrd with all vowels first followed by all consonants in original order (arrange()), displays both words (display()), and includes main().',
              answer: 'Clean single-pass partitioning using two StringBuilders:',
              code: `import java.util.Scanner;

class Rearrange {
    String wrd;
    String newwrd;

    Rearrange() {
        wrd = "";
        newwrd = "";
    }

    void readword() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a word in UPPERCASE: ");
        wrd = sc.next().toUpperCase();
    }

    void freq_vow_con() {
        int v = 0, c = 0;
        for (int i = 0; i < wrd.length(); i++) {
            char ch = wrd.charAt(i);
            if ("AEIOU".indexOf(ch) != -1) v++;
            else if (Character.isLetter(ch)) c++;
        }
        System.out.println("Vowels = " + v + ", Consonants = " + c);
    }

    void arrange() {
        StringBuilder vows = new StringBuilder();
        StringBuilder cons = new StringBuilder();
        for (int i = 0; i < wrd.length(); i++) {
            char ch = wrd.charAt(i);
            if ("AEIOU".indexOf(ch) != -1) vows.append(ch);
            else cons.append(ch);
        }
        newwrd = vows.toString() + cons.toString();
    }

    void display() {
        System.out.println("Original Word   : " + wrd);
        System.out.println("Rearranged Word : " + newwrd);
    }

    public static void main(String[] args) {
        Rearrange obj = new Rearrange();
        obj.readword();
        obj.freq_vow_con();
        obj.arrange();
        obj.display();
    }
}`,
            },
          ],
        },

        // ---------------------------------------------------------------------
        // MOCK 1 — SECTION C (10 MARKS: ANSWER ANY 2 OF Q9, Q10, Q11)
        // ---------------------------------------------------------------------
        {
          heading: 'PART II — SECTION C (10 Marks • Answer Any TWO of Q9, Q10, Q11)',
          diagram: {
            id: 'mock1-binary-tree',
            caption: 'Diagram for Mock Paper 1 — Question 11(b)',
          },
          qa: [
            {
              question: 'Question 9 [5 Marks — Inheritance]: Superclass Worker has String name, double basic, constructor Worker(String nm, double b), and void display(). Define ONLY the subclass Wages adding int hrs, double rate, double wage; constructor Wages(...); double overtime() returning hrs * rate; and overridden void display() computing wage = overtime() + basic and displaying all details.',
              answer: 'Chains superclass constructor via super(nm, b) and calls super.display() cleanly:',
              code: `class Wages extends Worker {
    int hrs;
    double rate;
    double wage;

    Wages(String nm, double b, int h, double r) {
        super(nm, b);
        hrs = h;
        rate = r;
        wage = 0.0;
    }

    double overtime() {
        return hrs * rate;
    }

    @Override
    void display() {
        super.display();
        wage = overtime() + basic;
        System.out.println("Overtime Hours = " + hrs);
        System.out.println("Rate per Hour  = " + rate);
        System.out.println("Total Wage     = " + wage);
    }
}`,
            },
            {
              question: 'Question 10 [5 Marks — Linear Data Structure]: Define class BookShelf storing up to cap book titles (String bk[], int cap, int top) with constructor BookShelf(int c) setting top = -1, void pushBook(String title) printing "SHELF FULL" on overflow, and String popBook() returning "EMPTY" on underflow. (b) Name the entity and its operating principle.',
              answer: '(b) Entity: Stack; Principle: LIFO (Last-In, First-Out).',
              code: `class BookShelf {
    String[] bk;
    int cap;
    int top;

    BookShelf(int c) {
        cap = c;
        top = -1;
        bk = new String[cap];
    }

    void pushBook(String title) {
        if (top == cap - 1) {
            System.out.println("SHELF FULL");
        } else {
            bk[++top] = title;
        }
    }

    String popBook() {
        if (top == -1) {
            return "EMPTY";
        }
        return bk[top--];
    }
}`,
            },
            {
              question: 'Question 11 [2 + 3 = 5 Marks — Linked List & Binary Tree]:\n(a) Given class Node { int data; Node next; }, write a method int sumOddNodes(Node start) that returns the sum of all ODD integers in the linked list.\n(b) Refer to the Binary Tree diagram (Root P) shown above and answer:\n    (i) List all External (Leaf) nodes and Internal nodes.\n    (ii) State the Height (edges) and Size of the tree.\n    (iii) Write the Preorder, Inorder, and Postorder traversals.',
              answer: '(b)(i) External (Leaf) Nodes: S, W, U, V. Internal Nodes: P, Q, R, T.\n(b)(ii) Height = 3 edges (4 levels: 0, 1, 2, 3); Size = 8 nodes.\n(b)(iii) Traversals:\n• Preorder (N–L–R): P, Q, S, T, W, R, U, V\n• Inorder (L–N–R): S, Q, W, T, P, U, R, V\n• Postorder (L–R–N): S, W, T, Q, U, V, R, P',
              code: `int sumOddNodes(Node start) {
    int sum = 0;
    for (Node ptr = start; ptr != null; ptr = ptr.next) {
        if (ptr.data % 2 != 0) {
            sum += ptr.data;
        }
    }
    return sum;
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // MOCK PAPER 2 — COMPLETE 70-MARK ISC CLASS 12 THEORY PAPER
    // =========================================================================
    {
      id: 'c12-mock-paper-2',
      title: 'Mock Paper 2: ISC Class 12 Computer Science (70 Marks • 3 Hours)',
      readTime: '35 min review',
      seo: {
        slug: 'isc-class-12-computer-science-mock-paper-2-solved',
        title: 'ISC Class 12 Computer Science Mock Paper 2 (70 Marks Solved) | Pi & Pixels',
        h1: 'Mock Paper 2 — ISC Class 12 Computer Science Theory (70 Marks, Full Solutions)',
        description:
          'Complete solved 70-mark ISC Class 12 CS Mock Paper 2 featuring SOP & POS K-Maps, 8×3 Encoder, 4:1 MUX, 4-NAND XOR, Emirp, EqMat, VowelWord, Product-Sales, Circular Queue, Linked List & Binary Tree.',
        keywords: ['ISC Class 12 CS Mock Paper 2', 'Emirp Java ISC', 'EqMat ISC Java', 'Product Sales inheritance ISC'],
      },
      blocks: [
        {
          heading: 'PART I (20 Marks) — Answer All Questions',
          qa: [
            {
              question: 'Question 1 [10 × 1 = 10 Marks]:\n(i) Assertion (A): A redundant group in a Karnaugh Map must be excluded from the final minimized expression.\n    Reason (R): Every cell inside a redundant group is already covered by other essential groups.\n    (a) Both A & R true, R explains A   (b) Both true, R does not explain A   (c) A true, R false   (d) A false, R true\n(ii) Find the Complement of $F = A \\cdot (B\' + C)$ using De Morgan’s Laws.\n(iii) How many select lines are required for a $16:1$ Multiplexer?\n(iv) State the tight time complexity of the Harmonic loop: for(i=1; i<=n; i++) for(j=1; j<=n; j+=i) c++;\n(v) Write the Prefix form of $(A + B) * (C - D)$.\n(vi) Which Java keyword prevents a superclass method from being overridden in subclasses?\n(vii) What are the implicit modifiers of every variable declared inside a Java interface?\n(viii) In a Circular Deque of size $N$, write the safe Java expression to move front backward by 1 step.\n(ix) What is the maximum number of nodes possible at Level $3$ (Root at Level $0$) of a Binary Tree?\n(x) Minimum number of 2-input NOR gates required to build a 2-input XOR gate is: (a) 3  (b) 4  (c) 5  (d) 6',
              answer: '(i) (a) Both A and R are true, and R explains A.\n(ii) $F\' = [A \\cdot (B\' + C)]\' = A\' + (B\' + C)\' = A\' + B \\cdot C\'$.\n(iii) $4$ select lines (since $16 = 2^4$).\n(iv) $\\Theta(n \\log n)$ (Harmonic sum $n H_n \\approx n \\ln n$).\n(v) * + A B - C D.\n(vi) final.\n(vii) public static final.\n(viii) front = (front - 1 + N) % N.\n(ix) $2^3 = 8$ nodes.\n(x) (c) $5$ NOR gates ($4$ NOR gates build XNOR, plus $1$ NOR inverter for XOR).',
            },
            {
              question: 'Question 2(i) [2 Marks]: Evaluate the following Postfix expression showing stack contents at each step:\n6, 2, 3, +, *, 8, 4, /, -',
              answer: 'Trace: push 6, 2, 3 → + pops 3, 2 ⇒ 5 (stack: [6, 5]) → * pops 5, 6 ⇒ 30 (stack: [30]) → push 8, 4 → / pops 4, 8 ⇒ 2 (stack: [30, 2]) → - pops 2, 30 ⇒ 30 − 2 = 28.',
            },
            {
              question: 'Question 2(ii) [2 Marks]: A square matrix A[m][m] ($W = 4$ bytes) is stored in Row-Major Order (RMO). If A[1][1] is at address $2000$ and A[3][4] is at address $2068$, find the exact order ($m \\times m$) of matrix A.',
              answer: 'Apply the Relative Anchor Formula for Row-Major Order:',
              mathLabel: 'Mock 2 — Q2(ii) Finding Matrix Order m × m',
              math: String.raw`\begin{aligned}
2068 &= 2000 + 4 \times \Bigl[m \cdot (3 - 1) + (4 - 1)\Bigr] \\
68 &= 4 \times (2m + 3) \implies 17 = 2m + 3 \implies 2m = 14 \implies m = 7 \\
\therefore\; &\text{Order of square matrix } A = \mathbf{7 \times 7}
\end{aligned}`,
            },
            {
              question: 'Question 2(iii) [3 Marks]: Trace gcdLike(48, 18), state its return value, and state what algorithm it implements.\nint gcdLike(int a, int b) {\n    if (b == 0) return a;\n    return gcdLike(b, a % b);\n}',
              answer: 'Trace: gcdLike(48, 18) → gcdLike(18, 12) → gcdLike(12, 6) → gcdLike(6, 0) → returns 6.\nAlgorithm: Euclid’s Algorithm for computing the Greatest Common Divisor (GCD / HCF) in $O(\\log(\\min(a, b)))$ time.',
            },
            {
              question: 'Question 2(iv) [3 Marks]: Trace recur(1011), state its return value, and explain what mathematical conversion it performs.\nint recur(int n) {\n    if (n == 0) return 0;\n    return (n % 10) + 2 * recur(n / 10);\n}',
              answer: 'Trace:\n• recur(1011) = 1 + 2 * recur(101)\n• recur(101) = 1 + 2 * recur(10)\n• recur(10) = 0 + 2 * recur(1)\n• recur(1) = 1 + 2 * recur(0) = 1\nUnwinding: recur(10) = 2 → recur(101) = 1 + 4 = 5 → recur(1011) = 1 + 10 = 11.\nPurpose: Converts a binary number (stored as an integer of 0s and 1s) into its Decimal (Base 10) equivalent ($1011_2 = 11_{10}$)!',
            },
          ],
        },

        // ---------------------------------------------------------------------
        // MOCK 2 — SECTION A (20 MARKS: ANSWER ANY 2 OF Q3, Q4, Q5)
        // ---------------------------------------------------------------------
        {
          heading: 'PART II — SECTION A (20 Marks • Answer Any TWO of Q3, Q4, Q5)',
          qa: [
            {
              question: 'Question 3 [5 + 5 = 10 Marks]:\n(a) Reduce $F(A, B, C, D) = \\sum(0, 1, 2, 4, 5, 6, 8, 9, 12, 13)$ using a 4-variable SOP K-Map.\n(b) Reduce $F(W, X, Y, Z) = \\prod(0, 2, 3, 4, 6, 7, 8, 10, 12, 14)$ using a 4-variable POS K-Map.',
              answer: '(a) SOP K-Map forms 1 Octet (Cols 00 & 01 → $C\'$) and 1 Left–Right Roll-Over Quad (Rows 00 & 01, Cols 00 & 10 → $A\'D\'$), giving $F = C\' + A\'D\'$.\n(b) POS K-Map forms 1 Left–Right Roll-Over Octet ($Z$) and 1 Quad ($W + Y\'$), giving $F = Z \\cdot (W + Y\')$. Visual K-Map for Part (a):',
              kmap: {
                title: 'Mock 2 — Q3(a) SOP K-Map: F(A, B, C, D) = Σ(0, 1, 2, 4, 5, 6, 8, 9, 12, 13)',
                subtitle: '1 Octet (Cols 00 & 01) + 1 Left–Right Roll-Over Quad',
                vars: ['A', 'B', 'C', 'D'],
                mode: 'SOP',
                ones: [0, 1, 2, 4, 5, 6, 8, 9, 12, 13],
                groups: [
                  {
                    color: 'blue',
                    label: "Octet (Cols 00 & 01): {0, 1, 4, 5, 12, 13, 8, 9} → C'",
                    rects: [{ r1: 0, c1: 0, r2: 3, c2: 1 }],
                  },
                  {
                    color: 'emerald',
                    label: "Quad (Left–Right Roll): {0, 2, 4, 6} → A'D'",
                    rects: [
                      { r1: 0, c1: 0, r2: 1, c2: 0, openLeft: true },
                      { r1: 0, c1: 3, r2: 1, c2: 3, openRight: true },
                    ],
                  },
                ],
                result: "F(A, B, C, D) = C' + A'D'",
              },
            },
            {
              question: 'Question 3(b) Visual K-Map Verification: Show the POS K-Map for $F(W, X, Y, Z) = \\prod(0, 2, 3, 4, 6, 7, 8, 10, 12, 14)$.',
              answer: 'Left–Right Roll-Over Octet yields $(Z)$ and Quad yields $(W + Y\')$:',
              kmap: {
                title: 'Mock 2 — Q3(b) POS K-Map: F(W, X, Y, Z) = Π(0, 2, 3, 4, 6, 7, 8, 10, 12, 14)',
                subtitle: 'Left–Right Roll-Over Octet + Overlapping Quad of 0s',
                vars: ['W', 'X', 'Y', 'Z'],
                mode: 'POS',
                zeros: [0, 2, 3, 4, 6, 7, 8, 10, 12, 14],
                groups: [
                  {
                    color: 'purple',
                    label: 'Octet (Left–Right Roll): {M0, M2, M4, M6, M12, M14, M8, M10} → (Z)',
                    rects: [
                      { r1: 0, c1: 0, r2: 3, c2: 0, openLeft: true },
                      { r1: 0, c1: 3, r2: 3, c2: 3, openRight: true },
                    ],
                  },
                  {
                    color: 'amber',
                    label: "Quad (Rows 00, 01 & Cols 11, 10): {M2, M3, M6, M7} → (W + Y')",
                    rects: [{ r1: 0, c1: 2, r2: 1, c2: 3 }],
                  },
                ],
                result: "F(W, X, Y, Z) = Z · (W + Y')",
              },
            },
            {
              question: 'Question 4 [5 + 5 = 10 Marks]:\n(a) Draw the logic circuit diagram of an Octal-to-Binary ($8 \\times 3$) Encoder, state its Boolean output equations, and explain how it encodes octal digit $5$.\n(b) Prove the Consensus Theorem $AB + A\'C + BC = AB + A\'C$ algebraically (stating laws) and write its Dual.',
              answer: '(a) Equations: $X = D_4+D_5+D_6+D_7$, $Y = D_2+D_3+D_6+D_7$, $Z = D_1+D_3+D_5+D_7$. When $D_5 = 1$, gates $X$ and $Z$ receive $1$ while $Y$ receives $0 \\implies (101)_2 = 5_8$.\n(b) Proof: $AB + A\'C + BC(A + A\') = AB(1 + C) + A\'C(1 + B) = AB + A\'C$. Dual: $(A + B)(A\' + C)(B + C) = (A + B)(A\' + C)$.',
              diagram: {
                id: 'comb-encoder-8to3',
                caption: 'Mock 2 — Q4(a): 8×3 Octal-to-Binary Encoder Circuit Diagram',
              },
            },
            {
              question: 'Question 5 [5 + 5 = 10 Marks]:\n(a) Draw the block symbol and internal logic circuit of a $4:1$ Multiplexer. Show how to connect its data pins $I_0$–$I_3$ (with $S_1 = A, S_0 = B$) to implement $F(A, B, C) = \\sum(1, 2, 6, 7)$.\n(b) Realize a 2-input XOR gate using ONLY $4$ NAND gates and verify the output algebraically.',
              answer: '(a) For $F(A, B, C) = \\sum(1, 2, 6, 7)$: $I_0 = C,\\; I_1 = C\',\\; I_2 = 0,\\; I_3 = 1$.\n(b) $G_1 = \\overline{AB}$, $G_2 = \\overline{A \\cdot G_1} = \\overline{AB\'}$, $G_3 = \\overline{B \\cdot G_1} = \\overline{A\'B}$, $G_4 = \\overline{G_2 \\cdot G_3} = AB\' + A\'B = A \\oplus B$.',
              diagram: {
                id: 'comb-mux-4to1',
                caption: 'Mock 2 — Q5(a): 4:1 Multiplexer Block Symbol & Internal Gate Circuit',
              },
            },
          ],
        },

        // ---------------------------------------------------------------------
        // MOCK 2 — SECTION B (20 MARKS: ANSWER ANY 2 OF Q6, Q7, Q8)
        // ---------------------------------------------------------------------
        {
          heading: 'PART II — SECTION B (20 Marks • Answer Any TWO of Q6, Q7, Q8)',
          qa: [
            {
              question: 'Question 6 [10 Marks — Recursive Prime Class]: Design a class Emirp to check if a number is an Emirp number (a prime whose reverse is ALSO prime, e.g., $13$ and $31$). Members: int n, rev, f; Emirp(int nn); int isPrime(int x) [RECURSIVE using divisor f]; void isEmirp(); and main().',
              answer: 'Reset f = 2 before each recursive isPrime(...) call so both n and rev start trial division cleanly from 2:',
              code: `import java.util.Scanner;

class Emirp {
    int n, rev, f;

    Emirp(int nn) {
        n = nn;
        rev = 0;
        f = 2;
    }

    int isPrime(int x) {
        if (x < 2) return 0;
        if (f * f > x) return 1;
        if (x % f == 0) return 0;
        f++;
        return isPrime(x);
    }

    void isEmirp() {
        int temp = n;
        rev = 0;
        while (temp > 0) {
            rev = rev * 10 + (temp % 10);
            temp /= 10;
        }
        f = 2;
        int p1 = isPrime(n);
        f = 2;
        int p2 = isPrime(rev);

        if (p1 == 1 && p2 == 1) {
            System.out.println(n + " is an Emirp Number (Reverse = " + rev + ").");
        } else {
            System.out.println(n + " is NOT an Emirp Number.");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        Emirp obj = new Emirp(sc.nextInt());
        obj.isEmirp();
    }
}`,
            },
            {
              question: 'Question 7 [10 Marks — 2D Array Equality Class]: Design class EqMat (int a[][], int m, int n) with constructor EqMat(int mm, int nn), void readarray(), static int check(EqMat P, EqMat Q) returning 1 if both matrices have identical dimensions and identical elements (else 0), void print(), and main().',
              answer: 'Official ISC Board Section B favorite — checks dimensions first before comparing cell-by-cell:',
              code: `import java.util.Scanner;

class EqMat {
    int[][] a;
    int m, n;

    EqMat(int mm, int nn) {
        m = mm;
        n = nn;
        a = new int[m][n];
    }

    void readarray() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + (m * n) + " elements:");
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++) a[i][j] = sc.nextInt();
    }

    static int check(EqMat P, EqMat Q) {
        if (P.m != Q.m || P.n != Q.n) return 0;
        for (int i = 0; i < P.m; i++) {
            for (int j = 0; j < P.n; j++) {
                if (P.a[i][j] != Q.a[i][j]) return 0;
            }
        }
        return 1;
    }

    void print() {
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) System.out.print(a[i][j] + "\\t");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter rows and cols: ");
        int r = sc.nextInt(), c = sc.nextInt();
        EqMat A = new EqMat(r, c);
        EqMat B = new EqMat(r, c);
        System.out.println("Matrix 1:");
        A.readarray();
        System.out.println("Matrix 2:");
        B.readarray();
        System.out.println(check(A, B) == 1 ? "EQUAL MATRICES" : "NOT EQUAL MATRICES");
    }
}`,
            },
            {
              question: 'Question 8 [10 Marks — Sentence Word Partitioning Class]: Design a class VowelWord that accepts a sentence in uppercase ending with ".", "?" or "!", counts how many words BOTH begin AND end with a vowel, and builds a new sentence placing all such vowel-framed words first followed by the remaining words in their original order.',
              answer: 'Uses StringTokenizer to extract words cleanly without splitting issues on extra spaces:',
              code: `import java.util.*;

class VowelWord {
    String sent;
    String result;
    int count;

    VowelWord() {
        sent = "";
        result = "";
        count = 0;
    }

    boolean isVowel(char ch) {
        return "AEIOU".indexOf(ch) != -1;
    }

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an UPPERCASE sentence ending with '.', '?' or '!': ");
        sent = sc.nextLine().trim().toUpperCase();
    }

    void placeWord() {
        if (sent.isEmpty() || ".?!".indexOf(sent.charAt(sent.length() - 1)) == -1) {
            System.out.println("INVALID INPUT");
            return;
        }
        char end = sent.charAt(sent.length() - 1);
        String body = sent.substring(0, sent.length() - 1);
        StringTokenizer st = new StringTokenizer(body, " ");

        StringBuilder vowWords = new StringBuilder();
        StringBuilder otherWords = new StringBuilder();
        count = 0;

        while (st.hasMoreTokens()) {
            String w = st.nextToken();
            if (isVowel(w.charAt(0)) && isVowel(w.charAt(w.length() - 1))) {
                count++;
                vowWords.append(w).append(" ");
            } else {
                otherWords.append(w).append(" ");
            }
        }
        result = (vowWords.toString() + otherWords.toString()).trim() + end;
        System.out.println("NUMBER OF WORDS BEGINNING AND ENDING WITH A VOWEL = " + count);
        System.out.println("REARRANGED SENTENCE: " + result);
    }

    public static void main(String[] args) {
        VowelWord obj = new VowelWord();
        obj.accept();
        obj.placeWord();
    }
}`,
            },
          ],
        },

        // ---------------------------------------------------------------------
        // MOCK 2 — SECTION C (10 MARKS: ANSWER ANY 2 OF Q9, Q10, Q11)
        // ---------------------------------------------------------------------
        {
          heading: 'PART II — SECTION C (10 Marks • Answer Any TWO of Q9, Q10, Q11)',
          diagram: {
            id: 'mock2-binary-tree',
            caption: 'Diagram for Mock Paper 2 — Question 11(b)',
          },
          qa: [
            {
              question: 'Question 9 [5 Marks — Inheritance]: Superclass Product stores String name, int code, double amount, constructor Product(String n, int c, double p), and void show(). Define ONLY subclass Sales with int day, double tax, double totamt; constructor Sales(...); void compute() calculating 12.4% service tax on amount, plus a 2.5% fine on amount if day > 30, setting totamt = amount + tax + fine; and overridden void show().',
              answer: 'Note that tax and fine are both computed on the base sale amount (not compounded):',
              code: `class Sales extends Product {
    int day;
    double tax;
    double totamt;

    Sales(String n, int c, double p, int d) {
        super(n, c, p);
        day = d;
        tax = 0.0;
        totamt = 0.0;
    }

    void compute() {
        tax = 0.124 * amount;
        double fine = (day > 30) ? (0.025 * amount) : 0.0;
        totamt = amount + tax + fine;
    }

    @Override
    void show() {
        super.show();
        System.out.println("Days Taken   = " + day);
        System.out.println("Service Tax  = Rs. " + tax);
        System.out.println("Total Amount = Rs. " + totamt);
    }
}`,
            },
            {
              question: 'Question 10 [5 Marks — Circular Queue]: Define class QueueRing (int Q[], int size, int front, int rear) with front = rear = -1 initially. Specify void insert(int v) (printing "OVERFLOW" if full) and int delete() (returning -999 if empty). (b) Why does linear rear = rear + 1 fail in a Circular Queue?',
              answer: '(b) Simple linear increment rear = rear + 1 overflows out of array bounds at index size - 1 instead of wrapping back to index 0, preventing reuse of vacated front slots.',
              code: `class QueueRing {
    int[] Q;
    int size, front, rear;

    QueueRing(int s) {
        size = s;
        Q = new int[size];
        front = -1;
        rear = -1;
    }

    void insert(int v) {
        if ((rear + 1) % size == front) {
            System.out.println("OVERFLOW");
        } else {
            if (front == -1) {
                front = 0;
                rear = 0;
            } else {
                rear = (rear + 1) % size;
            }
            Q[rear] = v;
        }
    }

    int delete() {
        if (front == -1) {
            return -999;
        }
        int val = Q[front];
        if (front == rear) {
            front = rear = -1;
        } else {
            front = (front + 1) % size;
        }
        return val;
    }
}`,
            },
            {
              question: 'Question 11 [2 + 3 = 5 Marks — Linked List & Binary Tree]:\n(a) Given class Node { int val; Node link; }, write a method boolean searchNode(Node start, int key) returning true if key exists in the linked list, otherwise false.\n(b) Refer to the Binary Tree diagram (Root 10) shown above and answer:\n    (i) State the External (Leaf) nodes and Internal nodes.\n    (ii) State the Size of the left subtree of 10 and the Depth of node 70 (Root at Depth 0).\n    (iii) Write the Preorder, Inorder, and Postorder traversals.',
              answer: '(b)(i) External (Leaf) Nodes: 40, 50, 70. Internal Nodes: 10, 20, 30, 60.\n(b)(ii) Left subtree of 10 = {20, 40, 50} → Size = 3. Depth of node 70 = 3 edges (10 → 30 → 60 → 70).\n(b)(iii) Traversals:\n• Preorder (N–L–R): 10, 20, 40, 50, 30, 60, 70\n• Inorder (L–N–R): 40, 20, 50, 10, 30, 70, 60\n• Postorder (L–R–N): 40, 50, 20, 70, 60, 30, 10',
              code: `boolean searchNode(Node start, int key) {
    for (Node ptr = start; ptr != null; ptr = ptr.link) {
        if (ptr.val == key) return true;
    }
    return false;
}`,
            },
          ],
        },
      ],
    },
  ],
};