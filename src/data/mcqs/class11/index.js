// Auto-imports every MCQ module in src/data/mcqs/class11/ (excluding index.js)
const modules = import.meta.glob(['./*.js', '!./index.js'], { eager: true });

// Keeps topics in exact ISC Class 11 syllabus order.
const TOPIC_ORDER = [
  'c11-number-systems',
  'c11-propositional-logic',
  'c11-oop-exceptions-objects',
  'c11-arrays-strings-isc',
  'c11-recursion',
  'c11-file-handling',
  'c11-trends-ethics',
  'c11-specimen-pyqs',
];

const isValidTopic = (obj) =>
  obj &&
  typeof obj === 'object' &&
  typeof obj.id === 'string' &&
  Array.isArray(obj.questions);

const loadedTopics = [];
const seenIds = new Set();

Object.values(modules).forEach((mod) => {
  Object.values(mod).forEach((exported) => {
    const candidates = Array.isArray(exported) ? exported : [exported];
    candidates.forEach((topic) => {
      if (isValidTopic(topic) && !seenIds.has(topic.id)) {
        seenIds.add(topic.id);
        loadedTopics.push(topic);
      }
    });
  });
});

loadedTopics.sort((a, b) => {
  const idxA = TOPIC_ORDER.indexOf(a.id);
  const idxB = TOPIC_ORDER.indexOf(b.id);
  if (idxA !== -1 && idxB !== -1) return idxA - idxB;
  if (idxA !== -1) return -1;
  if (idxB !== -1) return 1;
  return (a.title || a.id).localeCompare(b.title || b.id);
});

export const CLASS11_TOPICS = loadedTopics;
export const CLASS11_TOTAL_MCQS = loadedTopics.reduce(
  (sum, t) => sum + t.questions.length,
  0
);

export default CLASS11_TOPICS;