export const propositionalLogicTopic = {
  id: 'c11-propositional-logic',
  title: 'Propositional Logic, Boolean Algebra & Logic Hardware',
  seo: {
    slug: 'isc-class-11-propositional-logic-boolean-algebra-logic-gates',
    title: 'Propositional Logic, Boolean Algebra & Logic Gates | ISC Class 11 CS Notes',
    h1: 'Propositional Logic, Boolean Algebra & Logic Hardware — ISC Class 11 Computer Science',
    description:
      'Complete ISC Class 11 Computer Science notes on Propositional Logic, Truth Tables, Syllogisms, Boolean Algebra Laws, Algebraic Simplification, Universal NAND/NOR Gates, Half & Full Adders, and 45 solved MCQs.',
    keywords: [
      'ISC Class 11 Computer Science',
      'Propositional Logic',
      'Boolean Algebra Laws',
      'Syllogisms Modus Ponens Modus Tollens',
      'Universal Gates NAND NOR',
      'Half Adder Full Adder',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: PROPOSITIONS, WFF, CONNECTIVES & ENGLISH TRANSLATION
    // =========================================================================
    {
      id: 'c11-logic-propositions-connectives',
      title: '1. Propositions, WFF, Logical Connectives & Sentence Translation',
      readTime: '11 min read',
      blocks: [
        {
          heading: 'What is a Proposition?',
          paragraphs: [
            'A Proposition (or Statement) is a declarative sentence that is unambiguously either TRUE ($1$ / $T$) or FALSE ($0$ / $F$), never both at the same time and never neither.',
            'Commands (imperatives), questions (interrogatives), exclamations, and open sentences with unknown variables (like "$x + 2 = 5$") are NOT propositions because no definite truth value can be assigned to them.',
          ],
          table: {
            headers: ['Sentence', 'Is it a Proposition?', 'Reason'],
            rows: [
              ['"$5 + 3 = 8$"', 'Yes ($\\text{TRUE}$)', 'Declarative fact with a definite truth value.'],
              ['"Kolkata is the capital of France."', 'Yes ($\\text{FALSE}$)', 'Declarative sentence — false statements ARE still propositions!'],
              ['"Close the door." / "Please sit down."', 'No', 'Imperative command — has no truth value.'],
              ['"How are you?"', 'No', 'Interrogative question — has no truth value.'],
              ['"$x > 10$"', 'No', 'Open statement — depends on unknown value of $x$.'],
            ],
          },
          bullets: [
            'Simple (Atomic) Proposition: Contains only a single statement with no logical connectives (denoted by $p, q, r$).',
            'Compound Proposition: Built by combining two or more simple propositions using Logical Connectives.',
            'Well-Formed Formula (WFF): Any syntactically valid propositional expression constructed from atomic variables, connectives, and properly matched parentheses (e.g., $(p \\land q) \\Rightarrow r$ is a WFF, whereas $p \\land \\Rightarrow q$ is not).',
            'Truth Table Rows Formula: For $n$ distinct propositional variables, a truth table always has exactly $2^n$ rows (e.g., $2$ vars $\\rightarrow 2^2 = 4$, $3$ vars $\\rightarrow 8$, $4$ vars $\\rightarrow 16$, $5$ vars $\\rightarrow 32$).',
          ],
        },
        {
          heading: 'The Five Standard Logical Connectives',
          table: {
            headers: ['Connective', 'Symbols', 'English Phrases', 'Exact Truth Rule'],
            rows: [
              ['Negation (NOT)', '$\\neg p,\\; \\sim p,\\; p\'$', 'not $p$, it is false that $p$, it is not true that $p$', 'Reverses truth value ($T \\to F,\\; F \\to T$).'],
              ['Conjunction (AND)', '$p \\land q,\\; p \\cdot q$', '$p$ and $q$, $p$ but $q$, $p$ although $q$, both $p$ and $q$', 'TRUE only when BOTH $p$ and $q$ are TRUE.'],
              ['Disjunction (OR)', '$p \\lor q,\\; p + q$', '$p$ or $q$, either $p$ or $q$', 'FALSE only when BOTH $p$ and $q$ are FALSE.'],
              ['Implication (Conditional)', '$p \\Rightarrow q,\\; p \\to q$', 'if $p$ then $q$, $p$ implies $q$, $p$ only if $q$, $q$ if $p$, $q$ is implied by $p$', 'FALSE ONLY when $p = T$ and $q = F$ ($T \\Rightarrow F = F$); TRUE in all other 3 cases!'],
              ['Biconditional (Equivalence)', '$p \\Leftrightarrow q,\\; p \\leftrightarrow q$', '$p$ if and only if (iff) $q$, $p$ is necessary and sufficient for $q$', 'TRUE when $p$ and $q$ have the SAME truth value (both $T$ or both $F$).'],
            ],
          },
        },
        {
          heading: 'Master Truth Table & Fundamental Logical Equivalences',
          table: {
            headers: ['$p$', '$q$', '$\\neg p$', '$p \\land q$', '$p \\lor q$', '$p \\Rightarrow q$', '$p \\Leftrightarrow q$'],
            rows: [
              ['$0$', '$0$', '$1$', '$0$', '$0$', '$1$', '$1$'],
              ['$0$', '$1$', '$1$', '$0$', '$1$', '$1$', '$0$'],
              ['$1$', '$0$', '$0$', '$0$', '$1$', '$0$', '$0$'],
              ['$1$', '$1$', '$0$', '$1$', '$1$', '$1$', '$1$'],
            ],
          },
          mathBlocks: [
            {
              label: 'Key Logical Equivalences (Memorize for Algebraic Proofs)',
              latex: String.raw`\begin{aligned}
\text{1) Implication Law:} &\quad p \Rightarrow q \;\equiv\; \neg p \lor q \qquad \text{(Boolean: } A \to B = A' + B\text{)} \\[4pt]
\text{2) Reverse Implication:} &\quad p \Leftarrow q \;\equiv\; q \Rightarrow p \qquad \text{("}p \text{ is implied by } q\text{")} \\[4pt]
\text{3) Biconditional Law:} &\quad p \Leftrightarrow q \;\equiv\; (p \Rightarrow q) \land (q \Rightarrow p) \;\equiv\; (\neg p \lor q) \land (\neg q \lor p)
\end{aligned}`,
            },
          ],
          callout: {
            type: 'warning',
            title: 'High-Frequency Translation Trap: "$p$ is implied by $q$" & "$p \\leftarrow q$"',
            text: '"$p$ implies $q$" is written $p \\Rightarrow q$.\n"$p$ is implied by $q$" (or "$q$ implies $p$", or "$p$ if $q$", or $p \\leftarrow q$) reverses the arrow: $q \\Rightarrow p$!\nAlso remember: "Neither $A$ nor $B$" translates to $\\neg A \\land \\neg B$ (equivalent by De Morgan’s Law to $\\neg(A \\lor B)$).',
          },
        },
        {
          heading: 'Solved Drill: Translating English Sentences into Symbolic Logic (All 10 Worksheet Qs)',
          paragraphs: [
            'Let $P$: "Code compiles", $Q$: "Program has a bug", $R$: "Server crashes", $S$: "User gets an error".',
          ],
          qa: [
            {
              question: 'Translate Sentences 1 – 5:\n1) The code compiles, but the program has a bug.\n2) If the program has a bug, the server crashes.\n3) The server crashes if and only if the code compiles and the program has a bug.\n4) It is not true that the code compiles or the server crashes.\n5) The program having a bug is implied by the server crashing.',
              answer: '1) $P \\land Q$  ("but" translates to logical AND)\n2) $Q \\Rightarrow R$\n3) $R \\Leftrightarrow (P \\land Q)$\n4) $\\neg(P \\lor R)$  (equivalently $\\neg P \\land \\neg R$)\n5) $R \\Rightarrow Q$  ("$Q$ is implied by $R$" means $R$ implies $Q$!)',
            },
            {
              question: 'Translate Sentences 6 – 10:\n6) The server crashes implies that the user gets an error.\n7) The code compiles, or if the program has a bug, the server does not crash.\n8) The user getting an error implies that either the server crashed or the program has a bug.\n9) The code compiling is necessary and sufficient for the server not to crash.\n10) Neither does the server crash, nor does the user get an error.',
              answer: '6) $R \\Rightarrow S$\n7) $P \\lor (Q \\Rightarrow \\neg R)$\n8) $S \\Rightarrow (R \\lor Q)$\n9) $P \\Leftrightarrow \\neg R$  ("necessary and sufficient" = biconditional $\\Leftrightarrow$)\n10) $\\neg R \\land \\neg S$  (equivalently $\\neg(R \\lor S)$)',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: TAUTOLOGY, CONDITIONAL VARIANTS & SYLLOGISMS (INFERENCE)
    // =========================================================================
    {
      id: 'c11-logic-tautology-syllogisms',
      title: '2. Tautology, Contradiction, Conditional Variants & Syllogisms (Inference Laws)',
      readTime: '11 min read',
      blocks: [
        {
          heading: '1. Classifying Compound Propositions (Final Truth Table Column)',
          table: {
            headers: ['Category', 'Definition', 'Final Column Pattern', 'Classic Examples'],
            rows: [
              ['Tautology', 'A compound proposition that is ALWAYS TRUE ($1$) for every possible assignment of truth values to its variables.', 'All $1$s ($T, T, T, \\dots$)', '$p \\lor \\neg p,\\quad p \\Rightarrow p,\\quad (p \\land q) \\Rightarrow p$'],
              ['Contradiction (Fallacy)', 'A compound proposition that is ALWAYS FALSE ($0$) for every possible assignment of truth values.', 'All $0$s ($F, F, F, \\dots$)', '$p \\land \\neg p,\\quad p \\Leftrightarrow \\neg p,\\quad (p \\lor q) \\land \\neg p \\land \\neg q$'],
              ['Contingency', 'A compound proposition that is TRUE for some combinations and FALSE for others (neither tautology nor contradiction).', 'Mix of $1$s and $0$s', '$p \\land q,\\quad p \\Rightarrow q,\\quad (p \\lor q) \\Rightarrow (p \\land q)$'],
            ],
          },
          bullets: [
            'Logical Equivalence ($A \\equiv B$): Two compound propositions $A$ and $B$ are logically equivalent if and only if they have identical final truth table columns — equivalently, $A \\Leftrightarrow B$ is a Tautology.',
          ],
        },
        {
          heading: '2. Converse, Inverse & Contrapositive of an Implication ($p \\Rightarrow q$)',
          table: {
            headers: ['Variant', 'Symbolic Form', 'Rule', 'Logical Equivalence'],
            rows: [
              ['Original Implication', '$p \\Rightarrow q$', '"If $p$, then $q$"', 'Logically equivalent to its Contrapositive ($\\neg q \\Rightarrow \\neg p$).'],
              ['Converse', '$q \\Rightarrow p$', 'Swap antecedent and consequent', 'Logically equivalent to the Inverse ($\\neg p \\Rightarrow \\neg q$).'],
              ['Inverse', '$\\neg p \\Rightarrow \\neg q$', 'Negate both sides without swapping', 'Logically equivalent to the Converse ($q \\Rightarrow p$).'],
              ['Contrapositive', '$\\neg q \\Rightarrow \\neg p$', 'Swap AND negate both sides', 'Logically equivalent to the Original ($p \\Rightarrow q$)!'],
            ],
          },
          mathBlocks: [
            {
              label: 'Worked Symbolic Example: Conditional Variants of p ⇒ (¬q ∨ r)',
              latex: String.raw`\begin{aligned}
\text{Original:} &\quad p \Rightarrow (\neg q \lor r) \\[4pt]
\text{Converse:} &\quad (\neg q \lor r) \Rightarrow p \\[4pt]
\text{Inverse:} &\quad \neg p \Rightarrow \neg(\neg q \lor r) \;\equiv\; \neg p \Rightarrow (q \land \neg r) \\[4pt]
\text{Contrapositive:} &\quad \neg(\neg q \lor r) \Rightarrow \neg p \;\equiv\; (q \land \neg r) \Rightarrow \neg p
\end{aligned}`,
            },
          ],
          bullets: [
            'Worked English Example (Test Q31): "If a number is divisible by 4 ($p$), then it is even ($q$)."',
            'Converse ($q \\Rightarrow p$): "If a number is even, then it is divisible by 4."',
            'Inverse ($\\neg p \\Rightarrow \\neg q$): "If a number is not divisible by 4, then it is not even."',
            'Contrapositive ($\\neg q \\Rightarrow \\neg p$): "If a number is not even, then it is not divisible by 4."',
          ],
        },
        {
          heading: '3. Rules of Inference (Syllogisms — Valid Deductive Arguments)',
          paragraphs: [
            'A Syllogism (Rule of Inference) is a valid deductive argument where a Conclusion $C$ follows logically from given Premises $P_1, P_2$. An argument is valid if and only if $(P_1 \\land P_2) \\Rightarrow C$ is a Tautology.',
          ],
          table: {
            headers: ['Rule of Inference', 'Premises $\\rightarrow$ Conclusion', 'Tautology Form (Proof Target)', 'Intuition'],
            rows: [
              ['Modus Ponens (Law of Detachment)', '$p \\Rightarrow q,\\; p \\;\\therefore\\; q$', '$[p \\land (p \\Rightarrow q)] \\Rightarrow q$', 'If $p$ guarantees $q$, and $p$ holds, then $q$ must hold.'],
              ['Modus Tollens (Law of Contraposition)', '$p \\Rightarrow q,\\; \\neg q \\;\\therefore\\; \\neg p$', '$[\\neg q \\land (p \\Rightarrow q)] \\Rightarrow \\neg p$', 'If $p$ guarantees $q$, and $q$ is false, then $p$ must be false.'],
              ['Hypothetical Syllogism (Chain Rule)', '$p \\Rightarrow q,\\; q \\Rightarrow r \\;\\therefore\\; p \\Rightarrow r$', '$[(p \\Rightarrow q) \\land (q \\Rightarrow r)] \\Rightarrow (p \\Rightarrow r)$', 'Implications chain transitively from $p$ through $q$ to $r$.'],
              ['Disjunctive Syllogism', '$p \\lor q,\\; \\neg p \\;\\therefore\\; q$', '$[(p \\lor q) \\land \\neg p] \\Rightarrow q$', 'If at least one of $p$ or $q$ is true, and $p$ is false, $q$ must be true.'],
            ],
          },
        },
        {
          heading: 'Solved Truth Table & Algebraic Verification Drills (All 8 Worksheet Qs + Test Q2, Q12, Q32)',
          qa: [
            {
              question: '1. Classify all 8 expressions from Worksheet Part 3 using truth tables:\n(1) $(p \\land q) \\Rightarrow p$   (2) $(p \\lor q) \\land \\neg p \\land \\neg q$   (3) $p \\Rightarrow (q \\Rightarrow p)$   (4) $(p \\Rightarrow q) \\Leftrightarrow (\\neg q \\Rightarrow \\neg p)$\n(5) $(p \\lor q) \\Rightarrow (p \\land q)$   (6) Modus Ponens   (7) Modus Tollens   (8) Disjunctive Syllogism',
              answer: '(1) Tautology (all $1$s)\n(2) Contradiction (all $0$s — since $\\neg p \\land \\neg q \\equiv \\neg(p \\lor q)$, so $X \\land \\neg X \\equiv 0$!)\n(3) Tautology (all $1$s)\n(4) Tautology (proves an implication is logically equivalent to its contrapositive!)\n(5) Contingency (True at $00$ & $11$; False at $01$ & $10$)\n(6) Tautology (establishes Modus Ponens!)\n(7) Tautology (establishes Modus Tollens!)\n(8) Tautology (establishes Disjunctive Syllogism!)',
            },
            {
              question: '2. Prove $A \\Rightarrow B \\equiv A\' + B$ (Class 11 Logic Test Q12) and prove Hypothetical Syllogism $[(p \\Rightarrow q) \\land (q \\Rightarrow r)] \\Rightarrow (p \\Rightarrow r)$ is a Tautology (Test Q2).',
              answer: 'Both truth tables confirm identical columns / all $1$s in the final column:',
              mathLabel: 'Truth Table Verification — Implication Law & Hypothetical Syllogism',
              math: String.raw`\begin{array}{cc|c|c|c}
A & B & A' & A \Rightarrow B & A' + B \\ \hline
0 & 0 & 1 & 1 & 1 \\
0 & 1 & 1 & 1 & 1 \\
1 & 0 & 0 & 0 & 0 \\
1 & 1 & 0 & 1 & 1
\end{array}
\qquad\qquad
\begin{array}{ccc|c|c|c|c|c}
p & q & r & p\Rightarrow q & q\Rightarrow r & (p\Rightarrow q)\land(q\Rightarrow r) & p\Rightarrow r & \text{Result} \\ \hline
0 & 0 & 0 & 1 & 1 & 1 & 1 & 1 \\
0 & 0 & 1 & 1 & 1 & 1 & 1 & 1 \\
0 & 1 & 0 & 1 & 0 & 0 & 1 & 1 \\
0 & 1 & 1 & 1 & 1 & 1 & 1 & 1 \\
1 & 0 & 0 & 0 & 1 & 0 & 0 & 1 \\
1 & 0 & 1 & 0 & 1 & 0 & 1 & 1 \\
1 & 1 & 0 & 1 & 0 & 0 & 0 & 1 \\
1 & 1 & 1 & 1 & 1 & 1 & 1 & 1
\end{array}`,
            },
            {
              question: '3. Prove algebraically using $p \\Rightarrow q \\equiv \\neg p \\lor q$ that $p \\Leftrightarrow q \\equiv (\\neg p \\lor q) \\land (\\neg q \\lor p)$ (Test Q32).',
              answer: 'Substitute the implication identity directly into both sides of the biconditional definition:',
              mathLabel: 'Algebraic Proof of Biconditional Identity',
              math: String.raw`\begin{aligned}
p \Leftrightarrow q &\equiv (p \Rightarrow q) \land (q \Rightarrow p) && [\text{Definition of Biconditional}] \\
&\equiv (\neg p \lor q) \land (\neg q \lor p) && [\text{Implication Law: } x \Rightarrow y \equiv \neg x \lor y] \quad \blacksquare
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: BOOLEAN ALGEBRA LAWS, DUALITY, COMPLEMENT & LHS = RHS PROOFS
    // =========================================================================
    {
      id: 'c11-logic-boolean-laws-duality',
      title: '3. Boolean Algebra Laws, Principle of Duality, Complement & LHS = RHS Proofs',
      readTime: '12 min read',
      blocks: [
        {
          heading: 'Complete Table of Boolean Algebra Postulates & Laws (ISC Must-Memorize)',
          paragraphs: [
            'Boolean Algebra operates on binary truth values $\\{0, 1\\}$ using three fundamental operations: OR ($+$), AND ($\\cdot$), and NOT ($\'$ or overbar $\\overline{A}$). Every Boolean law comes in a dual pair!',
          ],
          table: {
            headers: ['Law Name', 'OR Form (Sum)', 'AND Form (Product)'],
            rows: [
              ['1. Identity Law', '$A + 0 = A$', '$A \\cdot 1 = A$'],
              ['2. Domination / Annulment (Law of 1 & 0)', '$A + 1 = 1$', '$A \\cdot 0 = 0$'],
              ['3. Idempotent Law', '$A + A = A$', '$A \\cdot A = A$'],
              ['4. Complement Law', '$A + A\' = 1$', '$A \\cdot A\' = 0$'],
              ['5. Involution (Double Negation) Law', '$(A\')\' = A$', '$(A\')\' = A$'],
              ['6. Commutative Law', '$A + B = B + A$', '$A \\cdot B = B \\cdot A$'],
              ['7. Associative Law', '$A + (B + C) = (A + B) + C$', '$A \\cdot (B \\cdot C) = (A \\cdot B) \\cdot C$'],
              ['8. Distributive Law', '$A + (B \\cdot C) = (A + B) \\cdot (A + C)$', '$A \\cdot (B + C) = (A \\cdot B) + (A \\cdot C)$'],
              ['9. Absorption Law', '$A + (A \\cdot B) = A$', '$A \\cdot (A + B) = A$'],
              ['10. Redundancy / Elimination Law', '$A + A\'B = A + B$', '$A \\cdot (A\' + B) = A \\cdot B$'],
              ['11. De Morgan’s Laws', '$(A + B)\' = A\' \\cdot B\'$', '$(A \\cdot B)\' = A\' + B\'$'],
              ['12. Consensus Theorem', '$AB + A\'C + BC = AB + A\'C$', '$(A + B)(A\' + C)(B + C) = (A + B)(A\' + C)$'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'De Morgan’s Golden Rule: "Break the Line, Change the Sign!"',
            text: 'When complementing an expression using De Morgan’s Laws: $\\overline{A + B} = \\overline{A} \\cdot \\overline{B}$ and $\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$. Note that in the Second Distributive Law — $A + BC = (A + B)(A + C)$ — OR distributes over AND, which is unique to Boolean Algebra (unlike ordinary arithmetic!).',
          },
        },
        {
          heading: 'Principle of Duality vs Finding the Complement (Don’t Confuse Them!)',
          table: {
            headers: ['Transformation', 'Exact Steps', 'What Happens to Variables ($A, B\'$)?'],
            rows: [
              ['Principle of Duality (Dual)', '1) Replace every OR ($+$) with AND ($\\cdot$) and every AND ($\\cdot$) with OR ($+$).\n2) Replace every $0$ with $1$ and every $1$ with $0$.\n3) Preserve operator precedence using parentheses!', 'Variables and their primes STAY COMPLETELY UNCHANGED! ($A$ stays $A$; $B\'$ stays $B\'$.)'],
              ['Complement (De Morgan’s)', '1) Replace every OR ($+$) with AND ($\\cdot$) and every AND ($\\cdot$) with OR ($+$).\n2) Replace every $0$ with $1$ and every $1$ with $0$.\n3) Complement EVERY variable ($A \\to A\',\\; B\' \\to B$)!', 'EVERY variable is INVERTED ($A \\leftrightarrow A\'$)!'],
            ],
          },
          mathBlocks: [
            {
              label: 'Worked Dual & Complement Examples (Class 11 Logic Test Q3 & Worksheet)',
              latex: String.raw`\begin{aligned}
\text{Example 1: } F = A + B \cdot C'
&\implies \begin{cases}
\text{Dual:} & A \cdot (B + C') \\
\text{Complement:} & (A + B \cdot C')' = A' \cdot (B \cdot C')' = A' \cdot (B' + C)
\end{cases} \\[10pt]
\text{Example 2: } F = (A + B') \cdot (AB + C)
&\implies \begin{cases}
\text{Dual:} & (A \cdot B') + ((A + B) \cdot C) = AB' + (A + B)C \\
\text{Complement:} & (A + B')' + (AB + C)' = A'B + (A' + B')C'
\end{cases} \\[10pt]
\text{Example 3: } X \cdot (Y + Z) = XY + XZ
&\implies \text{Dual: } X + (Y \cdot Z) = (X + Y) \cdot (X + Z) \quad \text{(2nd Distributive Law)}
\end{aligned}`,
            },
          ],
        },
        {
          heading: 'All 8 LHS = RHS Algebraic Proofs (Worksheet Part 5 — Solved Step-by-Step)',
          qa: [
            {
              question: 'Proofs 1 – 4:\n1) $A + A\'B = A + B$\n2) $(A + B)(A + C) = A + BC$\n3) $A(A + B) = A$  (Absorption Law)\n4) $(x + y)(x + y\') = x$',
              answer: 'Step-by-step algebraic proofs citing every Boolean law:',
              mathLabel: 'Algebraic Proofs 1 – 4',
              math: String.raw`\begin{aligned}
\text{1) } \text{LHS} &= A + A'B = (A + A')(A + B) && [\text{2nd Distributive Law}] \\
&= 1 \cdot (A + B) = A + B = \text{RHS} && [\text{Complement \& Identity}] \\[8pt]
\text{2) } \text{LHS} &= (A + B)(A + C) = AA + AC + AB + BC && [\text{1st Distributive Law}] \\
&= A + AC + AB + BC = A(1 + C + B) + BC && [\text{Idempotent \& Distributive}] \\
&= A(1) + BC = A + BC = \text{RHS} && [\text{Domination \& Identity}] \\[8pt]
\text{3) } \text{LHS} &= A(A + B) = AA + AB = A + AB && [\text{Distributive \& Idempotent}] \\
&= A(1 + B) = A \cdot 1 = A = \text{RHS} && [\text{Distributive, Domination, Identity}] \\[8pt]
\text{4) } \text{LHS} &= (x + y)(x + y') = x + (y \cdot y') && [\text{2nd Distributive Law}] \\
&= x + 0 = x = \text{RHS} && [\text{Complement \& Identity}]
\end{aligned}`,
            },
            {
              question: 'Proofs 5 – 8:\n5) $A \\oplus B = (A + B)(A\' + B\')$\n6) $x \\cdot (x\' + y) = x \\cdot y$\n7) $(A + B)(A\' + C)(B + C) = (A + B)(A\' + C)$  [Dual Consensus]\n8) $AB + A\'C + BC = AB + A\'C$  [Consensus Theorem]',
              answer: 'Notice how Proof 8 multiplies the redundant term $BC$ by $(A + A\') = 1$ to expose absorption; Proof 7 follows directly by taking the Dual of Proof 8:',
              mathLabel: 'Algebraic Proofs 5 – 8',
              math: String.raw`\begin{aligned}
\text{5) } \text{RHS} &= (A + B)(A' + B') = AA' + AB' + A'B + BB' && [\text{Distributive Law}] \\
&= 0 + AB' + A'B + 0 = A'B + AB' = A \oplus B = \text{LHS} && [\text{Complement \& Identity}] \\[8pt]
\text{6) } \text{LHS} &= x(x' + y) = xx' + xy = 0 + xy = xy = \text{RHS} && [\text{Dist., Comp., Identity}] \\[8pt]
\text{8) } \text{LHS} &= AB + A'C + BC = AB + A'C + BC(A + A') && [\text{Identity \& Complement}] \\
&= (AB + ABC) + (A'C + A'BC) && [\text{Dist., Comm., Assoc.}] \\
&= AB(1 + C) + A'C(1 + B) = AB + A'C = \text{RHS} && [\text{Domination \& Identity}] \\[8pt]
\text{7) } &\text{Taking the Dual of Proof 8 directly yields } (A + B)(A' + C)(B + C) = (A + B)(A' + C).
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: ALGEBRAIC SIMPLIFICATION MASTERCLASS (ALL DRIVE SIMPLIFICATIONS)
    // =========================================================================
    {
      id: 'c11-logic-algebraic-simplification',
      title: '4. Algebraic Simplification Masterclass (15 Solved Exam & Worksheet Problems)',
      readTime: '16 min read',
      blocks: [
        {
          heading: '5-Step Strategy for Any Boolean Algebra Minimization Question',
          steps: [
            'Expand parentheses (or apply De Morgan’s Laws first if an entire bracket is complemented).',
            'Group terms sharing common literals so you can factor out $(X + X\') = 1$ using the Distributive + Complement Laws.',
            'Remember Idempotent duplication ($X = X + X$): you are ALWAYS allowed to duplicate an existing term (like $XYZ$) to pair it with multiple neighbors!',
            'Apply Absorption ($A + AB = A$), Elimination ($A + A\'B = A + B$), and Consensus ($AB + A\'C + BC = AB + A\'C$).',
            'Write the exact name of the Boolean law beside every single step — ISC examiners award marks specifically for citing laws!',
          ],
        },
        {
          heading: 'Set A: All 10 Simplifications from Comprehensive Logic Worksheet (Part 4)',
          qa: [
            {
              question: 'Simplify Q1 – Q5 (State every law used):\n1) $Y = AB + AB\' + A\'C$\n2) $Y = (A + B)(A + B\')$\n3) $F = X\'Y\'Z + X\'YZ + XY\'Z + XYZ$\n4) $G = A + A\'B + A\'B\'C$\n5) $H = (A + B)(A + C)$',
              answer: 'Step-by-step algebraic reductions:',
              mathLabel: 'Simplifications Q1 – Q5',
              math: String.raw`\begin{aligned}
\text{1) } Y &= AB + AB' + A'C = A(B + B') + A'C && [\text{Distributive Law}] \\
&= A(1) + A'C = A + A'C = A + C && [\text{Comp., Identity, Elimination}] \\[8pt]
\text{2) } Y &= (A + B)(A + B') = A + (B \cdot B') = A + 0 = A && [\text{2nd Dist., Comp., Identity}] \\[8pt]
\text{3) } F &= X'Z(Y' + Y) + XZ(Y' + Y) = X'Z + XZ && [\text{Dist., Comp., Identity}] \\
&= Z(X' + X) = Z(1) = Z && [\text{Dist., Comp., Identity}] \\[8pt]
\text{4) } G &= (A + A'B) + A'B'C = A + B + B'(A'C) && [\text{Elimination \& Associative}] \\
&= A + B + A'C = (A + A'C) + B = A + B + C && [\text{Elimination \& Commutative}] \\[8pt]
\text{5) } H &= (A + B)(A + C) = A + BC && [\text{2nd Distributive Law}]
\end{aligned}`,
            },
            {
              question: 'Simplify Q6 – Q10 (State every law used):\n6) $J = A\'B\'C\' + A\'B\'C + A\'BC\' + A\'BC$\n7) $K = AB + A(B + C) + B(B + C)$\n8) $L = XYZ + XYZ\' + XY\'Z + X\'YZ$\n9) $M = (A + B)\'(A\' + B\')\'$\n10) $N = A\'B + ABC\' + ABC$',
              answer: 'Watch how Q8 uses Idempotent duplication of $XYZ$ three times to reduce cleanly to the Majority expression $XY + XZ + YZ$:',
              mathLabel: 'Simplifications Q6 – Q10',
              math: String.raw`\begin{aligned}
\text{6) } J &= A'B'(C' + C) + A'B(C' + C) = A'B' + A'B && [\text{Dist., Comp., Identity}] \\
&= A'(B' + B) = A' && [\text{Dist., Comp., Identity}] \\[8pt]
\text{7) } K &= AB + AB + AC + BB + BC = AB + AC + B + BC && [\text{Distributive \& Idempotent}] \\
&= B(1 + A + C) + AC = B + AC && [\text{Dist., Domination, Identity}] \\[8pt]
\text{8) } L &= (XYZ + XYZ') + (XYZ + XY'Z) + (XYZ + X'YZ) && [\text{Idempotent Law}] \\
&= XY(Z + Z') + XZ(Y + Y') + YZ(X + X') = XY + XZ + YZ && [\text{Dist., Comp., Identity}] \\[8pt]
\text{9) } M &= (A' \cdot B') \cdot (A \cdot B) = (A'A)(B'B) = 0 \cdot 0 = 0 && [\text{De Morgan, Inv., Comp.}] \\[8pt]
\text{10) } N &= A'B + AB(C' + C) = A'B + AB = B(A' + A) = B && [\text{Dist., Comp., Identity}]
\end{aligned}`,
            },
          ],
        },
        {
          heading: 'Set B: 5 Exam Simplifications (From Class 11 Logic Test Q4, Q5, Q6, Q15 & Worksheet)',
          qa: [
            {
              question: 'Simplify all 5 exam expressions:\n11) $(A + B)(A + B\')(A\' + C)$  [Test Q4]\n12) $F = A\'B\'C + AB\'C + A\'BC + ABC\'$  [Test Q5]\n13) $F = A + BC + A\'B\'C$  [Test Q6]\n14) $X = A\'B\'C\' + AB\'C\' + ABC\' + ABC$  [Test Q15 truth table]\n15) $F = ABC\' + AB\'C + A\'BC + ABC$  [Test Q34 variant]',
              answer: 'Complete algebraic reductions:',
              mathLabel: 'Exam Simplifications Q11 – Q15',
              math: String.raw`\begin{aligned}
\text{11) } &(A + B)(A + B')(A' + C) = (A + BB')(A' + C) && [\text{2nd Distributive Law}] \\
&= A(A' + C) = AA' + AC = AC && [\text{Comp., Id., Dist.}] \\[8pt]
\text{12) } F &= B'C(A' + A) + A'BC + ABC' = B'C + A'BC + ABC' && [\text{Dist., Comp., Identity}] \\
&= C(B' + A'B) + ABC' = C(B' + A') + ABC' = B'C + A'C + ABC' && [\text{Dist., Elimination}] \\[8pt]
\text{13) } F &= A + C(B + A'B') = A + C(B + A') && [\text{Dist., Elimination}] \\
&= (A + A'C) + BC = A + C + BC = A + C(1 + B) = A + C && [\text{Elimination \& Absorption}] \\[8pt]
\text{14) } X &= B'C'(A' + A) + AB(C' + C) = B'C' + AB && [\text{Dist., Comp., Identity}] \\[8pt]
\text{15) } F &= (ABC + ABC') + (ABC + AB'C) + (ABC + A'BC) && [\text{Idempotent Law}] \\
&= AB + AC + BC && [\text{Dist., Comp., Identity}]
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: LOGIC GATES — BASIC, DERIVED (XOR/XNOR) & UNIVERSAL (NAND/NOR)
    // =========================================================================
    {
      id: 'c11-logic-gates-universal',
      title: '5. Logic Gates: Basic, XOR/XNOR & Universal Gates (NAND-Only & NOR-Only)',
      readTime: '14 min read',
      blocks: [
        {
          heading: 'All Seven Digital Logic Gates (Standard Symbols & Summary)',
          diagram: {
            id: 'logic-all-seven-gates',
            caption: 'Standard IEEE/ANSI symbols and Boolean equations for all seven digital logic gates',
          },
          table: {
            headers: ['Gate', 'Category', 'Boolean Equation', 'Output $= 1$ Condition'],
            rows: [
              ['NOT (Inverter)', 'Basic Gate', '$Y = A\' = \\overline{A}$', 'When input $A = 0$.'],
              ['AND', 'Basic Gate', '$Y = A \\cdot B$', 'ONLY when ALL inputs are $1$.'],
              ['OR', 'Basic Gate', '$Y = A + B$', 'When AT LEAST ONE input is $1$.'],
              ['NAND', 'Universal Gate', '$Y = (A \\cdot B)\' = \\overline{A \\cdot B} = A\' + B\'$', 'Always $1$ EXCEPT when ALL inputs are $1$ ($0$ only at $1,1$).'],
              ['NOR', 'Universal Gate', '$Y = (A + B)\' = \\overline{A + B} = A\' \\cdot B\'$', '$1$ ONLY when ALL inputs are $0$ ($1$ only at $0,0$).'],
              ['XOR (Exclusive-OR)', 'Derived Gate', '$Y = A \\oplus B = A\'B + AB\'$', 'When inputs are DIFFERENT (or an ODD number of inputs are $1$).'],
              ['XNOR (Exclusive-NOR)', 'Derived Gate', '$Y = A \\odot B = AB + A\'B\'$', 'When inputs are EQUAL (or an EVEN number of inputs are $1$).'],
            ],
          },
        },
        {
          heading: 'Combined Truth Table for All Two-Input Logic Gates',
          table: {
            headers: ['$A$', '$B$', 'AND ($A \\cdot B$)', 'OR ($A + B$)', 'NAND ($\\overline{AB}$)', 'NOR ($\\overline{A+B}$)', 'XOR ($A \\oplus B$)', 'XNOR ($A \\odot B$)'],
            rows: [
              ['$0$', '$0$', '$0$', '$0$', '$1$', '$1$', '$0$', '$1$'],
              ['$0$', '$1$', '$0$', '$1$', '$1$', '$0$', '$1$', '$0$'],
              ['$1$', '$0$', '$0$', '$1$', '$1$', '$0$', '$1$', '$0$'],
              ['$1$', '$1$', '$1$', '$1$', '$0$', '$0$', '$0$', '$1$'],
            ],
          },
          mathBlocks: [
            {
              label: 'XOR / XNOR Complement Identity',
              latex: String.raw`A \oplus B = \overline{A \odot B}, \qquad \overline{A \oplus B} = A \odot B`,
            },
          ],
        },
        {
          heading: 'Why NAND & NOR Are Called Universal Gates (Implementing Basic Gates)',
          paragraphs: [
            'NAND and NOR are called Universal Gates because ANY Boolean function or digital logic circuit (NOT, AND, OR, XOR, Adders, etc.) can be constructed using ONLY NAND gates OR ONLY NOR gates — reducing manufacturing cost in integrated circuits.',
          ],
          diagram: {
            id: 'logic-universal-basic',
            caption: 'Constructing NOT, AND, and OR gates using ONLY NAND gates (left) and ONLY NOR gates (right)',
          },
          table: {
            headers: ['Target Basic Gate', 'NAND-Only Implementation & Gate Count', 'NOR-Only Implementation & Gate Count'],
            rows: [
              ['NOT ($A\'$)', 'Tie both inputs together: $\\overline{A \\cdot A} = A\'$ ($1$ NAND gate)', 'Tie both inputs together: $\\overline{A + A} = A\'$ ($1$ NOR gate)'],
              ['AND ($A \\cdot B$)', 'NAND followed by NOT-NAND: $\\overline{\\overline{AB} \\cdot \\overline{AB}} = AB$ ($2$ NAND gates)', 'Invert both inputs then NOR: $\\overline{A\' + B\'} = AB$ ($3$ NOR gates)'],
              ['OR ($A + B$)', 'Invert both inputs then NAND: $\\overline{A\' \\cdot B\'} = A + B$ ($3$ NAND gates)', 'NOR followed by NOT-NOR: $\\overline{\\overline{A+B} + \\overline{A+B}} = A + B$ ($2$ NOR gates)'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Fastest Exam Trick: SOP $\\rightarrow$ NAND-Only & POS $\\rightarrow$ NOR-Only!',
            text: '• Any 2-level SOP expression (AND-OR, like $AB + CD$) converts DIRECTLY into a 2-level NAND-NAND circuit: replace EVERY AND gate and the final OR gate with NAND gates! By De Morgan’s Law: $\\overline{\\overline{AB} \\cdot \\overline{CD}} = AB + CD$. (A standalone literal like $A$ in $A + BC$ must be inverted to $A\'$ before entering the final NAND gate.)\n• Any 2-level POS expression (OR-AND, like $(A+B)(C+D)$) converts DIRECTLY into a 2-level NOR-NOR circuit: replace EVERY OR gate and the final AND gate with NOR gates! By De Morgan’s Law: $\\overline{\\overline{A+B} + \\overline{C+D}} = (A+B)(C+D)$.',
          },
        },
        {
          heading: 'Worked Circuit Designs: NAND-Only, NOR-Only & Gate Tracing (From Drive Tests)',
          diagrams: [
            {
              id: 'logic-worked-universal',
              caption: 'Two-level universal gate circuits: 3-NAND SOP realization of Y = AB + AC (left) and 3-NOR POS realization of Z = (A + B)(A + C) (right)',
            },
            {
              id: 'logic-worked-trace-nand',
              caption: 'Worked test circuits: 3-NAND realization of F = A + C (left) and XNOR-into-NAND gate output trace (right)',
            },
          ],
          mathBlocks: [
            {
              label: 'Double-Complement Universal Gate Conversions (All 5 Drive Examples)',
              latex: String.raw`\begin{aligned}
\text{1) NAND-Only for } Y &= AB + AC = \overline{\overline{AB + AC}} = \overline{\overline{AB} \cdot \overline{AC}} && \text{(3 NAND gates)} \\[6pt]
\text{2) NAND-Only for } F &= A + BC + A'B'C = A + C = \overline{\overline{A + C}} = \overline{A' \cdot C'} && \text{(3 NAND gates)} \\[6pt]
\text{3) NOR-Only for } Z &= (A + B)(A + C) = \overline{\overline{(A+B)(A+C)}} = \overline{\overline{A+B} + \overline{A+C}} && \text{(3 NOR gates)} \\[6pt]
\text{4) NOR-Only for } F &= \overline{A + B'} + ACD = \overline{A + B'} + \overline{A' + C' + D'} && \text{(8 NOR gates total)} \\[6pt]
\text{5) Gate Trace (Test Q43): } F &= \overline{(X \odot Y) \cdot Z} \;\xrightarrow{X=1,\,Y=0,\,Z=1}\; \overline{0 \cdot 1} = \overline{0} = 1
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: HALF ADDER, FULL ADDER, SUBTRACTORS, COMPARATORS & CNOT GATE
    // =========================================================================
    {
      id: 'c11-logic-adders-hardware',
      title: '6. Hardware Circuits: Half Adder, Full Adder, Subtractors, Comparators & CNOT',
      readTime: '15 min read',
      blocks: [
        {
          heading: '1. Half Adder (Adds Two 1-Bit Binary Numbers $A$ and $B$)',
          paragraphs: [
            'A Half Adder is a combinational logic circuit that adds two single binary digits ($A$ and $B$) and produces two outputs: Sum ($S$) and Carry ($C$). It is called a "Half" Adder because it has no input for a Carry-in from a previous bit stage.',
          ],
          diagram: {
            id: 'logic-half-adder',
            caption: 'Half Adder circuit using basic gates (left) and using strictly 5 NAND gates (right)',
          },
          table: {
            headers: ['$A$', '$B$', 'Sum ($S = A \\oplus B$)', 'Carry ($C = A \\cdot B$)'],
            rows: [
              ['$0$', '$0$', '$0$', '$0$'],
              ['$0$', '$1$', '$1$', '$0$'],
              ['$1$', '$0$', '$1$', '$0$'],
              ['$1$', '$1$', '$0$', '$1$'],
            ],
          },
          mathBlocks: [
            {
              label: 'Half Adder Equations & 5-NAND-Gate Verification (Test Q9)',
              latex: String.raw`\begin{aligned}
S &= A'B + AB' = A \oplus B, \qquad C = A \cdot B \\[8pt]
G_1 &= \overline{A \cdot B}, \quad G_2 = \overline{A \cdot G_1}, \quad G_3 = \overline{B \cdot G_1} \\
S &= \overline{G_2 \cdot G_3} = A \oplus B, \qquad C = \overline{G_1 \cdot G_1} = A \cdot B \qquad \text{(5 NAND gates total)}
\end{aligned}`,
            },
          ],
        },
        {
          heading: '2. Full Adder (Adds Three 1-Bit Inputs: $A$, $B$ & $C_{\\text{in}}$)',
          paragraphs: [
            'A Full Adder is a combinational logic circuit that adds three 1-bit binary inputs — two significant bits $A, B$ and an incoming Carry-in ($C_{\\text{in}}$) from the previous less-significant stage — producing Sum ($S$) and Carry-out ($C_{\\text{out}}$).',
          ],
          diagram: {
            id: 'logic-full-adder',
            caption: 'Full Adder constructed from Two Half Adders (HA₁ & HA₂) and One OR Gate',
          },
          table: {
            headers: ['$A$', '$B$', '$C_{\\text{in}}$', 'Sum ($S$)', 'Carry-out ($C_{\\text{out}}$)'],
            rows: [
              ['$0$', '$0$', '$0$', '$0$', '$0$'],
              ['$0$', '$0$', '$1$', '$1$', '$0$'],
              ['$0$', '$1$', '$0$', '$1$', '$0$'],
              ['$0$', '$1$', '$1$', '$0$', '$1$'],
              ['$1$', '$0$', '$0$', '$1$', '$0$'],
              ['$1$', '$0$', '$1$', '$0$', '$1$'],
              ['$1$', '$1$', '$0$', '$0$', '$1$'],
              ['$1$', '$1$', '$1$', '$1$', '$1$'],
            ],
          },
          mathBlocks: [
            {
              label: 'Full Adder Algebraic Derivation & 2-Half-Adder + 1-OR Equations (Test Q37)',
              latex: String.raw`\begin{aligned}
S &= A'B'C_{\text{in}} + A'BC_{\text{in}}' + AB'C_{\text{in}}' + ABC_{\text{in}} \\
  &= C_{\text{in}}(A'B' + AB) + C_{\text{in}}'(A'B + AB') = C_{\text{in}}(A \oplus B)' + C_{\text{in}}'(A \oplus B) = A \oplus B \oplus C_{\text{in}} \\[8pt]
C_{\text{out}} &= A'BC_{\text{in}} + AB'C_{\text{in}} + ABC_{\text{in}}' + ABC_{\text{in}} \\
  &= AB(C_{\text{in}}' + C_{\text{in}}) + C_{\text{in}}(A'B + AB') = AB + C_{\text{in}}(A \oplus B) = AB + BC_{\text{in}} + AC_{\text{in}} \\[8pt]
\text{HA}_1(A, B) &\implies S_1 = A \oplus B,\;\; C_1 = A \cdot B \\
\text{HA}_2(S_1, C_{\text{in}}) &\implies S = S_1 \oplus C_{\text{in}} = A \oplus B \oplus C_{\text{in}},\;\; C_2 = (A \oplus B) \cdot C_{\text{in}} \\
\text{OR}(C_1, C_2) &\implies C_{\text{out}} = C_1 + C_2 = AB + (A \oplus B) \cdot C_{\text{in}}
\end{aligned}`,
            },
          ],
        },
        {
          heading: '3. Half Subtractor & Full Subtractor (Digital Logic Worksheet Part 4 Q1–Q2)',
          diagrams: [
            {
              id: 'logic-half-subtractor',
              caption: 'Half Subtractor logic gate circuit (XOR for Difference D, NOT + AND for Borrow Bout)',
            },
            {
              id: 'logic-full-subtractor',
              caption: 'Full Subtractor constructed from Two Half Subtractors (HS₁ & HS₂) and One OR Gate',
            },
          ],
          table: {
            headers: ['Circuit', 'Inputs', 'Outputs & Minimal Boolean Expressions'],
            rows: [
              ['Half Subtractor', '$A$ (Minuend), $B$ (Subtrahend)', 'Difference $D = A \\oplus B$\nBorrow $B_{\\text{out}} = A\' \\cdot B$  (Borrow is $1$ ONLY when $A=0, B=1$)'],
              ['Full Subtractor', '$A,\\; B,\\; B_{\\text{in}}$ (Borrow-in)', 'Difference $D = A \\oplus B \\oplus B_{\\text{in}}$\nBorrow-out $B_{\\text{out}} = A\'B + A\'B_{\\text{in}} + B \\cdot B_{\\text{in}} = A\'B + (A \\oplus B)\' \\cdot B_{\\text{in}}$'],
            ],
          },
        },
        {
          heading: '4. Bonus Hardware Gems: 2-Bit Comparator & Quantum CNOT Gate (Test Q46)',
          qa: [
            {
              question: '1. Quantum Computing Bonus (Test Q46): Derive the truth table, Boolean expressions & classical gate circuit for the reversible 2-qubit CNOT (Controlled-NOT) Gate.',
              answer: 'Control input $A$ passes straight through unchanged ($P = A$). Target input $B$ stays $B$ when $A = 0$ and flips to $B\'$ when $A = 1$ — which is the exact truth table of XOR ($Q = A \\oplus B$). Feeding $(P, Q)$ into a second CNOT recovers $A = P$ and $B = P \\oplus Q = A \\oplus (A \\oplus B) = B$!',
              mathLabel: 'CNOT Truth Table & Reversible Boolean Equations',
              math: String.raw`\begin{array}{cc|cc}
A\text{ (Control)} & B\text{ (Target)} & P & Q \\ \hline
0 & 0 & 0 & 0 \\
0 & 1 & 0 & 1 \\
1 & 0 & 1 & 1 \\
1 & 1 & 1 & 0
\end{array}
\qquad
\begin{aligned}
P &= A \quad \text{(Direct wire)} \\
Q &= A'B + AB' = A \oplus B \quad \text{(1 XOR gate)}
\end{aligned}`,
              diagram: {
                id: 'logic-cnot-gate',
                caption: 'Reversible 2-Qubit CNOT Gate: Classical XOR equivalent (left) and standard Quantum circuit symbol (right)',
              },
            },
            {
              question: '2. Design a 2-Bit Magnitude Comparator (Worksheet Part 6 Q19–Q20) comparing two 2-bit unsigned numbers $A = A_1A_0$ and $B = B_1B_0$ for $X\\;(A > B)$, $Y\\;(A = B)$, and $Z\\;(A < B)$.',
              answer: 'Let $E_1 = (A_1 \\odot B_1)$ indicate MSB equality and $E_0 = (A_0 \\odot B_0)$ indicate LSB equality. Compare MSB first; if MSBs tie, compare LSB:',
              mathLabel: '2-Bit Magnitude Comparator Equations',
              math: String.raw`\begin{aligned}
E_1 &= A_1 \odot B_1 = A_1B_1 + A_1'B_1', \qquad E_0 = A_0 \odot B_0 = A_0B_0 + A_0'B_0' \\[6pt]
Y\;(A = B) &= E_1 \cdot E_0 = (A_1 \odot B_1) \cdot (A_0 \odot B_0) \\
X\;(A > B) &= A_1B_1' + E_1 \cdot A_0B_0' \\
Z\;(A < B) &= A_1'B_1 + E_1 \cdot A_0'B_0
\end{aligned}`,
              diagram: {
                id: 'logic-2bit-comparator',
                caption: '2-Bit Magnitude Comparator logic circuit generating Y (A = B), X (A > B), and Z (A < B)',
              },
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: COMPLETE MCQ BANK (ALL 45 UNIQUE MCQS FROM BOTH DRIVE TESTS)
    // =========================================================================
    {
      id: 'c11-logic-mcq-bank',
      title: '7. Complete MCQ Bank (45 Board-Style Questions from Drive Worksheets & Tests)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Part A: Propositional Logic, Laws & Syllogisms (MCQs 1 – 25)',
          qa: [
            {
              question: 'MCQ 1. Which of the following is a proposition?\n(A) Close the door.   (B) $5 + 3 = 8$   (C) How are you?   (D) Please sit down.',
              answer: 'Correct Option: (B) $5 + 3 = 8$.',
            },
            {
              question: 'MCQ 2. A statement that is ALWAYS TRUE regardless of the truth values of its variables is a:\n(A) Contradiction   (B) Tautology   (C) Contingency   (D) Syllogism',
              answer: 'Correct Option: (B) Tautology.',
            },
            {
              question: 'MCQ 3. The proposition $p \\land \\neg p$ is a classic example of a:\n(A) Tautology   (B) Contradiction   (C) Contingency   (D) Equivalence',
              answer: 'Correct Option: (B) Contradiction.',
            },
            {
              question: 'MCQ 4. A compound proposition that is TRUE for some assignments and FALSE for others is a:\n(A) Tautology   (B) Contradiction   (C) Contingency   (D) Equivalence',
              answer: 'Correct Option: (C) Contingency.',
            },
            {
              question: 'MCQ 5. Which of the following is a tautology?\n(A) $p \\land \\neg p$   (B) $p \\lor \\neg p$   (C) $p \\land q$   (D) $p \\Leftrightarrow \\neg p$',
              answer: 'Correct Option: (B) $p \\lor \\neg p$.',
            },
            {
              question: 'MCQ 6. The converse of $p \\Rightarrow q$ is:\n(A) $q \\Rightarrow p$   (B) $\\neg p \\Rightarrow \\neg q$   (C) $\\neg q \\Rightarrow \\neg p$   (D) $p \\land q$',
              answer: 'Correct Option: (A) $q \\Rightarrow p$.',
            },
            {
              question: 'MCQ 7. The inverse of $p \\Rightarrow q$ is:\n(A) $\\neg q \\Rightarrow \\neg p$   (B) $\\neg p \\Rightarrow \\neg q$   (C) $q \\Rightarrow p$   (D) $p \\lor q$',
              answer: 'Correct Option: (B) $\\neg p \\Rightarrow \\neg q$.',
            },
            {
              question: 'MCQ 8. The contrapositive of $p \\Rightarrow q$ is:\n(A) $q \\Rightarrow p$   (B) $\\neg p \\Rightarrow \\neg q$   (C) $\\neg q \\Rightarrow \\neg p$   (D) $p \\Leftrightarrow q$',
              answer: 'Correct Option: (C) $\\neg q \\Rightarrow \\neg p$.',
            },
            {
              question: 'MCQ 9. The logical equivalence of $p \\Rightarrow q$ is:\n(A) $p \\lor \\neg q$   (B) $\\neg p \\lor q$   (C) $\\neg p \\land q$   (D) $p \\land \\neg q$',
              answer: 'Correct Option: (B) $\\neg p \\lor q$.',
            },
            {
              question: 'MCQ 10. "$p$ is implied by $q$" (or $p \\Leftarrow q$) is logically equivalent to:\n(A) $p \\Rightarrow q$   (B) $q \\Rightarrow p$   (C) $p \\Leftrightarrow q$   (D) $p \\land q$',
              answer: 'Correct Option: (B) $q \\Rightarrow p$.',
            },
            {
              question: 'MCQ 11. The biconditional $p \\Leftrightarrow q$ is TRUE when:\n(A) Both are TRUE only   (B) Both are FALSE only   (C) Both have the same truth value   (D) Both have different truth values',
              answer: 'Correct Option: (C) Both have the same truth value.',
            },
            {
              question: 'MCQ 12. Which expression correctly represents $p \\Leftrightarrow q$?\n(A) $(p \\Rightarrow q) \\land (q \\Rightarrow p)$   (B) $(p \\Rightarrow q) \\lor (q \\Rightarrow p)$   (C) $p \\land \\neg q$   (D) $\\neg p \\land \\neg q$',
              answer: 'Correct Option: (A) $(p \\Rightarrow q) \\land (q \\Rightarrow p)$.',
            },
            {
              question: 'MCQ 13. Logical Equivalence $A \\equiv B$ means:\n(A) $A \\Rightarrow B$ is a tautology   (B) $A \\Leftrightarrow B$ is a tautology   (C) $A \\lor B$ is a tautology   (D) They share one truth value',
              answer: 'Correct Option: (B) $A \\Leftrightarrow B$ is a tautology.',
            },
            {
              question: 'MCQ 14. $p \\Rightarrow q$, and $p$, therefore $q$ ($\\therefore q$). This rule of inference is:\n(A) Modus Tollens   (B) Modus Ponens   (C) Disjunctive Syllogism   (D) Involution',
              answer: 'Correct Option: (B) Modus Ponens.',
            },
            {
              question: 'MCQ 15. $p \\Rightarrow q$, and $\\neg q$, therefore $\\neg p$ ($\\therefore \\neg p$). This is:\n(A) Modus Ponens   (B) Hypothetical Syllogism   (C) Modus Tollens   (D) Disjunctive Syllogism',
              answer: 'Correct Option: (C) Modus Tollens.',
            },
            {
              question: 'MCQ 16. $p \\lor q$, and $\\neg p$, therefore $q$ ($\\therefore q$). This represents:\n(A) Disjunctive Syllogism   (B) Modus Ponens   (C) Equivalence   (D) Modus Tollens',
              answer: 'Correct Option: (A) Disjunctive Syllogism.',
            },
            {
              question: 'MCQ 17. $p \\Rightarrow q$ and $q \\Rightarrow r$, therefore $p \\Rightarrow r$. This is:\n(A) Modus Ponens   (B) Hypothetical Syllogism   (C) Contingency   (D) Distributive Law',
              answer: 'Correct Option: (B) Hypothetical Syllogism.',
            },
            {
              question: 'MCQ 18. How many rows are required in a truth table for (i) $4$ variables and (ii) $5$ distinct variables?\n(A) $8$ and $10$   (B) $16$ and $25$   (C) $16$ and $32$   (D) $32$ and $64$',
              answer: 'Correct Option: (C) $2^4 = 16$ and $2^5 = 32$.',
            },
            {
              question: 'MCQ 19. $p \\lor (p \\land q) \\equiv p$ (and $A + AB = A,\\; A(A + B) = A$) illustrates which law?\n(A) Distributive   (B) Absorption   (C) Redundancy   (D) De Morgan’s',
              answer: 'Correct Option: (B) Absorption Law.',
            },
            {
              question: 'MCQ 20. According to De Morgan’s Laws, $\\neg(p \\lor q)$ and $\\neg(p \\land q)$ are respectively:\n(A) $\\neg p \\land \\neg q$ and $\\neg p \\lor \\neg q$   (B) $\\neg p \\lor \\neg q$ and $\\neg p \\land \\neg q$   (C) $p \\land q$ and $p \\lor q$   (D) $\\neg p \\land q$ and $p \\lor \\neg q$',
              answer: 'Correct Option: (A) $\\neg p \\land \\neg q$ and $\\neg p \\lor \\neg q$.',
            },
            {
              question: 'MCQ 21. $(A\')\' = A$ illustrates which Boolean law?\n(A) Involution   (B) Complementary   (C) Commutative   (D) Idempotent',
              answer: 'Correct Option: (A) Involution Law.',
            },
            {
              question: 'MCQ 22. The Domination Laws (Law of $1$ for OR, Law of $0$ for AND) are:\n(A) $A + 1 = 1$ and $A \\cdot 0 = 0$   (B) $A + 0 = A$ and $A \\cdot 1 = A$   (C) $A + A = A$ and $A \\cdot A = A$   (D) $A + A\' = 1$ and $A \\cdot A\' = 0$',
              answer: 'Correct Option: (A) $A + 1 = 1$ and $A \\cdot 0 = 0$.',
            },
            {
              question: 'MCQ 23. Which law states $A \\cdot A = A$ and $A + A = A$?\n(A) Identity   (B) Idempotent   (C) Complement   (D) Annulment',
              answer: 'Correct Option: (B) Idempotent Law.',
            },
            {
              question: 'MCQ 24. $A + 0 = A$ and $A \\cdot 1 = A$ represent the:\n(A) Identity Law   (B) Complementary Law   (C) Idempotent Law   (D) Absorption Law',
              answer: 'Correct Option: (A) Identity Law.',
            },
            {
              question: 'MCQ 25. $A + A\' = 1$ and $A \\cdot A\' = 0$ correspond to the:\n(A) Identity Law   (B) Complementary Law   (C) Law of $0$   (D) Involution Law',
              answer: 'Correct Option: (B) Complementary Law.',
            },
          ],
        },
        {
          heading: 'Part B: Boolean Simplification, Logic Gates & Circuits (MCQs 26 – 45)',
          qa: [
            {
              question: 'MCQ 26. The Boolean expression $A + A\'B$ simplifies to:\n(A) $A$   (B) $B$   (C) $A + B$   (D) $A\' + B$',
              answer: 'Correct Option: (C) $A + B$ (Redundancy / Elimination Law).',
            },
            {
              question: 'MCQ 27. $A \\cdot (B + C) = (A \\cdot B) + (A \\cdot C)$ demonstrates the:\n(A) Associative Law   (B) Commutative Law   (C) Distributive Law   (D) Redundancy Law',
              answer: 'Correct Option: (C) Distributive Law.',
            },
            {
              question: 'MCQ 28. $A + (B + C) = (A + B) + C$ demonstrates the:\n(A) Commutative Law   (B) Associative Law   (C) Absorption Law   (D) Involution Law',
              answer: 'Correct Option: (B) Associative Law.',
            },
            {
              question: 'MCQ 29. $A + B = B + A$ demonstrates the:\n(A) Commutative Law   (B) Associative Law   (C) Distributive Law   (D) Involution Law',
              answer: 'Correct Option: (A) Commutative Law.',
            },
            {
              question: 'MCQ 30. Simplify $A \\cdot (A + B)$ and $A + AB$:\n(A) $B$ and $A + B$   (B) $A$ and $A$   (C) $A + B$ and $B$   (D) $AB$ and $1$',
              answer: 'Correct Option: (B) $A$ and $A$ (both by Absorption Law).',
            },
            {
              question: 'MCQ 31. If $p = 1$ and $q = 0$, what is the output of XOR ($p \\oplus q$)?\n(A) $0$   (B) $1$   (C) Undefined   (D) $2$',
              answer: 'Correct Option: (B) $1$.',
            },
            {
              question: 'MCQ 32. An XNOR gate ($A \\odot B$) produces output $1$ when:\n(A) Both inputs are different   (B) Both inputs are equal   (C) Both inputs are $0$ only   (D) Exactly one input is $1$',
              answer: 'Correct Option: (B) Both inputs are equal.',
            },
            {
              question: 'MCQ 33. Which logic gate produces output $1$ ONLY when an ODD number of its inputs are $1$?\n(A) AND   (B) OR   (C) XOR   (D) XNOR',
              answer: 'Correct Option: (C) XOR.',
            },
            {
              question: 'MCQ 34. What is the output of a NAND gate ($\\overline{A \\cdot B}$) when both inputs are $1$?\n(A) $0$   (B) $1$   (C) $10$   (D) Undefined',
              answer: 'Correct Option: (A) $0$.',
            },
            {
              question: 'MCQ 35. What is the output of a NOR gate ($\\overline{A + B}$) when both inputs are $0$?\n(A) $0$   (B) $1$   (C) Undefined   (D) Depends on clock',
              answer: 'Correct Option: (B) $1$.',
            },
            {
              question: 'MCQ 36. Which pair contains BOTH universal gates?\n(A) AND and OR   (B) NAND and NOR   (C) XOR and XNOR   (D) AND and NOT',
              answer: 'Correct Option: (B) NAND and NOR.',
            },
            {
              question: 'MCQ 37. A NOT gate can be constructed using a single NAND gate by:\n(A) Connecting both inputs to $A$   (B) Connecting one input to $0$   (C) Connecting both inputs to $0$   (D) Not possible',
              answer: 'Correct Option: (A) Connecting both inputs to $A$ ($\\overline{A \\cdot A} = A\'$). Note: Connecting one input to $1$ also gives $\\overline{A \\cdot 1} = A\'$, though tying both inputs to $A$ is the standard universal-gate construction.',
            },
            {
              question: 'MCQ 38. How many NAND gates are needed to produce the AND operation ($A \\cdot B$)?\n(A) One NAND gate   (B) Two NAND gates   (C) Three NAND gates   (D) Four NAND gates',
              answer: 'Correct Option: (B) Two NAND gates (NAND followed by NOT-NAND).',
            },
            {
              question: 'MCQ 39. How many NAND gates are needed to implement the OR operation ($A + B$)?\n(A) One   (B) Two   (C) Three   (D) Four',
              answer: 'Correct Option: (C) Three NAND gates (invert both inputs, then NAND).',
            },
            {
              question: 'MCQ 40. A digital logic circuit consists of an AND gate followed by a NOT gate. Its Boolean output is:\n(A) $A + B$   (B) $AB$   (C) $(AB)\'$   (D) $A\'B\'$',
              answer: 'Correct Option: (C) $(AB)\' = \\overline{A \\cdot B}$ (a NAND gate).',
            },
            {
              question: 'MCQ 41. If $Y = (A + B) \\cdot C$, which basic gates implement the circuit directly?\n(A) One OR and one AND   (B) One AND and one NOT   (C) Two OR gates   (D) One NAND gate only',
              answer: 'Correct Option: (A) One OR and one AND.',
            },
            {
              question: 'MCQ 42. If $A = 1,\\; B = 0$, and $C = 1$, what is the output of $Y = (A \\oplus B)\' + C$?\n(A) $0$   (B) $1$   (C) Undefined   (D) $2$',
              answer: 'Correct Option: (B) $1$. Since $1 \\oplus 0 = 1$, $(1)\' + 1 = 0 + 1 = 1$.',
            },
            {
              question: 'MCQ 43. A Full Adder takes how many inputs and produces how many outputs?\n(A) $2$ inputs, $2$ outputs   (B) $3$ inputs, $2$ outputs   (C) $2$ inputs, $1$ output   (D) $3$ inputs, $1$ output',
              answer: 'Correct Option: (B) $3$ inputs ($A, B, C_{\\text{in}}$), $2$ outputs ($S, C_{\\text{out}}$).',
            },
            {
              question: 'MCQ 44. How many Half Adders and OR gates are needed to build one Full Adder?\n(A) $1$ Half Adder $+$ $1$ OR gate   (B) $2$ Half Adders $+$ $1$ OR gate   (C) $2$ Half Adders $+$ $1$ AND gate   (D) $3$ Half Adders',
              answer: 'Correct Option: (B) $2$ Half Adders $+$ $1$ OR gate.',
            },
            {
              question: 'MCQ 45. What is the minimum number of NAND gates required to build a complete Half Adder (producing both Sum and Carry)?\n(A) $3$   (B) $4$   (C) $5$   (D) $6$',
              answer: 'Correct Option: (C) $5$ NAND gates.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 8: APPLIED REAL-WORLD DESIGN BANK (10 SCENARIOS + 20 CIRCUITS)
    // =========================================================================
    {
      id: 'c11-logic-applied-design-bank',
      title: '8. Applied Design Bank (10 ISC Real-World Scenarios + 20 Combinational Problems)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Part A: All 10 ISC 10-Mark Real-World Scenarios (SOP + Algebraic Reduction + NAND-Only)',
          paragraphs: [
            'From your Boolean Algebra Practice Set — each scenario defines $4$ binary inputs ($2^4 = 16$-row truth table). Write the SOP expression, reduce it algebraically, and draw the 2-level NAND-only circuit (assuming inputs and their complements are available).',
          ],
          bullets: [
            'Q1 — Bank Housing Loan $X(S,C,G,L)$: (1) Salaried & Credit $> 750$, OR (2) Not salaried, Guarantor & Loans cleared, OR (3) Credit $> 750$ & Loans cleared (even without guarantor).',
            'Q2 — Greenhouse Irrigation $X(M,T,H,R)$: (1) Low moisture & No rain, OR (2) Temp $> 30$, Humidity not high & No rain, OR (3) Low moisture, Temp $> 30$ & High humidity.',
            'Q3 — University Scholarship $X(A,F,S,D)$: (1) Academics $> 90\\%$ & Clean discipline, OR (2) Low family income, State sports & Clean discipline, OR (3) Academics $> 90\\%$ & Low family income (even without sports).',
            'Q4 — Nuclear Cooling Pump $X(T,P,C,M)$: (1) High core temp & Coolant not normal, OR (2) High pressure & Coolant not normal, OR (3) Manual override with either High temp or High pressure.',
            'Q5 — Autonomous Emergency Brake $X(O,S,P,B)$: (1) Obstacle & Speed $> 40$, OR (2) Pedestrian & No manual brake, OR (3) Obstacle, Pedestrian & Manual brake.',
            'Q6 — Airport Runway Clearance $X(W,R,F,E)$: (1) Clear weather, Free runway & Radar ON, OR (2) Bad weather, Free runway & Low fuel, OR (3) Free runway, Low fuel & Radar ON.',
            'Q7 — Hospital ICU Critical Alert $X(H,O,B,N)$: (1) Abnormal heart rate & Low $\\text{O}_2$, OR (2) Normal heart rate, Low $\\text{O}_2$ & Critical BP, OR (3) Critical BP & Nurse button.',
            'Q8 — Cloud Server Auto-Scaling $X(C,M,T,B)$: (1) High CPU & No backup, OR (2) High memory & Surging traffic, OR (3) High CPU, Surging traffic & Backup running.',
            'Q9 — Smart Factory Conveyor Halt $X(J,V,T,S)$: (1) Jam & Light curtain breached, OR (2) High vibration & High temp, OR (3) Jam & High temp (even without high vibration).',
            'Q10 — High-Security Data Vault $X(R,B,P,A)$: (1) Retina, PIN & No alarm, OR (2) Biometric, PIN & No alarm, OR (3) Retina, Biometric & No alarm.',
          ],
          qa: [
            {
              question: 'Show Verified Initial SOP & Minimal Reduced Expressions for All 10 Scenarios (Q1 – Q10)',
              answer: 'For every reduced 2-level SOP form $X = T_1 + T_2 + T_3 = \\overline{\\overline{T_1} \\cdot \\overline{T_2} \\cdot \\overline{T_3}}$, feed each product term into a NAND gate and connect all those NAND outputs into one final NAND gate:',
              mathLabel: 'Minimal Reduced Expressions for Scenarios Q1 – Q10',
              math: String.raw`\begin{aligned}
\text{Q1 (Bank Loan):} &\quad X = SC + S'GL + CL && [\text{Already minimal}] \\
\text{Q2 (Greenhouse):} &\quad X = MR' + TH'R' + MTH && [\text{Already minimal}] \\
\text{Q3 (Scholarship):} &\quad X = AD + FSD + AF && [\text{Already minimal}] \\
\text{Q4 (Nuclear Pump):} &\quad X = TC' + PC' + M(T + P) = (T + P)(C' + M) && [\text{Factored}] \\
\text{Q5 (Auto Brake):} &\quad X = OS + PB' + OPB = OS + PB' + OP && [\text{Elimination Law}] \\
\text{Q6 (Airport Runway):} &\quad X = WRE + W'RF + RFE = WRE + W'RF && [\text{Consensus Theorem}] \\
\text{Q7 (Hospital ICU):} &\quad X = HO + H'OB + BN = HO + OB + BN && [\text{Elimination Law}] \\
\text{Q8 (Cloud Cluster):} &\quad X = CB' + MT + CTB = CB' + CT + MT && [\text{Elimination Law}] \\
\text{Q9 (Conveyor Halt):} &\quad X = JS + VT + JT && [\text{Already minimal}] \\
\text{Q10 (Data Vault):} &\quad X = RPA' + BPA' + RBA' = A'(RP + BP + RB) && [\text{Factoring } A']
\end{aligned}`,
            },
          ],
        },
        {
          heading: 'Part B: All 20 Applied Combinational Logic Problems (Digital Logic Worksheet Parts 4–6)',
          table: {
            headers: ['# & Circuit Name', 'Condition (Output $= 1$)', 'Simplified Boolean Expression'],
            rows: [
              ['1. Half Subtractor', '1-bit $A - B$', '$D = A \\oplus B,\\quad B_{\\text{out}} = A\'B$'],
              ['2. Full Subtractor', '1-bit $A - B - B_{\\text{in}}$', '$D = A \\oplus B \\oplus B_{\\text{in}},\\quad B_{\\text{out}} = A\'B + A\'B_{\\text{in}} + BB_{\\text{in}}$'],
              ['3. 1-Bit Equality Detector', '$A$ and $B$ are equal', '$Y = A \\odot B = AB + A\'B\'$'],
              ['4. 1-Bit Inequality Detector', '$A$ and $B$ are different', '$Y = A \\oplus B = A\'B + AB\'$'],
              ['5. Three-Input AND', 'All $3$ inputs are $1$', '$Y = A \\cdot B \\cdot C$'],
              ['6. Three-Input OR', 'At least one input is $1$', '$Y = A + B + C$'],
              ['7. Exactly-One Detector', 'Exactly one of $A, B, C$ is $1$', '$Y = A\'B\'C + A\'BC\' + AB\'C\'$'],
              ['8. Exactly-Two Detector (Q15 & Test Q11)', 'Exactly two of $A, B, C$ are $1$', '$Y = AB\'C + A\'BC + ABC\'$ (cannot reduce further in SOP)'],
              ['9. All-Different Detector (Trick!)', 'All three binary inputs $A, B, C$ different', '$Y = 0$ (IMPOSSIBLE! Only $2$ binary values exist — Pigeonhole Principle)'],
              ['10. Majority Circuit (Q14 Safety)', 'At least two of $A, B, C$ are $1$', '$Y = AB + BC + AC$'],
              ['11. Minority Circuit', 'Fewer than two of $A, B, C$ are $1$', '$Y = A\'B\' + B\'C\' + A\'C\'$ (complement of Majority)'],
              ['12. Odd Number Detector (3-bit Odd Parity)', 'Number of $1$s among $A, B, C$ is odd', '$Y = A \\oplus B \\oplus C$'],
              ['13. Even Number Detector (3-bit Even Parity)', 'Number of $1$s among $A, B, C$ is even', '$Y = \\overline{A \\oplus B \\oplus C}$'],
              ['16. Security System', 'Armed ($C=1$) AND (Door $A=1$ OR Window $B=1$)', '$\\text{Alarm} = C \\cdot (A + B) = AC + BC$'],
              ['17. Invalid Code Detector', '3-bit $ABC$ invalid (valid: $0,1,2,4,6,7 \\to$ invalid: $3,5$)', '$Y = A\'BC + AB\'C = C \\cdot (A \\oplus B)$'],
              ['18. 4-Bit Even Parity Detector', 'Number of $1$s among $A, B, C, D$ is even', '$Y = \\overline{A \\oplus B \\oplus C \\oplus D}$'],
              ['19 & 20. 2-Bit Magnitude Comparator', 'Compare $A_1A_0$ vs $B_1B_0$ ($E_1 = A_1 \\odot B_1,\\; E_0 = A_0 \\odot B_0$)', '$X = A_1B_1\' + E_1A_0B_0\' \\mid Y = E_1E_0 \\mid Z = A_1\'B_1 + E_1A_0\'B_0$'],
            ],
          },
          diagram: {
            id: 'logic-factory-alarm',
            caption: 'Factory Alarm System (Test Q38): NOT + AND + OR implementation of A = T · P\' + E',
          },
          callout: {
            type: 'tip',
            title: 'Factory Alarm System (Test Q38)',
            text: 'Triggers if Temperature is high ($T=1$) AND Pressure is low ($P=0$), OR Emergency switch is pressed ($E=1$) $\\implies$ Boolean expression: $A = T \\cdot P\' + E$ ($1$ NOT gate on $P$, $1$ AND gate for $T \\cdot P\'$, $1$ OR gate with $E$).',
          },
        },
      ],
    },
  ],
};