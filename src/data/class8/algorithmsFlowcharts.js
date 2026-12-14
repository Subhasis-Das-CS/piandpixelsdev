export const algorithmsFlowchartsTopic = {
  id: 'c8-algorithms-flowcharts',
  title: 'Algorithms & Flowcharts',
  seo: {
    slug: 'icse-class-8-algorithms-flowcharts-symbols-examples',
    title: 'Algorithms & Flowcharts: Symbols, Rules & Worked Examples | ICSE Class 8',
    h1: 'Algorithms & Flowcharts: Characteristics, ANSI Symbols, Branching & Loops — ICSE Class 8',
    description:
      'Complete ICSE Class 8 Computer Studies notes on writing algorithms, standard ANSI flowchart symbols (Terminal, Input/Output, Process, Decision, Connectors), sequential, branching & looping flowcharts with SVG diagrams and solved Q&As.',
    keywords: [
      'ICSE Class 8 Algorithms and Flowcharts',
      'Flowchart symbols and shapes',
      'Algorithm characteristics finiteness definiteness',
      'Even Odd flowchart Class 8',
      'Loop flowchart sum of N numbers',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: WHAT IS AN ALGORITHM? CHARACTERISTICS & WRITING RULES
    // =========================================================================
    {
      id: 'c8-algo-fundamentals',
      title: '1. What Is an Algorithm? Characteristics & Rules for Writing',
      readTime: '7 min read',
      seo: {
        slug: 'icse-class-8-algorithm-definition-characteristics-rules',
        title: 'Algorithm Definition, Characteristics & Rules | ICSE Class 8',
        h1: 'Algorithms: Definition, 5 Key Characteristics & Writing Rules',
        description:
          'Learn what an algorithm is, its 5 essential characteristics (Input, Output, Definiteness, Finiteness, Effectiveness), and how to write clean step-by-step algorithms.',
        keywords: ['Algorithm definition Class 8', 'Characteristics of algorithm', 'Algorithm vs Program'],
      },
      blocks: [
        {
          heading: 'What Is an Algorithm?',
          paragraphs: [
            'An Algorithm is a finite, well-defined, step-by-step set of instructions written in simple English to solve a specific problem. Before writing code in Java or Python, programmers design an algorithm to plan the exact logic cleanly.',
            'Just like a recipe tells you the exact ingredients and ordered steps to bake a cake, an algorithm tells a computer the exact inputs, calculations, and outputs needed to solve a task.',
          ],
        },
        {
          heading: 'Five Essential Characteristics of a Good Algorithm',
          table: {
            headers: ['Characteristic', 'Meaning', 'Why It Matters'],
            rows: [
              ['1. Input', 'Accepts zero or more clearly defined inputs from the user.', 'Specifies what data the algorithm starts with (e.g., length & breadth).'],
              ['2. Output', 'Produces at least one meaningful result.', 'Every algorithm must solve the problem and give an answer.'],
              ['3. Definiteness (Unambiguity)', 'Every step must be clear, exact, and have only one interpretation.', 'Avoid vague steps like "add some numbers"; write "Sum = A + B".'],
              ['4. Finiteness', 'Must terminate after a finite number of steps.', 'Prevents infinite loops that never stop running.'],
              ['5. Effectiveness (Feasibility)', 'Each step must be simple enough to be carried out in finite time.', 'Every operation should be basic and executable by a computer.'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Golden Rules for Writing Class 8 Exam Algorithms',
            text: '1) Always begin with Step 1: START and end with the final step: STOP.\n2) Number every step sequentially (Step 1, Step 2, Step 3...).\n3) Use simple, direct action verbs: Input / Read, Calculate / Set, If...Then...Else, Print / Display.\n4) Keep algorithms language-independent (do not write Java semicolons or Scanner syntax inside an algorithm).',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: FLOWCHARTS & ALL 6 STANDARD ANSI SYMBOLS
    // =========================================================================
    {
      id: 'c8-flowchart-symbols-rules',
      title: '2. Flowcharts: Standard ANSI Symbols, Shape Descriptions & Drawing Rules',
      readTime: '9 min read',
      seo: {
        slug: 'icse-class-8-flowchart-symbols-shapes-meaning-rules',
        title: 'Flowchart Symbols, Shapes & Drawing Rules | ICSE Class 8 CS',
        h1: 'Standard Flowchart Symbols (Oval, Parallelogram, Rectangle, Diamond & Connectors)',
        description:
          'Visual reference of all 6 standard ANSI flowchart symbols, exact shape descriptions, entry/exit arrow rules, and Algorithm vs Flowchart comparison.',
        keywords: ['Flowchart symbols Class 8', 'Parallelogram in flowchart', 'Diamond decision box', 'On-page vs Off-page connector'],
      },
      blocks: [
        {
          heading: 'What Is a Flowchart? Visual Guide to All 6 Symbols',
          paragraphs: [
            'A Flowchart is a pictorial (diagrammatic) representation of an algorithm that uses standardized geometric shapes connected by directional arrows (flow lines) to show the step-by-step sequence of operations.',
          ],
          diagram: {
            id: 'c8-flowchart-symbols',
            caption: 'All 6 standard ANSI flowchart shapes — memorize the exact geometric shape, name, and arrow rule for exams',
          },
        },
        {
          heading: 'Detailed Shape-by-Shape Reference Table',
          table: {
            headers: ['Symbol Name', 'Geometric Shape', 'Primary Purpose', 'Flow Line Rule'],
            rows: [
              ['Terminal (Start / Stop)', 'Oval / Rounded Pill', 'Indicates the beginning (START) or end (STOP) of the flowchart.', 'START has 1 arrow going out; STOP has 1 arrow coming in.'],
              ['Input / Output', 'Parallelogram (slanted rectangle)', 'Used for accepting input (Input / Read) or showing output (Print / Display).', '1 flow line in, 1 flow line out.'],
              ['Process', 'Rectangle', 'Used for arithmetic calculations, formulas, and variable assignments (e.g., Area = L * B).', '1 flow line in, 1 flow line out.'],
              ['Decision (Condition)', 'Diamond (Rhombus)', 'Evaluates a Yes/No or True/False question to decide which path to follow.', '1 flow line in, 2 labeled branches out (YES/TRUE and NO/FALSE).'],
              ['Flow Lines', 'Straight lines with arrowheads', 'Connects shapes and indicates the exact direction of execution.', 'Should flow top-to-bottom or left-to-right; avoid crossing lines.'],
              ['On-Page & Off-Page Connectors', 'Small Circle (On-Page) / Pentagon (Off-Page)', 'Joins distant parts of a flowchart on the same page (Circle) or continues it onto another page (Pentagon).', 'Labeled with matching letters (A → A) or numbers (1 → 1).'],
            ],
          },
        },
        {
          heading: 'Algorithm vs. Flowchart (Common 3-Mark Exam Question)',
          table: {
            headers: ['Basis', 'Algorithm', 'Flowchart'],
            rows: [
              ['Representation', 'Written as numbered step-by-step text in plain English.', 'Drawn visually using standard geometric symbols and arrows.'],
              ['Ease of Understanding', 'Takes longer to trace complex branches and loops.', 'Easier to visualize branches, decisions, and loops at a glance.'],
              ['Modification', 'Easy to edit or insert new steps.', 'Harder to redraw when major logic changes are needed.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: SEQUENTIAL & DECISION (BRANCHING) FLOWCHARTS
    // =========================================================================
    {
      id: 'c8-flowchart-sequential-decision',
      title: '3. Worked Examples: Sequential & Decision (Branching) Flowcharts',
      readTime: '10 min read',
      seo: {
        slug: 'icse-class-8-sequential-decision-flowchart-examples',
        title: 'Sequential & Decision Flowchart Examples (Sum, Average, Even/Odd) | Class 8',
        h1: 'Worked Examples: Sequential Flow & Decision (Branching) Flowcharts',
        description:
          'Step-by-step algorithms paired with SVG flowcharts for Sum & Average of 3 Numbers (Sequential) and Checking Even or Odd (Decision Branching).',
        keywords: ['Sequential flowchart example', 'Even or odd flowchart and algorithm', 'Branching flowchart Class 8'],
      },
      blocks: [
        {
          heading: 'Example 1 (Sequential Flow): Sum & Average of Three Numbers',
          paragraphs: [
            'In a Sequential Flowchart, instructions execute strictly one after another from top to bottom with no branching or repetition. Notice how the flowchart follows the Input → Process → Output (IPO) cycle.',
          ],
          steps: [
            'START',
            'Input three numbers A, B, and C',
            'Calculate Sum = A + B + C',
            'Calculate Avg = Sum / 3',
            'Print Sum and Avg',
            'STOP',
          ],
          diagram: {
            id: 'c8-flowchart-sequential',
            caption: 'Sequential flowchart for Sum & Average of 3 numbers mapped directly to the IPO cycle',
          },
        },
        {
          heading: 'Example 2 (Decision / Branching): Check Whether a Number Is Even or Odd',
          paragraphs: [
            'A Decision Flowchart uses a Diamond box to test a condition. Here, we check the remainder when N is divided by 2 (written as N % 2 or N mod 2). If the remainder is 0, the number is Even; otherwise, it is Odd.',
          ],
          steps: [
            'START',
            'Input a number N',
            'Check: Is N % 2 == 0? (Remainder when N is divided by 2 equals 0)',
            'If YES: Print "Even" and go to Step 6',
            'If NO: Print "Odd"',
            'STOP',
          ],
          diagram: {
            id: 'c8-flowchart-decision',
            caption: 'Decision flowchart using a Diamond box with labeled YES and NO branches that merge cleanly before STOP',
          },
          callout: {
            type: 'warning',
            title: 'Common Exam Mistake to Avoid',
            text: 'Never forget to label BOTH outgoing arrows from a Decision Diamond with YES / NO (or True / False), and make sure every branch eventually leads to STOP!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: LOOPING (REPETITION) FLOWCHARTS & DRY-RUN TRACING
    // =========================================================================
    {
      id: 'c8-flowchart-loops',
      title: '4. Looping (Repetition) Flowcharts & Dry-Run Trace Table',
      readTime: '9 min read',
      seo: {
        slug: 'icse-class-8-loop-flowchart-sum-natural-numbers-dry-run',
        title: 'Loop Flowchart (Sum of 1 to N) & Dry-Run Trace Table | ICSE Class 8',
        h1: 'Repetition (Loop) Flowcharts: Counters, Accumulators & Dry-Run Tracing',
        description:
          'Understand how loops work in flowcharts using counter and accumulator variables, upward feedback arrows, and a step-by-step dry-run trace table for Sum of 1 to N.',
        keywords: ['Loop flowchart Class 8', 'Counter and accumulator flowchart', 'Sum of first N natural numbers flowchart'],
      },
      blocks: [
        {
          heading: 'How Loops Work in a Flowchart (Counter + Accumulator)',
          paragraphs: [
            'When a set of steps must repeat multiple times, we use a Loop Flowchart. Every standard loop relies on three parts: (1) Initialization (setting starting values like i = 1, Sum = 0), (2) a Condition in a Diamond box (Is i <= N?), and (3) an Update step (i = i + 1) followed by an arrow looping back to the condition.',
          ],
          bullets: [
            'Counter Variable (i): Counts how many times the loop has run (1, 2, 3, ..., N).',
            'Accumulator Variable (Sum): Stores the running total across iterations (Sum = Sum + i).',
          ],
          steps: [
            'START',
            'Input N',
            'Set i = 1 and Sum = 0',
            'Check: Is i <= N? If NO, jump to Step 7',
            'Calculate Sum = Sum + i and increment i = i + 1',
            'Repeat from Step 4',
            'Print Sum',
            'STOP',
          ],
          diagram: {
            id: 'c8-flowchart-loop',
            caption: 'Loop flowchart computing 1 + 2 + ... + N showing the upward Repeat Loop arrow returning above the Decision Diamond',
          },
        },
        {
          heading: 'Dry-Run Trace Table (Example: Input N = 4)',
          table: {
            headers: ['Iteration', 'Value of i', 'Condition (i <= 4?)', 'Action (Sum = Sum + i)', 'New i (i = i + 1)'],
            rows: [
              ['Start', '1', '—', 'Sum = 0 (initialized)', '1'],
              ['Pass 1', '1', '1 <= 4 (YES)', 'Sum = 0 + 1 = 1', '2'],
              ['Pass 2', '2', '2 <= 4 (YES)', 'Sum = 1 + 2 = 3', '3'],
              ['Pass 3', '3', '3 <= 4 (YES)', 'Sum = 3 + 3 = 6', '4'],
              ['Pass 4', '4', '4 <= 4 (YES)', 'Sum = 6 + 4 = 10', '5'],
              ['Exit', '5', '5 <= 4 (NO)', 'Loop ends → Print Sum = 10', '—'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: PRACTICE BANK (SAQs & 12 EXAM MCQs SOLVED)
    // =========================================================================
    {
      id: 'c8-algo-fc-practice',
      title: '5. Complete Practice Bank (Solved SAQs & 12 Exam MCQs)',
      readTime: '12 min read',
      seo: {
        slug: 'icse-class-8-algorithms-flowcharts-mcqs-saqs-solved',
        title: 'ICSE Class 8 Algorithms & Flowcharts Solved Questions & MCQs | Pi & Pixels',
        h1: 'Algorithms & Flowcharts — Solved SAQs & 12 MCQs (ICSE Class 8)',
        description:
          'Practice Short Answer Questions, algorithm writing drills, and 12 exam-style MCQs on flowchart symbols, branching, and loops.',
        keywords: ['Algorithms and Flowcharts MCQs Class 8', 'Flowchart shape questions', 'ICSE Class 8 Computer Studies practice'],
      },
      blocks: [
        {
          heading: 'Part A: Short Answer & Algorithm Writing Questions',
          qa: [
            {
              question: 'SAQ 1. Define an Algorithm and a Flowchart. State one advantage of each.',
              answer: '• Algorithm: A finite, step-by-step set of instructions in plain English to solve a problem. Advantage: Easy to write and edit quickly.\n• Flowchart: A diagrammatic representation of an algorithm using standard symbols and arrows. Advantage: Makes complex decisions and loops easy to visualize at a glance.',
            },
            {
              question: 'SAQ 2. Name the flowchart shape used for each of the following:\n(a) Checking if Age >= 18   (b) Calculating SI = (P * R * T) / 100   (c) Accepting user marks   (d) Continuing a flowchart onto the next page',
              answer: '(a) Diamond (Decision box)\n(b) Rectangle (Process box)\n(c) Parallelogram (Input/Output box)\n(d) Pentagon (Off-page connector)',
            },
            {
              question: 'SAQ 3. Write an algorithm to find the largest of two numbers A and B.',
              answer: 'Step 1: START\nStep 2: Input two numbers A and B\nStep 3: Check if A > B\nStep 4: If YES, Print "A is largest" and go to Step 6\nStep 5: Else, Print "B is largest"\nStep 6: STOP',
            },
            {
              question: 'SAQ 4. Write an algorithm to calculate the Simple Interest (SI = P × R × T / 100) and Total Amount.',
              answer: 'Step 1: START\nStep 2: Input Principal (P), Rate (R), and Time (T)\nStep 3: Calculate SI = (P * R * T) / 100\nStep 4: Calculate Amount = P + SI\nStep 5: Print SI and Amount\nStep 6: STOP',
            },
            {
              question: 'SAQ 5. Why is the update step (e.g., i = i + 1) essential inside a loop flowchart?',
              answer: 'Without updating the loop counter variable, the loop condition remains True forever, creating an infinite loop that violates the finiteness characteristic of an algorithm.',
            },
          ],
        },
        {
          heading: 'Part B: 12 Exam-Style MCQs',
          qa: [
            {
              question: 'MCQ 1. Which geometric shape represents START and STOP in a flowchart?\n(a) Rectangle   (b) Diamond   (c) Oval   (d) Parallelogram',
              answer: 'Correct Option: (c) Oval (Terminal symbol).',
            },
            {
              question: 'MCQ 2. Which symbol is used to read input or display output in a flowchart?\n(a) Parallelogram   (b) Rectangle   (c) Circle   (d) Diamond',
              answer: 'Correct Option: (a) Parallelogram.',
            },
            {
              question: 'MCQ 3. Which symbol is used for writing arithmetic formulas like Area = 3.14 * r * r?\n(a) Oval   (b) Diamond   (c) Parallelogram   (d) Rectangle',
              answer: 'Correct Option: (d) Rectangle (Process box).',
            },
            {
              question: 'MCQ 4. How many outgoing flow lines normally leave a Decision (Diamond) box?\n(a) 1   (b) 2 (YES and NO)   (c) 0   (d) 4',
              answer: 'Correct Option: (b) 2 (one for YES/True and one for NO/False).',
            },
            {
              question: 'MCQ 5. Which shape acts as an On-Page Connector to join flow lines on the same page?\n(a) Small Circle   (b) Pentagon   (c) Triangle   (d) Parallelogram',
              answer: 'Correct Option: (a) Small Circle.',
            },
            {
              question: 'MCQ 6. Which shape is used as an Off-Page Connector when a flowchart continues onto the next page?\n(a) Oval   (b) Small Circle   (c) Pentagon   (d) Rectangle',
              answer: 'Correct Option: (c) Pentagon.',
            },
            {
              question: 'MCQ 7. The property that an algorithm must end after a limited number of steps is called:\n(a) Definiteness   (b) Finiteness   (c) Ambiguity   (d) Looping',
              answer: 'Correct Option: (b) Finiteness.',
            },
            {
              question: 'MCQ 8. What is the standard direction of flow in a well-drawn flowchart?\n(a) Bottom to Top   (b) Right to Left   (c) Top to Bottom and Left to Right   (d) Diagonal only',
              answer: 'Correct Option: (c) Top to Bottom and Left to Right.',
            },
            {
              question: 'MCQ 9. In the loop flowchart for Sum = 1 + 2 + ... + N, what role does the variable Sum play?\n(a) Connector   (b) Accumulator   (c) Constant   (d) Terminal',
              answer: 'Correct Option: (b) Accumulator (stores the running total).',
            },
            {
              question: 'MCQ 10. How many flow lines can enter a START oval?\n(a) 0   (b) 1   (c) 2   (d) Any number',
              answer: 'Correct Option: (a) 0 (START only has 1 outgoing flow line).',
            },
            {
              question: 'MCQ 11. Which of the following is NOT a characteristic of a good algorithm?\n(a) Clear and unambiguous steps   (b) Terminates in finite steps   (c) Dependent on Java syntax   (d) Produces at least one output',
              answer: 'Correct Option: (c) Dependent on Java syntax (algorithms are language-independent).',
            },
            {
              question: 'MCQ 12. When N = 5 in the Sum of First N Natural Numbers flowchart, what is printed at the end?\n(a) 10   (b) 12   (c) 15   (d) 20',
              answer: 'Correct Option: (c) 15 (1 + 2 + 3 + 4 + 5 = 15).',
            },
          ],
        },
      ],
    },
  ],
};