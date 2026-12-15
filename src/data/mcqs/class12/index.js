// Exact syllabus order for Class 12 (ISC Computer Science 868) MCQ files.
// Vite automatically loads each *Mcqs.js file in this exact order as you add them.
const TOPIC_ORDER = [
  './propositionalLogicMcqs.js',    // 1. Propositional Logic & Boolean Laws
  './kmapCanonicalMcqs.js',         // 2. Canonical Forms (SOP/POS) & Karnaugh Maps
  './combinationalHardwareMcqs.js', // 3. Logic Gates & Combinational Circuits
  './complexityNotationMcqs.js',    // 4. Algorithm Analysis (Big-O) & Expression Notation
  './arraysAddressingMcqs.js',      // 5. 1D/2D Arrays & Memory Address Calculation
  './stringsTokenizerMcqs.js',      // 6. String Handling, StringTokenizer & StringBuffer
  './recursionCallByRefMcqs.js',    // 7. Call by Reference & Recursion (With Dry Runs)
  './inheritanceInterfacesMcqs.js', // 8. Inheritance, Interfaces & Polymorphism (Sec C)
  './linearDataStructuresMcqs.js',  // 9. Stacks, Queues, Circular Queue, Deque & Linked List
  './binaryTreesMcqs.js',           // 10. Binary Trees, BST & Tree Traversals
];

const modules = import.meta.glob('./*Mcqs.js', { eager: true });

const extractTopic = (mod) => {
  if (!mod) return null;
  if (mod.default && Array.isArray(mod.default.questions)) return mod.default;
  return (
    Object.values(mod).find(
      (val) => val && typeof val === 'object' && Array.isArray(val.questions)
    ) || null
  );
};

const orderedPaths = [
  ...TOPIC_ORDER.filter((p) => p in modules),
  ...Object.keys(modules).filter((p) => !TOPIC_ORDER.includes(p)),
];

export const CLASS12_PRACTICE_TOPICS = orderedPaths
  .map((path) => extractTopic(modules[path]))
  .filter(Boolean);