export const c12PropositionalLogicMcqs = {
  id: 'c12-propositional-logic',
  title: 'Propositional Logic & Boolean Laws',
  shortTitle: 'Logic & Boolean Laws',
  description:
    'Propositions & connectives, Converse/Inverse/Contrapositive, Tautology/Contradiction/Contingency, Syllogisms, Boolean laws, Principle of Duality, Complements, Proofs & Algebraic Minimization.',
  questions: [
    // =========================================================================
    // SECTION 1: PROPOSITIONS, CONNECTIVES & CONDITIONAL VARIANTS (Q1–Q8)
    // =========================================================================
    {
      id: 'C12-PL-01',
      number: 1,
      question: 'Which of the following sentences is a valid Proposition?',
      options: [
        'Close the lab door immediately.',
        'Is Java an object-oriented language?',
        '2 + 5 = 9',
        'x + 4 = 10',
      ],
      correctIndex: 2,
      explanation:
        'A proposition is a declarative sentence that is unambiguously either True or False. "2 + 5 = 9" has a definite truth value (False), whereas commands, questions, and open equations with unknown variables are not propositions.',
    },
    {
      id: 'C12-PL-02',
      number: 2,
      question: 'How many rows are required in a truth table for (i) 4 distinct variables and (ii) 5 distinct variables respectively?',
      options: [
        '8 and 10',
        '16 and 25',
        '16 and 32',
        '32 and 64',
      ],
      correctIndex: 2,
      explanation:
        'A truth table with n distinct propositional variables always has exactly 2^n rows: 2^4 = 16 rows for 4 variables and 2^5 = 32 rows for 5 variables.',
    },
    {
      id: 'C12-PL-03',
      number: 3,
      question: 'Under which truth assignment is the conditional implication (p ⇒ q) FALSE?',
      options: [
        'p = 0, q = 0',
        'p = 0, q = 1',
        'p = 1, q = 0',
        'p = 1, q = 1',
      ],
      correctIndex: 2,
      explanation:
        'An implication p ⇒ q (equivalent to ¬p ∨ q) is FALSE solely when the antecedent p is TRUE (1) and the consequent q is FALSE (0). In all other three cases it evaluates to TRUE.',
    },
    {
      id: 'C12-PL-04',
      number: 4,
      question: 'Which propositional expression is logically equivalent to the statement "p is implied by q" (written p ⇐ q)?',
      options: [
        'p ⇒ q',
        'q ⇒ p',
        '¬p ∧ q',
        'p ⇔ ¬q',
      ],
      correctIndex: 1,
      explanation:
        '"p is implied by q" means "if q, then p", which is symbolically written as q ⇒ p (equivalent to ¬q ∨ p).',
    },
    {
      id: 'C12-PL-05',
      number: 5,
      question: 'For a conditional statement (p ⇒ q), which pair of conditional variants are ALWAYS logically equivalent to each other?',
      options: [
        'Original (p ⇒ q) and Converse (q ⇒ p)',
        'Original (p ⇒ q) and Inverse (¬p ⇒ ¬q)',
        'Converse (q ⇒ p) and Inverse (¬p ⇒ ¬q)',
        'Converse (q ⇒ p) and Contrapositive (¬q ⇒ ¬p)',
      ],
      correctIndex: 2,
      explanation:
        'An implication (p ⇒ q) is always equivalent to its Contrapositive (¬q ⇒ ¬p), while its Converse (q ⇒ p) is always equivalent to its Inverse (¬p ⇒ ¬q).',
    },
    {
      id: 'C12-PL-06',
      number: 6,
      question: 'What is the simplified Contrapositive of the symbolic implication: p ⇒ (¬q ∨ r)?',
      options: [
        '(¬q ∨ r) ⇒ p',
        '¬p ⇒ (q ∧ ¬r)',
        '(q ∧ ¬r) ⇒ ¬p',
        '(q ∨ ¬r) ⇒ ¬p',
      ],
      correctIndex: 2,
      explanation:
        'Contrapositive swaps and negates both sides: ¬(¬q ∨ r) ⇒ ¬p. Applying De Morgan’s Law gives (q ∧ ¬r) ⇒ ¬p.',
    },
    {
      id: 'C12-PL-07',
      number: 7,
      question: 'What is the simplified Inverse of the implication: (p ∧ ¬q) ⇒ r?',
      options: [
        '(¬p ∨ q) ⇒ ¬r',
        '¬r ⇒ (¬p ∨ q)',
        'r ⇒ (p ∧ ¬q)',
        '(¬p ∧ q) ⇒ ¬r',
      ],
      correctIndex: 0,
      explanation:
        'Inverse negates both sides without swapping: ¬(p ∧ ¬q) ⇒ ¬r. Applying De Morgan’s Law gives (¬p ∨ q) ⇒ ¬r.',
    },
    {
      id: 'C12-PL-08',
      number: 8,
      question: 'Consider the statement: "If it rains, then the match is cancelled." Which sentence is its Contrapositive?',
      options: [
        'If the match is cancelled, then it rains.',
        'If it does not rain, then the match is not cancelled.',
        'If the match is not cancelled, then it does not rain.',
        'It rains and the match is not cancelled.',
      ],
      correctIndex: 2,
      explanation:
        'With p = "it rains" and q = "the match is cancelled", the contrapositive is ¬q ⇒ ¬p: "If the match is not cancelled, then it does not rain."',
    },

    // =========================================================================
    // SECTION 2: TAUTOLOGY, CONTRADICTION, CONTINGENCY & SYLLOGISMS (Q9–Q14)
    // =========================================================================
    {
      id: 'C12-PL-09',
      number: 9,
      question: 'The compound proposition (p ∨ q) ∧ (¬p ∧ ¬q) evaluates to which category?',
      options: [
        'Tautology',
        'Contradiction (Fallacy)',
        'Contingency',
        'Biconditional Equivalence',
      ],
      correctIndex: 1,
      explanation:
        'By De Morgan’s Law, (¬p ∧ ¬q) ≡ ¬(p ∨ q). Letting X = (p ∨ q), the expression becomes X ∧ ¬X = 0 for every row, making it a Contradiction.',
    },
    {
      id: 'C12-PL-10',
      number: 10,
      question: 'Which of the following compound propositions is a Tautology?',
      options: [
        '(p ∨ q) ⇒ (p ∧ q)',
        'p ⇔ ¬p',
        '(p ⇒ q) ⇔ (¬q ⇒ ¬p)',
        'p ∧ (p ⇒ ¬p)',
      ],
      correctIndex: 2,
      explanation:
        'Because an implication (p ⇒ q) has the exact same truth column as its contrapositive (¬q ⇒ ¬p), their biconditional (p ⇒ q) ⇔ (¬q ⇒ ¬p) is TRUE in all 4 rows (a Tautology).',
    },
    {
      id: 'C12-PL-11',
      number: 11,
      question: 'How is the compound proposition (p ∨ q) ⇒ (p ∧ q) classified?',
      options: [
        'Tautology',
        'Contradiction',
        'Contingency',
        'Valid Syllogism',
      ],
      correctIndex: 2,
      explanation:
        'It evaluates to TRUE for (0, 0) and (1, 1), but FALSE for (0, 1) and (1, 0) since 1 ⇒ 0 = 0. Because its truth column contains both 1s and 0s, it is a Contingency.',
    },
    {
      id: 'C12-PL-12',
      number: 12,
      question: 'Identify the Rule of Inference represented by the argument: Premises (p ⇒ q) and ¬q, therefore Conclusion ¬p.',
      options: [
        'Modus Ponens (Law of Detachment)',
        'Modus Tollens (Law of Contraposition)',
        'Hypothetical Syllogism',
        'Disjunctive Syllogism',
      ],
      correctIndex: 1,
      explanation:
        'Modus Tollens states [(p ⇒ q) ∧ ¬q] ⇒ ¬p: if p guarantees q and q is observed to be false, then p must also be false.',
    },
    {
      id: 'C12-PL-13',
      number: 13,
      question: 'Which tautology formally represents Hypothetical Syllogism (Chain Rule)?',
      options: [
        '[p ∧ (p ⇒ q)] ⇒ q',
        '[(p ∨ q) ∧ ¬p] ⇒ q',
        '[(p ⇒ q) ∧ (q ⇒ r)] ⇒ (p ⇒ r)',
        '[¬q ∧ (p ⇒ q)] ⇒ ¬p',
      ],
      correctIndex: 2,
      explanation:
        'Hypothetical Syllogism chains two implications transitively: if p ⇒ q and q ⇒ r both hold, then p ⇒ r follows logically.',
    },
    {
      id: 'C12-PL-14',
      number: 14,
      question: 'Which rule of inference justifies the conclusion: "Either the server is down or the password is wrong. The server is NOT down. Therefore, the password is wrong."?',
      options: [
        'Disjunctive Syllogism',
        'Modus Ponens',
        'Modus Tollens',
        'Hypothetical Syllogism',
      ],
      correctIndex: 0,
      explanation:
        'Disjunctive Syllogism has the form [(p ∨ q) ∧ ¬p] ⇒ q: given a disjunction where one alternative is ruled out, the remaining alternative must be true.',
    },

    // =========================================================================
    // SECTION 3: BOOLEAN LAWS, PRINCIPLE OF DUALITY & COMPLEMENTS (Q15–Q22)
    // =========================================================================
    {
      id: 'C12-PL-15',
      number: 15,
      question: 'Which Boolean algebra law states A + (B · C) = (A + B) · (A + C), a property that does NOT hold in ordinary arithmetic?',
      options: [
        'Associative Law',
        'Absorption Law',
        'Second Distributive Law (OR distributes over AND)',
        'Idempotent Law',
      ],
      correctIndex: 2,
      explanation:
        'In Boolean Algebra, both AND distributes over OR — A·(B + C) = AB + AC — and OR distributes over AND — A + (B·C) = (A + B)·(A + C).',
    },
    {
      id: 'C12-PL-16',
      number: 16,
      question: 'The dual identities A + (A · B) = A and A · (A + B) = A are known as the:',
      options: [
        'Idempotent Laws',
        'Absorption Laws',
        'Redundancy Laws',
        'Identity Laws',
      ],
      correctIndex: 1,
      explanation:
        'Absorption Laws absorb the extra variable B directly into A: A + AB = A and A(A + B) = A.',
    },
    {
      id: 'C12-PL-17',
      number: 17,
      question: 'By the Redundancy (Elimination) Law, what do (A + A\'·B) and A·(A\' + B) simplify to respectively?',
      options: [
        'A and A\'',
        'A + B and A · B',
        'B and A + B',
        '1 and 0',
      ],
      correctIndex: 1,
      explanation:
        'Redundancy Law eliminates the negated literal A\': A + A\'·B = A + B and its dual A·(A\' + B) = A·B.',
    },
    {
      id: 'C12-PL-18',
      number: 18,
      question: 'According to the Consensus Theorem, the expression A·B + A\'·C + B·C simplifies to:',
      options: [
        'A·B + B·C',
        'A\'·C + B·C',
        'A·B + A\'·C',
        'A + B + C',
      ],
      correctIndex: 2,
      explanation:
        'By the Consensus Theorem, the consensus term B·C is redundant because whenever B = 1 and C = 1, either A = 1 (making AB = 1) or A = 0 (making A\'C = 1).',
    },
    {
      id: 'C12-PL-19',
      number: 19,
      question: 'When applying the Principle of Duality to a Boolean expression, what happens to the literals (variables and their complements like A and B\')?',
      options: [
        'Every variable is complemented (A becomes A\' and B\' becomes B)',
        'Only primed variables lose their complement',
        'All variables and their complements remain completely UNCHANGED',
        'Variables are replaced by 0 and 1',
      ],
      correctIndex: 2,
      explanation:
        'Duality ONLY swaps (+) ↔ (·) and 0 ↔ 1 while preserving parentheses/precedence. Unlike taking a Complement, variables and their primes stay untouched.',
    },
    {
      id: 'C12-PL-20',
      number: 20,
      question: 'What is the DUAL of the Boolean expression: F = A + B·C\' + 0?',
      options: [
        'A\' · (B\' + C) · 1',
        'A · (B + C\') · 1',
        'A · B + C\' · 1',
        'A + (B · C\') + 1',
      ],
      correctIndex: 1,
      explanation:
        'Replacing (+) with (·), (·) with (+), and 0 with 1 while keeping variables A, B, C\' unchanged and preserving precedence gives A · (B + C\') · 1.',
    },
    {
      id: 'C12-PL-21',
      number: 21,
      question: 'Find the DUAL of the expression: (X\' + Y) · (X + 1)',
      options: [
        '(X · Y\') + (X\' · 0)',
        '(X\' · Y) + (X · 0)',
        '(X\' + Y) + (X · 0)',
        '(X\' · Y) · (X + 0)',
      ],
      correctIndex: 1,
      explanation:
        'Swap (+) ↔ (·) and 1 → 0 while keeping X\', Y, and X untouched: (X\' · Y) + (X · 0).',
    },
    {
      id: 'C12-PL-22',
      number: 22,
      question: 'Find the COMPLEMENT (F\') of the Boolean expression: F = A + B·C\'',
      options: [
        'A · (B + C\')',
        'A\' + B\' · C',
        'A\' · (B\' + C)',
        'A\' · B\' · C',
      ],
      correctIndex: 2,
      explanation:
        'Applying De Morgan’s Law: F\' = (A + B·C\')\' = A\' · (B·C\')\' = A\' · (B\' + (C\')\') = A\' · (B\' + C).',
    },

    // =========================================================================
    // SECTION 4: BOOLEAN LAW PROOFS & ALGEBRAIC MINIMIZATION (Q23–Q30)
    // =========================================================================
    {
      id: 'C12-PL-23',
      number: 23,
      question: 'Using De Morgan’s Laws, find the COMPLEMENT of F = (A\' + B) · (C + D\').',
      options: [
        'A·B\' + C\'·D',
        '(A\'·B) + (C·D\')',
        '(A + B\') · (C\' + D)',
        'A\'·B\' + C\'·D\'',
      ],
      correctIndex: 0,
      explanation:
        'F\' = [(A\' + B)·(C + D\')]\' = (A\' + B)\' + (C + D\')\' = (A·B\') + (C\'·D) = A·B\' + C\'·D.',
    },
    {
      id: 'C12-PL-24',
      number: 24,
      question: 'Look at this algebraic proof of the Absorption Law:\nLHS = A + A·B\n    = A·1 + A·B       [Step 1]\n    = A·(1 + B)       [Step 2]\n    = A·1             [Step 3]\n    = A               [Step 4]\nWhich sequence of Boolean laws justifies Steps 1, 2, 3, and 4?',
      options: [
        'Identity → Distributive → Domination → Identity',
        'Idempotent → Associative → Complement → Identity',
        'Domination → Commutative → Absorption → Identity',
        'Complement → Distributive → Idempotent → Involution',
      ],
      correctIndex: 0,
      explanation:
        'A = A·1 (Identity), A·1 + A·B = A·(1 + B) (Distributive), 1 + B = 1 (Domination / Law of 1), and A·1 = A (Identity).',
    },
    {
      id: 'C12-PL-25',
      number: 25,
      question: 'In proving A + A\'·B = A + B algebraically, what is the FIRST step using the Second Distributive Law?',
      options: [
        '(A + A\') + (A + B)',
        '(A + A\') · (A + B)',
        'A·A\' + A·B',
        '(A · B) + (A\' · B)',
      ],
      correctIndex: 1,
      explanation:
        'Applying X + (Y·Z) = (X + Y)·(X + Z) gives (A + A\')·(A + B). Since A + A\' = 1 (Complement Law), it reduces to 1·(A + B) = A + B.',
    },
    {
      id: 'C12-PL-26',
      number: 26,
      question: 'Minimize the Boolean expression: F = A·B + A·B\' + A\'·B',
      options: [
        'A · B',
        'A + B',
        'A\' + B\'',
        'A',
      ],
      correctIndex: 1,
      explanation:
        'Factor A from the first two terms: A·(B + B\') + A\'·B = A·1 + A\'·B = A + A\'·B = A + B (by Complement, Identity, and Redundancy laws).',
    },
    {
      id: 'C12-PL-27',
      number: 27,
      question: 'Minimize the Boolean expression: F = (A + B) · (A + B\')',
      options: [
        'A + B',
        'A · B',
        'A',
        'B',
      ],
      correctIndex: 2,
      explanation:
        'By the Second Distributive Law in reverse, (A + B)·(A + B\') = A + (B·B\') = A + 0 = A.',
    },
    {
      id: 'C12-PL-28',
      number: 28,
      question: 'Simplify the Boolean expression: F = (A·B + C\')\' + A·B',
      options: [
        'A·B + C',
        'A·B + C\'',
        'A\' + B\' + C',
        '1',
      ],
      correctIndex: 0,
      explanation:
        'Let X = A·B. Then F = (X + C\')\' + X = (X\'·C) + X. By Redundancy Law (X + X\'·C = X + C), this simplifies directly to A·B + C.',
    },
    {
      id: 'C12-PL-29',
      number: 29,
      question: 'Simplify the ISC Board expression: F = X·Y + X·(Y + Z) + Y·(Y + Z)',
      options: [
        'X + Y·Z',
        'Y + X·Z',
        'X·Y + Z',
        'X + Y + Z',
      ],
      correctIndex: 1,
      explanation:
        'Expand: XY + XY + XZ + YY + YZ = XY + XZ + Y + YZ (Idempotent) = Y·(1 + X + Z) + XZ = Y·1 + XZ = Y + X·Z.',
    },
    {
      id: 'C12-PL-30',
      number: 30,
      question: 'The Boolean expression (A\' + B) · (B\' + A) simplifies to A·B + A\'·B\' and represents which propositional connective?',
      options: [
        'Implication (A ⇒ B)',
        'Exclusive OR (A ⊕ B)',
        'Biconditional / Equivalence (A ⇔ B)',
        'Conjunction (A ∧ B)',
      ],
      correctIndex: 2,
      explanation:
        'Since A ⇒ B ≡ A\' + B and B ⇒ A ≡ B\' + A, their conjunction (A\' + B)·(B\' + A) equals (A ⇒ B) ∧ (B ⇒ A) ≡ A ⇔ B (which expands to A·B + A\'·B\', matching XNOR).',
    },
  ],
};