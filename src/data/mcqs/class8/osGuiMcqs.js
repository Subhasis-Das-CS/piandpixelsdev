export const c8OsGuiMcqs = {
  id: 'c8-os-gui',
  title: 'Operating System (OS) & GUI',
  shortTitle: 'OS & GUI',
  description:
    'Functions & types of OS, Booting (POST, Cold vs Warm), MS-DOS system files, CUI vs GUI, and WIMP interface.',
  questions: [
    {
      id: 'C8-OS-01',
      number: 1,
      question: 'Which of the following best defines an Operating System (OS)?',
      options: [
        'An application software used only for typing documents',
        'System software that acts as an interface between the user and computer hardware',
        'A hardware chip mounted on the motherboard',
        'A browser plugin for surfing the Internet',
      ],
      correctIndex: 1,
      explanation:
        'An Operating System is core system software that manages hardware resources and provides an interface between the user and the computer.',
    },
    {
      id: 'C8-OS-02',
      number: 2,
      question: 'Which component of the OS manages CPU scheduling and execution of running programs?',
      options: [
        'File Management',
        'Device Management',
        'Process Management',
        'Font Management',
      ],
      correctIndex: 2,
      explanation:
        'Process Management allocates CPU time, schedules processes, and tracks active programs in memory.',
    },
    {
      id: 'C8-OS-03',
      number: 3,
      question: 'Allocating and deallocating RAM space to programs as they start and finish is called:',
      options: [
        'Memory Management',
        'Disk Formatting',
        'Bootstrapping',
        'Spooling',
      ],
      correctIndex: 0,
      explanation:
        'Memory Management keeps track of every byte of primary memory (RAM), assigning space to processes and reclaiming it once they terminate.',
    },
    {
      id: 'C8-OS-04',
      number: 4,
      question: 'Which special software helps the Operating System communicate with hardware like a printer or scanner?',
      options: [
        'Compiler',
        'Spreadsheet',
        'Device Driver',
        'Text Editor',
      ],
      correctIndex: 2,
      explanation:
        'A Device Driver translates OS commands into hardware-specific instructions so peripheral devices work properly.',
    },
    {
      id: 'C8-OS-05',
      number: 5,
      question: 'MS-DOS is a classic example of which type of Operating System?',
      options: [
        'Multi-user, Multitasking OS',
        'Single-user, Single-tasking OS',
        'Real-Time OS',
        'Distributed OS',
      ],
      correctIndex: 1,
      explanation:
        'MS-DOS allows only one user to execute one task at a time through a command-line interface.',
    },
    {
      id: 'C8-OS-06',
      number: 6,
      question: 'Listening to music while typing a document and downloading a file on Windows is an example of:',
      options: [
        'Single-tasking',
        'Batch Processing',
        'Multitasking',
        'Cold Booting',
      ],
      correctIndex: 2,
      explanation:
        'A Single-user, Multitasking OS (like Windows or macOS) lets one user run multiple applications concurrently.',
    },
    {
      id: 'C8-OS-07',
      number: 7,
      question: 'Which type of Operating System allows multiple users on different terminals to access a single powerful computer simultaneously?',
      options: [
        'Single-user OS',
        'Multi-user OS',
        'Embedded OS',
        'Single-tasking OS',
      ],
      correctIndex: 1,
      explanation:
        'Multi-user operating systems (such as UNIX and Linux servers) allow many users to share system resources simultaneously.',
    },
    {
      id: 'C8-OS-08',
      number: 8,
      question: 'An Operating System that assigns a small fixed time slice (quantum) to each active user or task in rotation is called a:',
      options: [
        'Time-Sharing OS',
        'Single-tasking OS',
        'Offline Batch OS',
        'Stand-alone OS',
      ],
      correctIndex: 0,
      explanation:
        'Time-Sharing OS rapidly switches CPU time slices among tasks so each user feels they have dedicated access.',
    },
    {
      id: 'C8-OS-09',
      number: 9,
      question: 'Which type of Operating System is used in air-traffic control, medical life-support, and robotics where strict response deadlines are critical?',
      options: [
        'Batch Processing OS',
        'Real-Time Operating System (RTOS)',
        'Single-user CUI OS',
        'Desktop Publishing OS',
      ],
      correctIndex: 1,
      explanation:
        'A Real-Time OS (RTOS) guarantees immediate processing and response within strict time limits.',
    },
    {
      id: 'C8-OS-10',
      number: 10,
      question: 'Using two or more CPUs within a single computer system to execute instructions simultaneously is known as:',
      options: [
        'Multiprocessing',
        'Warm Booting',
        'File Compression',
        'Single-threading',
      ],
      correctIndex: 0,
      explanation:
        'Multiprocessing uses multiple physical processors (or cores) simultaneously, boosting speed and fault tolerance.',
    },
    {
      id: 'C8-OS-11',
      number: 11,
      question: 'What is the process of starting a computer and loading the Operating System from secondary storage into RAM called?',
      options: [
        'Compiling',
        'Debugging',
        'Booting',
        'Formatting',
      ],
      correctIndex: 2,
      explanation:
        'Booting initializes hardware and loads the OS kernel from the hard drive/SSD into primary memory (RAM).',
    },
    {
      id: 'C8-OS-12',
      number: 12,
      question: 'Where is the BIOS / firmware responsible for starting the boot process permanently stored?',
      options: [
        'RAM',
        'ROM',
        'Recycle Bin',
        'Pen Drive',
      ],
      correctIndex: 1,
      explanation:
        'BIOS/UEFI firmware resides in non-volatile ROM (or Flash ROM) on the motherboard so it persists even when power is off.',
    },
    {
      id: 'C8-OS-13',
      number: 13,
      question: 'What does POST stand for during computer startup?',
      options: [
        'Program Output System Test',
        'Power-On Self-Test',
        'Peripheral Operating Setup Tool',
        'Primary OS Storage Transfer',
      ],
      correctIndex: 1,
      explanation:
        'POST (Power-On Self-Test) is a diagnostic check run by BIOS/UEFI at startup to verify RAM, keyboard, display, and drives.',
    },
    {
      id: 'C8-OS-14',
      number: 14,
      question: 'Turning on a computer that was completely powered off by pressing the physical power button is called:',
      options: [
        'Warm Booting',
        'Soft Booting',
        'Cold Booting',
        'Safe Booting',
      ],
      correctIndex: 2,
      explanation:
        'Cold Booting (Hard Booting) starts the computer from a completely powered-off state and performs a full POST check.',
    },
    {
      id: 'C8-OS-15',
      number: 15,
      question: 'Restarting an already running computer using the Restart option or Ctrl + Alt + Del is known as:',
      options: [
        'Cold Booting',
        'Warm Booting',
        'Dead Booting',
        'BIOS Flashing',
      ],
      correctIndex: 1,
      explanation:
        'Warm Booting (Soft Booting) reloads the OS without cutting electrical power, typically skipping full cold hardware checks.',
    },
    {
      id: 'C8-OS-16',
      number: 16,
      question: 'Which hidden MS-DOS system file handles low-level Input/Output operations during booting?',
      options: [
        'README.TXT',
        'IO.SYS',
        'PAINT.EXE',
        'INDEX.HTML',
      ],
      correctIndex: 1,
      explanation:
        'In MS-DOS, IO.SYS and MSDOS.SYS are hidden system files loaded during boot, followed by the command interpreter COMMAND.COM.',
    },
    {
      id: 'C8-OS-17',
      number: 17,
      question: 'In MS-DOS, which file acts as the command interpreter that displays the C:\\> prompt and executes user commands?',
      options: [
        'COMMAND.COM',
        'CONFIG.DOC',
        'WIN.JPG',
        'BOOT.MP3',
      ],
      correctIndex: 0,
      explanation:
        'COMMAND.COM is the default command-line interpreter (shell) in MS-DOS.',
    },
    {
      id: 'C8-OS-18',
      number: 18,
      question: 'What does CUI stand for in the context of User Interfaces?',
      options: [
        'Computer Utility Index',
        'Character User Interface',
        'Central Unit Interface',
        'Coded User Input',
      ],
      correctIndex: 1,
      explanation:
        'CUI (Character User Interface), also called CLI, requires users to type text commands via a keyboard.',
    },
    {
      id: 'C8-OS-19',
      number: 19,
      question: 'What does the GUI acronym WIMP stand for?',
      options: [
        'Web, Internet, Mail, Protocol',
        'Windows, Icons, Menus, Pointer',
        'Word, Image, Media, Pixel',
        'Wireless, Input, Memory, Processor',
      ],
      correctIndex: 1,
      explanation:
        'WIMP stands for Windows, Icons, Menus, and Pointer — the four core visual elements of a modern GUI.',
    },
    {
      id: 'C8-OS-20',
      number: 20,
      question: 'Which of the following is a major advantage of GUI over CUI?',
      options: [
        'GUI requires far less RAM than CUI',
        'GUI users do not need to memorize exact text command syntax',
        'GUI cannot be used with a mouse',
        'GUI works only on MS-DOS',
      ],
      correctIndex: 1,
      explanation:
        'A GUI lets users click icons and menus intuitively without memorizing strict text commands, making it beginner-friendly.',
    },
    {
      id: 'C8-OS-21',
      number: 21,
      question: 'Why does a CUI operating system generally execute faster and consume less memory than a GUI?',
      options: [
        'It uses high-resolution 3D animations',
        'It processes only lightweight text without rendering graphics, icons, or windows',
        'It does not require a CPU',
        'It stores all programs inside the monitor',
      ],
      correctIndex: 1,
      explanation:
        'CUI avoids the heavy graphics rendering overhead of windows, icons, and animations, so it requires minimal RAM and CPU.',
    },
    {
      id: 'C8-OS-22',
      number: 22,
      question: 'Which of the following pairs contains ONLY Graphical User Interface (GUI) operating systems?',
      options: [
        'MS-DOS and Windows 11',
        'Windows 11 and macOS',
        'MS-DOS and UNIX Shell',
        'BIOS and COMMAND.COM',
      ],
      correctIndex: 1,
      explanation:
        'Both Windows 11 and macOS are full GUI operating systems, whereas MS-DOS and UNIX Shell are CUI-based.',
    },
    {
      id: 'C8-OS-23',
      number: 23,
      question: 'What is the core central part of an Operating System that stays loaded in RAM and directly controls hardware?',
      options: [
        'Icon',
        'Kernel',
        'Wallpaper',
        'Screensaver',
      ],
      correctIndex: 1,
      explanation:
        'The Kernel is the heart of the OS; it stays resident in RAM and handles low-level CPU, memory, and device operations.',
    },
    {
      id: 'C8-OS-24',
      number: 24,
      question: 'Which of the following is an open-source Operating System whose source code is freely available to inspect and modify?',
      options: [
        'Microsoft Windows',
        'Apple macOS',
        'Linux (Ubuntu)',
        'Apple iOS',
      ],
      correctIndex: 2,
      explanation:
        'Linux distributions (like Ubuntu and Fedora) are open-source, whereas Windows, macOS, and iOS are proprietary.',
    },
    {
      id: 'C8-OS-25',
      number: 25,
      question: 'On a Windows GUI desktop, the horizontal bar at the bottom displaying the Start button, open apps, and clock is the:',
      options: [
        'Title Bar',
        'Formula Bar',
        'Taskbar',
        'Address Bar',
      ],
      correctIndex: 2,
      explanation:
        'The Taskbar sits along the bottom edge of the desktop and holds the Start menu, pinned/active apps, and the Notification Area.',
    },
    {
      id: 'C8-OS-26',
      number: 26,
      question: 'What is a small graphical symbol on the desktop that represents a file, folder, or program?',
      options: [
        'Cursor',
        'Icon',
        'Prompt',
        'Dialog',
      ],
      correctIndex: 1,
      explanation:
        'An Icon is a small pictorial symbol on a GUI screen that launches an application, file, or folder when clicked/double-clicked.',
    },
    {
      id: 'C8-OS-27',
      number: 27,
      question: 'Which OS function organizes data into directories/folders, tracks permissions, and handles creating or deleting files?',
      options: [
        'File Management',
        'Power Management',
        'Boot Management',
        'Clock Management',
      ],
      correctIndex: 0,
      explanation:
        'File Management maintains the hierarchical folder structure, file names, storage locations, and read/write permissions.',
    },
    {
      id: 'C8-OS-28',
      number: 28,
      question: 'Keeping multiple programs loaded in RAM simultaneously so the CPU switches to another program whenever one waits for I/O is called:',
      options: [
        'Multiprogramming',
        'Single-user Mode',
        'Warm Booting',
        'Defragmentation',
      ],
      correctIndex: 0,
      explanation:
        'Multiprogramming maximizes CPU utilization by holding multiple jobs in main memory and switching immediately during I/O waits.',
    },
    {
      id: 'C8-OS-29',
      number: 29,
      question: 'Android and iOS are primarily examples of which category of Operating System?',
      options: [
        'Mainframe Batch OS',
        'Mobile Operating Systems',
        'Command-Line-Only OS',
        'Supercomputer OS',
      ],
      correctIndex: 1,
      explanation:
        'Android and iOS are Mobile Operating Systems designed for touchscreens, battery efficiency, and mobile sensors.',
    },
    {
      id: 'C8-OS-30',
      number: 30,
      question: 'What is the pop-up window in a GUI that asks the user for confirmation or input (such as "Save changes before closing?") called?',
      options: [
        'Taskbar',
        'Dialog Box',
        'Status Bar',
        'Menu Icon',
      ],
      correctIndex: 1,
      explanation:
        'A Dialog Box temporarily prompts the user to confirm an action, choose settings, or enter information before continuing.',
    },
  ],
};