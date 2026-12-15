export const c12InheritanceInterfacesMcqs = {
  id: 'c12-inheritance-interfaces',
  title: 'Inheritance, Interfaces, Polymorphism & Abstract Classes',
  shortTitle: 'Inheritance & Interfaces',
  description:
    'Types of inheritance, extends & implements, access specifiers & visibility, super() constructor chaining, Method Overriding vs. Overloading, Dynamic Method Dispatch, abstract classes, interfaces, final keyword & ISC Section C rules.',
  questions: [
    // =========================================================================
    // SECTION 1: INHERITANCE TYPES, EXTENDS & ACCESS SPECIFIERS (Q1–Q8)
    // =========================================================================
    {
      id: 'C12-II-01',
      number: 1,
      question: 'Which type of inheritance is NOT directly supported through classes in Java to avoid the Diamond Problem (ambiguity)?',
      options: [
        'Single Inheritance',
        'Multilevel Inheritance',
        'Hierarchical Inheritance',
        'Multiple Inheritance',
      ],
      correctIndex: 3,
      explanation:
        'Java disallows a class from extending more than one superclass (Multiple Inheritance via classes) to avoid ambiguity when two parent classes define methods with the same signature. Java achieves multiple inheritance of type using Interfaces.',
    },
    {
      id: 'C12-II-02',
      number: 2,
      question: 'In a class hierarchy where Class B extends Class A, and Class C extends Class B (A → B → C), which type of inheritance is demonstrated?',
      options: [
        'Single Inheritance',
        'Multilevel Inheritance',
        'Hierarchical Inheritance',
        'Multiple Inheritance',
      ],
      correctIndex: 1,
      explanation:
        'Multilevel Inheritance forms a chain where a derived class acts as the base class for another derived class (A → B → C).',
    },
    {
      id: 'C12-II-03',
      number: 3,
      question: 'When multiple subclasses (e.g., SavingsAccount, CurrentAccount, FixedDeposit) all extend a single common superclass (Account), the relationship is called:',
      options: [
        'Multilevel Inheritance',
        'Multiple Inheritance',
        'Hierarchical Inheritance',
        'Hybrid Inheritance',
      ],
      correctIndex: 2,
      explanation:
        'Hierarchical Inheritance has one base class shared by two or more distinct subclasses.',
    },
    {
      id: 'C12-II-04',
      number: 4,
      question: 'Which members of a superclass are NOT inherited by a subclass in Java?',
      options: [
        'protected instance variables and public methods',
        'private members and constructors',
        'static variables and default (package-private) methods in the same package',
        'public final methods',
      ],
      correctIndex: 1,
      explanation:
        'Constructors are never inherited (they are only invoked via super()), and private members of a superclass are inaccessible directly inside a subclass (though they still exist inside the subclass object and can be accessed via public/protected getters/setters).',
    },
    {
      id: 'C12-II-05',
      number: 5,
      question: 'Which access specifier allows a member of a superclass to be accessed by subclasses even if those subclasses reside in a DIFFERENT package?',
      options: [
        'private',
        'default (package-private / no modifier)',
        'protected',
        'static',
      ],
      correctIndex: 2,
      explanation:
        'protected grants access within the same package AND to subclasses in any other package. Default (no modifier) restricts access strictly to the same package.',
    },
    {
      id: 'C12-II-06',
      number: 6,
      question: 'Which built-in class sits at the very top of Java’s class hierarchy and is implicitly extended by every class that does not explicitly specify a superclass?',
      options: [
        'java.lang.System',
        'java.lang.Class',
        'java.lang.Object',
        'java.lang.Super',
      ],
      correctIndex: 2,
      explanation:
        'Every Java class implicitly extends java.lang.Object (the cosmic superclass), inheriting methods like toString(), equals(), and hashCode().',
    },
    {
      id: 'C12-II-07',
      number: 7,
      question: 'Which statement accurately describes the relationship between a subclass and a superclass in OOP?',
      options: [
        'HAS-A relationship (Composition)',
        'IS-A relationship (Generalization / Specialization)',
        'USES-A relationship (Dependency)',
        'PART-OF relationship (Aggregation)',
      ],
      correctIndex: 1,
      explanation:
        'Inheritance models an IS-A relationship (e.g., Manager IS-A Employee, Circle IS-A Shape), whereas containing another class’s object as a field models a HAS-A relationship.',
    },
    {
      id: 'C12-II-08',
      number: 8,
      question: 'Arrange Java’s four access specifiers in order from MOST restrictive to LEAST restrictive:',
      options: [
        'private → default → protected → public',
        'default → private → protected → public',
        'private → protected → default → public',
        'protected → private → default → public',
      ],
      correctIndex: 0,
      explanation:
        'Visibility widens strictly in the order: private (class only) → default (same package) → protected (same package + subclasses everywhere) → public (everywhere).',
    },

    // =========================================================================
    // SECTION 2: THE super KEYWORD & CONSTRUCTOR CHAINING (Q9–Q15)
    // =========================================================================
    {
      id: 'C12-II-09',
      number: 9,
      question: 'When a subclass constructor explicitly invokes the superclass constructor using super(...), where MUST the super(...) statement appear?',
      options: [
        'Anywhere inside the subclass constructor body',
        'Strictly as the VERY FIRST executable statement in the subclass constructor',
        'Strictly as the LAST statement in the subclass constructor',
        'Inside a static initializer block before the constructor',
      ],
      correctIndex: 1,
      explanation:
        'In Java, super(...) (or this(...)) must be the very first statement inside a constructor; placing any statement before it causes a compilation error.',
    },
    {
      id: 'C12-II-10',
      number: 10,
      question: 'What happens if a superclass defines ONLY a parameterized constructor (e.g., Base(int x)) and a subclass constructor omits an explicit call to super(x)?',
      options: [
        'Java automatically passes 0 to Base(int x)',
        'The superclass constructor is skipped completely',
        'Compilation error, because the compiler inserts super() with no arguments, which does not exist in Base',
        'Runtime NullPointerException',
      ],
      correctIndex: 2,
      explanation:
        'Once any parameterized constructor is defined in Base, Java stops generating a default no-arg constructor. If a subclass omits super(...), the compiler implicitly inserts super(), causing a compile-time error.',
    },
    {
      id: 'C12-II-11',
      number: 11,
      question: 'In a three-level hierarchy (class A → class B extends A → class C extends B), in what order do the constructors execute when new C() is called?',
      options: [
        'C → B → A',
        'A → B → C',
        'B → A → C',
        'Only C executes unless super() is written manually',
      ],
      correctIndex: 1,
      explanation:
        'Constructor chaining always initializes from the topmost superclass downward: A’s body completes first, then B’s, and finally C’s.',
    },
    {
      id: 'C12-II-12',
      number: 12,
      question: 'Can both this(...) and super(...) be called inside the SAME constructor in Java?',
      options: [
        'Yes, as long as super() comes before this()',
        'Yes, as long as this() comes before super()',
        'No, because both must be the very first statement in the constructor',
        'Only inside an abstract class',
      ],
      correctIndex: 2,
      explanation:
        'Since Java requires both this(...) and super(...) to occupy the first statement of a constructor, they are mutually exclusive inside any single constructor.',
    },
    {
      id: 'C12-II-13',
      number: 13,
      question: 'Predict the output of the following Java code:\nclass P { int x = 10; }\nclass Q extends P {\n    int x = 25;\n    void show() { System.out.println(x + " " + super.x); }\n}\n// new Q().show();',
      options: [
        '10 10',
        '25 25',
        '25 10',
        '10 25',
      ],
      correctIndex: 2,
      explanation:
        'Q’s instance variable x hides (shadows) P’s x. Inside Q, plain x (or this.x) refers to 25 while super.x accesses the hidden superclass field 10.',
    },
    {
      id: 'C12-II-14',
      number: 14,
      question: 'In ISC Section C Inheritance programs, why is super.show() commonly written inside the subclass’s overridden void show() method?',
      options: [
        'To delete the superclass method from memory',
        'To invoke the superclass’s display() / show() logic first without infinite recursion before printing subclass details',
        'Because Java forbids overriding a method without calling super',
        'To convert a non-static method into a static method',
      ],
      correctIndex: 1,
      explanation:
        'Calling plain show() inside the subclass’s show() would cause infinite recursion (StackOverflowError). Using super.show() explicitly invokes the parent class’s version.',
    },
    {
      id: 'C12-II-15',
      number: 15,
      question: 'Can the super keyword be used inside a static method (such as public static void main)?',
      options: [
        'Yes, to access static methods of the parent class',
        'Yes, only when the parent class is abstract',
        'No — super (like this) refers to an object instance and causes a compile-time error in a static context',
        'Only if the class implements an interface',
      ],
      correctIndex: 2,
      explanation:
        'Both this and super require an active object instance; referencing either inside a static method produces a compilation error ("non-static variable super cannot be referenced from a static context").',
    },

    // =========================================================================
    // SECTION 3: METHOD OVERRIDING, POLYMORPHISM & DYNAMIC DISPATCH (Q16–Q22)
    // =========================================================================
    {
      id: 'C12-II-16',
      number: 16,
      question: 'Method Overloading and Method Overriding represent which two forms of Polymorphism respectively?',
      options: [
        'Runtime Polymorphism and Compile-time Polymorphism',
        'Compile-time (Static) Polymorphism and Runtime (Dynamic) Polymorphism',
        'Both are Runtime Polymorphism',
        'Both are Compile-time Polymorphism',
      ],
      correctIndex: 1,
      explanation:
        'Overloading (same name, different parameter list) is resolved at compile time (early/static binding), whereas Overriding (same signature in subclass) is resolved at runtime via Dynamic Method Dispatch (late binding).',
    },
    {
      id: 'C12-II-17',
      number: 17,
      question: 'Predict the output (Dynamic Method Dispatch):\nclass Parent { void greet() { System.out.print("Parent"); } }\nclass Child extends Parent { void greet() { System.out.print("Child"); } }\n// In main:\nParent ref = new Child();\nref.greet();',
      options: [
        'Parent',
        'Child',
        'ParentChild',
        'Compilation error because ref is of type Parent',
      ],
      correctIndex: 1,
      explanation:
        'Although the reference variable ref has compile-time type Parent, the actual runtime object on the Heap is Child. Dynamic Method Dispatch invokes Child’s overridden greet() method.',
    },
    {
      id: 'C12-II-18',
      number: 18,
      question: 'When overriding a superclass method declared as protected void calc(), which access specifier in the subclass is ILLEGAL and causes a compilation error?',
      options: [
        'protected void calc()',
        'public void calc()',
        'private void calc() or default (package-private) void calc()',
        'Both public and protected are illegal',
      ],
      correctIndex: 2,
      explanation:
        'An overriding method CANNOT narrow (assign weaker) access privileges than the overridden method. Going from protected to default or private fails to compile; widening to public is allowed.',
    },
    {
      id: 'C12-II-19',
      number: 19,
      question: 'Predict the output (Polymorphism Trap — Instance Variables vs. Methods):\nclass A { int n = 5; int get() { return 5; } }\nclass B extends A { int n = 10; int get() { return 10; } }\n// In main:\nA obj = new B();\nSystem.out.println(obj.n + " " + obj.get());',
      options: [
        '10 10',
        '5 5',
        '5 10',
        '10 5',
      ],
      correctIndex: 2,
      explanation:
        'In Java, instance variables are NOT polymorphic — field access (obj.n) is resolved using the reference type A (giving 5), whereas overridden instance methods (obj.get()) use dynamic dispatch on the runtime object B (giving 10).',
    },
    {
      id: 'C12-II-20',
      number: 20,
      question: 'What happens if a subclass defines a static method with the exact same signature as a static method in its superclass?',
      options: [
        'It performs runtime Method Overriding (Dynamic Dispatch)',
        'It is Method Hiding (resolved at compile time based on the reference type, not runtime object)',
        'Compilation error — static methods cannot share names across classes',
        'The superclass static method is automatically deleted',
      ],
      correctIndex: 1,
      explanation:
        'Static methods belong to the class rather than an instance, so they cannot be overridden polymorphically; redefining one in a subclass is called Method Hiding.',
    },
    {
      id: 'C12-II-21',
      number: 21,
      question: 'Given class Animal {} and class Dog extends Animal { void bark() {} }, what happens with:\nAnimal a = new Dog();\na.bark();',
      options: [
        'Executes Dog.bark() via Dynamic Method Dispatch',
        'Compilation error — the reference type Animal does not declare bark()',
        'Throws ClassCastException at runtime',
        'Prints nothing',
      ],
      correctIndex: 1,
      explanation:
        'The compiler verifies method existence against the reference variable’s declared type (Animal). Because Animal does not declare bark(), a.bark() fails to compile unless downcast via ((Dog) a).bark().',
    },
    {
      id: 'C12-II-22',
      number: 22,
      question: 'Which statement about the final keyword in Java inheritance is TRUE?',
      options: [
        'A final method can be overridden once, and a final class can have one subclass',
        'A final variable can be reassigned inside a subclass constructor',
        'A final method CANNOT be overridden, and a final class CANNOT be extended (subclassed)',
        'A final class must be declared abstract',
      ],
      correctIndex: 2,
      explanation:
        'final prevents modification: final variables become constants, final methods cannot be overridden, and final classes (such as java.lang.String and Math) cannot be inherited.',
    },

    // =========================================================================
    // SECTION 4: ABSTRACT CLASSES, INTERFACES & ISC SECTION C DESIGN (Q23–Q30)
    // =========================================================================
    {
      id: 'C12-II-23',
      number: 23,
      question: 'Which statement about an abstract class in Java is TRUE?',
      options: [
        'An abstract class can be instantiated directly using new AbstractClass()',
        'An abstract class CANNOT contain any concrete (implemented) methods or constructors',
        'An abstract class CANNOT be instantiated directly, but it CAN have constructors, fields, concrete methods, and abstract methods',
        'Every method inside an abstract class must be declared static',
      ],
      correctIndex: 2,
      explanation:
        'You cannot write new Shape() for an abstract class, yet Shape can define constructors (called via super() from subclasses), instance fields, and normal concrete methods alongside abstract methods.',
    },
    {
      id: 'C12-II-24',
      number: 24,
      question: 'If a non-abstract (concrete) subclass extends an abstract class that declares two abstract methods, what MUST the subclass do to compile cleanly?',
      options: [
        'Implement at least one of the abstract methods',
        'Implement (override) ALL inherited abstract methods, or else declare itself abstract as well',
        'Declare both methods as final without bodies',
        'Use implements instead of extends',
      ],
      correctIndex: 1,
      explanation:
        'A concrete class cannot leave any abstract method unimplemented; it must provide bodies for every inherited abstract method or be marked abstract itself.',
    },
    {
      id: 'C12-II-25',
      number: 25,
      question: 'By default (implicitly), what modifiers apply to every DATA MEMBER (variable) declared inside a Java interface?',
      options: [
        'private and static',
        'protected and final',
        'public, static, and final (constants)',
        'default (package-private) and mutable',
      ],
      correctIndex: 2,
      explanation:
        'Every field declared in an interface is implicitly public static final and must be initialized at the time of declaration.',
    },
    {
      id: 'C12-II-26',
      number: 26,
      question: 'In classical ISC Java syllabus, what modifiers are implicitly applied to a standard bodyless method declared inside an interface (e.g., double area();), and what access specifier MUST the implementing class use?',
      options: [
        'Implicitly protected abstract; implementing class may use protected or public',
        'Implicitly public abstract; implementing class MUST declare it public',
        'Implicitly private static; implementing class may use default access',
        'Implicitly final; implementing class cannot override it',
      ],
      correctIndex: 1,
      explanation:
        'Interface methods without bodies are implicitly public abstract. Forgetting the public keyword in the implementing class narrows visibility to package-private and triggers a compile-time error.',
    },
    {
      id: 'C12-II-27',
      number: 27,
      question: 'Which pair of keywords correctly completes the following Java declarations?\n(1) class Report ____ Document ____ Printable, Saveable\n(2) interface SmartPrinter ____ Printable, Scannable',
      options: [
        '(1) implements, extends    (2) implements',
        '(1) extends, implements    (2) extends',
        '(1) extends, implements    (2) implements',
        '(1) implements, implements (2) extends',
      ],
      correctIndex: 1,
      explanation:
        'A class extends one superclass and implements one or more interfaces (extends always precedes implements). An interface extends one or more parent interfaces — it never implements another interface.',
    },
    {
      id: 'C12-II-28',
      number: 28,
      question: 'Why does combining abstract and final on the same class or method (e.g., abstract final class Test) result in a compilation error?',
      options: [
        'Because abstract classes cannot contain variables',
        'Because abstract requires subclassing/overriding to provide implementation, whereas final explicitly forbids subclassing/overriding',
        'Because final can only be used inside interfaces',
        'Because Java allows only one keyword before class',
      ],
      correctIndex: 1,
      explanation:
        'abstract and final are direct opposites: abstract demands extension/overriding, while final prohibits it. (Similarly, abstract private and abstract static are also illegal.)',
    },
    {
      id: 'C12-II-29',
      number: 29,
      question: 'Which feature is supported by an abstract class in Java but NOT by an interface?',
      options: [
        'Declaring abstract methods',
        'Being used as a reference type for Runtime Polymorphism',
        'Having constructors and non-final (mutable) instance variables',
        'Supporting multiple inheritance of type',
      ],
      correctIndex: 2,
      explanation:
        'Interfaces cannot have constructors and all their fields are implicitly public static final constants. Abstract classes can maintain mutable instance state and define constructors.',
    },
    {
      id: 'C12-II-30',
      number: 30,
      question: 'In an ISC Class 12 Section C Inheritance question, class Wages extends Worker (where Worker has constructor Worker(String n, double b)). Which constructor header and first line in Wages is written correctly?',
      options: [
        'Wages(String n, double b, int h, double r) { hrs = h; rate = r; super(n, b); }',
        'Wages(String n, double b, int h, double r) { super(n, b); hrs = h; rate = r; }',
        'void Wages(String n, double b, int h, double r) { super(n, b); hrs = h; rate = r; }',
        'Wages(int h, double r) { Worker(n, b); hrs = h; rate = r; }',
      ],
      correctIndex: 1,
      explanation:
        'Constructors have no return type (not even void), and super(n, b) MUST be the very first statement before initializing subclass fields hrs and rate.',
    },
  ],
};