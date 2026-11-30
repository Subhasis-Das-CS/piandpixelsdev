export const stringsTopic = {
  id: 'c10-strings',
  title: 'String Handling',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: FUNDAMENTALS, 4 DECLARATIONS, IMMUTABILITY & EXCEPTIONS
    // =========================================================================
    {
      id: 'c10-strings-fundamentals',
      title: '1. Fundamentals, 4 Declaration Ways, Immutability & Exceptions',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'What is a String in Java?',
          paragraphs: [
            'In Java, a String is a sequence of characters enclosed inside double quotes (" "). Unlike C, a String in Java is NOT a primitive data type — it is a predefined Class in the java.lang package (imported automatically by default).',
            'Every String variable holds a reference to a String object in Heap Memory (or the String Constant Pool). Just like arrays, String characters are zero-indexed: for a String of length n, valid indices run from 0 to n - 1.',
          ],
          codeTitle: 'Zero-Based Indexing of "COMPUTER" (length = 8)',
          code: `Character :  C   O   M   P   U   T   E   R
Index     :  0   1   2   3   4   5   6   7
First index = 0  |  Last index = s.length() - 1 = 7`,
        },
        {
          heading: '4 Ways to Declare & Create a String (ICSE Syllabus)',
          codeTitle: 'StringDeclaration.java',
          code: `// Way 1: String Literal (stored in String Constant Pool — most common)
String s1 = "COMPUTER";

// Way 2: Using the new keyword (creates a new object in Heap Memory)
String s2 = new String("COMPUTER");

// Way 3: From a character array using String constructor
char ch1[] = {'C', 'O', 'M', 'P', 'U', 'T', 'E', 'R'};
String s3 = new String(ch1);

// Way 4: From a character array using String.valueOf()
char ch2[] = {'C', 'O', 'M', 'P', 'U', 'T', 'E', 'R'};
String s4 = String.valueOf(ch2);`,
          callout: {
            type: 'tip',
            title: 'Note on StringBuilder & StringBuffer',
            text: 'Java also has mutable classes StringBuilder and StringBuffer, which are outside the ICSE Class 10 syllabus. Stick to java.lang.String methods in board exams.',
          },
        },
        {
          heading: 'Immutability of Strings (High-Frequency Board Concept)',
          paragraphs: [
            'Strings in Java are IMMUTABLE — once a String object is created, its character sequence can NEVER be modified in place.',
            'Every String-returning method (like toUpperCase(), trim(), replace(), concat(), substring()) leaves the original String untouched and returns a brand-new modified String object. If you do not store the returned String back into a variable, the change is lost!',
          ],
          codeTitle: 'Classic Immutability Trap (Asked Repeatedly in MCQs)',
          code: `String s = "computer";
s.toUpperCase();              // Creates "COMPUTER", but discards it!
System.out.println(s);        // Prints: computer (UNCHANGED!)

String ns = s.toUpperCase();  // Captures the newly returned String
System.out.println(ns);       // Prints: COMPUTER
System.out.println(s);        // Still prints: computer`,
          output: `computer
COMPUTER
computer`,
        },
        {
          heading: 'Key Distinctions & Runtime Exceptions',
          table: {
            headers: ['Comparison / Error', 'Exact Rule & Exam Note'],
            rows: [
              ['length  vs  length()', 'arr.length is a field/property giving array size; s.length() is a method returning number of characters in a String.'],
              ['==  vs  .equals()', '== compares memory references (addresses), NOT text content! Always use s1.equals(s2) or s1.equalsIgnoreCase(s2) to compare String contents.'],
              ['isEmpty()  vs  isBlank()', '"".isEmpty() → true, " ".isEmpty() → false (length is 1). "".isBlank() → true AND " ".isBlank() → true (ignores whitespace).'],
              ['StringIndexOutOfBoundsException', 'Runtime Error thrown when accessing an index < 0 or >= s.length() — e.g., s.charAt(-1), s.charAt(s.length()), or s.substring(5, 2).'],
              ['NullPointerException', 'Runtime Error thrown when invoking any method (e.g., str.length()) on a String reference that holds null.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Last Index Trap: s.charAt(s.length())',
            text: 'There is NO character at index s.length()! For "COMPUTER" (length 8), valid indices are 0 to 7. Calling s.charAt(8) or s.charAt(-1) compiles cleanly but crashes at runtime with StringIndexOutOfBoundsException.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: COMPLETE STRING METHODS REFERENCE (ALL 22 METHODS)
    // =========================================================================
    {
      id: 'c10-strings-methods-reference',
      title: '2. Complete String Methods Reference (All 22 Methods by Return Type)',
      readTime: '14 min read',
      blocks: [
        {
          heading: 'Group A: int-Returning Methods (7 Methods)',
          paragraphs: [
            'All examples below assume String s = "COMPUTER"; (0:C, 1:O, 2:M, 3:P, 4:U, 5:T, 6:E, 7:R) unless stated otherwise.',
          ],
          table: {
            headers: ['#', 'Method', 'Purpose', 'Example & Result', 'Range'],
            rows: [
              ['1', 'length()', 'Returns total number of characters in the String.', 's.length() → 8', '>= 0 (never negative!)'],
              ['2', 'indexOf(char ch)', 'Returns index of FIRST occurrence of ch (-1 if not found).', "s.indexOf('P') → 3 | s.indexOf('Z') → -1", '>= -1'],
              ['3', 'indexOf(char ch, int from)', 'Returns index of first occurrence of ch AT OR AFTER index from (-1 if absent).', '"RACECAR".indexOf(\'A\', 2) → 5', '>= -1'],
              ['4', 'lastIndexOf(char ch)', 'Returns index of LAST occurrence of ch (-1 if not found).', '"RACECAR".lastIndexOf(\'R\') → 6', '>= -1'],
              ['5', 'indexOf(String sub)', 'Returns starting index of first occurrence of substring sub (-1 if absent).', 's.indexOf("PUTER") → 3', '>= -1'],
              ['6', 'compareTo(String s2)', 'Compares two Strings lexicographically (case-sensitive ASCII difference).', '"APPLE".compareTo("APLE") → 4', '-∞ to +∞'],
              ['7', 'compareToIgnoreCase(String s2)', 'Compares two Strings lexicographically ignoring uppercase/lowercase.', '"APPLE".compareToIgnoreCase("apple") → 0', '-∞ to +∞'],
            ],
          },
          heading2: 'How compareTo() Calculates Exact Numbers (Master This!)',
          bullets: [
            'Case 1 — First Mismatch Found: Compares character by character from index 0. At the FIRST mismatching position, it immediately returns (ASCII of left char − ASCII of right char) and ignores all remaining characters.',
            'Example: "APPLE".compareTo("APLE") → mismatch at index 2 (\'P\' vs \'L\') → 80 − 76 = 4. Reversed: "APLE".compareTo("APPLE") → 76 − 80 = -4.',
            'Example (Case Sensitivity): "APPLE".compareTo("apple") → mismatch at index 0 (\'A\' vs \'a\') → 65 − 97 = -32.',
            'Case 2 — No Mismatch Found (One is a Prefix of the Other): Returns (left.length() − right.length()).',
            'Example: "APPLE".compareTo("APPLEJUICE") → 5 − 10 = -5.',
            'Case 3 — Identical Strings: Returns 0. Summary: r == 0 (equal), r < 0 (left comes first alphabetically), r > 0 (right comes first).',
          ],
        },
        {
          heading: 'Group B: char-Returning Method (1 Method)',
          table: {
            headers: ['#', 'Method', 'Purpose', 'Example & Result'],
            rows: [
              ['8', 'charAt(int index)', 'Returns the single char located at the given index.', "s.charAt(4) → 'U' | s.charAt(0) → 'C'"],
            ],
          },
        },
        {
          heading: 'Group C: String-Returning Methods (8 Core Methods + replaceFirst / replaceAll)',
          table: {
            headers: ['#', 'Method', 'Purpose', 'Example & Result'],
            rows: [
              ['9', 'substring(int start)', 'Extracts substring from start index through the end of the String.', 's.substring(3) → "PUTER"'],
              ['10', 'substring(int a, int b)', 'Extracts from index a (INCLUSIVE) to index b (EXCLUSIVE). Length = b − a.', 's.substring(2, 6) → "MPUT"'],
              ['11', 'replace(char oldC, char newC)', 'Replaces ALL occurrences of oldC with newC.', "s.replace('U', 'O') → \"COMPOTER\""],
              ['12', 'replace(String oldS, String newS)', 'Replaces ALL occurrences of substring oldS with newS (also replaceAll / replaceFirst).', 's.replace("TER", "tar") → "COMPUtar"'],
              ['13', 'trim()', 'Removes ONLY leading and trailing whitespace (preserves spaces inside).', '"  Hello Java  ".trim() → "Hello Java"'],
              ['14', 'concat(String s2)', 'Joins s2 onto the end of the calling String (no automatic space).', '"COMPUTER".concat("APP") → "COMPUTERAPP"'],
              ['15', 'toUpperCase()', 'Returns a new String with all letters converted to UPPERCASE.', '"Computer".toUpperCase() → "COMPUTER"'],
              ['16', 'toLowerCase()', 'Returns a new String with all letters converted to lowercase.', '"COMPUTER".toLowerCase() → "computer"'],
            ],
          },
        },
        {
          heading: 'Group D: boolean-Returning Methods (6 Methods — Used Directly in if())',
          table: {
            headers: ['#', 'Method', 'Purpose', 'Example & Result'],
            rows: [
              ['17', 'equals(String s2)', 'Checks exact equality including case.', '"Apple".equals("apple") → false'],
              ['18', 'equalsIgnoreCase(String s2)', 'Checks equality ignoring uppercase/lowercase.', '"Apple".equalsIgnoreCase("apple") → true'],
              ['19', 'startsWith(String prefix)', 'Checks if String begins with prefix (overloaded: startsWith(prefix, offset)).', '"COMPUTER".startsWith("COM") → true'],
              ['20', 'endsWith(String suffix)', 'Checks if String ends with suffix.', '"COMPUTER".endsWith("TER") → true'],
              ['21', 'isEmpty()', 'Returns true ONLY if length() == 0 ("").', '"".isEmpty() → true | " ".isEmpty() → false'],
              ['22', 'isBlank()', 'Returns true if String is empty OR contains only whitespace.', '"".isBlank() → true | "   ".isBlank() → true'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Special Overload Alert: startsWith(String prefix, int offset)',
            text: 'clean.startsWith("/", 1) checks whether clean begins with "/" starting specifically at index 1 (NOT index 0). Remember this for output-prediction traps!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: CORE STRING ALGORITHMS & TEMPLATES
    // =========================================================================
    {
      id: 'c10-strings-core-algorithms',
      title: '3. Core String Algorithms (Word Extraction, Palindrome, Piglatin, Cipher & Patterns)',
      readTime: '14 min read',
      blocks: [
        {
          heading: '1. The Golden Word Extraction Template (No split(), No Arrays)',
          paragraphs: [
            'Most ICSE Class 10 Section B String programs ask you to process every word in a sentence. Appending a single trailing space (" ") after .trim() guarantees the final word is processed cleanly inside the loop, and checking if (!w.isEmpty()) safely skips multiple consecutive spaces!',
          ],
          codeTitle: 'WordExtraction.java — Safe Even With Extra Spaces',
          code: `import java.util.Scanner;

class WordExtraction {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String s = sc.nextLine().trim() + " "; // Sentinel space flushes last word!

        String w = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isWhitespace(ch)) {
                w += ch;
            } else if (!w.isEmpty()) { // Skips extra/consecutive spaces safely
                System.out.println(w);
                w = "";
            }
        }
    }
}`,
        },
        {
          heading: '2. String Reversal, Palindrome Check & Manual Case Conversion (No Library Function)',
          codeTitle: 'ReversePalindromeAndCase.java',
          code: `class ReversePalindromeAndCase {
    // Reverse a String
    static String reverse(String s) {
        String rev = "";
        for (int i = s.length() - 1; i >= 0; i--) {
            rev += s.charAt(i);
        }
        return rev;
    }

    // Check Palindrome (Case-Insensitive)
    static boolean isPalindrome(String s) {
        return s.equalsIgnoreCase(reverse(s));
    }

    // Convert uppercase letters to lowercase WITHOUT toLowerCase()
    static String toLowerManual(String s) {
        String res = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch >= 'A' && ch <= 'Z') {
                ch = (char) (ch + 32); // 'A'=65 -> 'a'=97 (difference is 32)
            }
            res += ch;
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println(reverse("AMIT"));                 // TIMA
        System.out.println(isPalindrome("Madam"));           // true
        System.out.println(toLowerManual("MY NAME IS SUMIT")); // my name is sumit
    }
}`,
          output: `TIMA
true
my name is sumit`,
        },
        {
          heading: '3. Circular Alphabet Shifting (Caesar +2 & ROT13 Cipher Formula)',
          paragraphs: [
            'Whenever a question asks you to shift every letter forward by k positions with wrap-around (e.g., k = 2: A → C, Y → A, Z → B; or ROT13 where k = 13), use the universal modulo wrap-around formula:',
          ],
          bullets: [
            'Uppercase Letter (A–Z): newChar = (char) ((oldChar - \'A\' + k) % 26 + \'A\');',
            'Lowercase Letter (a–z): newChar = (char) ((oldChar - \'a\' + k) % 26 + \'a\');',
            'Non-Alphabetic Characters: Leave completely unchanged.',
          ],
          codeTitle: 'CipherShift.java (Works for +2 Shift, ROT13, or Any Shift k)',
          code: `class CipherShift {
    static String shiftText(String s, int k) {
        String res = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch >= 'A' && ch <= 'Z') {
                ch = (char) ((ch - 'A' + k) % 26 + 'A');
            } else if (ch >= 'a' && ch <= 'z') {
                ch = (char) ((ch - 'a' + k) % 26 + 'a');
            }
            res += ch;
        }
        return res;
    }

    public static void main(String[] args) {
        System.out.println("Shift +2 on AYZ  : " + shiftText("AYZ", 2));             // CAB
        System.out.println("ROT13 on Hello, World!: " + shiftText("Hello, World!", 13)); // Uryyb, Jbeyq!
    }
}`,
          output: `Shift +2 on AYZ  : CAB
ROT13 on Hello, World!: Uryyb, Jbeyq!`,
        },
        {
          heading: '4. Piglatin Rules & Classic String Patterns (BESTFRIEND & COMPUTER)',
          bullets: [
            'Piglatin Rule 1 (Starts with Vowel A, E, I, O, U): Leave word unchanged and append "AY" (e.g., APPLE → APPLEAY).',
            'Piglatin Rule 2 (Starts with Consonant): Find index pos of the FIRST vowel. Form word.substring(pos) + word.substring(0, pos) + "AY" (e.g., KING → INGKAY, TROUBLE → OUBLETRAY).',
            'If a word has NO vowel at all (pos == -1): simply append "AY".',
          ],
          codeTitle: 'PiglatinAndPatterns.java (From Test on String Handling 2025)',
          code: `class PiglatinAndPatterns {
    static String toPiglatin(String word) {
        String u = word.toUpperCase();
        String vowels = "AEIOU";
        int pos = -1;
        for (int i = 0; i < u.length(); i++) {
            if (vowels.indexOf(u.charAt(i)) != -1) {
                pos = i;
                break;
            }
        }
        if (pos <= 0) return u + "AY"; // Starts with vowel (pos==0) or no vowel (pos==-1)
        return u.substring(pos) + u.substring(0, pos) + "AY";
    }

    public static void main(String[] args) {
        System.out.println(toPiglatin("TROUBLE")); // OUBLETRAY
        System.out.println(toPiglatin("APPLE"));   // APPLEAY

        // Pattern 1: Shrinking BESTFRIEND triangle
        String s1 = "BESTFRIEND";
        for (int i = s1.length(); i >= 1; i--) {
            System.out.println(s1.substring(0, i));
        }

        // Pattern 2: Expanding COMPUTER character repetition
        String s2 = "COMPUTER";
        for (int i = 0; i < s2.length(); i++) {
            for (int j = 0; j <= i; j++) {
                System.out.print(s2.charAt(i) + " ");
            }
            System.out.println();
        }
    }
}`,
          output: `OUBLETRAY
APPLEAY
BESTFRIEND
BESTFRIEN
...
B
C 
O O 
M M M 
P P P P 
U U U U U 
T T T T T T 
E E E E E E E 
R R R R R R R R `,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: PRACTICE MCQS & THEORY Q&A (25 QUESTIONS)
    // =========================================================================
    {
      id: 'c10-strings-mcqs-theory',
      title: '4. Theory Q&A & Complete MCQ Bank (25 Board-Style Questions)',
      readTime: '15 min read',
      blocks: [
        {
          heading: 'Part A: Essential Theory & Quick-Statement Q&A',
          qa: [
            {
              question: '1. Why is String called immutable in Java? Give an example.',
              answer: 'Once a String object is created, its value cannot be changed. Methods like toUpperCase() or replace() return a brand-new String object without altering the original String. Example: String s = "hello"; s.toUpperCase(); still keeps s as "hello".',
            },
            {
              question: '2. Can we compare two Strings using == in Java? Why or why not?',
              answer: 'No (for content comparison). The == operator checks whether two reference variables point to the exact same memory address, NOT whether their characters match. Always use s1.equals(s2) or s1.equalsIgnoreCase(s2) to compare String contents.',
            },
            {
              question: '3. Distinguish between length and length().',
              answer: 'length is a final property/field used to find the number of elements in an array (e.g., arr.length). length() is a String class method used to find the number of characters in a String (e.g., str.length()).',
            },
            {
              question: '4. State the purpose and return type of: (i) indexOf()  (ii) compareTo()  (iii) replace(char, char)  (iv) endsWith()  (v) startsWith()  (vi) trim()',
              answer: '(i) indexOf(): first index of char/substring → int\n(ii) compareTo(): lexicographical comparison → int\n(iii) replace(char, char): replaces all occurrences of a char → String\n(iv) endsWith(): checks suffix → boolean\n(v) startsWith(): checks prefix → boolean\n(vi) trim(): removes leading & trailing spaces → String.',
            },
            {
              question: '5. Write single Java statements for each:\na) Extract the second letter of a word stored in wd.\nb) Check if the second letter of a String wd is uppercase.\nc) Find out the longer String between s1 and s2.',
              answer: 'a) char ch = wd.charAt(1);\nb) boolean b = Character.isUpperCase(wd.charAt(1));\nc) String longer = (s1.length() > s2.length()) ? s1 : s2;',
            },
            {
              question: '6. Write statements to: (a) store number 275 as a String, (b) convert that String to a numeric value, (c) update the number by adding 1000.',
              answer: 'a) String s = "275"; (or String s = Integer.toString(275);)\nb) int n = Integer.parseInt(s);\nc) n = n + 1000; // n becomes 1275',
            },
            {
              question: '7. Write the function prototype for:\n(a) check() receiving char ch and int n and returning true/false.\n(b) PosChar() receiving a character and returning an integer.',
              answer: '(a) boolean check(char ch, int n)\n(b) int PosChar(char ch)',
            },
          ],
        },
        {
          heading: 'Part B: 18 Practice MCQs (From Test on String Handling 2025 & Board Papers)',
          qa: [
            {
              question: 'MCQ 1. The String class belongs to which package?\n(a) java.lang   (b) java.io   (c) java.String   (d) java.characters',
              answer: 'Correct Option: (a) java.lang.',
            },
            {
              question: 'MCQ 2. String s = "Hello"; boolean b = s.equals(s.toUpperCase()); Value of b?\n(a) true   (b) false   (c) Error   (d) null',
              answer: 'Correct Option: (b) false. "Hello".equals("HELLO") is case-sensitive, so it returns false.',
            },
            {
              question: 'MCQ 3. Which String function NEVER returns a negative value?\n(a) indexOf()   (b) compareTo()   (c) length()   (d) lastIndexOf()',
              answer: 'Correct Option: (c) length() (always >= 0; indexOf/lastIndexOf can return -1, and compareTo can return any negative int).',
            },
            {
              question: 'MCQ 4. String s = "computer"; s.toUpperCase(); System.out.println(s); prints:\n(a) computer   (b) COMPUTER   (c) Compile-time error   (d) Runtime error',
              answer: 'Correct Option: (a) computer — Strings are immutable; s.toUpperCase() does not modify s unless reassigned (s = s.toUpperCase()).',
            },
            {
              question: 'MCQ 5. System.out.println("The exam is knocking at the door".indexOf("is")); prints:\n(a) 8   (b) 9   (c) 10   (d) 11',
              answer: 'Correct Option: (b) 9. Count carefully: 0:T 1:h 2:e 3:space 4:e 5:x 6:a 7:m 8:space 9:i 10:s.',
            },
            {
              question: 'MCQ 6. System.out.println("JAVA".indexOf("Java".charAt("Java".length()))); results in:\n(a) A   (b) 3   (c) Throws StringIndexOutOfBoundsException   (d) -1',
              answer: 'Correct Option: (c) Throws StringIndexOutOfBoundsException, because "Java".length() is 4 and valid indices are 0..3.',
            },
            {
              question: 'MCQ 7. What does " ".isEmpty() return vs " ".isBlank()?\n(a) true, true   (b) false, true   (c) true, false   (d) false, false',
              answer: 'Correct Option: (b) false, true. A single space has length 1 (not empty), but contains only whitespace (blank).',
            },
            {
              question: 'MCQ 8. What is the return type of "JAVA".substring(1, 3)?\n(a) char   (b) String   (c) int   (d) char[]',
              answer: 'Correct Option: (b) String (returns "AV").',
            },
            {
              question: 'MCQ 9. What does "APPLE".compareTo("APPLEJUICE") return?\n(a) 5   (b) -5   (c) 0   (d) -1',
              answer: 'Correct Option: (b) -5. No character mismatch occurs, so it returns left.length() − right.length() = 5 − 10 = -5.',
            },
            {
              question: 'MCQ 10. What does "ALPHABET".compareTo("ALPHABAT") return?\n(a) 4   (b) -4   (c) 0   (d) 1',
              answer: 'Correct Option: (a) 4. First mismatch is \'E\' (69) vs \'A\' (65) → 69 − 65 = 4.',
            },
            {
              question: 'MCQ 11. What does "DEDICATE".compareTo("DEVOTE") return?\n(a) 18   (b) -18   (c) 2   (d) -2',
              answer: 'Correct Option: (b) -18. First mismatch at index 2 is \'D\' (68) vs \'V\' (86) → 68 − 86 = -18.',
            },
            {
              question: 'MCQ 12. What is stored in res: double res = Math.pow("345".indexOf(\'5\'), 3);\n(a) 125.0   (b) 8.0   (c) 27.0   (d) 8',
              answer: 'Correct Option: (b) 8.0. "345".indexOf(\'5\') is 2, and Math.pow(2, 3) returns double 8.0.',
            },
            {
              question: 'MCQ 13. What does "ACHIEVEMENT".replace(\'E\', \'A\') return?\n(a) ACHIAVAMANT   (b) ACHIAVEMENT   (c) ACHIEVEMANT   (d) achiavamant',
              answer: 'Correct Option: (a) ACHIAVAMANT (replaces ALL occurrences of \'E\' with \'A\').',
            },
            {
              question: 'MCQ 14. System.out.println("four:" + 4 + 2); and System.out.println("Four:" + (2 + 2)); output:\n(a) four:6 and Four:4   (b) four:42 and Four:4   (c) four:42 and Four:22   (d) Error',
              answer: 'Correct Option: (b) four:42 and Four:4. Without parentheses, left-to-right concatenation turns 4 and 2 into text; parentheses force arithmetic addition first.',
            },
            {
              question: 'MCQ 15. Which method removes leading and trailing blank spaces from a String?\n(a) stripAll()   (b) remove()   (c) trim()   (d) clean()',
              answer: 'Correct Option: (c) trim().',
            },
            {
              question: 'MCQ 16. What is the length of s.substring(a, b) (assuming valid indices)?\n(a) b - a + 1   (b) b - a   (c) b - a - 1   (d) a + b',
              answer: 'Correct Option: (b) b - a (because a is inclusive and b is exclusive).',
            },
            {
              question: 'MCQ 17. int k = "Hello".charAt("Hello".indexOf(\'h\')); causes:\n(a) Prints 72   (b) Prints -1   (c) Compile-Time Error   (d) Runtime Error (StringIndexOutOfBoundsException)',
              answer: 'Correct Option: (d) Runtime Error (StringIndexOutOfBoundsException)! Lowercase \'h\' is not in "Hello", so indexOf(\'h\') returns -1, and charAt(-1) crashes at runtime.',
            },
            {
              question: 'MCQ 18. String x[] = {"Artificial Intelligence", "IOT", "Machine Learning", "Big Data"}; What do x[3] and x.length print?\n(a) Big Data and 4   (b) Machine Learning and 4   (c) Big Data and 8   (d) Error',
              answer: 'Correct Option: (a) Big Data and 4.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: FIND OUTPUT DRILLS — LEVEL 1 (24 CORE SNIPPETS)
    // =========================================================================
    {
      id: 'c10-strings-snippets-level1',
      title: '5. Find Output Drills — Level 1 (24 Core & Exam Snippets)',
      readTime: '16 min read',
      blocks: [
        {
          heading: 'Set A: Revision Snippets (3 Classic Chaining Drills)',
          qa: [
            {
              question: 'Rev 1:\nString s = " Mathematics ";\nString ss = s.trim().toLowerCase().replace(\'a\', \'e\').substring(1, 5);\nSystem.out.println(ss);',
              answer: 'Step 1: trim() → "Mathematics"\nStep 2: toLowerCase() → "mathematics"\nStep 3: replace(\'a\', \'e\') → "methemetics"\nStep 4: substring(1, 5) → indices 1..4:',
              code: `ethe`,
            },
            {
              question: 'Rev 2:\nString s = "Diamond and star";\nString ss = s.replace(s.charAt(2), s.charAt(1)).substring(5);\nSystem.out.println(ss.toUpperCase());',
              answer: 's.charAt(2)=\'a\', s.charAt(1)=\'i\'. replace(\'a\',\'i\') → "Diimond ind stir". substring(5) → "nd ind stir". toUpperCase():',
              code: `ND IND STIR`,
            },
            {
              question: 'Rev 3:\nString s1 = "Hello", s2 = "hello";\nint r = s1.compareTo(s2); System.out.println(r);\nint r1 = s2.substring(1).compareTo(s1.substring(1)); System.out.println(r1);\nint r2 = s2.substring(1).compareTo(s1.substring(1) + "HI"); System.out.println(r2);\nSystem.out.println(s1.equals(s2) + "" + s1.equalsIgnoreCase(s2));',
              answer: 'r = \'H\'(72) - \'h\'(104) = -32.\nr1 = "ello".compareTo("ello") = 0.\nr2 = "ello".compareTo("elloHI") = 4 - 6 = -2.\nequals + equalsIgnoreCase = false + "" + true = "falsetrue".',
              code: `-32
0
-2
falsetrue`,
            },
          ],
        },
        {
          heading: 'Set B: charAt(), trim() & length() Traps (5 Snippets)',
          qa: [
            {
              question: 'Trim 1:\nString str = " Hello World "; // 1 leading & 1 trailing space\nSystem.out.println(str.charAt(str.trim().length() - 1));',
              answer: 'str.trim() is "Hello World" (length 11), so 11 - 1 = 10. Notice charAt(10) is called on UNTRIMMED str (0:\' \', 1:H ... 10:l, 11:d, 12:\' \') → prints:',
              code: `l`,
            },
            {
              question: 'Trim 2:\nString str = "Java Programming "; // 1 trailing space\nSystem.out.println(str.charAt(str.length() - str.trim().length()));',
              answer: 'str.length() = 17, str.trim().length() = 16 → 17 - 16 = 1. str.charAt(1) =',
              code: `a`,
            },
            {
              question: 'Trim 3:\nString str = " Welcome to Java ";\nSystem.out.println(str.trim().charAt(5));',
              answer: 'str.trim() = "Welcome to Java" (0:W,1:e,2:l,3:c,4:o,5:m) → prints:',
              code: `m`,
            },
            {
              question: 'Trim 4:\nString str = " Learning ";\nSystem.out.println(str.trim().charAt(str.trim().length() - 1));',
              answer: 'Last character of trimmed "Learning" (length 8, index 7) → prints:',
              code: `g`,
            },
            {
              question: 'Trim 5:\nString str = " Trim "; // 1 leading & 1 trailing space\nSystem.out.println(str.trim().charAt(str.length() - str.trim().length()));',
              answer: 'str.length() = 6, str.trim().length() = 4 → 6 - 4 = 2. "Trim".charAt(2) =',
              code: `i`,
            },
          ],
        },
        {
          heading: 'Set C: String Snippets Sheet — 10 Core Drills',
          qa: [
            {
              question: 'S1:\nString s1 = "COMPUTER", s2 = "APPLICATION";\nString ns = s1.toLowerCase().substring(1, 7).concat(s2.substring(2, s2.lastIndexOf(\'I\')));\nSystem.out.println(ns);',
              answer: 's1.toLowerCase().substring(1, 7) = "ompute". s2.lastIndexOf(\'I\') = 8, so s2.substring(2, 8) = "PLICAT". Concat:',
              code: `omputePLICAT`,
            },
            {
              question: 'S2:\nString s1 = "hello";\nString s2 = s1.toUpperCase().substring(s1.indexOf("llo"));\nSystem.out.println(s2);',
              answer: 's1.indexOf("llo") = 2. "HELLO".substring(2) =',
              code: `LLO`,
            },
            {
              question: 'S3:\nint r = "ALPHABET".compareTo("ALPHABAT"); System.out.println(r);',
              answer: 'First mismatch at index 6: \'E\' (69) - \'A\' (65) = 4.',
            },
            {
              question: 'S4:\nint r = "magic".compareTo("magicsquare"); System.out.println(r);',
              answer: 'No mismatch → length difference 5 - 11 = -6.',
            },
            {
              question: 'S5:\nString s = "HELLO"; char ch[] = new char[s.length()];\nfor (int i = 0; i < s.length(); i++) ch[i] = s.charAt(i);\nint f = 0, l = ch.length - 1;\nwhile (f <= l) { char t = ch[f]; ch[f] = ch[l]; ch[l] = t; f++; l--; }\nSystem.out.println(new String(ch));',
              answer: 'Two-pointer character array reversal reverses "HELLO" into:',
              code: `OLLEH`,
            },
            {
              question: 'S6:\nString s = "HELLO COMPUTER"; String vowels = "AEIOU";\nfor (int i = 0; i < vowels.length(); i++) s = s.replace(vowels.charAt(i), \'?\');\nSystem.out.println(s);',
              answer: 'Replaces every uppercase vowel with \'?\':',
              code: `H?LL? C?MP?T?R`,
            },
            {
              question: 'S7 (Tricky Reverse-Words Loop!):\nString s = " " + " " + "JAVA IS OOP"; String ns = "";\nwhile (s.lastIndexOf(\' \') != 0) {\n    String lp = s.substring(s.lastIndexOf(\' \'));\n    ns += lp;\n    s = s.substring(0, s.lastIndexOf(\' \'));\n}\nSystem.out.println(ns);',
              answer: 'Starts with two leading spaces "  JAVA IS OOP". Each iteration extracts from the last space onward: " OOP" → " IS" → " JAVA", stopping when only index 0 has a space left. Output (with 1 leading space):',
              code: ` OOP IS JAVA`,
            },
            {
              question: 'S8, S9 & S10:\n8) System.out.println("HELLO JAVA".substring(6).startsWith("JAV"));\n9) System.out.println("Hello".equals("hello")); System.out.println("Hello".equalsIgnoreCase("hello"));\n10) System.out.println("JAVA".charAt("JAVA".length() - 1));',
              answer: '8) true ("JAVA" starts with "JAV")\n9) false then true\n10) A',
            },
          ],
        },
        {
          heading: 'Set D: Classic Board Snippets (From Test On String Handling)',
          qa: [
            {
              question: 'B1:\nString a = "Smartphone", b = "Graphic Art";\nString h = a.substring(2, 5);\nString k = b.substring(8).toUpperCase();\nSystem.out.println(h);\nSystem.out.println(k.equalsIgnoreCase(h));',
              answer: 'h = "art", k = "Art".toUpperCase() = "ART". k.equalsIgnoreCase(h) is true:',
              code: `art
true`,
            },
            {
              question: 'B2:\nString s = "Today is test";\nSystem.out.println(s.indexOf(\'T\'));\nSystem.out.println(s.substring(0, 7) + " " + "Holiday");',
              answer: 'indexOf(\'T\') = 0; substring(0, 7) = "Today i". Output:',
              code: `0
Today i Holiday`,
            },
            {
              question: 'B3:\nString arr[] = {"DELHI", "CHENNAI", "MUMBAI", "LUCKNOW", "JAIPUR"};\nSystem.out.println(arr[0].length() > arr[3].length());\nSystem.out.println(arr[4].substring(0, 3));',
              answer: 'arr[0].length() = 5, arr[3].length() = 7 → 5 > 7 is false. arr[4].substring(0, 3) = "JAI".',
              code: `false
JAI`,
            },
            {
              question: 'B4:\nString s1 = "phoenix", s2 = "island";\nSystem.out.println(s1.substring(0).concat(s2.substring(2)));\nSystem.out.println(s2.toUpperCase());',
              answer: '"phoenix" + "land" = "phoenixland", then "ISLAND":',
              code: `phoenixland
ISLAND`,
            },
            {
              question: 'B5:\nString x[] = {"SAMSUNG", "NOKIA", "SONY", "MICROMAX", "BLACKBERRY"};\nSystem.out.println(x[1]);\nSystem.out.println(x[3].length());',
              answer: 'x[1] is "NOKIA"; x[3] is "MICROMAX" (length 8).',
              code: `NOKIA
8`,
            },
            {
              question: 'B6:\nString A = "26", B = "100";\nString D = A + B + "200";\nint x = Integer.parseInt(A); int y = Integer.parseInt(B); int d = x + y;\nSystem.out.println("Result 1=" + D);\nSystem.out.println("Result 2=" + d);',
              answer: 'D concatenates text ("26100200"), while d adds parsed ints (126):',
              code: `Result 1=26100200
Result 2=126`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: FIND OUTPUT DRILLS — LEVEL 2 (41 ADVANCED & TRAP SNIPPETS)
    // =========================================================================
    {
      id: 'c10-strings-snippets-level2',
      title: '6. Find Output Drills — Level 2 (41 Advanced Chaining & Trap Snippets)',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Set A: Test on String Handling 2025 (All 10 Snippets + 4-Mark Bonus)',
          qa: [
            {
              question: '2025-Q1:\nString s = "INHERITANCE"; int mid = s.length() / 2;\nSystem.out.println(s.substring(mid - 1, mid + 2));',
              answer: 'length = 11 → mid = 5 → substring(4, 7) = indices 4(R), 5(I), 6(T):',
              code: `RIT`,
            },
            {
              question: '2025-Q2:\nString s = "EXCEPTION"; String ns = "";\nfor (int i = 0; i < s.length(); i++) if (i % 2 == 0) ns += s.charAt(i);\nSystem.out.println(ns);',
              answer: 'Even indices 0(E), 2(C), 4(P), 6(I), 8(N):',
              code: `ECPIN`,
            },
            {
              question: '2025-Q3:\nString s = "SOFTWARE"; String rev = "";\nfor (int i = s.length() - 1; i >= 0; i--) rev += s.charAt(i);\nSystem.out.println(rev.substring(2, 6));',
              answer: 'rev = "ERAWTFOS" → substring(2, 6) = indices 2..5:',
              code: `AWTF`,
            },
            {
              question: '2025-Q4:\nString s = "PROGRAMMING";\nSystem.out.println(s.substring(0, 4).concat(s.substring(s.length() - 3)).toLowerCase());',
              answer: '"PROG" + "ING" → toLowerCase():',
              code: `proging`,
            },
            {
              question: '2025-Q5:\nString s = "HELLO WORLD";\nSystem.out.println(s.replace("L", "X").substring(2, 9));',
              answer: '"HEXXO WORXD".substring(2, 9) = indices 2..8:',
              code: `XXO WOR`,
            },
            {
              question: '2025-Q6:\nString s = "MICROPROCESSOR";\nSystem.out.println(s.substring(0, s.indexOf("PRO")) + s.substring(s.lastIndexOf("O")));',
              answer: 'indexOf("PRO")=5 → "MICRO"; lastIndexOf("O")=12 → "OR":',
              code: `MICROOR`,
            },
            {
              question: '2025-Q7:\nString s1 = "ENCAPSULATION";\nString s2 = s1.substring(3, 7).toLowerCase();\nString s3 = s1.substring(s1.indexOf(\'A\'), s1.lastIndexOf(\'A\')).toUpperCase();\nSystem.out.println(s2.compareTo(s3));',
              answer: 's2 = "apsu", s3 = "APSUL". First mismatch is \'a\'(97) - \'A\'(65) = 32.',
              code: `32`,
            },
            {
              question: '2025-Q8:\nString v = "AEIOUaeiou"; String s = "What you see is a trick of the light";\nfor (int i = 0; i < v.length(); i++) s = s.replace(v.charAt(i), \'*\');\nSystem.out.println(s);',
              answer: 'Replaces every vowel with \'*\':',
              code: `Wh*t y** s** *s * tr*ck *f th* l*ght`,
            },
            {
              question: '2025-Q9:\nString s = "JAVAPROGRAM"; String res = "";\nfor (int i = 0; i < s.length(); i++) res += (i % 2 == 0) ? Character.toUpperCase(s.charAt(i)) : Character.toLowerCase(s.charAt(i));\nSystem.out.println(res);',
              answer: 'Alternating upper/lower case:',
              code: `JaVaPrOgRaM`,
            },
            {
              question: '2025-Q10:\nString s = "MAGIC"; String res = "";\nfor (int i = 0; i < s.length(); i++) res += (char)(s.charAt(i) + i);\nSystem.out.println(res);',
              answer: 'M+0=M, A+1=B, G+2=I, I+3=L, C+4=G:',
              code: `MBILG`,
            },
            {
              question: '2025 BONUS (4 Marks Extra!):\nString s = "ENCAPSULATION";\nSystem.out.println(\n  s.substring(s.indexOf(\'C\') - 1, s.lastIndexOf(\'A\'))\n   .toLowerCase()\n   .replace(s.substring(2, 4).toLowerCase(), "**")\n   .concat(s.substring(s.length() - 3).toUpperCase())\n   .replaceFirst("a", "@")\n   .substring(1, 8)\n);',
              answer: 'Trace carefully:\n1) substring(2-1, 8) = "NCAPSUL" → toLowerCase() = "ncapsul"\n2) replace("ca", "**") = "n**psul"\n3) concat("ION") = "n**psulION"\n4) replaceFirst("a", "@") = "n**psulION" (no \'a\' left!)\n5) substring(1, 8) = indices 1..7:',
              code: `**psulI`,
            },
          ],
        },
        {
          heading: 'Set B: 20-Question String Snippets Sheet (All 20 Solved)',
          qa: [
            {
              question: 'Q1–Q5:\n1) " JaVa ProGRam ".trim().toLowerCase().substring(2, 8).toUpperCase()\n2) a="Computer", b="computer" → a.compareTo(b) + " " + a.equalsIgnoreCase(b) + " " + a.equals(b)\n3) s="programming" → s.charAt(3) + " " + s.indexOf(\'m\') + " " + s.lastIndexOf(\'m\')\n4) s=" Java Strings " (1 space each side) → s.trim().length() + " " + s.length()\n5) s="HelloWorld" → s.substring(0, 5).concat(s.substring(5)).equals(s)',
              answer: '1) VA PRO\n2) -32 true false\n3) g 6 7\n4) 12 14\n5) true',
            },
            {
              question: 'Q6–Q10:\n6) "developer".replace(\'e\',\'E\').startsWith("dE")\n7) "JavaProgramming".substring(4, 11).toLowerCase().endsWith("ming")\n8) " Learn Java ".trim().substring(6).concat("!")\n9) x=100, s="Marks: " → s.concat(String.valueOf(x)).endsWith("00")\n10) s="MISSISSIPPI" → s.indexOf(\'S\') + " " + s.lastIndexOf(\'S\') + " " + s.substring(s.indexOf(\'I\'), s.lastIndexOf(\'I\'))',
              answer: '6) true\n7) false (substring(4,11) is "Program", does NOT end with "ming"!)\n8) Java!\n9) true\n10) 2 6 ISSISSIPP',
            },
            {
              question: 'Q11–Q15:\n11) " Coding ".trim().toUpperCase().charAt(2)\n12) "Java".compareTo("JavaScript") < 0\n13) "Exam2026".substring(4).concat(String.valueOf(10))\n14) s=" Java " → s.startsWith("J") + " " + s.trim().startsWith("J")\n15) " JaVa2026 ".trim().replace(\'a\',\'A\').toUpperCase().substring(0, 6)',
              answer: '11) D\n12) true (-6 < 0)\n13) 202610\n14) false true\n15) JAVA20',
            },
            {
              question: 'Q16 (Index + Substring Trap):\nString s = " ProGramMing "; // 1 leading & 1 trailing space\nSystem.out.println(s.trim().substring(s.indexOf(\'G\'), s.lastIndexOf(\'g\')).toLowerCase());',
              answer: 'Trap! indexOf is on UNTRIMMED s (indexOf(\'G\')=4, lastIndexOf(\'g\')=11), while substring(4, 11) runs on TRIMMED "ProGramMing" (length 11)! Indices 4..10 = "ramMing" → toLowerCase():',
              code: `ramming`,
            },
            {
              question: 'Q17–Q19:\n17) a="java", b="JAVA" → a.toUpperCase().compareTo(b.toLowerCase().toUpperCase()) == 0\n18) s=" DataStructure " → s.trim().replace(\'t\',\'T\').substring(2, s.trim().length() - 3)\n19) s="Coding2026" → String.valueOf(s.charAt(s.indexOf(\'2\') - 1)).concat(s.substring(s.lastIndexOf(\'2\')))',
              answer: '17) true\n18) TaSTrucT ("DaTaSTrucTure".substring(2, 10))\n19) g26 (charAt(5)=\'g\', substring(8)="26")',
            },
            {
              question: 'Q20 (Full Nesting Challenge):\nString s = " InTerNetWORK "; // 1 leading & 1 trailing space\nSystem.out.println(s.trim().toLowerCase().replace(\'n\',\'N\').substring(s.indexOf(\'T\'), s.lastIndexOf(\'O\')).toUpperCase());',
              answer: 's.indexOf(\'T\')=3, s.lastIndexOf(\'O\')=10 (on untrimmed s). Trimmed+lower+replace = "iNterNetwork". substring(3, 10) = "erNetwo" → toUpperCase():',
              code: `ERNETWO`,
            },
          ],
        },
        {
          heading: 'Set C: 10 High-Order Trap Snippets (From Number System & String Sheet)',
          qa: [
            {
              question: 'Trap 1:\nString str = " Programming "; // 1 space each side\nint index = str.indexOf(\'g\');\nSystem.out.println("" + str.trim().charAt(index) + str.length());',
              answer: 'index = 4 (on untrimmed str). "Programming".charAt(4) = \'r\'. str.length() = 13 → r13',
            },
            {
              question: 'Trap 2:\nString s1 = "Concept", s2 = " First";\nboolean result = s1.concat(s2).substring(3, 8).equalsIgnoreCase(s1.substring(3).concat(" F"));\nSystem.out.println(result);',
              answer: '"Concept First".substring(3, 8) = "cept " (5 chars) vs "cept F" (6 chars) → false.',
            },
            {
              question: 'Trap 3:\nString word = "abracadabra";\nint start = word.indexOf(\'a\', 4);\nSystem.out.println(word.substring(start, word.length() - 2).indexOf("cad"));',
              answer: 'start = 5 → word.substring(5, 9) = "adab" → does NOT contain "cad" → -1.',
            },
            {
              question: 'Trap 4 & Trap 5:\n4) x="Logic", y="Logid" → System.out.println(x.compareTo(y) + x.length() * 2);\n5) path=" /user/local/bin "; clean=path.trim();\n   System.out.println(clean.startsWith("/", clean.indexOf(\'u\')) || path.endsWith("bin"));',
              answer: '4) -1 + 10 = 9.\n5) clean.indexOf(\'u\')=1; index 1 starts with \'u\', not \'/\' (false). Untrimmed path ends with space, not "bin" (false) → false.',
            },
            {
              question: 'Trap 6 & Trap 7:\n6) a="Code", b="Logic" → a.concat(b).substring(a.length() - 1, b.length() + 2).charAt(2)\n7) str1=" Java", str2="java " → (str1.trim().length() + str2.length()) == str1.concat(str2).trim().length()',
              answer: '6) "CodeLogic".substring(3, 7) = "eLog" → charAt(2) = o.\n7) (4 + 5) == "Javajava".length() → 9 == 8 → false.',
            },
            {
              question: 'Trap 8:\nString s = "Mississippi";\nint val1 = s.indexOf(\'s\', s.indexOf(\'i\') + 2);\nint val2 = s.substring(val1).compareTo("sippi");\nSystem.out.println(val2);',
              answer: 'indexOf(\'i\')=1 → indexOf(\'s\', 3)=3 → "sissippi".compareTo("sippi") → \'s\'(115) - \'p\'(112) = 3.',
            },
            {
              question: 'Trap 9 & Trap 10:\n9) text="ObjectOriented" → text.substring(text.indexOf(\'O\', 1)).endsWith(text.substring(text.length() - 3))\n10) base=" Substrings "; p1=base.trim().substring(3,6); p2=base.substring(base.indexOf(\'t\')).trim();\n    System.out.println(p1.concat(p2).equalsIgnoreCase("STRrings") + "-" + base.charAt(p1.length() + p2.length()));',
              answer: '9) "Oriented".endsWith("ted") → true.\n10) p1="str" (3), p2="trings" (6) → "strtrings".equalsIgnoreCase("STRrings") is false; base.charAt(9)=\'g\' → false-g.',
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: SOLVED PROGRAMMING BANK — CHARACTERS, VOWELS, NAMES & VALIDATION
    // =========================================================================
    {
      id: 'c10-strings-programs-char-level',
      title: '7. Solved Programs: Character, Vowel, Name Initials, Duplicates & Validation',
      readTime: '20 min read',
      blocks: [
        {
          heading: 'Programs 1–4: Swap First/Last Char, Swap First/Last Vowel, Odd Name & Duplicate Removal + Palindrome',
          qa: [
            {
              question: 'Show Solution: Swap First & Last Char + Swap First & Last Vowel + Odd Name Check',
              answer: 'For Odd Name, check if EVERY character’s ASCII code ((int)ch) is odd.',
              code: `class CharAndVowelOps {
    // Q3: Swap first and last characters
    static String swapFirstLast(String s) {
        if (s.length() <= 1) return s;
        return s.charAt(s.length() - 1) + s.substring(1, s.length() - 1) + s.charAt(0);
    }

    // Q4: Swap first vowel with last vowel
    static String swapFirstLastVowel(String s) {
        String v = "AEIOUaeiou";
        int first = -1, last = -1;
        for (int i = 0; i < s.length(); i++) {
            if (v.indexOf(s.charAt(i)) != -1) {
                if (first == -1) first = i;
                last = i;
            }
        }
        if (first == -1 || first == last) return s;
        return s.substring(0, first) + s.charAt(last)
             + s.substring(first + 1, last) + s.charAt(first)
             + s.substring(last + 1);
    }

    // Q7: Odd Name check (every char has odd ASCII value)
    static boolean isOddName(String name) {
        for (int i = 0; i < name.length(); i++) {
            if ((int) name.charAt(i) % 2 == 0) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(swapFirstLast("JAVA"));            // AAVJ
        System.out.println(swapFirstLastVowel("COMPUTER"));   // CEMPUTOR
        System.out.println("Is 'ACE' Odd Name? " + isOddName("ACE")); // true (65,67,69)
    }
}`,
            },
            {
              question: 'Show Solution: Remove Duplicate Characters → Reverse → Check Palindrome (Test 2025 Q3)',
              answer: 'Checks res.indexOf(ch) == -1 before appending so each unique character appears only once in original order.',
              code: `import java.util.Scanner;

class UniqueReversePalindrome {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String s = sc.nextLine();

        // 1. Remove duplicate characters
        String unique = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (unique.indexOf(ch) == -1) unique += ch;
        }

        // 2. Reverse updated string
        String rev = "";
        for (int i = unique.length() - 1; i >= 0; i--) rev += unique.charAt(i);

        System.out.println("Without Duplicates: " + unique);
        System.out.println("Reversed          : " + rev);
        System.out.println(unique.equalsIgnoreCase(rev) ? "Palindrome" : "Not a Palindrome");
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 5–6: Name Initials (A. K. DAS & S.C.B With Irregular Spaces)',
          qa: [
            {
              question: 'Show Solution: Format "ARUP KUMAR DAS" → "A. K. DAS" AND "  Subhash   Chandra   Bose  " → "S.C.B"',
              answer: 'No word arrays or split() needed — uses clean single-pass word extraction and lastIndexOf().',
              code: `class NameFormatter {
    // Style 1: "ARUP KUMAR DAS" -> "A. K. DAS" (also works for "SACHIN TENDULKAR" -> "S. TENDULKAR")
    static String shortNameWithSurname(String name) {
        String s = name.trim();
        int lastSpace = s.lastIndexOf(' ');
        if (lastSpace == -1) return s;

        String res = "";
        String w = "";
        for (int i = 0; i <= lastSpace; i++) {
            char ch = s.charAt(i);
            if (ch != ' ') {
                w += ch;
            } else if (!w.isEmpty()) {
                res += Character.toUpperCase(w.charAt(0)) + ". ";
                w = "";
            }
        }
        return res + s.substring(lastSpace + 1);
    }

    // Style 2: "  Subhash   Chandra   Bose  " -> "S.C.B" (no arrays)
    static String allInitials(String name) {
        String s = name.trim() + " ";
        String w = "", initials = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (ch != ' ') {
                w += ch;
            } else if (!w.isEmpty()) {
                if (!initials.isEmpty()) initials += ".";
                initials += Character.toUpperCase(w.charAt(0));
                w = "";
            }
        }
        return initials;
    }

    public static void main(String[] args) {
        System.out.println(shortNameWithSurname("ARUP KUMAR DAS"));       // A. K. DAS
        System.out.println(allInitials("  Subhash   Chandra   Bose  "));  // S.C.B
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 7–9: Reverse Only Alphabets, Sort Characters Without Sorting Algo & Consecutive Pairs',
          qa: [
            {
              question: 'Show Solution: Reverse Only Letters ("A1b@B1a") + Bucket Sort ("aB#1C@" → "BCa1#@") + Consecutive Pairs ("aabbccaa" → 4)',
              answer: 'All three are from your String Programs advanced sheet — solved cleanly without regex or sorting algorithms!',
              code: `class AdvancedCharPrograms {
    // Program Q2: Reverse ONLY alphabetic chars; keep digits & symbols fixed
    static void reverseOnlyLetters(String s) {
        String letters = "";
        for (int i = s.length() - 1; i >= 0; i--) {
            if (Character.isLetter(s.charAt(i))) letters += s.charAt(i);
        }
        String res = "";
        int idx = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            res += Character.isLetter(ch) ? letters.charAt(idx++) : ch;
        }
        System.out.println("Reversed: " + res + " | Palindrome: " + (res.equalsIgnoreCase(s) ? "Yes" : "No"));
    }

    // Program Q4: Sort A-Z, then a-z, then 0-9, then specials in original order (NO sorting algorithm)
    static String sortByCategory(String s) {
        String res = "";
        for (char c = 'A'; c <= 'Z'; c++)
            for (int i = 0; i < s.length(); i++) if (s.charAt(i) == c) res += c;
        for (char c = 'a'; c <= 'z'; c++)
            for (int i = 0; i < s.length(); i++) if (s.charAt(i) == c) res += c;
        for (char c = '0'; c <= '9'; c++)
            for (int i = 0; i < s.length(); i++) if (s.charAt(i) == c) res += c;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isLetterOrDigit(ch)) res += ch;
        }
        return res;
    }

    // Program Q5: Count adjacent identical pairs ("aabbccaa" -> 4)
    static int countConsecutivePairs(String s) {
        int count = 0;
        for (int i = 0; i < s.length() - 1; i++) {
            if (s.charAt(i) == s.charAt(i + 1)) count++;
        }
        return count;
    }

    public static void main(String[] args) {
        reverseOnlyLetters("A1b@B1a");                 // a1B@b1A | Yes
        System.out.println(sortByCategory("aB#1C@"));  // BCa1#@
        System.out.println(countConsecutivePairs("aabbccaa")); // 4
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 10–12: Email Validation, Date (dd/mm/yyyy) Validation, Anagram & Pangram Check',
          qa: [
            {
              question: 'Show Solution: Email Validator + Date Validator (dd/mm/yyyy) (No Regex)',
              answer: 'Checks every structural rule using indexOf(), lastIndexOf(), Character methods, and Integer.parseInt().',
              code: `class PatternValidators {
    // Email Validation (1 '@', at least one '.' after '@', no spaces, starts with letter)
    static boolean isValidEmail(String email) {
        if (email.isEmpty() || !Character.isLetter(email.charAt(0))) return false;
        if (email.indexOf(' ') != -1) return false;
        int at = email.indexOf('@');
        if (at <= 0 || at != email.lastIndexOf('@')) return false; // Must have exactly one '@'
        int dot = email.indexOf('.', at + 1);
        if (dot <= at + 1 || dot == email.length() - 1) return false; // '.' after '@' and not at end
        return true;
    }

    // Date Validation: dd/mm/yyyy (including leap year check!)
    static boolean isValidDate(String d) {
        if (d.length() != 10 || d.charAt(2) != '/' || d.charAt(5) != '/') return false;
        for (int i = 0; i < 10; i++) {
            if (i != 2 && i != 5 && !Character.isDigit(d.charAt(i))) return false;
        }
        int dd = Integer.parseInt(d.substring(0, 2));
        int mm = Integer.parseInt(d.substring(3, 5));
        int yy = Integer.parseInt(d.substring(6, 10));
        if (mm < 1 || mm > 12 || dd < 1 || yy < 1) return false;

        int daysInMonth[] = {31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31};
        boolean leap = (yy % 400 == 0) || (yy % 4 == 0 && yy % 100 != 0);
        if (leap) daysInMonth[1] = 29;
        return dd <= daysInMonth[mm - 1];
    }

    public static void main(String[] args) {
        System.out.println(isValidEmail("piandpixels@gmail.com")); // true
        System.out.println(isValidDate("29/02/2024"));             // true
        System.out.println(isValidDate("29/02/2026"));             // false
    }
}`,
            },
            {
              question: 'Show Solution: Anagram Check (No Built-in Sorting) & Pangram Check',
              answer: 'Both use a 26-letter alphabet frequency count array freq[26] (ignoring case and spaces).',
              code: `class AnagramAndPangram {
    static boolean areAnagrams(String s1, String s2) {
        int freq[] = new int[26];
        for (int i = 0; i < s1.length(); i++) {
            char ch = Character.toLowerCase(s1.charAt(i));
            if (ch >= 'a' && ch <= 'z') freq[ch - 'a']++;
        }
        for (int i = 0; i < s2.length(); i++) {
            char ch = Character.toLowerCase(s2.charAt(i));
            if (ch >= 'a' && ch <= 'z') freq[ch - 'a']--;
        }
        for (int i = 0; i < 26; i++) if (freq[i] != 0) return false;
        return true;
    }

    static boolean isPangram(String s) {
        String low = s.toLowerCase();
        for (char c = 'a'; c <= 'z'; c++) {
            if (low.indexOf(c) == -1) return false;
        }
        return true;
    }

    public static void main(String[] args) {
        System.out.println(areAnagrams("Listen", "Silent")); // true
        System.out.println(isPangram("The quick brown fox jumps over the lazy dog")); // true
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 8: SOLVED PROGRAMMING BANK — WORD EXTRACTION & SENTENCE ALGORITHMS
    // =========================================================================
    {
      id: 'c10-strings-programs-word-level',
      title: '8. Solved Programs: Word Extraction, Sentence Manipulation & Sorting Words',
      readTime: '22 min read',
      blocks: [
        {
          heading: 'Programs 1–4: Max-Vowel Word, Word Frequency, Longest/Shortest Word & "A" → "AN"',
          qa: [
            {
              question: 'Show Solution: Word With Most Vowels (Test 2025 Q1) + Longest & Shortest Word (Ignoring Punctuation)',
              answer: 'Strips non-letter punctuation from each extracted word before checking length or counting vowels.',
              code: `import java.util.Scanner;

class WordStats {
    static int countVowels(String w) {
        String v = "AEIOUaeiou";
        int c = 0;
        for (int i = 0; i < w.length(); i++) if (v.indexOf(w.charAt(i)) != -1) c++;
        return c;
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a sentence: ");
        String s = sc.nextLine().trim() + " ";

        String w = "", longest = "", shortest = "", maxVowelWord = "";
        int maxVowels = -1;

        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isWhitespace(ch)) {
                if (Character.isLetterOrDigit(ch)) w += ch; // Ignores punctuation
            } else if (!w.isEmpty()) {
                if (longest.isEmpty() || w.length() > longest.length()) longest = w;
                if (shortest.isEmpty() || w.length() < shortest.length()) shortest = w;
                int vc = countVowels(w);
                if (vc > maxVowels) { maxVowels = vc; maxVowelWord = w; }
                w = "";
            }
        }
        System.out.println("Longest Word    : " + longest);
        System.out.println("Shortest Word   : " + shortest);
        System.out.println("Most Vowels Word: " + maxVowelWord + " (" + maxVowels + " vowels)");
    }
}`,
            },
            {
              question: 'Show Solution: Word Frequency (Standalone vs Substring) + Convert Standalone "A" to "AN"',
              answer: 'Watch the classic ICSE distinction: in "THE BIG FAT THEODORE", standalone word "THE" occurs 1 time, whereas substring "THE" occurs 2 times (inside "THE" and "THEODORE"). Both methods are shown below!',
              code: `class WordFrequencyAndReplace {
    // Exact standalone word frequency (Test 2025 Q2 & Assessment Q14)
    static int countExactWord(String sentence, String target) {
        String s = sentence.trim() + " ", w = "";
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isWhitespace(ch)) w += ch;
            else if (!w.isEmpty()) {
                if (w.equalsIgnoreCase(target)) count++;
                w = "";
            }
        }
        return count;
    }

    // Substring occurrence frequency (Q13: "THE" in "THE BIG FAT THEODORE" -> 2)
    static int countSubstring(String sentence, String target) {
        String s = sentence.toUpperCase(), t = target.toUpperCase();
        int count = 0, pos = 0;
        while ((pos = s.indexOf(t, pos)) != -1) {
            count++;
            pos += t.length();
        }
        return count;
    }

    // Q5: Replace standalone 'A' with 'AN' (must NOT modify 'A' inside words like CAT)
    static String replaceStandaloneA(String sentence) {
        String s = sentence.trim() + " ", w = "", res = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isWhitespace(ch)) w += ch;
            else if (!w.isEmpty()) {
                res += (w.equals("A") ? "AN" : w) + " ";
                w = "";
            }
        }
        return res.trim();
    }

    public static void main(String[] args) {
        System.out.println("Exact word 'THE': " + countExactWord("THE BIG FAT THEODORE", "THE"));     // 1
        System.out.println("Substring  'THE': " + countSubstring("THE BIG FAT THEODORE", "THE"));     // 2
        System.out.println(replaceStandaloneA("A CAT SAW A APPLE"));                                   // AN CAT SAW AN APPLE
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 5–8: Reverse Alternate Words, Reverse Word Order, Title Case, "E" Eraser & Acronym',
          qa: [
            {
              question: 'Show Solution: Reverse Alternate Words (Test 2025 Q5) + Reverse Word Order (Assessment Q17)',
              answer: 'Prepending (w + " " + revSent) reverses word order cleanly in one single left-to-right pass without arrays!',
              code: `class SentenceReversers {
    static String reverseWord(String w) {
        String r = "";
        for (int i = w.length() - 1; i >= 0; i--) r += w.charAt(i);
        return r;
    }

    // Test 2025 Q5: Reverse only 2nd, 4th, 6th... words
    // "The universe hides secrets" -> "The esrevinu hides sterces"
    static String reverseAlternateWords(String sentence) {
        String s = sentence.trim() + " ", w = "", res = "";
        int wordNum = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isWhitespace(ch)) w += ch;
            else if (!w.isEmpty()) {
                wordNum++;
                res += (wordNum % 2 == 0 ? reverseWord(w) : w) + " ";
                w = "";
            }
        }
        return res.trim();
    }

    // Assessment Q17: Reverse order of words by prepending
    // "Java is highly robust" -> "robust highly is Java"
    static String reverseWordOrder(String sentence) {
        String s = sentence.trim() + " ", w = "", res = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isWhitespace(ch)) w += ch;
            else if (!w.isEmpty()) {
                res = w + " " + res;
                w = "";
            }
        }
        return res.trim();
    }

    public static void main(String[] args) {
        System.out.println(reverseAlternateWords("The universe hides secrets"));
        System.out.println(reverseWordOrder("Java is highly robust"));
    }
}`,
            },
            {
              question: 'Show Solution: Title Case Converter, Acronym Generator, "E" Eraser & Prefix Sorter (Assessment Q13, Q16, Q19, Q20)',
              answer: 'All solved with core String methods only (no split() or arrays).',
              code: `class AssessmentWordSuite {
    // Q20: Title Case ("building a real time leaderboard" -> "Building A Real Time Leaderboard")
    static String toTitleCase(String sentence) {
        String s = sentence.trim() + " ", w = "", res = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isWhitespace(ch)) w += ch;
            else if (!w.isEmpty()) {
                res += Character.toUpperCase(w.charAt(0)) + w.substring(1).toLowerCase() + " ";
                w = "";
            }
        }
        return res.trim();
    }

    // Q13: Acronym Generator ("object oriented programming methodology" -> "OOPM")
    static String acronym(String phrase) {
        String s = phrase.trim() + " ", w = "", res = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isWhitespace(ch)) w += ch;
            else if (!w.isEmpty()) {
                res += Character.toUpperCase(w.charAt(0));
                w = "";
            }
        }
        return res;
    }

    // Q16: The "E" Eraser (discard any word containing 'e' or 'E')
    static String eraseWordsWithE(String sentence) {
        String s = sentence.trim() + " ", w = "", res = "";
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isWhitespace(ch)) w += ch;
            else if (!w.isEmpty()) {
                if (w.indexOf('e') == -1 && w.indexOf('E') == -1) res += w + " ";
                w = "";
            }
        }
        return res.trim();
    }

    // Q19: Prefix Sorter ("sys_" vs "app_")
    static void countPrefixes(String commands) {
        String s = commands.trim() + " ", w = "";
        int sysCount = 0, appCount = 0;
        for (int i = 0; i < s.length(); i++) {
            char ch = s.charAt(i);
            if (!Character.isWhitespace(ch)) w += ch;
            else if (!w.isEmpty()) {
                if (w.startsWith("sys_")) sysCount++;
                else if (w.startsWith("app_")) appCount++;
                w = "";
            }
        }
        System.out.println("sys_ commands: " + sysCount + ", app_ commands: " + appCount);
    }

    public static void main(String[] args) {
        System.out.println(toTitleCase("building a real time leaderboard"));
        System.out.println(acronym("object oriented programming methodology"));
        System.out.println(eraseWordsWithE("Java is clean and super fast"));
        countPrefixes("sys_reboot app_start sys_update log_clear app_stop");
    }
}`,
            },
          ],
        },
        {
          heading: 'Programs 9–11: Sort Words by Length / Alphabetically & Circular Right Shift by K',
          qa: [
            {
              question: 'Show Solution: Sort Words by Length & Alphabetically (Q16, Q24, Q25) + K-Position Circular Word Shift (Program Q7)',
              answer: 'Extracts words into a String[] array, then uses Selection Sort (by length or compareTo) or modular index shifting for circular rotation by k.',
              code: `class WordSortingAndShift {
    static String[] extractWords(String sentence) {
        String s = sentence.trim() + " ", w = "";
        int count = 0;
        for (int i = 0; i < s.length(); i++) {
            if (!Character.isWhitespace(s.charAt(i))) w += s.charAt(i);
            else if (!w.isEmpty()) { count++; w = ""; }
        }
        String words[] = new String[count];
        int idx = 0;
        for (int i = 0; i < s.length(); i++) {
            if (!Character.isWhitespace(s.charAt(i))) w += s.charAt(i);
            else if (!w.isEmpty()) { words[idx++] = w; w = ""; }
        }
        return words;
    }

    // Sort words shortest -> longest (change condition to words[j].compareToIgnoreCase(words[m]) < 0 for alphabetical!)
    static void sortWordsByLength(String sentence) {
        String words[] = extractWords(sentence);
        for (int i = 0; i < words.length - 1; i++) {
            int m = i;
            for (int j = i + 1; j < words.length; j++) {
                if (words[j].length() < words[m].length()) m = j;
            }
            String t = words[i]; words[i] = words[m]; words[m] = t;
        }
        for (String w : words) System.out.print(w + " ");
        System.out.println();
    }

    // Right circular shift of words by k ("Java is very powerful", 2 -> "very powerful Java is")
    static void rightShiftWords(String sentence, int k) {
        String words[] = extractWords(sentence);
        int n = words.length;
        k = k % n;
        for (int i = n - k; i < n; i++) System.out.print(words[i] + " ");
        for (int i = 0; i < n - k; i++) System.out.print(words[i] + " ");
        System.out.println();
    }

    public static void main(String[] args) {
        sortWordsByLength("Java is extremely powerful");
        rightShiftWords("Java is very powerful", 2);
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 9: COMPLETE 51-QUESTION PRACTICE WORKSHEET CHECKLIST
    // =========================================================================
    {
      id: 'c10-strings-complete-worksheet',
      title: '9. Complete 51-Question String Practice Worksheet',
      readTime: '16 min read',
      blocks: [
        {
          heading: 'Part 1: Core String Questions Sheet (All 30 Questions)',
          steps: [
            'Accept a name and print it in reverse form (AMIT → TIMA).',
            'Convert all capital letters of a String into small letters without using library functions (MY NAME IS SUMIT → my name is sumit).',
            'Take a String and swap its first and last characters.',
            'Take a String and swap the first vowel with the last vowel.',
            'Accept a String and convert each standalone \'A\' to \'AN\' (must not be part of another word).',
            'Remove duplicate characters from a user-given String; also display the ASCII value of each character in an input name.',
            'Odd Name Check: Accept a name and check if the ASCII code of EVERY character is an odd number.',
            'Read a word and print the position of the first vowel (or print "no vowel").',
            'Accept a word and check whether it is a palindrome or not.',
            'Accept a two-word name (First Last) and display in short format (SACHIN TENDULKAR → S. TENDULKAR).',
            'Accept a three-word name (First Middle Last) and display in short form (ARUP KUMAR DAS → A. K. DAS).',
            'Sentence Analysis: Count (a) digits, (b) small & capital letters, (c) alphabets, (d) special characters, (e) vowels, (f) words.',
            'Accept a word and a sentence; count how many times the word appears (Example: \'THE\' in \'THE BIG FAT THEODORE\' → 2 as substring, 1 as standalone word).',
            'Accept a sentence and shift each letter to the second next character (A → C, Y → A, Z → B).',
            'Reverse the order of words in a sentence.',
            'Arrange the words of a sentence in ascending order of their lengths (shortest to longest).',
            'Check whether a String is a valid Email ID.',
            'Check whether a String is a valid Date in dd/mm/yyyy format.',
            'Convert an input word into Piglatin (APPLE → APPLEAY, KING → INGKAY, TROUBLE → OUBLETRAY).',
            'Find and print the longest word in a sentence.',
            'Find and print the shortest word in a sentence.',
            'Accept a sentence and a character; print all words ending with that character.',
            'Accept a sentence and an integer n; print all words that are exactly n letters long.',
            'Accept a sentence and print all words sorted in alphabetical order.',
            'Accept a sentence and sort words from shortest to longest.',
            'Find the word in a sentence whose characters sum to the highest total ASCII value.',
            'Print all words in a sentence whose first and last letters are the same.',
            'Print all words in a sentence whose lengths are prime numbers.',
            'Check if a sentence (or any individual word) is a Pangram (contains all 26 letters A–Z).',
            'Accept a sentence and a target word; print all words in the sentence that are Anagrams of the target word.',
          ],
        },
        {
          heading: 'Part 2: String Programs Advanced Sheet (11 Questions)',
          steps: [
            'Extract every nth character ignoring spaces (using original string indices; print "Invalid" if n > length).',
            'Reverse ONLY alphabetic characters while keeping digits & special symbols in place ("A1b@B1a" → "a1B@b1A") and check palindrome.',
            'Name initials with irregular spacing without word arrays ("  Subhash   Chandra   Bose  " → "S.C.B").',
            'Sort characters without any sorting algorithm: A–Z first, then a–z, then 0–9, then special characters in original order ("aB#1C@" → "BCa1#@").',
            'Count how many times two consecutive characters are identical ("aabbccaa" → 4).',
            'Remove all vowels (case-insensitive, no regex) and display modified string + count removed ("Education" → "dctn", 5).',
            'Right circular shift of words by k positions ("Java is very powerful", 2 → "very powerful Java is").',
            'Display smallest and largest word in a sentence ignoring punctuation.',
            'Validate an Email ID without regex (1 @, at least one . after @, no spaces, starts with letter).',
            'Check if two strings are Anagrams ignoring case & spaces without built-in sorting ("Listen", "Silent").',
            'Check whether an input sentence is a Pangram (ignoring case and spaces).',
          ],
        },
        {
          heading: 'Part 3: Loop-Based Word Extraction Assessment — No split() or Arrays (10 Questions)',
          steps: [
            'The Longest Word Champion: Extract words in a loop and print the single longest word.',
            'Bounded Length Filter: Print every word that has exactly 4 letters (ignoring punctuation).',
            'The Acronym Generator: Pull the capitalized first letter of every word ("object oriented programming methodology" → "OOPM").',
            'Target Word Frequency Counter: Count exact case-insensitive matches of a target word.',
            'Vowel-Starting Word Extractor: Print every word beginning with a vowel (A, E, I, O, U).',
            'The "E" Eraser: Reconstruct the sentence excluding any word containing \'e\' or \'E\'.',
            'Word-by-Word Reverser: Prepend extracted words left-to-right ("Java is highly robust" → "robust highly is Java").',
            'Palindrome Word Hunter: Reverse each extracted word via nested loop and print palindromes.',
            'Prefix Sorter: Count space-separated commands starting with "sys_" vs "app_" using .startsWith().',
            'Title Case Converter: Capitalize the first letter of each extracted word and lowercase the rest.',
          ],
        },
      ],
    },
  ],
};