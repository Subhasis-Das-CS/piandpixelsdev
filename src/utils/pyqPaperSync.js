// Utilities for parsing, validating, and merging CISCE Board Exam PYQ Papers
// Supports ICSE Class 10 (100 Marks: Section A + Section B) and
// ISC Class 12 (70 Marks: Part I + Part II Sections A, B, C).

export const PYQ_SUPPORTED_CLASSES = ['class-10', 'class-12'];
export const PYQ_YEARS = [2026, 2025, 2024, 2023];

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

const normalizePaperObject = (raw, defaults = {}) => {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Board paper JSON must be an object.');
  }

  const classId = String(raw.classId || defaults.classId || '').trim();
  if (!PYQ_SUPPORTED_CLASSES.includes(classId)) {
    throw new Error(
      `Unsupported classId "${classId}". Board PYQ papers support "class-10" (ICSE) and "class-12" (ISC).`
    );
  }

  const year = Number(raw.year || defaults.year);
  if (!Number.isInteger(year) || year < 2015 || year > 2035) {
    throw new Error(`Invalid exam year "${raw.year || defaults.year}".`);
  }

  const isClass10 = classId === 'class-10';
  if (!Array.isArray(raw.sections) || raw.sections.length === 0) {
    throw new Error(`Paper (${classId}, ${year}) must contain a non-empty "sections" array.`);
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

  return {
    id: `${classId}-${year}`,
    classId,
    year,
    board: String(raw.board || (isClass10 ? 'ICSE' : 'ISC')).trim(),
    examTitle: String(
      raw.examTitle ||
        (isClass10
          ? `ICSE ${year} BOARD EXAMINATION`
          : `ISC ${year} BOARD EXAMINATION`)
    ).trim(),
    subject: String(
      raw.subject ||
        (isClass10 ? 'COMPUTER APPLICATIONS' : 'COMPUTER SCIENCE — PAPER 1 (THEORY)')
    ).trim(),
    paperCode: String(
      raw.paperCode ||
        (isClass10 ? `T${String(year).slice(-2)} 861` : `ISC ${year} — 868`)
    ).trim(),
    maxMarks: Number(raw.maxMarks || (isClass10 ? 100 : 70)),
    timeAllowed: String(raw.timeAllowed || (isClass10 ? 'Two hours' : 'Three hours')).trim(),
    readingTime: String(raw.readingTime || '15 minutes').trim(),
    instructions: Array.isArray(raw.instructions) && raw.instructions.length > 0
      ? raw.instructions.map((s) => String(s))
      : isClass10
      ? [
          'Answers to this Paper must be written on the paper provided separately.',
          'You will not be allowed to write during the first 15 minutes. This time is to be spent in reading the question paper.',
          'The time given at the head of this Paper is the time allowed for writing the answers.',
          'This Paper is divided into two Sections.',
          'Attempt all questions from Section A and any four questions from Section B.',
          'The intended marks for questions or parts of questions are given in brackets [ ].',
        ]
      : [
          'Candidates are allowed additional 15 minutes for only reading the paper. They must NOT start writing during this time.',
          'Answer all questions in Part I (compulsory) and six questions from Part II, choosing two questions from Section A, two from Section B and two from Section C.',
          'All working, including rough work, should be done on the same sheet as the rest of the answer.',
          'The intended marks for questions or parts of questions are given in brackets [ ].',
        ],
    published: raw.published !== false,
    sections,
  };
};

export const parsePyqPaperJson = (rawText, defaults = {}) => {
  const cleaned = stripCodeFences(rawText);
  if (!cleaned) {
    throw new Error('Paste board paper JSON or upload a .json file first.');
  }

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (err) {
    throw new Error(`Invalid JSON syntax: ${err.message}`);
  }

  if (Array.isArray(parsed)) {
    if (parsed.length === 0) throw new Error('JSON array is empty.');
    return parsed.map((p) => normalizePaperObject(p, defaults));
  }

  if (parsed && Array.isArray(parsed.papers)) {
    return parsed.papers.map((p) => normalizePaperObject(p, defaults));
  }

  return [normalizePaperObject(parsed, defaults)];
};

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
    if (
      Object.keys(value).length === 1 &&
      Array.isArray(value.__fsArray)
    ) {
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
  { includeUnpublished = false } = {}
) => {
  const byKey = new Map();

  staticPapers.forEach((paper) => {
    if (!paper || (classId && paper.classId !== classId)) return;
    byKey.set(`${paper.classId}-${paper.year}`, {
      ...paper,
      _source: 'code',
    });
  });

  cloudPaperDocs.forEach((rawDoc) => {
    const docData = restoreFromFirestore(rawDoc);
    if (!docData || (classId && docData.classId !== classId)) return;
    if (!includeUnpublished && docData.published === false) return;
    const key = `${docData.classId}-${docData.year}`;
    byKey.set(key, {
      ...docData,
      id: key,
      _source: 'cloud',
    });
  });

  return Array.from(byKey.values()).sort((a, b) => Number(b.year) - Number(a.year));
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
                prompt: 'Evaluate the Java expression when x = 5.',
                code: 'int y = ++x + x++;',
                solution: {
                  answer: 'y = 12',
                  explanation: '++x increments x to 6 (yields 6); x++ yields 6 then increments x to 7. 6 + 6 = 12.',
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
        note: 'The answers in this section should consist of the programs in either BlueJ environment or any program environment with Java as the base. Each program should be written using variable description / mnemonic codes so that the logic of the program is clearly depicted. Flowcharts and algorithms are not required.',
        questions: [
          {
            id: 'q3',
            number: 3,
            heading: 'Question 3',
            marks: 15,
            prompt: 'Define a class with the required specifications...',
            solution: {
              codeTitle: 'Solution.java',
              code: 'import java.util.Scanner;\n\npublic class Solution {\n    public static void main(String[] args) {\n        // Java solution\n    }\n}',
              vdt: [
                { name: 'sc', type: 'Scanner', purpose: 'To accept input from the user' },
              ],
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
        subtitle: 'Answer all questions. While answering questions in this Part, indicate briefly your working and reasoning, wherever required.',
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
                prompt: 'State De Morgan\'s first law in Boolean algebra.',
                options: ["(A + B)' = A' · B'", "(A + B)' = A' + B'", "A + A' = 0", "A · 1 = 0"],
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
            subQuestions: [
              {
                id: 'q3-1',
                label: '(i)',
                marks: 5,
                prompt: 'Reduce $F(A, B, C, D) = \\Sigma(0, 1, 2, 3)$ using a 4-variable K-Map.',
                solution: {
                  answer: "$F(A, B, C, D) = A' \\cdot B'$",
                  explanation: 'Minterms 0, 1, 2, 3 form a single quad in row $A\'B\'$, eliminating C and D.',
                },
              },
            ],
          },
        ],
      },
      {
        id: 'part-2-sec-b',
        title: 'SECTION – B',
        marksLabel: '(20 Marks)',
        subtitle: 'Answer any two questions from Section B. Programs must be written in Java.',
        questions: [
          {
            id: 'q6',
            number: 6,
            heading: 'Question 6',
            marks: 10,
            prompt: 'Design a Java class per ISC Section B specifications...',
            solution: {
              codeTitle: 'SampleClass.java',
              code: 'import java.util.Scanner;\nclass SampleClass {\n    // Full ISC Java solution\n}',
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
            prompt: 'Data Structure / Inheritance / Binary Tree / Complexity question...',
            solution: {
              answer: 'Step-by-step ISC Section C solution.',
            },
          },
        ],
      },
    ],
  },
  null,
  2
);
