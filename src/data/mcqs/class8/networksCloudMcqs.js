export const c8NetworksCloudMcqs = {
  id: 'c8-networks-cloud',
  title: 'Computer Networks & Cloud Computing',
  shortTitle: 'Networks & Cloud',
  description:
    'Network components & transmission media, PAN/LAN/CAN/MAN/WAN, Bus/Star/Ring/Mesh topologies, Hub/Switch/Router/Modem/Gateway, Internet vs Intranet, Protocols, and Cloud Computing.',
  questions: [
    // =========================================================================
    // SECTION 1: NETWORK BASICS, SIGNALS & TRANSMISSION MEDIA (Q1–Q7)
    // =========================================================================
    {
      id: 'C8-NC-01',
      number: 1,
      question: 'In a computer network, each individual computer or peripheral device connected to the network is called a:',
      options: [
        'Protocol',
        'Node',
        'Bandwidth',
        'Domain',
      ],
      correctIndex: 1,
      explanation:
        'A Node is any active device (computer, printer, server, or phone) connected to a network that can send, receive, or share data.',
    },
    {
      id: 'C8-NC-02',
      number: 2,
      question: 'Which of the following lists ALL FIVE essential components of a data communication system?',
      options: [
        'Sender, Receiver, Message, Transmission Medium, and Protocol',
        'Keyboard, Monitor, Printer, Mouse, and CPU',
        'HTML, CSS, Java, Python, and SQL',
        'Router, Browser, Password, Firewall, and Cloud',
      ],
      correctIndex: 0,
      explanation:
        'Every network communication requires a Sender, Receiver, Message (data), Transmission Medium (wired or wireless path), and Protocol (communication rules).',
    },
    {
      id: 'C8-NC-03',
      number: 3,
      question: 'What is the maximum data transfer capacity of a network connection per second (measured in Mbps or Gbps) called?',
      options: [
        'Topology',
        'Bandwidth',
        'Latency',
        'Intranet',
      ],
      correctIndex: 1,
      explanation:
        'Bandwidth measures how much data can travel across a network channel per second, expressed in bps, Kbps, Mbps, or Gbps.',
    },
    {
      id: 'C8-NC-04',
      number: 4,
      question: 'How do Analog signals differ from Digital signals?',
      options: [
        'Analog signals are discrete 0s and 1s; Digital signals are continuous waves',
        'Analog signals are continuous waves; Digital signals are discrete binary pulses of 0s and 1s',
        'Analog signals only travel through optical fiber; Digital signals only travel through air',
        'There is no difference between Analog and Digital signals',
      ],
      correctIndex: 1,
      explanation:
        'Analog signals vary continuously like sound waves on traditional phone lines, whereas computers process discrete binary Digital signals (0s and 1s).',
    },
    {
      id: 'C8-NC-05',
      number: 5,
      question: 'Which wired (guided) transmission medium sends data as pulses of light through glass strands at the highest speed and with zero electrical interference?',
      options: [
        'Twisted Pair Cable',
        'Coaxial Cable',
        'Optical Fiber Cable',
        'Standard Copper Telephone Wire',
      ],
      correctIndex: 2,
      explanation:
        'Optical Fiber transmits light pulses through thin glass/plastic fibers, offering the fastest speeds, longest distances, and immunity to electromagnetic noise.',
    },
    {
      id: 'C8-NC-06',
      number: 6,
      question: 'Which wired medium consists of pairs of insulated copper wires twisted together to reduce interference and is standard in school/office Ethernet LANs?',
      options: [
        'Twisted Pair Cable',
        'Optical Fiber Cable',
        'Infrared Cable',
        'Satellite Link',
      ],
      correctIndex: 0,
      explanation:
        'Twisted Pair (Ethernet) cables are inexpensive, flexible, and widely used to wire computers inside school labs and office LANs.',
    },
    {
      id: 'C8-NC-07',
      number: 7,
      question: 'Which short-range wireless medium requires direct line-of-sight, cannot pass through walls, and is used in TV and AC remote controls?',
      options: [
        'Wi-Fi',
        'Bluetooth',
        'Infrared (IR)',
        'Satellite',
      ],
      correctIndex: 2,
      explanation:
        'Infrared (IR) uses short-range line-of-sight waves blocked by solid walls, making it ideal for TV/AC remote controls.',
    },

    // =========================================================================
    // SECTION 2: TYPES OF NETWORKS — PAN, LAN, CAN, MAN, WAN (Q8–Q12)
    // =========================================================================
    {
      id: 'C8-NC-08',
      number: 8,
      question: 'Connecting wireless Bluetooth earbuds or a smartwatch to your smartphone (~10 meters range) forms which type of network?',
      options: [
        'PAN (Personal Area Network)',
        'LAN (Local Area Network)',
        'MAN (Metropolitan Area Network)',
        'WAN (Wide Area Network)',
      ],
      correctIndex: 0,
      explanation:
        'A PAN (Personal Area Network) covers a small personal workspace of about 10 meters around an individual user.',
    },
    {
      id: 'C8-NC-09',
      number: 9,
      question: 'A network connecting all computers and printers inside a single school computer lab or office building is a:',
      options: [
        'PAN',
        'LAN (Local Area Network)',
        'MAN',
        'WAN',
      ],
      correctIndex: 1,
      explanation:
        'A LAN (Local Area Network) connects devices within a single room, home, or building at very high speed.',
    },
    {
      id: 'C8-NC-10',
      number: 10,
      question: 'Which network type links multiple nearby buildings across a single university or corporate estate (roughly 1–5 km)?',
      options: [
        'PAN',
        'CAN (Campus Area Network)',
        'WAN',
        'Bluetooth Net',
      ],
      correctIndex: 1,
      explanation:
        'A CAN (Campus Area Network) interconnects several LANs across nearby buildings belonging to one university or institution.',
    },
    {
      id: 'C8-NC-11',
      number: 11,
      question: 'A city-wide cable TV network or bank branches interconnected across one entire city (5–50 km) is an example of a:',
      options: [
        'PAN',
        'LAN',
        'MAN (Metropolitan Area Network)',
        'CAN',
      ],
      correctIndex: 2,
      explanation:
        'A MAN (Metropolitan Area Network) spans a town or metropolitan city, larger than a LAN/CAN but smaller than a WAN.',
    },
    {
      id: 'C8-NC-12',
      number: 12,
      question: 'The Internet and global ATM banking networks spanning countries and continents are examples of a:',
      options: [
        'LAN',
        'CAN',
        'MAN',
        'WAN (Wide Area Network)',
      ],
      correctIndex: 3,
      explanation:
        'A WAN (Wide Area Network) covers vast geographic areas across nations and continents; the Internet is the largest WAN.',
    },

    // =========================================================================
    // SECTION 3: NETWORK TOPOLOGIES — BUS, STAR, RING, MESH (Q13–Q17)
    // =========================================================================
    {
      id: 'C8-NC-13',
      number: 13,
      question: 'What is a Network Topology?',
      options: [
        'The speed of an Internet connection',
        'The physical or logical geometric arrangement of computers (nodes) and cables in a network',
        'The password required to join a Wi-Fi router',
        'A type of antivirus software',
      ],
      correctIndex: 1,
      explanation:
        'Network Topology defines how nodes and cables are physically or logically laid out (e.g., Bus, Star, Ring, Mesh).',
    },
    {
      id: 'C8-NC-14',
      number: 14,
      question: 'In which topology do all computers connect to ONE single central backbone cable with terminators at both ends?',
      options: [
        'Star Topology',
        'Bus Topology',
        'Ring Topology',
        'Mesh Topology',
      ],
      correctIndex: 1,
      explanation:
        'Bus Topology attaches every node to a single shared backbone cable; it uses the least cable, but if the backbone breaks, the entire network fails.',
    },
    {
      id: 'C8-NC-15',
      number: 15,
      question: 'In Star Topology, what happens if ONE cable connecting a single computer to the central Hub/Switch breaks?',
      options: [
        'The entire network stops working immediately',
        'Only that one computer loses connectivity while all other computers continue working normally',
        'Every computer gets deleted from the LAN',
        'It automatically converts into a Ring Topology',
      ],
      correctIndex: 1,
      explanation:
        'Star Topology isolates single-node cable faults easily; however, if the central Hub or Switch itself fails, the whole network goes down.',
    },
    {
      id: 'C8-NC-16',
      number: 16,
      question: 'In which topology is each computer connected to exactly two neighboring computers forming a closed circular loop?',
      options: [
        'Bus Topology',
        'Star Topology',
        'Ring Topology',
        'Mesh Topology',
      ],
      correctIndex: 2,
      explanation:
        'In Ring Topology, data travels in an orderly path around a closed circle from node to node, avoiding collisions, though one broken link disrupts the loop.',
    },
    {
      id: 'C8-NC-17',
      number: 17,
      question: 'Which topology offers the HIGHEST fault tolerance and reliability because every node has a dedicated direct link to every other node?',
      options: [
        'Bus Topology',
        'Ring Topology',
        'Star Topology',
        'Mesh Topology',
      ],
      correctIndex: 3,
      explanation:
        'Mesh Topology provides redundant direct paths between every pair of nodes—making it the most fault-tolerant, though also the most expensive to cable.',
    },

    // =========================================================================
    // SECTION 4: NETWORKING DEVICES, INTERNET VS INTRANET & PROTOCOLS (Q18–Q25)
    // =========================================================================
    {
      id: 'C8-NC-18',
      number: 18,
      question: 'What is the full form and primary job of a MODEM?',
      options: [
        'Modular Data Emulator — prints documents wirelessly',
        'Modulator–Demodulator — converts digital signals to analog signals and back for Internet communication',
        'Memory Output Device Manager — increases RAM capacity',
        'Modern Domain Engine Module — designs web pages',
      ],
      correctIndex: 1,
      explanation:
        'A Modem (Modulator–Demodulator) modulates digital computer signals into analog signals for transmission lines and demodulates incoming analog signals back to digital.',
    },
    {
      id: 'C8-NC-19',
      number: 19,
      question: 'Why is a Switch considered more intelligent and secure than a Hub?',
      options: [
        'A Switch broadcasts data to every device; a Hub sends it to only one device',
        'A Hub broadcasts incoming data to ALL connected ports, whereas a Switch sends data ONLY to the intended destination device',
        'A Hub works only wirelessly, whereas a Switch works only on smartphones',
        'A Switch does not require electricity',
      ],
      correctIndex: 1,
      explanation:
        'A Hub blindly broadcasts traffic to all connected computers, while a Switch inspects the destination address and forwards frames strictly to the target node.',
    },
    {
      id: 'C8-NC-20',
      number: 20,
      question: 'Which networking device connects two or more DIFFERENT networks (such as your home LAN and the Internet) and finds the best path for data packets?',
      options: [
        'Router',
        'Hub',
        'NIC',
        'Terminator',
      ],
      correctIndex: 0,
      explanation:
        'A Router interconnects separate networks and determines the optimal route for forwarding IP data packets between them.',
    },
    {
      id: 'C8-NC-21',
      number: 21,
      question: 'Which device acts as a translator/entry point connecting two completely DISSIMILAR networks that use different communication protocols?',
      options: [
        'Hub',
        'Gateway',
        'NIC',
        'Switch',
      ],
      correctIndex: 1,
      explanation:
        'A Gateway translates protocols between two dissimilar networks, whereas a NIC (Network Interface Card) sits inside an individual computer with a unique MAC address.',
    },
    {
      id: 'C8-NC-22',
      number: 22,
      question: 'What is the key difference between the Internet and an Intranet?',
      options: [
        'The Internet is private to one company; an Intranet is open to the entire world',
        'The Internet is a global public network accessible to anyone; an Intranet is a private network restricted to authorized members of one organization',
        'An Intranet never uses computers',
        'The Internet works only inside a single room',
      ],
      correctIndex: 1,
      explanation:
        'The Internet is public and worldwide, while an Intranet is an internal private network (like a school or bank portal) accessible only to authorized users.',
    },
    {
      id: 'C8-NC-23',
      number: 23,
      question: 'Which system acts like the phonebook of the Internet by translating human-friendly domain names (like piandpixels.in) into numeric IP addresses?',
      options: [
        'ISP',
        'URL',
        'DNS (Domain Name System)',
        'SMTP',
      ],
      correctIndex: 2,
      explanation:
        'DNS (Domain Name System) maps domain names to numeric IP addresses (e.g., 192.168.1.1) so browsers can locate web servers.',
    },
    {
      id: 'C8-NC-24',
      number: 24,
      question: 'Which protocol is used for SENDING outgoing emails, and which protocols are used for RECEIVING incoming emails?',
      options: [
        'FTP for sending; HTTP for receiving',
        'SMTP for sending; IMAP / POP3 for receiving',
        'IMAP for sending; SMTP for receiving',
        'DNS for sending; URL for receiving',
      ],
      correctIndex: 1,
      explanation:
        'SMTP (Simple Mail Transfer Protocol) sends outgoing emails, while IMAP and POP3 retrieve incoming emails from mail servers.',
    },
    {
      id: 'C8-NC-25',
      number: 25,
      question: 'Which protocol transfers web pages securely with encryption, and which protocol is designed for uploading/downloading files to a remote server?',
      options: [
        'HTTPS for encrypted web pages; FTP for file transfers',
        'SMTP for encrypted web pages; DNS for file transfers',
        'FTP for encrypted web pages; HTTPS for file transfers',
        'POP3 for encrypted web pages; IP for file transfers',
      ],
      correctIndex: 0,
      explanation:
        'HTTPS (HyperText Transfer Protocol Secure) encrypts web page traffic between browser and server, and FTP (File Transfer Protocol) transfers files.',
    },

    // =========================================================================
    // SECTION 5: CLOUD COMPUTING (Q26–Q30)
    // =========================================================================
    {
      id: 'C8-NC-26',
      number: 26,
      question: 'What does Cloud Computing mean?',
      options: [
        'Storing files only on an offline USB pen drive',
        'Storing data and accessing software or computing power over the Internet on remote data-center servers',
        'Connecting two computers using a Twisted Pair Ethernet cable without Internet',
        'Weather forecasting using a local spreadsheet',
      ],
      correctIndex: 1,
      explanation:
        'Cloud Computing delivers storage, apps, and processing power on demand over the Internet (e.g., Google Drive, OneDrive, iCloud).',
    },
    {
      id: 'C8-NC-27',
      number: 27,
      question: 'A cloud infrastructure owned by a single organization and dedicated EXCLUSIVELY to its own internal staff for maximum privacy is called a:',
      options: [
        'Public Cloud',
        'Private Cloud',
        'Personal Area Network',
        'Open Bus Cloud',
      ],
      correctIndex: 1,
      explanation:
        'A Private Cloud serves a single organization (such as a bank or government agency) for tighter data privacy and control.',
    },
    {
      id: 'C8-NC-28',
      number: 28,
      question: 'A hospital keeps confidential patient records on its Private Cloud while hosting its public appointment website on a Public Cloud. Which deployment model is this?',
      options: [
        'Public Cloud only',
        'Hybrid Cloud',
        'Ring Cloud',
        'Local Intranet only',
      ],
      correctIndex: 1,
      explanation:
        'A Hybrid Cloud combines both Private and Public clouds so sensitive workloads stay private while general services scale publicly.',
    },
    {
      id: 'C8-NC-29',
      number: 29,
      question: 'Ready-to-use online applications like Gmail and Google Docs belong to which Cloud Computing service model?',
      options: [
        'IaaS (Infrastructure as a Service)',
        'PaaS (Platform as a Service)',
        'SaaS (Software as a Service)',
        'LAN (Local Area Network)',
      ],
      correctIndex: 2,
      explanation:
        'SaaS (Software as a Service) delivers complete ready-to-use apps in a browser (Gmail, Google Docs), whereas PaaS provides developer platforms (Firebase) and IaaS provides virtual servers/storage (AWS, Azure).',
    },
    {
      id: 'C8-NC-30',
      number: 30,
      question: 'Which of the following is a primary LIMITATION of Cloud Computing compared to storing files locally?',
      options: [
        'Files cannot be accessed from more than one device',
        'It requires a reliable Internet connection and strong security practices to protect online data',
        'It never backs up files automatically',
        'It only works on MS-DOS computers',
      ],
      correctIndex: 1,
      explanation:
        'While cloud storage offers anywhere-access, automatic backup, and easy collaboration, it depends on active Internet connectivity and strong account security.',
    },
  ],
};