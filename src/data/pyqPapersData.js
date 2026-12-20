// Built-in Verified CISCE Board Exam PYQ Papers (2023–2026)
// Additional years uploaded via Admin -> Upload PYQ Papers (Firestore `pyq_papers`)
// automatically merge with and override entries here without code deploys.

export const STATIC_PYQ_PAPERS = [
  {
    "id": "class-10-2023",
    "classId": "class-10",
    "paperKind": "pyq",
    "year": 2023,
    "board": "ICSE",
    "examTitle": "ICSE 2023 BOARD EXAMINATION",
    "subject": "COMPUTER APPLICATIONS",
    "paperCode": "T23 861",
    "maxMarks": 100,
    "timeAllowed": "Two hours",
    "readingTime": "15 minutes",
    "published": true,
    "instructions": [
      "Answers to this Paper must be written on the paper provided separately.",
      "You will not be allowed to write during the first 15 minutes. This time is to be spent in reading the question paper.",
      "The time given at the head of this Paper is the time allowed for writing the answers.",
      "This Paper is divided into two Sections.",
      "Attempt all questions from Section A and any four questions from Section B.",
      "The intended marks for questions or parts of questions are given in brackets [ ]."
    ],
    "sections": [
      {
        "id": "sec-a",
        "title": "SECTION A",
        "marksLabel": "(40 Marks)",
        "subtitle": "(Attempt all questions from this Section.)",
        "questions": [
          {
            "id": "icse2023-q1",
            "number": 1,
            "heading": "Question 1",
            "marks": 20,
            "instruction": "Choose the correct answers to the questions from the given options. (Do not copy the questions, write the correct answers only.)",
            "subQuestions": [
              {
                "id": "icse2023-q1-1",
                "label": "(i)",
                "marks": 1,
                "prompt": "A mechanism where one class acquires the properties of another class:",
                "options": [
                  "Polymorphism",
                  "Inheritance",
                  "Encapsulation",
                  "Abstraction"
                ],
                "correctOptionIndex": 1,
                "solution": {
                  "answer": "(b) Inheritance",
                  "explanation": "Inheritance allows a subclass (derived class) to acquire the data members and member methods of a superclass (base class) using the `extends` keyword."
                }
              },
              {
                "id": "icse2023-q1-2",
                "label": "(ii)",
                "marks": 1,
                "prompt": "Identify the type of operator `&&`:",
                "options": [
                  "ternary",
                  "unary",
                  "logical",
                  "relational"
                ],
                "correctOptionIndex": 2,
                "solution": {
                  "answer": "(c) logical",
                  "explanation": "`&&` is the Logical AND operator. It combines two boolean conditions and evaluates to `true` only when both operands are `true`."
                }
              },
              {
                "id": "icse2023-q1-3",
                "label": "(iii)",
                "marks": 1,
                "prompt": "The `Scanner` class method used to accept words with space:",
                "options": [
                  "next()",
                  "nextLine()",
                  "Next()",
                  "nextString()"
                ],
                "correctOptionIndex": 1,
                "solution": {
                  "answer": "(b) `nextLine()`",
                  "explanation": "`next()` stops reading at the first whitespace, whereas `nextLine()` reads an entire line of text including spaces until the Enter key."
                }
              },
              {
                "id": "icse2023-q1-4",
                "label": "(iv)",
                "marks": 1,
                "prompt": "The keyword used to call package in the program:",
                "options": [
                  "extends",
                  "export",
                  "import",
                  "package"
                ],
                "correctOptionIndex": 2,
                "solution": {
                  "answer": "(c) `import`",
                  "explanation": "The `import` keyword (e.g., `import java.util.Scanner;`) brings classes from a package into a Java program."
                }
              },
              {
                "id": "icse2023-q1-5",
                "label": "(v)",
                "marks": 1,
                "prompt": "What value will `Math.sqrt(Math.ceil(15.3))` return?",
                "options": [
                  "16.0",
                  "16",
                  "4.0",
                  "5.0"
                ],
                "correctOptionIndex": 2,
                "solution": {
                  "answer": "(c) `4.0`",
                  "explanation": "`Math.ceil(15.3)` returns `16.0` (`double`), and `Math.sqrt(16.0)` returns `4.0` (`double`)."
                }
              },
              {
                "id": "icse2023-q1-6",
                "label": "(vi)",
                "marks": 1,
                "prompt": "The absence of which statement leads to fall through situation in `switch` case statement?",
                "options": [
                  "continue",
                  "break",
                  "return",
                  "System.exit(0)"
                ],
                "correctOptionIndex": 1,
                "solution": {
                  "answer": "(b) `break`",
                  "explanation": "Without a `break` statement at the end of a `case` block, execution 'falls through' into the subsequent `case` blocks unconditionally."
                }
              },
              {
                "id": "icse2023-q1-7",
                "label": "(vii)",
                "marks": 1,
                "prompt": "State the type of loop in the given program segment:",
                "code": "for (int i = 5; i != 0; i -= 2)\n    System.out.println(i);",
                "options": [
                  "finite",
                  "infinite",
                  "null",
                  "fixed"
                ],
                "correctOptionIndex": 1,
                "solution": {
                  "answer": "(b) infinite",
                  "explanation": "`i` takes the odd values `5, 3, 1, -1, -3, -5...` and NEVER equals `0`, so `i != 0` stays `true` forever (until integer overflow)."
                }
              },
              {
                "id": "icse2023-q1-8",
                "label": "(viii)",
                "marks": 1,
                "prompt": "Write a method prototype name `check()` which takes an integer argument and returns a `char`:",
                "options": [
                  "char check()",
                  "void check(int x)",
                  "check(int x)",
                  "char check(int x)"
                ],
                "correctOptionIndex": 3,
                "solution": {
                  "answer": "(d) `char check(int x)`",
                  "explanation": "A valid method prototype specifies return type (`char`), method name (`check`), and parameter list (`(int x)`)."
                }
              },
              {
                "id": "icse2023-q1-9",
                "label": "(ix)",
                "marks": 1,
                "prompt": "The number of values that a method can return is:",
                "options": [
                  "1",
                  "2",
                  "3",
                  "4"
                ],
                "correctOptionIndex": 0,
                "solution": {
                  "answer": "(a) 1",
                  "explanation": "A Java method can return at most one single value (primitive or object reference) to its caller."
                }
              },
              {
                "id": "icse2023-q1-10",
                "label": "(x)",
                "marks": 1,
                "prompt": "Predict the output of the following code snippet:",
                "code": "String P = \"20\", Q = \"22\";\nint a = Integer.parseInt(P);\nint b = Integer.valueOf(Q);\nSystem.out.println(a + \" \" + b);",
                "options": [
                  "20",
                  "20 22",
                  "2220",
                  "22"
                ],
                "correctOptionIndex": 1,
                "solution": {
                  "answer": "(b) `20 22`",
                  "explanation": "`a = 20` and `b = 22`. The expression `a + \" \" + b` performs string concatenation with a space in between, printing `20 22`."
                }
              },
              {
                "id": "icse2023-q1-11",
                "label": "(xi)",
                "marks": 1,
                "prompt": "The `String` class method to join two strings is:",
                "options": [
                  "concat(String)",
                  "<string>.joint(string)",
                  "concat(char)",
                  "Concat()"
                ],
                "correctOptionIndex": 0,
                "solution": {
                  "answer": "(a) `concat(String)`",
                  "explanation": "Java's `String` class provides `s1.concat(String s2)` to concatenate `s2` to the end of `s1` (Java method names are case-sensitive)."
                }
              },
              {
                "id": "icse2023-q1-12",
                "label": "(xii)",
                "marks": 1,
                "prompt": "The output of the function `\"COMPOSITION\".substring(3, 6)`:",
                "options": [
                  "POSI",
                  "POS",
                  "MPO",
                  "MPOS"
                ],
                "correctOptionIndex": 1,
                "solution": {
                  "answer": "(b) `POS`",
                  "explanation": "`substring(3, 6)` extracts characters at indices `3` (`'P'`), `4` (`'O'`), and `5` (`'S'`) — stopping before index `6` → `\"POS\"`."
                }
              },
              {
                "id": "icse2023-q1-13",
                "label": "(xiii)",
                "marks": 1,
                "prompt": "`int x = (int) 32.8;` is an example of __________ typecasting.",
                "options": [
                  "implicit",
                  "automatic",
                  "explicit",
                  "coercion"
                ],
                "correctOptionIndex": 2,
                "solution": {
                  "answer": "(c) explicit",
                  "explanation": "Narrowing a `double` (`32.8`) to an `int` requires the programmer to manually write the cast operator `(int)`, which is explicit typecasting."
                }
              },
              {
                "id": "icse2023-q1-14",
                "label": "(xiv)",
                "marks": 1,
                "prompt": "The code obtained after compilation is known as:",
                "options": [
                  "source code",
                  "object code",
                  "machine code",
                  "java byte code"
                ],
                "correctOptionIndex": 3,
                "solution": {
                  "answer": "(d) java byte code",
                  "explanation": "The Java compiler (`javac`) translates `.java` source code into platform-independent Java Bytecode (`.class` file)."
                }
              },
              {
                "id": "icse2023-q1-15",
                "label": "(xv)",
                "marks": 1,
                "prompt": "Missing a semicolon in a statement is what type of error?",
                "options": [
                  "Logical",
                  "Syntax",
                  "Runtime",
                  "No error"
                ],
                "correctOptionIndex": 1,
                "solution": {
                  "answer": "(b) Syntax",
                  "explanation": "Omitting a required semicolon violates Java's grammatical rules and is caught by the compiler as a Syntax (Compile-Time) error."
                }
              },
              {
                "id": "icse2023-q1-16",
                "label": "(xvi)",
                "marks": 1,
                "prompt": "Consider the following program segment and select the output of the same when `n = 10`:",
                "code": "switch(n) {\n    case 10 : System.out.println(n * 2);\n    case 4  : System.out.println(n * 4); break;\n    default : System.out.println(n);\n}",
                "options": [
                  "20\n40",
                  "10\n4",
                  "20, 40",
                  "10\n10"
                ],
                "correctOptionIndex": 0,
                "solution": {
                  "answer": "(a) `20` (next line) `40`",
                  "explanation": "`case 10` matches and prints `20`. Since there is no `break`, it falls through into `case 4` and prints `40` on the next line, then exits on `break`."
                }
              },
              {
                "id": "icse2023-q1-17",
                "label": "(xvii)",
                "marks": 1,
                "prompt": "A method which does not modify the value of variables is termed as:",
                "options": [
                  "Impure method",
                  "Pure method",
                  "Primitive method",
                  "User defined method"
                ],
                "correctOptionIndex": 1,
                "solution": {
                  "answer": "(b) Pure method",
                  "explanation": "A pure method (accessor) returns a value without altering the state of the object or variables passed to it."
                }
              },
              {
                "id": "icse2023-q1-18",
                "label": "(xviii)",
                "marks": 1,
                "prompt": "When an object of a Wrapper class is converted to its corresponding primitive data type, it is called as ___________.",
                "options": [
                  "Boxing",
                  "Explicit type conversion",
                  "Unboxing",
                  "Implicit type conversion"
                ],
                "correctOptionIndex": 2,
                "solution": {
                  "answer": "(c) Unboxing",
                  "explanation": "Converting a primitive to a Wrapper object is Boxing (Autoboxing); converting a Wrapper object back to its primitive type is Unboxing."
                }
              },
              {
                "id": "icse2023-q1-19",
                "label": "(xix)",
                "marks": 1,
                "prompt": "The number of bits occupied by the value `'a'` are:",
                "options": [
                  "1 bit",
                  "2 bits",
                  "4 bits",
                  "16 bits"
                ],
                "correctOptionIndex": 3,
                "solution": {
                  "answer": "(d) 16 bits",
                  "explanation": "`'a'` is a `char` literal. Java uses 16-bit Unicode (2 bytes = 16 bits) for every `char` value."
                }
              },
              {
                "id": "icse2023-q1-20",
                "label": "(xx)",
                "marks": 1,
                "prompt": "Method which is a part of a class rather than an instance of the class is termed as:",
                "options": [
                  "Static method",
                  "Non static method",
                  "Wrapper class",
                  "String method"
                ],
                "correctOptionIndex": 0,
                "solution": {
                  "answer": "(a) Static method",
                  "explanation": "A `static` (class) method belongs to the class itself and can be invoked using the class name without creating an object instance."
                }
              }
            ]
          },
          {
            "id": "icse2023-q2",
            "number": 2,
            "heading": "Question 2",
            "marks": 20,
            "subQuestions": [
              {
                "id": "icse2023-q2-1",
                "label": "(i)",
                "marks": 2,
                "prompt": "Write the Java expression for $(a + b)^x$.",
                "solution": {
                  "answer": "`Math.pow(a + b, x)`",
                  "explanation": "`Math.pow(base, exponent)` computes `base` raised to the power `exponent` in Java."
                }
              },
              {
                "id": "icse2023-q2-2",
                "label": "(ii)",
                "marks": 2,
                "prompt": "Evaluate the expression when the value of `x = 4`:",
                "code": "x *= --x + x++ + x;",
                "solution": {
                  "answer": "`x = 40`",
                  "explanation": "`x *= expr` expands to `x = x * (expr)` where the initial `x = 4` is saved on the LHS.\n• `--x` decrements `x` to `3` → uses `3`\n• `x++` uses `3`, then increments `x` to `4`\n• `x` uses `4`\nRHS = `3 + 3 + 4 = 10`.\nTherefore, `x = 4 * 10 = 40`."
                }
              },
              {
                "id": "icse2023-q2-3",
                "label": "(iii)",
                "marks": 2,
                "prompt": "Convert the following `do...while` loop to `for` loop:",
                "code": "int x = 10;\ndo {\n    x--;\n    System.out.print(x);\n} while (x >= 1);",
                "solution": {
                  "codeTitle": "Equivalent for Loop",
                  "code": "for (int x = 9; x >= 0; x--) {\n    System.out.print(x);\n}",
                  "explanation": "The `do...while` loop decrements `x` before printing, printing `9876543210` and terminating when `x` becomes `0`. Starting the `for` loop at `x = 9` down to `x >= 0` produces the exact same output."
                }
              },
              {
                "id": "icse2023-q2-4",
                "label": "(iv)",
                "marks": 2,
                "prompt": "Give the output of the following `Character` class methods:\n(a) `Character.toUpperCase('a')`\n(b) `Character.isLetterOrDigit('#')`",
                "solution": {
                  "answer": "(a) `A`\n(b) `false`",
                  "explanation": "`toUpperCase('a')` returns `'A'`. `'#'` is a special symbol (neither a letter nor a digit), so `isLetterOrDigit('#')` returns `false`."
                }
              },
              {
                "id": "icse2023-q2-5",
                "label": "(v)",
                "marks": 2,
                "prompt": "Rewrite the following code using the `if-else` statement:",
                "code": "int m = 400;\ndouble ch = (m > 300) ? (m / 10.0) * 2 : (m / 20.0) - 2;",
                "solution": {
                  "codeTitle": "Equivalent if-else Statement",
                  "code": "int m = 400;\ndouble ch;\nif (m > 300)\n    ch = (m / 10.0) * 2;\nelse\n    ch = (m / 20.0) - 2;"
                }
              },
              {
                "id": "icse2023-q2-6",
                "label": "(vi)",
                "marks": 2,
                "prompt": "Give the output of the following program segment:",
                "code": "int n = 4279;\nint d;\nwhile (n > 0) {\n    d = n % 10;\n    System.out.println(d);\n    n = n / 100;\n}",
                "solution": {
                  "answer": "`9`\n`2`",
                  "explanation": "Iteration 1: `d = 4279 % 10 = 9` (prints `9`), `n = 4279 / 100 = 42`.\nIteration 2: `d = 42 % 10 = 2` (prints `2`), `n = 42 / 100 = 0`.\nLoop ends since `n` is no longer `> 0`."
                }
              },
              {
                "id": "icse2023-q2-7",
                "label": "(vii)",
                "marks": 2,
                "prompt": "Give the output of the following `String` class methods:\n(a) `\"COMMENCEMENT\".lastIndexOf('M')`\n(b) `\"devote\".compareTo(\"DEVOTE\")`",
                "solution": {
                  "answer": "(a) `8`\n(b) `32`",
                  "explanation": "(a) Indexing from 0: `C(0) O(1) M(2) M(3) E(4) N(5) C(6) E(7) M(8) E(9) N(10) T(11)` → last `'M'` is at index `8`.\n(b) First differing characters are `'d'` (ASCII `100`) and `'D'` (ASCII `68`) → `100 - 68 = 32`."
                }
              },
              {
                "id": "icse2023-q2-8",
                "label": "(viii)",
                "marks": 2,
                "prompt": "Consider the given array and answer the questions given below:\n(a) What is the length of the array?\n(b) What is the value in `x[4]`?",
                "code": "int x[] = {4, 7, 9, 66, 72, 0, 16};",
                "solution": {
                  "answer": "(a) `7`\n(b) `72`",
                  "explanation": "There are 7 elements in total. Counting 0-indexed: `x[0]=4, x[1]=7, x[2]=9, x[3]=66, x[4]=72`."
                }
              },
              {
                "id": "icse2023-q2-9",
                "label": "(ix)",
                "marks": 2,
                "prompt": "Name the following:\n(a) What is an instance of the class called?\n(b) The method which has same name as that of the class name.",
                "solution": {
                  "answer": "(a) Object\n(b) Constructor"
                }
              },
              {
                "id": "icse2023-q2-10",
                "label": "(x)",
                "marks": 2,
                "prompt": "Write the value of `n` after execution:",
                "code": "char ch = 'd';\nint n = ch + 5;",
                "solution": {
                  "answer": "`n = 105`",
                  "explanation": "ASCII value of `'a'` is `97`, so `'d'` = `100`. Adding `5` gives `n = 100 + 5 = 105`."
                }
              }
            ]
          }
        ]
      },
      {
        "id": "sec-b",
        "title": "SECTION B",
        "marksLabel": "(60 Marks)",
        "subtitle": "(Answer any four questions from this Section.)",
        "note": "The answers in this section should consist of the programs in either BlueJ environment or any program environment with Java as the base. Each program should be written using variable description / mnemonic codes so that the logic of the program is clearly depicted. Flowcharts and algorithms are not required.",
        "questions": [
          {
            "id": "icse2023-q3",
            "number": 3,
            "heading": "Question 3",
            "marks": 15,
            "prompt": "Design a class with the following specifications:\n**Class name:** `Student`\n\n**Member variables:**\n• `name` – name of student\n• `age` – age of student\n• `mks` – marks obtained\n• `stream` – stream allocated\n*(Declare the variables using appropriate data types)*\n\n**Member methods:**\n• `void accept()` – Accept name, age and marks using methods of `Scanner` class.\n• `void allocation()` – Allocate the stream as per the table below.\n• `void print()` – Display student name, age, mks and stream allocated.\n\nCall all the above methods in `main` method using an object.",
            "table": {
              "headers": [
                "mks",
                "stream"
              ],
              "rows": [
                [
                  ">= 300",
                  "Science and Computer"
                ],
                [
                  ">= 200 and < 300",
                  "Commerce and Computer"
                ],
                [
                  ">= 75 and < 200",
                  "Arts and Animation"
                ],
                [
                  "< 75",
                  "Try Again"
                ]
              ]
            },
            "solution": {
              "codeTitle": "Student.java",
              "code": "import java.util.Scanner;\n\npublic class Student {\n    String name;\n    int age;\n    double mks;\n    String stream;\n\n    void accept() {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(\"Enter student name: \");\n        name = sc.nextLine();\n        System.out.print(\"Enter student age: \");\n        age = sc.nextInt();\n        System.out.print(\"Enter marks obtained: \");\n        mks = sc.nextDouble();\n    }\n\n    void allocation() {\n        if (mks >= 300)\n            stream = \"Science and Computer\";\n        else if (mks >= 200)\n            stream = \"Commerce and Computer\";\n        else if (mks >= 75)\n            stream = \"Arts and Animation\";\n        else\n            stream = \"Try Again\";\n    }\n\n    void print() {\n        System.out.println(\"Name   : \" + name);\n        System.out.println(\"Age    : \" + age);\n        System.out.println(\"Marks  : \" + mks);\n        System.out.println(\"Stream : \" + stream);\n    }\n\n    public static void main(String[] args) {\n        Student obj = new Student();\n        obj.accept();\n        obj.allocation();\n        obj.print();\n    }\n}",
              "vdt": [
                {
                  "name": "name",
                  "type": "String",
                  "purpose": "To store the name of the student"
                },
                {
                  "name": "age",
                  "type": "int",
                  "purpose": "To store the age of the student"
                },
                {
                  "name": "mks",
                  "type": "double",
                  "purpose": "To store the marks obtained by the student"
                },
                {
                  "name": "stream",
                  "type": "String",
                  "purpose": "To store the stream allocated to the student"
                }
              ]
            }
          },
          {
            "id": "icse2023-q4",
            "number": 4,
            "heading": "Question 4",
            "marks": 15,
            "prompt": "Define a class to accept 10 characters from a user. Using bubble sort technique arrange them in ascending order. Display the sorted array and original array.",
            "solution": {
              "codeTitle": "CharBubbleSort.java",
              "code": "import java.util.Scanner;\n\npublic class CharBubbleSort {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        char[] arr = new char[10];\n        char[] orig = new char[10];\n\n        System.out.println(\"Enter 10 characters:\");\n        for (int i = 0; i < 10; i++) {\n            arr[i] = sc.next().charAt(0);\n            orig[i] = arr[i];\n        }\n\n        // Bubble Sort in ascending order\n        for (int i = 0; i < arr.length - 1; i++) {\n            for (int j = 0; j < arr.length - 1 - i; j++) {\n                if (arr[j] > arr[j + 1]) {\n                    char temp = arr[j];\n                    arr[j] = arr[j + 1];\n                    arr[j + 1] = temp;\n                }\n            }\n        }\n\n        System.out.println(\"Original Array:\");\n        for (int i = 0; i < 10; i++) {\n            System.out.print(orig[i] + \" \");\n        }\n\n        System.out.println(\"\\nSorted Array (Ascending):\");\n        for (int i = 0; i < 10; i++) {\n            System.out.print(arr[i] + \" \");\n        }\n        System.out.println();\n    }\n}",
              "vdt": [
                {
                  "name": "arr[]",
                  "type": "char[]",
                  "purpose": "Stores the 10 input characters and holds the sorted array"
                },
                {
                  "name": "orig[]",
                  "type": "char[]",
                  "purpose": "Preserves a copy of the original unsorted array for display"
                },
                {
                  "name": "i, j",
                  "type": "int",
                  "purpose": "Loop control variables for input, sorting, and printing"
                },
                {
                  "name": "temp",
                  "type": "char",
                  "purpose": "Temporary variable used for swapping adjacent characters"
                }
              ]
            }
          },
          {
            "id": "icse2023-q5",
            "number": 5,
            "heading": "Question 5",
            "marks": 15,
            "prompt": "Define a class to overload the function `print` as follows:\n\n1. `void print()` — to print the following format:\n```\n1 1 1 1\n2 2 2 2\n3 3 3 3\n4 4 4 4\n5 5 5 5\n```\n\n2. `void print(int n)` — To check whether the number is a **lead number**. A lead number is the one whose sum of even digits is equal to sum of odd digits.\ne.g. `3669` → odd digits sum = `3 + 9 = 12`, even digits sum = `6 + 6 = 12` → `3669` is a lead number.",
            "solution": {
              "codeTitle": "OverloadPrint.java",
              "code": "import java.util.Scanner;\n\npublic class OverloadPrint {\n    void print() {\n        for (int i = 1; i <= 5; i++) {\n            for (int j = 1; j <= 4; j++) {\n                System.out.print(i + \" \");\n            }\n            System.out.println();\n        }\n    }\n\n    void print(int n) {\n        int temp = Math.abs(n);\n        int evenSum = 0, oddSum = 0;\n\n        while (temp > 0) {\n            int d = temp % 10;\n            if (d % 2 == 0)\n                evenSum += d;\n            else\n                oddSum += d;\n            temp /= 10;\n        }\n\n        if (evenSum == oddSum)\n            System.out.println(n + \" is a Lead Number.\");\n        else\n            System.out.println(n + \" is NOT a Lead Number.\");\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        OverloadPrint obj = new OverloadPrint();\n        obj.print();\n        System.out.print(\"Enter a number to check Lead Number: \");\n        int num = sc.nextInt();\n        obj.print(num);\n    }\n}",
              "vdt": [
                {
                  "name": "i, j",
                  "type": "int",
                  "purpose": "Nested loop counters for rows (1–5) and columns (1–4)"
                },
                {
                  "name": "n, temp",
                  "type": "int",
                  "purpose": "Input number and temporary copy for digit extraction"
                },
                {
                  "name": "d",
                  "type": "int",
                  "purpose": "Stores each extracted digit"
                },
                {
                  "name": "evenSum, oddSum",
                  "type": "int",
                  "purpose": "Accumulators for sum of even digits and sum of odd digits"
                }
              ]
            }
          },
          {
            "id": "icse2023-q6",
            "number": 6,
            "heading": "Question 6",
            "marks": 15,
            "prompt": "Define a class to accept a `String` and print the number of digits, alphabets and special characters in the string.\n\n**Example:**\n`S = \"KAPILDEV@83\"`\n**Output:**\nNumber of digits – 2\nNumber of Alphabets – 8\nNumber of Special characters – 1",
            "solution": {
              "codeTitle": "CharCount.java",
              "code": "import java.util.Scanner;\n\npublic class CharCount {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print(\"Enter a string: \");\n        String s = sc.nextLine();\n\n        int digits = 0, alphabets = 0, special = 0;\n\n        for (int i = 0; i < s.length(); i++) {\n            char ch = s.charAt(i);\n            if (Character.isDigit(ch))\n                digits++;\n            else if (Character.isLetter(ch))\n                alphabets++;\n            else\n                special++;\n        }\n\n        System.out.println(\"Number of digits - \" + digits);\n        System.out.println(\"Number of Alphabets - \" + alphabets);\n        System.out.println(\"Number of Special characters - \" + special);\n    }\n}",
              "vdt": [
                {
                  "name": "s",
                  "type": "String",
                  "purpose": "Stores the input string entered by the user"
                },
                {
                  "name": "i",
                  "type": "int",
                  "purpose": "Loop index to traverse every character of the string"
                },
                {
                  "name": "ch",
                  "type": "char",
                  "purpose": "Holds the current character at index i"
                },
                {
                  "name": "digits, alphabets, special",
                  "type": "int",
                  "purpose": "Counters for digits, alphabets, and special characters"
                }
              ]
            }
          },
          {
            "id": "icse2023-q7",
            "number": 7,
            "heading": "Question 7",
            "marks": 15,
            "prompt": "Define a class to accept values into an array of `double` data type of size 20. Accept a `double` value from user and search in the array using linear search method. If value is found display message `\"Found\"` with its position where it is present in the array. Otherwise display message `\"not found\"`.",
            "solution": {
              "codeTitle": "LinearSearchDouble.java",
              "code": "import java.util.Scanner;\n\npublic class LinearSearchDouble {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        double[] arr = new double[20];\n\n        System.out.println(\"Enter 20 double values:\");\n        for (int i = 0; i < 20; i++) {\n            arr[i] = sc.nextDouble();\n        }\n\n        System.out.print(\"Enter the double value to search: \");\n        double key = sc.nextDouble();\n\n        int pos = -1;\n        for (int i = 0; i < 20; i++) {\n            if (arr[i] == key) {\n                pos = i;\n                break;\n            }\n        }\n\n        if (pos != -1)\n            System.out.println(\"Found at position: \" + (pos + 1) + \" (index \" + pos + \")\");\n        else\n            System.out.println(\"not found\");\n    }\n}",
              "vdt": [
                {
                  "name": "arr[]",
                  "type": "double[]",
                  "purpose": "Array of size 20 storing double values"
                },
                {
                  "name": "key",
                  "type": "double",
                  "purpose": "Target double value to search in the array"
                },
                {
                  "name": "i",
                  "type": "int",
                  "purpose": "Loop counter for array input and linear search"
                },
                {
                  "name": "pos",
                  "type": "int",
                  "purpose": "Stores index where key is found (-1 if not found)"
                }
              ]
            }
          },
          {
            "id": "icse2023-q8",
            "number": 8,
            "heading": "Question 8",
            "marks": 15,
            "prompt": "Define a class to accept values in integer array of size 10. Find sum of one digit number and sum of two digit numbers entered. Display them separately.\n\n**Example:**\nInput: `a[] = {2, 12, 4, 9, 18, 25, 3, 32, 20, 1}`\n**Output:**\nSum of one digit numbers : 19\nSum of two digit numbers : 107",
            "solution": {
              "codeTitle": "DigitSumArray.java",
              "code": "import java.util.Scanner;\n\npublic class DigitSumArray {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int[] a = new int[10];\n        int oneDigitSum = 0, twoDigitSum = 0;\n\n        System.out.println(\"Enter 10 integers:\");\n        for (int i = 0; i < 10; i++) {\n            a[i] = sc.nextInt();\n            int absVal = Math.abs(a[i]);\n            if (absVal >= 0 && absVal <= 9)\n                oneDigitSum += a[i];\n            else if (absVal >= 10 && absVal <= 99)\n                twoDigitSum += a[i];\n        }\n\n        System.out.println(\"Sum of one digit numbers : \" + oneDigitSum);\n        System.out.println(\"Sum of two digit numbers : \" + twoDigitSum);\n    }\n}",
              "vdt": [
                {
                  "name": "a[]",
                  "type": "int[]",
                  "purpose": "Integer array of size 10 to store user input"
                },
                {
                  "name": "i",
                  "type": "int",
                  "purpose": "Loop index from 0 to 9"
                },
                {
                  "name": "absVal",
                  "type": "int",
                  "purpose": "Absolute value of current element to check 1-digit vs 2-digit"
                },
                {
                  "name": "oneDigitSum, twoDigitSum",
                  "type": "int",
                  "purpose": "Accumulators for sums of 1-digit and 2-digit numbers"
                }
              ]
            }
          }
        ]
      }
    ]
  }
];