export const introOopJavaTopic = {
  id: 'c9-intro-oop-java',
  title: 'Introduction to OOP & Java',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: CLASSIFICATION OF PROGRAMMING LANGUAGES
    // =========================================================================
    {
      id: 'c9-intro-languages',
      title: '1. Classification of Programming Languages (Low-Level vs High-Level, POP vs OOP)',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'Overview: How Programming Languages Are Classified',
          paragraphs: [
            'A computer only understands electrical signals represented in binary (0s and 1s). Programming languages allow humans to write instructions for computers and are classified into two main categories: Low-Level Languages and High-Level Languages.',
          ],
          codeTitle: 'Programming Language Hierarchy',
          code: `Programming Languages
├── 1. Low-Level Languages (Machine-oriented)
│   ├── Machine Language   (Binary: 0s and 1s, Op-codes)
│   └── Assembly Language  (Mnemonics like ADD, MOV, SUB)
│
└── 2. High-Level Languages (Human-readable)
    ├── Procedure-Oriented Programming (POP)  -> C, BASIC, FORTRAN
    ├── Object-Oriented Programming (OOP)     -> Java, C++, Python
    └── Structure-Oriented Programming        -> Pascal, COBOL`,
        },
        {
          heading: '1. Low-Level Languages',
          paragraphs: [
            'Low-level languages are closer to machine hardware and are difficult for humans to read, write, and debug.',
          ],
          bullets: [
            'Machine Language (1st Generation): Written directly in binary (0s and 1s) using operation codes (op-codes). Directly understood and executed by the CPU without any translator. Platform-dependent; debugging and error correction are very difficult.',
            'Assembly Language (2nd Generation): Uses short English-like codes called Mnemonics (such as ADD, SUB, MOV) instead of raw binary. Requires an Assembler to convert it into machine language. Still platform-dependent, though easier to read than machine language.',
            'Key Characteristics: Platform-dependent (tied to specific processor architecture), very fast execution speed, difficult error detection and correction, and requires deep knowledge of computer hardware.',
          ],
        },
        {
          heading: '2. High-Level Languages',
          paragraphs: [
            'High-level languages are closer to human language (English-like keywords and mathematical symbols), making them much easier to learn, write, and maintain.',
          ],
          bullets: [
            'Procedure-Oriented Programming (POP): A programming paradigm focused on procedures (functions/instructions) rather than data. Divides a large problem into smaller functions following a Top-Down approach. Examples: C, BASIC, FORTRAN.',
            'Object-Oriented Programming (OOP): A programming paradigm focused on objects and data rather than procedures. Combines data and the methods that operate on it inside objects, following a Bottom-Up approach. Examples: Java, Python, C++.',
            'Structure-Oriented Programming: Emphasizes clear, structured control flow (sequence, conditionals, loops, and subroutines) to avoid chaotic jumps. Examples: Pascal, COBOL.',
          ],
        },
        {
          heading: 'High-Level Language vs Low-Level Language',
          table: {
            headers: ['Feature', 'High-Level Language', 'Low-Level Language'],
            rows: [
              ['Abstraction', 'Closer to human language; easier to understand.', 'Closer to machine hardware; harder to read.'],
              ['Execution Speed', 'Slower due to abstraction and translation overhead.', 'Faster because it interacts directly with hardware.'],
              ['Portability', 'Highly portable; runs across multiple platforms.', 'Not portable (platform-dependent); tied to hardware architecture.'],
              ['Ease of Coding', 'Easier, with simpler syntax and built-in libraries.', 'Complex; requires detailed hardware knowledge.'],
              ['Error Fixing / Debugging', 'Easier to detect and fix errors.', 'Difficult to detect and correct errors.'],
              ['Translator Needed', 'Requires a Compiler or Interpreter.', 'Machine code needs none; Assembly needs an Assembler.'],
              ['Examples', 'C, Java, Python, JavaScript.', 'Machine Code, Assembly Language.'],
              ['Common Use Cases', 'Software development, web/mobile apps, AI, enterprise apps.', 'Operating systems, device drivers, firmware, embedded systems.'],
            ],
          },
        },
        {
          heading: 'Advantages & Limitations of High-Level and Low-Level Languages',
          table: {
            headers: ['Category', 'Advantages', 'Limitations'],
            rows: [
              [
                'High-Level Languages',
                '1. Easy to learn & use (human-readable syntax). 2. Portable across different machines. 3. Faster development using built-in libraries. 4. Easier debugging & maintenance.',
                '1. Slower execution speed. 2. Less direct control over hardware resources. 3. Higher memory usage due to abstraction. 4. Dependent on compilers/interpreters.',
              ],
              [
                'Low-Level Languages',
                '1. Fast execution speed (direct hardware interaction). 2. Greater hardware control (ideal for OS/embedded systems). 3. No translation needed for machine code (minimal for assembly).',
                '1. Complex & hard to learn (needs hardware architecture knowledge). 2. Not portable (processor-specific). 3. Difficult debugging & maintenance.',
              ],
            ],
          },
        },
        {
          heading: 'Procedure-Oriented Programming (POP) vs Object-Oriented Programming (OOP)',
          table: {
            headers: ['Feature', 'Procedure-Oriented (POP)', 'Object-Oriented (OOP)'],
            rows: [
              ['Primary Focus / Emphasis', 'Functions / Procedures (Instructions).', 'Data & Objects.'],
              ['Design Approach', 'Top-Down approach.', 'Bottom-Up approach.'],
              ['Data Security', 'Less secure; data moves openly across global functions.', 'More secure; data is hidden inside classes via encapsulation.'],
              ['Code Reusability', 'Less reusable.', 'Highly reusable (via Classes and Inheritance).'],
              ['Examples', 'C, BASIC, FORTRAN.', 'Java, C++, Python.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: LANGUAGE TRANSLATORS
    // =========================================================================
    {
      id: 'c9-intro-translators',
      title: '2. Language Translators (Compiler, Interpreter & Assembler)',
      readTime: '7 min read',
      blocks: [
        {
          heading: 'Why Do We Need Language Translators?',
          paragraphs: [
            'A computer’s CPU can only execute binary machine code (0s and 1s). A Language Translator is a system program that converts source code written by a programmer (in a High-Level or Assembly language) into machine-understandable Object Code.',
          ],
          bullets: [
            'Source Code: Human-readable program written by the programmer in a high-level or assembly language (e.g., saved as Program.java).',
            'Object Code: Low-level machine-understandable binary instructions generated after translation that the CPU can directly execute.',
          ],
        },
        {
          heading: 'Three Types of Language Translators',
          steps: [
            'Compiler: Translates the ENTIRE high-level source code into machine code (or bytecode in Java) all at once before execution. Detects and lists all syntax errors together. Produces faster execution. Examples: C, C++ (and Java’s javac).',
            'Interpreter: Translates and executes high-level code LINE BY LINE (statement by statement). Stops immediately at the first error encountered. Execution is slower because translation happens during runtime. Examples: Python, JavaScript (and Java’s JVM).',
            'Assembler: Converts Assembly Language programs (written in mnemonics like ADD, MOV) into machine language. Example: MASM (Microsoft Assembler).',
          ],
        },
        {
          heading: 'Compiler vs Interpreter (High-Frequency ICSE 2-Mark Question)',
          table: {
            headers: ['Feature', 'Compiler', 'Interpreter'],
            rows: [
              ['Translation Method', 'Translates the entire source code at once.', 'Translates and executes code line by line.'],
              ['Execution Speed', 'Faster execution after compilation.', 'Slower execution (translates while running).'],
              ['Error Detection', 'Detects and displays all syntax errors together at once.', 'Detects errors one by one and stops at the first error.'],
              ['Intermediate Code', 'Generates an intermediate object/bytecode file.', 'Does not save a separate machine code file.'],
              ['Example Languages', 'C, C++ (Java uses javac compiler).', 'Python, JavaScript (Java uses JVM interpreter).'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Exam Favorite: Which Translator Does Java Use?',
            text: 'Java uses BOTH a Compiler and an Interpreter! First, the Java Compiler (javac) translates .java source code into platform-independent Bytecode (.class). Then, the Java Interpreter — called the JVM (Java Virtual Machine) — converts bytecode into machine-specific object code and executes it.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: FOUR PRINCIPLES OF OOP
    // =========================================================================
    {
      id: 'c9-intro-oop-principles',
      title: '3. Four Principles (Pillars) of Object-Oriented Programming',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'The Four Pillars of OOP',
          paragraphs: [
            'Object-Oriented Programming rests on four foundational principles: Encapsulation, Inheritance, Polymorphism, and Data Abstraction. Expect at least 2 to 4 marks from these definitions and real-world examples in every ICSE exam.',
          ],
        },
        {
          heading: '1. Encapsulation',
          paragraphs: [
            'Encapsulation is the technique of binding (wrapping) data members (variables) and member methods (functions) together into a single unit — a class — to protect data from unauthorized external access and misuse.',
          ],
          bullets: [
            'Java Example: A class itself is the primary implementation of encapsulation because it bundles variables, constructors, and methods together and restricts direct access using access specifiers (such as private).',
            'Real-World Example: A medical capsule wrapping medicine inside a protective shell, or a TV casing enclosing internal circuits.',
            'Benefits: Enhances data security (Data Hiding) and improves code maintainability.',
          ],
        },
        {
          heading: '2. Inheritance',
          paragraphs: [
            'Inheritance is the mechanism by which a new class (Child Class / Subclass / Derived Class) acquires the properties (data) and behaviours (methods) of an existing class (Parent Class / Superclass / Base Class).',
          ],
          bullets: [
            'Example: A Car class inheriting common properties (speed, fuel, startEngine()) from a Vehicle class.',
            'Five Types of Inheritance: (1) Single Inheritance, (2) Multilevel Inheritance, (3) Hierarchical Inheritance, (4) Hybrid Inheritance, and (5) Multiple Inheritance (supported in Java through Interfaces, not classes).',
            'Benefits: Promotes code reusability, reduces redundancy, and creates logical hierarchical relationships between classes.',
          ],
        },
        {
          heading: '3. Polymorphism',
          paragraphs: [
            'Polymorphism (Greek: poly = many, morph = forms) is the ability of a function, method, or object to take on multiple forms — allowing the same name/interface to perform different tasks depending on the context or data types.',
          ],
          bullets: [
            'Compile-Time Polymorphism (Method Overloading): Multiple methods in the same class share the same name but have different parameter lists (e.g., area(double r) for a circle, area(int s) for a square, area(int l, int b) for a rectangle).',
            'Run-Time Polymorphism (Method Overriding): A subclass provides its own implementation of a method already defined in its parent class.',
            'Benefits: Improves flexibility, scalability, and readability of code.',
          ],
        },
        {
          heading: '4. Data Abstraction',
          paragraphs: [
            'Data Abstraction is the act of representing only the essential features of an entity while hiding complex background implementation details from the user.',
          ],
          bullets: [
            'Java Example: A BankAccount class exposing simple methods like deposit() and withdraw() while hiding internal database/balance calculations. Achieved formally using access specifiers, abstract classes, and interfaces.',
            'Real-World Example: Driving a car using the steering wheel, brake, and accelerator without needing to know how the internal combustion engine works; or using an ATM screen.',
            'Benefits: Reduces complexity for the user, enhances security, and improves code reusability.',
          ],
        },
        {
          heading: 'Quick Summary: One-Line Keyword Triggers for MCQs',
          table: {
            headers: ['OOP Principle', 'MCQ Keyword Trigger', 'Classic Example'],
            rows: [
              ['Encapsulation', 'Binding / wrapping data and methods together into a single unit.', 'A Java class / medicine capsule.'],
              ['Data Abstraction', 'Showing essential features while hiding background details.', 'ATM machine / BankAccount deposit() & withdraw().'],
              ['Inheritance', 'One class acquiring properties of another class / code reusability.', 'Car inheriting from Vehicle.'],
              ['Polymorphism', 'Same name, multiple forms / different purposes.', 'Method Overloading (area() for circle, square, rectangle).'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: ELEMENTARY CONCEPTS OF OBJECTS & CLASSES
    // =========================================================================
    {
      id: 'c9-intro-objects-classes',
      title: '4. Elementary Concepts of Objects & Classes (Blueprint, Instantiation & First Program)',
      readTime: '8 min read',
      blocks: [
        {
          heading: 'Objects: Real-World & Software Entities',
          paragraphs: [
            'An Object is an identifiable real-world or software entity that has a distinct identity, specific characteristics (state/attributes), and actions it can perform (behaviour/methods).',
          ],
          bullets: [
            'Three Core Properties of an Object: (1) Identity (unique name distinguishing it from others, e.g., myCar), (2) State / Attributes (data values stored in variables, e.g., color = "Blue", speed = 60), and (3) Behaviour (functions/methods it can perform, e.g., accelerate(), brake()).',
            'Instance: An object belonging to a particular class is called an Instance of that class.',
            'Message Passing: Objects communicate and interact with one another by calling each other’s methods (sending messages).',
          ],
        },
        {
          heading: 'Class: The Blueprint (Object Factory)',
          paragraphs: [
            'Objects that share the same attributes and behaviour are grouped together into a single template called a Class. A class is called an "Object Factory" or "Blueprint" because you can manufacture any number of objects from one class definition — just like a single house blueprint can build many individual houses.',
          ],
          bullets: [
            'Class as a User-Defined Data Type: A class defines a custom composite data type that combines primitive variables and methods.',
            'Instantiation: The process of creating an object (instance) of a class using the new keyword.',
            'Object Creation Syntax: ClassName referenceVariable = new ClassName();',
            'Example: Scanner sc = new Scanner(System.in); — here Scanner is the class, new allocates memory dynamically in the Heap, and sc is the Reference Variable storing the object’s memory address.',
          ],
        },
        {
          heading: 'Class vs Object (High-Frequency ICSE 2-Mark Question)',
          table: {
            headers: ['Basis of Difference', 'Class', 'Object'],
            rows: [
              ['Definition', 'A blueprint / template / object factory describing attributes and behaviours.', 'A real, tangible instance created from a class.'],
              ['Nature', 'Logical / conceptual entity.', 'Physical / real-world runtime entity.'],
              ['Memory Allocation', 'Does NOT occupy memory for instance fields when defined.', 'Occupies memory in Heap whenever created using new.'],
              ['Creation', 'Declared once using the class keyword.', 'Many objects can be created from a single class using the new keyword.'],
              ['Example', 'Student (blueprint)', 's1 ("Ashmita"), s2 ("Aadi") (actual objects)'],
            ],
          },
        },
        {
          heading: 'Your First Java Program (BlueJ / Standard Structure)',
          codeTitle: 'HelloWorld.java — Anatomy of a Basic Java Program',
          code: `// Single-line comment: Every Java program is written inside a class
public class HelloWorld {

    // Entry point where JVM begins program execution
    public static void main(String[] args) {
        System.out.println("Welcome to Pi & Pixels!"); // Prints and moves to next line
        System.out.print("Learning ");                 // Prints on the same line
        System.out.println("ICSE Class 9 Java!");
    }
}`,
          output: `Welcome to Pi & Pixels!
Learning ICSE Class 9 Java!`,
          bullets: [
            'class HelloWorld: Defines the class (Java programs must always be written inside a class).',
            'public static void main(String[] args): Starting point of execution in standalone Java applications.',
            'System.out.println(...) vs System.out.print(...): println() moves the cursor to a new line after printing, whereas print() keeps the cursor on the same line.',
            'Semicolon (;): Statement terminator marking the end of every executable Java statement.',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: INTRODUCTION TO JAVA — COMPILATION, JVM/JDK/JRE & FEATURES
    // =========================================================================
    {
      id: 'c9-intro-java-architecture',
      title: '5. Java Compilation Process, Bytecode, JVM, JRE, JDK, IDE & Features of Java',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'How Java Executes Code (The Two-Step Compilation & Interpretation Process)',
          paragraphs: [
            'Unlike C/C++ (which compile directly into machine code tied to one OS/CPU), Java uses a unique two-step translation process combining BOTH a compiler and an interpreter. This is what makes Java platform-independent ("Write Once, Run Anywhere" — WORA).',
          ],
          codeTitle: 'Java Execution Pipeline (.java -> Bytecode .class -> Machine Code)',
          code: `[ Java Source Code ]      (Human-readable file: Program.java)
         |
         v  Java Compiler (javac)
[   Java Bytecode   ]      (Platform-independent intermediate file: Program.class)
         |
         v  Java Virtual Machine / JVM (Interpreter + JIT for Windows / Mac / Linux)
[    Object Code    ]      (Platform-specific Machine Code executed by CPU)`,
          bullets: [
            'Step 1 — Compilation: The Java Compiler (javac) checks syntax errors and translates human-readable Source Code (.java) into platform-independent intermediate code called Bytecode (.class).',
            'Step 2 — Interpretation: The Java Virtual Machine (JVM) acts as an interpreter on the target OS (Windows, macOS, UNIX/Linux), translating the Bytecode (.class) into machine-specific Object Code (binary instructions) for the CPU to execute.',
            'Key File Extensions: Java Source Code = .java  |  Java Bytecode = .class.',
          ],
        },
        {
          heading: 'JDK, JRE, JVM & IDE (Full Forms & Relationship)',
          codeTitle: 'How JDK, JRE, and JVM Nest Inside Each Other',
          code: `+---------------------------------------------------------------+
|  JDK  (Java Development Kit)                                  |
|  Development Tools: javac (compiler), debugger, javadoc       |
|  +---------------------------------------------------------+  |
|  |  JRE  (Java Runtime Environment)                        |  |
|  |  Standard Class Libraries (java.lang, java.util, ...)   |  |
|  |  +---------------------------------------------------+  |  |
|  |  |  JVM  (Java Virtual Machine)                      |  |  |
|  |  |  Interprets Bytecode (.class) -> Machine Code     |  |  |
|  |  +---------------------------------------------------+  |  |
|  +---------------------------------------------------------+  |
+---------------------------------------------------------------+`,
          table: {
            headers: ['Acronym', 'Full Form', 'Role & Purpose'],
            rows: [
              ['JVM', 'Java Virtual Machine', 'The Java interpreter that reads Bytecode (.class) and executes it on any platform — powering WORA.'],
              ['JRE', 'Java Runtime Environment', 'Contains the JVM + standard Java class libraries needed to RUN Java applications.'],
              ['JDK', 'Java Development Kit', 'Contains the entire JRE + development tools (javac compiler, debugger) needed to CREATE and compile Java applications.'],
              ['IDE', 'Integrated Development Environment', 'Software providing a code editor, compiler, debugger, and runner in one window. Examples: BlueJ (used in ICSE), Eclipse, IntelliJ IDEA, VS Code.'],
            ],
          },
        },
        {
          heading: 'Types of Java Programs & Default Package',
          bullets: [
            'Stand-Alone Java Applications: Independent programs that run directly on a computer (using the JRE/JVM) and do NOT require a web browser. They always contain a main() method.',
            'Internet Applets (Web Applications): Small Java programs designed to be embedded inside web pages and executed within a Java-compatible web browser (historic ICSE syllabus concept — modern browsers no longer run applets, but ICSE MCQs still test the distinction!).',
            'Default Package (java.lang): The java.lang package (containing System, String, Math, Object, and Wrapper classes) is automatically imported into every Java program by default.',
          ],
        },
        {
          heading: 'Key Features (Characteristics) of Java',
          bullets: [
            'Platform Independent (WORA — Write Once, Run Anywhere): Compiled Bytecode (.class) runs unchanged on Windows, macOS, Linux, or UNIX via each OS’s JVM.',
            'Object-Oriented: Everything in Java is organized around classes and objects.',
            'Both Compiled and Interpreted: Combines the compile-time safety of a compiler (javac) with the portability of an interpreter (JVM).',
            'Secure: Runs inside the JVM sandbox and avoids direct memory pointer manipulation, preventing unauthorized memory access and virus injection.',
            'Robust & Reliable: Performs strict compile-time type checking, runtime exception handling, and automatic Garbage Collection (memory management).',
            'Portable: Strict data type sizes (e.g., int is ALWAYS 4 bytes on every machine) ensure identical behaviour across hardware.',
            'Case-Sensitive: Uppercase and lowercase letters are treated as completely distinct (e.g., Total, total, and TOTAL are three different identifiers; writing system.out.println instead of System.out.println causes a compile-time error).',
            'No Explicit Pointers: Unlike C/C++, Java does not expose raw memory pointers to programmers (making it simpler and safer).',
          ],
          callout: {
            type: 'warning',
            title: 'Common Exam MCQ Trap: What is NOT a Feature of Java?',
            text: 'Watch for distractors like "Use of Pointers", "Platform Dependent", or "Case Insensitive" — all three are FALSE for Java!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE PRACTICE BANK (30 MCQS + T/F + BLANKS + THEORY)
    // =========================================================================
    {
      id: 'c9-intro-practice-bank',
      title: '6. Complete Practice Bank (30 MCQs, True/False, Fill-in-the-Blanks & Theory Q&A)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Part A: 20 Core MCQs (From Chapters-1 Sheet)',
          qa: [
            {
              question: 'MCQ 1. Procedure Oriented Programming gives importance to:\n(1) Instructions only   (2) Instructions and data   (3) Data only   (4) None of these',
              answer: 'Correct Option: (1) Instructions only (procedures/functions).',
            },
            {
              question: 'MCQ 2. Procedure Oriented Programming mainly uses:\n(1) Top-down approach   (2) Top-down and bottom-up approach   (3) Bottom-up approach   (4) None of these',
              answer: 'Correct Option: (1) Top-down approach.',
            },
            {
              question: 'MCQ 3. Object Oriented Programming mainly uses:\n(1) Top-down approach   (2) Top-down and bottom-up approach   (3) Bottom-up approach   (4) None of these',
              answer: 'Correct Option: (3) Bottom-up approach.',
            },
            {
              question: 'MCQ 4. An object belonging to a particular class is known as a/an _____ of that class.\n(1) Interface   (2) Instance   (3) Alias   (4) Member',
              answer: 'Correct Option: (2) Instance.',
            },
            {
              question: 'MCQ 5. Objects that share the same attributes and behaviour are grouped together into a/an:\n(1) Interface   (2) Instance   (3) Alias   (4) Class',
              answer: 'Correct Option: (4) Class.',
            },
            {
              question: 'MCQ 6. _____ is the technique of binding both data and functions together to keep them safe from unauthorised access and misuse.\n(1) Abstraction   (2) Inheritance   (3) Encapsulation   (4) Polymorphism',
              answer: 'Correct Option: (3) Encapsulation.',
            },
            {
              question: 'MCQ 7. _____ refers to the act of representing essential features without including the background details.\n(1) Abstraction   (2) Inheritance   (3) Encapsulation   (4) Polymorphism',
              answer: 'Correct Option: (1) Abstraction.',
            },
            {
              question: 'MCQ 8. _____ is the feature by means of which one class acquires the properties of another class.\n(1) Abstraction   (2) Inheritance   (3) Encapsulation   (4) Polymorphism',
              answer: 'Correct Option: (2) Inheritance.',
            },
            {
              question: 'MCQ 9. The ability of a function or object to take on multiple forms is called:\n(1) Abstraction   (2) Inheritance   (3) Encapsulation   (4) Polymorphism',
              answer: 'Correct Option: (4) Polymorphism.',
            },
            {
              question: 'MCQ 10. The term OOP stands for:\n(1) Object Oriented Procedure   (2) Object Oriented Packet   (3) Object Oriented Programming   (4) Object Orientation Procedure',
              answer: 'Correct Option: (3) Object Oriented Programming.',
            },
            {
              question: 'MCQ 11. Java applications:\n(1) Are platform dependent   (2) Don’t need a platform to run   (3) Are platform independent   (4) Can’t run on Windows',
              answer: 'Correct Option: (3) Are platform independent.',
            },
            {
              question: 'MCQ 12. JVM stands for:\n(1) Java Visual Monitor   (2) Java Video Monitor   (3) Java Virtual Monitor   (4) Java Virtual Machine',
              answer: 'Correct Option: (4) Java Virtual Machine.',
            },
            {
              question: 'MCQ 13. JRE stands for:\n(1) Java Runtime Editor   (2) Java Runtime Environment   (3) Java Runtime Expression   (4) Java Runtime Enabler',
              answer: 'Correct Option: (2) Java Runtime Environment.',
            },
            {
              question: 'MCQ 14. Stand-alone Java applications _____ for execution.\n(1) Need Java-compatible web browser   (2) Need an assembler   (3) Don’t need Java-compatible web browser   (4) Need a linker',
              answer: 'Correct Option: (3) Don’t need Java-compatible web browser.',
            },
            {
              question: 'MCQ 15. Java uses _____ for execution.\n(1) Compiler and interpreter   (2) Interpreter only   (3) Compiler only   (4) None of these',
              answer: 'Correct Option: (1) Compiler and interpreter.',
            },
            {
              question: 'MCQ 16. A program that translates code written in a high-level language into machine code is called:\n(1) Assembler   (2) Linker   (3) Compiler   (4) None of these',
              answer: 'Correct Option: (3) Compiler.',
            },
            {
              question: 'MCQ 17. A program that translates an assembly language program into machine code is called a/an:\n(1) Assembler   (2) Linker   (3) Compiler   (4) None of these',
              answer: 'Correct Option: (1) Assembler.',
            },
            {
              question: 'MCQ 18. Java is:\n(1) Robust   (2) Object oriented   (3) Secure   (4) All of these',
              answer: 'Correct Option: (4) All of these.',
            },
            {
              question: 'MCQ 19. Java can be used to write:\n(1) Stand-alone applications only   (2) Both stand-alone and internet applications   (3) Internet applications only   (4) None of these',
              answer: 'Correct Option: (2) Both stand-alone and internet applications.',
            },
            {
              question: 'MCQ 20. Java applications can run on:\n(1) Windows platform   (2) Macintosh platform   (3) UNIX platform   (4) All of these',
              answer: 'Correct Option: (4) All of these.',
            },
          ],
        },
        {
          heading: 'Part B: 10 More MCQs (From Test on Chapter 1 & Test 1 Class 9 ICSE)',
          qa: [
            {
              question: 'MCQ 21. Codes used in Assembly Language are known as:\n(a) High-level codes   (b) Binary values   (c) Low-level codes   (d) Mnemonics',
              answer: 'Correct Option: (d) Mnemonics.',
            },
            {
              question: 'MCQ 22. Which of the following is a Structure-Oriented Language?\n(a) C   (b) Java   (c) Assembly   (d) Pascal',
              answer: 'Correct Option: (d) Pascal (COBOL is another classic example).',
            },
            {
              question: 'MCQ 23. The human-readable code we write is called _____, and the binary code the computer receives after conversion is called _____.\n(a) Object code, Source code   (b) Source code, Object code   (c) Bytecode, Source code   (d) Interpreted code, Source code',
              answer: 'Correct Option: (b) Source code, Object code.',
            },
            {
              question: 'MCQ 24. Extension of Java Source Code and Java Bytecode are respectively:\n(a) .class and .java   (b) .java and .class   (c) .source and .byte   (d) .java and .program',
              answer: 'Correct Option: (b) .java and .class.',
            },
            {
              question: 'MCQ 25. Three properties of an object are:\n(a) Identity, attribute, behavior   (b) Shape, identity, type   (c) Type, behavior, attribute   (d) Shape, attribute, behavior',
              answer: 'Correct Option: (a) Identity, attribute (state), behavior.',
            },
            {
              question: 'MCQ 26. In "Scanner sc = new Scanner(System.in);", what is sc?\n(a) Object   (b) Reference variable   (c) Address constant   (d) Primitive variable',
              answer: 'Correct Option: (b) Reference variable.',
            },
            {
              question: 'MCQ 27. Default package invoked automatically in every Java program is:\n(a) java.util   (b) java.lang   (c) java.net   (d) java.io',
              answer: 'Correct Option: (b) java.lang.',
            },
            {
              question: 'MCQ 28. The process of creating an object of a class is known as:\n(a) Initialization   (b) Instantiation   (c) Compilation   (d) Abstraction',
              answer: 'Correct Option: (b) Instantiation.',
            },
            {
              question: 'MCQ 29. Which of the following is NOT a feature of Java?\n(a) Dynamic   (b) Architecture Neutral   (c) Object-Oriented   (d) Use of Pointers',
              answer: 'Correct Option: (d) Use of Pointers.',
            },
            {
              question: 'MCQ 30. WORA in Java stands for:\n(a) Write Once Run Anywhere   (b) Write On Runtime Assistance   (c) Write Object Run Anywhere   (d) Write Once Read Always',
              answer: 'Correct Option: (a) Write Once Run Anywhere.',
            },
          ],
        },
        {
          heading: 'Part C: True / False & Fill in the Blanks (From Test on Chapter 1)',
          qa: [
            {
              question: 'True or False (5 Questions):\n1) Computer can directly understand any language.\n2) Machine language uses Op-Codes.\n3) High-level languages are machine dependent.\n4) It is easy to detect and correct errors in machine language.\n5) Procedure-oriented programming uses a bottom-up paradigm.',
              answer: '1) FALSE — Computers directly understand ONLY machine language (binary 0s and 1s).\n2) TRUE — Machine language instructions consist of binary operation codes (op-codes) and operands.\n3) FALSE — High-level languages are platform-independent (portable).\n4) FALSE — Debugging binary machine language is extremely difficult.\n5) FALSE — POP uses a TOP-DOWN approach (OOP uses bottom-up).',
            },
            {
              question: 'Fill in the Blanks (5 Questions):\n1) Two main categories of programming languages are ___________ and ___________.\n2) Three types of language translators are ___________, ___________, and ___________.\n3) C is an example of a ___________ language.\n4) Object-Oriented Programming puts emphasis on ___________.\n5) Procedure-Oriented Programming puts emphasis on ___________.',
              answer: '1) Low-Level Languages and High-Level Languages.\n2) Compiler, Interpreter, and Assembler.\n3) Procedure-Oriented (High-Level) language.\n4) Data and Objects.\n5) Functions / Procedures (Instructions).',
            },
          ],
        },
        {
          heading: 'Part D: Subjective & Distinction Questions (From Chapter 1 Unit Test)',
          qa: [
            {
              question: 'Q1. Classify programming languages and briefly describe each type. (5 Marks)',
              answer: 'Programming languages divide into:\n1) Low-Level Languages: (a) Machine Language — written in binary 0s and 1s, directly executed, hardware-dependent; (b) Assembly Language — uses mnemonics like ADD/MOV, translated by an Assembler.\n2) High-Level Languages: (a) Procedure-Oriented (POP) — focuses on functions, top-down (C, FORTRAN); (b) Object-Oriented (OOP) — focuses on objects & data, bottom-up (Java, C++, Python); (c) Structure-Oriented — emphasizes structured control flow (Pascal, COBOL).',
            },
            {
              question: 'Q2. State the four main principles of Object-Oriented Programming with one line each. (2.5 Marks)',
              answer: '1) Encapsulation: Binding data and methods together in a class to protect data.\n2) Inheritance: A child class deriving properties and methods from a parent class for reusability.\n3) Polymorphism: Ability of a function or object to take multiple forms (overloading/overriding).\n4) Data Abstraction: Showing essential features while hiding background implementation details.',
            },
            {
              question: 'Q3. Distinguish between High-Level and Low-Level programming languages (any 3 points). (2.5 Marks)',
              answer: '1) Readability: High-level is closer to English; low-level is closer to machine binary/mnemonics.\n2) Portability: High-level is portable across platforms; low-level is machine-dependent.\n3) Speed & Debugging: Low-level executes faster but is hard to debug; high-level executes slightly slower due to translation but is much easier to debug.',
            },
            {
              question: 'Q4. Distinguish between OOP and POP (any 3 points). (2.5 Marks)',
              answer: '1) Focus: OOP focuses on data and objects; POP focuses on procedures/functions.\n2) Approach: OOP uses a bottom-up approach; POP uses a top-down approach.\n3) Reusability & Security: OOP offers high reusability and data hiding via encapsulation; POP has lower reusability and exposes global data.',
            },
            {
              question: 'Q5. Distinguish between a Compiler and an Interpreter. What is an Assembler? (2.5 Marks)',
              answer: 'Compiler vs Interpreter: A compiler translates the entire source program at once, shows all syntax errors together, and gives faster execution (e.g., C, C++). An interpreter translates and executes line by line, stops at the first error, and executes slower (e.g., Python, JavaScript).\nAssembler: A translator that converts Assembly Language (mnemonics) into binary machine code (e.g., MASM).',
            },
            {
              question: 'Q6. Distinguish between Class and Object. Write the syntax for creating an object. (2 Marks)',
              answer: 'A class is a logical blueprint/object factory that does not allocate memory for instance variables, whereas an object is a real runtime instance of a class that occupies Heap memory.\nSyntax: ClassName objectRef = new ClassName();',
            },
            {
              question: 'Q7. Explain the Java code conversion process and state what "Java is case-sensitive" means. (2 Marks)',
              answer: 'Java Code Conversion: Source code (.java) is compiled by javac into platform-independent Bytecode (.class), which the JVM then interprets into machine-specific object code for execution.\nCase-Sensitive: Java treats uppercase and lowercase letters as completely different symbols — e.g., "Age" and "age" are two distinct variables, and keywords like "int" or "class" must always be written in lowercase.',
            },
          ],
        },
      ],
    },
  ],
};