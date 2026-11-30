export const conditionalConstructsTopic = {
  id: 'c9-conditional-constructs',
  title: 'Conditional Constructs (if-else, Ternary & switch-case)',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: IF, IF-ELSE, IF-ELSE IF-ELSE LADDER & NESTED IF
    // =========================================================================
    {
      id: 'c9-cond-if-else-ladder',
      title: '1. Decision Making: if, if-else, if-else if-else Ladder & Nested if',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'What are Conditional (Selection / Branching) Constructs?',
          paragraphs: [
            'By default, Java executes statements sequentially from top to bottom. Conditional constructs allow a program to test boolean conditions (returning true or false) and choose which block of code to execute based on the outcome.',
            'Java provides three main conditional constructs: (1) if / if-else / if-else if-else ladder, (2) the Ternary Operator (? :), and (3) the switch-case statement.',
          ],
        },
        {
          heading: 'Four Forms of the if Construct',
          table: {
            headers: ['Construct Form', 'Behaviour', 'When to Use'],
            rows: [
              ['1. Simple if', 'Executes the if block ONLY when condition is true; does nothing when false.', 'Single optional action (e.g., add Rs. 100 if AC is ON).'],
              ['2. if-else', 'Executes the if block when true, otherwise executes the else block (exactly one branch runs).', 'Two mutually exclusive paths (e.g., Even vs Odd, Pass vs Fail).'],
              ['3. if-else if-else Ladder', 'Tests conditions top-to-bottom; executes the FIRST matching branch and skips all remaining branches. The final else is optional.', 'Multiple range-based slabs (e.g., electricity bills, tax brackets, grade remarks).'],
              ['4. Nested if', 'Placing an if or if-else statement inside another if or else block.', 'Dependent multi-step checks (e.g., checking leap year inside century year check).'],
            ],
          },
          codeTitle: 'Syntax of All Four if Forms in Java',
          code: `// 1. Simple if
if (ac == 1) {
    fare += 100;
}

// 2. if-else
if (n > 0) {
    System.out.println("Positive Number");
} else {
    System.out.println("Zero or Negative Number");
}

// 3. if-else if-else Ladder (you may add as many else-if branches as needed)
if (n > 0) {
    System.out.println("Positive");
} else if (n < 0) {
    System.out.println("Negative");
} else {
    System.out.println("Zero");
}

// 4. Nested if (Leap Year / Century Year Classification)
if (year % 100 == 0) {
    if (year % 400 == 0) {
        System.out.println("Century Leap Year");
    } else {
        System.out.println("Just a Century Year (Not Leap)");
    }
} else if (year % 4 == 0) {
    System.out.println("Leap Year");
} else {
    System.out.println("Not a Leap Year");
}`,
        },
        {
          heading: 'Critical Rule: Writing if Without Curly Braces { } & Dangling Semicolon Trap',
          paragraphs: [
            'Curly braces { } group multiple statements into a single code block. You CAN omit curly braces after if or else — however, in that case ONLY the very first statement after if/else is controlled by the condition. Any second statement runs unconditionally!',
          ],
          codeTitle: 'Single-Statement Rule & Semicolon Trap',
          code: `// 1. Without curly braces — ONLY the 1st line belongs to if!
int x = 5;
if (x > 10)
    System.out.println("Inside if");   // Skipped (5 > 10 is false)
    System.out.println("Always runs"); // NOT inside if! Always prints!

// 2. Semicolon Trap: NEVER put a semicolon directly after if(condition);
if (x > 10); // <-- Empty statement terminates the if!
{
    System.out.println("Runs even though 5 > 10 is FALSE!");
}`,
          output: `Always runs
Runs even though 5 > 10 is FALSE!`,
          callout: {
            type: 'warning',
            title: 'Best Practice for ICSE Exams',
            text: 'Always use curly braces { } around if / else blocks in your own programs, and remember that placing a stray semicolon right after if(condition); creates an empty body so the next block executes unconditionally!',
          },
        },
        {
          heading: 'How Progressive Slab Billing Works (ICSE Section B Staple)',
          paragraphs: [
            'Many Class 9 & Class 10 programs give a tariff table like "First 100 units @ Rs. 7.5, Next 200 units @ Rs. 9, Above 300 units @ Rs. 10". Always charge progressively across slabs — NEVER multiply the entire consumption by the highest slab rate unless the question explicitly says "flat rate".',
          ],
          bullets: [
            'Slab 1 (units <= 100): units * 7.5',
            'Slab 2 (101 to 300): First 100 units at Rs. 7.5 + remaining (units - 100) at Rs. 9.0',
            'Slab 3 (units > 300): First 100 at Rs. 7.5 + next 200 at Rs. 9.0 + remaining (units - 300) at Rs. 10.0',
            'Check continuity at boundaries: Avoid writing "basic > 10001 && basic <= 20000" after "basic <= 10000" — that leaves a gap at exactly 10001! Simply write "else if (basic <= 20000)" because the previous branch already ruled out <= 10000.',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: TERNARY OPERATOR, CHAINED/NESTED TERNARY & CONVERSIONS
    // =========================================================================
    {
      id: 'c9-cond-ternary',
      title: '2. Ternary Operator (? :), Chained/Nested Ternary & Conversions',
      readTime: '8 min read',
      blocks: [
        {
          heading: 'The Conditional (Ternary) Operator (? :)',
          paragraphs: [
            'The ternary operator (? :) is Java’s only operator that takes THREE operands: a boolean condition, a value/expression if true, and a value/expression if false. It acts as a compact shorthand for a simple if-else assignment.',
          ],
          codeTitle: 'Syntax & Basic Examples',
          code: `// Syntax: variable = (condition) ? expressionIfTrue : expressionIfFalse;

double k = (5 < 4) ? 1 : 0;          // Condition false -> k = 0.0
String s = (7 > 2) ? "HI" : "Hello"; // Condition true  -> s = "HI"
int p    = (2 == 4) ? 5 : 25;        // Condition false -> p = 25

// Greater of two numbers:
int greater = (a > b) ? a : b;

// Perfect Square check directly inside println:
int root = (int) Math.sqrt(num);
System.out.println((root * root == num) ? "Perfect Square" : "Not a Perfect Square");`,
          callout: {
            type: 'tip',
            title: 'Associativity of Ternary (? :)',
            text: 'The ternary operator is RIGHT-TO-LEFT associative! So "2 > 3 ? 5 : 4 > 3 ? 3 : 6" groups as: (2 > 3) ? 5 : ((4 > 3) ? 3 : 6) → 3.',
          },
        },
        {
          heading: 'Converting if-else & if-else if-else to Ternary',
          codeTitle: 'Two-Way & Multi-Way Conversions (From Class Notes & Exams)',
          code: `// --- Conversion 1: Simple if-else ---
// if (a > b) { p = 1; } else { p = 2; }
int p = (a > b) ? 1 : 2;

// --- Conversion 2: 3-Way if-else if-else ---
// if (a > 0) { b = 1; } else if (a == 0) { b = 2; } else { b = 3; }
int b = (a > 0) ? 1 : (a == 0) ? 2 : 3;

// --- Conversion 3: From Snippets Class 9 ---
// if (x == 4) { v = v - 0; } else if (x < 4) { v = v + 1; } else { v = v; }
v = (x == 4) ? (v - 0) : (x < 4) ? (v + 1) : v;

// --- Conversion 4: From Test 1 Class 9 SAQ 7 ---
// if (x == y && x == z) y = x; else if (x - y == x) y = 0; else y = y;
y = (x == y && x == z) ? x : (x - y == x) ? 0 : y;`,
        },
        {
          heading: 'Chained & Nested Ternary (Greatest & Second Smallest of 3 Numbers)',
          codeTitle: 'Solving Classic 3-Number Problems Using Ternary',
          code: `// 1. Greatest of 3 numbers (WITH logical operator &&)
int max1 = (a > b && a > c) ? a : (b > c) ? b : c;

// 2. Greatest of 3 numbers (WITHOUT any logical operators — Test 1 SAQ 14)
int max2 = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);

// 3. Second Smallest (Middle value) of 3 numbers using Ternary (Class Notes Exercise 1)
int secSmall = ((a >= b && a <= c) || (a >= c && a <= b)) ? a
             : ((b >= a && b <= c) || (b >= c && b <= a)) ? b
             : c;`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: SWITCH-CASE, BREAK, SYSTEM.EXIT(0) & FALL-THROUGH
    // =========================================================================
    {
      id: 'c9-cond-switch-fallthrough',
      title: '3. The switch-case Statement, Allowed Data Types, break & Fall-Through',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'How switch-case Works',
          paragraphs: [
            'The switch-case construct is a multi-way branch statement that evaluates a single expression/variable once and jumps directly to the case label whose constant value matches it for exact equality (==).',
          ],
          bullets: [
            'default Block: Optional fallback executed only if NO case label matches (similar to the final else in an if-else ladder).',
            'break Statement: Terminates the enclosing switch-case (or loop) immediately and transfers control to the statement right after the switch block.',
            'System.exit(0): Terminates the ENTIRE Java program (JVM) immediately — unlike break, which only exits the current switch or loop.',
            'Fall-Through: Absence of a break statement at the end of a matching case causes execution to "fall through" into the next case(s) — executing their statements regardless of whether their labels match — until a break or the closing brace } is reached!',
            'Unique Constant Labels: Every case value must be a compile-time constant (literal or final constant) and no two cases can have the same value.',
          ],
          codeTitle: 'Standard switch-case vs Fall-Through Behaviour (From Class Notes)',
          code: `// Example A: WITH break (Normal switch)
switch (a) {
    case 1: System.out.println("One");   break;
    case 2: System.out.println("Two");   break;
    case 3: System.out.println("Three"); break;
    case 4: System.out.println("Four");  break;
    default: System.out.println("Invalid");
}
// a=1 -> One | a=2 -> Two | a=3 -> Three | a=4 -> Four | a=10 -> Invalid

// Example B: WITHOUT break (Fall-Through!)
switch (a) {
    case 1: System.out.println("One");
            break;
    case 2: System.out.println("Two");   // No break!
    case 3: System.out.println("Three"); // No break!
    case 4: System.out.println("Four");
            break;
    default: System.out.println("Invalid");
}
// Trace:
// a=1  -> One
// a=2  -> Two, Three, Four   (falls through 2 -> 3 -> 4!)
// a=3  -> Three, Four        (falls through 3 -> 4!)
// a=4  -> Four
// a=10 -> Invalid`,
        },
        {
          heading: 'Allowed vs Disallowed Data Types in switch (High-Frequency MCQ!)',
          table: {
            headers: ['Allowed in switch(...) & case labels', 'NOT Allowed in switch(...) (Compile-Time Error)'],
            rows: [
              ['byte, short, char, int', 'long'],
              ['String (Java 7+)', 'float'],
              ['Wrapper classes: Byte, Short, Character, Integer', 'double'],
              ['enum', 'boolean'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Memorize the 4 Disallowed Primitive Types!',
            text: 'switch CANNOT accept long, float, double, or boolean! Also, case labels cannot contain relational range checks like "case > 10:" — switch checks exact equality only.',
          },
        },
        {
          heading: 'if-else if-else Ladder vs switch-case (ICSE 2-Mark Comparison)',
          table: {
            headers: ['Feature', 'if-else if-else Ladder', 'switch-case'],
            rows: [
              ['Conditions Supported', 'Can test relational ranges (<, >, <=, >=), equality (==, !=), and logical combinations (&&, ||, !).', 'Tests ONLY exact equality against constant case labels.'],
              ['Data Types Allowed', 'Works with ALL data types (int, double, float, long, char, boolean, String).', 'Restricted to byte, short, char, int, String, enum (NO long, float, double, boolean).'],
              ['Fall-Through', 'No fall-through — only one matching branch executes.', 'Absence of break causes fall-through into subsequent cases.'],
              ['Best Used For', 'Range slabs (marks, bills, tax) and multi-variable boolean conditions.', 'Menu-driven programs and discrete fixed choices (1, 2, 3 or \'a\', \'b\', \'c\').'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: ADVANCED SWITCH-CASE PATTERNS & ALL 5 CLASS EXERCISES
    // =========================================================================
    {
      id: 'c9-cond-advanced-switch',
      title: '4. Advanced switch Patterns: Logical OR, Nested switch (AND) & Class Exercises',
      readTime: '11 min read',
      blocks: [
        {
          heading: 'Pattern 1: Converting Logical OR (||) Using Intentional Fall-Through',
          paragraphs: [
            'When multiple values of the SAME variable should run identical code (e.g., if (a == 2 || a == 3)), you can stack case labels on top of each other without a break between them so fall-through works in your favour.',
          ],
          codeTitle: 'Logical OR via Stacked Cases (From Class Notes)',
          code: `// Original if-else:
// if (a == 1) System.out.println("One");
// else if (a == 2 || a == 3) System.out.println("Two or Three");
// else System.out.println("None");

switch (a) {
    case 1:
        System.out.println("One");
        break;
    case 2:
    case 3:
        System.out.println("Two or Three");
        break;
    default:
        System.out.println("None");
}`,
        },
        {
          heading: 'Pattern 2: Converting Logical AND (&&) Using Nested switch-case',
          paragraphs: [
            'Because a single switch statement can only test ONE expression at a time, testing two conditions combined with && (such as a == 1 && b == 2) requires placing a second switch inside the matching case of the outer switch!',
          ],
          codeTitle: 'Logical AND via Nested switch-case (From Class Notes & Test 1 SAQ 8)',
          code: `// Example 1: if (a == 1 && b == 2) println("Hello"); else println("Bye");
switch (a) {
    case 1:
        switch (b) {
            case 2:
                System.out.println("Hello");
                break;
            default:
                System.out.println("Bye");
        }
        break;
    default:
        System.out.println("Bye");
}

// Example 2 (Test 1 SAQ 8): if ((a == 1 || a == 2) && b == 3) println("Yo"); else println("Nothing");
switch (a) {
    case 1:
    case 2:
        switch (b) {
            case 3:
                System.out.println("Yo");
                break;
            default:
                System.out.println("Nothing");
        }
        break;
    default:
        System.out.println("Nothing");
}`,
        },
        {
          heading: 'Pattern 3: Using Arithmetic Expressions (%, /) Inside switch(...)',
          paragraphs: [
            'You are not restricted to passing a plain variable to switch — you can pass ANY int expression such as n % 2 (for even/odd), n % 5 (for divisibility by 5), or n % 10 (for the last digit)!',
          ],
          codeTitle: 'Even/Odd & Last-Digit Checks Using switch-case',
          code: `// 1. Check if n is Even or Odd using switch-case
switch (n % 2) {
    case 0:
        System.out.println("Even");
        break;
    default:
        System.out.println("Odd");
}

// 2. Check if n ends with 5 using switch-case
switch (Math.abs(n) % 10) {
    case 5:
        System.out.println("Ends with 5");
        break;
    default:
        System.out.println("Doesn't end with 5");
}`,
        },
        {
          heading: 'All 5 Class Notes Exercises + Test 1 SAQ 9 (Solved Step-by-Step)',
          qa: [
            {
              question: 'Exercise 1: Check if a number n is a multiple of 5 or not using switch-case.',
              answer: 'Pass n % 5 into switch — if remainder is 0, n is a multiple of 5:',
              code: `switch (n % 5) {
    case 0:
        System.out.println("Multiple of 5");
        break;
    default:
        System.out.println("Not a multiple of 5");
}`,
            },
            {
              question: 'Exercise 2: Check if a number n ends with 5 AND is a multiple of 7 (or multiple of 3 & ends with 1 — Test 1 SAQ 9) using nested switch-case.',
              answer: 'Outer switch checks last digit (n % 10); inner switch checks divisibility (n % 7 or n % 3). Notice BOTH defaults print the negative message!',
              code: `// Ends with 5 AND multiple of 7:
switch (Math.abs(n) % 10) {
    case 5:
        switch (n % 7) {
            case 0:
                System.out.println("Ends with 5 and is a multiple of 7");
                break;
            default:
                System.out.println("Condition not satisfied");
        }
        break;
    default:
        System.out.println("Condition not satisfied");
}

// Multiple of 3 AND ends with 1 (Test 1 SAQ 9):
switch (n % 3) {
    case 0:
        switch (Math.abs(n) % 10) {
            case 1:
                System.out.println("Multiple of 3 and ends with 1");
                break;
            default:
                System.out.println("No");
        }
        break;
    default:
        System.out.println("No");
}`,
            },
            {
              question: 'Exercise 3: Check if a number n ends with 2, 3, or 5 using switch-case.',
              answer: 'Stack cases 2, 3, and 5 using intentional fall-through:',
              code: `switch (Math.abs(n) % 10) {
    case 2:
    case 3:
    case 5:
        System.out.println("Ends with 2, 3, or 5");
        break;
    default:
        System.out.println("Does not end with 2, 3, or 5");
}`,
            },
            {
              question: 'Exercise 4 (Tricky!): Convert to switch-case:\nif (a == 1) { k = 0; } else if (a == 2 || a == 3) { k = 1; } else if (a == 4 && a == 5) { k = 2; } else { k = 100; }',
              answer: 'Sharp-eyed observation: The condition (a == 4 && a == 5) can NEVER be true simultaneously because a single variable "a" cannot hold both 4 and 5 at the same time! So k = 2 is dead/unreachable code, and both 4 and 5 fall into default (k = 100):',
              code: `switch (a) {
    case 1:
        k = 0;
        break;
    case 2:
    case 3:
        k = 1;
        break;
    default:
        k = 100;
}`,
            },
            {
              question: 'Exercise 5 (From Snippets Class 9 Q5 — Two-Variable Conversion!): Convert to switch-case:\nif (x == 3) { System.out.println("React"); } else if (y == 4) { System.out.println("Express"); } else { System.out.println("Solidity"); }',
              answer: 'Because the else-if checks a SECOND variable y ONLY when x != 3, place the second switch(y) inside the default block of switch(x)!',
              code: `switch (x) {
    case 3:
        System.out.println("React");
        break;
    default:
        switch (y) {
            case 4:
                System.out.println("Express");
                break;
            default:
                System.out.println("Solidity");
        }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: COMPLETE MCQ BANK & THEORY Q&A (20 QUESTIONS)
    // =========================================================================
    {
      id: 'c9-cond-mcqs-theory',
      title: '5. Complete MCQ Bank & Theory Q&A (20 Questions)',
      readTime: '14 min read',
      blocks: [
        {
          heading: 'Part A: 14 Targeted MCQs (From Class 9 Unit & Final Tests)',
          qa: [
            {
              question: 'MCQ 1. Absence of break causes fall-through in:\n(a) if-else construct   (b) ternary operator   (c) switch-case   (d) if-else if ladder',
              answer: 'Correct Option: (c) switch-case.',
            },
            {
              question: 'MCQ 2. Which data types are NOT allowed in switch parameter and case labels? (Multiple Answers)\n(a) int   (b) long   (c) String   (d) double',
              answer: 'Correct Options: (b) long and (d) double (along with float and boolean). int and String ARE allowed.',
            },
            {
              question: 'MCQ 3. To terminate the ENTIRE Java program immediately, __________ is used.\n(a) break   (b) System.exit(0)   (c) end   (d) continue',
              answer: 'Correct Option: (b) System.exit(0).',
            },
            {
              question: 'MCQ 4. Ternary (? :) is a __________ operator.\n(a) Relational   (b) Conditional   (c) Arithmetic   (d) Logical',
              answer: 'Correct Option: (b) Conditional.',
            },
            {
              question: 'MCQ 5. Find output if n = 10:\nswitch (n) { case 10: System.out.print(n * 2); case 4: System.out.print(n * 4); break; default: System.out.print(n); }\n(a) 2040   (b) 20   (c) 10   (d) Nothing',
              answer: 'Correct Option: (a) 2040. case 10 prints 20 and falls through (no break!) into case 4, which prints 40 on the same line, then hits break.',
            },
            {
              question: 'MCQ 6. What is the value of x in: int x = 2 > 3 ? 5 : 4 > 3 ? 3 : 6;\n(a) 5   (b) 3   (c) 6   (d) Error',
              answer: 'Correct Option: (b) 3. 2 > 3 is false → evaluates 4 > 3 ? 3 : 6 → 3.',
            },
            {
              question: 'MCQ 7. Which statement about the default case in switch-case is TRUE?\n(a) It is mandatory   (b) It must always appear first   (c) It is optional   (d) It can take a condition',
              answer: 'Correct Option: (c) It is optional.',
            },
            {
              question: 'MCQ 8. Which statement about the else block in an if-else if ladder is TRUE?\n(a) Mandatory   (b) Optional   (c) Must have a condition   (d) Always executes',
              answer: 'Correct Option: (b) Optional (and else never takes a condition).',
            },
            {
              question: 'MCQ 9. If curly braces { } are omitted after an if statement, how many statements belong to the if?\n(a) Zero   (b) Only the first statement immediately following if   (c) All statements until else   (d) All statements in main()',
              answer: 'Correct Option: (b) Only the first statement immediately following if.',
            },
            {
              question: 'MCQ 10. int a = 5, b = 10; if (a > 5 || b <= 10) System.out.println(true); else System.out.println(false);\n(a) true   (b) false   (c) 5   (d) Error',
              answer: 'Correct Option: (a) true. a > 5 is false, b <= 10 is true → false || true = true.',
            },
            {
              question: 'MCQ 11. What happens when two case labels in the same switch have the same constant value (e.g., two "case 2:" labels)?\n(a) First one runs   (b) Both run   (c) Compile-time error (duplicate case label)   (d) Runtime error',
              answer: 'Correct Option: (c) Compile-time error (duplicate case label).',
            },
            {
              question: 'MCQ 12. Which condition checks whether a year y is a Leap Year in the Gregorian calendar?\n(a) y % 4 == 0   (b) y % 400 == 0 && y % 4 == 0   (c) (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0)   (d) y % 100 == 0',
              answer: 'Correct Option: (c) (y % 400 == 0) || (y % 4 == 0 && y % 100 != 0). (Notice 1900 is divisible by 4, yet NOT a leap year because it is a century year not divisible by 400!)',
            },
            {
              question: 'MCQ 13. double x = 2.5, y = 2.5; if (Math.floor(x) > y) System.out.println(x + y); else System.out.println(x + "" + y);\n(a) 5.0   (b) 2.52.5   (c) 2.02.5   (d) 4.5',
              answer: 'Correct Option: (b) 2.52.5. Math.floor(2.5) is 2.0; 2.0 > 2.5 is false → else prints 2.5 + "" + 2.5 = 2.52.5.',
            },
            {
              question: 'MCQ 14. In switch-case, can a case label be a variable like "case x:" (where x is a non-final int)?\n(a) Yes   (b) No — case labels must be constant expressions   (c) Only if x > 0   (d) Only inside a loop',
              answer: 'Correct Option: (b) No — case labels must be compile-time constants (literals or final constants).',
            },
          ],
        },
        {
          heading: 'Part B: Essential Theory Q&A (6 Board Questions)',
          qa: [
            {
              question: '1. What is fall-through in switch-case? How is it prevented, and when can it be useful?',
              answer: 'Fall-through happens when a matching case does not end with a break statement, causing control to continue executing all subsequent cases until a break or the end of the switch block. It is prevented by placing break; at the end of each case. It is intentionally useful when multiple case values share the same action (simulating Logical OR, e.g., case 2: case 3: ...).',
            },
            {
              question: '2. Differentiate between break and System.exit(0).',
              answer: 'break exits ONLY the immediately enclosing switch-case or loop and resumes execution at the next statement after that block. System.exit(0) terminates the entire Java Virtual Machine (JVM) and stops the whole program immediately.',
            },
            {
              question: '3. Differentiate between if-else if ladder and switch-case (any 2 points).',
              answer: '1) if-else if can evaluate relational ranges and logical expressions on any data type (including double/boolean), whereas switch-case tests only exact equality on byte, short, char, int, String, or enum. 2) switch-case can experience fall-through if break is omitted, whereas if-else never falls through.',
            },
            {
              question: '4. What is the difference between a single if-else and a nested if-else?',
              answer: 'A single if-else evaluates one condition to pick between two branches. A nested if-else places one if-else construct inside the body of another if or else branch so a secondary condition is checked only when an outer condition holds.',
            },
            {
              question: '5. Why can an if-else checking "if (marks >= 80)" NOT be written directly as a switch-case?',
              answer: 'Because switch-case only checks exact equality against discrete constant values — it cannot evaluate relational range conditions like >= 80 directly.',
            },
            {
              question: '6. What is a menu-driven program?',
              answer: 'A menu-driven program displays a numbered or lettered list of available operations (the menu) to the user, reads the user’s choice via Scanner, and uses switch-case (or if-else if) to execute only the selected task, handling invalid choices in the default block.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: SOLVED OUTPUT, CONVERSION & ERROR DRILLS (12 EXAM SNIPPETS)
    // =========================================================================
    {
      id: 'c9-cond-output-drills',
      title: '6. Solved Output, Conversion & Error Drills (12 Exam Snippets)',
      readTime: '12 min read',
      blocks: [
        {
          heading: 'Dry-Run Output & Conversion Practice (From All Class 9 Drive Sheets)',
          qa: [
            {
              question: 'Drill 1 (Topics to Study — Fall-Through): Find output for (i) a = 1, (ii) a = 2, (iii) a = 3:\nswitch (a) {\n    case 1: System.out.println(100);\n    case 2: System.out.println(200); break;\n    case 3: System.out.println(300);\n    default: System.out.println("Wrong Input");\n}',
              answer: '(i) a = 1 → falls through case 1 into case 2, stops at break: prints 100 then 200.\n(ii) a = 2 → prints 200 and breaks.\n(iii) a = 3 → prints 300 and falls through (no break!) into default, printing "Wrong Input"!',
              code: `a = 1:        a = 2:        a = 3:
100           200           300
200                         Wrong Input`,
            },
            {
              question: 'Drill 2 (Snippets Class 9 Q3): Find output for (i) choice = \'a\' and (ii) choice = \'x\':\nswitch (choice) {\n    case \'b\': System.out.println("No"); break;\n    case \'a\': System.out.println("That is");\n    case \'c\': System.out.println("Correct!"); break;\n    default:  System.out.println("Wrong Input");\n}',
              answer: '(i) choice = \'a\' prints "That is", falls through into case \'c\', prints "Correct!", then breaks.\n(ii) choice = \'x\' matches default and prints "Wrong Input".',
            },
            {
              question: 'Drill 3 (Test 1 Class 9 SAQ 13): Find output for (i) ch = \'A\' and (ii) ch = \'B\':\nswitch (ch) {\n    case \'A\': System.out.println("ONE");\n    case \'C\': System.out.println("Two"); break;\n    default:  System.out.println("Three");\n}',
              answer: '(i) ch = \'A\' → prints ONE, falls through into case \'C\', prints Two, then breaks.\n(ii) ch = \'B\' → no match → enters default and prints Three.',
            },
            {
              question: 'Drill 4 (Topics to Study — Day of Week): Convert the 7-day if-else ladder (1 = Monday ... 7 = Sunday) into switch-case.',
              answer: 'Each day gets its own case 1..7 with break, plus default for wrong input:',
              code: `switch (a) {
    case 1: System.out.println("Monday");    break;
    case 2: System.out.println("Tuesday");   break;
    case 3: System.out.println("Wednesday"); break;
    case 4: System.out.println("Thursday");  break;
    case 5: System.out.println("Friday");    break;
    case 6: System.out.println("Saturday");  break;
    case 7: System.out.println("Sunday");    break;
    default: System.out.println("Wrong Input");
}`,
            },
            {
              question: 'Drill 5 (Brace-Less if-else Trap): Predict output if x = 10:\nif (x > 20)\n    System.out.println("A");\n    System.out.println("B");\nSystem.out.println("C");',
              answer: 'Only "A" depends on (x > 20). Both "B" and "C" execute unconditionally:',
              code: `B
C`,
            },
            {
              question: 'Drill 6 (Find Error): Identify what is wrong in this code:\ndouble ch = 2.0;\nswitch (ch) {\n    case 1.0: System.out.println("One"); break;\n    case 2.0: System.out.println("Two"); break;\n}',
              answer: 'Compile-Time Error: double is NOT allowed as a switch expression or case label in Java! Fix: Change ch to int (or use an if-else ladder for decimal comparisons).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: COMPLETE PROGRAMMING BANK (12 SOLVED CLASS 9 PROGRAMS)
    // =========================================================================
    {
      id: 'c9-cond-programming-bank',
      title: '7. Complete Programming Bank (12 Solved Tariff, Classification & Menu Programs)',
      readTime: '22 min read',
      blocks: [
        // --- GROUP A: CLASSIFICATION & NUMBER LOGIC ---
        {
          heading: 'Group A: Classification & Comparison Programs (Programs 1 – 4)',
          bullets: [
            'Program 1 (Test 1 Q1 & Project Q5): Input three numbers a, b, c and find the Second Smallest (Middle) number.',
            'Program 2 (Test 1 Q2 & Project Q6): Input a year and classify it as Century Leap Year, Just Century Year (not leap), Leap Year (non-century), or Normal Year.',
            'Program 3 (Project Q10 — Discount Comparison): Input marked price of an item. Shopkeeper 1 offers a flat 30% discount; Shopkeeper 2 offers two successive discounts of 20% and 10%. Print both discounts and state which offer is better for the buyer.',
            'Program 4 (Project Q15 — Two-Digit Swap Comparison): Input a 2-digit number, swap its digits (e.g., 37 → 73), and print which number is greater (or if both are equal).',
          ],
          qa: [
            {
              question: 'Show Solutions: Programs 1 & 2 (Second Smallest of 3 & Century/Leap Year Classifier)',
              answer: 'In Century/Leap Year, ALWAYS check % 400 and % 100 BEFORE % 4 so century years like 1900 or 2000 are classified accurately!',
              code: `import java.util.Scanner;

// Program 1: Second Smallest of 3 Numbers
class SecondSmallest {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter three integers: ");
        int a = sc.nextInt(), b = sc.nextInt(), c = sc.nextInt();

        int second;
        if ((a >= b && a <= c) || (a >= c && a <= b)) second = a;
        else if ((b >= a && b <= c) || (b >= c && b <= a)) second = b;
        else second = c;

        System.out.println("Second smallest = " + second);
    }
}

// Program 2: Leap Year / Century Leap Year / Just Century Year
class YearClassifier {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a year: ");
        int year = sc.nextInt();

        if (year % 400 == 0) {
            System.out.println(year + " is a Century Leap Year.");
        } else if (year % 100 == 0) {
            System.out.println(year + " is just a Century Year (Not a Leap Year).");
        } else if (year % 4 == 0) {
            System.out.println(year + " is a Leap Year.");
        } else {
            System.out.println(year + " is neither a Leap Year nor a Century Year.");
        }
    }
}`,
            },
            {
              question: 'Show Solutions: Programs 3 & 4 (Successive Discount Comparison & 2-Digit Swap)',
              answer: 'Note: 20% followed by 10% successive discount gives 28% net discount (1 - 0.80 * 0.90 = 0.28), so Shopkeeper 1’s flat 30% discount is always better!',
              code: `import java.util.Scanner;

// Program 3: Shopkeeper Discount Comparison
class DiscountCompare {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter marked price: ");
        double price = sc.nextDouble();

        double disc1 = price * 0.30;
        double final1 = price - disc1;

        double after20 = price * 0.80;
        double final2 = after20 * 0.90;
        double disc2 = price - final2;

        System.out.println("Shopkeeper 1 (30% flat) -> Discount: Rs. " + disc1 + ", Payable: Rs. " + final1);
        System.out.println("Shopkeeper 2 (20% + 10%) -> Discount: Rs. " + disc2 + ", Payable: Rs. " + final2);
        if (disc1 > disc2) System.out.println("Shopkeeper 1 offers a better deal.");
        else if (disc2 > disc1) System.out.println("Shopkeeper 2 offers a better deal.");
        else System.out.println("Both offers are equal.");
    }
}

// Program 4: Two-Digit Swap & Compare
class TwoDigitSwap {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a 2-digit number: ");
        int num = sc.nextInt();

        int swapped = (num % 10) * 10 + (num / 10);
        System.out.println("Swapped Number: " + swapped);

        if (num > swapped) System.out.println(num + " is greater.");
        else if (swapped > num) System.out.println(swapped + " is greater.");
        else System.out.println("Both numbers are equal.");
    }
}`,
            },
          ],
        },

        // --- GROUP B: SLAB TARIFF & BILLING PROGRAMS ---
        {
          heading: 'Group B: Slab Tariff & Billing Programs (Programs 5 – 9)',
          bullets: [
            'Program 5 (Test 1 Q3 — Electricity Bill): First 100 units @ Rs. 7.5/unit, Next 200 units (101–300) @ Rs. 9/unit, Above 300 units @ Rs. 10/unit.',
            'Program 6 (Test 1 Q4 — Internet Bill): Rate per 10 GB — First 50 GB @ Rs. 10/10GB, Next 30 GB (51–80 GB) @ Rs. 8/10GB, Next 20 GB (81–100 GB) @ Rs. 6/10GB, Above 100 GB @ Rs. 5/10GB.',
            'Program 7 (Final Test Q1 — Taxi Fare): Up to 5 km = Rs. 150 (fixed), Next 20 km (6–25 km) = Rs. 22.50/km, Above 25 km = Rs. 30/km; + Rs. 100 extra if AC = 1.',
            'Program 8 (Examples Q14 — Employee Gross Salary): Based on basic salary, compute DA & SA (% of basic) — <=10000: DA 10%, SA 5%; 10001–20000: DA 12%, SA 8%; 20001–30000: DA 15%, SA 10%; >30000: DA 20%, SA 12%. Gross = basic + DA + SA.',
            'Program 9 (Examples Q12 — Fixed Deposit Maturity): Input deposit amount and days — <=180 days: 5.5%, 181–364 days: 7.5%, ==365 days: 9.0%, >365 days: 8.5%. Maturity = amt + (amt * rate).',
          ],
          qa: [
            {
              question: 'Show Solutions: Programs 5, 6 & 7 (Electricity Bill, Internet Bill & Taxi Fare)',
              answer: 'All three follow clean progressive slab calculation.',
              code: `import java.util.Scanner;

// Program 5: Electricity Bill
class ElectricityBill {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter units consumed: ");
        int units = sc.nextInt();
        double bill;

        if (units <= 100) {
            bill = units * 7.5;
        } else if (units <= 300) {
            bill = (100 * 7.5) + ((units - 100) * 9.0);
        } else {
            bill = (100 * 7.5) + (200 * 9.0) + ((units - 300) * 10.0);
        }
        System.out.println("Electricity Bill = Rs. " + bill);
    }
}

// Program 6: Internet Bill (Rate per 10 GB)
class InternetBill {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter data consumed (in GB): ");
        double gb = sc.nextDouble();
        double bill;

        if (gb <= 50) {
            bill = (gb / 10.0) * 10;
        } else if (gb <= 80) {
            bill = (50 / 10.0) * 10 + ((gb - 50) / 10.0) * 8;
        } else if (gb <= 100) {
            bill = (50 / 10.0) * 10 + (30 / 10.0) * 8 + ((gb - 80) / 10.0) * 6;
        } else {
            bill = (50 / 10.0) * 10 + (30 / 10.0) * 8 + (20 / 10.0) * 6 + ((gb - 100) / 10.0) * 5;
        }
        System.out.println("Internet Bill = Rs. " + bill);
    }
}

// Program 7: Taxi Fare Calculator (with optional AC)
class TaxiFare {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter distance (km): ");
        double dist = sc.nextDouble();
        System.out.print("AC required? (1 for Yes, 0 for No): ");
        int ac = sc.nextInt();

        double fare;
        if (dist <= 5) {
            fare = 150;
        } else if (dist <= 25) {
            fare = 150 + (dist - 5) * 22.5;
        } else {
            fare = 150 + (20 * 22.5) + (dist - 25) * 30.0;
        }

        if (ac == 1) fare += 100;
        System.out.println("Total Taxi Fare = Rs. " + fare);
    }
}`,
            },
            {
              question: 'Show Solutions: Programs 8 & 9 (Employee Gross Salary & Fixed Deposit Maturity)',
              answer: 'Fixed DA and SA calculations so percentage is multiplied by basic salary, and removed the boundary gap at basic == 10001.',
              code: `import java.util.Scanner;

// Program 8: Employee Gross Salary
class EmployeeSalary {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter employee name: ");
        String name = sc.nextLine();
        System.out.print("Enter basic salary: ");
        double basic = sc.nextDouble();

        double da, sa;
        if (basic <= 10000) {
            da = 0.10 * basic; sa = 0.05 * basic;
        } else if (basic <= 20000) {
            da = 0.12 * basic; sa = 0.08 * basic;
        } else if (basic <= 30000) {
            da = 0.15 * basic; sa = 0.10 * basic;
        } else {
            da = 0.20 * basic; sa = 0.12 * basic;
        }

        double gross = basic + da + sa;
        System.out.println("Name: " + name + " | Basic: " + basic + " | DA: " + da + " | SA: " + sa + " | Gross: " + gross);
    }
}

// Program 9: Fixed Deposit Maturity Amount
class FixedDeposit {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter deposit amount: ");
        double amt = sc.nextDouble();
        System.out.print("Enter number of days: ");
        int days = sc.nextInt();

        double rate;
        if (days <= 180) rate = 5.5 / 100.0;
        else if (days <= 364) rate = 7.5 / 100.0;
        else if (days == 365) rate = 9.0 / 100.0;
        else rate = 8.5 / 100.0;

        double maturity = amt + (amt * rate);
        System.out.println("Maturity Deposit Amount = Rs. " + maturity);
    }
}`,
            },
          ],
        },

        // --- GROUP C: MENU-DRIVEN SWITCH-CASE PROGRAMS ---
        {
          heading: 'Group C: Menu-Driven switch-case Programs (Programs 10 – 12)',
          bullets: [
            'Program 10 (Test 1 Q5 & Examples Q15): Menu-driven Temperature Converter — (1) Celsius to Fahrenheit (F = 1.8*C + 32), (2) Fahrenheit to Celsius (C = (5.0 / 9.0) * (F - 32)).',
            'Program 11 (Examples Q16): Menu-driven 3D Volume Calculator — (1) Cuboid (l*b*h), (2) Cylinder ((22/7.0)*r*r*h), (3) Cone ((1/3.0)*(22/7.0)*r*r*h).',
            'Program 12 (Examples Q19 & Project Q8): Character-based Menu Programs — Simple vs Compound Interest (\'s\' / \'c\') AND Arithmetic Calculator (\'+\', \'-\', \'*\', \'/\', \'%\').',
          ],
          qa: [
            {
              question: 'Show Solutions: Programs 10 & 11 (Temperature Converter & 3D Volume Calculator)',
              answer: 'Watch out for integer division traps: always write (5 / 9.0), (22 / 7.0), and (1 / 3.0) — NEVER (5 / 9) or (1 / 3), which evaluate to 0!',
              code: `import java.util.Scanner;

// Program 10: Menu-Driven Temperature Converter
class TempConverter {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("MENU:\\n1. Celsius to Fahrenheit\\n2. Fahrenheit to Celsius");
        System.out.print("Enter your choice (1 or 2): ");
        int choice = sc.nextInt();

        switch (choice) {
            case 1:
                System.out.print("Enter temperature in Celsius: ");
                double c = sc.nextDouble();
                double f = 1.8 * c + 32;
                System.out.println("Temperature in Fahrenheit = " + f);
                break;
            case 2:
                System.out.print("Enter temperature in Fahrenheit: ");
                double fahr = sc.nextDouble();
                double cel = (5.0 / 9.0) * (fahr - 32);
                System.out.println("Temperature in Celsius = " + cel);
                break;
            default:
                System.out.println("Invalid choice!");
        }
    }
}

// Program 11: Menu-Driven Volume Calculator (Cuboid, Cylinder, Cone)
class VolumeMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("MENU:\\n1. Volume of Cuboid\\n2. Volume of Cylinder\\n3. Volume of Cone");
        System.out.print("Enter your choice (1-3): ");
        int choice = sc.nextInt();

        switch (choice) {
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
            {
              question: 'Show Solutions: Program 12 (Character-Menu Interest Calculator & Arithmetic Calculator)',
              answer: 'Handles uppercase/lowercase letters in Interest Menu using intentional fall-through (case \'s\': case \'S\':), and checks division-by-zero in the Calculator!',
              code: `import java.util.Scanner;

// Program 12A: Simple vs Compound Interest Menu ('s' or 'c')
class InterestMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter Principal, Rate, Time: ");
        double p = sc.nextDouble(), r = sc.nextDouble(), t = sc.nextDouble();
        System.out.print("Enter 's' for Simple Interest or 'c' for Compound Interest: ");
        char choice = sc.next().charAt(0);

        switch (choice) {
            case 's':
            case 'S':
                double si = (p * r * t) / 100.0;
                System.out.println("Simple Interest = " + si);
                break;
            case 'c':
            case 'C':
                double ci = p * (Math.pow(1 + r / 100.0, t) - 1);
                System.out.println("Compound Interest = " + ci);
                break;
            default:
                System.out.println("Wrong Input!");
        }
    }
}

// Program 12B: Menu-Driven Arithmetic Calculator (+, -, *, /, %)
class CalculatorMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter two integers and an operator (+ - * / %): ");
        int a = sc.nextInt(), b = sc.nextInt();
        char op = sc.next().charAt(0);

        switch (op) {
            case '+': System.out.println("Result = " + (a + b)); break;
            case '-': System.out.println("Result = " + (a - b)); break;
            case '*': System.out.println("Result = " + (a * b)); break;
            case '/':
                if (b != 0) System.out.println("Result = " + ((double) a / b));
                else System.out.println("Error: Cannot divide by zero!");
                break;
            case '%':
                if (b != 0) System.out.println("Result = " + (a % b));
                else System.out.println("Error: Cannot modulo by zero!");
                break;
            default:
                System.out.println("Invalid operator!");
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