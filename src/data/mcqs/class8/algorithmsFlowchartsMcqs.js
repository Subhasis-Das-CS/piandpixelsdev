export const c8AlgorithmsFlowchartsMcqs = {
  id: 'c8-algorithms-flowcharts',
  title: 'Algorithms & Flowcharts',
  shortTitle: 'Algorithms & Flowcharts',
  description:
    'Algorithm characteristics & writing rules, all 6 standard ANSI flowchart symbols, arrow rules, sequential/branching/loop flowcharts, and dry-run tracing.',
  questions: [
    {
      id: 'C8-AF-01',
      number: 1,
      question: 'Which of the following best defines an Algorithm?',
      options: [
        'A compiled Java program with semicolons and curly braces',
        'A finite, well-defined, step-by-step set of instructions in plain English to solve a problem',
        'A hardware circuit inside the CPU that executes calculations',
        'A diagram drawn only using circles and squares',
      ],
      correctIndex: 1,
      explanation:
        'An algorithm is a finite, unambiguous, step-by-step logical procedure written in simple English before coding in any programming language.',
    },
    {
      id: 'C8-AF-02',
      number: 2,
      question: 'The characteristic requiring every step of an algorithm to be clear, exact, and have only ONE meaning is called:',
      options: [
        'Finiteness',
        'Input',
        'Definiteness (Unambiguity)',
        'Looping',
      ],
      correctIndex: 2,
      explanation:
        'Definiteness ensures there is zero ambiguity—every instruction specifies an exact operation (e.g., "Sum = A + B" instead of "add some values").',
    },
    {
      id: 'C8-AF-03',
      number: 3,
      question: 'The property that an algorithm MUST terminate after a limited number of steps is known as:',
      options: [
        'Definiteness',
        'Finiteness',
        'Effectiveness',
        'Scalability',
      ],
      correctIndex: 1,
      explanation:
        'Finiteness guarantees that an algorithm always reaches STOP after a finite number of steps and never runs forever.',
    },
    {
      id: 'C8-AF-04',
      number: 4,
      question: 'Which of the following is NOT a characteristic of a good algorithm?',
      options: [
        'Produces at least one meaningful output',
        'Each step is feasible and executable in finite time',
        'Must be written strictly using Java or Python syntax',
        'Terminates after a finite number of steps',
      ],
      correctIndex: 2,
      explanation:
        'Algorithms are language-independent—they are written in plain English so the same logic can later be coded in Java, Python, or any language.',
    },
    {
      id: 'C8-AF-05',
      number: 5,
      question: 'According to the standard characteristics of an algorithm, how many inputs and outputs should it have?',
      options: [
        'Zero or more inputs, and at least one output',
        'Always exactly two inputs, and zero outputs',
        'At least one input, and zero outputs',
        'Infinite inputs, and infinite outputs',
      ],
      correctIndex: 0,
      explanation:
        'An algorithm takes zero or more clearly defined inputs and must produce at least one meaningful output.',
    },
    {
      id: 'C8-AF-06',
      number: 6,
      question: 'Every properly formatted Class 8 exam algorithm begins with Step 1 and ends with the final step labeled as:',
      options: [
        'OPEN and CLOSE',
        'RUN and EXIT',
        'BEGIN and RETURN',
        'START and STOP',
      ],
      correctIndex: 3,
      explanation:
        'Standard numbered algorithms always begin with Step 1: START and end with the final step: STOP.',
    },
    {
      id: 'C8-AF-07',
      number: 7,
      question: 'What is a Flowchart?',
      options: [
        'A spreadsheet chart showing monthly sales percentages',
        'A pictorial representation of an algorithm using standard geometric symbols and directional arrows',
        'A list of syntax errors found by a compiler',
        'A text paragraph describing computer hardware',
      ],
      correctIndex: 1,
      explanation:
        'A flowchart visually represents an algorithm’s logic using standardized ANSI shapes connected by flow lines.',
    },
    {
      id: 'C8-AF-08',
      number: 8,
      question: 'Which geometric shape is used as the Terminal symbol (START / STOP) in a flowchart?',
      options: [
        'Rectangle',
        'Diamond',
        'Oval (Rounded Pill)',
        'Parallelogram',
      ],
      correctIndex: 2,
      explanation:
        'An Oval (or rounded pill) is the Terminal symbol marking the start and end of a flowchart.',
    },
    {
      id: 'C8-AF-09',
      number: 9,
      question: 'Which standard flowchart symbol is used for both reading Input and displaying Output?',
      options: [
        'Parallelogram',
        'Rectangle',
        'Small Circle',
        'Diamond',
      ],
      correctIndex: 0,
      explanation:
        'A Parallelogram (slanted rectangle) represents all Input (Input/Read) and Output (Print/Display) operations.',
    },
    {
      id: 'C8-AF-10',
      number: 10,
      question: 'Which shape represents a Process box used for calculations and variable assignments?',
      options: [
        'Oval',
        'Diamond',
        'Parallelogram',
        'Rectangle',
      ],
      correctIndex: 3,
      explanation:
        'A Rectangle is the Process box used for arithmetic formulas and assignments like Area = L * B or Sum = Sum + i.',
    },
    {
      id: 'C8-AF-11',
      number: 11,
      question: 'Which geometric shape is used for a Decision (Condition) box that asks a Yes/No or True/False question?',
      options: [
        'Rectangle',
        'Diamond (Rhombus)',
        'Parallelogram',
        'Pentagon',
      ],
      correctIndex: 1,
      explanation:
        'A Diamond (Rhombus) evaluates a condition and branches execution down either the YES/True or NO/False path.',
    },
    {
      id: 'C8-AF-12',
      number: 12,
      question: 'How many flow lines enter and normally leave a Decision (Diamond) box?',
      options: [
        '2 in, 1 out',
        '1 in, 2 labeled branches out (YES/TRUE and NO/FALSE)',
        '0 in, 2 out',
        '1 in, 1 out',
      ],
      correctIndex: 1,
      explanation:
        'A Decision box receives 1 incoming flow line and branches into 2 clearly labeled outgoing lines: YES (True) and NO (False).',
    },
    {
      id: 'C8-AF-13',
      number: 13,
      question: 'How many incoming flow lines are allowed to enter a START oval?',
      options: [
        '0',
        '1',
        '2',
        'Any number',
      ],
      correctIndex: 0,
      explanation:
        'START is the entry point of the flowchart—it has 0 incoming lines and exactly 1 outgoing flow line.',
    },
    {
      id: 'C8-AF-14',
      number: 14,
      question: 'How many outgoing flow lines leave a STOP oval?',
      options: [
        '0',
        '1',
        '2',
        '3',
      ],
      correctIndex: 0,
      explanation:
        'STOP marks the termination of the flowchart—it receives flow lines coming in and has 0 outgoing lines.',
    },
    {
      id: 'C8-AF-15',
      number: 15,
      question: 'Which symbol acts as an On-Page Connector to join distant parts of a flowchart on the SAME page?',
      options: [
        'Small Circle',
        'Pentagon',
        'Parallelogram',
        'Diamond',
      ],
      correctIndex: 0,
      explanation:
        'A Small Circle labeled with a matching letter or number (e.g., A → A) connects distant sections on the same page without messy crossing lines.',
    },
    {
      id: 'C8-AF-16',
      number: 16,
      question: 'When a large flowchart runs out of space and continues onto the NEXT page, which symbol is used?',
      options: [
        'Oval',
        'Small Circle',
        'Pentagon (Off-Page Connector)',
        'Rectangle',
      ],
      correctIndex: 2,
      explanation:
        'A Pentagon (home-plate shape) is the standard Off-Page Connector used to continue a flowchart onto another page.',
    },
    {
      id: 'C8-AF-17',
      number: 17,
      question: 'What is the standard recommended direction of flow lines in a well-drawn flowchart?',
      options: [
        'Bottom to Top only',
        'Right to Left only',
        'Top to Bottom and Left to Right',
        'Diagonal lines crossing each other',
      ],
      correctIndex: 2,
      explanation:
        'Standard flowcharts flow cleanly from Top to Bottom and Left to Right, avoiding intersecting flow lines whenever possible.',
    },
    {
      id: 'C8-AF-18',
      number: 18,
      question: 'Why are matching letters (like A and A) written inside pairs of Connector symbols?',
      options: [
        'To store user input values',
        'To clearly show which exit connector links to which entry point',
        'To replace the START and STOP ovals',
        'To multiply two variables',
      ],
      correctIndex: 1,
      explanation:
        'Matching labels (A → A or 1 → 1) indicate the exact jump destination when multiple connectors appear in a complex flowchart.',
    },
    {
      id: 'C8-AF-19',
      number: 19,
      question: 'Compared to a Flowchart, what is a key advantage of writing an Algorithm?',
      options: [
        'An algorithm is much easier and faster to edit when logic changes',
        'An algorithm uses colorful geometric boxes',
        'An algorithm does not need a STOP step',
        'An algorithm executes directly on the CPU without coding',
      ],
      correctIndex: 0,
      explanation:
        'Editing numbered text lines in an algorithm is quick and simple, whereas redrawing a large flowchart after major changes is time-consuming.',
    },
    {
      id: 'C8-AF-20',
      number: 20,
      question: 'In a Sequential Flowchart (such as finding the Sum and Average of 3 numbers), how do instructions execute?',
      options: [
        'In random order determined by the user',
        'Strictly one after another from top to bottom with no branching or loops',
        'Only if a Diamond condition evaluates to True',
        'Repeatedly until a counter reaches zero',
      ],
      correctIndex: 1,
      explanation:
        'A sequential flowchart follows a straight top-to-bottom IPO path (Input → Process → Output) with zero decisions or repetitions.',
    },
    {
      id: 'C8-AF-21',
      number: 21,
      question: 'Which flowchart symbol should enclose the step:  SI = (P * R * T) / 100  ?',
      options: [
        'Oval',
        'Parallelogram',
        'Diamond',
        'Rectangle',
      ],
      correctIndex: 3,
      explanation:
        'Calculating Simple Interest is an arithmetic processing step, so it belongs inside a Rectangle (Process box).',
    },
    {
      id: 'C8-AF-22',
      number: 22,
      question: 'Which flowchart symbol should enclose the step:  Is Age >= 18?  ?',
      options: [
        'Rectangle',
        'Parallelogram',
        'Diamond',
        'Small Circle',
      ],
      correctIndex: 2,
      explanation:
        'Testing whether Age >= 18 is a True/False condition that chooses between two outcomes, so it must go inside a Diamond (Decision box).',
    },
    {
      id: 'C8-AF-23',
      number: 23,
      question: 'Which flowchart symbol should enclose the steps  Input A, B, C  and  Print Avg  ?',
      options: [
        'Rectangle',
        'Parallelogram',
        'Oval',
        'Pentagon',
      ],
      correctIndex: 1,
      explanation:
        'Both accepting inputs from the user and displaying results use the Parallelogram (Input/Output) symbol.',
    },
    {
      id: 'C8-AF-24',
      number: 24,
      question: 'In a Decision Flowchart checking whether a number N is Even or Odd, which condition is placed inside the Diamond box?',
      options: [
        'Is N / 2 == 0?',
        'Is N + 2 == 0?',
        'Is N % 2 == 0?',
        'Is N * 2 == 0?',
      ],
      correctIndex: 2,
      explanation:
        'The modulus operator (N % 2 or N mod 2) gives the remainder when N is divided by 2. If the remainder equals 0, N is Even.',
    },
    {
      id: 'C8-AF-25',
      number: 25,
      question: 'Trace the Even/Odd flowchart:\nInput N = 17\nDiamond: Is N % 2 == 0?\nYES → Print "Even" | NO → Print "Odd"\nWhat is printed?',
      options: [
        'Even',
        'Odd',
        '17',
        '0',
      ],
      correctIndex: 1,
      explanation:
        '17 divided by 2 leaves remainder 1 (17 % 2 == 1 ≠ 0), so the condition is NO and the flowchart follows the NO branch to print "Odd".',
    },
    {
      id: 'C8-AF-26',
      number: 26,
      question: 'What are the three essential components required to build a proper Loop (Repetition) in a flowchart?',
      options: [
        'Start, Connector, and Pentagon',
        'Input, Print, and Average',
        'Initialization, Loop Condition (Diamond), and Update Step',
        'Two START ovals and one STOP oval',
      ],
      correctIndex: 2,
      explanation:
        'Every controlled loop requires: (1) Initialization (e.g., i = 1), (2) a Condition inside a Diamond (e.g., i <= N?), and (3) an Update step (e.g., i = i + 1) looping back.',
    },
    {
      id: 'C8-AF-27',
      number: 27,
      question: 'In the loop flowchart computing Sum = 1 + 2 + ... + N, what role does the variable Sum (updated via Sum = Sum + i) play?',
      options: [
        'Counter variable',
        'Accumulator variable',
        'Connector label',
        'Terminal constant',
      ],
      correctIndex: 1,
      explanation:
        'Sum is the Accumulator (stores the running total across iterations), while i is the Counter (tracks the current pass 1, 2, ..., N).',
    },
    {
      id: 'C8-AF-28',
      number: 28,
      question: 'What happens if you accidentally forget the update step (i = i + 1) inside a loop flowchart where i starts at 1 and the condition is i <= 5?',
      options: [
        'The flowchart immediately prints 5 and stops',
        'The flowchart skips the loop completely',
        'It creates an infinite loop, violating the Finiteness characteristic',
        'The Diamond turns into a Rectangle',
      ],
      correctIndex: 2,
      explanation:
        'Without incrementing i, i remains 1 forever, so i <= 5 stays True endlessly—causing an infinite loop that violates Finiteness.',
    },
    {
      id: 'C8-AF-29',
      number: 29,
      question: 'Dry-run the Sum of First N Natural Numbers flowchart for N = 5:\nSet i = 1, Sum = 0\nWhile i <= N: Sum = Sum + i; i = i + 1\nPrint Sum\nWhat value is printed?',
      options: [
        '10',
        '12',
        '15',
        '20',
      ],
      correctIndex: 2,
      explanation:
        'Pass 1: Sum=1; Pass 2: Sum=3; Pass 3: Sum=6; Pass 4: Sum=10; Pass 5: Sum=15; then i becomes 6 (6 <= 5 is NO) and 15 is printed.',
    },
    {
      id: 'C8-AF-30',
      number: 30,
      question: 'Dry-run this loop flowchart for N = 4:\nSet i = 1, P = 1\nWhile i <= N: P = P * i; i = i + 1\nPrint P\nWhat value is printed?',
      options: [
        '10',
        '12',
        '16',
        '24',
      ],
      correctIndex: 3,
      explanation:
        'Pass 1: P = 1×1 = 1 (i=2); Pass 2: P = 1×2 = 2 (i=3); Pass 3: P = 2×3 = 6 (i=4); Pass 4: P = 6×4 = 24 (i=5). Loop exits and prints 24 (4!).',
    },
  ],
};