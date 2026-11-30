export const operatorsInputMathTopic = {
  id: 'c9-operators-input-math',
  title: 'Operators, Input (Scanner), Math Library & Errors',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: OPERATORS IN JAVA, INCREMENT/DECREMENT & PRECEDENCE
    // =========================================================================
    {
      id: 'c9-op-types-precedence',
      title: '1. Operators in Java: Arithmetic, Relational, Logical, Unary & Precedence',
      readTime: '11 min read',
      blocks: [
        {
          heading: 'Classification of Operators by Operand Count',
          paragraphs: [
            'An operator is a symbol that performs a specific mathematical, relational, logical, or assignment operation on one or more values called operands.',
          ],
          table: {
            headers: ['Category', 'Operands', 'Java Operators'],
            rows: [
              ['Unary Operators', '1 operand', 'Unary +, Unary -, ++ (increment), -- (decrement), ! (logical NOT)'],
              ['Binary Operators', '2 operands', 'Arithmetic (+, -, *, /, %), Relational (>, <, >=, <=, ==, !=), Logical (&&, ||), Assignment (=, +=, -=, *=, /=, %=)'],
              ['Ternary Operator', '3 operands', 'Conditional operator: (condition) ? valueIfTrue : valueIfFalse'],
            ],
          },
        },
        {
          heading: '1. Arithmetic, Relational & Logical Operators',
          table: {
            headers: ['Group', 'Operators', 'Key Behaviour & Exam Rules'],
            rows: [
              ['Arithmetic', '+  -  *  /  %', '/ returns quotient (integer division drops decimals: 5 / 2 = 2, 1 / 2 = 0). % (modulo) returns remainder (5 % 10 = 5).'],
              ['Relational', '>  <  >=  <=  ==  !=', 'Always evaluate to boolean (true or false). Remember: == compares equality, whereas = assigns a value!'],
              ['Logical', '!  &&  ||', '! reverses boolean; && returns true ONLY if BOTH conditions are true; || returns true if AT LEAST ONE condition is true.'],
              ['Assignment / Shorthand', '=  +=  -=  *=  /=  %=', 'a += b means a = a + (b). Watch out: a *= 10 + b means a = a * (10 + b), NOT a * 10 + b!'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'High-Frequency Exam Trap: a = a * 10 + b  vs  a *= 10 + b',
            text: 'In "a = a * 10 + b", * executes before +, so it means (a * 10) + b.\nIn "a *= 10 + b", the entire right-hand expression evaluates FIRST, so it means a = a * (10 + b)! Example for a = 2, b = 3: first gives 23, second gives 26.',
          },
        },
        {
          heading: '2. Prefix vs Postfix Increment (++) & Decrement (--)',
          table: {
            headers: ['Form', 'Rule ("Change-Use" vs "Use-Change")', 'Example (if a = 10)'],
            rows: [
              ['Prefix (++a / --a)', 'Change FIRST, then use the updated value in the expression.', 'int b = ++a;  // a becomes 11 first, then b gets 11'],
              ['Postfix (a++ / a--)', 'Use the CURRENT value in the expression first, then change by 1.', 'int b = a++;  // b gets 10 first, then a becomes 11'],
            ],
          },
          codeTitle: 'Step-by-Step Dry Run of Prefix & Postfix Expressions',
          code: `// Example 1 (From Class Notes)
int a = 10, b = 5, c = 0;
c = a++ + ++a - --b;
// Trace: a++ uses 10 (a->11), ++a updates a->12 (uses 12), --b updates b->4 (uses 4)
// c = 10 + 12 - 4 = 18
System.out.println("a=" + a + ", b=" + b + ", c=" + c);

// Example 2 (Shorthand Compound Assignment)
int x = 2, y = 4, z = 5;
z -= --x + ++x + y % 5;
// Trace: z = 5 - (--x + ++x + y % 5)
// --x (x->1, uses 1), ++x (x->2, uses 2), y % 5 = 4 % 5 = 4
// z = 5 - (1 + 2 + 4) = 5 - 7 = -2
System.out.println("x=" + x + ", y=" + y + ", z=" + z);`,
          output: `a=12, b=4, c=18
x=2, y=4, z=-2`,
        },
        {
          heading: '3. Java Operator Precedence & Associativity (Highest → Lowest)',
          paragraphs: [
            'Precedence determines which operator executes first (just like BODMAS in mathematics). Associativity decides the direction (Left-to-Right or Right-to-Left) when two operators have the same precedence.',
          ],
          table: {
            headers: ['Priority', 'Operator Group', 'Symbols', 'Associativity'],
            rows: [
              ['1 (Highest)', 'Parentheses / Member / Array', '( )   .   [ ]', 'Left to Right'],
              ['2', 'Unary & Type Cast', '++  --  +  -  !  (type)', 'Right to Left'],
              ['3', 'Multiplicative Arithmetic', '*   /   %', 'Left to Right'],
              ['4', 'Additive Arithmetic & Concatenation', '+   -', 'Left to Right'],
              ['5', 'Relational Comparison', '<   <=   >   >=', 'Left to Right'],
              ['6', 'Equality Comparison', '==   !=', 'Left to Right'],
              ['7', 'Logical AND', '&&', 'Left to Right'],
              ['8', 'Logical OR', '||', 'Left to Right'],
              ['9', 'Ternary (Conditional)', '? :', 'Right to Left'],
              ['10 (Lowest)', 'Assignment & Shorthand', '=   +=   -=   *=   /=   %=', 'Right to Left'],
            ],
          },
          bullets: [
            'Quick Arithmetic Precedence: * , / , % (equal priority, left-to-right) → then + , -.',
            'Quick Logical Precedence: ! (NOT) → then && (AND) → then || (OR).',
            'Short-Circuit Evaluation: In (cond1 && cond2), if cond1 is false, Java skips cond2. In (cond1 || cond2), if cond1 is true, Java skips cond2.',
          ],
        },
        {
          heading: '4. Two Fundamental Integer Properties (Division & Modulo)',
          bullets: [
            'Integer Division Property: a / b = 0 for all integers a, b where 0 <= a < b (e.g., 1 / 2 = 0, 3 / 6 = 0).',
            'Modulo Property: a % b = a for all integers a, b where 0 <= a < b (e.g., 5 % 10 = 5, 4 % 8 = 4, 9 % 63 = 9).',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: WRITING CONDITIONS, DIVISIBILITY & MODULAR ARITHMETIC
    // =========================================================================
    {
      id: 'c9-op-conditions-modular',
      title: '2. Writing Conditions, Divisibility Checks & Basic Modular Arithmetic',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'Relational Conditions (Single Checks)',
          paragraphs: [
            'Conditions are boolean expressions that evaluate to either true or false. They are built using relational, logical, and arithmetic operators and are used inside if-else statements, ternary expressions, and loops.',
          ],
          table: {
            headers: ['English Statement', 'Java Condition'],
            rows: [
              ['A is greater than B / greater than 5', 'A > B   |   A > 5'],
              ['A is smaller than B / less than 1', 'A < B   |   B < 1'],
              ['A and B are equal / C equals 2', 'A == B   |   C == 2'],
              ['A and B are unequal / k is not equal to 3', 'A != B   |   k != 3'],
              ['n is greater than or equal to 10', 'n >= 10'],
              ['p is smaller than or equal to k', 'p <= k'],
              ['Sum of a and b equals 10', 'a + b == 10'],
            ],
          },
        },
        {
          heading: 'Compound Conditions (Using Logical Operators &&, ||, !)',
          table: {
            headers: ['Requirement', 'Java Condition'],
            rows: [
              ['N is between 10 and 20 (excluding 10 and 20)', 'N > 10 && N < 20'],
              ['N is between 10 and 20 (including 10 and 20)', 'N >= 10 && N <= 20'],
              ['N is exactly 10 or 20', 'N == 10 || N == 20'],
              ['N is neither 10 nor 20', 'N != 10 && N != 20'],
              ['N is anything EXCEPT between 10 and 20 (inclusive)', '!(N >= 10 && N <= 20)   OR   N < 10 || N > 20'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'De Morgan’s Law Trap!',
            text: 'Never write "N < 10 && N > 20" for outside the range 10..20 — no number can be smaller than 10 AND greater than 20 at the same time! Negating (N >= 10 && N <= 20) flips && into ||, giving "N < 10 || N > 20".',
          },
        },
        {
          heading: 'Divisibility, Multiples & Last-Digit Checks (Using %)',
          paragraphs: [
            'A number A is divisible by B (equivalently, A is a multiple of B) if dividing A by B leaves remainder 0: A % B == 0.',
            'To extract the last digit of any positive integer N, divide by 10 and take the remainder: int last = N % 10; (e.g., 12 % 10 = 2, 100 % 10 = 0, 123 % 10 = 3).',
          ],
          table: {
            headers: ['Check / Operation', 'Java Expression'],
            rows: [
              ['A is divisible by 2 (Even check)', 'A % 2 == 0'],
              ['A is NOT divisible by 2 (Odd check)', 'A % 2 != 0'],
              ['N is divisible by 5  /  multiple of 3', 'N % 5 == 0   |   N % 3 == 0'],
              ['N is divisible by i  /  A is divisible by B', 'N % i == 0   |   A % B == 0'],
              ['N ends with 5  /  ends with 7  /  ends with P', 'N % 10 == 5   |   N % 10 == 7   |   N % 10 == P'],
              ['N is a multiple of 3 AND ends with 1', 'N % 3 == 0 && N % 10 == 1'],
            ],
          },
        },
        {
          heading: 'Basic Modular Arithmetic Formulas (Extracting & Removing k Digits)',
          paragraphs: [
            'For any positive integer n having c total digits:',
          ],
          table: {
            headers: ['Goal', 'Formula', 'Example (n = 54321, c = 5)'],
            rows: [
              ['Get last k digits of n', 'n % (int) Math.pow(10, k)', 'Last 2 digits: 54321 % 100 = 21'],
              ['Remove last k digits of n', 'n / (int) Math.pow(10, k)', 'Remove last 2 digits: 54321 / 100 = 543'],
              ['Get first k digits of n', 'n / (int) Math.pow(10, c - k)', 'First 2 digits: 54321 / 1000 = 54'],
              ['Get middle digit of a 5-digit number', '(n / 100) % 10', '(54321 / 100) % 10 = 543 % 10 = 3'],
            ],
          },
        },
        {
          heading: 'Intro to the Ternary Operator (?:)',
          codeTitle: 'Ternary Syntax & Examples',
          code: `// Syntax: variable = (condition) ? valueIfTrue : valueIfFalse;

double k = (5 < 4) ? 1 : 0;          // 5 < 4 is false -> k = 0.0
double m = (5 > 4) ? 1 : 0;          // 5 > 4 is true  -> m = 1.0
String s = (7 > 2) ? "HI" : "Hello"; // 7 > 2 is true  -> s = "HI"
int p    = (2 == 4) ? 5 : 25;        // 2 == 4 is false -> p = 25

// Converting simple if-else to ternary:
// if (a > b) p = 1; else p = 2;
int res = (a > b) ? 1 : 2;

// Chained ternary — Greatest of 3 numbers (with logical &&):
int max1 = (a > b && a > c) ? a : (b > c) ? b : c;

// Nested ternary — Greatest of 3 numbers WITHOUT logical operators (Test 1 SAQ 14):
int max2 = (a > b) ? ((a > c) ? a : c) : ((b > c) ? b : c);`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: INPUT USING SCANNER CLASS & COMMENTS IN JAVA
    // =========================================================================
    {
      id: 'c9-input-scanner-comments',
      title: '3. Input Using Scanner Class & Comments in Java',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'Importing & Instantiating the Scanner Class',
          paragraphs: [
            'To accept keyboard input from the user at runtime, Java provides the Scanner class located inside the java.util package. Because java.util is NOT imported automatically (unlike java.lang), you must import it at the very top of your program using the import keyword.',
            'All input methods of Scanner are non-static, which means you MUST create an object of the Scanner class first and access its methods through a reference variable (commonly named sc).',
          ],
          bullets: [
            'Single-class import: import java.util.Scanner;',
            'Wildcard import (all classes in java.util): import java.util.*;',
            'General Object Creation Syntax: ClassName referenceName = new ConstructorName(args);  (Constructor name always matches class name.)',
            'Scanner Object Creation: Scanner sc = new Scanner(System.in);  — allocates a Scanner object reading from the keyboard stream (System.in) and links it to the reference variable sc.',
          ],
          codeTitle: 'How the Scanner Object Looks in Memory',
          code: `Reference Variable       Heap Memory (Scanner Object)
                          +----------------------------------------+
   sc  -----------------> |  nextByte()   nextShort()   nextInt()  |
                          |  nextLong()   nextFloat()   nextDouble()|
                          |  next()       nextLine()               |
                          +----------------------------------------+`,
        },
        {
          heading: 'All Scanner Input Methods (Complete ICSE Reference)',
          table: {
            headers: ['Target Data Type', 'Scanner Method Call', 'Example Statement'],
            rows: [
              ['byte', 'sc.nextByte()', 'byte b = sc.nextByte();'],
              ['short', 'sc.nextShort()', 'short s = sc.nextShort();'],
              ['int', 'sc.nextInt()', 'int a = sc.nextInt();'],
              ['long', 'sc.nextLong()', 'long phone = sc.nextLong();'],
              ['float', 'sc.nextFloat()', 'float f = sc.nextFloat();'],
              ['double', 'sc.nextDouble()', 'double d = sc.nextDouble();'],
              ['String (Single Word)', 'sc.next()', 'String word = sc.next();  // stops at first space'],
              ['String (Full Line / Sentence)', 'sc.nextLine()', 'String line = sc.nextLine();  // reads spaces too'],
              ['char (Single Character)', 'sc.next().charAt(0)', 'char ch = sc.next().charAt(0);'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Classic Scanner Bug: nextLine() After nextInt() / nextDouble()',
            text: 'When you call sc.nextInt() and press Enter, nextInt() reads ONLY the digits and leaves the newline character (\\n) sitting in the input buffer. If you immediately call sc.nextLine(), it reads that leftover blank newline and skips your input! Fix: Always place an extra "sc.nextLine();" right after nextInt() / nextDouble() before reading a full sentence.',
          },
        },
        {
          heading: 'Complete Example Program Using Scanner',
          codeTitle: 'SumOfNumbers.java (From Class Notes)',
          code: `import java.util.Scanner; // Importing Scanner class from java.util package

class SumOfNumbers {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in); // Creating object of Scanner class

        System.out.println("Enter two numbers:");
        int a = sc.nextInt(); // Taking inputs through reference variable sc
        int b = sc.nextInt();

        int s = a + b;
        System.out.println("Result: " + s);
    }
}`,
        },
        {
          heading: 'Comments in Java (All Three Types)',
          paragraphs: [
            'Comments are non-executable explanatory notes written inside source code to make programs easier to read and maintain. The Java compiler completely ignores comments when generating bytecode.',
          ],
          table: {
            headers: ['Comment Type', 'Syntax', 'Example'],
            rows: [
              ['Single-Line Comment', '// ...', '// Calculates the area of a circle'],
              ['Multi-Line (Block) Comment', '/* ... */', '/* This block spans\n   multiple lines */'],
              ['Documentation (Javadoc) Comment', '/** ... */', '/** Generates HTML API documentation */'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: MATHEMATICAL LIBRARY METHODS (MATH CLASS & MATH.RANDOM)
    // =========================================================================
    {
      id: 'c9-math-library',
      title: '4. Math Library Functions, Constants & Math.random() Range Formula',
      readTime: '12 min read',
      blocks: [
        {
          heading: 'About the java.lang.Math Class',
          bullets: [
            'Package: Belongs to java.lang, which is imported automatically by default — NO import statement needed.',
            'Static Methods: ALL methods in Math are static, so you NEVER create a Math object — call them directly with the class name (e.g., Math.sqrt(49)).',
            'Return Type Warning: Almost all Math methods return double. Storing a double result directly into an int or float variable causes a compile-time lossy conversion error unless you explicitly cast it.',
          ],
        },
        {
          heading: 'Complete ICSE Math Library Functions Table (12 Functions + 2 Constants)',
          table: {
            headers: ['Operation', 'Function', 'Return Type', 'Examples & Exact Results'],
            rows: [
              ['Square Root (√n)', 'Math.sqrt(n)', 'double', 'Math.sqrt(49) → 7.0  |  Math.sqrt(-9) → NaN'],
              ['Cube Root (∛n)', 'Math.cbrt(n)', 'double', 'Math.cbrt(125) → 5.0  |  Math.cbrt(-27) → -3.0'],
              ['Power (b^e)', 'Math.pow(b, e)', 'double', 'Math.pow(5, 2) → 25.0  |  Math.pow(25, 1.0/2.0) → 5.0'],
              ['Maximum of two', 'Math.max(a, b)', 'Same as larger arg type', 'Math.max(10, 5) → 10  |  Math.max(10.0, 5.0) → 10.0'],
              ['Minimum of two', 'Math.min(a, b)', 'Same as larger arg type', 'Math.min(10, 5) → 5  |  Math.min(3.5, 2.1) → 2.1'],
              ['Absolute Value |a|', 'Math.abs(a)', 'Same as argument type', 'Math.abs(-2.0) → 2.0  |  Math.abs(-7) → 7'],
              ['Round Off (nearest integer)', 'Math.round(r)', 'int (if float) / long (if double)', 'Math.round(4.7) → 5  |  Math.round(4.2) → 4  |  Math.round(4.5) → 5  |  Math.round(-4.5) → -4'],
              ['Ceiling (nearest higher int)', 'Math.ceil(a)', 'double', 'Math.ceil(2.3) → 3.0  |  Math.ceil(-2.3) → -2.0'],
              ['Floor (nearest lower int)', 'Math.floor(a)', 'double', 'Math.floor(4.8) → 4.0  |  Math.floor(-2.3) → -3.0'],
              ['rint (round to nearest; .5 → EVEN)', 'Math.rint(n)', 'double', 'Math.rint(4.7) → 5.0  |  Math.rint(4.5) → 4.0  |  Math.rint(5.5) → 6.0'],
              ['Exponent (e^n)', 'Math.exp(n)', 'double', 'Math.exp(5) → e⁵ ≈ 148.413'],
              ['Natural Log (logₑ a)', 'Math.log(a)', 'double', 'Math.log(Math.E) → 1.0'],
              ['Random Real Value', 'Math.random()', 'double', 'Returns x such that 0.0 <= x < 1.0 (1.0 excluded)'],
              ['Constants π and e', 'Math.PI  &  Math.E', 'double', 'Math.PI ≈ 3.14159265359  |  Math.E ≈ 2.71828182846'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Four Famous ICSE Math Class Traps!',
            text: '1) Math.pow(25, 1/2) evaluates 1/2 = 0 first → 25^0 = 1.0! Always write Math.pow(25, 1.0/2.0) = 5.0.\n2) Negative ceil & floor: On the number line, -2 is HIGHER than -2.3 and -3 is LOWER than -2.3! So Math.ceil(-2.3) = -2.0 and Math.floor(-2.3) = -3.0.\n3) Math.rint() vs Math.round(): At .5 midpoints, Math.round(4.5) returns long 5, whereas Math.rint(4.5) picks the EVEN side (double 4.0), and Math.rint(5.5) returns double 6.0.\n4) Math.sqrt(negative) does NOT crash — it returns double NaN (Not a Number)!',
          },
        },
        {
          heading: 'Nesting Math Methods & Converting Mathematical Expressions to Java',
          codeTitle: 'MathExpressions.java',
          code: `// 1. Nesting Math.max() for 3 numbers:
int maximum = Math.max(Math.max(a, b), c);

// 2. Discriminant √(b² - 4ac):
double d1 = Math.sqrt(b * b - 4 * a * c);
double d2 = Math.pow(b * b - 4 * a * c, 1.0 / 2.0);

// 3. √(x - b * k^10):
double e1 = Math.sqrt(x - b * Math.pow(k, 10));

// 4. (a^x) / |b|:
double e2 = Math.pow(a, x) / Math.abs(b);

// 5. |x - y| / √(a² - b²):
double e3 = Math.abs(x - y) / Math.sqrt(a * a - b * b);`,
        },
        {
          heading: 'Mastering Math.random() — Generating Random Integers in [min, max]',
          paragraphs: [
            'Math.random() generates a pseudo-random double value x in the half-open interval 0.0 <= x < 1.0 (0.0 is possible, 1.0 is NEVER reached).',
            'To generate a random integer between min and max (BOTH inclusive), memorize this universal formula:',
          ],
          codeTitle: 'Universal Random Integer Formula & Common Exam Questions',
          code: `// Universal Formula for [min, max] inclusive:
// int x = (int)(Math.random() * (max - min + 1)) + min;

// 1. Dice roll (1 to 6 inclusive):
int dice = (int) (Math.random() * 6) + 1;

// 2. Random integer between 25 and 50 (both included) [Test 1 SAQ 3]:
// max - min + 1 = 50 - 25 + 1 = 26
int r = (int) (Math.random() * 26) + 25;

// 3. Finding range of: (int)(Math.random() * 13) + 4  [Test 1 SAQ 4]:
// min = 4, count = 13 -> max = 4 + 13 - 1 = 16 -> integers from 4 to 16 inclusive!

// 4. WHY THIS FAILS [Test 1 SAQ 20]:
int broken = (int) Math.random() * 6 + 1;
// Because (int) cast has HIGHER precedence than *, Java casts Math.random()
// FIRST: (int)(0.something) is ALWAYS 0! Then 0 * 6 + 1 ALWAYS evaluates to 1!
// Fix: Wrap the multiplication in parentheses: (int)(Math.random() * 6) + 1;`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: TYPES OF ERRORS IN JAVA & ALL 16 SOLVED ERROR DRILLS
    // =========================================================================
    {
      id: 'c9-errors-types-drills',
      title: '5. Types of Errors in Java (Compilation, Runtime & Logical — 16 Solved Drills)',
      readTime: '12 min read',
      blocks: [
        {
          heading: 'Three Types of Errors in Java',
          table: {
            headers: ['Error Type', 'When Detected', 'Cause', 'Classic Examples'],
            rows: [
              ['1. Compilation (Syntax) Error', 'At Compile Time (before running)', 'Grammatical mistakes, missing semicolons/braces, misspelled keywords, undeclared variables, or type mismatches.', 'int a = 10  (missing ;)\ninta = 10;  (missing space)\nint a = 12.5;  (type mismatch)\nint a = "HI";'],
              ['2. Runtime Error (Exception)', 'During Execution (while running)', 'Program compiles cleanly, but hits an illegal operation while executing (program crashes abnormally).', 'int k = a / 0;  (ArithmeticException)\nint a = 1/2; int b = c / a;  (divide by 0!)\narr[5] on size-5 array (ArrayIndexOutOfBoundsException)'],
              ['3. Logical Error', 'Neither compiler nor JVM catches it!', 'Program compiles AND runs without crashing, but produces the WRONG output due to flawed logic.', 'int a = 10 + 20; System.out.println("Difference=" + a);\nInfinite loop: for (int i = 10; i >= 0; i++)'],
            ],
          },
        },
        {
          heading: 'Part A: All 12 Solved Drills (From Find Errors Sheet)',
          qa: [
            {
              question: '1. System.out.println("Hello World")  (inside main)',
              answer: 'Compilation (Syntax) Error: Missing semicolon (;) at the end of the println statement.',
            },
            {
              question: '2. public class Test { public static void main(String args[]) { System.out.println("Java Programming");',
              answer: 'Compilation (Syntax) Error: Missing two closing curly braces (} }) for the main() method and class Test.',
            },
            {
              question: '3. int x = 10, y = 0; System.out.println("Result: " + (x / y));',
              answer: 'Runtime Error (ArithmeticException: / by zero): Dividing integer 10 by 0 crashes at execution time.',
            },
            {
              question: '4. String str; System.out.println(str.length());',
              answer: 'Compilation Error: "variable str might not have been initialized" (local variables receive no default value). Note: If written as String str = null;, it compiles but throws a Runtime Error (NullPointerException).',
            },
            {
              question: '5. for (int i = 10; i >= 0; i++) { System.out.println(i); }',
              answer: 'Logical Error (Infinite Loop): i starts at 10 and increments (10, 11, 12...), so i >= 0 remains true (until int overflow). Fix: Change i++ to i--.',
            },
            {
              question: '6. Swapping attempt: int a = 5, b = 10; a = b; b = a; System.out.println("a: " + a + ", b: " + b);',
              answer: 'Logical Error: Overwriting a with b loses the original value 5, so both a and b become 10! Fix: Use a temporary variable (int temp = a; a = b; b = temp;).',
            },
            {
              question: '7. int x = 10; System.out.println(y);',
              answer: 'Compilation Error: "cannot find symbol: variable y" — variable y was never declared.',
            },
            {
              question: '8. Fibonacci attempt inside loop: int next = a + b; System.out.print(next + " "); a = b; b = a;',
              answer: 'Logical Error: Writing "b = a;" instead of "b = next;" sets b equal to itself, printing 0 1 1 2 2 2 ... instead of Fibonacci numbers. Fix: Change b = a; to b = next;.',
            },
            {
              question: '9. int arr[] = {1, 2, 3, 4, 5}; System.out.println(arr[5]);',
              answer: 'Runtime Error (ArrayIndexOutOfBoundsException): Valid indices for 5 elements are 0 to 4, so arr[5] is out of bounds.',
            },
            {
              question: '10. Calling printMessage(); when method is defined as public static void PrintMessage()',
              answer: 'Compilation Error: Java is case-sensitive — printMessage() does not match PrintMessage().',
            },
            {
              question: '11. int a = "HI";',
              answer: 'Compilation Error (Type Mismatch): String literal "HI" cannot be assigned to an int variable.',
            },
            {
              question: '12. int a = 5, b = 10; int s = a / (b - b);',
              answer: 'Runtime Error (ArithmeticException: / by zero): b - b evaluates to 0, causing division by zero at runtime.',
            },
          ],
        },
        {
          heading: 'Part B: 4 More Error Drills (From Snippets Class 9 Sheet)',
          qa: [
            {
              question: '13. int a = "Hello";',
              answer: 'Compilation Error (Type Mismatch): Cannot convert String to int.',
            },
            {
              question: '14. int x = 10, y = 5; int c = (x * y) / (x % y);',
              answer: 'Runtime Error (ArithmeticException: / by zero): 10 % 5 = 0, so Java evaluates 50 / 0 at runtime!',
            },
            {
              question: '15. int a = Math.pow(2, 3);',
              answer: 'Compilation Error (Lossy Conversion / Type Mismatch): Math.pow() returns double (8.0), which cannot be stored in int without explicit casting ((int) Math.pow(2, 3)) or declaring double a.',
            },
            {
              question: '16. System.out.print("Sum="(2 * 4));',
              answer: 'Compilation (Syntax) Error: Missing + concatenation operator between "Sum=" and (2 * 4). Fix: System.out.print("Sum=" + (2 * 4));.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: SOLVED OUTPUT & EXPRESSION DRILLS (ALL DRIVE SNIPPETS)
    // =========================================================================
    {
      id: 'c9-op-math-snippets',
      title: '6. Solved Output & Expression Drills (Arithmetic, Math & Test 1 SAQs)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Set A: All 10 Arithmetic Snippets (From Snippets Class 9 Sheet)',
          qa: [
            {
              question: '1. int a = 10, b = 15, c = 0; c = a++ + --a - b--; Find final values of a, b, c.',
              answer: 'a++ yields 10 (a→11); --a makes a→10 (yields 10); b-- yields 15 (b→14). c = 10 + 10 - 15 = 5.\nFinal: a = 10, b = 14, c = 5.',
            },
            {
              question: '2. int a = 10, b = 20; a -= a-- + --b; Find final values of a and b.',
              answer: 'a = 10 - (a-- + --b). a-- yields 10 (a→9); --b makes b→19 (yields 19). a = 10 - (10 + 19) = -19.\nFinal: a = -19, b = 19.',
            },
            {
              question: '3. int a = 2, b = 4; a *= a-- * a / b; Find final value of a.',
              answer: 'a = 2 * (a-- * a / b). a-- yields 2 (a→1); next a is 1. (2 * 1) / 4 = 2 / 4 = 0 (integer division!). a = 2 * 0 = 0.',
            },
            {
              question: '4. int a = 2, b = 4; a *= a-- * a % b; Find final value of a.',
              answer: 'a = 2 * (a-- * a % b). a-- yields 2 (a→1); next a is 1. (2 * 1) % 4 = 2 % 4 = 2. a = 2 * 2 = 4.',
            },
            {
              question: '5. int a = 3, b = 6; double c = a / b + b / a; Find c.',
              answer: 'a / b = 3 / 6 = 0; b / a = 6 / 3 = 2. Sum = 0 + 2 = 2 → widened to double → c = 2.0.',
            },
            {
              question: '6, 7 & 8. Predict outputs:\n6) System.out.println(2 + 3);\n7) System.out.println("Sum=" + 2 + 3);\n8) System.out.println("Sum=" + (2 + 3));',
              answer: '6) 5\n7) Sum=23  (left-to-right String concatenation)\n8) Sum=5   (parentheses evaluate 2 + 3 first)',
            },
            {
              question: '9. String s = "String"; int a = 10, b = 20; s = s + a + b; System.out.println(s);',
              answer: 'Left-to-right concatenation starting with String: "String" + 10 = "String10", then + 20 = "String1020".',
            },
            {
              question: '10. System.out.println(1/2 + "\\t" + 1.0/2.0 + "\\n" + "YO");',
              answer: '1/2 = 0 (int division), 1.0/2.0 = 0.5 (double division), \\t inserts tab, \\n moves "YO" to the next line:',
              code: `0	0.5
YO`,
            },
          ],
        },
        {
          heading: 'Set B: All 8 Mathematical Snippets (From Snippets Class 9 Sheet)',
          qa: [
            {
              question: '1. double a = Math.pow(Math.pow(2, 3), 2); Find a.',
              answer: 'Inner Math.pow(2, 3) = 8.0 → outer Math.pow(8.0, 2) = 64.0.',
            },
            {
              question: '2. double p = Math.max(Math.round(2.5), Math.ceil(2.2)); Find p.',
              answer: 'Math.round(2.5) = 3 (long); Math.ceil(2.2) = 3.0 (double) → Math.max(3, 3.0) = 3.0.',
            },
            {
              question: '3 & 4. Compare:\n3) System.out.println(Math.pow(25, 1/2) + 4);\n4) System.out.println(Math.pow(25, 1.0/2.0) + 4);',
              answer: '3) 1/2 = 0 → 25^0 = 1.0 → 1.0 + 4 = 5.0.\n4) 1.0/2.0 = 0.5 → √25 = 5.0 → 5.0 + 4 = 9.0.',
            },
            {
              question: '5. Write the possible range of values for: Math.random() * 10',
              answer: 'Since 0.0 <= Math.random() < 1.0, multiplying by 10 gives 0.0 <= x < 10.0 (real values from 0.0 inclusive up to 10.0 exclusive).',
            },
            {
              question: '6. System.out.println(Math.sqrt(1 - 10));',
              answer: '1 - 10 = -9; square root of a negative number returns NaN (Not a Number).',
            },
            {
              question: '7. Write in Java:  x = |x − y| / √(a² − b²)',
              answer: 'Java expression:',
              code: `double res = Math.abs(x - y) / Math.sqrt(a * a - b * b);`,
            },
            {
              question: '8. System.out.println(Math.round(4.3));',
              answer: 'Prints 4 (as a long integer — NOT 4.0!).',
            },
          ],
        },
        {
          heading: 'Set C: High-Order SAQs & 10-Mark Bonus Question (From Test 1 Class 9 ICSE)',
          qa: [
            {
              question: 'SAQ 2. Trace carefully:\nint x = 5, y = 10;\nx *= x++ + ++x - --y % (x * y);\nSystem.out.println(x);\nSystem.out.println(x == y);',
              answer: 'Step 1: x *= expr captures left x = 5.\nStep 2: x++ yields 5 (x→6); ++x makes x→7 (yields 7); --y makes y→9 (yields 9).\nStep 3: (x * y) = 7 * 9 = 63.\nStep 4: % before +/- → 9 % 63 = 9.\nStep 5: expr = 5 + 7 - 9 = 3 → x = 5 * 3 = 15.\nStep 6: x == y → 15 == 9 → false.',
              code: `15
false`,
            },
            {
              question: 'SAQ 6. System.out.println(Math.ceil(2.3) + Math.ceil(-2.3));',
              answer: 'Math.ceil(2.3) = 3.0; Math.ceil(-2.3) = -2.0 → 3.0 + (-2.0) = 1.0.',
            },
            {
              question: 'SAQ 11. Write the mathematical expression depicted by:\ndouble x = Math.pow(Math.pow(a, (c - k)), (1.0 / k));  (note: with 1/k as integer division, what happens?)',
              answer: 'Mathematically it depicts the kth root of a^(c − k), i.e., (a^(c − k))^(1/k) = ᵏ√(a^(c − k)).\nICSE Trap: In Java, writing (1 / k) with integer k > 1 performs integer division (0), making Math.pow(..., 0) = 1.0! Using (1.0 / k) computes the true kth root.',
            },
            {
              question: 'SAQ 12. double k = Math.max(10e-5, 10e-6); Find k.',
              answer: '10e-5 = 10 × 10⁻⁵ = 0.0001 (1.0E-4), which is 10 times larger than 10e-6 = 0.00001 (1.0E-5). Therefore k = 1.0E-4 (0.0001).',
            },
            {
              question: 'SAQ 17. int x = 2, y = 15; double s = 0; if (x > y) s = x * y; else s = y / (double) x; System.out.println(s);',
              answer: '2 > 15 is false → enters else → 15 / 2.0 = 7.5.',
            },
            {
              question: 'SAQ 19. Evaluate: !((2 > 3 || 3 < 4) && 5 != 3)',
              answer: '(false || true) = true → true && true = true → !(true) = false.',
            },
            {
              question: 'BONUS (10 Marks Extra!): Find the exact range of possible integer values stored in x:\nint x = (int)(Math.random() * ((4 * n + 1) - (2 * m - 3) + 1)) + (2 * m - 3);',
              answer: 'Compare with the universal formula: (int)(Math.random() * (max - min + 1)) + min.\nHere, min = 2m − 3 and max = 4n + 1!\n• Minimum possible value (when Math.random() = 0.0): 0 + (2m − 3) = 2m − 3.\n• Maximum possible value (just below 1.0): ((4n + 1) − (2m − 3)) + (2m − 3) = 4n + 1.\nRange: All integers from (2m − 3) to (4n + 1), BOTH INCLUSIVE (assuming 4n + 1 >= 2m − 3).',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: PRACTICE MCQS & SOLVED INPUT/MATH PROGRAMS
    // =========================================================================
    {
      id: 'c9-op-input-math-practice',
      title: '7. Practice MCQs & Solved Scanner / Math Programs',
      readTime: '15 min read',
      blocks: [
        {
          heading: 'Part A: 12 Targeted MCQs (Scanner, Operators, Math & Errors)',
          qa: [
            {
              question: 'MCQ 1. Scanner sc = new Scanner(System.in); — What is "sc"?\n(a) Object   (b) Reference variable   (c) Package   (d) Primitive variable',
              answer: 'Correct Option: (b) Reference variable.',
            },
            {
              question: 'MCQ 2. To input a single character using Scanner reference sc, we write:\n(a) sc.next()   (b) sc.nextLine()   (c) sc.next.charAt(0)   (d) sc.next().charAt(0)',
              answer: 'Correct Option: (d) sc.next().charAt(0).',
            },
            {
              question: 'MCQ 3. Which package contains the Scanner class?\n(a) java.lang   (b) java.util   (c) java.io   (d) java.math',
              answer: 'Correct Option: (b) java.util.',
            },
            {
              question: 'MCQ 4. Which statement terminates the entire Java program immediately?\n(a) break   (b) System.exit(0)   (c) continue   (d) return',
              answer: 'Correct Option: (b) System.exit(0).',
            },
            {
              question: 'MCQ 5. Math.round(double) returns a value of type:\n(a) double   (b) float   (c) long   (d) short',
              answer: 'Correct Option: (c) long (whereas Math.round(float) returns int).',
            },
            {
              question: 'MCQ 6. System.out.println(Math.pow(2, Math.pow(49, 1/2))); prints:\n(a) 128   (b) 128.0   (c) 1.0   (d) 2.0',
              answer: 'Correct Option: (d) 2.0! Inner 1/2 = 0 → Math.pow(49, 0) = 1.0 → Math.pow(2, 1.0) = 2.0.',
            },
            {
              question: 'MCQ 7. Which one is in the correct order of precedence (highest to lowest)?\n(a) ++  !  /  -  >   (b) !  /  ++  -  >   (c) /  -  ++  !  >   (d) /  +  !  ++  -',
              answer: 'Correct Option: (a) ++  !  /  -  >  (Unary → Multiplicative → Additive → Relational).',
            },
            {
              question: 'MCQ 8. Evaluate: int x = 2 + 6 / 5 * 3;\n(a) 4   (b) 5   (c) 6   (d) 5.6',
              answer: 'Correct Option: (b) 5. / and * execute left-to-right: 6 / 5 = 1, 1 * 3 = 3, 2 + 3 = 5.',
            },
            {
              question: 'MCQ 9. A program executes without crashing but produces the wrong output. This is a:\n(a) Logical Error   (b) Runtime Error   (c) Syntax Error   (d) Compilation Error',
              answer: 'Correct Option: (a) Logical Error.',
            },
            {
              question: 'MCQ 10. What does Math.rint(6.5) + Math.rint(7.5) evaluate to?\n(a) 14.0   (b) 15.0   (c) 13.0   (d) 14',
              answer: 'Correct Option: (a) 14.0. Math.rint(6.5) = 6.0 (even side) and Math.rint(7.5) = 8.0 (even side) → 6.0 + 8.0 = 14.0.',
            },
            {
              question: 'MCQ 11. Math.abs(-15) + Math.floor(-2.1) evaluates to:\n(a) 13.0   (b) 12.0   (c) 17.0   (d) -18.0',
              answer: 'Correct Option: (b) 12.0. Math.abs(-15) = 15 and Math.floor(-2.1) = -3.0 → 15 + (-3.0) = 12.0.',
            },
            {
              question: 'MCQ 12. Which keyword is used to bring an external package/class into a Java program?\n(a) invoke   (b) import   (c) include   (d) package',
              answer: 'Correct Option: (b) import.',
            },
          ],
        },
        {
          heading: 'Part B: Solved Scanner & Math Programs (From Class 9 Programming Tests)',
          qa: [
            {
              question: 'Program 1: Area of a Triangle Using Heron’s Formula (Input sides a, b, c via Scanner)',
              answer: 'Compute semi-perimeter s = (a + b + c) / 2.0 and area = Math.sqrt(s * (s - a) * (s - b) * (s - c)).',
              code: `import java.util.Scanner;

class HeronsArea {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter three sides a, b, c: ");
        double a = sc.nextDouble();
        double b = sc.nextDouble();
        double c = sc.nextDouble();

        double s = (a + b + c) / 2.0;
        double area = Math.sqrt(s * (s - a) * (s - b) * (s - c));
        System.out.println("Semi-perimeter = " + s);
        System.out.println("Area of Triangle = " + area);
    }
}`,
            },
            {
              question: 'Program 2: Quadratic Equation Roots & Nature of Discriminant (Test 1 Q6)',
              answer: 'Compute D = b*b - 4*a*c. Only take Math.sqrt(D) when D >= 0 so you avoid NaN for negative discriminants.',
              code: `import java.util.Scanner;

class QuadraticRoots {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter coefficients a, b, c: ");
        double a = sc.nextDouble(), b = sc.nextDouble(), c = sc.nextDouble();

        double d = b * b - 4 * a * c;

        if (d > 0) {
            double r1 = (-b + Math.sqrt(d)) / (2 * a);
            double r2 = (-b - Math.sqrt(d)) / (2 * a);
            System.out.println("Two real and distinct roots: " + r1 + " and " + r2);
        } else if (d == 0) {
            double r = -b / (2 * a);
            System.out.println("Two real and equal roots: " + r);
        } else {
            System.out.println("Two complex (imaginary) roots.");
        }
    }
}`,
            },
            {
              question: 'Program 3: 5-Digit Number — Sum of First, Middle & Last Digits (Test 1 Q7)',
              answer: 'Uses modular arithmetic formulas directly (no loops needed): first = n / 10000, middle = (n / 100) % 10, last = n % 10.',
              code: `import java.util.Scanner;

class FiveDigitSum {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a 5-digit number: ");
        int n = sc.nextInt();

        int first = n / 10000;
        int middle = (n / 100) % 10;
        int last = n % 10;
        int sum = first + middle + last;

        System.out.println("First = " + first + ", Middle = " + middle + ", Last = " + last);
        System.out.println("Sum = " + sum + " (" + (sum % 2 == 0 ? "Even" : "Odd") + ")");
    }
}`,
            },
          ],
        },
      ],
    },
  ],
};