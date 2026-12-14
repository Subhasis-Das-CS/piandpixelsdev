export const aiRoboticsTopic = {
  id: 'c8-ai-robotics',
  title: 'Artificial Intelligence, Robotics & AI Ethics',
  seo: {
    slug: 'icse-class-8-artificial-intelligence-domains-project-cycle-robotics-ethics',
    title: 'Artificial Intelligence, 3 Domains, Project Cycle, Robotics & AI Ethics | ICSE Class 8',
    h1: 'Artificial Intelligence, Robotics & Responsible AI Ethics — ICSE Class 8 Computer Studies',
    description:
      'Complete ICSE Class 8 AI & Robotics guide covering Human vs Machine Intelligence, Narrow vs General AI, the 3 AI Domains (Data, Computer Vision, NLP), 5-Stage AI Project Cycle, Robots (Sensors, Controller, Actuators), AI Ethics & Bias, and 15 solved MCQs.',
    keywords: [
      'ICSE Class 8 Artificial Intelligence',
      'Three domains of AI Data CV NLP',
      'AI Project Cycle 5 stages Class 8',
      'Narrow AI vs General AI',
      'Robotics sensors actuators controller Class 8',
      'AI Ethics data bias privacy',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: WHAT IS AI? HUMAN VS MACHINE INTELLIGENCE & TYPES OF AI
    // =========================================================================
    {
      id: 'c8-ai-intro-types',
      title: '1. What Is Artificial Intelligence? Human vs. Machine Intelligence & Types of AI',
      readTime: '7 min read',
      seo: {
        slug: 'icse-class-8-what-is-artificial-intelligence-narrow-general-super-ai',
        title: 'What Is AI? Narrow, General & Super AI + Expert Systems | Class 8',
        h1: 'Introduction to Artificial Intelligence: Definition, Types & Human vs. AI',
        description:
          'Understand Artificial Intelligence, John McCarthy & the Turing Test, Narrow vs General vs Super AI, and key differences between Human and Machine Intelligence.',
        keywords: ['What is AI Class 8', 'Narrow AI vs General AI', 'Human vs Artificial Intelligence', 'Turing Test'],
      },
      blocks: [
        {
          heading: 'What Is Artificial Intelligence (AI)?',
          paragraphs: [
            'Artificial Intelligence (AI) is the branch of Computer Science that enables machines and software to mimic human-like cognitive abilities — such as learning from data, recognizing patterns, understanding language, solving problems, and making decisions.',
            'The term "Artificial Intelligence" was coined by John McCarthy in 1956. Earlier, Alan Turing proposed the famous Turing Test (1950) to check whether a machine can converse well enough to be indistinguishable from a human.',
          ],
          table: {
            headers: ['Type of AI', 'Capability Level', 'Current Status & Examples'],
            rows: [
              ['1. Narrow AI (Weak AI)', 'Designed to excel at ONE specific task only.', 'Exists today everywhere! Examples: Siri, Google Maps, Chess engines, Face Unlock, Spam Filters.'],
              ['2. General AI (Strong AI / AGI)', 'Can learn, reason, and perform ANY intellectual task a human can.', 'Theoretical / Under research — does not exist yet.'],
              ['3. Super AI (ASI)', 'Hypothetical AI surpassing human intelligence across all fields.', 'Purely theoretical / science fiction at present.'],
            ],
          },
        },
        {
          heading: 'Human Intelligence vs. Artificial Intelligence',
          table: {
            headers: ['Basis', 'Human Intelligence', 'Artificial Intelligence (Machine)'],
            rows: [
              ['Origin', 'Natural, biological brain evolution.', 'Created by humans using algorithms, code, and data.'],
              ['Speed & Endurance', 'Gets tired; slower at massive numeric calculations.', 'Processes millions of records in seconds without fatigue.'],
              ['Creativity & Emotions', 'Possesses genuine emotions, empathy, and original creativity.', 'Has NO true feelings or consciousness — simulates patterns from data.'],
              ['Adaptability', 'Easily applies common sense to completely new situations.', 'Limited to the domain and data it was trained on.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: THREE DOMAINS OF AI & REAL-WORLD APPLICATIONS
    // =========================================================================
    {
      id: 'c8-ai-three-domains',
      title: '2. The Three Domains of AI (Data, Computer Vision & NLP) + Applications',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-three-domains-of-ai-data-computer-vision-nlp',
        title: 'Three Domains of AI: Data, Computer Vision & NLP | ICSE Class 8',
        h1: 'The Three Domains of Artificial Intelligence & Everyday Applications',
        description:
          'Visual diagram and real-world examples of Data Science, Computer Vision (CV), and Natural Language Processing (NLP) across Healthcare, Education, and Smart Homes.',
        keywords: ['Three domains of AI', 'Computer Vision examples Class 8', 'Natural Language Processing NLP examples'],
      },
      blocks: [
        {
          heading: 'Visual Guide to the Three AI Domains',
          paragraphs: [
            'Depending on the type of input data an AI system understands, AI is divided into three core domains: Data (Statistical Data), Computer Vision (CV), and Natural Language Processing (NLP).',
          ],
          diagram: {
            id: 'c8-ai-domains',
            caption: 'The three core domains of AI mapped to their inputs and real-world applications',
          },
        },
        {
          heading: 'Real-World Applications of AI Across Industries',
          table: {
            headers: ['Sector', 'How AI Helps Today'],
            rows: [
              ['Healthcare', 'Detects diseases early from X-rays/MRIs (Computer Vision) and assists doctors in drug discovery.'],
              ['Education', 'Personalized learning apps, automated quiz grading, and interactive doubt-solving tutors.'],
              ['Smart Homes & Daily Life', 'Voice assistants (Alexa/Google Assistant), smart thermostats, and email spam detection.'],
              ['Transportation', 'Live traffic routing in Google Maps and obstacle detection in self-driving vehicles.'],
              ['Environment & Agriculture', 'Drone cameras detect crop pests early and AI forecasts extreme weather events.'],
              ['AR & VR', 'Augmented Reality (AR) overlays digital objects onto the real world (e.g., camera filters); Virtual Reality (VR) creates a fully immersive 3D digital world.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: AI PROJECT CYCLE & RULE-BASED VS LEARNING-BASED AI
    // =========================================================================
    {
      id: 'c8-ai-project-cycle',
      title: '3. The 5-Stage AI Project Cycle & How Machines Learn',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-ai-project-cycle-rule-based-vs-learning-based',
        title: '5-Stage AI Project Cycle & Rule-Based vs Learning-Based AI | Class 8',
        h1: 'How AI Systems Are Built: The 5-Stage AI Project Cycle',
        description:
          'Learn the 5 stages of the AI Project Cycle (Problem Scoping, Data Acquisition, Data Exploration, Modelling, Evaluation) and how Rule-Based systems differ from Machine Learning.',
        keywords: ['AI Project Cycle 5 stages', 'Training data vs Testing data', 'Rule based vs Learning based AI'],
      },
      blocks: [
        {
          heading: 'The 5-Stage AI Project Cycle',
          diagram: {
            id: 'c8-ai-cycle-robot',
            caption: 'The 5-stage AI Project Cycle (top) and the Sense → Think → Act architecture of a robot (bottom)',
          },
          steps: [
            'Problem Scoping: Clearly identify the problem to solve, who is affected, and the goal of the AI project.',
            'Data Acquisition: Collect accurate, relevant, and reliable data from surveys, sensors, or trusted datasets.',
            'Data Exploration: Clean and visualize the collected data using charts/graphs to spot trends and missing values.',
            'Modelling (Training): Feed Training Data into an AI algorithm so the model learns underlying patterns.',
            'Evaluation (Testing): Test the trained model on unseen Testing Data to measure its accuracy and fix mistakes.',
          ],
        },
        {
          heading: 'Rule-Based AI vs. Learning-Based AI (Machine Learning)',
          table: {
            headers: ['Feature', 'Rule-Based Approach (Expert System)', 'Learning-Based Approach (Machine Learning)'],
            rows: [
              ['How It Works', 'Human programmer writes explicit fixed if-else rules.', 'Machine learns patterns automatically from large training datasets.'],
              ['Adaptability', 'Static — cannot handle new cases unless a human updates the rules.', 'Dynamic — improves its accuracy as more data is provided.'],
              ['Example', 'A simple FAQ bot matching fixed keywords.', 'A photo app learning to recognize cats, dogs, or handwriting from thousands of labeled images.'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Training Data vs. Testing Data',
            text: '• Training Data is the dataset used to TEACH the AI model (like practicing textbook chapters).\n• Testing Data is fresh, unseen data used to EVALUATE how well the AI performs (like the final school exam!).',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: ROBOTICS & AI ETHICS (BIAS, PRIVACY & RESPONSIBLE AI)
    // =========================================================================
    {
      id: 'c8-robotics-ai-ethics',
      title: '4. Robotics (Sensors, Controller, Actuators) & Responsible AI Ethics',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-robotics-sensors-actuators-and-ai-ethics-bias',
        title: 'Robotics Basics & AI Ethics (Data Bias, Privacy, Deepfakes) | ICSE Class 8',
        h1: 'Robotics Fundamentals & AI Ethics: Fairness, Privacy & Responsible Use',
        description:
          'Understand what makes a robot different from an ordinary machine, its 3 core parts (Sensors, Controller, Actuators), and key AI ethical concerns like AI Bias, Privacy, and Deepfakes.',
        keywords: ['Sensors vs Actuators robot', 'Robot vs automatic machine', 'AI Bias and Privacy Class 8', 'Responsible AI'],
      },
      blocks: [
        {
          heading: 'What Is a Robot? Three Essential Components',
          paragraphs: [
            'A Robot is a programmable electro-mechanical machine capable of sensing its environment, processing information, and performing physical actions automatically. Unlike a basic automatic machine (like a toaster or washing machine that follows one rigid timer), an AI-powered robot adapts its actions based on real-time sensor feedback.',
          ],
          bullets: [
            'Sensors (Input — Sense): Detect light, distance, sound, heat, or touch from the surroundings (e.g., Ultrasonic sensor, Camera, Infrared sensor).',
            'Controller (Processing — Think): The microprocessor/computer "brain" that runs the program or AI model to decide what to do.',
            'Actuators (Output — Act): Mechanical parts such as electric motors, wheels, robotic arms, and grippers that perform physical movement.',
          ],
        },
        {
          heading: 'AI Ethics: Using AI Fairly and Responsibly',
          paragraphs: [
            'AI Ethics is the set of moral principles and guidelines ensuring that AI systems are designed and used safely, fairly, and without harming people.',
          ],
          table: {
            headers: ['Ethical Concern', 'What It Means', 'How to Address It'],
            rows: [
              ['AI Bias & Fairness', 'If training data is unbalanced or prejudiced, the AI makes unfair decisions (e.g., failing to recognize certain accents or groups).', 'Train models on diverse, balanced, and unbiased datasets.'],
              ['Data Privacy', 'AI systems collect huge amounts of personal data (photos, voice, location) that could be misused.', 'Ask for user consent, anonymize personal details, and secure stored data.'],
              ['Misinformation & Deepfakes', 'AI can generate fake images, audio, or videos that look real and mislead people.', 'Verify sources critically and watermark AI-generated media.'],
              ['Job Displacement', 'Automation may replace repetitive manual jobs.', 'Focus on reskilling people and using AI as an assistant rather than a replacement.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: COMPLETE PRACTICE BANK (SOLVED SAQs & 15 EXAM MCQs)
    // =========================================================================
    {
      id: 'c8-ai-practice-bank',
      title: '5. Complete Practice Bank (Solved SAQs & 15 Exam MCQs)',
      readTime: '12 min read',
      seo: {
        slug: 'icse-class-8-ai-robotics-mcqs-saqs-solved',
        title: 'ICSE Class 8 AI & Robotics Solved SAQs & 15 MCQs | Pi & Pixels',
        h1: 'Artificial Intelligence & Robotics — Solved SAQs & 15 Exam MCQs (Class 8)',
        description:
          'Practice Short Answer Questions and 15 solved MCQs on AI domains, Narrow vs General AI, AI Project Cycle, Robotics, and AI Ethics for ICSE Class 8.',
        keywords: ['AI MCQs Class 8 ICSE', 'Robotics questions Class 8', 'AI Ethics MCQs'],
      },
      blocks: [
        {
          heading: 'Part A: Solved Short Answer Questions',
          qa: [
            {
              question: 'SAQ 1. Define Artificial Intelligence. Name the three core domains of AI with one example of each.',
              answer: 'Artificial Intelligence (AI) is the simulation of human-like intelligence (learning, reasoning, perception) in machines.\n• Data (Statistical AI): Weather prediction / YouTube recommendations\n• Computer Vision (CV): Smartphone Face Unlock / medical X-ray analysis\n• Natural Language Processing (NLP): Voice assistants (Siri, Alexa) / Google Translate',
            },
            {
              question: 'SAQ 2. Differentiate between Narrow AI and General AI.',
              answer: '• Narrow AI (Weak AI) is built to perform ONE specific task well (e.g., playing chess, filtering spam) and is the only type of AI that exists today.\n• General AI (Strong AI) is a theoretical AI capable of performing any intellectual task a human can across multiple domains.',
            },
            {
              question: 'SAQ 3. List the five stages of the AI Project Cycle in the correct order.',
              answer: '1. Problem Scoping → 2. Data Acquisition → 3. Data Exploration → 4. Modelling (Training) → 5. Evaluation (Testing).',
            },
            {
              question: 'SAQ 4. Explain the role of Sensors, Controller, and Actuators in a robot.',
              answer: '• Sensors act as input devices that detect environmental information (distance, light, heat).\n• Controller acts as the brain (processor) that interprets sensor data and makes decisions.\n• Actuators (motors, wheels, arms) carry out physical actions based on the controller’s commands.',
            },
            {
              question: 'SAQ 5. What is AI Bias? How can developers reduce it?',
              answer: 'AI Bias occurs when an AI system produces unfair or skewed results because it was trained on incomplete, unbalanced, or prejudiced data. Developers reduce it by using diverse, representative training datasets and testing fairness across all groups.',
            },
          ],
        },
        {
          heading: 'Part B: 15 Exam-Style MCQs',
          qa: [
            {
              question: 'MCQ 1. Who coined the term "Artificial Intelligence" in 1956?\n(a) Alan Turing   (b) John McCarthy   (c) Guido van Rossum   (d) Charles Babbage',
              answer: 'Correct Option: (b) John McCarthy.',
            },
            {
              question: 'MCQ 2. Which test was proposed by Alan Turing to evaluate whether a machine exhibits human-like conversation?\n(a) Logic Test   (b) Turing Test   (c) Vision Test   (d) Compiler Test',
              answer: 'Correct Option: (b) Turing Test.',
            },
            {
              question: 'MCQ 3. Voice assistants like Siri and Alexa, as well as chess-playing programs, are examples of:\n(a) Narrow AI (Weak AI)   (b) General AI   (c) Super AI   (d) Human Intelligence',
              answer: 'Correct Option: (a) Narrow AI (Weak AI).',
            },
            {
              question: 'MCQ 4. Which AI domain enables a smartphone to unlock using facial recognition?\n(a) NLP   (b) Computer Vision (CV)   (c) Spreadsheets   (d) Cloud Storage',
              answer: 'Correct Option: (b) Computer Vision (CV).',
            },
            {
              question: 'MCQ 5. Google Translate, chatbots, and email spam filters primarily belong to which AI domain?\n(a) Computer Vision   (b) Natural Language Processing (NLP)   (c) Robotics Hardware   (d) Bus Topology',
              answer: 'Correct Option: (b) Natural Language Processing (NLP).',
            },
            {
              question: 'MCQ 6. Which is the FIRST stage of the 5-stage AI Project Cycle?\n(a) Modelling   (b) Evaluation   (c) Problem Scoping   (d) Data Exploration',
              answer: 'Correct Option: (c) Problem Scoping.',
            },
            {
              question: 'MCQ 7. Collecting reliable, relevant datasets for an AI project takes place during:\n(a) Data Acquisition   (b) Evaluation   (c) Deployment   (d) Debugging',
              answer: 'Correct Option: (a) Data Acquisition.',
            },
            {
              question: 'MCQ 8. Which dataset is used to check the accuracy of a trained AI model on unseen examples?\n(a) Training Data   (b) Testing Data   (c) Deleted Data   (d) Biased Data',
              answer: 'Correct Option: (b) Testing Data.',
            },
            {
              question: 'MCQ 9. Which part of a robot acts like its "muscles" to produce physical movement (motors, wheels, arms)?\n(a) Sensors   (b) Actuators   (c) Compiler   (d) Firewall',
              answer: 'Correct Option: (b) Actuators.',
            },
            {
              question: 'MCQ 10. Which part of a robot detects obstacles, light, or temperature from its surroundings?\n(a) Actuators   (b) Sensors   (c) Battery   (d) Display',
              answer: 'Correct Option: (b) Sensors.',
            },
            {
              question: 'MCQ 11. An AI system that follows fixed if-else rules written manually by humans is called:\n(a) Learning-based AI   (b) Rule-based AI   (c) Super AI   (d) Unsupervised AI',
              answer: 'Correct Option: (b) Rule-based AI.',
            },
            {
              question: 'MCQ 12. When an AI model gives unfair results due to unbalanced training data, it is called:\n(a) AI Accuracy   (b) AI Bias   (c) AI Compression   (d) AI Debugging',
              answer: 'Correct Option: (b) AI Bias.',
            },
            {
              question: 'MCQ 13. Realistic fake videos or audio clips generated using AI are commonly known as:\n(a) Cookies   (b) Deepfakes   (c) Flowcharts   (d) Hyperlinks',
              answer: 'Correct Option: (b) Deepfakes.',
            },
            {
              question: 'MCQ 14. Which technology overlays digital objects onto the real world seen through a phone camera?\n(a) Augmented Reality (AR)   (b) LAN   (c) Compiler   (d) Database',
              answer: 'Correct Option: (a) Augmented Reality (AR).',
            },
            {
              question: 'MCQ 15. Which of the following is a core principle of Responsible AI Ethics?\n(a) Collecting private data secretly   (b) Ensuring fairness, transparency, and user privacy   (c) Ignoring biased outputs   (d) Replacing all human oversight',
              answer: 'Correct Option: (b) Ensuring fairness, transparency, and user privacy.',
            },
          ],
        },
      ],
    },
  ],
};