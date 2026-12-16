// Utilities for parsing, validating, and merging Firestore-hosted Practice MCQ JSON banks
// with built-in static syllabus MCQ topics (zero breaking changes to existing banks).

const LETTER_TO_INDEX = { A: 0, B: 1, C: 2, D: 3, E: 4, F: 5 };

export const slugifyTopicId = (text = '') =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);

const stripCodeFences = (raw = '') => {
  let s = String(raw || '').trim();
  if (s.startsWith('```')) {
    s = s.replace(/^```[a-zA-Z0-9_-]*\s*/i, '');
    s = s.replace(/\s*```\s*$/, '');
  }
  return s.trim();
};

const normalizeCorrectIndex = (val, optionsLength) => {
  if (typeof val === 'number' && Number.isInteger(val)) {
    if (val >= 0 && val < optionsLength) return val;
  }
  if (typeof val === 'string') {
    const trimmed = val.trim().toUpperCase();
    if (trimmed in LETTER_TO_INDEX && LETTER_TO_INDEX[trimmed] < optionsLength) {
      return LETTER_TO_INDEX[trimmed];
    }
    const parsed = Number(trimmed);
    if (Number.isInteger(parsed) && parsed >= 0 && parsed < optionsLength) {
      return parsed;
    }
  }
  return -1;
};

const normalizeQuestion = (q, idx, topicId) => {
  if (!q || typeof q !== 'object') {
    throw new Error(`Question #${idx + 1} must be a JSON object.`);
  }

  const questionText = String(q.question || q.q || q.prompt || '').trim();
  if (!questionText) {
    throw new Error(`Question #${idx + 1} is missing a "question" text field.`);
  }

  const rawOptions = Array.isArray(q.options) ? q.options : [];
  const options = rawOptions.map((o) => String(o ?? '').trim()).filter((o) => o.length > 0);
  if (options.length < 2 || options.length > 6) {
    throw new Error(
      `Question #${idx + 1} ("${questionText.slice(0, 40)}...") must have between 2 and 6 options.`
    );
  }

  const rawCorrect =
    q.correctIndex !== undefined
      ? q.correctIndex
      : q.answerIndex !== undefined
      ? q.answerIndex
      : q.answer !== undefined
      ? q.answer
      : q.correct;

  const correctIndex = normalizeCorrectIndex(rawCorrect, options.length);
  if (correctIndex === -1) {
    throw new Error(
      `Question #${idx + 1} has an invalid "correctIndex" (expected 0–${options.length - 1} or A–D).`
    );
  }

  const prefix = slugifyTopicId(topicId || 'mcq').toUpperCase().slice(0, 14) || 'MCQ';
  const id = String(q.id || `${prefix}-${String(idx + 1).padStart(2, '0')}`).trim();
  const number = Number.isInteger(Number(q.number)) && Number(q.number) > 0 ? Number(q.number) : idx + 1;
  const explanation = String(q.explanation || q.solution || '').trim();
  const code = q.code ? String(q.code) : undefined;

  const normalized = {
    id,
    number,
    question: questionText,
    options,
    correctIndex,
    explanation,
  };
  if (code) normalized.code = code;
  return normalized;
};

const normalizeTopicObject = (rawTopic, defaults = {}, indexOffset = 0) => {
  if (!rawTopic || typeof rawTopic !== 'object') {
    throw new Error('Each topic entry must be a JSON object.');
  }

  const title = String(rawTopic.title || defaults.title || '').trim();
  if (!title) {
    throw new Error(
      'Topic is missing a "title". Provide "title" in the JSON or enter a Fallback Topic Title above.'
    );
  }

  const classId = String(rawTopic.classId || defaults.classId || '').trim();
  if (!classId) {
    throw new Error(`Topic "${title}" is missing a target classId.`);
  }

  const rawId = String(rawTopic.id || rawTopic.topicId || defaults.topicId || '').trim();
  const id = rawId || `${classId}-${slugifyTopicId(title)}`;
  const shortTitle = String(rawTopic.shortTitle || title.slice(0, 28)).trim();
  const description = String(rawTopic.description || defaults.description || '').trim();
  const board = String(rawTopic.board || defaults.board || 'All').trim() || 'All';
  const order =
    Number.isFinite(Number(rawTopic.order)) && rawTopic.order !== ''
      ? Number(rawTopic.order)
      : Number.isFinite(Number(defaults.order)) && defaults.order !== ''
      ? Number(defaults.order) + indexOffset
      : 50 + indexOffset;

  if (!Array.isArray(rawTopic.questions) || rawTopic.questions.length === 0) {
    throw new Error(`Topic "${title}" must contain a non-empty "questions" array.`);
  }

  const seenQIds = new Set();
  const questions = rawTopic.questions.map((q, idx) => {
    const nq = normalizeQuestion(q, idx, id);
    let finalId = nq.id;
    let suffix = 2;
    while (seenQIds.has(finalId)) {
      finalId = `${nq.id}-${suffix++}`;
    }
    seenQIds.add(finalId);
    return { ...nq, id: finalId, number: idx + 1 };
  });

  return {
    id,
    topicId: id,
    classId,
    board,
    title,
    shortTitle,
    description,
    order,
    published: rawTopic.published !== false,
    questions,
  };
};

/**
 * Parses JSON text into an array of validated, Firestore-ready practice topics.
 * Supports:
 *  1) Single Topic Object: { id, classId?, title, shortTitle?, description?, questions: [...] }
 *  2) Array of Topic Objects: [ { id, title, questions: [...] }, ... ]
 *  3) Wrapper Object: { classId?, topics: [ ... ] }
 *  4) Raw Questions Array: [ { question, options, correctIndex, explanation }, ... ]
 *     (uses defaults.title / defaults.classId from UI form)
 */
export const parsePracticeMcqJson = (rawText, defaults = {}) => {
  const cleaned = stripCodeFences(rawText);
  if (!cleaned) {
    throw new Error('Paste JSON or upload a .json file first.');
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`Invalid JSON syntax: ${err.message}`);
  }

  // Case 3: { topics: [...] }
  if (parsed && !Array.isArray(parsed) && Array.isArray(parsed.topics)) {
    const sharedDefaults = {
      ...defaults,
      classId: parsed.classId || defaults.classId,
      board: parsed.board || defaults.board,
    };
    return parsed.topics.map((t, idx) => normalizeTopicObject(t, sharedDefaults, idx));
  }

  // Case 1: Single topic object { title, questions: [...] }
  if (parsed && !Array.isArray(parsed) && Array.isArray(parsed.questions)) {
    return [normalizeTopicObject(parsed, defaults, 0)];
  }

  // Case 2 or 4: Array
  if (Array.isArray(parsed)) {
    if (parsed.length === 0) {
      throw new Error('JSON array is empty.');
    }
    // Check if it's an array of topics or an array of questions
    const looksLikeTopics = parsed.every((item) => item && Array.isArray(item.questions));
    if (looksLikeTopics) {
      return parsed.map((t, idx) => normalizeTopicObject(t, defaults, idx));
    }
    const looksLikeQuestions = parsed.every(
      (item) => item && (item.question || item.q || item.prompt) && Array.isArray(item.options)
    );
    if (looksLikeQuestions) {
      return [
        normalizeTopicObject(
          {
            id: defaults.topicId,
            title: defaults.title,
            shortTitle: defaults.shortTitle,
            description: defaults.description,
            classId: defaults.classId,
            board: defaults.board,
            order: defaults.order,
            questions: parsed,
          },
          defaults,
          0
        ),
      ];
    }
  }

  throw new Error(
    'Unrecognized JSON structure. Provide a Topic object ({ id, title, questions: [...] }), an array of Topics, or an array of Questions.'
  );
};

/**
 * Merges static code-bundled topics with Firestore cloud topics for a given class.
 * - Cloud topics with the same `id` override the static version (great for live fixes/updates).
 * - Unpublished cloud topics are hidden from students (admins can still manage them in Admin).
 * - Optional board filtering: if a topic sets `board` to a specific board (e.g. "ISC"),
 *   students of other boards won't see it unless `board === "All"` or `ignoreBoardFilter === true`.
 */
export const mergeStaticAndCloudTopics = (
  staticTopics = [],
  cloudTopicDocs = [],
  classId = '',
  studentBoard = '',
  { includeUnpublished = false, ignoreBoardFilter = false } = {}
) => {
  const byId = new Map();

  staticTopics.forEach((topic, idx) => {
    if (!topic || !topic.id || !Array.isArray(topic.questions)) return;
    byId.set(topic.id, {
      ...topic,
      _source: 'code',
      _order: typeof topic.order === 'number' ? topic.order : idx + 1,
    });
  });

  const normalizedStudentBoard = String(studentBoard || '').trim().toLowerCase();

  cloudTopicDocs.forEach((docData, idx) => {
    if (!docData) return;
    if (classId && docData.classId !== classId) return;
    if (!includeUnpublished && docData.published === false) return;

    const topicBoard = String(docData.board || 'All').trim().toLowerCase();
    if (
      !ignoreBoardFilter &&
      normalizedStudentBoard &&
      topicBoard &&
      topicBoard !== 'all' &&
      topicBoard !== normalizedStudentBoard
    ) {
      return;
    }

    const id = docData.topicId || docData.id;
    if (!id || !Array.isArray(docData.questions) || docData.questions.length === 0) return;

    const existing = byId.get(id);
    byId.set(id, {
      id,
      title: docData.title || existing?.title || id,
      shortTitle: docData.shortTitle || docData.title || existing?.shortTitle || id,
      description: docData.description || existing?.description || '',
      board: docData.board || 'All',
      classId: docData.classId,
      questions: docData.questions,
      published: docData.published !== false,
      _source: 'cloud',
      _docId: docData._docId || docData.id,
      _order:
        typeof docData.order === 'number'
          ? docData.order
          : existing
          ? existing._order
          : 100 + idx,
    });
  });

  return Array.from(byId.values()).sort((a, b) => {
    if (a._order !== b._order) return a._order - b._order;
    return (a.title || '').localeCompare(b.title || '');
  });
};

export const SAMPLE_PRACTICE_JSON_TEMPLATE = JSON.stringify(
  {
    id: 'c11-sample-topic',
    classId: 'class-11',
    board: 'All',
    order: 2,
    title: 'Sample Topic Title',
    shortTitle: 'Sample Topic',
    description: 'Short description shown on the Practice MCQs topic card.',
    questions: [
      {
        id: 'C11-SMP-01',
        number: 1,
        question: 'Which logic gate outputs 1 ONLY when all inputs are 1?',
        options: ['OR', 'AND', 'XOR', 'NOR'],
        correctIndex: 1,
        explanation: 'An AND gate outputs 1 strictly when every input is 1.',
      },
      {
        id: 'C11-SMP-02',
        number: 2,
        question: 'What is the output of the Java snippet below?',
        code: 'int x = 5;\nSystem.out.println(++x + x++);',
        options: ['10', '11', '12', '13'],
        correctIndex: 2,
        explanation: '++x increments x to 6 and yields 6; x++ yields 6 then increments to 7; 6 + 6 = 12.',
      },
    ],
  },
  null,
  2
);
