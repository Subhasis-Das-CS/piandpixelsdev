export const c8JavaConditionalsMcqs = {
  id: 'c8-java-conditionals',
  title: 'Program Coding (Track A): Java Decision Control & Operators',
  shortTitle: 'Java Conditionals',
  description:
    'Relational & logical operators, unary ++/-- dry runs, if/if-else/ladder, nested if, ternary operator (? :), switch-case & fall-through, slab billing, and leap year logic.',
  questions: [
    {
      id: 'C8-JC-01',
      number: 1,
      question: 'Which operator checks whether two values are equal inside a Java condition?',
      options: [
        '=',
        '==',
        '!=',
        '===',
      ],
      correctIndex: 1,
      explanation:
        '== is the relational equality operator (returns true or false), whereas single = is the assignment operator.',
    },
    {
      id: 'C8-JC-02',
      number: 2,
      question: 'Which Java expression correctly checks whether an integer n lies between 10 and 20 (both inclusive)?',
      options: [
        '10 <= n <= 20',
        'n >= 10 || n <= 20',
        'n >= 10 && n <= 20',
        'n > 10 && n < 20',
      ],
      correctIndex: 2,
      explanation:
        'Java does not allow chained mathematical inequalities like 10 <= n <= 20; you must combine both bounds using logical AND (&&): n >= 10 && n <= 20.',
    },
    {
      id: 'C8-JC-03',
      number: 3,
      question: 'What boolean value does the expression !(10 == 10) evaluate to?',
      options: [
        'true',
        'false',
        '0',
        '1',
      ],
      correctIndex: 1,
      explanation:
        '10 == 10 evaluates to true, and the logical NOT operator (!) reverses true into false.',
    },
    {
      id: 'C8-JC-04',
      number: 4,
      question: 'Which condition checks whether an integer n is divisible by BOTH 3 and 5?',
      options: [
        'n % 3 == 0 && n % 5 == 0',
        'n % 3 == 0 || n % 5 == 0',
        'n / 3 == 0 && n / 5 == 0',
        'n % 3 != 0 && n % 5 != 0',
      ],
      correctIndex: 0,
      explanation:
        'Divisibility means remainder 0 (% == 0), and BOTH conditions must hold simultaneously, requiring logical AND (&&).',
    },
    {
      id: 'C8-JC-05',
      number: 5,
      question: 'What is the result of the logical expression (5 > 3 || 2 > 8)?',
      options: [
        'true',
        'false',
        'Compilation Error',
        '0',
      ],
      correctIndex: 0,
      explanation:
        'Logical OR (||) returns true whenever AT LEAST ONE operand is true. Since 5 > 3 is true, the whole expression evaluates to true.',
    },
    {
      id: 'C8-JC-06',
      number: 6,
      question: 'Dry-run the unary operators:\nint a = 5;\nint b = a++ + ++a;\nWhat are the final values of a and b?',
      options: [
        'a = 6, b = 11',
        'a = 7, b = 11',
        'a = 7, b = 12',
        'a = 6, b = 12',
      ],
      correctIndex: 2,
      explanation:
        'a++ uses 5 (then a becomes 6); ++a increments a to 7 and uses 7. So b = 5 + 7 = 12 and final a = 7.',
    },
    {
      id: 'C8-JC-07',
      number: 7,
      question: 'Dry-run the unary decrement operators:\nint x = 10;\nint y = --x + x--;\nWhat are the final values of x and y?',
      options: [
        'x = 8, y = 19',
        'x = 8, y = 18',
        'x = 9, y = 18',
        'x = 9, y = 19',
      ],
      correctIndex: 1,
      explanation:
        '--x decrements x to 9 and uses 9; x-- uses 9 and then decrements x to 8. So y = 9 + 9 = 18 and final x = 8.',
    },
    {
      id: 'C8-JC-08',
      number: 8,
      question: 'Find the final value of c:\nint a = 10, b = 20;\nint c = a++ - ++a + b-- + --b;',
      options: [
        '34',
        '38',
        '40',
        '36',
      ],
      correctIndex: 3,
      explanation:
        'a++ uses 10 (a=11), ++a makes a=12 and uses 12, b-- uses 20 (b=19), --b makes b=18 and uses 18. Thus c = 10 - 12 + 20 + 18 = 36.',
    },
    {
      id: 'C8-JC-09',
      number: 9,
      question: 'Predict the output of the following code:\nint a = 5, b = 10;\nif (a > b);\n    System.out.println("Hello");',
      options: [
        'Hello',
        'Nothing is printed',
        'Compilation Error',
        'false',
      ],
      correctIndex: 0,
      explanation:
        'Watch the stray semicolon trap! The semicolon right after if (a > b); ends the if statement with an empty body, so System.out.println("Hello"); executes unconditionally.',
    },
    {
      id: 'C8-JC-10',
      number: 10,
      question: 'Predict the output:\nint x = 15;\nif (x > 10)\n    System.out.print("A");\nelse if (x > 5)\n    System.out.print("B");\nelse\n    System.out.print("C");',
      options: [
        'A',
        'AB',
        'ABC',
        'B',
      ],
      correctIndex: 0,
      explanation:
        'In an if-else-if ladder, conditions are tested top-to-bottom. Since x > 10 is true first, "A" prints and all remaining else if / else branches are skipped.',
    },
    {
      id: 'C8-JC-11',
      number: 11,
      question: 'In an if-else-if ladder with 4 conditions, if both the 2nd and 3rd conditions are true, how many blocks execute?',
      options: [
        '0 blocks',
        '1 block (only the 2nd)',
        '2 blocks (both the 2nd and 3rd)',
        'All 4 blocks',
      ],
      correctIndex: 1,
      explanation:
        'At most ONE branch executes in an if-else-if ladder—the very first true condition from the top wins and exits the ladder.',
    },
    {
      id: 'C8-JC-12',
      number: 12,
      question: 'Predict the output of two independent if statements:\nint x = 15;\nif (x > 10) System.out.print("A");\nif (x > 5)  System.out.print("B");',
      options: [
        'A',
        'B',
        'AB',
        'Nothing is printed',
      ],
      correctIndex: 2,
      explanation:
        'Because there is no else connecting them, BOTH if conditions are checked independently. Both 15 > 10 and 15 > 5 are true, so "AB" is printed.',
    },
    {
      id: 'C8-JC-13',
      number: 13,
      question: 'Which statement about the else keyword in Java is TRUE?',
      options: [
        'else must always have a condition in parentheses after it',
        'else never takes a condition of its own and runs when all preceding if/else-if conditions are false',
        'else can be used completely on its own without any if statement',
        'Every if statement is forced to have an else block',
      ],
      correctIndex: 1,
      explanation:
        'An else block is optional, must follow an if / else if, and never takes a condition (adding a condition requires else if).',
    },
    {
      id: 'C8-JC-14',
      number: 14,
      question: 'An if statement placed inside the body of another if or else block is called a:',
      options: [
        'Compound if',
        'Nested if',
        'Recursive if',
        'Parallel if',
      ],
      correctIndex: 1,
      explanation:
        'Placing one if statement inside another if or else block is called a Nested if, useful when a second test depends on the first test succeeding.',
    },
    {
      id: 'C8-JC-15',
      number: 15,
      question: 'Trace the nested if statement:\nint n = -6;\nif (n > 0) {\n    if (n % 2 == 0) System.out.println("Pos Even");\n    else System.out.println("Pos Odd");\n} else {\n    System.out.println("Not Positive");\n}',
      options: [
        'Pos Even',
        'Pos Odd',
        'Not Positive',
        'Nothing is printed',
      ],
      correctIndex: 2,
      explanation:
        'The outer condition (-6 > 0) is false, so the entire inner if-else is skipped and execution jumps directly to the outer else, printing "Not Positive".',
    },
    {
      id: 'C8-JC-16',
      number: 16,
      question: 'How many operands does the Java ternary (conditional) operator (? :) take?',
      options: [
        '1',
        '2',
        '3',
        '4',
      ],
      correctIndex: 2,
      explanation:
        'Ternary means three: (condition) ? value_if_true : value_if_false takes 3 operands.',
    },
    {
      id: 'C8-JC-17',
      number: 17,
      question: 'What value does the ternary expression (8 > 5) ? 100 : 200 return?',
      options: [
        '100',
        '200',
        'true',
        '8',
      ],
      correctIndex: 0,
      explanation:
        'Since 8 > 5 is true, the ternary operator evaluates and returns the first value after ?, which is 100.',
    },
    {
      id: 'C8-JC-18',
      number: 18,
      question: 'What is the output of:\nint m = 25;\nSystem.out.println((m % 5 == 0 && m % 2 != 0) ? "Yes" : "No");',
      options: [
        'Yes',
        'No',
        'true',
        '25',
      ],
      correctIndex: 0,
      explanation:
        '25 % 5 == 0 is true AND 25 % 2 != 0 (1 != 0) is true, so the combined condition is true and "Yes" is printed.',
    },
    {
      id: 'C8-JC-19',
      number: 19,
      question: 'Convert this if-else into an equivalent ternary statement:\nif (bill > 1000)\n    disc = bill * 0.10;\nelse\n    disc = bill * 0.05;',
      options: [
        'disc = (bill > 1000) : bill * 0.10 ? bill * 0.05;',
        'disc = (bill > 1000) ? bill * 0.10 : bill * 0.05;',
        'disc = (bill > 1000) ? bill * 0.05 : bill * 0.10;',
        'disc = if (bill > 1000) ? bill * 0.10 : bill * 0.05;',
      ],
      correctIndex: 1,
      explanation:
        'Ternary syntax is variable = (condition) ? trueValue : falseValue — matching disc = (bill > 1000) ? bill * 0.10 : bill * 0.05;.',
    },
    {
      id: 'C8-JC-20',
      number: 20,
      question: 'What value is assigned to s?\nint x = 0;\nString s = (x > 0) ? "Pos" : (x < 0) ? "Neg" : "Zero";',
      options: [
        'Pos',
        'Neg',
        'Zero',
        'Compilation Error',
      ],
      correctIndex: 2,
      explanation:
        'First check (0 > 0) is false, so it evaluates the false branch (0 < 0) ? "Neg" : "Zero". Since 0 < 0 is also false, it returns "Zero".',
    },
    {
      id: 'C8-JC-21',
      number: 21,
      question: 'Which of the following data types CANNOT be used as the expression in a Java switch statement?',
      options: [
        'int',
        'char',
        'String',
        'double',
      ],
      correctIndex: 3,
      explanation:
        'Java switch supports byte, short, int, char, and String—it does NOT allow float, double, long, or boolean.',
    },
    {
      id: 'C8-JC-22',
      number: 22,
      question: 'Omitting the break statement at the end of a matching case inside a switch block causes:',
      options: [
        'A Compilation Error',
        'Fall-through into subsequent cases',
        'A Runtime Error',
        'An Infinite Loop',
      ],
      correctIndex: 1,
      explanation:
        'Without break, execution falls straight through into the following cases regardless of their labels until a break or closing brace } is reached.',
    },
    {
      id: 'C8-JC-23',
      number: 23,
      question: 'Which keyword defines the optional fallback block in a switch statement when no case label matches?',
      options: [
        'else',
        'otherwise',
        'default',
        'final',
      ],
      correctIndex: 2,
      explanation:
        'The default: label acts like the final else in a switch statement and executes when none of the case constants match.',
    },
    {
      id: 'C8-JC-24',
      number: 24,
      question: 'Can two case labels inside the same switch block have the exact same constant value?',
      options: [
        'Yes, Java runs both cases',
        'No — duplicate case labels cause a compile-time error',
        'Yes, only if break is written between them',
        'Yes, only for char values',
      ],
      correctIndex: 1,
      explanation:
        'Every case label inside a single switch block must be a unique constant; duplicate case values trigger a compilation error.',
    },
    {
      id: 'C8-JC-25',
      number: 25,
      question: "Predict the exact output:\nchar ch = 'b';\nswitch (ch) {\n    case 'a': System.out.print(\"Apple \");\n    case 'b': System.out.print(\"Ball \");\n    case 'c': System.out.print(\"Cat \"); break;\n    default:  System.out.print(\"None\");\n}",
      options: [
        'Ball',
        'Ball Cat',
        'Ball Cat None',
        'Apple Ball Cat',
      ],
      correctIndex: 1,
      explanation:
        "ch matches case 'b' and prints \"Ball \". Because case 'b' has no break, it falls through into case 'c', prints \"Cat \", and then exits at break;.",
    },
    {
      id: 'C8-JC-26',
      number: 26,
      question: 'Predict the output when k = 5:\nswitch (k) {\n    case 1: System.out.print("One"); break;\n    case 2: System.out.print("Two"); break;\n    default: System.out.print("Invalid");\n}',
      options: [
        'One',
        'Two',
        'Nothing is printed',
        'Invalid',
      ],
      correctIndex: 3,
      explanation:
        'Since k = 5 matches neither case 1 nor case 2, execution jumps to default: and prints "Invalid".',
    },
    {
      id: 'C8-JC-27',
      number: 27,
      question: 'Which check can an if-else-if ladder perform that a switch-case statement CANNOT directly perform?',
      options: [
        'Testing ranges and inequalities like marks >= 80 && marks <= 100',
        'Checking if an int equals 1, 2, or 3',
        'Checking if a char equals \'A\' or \'B\'',
        'Handling a fallback case when no option matches',
      ],
      correctIndex: 0,
      explanation:
        'switch-case tests ONLY exact equality (==) against constants, whereas if-else-if handles ranges, relational operators (<, >, <=, >=), and compound conditions (&&, ||).',
    },
    {
      id: 'C8-JC-28',
      number: 28,
      question: 'Cumulative Electricity Slab Billing:\nFirst 100 units: Rs. 2/unit | Next 200 units (101–300): Rs. 3/unit | Above 300 units: Rs. 5/unit.\nWhat is the total bill for 150 units?',
      options: [
        'Rs. 300',
        'Rs. 350',
        'Rs. 450',
        'Rs. 250',
      ],
      correctIndex: 1,
      explanation:
        'First 100 units @ Rs. 2 = Rs. 200; remaining (150 - 100) = 50 units @ Rs. 3 = Rs. 150. Total = 200 + 150 = Rs. 350.',
    },
    {
      id: 'C8-JC-29',
      number: 29,
      question: 'Using the same cumulative slabs (First 100 @ Rs. 2, Next 200 @ Rs. 3, Above 300 @ Rs. 5), what is the total bill for 350 units?',
      options: [
        'Rs. 1750',
        'Rs. 950',
        'Rs. 1050',
        'Rs. 1150',
      ],
      correctIndex: 2,
      explanation:
        'First 100 @ Rs. 2 = 200; next 200 @ Rs. 3 = 600; excess (350 - 300) = 50 units @ Rs. 5 = 250. Total = 200 + 600 + 250 = Rs. 1050.',
    },
    {
      id: 'C8-JC-30',
      number: 30,
      question: 'Which Java expression accurately checks whether a year yr is a Leap Year (handling century years like 1900 and 2000 correctly)?',
      options: [
        'yr % 4 == 0',
        '(yr % 400 == 0) || (yr % 4 == 0 && yr % 100 != 0)',
        'yr % 100 == 0 && yr % 4 == 0',
        'yr / 4 == 0 || yr / 400 == 0',
      ],
      correctIndex: 1,
      explanation:
        'A year is a leap year if it is divisible by 400 (e.g., 2000) OR divisible by 4 but NOT by 100 (so 1900 is correctly excluded).',
    },
  ],
};