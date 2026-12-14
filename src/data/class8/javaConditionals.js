export const javaConditionalsTopic = {
  id: 'c8-java-conditionals',
  title: 'Program Coding (Track A): Java Decision Control & Practice',
  seo: {
    slug: 'icse-class-8-java-decision-control-if-else-switch-case-programs',
    title: 'Java Decision Control: if-else, switch-case, Ternary & Slab Billing | ICSE Class 8',
    h1: 'Java Decision Control Statements: if-else, Ladder, Nested if, switch-case & Programs — Class 8',
    description:
      'Complete ICSE Class 8 Java notes on relational & logical conditions, if, if-else, if-else-if ladder, nested if, ternary operator, switch-case & fall-through, slab billing programs, and solved MCQs.',
    keywords: [
      'ICSE Class 8 Java if else',
      'switch case fall through Java Class 8',
      'Slab billing Java program ICSE',
      'if else to ternary conversion Java',
      'Relational and logical operators Java',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: RELATIONAL & LOGICAL OPERATORS (WRITING CONDITIONS)
    // =========================================================================
    {
      id: 'c8-cond-operators',
      title: '1. Relational & Logical Operators: Writing Correct Java Conditions',
      readTime: '7 min read',
      seo: {
        slug: 'icse-class-8-java-relational-logical-operators-conditions',
        title: 'Writing Java Conditions: Relational & Logical Operators | ICSE Class 8',
        h1: 'Relational & Logical Operators: How to Write Bug-Free Conditions in Java',
        description:
          'Master all 6 relational operators, logical AND (&&), OR (||), NOT (!), and avoid the #1 Class 8 mistake when writing range conditions.',
        keywords: ['Relational operators Java', 'Logical operators && || !', 'Range condition in Java'],
      },
      blocks: [
        {
          heading: 'Normal Flow vs. Conditional Flow',
          paragraphs: [
            'By default, Java executes statements sequentially from top to bottom (Normal Flow). Decision Control (Selection) statements let a program evaluate a boolean condition (true or false) and choose which block of code to execute.',
          ],
          table: {
            headers: ['Category', 'Operator', 'Meaning', 'Example & Result'],
            rows: [
              ['Relational', '==', 'Equal to (comparison, NOT assignment)', '10 == 10 → true'],
              ['Relational', '!=', 'Not equal to', '10 != 5 → true'],
              ['Relational', '>  and  >=', 'Greater than / Greater than or equal to', '18 >= 18 → true'],
              ['Relational', '<  and  <=', 'Less than / Less than or equal to', '7 < 4 → false'],
              ['Logical AND', '&&', 'True ONLY when BOTH conditions are true', '(m >= 40 && m <= 100) → true if 40..100'],
              ['Logical OR', '||', 'True when AT LEAST ONE condition is true', '(ch == \'a\' || ch == \'e\') → true for a or e'],
              ['Logical NOT', '!', 'Reverses true to false and false to true', '!(5 > 2) → false'],
            ],
          },
          callout: {
            type: 'warning',
            title: '#1 Exam Trap: Never Chain Range Comparisons Like Mathematics!',
            text: '• WRONG in Java: if (50 <= marks <= 70) → Compilation Error!\n• CORRECT in Java: if (marks >= 50 && marks <= 70)\nSimilarly, to check if n is divisible by both 3 and 5, write: if (n % 3 == 0 && n % 5 == 0).',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: if, if-else, if-else-if LADDER, NESTED if & TERNARY
    // =========================================================================
    {
      id: 'c8-cond-if-ladder-ternary',
      title: '2. if, if-else, if-else-if Ladder, Nested if & Ternary Operator (? :)',
      readTime: '10 min read',
      seo: {
        slug: 'icse-class-8-java-if-else-if-ladder-nested-if-ternary-operator',
        title: 'Java if, if-else, if-else-if Ladder, Nested if & Ternary (? :) | Class 8',
        h1: 'Decision Control in Java: if-else, Multi-Way Ladder, Nested if & Ternary',
        description:
          'Visual control-flow diagrams and syntax rules for if, if-else, if-else-if ladder, nested if, and converting if-else to the ternary operator (? :).',
        keywords: ['if else if ladder Java', 'Nested if Java Class 8', 'Ternary operator Java'],
      },
      blocks: [
        {
          heading: 'Visualizing if-else vs. if-else-if Ladder',
          diagram: {
            id: 'c8-java-if-ladder',
            caption: 'Two-way if-else branching vs. top-down if-else-if ladder where at most ONE block executes',
          },
          table: {
            headers: ['Construct', 'When to Use', 'Key Syntax Rule'],
            rows: [
              ['Simple if', 'Run a block ONLY when a condition is true (do nothing if false).', 'if (cond) { ... } — never put a semicolon ; right after if (cond)!'],
              ['if-else', 'Choose between exactly two mutually exclusive paths.', 'else never takes a condition of its own.'],
              ['if-else-if Ladder', 'Choose one path from 3 or more mutually exclusive ranges (e.g., grades or tax slabs).', 'Evaluated top-to-bottom; the FIRST true condition runs and skips all remaining branches.'],
              ['Nested if', 'An if statement placed INSIDE another if or else block.', 'Used when a second test depends on the first test succeeding (e.g., positive AND even).'],
            ],
          },
        },
        {
          heading: 'The Ternary (Conditional) Operator (? :)',
          paragraphs: [
            'The ternary operator (condition ? value_if_true : value_if_false) is a compact one-line replacement for a simple if-else statement that assigns or returns a value.',
          ],
          code: {
            title: 'Converting if-else ↔ Ternary Operator (? :)',
            language: 'java',
            content: `// Standard if-else:
int max;
if (a > b)
    max = a;
else
    max = b;

// Equivalent Ternary Statement:
int max = (a > b) ? a : b;

// Example 2: Pass / Fail status
String result = (marks >= 40) ? "Pass" : "Fail";`,
          },
          callout: {
            type: 'warning',
            title: 'Watch Out for the Stray Semicolon Trap!',
            text: 'Writing if (x > 10); { System.out.println("Big"); } terminates the if statement immediately with an empty body — so "Big" prints ALWAYS even if x is 2!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: switch-case, break, default & FALL-THROUGH
    // =========================================================================
    {
      id: 'c8-cond-switch-case',
      title: '3. The switch-case Statement, break, default & Fall-Through',
      readTime: '9 min read',
      seo: {
        slug: 'icse-class-8-java-switch-case-break-default-fall-through',
        title: 'Java switch-case, Fall-Through & if-else vs switch | ICSE Class 8',
        h1: 'switch-case in Java: Syntax, Fall-Through, Rules & Comparison With if-else',
        description:
          'Understand how switch-case works, what happens when break is omitted (fall-through), valid switch data types, and differences between if-else-if and switch-case.',
        keywords: ['switch case Java Class 8', 'Fall through in switch', 'if else vs switch case'],
      },
      blocks: [
        {
          heading: 'How switch-case Executes (With break vs. Fall-Through)',
          paragraphs: [
            'The switch statement tests a single variable or expression against a list of constant case values. When a match is found, execution jumps to that case and runs until a break statement or the closing brace } is reached.',
            'If break is omitted at the end of a matching case, execution continues straight into the next cases regardless of their labels — this behavior is called Fall-Through.',
          ],
          diagram: {
            id: 'c8-java-switch-fallthrough',
            caption: 'Comparing normal switch execution (with break) against fall-through (when break is omitted)',
          },
        },
        {
          heading: 'if-else-if Ladder vs. switch-case (Guaranteed Exam Table)',
          table: {
            headers: ['Feature', 'if-else-if Ladder', 'switch-case'],
            rows: [
              ['Types of Checks', 'Tests ranges, inequalities (<, >, <=, >=), and compound conditions (&&, ||).', 'Tests ONLY exact equality (==) against constant case labels.'],
              ['Allowed Data Types', 'Works with ALL data types (int, double, float, char, boolean, String).', 'Works ONLY with byte, short, int, char, and String (NO float, double, or boolean!).'],
              ['Fall-Through', 'No fall-through; only the first true branch executes.', 'Falls through into subsequent cases unless terminated by break.'],
              ['Default Fallback', 'Final else block.', 'Optional default: case (runs when no case matches).'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: CLASSIC CLASS 8 JAVA PROGRAMS (SLAB BILLING, GEOMETRY & MENUS)
    // =========================================================================
    {
      id: 'c8-cond-programs',
      title: '4. Classic Class 8 Java Programs (Slab Billing, Triangle, Leap Year & Menu)',
      readTime: '14 min read',
      seo: {
        slug: 'icse-class-8-java-programs-slab-billing-triangle-leap-year-menu',
        title: 'ICSE Class 8 Java Programs: Slab Billing, Triangle, Leap Year & Menu | Pi & Pixels',
        h1: 'Solved ICSE Class 8 Java Decision Programs (BlueJ / Scanner)',
        description:
          'Complete exam-ready Java programs for Electricity Slab Billing, Triangle Validity & Classification, Leap Year check, and a switch-case Menu-Driven Area Calculator.',
        keywords: ['Electricity bill Java program slab', 'Triangle type Java program', 'Leap year Java Class 8', 'Menu driven switch Java'],
      },
      blocks: [
        {
          heading: 'Program 1: Electricity Bill Calculator (Cumulative Slab Billing — High-Priority Exam Program!)',
          paragraphs: [
            'In cumulative slab billing, different portions of total units are charged at different rates. Always calculate the fixed charge of earlier slabs and add only the excess units at the new rate!',
          ],
          table: {
            headers: ['Units Consumed (u)', 'Rate per Unit'],
            rows: [
              ['First 100 units (u <= 100)', 'Rs. 2.00 per unit'],
              ['Next 200 units (101 to 300)', 'Rs. 3.00 per unit'],
              ['Above 300 units (u > 300)', 'Rs. 5.00 per unit'],
            ],
          },
          code: {
            title: 'ElectricityBill.java (Cumulative Slab Logic)',
            language: 'java',
            content: `import java.util.Scanner;

public class ElectricityBill {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter total units consumed: ");
        int u = sc.nextInt();
        double bill = 0.0;

        if (u <= 100) {
            bill = u * 2.0;
        } else if (u <= 300) {
            bill = (100 * 2.0) + (u - 100) * 3.0;
        } else {
            bill = (100 * 2.0) + (200 * 3.0) + (u - 300) * 5.0;
        }

        System.out.println("Total Electricity Bill = Rs. " + bill);
    }
}`,
          },
        },
        {
          heading: 'Program 2: Triangle Validity & Classification (Nested if + if-else-if)',
          code: {
            title: 'TriangleCheck.java',
            language: 'java',
            content: `import java.util.Scanner;

public class TriangleCheck {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter three sides a, b, c: ");
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();

        // Sum of any two sides must be strictly greater than the third side
        if (a + b > c && b + c > a && c + a > b) {
            if (a == b && b == c) {
                System.out.println("Equilateral Triangle");
            } else if (a == b || b == c || c == a) {
                System.out.println("Isosceles Triangle");
            } else {
                System.out.println("Scalene Triangle");
            }
        } else {
            System.out.println("Triangle is NOT possible.");
        }
    }
}`,
          },
        },
        {
          heading: 'Program 3: Leap Year Checker & Menu-Driven Area Calculator (switch-case)',
          code: {
            title: 'LeapYearAndMenu.java',
            language: 'java',
            content: `import java.util.Scanner;

public class MenuArea {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        // Leap Year Condition (Rule: divisible by 400 OR divisible by 4 but not 100)
        // boolean isLeap = (yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0);

        System.out.println("1. Area of Circle");
        System.out.println("2. Area of Rectangle");
        System.out.println("3. Area of Square");
        System.out.print("Enter your choice (1-3): ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                System.out.print("Enter radius: ");
                double r = sc.nextDouble();
                System.out.println("Area = " + (3.14 * r * r));
                break;
            case 2:
                System.out.print("Enter length and breadth: ");
                double l = sc.nextDouble(), b = sc.nextDouble();
                System.out.println("Area = " + (l * b));
                break;
            case 3:
                System.out.print("Enter side: ");
                double s = sc.nextDouble();
                System.out.println("Area = " + (s * s));
                break;
            default:
                System.out.println("Invalid choice!");
        }
    }
}`,
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: PRACTICE BANK (DRY RUNS, CONVERSIONS & 15 EXAM MCQs)
    // =========================================================================
    {
      id: 'c8-cond-practice-bank',
      title: '5. Complete Practice Bank (Dry Runs, Conversions & 15 Exam MCQs)',
      readTime: '14 min read',
      seo: {
        slug: 'icse-class-8-java-conditionals-mcqs-dry-runs-solved',
        title: 'ICSE Class 8 Java Decision Control Solved Dry Runs & 15 MCQs | Pi & Pixels',
        h1: 'Java Decision Control — Solved Output Dry Runs, Conversions & 15 MCQs',
        description:
          'Practice output prediction, if-else to switch/ternary conversions, and 15 solved MCQs on Java decision control for ICSE Class 8.',
        keywords: ['Java if else dry run Class 8', 'switch case MCQs Class 8', 'Ternary conversion questions'],
      },
      blocks: [
        {
          heading: 'Part A: Solved Dry-Run Snippets & Conversions',
          qa: [
            {
              question: 'Q1. Predict the output:\nint x = 15;\nif (x > 10)\n    System.out.print("A");\nelse if (x > 5)\n    System.out.print("B");\nelse\n    System.out.print("C");',
              answer: 'Output: A\nReason: In an if-else-if ladder, x > 10 is true first, so "A" prints and the remaining else if (x > 5) and else branches are skipped.',
            },
            {
              question: 'Q2. Predict the output when ch = \'b\':\nswitch (ch) {\n    case \'a\': System.out.print("Apple ");\n    case \'b\': System.out.print("Ball ");\n    case \'c\': System.out.print("Cat "); break;\n    default: System.out.print("None");\n}',
              answer: 'Output: Ball Cat \nReason: Matches case \'b\' and prints "Ball "; since there is no break, it falls through into case \'c\', prints "Cat ", and then exits at break;.',
            },
            {
              question: 'Q3. Convert to ternary operator:\nif (bill > 1000)\n    disc = bill * 0.10;\nelse\n    disc = bill * 0.05;',
              answer: 'double disc = (bill > 1000) ? bill * 0.10 : bill * 0.05;',
            },
            {
              question: 'Q4. Convert this switch-case into an equivalent if-else-if ladder:\nswitch (code) {\n    case 1: System.out.println("Red"); break;\n    case 2: System.out.println("Blue"); break;\n    default: System.out.println("Other");\n}',
              answer: 'if (code == 1)\n    System.out.println("Red");\nelse if (code == 2)\n    System.out.println("Blue");\nelse\n    System.out.println("Other");',
            },
            {
              question: 'Q5. Predict the output:\nint a = 5, b = 10;\nif (a > b);\n    System.out.println("Hello");',
              answer: 'Output: Hello\nReason: The semicolon immediately after if (a > b); ends the if statement with an empty body, so System.out.println("Hello"); runs unconditionally.',
            },
          ],
        },
        {
          heading: 'Part B: 15 Exam-Style MCQs',
          qa: [
            {
              question: 'MCQ 1. Which operator checks whether two values are equal in a Java condition?\n(a) =   (b) ==   (c) !=   (d) ===',
              answer: 'Correct Option: (b) == (whereas = is the assignment operator).',
            },
            {
              question: 'MCQ 2. Which expression correctly checks if n lies between 10 and 20 inclusive?\n(a) 10 <= n <= 20   (b) n >= 10 || n <= 20   (c) n >= 10 && n <= 20   (d) n > 10 && n < 20',
              answer: 'Correct Option: (c) n >= 10 && n <= 20.',
            },
            {
              question: 'MCQ 3. Which data type CANNOT be used in a Java switch statement?\n(a) int   (b) char   (c) String   (d) double',
              answer: 'Correct Option: (d) double (floating-point and boolean types are not allowed in switch).',
            },
            {
              question: 'MCQ 4. Omitting the break statement inside a switch case causes:\n(a) Syntax error   (b) Fall-through   (c) Runtime error   (d) Infinite loop',
              answer: 'Correct Option: (b) Fall-through.',
            },
            {
              question: 'MCQ 5. Which keyword defines the fallback block in a switch statement when no case matches?\n(a) else   (b) otherwise   (c) default   (d) final',
              answer: 'Correct Option: (c) default.',
            },
            {
              question: 'MCQ 6. What is the value of (8 > 5) ? 100 : 200?\n(a) 100   (b) 200   (c) true   (d) 8',
              answer: 'Correct Option: (a) 100.',
            },
            {
              question: 'MCQ 7. What is the result of !(10 == 10)?\n(a) true   (b) false   (c) 0   (d) 1',
              answer: 'Correct Option: (b) false (! reverses true to false).',
            },
            {
              question: 'MCQ 8. In an if-else-if ladder with 4 conditions, if the 2nd and 3rd conditions are both true, how many blocks execute?\n(a) 0   (b) 1 (only the 2nd)   (c) 2 (2nd and 3rd)   (d) All 4',
              answer: 'Correct Option: (b) 1 (only the first true condition from the top executes).',
            },
            {
              question: 'MCQ 9. Which condition checks whether an integer num is a multiple of 7?\n(a) num / 7 == 0   (b) num % 7 == 0   (c) num * 7 == 0   (d) num % 7 != 0',
              answer: 'Correct Option: (b) num % 7 == 0.',
            },
            {
              question: 'MCQ 10. An if statement placed inside another if or else block is called:\n(a) Compound if   (b) Nested if   (c) Recursive if   (d) Switch if',
              answer: 'Correct Option: (b) Nested if.',
            },
            {
              question: 'MCQ 11. What is the output of:\nint m = 25;\nSystem.out.println((m % 5 == 0 && m % 2 != 0) ? "Yes" : "No");',
              answer: 'Correct Option: Yes (25 is divisible by 5 AND is odd).',
            },
            {
              question: 'MCQ 12. Which of the following is the correct Leap Year condition in Java?\n(a) yr % 4 == 0 only   (b) (yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0)   (c) yr % 100 == 0   (d) yr / 4 == 0',
              answer: 'Correct Option: (b) (yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0).',
            },
            {
              question: 'MCQ 13. Can two case labels inside the same switch block have the exact same constant value?\n(a) Yes   (b) No — causes a compile-time error   (c) Only for char   (d) Only if break is used',
              answer: 'Correct Option: (b) No — duplicate case labels cause a compile-time error.',
            },
            {
              question: 'MCQ 14. In cumulative slab billing (first 100 @ Rs.2, next 200 @ Rs.3), what is the bill for 150 units?\n(a) Rs. 300   (b) Rs. 350   (c) Rs. 450   (d) Rs. 250',
              answer: 'Correct Option: (b) Rs. 350 (100 × 2 + 50 × 3 = 200 + 150 = 350).',
            },
            {
              question: 'MCQ 15. How many operands does the ternary operator (? :) take?\n(a) 1   (b) 2   (c) 3   (d) 4',
              answer: 'Correct Option: (c) 3 (condition, true-expression, and false-expression).',
            },
          ],
        },
      ],
    },
  ],
};