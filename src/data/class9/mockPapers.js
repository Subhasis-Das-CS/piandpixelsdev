export const class9MockPapersTopic = {
  id: 'c9-mock-papers',
  title: 'Full Syllabus Mock Papers (100 Marks)',
  subtopics: [
    // =========================================================================
    // MOCK PAPER 1 — SECTION A (20 MCQS + 10 SAQS = 40 MARKS)
    // =========================================================================
    {
      id: 'c9-mock-1-sec-a',
      title: 'Mock Paper 1 — Section A (20 MCQs + 10 SAQs | 40 Marks)',
      readTime: '45 min exam practice',
      blocks: [
        {
          heading: 'ICSE Class 9 Computer Applications — Full Syllabus Mock Paper 1',
          callout: {
            type: 'tip',
            title: 'Exam Instructions (Full Marks: 100 | Time: 2 Hours)',
            text: '"Exams are not just a test of knowledge, but a tool for learning. Challenge yourself, identify where you struggle, and focus on those areas—learn and grow from your mistakes." Attempt ALL questions from Section A (40 Marks) and ANY FOUR programs from Section B (60 Marks).',
          },
        },
        {
          heading: 'Question 1: Multiple Choice Questions (20 × 1 = 20 Marks)',
          qa: [
            {
              question: '(i) The return type of Math.round(float) is:\n(a) float   (b) double   (c) int   (d) char',
              answer: 'Correct Option: (c) int. (Note: Math.round(double) returns long, while Math.round(float) returns int.)',
            },
            {
              question: '(ii) System.out.println(Math.pow(2, Math.pow(49, 1/2))); prints:\n(a) 128   (b) 128.0   (c) 1.0   (d) 2.0',
              answer: 'Correct Option: (d) 2.0. Integer division 1/2 = 0 → Math.pow(49, 0) = 1.0 → Math.pow(2, 1.0) = 2.0.',
            },
            {
              question: '(iii) String s = "Hello"; int a = 10; double b = 20.0; System.out.println(s + a + b);\n(a) Hello1020.0   (b) Hello1020   (c) Hello30.0   (d) Hello10.020.0',
              answer: 'Correct Option: (a) Hello1020.0. Evaluates left-to-right: "Hello" + 10 = "Hello10", then + 20.0 = "Hello1020.0".',
            },
            {
              question: '(iv) State the type of loop: for (int i = 1; i != 6; i += 2) System.out.println(i);\n(a) Finite   (b) Infinite   (c) Fixed   (d) Null',
              answer: 'Correct Option: (b) Infinite. i takes only odd values (1, 3, 5, 7, 9...), skipping 6 completely so i != 6 stays true.',
            },
            {
              question: '(v) Absence of break causes fall-through in:\n(a) if-else construct   (b) for loop   (c) switch-case   (d) do-while',
              answer: 'Correct Option: (c) switch-case.',
            },
            {
              question: '(vi) Which of the following is in the correct order of operator precedence (highest to lowest)?\n(a) ++  !  /  -  >   (b) !  /  ++  -  >   (c) /  -  ++  !  >   (d) /  +  !  ++  -',
              answer: 'Correct Option: (a) ++  !  /  -  >  (Unary → Multiplicative → Additive → Relational).',
            },
            {
              question: '(vii) Which loop executes its body at least once even if the condition is initially false?\n(a) for   (b) do-while   (c) while   (d) for-each',
              answer: 'Correct Option: (b) do-while (exit-controlled loop).',
            },
            {
              question: '(viii) The syntax for the type cast operator in Java is:\n(a) ?:   (b) ()   (c) {}   (d) []',
              answer: 'Correct Option: (b) () — e.g., (int) 24.5.',
            },
            {
              question: '(ix) The escape sequences for newline and carriage return are respectively:\n(a) \\n and \\b   (b) \\n and \\c   (c) \\n and \\t   (d) \\n and \\r',
              answer: 'Correct Option: (d) \\n and \\r.',
            },
            {
              question: '(x) What is the possible range of values for the expression Math.random() * 10?\n(a) 0.0 to <= 10.0   (b) 0.0 to < 10.0   (c) 1.0 to <= 10.0   (d) 1.0 to < 10.0',
              answer: 'Correct Option: (b) 0.0 to < 10.0 (since 0.0 <= Math.random() < 1.0).',
            },
            {
              question: '(xi) Arrange these data types in ascending order of memory size: int, char, double, short.\n(a) char, short, int, double   (b) double, int, short, char   (c) int, char, short, double   (d) char, int, short, double',
              answer: 'Correct Option: (a) char (2B), short (2B), int (4B), double (8B).',
            },
            {
              question: '(xii) int k = (int) 24.5; is an example of:\n(a) Implicit Typecasting / Coercion   (b) Explicit Typecasting   (c) Automatic Conversion   (d) Error',
              answer: 'Correct Option: (b) Explicit Typecasting (narrowing from double to int).',
            },
            {
              question: '(xiii) A program compiles and runs without crashing, but produces the wrong output. This is a:\n(a) Syntax Error   (b) Logical Error   (c) Runtime Error / Exception   (d) Compilation Error',
              answer: 'Correct Option: (b) Logical Error.',
            },
            {
              question: '(xiv) The number of bits occupied by the character literal \'A\' in Java is:\n(a) 8   (b) 32   (c) 64   (d) 16',
              answer: 'Correct Option: (d) 16 bits (char occupies 2 bytes = 2 × 8 = 16 bits in UTF-16).',
            },
            {
              question: '(xv) The file extensions of Java source code and compiled bytecode are respectively:\n(a) .class and .java   (b) .java and .class   (c) .source and .java   (d) .java and .byte',
              answer: 'Correct Option: (b) .java and .class.',
            },
            {
              question: '(xvi) Give the output of:\nint k;\nfor (k = 5; k <= 20; k += 7)\n    if (k % 6 == 0) continue;\nSystem.out.println(k);\n(a) Error   (b) 5   (c) 26   (d) 19',
              answer: 'Correct Option: (c) 26. Notice System.out.println(k) is OUTSIDE the brace-less for loop! k takes values 5 → 12 → 19 → 26 (fails k <= 20 and exits), then prints 26.',
            },
            {
              question: '(xvii) Find the output if n = 10:\nswitch (n) {\n    case 10: System.out.print(n * 2);\n    case 4:  System.out.print(n * 4); break;\n    default: System.out.print(n);\n}\n(a) 2040   (b) 20   (c) 10   (d) Nothing',
              answer: 'Correct Option: (a) 2040. Missing break after case 10 causes fall-through into case 4.',
            },
            {
              question: '(xviii) Ternary (? :) is a __________ operator.\n(a) Relational   (b) Conditional   (c) Arithmetic   (d) Logical',
              answer: 'Correct Option: (b) Conditional.',
            },
            {
              question: '(xix) Unauthorized copying, downloading, sharing, or installation of copyrighted software without a valid license is called:\n(a) Phishing   (b) Software Piracy   (c) Encryption   (d) Netiquette',
              answer: 'Correct Option: (b) Software Piracy.',
            },
            {
              question: '(xx) Find the output:\nint i;\nfor (i = 5; i > 10; i++)\n    System.out.print(i);\nSystem.out.print(i * 4);\n(a) No Output   (b) 5   (c) 20   (d) 5 6 7 8 9 10 44',
              answer: 'Correct Option: (c) 20. Condition 5 > 10 is false immediately, so the loop runs 0 times; control jumps to System.out.print(i * 4) outside the loop → 5 × 4 = 20.',
            },
          ],
        },
        {
          heading: 'Question 2: Short Answer Questions (10 × 2 = 20 Marks)',
          qa: [
            {
              question: '(i) Find the exact output:\nchar ch = \'A\';\nfor (int i = 1; i <= 4; i++) {\n    for (int j = 1; j <= i; j++) {\n        System.out.print(ch + " ");\n        ch += 2;\n    }\n    System.out.println();\n}',
              answer: 'ch increments by +2 inside the inner loop (A, C, E, G, I, K, M, O, Q, S) across 4 rows of lengths 1, 2, 3, 4:',
              code: `A 
C E 
G I K 
M O Q S `,
            },
            {
              question: '(ii) Draw the star pattern generated by this Index Map loop:\nfor (int i = 1; i <= 5; i++) {\n    for (int j = 1; j <= 5; j++) {\n        if (i == j || i + j == 6 || i == 1 || i == 5 || j == 1 || j == 5)\n            System.out.print("* ");\n        else\n            System.out.print("  ");\n    }\n    System.out.println();\n}',
              answer: 'Draws a 5 × 5 hollow square border with both primary (i == j) and secondary (i + j == 6) diagonals:',
              code: `* * * * * 
* *   * * 
*   *   * 
* *   * * 
* * * * * `,
            },
            {
              question: '(iii) Write the following mathematical expression in Java:\nk = √(a·x + a^x + x^a)',
              answer: 'Use Math.sqrt() and Math.pow():',
              code: `double k = Math.sqrt(a * x + Math.pow(a, x) + Math.pow(x, a));`,
            },
            {
              question: '(iv) Evaluate x and y step-by-step if x = 5 and y = 10:\nx -= ++x + y-- + --y + x-- + x + 4 % 8;',
              answer: 'x = 5 - (++x + y-- + --y + x-- + x + 4 % 8):\n• ++x → x=6 (uses 6)\n• y-- → uses 10 (y→9)\n• --y → y=8 (uses 8)\n• x-- → uses 6 (x→5)\n• x   → uses 5\n• 4 % 8 = 4\nRHS = 6 + 10 + 8 + 6 + 5 + 4 = 39 → x = 5 - 39 = -34; y = 8.',
              code: `x = -34, y = 8`,
            },
            {
              question: '(v) Find the output and number of times the loop executes:\nint n = 4279;\nwhile (n > 0) {\n    int d = n % 10;\n    System.out.println(d);\n    n /= 100;\n}',
              answer: 'Iter 1: d = 4279 % 10 = 9, prints 9, n = 4279 / 100 = 42.\nIter 2: d = 42 % 10 = 2, prints 2, n = 42 / 100 = 0 (loop stops).\nLoop executes 2 times.',
              code: `9
2`,
            },
            {
              question: '(vi) Find the output and number of times the loop executes:\nint p = 1;\ndo {\n    p *= 2;\n    System.out.print(p + " ");\n} while (p != 32);',
              answer: 'p takes values 2, 4, 8, 16, 32 (condition 32 != 32 becomes false). Loop executes 5 times.',
              code: `2 4 8 16 32 `,
            },
            {
              question: '(vii) Predict the exact output:\nint a, b;\nfor (a = 6, b = 4; a <= 24; a = a + 6) {\n    if (a % b == 0) break;\n}\nSystem.out.println(a + "\\n" + b);',
              answer: 'At a = 6: 6 % 4 = 2 (no break). At a = 12: 12 % 4 = 0 → breaks! Prints 12 and 4 on separate lines:',
              code: `12
4`,
            },
            {
              question: '(viii) int a; float f; char ch; short s;\nIf an arithmetic expression is formed using all four variables and stored in k, what is the resultant data type of k? Justify.',
              answer: 'float. In a mixed (impure) arithmetic expression, Java automatically promotes the result to the largest data type involved (short/char → int → float).',
            },
            {
              question: '(ix) Identify all errors, state each error type, and write the corrected code:\nclass apple juice {\n    public static void main {\n        int a = 6 % 3;\n        int b = a / a;\n        System.out.println("Sum of two numbers=" + b);\n    }\n}',
              answer: 'Four errors across all 3 categories:\n1) class apple juice → Compilation (Syntax) Error: spaces are not allowed in a class identifier.\n2) public static void main → Compilation (Syntax) Error: missing parameter list (String[] args).\n3) int b = a / a; → Runtime Error (ArithmeticException: / by zero) because 6 % 3 = 0, so a / a = 0 / 0.\n4) "Sum of two numbers=" + b → Logical Error: prints "Sum" even though division was computed.',
              code: `class AppleJuice {
    public static void main(String[] args) {
        int a = 6 % 3;
        if (a != 0) {
            int b = a / a;
            System.out.println("Division result = " + b);
        } else {
            System.out.println("Cannot divide by zero (a = " + a + ")");
        }
    }
}`,
            },
            {
              question: '(x) Find the output and total number of times the inner while loop executes:\nfor (int i = 1; i <= 3; i++) {\n    int j = 1;\n    while (j <= 2) {\n        System.out.print(i + " " + j + " ");\n        j++;\n    }\n}',
              answer: 'Outer loop runs 3 times and inner while runs 2 times for each i → total inner executions = 3 × 2 = 6 times.',
              code: `1 1 1 2 2 1 2 2 3 1 3 2 `,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // MOCK PAPER 1 — SECTION B (ANY 4 OF 6 PROGRAMS | 15 × 4 = 60 MARKS)
    // =========================================================================
    {
      id: 'c9-mock-1-sec-b',
      title: 'Mock Paper 1 — Section B (Attempt Any 4 Programs | 15 × 4 = 60 Marks)',
      readTime: '75 min exam practice',
      blocks: [
        {
          heading: 'Section B Instructions (60 Marks)',
          callout: {
            type: 'tip',
            title: 'Attempt ANY FOUR Questions (15 Marks Each)',
            text: 'Include a Variable Description Table (VDT) for every program in your exam booklet. All 6 questions below come with complete, verified Java solutions.',
          },
        },
        {
          heading: 'Question 3: Conditional Slab Billing — Taxi Fare Calculator (15 Marks)',
          paragraphs: [
            'Write a Java program to input the distance travelled (in km) and AC preference (1 if AC is ON, 0 if AC is OFF) from the user, and calculate the total taxi fare according to the progressive tariff below. Add Rs. 100 extra if the passenger opts for AC.',
          ],
          table: {
            headers: ['Distance Travelled', 'Fare Rate'],
            rows: [
              ['Up to 5 km', 'Rs. 150 (fixed)'],
              ['Next 20 km (6 to 25 km)', 'Rs. 22.50 per km'],
              ['Above 25 km', 'Rs. 30.00 per km'],
              ['AC Charge (optional)', '+ Rs. 100 if AC == 1'],
            ],
          },
          qa: [
            {
              question: 'Show Complete Solution for Question 3 (TaxiFareCalculator)',
              answer: 'Uses progressive if-else if-else slabs followed by a simple if for the optional AC surcharge.',
              code: `import java.util.Scanner;

class TaxiFareCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter distance in km: ");
        double distance = sc.nextDouble();
        System.out.print("Enter AC choice (1 for ON, 0 for OFF): ");
        int ac = sc.nextInt();

        double fare;
        if (distance <= 5) {
            fare = 150.0;
        } else if (distance <= 25) {
            fare = 150.0 + (distance - 5) * 22.50;
        } else {
            fare = 150.0 + (20 * 22.50) + (distance - 25) * 30.00;
        }

        if (ac == 1) {
            fare += 100.0;
        }

        System.out.println("Total Taxi Fare = Rs. " + fare);
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 4: Menu-Driven Nested Loop Patterns (15 Marks)',
          paragraphs: [
            'Write a menu-driven Java program using switch-case to display either of the following patterns based on the user’s choice:',
          ],
          codeTitle: 'Choice 1 (Reverse Triangle) & Choice 2 (Centered Number Pyramid)',
          code: `Choice 1:           Choice 2:
1                       1
2 1                    1 2
3 2 1                 1 2 3
4 3 2 1              1 2 3 4
5 4 3 2 1           1 2 3 4 5`,
          qa: [
            {
              question: 'Show Complete Solution for Question 4 (NumberPatterns)',
              answer: 'Choice 1 runs inner loop downward from i to 1; Choice 2 uses two sequential inner loops (leading spaces, then numbers 1..i).',
              code: `import java.util.Scanner;

class NumberPatterns {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Reverse Number Triangle\\n2. Centered Number Pyramid");
        System.out.print("Enter choice (1 or 2): ");
        int choice = sc.nextInt();

        switch (choice) {
            case 1:
                for (int i = 1; i <= 5; i++) {
                    for (int j = i; j >= 1; j--) {
                        System.out.print(j + " ");
                    }
                    System.out.println();
                }
                break;

            case 2:
                for (int i = 1; i <= 5; i++) {
                    for (int s = 1; s <= 5 - i; s++) {
                        System.out.print(" ");
                    }
                    for (int j = 1; j <= i; j++) {
                        System.out.print(j + " ");
                    }
                    System.out.println();
                }
                break;

            default:
                System.out.println("Wrong Choice!");
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 5: Menu-Driven Sequences — Lucas & Pell Sequences (15 Marks)',
          paragraphs: [
            'Write a menu-driven Java program to accept N and print either of the following sequences up to N terms based on the user’s choice:',
          ],
          bullets: [
            'Choice 1 — Lucas Sequence: Starts with 2, 1; each next term is the sum of the previous two terms → 2, 1, 3, 4, 7, 11, 18, 29, 47, 76, ...',
            'Choice 2 — Pell Sequence: Starts with 0, 1; each next term is P(n) = 2 × P(n − 1) + P(n − 2) → 0, 1, 2, 5, 12, 29, 70, 169, ...',
          ],
          qa: [
            {
              question: 'Show Complete Solution for Question 5 (LucasPellMenu)',
              answer: 'Printing term "a" inside the loop for i = 1..N handles even small inputs like N = 1 or N = 2 gracefully!',
              code: `import java.util.Scanner;

class LucasPellMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Lucas Sequence\\n2. Pell Sequence");
        System.out.print("Enter choice (1 or 2): ");
        int choice = sc.nextInt();
        System.out.print("Enter number of terms (N): ");
        int n = sc.nextInt();

        switch (choice) {
            case 1:
                int a = 2, b = 1;
                System.out.print("Lucas Sequence: ");
                for (int i = 1; i <= n; i++) {
                    System.out.print(a + " ");
                    int next = a + b;
                    a = b;
                    b = next;
                }
                System.out.println();
                break;

            case 2:
                int p1 = 0, p2 = 1;
                System.out.print("Pell Sequence: ");
                for (int i = 1; i <= n; i++) {
                    System.out.print(p1 + " ");
                    int next = 2 * p2 + p1;
                    p1 = p2;
                    p2 = next;
                }
                System.out.println();
                break;

            default:
                System.out.println("Wrong Choice!");
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 6: Special Number — Duck Number Check (15 Marks)',
          paragraphs: [
            'Write a Java program to accept a positive integer and check whether it is a Duck Number. A Duck Number is a positive integer that contains at least one digit 0, but does NOT start with 0 (Examples: 1023, 405, 700 are Duck Numbers; 0123 and 456 are NOT).',
          ],
          qa: [
            {
              question: 'Show Complete Solution for Question 6 (DuckNumberChecker)',
              answer: 'Reading as an int naturally drops leading zeros (except 0 itself), so checking num > 0 and scanning for any digit == 0 works for standard numeric input.',
              code: `import java.util.Scanner;

class DuckNumberChecker {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int num = sc.nextInt();

        if (num <= 0) {
            System.out.println(num + " is NOT a Duck Number.");
            return;
        }

        int temp = num;
        boolean hasZero = false;
        while (temp > 0) {
            if (temp % 10 == 0) {
                hasZero = true;
                break;
            }
            temp /= 10;
        }

        if (hasZero) {
            System.out.println(num + " is a Duck Number.");
        } else {
            System.out.println(num + " is NOT a Duck Number.");
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 7: Nested Loop Series — Even Powers Over Odd Factorials (15 Marks)',
          paragraphs: [
            'Write a Java program to accept double x and even integer n from the user and compute the sum of the series:\nS = x⁰/1! + x²/3! + x⁴/5! + x⁶/7! + ... + xⁿ/(n+1)!',
          ],
          qa: [
            {
              question: 'Show Complete Solution for Question 7 (SumOfSeries)',
              answer: 'Uses long fact = 1; inside the outer loop (reset for each i = 0, 2, 4... n) to prevent integer overflow on larger factorials.',
              code: `import java.util.Scanner;

class SumOfSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter value of x: ");
        double x = sc.nextDouble();
        System.out.print("Enter value of even integer n: ");
        int n = sc.nextInt();

        double s = 0.0;
        for (int i = 0; i <= n; i += 2) {
            long fact = 1;
            for (int j = 1; j <= i + 1; j++) {
                fact *= j;
            }
            s += Math.pow(x, i) / fact;
        }

        System.out.println("Sum of Series S = " + s);
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 8: Iterative Statistics — Largest, Smallest & Average of N Numbers (15 Marks)',
          paragraphs: [
            'Write a Java program to accept an integer N, followed by N integers from the user (without using arrays). Find and display the Largest number, Smallest number, and exact Average of all N numbers.',
          ],
          qa: [
            {
              question: 'Show Complete Solution for Question 8 (NumberStats)',
              answer: 'Initializes largest = Integer.MIN_VALUE and smallest = Integer.MAX_VALUE, and casts sum to (double) so the average is accurate and not truncated by integer division!',
              code: `import java.util.Scanner;

class NumberStats {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter count of numbers (N): ");
        int n = sc.nextInt();

        if (n <= 0) {
            System.out.println("Please enter a positive integer for N.");
            return;
        }

        int sum = 0;
        int largest = Integer.MIN_VALUE;
        int smallest = Integer.MAX_VALUE;

        System.out.println("Enter " + n + " integers:");
        for (int i = 1; i <= n; i++) {
            int num = sc.nextInt();
            sum += num;
            if (num > largest) largest = num;
            if (num < smallest) smallest = num;
        }

        double average = (double) sum / n;
        System.out.println("Largest Number  = " + largest);
        System.out.println("Smallest Number = " + smallest);
        System.out.println("Average         = " + average);
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // MOCK PAPER 2 — SECTION A (20 MCQS + 10 SAQS = 40 MARKS)
    // =========================================================================
    {
      id: 'c9-mock-2-sec-a',
      title: 'Mock Paper 2 — Section A (20 MCQs + 10 SAQs | 40 Marks)',
      readTime: '45 min exam practice',
      blocks: [
        {
          heading: 'ICSE Class 9 Computer Applications — Full Syllabus Mock Paper 2',
          callout: {
            type: 'tip',
            title: 'Exam Instructions (Full Marks: 100 | Time: 2 Hours)',
            text: 'Fresh full-syllabus paper covering all 7 Class 9 units with zero overlap from Mock Paper 1. Attempt ALL questions from Section A (40 Marks) and ANY FOUR programs from Section B (60 Marks).',
          },
        },
        {
          heading: 'Question 1: Multiple Choice Questions (20 × 1 = 20 Marks)',
          qa: [
            {
              question: '(i) Binding data members and member methods together into a single unit to protect data from unauthorized access is called:\n(a) Polymorphism   (b) Inheritance   (c) Encapsulation   (d) Data Abstraction',
              answer: 'Correct Option: (c) Encapsulation.',
            },
            {
              question: '(ii) Which language translator converts Assembly Language mnemonics into machine code?\n(a) Compiler   (b) Interpreter   (c) Assembler   (d) Linker',
              answer: 'Correct Option: (c) Assembler.',
            },
            {
              question: '(iii) Procedure-Oriented Programming (POP) uses a __________ approach, whereas Object-Oriented Programming (OOP) uses a __________ approach.\n(a) Bottom-up, Top-down   (b) Top-down, Bottom-up   (c) Random, Sequential   (d) Linear, Circular',
              answer: 'Correct Option: (b) Top-down, Bottom-up.',
            },
            {
              question: '(iv) Which of the following is a VALID Java identifier?\n(a) 2ndRank   (b) total marks   (c) $salary_1   (d) goto',
              answer: 'Correct Option: (c) $salary_1. (Identifiers may start with a letter, _, or $, and cannot start with a digit, contain spaces, or be reserved keywords like goto.)',
            },
            {
              question: '(v) What is the default value of a boolean variable and a char variable respectively?\n(a) true and \' \'   (b) false and \'\\u0000\'   (c) 0 and null   (d) false and \'0\'',
              answer: 'Correct Option: (b) false and \'\\u0000\'.',
            },
            {
              question: '(vi) Which number system is used to represent character codes in Unicode?\n(a) Binary   (b) Octal   (c) Decimal   (d) Hexadecimal',
              answer: 'Correct Option: (d) Hexadecimal (0x0000 to 0xFFFF for Java char).',
            },
            {
              question: '(vii) char ch1 = \'A\', ch2 = \'B\'; System.out.println(ch1 + ch2); outputs:\n(a) AB   (b) 131   (c) 6566   (d) Compilation Error',
              answer: 'Correct Option: (b) 131. char + char promotes both characters to their int ASCII values: 65 + 66 = 131.',
            },
            {
              question: '(viii) Converting a float value to a long variable in Java requires:\n(a) Implicit conversion   (b) Explicit type casting   (c) No conversion   (d) Wrapper class',
              answer: 'Correct Option: (b) Explicit type casting. Even though long is 8 bytes and float is 4 bytes, float holds decimals and a wider range (~10^38 vs ~10^18), so float → long is narrowing!',
            },
            {
              question: '(ix) Which is the correct order of precedence of Logical Operators (highest to lowest)?\n(a) &&  ||  !   (b) !  &&  ||   (c) ||  &&  !   (d) !  ||  &&',
              answer: 'Correct Option: (b) ! (NOT) → && (AND) → || (OR).',
            },
            {
              question: '(x) To input a single character using a Scanner reference sc, we write:\n(a) sc.nextChar()   (b) sc.nextLine()   (c) sc.next().charAt(0)   (d) sc.charAt(0)',
              answer: 'Correct Option: (c) sc.next().charAt(0).',
            },
            {
              question: '(xi) Evaluate: Math.ceil(-2.3) + Math.floor(-2.3)\n(a) -5.0   (b) -4.0   (c) -6.0   (d) 0.0',
              answer: 'Correct Option: (a) -5.0. Math.ceil(-2.3) = -2.0 and Math.floor(-2.3) = -3.0 → -2.0 + (-3.0) = -5.0.',
            },
            {
              question: '(xii) Evaluate: Math.rint(4.5) + Math.rint(5.5)\n(a) 11.0   (b) 10.0   (c) 9.0   (d) 10',
              answer: 'Correct Option: (b) 10.0. Math.rint() rounds .5 ties to the nearest EVEN double: 4.0 + 6.0 = 10.0.',
            },
            {
              question: '(xiii) Which of the following data types is NOT permitted in a Java switch statement?\n(a) char   (b) int   (c) String   (d) double',
              answer: 'Correct Option: (d) double (float, double, long, and boolean are disallowed in switch).',
            },
            {
              question: '(xiv) What is the value of x in: int x = 3 > 5 ? 10 : 7 < 4 ? 20 : 30;\n(a) 10   (b) 20   (c) 30   (d) Error',
              answer: 'Correct Option: (c) 30. 3 > 5 is false → evaluates (7 < 4 ? 20 : 30) → 30.',
            },
            {
              question: '(xv) Predict the output of this null loop:\nint i;\nfor (i = 1; i <= 5; i++);\nSystem.out.println(i);\n(a) 1 2 3 4 5   (b) 5   (c) 6   (d) Infinite loop',
              answer: 'Correct Option: (c) 6. The semicolon ends the empty loop body; i runs 1..5, increments to 6 (failing i <= 5), then prints 6.',
            },
            {
              question: '(xvi) Which statement terminates the ENTIRE Java program immediately?\n(a) break   (b) continue   (c) System.exit(0)   (d) default',
              answer: 'Correct Option: (c) System.exit(0).',
            },
            {
              question: '(xvii) How many times does the inner statement execute in:\nfor (int i = 1; i <= 5; i++) { for (int j = 1; j <= i; j++) { System.out.print("*"); } }\n(a) 25   (b) 10   (c) 15   (d) 20',
              answer: 'Correct Option: (c) 15. Total = 1 + 2 + 3 + 4 + 5 = 5 × 6 / 2 = 15.',
            },
            {
              question: '(xviii) Assertion (A): A while loop may execute zero times.\nReason (R): A while loop is an entry-controlled loop that checks its test condition before executing the loop body.\n(a) Both A and R are true, and R correctly explains A   (b) Both A and R are true, but R does not explain A   (c) A is true, R is false   (d) A is false, R is true',
              answer: 'Correct Option: (a) Both A and R are true, and R is the correct explanation of A.',
            },
            {
              question: '(xix) Which Intellectual Property Right protects a company’s brand name, symbol, or logo?\n(a) Patent   (b) Copyright   (c) Trademark   (d) Firewall',
              answer: 'Correct Option: (c) Trademark.',
            },
            {
              question: '(xx) Which type of malware self-replicates and spreads automatically across computer networks WITHOUT requiring a host file?\n(a) Virus   (b) Worm   (c) Trojan Horse   (d) Adware',
              answer: 'Correct Option: (b) Worm.',
            },
          ],
        },
        {
          heading: 'Question 2: Short Answer Questions (10 × 2 = 20 Marks)',
          qa: [
            {
              question: '(i) Convert the following mathematical formula into a valid Java expression:\nS = |x − y| / √(a² − b²)',
              answer: 'Use Math.abs() and Math.sqrt():',
              code: `double S = Math.abs(x - y) / Math.sqrt(a * a - b * b);`,
            },
            {
              question: '(ii) Evaluate c and find the final values of a, b, and c:\nint a = 10, b = 5;\nint c = a++ + ++a - --b;',
              answer: '• a++ uses 10 (a → 11)\n• ++a updates a → 12 (uses 12)\n• --b updates b → 4 (uses 4)\n• c = 10 + 12 - 4 = 18.\nFinal values: a = 12, b = 4, c = 18.',
            },
            {
              question: '(iii) Convert the following if-else statement into a nested switch-case statement:\nif ((a == 1 || a == 2) && b == 3)\n    System.out.println("Accepted");\nelse\n    System.out.println("Rejected");',
              answer: 'Stack case 1 and case 2 for Logical OR, and nest switch(b) inside for Logical AND:',
              code: `switch (a) {
    case 1:
    case 2:
        switch (b) {
            case 3:
                System.out.println("Accepted");
                break;
            default:
                System.out.println("Rejected");
        }
        break;
    default:
        System.out.println("Rejected");
}`,
            },
            {
              question: '(iv) Convert the following if-else if-else ladder into a single ternary statement:\nif (marks >= 90) grade = \'A\';\nelse if (marks >= 75) grade = \'B\';\nelse grade = \'C\';',
              answer: 'Chained ternary statement:',
              code: `char grade = (marks >= 90) ? 'A' : (marks >= 75) ? 'B' : 'C';`,
            },
            {
              question: '(v) (a) Write a Java statement to generate a random integer between 25 and 50 (both inclusive).\n(b) Why does "int x = (int) Math.random() * 6 + 1;" fail to produce numbers 1 to 6?',
              answer: '(a) Range formula (max - min + 1) = 50 - 25 + 1 = 26:\nint r = (int) (Math.random() * 26) + 25;\n(b) Because the (int) type cast has higher precedence than *, Java casts Math.random() to int FIRST — turning [0.0, 1.0) into 0 every time! So 0 * 6 + 1 always evaluates to 1. Fix: wrap Math.random() * 6 in parentheses.',
            },
            {
              question: '(vi) Rewrite the following for loop using a while loop and state its exact output:\nint s = 0;\nfor (int i = 2; i <= 10; i += 2) {\n    if (i == 6) continue;\n    s += i;\n}\nSystem.out.println(s);',
              answer: 'Important: Increment i BEFORE continue inside the while loop to prevent an infinite loop! Sums 2 + 4 + 8 + 10 = 24:',
              code: `int s = 0, i = 2;
while (i <= 10) {
    if (i == 6) {
        i += 2;
        continue;
    }
    s += i;
    i += 2;
}
System.out.println(s); // Output: 24`,
            },
            {
              question: '(vii) Trace and write the exact output of this labelled nested loop:\nouter:\nfor (int i = 1; i <= 4; i++) {\n    for (int j = 1; j <= 4; j++) {\n        if (i == 2 && j == 3) break outer;\n        System.out.print(i + "" + j + " ");\n    }\n    System.out.println();\n}',
              answer: 'Row i = 1 prints all 4 pairs (11 12 13 14) and moves to a new line. Row i = 2 prints 21 and 22, then at j = 3 hits break outer and exits BOTH loops:',
              code: `11 12 13 14 
21 22 `,
            },
            {
              question: '(viii) Write the exact output of the following escape sequence statements:\n(a) System.out.println("Hello\\rYo");\n(b) System.out.println("ABCD\\bE");',
              answer: '(a) \\r returns the cursor to the start of the same line and "Yo" overwrites "He" → Yollo\n(b) \\b backspaces one position, erasing \'D\' before printing \'E\' → ABCE',
            },
            {
              question: '(ix) State any two differences between a Compiler and an Interpreter.',
              answer: '1) Translation: A compiler translates the entire source program at once before execution, whereas an interpreter translates and executes line by line.\n2) Error Reporting & Speed: A compiler displays all syntax errors together and runs faster after compilation, whereas an interpreter stops at the first error encountered and runs slower.',
            },
            {
              question: '(x) Differentiate between Spam and Phishing (two points).',
              answer: '1) Purpose: Spam consists of unsolicited bulk messages sent mainly for advertising or promotions, whereas Phishing is a targeted social engineering attack designed to steal sensitive credentials like passwords, OTPs, or banking details.\n2) Risk: Spam mainly wastes inbox space, time, and bandwidth, whereas Phishing directly causes identity theft, account hijacking, and financial loss.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // MOCK PAPER 2 — SECTION B (ANY 4 OF 6 PROGRAMS | 15 × 4 = 60 MARKS)
    // =========================================================================
    {
      id: 'c9-mock-2-sec-b',
      title: 'Mock Paper 2 — Section B (Attempt Any 4 Programs | 15 × 4 = 60 Marks)',
      readTime: '75 min exam practice',
      blocks: [
        {
          heading: 'Section B Instructions (60 Marks)',
          callout: {
            type: 'tip',
            title: 'Attempt ANY FOUR Questions (15 Marks Each)',
            text: 'Covers all major Class 9 Section B themes: Progressive Slab Billing, Menu-Driven Math/Geometry, Special Numbers (Niven & Tech), Range-Based Nested Loops (Prime-Palindromes), Nested Loop Patterns, and Nested Mathematical Series.',
          },
        },
        {
          heading: 'Question 3: Progressive Slab Billing — Internet Data Bill + 18% GST (15 Marks)',
          paragraphs: [
            'Write a Java program to input the total internet data consumed (in GB) by a customer and calculate the total payable bill according to the progressive tariff table below, then add 18% GST to the bill.',
          ],
          table: {
            headers: ['Data Consumed (GB)', 'Rate per 10 GB'],
            rows: [
              ['First 50 GB', 'Rs. 10 per 10 GB'],
              ['Next 30 GB (51 to 80 GB)', 'Rs. 8 per 10 GB'],
              ['Next 20 GB (81 to 100 GB)', 'Rs. 6 per 10 GB'],
              ['Above 100 GB', 'Rs. 5 per 10 GB'],
              ['Tax', '+ 18% GST on calculated amount'],
            ],
          },
          qa: [
            {
              question: 'Show Complete Solution for Question 3 (InternetBillGST)',
              answer: 'Divides each slab by 10.0 to avoid integer division, accumulates progressively, and adds 18% GST at the end.',
              code: `import java.util.Scanner;

class InternetBillGST {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter data consumed (in GB): ");
        double gb = sc.nextDouble();

        double amount;
        if (gb <= 50) {
            amount = (gb / 10.0) * 10.0;
        } else if (gb <= 80) {
            amount = (50 / 10.0) * 10.0 + ((gb - 50) / 10.0) * 8.0;
        } else if (gb <= 100) {
            amount = (50 / 10.0) * 10.0 + (30 / 10.0) * 8.0 + ((gb - 80) / 10.0) * 6.0;
        } else {
            amount = (50 / 10.0) * 10.0 + (30 / 10.0) * 8.0 + (20 / 10.0) * 6.0 + ((gb - 100) / 10.0) * 5.0;
        }

        double gst = 0.18 * amount;
        double totalBill = amount + gst;

        System.out.println("Base Charge = Rs. " + amount);
        System.out.println("GST (18%)   = Rs. " + gst);
        System.out.println("Total Bill  = Rs. " + totalBill);
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 4: Menu-Driven Geometry — 3D Volume Calculator (15 Marks)',
          paragraphs: [
            'Write a menu-driven Java program using switch-case to calculate the volume of a solid chosen by the user:',
          ],
          bullets: [
            'Choice 1 — Cuboid: V = l × b × h',
            'Choice 2 — Cylinder: V = (22 / 7.0) × r² × h',
            'Choice 3 — Cone: V = (1 / 3.0) × (22 / 7.0) × r² × h',
            'Display an appropriate error message for any invalid choice.',
          ],
          qa: [
            {
              question: 'Show Complete Solution for Question 4 (VolumeCalculator)',
              answer: 'Always write (22.0 / 7.0) and (1.0 / 3.0) — NEVER (1 / 3), which becomes 0 due to integer division!',
              code: `import java.util.Scanner;

class VolumeCalculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("MENU:\\n1. Volume of Cuboid\\n2. Volume of Cylinder\\n3. Volume of Cone");
        System.out.print("Enter your choice (1-3): ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                System.out.print("Enter length, breadth, height: ");
                double l = sc.nextDouble(), b = sc.nextDouble(), h = sc.nextDouble();
                System.out.println("Volume of Cuboid = " + (l * b * h));
                break;

            case 2:
                System.out.print("Enter radius and height: ");
                double r1 = sc.nextDouble(), h1 = sc.nextDouble();
                System.out.println("Volume of Cylinder = " + ((22.0 / 7.0) * r1 * r1 * h1));
                break;

            case 3:
                System.out.print("Enter radius and height: ");
                double r2 = sc.nextDouble(), h2 = sc.nextDouble();
                System.out.println("Volume of Cone = " + ((1.0 / 3.0) * (22.0 / 7.0) * r2 * r2 * h2));
                break;

            default:
                System.out.println("Invalid choice!");
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 5: Menu-Driven Special Numbers — Niven (Harshad) or Tech Number (15 Marks)',
          paragraphs: [
            'Write a menu-driven Java program to accept a positive integer n and check either of the following based on the user’s choice:',
          ],
          bullets: [
            'Choice 1 — Niven (Harshad) Number: Divisible by the sum of its digits (Example: 126 → 1 + 2 + 6 = 9, and 126 % 9 == 0 → Niven Number).',
            'Choice 2 — Tech Number: Has an even number of digits, and when split into two equal halves, (firstHalf + secondHalf)² equals the original number (Example: 2025 → (20 + 25)² = 45² = 2025 → Tech Number).',
          ],
          qa: [
            {
              question: 'Show Complete Solution for Question 5 (NivenOrTech)',
              answer: 'Copies n into temp before extracting/counting digits so n stays intact for the final comparison.',
              code: `import java.util.Scanner;

class NivenOrTech {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        int n = sc.nextInt();

        System.out.println("1. Check Niven (Harshad) Number\\n2. Check Tech Number");
        System.out.print("Enter choice (1 or 2): ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                int temp = n, dSum = 0;
                while (temp > 0) {
                    dSum += temp % 10;
                    temp /= 10;
                }
                if (dSum != 0 && n % dSum == 0)
                    System.out.println(n + " is a Niven Number.");
                else
                    System.out.println(n + " is NOT a Niven Number.");
                break;

            case 2:
                int t = n, digits = 0;
                while (t > 0) {
                    digits++;
                    t /= 10;
                }
                if (digits > 0 && digits % 2 == 0) {
                    int div = (int) Math.pow(10, digits / 2);
                    int left = n / div;
                    int right = n % div;
                    int sum = left + right;
                    if (sum * sum == n)
                        System.out.println(n + " is a Tech Number.");
                    else
                        System.out.println(n + " is NOT a Tech Number.");
                } else {
                    System.out.println(n + " is NOT a Tech Number (must have even number of digits).");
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
        {
          heading: 'Question 6: Nested Loop Programming — Prime-Palindromes in Range [a, b] (15 Marks)',
          paragraphs: [
            'Write a Java program to accept two positive integers a and b from the user. Using nested loops, print all Prime-Palindrome numbers between a and b (both inclusive), along with their total count and sum. (A Prime-Palindrome is both Prime and a Palindrome, e.g., 11, 101, 131, 151.)',
          ],
          qa: [
            {
              question: 'Show Complete Solution for Question 6 (PrimePalindromesInRange)',
              answer: 'Checks palindrome first with an inner while loop, then counts factors with an inner for loop. Resets rev and factors inside the outer loop for every candidate.',
              code: `import java.util.Scanner;

class PrimePalindromesInRange {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter starting number a and ending number b: ");
        int a = sc.nextInt(), b = sc.nextInt();

        int start = Math.min(a, b), end = Math.max(a, b);
        int count = 0, sum = 0;

        System.out.print("Prime-Palindrome numbers: ");
        for (int num = start; num <= end; num++) {
            // Check Palindrome using while loop
            int temp = num, rev = 0;
            while (temp > 0) {
                rev = rev * 10 + (temp % 10);
                temp /= 10;
            }
            if (rev != num) continue;

            // Check Prime using for loop
            int factors = 0;
            for (int i = 1; i <= num; i++) {
                if (num % i == 0) factors++;
            }

            if (factors == 2) {
                System.out.print(num + " ");
                count++;
                sum += num;
            }
        }

        System.out.println("\\nTotal Count = " + count);
        System.out.println("Total Sum   = " + sum);
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 7: Menu-Driven Patterns — Floyd’s Triangle & Star Pyramid (15 Marks)',
          paragraphs: [
            'Write a menu-driven Java program using switch-case and nested loops to print either of the following patterns (for 5 rows) based on the user’s choice:',
          ],
          codeTitle: 'Choice 1 (Floyd’s Triangle) & Choice 2 (Centered Star Pyramid)',
          code: `Choice 1:                Choice 2:
1                                *
2 3                            * * *
4 5 6                        * * * * *
7 8 9 10                   * * * * * * *
11 12 13 14 15           * * * * * * * * *`,
          qa: [
            {
              question: 'Show Complete Solution for Question 7 (FloydAndPyramid)',
              answer: 'Choice 1 increments counter k inside the inner loop; Choice 2 prints (5 - i) space pairs followed by (2 * i - 1) stars.',
              code: `import java.util.Scanner;

class FloydAndPyramid {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Floyd's Triangle\\n2. Centered Star Pyramid");
        System.out.print("Enter choice (1 or 2): ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                int k = 1;
                for (int i = 1; i <= 5; i++) {
                    for (int j = 1; j <= i; j++) {
                        System.out.print(k + " ");
                        k++;
                    }
                    System.out.println();
                }
                break;

            case 2:
                for (int i = 1; i <= 5; i++) {
                    for (int s = 1; s <= 5 - i; s++) {
                        System.out.print("  ");
                    }
                    for (int j = 1; j <= 2 * i - 1; j++) {
                        System.out.print("* ");
                    }
                    System.out.println();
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
        {
          heading: 'Question 8: Nested Mathematical Series — Sum Over Product (15 Marks)',
          paragraphs: [
            'Write a Java program to accept a positive integer n from the user and compute the sum of the following series using nested loops:\nS = 1/1 + (1 + 2)/(1 × 2) + (1 + 2 + 3)/(1 × 2 × 3) + ... + (1 + 2 + ... + n)/(1 × 2 × ... × n)',
          ],
          qa: [
            {
              question: 'Show Complete Solution for Question 8 (NestedRatioSeries)',
              answer: 'Resets innerSum = 0 and innerProd = 1 inside the outer loop, then casts (double) innerSum / innerProd before adding to S.',
              code: `import java.util.Scanner;

class NestedRatioSeries {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter positive integer n: ");
        int n = sc.nextInt();

        double s = 0.0;
        for (int i = 1; i <= n; i++) {
            int innerSum = 0;
            long innerProd = 1;
            for (int j = 1; j <= i; j++) {
                innerSum += j;
                innerProd *= j;
            }
            s += (double) innerSum / innerProd;
        }

        System.out.println("Sum of Series S = " + s);
    }
}`,
            },
          ],
        },
      ],
    },
  ],
};