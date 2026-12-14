export const networksCloudTopic = {
  id: 'c8-networks-cloud',
  title: 'Computer Networks & Cloud Computing',
  seo: {
    slug: 'icse-class-8-computer-networks-topologies-protocols-cloud-computing',
    title: 'Computer Networks, Topologies, Devices, Protocols & Cloud Computing | ICSE Class 8',
    h1: 'Computer Networks & Cloud Computing: PAN/LAN/MAN/WAN, Topologies, Protocols & Cloud — Class 8',
    description:
      'Complete ICSE Class 8 Computer Studies notes on network components, wired vs wireless media, PAN/LAN/CAN/MAN/WAN, Bus/Star/Ring/Mesh topologies, Hub/Switch/Router/Modem, Internet vs Intranet, HTTP/FTP/TCP-IP/SMTP, Cloud Computing, and solved MCQs.',
    keywords: [
      'ICSE Class 8 Computer Networks',
      'PAN LAN CAN MAN WAN differences',
      'Bus Star Ring Mesh topology diagrams',
      'Hub vs Switch vs Router vs Modem',
      'HTTP FTP TCP IP SMTP IMAP protocols',
      'Cloud Computing Public Private Hybrid SaaS PaaS IaaS',
    ],
  },
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: NETWORK BASICS, SIGNALS & TRANSMISSION MEDIA
    // =========================================================================
    {
      id: 'c8-net-basics-media',
      title: '1. Computer Networks: Components, Signals & Wired vs. Wireless Media',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-network-components-wired-wireless-transmission-media',
        title: 'Network Components & Wired vs Wireless Transmission Media | ICSE Class 8',
        h1: 'Computer Network Basics: Components, Advantages & Transmission Media',
        description:
          'Understand what a computer network is, its 5 core components (Sender, Receiver, Message, Medium, Protocol), Analog vs Digital signals, and Wired vs Wireless media.',
        keywords: ['Computer network components', 'Twisted pair Coaxial Optical fiber', 'Wi-Fi Bluetooth Infrared'],
      },
      blocks: [
        {
          heading: 'What Is a Computer Network? Five Essential Components',
          paragraphs: [
            'A Computer Network is a group of two or more interconnected computers and peripheral devices (called Nodes) linked together to share data, files, Internet access, and hardware resources like printers.',
            'Every data communication system relies on five core elements: Sender (source device), Receiver (destination device), Message (data being sent), Transmission Medium (cable or wireless waves), and Protocol (agreed set of communication rules).',
          ],
          bullets: [
            'Analog Signal: Continuous wave signal (e.g., human voice on traditional telephone lines).',
            'Digital Signal: Discrete binary pulses of 0s and 1s used inside computers.',
            'Bandwidth: The maximum data transfer capacity of a network connection per second, measured in bps, Kbps, Mbps, or Gbps.',
          ],
        },
        {
          heading: 'Wired (Guided) vs. Wireless (Unguided) Transmission Media',
          table: {
            headers: ['Category', 'Medium', 'Key Characteristics & Typical Use'],
            rows: [
              ['Wired (Guided)', 'Twisted Pair Cable (Ethernet)', 'Pairs of insulated copper wires twisted to reduce interference; inexpensive and standard for school/office LANs.'],
              ['Wired (Guided)', 'Coaxial Cable', 'Central copper core with metallic shielding; resists noise well; used in cable TV and broadband.'],
              ['Wired (Guided)', 'Optical Fiber Cable', 'Transmits data as pulses of light through thin glass strands; fastest speed, longest range, zero electrical interference, highest cost.'],
              ['Wireless (Unguided)', 'Bluetooth', 'Short-range (~10 m) radio waves for Personal Area Networks (earbuds, phone-to-laptop sharing).'],
              ['Wireless (Unguided)', 'Wi-Fi (Wireless Fidelity)', 'Medium-range radio waves connecting laptops and phones wirelessly to a local router/LAN.'],
              ['Wireless (Unguided)', 'Infrared (IR)', 'Very short-range line-of-sight waves (cannot pass through walls); used in TV/AC remote controls.'],
              ['Wireless (Unguided)', 'Satellite / Microwave', 'Long-distance global wireless communication for GPS, weather forecasting, and international broadcasts.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: TYPES OF NETWORKS (PAN, LAN, CAN, MAN, WAN)
    // =========================================================================
    {
      id: 'c8-net-types',
      title: '2. Types of Networks: PAN, LAN, CAN, MAN & WAN',
      readTime: '7 min read',
      seo: {
        slug: 'icse-class-8-pan-lan-can-man-wan-comparison',
        title: 'PAN, LAN, CAN, MAN & WAN Explained With Examples | ICSE Class 8',
        h1: 'Classification of Computer Networks: PAN, LAN, CAN, MAN & WAN',
        description:
          'Visual scale diagram and comparison table distinguishing Personal, Local, Campus, Metropolitan, and Wide Area Networks for ICSE Class 8.',
        keywords: ['PAN LAN MAN WAN Class 8', 'Difference between LAN and WAN', 'Campus Area Network CAN'],
      },
      blocks: [
        {
          heading: 'Network Types Ranked by Geographic Coverage',
          diagram: {
            id: 'c8-net-types-scale',
            caption: 'Five major computer network categories ordered from smallest personal range (PAN) to global coverage (WAN)',
          },
          table: {
            headers: ['Network Type', 'Full Form', 'Coverage Area', 'Speed & Ownership', 'Examples'],
            rows: [
              ['PAN', 'Personal Area Network', 'Up to ~10 meters', 'Private, individual user', 'Bluetooth headphones, phone USB tethering'],
              ['LAN', 'Local Area Network', 'Single room, home, or building', 'Very high speed, privately owned', 'School computer lab, office Wi-Fi'],
              ['CAN', 'Campus Area Network', 'Multiple buildings in 1–5 km', 'High speed, institutional', 'University or corporate campus network'],
              ['MAN', 'Metropolitan Area Network', 'An entire city (5–50 km)', 'Moderate-high speed, city ISP/org', 'City cable TV network, connected bank branches'],
              ['WAN', 'Wide Area Network', 'Countries & continents (Global)', 'Lower than LAN; public/leased lines', 'The Internet, global ATM banking network'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: NETWORK TOPOLOGIES (BUS, STAR, RING, MESH)
    // =========================================================================
    {
      id: 'c8-net-topologies',
      title: '3. Network Topologies: Bus, Star, Ring & Mesh (With Diagrams)',
      readTime: '9 min read',
      seo: {
        slug: 'icse-class-8-network-topologies-bus-star-ring-mesh',
        title: 'Network Topologies: Bus, Star, Ring & Mesh Diagrams | ICSE Class 8',
        h1: 'Network Topologies: Physical Arrangement of Nodes (Bus, Star, Ring & Mesh)',
        description:
          'Visual SVG diagrams and pros/cons comparison of Bus, Star, Ring, and Mesh network topologies for ICSE Class 8 exams.',
        keywords: ['Network topologies Class 8', 'Bus vs Star topology', 'Ring topology Mesh topology'],
      },
      blocks: [
        {
          heading: 'What Is a Network Topology? Visual Guide to All 4 Layouts',
          paragraphs: [
            'A Network Topology refers to the physical or logical geometric arrangement of computers (nodes) and connecting cables in a network.',
          ],
          diagram: {
            id: 'c8-net-topologies',
            caption: 'Visual comparison of Bus, Star, Ring, and Mesh network topologies with key failure points',
          },
          table: {
            headers: ['Topology', 'Structure', 'Main Advantage', 'Main Disadvantage'],
            rows: [
              ['Bus Topology', 'All nodes attach to one single central backbone cable with terminators at both ends.', 'Inexpensive and requires the least cable length.', 'If the main backbone cable breaks, the ENTIRE network goes down.'],
              ['Star Topology', 'Every node connects individually to a central Hub or Switch.', 'Easy to add nodes and isolate faults (one broken cable affects only 1 PC).', 'If the central Hub/Switch fails, the entire network stops.'],
              ['Ring Topology', 'Each node connects to exactly two neighbors forming a closed circle.', 'Orderly data flow with no signal collisions.', 'Failure of a single node or cable breaks the ring loop.'],
              ['Mesh Topology', 'Every node has a dedicated direct link to every other node.', 'Maximum fault tolerance — alternate paths always exist.', 'Most expensive and complex due to heavy cabling.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: NETWORKING DEVICES, INTERNET VS INTRANET & PROTOCOLS
    // =========================================================================
    {
      id: 'c8-net-devices-protocols',
      title: '4. Networking Devices, Internet vs. Intranet & Key Protocols',
      readTime: '10 min read',
      seo: {
        slug: 'icse-class-8-networking-devices-hub-switch-router-modem-protocols',
        title: 'Networking Devices (Hub, Switch, Router, Modem) & Protocols | Class 8',
        h1: 'Networking Hardware Devices, Internet Terms & Common Protocols',
        description:
          'Compare Hub, Switch, Router, Modem, and Gateway; understand IP Address, DNS, URL, ISP, and Internet vs Intranet; and memorize HTTP, HTTPS, FTP, TCP/IP, SMTP, and IMAP.',
        keywords: ['Hub vs Switch vs Router', 'Modem full form Modulator Demodulator', 'HTTP FTP TCP IP SMTP IMAP'],
      },
      blocks: [
        {
          heading: 'Essential Networking Hardware Devices',
          table: {
            headers: ['Device', 'Primary Function in a Network'],
            rows: [
              ['NIC (Network Interface Card)', 'Hardware card/chip inside every computer that allows it to connect to a network (has a unique MAC address).'],
              ['Modem (Modulator–Demodulator)', 'Converts digital computer signals into analog signals for telephone/cable lines and vice versa to connect to the Internet.'],
              ['Hub', 'Simple central connector that broadcasts incoming data to ALL connected computers (less secure, more traffic).'],
              ['Switch', 'Intelligent central device that inspects the destination address and forwards data ONLY to the intended computer.'],
              ['Router', 'Connects two or more different networks (e.g., your home LAN to the Internet) and finds the best route for data packets.'],
              ['Gateway', 'Acts as a translator/entry point connecting two completely dissimilar networks that use different protocols.'],
            ],
          },
        },
        {
          heading: 'Internet vs. Intranet & Must-Know Web Terms',
          bullets: [
            'Internet: Global public network of networks accessible to anyone worldwide.',
            'Intranet: Private internal network restricted strictly to employees or members of a single organization (e.g., a school or bank portal).',
            'ISP (Internet Service Provider): Company that provides Internet connectivity (e.g., Jio, Airtel, BSNL).',
            'IP Address: Unique numerical address identifying every device on a network (e.g., 192.168.1.1).',
            'DNS (Domain Name System): Translates human-friendly domain names (like piandpixels.in) into numeric IP addresses.',
            'URL (Uniform Resource Locator): The complete web address of a specific page or resource on the Internet.',
          ],
        },
        {
          heading: 'Standard Internet Protocols (Guaranteed Exam Full Forms!)',
          table: {
            headers: ['Protocol', 'Full Form', 'Purpose'],
            rows: [
              ['TCP/IP', 'Transmission Control Protocol / Internet Protocol', 'Core suite of the Internet — breaks data into packets (TCP) and routes them to the right IP address (IP).'],
              ['HTTP / HTTPS', 'HyperText Transfer Protocol (Secure)', 'Transfers web pages between web servers and browsers (HTTPS adds encryption for security).'],
              ['FTP', 'File Transfer Protocol', 'Uploads and downloads files between a client computer and a remote server.'],
              ['SMTP', 'Simple Mail Transfer Protocol', 'Used for SENDING outgoing emails from a client to a mail server.'],
              ['IMAP / POP3', 'Internet Message Access Protocol / Post Office Protocol v3', 'Used for RECEIVING and reading incoming emails from a mail server.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: CLOUD COMPUTING (TYPES, SERVICE MODELS & BENEFITS)
    // =========================================================================
    {
      id: 'c8-cloud-computing',
      title: '5. Cloud Computing: Concept, Deployment Types & Service Models',
      readTime: '8 min read',
      seo: {
        slug: 'icse-class-8-cloud-computing-public-private-hybrid-saas-paas-iaas',
        title: 'Cloud Computing: Public, Private, Hybrid & SaaS/PaaS/IaaS | Class 8',
        h1: 'Cloud Computing: Storing Data & Running Services Over the Internet',
        description:
          'Learn how Cloud Computing works, Public vs Private vs Hybrid clouds, SaaS/PaaS/IaaS service models, and real-world advantages and limitations.',
        keywords: ['Cloud Computing Class 8', 'Public Private Hybrid cloud', 'SaaS PaaS IaaS examples', 'Google Drive cloud storage'],
      },
      blocks: [
        {
          heading: 'What Is Cloud Computing?',
          paragraphs: [
            'Cloud Computing means storing files and accessing software, databases, or computing power over the Internet ("the cloud") on remote data-center servers instead of relying solely on your computer’s local hard drive.',
            'Everyday examples include saving homework in Google Drive, Microsoft OneDrive, or Apple iCloud, editing documents in Google Docs, and checking email via Gmail.',
          ],
          diagram: {
            id: 'c8-cloud-models',
            caption: 'How user devices connect over the Internet to Cloud Storage, Deployment Models, and SaaS / PaaS / IaaS services',
          },
        },
        {
          heading: 'Deployment Types, Advantages & Limitations',
          table: {
            headers: ['Cloud Type', 'Who Uses It?', 'Example'],
            rows: [
              ['Public Cloud', 'Shared infrastructure owned by a cloud provider and available to the general public over the Internet.', 'Google Drive, Gmail, AWS, Microsoft Azure'],
              ['Private Cloud', 'Dedicated exclusively to ONE single organization for maximum privacy and control.', 'Internal banking or government cloud'],
              ['Hybrid Cloud', 'Combines both Public and Private clouds — sensitive data stays private while general workloads run on the public cloud.', 'Hospital storing patient records privately & website publicly'],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Key Advantages vs. Limitations of Cloud Computing',
            text: '• Advantages: (1) Access files from anywhere on any device, (2) Automatic backup & easy collaboration, (3) Saves local storage & hardware cost (pay-as-you-go).\n• Limitations: (1) Requires a reliable Internet connection, (2) Potential data privacy/security concerns if passwords are weak.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: COMPLETE PRACTICE BANK (SOLVED SAQs & 15 EXAM MCQs)
    // =========================================================================
    {
      id: 'c8-net-cloud-practice-bank',
      title: '6. Complete Practice Bank (Solved SAQs & 15 Exam MCQs)',
      readTime: '14 min read',
      seo: {
        slug: 'icse-class-8-computer-networks-cloud-mcqs-saqs-solved',
        title: 'ICSE Class 8 Computer Networks & Cloud Computing Solved MCQs & SAQs | Pi & Pixels',
        h1: 'Computer Networks & Cloud Computing — Solved SAQs & 15 Exam MCQs (Class 8)',
        description:
          'Practice Short Answer Questions and 15 solved MCQs covering PAN/LAN/MAN/WAN, Topologies, Devices, Protocols, and Cloud Computing for ICSE Class 8.',
        keywords: ['Computer Networks MCQs Class 8', 'Cloud Computing MCQs Class 8', 'Network topology questions'],
      },
      blocks: [
        {
          heading: 'Part A: Solved Short Answer Questions',
          qa: [
            {
              question: 'SAQ 1. Write the full forms of: (a) LAN   (b) WAN   (c) MODEM   (d) DNS   (e) HTTP   (f) SMTP',
              answer: '(a) LAN — Local Area Network\n(b) WAN — Wide Area Network\n(c) MODEM — Modulator–Demodulator\n(d) DNS — Domain Name System\n(e) HTTP — HyperText Transfer Protocol\n(f) SMTP — Simple Mail Transfer Protocol',
            },
            {
              question: 'SAQ 2. Distinguish between a Hub and a Switch.',
              answer: '• Hub broadcasts incoming data packets blindly to ALL connected devices on the network, causing extra traffic and lower security.\n• Switch is an intelligent device that reads the destination address and sends data ONLY to the specific target computer.',
            },
            {
              question: 'SAQ 3. Compare Bus Topology and Star Topology (two differences).',
              answer: '1) Structure: Bus connects all nodes to a single central backbone cable; Star connects each node individually to a central Hub/Switch.\n2) Fault Tolerance: In Bus, a single backbone break downs the whole network; in Star, a broken branch cable affects only that one computer (unless the central Hub/Switch fails).',
            },
            {
              question: 'SAQ 4. Differentiate between Internet and Intranet.',
              answer: '• Internet is a global public network accessible to anyone worldwide.\n• Intranet is a private, secured network accessible only to authorized members inside a single organization.',
            },
            {
              question: 'SAQ 5. What is Cloud Computing? Name its three service models with one example each.',
              answer: 'Cloud Computing delivers storage, software, and computing services on demand over the Internet.\n• SaaS (Software as a Service): Gmail, Google Docs\n• PaaS (Platform as a Service): Firebase, Google App Engine\n• IaaS (Infrastructure as a Service): Amazon Web Services (AWS), Microsoft Azure',
            },
          ],
        },
        {
          heading: 'Part B: 15 Exam-Style MCQs',
          qa: [
            {
              question: 'MCQ 1. A computer network covering a single school computer lab is an example of:\n(a) PAN   (b) LAN   (c) MAN   (d) WAN',
              answer: 'Correct Option: (b) LAN (Local Area Network).',
            },
            {
              question: 'MCQ 2. Connecting wireless Bluetooth earbuds to your smartphone creates a:\n(a) PAN   (b) MAN   (c) WAN   (d) CAN',
              answer: 'Correct Option: (a) PAN (Personal Area Network).',
            },
            {
              question: 'MCQ 3. The Internet is the world’s largest example of a:\n(a) LAN   (b) MAN   (c) WAN   (d) PAN',
              answer: 'Correct Option: (c) WAN (Wide Area Network).',
            },
            {
              question: 'MCQ 4. Which wired transmission medium transmits data as pulses of light at the highest speed?\n(a) Twisted pair cable   (b) Coaxial cable   (c) Optical fiber cable   (d) Copper phone wire',
              answer: 'Correct Option: (c) Optical fiber cable.',
            },
            {
              question: 'MCQ 5. Which wireless medium requires direct line-of-sight and is used in TV remote controls?\n(a) Wi-Fi   (b) Infrared (IR)   (c) Satellite   (d) Bluetooth',
              answer: 'Correct Option: (b) Infrared (IR).',
            },
            {
              question: 'MCQ 6. In which topology are all computers connected to a central Hub or Switch?\n(a) Bus   (b) Ring   (c) Star   (d) Mesh',
              answer: 'Correct Option: (c) Star topology.',
            },
            {
              question: 'MCQ 7. Which topology offers the HIGHEST reliability because every node has direct links to all other nodes?\n(a) Bus   (b) Ring   (c) Star   (d) Mesh',
              answer: 'Correct Option: (d) Mesh topology.',
            },
            {
              question: 'MCQ 8. Which device converts digital signals to analog signals and back for Internet access?\n(a) Hub   (b) Switch   (c) Modem   (d) Repeater',
              answer: 'Correct Option: (c) Modem (Modulator–Demodulator).',
            },
            {
              question: 'MCQ 9. Which device connects two different networks (like your home LAN and the Internet) and routes packets?\n(a) Router   (b) Hub   (c) NIC   (d) Printer',
              answer: 'Correct Option: (a) Router.',
            },
            {
              question: 'MCQ 10. Which protocol is used specifically for SENDING outgoing emails?\n(a) HTTP   (b) FTP   (c) SMTP   (d) DNS',
              answer: 'Correct Option: (c) SMTP (Simple Mail Transfer Protocol).',
            },
            {
              question: 'MCQ 11. Which protocol is used to upload or download files between computers over a network?\n(a) FTP   (b) SMTP   (c) POP3   (d) IP',
              answer: 'Correct Option: (a) FTP (File Transfer Protocol).',
            },
            {
              question: 'MCQ 12. Which system translates domain names like piandpixels.in into numeric IP addresses?\n(a) ISP   (b) URL   (c) DNS   (d) HTTP',
              answer: 'Correct Option: (c) DNS (Domain Name System).',
            },
            {
              question: 'MCQ 13. Google Drive and Microsoft OneDrive are popular examples of:\n(a) Local RAM   (b) Cloud Storage   (c) Bus Topology   (d) Operating Systems',
              answer: 'Correct Option: (b) Cloud Storage.',
            },
            {
              question: 'MCQ 14. A cloud environment dedicated exclusively to ONE single organization is called a:\n(a) Public Cloud   (b) Private Cloud   (c) Open Cloud   (d) Personal LAN',
              answer: 'Correct Option: (b) Private Cloud.',
            },
            {
              question: 'MCQ 15. Gmail and Google Docs are examples of which cloud service model?\n(a) IaaS   (b) PaaS   (c) SaaS   (d) LAN',
              answer: 'Correct Option: (c) SaaS (Software as a Service).',
            },
          ],
        },
      ],
    },
  ],
};