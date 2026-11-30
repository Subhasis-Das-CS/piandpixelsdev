export const linkedListsTreesTopic = {
  id: 'c12-linked-lists-trees',
  title: 'Linked Lists & Binary Trees (Traversals, Reconstruction & BST)',
  seo: {
    slug: 'isc-class-12-linked-lists-binary-trees-traversals-java',
    title: 'Linked Lists (Singly, Doubly, Circular) & Binary Trees in Java | ISC Class 12 CS',
    h1: 'Linked Lists & Binary Trees (Terminology, Formulas, Traversals & BST) — ISC Class 12 CS',
    description:
      'Complete ISC Class 12 Computer Science notes on Singly & Doubly Linked Lists, all 15 node-traversal methods, Linked Stack/Queue/Circular Queue, Binary Tree formulas, Preorder/Inorder/Postorder traversals, Tree Reconstruction, BST algorithms, and 20 MCQs.',
    keywords: [
      'ISC Class 12 Computer Science',
      'Singly Linked List Java ISC',
      'Doubly Linked List Palindrome Java',
      'LinkedStack LinkedQueue ISC',
      'Binary Tree Preorder Inorder Postorder',
      'Construct Binary Tree from traversals',
      'Binary Tree height max nodes formulas',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: LINKED LISTS FUNDAMENTALS (SINGLY, DOUBLY & ARRAY COMPARISON)
    // =========================================================================
    {
      id: 'c12-ll-fundamentals',
      title: '1. Singly & Doubly Linked Lists: Node Architecture, Pointer Rewiring & Arrays vs Lists',
      readTime: '11 min read',
      seo: {
        slug: 'isc-class-12-singly-doubly-linked-list-node-architecture-java',
        title: 'Singly vs Doubly Linked List & Arrays vs Linked Lists | ISC Class 12 CS',
        h1: 'Singly & Doubly Linked Lists: Self-Referential Node Classes & Pointer Mechanics',
        description:
          'Understand Java self-referential Node classes, Singly vs Doubly Linked Lists with SVG diagrams, pointer-rewiring rules, and Arrays vs Linked Lists comparison.',
        keywords: ['Self referential class Node Java', 'Singly vs Doubly Linked List', 'Array vs Linked List ISC'],
      },
      blocks: [
        {
          heading: 'What Is a Linked List? (Self-Referential Dynamic Data Structure)',
          paragraphs: [
            'A Linked List is a dynamic linear data structure consisting of a chain of objects called Nodes scattered across Heap memory. Each Node stores two things: its data payload and one or more reference variables (links/pointers) storing the memory address of neighboring Nodes.',
            'In Java, a Linked List Node is implemented using a Self-Referential Class — a class that contains an instance variable of its OWN class type (e.g., Node link; or Node next;). The first node is accessed via a reference named start (or head), and the last node always terminates with null.',
          ],
          diagram: {
            id: 'll-singly-doubly-layout',
            caption: 'Memory layout of a Singly Linked List (top) and a Doubly Linked List with bidirectional prev/next links (bottom)',
          },
          codeTitle: 'Standard ISC Node Classes (Singly vs Doubly Linked List)',
          code: `// 1. Singly Linked List Node (Self-Referential Class)
class Node {
    int data;
    Node next;   // sometimes named 'link' in ISC papers

    Node(int d) {
        data = d;
        next = null;
    }
}

// 2. Doubly Linked List Node
class DNode {
    int data;
    DNode left;  // reference to previous node (prev)
    DNode right; // reference to next node (next)

    DNode(int d) {
        data = d;
        left = null;
        right = null;
    }
}`,
        },
        {
          heading: 'Arrays vs Linked Lists (High-Frequency ISC Theory Question)',
          table: {
            headers: ['Feature', 'Array (Static Contiguous)', 'Linked List (Dynamic Non-Contiguous)'],
            rows: [
              ['Memory Allocation', 'Contiguous memory block allocated at creation; fixed capacity.', 'Non-contiguous Heap nodes allocated dynamically on demand via new.'],
              ['Random Access (k-th element)', '$O(1)$ direct index lookup arr[k].', '$O(n)$ sequential traversal starting from start/head.'],
              ['Insert / Delete at Front', '$O(n)$ (must shift all remaining elements).', '$O(1)$ (just rewire 1–2 references — zero shifting!).'],
              ['Memory Overhead', 'No extra pointer memory; may waste unused allocated slots.', 'Extra memory per node for next (and prev) reference(s); zero unused slots.'],
              ['Overflow Risk', 'Can overflow when capacity limit is reached.', 'No fixed upper cap (grows until Heap memory is exhausted).'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Golden Rule of Linked List Coding: Never Lose the Head Pointer!',
            text: '1) When traversing a list, ALWAYS copy start into a temporary pointer (Node ptr = start; while (ptr != null) { ... ptr = ptr.next; }) — NEVER advance start itself during traversal or you permanently destroy the list!\n2) When inserting a new node at the front, ALWAYS set newNode.next = start FIRST, and ONLY THEN update start = newNode!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: ALL 15 ISC LINKED LIST NODE-TRAVERSAL METHODS (ll.pdf SOLVED!)
    // =========================================================================
    {
      id: 'c12-ll-15-traversal-methods',
      title: '2. Master ISC Section C Pattern: All 15 Linked List Traversal Methods Solved',
      readTime: '18 min read',
      seo: {
        slug: 'isc-class-12-linked-list-traversal-methods-count-sum-max-search-java',
        title: '15 ISC Linked List Methods Solved (countNodes, findMax, findSum, search) | Class 12 CS',
        h1: 'ISC Section C Linked List Methods — All 15 Standard Traversal & Algorithm Problems Solved',
        description:
          'Complete Java solutions for all 15 ISC Linked List traversal methods: countNodes, findMax, findMin, displayList, countEven, findSum, searchPosition, findLast, findAverage, findSecondLargest, and countOccurrences.',
        keywords: ['ISC Linked List methods', 'countNodes Node str Java', 'findSecondLargest linked list', 'ISC Section C linked list algorithm'],
      },
      blocks: [
        {
          heading: 'Universal ISC Linked List Traversal Skeleton',
          paragraphs: [
            'In ISC Class 12 Section C, one of the most scoring 4–5 mark questions gives you an existing Node class (class Node { int n; Node link; }) and asks you to write ONLY ONE standalone method (or algorithm) receiving Node str (the start reference). Almost every single problem follows this exact 5-line traversal loop:',
          ],
          codeTitle: 'Universal Traversal Pattern (Memorize!)',
          code: `Node ptr = str;           // 1. Copy head reference to a temporary pointer
while (ptr != null) {     // 2. Loop until ptr reaches null (past the last node)
    // Process ptr.n      // 3. Access current node's data field
    ptr = ptr.link;       // 4. Advance pointer to the next node
}`,
        },
        {
          heading: 'Complete Solved Bank: All 15 Worksheet Methods + insertBeg (Java Exam Q1–Q3)',
          qa: [
            {
              question: 'Group A (Methods 1 – 5): Write Java methods for Node { int n; Node link; }:\n1) int countNodes(Node str)\n2) int findMax(Node str)\n3) int findMin(Node str)\n4) void displayList(Node str)\n5) int countEven(Node str)',
              answer: 'All 5 methods safely guard against an empty list (str == null) and run in $O(n)$ time and $O(1)$ extra space:',
              code: `// 1. Count total nodes
int countNodes(Node str) {
    int count = 0;
    for (Node ptr = str; ptr != null; ptr = ptr.link) count++;
    return count;
}

// 2. Find maximum element (returns Integer.MIN_VALUE if empty)
int findMax(Node str) {
    if (str == null) return Integer.MIN_VALUE;
    int max = str.n;
    for (Node ptr = str.link; ptr != null; ptr = ptr.link) {
        if (ptr.n > max) max = ptr.n;
    }
    return max;
}

// 3. Find minimum element
int findMin(Node str) {
    if (str == null) return Integer.MAX_VALUE;
    int min = str.n;
    for (Node ptr = str.link; ptr != null; ptr = ptr.link) {
        if (ptr.n < min) min = ptr.n;
    }
    return min;
}

// 4. Display all elements
void displayList(Node str) {
    if (str == null) {
        System.out.println("Empty List");
        return;
    }
    for (Node ptr = str; ptr != null; ptr = ptr.link) {
        System.out.print(ptr.n + " -> ");
    }
    System.out.println("null");
}

// 5. Count even numbers
int countEven(Node str) {
    int c = 0;
    for (Node ptr = str; ptr != null; ptr = ptr.link) {
        if (ptr.n % 2 == 0) c++;
    }
    return c;
}`,
            },
            {
              question: 'Group B (Methods 6 – 10): Write Java methods for Node { int n; Node link; }:\n6) int findSum(Node str)\n7) void searchPosition(Node str, int b)  [1-based position]\n8) int countOdd(Node str)\n9) boolean isEmpty(Node str)\n10) int findLast(Node str)',
              answer: 'Notice Method 10 stops when ptr.link == null (NOT ptr == null) so ptr lands directly on the last node!',
              code: `// 6. Sum of all elements
int findSum(Node str) {
    int sum = 0;
    for (Node ptr = str; ptr != null; ptr = ptr.link) sum += ptr.n;
    return sum;
}

// 7. Search element b and print its 1-based position
void searchPosition(Node str, int b) {
    int pos = 1;
    for (Node ptr = str; ptr != null; ptr = ptr.link, pos++) {
        if (ptr.n == b) {
            System.out.println(b + " found at position " + pos);
            return;
        }
    }
    System.out.println(b + " not found");
}

// 8. Count odd elements
int countOdd(Node str) {
    int c = 0;
    for (Node ptr = str; ptr != null; ptr = ptr.link) {
        if (ptr.n % 2 != 0) c++;
    }
    return c;
}

// 9. Check whether linked list is empty
boolean isEmpty(Node str) {
    return str == null;
}

// 10. Find value of the last node
int findLast(Node str) {
    if (str == null) return -9999;
    Node ptr = str;
    while (ptr.link != null) {
        ptr = ptr.link;
    }
    return ptr.n;
}`,
            },
            {
              question: 'Group C (Methods 11 – 15 + Exam Q1 insertBeg): Write Java methods:\n11) int countGreater(Node str, int b)\n12) double findAverage(Node str)\n13) boolean searchElement(Node str, int b)\n14) int findSecondLargest(Node str)\n15) int countOccurrences(Node str, int b)\nBonus (Exam Q1): Node insertBeg(Node start, int x)',
              answer: 'Watch Method 14 (findSecondLargest): single-pass $O(n)$ tracking max1 and max2 properly handles duplicates by requiring ptr.n < max1!',
              code: `// 11. Count nodes strictly greater than b
int countGreater(Node str, int b) {
    int c = 0;
    for (Node ptr = str; ptr != null; ptr = ptr.link) {
        if (ptr.n > b) c++;
    }
    return c;
}

// 12. Average of all elements (cast to double to avoid integer division!)
double findAverage(Node str) {
    int sum = 0, count = 0;
    for (Node ptr = str; ptr != null; ptr = ptr.link) {
        sum += ptr.n;
        count++;
    }
    return (count == 0) ? 0.0 : (double) sum / count;
}

// 13. Check whether b exists in the list
boolean searchElement(Node str, int b) {
    for (Node ptr = str; ptr != null; ptr = ptr.link) {
        if (ptr.n == b) return true;
    }
    return false;
}

// 14. Find second largest distinct element in a single O(n) pass
int findSecondLargest(Node str) {
    int max1 = Integer.MIN_VALUE, max2 = Integer.MIN_VALUE;
    for (Node ptr = str; ptr != null; ptr = ptr.link) {
        if (ptr.n > max1) {
            max2 = max1;
            max1 = ptr.n;
        } else if (ptr.n > max2 && ptr.n < max1) {
            max2 = ptr.n;
        }
    }
    return max2;
}

// 15. Count occurrences of b
int countOccurrences(Node str, int b) {
    int c = 0;
    for (Node ptr = str; ptr != null; ptr = ptr.link) {
        if (ptr.n == b) c++;
    }
    return c;
}

// Bonus (Java Exam Q1): Insert x at beginning and return new start
Node insertBeg(Node start, int x) {
    Node temp = new Node(x);
    temp.next = start;
    return temp;   // new head of the list
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: LINKED STACK, LINKED QUEUE, CIRCULAR & DOUBLY LINKED CLASSES
    // =========================================================================
    {
      id: 'c12-ll-full-classes',
      title: '3. Dynamic Linked Classes: LinkedStack, LinkedQueue, Delete Key, Circular & Doubly Linked Lists',
      readTime: '20 min read',
      seo: {
        slug: 'isc-class-12-linked-stack-linked-queue-doubly-circular-linked-list-java',
        title: 'LinkedStack, LinkedQueue, Circular & Doubly Linked List Java | ISC Class 12',
        h1: 'Complete Dynamic Linked List Classes (From Your 10-Page ISC Practice Paper)',
        description:
          'Complete Java class implementations for LinkedStack, LinkedQueue, Delete Specific Element, Single-Rear Circular Linked Queue, and Doubly Linked List Palindrome Checker.',
        keywords: ['LinkedStack Java ISC', 'LinkedQueue Java ISC', 'Delete node by key Java', 'Doubly linked list palindrome Java'],
      },
      blocks: [
        {
          heading: 'Visualizing Linked Stack vs Linked Queue Operations',
          diagram: {
            id: 'll-stack-queue-layout',
            caption: 'Dynamic LinkedStack (all O(1) operations at top) vs Dynamic LinkedQueue (enqueue at rear, dequeue at front)',
          },
        },
        {
          heading: 'Flagship Solutions From Your 10-Page ISC Linked List Practice Paper',
          qa: [
            {
              question: 'Practice Paper Q1 & Q2: Write complete classes LinkedStack (top, push, pop returning -999, display) and LinkedQueue (front, rear, insertQueue, deleteQueue returning 9999).',
              answer: 'CRITICAL edge case in LinkedQueue.deleteQueue(): when the VERY LAST node is deleted and front becomes null, you MUST ALSO set rear = null!',
              code: `// Practice Paper Q1: LinkedStack (Node { int data; Node link; })
class LinkedStack {
    Node top;

    LinkedStack() {
        top = null;
    }

    void push(int n) {
        Node temp = new Node();
        temp.data = n;
        temp.link = top;
        top = temp;
    }

    int pop() {
        if (top == null) return -999;
        int val = top.data;
        top = top.link;
        return val;
    }

    void display() {
        if (top == null) {
            System.out.println("Stack is empty");
            return;
        }
        for (Node p = top; p != null; p = p.link) {
            System.out.println(p.data);
        }
    }
}

// Practice Paper Q2: LinkedQueue (Node { int item; Node next; })
class LinkedQueue {
    Node front, rear;

    LinkedQueue() {
        front = null;
        rear = null;
    }

    void insertQueue(int v) {
        Node temp = new Node();
        temp.item = v;
        temp.next = null;
        if (rear == null) {       // queue was empty
            front = temp;
            rear = temp;
        } else {
            rear.next = temp;
            rear = temp;
        }
    }

    int deleteQueue() {
        if (front == null) return 9999;
        int val = front.item;
        front = front.next;
        if (front == null) {      // last node deleted -> reset rear too!
            rear = null;
        }
        return val;
    }
}`,
            },
            {
              question: 'Practice Paper Q17 (Delete Specific Key) & Q19 (Alternate Node Display): Write SpecificList.deleteNode(int key) and AltList.displayAlternate().',
              answer: 'In deleteNode(key), always handle TWO distinct cases: (1) key is at the head node (update head = head.link), and (2) key is in the middle/end (keep a trailing prev pointer so prev.link = curr.link bypasses curr).',
              code: `// Practice Paper Q17: Delete first occurrence of key
void deleteNode(int key) {
    if (head == null) {
        System.out.println("Not found");
        return;
    }
    if (head.data == key) {      // Case 1: Key is in the very first node
        head = head.link;
        return;
    }
    Node prev = head, curr = head.link;
    while (curr != null && curr.data != key) {
        prev = curr;
        curr = curr.link;
    }
    if (curr == null) {
        System.out.println("Not found");
    } else {
        prev.link = curr.link;   // Bypass and unlink curr
    }
}

// Practice Paper Q19: Display 1st, 3rd, 5th... nodes
void displayAlternate() {
    Node p = start;
    boolean print = true;
    while (p != null) {
        if (print) System.out.print(p.letter + " ");
        print = !print;
        p = p.next;
    }
    System.out.println();
}`,
            },
            {
              question: 'Practice Paper Q18 (Circular Queue Using Linked List with ONLY rear Pointer): Write enqueue(int v), dequeue() (returns -999 if empty), and display().',
              answer: 'Brilliant O(1) trick: storing ONLY rear lets you reach the front in $O(1)$ via rear.next! When only 1 node exists, rear.next == rear.',
              code: `class CircularQueue {
    Node rear;

    CircularQueue() {
        rear = null;
    }

    void enqueue(int v) {
        Node temp = new Node();
        temp.item = v;
        if (rear == null) {
            rear = temp;
            rear.next = rear;     // points to itself
        } else {
            temp.next = rear.next; // new node points to front
            rear.next = temp;      // old rear points to new node
            rear = temp;           // update rear
        }
    }

    int dequeue() {
        if (rear == null) return -999;
        Node front = rear.next;
        int val = front.item;
        if (rear == front) {      // single node -> becomes empty
            rear = null;
        } else {
            rear.next = front.next;
        }
        return val;
    }

    void display() {
        if (rear == null) {
            System.out.println("Empty");
            return;
        }
        Node p = rear.next;       // start at front
        do {
            System.out.print(p.item + " ");
            p = p.next;
        } while (p != rear.next);
        System.out.println();
    }
}`,
            },
            {
              question: 'Practice Paper Q7 & Q20 (Doubly Linked List — Insert Front, Delete Front & Two-Pointer Palindrome Checker): Write DList (insertFirst, deleteFirst) and PalinList (insertRear, isPalindrome).',
              answer: 'In PalinList.isPalindrome(), start l = head and r = tail, moving inward until they meet or cross (l != r && l.left != r) — verifying palindromes in $O(n)$ time and $O(1)$ extra space!',
              code: `// Practice Paper Q7: Doubly Linked List (DNode { int data; DNode left, right; })
class DList {
    DNode start, last;

    DList() {
        start = null;
        last = null;
    }

    void insertFirst(int v) {
        DNode temp = new DNode();
        temp.data = v;
        temp.left = null;
        temp.right = start;
        if (start == null) {
            start = last = temp;
        } else {
            start.left = temp;
            start = temp;
        }
    }

    void deleteFirst() {
        if (start == null) {
            System.out.println("Underflow");
            return;
        }
        System.out.println("Deleted: " + start.data);
        if (start == last) {
            start = last = null;
        } else {
            start = start.right;
            start.left = null;
        }
    }
}

// Practice Paper Q20: Doubly Linked List Palindrome Checker (DNode { char ch; DNode left, right; })
class PalinList {
    DNode head, tail;

    PalinList() {
        head = null;
        tail = null;
    }

    void insertRear(char c) {
        DNode temp = new DNode();
        temp.ch = c;
        temp.right = null;
        temp.left = tail;
        if (tail == null) {
            head = tail = temp;
        } else {
            tail.right = temp;
            tail = temp;
        }
    }

    boolean isPalindrome() {
        DNode l = head, r = tail;
        while (l != null && r != null && l != r && l.left != r) {
            if (l.ch != r.ch) return false;
            l = l.right;
            r = r.left;
        }
        return true;
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: BINARY TREES — TERMINOLOGY, TYPES & MATHEMATICAL FORMULAS
    // =========================================================================
    {
      id: 'c12-tree-terminology-formulas',
      title: '4. Binary Trees: Complete Terminology, 4 Tree Types & Mathematical Formulas',
      readTime: '13 min read',
      seo: {
        slug: 'isc-class-12-binary-tree-terminology-height-depth-formulas',
        title: 'Binary Tree Terminology, Height, Depth, Size & Formulas | ISC Class 12 CS',
        h1: 'Binary Trees: Root, Height, Depth, Level, Degree, Types & Mathematical Properties',
        description:
          'Complete ISC Class 12 reference on Binary Tree terminology (Root, Leaf/External, Internal, Siblings, Height, Depth, Size, Path Length), Full/Complete/Perfect/Skewed trees, and exact node/height formulas.',
        keywords: ['Binary Tree terminology ISC', 'Internal vs external nodes', 'Binary tree height max nodes formula', 'Strict Complete Perfect Binary Tree'],
      },
      blocks: [
        {
          heading: '1. What Is a Binary Tree? Complete ISC Terminology Guide',
          paragraphs: [
            'A Tree is a non-linear hierarchical data structure consisting of nodes connected by directed edges with NO cycles. A Binary Tree is a specialized tree in which EVERY node has AT MOST TWO children — called its Left Child and Right Child (maximum degree of any node $= 2$).',
          ],
          diagram: {
            id: 'tree-binary-anatomy',
            caption: 'Complete anatomy of a Binary Tree of Size 9 showing Root, Internal Nodes, Leaf (External) Nodes, Siblings, Levels, and Subtrees',
          },
          table: {
            headers: ['Term', 'Exact ISC Definition'],
            rows: [
              ['Root', 'The topmost unique node with NO parent (indegree $= 0$, depth $= 0$, level $= 0$).'],
              ['Parent & Child', 'If an edge connects $u \\to v$, then $u$ is the Parent of $v$, and $v$ is a Child of $u$.'],
              ['Siblings', 'Nodes that share the exact same immediate Parent (e.g., $D$ and $E$ above).'],
              ['Leaf / External / Terminal Node', 'A node with ZERO children (degree $= 0$; both left == null and right == null).'],
              ['Internal / Non-Terminal Node', 'A node having AT LEAST ONE child (degree $\\ge 1$).'],
              ['Degree of a Node / Tree', 'Number of direct children of a node ($0, 1,$ or $2$ in a Binary Tree). Degree of a tree = max degree of any node.'],
              ['Size of a Binary Tree', 'Total number of nodes $N$ present in the entire tree (Size of left subtree + Size of right subtree + $1$).'],
              ['Depth / Level of a Node', 'Number of edges along the unique path from the Root down to that node (Root has depth $0$).'],
              ['Height of a Tree', 'Length of the longest path from the Root down to the deepest leaf (see convention note below!).'],
              ['Ancestor & Descendant', 'Any node on the path from Root to $X$ is an Ancestor of $X$; any node in $X$’s subtrees is a Descendant of $X$.'],
            ],
          },
        },
        {
          heading: '2. Four Standard Binary Tree Classifications',
          diagram: {
            id: 'tree-four-types',
            caption: 'Visual comparison of Strict (Full), Complete, Perfect, and Skewed (Degenerate) Binary Trees',
          },
        },
        {
          heading: '3. Essential Binary Tree Mathematical Formulas (Including DSA Tree Test Q1 & Q2!)',
          mathBlocks: [
            {
              label: 'Universal Binary Tree Structural Identities (Using Edge-Height h where Root alone has h = 0)',
              latex: String.raw`\begin{aligned}
\text{1) Total Edges for } N \text{ Nodes:} &\quad E = N - 1 \\[4pt]
\text{2) Maximum Nodes at Level } l \text{ (root } l=0\text{):} &\quad \max(\text{nodes at level } l) = 2^l \\[4pt]
\text{3) Maximum Nodes in Tree of Height } h \text{ (edges):} &\quad N_{\max} = 2^{h + 1} - 1 \quad \bigl(\text{if counting levels } L = h+1:\; 2^L - 1\bigr) \\[4pt]
\text{4) Minimum Height for } N \text{ Nodes:} &\quad h_{\min} = \lfloor \log_2 N \rfloor \text{ edges} \quad \bigl(\text{or } \lfloor \log_2 N \rfloor + 1 \text{ levels}\bigr) \\[4pt]
\text{5) Strict / Full Binary Tree Leaf-Internal Law:} &\quad n_0 = n_2 + 1 \qquad (\text{Leaves} = \text{Degree-2 nodes} + 1) \\[4pt]
\text{6) Null Links in Any } N\text{-Node Binary Tree:} &\quad \text{Null pointers} = 2N - (N - 1) = N + 1
\end{aligned}`,
            },
          ],
          callout: {
            type: 'warning',
            title: 'CRITICAL Exam Note — Edge-Count Height vs Node-Count Height (DSA Tree Test A1 & A2)',
            text: 'In Computer Science textbooks, two height conventions exist — ALWAYS state which convention you use in your exam answer!\n• Edge Convention (Root alone has height $h = 0$): Height $h = 5 \\implies N_{\\max} = 2^{5+1} - 1 = 63$; $N = 9$ nodes $\\implies h_{\\min} = \\lfloor \\log_2 9 \\rfloor = 3$.\n• Node / Level Convention (Root alone has height $H = 1$ — common in ISC textbooks): Height $H = 5 \\implies N_{\\max} = 2^5 - 1 = 31$; $N = 9$ nodes $\\implies H_{\\min} = \\lfloor \\log_2 9 \\rfloor + 1 = 4$.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: TREE TRAVERSALS, RECONSTRUCTION & BINARY SEARCH TREES (BST)
    // =========================================================================
    {
      id: 'c12-tree-traversals-bst',
      title: '5. Tree Traversals (Preorder, Inorder, Postorder), Tree Reconstruction & BST Operations',
      readTime: '16 min read',
      seo: {
        slug: 'isc-class-12-binary-tree-traversals-reconstruction-bst-java',
        title: 'Binary Tree Traversals, Reconstruction (Pre/Post + Inorder) & BST | ISC Class 12',
        h1: 'Preorder, Inorder & Postorder Traversals, Tree Reconstruction & Binary Search Trees (BST)',
        description:
          'Master recursive Preorder/Inorder/Postorder traversals, step-by-step unique tree reconstruction from Preorder+Inorder and Postorder+Inorder (from your DSA Tree Test), and BST algorithms.',
        keywords: ['Preorder Inorder Postorder traversal', 'Construct Binary Tree Preorder Inorder', 'Construct Binary Tree Postorder Inorder', 'Binary Search Tree Java'],
      },
      blocks: [
        {
          heading: '1. The Three Depth-First Binary Tree Traversals',
          paragraphs: [
            'Visiting every node of a binary tree exactly once in a systematic order is called Tree Traversal. The name of each traversal tells you EXACTLY when the Root (N) is visited relative to its Left (L) and Right (R) subtrees:',
          ],
          diagram: {
            id: 'tree-traversals-reconstruct',
            caption: 'Preorder, Inorder & Postorder traversals on a BST (left) and reconstructing the unique tree from Preorder + Inorder (right — DSA Tree Test C)',
          },
          table: {
            headers: ['Traversal', 'Visiting Order', 'Recursive Java Rule', 'Key Property & Application'],
            rows: [
              ['Preorder', 'Root → Left → Right (N–L–R)', 'print(r.data); pre(r.left); pre(r.right);', '1st element is ALWAYS the Root! Produces Prefix from an Expression Tree.'],
              ['Inorder', 'Left → Root → Right (L–N–R)', 'in(r.left); print(r.data); in(r.right);', 'Produces elements in ASCENDING SORTED ORDER for any Binary Search Tree (BST)!'],
              ['Postorder', 'Left → Right → Root (L–R–N)', 'post(r.left); post(r.right); print(r.data);', 'LAST element is ALWAYS the Root! Produces Postfix from an Expression Tree & used for deleting trees.'],
            ],
          },
        },
        {
          heading: '2. Unique Tree Reconstruction (DSA Tree Test C & D Solved Step-by-Step)',
          paragraphs: [
            'A Binary Tree can be UNIQUELY reconstructed if and only if you are given Inorder PLUS either Preorder OR Postorder. (Preorder + Postorder alone CANNOT uniquely determine a general binary tree — only a Strict/Full binary tree!)',
          ],
          qa: [
            {
              question: 'DSA Tree Test C (Preorder + Inorder): Reconstruct the unique Binary Tree from:\nPreorder: 3, 9, 20, 15, 7\nInorder : 9, 3, 15, 20, 7',
              answer: 'Step 1: First element of Preorder is 3 → Root = 3.\nStep 2: Locate 3 in Inorder [9 | 3 | 15, 20, 7] → Left subtree has [9], Right subtree has [15, 20, 7].\nStep 3: Left child of 3 is leaf 9.\nStep 4: Next in Preorder for right subtree is 20 → Root of right subtree = 20.\nStep 5: Locate 20 in Inorder [15 | 20 | 7] → Left child of 20 is 15, Right child of 20 is 7.\nVerification Postorder: 9, 15, 7, 20, 3!',
            },
            {
              question: 'DSA Tree Test D (Postorder + Inorder): Reconstruct the unique Binary Tree from:\nPostorder: 4, 2, 7, 8, 5, 6, 3, 1\nInorder  : 4, 2, 1, 7, 5, 8, 3, 6',
              answer: 'Read Postorder from RIGHT to LEFT to pick roots:',
              code: `Step 1: Last of Postorder = 1 -> Root = 1
        Split Inorder at 1: Left = [4, 2],  Right = [7, 5, 8, 3, 6]

Step 2 (Left Subtree — In: [4, 2], Post: [4, 2]):
        Last of Post = 2 -> Root = 2;  Inorder [4 | 2] -> 4 is Left child of 2.

Step 3 (Right Subtree — In: [7, 5, 8, 3, 6], Post: [7, 8, 5, 6, 3]):
        Last of Post = 3 -> Root = 3;
        Split Inorder at 3: Left = [7, 5, 8],  Right = [6] (leaf right child of 3).

Step 4 (Subtree [7, 5, 8] — Post: [7, 8, 5]):
        Last of Post = 5 -> Root = 5;
        Split Inorder [7 | 5 | 8] -> Left child = 7, Right child = 8.

Final Tree Summary:
  Root 1 -> Left: 2 (Left: 4),  Right: 3 (Left: 5 [L:7, R:8], Right: 6)
  Preorder Check: 1, 2, 4, 3, 5, 7, 8, 6`,
            },
          ],
        },
        {
          heading: '3. Binary Search Tree (BST) Recursive Algorithms (DSA Tree Test B Solved)',
          paragraphs: [
            'A Binary Search Tree (BST) obeys the ordering invariant at every node: ALL keys in the Left Subtree are strictly smaller than the node’s key, and ALL keys in the Right Subtree are strictly greater than the node’s key (Left < Root < Right). Searching takes $O(\\log n)$ on a balanced BST and degrades to $O(n)$ on a skewed BST.',
          ],
          codeTitle: 'Core Recursive BST & Binary Tree Methods (Insert, Sum, Count, Height & Even/Odd Print)',
          code: `class TNode {
    int data;
    TNode left, right;
    TNode(int d) { data = d; }
}

class BinaryTreeOps {
    // 1. Insert key into a BST (DSA Test B1)
    TNode insertBST(TNode root, int key) {
        if (root == null) return new TNode(key);
        if (key < root.data) root.left = insertBST(root.left, key);
        else if (key > root.data) root.right = insertBST(root.right, key);
        return root;
    }

    // 2. Recursive Inorder Traversal (prints BST in sorted order — DSA Test B3)
    void inorder(TNode root) {
        if (root == null) return;
        inorder(root.left);
        System.out.print(root.data + " ");
        inorder(root.right);
    }

    // 3. Sum of all nodes in a Binary Tree (DSA Test B4)
    int sumNodes(TNode root) {
        if (root == null) return 0;
        return root.data + sumNodes(root.left) + sumNodes(root.right);
    }

    // 4. Print only even (or odd) nodes (DSA Test B5)
    void printParity(TNode root, boolean wantEven) {
        if (root == null) return;
        printParity(root.left, wantEven);
        if ((root.data % 2 == 0) == wantEven) System.out.print(root.data + " ");
        printParity(root.right, wantEven);
    }

    // 5. Count total nodes & Count leaf nodes
    int countNodes(TNode root) {
        if (root == null) return 0;
        return 1 + countNodes(root.left) + countNodes(root.right);
    }

    int countLeaves(TNode root) {
        if (root == null) return 0;
        if (root.left == null && root.right == null) return 1;
        return countLeaves(root.left) + countLeaves(root.right);
    }

    // 6. Height of Binary Tree (Edge convention: empty = -1, single root = 0)
    int height(TNode root) {
        if (root == null) return -1;
        return 1 + Math.max(height(root.left), height(root.right));
    }
}`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE PRACTICE BANK (ISC PYQS + 20 BOARD-STYLE MCQS)
    // =========================================================================
    {
      id: 'c12-ll-tree-practice-bank',
      title: '6. Complete Practice Bank (ISC Board Tree PYQs Solved + 20 Linked List & Tree MCQs)',
      readTime: '20 min read',
      seo: {
        slug: 'isc-class-12-linked-list-binary-tree-pyqs-mcqs',
        title: 'ISC Class 12 Linked List & Binary Tree PYQs + 20 MCQs | Pi & Pixels',
        h1: 'Linked Lists & Binary Trees — Solved ISC Section C Tree PYQs & 20 Board MCQs',
        description:
          'Practice classic ISC Section C Binary Tree analysis questions (root, external/internal nodes, height, size, traversals) plus 20 MCQs covering Linked Lists and Binary Trees.',
        keywords: ['ISC Section C Binary Tree question', 'Linked List MCQs ISC', 'Binary Tree MCQs ISC'],
      },
      blocks: [
        {
          heading: 'Part A: Classic ISC Section C Binary Tree Questions (3–5 Marks Each)',
          qa: [
            {
              question: 'ISC Board Tree Question 1 (4 Marks): Refer to the labeled Binary Tree in Subtopic 4 (Root A; B has children D, E; C has children F, G; E has children H, I). Answer:\n(i) State the Root and all External (Leaf) nodes.\n(ii) Write the Preorder, Inorder, and Postorder traversals.\n(iii) State the Size of the right subtree of A and the Level of node H (Root at Level 0).\n(iv) List the Ancestors of node I.',
              answer: '(i) Root: A. External (Leaf) Nodes: D, F, G, H, I.\n(ii) Traversals:\n• Preorder (N–L–R): A, B, D, E, H, I, C, F, G\n• Inorder (L–N–R): D, B, H, E, I, A, F, C, G\n• Postorder (L–R–N): D, H, I, E, B, F, G, C, A\n(iii) Right subtree of A = {C, F, G} → Size = 3. Level of node H = 3 (path A → B → E → H has 3 edges).\n(iv) Ancestors of node I: E, B, A.',
            },
            {
              question: 'ISC Board Tree Question 2 (3 Marks): Differentiate between:\n(a) Internal Node vs External Node.\n(b) Depth of a Node vs Height of a Binary Tree.\n(c) Linear Data Structure vs Non-Linear Data Structure.',
              answer: '(a) Internal Node has at least one child (degree $\\ge 1$), whereas an External (Leaf) Node has zero children (degree $= 0$).\n(b) Depth of a node is the path length from the Root DOWN to that node (root has depth $0$), whereas Height of a tree is the longest path length from the Root down to the deepest leaf.\n(c) In Linear structures (Arrays, Linked Lists, Stacks, Queues) elements follow a sequential single-level order (1-to-1 adjacency), whereas in Non-Linear structures (Trees, Graphs) elements are arranged hierarchically or in networks (1-to-many / many-to-many adjacency).',
            },
          ],
        },
        {
          heading: 'Part B: 20 ISC Board & Examination MCQs (Linked Lists & Binary Trees)',
          qa: [
            {
              question: 'MCQ 1. In a Singly Linked List, each node contains:\n(a) Data only   (b) Data and previous pointer   (c) Data and next pointer   (d) Previous and next pointers',
              answer: 'Correct Option: (c) Data and next pointer.',
            },
            {
              question: 'MCQ 2. The link/next field of the last node in a Singly Linked List points to:\n(a) First node   (b) Itself   (c) null   (d) Random location',
              answer: 'Correct Option: (c) null.',
            },
            {
              question: 'MCQ 3. The first node of a Linked List is commonly accessed through which reference variable?\n(a) temp   (b) rear   (c) start (or head)   (d) null',
              answer: 'Correct Option: (c) start (or head).',
            },
            {
              question: 'MCQ 4. Traversing a Linked List means:\n(a) Inserting nodes   (b) Deleting nodes   (c) Visiting every node one by one   (d) Sorting nodes',
              answer: 'Correct Option: (c) Visiting every node one by one.',
            },
            {
              question: 'MCQ 5. In Java, a Linked List node is implemented using a:\n(a) Primitive array   (b) Self-referential Class   (c) Switch statement   (d) Interface only',
              answer: 'Correct Option: (b) Self-referential Class.',
            },
            {
              question: 'MCQ 6. What is the time complexity of inserting a new node at the BEGINNING of a Singly Linked List?\n(a) $O(1)$   (b) $O(\\log n)$   (c) $O(n)$   (d) $O(n^2)$',
              answer: 'Correct Option: (a) $O(1)$ (constant time — just 2 pointer assignments).',
            },
            {
              question: 'MCQ 7. What is the time complexity of searching for a key in an unsorted Singly Linked List of $n$ nodes?\n(a) $O(1)$   (b) $O(\\log n)$   (c) $O(n)$   (d) $O(n \\log n)$',
              answer: 'Correct Option: (c) $O(n)$ (Binary Search is NOT efficient on Linked Lists because random access takes $O(n)$!).',
            },
            {
              question: 'MCQ 8. Which Linked List variant allows direct bidirectional traversal (both forward and backward)?\n(a) Singly Linked List   (b) Doubly Linked List   (c) Linear Array   (d) Simple Stack',
              answer: 'Correct Option: (b) Doubly Linked List (each node has both prev/left and next/right links).',
            },
            {
              question: 'MCQ 9. In a Circular Linked List implemented using a single rear pointer, the first (front) node is directly accessible as:\n(a) rear   (b) rear.next   (c) null   (d) start.prev',
              answer: 'Correct Option: (b) rear.next.',
            },
            {
              question: 'MCQ 10. A Binary Tree is a:\n(a) Linear static data structure   (b) Linear dynamic data structure   (c) Non-linear hierarchical data structure   (d) Sequential file',
              answer: 'Correct Option: (c) Non-linear hierarchical data structure.',
            },
            {
              question: 'MCQ 11. What is the MAXIMUM number of children any node can have in a Binary Tree?\n(a) $1$   (b) $2$   (c) $3$   (d) Unlimited',
              answer: 'Correct Option: (b) $2$ (left child and right child).',
            },
            {
              question: 'MCQ 12. A node in a Binary Tree with degree $0$ (no children) is called:\n(a) Root node   (b) Internal node   (c) Leaf / External node   (d) Sibling node',
              answer: 'Correct Option: (c) Leaf / External node.',
            },
            {
              question: 'MCQ 13. How many edges are present in ANY tree containing $N = 25$ nodes?\n(a) $24$   (b) $25$   (c) $26$   (d) $50$',
              answer: 'Correct Option: (a) $24$ (always $N - 1$ edges).',
            },
            {
              question: 'MCQ 14. What is the maximum number of nodes possible at Level $4$ (with Root at Level $0$) of a Binary Tree?\n(a) $8$   (b) $16$   (c) $31$   (d) $32$',
              answer: 'Correct Option: (b) $16$ ($2^4 = 16$).',
            },
            {
              question: 'MCQ 15. How many null child pointers exist in ANY Binary Tree with $N = 12$ nodes?\n(a) $11$   (b) $12$   (c) $13$   (d) $24$',
              answer: 'Correct Option: (c) $13$ (always $N + 1$ null links: $2N - (N - 1) = N + 1$).',
            },
            {
              question: 'MCQ 16. In a Strict (Full) Binary Tree, if there are $7$ internal nodes of degree $2$, how many Leaf (External) nodes MUST there be?\n(a) $6$   (b) $7$   (c) $8$   (d) $14$',
              answer: 'Correct Option: (c) $8$ (by the identity $n_0 = n_2 + 1$).',
            },
            {
              question: 'MCQ 17. Which traversal of a Binary Search Tree (BST) ALWAYS produces all elements in ascending sorted order?\n(a) Preorder   (b) Inorder   (c) Postorder   (d) Level-order',
              answer: 'Correct Option: (b) Inorder (Left → Root → Right).',
            },
            {
              question: 'MCQ 18. In which traversal is the Root node ALWAYS visited LAST?\n(a) Preorder   (b) Inorder   (c) Postorder   (d) Breadth-First',
              answer: 'Correct Option: (c) Postorder (Left → Right → Root).',
            },
            {
              question: 'MCQ 19. Which pair of traversals is ALWAYS sufficient to uniquely reconstruct ANY general Binary Tree?\n(a) Preorder + Postorder   (b) Preorder + Inorder (or Postorder + Inorder)   (c) Inorder alone   (d) Preorder alone',
              answer: 'Correct Option: (b) Preorder + Inorder (or Postorder + Inorder).',
            },
            {
              question: 'MCQ 20. If a Binary Tree has $15$ nodes and is perfectly balanced (minimum possible height), what is its edge-height (Root at $0$)?\n(a) $2$   (b) $3$   (c) $4$   (d) $7$',
              answer: 'Correct Option: (b) $3$ ($\\lfloor \\log_2 15 \\rfloor = 3$, corresponding to $4$ levels: $1 + 2 + 4 + 8 = 15$ nodes).',
            },
          ],
        },
      ],
    },
  ],
};