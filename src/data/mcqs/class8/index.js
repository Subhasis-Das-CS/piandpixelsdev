// Exact syllabus order for Class 8 (ICSE) MCQ files.
// Add each planned *Mcqs.js file into this folder — Vite loads it automatically
// in this exact order without crashing on files you haven't created yet.
const TOPIC_ORDER = [
  './osGuiMcqs.js',                 // 1. Operating System (OS) & GUI
  './spreadsheetsMcqs.js',          // 2. Spreadsheets: Formulas, Functions & Charts
  './algorithmsFlowchartsMcqs.js',  // 3. Algorithms & Flowcharts
  './javaFundamentalsMcqs.js',      // 4. Program Coding — Track A: Java Fundamentals (BlueJ)
  './javaConditionalsMcqs.js',      // 5. Program Coding — Track A: Java Decision Control
  './pythonProgrammingMcqs.js',     // 6. Program Coding — Track B: Python Fundamentals & Control Flow
  './appDevelopmentMcqs.js',        // 7. App Development & MIT App Inventor
  './networksCloudMcqs.js',         // 8. Computer Networks & Cloud Computing
  './htmlWebDesignMcqs.js',         // 9. HTML5 & Web Design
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

// Keep planned syllabus order first, then append any extra *Mcqs.js added later
const orderedPaths = [
  ...TOPIC_ORDER.filter((p) => p in modules),
  ...Object.keys(modules).filter((p) => !TOPIC_ORDER.includes(p)),
];

export const CLASS8_PRACTICE_TOPICS = orderedPaths
  .map((path) => extractTopic(modules[path]))
  .filter(Boolean);