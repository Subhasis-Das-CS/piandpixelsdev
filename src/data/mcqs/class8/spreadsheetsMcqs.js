export const c8SpreadsheetsMcqs = {
  id: 'c8-spreadsheets',
  title: 'Spreadsheets: Formulas, Functions & Charts',
  shortTitle: 'Spreadsheets',
  description:
    'Workbook & cell ranges, formulas vs functions, operator precedence, Relative/Absolute/Mixed cell referencing, built-in functions, and chart types.',
  questions: [
    {
      id: 'C8-SS-01',
      number: 1,
      question: 'In an electronic spreadsheet like MS Excel or LibreOffice Calc, a complete file containing one or more grid pages is called a:',
      options: [
        'Worksheet',
        'Workbook',
        'Cell Range',
        'Formula Bar',
      ],
      correctIndex: 1,
      explanation:
        'A Workbook is the entire spreadsheet file (e.g., Marks.xlsx), while each individual grid page inside it is called a Worksheet.',
    },
    {
      id: 'C8-SS-02',
      number: 2,
      question: 'What is the intersection of a single row and a single column in a worksheet called?',
      options: [
        'Range',
        'Field',
        'Cell',
        'Tab',
      ],
      correctIndex: 2,
      explanation:
        'A Cell is the rectangular box formed where a vertical column and a horizontal row intersect.',
    },
    {
      id: 'C8-SS-03',
      number: 3,
      question: 'Which of the following is a valid cell address in a spreadsheet?',
      options: [
        '5B',
        'B5',
        'B:5',
        '5-B',
      ],
      correctIndex: 1,
      explanation:
        'A cell address always begins with the Column letter(s) followed immediately by the Row number (e.g., B5 means Column B, Row 5).',
    },
    {
      id: 'C8-SS-04',
      number: 4,
      question: 'What is the default active cell when you open a brand-new blank worksheet?',
      options: [
        'A0',
        '1A',
        'A1',
        'Z1',
      ],
      correctIndex: 2,
      explanation:
        'Rows start at 1 and columns start at A, so the top-left cell A1 is the default active cell.',
    },
    {
      id: 'C8-SS-05',
      number: 5,
      question: 'Where is the cell address of the currently active cell displayed in MS Excel?',
      options: [
        'Status Bar',
        'Name Box',
        'Sheet Tab',
        'Scroll Bar',
      ],
      correctIndex: 1,
      explanation:
        'The Name Box sits to the left of the Formula Bar and displays the exact address (such as C4) of the active cell.',
    },
    {
      id: 'C8-SS-06',
      number: 6,
      question: 'Which symbol is used to separate the starting cell and ending cell of a contiguous cell range?',
      options: [
        'Semicolon (;)',
        'Comma (,)',
        'Colon (:)',
        'Slash (/)',
      ],
      correctIndex: 2,
      explanation:
        'A colon (:) denotes a continuous rectangular range of cells, such as B2:D5.',
    },
    {
      id: 'C8-SS-07',
      number: 7,
      question: 'How many total cells are included in the cell range B2:D5?',
      options: [
        '7',
        '9',
        '12',
        '15',
      ],
      correctIndex: 2,
      explanation:
        'Columns B, C, D = 3 columns; Rows 2, 3, 4, 5 = 4 rows. Total cells = 3 × 4 = 12 cells.',
    },
    {
      id: 'C8-SS-08',
      number: 8,
      question: 'Every formula or function in a spreadsheet MUST begin with which symbol?',
      options: [
        '+',
        '=',
        '@',
        '#',
      ],
      correctIndex: 1,
      explanation:
        'An equals sign (=) tells the spreadsheet to evaluate the entry as a formula or function instead of plain text.',
    },
    {
      id: 'C8-SS-09',
      number: 9,
      question: 'What happens if you type SUM(A1:A5) into a cell WITHOUT typing an equals sign (=) in front?',
      options: [
        'It automatically calculates the sum',
        'It displays a #DIV/0! error',
        'It is treated and displayed as ordinary text',
        'It deletes the values in A1:A5',
      ],
      correctIndex: 2,
      explanation:
        'Without a leading = sign, the spreadsheet treats SUM(A1:A5) as a literal text label and performs no calculation.',
    },
    {
      id: 'C8-SS-10',
      number: 10,
      question: 'Which bar displays the underlying formula (e.g., =B2*C2) while the cell itself shows the calculated result?',
      options: [
        'Title Bar',
        'Formula Bar',
        'Taskbar',
        'Menu Bar',
      ],
      correctIndex: 1,
      explanation:
        'The Formula Bar shows and lets you edit the actual formula or raw data stored inside the active cell.',
    },
    {
      id: 'C8-SS-11',
      number: 11,
      question: 'What value will the following spreadsheet formula return?\n= 10 + 2 * 3 ^ 2',
      options: [
        '108',
        '46',
        '28',
        '144',
      ],
      correctIndex: 2,
      explanation:
        'By operator precedence, exponentiation (^) runs first: 3^2 = 9. Next multiplication (*): 2 * 9 = 18. Finally addition (+): 10 + 18 = 28.',
    },
    {
      id: 'C8-SS-12',
      number: 12,
      question: 'What is the result of the formula =(10 + 2) * 3?',
      options: [
        '16',
        '36',
        '32',
        '60',
      ],
      correctIndex: 1,
      explanation:
        'Parentheses () have the highest precedence, so (10 + 2) = 12 is evaluated first, then 12 * 3 = 36.',
    },
    {
      id: 'C8-SS-13',
      number: 13,
      question: 'In a spreadsheet cell reference like $A$1, what is the role of the dollar sign ($)?',
      options: [
        'It formats the number as US Dollars',
        'It locks (fixes) the column letter or row number that follows it',
        'It multiplies the cell value by 100',
        'It converts a number into text',
      ],
      correctIndex: 1,
      explanation:
        'In cell referencing, $ does not mean currency—it makes the immediately following column letter and/or row number absolute (fixed when copied).',
    },
    {
      id: 'C8-SS-14',
      number: 14,
      question: 'Cell D2 contains the formula =B2+C2. If you copy this formula down to cell D5, what will it become?',
      options: [
        '=B2+C2',
        '=B5+C5',
        '=E5+F5',
        '=$B$5+$C$5',
      ],
      correctIndex: 1,
      explanation:
        'B2 and C2 are relative references. Moving 3 rows down (from row 2 to row 5) shifts both row numbers by +3, producing =B5+C5.',
    },
    {
      id: 'C8-SS-15',
      number: 15,
      question: 'Which of the following is an example of an Absolute cell reference?',
      options: [
        'C4',
        '$C4',
        'C$4',
        '$C$4',
      ],
      correctIndex: 3,
      explanation:
        'An absolute reference locks both the column and the row using two $ symbols: $C$4.',
    },
    {
      id: 'C8-SS-16',
      number: 16,
      question: 'Cell C2 holds =B2*$E$1 (where E1 stores a fixed GST rate). When copied down to cell C4, the formula becomes:',
      options: [
        '=B4*$E$3',
        '=B4*$E$1',
        '=B2*$E$1',
        '=D4*$G$1',
      ],
      correctIndex: 1,
      explanation:
        'Relative reference B2 shifts down 2 rows to B4, while absolute reference $E$1 stays completely locked at $E$1.',
    },
    {
      id: 'C8-SS-17',
      number: 17,
      question: 'Cell C2 contains the mixed-reference formula =$A2+B$1. If copied 1 column right and 2 rows down into cell D4, what does it become?',
      options: [
        '=$B4+C$3',
        '=$A4+C$1',
        '=$A2+B$1',
        '=$A4+B$3',
      ],
      correctIndex: 1,
      explanation:
        'Moving +1 column and +2 rows: in $A2, column $A stays locked while row 2 shifts to 4 ($A4). In B$1, column B shifts to C while row $1 stays locked (C$1). Result: =$A4+C$1.',
    },
    {
      id: 'C8-SS-18',
      number: 18,
      question: 'Which reference locks ONLY the row number while allowing the column letter to change when copied across?',
      options: [
        '$A$5',
        '$A5',
        'A$5',
        'A5',
      ],
      correctIndex: 2,
      explanation:
        'In A$5, the $ sign is placed directly before 5, locking row 5 while column A remains relative.',
    },
    {
      id: 'C8-SS-19',
      number: 19,
      question: 'Which built-in function returns the arithmetic mean of numeric values in a cell range?',
      options: [
        '=MEAN(B2:B6)',
        '=AVG(B2:B6)',
        '=AVERAGE(B2:B6)',
        '=MID(B2:B6)',
      ],
      correctIndex: 2,
      explanation:
        'The standard spreadsheet function for arithmetic mean is =AVERAGE(range).',
    },
    {
      id: 'C8-SS-20',
      number: 20,
      question: 'Cells A1 to A5 contain: 10, 20, "Pass", (blank), 30.\nWhat will =COUNT(A1:A5) return?',
      options: [
        '3',
        '4',
        '5',
        '60',
      ],
      correctIndex: 0,
      explanation:
        'COUNT() counts only cells containing numeric values (10, 20, 30), ignoring text ("Pass") and blank cells. Hence it returns 3.',
    },
    {
      id: 'C8-SS-21',
      number: 21,
      question: 'Cells A1 to A5 contain: 10, 20, "Pass", (blank), 30.\nWhat will =COUNTA(A1:A5) return?',
      options: [
        '3',
        '4',
        '5',
        '1',
      ],
      correctIndex: 1,
      explanation:
        'COUNTA() counts ALL non-empty cells (both numbers and text: 10, 20, "Pass", 30), ignoring only blank cells. Hence it returns 4.',
    },
    {
      id: 'C8-SS-22',
      number: 22,
      question: 'What is the output of =AVERAGE(10, 20, 30, 40)?',
      options: [
        '20',
        '25',
        '30',
        '100',
      ],
      correctIndex: 1,
      explanation:
        'Sum = 10 + 20 + 30 + 40 = 100; divided by 4 values gives 25.',
    },
    {
      id: 'C8-SS-23',
      number: 23,
      question: 'What value does the formula =MAX(14, 29, 7, 29, 18) - MIN(14, 29, 7, 29, 18) produce?',
      options: [
        '11',
        '22',
        '36',
        '7',
      ],
      correctIndex: 1,
      explanation:
        'MAX returns the largest value (29) and MIN returns the smallest value (7). 29 - 7 = 22.',
    },
    {
      id: 'C8-SS-24',
      number: 24,
      question: 'When does a spreadsheet display the #DIV/0! error?',
      options: [
        'When a column is too narrow to show a number',
        'When a formula tries to divide a number by zero or an empty cell',
        'When a function name is spelled incorrectly',
        'When a negative number is added',
      ],
      correctIndex: 1,
      explanation:
        '#DIV/0! means division by zero (or by a blank cell evaluated as 0), which is mathematically undefined.',
    },
    {
      id: 'C8-SS-25',
      number: 25,
      question: 'If you accidentally type =SUMM(B1:B5) instead of =SUM(B1:B5), which error will the spreadsheet display?',
      options: [
        '#DIV/0!',
        '#NAME?',
        '#####',
        '#REF!',
      ],
      correctIndex: 1,
      explanation:
        '#NAME? appears when the spreadsheet cannot recognize a misspelled function name or invalid range name.',
    },
    {
      id: 'C8-SS-26',
      number: 26,
      question: 'What does ##### displayed inside a numeric cell usually indicate?',
      options: [
        'The formula has a syntax error',
        'The column width is too narrow to display the complete number',
        'The cell is locked with a password',
        'The workbook is corrupted',
      ],
      correctIndex: 1,
      explanation:
        '##### is not a formula bug—it simply means the column is too narrow to display the formatted number or date. Widening the column fixes it.',
    },
    {
      id: 'C8-SS-27',
      number: 27,
      question: 'Which chart type is BEST suited for showing continuous trends or changes in temperature or sales over months/years?',
      options: [
        'Pie Chart',
        'Line Chart',
        'Doughnut Chart',
        'Scatter Label',
      ],
      correctIndex: 1,
      explanation:
        'A Line Chart connects data points over regular time intervals, making upward and downward trends immediately clear.',
    },
    {
      id: 'C8-SS-28',
      number: 28,
      question: 'Which chart type plots ONLY ONE data series at a time to show each item’s percentage share of a whole (100%)?',
      options: [
        'Column Chart',
        'Bar Chart',
        'Pie Chart',
        'Line Chart',
      ],
      correctIndex: 2,
      explanation:
        'A Pie Chart displays proportions of a single data series as slices of a circle adding up to 100%.',
    },
    {
      id: 'C8-SS-29',
      number: 29,
      question: 'What is the main visual difference between a Column Chart and a Bar Chart?',
      options: [
        'Column charts use vertical bars; Bar charts use horizontal bars',
        'Column charts show percentages; Bar charts show trends only',
        'Column charts cannot have a Legend; Bar charts always do',
        'Bar charts only work with one cell',
      ],
      correctIndex: 0,
      explanation:
        'Both compare discrete categories, but Column Charts plot vertical bars while Bar Charts plot horizontal bars (useful for long category names).',
    },
    {
      id: 'C8-SS-30',
      number: 30,
      question: 'Which element of a chart acts as a color-coded key identifying what each data series represents?',
      options: [
        'Gridline',
        'Axis Title',
        'Legend',
        'Formula Bar',
      ],
      correctIndex: 2,
      explanation:
        'The Legend maps each bar/line/slice color or pattern to its corresponding data series name.',
    },
  ],
};