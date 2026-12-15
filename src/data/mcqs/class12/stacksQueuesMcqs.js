export const c12StacksQueuesMcqs = {
  id: 'c12-stacks-queues',
  title: 'Linear Data Structures (Stacks, Queues, Circular Queues & Deques)',
  shortTitle: 'Stacks & Queues',
  description:
    'LIFO Stacks (push, pop, peek, overflow/underflow, applications), FIFO Linear Queues (front/rear pointers & false overflow), Circular Queues (modulo wrap-around arithmetic), Double-Ended Queues (Deques) & ISC Section C class-design rules.',
  questions: [
    // =========================================================================
    // SECTION 1: STACK FUNDAMENTALS, OPERATIONS & APPLICATIONS (Q1–Q9)
    // =========================================================================
    {
      id: 'C12-SQ-01',
      number: 1,
      question: 'A Stack operates on which ordering principle, and at how many ends are insertion and deletion performed?',
      options: [
        'FIFO (First In, First Out); at two opposite ends',
        'LIFO (Last In, First Out); both insertion (push) and deletion (pop) occur at a single end called TOP',
        'LILO (Last In, Last Out); at arbitrary middle indices',
        'Priority-based; insertion at rear and deletion at front',
      ],
      correctIndex: 1,
      explanation:
        'A Stack is a LIFO linear data structure where all insertions (push) and deletions (pop) take place exclusively at one open end called TOP.',
    },
    {
      id: 'C12-SQ-02',
      number: 2,
      question: 'In an array-based Stack of capacity cap (0-indexed from 0 to cap − 1) initialized with top = -1, what are the exact conditions for Stack UNDERFLOW (empty) and Stack OVERFLOW (full) respectively?',
      options: [
        'top == 0   and   top == cap',
        'top == -1   and   top == cap - 1',
        'top == -1   and   top == cap',
        'top == cap - 1   and   top == -1',
      ],
      correctIndex: 1,
      explanation:
        'When top == -1, no elements are stored (Underflow on pop). When top == cap - 1, the last valid array index is occupied (Overflow on push).',
    },
    {
      id: 'C12-SQ-03',
      number: 3,
      question: 'In a Java array-based Stack with top initialized to -1, which single statement correctly pushes value v onto stack array st[] (assuming no overflow)?',
      options: [
        'st[top++] = v;',
        'st[++top] = v;',
        'st[top--] = v;',
        'st[--top] = v;',
      ],
      correctIndex: 1,
      explanation:
        'Because top starts at -1, it must be pre-incremented (++top) BEFORE storing the element so the first element lands at st[0]. Post-increment st[top++] would try to write st[-1] and throw ArrayIndexOutOfBoundsException.',
    },
    {
      id: 'C12-SQ-04',
      number: 4,
      question: 'In the same array-based Stack (top pointing to the current topmost element), which statement correctly removes and returns the top element (assuming no underflow)?',
      options: [
        'return st[--top];',
        'return st[top--];',
        'return st[++top];',
        'return st[top - 1];',
      ],
      correctIndex: 1,
      explanation:
        'Post-decrement st[top--] reads the current topmost element st[top] first, and then decrements top by 1 so it points to the new top element underneath.',
    },
    {
      id: 'C12-SQ-05',
      number: 5,
      question: 'An initially empty Stack executes the following sequence of operations:\npush(10), push(20), pop(), push(30), push(40), pop(), pop(), push(50)\nWhat element is currently at the TOP of the stack, and how many elements remain?',
      options: [
        'Top = 50; 2 elements remain (10, 50)',
        'Top = 50; 3 elements remain (10, 30, 50)',
        'Top = 30; 2 elements remain (10, 30)',
        'Top = 50; 1 element remains (50)',
      ],
      correctIndex: 0,
      explanation:
        'Trace: [10] → [10,20] → pop 20: [10] → [10,30] → [10,30,40] → pop 40: [10,30] → pop 30: [10] → push 50: [10,50]. Top is 50 with 2 elements remaining.',
    },
    {
      id: 'C12-SQ-06',
      number: 6,
      question: 'How does the peek() operation differ from pop() on a Stack?',
      options: [
        'peek() deletes the bottom element whereas pop() deletes the top element',
        'peek() returns the top element WITHOUT modifying top or removing it; pop() returns AND removes the top element',
        'peek() inserts an element without checking overflow',
        'peek() reverses the entire stack',
      ],
      correctIndex: 1,
      explanation:
        'peek() is a read-only inspection of st[top] (leaving top unchanged), whereas pop() retrieves st[top] and decrements top.',
    },
    {
      id: 'C12-SQ-07',
      number: 7,
      question: 'Which of the following is NOT a classic application of a Stack?',
      options: [
        'Managing recursive function call frames (JVM Call Stack)',
        'Infix-to-Postfix conversion and Postfix expression evaluation',
        'Browser Back button / Undo-Redo history & balanced parenthesis checking',
        'First-Come-First-Served (FCFS) CPU & print spooler job scheduling',
      ],
      correctIndex: 3,
      explanation:
        'FCFS CPU scheduling and printer spooling require FIFO fairness, which is implemented with a Queue — not a Stack.',
    },
    {
      id: 'C12-SQ-08',
      number: 8,
      question: 'What is the time complexity of push(), pop(), and peek() on an array-based Stack?',
      options: [
        'O(n) for push, O(1) for pop',
        'O(1) for all three operations',
        'O(log n) for push and pop',
        'O(n) for all three operations',
      ],
      correctIndex: 1,
      explanation:
        'Because push, pop, and peek only index st[top] and increment/decrement top without shifting any elements, all three execute in constant O(1) time.',
    },
    {
      id: 'C12-SQ-09',
      number: 9,
      question: 'If characters of the string "PIXEL" are pushed onto a Stack one by one from left to right and then popped until empty, what string is produced?',
      options: [
        'PIXEL',
        'LEXIP',
        'XIPEL',
        'LEPIX',
      ],
      correctIndex: 1,
      explanation:
        'LIFO naturally reverses sequence order: pushing P, I, X, E, L and popping yields L, E, X, I, P → "LEXIP".',
    },

    // =========================================================================
    // SECTION 2: LINEAR (SIMPLE) QUEUE & FALSE OVERFLOW (Q10–Q16)
    // =========================================================================
    {
      id: 'C12-SQ-10',
      number: 10,
      question: 'In a standard Linear Queue (FIFO), at which ends do insertion (enqueue) and deletion (dequeue) take place?',
      options: [
        'Both insertion and deletion happen at the FRONT end',
        'Insertion happens at the REAR end, and deletion happens at the FRONT end',
        'Insertion happens at the FRONT end, and deletion happens at the REAR end',
        'Both insertion and deletion happen at the REAR end',
      ],
      correctIndex: 1,
      explanation:
        'A Queue follows First-In, First-Out (FIFO): new elements always enter at the REAR and depart from the FRONT.',
    },
    {
      id: 'C12-SQ-11',
      number: 11,
      question: 'In an ISC Linear Queue array Q[] of capacity cap where BOTH front and rear are initialized to -1 (empty state), what MUST happen when inserting the VERY FIRST element?',
      options: [
        'Only rear is incremented to 0; front remains -1',
        'Both front and rear are set to 0, then Q[0] = val',
        'front is set to cap - 1 and rear is set to 0',
        'Only front is set to 0; rear remains -1',
      ],
      correctIndex: 1,
      explanation:
        'When inserting into an empty queue (front == -1 && rear == -1), setting both front = 0 and rear = 0 ensures front points to the valid first element ready for future deletions.',
    },
    {
      id: 'C12-SQ-12',
      number: 12,
      question: 'In an ISC Linear Queue using convention front = 0, rear = 0 initially (where elements occupy indices front to rear − 1, common in CISCE Board papers), what condition indicates an EMPTY queue?',
      options: [
        'front == -1',
        'front == rear',
        'rear == cap - 1',
        'front == 0 && rear == cap',
      ],
      correctIndex: 1,
      explanation:
        'Under the ISC convention where front = 0, rear = 0 (enqueue writes Q[rear++] and dequeue reads Q[front++]), the queue is empty whenever front == rear (0 active elements).',
    },
    {
      id: 'C12-SQ-13',
      number: 13,
      question: 'In an array-based Linear Queue with front = -1, rear = -1, suppose the LAST remaining element is deleted (i.e., front == rear before deletion). What should be done after retrieving Q[front]?',
      options: [
        'Increment rear by 1',
        'Reset both front = -1 and rear = -1 to restore the clean empty state',
        'Set front = cap and rear = 0',
        'Decrement front by 1',
      ],
      correctIndex: 1,
      explanation:
        'Resetting front = -1 and rear = -1 when the single remaining element is removed reclaims the entire array cleanly and prevents front from crossing past rear.',
    },
    {
      id: 'C12-SQ-14',
      number: 14,
      question: 'What is "False Overflow" (also called Queue Drift) in a non-circular Linear Queue?',
      options: [
        'Attempting to pop from an empty stack',
        'rear reaches cap - 1 so insertion reports Overflow, EVEN THOUGH earlier deletions left vacant slots at the front of the array (indices 0 to front - 1)',
        'Inserting duplicate values into a queue',
        'When front becomes negative after an insertion',
      ],
      correctIndex: 1,
      explanation:
        'In a linear array queue, front and rear only advance rightward. Once rear hits cap - 1, no further enqueues are possible even if several slots before front are empty — this is False Overflow.',
    },
    {
      id: 'C12-SQ-15',
      number: 15,
      question: 'A Linear Queue (cap = 5, front = -1, rear = -1) performs: enqueue(A), enqueue(B), enqueue(C), dequeue(), enqueue(D), dequeue(). What are the values of front, rear, and the remaining elements?',
      options: [
        'front = 1, rear = 3; remaining: B, C, D',
        'front = 2, rear = 3; remaining: C, D',
        'front = 0, rear = 1; remaining: C, D',
        'front = 2, rear = 4; remaining: C, D',
      ],
      correctIndex: 1,
      explanation:
        'After A(0), B(1), C(2): front=0, rear=2. Dequeue A → front=1. Enqueue D(3) → rear=3. Dequeue B → front=2. Remaining elements are Q[2]=C and Q[3]=D.',
    },
    {
      id: 'C12-SQ-16',
      number: 16,
      question: 'If a non-empty Linear Queue has inclusive indices front and rear (front <= rear), how many elements are currently stored in the queue?',
      options: [
        'rear - front',
        'rear - front + 1',
        'front - rear + 1',
        'cap - rear',
      ],
      correctIndex: 1,
      explanation:
        'Since both front and rear point to occupied elements inclusively, the count is rear − front + 1 (e.g., front = 2, rear = 5 holds indices 2, 3, 4, 5 → 4 elements).',
    },

    // =========================================================================
    // SECTION 3: CIRCULAR QUEUE & MODULO WRAP-AROUND ARITHMETIC (Q17–Q23)
    // =========================================================================
    {
      id: 'C12-SQ-17',
      number: 17,
      question: 'What primary problem of a Linear Queue does a Circular Queue solve?',
      options: [
        'It allows elements to be sorted automatically upon insertion',
        'It eliminates False Overflow by wrapping rear (and front) from index cap − 1 back around to index 0 using modulo arithmetic',
        'It increases the array size dynamically at runtime',
        'It allows random access deletion from the middle of the queue in O(1)',
      ],
      correctIndex: 1,
      explanation:
        'By treating the array as a ring via (index + 1) % cap, a Circular Queue reuses vacated front slots instead of reporting False Overflow.',
    },
    {
      id: 'C12-SQ-18',
      number: 18,
      question: 'In a Circular Queue of capacity cap (0-indexed, initialized with front = -1, rear = -1), which condition accurately detects Queue FULL (Overflow)?',
      options: [
        'rear == cap - 1',
        'front == rear',
        '(rear + 1) % cap == front',
        '(front + 1) % cap == rear',
      ],
      correctIndex: 2,
      explanation:
        'A Circular Queue is full when advancing rear by one circular step would collide with front: (rear + 1) % cap == front (which handles both front = 0, rear = cap − 1 AND any wrapped case like rear = 2, front = 3).',
    },
    {
      id: 'C12-SQ-19',
      number: 19,
      question: 'In a Circular Queue of capacity cap, how are rear (during enqueue) and front (during dequeue of a non-last element) updated?',
      options: [
        'rear = rear + 1;   front = front + 1;',
        'rear = (rear + 1) % cap;   front = (front + 1) % cap;',
        'rear = (rear - 1) % cap;   front = (front - 1) % cap;',
        'rear = rear % (cap + 1);   front = front % (cap + 1);',
      ],
      correctIndex: 1,
      explanation:
        'Modulo cap wraps cap − 1 cleanly to 0: when rear = cap − 1, (cap − 1 + 1) % cap = 0.',
    },
    {
      id: 'C12-SQ-20',
      number: 20,
      question: 'A Circular Queue has capacity cap = 5 (indices 0..4) with front = 3 and rear = 4 (holding 2 elements). Two new elements X and Y are enqueued. What are the new values of front and rear?',
      options: [
        'front = 3, rear = 1',
        'front = 3, rear = 6',
        'front = 0, rear = 1',
        'Overflow occurs on Y',
      ],
      correctIndex: 0,
      explanation:
        'Enqueue X: rear = (4 + 1) % 5 = 0. Enqueue Y: rear = (0 + 1) % 5 = 1. Next check: (1 + 1) % 5 = 2 != 3, so no overflow occurs. Final pointers: front = 3, rear = 1 (4 elements at indices 3, 4, 0, 1).',
    },
    {
      id: 'C12-SQ-21',
      number: 21,
      question: 'A Circular Queue of capacity cap = 6 currently has front = 4 and rear = 1 (both inclusive). How many elements are currently stored in the queue?',
      options: [
        '3 elements',
        '4 elements',
        '5 elements',
        '2 elements',
      ],
      correctIndex: 1,
      explanation:
        'Occupied indices are 4, 5, 0, and 1 — total 4 elements. Using the general circular count formula: ((rear - front + cap) % cap) + 1 = ((1 - 4 + 6) % 6) + 1 = 3 + 1 = 4.',
    },
    {
      id: 'C12-SQ-22',
      number: 22,
      question: 'A Circular Queue of capacity cap = 4 (front = -1, rear = -1) executes: enqueue(1), enqueue(2), enqueue(3), enqueue(4), dequeue(), dequeue(), enqueue(5). At which index is 5 stored?',
      options: [
        'Index 0',
        'Index 2',
        'Index 3',
        'Index 4',
      ],
      correctIndex: 0,
      explanation:
        'After 4 enqueues: front = 0, rear = 3. Two dequeues move front from 0 → 1 → 2 (indices 0 and 1 are now free). Enqueue(5) advances rear = (3 + 1) % 4 = 0, storing 5 at index 0.',
    },
    {
      id: 'C12-SQ-23',
      number: 23,
      question: 'In a Circular Queue using front = -1, rear = -1, suppose front == 2 and rear == 2 (one element left). What happens if dequeue() executes?',
      options: [
        'front becomes 3 while rear remains 2',
        'The element at index 2 is returned, and both front and rear are reset to -1',
        'Underflow error is triggered because front == rear',
        'front becomes (2 + 1) % cap and rear becomes -1',
      ],
      correctIndex: 1,
      explanation:
        'When front == rear (and not -1), exactly one element remains. After extracting Q[front], resetting front = -1 and rear = -1 marks the Circular Queue empty.',
    },

    // =========================================================================
    // SECTION 4: DOUBLE-ENDED QUEUE (DEQUE) & ISC SECTION C DESIGN (Q24–Q30)
    // =========================================================================
    {
      id: 'C12-SQ-24',
      number: 24,
      question: 'What defines a Double-Ended Queue (Deque)?',
      options: [
        'A queue that holds exactly two elements at a time',
        'A linear data structure in which insertion AND deletion can be performed at BOTH ends (front and rear)',
        'Two separate queues linked together end-to-end',
        'A queue where elements are deleted only from the middle',
      ],
      correctIndex: 1,
      explanation:
        'A Deque (pronounced "deck") supports four core operations: addFront, addRear, removeFront, and removeRear — generalizing both Stacks and Queues.',
    },
    {
      id: 'C12-SQ-25',
      number: 25,
      question: 'Which pair correctly distinguishes the two restricted variants of a Deque?',
      options: [
        'Input-Restricted Deque allows insertion at BOTH ends and deletion at ONE end; Output-Restricted allows deletion at BOTH ends',
        'Input-Restricted Deque allows insertion at ONLY ONE end (rear) and deletion at BOTH ends; Output-Restricted Deque allows deletion at ONLY ONE end (front) and insertion at BOTH ends',
        'Both variants prohibit insertion at the rear',
        'Input-Restricted Deque cannot behave like a Queue',
      ],
      correctIndex: 1,
      explanation:
        'Input-Restricted = 1 input end, 2 output ends. Output-Restricted = 2 input ends, 1 output end.',
    },
    {
      id: 'C12-SQ-26',
      number: 26,
      question: 'How can a standard Deque simulate a LIFO Stack using only one end of the array?',
      options: [
        'Use addRear() for push and removeFront() for pop',
        'Use addRear() for push and removeRear() for pop (or addFront() + removeFront())',
        'Use addFront() for push and removeRear() for pop',
        'A Deque cannot simulate a Stack',
      ],
      correctIndex: 1,
      explanation:
        'Inserting and deleting at the SAME end (addRear + removeRear, or addFront + removeFront) produces strict LIFO Stack behavior.',
    },
    {
      id: 'C12-SQ-27',
      number: 27,
      question: 'In a non-circular ISC Section C Deque (like class WordPile or Diary) where front starts at 0 and rear starts at 0, under what condition can pushFront(v) insert an element at the front WITHOUT shifting elements?',
      options: [
        'Whenever rear < cap',
        'Whenever front > 0 (meaning earlier popFront() calls freed space before front, so Q[--front] = v works)',
        'Whenever front == 0',
        'Whenever front == rear == cap - 1',
      ],
      correctIndex: 1,
      explanation:
        'In a linear ISC Deque without wrap-around, insertion at the front is only possible if front > 0 (space exists at index front − 1); if front == 0, addFront reports "FULL FROM FRONT".',
    },
    {
      id: 'C12-SQ-28',
      number: 28,
      question: 'In a Circular Deque of capacity cap, when front == 0 and the deque is NOT full, what index does front wrap to when executing addFront(val)?',
      options: [
        '-1',
        'cap',
        'cap - 1',
        '1',
      ],
      correctIndex: 2,
      explanation:
        'Stepping backward circularly from index 0 wraps to cap − 1 via front = (front - 1 + cap) % cap. Adding cap before % cap avoids negative modulo results in Java!',
    },
    {
      id: 'C12-SQ-29',
      number: 29,
      question: 'In ISC Class 12 Section C Stack/Queue coding questions (e.g., returning int, char, or String on pop/delete), what is the standard board convention when Underflow occurs?',
      options: [
        'Terminate the JVM with System.exit(0)',
        'Print an appropriate underflow message (if asked) and return the specified sentinel value such as -999, -9999, \'\\\\\', or "$$"',
        'Always throw a custom checked exception',
        'Automatically insert 0 and return it',
      ],
      correctIndex: 1,
      explanation:
        'ISC Section C specifications explicitly state a sentinel return value on underflow (commonly -999 / -9999 for int, \'\\\\\' for char, or "$$" for String) — never use System.exit(0) in class methods.',
    },
    {
      id: 'C12-SQ-30',
      number: 30,
      question: 'When implementing a display() method for a non-empty Stack (elements at indices 0..top) to print elements from TOP to BOTTOM, which loop header is correct?',
      options: [
        'for (int i = 0; i <= top; i++)',
        'for (int i = top; i >= 0; i--)',
        'for (int i = cap - 1; i >= top; i--)',
        'for (int i = top; i > 0; i--)',
      ],
      correctIndex: 1,
      explanation:
        'Starting at i = top and decrementing down to i >= 0 visits every element from the topmost item down to the bottom at index 0. Stopping at i > 0 would miss the bottom element st[0].',
    },
  ],
};