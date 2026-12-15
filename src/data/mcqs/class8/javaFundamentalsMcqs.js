export const c8JavaFundamentalsMcqs = {
  id: 'c8-java-fundamentals',
  title: 'Program Coding (Track A): Java Fundamentals (BlueJ)',
  shortTitle: 'Java Fundamentals',
  description:
    'IPO cycle, WORA & JDK/JRE/JVM, tokens & identifier rules, primitive vs non-primitive data types, type casting, operator traps, Scanner, Math library, and error types.',
  questions: [
    {
      id: 'C8-JF-01',
      number: 1,
      question: 'Which of the following statements is NOT true about Java?',
      options: [
        'It is both compiled and interpreted',
        'It is platform independent',
        'It is case insensitive',
        'It is an Object-Oriented Programming (OOP) language',
      ],
      correctIndex: 2,
      explanation:
        'Java is strictly case-sensitive: total, Total, and TOTAL are treated as three different identifiers, and keywords like class and int must be lowercase.',
    },
    {
      id: 'C8-JF-02',
      number: 2,
      question: 'What are the file extensions of Java Source Code and compiled Java Bytecode respectively?',
      options: [
        '.class and .java',
        '.java and .class',
        '.code and .class',
        '.java and .exe',
      ],
      correctIndex: 1,
      explanation:
        'Human-readable Java source files use the .java extension, and the javac compiler translates them into platform-independent .class Bytecode files.',
    },
    {
      id: 'C8-JF-03',
      number: 3,
      question: 'What does the Java acronym WORA stand for?',
      options: [
        'Write Once, Run Anywhere',
        'Write One, Run Anytime',
        'Write Once, Read Anywhere',
        'Work Once, Run Always',
      ],
      correctIndex: 0,
      explanation:
        'WORA (Write Once, Run Anywhere) means Java Bytecode compiled on one OS can execute on Windows, macOS, or Linux without recompiling.',
    },
    {
      id: 'C8-JF-04',
      number: 4,
      question: 'Which component executes Java Bytecode (.class) and makes Java platform independent?',
      options: [
        'BlueJ Editor',
        'JVM (Java Virtual Machine)',
        'Scanner Class',
        'ASCII Table',
      ],
      correctIndex: 1,
      explanation:
        'The JVM (Java Virtual Machine) translates and executes platform-independent Bytecode on each host operating system.',
    },
    {
      id: 'C8-JF-05',
      number: 5,
      question: 'How does a Compiler differ from an Interpreter?',
      options: [
        'A Compiler translates the entire program at once; an Interpreter translates and executes line-by-line',
        'A Compiler runs line-by-line; an Interpreter translates the whole program at once',
        'A Compiler only checks logical errors; an Interpreter only checks spelling',
        'Java uses only an Interpreter and never uses a Compiler',
      ],
      correctIndex: 0,
      explanation:
        'javac compiles the whole .java file into Bytecode at once and reports all syntax errors together, while an interpreter translates and executes line-by-line.',
    },
    {
      id: 'C8-JF-06',
      number: 6,
      question: 'What is the full form of JDK in Java?',
      options: [
        'Java Data Kernel',
        'Java Debugging Key',
        'Java Development Kit',
        'Java Display Kit',
      ],
      correctIndex: 2,
      explanation:
        'JDK stands for Java Development Kit — the complete toolkit programmers install to write, compile (javac), and run Java programs.',
    },
    {
      id: 'C8-JF-07',
      number: 7,
      question: 'What is the smallest individual meaningful unit in a Java program called?',
      options: [
        'Package',
        'Token',
        'Bytecode',
        'Comment',
      ],
      correctIndex: 1,
      explanation:
        'A Token is the smallest meaningful building block of a Java program. The 5 token types are Keywords, Identifiers, Literals, Operators, and Punctuators.',
    },
    {
      id: 'C8-JF-08',
      number: 8,
      question: 'Which of the following is NOT a valid Java identifier (variable name)?',
      options: [
        'total_marks',
        '_rank1',
        '12abc',
        '$price',
      ],
      correctIndex: 2,
      explanation:
        'Java identifiers can contain letters, digits, underscore (_), and dollar ($), but they must NEVER start with a digit (0–9).',
    },
    {
      id: 'C8-JF-09',
      number: 9,
      question: 'Which of the following is a reserved Java Keyword?',
      options: [
        'String',
        'main',
        'static',
        'println',
      ],
      correctIndex: 2,
      explanation:
        'static is a reserved lowercase Java keyword. String is a class name, while main and println are method names.',
    },
    {
      id: 'C8-JF-10',
      number: 10,
      question: "What is the key difference between the literals 'A' and \"A\" in Java?",
      options: [
        "Both are char literals occupying 1 byte",
        "'A' is a primitive char literal (2 bytes), whereas \"A\" is a non-primitive String literal",
        "'A' is a String literal, whereas \"A\" is a char literal",
        "Java does not allow single quotes around characters",
      ],
      correctIndex: 1,
      explanation:
        "Single quotes ('A') denote a single-character primitive char literal (fixed 2 bytes), while double quotes (\"A\") denote a non-primitive String object.",
    },
    {
      id: 'C8-JF-11',
      number: 11,
      question: "What are the ASCII / Unicode numeric values of 'A' and 'a' respectively?",
      options: [
        '65 and 97',
        '97 and 65',
        '48 and 65',
        '32 and 65',
      ],
      correctIndex: 0,
      explanation:
        "Uppercase letters 'A'–'Z' have codes 65–90, lowercase 'a'–'z' have 97–122, digits '0'–'9' have 48–57, and space ' ' is 32.",
    },
    {
      id: 'C8-JF-12',
      number: 12,
      question: 'Which syntax is used to write a multi-line comment in Java?',
      options: [
        '// comment //',
        '<!-- comment -->',
        '# comment #',
        '/* comment */',
      ],
      correctIndex: 3,
      explanation:
        'Multi-line comments are enclosed between /* and */, while single-line comments begin with //.',
    },
    {
      id: 'C8-JF-13',
      number: 13,
      question: 'Which of the following is a non-primitive (reference) data type in Java?',
      options: [
        'float',
        'char',
        'boolean',
        'String',
      ],
      correctIndex: 3,
      explanation:
        'String is a non-primitive class type (notice the capital S). The 8 primitives are byte, short, int, long, float, double, char, and boolean.',
    },
    {
      id: 'C8-JF-14',
      number: 14,
      question: 'How much memory do the Java primitive data types char and int occupy respectively?',
      options: [
        '1 byte and 2 bytes',
        '2 bytes and 4 bytes',
        '4 bytes and 8 bytes',
        '1 byte and 4 bytes',
      ],
      correctIndex: 1,
      explanation:
        'Java char uses 2 bytes (16-bit Unicode) and int uses 4 bytes (32 bits).',
    },
    {
      id: 'C8-JF-15',
      number: 15,
      question: 'What are the default values of float and boolean instance variables in Java?',
      options: [
        '0 and false',
        '0.0f and true',
        '0.0f and false',
        '0.0d and null',
      ],
      correctIndex: 2,
      explanation:
        'In Java, float defaults to 0.0f and boolean defaults to false (while double defaults to 0.0d and String defaults to null).',
    },
    {
      id: 'C8-JF-16',
      number: 16,
      question: 'Automatic conversion of a smaller data type into a larger data type by the Java compiler (e.g., double x = 10;) is called:',
      options: [
        'Explicit Type Casting (Narrowing)',
        'Syntax Error',
        'Implicit Type Casting (Widening / Coercion)',
        'Runtime Truncation',
      ],
      correctIndex: 2,
      explanation:
        'Implicit Type Casting (Coercion / Widening) automatically promotes a smaller type (int) into a larger compatible type (double) with no data loss.',
    },
    {
      id: 'C8-JF-17',
      number: 17,
      question: 'What value is stored in variable a after executing:\nint a = (int) 15.9;',
      options: [
        '15',
        '16',
        '15.9',
        'Compilation Error',
      ],
      correctIndex: 0,
      explanation:
        'Explicit casting to (int) truncates (drops) the fractional part without rounding, so 15.9 becomes 15.',
    },
    {
      id: 'C8-JF-18',
      number: 18,
      question: 'If int a = 5; float f = 2.5f; char ch = \'A\';, what is the resulting data type of the mixed expression (a + f + ch)?',
      options: [
        'int',
        'float',
        'char',
        'double',
      ],
      correctIndex: 1,
      explanation:
        'In a mixed-type arithmetic expression, Java promotes the result to the largest data type present. Among char, int, and float, the largest type is float.',
    },
    {
      id: 'C8-JF-19',
      number: 19,
      question: 'What are the values of (17 / 5) and (17 % 5) in Java?',
      options: [
        '3 and 2',
        '3.4 and 2',
        '2 and 3',
        '3 and 0',
      ],
      correctIndex: 0,
      explanation:
        'Integer division / gives the quotient (17 / 5 = 3), and the modulus operator % gives the remainder (17 % 5 = 2).',
    },
    {
      id: 'C8-JF-20',
      number: 20,
      question: 'For integers a = 4 and b = 9 (where a < b), what do (a / b) and (a % b) evaluate to?',
      options: [
        '4 and 0',
        '0 and 0',
        '0 and 4',
        '2 and 1',
      ],
      correctIndex: 2,
      explanation:
        'Whenever positive integer a < b, integer division a / b = 0 (9 goes into 4 zero times) and remainder a % b = a = 4.',
    },
    {
      id: 'C8-JF-21',
      number: 21,
      question: 'What is the output of the following statement?\nSystem.out.println(Math.pow(25, 1 / 2));',
      options: [
        '1.0',
        '5.0',
        '5',
        '12.5',
      ],
      correctIndex: 0,
      explanation:
        'Classic ICSE trap! 1 / 2 performs integer division and evaluates to 0 first. Then Math.pow(25, 0) computes 25⁰ = 1.0. Use 1.0 / 2.0 to get 5.0.',
    },
    {
      id: 'C8-JF-22',
      number: 22,
      question: 'What value is stored in x?\ndouble x = 5 / 2 + 5.0 / 2;',
      options: [
        '5.0',
        '4.5',
        '4.0',
        '5',
      ],
      correctIndex: 1,
      explanation:
        '5 / 2 is integer division = 2, while 5.0 / 2 is floating-point division = 2.5. Adding them gives 2 + 2.5 = 4.5.',
    },
    {
      id: 'C8-JF-23',
      number: 23,
      question: 'What is printed by the following statement?\nSystem.out.println(1 + 2 + "Java" + (1 + 2) + 1 + 2);',
      options: [
        '12Java312',
        '3Java33',
        '12Java1212',
        '3Java312',
      ],
      correctIndex: 3,
      explanation:
        'Evaluated left-to-right: 1 + 2 = 3; 3 + "Java" = "3Java"; (1 + 2) = 3 → "3Java3"; then + 1 + 2 concatenates as strings → "3Java312".',
    },
    {
      id: 'C8-JF-24',
      number: 24,
      question: "What is the output of:\nchar ch = 'A';\nSystem.out.println(ch + 1);",
      options: [
        'B',
        'A1',
        '66',
        '651',
      ],
      correctIndex: 2,
      explanation:
        "Adding int 1 to char 'A' promotes 'A' to its ASCII/Unicode int value 65, so 65 + 1 prints 66 (to print 'B', cast with (char)(ch + 1)).",
    },
    {
      id: 'C8-JF-25',
      number: 25,
      question: 'Which package is automatically imported by default into every Java program (containing System, String, and Math)?',
      options: [
        'java.util',
        'java.io',
        'java.lang',
        'java.math',
      ],
      correctIndex: 2,
      explanation:
        'java.lang is the default package automatically imported in every Java file, so Math, String, and System require no import statement.',
    },
    {
      id: 'C8-JF-26',
      number: 26,
      question: 'Which package must be imported to use the Scanner class for keyboard input?',
      options: [
        'java.util',
        'java.lang',
        'java.net',
        'java.sql',
      ],
      correctIndex: 0,
      explanation:
        'Scanner resides in the java.util package, imported via import java.util.Scanner;.',
    },
    {
      id: 'C8-JF-27',
      number: 27,
      question: 'Which Scanner method reads an entire line of text INCLUDING spaces?',
      options: [
        'sc.nextInt()',
        'sc.next()',
        'sc.nextWord()',
        'sc.nextLine()',
      ],
      correctIndex: 3,
      explanation:
        'sc.next() stops at the first whitespace (reads one word), whereas sc.nextLine() reads the entire line including spaces.',
    },
    {
      id: 'C8-JF-28',
      number: 28,
      question: 'What data type do Math.pow(2, 3) and Math.sqrt(81) ALWAYS return?',
      options: [
        'int',
        'float',
        'double',
        'long',
      ],
      correctIndex: 2,
      explanation:
        'Both Math.pow() and Math.sqrt() always return double (8.0 and 9.0), even when passed integer arguments.',
    },
    {
      id: 'C8-JF-29',
      number: 29,
      question: 'What type of error occurs when running the following code?\nint x = 10, y = 5;\nint c = (x * y) / (x % y);',
      options: [
        'Compilation (Syntax) Error',
        'Runtime Error (ArithmeticException)',
        'Logical Error',
        'No Error — prints 10',
      ],
      correctIndex: 1,
      explanation:
        'The code compiles cleanly, but at runtime x % y is 10 % 5 = 0, causing integer division by zero (Runtime Error / ArithmeticException).',
    },
    {
      id: 'C8-JF-30',
      number: 30,
      question: 'A Java program compiles cleanly and runs without crashing, but prints the sum of two numbers instead of their difference. This is a:',
      options: [
        'Compilation Error',
        'Runtime Error',
        'Logical Error',
        'Type Mismatch Error',
      ],
      correctIndex: 2,
      explanation:
        'A Logical Error occurs when syntax is valid and the program finishes without crashing, yet a wrong formula or operator produces an incorrect result.',
    },
  ],
};