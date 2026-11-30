export const valuesDataTypesTopic = {
  id: 'c9-values-data-types',
  title: 'Values, Data Types & Tokens',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: CHARACTER SET, DELIMITERS, ASCII, EXTENDED ASCII & UNICODE
    // =========================================================================
    {
      id: 'c9-vdt-charset-encoding',
      title: '1. Character Set, Delimiters, ASCII, Extended ASCII & Unicode',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'Java Character Set',
          paragraphs: [
            'A character set is the complete set of valid characters (letters, digits, and symbols) that a programming language recognizes and uses to construct tokens and statements.',
            'Java uses the 16-bit UTF-16 Unicode encoding scheme for its char data type, meaning every character is stored in 16 bits (2 bytes) and Java supports characters from virtually all world languages.',
          ],
          bullets: [
            'Alphabets (Letters): Uppercase A–Z and lowercase a–z.',
            'Digits: 0–9.',
            'Special Characters: ! @ # $ % ^ & * ( ) _ + - = { } [ ] ; : \' " , . / ? \\ | ~ `',
            'Whitespace Characters: Blank space, horizontal tab (\\t), newline (\\n), carriage return (\\r), form feed (\\f).',
          ],
        },
        {
          heading: 'Delimiters in Java',
          paragraphs: [
            'A delimiter is a symbol or character used to separate tokens (words, values, operators, or statements) in a Java program and define boundaries between different code elements.',
          ],
          bullets: [
            'Whitespace delimiters: space, tab, newline.',
            'Punctuation & separator delimiters: comma (,), semicolon (;), dot (.), question mark (?).',
            'Grouping delimiters: parentheses (), curly braces {}, square brackets [].',
            'Operator delimiters: +, -, *, /, %, &, !, =, etc.',
            'Special characters that are NOT delimiters: Underscore (_) and Dollar sign ($) — because they are valid parts of identifiers/variable names rather than token separators!',
          ],
        },
        {
          heading: 'Character Encoding Schemes: ASCII vs Extended ASCII vs Unicode',
          paragraphs: [
            'Earlier character encoding schemes such as ISO-8859 and 7-bit ASCII had limited character capacity and lacked multilingual compatibility. Unicode replaced these older schemes to provide one universal character representation system across languages and platforms.',
          ],
          table: {
            headers: ['Feature', 'Standard ASCII', 'Extended ASCII', 'Unicode (Java UTF-16)'],
            rows: [
              ['Full Form', 'American Standard Code for Information Interchange', '8-bit Extension of ASCII', 'Universal Coded Character Set'],
              ['Bit Size', '7-bit encoding', '8-bit encoding', '16-bit (in Java char; supports UTF-8, UTF-16, UTF-32)'],
              ['Total Characters', '128 characters', '256 characters', '65,536 in BMP (160,755+ total assigned characters in Unicode standard)'],
              ['Numeric Range', '0 to 127 (Decimal)', '0 to 255 (Decimal: 0–127 standard + 128–255 extra symbols)', '0x0000 to 0xFFFF (Hexadecimal in Java char)'],
              ['Number System Used', 'Decimal / Binary', 'Decimal / Binary', 'Hexadecimal (e.g., \'\\u0041\' for \'A\')'],
              ['Language Support', 'English letters, digits, basic symbols & control chars', 'English + extra graphical/foreign Latin symbols', 'Multilingual — supports almost all global scripts & emojis'],
            ],
          },
        },
        {
          heading: 'Essential ASCII Values Table (Must Memorize for ICSE!)',
          table: {
            headers: ['Character Group', 'ASCII Decimal Range', 'Key Reference Points'],
            rows: [
              ['Uppercase Letters (\'A\' to \'Z\')', '65 to 90', '\'A\' = 65, \'B\' = 66, \'E\' = 69, \'Z\' = 90'],
              ['Lowercase Letters (\'a\' to \'z\')', '97 to 122', '\'a\' = 97, \'b\' = 98, \'z\' = 122  (Lowercase = Uppercase + 32)'],
              ['Digits (\'0\' to \'9\')', '48 to 57', '\'0\' = 48, \'5\' = 53, \'9\' = 57'],
              ['Blank Space (\' \')', '32', 'Single space character'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Fast ASCII Calculation Trick',
            text: 'Memorize just four starting numbers: Space = 32, \'0\' = 48, \'A\' = 65, \'a\' = 97. From those, you can find any letter or digit instantly — e.g., \'E\' is the 5th letter → 65 + 4 = 69; \'a\' - \'A\' is always 32.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: ESCAPE SEQUENCES (COMPLETE TABLE & OUTPUTS)
    // =========================================================================
    {
      id: 'c9-vdt-escape-sequences',
      title: '2. Escape Sequences (All 9 Non-Graphic Characters & Output Tracing)',
      readTime: '7 min read',
      blocks: [
        {
          heading: 'What are Escape Sequences?',
          paragraphs: [
            'Escape sequences (also called non-graphic characters) are special two-character combinations beginning with a backslash (\\) used inside character literals or String literals to represent actions (like a new line or tab) or symbols that cannot be typed directly (like quotes or a literal backslash).',
            'Even though an escape sequence is written with two symbols (like \'\\t\' or \'\\n\'), Java treats it as ONE single char occupying 2 bytes (16 bits) in memory.',
          ],
          table: {
            headers: ['Escape Sequence', 'Name', 'Action / Meaning'],
            rows: [
              ['\\n', 'Newline (Line Feed)', 'Moves the cursor to the start of the next line.'],
              ['\\t', 'Horizontal Tab', 'Inserts a horizontal tab space between items.'],
              ['\\r', 'Carriage Return', 'Moves the cursor back to the beginning of the CURRENT line and overwrites characters from index 0.'],
              ['\\b', 'Backspace', 'Moves the cursor one position left, erasing the preceding character.'],
              ['\\f', 'Form Feed', 'Advances to the next page (page break in printers).'],
              ['\\\'', 'Single Quote', 'Prints a literal single quote (\').'],
              ['\\"', 'Double Quote', 'Prints a literal double quote (") inside a String.'],
              ['\\\\', 'Backslash', 'Prints a single literal backslash (\\).'],
              ['\\0', 'Null Character', 'Represents the null character (ASCII 0).'],
            ],
          },
        },
        {
          heading: 'Worked Examples with Exact Outputs (Master \\r and \\b!)',
          codeTitle: 'EscapeSequenceDemo.java',
          code: `class EscapeSequenceDemo {
    public static void main(String[] args) {
        // 1. Newline (\\n)
        System.out.println("Hello\\nWorld");

        // 2. Horizontal Tab (\\t)
        System.out.println("Java\\tProgramming");

        // 3. Carriage Return (\\r): "Yo" overwrites "He" of "Hello" -> "Yollo"
        System.out.println("Hello\\rYo");

        // 4. Backspace (\\b): erases 'D' before printing 'E' -> "ABCE"
        System.out.println("ABCD\\bE");

        // 5. Single Quote (\\') & Double Quote (\\")
        System.out.println("He said, \\'Hello\\' to me.");
        System.out.println("She said, \\"Java is OOP!\\"");

        // 6. Backslash (\\\\)
        System.out.println("\\\\Documents");

        // 7. Null Character (\\0)
        System.out.println("Java\\0Programming");
    }
}`,
          output: `Hello
World
Java	Programming
Yollo
ABCE
He said, 'Hello' to me.
She said, "Java is OOP!"
\\Documents
JavaProgramming`,
          callout: {
            type: 'warning',
            title: 'How to Trace Carriage Return (\\r) in Exams',
            text: 'In "Hello\\rko", Java first prints "Hello", then \\r returns the cursor to the start of the SAME line, and "ko" overwrites the first two letters ("He"), producing "kollo"!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: TOKENS IN JAVA (KEYWORDS, IDENTIFIERS, LITERALS, SEPARATORS)
    // =========================================================================
    {
      id: 'c9-vdt-tokens',
      title: '3. Tokens in Java: Keywords, Identifiers, Literals, Separators & Punctuators',
      readTime: '11 min read',
      blocks: [
        {
          heading: 'What are Tokens?',
          paragraphs: [
            'A Token is the smallest individual meaningful unit in a Java program. Every statement you write is broken down by the Java compiler into tokens.',
          ],
          steps: [
            'Keywords (Reserved Words)',
            'Identifiers (Names of variables, classes, methods)',
            'Literals (Constants / Fixed data values)',
            'Operators (+, -, *, /, %, =, ==, &&, etc.)',
            'Separators (comma ,  |  parentheses ()  |  curly braces {}  |  square brackets []  |  semicolon ;)',
            'Punctuators (terminator ;  |  member/dot operator .  |  ternary operator ?)',
          ],
        },
        {
          heading: '1. Keywords (Reserved Words)',
          paragraphs: [
            'Keywords are predefined reserved words that carry a fixed, special meaning to the Java compiler. They are always written in lowercase and CANNOT be used as variable names, class names, or method names.',
          ],
          bullets: [
            'Common Java Keywords: abstract, assert, boolean, break, byte, case, catch, char, class, const, continue, default, do, double, else, enum, extends, final, finally, float, for, goto, if, implements, import, instanceof, int, interface, long, native, new, package, private, protected, public, return, short, static, strictfp, super, switch, synchronized, this, throw, throws, transient, try, void, volatile, while.',
            'Reserved But NOT Used (High-Frequency MCQ!): "goto" and "const" are reserved keywords in Java even though they have no functionality — you still cannot use them as variable names!',
            'Symbolic Constants (final): To declare a constant whose value cannot be changed later, Java uses the "final" keyword (NOT const) — e.g., final double PI = 3.14159;.',
          ],
        },
        {
          heading: '2. Identifiers & Variable Naming Rules',
          paragraphs: [
            'Identifiers are the user-defined names given to variables, classes, methods, arrays, and objects (for example, "a" in int a = 10; or "Apple" in class Apple).',
          ],
          steps: [
            'Allowed Characters: Can contain letters (A–Z, a–z), digits (0–9), underscore (_), and dollar sign ($). The ONLY two special characters permitted are _ and $.',
            'Starting Character: Must start with a letter, underscore (_), or dollar sign ($). It CANNOT start with a digit (e.g., 2ndValue is INVALID).',
            'No Keywords: Cannot be a Java reserved keyword (e.g., class, int, public, goto are INVALID).',
            'No Spaces: Must NOT contain blank spaces (e.g., my var is INVALID; use my_var or myVar).',
            'Case-Sensitive: Uppercase and lowercase letters are distinct (myVar, myvar, and MYVAR are three different identifiers).',
          ],
          table: {
            headers: ['Identifier', 'Valid or Invalid?', 'Reason'],
            rows: [
              ['$salary, _count, totalMarks2', 'VALID', 'Starts with $, _, or letter; contains only permitted characters.'],
              ['2ndValue', 'INVALID', 'Starts with a digit (2).'],
              ['my var', 'INVALID', 'Contains a blank space.'],
              ['class, int, goto', 'INVALID', 'Java reserved keywords.'],
              ['roll-no, price#1', 'INVALID', 'Contains disallowed special characters (- and #).'],
            ],
          },
        },
        {
          heading: '3. Literals (Constant Values) & Literal Suffixes',
          table: {
            headers: ['Literal Type', 'Format / Rule', 'Valid Examples', 'Common Invalid Trap'],
            rows: [
              ['Integer Literal', 'Whole numbers (positive, negative, or zero); int by default.', '10, 20, -50, 0, 15L', '10,000 (commas not allowed)'],
              ['Floating-Point (Real) Literal', 'Numbers with a decimal point; double by default.', '12.5, -50.5, 0.0, .7, 1.2f, 4.5d', '12.5.3 (two decimal points)'],
              ['Character Literal', 'ONE single character enclosed in SINGLE quotes (\' \').', '\'A\', \'B\', \'#\', \'*\', \'5\', \'\\n\'', '\'-2\' (two characters!) or "A" (double quotes)'],
              ['String Literal', 'Zero or more characters enclosed in DOUBLE quotes (" ").', '"Hello", "Yo", "I am Iron Man", ""', '\'Hello\' (single quotes)'],
              ['Boolean Literal', 'ONLY lowercase true or false (no quotes!).', 'true, false', '\'true\', "true", True (all INVALID as boolean!)'],
              ['Null Literal', 'Represents absence of an object reference.', 'null', '"null" (that is a String, not null)'],
            ],
          },
          bullets: [
            'f or F (Float Suffix): Required for float literals (e.g., float f = 15.5f;) because decimal numbers are double by default.',
            'd or D (Double Suffix): Optional (e.g., 15.5d or 15.5D) because decimals are already double by default.',
            'l or L (Long Suffix): Marks an integer literal as long (e.g., 15L, 9876543210L) because integers default to int. Uppercase L is strongly preferred over lowercase l because l looks almost identical to the digit 1.',
          ],
        },
        {
          heading: '4. Separators vs Punctuators (Including the Member Operator .)',
          table: {
            headers: ['Category', 'Symbols', 'Purpose in Java'],
            rows: [
              ['Separators', ',   ( )   { }   [ ]   ;', 'Separate list items (,), enclose method params/conditions (), group code blocks {}, index arrays [], separate statements (;).'],
              ['Punctuators', ';   .   ?', 'Terminator (;) ends statements; Member / Dot operator (.) accesses members/methods of a class or object (e.g., obj.show(), System.out.println(), Math.sqrt()); Ternary (?) forms conditional expressions.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: DATA TYPES, SIZES, RANGES, DEFAULT VALUES & PACKAGES
    // =========================================================================
    {
      id: 'c9-vdt-datatypes-packages',
      title: '4. Data Types Hierarchy, Sizes, Ranges, Default Values & Java Packages',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'Java Data Types Hierarchy',
          codeTitle: 'Primitive vs Non-Primitive (Composite / Reference) Data Types',
          code: `Java Data Types
├── 1. Primitive Data Types (8 Built-in Fundamental Types)
│   ├── Numeric
│   │   ├── Integer Types        -> byte, short, int, long
│   │   └── Floating-Point Types -> float, double
│   └── Non-Numeric
│       ├── Character Type       -> char
│       └── Boolean Type         -> boolean
│
└── 2. Non-Primitive (Composite / Reference) Data Types
    ├── Classes (e.g., String, Scanner, Integer, Student)
    ├── Arrays  (e.g., int[], String[][])
    └── Interfaces`,
        },
        {
          heading: 'Master Table: Sizes, Default Values & Ranges of All 8 Primitive Types',
          paragraphs: [
            'Remember: 1 byte = 8 bits. For any signed integer data type occupying k bits, its exact range formula is: −2^(k − 1) to 2^(k − 1) − 1.',
          ],
          table: {
            headers: ['Data Type', 'Size (Bytes)', 'Size (Bits)', 'Default Value', 'Range'],
            rows: [
              ['byte', '1 byte', '8 bits', '0', '-128 to 127  (−2⁷ to 2⁷ − 1)'],
              ['short', '2 bytes', '16 bits', '0', '-32,768 to 32,767  (−2¹⁵ to 2¹⁵ − 1)'],
              ['char', '2 bytes', '16 bits', "'\\u0000'", '0 to 65,535  (0x0000 to 0xFFFF — unsigned UTF-16)'],
              ['int', '4 bytes', '32 bits', '0', '-2,147,483,648 to 2,147,483,647  (−2³¹ to 2³¹ − 1)'],
              ['long', '8 bytes', '64 bits', '0L (0)', '−2⁶³ to 2⁶³ − 1  (≈ −9.22 × 10¹⁸ to +9.22 × 10¹⁸)'],
              ['float', '4 bytes', '32 bits', '0.0f', '≈ −3.4 × 10³⁸ to 3.4 × 10³⁸ (IEEE 754 single precision)'],
              ['double', '8 bytes', '64 bits', '0.0d (0.0)', '≈ −1.7 × 10³⁰⁸ to 1.7 × 10³⁰⁸ (IEEE 754 double precision)'],
              ['boolean', 'JVM-dependent (~1 byte)', '1 bit logically (typically 8 bits)', 'false', 'true or false ONLY'],
            ],
          },
          bullets: [
            'Ascending Size Order (Memorize for MCQs!): byte → char / short → int → long → float → double.',
            'Descending Size Order: double → float → long → int → short / char → byte.',
            'Why boolean size is not precisely defined: The Java specification leaves boolean memory size up to each JVM implementation — logically it represents 1 bit of information (true/false), but individually in memory it typically occupies 1 byte (8 bits).',
            'Best Practice — Phone Numbers: Always store 10-digit phone numbers in a long variable (e.g., long phone = 7449858122L;) because 10-digit numbers exceed the maximum range of int (~2.14 billion)!',
            'Non-Primitive Default Value: All reference/composite types (String, arrays, objects) have a default value of null.',
          ],
        },
        {
          heading: 'Java Library Packages, import Keyword & Standalone vs Applets',
          table: {
            headers: ['Package', 'Key Classes', 'Import Needed?'],
            rows: [
              ['java.lang', 'Object, String, Math, System, Integer, Double, Character', 'NO — Automatically imported into every Java program!'],
              ['java.util', 'Scanner, Random, ArrayList, LinkedList, HashMap, Collections', 'Yes: import java.util.Scanner; or import java.util.*;'],
              ['java.io', 'File, FileReader, FileWriter, BufferedReader, InputStream', 'Yes: import java.io.*;'],
              ['java.net', 'Socket, ServerSocket, URL, HttpURLConnection', 'Yes: import java.net.*;'],
            ],
          },
          table2: {
            headers: ['Feature', 'Standalone Java Application', 'Java Applet (Deprecated in Java 9, Removed in Java 11)'],
            rows: [
              ['Execution Environment', 'Runs independently on an OS via JVM without a browser.', 'Runs inside a Java-enabled web browser or appletviewer.'],
              ['Entry Point', 'Always starts execution from public static void main().', 'Does not use main(); extends Applet class from java.applet.'],
              ['System Access', 'Can be console-based or GUI-based with local file access.', 'Restricted from accessing local system files for security.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: VARIABLES, INITIALIZATION, EXPRESSIONS & STATEMENTS
    // =========================================================================
    {
      id: 'c9-vdt-variables-expressions',
      title: '5. Variable Declaration, Initialization, Pure/Impure Expressions & Statements',
      readTime: '8 min read',
      blocks: [
        {
          heading: 'Ways to Declare and Initialize Variables',
          codeTitle: 'VariableDeclarationAndInit.java',
          code: `// 1. Variable Declaration only
int a, b, c;

// 2. Pre-declaration followed by Assignment (Initialization)
a = 10;
b = 20;
c = 30;

// 3. Combined Declaration and Initialization
int x = 10, y = 20, z = 30;

// 4. Chained Initialization (assigning same value to multiple variables)
int p = 10, q, r, s;
q = r = s = p; // All become 10!
// RULE: For chained initialization, ALL variables MUST be declared beforehand!
// int q = r = s = 10; -> COMPILE-TIME ERROR if r and s aren't already declared.`,
        },
        {
          heading: 'Static Initialization vs Dynamic Initialization',
          table: {
            headers: ['Type', 'Definition', 'Examples'],
            rows: [
              ['Static Initialization', 'Directly assigning a fixed constant / literal value to a variable at declaration/compile time.', 'int a = 10;\nfloat f = 1.4f;\nString s = "Java";'],
              ['Dynamic Initialization', 'Assigning a value computed at runtime through an expression, formula, method call, or user input.', 'int a = 5 + 5;\ndouble d = 15.6 + 12.5;\ndouble root = Math.sqrt(25);\nint n = sc.nextInt();'],
            ],
          },
        },
        {
          heading: 'Expression vs Statement (ICSE 2-Mark Comparison)',
          codeTitle: 'Visual Breakdown of Expression vs Statement',
          code: `int k = a + b + c + d;
        └─────┬─────┘
          Expression  (evaluates to a single value)
└──────────┬──────────┘
       Statement      (complete executable instruction ending with ;)`,
          table: {
            headers: ['Basis', 'Expression', 'Statement'],
            rows: [
              ['Definition', 'A valid combination of variables, literals, and operators that evaluates to a single value.', 'A complete executable unit of code performing an action (declaration, assignment, output, loop, etc.).'],
              ['Semicolon (;)', 'Does NOT end with a semicolon by itself.', 'Usually ends with a semicolon (;) or a block { }.'],
              ['Examples', 'a + b + c,   x * 2 + 5,   a > b', 'int k = a + b + c;   System.out.println(k);'],
            ],
          },
        },
        {
          heading: 'Pure Expression vs Impure (Mixed-Type) Expression',
          table: {
            headers: ['Type', 'Definition', 'Examples'],
            rows: [
              ['Pure Expression', 'An expression in which ALL operands belong to the EXACT SAME data type.', 'int a = 10, b = 15, c = 20;  →  a + b + c\n12.3 + 15.5 + 0.7 (all double)'],
              ['Impure (Mixed) Expression', 'An expression involving operands of MORE THAN ONE data type.', 'int a = 10; float b = 15.5f; double c = 20.0;  →  a + b + c\n10 + 12.7 + \'A\' (int + double + char)'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: TYPE CONVERSION (IMPLICIT & EXPLICIT) & TYPE PROMOTION
    // =========================================================================
    {
      id: 'c9-vdt-type-conversion',
      title: '6. Type Conversion (Implicit & Explicit), Type Promotion & char Arithmetic',
      readTime: '11 min read',
      blocks: [
        {
          heading: 'Implicit Type Conversion (Coercion) vs Explicit Type Casting',
          paragraphs: [
            'Type Conversion (Type Casting) is the process of converting a value from one data type to another. The type cast operator in Java is parentheses: (targetType).',
            'Why does Java allow Implicit conversion automatically, but NOT Explicit conversion? Because widening a smaller type into a larger type (like int → double) NEVER loses data, whereas narrowing a larger type into a smaller type (like double → int or float → long) can cause data loss (truncating decimals or overflowing the range), so Java forces the programmer to write an explicit cast to confirm the risk.',
          ],
          table: {
            headers: ['Feature', 'Implicit Type Conversion (Coercion / Widening)', 'Explicit Type Casting (Narrowing)'],
            rows: [
              ['Direction', 'Smaller data type → Larger data type.', 'Larger data type → Smaller data type.'],
              ['Performed By', 'Java Compiler automatically.', 'Programmer manually using (type) cast operator.'],
              ['Data Loss Risk', 'No loss of magnitude (safe widening).', 'Lossy conversion possible (e.g., 13.5 becomes 13, losing .5).'],
              ['Examples', 'char ch = \'A\'; int b = ch; (65)\nint a = 10; float f = a; (10.0f)\ndouble d = 10; (10.0)\nint x = \'A\'; (65)', 'int a = (int) 13.5; (13)\nchar ch = (char) 66; (\'B\')\nfloat f = (float) 15.6d;\nint n = (int) 5L;\nlong l = (long) 4.8f;'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Famous ICSE Trap: Converting float to long!',
            text: 'Even though float is 4 bytes and long is 8 bytes, converting float → long is EXPLICIT (NOT implicit)! Why? Because float stores fractional decimals and has a much larger range (~10^38) than long (~10^18), so converting float to long loses precision/range. Going the other way (long → float) IS implicit!',
          },
        },
        {
          heading: 'Data Type Promotion in Mixed (Impure) Expressions',
          bullets: [
            'Primitive Promotion Rule: When an arithmetic expression mixes multiple primitive types, the final result automatically promotes to the LARGEST data type present among the operands (following: byte/short/char → int → long → float → double).',
            'Non-Primitive (String) Rule: If a String is involved with the + operator, Java performs String concatenation and the resultant type becomes String!',
            'Integer Division & Modulo Rules: For integers a and b with 0 <= a < b: a / b = 0 (e.g., 5 / 2 = 2, 1 / 2 = 0) and a % b = a (e.g., 5 % 10 = 5).',
          ],
          codeTitle: 'TypePromotionExamples.java',
          code: `int a = 10;
float f = 10.4f;
double d = 12.4;
double res1 = a + f + d;   // int + float + double -> double

int p = 12;
float m = 2.5f;
char ch = 'A';             // ASCII 65
float res2 = p + m + ch;   // int + float + char -> float (79.5f)

// String involvement (evaluated strictly LEFT TO RIGHT!)
String s1 = 2 + 5 + "Hello" + 2 + 5;   // 7 + "Hello" + 2 + 5 -> "7Hello25"
String s2 = "Hello" + 10 + 20.0;       // "Hello10" + 20.0 -> "Hello1020.0"
String s3 = a + d + "Hello";           // 22.4 + "Hello" -> "22.4Hello"

System.out.println(s1);
System.out.println(s2);
System.out.println(s3);`,
          output: `7Hello25
Hello1020.0
22.4Hello`,
        },
        {
          heading: 'The Special char Arithmetic Rule & Compound Assignment (+=) Exception',
          paragraphs: [
            'In Java, arithmetic operations (+, -, *, /) on byte, short, or char variables automatically promote operands to int before calculating. Therefore, char + char produces an int!',
          ],
          codeTitle: 'CharArithmeticAndCompoundTrap.java',
          code: `// 1. char + char = int (ASCII addition!)
char ch1 = 'A', ch2 = 'B';
System.out.println(ch1 + ch2); // Output: 131 (65 + 66)

// 2. Storing back into a char variable requires explicit cast WITH parentheses!
// char wrong = ch1 + ch2;              // COMPILE-TIME ERROR: int cannot fit in char
// char alsoWrong = (char) ch1 + ch2;   // COMPILE-TIME ERROR: casts ch1 only, still adds to int!
char correct = (char) (ch1 + ch2);      // VALID!

// 3. Compound Assignment Exception (+= automatically applies an implicit cast!)
char letter = 'A';
// letter = letter + 2;                 // COMPILE-TIME ERROR (int -> char lossy conversion)
letter += 2;                            // VALID & SAFE! Equivalent to letter = (char)(letter + 2);
System.out.println(letter);             // Output: C

// 4. Case conversion using ASCII difference of 32
char lower = 'A' + 32;                  // Compile-time constant 97 fits in char -> 'a'
char upper = 'a' - 32;                  // Compile-time constant 65 fits in char -> 'A'
int r = 10;
System.out.println(lower + "" + upper + "" + (lower + upper + r)); // aA172`,
          output: `131
C
aA172`,
          callout: {
            type: 'tip',
            title: 'Best Practice for Character Updates',
            text: 'Whenever incrementing a char variable, write ch += 2; (or ch = (char)(ch + 2);) instead of ch = ch + 2; so Java never throws a lossy-conversion compile error.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: COMPLETE PRACTICE BANK (ALL DRIVE TESTS & WORKSHEETS)
    // =========================================================================
    {
      id: 'c9-vdt-practice-bank',
      title: '7. Complete Practice Bank (25 MCQs, 10 T/F, 10 Blanks, Outputs & 25 SAQs)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Part A: 25 Practice MCQs (From Values & Data Types Test, Part 1 B & Class 9 Tests)',
          qa: [
            {
              question: 'MCQ 1. Which type of numbers are used in UNICODE?\n(a) Binary   (b) Decimal   (c) Hexadecimal   (d) Octal',
              answer: 'Correct Option: (c) Hexadecimal (0x0000 to 0xFFFF in Java).',
            },
            {
              question: 'MCQ 2. Standard ASCII has __________ number of codes to represent characters.\n(a) 256   (b) 127   (c) 128   (d) 255',
              answer: 'Correct Option: (c) 128 (values 0 through 127; Extended ASCII has 256 codes from 0 to 255).',
            },
            {
              question: 'MCQ 3. Implicit type casting is also known as:\n(a) coercion   (b) explicit   (c) correlating   (d) coercive',
              answer: 'Correct Option: (a) coercion.',
            },
            {
              question: 'MCQ 4. Which of these is a valid boolean literal?\n(a) \'true\'   (b) "true"   (c) True   (d) true',
              answer: 'Correct Option: (d) true (lowercase, with NO quotes).',
            },
            {
              question: 'MCQ 5. int k = 5 / 2; Value of k?\n(a) 2.5   (b) 3   (c) 2   (d) 2.0',
              answer: 'Correct Option: (c) 2 (integer division discards the decimal remainder).',
            },
            {
              question: 'MCQ 6. Which of the following is NOT a token category/valid token in Java?\n(a) int   (b) =   (c) inheritance   (d) ?',
              answer: 'Correct Option: (c) inheritance (it is an OOP concept, not a Java keyword/operator/punctuator token — though note it could be used as a user identifier).',
            },
            {
              question: 'MCQ 7. Which is arranged in proper precedence order of logical operators (highest to lowest)?\n(a) && || !   (b) ! && ||   (c) || && !   (d) ! || &&',
              answer: 'Correct Option: (b) ! (NOT) → && (AND) → || (OR).',
            },
            {
              question: 'MCQ 8. Which of the following is NOT a primitive data type?\n(a) int   (b) double   (c) String   (d) float',
              answer: 'Correct Option: (c) String (String is a Non-Primitive / Reference / Composite class type).',
            },
            {
              question: 'MCQ 9. Which among the following is classified as a separator rather than a punctuator in Java notes?\n(a) semicolon (;)   (b) comma (,)   (c) question mark (?)   (d) dot (.)',
              answer: 'Correct Option: (b) comma (,) — comma, (), {}, [] are Separators, while ;, ., and ? are Punctuators.',
            },
            {
              question: 'MCQ 10. If a is int and b is float, what is the resultant data type of a + b?\n(a) double   (b) int   (c) float   (d) long',
              answer: 'Correct Option: (c) float.',
            },
            {
              question: 'MCQ 11. What is the default value of a char data type in Java?\n(a) 0   (b) \'\\u0000\'   (c) null   (d) \' \' (space)',
              answer: 'Correct Option: (b) \'\\u0000\' (the null Unicode character).',
            },
            {
              question: 'MCQ 12. Which suffix is required to specifically denote a float literal?\n(a) D   (b) L   (c) F (or f)   (d) None, decimals are float by default',
              answer: 'Correct Option: (c) F (or f) — decimals default to double without it.',
            },
            {
              question: 'MCQ 13. According to best practices, which data type should store 10-digit phone numbers?\n(a) int   (b) double   (c) float   (d) long',
              answer: 'Correct Option: (d) long (10-digit numbers exceed int’s max value of 2,147,483,647).',
            },
            {
              question: 'MCQ 14. Which of these is a valid identifier name?\n(a) 2ndValue   (b) my var   (c) $salary   (d) class',
              answer: 'Correct Option: (c) $salary.',
            },
            {
              question: 'MCQ 15. What is the ASCII value range for uppercase letters \'A\' to \'Z\'?\n(a) 97 to 122   (b) 48 to 57   (c) 65 to 90   (d) 32 to 58',
              answer: 'Correct Option: (c) 65 to 90.',
            },
            {
              question: 'MCQ 16. char ch1 = \'A\'; char ch2 = \'B\'; System.out.println(ch1 + ch2); prints:\n(a) AB   (b) 131   (c) 6566   (d) Error',
              answer: 'Correct Option: (b) 131 (65 + 66).',
            },
            {
              question: 'MCQ 17. Which of the following is a "reserved but not used" keyword in Java?\n(a) native   (b) transient   (c) goto   (d) volatile',
              answer: 'Correct Option: (c) goto (along with const).',
            },
            {
              question: 'MCQ 18. In an expression containing int, float, and double, what is the final result type?\n(a) int   (b) float   (c) double   (d) long',
              answer: 'Correct Option: (c) double.',
            },
            {
              question: 'MCQ 19. Formula to calculate the signed range of an integer data type with n bits:\n(a) −2ⁿ to 2ⁿ − 1   (b) 0 to 2ⁿ   (c) −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1   (d) 1 to 2ⁿ',
              answer: 'Correct Option: (c) −2ⁿ⁻¹ to 2ⁿ⁻¹ − 1.',
            },
            {
              question: 'MCQ 20. Symbolic constants in Java are declared using which keyword?\n(a) final   (b) finally   (c) finalize   (d) const',
              answer: 'Correct Option: (a) final.',
            },
            {
              question: 'MCQ 21. What is the data type of k in: k = 10 + 1.5 + \'A\' + "Hello World"?\n(a) double   (b) long   (c) char   (d) String',
              answer: 'Correct Option: (d) String (because a String literal is concatenated in the expression).',
            },
            {
              question: 'MCQ 22. What is the syntax for the type cast operator in Java?\n(a) ?:   (b) ()   (c) {}   (d) []',
              answer: 'Correct Option: (b) () — e.g., (int) 24.5.',
            },
            {
              question: 'MCQ 23. Escape sequences for newline and carriage return are respectively:\n(a) \\n and \\b   (b) \\n and \\c   (c) \\n and \\t   (d) \\n and \\r',
              answer: 'Correct Option: (d) \\n and \\r.',
            },
            {
              question: 'MCQ 24. Arrange in ascending order of memory size: int, char, double, short.\n(a) char, short, int, double   (b) double, int, short, char   (c) int, char, short, double   (d) char, int, short, double',
              answer: 'Correct Option: (a) char (2B), short (2B), int (4B), double (8B).',
            },
            {
              question: 'MCQ 25. The number of bits occupied by the character literal \'A\' in Java is:\n(a) 8 bits   (b) 32 bits   (c) 64 bits   (d) 16 bits',
              answer: 'Correct Option: (d) 16 bits (char occupies 2 bytes = 2 × 8 = 16 bits).',
            },
          ],
        },
        {
          heading: 'Part B: True or False With Reasons (All 10 from Values & Data Types Test)',
          qa: [
            {
              question: '1. Escape sequences can be used inside a String literal.',
              answer: 'TRUE — Escape sequences like \\n, \\t, \\" are routinely used inside String literals (as well as char literals).',
            },
            {
              question: '2. Converting from float to long is implicit type casting.',
              answer: 'FALSE — Converting float to long is EXPLICIT (narrowing) because float can hold decimal fractions and a much wider range than long, risking data loss.',
            },
            {
              question: '3. Unary operators use two operands.',
              answer: 'FALSE — Unary operators (such as ++, --, !, unary -) operate on only ONE operand. Binary operators use two operands.',
            },
            {
              question: '4. ASCII has more characters than UNICODE.',
              answer: 'FALSE — Standard ASCII has only 128 characters (Extended ASCII has 256), whereas Unicode supports 65,536+ (160,755+) characters across global scripts.',
            },
            {
              question: '5. A variable name can start with a number.',
              answer: 'FALSE — Identifiers must begin with a letter (A–Z, a–z), underscore (_), or dollar sign ($), never a digit.',
            },
            {
              question: '6. \'-2\' is a valid character literal.',
              answer: 'FALSE — A character literal may contain only ONE single character inside single quotes; \'-2\' has two characters (\'-\' and \'2\').',
            },
            {
              question: '7. The final keyword is used to make a variable constant.',
              answer: 'TRUE — Declaring final int MAX = 100; prevents MAX from being reassigned later.',
            },
            {
              question: '8. 1.2f and 4.5d are valid float and double literals.',
              answer: 'TRUE — f/F specifies float and d/D (optional) specifies double.',
            },
            {
              question: '9. char + char results in an int.',
              answer: 'TRUE — Java promotes char operands to their int ASCII/Unicode values during arithmetic.',
            },
            {
              question: '10. = is a relational operator and == is an assignment operator.',
              answer: 'FALSE — It is the exact opposite: = is the assignment operator, while == is the relational (equality) operator.',
            },
          ],
        },
        {
          heading: 'Part C: Fill in the Blanks (All 10 from Values & Data Types Test)',
          qa: [
            {
              question: 'Fill in all 10 blanks:\n1) String is a __________ data type.\n2) () {} [] , are known as __________.\n3) ? ; . are known as __________.\n4) Size of int is __________ bytes.\n5) Escape sequence for horizontal tab is __________.\n6) Escape sequence for carriage return is __________.\n7) Character literals are enclosed within __________.\n8) String literals are enclosed within __________.\n9) ASCII value for \'E\' is __________.\n10) Default value of boolean is __________.',
              answer: '1) Non-Primitive / Composite / Reference\n2) Separators\n3) Punctuators\n4) 4\n5) \\t\n6) \\r\n7) Single quotes (\' \')\n8) Double quotes (" ")\n9) 69  (\'A\'=65, B=66, C=67, D=68, E=69)\n10) false',
            },
          ],
        },
        {
          heading: 'Part D: Output Prediction Drills (Escape Sequences & Type Promotion)',
          qa: [
            {
              question: 'Drill 1 (From Questions on Values & Data Types Part 1 — All 6 Escape Outputs):\n1) System.out.println("Hello\\rko");\n2) System.out.println("Hello\\b");\n3) System.out.println(" \\" Yo \\" ");\n4) System.out.println("Computer\\nApplications");\n5) System.out.println(" \\\\Hi");\n6) System.out.println("Harry\\tPotter");',
              answer: 'Exact outputs:',
              code: `1) kollo
2) Hell
3)  " Yo " 
4) Computer
Applications
5)  \\Hi
6) Harry	Potter`,
            },
            {
              question: 'Drill 2 (From Test 1 Class 9 ICSE):\nString s = 2 + 5 + "Hello" + 2 + 5;\nSystem.out.println(s);',
              answer: 'Evaluates left to right: 2 + 5 = 7, then 7 + "Hello" = "7Hello", then + 2 = "7Hello2", then + 5 = "7Hello25":',
              code: `7Hello25`,
            },
            {
              question: 'Drill 3 (From Test 1 Class 9 ICSE — ASCII Trap):\nchar ch1 = \'A\' + 32;\nchar ch2 = \'a\' - 32;\nint r = 10;\nSystem.out.println(ch1 + "" + ch2 + "" + (ch1 + ch2 + r));',
              answer: 'ch1 = \'a\' (97), ch2 = \'A\' (65). ch1 + ch2 + r = 97 + 65 + 10 = 172. Concatenated output:',
              code: `aA172`,
            },
            {
              question: 'Drill 4 (From Test 1 Class 9 ICSE — Digit Char Trap):\nWhat is the difference between:\n(a) int k = 5 - \'0\';\n(b) int m = \'5\' - \'0\';',
              answer: '(a) \'0\' has ASCII 48, so 5 - 48 = -43!\n(b) \'5\' has ASCII 53 and \'0\' has ASCII 48, so 53 - 48 = 5 (this is how programmers convert a digit char into its numeric int value!).',
            },
          ],
        },
        {
          heading: 'Part E: Complete Short Answer Questions (Merged from All 3 Question Sheets)',
          qa: [
            {
              question: '1. Compare int and float in terms of their size in bytes and bits.',
              answer: 'Both int and float occupy the exact same memory size: 4 bytes (32 bits). However, int stores exact whole numbers while float stores approximate decimal/floating-point values (IEEE 754) with a much larger range.',
            },
            {
              question: '2. Why is the suffix L used for long literals, and why is L preferred over l?',
              answer: 'Integer literals default to int in Java, so suffix L explicitly marks a literal as type long (required for values beyond int’s range, like phone numbers). Uppercase L is preferred over lowercase l because lowercase l closely resembles the digit 1.',
            },
            {
              question: '3. Give an example where explicit type casting leads to data loss.',
              answer: 'int a = (int) 13.75; — stores 13 and permanently drops the fractional part .75. Similarly, byte b = (byte) 130; overflows byte’s max (127) and wraps around to -126.',
            },
            {
              question: '4. What condition must be satisfied before performing chained initialization like b = c = d = a;?',
              answer: 'Every variable involved in the chain (a, b, c, and d) MUST be declared beforehand (and a must already hold a value).',
            },
            {
              question: '5. Why does char + char result in an int, and why is ch += 2 safer than ch = ch + 2?',
              answer: 'Java automatically promotes char operands to int (their Unicode/ASCII numbers) before arithmetic, so char + char yields int. Writing ch = ch + 2 causes a compile-time lossy conversion error unless you cast: ch = (char)(ch + 2);. Compound assignment ch += 2 automatically inserts the cast back to char internally.',
            },
            {
              question: '6. What is the use of the member operator ( . ) in Java?',
              answer: 'The dot (.) member operator accesses fields, methods, or classes belonging to an object, class, or package — e.g., sc.nextInt(), Math.sqrt(25), System.out.println(), or java.util.Scanner.',
            },
            {
              question: '7. Distinguish between ASCII and Extended ASCII.',
              answer: 'Standard ASCII is a 7-bit code supporting 128 characters (codes 0 to 127). Extended ASCII is an 8-bit code supporting 256 characters (codes 0 to 255), adding 128 extra graphical and foreign symbols (128 to 255). Difference in encoding width: 1 bit.',
            },
            {
              question: '8. State the size of a character in the Java character set and how many characters Unicode contains.',
              answer: 'Each char in Java occupies 2 bytes (16 bits, UTF-16). Java’s 16-bit char range spans 0x0000 to 0xFFFF (65,536 code units), while the broader Unicode standard defines 160,755+ assigned characters.',
            },
          ],
        },
      ],
    },
  ],
};