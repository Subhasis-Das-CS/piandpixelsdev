export const htmlWebDesignTopic = {
  id: 'c8-html-web-design',
  title: 'HTML5 & Web Design (Lists, Tables, Links & Forms)',
  seo: {
    slug: 'icse-class-8-html5-lists-tables-images-links-forms',
    title: 'HTML5 Lists, Tables (rowspan/colspan), Images, Links & Forms | ICSE Class 8',
    h1: 'HTML5 & Web Design: Structure, Lists, Tables, Media, Hyperlinks & Forms — ICSE Class 8',
    description:
      'Complete ICSE Class 8 HTML5 study guide covering document structure, container vs empty tags, ordered/unordered/description lists, tables with rowspan & colspan, images, hyperlinks, audio/video, basic forms, and 15 solved MCQs.',
    keywords: [
      'ICSE Class 8 HTML5',
      'Container vs Empty tags HTML',
      'HTML ordered and unordered lists ul ol li',
      'HTML table rowspan colspan Class 8',
      'HTML img src alt and anchor a href',
      'HTML5 basic form input tags',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: HTML5 STRUCTURE, CONTAINER VS EMPTY TAGS & FORMATTING
    // =========================================================================
    {
      id: 'c8-html-basics-structure',
      title: '1. HTML5 Document Structure, Container vs. Empty Tags & Basic Styling',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-html5-document-structure-container-empty-tags',
        title: 'HTML5 Structure, Container vs Empty Tags & Inline CSS | ICSE Class 8',
        h1: 'HTML5 Fundamentals: Document Skeleton, Tags, Attributes & Text Formatting',
        description:
          'Learn how HTML5 files (.html) work, the difference between Container and Empty tags, attributes, headings h1–h6, and basic inline CSS styling.',
        keywords: ['HTML5 structure DOCTYPE', 'Container vs Empty tags', 'HTML text formatting tags b i u sup sub'],
      },
      blocks: [
        {
          heading: 'What Is HTML5? Document Skeleton & Element Anatomy',
          paragraphs: [
            'HTML (HyperText Markup Language) is the standard markup language used to design and structure web pages. HTML files are saved with the .html or .htm extension and viewed in any web browser (Chrome, Edge, Safari, Firefox).',
            'HTML is NOT case-sensitive (<BODY> and <body> work the same), though lowercase is the modern HTML5 standard. Every HTML5 file begins with <!DOCTYPE html> to tell the browser to use HTML5 mode.',
          ],
          diagram: {
            id: 'c8-html-structure',
            caption: 'Anatomy of an HTML5 document, element/attribute syntax, and Container vs. Empty tags',
          },
        },
        {
          heading: 'Essential Formatting Tags & Inline CSS (style Attribute)',
          table: {
            headers: ['Tag', 'Type', 'Purpose / Effect'],
            rows: [
              ['<h1> to <h6>', 'Container', 'Six heading levels — <h1> is the largest and <h6> is the smallest.'],
              ['<p>...</p>', 'Container', 'Defines a paragraph with automatic blank space above and below.'],
              ['<br>', 'Empty', 'Inserts a single line break (moves text to the next line).'],
              ['<hr>', 'Empty', 'Draws a horizontal thematic divider line across the page.'],
              ['<b>, <i>, <u>', 'Container', 'Makes text Bold (<b> / <strong>), Italic (<i> / <em>), or Underlined (<u>).'],
              ['<sup> and <sub>', 'Container', 'Superscript (e.g., x<sup>2</sup> → x²) and Subscript (e.g., H<sub>2</sub>O → H₂O).'],
              ['style="..."', 'Attribute (Inline CSS)', 'Applies styling in HTML5, e.g., <p style="color: blue; background-color: yellow;">Hi</p>.'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'HTML5 Exam Tip: Inline CSS Replaces Old <font> & bgcolor',
            text: 'In HTML5, visual styling is done using the style attribute (Inline CSS), such as <body style="background-color: #f0f9ff;"> instead of the older HTML4 bgcolor attribute.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: LISTS IN HTML5 (UNORDERED, ORDERED, DESCRIPTION & NESTED)
    // =========================================================================
    {
      id: 'c8-html-lists',
      title: '2. Lists in HTML5: Unordered (<ul>), Ordered (<ol>), Description (<dl>) & Nested',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-html5-lists-ul-ol-dl-nested-lists',
        title: 'HTML5 Lists: Unordered, Ordered, Description & Nested Lists | Class 8',
        h1: 'Creating Lists in HTML5: <ul>, <ol>, <li>, <dl> & Nested Lists',
        description:
          'Master bulleted lists (<ul>), numbered lists (<ol> with type, start, reversed), description lists (<dl>, <dt>, <dd>), and nested lists in HTML5.',
        keywords: ['HTML ul ol li tags', 'Ordered list type start reversed', 'HTML description list dl dt dd'],
      },
      blocks: [
        {
          heading: 'Three Types of Lists in HTML5',
          table: {
            headers: ['List Type', 'Main Tag', 'Item Tag(s)', 'Key Attributes / Options'],
            rows: [
              ['Unordered (Bulleted) List', '<ul>...</ul>', '<li>...</li>', 'Bullet styles via CSS list-style-type: disc (default), circle, square, none.'],
              ['Ordered (Numbered) List', '<ol>...</ol>', '<li>...</li>', 'type="1" | "A" | "a" | "I" | "i", start="5" (starting number), reversed (countdown).'],
              ['Description (Definition) List', '<dl>...</dl>', '<dt> (term) & <dd> (description)', 'Ideal for glossaries and term-definition pairs.'],
            ],
          },
          code: {
            title: 'lists_demo.html (Ordered, Unordered, Nested & Description Lists)',
            language: 'html',
            content: `<!-- Ordered list starting at Roman numeral III -->
<ol type="I" start="3">
  <li>Algorithms & Flowcharts</li>
  <li>Java Fundamentals</li>
</ol>

<!-- Nested List (Unordered list inside an Ordered list item) -->
<ol>
  <li>Programming Tracks
    <ul style="list-style-type: square;">
      <li>Java (BlueJ)</li>
      <li>Python (IDLE)</li>
    </ul>
  </li>
</ol>

<!-- Description List -->
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language used to create web pages.</dd>
</dl>`,
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: TABLES IN HTML5 (tr, th, td, colspan & rowspan)
    // =========================================================================
    {
      id: 'c8-html-tables',
      title: '3. Tables in HTML5: <table>, <tr>, <th>, <td>, colspan & rowspan',
      readTime: '9 min read',
      seo: {
        slug: 'icse-class-8-html5-tables-tr-th-td-rowspan-colspan',
        title: 'HTML5 Tables: <tr>, <th>, <td>, colspan & rowspan | ICSE Class 8',
        h1: 'HTML5 Tables: Building Rows, Headings, Data Cells & Merging With colspan / rowspan',
        description:
          'Visual diagram and complete HTML5 syntax for creating tables, captions, headers, and merging cells horizontally (colspan) and vertically (rowspan).',
        keywords: ['HTML table tags tr th td', 'colspan vs rowspan HTML', 'HTML table caption border'],
      },
      blocks: [
        {
          heading: 'Visual Guide to HTML5 Tables & Cell Merging',
          paragraphs: [
            'HTML tables organize data neatly into rows and columns. Every table is built row-by-row inside <table>...</table> using <tr> (Table Row), <th> (Table Heading — bold & centered by default), and <td> (Table Data cell).',
          ],
          diagram: {
            id: 'c8-html-table-span',
            caption: 'How colspan merges cells horizontally across columns and rowspan merges cells vertically across rows',
          },
          table: {
            headers: ['Tag / Attribute', 'Purpose'],
            rows: [
              ['<table>...</table>', 'Outer container defining the entire table.'],
              ['<caption>...</caption>', 'Adds a centered title right above the table.'],
              ['<tr>...</tr>', 'Defines one horizontal table row.'],
              ['<th>...</th>', 'Defines a header cell (bold and center-aligned by default).'],
              ['<td>...</td>', 'Defines a standard data cell (regular weight, left-aligned by default).'],
              ['colspan="n"', 'Merges n adjacent cells HORIZONTALLY across columns.'],
              ['rowspan="n"', 'Merges n adjacent cells VERTICALLY across rows.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Watch Out When Using rowspan!',
            text: 'When a cell in Row 1 uses rowspan="2", it already occupies that column in Row 2 — so Row 2 must define ONE FEWER <td> tag, otherwise the extra cell shifts out of alignment!',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: IMAGES, HYPERLINKS, AUDIO/VIDEO & BASIC FORMS
    // =========================================================================
    {
      id: 'c8-html-media-links-forms',
      title: '4. Images (<img>), Hyperlinks (<a>), Audio/Video & Basic Forms (<form>)',
      readTime: '10 min read',
      seo: {
        slug: 'icse-class-8-html5-images-hyperlinks-audio-video-forms',
        title: 'HTML5 Images, Hyperlinks, Audio/Video & Forms | ICSE Class 8',
        h1: 'Inserting Images, Hyperlinks, Multimedia & Basic Input Forms in HTML5',
        description:
          'Learn <img> (src, alt, width, height), <a href> internal vs external links, <audio>/<video> controls, and basic <form> inputs (text, password, radio, checkbox, submit).',
        keywords: ['HTML img src alt', 'HTML anchor tag a href target blank', 'HTML5 audio video controls', 'HTML form input radio checkbox'],
      },
      blocks: [
        {
          heading: 'Images, Hyperlinks & HTML5 Audio / Video',
          table: {
            headers: ['Element', 'Key Attributes', 'Example & Role'],
            rows: [
              ['<img> (Empty)', 'src (image path/URL), alt (fallback text), width, height', '<img src="school.jpg" alt="School Campus" width="300">'],
              ['<a> (Anchor / Hyperlink)', 'href (destination URL), target="_blank" (opens in new tab)', '<a href="https://piandpixels.in" target="_blank">Visit Site</a>'],
              ['Internal / Bookmark Link', 'href="#sectionId" jumping to an element with id="sectionId"', '<a href="#top">Back to Top</a>'],
              ['<audio> & <video>', 'src, controls (shows play/pause bar), autoplay, loop', '<audio src="bell.mp3" controls></audio>'],
              ['<iframe>', 'src, width, height', 'Embeds another webpage or video inside the current page.'],
            ],
          },
        },
        {
          heading: 'Basic HTML5 Forms (<form> & <input> Types)',
          paragraphs: [
            'Forms collect user input on a webpage (such as a student registration or quiz form). All input controls sit inside <form>...</form>.',
          ],
          code: {
            title: 'student_form.html (Essential Class 8 Form Controls)',
            language: 'html',
            content: `<form>
  <!-- Single-line text box -->
  Name: <input type="text" placeholder="Enter full name"><br><br>

  <!-- Masked password field -->
  Password: <input type="password"><br><br>

  <!-- Radio buttons: same "name" lets user pick ONLY ONE -->
  Track:
  <input type="radio" name="track" value="java"> Java
  <input type="radio" name="track" value="python"> Python<br><br>

  <!-- Checkboxes: user can select MULTIPLE options -->
  Interests:
  <input type="checkbox"> Coding
  <input type="checkbox"> Robotics<br><br>

  <!-- Submit & Reset buttons -->
  <input type="submit" value="Register">
  <input type="reset" value="Clear">
</form>`,
          },
          callout: {
            type: 'tip',
            title: 'Radio Button vs. Checkbox (Classic 2-Mark Question)',
            text: '• Radio Button (<input type="radio">): Allows selecting ONLY ONE option from a group (when all share the same name attribute).\n• Checkbox (<input type="checkbox">): Allows selecting ZERO, ONE, or MULTIPLE options independently.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: COMPLETE PRACTICE BANK (SOLVED SAQs & 15 EXAM MCQs)
    // =========================================================================
    {
      id: 'c8-html-practice-bank',
      title: '5. Complete Practice Bank (Solved SAQs, Code Fixing & 15 Exam MCQs)',
      readTime: '14 min read',
      seo: {
        slug: 'icse-class-8-html5-mcqs-saqs-solved',
        title: 'ICSE Class 8 HTML5 Solved Questions, Code Fixing & 15 MCQs | Pi & Pixels',
        h1: 'HTML5 & Web Design — Solved SAQs & 15 Exam MCQs (ICSE Class 8)',
        description:
          'Practice Short Answer Questions, HTML code correction, and 15 solved MCQs on HTML5 tags, lists, tables, images, links, and forms.',
        keywords: ['HTML5 MCQs Class 8', 'HTML rowspan colspan questions', 'ICSE Class 8 HTML solved questions'],
      },
      blocks: [
        {
          heading: 'Part A: Solved Short Answer & Code-Writing Questions',
          qa: [
            {
              question: 'SAQ 1. Differentiate between Container tags and Empty tags with two examples each.',
              answer: '• Container (Paired) Tags have both an opening tag and a closing tag enclosing content (e.g., <p>...</p>, <h1>...</h1>, <b>...</b>).\n• Empty (Void) Tags have only an opening tag and do not enclose text (e.g., <br>, <hr>, <img>, <input>).',
            },
            {
              question: 'SAQ 2. Explain the purpose of the src and alt attributes in the <img> tag.',
              answer: '• src (source) specifies the file path or URL of the image to display.\n• alt (alternative text) displays descriptive text if the image fails to load and helps visually impaired users via screen readers.',
            },
            {
              question: 'SAQ 3. Distinguish between colspan and rowspan attributes in an HTML table.',
              answer: '• colspan merges two or more cells horizontally across columns.\n• rowspan merges two or more cells vertically across rows.',
            },
            {
              question: 'SAQ 4. Write the HTML5 code to display the chemical formula H₂SO₄ and mathematical expression (a + b)².',
              answer: 'H<sub>2</sub>SO<sub>4</sub><br>\n(a + b)<sup>2</sup>',
            },
            {
              question: 'SAQ 5. Write HTML5 code to create a hyperlink named "Open Notes" that opens "notes.html" in a new browser tab.',
              answer: '<a href="notes.html" target="_blank">Open Notes</a>',
            },
          ],
        },
        {
          heading: 'Part B: 15 Exam-Style MCQs',
          qa: [
            {
              question: 'MCQ 1. What does HTML stand for?\n(a) HighText Machine Language   (b) HyperText Markup Language   (c) Hyperlink Text Management Language   (d) HyperText Modern Language',
              answer: 'Correct Option: (b) HyperText Markup Language.',
            },
            {
              question: 'MCQ 2. Which line at the very top of a file tells the browser it is an HTML5 document?\n(a) <html5>   (b) <!DOCTYPE html>   (c) <head html5>   (d) <start html>',
              answer: 'Correct Option: (b) <!DOCTYPE html>.',
            },
            {
              question: 'MCQ 3. Which of the following is an EMPTY (void) tag in HTML5?\n(a) <p>   (b) <table>   (c) <br>   (d) <a>',
              answer: 'Correct Option: (c) <br>.',
            },
            {
              question: 'MCQ 4. Which heading tag produces the LARGEST heading by default?\n(a) <h6>   (b) <h1>   (c) <head>   (d) <big>',
              answer: 'Correct Option: (b) <h1>.',
            },
            {
              question: 'MCQ 5. Which tag creates a bulleted (unordered) list?\n(a) <ol>   (b) <ul>   (c) <dl>   (d) <bl>',
              answer: 'Correct Option: (b) <ul>.',
            },
            {
              question: 'MCQ 6. Which attribute of <ol> makes a numbered list begin from 5 instead of 1?\n(a) begin="5"   (b) from="5"   (c) start="5"   (d) value="5"',
              answer: 'Correct Option: (c) start="5".',
            },
            {
              question: 'MCQ 7. Which tag defines a table heading cell (bold and centered by default)?\n(a) <td>   (b) <tr>   (c) <th>   (d) <head>',
              answer: 'Correct Option: (c) <th>.',
            },
            {
              question: 'MCQ 8. To merge 3 adjacent cells horizontally in a single table row, which attribute is used?\n(a) rowspan="3"   (b) colspan="3"   (c) merge="3"   (d) span="3"',
              answer: 'Correct Option: (b) colspan="3".',
            },
            {
              question: 'MCQ 9. Which attribute specifies the destination address of a hyperlink in the <a> tag?\n(a) src   (b) link   (c) href   (d) url',
              answer: 'Correct Option: (c) href (Hypertext Reference).',
            },
            {
              question: 'MCQ 10. What does target="_blank" inside an <a> tag do?\n(a) Opens a blank page   (b) Opens the linked page in a new tab/window   (c) Hides the link   (d) Deletes the link',
              answer: 'Correct Option: (b) Opens the linked page in a new tab/window.',
            },
            {
              question: 'MCQ 11. Which tag is used to insert an image on a webpage?\n(a) <image>   (b) <pic>   (c) <img>   (d) <photo>',
              answer: 'Correct Option: (c) <img>.',
            },
            {
              question: 'MCQ 12. Which attribute displays play, pause, and volume buttons on an HTML5 <audio> or <video> player?\n(a) buttons   (b) controls   (c) player   (d) show',
              answer: 'Correct Option: (b) controls.',
            },
            {
              question: 'MCQ 13. Which <input> type masks typed characters as dots/asterisks?\n(a) type="secret"   (b) type="hidden"   (c) type="password"   (d) type="text"',
              answer: 'Correct Option: (c) type="password".',
            },
            {
              question: 'MCQ 14. Which form control allows the user to select MULTIPLE options at the same time?\n(a) Radio button   (b) Checkbox   (c) Submit button   (d) Reset button',
              answer: 'Correct Option: (b) Checkbox (<input type="checkbox">).',
            },
            {
              question: 'MCQ 15. Which tag is used to write x² (superscript 2) in HTML?\n(a) <sub>2</sub>   (b) <sup>2</sup>   (c) <top>2</top>   (d) <pow>2</pow>',
              answer: 'Correct Option: (b) <sup>2</sup>.',
            },
          ],
        },
      ],
    },
  ],
};