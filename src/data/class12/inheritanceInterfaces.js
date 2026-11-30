export const inheritanceInterfacesTopic = {
  id: 'c12-inheritance-interfaces',
  title: 'Inheritance, Interfaces, Polymorphism & Abstract Classes',
  seo: {
    slug: 'isc-class-12-java-inheritance-interfaces-polymorphism-abstract-classes',
    title: 'Java Inheritance, Interfaces, Polymorphism & Abstract Classes | ISC Class 12 CS',
    h1: 'Inheritance, Interfaces, Polymorphism & Abstract Classes — ISC Class 12 Computer Science',
    description:
      'Complete ISC Class 12 Computer Science notes on Java Inheritance types, super keyword, constructor chaining, Access Specifiers, Variable Scopes, Abstract Classes vs Interfaces, 5 Section C programs, and 26 solved MCQs.',
    keywords: [
      'ISC Class 12 Computer Science',
      'Java Inheritance notes',
      'super keyword constructor chaining',
      'Abstract class vs Interface Java',
      'Method Overloading vs Overriding',
      'ISC Section C Inheritance programs',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: INHERITANCE FUNDAMENTALS, 5 TYPES & DIAMOND PROBLEM
    // =========================================================================
    {
      id: 'c12-oop-inheritance-types',
      title: '1. Inheritance Fundamentals, All 5 Types & The Diamond Problem',
      readTime: '10 min read',
      seo: {
        slug: 'isc-class-12-java-inheritance-types-diamond-problem',
        title: 'Java Inheritance & All 5 Types + Diamond Problem | ISC Class 12 CS',
        h1: 'Inheritance Fundamentals, IS-A Relationship, All 5 Types & The Diamond Problem',
        description:
          'Understand Java inheritance terminology, extends keyword, Single, Multilevel, Hierarchical, Hybrid, and Multiple Inheritance with UML diagrams and why Java uses Interfaces.',
        keywords: ['Types of inheritance in Java', 'Diamond problem Java', 'IS-A relationship', 'extends keyword'],
      },
      blocks: [
        {
          heading: 'What Is Inheritance? (IS-A Relationship)',
          paragraphs: [
            'Inheritance is a core Object-Oriented Programming (OOP) mechanism in which a new class (called the Child Class, Derived Class, or Subclass) acquires accessible data members (properties) and member methods (behaviors) from an existing class (called the Parent Class, Base Class, or Superclass).',
            'Inheritance models an IS-A relationship (e.g., Manager IS-A Employee, Car IS-A Vehicle) using the extends keyword. Its primary advantages are Code Reusability, Reduced Redundancy, Easier Maintenance, and Extensibility.',
          ],
          bullets: [
            'Default Universal Superclass: If a Java class does not explicitly extend any class, the compiler automatically makes it extend java.lang.Object.',
            'What Is Inherited vs NOT Inherited: A subclass inherits all accessible (public, protected, and same-package default) variables and methods of its superclass. It NEVER directly inherits private members or Constructors (constructors are invoked via super(), not inherited).',
            'Preventing Inheritance (final Keyword): Declaring a class as final (e.g., public final class String) prevents any other class from extending it. Declaring a method as final prevents subclasses from overriding it.',
          ],
        },
        {
          heading: 'The Five Types of Inheritance & Java’s Diamond Problem Solution',
          diagram: {
            id: 'oop-five-inheritance-types',
            caption: 'UML class hierarchies for Single, Multilevel, Hierarchical, Hybrid/Diamond Problem (disallowed on classes), and Java’s Interface solution',
          },
          table: {
            headers: ['Type of Inheritance', 'Structure / Hierarchy', 'Supported Directly by Java Classes?'],
            rows: [
              ['1. Single Inheritance', 'One child class inherits from a single parent class (A ← B).', 'Yes (class B extends A)'],
              ['2. Multilevel Inheritance', 'A chain of inheritance where C inherits from B and B inherits from grandparent A (A ← B ← C).', 'Yes (class C extends B)'],
              ['3. Hierarchical Inheritance', 'Multiple child classes inherit independently from one common parent class (A ← B and A ← C).', 'Yes (class B extends A; class C extends A)'],
              ['4. Hybrid Inheritance', 'Combination of two or more inheritance types (e.g., Hierarchical + Multilevel or Multiple).', 'Only if no class has 2+ parent classes; otherwise via Interfaces'],
              ['5. Multiple Inheritance', 'One child class inherits properties and methods from more than one parent simultaneously.', 'NO for classes (Diamond Problem); YES via Interfaces (implements I1, I2)!'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'High-Frequency ISC Question: Why Does Java NOT Support Multiple Inheritance With Classes?',
            text: 'To prevent the Diamond Problem (ambiguity error): if Class B and Class C both inherit from Class A and override the same method show(), and Class D were allowed to extend both B and C, then calling d.show() would be ambiguous — the compiler could not decide whether to execute B’s or C’s version. Java solves this cleanly using Interfaces, which declare abstract method signatures so the implementing class provides a single unambiguous body.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: THE super KEYWORD, CONSTRUCTOR CHAINING & OVERRIDING
    // =========================================================================
    {
      id: 'c12-oop-super-chaining-overriding',
      title: '2. The super Keyword, Constructor Chaining & Method Overriding',
      readTime: '11 min read',
      seo: {
        slug: 'isc-class-12-java-super-keyword-constructor-chaining-overriding',
        title: 'super Keyword, Constructor Chaining & Method Overriding in Java | ISC Class 12',
        h1: 'Using the super Keyword, Constructor Chaining & Method Overriding Rules in Java',
        description:
          'Master all three uses of super in Java, top-down constructor chaining order, this() vs super(), and method overriding rules for ISC Class 12 Section C.',
        keywords: ['super keyword Java', 'Constructor chaining Java', 'Method overriding rules', 'this vs super'],
      },
      blocks: [
        {
          heading: 'Three Essential Uses of the super Keyword',
          paragraphs: [
            'The super keyword is a special reference variable inside a subclass that refers directly to its immediate parent (superclass) object.',
          ],
          table: {
            headers: ['Use of super', 'Syntax Example', 'Purpose'],
            rows: [
              ['1. Invoke Superclass Constructor', 'super(name, salary);', 'Initializes inherited superclass data members. MUST be the VERY FIRST statement in the subclass constructor!'],
              ['2. Call Overridden Superclass Method', 'super.display();', 'Executes the parent class version of a method that has been overridden in the child class (mandatory in almost every ISC Section C program!).'],
              ['3. Access Shadowed Superclass Variable', 'super.rate', 'Disambiguates a parent instance variable when the child declares a variable with the exact same name.'],
            ],
          },
        },
        {
          heading: 'Constructor Chaining & Execution Order (Top-Down)',
          paragraphs: [
            'Whenever a subclass object is created using new, Java guarantees that every ancestor class is properly initialized before the subclass body runs. If you do not explicitly write super(...) on line 1 of a subclass constructor, the Java compiler silently inserts a no-argument super(); call.',
          ],
          diagram: {
            id: 'oop-constructor-chaining',
            caption: 'Constructor Chaining: super(...) walks UP the hierarchy first, then constructor bodies execute TOP-DOWN from Object → Superclass → Subclass',
          },
          callout: {
            type: 'warning',
            title: 'Classic ISC Compiler-Error Trap: Missing Default Superclass Constructor!',
            text: 'If a superclass ONLY defines a parameterized constructor like Employee(String n, double s) (and NO 0-arg constructor), then any subclass constructor MUST explicitly call super(n, s) on its very first line — otherwise the compiler’s automatic super(); call causes a compilation error! Also remember: this() and super() can NEVER both appear in the same constructor because both require being statement #1.',
          },
        },
        {
          heading: 'Method Overriding Rules (@Override)',
          paragraphs: [
            'Method Overriding occurs when a subclass provides its own specialized implementation of an instance method that is already defined in its superclass with the EXACT SAME method signature (name + parameter list).',
          ],
          bullets: [
            'Identical Signature: The method name and parameter list (number, types, and order) must match the superclass method identically.',
            'Return Type: Must be the same type (or a covariant subtype — a subclass of the parent’s return type).',
            'Access Modifier Rule: The overriding method CANNOT be more restrictive than the superclass method (e.g., overriding a public method with default or private causes a compile error, though protected → public is allowed).',
            'Methods That CANNOT Be Overridden: (1) private methods (not visible to subclasses), (2) final methods (locked against overriding), (3) static methods (re-declaring a static method in a subclass is Method Hiding, not overriding), and (4) Constructors (never inherited).',
            '@Override Annotation: Optional but strongly recommended — it asks the Java compiler to verify that you actually matched a parent method signature and did not accidentally misspell the method name.',
          ],
          codeTitle: 'Demonstrating All Three Uses of super & Method Overriding',
          code: `class Account {
    protected double minBalance = 500.0;
    protected String holder;

    Account(String holder) {
        this.holder = holder;
    }

    void show() {
        System.out.println("Holder: " + holder);
    }
}

class SavingsAccount extends Account {
    double minBalance = 1000.0; // shadows parent field

    SavingsAccount(String holder) {
        super(holder); // 1. Call superclass constructor (must be line 1)
    }

    @Override
    void show() {
        super.show();  // 2. Call parent version of overridden method
        System.out.println("Account Min Bal = " + super.minBalance); // 3. Shadowed parent var
        System.out.println("Savings Min Bal = " + this.minBalance);
    }
}`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: ACCESS SPECIFIERS & VARIABLE TYPES / SCOPES (FROM DRIVE NOTES)
    // =========================================================================
    {
      id: 'c12-oop-access-specifiers-scope',
      title: '3. Access Specifiers (Visibility Matrix) & Variable Types / Scopes',
      readTime: '10 min read',
      seo: {
        slug: 'isc-class-12-java-access-specifiers-variable-scope',
        title: 'Java Access Specifiers (public, protected, default, private) & Variable Scope | ISC Class 12',
        h1: 'Java Access Specifiers (Visibility Matrix) & Variable Scopes (Local, Instance, Static, Block)',
        description:
          'Complete ISC Class 12 reference on Java visibility modifiers (public, protected, default, private) with concentric diagram and all 4 variable scopes, lifetimes, and default values.',
        keywords: ['Java access specifiers table', 'protected vs default Java', 'Java variable scope lifetime', 'ISC Inheritance Theory'],
      },
      blocks: [
        {
          heading: '1. The Four Access Specifiers (Visibility Control in Inheritance)',
          paragraphs: [
            'Access specifiers control which classes and subclasses can directly read or invoke a member variable or method — enforcing Data Hiding (Encapsulation) while enabling safe inheritance.',
          ],
          diagram: {
            id: 'oop-access-visibility-matrix',
            caption: 'Concentric visibility rings of Java access specifiers from most restricted (private) to widest visibility (public)',
          },
          table: {
            headers: ['Access Specifier', 'Same Class', 'Same Package (Non-Subclass)', 'Same Package (Subclass)', 'Different Package (Subclass)', 'Different Package (Non-Subclass)'],
            rows: [
              ['private', 'Yes', 'No', 'No', 'No', 'No'],
              ['default (no modifier)', 'Yes', 'Yes', 'Yes', 'No', 'No'],
              ['protected', 'Yes', 'Yes', 'Yes', 'Yes (via inheritance)', 'No'],
              ['public', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
            ],
          },
          bullets: [
            'public: Widest visibility — fully inherited and accessible from any class in any package.',
            'protected: Designed specifically for inheritance — accessible inside the same package AND in subclasses residing in different packages.',
            'default (Package-Private): Applied automatically when no keyword is written — accessible and inherited ONLY by classes within the same package.',
            'private: Most restricted visibility — accessible ONLY inside the declaring class. Subclasses cannot access private fields directly, only indirectly through public/protected methods of the parent class.',
          ],
        },
        {
          heading: '2. Variable Types & The Four Variable Scopes in Java',
          codeTitle: 'Identifying All Four Variable Scopes in One Class',
          code: `class Apple {
    int a;              // 1. Instance variable (object-level scope, default = 0)
    static int b;       // 2. Class / Static variable (class-level scope, default = 0)

    void sum() {
        int k = 10;     // 3. Local variable (method-level scope, NO default value!)
        if (true) {
            int p = 20; // 4. Block-scoped local variable (destroyed when '}' is reached)
            System.out.println(a + b + k + p);
        }
        // System.out.println(p); // COMPILE ERROR: p is out of block scope!
    }
}`,
          table: {
            headers: ['Scope Category', 'Where Declared', 'Accessible Where?', 'Lifetime', 'Default Value'],
            rows: [
              ['1. Local Scope', 'Inside a method or constructor body', 'Only inside that method/constructor after declaration', 'Created on method entry; destroyed when method exits', 'NONE — must be explicitly initialized before use!'],
              ['2. Instance Scope', 'Inside class, outside all methods, WITHOUT static', 'All non-static methods of the class (unique copy per object)', 'Exists as long as the object exists on the Heap', 'Yes ($0$, $0.0$, false, null)'],
              ['3. Static (Class) Scope', 'Inside class, outside all methods, WITH static', 'Shared single copy across ALL objects; accessed via ClassName.var', 'Exists for the entire duration the class stays loaded', 'Yes ($0$, $0.0$, false, null)'],
              ['4. Block Scope', 'Inside { ... } of a loop (for/while) or if/else block', 'Strictly inside that enclosing { ... } block', 'Created when block starts; destroyed at closing brace }', 'NONE — must be initialized before use!'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: POLYMORPHISM, ABSTRACT CLASSES & INTERFACES
    // =========================================================================
    {
      id: 'c12-oop-polymorphism-abstract-interface',
      title: '4. Polymorphism (Overloading vs Overriding), Abstract Classes & Interfaces',
      readTime: '12 min read',
      seo: {
        slug: 'isc-class-12-polymorphism-abstract-classes-interfaces-java',
        title: 'Polymorphism, Abstract Classes vs Interfaces in Java | ISC Class 12 CS',
        h1: 'Polymorphism (Dynamic Dispatch), Abstract Classes & Interfaces — ISC Class 12 Java',
        description:
          'Visual comparison of Compile-Time vs Run-Time Polymorphism, abstract class syntax, Java interface rules, and ISC Board comparison tables.',
        keywords: ['Dynamic Method Dispatch Java', 'Abstract class vs Interface ISC', 'Overloading vs Overriding', 'implements keyword Java'],
      },
      blocks: [
        {
          heading: '1. Polymorphism: Compile-Time (Overloading) vs Run-Time (Dynamic Method Dispatch)',
          paragraphs: [
            'Polymorphism ("many forms") allows a single method name or reference type to perform different behaviors depending on context. In Java, Run-Time Polymorphism is achieved via Dynamic Method Dispatch: a superclass reference variable (e.g., Shape ref = new Circle();) holds a subclass object, and the JVM decides at runtime which overridden method to execute based on the ACTUAL object in memory, not the reference type.',
          ],
          diagram: {
            id: 'oop-polymorphism-dispatch',
            caption: 'Compile-Time Polymorphism (Early Binding via Overloading) vs Run-Time Polymorphism (Late Binding via Dynamic Method Dispatch)',
          },
          table: {
            headers: ['Basis of Comparison', 'Method Overloading', 'Method Overriding'],
            rows: [
              ['Where It Occurs', 'Within the SAME class (or inherited + new overload).', 'Strictly across Superclass and Subclass (requires inheritance).'],
              ['Parameter List', 'MUST be different (count, types, or order).', 'MUST be IDENTICAL.'],
              ['Return Type', 'Can be same or different (return type alone cannot overload).', 'Must be identical (or covariant subclass).'],
              ['Binding Time', 'Compile-time (Early / Static Binding).', 'Run-time (Late / Dynamic Binding).'],
              ['private / static / final', 'CAN be overloaded.', 'CANNOT be overridden.'],
            ],
          },
        },
        {
          heading: '2. Abstract Classes vs Interfaces (High-Frequency ISC Theory & Coding Topic)',
          paragraphs: [
            'An Abstract Class (declared with the abstract keyword) serves as a partial blueprint: it can contain both abstract methods (no body, ending with ;) and regular concrete methods, plus instance variables and constructors. You CANNOT instantiate an abstract class directly using new — a subclass must extend it and implement every abstract method.',
            'An Interface (declared with the interface keyword) is a pure behavioral contract implemented by classes using the implements keyword. Every variable in an interface is implicitly public static final (a constant), and every standard method is implicitly public abstract (no body).',
          ],
          table: {
            headers: ['Feature', 'Abstract Class', 'Interface'],
            rows: [
              ['Keyword to Inherit', 'extends (a class can extend ONLY ONE abstract class)', 'implements (a class can implement MULTIPLE interfaces!)'],
              ['Methods Allowed', 'Both abstract (no body) AND concrete (with body) methods.', 'Traditionally all public abstract (Java 8+ also allows default & static methods).'],
              ['Variables / Data Members', 'Can have instance variables (private, protected, public, mutable).', 'Strictly constants ONLY — implicitly public static final (must be initialized!).'],
              ['Constructors', 'CAN have constructors (called via super() by subclasses).', 'CANNOT have constructors.'],
              ['Object Creation (new)', 'Cannot be instantiated directly.', 'Cannot be instantiated directly.'],
              ['Interface-to-Interface', '—', 'An interface EXTENDS another interface (interface B extends A).'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Two Easy Marks Saved on Interface Implementation in Java!',
            text: '1) Because every interface method is implicitly public, the implementing class MUST explicitly declare the method as public (writing void area() without public gives a "attempting to assign weaker access privileges" compile error!).\n2) A class can simultaneously extend ONE superclass AND implement multiple interfaces — extends MUST always come BEFORE implements: class SmartPhone extends Phone implements Camera, GPS { ... }',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: ISC SECTION C INHERITANCE PROGRAMMING MASTERCLASS (5 PROGRAMS)
    // =========================================================================
    {
      id: 'c12-oop-isc-section-c-programs',
      title: '5. ISC Section C Inheritance Programming Masterclass (5 Complete Board Programs)',
      readTime: '22 min read',
      seo: {
        slug: 'isc-class-12-section-c-inheritance-java-programs-solved',
        title: 'ISC Class 12 Section C Inheritance Java Programs (5 Solved) | Pi & Pixels',
        h1: 'ISC Class 12 Section C Inheritance & Interface Programs — 5 Complete Model Solutions',
        description:
          'Model ISC Section C Java programs including Employee-Manager, Student-Result, Telephone Detail-Bill, Bank-Account, and Shape Interface-Cylinder with super() and overriding.',
        keywords: ['ISC Section C inheritance program', 'Detail Bill ISC Java', 'Bank Account inheritance Java', 'super display ISC'],
      },
      blocks: [
        {
          heading: 'ISC Section C 5-Mark Checklist (Guaranteed Full Marks)',
          steps: [
            'Read whether the question asks to "Specify ONLY the subclass" (assuming the superclass is already defined) — do NOT waste time rewriting the superclass or main() when the paper explicitly says "main() need not be written".',
            'Use class SubClass extends SuperClass cleanly.',
            'Call super(...) as the VERY FIRST line of the subclass constructor to initialize all inherited superclass variables.',
            'Use super.display() (or super.show()) inside the overridden display method so superclass details print before subclass details.',
            'Respect exact class names, variable names, data types, and method signatures printed in the question paper!',
          ],
        },
        {
          heading: 'Program 1 (Exam Q7): Superclass Employee → Subclass Manager',
          paragraphs: [
            'Superclass Employee has protected String name, protected double salary, constructor Employee(String n, double s), and void display(). Define ONLY the subclass Manager with data member double bonus, parameterized constructor initializing inherited and own data members, and void showTotalIncome() displaying employee details plus total income (salary + bonus).',
          ],
          qa: [
            {
              question: 'Show Complete Subclass Manager Solution (Exam Q7)',
              answer: 'Calls super(n, s) on line 1, invokes super.display(), and directly accesses protected salary to print salary + bonus.',
              code: `class Manager extends Employee {
    double bonus;

    Manager(String n, double s, double b) {
        super(n, s);
        bonus = b;
    }

    void showTotalIncome() {
        super.display();
        System.out.println("Bonus = " + bonus);
        System.out.println("Total Income = " + (salary + bonus));
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 2 (Exam Q8): Superclass Student → Subclass Result',
          paragraphs: [
            'Superclass Student has protected String name, protected int roll, constructor Student(String n, int r), and void display(). Define ONLY the subclass Result with data member int marks, constructor initializing inherited and own members, and method void showResult() displaying student details, marks, and printing "PASS" if marks >= 40 otherwise "FAIL".',
          ],
          qa: [
            {
              question: 'Show Complete Subclass Result Solution (Exam Q8)',
              answer: 'Chains Student(n, r) via super(n, r), calls super.display(), prints marks, and prints PASS/FAIL cleanly.',
              code: `class Result extends Student {
    int marks;

    Result(String n, int r, int m) {
        super(n, r);
        marks = m;
    }

    void showResult() {
        super.display();
        System.out.println("Marks = " + marks);
        if (marks >= 40) {
            System.out.println("Status = PASS");
        } else {
            System.out.println("Status = FAIL");
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 3 (Classic ISC Board Section C): Superclass Detail → Subclass Bill (Telephone Slab Billing)',
          paragraphs: [
            'Superclass Detail stores customer details: String name, String address, long telno, double rent; constructor Detail(String nm, String add, long tel, double r); and void show(). Define subclass Bill with: int n (number of calls), double amt (total bill amount); constructor Bill(...); void cal() computing slab-wise charges plus monthly rent ($1$–$100$ calls: rental only; $101$–$200$: $0.60$/call; $201$–$300$: $0.80$/call; $>300$: $1.00$/call); and overridden void show() displaying customer details, calls, and final bill amount.',
          ],
          qa: [
            {
              question: 'Show Complete Subclass Bill Solution (ISC Classic Slab Tariff)',
              answer: 'Carefully accumulates progressive slabs (100 calls at 0.60, next 100 at 0.80, remaining at 1.00) and adds the inherited rent.',
              code: `class Bill extends Detail {
    int n;
    double amt;

    Bill(String nm, String add, long tel, double r, int calls) {
        super(nm, add, tel, r);
        n = calls;
        amt = 0.0;
    }

    void cal() {
        if (n <= 100) {
            amt = rent;
        } else if (n <= 200) {
            amt = rent + (n - 100) * 0.60;
        } else if (n <= 300) {
            amt = rent + (100 * 0.60) + (n - 200) * 0.80;
        } else {
            amt = rent + (100 * 0.60) + (100 * 0.80) + (n - 300) * 1.00;
        }
    }

    @Override
    void show() {
        super.show();
        System.out.println("Number of Calls = " + n);
        System.out.println("Total Bill Amount = Rs. " + amt);
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 4 (ISC Board Favorite): Superclass Bank → Subclass Account (Deposit, Withdraw & Penalty)',
          paragraphs: [
            'Superclass Bank stores String name, String accno, double p (principal balance); constructor Bank(String n, String a, double pr); and void display(). Define subclass Account with double amt (transaction amount); constructor Account(...); void deposit() adding amt to p; void withdraw() deducting amt if amt <= p (otherwise printing "INSUFFICIENT BALANCE"), and if resulting balance drops below $500$, charging a penalty of $p = p - (500 - p) / 10.0$; and overridden void display().',
          ],
          qa: [
            {
              question: 'Show Complete Subclass Account Solution',
              answer: 'Checks insufficient balance BEFORE subtracting, then applies the minimum-balance penalty condition cleanly.',
              code: `class Account extends Bank {
    double amt;

    Account(String n, String a, double pr, double tAmt) {
        super(n, a, pr);
        amt = tAmt;
    }

    void deposit() {
        p += amt;
    }

    void withdraw() {
        if (amt > p) {
            System.out.println("INSUFFICIENT BALANCE");
        } else {
            p -= amt;
            if (p < 500.0) {
                double penalty = (500.0 - p) / 10.0;
                p -= penalty;
            }
        }
    }

    @Override
    void display() {
        super.display();
        System.out.println("Transaction Amount = Rs. " + amt);
        System.out.println("Updated Balance    = Rs. " + p);
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 5 (Interface Implementation — ISC Board Pattern): interface Data + class Base → class CalVol',
          paragraphs: [
            'An interface Data defines constant double pi = 3.142; and abstract method double volume(). Superclass Base stores double rad (radius); constructor Base(double r); and void show(). Define subclass CalVol that extends Base AND implements Data, adding double ht (height), constructor CalVol(double r, double h), public double volume() returning $\\pi r^2 h$, and overridden void show() printing radius, height, and cylinder volume.',
          ],
          qa: [
            {
              question: 'Show Complete Interface + Subclass CalVol Solution',
              answer: 'Notice extends Base comes BEFORE implements Data, and volume() MUST be declared public to satisfy the interface contract!',
              code: `interface Data {
    double pi = 3.142;  // implicitly public static final
    double volume();    // implicitly public abstract
}

class CalVol extends Base implements Data {
    double ht;

    CalVol(double r, double h) {
        super(r);
        ht = h;
    }

    @Override
    public double volume() {
        return pi * rad * rad * ht;
    }

    @Override
    void show() {
        super.show();
        System.out.println("Height = " + ht);
        System.out.println("Volume of Cylinder = " + volume());
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE PRACTICE BANK (ALL 20 DRIVE MCQS + BONUS + SNIPPETS)
    // =========================================================================
    {
      id: 'c12-oop-practice-bank',
      title: '6. Complete Practice Bank (All 20 Drive MCQs + 6 ISC Bonus MCQs + 4 Output Snippets)',
      readTime: '20 min read',
      seo: {
        slug: 'isc-class-12-java-inheritance-mcqs-output-snippets',
        title: '26 Java Inheritance & Interface MCQs + Output Snippets | ISC Class 12 CS',
        h1: 'Java Inheritance, Interfaces & Polymorphism — 26 Solved MCQs & 4 Dry-Run Snippets',
        description:
          'Practice all 20 Java Inheritance MCQs plus 6 ISC board bonus MCQs on Interfaces, Abstract Classes, Dynamic Dispatch, and 4 tricky output-prediction snippets.',
        keywords: ['Java Inheritance MCQs 20 questions', 'ISC Class 12 OOP MCQs', 'Java dynamic dispatch output questions'],
      },
      blocks: [
        {
          heading: 'Part A: All 20 Java Inheritance MCQs (Complete Verified Answer Key)',
          qa: [
            {
              question: 'MCQ 1. What is inheritance in Java?\n(A) Creating multiple objects   (B) Acquiring properties and methods of another class   (C) Hiding data members   (D) Deleting a class',
              answer: 'Correct Option: (B) Acquiring properties and methods of another class.',
            },
            {
              question: 'MCQ 2. Which keyword is used to inherit a class in Java?\n(A) inherit   (B) extends   (C) implements   (D) super',
              answer: 'Correct Option: (B) extends.',
            },
            {
              question: 'MCQ 3. The class that is inherited (whose properties are acquired) is called the:\n(A) Child Class   (B) Derived Class   (C) Subclass   (D) Superclass',
              answer: 'Correct Option: (D) Superclass (also called Parent Class or Base Class).',
            },
            {
              question: 'MCQ 4. The class that inherits another class is called the:\n(A) Parent Class   (B) Superclass   (C) Base Class   (D) Subclass',
              answer: 'Correct Option: (D) Subclass (also called Child Class or Derived Class).',
            },
            {
              question: 'MCQ 5. Which type of inheritance is directly supported by Java classes?\n(A) Multiple Inheritance   (B) Hierarchical Inheritance   (C) Hybrid Inheritance (with multiple class parents)   (D) Circular Inheritance',
              answer: 'Correct Option: (B) Hierarchical Inheritance (along with Single and Multilevel inheritance).',
            },
            {
              question: 'MCQ 6. What is the default superclass of every Java class?\n(A) Main   (B) Parent   (C) Object   (D) System',
              answer: 'Correct Option: (C) Object (java.lang.Object).',
            },
            {
              question: 'MCQ 7. Which method can be called using an object of class B if B extends A containing show()?\n(A) show()   (B) display()   (C) print()   (D) None',
              answer: 'Correct Option: (A) show() (inherited directly from superclass A).',
            },
            {
              question: 'MCQ 8. Which keyword refers to the immediate parent class object?\n(A) this   (B) parent   (C) super   (D) extends',
              answer: 'Correct Option: (C) super.',
            },
            {
              question: 'MCQ 9. Which statement is used to call the constructor of a superclass?\n(A) this()   (B) parent()   (C) super()   (D) extends()',
              answer: 'Correct Option: (C) super().',
            },
            {
              question: 'MCQ 10. If a subclass does not explicitly define a constructor, what happens?\n(A) Compilation error   (B) Parent no-arg constructor is automatically called   (C) Child object cannot be created   (D) Parent class is ignored',
              answer: 'Correct Option: (B) The compiler generates a default subclass constructor whose first line automatically calls super() (provided the parent has an accessible no-arg constructor).',
            },
            {
              question: 'MCQ 11. What is method overriding?\n(A) Defining multiple methods with the same name in one class   (B) Redefining a superclass method in a subclass   (C) Calling a method repeatedly   (D) Hiding variables',
              answer: 'Correct Option: (B) Redefining a superclass instance method in a subclass with the exact same signature.',
            },
            {
              question: 'MCQ 12. Which annotation is commonly used for method overriding?\n(A) @Inherited   (B) @Super   (C) @Override   (D) @Method',
              answer: 'Correct Option: (C) @Override.',
            },
            {
              question: 'MCQ 13. A → B → C is an example of:\n(A) Hierarchical   (B) Multiple   (C) Multilevel   (D) Hybrid',
              answer: 'Correct Option: (C) Multilevel Inheritance.',
            },
            {
              question: 'MCQ 14. A as parent of both B and C is an example of:\n(A) Multiple   (B) Hierarchical   (C) Multilevel   (D) Hybrid',
              answer: 'Correct Option: (B) Hierarchical Inheritance.',
            },
            {
              question: 'MCQ 15. Can private members of a superclass be accessed directly in a subclass?\n(A) Always   (B) Sometimes   (C) Never   (D) Only using super',
              answer: 'Correct Option: (C) Never (they can only be accessed indirectly via public/protected methods of the superclass).',
            },
            {
              question: 'MCQ 16. Which access modifier allows inheritance and access in subclasses even from different packages?\n(A) private   (B) default   (C) protected   (D) local',
              answer: 'Correct Option: (C) protected.',
            },
            {
              question: 'MCQ 17. What will happen if a class is declared as final?\n(A) It can be inherited multiple times   (B) It cannot be inherited   (C) It becomes abstract   (D) It must have a constructor',
              answer: 'Correct Option: (B) It cannot be inherited (subclassed).',
            },
            {
              question: 'MCQ 18. If class B extends A (where A prints "A" in display() and B does NOT override display()), what is printed when obj.display() is called on a B object?\n(A) B   (B) A   (C) AB   (D) Compilation Error',
              answer: 'Correct Option: (B) A (B inherits A’s display() method intact).',
            },
            {
              question: 'MCQ 19. Which of the following is NOT an advantage of inheritance?\n(A) Code Reusability   (B) Reduced Redundancy   (C) Easier Maintenance   (D) Increased Duplicate Code',
              answer: 'Correct Option: (D) Increased Duplicate Code.',
            },
            {
              question: 'MCQ 20. Why does Java not support multiple inheritance through classes?\n(A) To reduce memory usage   (B) Due to ambiguity problems (Diamond Problem)   (C) To increase execution speed   (D) Because classes cannot have methods',
              answer: 'Correct Option: (B) Due to ambiguity problems (the Diamond Problem).',
            },
          ],
        },
        {
          heading: 'Part B: 6 Bonus ISC Board MCQs (Relationships, Interfaces & Polymorphism)',
          qa: [
            {
              question: 'MCQ 21. Which object-oriented relationship is represented by Inheritance?\n(A) HAS-A   (B) USES-A   (C) IS-A   (D) PART-OF',
              answer: 'Correct Option: (C) IS-A (whereas Composition/Aggregation represents HAS-A).',
            },
            {
              question: 'MCQ 22. Which of the following CANNOT be overridden in a Java subclass?\n(A) public instance method   (B) protected instance method   (C) static or final method   (D) abstract method',
              answer: 'Correct Option: (C) static or final methods (constructors and private methods also cannot be overridden).',
            },
            {
              question: 'MCQ 23. All variables declared inside a Java interface are implicitly:\n(A) private static   (B) protected final   (C) public static final   (D) default mutable',
              answer: 'Correct Option: (C) public static final (constants).',
            },
            {
              question: 'MCQ 24. Which keyword is used when one interface inherits from another interface?\n(A) implements   (B) extends   (C) inherits   (D) super',
              answer: 'Correct Option: (B) extends (interface ChildIface extends ParentIface).',
            },
            {
              question: 'MCQ 25. Dynamic Method Dispatch in Java is the runtime mechanism behind:\n(A) Method Overloading   (B) Method Overriding   (C) Encapsulation   (D) Variable Shadowing',
              answer: 'Correct Option: (B) Method Overriding (Run-Time Polymorphism).',
            },
            {
              question: 'MCQ 26. Can an abstract class in Java have a constructor?\n(A) No, never   (B) Yes, called via super() when a concrete subclass object is created   (C) Only if it has no abstract methods   (D) Only static constructors',
              answer: 'Correct Option: (B) Yes — abstract classes can have constructors to initialize their fields via super() from subclasses.',
            },
          ],
        },
        {
          heading: 'Part C: 4 Tricky Inheritance Dry-Run & Output Prediction Snippets',
          qa: [
            {
              question: 'Snippet 1 (Constructor Execution Order):\nclass P { P() { System.out.print("P "); } }\nclass Q extends P { Q() { System.out.print("Q "); } }\nclass R extends Q { R() { System.out.print("R "); } }\n// Executing: new R();',
              answer: 'Constructor bodies ALWAYS execute Top-Down from ancestor to child. Output: P Q R',
            },
            {
              question: 'Snippet 2 (Dynamic Method Dispatch vs Variable Shadowing — Classic Trap!):\nclass Base { int x = 10; void show() { System.out.print("Base "); } }\nclass Sub extends Base { int x = 20; void show() { System.out.print("Sub "); } }\n// Executing:\nBase ref = new Sub();\nref.show();\nSystem.out.println(ref.x);',
              answer: 'Methods are dispatched dynamically by the OBJECT type (Sub → prints "Sub "), whereas instance variables are NOT polymorphic and resolve by the REFERENCE type (Base → prints 10)! Exact Output: Sub 10',
            },
            {
              question: 'Snippet 3 (super.show() Chaining):\nclass A { void f() { System.out.print("A "); } }\nclass B extends A { void f() { super.f(); System.out.print("B "); } }\n// Executing: new B().f();',
              answer: 'B.f() invokes super.f() first (printing "A "), then prints "B ". Exact Output: A B',
            },
            {
              question: 'Snippet 4 (Spot the Compile-Time Error!):\ninterface Playable { void play(); }\nclass Guitar implements Playable {\n    void play() { System.out.println("Strumming"); }\n}',
              answer: 'Compile-Time Error: Interface method play() is implicitly public, so writing default-access void play() in Guitar reduces visibility! Fix: declare public void play().',
            },
          ],
        },
      ],
    },
  ],
};