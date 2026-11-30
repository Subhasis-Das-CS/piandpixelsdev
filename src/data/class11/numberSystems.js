export const numberSystemsTopic = {
  id: 'c11-number-systems',
  title: 'Numbers, Complements, IEEE 754 & Encodings',
  seo: {
    slug: 'isc-class-11-number-systems-complements-ieee-754-encodings',
    title: 'Number Systems, Complements, IEEE 754 & Encodings | ISC Class 11 CS Notes',
    h1: 'Number Systems, Radix Complements, IEEE 754 & Character Encodings — ISC Class 11 CS',
    description:
      'Complete ISC Class 11 Computer Science notes on Binary, Octal, Decimal, Hexadecimal conversions, 1’s/2’s/7’s/8’s/15’s/16’s complements, base arithmetic, IEEE 754 floating-point format, ASCII/ISCII/Unicode, and 52 solved exercises.',
    keywords: [
      'ISC Class 11 Computer Science',
      'Number Systems Conversion',
      '1s and 2s Complement Subtraction',
      'IEEE 754 Single Double Precision',
      'ASCII ISCII Unicode',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: POSITIONAL NUMBER SYSTEMS, RADIX & MEMORY UNITS
    // =========================================================================
    {
      id: 'c11-num-positional-basics',
      title: '1. Positional Number Systems, Radix/Base, Memory Units & Observations',
      readTime: '9 min read',
      seo: {
        slug: 'isc-class-11-positional-number-systems-radix-memory-units',
        title: 'Positional Number Systems, Radix & Memory Units | ISC Class 11 CS',
        h1: 'Positional Number Systems, Radix/Base & Binary Memory Units',
        description:
          'Understand positional weights, radix/base validity rules, MSB/LSB, Hex-Octal-Binary reference tables, and binary memory units for ISC Class 11 Computer Science.',
      },
      blocks: [
        {
          heading: 'What is a Positional Number System?',
          paragraphs: [
            'A number system is a systematic method of representing quantities using a finite set of symbols (digits) and positional weights. The value of any digit depends both on the digit itself and on its position relative to the radix point (decimal/binary point).',
            'The Radix (or Base), denoted by $r$, is the total number of unique digits/symbols used in a number system. Every valid digit $d_i$ in base $r$ strictly satisfies $0 \\le d_i < r$.',
          ],
          diagram: {
            id: 'num-positional-weights',
            caption: 'Anatomy of a positional binary number (1011.101)₂ showing MSB, LSB, radix point, and positional weights',
          },
          mathBlocks: [
            {
              label: 'General Positional Representation & Value Expansion Formula',
              latex: String.raw`\begin{aligned}
P &= \left(d_n\, d_{n-1}\, \dots\, d_1\, d_0 \;.\; d_{-1}\, d_{-2}\, \dots\, d_{-m}\right)_r \\[6pt]
\text{Decimal Value:} \quad P_{10} &= \sum_{i = -m}^{n} d_i \times r^i \qquad \text{where } 0 \le d_i < r
\end{aligned}`,
            },
          ],
          bullets: [
            'Integer part positions ($i \\ge 0$) carry non-negative weights: $r^0, r^1, r^2, \\dots, r^n$.',
            'Fractional part positions ($i < 0$) carry negative weights: $r^{-1}, r^{-2}, \\dots, r^{-m}$.',
          ],
        },
        {
          heading: 'The Four Standard Computer Number Systems',
          table: {
            headers: ['Number System', 'Base ($r$)', 'Unique Symbols Used', 'Positional Weights', 'Binary Grouping'],
            rows: [
              ['Binary', '$2$', '$0, 1$', '$\\dots, 2^2, 2^1, 2^0 \\;.\; 2^{-1}, 2^{-2}, \\dots$', '$1$ bit $= 1$ binary digit'],
              ['Octal', '$8$', '$0, 1, 2, 3, 4, 5, 6, 7$', '$\\dots, 8^2, 8^1, 8^0 \\;.\; 8^{-1}, 8^{-2}, \\dots$', '$8 = 2^3 \\implies 1$ octal digit $= 3$ bits'],
              ['Decimal', '$10$', '$0, 1, 2, 3, 4, 5, 6, 7, 8, 9$', '$\\dots, 10^2, 10^1, 10^0 \\;.\; 10^{-1}, 10^{-2}, \\dots$', 'Human base-$10$ system'],
              ['Hexadecimal', '$16$', '$0$–$9$, $A(10), B(11), C(12), D(13), E(14), F(15)$', '$\\dots, 16^2, 16^1, 16^0 \\;.\; 16^{-1}, 16^{-2}, \\dots$', '$16 = 2^4 \\implies 1$ hex digit $= 4$ bits ($1$ nibble)'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Quick Base-Validity Check (Common 1-Mark ISC Question)',
            text: 'Is $(482)_8$ a valid octal number? NO — because octal digits can only be $0$ to $7$ (every digit must satisfy $0 \\le d_i < r$). Similarly, $(12G)_{16}$ is invalid because Hexadecimal stops at $F = 15$.',
          },
        },
        {
          heading: 'Hexadecimal $\\leftrightarrow$ Decimal $\\leftrightarrow$ 4-Bit Binary & Octal $\\leftrightarrow$ 3-Bit Binary Reference Table',
          table: {
            headers: ['Decimal', '4-Bit Binary', 'Hexadecimal', 'Octal (3-Bit for $0$–$7$)'],
            rows: [
              ['$0$', '$0000$', '$0$', '$0\\;(000)$'],
              ['$1$', '$0001$', '$1$', '$1\\;(001)$'],
              ['$2$', '$0010$', '$2$', '$2\\;(010)$'],
              ['$3$', '$0011$', '$3$', '$3\\;(011)$'],
              ['$4$', '$0100$', '$4$', '$4\\;(100)$'],
              ['$5$', '$0101$', '$5$', '$5\\;(101)$'],
              ['$6$', '$0110$', '$6$', '$6\\;(110)$'],
              ['$7$', '$0111$', '$7$', '$7\\;(111)$'],
              ['$8$', '$1000$', '$8$', '$10$'],
              ['$9$', '$1001$', '$9$', '$11$'],
              ['$10$', '$1010$', '$A$', '$12$'],
              ['$11$', '$1011$', '$B$', '$13$'],
              ['$12$', '$1100$', '$C$', '$14$'],
              ['$13$', '$1101$', '$D$', '$15$'],
              ['$14$', '$1110$', '$E$', '$16$'],
              ['$15$', '$1111$', '$F$', '$17$'],
            ],
          },
        },
        {
          heading: 'Binary Memory Units & Mathematical Observations',
          table: {
            headers: ['Unit', 'Equivalent Value', 'Power of $2$'],
            rows: [
              ['Bit ($b$)', 'Smallest memory unit $\\in \\{0, 1\\}$', '$1$ bit'],
              ['Nibble', '$4$ bits (represents $1$ Hex digit, e.g., $1010_2$)', '$2^2$ bits'],
              ['Byte ($B$)', '$8$ bits ($2$ nibbles, e.g., $11001010_2$)', '$2^3$ bits'],
              ['Kilobyte (KB)', '$1024$ Bytes', '$2^{10}$ Bytes'],
              ['Megabyte (MB)', '$1024$ KB', '$2^{20}$ Bytes'],
              ['Gigabyte (GB)', '$1024$ MB', '$2^{30}$ Bytes'],
              ['Terabyte (TB)', '$1024$ GB', '$2^{40}$ Bytes'],
            ],
          },
          bullets: [
            'Total Distinct Numbers with $n$ Digits in Base $r$: $r^n$ (Example: $4$ binary bits give $2^4 = 16$ combinations: $0000$ to $1111$).',
            'Maximum Unsigned Value with $n$ Digits in Base $r$: $r^n - 1$ (Example: Largest $8$-bit unsigned binary number $= 2^8 - 1 = 255$).',
            'MSB vs LSB: The leftmost bit is the Most Significant Bit (MSB, highest weight); the rightmost bit is the Least Significant Bit (LSB, lowest weight).',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: ALL 12 BASE CONVERSIONS (INTEGER & FRACTIONAL)
    // =========================================================================
    {
      id: 'c11-num-base-conversions',
      title: '2. Base Conversions (Integer & Fractional — All 12 Directions)',
      readTime: '14 min read',
      seo: {
        slug: 'isc-class-11-base-conversions-binary-octal-decimal-hexadecimal',
        title: 'Binary, Octal, Decimal & Hexadecimal Conversions | ISC Class 11 CS',
        h1: 'Complete Base Conversion Guide (Integer & Fractional — All 12 Directions)',
        description:
          'Visual roadmap and worked examples for all 12 integer and fractional conversions among Binary, Octal, Decimal, and Hexadecimal.',
      },
      blocks: [
        {
          heading: 'Master Conversion Roadmap (All 12 Directions at a Glance)',
          diagram: {
            id: 'num-conversion-roadmap',
            caption: 'Master 12-direction conversion map — notice Binary acts as the fast power-of-2 bridge between Octal and Hexadecimal',
          },
        },
        {
          heading: '1. Any Base ($2, 8, 16$) $\\rightarrow$ Decimal (Base $10$): Positional Expansion',
          paragraphs: [
            'Multiply each integer digit by $r^0, r^1, r^2, \\dots$ moving left from the radix point, and multiply each fractional digit by $r^{-1}, r^{-2}, r^{-3}, \\dots$ moving right from the radix point. Sum all terms.',
          ],
          mathBlocks: [
            {
              label: 'Worked Examples: Binary, Octal & Hexadecimal → Decimal (Integer & Fractional)',
              latex: String.raw`\begin{aligned}
\textbf{Binary } (r = 2): \\
(101101)_2 &= 1\!\cdot\!2^5 + 0\!\cdot\!2^4 + 1\!\cdot\!2^3 + 1\!\cdot\!2^2 + 0\!\cdot\!2^1 + 1\!\cdot\!2^0 = 32 + 8 + 4 + 1 = (45)_{10} \\
(11001101)_2 &= 128 + 64 + 8 + 4 + 1 = (205)_{10} \\
(101.101)_2 &= (4 + 0 + 1) + (1\!\cdot\!2^{-1} + 0\!\cdot\!2^{-2} + 1\!\cdot\!2^{-3}) = 5 + 0.5 + 0.125 = (5.625)_{10} \\
(1110.011)_2 &= (8 + 4 + 2 + 0) + (0 + 0.25 + 0.125) = (14.375)_{10} \\[8pt]
\textbf{Octal } (r = 8): \\
(725)_8 &= 7\!\cdot\!8^2 + 2\!\cdot\!8^1 + 5\!\cdot\!8^0 = 448 + 16 + 5 = (469)_{10} \\
(3472)_8 &= 3\!\cdot\!512 + 4\!\cdot\!64 + 7\!\cdot\!8 + 2\!\cdot\!1 = 1536 + 256 + 56 + 2 = (1850)_{10} \\
(17.24)_8 &= (8 + 7) + \left(\frac{2}{8} + \frac{4}{64}\right) = 15 + 0.25 + 0.0625 = (15.3125)_{10} \\
(56.71)_8 &= (40 + 6) + \left(\frac{7}{8} + \frac{1}{64}\right) = 46 + 0.875 + 0.015625 = (46.890625)_{10} \\[8pt]
\textbf{Hexadecimal } (r = 16): \\
(2AF)_{16} &= 2\!\cdot\!16^2 + 10\!\cdot\!16^1 + 15\!\cdot\!16^0 = 512 + 160 + 15 = (687)_{10} \\
(B4D)_{16} &= 11\!\cdot\!256 + 4\!\cdot\!16 + 13\!\cdot\!1 = 2816 + 64 + 13 = (2893)_{10} \\
(A3.4F)_{16} &= (160 + 3) + \left(\frac{4}{16} + \frac{15}{256}\right) = 163 + 0.25 + 0.05859375 = (163.30859375)_{10} \\
(1C.B2)_{16} &= (16 + 12) + \left(\frac{11}{16} + \frac{2}{256}\right) = 28 + 0.6875 + 0.0078125 = (28.6953125)_{10}
\end{aligned}`,
            },
          ],
        },
        {
          heading: '2. Decimal (Base $10$) $\\rightarrow$ Any Base ($2, 8, 16$): Divide Integer / Multiply Fraction',
          steps: [
            'Integer Part: Repeatedly divide the integer part by target base $r$, recording remainders until quotient is $0$. Read remainders from BOTTOM to TOP (last remainder $=$ MSB).',
            'Fractional Part: Repeatedly multiply ONLY the fractional part by target base $r$, recording the integer carry generated each step. Stop when the fractional part becomes $0$ (or after the required precision). Read integer carries from TOP to BOTTOM.',
            'Combine both parts around the radix point.',
          ],
          mathBlocks: [
            {
              label: 'Worked Examples: Decimal (Integer & Fractional) → Base 2, 8 & 16',
              latex: String.raw`\begin{aligned}
\textbf{1) } (12.625)_{10} \to \text{Binary } (r = 2): \quad
&\begin{cases}
12 \div 2 = 6\text{ r }0,\; 6 \div 2 = 3\text{ r }0,\; 3 \div 2 = 1\text{ r }1,\; 1 \div 2 = 0\text{ r }1 \;\uparrow\; (1100)_2 \\
0.625 \times 2 = \mathbf{1}.25,\;\; 0.25 \times 2 = \mathbf{0}.50,\;\; 0.50 \times 2 = \mathbf{1}.00 \;\downarrow\; (.101)_2
\end{cases} \\
&\implies (12.625)_{10} = (1100.101)_2 \\[8pt]
\textbf{2) } (45.75)_{10} \to \text{Octal } (r = 8): \quad
&45 \div 8 = 5\text{ r }5,\; 5 \div 8 = 0\text{ r }5 \to (55)_8; \quad 0.75 \times 8 = \mathbf{6}.0 \implies (55.6)_8 \\[8pt]
\textbf{3) } (492.8125)_{10} \to \text{Hex } (r = 16): \quad
&492 \div 16 = 30\text{ r }12(C),\; 30 \div 16 = 1\text{ r }14(E),\; 1 \div 16 = 0\text{ r }1 \to (1EC)_{16} \\
&0.8125 \times 16 = \mathbf{13}.0 \;(D) \implies (492.8125)_{10} = (1EC.D)_{16}
\end{aligned}`,
            },
          ],
        },
        {
          heading: '3. Fast Power-of-2 Shortcuts (Binary $\\leftrightarrow$ Octal $\\leftrightarrow$ Hexadecimal)',
          paragraphs: [
            'Because $8 = 2^3$ and $16 = 2^4$, you NEVER need to pass through Decimal when converting among Binary, Octal, and Hexadecimal! Use direct bit-grouping:',
          ],
          diagram: {
            id: 'num-bit-grouping',
            caption: 'Direct 3-bit Octal vs 4-bit Hexadecimal grouping on (1101.101)₂ — notice LEFT zero-padding on integers and RIGHT zero-padding on fractions',
          },
          bullets: [
            'Octal $\\leftrightarrow$ Binary (Groups of $3$ Bits): Replace each octal digit with its $3$-bit binary code. Going Binary $\\rightarrow$ Octal, group integer bits RIGHT-to-LEFT from the point (pad LEFT with $0$s), and fractional bits LEFT-to-RIGHT (pad RIGHT with $0$s).',
            'Hexadecimal $\\leftrightarrow$ Binary (Groups of $4$ Bits): Replace each hex digit with its $4$-bit binary code. Going Binary $\\rightarrow$ Hex, group integer bits RIGHT-to-LEFT (pad LEFT with $0$s) and fractional bits LEFT-to-RIGHT (pad RIGHT with $0$s).',
            'Octal $\\leftrightarrow$ Hexadecimal (Two-Step Bridge via Binary): Never go through Decimal — convert Octal $\\rightarrow$ Binary ($3$-bit groups), then regroup into $4$-bit chunks $\\rightarrow$ Hexadecimal (and vice versa)!',
          ],
          mathBlocks: [
            {
              label: 'Worked Grouping & Bridge Examples',
              latex: String.raw`\begin{aligned}
\text{1) Binary} \to \text{Octal:} &\quad (1101.101)_2 = (\underline{001})(\underline{101})\,.\,(\underline{101})_2 = (15.5)_8 \\[4pt]
\text{2) Binary} \to \text{Hex:} &\quad (1101.101)_2 = (\underline{1101})\,.\,(\underline{1010})_2 = (D.A)_{16} \\[4pt]
\text{3) Octal} \to \text{Hex:} &\quad (25.31)_8 \xrightarrow{3\text{-bit}} (010101.011001)_2 = (\underline{0001})(\underline{0101})\,.\,(\underline{0110})(\underline{0100})_2 = (15.64)_{16} \\[4pt]
\text{4) Hex} \to \text{Octal:} &\quad (1B4.A)_{16} \xrightarrow{4\text{-bit}} (000110110100.1010)_2 = (\underline{110})(\underline{110})(\underline{100})\,.\,(\underline{101})(\underline{000})_2 = (664.5)_8
\end{aligned}`,
            },
          ],
          callout: {
            type: 'warning',
            title: 'Most Common Student Mistake in Fractional Grouping!',
            text: 'For fractional bits, ALWAYS pad extra zeros on the RIGHT, never on the left! Example: $(.11)_2$ in Hexadecimal is $(.1100)_2 = (.C)_{16} = 0.75$, NOT $(.0011)_2 = (.3)_{16}$!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: RADIX COMPLEMENTS & NEGATIVE NUMBER REPRESENTATION
    // =========================================================================
    {
      id: 'c11-num-complements',
      title: '3. Radix Complements (1’s, 2’s, 7’s, 8’s, 15’s, 16’s) & Signed Binary Range',
      readTime: '11 min read',
      seo: {
        slug: 'isc-class-11-radix-complements-1s-2s-8s-16s-signed-range',
        title: '1’s, 2’s, 7’s, 8’s, 15’s & 16’s Complements | ISC Class 11 CS',
        h1: 'Radix Complements & Signed Binary Number Representation',
        description:
          'Master diminished radix (r−1)’s and radix r’s complements, the fast right-to-left 2’s complement shortcut, negative integer representation, and signed n-bit ranges.',
      },
      blocks: [
        {
          heading: 'Diminished Radix Complement $(r - 1)$’s vs Radix Complement $r$’s',
          paragraphs: [
            'Complements allow digital computers to represent negative numbers and perform subtraction using simple addition circuits (eliminating separate subtraction hardware). For any $n$-digit number $P$ in base $r$:',
          ],
          mathBlocks: [
            {
              label: 'General Complement Definitions for an n-Digit Base-r Number P',
              latex: String.raw`(r - 1)\text{'s Complement} = (r^n - 1) - P, \qquad r\text{'s Complement} = r^n - P = \bigl[(r - 1)\text{'s Complement}\bigr] + 1`,
            },
          ],
          table: {
            headers: ['Base ($r$)', 'Diminished Radix Complement: $(r - 1)$’s', 'Radix Complement: $r$’s $= (r - 1)$’s $+ 1$'],
            rows: [
              ['Binary ($r = 2$)', '$1$’s Complement: Subtract each bit from $1$ (simply flip $0 \\leftrightarrow 1$).', '$2$’s Complement: Take $1$’s complement, then add $1$.'],
              ['Octal ($r = 8$)', '$7$’s Complement: Subtract every octal digit from $7$.', '$8$’s Complement: Take $7$’s complement, then add $1$ (in base $8$).'],
              ['Decimal ($r = 10$)', '$9$’s Complement: Subtract every decimal digit from $9$.', '$10$’s Complement: Take $9$’s complement, then add $1$.'],
              ['Hexadecimal ($r = 16$)', '$15$’s Complement: Subtract every hex digit from $F\\;(15)$.', '$16$’s Complement: Take $15$’s complement, then add $1$ (in base $16$).'],
            ],
          },
        },
        {
          heading: '1’s & 2’s Complement Worked Examples + Fast Right-to-Left Shortcut',
          diagram: {
            id: 'num-twos-comp-shortcut',
            caption: 'Fast 2’s complement shortcut: scan right-to-left, keep trailing 0s and the FIRST 1 unchanged, and flip every bit to its left',
          },
          mathBlocks: [
            {
              label: 'Binary 1’s & 2’s Complement + Negative Integer Encoding (−13 in 8-Bit)',
              latex: String.raw`\begin{aligned}
\text{1) } 1\text{c}(10110100)_2 &= (01001011)_2 \qquad [\text{Invert every bit}] \\[6pt]
\text{2) } 2\text{c}(10110010)_2 &= 1\text{c}(10110010)_2 + 1 = (01001101)_2 + 1 = (01001110)_2 \\[6pt]
\text{3) Representing } (-13)_{10} &\text{ in 8-bit 2's Complement:} \\
(+13)_{10} &= (00001101)_2 \;\xrightarrow{1\text{c}}\; (11110010)_2 \;\xrightarrow{+1}\; (11110011)_2 \quad [\text{MSB} = 1 \Rightarrow \text{Negative}]
\end{aligned}`,
            },
          ],
        },
        {
          heading: 'Signed Binary Representations & Range of $n$-Bit 2’s Complement',
          table: {
            headers: ['Signed Representation ($n$ bits)', 'Range Formula', '$8$-Bit Range', 'Zero Representation'],
            rows: [
              ['Sign-Magnitude', '$-(2^{n-1} - 1) \\text{ to } +(2^{n-1} - 1)$', '$-127 \\text{ to } +127$', 'Two zeros: $+0\\;(00000000)$ & $-0\\;(10000000)$'],
              ['$1$’s Complement', '$-(2^{n-1} - 1) \\text{ to } +(2^{n-1} - 1)$', '$-127 \\text{ to } +127$', 'Two zeros: $+0\\;(00000000)$ & $-0\\;(11111111)$'],
              ['$2$’s Complement (Modern CPUs)', '$-2^{n-1} \\text{ to } +(2^{n-1} - 1)$', '$-128 \\text{ to } +127$', 'Unique zero ONLY: $00000000$!'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Why Computers Use $2$’s Complement Over $1$’s Complement',
            text: '(1) Has only ONE unique representation for $0$ (no $-0$ ambiguity). (2) Gives one extra negative number ($-128$ in $8$-bit). (3) Subtraction never needs an extra end-around carry addition step!',
          },
        },
        {
          heading: 'Octal ($7$’s / $8$’s) & Hexadecimal ($15$’s / $16$’s) Complement Examples',
          mathBlocks: [
            {
              label: 'Worked Octal & Hexadecimal Complement Calculations (Class Notes & Worksheet Q7)',
              latex: String.raw`\begin{aligned}
\text{1) } 8\text{'s comp of } (5267)_8: &\quad 7\text{'s comp} = (7777)_8 - (5267)_8 = (2510)_8 \implies 8\text{'s comp} = (2510)_8 + 1 = (2511)_8 \\[6pt]
\text{2) } 8\text{'s comp of } (427)_8: &\quad 7\text{'s comp} = (777)_8 - (427)_8 = (350)_8 \implies 8\text{'s comp} = (350)_8 + 1 = (351)_8 \\[6pt]
\text{3) } 16\text{'s comp of } (2A5F)_{16}: &\quad 15\text{'s comp} = (FFFF)_{16} - (2A5F)_{16} = (D5A0)_{16} \implies 16\text{'s comp} = (D5A1)_{16} \\[6pt]
\text{4) } 16\text{'s comp of } (B2E)_{16}: &\quad 15\text{'s comp} = (FFF)_{16} - (B2E)_{16} = (4D1)_{16} \implies 16\text{'s comp} = (4D2)_{16}
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: BASE ARITHMETIC & COMPLEMENT SUBTRACTION
    // =========================================================================
    {
      id: 'c11-num-arithmetic',
      title: '4. Binary, Octal & Hex Arithmetic + 1’s & 2’s Complement Subtraction',
      readTime: '14 min read',
      seo: {
        slug: 'isc-class-11-binary-octal-hex-arithmetic-complement-subtraction',
        title: 'Binary, Octal, Hex Arithmetic & 1’s/2’s Complement Subtraction | ISC Class 11',
        h1: 'Binary, Octal & Hexadecimal Arithmetic + 1’s & 2’s Complement Subtraction',
        description:
          'Complete guide to Binary +, −, ×, ÷, Octal and Hexadecimal column arithmetic, and 1’s & 2’s complement subtraction with a visual decision flowchart.',
      },
      blocks: [
        {
          heading: '1. Direct Binary Arithmetic Rules ($+, -, \\times, \\div$)',
          table: {
            headers: ['Binary Addition', 'Binary Subtraction', 'Binary Multiplication'],
            rows: [
              ['$0 + 0 = 0$ (carry $0$)', '$0 - 0 = 0$ (borrow $0$)', '$0 \\times 0 = 0$'],
              ['$0 + 1 = 1$ (carry $0$)', '$1 - 0 = 1$ (borrow $0$)', '$0 \\times 1 = 0$'],
              ['$1 + 0 = 1$ (carry $0$)', '$1 - 1 = 0$ (borrow $0$)', '$1 \\times 0 = 0$'],
              ['$1 + 1 = 0$ (carry $1 \\to 10_2$)', '$0 - 1 = 1$ (borrow $1 \\to 10_2 - 1 = 1$)', '$1 \\times 1 = 1$'],
              ['$1 + 1 + 1 = 1$ (carry $1 \\to 11_2$)', 'Borrow from next higher column $= 2$', 'Shift left & add partial products'],
            ],
          },
          mathBlocks: [
            {
              label: 'Worked Direct Binary Arithmetic (Addition, Multiplication & Division)',
              latex: String.raw`\begin{aligned}
\text{1) Addition:} &\quad (1011)_2 + (1101)_2 = (11000)_2 && [11 + 13 = 24] \\[4pt]
\text{2) Multiplication [Specimen Q4(v)]:} &\quad (1101)_2 \times (111)_2 = 1101 + 11010 + 110100 = (1011011)_2 && [13 \times 7 = 91] \\[4pt]
\text{3) Division:} &\quad (11100)_2 \div (11)_2 \implies \text{Quotient} = (1001)_2,\;\; \text{Remainder} = (1)_2 && [28 = 3 \times 9 + 1]
\end{aligned}`,
            },
          ],
        },
        {
          heading: '2. Binary Subtraction Using $1$’s Complement & $2$’s Complement (High-Frequency ISC Q!)',
          paragraphs: [
            'To compute $A - B$ using complements, ALWAYS pad both $A$ and $B$ with leading zeros first so they have the EXACT SAME bit-width $n$!',
          ],
          diagram: {
            id: 'num-comp-sub-flowchart',
            caption: 'Decision flowchart for 1’s Complement vs 2’s Complement subtraction — check the end carry to determine sign and final step',
          },
          mathBlocks: [
            {
              label: 'Worked Complement Subtraction Examples (Positive, Negative & Specimen Paper Q4(iv))',
              latex: String.raw`\begin{aligned}
\textbf{1) 1's Comp (Positive): } (1111)_2 - (1010)_2 &\quad [15 - 10 = +5] \\
1\text{c}(1010) = 0101 \implies 1111 + 0101 &= [\mathbf{1}]\,0100 \xrightarrow{\text{add carry } +1} +(0101)_2 \\[8pt]
\textbf{2) 1's Comp (Negative): } (1001)_2 - (1101)_2 &\quad [9 - 13 = -4] \\
1\text{c}(1101) = 0010 \implies 1001 + 0010 &= [\mathbf{0}]\,1011 \xrightarrow{-1\text{c}(1011)} -(0100)_2 \\[8pt]
\textbf{3) 2's Comp (Positive): } (1001)_2 - (0110)_2 &\quad [9 - 6 = +3] \\
2\text{c}(0110) = 1010 \implies 1001 + 1010 &= [\mathbf{1}]\,0011 \xrightarrow{\text{discard carry}} +(0011)_2 \\[8pt]
\textbf{4) Specimen Q4(iv) (1's Comp): } (1101)_2 - (11)_2 &\quad [\text{Pad } 11 \to 0011;\; 13 - 3 = +10] \\
1\text{c}(0011) = 1100 \implies 1101 + 1100 &= [\mathbf{1}]\,1001 \xrightarrow{\text{add carry } +1} +(1010)_2
\end{aligned}`,
            },
          ],
        },
        {
          heading: '3. Octal (Base $8$) & Hexadecimal (Base $16$) Addition and Subtraction',
          bullets: [
            'Base-$r$ Addition Rule: Add column digits in decimal. If column sum $S \\ge r$, write $(S \\bmod r)$ and carry $\\lfloor S / r \\rfloor$ to the next left column.',
            'Base-$r$ Subtraction Rule: If top digit $<$ bottom digit, borrow $1$ from the next left column — that borrowed $1$ adds $+r$ (i.e., $+8$ in Octal, $+16$ in Hexadecimal) to the current column!',
          ],
          mathBlocks: [
            {
              label: 'Worked Octal & Hexadecimal Column Arithmetic',
              latex: String.raw`\begin{aligned}
\text{1) Octal Add: } (745)_8 + (134)_8 &\implies \text{Cols: } 5+4=9\,(1\text{ c}1),\; 4+3+1=8\,(0\text{ c}1),\; 7+1+1=9\,(1\text{ c}1) = (1101)_8 \\[6pt]
\text{2) Octal Sub: } (543)_8 - (267)_8 &\implies \text{Cols: } (3+8)-7=4,\; (3+8)-6=5,\; 4-2=2 = (254)_8 \\[6pt]
\text{3) Hex Add: } (1A3)_{16} + (2F)_{16} &\implies \text{Cols: } 3+15=18\,(2\text{ c}1),\; 10+2+1=13\,(D),\; 1+0=1 = (1D2)_{16} \\[6pt]
\text{4) Hex Sub: } (2B4)_{16} - (1A9)_{16} &\implies \text{Cols: } (4+16)-9=11\,(B),\; A-A=0,\; 2-1=1 = (10B)_{16}
\end{aligned}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: FLOATING-POINT REPRESENTATION & IEEE 754 STANDARD
    // =========================================================================
    {
      id: 'c11-num-ieee754',
      title: '5. Floating-Point Normalization & IEEE 754 (Half, Single, Double, Subnormals & Special Cases)',
      readTime: '14 min read',
      seo: {
        slug: 'isc-class-11-ieee-754-floating-point-half-single-double-precision',
        title: 'IEEE 754 Floating-Point Representation (Half, Single, Double) | ISC Class 11',
        h1: 'Floating-Point Normalization & IEEE 754 Standard (16-Bit, 32-Bit & 64-Bit)',
        description:
          'Visual IEEE 754 bit-field layouts, implicit vs explicit normalization, bias calculations, subnormal numbers, Infinity, and NaN with worked ISC Class 11 examples.',
      },
      blocks: [
        {
          heading: 'IEEE 754 Floating-Point Format Structure',
          paragraphs: [
            'Real (floating-point) numbers in Java (`float` and `double`) follow the IEEE 754 standard. Every floating-point number is split into three binary fields: Sign Bit ($S$), Biased Exponent ($E$), and Mantissa / Fraction ($M$).',
          ],
          diagram: {
            id: 'num-ieee754-layout',
            caption: 'IEEE 754 Half (16-bit), Single (32-bit), and Double (64-bit) precision layouts with a concrete 32-bit encoding of (1001.101)₂',
          },
          mathBlocks: [
            {
              label: 'Normalized IEEE 754 Scientific Value & Bias Formula',
              latex: String.raw`\text{Value} = (-1)^S \times (1.M)_2 \times 2^{e}, \qquad E = e + \text{Bias}, \qquad \text{Bias} = 2^{k - 1} - 1`,
            },
          ],
          table: {
            headers: ['IEEE 754 Format', 'Total Bits', 'Sign ($S$)', 'Exponent ($E$, $k$ bits)', 'Bias ($2^{k-1} - 1$)', 'Mantissa ($M$)', 'Java Type'],
            rows: [
              ['Half-Precision', '$16$ bits', '$1$ bit', '$5$ bits', '$15$', '$10$ bits', '— (GPU / ML)'],
              ['Single-Precision', '$32$ bits', '$1$ bit', '$8$ bits', '$127$', '$23$ bits', '`float`'],
              ['Double-Precision', '$64$ bits', '$1$ bit', '$11$ bits', '$1023$', '$52$ bits', '`double`'],
            ],
          },
        },
        {
          heading: 'Implicit vs Explicit Normalization & Worked IEEE 754 Conversions',
          bullets: [
            'Implicit Normalization (Standard IEEE 754): Every non-zero normal binary number shifts its binary point until exactly ONE non-zero digit ($1$) sits to the left of the point: $1.M \\times 2^e$. Because that leading "$1.$" is ALWAYS $1$, IEEE 754 hides (omits) it from storage — gaining $1$ free bit of precision! Only bits AFTER the binary point are stored in $M$ (padded right with zeros).',
            'Explicit Normalization (Extended / Non-Hidden Formats): The leading bit "$1$" BEFORE the binary point is explicitly stored as the first bit of the significand field (used historically in x87 $80$-bit extended precision). In standard IEEE 754 exams, ALWAYS normalize to $1.M \\times 2^e$ and state clearly that the leading $1$ is implicit (hidden).',
          ],
          mathBlocks: [
            {
              label: 'Step-by-Step IEEE 754 Conversions (Half, Single & Double Precision)',
              latex: String.raw`\begin{aligned}
\textbf{1) Half (16-bit, Bias 15): } (101.101)_2 &= 1.01101 \times 2^2 \implies S = 0,\;\; E = 2 + 15 = 17 = (10001)_2 \\
&\implies \underbrace{0}_{S}\;\underbrace{10001}_{E}\;\underbrace{0110100000}_{M\,(10\text{ bits})} \\[8pt]
\textbf{2) Single (32-bit, Bias 127): } (1001.101)_2 &= 1.001101 \times 2^3 \implies S = 0,\;\; E = 3 + 127 = 130 = (10000010)_2 \\
&\implies \underbrace{0}_{S}\;\underbrace{10000010}_{E}\;\underbrace{00110100000000000000000}_{M\,(23\text{ bits})} \\[8pt]
\textbf{3) Double (64-bit, Bias 1023): } (110101.10101)_2 &= 1.1010110101 \times 2^5 \implies S = 0,\;\; E = 5 + 1023 = 1028 = (10000000100)_2 \\
&\implies \underbrace{0}_{S}\;\underbrace{10000000100}_{E}\;\underbrace{1010110101000\dots000}_{M\,(52\text{ bits, }42\text{ trailing }0\text{s})}
\end{aligned}`,
            },
          ],
        },
        {
          heading: 'Special Cases in IEEE 754: Zero, Subnormal (Denormal), Infinity & NaN',
          table: {
            headers: ['Special Value', 'Exponent Field ($E$)', 'Mantissa Field ($M$)', 'Meaning / Formula'],
            rows: [
              ['Zero ($+0$ / $-0$)', 'All $0$s ($000\\dots0$)', 'All $0$s ($000\\dots0$)', '$S = 0$ gives $+0.0$; $S = 1$ gives $-0.0$.'],
              ['Subnormal (Denormal) Numbers', 'All $0$s ($000\\dots0$)', 'Non-zero ($M \\ne 0$)', 'Leading bit becomes $0$ ($0.M$) with fixed exponent $(1 - \\text{Bias})$: $(-1)^S \\times 0.M \\times 2^{-126}$ (Single) or $2^{-1022}$ (Double). Prevents sudden underflow!'],
              ['Infinity ($+\\infty$ / $-\\infty$)', 'All $1$s ($111\\dots1$)', 'All $0$s ($000\\dots0$)', 'Produced by overflow or $1.0 / 0.0$ ($S = 0 \\to +\\infty,\\; S = 1 \\to -\\infty$).'],
              ['NaN (Not a Number)', 'All $1$s ($111\\dots1$)', 'Non-zero ($M \\ne 0$)', 'Produced by undefined ops like $0.0 / 0.0$ or `Math.sqrt(-9)`.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Important Precision Note on Small Binary Fractions (Exercise Q40–Q41)',
            text: 'Numbers like $(0.000110)_2 = 1.1 \\times 2^{-4}$ have unbiased exponent $e = -4$, which is STILL well inside the NORMAL range of Single Precision (min normal $e = -126$) and Double Precision (min normal $e = -1022$)! So $(0.000110)_2$ is stored as a NORMAL number ($E = 127 - 4 = 123 = 01111011_2$, $M = 100\\dots0$). True subnormal encoding triggers ONLY when $|x| < 2^{-126}$ (Single) or $|x| < 2^{-1022}$ (Double) — where $E = 00000000$ and $\\text{value} = 0.M \\times 2^{1 - \\text{Bias}}$.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: CHARACTER ENCODINGS (ASCII, ISCII & UNICODE)
    // =========================================================================
    {
      id: 'c11-num-character-encodings',
      title: '6. Character Encodings: ASCII, ISCII & Unicode (UTF-8, UTF-16, UTF-32)',
      readTime: '8 min read',
      seo: {
        slug: 'isc-class-11-character-encodings-ascii-iscii-unicode',
        title: 'ASCII, ISCII & Unicode (UTF-8, UTF-16, UTF-32) | ISC Class 11 CS',
        h1: 'Character Encodings: ASCII, ISCII & Unicode Explained',
        description:
          'Compare ASCII, ISCII, and Unicode (UTF-8, UTF-16, UTF-32) with bit widths, code point ranges, and ISC Specimen Paper answers.',
      },
      blocks: [
        {
          heading: 'Why Character Encoding Schemes Exist',
          paragraphs: [
            'Computers store everything internally as binary $0$s and $1$s. A character encoding scheme assigns a unique numeric code (code point) to every letter, digit, punctuation mark, and control signal so text can be stored, processed, and exchanged reliably across devices.',
          ],
          table: {
            headers: ['Feature', 'ASCII', 'ISCII', 'Unicode'],
            rows: [
              ['Full Form', 'American Standard Code for Information Interchange', 'Indian Script Code for Information Interchange', 'Universal Coded Character Set'],
              ['Bit Width', '$7$-bit (Standard); $8$-bit (Extended ASCII)', '$8$-bit encoding', 'Variable / Multi-byte (UTF-8, UTF-16, UTF-32; Java `char` uses $16$-bit UTF-16)'],
              ['Characters Supported', '$2^7 = 128$ chars ($0$–$127$); Extended: $2^8 = 256$ ($0$–$255$)', '$256$ code points ($0$–$127$ ASCII $+$ $128$–$255$ Indic)', '$1{,}114{,}112$ code points ($160{,}755+$ assigned characters globally)'],
              ['Scripts / Languages', 'English alphabets, digits, basic symbols & control codes ONLY.', 'English (lower half $0$–$127$) $+$ $10$ Indian Brahmi-derived scripts (Devanagari, Bengali, Gujarati, Gurmukhi, Tamil, Telugu, Kannada, Malayalam, Oriya, Assamese).', 'Nearly all living & historic writing systems worldwide $+$ mathematical symbols & emojis.'],
              ['Standardized By', 'ANSI (USA, 1963)', 'BIS — Bureau of Indian Standards (1991)', 'Unicode Consortium (superset of ASCII)'],
            ],
          },
        },
        {
          heading: 'Unicode Transformation Formats (UTF-8, UTF-16, UTF-32) & ISC Key Points',
          bullets: [
            'Backward Compatibility: The first $128$ code points of Unicode (`U+0000` to `U+007F`) are IDENTICAL to $7$-bit ASCII (e.g., `\'A\'` $= 65 = \\text{0x0041}$, `\'a\'` $= 97 = \\text{0x0061}$, `\'0\'` $= 48 = \\text{0x0030}$, Space $= 32 = \\text{0x0020}$).',
            'UTF-8: Variable-length encoding ($1$ to $4$ bytes per character). ASCII characters take just $1$ byte — dominant encoding on the Web (HTML, JSON, Linux).',
            'UTF-16: Uses $2$ bytes ($16$ bits) for all Basic Multilingual Plane characters (and $4$ bytes via surrogate pairs for rare symbols/emojis). Used internally by Java’s `char` and `String`!',
            'UTF-32: Fixed-length $4$ bytes ($32$ bits) per character — fastest random indexing, highest memory usage.',
            'ISCII Significance: Allowed a single phonetic keyboard layout (INSCRIPT) to type seamlessly across Indian regional scripts before Unicode absorbed Indic scripts into dedicated code blocks (e.g., Devanagari `U+0900`–`U+097F`, Bengali `U+0980`–`U+09FF`).',
          ],
          callout: {
            type: 'tip',
            title: 'ISC Specimen Paper Q1(c): Differentiate Between ASCII and Unicode',
            text: '1) ASCII is a $7$-bit code representing $128$ characters limited mainly to English, whereas Unicode is a universal multi-byte encoding ($16$-bit UTF-16 in Java) representing characters from virtually all world languages.\n2) ASCII uses decimal codes $0$–$127$, whereas Unicode uses hexadecimal code points (`U+0000` to `U+10FFFF`) and is a superset of ASCII.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: COMPLETE SOLVED EXERCISE BANK (ALL 42 + 10 DRIVE EXERCISES + MCQS)
    // =========================================================================
    {
      id: 'c11-num-solved-exercises',
      title: '7. Complete Solved Exercise Bank (All 42 Exercises + Test Q1–Q10 + MCQs)',
      readTime: '25 min read',
      seo: {
        slug: 'isc-class-11-number-systems-solved-exercises-mcqs',
        title: 'ISC Class 11 Number Systems Solved Exercises & MCQs | Pi & Pixels',
        h1: 'ISC Class 11 Number Systems — 52 Solved Practice Exercises & 10 Board MCQs',
        description:
          'Verified solutions to 42 Number System & IEEE 754 exercises, a 10-question test paper, and 10 ISC Class 11 Board MCQs.',
      },
      blocks: [
        {
          heading: 'Part A: Exercise on Number System — Conversions (Q1 – Q24 Solved)',
          qa: [
            {
              question: 'Q1 – Q6: Any Base $\\rightarrow$ Decimal (Integer & Floating Point)\n1) $(101101)_2,\\; (111010)_2$\n2) $(1101.101)_2,\\; (101.011)_2$\n3) $(157)_8,\\; (314)_8$\n4) $(25.31)_8,\\; (76.45)_8$\n5) $(2F)_{16},\\; (A3)_{16}$\n6) $(A.B)_{16},\\; (1F.8)_{16}$',
              answer: '1) a. $(45)_{10}$   |   b. $(58)_{10}$\n2) a. $(13.625)_{10}$   |   b. $(5.375)_{10}$\n3) a. $(111)_{10}$   |   b. $(204)_{10}$\n4) a. $(21.390625)_{10}$   |   b. $(62.578125)_{10}$\n5) a. $(47)_{10}$   |   b. $(163)_{10}$\n6) a. $(10.6875)_{10}$   |   b. $(31.5)_{10}$',
            },
            {
              question: 'Q7 – Q12: Decimal $\\rightarrow$ Binary, Octal & Hexadecimal (Integer & Floating Point)\n7) $(45)_{10},\\; (98)_{10} \\to \\text{Base } 2$\n8) $(12.625)_{10},\\; (45.75)_{10} \\to \\text{Base } 2$\n9) $(98)_{10},\\; (200)_{10} \\to \\text{Base } 8$\n10) $(45.75)_{10},\\; (23.125)_{10} \\to \\text{Base } 8$\n11) $(255)_{10},\\; (450)_{10} \\to \\text{Base } 16$\n12) $(26.625)_{10},\\; (18.5)_{10} \\to \\text{Base } 16$',
              answer: '7) a. $(101101)_2$   |   b. $(1100010)_2$\n8) a. $(1100.101)_2$   |   b. $(101101.11)_2$\n9) a. $(142)_8$   |   b. $(310)_8$\n10) a. $(55.6)_8$   |   b. $(27.1)_8$\n11) a. $(FF)_{16}$   |   b. $(1C2)_{16}$\n12) a. $(1A.A)_{16}$   |   b. $(12.8)_{16}$',
            },
            {
              question: 'Q13 – Q18: Cross-Base Integer Conversions (Binary $\\leftrightarrow$ Octal $\\leftrightarrow$ Hex)\n13) $(157)_8,\\; (314)_8 \\to \\text{Base } 2$\n14) $(2F)_{16},\\; (A3)_{16} \\to \\text{Base } 2$\n15) $(101101)_2,\\; (111010)_2 \\to \\text{Base } 8$\n16) $(101101)_2,\\; (111010)_2 \\to \\text{Base } 16$\n17) $(157)_8,\\; (314)_8 \\to \\text{Base } 16$\n18) $(2F)_{16},\\; (A3)_{16} \\to \\text{Base } 8$',
              answer: '13) a. $(1101111)_2$   |   b. $(11001100)_2$\n14) a. $(101111)_2$   |   b. $(10100011)_2$\n15) a. $(55)_8$   |   b. $(72)_8$\n16) a. $(2D)_{16}$   |   b. $(3A)_{16}$\n17) a. $(6F)_{16}$   |   b. $(CC)_{16}$\n18) a. $(57)_8$   |   b. $(243)_8$',
            },
            {
              question: 'Q19 – Q24: Cross-Base Floating-Point Conversions (Binary $\\leftrightarrow$ Octal $\\leftrightarrow$ Hex)\n19) $(25.31)_8,\\; (76.45)_8 \\to \\text{Base } 2$\n20) $(A.B)_{16},\\; (1F.8)_{16} \\to \\text{Base } 2$\n21) $(1101.101)_2,\\; (101.011)_2 \\to \\text{Base } 8$\n22) $(1101.101)_2,\\; (101.011)_2 \\to \\text{Base } 16$\n23) $(25.31)_8,\\; (76.45)_8 \\to \\text{Base } 16$\n24) $(A.B)_{16},\\; (1F.8)_{16} \\to \\text{Base } 8$',
              answer: '19) a. $(10101.011001)_2$   |   b. $(111110.100101)_2$\n20) a. $(1010.1011)_2$   |   b. $(11111.1)_2$ (or $11111.1000_2$)\n21) a. $(15.5)_8$   |   b. $(5.3)_8$\n22) a. $(D.A)_{16}$   |   b. $(5.6)_{16}$\n23) a. $(15.64)_{16}$   |   b. $(3E.94)_{16}$\n24) a. $(12.54)_8$   |   b. $(37.4)_8$',
            },
          ],
        },
        {
          heading: 'Part B: Exercise on Number System — Arithmetic & Complements (Q25 – Q34 Solved)',
          qa: [
            {
              question: 'Q25 – Q28: Binary $+, -, \\times, \\div$\n25) a. $(1011)_2 + (1101)_2$   |   b. $(1110)_2 + (101)_2$\n26) a. $(1101)_2 - (1001)_2$   |   b. $(11000)_2 - (1010)_2$\n27) a. $(101)_2 \\times (11)_2$   |   b. $(110)_2 \\times (10)_2$\n28) a. $(10110)_2 \\div (10)_2$   |   b. $(11100)_2 \\div (11)_2$',
              answer: '25) a. $(11000)_2$   |   b. $(10011)_2$\n26) a. $(0100)_2$   |   b. $(1110)_2$\n27) a. $(1111)_2$   |   b. $(1100)_2$\n28) a. $(1011)_2\\;(R = 0)$   |   b. Quotient $= (1001)_2$, Remainder $= (1)_2$',
            },
            {
              question: 'Q29 & Q30: $1$’s & $2$’s Complement Subtraction\n29a) $(1001)_2 - (1101)_2$ using $1$’s complement\n29b) $(1111)_2 - (1010)_2$ using $1$’s complement\n30a) $(1001)_2 - (0110)_2$ using $2$’s complement\n30b) $(1110)_2 - (1011)_2$ using $2$’s complement',
              answer: '29a) $1001 + 0010 = 1011$ (no carry $\\to$ negative) $\\implies -(0100)_2$\n29b) $1111 + 0101 = [1]0100 \\to$ add carry $1 \\implies +(0101)_2$\n30a) $1001 + 1010 = [1]0011 \\to$ discard carry $\\implies +(0011)_2$\n30b) $1110 + 0101 = [1]0011 \\to$ discard carry $\\implies +(0011)_2$',
            },
            {
              question: 'Q31 – Q34: Octal & Hexadecimal Arithmetic\n31) a. $(745)_8 + (134)_8$   |   b. $(256)_8 + (521)_8$\n32) a. $(70)_8 - (25)_8$   |   b. $(543)_8 - (267)_8$\n33) a. $(1A3)_{16} + (2F)_{16}$   |   b. $(FF)_{16} + (1C)_{16}$\n34) a. $(9F)_{16} - (3C)_{16}$   |   b. $(2B4)_{16} - (1A9)_{16}$',
              answer: '31) a. $(1101)_8$   |   b. $(777)_8$\n32) a. $(43)_8$   |   b. $(254)_8$\n33) a. $(1D2)_{16}$   |   b. $(11B)_{16}$\n34) a. $(63)_{16}$   |   b. $(10B)_{16}$',
            },
          ],
        },
        {
          heading: 'Part C: Exercise on Number System — IEEE 754 (Q35 – Q42 Solved)',
          qa: [
            {
              question: 'Q35 – Q37: Half ($16$-bit), Single ($32$-bit) & Double ($64$-bit) Precision\n35) $(1.1011)_2$ and $(101.101)_2 \\to$ Half-Precision\n36) $(1.1011)_2$ and $(1001.101)_2 \\to$ Single-Precision\n37) $(1.110101)_2$ and $(110101.10101)_2 \\to$ Double-Precision',
              answer: 'Bit encodings ($S \\mid E \\mid M$):',
              mathLabel: 'IEEE 754 Solutions Q35 – Q37',
              math: String.raw`\begin{aligned}
\text{35a) } &(1.1011)_2 \text{ [Half, } e=0, E=15\text{]:} && 0 \;\mid\; 01111 \;\mid\; 1011000000 \\
\text{35b) } &(101.101)_2 \text{ [Half, } e=2, E=17\text{]:} && 0 \;\mid\; 10001 \;\mid\; 0110100000 \\
\text{36a) } &(1.1011)_2 \text{ [Single, } e=0, E=127\text{]:} && 0 \;\mid\; 01111111 \;\mid\; 10110000000000000000000 \\
\text{36b) } &(1001.101)_2 \text{ [Single, } e=3, E=130\text{]:} && 0 \;\mid\; 10000010 \;\mid\; 00110100000000000000000 \\
\text{37a) } &(1.110101)_2 \text{ [Double, } e=0, E=1023\text{]:} && 0 \;\mid\; 01111111111 \;\mid\; 110101\underbrace{0\dots0}_{46\text{ zeros}} \\
\text{37b) } &(110101.10101)_2 \text{ [Double, } e=5, E=1028\text{]:} && 0 \;\mid\; 10000000100 \;\mid\; 1010110101\underbrace{0\dots0}_{42\text{ zeros}}
\end{aligned}`,
            },
            {
              question: 'Q38 – Q42: Explicit/Implicit Normalization, Subnormals & Special Cases\n38) $(1011.110)_2$ [Single], $(11101.01)_2$ [Double]\n39) $(1.11011)_2$ [Half], $(1101.01)_2$ [Single]\n40) $(0.000110)_2$ & $(0.000001)_2$ [Single]\n41) $(0.0000101)_2$ & $(0.000000101)_2$ [Double]\n42) $(0)_2$ [Single] and $+\\infty$ [Double]',
              answer: '38a) $1.011110 \\times 2^3 \\to E = 130\\;(10000010)$; Implicit $M = 011110\\dots0$ (Explicit significand starts with $1$: $1011110\\dots0$)\n38b) $1.110101 \\times 2^4 \\to E = 1027\\;(10000000011)$; Implicit $M = 110101\\dots0$\n39a) $0 \\mid 01111 \\mid 1101100000$ (Half, $e=0, E=15$)\n39b) $0 \\mid 10000010 \\mid 10101000000000000000000$ (Single, $e=3, E=130$)\n40a) $1.1 \\times 2^{-4}$ (Normal in Single! $E = 123 = 01111011,\\; M = 100\\dots0$)\n40b) $1.0 \\times 2^{-6}$ (Normal in Single! $E = 121 = 01111001,\\; M = 000\\dots0$) [Subnormals occur only below $2^{-126}$]\n41a) $1.01 \\times 2^{-5}$ (Normal in Double! $E = 1018 = 01111111010,\\; M = 010\\dots0$)\n41b) $1.01 \\times 2^{-7}$ (Normal in Double! $E = 1016 = 01111111000,\\; M = 010\\dots0$) [Subnormals occur only below $2^{-1022}$]\n42a) $+0$ (Single): $0 \\mid 00000000 \\mid 00000000000000000000000$\n42b) $+\\infty$ (Double): $0 \\mid 11111111111 \\mid 000\\dots0$ ($52$ zeros); NaN has $E = \\text{all } 1\\text{s}$ & $M \\ne 0$.',
            },
          ],
        },
        {
          heading: 'Part D: Number System Test Paper (Q1 – Q10 Solved)',
          qa: [
            {
              question: 'Test Q1 & Q2 (Decimal $\\leftrightarrow$ Bases $2, 8, 16$):\nQ1: $145_{10} \\to B_2 \\mid 372_{10} \\to B_8 \\mid 1845_{10} \\to B_{16} \\mid 58.625_{10} \\to B_2 \\mid 214.375_{10} \\to B_8 \\mid 492.8125_{10} \\to B_{16}$\nQ2: $1011011_2 \\mid 564_8 \\mid 3A7_{16} \\mid 10110.101_2 \\mid 145.2_8 \\mid 3A.C_{16} \\to \\text{Base } 10$',
              answer: 'Q1: 1) $(10010001)_2$ | 2) $(564)_8$ | 3) $(735)_{16}$ | 4) $(111010.101)_2$ | 5) $(326.3)_8$ | 6) $(1EC.D)_{16}$\nQ2: 1) $91$ | 2) $372$ | 3) $935$ | 4) $22.625$ | 5) $101.25$ | 6) $58.75$',
            },
            {
              question: 'Test Q3, Q4 & Q5 (Octal $\\leftrightarrow$ Binary $\\leftrightarrow$ Hexadecimal):\nQ3: $625_8 \\to B_2 \\mid 375.4_8 \\to B_2 \\mid 11011010_2 \\to B_8 \\mid 1101011.011_2 \\to B_8$\nQ4: $8D4_{16} \\to B_2 \\mid F2C.9_{16} \\to B_2 \\mid 1011100101_2 \\to B_{16} \\mid 10111010.1101_2 \\to B_{16}$\nQ5: $472_8 \\to B_{16} \\mid 527.6_8 \\to B_{16} \\mid 1F6_{16} \\to B_8 \\mid 1B4.A_{16} \\to B_8$',
              answer: 'Q3: 1) $(110010101)_2$ | 2) $(11111101.1)_2$ | 3) $(332)_8$ | 4) $(153.3)_8$\nQ4: 1) $(100011010100)_2$ | 2) $(111100101100.1001)_2$ | 3) $(2E5)_{16}$ | 4) $(BA.D)_{16}$\nQ5: 1) $(13A)_{16}$ | 2) $(157.C)_{16}$ | 3) $(766)_8$ | 4) $(664.5)_8$',
            },
            {
              question: 'Test Q6 – Q10 (Complements & Base Arithmetic):\nQ6: $1$’s & $2$’s comp of $(11010110)_2$\nQ7: $8$’s comp of $(427)_8$; $16$’s comp of $(B2E)_{16}$\nQ8: $(11011)_2 + (1010)_2$; $(10110)_2 - (1101)_2$\nQ9: $(456)_8 + (235)_8$; $(712)_8 - (345)_8$\nQ10: $(A4C)_{16} + (2F5)_{16}$; $(9C4)_{16} - (3E8)_{16}$',
              answer: 'Q6: $1$’s comp $= (00101001)_2$ | $2$’s comp $= (00101010)_2$\nQ7: $7$’s $= (350)_8 \\to 8$’s $= (351)_8$  |  $15$’s $= (4D1)_{16} \\to 16$’s $= (4D2)_{16}$\nQ8: $(100101)_2$ and $(1001)_2$\nQ9: $(713)_8$ and $(345)_8$\nQ10: $(D41)_{16}$ and $(5DC)_{16}$',
            },
          ],
        },
        {
          heading: 'Part E: 10 Quick ISC Board MCQs (Numbers, Complements & Encodings)',
          qa: [
            {
              question: 'MCQ 1. What is the range of signed integers represented in $8$-bit $2$’s complement?\n(a) $-127$ to $+127$   (b) $-128$ to $+127$   (c) $0$ to $255$   (d) $-256$ to $+255$',
              answer: 'Correct Option: (b) $-128$ to $+127$ (formula: $-2^{n-1}$ to $2^{n-1} - 1$).',
            },
            {
              question: 'MCQ 2. How many binary bits are equivalent to one hexadecimal digit ($1$ nibble)?\n(a) $2$   (b) $3$   (c) $4$   (d) $8$',
              answer: 'Correct Option: (c) $4$.',
            },
            {
              question: 'MCQ 3. Which of the following is NOT a valid octal number?\n(a) $(705)_8$   (b) $(123)_8$   (c) $(678)_8$   (d) $(456)_8$',
              answer: 'Correct Option: (c) $(678)_8$ — digit $8$ does not exist in base $8$ (valid digits: $0$–$7$).',
            },
            {
              question: 'MCQ 4. What is the $2$’s complement of $(101000)_2$?\n(a) $010111$   (b) $011000$   (c) $101001$   (d) $010110$',
              answer: 'Correct Option: (b) $(011000)_2$ (keep trailing $1000$, flip left $10 \\to 01$).',
            },
            {
              question: 'MCQ 5. In IEEE 754 Single-Precision ($32$-bit), the Exponent bias is:\n(a) $15$   (b) $127$   (c) $128$   (d) $1023$',
              answer: 'Correct Option: (b) $127$ ($8$ exponent bits $\\implies 2^{8-1} - 1 = 127$).',
            },
            {
              question: 'MCQ 6. An IEEE 754 number with all Exponent bits $= 1$ and all Mantissa bits $= 0$ represents:\n(a) Zero   (b) Subnormal number   (c) Infinity ($\\pm\\infty$)   (d) NaN',
              answer: 'Correct Option: (c) Infinity ($\\pm\\infty$).',
            },
            {
              question: 'MCQ 7. ISCII is an $8$-bit character encoding specifically developed for:\n(a) European languages   (b) Indian Brahmi-derived scripts   (c) Binary arithmetic   (d) Floating-point numbers',
              answer: 'Correct Option: (b) Indian Brahmi-derived scripts (Indian Script Code for Information Interchange).',
            },
            {
              question: 'MCQ 8. Which Unicode Transformation Format is used internally by Java’s `char` data type?\n(a) UTF-8   (b) UTF-16   (c) UTF-32   (d) ASCII-7',
              answer: 'Correct Option: (b) UTF-16 ($16$ bits / $2$ bytes per `char`).',
            },
            {
              question: 'MCQ 9. When subtracting $A - B$ using $1$’s complement, if an end-around carry of $1$ is generated, we:\n(a) Discard the carry   (b) Add $1$ to the LSB of the result   (c) Take $1$’s complement of the result   (d) Mark the result as negative',
              answer: 'Correct Option: (b) Add $1$ to the LSB of the result (and the answer is positive).',
            },
            {
              question: 'MCQ 10. Largest unsigned integer representable using $n$ digits in base $r$ is:\n(a) $r^n$   (b) $r^n - 1$   (c) $r^{n-1}$   (d) $2^n - 1$',
              answer: 'Correct Option: (b) $r^n - 1$.',
            },
          ],
        },
      ],
    },
  ],
};