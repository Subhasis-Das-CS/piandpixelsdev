export const osGuiTopic = {
  id: 'c8-os-gui',
  title: 'Operating System (OS) & Graphical User Interface (GUI)',
  seo: {
    slug: 'icse-class-8-operating-system-booting-cui-gui-wimp',
    title: 'Operating System (OS), Booting, CUI vs GUI & WIMP | ICSE Class 8 Computer Studies',
    h1: 'Operating System (OS), Types, Booting Process & GUI (WIMP) — ICSE Class 8 Computer Studies',
    description:
      'Complete ICSE Class 8 Computer Studies notes on Operating System functions, OS types (Time-Sharing, Real-Time, Multiprogramming, Multiprocessing), Cold vs Warm Booting, MS-DOS hidden files, CUI vs GUI, WIMP, and solved UT1 exam questions.',
    keywords: [
      'ICSE Class 8 Computer Studies',
      'Operating System functions and types',
      'Cold booting vs Warm booting',
      'MS-DOS hidden files IO.SYS MSDOS.SYS',
      'CUI vs GUI difference Class 8',
      'WIMP full form GUI',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: WHAT IS AN OS? NEED, ROLE & CORE FUNCTIONS
    // =========================================================================
    {
      id: 'c8-os-role-functions',
      title: '1. What Is an Operating System? Need, Architecture & Core Functions',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-operating-system-definition-functions',
        title: 'Operating System Definition, Need & 6 Core Functions | ICSE Class 8',
        h1: 'Operating System (OS): Role, Layered Architecture & Core Functions',
        description:
          'Learn why a computer cannot run without an Operating System, how OS bridges users and hardware, and the 6 main functions of an OS for ICSE Class 8.',
        keywords: ['Operating System definition Class 8', 'Functions of Operating System', 'Memory allocation OS'],
      },
      blocks: [
        {
          heading: 'What Is an Operating System (OS)?',
          paragraphs: [
            'An Operating System (OS) is the master System Software that acts as an interface (bridge) between the computer user, application software, and the physical computer hardware. Without an Operating System, a computer is just an inert collection of electronic circuits — you cannot open apps, type documents, print pages, or save files.',
            'Popular examples of Operating Systems include Microsoft Windows, Linux, macOS, MS-DOS (desktops/servers), and Android and iOS (smartphones/tablets).',
          ],
          diagram: {
            id: 'c8-os-layers',
            caption: 'Layered view of how an Operating System bridges users and applications with physical hardware, alongside its 6 core functions',
          },
        },
        {
          heading: 'Six Core Functions of an Operating System (Guaranteed ICSE Exam Question!)',
          table: {
            headers: ['OS Function', 'What the OS Does', 'Everyday Example'],
            rows: [
              ['1. Processor (CPU) Management', 'Decides which running program gets the CPU, in what order, and for how long.', 'Switching smoothly between a browser, music player, and Java IDE.'],
              ['2. Memory Management', 'Allocates RAM space to programs when they start (Memory Allocation) and frees that space when they close (Memory Deallocation).', 'Giving an app free RAM when opened and reclaiming it when closed.'],
              ['3. Device (I/O) Management', 'Coordinates input and output hardware using special translator programs called Device Drivers.', 'Sending a document from Word to a printer or reading keystrokes.'],
              ['4. File Management', 'Creates, names, stores, copies, moves, organizes (into folders), and deletes files on storage disks.', 'Saving a project inside Documents/Class8/program.java.'],
              ['5. Security & Access Control', 'Protects data and programs from unauthorized access using user accounts, passwords, and file permissions.', 'Windows login screen, fingerprint unlock on Android/iOS.'],
              ['6. User Interface (UI)', 'Provides a visual (GUI) or text-based (CUI) environment so humans can issue instructions without writing machine code.', 'Desktop icons and Start menu in Windows; C:\\> prompt in MS-DOS.'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Key 1-Mark Definition: Memory Allocation vs Memory Deallocation',
            text: 'Giving a running app/process a block of space in RAM is called Memory Allocation. Releasing that RAM back to the OS when the app finishes is called Memory Deallocation.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: TYPES / CLASSIFICATION OF OPERATING SYSTEMS
    // =========================================================================
    {
      id: 'c8-os-types-classification',
      title: '2. Classification of Operating Systems (Single-User, Multi-User, Time-Sharing & Real-Time)',
      readTime: '10 min read',
      seo: {
        slug: 'icse-class-8-types-of-operating-systems-examples',
        title: 'Types of Operating Systems With Examples | ICSE Class 8 Computer Studies',
        h1: 'Classification of Operating Systems: Single-User, Multi-User, Multiprogramming, Multiprocessing, Time-Sharing & RTOS',
        description:
          'Understand every Operating System type in the ICSE Class 8 syllabus with clear definitions, differences between multiprogramming and multiprocessing, and real-world uses.',
        keywords: ['Types of Operating System Class 8', 'Time sharing OS', 'Real time OS RTOS', 'Multiprogramming vs Multiprocessing'],
      },
      blocks: [
        {
          heading: 'Classification of Operating Systems (With Examples & Uses)',
          table: {
            headers: ['OS Type', 'Definition & How It Works', 'Examples & Real-World Uses'],
            rows: [
              ['1. Single-User, Single-Tasking OS', 'Allows ONLY ONE user to run ONE program at a time.', 'MS-DOS, early Palm OS.'],
              ['2. Single-User, Multitasking OS', 'Allows one user to run multiple applications simultaneously on a single computer.', 'Microsoft Windows, macOS, Android, iOS.'],
              ['3. Multi-User OS', 'Allows multiple users to access the same computer resources simultaneously from separate terminals or network sessions.', 'Linux, UNIX, Windows Server (used in offices, universities & banks).'],
              ['4. Multiprogramming OS', 'Loads multiple programs into RAM on a SINGLE CPU so that when one program waits for slow I/O (like disk/printer), the CPU immediately executes another — maximizing CPU utilization.', 'IBM OS/360, UNIX, modern desktop OSes.'],
              ['5. Multiprocessing OS', 'Uses TWO OR MORE CPUs (or processor cores) inside the same system to execute multiple programs truly in parallel at the exact same instant.', 'Linux, Windows Server, macOS on multi-core CPUs (used in scientific research & servers).'],
              ['6. Time-Sharing OS', 'Distributes the CPU’s processing time into tiny fixed intervals (time slices / quanta) among multiple users/processes so every user feels they have the CPU to themselves.', 'UNIX, Linux, Multics (used in mainframe terminals, cloud servers & railway booking networks).'],
              ['7. Real-Time OS (RTOS)', 'Processes inputs and guarantees output strictly within a fixed, rigid time deadline — even a millisecond delay can cause system failure.', 'VxWorks, QNX, FreeRTOS (used in air-traffic control, rocket launch, robotics, ICU medical monitors & car airbags).'],
              ['8. Distributed OS', 'Connects multiple independent computers over a network so they appear and work together as one single unified system sharing files and processors.', 'LOCUS, Amoeba, modern cloud server clusters.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Most Frequently Confused Pair in Class 8 Exams: Multiprogramming vs Multiprocessing!',
            text: '• Multiprogramming = Multiple programs in memory sharing ONE single CPU (switches rapidly when a program waits for I/O).\n• Multiprocessing = Multiple programs executing simultaneously across MULTIPLE CPUs (true parallel execution)!',
          },
        },
        {
          heading: 'Hard Real-Time vs Soft Real-Time OS (Bonus Concept)',
          bullets: [
            'Hard Real-Time OS: Missing a deadline is completely unacceptable and could cause catastrophic failure (e.g., aircraft autopilot, missile guidance, cardiac pacemakers).',
            'Soft Real-Time OS: Missing an occasional deadline reduces quality slightly but does not break the system (e.g., live video streaming, online audio calls).',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: BOOTING PROCESS (POST, COLD VS WARM BOOTING & MS-DOS)
    // =========================================================================
    {
      id: 'c8-os-booting-msdos',
      title: '3. Booting Process: POST, Cold vs Warm Booting & Booting in MS-DOS',
      readTime: '9 min read',
      seo: {
        slug: 'icse-class-8-booting-cold-warm-post-msdos-hidden-files',
        title: 'Booting Process, POST, Cold vs Warm Booting & MS-DOS Files | ICSE Class 8',
        h1: 'Computer Booting Process: BIOS, POST, Cold vs Warm Booting & MS-DOS System Files',
        description:
          'Visual diagram and complete explanation of Cold Booting, Warm Booting (Ctrl+Alt+Del), Power-On Self-Test (POST), and MS-DOS hidden system files IO.SYS, MSDOS.SYS, and COMMAND.COM.',
        keywords: ['Cold booting vs Warm booting', 'POST Power On Self Test', 'MS-DOS hidden files IO.SYS MSDOS.SYS', 'Ctrl Alt Del warm boot'],
      },
      blocks: [
        {
          heading: 'What Is Booting? Step-by-Step Startup Sequence',
          paragraphs: [
            'Booting (short for Bootstrapping) is the automatic startup process of loading the Operating System from secondary storage (Hard Disk / SSD) into the computer’s main memory (RAM) so the computer becomes ready to accept user commands.',
          ],
          diagram: {
            id: 'c8-booting-sequence',
            caption: 'Complete computer booting pipeline from Power ON / Restart through BIOS POST to OS ready state, plus the 3 MS-DOS boot files',
          },
          steps: [
            'Power ON / Trigger: Switching on the power supply sends electricity to the motherboard and CPU.',
            'BIOS / UEFI & POST: The CPU executes startup firmware stored permanently in ROM (BIOS — Basic Input/Output System), which runs POST (Power-On Self-Test) to verify that RAM, keyboard, display, and drives are working properly.',
            'Bootstrap Loader: Once POST succeeds, BIOS locates the bootable drive and runs the Bootstrap Loader, which copies core OS files from the disk into RAM.',
            'System Ready: The OS takes control of the hardware and displays the Desktop (in GUI) or Command Prompt C:\\> (in CUI).',
          ],
        },
        {
          heading: 'Cold Booting vs Warm Booting (Must-Know Comparison Table)',
          table: {
            headers: ['Feature', 'Cold Booting (Hard Boot)', 'Warm Booting (Soft Boot)'],
            rows: [
              ['Definition', 'Starting a computer from a completely powered-OFF state.', 'Restarting a computer that is ALREADY powered ON (without cutting power).'],
              ['How Triggered', 'Pressing the main physical Power ON switch on the CPU/laptop.', 'Clicking Restart in the OS menu OR pressing the shortcut key Ctrl + Alt + Del (or Reset button).'],
              ['Hardware Self-Test (POST)', 'Runs the FULL Power-On Self-Test (POST) from scratch.', 'Skips or performs only a shortened POST check.'],
              ['Speed & When Used', 'Slower; used when turning the computer on for the first time.', 'Faster; used when the system hangs/freezes or after installing software updates.'],
            ],
          },
        },
        {
          heading: 'MS-DOS & The MS-DOS Booting Process (UT1 Test SAQ Q10!)',
          paragraphs: [
            'MS-DOS (Microsoft Disk Operating System) is a classic single-user, single-tasking, CUI-based (command-line) operating system introduced in 1981. Users interact with it exclusively by typing text commands (such as DIR, COPY, CLS, MD, RD, DEL) at the C:\\> prompt.',
            'During booting in MS-DOS, the bootstrap loader copies THREE essential system files from disk into RAM in exact order:',
          ],
          bullets: [
            '1. IO.SYS (Hidden System File): Manages basic low-level input/output communication with hardware devices (keyboard, monitor, disk drives) and works alongside ROM BIOS.',
            '2. MSDOS.SYS (Hidden System File): Forms the core kernel of MS-DOS — handles file management, memory management, and program execution.',
            '3. COMMAND.COM (Visible Command Interpreter): Displays the C:\\> command prompt, reads commands typed by the user, executes internal DOS commands (like DIR, CLS, DATE), and loads external programs.',
          ],
          callout: {
            type: 'tip',
            title: 'UT1 Exam MCQ Alert — Hidden Files of MS-DOS!',
            text: 'The two HIDDEN system files of MS-DOS are IO.SYS and MSDOS.SYS (COMMAND.COM is visible, not hidden).',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: USER INTERFACES — CUI VS GUI & THE WIMP PARADIGM
    // =========================================================================
    {
      id: 'c8-os-cui-gui-wimp',
      title: '4. User Interfaces: CUI vs GUI & The WIMP Paradigm',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-cui-vs-gui-wimp-advantages',
        title: 'Difference Between CUI and GUI + WIMP Explained | ICSE Class 8 CS',
        h1: 'User Interfaces in Operating Systems: CUI vs GUI & WIMP Components',
        description:
          'Visual comparison of Character User Interface (CUI) and Graphical User Interface (GUI), full form and elements of WIMP, and key advantages of GUI for ICSE Class 8.',
        keywords: ['CUI vs GUI Class 8', 'WIMP Windows Icons Menus Pointers', 'Advantages of GUI', 'Examples of CUI and GUI'],
      },
      blocks: [
        {
          heading: 'What Is a User Interface? CUI vs GUI Visualized',
          paragraphs: [
            'A User Interface (UI) is the part of an Operating System through which a human communicates with the computer to give instructions and view results. The two primary types are Character User Interface (CUI — also called CLI, Command-Line Interface) and Graphical User Interface (GUI).',
          ],
          diagram: {
            id: 'c8-cui-vs-gui',
            caption: 'Side-by-side comparison of text-based CUI (MS-DOS) vs visual WIMP-based GUI (Windows / macOS / Android)',
          },
          table: {
            headers: ['Basis of Difference', 'CUI (Character User Interface)', 'GUI (Graphical User Interface)'],
            rows: [
              ['Mode of Interaction', 'Text-only — user must type exact commands with proper syntax.', 'Visual — user clicks graphical Windows, Icons, Menus, and Buttons.'],
              ['Input Devices Used', 'Keyboard ONLY (no mouse support).', 'Mouse, Touchpad, Touchscreen, and Keyboard.'],
              ['Ease of Use', 'Difficult for beginners — commands must be memorized.', 'Very user-friendly and intuitive — easy to learn visually.'],
              ['Multitasking & Graphics', 'Generally single-tasking text screen; no multimedia/graphics.', 'Supports smooth multitasking (multiple windows) & rich graphics.'],
              ['Speed & Memory Usage', 'Faster command execution; requires very little RAM & CPU.', 'Requires more RAM, storage, and graphics processing power.'],
              ['Examples', 'MS-DOS, UNIX / Linux Terminal (Command Prompt).', 'Microsoft Windows, macOS, Android, iOS, Ubuntu Desktop.'],
            ],
          },
        },
        {
          heading: 'WIMP in GUI & Advantages of GUI (UT1 Test SAQ Q12)',
          paragraphs: [
            'Modern desktop GUIs are built around the WIMP paradigm — an acronym standing for the four core visual elements that let users control a computer effortlessly:',
          ],
          bullets: [
            'W — Windows: Rectangular framed areas on the screen that display running programs or folders (multiple windows can be opened, resized, minimized, and switched simultaneously).',
            'I — Icons: Small graphical pictures representing files, folders, apps, or shortcuts (double-clicking an icon opens it immediately).',
            'M — Menus: Organized drop-down lists of commands (e.g., File, Edit, View, Help) so users can pick actions instead of memorizing syntax.',
            'P — Pointers: The on-screen cursor (usually an arrow controlled by a mouse or touchpad) used to point, select, drag, and click.',
          ],
          callout: {
            type: 'tip',
            title: 'Four Exam-Ready Advantages of GUI Over CUI',
            text: '1) Easy to learn and use — no need to memorize complicated text commands.\n2) Supports effortless multitasking by keeping multiple application windows open side-by-side.\n3) Visual feedback and drag-and-drop make organizing files faster and less error-prone.\n4) Supports rich multimedia (images, videos, charts, and web browsing).',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: COMPLETE UT1 PRACTICE BANK (ALL 12 SAQS + 15 MCQS SOLVED!)
    // =========================================================================
    {
      id: 'c8-os-ut1-practice-bank',
      title: '5. Complete Practice Bank (All UT1 Test OS SAQs & 15 Exam MCQs Solved)',
      readTime: '16 min read',
      seo: {
        slug: 'icse-class-8-operating-system-gui-mcqs-saqs-solved',
        title: 'ICSE Class 8 Operating System & GUI Solved Questions & 15 MCQs | Pi & Pixels',
        h1: 'Operating System & GUI — Complete Solved SAQs & 15 Board-Style MCQs (Class 8)',
        description:
          'Practice all Short Answer Questions and 15 Multiple Choice Questions on Operating Systems, Booting, MS-DOS, CUI vs GUI, and WIMP from the Class 8 UT1 test paper.',
        keywords: ['Class 8 OS MCQs', 'Class 8 UT1 Computer Test answers', 'Booting MS-DOS SAQ answers'],
      },
      blocks: [
        {
          heading: 'Part A: All 12 Short Answer Questions (From Your Class 8 UT1 Test Paper)',
          qa: [
            {
              question: 'SAQ 1. Write the full forms of: (a) OS   (b) CUI   (c) GUI   (d) POST   (e) BIOS   (f) WIMP',
              answer: '(a) OS — Operating System\n(b) CUI — Character User Interface\n(c) GUI — Graphical User Interface\n(d) POST — Power-On Self-Test\n(e) BIOS — Basic Input/Output System\n(f) WIMP — Windows, Icons, Menus, Pointers',
            },
            {
              question: 'SAQ 2. Write any four important functions of an Operating System.',
              answer: '1) Processor (CPU) Management: Schedules CPU time among multiple active programs.\n2) Memory Management: Allocates RAM to apps on startup and deallocates RAM on exit.\n3) Device Management: Controls hardware peripherals (printer, keyboard, disk) via device drivers.\n4) File & Security Management: Organizes files into folders and protects data with user passwords.',
            },
            {
              question: 'SAQ 3. Classify Operating Systems and give one example of each type.',
              answer: '• Single-User, Single-Tasking OS: MS-DOS\n• Single-User, Multitasking OS: Microsoft Windows / macOS\n• Multi-User OS: Linux / UNIX\n• Time-Sharing OS: UNIX / Linux\n• Real-Time OS (RTOS): VxWorks / QNX\n• Mobile GUI OS: Android / iOS',
            },
            {
              question: 'SAQ 4. Define Time-Sharing OS and Real-Time OS (RTOS). State where each is used.',
              answer: '• Time-Sharing OS distributes CPU time into tiny equal time slices among multiple users/processes so everyone receives quick interactive responses. Used in: multi-user mainframe terminals, cloud servers, and railway/bank networks.\n• Real-Time OS (RTOS) guarantees immediate data processing within strict, fixed time deadlines. Used in: air-traffic control, satellite/rocket launches, hospital ICU monitors, robotics, and car airbag systems.',
            },
            {
              question: 'SAQ 5. Distinguish between Multiprogramming and Multiprocessing.',
              answer: '• Multiprogramming keeps multiple programs loaded in RAM on a SINGLE CPU and switches rapidly whenever a program waits for I/O so the CPU never stays idle.\n• Multiprocessing uses TWO OR MORE CPUs (or cores) in the same computer to run multiple programs truly simultaneously in parallel.',
            },
            {
              question: 'SAQ 6. Explain the process of Booting and distinguish between Cold Booting and Warm Booting.',
              answer: 'Booting is the process of loading the Operating System from secondary storage (Hard Disk/SSD) into RAM when a computer starts up.\n• Cold Booting: Turning on a completely switched-off computer via the main power button (runs full POST).\n• Warm Booting: Restarting an already running computer via Restart or Ctrl + Alt + Del without turning off power (faster, skips full hardware power test).',
            },
            {
              question: 'SAQ 7. Describe MS-DOS and explain the booting sequence in MS-DOS.',
              answer: 'MS-DOS (Microsoft Disk Operating System) is a single-user, CUI-based OS controlled by typing commands at C:\\>. During MS-DOS booting, BIOS runs POST and then loads three core system files into RAM in order:\n1) IO.SYS (hidden — handles hardware I/O),\n2) MSDOS.SYS (hidden — core DOS kernel & file management), and\n3) COMMAND.COM (visible — command interpreter displaying C:\\>).',
            },
            {
              question: 'SAQ 8. Distinguish between CUI and GUI, and explain WIMP with two advantages of GUI.',
              answer: '• CUI uses typed text commands via keyboard only (fast, low RAM, harder to learn — e.g., MS-DOS). GUI uses visual elements controlled by mouse/touch (easy to learn, multitasking, needs more RAM — e.g., Windows, Android).\n• WIMP stands for Windows, Icons, Menus, and Pointers — the four visual building blocks of a GUI.\n• Advantages of GUI: (1) User-friendly without memorizing commands; (2) Supports easy multitasking and multimedia.',
            },
          ],
        },
        {
          heading: 'Part B: 15 Exam-Style MCQs (Includes All 8 OS MCQs From Your UT1 Test!)',
          qa: [
            {
              question: 'MCQ 1. Which of the following is an example of a Multi-User Operating System?\n(a) Linux   (b) MS-DOS   (c) Single-user Windows 95   (d) Calculator',
              answer: 'Correct Option: (a) Linux (along with UNIX and server OSes).',
            },
            {
              question: 'MCQ 2. Giving an app a space in the computer’s main memory (RAM) is called:\n(a) Memory allocation   (b) Memory deallocation   (c) Disk formatting   (d) Booting',
              answer: 'Correct Option: (a) Memory allocation.',
            },
            {
              question: 'MCQ 3. The concept of distributing CPU time in small slices between multiple processes/users is:\n(a) Real-Time Distribution   (b) Time Sharing   (c) Cold Booting   (d) Spooling',
              answer: 'Correct Option: (b) Time Sharing.',
            },
            {
              question: 'MCQ 4. Which of the following is an example of a CUI-based Operating System?\n(a) Windows   (b) macOS   (c) iOS   (d) MS-DOS',
              answer: 'Correct Option: (d) MS-DOS.',
            },
            {
              question: 'MCQ 5. Multiple programs running simultaneously on multiple CPUs is known as:\n(a) Multiprocessing   (b) Multiprogramming   (c) Multi-booting   (d) Single-tasking',
              answer: 'Correct Option: (a) Multiprocessing.',
            },
            {
              question: 'MCQ 6. The standard keyboard shortcut associated with Warm Booting / Restarting is:\n(a) SHIFT + CTRL + DEL   (b) CTRL + ALT + DEL   (c) ALT + TAB   (d) CTRL + SHIFT + ESC',
              answer: 'Correct Option: (b) CTRL + ALT + DEL.',
            },
            {
              question: 'MCQ 7. Which of the following is an example of a GUI-based Operating System?\n(a) Windows   (b) Android   (c) iOS   (d) All of them',
              answer: 'Correct Option: (d) All of them.',
            },
            {
              question: 'MCQ 8. The two hidden system files of MS-DOS are:\n(a) IO.SYS only   (b) COMMAND.COM only   (c) IO.SYS and MSDOS.SYS   (d) IO.SYS and COMMAND.COM',
              answer: 'Correct Option: (c) IO.SYS and MSDOS.SYS.',
            },
            {
              question: 'MCQ 9. Which startup test checks RAM, CPU, keyboard, and drives during booting?\n(a) WIMP   (b) POST   (c) DOS   (d) GUI',
              answer: 'Correct Option: (b) POST (Power-On Self-Test).',
            },
            {
              question: 'MCQ 10. In WIMP, the letter "P" stands for:\n(a) Processor   (b) Program   (c) Pointers   (d) Prompt',
              answer: 'Correct Option: (c) Pointers (Windows, Icons, Menus, Pointers).',
            },
            {
              question: 'MCQ 11. Which type of Operating System is used in aircraft autopilot and missile guidance where strict time deadlines cannot be missed?\n(a) Single-user OS   (b) Real-Time OS (RTOS)   (c) CUI OS   (d) Batch OS',
              answer: 'Correct Option: (b) Real-Time OS (RTOS).',
            },
            {
              question: 'MCQ 12. Which MS-DOS file acts as the command interpreter and displays the C:\\> prompt?\n(a) IO.SYS   (b) MSDOS.SYS   (c) COMMAND.COM   (d) BIOS.ROM',
              answer: 'Correct Option: (c) COMMAND.COM.',
            },
            {
              question: 'MCQ 13. An Operating System belongs to which category of software?\n(a) Application Software   (b) System Software   (c) Utility Game   (d) Hardware Firmware only',
              answer: 'Correct Option: (b) System Software.',
            },
            {
              question: 'MCQ 14. Special software that allows an Operating System to communicate with a specific hardware device like a printer or scanner is a:\n(a) Compiler   (b) Device Driver   (c) Spreadsheet   (d) Icon',
              answer: 'Correct Option: (b) Device Driver.',
            },
            {
              question: 'MCQ 15. Turning on a computer that was completely powered off is called:\n(a) Warm Booting   (b) Cold Booting   (c) Soft Restart   (d) Hibernation',
              answer: 'Correct Option: (b) Cold Booting.',
            },
          ],
        },
      ],
    },
  ],
};