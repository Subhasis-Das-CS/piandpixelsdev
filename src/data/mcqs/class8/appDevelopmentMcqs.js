export const c8AppDevelopmentMcqs = {
  id: 'c8-app-development',
  title: 'App Development & MIT App Inventor',
  shortTitle: 'App Development',
  description:
    'Mobile vs desktop apps, app categories & stores, Native vs Web vs Hybrid apps, 5-stage App Development Lifecycle, MIT App Inventor (Designer & Blocks), and app permissions/safety.',
  questions: [
    // =========================================================================
    // SECTION 1: INTRO TO APPS, PLATFORMS & CATEGORIES (Q1–Q7)
    // =========================================================================
    {
      id: 'C8-AD-01',
      number: 1,
      question: 'The word "App" is an abbreviation for which type of software?',
      options: [
        'Apple Program',
        'Application Software',
        'Applied Protocol',
        'Active Process',
      ],
      correctIndex: 1,
      explanation:
        'App is short for Application Software — a specialized computer program built to perform specific user tasks such as messaging, navigation, or learning.',
    },
    {
      id: 'C8-AD-02',
      number: 2,
      question: 'Which two official app stores are used by Android and Apple iOS devices respectively?',
      options: [
        'Microsoft Store and Google Play Store',
        'Google Play Store and Apple App Store',
        'Apple App Store and MIT Store',
        'Google Chrome Store and Play Store',
      ],
      correctIndex: 1,
      explanation:
        'Android devices download verified apps from the Google Play Store, while Apple iOS (iPhone/iPad) devices use the Apple App Store.',
    },
    {
      id: 'C8-AD-03',
      number: 3,
      question: 'What is the full form of the Android installation file extension .apk?',
      options: [
        'Android Program Key',
        'Application Process Kernel',
        'Android Package Kit',
        'Automated Program Kit',
      ],
      correctIndex: 2,
      explanation:
        '.apk stands for Android Package Kit (also referred to as Android Application Package), the file format used to distribute and install Android apps.',
    },
    {
      id: 'C8-AD-04',
      number: 4,
      question: 'An app that is free to download and use for basic features, but charges for extra premium features or in-app purchases, is called:',
      options: [
        'Open Source',
        'Firmware',
        'Freemium',
        'Utilityware',
      ],
      correctIndex: 2,
      explanation:
        'Freemium combines "Free" + "Premium" — users install the core app at no cost and optionally pay to unlock advanced features or remove ads.',
    },
    {
      id: 'C8-AD-05',
      number: 5,
      question: 'How do Mobile Apps primarily differ from Desktop Apps like MS Word or BlueJ?',
      options: [
        'Mobile apps are optimized for touchscreens, smaller displays, and built-in sensors like GPS and camera',
        'Mobile apps can only be written in MS-DOS',
        'Desktop apps cannot run without a touchscreen',
        'Mobile apps never require an operating system',
      ],
      correctIndex: 0,
      explanation:
        'Mobile apps are tailored for compact touch interfaces, battery efficiency, and smartphone hardware sensors (GPS, Camera, Accelerometer).',
    },
    {
      id: 'C8-AD-06',
      number: 6,
      question: 'Apps such as Amazon, Flipkart, and Myntra belong to which category of mobile apps?',
      options: [
        'Navigation & Travel',
        'E-Commerce & Shopping',
        'Utility & Productivity',
        'Educational',
      ],
      correctIndex: 1,
      explanation:
        'E-Commerce apps allow users to browse products, compare prices, and place online orders.',
    },
    {
      id: 'C8-AD-07',
      number: 7,
      question: 'Which pair correctly matches an app category with its real-world examples?',
      options: [
        'Banking & Finance (UPI) → Google Maps, IRCTC',
        'Educational → Khan Academy, Duolingo',
        'Navigation & Travel → WhatsApp, Telegram',
        'Social Networking → Calculator, Calendar',
      ],
      correctIndex: 1,
      explanation:
        'Khan Academy and Duolingo are Educational/E-Learning apps, whereas Google Maps is Navigation, WhatsApp is Social Networking, and Calculator is Utility.',
    },

    // =========================================================================
    // SECTION 2: NATIVE VS WEB VS HYBRID APPS (Q8–Q16)
    // =========================================================================
    {
      id: 'C8-AD-08',
      number: 8,
      question: 'Which type of mobile app is developed specifically for ONE operating system (either Android OR iOS)?',
      options: [
        'Web App',
        'Native App',
        'Browser App',
        'Cloud App',
      ],
      correctIndex: 1,
      explanation:
        'A Native App is built exclusively for a single platform (Android or iOS) using that platform’s native languages and SDKs.',
    },
    {
      id: 'C8-AD-09',
      number: 9,
      question: 'Which type of app runs inside a web browser via a URL and does NOT require downloading or installation from an app store?',
      options: [
        'Native App',
        'Hybrid App',
        'Web App',
        'System App',
      ],
      correctIndex: 2,
      explanation:
        'Web Apps are accessed directly through browsers like Chrome or Safari without occupying local installation storage.',
    },
    {
      id: 'C8-AD-10',
      number: 10,
      question: 'Which type of app wraps web technologies inside a native container so a single codebase can be installed on both Android and iOS?',
      options: [
        'Desktop App',
        'Hybrid App',
        'Firmware App',
        'Command-Line App',
      ],
      correctIndex: 1,
      explanation:
        'Hybrid Apps combine features of both Native and Web apps — written once and packaged to be distributed via both the Play Store and App Store.',
    },
    {
      id: 'C8-AD-11',
      number: 11,
      question: 'Which programming languages are officially used to build Native Android apps?',
      options: [
        'Swift and HTML',
        'Java and Kotlin',
        'CSS and SQL',
        'BASIC and QBASIC',
      ],
      correctIndex: 1,
      explanation:
        'Native Android apps are built using Java or Kotlin, whereas Native Apple iOS apps are built using Swift.',
    },
    {
      id: 'C8-AD-12',
      number: 12,
      question: 'Which programming language is primarily used to develop Native Apple iOS apps?',
      options: [
        'Swift',
        'Kotlin',
        'SQL',
        'HTML only',
      ],
      correctIndex: 0,
      explanation:
        'Apple’s Swift language (alongside Objective-C) is used for Native iOS app development.',
    },
    {
      id: 'C8-AD-13',
      number: 13,
      question: 'Which core technologies are used to build Web Apps that run across any mobile or desktop browser?',
      options: [
        'HTML, CSS, and JavaScript',
        'Kotlin and Swift only',
        'Assembly and Machine Code',
        'MS-DOS and BIOS',
      ],
      correctIndex: 0,
      explanation:
        'Web Apps are built using standard web technologies — HTML (structure), CSS (styling), and JavaScript (interactivity).',
    },
    {
      id: 'C8-AD-14',
      number: 14,
      question: 'Which type of app generally delivers the FASTEST performance and full direct access to device hardware like Camera, GPS, and Contacts?',
      options: [
        'Web App',
        'Native App',
        'Static HTML Page',
        'Email Attachment',
      ],
      correctIndex: 1,
      explanation:
        'Because Native Apps compile directly for the target OS, they achieve the highest speed and unrestricted access to device sensors and hardware.',
    },
    {
      id: 'C8-AD-15',
      number: 15,
      question: 'Which statement about Internet connectivity for Web Apps is TRUE?',
      options: [
        'Web Apps always work completely offline without any Internet connection',
        'Web Apps require an active Internet connection to load and function in the browser',
        'Web Apps only work over Bluetooth',
        'Web Apps automatically convert into .apk files offline',
      ],
      correctIndex: 1,
      explanation:
        'Unlike Native Apps (which support full offline local features), Web Apps depend on an active Internet connection to fetch content from web servers.',
    },
    {
      id: 'C8-AD-16',
      number: 16,
      question: 'Why do many companies choose Hybrid / Cross-Platform frameworks (like Flutter, React Native, or Ionic) over building separate Native apps?',
      options: [
        'They allow maintaining one shared codebase for both Android and iOS, reducing cost and development time',
        'Hybrid apps never need testing',
        'Hybrid apps cannot be listed on the Google Play Store',
        'Hybrid apps eliminate the need for any UI design',
      ],
      correctIndex: 0,
      explanation:
        'Building a single shared codebase for Android and iOS saves time and cost while still allowing installation from official app stores.',
    },

    // =========================================================================
    // SECTION 3: APP LIFECYCLE & MIT APP INVENTOR (Q17–Q26)
    // =========================================================================
    {
      id: 'C8-AD-17',
      number: 17,
      question: 'What is the correct order of the five stages in the App Development Lifecycle?',
      options: [
        'Deployment → Coding → Idea → Testing → Design',
        'Idea & Planning → UI/UX Design → Development → Testing & Debugging → Deployment & Maintenance',
        'Testing → Idea & Planning → Deployment → UI/UX Design → Development',
        'UI/UX Design → Deployment → Testing → Idea & Planning → Development',
      ],
      correctIndex: 1,
      explanation:
        'Apps progress systematically from Idea & Planning → UI/UX Design → Development → Testing & Debugging → Deployment & Maintenance.',
    },
    {
      id: 'C8-AD-18',
      number: 18,
      question: 'Which stage of the App Development Lifecycle focuses on sketching screens, button layouts, color schemes, and easy navigation?',
      options: [
        'UI / UX Design',
        'Deployment',
        'Packaging (.apk)',
        'Hardware Manufacturing',
      ],
      correctIndex: 0,
      explanation:
        'UI (User Interface) / UX (User Experience) Design plans how screens look and how intuitively users navigate through the app.',
    },
    {
      id: 'C8-AD-19',
      number: 19,
      question: 'Which stage of the App Development Lifecycle focuses on running the app on real devices or an emulator to find and fix layout or logic bugs before launch?',
      options: [
        'Idea & Planning',
        'Testing & Debugging',
        'Downloading',
        'Uninstalling',
      ],
      correctIndex: 1,
      explanation:
        'Testing & Debugging verifies that all buttons, calculations, and layouts work without errors before releasing the app publicly.',
    },
    {
      id: 'C8-AD-20',
      number: 20,
      question: 'What is MIT App Inventor?',
      options: [
        'A paid desktop video-editing software',
        'A free, browser-based visual programming platform for building Android apps using drag-and-drop components and puzzle blocks',
        'A command-line operating system similar to MS-DOS',
        'A hardware sensor attached to smartphones',
      ],
      correctIndex: 1,
      explanation:
        'MIT App Inventor lets beginners build working Android apps visually in a browser without writing complex text syntax.',
    },
    {
      id: 'C8-AD-21',
      number: 21,
      question: 'In MIT App Inventor, which workspace is used to drag components (like Buttons, Labels, and TextBoxes) onto the phone screen and adjust their color or font size?',
      options: [
        'Blocks Editor',
        'Designer View',
        'Command Prompt',
        'Compiler Console',
      ],
      correctIndex: 1,
      explanation:
        'Designer View contains the Palette, Viewer (virtual phone screen), Components list, and Properties panel to build the app’s visual interface.',
    },
    {
      id: 'C8-AD-22',
      number: 22,
      question: 'In MIT App Inventor, where do you snap together puzzle-like blocks to control what happens when a user taps a button?',
      options: [
        'Palette Panel',
        'Properties Panel',
        'Blocks Editor',
        'Media Drawer',
      ],
      correctIndex: 2,
      explanation:
        'The Blocks Editor is where you assemble event-driven logic (e.g., "when Button1.Click do → set Label1.Text to \'Welcome!\'").',
    },
    {
      id: 'C8-AD-23',
      number: 23,
      question: 'In MIT App Inventor, the block "when Button1.Click do ..." is an example of which style of programming?',
      options: [
        'Batch Processing',
        'Event-Driven Programming',
        'Machine-Code Assembly',
        'Spreadsheet Referencing',
      ],
      correctIndex: 1,
      explanation:
        'Event-driven programming executes specific code blocks in response to user or system events such as button clicks, screen touches, or timer ticks.',
    },
    {
      id: 'C8-AD-24',
      number: 24,
      question: 'Which of the following is a NON-VISIBLE component in MIT App Inventor?',
      options: [
        'Button',
        'Label',
        'TextToSpeech',
        'TextBox',
      ],
      correctIndex: 2,
      explanation:
        'TextToSpeech (along with Sound, Clock, LocationSensor, and TinyDB) runs in the background and appears below the Viewer as a non-visible component.',
    },
    {
      id: 'C8-AD-25',
      number: 25,
      question: 'Which of the following groups contains ONLY Visible components in MIT App Inventor?',
      options: [
        'Button, Label, Image, TextBox',
        'Clock, Sound, TinyDB, LocationSensor',
        'Button, TextToSpeech, Clock',
        'TinyDB, Label, Sound',
      ],
      correctIndex: 0,
      explanation:
        'Button, Label, Image, TextBox, and CheckBox appear directly on the user’s phone screen and are Visible components.',
    },
    {
      id: 'C8-AD-26',
      number: 26,
      question: 'Which tool allows you to scan a QR code from MIT App Inventor and test your app live on your Android phone over Wi-Fi?',
      options: [
        'BlueJ Runner',
        'MIT AI2 Companion',
        'MS-DOS Shell',
        'Windows Taskbar',
      ],
      correctIndex: 1,
      explanation:
        'MIT AI2 Companion connects your Android device to MIT App Inventor over Wi-Fi via QR code so changes appear live in real time.',
    },

    // =========================================================================
    // SECTION 4: APP PERMISSIONS, PRIVACY & SAFE DOWNLOADING (Q27–Q30)
    // =========================================================================
    {
      id: 'C8-AD-27',
      number: 27,
      question: 'Why does a mobile operating system ask the user for App Permissions before an app accesses the Camera, GPS Location, or Contacts?',
      options: [
        'To slow down the smartphone intentionally',
        'To protect user privacy and let the user control which sensitive hardware or personal data an app can access',
        'To automatically convert a Web App into a Native App',
        'To delete all files stored on the device',
      ],
      correctIndex: 1,
      explanation:
        'App permissions give users explicit control over sensitive personal data and hardware sensors so apps cannot access them secretly.',
    },
    {
      id: 'C8-AD-28',
      number: 28,
      question: 'You download a simple offline Calculator or Flashlight app and it immediately asks for permission to read your Contacts, SMS, and GPS Location. What should you do?',
      options: [
        'Grant all permissions immediately so it runs faster',
        'Deny the unnecessary permissions and avoid/uninstall the suspicious app',
        'Share your banking password with the app',
        'Turn off all OS security updates',
      ],
      correctIndex: 1,
      explanation:
        'A basic Calculator or Flashlight has no legitimate reason to access Contacts, SMS, or GPS—unnecessary permission requests are a major privacy red flag.',
    },
    {
      id: 'C8-AD-29',
      number: 29,
      question: 'Which of the following is the SAFEST practice before installing a new mobile app?',
      options: [
        'Download random .apk files from pop-up ads on unknown websites',
        'Install from official stores (Google Play / Apple App Store) after checking the developer, ratings, reviews, and requested permissions',
        'Grant every permission without reading the prompt',
        'Never update your mobile operating system or apps',
      ],
      correctIndex: 1,
      explanation:
        'Official stores scan apps for malware, and checking the publisher, recent reviews, and requested permissions protects your device and data.',
    },
    {
      id: 'C8-AD-30',
      number: 30,
      question: 'Why is keeping both your mobile apps and mobile Operating System regularly updated important?',
      options: [
        'Updates patch security vulnerabilities, fix crashes, and improve stability',
        'Updates delete all your saved photos to free RAM',
        'Updates disable the touchscreen',
        'Updates convert .apk files into spreadsheet charts',
      ],
      correctIndex: 0,
      explanation:
        'Software updates deliver crucial security patches, bug fixes, and performance improvements during the Maintenance phase of an app’s lifecycle.',
    },
  ],
};