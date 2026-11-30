export const inheritanceTopic = {
  id: 'c10-inheritance-encapsulation',
  title: 'Inheritance, Encapsulation & Scope',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: INHERITANCE FUNDAMENTALS & TERMINOLOGY
    // =========================================================================
    {
      id: 'c10-inheritance-fundamentals',
      title: '1. Introduction to Inheritance, Terminology & IS-A Relationship',
      readTime: '8 min read',
      blocks: [
        {
          heading: 'What is Inheritance in Java?',
          paragraphs: [
            'Inheritance is a core pillar of Object-Oriented Programming (OOP) where a new class derives (acquires) the accessible properties (data members) and behaviours (member methods) of an existing class.',
            'It promotes code reusability, reduces duplication, makes code easier to maintain, and establishes logical hierarchical relationships between classes. In OOP, inheritance represents an "IS-A" relationship (for example, a Car IS-A Vehicle, a Manager IS-A Employee, a Dog IS-A Animal).',
          ],
          table: {
            headers: ['Role', 'Alternative Names (All Used in Exams)', 'Description'],
            rows: [
              ['Existing Class (Inherited FROM)', 'Superclass, Parent Class, Base Class', 'The class whose properties and methods are shared with another class.'],
              ['New Class (Inheriting)', 'Subclass, Child Class, Derived Class', 'The class that acquires members from the superclass and can add its own new members or override existing ones.'],
            ],
          },
          bullets: [
            'Keyword for Class Inheritance: Java uses the extends keyword — syntax: class SubclassName extends SuperclassName { ... }.',
            'Root Superclass (java.lang.Object): If a class does NOT explicitly extend any class, Java automatically makes it inherit from java.lang.Object (the default superclass of every Java class).',
            'What IS Inherited: All accessible data members and methods (public, protected, and package-private default members within the same package).',
            'What is NOT Inherited: (1) private members of the superclass are NOT directly inherited (though accessible indirectly via public/protected superclass methods), and (2) Constructors are NOT inherited by subclasses (though they are invoked via super()).',
            'Preventing Inheritance: Declaring a class as final (e.g., final class Utility) prevents any other class from inheriting from it (for example, java.lang.String and java.lang.Math are final classes).',
          ],
        },
        {
          heading: 'Basic Inheritance Syntax & Execution Example',
          codeTitle: 'SingleInheritanceDemo.java',
          code: `// Superclass (Base / Parent Class)
class Vehicle {
    String brand = "Honda";

    void startEngine() {
        System.out.println(brand + " engine started.");
    }
}

// Subclass (Derived / Child Class) inherits from Vehicle
class Car extends Vehicle {
    int wheels = 4;

    void showCar() {
        System.out.println("Brand: " + brand + ", Wheels: " + wheels);
    }

    public static void main(String[] args) {
        Car c = new Car();
        c.startEngine(); // Inherited method from Vehicle
        c.showCar();     // Own method of Car
    }
}`,
          output: `Honda engine started.
Brand: Honda, Wheels: 4`,
          callout: {
            type: 'tip',
            title: 'ICSE Class 10 Exam Scope Note',
            text: 'In the ICSE Class 10 Board Exam, Inheritance is primarily tested through Theory, Diagrams/Types, Access Specifiers, Visibility Rules, Variable Scope, and MCQs (Section A). Knowing extends, super, and Method Overriding (covered in Subtopic 3 & 7) also prepares you seamlessly for ISC Class 11–12!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: FIVE TYPES OF INHERITANCE & THE DIAMOND PROBLEM
    // =========================================================================
    {
      id: 'c10-inheritance-types',
      title: '2. Five Types of Inheritance & Why Java Disallows Multiple Class Inheritance',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'Visual Structure of All 5 Types of Inheritance',
          codeTitle: 'Class Hierarchy Diagrams (Recognize These in Board Picture MCQs!)',
          code: `1. SINGLE           2. MULTILEVEL       3. HIERARCHICAL
   [ A ]                [ A ]                [ A ]
     |                    |                 /     \\
     v                    v               v         v
   [ B ]                [ B ]           [ B ]     [ C ]
                          |
                          v
                        [ C ]

4. MULTIPLE (Not via classes in Java)   5. HYBRID (Combination of 2+ types)
   [ A ]     [ B ]                             [ A ]
      \\       /                               /     \\
       v     v                              v         v
        [ C ]                             [ B ]     [ C ]
                                             \\       /
                                              v     v
                                               [ D ]  (Diamond Problem!)`,
        },
        {
          heading: 'Detailed Breakdown of All 5 Types of Inheritance',
          table: {
            headers: ['Type', 'Definition', 'Supported by Java Classes?', 'Structure / Example'],
            rows: [
              ['1. Single Inheritance', 'One child class inherits properties and methods from only ONE parent class, reusing and extending its functionality.', 'Yes (extends)', 'A → B  (e.g., Vehicle → Car)'],
              ['2. Multilevel Inheritance', 'A child class inherits from a parent class, which itself is derived from a grandparent class, forming a chain of inheritance across multiple levels.', 'Yes (extends)', 'A → B → C  (e.g., Animal → Mammal → Dog)'],
              ['3. Hierarchical Inheritance', 'Multiple child classes inherit independently from a SINGLE common parent class.', 'Yes (extends)', 'A → B and A → C  (e.g., Shape → Circle, Shape → Rectangle)'],
              ['4. Hybrid Inheritance', 'A combination of two or more types of inheritance (such as single, multilevel, and hierarchical) forming a complex hierarchy.', 'Only if no class has >1 parent class (otherwise needs Interfaces)', 'e.g., A → B, A → C, B → D (valid via classes); Diamond A → B,C → D (requires Interfaces)'],
              ['5. Multiple Inheritance', 'A single child class inherits properties and methods from MORE THAN ONE parent class simultaneously.', 'NO via classes; YES via Interfaces (implements)', 'A, B → C'],
            ],
          },
        },
        {
          heading: 'Why Java Does NOT Support Multiple Inheritance With Classes (The Diamond Problem)',
          paragraphs: [
            'Java intentionally forbids a class from extending more than one superclass (writing class C extends A, B causes a compile-time syntax error) to avoid ambiguity issues — most famously the Diamond Problem.',
            'Imagine both parent classes A and B define a method with the exact same signature void display(). If child class C inherited from both A and B and you called obj.display(), the compiler would have no way to know whether to execute A’s display() or B’s display().',
            'How Java Solves It: Java allows Multiple Inheritance through Interfaces using the implements keyword (e.g., class SmartPhone implements Camera, MusicPlayer). Because classic interfaces declare method headers without conflicting state/implementations, the implementing class provides its own unambiguous method body.',
          ],
          codeTitle: 'Valid Multilevel & Hierarchical Inheritance vs Interface-Based Multiple Inheritance',
          code: `// 1. Multilevel Inheritance (Grandparent -> Parent -> Child)
class LivingThing { void breathe() { System.out.println("Breathing"); } }
class Animal extends LivingThing { void eat() { System.out.println("Eating"); } }
class Dog extends Animal { void bark() { System.out.println("Barking"); } }

// 2. Hierarchical Inheritance (One Parent -> Multiple Children)
class Shape { void info() { System.out.println("Geometric Shape"); } }
class Circle extends Shape { double r; }
class Rectangle extends Shape { double l, b; }

// 3. Multiple Inheritance using Interfaces (VALID in Java!)
interface Printable { void print(); }
interface Scannable { void scan(); }

class AllInOnePrinter implements Printable, Scannable {
    public void print() { System.out.println("Printing document..."); }
    public void scan()  { System.out.println("Scanning document..."); }
}`,
          callout: {
            type: 'warning',
            title: 'Exam Trap: extends vs implements',
            text: '• A class inherits from a class using: extends (at most ONE superclass)\n• A class inherits from one or more interfaces using: implements (can list multiple interfaces separated by commas)\n• An interface inherits from another interface using: extends',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: SUPER KEYWORD, CONSTRUCTORS IN INHERITANCE & OVERRIDING
    // =========================================================================
    {
      id: 'c10-inheritance-super-overriding',
      title: '3. The super Keyword, Constructor Chaining & Method Overriding',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'Three Uses of the "super" Keyword',
          paragraphs: [
            'Just as "this" refers to the current class object, the "super" keyword refers to the immediate parent (superclass) object.',
          ],
          steps: [
            'Access Superclass Variable (super.varName): Differentiates a parent class field when a subclass declares a field with the exact same name (field hiding).',
            'Invoke Superclass Method (super.methodName()): Calls the parent class’s version of a method that has been overridden in the subclass.',
            'Invoke Superclass Constructor (super(args)): Calls a matching constructor of the immediate parent class. MUST be the very first statement inside the subclass constructor!',
          ],
          callout: {
            type: 'tip',
            title: 'Implicit super() Rule (Frequently Tested in MCQs!)',
            text: 'If a subclass does not define a constructor (or its constructor does not explicitly call super(...)), the Java compiler automatically inserts a hidden "super();" call as the first line to invoke the parent class’s no-argument constructor. Therefore, the superclass constructor ALWAYS executes BEFORE the subclass constructor.',
          },
        },
        {
          heading: 'Method Overriding (Run-Time Polymorphism)',
          paragraphs: [
            'When a subclass redefines a method that already exists in its superclass — keeping the exact same method name, parameter list (signature), and compatible return type — it is called Method Overriding. It implements Run-Time Polymorphism (Dynamic Method Dispatch).',
          ],
          bullets: [
            '@Override Annotation: Commonly placed directly above an overridden method so the compiler verifies you matched the superclass signature accurately.',
            'Which Methods CAN Be Overridden: Only inherited non-static, non-final, non-private instance methods.',
            'Which Methods CANNOT Be Overridden: Constructors (not inherited), private methods (not visible to subclass), final methods (explicitly locked), and static methods (redefining a static method in a subclass is method hiding, not overriding).',
          ],
          codeTitle: 'Demonstrating super(), super.display(), super.x & @Override',
          code: `class Parent {
    protected int x = 10;

    Parent(int val) {
        this.x = val;
        System.out.println("Parent constructor called");
    }

    void display() {
        System.out.println("Parent display(): x = " + x);
    }
}

class Child extends Parent {
    int x = 50; // Hides Parent's x

    Child(int parentVal, int childVal) {
        super(parentVal); // MUST be the very first line!
        this.x = childVal;
        System.out.println("Child constructor called");
    }

    @Override
    void display() {
        super.display(); // Calls Parent's display() first
        System.out.println("Child x = " + this.x + ", Parent x = " + super.x);
    }

    public static void main(String[] args) {
        Child c = new Child(100, 250);
        c.display();
    }
}`,
          output: `Parent constructor called
Child constructor called
Parent display(): x = 100
Child x = 250, Parent x = 100`,
        },
        {
          heading: 'Method Overloading vs Method Overriding (Essential Comparison)',
          table: {
            headers: ['Basis of Difference', 'Method Overloading', 'Method Overriding'],
            rows: [
              ['Where It Happens', 'Within the SAME class (or between superclass & subclass with different parameters).', 'Always between a Superclass and its Subclass (requires Inheritance).'],
              ['Method Signature', 'Same method name, DIFFERENT parameter list (count, type, or order).', 'Exact SAME method name AND exact SAME parameter list.'],
              ['Polymorphism Type', 'Compile-Time Polymorphism (Static Binding).', 'Run-Time Polymorphism (Dynamic Binding).'],
              ['Return Type', 'Can be same or different (return type alone cannot overload).', 'Must be the same (or a subclass/covariant return type).'],
              ['static / private / final Methods', 'CAN be overloaded.', 'CANNOT be overridden.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: ENCAPSULATION & ACCESS SPECIFIERS (VISIBILITY MATRIX)
    // =========================================================================
    {
      id: 'c10-encapsulation-access-specifiers',
      title: '4. Encapsulation & Access Specifiers (public, protected, default, private)',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'What is Encapsulation?',
          paragraphs: [
            'Encapsulation is the OOP mechanism of wrapping (binding) data members (variables) and member methods (functions) together into a single unit — a class — and restricting unauthorized direct access to internal data using access specifiers.',
            'How Encapsulation Achieves Data Hiding: By declaring sensitive instance variables as private and exposing controlled public getter/setter methods, a class protects its internal state from invalid or unauthorized modification.',
          ],
          bullets: [
            'Improves Data Security: External classes cannot directly corrupt private fields (e.g., setting a BankAccount balance to a negative value).',
            'Improves Maintainability & Flexibility: Internal implementation can change without breaking code that calls the public methods.',
            'Real-World Analogy: A medical capsule wrapping medicine inside a protective shell, or a BankAccount exposing deposit() and withdraw() while hiding the internal balance variable.',
          ],
        },
        {
          heading: 'All Four Access Specifiers (Visibility Modifiers) in Java',
          table: {
            headers: ['Access Specifier', 'Same Class', 'Same Package (Non-Subclass)', 'Same Package (Subclass)', 'Different Package (Subclass)', 'Different Package (Non-Subclass)'],
            rows: [
              ['private', 'Yes', 'No', 'No', 'No', 'No'],
              ['default (no modifier)', 'Yes', 'Yes', 'Yes', 'No', 'No'],
              ['protected', 'Yes', 'Yes', 'Yes', 'Yes', 'No'],
              ['public', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
            ],
          },
          bullets: [
            '1. public: Accessible from ANY class in ANY package (widest visibility). Public members of a parent class are fully inherited and accessible in the child class.',
            '2. protected: Accessible within the same package AND in subclasses (even when the subclass is in a different package). Specifically designed to provide visibility for inheritance.',
            '3. default (No Modifier / Package-Private): Applied automatically when no access specifier is written. Accessible ONLY within classes of the same package. Inherited ONLY if the child class is in the same package as the parent class.',
            '4. private: Accessible ONLY within the same class where it is declared (most restricted visibility). Private members are NOT inherited by subclasses, though subclasses can access them indirectly through public or protected methods in the parent class.',
          ],
          callout: {
            type: 'tip',
            title: 'Remember the Visibility Ladder (Most Restricted → Widest)',
            text: 'private  <  default (package-private)  <  protected  <  public\nNotice that "default" is NOT typed as a keyword before a variable or method — you simply omit the access modifier!',
          },
        },
        {
          heading: 'Encapsulation in Practice: Indirect Access to Private Members',
          codeTitle: 'BankAccount.java — Protecting Private Data via Public Methods',
          code: `class BankAccount {
    private double balance; // Hidden from outside classes and subclasses

    public BankAccount(double initialBalance) {
        if (initialBalance >= 0) balance = initialBalance;
    }

    // Controlled public method (setter with validation)
    public void deposit(double amount) {
        if (amount > 0) balance += amount;
    }

    // Controlled public method (getter)
    public double getBalance() {
        return balance;
    }
}

class SavingsAccount extends BankAccount {
    public SavingsAccount(double amt) {
        super(amt);
    }

    void showSavings() {
        // System.out.println(balance);   // COMPILE-TIME ERROR: balance is private!
        System.out.println("Balance = Rs. " + getBalance()); // Valid indirect access!
    }

    public static void main(String[] args) {
        SavingsAccount sa = new SavingsAccount(5000);
        sa.deposit(1500);
        sa.showSavings();
    }
}`,
          output: `Balance = Rs. 6500.0`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: VARIABLE TYPES, SCOPE & LIFETIME (COMPLETE GUIDE)
    // =========================================================================
    {
      id: 'c10-variable-types-scope',
      title: '5. Variable Types, Four Scopes & Lifetimes (Local, Block, Instance, Static)',
      readTime: '8 min read',
      blocks: [
        {
          heading: 'Identifying All Four Variable Scopes in One Class',
          paragraphs: [
            'Scope defines the region of a program where a variable is visible and can be accessed. Lifetime defines how long that variable remains allocated in memory before being destroyed.',
          ],
          codeTitle: 'Apple.java — All Four Variable Scopes Side by Side (From Class Notes)',
          code: `class Apple {
    int a;              // 1. Instance variable (Instance Scope)
    static int b;       // 2. Class variable (Static / Class Scope)

    void sum() {
        int k = 5;      // 3. Local variable (Local / Method Scope)

        if (true) {
            int p = 10; // 4. Block-scoped local variable (Block Scope)
            System.out.println(a + b + k + p); // All 4 variables are visible here!
        }

        // System.out.println(p); // COMPILE-TIME ERROR: p was destroyed when if-block ended!
        System.out.println(a + b + k); // Valid: a, b, and k are still in scope
    }
}`,
        },
        {
          heading: 'Master Comparison Table: All Four Variable Scopes',
          table: {
            headers: ['Scope Type', 'Where Declared', 'Accessible From (Scope)', 'Lifetime', 'Default Value'],
            rows: [
              ['1. Local Scope (Method / Parameter)', 'Inside a method, constructor, or parameter list.', 'Only inside that specific method or constructor.', 'Created when method is called; destroyed when method finishes.', 'NO default value! Must be initialized before use.'],
              ['2. Block Scope', 'Inside any { } block (e.g., if, else, for, while loop).', 'Only inside that enclosing { } block (and inner nested blocks).', 'Exists only while execution is inside that block; destroyed upon exiting.', 'NO default value! Must be initialized before use.'],
              ['3. Instance Scope (Non-Static Field)', 'Inside a class, outside all methods/blocks, WITHOUT static.', 'All non-static methods of the class (and via object reference elsewhere based on access specifier).', 'Exists in Heap Memory for as long as the object exists.', 'Yes (0, 0.0, false, \'\\u0000\', null).'],
              ['4. Static / Class Scope', 'Inside a class, outside all methods/blocks, WITH static.', 'Shared across all objects; accessible directly inside class or via ClassName.varName.', 'Exists in Class Memory (MetaSpace) for the entire duration of the program (while class is loaded).', 'Yes (0, 0.0, false, \'\\u0000\', null).'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Classic Loop Variable Block-Scope Trap',
            text: 'In "for (int i = 0; i < 5; i++) { ... } System.out.println(i);", printing i AFTER the for loop causes a COMPILE-TIME ERROR ("cannot find symbol: variable i") because i is declared inside the for header and has block scope limited to the loop!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE MCQ & THEORY BANK (30 MCQS + SHORT Q&A + ERRORS)
    // =========================================================================
    {
      id: 'c10-inheritance-mcqs-theory',
      title: '6. Complete MCQ Bank (30 Board MCQs), Theory Q&A & Error Drills',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Part A: Java Inheritance MCQs (All 20 Questions from Drive Sheet)',
          qa: [
            {
              question: 'MCQ 1. What is inheritance in Java?\nA) Creating multiple objects   B) Acquiring properties and methods of another class   C) Hiding data members   D) Deleting a class',
              answer: 'Correct Option: B) Acquiring properties and methods of another class.',
            },
            {
              question: 'MCQ 2. Which keyword is used to inherit a class in Java?\nA) inherit   B) extends   C) implements   D) super',
              answer: 'Correct Option: B) extends. (implements is used for interfaces.)',
            },
            {
              question: 'MCQ 3. The class that is inherited (whose properties are acquired) is called the:\nA) Child Class   B) Derived Class   C) Subclass   D) Superclass',
              answer: 'Correct Option: D) Superclass (also called Parent Class or Base Class).',
            },
            {
              question: 'MCQ 4. The class that inherits another class is called the:\nA) Parent Class   B) Superclass   C) Base Class   D) Subclass',
              answer: 'Correct Option: D) Subclass (also called Child Class or Derived Class).',
            },
            {
              question: 'MCQ 5. Which type of inheritance is directly supported by Java classes?\nA) Multiple Inheritance   B) Hierarchical Inheritance   C) Hybrid Inheritance (with diamond)   D) Circular Inheritance',
              answer: 'Correct Option: B) Hierarchical Inheritance (along with Single and Multilevel Inheritance).',
            },
            {
              question: 'MCQ 6. What is the default superclass of every Java class?\nA) Main   B) Parent   C) Object   D) System',
              answer: 'Correct Option: C) Object (java.lang.Object).',
            },
            {
              question: 'MCQ 7. Which method can be called using an object of class B if B extends A containing show()?\nA) show()   B) display()   C) print()   D) None',
              answer: 'Correct Option: A) show() — because B inherits accessible methods of A.',
            },
            {
              question: 'MCQ 8. Which keyword refers to the immediate parent class object?\nA) this   B) parent   C) super   D) extends',
              answer: 'Correct Option: C) super.',
            },
            {
              question: 'MCQ 9. Which statement is used to call the constructor of a superclass?\nA) this()   B) parent()   C) super()   D) extends()',
              answer: 'Correct Option: C) super() (must be the first statement in the subclass constructor).',
            },
            {
              question: 'MCQ 10. If a subclass does not define a constructor, what happens?\nA) Compilation error   B) Parent constructor is automatically called   C) Child object cannot be created   D) Parent class is ignored',
              answer: 'Correct Option: B) Parent constructor is automatically called (Java inserts a default subclass constructor containing an implicit super() call).',
            },
            {
              question: 'MCQ 11. What is method overriding?\nA) Defining multiple methods with the same name in one class   B) Redefining a superclass method in a subclass   C) Calling a method repeatedly   D) Hiding variables',
              answer: 'Correct Option: B) Redefining a superclass method in a subclass (with the same signature).',
            },
            {
              question: 'MCQ 12. Which annotation is commonly used for method overriding?\nA) @Inherited   B) @Super   C) @Override   D) @Method',
              answer: 'Correct Option: C) @Override.',
            },
            {
              question: 'MCQ 13. A -> B -> C is an example of:\nA) Hierarchical   B) Multiple   C) Multilevel   D) Hybrid',
              answer: 'Correct Option: C) Multilevel Inheritance.',
            },
            {
              question: 'MCQ 14. A as parent of both B and C is an example of:\nA) Multiple   B) Hierarchical   C) Multilevel   D) Hybrid',
              answer: 'Correct Option: B) Hierarchical Inheritance.',
            },
            {
              question: 'MCQ 15. Can private members of a superclass be accessed directly in a subclass?\nA) Always   B) Sometimes   C) Never   D) Only using super',
              answer: 'Correct Option: C) Never. Private members are restricted strictly to their own class (subclasses can only access them indirectly via public/protected methods).',
            },
            {
              question: 'MCQ 16. Which access modifier allows inheritance and access in subclasses even from different packages?\nA) private   B) default   C) protected   D) local',
              answer: 'Correct Option: C) protected.',
            },
            {
              question: 'MCQ 17. What will happen if a class is declared as final?\nA) It can be inherited multiple times   B) It cannot be inherited   C) It becomes abstract   D) It must have a constructor',
              answer: 'Correct Option: B) It cannot be inherited (attempting to extend a final class causes a compile-time error).',
            },
            {
              question: 'MCQ 18. If class A has display() printing "A", and class B extends A without overriding it, what is printed when an object of B calls obj.display()?\nA) B   B) A   C) AB   D) Compilation Error',
              answer: 'Correct Option: B) A — class B inherits and executes A’s display() method directly.',
            },
            {
              question: 'MCQ 19. Which of the following is NOT an advantage of inheritance?\nA) Code Reusability   B) Reduced Redundancy   C) Easier Maintenance   D) Increased Duplicate Code',
              answer: 'Correct Option: D) Increased Duplicate Code (inheritance actually reduces duplicate code).',
            },
            {
              question: 'MCQ 20. Why does Java not support multiple inheritance through classes?\nA) To reduce memory usage   B) Due to ambiguity problems   C) To increase execution speed   D) Because classes cannot have methods',
              answer: 'Correct Option: B) Due to ambiguity problems (such as the Diamond Problem).',
            },
          ],
        },
        {
          heading: 'Part B: Additional ICSE Board MCQs on Access Specifiers, Encapsulation & Scope (10 Questions)',
          qa: [
            {
              question: 'MCQ 21. The access specifier that is package-private and allows access only within the same package is: (ICSE Full Syllabus Test)\nA) private   B) protected   C) public   D) default',
              answer: 'Correct Option: D) default (no modifier).',
            },
            {
              question: 'MCQ 22. Which relationship is represented by inheritance? (Java Programming Exam)\nA) HAS-A   B) USES-A   C) IS-A   D) NONE',
              answer: 'Correct Option: C) IS-A (e.g., Manager IS-A Employee).',
            },
            {
              question: 'MCQ 23. A subclass can inherit: (Java Programming Exam)\nA) Only variables   B) Only methods   C) Accessible variables and methods   D) Constructors',
              answer: 'Correct Option: C) Accessible variables and methods (constructors are never inherited).',
            },
            {
              question: 'MCQ 24. Which method can be overridden?\nA) Constructor   B) Static method   C) Instance method   D) main() method',
              answer: 'Correct Option: C) Instance method.',
            },
            {
              question: 'MCQ 25. Which of the following statements about access specifiers is TRUE? (ICSE Practice Set)\nA) A private member can be accessed from a subclass.   B) A protected member is accessible only within its own class.   C) A public member is accessible from anywhere.   D) A default member is accessible from any package.',
              answer: 'Correct Option: C) A public member is accessible from anywhere.',
            },
            {
              question: 'MCQ 26. Choose the CORRECT statement on variable scope: (ICSE Practice Set)\nA) Local variables are accessible throughout the program.   B) Class-level variables cannot be shadowed by local variables.   C) Variables declared inside a block are destroyed after exiting the block.   D) Static variables have method-level scope.',
              answer: 'Correct Option: C) Variables declared inside a block are destroyed after exiting the block.',
            },
            {
              question: 'MCQ 27. Which statement about scope & lifetime is CORRECT?\nA) Instance variables can be declared inside a method.   B) Local variables can be accessed outside the method.   C) Static variables exist as long as the class is loaded.   D) Block variables exist till the program ends.',
              answer: 'Correct Option: C) Static variables exist as long as the class is loaded.',
            },
            {
              question: 'MCQ 28. State True or False: "Scope of a local variable is within the entire class." (ICSE Specimen)\nA) True   B) False',
              answer: 'Correct Option: B) False. The scope of a local variable is strictly limited to the method, constructor, or block in which it is declared.',
            },
            {
              question: 'MCQ 29. Binding data members and member functions together into a single unit to protect against unauthorized access is called:\nA) Abstraction   B) Inheritance   C) Encapsulation   D) Polymorphism',
              answer: 'Correct Option: C) Encapsulation.',
            },
            {
              question: 'MCQ 30. The type of inheritance NOT supported directly through Java classes is: (Test Before Selection)\nA) Multilevel   B) Multiple   C) Hierarchical   D) Single',
              answer: 'Correct Option: B) Multiple Inheritance.',
            },
          ],
        },
        {
          heading: 'Part C: Find Output & Find Error Drills (Scope, Visibility & Inheritance)',
          qa: [
            {
              question: 'Drill 1 (Private Access Error):\nclass A { private int x = 10; }\nclass B extends A { void show() { System.out.println(x); } }',
              answer: 'Compile-Time Error: "x has private access in A". Subclass B cannot directly access private member x of superclass A. Fix: Make x protected/public, OR add a public/protected getter method getX() in class A.',
            },
            {
              question: 'Drill 2 (super() Order Error):\nclass A { A(int n) {} }\nclass B extends A { B() { System.out.println("Hi"); super(5); } }',
              answer: 'Compile-Time Error: "call to super must be first statement in constructor". Fix: Put super(5); BEFORE System.out.println("Hi");.',
            },
            {
              question: 'Drill 3 (Missing No-Arg Superclass Constructor):\nclass A { A(int n) { System.out.println(n); } }\nclass B extends A { B() { System.out.println("Child"); } }',
              answer: 'Compile-Time Error! Because A defines A(int n), A has NO default 0-arg constructor. B() implicitly tries to call super() with 0 args and fails. Fix: Call super(10); inside B() OR add a 0-arg constructor A() {} in class A.',
            },
            {
              question: 'Drill 4 (Block Scope Error):\nvoid test() {\n    for (int i = 1; i <= 5; i++) { int sq = i * i; }\n    System.out.println(i + " " + sq);\n}',
              answer: 'Compile-Time Error: Neither i nor sq is accessible outside the for loop because both have block scope limited to the loop.',
            },
            {
              question: 'Drill 5 (Constructor Execution Order — Find Output):\nclass P { P() { System.out.println("P"); } }\nclass Q extends P { Q() { System.out.println("Q"); } }\nclass R extends Q { R() { System.out.println("R"); } }\n// Inside main(): new R();',
              answer: 'Constructors execute top-down from the highest superclass to the lowest subclass via implicit super() calls:',
              code: `P
Q
R`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: SOLVED INHERITANCE PROGRAMMING BANK (ALL 4 DRIVE PROGRAMS)
    // =========================================================================
    {
      id: 'c10-inheritance-programs',
      title: '7. Solved Inheritance Programming Bank (4 Complete Exam Programs)',
      readTime: '16 min read',
      blocks: [
        {
          heading: 'Program 1: Employee → Manager (From Java Programming Examination Q7)',
          paragraphs: [
            'Superclass Employee has protected String name, protected double salary, Employee(String n, double s), and void display(). Define subclass Manager with data member double bonus, a constructor to initialize all inherited and own data members, and void showTotalIncome() to display details and salary + bonus.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Subclass Manager',
              answer: 'Calls super(n, s) as the very first line of Manager’s constructor, then accesses protected salary directly.',
              code: `// Given Superclass (for reference)
class Employee {
    protected String name;
    protected double salary;

    Employee(String n, double s) {
        name = n;
        salary = s;
    }

    void display() {
        System.out.println("Name = " + name);
        System.out.println("Salary = " + salary);
    }
}

// Required Subclass
class Manager extends Employee {
    double bonus;

    Manager(String n, double s, double b) {
        super(n, s); // Initialize inherited data members
        bonus = b;
    }

    void showTotalIncome() {
        super.display();
        System.out.println("Bonus = " + bonus);
        System.out.println("Total Income = " + (salary + bonus));
    }

    public static void main(String[] args) {
        Manager m = new Manager("Arinjoy", 65000.0, 12000.0);
        m.showTotalIncome();
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 2: Student → Result (From Java Programming Examination Q8)',
          paragraphs: [
            'Superclass Student has protected String name, protected int roll, Student(String n, int r), and void display(). Define subclass Result with int marks, constructor initializing inherited and own data members, and void showResult() displaying details, marks, and "PASS" if marks >= 40 else "FAIL".',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Subclass Result',
              answer: 'Calls super(n, r) to initialize name and roll, and calls super.display() inside showResult().',
              code: `// Given Superclass (for reference)
class Student {
    protected String name;
    protected int roll;

    Student(String n, int r) {
        name = n;
        roll = r;
    }

    void display() {
        System.out.println(name + " " + roll);
    }
}

// Required Subclass
class Result extends Student {
    int marks;

    Result(String n, int r, int m) {
        super(n, r);
        marks = m;
    }

    void showResult() {
        super.display();
        System.out.println("Marks = " + marks);
        System.out.println("Status = " + (marks >= 40 ? "PASS" : "FAIL"));
    }

    public static void main(String[] args) {
        Result res = new Result("Trishan", 101, 98);
        res.showResult();
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 3: Employee → OvertimePay (Bonus Calculation & Overriding show())',
          paragraphs: [
            'Superclass Employee stores int empCode and double basicPay, initialized via Employee(int c, double b), with void show(). Define subclass OvertimePay with int hrs, double rate, double grossPay, a parameterized constructor, void calculate() where grossPay = basicPay + (hrs * rate) plus an extra 10% of basicPay if hrs > 25, and overridden void show().',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for Subclass OvertimePay',
              answer: 'Demonstrates super(c, b) constructor chaining plus method overriding of show() using super.show().',
              code: `class OvertimePay extends Employee {
    int hrs;
    double rate, grossPay;

    // Assumes superclass Employee has: int empCode; double basicPay; Employee(int c, double b); void show();
    OvertimePay(int c, double b, int h, double r) {
        super(c, b);
        hrs = h;
        rate = r;
        grossPay = 0.0;
    }

    void calculate() {
        grossPay = basicPay + (hrs * rate);
        if (hrs > 25) {
            grossPay += 0.10 * basicPay; // Extra 10% performance bonus on basicPay
        }
    }

    @Override
    void show() {
        super.show(); // Displays empCode and basicPay
        System.out.println("Overtime Hours : " + hrs);
        System.out.println("Overtime Rate  : Rs. " + rate);
        System.out.println("Gross Pay      : Rs. " + grossPay);
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 4: MeterReading → PowerBill (Tiered Tariff + Surcharge + Fixed Rent)',
          paragraphs: [
            'Superclass MeterReading stores String consumerName, long meterNo, int units with constructor MeterReading(String n, long m, int u) and void printBill(). Define subclass PowerBill with double surcharge, double netBill, constructor PowerBill(...), void computeBill() using the slab table below, and overridden void printBill().',
          ],
          table: {
            headers: ['Units Consumed', 'Rate per Unit (Rs.)'],
            rows: [
              ['First 100 units', 'Rs. 4.50'],
              ['Next 200 units (101 – 300)', 'Rs. 6.00'],
              ['Above 300 units', 'Rs. 7.50'],
              ['Surcharge & Fixed Rent', '5% surcharge if calculated charge > Rs. 2000; + Rs. 120.0 fixed meter rent'],
            ],
          },
          qa: [
            {
              question: 'Show Complete Java Solution for Subclass PowerBill',
              answer: 'Uses progressive slab calculation, checks charge > 2000 for 5% surcharge, adds Rs. 120.0 meter rent, and overrides printBill().',
              code: `class PowerBill extends MeterReading {
    double surcharge, netBill;

    PowerBill(String n, long m, int u) {
        super(n, m, u);
        surcharge = 0.0;
        netBill = 0.0;
    }

    void computeBill() {
        double charge;
        if (units <= 100) {
            charge = units * 4.50;
        } else if (units <= 300) {
            charge = (100 * 4.50) + ((units - 100) * 6.00);
        } else {
            charge = (100 * 4.50) + (200 * 6.00) + ((units - 300) * 7.50);
        }

        if (charge > 2000.0) {
            surcharge = 0.05 * charge;
        } else {
            surcharge = 0.0;
        }

        netBill = charge + surcharge + 120.0; // Fixed meter rent Rs. 120.0
    }

    @Override
    void printBill() {
        super.printBill(); // Displays consumerName, meterNo, units
        System.out.println("Surcharge : Rs. " + surcharge);
        System.out.println("Net Bill  : Rs. " + netBill);
    }
}`,
            },
          ],
        },
      ],
    },
  ],
};