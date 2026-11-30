export const oopExceptionsObjectsTopic = {
  id: 'c11-oop-exceptions-objects',
  title: 'OOP, Exception Handling & Object Passing',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: ISC OOP ARCHITECTURE, STATIC VS NON-STATIC & CLASS DESIGN
    // =========================================================================
    {
      id: 'c11-oop-architecture-design',
      title: '1. ISC OOP Review: JVM, Static vs Non-Static, this & Class-Design Blueprint',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'Java Execution Model & Memory Areas (ISC Theory Foundation)',
          paragraphs: [
            'Java achieves platform independence ("Write Once, Run Anywhere") through a two-stage pipeline: the Java Compiler (javac) converts .java source code into platform-independent Bytecode (.class), and the Java Virtual Machine (JVM) interprets and JIT-compiles that bytecode into native machine instructions.',
            'At runtime, the JVM organizes memory into three regions relevant to ISC Class 11–12: Method Area / MetaSpace (stores class bytecode and static members), Heap Memory (stores all objects and arrays allocated with new), and Stack Memory (stores method call frames, parameters, and local variables — crucial for Recursion!).',
          ],
          table: {
            headers: ['Basis of Difference', 'Static Variable (Class Variable)', 'Non-Static Variable (Instance Variable)'],
            rows: [
              ['Declaration', 'Declared inside a class WITH the static keyword.', 'Declared inside a class WITHOUT the static keyword.'],
              ['Ownership', 'Belongs to the entire class, shared across all objects.', 'Belongs individually to each object (instance).'],
              ['Memory Copies', 'Only ONE single copy is created in Class Memory (MetaSpace) when the class loads.', 'A separate copy is created in Heap Memory for every object instantiated with new.'],
              ['How Accessed', 'Directly inside static/non-static methods or via ClassName.varName.', 'Directly inside non-static methods; requires an object reference (obj.varName) inside static methods like main().'],
            ],
          },
        },
        {
          heading: 'The Standard ISC Section B Class-Design Pattern',
          paragraphs: [
            'Nearly every ISC Class 11 & Class 12 programming question specifies an exact Class Name, Data Members, Constructors, and Member Methods. Following this blueprint avoids losing easy structure marks:',
          ],
          steps: [
            'Match every identifier exactly (class name, variable names, method names, return types, and parameter lists — Java is case-sensitive).',
            'Initialize all instance variables cleanly in the constructor (and allocate arrays with new inside parameterized constructors when size is passed).',
            'Use this.varName whenever a constructor or method parameter shares the same name as an instance variable (resolving variable shadowing).',
            'Validate input ranges whenever the problem specifies constraints (e.g., 0 < m < n < 30000 or 9 < N < 50 with N even) and display a clear message for invalid inputs.',
            'Always invoke the methods in the specified sequence inside main() (unless the paper explicitly states "main() need not be written").',
          ],
          callout: {
            type: 'tip',
            title: 'Compile-Time vs Run-Time vs Logical Errors',
            text: '• Compile-Time (Syntax) Errors: Detected by javac before running (missing semicolon, type mismatch, undeclared symbol, unhandled checked exception).\n• Run-Time Errors (Exceptions): Occur during execution (division by zero, array out-of-bounds, null reference) — handled via Java Exception Handling.\n• Logical Errors: Program compiles and runs cleanly, but produces incorrect output due to flawed logic.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: EXCEPTION HANDLING FUNDAMENTALS, HIERARCHY & 5 KEYWORDS
    // =========================================================================
    {
      id: 'c11-exceptions-fundamentals',
      title: '2. Exception Handling: Hierarchy, Checked vs Unchecked & 5 Keywords',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'What is an Exception & Exception Handling?',
          paragraphs: [
            'An Exception is an abnormal event (runtime error) that disrupts the normal flow of a Java program during execution — such as dividing an integer by zero (ArithmeticException), reading past the end of an array (ArrayIndexOutOfBoundsException), or failing to open a missing file (IOException).',
            'Exception Handling is Java’s built-in object-oriented mechanism to detect and gracefully recover from runtime errors so that the normal flow of the application is maintained instead of crashing abruptly.',
          ],
          codeTitle: 'Java Exception Class Hierarchy (java.lang.Throwable)',
          code: `                      java.lang.Object
                             |
                    java.lang.Throwable
                     /               \\
                    /                 \\
         java.lang.Exception      java.lang.Error (Irrecoverable)
          /              \\         ├── OutOfMemoryError
         /                \\        ├── StackOverflowError
   Checked Exceptions   RuntimeException (Unchecked)
   (Compile-Time)       (Run-Time)
   ├── IOException      ├── ArithmeticException
   ├── FileNotFoundEx.  ├── NullPointerException
   ├── EOFException     ├── ArrayIndexOutOfBoundsException
   └── SQLException     ├── StringIndexOutOfBoundsException
                        ├── NumberFormatException
                        └── InputMismatchException`,
        },
        {
          heading: 'Three Categories of Throwable (Oracle / ISC Classification)',
          table: {
            headers: ['Category', 'Definition & Inheritance', 'When Checked', 'Common Examples'],
            rows: [
              ['1. Checked Exception', 'Classes that inherit directly from Exception (excluding RuntimeException and Error). Must be either caught with try-catch or declared with throws.', 'Checked at COMPILE-TIME by javac.', 'IOException, FileNotFoundException, EOFException, SQLException, ClassNotFoundException'],
              ['2. Unchecked Exception', 'Classes that inherit from RuntimeException. Typically caused by programming bugs; compiler does not force handling.', 'Checked at RUN-TIME by JVM.', 'ArithmeticException, NullPointerException, ArrayIndexOutOfBoundsException, StringIndexOutOfBoundsException, NumberFormatException'],
              ['3. Error', 'Serious, irrecoverable system/JVM failures that user applications should not attempt to catch.', 'Unchecked (Run-Time).', 'OutOfMemoryError, StackOverflowError, VirtualMachineError, AssertionError'],
            ],
          },
        },
        {
          heading: 'The Five Keywords of Exception Handling in Java',
          table: {
            headers: ['Keyword', 'Role & Rules'],
            rows: [
              ['try', 'Encloses the risky code block that might raise an exception. Cannot be used alone — MUST be followed by at least one catch block, a finally block, or both.'],
              ['catch', 'Follows a try block and handles a specific exception type if thrown. Cannot exist alone without a preceding try block. Multiple catch blocks are allowed.'],
              ['finally', 'Optional cleanup block following try/catch. Executes ALWAYS — whether an exception occurs, is caught, or is NOT caught (ideal for closing files/scanners).'],
              ['throw', 'Used INSIDE a method body to explicitly create and throw a single exception object (e.g., throw new ArithmeticException("Invalid");).'],
              ['throws', 'Used in a method header/signature to declare one or more exception classes that the method might propagate to its caller (e.g., void read() throws IOException).'],
            ],
          },
        },
        {
          heading: 'Common Java Exceptions & Their Causes (Quick Exam Reference)',
          table: {
            headers: ['Exception Class', 'Typical Cause in Java'],
            rows: [
              ['ArithmeticException', 'Integer division or modulo by zero (e.g., 100 / 0 or 10 % 0). Note: double 10.0 / 0.0 yields Infinity, not an exception!'],
              ['NullPointerException', 'Invoking a method or accessing a field on a null object reference (e.g., String s = null; s.length();).'],
              ['ArrayIndexOutOfBoundsException', 'Accessing an array index < 0 or >= arr.length.'],
              ['StringIndexOutOfBoundsException', 'Accessing a String index < 0 or >= str.length() in charAt() or substring().'],
              ['NumberFormatException', 'Passing a non-numeric String to Integer.parseInt() or Double.parseDouble() (e.g., Integer.parseInt("12A")).'],
              ['InputMismatchException', 'Entering text like "abc" when Scanner expects sc.nextInt().'],
              ['IOException / FileNotFoundException / EOFException', 'Input/output failures while reading or writing files (checked exceptions in java.io).'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: TRY-CATCH, MULTIPLE CATCH, FINALLY & THROW VS THROWS
    // =========================================================================
    {
      id: 'c11-exceptions-code-throw-throws',
      title: '3. try-catch, Multiple catch, finally & throw vs throws (Worked Code)',
      readTime: '11 min read',
      blocks: [
        {
          heading: '1. Basic try-catch & Multiple catch Blocks',
          paragraphs: [
            'When an exception occurs inside a try block, Java immediately stops executing the remaining statements inside try and jumps to the FIRST matching catch block. Once handled, execution continues normally with the statements after the try-catch structure.',
          ],
          codeTitle: 'JavaException.java & MultipleCatchBlock1.java (From Drive Notes)',
          code: `// Example 1: Basic try-catch
public class JavaException {
    public static void main(String args[]) {
        try {
            int data = 100 / 0; // Raises ArithmeticException
            System.out.println("This line is skipped!");
        } catch (ArithmeticException e) {
            System.out.println(e);
        }
        System.out.println("rest of the code...");
    }
}

// Example 2: Multiple catch Blocks (Specific -> General order!)
public class MultipleCatchBlock1 {
    public static void main(String[] args) {
        try {
            int a[] = new int[5];
            a[5] = 30 / 0; // RHS (30 / 0) evaluates FIRST -> ArithmeticException!
        } catch (ArithmeticException e) {
            System.out.println("Arithmetic Exception occurs");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("ArrayIndexOutOfBounds Exception occurs");
        } catch (Exception e) {
            System.out.println("Parent Exception occurs");
        }
        System.out.println("rest of the code");
    }
}`,
          output: `java.lang.ArithmeticException: / by zero
rest of the code...

Arithmetic Exception occurs
rest of the code`,
          callout: {
            type: 'warning',
            title: 'Two Subtle Exam Traps in Multiple catch Blocks!',
            text: '1) Order Rule: Always place more specific child exceptions (like ArithmeticException) BEFORE parent catch(Exception e). Putting catch(Exception e) first makes all subsequent catch blocks unreachable → COMPILE-TIME ERROR!\n2) Evaluation Order in a[5] = 30 / 0: Java evaluates the right-hand side (30 / 0) BEFORE assigning into a[5], so ArithmeticException fires first — NOT ArrayIndexOutOfBoundsException!',
          },
        },
        {
          heading: '2. The finally Block (Guaranteed Cleanup)',
          paragraphs: [
            'The finally block executes regardless of whether the try block succeeds cleanly, throws a caught exception, or throws an uncaught exception. The ONLY cases where finally does NOT execute are if System.exit(0) is called or the JVM crashes fatally.',
          ],
          codeTitle: 'TestFinallyBlock.java (From Drive Notes)',
          code: `class TestFinallyBlock {
    public static void main(String args[]) {
        try {
            int data = 25 / 5; // No exception thrown here
            System.out.println(data);
        } catch (NullPointerException e) {
            System.out.println(e); // Skipped because no exception occurred
        } finally {
            System.out.println("finally block is always executed");
        }
        System.out.println("rest of the code...");
    }
}`,
          output: `5
finally block is always executed
rest of the code...`,
        },
        {
          heading: '3. Difference Between throw and throws (High-Frequency 5-Point ISC Table)',
          table: {
            headers: ['Basis of Difference', 'throw', 'throws'],
            rows: [
              ['1. Purpose / Definition', 'Explicitly throws an exception object inside a method or block of code.', 'Declares exceptions in a method header that might occur during execution (does NOT throw by itself).'],
              ['2. Exception Propagation', 'Mainly used to throw unchecked exceptions directly (throwing a checked exception still requires handling or throws).', 'Declares both checked and unchecked exceptions; specifically used to propagate checked exceptions up to the caller.'],
              ['3. Syntax', 'Followed by an exception OBJECT instance (e.g., throw new ArithmeticException("msg");).', 'Followed by exception CLASS NAME(s) (e.g., throws IOException, SQLException).'],
              ['4. Placement', 'Used INSIDE a method or constructor body.', 'Used WITH the method or constructor signature/header.'],
              ['5. Multiplicity', 'Can throw ONLY ONE exception at a time.', 'Can declare MULTIPLE comma-separated exception classes (e.g., main() throws IOException, SQLException).'],
            ],
          },
        },
        {
          heading: '4. Worked Examples: throw vs throws',
          codeTitle: 'TestThrow.java & TestThrows.java (From Drive Notes)',
          code: `// Example A: Using throw to enforce custom validation
public class TestThrow {
    public static void checkNum(int num) {
        if (num < 1) {
            throw new ArithmeticException("Number is negative, cannot calculate square");
        } else {
            System.out.println("Square of " + num + " is " + (num * num));
        }
    }

    public static void main(String[] args) {
        try {
            checkNum(-3);
        } catch (ArithmeticException e) {
            System.out.println("Caught: " + e.getMessage());
        }
        System.out.println("Rest of the code..");
    }
}

// Example B: Using throws in method header + handling in caller
public class TestThrows {
    public static int divideNum(int m, int n) throws ArithmeticException {
        int div = m / n;
        return div;
    }

    public static void main(String[] args) {
        TestThrows obj = new TestThrows();
        try {
            System.out.println(obj.divideNum(45, 0));
        } catch (ArithmeticException e) {
            System.out.println("Number cannot be divided by 0");
        }
        System.out.println("Rest of the code..");
    }
}`,
          output: `Caught: Number is negative, cannot calculate square
Rest of the code..

Number cannot be divided by 0
Rest of the code..`,
          callout: {
            type: 'tip',
            title: 'What if TestThrow Did NOT Have try-catch in main()?',
            text: 'If checkNum(-3) is called directly without try-catch, the JVM prints the ArithmeticException stack trace and terminates immediately — so "Rest of the code.." would NEVER execute!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: OBJECT PASSING & CALL BY REFERENCE IN JAVA
    // =========================================================================
    {
      id: 'c11-object-passing-reference',
      title: '4. Object Passing & Returning Objects (Call by Reference Concepts)',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'How Object Passing Works in Memory (Call by Reference)',
          paragraphs: [
            'In Java, primitive arguments (int, double, char, boolean) are passed by value — a copy of the number is sent, so modifying the formal parameter never affects the caller’s variable.',
            'When you pass an OBJECT (or an Array) as a parameter to a method, Java passes the reference (memory address) pointing to that Heap object. Inside the called method, the formal parameter points to the EXACT SAME object in Heap Memory — so you can read all of its fields (even private fields of the same class!) and any changes made to its fields reflect directly on the caller’s original object.',
          ],
          codeTitle: 'Heap Memory Model When Calling T3.addTime(T1, T2)',
          code: `  main() Stack References               Heap Memory (TimeCalc Objects)
  -----------------------               ------------------------------
  T1  ------------------------------>   [ hours = 2, minutes = 45 ]
  T2  ------------------------------>   [ hours = 3, minutes = 30 ]
  T3  ------------------------------>   [ hours = 0, minutes = 0  ]
                                              ^
  Inside T3.addTime(TimeCalc A, TimeCalc B):  |
    this  ------------------------------------+   (writes result: 6 hrs 15 mins)
    A     ---> points to T1's object
    B     ---> points to T2's object`,
        },
        {
          heading: 'Three Standard ISC Object-Passing Patterns',
          table: {
            headers: ['Pattern', 'Method Signature Example', 'How It Works in main()'],
            rows: [
              ['1. Store Result in Current Object (2 Input Objects)', 'void addTime(TimeCalc T1, TimeCalc T2)', 'Create T1, T2, and result object T3; call T3.addTime(T1, T2); then T3.display();. Inside addTime(), unqualified fields (hours, minutes) belong to T3 (this).'],
              ['2. Transform 1 Passed Object Into Current Object', 'void findTranspose(TransMat P)', 'Create source object A (m × n) and target object B (n × m); call B.findTranspose(A); then B.show();.'],
              ['3. Return a Newly Created Object', 'Complex add(Complex other)', 'Inside method: create Complex res = new Complex(r, i); return res;. In main(): Complex c3 = c1.add(c2);.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Critical Dimension Rule for Object-Passing Arrays & Matrices!',
            text: 'When passing arrays or matrices between objects — such as TransMat (m × n transposed to n × m) or MergeArray (size s1 + size s2) — ALWAYS construct the destination object with the CORRECT target dimensions BEFORE calling the object-passing method! Otherwise you will trigger ArrayIndexOutOfBoundsException.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: SOLVED OBJECT-PASSING PROGRAMS — SET A (Q1 – Q5)
    // =========================================================================
    {
      id: 'c11-object-passing-set-a',
      title: '5. Solved Object-Passing Programs — Set A (TimeCalc, TransMat, Distance, MixString, PrimeDigits)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Question 1: TimeCalc (Add Two Time Durations — 60 mins = 1 hr)',
          paragraphs: [
            'Design class TimeCalc with int hours, int minutes; constructor TimeCalc(int h, int m); void display() printing "X hours Y minutes"; void addTime(TimeCalc T1, TimeCalc T2) storing sum in current object; and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for TimeCalc (Practice Set Q1)',
              answer: 'Carry extra hours using totalMin / 60 and keep leftover minutes using totalMin % 60.',
              code: `import java.util.Scanner;

class TimeCalc {
    int hours, minutes;

    TimeCalc(int h, int m) {
        hours = h;
        minutes = m;
    }

    void addTime(TimeCalc T1, TimeCalc T2) {
        int totalMin = T1.minutes + T2.minutes;
        minutes = totalMin % 60;
        hours = T1.hours + T2.hours + (totalMin / 60);
    }

    void display() {
        System.out.println(hours + " hours " + minutes + " minutes");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter Time 1 (hours minutes): ");
        TimeCalc t1 = new TimeCalc(sc.nextInt(), sc.nextInt());
        System.out.print("Enter Time 2 (hours minutes): ");
        TimeCalc t2 = new TimeCalc(sc.nextInt(), sc.nextInt());

        TimeCalc t3 = new TimeCalc(0, 0);
        t3.addTime(t1, t2);

        System.out.print("Sum of Times: ");
        t3.display();
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 2: TransMat (Matrix Transpose via Passed Object P)',
          paragraphs: [
            'Design class TransMat with int mat[][], int m, int n; TransMat(int mm, int nn); void fillArray(); void findTranspose(TransMat P) storing transpose of P.mat into current object’s mat; void show(); and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for TransMat (Practice Set Q2)',
              answer: 'Notice in main(): original matrix A has order (r, c), so target transpose object B MUST be constructed with flipped dimensions (c, r)!',
              code: `import java.util.Scanner;

class TransMat {
    int mat[][];
    int m, n;

    TransMat(int mm, int nn) {
        m = mm;
        n = nn;
        mat = new int[m][n];
    }

    void fillArray() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + (m * n) + " matrix elements:");
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                mat[i][j] = sc.nextInt();
            }
        }
    }

    void findTranspose(TransMat P) {
        for (int i = 0; i < P.m; i++) {
            for (int j = 0; j < P.n; j++) {
                this.mat[j][i] = P.mat[i][j];
            }
        }
    }

    void show() {
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                System.out.print(mat[i][j] + "\\t");
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter rows and columns: ");
        int r = sc.nextInt(), c = sc.nextInt();

        TransMat original = new TransMat(r, c);
        original.fillArray();

        TransMat transposed = new TransMat(c, r); // Dimensions flipped to c x r!
        transposed.findTranspose(original);

        System.out.println("Original Matrix:");
        original.show();
        System.out.println("Transpose Matrix:");
        transposed.show();
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 3: Distance (Add Two Distances — 1000 m = 1 km)',
          paragraphs: [
            'Design class Distance with int km, int m; default constructor Distance(); void input(); void addDist(Distance D1, Distance D2) ensuring meters <= 999; void printDist(); and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Distance (Practice Set Q3)',
              answer: 'Converts every 1000 meters into 1 km using totalM / 1000 and totalM % 1000.',
              code: `import java.util.Scanner;

class Distance {
    int km, m;

    Distance() {
        km = 0;
        m = 0;
    }

    void input() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter kilometers and meters: ");
        km = sc.nextInt();
        m = sc.nextInt();
    }

    void addDist(Distance D1, Distance D2) {
        int totalM = D1.m + D2.m;
        m = totalM % 1000;
        km = D1.km + D2.km + (totalM / 1000);
    }

    void printDist() {
        System.out.println(km + " km " + m + " m");
    }

    public static void main(String[] args) {
        Distance d1 = new Distance();
        Distance d2 = new Distance();
        Distance d3 = new Distance();

        System.out.println("Distance 1:"); d1.input();
        System.out.println("Distance 2:"); d2.input();
        d3.addDist(d1, d2);

        System.out.print("Total Distance: ");
        d3.printDist();
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 4: MixString (Alternate Character Interleaving — "CAT" + "DOG" → "CDAOTG")',
          paragraphs: [
            'Design class MixString with String word, int len; default constructor MixString(); void acceptWord(); void mix(MixString S1, MixString S2) interleaving characters and appending any remaining tail of the longer word; void display(); and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for MixString (Practice Set Q4)',
              answer: 'Loops up to minLen = Math.min(S1.len, S2.len), appends alternating characters, then concatenates the leftover substring of the longer word.',
              code: `import java.util.Scanner;

class MixString {
    String word;
    int len;

    MixString() {
        word = "";
        len = 0;
    }

    void acceptWord() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a word in uppercase: ");
        word = sc.next().toUpperCase();
        len = word.length();
    }

    void mix(MixString S1, MixString S2) {
        int minLen = Math.min(S1.len, S2.len);
        String res = "";
        for (int i = 0; i < minLen; i++) {
            res += S1.word.charAt(i);
            res += S2.word.charAt(i);
        }
        if (S1.len > minLen) res += S1.word.substring(minLen);
        if (S2.len > minLen) res += S2.word.substring(minLen);

        this.word = res;
        this.len = res.length();
    }

    void display() {
        System.out.println("Word: " + word + " (Length: " + len + ")");
    }

    public static void main(String[] args) {
        MixString s1 = new MixString();
        MixString s2 = new MixString();
        MixString s3 = new MixString();

        s1.acceptWord();
        s2.acceptWord();
        s3.mix(s1, s2);

        System.out.print("First  -> "); s1.display();
        System.out.print("Second -> "); s2.display();
        System.out.print("Mixed  -> "); s3.display();
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 5: PrimeDigits (Extract Prime Digits Preserving Order — 4572 → 572)',
          paragraphs: [
            'Design class PrimeDigits with int num, int newNum; PrimeDigits(int n); boolean isPrime(int d); void formNumber(PrimeDigits P) extracting prime digits from P.num in original order into current object’s newNum; void show(); and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for PrimeDigits (Practice Set Q5)',
              answer: 'Using a place-value multiplier (place = 1, 10, 100...) preserves original digit order cleanly in a single right-to-left while loop!',
              code: `import java.util.Scanner;

class PrimeDigits {
    int num, newNum;

    PrimeDigits(int n) {
        num = n;
        newNum = 0;
    }

    boolean isPrime(int d) {
        if (d < 2) return false;
        for (int i = 2; i * i <= d; i++) {
            if (d % i == 0) return false;
        }
        return true;
    }

    void formNumber(PrimeDigits P) {
        this.num = P.num;
        int temp = Math.abs(P.num);
        int place = 1;
        this.newNum = 0;

        while (temp > 0) {
            int d = temp % 10;
            if (isPrime(d)) {
                this.newNum += d * place;
                place *= 10;
            }
            temp /= 10;
        }
    }

    void show() {
        System.out.println("Original Number: " + num);
        System.out.println("Prime-Digit Number: " + newNum);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        PrimeDigits p1 = new PrimeDigits(sc.nextInt());
        PrimeDigits p2 = new PrimeDigits(0);
        p2.formNumber(p1);
        p2.show();
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: SOLVED OBJECT-PASSING PROGRAMS — SET B (Q6 – Q10)
    // =========================================================================
    {
      id: 'c11-object-passing-set-b',
      title: '6. Solved Object-Passing Programs — Set B (MergeArray, SeriesSum, VowelShift, MatAdd, Complex)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Question 6: MergeArray (Merge Two Sorted Object Arrays in O(n + m))',
          paragraphs: [
            'Design class MergeArray with int arr[], int size; MergeArray(int s); void readArray(); void merge(MergeArray A, MergeArray B) merging sorted arrays of A and B into current object’s array; void display(); and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for MergeArray (Practice Set Q6)',
              answer: 'Uses the classic two-pointer merge algorithm (i for A, j for B, k for this.arr) so no extra sorting pass is needed!',
              code: `import java.util.Scanner;

class MergeArray {
    int arr[];
    int size;

    MergeArray(int s) {
        size = s;
        arr = new int[size];
    }

    void readArray() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + size + " integers in ascending order:");
        for (int i = 0; i < size; i++) arr[i] = sc.nextInt();
    }

    void merge(MergeArray A, MergeArray B) {
        int i = 0, j = 0, k = 0;
        while (i < A.size && j < B.size) {
            if (A.arr[i] <= B.arr[j]) this.arr[k++] = A.arr[i++];
            else this.arr[k++] = B.arr[j++];
        }
        while (i < A.size) this.arr[k++] = A.arr[i++];
        while (j < B.size) this.arr[k++] = B.arr[j++];
    }

    void display() {
        for (int i = 0; i < size; i++) System.out.print(arr[i] + " ");
        System.out.println();
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter sizes of Array A and Array B: ");
        int s1 = sc.nextInt(), s2 = sc.nextInt();

        MergeArray a = new MergeArray(s1);
        MergeArray b = new MergeArray(s2);
        a.readArray();
        b.readArray();

        MergeArray c = new MergeArray(s1 + s2);
        c.merge(a, b);
        System.out.print("Merged Sorted Array: ");
        c.display();
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 7: SeriesSum (Recursive Power + Object Passing: x¹ + x² + ... + xⁿ)',
          paragraphs: [
            'Design class SeriesSum with int x, n, sum; SeriesSum(int xx, int nn); recursive int power(int base, int exp); void calcSeries(SeriesSum S); void display(); and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for SeriesSum (Practice Set Q7)',
              answer: 'Base case of power(base, exp): if exp == 0 return 1; recursive case: return base * power(base, exp - 1).',
              code: `import java.util.Scanner;

class SeriesSum {
    int x, n, sum;

    SeriesSum(int xx, int nn) {
        x = xx;
        n = nn;
        sum = 0;
    }

    int power(int base, int exp) {
        if (exp == 0) return 1;
        return base * power(base, exp - 1);
    }

    void calcSeries(SeriesSum S) {
        this.x = S.x;
        this.n = S.n;
        this.sum = 0;
        for (int i = 1; i <= S.n; i++) {
            this.sum += power(S.x, i);
        }
    }

    void display() {
        System.out.println("x = " + x + ", n = " + n + ", Series Sum = " + sum);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter base x and limit n: ");
        SeriesSum s1 = new SeriesSum(sc.nextInt(), sc.nextInt());
        SeriesSum s2 = new SeriesSum(0, 0);
        s2.calcSeries(s1);
        s2.display();
    }
}`,
            },
          ],
        },
        {
          heading: 'Question 8: VowelShift (Cyclic Vowel Replacement: A→E→I→O→U→A)',
          paragraphs: [
            'Design class VowelShift with String text, shiftedText; VowelShift(); void readString(); void processString(VowelShift V); void print(); and main().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for VowelShift (Practice Set Q8)',
              answer: 'Using String vowels = "AEIOU" and index (pos + 1) % 5 shifts every vowel cyclically in 3 lines!',
              code: `import java.util.Scanner;

class VowelShift {
    String text, shiftedText;

    VowelShift() {
        text = "";
        shiftedText = "";
    }

    void readString() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence in uppercase: ");
        text = sc.nextLine().toUpperCase();
    }

    void processString(VowelShift V) {
        this.text = V.text;
        String vowels = "AEIOU";
        String res = "";
        for (int i = 0; i < V.text.length(); i++) {
            char ch = V.text.charAt(i);
            int idx = vowels.indexOf(ch);
            if (idx != -1) res += vowels.charAt((idx + 1) % 5);
            else res += ch;
        }
        this.shiftedText = res;
    }

    void print() {
        System.out.println("Original Text: " + text);
        System.out.println("Shifted Text : " + shiftedText);
    }

    public static void main(String[] args) {
        VowelShift v1 = new VowelShift();
        VowelShift v2 = new VowelShift();
        v1.readString();
        v2.processString(v1);
        v2.print();
    }
}`,
            },
          ],
        },
        {
          heading: 'Questions 9 & 10: MatAdd (Matrix Addition) & Complex (Complex Number Addition)',
          qa: [
            {
              question: 'Show Complete Java Solution for MatAdd (Practice Set Q9)',
              answer: 'Adds corresponding cells M1.arr[i][j] + M2.arr[i][j] into this.arr[i][j].',
              code: `import java.util.Scanner;

class MatAdd {
    int arr[][];
    int m, n;

    MatAdd(int r, int c) {
        m = r;
        n = c;
        arr = new int[m][n];
    }

    void fill() {
        Scanner sc = new Scanner(System.in);
        System.out.println("Enter " + (m * n) + " elements:");
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                arr[i][j] = sc.nextInt();
    }

    void addMat(MatAdd M1, MatAdd M2) {
        for (int i = 0; i < m; i++)
            for (int j = 0; j < n; j++)
                this.arr[i][j] = M1.arr[i][j] + M2.arr[i][j];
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

        MatAdd m1 = new MatAdd(r, c);
        MatAdd m2 = new MatAdd(r, c);
        MatAdd m3 = new MatAdd(r, c);
        System.out.println("Matrix 1:"); m1.fill();
        System.out.println("Matrix 2:"); m2.fill();
        m3.addMat(m1, m2);
        System.out.println("Sum Matrix:");
        m3.display();
    }
}`,
            },
            {
              question: 'Show Complete Java Solution for Complex (Practice Set Q10)',
              answer: 'Handles both positive and negative imaginary parts cleanly when displaying a ± bi.',
              code: `import java.util.Scanner;

class Complex {
    int real, imaginary;

    Complex(int r, int i) {
        real = r;
        imaginary = i;
    }

    void addComplex(Complex C1, Complex C2) {
        this.real = C1.real + C2.real;
        this.imaginary = C1.imaginary + C2.imaginary;
    }

    void display() {
        if (imaginary >= 0) System.out.println(real + " + " + imaginary + "i");
        else System.out.println(real + " - " + (-imaginary) + "i");
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter Complex 1 (real imaginary): ");
        Complex c1 = new Complex(sc.nextInt(), sc.nextInt());
        System.out.print("Enter Complex 2 (real imaginary): ");
        Complex c2 = new Complex(sc.nextInt(), sc.nextInt());

        Complex c3 = new Complex(0, 0);
        c3.addComplex(c1, c2);
        System.out.print("Sum = ");
        c3.display();
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: ISC CLASS-DESIGN NUMBER PROGRAMS (FLAGSHIP SOLVED BANK)
    // =========================================================================
    {
      id: 'c11-isc-number-programs-solved',
      title: '7. ISC Class-Design Number Programs (10 Flagship Board-Style Solutions)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Programs 1–3: Fascinating, Bouncy & Evil Numbers (Worksheet Q1 – Q3)',
          bullets: [
            'Fascinating Number: Concatenation of num, num*2, and num*3 contains each digit 1 to 9 exactly once (e.g., 192 → "192384576").',
            'Bouncy Number: Digits are neither non-decreasing nor non-increasing; numbers < 100 are never bouncy (e.g., 132 is bouncy; 1223 and 9551 are not).',
            'Evil Number: Binary equivalent contains an even number of 1s (e.g., 10 = (1010)₂ has two 1s → Evil).',
          ],
          qa: [
            {
              question: 'Show Complete Solutions: Fascinating, Bouncy & Evil',
              answer: 'Each strictly adheres to the ISC class, constructor, and member-method blueprint from your worksheet.',
              code: `import java.util.Scanner;

// Q1: Fascinating Number
class Fascinating {
    int num;
    String concat;

    Fascinating() { num = 0; concat = ""; }

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer (3+ digits): ");
        num = sc.nextInt();
    }

    boolean isFascinating() {
        if (num < 100) return false;
        concat = "" + num + (num * 2) + (num * 3);
        for (char d = '1'; d <= '9'; d++) {
            int count = 0;
            for (int i = 0; i < concat.length(); i++) {
                if (concat.charAt(i) == d) count++;
            }
            if (count != 1) return false;
        }
        return true;
    }

    void display() {
        System.out.println(num + (isFascinating() ? " is a Fascinating Number (" + concat + ")" : " is NOT a Fascinating Number"));
    }

    public static void main(String[] args) {
        Fascinating ob = new Fascinating(); ob.accept(); ob.display();
    }
}

// Q2: Bouncy Number
class Bouncy {
    int num;
    Bouncy() { num = 0; }
    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        num = sc.nextInt();
    }

    boolean check() {
        if (num < 100) return false;
        boolean inc = false, dec = false;
        int temp = num, prev = temp % 10;
        temp /= 10;
        while (temp > 0) {
            int curr = temp % 10;
            if (curr < prev) inc = true;       // Increasing left-to-right
            else if (curr > prev) dec = true;  // Decreasing left-to-right
            prev = curr;
            temp /= 10;
        }
        return inc && dec;
    }

    void display() {
        System.out.println(num + (check() ? " is a Bouncy Number" : " is NOT a Bouncy Number"));
    }

    public static void main(String[] args) {
        Bouncy ob = new Bouncy(); ob.accept(); ob.display();
    }
}

// Q3: Evil Number
class Evil {
    int num;
    String bin;
    Evil() { num = 0; bin = ""; }

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        num = sc.nextInt();
    }

    void convert() {
        int temp = num;
        bin = (temp == 0) ? "0" : "";
        while (temp > 0) {
            bin = (temp % 2) + bin;
            temp /= 2;
        }
    }

    boolean check() {
        int ones = 0;
        for (int i = 0; i < bin.length(); i++) if (bin.charAt(i) == '1') ones++;
        return ones % 2 == 0;
    }

    void display() {
        convert();
        System.out.println("Binary = " + bin + " -> " + (check() ? "Evil Number" : "Not an Evil Number"));
    }

    public static void main(String[] args) {
        Evil ob = new Evil(); ob.accept(); ob.display();
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 4–6: Smith Number, Unique-Digit Range & Composite Magic Numbers (Q5 – Q7)',
          bullets: [
            'Smith Number: Composite number whose digit sum equals the sum of digits of ALL its prime factors (with multiplicity) — e.g., 666 = 2 × 3 × 3 × 37 → 6+6+6 = 18 = 2+3+3+(3+7).',
            'Unique-Digit Integers: All integers in [m, n] (0 < m < n < 30000) with no repeated digits, plus total frequency.',
            'Composite Magic Numbers: Composite numbers (> 2 factors) whose repeated digit sum reduces to 1 (e.g., 10, 28, 46, 55, 64, 82, 91, 100).',
          ],
          qa: [
            {
              question: 'Show Complete Solutions: Smith, UniqueDigit & CompositeMagic',
              answer: 'Watch the classic Smith Number trap: prime numbers (like 7 or 11) must return false because a Smith Number MUST be composite!',
              code: `import java.util.Scanner;

// Q5: Smith Number
class Smith {
    int num;
    Smith() { num = 0; }
    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        num = sc.nextInt();
    }

    int sumDigits(int n) {
        int s = 0;
        while (n > 0) { s += n % 10; n /= 10; }
        return s;
    }

    boolean check() {
        if (num < 4) return false;
        int temp = num, factorDigitSum = 0, primeFactorCount = 0;
        for (int f = 2; f * f <= temp; f++) {
            while (temp % f == 0) {
                factorDigitSum += sumDigits(f);
                primeFactorCount++;
                temp /= f;
            }
        }
        if (temp > 1) {
            factorDigitSum += sumDigits(temp);
            primeFactorCount++;
        }
        // Must have >= 2 prime factors (i.e., composite!)
        return primeFactorCount > 1 && sumDigits(num) == factorDigitSum;
    }

    void display() {
        System.out.println(num + (check() ? " is a Smith Number" : " is NOT a Smith Number"));
    }

    public static void main(String[] args) {
        Smith ob = new Smith(); ob.accept(); ob.display();
    }
}

// Q6: Unique-Digit Integers in [m, n]
class UniqueDigit {
    int m, n;
    UniqueDigit() { m = 0; n = 0; }

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter range m and n (0 < m < n < 30000): ");
        m = sc.nextInt(); n = sc.nextInt();
    }

    boolean isUnique(int x) {
        boolean seen[] = new boolean[10];
        while (x > 0) {
            int d = x % 10;
            if (seen[d]) return false;
            seen[d] = true;
            x /= 10;
        }
        return true;
    }

    void generate() {
        if (m <= 0 || m >= n || n >= 30000) { System.out.println("INVALID RANGE"); return; }
        int freq = 0;
        System.out.print("Unique-Digit Integers: ");
        for (int i = m; i <= n; i++) {
            if (isUnique(i)) { System.out.print(i + " "); freq++; }
        }
        System.out.println("\\nFrequency = " + freq);
    }

    public static void main(String[] args) {
        UniqueDigit ob = new UniqueDigit(); ob.accept(); ob.generate();
    }
}

// Q7: Composite Magic Numbers in [m, n]
class CompositeMagic {
    int m, n;
    CompositeMagic() { m = 0; n = 0; }

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter range m and n: ");
        m = sc.nextInt(); n = sc.nextInt();
    }

    boolean isComposite(int x) {
        if (x < 4) return false;
        for (int i = 2; i * i <= x; i++) if (x % i == 0) return true;
        return false;
    }

    boolean isMagic(int x) {
        while (x > 9) {
            int s = 0;
            while (x > 0) { s += x % 10; x /= 10; }
            x = s;
        }
        return x == 1;
    }

    void generate() {
        int freq = 0;
        System.out.print("Composite Magic Numbers: ");
        for (int i = m; i <= n; i++) {
            if (isComposite(i) && isMagic(i)) { System.out.print(i + " "); freq++; }
        }
        System.out.println("\\nFrequency = " + freq);
    }

    public static void main(String[] args) {
        CompositeMagic ob = new CompositeMagic(); ob.accept(); ob.generate();
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 7–10: Goldbach, Prime-Adam, Dudeney & Euclidean Co-Prime/GCD (Q8, Q13, Q20, Q24)',
          qa: [
            {
              question: 'Show Complete Solutions: Goldbach, PrimeAdam, Dudeney & CoPrime/GCD',
              answer: 'Note: In Dudeney, Math.round(Math.cbrt(num)) prevents floating-point truncation bugs (e.g., 7.999999999 for ∛512).',
              code: `import java.util.Scanner;

// Q8: Goldbach Number (Even N with 9 < N < 50 -> odd prime pairs)
class Goldbach {
    int n;
    Goldbach() { n = 0; }

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter an even integer N (9 < N < 50): ");
        n = sc.nextInt();
    }

    boolean isPrime(int x) {
        if (x < 2) return false;
        for (int i = 2; i * i <= x; i++) if (x % i == 0) return false;
        return true;
    }

    void generate() {
        if (n <= 9 || n >= 50) { System.out.println("INVALID INPUT. NUMBER OUT OF RANGE."); return; }
        if (n % 2 != 0) { System.out.println("INVALID INPUT. NUMBER IS ODD."); return; }
        System.out.println("Odd prime pairs for " + n + ":");
        for (int p = 3; p <= n / 2; p += 2) {
            int q = n - p;
            if (isPrime(p) && isPrime(q)) System.out.println(p + " + " + q);
        }
    }

    public static void main(String[] args) {
        Goldbach ob = new Goldbach(); ob.accept(); ob.generate();
    }
}

// Q13: Prime-Adam Numbers in [m, n]
class PrimeAdam {
    int m, n;
    PrimeAdam() { m = 0; n = 0; }

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter range m and n: ");
        m = sc.nextInt(); n = sc.nextInt();
    }

    boolean isPrime(int x) {
        if (x < 2) return false;
        for (int i = 2; i * i <= x; i++) if (x % i == 0) return false;
        return true;
    }

    int reverse(int x) {
        int r = 0;
        while (x > 0) { r = r * 10 + (x % 10); x /= 10; }
        return r;
    }

    boolean isAdam(int x) {
        int revX = reverse(x);
        return reverse(x * x) == (revX * revX);
    }

    void generate() {
        int freq = 0;
        System.out.print("Prime-Adam Numbers: ");
        for (int i = m; i <= n; i++) {
            if (isPrime(i) && isAdam(i)) { System.out.print(i + " "); freq++; }
        }
        System.out.println("\\nFrequency = " + freq);
    }

    public static void main(String[] args) {
        PrimeAdam ob = new PrimeAdam(); ob.accept(); ob.generate();
    }
}

// Q24: Dudeney Number (Perfect cube & digit sum == cube root, e.g., 512 -> 8)
class Dudeney {
    int num;
    Dudeney() { num = 0; }
    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a positive integer: ");
        num = sc.nextInt();
    }

    int sumDigits(int n) {
        int s = 0;
        while (n > 0) { s += n % 10; n /= 10; }
        return s;
    }

    boolean check() {
        int root = (int) Math.round(Math.cbrt(num));
        return (root * root * root == num) && (sumDigits(num) == root);
    }

    void display() {
        System.out.println(num + (check() ? " is a Dudeney Number" : " is NOT a Dudeney Number"));
    }

    public static void main(String[] args) {
        Dudeney ob = new Dudeney(); ob.accept(); ob.display();
    }
}

// Q20 & Q29: Euclidean GCD & Co-Prime Check
class CoPrime {
    int a, b;
    CoPrime() { a = 0; b = 0; }
    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter two positive integers: ");
        a = sc.nextInt(); b = sc.nextInt();
    }

    int gcd(int x, int y) {
        while (y != 0) {
            int r = x % y;
            x = y;
            y = r;
        }
        return x;
    }

    void check() {
        int g = gcd(a, b);
        System.out.println("GCD = " + g + " -> " + (g == 1 ? "Co-Prime Numbers" : "Not Co-Prime"));
    }

    public static void main(String[] args) {
        CoPrime ob = new CoPrime(); ob.accept(); ob.check();
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 8: FULL 29-PROGRAM CHECKLIST, MCQS & OUTPUT/ERROR DRILLS
    // =========================================================================
    {
      id: 'c11-oop-exceptions-practice',
      title: '8. Complete 29-Program ISC Checklist, 15 MCQs & Output/Error Drills',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Part A: Complete 29-Question ISC Number Program Checklist (Class/Constructor Pattern)',
          steps: [
            'Fascinating: Concatenation of num, 2*num, 3*num contains 1–9 once each.',
            'Bouncy: Digits neither non-decreasing nor non-increasing (< 100 never bouncy).',
            'Evil: Binary equivalent has an even number of 1s.',
            'Triangular: Generate all triangular numbers (sum 1+2+...+k) from 3 up to limit.',
            'Smith: Composite number whose digit sum equals digit sum of its prime factors.',
            'UniqueDigit: All integers with distinct digits in 0 < m < n < 30000 + frequency.',
            'CompositeMagic: Composite numbers reducing via digit sum to 1 in [m, n] + frequency.',
            'Goldbach: Even N (9 < N < 50) expressed as all pairs of odd primes.',
            'Armstrong: 3-digit number equal to sum of cubes of its digits (int isArmstrong(int)).',
            'Palindrome: Reads identically forward and backward using int reverse(int).',
            'Prime: Positive integer with exactly 2 factors (boolean isPrime(int)).',
            'PrimeAutomorphic (Menu): Check Prime OR Automorphic (n² ends with n, e.g., 25² = 625).',
            'PrimeAdam: Both Prime and Adam (rev(x²) == (rev(x))²) in [m, n] + frequency.',
            'Pronic: Product of two consecutive integers k × (k + 1) (e.g., 12, 20).',
            'Abundant: Sum of proper factors exceeds n (e.g., 12 → 1+2+3+4+6 = 16 > 12).',
            'Niven (Harshad): Divisible by sum of its digits (e.g., 126 % 9 == 0).',
            'Spy: Sum of digits equals product of digits (e.g., 1124).',
            'SpecialTwoDigit: (digitSum + digitProduct) == num for 2-digit numbers (e.g., 59).',
            'TwistedPrime: Both num and reverse(num) are prime (e.g., 13 and 31).',
            'CoPrime: Two integers with Euclidean GCD == 1 (e.g., 14 and 15).',
            'Duck: Contains 0 without starting with 0 (e.g., 5063).',
            'BuzzRange: Ends with 7 or divisible by 7 in inclusive range [p, q].',
            'PalindromePerfect (Menu): Check Palindrome OR Perfect Number (sum of proper factors == n).',
            'Dudeney: Perfect cube whose digit sum equals its cube root (e.g., 512 → 8).',
            'Tech: Generate all 4-digit Tech numbers where (firstHalf + secondHalf)² == n (e.g., 2025, 3025, 9801).',
            'PerfectSquares: Display all perfect squares in inclusive range [m, n].',
            'DigitCount: Count digits of num and state whether the count is odd or even.',
            'ReverseDifference: Reverse num and print |num − rev| (e.g., |194 − 491| = 297).',
            'GCD: Find Greatest Common Divisor of two integers using Euclidean continued division.',
          ],
        },
        {
          heading: 'Part B: 15 ISC Practice MCQs (Exceptions, OOP & Object Passing)',
          qa: [
            {
              question: 'MCQ 1. Which class is the root superclass of BOTH Exception and Error in Java?\n(a) Object   (b) Throwable   (c) RuntimeException   (d) System',
              answer: 'Correct Option: (b) Throwable (java.lang.Throwable directly extends Object).',
            },
            {
              question: 'MCQ 2. Checked exceptions are verified by Java at:\n(a) Run-time only   (b) Compile-time   (c) After main() finishes   (d) Never checked',
              answer: 'Correct Option: (b) Compile-time.',
            },
            {
              question: 'MCQ 3. Which of the following is a CHECKED exception?\n(a) ArithmeticException   (b) NullPointerException   (c) IOException   (d) ArrayIndexOutOfBoundsException',
              answer: 'Correct Option: (c) IOException.',
            },
            {
              question: 'MCQ 4. All unchecked exceptions inherit directly or indirectly from:\n(a) IOException   (b) RuntimeException   (c) CheckedException   (d) FileNotFoundException',
              answer: 'Correct Option: (b) RuntimeException.',
            },
            {
              question: 'MCQ 5. Which of the following is an irrecoverable Error (not an Exception)?\n(a) NumberFormatException   (b) EOFException   (c) OutOfMemoryError   (d) InputMismatchException',
              answer: 'Correct Option: (c) OutOfMemoryError.',
            },
            {
              question: 'MCQ 6. Can a try block exist in Java WITHOUT a catch block?\n(a) Never   (b) Yes, if followed immediately by a finally block   (c) Yes, completely alone   (d) Only inside static methods',
              answer: 'Correct Option: (b) Yes, try-finally (without catch) is valid in Java — though try alone is a compile-time error.',
            },
            {
              question: 'MCQ 7. Which keyword is used in a method signature to declare that the method might propagate checked exceptions?\n(a) throw   (b) throws   (c) catch   (d) try',
              answer: 'Correct Option: (b) throws.',
            },
            {
              question: 'MCQ 8. How many exceptions can a single "throw" statement throw at one time?\n(a) One   (b) Two   (c) Unlimited   (d) Zero',
              answer: 'Correct Option: (a) One (unlike throws, which can declare multiple comma-separated exception classes).',
            },
            {
              question: 'MCQ 9. When does a finally block NOT execute?\n(a) When no exception occurs   (b) When an exception is caught   (c) When an exception is uncaught   (d) When System.exit(0) terminates the JVM inside try',
              answer: 'Correct Option: (d) When System.exit(0) terminates the JVM inside try (or on fatal JVM crash).',
            },
            {
              question: 'MCQ 10. What happens if catch(Exception e) is written BEFORE catch(ArithmeticException e)?\n(a) ArithmeticException runs first   (b) Parent Exception handles everything cleanly   (c) Compile-time error (exception already caught / unreachable catch)   (d) Runtime error',
              answer: 'Correct Option: (c) Compile-time error — specific catch blocks must always precede more general parent catch blocks.',
            },
            {
              question: 'MCQ 11. What happens when double x = 10.0 / 0.0; executes in Java?\n(a) Throws ArithmeticException   (b) Assigns Infinity to x   (c) Assigns NaN to x   (d) Compile-time error',
              answer: 'Correct Option: (b) Assigns Infinity to x (IEEE 754 floating-point division by 0.0 does NOT throw ArithmeticException — only integer division by 0 does!).',
            },
            {
              question: 'MCQ 12. Passing an object as a parameter to a method passes:\n(a) A deep clone of all fields   (b) A reference to the object in Heap Memory   (c) Only static fields   (d) Nothing',
              answer: 'Correct Option: (b) A reference to the object in Heap Memory.',
            },
            {
              question: 'MCQ 13. Where are objects created using "new" stored in JVM memory?\n(a) Stack Memory   (b) Heap Memory   (c) CPU Registers   (d) ROM',
              answer: 'Correct Option: (b) Heap Memory.',
            },
            {
              question: 'MCQ 14. Can a method inside class Box directly access private instance variables of ANOTHER Box object passed to it as a parameter (e.g., other.length)?\n(a) Yes — private visibility is per-class, not per-object   (b) No — compile-time error   (c) Only if static   (d) Only using super',
              answer: 'Correct Option: (a) Yes! In Java, private access is class-level, so any method of class Box can access private members of another Box instance passed to it.',
            },
            {
              question: 'MCQ 15. A NumberFormatException is thrown by:\n(a) 10 / 0   (b) Integer.parseInt("45X")   (c) arr[arr.length]   (d) String s = null; s.length();',
              answer: 'Correct Option: (b) Integer.parseInt("45X").',
            },
          ],
        },
        {
          heading: 'Part C: 5 Dry-Run Output & Error Drills (Exceptions & Object Passing)',
          qa: [
            {
              question: 'Drill 1 (finally + Exception Propagation):\ntry { System.out.print("A "); int x = 5 / 0; System.out.print("B "); }\ncatch (NullPointerException e) { System.out.print("C "); }\nfinally { System.out.print("D "); }\nSystem.out.print("E ");',
              answer: 'Prints "A ", then 5 / 0 throws ArithmeticException (skips "B "). Catch block only catches NullPointerException, so "C " is skipped. Before terminating, finally STILL runs and prints "D ", then program crashes with uncaught ArithmeticException (so "E " is NEVER printed!).\nOutput before crash: A D',
            },
            {
              question: 'Drill 2 (try-catch-finally Normal Recovery):\ntry { String s = "12A"; int n = Integer.parseInt(s); System.out.print(n); }\ncatch (NumberFormatException e) { System.out.print("BadNum "); }\nfinally { System.out.print("Done "); }\nSystem.out.print("End");',
              answer: 'Integer.parseInt("12A") throws NumberFormatException → caught → prints "BadNum " → finally prints "Done " → normal flow prints "End":',
              code: `BadNum Done End`,
            },
            {
              question: 'Drill 3 (Object Mutation via Call by Reference):\nclass Box { int v;\n  Box(int v) { this.v = v; }\n  void tweak(Box b) { b.v += 10; this.v *= 2; }\n  public static void main(String[] args) {\n    Box b1 = new Box(5), b2 = new Box(8);\n    b1.tweak(b2);\n    System.out.println(b1.v + " " + b2.v);\n  }\n}',
              answer: 'Inside b1.tweak(b2): b refers to b2 (b2.v becomes 8 + 10 = 18) and this refers to b1 (b1.v becomes 5 * 2 = 10). Output:',
              code: `10 18`,
            },
            {
              question: 'Drill 4 (Reassigning the Formal Reference Trap!):\nvoid reset(Box b) { b = new Box(99); }\n// In main: Box x = new Box(7); reset(x); System.out.println(x.v);',
              answer: 'Prints 7 (NOT 99)! Reassigning formal parameter b to a brand-new Box(99) only changes the local copy of the reference inside reset() — caller’s x still points to the original Box(7). Mutating b.v = 99 WOULD change x.v, but reassigning b = new Box(99) does NOT!',
            },
            {
              question: 'Drill 5 (Find the Compile-Time Error):\nvoid demo() {\n    try { int k = 10 / 0; }\n    catch (Exception e) { System.out.println("Parent"); }\n    catch (ArithmeticException e) { System.out.println("Math"); }\n}',
              answer: 'Compile-Time Error: "exception ArithmeticException has already been caught". Fix: Swap the two catch blocks so ArithmeticException comes BEFORE Exception.',
            },
          ],
        },
      ],
    },
  ],
};