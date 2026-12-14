export const appDevelopmentTopic = {
  id: 'c8-app-development',
  title: 'App Development',
  seo: {
    slug: 'icse-class-8-app-development-native-web-hybrid-mit-app-inventor',
    title: 'App Development: Native, Web & Hybrid Apps + MIT App Inventor | ICSE Class 8',
    h1: 'App Development: Types of Apps, Categories, Lifecycle & MIT App Inventor — ICSE Class 8',
    description:
      'Complete ICSE Class 8 Computer Studies notes on mobile & desktop apps, Native vs Web vs Hybrid apps, app categories, app development lifecycle, MIT App Inventor Designer & Blocks Editor, and solved MCQs.',
    keywords: [
      'ICSE Class 8 App Development',
      'Native vs Web vs Hybrid apps',
      'MIT App Inventor Designer and Blocks Editor',
      'APK full form Android',
      'Categories of mobile apps Class 8',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: WHAT IS AN APP? DESKTOP VS MOBILE & MAJOR CATEGORIES
    // =========================================================================
    {
      id: 'c8-app-intro-categories',
      title: '1. What Is an App? How Apps Work & Common App Categories',
      readTime: '7 min read',
      seo: {
        slug: 'icse-class-8-what-is-an-app-categories-uses',
        title: 'What Is an App? Categories & Uses of Mobile Apps | ICSE Class 8',
        h1: 'Introduction to Apps: Definition, Platforms & Common App Categories',
        description:
          'Learn what an application (app) is, how mobile apps differ from desktop applications, major app stores, and everyday app categories for ICSE Class 8.',
        keywords: ['What is an app Class 8', 'Categories of mobile apps', 'Google Play Store Apple App Store'],
      },
      blocks: [
        {
          heading: 'What Is an App?',
          paragraphs: [
            'The word App is short for Application Software — a specialized computer program designed to perform a specific set of tasks for the user (such as messaging, online banking, navigation, or learning).',
            'While Desktop Apps run on laptops/PCs (e.g., MS Word, BlueJ, Photoshop), Mobile Apps are specifically optimized for touchscreens, smaller displays, and built-in smartphone sensors (GPS, Camera, Accelerometer) running on Android or iOS.',
          ],
          bullets: [
            'Major Mobile Operating Systems & App Stores: Android uses the Google Play Store (installation file format: .apk — Android Package Kit), and Apple iOS uses the Apple App Store.',
            'Mobile apps can be Free, Paid, or Freemium (free to download with optional paid upgrades or in-app purchases).',
          ],
        },
        {
          heading: 'Common Categories of Apps (With Real-World Examples)',
          table: {
            headers: ['App Category', 'Primary Purpose', 'Popular Examples'],
            rows: [
              ['Educational / E-Learning', 'Interactive lessons, quizzes, notes, and virtual classrooms.', 'Google Classroom, Khan Academy, Duolingo'],
              ['Social Networking & Communication', 'Instant messaging, video calling, and sharing updates.', 'WhatsApp, Instagram, Zoom, Telegram'],
              ['E-Commerce & Shopping', 'Browsing products, comparing prices, and placing online orders.', 'Amazon, Flipkart, Myntra'],
              ['Banking & Finance (UPI)', 'Digital payments, bill settlement, and account management.', 'BHIM UPI, Google Pay, PhonePe'],
              ['Navigation & Travel', 'Live GPS directions, traffic updates, and ticket/cab booking.', 'Google Maps, IRCTC, Uber'],
              ['Entertainment & Gaming', 'Streaming video/music and interactive games.', 'YouTube, Spotify, Chess.com'],
              ['Utility & Productivity', 'Everyday tools for notes, documents, alarms, and calculations.', 'Calculator, Google Docs, Calendar'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: NATIVE VS. WEB VS. HYBRID APPS
    // =========================================================================
    {
      id: 'c8-app-native-web-hybrid',
      title: '2. Classification of Apps: Native vs. Web vs. Hybrid Apps',
      readTime: '9 min read',
      seo: {
        slug: 'icse-class-8-native-web-hybrid-apps-differences',
        title: 'Difference Between Native, Web & Hybrid Apps | ICSE Class 8 CS',
        h1: 'Native Apps vs. Web Apps vs. Hybrid Apps (Architecture & Comparison)',
        description:
          'Visual SVG architecture and side-by-side comparison table of Native, Web, and Hybrid apps including offline access, hardware integration, speed, and examples.',
        keywords: ['Native vs Web vs Hybrid apps', 'Advantages of Native apps', 'What is a Hybrid app Class 8'],
      },
      blocks: [
        {
          heading: 'Visual Comparison: Native, Web & Hybrid Apps',
          paragraphs: [
            'Based on how they are built and how they run on a device, mobile apps are classified into three main types: Native Apps, Web Apps, and Hybrid Apps.',
          ],
          diagram: {
            id: 'c8-app-types',
            caption: 'Architecture and key trade-offs across Native, Web, and Hybrid apps',
          },
        },
        {
          heading: 'Detailed Comparison Table (Guaranteed 3-Mark Exam Question!)',
          table: {
            headers: ['Feature', 'Native App', 'Web App', 'Hybrid App'],
            rows: [
              ['Built For', 'One specific platform (Android OR iOS).', 'Any device with a web browser.', 'Multiple platforms from one shared codebase.'],
              ['Technologies Used', 'Java / Kotlin (Android), Swift (iOS).', 'HTML, CSS, JavaScript.', 'Web tech wrapped inside a native container (e.g., Flutter, React Native, Ionic).'],
              ['Installation', 'Downloaded & installed from App Store / Play Store.', 'No installation — opened via a URL in Chrome/Safari.', 'Downloaded & installed from App Store / Play Store.'],
              ['Internet Requirement', 'Works offline (for local features).', 'Requires active Internet connection.', 'Supports partial offline usage.'],
              ['Speed & Hardware Access', 'Fastest performance; full access to Camera, GPS, Contacts.', 'Slower; limited access to device hardware.', 'Good speed; accesses hardware via plugins/bridges.'],
              ['Examples', 'WhatsApp, Phone Camera, Calculator.', 'Google Docs (browser), Wikipedia mobile site.', 'Instagram, Uber, Amazon.'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Quick Memory Trick for Exams',
            text: '• Native = "Born for ONE OS" (fastest, full hardware).\n• Web = "Lives in a BROWSER" (no install, needs Internet).\n• Hybrid = "Best of BOTH worlds" (1 codebase + App Store install).',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: APP DEVELOPMENT LIFECYCLE & MIT APP INVENTOR
    // =========================================================================
    {
      id: 'c8-app-lifecycle-mit',
      title: '3. App Development Lifecycle & Building Apps With MIT App Inventor',
      readTime: '9 min read',
      seo: {
        slug: 'icse-class-8-app-development-lifecycle-mit-app-inventor',
        title: 'App Development Lifecycle & MIT App Inventor Guide | ICSE Class 8',
        h1: 'App Development Lifecycle & Visual App Building With MIT App Inventor',
        description:
          'Understand the 5 stages of building an app and how MIT App Inventor uses Designer View, Blocks Editor, and MIT AI2 Companion to build Android .apk apps without typing syntax.',
        keywords: ['MIT App Inventor Class 8', 'Designer View vs Blocks Editor', 'MIT AI2 Companion', 'App development lifecycle'],
      },
      blocks: [
        {
          heading: 'Five Stages of the App Development Lifecycle',
          diagram: {
            id: 'c8-app-lifecycle',
            caption: 'Five-stage App Development Lifecycle and the MIT App Inventor Designer → Blocks → Export workflow',
          },
          steps: [
            'Idea & Planning: Identify the problem the app will solve, the target users, and required features.',
            'UI / UX Design: Sketch screens, buttons, colors, and navigation so the app is clean and easy to use.',
            'Development (Coding / Blocks): Build the interface and write event-driven logic (what happens when a button is clicked).',
            'Testing & Debugging: Run the app on real devices or an emulator to catch and fix layout or logic bugs.',
            'Deployment & Maintenance: Package and publish the app (e.g., .apk on Google Play Store) and release regular updates.',
          ],
        },
        {
          heading: 'Building a Simple App in MIT App Inventor',
          paragraphs: [
            'MIT App Inventor is a free, browser-based visual programming platform created by MIT that lets beginners build working Android apps using drag-and-drop components and puzzle-like code blocks — no complex syntax required!',
          ],
          table: {
            headers: ['MIT App Inventor Area', 'What You Do Here'],
            rows: [
              ['1. Designer View', 'Drag visible components (Button, Label, TextBox, Image) and non-visible components (TextToSpeech, Sound, Clock) onto the virtual phone screen and customize their Properties (color, font size, text).'],
              ['2. Blocks Editor', 'Snap together event-driven puzzle blocks — e.g., "when Button1.Click do → set Label1.Text to \'Welcome!\'" — to control how the app responds to user actions.'],
              ['3. MIT AI2 Companion', 'A companion app installed on your phone that scans a QR code from App Inventor to test your app live in real time over Wi-Fi.'],
              ['4. Build → Android App (.apk)', 'Packages your completed project into an installable Android .apk file that can be installed on any Android phone.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Visible vs. Non-Visible Components in MIT App Inventor',
            text: '• Visible Components appear on the phone screen: Button, Label, TextBox, Image, CheckBox.\n• Non-Visible Components work silently in the background (shown below the Viewer): TextToSpeech, Sound, Clock, LocationSensor, TinyDB.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: APP PERMISSIONS, PRIVACY & SAFE DOWNLOADING
    // =========================================================================
    {
      id: 'c8-app-safety-permissions',
      title: '4. App Permissions, Privacy & Safe Downloading Practices',
      readTime: '5 min read',
      seo: {
        slug: 'icse-class-8-app-permissions-mobile-safety-privacy',
        title: 'App Permissions & Safe Downloading Rules | ICSE Class 8',
        h1: 'App Permissions, User Privacy & Safe Mobile App Practices',
        description:
          'Learn why apps request permissions (Camera, Location, Contacts) and essential safety habits before installing any mobile app.',
        keywords: ['App permissions safety Class 8', 'Downloading apps safely', 'Mobile app privacy'],
      },
      blocks: [
        {
          heading: 'Understanding App Permissions & Staying Safe',
          paragraphs: [
            'Before an app can access sensitive hardware or personal data — such as your Camera, Microphone, GPS Location, or Contacts — the mobile OS asks the user to grant explicit Permission.',
          ],
          bullets: [
            'Download Only From Official Stores: Always install apps from the Google Play Store or Apple App Store rather than unknown third-party .apk websites.',
            'Review Permissions Carefully: A simple Flashlight or Calculator app should never ask for access to your Contacts, SMS, or Location.',
            'Check Developer, Ratings & Reviews: Verify the publisher name and recent user feedback before tapping Install.',
            'Keep Apps & OS Updated: Updates patch security vulnerabilities and fix crashes.',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: COMPLETE PRACTICE BANK (SOLVED SAQs & 15 EXAM MCQs)
    // =========================================================================
    {
      id: 'c8-app-dev-practice-bank',
      title: '5. Complete Practice Bank (Solved SAQs & 15 Exam MCQs)',
      readTime: '12 min read',
      seo: {
        slug: 'icse-class-8-app-development-mcqs-saqs-solved',
        title: 'ICSE Class 8 App Development Solved SAQs & 15 MCQs | Pi & Pixels',
        h1: 'App Development — Solved Short Questions & 15 Exam MCQs (ICSE Class 8)',
        description:
          'Practice Short Answer Questions and 15 solved MCQs on Native, Web, and Hybrid apps, MIT App Inventor, and app safety for ICSE Class 8.',
        keywords: ['App Development MCQs Class 8', 'Native vs Hybrid app questions', 'MIT App Inventor MCQs'],
      },
      blocks: [
        {
          heading: 'Part A: Solved Short Answer Questions',
          qa: [
            {
              question: 'SAQ 1. What is an App? Name the two most popular mobile operating systems and their official app stores.',
              answer: 'An App (Application Software) is a program built to perform specific user tasks on a computer or mobile device.\n• Android → Google Play Store\n• iOS (Apple) → Apple App Store',
            },
            {
              question: 'SAQ 2. Distinguish between Native Apps and Web Apps (any three points).',
              answer: '1) Platform: Native apps are built for one specific OS (Android or iOS); Web apps run on any device inside a web browser.\n2) Installation: Native apps must be downloaded and installed; Web apps require no installation.\n3) Internet & Speed: Native apps are faster and work offline; Web apps require an active Internet connection.',
            },
            {
              question: 'SAQ 3. What is a Hybrid App? Give two examples.',
              answer: 'A Hybrid App combines elements of both Native and Web apps — it is written using web technologies (HTML/CSS/JS) wrapped inside a native shell so a single codebase can be installed on both Android and iOS. Examples: Instagram, Uber, Amazon.',
            },
            {
              question: 'SAQ 4. Explain the role of Designer View and Blocks Editor in MIT App Inventor.',
              answer: '• Designer View is used to visually build the app’s User Interface (UI) by dragging components (Buttons, Labels, Images) onto the phone screen and setting their properties.\n• Blocks Editor is used to program the app’s behavior by snapping together event-driven code blocks.',
            },
            {
              question: 'SAQ 5. Differentiate between Visible and Non-Visible components in MIT App Inventor with two examples each.',
              answer: '• Visible Components are seen directly by the user on the app screen (e.g., Button, Label, TextBox, Image).\n• Non-Visible Components run in the background without appearing on the screen (e.g., TextToSpeech, Sound, Clock, LocationSensor).',
            },
          ],
        },
        {
          heading: 'Part B: 15 Exam-Style MCQs',
          qa: [
            {
              question: 'MCQ 1. The word "App" is an abbreviation for:\n(a) Apple Program   (b) Application Software   (c) Applied Protocol   (d) Active Process',
              answer: 'Correct Option: (b) Application Software.',
            },
            {
              question: 'MCQ 2. Which type of app is developed specifically for ONE mobile operating system like Android or iOS?\n(a) Web App   (b) Native App   (c) Browser App   (d) Cloud App',
              answer: 'Correct Option: (b) Native App.',
            },
            {
              question: 'MCQ 3. Which type of app runs inside a web browser and does NOT require installation?\n(a) Native App   (b) Hybrid App   (c) Web App   (d) System App',
              answer: 'Correct Option: (c) Web App.',
            },
            {
              question: 'MCQ 4. Which type of app combines features of both Native and Web apps?\n(a) Desktop App   (b) Hybrid App   (c) Firmware   (d) Utility App',
              answer: 'Correct Option: (b) Hybrid App.',
            },
            {
              question: 'MCQ 5. What is the file extension of an installable Android app package?\n(a) .exe   (b) .apk   (c) .java   (d) .py',
              answer: 'Correct Option: (b) .apk (Android Package Kit).',
            },
            {
              question: 'MCQ 6. Which official store is used to download apps on Apple iOS devices?\n(a) Google Play Store   (b) Apple App Store   (c) Microsoft Store   (d) MIT Store',
              answer: 'Correct Option: (b) Apple App Store.',
            },
            {
              question: 'MCQ 7. In MIT App Inventor, which window is used to design the screen layout and add Buttons or Labels?\n(a) Blocks Editor   (b) Designer View   (c) Terminal   (d) Compiler',
              answer: 'Correct Option: (b) Designer View.',
            },
            {
              question: 'MCQ 8. In MIT App Inventor, where do you snap puzzle pieces together to define what happens when a button is clicked?\n(a) Palette   (b) Properties   (c) Blocks Editor   (d) Viewer',
              answer: 'Correct Option: (c) Blocks Editor.',
            },
            {
              question: 'MCQ 9. Which of the following is a NON-VISIBLE component in MIT App Inventor?\n(a) Button   (b) Label   (c) TextToSpeech   (d) TextBox',
              answer: 'Correct Option: (c) TextToSpeech.',
            },
            {
              question: 'MCQ 10. Which companion tool lets you test an MIT App Inventor app live on your Android phone via QR code?\n(a) BlueJ   (b) MIT AI2 Companion   (c) MS-DOS   (d) Excel',
              answer: 'Correct Option: (b) MIT AI2 Companion.',
            },
            {
              question: 'MCQ 11. Which app category do Amazon and Flipkart belong to?\n(a) Navigation   (b) E-Commerce   (c) Utility   (d) Gaming',
              answer: 'Correct Option: (b) E-Commerce.',
            },
            {
              question: 'MCQ 12. Which programming languages are officially used to build Native Android apps?\n(a) Swift and HTML   (b) Java and Kotlin   (c) Only CSS   (d) SQL and BASIC',
              answer: 'Correct Option: (b) Java and Kotlin.',
            },
            {
              question: 'MCQ 13. An app that is free to download but charges for extra premium features is called:\n(a) Open Source   (b) Freemium   (c) Firmware   (d) Shareware OS',
              answer: 'Correct Option: (b) Freemium.',
            },
            {
              question: 'MCQ 14. Which stage of the App Development Lifecycle focuses on finding and fixing bugs before release?\n(a) Idea   (b) Testing & Debugging   (c) Downloading   (d) Uninstalling',
              answer: 'Correct Option: (b) Testing & Debugging.',
            },
            {
              question: 'MCQ 15. Which of the following is a SAFE practice before installing a mobile app?\n(a) Download .apk files from random pop-up ads   (b) Grant all permissions blindly   (c) Check official store reviews and requested permissions   (d) Disable all OS updates',
              answer: 'Correct Option: (c) Check official store reviews and requested permissions.',
            },
          ],
        },
      ],
    },
  ],
};