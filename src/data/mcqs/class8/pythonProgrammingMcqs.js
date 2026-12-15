
export const c8PythonProgrammingMcqs = {
  id: 'c8-python-programming',
  title: 'Program Coding (Track B): Python Fundamentals, Loops & Strings',
  shortTitle: 'Python (60 MCQs)',
  description:
    '60 comprehensive ICSE Class 8 Python MCQs covering IDLE, data types, operators (/, //, **), conditionals, for/while loops, string slicing, string methods, output solving, and lists.',

  questions: [
    // =========================================================
    // SECTION 1: PYTHON FUNDAMENTALS, IDLE, DATA TYPES & I/O
    // =========================================================
    {
      id: 'C8-PY-01',
      number: 1,
      question: 'Who created the Python programming language, and what is the file extension of a saved Python script?',
      options: [
        'James Gosling and .java',
        'Guido van Rossum and .py',
        'Dennis Ritchie and .pt',
        'Bjarne Stroustrup and .python',
      ],
      correctIndex: 1,
      explanation:
        'Python was created by Guido van Rossum, and Python script files are saved with the .py extension.',
    },
    {
      id: 'C8-PY-02',
      number: 2,
      question: 'In Python IDLE, what is the key difference between Interactive Mode (>>>) and Script Mode?',
      options: [
        'Interactive Mode saves programs permanently; Script Mode cannot save files',
        'Interactive Mode executes one statement immediately; Script Mode lets you write, save (.py), and run complete multi-line programs',
        'Interactive Mode only runs Java; Script Mode only runs Python',
        'Script Mode does not allow loops or functions',
      ],
      correctIndex: 1,
      explanation:
        'Interactive Mode (>>> prompt) evaluates single commands instantly for quick tests, while Script Mode saves reusable multi-line .py files run via F5.',
    },
    {
      id: 'C8-PY-03',
      number: 3,
      question: 'Which symbol is used to write a single-line comment in Python?',
      options: ['//', '/*', '#', '--'],
      correctIndex: 2,
      explanation:
        'Python ignores everything following the hash symbol (#) on that line as a comment.',
    },
    {
      id: 'C8-PY-04',
      number: 4,
      question: 'What data type does Python’s built-in input() function ALWAYS return?',
      options: ['int', 'float', 'str', 'bool'],
      correctIndex: 2,
      explanation:
        'input() always returns text as a str (string). Wrap it in int() or float() when reading numeric values.',
    },
    {
      id: 'C8-PY-05',
      number: 5,
      question: 'Which of the following is a valid Python boolean literal?',
      options: ['true', 'TRUE', 'True', '"True"'],
      correctIndex: 2,
      explanation:
        'Python booleans are case-sensitive keywords capitalized as True and False without quotes ("True" is a str).',
    },
    {
      id: 'C8-PY-06',
      number: 6,
      question: 'Predict the output of the following code:\nx = 5.0\ny = "5"\nprint(type(x).__name__, type(y).__name__)',
      options: ['int str', 'float str', 'double char', 'float int'],
      correctIndex: 1,
      explanation:
        'Because 5.0 contains a decimal point, Python dynamically assigns it type float; "5" in quotes is type str.',
    },
    {
      id: 'C8-PY-07',
      number: 7,
      question: 'Predict the output if the user enters 12 for a and 8 for b:\na = input()\nb = input()\nprint(a + b)',
      options: ['20', '128', '12 8', 'TypeError'],
      correctIndex: 1,
      explanation:
        'input() returns strings ("12" and "8"), so + joins (concatenates) them into "128" instead of adding numerically.',
    },
    {
      id: 'C8-PY-08',
      number: 8,
      question: 'Predict the exact output:\nprint("Pi", "Pixels", sep="&", end="!")\nprint("CS")',
      options: [
        'Pi Pixels!CS',
        'Pi&Pixels!CS',
        'Pi&Pixels!\nCS',
        'Pi & Pixels ! CS',
      ],
      correctIndex: 1,
      explanation:
        'sep="&" places "&" between arguments ("Pi&Pixels"), and end="!" replaces the default newline with "!", so "CS" prints immediately after "!".',
    },
    {
      id: 'C8-PY-09',
      number: 9,
      question: 'Which of the following is NOT a valid variable name (identifier) in Python?',
      options: ['total_score', '_rank1', 'class', 'RollNo2'],
      correctIndex: 2,
      explanation:
        'class is a reserved Python keyword and cannot be used as a variable name.',
    },
    {
      id: 'C8-PY-10',
      number: 10,
      question: 'Why is Python described as a "dynamically typed" language?',
      options: [
        'Variables cannot change their values once assigned',
        'You do not explicitly declare variable data types; Python determines the type automatically at runtime',
        'Python only supports numeric data types',
        'Every variable name must start with its data type',
      ],
      correctIndex: 1,
      explanation:
        'In Python, you write x = 10 and later can even write x = "Hello"—types are bound to values dynamically at runtime.',
    },

    // =========================================================
    // SECTION 2: PYTHON OPERATORS & EXPRESSIONS
    // =========================================================
    {
      id: 'C8-PY-11',
      number: 11,
      question: 'Predict the output:\nprint(10 / 2, 10 // 2)',
      options: ['5 5', '5.0 5.0', '5.0 5', '5 5.0'],
      correctIndex: 2,
      explanation:
        'True division (/) in Python 3 ALWAYS returns a float (5.0), whereas integer floor division (//) returns an int quotient (5).',
    },
    {
      id: 'C8-PY-12',
      number: 12,
      question: 'Predict the output of floor division with a negative dividend:\nprint(-7 // 2)',
      options: ['-3', '-3.5', '-4', '3'],
      correctIndex: 2,
      explanation:
        'Floor division (//) always rounds DOWN toward negative infinity. Since -7 / 2 = -3.5, rounding down gives -4.',
    },
    {
      id: 'C8-PY-13',
      number: 13,
      question: 'Predict the output:\nprint(17 % 5, 4 % 9)',
      options: ['2 4', '3 0', '2 0', '3 4'],
      correctIndex: 0,
      explanation:
        '17 divided by 5 leaves remainder 2; 4 divided by 9 leaves remainder 4 (when positive a < b, a % b equals a).',
    },
    {
      id: 'C8-PY-14',
      number: 14,
      question: 'Predict the output (remember right-to-left associativity of **):\nprint(2 ** 3 ** 2)',
      options: ['64', '512', '36', '12'],
      correctIndex: 1,
      explanation:
        'Exponentiation (**) binds right-to-left: 3 ** 2 = 9 first, then 2 ** 9 = 512.',
    },
    {
      id: 'C8-PY-15',
      number: 15,
      question: 'Evaluate the expression according to Python PEMDAS precedence:\nprint(10 + 3 * 2 ** 2 - 4 // 2)',
      options: ['20', '24', '50', '18'],
      correctIndex: 0,
      explanation:
        'Step by step: 2 ** 2 = 4; 3 * 4 = 12; 4 // 2 = 2; finally 10 + 12 - 2 = 20.',
    },
    {
      id: 'C8-PY-16',
      number: 16,
      question: 'Predict the output:\nx = "5"\ny = "4"\nprint(x + y, int(x) + int(y), x * 3)',
      options: ['9 9 15', '54 9 555', '54 54 555', '54 9 53'],
      correctIndex: 1,
      explanation:
        '"5" + "4" = "54" (concatenation), int("5") + int("4") = 9 (addition), and "5" * 3 = "555" (string repetition).',
    },
    {
      id: 'C8-PY-17',
      number: 17,
      question: 'Predict the output of Python’s chained relational comparison:\nprint(10 <= 15 <= 20, 5 < 3 < 10)',
      options: ['True False', 'True True', 'False False', 'SyntaxError'],
      correctIndex: 0,
      explanation:
        'Unlike Java, Python supports chained comparisons: 10 <= 15 <= 20 means (10 <= 15 and 15 <= 20) → True; 5 < 3 < 10 → False.',
    },
    {
      id: 'C8-PY-18',
      number: 18,
      question: 'Predict the output:\nprint(not (5 > 3 and 2 == 4))',
      options: ['True', 'False', '0', 'SyntaxError'],
      correctIndex: 0,
      explanation:
        '5 > 3 is True and 2 == 4 is False, so (True and False) is False. Applying not reverses False to True.',
    },
    {
      id: 'C8-PY-19',
      number: 19,
      question: 'Which logical operator has the HIGHEST precedence among not, and, and or in Python?',
      options: ['or', 'and', 'not', 'All three have equal precedence'],
      correctIndex: 2,
      explanation:
        'Logical operator precedence in Python from highest to lowest is: not → and → or.',
    },
    {
      id: 'C8-PY-20',
      number: 20,
      question: 'Predict the output:\nprint(25 ** 0.5, 9 ** (1 // 2))',
      options: ['5.0 3.0', '5.0 1', '5 1', '12.5 1'],
      correctIndex: 1,
      explanation:
        '25 ** 0.5 computes the square root → 5.0; inside 9 ** (1 // 2), floor division 1 // 2 = 0, so 9 ** 0 = 1.',
    },

    // =========================================================
    // SECTION 3: INDENTATION & DECISION CONTROL
    // =========================================================
    {
      id: 'C8-PY-21',
      number: 21,
      question: 'How does Python define a block of statements belonging to an if, elif, else, for, or while header?',
      options: [
        'Curly braces { }',
        'Semicolons ; at the end of each line',
        'A colon (:) at the end of the header followed by consistent indentation (typically 4 spaces)',
        'Square brackets [ ]',
      ],
      correctIndex: 2,
      explanation:
        'Python uses a trailing colon (:) and consistent indentation rather than curly braces to group code blocks.',
    },
    {
      id: 'C8-PY-22',
      number: 22,
      question: 'Which error is raised if statements inside an if block or loop are not properly indented?',
      options: [
        'ValueError',
        'IndentationError',
        'ZeroDivisionError',
        'TypeError',
      ],
      correctIndex: 1,
      explanation:
        'Missing or inconsistent spacing in Python blocks immediately triggers an IndentationError.',
    },
    {
      id: 'C8-PY-23',
      number: 23,
      question: 'Predict the output:\nx = 12\nif x > 15:\n    print("A")\nelif x > 10:\n    print("B")\nelif x > 5:\n    print("C")\nelse:\n    print("D")',
      options: ['A', 'B', 'BC', 'BCD'],
      correctIndex: 1,
      explanation:
        'In an if-elif-else ladder, only the FIRST True condition executes. 12 > 15 is False, 12 > 10 is True → prints "B" and skips all remaining branches.',
    },
    {
      id: 'C8-PY-24',
      number: 24,
      question: 'Predict the output:\na = 8\nif a % 2 == 0:\n    print("Even", end="-")\nif a > 5:\n    print("Big")',
      options: ['Even-', 'Big', 'Even-Big', 'Nothing prints'],
      correctIndex: 2,
      explanation:
        'Both statements are independent if blocks (not elif). Both 8 % 2 == 0 and 8 > 5 are True, printing "Even-Big".',
    },
    {
      id: 'C8-PY-25',
      number: 25,
      question: 'Predict the output of the nested if block:\nn = 15\nif n > 0:\n    if n % 3 == 0 and n % 5 == 0:\n        print("FizzBuzz")\n    else:\n        print("Positive")\nelse:\n    print("Non-Positive")',
      options: [
        'FizzBuzz',
        'Positive',
        'Non-Positive',
        'FizzBuzzPositive',
      ],
      correctIndex: 0,
      explanation:
        'Outer condition 15 > 0 is True, and inner condition (15 % 3 == 0 and 15 % 5 == 0) is also True → prints "FizzBuzz".',
    },
    {
      id: 'C8-PY-26',
      number: 26,
      question: 'Predict the output (pay close attention to indentation!):\nx = 3\nif x > 10:\n    print("High")\nprint("Done")',
      options: ['High\nDone', 'Done', 'High', 'Nothing prints'],
      correctIndex: 1,
      explanation:
        'print("Done") is NOT indented under the if statement, so it executes unconditionally after the False if check is skipped.',
    },
    {
      id: 'C8-PY-27',
      number: 27,
      question: 'Which Python condition correctly tests whether a year yr is a Leap Year?',
      options: [
        'yr % 4 == 0',
        '(yr % 400 == 0) or (yr % 4 == 0 and yr % 100 != 0)',
        '(yr % 4 == 0) and (yr % 100 == 0)',
        'yr // 4 == 0 or yr // 400 == 0',
      ],
      correctIndex: 1,
      explanation:
        'A year is a leap year if divisible by 400 OR divisible by 4 while not divisible by 100 (e.g., 2000 is leap, 1900 is not).',
    },
    {
      id: 'C8-PY-28',
      number: 28,
      question: 'Predict the output of this Python one-line conditional expression:\nm = 38\nstatus = "Pass" if m >= 40 else "Retry"\nprint(status)',
      options: ['Pass', 'Retry', '38', 'SyntaxError'],
      correctIndex: 1,
      explanation:
        'Python’s conditional expression evaluates "Pass" if 38 >= 40 else "Retry". Because 38 >= 40 is False, status becomes "Retry".',
    },

    // =========================================================
    // SECTION 4: LOOPS
    // =========================================================
    {
      id: 'C8-PY-29',
      number: 29,
      question: 'What sequence of numbers does range(1, 6) generate in Python?',
      options: [
        '1, 2, 3, 4, 5, 6',
        '0, 1, 2, 3, 4, 5',
        '1, 2, 3, 4, 5',
        '2, 3, 4, 5',
      ],
      correctIndex: 2,
      explanation:
        'range(start, stop) starts at start (1) and stops strictly BEFORE stop (6), producing 1, 2, 3, 4, 5.',
    },
    {
      id: 'C8-PY-30',
      number: 30,
      question: 'Predict the output:\nfor i in range(2, 11, 3):\n    print(i, end=" ")',
      options: ['2 5 8 11', '2 5 8', '2 4 6 8 10', '3 6 9'],
      correctIndex: 1,
      explanation:
        'Starts at 2 and increases by step 3: 2, 5, 8. The next value 11 is NOT included because stop = 11 is excluded.',
    },
    {
      id: 'C8-PY-31',
      number: 31,
      question: 'Predict the output of a reverse range() loop:\nfor i in range(10, 2, -2):\n    print(i, end=" ")',
      options: [
        '10 8 6 4 2',
        '10 8 6 4',
        '8 6 4 2',
        'Nothing prints',
      ],
      correctIndex: 1,
      explanation:
        'Starts at 10 and steps down by -2 (10, 8, 6, 4), stopping before 2.',
    },
    {
      id: 'C8-PY-32',
      number: 32,
      question: 'Predict the output:\nfor i in range(5, 1):\n    print(i, end=" ")\nprint("End")',
      options: [
        '5 4 3 2 End',
        '5 4 3 2 1 End',
        'End',
        'Infinite loop',
      ],
      correctIndex: 2,
      explanation:
        'The default step in range(5, 1) is +1. Since start (5) is already greater than stop (1), the loop executes 0 times and only "End" prints.',
    },
    {
      id: 'C8-PY-33',
      number: 33,
      question: 'Predict the output:\ns = 0\nfor i in range(1, 6):\n    if i % 2 == 0:\n        s += i\nprint(s)',
      options: ['6', '9', '15', '12'],
      correctIndex: 0,
      explanation:
        'The loop checks 1, 2, 3, 4, 5 and accumulates only even values: 2 + 4 = 6.',
    },
    {
      id: 'C8-PY-34',
      number: 34,
      question: 'Predict the output using break:\nfor i in range(1, 7):\n    if i == 4:\n        break\n    print(i, end="")',
      options: ['1234', '123', '12356', '123456'],
      correctIndex: 1,
      explanation:
        'Prints 1, 2, 3. When i becomes 4, break terminates the entire loop immediately before print() runs.',
    },
    {
      id: 'C8-PY-35',
      number: 35,
      question: 'Predict the output using continue:\nfor i in range(1, 6):\n    if i == 3:\n        continue\n    print(i, end="")',
      options: ['12', '123', '1245', '12345'],
      correctIndex: 2,
      explanation:
        'When i == 3, continue skips only the rest of that single pass and moves on to i = 4 and 5, printing "1245".',
    },
    {
      id: 'C8-PY-36',
      number: 36,
      question: 'Predict the output of the while loop:\nn = 1\ns = 0\nwhile n <= 4:\n    s += n * n\n    n += 1\nprint(s)',
      options: ['10', '16', '30', '25'],
      correctIndex: 2,
      explanation:
        'Adds squares for n = 1, 2, 3, 4: 1² + 2² + 3² + 4² = 1 + 4 + 9 + 16 = 30.',
    },
    {
      id: 'C8-PY-37',
      number: 37,
      question: 'Predict the output (classic digit-extraction while loop):\nn = 425\ns = 0\nwhile n > 0:\n    s += n % 10\n    n //= 10\nprint(s)',
      options: ['11', '425', '524', '40'],
      correctIndex: 0,
      explanation:
        'Extracts each last digit using % 10 and removes it with //= 10: 5 + 2 + 4 = 11.',
    },
    {
      id: 'C8-PY-38',
      number: 38,
      question: 'Predict the final value printed:\nx = 1\nwhile x < 20:\n    x *= 2\nprint(x)',
      options: ['16', '20', '32', '64'],
      correctIndex: 2,
      explanation:
        'Trace x: 1 → 2 → 4 → 8 → 16. Since 16 < 20 is still True, one more pass doubles x to 32; then 32 < 20 is False and 32 prints.',
    },
    {
      id: 'C8-PY-39',
      number: 39,
      question: 'Predict the output:\nf = 1\nfor k in range(1, 5):\n    f *= k\nprint(f)',
      options: ['10', '24', '120', '6'],
      correctIndex: 1,
      explanation:
        'range(1, 5) produces 1, 2, 3, 4. Multiplying them yields 1 × 2 × 3 × 4 = 24 (4!).',
    },
    {
      id: 'C8-PY-40',
      number: 40,
      question: 'Predict the output of this nested loop:\nc = 0\nfor i in range(1, 4):\n    for j in range(1, i + 1):\n        c += 1\nprint(c)',
      options: ['3', '6', '9', '10'],
      correctIndex: 1,
      explanation:
        'Inner loop runs 1 time when i=1, 2 times when i=2, and 3 times when i=3. Total increments: 1 + 2 + 3 = 6.',
    },
    {
      id: 'C8-PY-41',
      number: 41,
      question: 'Predict the output:\nfor i in range(1, 4):\n    print(str(i) * i, end=" ")',
      options: ['1 2 3', '1 4 9', '1 22 333', '11 22 33'],
      correctIndex: 2,
      explanation:
        'str(i) * i repeats the digit string i times: "1"*1 = "1", "2"*2 = "22", "3"*3 = "333".',
    },
    {
      id: 'C8-PY-42',
      number: 42,
      question: 'Predict the output:\nfor i in range(1, 5):\n    if i % 2 == 0:\n        print(i * 10, end=" ")\n    else:\n        print(i, end=" ")',
      options: [
        '1 20 3 40',
        '10 2 30 4',
        '1 2 3 4',
        '10 20 30 40',
      ],
      correctIndex: 0,
      explanation:
        'For i = 1 (odd) → 1; i = 2 (even) → 20; i = 3 (odd) → 3; i = 4 (even) → 40. Output: 1 20 3 40.',
    },

    // =========================================================
    // SECTION 5: STRING INDEXING, SLICING & FUNCTIONS
    // =========================================================
    // Unicode escapes prevent Tailwind from interpreting
    // Python slicing expressions as arbitrary CSS properties.
    // =========================================================
    {
      id: 'C8-PY-43',
      number: 43,
      question: 'Predict the output (positive and negative string indexing):\ns = "COMPUTER"\nprint(s[2], s[-3])',
      options: ['O U', 'M T', 'M E', 'P T'],
      correctIndex: 1,
      explanation:
        'In "COMPUTER": 0:C, 1:O, 2:M, 3:P, 4:U, 5:T, 6:E, 7:R. From the right: -1:R, -2:E, -3:T. So s[2] is M and s[-3] is T.',
    },
    {
      id: 'C8-PY-44',
      number: 44,
      question: 'Predict the output of basic string slicing:\ns = "COMPUTER"\nprint(s\u005B1:5], s\u005B:4], s\u005B5:])',
      options: [
        'OMPUT COMP TER',
        'OMPU COMP TER',
        'OMPU COMPU UTER',
        'COMP OMPU TER',
      ],
      correctIndex: 1,
      explanation:
        's\u005B1:5] takes indices 1..4 ("OMPU"), s\u005B:4] takes indices 0..3 ("COMP"), and s\u005B5:] takes index 5 to the end ("TER").',
    },
    {
      id: 'C8-PY-45',
      number: 45,
      question: 'Predict the output of step-based string slicing:\ns = "COMPUTER"\nprint(s\u005B::2], s\u005B1:7:2])',
      options: [
        'CMUE OPT',
        'OPTR CMUE',
        'CMU OPT',
        'CMUE OPTR',
      ],
      correctIndex: 0,
      explanation:
        's\u005B::2] picks indices 0, 2, 4, 6 → "CMUE". s\u005B1:7:2] picks indices 1, 3, 5 (7 excluded) → "OPT".',
    },
    {
      id: 'C8-PY-46',
      number: 46,
      question: 'Predict the output of reverse string slicing:\ns = "PYTHON"\nprint(s\u005B::-1], s\u005B4:1:-1])',
      options: [
        'NOHTYP OHT',
        'NOHTYP OH',
        'NOHTY OHT',
        'PYTHON OHT',
      ],
      correctIndex: 0,
      explanation:
        's\u005B::-1] reverses the full string → "NOHTYP". s\u005B4:1:-1] steps backward through indices 4(O), 3(H), 2(T) (stopping before 1) → "OHT".',
    },
    {
      id: 'C8-PY-47',
      number: 47,
      question: 'Predict the output using negative slice indices:\ns = "COMPUTER"\nprint(s\u005B-5:-1], s\u005B-1:-5:-1])',
      options: [
        'PUTER RETU',
        'PUTE RETU',
        'PUTE RETUP',
        'MPUT RETU',
      ],
      correctIndex: 1,
      explanation:
        's\u005B-5:-1] takes indices -5(P), -4(U), -3(T), -2(E) → "PUTE". s\u005B-1:-5:-1] steps backward across -1(R), -2(E), -3(T), -4(U) → "RETU".',
    },
    {
      id: 'C8-PY-48',
      number: 48,
      question: 'Predict the output combining slices:\ns = "PROGRAM"\nprint(s\u005B:3] + s\u005B-2:])',
      options: ['PROAM', 'PROGAM', 'PROGR', 'PRAM'],
      correctIndex: 0,
      explanation:
        's\u005B:3] is "PRO" (indices 0, 1, 2) and s\u005B-2:] is the last 2 characters "AM". Concatenated → "PROAM".',
    },
    {
      id: 'C8-PY-49',
      number: 49,
      question: 'Predict the output of case-conversion string methods:\ns = "pyThon coDe"\nprint(s.capitalize(), "|", s.title(), "|", "Pi8".swapcase())',
      options: [
        'Python Code | Python Code | pI8',
        'Python code | Python Code | pI8',
        'PYTHON CODE | Python Code | PI8',
        'Python code | Python code | pi8',
      ],
      correctIndex: 1,
      explanation:
        'capitalize() capitalizes ONLY the first character of the entire string ("Python code"); title() capitalizes every word ("Python Code"); swapcase() flips letter cases ("pI8").',
    },
    {
      id: 'C8-PY-50',
      number: 50,
      question: 'Predict the output of count() and find():\ns = "banana"\nprint(s.count("na"), s.find("na"), s.find("z"))',
      options: ['2 2 -1', '2 3 -1', '2 2 0', '1 2 -1'],
      correctIndex: 0,
      explanation:
        '"na" appears 2 times; its first index is 2 (b=0, a=1, n=2); find("z") returns -1 because "z" is not found.',
    },
    {
      id: 'C8-PY-51',
      number: 51,
      question: 'Predict the output of strip(), replace(), and split():\ns = "  ICSE-Java  "\nt = s.strip().replace("Java", "Python")\nprint(t.split("-"))',
      options: [
        "['ICSE', 'Java']",
        "['  ICSE', 'Python  ']",
        "['ICSE', 'Python']",
        "ICSE Python",
      ],
      correctIndex: 2,
      explanation:
        'strip() removes leading/trailing spaces → "ICSE-Java"; replace() changes it to "ICSE-Python"; split("-") returns the list [\'ICSE\', \'Python\'].',
    },
    {
      id: 'C8-PY-52',
      number: 52,
      question: 'Predict the output of string checking methods:\nprint("2026".isdigit(), "Py3".isalpha(), "notes.py".endswith(".py"))',
      options: [
        'True True True',
        'True False True',
        'False False True',
        'True False False',
      ],
      correctIndex: 1,
      explanation:
        '"2026" contains only digits → True; "Py3" contains digit 3 so isalpha() → False; "notes.py" ends with ".py" → True.',
    },
    {
      id: 'C8-PY-53',
      number: 53,
      question: 'Predict the output (Loop + String traversal):\nc = 0\nfor ch in "EDUCATION":\n    if ch in "AEIOU":\n        c += 1\nprint(c)',
      options: ['4', '5', '6', '9'],
      correctIndex: 1,
      explanation:
        '"EDUCATION" contains all 5 English vowels (E, U, A, I, O), so the counter c reaches 5.',
    },
    {
      id: 'C8-PY-54',
      number: 54,
      question: 'Predict the output (Loop + String indexing + lower()):\ns = "PYTHON"\nout = ""\nfor i in range(0, len(s), 2):\n    out += s[i].lower()\nprint(out)',
      options: ['pto', 'yhn', 'PTO', 'pyt'],
      correctIndex: 0,
      explanation:
        'range(0, 6, 2) yields indices 0, 2, 4 → characters P, T, O. Converted to lowercase and concatenated → "pto".',
    },

    // =========================================================
    // SECTION 6: STRING IMMUTABILITY & PYTHON LISTS
    // =========================================================
    {
      id: 'C8-PY-55',
      number: 55,
      question: 'Predict the output (Loop + isalpha() filtering):\ns = "Py8th2on"\nres = ""\nfor ch in s:\n    if ch.isalpha():\n        res += ch\nprint(res)',
      options: ['82', 'Py8th2on', 'Python', 'PYTHON'],
      correctIndex: 2,
      explanation:
        'isalpha() is True only for letters (ignoring digits 8 and 2), so res builds "Python".',
    },
    {
      id: 'C8-PY-56',
      number: 56,
      question: 'What happens when you execute the following code in Python?\ns = "CAT"\ns[0] = "B"\nprint(s)',
      options: [
        'Prints BAT',
        'Prints BCAT',
        'Raises a TypeError because Strings are immutable',
        'Prints CAT',
      ],
      correctIndex: 2,
      explanation:
        'Strings in Python are immutable—you cannot modify an individual character in place via s[0] = "B" (use slicing or replace() to create a new string).',
    },
    {
      id: 'C8-PY-57',
      number: 57,
      question: 'Predict the output on a Python List:\nL = [10, 20, 30, 40, 50]\nL[1] = 25\nprint(L\u005B1:4], L[-1])',
      options: [
        '[25, 30, 40] 50',
        '[20, 30, 40] 50',
        '[25, 30, 40, 50] 40',
        'TypeError',
      ],
      correctIndex: 0,
      explanation:
        'Lists are mutable, so L[1] = 25 updates index 1. Slice L\u005B1:4] returns indices 1, 2, 3 → [25, 30, 40], and L[-1] is 50.',
    },
    {
      id: 'C8-PY-58',
      number: 58,
      question: 'Predict the output using append() and sort():\nL = [3, 1, 4]\nL.append(2)\nL.sort()\nprint(L)',
      options: [
        '[3, 1, 4, 2]',
        '[1, 2, 3, 4]',
        '[4, 3, 2, 1]',
        '[1, 3, 4]',
      ],
      correctIndex: 1,
      explanation:
        'append(2) adds 2 to the end → [3, 1, 4, 2], and sort() sorts the list in ascending order in place → [1, 2, 3, 4].',
    },
    {
      id: 'C8-PY-59',
      number: 59,
      question: 'Predict the output using pop():\nL = [10, 20, 30]\nx = L.pop()\nprint(x, L)',
      options: [
        '10 [20, 30]',
        '30 [10, 20]',
        '30 [10, 20, 30]',
        '20 [10, 30]',
      ],
      correctIndex: 1,
      explanation:
        'pop() with no argument removes and returns the LAST element (30), leaving L as [10, 20].',
    },
    {
      id: 'C8-PY-60',
      number: 60,
      question: 'Predict the output (Loop over a List + built-in functions):\nnums = [2, 5, 8, 3]\nt = 0\nfor n in nums:\n    if n > 4:\n        t += n\nprint(t, max(nums), len(nums))',
      options: ['18 8 4', '13 8 4', '13 8 2', '15 8 4'],
      correctIndex: 1,
      explanation:
        'Only elements > 4 are 5 and 8, so t = 5 + 8 = 13. max(nums) is 8 and len(nums) is 4. Output: 13 8 4.',
    },
  ],
};
