// Shared SVG Diagram Definitions for Binary Trees & Singly Linked Lists
const TREE_ALPHA = {
  type: 'tree',
  caption: 'Binary Tree 1 (Root: A)',
  nodes: [
    { id: 'A', x: 270, y: 42, type: 'root' },
    { id: 'B', x: 150, y: 108, type: 'internal' },
    { id: 'C', x: 390, y: 108, type: 'internal' },
    { id: 'D', x: 85, y: 174, type: 'leaf' },
    { id: 'E', x: 215, y: 174, type: 'internal' },
    { id: 'F', x: 445, y: 174, type: 'internal' },
    { id: 'G', x: 165, y: 240, type: 'leaf' },
    { id: 'H', x: 395, y: 240, type: 'leaf' },
    { id: 'I', x: 495, y: 240, type: 'leaf' },
  ],
  edges: [
    ['A', 'B'], ['A', 'C'],
    ['B', 'D'], ['B', 'E'],
    ['E', 'G'],
    ['C', 'F'],
    ['F', 'H'], ['F', 'I'],
  ],
};

const TREE_BST = {
  type: 'tree',
  caption: 'Binary Search Tree (Root: 50)',
  nodes: [
    { id: '50', x: 270, y: 42, type: 'root' },
    { id: '30', x: 155, y: 108, type: 'internal' },
    { id: '70', x: 385, y: 108, type: 'internal' },
    { id: '20', x: 95, y: 174, type: 'leaf' },
    { id: '40', x: 215, y: 174, type: 'internal' },
    { id: '80', x: 445, y: 174, type: 'leaf' },
    { id: '35', x: 165, y: 240, type: 'leaf' },
  ],
  edges: [
    ['50', '30'], ['50', '70'],
    ['30', '20'], ['30', '40'],
    ['40', '35'],
    ['70', '80'],
  ],
};

const TREE_EXPR = {
  type: 'tree',
  caption: 'Expression Binary Tree (Root: *)',
  nodes: [
    { id: '*', x: 270, y: 44, type: 'root' },
    { id: '+', x: 155, y: 114, type: 'internal' },
    { id: '-', x: 385, y: 114, type: 'internal' },
    { id: 'A', x: 95, y: 184, type: 'leaf' },
    { id: 'B', x: 215, y: 184, type: 'leaf' },
    { id: 'C', x: 325, y: 184, type: 'leaf' },
    { id: 'D', x: 445, y: 184, type: 'leaf' },
  ],
  edges: [
    ['*', '+'], ['*', '-'],
    ['+', 'A'], ['+', 'B'],
    ['-', 'C'], ['-', 'D'],
  ],
};

const TREE_ISC_M = {
  type: 'tree',
  caption: 'Binary Tree (Root: M)',
  nodes: [
    { id: 'M', x: 270, y: 42, type: 'root' },
    { id: 'N', x: 155, y: 108, type: 'internal' },
    { id: 'O', x: 385, y: 108, type: 'internal' },
    { id: 'P', x: 95, y: 174, type: 'leaf' },
    { id: 'Q', x: 215, y: 174, type: 'internal' },
    { id: 'R', x: 325, y: 174, type: 'leaf' },
    { id: 'S', x: 165, y: 240, type: 'leaf' },
    { id: 'T', x: 265, y: 240, type: 'leaf' },
  ],
  edges: [
    ['M', 'N'], ['M', 'O'],
    ['N', 'P'], ['N', 'Q'],
    ['Q', 'S'], ['Q', 'T'],
    ['O', 'R'],
  ],
};

const LL_BASIC = {
  type: 'linked-list',
  caption: 'Singly Linked List (each node has fields data and link)',
  nodes: ['10', '20', '30', '40'],
  pointers: [{ index: 0, label: 'start', color: '#1d4ed8' }],
};

const LL_INSERT = {
  type: 'linked-list',
  caption: 'Singly Linked List with start at 5 and ptr at 15',
  nodes: ['5', '15', '25', '35'],
  pointers: [
    { index: 0, label: 'start', color: '#1d4ed8' },
    { index: 1, label: 'ptr', color: '#d97706' },
  ],
};

const LL_TRACE = {
  type: 'linked-list',
  caption: 'Singly Linked List passed to trace(Node start)',
  nodes: ['4', '7', '2', '9'],
  pointers: [{ index: 0, label: 'start', color: '#1d4ed8' }],
};

export const c12LinkedListsTreesMcqs = {
  id: 'c12-linked-lists-trees',
  title: 'Linked Lists & Binary Trees',
  shortTitle: 'Linked Lists & Trees',
  description:
    'Self-referential Node classes, Singly/Doubly/Circular Linked Lists, insertion/deletion pointer order, Linked Stack & Queue, Binary Tree terminology, formulas, SVG tree traversals (Pre/In/Postorder) & tree reconstruction.',
  questions: [
    // =========================================================================
    // SECTION 1: LINKED LISTS — STRUCTURE, POINTERS & OPERATIONS (Q1–Q10)
    // =========================================================================
    {
      id: 'C12-LT-01',
      number: 1,
      question: 'Why is a Linked List Node class (class Node { int data; Node link; }) called a "Self-Referential Structure"?',
      options: [
        'Because it calls main() recursively inside its constructor',
        'Because one of its instance fields holds a reference to another object of the exact same class (Node)',
        'Because it inherits from java.util.LinkedList automatically',
        'Because its data field must always equal its memory address',
      ],
      correctIndex: 1,
      explanation:
        'A self-referential class contains a reference variable of its own type (Node link) so nodes can chain together dynamically in Heap memory.',
    },
    {
      id: 'C12-LT-02',
      number: 2,
      question: 'Refer to the Singly Linked List shown below. What value does the Java expression  start.link.link.data  evaluate to?',
      visual: LL_BASIC,
      options: [
        '10',
        '20',
        '30',
        '40',
      ],
      correctIndex: 2,
      explanation:
        'start points to 10; start.link moves to 20; start.link.link moves to 30; therefore start.link.link.data is 30.',
    },
    {
      id: 'C12-LT-03',
      number: 3,
      question: 'In a non-empty Singly Linked List (starting at Node ptr = start;), what is the difference between looping with  while (ptr != null)  versus  while (ptr.link != null) ?',
      options: [
        'Both stop with ptr pointing to the last node',
        'while (ptr != null) visits EVERY node and ends with ptr == null; while (ptr.link != null) stops WITH ptr pointing at the LAST node',
        'while (ptr.link != null) causes an infinite loop',
        'while (ptr != null) skips the very first node',
      ],
      correctIndex: 1,
      explanation:
        'Use while (ptr != null) for full traversal (printing, counting, summing), and while (ptr.link != null) when you need ptr to stop ON the last node (e.g., to append a new node at the tail).',
    },
    {
      id: 'C12-LT-04',
      number: 4,
      question: 'To insert a newly created node  nptr  at the BEGINNING of a Singly Linked List pointed to by  start, which statement sequence is mandatory?',
      options: [
        'start = nptr;  nptr.link = start;',
        'nptr.link = start;  start = nptr;',
        'start.link = nptr;  nptr.link = null;',
        'nptr = start.link;  start = nptr;',
      ],
      correctIndex: 1,
      explanation:
        'You MUST connect nptr.link = start FIRST before updating start = nptr. Reversing the order overwrites start immediately, creating a self-loop and losing all existing nodes!',
    },
    {
      id: 'C12-LT-05',
      number: 5,
      question: 'Look at the Singly Linked List below where ptr points to node 15. To insert a new node temp (with data 20) immediately AFTER ptr (between 15 and 25), which two statements must execute in exact order?',
      visual: LL_INSERT,
      options: [
        'ptr.link = temp;  temp.link = ptr.link;',
        'temp.link = ptr.link;  ptr.link = temp;',
        'temp.link = ptr;  ptr.link = null;',
        'start.link = temp;  temp.link = ptr;',
      ],
      correctIndex: 1,
      explanation:
        'First point temp.link to 25 (which is currently ptr.link), and then rewire ptr.link to temp. Doing ptr.link = temp first would lose the reference to node 25.',
    },
    {
      id: 'C12-LT-06',
      number: 6,
      question: 'Using the same list (5 → 15 → 25 → 35) where ptr points to 15, what does executing  ptr.link = ptr.link.link;  do?',
      visual: LL_INSERT,
      options: [
        'Deletes node 15',
        'Deletes node 25 by bypassing it so 15 now links directly to 35',
        'Duplicates node 25',
        'Deletes the last node 35',
      ],
      correctIndex: 1,
      explanation:
        'ptr.link.link references node 35. Assigning ptr.link = ptr.link.link unlinks node 25 (making it eligible for Java Garbage Collection), leaving 5 → 15 → 35 → null.',
    },
    {
      id: 'C12-LT-07',
      number: 7,
      question: 'Trace this ISC method on the Linked List shown below:\nint calc(Node start) {\n    int s = 0;\n    for (Node p = start; p != null; p = p.link)\n        if (p.data % 2 != 0) s += p.data;\n    return s;\n}\nWhat value is returned?',
      visual: LL_TRACE,
      options: [
        '6',
        '16',
        '22',
        '9',
      ],
      correctIndex: 1,
      explanation:
        'The loop traverses 4 → 7 → 2 → 9 and adds only odd values (p.data % 2 != 0): 7 + 9 = 16.',
    },
    {
      id: 'C12-LT-08',
      number: 8,
      question: 'When implementing a Stack using a Singly Linked List (with a single pointer top), why should BOTH push() and pop() operate at the HEAD (front) of the list?',
      options: [
        'Because Java forbids deleting from the tail of a linked list',
        'Because inserting and deleting at the head both run in O(1) constant time without traversing the list',
        'Because operating at the head automatically sorts the stack',
        'Because a Linked Stack cannot hold more than 10 nodes otherwise',
      ],
      correctIndex: 1,
      explanation:
        'Deleting from the tail of a singly linked list requires finding the second-last node in O(n) time, whereas pushing and popping at top (head) both take O(1) time.',
    },
    {
      id: 'C12-LT-09',
      number: 9,
      question: 'What is the time complexity of (i) accessing the k-th element by index and (ii) inserting a new node at the beginning of a Singly Linked List of n nodes?',
      options: [
        'O(1) and O(n)',
        'O(n) and O(1)',
        'O(1) and O(1)',
        'O(log n) and O(1)',
      ],
      correctIndex: 1,
      explanation:
        'Unlike arrays, Linked Lists lack contiguous random access so reaching the k-th node takes O(n) traversal, whereas inserting at the head only updates two references in O(1).',
    },
    {
      id: 'C12-LT-10',
      number: 10,
      question: 'Which statement accurately distinguishes a Circular Linked List and a Doubly Linked List?',
      options: [
        'In a Circular Linked List, the last node’s link points back to start (never null); in a Doubly Linked List, every node stores BOTH prev and next references for bidirectional traversal',
        'A Doubly Linked List cannot be empty, whereas a Circular Linked List can',
        'A Circular Linked List stores two data fields per node, whereas a Doubly Linked List stores one',
        'Both disallow insertion at the beginning of the list',
      ],
      correctIndex: 0,
      explanation:
        'Circular lists close the ring (last.link = start), while Doubly Linked Lists keep two links (prev and next) enabling backward traversal and O(1) deletion when given a node pointer.',
    },

    // =========================================================================
    // SECTION 2: BINARY TREE TERMINOLOGY & FORMULAS WITH SVG TREES (Q11–Q19)
    // =========================================================================
    {
      id: 'C12-LT-11',
      number: 11,
      question: 'Examine Binary Tree 1 below. Which option correctly lists ALL External (Leaf) nodes and the total count of Internal (Non-Leaf) nodes?',
      visual: TREE_ALPHA,
      options: [
        'External (Leaves): {D, G, H, I}   |   Internal count: 5 (A, B, C, E, F)',
        'External (Leaves): {D, E, H, I}   |   Internal count: 5 (A, B, C, F, G)',
        'External (Leaves): {D, G, H, I}   |   Internal count: 4 (B, C, E, F)',
        'External (Leaves): {G, H, I}      |   Internal count: 6 (A, B, C, D, E, F)',
      ],
      correctIndex: 0,
      explanation:
        'External (leaf) nodes have 0 children: D, G, H, I (4 nodes). All remaining nodes with at least one child (including the root A) are internal nodes: A, B, C, E, F (5 nodes).',
    },
    {
      id: 'C12-LT-12',
      number: 12,
      question: 'In Binary Tree 1 below, what are the DEGREES (number of direct children) of nodes C, F, and G respectively?',
      visual: TREE_ALPHA,
      options: [
        '2, 2, and 1',
        '1, 2, and 0',
        '1, 1, and 0',
        '2, 1, and 0',
      ],
      correctIndex: 1,
      explanation:
        'Node C has 1 child (F) → degree 1; node F has 2 children (H, I) → degree 2; node G is a leaf with no children → degree 0.',
    },
    {
      id: 'C12-LT-13',
      number: 13,
      question: 'Refer to the Binary Tree with Root M below. What is the size of the Left Subtree of M, the size of the Right Subtree of M, and the set of nodes at Level 2 (taking Root M as Level 0)?',
      visual: TREE_ISC_M,
      options: [
        'Left size = 5, Right size = 2, Level 2 = {P, Q, R}',
        'Left size = 4, Right size = 3, Level 2 = {N, O}',
        'Left size = 5, Right size = 2, Level 2 = {S, T}',
        'Left size = 3, Right size = 2, Level 2 = {P, Q, R}',
      ],
      correctIndex: 0,
      explanation:
        'Left subtree of M = {N, P, Q, S, T} (size 5). Right subtree of M = {O, R} (size 2). Level 0 = {M}, Level 1 = {N, O}, Level 2 = {P, Q, R}, Level 3 = {S, T}.',
    },
    {
      id: 'C12-LT-14',
      number: 14,
      question: 'In the Binary Search Tree below (Root: 50), what are the Sibling of node 20 and the complete set of Ancestors of node 35?',
      visual: TREE_BST,
      options: [
        'Sibling of 20: 35   |   Ancestors of 35: {40, 30}',
        'Sibling of 20: 40   |   Ancestors of 35: {40, 30, 50}',
        'Sibling of 20: 70   |   Ancestors of 35: {40, 30, 50}',
        'Sibling of 20: 40   |   Ancestors of 35: {30, 50}',
      ],
      correctIndex: 1,
      explanation:
        'Siblings share the same parent: both 20 and 40 are direct children of 30. Ancestors of 35 are all nodes along the upward path from 35 to the root: 40, 30, and 50.',
    },
    {
      id: 'C12-LT-15',
      number: 15,
      question: 'What is the MAXIMUM number of nodes possible at Level L (where Root is Level 0), and the MAXIMUM total nodes in a Binary Tree of height h (counting edges, Root at Level 0)?',
      options: [
        '2·L   and   2^h',
        '2^L   and   2^(h + 1) − 1',
        '2^(L − 1)   and   2^h − 1',
        'L²   and   2^h + 1',
      ],
      correctIndex: 1,
      explanation:
        'Each level doubles the capacity: Level 0 has 2⁰ = 1, Level L has at most 2^L nodes. Summing 2⁰ + 2¹ + ... + 2^h yields 2^(h + 1) − 1 total nodes.',
    },
    {
      id: 'C12-LT-16',
      number: 16,
      question: 'Any non-empty Binary Tree containing exactly N nodes MUST have how many edges (branches)?',
      options: [
        'N',
        'N − 1',
        'N + 1',
        '2N − 1',
      ],
      correctIndex: 1,
      explanation:
        'Every node except the root has exactly one incoming edge from its parent, so a tree with N nodes always has exactly N − 1 edges.',
    },
    {
      id: 'C12-LT-17',
      number: 17,
      question: 'Which statement accurately defines a STRICT (FULL) Binary Tree?',
      options: [
        'Every leaf must sit at the exact same level',
        'Every node in the tree has EITHER 0 children OR exactly 2 children (no node has degree 1)',
        'Every node has only a left child',
        'All values in the left subtree are smaller than the root',
      ],
      correctIndex: 1,
      explanation:
        'In a Strict (or Full / Proper) Binary Tree, every internal node has exactly 2 children — no node can have a single child.',
    },
    {
      id: 'C12-LT-18',
      number: 18,
      question: 'In a Strict (Full) Binary Tree where every internal node has exactly 2 children, if there are 12 internal nodes, how many External (Leaf) nodes MUST the tree contain?',
      options: [
        '11',
        '12',
        '13',
        '24',
      ],
      correctIndex: 2,
      explanation:
        'By the Fundamental Leaf Formula for Strict Binary Trees, L = I + 1. With I = 12 internal nodes, there are L = 12 + 1 = 13 leaf nodes (and 25 nodes total).',
    },
    {
      id: 'C12-LT-19',
      number: 19,
      question: 'For a Binary Tree with N = 15 nodes, what are its MINIMUM possible height (balanced) and MAXIMUM possible height (skewed/degenerate), counting edges from root?',
      options: [
        'Minimum = 3, Maximum = 14',
        'Minimum = 4, Maximum = 15',
        'Minimum = 2, Maximum = 14',
        'Minimum = 3, Maximum = 7',
      ],
      correctIndex: 0,
      explanation:
        'Minimum height (edges) = floor(log₂ 15) = 3 (a perfect tree of 4 levels holds 2⁴ − 1 = 15 nodes). Maximum height (skewed chain) = N − 1 = 14 edges.',
    },

    // =========================================================================
    // SECTION 3: BINARY TREE TRAVERSALS WITH SVG TREES (Q20–Q26)
    // =========================================================================
    {
      id: 'C12-LT-20',
      number: 20,
      question: 'Which sequence correctly matches the visiting order of Preorder, Inorder, and Postorder traversals respectively?',
      options: [
        'Preorder: L-Root-R  |  Inorder: Root-L-R  |  Postorder: L-R-Root',
        'Preorder: Root-L-R  |  Inorder: L-Root-R  |  Postorder: L-R-Root',
        'Preorder: Root-R-L  |  Inorder: L-Root-R  |  Postorder: R-L-Root',
        'Preorder: L-R-Root  |  Inorder: Root-L-R  |  Postorder: L-Root-R',
      ],
      correctIndex: 1,
      explanation:
        'Left always precedes Right; the prefix tells you WHEN the Root is visited: Pre (before L & R), In (between L & R), and Post (after L & R).',
    },
    {
      id: 'C12-LT-21',
      number: 21,
      question: 'Determine the PREORDER traversal (Root → Left → Right) of Binary Tree 1 shown below:',
      visual: TREE_ALPHA,
      options: [
        'D B G E A C H F I',
        'A B D E G C F H I',
        'D G E B H I F C A',
        'A B C D E F G H I',
      ],
      correctIndex: 1,
      explanation:
        'Visit Root A → Left subtree (B → D → E → G) → Right subtree (C → F → H → I), producing A B D E G C F H I.',
    },
    {
      id: 'C12-LT-22',
      number: 22,
      question: 'Determine the INORDER traversal (Left → Root → Right) of Binary Tree 1 shown below:',
      visual: TREE_ALPHA,
      options: [
        'D B G E A C H F I',
        'D B E G A H F I C',
        'A B D E G C F H I',
        'D G E B A C H F I',
      ],
      correctIndex: 0,
      explanation:
        'Left subtree of A: D → B → G → E. Then Root A. Right subtree of A: C (no left child) → H → F → I. Combined: D B G E A C H F I.',
    },
    {
      id: 'C12-LT-23',
      number: 23,
      question: 'Determine the POSTORDER traversal (Left → Right → Root) of Binary Tree 1 shown below:',
      visual: TREE_ALPHA,
      options: [
        'D E G B H I F C A',
        'D G E B H I F C A',
        'G D E B H F I C A',
        'D G E B C H I F A',
      ],
      correctIndex: 1,
      explanation:
        'Left subtree of A: D → (G → E) → B = D G E B. Right subtree of A: (H → I → F) → C = H I F C. Finally Root A → D G E B H I F C A.',
    },
    {
      id: 'C12-LT-24',
      number: 24,
      question: 'Determine the INORDER traversal of the Binary Search Tree shown below (Root: 50):',
      visual: TREE_BST,
      options: [
        '50, 30, 20, 40, 35, 70, 80',
        '20, 35, 40, 30, 80, 70, 50',
        '20, 30, 35, 40, 50, 70, 80',
        '20, 30, 40, 35, 50, 70, 80',
      ],
      correctIndex: 2,
      explanation:
        'Inorder traversal of any valid Binary Search Tree ALWAYS visits keys in strictly ascending sorted order: 20, 30, 35, 40, 50, 70, 80.',
    },
    {
      id: 'C12-LT-25',
      number: 25,
      question: 'Determine the POSTORDER traversal (Left → Right → Root) of the Binary Tree with Root M shown below:',
      visual: TREE_ISC_M,
      options: [
        'M N P Q S T O R',
        'P N S Q T M R O',
        'P S T Q N R O M',
        'P S Q T N R O M',
      ],
      correctIndex: 2,
      explanation:
        'Left subtree of M: P → (S → T → Q) → N = P S T Q N. Right subtree of M: R → O. Finally Root M → P S T Q N R O M.',
    },
    {
      id: 'C12-LT-26',
      number: 26,
      question: 'For the Expression Binary Tree shown below, what expressions are generated by its PREORDER (Prefix) and POSTORDER (Postfix) traversals respectively?',
      visual: TREE_EXPR,
      options: [
        'Preorder: * + A B - C D   |   Postorder: A B + C D - *',
        'Preorder: + A B * - C D   |   Postorder: A B C D + - *',
        'Preorder: * A B + C D -   |   Postorder: A + B * C - D',
        'Preorder: A B + C D - *   |   Postorder: * + A B - C D',
      ],
      correctIndex: 0,
      explanation:
        'Preorder yields Prefix notation (* + A B - C D), Inorder yields Infix ((A + B) * (C - D)), and Postorder yields Postfix notation (A B + C D - *).',
    },

    // =========================================================================
    // SECTION 4: TREE RECONSTRUCTION & RECURSIVE TREE METHODS (Q27–Q30)
    // =========================================================================
    {
      id: 'C12-LT-27',
      number: 27,
      question: 'Which pair of traversals is NOT sufficient on its own to UNIQUELY reconstruct a general Binary Tree (with distinct node labels)?',
      options: [
        'Inorder and Preorder',
        'Inorder and Postorder',
        'Preorder and Postorder',
        'Both (A) and (B) cannot reconstruct a tree',
      ],
      correctIndex: 2,
      explanation:
        'Inorder is mandatory to separate left and right subtrees around each root. Without Inorder, Preorder + Postorder can correspond to multiple distinct trees when a node has only 1 child.',
    },
    {
      id: 'C12-LT-28',
      number: 28,
      question: 'A Binary Tree has:\nPreorder:  A B D E C F\nInorder:   D B E A F C\nWhat is its POSTORDER traversal?',
      options: [
        'D E B C F A',
        'D E B F C A',
        'E D B F C A',
        'D B E F C A',
      ],
      correctIndex: 1,
      explanation:
        'Root = A (first in Preorder). Inorder splits into Left = (D B E) and Right = (F C). Left subtree has root B with children D (left) and E (right) → Postorder D E B. Right subtree has root C with left child F → Postorder F C. Combining with Root A gives D E B F C A.',
    },
    {
      id: 'C12-LT-29',
      number: 29,
      question: 'A Binary Tree has:\nPostorder:  G D E B H F C A\nInorder:    D G B E A F H C\nIdentify the Root of the entire tree and the Root of its RIGHT subtree respectively:',
      options: [
        'Root = A,   Right Subtree Root = F',
        'Root = A,   Right Subtree Root = C',
        'Root = G,   Right Subtree Root = C',
        'Root = A,   Right Subtree Root = H',
      ],
      correctIndex: 1,
      explanation:
        'The last element of Postorder (A) is the overall Root. Splitting Inorder around A gives Right Subtree = {F, H, C} (3 nodes). Looking at the corresponding 3-node slice in Postorder (H F C), its last element C is the root of the right subtree.',
    },
    {
      id: 'C12-LT-30',
      number: 30,
      question: 'What does the following recursive Java Binary Tree method compute?\nint compute(Node root) {\n    if (root == null) return 0;\n    if (root.left == null && root.right == null) return 1;\n    return compute(root.left) + compute(root.right);\n}',
      options: [
        'Total number of nodes in the binary tree',
        'Height of the binary tree',
        'Total number of External (Leaf) nodes in the binary tree',
        'Total number of Internal nodes in the binary tree',
      ],
      correctIndex: 2,
      explanation:
        'The method returns 1 ONLY when both root.left and root.right are null (a leaf node), and sums those counts recursively across both subtrees.',
    },
  ],
};