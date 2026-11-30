export const constructorsTopic = {
  id: 'c10-constructors',
  title: 'Constructors',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: INTRODUCTION, RULES & CONSTRUCTOR VS METHOD
    // =========================================================================
    {
      id: 'c10-constructors-intro-rules',
      title: '1. Introduction, Core Rules & Access Specifiers',
      readTime: '8 min read',
      blocks: [
        {
          heading: 'What is a Constructor?',
          paragraphs: [
            'A constructor in Java is a special member of a class used to initialize the instance (non-static) data members of an object at the exact moment the object is created.',
            'Whenever you create an object using the new keyword (instantiation), Java allocates memory for the object in the Heap and automatically invokes the matching constructor to set its initial state.',
          ],
          codeTitle: 'Basic Syntax & Automatic Invocation',
          code: `class Car {
    String brand;
    int speed;

    // Constructor: exact same name as class, NO return type
    Car() {
        brand = "Honda";
        speed = 60;
    }

    void show() {
        System.out.println(brand + " running at " + speed + " km/h");
    }

    public static void main(String[] args) {
        Car c = new Car(); // Constructor is called automatically here
        c.show();
    }
}`,
          output: `Honda running at 60 km/h`,
        },
        {
          heading: 'Complete List of Constructor Rules (ICSE Essential Points)',
          bullets: [
            'Name Rule: A constructor must have the exact same name as its class (case-sensitive).',
            'No Return Type: A constructor does NOT have any return type — not even void. Writing void or int before the name turns it into a normal method, not a constructor.',
            'No Return Value: Because it has no return type, a constructor cannot return any value (though an empty return; statement is technically legal to exit early).',
            'Automatic Invocation: It is invoked automatically when an object is created using the new keyword.',
            'Cannot Be Called Manually: You cannot invoke a constructor directly on an existing object like a regular method (e.g., obj.Car(); causes a compile-time error).',
            'Initializes Non-Static Members Only: Constructors initialize instance (non-static) data members of an object. They do NOT initialize static (class) variables.',
            'Cannot Be Static: Constructors can never be declared static because they exist specifically to initialize individual objects.',
            'Implicit Default Constructor: If no constructor is defined by the programmer, the Java compiler automatically supplies a default no-argument constructor.',
            'Overloading Allowed: A class can have multiple constructors with different parameter lists (Constructor Overloading).',
            'Not Inherited: Subclasses do not inherit constructors from a superclass (though they can call them using super()).',
          ],
        },
        {
          heading: 'Default Access Specifier & Private Constructors',
          paragraphs: [
            'A constructor can use any access specifier: public, protected, default (package-private), or private.',
          ],
          bullets: [
            'Default Access Specifier Rule: When the compiler generates a default constructor, its access specifier matches the class access specifier.',
            'If the class is declared public (e.g., public class Student), the compiler-generated default constructor is also public.',
            'If the class has no modifier (e.g., class Student), the compiler-generated default constructor is package-private (default) — accessible within the same package, but not outside it.',
            'Can a constructor be private? Yes. Making a constructor private prevents outside classes from creating objects directly with new. It is used in the Singleton Design Pattern (ensuring only one object of a class exists) or utility classes like java.lang.Math.',
          ],
          callout: {
            type: 'warning',
            title: 'Classic ICSE Board Trap',
            text: 'If you write "void Demo() { ... }" inside class Demo, Java treats it as an ordinary method named Demo, NOT a constructor. It will compile without error, will NOT run when you do "new Demo()", and Java will silently supply a separate default constructor.',
          },
        },
        {
          heading: 'Default Values Assigned by Java to Instance Variables',
          paragraphs: [
            'When a default constructor runs (or when a constructor does not explicitly assign a field), Java initializes instance variables and array elements to their default values. Remember: local variables inside methods or constructors NEVER receive default values.',
          ],
          table: {
            headers: ['Data Type', 'Default Initial Value'],
            rows: [
              ['byte, short, int', '0'],
              ['long', '0L'],
              ['float', '0.0f'],
              ['double', '0.0d (0.0)'],
              ['char', "'\\u0000' (null character)"],
              ['boolean', 'false'],
              ['String / Any Object Reference / Array', 'null'],
            ],
          },
        },
        {
          heading: 'Constructor vs Method (High-Frequency 2-Mark Question)',
          table: {
            headers: ['Basis of Difference', 'Constructor', 'Method (Function)'],
            rows: [
              ['Name', 'Must be identical to the class name.', 'Can be any valid Java identifier.'],
              ['Return Type', 'Has NO return type — not even void.', 'Must declare a return type (or void).'],
              ['Purpose', 'Initializes the instance data members of a newly created object.', 'Defines the behavior / operations an object or class performs.'],
              ['Invocation', 'Called automatically when an object is created using new.', 'Must be called explicitly using an object reference or class name.'],
              ['Default Provision', 'Compiler supplies a default constructor if none is written.', 'Compiler never supplies default methods.'],
              ['static Modifier', 'Cannot be declared static.', 'Can be static or non-static.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: TYPES OF CONSTRUCTORS
    // =========================================================================
    {
      id: 'c10-constructors-types',
      title: '2. Types of Constructors (Default, No-Arg, Parameterized, Copy)',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'Overview of the Four Types of Constructors',
          table: {
            headers: ['Constructor Type', 'Defined By', 'Parameters', 'Primary Use'],
            rows: [
              ['Default Constructor', 'Java Compiler (implicitly)', 'None', 'Initializes instance variables to standard default values (0, 0.0, false, null).'],
              ['Non-Parameterized (No-Arg)', 'Programmer (explicitly)', 'None', 'Initializes instance variables with custom fixed initial values.'],
              ['Parameterized Constructor', 'Programmer (explicitly)', 'One or more', 'Initializes different objects with distinct custom values at creation time.'],
              ['Copy Constructor', 'Programmer (manually in Java)', 'An object of the same class', 'Creates a new independent object by copying field values from an existing object.'],
            ],
          },
        },
        {
          heading: '1. Default Constructor (Compiler-Provided)',
          paragraphs: [
            'If a class contains NO constructor written by the programmer, the Java compiler automatically inserts an invisible no-argument constructor into the bytecode (.class file). It takes no parameters and leaves all instance variables at their default Java values.',
            'Crucial Rule: The moment you define ANY constructor (parameterized or non-parameterized), the compiler stops generating the default constructor. Therefore, a compiler-generated default constructor and a user-defined non-parameterized constructor can NEVER coexist in the same class.',
          ],
          codeTitle: 'Default Constructor in Action',
          code: `class Box {
    int length;
    double weight;
    String label;

    // No constructor written here -> Java compiler provides Box() implicitly

    void show() {
        System.out.println(length + ", " + weight + ", " + label);
    }

    public static void main(String[] args) {
        Box b = new Box(); // Calls compiler's default constructor
        b.show();
    }
}`,
          output: `0, 0.0, null`,
        },
        {
          heading: '2. Non-Parameterized (No-Argument) Constructor',
          paragraphs: [
            'This is a constructor explicitly written by the programmer with empty parentheses (). Unlike the compiler-provided default constructor, it lets you assign your own meaningful starting values or execute setup statements.',
          ],
          codeTitle: 'User-Defined Non-Parameterized Constructor',
          code: `class Apple {
    int count;

    Apple() {
        count = 10;
        System.out.println("Non-parameterized constructor called");
    }

    public static void main(String[] args) {
        Apple a = new Apple();
        System.out.println("Count = " + a.count);
    }
}`,
          output: `Non-parameterized constructor called
Count = 10`,
        },
        {
          heading: '3. Parameterized Constructor',
          paragraphs: [
            'A parameterized constructor accepts one or more arguments so that each object can be initialized with its own custom values right when it is created.',
          ],
          codeTitle: 'Parameterized Constructor & Missing No-Arg Trap',
          code: `class Apple {
    int x;

    Apple(int value) {
        x = value;
    }

    public static void main(String[] args) {
        Apple a1 = new Apple(25);
        Apple a2 = new Apple(99);
        System.out.println(a1.x + " and " + a2.x);

        // Apple a3 = new Apple(); // COMPILE-TIME ERROR!
        // Why? Because a parameterized constructor exists, so Java
        // did NOT generate a default no-argument constructor.
    }
}`,
          output: `25 and 99`,
          callout: {
            type: 'tip',
            title: 'Important Exam Question',
            text: 'Q: What happens if a class has only parameterized constructors and you write "new ClassName()"? Answer: Compile-time error, because the compiler does not create a default constructor once any user-defined constructor exists. You must either pass matching arguments or explicitly write a no-arg constructor.',
          },
        },
        {
          heading: '4. Copy Constructor',
          paragraphs: [
            'Unlike C++, Java does not provide a built-in copy constructor, but you can easily create one manually by defining a constructor that accepts a reference to another object of the same class.',
            'It copies every field from the passed object into the newly created object. Because both objects occupy separate memory locations in the Heap, modifying one later does NOT change the other.',
          ],
          codeTitle: 'Copy Constructor Example (Class Information)',
          code: `class Information {
    int a, b;
    String s;

    // Parameterized Constructor
    Information(int a, int b, String s) {
        this.a = a;
        this.b = b;
        this.s = s;
    }

    // Copy Constructor
    Information(Information ob) {
        this.a = ob.a;
        this.b = ob.b;
        this.s = ob.s;
    }

    void change() {
        int temp = a;
        a = b;
        b = temp;
    }

    void show() {
        System.out.println("a = " + a + ", b = " + b + ", s = " + s);
    }

    public static void main(String[] args) {
        Information ob1 = new Information(10, 20, "Pi & Pixels");
        Information ob2 = new Information(ob1); // Copy ob1 into ob2

        ob2.change(); // Swaps a and b ONLY inside ob2

        ob1.show();
        ob2.show();
    }
}`,
          output: `a = 10, b = 20, s = Pi & Pixels
a = 20, b = 10, s = Pi & Pixels`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: THIS KEYWORD, SHADOWING, CHAINING & ANONYMOUS OBJECTS
    // =========================================================================
    {
      id: 'c10-constructors-this-chaining',
      title: '3. this Keyword, Variable Shadowing & Constructor Chaining',
      readTime: '7 min read',
      blocks: [
        {
          heading: 'Why is the "this" Keyword Needed in Constructors?',
          paragraphs: [
            'The this keyword is a reference variable inside any non-static method or constructor that refers to the current object being constructed or invoked.',
            'When a constructor parameter (local variable) has the exact same name as an instance variable, the parameter hides — or shadows — the instance variable. Without this, writing name = name; merely assigns the parameter back to itself, leaving the instance variable untouched at its default value (null or 0).',
          ],
          codeTitle: 'Resolving Variable Shadowing with "this"',
          code: `class Student {
    String name;
    int roll;

    Student(String name, int roll) {
        // Without 'this', 'name = name;' would leave instance 'name' as null!
        this.name = name; // Left = instance variable, Right = parameter
        this.roll = roll;
    }

    void display() {
        System.out.println(name + " (Roll: " + roll + ")");
    }

    public static void main(String[] args) {
        Student s = new Student("Bidisha", 12);
        s.display();
    }
}`,
          output: `Bidisha (Roll: 12)`,
        },
        {
          heading: 'Constructor Chaining Using this()',
          paragraphs: [
            'Can one constructor call another constructor in the same class? Yes — using this(...) with matching arguments. This technique is called Constructor Chaining and avoids duplicating initialization code across overloaded constructors.',
          ],
          bullets: [
            'Rule 1: The this(...) call MUST be the very first statement inside the constructor body; placing any statement before it causes a compile-time error.',
            'Rule 2: A constructor can make at most one this(...) call.',
            'Rule 3: Recursive or cyclic constructor calls (e.g., A() calls A(int) and A(int) calls A()) are illegal and cause a compile-time error.',
          ],
          codeTitle: 'Constructor Chaining Example (Class Apple)',
          code: `class Apple {
    int x;

    Apple() {
        this(5); // Calls Apple(int x) first!
        System.out.println("Default constructor finished");
    }

    Apple(int x) {
        this.x = x;
        System.out.println("Parameterized constructor: x = " + this.x);
    }

    public static void main(String[] args) {
        Apple ob = new Apple();
    }
}`,
          output: `Parameterized constructor: x = 5
Default constructor finished`,
        },
        {
          heading: 'Anonymous Objects (Objects Without a Reference Variable)',
          paragraphs: [
            'Sometimes you only need to run a constructor or call a single method once without storing the object in a variable. Writing new ClassName(args); creates an anonymous object in the Heap, runs the constructor immediately, and lets you chain a single method call onto it.',
          ],
          codeTitle: 'Anonymous Object Patterns (Frequently Asked in Output Snippets)',
          code: `class Demo {
    int a, b;

    Demo(int x) {
        a = x;
        b = 1;
        System.out.println("Sum = " + (a + b));
    }

    Demo(int x, int y) {
        a = x;
        b = y;
    }

    void showFirst() {
        System.out.println("First = " + a);
    }

    public static void main(String[] args) {
        new Demo(4);                  // Runs constructor directly
        new Demo(5, 6).showFirst();   // Creates object & calls one method
    }
}`,
          output: `Sum = 5
First = 5`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: CONSTRUCTOR OVERLOADING
    // =========================================================================
    {
      id: 'c10-constructors-overloading',
      title: '4. Constructor Overloading (Polymorphism in Constructors)',
      readTime: '7 min read',
      blocks: [
        {
          heading: 'What is Constructor Overloading?',
          paragraphs: [
            'Defining multiple constructors within the same class — all sharing the class name — with different parameter lists is called Constructor Overloading. It is an example of Compile-Time Polymorphism because the Java compiler decides which constructor to invoke based on the number, data type, or order of arguments passed to new.',
          ],
          bullets: [
            'Different number of parameters: Data(), Data(int a), Data(int x, int y)',
            'Different data types of parameters: Demo(int x), Demo(double x), Demo(String x)',
            'Different order of parameter types: Demo(int a, double b), Demo(double a, int b)',
            'Invalid Overloading: Two constructors with the exact same parameter types (even if parameter names differ, e.g., Demo(int a) and Demo(int b)) cause a compile-time error.',
          ],
        },
        {
          heading: 'Worked Example 1: Overloading with 0, 1, and 2 Parameters (Class Data)',
          codeTitle: 'Data.java (From Class 10 Revision Snippets)',
          code: `class Data {
    int x, y;

    Data() {
        x = 5;
        y = 10;
        System.out.println(x + y);
    }

    Data(int a) {
        x = a;
        y = 10;
        System.out.println(x * y);
    }

    Data(int x, int y) {
        this.x = x;
        this.y = y;
        System.out.println(x % y);
    }

    public static void main(String[] args) {
        Data ob1 = new Data();       // Calls Data()          -> 5 + 10 = 15
        Data ob2 = new Data(3);      // Calls Data(int)       -> 3 * 10 = 30
        Data ob3 = new Data(4, 5);   // Calls Data(int, int)  -> 4 % 5  = 4
    }
}`,
          output: `15
30
4`,
          callout: {
            type: 'tip',
            title: 'Quick Modulo Check',
            text: 'In ob3 = new Data(4, 5), remember the modulo rule: when a < b for positive integers, a % b = a. So 4 % 5 evaluates to 4.',
          },
        },
        {
          heading: 'Worked Example 2: Overloading with String Arguments',
          codeTitle: 'Program.java (From Test on Constructors)',
          code: `class Program {
    Program() {
        System.out.println("Jhor Uthche");
    }

    Program(String s) {
        System.out.println("Current " + s);
    }

    Program(String s1, String s2) {
        System.out.println("Current " + s1 + s2);
    }

    Program(String s1, String s2, String s3) {
        System.out.println("Current " + s1 + s2 + s3);
    }

    Program(String s1, String s2, String s3, String s4) {
        System.out.println("Current " + s1 + s2 + s3 + s4);
    }

    public static void main(String[] args) {
        Program obj1 = new Program();
        Program obj2 = new Program("chole gache");
        Program obj3 = new Program("aar asbe", "na");
        Program obj4 = new Program("is ", "back ", "yayyy!");
        Program obj5 = new Program("abar ", "chole ", "gache", " ");
    }
}`,
          output: `Jhor Uthche
Current chole gache
Current aar asbena
Current is back yayyy!
Current abar chole gache `,
          callout: {
            type: 'warning',
            title: 'Watch the Spaces in String Concatenation!',
            text: 'In obj3 = new Program("aar asbe", "na"), there is no space at the end of "aar asbe" or start of "na", so Java prints "Current aar asbena" without a space between asbe and na.',
          },
        },
        {
          heading: 'Worked Example 3: Overloading with Arithmetic Updates (Class Sample)',
          codeTitle: 'Sample.java (From Class 10 Snippets)',
          code: `class Sample {
    int value;

    Sample() {
        value = 5;
        value += 3;
        System.out.println("Default Constructor: " + value);
    }

    Sample(int x) {
        value = x;
        value *= 2;
        System.out.println("Constructor: " + value);
    }

    public static void main(String[] args) {
        Sample obj1 = new Sample();
        Sample obj2 = new Sample(4);
    }
}`,
          output: `Default Constructor: 8
Constructor: 8`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: THEORY Q&A & MCQS (INTERACTIVE PRACTICE)
    // =========================================================================
    {
      id: 'c10-constructors-theory-mcqs',
      title: '5. Theory Q&A & Practice MCQs',
      readTime: '12 min read',
      blocks: [
        {
          heading: 'Part A: Important Theory Q&A (Click Show Answer to Check)',
          qa: [
            {
              question: '1. What is a constructor in Java?',
              answer: 'A constructor is a special member of a class having the same name as the class and no return type, used to initialize the non-static data members of an object automatically when the object is created using the new keyword.',
            },
            {
              question: '2. How many values can a constructor return?',
              answer: 'Zero. Constructors do not return any value and have no return type — not even void.',
            },
            {
              question: '3. How is a constructor different from a normal method?',
              answer: '1) A constructor has no return type (not even void), while a method must have one. 2) A constructor must have the exact same name as the class, whereas a method can have any valid name. 3) A constructor is called automatically on object creation via new, while a method is invoked explicitly. 4) A constructor initializes data members; a method defines object behavior.',
            },
            {
              question: '4. Can a constructor be overloaded?',
              answer: 'Yes. You can define multiple constructors in the same class with different parameter lists (different number, types, or order of parameters). This is called Constructor Overloading.',
            },
            {
              question: '5. What is a default constructor vs a user-defined non-parameterized constructor?',
              answer: 'A default constructor is implicitly inserted by the Java compiler ONLY when no constructor is written in the class; it initializes fields to default values (0, 0.0, false, null). A non-parameterized (no-arg) constructor is explicitly written by the programmer with empty parentheses () to assign custom initial values.',
            },
            {
              question: '6. Can we call a constructor manually like a normal method (e.g., ob.MyClass())?',
              answer: 'No. Constructors are invoked automatically only when an object is created using the new keyword (or from another constructor via this() / super()).',
            },
            {
              question: '7. Can a constructor be declared private? Why would you do that?',
              answer: 'Yes. A private constructor restricts direct object creation from outside the class. It is commonly used in the Singleton Design Pattern or in utility classes containing only static methods.',
            },
            {
              question: '8. Can a constructor call another constructor in the same class?',
              answer: 'Yes, using the this(...) keyword as the very first statement inside the constructor body. This is called Constructor Chaining.',
            },
            {
              question: '9. What happens if a class has only parameterized constructors and no default constructor?',
              answer: 'You must pass matching arguments whenever creating an object with new. Trying to call new ClassName() with no arguments produces a compile-time error because the compiler does not generate a default constructor once a user-defined constructor exists.',
            },
            {
              question: '10. Why is the "this" keyword needed inside a constructor?',
              answer: 'When a constructor parameter has the same name as an instance variable, the parameter shadows the instance variable. Writing this.varName explicitly refers to the current object’s instance variable.',
            },
            {
              question: '11. Write a Java statement to create an object of class Hello with reference name ref passing two integers and one double to its constructor.',
              answer: 'Use the new keyword followed by the class name and arguments matching the parameter order:',
              code: `Hello ref = new Hello(10, 20, 3.5);`,
            },
          ],
        },
        {
          heading: 'Part B: Board-Style MCQs (From Test on Constructors & Practice Papers)',
          qa: [
            {
              question: 'MCQ 1. The constructor supplied by the compiler if no constructor is defined by the user is known as:\n(a) No-argument constructor   (b) Default constructor   (c) Copy constructor   (d) Parameterized constructor',
              answer: 'Correct Option: (b) Default constructor. Java automatically inserts a default constructor only when the programmer defines no constructors.',
            },
            {
              question: 'MCQ 2. A constructor is called when:\n(a) An object is created   (b) It is called using an object   (c) It never gets called   (d) Constructor is defined',
              answer: 'Correct Option: (a) An object is created (using the new keyword).',
            },
            {
              question: 'MCQ 3. The name of a constructor is the same as:\n(a) Nearest function   (b) Function above it   (c) Class name   (d) Package name',
              answer: 'Correct Option: (c) Class name.',
            },
            {
              question: 'MCQ 4. What is the return type of a constructor?\n(a) int   (b) double   (c) void   (d) Constructor has no return type (not even void)',
              answer: 'Correct Option: (d) Constructor has no return type (not even void).',
            },
            {
              question: 'MCQ 5. Defining multiple constructors with different parameter lists is known as:\n(a) Constructor Re-defining   (b) Constructor Overloading   (c) Constructor Overriding   (d) It will throw an error',
              answer: 'Correct Option: (b) Constructor Overloading.',
            },
            {
              question: 'MCQ 6. A constructor is used to initialize:\n(a) Static data members of a class   (b) Non-static data members of a class   (c) Constants   (d) All data members',
              answer: 'Correct Option: (b) Non-static data members of a class.',
            },
            {
              question: 'MCQ 7. Which keyword is used to resolve a conflict when a local variable name is the same as an instance variable?\n(a) this   (b) new   (c) goto   (d) const',
              answer: 'Correct Option: (a) this.',
            },
            {
              question: 'MCQ 8. The "this" keyword refers to:\n(a) Current object’s members   (b) Local member   (c) Parameterized member   (d) Static members',
              answer: 'Correct Option: (a) Current object’s members.',
            },
            {
              question: 'MCQ 9. If a constructor is defined by the user, will the compiler generate the default constructor?\n(a) Yes   (b) No',
              answer: 'Correct Option: (b) No. Defining any constructor disables automatic generation of the default constructor.',
            },
            {
              question: 'MCQ 10. Can a compiler-generated default constructor and a user-defined non-parameterized constructor coexist in a class?\n(a) Yes   (b) No',
              answer: 'Correct Option: (b) No. The moment you write a user-defined non-parameterized constructor, the compiler stops generating the default constructor (and two 0-arg constructors cannot exist in the same class anyway).',
            },
            {
              question: 'MCQ 11. Which of the following statements about constructors in Java is TRUE?\n(a) A constructor can have a return type.   (b) A constructor must always be declared as public.   (c) A constructor is automatically called when an object is created.   (d) A class can have only one constructor.',
              answer: 'Correct Option: (c) A constructor is automatically called when an object is created. (Constructors cannot have return types, can have any access specifier, and can be overloaded.)',
            },
            {
              question: 'MCQ 12. Which of the following is NOT a valid way to create an object in Java?\n(a) new ClassName();   (b) ClassName obj = new ClassName();   (c) ClassName obj = ClassName();   (d) new ClassName().methodName();',
              answer: 'Correct Option: (c) ClassName obj = ClassName(); — it is missing the new keyword!',
            },
            {
              question: 'MCQ 13. Identify the constructor type: class Fruit { int a, b; Fruit(int a, int b) { this.a = a; this.b = b; } }\n(a) Default Constructor   (b) Parameterized Constructor   (c) Copy Constructor   (d) Logical Error',
              answer: 'Correct Option: (b) Parameterized Constructor (it accepts two int arguments and initializes instance fields using this).',
            },
            {
              question: 'MCQ 14. Default values are automatically assigned to:\n(a) Local variables only   (b) Instance variables and array elements   (c) Only static final variables   (d) Every variable in Java',
              answer: 'Correct Option: (b) Instance variables (and static class variables) and array elements. Printing an uninitialized local variable causes a compile-time error!',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: FIND OUTPUT & FIND ERRORS (SOLVED SNIPPETS)
    // =========================================================================
    {
      id: 'c10-constructors-output-errors',
      title: '6. Find Output & Find Errors (Solved Snippets)',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'Snippet 1: Default Constructor Values (Find Output)',
          codeTitle: 'SAQ 2 — Test on Constructors',
          code: `class Program {
    int a, b;

    void show() {
        System.out.println("a=" + a);
        System.out.println("b=" + b);
    }

    public static void main(String args[]) {
        Program obj = new Program();
        obj.show();
    }
}`,
          qa: [
            {
              question: 'What is the output of Snippet 1?',
              answer: 'Because no constructor is defined, the compiler supplies a default constructor and initializes int instance variables a and b to 0.',
              code: `a=0
b=0`,
            },
          ],
        },
        {
          heading: 'Snippet 2: Constructor Overloading with this (Find Output)',
          codeTitle: 'SAQ 3 — Test on Constructors',
          code: `class Program {
    int x, y;

    Program() {
        x = 10;
        y = 20;
        System.out.println(x * y);
    }

    Program(int x, int y) {
        this.x = x;
        this.y = y;
        System.out.println(x * y);
    }

    public static void main(String args[]) {
        Program obj = new Program();
        Program obj2 = new Program(20, 30);
    }
}`,
          qa: [
            {
              question: 'What is the output of Snippet 2?',
              answer: 'obj invokes Program() which prints 10 * 20 = 200. obj2 invokes Program(20, 30) which prints 20 * 30 = 600.',
              code: `200
600`,
            },
          ],
        },
        {
          heading: 'Snippet 3: Anonymous Object Construction (Find Output)',
          codeTitle: 'SAQ 4 — Test on Constructors',
          code: `class Program {
    int a, b;

    Program(int x) {
        a = x;
        b = 1;
        System.out.println(a + b);
    }

    public static void main(String args[]) {
        new Program(4);
    }
}`,
          qa: [
            {
              question: 'What is the output of Snippet 3?',
              answer: 'new Program(4) creates an anonymous object and immediately runs Program(int x) with x = 4, setting a = 4, b = 1 and printing 4 + 1 = 5.',
              code: `5`,
            },
          ],
        },
        {
          heading: 'Snippet 4: Ternary + Switch Fall-Through + Anonymous Objects (Find Output)',
          codeTitle: 'SAQ 5 — Test on Constructors',
          code: `class Program {
    int x, y;

    Program(int a, int b) {
        x = a;
        y = b;
    }

    void display1() {
        System.out.println(x);
    }

    void display2() {
        System.out.println(y);
    }

    public static void main(String args[]) {
        int a = 6, b = 5;
        switch ((a < b) ? a : b) {
            case 5: new Program(5, 6).display1();
            case 6: new Program(10, 15).display2();
                    break;
            default: System.out.println("Wrong Input");
        }
    }
}`,
          qa: [
            {
              question: 'Trace the dry run and find the output of Snippet 4.',
              answer: 'Step 1: (6 < 5) is false, so ternary returns b = 5. Step 2: switch(5) enters case 5, creates Program(5, 6), and display1() prints x = 5. Step 3: There is NO break after case 5 (fall-through!), so execution continues into case 6, creates Program(10, 15), and display2() prints y = 15, then hits break.',
              code: `5
15`,
            },
          ],
        },
        {
          heading: 'Snippet 5: Multiple Constructor & Scope Errors (Find Errors)',
          codeTitle: 'SAQ 6 — Test on Constructors',
          code: `class Program {
    int a, b;

    int Program(int a, int b) {
        this.a = a;
        this.b = b;
        int k = a * b / c;
        int c = a + b;
    }

    public static void main(String args[]) {
        Program ob = new Program(1, 2);
        System.out.println(ob.k);
    }
}`,
          qa: [
            {
              question: 'Identify all compile-time errors in Snippet 5.',
              answer: 'There are 4 distinct compile-time errors:\n1) Return type on constructor: "int Program(int a, int b)" makes it a method (not a constructor), and it is missing a return statement.\n2) No matching constructor: Because no constructor is defined, Java only provides default Program(), so "new Program(1, 2)" fails.\n3) Use before declaration: Variable c is used in "a * b / c" before "int c = a + b;" is declared.\n4) Local variable accessed as instance field: k is a local variable inside Program(...), not an instance variable, so "ob.k" cannot be accessed in main().',
            },
          ],
        },
        {
          heading: 'Snippet 6: Missing Default Constructor & Manual Call (Find Errors)',
          codeTitle: 'SAQ 7 — Test on Constructors',
          code: `class Program {
    int a;

    Program(int n) {
        a = n;
    }

    void show() {
        System.out.println(a);
    }

    public static void main(String args[]) {
        Program ob = new Program();
        ob.Program(10);
        ob.show();
    }
}`,
          qa: [
            {
              question: 'Identify all errors in Snippet 6 and explain how to fix them.',
              answer: 'Two compile-time errors:\n1) "Program ob = new Program();" fails because a parameterized constructor Program(int n) exists, so the compiler does NOT supply a default no-arg constructor.\n2) "ob.Program(10);" fails because a constructor cannot be called manually like a regular method on an existing object.\nFix: Replace both lines with "Program ob = new Program(10);".',
            },
          ],
        },
        {
          heading: 'Snippet 7: Parameter Scope Error (Find Errors)',
          codeTitle: 'SAQ 8 — Test on Constructors',
          code: `class Program {
    String a;

    Program(String n) {
        a = n;
    }

    void show() {
        System.out.println(n);
    }

    public static void main(String args[]) {
        Program obj = new Program("Hello");
        obj.show();
    }
}`,
          qa: [
            {
              question: 'Find the error in Snippet 7.',
              answer: 'Compile-time error in show(): "cannot find symbol: variable n". The parameter n has local scope limited only to the constructor Program(String n) and does not exist inside show(). Fix: Change System.out.println(n); to System.out.println(a);.',
            },
          ],
        },
        {
          heading: 'Snippet 8: Duplicate Constructor Definition (Find Errors)',
          codeTitle: 'SAQ 10 — Test on Constructors',
          code: `class Program {
    int x;

    Program() {
        x = 0;
    }

    Program() {
        x = 1;
    }

    public static void main(String args[]) {
        Program ob = new Program();
        System.out.println(ob.x);
    }
}`,
          qa: [
            {
              question: 'Find the error in Snippet 8.',
              answer: 'Compile-time error: "constructor Program() is already defined in class Program". Two constructors in the same class cannot share the exact same parameter list (both take 0 parameters). To overload them, one must accept different parameters.',
            },
          ],
        },
        {
          heading: 'Snippet 9: Local vs Instance Uninitialized Variable (Find Output / Error)',
          codeTitle: 'From CP2 Practice Paper',
          code: `// Case A
class DemoA {
    void yo() {
        int a;
        System.out.println(a);
    }
}

// Case B
class DemoB {
    int a;
    void yo() {
        System.out.println(a);
    }
}`,
          qa: [
            {
              question: 'What happens in Case A vs Case B when yo() is called on an object?',
              answer: 'Case A produces a COMPILE-TIME ERROR ("variable a might not have been initialized") because local variables never receive default values. Case B compiles and prints 0 because a is an instance variable, automatically initialized to 0 by the default constructor.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: BOARD-STYLE PROGRAMMING QUESTIONS (ALL 18 DRIVE PROGRAMS)
    // =========================================================================
    {
      id: 'c10-constructors-programs',
      title: '7. Complete Programming Bank (18 Solved Class-Design Programs)',
      readTime: '20 min read',
      blocks: [
        // --- FROM TEST ON CONSTRUCTOR.PDF (3 PROGRAMS) ---
        {
          heading: 'Program 1: Transport (Tariff Slabs + 18% GST)',
          paragraphs: [
            'Define a class Transport to calculate and print transportation charges based on weight with 18% GST added to the final amount. Write main() to invoke the methods.',
          ],
          bullets: [
            'Data Members: double weight (weight of items), double amount (final amount)',
            'Transport(): default/no-arg constructor to initialize data members to 0.0',
            'void input(): to accept weight from the user',
            'void calculate(): to compute amount as per slab tariff below and add 18% GST',
            'void display(): to print weight and final payable amount',
          ],
          table: {
            headers: ['Weight in KG', 'Rate Per 50 KGs'],
            rows: [
              ['Up to 300 kgs', 'Rs. 100'],
              ['Next 450 kgs (301 to 750 kgs)', 'Rs. 150'],
              ['More than 750 kgs', 'Rs. 200'],
            ],
          },
          qa: [
            {
              question: 'Show Complete Java Solution for Transport',
              answer: 'Note: First 300 kg = (300 / 50) * 100 = Rs. 600. Next 450 kg = (450 / 50) * 150 = Rs. 1350. Finally add 18% GST.',
              code: `import java.util.Scanner;

class Transport {
    double weight, amount;

    Transport() {
        weight = 0.0;
        amount = 0.0;
    }

    void input() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter weight in kg: ");
        weight = sc.nextDouble();
    }

    void calculate() {
        if (weight <= 300) {
            amount = (weight / 50.0) * 100;
        } else if (weight <= 750) {
            amount = (300 / 50.0) * 100 + ((weight - 300) / 50.0) * 150;
        } else {
            amount = (300 / 50.0) * 100 + (450 / 50.0) * 150 + ((weight - 750) / 50.0) * 200;
        }
        amount = amount + (0.18 * amount); // Add 18% GST
    }

    void display() {
        System.out.println("Weight: " + weight + " kg");
        System.out.println("Final Amount (incl. 18% GST): Rs. " + amount);
    }

    public static void main(String[] args) {
        Transport ob = new Transport();
        ob.input();
        ob.calculate();
        ob.display();
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 2: DiceRoll (Math.random() + Parameterized Constructor)',
          paragraphs: [
            'Take two player names from the user and roll a dice 3 times for each player. The higher total scorer wins.',
          ],
          bullets: [
            'Data Members: String name1, name2; int score1, score2; String winner;',
            'DiceRoll(String name1, String name2): parameterized constructor initializing names using this, and score1 = 0, score2 = 0',
            'void roll(): rolls dice 3 times for each player using (int)(Math.random() * 6) + 1, accumulates scores, and stores the winner’s name (or "Tie") in winner',
            'void display(): prints scores and the winner’s name',
          ],
          callout: {
            type: 'tip',
            title: 'How the Dice Formula Works',
            text: 'Math.random() returns double x where 0.0 <= x < 1.0. Multiplying by 6 gives 0.0 <= x < 6.0. Adding 1 gives 1.0 <= x < 7.0. Casting to (int) yields an integer from 1 to 6 inclusive.',
          },
          qa: [
            {
              question: 'Show Complete Java Solution for DiceRoll',
              answer: 'Uses this to resolve shadowing between constructor parameters and instance fields.',
              code: `import java.util.Scanner;

class DiceRoll {
    String name1, name2, winner;
    int score1, score2;

    DiceRoll(String name1, String name2) {
        this.name1 = name1;
        this.name2 = name2;
        this.score1 = 0;
        this.score2 = 0;
        this.winner = "";
    }

    void roll() {
        for (int i = 1; i <= 3; i++) {
            score1 += (int) (Math.random() * 6) + 1;
            score2 += (int) (Math.random() * 6) + 1;
        }
        if (score1 > score2) winner = name1;
        else if (score2 > score1) winner = name2;
        else winner = "Match Tied";
    }

    void display() {
        System.out.println(name1 + " Score: " + score1);
        System.out.println(name2 + " Score: " + score2);
        System.out.println("Winner: " + winner);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter Player 1 name: ");
        String p1 = sc.nextLine();
        System.out.print("Enter Player 2 name: ");
        String p2 = sc.nextLine();

        DiceRoll game = new DiceRoll(p1, p2);
        game.roll();
        game.display();
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 3: UserData (Overloaded No-Arg & Parameterized Constructors)',
          paragraphs: [
            'Design class UserData with overloaded constructors to store student profile details and print them using two separate objects in main().',
          ],
          bullets: [
            'Data Members: String name, schoolName; int age, roll, std; char section; (Note: "class" is a reserved keyword in Java, so we name the grade field std.)',
            'UserData(): non-parameterized constructor initializing members with your own details',
            'UserData(String n, String sclName, int a, int r, int c, char s): parameterized constructor',
            'void display(): prints all user details',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for UserData',
              answer: 'Creates one object with the no-arg constructor and a second with the parameterized constructor.',
              code: `class UserData {
    String name, schoolName;
    int age, roll, std;
    char section;

    UserData() {
        name = "Aadi Karmakar";
        schoolName = "St. Augustine's Day School";
        age = 15;
        roll = 1;
        std = 10;
        section = 'A';
    }

    UserData(String n, String sclName, int a, int r, int c, char s) {
        name = n;
        schoolName = sclName;
        age = a;
        roll = r;
        std = c;
        section = s;
    }

    void display() {
        System.out.println("Name: " + name + " | School: " + schoolName);
        System.out.println("Age: " + age + " | Class: " + std + "-" + section + " | Roll: " + roll);
    }

    public static void main(String[] args) {
        UserData u1 = new UserData();
        UserData u2 = new UserData("Urjita Paul", "Auxilium Convent", 16, 12, 10, 'B');
        u1.display();
        u2.display();
    }
}`,
            },
          ],
        },

        // --- FROM EXAM ON CONSTRUCTORS.PDF (TELEPHONE BILL) ---
        {
          heading: 'Program 4: Bill (Telephone Bill with Fixed Rental & Slabs)',
          paragraphs: [
            'Define a class Bill to calculate the monthly telephone bill of a consumer with a fixed monthly rental of Rs. 125.',
          ],
          bullets: [
            'Data Members: int bno (bill number), String name (consumer name), int call (calls consumed), double amt (bill amount)',
            'Bill(): non-parameterized constructor to initialize data members with default values',
            'Bill(int b, String n, int c): parameterized constructor to initialize bno, name, and call',
            'void Calculate(): computes monthly bill using the slab table below + Rs. 125 fixed rental',
            'void Display(): prints bill details',
          ],
          table: {
            headers: ['Calls Consumed', 'Rate per Call'],
            rows: [
              ['First 100 calls', 'Rs. 0.60 / call'],
              ['Next 100 calls (101 to 200)', 'Rs. 0.80 / call'],
              ['Next 100 calls (201 to 300)', 'Rs. 1.20 / call'],
              ['Above 300 calls', 'Rs. 1.50 / call'],
            ],
          },
          qa: [
            {
              question: 'Show Complete Java Solution for Bill',
              answer: 'Fixed rental of Rs. 125 is added at the end of Calculate().',
              code: `import java.util.Scanner;

class Bill {
    int bno, call;
    String name;
    double amt;

    Bill() {
        bno = 0;
        name = "";
        call = 0;
        amt = 0.0;
    }

    Bill(int b, String n, int c) {
        bno = b;
        name = n;
        call = c;
        amt = 0.0;
    }

    void Calculate() {
        if (call <= 100) {
            amt = call * 0.60;
        } else if (call <= 200) {
            amt = 100 * 0.60 + (call - 100) * 0.80;
        } else if (call <= 300) {
            amt = 100 * 0.60 + 100 * 0.80 + (call - 200) * 1.20;
        } else {
            amt = 100 * 0.60 + 100 * 0.80 + 100 * 1.20 + (call - 300) * 1.50;
        }
        amt += 125.0; // Fixed monthly rental
    }

    void Display() {
        System.out.println("Bill No: " + bno + " | Name: " + name);
        System.out.println("Calls: " + call + " | Amount Payable: Rs. " + amt);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Bill No: "); int b = sc.nextInt();
        sc.nextLine();
        System.out.print("Consumer Name: "); String n = sc.nextLine();
        System.out.print("No. of Calls: "); int c = sc.nextInt();

        Bill ob = new Bill(b, n, c);
        ob.Calculate();
        ob.Display();
    }
}`,
            },
          ],
        },

        // --- FROM CONSTRUCTORS.PDF (ALL 14 WORKSHEET PROGRAMS) ---
        {
          heading: 'Programs 5 to 11: Core Number & Geometry Classes (Worksheet Q1–Q7)',
          bullets: [
            'Q5 (Rectangle): Instance members length, breadth (float). Rectangle() default init, Rectangle(float L, float B), float FindArea() returns length * breadth.',
            'Q6 (FibSeries): private int first, second, third. FibSeries() stores 0 to first and 1 to second. void PrintSeries() prints Fibonacci series up to 30 terms using a while loop.',
            'Q7 (Factorial): private int num, f. Factorial() assigns 1 to f. Factorial(int n) assigns num = n (and f = 1). int GetFactorial() calculates and returns factorial of num.',
            'Q8 (Finder): int Start, Last. Finder(int S, int L) sets Start = S, Last = L. int checkPrime(int d) returns 1 if prime else -1. void printPrime() prints all primes in [Start, Last] by calling checkPrime().',
            'Q9 (SUM): long num. SUM(long n) sets num = n. long FindSum() returns sum of all digits in num.',
            'Q10 (Reverse): long num. Reverse(long n) sets num = n. long findReverse() returns reverse of num.',
            'Q11 (Table): int num. Table(int v) sets num = v. void print() prints multiplication table of num from 1 to 10 (e.g., 4 x 1 = 4).',
          ],
          qa: [
            {
              question: 'Show Solution: Rectangle & FibSeries (Q5 & Q6)',
              answer: 'Notice how FibSeries uses a while loop counter starting at 3 after printing the first two terms.',
              code: `class Rectangle {
    float length, breadth;
    Rectangle() { length = 0.0f; breadth = 0.0f; }
    Rectangle(float L, float B) { length = L; breadth = B; }
    float FindArea() { return length * breadth; }

    public static void main(String[] args) {
        Rectangle r = new Rectangle(12.5f, 4.0f);
        System.out.println("Area = " + r.FindArea());
    }
}

class FibSeries {
    private int first, second, third;
    FibSeries() { first = 0; second = 1; }

    void PrintSeries() {
        System.out.print(first + " " + second + " ");
        int count = 3;
        while (count <= 30) {
            third = first + second;
            System.out.print(third + " ");
            first = second;
            second = third;
            count++;
        }
    }

    public static void main(String[] args) {
        FibSeries ob = new FibSeries();
        ob.PrintSeries();
    }
}`,
            },
            {
              question: 'Show Solution: Factorial & Finder (Q7 & Q8)',
              answer: 'In Factorial(int n), always initialize f = 1 as well; otherwise f stays 0 and the product becomes 0.',
              code: `class Factorial {
    private int num, f;
    Factorial() { f = 1; }
    Factorial(int n) { num = n; f = 1; }

    int GetFactorial() {
        for (int i = 1; i <= num; i++) f *= i;
        return f;
    }

    public static void main(String[] args) {
        Factorial ob = new Factorial(5);
        System.out.println("Factorial = " + ob.GetFactorial());
    }
}

class Finder {
    int Start, Last;
    Finder(int S, int L) { Start = S; Last = L; }

    int checkPrime(int d) {
        if (d < 2) return -1;
        for (int i = 2; i <= d / 2; i++) {
            if (d % i == 0) return -1;
        }
        return 1;
    }

    void printPrime() {
        for (int i = Start; i <= Last; i++) {
            if (checkPrime(i) == 1) System.out.print(i + " ");
        }
    }

    public static void main(String[] args) {
        Finder f = new Finder(10, 50);
        f.printPrime();
    }
}`,
            },
            {
              question: 'Show Solution: SUM, Reverse & Table (Q9, Q10 & Q11)',
              answer: 'Always copy num into a temporary variable temp before digit extraction so the original instance field num is preserved.',
              code: `class SUM {
    long num;
    SUM(long n) { num = n; }
    long FindSum() {
        long temp = num, sum = 0;
        while (temp > 0) { sum += temp % 10; temp /= 10; }
        return sum;
    }
    public static void main(String[] args) {
        SUM ob = new SUM(4567);
        System.out.println("Digit Sum = " + ob.FindSum());
    }
}

class Reverse {
    long num;
    Reverse(long n) { num = n; }
    long findReverse() {
        long temp = num, rev = 0;
        while (temp > 0) { rev = rev * 10 + (temp % 10); temp /= 10; }
        return rev;
    }
    public static void main(String[] args) {
        Reverse ob = new Reverse(12345);
        System.out.println("Reverse = " + ob.findReverse());
    }
}

class Table {
    int num;
    Table(int v) { num = v; }
    void print() {
        for (int i = 1; i <= 10; i++)
            System.out.println(num + " x " + i + " = " + (num * i));
    }
    public static void main(String[] args) {
        new Table(7).print();
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 12 to 18: Applied OOP, Overloading & Copy Constructor (Worksheet Q8–Q14)',
          bullets: [
            'Q12 (Distance): int f1, f2, in1, in2. Distance(int f, int n1, int ff, int n2), showDistances(), sumOfDistances() converting every 12 inches to 1 foot (e.g., 10 ft 24 in + 5 ft 16 in = 18 ft 4 in).',
            'Q13 (Account): long accountNumber, char typeOfAccount (\'S\' or \'C\'), int balance. Default constructor, deposit(int amt), withdraw(int amt) maintaining minimum balance Rs. 1000, and display().',
            'Q14 (Compound): double p, r, t. Compound(double p, double r, double t), double FindInterest() using CI = p * Math.pow(1 + r / 100.0, t) - p, void printData().',
            'Q15 (Product): long num. Product() default constructor, long productOfDigits() prints num and returns product of its digits.',
            'Q16 (Student): String name; int roll_number, age, m1, m2, m3, maximum; double average. Parameterized constructor, accept(), compute() for max & avg, and display().',
            'Q17 (Data): int a, b, c. Overloaded Data(int x, int y) (sets c = 0) and Data(int x, int y, int z), plus show(). Create two objects in main() using both constructors.',
            'Q18 (Information — Copy Constructor): int a, b; String s. Information(int a, int b, String s), copy constructor Information(Information ob), change() swaps a and b, show() prints members. Create ob1, copy into ob2, call ob2.change(), then call show() on both.',
          ],
          qa: [
            {
              question: 'Show Solution: Distance & Account (Q12 & Q13)',
              answer: 'In Distance, totalInches / 12 gives extra feet and totalInches % 12 gives remaining inches.',
              code: `class Distance {
    int f1, f2, in1, in2;

    public Distance(int f, int n1, int ff, int n2) {
        f1 = f; in1 = n1; f2 = ff; in2 = n2;
    }

    public void showDistances() {
        System.out.println("Distance 1: " + f1 + " feet " + in1 + " inches");
        System.out.println("Distance 2: " + f2 + " feet " + in2 + " inches");
    }

    public void sumOfDistances() {
        int totalIn = in1 + in2;
        int totalFt = f1 + f2 + (totalIn / 12);
        int remIn = totalIn % 12;
        System.out.println("Sum of distances: " + totalFt + " feet " + remIn + " inches");
    }

    public static void main(String[] args) {
        Distance d = new Distance(10, 24, 5, 16);
        d.showDistances();
        d.sumOfDistances(); // 18 feet 4 inches
    }
}

class Account {
    long accountNumber;
    char typeOfAccount;
    int balance;

    Account() {
        accountNumber = 10001L;
        typeOfAccount = 'S';
        balance = 5000;
    }

    void deposit(int amt) { balance += amt; }

    void withdraw(int amt) {
        if (balance - amt >= 1000) {
            balance -= amt;
        } else {
            System.out.println("Cannot withdraw: Minimum balance Rs. 1000 required.");
        }
    }

    void display() {
        System.out.println("A/C: " + accountNumber + " | Type: " + typeOfAccount + " | Balance: Rs. " + balance);
    }

    public static void main(String[] args) {
        Account acc = new Account();
        acc.deposit(2000);
        acc.withdraw(3500);
        acc.display();
    }
}`,
            },
            {
              question: 'Show Solution: Compound, Product & Student (Q14, Q15 & Q16)',
              answer: 'Watch out for integer division in Compound Interest: always write r / 100.0 and use Math.pow().',
              code: `import java.util.Scanner;

class Compound {
    double p, r, t;
    Compound(double p, double r, double t) { this.p = p; this.r = r; this.t = t; }
    double FindInterest() { return p * Math.pow(1 + r / 100.0, t) - p; }
    void printData() {
        System.out.println("P=" + p + ", R=" + r + "%, T=" + t + " yrs | CI=" + FindInterest());
    }
    public static void main(String[] args) { new Compound(10000, 10, 2).printData(); }
}

class Product {
    long num;
    Product() { num = 234; }
    long productOfDigits() {
        System.out.println("Number = " + num);
        long temp = num, prod = 1;
        if (temp == 0) return 0;
        while (temp > 0) { prod *= (temp % 10); temp /= 10; }
        return prod;
    }
    public static void main(String[] args) {
        System.out.println("Product = " + new Product().productOfDigits());
    }
}

class Student {
    String name;
    int roll_number, age, m1, m2, m3, maximum;
    double average;

    Student(String name, int roll, int age, int m1, int m2, int m3) {
        this.name = name; this.roll_number = roll; this.age = age;
        this.m1 = m1; this.m2 = m2; this.m3 = m3;
    }

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Name: "); name = sc.nextLine();
        System.out.print("Roll, Age, 3 Marks: ");
        roll_number = sc.nextInt(); age = sc.nextInt();
        m1 = sc.nextInt(); m2 = sc.nextInt(); m3 = sc.nextInt();
    }

    void compute() {
        maximum = Math.max(m1, Math.max(m2, m3));
        average = (m1 + m2 + m3) / 3.0;
    }

    void display() {
        System.out.println(name + " (Age " + age + ") | Marks: " + m1 + ", " + m2 + ", " + m3);
        System.out.println("Maximum: " + maximum + " | Average: " + average);
    }

    public static void main(String[] args) {
        Student s = new Student("Ashmita", 1, 15, 98, 100, 99);
        s.compute();
        s.display();
    }
}`,
            },
            {
              question: 'Show Solution: Data (Overloading) & Information (Copy Constructor) (Q17 & Q18)',
              answer: 'Demonstrates both constructor overloading (2 vs 3 args) and independent object copying via a copy constructor.',
              code: `class Data {
    int a, b, c;
    Data(int x, int y) { a = x; b = y; c = 0; }
    Data(int x, int y, int z) { a = x; b = y; c = z; }
    void show() { System.out.println("a=" + a + ", b=" + b + ", c=" + c); }

    public static void main(String[] args) {
        Data d1 = new Data(10, 20);
        Data d2 = new Data(10, 20, 30);
        d1.show();
        d2.show();
    }
}

class Information {
    int a, b;
    String s;

    Information(int a, int b, String s) {
        this.a = a; this.b = b; this.s = s;
    }

    Information(Information ob) {
        this.a = ob.a; this.b = ob.b; this.s = ob.s;
    }

    void change() {
        int temp = a; a = b; b = temp;
    }

    void show() {
        System.out.println("a=" + a + ", b=" + b + ", s=" + s);
    }

    public static void main(String[] args) {
        Information ob1 = new Information(5, 15, "Java");
        Information ob2 = new Information(ob1);
        ob2.change();
        ob1.show(); // a=5, b=15, s=Java
        ob2.show(); // a=15, b=5, s=Java
    }
}`,
            },
          ],
        },
      ],
    },
  ],
};