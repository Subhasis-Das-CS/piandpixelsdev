export const class11MockPapersTopic = {
  id: 'c11-mock-papers',
  title: 'Full Syllabus Mock Papers (ISC 70-Mark Pattern)',
  subtopics: [
    // =========================================================================
    // MOCK PAPER 1 — PART I (COMPULSORY | 20 MARKS)
    // =========================================================================
    {
      id: 'c11-mock-1-part-1',
      title: 'Mock Paper 1 — Part I (Compulsory | 20 Marks)',
      readTime: '40 min exam practice',
      blocks: [
        {
          heading: 'ISC Class 11 Computer Science (868) — Full Syllabus Mock Paper 1',
          callout: {
            type: 'tip',
            title: 'Exam Instructions (Maximum Marks: 70 | Time Allowed: 3 Hours)',
            text: 'Answer ALL questions in Part I (20 Marks). In Part II (50 Marks), answer six questions: TWO from Section A (2 × 10), TWO from Section B (2 × 10), and TWO from Section C (2 × 5). Show all working and rough steps clearly.',
          },
        },
        {
          heading: 'Question 1: Objective & Multiple Choice Questions (10 × 1 = 10 Marks)',
          qa: [
            {
              question: '(i) The binary equivalent of the hexadecimal number (2F.8)₁₆ is:\n(a) (101110.1)₂   (b) (101111.1)₂   (c) (111101.01)₂   (d) (101111.01)₂',
              answer: 'Correct Option: (b) (101111.1)₂. Replace each hex digit with 4 bits: 2 = 0010, F = 1111, .8 = .1000 → (101111.1)₂.',
            },
            {
              question: '(ii) The 2’s complement of the 8-bit binary number (00101100)₂ is:\n(a) 11010011   (b) 11010100   (c) 11010101   (d) 00101101',
              answer: 'Correct Option: (b) 11010100. Keep trailing 100 unchanged, flip left bits 00101 → 11010 → 11010100.',
            },
            {
              question: '(iii) The contrapositive of the implication (p ⇒ ~q) is:\n(a) ~q ⇒ p   (b) ~p ⇒ q   (c) q ⇒ ~p   (d) q ⇒ p',
              answer: 'Correct Option: (c) q ⇒ ~p. Swap and negate both sides: ~(~q) ⇒ ~p ≡ q ⇒ ~p.',
            },
            {
              question: '(iv) Which logic gate produces output 1 ONLY when an odd number of its inputs are 1?\n(a) NAND   (b) NOR   (c) XOR   (d) XNOR',
              answer: 'Correct Option: (c) XOR.',
            },
            {
              question: '(v) Assertion (A): Recursive method calls execute and unwind following the LIFO principle.\nReason (R): The JVM stores each active recursive call’s parameters and local variables in a Stack Frame on the Call Stack.\n(a) Both A and R are true, and R explains A   (b) Both A and R are true, but R does not explain A   (c) A is true, R is false   (d) A is false, R is true',
              answer: 'Correct Option: (a) Both A and R are true, and R is the correct explanation of A.',
            },
            {
              question: '(vi) Which exception is thrown when Java executes: int a = Integer.parseInt("12A");\n(a) ArithmeticException   (b) InputMismatchException   (c) NumberFormatException   (d) IOException',
              answer: 'Correct Option: (c) NumberFormatException.',
            },
            {
              question: '(vii) What is the BEST-CASE time complexity of Insertion Sort (when the array is already sorted)?\n(a) O(1)   (b) O(log N)   (c) O(N)   (d) O(N²)',
              answer: 'Correct Option: (c) O(N).',
            },
            {
              question: '(viii) How does DataInputStream indicate that it has reached the end of a binary file?\n(a) Returns null   (b) Returns -1   (c) Throws EOFException   (d) Returns 0',
              answer: 'Correct Option: (c) Throws EOFException.',
            },
            {
              question: '(ix) Which specialized neural network family uses sliding filters to detect visual features in images and video?\n(a) RNN   (b) CNN   (c) Basic Perceptron   (d) Reinforcement Agent',
              answer: 'Correct Option: (b) CNN (Convolutional Neural Network).',
            },
            {
              question: '(x) Which open-source license is permissive and allows modified derivative software to be distributed under closed-source proprietary terms?\n(a) GNU GPL   (b) BSD License   (c) Copyleft-only License   (d) Proprietary EULA',
              answer: 'Correct Option: (b) BSD License.',
            },
          ],
        },
        {
          heading: 'Question 2: Short Answer & Dry-Run Questions (5 × 2 = 10 Marks)',
          qa: [
            {
              question: '(a) Convert (45.375)₁₀ into its equivalent (i) Binary and (ii) Octal representations. [2]',
              answer: '(i) Integer 45 ÷ 2 remainders bottom-up = 101101. Fraction: 0.375×2 = 0.75 (0), 0.75×2 = 1.5 (1), 0.5×2 = 1.0 (1) → .011.\nBinary = (101101.011)₂.\n(ii) Group binary bits in 3s around the point: (101)(101).(011) = (55.3)₈.',
            },
            {
              question: '(b) Find the (i) Dual and (ii) Complement of the Boolean expression: F(A, B, C) = A + B\' · C [2]',
              answer: '(i) Dual (swap + ↔ ·, keep variables unchanged): A · (B\' + C)\n(ii) Complement (De Morgan’s Law): (A + B\'·C)\' = A\' · (B\'·C)\' = A\' · (B + C\').',
            },
            {
              question: '(c) State any two differences between the "throw" and "throws" keywords in Java exception handling. [2]',
              answer: '1) Purpose & Placement: "throw" is used INSIDE a method body to explicitly throw a single exception object, whereas "throws" is used in the method header/signature to declare exceptions that may propagate to the caller.\n2) Syntax & Multiplicity: "throw" is followed by a single exception instance (e.g., throw new ArithmeticException();), whereas "throws" is followed by one or more comma-separated exception class names (e.g., throws IOException, SQLException).',
            },
            {
              question: '(d) Predict the exact output of the following StringTokenizer snippet: [2]\nStringTokenizer st = new StringTokenizer("ISC-2026:Java,CS", "-:,");\nSystem.out.println("Count = " + st.countTokens());\nwhile (st.hasMoreTokens()) System.out.print(st.nextToken() + " | ");',
              answer: 'Each character in "-:," acts as a separate delimiter, splitting the string into 4 tokens:',
              code: `Count = 4
ISC | 2026 | Java | CS | `,
            },
            {
              question: '(e) Dry-run the following recursive method and state what compute(10) returns: [2]\nint compute(int n) {\n    if (n <= 1) return 1;\n    if (n % 2 == 0) return 1 + compute(n / 2);\n    else return 2 + compute(n - 1);\n}',
              mathLabel: 'Recurrence Relation',
              math: String.raw`f(n) = \begin{cases} 1 & \text{if } n \le 1 \\ 1 + f(n / 2) & \text{if } n > 1 \text{ and } n \text{ is even} \\ 2 + f(n - 1) & \text{if } n > 1 \text{ and } n \text{ is odd} \end{cases}`,
              answer: 'Step-by-step dry run:\n• compute(10) = 1 + compute(5)\n• compute(5) = 2 + compute(4)\n• compute(4) = 1 + compute(2)\n• compute(2) = 1 + compute(1)\n• compute(1) = 1 (Base Case)\nUnwinding: 1 + (2 + (1 + (1 + 1))) = 6.',
              code: `6`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // MOCK PAPER 1 — PART II (SECTIONS A, B & C | 50 MARKS)
    // =========================================================================
    {
      id: 'c11-mock-1-part-2',
      title: 'Mock Paper 1 — Part II (Sections A, B & C | 50 Marks)',
      readTime: '140 min exam practice',
      blocks: [
        {
          heading: 'SECTION A (20 Marks) — Answer ANY TWO Questions (10 Marks Each)',
          qa: [
            {
              question: 'Question 3 [10 Marks]:\n(a) Subtract (10110)₂ − (1101)₂ using the 2’s complement method. [3]\n(b) Perform the following base arithmetic showing carries/borrows: (i) (736)₈ + (254)₈   (ii) (3A4)₁₆ − (1E9)₁₆ [4]\n(c) Represent (−13.625)₁₀ in IEEE 754 Single-Precision (32-bit) floating-point format. [3]',
              answer: '(a) Pad B to 5 bits: A = 10110, B = 01101. 1c(B) = 10010 → 2c(B) = 10011.\nAdd: 10110 + 10011 = [1] 01001. Carry = 1 → discard carry → +(01001)₂ (= 9; check: 22 − 13 = 9).\n\n(b)(i) Octal (736)₈ + (254)₈:\n• Col 0: 6 + 4 = 10 = 8 + 2 → write 2, carry 1\n• Col 1: 3 + 5 + 1 = 9 = 8 + 1 → write 1, carry 1\n• Col 2: 7 + 2 + 1 = 10 = 8 + 2 → write 2, carry 1\nResult = (1212)₈.\n\n(b)(ii) Hex (3A4)₁₆ − (1E9)₁₆:\n• Col 0: 4 < 9 → borrow 16 from A (becomes 9): (4 + 16) − 9 = 11 → B\n• Col 1: 9 < E(14) → borrow 16 from 3 (becomes 2): (9 + 16) − 14 = 11 → B\n• Col 2: 2 − 1 = 1\nResult = (1BB)₁₆.\n\n(c) IEEE 754 Single-Precision of (−13.625)₁₀:\n• Sign: Negative → S = 1\n• Magnitude in Binary: 13 = 1101, 0.625 = .101 → (1101.101)₂\n• Normalize: 1.101101 × 2³ (unbiased exponent e = 3)\n• Biased Exponent (Bias 127): E = 3 + 127 = 130 = (10000010)₂\n• Mantissa (23 bits, drop leading 1): 10110100000000000000000\n32-bit Result: 1  10000010  10110100000000000000000',
            },
            {
              question: 'Question 4 [10 Marks]:\n(a) Construct the truth table for [(p ⇒ q) ∧ ¬q] ⇒ ¬p (Modus Tollens) and state whether it is a tautology, contradiction, or contingency. [4]\n(b) Simplify algebraically citing every Boolean law: F(A, B, C) = A\'B\'C + A\'BC + AB\'C + ABC + AB\'C\' [4]\n(c) Write the Converse, Inverse, and Contrapositive of: p ⇒ (~q ∧ r) [2]',
              answer: '(a) Truth table shows all 1s in the final column → TAUTOLOGY (valid syllogism).\n(b) Algebraic reduction yields F = C + AB\'.\n(c) Converse: (~q ∧ r) ⇒ p  |  Inverse: ~p ⇒ (q ∨ ~r)  |  Contrapositive: (q ∨ ~r) ⇒ ~p.',
              code: `(a) Truth Table — Modus Tollens [(p ⇒ q) ∧ ¬q] ⇒ ¬p:
p  q | ¬p | ¬q | p⇒q | (p⇒q)∧¬q | [(p⇒q)∧¬q] ⇒ ¬p
-----+----+----+-----+----------+-----------------
0  0 |  1 |  1 |  1  |    1     |        1
0  1 |  1 |  0 |  1  |    0     |        1
1  0 |  0 |  1 |  0  |    0     |        1
1  1 |  0 |  0 |  1  |    0     |        1
All 1s -> TAUTOLOGY!

(b) Algebraic Simplification:
F = (A'B'C + A'BC) + (AB'C + ABC) + AB'C'   [Associative Law]
  = A'C(B' + B) + AC(B' + B) + AB'C'        [Distributive Law]
  = A'C(1) + AC(1) + AB'C'                  [Complement Law]
  = C(A' + A) + AB'C'                       [Identity & Distributive Laws]
  = C(1) + C'(AB')                          [Complement & Commutative Laws]
  = C + AB'                                 [Elimination / Redundancy Law]`,
            },
            {
              question: 'Question 5 [10 Marks]:\n(a) Draw the truth table of a Full Adder, derive simplified expressions for Sum (S) and Carry-out (Cout), and show how to build a Full Adder using two Half Adders and one OR gate. [5]\n(b) Reduce Y = AB + A\'C + BC algebraically using the Consensus Theorem, and design a NAND-only circuit for the simplified expression (assume A, A\', B, C are available). [5]',
              answer: '(a) Full Adder: S = A ⊕ B ⊕ Cin; Cout = AB + Cin(A ⊕ B). Built via HA1(A, B) → (S1, C1), HA2(S1, Cin) → (S, C2), and OR(C1, C2) → Cout.\n(b) Consensus Theorem reduces Y = AB + A\'C + BC to Y = AB + A\'C. Double complement gives ((AB)\' · (A\'C)\')\' — implemented with 3 NAND gates.',
              code: `(a) Full Adder Construction (2 Half Adders + 1 OR Gate):
  HA1(A, B)     ->  S1 = A ⊕ B,          C1 = A · B
  HA2(S1, Cin)  ->  S  = A ⊕ B ⊕ Cin,    C2 = (A ⊕ B) · Cin
  OR(C1, C2)    ->  Cout = C1 + C2 = AB + Cin(A ⊕ B)

(b) Consensus Reduction:
  Y = AB + A'C + BC(A + A')        [Identity & Complement Laws]
    = AB + A'C + ABC + A'BC        [Distributive Law]
    = AB(1 + C) + A'C(1 + B)       [Associative & Distributive]
    = AB + A'C                     [Domination & Identity]

  NAND-Only Circuit for Y = AB + A'C = ((AB)' · (A'C)')':
    G1 = NAND(A, B)   -> (AB)'
    G2 = NAND(A', C)  -> (A'C)'
    G3 = NAND(G1, G2) -> ((AB)' · (A'C)')' = AB + A'C`,
            },
          ],
        },
        {
          heading: 'SECTION B (20 Marks) — Answer ANY TWO Programs (10 Marks Each)',
          qa: [
            {
              question: 'Question 6 [10 Marks — Class Design & Recursion]:\nA Disarium Number is a positive integer where the sum of its digits raised to the power of their respective 1-based positions equals the number itself (Example: 135 = 1¹ + 3² + 5³ = 1 + 9 + 125 = 135).\nDesign class Disarium with: int num, int size; Disarium(int nn); void countDigit(); recursive int sumofDigits(int n, int p); void check(); and main().',
              mathLabel: 'Recurrence Relation — sumofDigits(n, p)',
              math: String.raw`D(n, p) = \begin{cases} 0 & \text{if } n = 0 \\[6pt] (n \bmod 10)^p + D\!\left(\left\lfloor \dfrac{n}{10} \right\rfloor,\; p - 1\right) & \text{if } n > 0 \end{cases}`,
              answer: 'Counts total digits first into size, then passes (num, size) into sumofDigits(n, p) so the rightmost digit gets exponent size and decrements leftward to 1.',
              code: `import java.util.Scanner;

class Disarium {
    int num, size;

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

    int sumofDigits(int n, int p) {
        if (n == 0) return 0;
        return (int) Math.pow(n % 10, p) + sumofDigits(n / 10, p - 1);
    }

    void check() {
        countDigit();
        if (num > 0 && sumofDigits(num, size) == num) {
            System.out.println(num + " is a Disarium Number.");
        } else {
            System.out.println(num + " is NOT a Disarium Number.");
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        Disarium ob = new Disarium(sc.nextInt());
        ob.check();
    }
}`,
            },
            {
              question: 'Question 7 [10 Marks — 2D Matrix & Insertion Sort]:\nDesign a class SortColMat to accept an M × N integer matrix (2 < M, N < 10), sort EACH COLUMN independently in ascending order using Insertion Sort, and display both the original and column-sorted matrices.\nData members: int mat[][], int m, int n. Methods: SortColMat(int r, int c), void input(), void sortColumns(), void display(), and main().',
              answer: 'Fixes column j in the outer loop and runs Insertion Sort vertically down rows i = 1..m−1.',
              code: `import java.util.Scanner;

class SortColMat {
    int mat[][];
    int m, n;

    SortColMat(int r, int c) {
        m = r;
        n = c;
        mat = new int[m][n];
    }

    void input() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + (m * n) + " matrix elements:");
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++) mat[i][j] = sc.nextInt();
    }

    void sortColumns() {
        for (int col = 0; col < n; col++) {
            for (int i = 1; i < m; i++) {
                int key = mat[i][col];
                int k = i - 1;
                while (k >= 0 && mat[k][col] > key) {
                    mat[k + 1][col] = mat[k][col];
                    k--;
                }
                mat[k + 1][col] = key;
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
        System.out.print("Enter rows M and cols N (2 < M, N < 10): ");
        int r = sc.nextInt(), c = sc.nextInt();
        if (r <= 2 || r >= 10 || c <= 2 || c >= 10) {
            System.out.println("INVALID MATRIX SIZE");
            return;
        }
        SortColMat ob = new SortColMat(r, c);
        ob.input();
        System.out.println("Original Matrix:");
        ob.display();
        ob.sortColumns();
        System.out.println("Column-Sorted Matrix:");
        ob.display();
    }
}`,
            },
            {
              question: 'Question 8 [10 Marks — StringTokenizer & Sentence Validation]:\nDesign a class WordSwap to accept an UPPERCASE sentence terminated strictly by \'.\', \'?\', or \'!\' (otherwise display "INVALID INPUT"). Using StringTokenizer, swap the first and last characters of every word having length >= 2, count how many words start and end with the SAME letter, and display the modified sentence (with its original terminator) and count.',
              answer: 'Validates the terminating mark, extracts words cleanly via StringTokenizer, swaps ends using substring(), and preserves single-letter words unchanged.',
              code: `import java.util.*;

class WordSwap {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an UPPERCASE sentence ending with '.', '?' or '!': ");
        String s = sc.nextLine().trim();

        if (s.isEmpty()) {
            System.out.println("INVALID INPUT");
            return;
        }

        char end = s.charAt(s.length() - 1);
        if (end != '.' && end != '?' && end != '!') {
            System.out.println("INVALID INPUT");
            return;
        }

        StringTokenizer st = new StringTokenizer(s.substring(0, s.length() - 1), " ");
        StringBuffer out = new StringBuffer();
        int sameEndCount = 0;

        while (st.hasMoreTokens()) {
            String w = st.nextToken().toUpperCase();
            int len = w.length();
            if (w.charAt(0) == w.charAt(len - 1)) sameEndCount++;

            if (len >= 2) {
                String swapped = w.charAt(len - 1) + w.substring(1, len - 1) + w.charAt(0);
                out.append(swapped).append(" ");
            } else {
                out.append(w).append(" ");
            }
        }

        System.out.println("Modified Sentence: " + out.toString().trim() + end);
        System.out.println("Words starting & ending with same letter = " + sameEndCount);
    }
}`,
            },
          ],
        },
        {
          heading: 'SECTION C (10 Marks) — Answer ANY TWO Questions (5 Marks Each)',
          qa: [
            {
              question: 'Question 9 [5 Marks — Text File Handling]:\nWrite a Java method void filterLines() throws IOException that reads an existing text file "notes.txt" using BufferedReader, counts the total number of lines, and writes ONLY lines containing strictly more than 5 words (using StringTokenizer) into a new file "longlines.txt" using PrintWriter. Display total lines read and total lines copied.',
              answer: 'Opens both character streams, checks st.countTokens() > 5 on each line, and closes both streams before returning.',
              code: `import java.io.*;
import java.util.StringTokenizer;

class LineFilter {
    void filterLines() throws IOException {
        BufferedReader br = new BufferedReader(new FileReader("notes.txt"));
        PrintWriter pw = new PrintWriter(new BufferedWriter(new FileWriter("longlines.txt")));

        String line;
        int total = 0, copied = 0;
        while ((line = br.readLine()) != null) {
            total++;
            StringTokenizer st = new StringTokenizer(line);
            if (st.countTokens() > 5) {
                pw.println(line);
                copied++;
            }
        }

        br.close();
        pw.close();
        System.out.println("Total lines read = " + total + ", Lines copied = " + copied);
    }
}`,
            },
            {
              question: 'Question 10 [5 Marks — Object Passing & Recursive GCD]:\nDefine a class Fraction with data members int num, int den; constructor Fraction(int n, int d); recursive method int gcd(int a, int b); and void addFraction(Fraction f1, Fraction f2) that computes f1 + f2, reduces the resulting fraction to lowest terms using gcd(), and stores it in the current object. (main() need not be written.)',
              answer: 'Computes cross-multiplied numerator & denominator, divides both by gcd(|num|, den), and keeps the denominator positive.',
              code: `class Fraction {
    int num, den;

    Fraction(int n, int d) {
        num = n;
        den = (d == 0) ? 1 : d;
    }

    int gcd(int a, int b) {
        if (b == 0) return a;
        return gcd(b, a % b);
    }

    void addFraction(Fraction f1, Fraction f2) {
        int n = (f1.num * f2.den) + (f2.num * f1.den);
        int d = f1.den * f2.den;
        int g = gcd(Math.abs(n), Math.abs(d));
        this.num = n / g;
        this.den = d / g;
    }
}`,
            },
            {
              question: 'Question 11 [5 Marks — Trends in Computing & Ethics]:\n(a) Differentiate between Supervised Learning and Reinforcement Learning with one real-world example of each. [2]\n(b) List the four essential freedoms defined by the Free Software Foundation (FSF) and state how GNU GPL differs from the BSD License regarding derivative works. [3]',
              answer: '(a) Supervised Learning trains on labeled input–output pairs with direct answer feedback to predict outcomes (e.g., spam filtering or house price prediction). Reinforcement Learning trains an agent through trial-and-error interaction with an environment using rewards and penalties to maximize cumulative reward (e.g., Chess/Go AI or robotics).\n\n(b) FSF Four Freedoms: Freedom 0 — run for any purpose; Freedom 1 — study & modify (requires source code); Freedom 2 — redistribute copies; Freedom 3 — distribute modified versions.\nGPL vs BSD: GNU GPL is a copyleft license requiring any distributed modified version to also stay open under the GPL, whereas BSD is a permissive license allowing modified derivative works to be released as closed-source proprietary software (provided the copyright notice & disclaimer are kept).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // MOCK PAPER 2 — PART I (COMPULSORY | 20 MARKS)
    // =========================================================================
    {
      id: 'c11-mock-2-part-1',
      title: 'Mock Paper 2 — Part I (Compulsory | 20 Marks)',
      readTime: '40 min exam practice',
      blocks: [
        {
          heading: 'ISC Class 11 Computer Science (868) — Full Syllabus Mock Paper 2',
          callout: {
            type: 'tip',
            title: 'Exam Instructions (Maximum Marks: 70 | Time Allowed: 3 Hours)',
            text: 'Fresh complementary paper with zero overlap from Mock Paper 1. Answer ALL questions in Part I (20 Marks), and SIX questions in Part II (TWO from Section A, TWO from Section B, TWO from Section C).',
          },
        },
        {
          heading: 'Question 1: Objective & Multiple Choice Questions (10 × 1 = 10 Marks)',
          qa: [
            {
              question: '(i) The hexadecimal equivalent of the octal number (75)₈ is:\n(a) (3C)₁₆   (b) (3D)₁₆   (c) (4D)₁₆   (d) (75)₁₆',
              answer: 'Correct Option: (b) (3D)₁₆. 75₈ = 111 101₂ → regroup in 4s: (0011)(1101)₂ = (3D)₁₆.',
            },
            {
              question: '(ii) The total number of character codes in Standard 7-bit ASCII and 8-bit ISCII are respectively:\n(a) 64 and 128   (b) 128 and 256   (c) 256 and 512   (d) 128 and 65536',
              answer: 'Correct Option: (b) 128 and 256.',
            },
            {
              question: '(iii) The Boolean identity A · (A + B) = A represents which law?\n(a) Distributive Law   (b) Absorption Law   (c) Idempotent Law   (d) Involution Law',
              answer: 'Correct Option: (b) Absorption Law.',
            },
            {
              question: '(iv) What is the minimum number of 2-input NAND gates needed to construct an OR gate (A + B)?\n(a) 1   (b) 2   (c) 3   (d) 4',
              answer: 'Correct Option: (c) 3 (invert A with 1 NAND, invert B with 1 NAND, feed both into a 3rd NAND).',
            },
            {
              question: '(v) The biconditional proposition (p ⇔ q) evaluates to TRUE when:\n(a) Only p is true   (b) Only q is true   (c) p and q have the same truth value   (d) p and q have opposite truth values',
              answer: 'Correct Option: (c) p and q have the same truth value (both true or both false).',
            },
            {
              question: '(vi) Which exception-handling block ALWAYS executes (whether an exception occurs or not) for cleanup tasks like closing streams?\n(a) try   (b) catch   (c) finally   (d) throws',
              answer: 'Correct Option: (c) finally.',
            },
            {
              question: '(vii) What does the following code print?\nStringBuffer sb = new StringBuffer("ISC");\nsb.append("11").reverse();\nSystem.out.println(sb);\n(a) ISC11   (b) 11ISC   (c) 11CSI   (d) CSI11',
              answer: 'Correct Option: (c) 11CSI. append("11") gives "ISC11"; reverse() reverses all characters in-place to "11CSI".',
            },
            {
              question: '(viii) What is the minimum number of moves required to solve the Tower of Hanoi puzzle for n = 5 disks?\n(a) 15   (b) 25   (c) 31   (d) 32',
              answer: 'Correct Option: (c) 31 (formula: 2⁵ − 1 = 31).',
            },
            {
              question: '(ix) Which statement opens "log.txt" in APPEND mode so existing contents are NOT erased?\n(a) new FileWriter("log.txt")   (b) new FileWriter("log.txt", true)   (c) new FileWriter("log.txt", false)   (d) new FileReader("log.txt", true)',
              answer: 'Correct Option: (b) new FileWriter("log.txt", true).',
            },
            {
              question: '(x) In the CIA Triad of Cyber Security, ensuring that stored data has NOT been altered or tampered with by unauthorized users is:\n(a) Confidentiality   (b) Integrity   (c) Availability   (d) Encryption',
              answer: 'Correct Option: (b) Integrity.',
            },
          ],
        },
        {
          heading: 'Question 2: Short Answer & Dry-Run Questions (5 × 2 = 10 Marks)',
          qa: [
            {
              question: '(a) Find: (i) the 8’s complement of (635)₈, and (ii) the 16’s complement of (4A9)₁₆. [2]',
              answer: '(i) 7’s comp of 635₈ = 777 − 635 = 142₈ → 8’s comp = 142₈ + 1 = (143)₈.\n(ii) 15’s comp of 4A9₁₆ = FFF − 4A9 = B56₁₆ → 16’s comp = B56₁₆ + 1 = (B57)₁₆.',
            },
            {
              question: '(b) Prove algebraically: (X + Y)(X + Y\') = X. State the Boolean law used at every step. [2]',
              answer: 'LHS = (X + Y)(X + Y\')\n    = X + (Y · Y\')    [2nd Distributive Law]\n    = X + 0           [Complement Law]\n    = X = RHS         [Identity Law]',
            },
            {
              question: '(c) Why does FileReader.read() return an int instead of a char? What value does it return at End-of-File (EOF)? [2]',
              answer: 'Java’s char is an unsigned 16-bit type (range 0 to 65,535) and cannot store negative numbers. FileReader.read() therefore returns int so it can return -1 to indicate End-of-File (EOF) distinctly from every valid Unicode character.',
            },
            {
              question: '(d) Trace Insertion Sort in ascending order on the array {18, 7, 25, 11}, showing the array state after EACH pass. [2]',
              answer: 'Initial: {18, 7, 25, 11}\n• Pass 1 (i = 1, key = 7):  {7, 18, 25, 11}\n• Pass 2 (i = 2, key = 25): {7, 18, 25, 11}\n• Pass 3 (i = 3, key = 11): {7, 11, 18, 25}',
            },
            {
              question: '(e) Dry-run the recursive function transform("JAVA") and state what the method does in one sentence: [2]\nString transform(String s) {\n    if (s.length() <= 1) return s;\n    return s.charAt(s.length() - 1) + transform(s.substring(0, s.length() - 1));\n}',
              answer: 'Dry Run:\n• transform("JAVA") = \'A\' + transform("JAV")\n• transform("JAV")  = \'V\' + transform("JA")\n• transform("JA")   = \'A\' + transform("J")\n• transform("J")    = "J" (Base Case)\nResult: "AVAJ". Purpose: Reverses and returns the input String recursively.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // MOCK PAPER 2 — PART II (SECTIONS A, B & C | 50 MARKS)
    // =========================================================================
    {
      id: 'c11-mock-2-part-2',
      title: 'Mock Paper 2 — Part II (Sections A, B & C | 50 Marks)',
      readTime: '140 min exam practice',
      blocks: [
        {
          heading: 'SECTION A (20 Marks) — Answer ANY TWO Questions (10 Marks Each)',
          qa: [
            {
              question: 'Question 3 [10 Marks]:\n(a) Subtract (1010)₂ − (1110)₂ using the 1’s complement method. [3]\n(b) Convert (356.24)₈ directly to Hexadecimal using Binary bit-grouping (do NOT convert through Decimal). [3]\n(c) Differentiate between ASCII, ISCII, and Unicode [2], AND state the Exponent and Mantissa bit patterns for +Infinity and NaN in IEEE 754 Single-Precision [2].',
              answer: '(a) 1’s complement of 1110 = 0001.\nAdd: 1010 + 0001 = [0] 1011. End carry = 0 → result is NEGATIVE.\nTake 1’s complement of 1011 and attach minus sign → −(0100)₂ (= −4; check: 10 − 14 = −4).\n\n(b) (356.24)₈ → Hexadecimal via Binary:\n• 3-bit Binary: 3=011, 5=101, 6=110 . 2=010, 4=100 → (011101110.010100)₂\n• Regroup in 4s from radix point (pad fraction on the RIGHT): (0)(1110)(1110).(0101)(0000)₂ = (EE.5)₁₆.\n\n(c) Encodings: ASCII is 7-bit (128 English chars); ISCII is 8-bit (256 codes covering ASCII + 10 Indian Brahmi-derived scripts); Unicode is a universal multi-byte standard (16-bit UTF-16 in Java) supporting global scripts.\nIEEE 754 Single-Precision Special Cases (8-bit E, 23-bit M):\n• +Infinity: S = 0, E = 11111111 (all 1s), M = all 0s.\n• NaN: S = 0 or 1, E = 11111111 (all 1s), M = non-zero (at least one 1).',
            },
            {
              question: 'Question 4 [10 Marks]:\n(a) Construct the truth table for (p ∨ q) ∧ (¬p ∧ ¬q) and classify it as a tautology, contradiction, or contingency. [4]\n(b) Prove algebraically: A(A\' + B) + B(B\' + C) + C(C\' + A) = AB + BC + CA (cite every law). [3]\n(c) Prove using a truth table that an implication (p ⇒ q) is logically equivalent to its contrapositive (¬q ⇒ ¬p). [3]',
              answer: '(a) All 0s → CONTRADICTION.\n(b) Distributive + Complement + Identity Laws simplify LHS straight to AB + BC + CA.\n(c) Columns (p ⇒ q) and (¬q ⇒ ¬p) match identically across all 4 rows.',
              code: `(a) Truth Table — (p ∨ q) ∧ (¬p ∧ ¬q):
p  q | p∨q | ¬p | ¬q | ¬p∧¬q | (p∨q) ∧ (¬p∧¬q)
-----+-----+----+----+-------+----------------
0  0 |  0  |  1 |  1 |   1   |        0
0  1 |  1  |  1 |  0 |   0   |        0
1  0 |  1  |  0 |  1 |   0   |        0
1  1 |  1  |  0 |  0 |   0   |        0
All 0s -> CONTRADICTION!

(b) Algebraic Proof:
LHS = AA' + AB + BB' + BC + CC' + CA    [Distributive Law]
    = 0 + AB + 0 + BC + 0 + CA          [Complement Law: X·X' = 0]
    = AB + BC + CA = RHS                [Identity Law: X + 0 = X]

(c) Truth Table — p ⇒ q  ≡  ¬q ⇒ ¬p:
p  q | p⇒q | ¬q | ¬p | ¬q⇒¬p
-----+-----+----+----+------
0  0 |  1  |  1 |  1 |   1
0  1 |  1  |  0 |  1 |   1
1  0 |  0  |  1 |  0 |   0
1  1 |  1  |  0 |  0 |   1
Identical columns -> Logically Equivalent!`,
            },
            {
              question: 'Question 5 [10 Marks]:\n(a) A smart building safety alert X activates (output 1) whenever AT LEAST TWO of three sensors — Smoke (A), Heat (D), and Gas (W) — trigger (1). Draw the 3-variable truth table, write the unsimplified SOP expression, minimize it algebraically, and describe its basic-gate circuit. [5]\n(b) Write the truth table and minimal Boolean equations for a Half Subtractor [2], AND design a NOR-only circuit for Z = (A + B)(C + D) using only 3 NOR gates [3].',
              answer: '(a) Majority circuit: X = A\'DW + AD\'W + ADW\' + ADW reduces via Idempotent duplication of ADW to X = AD + AW + DW (3 two-input AND gates feeding 1 three-input OR gate).\n(b) Half Subtractor: D = A ⊕ B, Borrow = A\' · B. NOR-only for (A+B)(C+D): G1 = NOR(A, B), G2 = NOR(C, D), G3 = NOR(G1, G2).',
              code: `(a) Majority Reduction:
  X = A'DW + AD'W + ADW' + ADW
    = (ADW + A'DW) + (ADW + AD'W) + (ADW + ADW')   [Idempotent Law]
    = DW(A + A') + AW(D + D') + AD(W + W')         [Distributive Law]
    = DW + AW + AD                                 [Complement & Identity]

(b) NOR-Only Circuit for Z = (A + B)(C + D) = (((A+B)(C+D))')' = ((A+B)' + (C+D)')':
  G1 = NOR(A, B)   -> (A + B)'
  G2 = NOR(C, D)   -> (C + D)'
  G3 = NOR(G1, G2) -> ((A + B)' + (C + D)')' = (A + B)(C + D)`,
            },
          ],
        },
        {
          heading: 'SECTION B (20 Marks) — Answer ANY TWO Programs (10 Marks Each)',
          qa: [
            {
              question: 'Question 6 [10 Marks — ISC Board Classic Number Program]:\nA Circular Prime is a prime number that remains prime under every cyclic rotation of its digits (Example: 197 → 971 → 719 — all three are prime!).\nDesign class CircularPrime with: int num; CircularPrime(int n); boolean isPrime(int x); int rotate(int x, int digits); void check() (printing every rotation and final verdict); and main().',
              answer: 'Cyclic left rotation of a d-digit number x moves its leading digit to the ones place: (x % pow10) * 10 + (x / pow10), where pow10 = 10^(d − 1).',
              code: `import java.util.Scanner;

class CircularPrime {
    int num;

    CircularPrime(int n) {
        num = n;
    }

    boolean isPrime(int x) {
        if (x < 2) return false;
        for (int i = 2; i * i <= x; i++) {
            if (x % i == 0) return false;
        }
        return true;
    }

    int rotate(int x, int digits) {
        int pow10 = (int) Math.pow(10, digits - 1);
        int firstDigit = x / pow10;
        int remaining = x % pow10;
        return remaining * 10 + firstDigit;
    }

    void check() {
        int digits = String.valueOf(num).length();
        int curr = num;
        boolean allPrime = true;

        System.out.println("Cyclic rotations:");
        for (int i = 0; i < digits; i++) {
            System.out.println(curr);
            if (!isPrime(curr)) allPrime = false;
            curr = rotate(curr, digits);
        }

        if (allPrime) System.out.println(num + " IS A CIRCULAR PRIME.");
        else System.out.println(num + " IS NOT A CIRCULAR PRIME.");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        CircularPrime ob = new CircularPrime(sc.nextInt());
        ob.check();
    }
}`,
            },
            {
              question: 'Question 7 [10 Marks — Object Passing with 2D Matrices]:\nDesign a class MatDiff to subtract two matrices of order M × N using object passing.\nData members: int arr[][], int m, int n. Methods: MatDiff(int mm, int nn), void fill(), void subMat(MatDiff A, MatDiff B) storing A.arr[i][j] − B.arr[i][j] in the current object’s arr, void display(), and main().',
              answer: 'Instantiates m1, m2, and result object m3 with identical order (r, c), invokes m3.subMat(m1, m2), and displays the difference matrix.',
              code: `import java.util.Scanner;

class MatDiff {
    int arr[][];
    int m, n;

    MatDiff(int mm, int nn) {
        m = mm;
        n = nn;
        arr = new int[m][n];
    }

    void fill() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + (m * n) + " elements:");
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++) arr[i][j] = sc.nextInt();
    }

    void subMat(MatDiff A, MatDiff B) {
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                this.arr[i][j] = A.arr[i][j] - B.arr[i][j];
            }
        }
    }

    void display() {
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) System.out.print(arr[i][j] + "\\t");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter rows and columns: ");
        int r = sc.nextInt(), c = sc.nextInt();

        MatDiff m1 = new MatDiff(r, c);
        MatDiff m2 = new MatDiff(r, c);
        MatDiff m3 = new MatDiff(r, c);

        System.out.println("Matrix A:"); m1.fill();
        System.out.println("Matrix B:"); m2.fill();
        m3.subMat(m1, m2);
        System.out.println("Difference Matrix (A - B):");
        m3.display();
    }
}`,
            },
            {
              question: 'Question 8 [10 Marks — StringTokenizer & Multi-Key Insertion Sort]:\nDesign a class VowelSort that accepts a sentence terminated by \'.\', \'?\', or \'!\', extracts all words using StringTokenizer, counts vowels in each word, sorts the words in DESCENDING order of vowel count (and alphabetically on ties) using Insertion Sort, and displays each word alongside its vowel count.',
              answer: 'Stores extracted words and parallel vowel counts, then runs Insertion Sort with a combined descending-vowel / ascending-alphabetical comparison.',
              code: `import java.util.*;

class VowelSort {
    static int countVowels(String w) {
        int c = 0;
        for (int i = 0; i < w.length(); i++) {
            if ("AEIOUaeiou".indexOf(w.charAt(i)) != -1) c++;
        }
        return c;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence ending with '.', '?' or '!': ");
        String s = sc.nextLine().trim();

        if (s.isEmpty() || ".?!".indexOf(s.charAt(s.length() - 1)) == -1) {
            System.out.println("INVALID INPUT");
            return;
        }

        StringTokenizer st = new StringTokenizer(s.substring(0, s.length() - 1), " ,;");
        int n = st.countTokens();
        String words[] = new String[n];
        int vCount[] = new int[n];

        for (int i = 0; i < n; i++) {
            words[i] = st.nextToken();
            vCount[i] = countVowels(words[i]);
        }

        // Insertion Sort: descending vowel count, tie-break alphabetically ascending
        for (int i = 1; i < n; i++) {
            String keyW = words[i];
            int keyV = vCount[i];
            int j = i - 1;
            while (j >= 0 && (vCount[j] < keyV
                    || (vCount[j] == keyV && words[j].compareToIgnoreCase(keyW) > 0))) {
                words[j + 1] = words[j];
                vCount[j + 1] = vCount[j];
                j--;
            }
            words[j + 1] = keyW;
            vCount[j + 1] = keyV;
        }

        System.out.println("Word\\t\\tVowels");
        for (int i = 0; i < n; i++) {
            System.out.println(words[i] + "\\t\\t" + vCount[i]);
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'SECTION C (10 Marks) — Answer ANY TWO Questions (5 Marks Each)',
          qa: [
            {
              question: 'Question 9 [5 Marks — Binary File Handling]:\nA binary file "books.dat" stores records containing Book ID (int), Book Title (String via UTF), and Price (double). Write a Java program using DataInputStream to read all records cleanly until EOFException, displaying details of all books priced strictly below Rs. 500 along with their total count.',
              answer: 'Reads (readInt, readUTF, readDouble) in exact written sequence inside a try-catch(EOFException) loop.',
              code: `import java.io.*;

class AffordableBooks {
    public static void main(String[] args) throws IOException {
        DataInputStream dis = new DataInputStream(new FileInputStream("books.dat"));
        int count = 0;

        System.out.println("ID\\tTitle\\t\\tPrice");
        while (true) {
            try {
                int id = dis.readInt();
                String title = dis.readUTF();
                double price = dis.readDouble();
                if (price < 500.0) {
                    System.out.println(id + "\\t" + title + "\\t\\tRs. " + price);
                    count++;
                }
            } catch (EOFException e) {
                break;
            }
        }
        dis.close();
        System.out.println("Total books under Rs. 500 = " + count);
    }
}`,
            },
            {
              question: 'Question 10 [5 Marks — Recursion Recurrence & Dry Run]:\nWrite the piecewise mathematical recurrence relation and Java recursive method int decToOct(int n) to convert a positive decimal integer into its octal equivalent. Show the complete step-by-step dry run for decToOct(83).',
              mathLabel: 'Recurrence Relation — Decimal to Octal',
              math: String.raw`O(n) = \begin{cases} 0 & \text{if } n = 0 \\[6pt] 10 \cdot O\!\left(\left\lfloor \dfrac{n}{8} \right\rfloor\right) + (n \bmod 8) & \text{if } n > 0 \end{cases}`,
              answer: 'Dry Run for decToOct(83):\n• decToOct(83) = 10 × decToOct(10) + (83 % 8 = 3)\n• decToOct(10) = 10 × decToOct(1)  + (10 % 8 = 2)\n• decToOct(1)  = 10 × decToOct(0)  + (1 % 8 = 1)\n• decToOct(0)  = 0 (Base Case)\nUnwinding: 10×0 + 1 = 1 → 10×1 + 2 = 12 → 10×12 + 3 = 123 → (123)₈.',
              code: `static int decToOct(int n) {
    if (n == 0) return 0;
    return 10 * decToOct(n / 8) + (n % 8);
}`,
            },
            {
              question: 'Question 11 [5 Marks — Emerging Trends & Cyber Security]:\n(a) Distinguish between Virtual Reality (VR) and Augmented Reality (AR) on any two points. [2]\n(b) Explain the three pillars of the CIA Triad of Cyber Security and state any two red flags of a Phishing attack. [3]',
              answer: '(a) VR vs AR:\n1) Environment: VR completely replaces the physical world with a simulated 3D digital environment, whereas AR keeps the real physical world visible and overlays digital content on top.\n2) Hardware: VR requires a dedicated VR headset and motion controllers, whereas AR works on standard smartphones, tablets, or transparent smart glasses.\n\n(b) CIA Triad:\n• Confidentiality: Sensitive data is accessible only to authorized individuals (passwords, encryption, 2FA).\n• Integrity: Data remains accurate, complete, and unaltered by unauthorized parties.\n• Availability: Systems and data stay reliable and accessible whenever authorized users need them.\nTwo Phishing Red Flags: (1) Artificial urgency or threats ("Account locked in 1 hour"), (2) Mismatched/misspelled sender addresses or URLs (or requests asking directly for passwords/OTPs).',
            },
          ],
        },
      ],
    },
  ],
};