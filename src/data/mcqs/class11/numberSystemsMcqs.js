export const c11NumberSystemsMcqs = {
  id: 'c11-number-systems',
  title: 'Numbers, Complements, IEEE 754 & Character Encodings',
  shortTitle: 'Number Systems',
  description:
    'Integer & fractional conversions across Binary, Octal, Decimal & Hexadecimal, Binary/Octal/Hex arithmetic, 1’s/2’s/7’s/8’s/15’s/16’s complements, IEEE 754 floating-point representation & ASCII/ISCII/Unicode.',
  questions: [
    // =========================================================================
    // SECTION 1: BASE CONVERSIONS — INTEGER & FRACTIONAL (Q1–Q7)
    // =========================================================================
    {
      id: 'C11-NS-01',
      number: 1,
      question: 'What is the Decimal equivalent of the Binary number (101101)₂?',
      options: [
        '43',
        '45',
        '47',
        '53',
      ],
      correctIndex: 1,
      explanation:
        'Expanding positional powers of 2: 1×32 + 0×16 + 1×8 + 1×4 + 0×2 + 1×1 = 32 + 8 + 4 + 1 = 45.',
    },
    {
      id: 'C11-NS-02',
      number: 2,
      question: 'Convert the Decimal fraction (0.625)₁₀ into its exact Binary equivalent:',
      options: [
        '(0.110)₂',
        '(0.101)₂',
        '(0.011)₂',
        '(0.111)₂',
      ],
      correctIndex: 1,
      explanation:
        'Repeated multiplication by 2: 0.625×2 = 1.25 (1), 0.25×2 = 0.50 (0), 0.50×2 = 1.00 (1). Reading integer parts top-to-bottom gives (0.101)₂.',
    },
    {
      id: 'C11-NS-03',
      number: 3,
      question: 'Convert the Hexadecimal number (2AF)₁₆ into Binary:',
      options: [
        '(1010101111)₂',
        '(1011001111)₂',
        '(1001101111)₂',
        '(1010111101)₂',
      ],
      correctIndex: 0,
      explanation:
        'Replace each hex digit with its 4-bit binary nibble: 2 = 0010, A (10) = 1010, F (15) = 1111 → 0010 1010 1111₂ = (1010101111)₂.',
    },
    {
      id: 'C11-NS-04',
      number: 4,
      question: 'Convert the Octal number (753)₈ directly into its Hexadecimal equivalent:',
      options: [
        '(1DB)₁₆',
        '(1EB)₁₆',
        '(1EC)₁₆',
        '(2EB)₁₆',
      ],
      correctIndex: 1,
      explanation:
        'Expand Octal to 3-bit groups: 7=111, 5=101, 3=011 → 111101011₂. Regroup into 4-bit nibbles from the right: 0001 1110 1011₂ → (1EB)₁₆.',
    },
    {
      id: 'C11-NS-05',
      number: 5,
      question: 'Convert the fractional Binary number (110110.101)₂ into Octal:',
      options: [
        '(66.5)₈',
        '(66.4)₈',
        '(56.5)₈',
        '(65.5)₈',
      ],
      correctIndex: 0,
      explanation:
        'Group bits in 3s outward from the binary point: (110)(110) . (101) → 6, 6 . 5 → (66.5)₈.',
    },
    {
      id: 'C11-NS-06',
      number: 6,
      question: 'What is the Decimal value of the Hexadecimal fraction (0.C)₁₆?',
      options: [
        '0.60',
        '0.75',
        '0.80',
        '0.12',
      ],
      correctIndex: 1,
      explanation:
        'Hex digit C = 12 at position 16⁻¹. Thus (0.C)₁₆ = 12 × 16⁻¹ = 12 / 16 = 3 / 4 = 0.75.',
    },
    {
      id: 'C11-NS-07',
      number: 7,
      question: 'What is the SMALLEST valid radix (base r) in which the number (345)ᵣ can legally exist?',
      options: [
        'Base 5',
        'Base 6',
        'Base 8',
        'Base 10',
      ],
      correctIndex: 1,
      explanation:
        'A base-r number system uses digits 0 through (r − 1). Since the largest digit present is 5, the base must satisfy r > 5, making Base 6 the smallest valid base.',
    },

    // =========================================================================
    // SECTION 2: BINARY, OCTAL & HEXADECIMAL ARITHMETIC (Q8–Q12)
    // =========================================================================
    {
      id: 'C11-NS-08',
      number: 8,
      question: 'Compute the Binary sum:  (10111)₂ + (1101)₂',
      options: [
        '(100010)₂',
        '(100100)₂',
        '(101100)₂',
        '(110100)₂',
      ],
      correctIndex: 1,
      explanation:
        'Column-by-column binary addition (or checking 23 + 13 = 36 = 32 + 4) produces (100100)₂.',
    },
    {
      id: 'C11-NS-09',
      number: 9,
      question: 'Compute the Binary difference:  (10010)₂ − (01101)₂',
      options: [
        '(00101)₂',
        '(00111)₂',
        '(00011)₂',
        '(01001)₂',
      ],
      correctIndex: 0,
      explanation:
        'Borrowing across columns (or checking 18 − 13 = 5) yields (00101)₂.',
    },
    {
      id: 'C11-NS-10',
      number: 10,
      question: 'Compute the Octal sum:  (47)₈ + (35)₈',
      options: [
        '(84)₈',
        '(102)₈',
        '(104)₈',
        '(114)₈',
      ],
      correctIndex: 2,
      explanation:
        'Units column: 7 + 5 = 12 = 1×8 + 4 (write 4, carry 1). Next column: 4 + 3 + 1 = 8 = 1×8 + 0 (write 0, carry 1). Result = (104)₈.',
    },
    {
      id: 'C11-NS-11',
      number: 11,
      question: 'Compute the Hexadecimal sum:  (A9)₁₆ + (3B)₁₆',
      options: [
        '(D4)₁₆',
        '(E4)₁₆',
        '(E3)₁₆',
        '(F4)₁₆',
      ],
      correctIndex: 1,
      explanation:
        'Units column: 9 + B (11) = 20 = 1×16 + 4 (write 4, carry 1). Tens column: A (10) + 3 + 1 = 14 = E. Result = (E4)₁₆.',
    },
    {
      id: 'C11-NS-12',
      number: 12,
      question: 'Compute the Binary product:  (1011)₂ × (101)₂',
      options: [
        '(110111)₂',
        '(111011)₂',
        '(101111)₂',
        '(110101)₂',
      ],
      correctIndex: 0,
      explanation:
        'Partial products: 1011 + (1011 << 2 = 101100) = 110111₂ (check: 11 × 5 = 55 = 32 + 16 + 4 + 2 + 1).',
    },

    // =========================================================================
    // SECTION 3: COMPLEMENTS (1’s, 2’s, 7’s, 8’s, 15’s, 16’s) & SIGNED MATH (Q13–Q21)
    // =========================================================================
    {
      id: 'C11-NS-13',
      number: 13,
      question: 'What is the 1’s complement of the 8-bit binary number 01011010?',
      options: [
        '10100101',
        '10100110',
        '01011011',
        '10101010',
      ],
      correctIndex: 0,
      explanation:
        '1’s complement is obtained by flipping every bit (0 → 1 and 1 → 0): 01011010 becomes 10100101.',
    },
    {
      id: 'C11-NS-14',
      number: 14,
      question: 'What is the 2’s complement of the 8-bit binary number 01011000?',
      options: [
        '10100111',
        '10101000',
        '10101001',
        '01011001',
      ],
      correctIndex: 1,
      explanation:
        '1’s complement = 10100111; adding 1 gives 10101000. (Fast shortcut: copy bits from right up to and including the first 1 → "1000", then flip all remaining left bits "0101" → "1010".)',
    },
    {
      id: 'C11-NS-15',
      number: 15,
      question: 'How is the negative integer −25 represented in an 8-bit Signed 2’s Complement system?',
      options: [
        '10011001',
        '11100110',
        '11100111',
        '11101000',
      ],
      correctIndex: 2,
      explanation:
        '+25 in 8-bit binary is 00011001. Its 1’s complement is 11100110; adding 1 yields 11100111 (−128 + 64 + 32 + 4 + 2 + 1 = −25).',
    },
    {
      id: 'C11-NS-16',
      number: 16,
      question: 'What is the exact range of signed integers representable in an 8-bit 2’s Complement system (matching Java’s byte type)?',
      options: [
        '−127 to +127',
        '−128 to +127',
        '−128 to +128',
        '0 to 255',
      ],
      correctIndex: 1,
      explanation:
        'An n-bit signed 2’s complement system covers [−2^(n−1), +2^(n−1) − 1]. For n = 8, that is −128 to +127.',
    },
    {
      id: 'C11-NS-17',
      number: 17,
      question: 'Subtract (0101)₂ from (1001)₂ using 4-bit 2’s complement addition. What happens to the final carry-out bit?',
      options: [
        'Result is 10100; keep the carry bit as part of the answer',
        '1001 + 1011 = 1 0100; discard the carry-out 1, leaving positive result +(0100)₂',
        '1001 + 1010 = 1 0011; add the carry-out back to LSB',
        'No carry is produced, so take 2’s complement of the sum',
      ],
      correctIndex: 1,
      explanation:
        '2’s complement of 0101 is 1011. Adding 1001 + 1011 gives 1 0100. In 2’s complement subtraction, a carry-out of 1 means the result is positive and the carry is discarded, leaving +(0100)₂ (+4).',
    },
    {
      id: 'C11-NS-18',
      number: 18,
      question: 'Perform (0110)₂ − (1010)₂ using 4-bit 2’s complement arithmetic:',
      options: [
        'Sum = 1100 with no carry → negative; taking 2’s complement gives −(0100)₂',
        'Sum = 1100 with no carry → positive +(1100)₂',
        'Sum = 0100 with carry 1 → +(0100)₂',
        'Sum = 1000 → −(1000)₂',
      ],
      correctIndex: 0,
      explanation:
        '2’s complement of 1010 is 0110. Adding 0110 + 0110 = 1100 with NO carry-out. Absence of carry means the answer is negative in 2’s complement form: −(2’s comp of 1100) = −(0100)₂ (−4).',
    },
    {
      id: 'C11-NS-19',
      number: 19,
      question: 'Find the 7’s complement and 8’s complement of the Octal number (345)₈ respectively:',
      options: [
        '(432)₈  and  (433)₈',
        '(433)₈  and  (434)₈',
        '(532)₈  and  (533)₈',
        '(432)₈  and  (431)₈',
      ],
      correctIndex: 0,
      explanation:
        '7’s complement = (777)₈ − (345)₈ = (432)₈. Adding 1 gives the 8’s complement = (433)₈.',
    },
    {
      id: 'C11-NS-20',
      number: 20,
      question: 'Find the 15’s complement and 16’s complement of the Hexadecimal number (2A7)₁₆ respectively:',
      options: [
        '(D58)₁₆  and  (D59)₁₆',
        '(D68)₁₆  and  (D69)₁₆',
        '(C58)₁₆  and  (C59)₁₆',
        '(D59)₁₆  and  (D5A)₁₆',
      ],
      correctIndex: 0,
      explanation:
        'Subtract each digit from F (15): F−2 = D, F−A = 5, F−7 = 8 → 15’s complement = (D58)₁₆. Adding 1 gives 16’s complement = (D59)₁₆.',
    },
    {
      id: 'C11-NS-21',
      number: 21,
      question: 'Why do modern CPUs universally use 2’s Complement instead of Sign-Magnitude or 1’s Complement for signed integers?',
      options: [
        'Because 2’s Complement supports floating-point numbers natively',
        'Because 2’s Complement has only ONE unique representation for zero (00000000) and requires no end-around carry during addition/subtraction',
        'Because 2’s Complement uses fewer bits than Sign-Magnitude',
        'Because 1’s Complement cannot represent negative numbers',
      ],
      correctIndex: 1,
      explanation:
        'Sign-Magnitude and 1’s Complement suffer from dual zeroes (+0 and −0) and extra end-around-carry hardware, whereas 2’s Complement has a single zero and unified binary adder circuitry.',
    },

    // =========================================================================
    // SECTION 4: IEEE 754 FLOATING-POINT REPRESENTATION (Q22–Q26)
    // =========================================================================
    {
      id: 'C11-NS-22',
      number: 22,
      question: 'In IEEE 754 Single Precision (32-bit, Java float), how are the 32 bits partitioned into Sign, Biased Exponent, and Mantissa (Fraction) fields respectively?',
      options: [
        '1 bit Sign, 7 bits Exponent, 24 bits Mantissa',
        '1 bit Sign, 8 bits Exponent, 23 bits Mantissa',
        '1 bit Sign, 11 bits Exponent, 20 bits Mantissa',
        '2 bits Sign, 8 bits Exponent, 22 bits Mantissa',
      ],
      correctIndex: 1,
      explanation:
        'IEEE 754 Single Precision (32-bit) uses 1 Sign bit + 8 Exponent bits (bias 127) + 23 Mantissa bits = 32 bits.',
    },
    {
      id: 'C11-NS-23',
      number: 23,
      question: 'In IEEE 754 Double Precision (64-bit, Java double), what are the Exponent bit width, Exponent Bias, and Mantissa bit width respectively?',
      options: [
        '8 bits, Bias 127, 55 bits Mantissa',
        '11 bits, Bias 1023, 52 bits Mantissa',
        '10 bits, Bias 511, 53 bits Mantissa',
        '12 bits, Bias 2047, 51 bits Mantissa',
      ],
      correctIndex: 1,
      explanation:
        'IEEE 754 Double Precision (64-bit) uses 1 Sign bit + 11 Exponent bits (bias 2¹⁰ − 1 = 1023) + 52 Mantissa bits = 64 bits.',
    },
    {
      id: 'C11-NS-24',
      number: 24,
      question: 'Convert the decimal number −12.5 into its 32-bit IEEE 754 Single Precision Hexadecimal representation:',
      options: [
        '41480000',
        'C1480000',
        'C1280000',
        'C0C80000',
      ],
      correctIndex: 1,
      explanation:
        'Sign = 1 (negative). 12.5 = 1100.1₂ = 1.1001₂ × 2³. Biased exponent = 3 + 127 = 130 = 10000010₂. Mantissa = 1001000...0. Bits: 1 10000010 1001000... = 1100 0001 0100 1000 0000 0000 0000 0000₂ = C1480000₁₆.',
    },
    {
      id: 'C11-NS-25',
      number: 25,
      question: 'In IEEE 754 Single Precision, when all 8 Exponent bits are 1 (11111111 = 255), what special values are represented for (i) Mantissa = 0 and (ii) Mantissa ≠ 0?',
      options: [
        '(i) Zero (±0.0)   and   (ii) Subnormal number',
        '(i) Infinity (±∞)   and   (ii) NaN (Not a Number)',
        '(i) NaN   and   (ii) Infinity (±∞)',
        '(i) Maximum normal float   and   (ii) Overflow error',
      ],
      correctIndex: 1,
      explanation:
        'Exponent = all 1s is reserved for special values: Mantissa = 0 denotes +∞ / −∞ (depending on Sign bit), while any non-zero Mantissa denotes NaN (e.g., 0.0 / 0.0 or Math.sqrt(-1)).',
    },
    {
      id: 'C11-NS-26',
      number: 26,
      question: 'What is the "Implicit (Hidden) Bit" in normalized IEEE 754 floating-point numbers?',
      options: [
        'The Sign bit stored separately in CPU flags',
        'The leading "1" before the binary point (1.xxxx) which is assumed automatically without physically occupying a bit in the mantissa field',
        'The parity bit appended to the end of the 32-bit word',
        'The bias value 127 added to the mantissa',
      ],
      correctIndex: 1,
      explanation:
        'Because every normalized binary number starts with 1.xxxxx, IEEE 754 omits storing that leading 1, giving 24 bits of effective significand precision inside a 23-bit mantissa field.',
    },

    // =========================================================================
    // SECTION 5: CHARACTER ENCODINGS — ASCII, ISCII & UNICODE (Q27–Q30)
    // =========================================================================
    {
      id: 'C11-NS-27',
      number: 27,
      question: 'What are the standard 7-bit ASCII decimal codes for the characters \'0\', \'A\', and \'a\' respectively?',
      options: [
        '48, 65, and 97',
        '47, 64, and 96',
        '48, 97, and 65',
        '32, 65, and 97',
      ],
      correctIndex: 0,
      explanation:
        'In ASCII: digits \'0\'–\'9\' are 48–57, uppercase \'A\'–\'Z\' are 65–90, and lowercase \'a\'–\'z\' are 97–122 (difference between lowercase and uppercase is always 32).',
    },
    {
      id: 'C11-NS-28',
      number: 28,
      question: 'Which statement accurately describes ISCII (Indian Script Code for Information Interchange)?',
      options: [
        'A 32-bit global encoding that replaces Unicode worldwide',
        'An 8-bit encoding developed in India whose lower 128 codes match 7-bit ASCII and upper 128 codes (128–255) represent Brahmi-based Indian scripts',
        'A 7-bit encoding restricted exclusively to English letters',
        'An image compression standard for Indian fonts',
      ],
      correctIndex: 1,
      explanation:
        'ISCII is an 8-bit standard (IS 13194) retaining 7-bit ASCII in 0–127 while encoding phonetic Indian scripts (Devanagari, Bengali, Tamil, etc.) in 128–255.',
    },
    {
      id: 'C11-NS-29',
      number: 29,
      question: 'Which comparison among Unicode transformation formats UTF-8, UTF-16, and UTF-32 is TRUE?',
      options: [
        'UTF-8 uses a fixed 4 bytes for every character',
        'UTF-8 is variable-length (1–4 bytes) and ASCII-compatible; Java’s char uses 16-bit UTF-16 code units; UTF-32 is fixed-length 4 bytes per code point',
        'UTF-16 cannot represent ASCII characters',
        'UTF-32 uses fewer bytes than UTF-8 for English text',
      ],
      correctIndex: 1,
      explanation:
        'UTF-8 encodes ASCII in 1 byte and other scripts in 2–4 bytes (dominant on the web); Java’s char primitive uses 2-byte UTF-16 units; UTF-32 allocates a fixed 4 bytes per character.',
    },
    {
      id: 'C11-NS-30',
      number: 30,
      question: 'How many distinct characters can be uniquely represented by standard 7-bit ASCII versus 8-bit Extended ASCII respectively?',
      options: [
        '64 and 128',
        '128 and 256',
        '256 and 512',
        '127 and 255',
      ],
      correctIndex: 1,
      explanation:
        'An n-bit code represents 2ⁿ distinct symbols: 7-bit ASCII encodes 2⁷ = 128 characters (codes 0–127), while 8-bit Extended ASCII encodes 2⁸ = 256 characters (codes 0–255).',
    },
  ],
};