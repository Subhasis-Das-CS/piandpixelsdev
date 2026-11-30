export const functionsTopic = {
  id: 'c10-functions',
  title: 'User-Defined Methods (Functions)',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: SYNTAX, MEMORY ALLOCATION, VARIABLES & ACCESS RULES
    // =========================================================================
    {
      id: 'c10-functions-memory-variables',
      title: '1. Syntax, Memory Allocation, Variables & Variable Shadowing',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'What is a Function (Method) in Java?',
          paragraphs: [
            'A method (or function) is a named block of code inside a class that performs a specific task. In Java, the term "method" is used because every function must belong to a class.',
            'Every class has two core aspects: State (represented by data members / instance variables) and Behaviour (represented by member methods that operate on and can modify the object’s state).',
          ],
          codeTitle: 'General Method Syntax (Header + Body)',
          code: `// Function Header / Prototype
access_specifier [static] return_type function_name(parameter_list) {
    // Function Body (statements enclosed inside curly braces { })
}

// Example:
public int add(int a, int b) {
    int sum = a + b;
    return sum;
}`,
          bullets: [
            'Data Members: All variables declared at the class level (both static and non-static).',
            'Member Functions: All functions declared at the class level (both static and non-static).',
            'Function Header (Prototype): Includes access specifier (optional), static/non-static, return type, function name, and parameter list.',
            'Function Body: The executable code enclosed within curly braces { }.',
          ],
        },
        {
          heading: 'Access Specifiers (Optional in Function Header)',
          table: {
            headers: ['Access Specifier', 'Visibility & Access Scope'],
            rows: [
              ['public', 'Accessible from any class in any package.'],
              ['protected', 'Accessible within its own class, same package, and subclasses (even in other packages).'],
              ['default (no keyword)', 'Automatically applied when no specifier is written; accessible only within the same package.'],
              ['private', 'Accessible ONLY within its own class.'],
            ],
          },
        },
        {
          heading: 'Three Types of Variables & Memory Allocation',
          table: {
            headers: ['Variable Type', 'Where Declared', 'Memory Location', 'Copies Created'],
            rows: [
              ['Instance Variable', 'Class level (WITHOUT static)', 'Heap Memory (inside each object)', 'One separate copy per object (N objects = N copies).'],
              ['Class (Static) Variable', 'Class level (WITH static)', 'Class Memory / MetaSpace', 'Only ONE single copy shared by the entire class and all objects.'],
              ['Local Variable', 'Inside a method, constructor, or block', 'Stack Memory (during method call)', 'Created when method runs, destroyed when it exits; no default value.'],
            ],
          },
          bullets: [
            'Instantiation: The process of creating an object of a class using the syntax ClassName obj = new Constructor(...);.',
            'The "new" keyword dynamically allocates memory for the new object in Heap Memory and returns its memory reference.',
            'Reference Variable: In Apple obj = new Apple();, remember that obj is NOT the object itself — it is a reference variable that stores the address/reference of the object created in Heap Memory.',
          ],
        },
        {
          heading: 'Heap Memory vs Class Memory (MetaSpace) — Worked Example',
          codeTitle: 'Apple.java — Static vs Non-Static Members in Memory',
          code: `class Apple {
    int a, b, c;           // Instance variables (belong to each object in Heap)
    static int x, y, z;    // Class variables (belong to the class in MetaSpace)

    // Non-static method: can access BOTH non-static (a,b,c) & static (x,y,z) directly
    void sum() {
        int s1 = a + b + c;
        int s2 = x + y + z;
        System.out.println(s1 + " " + s2);
    }

    // Static method: can access ONLY static members (x,y,z) directly
    static void product() {
        int p1 = x * y * z;
        System.out.println(p1);
    }

    public static void main(String[] args) {
        x = 5; y = 2; z = 10;
        product(); // Output: 100

        Apple ob1 = new Apple();
        ob1.a = 2; ob1.b = 3; ob1.c = 4;

        Apple ob2 = new Apple();
        ob2.a = 20; ob2.b = 30; ob2.c = 40;

        Apple ob3 = new Apple();
        ob3.a = 200; ob3.b = 300; ob3.c = 400;

        ob1.sum(); // Output: 9 17
        ob2.sum(); // Output: 90 17
        ob3.sum(); // Output: 900 17
    }
}`,
          output: `100
9 17
90 17
900 17`,
        },
        {
          heading: 'Visual Memory Map (MetaSpace vs Heap)',
          codeTitle: 'How JVM Stores Static vs Non-Static Members',
          code: `+-------------------------+      +------------------------------------+
| Class Memory / MetaSpace|      |            Heap Memory             |
+-------------------------+      +------------------------------------+
|  x = 5, y = 2, z = 10   |      | ob1 ---> [ a=2,   b=3,   c=4   ]   |
|  product()              |      | ob2 ---> [ a=20,  b=30,  c=40  ]   |
|  main()                 |      | ob3 ---> [ a=200, b=300, c=400 ]   |
+-------------------------+      +------------------------------------+
  (1 shared copy for all)         (3 objects = 3 distinct copies of a,b,c)`,
        },
        {
          heading: 'Calling & Accessing Rules (Must-Know for Exams)',
          steps: [
            'Non-static to Non-static: A non-static method can directly access non-static variables and call other non-static methods of the same class (no new object required — both share the same "this" context).',
            'Anywhere to Static: Static members can be accessed directly from BOTH static and non-static methods.',
            'Static to Non-static: A static method (such as main()) CANNOT directly access instance variables or non-static methods. You MUST create/use an object reference (e.g., ob1.sum()).',
          ],
          callout: {
            type: 'warning',
            title: 'Bad Practice Alert',
            text: 'Java allows accessing static variables via an object (e.g., ob1.x), but it is considered bad practice and misleading because x is shared by the entire class. Always access static members directly inside the class or via ClassName.variableName.',
          },
        },
        {
          heading: 'Variable Shadowing (Local vs Class-Level Variables)',
          paragraphs: [
            'Variable shadowing occurs when a local variable (or parameter) declared inside a method has the exact same name as a class-level variable (instance or static). Inside that method, the local variable takes precedence and hides the class-level variable.',
          ],
          bullets: [
            'Use this.variableName to access a shadowed instance (non-static) variable.',
            'Use ClassName.variableName to access a shadowed static (class) variable.',
          ],
          codeTitle: 'Resolving Variable Shadowing (Class Apple)',
          code: `class Apple {
    int x = 10;         // Instance variable
    static int y = 10;  // Class (static) variable

    void display() {
        int x = 20; // Local variable shadows instance variable x
        int y = 20; // Local variable shadows static variable y

        System.out.println(x);        // 20 (local)
        System.out.println(y);        // 20 (local)
        System.out.println(this.x);   // 10 (instance variable)
        System.out.println(Apple.y);  // 10 (class/static variable)
    }

    public static void main(String[] args) {
        Apple ob = new Apple();
        ob.display();
    }
}`,
          output: `20
20
10
10`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: RETURN TYPES, VOID, PROMOTION, NESTED CALLS & RECURSION
    // =========================================================================
    {
      id: 'c10-functions-return-types',
      title: '2. Return Types, void, Type Promotion, Nested Calls & Recursion',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'Understanding Return Types',
          paragraphs: [
            'The return type specifies the data type of the value that a method sends back to its caller using the return keyword. A method can return either nothing (void) or any valid built-in or user-defined data type.',
          ],
          table: {
            headers: ['Category', 'Allowed Types', 'Meaning'],
            rows: [
              ['Non-Returning', 'void', 'Performs an action (e.g., printing or updating fields) without returning any value.'],
              ['Primitive Returning', 'byte, short, char, int, long, float, double, boolean', 'Returns a single primitive value to the caller.'],
              ['Non-Primitive Returning', 'String, arrays (int[], String[]), user-defined Class, enum', 'Returns a reference to an object or array.'],
            ],
          },
          bullets: [
            'Single Return Value Rule: A function can return at most ONE value per call (though that single value can be an array or object holding multiple items).',
            'Multiple Return Statements Rule: A function MAY contain multiple return statements (e.g., inside if / else branches), but only ONE return statement executes during any single call.',
            'Unreachable Code Rule: Executing return immediately terminates the function and sends control back to the caller. Placing any statement directly after an unconditional return causes a compile-time "unreachable statement" error.',
          ],
        },
        {
          heading: 'Return Type Compatibility & Type Promotion',
          paragraphs: [
            'The declared return type must match the returned expression’s data type — OR be wider/larger than it (implicit widening conversion). Returning a wider type from a narrower return type causes a compile-time error unless explicitly type-cast.',
          ],
          codeTitle: 'Valid vs Invalid Return Type Conversions',
          code: `// 1. Exact match -> VALID
int sum1(int a, int b) {
    int s = a + b;
    return s;
}

// 2. Wider return type (int promoted automatically to double / float) -> VALID
double sum2(int a, int b) {
    int s = a + b;
    return s; // Implicitly converts int to double
}

// 3. Narrower return type without cast -> COMPILE-TIME ERROR
// int sum3(double a, double b) {
//     double s = a + b;
//     return s; // Error: possible lossy conversion from double to int
// }

// 4. Narrower return type WITH explicit casting -> VALID (fractional part lost)
int sum4(double a, double b) {
    double s = a + b;
    return (int) s;
}`,
        },
        {
          heading: 'Side-by-Side: Non-Returning (void) vs Returning (int) Factorial',
          codeTitle: 'Comparing void factorial() vs int factorial()',
          code: `import java.util.Scanner;

class FactorialDemo {
    int n;

    void input() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a number: ");
        n = sc.nextInt();
    }

    // Example 1: void function (prints directly, returns nothing)
    void printFactorial() {
        int p = 1;
        for (int i = 1; i <= n; i++) p *= i;
        System.out.println("Factorial = " + p);
    }

    // Example 2: returning function with multiple return statements
    int getFactorial() {
        if (n == 0) {
            return 1;
        } else {
            int p = 1;
            for (int i = 1; i <= n; i++) p *= i;
            return p;
        }
    }

    public static void main(String[] args) {
        FactorialDemo obj = new FactorialDemo();
        obj.input();
        obj.printFactorial();          // Simply executes
        int k = obj.getFactorial();    // Returned value stored in k
        System.out.println("Returned Factorial = " + k);
    }
}`,
        },
        {
          heading: 'Calling One Function Inside Another, Nested Calls & Recursion',
          bullets: [
            'Helper Function Calls: If function A() is called inside function B(), calling B() automatically executes A() as well. Within the same class, one non-static method can call another directly without creating a second object.',
            'Nested Function Call: Passing the return value of one method call directly as the argument to another method call — e.g., obj.square(obj.square(2)). The innermost call evaluates first.',
            'Recursion: A process where a function calls itself directly or indirectly. Like a loop, it requires a base condition to stop.',
          ],
          codeTitle: 'Nested Calls & Helper Function Example (nCr Combination)',
          code: `import java.util.Scanner;

class Equation {
    int square(int x) {
        return x * x;
    }

    // Multiple return statements (only one executes)
    int checkEven(int n) {
        if (n % 2 == 0) return 1;
        else return 0;
    }

    int fact(int n) {
        int f = 1;
        for (int i = 1; i <= n; i++) f *= i;
        return f;
    }

    // Calls fact() directly inside printResults()
    void printResults(int r, int n) {
        double s = (double) fact(n) / (fact(r) * fact(n - r));
        System.out.println("nCr = " + s);
    }

    public static void main(String[] args) {
        Equation obj = new Equation();

        // Nested function call
        System.out.println(obj.square(2));             // 4
        System.out.println(obj.square(obj.square(2))); // square(4) -> 16

        // Computing 5C2 = 10.0
        obj.printResults(2, 5);
    }
}`,
          output: `4
16
nCr = 10.0`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: PARAMETERS, CALL BY VALUE/REFERENCE & PURE/IMPURE FUNCTIONS
    // =========================================================================
    {
      id: 'c10-functions-parameters-call-pure',
      title: '3. Formal vs Actual Parameters, Call by Value/Reference & Pure/Impure',
      readTime: '8 min read',
      blocks: [
        {
          heading: 'Parameterized vs Non-Parameterized Functions',
          bullets: [
            'Non-Parameterized Function: Takes no arguments in its parentheses — e.g., void greet() { System.out.println("Hello"); }.',
            'Parameterized Function: Accepts input values inside parentheses so the same logic works on different data — e.g., void sum(int a, int b).',
          ],
          heading2: 'Formal vs Actual Parameters',
          table: {
            headers: ['Basis', 'Formal Parameters', 'Actual Parameters (Arguments)'],
            rows: [
              ['Where Found', 'In the function header / definition.', 'In the function call statement.'],
              ['Role', 'Act as local placeholder variables receiving incoming values.', 'Real values, variables, or expressions passed into the function.'],
              ['Syntax Rule', 'Must specify data types for every parameter (e.g., int a, int b).', 'Do NOT include data types (e.g., obj.sum(5, k)).'],
              ['Example', 'void show(int a) -> "a" is formal.', 'obj.show(10); or obj.show(k); -> "10" and "k" are actual.'],
            ],
          },
        },
        {
          heading: 'Call by Value vs Call by Reference',
          table: {
            headers: ['Feature', 'Call by Value (Pass by Value)', 'Call by Reference (Pass by Reference)'],
            rows: [
              ['What is Passed?', 'A copy of the actual parameter’s value.', 'The memory reference (address) of the actual object/array.'],
              ['Effect of Changes', 'Changes made to formal parameters inside the method do NOT affect the actual parameters.', 'Changes made to object fields or array elements inside the method REFLECT on the original object/array.'],
              ['Data Types in Java', 'Used for ALL primitive types (byte, short, char, int, long, float, double, boolean).', 'Used for non-primitive reference types (Objects and Arrays).'],
              ['Purity Tendency', 'Usually associated with Pure Functions.', 'Usually associated with Impure Functions when object state is modified.'],
            ],
          },
          codeTitle: 'Call by Value vs Call by Reference in Java',
          code: `class CallDemo {
    int a;

    // 1. Call by Value (primitive int) — Pure function
    void tryModifyPrimitive(int x) {
        x = x + 100; // Only modifies local copy x
    }

    // 2. Call by Reference (object passed as parameter) — Impure function
    void changeObject(CallDemo obj) {
        obj.a = 50;  // Modifies the original object's field in Heap!
    }

    public static void main(String[] args) {
        CallDemo ob = new CallDemo();

        // Testing Call by Value
        int num = 10;
        ob.tryModifyPrimitive(num);
        System.out.println("After Call by Value, num = " + num); // Still 10

        // Testing Call by Reference
        ob.a = 10;
        System.out.println("Before Call by Reference, ob.a = " + ob.a); // 10
        ob.changeObject(ob);
        System.out.println("After Call by Reference, ob.a = " + ob.a);  // 50
    }
}`,
          output: `After Call by Value, num = 10
Before Call by Reference, ob.a = 10
After Call by Reference, ob.a = 50`,
          callout: {
            type: 'tip',
            title: 'Important ICSE Rule',
            text: 'Java does NOT support Call by Reference for primitive data types, but supports passing object references (and arrays) so methods can modify the state of the passed object.',
          },
        },
        {
          heading: 'Pure Functions vs Impure Functions',
          table: {
            headers: ['Basis', 'Pure Function', 'Impure Function'],
            rows: [
              ['Object State', 'Does NOT modify the state (instance variables) of the object.', 'Modifies the state (instance variables) of the object or causes side effects.'],
              ['Output Predictability', 'Depends only on its input parameters and local variables; always returns the same output for the same input.', 'Behavior/output may change across calls because it mutates shared state.'],
              ['Example', 'int square(int x) { return x * x; }', 'void change(Program obj) { obj.a = 50; }  or  void increment() { count++; }'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: METHOD SIGNATURE, PROTOTYPE & FUNCTION OVERLOADING
    // =========================================================================
    {
      id: 'c10-functions-overloading-signature',
      title: '4. Method Prototype, Method Signature & Function Overloading',
      readTime: '7 min read',
      blocks: [
        {
          heading: 'Method Header (Prototype) vs Method Signature',
          paragraphs: [
            'Students often confuse Function Prototype (Header) with Method Signature in 1-mark and 2-mark ICSE questions. Know the exact difference:',
          ],
          bullets: [
            'Method Prototype / Header: The complete first line of a function — includes return type, function name, and parameter list with variable names (e.g., double product(int a, double b, char ch)).',
            'Method Signature: ONLY the method name + parameter list (parameter data types and their order). It does NOT include the return type, access specifier, or static keyword.',
          ],
          table: {
            headers: ['Method Header (Prototype)', 'Method Signature'],
            rows: [
              ['public void print(int a)', 'print(int)'],
              ['public void print(double b)', 'print(double)'],
              ['public void print(int a, int b)', 'print(int, int)'],
              ['double product(int a, double b, char ch)', 'product(int, double, char)'],
              ['int sum(int a, char ch, float f)', 'sum(int, char, float)'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Quick Prototype Practice (Board Format)',
            text: 'Q: Write prototype of a function "hello" that takes an integer and returns a character -> char hello(int a). Q: Takes a String and char and returns int -> int check(String s, char ch). Q: Takes a char and an int and returns a String -> String display(char ch, int n).',
          },
        },
        {
          heading: 'Function Overloading (Compile-Time Polymorphism)',
          paragraphs: [
            'Function Overloading (Method Overloading) allows a class to define multiple methods with the exact same name as long as their parameter lists (method signatures) are different. It implements Compile-Time Polymorphism (Static Binding) because the Java compiler decides which version to call at compile time.',
          ],
          steps: [
            'Different NUMBER of parameters: sum(int a) vs sum(int a, int b)',
            'Different DATA TYPES of parameters: sum(int a, int b) vs sum(int a, double b)',
            'Different ORDER of parameter types: sum(int a, double b) vs sum(double b, int a)',
          ],
          callout: {
            type: 'warning',
            title: 'Return Type Alone CANNOT Overload a Method!',
            text: 'Having "void area(int a)" and "int area(int n)" in the same class causes a COMPILE-TIME ERROR ("method area(int) is already defined") because both have the identical signature area(int). Changing parameter names (a vs n) or return type (void vs int) does NOT overload a method. Fix it by changing the parameter count or data type (e.g., int area(double n)).',
          },
          codeTitle: 'Function Overloading Example (Class Apple)',
          code: `class Apple {
    void sum(int a) {
        System.out.println(a + 5);
    }

    void sum(int a, int b) {
        System.out.println(a + b);
    }

    void sum(int a, double b) {
        System.out.println(a + b);
    }

    void sum(double b, int a) {
        System.out.println(a + b);
    }

    public static void main(String[] args) {
        Apple obj = new Apple();
        obj.sum(10);          // Calls sum(int)         -> 15
        obj.sum(10, 15);      // Calls sum(int, int)    -> 25
        obj.sum(15, 12.5);    // Calls sum(int, double) -> 27.5
        obj.sum(10.5, 10);    // Calls sum(double, int) -> 20.5
    }
}`,
          output: `15
25
27.5
20.5`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: THEORY Q&A, FILL-IN-THE-BLANKS & 20 PRACTICE MCQS
    // =========================================================================
    {
      id: 'c10-functions-theory-mcqs',
      title: '5. Theory Q&A, Fill-in-the-Blanks & 20 Practice MCQs',
      readTime: '15 min read',
      blocks: [
        {
          heading: 'Part A: Complete Theory Q&A (All 20 Exam Questions)',
          qa: [
            {
              question: '1. What is function header and function body?',
              answer: 'Function header (prototype) is the first line containing return type, function name, and parameters (e.g., int add(int a, int b)). Function body is the block of statements inside { } defining what the function does.',
            },
            {
              question: '2. Do non-static members of a class belong to the class or to the object of that class?',
              answer: 'They belong to the object (instance) of the class. Each object created with new gets its own separate copy of all non-static members in Heap Memory.',
            },
            {
              question: '3. What is return type? What does void mean?',
              answer: 'Return type defines the type of value a function sends back to the caller. Writing void means the function performs its task and does not return any value.',
            },
            {
              question: '4. Distinguish between Formal Parameters and Actual Parameters.',
              answer: 'Formal parameters are declared in the function header/definition (e.g., int x in void show(int x)) and act as placeholders. Actual parameters are the values or variables passed in the function call (e.g., 5 in ob.show(5)).',
            },
            {
              question: '5. Distinguish between Call by Value and Call by Reference.',
              answer: 'In Call by Value, a copy of the actual parameter is passed (primitives), so changes to formal parameters do not affect actual parameters. In Call by Reference, the memory reference is passed (objects/arrays), so changes to object fields inside the method reflect on the original object.',
            },
            {
              question: '6. Give one example each of a parameterized and a non-parameterized function.',
              answer: 'Parameterized: void greet(String name) { System.out.println("Hello " + name); }   |   Non-parameterized: void greet() { System.out.println("Hello"); }',
            },
            {
              question: '7. What is method signature? Explain with an example.',
              answer: 'Method signature is the combination of the method name and its parameter list (data types and order of parameters). Example: For void print(String name, int n), the signature is print(String, int).',
            },
            {
              question: '8. Distinguish between Pure and Impure functions.',
              answer: 'A Pure function depends only on its inputs, returns the same output for the same input, and does NOT modify the object’s state. An Impure function modifies the object’s state (instance variables) or produces side effects.',
            },
            {
              question: '9. What is the state and behaviour of a class/object?',
              answer: 'State is represented by the data members (instance variables and their current values). Behaviour is represented by the member methods (functions) defining what the object can do.',
            },
            {
              question: '10. What is recursion? What is a nested function call?',
              answer: 'Recursion is when a function calls itself directly or indirectly. A nested function call is when one function call is passed as an argument inside another function call, e.g., System.out.println(square(add(2, 3))).',
            },
            {
              question: '11. How many values can a function return, and how many return statements can it contain?',
              answer: 'A function can return ONLY ONE value per call (though it may be an array/object). It can contain MULTIPLE return statements (e.g., inside if-else branches), but only one executes per call.',
            },
            {
              question: '12. Can we return an int value from a function whose return type is float?',
              answer: 'Yes. Because float is wider than int, Java automatically performs implicit type promotion (widening conversion) from int to float.',
            },
            {
              question: '13. Can we call a non-static function inside another non-static function of the same class without creating a new object?',
              answer: 'Yes, directly, because both belong to the same object context ("this").',
            },
            {
              question: '14. Is it possible to pass an object as a parameter? How are static and non-static members different?',
              answer: 'Yes, objects can be passed as parameters (Call by Reference). Static members belong to the class (one shared copy in MetaSpace, accessible from static and non-static methods), whereas non-static members belong to objects (separate copy per object in Heap, require an object to access from static methods).',
            },
            {
              question: '15. Which OOP principle implements function overloading, and how do we implement polymorphism in a class?',
              answer: 'Polymorphism implements function overloading. In Java, polymorphism is implemented via Method Overloading (compile-time polymorphism) and Method Overriding (run-time polymorphism).',
            },
          ],
        },
        {
          heading: 'Part B: Fill in the Blanks (From Exam on Functions)',
          qa: [
            {
              question: '1. The variables used to receive the values in a function header are known as _______________.',
              answer: 'Formal parameters.',
            },
            {
              question: '2. The entire function body is enclosed under ____________ brackets.',
              answer: 'Curly brackets { }.',
            },
            {
              question: '3. A ______________ function performs some actions without returning any output.',
              answer: 'void (non-returning) function.',
            },
            {
              question: '4. A function contains a _______ and a _______.',
              answer: 'Function header (prototype) and function body.',
            },
            {
              question: '5. A function that is called by itself in its body is known as a ____________ function.',
              answer: 'Recursive function.',
            },
            {
              question: '6. The process of calling a function such that changes in formal arguments reflect on actual parameters is known as _______________.',
              answer: 'Call by reference (Pass by reference).',
            },
            {
              question: '7. A line indicating the function name, return type, and function arguments is known as the function _______________.',
              answer: 'Prototype (or function header).',
            },
            {
              question: '8. Write down the main() method that calls: int square(int a) { return (a * a); }',
              answer: 'Create an object of the class, invoke square() with an integer argument, and store or print the returned value:',
              code: `public static void main(String[] args) {
    Program obj = new Program();
    int result = obj.square(5);
    System.out.println("Square = " + result);
}`,
            },
          ],
        },
        {
          heading: 'Part C: 20 Practice MCQs (From Homework & Test on User-Defined Functions)',
          qa: [
            {
              question: 'MCQ 1. What is an instance variable in Java?\nA) Declared with static   B) Declared inside a method   C) Declared at class level without static   D) Accessible only by static functions',
              answer: 'C) A variable declared at the class level without static.',
            },
            {
              question: 'MCQ 2. Static class-level variables of a class are called:\nA) Instance variables   B) Class variables   C) Local variables   D) None',
              answer: 'B) Class variables.',
            },
            {
              question: 'MCQ 3. How many copies of a class (static) variable exist in memory?\nA) One per object   B) One per method   C) Only one for the entire class   D) One per function call',
              answer: 'C) Only one for the entire class (stored in Class Memory / MetaSpace).',
            },
            {
              question: 'MCQ 4. How many copies of an instance variable exist in memory?\nA) One per object   B) One per method   C) Only one for the entire class   D) One per function call',
              answer: 'A) One per object.',
            },
            {
              question: 'MCQ 5. Where are objects stored when created using new in Java?\nA) Stack memory   B) Heap memory   C) Method Area   D) Register memory',
              answer: 'B) Heap memory.',
            },
            {
              question: 'MCQ 6. What does the new keyword do in Java?\nA) Creates an instance of a class and dynamically allocates memory on the heap   B) Declares a new variable   C) Makes a variable static   D) Converts local to global variable',
              answer: 'A) Creates an instance of a class and dynamically allocates memory on the heap (Dynamic Memory Allocation).',
            },
            {
              question: 'MCQ 7. In "Program ob = new Program();", what is ob?\nA) An object   B) A reference variable   C) A constructor   D) A primitive variable',
              answer: 'B) A reference variable (it stores the memory address pointing to the object in Heap).',
            },
            {
              question: 'MCQ 8. Variables declared inside a function are:\nA) Instance variables   B) Class variables   C) Local variables   D) None',
              answer: 'C) Local variables — created inside methods and exist only during method execution.',
            },
            {
              question: 'MCQ 9. Which rule is TRUE for accessing members in Java?\nA) Non-static members can be accessed directly from a static function   B) Static members can only be accessed through an object   C) Static members can be accessed from anywhere in the class   D) Local variables can be accessed outside their method using this',
              answer: 'C) Static members can be accessed directly from anywhere (both static and non-static functions).',
            },
            {
              question: 'MCQ 10. Which of the following is considered a bad practice in Java?\nA) Accessing static variables using class name   B) Accessing instance variables using this   C) Accessing static variables using an object   D) Using local variables inside a method',
              answer: 'C) Accessing static variables using an object (use the class name instead).',
            },
            {
              question: 'MCQ 11. What is variable shadowing in Java?\nA) Static variable accessed via object   B) A local variable having the same name as a class-level variable   C) Class variable hidden by child class   D) Instance variable declared final',
              answer: 'B) When a local variable has the same name as a class-level (instance or static) variable.',
            },
            {
              question: 'MCQ 12. How do we access an instance variable that is shadowed by a local variable?\nA) this.variableName   B) ClassName.variableName   C) super.variableName   D) static.variableName',
              answer: 'A) Using this.variableName (and ClassName.variableName for a shadowed static variable).',
            },
            {
              question: 'MCQ 13. If no access specifier is used with a member, "default" is applied. It provides access within:\nA) Its class only   B) Its package   C) Its function only   D) Same as public',
              answer: 'B) Its package (package-private access).',
            },
            {
              question: 'MCQ 14. Passing an object reference as an actual parameter is known as:\nA) Call by Value   B) Call by Reference   C) Call by Name   D) Call by Object',
              answer: 'B) Call by Reference.',
            },
            {
              question: 'MCQ 15. Parameters used in a function declaration (header) are known as:\nA) Instance variables   B) Formal Parameters   C) Actual Parameters   D) None',
              answer: 'B) Formal Parameters.',
            },
            {
              question: 'MCQ 16. Defining multiple functions with the same name but different parameter lists is known as:\nA) Function Overloading   B) Function Overriding   C) Function Redefining   D) Compilation Error',
              answer: 'A) Function Overloading.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: FIND OUTPUT, PROTOTYPES & FIND ERRORS (SOLVED SNIPPETS)
    // =========================================================================
    {
      id: 'c10-functions-output-errors',
      title: '6. Find Output, Prototypes & Find Errors (Solved Snippets)',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'Snippet 1: Prototype & Signature Drills',
          qa: [
            {
              question: 'a) Write prototype of a function that takes an integer and a double value and returns a character.',
              answer: 'char compute(int a, double b)',
            },
            {
              question: 'b) Write prototype of a function that takes a char and an int and returns a String.',
              answer: 'String convert(char ch, int n)',
            },
            {
              question: 'c) Write prototype of a function that takes a String and a char and returns an integer.',
              answer: 'int count(String s, char ch)',
            },
            {
              question: 'd) Write the method signature of: double product(int a, double b, char ch)',
              answer: 'product(int, double, char)',
            },
            {
              question: 'e) Write the method signature of: int sum(int a, char ch, float f)',
              answer: 'sum(int, char, float)',
            },
          ],
        },
        {
          heading: 'Snippet 2: Validating Function Overloading (SAQ 2 — Test on Functions)',
          codeTitle: 'Check Overloading Validity',
          code: `void area(int a)
void area(int a, int b)
int area(int n)`,
          qa: [
            {
              question: 'Is overloading done correctly? If not, explain why and how to fix it.',
              answer: 'NO. "void area(int a)" and "int area(int n)" have the exact same method signature area(int). Java does NOT consider return type or parameter names for overloading, so this causes a compile-time error ("method area(int) is already defined").\nFix: Change the parameter data type or count of the third method — e.g., int area(double r) or int area(int a, int b, int c).',
            },
          ],
        },
        {
          heading: 'Snippet 3: Swapping Instance Fields Across Two Objects (SAQ 7)',
          codeTitle: 'Find Output',
          code: `class Program {
    int a;

    public static void main(String args[]) {
        Program ob1 = new Program();
        ob1.a = 10;
        Program ob2 = new Program();
        ob2.a = 20;

        int k = ob1.a;
        ob1.a = ob2.a;
        ob2.a = k;

        System.out.println("Value 1= " + ob1.a);
        System.out.println("Value 2= " + ob2.a);
    }
}`,
          qa: [
            {
              question: 'What is the output of Snippet 3?',
              answer: 'ob1 and ob2 are two separate objects with distinct copies of a. Swapping ob1.a and ob2.a using temporary variable k exchanges 10 and 20:',
              code: `Value 1= 20
Value 2= 10`,
            },
          ],
        },
        {
          heading: 'Snippet 4: Two Reference Variables Pointing to Same Object (SAQ 8)',
          codeTitle: 'Find Output',
          code: `class Program {
    int a;

    public static void main(String args[]) {
        Program ob1 = new Program();
        ob1.a = 10;
        Program ob2 = ob1;
        System.out.println(ob1.a == ob2.a);
    }
}`,
          qa: [
            {
              question: 'What is the output of Snippet 4? What if we added ob2.a = 99; before printing ob1.a?',
              answer: 'Output is true. Because "Program ob2 = ob1;" copies the reference (not the object), BOTH ob1 and ob2 point to the exact same object in Heap Memory. If you changed ob2.a = 99;, then ob1.a would also become 99!',
              code: `true`,
            },
          ],
        },
        {
          heading: 'Snippet 5: Returning Method Call (SAQ 9)',
          codeTitle: 'Find Output',
          code: `class Program {
    int show(int a, int b) {
        int s = a + b;
        return s;
    }

    public static void main(String args[]) {
        Program obj = new Program();
        int s = obj.show(2, 3);
        System.out.println(s);
    }
}`,
          qa: [
            {
              question: 'What is the output of Snippet 5?',
              answer: 'obj.show(2, 3) computes 2 + 3 = 5 and returns 5 into main()’s local variable s, printing 5.',
              code: `5`,
            },
          ],
        },
        {
          heading: 'Snippet 6: Three Hidden Compile-Time Errors (SAQ 10 — Test on Functions)',
          codeTitle: 'Find ALL Errors and Fix Them',
          code: `class Program {
    int product(int a, float b) {
        int p = a * b;
        return p;
        System.out.println(p);
    }

    public static void main(String args[]) {
        Program ob = new Program();
        System.out.println(ob.product(4, 5.5));
    }
}`,
          qa: [
            {
              question: 'Identify all 3 compile-time errors in Snippet 6 and show the corrected code.',
              answer: 'There are 3 compile-time errors:\n1) Lossy conversion: "a * b" is int * float = float, which cannot be assigned to int p without explicit casting (or changing p and return type to float/double).\n2) Unreachable statement: "System.out.println(p);" appears AFTER "return p;", so it can never execute.\n3) Double passed to float parameter: "5.5" is a double literal by default in Java, so ob.product(4, 5.5) fails for float b unless written as 5.5f (or changing parameter b to double).',
              code: `class Program {
    double product(int a, double b) {
        double p = a * b;
        System.out.println(p);
        return p;
    }

    public static void main(String args[]) {
        Program ob = new Program();
        System.out.println(ob.product(4, 5.5)); // Prints 22.0 twice
    }
}`,
            },
          ],
        },
        {
          heading: 'Snippet 7: Case-Sensitivity in Method Calls (From Find Errors Sheet)',
          codeTitle: 'Find & Fix the Error',
          code: `public class Test {
    public static void main(String args[]) {
        printMessage();
    }

    public static void PrintMessage() {
        System.out.println("Hello!");
    }
}`,
          qa: [
            {
              question: 'Identify the error type and fix it.',
              answer: 'Compilation (Syntax) Error: Java is case-sensitive. main() calls printMessage() with a lowercase "p", while the method is defined as PrintMessage() with an uppercase "P". Fix: Match the exact casing in both places.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: BOARD-STYLE PROGRAMMING BANK (CLASS DESIGN & OVERLOADING)
    // =========================================================================
    {
      id: 'c10-functions-programming-bank',
      title: '7. Complete Programming Bank (Class Design, Overloading & Exam Programs)',
      readTime: '22 min read',
      blocks: [
        // --- HOMEWORK + DEFINE A CLASS AS FOLLOWS ---
        {
          heading: 'Group A: Core Class Design Programs (Greater, Bill, Interest, WaterBill)',
          bullets: [
            'Program 1 (Greater — Homework): Instance variables x, y, z; method greater() assigns the larger of x and y to z; initialize x & y in main(), invoke greater(), and print z.',
            'Program 2 (Bill): String cname, int units, double amount. accept(), calculate() [0–100: Rs.5/u, 101–300: Rs.7/u, >300: Rs.10/u], display(), and main().',
            'Program 3 (Interest): int p, t, r; double amt. input(), compute() using amt = p * Math.pow(1 + r / 100.0, t), show(), and main().',
            'Program 4 (WaterBill): String cname, int waterUsage, double amount. accept(), calculate() [Rate per 100 liters — 0–50: Rs.2, 51–200: Rs.3, >200: Rs.5], display(), and main().',
          ],
          qa: [
            {
              question: 'Show Solutions: Greater & Interest',
              answer: 'In Interest, cast r / 100.0 to double so integer division does not turn r / 100 into 0.',
              code: `// 1. Greater (Homework)
class Greater {
    int x, y, z;

    void greater() {
        z = (x > y) ? x : y;
    }

    public static void main(String[] args) {
        Greater ob = new Greater();
        ob.x = 45;
        ob.y = 78;
        ob.greater();
        System.out.println("Greater value z = " + ob.z);
    }
}

// 2. Interest
import java.util.Scanner;
class Interest {
    int p, t, r;
    double amt;

    void input() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter P, R, T: ");
        p = sc.nextInt(); r = sc.nextInt(); t = sc.nextInt();
    }

    void compute() {
        amt = p * Math.pow(1 + (r / 100.0), t);
    }

    void show() {
        System.out.println("Total Amount = Rs. " + amt);
    }

    public static void main(String[] args) {
        Interest ob = new Interest();
        ob.input();
        ob.compute();
        ob.show();
    }
}`,
            },
            {
              question: 'Show Solutions: Bill & WaterBill (Slab Tariff Programs)',
              answer: 'Use progressive slab billing (first 100, next 200, above 300) for standard ICSE tariff questions.',
              code: `import java.util.Scanner;

class Bill {
    String cname;
    int units;
    double amount;

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Consumer Name: "); cname = sc.nextLine();
        System.out.print("Units Consumed: "); units = sc.nextInt();
    }

    void calculate() {
        if (units <= 100) amount = units * 5.0;
        else if (units <= 300) amount = 100 * 5.0 + (units - 100) * 7.0;
        else amount = 100 * 5.0 + 200 * 7.0 + (units - 300) * 10.0;
    }

    void display() {
        System.out.println("Consumer: " + cname + " | Bill Amount: Rs. " + amount);
    }

    public static void main(String[] args) {
        Bill ob = new Bill();
        ob.accept(); ob.calculate(); ob.display();
    }
}

class WaterBill {
    String cname;
    int waterUsage; // in units of 100 liters
    double amount;

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Consumer Name: "); cname = sc.nextLine();
        System.out.print("Water Usage (per 100 liters): "); waterUsage = sc.nextInt();
    }

    void calculate() {
        if (waterUsage <= 50) amount = waterUsage * 2.0;
        else if (waterUsage <= 200) amount = 50 * 2.0 + (waterUsage - 50) * 3.0;
        else amount = 50 * 2.0 + 150 * 3.0 + (waterUsage - 200) * 5.0;
    }

    void display() {
        System.out.println("Consumer: " + cname + " | Water Bill: Rs. " + amount);
    }

    public static void main(String[] args) {
        WaterBill ob = new WaterBill();
        ob.accept(); ob.calculate(); ob.display();
    }
}`,
            },
          ],
        },

        // --- TEST ON USER DEFINED FUNCTIONS: FARE + OVERLOADED LOOP + PRONIC ---
        {
          heading: 'Group B: Fare (Normal vs Premium + 5% GST) & Telephone Bill with VDT',
          paragraphs: [
            'From Test on User-Defined Functions & Exam on Functions — two classic 15-mark ICSE slab-billing questions.',
          ],
          table: {
            headers: ['Fare Distance Slab', 'Normal Vehicle (\'N\')', 'Premium Vehicle (\'P\')'],
            rows: [
              ['Up to 10 KM', 'Rs. 12.5 / KM', 'Rs. 22.5 / KM'],
              ['Next 15 KM (11 to 25 KM)', 'Rs. 15.5 / KM', 'Rs. 30.0 / KM'],
              ['Above 25 KM', 'Rs. 20.0 / KM', 'Rs. 35.0 / KM'],
              ['Tax', '+ 5% GST on final bill', '+ 5% GST on final bill'],
            ],
          },
          qa: [
            {
              question: 'Show Complete Solution for Fare (with 5% GST)',
              answer: 'Handles both uppercase and lowercase vehicle type inputs via Character.toUpperCase().',
              code: `import java.util.Scanner;

class Fare {
    int distance;
    double amount;
    char vehicle_type;

    void accept() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter distance (KM): ");
        distance = sc.nextInt();
        System.out.print("Vehicle Type ('N' Normal / 'P' Premium): ");
        vehicle_type = Character.toUpperCase(sc.next().charAt(0));
    }

    void compute() {
        if (vehicle_type == 'N') {
            if (distance <= 10) amount = distance * 12.5;
            else if (distance <= 25) amount = 10 * 12.5 + (distance - 10) * 15.5;
            else amount = 10 * 12.5 + 15 * 15.5 + (distance - 25) * 20.0;
        } else if (vehicle_type == 'P') {
            if (distance <= 10) amount = distance * 22.5;
            else if (distance <= 25) amount = 10 * 22.5 + (distance - 10) * 30.0;
            else amount = 10 * 22.5 + 15 * 30.0 + (distance - 25) * 35.0;
        } else {
            System.out.println("Invalid Vehicle Type");
            return;
        }
        amount = amount + (0.05 * amount); // Add 5% GST
    }

    void show() {
        System.out.println("Total Fare (incl. 5% GST): Rs. " + amount);
    }

    public static void main(String[] args) {
        Fare ob = new Fare();
        ob.accept(); ob.compute(); ob.show();
    }
}`,
            },
            {
              question: 'Show Solution + Variable Description Table (VDT) for TelephoneBill (Exam on Function Q3)',
              answer: 'Slabs: Up to 100 mins @ Rs. 1.25/min, Next 100 mins @ Rs. 1.50/min, Above 200 mins @ Rs. 2.00/min + Rs. 100 surcharge if minutes > 200.\nVDT: name (String - customer name), bno (int - bill number), minutes (int - usage minutes), bill (double - final bill amount).',
              code: `import java.util.Scanner;

class TelephoneBill {
    String name;
    int bno, minutes;
    double bill;

    void input() {
        Scanner sc = new Scanner(System.in);
        System.out.print("Customer Name: "); name = sc.nextLine();
        System.out.print("Bill Number: "); bno = sc.nextInt();
        System.out.print("Minutes Used: "); minutes = sc.nextInt();
    }

    void calculate() {
        if (minutes <= 100) {
            bill = minutes * 1.25;
        } else if (minutes <= 200) {
            bill = 100 * 1.25 + (minutes - 100) * 1.50;
        } else {
            bill = 100 * 1.25 + 100 * 1.50 + (minutes - 200) * 2.00 + 100.0; // + Rs.100 surcharge
        }
    }

    void display() {
        System.out.println("Bill No: " + bno + " | Name: " + name + " | Payable: Rs. " + bill);
    }

    public static void main(String[] args) {
        TelephoneBill ob = new TelephoneBill();
        ob.input(); ob.calculate(); ob.display();
    }
}`,
            },
          ],
        },

        // --- NUMBER LOGIC METHODS (ARMSTRONG, PRIME PALINDROME, PRONIC, FACTORIAL SERIES) ---
        {
          heading: 'Group C: Returning Number-Logic Methods (Armstrong, Prime Palindrome, Pronic, Factorial Series)',
          bullets: [
            '1. int checkArmstrong(int num): Returns 1 if sum of cubes of digits equals num (e.g., 153 = 1³+5³+3³), else 0.',
            '2. int primeCheck(int num) & int fact(int n): Compute S = 1/2! + 1/4! + 1/6! + ... + 1/10! in main() using fact().',
            '3. Prime Palindromes in [a, b]: Use boolean isPrime(int) and int isPalindrome(int) to print all numbers like 151 between a and b.',
            '4. Sum of Pronic Numbers in [a, b]: int pronic(int n) returns 1 if n = k*(k+1) (e.g., 12 = 3*4) else -1; void sumOfPronics(int a, int b) sums all pronic numbers in range.',
          ],
          qa: [
            {
              question: 'Show Solutions: checkArmstrong() & Factorial Series (1/2! + 1/4! + ... + 1/10!)',
              answer: 'Notice 1.0 / ob.fact(i) avoids integer division returning 0.',
              code: `import java.util.Scanner;

class NumberMethods {
    int checkArmstrong(int num) {
        int temp = num, sum = 0;
        while (temp > 0) {
            int d = temp % 10;
            sum += d * d * d;
            temp /= 10;
        }
        return (sum == num) ? 1 : 0;
    }

    int fact(int n) {
        int f = 1;
        for (int i = 1; i <= n; i++) f *= i;
        return f;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        NumberMethods ob = new NumberMethods();

        System.out.print("Enter a number for Armstrong check: ");
        int n = sc.nextInt();
        System.out.println(ob.checkArmstrong(n) == 1 ? "Armstrong" : "Not Armstrong");

        // Series S = 1/2! + 1/4! + 1/6! + 1/8! + 1/10!
        double s = 0.0;
        for (int i = 2; i <= 10; i += 2) {
            s += 1.0 / ob.fact(i);
        }
        System.out.println("Series Sum = " + s);
    }
}`,
            },
            {
              question: 'Show Solutions: Prime Palindromes & Sum of Pronic Numbers',
              answer: 'Both demonstrate calling one user-defined method inside another method or inside main().',
              code: `import java.util.Scanner;

class RangeChecks {
    boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i <= n / 2; i++) {
            if (n % i == 0) return false;
        }
        return true;
    }

    int isPalindrome(int n) {
        int temp = n, rev = 0;
        while (temp > 0) {
            rev = rev * 10 + (temp % 10);
            temp /= 10;
        }
        return (rev == n) ? 1 : 0;
    }

    int pronic(int n) {
        for (int k = 0; k * (k + 1) <= n; k++) {
            if (k * (k + 1) == n) return 1;
        }
        return -1;
    }

    void sumOfPronics(int a, int b) {
        int sum = 0;
        for (int i = a; i <= b; i++) {
            if (pronic(i) == 1) sum += i;
        }
        System.out.println("Sum of Pronic numbers between " + a + " and " + b + " = " + sum);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        RangeChecks ob = new RangeChecks();
        System.out.print("Enter range a and b: ");
        int a = sc.nextInt(), b = sc.nextInt();

        System.out.print("Prime Palindromes: ");
        for (int i = a; i <= b; i++) {
            if (ob.isPrime(i) && ob.isPalindrome(i) == 1) System.out.print(i + " ");
        }
        System.out.println();

        ob.sumOfPronics(a, b);
    }
}`,
            },
          ],
        },

        // --- OVERLOADING PROGRAMS (AREA, LOOP, SERIES, PASCAL TRIANGLE, SUM) ---
        {
          heading: 'Group D: Function Overloading Programs (area, loop, Series, Pascal’s Triangle)',
          bullets: [
            '1. Menu-Driven Overloaded area(): void area(double r) for Circle, void area(int side) for Square, void area(int l, int b) for Rectangle using switch-case.',
            '2. Overloaded loop(): void loop() prints 0, 3, 8, 15... (i² - 1) for 10 terms; void loop(int n) computes S = (2x-3)/(4x-5) - (3x-4)/(5x-6) - ... up to n; void loop(long n) computes S = 1/1 + (1+2)/(1*2) + ... + (1+..+n)/(1*..*n).',
            '3. Overloaded Series(): void Series(int x, int n) for S = x² - 2x³ + 3x⁴ - ... ± nx^(n+1); void Series(int n) for S = 2·3!/4! + 3·4!/5! + ... + n·(n+1)!/(n+2)!; void Series() for S = 2! + 3! + 5! + 7! + ... (prime factorials up to n).',
            '4. Pascal’s Triangle — void loop(int n): Prints n rows starting with val = 1 and updating val = val * (i - j) / j.',
            '5. Three Methods (Exam on Function): series1() sum 1 + 4 + 9 + ... + 400; series2() prints 2, 9, 28, 65, 126 (i³ + 1); series3() prints 2, 5, 10, 17, 26 (i² + 1).',
          ],
          qa: [
            {
              question: 'Show Solution: Menu-Driven Overloaded area() (Circle, Square, Rectangle)',
              answer: 'Each shape has a distinct parameter signature: (double), (int), and (int, int).',
              code: `import java.util.Scanner;

class ShapeArea {
    void area(double r) {
        System.out.println("Area of Circle = " + (Math.PI * r * r));
    }

    void area(int side) {
        System.out.println("Area of Square = " + (side * side));
    }

    void area(int l, int b) {
        System.out.println("Area of Rectangle = " + (l * b));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ShapeArea ob = new ShapeArea();
        System.out.println("1. Circle  2. Square  3. Rectangle");
        System.out.print("Enter choice: ");
        int ch = sc.nextInt();

        switch (ch) {
            case 1:
                System.out.print("Enter radius: ");
                ob.area(sc.nextDouble());
                break;
            case 2:
                System.out.print("Enter side: ");
                ob.area(sc.nextInt());
                break;
            case 3:
                System.out.print("Enter length & breadth: ");
                ob.area(sc.nextInt(), sc.nextInt());
                break;
            default:
                System.out.println("Invalid choice!");
        }
    }
}`,
            },
            {
              question: 'Show Solution: Overloaded loop() & Pascal’s Triangle',
              answer: 'Includes the 0, 3, 8, 15 sequence, fractional sum/product series, and Pascal’s Triangle.',
              code: `import java.util.Scanner;

class LoopOverload {
    // 0, 3, 8, 15, ... till 10th term (i*i - 1)
    void loop() {
        for (int i = 1; i <= 10; i++) {
            System.out.print((i * i - 1) + (i < 10 ? ", " : "\n"));
        }
    }

    // S = 1/1 + (1+2)/(1*2) + (1+2+3)/(1*2*3) + ... up to n
    void loop(long n) {
        double total = 0.0;
        long sum = 0, prod = 1;
        for (long i = 1; i <= n; i++) {
            sum += i;
            prod *= i;
            total += (double) sum / prod;
        }
        System.out.println("Series Sum = " + total);
    }

    // Pascal's Triangle up to n rows
    void pascal(int n) {
        for (int i = 1; i <= n; i++) {
            int val = 1;
            for (int j = 1; j <= i; j++) {
                System.out.print(val + " ");
                val = val * (i - j) / j;
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        LoopOverload ob = new LoopOverload();
        ob.loop();
        ob.loop(5L);
        ob.pascal(6);
    }
}`,
            },
            {
              question: 'Show Solution: Overloaded Series() (Alternating Powers, Factorials & Prime Factorials)',
              answer: 'Uses a helper fact() and isPrime() inside the class so each overloaded Series method stays clean and readable.',
              code: `class SeriesOverload {
    long fact(int k) {
        long f = 1;
        for (int i = 1; i <= k; i++) f *= i;
        return f;
    }

    boolean isPrime(int k) {
        if (k < 2) return false;
        for (int i = 2; i <= k / 2; i++) if (k % i == 0) return false;
        return true;
    }

    // S = x^2 - 2x^3 + 3x^4 - ... +/- n*x^(n+1)
    void Series(int x, int n) {
        double s = 0;
        for (int i = 1; i <= n; i++) {
            double term = i * Math.pow(x, i + 1);
            s += (i % 2 == 1) ? term : -term;
        }
        System.out.println("Series(x, n) = " + s);
    }

    // S = (2*3!)/4! + (3*4!)/5! + ... + (n*(n+1)!)/(n+2)!
    void Series(int n) {
        double s = 0;
        for (int i = 2; i <= n; i++) {
            s += (double) (i * fact(i + 1)) / fact(i + 2);
        }
        System.out.println("Series(n) = " + s);
    }

    // S = 2! + 3! + 5! + 7! + ... up to prime n! (e.g., up to 17)
    void Series() {
        long s = 0;
        for (int i = 2; i <= 17; i++) {
            if (isPrime(i)) s += fact(i);
        }
        System.out.println("Prime Factorial Sum = " + s);
    }

    public static void main(String[] args) {
        SeriesOverload ob = new SeriesOverload();
        ob.Series(2, 5);
        ob.Series(5);
        ob.Series();
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 8: ADVANCED FUNCTION CHALLENGES (FROM FUNCTION ADVANCED CL10)
    // =========================================================================
    {
      id: 'c10-functions-advanced-challenges',
      title: '8. Advanced Function Challenges (8 High-Order Problems)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Challenges 1 to 4: Number Theory & Multi-Function Decomposition',
          bullets: [
            '1. Multiplicative Persistence: int mp(int n) counts steps to reduce n to a single digit by multiplying digits (e.g., 39 -> 27 -> 14 -> 4 = 3 steps). int sum(int a, int b) returns sum of mp() of all primes between a and b.',
            '2. Digital Root & LCM: int dr(int n) repeatedly sums digits until single-digit. int lcmOfDr(int a, int b) returns the LCM of dr(a) and dr(b).',
            '3. Euler’s Totient & Primitive Root: boolean isCoprime(int n, int k) checks gcd(n,k)==1; int phi(int n) counts integers 1..n coprime to n; boolean isPrimitiveRoot(int n, int g) checks g^(phi(n)/p) mod n != 1 for every prime factor p of phi(n).',
            '4. Fibonacci Membership Test: boolean isPerfectSquare(int n); boolean isInFibonacci(int n) returns true iff (5n² + 4) or (5n² - 4) is a perfect square.',
          ],
          qa: [
            {
              question: 'Show Solution: Challenges 1 & 2 (Multiplicative Persistence & Digital Root LCM)',
              answer: 'Uses clean modular helper methods called from within higher-level methods.',
              code: `class PersistenceAndRoot {
    int mp(int n) {
        int steps = 0;
        while (n >= 10) {
            int prod = 1, temp = n;
            while (temp > 0) { prod *= (temp % 10); temp /= 10; }
            n = prod;
            steps++;
        }
        return steps;
    }

    boolean isPrime(int n) {
        if (n < 2) return false;
        for (int i = 2; i * i <= n; i++) if (n % i == 0) return false;
        return true;
    }

    int sum(int a, int b) {
        int total = 0;
        for (int i = a; i <= b; i++) {
            if (isPrime(i)) total += mp(i);
        }
        return total;
    }

    int dr(int n) {
        while (n >= 10) {
            int s = 0, temp = n;
            while (temp > 0) { s += (temp % 10); temp /= 10; }
            n = s;
        }
        return n;
    }

    int gcd(int a, int b) {
        while (b != 0) { int t = b; b = a % b; a = t; }
        return a;
    }

    int lcmOfDr(int a, int b) {
        int d1 = dr(a), d2 = dr(b);
        return (d1 * d2) / gcd(d1, d2);
    }

    public static void main(String[] args) {
        PersistenceAndRoot ob = new PersistenceAndRoot();
        System.out.println("Sum of MP of primes (10..30) = " + ob.sum(10, 30));
        System.out.println("LCM of Digital Roots (98, 47) = " + ob.lcmOfDr(98, 47));
    }
}`,
            },
            {
              question: 'Show Solution: Challenges 3 & 4 (Euler’s Totient, Primitive Root & Fibonacci Test)',
              answer: 'Uses modular exponentiation inside isPrimitiveRoot() to avoid integer overflow on large powers.',
              code: `class NumberTheoryChallenges {
    int gcd(int a, int b) {
        while (b != 0) { int t = b; b = a % b; a = t; }
        return a;
    }

    boolean isCoprime(int n, int k) {
        return gcd(n, k) == 1;
    }

    int phi(int n) {
        int count = 0;
        for (int i = 1; i <= n; i++) {
            if (isCoprime(n, i)) count++;
        }
        return count;
    }

    long modPow(long base, long exp, long mod) {
        long res = 1;
        base %= mod;
        while (exp > 0) {
            if (exp % 2 == 1) res = (res * base) % mod;
            base = (base * base) % mod;
            exp /= 2;
        }
        return res;
    }

    boolean isPrimitiveRoot(int n, int g) {
        if (!isCoprime(n, g)) return false;
        int totient = phi(n);
        int temp = totient;
        for (int p = 2; p * p <= temp; p++) {
            if (temp % p == 0) {
                if (modPow(g, totient / p, n) == 1) return false;
                while (temp % p == 0) temp /= p;
            }
        }
        if (temp > 1 && modPow(g, totient / temp, n) == 1) return false;
        return true;
    }

    boolean isPerfectSquare(long n) {
        if (n < 0) return false;
        long r = (long) Math.sqrt(n);
        return r * r == n;
    }

    boolean isInFibonacci(int n) {
        long x = 5L * n * n;
        return isPerfectSquare(x + 4) || isPerfectSquare(x - 4);
    }

    public static void main(String[] args) {
        NumberTheoryChallenges ob = new NumberTheoryChallenges();
        System.out.println("phi(9) = " + ob.phi(9));
        System.out.println("Is 2 primitive root mod 9? " + ob.isPrimitiveRoot(9, 2));
        System.out.println("Is 21 in Fibonacci? " + ob.isInFibonacci(21));
    }
}`,
            },
          ],
        },
        {
          heading: 'Challenges 5 to 8: Sum of Parts, Overloaded Patterns, Palindrome Words & Char Sort',
          bullets: [
            '5. int sumOfParts(int n): For n = 12345, returns 5 + 45 + 345 + 2345 + 12345 (sum of n % 10^i).',
            '6. Overloaded patterns(): patterns() prints right-aligned * and decreasing numbers; patterns(int n) computes S = 1 + (1+2)/(1*2) + ...; patterns(long n) prints the mirrored 1..n..1 number pyramid.',
            '7. Palindrome Words: String reverse(String s) and boolean isPalindrome(String s) using reverse(); in main(), accept a sentence and print only palindrome words.',
            '8. Sort Without Standard Algorithm: void sort(char a[]) sorts a char array using ASCII frequency counting (no Bubble/Selection/Insertion sort); String sorted(String s) converts s to char[], calls sort(), and returns the sorted String.',
          ],
          qa: [
            {
              question: 'Show Solution: Challenges 5 & 6 (sumOfParts & Overloaded patterns())',
              answer: 'In sumOfParts(), multiplying pow by 10 each step avoids floating-point Math.pow() rounding.',
              code: `class PartsAndPatterns {
    int sumOfParts(int n) {
        int sum = 0, pow = 10;
        while (true) {
            sum += (n % pow);
            if (n % pow == n) break;
            pow *= 10;
        }
        return sum;
    }

    void patterns() {
        for (int i = 0; i < 5; i++) {
            for (int s = 1; s <= 5 - i; s++) System.out.print("* ");
            for (int j = i; j >= 1; j--) System.out.print(j + " ");
            System.out.println();
        }
    }

    void patterns(int n) {
        double s = 0;
        long num = 0, den = 1;
        for (int i = 1; i <= n; i++) {
            num += i;
            den *= i;
            s += (double) num / den;
        }
        System.out.println("Series Sum = " + s);
    }

    void patterns(long n) {
        for (long i = 1; i <= n; i++) {
            for (long j = 1; j <= i; j++) System.out.print(j + " ");
            System.out.println();
        }
        for (long i = n - 1; i >= 1; i--) {
            for (long j = 1; j <= i; j++) System.out.print(j + " ");
            System.out.println();
        }
    }

    public static void main(String[] args) {
        PartsAndPatterns ob = new PartsAndPatterns();
        System.out.println("sumOfParts(12345) = " + ob.sumOfParts(12345));
        ob.patterns();
        ob.patterns(5);
        ob.patterns(5L);
    }
}`,
            },
            {
              question: 'Show Solution: Challenges 7 & 8 (Palindrome Words & Frequency-Based Char Sort)',
              answer: 'Challenge 8 uses an ASCII frequency array (freq[256]) to sort characters in O(n) time without standard comparison sorting algorithms.',
              code: `import java.util.Scanner;

class StringFunctionChallenges {
    String reverse(String s) {
        String rev = "";
        for (int i = s.length() - 1; i >= 0; i--) rev += s.charAt(i);
        return rev;
    }

    boolean isPalindrome(String s) {
        return s.equalsIgnoreCase(reverse(s));
    }

    // Frequency-based character sort (no standard comparison sort)
    void sort(char a[]) {
        int[] freq = new int[256];
        for (int i = 0; i < a.length; i++) freq[a[i]]++;
        int idx = 0;
        for (int c = 0; c < 256; c++) {
            while (freq[c] > 0) {
                a[idx++] = (char) c;
                freq[c]--;
            }
        }
    }

    String sorted(String s) {
        char[] arr = s.toCharArray();
        sort(arr); // Call by Reference modifies arr directly!
        return new String(arr);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        StringFunctionChallenges ob = new StringFunctionChallenges();

        System.out.print("Enter a sentence: ");
        String sent = sc.nextLine().trim() + " ";
        String word = "";
        System.out.print("Palindrome words: ");
        for (int i = 0; i < sent.length(); i++) {
            char ch = sent.charAt(i);
            if (!Character.isWhitespace(ch)) {
                word += ch;
            } else if (!word.isEmpty()) {
                if (ob.isPalindrome(word)) System.out.print(word + " ");
                word = "";
            }
        }
        System.out.println();

        System.out.println("Sorted 'computer' -> " + ob.sorted("computer"));
    }
}`,
            },
          ],
        },
      ],
    },
  ],
};