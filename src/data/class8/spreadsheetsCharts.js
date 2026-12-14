export const spreadsheetsChartsTopic = {
  id: 'c8-spreadsheets-charts',
  title: 'Spreadsheets: Formulas, Functions & Charts',
  seo: {
    slug: 'icse-class-8-spreadsheets-formulas-functions-cell-referencing-charts',
    title: 'Spreadsheets: Formulas, Functions, Cell Referencing & Charts | ICSE Class 8',
    h1: 'Spreadsheets: Workbook Elements, Formulas, Cell Referencing & Charts — ICSE Class 8 Computer Studies',
    description:
      'Complete ICSE Class 8 Computer Studies guide to electronic spreadsheets, formulas vs functions, relative vs absolute vs mixed cell referencing, common functions, chart types, and solved practice Q&As.',
    keywords: [
      'ICSE Class 8 Spreadsheets',
      'Relative vs Absolute cell reference',
      'Excel functions SUM AVERAGE MAX MIN COUNT',
      'Spreadsheet charts Column Bar Pie Line',
      'Formula vs Function spreadsheet',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: WORKBOOK, WORKSHEET, CELLS & RANGES
    // =========================================================================
    {
      id: 'c8-ss-terminology',
      title: '1. Workbook, Worksheet, Cells & Cell Ranges',
      readTime: '7 min read',
      seo: {
        slug: 'icse-class-8-spreadsheet-workbook-worksheet-cell-range',
        title: 'Workbook, Worksheet, Cell Address & Range | ICSE Class 8 Spreadsheets',
        h1: 'Spreadsheet Fundamentals: Workbook, Worksheet, Active Cell & Range',
        description:
          'Understand rows, columns, cell addresses, active/default cells, ranges, and formula bar basics for ICSE Class 8 Computer Studies.',
        keywords: ['Cell address spreadsheet', 'Cell range colon A1:C5', 'Workbook vs Worksheet'],
      },
      blocks: [
        {
          heading: 'Core Building Blocks of a Spreadsheet',
          paragraphs: [
            'An electronic spreadsheet (such as Microsoft Excel or LibreOffice Calc) organizes data into rows and columns to perform numerical calculations, data analysis, and visual charting automatically.',
          ],
          table: {
            headers: ['Term', 'Meaning in a Spreadsheet', 'Example / Notation'],
            rows: [
              ['Workbook', 'An entire spreadsheet file containing one or more worksheets.', 'Class8_Marks.xlsx'],
              ['Worksheet (Sheet)', 'A single grid page of rows and columns inside a workbook.', 'Sheet1, Marks_Summary'],
              ['Row', 'A horizontal line of cells identified by numbers (1, 2, 3, ...).', 'Row 5'],
              ['Column', 'A vertical line of cells identified by letters (A, B, C, ..., Z, AA, ...).', 'Column C'],
              ['Cell & Cell Address', 'The intersection of a row and a column, named by Column Letter + Row Number.', 'B3 (Column B, Row 3)'],
              ['Active Cell', 'The currently selected cell where typed data or formulas appear; highlighted with a border and shown in the Name Box.', 'Selected cell with thick outline'],
              ['Cell Range', 'A rectangular block of two or more adjacent cells written with a colon (:).', 'B2:E6 (from B2 through E6)'],
              ['Formula Bar', 'The bar above the grid where you view or edit the exact formula or value inside the active cell.', 'Displays =SUM(B2:B6)'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'How Many Cells Are in a Range Like B2:D5?',
            text: 'Count columns: B, C, D = 3 columns. Count rows: 2, 3, 4, 5 = 4 rows. Total cells = 3 × 4 = 12 cells.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: FORMULAS, FUNCTIONS & CELL REFERENCING
    // =========================================================================
    {
      id: 'c8-ss-formulas-referencing',
      title: '2. Formulas, Built-In Functions & Cell Referencing (Relative, Absolute, Mixed)',
      readTime: '10 min read',
      seo: {
        slug: 'icse-class-8-formulas-functions-relative-absolute-mixed-referencing',
        title: 'Formulas, Functions & Cell Referencing ($A$1) | ICSE Class 8',
        h1: 'Spreadsheet Formulas, Functions & Cell Referencing: Relative, Absolute & Mixed',
        description:
          'Learn how every formula starts with =, how built-in functions work, and how relative (A1), absolute ($A$1), and mixed ($A1 / A$1) references behave when copied.',
        keywords: ['Absolute cell reference dollar sign', 'Relative cell reference', 'SUM AVERAGE COUNT COUNTA'],
      },
      blocks: [
        {
          heading: 'Formulas vs. Functions',
          paragraphs: [
            'Every formula and function in a spreadsheet must begin with an equals sign (=). Without =, the spreadsheet treats the entry as plain text.',
          ],
          bullets: [
            'Formula: A custom expression written by the user using cell addresses and arithmetic operators (+, -, *, /, ^), such as =B2*C2 or =(D2+E2+F2)/3.',
            'Function: A predefined, built-in shortcut formula that performs common calculations on a range or list of arguments, such as =SUM(B2:B10) or =AVERAGE(B2:B10).',
            'Operator Precedence: Parentheses () execute first, then exponentiation (^), then multiplication (*) and division (/), and finally addition (+) and subtraction (-).',
          ],
        },
        {
          heading: 'Common Built-In Spreadsheet Functions',
          table: {
            headers: ['Function', 'Purpose', 'Example'],
            rows: [
              ['SUM(range)', 'Adds all numeric values in the specified range.', '=SUM(B2:B6)'],
              ['AVERAGE(range)', 'Calculates the arithmetic mean of numeric values in the range.', '=AVERAGE(B2:B6)'],
              ['MAX(range)', 'Returns the largest numeric value in the range.', '=MAX(B2:B6)'],
              ['MIN(range)', 'Returns the smallest numeric value in the range.', '=MIN(B2:B6)'],
              ['COUNT(range)', 'Counts only cells containing numeric values (ignores blanks & text).', '=COUNT(B2:B6)'],
              ['COUNTA(range)', 'Counts all non-empty cells (numbers, text, etc.), ignoring only blank cells.', '=COUNTA(A2:A6)'],
            ],
          },
        },
        {
          heading: 'Cell Referencing: Relative vs. Absolute vs. Mixed',
          table: {
            headers: ['Reference Type', 'Syntax', 'Behavior When Copied / Auto-Filled to Another Cell'],
            rows: [
              ['Relative Reference', 'A1', 'Both column and row adjust relative to the new position (e.g., copying =B2+C2 down 1 row becomes =B3+C3).'],
              ['Absolute Reference', '$A$1', 'Both column and row stay locked (fixed) regardless of where the formula is copied (e.g., a fixed tax/discount rate in $C$1).'],
              ['Mixed Reference', '$A1 or A$1', 'Locks only one part: $A1 locks Column A while Row 1 shifts; A$1 locks Row 1 while Column A shifts.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Exam Rule on the Dollar Sign ($)',
            text: 'The $ symbol in a cell reference does NOT mean currency—it locks the coordinate immediately following it (column letter or row number).',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: CHARTS & DATA VISUALIZATION
    // =========================================================================
    {
      id: 'c8-ss-charts',
      title: '3. Charts: Types, Uses & Key Chart Elements',
      readTime: '6 min read',
      seo: {
        slug: 'icse-class-8-spreadsheet-charts-column-bar-pie-line',
        title: 'Spreadsheet Charts & Components | ICSE Class 8 Computer Studies',
        h1: 'Charts in Spreadsheets: Column, Bar, Line, Pie Charts & Chart Elements',
        description:
          'Compare Column, Bar, Line, and Pie charts and identify key chart components like Chart Title, Axes, Legend, and Data Labels.',
        keywords: ['Column vs Bar chart', 'Pie chart single series', 'Line chart trend', 'Chart legend axes'],
      },
      blocks: [
        {
          heading: 'Choosing the Right Chart Type',
          table: {
            headers: ['Chart Type', 'Best Used For', 'Key Exam Point'],
            rows: [
              ['Column Chart', 'Comparing values across categories using vertical bars.', 'Vertical bars compare discrete categories side-by-side.'],
              ['Bar Chart', 'Comparing values across categories using horizontal bars.', 'Helpful when category labels are long.'],
              ['Line Chart', 'Showing trends or changes continuously over time (days, months, years).', 'Highlights upward/downward trajectories clearly.'],
              ['Pie Chart', 'Showing proportions / percentages of a whole.', 'Plots only ONE data series at a time; slices sum to 100%.'],
            ],
          },
        },
        {
          heading: 'Key Elements of a Chart',
          bullets: [
            'Chart Title: Heading summarizing what the chart represents.',
            'Category Axis (X-axis) & Value Axis (Y-axis): Horizontal and vertical reference axes (in standard vertical charts).',
            'Data Series: The set of data values plotted on the chart.',
            'Legend: Key identifying which color/pattern represents each data series.',
            'Data Labels: Exact numeric values or percentages displayed directly on bars, lines, or slices.',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: PRACTICE QUESTIONS & ANSWERS
    // =========================================================================
    {
      id: 'c8-ss-practice-qa',
      title: '4. Practice Questions & Answers (Spreadsheets)',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-spreadsheets-mcqs-short-answers-solved',
        title: 'Class 8 Spreadsheets Solved MCQs & Short Questions | Pi & Pixels',
        h1: 'Spreadsheets — Solved MCQs & Short Answer Questions (ICSE Class 8)',
        description:
          'Test your understanding of spreadsheet formulas, cell references, functions, and charts with exam-style questions.',
        keywords: ['Spreadsheet MCQs Class 8', 'Cell referencing questions', 'Excel formula questions'],
      },
      blocks: [
        {
          heading: 'Short Answer & MCQ Practice',
          qa: [
            {
              question: 'Q1. What happens if you type SUM(B2:B5) in a cell without starting with =?',
              answer: 'The spreadsheet treats SUM(B2:B5) as ordinary text rather than a formula, so it will not calculate the sum.',
            },
            {
              question: 'Q2. Why is an absolute cell reference like $B$1 used when calculating GST or discount across a column of prices?',
              answer: 'Because locking both the column and row with $ prevents the rate cell reference from shifting downward when the formula is dragged/copied to subsequent rows.',
            },
            {
              question: 'Q3. Which chart type is best for showing each subject’s share out of 100% for a single student?',
              answer: 'A Pie Chart is best for showing part-to-whole proportions of a single data series.',
            },
            {
              question: 'Q4. MCQ: Which symbol separates the starting and ending cells of a range?\n(a) Semicolon (;)   (b) Colon (:)   (c) Comma (,)   (d) Slash (/)',
              answer: 'Correct Option: (b) Colon (:), for example B2:B10.',
            },
            {
              question: 'Q5. MCQ: Which reference keeps the column fixed as A while allowing the row to change when copied down?\n(a) $A$1   (b) $A1   (c) A$1   (d) A1',
              answer: 'Correct Option: (b) $A1 (mixed reference with column locked).',
            },
          ],
        },
      ],
    },
  ],
};