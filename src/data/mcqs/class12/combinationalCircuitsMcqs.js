export const c12CombinationalCircuitsMcqs = {
  id: 'c12-combinational-circuits',
  title: 'Combinational Logic Hardware (Gates, Adders, Encoders, Decoders & MUX)',
  shortTitle: 'Combinational Circuits',
  description:
    'Basic, derived & universal gates (NAND/NOR realizations), Half & Full Adders, Half Subtractor, Octal/BCD Encoders, Binary Decoders, Multiplexers (4×1, 8×1, 16×1) & combinational circuit design.',
  questions: [
    // =========================================================================
    // SECTION 1: GATES & UNIVERSAL GATE (NAND / NOR) REALIZATIONS (Q1–Q9)
    // =========================================================================
    {
      id: 'C12-CC-01',
      number: 1,
      question: 'Which pair of logic gates are called Universal Gates because either gate alone can implement any Boolean function?',
      options: [
        'AND and OR',
        'NAND and NOR',
        'XOR and XNOR',
        'NOT and AND',
      ],
      correctIndex: 1,
      explanation:
        'NAND and NOR are universal gates: using only NAND gates (or only NOR gates), you can construct NOT, AND, OR, and therefore any combinational logic circuit.',
    },
    {
      id: 'C12-CC-02',
      number: 2,
      question: 'For a multi-input XOR gate, the output is HIGH (1) if and only if:',
      options: [
        'All inputs are 1',
        'At least one input is 1',
        'An ODD number of inputs are 1',
        'An EVEN number of inputs are 1',
      ],
      correctIndex: 2,
      explanation:
        'XOR acts as an odd-parity detector: it produces 1 whenever an odd number of its inputs are 1 (for 2 inputs, A ⊕ B = A\'·B + A·B\').',
    },
    {
      id: 'C12-CC-03',
      number: 3,
      question: 'What is the minimum number of 2-input NAND gates required to realize a NOT gate, an AND gate, and an OR gate respectively?',
      options: [
        '1, 3, and 2',
        '1, 2, and 3',
        '2, 2, and 3',
        '1, 2, and 4',
      ],
      correctIndex: 1,
      explanation:
        'Using 2-input NAND gates: NOT needs 1 gate (tie inputs together), AND needs 2 gates (NAND followed by a NAND-inverter), and OR needs 3 gates (invert both inputs with 2 NANDs, then feed into a 3rd NAND by De Morgan’s Law).',
    },
    {
      id: 'C12-CC-04',
      number: 4,
      question: 'What is the minimum number of 2-input NOR gates required to realize a NOT gate, an OR gate, and an AND gate respectively?',
      options: [
        '1, 2, and 3',
        '1, 3, and 2',
        '2, 3, and 4',
        '1, 1, and 2',
      ],
      correctIndex: 0,
      explanation:
        'Using 2-input NOR gates: NOT needs 1 gate, OR needs 2 gates (NOR followed by NOR-inverter), and AND needs 3 gates (invert both inputs with 2 NORs, then feed into a 3rd NOR).',
    },
    {
      id: 'C12-CC-05',
      number: 5,
      question: 'What is the minimum number of 2-input NAND gates required to build a 2-input XOR gate (A ⊕ B)?',
      options: [
        '2',
        '3',
        '4',
        '5',
      ],
      correctIndex: 2,
      explanation:
        'A 2-input XOR gate can be realized with exactly 4 NAND gates: G1 = (AB)\', G2 = (A·G1)\', G3 = (B·G1)\', and G4 = (G2·G3)\' = A\'B + AB\'.',
    },
    {
      id: 'C12-CC-06',
      number: 6,
      question: 'How many 2-input NAND gates are needed to implement the two-level SOP expression F = A·B + C·D directly?',
      options: [
        '2',
        '3',
        '4',
        '5',
      ],
      correctIndex: 1,
      explanation:
        'A two-level AND-OR (SOP) circuit converts directly to NAND-NAND: Gate 1 gives (AB)\', Gate 2 gives (CD)\', and Gate 3 computes ((AB)\'·(CD)\')\' = AB + CD — only 3 NAND gates total.',
    },
    {
      id: 'C12-CC-07',
      number: 7,
      question: 'A two-level POS (OR-AND) logic expression such as F = (A + B) · (C + D) maps directly to which universal gate architecture without extra inverters?',
      options: [
        'NAND–NAND',
        'XOR–AND',
        'NOR–NOR',
        'OR–NAND',
      ],
      correctIndex: 2,
      explanation:
        'Replacing every OR and AND gate in a two-level POS circuit with NOR gates preserves the function: ((A + B)\' + (C + D)\')\' = (A + B)·(C + D).',
    },
    {
      id: 'C12-CC-08',
      number: 8,
      question: 'By De Morgan’s Theorem, an OR gate with inverted (bubbled) inputs — producing A\' + B\' — is logically equivalent to a:',
      options: [
        'NAND gate',
        'NOR gate',
        'XNOR gate',
        'AND gate',
      ],
      correctIndex: 0,
      explanation:
        'De Morgan’s Law states (A·B)\' = A\' + B\'. Therefore, a bubbled-input OR gate is the exact alternate symbol for a NAND gate.',
    },
    {
      id: 'C12-CC-09',
      number: 9,
      question: 'What is the output of a 2-input XNOR gate (A ⊙ B) when both inputs are 0 (A = 0, B = 0)?',
      options: [
        '0',
        '1',
        'Undefined',
        'A + B',
      ],
      correctIndex: 1,
      explanation:
        'An XNOR (Equivalence) gate outputs 1 whenever both inputs are equal (0,0 or 1,1), since A ⊙ B = A·B + A\'·B\'.',
    },

    // =========================================================================
    // SECTION 2: HALF ADDER, FULL ADDER & SUBTRACTORS (Q10–Q16)
    // =========================================================================
    {
      id: 'C12-CC-10',
      number: 10,
      question: 'What are the Boolean expressions for Sum (S) and Carry (C) of a Half Adder with inputs A and B?',
      options: [
        'S = A ⊕ B,   C = A · B',
        'S = A · B,   C = A ⊕ B',
        'S = A + B,   C = A · B',
        'S = A ⊙ B,   C = A\' · B',
      ],
      correctIndex: 0,
      explanation:
        'A Half Adder adds two single bits A and B using one XOR gate for Sum (S = A ⊕ B) and one AND gate for Carry (C = A·B).',
    },
    {
      id: 'C12-CC-11',
      number: 11,
      question: 'Why can a Half Adder NOT be used alone for the higher-order bit positions of a multi-bit binary adder?',
      options: [
        'It cannot generate a Carry output',
        'It requires a clock signal to operate',
        'It has no input terminal to accept a Carry-In bit from the previous column',
        'It can only subtract binary numbers',
      ],
      correctIndex: 2,
      explanation:
        'A Half Adder only accepts two inputs (A and B). Adding bit columns beyond the LSB requires a third input (Carry-In from the previous lower-order stage), which is why a Full Adder is needed.',
    },
    {
      id: 'C12-CC-12',
      number: 12,
      question: 'What are the standard Boolean expressions for Sum (S) and Carry-Out (Cout) of a Full Adder with inputs A, B, and Cin?',
      options: [
        'S = A + B + Cin,   Cout = A·B·Cin',
        'S = A ⊕ B ⊕ Cin,   Cout = A·B + B·Cin + A·Cin',
        'S = A ⊙ B ⊙ Cin,   Cout = A·B + Cin',
        'S = A ⊕ B,   Cout = A·B + Cin',
      ],
      correctIndex: 1,
      explanation:
        'In a Full Adder, Sum is 1 when an odd number of inputs are 1 (S = A ⊕ B ⊕ Cin), and Carry-Out is 1 when at least two inputs are 1 (Cout = AB + BCin + ACin, also written AB + Cin(A ⊕ B)).',
    },
    {
      id: 'C12-CC-13',
      number: 13,
      question: 'How is a Full Adder constructed using Half Adders?',
      options: [
        '1 Half Adder and 1 AND gate',
        '2 Half Adders and 1 AND gate',
        '2 Half Adders and 1 OR gate',
        '3 Half Adders and 1 NOT gate',
      ],
      correctIndex: 2,
      explanation:
        'Two Half Adders compute S = (A ⊕ B) ⊕ Cin, while their two partial carry outputs (A·B) and Cin·(A ⊕ B) are combined through 1 OR gate to produce Cout.',
    },
    {
      id: 'C12-CC-14',
      number: 14,
      question: 'In a Full Adder, if A = 1, B = 0, and Cin = 1, what are the outputs Sum (S) and Carry-Out (Cout)?',
      options: [
        'S = 1, Cout = 0',
        'S = 0, Cout = 1',
        'S = 1, Cout = 1',
        'S = 0, Cout = 0',
      ],
      correctIndex: 1,
      explanation:
        'Binary addition of 1 + 0 + 1 equals 2, which in binary is 10₂ — giving Sum S = 0 and Carry-Out Cout = 1.',
    },
    {
      id: 'C12-CC-15',
      number: 15,
      question: 'What are the Boolean expressions for Difference (D) and Borrow (Bout) of a Half Subtractor computing (A − B)?',
      options: [
        'D = A ⊕ B,   Bout = A · B',
        'D = A ⊙ B,   Bout = A · B\'',
        'D = A ⊕ B,   Bout = A · B\'',
        'D = A ⊕ B,   Bout = A\' · B',
      ],
      correctIndex: 3,
      explanation:
        'For A − B, a borrow occurs ONLY when A = 0 and B = 1 (0 − 1 requires borrowing 1), so Bout = A\'·B while Difference D = A ⊕ B.',
    },
    {
      id: 'C12-CC-16',
      number: 16,
      question: 'How many Full Adders are required to construct a 4-bit binary parallel (ripple-carry) adder if a Carry-In to the LSB is also supported?',
      options: [
        '4 Full Adders',
        '2 Full Adders',
        '8 Full Adders',
        '16 Full Adders',
      ],
      correctIndex: 0,
      explanation:
        'An n-bit parallel binary adder cascades n Full Adders (one per bit position), connecting each stage’s Cout to the next stage’s Cin. Thus a 4-bit adder requires 4 Full Adders.',
    },

    // =========================================================================
    // SECTION 3: ENCODERS & DECODERS (Q17–Q23)
    // =========================================================================
    {
      id: 'C12-CC-17',
      number: 17,
      question: 'What is the primary function of a digital Encoder?',
      options: [
        'Converts an n-bit binary input into 2ⁿ mutually exclusive output lines',
        'Converts 2ⁿ (or fewer) active input lines into an n-bit coded binary output',
        'Selects one of several data lines and sends it to a single output',
        'Stores binary data across clock pulses',
      ],
      correctIndex: 1,
      explanation:
        'An Encoder takes up to 2ⁿ input lines (e.g., 8 octal digits or 10 decimal keys) where one line is active at a time, and produces the corresponding n-bit binary code using OR gates.',
    },
    {
      id: 'C12-CC-18',
      number: 18,
      question: 'In an Octal-to-Binary (8 × 3) Encoder with inputs D₀–D₇ and binary outputs (X, Y, Z) where X is MSB and Z is LSB, what is the Boolean expression for the middle bit Y?',
      options: [
        'Y = D₄ + D₅ + D₆ + D₇',
        'Y = D₁ + D₃ + D₅ + D₇',
        'Y = D₂ + D₃ + D₆ + D₇',
        'Y = D₀ + D₂ + D₄ + D₆',
      ],
      correctIndex: 2,
      explanation:
        'In 3-bit binary (XYZ), the middle bit Y (weight 2¹ = 2) is 1 for digits 2 (010), 3 (011), 6 (110), and 7 (111). Hence Y = D₂ + D₃ + D₆ + D₇.',
    },
    {
      id: 'C12-CC-19',
      number: 19,
      question: 'In a standard Octal-to-Binary (8 × 3) Encoder built with 3 OR gates, which input line is NOT connected to any of the OR gates?',
      options: [
        'D₀',
        'D₁',
        'D₄',
        'D₇',
      ],
      correctIndex: 0,
      explanation:
        'Digit 0 has binary code 000, so none of the three output bits (X, Y, Z) should be 1 when D₀ is active. Therefore D₀ is left unconnected to all OR gates.',
    },
    {
      id: 'C12-CC-20',
      number: 20,
      question: 'In a Decimal-to-BCD (10 × 4) Encoder with decimal inputs D₀–D₉ and BCD outputs (A, B, C, D) where A is MSB (weight 8), what is the Boolean expression for output A?',
      options: [
        'A = D₄ + D₅ + D₆ + D₇',
        'A = D₁ + D₃ + D₅ + D₇ + D₉',
        'A = D₇ + D₈ + D₉',
        'A = D₈ + D₉',
      ],
      correctIndex: 3,
      explanation:
        'In 4-bit BCD (8-4-2-1 code), only decimal digits 8 (1000) and 9 (1001) have their 8’s-place bit A equal to 1. Thus A = D₈ + D₉.',
    },
    {
      id: 'C12-CC-21',
      number: 21,
      question: 'What basic logic gates are used inside a standard active-HIGH 3 × 8 Binary-to-Octal Decoder?',
      options: [
        '3 OR gates and 8 NOT gates',
        '3 NOT gates and 8 three-input AND gates',
        '8 OR gates and 3 AND gates',
        '3 XOR gates and 8 NAND gates',
      ],
      correctIndex: 1,
      explanation:
        'A 3 × 8 Decoder uses 3 NOT gates to generate A\', B\', C\' and 8 three-input AND gates — one for each of the 8 minterms m₀ through m₇.',
    },
    {
      id: 'C12-CC-22',
      number: 22,
      question: 'In a 3 × 8 Binary-to-Octal Decoder with binary inputs (A, B, C) = (1, 0, 1), which output line becomes HIGH (1)?',
      options: [
        'D₃ (A\'·B·C)',
        'D₄ (A·B\'·C\')',
        'D₅ (A·B\'·C)',
        'D₆ (A·B·C\')',
      ],
      correctIndex: 2,
      explanation:
        'Binary 101₂ equals decimal 5, activating solely the AND gate for minterm m₅ = A·B\'·C (output line D₅).',
    },
    {
      id: 'C12-CC-23',
      number: 23,
      question: 'How can a 3 × 8 Decoder and a single external OR gate implement the Boolean function F(A, B, C) = Σ(1, 3, 6)?',
      options: [
        'Connect outputs D₀, D₂, D₄, D₅, D₇ to the OR gate',
        'Connect outputs D₁, D₃, and D₆ to a 3-input OR gate',
        'Connect outputs D₁, D₃, and D₆ to a 3-input AND gate',
        'Feed F directly into the decoder’s input pins',
      ],
      correctIndex: 1,
      explanation:
        'Because each output Dᵢ of a 3 × 8 Decoder generates minterm mᵢ, OR-ing outputs D₁, D₃, and D₆ directly produces m₁ + m₃ + m₆ = Σ(1, 3, 6).',
    },

    // =========================================================================
    // SECTION 4: MULTIPLEXERS (MUX), DEMUX & CIRCUIT TYPES (Q24–Q30)
    // =========================================================================
    {
      id: 'C12-CC-24',
      number: 24,
      question: 'Why is a Multiplexer (MUX) also called a "Data Selector"?',
      options: [
        'It selects one of 2ⁿ data input lines and routes it to a single output line using n select lines',
        'It converts a single input line into 2ⁿ separate output lines',
        'It encodes decimal keys into binary',
        'It multiplies two binary numbers together',
      ],
      correctIndex: 0,
      explanation:
        'A Multiplexer is a many-to-one switch: the n-bit binary code on its select lines chooses exactly one of the 2ⁿ data inputs to pass to the single output line Y.',
    },
    {
      id: 'C12-CC-25',
      number: 25,
      question: 'How many select lines are required for (i) an 8 × 1 Multiplexer and (ii) a 16 × 1 Multiplexer respectively?',
      options: [
        '2 and 3 select lines',
        '4 and 8 select lines',
        '3 and 4 select lines',
        '8 and 16 select lines',
      ],
      correctIndex: 2,
      explanation:
        'For a 2ⁿ × 1 Multiplexer, the number of select lines is n = log₂(inputs): an 8 × 1 MUX needs 3 select lines (2³ = 8), and a 16 × 1 MUX needs 4 select lines (2⁴ = 16).',
    },
    {
      id: 'C12-CC-26',
      number: 26,
      question: 'What is the Boolean output expression Y of a 4 × 1 Multiplexer with select lines S₁, S₀ and data inputs I₀, I₁, I₂, I₃?',
      options: [
        'Y = I₀ + I₁ + I₂ + I₃',
        'Y = S₁\'·S₀\'·I₀ + S₁\'·S₀·I₁ + S₁·S₀\'·I₂ + S₁·S₀·I₃',
        'Y = S₁·S₀·I₀ + S₁·S₀\'·I₁ + S₁\'·S₀·I₂ + S₁\'·S₀\'·I₃',
        'Y = (S₁ + S₀ + I₀) · (S₁ + S₀\' + I₁)',
      ],
      correctIndex: 1,
      explanation:
        'Each data input Iₖ is AND-ed with the minterm of select lines (S₁, S₀) matching binary k, and all four products are summed with an OR gate.',
    },
    {
      id: 'C12-CC-27',
      number: 27,
      question: 'A 4 × 1 Multiplexer has data inputs I₀ = 0, I₁ = 1, I₂ = 1, I₃ = 0. If the select lines are set to S₁ = 1 and S₀ = 0, what is the output Y?',
      options: [
        '0 (selects I₀)',
        '0 (selects I₃)',
        '1 (selects I₂)',
        '1 (selects I₁)',
      ],
      correctIndex: 2,
      explanation:
        'Select code S₁S₀ = 10₂ equals decimal 2, so the multiplexer routes input I₂ (= 1) directly to output Y.',
    },
    {
      id: 'C12-CC-28',
      number: 28,
      question: 'To implement the Boolean function F(A, B, C) = Σ(0, 2, 5, 7) using an 8 × 1 Multiplexer with A, B, C connected to select lines S₂, S₁, S₀, how should the data inputs I₀–I₇ be wired?',
      options: [
        'Connect I₀, I₂, I₅, I₇ to logic 1 and I₁, I₃, I₄, I₆ to logic 0',
        'Connect I₀, I₂, I₅, I₇ to logic 0 and I₁, I₃, I₄, I₆ to logic 1',
        'Connect all 8 data inputs to logic 1',
        'Connect A, B, C to I₀, I₁, I₂ instead of the select lines',
      ],
      correctIndex: 0,
      explanation:
        'An 8 × 1 MUX acts as a direct truth-table lookup: tie the data inputs corresponding to the function’s minterms (0, 2, 5, 7) to logic 1 (Vcc) and all remaining inputs to logic 0 (GND).',
    },
    {
      id: 'C12-CC-29',
      number: 29,
      question: 'Which combinational circuit performs the exact inverse operation of a Multiplexer (routing 1 input line to one of 2ⁿ output lines)?',
      options: [
        'Encoder',
        'Half Adder',
        'Comparator',
        'Demultiplexer (DEMUX)',
      ],
      correctIndex: 3,
      explanation:
        'A Demultiplexer (1 × 2ⁿ DEMUX) acts as a data distributor, steering a single input signal onto one chosen output channel selected by n select lines.',
    },
    {
      id: 'C12-CC-30',
      number: 30,
      question: 'Which statement accurately distinguishes a Combinational Logic Circuit from a Sequential Logic Circuit?',
      options: [
        'Combinational circuits require flip-flops and a clock pulse',
        'Combinational circuit outputs depend ONLY on the present inputs, with no memory or feedback',
        'Combinational circuits cannot use universal gates',
        'Sequential circuits only use AND, OR, and NOT gates without feedback',
      ],
      correctIndex: 1,
      explanation:
        'Combinational circuits (Adders, Encoders, Decoders, Multiplexers) are memoryless — their outputs are determined purely by current input values, whereas Sequential circuits depend on both current inputs and stored past states.',
    },
  ],
};