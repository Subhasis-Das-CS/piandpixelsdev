export const pythonProgrammingTopic = {
  id: 'c8-python-programming',
  title: 'Program Coding (Track B): Python Fundamentals & Control Flow',
  seo: {
    slug: 'icse-class-8-python-fundamentals-operators-if-elif-loops-strings-lists',
    title: 'Python Fundamentals, Operators, if-elif-else, Loops, Strings & Lists | ICSE Class 8',
    h1: 'Python Programming for ICSE Class 8: IDLE, Data Types, Operators, Control Flow & Loops',
    description:
      'Complete ICSE Class 8 Python guide covering IDLE Interactive vs Script mode, dynamic typing, input()/print(), floor division (//) & power (**), indentation, if-elif-else, for with range(), while loops, intro to Strings & Lists, and solved MCQs.',
    keywords: [
      'ICSE Class 8 Python programming',
      'Interactive mode vs Script mode Python',
      'Python floor division // and exponent **',
      'Python if elif else indentation',
      'Python for loop range Class 8',
      'Python Strings and Lists basics',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: INTRO TO PYTHON, IDLE MODES, DYNAMIC TYPING & I/O
    // =========================================================================
    {
      id: 'c8-py-intro-io',
      title: '1. Intro to Python: IDLE Modes, Dynamic Typing, input() & print()',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-python-idle-interactive-script-mode-input-print',
        title: 'Python IDLE Modes, Data Types, input() & print() | ICSE Class 8',
        h1: 'Getting Started With Python: Interactive vs Script Mode, Data Types & I/O',
        description:
          'Learn why Python is dynamically typed and interpreted, how Interactive Mode differs from Script Mode, and how to use input() and print() with sep and end.',
        keywords: ['Python IDLE Interactive vs Script', 'Dynamic typing Python', 'input() returns str Python'],
      },
      blocks: [
        {
          heading: 'What Makes Python Different?',
          paragraphs: [
            'Python (created by Guido van Rossum) is a high-level, interpreted, case-sensitive programming language known for clean, readable syntax. Unlike Java, Python does NOT require semicolons (;) at the end of lines or curly braces { } for blocks — it uses indentation instead.',
          ],
          bullets: [
            'Dynamically Typed: You do not declare data types like int x = 10; — simply write x = 10, and Python automatically detects its type (int, float, str, or bool).',
            'Interactive Mode (>>> prompt): Executes one statement at a time immediately — great for quick testing.',
            'Script Mode (.py file): Lets you write, save, edit, and run complete multi-line programs using Run → Run Module (F5) in IDLE.',
            'Comments: Single-line comments start with # (e.g., # Calculate area).',
          ],
          diagram: {
            id: 'c8-python-modes-types',
            caption: 'Python Interactive vs. Script mode in IDLE, plus why int() / float() is required around input()',
          },
        },
        {
          heading: 'Core Python Data Types & print() Formatting',
          table: {
            headers: ['Data Type', 'Meaning', 'Examples', 'type() Output'],
            rows: [
              ['int', 'Whole numbers (positive, negative, zero)', '10, -45, 0', '<class \'int\'>'],
              ['float', 'Numbers with a decimal point', '3.14, -0.5, 5.0', '<class \'float\'>'],
              ['str', 'Sequence of characters inside \' \' or " "', '\'A\', "Python"', '<class \'str\'>'],
              ['bool', 'Logical truth values (capitalized!)', 'True, False', '<class \'bool\'>'],
            ],
          },
          code: {
            title: 'Using print() With sep and end Parameters',
            language: 'python',
            content: `print("Pi", "and", "Pixels", sep="-")   # Output: Pi-and-Pixels
print("Hello", end=" ")                 # Stays on same line with a space
print("Class 8")                        # Output: Hello Class 8

# input() ALWAYS returns a string -> wrap in int() or float() for numbers
marks = int(input("Enter marks: "))
print("Double marks =", marks * 2)`,
          },
          callout: {
            type: 'warning',
            title: 'Classic Python Trap: True / False Capitalization & input() Addition',
            text: '1) Python booleans MUST start with capital letters: True and False (writing true gives NameError).\n2) If a = input() gets "5" and b = input() gets "3", then a + b produces "53" (string joining!), NOT 8 — wrap with int(input())!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: PYTHON OPERATORS (/, //, **, %, and / or / not)
    // =========================================================================
    {
      id: 'c8-py-operators',
      title: '2. Python Operators: Division (/ vs //), Exponent (**) & Logical Words',
      readTime: '7 min read',
      seo: {
        slug: 'icse-class-8-python-operators-floor-division-exponent-logical',
        title: 'Python Operators: /, //, **, %, and, or, not | ICSE Class 8',
        h1: 'Python Arithmetic, Relational & Logical Operators (With / vs // Comparison)',
        description:
          'Understand Python’s unique operators — true division (/), floor division (//), exponentiation (**), and English logical keywords (and, or, not).',
        keywords: ['Python floor division //', 'Python power operator **', 'Python logical operators and or not'],
      },
      blocks: [
        {
          heading: 'Key Python Operators (Especially Ones Different From Java!)',
          table: {
            headers: ['Operator', 'Name / Meaning', 'Example', 'Output'],
            rows: [
              ['/', 'True Division (ALWAYS returns float!)', '10 / 2  and  7 / 2', '5.0  and  3.5'],
              ['//', 'Floor (Integer) Division (quotient rounded down)', '7 // 2  and  -7 // 2', '3  and  -4'],
              ['%', 'Modulus (Remainder)', '17 % 5', '2'],
              ['**', 'Exponentiation (Power — right-to-left)', '2 ** 3  and  25 ** 0.5', '8  and  5.0'],
              ['+  (on str)', 'String Concatenation (joining text)', '"ICSE" + "8"', '"ICSE8"'],
              ['*  (on str)', 'String Repetition', '"Hi! " * 3', '"Hi! Hi! Hi! "'],
              ['==  !=  <  <=  >  >=', 'Relational comparisons (return True/False)', '10 <= 15 <= 20', 'True (chaining works in Python!)'],
              ['and, or, not', 'Logical operators (lowercase English words)', '5 > 2 and not (3 == 4)', 'True'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Remember PEMDAS Precedence in Python',
            text: 'Parentheses () → Exponentiation ** → Unary +/- → Multiplication/Division (*, /, //, %) → Addition/Subtraction (+, -) → Relational → not → and → or.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: INDENTATION & DECISION CONTROL (if / elif / else)
    // =========================================================================
    {
      id: 'c8-py-conditionals',
      title: '3. Indentation & Decision Control (if, elif, else + Parallel Class 8 Programs)',
      readTime: '10 min read',
      seo: {
        slug: 'icse-class-8-python-if-elif-else-indentation-slab-billing',
        title: 'Python if-elif-else, Indentation & Slab Billing Program | ICSE Class 8',
        h1: 'Decision Control in Python: Indentation, if-elif-else & Solved Programs',
        description:
          'Learn Python’s colon + 4-space indentation rules and write parallel Python solutions for Electricity Slab Billing, Triangle Classification, and Leap Year.',
        keywords: ['Python if elif else Class 8', 'IndentationError Python', 'Electricity bill Python program'],
      },
      blocks: [
        {
          heading: 'Python Indentation & range() Visual Guide',
          diagram: {
            id: 'c8-python-indent-range',
            caption: 'Python uses colons (:) and 4-space indentation instead of curly braces, and range(start, stop, step) always excludes stop',
          },
        },
        {
          heading: 'Parallel Python Programs: Electricity Slab Billing & Triangle Check',
          code: {
            title: 'electricity_and_triangle.py (ICSE Class 8 Decision Programs)',
            language: 'python',
            content: `# Program 1: Cumulative Electricity Slab Billing
u = int(input("Enter units consumed: "))
if u <= 100:
    bill = u * 2.0
elif u <= 300:
    bill = (100 * 2.0) + (u - 100) * 3.0
else:
    bill = (100 * 2.0) + (200 * 3.0) + (u - 300) * 5.0
print("Total Electricity Bill = Rs.", bill)

# Program 2: Triangle Validity & Type
a = int(input("Side 1: "))
b = int(input("Side 2: "))
c = int(input("Side 3: "))
if a + b > c and b + c > a and c + a > b:
    if a == b == c:
        print("Equilateral Triangle")
    elif a == b or b == c or c == a:
        print("Isosceles Triangle")
    else:
        print("Scalene Triangle")
else:
    print("Triangle is NOT possible")

# Program 3: Leap Year Check
yr = int(input("Enter year: "))
if (yr % 400 == 0) or (yr % 4 == 0 and yr % 100 != 0):
    print(yr, "is a Leap Year")
else:
    print(yr, "is NOT a Leap Year")`,
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: LOOPS IN PYTHON (for + range(), while, break & continue)
    // =========================================================================
    {
      id: 'c8-py-loops',
      title: '4. Loops in Python: for With range(), while, break & continue',
      readTime: '9 min read',
      seo: {
        slug: 'icse-class-8-python-for-loop-range-while-loop-break-continue',
        title: 'Python Loops: for with range(), while, break & continue | ICSE Class 8',
        h1: 'Iteration in Python: for Loops, range(), while Loops & Loop Control',
        description:
          'Master Python for loops using range(start, stop, step), while loops, break vs continue, and classic loop programs (Sum of 1 to N, Multiplication Table, Factorial).',
        keywords: ['Python for loop range()', 'Python while loop Class 8', 'break vs continue Python'],
      },
      blocks: [
        {
          heading: 'for Loop With range() vs. while Loop',
          bullets: [
            'for loop (Count-Controlled): Used when you know how many times to repeat, using range(stop), range(start, stop), or range(start, stop, step). Remember: stop is NEVER included!',
            'while loop (Condition-Controlled): Repeats as long as a condition stays True. Always update the loop variable inside the body to avoid an infinite loop.',
            'break: Immediately exits the loop completely.',
            'continue: Skips only the remaining lines of the current iteration and jumps to the next pass.',
          ],
          code: {
            title: 'Classic Class 8 Python Loop Programs',
            language: 'python',
            content: `# 1. Sum of first N natural numbers (1 + 2 + ... + N)
n = int(input("Enter N: "))
total = 0
for i in range(1, n + 1):
    total += i
print("Sum =", total)

# 2. Multiplication Table of a number using while loop
num = int(input("Enter table number: "))
i = 1
while i <= 10:
    print(num, "x", i, "=", num * i)
    i += 1

# 3. Factorial of N (e.g., 5! = 120)
fact = 1
for k in range(1, n + 1):
    fact *= k
print("Factorial =", fact)`,
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: INTRO TO PYTHON STRINGS & LISTS
    // =========================================================================
    {
      id: 'c8-py-strings-lists',
      title: '5. Introduction to Python Strings & Lists (Indexing, Slicing & Methods)',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-python-strings-lists-indexing-slicing-methods',
        title: 'Python Strings & Lists Basics: Indexing, Slicing & Methods | Class 8',
        h1: 'Introduction to Python Strings & Lists (Positive/Negative Indexing & Slicing)',
        description:
          'Learn 0-based and negative indexing, slicing [start:stop], mutability (Strings are immutable, Lists are mutable), and common built-in functions like len(), append(), and sort().',
        keywords: ['Python string indexing slicing', 'Python list append remove sort', 'String vs List mutability Python'],
      },
      blocks: [
        {
          heading: 'Strings vs. Lists in Python',
          table: {
            headers: ['Feature', 'String (str)', 'List (list)'],
            rows: [
              ['Syntax', 'Enclosed in quotes: s = "PYTHON"', 'Enclosed in square brackets: marks = [85, 92, 78]'],
              ['Mutability', 'Immutable (cannot change a character in place)', 'Mutable (elements can be added, edited, or deleted)'],
              ['Positive Indexing', 'Left to right starting at 0: s[0] → \'P\'', 'marks[0] → 85'],
              ['Negative Indexing', 'Right to left starting at -1: s[-1] → \'N\'', 'marks[-1] → 78'],
              ['Slicing [start:stop]', 's[1:4] → "YTH" (stop index 4 excluded)', 'marks[0:2] → [85, 92]'],
              ['Useful Functions/Methods', 'len(s), s.upper(), s.lower(), s.replace()', 'len(L), sum(L), max(L), L.append(x), L.sort()'],
            ],
          },
          code: {
            title: 'Quick Strings & Lists Operations in Python',
            language: 'python',
            content: `word = "COMPUTER"
print(len(word))        # 8
print(word[0], word[-1])# C R
print(word[0:4])        # COMP
print(word.lower())     # computer

scores = [72, 88, 95]
scores.append(100)      # [72, 88, 95, 100]
scores[0] = 80          # Mutable! Now [80, 88, 95, 100]
print("Highest:", max(scores), "Total:", sum(scores))`,
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE PYTHON PRACTICE BANK (DRY RUNS & 15 EXAM MCQs)
    // =========================================================================
    {
      id: 'c8-py-practice-bank',
      title: '6. Complete Practice Bank (Output Dry Runs & 15 Exam MCQs)',
      readTime: '12 min read',
      seo: {
        slug: 'icse-class-8-python-mcqs-output-questions-solved',
        title: 'ICSE Class 8 Python Solved Output Questions & 15 MCQs | Pi & Pixels',
        h1: 'Python Programming — Solved Output Questions & 15 Exam MCQs (Class 8)',
        description:
          'Practice Python output prediction, range() dry runs, string/list slicing, and 15 solved exam MCQs for ICSE Class 8.',
        keywords: ['Class 8 Python MCQs', 'Python output questions Class 8', 'range() MCQs Python'],
      },
      blocks: [
        {
          heading: 'Part A: Solved Output Prediction Questions',
          qa: [
            {
              question: 'Q1. Predict the output:\nprint(15 / 2, 15 // 2, 15 % 2, 2 ** 4)',
              answer: 'Output: 7.5 7 1 16\nReason: / gives float 7.5, // gives floor quotient 7, % gives remainder 1, and 2 ** 4 = 16.',
            },
            {
              question: 'Q2. Predict the output:\nfor i in range(2, 11, 3):\n    print(i, end=" ")',
              answer: 'Output: 2 5 8 \nReason: Starts at 2, steps by +3 (2, 5, 8); next value 11 is excluded because stop = 11.',
            },
            {
              question: 'Q3. Predict the output:\nx = "5"\ny = "4"\nprint(x + y, int(x) + int(y), x * 3)',
              answer: 'Output: 54 9 555\nReason: "5" + "4" concatenates to "54"; int("5") + int("4") = 9; "5" * 3 repeats the string 3 times → "555".',
            },
            {
              question: 'Q4. Predict the output:\ns = "BLUEJ"\nprint(s[1:4], s[-2])',
              answer: 'Output: LUE E\nReason: s[1:4] extracts indices 1, 2, 3 ("LUE") and s[-2] is the second character from the right (\'E\').',
            },
          ],
        },
        {
          heading: 'Part B: 15 Exam-Style MCQs',
          qa: [
            {
              question: 'MCQ 1. What is the file extension of a saved Python script?\n(a) .java   (b) .py   (c) .pt   (d) .python',
              answer: 'Correct Option: (b) .py.',
            },
            {
              question: 'MCQ 2. Which symbol is used to write a single-line comment in Python?\n(a) //   (b) /*   (c) #   (d) --',
              answer: 'Correct Option: (c) #.',
            },
            {
              question: 'MCQ 3. What data type does the input() function ALWAYS return in Python?\n(a) int   (b) float   (c) str   (d) bool',
              answer: 'Correct Option: (c) str (string).',
            },
            {
              question: 'MCQ 4. What is the output of 9 // 2 in Python?\n(a) 4.5   (b) 4   (c) 5   (d) 1',
              answer: 'Correct Option: (b) 4 (floor division returns the integer quotient).',
            },
            {
              question: 'MCQ 5. What is the output of 10 / 2 in Python 3?\n(a) 5   (b) 5.0   (c) 2   (d) 0',
              answer: 'Correct Option: (b) 5.0 (true division / always returns a float).',
            },
            {
              question: 'MCQ 6. Which operator calculates exponentiation (power) in Python?\n(a) ^   (b) **   (c) //   (d) pow',
              answer: 'Correct Option: (b) ** (e.g., 3 ** 2 = 9).',
            },
            {
              question: 'MCQ 7. Which keyword is used for "else if" in Python?\n(a) elseif   (b) else if   (c) elif   (d) eif',
              answer: 'Correct Option: (c) elif.',
            },
            {
              question: 'MCQ 8. How does Python define a block of code inside if, for, or while?\n(a) Curly braces { }   (b) Semicolons ;   (c) Indentation (4 spaces) after a colon :   (d) Square brackets [ ]',
              answer: 'Correct Option: (c) Indentation (4 spaces) after a colon :.',
            },
            {
              question: 'MCQ 9. Which sequence of numbers is generated by range(1, 6)?\n(a) 1, 2, 3, 4, 5, 6   (b) 0, 1, 2, 3, 4, 5   (c) 1, 2, 3, 4, 5   (d) 2, 3, 4, 5',
              answer: 'Correct Option: (c) 1, 2, 3, 4, 5 (stop value 6 is excluded).',
            },
            {
              question: 'MCQ 10. What is the output of "Py" * 3?\n(a) Py3   (b) PyPyPy   (c) Error   (d) 3Py',
              answer: 'Correct Option: (b) PyPyPy.',
            },
            {
              question: 'MCQ 11. Which of the following is a valid Python boolean literal?\n(a) true   (b) TRUE   (c) True   (d) "True"',
              answer: 'Correct Option: (c) True (capital T, no quotes).',
            },
            {
              question: 'MCQ 12. Which data type in Python is MUTABLE (can be modified in place)?\n(a) int   (b) float   (c) str   (d) list',
              answer: 'Correct Option: (d) list.',
            },
            {
              question: 'MCQ 13. Given L = [10, 20, 30, 40], what does L[-1] return?\n(a) 10   (b) 40   (c) -1   (d) Error',
              answer: 'Correct Option: (b) 40 (negative index -1 accesses the last item).',
            },
            {
              question: 'MCQ 14. Which list method adds a new element to the end of a Python list?\n(a) add()   (b) push()   (c) append()   (d) insertEnd()',
              answer: 'Correct Option: (c) append().',
            },
            {
              question: 'MCQ 15. Which statement immediately exits a loop before its condition becomes False?\n(a) continue   (b) break   (c) pass   (d) stop',
              answer: 'Correct Option: (b) break.',
            },
          ],
        },
      ],
    },
  ],
};