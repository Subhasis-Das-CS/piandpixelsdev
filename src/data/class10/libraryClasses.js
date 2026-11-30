export const libraryClassesTopic = {
  id: 'c10-library-classes',
  title: 'Library Classes (Wrapper Classes)',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: LIBRARY CLASSES, PACKAGES & PRIMITIVE VS COMPOSITE TYPES
    // =========================================================================
    {
      id: 'c10-library-packages-composite',
      title: '1. Java Library Classes, Packages & Primitive vs Composite Types',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'What are Java Library Classes?',
          paragraphs: [
            'Library classes are predefined, ready-made classes built into the Java API (Application Programming Interface). Instead of writing low-level code from scratch for math formulas, text manipulation, keyboard input, or file handling, Java provides tested library classes grouped logically into packages.',
            'A package is a named folder/collection of related classes and interfaces (such as java.lang, java.util, and java.io).',
          ],
          bullets: [
            'Default Package Rule: The java.lang package is imported automatically into every Java program. You never need to write "import java.lang.*;" to use String, Math, System, or Wrapper classes.',
            'Explicit Import: Classes outside java.lang (such as Scanner in java.util) must be imported using the import keyword.',
            'Single-Class Import: import java.util.Scanner; imports only the Scanner class.',
            'Wildcard Import: import java.util.*; imports all classes inside the java.util package.',
          ],
        },
        {
          heading: 'Commonly Used Java Packages & Library Classes',
          table: {
            headers: ['Package', 'Key Library Classes', 'Primary Purpose'],
            rows: [
              ['java.lang (Default)', 'Object, String, Math, System, Integer, Double, Character, Boolean, Byte, Short, Long, Float', 'Core language features, strings, math methods, I/O console, and all 8 Wrapper classes (auto-imported).'],
              ['java.util', 'Scanner, Random, ArrayList, HashMap, HashSet, Collections', 'User keyboard input, random numbers, utility classes, and dynamic data structures.'],
              ['java.io', 'File, FileReader, FileWriter, BufferedReader, InputStream, OutputStream', 'Reading/writing files and byte/character stream I/O.'],
              ['java.net', 'Socket, ServerSocket, URL, HttpURLConnection', 'Networking and internet communication over TCP/IP.'],
              ['java.time', 'LocalDate, LocalTime, LocalDateTime', 'Modern date and time handling.'],
            ],
          },
        },
        {
          heading: 'Class as a Composite (User-Defined) Data Type',
          paragraphs: [
            'Every class in Java — whether a predefined Library Class like String / Integer or a user-defined class like Student — acts as a Composite (Non-Primitive / Reference) Data Type. It bundles multiple variables (state) and methods (behaviour) together into a single custom type.',
          ],
          codeTitle: 'Declaring Primitive vs Composite Variables',
          code: `// Primitive data types store values directly
int age = 15;
char grade = 'A';
double marks = 98.5;

// Composite (Class / Reference) data types store object references
String name = "Subhasis";
Integer score = 100;               // Wrapper class object
int[] arr = {10, 20, 30};          // Array (composite type)
Student s1 = new Student();        // User-defined class type`,
        },
        {
          heading: 'Primitive vs Composite (Class) Data Types (High-Frequency ICSE Question)',
          table: {
            headers: ['Basis of Difference', 'Primitive Data Types', 'Composite (Non-Primitive / Class) Types'],
            rows: [
              ['Definition', 'Built-in fundamental types provided directly by Java.', 'Constructed from primitive types or other classes (classes, arrays, interfaces).'],
              ['Examples', 'byte, short, int, long, float, double, char, boolean (8 types).', 'String, Wrapper classes (Integer, Character), Scanner, Arrays, user-defined classes.'],
              ['Memory Size', 'Fixed size (e.g., int = 4 bytes, char = 2 bytes, double = 8 bytes).', 'Variable size — depends on the number and types of member variables inside the class.'],
              ['Default Value (Instance)', '0, 0.0, \'\\u0000\', or false.', 'null (for all object and array references).'],
              ['Parameter Passing', 'Passed by Value (a copy of the value is sent).', 'Passed by Reference (the memory reference to the object is sent).'],
              ['Methods Attached', 'Cannot call methods directly on a primitive (e.g., x.toString() is invalid).', 'Can invoke built-in or user-defined methods via the dot (.) operator.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: WRAPPER CLASSES, BOXING, AUTOBOXING & UNBOXING
    // =========================================================================
    {
      id: 'c10-library-wrapper-autoboxing',
      title: '2. Wrapper Classes, Boxing, Autoboxing & Unboxing',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'What are Wrapper Classes & Why Do We Need Them?',
          paragraphs: [
            'Wrapper classes are predefined classes in the java.lang package that "wrap" (encapsulate) each of Java’s 8 primitive data types inside an object. They bridge the gap between primitive values and object-oriented features.',
          ],
          bullets: [
            'Object Representation: Allows primitive values to be stored and passed wherever Java requires an Object (e.g., Java Collections like ArrayList<Integer> cannot store raw int).',
            'Utility Conversion Methods: Provide static methods to convert Strings into numeric primitives (parseInt(), parseDouble()) and primitives back into Strings (toString()).',
            'Character Operations: The Character wrapper class provides static methods to inspect and transform characters (isDigit(), isLetter(), toUpperCase()).',
            'Built-in Constants: Provide useful bounds like Integer.MAX_VALUE (2147483647) and Integer.MIN_VALUE (-2147483648).',
          ],
        },
        {
          heading: 'All 8 Primitive Data Types & Their Wrapper Classes',
          table: {
            headers: ['Primitive Data Type', 'Wrapper Class (java.lang)', 'Size', 'Watch Out For'],
            rows: [
              ['byte', 'Byte', '1 byte (8 bits)', 'Capital B'],
              ['short', 'Short', '2 bytes (16 bits)', 'Capital S'],
              ['int', 'Integer', '4 bytes (32 bits)', 'Full word "Integer" (NOT Int!)'],
              ['long', 'Long', '8 bytes (64 bits)', 'Capital L'],
              ['float', 'Float', '4 bytes (32 bits)', 'Capital F'],
              ['double', 'Double', '8 bytes (64 bits)', 'Capital D'],
              ['char', 'Character', '2 bytes (16 bits)', 'Full word "Character" (NOT Char!)'],
              ['boolean', 'Boolean', '1 bit (JVM dependent)', 'Capital B'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Easy Memory Rule',
            text: 'All 8 wrapper class names start with a CAPITAL letter. Six simply capitalize the primitive name, while only TWO spell out the full word: int → Integer and char → Character.',
          },
        },
        {
          heading: 'Boxing vs Autoboxing vs Unboxing',
          table: {
            headers: ['Term', 'Direction', 'How It Happens', 'Java Example'],
            rows: [
              ['Boxing (Manual)', 'Primitive → Wrapper Object', 'Explicitly done by programmer via constructor (older style) or valueOf().', 'Integer ob = new Integer(20);  // or Integer.valueOf(20);'],
              ['Autoboxing', 'Primitive → Wrapper Object', 'Done AUTOMATICALLY by the Java compiler.', 'Integer ob = 20;  // int auto-converted to Integer'],
              ['Unboxing (Auto-Unboxing)', 'Wrapper Object → Primitive', 'Done AUTOMATICALLY by the Java compiler.', 'Integer i = 50;  int a = i;  // Integer auto-converted to int'],
            ],
          },
          codeTitle: 'Boxing, Autoboxing & Unboxing in Action',
          code: `class BoxingDemo {
    public static void main(String[] args) {
        // 1. Manual Boxing (older style using constructor - deprecated in modern Java, still tested in ICSE)
        int a = 10;
        Integer b1 = new Integer(a);     // Boxing
        Integer b2 = Integer.valueOf(a); // Modern manual boxing

        // 2. Autoboxing (primitive -> Wrapper object automatically)
        Integer ob = 20;                 // int 20 autoboxed into Integer
        Character chObj = 'A';           // char 'A' autoboxed into Character
        Double dObj = 12.75;             // double autoboxed into Double

        // 3. Unboxing (Wrapper object -> primitive automatically)
        int x = ob;                      // Integer unboxed into int (x = 20)
        int y = new Integer(50);         // Wrapper object unboxed directly into int (y = 50)
        char c = chObj;                  // Character unboxed into char ('A')

        // 4. Arithmetic directly on Wrapper objects (unboxes, adds, then autoboxes!)
        Integer sum = ob + b2;           // 20 + 10 -> 30 (autoboxed into Integer)
        System.out.println("x = " + x + ", y = " + y + ", sum = " + sum);
    }
}`,
          output: `x = 20, y = 50, sum = 30`,
          callout: {
            type: 'warning',
            title: 'Classic ICSE MCQ Distinction!',
            text: 'Watch the left-hand side vs right-hand side carefully:\n• Integer ob = new Integer(20);  →  Boxing (manual object creation)\n• Integer ob = 20;  →  Autoboxing (primitive to Wrapper automatically)\n• int a = new Integer(10);  OR  int a = ob;  →  Unboxing (Wrapper object assigned to primitive int)',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: CHARACTER CLASS METHODS & ASCII REFERENCE
    // =========================================================================
    {
      id: 'c10-library-character-methods',
      title: '3. Character Class Methods, Special Characters & ASCII Codes',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'All 8 ICSE Syllabus Character Class Methods',
          paragraphs: [
            'All 8 Character methods are static methods inside java.lang.Character — so you always invoke them using the class name Character.methodName(ch) without creating an object.',
          ],
          table: {
            headers: ['Method Prototype', 'Return Type', 'Purpose', 'Examples & Output'],
            rows: [
              ['Character.isLetter(char ch)', 'boolean', 'Checks if ch is an alphabet (A–Z or a–z).', "isLetter('a') → true | isLetter('1') → false"],
              ['Character.isDigit(char ch)', 'boolean', 'Checks if ch is a digit (0–9).', "isDigit('5') → true | isDigit('A') → false"],
              ['Character.isLetterOrDigit(char ch)', 'boolean', 'Checks if ch is either a letter or a digit (alphanumeric).', "isLetterOrDigit('a') → true | isLetterOrDigit('7') → true | isLetterOrDigit('#') → false"],
              ['Character.isUpperCase(char ch)', 'boolean', 'Checks if ch is an uppercase letter (A–Z).', "isUpperCase('A') → true | isUpperCase('a') → false | isUpperCase('5') → false"],
              ['Character.isLowerCase(char ch)', 'boolean', 'Checks if ch is a lowercase letter (a–z).', "isLowerCase('z') → true | isLowerCase('Z') → false"],
              ['Character.isWhitespace(char ch)', 'boolean', 'Checks if ch is a whitespace (space \' \', tab \'\\t\', newline \'\\n\').', "isWhitespace(' ') → true | isWhitespace('\\t') → true | isWhitespace('A') → false"],
              ['Character.toUpperCase(char ch)', 'char', 'Converts a lowercase letter to uppercase; returns non-lowercase characters unchanged.', "toUpperCase('a') → 'A' | toUpperCase('B') → 'B' | toUpperCase('5') → '5'"],
              ['Character.toLowerCase(char ch)', 'char', 'Converts an uppercase letter to lowercase; returns non-uppercase characters unchanged.', "toLowerCase('Z') → 'z' | toLowerCase('m') → 'm' | toLowerCase('@') → '@'"],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Watch the Exact Spelling & Capitalization!',
            text: 'In MCQs, wrong options try to trick you with: isDigitOrLetter() (WRONG — it is isLetterOrDigit), isWhiteSpace() (WRONG — lowercase s: isWhitespace), char.isLowerCase() (WRONG — must use Character, not char), or islowercase() (WRONG — camelCase: isLowerCase).',
          },
        },
        {
          heading: 'ICSE 2-Mark Distinction: isUpperCase() vs toUpperCase()',
          table: {
            headers: ['Feature', 'Character.isUpperCase(char ch)', 'Character.toUpperCase(char ch)'],
            rows: [
              ['Purpose', 'Tests/checks whether the given character is in uppercase.', 'Converts a lowercase character into its uppercase equivalent.'],
              ['Return Type', 'boolean (true or false)', 'char (uppercase character, or original char if not lowercase)'],
              ['Example', "Character.isUpperCase('a') → false", "Character.toUpperCase('a') → 'A'"],
            ],
          },
        },
        {
          heading: 'Detecting Special Characters & ASCII Quick Reference',
          paragraphs: [
            'Java does not have a built-in Character.isSpecialChar() method. To check if a character ch is a special symbol (like #, @, %, $, !, ?), check that it is NEITHER a letter/digit NOR whitespace:',
          ],
          codeTitle: 'Checking Special Characters & ASCII Case Conversion',
          code: `char ch = '#';

// Standard ICSE Special Character Condition
boolean isAlnum = Character.isLetterOrDigit(ch); // false
boolean isSpace = Character.isWhitespace(ch);    // false
if (!(isAlnum || isSpace)) {
    System.out.println(ch + " is a Special Character");
}

// Equivalent using De Morgan's Law:
if (!Character.isLetterOrDigit(ch) && !Character.isWhitespace(ch)) {
    System.out.println("Confirmed Special Character!");
}

// ASCII Case Relationship (Difference between 'a' and 'A' is always 32)
char lower = 'a';                      // ASCII 97
char upper = (char) (lower - 32);      // 97 - 32 = 65 -> 'A'
System.out.println(upper);             // A`,
          output: `# is a Special Character
Confirmed Special Character!
A`,
          table: {
            headers: ['Character Group', 'ASCII Decimal Range', 'Key Facts'],
            rows: [
              ['Uppercase Letters (A – Z)', '65 – 90', "'A' = 65, 'Z' = 90"],
              ['Lowercase Letters (a – z)', '97 – 122', "'a' = 97, 'z' = 122 (lowercase = uppercase + 32)"],
              ['Digits (\'0\' – \'9\')', '48 – 57', "'0' = 48, '9' = 57 (numeric value = ch - '0' or ch - 48)"],
              ['Space (\' \')', '32', 'Whitespace character'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: STRING <-> PRIMITIVE CONVERSIONS & RUNTIME EXCEPTIONS
    // =========================================================================
    {
      id: 'c10-library-conversions-exceptions',
      title: '4. String ↔ Primitive Conversions (parseXxx, valueOf, toString) & Exceptions',
      readTime: '10 min read',
      blocks: [
        {
          heading: '1. Converting Strings to Primitive Types — parseDataType()',
          paragraphs: [
            'Numeric Wrapper classes provide static parseXxx(String s) methods to convert numeric text (like "10" or "15.06") directly into primitive numbers so you can perform arithmetic on them.',
          ],
          codeTitle: 'Syntax & Examples: WrapperClass.parseDataType(String)',
          code: `// Syntax: data_type var = WrapperClass.parseDataType(String);

byte b    = Byte.parseByte("120");
short sh  = Short.parseShort("3200");
int a     = Integer.parseInt("10");
long l    = Long.parseLong("9876543210");
float f   = Float.parseFloat("10.5");
double d  = Double.parseDouble("15.06");
boolean ok = Boolean.parseBoolean("true"); // true (any other text gives false)

// Using a String variable
String s = "20";
int x = Integer.parseInt(s);      // 20
float y = Float.parseFloat(s);    // 20.0f
System.out.println(x + y);        // 40.0`,
          output: `40.0`,
        },
        {
          heading: '2. Alternative: WrapperClass.valueOf(String)',
          paragraphs: [
            'The static valueOf(String s) method also converts a String into a numeric value, except it returns a Wrapper Class OBJECT instead of a primitive type. Because of Java’s auto-unboxing, you can still store the returned object directly into a primitive variable (e.g., int n = Integer.valueOf("10");).',
          ],
          codeTitle: 'Using valueOf() With Wrapper & Primitive Variables',
          code: `Integer a = Integer.valueOf("10");     // Returns Integer object
Float f   = Float.valueOf("10.5");     // Returns Float object
Double d  = Double.valueOf("20.3");    // Returns Double object
Long l    = Long.valueOf("50000");     // Returns Long object

// Also works with primitives via automatic unboxing:
int x = Integer.valueOf("45");         // Integer(45) auto-unboxed to int 45
System.out.println(a + x);             // 55`,
          output: `55`,
        },
        {
          heading: 'Difference Between parseDataType() and valueOf() (Important Board Comparison)',
          table: {
            headers: ['Criteria', 'parseDataType(String)', 'valueOf(String)'],
            rows: [
              ['Return Type', 'Returns a PRIMITIVE data type.', 'Returns a WRAPPER CLASS OBJECT.'],
              ['Return Examples', 'int, long, float, double', 'Integer, Long, Float, Double'],
              ['Primary Usage', 'Directly obtain a primitive value from a String.', 'Obtain a wrapper object from a String (can also unbox to primitive).'],
              ['Example', 'int x = Integer.parseInt("10");', 'Integer x = Integer.valueOf("10");'],
              ['Performance', 'Slightly faster (no object creation/unboxing overhead).', 'Creates or reuses a cached Wrapper object.'],
            ],
          },
        },
        {
          heading: '3. Converting Primitives to Strings — toString() vs String.valueOf()',
          paragraphs: [
            'To convert numbers, characters, or booleans into a String (for example, to count digits using .length() or reverse a number as text), Java offers two standard library approaches:',
          ],
          codeTitle: 'Converting Primitives into Strings',
          code: `// Method 1: WrapperClass.toString(primitive)
String s1 = Integer.toString(10);      // "10"
String s2 = Double.toString(13.12);    // "13.12"
String s3 = Float.toString(12.3f);     // "12.3" (note 'f' suffix for float literal!)
String s4 = Long.toString(50L);        // "50"
String s5 = Character.toString('A');   // "A"

// Method 2: String.valueOf(anyPrimitive) — works uniformly for ALL types!
int n = 123;
double d = 45.67;
long k = 50L;
boolean flag = true;

String t1 = String.valueOf(n);         // "123"
String t2 = String.valueOf(d);         // "45.67"
String t3 = String.valueOf(k);         // "50"
String t4 = String.valueOf(flag);      // "true"

System.out.println(t1 + t2);           // "12345.67" (String concatenation!)`,
          output: `12345.67`,
        },
        {
          heading: '4. Runtime Errors During Parsing (NumberFormatException & NullPointerException)',
          paragraphs: [
            'If a String passed to parseXxx() or valueOf() does not represent a valid number of that target type, Java compiles fine — but crashes at RUNTIME with NumberFormatException (or NullPointerException for null in Double/Float).',
          ],
          table: {
            headers: ['Code Example', 'Method Used', 'Runtime Error Type', 'Why It Fails'],
            rows: [
              ['Integer.parseInt("abc");', 'parseInt()', 'NumberFormatException', '"abc" contains non-numeric letters.'],
              ['Integer.parseInt("123A");', 'parseInt()', 'NumberFormatException', 'Trailing alphabetic character \'A\'.'],
              ['Integer.parseInt("10.5");', 'parseInt()', 'NumberFormatException', 'Decimal point is invalid for an integer.'],
              ['Integer.parseInt("");', 'parseInt()', 'NumberFormatException', 'Empty string has no digits.'],
              ['Integer.parseInt(" 10 ");', 'parseInt()', 'NumberFormatException', 'Leading/trailing spaces are not allowed (call .trim() first!).'],
              ['Integer.parseInt(null);', 'parseInt()', 'NumberFormatException', 'Cannot parse null string (Note: Double.parseDouble(null) throws NullPointerException).'],
              ['Float.parseFloat("12.3abc");', 'parseFloat()', 'NumberFormatException', 'Trailing non-numeric characters "abc".'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Valid Edge Cases That DO NOT Throw Errors',
            text: 'Leading signs ARE allowed: Integer.parseInt("-42") → -42, Integer.parseInt("+15") → 15, and Double.parseDouble("10") → 10.0 all work cleanly!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: THEORY Q&A & COMPLETE MCQ BANK (20 BOARD MCQS)
    // =========================================================================
    {
      id: 'c10-library-theory-mcqs',
      title: '5. Theory Q&A & Complete MCQ Bank (20 Board-Style Questions)',
      readTime: '15 min read',
      blocks: [
        {
          heading: 'Part A: Essential Theory Q&A (Click Show Answer to Check)',
          qa: [
            {
              question: '1. What are Wrapper Classes in Java? Name the package that contains them. (ICSE 2018)',
              answer: 'Wrapper classes are predefined classes that encapsulate (wrap) primitive data types into objects and provide utility methods for type conversions and character operations. They belong to the java.lang package (which is imported by default).',
            },
            {
              question: '2. Differentiate between Autoboxing and Unboxing with examples. (ICSE Full Syllabus Test)',
              answer: 'Autoboxing is the automatic conversion of a primitive data type into its corresponding Wrapper class object by the Java compiler (e.g., Integer ob = 25;). Unboxing is the automatic conversion of a Wrapper class object back into its corresponding primitive data type (e.g., int n = ob;).',
            },
            {
              question: '3. Differentiate between Integer.parseInt() and Integer.valueOf().',
              answer: 'Integer.parseInt(String) converts a numeric String and returns a primitive int. Integer.valueOf(String) converts a numeric String and returns an Integer wrapper object (which can also be unboxed to int).',
            },
            {
              question: '4. Write one difference between Character.isUpperCase() and Character.toUpperCase(). (ICSE 2018)',
              answer: 'isUpperCase(char) checks if a character is uppercase and returns a boolean (true/false), whereas toUpperCase(char) converts a lowercase character to uppercase and returns a char.',
            },
            {
              question: '5. Write two differences between primitive data types and composite data types. (ICSE 2016)',
              answer: '1) Primitive types have fixed memory sizes (e.g., int = 4 bytes), whereas composite types have sizes dependent on their constituent data members. 2) Primitive types are passed by value, whereas composite types are passed by reference.',
            },
            {
              question: '6. Classify as Primitive or Non-Primitive (Composite): (i) char  (ii) arrays  (iii) int  (iv) classes  (v) Integer  (vi) String',
              answer: 'Primitive: char, int.\nNon-Primitive (Composite): arrays, classes, Integer, String.',
            },
            {
              question: '7. Name any two Java library packages and one class from each. (ICSE 2016)',
              answer: '1) java.lang — String, Math, Integer, Character.\n2) java.util — Scanner, Random, ArrayList.\n3) java.io — File, BufferedReader.',
            },
            {
              question: '8. Write the return data type of: (i) Character.isLetterOrDigit(char)  (ii) Double.parseDouble(String)  (iii) Character.toLowerCase(char)  (iv) String.valueOf(int)',
              answer: '(i) boolean   (ii) double   (iii) char   (iv) String.',
            },
          ],
        },
        {
          heading: 'Part B: 20 Practice MCQs (From Drive Tests & ICSE Board Papers)',
          qa: [
            {
              question: 'MCQ 1. Which package is imported by default in every Java program?\n(a) java.util   (b) java.io   (c) java.lang   (d) java.math',
              answer: 'Correct Option: (c) java.lang.',
            },
            {
              question: 'MCQ 2. Character class methods belong to which package?\n(a) java.util   (b) java.lang   (c) java.io   (d) java.awt',
              answer: 'Correct Option: (b) java.lang.',
            },
            {
              question: 'MCQ 3. The Wrapper class for primitive type int is:\n(a) Int   (b) Integer   (c) intObject   (d) Number',
              answer: 'Correct Option: (b) Integer.',
            },
            {
              question: 'MCQ 4. Integer ob = new Integer(20); is an example of: (CP2)\n(a) Autoboxing   (b) Unboxing   (c) Boxing   (d) Coercion',
              answer: 'Correct Option: (c) Boxing (explicit/manual wrapping using constructor).',
            },
            {
              question: 'MCQ 5. Integer ob = 20; is an example of: (CP2 / Final Test)\n(a) Autoboxing   (b) Unboxing   (c) Boxing   (d) Type Casting',
              answer: 'Correct Option: (a) Autoboxing.',
            },
            {
              question: 'MCQ 6. int a = new Integer(10); is an example of: (Test on String Handling / Final Test)\n(a) Boxing   (b) Unboxing   (c) Autoboxing   (d) Coercion',
              answer: 'Correct Option: (b) Unboxing (the Integer object on the right is automatically unboxed into primitive int a).',
            },
            {
              question: 'MCQ 7. When an object of a Wrapper class is converted to its corresponding primitive data type, it is called: (ICSE 2023)\n(a) Boxing   (b) Explicit type conversion   (c) Unboxing   (d) Implicit type conversion',
              answer: 'Correct Option: (c) Unboxing.',
            },
            {
              question: 'MCQ 8. Integer.valueOf("25") returns: (Test Before Pre)\n(a) Integer object   (b) primitive int   (c) String   (d) character',
              answer: 'Correct Option: (a) Integer object.',
            },
            {
              question: 'MCQ 9. Which method converts a String directly to a primitive int?\n(a) Integer.valueOf()   (b) Integer.parseInt()   (c) Integer.toInt()   (d) String.toInteger()',
              answer: 'Correct Option: (b) Integer.parseInt().',
            },
            {
              question: 'MCQ 10. String.valueOf() converts: (Test on String Handling 2025)\n(a) String to Primitive   (b) String to Object   (c) Character to int   (d) Primitive to String',
              answer: 'Correct Option: (d) Primitive to String (works for int, double, char, boolean, long, float, etc.).',
            },
            {
              question: 'MCQ 11. The function that checks if a character is a letter or digit is: (Full Syllabus Test)\n(a) isLetterOrDigit(String)   (b) isLetterOrDigit(char)   (c) isDigitOrLetter(char)   (d) IsLetterOrDigit(char)',
              answer: 'Correct Option: (b) isLetterOrDigit(char) (called as Character.isLetterOrDigit(ch)).',
            },
            {
              question: 'MCQ 12. Which of the following correctly checks if a character is lowercase? (Final Test)\n(a) Character.islowercase(char)   (b) char.isLowerCase()   (c) char.isLowerCase(char)   (d) Character.isLowerCase(char)',
              answer: 'Correct Option: (d) Character.isLowerCase(char).',
            },
            {
              question: 'MCQ 13. Which method checks if a character is a digit?\n(a) isDigit()   (b) isNumber()   (c) checkDigit()   (d) digit()',
              answer: 'Correct Option: (a) isDigit() (specifically Character.isDigit(char)).',
            },
            {
              question: 'MCQ 14. Which of the following converts "20" to int?\n(a) Integer.parseInt("20")   (b) Integer.valueOf(20)   (c) parseInt(20)   (d) Integer.parseInt(20)',
              answer: 'Correct Option: (a) Integer.parseInt("20"). (Passing an int 20 instead of String "20" to parseInt causes a compile-time error!)',
            },
            {
              question: 'MCQ 15. Which of the following is a composite data type?\n(a) int   (b) float   (c) class   (d) char',
              answer: 'Correct Option: (c) class.',
            },
            {
              question: 'MCQ 16. Which statement is used to bring a package or library class into a Java program? (ICSE 2023)\n(a) include   (b) import   (c) export   (d) extends',
              answer: 'Correct Option: (b) import.',
            },
            {
              question: 'MCQ 17. char ch = \'%\'; System.out.println(!(Character.isLetterOrDigit(ch) || Character.isWhitespace(ch))); prints: (Test 2025)\n(a) %   (b) true   (c) false   (d) Error',
              answer: 'Correct Option: (b) true. Both isLetterOrDigit(\'%\') and isWhitespace(\'%\') are false; !(false || false) = !false = true.',
            },
            {
              question: 'MCQ 18. Predict output: String P = "20", Q = "22"; int a = Integer.parseInt(P); int b = Integer.valueOf(Q); System.out.println(a + "" + b); (ICSE 2023)\n(a) 42   (b) 2022   (c) 2220   (d) 20 22',
              answer: 'Correct Option: (b) 2022. Because "" is between a and b, Java concatenates 20 + "" -> "20", then "20" + 22 -> "2022" (no space!).',
            },
            {
              question: 'MCQ 19. What happens when Integer.parseInt("10.5") executes?\n(a) Returns 10   (b) Returns 11   (c) Compile-time error   (d) Throws NumberFormatException at runtime',
              answer: 'Correct Option: (d) Throws NumberFormatException at runtime.',
            },
            {
              question: 'MCQ 20. What does Character.toUpperCase(\'5\') return?\n(a) Error   (b) \'5\'   (c) 5   (d) \'\\u0000\'',
              answer: 'Correct Option: (b) \'5\'. Non-letter characters are returned unchanged by toUpperCase() and toLowerCase().',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: FIND OUTPUT & FIND ERRORS (18 SOLVED SNIPPETS)
    // =========================================================================
    {
      id: 'c10-library-output-errors',
      title: '6. Find Output & Find Errors (18 Solved Snippets)',
      readTime: '14 min read',
      blocks: [
        {
          heading: 'Set A: Wrapper Class Revision Snippets (From Your Drive Notes)',
          qa: [
            {
              question: 'Snippet 1 (Revision Snippets Q1):\nSystem.out.println(Integer.parseInt("123"));',
              answer: 'Parses valid numeric String "123" into primitive int 123 and prints:',
              code: `123`,
            },
            {
              question: 'Snippet 2 (Revision Snippets Q2):\nSystem.out.println(Integer.parseInt("123A"));',
              answer: 'Runtime Error: throws java.lang.NumberFormatException because \'A\' is not a valid base-10 digit.',
            },
            {
              question: 'Snippet 3 (Revision Snippets Q3 — Tricky!):\nSystem.out.println(Character.isUpperCase(\'a\' - 32) + "" + Character.toUpperCase(\'a\'));',
              answer: 'Step 1: \'a\' - 32 evaluates to int 97 - 32 = 65 (ASCII code of \'A\'). Java’s Character.isUpperCase(int codePoint) accepts 65 and returns true!\nStep 2: Character.toUpperCase(\'a\') returns \'A\'.\nStep 3: true + "" + \'A\' concatenates into:',
              code: `trueA`,
            },
            {
              question: 'Snippet 4 (Revision Snippets Q4):\nchar ch = \'#\';\nboolean a = Character.isLetterOrDigit(ch);\nboolean b = Character.isWhitespace(ch);\nif (!(a || b)) System.out.println("SP"); else System.out.println("NONE");',
              answer: 'a = false, b = false → a || b = false → !(false) = true. Prints:',
              code: `SP`,
            },
          ],
        },
        {
          heading: 'Set B: Mixed Conversion & Concatenation Traps (Tests & Board Papers)',
          qa: [
            {
              question: 'Snippet 5 (Class 10 MCQ & Snippets Test Q9):\nString a = "10"; String b = "20";\nSystem.out.println(Integer.parseInt(a) + Integer.valueOf(b) + a + b);',
              answer: 'Evaluates strictly left-to-right:\n1) Integer.parseInt("10") = 10 (int)\n2) Integer.valueOf("20") = Integer(20), unboxed to 20 (int)\n3) 10 + 20 = 30 (numeric addition!)\n4) 30 + "10" = "3010" (String concatenation)\n5) "3010" + "20" = "301020"',
              code: `301020`,
            },
            {
              question: 'Snippet 6 (ICSE 2023 Q2-iv):\n(a) System.out.println(Character.toUpperCase(\'a\'));\n(b) System.out.println(Character.isLetterOrDigit(\'#\'));',
              answer: '(a) A\n(b) false',
            },
            {
              question: 'Snippet 7 (Reverse Order of Concatenation):\nString a = "10", b = "20";\nSystem.out.println(a + b + Integer.parseInt(a) + Integer.valueOf(b));',
              answer: 'Because a + b starts with Strings: "10" + "20" = "1020", then "1020" + 10 = "102010", then + 20 = "10201020"! (Compare with Snippet 5!)',
              code: `10201020`,
            },
            {
              question: 'Snippet 8 (Double & Integer Parsing Arithmetic):\ndouble d = Double.parseDouble("12.5");\nint n = Integer.parseInt("4");\nSystem.out.println(d + n + " = " + String.valueOf(n) + Double.toString(d));',
              answer: 'd + n = 16.5 (double). Then concatenated with " = " + "4" + "12.5":',
              code: `16.5 = 412.5`,
            },
            {
              question: 'Snippet 9 (Character Alternating Case — Test on String Handling 2025 Q9):\nString s = "JAVAPROGRAM", res = "";\nfor (int i = 0; i < s.length(); i++) {\n    if (i % 2 == 0) res += Character.toUpperCase(s.charAt(i));\n    else res += Character.toLowerCase(s.charAt(i));\n}\nSystem.out.println(res);',
              answer: 'Even indices (0,2,4,6,8,10) uppercase; odd indices (1,3,5,7,9) lowercase:',
              code: `JaVaPrOgRaM`,
            },
            {
              question: 'Snippet 10 (Character Whitespace & Digit Check):\nSystem.out.println(Character.isWhitespace(\'\\t\'));\nSystem.out.println(Character.isWhitespace(\'\\n\'));\nSystem.out.println(Character.isDigit(\'9\'));\nSystem.out.println(Character.isDigit(9));',
              answer: 'Careful on line 4! Character.isDigit(9) checks Unicode code point 9 (the horizontal tab \'\\t\'), NOT the digit character \'9\' (ASCII 57)! Output:\ntrue\ntrue\ntrue\nfalse',
            },
            {
              question: 'Snippet 11 (Char Addition vs String.valueOf):\nchar c1 = \'A\', c2 = \'B\';\nSystem.out.println(c1 + c2);\nSystem.out.println(String.valueOf(c1) + String.valueOf(c2));',
              answer: 'Line 1 adds ASCII values: 65 + 66 = 131.\nLine 2 converts each char to String first: "A" + "B" = "AB".',
              code: `131
AB`,
            },
            {
              question: 'Snippet 12 (Counting Digits of an Integer Using toString):\nint num = 45089;\nString s = Integer.toString(num);\nSystem.out.println(s.length() + " " + s.charAt(0) + " " + s.charAt(s.length() - 1));',
              answer: 's is "45089" (length 5, first char \'4\', last char \'9\'). Output:',
              code: `5 4 9`,
            },
          ],
        },
        {
          heading: 'Set C: Find & Classify Errors (Compile-Time vs Runtime)',
          qa: [
            {
              question: 'Error 1:\nString s = Float.toString(12.3);',
              answer: 'Compile-Time Error: 12.3 is a double literal by default, and Float.toString() requires a float parameter (lossy conversion from double to float).\nFix: Write Float.toString(12.3f); or Double.toString(12.3);.',
            },
            {
              question: 'Error 2:\nint x = Integer.parseInt(" 25 ");',
              answer: 'Runtime Error (NumberFormatException): Integer.parseInt() does NOT allow leading or trailing spaces.\nFix: Write Integer.parseInt(" 25 ".trim());.',
            },
            {
              question: 'Error 3:\nString s = "121";\nint n = (int) s;',
              answer: 'Compile-Time Error: incompatible types — String cannot be type-cast to primitive int using (int).\nFix: Use int n = Integer.parseInt(s);.',
            },
            {
              question: 'Error 4:\nchar ch = \'a\';\nboolean b = Character.isLetter("a");',
              answer: 'Compile-Time Error: Character.isLetter() expects a char (\'a\'), not a String ("a").\nFix: Character.isLetter(\'a\') or Character.isLetter(ch).',
            },
            {
              question: 'Error 5:\nInteger ob = null;\nint x = ob;',
              answer: 'Runtime Error (NullPointerException): Unboxing a null Wrapper reference calls ob.intValue() internally, which crashes with NullPointerException!',
            },
            {
              question: 'Error 6:\ndouble d = Double.parseDouble("45.67kg");',
              answer: 'Runtime Error (NumberFormatException): Trailing non-numeric characters "kg" cannot be parsed as a double.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: COMPLETE PROGRAMMING BANK (8 SOLVED PROGRAMS)
    // =========================================================================
    {
      id: 'c10-library-programs',
      title: '7. Complete Programming Bank (8 Solved Board-Style Programs)',
      readTime: '20 min read',
      blocks: [
        {
          heading: 'Program 1: Single Character Classifier & Case Converter',
          paragraphs: [
            'Write a Java program to accept a single character from the user and identify whether it is an Uppercase Letter, Lowercase Letter, Digit, Whitespace, or Special Character. If it is a letter, also print its opposite case and ASCII value.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Character Classifier',
              answer: 'Uses Scanner.nextLine().charAt(0) instead of next().charAt(0) so that even a space character \' \' can be read properly!',
              code: `import java.util.Scanner;

class CharClassifier {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter any single character: ");
        char ch = sc.nextLine().charAt(0); // nextLine() allows capturing space too!

        System.out.println("ASCII Value: " + (int) ch);

        if (Character.isUpperCase(ch)) {
            System.out.println("Type: Uppercase Letter");
            System.out.println("Lowercase form: " + Character.toLowerCase(ch));
        } else if (Character.isLowerCase(ch)) {
            System.out.println("Type: Lowercase Letter");
            System.out.println("Uppercase form: " + Character.toUpperCase(ch));
        } else if (Character.isDigit(ch)) {
            System.out.println("Type: Digit");
        } else if (Character.isWhitespace(ch)) {
            System.out.println("Type: Whitespace Character");
        } else {
            System.out.println("Type: Special Character");
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 2: Count Uppercase, Lowercase, Digits, Spaces & Special Characters in a Sentence',
          paragraphs: [
            'Accept a line of text from the user and count the exact number of uppercase letters, lowercase letters, digits, whitespace characters, and special characters using Character class methods.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Sentence Character Counter',
              answer: 'Every character falls cleanly into one of the five mutually exclusive branches.',
              code: `import java.util.Scanner;

class SentenceCounter {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String s = sc.nextLine();

        int upper = 0, lower = 0, digits = 0, spaces = 0, special = 0;

        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (Character.isUpperCase(ch)) upper++;
            else if (Character.isLowerCase(ch)) lower++;
            else if (Character.isDigit(ch)) digits++;
            else if (Character.isWhitespace(ch)) spaces++;
            else special++;
        }

        System.out.println("Uppercase Letters : " + upper);
        System.out.println("Lowercase Letters : " + lower);
        System.out.println("Digits            : " + digits);
        System.out.println("Whitespaces       : " + spaces);
        System.out.println("Special Characters: " + special);
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 3: Toggle Case & Sum All Digits Embedded in a String',
          paragraphs: [
            'Input an alphanumeric string (e.g., "Pi2026 & Pixels99!"). Toggle the case of every letter, leave non-letters unchanged, and compute the sum of all digit characters present using Character.isDigit() and Integer.parseInt().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Toggle Case & Digit Sum',
              answer: 'Converts each digit char to a String via String.valueOf(ch) before passing to Integer.parseInt().',
              code: `import java.util.Scanner;

class ToggleAndSumDigits {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String s = sc.nextLine();

        String toggled = "";
        int digitSum = 0;

        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (Character.isUpperCase(ch)) {
                toggled += Character.toLowerCase(ch);
            } else if (Character.isLowerCase(ch)) {
                toggled += Character.toUpperCase(ch);
            } else {
                toggled += ch;
                if (Character.isDigit(ch)) {
                    digitSum += Integer.parseInt(String.valueOf(ch));
                }
            }
        }

        System.out.println("Toggled String: " + toggled);
        System.out.println("Sum of Digits : " + digitSum);
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 4: Strong Password Validator (Real-World Character Class Application)',
          paragraphs: [
            'Check whether a user-entered password is STRONG based on all 5 rules: (1) Length >= 8, (2) At least one uppercase letter, (3) At least one lowercase letter, (4) At least one digit, (5) At least one special character, and (6) NO whitespace.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Password Validator',
              answer: 'Demonstrates every single boolean check method of the Character wrapper class in one cohesive program.',
              code: `import java.util.Scanner;

class PasswordValidator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter password to validate: ");
        String pwd = sc.nextLine();

        boolean hasUpper = false, hasLower = false, hasDigit = false;
        boolean hasSpecial = false, hasSpace = false;

        for (int i = 0; i < pwd.length(); i++) {
            char ch = pwd.charAt(i);
            if (Character.isUpperCase(ch)) hasUpper = true;
            else if (Character.isLowerCase(ch)) hasLower = true;
            else if (Character.isDigit(ch)) hasDigit = true;
            else if (Character.isWhitespace(ch)) hasSpace = true;
            else hasSpecial = true;
        }

        if (pwd.length() >= 8 && hasUpper && hasLower && hasDigit && hasSpecial && !hasSpace) {
            System.out.println("Strong Password!");
        } else {
            System.out.println("Weak Password! Requirements missing:");
            if (pwd.length() < 8) System.out.println("- Minimum 8 characters required");
            if (!hasUpper) System.out.println("- At least 1 uppercase letter required");
            if (!hasLower) System.out.println("- At least 1 lowercase letter required");
            if (!hasDigit) System.out.println("- At least 1 digit required");
            if (!hasSpecial) System.out.println("- At least 1 special character required");
            if (hasSpace) System.out.println("- Spaces are not allowed");
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 5: String-to-Number Billing & Wrapper Formatting',
          paragraphs: [
            'Accept product quantity and unit price as Strings (e.g., from a text field), parse them using Integer.parseInt() and Double.parseDouble(), compute the total bill with 18% GST, and display the integer and fractional parts separately using String.valueOf().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for String-Based Billing',
              answer: 'Uses .trim() before parsing to avoid accidental NumberFormatException from spaces.',
              code: `import java.util.Scanner;

class StringBillParser {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter quantity (as text): ");
        String qtyStr = sc.nextLine().trim();
        System.out.print("Enter unit price (as text): ");
        String priceStr = sc.nextLine().trim();

        int qty = Integer.parseInt(qtyStr);
        double price = Double.parseDouble(priceStr);

        double subtotal = qty * price;
        double finalBill = subtotal + (0.18 * subtotal);

        String billText = String.valueOf(finalBill);
        int dot = billText.indexOf('.');
        String rupees = billText.substring(0, dot);
        String paise = billText.substring(dot + 1);

        System.out.println("Final Bill (incl. 18% GST): Rs. " + billText);
        System.out.println("Whole Rupees Part: " + rupees + " | Fractional Part: " + paise);
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 6: Concatenate Two Numbers & Swap First/Last Digits Using Wrapper Conversions',
          paragraphs: [
            'Input two positive integers a and b. (a) Join them side-by-side into a single long number using Integer.toString() and Long.parseLong() (e.g., 45 and 892 → 45892) and check if the joined number is even or odd. (b) Swap the first and last digits of a using String conversion.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Number Concatenation & Digit Swap',
              answer: 'Shows why converting primitives to Strings via toString() makes digit-position problems super clean.',
              code: `import java.util.Scanner;

class WrapperNumberOps {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter two positive integers: ");
        int a = sc.nextInt(), b = sc.nextInt();

        // Part (a): Concatenate a and b, then parse back to long
        String joinedStr = Integer.toString(a) + Integer.toString(b);
        long joinedNum = Long.parseLong(joinedStr);
        System.out.println("Joined Number = " + joinedNum
            + " (" + (joinedNum % 2 == 0 ? "Even" : "Odd") + ")");

        // Part (b): Swap first and last digits of a
        String s = String.valueOf(a);
        if (s.length() == 1) {
            System.out.println("Swapped a = " + a);
        } else {
            String swappedStr = s.charAt(s.length() - 1)
                + s.substring(1, s.length() - 1)
                + s.charAt(0);
            int swappedNum = Integer.parseInt(swappedStr);
            System.out.println("After swapping first & last digits of " + a + " = " + swappedNum);
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 7: Extract & Sum Multi-Digit Numbers Hidden Inside a Mixed String',
          paragraphs: [
            'Given a string containing letters, symbols, and multi-digit numbers (e.g., "Java10 and ICSE2026 score 99!"), extract every continuous numeric sequence using Character.isDigit(), parse it with Integer.parseInt(), and print the sum (10 + 2026 + 99 = 2135).',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Extracting Embedded Numbers',
              answer: 'Appending a trailing space ensures a number at the very end of the string is also parsed and added.',
              code: `import java.util.Scanner;

class ExtractEmbeddedNumbers {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter mixed text: ");
        String s = sc.nextLine() + " "; // Sentinel space flushes trailing number

        String numBuf = "";
        int total = 0;

        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (Character.isDigit(ch)) {
                numBuf += ch;
            } else if (!numBuf.isEmpty()) {
                int val = Integer.parseInt(numBuf);
                System.out.println("Extracted number: " + val);
                total += val;
                numBuf = "";
            }
        }
        System.out.println("Sum of all extracted numbers = " + total);
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 8: Menu-Driven Character & ASCII Utility (ICSE Section B Style)',
          paragraphs: [
            'Write a menu-driven program using switch-case to: (1) Display all uppercase letters A–Z along with their ASCII codes, or (2) Accept a character and display the next 5 characters in the ASCII table along with whether each is a letter, digit, or special character.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Menu-Driven Character Utility',
              answer: 'Combines switch-case, ASCII casting, and Character classification methods cleanly.',
              code: `import java.util.Scanner;

class CharMenu {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.println("1. Print A-Z with ASCII codes");
        System.out.println("2. Inspect next 5 characters after an input character");
        System.out.print("Enter choice (1 or 2): ");
        int choice = sc.nextInt();

        switch (choice) {
            case 1:
                for (char ch = 'A'; ch <= 'Z'; ch++) {
                    System.out.println(ch + " -> " + (int) ch);
                }
                break;

            case 2:
                System.out.print("Enter a starting character: ");
                char start = sc.next().charAt(0);
                for (int i = 1; i <= 5; i++) {
                    char nextCh = (char) (start + i);
                    String type;
                    if (Character.isLetter(nextCh)) type = "Letter";
                    else if (Character.isDigit(nextCh)) type = "Digit";
                    else if (Character.isWhitespace(nextCh)) type = "Whitespace";
                    else type = "Special Character";
                    System.out.println(nextCh + " (ASCII " + (int) nextCh + ") -> " + type);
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
      ],
    },
  ],
};