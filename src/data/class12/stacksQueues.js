export const stacksQueuesTopic = {
  id: 'c12-stacks-queues',
  title: 'Linear Data Structures: Stacks, Queues, Circular Queues & Deques',
  seo: {
    slug: 'isc-class-12-stacks-queues-circular-queues-deques-java',
    title: 'Stacks, Queues, Circular Queues & Deques in Java | ISC Class 12 CS Notes',
    h1: 'Linear Data Structures: Stacks, Linear Queues, Circular Queues & Deques — ISC Class 12 CS',
    description:
      'Complete ISC Class 12 Computer Science notes on Stacks (LIFO), Simple Queues (FIFO), Circular Queues (modulo wrap-around), Double-Ended Queues (Deques), SVG diagrams, ISC Section C Java programs, and 20 solved MCQs.',
    keywords: [
      'ISC Class 12 Computer Science',
      'Stack LIFO Java ISC Section C',
      'Linear Queue vs Circular Queue',
      'Double Ended Queue Deque Java ISC',
      'WordPile CrateRack PrintSpooler ISC',
      'Circular Queue modulo wrap around',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: STACKS (LIFO) — OPERATIONS, BOUNDARY CONDITIONS & APPLICATIONS
    // =========================================================================
    {
      id: 'c12-ds-stacks',
      title: '1. Stacks (LIFO): Operations, Overflow/Underflow, Algorithms & Applications',
      readTime: '11 min read',
      seo: {
        slug: 'isc-class-12-stack-lifo-push-pop-peek-java',
        title: 'Stack (LIFO) Push, Pop, Peek, Overflow & Underflow in Java | ISC Class 12',
        h1: 'Stacks (LIFO Data Structure): Push, Pop, Peek, Boundary Conditions & Applications',
        description:
          'Visual guide to array-based Stacks in Java covering top = -1 initialization, push/pop/peek O(1) operations, Overflow/Underflow rules, and real-world system applications.',
        keywords: ['Stack LIFO Java', 'Stack Overflow Underflow', 'Push Pop Peek algorithms', 'JVM Call Stack'],
      },
      blocks: [
        {
          heading: 'What Is a Stack? (LIFO — Last-In, First-Out)',
          paragraphs: [
            'A Stack is a restricted linear data structure in which ALL insertions (push) and deletions (pop) occur strictly at ONE single end called the TOP. Because the most recently inserted element is always the first one removed, a Stack follows the LIFO (Last-In, First-Out) — equivalently FILO (First-In, Last-Out) — principle.',
          ],
          diagram: {
            id: 'ds-stack-lifo',
            caption: 'Array-based Stack of capacity 4 showing Underflow (top = -1), push(), pop(), and Overflow (top == cap - 1)',
          },
          table: {
            headers: ['Operation / State', 'Boundary Condition (0-Based Array of Size cap)', 'Exact Java Action', 'Time Complexity'],
            rows: [
              ['Empty / Underflow (isEmpty)', 'top == -1', 'Cannot pop or peek; return sentinel (e.g., -999 or "\\\\")', '$O(1)$'],
              ['Full / Overflow (isFull)', 'top == cap - 1', 'Cannot push; print overflow message', '$O(1)$'],
              ['push(x)', 'Check top == cap - 1 first', 'S[++top] = x;  (increment top FIRST, then store)', '$O(1)$'],
              ['pop()', 'Check top == -1 first', 'return S[top--];  (read element FIRST, then decrement top)', '$O(1)$'],
              ['peek() / top()', 'Check top == -1 first', 'return S[top];  (inspect top WITHOUT removing)', '$O(1)$'],
              ['Current Element Count', 'Always valid', 'count = top + 1', '$O(1)$'],
            ],
          },
          bullets: [
            'System Memory Management (ISC Favorite!): Managing Function Calls & Recursion — every method call pushes an Activation Record (Stack Frame storing local variables, parameters, and return address) onto the JVM Call Stack and pops it upon return.',
            'Expression Parsing & Evaluation: Converting Infix to Postfix/Prefix and evaluating Postfix/Prefix expressions in $O(n)$ time.',
            'Undo/Redo & Backtracking: Browser Back history, text editor Undo buffers, matching balanced parentheses { [ ( ) ] }, and Depth-First Search (DFS) / maze backtracking.',
          ],
        },
        {
          heading: 'Complete Array-Based Stack Reference Class (Java)',
          codeTitle: 'ArrayStack.java (isEmpty, isFull, push, pop, peek & top-to-bottom display)',
          code: `class ArrayStack {
    int[] st;
    int cap;
    int top;

    ArrayStack(int c) {
        cap = c;
        st = new int[cap];
        top = -1;
    }

    boolean isEmpty() {
        return top == -1;
    }

    boolean isFull() {
        return top == cap - 1;
    }

    void push(int x) {
        if (isFull()) {
            System.out.println("STACK OVERFLOW");
        } else {
            st[++top] = x;
        }
    }

    int pop() {
        if (isEmpty()) {
            System.out.println("STACK UNDERFLOW");
            return -9999;
        }
        return st[top--];
    }

    int peek() {
        if (isEmpty()) return -9999;
        return st[top];
    }

    void display() {
        if (isEmpty()) {
            System.out.println("Stack is empty");
            return;
        }
        // Standard ISC convention: print Stack from TOP down to index 0
        for (int i = top; i >= 0; i--) {
            System.out.println(st[i]);
        }
    }
}`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: SIMPLE LINEAR QUEUES (FIFO) & TWO ISC POINTER CONVENTIONS
    // =========================================================================
    {
      id: 'c12-ds-linear-queues',
      title: '2. Simple Linear Queues (FIFO), Both ISC Pointer Conventions & False Overflow',
      readTime: '12 min read',
      seo: {
        slug: 'isc-class-12-linear-queue-fifo-enqueue-dequeue-false-overflow',
        title: 'Linear Queue (FIFO), ISC Pointer Conventions & False Overflow | Class 12 CS',
        h1: 'Simple Linear Queues (FIFO): Enqueue, Dequeue, ISC Pointer Conventions & False Overflow',
        description:
          'Master FIFO Linear Queues in Java, compare both ISC Board pointer conventions (front = rear = -1 vs front = rear = 0), and understand the False Overflow memory wastage problem.',
        keywords: ['Linear Queue FIFO Java', 'front = 0 rear = 0 ISC Queue', 'False overflow linear queue', 'Printer spooler queue'],
      },
      blocks: [
        {
          heading: 'What Is a Queue? (FIFO — First-In, First-Out) & The False Overflow Limitation',
          paragraphs: [
            'A Queue is a linear data structure open at BOTH ends: insertions (enqueue) happen strictly at the REAR end, while deletions (dequeue) happen strictly at the FRONT end. It operates strictly on the FIFO (First-In, First-Out) principle — just like a ticket counter or an operating system Print Spooler.',
            'Major Limitation of an Array-Based Linear Queue (False Overflow / Memory Wastage): As elements are deleted from the front, front advances rightward while rear also moves rightward. Once rear reaches size - 1, the queue reports OVERFLOW even if slots 0, 1, ..., front - 1 have been freed and are completely empty!',
          ],
          diagram: {
            id: 'ds-linear-queue-drift',
            caption: 'Normal FIFO Linear Queue (top) vs False Overflow / Memory Wastage when rear hits size - 1 while front slots sit empty (bottom)',
          },
          bullets: [
            'Real-World Applications: OS Printer Spooling, CPU Round-Robin Process Scheduling, Keyboard/IO Buffers, Network Packet Buffers, and Breadth-First Search (BFS) traversal.',
          ],
        },
        {
          heading: 'CRITICAL ISC Exam Guide: The Two Pointer Initialization Conventions!',
          paragraphs: [
            'ISC Section C questions explicitly specify initial values for front and rear in the constructor description — sometimes front = -1, rear = -1 and sometimes front = 0, rear = 0! ALWAYS check the question’s constructor specification and match the exact rules below:',
          ],
          table: {
            headers: ['Check / Operation', 'Convention A: front = -1, rear = -1 (Standard DSA)', 'Convention B: front = 0, rear = 0 (ISC PrintSpooler Style)'],
            rows: [
              ['Meaning of rear', 'Points directly to the LAST occupied element.', 'Points to the NEXT FREE slot (half-open range [front, rear)).'],
              ['Empty / Underflow', 'front == -1  (or front > rear)', 'front == rear'],
              ['Full / Overflow', 'rear == size - 1', 'rear == capacity'],
              ['Enqueue(x)', 'If rear == size - 1 → Full;\nelse { if (front == -1) front = 0; Q[++rear] = x; }', 'If rear == capacity → Full;\nelse Q[rear++] = x;'],
              ['Dequeue()', 'If front == -1 → Empty;\nelse { int v = Q[front]; if (front == rear) front = rear = -1; else front++; return v; }', 'If front == rear → Empty;\nelse return Q[front++];'],
              ['Display Loop', 'for (int i = front; i <= rear; i++)', 'for (int i = front; i < rear; i++)'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Never Mix Convention A and Convention B in the Same Class!',
            text: 'Look carefully at the constructor in your question paper! For example, in your Section C Paper Q3 (PrintSpooler), the question states: "PrintSpooler(int max) to initialize capacity = max, front = 0, and rear = 0" — so you MUST use Convention B (full when rear == capacity, empty when front == rear, insert at job[rear++], delete from job[front++]).',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: CIRCULAR QUEUES — MODULO WRAP-AROUND & MEMORY REUSE
    // =========================================================================
    {
      id: 'c12-ds-circular-queues',
      title: '3. Circular Queues: Modulo Wrap-Around, Eliminating Wastage & Both Conventions',
      readTime: '13 min read',
      seo: {
        slug: 'isc-class-12-circular-queue-modulo-wrap-around-java',
        title: 'Circular Queue Modulo Arithmetic, Overflow & Java Code | ISC Class 12 CS',
        h1: 'Circular Queues: Eliminating Memory Wastage via Modulo Wrap-Around Arithmetic',
        description:
          'Visual ring-buffer diagram of a Circular Queue, why linear increment fails, modulo wrap-around formulas, and complete Java code for both ISC pointer conventions.',
        keywords: ['Circular Queue Java ISC', '(rear + 1) % size == front', 'Why rear = rear + 1 fails circular queue', 'Circular buffer'],
      },
      blocks: [
        {
          heading: 'How a Circular Queue Solves False Overflow',
          paragraphs: [
            'A Circular Queue connects the last index (size - 1) logically back to index 0, forming a closed ring buffer. Whenever front or rear reaches the end of the array, modulo arithmetic wraps the pointer seamlessly back to 0 — allowing newly inserted elements to reuse all vacated slots at the beginning of the array with ZERO wasted space!',
          ],
          diagram: {
            id: 'ds-circular-queue-ring',
            caption: 'Circular Queue of size 6 demonstrating modulo wrap-around from index 5 back to index 0 to reuse vacated front slots',
          },
          mathBlocks: [
            {
              label: 'Core Circular Queue Modulo Transition & Element Count Formulas (Array Capacity N)',
              latex: String.raw`\begin{aligned}
\text{Advance Rear:} &\quad \text{rear} = (\text{rear} + 1) \bmod N \\[4pt]
\text{Advance Front:} &\quad \text{front} = (\text{front} + 1) \bmod N \\[4pt]
\text{Overflow (}f = r = -1\text{ convention):} &\quad (\text{rear} + 1) \bmod N == \text{front} \\[4pt]
\text{Current Element Count:} &\quad \text{count} = (\text{rear} - \text{front} + N) \bmod N + 1 \quad (\text{when non-empty})
\end{aligned}`,
            },
          ],
          callout: {
            type: 'warning',
            title: 'DSA Exam Q(C): Why Can’t We Use front = front + 1 and rear = rear + 1 in a Circular Queue?',
            text: '1) Out-of-Bounds Crash: Once rear reaches $N - 1$, simple increment rear = rear + 1 sets rear = $N$, throwing ArrayIndexOutOfBoundsException instead of wrapping to index $0$.\n2) No Space Reuse: Without modulo wrap-around, freed slots at indices $0, 1, \\dots, \\text{front} - 1$ can never be reached again, destroying the entire purpose of a Circular Queue and degrading it back into a wasteful Linear Queue!',
          },
        },
        {
          heading: 'Circular Queue Code: Convention A (front = rear = -1) vs Convention B (front = rear = 0)',
          codeTitle: 'CircularQueueStd.java (Convention A: Uses ALL N Slots — Exam Q5 & DSA Exam)',
          code: `class CircularQueue {
    int[] CQ;
    int front, rear, size;

    CircularQueue(int n) {
        size = n;
        CQ = new int[size];
        front = -1;
        rear = -1;
    }

    boolean isEmpty() {
        return front == -1;
    }

    boolean isFull() {
        return (rear + 1) % size == front;
    }

    void insert(int x) {
        if (isFull()) {
            System.out.println("CIRCULAR QUEUE OVERFLOW");
            return;
        }
        if (front == -1) {             // inserting very first element
            front = 0;
            rear = 0;
        } else {
            rear = (rear + 1) % size;  // circular wrap-around
        }
        CQ[rear] = x;
    }

    int delete() {
        if (isEmpty()) {
            System.out.println("CIRCULAR QUEUE UNDERFLOW");
            return -9999;
        }
        int val = CQ[front];
        if (front == rear) {           // last element removed -> reset to empty
            front = -1;
            rear = -1;
        } else {
            front = (front + 1) % size;
        }
        return val;
    }

    void display() {
        if (isEmpty()) {
            System.out.println("Queue is empty");
            return;
        }
        int i = front;
        while (true) {
            System.out.print(CQ[i] + " ");
            if (i == rear) break;
            i = (i + 1) % size;
        }
        System.out.println();
    }
}`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: DOUBLE-ENDED QUEUES (DEQUES) — ALL 4 OPERATIONS & VARIANTS
    // =========================================================================
    {
      id: 'c12-ds-deques',
      title: '4. Double-Ended Queues (Deques): All 4 Operations, Wrap-Around & Restricted Variants',
      readTime: '12 min read',
      seo: {
        slug: 'isc-class-12-double-ended-queue-deque-java-operations',
        title: 'Double-Ended Queue (Deque) All 4 Operations in Java | ISC Class 12 CS',
        h1: 'Double-Ended Queues (Deques): insertFront, insertRear, deleteFront, deleteRear & Variants',
        description:
          'Complete ISC Class 12 guide to Double-Ended Queues (Deques) with SVG diagram, backward modulo wrap formula, Input-Restricted vs Output-Restricted Deques, and full Java code.',
        keywords: ['Double Ended Queue Deque Java', 'insertFront insertRear deleteFront deleteRear', 'Input restricted Output restricted Deque', 'ISC Deque program'],
      },
      blocks: [
        {
          heading: 'What Is a Deque (Double-Ended Queue)?',
          paragraphs: [
            'A Deque (pronounced "deck", short for Double-Ended Queue) is a generalized linear data structure in which insertion AND deletion are permitted at BOTH ends — the FRONT and the REAR. Because of this flexibility, a single Deque can simulate both a Stack (LIFO) and a Queue (FIFO)!',
          ],
          diagram: {
            id: 'ds-deque-architecture',
            caption: 'Double-Ended Queue (Deque) supporting all 4 end operations alongside its two restricted variants',
          },
          mathBlocks: [
            {
              label: 'Circular Deque Forward & Backward Modulo Pointer Transitions (Capacity N)',
              latex: String.raw`\begin{aligned}
\text{Move Front Backward (insertFront):} &\quad \text{front} = (\text{front} - 1 + N) \bmod N \\[4pt]
\text{Move Front Forward (deleteFront):} &\quad \text{front} = (\text{front} + 1) \bmod N \\[4pt]
\text{Move Rear Forward (insertRear):} &\quad \text{rear} = (\text{rear} + 1) \bmod N \\[4pt]
\text{Move Rear Backward (deleteRear):} &\quad \text{rear} = (\text{rear} - 1 + N) \bmod N \\[4pt]
\text{Full Condition:} &\quad (\text{rear} + 1) \bmod N == \text{front} \qquad \bigl(\text{equivalently } (\text{front} == 0 \text{ and } \text{rear} == N - 1) \text{ or } \text{front} == \text{rear} + 1\bigr)
\end{aligned}`,
            },
          ],
          callout: {
            type: 'tip',
            title: 'Why We Write (front - 1 + size) % size Instead of (front - 1) % size in Java!',
            text: 'In Java, the % operator preserves the negative sign: (-1) % 5 evaluates to -1 (NOT 4!), crashing with ArrayIndexOutOfBoundsException! Adding + size before taking % size guarantees a positive wrap-around: (0 - 1 + 5) % 5 = 4!',
          },
        },
        {
          heading: 'Complete Circular Array-Based Deque Implementation (Covers Exam Q6 & ISC Section C)',
          codeTitle: 'Deque.java (All 4 O(1) Operations: insertFront, insertRear, deleteFront, deleteRear)',
          code: `class Deque {
    int[] DQ;
    int front, rear, size;

    Deque(int n) {
        size = n;
        DQ = new int[size];
        front = -1;
        rear = -1;
    }

    boolean isEmpty() {
        return front == -1;
    }

    boolean isFull() {
        return (rear + 1) % size == front;
    }

    // 1. Insert at FRONT (Java Programming Examination Q6!)
    void insertFront(int x) {
        if (isFull()) {
            System.out.println("DEQUE OVERFLOW");
            return;
        }
        if (isEmpty()) {
            front = 0;
            rear = 0;
        } else {
            front = (front - 1 + size) % size; // wrap 0 -> size - 1 safely
        }
        DQ[front] = x;
    }

    // 2. Insert at REAR
    void insertRear(int x) {
        if (isFull()) {
            System.out.println("DEQUE OVERFLOW");
            return;
        }
        if (isEmpty()) {
            front = 0;
            rear = 0;
        } else {
            rear = (rear + 1) % size;
        }
        DQ[rear] = x;
    }

    // 3. Delete from FRONT
    int deleteFront() {
        if (isEmpty()) {
            System.out.println("DEQUE UNDERFLOW");
            return -9999;
        }
        int val = DQ[front];
        if (front == rear) {
            front = rear = -1;
        } else {
            front = (front + 1) % size;
        }
        return val;
    }

    // 4. Delete from REAR
    int deleteRear() {
        if (isEmpty()) {
            System.out.println("DEQUE UNDERFLOW");
            return -9999;
        }
        int val = DQ[rear];
        if (front == rear) {
            front = rear = -1;
        } else {
            rear = (rear - 1 + size) % size; // wrap 0 -> size - 1 safely
        }
        return val;
    }

    void display() {
        if (isEmpty()) {
            System.out.println("Deque is empty");
            return;
        }
        int i = front;
        while (true) {
            System.out.print(DQ[i] + " ");
            if (i == rear) break;
            i = (i + 1) % size;
        }
        System.out.println();
    }
}`,
        },
        {
          heading: 'Master Comparison Table: Stack vs Linear Queue vs Circular Queue vs Deque',
          table: {
            headers: ['Feature', 'Stack', 'Linear Queue', 'Circular Queue', 'Deque'],
            rows: [
              ['Operating Principle', 'LIFO (Last-In, First-Out)', 'FIFO (First-In, First-Out)', 'FIFO (Ring Buffer)', 'Both LIFO & FIFO possible'],
              ['Pointers Used', '1 pointer (top)', '2 pointers (front, rear)', '2 pointers (front, rear)', '2 pointers (front, rear)'],
              ['Insertion End(s)', 'TOP only', 'REAR only', 'REAR only (wraps around)', 'BOTH Front & Rear'],
              ['Deletion End(s)', 'TOP only', 'FRONT only', 'FRONT only (wraps around)', 'BOTH Front & Rear'],
              ['False Overflow?', 'No', 'YES (wastes vacated front slots)', 'NO (reuses vacated slots)', 'NO (when implemented circularly)'],
              ['Time Complexity', '$O(1)$ push/pop/peek', '$O(1)$ enqueue/dequeue', '$O(1)$ insert/delete', '$O(1)$ all 4 end ops'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: ISC SECTION C MASTERCLASS (ALL 5 DRIVE PAPER CLASS PROGRAMS)
    // =========================================================================
    {
      id: 'c12-ds-section-c-programs',
      title: '5. ISC Section C Class-Design Masterclass (WordPile, CrateRack, PrintSpooler, CircularQueue & Deque)',
      readTime: '22 min read',
      seo: {
        slug: 'isc-class-12-section-c-stack-queue-circular-queue-deque-programs',
        title: 'ISC Section C Stack, Queue, Circular Queue & Deque Programs Solved | Pi & Pixels',
        h1: 'ISC Class 12 Section C Data Structure Programs — 5 Complete Model Solutions',
        description:
          'Exact 5-mark ISC Section C solutions for WordPile (Stack), CrateRack (Stack), PrintSpooler (Linear Queue), CircularQueue (front=rear=0), and linear-array Deque (ISC Holder/RingGame pattern).',
        keywords: ['WordPile ISC Java', 'CrateRack ISC Stack', 'PrintSpooler ISC Queue', 'CircularQueue front=0 rear=0 ISC'],
      },
      blocks: [
        {
          heading: 'Program 1 (Section C Paper Q1 — 5 Marks): class WordPile (String Stack)',
          paragraphs: [
            'WordPile holds up to cap words (String w[], int cap, int top). Write WordPile(int c) initializing cap = c, top = -1, void pushWord(String v) printing "WordPile is full" on overflow, and String popWord() returning "\\\\" (two backslashes) on underflow. (b) Name the entity and its principle.',
          ],
          qa: [
            {
              question: 'Show Complete 5-Mark Solution — WordPile (Parts a & b)',
              answer: '(b) Entity: Stack. Operating Principle: LIFO (Last-In, First-Out). Note: In Java, returning two backslashes requires escaping each backslash as "\\\\".',
              code: `class WordPile {
    String[] w;
    int cap;
    int top;

    WordPile(int c) {
        cap = c;
        top = -1;
        w = new String[cap];
    }

    void pushWord(String v) {
        if (top == cap - 1) {
            System.out.println("WordPile is full");
        } else {
            w[++top] = v;
        }
    }

    String popWord() {
        if (top == -1) {
            return "\\\\\\\\";  // returns two backslashes (\\\\)
        } else {
            return w[top--];
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 2 (Section C Paper Q2 — 5 Marks): class CrateRack (double Stack)',
          paragraphs: [
            'CrateRack stores industrial crate weights (double wt[], int size, int top). Specify CrateRack(int s), void loadCrate(double x) printing "RACK OVERFLOW" if full, and double unloadCrate() returning -99.99 if empty. (b) State underflow boundary condition and one system memory management application.',
          ],
          qa: [
            {
              question: 'Show Complete 5-Mark Solution — CrateRack (Parts a & b)',
              answer: '(b) Underflow boundary condition: top == -1. Application in system memory management: Maintaining the Call Stack (Activation Records / Stack Frames) during function calls and recursion.',
              code: `class CrateRack {
    double[] wt;
    int size;
    int top;

    CrateRack(int s) {
        size = s;
        top = -1;
        wt = new double[size];
    }

    void loadCrate(double x) {
        if (top == size - 1) {
            System.out.println("RACK OVERFLOW");
        } else {
            wt[++top] = x;
        }
    }

    double unloadCrate() {
        if (top == -1) {
            return -99.99;
        } else {
            return wt[top--];
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 3 (Section C Paper Q3 — 5 Marks): class PrintSpooler (Linear Queue, front = 0, rear = 0)',
          paragraphs: [
            'PrintSpooler holds integer print job IDs (int job[], int capacity, int front, int rear) with PrintSpooler(int max) initializing capacity = max, front = 0, rear = 0. Specify constructor, void addJob(int id) printing "SPOOLER FULL" on overflow, and int executeJob() returning -999 on underflow.',
          ],
          qa: [
            {
              question: 'Show Complete 5-Mark Solution — PrintSpooler (Convention B: front = 0, rear = 0)',
              answer: 'Because front and rear both start at 0, rear points to the NEXT free slot: empty when front == rear, full when rear == capacity!',
              code: `class PrintSpooler {
    int[] job;
    int capacity;
    int front;
    int rear;

    PrintSpooler(int max) {
        capacity = max;
        front = 0;
        rear = 0;
        job = new int[capacity];
    }

    void addJob(int id) {
        if (rear == capacity) {
            System.out.println("SPOOLER FULL");
        } else {
            job[rear++] = id;
        }
    }

    int executeJob() {
        if (front == rear) {
            return -999;
        } else {
            int val = job[front++];
            if (front == rear) { // optional reset when spooler empties
                front = 0;
                rear = 0;
            }
            return val;
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 4 (Section C Paper Q4 — 5 Marks): class CircularQueue (front = 0, rear = 0 Convention)',
          paragraphs: [
            'CircularQueue has int que[], int lim, int front, int rear initialized by CircularQueue(int l) with lim = l, front = 0, rear = 0. Specify void insert(int val) (displaying "QUEUE OVERFLOW" if full) and int delete() (returning -9999 if empty). (b) How does it overcome linear queue memory wastage?',
          ],
          qa: [
            {
              question: 'Show Complete 5-Mark Solution — CircularQueue (Convention B: front = 0, rear = 0)',
              answer: '(a) With front = 0 and rear = 0 (no separate count variable), one slot is kept as a sentinel to distinguish Full from Empty: Empty when front == rear, Full when (rear + 1) % lim == front.\n(b) It wraps rear back from index lim - 1 to index 0 using modulo arithmetic, reusing all memory slots vacated by previous deletions at the front.',
              code: `class CircularQueue {
    int[] que;
    int lim;
    int front;
    int rear;

    // Constructor already defined: lim = l; front = 0; rear = 0; que = new int[lim];

    void insert(int val) {
        if ((rear + 1) % lim == front) {
            System.out.println("QUEUE OVERFLOW");
        } else {
            que[rear] = val;
            rear = (rear + 1) % lim;
        }
    }

    int delete() {
        if (front == rear) {
            return -9999;
        } else {
            int val = que[front];
            front = (front + 1) % lim;
            return val;
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 5 (Classic ISC Board Deque Pattern): class DeQueue (Linear Front/Rear Pointer Style)',
          paragraphs: [
            'Many ISC Board papers define a Deque (e.g., DeQueue / Diary / Shelf) with int arr[], int lim, int front, int rear initialized to front = 0, rear = 0 (non-circular linear shift-free style where addFront inserts at --front if front > 0 and addRear inserts at rear++ if rear < lim). Here is the exact ISC Board model solution:',
          ],
          qa: [
            {
              question: 'Show Complete ISC Board Linear-Pointer DeQueue Class (addFront, addRear, popFront, popRear)',
              answer: 'Notice how cleanly front > 0 guards addFront and rear < lim guards addRear, while front == rear checks underflow for both deletions:',
              code: `class DeQueue {
    int[] arr;
    int lim, front, rear;

    DeQueue(int l) {
        lim = l;
        front = 0;
        rear = 0;
        arr = new int[lim];
    }

    void addFront(int val) {
        if (front > 0) {
            arr[--front] = val;
        } else {
            System.out.println("Overflow from front");
        }
    }

    void addRear(int val) {
        if (rear < lim) {
            arr[rear++] = val;
        } else {
            System.out.println("Overflow from rear");
        }
    }

    int popFront() {
        if (front == rear) {
            return -9999;
        }
        return arr[front++];
    }

    int popRear() {
        if (front == rear) {
            return -9999;
        }
        return arr[--rear];
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE PRACTICE BANK (20 BOARD & EXAM MCQS + DRY-RUN TRACES)
    // =========================================================================
    {
      id: 'c12-ds-stacks-queues-practice',
      title: '6. Complete Practice Bank (20 Board & Drive Exam MCQs + 4 Dry-Run Traces)',
      readTime: '18 min read',
      seo: {
        slug: 'isc-class-12-stack-queue-circular-queue-deque-mcqs',
        title: '20 Stack, Queue, Circular Queue & Deque MCQs + Dry Runs | ISC Class 12 CS',
        h1: 'Stacks, Queues, Circular Queues & Deques — 20 Solved MCQs & 4 Dry-Run Traces',
        description:
          'Practice 20 exam-focused MCQs (including all Queue, Circular Queue, and Deque MCQs from your examination paper) plus 4 step-by-step Stack & Circular Queue dry-run problems.',
        keywords: ['Stack Queue Deque MCQs ISC', 'Circular queue overflow MCQ', 'LIFO FIFO dry run questions'],
      },
      blocks: [
        {
          heading: 'Part A: 20 ISC Board & Drive Examination MCQs (Stacks, Queues, Circular Queues & Deques)',
          qa: [
            {
              question: 'MCQ 1. A Stack operates on which principle?\n(a) FIFO   (b) LIFO   (c) LILO   (d) Random Access',
              answer: 'Correct Option: (b) LIFO (Last-In, First-Out).',
            },
            {
              question: 'MCQ 2. A Queue follows which principle?\n(a) LIFO   (b) FIFO   (c) FILO   (d) None',
              answer: 'Correct Option: (b) FIFO (First-In, First-Out).',
            },
            {
              question: 'MCQ 3. Which operation inserts an element into a Queue?\n(a) Pop   (b) Push   (c) Enqueue   (d) Delete',
              answer: 'Correct Option: (c) Enqueue.',
            },
            {
              question: 'MCQ 4. Which operation removes an element from a Queue?\n(a) Dequeue   (b) Pop   (c) Push   (d) Insert',
              answer: 'Correct Option: (a) Dequeue.',
            },
            {
              question: 'MCQ 5. A Circular Queue is mainly used to:\n(a) Increase array length dynamically   (b) Reduce / eliminate memory wastage (False Overflow)   (c) Sort elements automatically   (d) Reverse elements',
              answer: 'Correct Option: (b) Reduce / eliminate memory wastage.',
            },
            {
              question: 'MCQ 6. In a Circular Queue (with front = rear = -1 empty state), overflow occurs when:\n(a) rear == size - 1   (b) front == rear   (c) (rear + 1) % size == front   (d) front == -1',
              answer: 'Correct Option: (c) (rear + 1) % size == front.',
            },
            {
              question: 'MCQ 7. A Deque allows insertion at:\n(a) Front only   (b) Rear only   (c) Both front and rear   (d) Middle only',
              answer: 'Correct Option: (c) Both front and rear.',
            },
            {
              question: 'MCQ 8. A Deque allows deletion at:\n(a) Front only   (b) Rear only   (c) Both front and rear   (d) Middle only',
              answer: 'Correct Option: (c) Both front and rear.',
            },
            {
              question: 'MCQ 9. Which of the following is NOT a standard Deque operation?\n(a) insertFront()   (b) insertRear()   (c) deleteFront()   (d) sortDeque()',
              answer: 'Correct Option: (d) sortDeque().',
            },
            {
              question: 'MCQ 10. Which data structure is most suitable for OS Printer Scheduling (Spooling)?\n(a) Stack   (b) Queue   (c) Binary Tree   (d) Graph',
              answer: 'Correct Option: (b) Queue (jobs print in exact FIFO arrival order).',
            },
            {
              question: 'MCQ 11. Which data structure is used internally by the JVM to manage Recursive method calls?\n(a) Queue   (b) Stack   (c) Circular Queue   (d) Deque',
              answer: 'Correct Option: (b) Stack (Call Stack).',
            },
            {
              question: 'MCQ 12. In a 0-based array Stack of capacity cap with top initialized to -1, how many elements are currently in the stack when top == 6?\n(a) $5$   (b) $6$   (c) $7$   (d) $8$',
              answer: 'Correct Option: (c) $7$ (indices $0, 1, 2, 3, 4, 5, 6 \\implies \\text{top} + 1 = 7$).',
            },
            {
              question: 'MCQ 13. Attempting to pop() from an empty Stack (or dequeue() from an empty Queue) causes:\n(a) Overflow   (b) Underflow   (c) False Overflow   (d) Memory Leak',
              answer: 'Correct Option: (b) Underflow.',
            },
            {
              question: 'MCQ 14. Which Stack operation inspects the topmost element WITHOUT removing it?\n(a) pop()   (b) push()   (c) peek()   (d) clear()',
              answer: 'Correct Option: (c) peek().',
            },
            {
              question: 'MCQ 15. In an Input-Restricted Deque:\n(a) Insertion is at BOTH ends, deletion at ONE end   (b) Insertion is at ONE end, deletion at BOTH ends   (c) Both insertion and deletion at ONE end only   (d) Neither end allows insertion',
              answer: 'Correct Option: (b) Insertion at ONE end only; deletion at BOTH ends.',
            },
            {
              question: 'MCQ 16. In an Output-Restricted Deque:\n(a) Deletion is at ONE end only; insertion at BOTH ends   (b) Insertion is at ONE end only; deletion at BOTH ends   (c) Output is sorted   (d) Only rear deletion is allowed',
              answer: 'Correct Option: (a) Deletion at ONE end only; insertion at BOTH ends.',
            },
            {
              question: 'MCQ 17. What is the time complexity of push(), pop(), enqueue(), and dequeue() in array-based Stacks, Queues, Circular Queues, and Deques?\n(a) $O(1)$   (b) $O(\\log n)$   (c) $O(n)$   (d) $O(n^2)$',
              answer: 'Correct Option: (a) $O(1)$ constant time (direct array index access without shifting).',
            },
            {
              question: 'MCQ 18. In a Circular Queue of size $8$ (0-based), if front $= 5$ and rear $= 2$, how many elements are currently in the queue?\n(a) $3$   (b) $4$   (c) $5$   (d) $6$',
              answer: 'Correct Option: (d) $6$. Indices occupied are $5, 6, 7, 0, 1, 2$. Formula: $(2 - 5 + 8) \\bmod 8 + 1 = 5 + 1 = 6$.',
            },
            {
              question: 'MCQ 19. In a Circular Deque of size $5$, if front $= 0$ and we call insertFront(x) while space is available, what is the new value of front?\n(a) $-1$   (b) $1$   (c) $4$   (d) $5$',
              answer: 'Correct Option: (c) $4$ (since $(0 - 1 + 5) \\bmod 5 = 4$).',
            },
            {
              question: 'MCQ 20. Which of the following sequences CANNOT be obtained as the pop output order if elements $1, 2, 3, 4$ are pushed onto a Stack in that order (interleaved pushes and pops allowed)?\n(a) $4, 3, 2, 1$   (b) $2, 1, 4, 3$   (c) $3, 1, 2, 4$   (d) $1, 3, 2, 4$',
              answer: 'Correct Option: (c) $3, 1, 2, 4$! To pop $3$ first, $1$ and $2$ must already be on the stack with $2$ ABOVE $1$ — so $1$ CANNOT be popped before $2$!',
            },
          ],
        },
        {
          heading: 'Part B: 4 Quick ISC Dry-Run & State-Trace Drills',
          qa: [
            {
              question: 'Trace 1 (Stack Operations):\nStart with empty Stack: push(5), push(8), pop(), push(3), push(9), pop(), peek(). What is returned by the final peek(), and what remains in the Stack (bottom → top)?',
              answer: 'Trace: [5] → [5, 8] → pop 8: [5] → [5, 3] → [5, 3, 9] → pop 9: [5, 3] → peek() returns 3. Remaining stack (bottom → top): [5, 3].',
            },
            {
              question: 'Trace 2 (Circular Queue Wrap-Around, size = 4, front = rear = -1):\ninsert(10), insert(20), insert(30), insert(40), delete(), delete(), insert(50). State final front, rear, and array contents CQ[0..3].',
              answer: 'After 4 inserts: CQ = [10, 20, 30, 40], front = 0, rear = 3.\nAfter 2 deletes (10, 20 removed): front = 2, rear = 3.\nAfter insert(50): rear = (3 + 1) % 4 = 0, CQ[0] = 50.\nFinal state: front = 2, rear = 0, active logical order = [30, 40, 50]!',
            },
            {
              question: 'Trace 3 (Circular Deque, size = 5, front = rear = -1):\ninsertRear(10), insertRear(20), insertFront(5), deleteRear(), insertFront(2). State final front, rear, and logical elements front → rear.',
              answer: '1) insertRear(10): f=0, r=0, [10]\n2) insertRear(20): f=0, r=1, [10, 20]\n3) insertFront(5): f=(0-1+5)%5=4, DQ[4]=5\n4) deleteRear(): removes 20, r=0\n5) insertFront(2): f=(4-1+5)%5=3, DQ[3]=2.\nFinal: front = 3, rear = 0, elements (front → rear): 2, 5, 10.',
            },
            {
              question: 'Trace 4 (Reversing a Queue Using a Stack):\nIf a Queue contains [10, 20, 30, 40] (front = 10) and you dequeue every element pushing it onto an empty Stack, then pop every element back into the Queue, what is the final Queue order?',
              answer: 'Stack receives 10, 20, 30, 40 (top = 40). Popping into the Queue inserts 40, 30, 20, 10 — completely reversing the Queue in $O(n)$ time and $O(n)$ auxiliary space!',
            },
          ],
        },
      ],
    },
  ],
};