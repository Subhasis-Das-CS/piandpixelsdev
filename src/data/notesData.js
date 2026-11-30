export const CLASSES = [
  { id: 'class-8', label: 'Class 8' },
  { id: 'class-9', label: 'Class 9 (ICSE)' },
  { id: 'class-10', label: 'Class 10 (ICSE)' },
  { id: 'class-11', label: 'Class 11 (ISC)' },
  { id: 'class-12', label: 'Class 12 (ISC)' },
  { id: 'degree', label: 'Degree / CS' },
];

export const NOTES = [
  // ==========================================
  // CLASS 8 — COMPUTER STUDIES
  // ==========================================
  {
    id: 'c8-java-concepts-errors',
    classId: 'class-8',
    category: 'Theory Notes',
    title: 'Java Concepts, Properties, Type Casting & Errors',
    summary: 'Core integer division and modulo rules, Math.pow() pitfalls, data type sizes, type conversion, comments, and error types.',
    sections: [
      {
        heading: 'Core Java Quick Facts',
        bullets: [
          'Java source code files use the .java extension; compiled bytecode files use the .class extension.',
          'Java is platform-independent because the compiler converts source code into bytecode, which the JVM (Java Virtual Machine) executes on any OS.',
          'JDK (Java Development Kit) includes JRE (Java Runtime Environment), JVM, and standard packages like java.lang, java.util, and java.io.',
          'The java.lang package (which includes System, String, and Math) is imported automatically by default.',
          'System.out.println() prints and moves to a new line; System.out.print() prints on the same line.',
          'Single-line comments use // and multi-line comments use /* ... */.',
        ],
      },
      {
        heading: 'Division, Modulo & Mixed-Type Properties',
        bullets: [
          'Integer Division: a / b = 0 for all integers where a < b (e.g., 1 / 2 gives 0).',
          'Modulo Property: a % b = a for all integers where a < b (e.g., 5 % 10 gives 5).',
          'Operator / returns the quotient, while % returns the remainder.',
          'In mixed-type expressions, the result automatically promotes to the largest data type involved (e.g., int + float + char results in float).',
        ],
        codeTitle: 'Common Exam Trap: Math.pow() with Integer vs Floating-Point Exponents',
        code: `// Integer division: 1 / 2 = 0 -> 25^0 = 1.0
System.out.println(Math.pow(25, 1 / 2));      // Output: 1.0

// Floating-point division: 1.0 / 2.0 = 0.5 -> sqrt(25) = 5.0
System.out.println(Math.pow(25, 1.0 / 2.0));  // Output: 5.0`,
      },
      {
        heading: 'Data Types Size Order & Type Casting',
        paragraphs: [
          'Primitive numeric/character data types in ascending order of size: byte (1B) → char (2B) / short (2B) → int (4B) → long (8B) → float (4B) → double (8B).',
        ],
        table: {
          headers: ['Conversion Type', 'How It Works', 'Example'],
          rows: [
            ['Implicit (Widening / Coercion)', 'Smaller type → Larger type (automatic)', 'double a = 10; // int to double'],
            ['Explicit (Narrowing)', 'Larger type → Smaller type (manual cast)', 'int a = (int) 10.5; // 10'],
          ],
        },
      },
      {
        heading: 'Types of Errors in Java',
        table: {
          headers: ['Error Type', 'Cause', 'Example'],
          rows: [
            ['Compilation (Syntax) Error', 'Grammatical mistake or type mismatch detected before running', 'int a = 12.5; or missing semicolon'],
            ['Runtime Error', 'Illegal operation during execution (e.g., division by zero)', 'int k = a / 0;'],
            ['Logical Error', 'Runs without crashing, but produces the wrong output', 'int a = 10 + 20; System.out.println("Difference=" + a);'],
          ],
        },
      },
    ],
  },
  {
    id: 'c8-os-spreadsheets-practice',
    classId: 'class-8',
    category: 'Practice Set',
    title: 'OS, Spreadsheets & Coding Revision Questions',
    summary: 'Key short-answer, spreadsheet formula, and Java programming questions for Class 8 unit tests and term exams.',
    sections: [
      {
        heading: 'Operating Systems & Spreadsheets Key Questions',
        bullets: [
          'Expand: OS (Operating System), CUI (Character User Interface), GUI (Graphical User Interface), POST (Power-On Self-Test), and WIMP (Windows, Icons, Menus, Pointer).',
          'Distinguish between CUI (e.g., MS-DOS) and GUI (e.g., Windows, Android, iOS), and between Cold Booting and Warm Booting (Ctrl + Alt + Del).',
          'Explain Time-Sharing OS, Real-Time OS, Multiprogramming, and Multiprocessing with examples.',
          'Define Cell, Active Cell, Default Cell (A1), Cell Range, and the three types of Cell Referencing (Relative, Absolute like $E$10, Mixed like A$50).',
          'Spreadsheet practice: Write functions for SUM(A10:A100, 54, A3), AVERAGE(A5:Z5, $E$10), MIN(A10:A15, 10, 400, A$50), and COUNTA(A5:K5).',
        ],
      },
      {
        heading: 'App Development & Coding Practice',
        bullets: [
          'Distinguish between Native Apps, Web Apps, and Hybrid Apps.',
          'Java Program 1: Input x and y using Scanner and compute Math.sqrt(x * y) + (x + y).',
          'Java Program 2: Swap two numbers a and b without using a third variable.',
          'Java Program 3: Input three numbers and print the largest, smallest, and second smallest.',
          'Java Program 4: Calculate discount and payable amount — Up to 2000: 10%, 2001 to 5000: 15%, Above 5000: 20%.',
        ],
      },
    ],
  },

  // ==========================================
  // CLASS 9 (ICSE) — COMPUTER APPLICATIONS
  // ==========================================
  {
    id: 'c9-intro-oop-java',
    classId: 'class-9',
    category: 'Theory Notes',
    title: 'Introduction to OOP, Languages & Translators',
    summary: 'Classification of programming languages, Compiler vs Interpreter vs Assembler, POP vs OOP, and the four pillars of OOP.',
    sections: [
      {
        heading: 'High-Level vs Low-Level Languages',
        paragraphs: [
          'Low-level languages include Machine Language (binary 0s and 1s, directly executed) and Assembly Language (uses mnemonics and requires an Assembler). High-level languages are closer to human language and include POP, OOP, and Structure-Oriented languages.',
        ],
        table: {
          headers: ['Feature', 'High-Level Language', 'Low-Level Language'],
          rows: [
            ['Abstraction', 'Closer to human language; easier to read and debug', 'Closer to machine hardware; harder to read'],
            ['Execution Speed', 'Slower due to translation overhead', 'Faster direct hardware interaction'],
            ['Portability', 'Highly portable across platforms', 'Platform-dependent'],
            ['Examples', 'Java, Python, C, JavaScript', 'Machine Code, Assembly Language'],
          ],
        },
      },
      {
        heading: 'Language Translators: Compiler vs Interpreter',
        table: {
          headers: ['Feature', 'Compiler', 'Interpreter'],
          rows: [
            ['Translation', 'Translates entire source code at once before execution', 'Translates and executes line by line'],
            ['Execution Speed', 'Faster execution', 'Slower execution'],
            ['Error Detection', 'Shows all syntax errors together', 'Stops and reports errors one by one'],
            ['Examples', 'C, C++', 'Python, JavaScript (Java uses both)'],
          ],
        },
      },
      {
        heading: 'POP vs OOP',
        table: {
          headers: ['Feature', 'Procedure-Oriented (POP)', 'Object-Oriented (OOP)'],
          rows: [
            ['Primary Focus', 'Functions / Procedures', 'Data & Objects'],
            ['Approach', 'Top-down approach', 'Bottom-up approach'],
            ['Reusability', 'Less reusable', 'High reusability via classes and inheritance'],
            ['Examples', 'C, FORTRAN, BASIC', 'Java, C++, Python'],
          ],
        },
      },
      {
        heading: 'Four Principles of OOP',
        bullets: [
          'Encapsulation: Binding data members and member methods together in a single unit (class) to protect data from unauthorized access.',
          'Inheritance: Mechanism by which a child (sub/derived) class acquires properties and behaviors of a parent (super/base) class, promoting code reusability.',
          'Polymorphism: Ability of a function or object to take multiple forms — Compile-time (Method Overloading) and Runtime (Method Overriding).',
          'Data Abstraction: Hiding internal implementation details and exposing only essential features (e.g., deposit() and withdraw() in a BankAccount class).',
        ],
      },
    ],
  },
  {
    id: 'c9-operators-conditions',
    classId: 'class-9',
    category: 'Theory Notes',
    title: 'Writing Conditions, Operators, Ternary & Switch',
    summary: 'Operator precedence, relational and logical conditions, divisibility and last-digit checks, ternary conversions, and switch-case fall-through.',
    sections: [
      {
        heading: 'Operator Precedence',
        bullets: [
          'Overall order (high to low): Unary → Arithmetic → Relational → Logical → Assignment.',
          'Arithmetic priority: *, /, % (same priority, left-to-right) → +, -.',
          'Relational operators: >, <, >=, <=, == (equals to), != (not equal to). Note: = is assignment, == is comparison.',
          'Logical priority: ! (NOT) → && (AND) → || (OR).',
        ],
      },
      {
        heading: 'Common Condition Patterns for Exams',
        table: {
          headers: ['Requirement', 'Java Condition'],
          rows: [
            ['N is between 10 and 20 (exclusive)', 'N > 10 && N < 20'],
            ['N is between 10 and 20 (inclusive)', 'N >= 10 && N <= 20'],
            ['N is exactly 10 or 20', 'N == 10 || N == 20'],
            ['N is outside 10 to 20', '!(N >= 10 && N <= 20)  or  N < 10 || N > 20'],
            ['N is divisible by 5 (multiple of 5)', 'N % 5 == 0'],
            ['Extract last digit of N', 'int last = N % 10;'],
            ['Check if N ends with 7', 'N % 10 == 7'],
          ],
        },
      },
      {
        heading: 'Ternary Operator & Switch-Case Fall-Through',
        codeTitle: 'Converting if-else to Ternary & Switch-Case',
        code: `// 1. if-else to Ternary
// Syntax: variable = (condition) ? valueIfTrue : valueIfFalse;
int p = (a > b) ? 1 : 2;

// Nested ternary
int b = (a > 0) ? 1 : (a == 0) ? 2 : 3;

// 2. Switch-case fall-through (absence of break continues into next case)
switch (choice) {
    case 1:
        System.out.println(100);
    case 2:
        System.out.println(200);
        break; // For choice = 1, prints 100 then 200
    default:
        System.out.println("Wrong Input");
}`,
      },
    ],
  },
  {
    id: 'c9-iterative-constructs',
    classId: 'class-9',
    category: 'Theory Notes',
    title: 'Iterative Constructs: Loops, Jump Statements & Series',
    summary: 'Entry-controlled vs exit-controlled loops, counting iterations, break vs continue, and standard sequence and series programs.',
    sections: [
      {
        heading: 'Entry-Controlled vs Exit-Controlled Loops',
        table: {
          headers: ['Type', 'Loops', 'Behavior'],
          rows: [
            ['Entry-Controlled', 'for, while', 'Condition is checked first; body runs 0 times if condition is initially false.'],
            ['Exit-Controlled', 'do-while', 'Condition is checked after execution; body executes at least once even if false.'],
          ],
        },
        bullets: [
          'Iteration count formula for for(int i = a; i <= b; i += k): Number of iterations = ((b - a) / k) + 1.',
          'break: Immediately terminates the enclosing loop or switch statement.',
          'continue: Skips the remaining statements in the current iteration and jumps to the next iteration.',
        ],
      },
      {
        heading: 'Sequences, Series & Classic Number Programs',
        bullets: [
          'Sequence: Ordered list of terms — print inside the loop (e.g., 2^i or i^3 + 1).',
          'Series: Sum of terms — accumulate in a sum variable s inside the loop and print s outside the loop.',
          'When adding fractions like 1/i in Java, always write 1.0 / i so integer division does not evaluate to 0.',
        ],
        codeTitle: 'Essential Class 9 Loop Templates (Prime, Factorial, Fibonacci)',
        code: `// 1. Prime Number Check
int c = 0;
for (int i = 1; i <= n; i++) {
    if (n % i == 0) c++;
}
System.out.println(c == 2 ? "Prime Number" : "Not Prime");

// 2. Factorial (n!)
int f = 1;
for (int i = 1; i <= n; i++) {
    f *= i;
}
System.out.println("Factorial = " + f);

// 3. Fibonacci Series (0 1 1 2 3 5 8 ...)
int n1 = 0, n2 = 1;
System.out.print(n1 + " " + n2 + " ");
for (int i = 3; i <= n; i++) {
    int s = n1 + n2;
    System.out.print(s + " ");
    n1 = n2;
    n2 = s;
}`,
      },
    ],
  },
  {
    id: 'c9-nested-loops-patterns',
    classId: 'class-9',
    category: 'Theory Notes',
    title: 'Nested Loops, Labelled Loops & Pattern Printing',
    summary: 'Dependent vs independent nested loops, labelled break/continue, and step-by-step rules for symbol and number patterns.',
    sections: [
      {
        heading: 'How Nested Loops Execute',
        bullets: [
          'If an outer loop runs n times and an independent inner loop runs m times, the inner body executes n × m times.',
          'For every single iteration of the outer loop, the inner loop finishes all of its iterations from start to end.',
          'Dependent Nested Loop: The inner loop bounds or update depend on the outer loop control variable (e.g., j <= i).',
          'Independent Nested Loop: Both outer and inner loops run for fixed counts (e.g., rectangular R × C grids).',
        ],
      },
      {
        heading: 'Labelled Loops & Pattern Examples',
        paragraphs: [
          'Without a label, break or continue affects only the innermost loop. Adding a label (like outerloop:) lets you break or continue the outer loop directly from inside an inner loop.',
        ],
        codeTitle: 'Labelled Loop & Classic ICSE Patterns',
        code: `// 1. Labelled break (prints 1234 and exits both loops)
outerloop:
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= 5; j++) {
        if (j == 5) break outerloop;
        System.out.print(j);
    }
}

// 2. Alternating Symbol Pattern (* on odd positions, # on even positions)
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(j % 2 == 0 ? "# " : "* ");
    }
    System.out.println();
}

// 3. Number Triangle (One side constant 1, one side variable i)
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= i; j++) {
        System.out.print(j + " ");
    }
    System.out.println();
}`,
      },
    ],
  },

  // ==========================================
  // CLASS 10 (ICSE) — COMPUTER APPLICATIONS
  // ==========================================
  {
    id: 'c10-user-defined-methods',
    classId: 'class-10',
    category: 'Theory Notes',
    title: 'User-Defined Methods: Memory, Shadowing & Overloading',
    summary: 'Instance vs static variables, Heap vs MetaSpace, variable shadowing, return types, method signature, overloading, and call by value vs reference.',
    sections: [
      {
        heading: 'Variables, Memory Allocation & Access Rules',
        bullets: [
          'Instance Variables: Non-static class-level variables stored in Heap Memory inside each object. N objects get N separate copies.',
          'Class (Static) Variables: Declared with static and stored once in Class Memory (MetaSpace), shared across all objects.',
          'Local Variables: Declared inside a method or block; have no default value and exist only during method execution.',
          'Access Rule 1: Non-static methods can directly access both static and non-static members.',
          'Access Rule 2: Static methods can directly access only static members; accessing instance members requires an object reference.',
          'Reference Variable: In Apple obj = new Apple();, new allocates the object in Heap Memory and obj stores its reference.',
        ],
      },
      {
        heading: 'Variable Shadowing & Return Types',
        bullets: [
          'Variable shadowing happens when a local variable shares the same name as a class-level variable, hiding the class variable in that scope.',
          'Use this.varName to refer to the shadowed instance variable and ClassName.varName for a shadowed static variable.',
          'A void method returns nothing; a returning method must return a value compatible with its return type (wider return type is allowed implicitly; narrowing requires explicit casting).',
        ],
        codeTitle: 'Variable Shadowing & Method Overloading',
        code: `class Apple {
    int x = 10;         // Instance variable
    static int y = 10;  // Class (static) variable

    void display() {
        int x = 20; // Shadows instance variable
        int y = 20; // Shadows static variable
        System.out.println(x);       // 20 (local)
        System.out.println(this.x);  // 10 (instance)
        System.out.println(Apple.y); // 10 (static)
    }

    // Method Overloading (Compile-time Polymorphism)
    void sum(int a)            { System.out.println(a + 5); }
    void sum(int a, int b)     { System.out.println(a + b); }
    void sum(int a, double b)  { System.out.println(a + b); }
    void sum(double b, int a)  { System.out.println(a + b); }
}`,
      },
      {
        heading: 'Key Exam Definitions',
        table: {
          headers: ['Concept', 'ICSE Definition & Rules'],
          rows: [
            ['Method Signature', 'Method name + parameter list (types & order). Return type is NOT part of the signature.'],
            ['Formal vs Actual Parameters', 'Formal parameters are declared in the method header; Actual parameters are the values passed during the call.'],
            ['Call by Value', 'Passes a copy of primitive data; changes to formal parameters do not affect actual parameters.'],
            ['Call by Reference', 'Passes an object reference; modifying object fields inside the method reflects on the original object.'],
            ['Pure vs Impure Function', 'Pure functions do not alter object state or cause side effects; Impure functions modify object state.'],
          ],
        },
      },
    ],
  },
  {
    id: 'c10-constructors',
    classId: 'class-10',
    category: 'Theory Notes',
    title: 'Constructors in Java — Complete ICSE Guide',
    summary: 'Naming rules, default/parameterized/copy constructors, overloading, default access specifiers, and constructor vs method.',
    sections: [
      {
        heading: 'Core Rules of Constructors',
        bullets: [
          'A constructor is a special member used to initialize non-static data members of an object.',
          'It must have the exact same name as the class and has NO return type — not even void.',
          'It is called automatically when an object is created with the new keyword; it cannot be invoked directly like a normal method.',
          'Constructors cannot be static and do not initialize static members.',
          'If no constructor is defined, Java provides a default no-argument constructor. Once you define any constructor, Java stops generating the default one.',
          'Default access specifier of a compiler-generated constructor matches the class access specifier.',
        ],
      },
      {
        heading: 'Types of Constructors',
        bullets: [
          'Default Constructor: Compiler-provided no-argument constructor initializing fields to default values (0, 0.0, false, null).',
          'Non-Parameterized (No-Arg) Constructor: User-defined constructor with empty parentheses.',
          'Parameterized Constructor: Accepts arguments to initialize instance variables with custom values.',
          'Copy Constructor: User-defined constructor taking another object of the same class to copy its field values.',
          'Constructor Overloading: Defining multiple constructors in the same class with different parameter lists.',
        ],
      },
      {
        heading: 'Constructor vs Method',
        table: {
          headers: ['Feature', 'Constructor', 'Method'],
          rows: [
            ['Name', 'Must match the class name', 'Any valid identifier'],
            ['Return Type', 'None (not even void)', 'Must specify a return type or void'],
            ['Invocation', 'Invoked automatically via new', 'Called explicitly using object or class name'],
            ['Purpose', 'Initializes object state', 'Defines object behavior / logic'],
          ],
        },
      },
    ],
  },
  {
    id: 'c10-encapsulation-scope',
    classId: 'class-10',
    category: 'Theory Notes',
    title: 'Encapsulation, Access Specifiers & Variable Scope',
    summary: 'Visibility comparison of public, protected, default, and private specifiers alongside local, block, instance, and static variable scopes.',
    sections: [
      {
        heading: 'Access Specifiers in Java',
        table: {
          headers: ['Specifier', 'Visibility & Access Scope'],
          rows: [
            ['public', 'Accessible from any class in any package (widest visibility).'],
            ['protected', 'Accessible within the same package and in subclasses (even in different packages).'],
            ['default (no modifier)', 'Package-private; accessible only within classes in the same package.'],
            ['private', 'Accessible only within the same class (most restricted; not directly inherited).'],
          ],
        },
      },
      {
        heading: 'Four Variable Scopes',
        table: {
          headers: ['Scope Type', 'Where Declared', 'Lifetime & Default Value'],
          rows: [
            ['Local Scope', 'Inside a method or constructor', 'Exists only during method call; NO default value.'],
            ['Block Scope', 'Inside { } such as loops or if blocks', 'Exists only while block runs; NO default value.'],
            ['Instance Scope', 'Class level without static', 'Exists as long as object exists; gets default value (0 / null / false).'],
            ['Static (Class) Scope', 'Class level with static', 'Exists for entire program run; shared across objects; gets default value.'],
          ],
        },
      },
    ],
  },
  {
    id: 'c10-arrays-1d',
    classId: 'class-10',
    category: 'Theory Notes',
    title: '1D Arrays: Indexing, Searching, Sorting & Deduplication',
    summary: 'Array properties, ArrayIndexOutOfBoundsException, and complete ICSE Java code for Linear Search, Binary Search, Selection Sort, Bubble Sort, and Duplicate Removal.',
    sections: [
      {
        heading: '1D Array Essentials',
        bullets: [
          'For an array of size n, valid indices run from 0 to n - 1. Accessing negative indices or indices >= n throws ArrayIndexOutOfBoundsException.',
          'arrayName.length (property) returns array size; str.length() (method) returns String length.',
          'a[1 + 2] accesses index 3, whereas a[1] + a[2] adds the elements at indices 1 and 2.',
          'Physical size in bytes = number of elements × size of data type (e.g., 5 doubles = 5 × 8 = 40 bytes).',
          'Binary Search is faster than Linear Search (halves search space each step) but works ONLY on sorted arrays.',
        ],
      },
      {
        heading: 'Searching Algorithms (Linear & Binary Search)',
        codeTitle: 'Linear Search & Binary Search (Ascending int Array)',
        code: `// Linear Search
int found = 0;
for (int i = 0; i < a.length; i++) {
    if (a[i] == search) {
        System.out.println("Found at index " + i);
        found = 1;
        break;
    }
}
if (found == 0) System.out.println("Not Found");

// Binary Search (Array must be sorted in ascending order)
int first = 0, last = a.length - 1, pos = -1;
while (first <= last) {
    int mid = (first + last) / 2;
    if (a[mid] == n) {
        pos = mid;
        break;
    } else if (n > a[mid]) {
        first = mid + 1;
    } else {
        last = mid - 1;
    }
}
System.out.println(pos != -1 ? "Found at index " + pos : "Not Found");`,
      },
      {
        heading: 'Sorting & Duplicate Removal Algorithms',
        codeTitle: 'Selection Sort, Bubble Sort & Duplicate Removal (Ascending)',
        code: `// 1. Selection Sort (for Strings, use a[j].compareTo(a[m]) < 0)
for (int i = 0; i < a.length - 1; i++) {
    int m = i;
    for (int j = i + 1; j < a.length; j++) {
        if (a[j] < a[m]) m = j;
    }
    int temp = a[m];
    a[m] = a[i];
    a[i] = temp;
}

// 2. Bubble Sort (for Strings, use a[j + 1].compareTo(a[j]) < 0)
for (int i = 0; i < a.length - 1; i++) {
    for (int j = 0; j < a.length - 1 - i; j++) {
        if (a[j + 1] < a[j]) {
            int temp = a[j + 1];
            a[j + 1] = a[j];
            a[j] = temp;
        }
    }
}

// 3. Duplicate Removal (after sorting array arr[])
int[] b = new int[arr.length];
int x = 0;
for (int i = 0; i < arr.length - 1; i++) {
    if (arr[i] != arr[i + 1]) {
        b[x++] = arr[i];
    }
}
b[x] = arr[arr.length - 1];
for (int i = 0; i <= x; i++) {
    System.out.println(b[i]);
}`,
      },
    ],
  },
  {
    id: 'c10-arrays-2d',
    classId: 'class-10',
    category: 'Theory Notes',
    title: '2D Arrays (Matrices): Core Operations & Practice',
    summary: 'Rows, columns, diagonals, boundary and corner conditions, matrix transpose, sums, min/max, and 20 practice matrix problems.',
    sections: [
      {
        heading: '2D Array Index Conditions (n × n Matrix)',
        table: {
          headers: ['Matrix Region', 'Condition / Property'],
          rows: [
            ['Number of Rows / Columns', 'a.length (rows),  a[i].length (columns in row i)'],
            ['Primary (Left) Diagonal', 'i == j'],
            ['Secondary (Right) Diagonal', 'i + j == n - 1'],
            ['Boundary Elements', 'i == 0 || j == 0 || i == n - 1 || j == n - 1'],
            ['Corner Elements', '(i == 0 && j == 0) || (i == 0 && j == n - 1) || (i == n - 1 && j == 0) || (i == n - 1 && j == n - 1)'],
          ],
        },
      },
      {
        heading: 'Essential Matrix Code Templates',
        codeTitle: 'Transpose, Diagonals, Row/Column Sums & Min/Max',
        code: `// 1. Transpose of an n x n matrix
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        at[j][i] = a[i][j];
    }
}

// 2. Sum of each row & column (square matrix)
for (int i = 0; i < n; i++) {
    int sor = 0, soc = 0;
    for (int j = 0; j < n; j++) {
        sor += a[i][j];
        soc += a[j][i];
    }
    System.out.println("Row " + i + " sum = " + sor + ", Col " + i + " sum = " + soc);
}

// 3. Sum of both diagonals & Min/Max
int sld = 0, srd = 0;
int min = Integer.MAX_VALUE, max = Integer.MIN_VALUE;
for (int i = 0; i < n; i++) {
    for (int j = 0; j < n; j++) {
        if (i == j) sld += a[i][j];
        if (i + j == n - 1) srd += a[i][j];
        if (a[i][j] > max) max = a[i][j];
        if (a[i][j] < min) min = a[i][j];
    }
}`,
      },
      {
        heading: 'Top Matrix Practice Questions',
        bullets: [
          'Check if a square matrix is Symmetric (A == A^T), Skew-Symmetric (A^T == -A), Identity, Diagonal, or a Magic Square.',
          'Check if an R × C matrix is a Sparse Matrix (number of 0s > number of non-zero elements).',
          'Find the mirror matrix of an initialized 3 × 3 matrix, swap first and last rows, or sort all elements of a matrix in ascending order.',
          'Compare the sum of upper vs lower elements across the primary and secondary diagonals.',
          'Count and print all prime numbers present in an R × C matrix, and display the row index with the maximum sum.',
        ],
      },
    ],
  },
  {
    id: 'c10-strings-wrappers',
    classId: 'class-10',
    category: 'Theory Notes',
    title: 'String Handling & Wrapper Classes',
    summary: 'Complete Java String library methods, Word Extraction template, Autoboxing/Unboxing, Character methods, and String-to-number parsing.',
    sections: [
      {
        heading: 'Essential Java String Methods',
        table: {
          headers: ['Method', 'Purpose & Return Type'],
          rows: [
            ['length() / trim() / isEmpty()', 'Returns int length / removes leading & trailing spaces / checks if length is 0'],
            ['charAt(int i)', 'Returns char at index i'],
            ['indexOf(char) / lastIndexOf(char)', 'Returns int index of first / last occurrence (-1 if not found)'],
            ['substring(int start) / substring(s, e)', 'Extracts substring from s to end, or from s (inclusive) to e (exclusive)'],
            ['equals(s) / equalsIgnoreCase(s)', 'Returns boolean checking exact / case-insensitive equality'],
            ['compareTo(s) / compareToIgnoreCase(s)', 'Returns int lexicographical ASCII difference (0 if equal)'],
            ['startsWith(s) / endsWith(s)', 'Returns boolean checking prefix or suffix'],
            ['concat(s) / replace(c1, c2) / toUpperCase() / toLowerCase()', 'Returns a new modified String (Strings are immutable)'],
          ],
        },
      },
      {
        heading: 'Wrapper Classes, Autoboxing & Parsing',
        bullets: [
          'Autoboxing: Automatic conversion of a primitive value into its Wrapper object (e.g., Integer ob = 20;).',
          'Unboxing: Automatic conversion of a Wrapper object back into its primitive type (e.g., int a = ob;).',
          'Character Methods: Character.isLetter(ch), isDigit(ch), isLetterOrDigit(ch), isWhitespace(ch), isUpperCase(ch), isLowerCase(ch), toUpperCase(ch), toLowerCase(ch).',
          'String to Number: Integer.parseInt("10"), Double.parseDouble("15.06"), Integer.valueOf("10").',
          'Number to String: Integer.toString(10), Double.toString(13.12), String.valueOf(123).',
        ],
      },
      {
        heading: 'Word Extraction & Number Logic Templates',
        codeTitle: 'Word Extraction in Java & Digit Extraction',
        code: `// 1. Word Extraction from a Sentence
String s = sc.nextLine().trim() + " ";
String w = "";
for (int i = 0; i < s.length(); i++) {
    char ch = s.charAt(i);
    if (!Character.isWhitespace(ch)) {
        w += ch;
    } else if (!w.isEmpty()) {
        System.out.println(w);
        w = "";
    }
}

// 2. Digit Extraction (for Palindrome, Armstrong, Niven, Spy numbers)
while (n > 0) {
    int d = n % 10; // Extract last digit
    // Process digit d here
    n /= 10;        // Remove last digit
}`,
      },
    ],
  },

  // ==========================================
  // CLASS 11 (ISC) — COMPUTER SCIENCE
  // ==========================================
  {
    id: 'c11-trends-and-ethics',
    classId: 'class-11',
    category: 'Theory Notes',
    title: 'Trends in Computing (AI, ML, ANN) & Ethical Issues',
    summary: 'Artificial Intelligence, Supervised/Unsupervised/Reinforcement Learning, Artificial Neural Networks, IPR, Data Protection, GDPR, and Spam.',
    sections: [
      {
        heading: 'Artificial Intelligence & Machine Learning Paradigms',
        paragraphs: [
          'Artificial Intelligence (AI) builds systems capable of reasoning, learning, perception, and decision-making. Machine Learning (ML) is a subset of AI where models learn patterns directly from data instead of relying on hard-coded rules.',
        ],
        table: {
          headers: ['Feature', 'Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning'],
          rows: [
            ['Training Data', 'Labeled input–output pairs', 'Unlabeled raw data', 'Generated via environment interaction'],
            ['Primary Goal', 'Predict outcomes (Classification / Regression)', 'Discover hidden clusters or associations', 'Learn policy to maximize cumulative reward'],
            ['Feedback', 'Direct comparison against known labels', 'No external feedback', 'Delayed rewards or penalties'],
            ['Examples', 'Spam filter, house price prediction', 'Customer segmentation, anomaly detection', 'Robotics, Chess/Go AI, self-driving cars'],
          ],
        },
      },
      {
        heading: 'Artificial Neural Networks (ANN)',
        bullets: [
          'Single Artificial Neuron: Multiplies each input by a learned weight, sums them with a bias, and passes the result through an activation function.',
          'Input Layer: Receives raw numerical features (e.g., pixel intensities or sensor values).',
          'Hidden Layer(s): Extract intermediate patterns via weighted connections.',
          'Output Layer: Produces the final predicted class or value.',
        ],
      },
      {
        heading: 'Computing Ethics, IPR & Data Protection',
        bullets: [
          'Key Ethical Concerns: User privacy, data misuse, the digital divide (unequal access to technology), and algorithmic bias.',
          'Trademark: Protects brand symbols, names, or logos to prevent consumer confusion.',
          'Copyright: Protects original creative works (books, music, software code).',
          'Patent: Grants exclusive rights to inventors to produce, use, or sell an invention.',
          'Data Protection: Safeguarded via encryption, strong passwords, 2FA, cookie controls, and regulations like GDPR (which replaced the UK Data Protection Act 1998 alongside DPA 2018).',
          'Spam: Unsolicited bulk messages that waste resources and spread phishing/malware — mitigated using spam filters, blocking senders, and reporting spam.',
        ],
      },
    ],
  },
  {
    id: 'c11-number-systems-ieee754',
    classId: 'class-11',
    category: 'Practice Set',
    title: 'Number Systems, Complements & IEEE 754 Exercises',
    summary: '42 structured conversion and arithmetic exercises covering Binary, Octal, Hexadecimal, 1s/2s Complement, and IEEE 754 Floating-Point.',
    sections: [
      {
        heading: 'Base Conversions (Integer & Floating-Point)',
        bullets: [
          'Binary → Decimal: (101101)₂, (111010)₂, (1101.101)₂, (101.011)₂.',
          'Octal → Decimal: (157)₈, (314)₈, (25.31)₈, (76.45)₈.',
          'Hexadecimal → Decimal: (2F)₁₆, (A3)₁₆, (A.B)₁₆, (1F.8)₁₆.',
          'Decimal → Binary / Octal / Hex: (45)₁₀, (98)₁₀, (12.625)₁₀, (45.75)₁₀, (255)₁₀, (450)₁₀, (26.625)₁₀.',
          'Cross-Base Conversions (3-bit grouping for Octal, 4-bit grouping for Hex): Convert between (157)₈, (2F)₁₆, (1101.101)₂, (25.31)₈, and (A.B)₁₆.',
        ],
      },
      {
        heading: 'Binary Arithmetic, Complements & IEEE 754',
        bullets: [
          'Binary Operations: (1011)₂ + (1101)₂, (1101)₂ − (1001)₂, (101)₂ × (11)₂, (10110)₂ ÷ (10)₂.',
          '1s Complement Subtraction: (1001)₂ − (1101)₂ and (1111)₂ − (1010)₂.',
          '2s Complement Subtraction: (1001)₂ − (0110)₂ and (1110)₂ − (1011)₂.',
          'Octal & Hex Arithmetic: (745)₈ + (134)₈, (543)₈ − (267)₈, (1A3)₁₆ + (2F)₁₆, (2B4)₁₆ − (1A9)₁₆.',
          'IEEE 754 Representations: Convert (1.1011)₂ and (101.101)₂ to Half (16-bit), Single (32-bit), and Double (64-bit) precision; practice subnormal numbers like (0.000110)₂ and special cases (Zero, Infinity, NaN).',
        ],
      },
    ],
  },

  // ==========================================
  // CLASS 12 (ISC) — COMPUTER SCIENCE
  // ==========================================
  {
    id: 'c12-inheritance-access',
    classId: 'class-12',
    category: 'Theory Notes',
    title: 'Inheritance, Types & Visibility Rules in Java',
    summary: 'Single, multilevel, hierarchical, hybrid, and multiple inheritance, the diamond problem, and member visibility across subclasses.',
    sections: [
      {
        heading: 'Types of Inheritance',
        bullets: [
          'Single Inheritance: One child class inherits directly from one parent class.',
          'Multilevel Inheritance: A chain of inheritance (Grandparent → Parent → Child).',
          'Hierarchical Inheritance: Multiple child classes inherit from a single parent class.',
          'Hybrid Inheritance: Combination of two or more inheritance types.',
          'Multiple Inheritance: A child class inherits from more than one parent class. Java does NOT support multiple inheritance with classes (to avoid ambiguity like the Diamond Problem), but achieves it through Interfaces.',
        ],
      },
      {
        heading: 'Visibility in Subclasses',
        table: {
          headers: ['Parent Member Specifier', 'Same Package Subclass', 'Different Package Subclass'],
          rows: [
            ['public', 'Inherited & accessible', 'Inherited & accessible'],
            ['protected', 'Inherited & accessible', 'Inherited & accessible'],
            ['default (no modifier)', 'Inherited & accessible', 'Not inherited'],
            ['private', 'Not inherited (access indirectly via public/protected methods)', 'Not inherited'],
          ],
        },
      },
    ],
  },
  {
    id: 'c12-array-address-calculation',
    classId: 'class-12',
    category: 'Practice Set',
    title: '2D Array Memory Address Calculation (Row & Column Major)',
    summary: 'ISC Class 12 formulas and 15 practice problems for Row Major Order and Column Major Order memory addressing.',
    sections: [
      {
        heading: 'Memory Address Formulas',
        paragraphs: [
          'For a 2D array A[Lr..Ur][Lc..Uc] with Base Address B, element size W bytes, total rows R = Ur - Lr + 1, and total columns C = Uc - Lc + 1:',
        ],
        bullets: [
          'Row Major Order: Address(A[i][j]) = B + W × [ C × (i - Lr) + (j - Lc) ]',
          'Column Major Order: Address(A[i][j]) = B + W × [ (i - Lr) + R × (j - Lc) ]',
        ],
      },
      {
        heading: 'Practice Problem Set (ISC Board Style)',
        bullets: [
          'Q1 (Row Major): ARR[-5..15, 10..20], W = 2 bytes, B = 2500. Find address of ARR[10][15].',
          'Q2 (Column Major): M[-6..10, 4..15], W = 4 bytes, B = 1025. Find address of M[4][8].',
          'Q3 (Row Major): MAT[10][15], W = 2 bytes, Address(MAT[1][2]) = 2215. Find address of MAT[3][7].',
          'Q4 (Column Major): A[m][m], W = 4 bytes, Address(A[1][1]) = 1500, Address(A[4][5]) = 1608. Determine the order m of the matrix.',
          'Q5 (Row Major — Find Base): AR[-4..6, -2..12], W = 2 bytes, Address(AR[2][3]) = 4142. Find the base address.',
          'Q6 (Column Major): Character array B[7][6], W = 2 bytes, B(0,0) = 1046. Calculate address of B[2][3].',
        ],
      },
    ],
  },
  {
    id: 'c12-time-complexity',
    classId: 'class-12',
    category: 'Practice Set',
    title: 'Computational Complexity & Big-O Loop Analysis',
    summary: 'Quick Big-O rules and loop patterns for ISC Class 12 and Degree algorithms (linear, logarithmic, quadratic, and root complexities).',
    sections: [
      {
        heading: 'Common Loop Growth Rates',
        table: {
          headers: ['Loop Pattern', 'Time Complexity'],
          rows: [
            ['for (int i = 5; i <= n; i += 3)', 'O(n)'],
            ['for (int i = 1; i <= n; i *= 3)  or  i /= 2', 'O(log n)'],
            ['for (int i = 1; i * i <= n; i++)', 'O(√n)'],
            ['for (int i = 1; i * i * i <= n; i++)', 'O(n^(1/3))'],
            ['Outer O(n) + Inner O(log n) nested', 'O(n log n)'],
            ['Sequential loops: O(n) followed by O(log n)', 'O(n)  (dominant term wins)'],
          ],
        },
      },
      {
        heading: 'Practice Loops — Find the Big-O Complexity',
        codeTitle: 'Selected Questions from Time Complexity Sheet',
        code: `// Q1: Nested linear + logarithmic -> O(n log n)
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= n; j = j * 2) {
        System.out.println(i + " " + j);
    }
}

// Q2: Triple nested (n * n * log n) -> O(n^2 log n)
for (int i = 1; i <= n; i++) {
    for (int j = 1; j <= n; j++) {
        for (int k = 1; k <= n; k = k * 2) {
            System.out.println(i + j + k);
        }
    }
}

// Q3: Cube-root outer + linear inner -> O(n^(4/3))
for (int i = 1; i * i * i <= n; i++) {
    for (int j = 1; j <= n; j++) {
        System.out.println(i + j);
    }
}`,
      },
    ],
  },

  // ==========================================
  // DEGREE / CS — B.TECH, BCA, MCA, B.SC CS
  // ==========================================
  {
    id: 'degree-sql-queries',
    classId: 'degree',
    category: 'Practice Set',
    title: '30 SQL Fetching Questions (Variety-Based)',
    summary: 'Progressive DBMS SQL query set covering SELECT, WHERE, GROUP BY Aggregates, JOINs, Subqueries, and Correlated Subqueries.',
    sections: [
      {
        heading: 'Simple, Conditional & Aggregate Queries (Q1–Q15)',
        bullets: [
          'Simple: Display all employees; display all departments; show employee names and salaries only; employees earning > 50,000; departments in Delhi.',
          'Conditional: Employees aged > 30; joined after 2021; departments established before 2005; designation = "Developer"; working in department 102.',
          'Aggregates: Find total salary, average salary, maximum salary, employee count per department (GROUP BY), and department-wise average salary.',
        ],
      },
      {
        heading: 'JOINs, Subqueries & Correlated Subqueries (Q16–Q30)',
        bullets: [
          'JOINs: Display employee name with department name (NATURAL JOIN), employee name + designation + department location, all employees in "Computer Science", and employee names with department heads.',
          'Subqueries: Employees earning above overall average; employees earning max salary in their department; departments whose budget > total salaries paid; employees in the highest-budget department.',
          'Correlated Subqueries: Employees earning above their own department average; employees who joined earlier than any colleague in the same department; departments where every employee earns > 40,000.',
        ],
        codeTitle: 'Sample Reference Solutions (JOIN & Correlated Subquery)',
        code: `-- Department-wise average salary
SELECT dept_id, AVG(salary) AS avg_salary
FROM Employee
GROUP BY dept_id;

-- Employees earning more than their own department's average
SELECT e.emp_name, e.dept_id, e.salary
FROM Employee e
WHERE e.salary > (
    SELECT AVG(e2.salary)
    FROM Employee e2
    WHERE e2.dept_id = e.dept_id
);`,
      },
    ],
  },
];