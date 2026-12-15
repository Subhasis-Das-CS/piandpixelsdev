export const c8HtmlWebDesignMcqs = {
  id: 'c8-html-web-design',
  title: 'HTML5 & Web Design (Lists, Tables, Links & Forms)',
  shortTitle: 'HTML5 & Web Design',
  description:
    'HTML5 document skeleton, Container vs Empty tags, text formatting & inline CSS, Lists (ul/ol/dl), Tables (colspan/rowspan), Images, Hyperlinks, Audio/Video, and Basic Forms.',
  questions: [
    // =========================================================================
    // SECTION 1: HTML5 STRUCTURE, TAGS, FORMATTING & INLINE CSS (Q1–Q8)
    // =========================================================================
    {
      id: 'C8-HT-01',
      number: 1,
      question: 'What does HTML stand for?',
      options: [
        'HighText Machine Language',
        'HyperText Markup Language',
        'Hyperlink Text Management Language',
        'HyperText Modern Logic',
      ],
      correctIndex: 1,
      explanation:
        'HTML stands for HyperText Markup Language — the standard markup language used to structure and display web pages in browsers.',
    },
    {
      id: 'C8-HT-02',
      number: 2,
      question: 'Which declaration at the very top of a file tells the web browser to render the page in HTML5 mode?',
      options: [
        '<html5>',
        '<!DOCTYPE html>',
        '<head version="5">',
        '<start html5>',
      ],
      correctIndex: 1,
      explanation:
        'Every modern HTML5 document starts with <!DOCTYPE html> on line 1 before the opening <html> tag.',
    },
    {
      id: 'C8-HT-03',
      number: 3,
      question: 'Which statement about HTML file extensions and case-sensitivity is TRUE?',
      options: [
        'HTML files use .html or .htm extensions, and HTML tags are NOT case-sensitive',
        'HTML files use .py extensions, and HTML tags are strictly case-sensitive',
        'HTML tags MUST always be written in ALL CAPS or the browser crashes',
        'HTML files can only be opened inside MS-DOS',
      ],
      correctIndex: 0,
      explanation:
        'HTML files are saved as .html or .htm, and tags like <BODY> and <body> behave identically (though lowercase is the recommended HTML5 convention).',
    },
    {
      id: 'C8-HT-04',
      number: 4,
      question: 'Which group contains ONLY Empty (Void) tags that do NOT require a closing tag?',
      options: [
        '<p>, <h1>, <table>, <b>',
        '<ul>, <ol>, <li>, <a>',
        '<br>, <hr>, <img>, <input>',
        '<div>, <tr>, <td>, <form>',
      ],
      correctIndex: 2,
      explanation:
        'Empty (void) tags like <br>, <hr>, <img>, and <input> have no closing tag because they do not wrap inner text content.',
    },
    {
      id: 'C8-HT-05',
      number: 5,
      question: 'Among HTML heading tags <h1> through <h6>, which is the LARGEST and which is the SMALLEST by default?',
      options: [
        '<h1> is the largest and <h6> is the smallest',
        '<h6> is the largest and <h1> is the smallest',
        'All six heading tags render at the exact same size',
        '<h3> is the largest and <h1> is the smallest',
      ],
      correctIndex: 0,
      explanation:
        '<h1> defines the highest-level (largest) heading, decreasing step-by-step down to <h6> (the smallest heading).',
    },
    {
      id: 'C8-HT-06',
      number: 6,
      question: 'Which HTML5 snippet correctly renders the chemical formula H₂SO₄ and the algebraic expression (a + b)²?',
      options: [
        'H<sup>2</sup>SO<sup>4</sup> and (a + b)<sub>2</sub>',
        'H<sub>2</sub>SO<sub>4</sub> and (a + b)<sup>2</sup>',
        'H<down>2</down>SO<down>4</down> and (a + b)<up>2</up>',
        'H<small>2</small>SO<small>4</small> and (a + b)<big>2</big>',
      ],
      correctIndex: 1,
      explanation:
        '<sub> lowers text into Subscript (H₂SO₄), while <sup> raises text into Superscript ((a + b)²).',
    },
    {
      id: 'C8-HT-07',
      number: 7,
      question: 'What is the difference between <br> and <p>...</p> in HTML5?',
      options: [
        '<br> draws a thick black line; <p> makes text bold',
        '<br> is a container tag; <p> is an empty tag',
        '<br> inserts a single line break without extra spacing; <p> creates a paragraph with automatic blank space above and below',
        'Both tags do the exact same thing and are completely interchangeable',
      ],
      correctIndex: 2,
      explanation:
        '<br> is an empty tag that moves text onto the very next line, whereas <p>...</p> is a container tag defining a separate paragraph block.',
    },
    {
      id: 'C8-HT-08',
      number: 8,
      question: 'In HTML5, which is the modern inline CSS way to set a webpage’s background color instead of the obsolete bgcolor attribute?',
      options: [
        '<body color="#f0f9ff">',
        '<body bg="#f0f9ff">',
        '<body css="background: #f0f9ff">',
        '<body style="background-color: #f0f9ff;">',
      ],
      correctIndex: 3,
      explanation:
        'HTML5 replaces older presentational attributes (like bgcolor and <font>) with CSS via the style="..." attribute.',
    },

    // =========================================================================
    // SECTION 2: LISTS IN HTML5 — <ul>, <ol>, <dl> & NESTED LISTS (Q9–Q14)
    // =========================================================================
    {
      id: 'C8-HT-09',
      number: 9,
      question: 'Which pair of tags is used to create a bulleted (unordered) list and its individual list items?',
      options: [
        '<ol> and <item>',
        '<ul> and <li>',
        '<bl> and <li>',
        '<dl> and <dt>',
      ],
      correctIndex: 1,
      explanation:
        '<ul> (Unordered List) wraps the bulleted list, and each individual bullet item is placed inside <li>...</li>.',
    },
    {
      id: 'C8-HT-10',
      number: 10,
      question: 'What markers will appear in the browser for the following HTML5 ordered list?\n<ol type="I" start="3">\n  <li>Java</li>\n  <li>Python</li>\n  <li>HTML5</li>\n</ol>',
      options: [
        '3, 4, 5',
        'I, II, III',
        'III, IV, V',
        'C, D, E',
      ],
      correctIndex: 2,
      explanation:
        'type="I" selects uppercase Roman numerals and start="3" begins counting at the 3rd numeral → III, IV, V.',
    },
    {
      id: 'C8-HT-11',
      number: 11,
      question: 'What does adding the boolean attribute reversed to an <ol> tag (<ol reversed>) do?',
      options: [
        'Numbers the list items in descending countdown order (e.g., 3, 2, 1)',
        'Turns the numbered list into square bullets',
        'Reverses the spelling of every word inside the list',
        'Hides the list from the webpage',
      ],
      correctIndex: 0,
      explanation:
        'The HTML5 reversed attribute on <ol> counts downward from the total number of items down to 1.',
    },
    {
      id: 'C8-HT-12',
      number: 12,
      question: 'Which CSS property inside a <ul> style attribute changes bullets to solid squares (style="...: square;")?',
      options: [
        'bullet-shape',
        'ul-type',
        'list-style-type',
        'marker-form',
      ],
      correctIndex: 2,
      explanation:
        'CSS list-style-type accepts disc (default), circle, square, or none to customize <ul> bullet markers.',
    },
    {
      id: 'C8-HT-13',
      number: 13,
      question: 'In an HTML5 Description (Definition) List, what are the roles of <dl>, <dt>, and <dd>?',
      options: [
        '<dl> is a data link, <dt> is data text, <dd> is data delete',
        '<dl> defines the description list, <dt> defines the term, and <dd> defines the description/definition',
        '<dl> creates bullets, <dt> creates numbers, <dd> creates table rows',
        '<dl> makes text bold, <dt> makes text italic, <dd> underlines text',
      ],
      correctIndex: 1,
      explanation:
        '<dl> (Description List) contains pairs of <dt> (Description Term) and <dd> (Description Details) — ideal for glossaries.',
    },
    {
      id: 'C8-HT-14',
      number: 14,
      question: 'When creating a Nested List (for example, an unordered list inside an ordered list), where must the inner <ul>...</ul> be placed?',
      options: [
        'Inside an existing <li>...</li> element of the outer list',
        'Inside the <head> section of the HTML document',
        'Outside the closing </ol> tag',
        'Inside a <br> tag',
      ],
      correctIndex: 0,
      explanation:
        'For valid HTML5 nesting, a sub-list (<ul> or <ol>) is placed inside the parent <li>...</li> item before its closing </li> tag.',
    },

    // =========================================================================
    // SECTION 3: TABLES — <table>, <tr>, <th>, <td>, colspan & rowspan (Q15–Q20)
    // =========================================================================
    {
      id: 'C8-HT-15',
      number: 15,
      question: 'How does a <th> cell differ from a <td> cell by default in HTML5 tables?',
      options: [
        '<th> creates a new row; <td> creates a new table',
        '<th> renders bold and center-aligned (table heading); <td> renders regular weight and left-aligned (table data)',
        '<td> renders bold and centered; <th> renders italic and right-aligned',
        '<th> can only hold numbers; <td> can only hold text',
      ],
      correctIndex: 1,
      explanation:
        '<th> marks a Table Header cell (bold & centered by default), whereas <td> marks a standard Table Data cell.',
    },
    {
      id: 'C8-HT-16',
      number: 16,
      question: 'Which tag adds a centered title directly above an HTML table inside <table>...</table>?',
      options: [
        '<title>',
        '<header>',
        '<label>',
        '<caption>',
      ],
      correctIndex: 3,
      explanation:
        '<caption>...</caption> is placed right after the opening <table> tag to provide a centered title for the table.',
    },
    {
      id: 'C8-HT-17',
      number: 17,
      question: 'Which attribute merges 3 adjacent cells HORIZONTALLY across columns in a single table row?',
      options: [
        'rowspan="3"',
        'colspan="3"',
        'mergecols="3"',
        'width="3"',
      ],
      correctIndex: 1,
      explanation:
        'colspan="3" stretches a single <th> or <td> cell horizontally across 3 columns.',
    },
    {
      id: 'C8-HT-18',
      number: 18,
      question: 'Which attribute merges 2 cells VERTICALLY across two consecutive rows?',
      options: [
        'rowspan="2"',
        'colspan="2"',
        'vmerge="2"',
        'height="2"',
      ],
      correctIndex: 0,
      explanation:
        'rowspan="2" merges a cell vertically downward across 2 rows.',
    },
    {
      id: 'C8-HT-19',
      number: 19,
      question: 'A table has 3 columns. In Row 1, the first cell has rowspan="2" followed by two normal <td> cells. How many <td> tags should Row 2 contain so columns stay aligned?',
      options: [
        '4',
        '3',
        '2',
        '1',
      ],
      correctIndex: 2,
      explanation:
        'Because Row 1’s first cell already occupies Column 1 in Row 2 via rowspan="2", Row 2 needs only 2 <td> tags (for Columns 2 and 3).',
    },
    {
      id: 'C8-HT-20',
      number: 20,
      question: 'How many total columns wide is the following HTML5 table?\n<table>\n  <tr><th colspan="2">Name</th><th>Marks</th></tr>\n  <tr><td>First</td><td>Last</td><td>98</td></tr>\n</table>',
      options: [
        '2 columns',
        '3 columns',
        '4 columns',
        '5 columns',
      ],
      correctIndex: 1,
      explanation:
        'Row 1 spans 2 + 1 = 3 columns, matching the 3 individual <td> cells in Row 2. Hence the table is 3 columns wide.',
    },

    // =========================================================================
    // SECTION 4: IMAGES, HYPERLINKS, AUDIO, VIDEO & IFRAME (Q21–Q26)
    // =========================================================================
    {
      id: 'C8-HT-21',
      number: 21,
      question: 'What are the roles of the src and alt attributes inside an <img> tag?',
      options: [
        'src sets the border color; alt aligns the image to the left',
        'src specifies the image file path/URL; alt provides fallback text if the image fails to load and assists screen readers',
        'src sets image height; alt sets image width',
        'alt specifies the image URL; src makes the image clickable',
      ],
      correctIndex: 1,
      explanation:
        'src (source) locates the image file, and alt (alternative text) describes the image when it cannot load or when read aloud by assistive screen readers.',
    },
    {
      id: 'C8-HT-22',
      number: 22,
      question: 'Which HTML tag and attribute create a clickable hyperlink to another webpage?',
      options: [
        '<link src="...">',
        '<url go="...">',
        '<a href="...">',
        '<img href="...">',
      ],
      correctIndex: 2,
      explanation:
        'The Anchor tag <a> uses the href (Hypertext Reference) attribute to specify the destination URL.',
    },
    {
      id: 'C8-HT-23',
      number: 23,
      question: 'What happens when a user clicks this link?\n<a href="https://piandpixels.in" target="_blank">Visit Site</a>',
      options: [
        'It opens a completely blank white webpage',
        'It opens https://piandpixels.in in a new browser tab or window',
        'It downloads the webpage as a .txt file',
        'It closes the current browser window',
      ],
      correctIndex: 1,
      explanation:
        'Setting target="_blank" instructs the browser to open the linked URL in a new tab/window while keeping the current page open.',
    },
    {
      id: 'C8-HT-24',
      number: 24,
      question: 'Which hyperlink jumps smoothly to a section on the SAME page that has id="top"?',
      options: [
        '<a href="#top">Back to Top</a>',
        '<a href="@top">Back to Top</a>',
        '<a src="top">Back to Top</a>',
        '<a id="top">Back to Top</a>',
      ],
      correctIndex: 0,
      explanation:
        'Internal (bookmark) links prefix the target element’s id with a hash symbol (#), such as href="#top".',
    },
    {
      id: 'C8-HT-25',
      number: 25,
      question: 'Which attribute must be added to an HTML5 <audio> or <video> tag so the browser displays Play, Pause, and Volume buttons?',
      options: [
        'buttons',
        'controls',
        'player',
        'toolbar',
      ],
      correctIndex: 1,
      explanation:
        'Adding the controls attribute (e.g., <audio src="bell.mp3" controls></audio>) renders the browser’s built-in media playback controls.',
    },
    {
      id: 'C8-HT-26',
      number: 26,
      question: 'What is the purpose of the <iframe> tag in HTML5?',
      options: [
        'To draw an italic border around a paragraph',
        'To create an ordered list of images',
        'To embed another webpage, map, or video directly inside the current webpage',
        'To define a table header cell',
      ],
      correctIndex: 2,
      explanation:
        '<iframe> (Inline Frame) embeds external pages, Google Maps, or videos inside a rectangular frame on the current HTML page.',
    },

    // =========================================================================
    // SECTION 5: HTML5 BASIC FORMS & INPUT CONTROLS (Q27–Q30)
    // =========================================================================
    {
      id: 'C8-HT-27',
      number: 27,
      question: 'Which <input> type masks typed characters as dots or asterisks for sensitive entries?',
      options: [
        'type="secret"',
        'type="hidden"',
        'type="password"',
        'type="mask"',
      ],
      correctIndex: 2,
      explanation:
        '<input type="password"> hides the typed characters on screen using dots or asterisks.',
    },
    {
      id: 'C8-HT-28',
      number: 28,
      question: 'What is the key difference between Radio Buttons and Checkboxes in an HTML form?',
      options: [
        'Radio buttons allow selecting ONLY ONE option from a group; Checkboxes allow selecting zero, one, or MULTIPLE options',
        'Checkboxes allow selecting only one option; Radio buttons allow selecting multiple options',
        'Radio buttons play audio; Checkboxes validate spelling',
        'There is no difference except their color',
      ],
      correctIndex: 0,
      explanation:
        'Use <input type="radio"> for mutually exclusive single-choice questions (e.g., Java vs Python track) and <input type="checkbox"> when multiple selections are allowed.',
    },
    {
      id: 'C8-HT-29',
      number: 29,
      question: 'In an HTML form, how do you link two radio buttons (Java and Python) so the user can choose ONLY ONE of them at a time?',
      options: [
        'Give both radio buttons the exact same value attribute',
        'Give both radio buttons the exact same name attribute (e.g., name="track")',
        'Place them inside separate <form> tags',
        'Add the attribute single="true" to both',
      ],
      correctIndex: 1,
      explanation:
        'Radio buttons sharing the same name attribute belong to the same group, enforcing single selection.',
    },
    {
      id: 'C8-HT-30',
      number: 30,
      question: 'What is the difference between <input type="submit"> and <input type="reset"> inside an HTML <form>?',
      options: [
        'submit deletes the webpage; reset closes the browser',
        'submit clears all fields; reset sends the form data',
        'Both buttons do the exact same thing',
        'submit sends the entered form data; reset clears all form fields back to their default values',
      ],
      correctIndex: 3,
      explanation:
        'The submit button dispatches the filled form data, while the reset button wipes user entries back to their initial defaults.',
    },
  ],
};