export const fileHandlingTopic = {
  id: 'c11-file-handling',
  title: 'Basic I/O & Data File Handling (Text & Binary Files)',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: STREAMS, JAVA.IO HIERARCHY, CONSOLE I/O & TEXT VS BINARY
    // =========================================================================
    {
      id: 'c11-io-streams-basics',
      title: '1. Streams, java.io Hierarchy, Console BufferedReader & Text vs Binary Files',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'Why Do We Need Data Files & Streams?',
          paragraphs: [
            'Variables and arrays store data in primary memory (RAM), which is volatile — the moment a Java program terminates, all data in RAM is permanently lost. Data File Handling stores information permanently on secondary storage (HDD/SSD) so programs can write, retrieve, append, search, and update records across runs.',
            'In Java, all input and output operations happen through a Stream — an ordered, logical sequence (flow) of data connecting a program to a data source (keyboard, file, network) or destination (monitor, file, printer). All file-handling classes belong to the java.io package (imported via import java.io.*;).',
          ],
          bullets: [
            'Input Stream: Reads data FROM an external source (keyboard or file) INTO the Java program.',
            'Output Stream: Writes data FROM the Java program OUT TO an external destination (screen or file).',
            'Three Predefined Standard Streams (in java.lang.System): System.in (standard keyboard input), System.out (standard console output), and System.err (standard error output).',
          ],
        },
        {
          heading: 'Two Main Stream Families in java.io: Byte Streams vs Character Streams',
          codeTitle: 'Core java.io Stream Hierarchy (ISC Syllabus)',
          code: `java.io Streams
├── 1. Character Streams (16-bit Unicode chars -> Used for TEXT files)
│   ├── Reader (Abstract)
│   │   ├── InputStreamReader  -->  FileReader
│   │   └── BufferedReader
│   └── Writer (Abstract)
│       ├── OutputStreamWriter -->  FileWriter
│       ├── BufferedWriter
│       └── PrintWriter
│
└── 2. Byte Streams (8-bit raw bytes -> Used for BINARY files)
    ├── InputStream (Abstract)
    │   ├── FileInputStream
    │   └── FilterInputStream  -->  DataInputStream
    └── OutputStream (Abstract)
        ├── FileOutputStream
        └── FilterOutputStream -->  DataOutputStream`,
          table: {
            headers: ['Basis of Difference', 'Byte Streams', 'Character Streams'],
            rows: [
              ['Unit of Data', 'Reads/writes raw 8-bit bytes.', 'Reads/writes 16-bit Unicode characters.'],
              ['Base Abstract Classes', 'InputStream and OutputStream.', 'Reader and Writer.'],
              ['Key ISC Classes', 'FileInputStream, FileOutputStream, DataInputStream, DataOutputStream.', 'FileReader, FileWriter, BufferedReader, BufferedWriter, PrintWriter.'],
              ['Best Used For', 'Binary files (.dat, images, audio, raw primitives).', 'Human-readable text files (.txt, .csv, source code).'],
            ],
          },
        },
        {
          heading: 'Text Files vs Binary Files (High-Frequency ISC 2-Mark Comparison)',
          table: {
            headers: ['Feature', 'Text File (Character File)', 'Binary File (Byte File)'],
            rows: [
              ['Storage Format', 'Stores everything as ASCII / Unicode characters (human-readable).', 'Stores data in exact internal binary bit format (not human-readable).'],
              ['Readability', 'Can be opened and read directly in Notepad / VS Code.', 'Appears as gibberish symbols in a plain text editor.'],
              ['Memory / Storage Size', 'Larger — e.g., integer 123456 takes 6 characters (6 bytes in UTF-8), plus newline delimiters.', 'Compact — any int ALWAYS takes exactly 4 bytes regardless of digit count.'],
              ['Processing Speed', 'Slightly slower (requires converting numbers to/from String text).', 'Faster (no text-to-number parsing overhead).'],
              ['EOF Detection in Java', 'readLine() returns null  |  read() returns -1.', 'Throws EOFException when reading past the end of the file.'],
              ['Java Classes Used', 'FileReader, BufferedReader, FileWriter, BufferedWriter, PrintWriter.', 'FileInputStream, DataInputStream, FileOutputStream, DataOutputStream.'],
            ],
          },
        },
        {
          heading: 'Console Input Using BufferedReader (Classic ISC Alternative to Scanner)',
          paragraphs: [
            'Before Scanner was introduced in Java 5, ISC programs took keyboard input by wrapping System.in (byte stream) inside an InputStreamReader (bridge converting bytes → chars), and then inside a BufferedReader (for fast line-by-line reading). Because readLine() always returns a String, numeric values must be parsed via wrapper methods like Integer.parseInt() and Double.parseDouble().',
          ],
          codeTitle: 'ConsoleBufferedReader.java',
          code: `import java.io.*;

class ConsoleBufferedReader {
    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new InputStreamReader(System.in));

        System.out.print("Enter student name: ");
        String name = br.readLine();

        System.out.print("Enter roll number: ");
        int roll = Integer.parseInt(br.readLine());

        System.out.print("Enter percentage: ");
        double pct = Double.parseDouble(br.readLine());

        System.out.print("Enter grade character: ");
        char grade = br.readLine().charAt(0);

        System.out.println(roll + " | " + name + " | " + pct + "% | Grade " + grade);
    }
}`,
          callout: {
            type: 'warning',
            title: 'Mandatory Checked Exception Rule (throws IOException)',
            text: 'Almost every constructor and read/write method in java.io throws the checked exception IOException (or its subclass FileNotFoundException). Your code will NOT compile unless you either wrap file operations in try-catch(IOException e) OR declare "throws IOException" in the method header!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: WRITING & APPENDING TEXT FILES
    // =========================================================================
    {
      id: 'c11-io-text-write',
      title: '2. Text Files: Writing, Appending, Flushing & Closing (FileWriter, BufferedWriter, PrintWriter)',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'The Standard ISC 3-Layer Text-Writing Chain',
          paragraphs: [
            'In ISC Java, text files are written by chaining three character-output classes together. Each layer adds a specific capability:',
          ],
          steps: [
            'FileWriter: Connects directly to the physical text file on disk. Accepts a filename and an optional boolean append flag.',
            'BufferedWriter: Wraps FileWriter and collects characters in a fast memory buffer before writing them to disk in bulk — dramatically reducing slow disk I/O calls.',
            'PrintWriter: Wraps BufferedWriter and gives us convenient print() and println() methods (just like System.out) that automatically convert ints, doubles, booleans, and Strings to text!',
          ],
          codeTitle: 'Overwrite Mode vs Append Mode Syntax',
          code: `// 1. OVERWRITE MODE (Default: append = false)
//    Creates the file if it does NOT exist; ERASES old content if it ALREADY exists!
FileWriter fw = new FileWriter("students.txt");
BufferedWriter bw = new BufferedWriter(fw);
PrintWriter pw = new PrintWriter(bw);

// 2. APPEND MODE (append = true)
//    Creates the file if it does NOT exist; KEEPS old content and adds new lines at the end!
FileWriter fwAppend = new FileWriter("students.txt", true);
BufferedWriter bwAppend = new BufferedWriter(fwAppend);
PrintWriter pwAppend = new PrintWriter(bwAppend);

// Shorthand 1-line chained declaration (very clean for ISC exams!):
PrintWriter out = new PrintWriter(new BufferedWriter(new FileWriter("students.txt", true)));`,
        },
        {
          heading: 'Essential Methods of FileWriter, BufferedWriter & PrintWriter',
          table: {
            headers: ['Class', 'Key Methods', 'Purpose'],
            rows: [
              ['FileWriter', 'new FileWriter(name)\nnew FileWriter(name, true)', 'Opens file for overwriting (false) or appending (true).'],
              ['BufferedWriter', 'write(String s), newLine(), flush(), close()', 'Buffers output characters efficiently; newLine() writes an OS-independent line break.'],
              ['PrintWriter', 'print(x), println(x), flush(), close()', 'Writes formatted text for any primitive or String; close() flushes the buffer and releases the file lock.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Why Forgetting pw.close() Produces an Empty File!',
            text: 'Because BufferedWriter holds written text temporarily in RAM (the buffer), exiting main() without calling pw.close() (or pw.flush()) leaves the buffered text unwritten — resulting in a 0-byte empty file on disk! Closing the outermost stream (pw.close()) automatically flushes and closes the underlying BufferedWriter and FileWriter (though closing bw and fw too is fine).',
          },
        },
        {
          heading: 'Complete Example: Creating & Appending Names to a Text File',
          codeTitle: 'WriteNamesText.java',
          code: `import java.io.*;
import java.util.Scanner;

class WriteNamesText {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);

        // Pass true to append instead of erasing previous records
        PrintWriter pw = new PrintWriter(new BufferedWriter(new FileWriter("names.txt", true)));

        System.out.print("How many student names to add? ");
        int n = sc.nextInt();
        sc.nextLine(); // Consume leftover newline

        for (int i = 1; i <= n; i++) {
            System.out.print("Enter name " + i + ": ");
            String name = sc.nextLine();
            pw.println(name); // Writes name followed by newline into buffer
        }

        pw.close(); // Flushes buffer to disk and closes file!
        System.out.println("Successfully saved " + n + " names to names.txt.");
    }
}`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: READING TEXT FILES, EOF & FILE CLASS UTILITIES
    // =========================================================================
    {
      id: 'c11-io-text-read',
      title: '3. Reading Text Files (BufferedReader, FileReader, Scanner) & the File Class',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'Three Ways to Read a Text File in Java',
          paragraphs: [
            'Just like writing, reading text files in ISC Java is typically done line-by-line with FileReader + BufferedReader, character-by-character with FileReader.read(), or token-by-token with Scanner(new File(...)).',
          ],
          table: {
            headers: ['Approach', 'Reading Loop Pattern', 'EOF (End-of-File) Signal'],
            rows: [
              ['1. Line-by-Line (Most Common in ISC)', 'String line;\nwhile ((line = br.readLine()) != null) { ... }', 'br.readLine() returns null when no more lines remain.'],
              ['2. Character-by-Character', 'int ch;\nwhile ((ch = fr.read()) != -1) { char c = (char) ch; ... }', 'fr.read() returns -1 (an int!) at End of File.'],
              ['3. Scanner on File', 'Scanner fsc = new Scanner(new File("a.txt"));\nwhile (fsc.hasNextLine()) { String s = fsc.nextLine(); }', 'fsc.hasNextLine() (or hasNext()) returns false at EOF.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Why FileReader.read() Returns int Instead of char!',
            text: 'In Java, char is an unsigned 16-bit type (range 0 to 65,535), so it CANNOT hold -1! Therefore FileReader.read() returns an int (0..65535 for a valid character, or -1 for EOF). Always store the result in an int first, test != -1, and ONLY THEN cast to (char)!',
          },
        },
        {
          heading: 'Worked Example: Reading Line-by-Line vs Character-by-Character',
          codeTitle: 'ReadTextDemo.java',
          code: `import java.io.*;

class ReadTextDemo {
    public static void main(String[] args) throws IOException {
        // Method 1: Line-by-Line using BufferedReader + FileReader
        BufferedReader br = new BufferedReader(new FileReader("names.txt"));
        String line;
        int lineNo = 1;
        while ((line = br.readLine()) != null) {
            System.out.println(lineNo + ": " + line);
            lineNo++;
        }
        br.close();

        // Method 2: Character-by-Character using FileReader.read()
        FileReader fr = new FileReader("names.txt");
        int code, vowels = 0;
        while ((code = fr.read()) != -1) {
            char ch = (char) code;
            if ("AEIOUaeiou".indexOf(ch) != -1) vowels++;
        }
        fr.close();
        System.out.println("Total vowels in file = " + vowels);
    }
}`,
        },
        {
          heading: 'Useful java.io.File Class Methods (Deleting & Renaming for Record Updates)',
          paragraphs: [
            'The File class does NOT read or write content inside a file — instead, it represents a file/folder path on disk so you can check existence, inspect size, delete old files, or rename a temporary file after modifying/deleting records.',
          ],
          table: {
            headers: ['Method (on File f = new File("data.txt"))', 'Return Type', 'What It Does'],
            rows: [
              ['f.exists()', 'boolean', 'Returns true if the file or directory exists on disk.'],
              ['f.length()', 'long', 'Returns the size of the file in bytes.'],
              ['f.getName() / f.getAbsolutePath()', 'String', 'Returns the filename or full directory path.'],
              ['f.delete()', 'boolean', 'Deletes the file permanently from disk (must close all open streams first!).'],
              ['f.renameTo(File dest)', 'boolean', 'Renames/moves file f to dest (e.g., tempFile.renameTo(origFile)).'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: BINARY FILES (DATAOUTPUTSTREAM, DATAINPUTSTREAM & EOFEXCEPTION)
    // =========================================================================
    {
      id: 'c11-io-binary-files',
      title: '4. Binary Files: DataOutputStream, DataInputStream & EOFException Handling',
      readTime: '11 min read',
      blocks: [
        {
          heading: 'How Binary File Streams Work in Java',
          paragraphs: [
            'Binary files store Java primitive values (int, double, boolean, char) and UTF-encoded Strings directly in raw binary bytes without converting them into human-readable text. In ISC Java, we chain FileOutputStream → DataOutputStream to write binary data, and FileInputStream → DataInputStream to read it back.',
          ],
          codeTitle: 'Creating Binary Output & Input Streams',
          code: `// Writing to a Binary File (pass true as 2nd arg to FileOutputStream to APPEND!)
FileOutputStream fos = new FileOutputStream("records.dat");        // Overwrite
FileOutputStream fosApp = new FileOutputStream("records.dat", true); // Append
DataOutputStream dos = new DataOutputStream(fos);

// Reading from a Binary File
FileInputStream fis = new FileInputStream("records.dat");
DataInputStream dis = new DataInputStream(fis);`,
        },
        {
          heading: 'Paired Write & Read Methods (DataOutputStream ↔ DataInputStream)',
          table: {
            headers: ['Data Type', 'Write Method (DataOutputStream)', 'Read Method (DataInputStream)', 'Bytes Stored'],
            rows: [
              ['int', 'dos.writeInt(int v)', 'dis.readInt()', '4 bytes'],
              ['long', 'dos.writeLong(long v)', 'dis.readLong()', '8 bytes'],
              ['float', 'dos.writeFloat(float v)', 'dis.readFloat()', '4 bytes'],
              ['double', 'dos.writeDouble(double v)', 'dis.readDouble()', '8 bytes'],
              ['char', 'dos.writeChar(int v)', 'dis.readChar()', '2 bytes'],
              ['boolean', 'dos.writeBoolean(boolean v)', 'dis.readBoolean()', '1 byte'],
              ['String', 'dos.writeUTF(String s)', 'dis.readUTF()', '2-byte length prefix + modified UTF-8 bytes'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Two Golden Rules of Binary File Handling (Never Break These!)',
            text: '1) EXACT ORDER RULE: You MUST read fields back in the EXACT SAME order and data types in which they were written! If you wrote (writeInt, writeUTF, writeDouble) and try reading (readUTF, readInt, readDouble), Java misinterprets the raw bytes and produces garbage or crashes.\n2) CATCH ORDER RULE: DataInputStream signals End-of-File by throwing EOFException (a subclass of IOException). Always catch EOFException BEFORE IOException — catching IOException first hides EOFException and causes a compile-time error!',
          },
        },
        {
          heading: 'Standard ISC EOFException Pattern for Reading All Binary Records',
          codeTitle: 'BinaryEofPattern.java',
          code: `import java.io.*;

class BinaryEofPattern {
    public static void main(String[] args) throws IOException {
        DataInputStream dis = new DataInputStream(new FileInputStream("records.dat"));
        boolean eof = false;

        while (!eof) {
            try {
                // Read fields in the EXACT sequence they were written!
                int id = dis.readInt();
                String name = dis.readUTF();
                double salary = dis.readDouble();
                System.out.println(id + "\\t" + name + "\\t" + salary);
            } catch (EOFException e) {
                eof = true; // Clean exit when End-of-File is reached!
            }
        }
        dis.close();
    }
}`,
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: SOLVED ISC TEXT FILE PROGRAMMING BANK (4 FULL PROGRAMS)
    // =========================================================================
    {
      id: 'c11-io-text-programs',
      title: '5. Solved ISC Text File Programming Bank (4 Complete Board Programs)',
      readTime: '20 min read',
      blocks: [
        {
          heading: 'Program 1: StudentTextFile (Write Records & Filter Marks >= 75)',
          paragraphs: [
            'Write a Java program to accept Name, Roll Number, and Marks of N students and store each record on a separate line (separated by commas) in a text file "students.txt". Then read "students.txt" using BufferedReader and StringTokenizer to display all students who scored 75 or above.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for StudentTextFile',
              answer: 'Stores comma-separated records (CSV style) via PrintWriter, then parses each line cleanly using StringTokenizer(line, ",").',
              code: `import java.io.*;
import java.util.*;

class StudentTextFile {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);

        // Step 1: Write N student records to students.txt
        PrintWriter pw = new PrintWriter(new BufferedWriter(new FileWriter("students.txt")));
        System.out.print("Enter number of students: ");
        int n = sc.nextInt();

        for (int i = 1; i <= n; i++) {
            System.out.print("Roll No: ");
            int roll = sc.nextInt();
            sc.nextLine();
            System.out.print("Name: ");
            String name = sc.nextLine();
            System.out.print("Marks: ");
            double marks = sc.nextDouble();
            pw.println(roll + "," + name + "," + marks);
        }
        pw.close();

        // Step 2: Read file and display students scoring >= 75
        BufferedReader br = new BufferedReader(new FileReader("students.txt"));
        String line;
        System.out.println("\\n--- Distinction Students (Marks >= 75) ---");
        while ((line = br.readLine()) != null) {
            StringTokenizer st = new StringTokenizer(line, ",");
            int roll = Integer.parseInt(st.nextToken());
            String name = st.nextToken();
            double marks = Double.parseDouble(st.nextToken());
            if (marks >= 75.0) {
                System.out.println(roll + "\\t" + name + "\\t" + marks);
            }
        }
        br.close();
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 2: TextStats (Count Lines, Words, Vowels, Digits & Spaces in a Text File)',
          paragraphs: [
            'Write a Java program to read an existing text file "story.txt" and display the total number of lines, words, vowels, digits, and blank spaces present in it.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for TextStats',
              answer: 'Combines BufferedReader line-by-line traversal with StringTokenizer for word counting and Character methods for character classification.',
              code: `import java.io.*;
import java.util.StringTokenizer;

class TextStats {
    public static void main(String[] args) {
        int lines = 0, words = 0, vowels = 0, digits = 0, spaces = 0;

        try {
            BufferedReader br = new BufferedReader(new FileReader("story.txt"));
            String line;
            while ((line = br.readLine()) != null) {
                lines++;
                StringTokenizer st = new StringTokenizer(line, " ,.!?;:");
                words += st.countTokens();

                for (int i = 0; i < line.length(); i++) {
                    char ch = line.charAt(i);
                    if ("AEIOUaeiou".indexOf(ch) != -1) vowels++;
                    else if (Character.isDigit(ch)) digits++;
                    else if (ch == ' ') spaces++;
                }
            }
            br.close();

            System.out.println("Lines  : " + lines);
            System.out.println("Words  : " + words);
            System.out.println("Vowels : " + vowels);
            System.out.println("Digits : " + digits);
            System.out.println("Spaces : " + spaces);
        } catch (FileNotFoundException e) {
            System.out.println("Error: story.txt was not found!");
        } catch (IOException e) {
            System.out.println("I/O Error: " + e.getMessage());
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 3: CopyPalindromes (Filter Palindrome Words From source.txt → palin.txt)',
          paragraphs: [
            'Write a Java program to read words from "source.txt", identify all palindrome words (length >= 2, case-insensitive), and write each palindrome word onto a new line in "palin.txt", printing the count of copied words.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for CopyPalindromes',
              answer: 'Opens input BufferedReader and output PrintWriter together, checks each token with two pointers, and closes both streams at the end.',
              code: `import java.io.*;
import java.util.StringTokenizer;

class CopyPalindromes {
    static boolean isPalindrome(String w) {
        if (w.length() < 2) return false;
        int l = 0, r = w.length() - 1;
        while (l < r) {
            if (Character.toLowerCase(w.charAt(l)) != Character.toLowerCase(w.charAt(r))) {
                return false;
            }
            l++;
            r--;
        }
        return true;
    }

    public static void main(String[] args) throws IOException {
        BufferedReader br = new BufferedReader(new FileReader("source.txt"));
        PrintWriter pw = new PrintWriter(new BufferedWriter(new FileWriter("palin.txt")));

        String line;
        int count = 0;
        while ((line = br.readLine()) != null) {
            StringTokenizer st = new StringTokenizer(line, " ,.!?;:\\t");
            while (st.hasMoreTokens()) {
                String word = st.nextToken();
                if (isPalindrome(word)) {
                    pw.println(word);
                    count++;
                }
            }
        }

        br.close();
        pw.close();
        System.out.println("Copied " + count + " palindrome words to palin.txt.");
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 4: DeleteTextRecord (Delete a Record Using a Temporary File + renameTo)',
          paragraphs: [
            'Since sequential text files cannot delete a line directly in the middle, the standard ISC technique is: read every record from "students.txt", copy all records EXCEPT the target roll number into "temp.txt", close both files, delete "students.txt", and rename "temp.txt" to "students.txt".',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for DeleteTextRecord',
              answer: 'CRITICAL: Always call br.close() and pw.close() BEFORE calling origFile.delete() and tempFile.renameTo(origFile) — otherwise Windows blocks deletion of open files!',
              code: `import java.io.*;
import java.util.*;

class DeleteTextRecord {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter Roll Number to delete: ");
        int targetRoll = sc.nextInt();

        File origFile = new File("students.txt");
        File tempFile = new File("temp.txt");

        BufferedReader br = new BufferedReader(new FileReader(origFile));
        PrintWriter pw = new PrintWriter(new BufferedWriter(new FileWriter(tempFile)));

        String line;
        boolean found = false;
        while ((line = br.readLine()) != null) {
            StringTokenizer st = new StringTokenizer(line, ",");
            int roll = Integer.parseInt(st.nextToken());
            if (roll == targetRoll) {
                found = true; // Skip writing this record to temp.txt
            } else {
                pw.println(line);
            }
        }

        br.close();
        pw.close();

        if (found) {
            origFile.delete();
            tempFile.renameTo(origFile);
            System.out.println("Record with Roll No " + targetRoll + " deleted successfully.");
        } else {
            tempFile.delete();
            System.out.println("Record with Roll No " + targetRoll + " not found.");
        }
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: SOLVED ISC BINARY FILE PROGRAMMING BANK (4 FULL PROGRAMS)
    // =========================================================================
    {
      id: 'c11-io-binary-programs',
      title: '6. Solved ISC Binary File Programming Bank (4 Complete Board Programs)',
      readTime: '20 min read',
      blocks: [
        {
          heading: 'Program 1: EmployeeBinFile (Write & Filter Salary > Rs. 50,000 in emp.dat)',
          paragraphs: [
            'Write a Java program to store Employee Code (int), Name (String), and Basic Salary (double) of N employees into a binary file "emp.dat". Then read "emp.dat" using DataInputStream and display all employees earning more than Rs. 50,000 along with their count.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for EmployeeBinFile',
              answer: 'Writes (int, UTF, double) via DataOutputStream and reads back in the exact same order inside a try-catch(EOFException) loop.',
              code: `import java.io.*;
import java.util.Scanner;

class EmployeeBinFile {
    public static void main(String[] args) throws IOException {
        Scanner sc = new Scanner(System.in);

        // Step 1: Write employee records to binary file emp.dat
        DataOutputStream dos = new DataOutputStream(new FileOutputStream("emp.dat"));
        System.out.print("Enter number of employees: ");
        int n = sc.nextInt();

        for (int i = 1; i <= n; i++) {
            System.out.print("Employee Code: ");
            int code = sc.nextInt();
            sc.nextLine();
            System.out.print("Employee Name: ");
            String name = sc.nextLine();
            System.out.print("Basic Salary: ");
            double sal = sc.nextDouble();

            dos.writeInt(code);
            dos.writeUTF(name);
            dos.writeDouble(sal);
        }
        dos.close();

        // Step 2: Read emp.dat and filter salary > 50000
        DataInputStream dis = new DataInputStream(new FileInputStream("emp.dat"));
        int highCount = 0;
        System.out.println("\\n--- Employees with Salary > Rs. 50,000 ---");
        while (true) {
            try {
                int code = dis.readInt();
                String name = dis.readUTF();
                double sal = dis.readDouble();
                if (sal > 50000.0) {
                    System.out.println(code + "\\t" + name + "\\tRs. " + sal);
                    highCount++;
                }
            } catch (EOFException e) {
                break;
            }
        }
        dis.close();
        System.out.println("Total matching employees = " + highCount);
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 2: ProductInventory (Append Records & Compute Total Stock Value)',
          paragraphs: [
            'Write a class ProductInventory with methods addProducts() (appending Product Code, Name, Quantity, and Unit Price to "stock.dat") and displayValuation() (reading every record, printing item value = qty × price, and displaying grand total inventory value).',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for ProductInventory',
              answer: 'Passing true to FileOutputStream("stock.dat", true) preserves existing binary records while appending new ones.',
              code: `import java.io.*;
import java.util.Scanner;

class ProductInventory {
    static void addProducts() throws IOException {
        Scanner sc = new Scanner(System.in);
        DataOutputStream dos = new DataOutputStream(new FileOutputStream("stock.dat", true));

        System.out.print("How many products to append? ");
        int n = sc.nextInt();
        for (int i = 1; i <= n; i++) {
            System.out.print("Product Code: ");
            int code = sc.nextInt();
            sc.nextLine();
            System.out.print("Product Name: ");
            String name = sc.nextLine();
            System.out.print("Quantity & Unit Price: ");
            int qty = sc.nextInt();
            double price = sc.nextDouble();

            dos.writeInt(code);
            dos.writeUTF(name);
            dos.writeInt(qty);
            dos.writeDouble(price);
        }
        dos.close();
    }

    static void displayValuation() throws IOException {
        DataInputStream dis = new DataInputStream(new FileInputStream("stock.dat"));
        double grandTotal = 0.0;
        System.out.println("Code\\tName\\tQty\\tPrice\\tValue");

        while (true) {
            try {
                int code = dis.readInt();
                String name = dis.readUTF();
                int qty = dis.readInt();
                double price = dis.readDouble();
                double val = qty * price;
                grandTotal += val;
                System.out.println(code + "\\t" + name + "\\t" + qty + "\\t" + price + "\\t" + val);
            } catch (EOFException e) {
                break;
            }
        }
        dis.close();
        System.out.println("Grand Total Inventory Value = Rs. " + grandTotal);
    }

    public static void main(String[] args) throws IOException {
        addProducts();
        displayValuation();
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 3: SearchBinRecord (Search a Binary Student File by Roll Number)',
          paragraphs: [
            'Given a binary file "student.dat" containing Roll Number (int), Name (String), and Total Marks (double), write a Java program to input a target Roll Number and search the file, displaying the matching record or "Record Not Found".',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for SearchBinRecord',
              answer: 'Handles both FileNotFoundException (missing file) and EOFException (end of records) cleanly.',
              code: `import java.io.*;
import java.util.Scanner;

class SearchBinRecord {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter Roll Number to search: ");
        int key = sc.nextInt();
        boolean found = false;

        try {
            DataInputStream dis = new DataInputStream(new FileInputStream("student.dat"));
            while (true) {
                try {
                    int roll = dis.readInt();
                    String name = dis.readUTF();
                    double marks = dis.readDouble();
                    if (roll == key) {
                        System.out.println("Record Found -> Roll: " + roll + ", Name: " + name + ", Marks: " + marks);
                        found = true;
                        break;
                    }
                } catch (EOFException e) {
                    break;
                }
            }
            dis.close();
            if (!found) System.out.println("Record Not Found.");
        } catch (FileNotFoundException e) {
            System.out.println("student.dat does not exist.");
        } catch (IOException e) {
            System.out.println("I/O Error: " + e.getMessage());
        }
    }
}`,
            },
          ],
        },
        {
          heading: 'Program 4: SplitBinaryNumbers (Split numbers.dat Into even.dat & odd.dat)',
          paragraphs: [
            'Write a Java program that reads integers from a binary file "numbers.dat" until EOF and separates all even numbers into "even.dat" and all odd numbers into "odd.dat", displaying counts of each.',
          ],
          qa: [
            {
              question: 'Show Complete Java Solution for SplitBinaryNumbers',
              answer: 'Opens one DataInputStream and two DataOutputStreams simultaneously, routing each read integer by num % 2 == 0.',
              code: `import java.io.*;

class SplitBinaryNumbers {
    public static void main(String[] args) throws IOException {
        DataInputStream dis = new DataInputStream(new FileInputStream("numbers.dat"));
        DataOutputStream evenOut = new DataOutputStream(new FileOutputStream("even.dat"));
        DataOutputStream oddOut = new DataOutputStream(new FileOutputStream("odd.dat"));

        int evenCount = 0, oddCount = 0;
        while (true) {
            try {
                int num = dis.readInt();
                if (num % 2 == 0) {
                    evenOut.writeInt(num);
                    evenCount++;
                } else {
                    oddOut.writeInt(num);
                    oddCount++;
                }
            } catch (EOFException e) {
                break;
            }
        }

        dis.close();
        evenOut.close();
        oddOut.close();

        System.out.println("Split complete -> Even: " + evenCount + ", Odd: " + oddCount);
    }
}`,
            },
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: COMPLETE PRACTICE BANK (20 MCQS, THEORY Q&A & ERROR DRILLS)
    // =========================================================================
    {
      id: 'c11-io-practice-bank',
      title: '7. Complete Practice Bank (20 ISC MCQs, Theory Q&A & Find-the-Error Drills)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Part A: 20 ISC Board-Style MCQs on File Handling & Streams',
          qa: [
            {
              question: 'MCQ 1. Which package contains all standard Java file-handling and stream classes?\n(a) java.lang   (b) java.util   (c) java.io   (d) java.file',
              answer: 'Correct Option: (c) java.io.',
            },
            {
              question: 'MCQ 2. Character streams in Java process data in units of:\n(a) 8-bit bytes   (b) 16-bit Unicode characters   (c) 32-bit integers   (d) 64-bit longs',
              answer: 'Correct Option: (b) 16-bit Unicode characters.',
            },
            {
              question: 'MCQ 3. Which two abstract classes are the root superclasses of ALL Byte Streams?\n(a) Reader and Writer   (b) InputStream and OutputStream   (c) FileReader and FileWriter   (d) BufferedReader and PrintWriter',
              answer: 'Correct Option: (b) InputStream and OutputStream.',
            },
            {
              question: 'MCQ 4. Which class bridges a byte input stream (like System.in) to a character stream (like BufferedReader)?\n(a) FileReader   (b) DataInputStream   (c) InputStreamReader   (d) PrintWriter',
              answer: 'Correct Option: (c) InputStreamReader.',
            },
            {
              question: 'MCQ 5. What does BufferedReader.readLine() return when the end of a text file is reached?\n(a) -1   (b) "" (empty string)   (c) null   (d) Throws EOFException',
              answer: 'Correct Option: (c) null.',
            },
            {
              question: 'MCQ 6. What does FileReader.read() return when the end of a text file is reached?\n(a) null   (b) 0   (c) -1   (d) \'\\0\'',
              answer: 'Correct Option: (c) -1 (which is why read() has return type int, not char).',
            },
            {
              question: 'MCQ 7. Which statement opens "notes.txt" in APPEND mode so existing contents are preserved?\n(a) new FileWriter("notes.txt")   (b) new FileWriter("notes.txt", false)   (c) new FileWriter("notes.txt", true)   (d) new FileReader("notes.txt", true)',
              answer: 'Correct Option: (c) new FileWriter("notes.txt", true).',
            },
            {
              question: 'MCQ 8. What happens if new FileWriter("log.txt") is executed when "log.txt" already exists with 50 lines?\n(a) Throws FileAlreadyExistsException   (b) Appends to line 51   (c) Overwrites (erases) all existing contents   (d) Prompts the user',
              answer: 'Correct Option: (c) Overwrites (erases) all existing contents.',
            },
            {
              question: 'MCQ 9. Which pair of classes is used to write and read primitive data types & Strings in a BINARY file?\n(a) FileWriter & FileReader   (b) PrintWriter & BufferedReader   (c) DataOutputStream & DataInputStream   (d) Scanner & System',
              answer: 'Correct Option: (c) DataOutputStream & DataInputStream.',
            },
            {
              question: 'MCQ 10. How does DataInputStream signal that it has reached the end of a binary file?\n(a) Returns null   (b) Returns -1   (c) Throws EOFException   (d) Closes automatically',
              answer: 'Correct Option: (c) Throws EOFException.',
            },
            {
              question: 'MCQ 11. Which method of DataOutputStream writes a Java String into a binary file?\n(a) writeString()   (b) println()   (c) writeUTF()   (d) writeLine()',
              answer: 'Correct Option: (c) writeUTF() (and read back with DataInputStream.readUTF()).',
            },
            {
              question: 'MCQ 12. How many bytes does DataOutputStream.writeInt(5) write into a binary file?\n(a) 1 byte   (b) 2 bytes   (c) 4 bytes   (d) 8 bytes',
              answer: 'Correct Option: (c) 4 bytes (every int always occupies 4 bytes in binary format, regardless of its value).',
            },
            {
              question: 'MCQ 13. IOException and FileNotFoundException are classified as:\n(a) Unchecked exceptions   (b) Checked exceptions   (c) Errors   (d) Logical errors',
              answer: 'Correct Option: (b) Checked exceptions (must be caught or declared with throws).',
            },
            {
              question: 'MCQ 14. Why is BufferedWriter wrapped around FileWriter?\n(a) To encrypt the file   (b) To buffer output in memory and reduce slow disk writes   (c) To enable binary writing   (d) To make the file read-only',
              answer: 'Correct Option: (b) To buffer output in memory and reduce slow disk writes.',
            },
            {
              question: 'MCQ 15. What is the role of the flush() method on an output stream?\n(a) Deletes the file   (b) Forces any buffered data in memory to be written immediately to disk   (c) Clears the screen   (d) Rewinds to the start of the file',
              answer: 'Correct Option: (b) Forces any buffered data in memory to be written immediately to disk.',
            },
            {
              question: 'MCQ 16. Which class provides println() for writing formatted text to a file?\n(a) FileWriter   (b) BufferedWriter   (c) PrintWriter   (d) DataOutputStream',
              answer: 'Correct Option: (c) PrintWriter.',
            },
            {
              question: 'MCQ 17. Which exception is thrown when FileReader tries to open a file that does NOT exist?\n(a) EOFException   (b) FileNotFoundException   (c) NullPointerException   (d) ArrayIndexOutOfBoundsException',
              answer: 'Correct Option: (b) FileNotFoundException (a subclass of IOException).',
            },
            {
              question: 'MCQ 18. Which java.io.File method deletes a file from disk?\n(a) remove()   (b) erase()   (c) delete()   (d) clear()',
              answer: 'Correct Option: (c) delete().',
            },
            {
              question: 'MCQ 19. Standard error output stream in Java is represented by:\n(a) System.in   (b) System.out   (c) System.err   (d) System.log',
              answer: 'Correct Option: (c) System.err.',
            },
            {
              question: 'MCQ 20. Which file type is more compact and faster for storing 10,000 numeric double readings?\n(a) Text file (.txt)   (b) Binary file (.dat)   (c) Both take identical space   (d) Neither can store doubles',
              answer: 'Correct Option: (b) Binary file (.dat) — each double takes exactly 8 raw bytes with zero text parsing overhead.',
            },
          ],
        },
        {
          heading: 'Part B: Essential 2-Mark ISC Theory Questions',
          qa: [
            {
              question: '1. Differentiate between FileWriter("a.txt") and FileWriter("a.txt", true).',
              answer: 'FileWriter("a.txt") opens the file in overwrite mode (default append = false), erasing any previous content if the file already exists. FileWriter("a.txt", true) opens it in append mode, preserving existing content and adding new data at the end.',
            },
            {
              question: '2. State the exact roles of FileWriter, BufferedWriter, and PrintWriter when chained together.',
              answer: 'FileWriter establishes the low-level character output connection to the file; BufferedWriter improves efficiency by buffering characters in RAM before writing to disk; PrintWriter provides convenient print() and println() methods for writing strings and primitive types.',
            },
            {
              question: '3. Differentiate between EOF detection in a Text File (BufferedReader) vs a Binary File (DataInputStream).',
              answer: 'BufferedReader.readLine() signals End-of-File cleanly by returning null (and FileReader.read() returns -1). In contrast, DataInputStream methods throw an EOFException when attempting to read past the end of a binary file, which must be caught in a try-catch block.',
            },
            {
              question: '4. Why must all file streams be closed with close() after reading or writing?',
              answer: '1) Closing an output stream flushes any remaining buffered data in RAM out to disk so no data is lost. 2) It releases underlying OS file handles/locks so other programs (or File.delete() / renameTo()) can access the file.',
            },
          ],
        },
        {
          heading: 'Part C: 5 Classic Find-the-Error Drills (File Handling)',
          qa: [
            {
              question: 'Error Drill 1 (Catch Order Bug):\ntry {\n    int x = dis.readInt();\n} catch (IOException e) {\n    System.out.println("IO Error");\n} catch (EOFException e) {\n    System.out.println("End of File");\n}',
              answer: 'Compile-Time Error: EOFException is a subclass of IOException, so catching IOException first makes catch(EOFException e) unreachable! Fix: Place catch(EOFException e) BEFORE catch(IOException e).',
            },
            {
              question: 'Error Drill 2 (Wrong Binary Read Sequence):\n// Written as: dos.writeInt(101); dos.writeUTF("Arin"); dos.writeDouble(95.5);\n// Read as:    String n = dis.readUTF(); int r = dis.readInt(); double m = dis.readDouble();',
              answer: 'Logical / Runtime Error: Binary fields MUST be read in the exact same order and types they were written (readInt → readUTF → readDouble). Reading UTF first misinterprets the 4 bytes of 101 as a UTF string length!',
            },
            {
              question: 'Error Drill 3 (Missing Checked Exception Handling):\npublic static void main(String[] args) {\n    FileReader fr = new FileReader("test.txt");\n    fr.close();\n}',
              answer: 'Compile-Time Error: Unreported checked exceptions FileNotFoundException and IOException. Fix: Add "throws IOException" to main() OR enclose in a try-catch(IOException e) block.',
            },
            {
              question: 'Error Drill 4 (Storing FileReader.read() Directly in char):\nchar ch;\nwhile ((ch = (char) fr.read()) != -1) { System.out.print(ch); }',
              answer: 'Logical Error (Infinite Loop!): char is unsigned (0..65535), so casting -1 to char produces 65535 (\'\\uFFFF\'), which is NEVER equal to -1! Fix: Declare "int code; while ((code = fr.read()) != -1) { char ch = (char) code; ... }".',
            },
            {
              question: 'Error Drill 5 (Forgetting close() Before Deleting/Renaming):\norigFile.delete();\ntempFile.renameTo(origFile);\nbr.close(); pw.close();',
              answer: 'Runtime / Logical Failure: Attempting to delete or rename open files fails on Windows and may drop unflushed buffered text in temp.txt! Fix: Always call br.close(); and pw.close(); BEFORE calling delete() and renameTo().',
            },
          ],
        },
      ],
    },
  ],
};