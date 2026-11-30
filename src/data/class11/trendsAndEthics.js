export const trendsAndEthicsTopic = {
  id: 'c11-trends-ethics',
  title: 'Trends in Computing & Ethical Issues',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: AI & MACHINE LEARNING PARADIGMS
    // =========================================================================
    {
      id: 'c11-trends-ai-ml',
      title: '1. Artificial Intelligence (AI) & Machine Learning (Supervised, Unsupervised, RL)',
      readTime: '10 min read',
      blocks: [
        {
          heading: '1.1 Artificial Intelligence (AI)',
          paragraphs: [
            'Artificial Intelligence (AI) is the branch of computer science focused on building machines and software capable of performing tasks that normally require human intelligence — including reasoning, learning from experience, recognizing speech or images, understanding natural language, and making decisions.',
            'Modern AI systems power everyday applications such as voice assistants, medical scan diagnostics, email spam filters, fraud detection in banking, autonomous vehicles, and personalized content recommendations.',
          ],
          codeTitle: 'Relationship Hierarchy: AI ⊃ Machine Learning ⊃ Deep Learning (ANN)',
          code: `+-----------------------------------------------------------------+
|  Artificial Intelligence (AI)                                   |
|  Any technique enabling machines to mimic human intelligence    |
|  +-----------------------------------------------------------+  |
|  |  Machine Learning (ML)                                    |  |
|  |  Systems that learn patterns directly from data           |  |
|  |  +-----------------------------------------------------+  |  |
|  |  |  Deep Learning (ANN / DNN / CNN / RNN)              |  |  |
|  |  |  Multi-layer neural networks learning complex traits|  |  |
|  |  +-----------------------------------------------------+  |  |
|  +-----------------------------------------------------------+  |
+-----------------------------------------------------------------+`,
        },
        {
          heading: '1.2 Machine Learning (ML) and Its Three Paradigms',
          paragraphs: [
            'Machine Learning (ML) is a core subset of AI. Instead of a programmer writing explicit step-by-step rules for every possible situation, an ML system learns patterns directly from data and improves its performance over time.',
            'Machine learning is grouped into three major paradigms based on how the model receives feedback during training:',
          ],
          steps: [
            'Supervised Learning: The algorithm is trained on a labeled dataset, where every input example is paired with the correct output answer (acting like a teacher). It learns an input-to-output mapping to predict answers on unseen data. Covers Classification (discrete categories, e.g., spam vs not spam) and Regression (continuous numbers, e.g., house prices or exam scores).',
            'Unsupervised Learning: The algorithm receives unlabeled raw data with no predefined answers. Its goal is to discover hidden structures, similarities, or patterns on its own. Common tasks include Clustering (grouping similar customers by shopping habits) and Association (finding items frequently bought together).',
            'Reinforcement Learning (RL): An agent learns by interacting with an environment through trial and error. When the agent takes an action, the environment responds with a new state and a numerical reward (for good actions) or penalty (for mistakes). Over many trials, the agent learns a policy (strategy) maximizing cumulative reward — widely used in robotics, autonomous driving, and Chess/Go AI.',
          ],
          codeTitle: 'Figure 1: Data & Feedback Flow in All Three ML Paradigms',
          code: `1. Supervised Learning
   [ Labeled Data (Input + Answer) ] ---> [ ML Model ] ---> [ Predictions (Class / Value) ]

2. Unsupervised Learning
   [ Unlabeled Data (Raw Inputs)   ] ---> [ ML Model ] ---> [ Hidden Patterns (Clusters / Groups) ]

3. Reinforcement Learning
   +---------+  ------ Action ------>  +-------------+
   |  Agent  |                         | Environment |
   +---------+  <-- Reward/Penalty --  +-------------+
                    + New State`,
        },
        {
          heading: 'Master Comparison: Supervised vs Unsupervised vs Reinforcement Learning',
          table: {
            headers: ['Feature', 'Supervised Learning', 'Unsupervised Learning', 'Reinforcement Learning'],
            rows: [
              ['Training Data', 'Labeled input–output pairs', 'Unlabeled raw data', 'No static dataset; generated dynamically via interaction'],
              ['Primary Goal', 'Predict outcomes accurately', 'Discover hidden groupings or patterns', 'Learn optimal actions (policy) to maximize cumulative reward'],
              ['Feedback', 'Direct error comparison against known labels', 'No external feedback', 'Delayed rewards or penalties from the environment'],
              ['Key Tasks / Examples', 'Classification & Regression: spam detection, house price prediction, medical diagnosis', 'Clustering & Association: customer segmentation, anomaly detection, topic grouping', 'Chess/Go AI, robotic arm control, self-driving navigation'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: ARTIFICIAL NEURAL NETWORKS (ANN) & DEEP LEARNING FAMILIES
    // =========================================================================
    {
      id: 'c11-trends-ann-deep-learning',
      title: '2. Artificial Neural Networks (ANN) & Deep Learning Families (DNN, CNN, RNN)',
      readTime: '11 min read',
      blocks: [
        {
          heading: '1.3 Artificial Neural Networks (ANN)',
          paragraphs: [
            'An Artificial Neural Network (ANN) is a machine learning model loosely inspired by the network of biological neurons in the human brain. Just as biological neurons receive electrical signals and fire when a threshold is reached, an ANN consists of interconnected processing units called artificial neurons (nodes) arranged in layers.',
            'How a Single Artificial Neuron Works: Each neuron receives one or more numerical inputs. Every connection carries a weight representing the importance of that input. The neuron combines its weighted inputs, adds a bias to shift its activation threshold, and passes the combined signal through an activation function to decide its output.',
          ],
          diagram: {
            id: 'ann-architecture',
            caption:
              'Figure 2: Architecture of a Three-Layer Artificial Neural Network (Input Layer, Hidden Layer with Weights, Bias & Activation, Output Layer, Forward Propagation, and Backpropagation)',
          },
        },
        {
          heading: 'Layers & How an ANN Learns (Forward Propagation & Backpropagation)',
          bullets: [
            'Input Layer: Receives raw numerical features (such as pixel intensities or sensor readings) and passes them into the network.',
            'Hidden Layer(s): Perform intermediate weighted computations between the input and output layers to extract meaningful, increasingly abstract patterns.',
            'Output Layer: Produces the final prediction (such as a class label or numerical estimate).',
            'Weights & Bias: Weights control how strongly each input influences a neuron, while bias shifts the threshold at which the neuron activates.',
            'Activation Function: Determines whether and how strongly a neuron should fire based on its combined input signal.',
            'Forward Propagation: Input data flows forward layer-by-layer from the Input Layer through the Hidden Layer(s) to the Output Layer to produce a prediction.',
            'Backpropagation: The network compares its prediction against the known correct answer to measure the error, then works backward through the layers adjusting weights slightly so future predictions become more accurate.',
          ],
        },
        {
          heading: '1.4 Specialized Neural Network Families: DNN, CNN, and RNN',
          paragraphs: [
            'A basic ANN with one hidden layer is only the starting point. As computing power and datasets expanded, three major specialized architectures emerged to power modern Deep Learning:',
          ],
          codeTitle: 'Figure 3: Specialized Deep Learning Architectures',
          code: `1. DNN (Deep Neural Network)       : Input -> [Hidden 1] -> [Hidden 2] -> ... -> [Hidden k] -> Output
2. CNN (Convolutional Neural Net)  : Image -> [Conv Filters + Pooling] -> [Dense] -> Class Label
3. RNN (Recurrent Neural Network)  : Seq Input (t) -> [RNN Cell + Memory State Loop] -> Output (t)`,
          table: {
            headers: ['Architecture', 'Full Form', 'Primary Data Type', 'How It Works & Key Applications'],
            rows: [
              [
                'DNN',
                'Deep Neural Network',
                'Tabular / structured numerical datasets',
                'Stacks many hidden layers ("deep") between input and output to learn complex, multi-level patterns from massive datasets.',
              ],
              [
                'CNN',
                'Convolutional Neural Network',
                'Images & video (spatial data)',
                'Slides small learnable filters across an image to detect edges, textures, shapes, and whole objects. Powers facial recognition, medical X-ray analysis, and self-driving vision.',
              ],
              [
                'RNN',
                'Recurrent Neural Network',
                'Sequential & time-series data (text, audio, stock prices)',
                'Contains a feedback loop passing information from the previous time step into the current step (short-term memory). Used in speech recognition, language translation, and predictive text.',
              ],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: IOT, VIRTUAL REALITY (VR), AUGMENTED REALITY (AR) & IMPACT
    // =========================================================================
    {
      id: 'c11-trends-iot-vr-ar',
      title: '3. Internet of Things (IoT), Virtual Reality (VR), Augmented Reality (AR) & Societal Impact',
      readTime: '9 min read',
      blocks: [
        {
          heading: '1.5 Internet of Things (IoT)',
          paragraphs: [
            'The Internet of Things (IoT) refers to a vast network of physical objects ("things") embedded with sensors, microcontrollers, software, and network connectivity that enables them to collect, exchange, and act upon data over the internet without constant human intervention.',
          ],
          codeTitle: 'Figure 4: Four-Stage Architecture of an IoT System',
          code: `[ 1. Sensors ]         --->  [ 2. Connectivity ]    --->  [ 3. Processing ]     --->  [ 4. Action / UI ]
Collect temperature,         Wi-Fi, Bluetooth, 5G,        Cloud analytics &           Phone alerts or
motion, heart rate           IoT Gateways                 decision rules              smart actuators`,
          bullets: [
            'Smart Homes: Automated thermostats, smart lighting, and connected security cameras.',
            'Wearable Healthcare Monitors: Smartwatches continuously tracking pulse, ECG, and blood oxygen levels.',
            'Smart Agriculture: Soil-moisture sensors automatically triggering drip irrigation pumps.',
            'Smart Cities: Adaptive traffic light management, smart street lamps, and intelligent waste monitoring.',
          ],
        },
        {
          heading: '1.6 Virtual Reality (VR) and Augmented Reality (AR)',
          paragraphs: [
            'Virtual Reality (VR) creates a completely simulated, three-dimensional digital environment that shuts out the physical world. Using a head-mounted display (VR headset) and motion controllers, the user feels physically present inside a computer-generated space.',
            'Augmented Reality (AR) enhances the real physical environment by overlaying digital content — such as 3D models, navigation directions, or informational labels — onto a live view of the real world through a smartphone camera or transparent smart glasses.',
          ],
          codeTitle: 'Figure 5: The Reality–Virtuality Continuum',
          code: `[ Real World ]  ------------->  [ Augmented Reality (AR) ]  ------------->  [ Virtual Reality (VR) ]
 100% Physical                   Real world + Digital layers                 100% Digital immersion
 No digital overlay              (Smartphones, AR glasses)                   (Dedicated VR Headsets)`,
          table: {
            headers: ['Basis of Comparison', 'Virtual Reality (VR)', 'Augmented Reality (AR)'],
            rows: [
              ['Environment', 'Replaces the real world completely with a simulated 3D space.', 'Keeps the real world visible and overlays digital elements on top.'],
              ['Hardware Needed', 'Dedicated VR headset and motion controllers.', 'Standard smartphone, tablet, or transparent AR smart glasses.'],
              ['Practical Uses', 'Flight simulators, surgical training, immersive gaming, virtual tours.', 'Navigation overlays, furniture preview apps, interactive 3D textbooks.'],
            ],
          },
        },
        {
          heading: '1.7 Societal Impact of Emerging Technologies',
          table: {
            headers: ['Positive Impacts', 'Societal & Ethical Challenges'],
            rows: [
              ['Automates dangerous, hazardous, or repetitive tasks.', 'Workforce displacement requiring continuous reskilling and education.'],
              ['Improves early disease detection and medical diagnostics.', 'Algorithmic bias when AI models are trained on skewed or unfair datasets.'],
              ['Enhances remote education and immersive skill training (VR/AR).', 'Widening of the Digital Divide between high-access and underserved communities.'],
              ['Increases energy efficiency in smart grids, homes, and cities (IoT).', 'Heightened surveillance and data-privacy risks from always-connected sensors.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: CYBER SECURITY, PRIVACY, NETIQUETTE, SPAM & PHISHING
    // =========================================================================
    {
      id: 'c11-ethics-security-phishing',
      title: '4. Cyber Security (CIA Triad), Digital Privacy, Netiquette, Spam & Phishing',
      readTime: '9 min read',
      blocks: [
        {
          heading: '2.1 Cyber Security & The CIA Triad',
          paragraphs: [
            'Cyber Security is the practice of protecting computers, servers, mobile devices, networks, and data from unauthorized access, theft, damage, or digital disruption. All security engineering rests on three core principles called the CIA Triad:',
          ],
          table: {
            headers: ['Pillar', 'Core Principle', 'How It Is Enforced'],
            rows: [
              ['Confidentiality', 'Sensitive information is accessible ONLY to authorized individuals.', 'Strong passwords, encryption, Two-Factor Authentication (2FA), access controls.'],
              ['Integrity', 'Data remains accurate, complete, and unaltered by unauthorized parties.', 'Checksums, digital signatures, file permissions, version control.'],
              ['Availability', 'Systems and data remain reliable and accessible whenever authorized users need them.', 'Encrypted backups, firewalls, timely OS/antivirus updates, redundancy.'],
            ],
          },
          bullets: [
            'Essential Everyday Safeguards: Use strong unique passwords, enable 2FA, keep OS and antivirus updated, use firewalls, and maintain regular encrypted backups.',
          ],
        },
        {
          heading: '2.2 Digital Privacy & 2.3 Netiquette',
          paragraphs: [
            'Digital Privacy is an individual’s right to control how their personal information (identity details, location history, browsing habits, financial records) is collected, stored, and shared online. Websites and apps track users via cookies, device fingerprinting, and third-party trackers — responsible digital citizens review app permissions, limit oversharing on social media, and support data-protection laws mandating informed consent.',
            'Netiquette (Network + Etiquette) is the accepted code of polite, respectful, and responsible online communication:',
          ],
          bullets: [
            'Respect Others: Show the same courtesy online as face-to-face; never engage in cyberbullying, trolling, or hate speech.',
            'Mind Your Tone: Avoid typing entire messages in ALL CAPS (widely interpreted as shouting).',
            'Respect Privacy & Credit: Never share someone else’s photos, messages, or personal data without consent, and always credit original authors.',
            'Verify Before Sharing: Fact-check news and forwards before sharing to prevent spreading misinformation or hoaxes.',
          ],
        },
        {
          heading: '2.4 Spam vs 2.5 Phishing (Social Engineering)',
          paragraphs: [
            'Spam is unsolicited, irrelevant, or repetitive bulk messaging sent electronically (email, SMS, messaging apps), typically for commercial advertising or scams. Beyond cluttering inboxes and consuming network bandwidth, spam can carry malicious links or attachments.',
            'Phishing is a targeted social engineering (psychological manipulation) cyberattack where attackers impersonate trusted organizations — banks, schools, or delivery services — via fraudulent emails, SMS, or phone calls to trick victims into revealing passwords, card numbers, or OTPs, or downloading malware.',
          ],
          codeTitle: 'Figure 6: Four-Step Lifecycle of a Phishing Attack',
          code: `[ 1. Fake Lure ]    --->  [ 2. Urgent Hook ]      --->  [ 3. Fake Website ]     --->  [ 4. Data Theft ]
Attacker mimics a         Email/SMS warns:              Victim clicks link &          Attacker hijacks
trusted bank/site         "Verify now or locked!"       enters password / OTP         account or funds`,
          bullets: [
            'How to Reduce Spam: Enable email spam filters, avoid posting personal email addresses publicly, and never reply to or click links inside suspicious bulk emails.',
            'Five Common Phishing Red Flags: (1) Artificial urgency ("Account suspended in 1 hour"), (2) Misspelled or mismatched URLs/sender addresses, (3) Generic greetings ("Dear Customer"), (4) Unexpected file attachments, and (5) Any request asking for your password, PIN, or OTP.',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: IPR, FREE SOFTWARE FOUNDATION (FSF) & GPL VS BSD
    // =========================================================================
    {
      id: 'c11-ethics-ipr-fsf-licenses',
      title: '5. Intellectual Property Rights (IPR), Free Software Foundation (FSF) & GPL vs BSD',
      readTime: '10 min read',
      blocks: [
        {
          heading: '3.1 Intellectual Property Rights (IPR) & 3.2 Software as Intellectual Property',
          paragraphs: [
            'Intellectual Property (IP) refers to intangible creations of the human mind — inventions, literary works, designs, logos, music, and computer programs. Intellectual Property Rights (IPR) grant creators exclusive legal rights to control, distribute, and benefit financially from their creations for a specified period. Unauthorized copying, plagiarism, or distribution of protected software (software piracy) is IPR infringement and punishable by law.',
          ],
          table: {
            headers: ['Legal Mechanism', 'What It Protects in Software', 'Purpose'],
            rows: [
              ['Copyright (©)', 'Specific expression of software: source code, compiled object code, user manuals, and graphical user interface (GUI).', 'Prevents unauthorized copying or redistribution and protects creator compensation.'],
              ['Patent', 'Novel, inventive, and useful technical processes or methods implemented through software (subject to national patent laws).', 'Prevents others from making, using, or selling the patented invention without permission.'],
              ['Trademark (™ / ®)', 'Distinctive brand names, logos, and icons identifying the software product.', 'Protects marketplace brand identity and prevents consumer confusion.'],
            ],
          },
        },
        {
          heading: '3.3 Free Software Foundation (FSF) & Open Source Software (OSS)',
          paragraphs: [
            'The Free Software Foundation (FSF), founded by Richard Stallman, promotes software that respects users’ liberty. Here, "free" means freedom ("free speech"), NOT necessarily zero price ("free beer"). The FSF defines Free Software through Four Essential Freedoms (numbered 0 through 3):',
          ],
          steps: [
            'Freedom 0: The freedom to run the program as you wish, for any purpose.',
            'Freedom 1: The freedom to study how the program works and change it so it computes as you wish (access to source code is a mandatory precondition).',
            'Freedom 2: The freedom to redistribute copies so you can help others.',
            'Freedom 3: The freedom to distribute copies of your modified versions to others (giving the whole community a chance to benefit from your changes).',
          ],
          callout: {
            type: 'tip',
            title: 'Key ISC Distinction: Free Software vs Open Source Software (OSS)',
            text: 'Both Free Software and Open Source Software make source code publicly available to inspect, modify, and share. The difference is primarily philosophical: the Free Software movement (FSF) frames software freedom as an ETHICAL and SOCIAL RIGHT of users, whereas the Open Source movement emphasizes the PRACTICAL ENGINEERING BENEFITS of open collaboration (higher code quality, faster bug fixes, stronger security, and rapid innovation).',
          },
        },
        {
          heading: '3.4 Open-Source Licenses: GNU GPL vs BSD License (High-Frequency ISC Comparison)',
          paragraphs: [
            'Open-source software is governed by legal licenses specifying how others may use, modify, and redistribute the code. The ISC Class 11 syllabus specifically highlights comparing the copyleft GNU GPL with the permissive BSD License:',
          ],
          table: {
            headers: ['Feature', 'GNU General Public License (GPL)', 'BSD (Berkeley Software Distribution) License'],
            rows: [
              ['License Category', 'Copyleft (protective / reciprocal) license.', 'Permissive license with minimal restrictions.'],
              ['Derivative Works', 'Any modified version that is distributed MUST also be released under the GPL with its source code open.', 'Modified versions MAY be released under a different license — including closed-source proprietary software.'],
              ['Core Requirement', 'Preserve all four user freedoms and share source code of any distributed modifications.', 'Retain the original copyright notice and disclaimer of warranty.'],
              ['Primary Goal', 'Ensure the software and all its descendants remain permanently free for users.', 'Encourage maximum adoption across both open-source and commercial projects.'],
              ['Classic Examples', 'Linux Kernel, GCC Compiler, GIMP, WordPress.', 'FreeBSD OS, PostgreSQL, Nginx, OpenSSH.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE PRACTICE BANK (ALL 7 REVISION QS + 20 ISC MCQS)
    // =========================================================================
    {
      id: 'c11-trends-practice-bank',
      title: '6. Complete Practice Bank (All 7 Revision Qs Solved + 20 ISC Board MCQs)',
      readTime: '18 min read',
      blocks: [
        {
          heading: 'Part A: All 7 Quick Revision Questions From Study Material (Model ISC Answers)',
          qa: [
            {
              question: 'Q1. Differentiate between Supervised, Unsupervised, and Reinforcement Learning with one real-world example of each.',
              answer: '• Supervised Learning trains on labeled input–output pairs with direct label feedback to predict outcomes (e.g., email spam detection or house price prediction).\n• Unsupervised Learning works on unlabeled raw data with no external feedback to discover hidden groupings or patterns (e.g., customer segmentation or anomaly detection).\n• Reinforcement Learning trains an agent through trial-and-error interaction with an environment using rewards and penalties to learn an optimal policy (e.g., Chess/Go AI or robotic arm control).',
            },
            {
              question: 'Q2. Draw a neat labeled diagram of an Artificial Neural Network and explain the role of weights, bias, and the activation function.',
              answer: 'Refer to the three-layer ANN diagram in Subtopic 2 (Input Layer → Hidden Layer → Output Layer).\n• Weights: Numerical values assigned to connections that represent the relative importance or strength of each input.\n• Bias: An extra adjustable value added to a neuron’s combined inputs to shift its firing threshold.\n• Activation Function: Processes the combined weighted inputs and bias to decide whether and how strongly the neuron should fire to produce its output.',
            },
            {
              question: 'Q3. Briefly state the primary data type and one application for each of the following: DNN, CNN, and RNN.',
              answer: '• DNN (Deep Neural Network): Tabular / structured numerical datasets — e.g., credit risk scoring or fraud prediction.\n• CNN (Convolutional Neural Network): Images and video (spatial data) — e.g., facial recognition, medical X-ray analysis, or self-driving computer vision.\n• RNN (Recurrent Neural Network): Sequential / time-series data where order matters (text, speech, stock prices) — e.g., speech recognition, language translation, or predictive text.',
            },
            {
              question: 'Q4. Distinguish between Virtual Reality (VR) and Augmented Reality (AR).',
              answer: '1) Environment: VR completely replaces the physical world with a simulated 3D digital space, whereas AR keeps the real world visible and overlays digital objects/info on top.\n2) Hardware: VR requires a dedicated head-mounted display (VR headset) and controllers, whereas AR runs on standard smartphones, tablets, or transparent AR glasses.\n3) Examples: VR → flight simulators, surgical training; AR → live navigation overlays, furniture preview apps.',
            },
            {
              question: 'Q5. Explain the difference between Spam and Phishing. List three red flags that help identify a phishing message.',
              answer: 'Difference: Spam consists of unsolicited bulk messages sent mainly for unwanted advertising/promotions (wasting inbox space and bandwidth), whereas Phishing is a deceptive social-engineering attack impersonating a trusted organization to steal credentials, OTPs, or money.\nThree Phishing Red Flags: (1) Artificial urgency/threats ("Account locked in 1 hour"), (2) Misspelled or mismatched sender addresses/URLs, and (3) Requests asking directly for passwords, PINs, or OTPs.',
            },
            {
              question: 'Q6. How do Copyright, Patents, and Trademarks protect software as intellectual property?',
              answer: '• Copyright protects the specific written expression — source code, object code, documentation/manuals, and UI — from unauthorized copying or redistribution.\n• Patents protect novel, inventive, and useful technical processes or inventions implemented through software, granting exclusive commercial rights.\n• Trademarks protect distinctive brand names, logos, and icons identifying the software product in the marketplace.',
            },
            {
              question: 'Q7. Compare the GNU GPL and BSD open-source licenses with respect to derivative works.',
              answer: 'Under the GNU GPL (a copyleft / reciprocal license), ANY distributed modified or derivative version MUST also be released under the GPL with its source code kept open — ensuring software remains permanently free. Under the BSD License (a permissive license), derivative works may be relicensed under any terms, including closed-source proprietary commercial software, as long as the original copyright notice and warranty disclaimer are retained.',
            },
          ],
        },
        {
          heading: 'Part B: 20 ISC Board-Style MCQs (Trends in Computing & Ethics)',
          qa: [
            {
              question: 'MCQ 1. Training an ML model on labeled data to predict house prices is an example of:\n(a) Supervised Classification   (b) Supervised Regression   (c) Unsupervised Clustering   (d) Reinforcement Learning',
              answer: 'Correct Option: (b) Supervised Regression (predicting a continuous numerical value from labeled examples).',
            },
            {
              question: 'MCQ 2. Grouping customers by shopping habits using unlabeled data is an example of:\n(a) Supervised Learning   (b) Unsupervised Learning (Clustering)   (c) Reinforcement Learning   (d) Backpropagation',
              answer: 'Correct Option: (b) Unsupervised Learning (Clustering).',
            },
            {
              question: 'MCQ 3. In Reinforcement Learning, an agent learns an optimal policy primarily through:\n(a) Pre-labeled spreadsheets   (b) Rewards and penalties from an environment   (c) Static SQL queries   (d) Unsupervised clustering',
              answer: 'Correct Option: (b) Rewards and penalties from an environment.',
            },
            {
              question: 'MCQ 4. In an Artificial Neural Network, the parameter added to the weighted sum to shift a neuron’s firing threshold is called the:\n(a) Epoch   (b) Filter   (c) Bias   (d) Policy',
              answer: 'Correct Option: (c) Bias.',
            },
            {
              question: 'MCQ 5. Adjusting ANN weights backward from the output error to reduce future prediction error is called:\n(a) Forward propagation   (b) Backpropagation   (c) Tokenization   (d) Clustering',
              answer: 'Correct Option: (b) Backpropagation.',
            },
            {
              question: 'MCQ 6. Which neural network family is specifically engineered for images and computer vision using sliding filters?\n(a) RNN   (b) CNN   (c) Linear Regression   (d) K-Means',
              answer: 'Correct Option: (b) CNN (Convolutional Neural Network).',
            },
            {
              question: 'MCQ 7. Which neural network family uses feedback loops to preserve short-term memory across sequential text or speech?\n(a) CNN   (b) RNN   (c) Basic Perceptron   (d) Decision Tree',
              answer: 'Correct Option: (b) RNN (Recurrent Neural Network).',
            },
            {
              question: 'MCQ 8. What does the "Deep" in Deep Neural Network (DNN) refer to?\n(a) Deep sea sensors   (b) Having many stacked hidden layers   (c) Using deep databases   (d) Running on dark web',
              answer: 'Correct Option: (b) Having many stacked hidden layers.',
            },
            {
              question: 'MCQ 9. Which sequence correctly describes the 4-stage flow of an IoT system?\n(a) Action → Sensors → Cloud → Wi-Fi   (b) Sensors → Connectivity → Processing → Action/UI   (c) Processing → Action → Sensors → Connectivity   (d) Connectivity → Sensors → Action → Processing',
              answer: 'Correct Option: (b) Sensors → Connectivity → Processing → Action / UI.',
            },
            {
              question: 'MCQ 10. Overlaying live digital navigation arrows onto a smartphone camera view of a real street is an example of:\n(a) Virtual Reality (VR)   (b) Augmented Reality (AR)   (c) Reinforcement Learning   (d) Cyber Security',
              answer: 'Correct Option: (b) Augmented Reality (AR).',
            },
            {
              question: 'MCQ 11. Which technology immerses the user in a 100% computer-simulated 3D world using a dedicated headset?\n(a) Augmented Reality (AR)   (b) Virtual Reality (VR)   (c) IoT   (d) Cloud Storage',
              answer: 'Correct Option: (b) Virtual Reality (VR).',
            },
            {
              question: 'MCQ 12. In the CIA Triad of Cyber Security, ensuring that data has NOT been tampered with or altered without authorization is:\n(a) Confidentiality   (b) Integrity   (c) Availability   (d) Authentication',
              answer: 'Correct Option: (b) Integrity.',
            },
            {
              question: 'MCQ 13. Phishing primarily exploits:\n(a) Hardware overheating   (b) Social engineering (human trust & urgency)   (c) Open-source licenses   (d) Compiler warnings',
              answer: 'Correct Option: (b) Social engineering (human trust & urgency).',
            },
            {
              question: 'MCQ 14. Who founded the Free Software Foundation (FSF)?\n(a) Linus Torvalds   (b) James Gosling   (c) Richard Stallman   (d) Alan Turing',
              answer: 'Correct Option: (c) Richard Stallman.',
            },
            {
              question: 'MCQ 15. In the FSF’s Four Essential Freedoms, Freedom 0 is the freedom to:\n(a) Sell the software at zero price   (b) Run the program as you wish, for any purpose   (c) Hide the source code   (d) Patent the algorithm',
              answer: 'Correct Option: (b) Run the program as you wish, for any purpose.',
            },
            {
              question: 'MCQ 16. What is a mandatory precondition for exercising FSF Freedom 1 (studying and modifying a program)?\n(a) Zero cost   (b) Access to the source code   (c) A paid patent   (d) A VR headset',
              answer: 'Correct Option: (b) Access to the source code.',
            },
            {
              question: 'MCQ 17. The GNU General Public License (GPL) is classified as a:\n(a) Proprietary license   (b) Permissive license   (c) Copyleft (reciprocal) license   (d) Shareware trial',
              answer: 'Correct Option: (c) Copyleft (reciprocal) license.',
            },
            {
              question: 'MCQ 18. Which open-source license allows modified derivative software to be released as closed-source proprietary software?\n(a) GNU GPL   (b) BSD License   (c) Neither GPL nor BSD   (d) Copyleft-only license',
              answer: 'Correct Option: (b) BSD License (permissive license).',
            },
            {
              question: 'MCQ 19. Which IPR mechanism protects the source code and compiled object code of a computer program?\n(a) Trademark   (b) Copyright   (c) Firewall   (d) Netiquette',
              answer: 'Correct Option: (b) Copyright.',
            },
            {
              question: 'MCQ 20. Which statement accurately captures the difference between Free Software and Open Source Software?\n(a) Free Software never shares source code   (b) Open Source Software cannot be modified   (c) Free Software emphasizes user freedom as an ethical right; Open Source emphasizes practical engineering benefits   (d) Free Software must always cost Rs. 0',
              answer: 'Correct Option: (c) Free Software emphasizes user freedom as an ethical/social right, whereas Open Source emphasizes practical engineering advantages.',
            },
          ],
        },
      ],
    },
  ],
};