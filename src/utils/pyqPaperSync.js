// Utilities for parsing, validating, sanitizing, and merging CISCE Board PYQ Papers (Class 10 & 12)
// and Class Sample Papers (Classes 8, 9, 10, 11 & 12) in Firestore collection `pyq_papers`.

export const PYQ_BOARD_CLASSES = ['class-10', 'class-12'];
export const SAMPLE_PAPER_CLASSES = ['class-8', 'class-9', 'class-10', 'class-11', 'class-12'];
export const PYQ_SUPPORTED_CLASSES = ['class-8', 'class-9', 'class-10', 'class-11', 'class-12'];
export const PYQ_YEARS = [2026, 2025, 2024, 2023];

export const isBoardPyqClass = (classId) => PYQ_BOARD_CLASSES.includes(classId);
export const isSamplePaperClass = (classId) => SAMPLE_PAPER_CLASSES.includes(classId);

// Safely resolves 'pyq' vs 'sample' while remaining 100% backwards-compatible with older docs
export const resolvePaperKind = (paper) => {
  if (!paper) return 'sample';
  const explicit = String(paper.paperKind || '').trim().toLowerCase();
  if (explicit === 'sample') return 'sample';
  if (explicit === 'pyq') return isBoardPyqClass(paper.classId) ? 'pyq' : 'sample';
  return isBoardPyqClass(paper.classId) ? 'pyq' : 'sample';
};

export const CLASS_PAPER_DEFAULTS = {
  'class-8': {
    label: 'Class 8',
    board: 'ICSE',
    paperKind: 'sample',
    subject: 'COMPUTER STUDIES',
    maxMarks: 80,
    timeAllowed: 'Two hours',
    readingTime: '15 minutes',
    instructions: [
      'Answers to this Paper must be written on the paper provided separately.',
      'You will not be allowed to write during the first 15 minutes. This time is to be spent in reading the question paper.',
      'The time given at the head of this Paper is the time allowed for writing the answers.',
      'Attempt all questions from Section A and any four questions from Section B.',
      'The intended marks for questions or parts of questions are given in brackets [ ].',
    ],
  },
  'class-9': {
    label: 'Class 9',
    board: 'ICSE',
    paperKind: 'sample',
    subject: 'COMPUTER APPLICATIONS',
    maxMarks: 100,
    timeAllowed: 'Two hours',
    readingTime: '15 minutes',
    instructions: [
      'Answers to this Paper must be written on the paper provided separately.',
      'You will not be allowed to write during the first 15 minutes. This time is to be spent in reading the question paper.',
      'The time given at the head of this Paper is the time allowed for writing the answers.',
      'This Paper is divided into two Sections.',
      'Attempt all questions from Section A and any four questions from Section B.',
      'The intended marks for questions or parts of questions are given in brackets [ ].',
    ],
  },
  'class-10': {
    label: 'Class 10',
    board: 'ICSE',
    paperKind: 'pyq',
    subject: 'COMPUTER APPLICATIONS',
    maxMarks: 100,
    timeAllowed: 'Two hours',
    readingTime: '15 minutes',
    instructions: [
      'Answers to this Paper must be written on the paper provided separately.',
      'You will not be allowed to write during the first 15 minutes. This time is to be spent in reading the question paper.',
      'The time given at the head of this Paper is the time allowed for writing the answers.',
      'This Paper is divided into two Sections.',
      'Attempt all questions from Section A and any four questions from Section B.',
      'The intended marks for questions or parts of questions are given in brackets [ ].',
    ],
  },
  'class-11': {
    label: 'Class 11',
    board: 'ISC',
    paperKind: 'sample',
    subject: 'COMPUTER SCIENCE — PAPER 1 (THEORY)',
    maxMarks: 70,
    timeAllowed: 'Three hours',
    readingTime: '15 minutes',
    instructions: [
      'Candidates are allowed additional 15 minutes for only reading the paper. They must NOT start writing during this time.',
      'Answer all questions in Part I (compulsory) and six questions from Part II, choosing two questions from Section A, two from Section B and two from Section C.',
      'All working, including rough work, should be done on the same sheet as the rest of the answer.',
      'The intended marks for questions or parts of questions are given in brackets [ ].',
    ],
  },
  'class-12': {
    label: 'Class 12',
    board: 'ISC',
    paperKind: 'pyq',
    subject: 'COMPUTER SCIENCE — PAPER 1 (THEORY)',
    maxMarks: 70,
    timeAllowed: 'Three hours',
    readingTime: '15 minutes',
    instructions: [
      'Candidates are allowed additional 15 minutes for only reading the paper. They must NOT start writing during this time.',
      'Answer all questions in Part I (compulsory) and six questions from Part II, choosing two questions from Section A, two from Section B and two from Section C.',
      'All working, including rough work, should be done on the same sheet as the rest of the answer.',
      'The intended marks for questions or parts of questions are given in brackets [ ].',
    ],
  },
};

const slugifyPaperPart = (text = '') =>
  String(text)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);

const stripCodeFences = (raw = '') => {
  let s = String(raw || '').trim();
  if (s.startsWith('```')) {
    s = s.replace(/^```[a-zA-Z0-9_-]*\s*/i, '');
    s = s.replace(/\s*```\s*$/, '');
  }
  return s.trim();
};

const normalizeSubItem = (item, idx, qNum) => {
  if (!item || typeof item !== 'object') {
    throw new Error(`Question ${qNum}, item #${idx + 1} must be an object.`);
  }
  const label = String(item.label || `(${idx + 1})`).trim();
  const prompt = String(item.prompt || item.question || '').trim();
  if (!prompt) {
    throw new Error(`Question ${qNum} ${label} is missing a "prompt" text field.`);
  }

  const normalized = {
    id: String(item.id || `q${qNum}-${idx + 1}`).trim(),
    label,
    prompt,
    marks: item.marks !== undefined && item.marks !== '' ? Number(item.marks) : null,
  };

  if (item.code) normalized.code = String(item.code);
  if (Array.isArray(item.options) && item.options.length > 0) {
    normalized.options = item.options.map((o) => String(o));
  }
  if (typeof item.correctOptionIndex === 'number') {
    normalized.correctOptionIndex = item.correctOptionIndex;
  }
  if (item.table && typeof item.table === 'object') {
    normalized.table = item.table;
  }
  if (item.diagram) normalized.diagram = item.diagram;
  if (item.kmap) normalized.kmap = item.kmap;
  if (item.solution && typeof item.solution === 'object') {
    normalized.solution = item.solution;
  } else if (typeof item.solution === 'string' && item.solution.trim()) {
    normalized.solution = { answer: item.solution.trim() };
  } else if (item.answer) {
    normalized.solution = { answer: String(item.answer) };
  }

  return normalized;
};

const normalizeQuestion = (q, idx, secIdx) => {
  if (!q || typeof q !== 'object') {
    throw new Error(`Section #${secIdx + 1}, Question #${idx + 1} must be an object.`);
  }
  const number = q.number !== undefined ? q.number : idx + 1;
  const heading = String(q.heading || `Question ${number}`).trim();

  const normalized = {
    id: String(q.id || `s${secIdx + 1}-q${number}`).trim(),
    number,
    heading,
    marks: q.marks !== undefined && q.marks !== '' ? Number(q.marks) : null,
  };

  if (q.instruction) normalized.instruction = String(q.instruction).trim();
  if (q.prompt) normalized.prompt = String(q.prompt).trim();
  if (q.code) normalized.code = String(q.code);
  if (q.table && typeof q.table === 'object') normalized.table = q.table;
  if (q.diagram) normalized.diagram = q.diagram;
  if (q.kmap) normalized.kmap = q.kmap;

  if (Array.isArray(q.subQuestions) && q.subQuestions.length > 0) {
    normalized.subQuestions = q.subQuestions.map((sq, i) =>
      normalizeSubItem(sq, i, number)
    );
  }

  if (q.solution && typeof q.solution === 'object') {
    normalized.solution = q.solution;
  } else if (typeof q.solution === 'string' && q.solution.trim()) {
    normalized.solution = { answer: q.solution.trim() };
  }

  if (!normalized.prompt && !normalized.subQuestions) {
    throw new Error(`${heading} must contain either a "prompt" or a "subQuestions" array.`);
  }

  return normalized;
};

const normalizePaperObject = (raw, defaults = {}, indexOffset = 0) => {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Paper JSON must be an object.');
  }

  const classId = String(raw.classId || defaults.classId || '').trim();
  if (!PYQ_SUPPORTED_CLASSES.includes(classId)) {
    throw new Error(
      `Unsupported classId "${classId}". Supported classes: class-8, class-9, class-10, class-11, class-12.`
    );
  }

  const classDefaults = CLASS_PAPER_DEFAULTS[classId];
  const requestedKind = String(raw.paperKind || defaults.paperKind || '')
    .trim()
    .toLowerCase();

  // Class 10 & Class 12 support BOTH 'pyq' and 'sample'; Classes 8, 9 & 11 are always 'sample'
  let paperKind = 'sample';
  if (isBoardPyqClass(classId)) {
    paperKind = requestedKind === 'sample' ? 'sample' : 'pyq';
  }

  if (!Array.isArray(raw.sections) || raw.sections.length === 0) {
    throw new Error(`Paper (${classId}) must contain a non-empty "sections" array.`);
  }

  const sections = raw.sections.map((sec, sIdx) => {
    if (!sec || typeof sec !== 'object') {
      throw new Error(`Section #${sIdx + 1} must be an object.`);
    }
    if (!Array.isArray(sec.questions) || sec.questions.length === 0) {
      throw new Error(`Section "${sec.title || sIdx + 1}" must have a non-empty "questions" array.`);
    }
    return {
      id: String(sec.id || `sec-${sIdx + 1}`).trim(),
      partLabel: sec.partLabel ? String(sec.partLabel).trim() : '',
      title: String(sec.title || `SECTION ${String.fromCharCode(65 + sIdx)}`).trim(),
      marksLabel: sec.marksLabel ? String(sec.marksLabel).trim() : '',
      subtitle: sec.subtitle ? String(sec.subtitle).trim() : '',
      note: sec.note ? String(sec.note).trim() : '',
      questions: sec.questions.map((q, qIdx) => normalizeQuestion(q, qIdx, sIdx)),
    };
  });

  if (paperKind === 'pyq') {
    const year = Number(raw.year || defaults.year);
    if (!Number.isInteger(year) || year < 2015 || year > 2035) {
      throw new Error(`Invalid exam year "${raw.year || defaults.year}" for ${classId}.`);
    }
    const isClass10 = classId === 'class-10';
    return {
      id: `${classId}-${year}`,
      classId,
      paperKind: 'pyq',
      year,
      order: year,
      board: String(raw.board || classDefaults.board).trim(),
      shortLabel: String(raw.shortLabel || `${classDefaults.board} ${year}`).trim(),
      examTitle: String(
        raw.examTitle || `${classDefaults.board} ${year} BOARD EXAMINATION`
      ).trim(),
      subject: String(raw.subject || classDefaults.subject).trim(),
      paperCode: String(
        raw.paperCode ||
          (isClass10 ? `T${String(year).slice(-2)} 861` : `ISC ${year} — 868`)
      ).trim(),
      maxMarks: Number(raw.maxMarks || classDefaults.maxMarks),
      timeAllowed: String(raw.timeAllowed || classDefaults.timeAllowed).trim(),
      readingTime: String(raw.readingTime || classDefaults.readingTime).trim(),
      instructions:
        Array.isArray(raw.instructions) && raw.instructions.length > 0
          ? raw.instructions.map((s) => String(s))
          : classDefaults.instructions,
      published: raw.published !== false,
      sections,
    };
  }

  // Sample Paper (Classes 8, 9, 10, 11 & 12)
  const parsedPaperNum = Number(
    raw.paperNumber ?? raw.order ?? defaults.paperNumber ?? 1 + indexOffset
  );
  const paperNumber =
    Number.isFinite(parsedPaperNum) && parsedPaperNum > 0
      ? Math.floor(parsedPaperNum)
      : 1 + indexOffset;

  const shortLabel = String(
    raw.shortLabel || defaults.shortLabel || `Sample Paper ${paperNumber}`
  ).trim();

  const rawCustomId = String(raw.id || '').trim();
  let safeId = rawCustomId
    ? rawCustomId.startsWith(`${classId}-`)
      ? slugifyPaperPart(rawCustomId)
      : `${classId}-${slugifyPaperPart(rawCustomId)}`
    : `${classId}-sample-${paperNumber}`;

  // Prevent a Class 10/12 sample paper ID from ever colliding with a PYQ doc ID (e.g. class-10-2026)
  if (isBoardPyqClass(classId) && new RegExp(`^${classId}-\\d{4}$`).test(safeId)) {
    safeId = `${classId}-sample-${paperNumber}`;
  }

  const rawYear = raw.year ? Number(raw.year) : new Date().getFullYear();
  const year =
    Number.isInteger(rawYear) && rawYear >= 2020 && rawYear <= 2035
      ? rawYear
      : new Date().getFullYear();

  return {
    id: safeId,
    classId,
    paperKind: 'sample',
    year,
    paperNumber,
    order: Number.isFinite(Number(raw.order)) ? Number(raw.order) : paperNumber,
    shortLabel,
    term: String(raw.term || '').trim(),
    board: String(raw.board || classDefaults.board).trim(),
    examTitle: String(
      raw.examTitle ||
        `${classDefaults.board} ${classDefaults.label.toUpperCase()} — ${shortLabel.toUpperCase()}`
    ).trim(),
    subject: String(raw.subject || classDefaults.subject).trim(),
    paperCode: String(
      raw.paperCode ||
        `${classDefaults.board} ${classDefaults.label.toUpperCase()} — SAMPLE ${paperNumber}`
    ).trim(),
    maxMarks: Number(raw.maxMarks || classDefaults.maxMarks),
    timeAllowed: String(raw.timeAllowed || classDefaults.timeAllowed).trim(),
    readingTime: String(raw.readingTime || classDefaults.readingTime).trim(),
    instructions:
      Array.isArray(raw.instructions) && raw.instructions.length > 0
        ? raw.instructions.map((s) => String(s))
        : classDefaults.instructions,
    published: raw.published !== false,
    sections,
  };
};

export const parsePyqPaperJson = (rawText, defaults = {}) => {
  const cleaned = stripCodeFences(rawText);
  if (!cleaned) {
    throw new Error('Paste paper JSON or upload a .json file first.');
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`Invalid JSON syntax: ${err.message}`);
  }

  if (Array.isArray(parsed)) {
    if (parsed.length === 0) throw new Error('JSON array is empty.');
    return parsed.map((p, idx) => normalizePaperObject(p, defaults, idx));
  }

  if (parsed && Array.isArray(parsed.papers)) {
    return parsed.papers.map((p, idx) => normalizePaperObject(p, defaults, idx));
  }

  return [normalizePaperObject(parsed, defaults, 0)];
};

// Recursively wraps nested arrays so Firestore setDoc() never rejects 2D table rows / K-Map grids
export const sanitizeForFirestore = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) =>
      Array.isArray(item)
        ? { __fsArray: sanitizeForFirestore(item) }
        : sanitizeForFirestore(item)
    );
  }
  if (value && typeof value === 'object') {
    const out = {};
    Object.entries(value).forEach(([k, v]) => {
      if (v !== undefined) {
        out[k] = sanitizeForFirestore(v);
      }
    });
    return out;
  }
  return value;
};

// Transparently restores sanitized Firestore documents back to standard JS arrays
export const restoreFromFirestore = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) =>
      item &&
      typeof item === 'object' &&
      !Array.isArray(item) &&
      Object.keys(item).length === 1 &&
      Array.isArray(item.__fsArray)
        ? restoreFromFirestore(item.__fsArray)
        : restoreFromFirestore(item)
    );
  }
  if (value && typeof value === 'object') {
    if (Object.keys(value).length === 1 && Array.isArray(value.__fsArray)) {
      return restoreFromFirestore(value.__fsArray);
    }
    const out = {};
    Object.entries(value).forEach(([k, v]) => {
      out[k] = restoreFromFirestore(v);
    });
    return out;
  }
  return value;
};

export const mergeStaticAndCloudPyqPapers = (
  staticPapers = [],
  cloudPaperDocs = [],
  classId = '',
  { includeUnpublished = false, paperKind = '' } = {}
) => {
  const byKey = new Map();

  staticPapers.forEach((paper) => {
    if (!paper || (classId && paper.classId !== classId)) return;
    const kind = resolvePaperKind(paper);
    if (paperKind && kind !== paperKind) return;
    const key = kind === 'pyq' ? `${paper.classId}-${paper.year}` : paper.id;
    byKey.set(key, {
      ...paper,
      paperKind: kind,
      id: key,
      _source: 'code',
    });
  });

  cloudPaperDocs.forEach((rawDoc) => {
    const docData = restoreFromFirestore(rawDoc);
    if (!docData || (classId && docData.classId !== classId)) return;
    if (!includeUnpublished && docData.published === false) return;
    const kind = resolvePaperKind(docData);
    if (paperKind && kind !== paperKind) return;
    const key =
      kind === 'pyq'
        ? `${docData.classId}-${docData.year}`
        : docData.id || docData._docId || `${docData.classId}-sample-${docData.paperNumber || 1}`;
    byKey.set(key, {
      ...docData,
      paperKind: kind,
      id: key,
      _source: 'cloud',
    });
  });

  const merged = Array.from(byKey.values());
  if (paperKind === 'sample' || (classId && !isBoardPyqClass(classId))) {
    return merged.sort((a, b) => {
      const oa = Number(a.order ?? a.paperNumber ?? 99);
      const ob = Number(b.order ?? b.paperNumber ?? 99);
      if (oa !== ob) return oa - ob;
      return String(a.shortLabel || a.examTitle || '').localeCompare(
        String(b.shortLabel || b.examTitle || '')
      );
    });
  }

  return merged.sort((a, b) => Number(b.year || 0) - Number(a.year || 0));
};

export const countPaperQuestions = (paper) => {
  if (!paper || !Array.isArray(paper.sections)) return { questions: 0, subItems: 0 };
  let questions = 0;
  let subItems = 0;
  paper.sections.forEach((sec) => {
    (sec.questions || []).forEach((q) => {
      questions++;
      if (Array.isArray(q.subQuestions) && q.subQuestions.length > 0) {
        subItems += q.subQuestions.length;
      } else {
        subItems += 1;
      }
    });
  });
  return { questions, subItems };
};

export const SAMPLE_ICSE_PAPER_JSON = JSON.stringify(
  {
    classId: 'class-10',
    paperKind: 'pyq',
    year: 2024,
    board: 'ICSE',
    examTitle: 'ICSE 2024 BOARD EXAMINATION',
    subject: 'COMPUTER APPLICATIONS',
    paperCode: 'T24 861',
    maxMarks: 100,
    timeAllowed: 'Two hours',
    readingTime: '15 minutes',
    sections: [
      {
        id: 'sec-a',
        title: 'SECTION A',
        marksLabel: '(40 Marks)',
        subtitle: '(Attempt all questions from this Section.)',
        questions: [
          {
            id: 'q1',
            number: 1,
            heading: 'Question 1',
            marks: 20,
            instruction:
              'Choose the correct answers to the questions from the given options. (Do not copy the questions, write the correct answers only.)',
            subQuestions: [
              {
                id: 'q1-1',
                label: '(i)',
                marks: 1,
                prompt: 'Sample MCQ prompt text goes here.',
                options: ['Option A', 'Option B', 'Option C', 'Option D'],
                correctOptionIndex: 1,
                solution: {
                  answer: '(b) Option B',
                  explanation: 'Concise board-exam explanation of why (b) is correct.',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'sec-b',
        title: 'SECTION B',
        marksLabel: '(60 Marks)',
        subtitle: '(Answer any four questions from this Section.)',
        questions: [
          {
            id: 'q3',
            number: 3,
            heading: 'Question 3',
            marks: 15,
            prompt: 'Define a class with the required specifications...',
            solution: {
              codeTitle: 'Solution.java',
              code: 'public class Solution {\n    public static void main(String[] args) {\n        // Java solution\n    }\n}',
              vdt: [{ name: 'sc', type: 'Scanner', purpose: 'To accept user input' }],
            },
          },
        ],
      },
    ],
  },
  null,
  2
);

export const SAMPLE_ISC_PAPER_JSON = JSON.stringify(
  {
    classId: 'class-12',
    paperKind: 'pyq',
    year: 2024,
    board: 'ISC',
    examTitle: 'ISC 2024 BOARD EXAMINATION',
    subject: 'COMPUTER SCIENCE — PAPER 1 (THEORY)',
    paperCode: 'ISC 2024 — 868',
    maxMarks: 70,
    timeAllowed: 'Three hours',
    readingTime: '15 minutes',
    sections: [
      {
        id: 'part-1',
        partLabel: 'PART I – 20 MARKS',
        title: 'PART I (COMPULSORY)',
        marksLabel: '(20 Marks)',
        subtitle: 'Answer all questions.',
        questions: [
          {
            id: 'q1',
            number: 1,
            heading: 'Question 1',
            marks: 10,
            subQuestions: [
              {
                id: 'q1-1',
                label: '(i)',
                marks: 1,
                prompt: "State De Morgan's first law in Boolean algebra.",
                options: ["(A + B)' = A' · B'", "(A + B)' = A' + B'", "A + A' = 0", 'A · 1 = 0'],
                correctOptionIndex: 0,
                solution: {
                  answer: "(a) $(A + B)' = A' \\cdot B'$",
                  explanation: 'The complement of a sum equals the product of the complements.',
                },
              },
            ],
          },
        ],
      },
    ],
  },
  null,
  2
);

export const getSamplePaperTemplate = (
  classId = 'class-10',
  paperNumber = 1,
  paperKind = 'sample'
) => {
  if (paperKind === 'pyq' && classId === 'class-10') return SAMPLE_ICSE_PAPER_JSON;
  if (paperKind === 'pyq' && classId === 'class-12') return SAMPLE_ISC_PAPER_JSON;

  const cfg = CLASS_PAPER_DEFAULTS[classId] || CLASS_PAPER_DEFAULTS['class-10'];
  const isIsc = classId === 'class-11' || classId === 'class-12';
  const isClass8 = classId === 'class-8';

  const sections = isIsc
    ? [
        {
          id: 'part-1',
          partLabel: 'PART I – 20 MARKS',
          title: 'PART I (COMPULSORY)',
          marksLabel: '(20 Marks)',
          subtitle: 'Answer all questions.',
          questions: [
            {
              id: 'q1',
              number: 1,
              heading: 'Question 1',
              marks: 10,
              instruction: 'Choose the correct option for each of the following.',
              subQuestions: [
                {
                  id: 'q1-1',
                  label: '(i)',
                  marks: 1,
                  prompt:
                    classId === 'class-12'
                      ? "Which of the following is the dual of $A \\cdot (B + 0) = A \\cdot B$?"
                      : 'Convert $(110101)_2$ to its decimal equivalent.',
                  options:
                    classId === 'class-12'
                      ? [
                          '$A + (B \\cdot 1) = A + B$',
                          '$A + (B \\cdot 0) = A + B$',
                          "$A' + (B' \\cdot 1) = A' + B'$",
                          '$A \\cdot (B + 1) = A + B$',
                        ]
                      : ['51', '53', '55', '57'],
                  correctOptionIndex: classId === 'class-12' ? 0 : 1,
                  solution: {
                    answer:
                      classId === 'class-12'
                        ? '(a) $A + (B \\cdot 1) = A + B$'
                        : '(b) 53',
                    explanation:
                      classId === 'class-12'
                        ? 'To form the dual, swap $\\cdot$ with $+$, and $0$ with $1$ without complementing variables.'
                        : '$32 + 16 + 0 + 4 + 0 + 1 = 53$.',
                  },
                },
              ],
            },
            {
              id: 'q2',
              number: 2,
              heading: 'Question 2',
              marks: 10,
              subQuestions: [
                {
                  id: 'q2-1',
                  label: '(i)',
                  marks: 2,
                  prompt:
                    classId === 'class-12'
                      ? 'Convert the infix expression $(A + B) * C - D / E$ to postfix form.'
                      : 'State the difference between a compiler and an interpreter.',
                  solution: {
                    answer:
                      classId === 'class-12'
                        ? '$AB+C*DE/-$'
                        : 'A compiler translates the whole program at once into bytecode/machine code, whereas an interpreter executes line by line.',
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'part-2-sec-a',
          partLabel: 'PART II – 50 MARKS',
          title: 'SECTION – A',
          marksLabel: '(20 Marks)',
          subtitle: 'Answer any two questions from Section A.',
          questions: [
            {
              id: 'q3',
              number: 3,
              heading: 'Question 3',
              marks: 10,
              prompt:
                classId === 'class-12'
                  ? 'Given $F(A, B, C, D) = \\Sigma(0, 1, 2, 4, 5, 8, 9, 10)$. Reduce using a 4-variable Karnaugh Map and draw the logic gate diagram using basic gates.'
                  : 'Number Systems / Propositional Logic / Hardware question...',
              solution: {
                answer: 'Step-by-step ISC Section A solution.',
              },
            },
          ],
        },
        {
          id: 'part-2-sec-b',
          title: 'SECTION – B',
          marksLabel: '(20 Marks)',
          subtitle: 'Answer any two questions from Section B. Write programs in Java.',
          questions: [
            {
              id: 'q6',
              number: 6,
              heading: 'Question 6',
              marks: 10,
              prompt: 'Design a Java class as per the given specifications (data members, constructor, recursive/array/string methods, and main).',
              solution: {
                codeTitle: 'SampleISCProgram.java',
                code: 'import java.util.Scanner;\n\npublic class SampleISCProgram {\n    public static void main(String[] args) {\n        // Java solution\n    }\n}',
              },
            },
          ],
        },
        {
          id: 'part-2-sec-c',
          title: 'SECTION – C',
          marksLabel: '(10 Marks)',
          subtitle: 'Answer any two questions from Section C.',
          questions: [
            {
              id: 'q9',
              number: 9,
              heading: 'Question 9',
              marks: 5,
              prompt:
                classId === 'class-12'
                  ? 'Define a class inheriting from a superclass (or implement Stack / Queue / Binary Tree traversal operations).'
                  : 'Answer the structured programming / data representation question.',
              solution: {
                answer: 'Step-by-step ISC Section C solution.',
              },
            },
          ],
        },
      ]
    : [
        {
          id: 'sec-a',
          title: 'SECTION A',
          marksLabel: '(40 Marks)',
          subtitle: '(Attempt all questions from this Section.)',
          questions: [
            {
              id: 'q1',
              number: 1,
              heading: 'Question 1',
              marks: 20,
              instruction:
                'Choose the correct answers to the questions from the given options. (Do not copy the questions, write the correct answers only.)',
              subQuestions: [
                {
                  id: 'q1-1',
                  label: '(i)',
                  marks: 1,
                  prompt: isClass8
                    ? 'Which symbol represents a Decision box in a Flowchart?'
                    : classId === 'class-10'
                    ? 'What is the output of `Math.ceil(-4.7) + Math.floor(3.9)` in Java?'
                    : 'Which OOP principle binds data and methods together into a single unit?',
                  options: isClass8
                    ? ['Oval', 'Rectangle', 'Diamond', 'Parallelogram']
                    : classId === 'class-10'
                    ? ['-1.0', '-2.0', '0.0', '-1']
                    : ['Inheritance', 'Encapsulation', 'Polymorphism', 'Compilation'],
                  correctOptionIndex: isClass8 ? 2 : classId === 'class-10' ? 0 : 1,
                  solution: {
                    answer: isClass8
                      ? '(c) Diamond'
                      : classId === 'class-10'
                      ? '(a) -1.0'
                      : '(b) Encapsulation',
                    explanation: isClass8
                      ? 'A Diamond symbol represents a Yes/No decision condition in a flowchart.'
                      : classId === 'class-10'
                      ? '`Math.ceil(-4.7)` returns `-4.0` and `Math.floor(3.9)` returns `3.0`; `-4.0 + 3.0 = -1.0`.'
                      : 'Encapsulation wraps data members and methods inside a class.',
                  },
                },
              ],
            },
            {
              id: 'q2',
              number: 2,
              heading: 'Question 2',
              marks: 20,
              subQuestions: [
                {
                  id: 'q2-1',
                  label: '(i)',
                  marks: 2,
                  prompt: 'Write the Java expression for $\\frac{\\sqrt{a^2 + b^2}}{2ab}$.',
                  solution: {
                    answer: '`Math.sqrt(a * a + b * b) / (2 * a * b)`',
                  },
                },
              ],
            },
          ],
        },
        {
          id: 'sec-b',
          title: 'SECTION B',
          marksLabel: isClass8 ? '(40 Marks)' : '(60 Marks)',
          subtitle: '(Answer any four questions from this Section.)',
          note: isClass8
            ? ''
            : 'The answers in this section should consist of the programs in either BlueJ environment or any program environment with Java as the base. Each program should be written using variable description / mnemonic codes.',
          questions: [
            {
              id: 'q3',
              number: 3,
              heading: 'Question 3',
              marks: isClass8 ? 10 : 15,
              prompt:
                'Define a class with the required instance variables, constructor/input methods, calculation logic, and main method...',
              solution: {
                codeTitle: 'SampleProgram.java',
                code: 'import java.util.Scanner;\n\npublic class SampleProgram {\n    public static void main(String[] args) {\n        System.out.println("Pi & Pixels Sample Paper");\n    }\n}',
                vdt: [{ name: 'sc', type: 'Scanner', purpose: 'To accept user input' }],
              },
            },
          ],
        },
      ];

  const template = {
    id: `${classId}-sample-${paperNumber}`,
    classId,
    paperKind: 'sample',
    paperNumber,
    order: paperNumber,
    shortLabel: `Sample Paper ${paperNumber}`,
    term: 'Full Syllabus',
    board: cfg.board,
    examTitle: `${cfg.board} ${cfg.label.toUpperCase()} — SAMPLE PAPER ${paperNumber}`,
    subject: cfg.subject,
    paperCode: `${cfg.board} ${cfg.label.toUpperCase()} — SP${paperNumber}`,
    maxMarks: cfg.maxMarks,
    timeAllowed: cfg.timeAllowed,
    readingTime: cfg.readingTime,
    sections,
  };

  return JSON.stringify(template, null, 2);
};