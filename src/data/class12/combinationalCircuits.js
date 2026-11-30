export const combinationalCircuitsTopic = {
  id: 'c12-combinational-circuits',
  title: 'Combinational Logic Hardware (Encoders, Decoders & Multiplexers)',
  seo: {
    slug: 'isc-class-12-combinational-logic-encoders-decoders-multiplexers',
    title: 'Encoders, Decoders, Multiplexers (MUX) & Universal Gates | ISC Class 12 CS',
    h1: 'Combinational Logic Hardware: Encoders, Decoders, Multiplexers & Universal Gates — ISC Class 12',
    description:
      'Complete ISC Class 12 Computer Science notes on 4x2 and 8x3 Octal-to-Binary Encoders, 2x4 and 3x8 Decoders, 4:1 and 8:1 Multiplexers (MUX), XOR/XNOR via NAND/NOR gates, and solved ISC Board questions (2017–2024).',
    keywords: [
      'ISC Class 12 Computer Science',
      'Octal to Binary Encoder 8x3',
      '3 to 8 Decoder circuit truth table',
      '4 to 1 and 8 to 1 Multiplexer MUX',
      'XOR gate using NOR gates ISC',
      'Encoder vs Decoder vs Multiplexer',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: COMBINATIONAL CIRCUITS & BINARY ENCODERS (4x2 & 8x3 OCTAL)
    // =========================================================================
    {
      id: 'c12-comb-encoders',
      title: '1. Combinational Circuits & Binary Encoders (4×2 & Octal-to-Binary 8×3)',
      readTime: '11 min read',
      seo: {
        slug: 'isc-class-12-binary-encoders-4x2-octal-to-binary-8x3',
        title: 'Binary Encoders (4×2 & 8×3 Octal-to-Binary) | ISC Class 12 CS Notes',
        h1: 'Combinational Logic Circuits & Binary Encoders (4×2 and 8×3 Octal-to-Binary)',
        description:
          'Learn how 4×2 and 8×3 Octal-to-Binary Encoders work with truth tables, Boolean OR equations, SVG circuit diagrams, and ISC 2020 Board exam answers.',
        keywords: ['Octal to Binary Encoder', '8x3 Encoder ISC', '4x2 Encoder truth table', 'Combinational Circuits'],
      },
      blocks: [
        {
          heading: 'What Is a Combinational Logic Circuit?',
          paragraphs: [
            'A Combinational Logic Circuit is a digital circuit whose output at any instant depends ONLY on the present combination of its input signals — it has NO memory elements (flip-flops) and no feedback loops.',
            'In ISC Class 12 Computer Hardware, the five flagship combinational building blocks are Half Adders, Full Adders, Encoders, Decoders, and Multiplexers (MUX).',
          ],
          bullets: [
            'Encoder: Converts human-readable active input lines (such as decimal/octal keys on a keypad) into compact binary code. Has at most $2^n$ input lines and $n$ output lines ($2^n \\times n$).',
            'Active-Input Assumption: In a standard binary encoder, ONLY ONE input line is active ($1$) at any given time, while all other input lines remain $0$.',
            'Core Gate Used: An Encoder is constructed purely using OR gates!',
          ],
        },
        {
          heading: '1. 4-to-2 Binary Encoder ($4 \\times 2$ Encoder)',
          paragraphs: [
            'A $4 \\times 2$ Encoder accepts $4$ input lines ($D_0, D_1, D_2, D_3$) and produces a $2$-bit binary output ($X, Y$) identifying which input line is HIGH ($1$).',
          ],
          diagram: {
            id: 'comb-encoder-4to2',
            caption: '4×2 Binary Encoder block symbol (left) and 2-OR-gate internal logic circuit (right)',
          },
          table: {
            headers: ['$D_0$', '$D_1$', '$D_2$', '$D_3$', '$X$ (MSB)', '$Y$ (LSB)'],
            rows: [
              ['$1$', '$0$', '$0$', '$0$', '$0$', '$0$'],
              ['$0$', '$1$', '$0$', '$0$', '$0$', '$1$'],
              ['$0$', '$0$', '$1$', '$0$', '$1$', '$0$'],
              ['$0$', '$0$', '$0$', '$1$', '$1$', '$1$'],
            ],
          },
          mathBlocks: [
            {
              label: '4×2 Encoder Output Boolean Equations',
              latex: String.raw`X = D_2 + D_3, \qquad Y = D_1 + D_3`,
            },
          ],
        },
        {
          heading: '2. Octal-to-Binary Encoder ($8 \\times 3$ Encoder — ISC 2020 Q5(a) Board Classic)',
          paragraphs: [
            'An Octal-to-Binary ($8 \\times 3$) Encoder accepts $8$ input lines ($D_0$ through $D_7$, representing octal digits $0$ to $7$) and generates the corresponding $3$-bit binary code ($X, Y, Z$) using $3$ four-input OR gates.',
          ],
          diagram: {
            id: 'comb-encoder-8to3',
            caption: '8×3 Octal-to-Binary Encoder circuit built with three 4-input OR gates (notice D₀ is unconnected)',
          },
          table: {
            headers: ['Active Octal Input', '$D_0$', '$D_1$', '$D_2$', '$D_3$', '$D_4$', '$D_5$', '$D_6$', '$D_7$', '$X\\;(2^2)$', '$Y\\;(2^1)$', '$Z\\;(2^0)$'],
            rows: [
              ['Octal $0$ ($D_0$)', '$1$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$'],
              ['Octal $1$ ($D_1$)', '$0$', '$1$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$1$'],
              ['Octal $2$ ($D_2$)', '$0$', '$0$', '$1$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$1$', '$0$'],
              ['Octal $3$ ($D_3$)', '$0$', '$0$', '$0$', '$1$', '$0$', '$0$', '$0$', '$0$', '$0$', '$1$', '$1$'],
              ['Octal $4$ ($D_4$)', '$0$', '$0$', '$0$', '$0$', '$1$', '$0$', '$0$', '$0$', '$1$', '$0$', '$0$'],
              ['Octal $5$ ($D_5$)', '$0$', '$0$', '$0$', '$0$', '$0$', '$1$', '$0$', '$0$', '$1$', '$0$', '$1$'],
              ['Octal $6$ ($D_6$)', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$1$', '$0$', '$1$', '$1$', '$0$'],
              ['Octal $7$ ($D_7$)', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$1$', '$1$', '$1$', '$1$'],
            ],
          },
          mathBlocks: [
            {
              label: 'Octal-to-Binary (8×3) Encoder Output Equations',
              latex: String.raw`\begin{aligned}
X\;(\text{MSB}) &= D_4 + D_5 + D_6 + D_7 \\[3pt]
Y\;(\text{Mid}) &= D_2 + D_3 + D_6 + D_7 \\[3pt]
Z\;(\text{LSB}) &= D_1 + D_3 + D_5 + D_7
\end{aligned}`,
            },
          ],
          callout: {
            type: 'tip',
            title: 'How to Explain Working in the ISC Exam (e.g., When Digit 5 Is Pressed)',
            text: 'Suppose key $5$ is pressed: input line $D_5 = 1$ while all other lines ($D_0$–$D_4, D_6, D_7$) are $0$. Because $D_5$ is wired ONLY into OR gate $X$ and OR gate $Z$, we get $X = 1$, $Y = 0$, and $Z = 1$ $\\implies (101)_2 = 5_8$! Also note why $D_0$ is left unconnected: when $D_0 = 1$ and all other inputs are $0$, all three OR gates naturally output $000_2$.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: BINARY DECODERS (2x4, 3x8) & BOOLEAN REALIZATION
    // =========================================================================
    {
      id: 'c12-comb-decoders',
      title: '2. Binary Decoders (2×4 & 3×8 Binary-to-Octal) & Realizing Functions With Decoders',
      readTime: '12 min read',
      seo: {
        slug: 'isc-class-12-binary-decoders-2x4-3x8-boolean-function-implementation',
        title: 'Binary Decoders (2×4 & 3×8) & Implementing Boolean Functions | ISC Class 12',
        h1: 'Binary Decoders (2×4 and 3×8) & Implementing SOP Functions Using Decoders',
        description:
          'Detailed ISC Class 12 study material on 2×4 and 3×8 Binary-to-Octal Decoders, truth tables, SVG gate diagrams, minterm generation, and ISC 2019 Q5(a) solutions.',
        keywords: ['3 to 8 Decoder ISC 2019', '2 to 4 Decoder circuit', 'Decoder minterm generator', 'Binary to Octal Decoder'],
      },
      blocks: [
        {
          heading: 'What Is a Binary Decoder?',
          paragraphs: [
            'A Decoder performs the EXACT REVERSE operation of an Encoder: it takes an $n$-bit coded binary input and activates (sets to $1$) ONLY ONE unique output line out of at most $2^n$ output lines ($n \\times 2^n$).',
            'Every output line $D_i$ of an active-high $n \\times 2^n$ Decoder generates the exact $i$-th Minterm $m_i$ of the $n$ input variables — constructed using $n$ NOT gates and $2^n$ AND gates.',
          ],
          bullets: [
            'Real-World Applications: CPU instruction opcode decoding, RAM memory address selection (chip select), and driving 7-segment LED displays.',
          ],
        },
        {
          heading: '1. 2-to-4 Active-High Binary Decoder ($2 \\times 4$ Decoder)',
          diagram: {
            id: 'comb-decoder-2to4',
            caption: '2×4 Active-High Binary Decoder using 2 NOT gates and 4 two-input AND gates',
          },
          table: {
            headers: ['$A$', '$B$', '$D_0 = A\'B\'$', '$D_1 = A\'B$', '$D_2 = AB\'$', '$D_3 = AB$'],
            rows: [
              ['$0$', '$0$', '$\\mathbf{1}$', '$0$', '$0$', '$0$'],
              ['$0$', '$1$', '$0$', '$\\mathbf{1}$', '$0$', '$0$'],
              ['$1$', '$0$', '$0$', '$0$', '$\\mathbf{1}$', '$0$'],
              ['$1$', '$1$', '$0$', '$0$', '$0$', '$\\mathbf{1}$'],
            ],
          },
        },
        {
          heading: '2. 3-to-8 Binary-to-Octal Decoder ($3 \\times 8$ Decoder — ISC 2019 Q5(a) Classic)',
          paragraphs: [
            'A $3 \\times 8$ Decoder accepts a $3$-bit binary input $(A, B, C)$ and activates exactly one of $8$ output lines ($D_0$ to $D_7$), using $3$ NOT gates and $8$ three-input AND gates.',
          ],
          diagram: {
            id: 'comb-decoder-3to8',
            caption: '3×8 Binary-to-Octal Decoder circuit showing all 3 complemented rail pairs and 8 minterm AND gates',
          },
          table: {
            headers: ['$A$', '$B$', '$C$', '$D_0$', '$D_1$', '$D_2$', '$D_3$', '$D_4$', '$D_5$', '$D_6$', '$D_7$', 'Active Minterm'],
            rows: [
              ['$0$', '$0$', '$0$', '$\\mathbf{1}$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$D_0 = A\'B\'C\' = m_0$'],
              ['$0$', '$0$', '$1$', '$0$', '$\\mathbf{1}$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$D_1 = A\'B\'C = m_1$'],
              ['$0$', '$1$', '$0$', '$0$', '$0$', '$\\mathbf{1}$', '$0$', '$0$', '$0$', '$0$', '$0$', '$D_2 = A\'BC\' = m_2$'],
              ['$0$', '$1$', '$1$', '$0$', '$0$', '$0$', '$\\mathbf{1}$', '$0$', '$0$', '$0$', '$0$', '$D_3 = A\'BC = m_3$'],
              ['$1$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$\\mathbf{1}$', '$0$', '$0$', '$0$', '$D_4 = AB\'C\' = m_4$'],
              ['$1$', '$0$', '$1$', '$0$', '$0$', '$0$', '$0$', '$0$', '$\\mathbf{1}$', '$0$', '$0$', '$D_5 = AB\'C = m_5$'],
              ['$1$', '$1$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$\\mathbf{1}$', '$0$', '$D_6 = ABC\' = m_6$'],
              ['$1$', '$1$', '$1$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$0$', '$\\mathbf{1}$', '$D_7 = ABC = m_7$'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'How to Explain 3×8 Decoder Working in the ISC Exam',
            text: 'When a $3$-bit binary input such as $(A, B, C) = (1, 0, 1)_2 = 5_{10}$ is applied, the NOT gates produce $A\' = 0,\\; B\' = 1,\\; C\' = 0$. Consequently, ONLY AND gate $D_5 = A \\cdot B\' \\cdot C$ receives $(1, 1, 1)$ and outputs $1$, while all other $7$ AND gates receive at least one $0$ and remain $0$.',
          },
        },
        {
          heading: '3. Implementing Any Boolean Function Using a Decoder + External OR Gate',
          paragraphs: [
            'Because a $3 \\times 8$ Decoder natively produces ALL $8$ canonical minterms ($m_0$ through $m_7$), you can implement ANY $3$-variable canonical SOP function $F(A, B, C) = \\sum(m_i)$ simply by connecting the matching decoder outputs into a single external OR gate!',
          ],
          mathBlocks: [
            {
              label: 'Example 1: Implementing a Full Adder Using ONE 3×8 Decoder + TWO OR Gates',
              latex: String.raw`\begin{aligned}
S(A, B, C_{\text{in}}) &= \sum(1, 2, 4, 7) \implies \text{OR gate connected to } (D_1,\; D_2,\; D_4,\; D_7) \\[6pt]
C_{\text{out}}(A, B, C_{\text{in}}) &= \sum(3, 5, 6, 7) \implies \text{OR gate connected to } (D_3,\; D_5,\; D_6,\; D_7)
\end{aligned}`,
            },
            {
              label: 'Example 2 (Drive Test Q14): Implementing F(A, B, C) = A\'B\'C + A\'BC\' + ABC\'',
              latex: String.raw`F(A, B, C) = m_1 + m_2 + m_6 = \sum(1, 2, 6) \implies \text{Feed } (D_1,\; D_2,\; D_6) \text{ into one 3-input OR gate!}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: MULTIPLEXERS (4:1 MUX, 8:1 MUX & BOOLEAN IMPLEMENTATION)
    // =========================================================================
    {
      id: 'c12-comb-multiplexers',
      title: '3. Multiplexers (Data Selectors): 4:1 MUX, 8:1 MUX & Implementing Functions via MUX',
      readTime: '13 min read',
      seo: {
        slug: 'isc-class-12-multiplexers-4-to-1-8-to-1-mux-boolean-implementation',
        title: 'Multiplexers (4:1 MUX & 8:1 MUX) Circuit, Truth Table & Uses | ISC Class 12',
        h1: 'Multiplexers (Data Selectors): 4:1 MUX, 8:1 MUX & Universal Function Implementation',
        description:
          'Complete ISC Class 12 guide to 4:1 and 8:1 Multiplexers (MUX) with SVG symbols and gate diagrams, select line equations, ISC 2017 Q6(a), and Boolean implementation using MUX.',
        keywords: ['4:1 Multiplexer', '8:1 Multiplexer ISC 2017', 'MUX select lines', 'Data selector circuit'],
      },
      blocks: [
        {
          heading: 'What Is a Multiplexer (MUX / Data Selector)?',
          paragraphs: [
            'A Multiplexer (MUX), also called a Data Selector, is a combinational circuit that selects ONE out of $2^n$ input data lines ($I_0, I_1, \\dots, I_{2^n - 1}$) and routes it to a SINGLE common output line ($Y$), controlled by $n$ Select (Control) Lines ($S_{n-1}, \\dots, S_1, S_0$).',
            'Role of Select Lines: The $n$-bit binary number placed on the select lines acts like an address/switch — if the select lines hold decimal value $k$, ONLY data input $I_k$ is forwarded to output $Y$.',
          ],
          bullets: [
            'Standard Sizes: $2:1$ MUX ($1$ select line), $4:1$ MUX ($2$ select lines), $8:1$ MUX ($3$ select lines), $16:1$ MUX ($4$ select lines).',
            'Real-World Applications: Sharing a single communication channel across multiple signals (time-division multiplexing), parallel-to-serial data conversion, CPU ALU input routing, and implementing arbitrary Boolean logic functions without extra gates.',
          ],
        },
        {
          heading: '1. 4:1 Multiplexer ($4$ Data Inputs, $2$ Select Lines, $1$ Output)',
          diagram: {
            id: 'comb-mux-4to1',
            caption: '4:1 Multiplexer block symbol (left) and complete gate-level implementation using 2 NOTs, 4 three-input ANDs, and 1 OR gate (right)',
          },
          table: {
            headers: ['Select $S_1$', 'Select $S_0$', 'Selected Output $Y$', 'Active Product Term'],
            rows: [
              ['$0$', '$0$', '$I_0$', '$S_1\' S_0\' I_0$'],
              ['$0$', '$1$', '$I_1$', '$S_1\' S_0 I_1$'],
              ['$1$', '$0$', '$I_2$', '$S_1 S_0\' I_2$'],
              ['$1$', '$1$', '$I_3$', '$S_1 S_0 I_3$'],
            ],
          },
          mathBlocks: [
            {
              label: '4:1 Multiplexer Output Boolean Equation',
              latex: String.raw`Y = S_1' S_0' I_0 + S_1' S_0 I_1 + S_1 S_0' I_2 + S_1 S_0 I_3`,
            },
          ],
        },
        {
          heading: '2. 8:1 Multiplexer ($8$ Data Inputs, $3$ Select Lines — ISC 2017 Q6(a) Classic)',
          paragraphs: [
            'An $8:1$ Multiplexer selects one of $8$ data lines ($I_0$ through $I_7$) onto a single output line $Y$ using $3$ select lines ($S_2, S_1, S_0$), constructed from $3$ NOT gates, $8$ four-input AND gates, and $1$ eight-input OR gate.',
          ],
          diagram: {
            id: 'comb-mux-8to1',
            caption: '8:1 Multiplexer block symbol (left) and full gate-level circuit (right — ISC 2017 Q6a)',
          },
          table: {
            headers: ['$S_2$', '$S_1$', '$S_0$', 'Output $Y$', '$S_2$', '$S_1$', '$S_0$', 'Output $Y$'],
            rows: [
              ['$0$', '$0$', '$0$', '$I_0$', '$1$', '$0$', '$0$', '$I_4$'],
              ['$0$', '$0$', '$1$', '$I_1$', '$1$', '$0$', '$1$', '$I_5$'],
              ['$0$', '$1$', '$0$', '$I_2$', '$1$', '$1$', '$0$', '$I_6$'],
              ['$0$', '$1$', '$1$', '$I_3$', '$1$', '$1$', '$1$', '$I_7$'],
            ],
          },
          mathBlocks: [
            {
              label: '8:1 Multiplexer Output Boolean Equation',
              latex: String.raw`\begin{aligned}
Y &= S_2'S_1'S_0'I_0 + S_2'S_1'S_0I_1 + S_2'S_1S_0'I_2 + S_2'S_1S_0I_3 \\
  &\quad + S_2S_1'S_0'I_4 + S_2S_1'S_0I_5 + S_2S_1S_0'I_6 + S_2S_1S_0I_7
\end{aligned}`,
            },
          ],
        },
        {
          heading: '3. Implementing a $3$-Variable Boolean Function Using a $4:1$ MUX (Smart Technique!)',
          paragraphs: [
            'A $2^n : 1$ MUX can implement ANY $(n+1)$-variable Boolean function! Connect the first $n$ variables to the select lines, and express each data input $I_k$ in terms of the remaining variable ($0, 1, C,$ or $C\'$).',
          ],
          mathBlocks: [
            {
              label: 'Worked Example: Implement F(A, B, C) = Σ(1, 2, 6, 7) Using a 4:1 MUX (Select: S₁ = A, S₀ = B)',
              latex: String.raw`\begin{array}{c|cc|c}
\text{Select } (A, B) & C = 0 & C = 1 & \text{Connect Data Pin } I_k \\ \hline
00 \;(I_0) & m_0 = 0 & m_1 = 1 & I_0 = C \\
01 \;(I_1) & m_2 = 1 & m_3 = 0 & I_1 = C' \\
10 \;(I_2) & m_4 = 0 & m_5 = 0 & I_2 = 0 \\
11 \;(I_3) & m_6 = 1 & m_7 = 1 & I_3 = 1
\end{array}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: MASTER COMPARISONS (ENCODER VS DECODER VS MULTIPLEXER)
    // =========================================================================
    {
      id: 'c12-comb-comparisons',
      title: '4. High-Frequency ISC Comparisons: Encoder vs Decoder vs Multiplexer',
      readTime: '7 min read',
      seo: {
        slug: 'isc-class-12-difference-encoder-decoder-multiplexer',
        title: 'Difference Between Encoder, Decoder & Multiplexer (MUX) | ISC Class 12 CS',
        h1: 'Master Comparison: Encoder vs Decoder vs Multiplexer (ISC Board Exam Answers)',
        description:
          'Side-by-side ISC exam-ready comparison tables contrasting Encoder, Decoder, and Multiplexer on inputs, outputs, select lines, logic gates, and applications.',
        keywords: ['Encoder vs Decoder', 'Decoder vs Multiplexer', 'Encoder vs Multiplexer', 'ISC 2 mark comparison'],
      },
      blocks: [
        {
          heading: 'All-in-One Master Comparison Table (Covers ISC 2017, 2019, 2020 & Mock Papers)',
          paragraphs: [
            'ISC Section A and Part I Question 2 frequently ask you to differentiate between any two of **Encoder**, **Decoder**, and **Multiplexer**. Memorize this compact 6-row table to score full marks on any pairing:',
          ],
          table: {
            headers: ['Basis of Difference', 'Encoder ($2^n \\times n$)', 'Decoder ($n \\times 2^n$)', 'Multiplexer / MUX ($2^n : 1$)'],
            rows: [
              ['Primary Function', 'Converts an active input signal (e.g., octal/decimal key) into an $n$-bit binary code.', 'Converts an $n$-bit coded binary input into one unique active output line among $2^n$ lines.', 'Selects ONE of $2^n$ data inputs and routes it onto a SINGLE output line.'],
              ['Number of Inputs', 'At most $2^n$ data input lines (only $1$ active at a time).', '$n$ coded binary input lines.', '$2^n$ data input lines $+$ $n$ select (control) lines.'],
              ['Number of Outputs', '$n$ coded binary output lines.', 'At most $2^n$ output lines (only $1$ active at a time).', 'Strictly $1$ single output line ($Y$).'],
              ['Select / Control Lines', 'None.', 'None (inputs themselves select the output line; may have an Enable pin).', 'Yes — requires $n$ select lines ($S_{n-1} \\dots S_0$).'],
              ['Core Logic Gates Used', 'OR gates only.', 'NOT gates and AND gates.', 'NOT gates, AND gates, and one final OR gate.'],
              ['Typical Applications', 'Keyboards, keypads, octal/decimal-to-binary conversion.', 'Memory address decoding, CPU opcode decoding, 7-segment displays.', 'Data routing, channel sharing, parallel-to-serial conversion.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Common ISC Trap: Don’t Confuse a Multiplexer With an Encoder!',
            text: 'Both an $8 \\times 3$ Encoder and an $8:1$ Multiplexer have $8$ data input lines — BUT an Encoder outputs a **$3$-bit binary code** (no select lines, OR gates only), whereas an $8:1$ Multiplexer outputs **only $1$ selected data line** controlled by **$3$ select lines** ($S_2, S_1, S_0$)!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: UNIVERSAL GATE REALIZATIONS (XOR / XNOR VIA NAND & NOR)
    // =========================================================================
    {
      id: 'c12-comb-universal-realizations',
      title: '5. Universal Gate Realizations: XOR & XNOR Using ONLY NAND / ONLY NOR (ISC 2020 Q5b)',
      readTime: '11 min read',
      seo: {
        slug: 'isc-class-12-xor-xnor-using-nand-nor-universal-gates',
        title: 'XOR & XNOR Gate Using ONLY NAND and ONLY NOR Gates | ISC Class 12 CS',
        h1: 'Realizing XOR & XNOR Gates Using ONLY NAND Gates and ONLY NOR Gates',
        description:
          'Step-by-step Boolean derivations and SVG schematics for building 2-input XOR and XNOR gates using minimum NAND gates (4/5) and minimum NOR gates (5/4 — ISC 2020 Q5b).',
        keywords: ['XOR using NOR gates ISC 2020', 'XOR using 4 NAND gates', 'XNOR using 4 NOR gates', 'Universal gates ISC Class 12'],
      },
      blocks: [
        {
          heading: 'Minimum Universal Gate Counts (High-Frequency ISC 1-Mark & 3-Mark Reference)',
          table: {
            headers: ['Target Logic Gate', 'Minimum NAND Gates Needed', 'Minimum NOR Gates Needed'],
            rows: [
              ['NOT ($A\'$)', '$1$ NAND gate', '$1$ NOR gate'],
              ['AND ($A \\cdot B$)', '$2$ NAND gates', '$3$ NOR gates'],
              ['OR ($A + B$)', '$3$ NAND gates', '$2$ NOR gates'],
              ['XOR ($A \\oplus B$)', '$4$ NAND gates', '$5$ NOR gates  (ISC 2020 Q5b!)'],
              ['XNOR ($A \\odot B$)', '$5$ NAND gates', '$4$ NOR gates'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Symmetry Shortcut to Remember Every Count Instantly!',
            text: 'Notice the exact mirror duality between NAND and NOR counts:\n• AND ↔ OR swap ($2$ vs $3$)\n• XOR ↔ XNOR swap ($4$ vs $5$)!',
          },
        },
        {
          heading: 'SVG Circuits & Algebraic Proofs: 4-NAND XOR & 5-NOR XOR (ISC 2020 Q5(b))',
          diagram: {
            id: 'comb-xor-xnor-universal',
            caption: '2-Input XOR built with strictly 4 NAND gates (left) and with strictly 5 NOR gates (right — note G4 outputs XNOR!)',
          },
          mathBlocks: [
            {
              label: 'Proof 1: 2-Input XOR Using 4 NAND Gates (and XNOR in 5 NAND Gates)',
              latex: String.raw`\begin{aligned}
G_1 &= \overline{A \cdot B} \\[4pt]
G_2 &= \overline{A \cdot G_1} = \overline{A \cdot \overline{AB}} = \overline{A(A' + B')} = \overline{AB'} \\[4pt]
G_3 &= \overline{B \cdot G_1} = \overline{B \cdot \overline{AB}} = \overline{B(A' + B')} = \overline{A'B} \\[4pt]
G_4 &= \overline{G_2 \cdot G_3} = \overline{\overline{AB'} \cdot \overline{A'B}} = AB' + A'B = A \oplus B \qquad (\text{XOR in 4 NANDs}) \\[4pt]
G_5 &= \overline{G_4 \cdot G_4} = \overline{A \oplus B} = A \odot B \qquad (\text{XNOR in 5 NANDs})
\end{aligned}`,
            },
            {
              label: 'Proof 2 (ISC 2020 Q5b): 2-Input XOR Using 5 NOR Gates (and XNOR in 4 NOR Gates)',
              latex: String.raw`\begin{aligned}
G_1 &= \overline{A + B} \\[4pt]
G_2 &= \overline{A + G_1} = \overline{A + \overline{A + B}} = A' \cdot (A + B) = A'B \\[4pt]
G_3 &= \overline{B + G_1} = \overline{B + \overline{A + B}} = B' \cdot (A + B) = AB' \\[4pt]
G_4 &= \overline{G_2 + G_3} = \overline{A'B + AB'} = \overline{A \oplus B} = A \odot B \qquad (\text{XNOR in 4 NORs}) \\[4pt]
G_5 &= \overline{G_4 + G_4} = \overline{\overline{A \oplus B}} = A \oplus B \qquad (\text{XOR in 5 NORs})
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE PRACTICE BANK (ISC PYQS 2017–2024 + 20 MCQS)
    // =========================================================================
    {
      id: 'c12-comb-practice-bank',
      title: '6. Complete Practice Bank (ISC Board PYQs 2017–2024 Solved + 20 MCQs)',
      readTime: '20 min read',
      seo: {
        slug: 'isc-class-12-combinational-hardware-pyqs-solved-mcqs',
        title: 'ISC Class 12 Combinational Logic PYQs (2017–2024) & 20 MCQs | Pi & Pixels',
        h1: 'ISC Class 12 Combinational Logic Hardware — Solved Board PYQs & 20 MCQs',
        description:
          'Model solutions for ISC 2017, 2019, and 2020 Computer Science Theory Paper hardware questions plus 20 exam-style MCQs on Encoders, Decoders, Multiplexers, and Universal Gates.',
        keywords: ['ISC 2017 Q6a 8:1 MUX', 'ISC 2019 Q5a 3 to 8 Decoder', 'ISC 2020 Q5a Octal Encoder', 'ISC Hardware MCQs'],
      },
      blocks: [
        {
          heading: 'Part A: Official ISC Class 12 Board PYQs (Solved Model Answers)',
          qa: [
            {
              question: 'PYQ 1 (ISC 2020 Q5a [5 Marks]): Draw the logic circuit diagram for an octal-to-binary encoder and explain its working when a particular digit is pressed. Also state the difference between encoders and decoders.',
              answer: '• Circuit: $8 \\times 3$ Encoder with $8$ inputs ($D_0$–$D_7$) and $3$ four-input OR gates producing $X = D_4+D_5+D_6+D_7$, $Y = D_2+D_3+D_6+D_7$, and $Z = D_1+D_3+D_5+D_7$ (see diagram below).\n• Working (e.g., when octal digit $6$ is pressed): $D_6 = 1$ and all other inputs $= 0$. Since $D_6$ feeds OR gates $X$ and $Y$ (not $Z$), the outputs become $X = 1, Y = 1, Z = 0 \\implies (110)_2 = 6_8$.\n• Encoder vs Decoder: An Encoder converts $2^n$ active input lines into an $n$-bit binary code using OR gates, whereas a Decoder performs the reverse — converting an $n$-bit binary code into $1$ active output among $2^n$ lines using NOT and AND gates.',
              diagram: {
                id: 'comb-encoder-8to3',
                caption: 'ISC 2020 Q5(a): 8×3 Octal-to-Binary Encoder Circuit Diagram',
              },
            },
            {
              question: 'PYQ 2 (ISC 2019 Q5a [5 Marks]): How is a decoder different from a multiplexer? Write the truth table and draw the logic circuit diagram for a $3$-to-$8$ decoder and explain its working.',
              answer: '• Decoder vs Multiplexer: A Decoder has $n$ inputs and $2^n$ outputs (no select lines) and activates one output line per binary input, whereas a Multiplexer has $2^n$ data inputs, $n$ select lines, and strictly $1$ single output line that forwards the selected input.\n• Working of $3 \\times 8$ Decoder: Takes $3$ binary inputs $(A, B, C)$ and their complements via $3$ NOT gates into $8$ three-input AND gates ($D_0 = A\'B\'C\'$ through $D_7 = ABC$). For any input combination — e.g., $(0, 1, 1)_2 = 3_{10}$ — only AND gate $D_3 = A\'BC$ receives all $1$s and outputs $1$, while all other $7$ outputs remain $0$.',
              diagram: {
                id: 'comb-decoder-3to8',
                caption: 'ISC 2019 Q5(a): 3×8 Binary-to-Octal Decoder Circuit Diagram',
              },
            },
            {
              question: 'PYQ 3 (ISC 2017 Q6a [5 Marks]): What is a Multiplexer? How is it different from a decoder? Draw the circuit diagram for an $8:1$ Multiplexer and explain its working.',
              answer: '• Definition: A Multiplexer (Data Selector) is a combinational circuit that selects one of $2^n$ data input lines using $n$ select lines and channels it to a single output line $Y$.\n• Working of $8:1$ MUX: Has $8$ data lines ($I_0$–$I_7$), $3$ select lines ($S_2, S_1, S_0$), $3$ NOT gates, $8$ four-input AND gates, and $1$ eight-input OR gate. When $(S_2, S_1, S_0) = (1, 0, 1)_2 = 5$, only AND gate $5$ is enabled with $(1, 1, 1, I_5)$, outputting $I_5$ through the final OR gate while all other AND gates output $0$.',
              diagram: {
                id: 'comb-mux-8to1',
                caption: 'ISC 2017 Q6(a): 8:1 Multiplexer Block Symbol & Circuit Diagram',
              },
            },
            {
              question: 'PYQ 4 (ISC 2020 Q5b [3 Marks]): Draw the circuit of a two-input XOR gate with the help of NOR gates ONLY.',
              answer: 'Requires $5$ two-input NOR gates: $G_1 = \\overline{A+B}$, $G_2 = \\overline{A+G_1} = A\'B$, $G_3 = \\overline{B+G_1} = AB\'$, $G_4 = \\overline{G_2+G_3} = A \\odot B$ (XNOR), and $G_5 = \\overline{G_4+G_4} = A \\oplus B$ (XOR). Refer to the right-hand panel below.',
              diagram: {
                id: 'comb-xor-xnor-universal',
                caption: 'ISC 2020 Q5(b): 2-Input XOR Gate Realized Using 5 NOR Gates (right panel)',
              },
            },
            {
              question: 'PYQ 5 (ISC 2024 Q1(ii) [1 Mark]): When a sequence of OR, NOT, NOR gates are connected in series (output of OR $\\to$ NOT $\\to$ tied-input NOR), the equivalent logic gate obtained is:\n(a) AND   (b) NOT   (c) OR   (d) XOR',
              answer: 'Correct Option: (c) OR! Trace step-by-step: OR produces $(A + B)$ $\\to$ NOT produces $(A + B)\'$ $\\to$ tied-input NOR acts as another NOT, producing $((A + B)\')\' = A + B$ (Involution Law)!',
            },
          ],
        },
        {
          heading: 'Part B: 20 ISC Board-Style MCQs (Combinational Logic Hardware)',
          qa: [
            {
              question: 'MCQ 1. A combinational circuit that selects one of many data inputs and routes it to a single output is called:\n(a) Encoder   (b) Decoder   (c) Multiplexer (MUX)   (d) Half Adder',
              answer: 'Correct Option: (c) Multiplexer (MUX).',
            },
            {
              question: 'MCQ 2. How many input lines and output lines does an Octal-to-Binary Encoder have?\n(a) $3$ inputs, $8$ outputs   (b) $8$ inputs, $3$ outputs   (c) $4$ inputs, $2$ outputs   (d) $8$ inputs, $1$ output',
              answer: 'Correct Option: (b) $8$ inputs ($D_0$–$D_7$), $3$ outputs ($X, Y, Z$).',
            },
            {
              question: 'MCQ 3. Which basic logic gates are used to construct a standard $8 \\times 3$ Octal-to-Binary Encoder?\n(a) AND gates only   (b) OR gates only   (c) XOR gates only   (d) NOT gates only',
              answer: 'Correct Option: (b) OR gates only ($3$ four-input OR gates).',
            },
            {
              question: 'MCQ 4. In an $8 \\times 3$ Octal-to-Binary Encoder, which input line is NOT connected to any OR gate?\n(a) $D_7$   (b) $D_4$   (c) $D_1$   (d) $D_0$',
              answer: 'Correct Option: (d) $D_0$ (activating $D_0$ keeps all three OR gates at $000_2$).',
            },
            {
              question: 'MCQ 5. In an $8 \\times 3$ Octal-to-Binary Encoder, the LSB output $Z$ equals:\n(a) $D_4 + D_5 + D_6 + D_7$   (b) $D_2 + D_3 + D_6 + D_7$   (c) $D_1 + D_3 + D_5 + D_7$   (d) $D_0 + D_2 + D_4 + D_6$',
              answer: 'Correct Option: (c) $D_1 + D_3 + D_5 + D_7$ (all odd octal digits have LSB $= 1$).',
            },
            {
              question: 'MCQ 6. A $3$-to-$8$ active-high Decoder has how many AND gates and NOT gates?\n(a) $3$ AND, $8$ NOT   (b) $8$ AND, $3$ NOT   (c) $8$ OR, $3$ NOT   (d) $4$ AND, $2$ NOT',
              answer: 'Correct Option: (b) $8$ three-input AND gates and $3$ NOT gates.',
            },
            {
              question: 'MCQ 7. Each output line $D_i$ of an active-high $n \\times 2^n$ Decoder directly corresponds to:\n(a) Maxterm $M_i$   (b) Minterm $m_i$   (c) Carry bit   (d) Select line',
              answer: 'Correct Option: (b) Minterm $m_i$.',
            },
            {
              question: 'MCQ 8. If input $(A, B, C) = (1, 1, 0)$ is applied to a $3 \\times 8$ active-high Decoder, which output line becomes $1$?\n(a) $D_3$   (b) $D_5$   (c) $D_6$   (d) $D_7$',
              answer: 'Correct Option: (c) $D_6$ (since $110_2 = 6_{10}$).',
            },
            {
              question: 'MCQ 9. How many select lines are required for a $16:1$ Multiplexer?\n(a) $2$   (b) $3$   (c) $4$   (d) $8$',
              answer: 'Correct Option: (c) $4$ (since $16 = 2^4$).',
            },
            {
              question: 'MCQ 10. How many select lines are required for an $8:1$ Multiplexer?\n(a) $2$   (b) $3$   (c) $4$   (d) $8$',
              answer: 'Correct Option: (b) $3$ (since $8 = 2^3$).',
            },
            {
              question: 'MCQ 11. In a $4:1$ MUX with inputs $I_0=0, I_1=1, I_2=0, I_3=1$ and select lines $S_1=1, S_0=0$, what is the output $Y$?\n(a) $0$   (b) $1$   (c) Undefined   (d) $S_1$',
              answer: 'Correct Option: (a) $0$ (select $10_2 = 2$ chooses $I_2 = 0$).',
            },
            {
              question: 'MCQ 12. Another common name for a Multiplexer is:\n(a) Data Distributor   (b) Data Selector   (c) Binary Adder   (d) Priority Inverter',
              answer: 'Correct Option: (b) Data Selector.',
            },
            {
              question: 'MCQ 13. What is the minimum number of $2$-input NAND gates required to build a $2$-input XOR gate?\n(a) $2$   (b) $3$   (c) $4$   (d) $5$',
              answer: 'Correct Option: (c) $4$ NAND gates.',
            },
            {
              question: 'MCQ 14. What is the minimum number of $2$-input NOR gates required to build a $2$-input XOR gate?\n(a) $3$   (b) $4$   (c) $5$   (d) $6$',
              answer: 'Correct Option: (c) $5$ NOR gates ($4$ NOR gates produce XNOR, plus $1$ NOR inverter for XOR).',
            },
            {
              question: 'MCQ 15. What is the minimum number of $2$-input NOR gates required to build a $2$-input XNOR gate?\n(a) $2$   (b) $3$   (c) $4$   (d) $5$',
              answer: 'Correct Option: (c) $4$ NOR gates.',
            },
            {
              question: 'MCQ 16. Which circuit performs the exact inverse operation of an Encoder?\n(a) Multiplexer   (b) Decoder   (c) Full Adder   (d) Comparator',
              answer: 'Correct Option: (b) Decoder.',
            },
            {
              question: 'MCQ 17. To implement a $3$-variable canonical SOP function $F(A, B, C) = \\sum(0, 3, 5, 7)$ using a $3 \\times 8$ Decoder, you connect outputs $D_0, D_3, D_5, D_7$ to:\n(a) One AND gate   (b) One OR gate   (c) One NOT gate   (d) One XOR gate',
              answer: 'Correct Option: (b) One $4$-input OR gate.',
            },
            {
              question: 'MCQ 18. A single $4:1$ Multiplexer can directly implement ANY Boolean function of up to how many variables (with $1$ inverter available)?\n(a) $2$ variables   (b) $3$ variables   (c) $5$ variables   (d) $6$ variables',
              answer: 'Correct Option: (b) $3$ variables ($2$ variables on select lines $S_1, S_0$, and $3$rd variable on data pins).',
            },
            {
              question: 'MCQ 19. Which statement is TRUE about combinational logic circuits?\n(a) Output depends on both present and past inputs   (b) They require clock pulses and flip-flops   (c) Output depends ONLY on the present inputs   (d) They cannot use universal gates',
              answer: 'Correct Option: (c) Output depends ONLY on the present inputs (memoryless).',
            },
            {
              question: 'MCQ 20. How many $4:1$ Multiplexers are needed (minimum) to build an $8:1$ Multiplexer (along with one $2:1$ MUX at the output)?\n(a) $1$   (b) $2$   (c) $3$   (d) $4$',
              answer: 'Correct Option: (b) Two $4:1$ MUXes (handling $I_0$–$I_3$ and $I_4$–$I_7$ using $S_1, S_0$) feeding one $2:1$ MUX controlled by $S_2$.',
            },
          ],
        },
      ],
    },
  ],
};