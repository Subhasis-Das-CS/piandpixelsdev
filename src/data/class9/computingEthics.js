export const computingEthicsTopic = {
  id: 'c9-computing-ethics',
  title: 'Computing & Ethics',
  subtopics: [
    // =========================================================================
    // SUBTOPIC 1: ETHICAL ISSUES IN COMPUTING, DIGITAL DIVIDE & NETIQUETTE
    // =========================================================================
    {
      id: 'c9-ethics-fundamentals-netiquette',
      title: '1. Ethical Issues in Computing, Digital Divide, Algorithmic Bias & Netiquette',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'What are Ethical Issues in Computing?',
          paragraphs: [
            'Computing Ethics refers to the set of moral principles, guidelines, and responsible behaviours that govern how individuals, software developers, and organizations use computers, networks, and digital data.',
            'Ethical issues in computing involve moral challenges such as protecting individual privacy, preventing data misuse, avoiding biased algorithms, respecting intellectual property, and ensuring equitable access to technology.',
          ],
          bullets: [
            'Privacy as an Ethical Concern: Personal information (identity, location, browsing history, financial data) can be collected, shared, or misused without consent — breaching individual autonomy and user trust.',
            'The Digital Divide: Refers to the unequal gap in access to computers, high-speed internet, and digital literacy across different economic, geographic, or social groups. Bridging this divide is an ethical priority for fairness, education, and equal opportunity.',
            'Algorithmic Bias: When software or AI models are trained on skewed or incomplete data, they can perpetuate discrimination by unfairly favouring or disadvantaging certain groups. Ethical computing requires testing systems for fairness and inclusivity.',
            'Role of Software Developers: Developers must follow ethical guidelines — writing secure code, protecting user data, avoiding biased logic, being transparent about how data is used, and prioritizing user safety and trust.',
          ],
        },
        {
          heading: 'Good Etiquette Practices Online: Netiquette',
          paragraphs: [
            'Netiquette (a blend of "Network" and "Etiquette") is the code of polite, respectful, and responsible behaviour expected when communicating over the internet — across emails, chats, forums, and social media.',
          ],
          steps: [
            'Respect Others: Treat people online with the same courtesy as in face-to-face conversation; never engage in cyberbullying, trolling, flaming, or hate speech.',
            'Mind Your Tone (Avoid ALL CAPS): Typing entire messages in CAPITAL LETTERS is widely interpreted online as SHOUTING or aggression.',
            'Respect Privacy & Consent: Never share someone else’s personal photos, phone number, private messages, or personal data without explicit permission.',
            'Give Proper Credit (Avoid Plagiarism): Always cite and credit original authors when quoting text, using images, or sharing code — never pass off someone else’s work as your own.',
            'Verify Before Sharing: Fact-check news, links, and forwarded messages before sharing them to prevent spreading rumours, hoaxes, or misinformation.',
            'Keep Messages Clear & Concise: Use meaningful email subject lines, avoid spamming group chats, and stay on topic in online discussions.',
          ],
          callout: {
            type: 'tip',
            title: 'Digital Footprint Reminder',
            text: 'Every post, comment, search, and upload leaves a Digital Footprint — a permanent trail of your online activity. Think carefully before posting anything publicly, as deleted content may still be screenshot or archived.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 2: INTELLECTUAL PROPERTY RIGHTS (IPR) & SOFTWARE PIRACY
    // =========================================================================
    {
      id: 'c9-ethics-ipr-piracy',
      title: '2. Intellectual Property Rights (Copyright, Patent, Trademark) & Software Piracy',
      readTime: '10 min read',
      blocks: [
        {
          heading: 'What are Intellectual Property Rights (IPR)?',
          paragraphs: [
            'Intellectual Property (IP) refers to intangible creations of the human mind — such as books, music, artwork, inventions, logos, designs, algorithms, and computer software.',
            'Intellectual Property Rights (IPR) are the legal protections granted to creators and inventors, giving them exclusive control over how their creations are used, copied, distributed, or monetized for a specified period. In computing, IP protection prevents unauthorized use of software and digital creations, encouraging innovation and fair competition.',
          ],
        },
        {
          heading: 'Three Main Pillars of IPR: Copyright, Patent & Trademark',
          table: {
            headers: ['IPR Type', 'What It Protects', 'Role in Computing & Business', 'Examples'],
            rows: [
              [
                'Copyright (©)',
                'Original creative and literary expressions (books, music, art, videos, software code).',
                'Protects software source code, compiled object code, user manuals, and UI design against unauthorized copying or redistribution; ensures creators are compensated.',
                'Java textbooks, video games, OS source code, songs, movies.',
              ],
              [
                'Patent',
                'Novel, inventive, and useful inventions, machines, or technical processes.',
                'Grants the inventor exclusive legal rights to make, use, or sell an invention for a limited period, encouraging research and technological innovation.',
                'New microchip architecture, hardware devices, novel technical methods.',
              ],
              [
                'Trademark (™ / ®)',
                'Distinctive symbols, brand names, logos, icons, or slogans.',
                'Establishes unique brand identity and prevents other businesses from using confusingly similar marks — avoiding consumer confusion and unfair competition.',
                'Apple logo, Google wordmark, Nike swoosh, Java coffee-cup logo.',
              ],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Quick Exam Distinction: Plagiarism vs Copyright Infringement',
            text: 'Plagiarism is an ETHICAL violation — copying someone else’s ideas, text, or code and presenting it as your own without giving credit (even if the work is free). Copyright Infringement is a LEGAL violation — reproducing, distributing, or profiting from copyrighted material without the owner’s permission.',
          },
        },
        {
          heading: 'Software Piracy: Meaning, Types & Risks',
          paragraphs: [
            'Software Piracy is the unauthorized copying, downloading, sharing, installation, or commercial sale of copyrighted software without a valid license. It directly violates Intellectual Property laws.',
          ],
          table: {
            headers: ['Type of Software Piracy', 'How It Happens'],
            rows: [
              ['Softlifting', 'Buying a single-user software license and installing it on multiple computers beyond the allowed limit.'],
              ['Hard-Disk Loading', 'Computer dealers pre-installing unlicensed/pirated copies of an OS or software onto new PCs to boost sales.'],
              ['Counterfeiting', 'Illegally duplicating and packaging copyrighted software CDs/DVDs/keys to look like genuine retail copies.'],
              ['Online / Internet Piracy', 'Downloading or sharing cracked software, keygens, or unlicensed installers via torrents or unauthorized websites.'],
              ['Client-Server Overuse', 'More users on a network simultaneously running a central copy of software than the network license allows.'],
            ],
          },
          bullets: [
            'Why Software Piracy Is Harmful: (1) Causes heavy revenue losses to developers and discourages innovation, (2) Exposes users to hidden malware/viruses bundled inside "cracked" installers, (3) Offers zero official security updates or technical support, and (4) Carries legal penalties and fines.',
          ],
        },
        {
          heading: 'Ways to Prevent & Avoid Software Piracy',
          steps: [
            'Use Licensed or Legitimate Free/Open-Source Software: Always buy genuine software licenses or switch to legal open-source alternatives (e.g., LibreOffice, GIMP, BlueJ, Linux).',
            'Implement DRM (Digital Rights Management): Technical protection mechanisms (product keys, online activation, encryption) that restrict how software or digital media can be copied, shared, or accessed.',
            'User Education & Awareness: Teaching students and organizations about ethical computing, IPR laws, and the security dangers of pirated software encourages responsible behaviour.',
            'Software Audits & Strong Legal Enforcement: Organizations conduct regular license audits, and governments enforce strict anti-piracy penalties.',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 3: DATA PROTECTION ON THE INTERNET, PRIVACY, COOKIES, DPA & GDPR
    // =========================================================================
    {
      id: 'c9-ethics-data-protection',
      title: '3. Data Protection on the Internet, Privacy, Encryption, Cookies, DPA 1998 & GDPR',
      readTime: '9 min read',
      blocks: [
        {
          heading: 'Right to Privacy & Data Protection on the Internet',
          paragraphs: [
            'Digital Privacy is an individual’s right to control how their personal information — such as name, address, phone number, location history, browsing habits, and financial records — is collected, stored, processed, and shared online.',
            'Data Protection refers to the technical safeguards and legal frameworks designed to keep personal information secure from unauthorized access, theft, alteration, or misuse on the internet.',
          ],
          bullets: [
            'Encryption: Converts readable plain data (plaintext) into an unreadable scrambled format (ciphertext) using a secret key so that only authorized parties can decrypt and read it. Websites using HTTPS (padlock icon) encrypt data in transit.',
            'Cookies: Small text files stored on a user’s computer/browser by websites to remember login sessions, preferences, or shopping carts. Third-party tracking cookies raise privacy concerns by monitoring browsing habits across sites — users must be informed and given control to accept, manage, or clear cookies.',
            'Personal Safeguards Online: Use strong unique passwords, enable Two-Factor Authentication (2FA), avoid clicking suspicious links, check for HTTPS before entering sensitive details, review app permissions, and limit oversharing on social media.',
          ],
        },
        {
          heading: 'Data Protection Laws: DPA 1998, DPA 2018 & GDPR',
          paragraphs: [
            'Governments enact data protection legislation to hold organizations legally accountable for how they handle personal records.',
          ],
          table: {
            headers: ['Legislation', 'Region & Era', 'Core Purpose & Individual Rights'],
            rows: [
              [
                'Data Protection Act (DPA) 1998',
                'United Kingdom (1998)',
                'Ensured lawful, fair, secure, and transparent processing, storage, and sharing of personal data. Gave individuals the right to access data held about them and request corrections to inaccuracies. Set the foundation for modern privacy laws.',
              ],
              [
                'GDPR (General Data Protection Regulation) & DPA 2018',
                'European Union & UK (2018 — Replaced DPA 1998)',
                'Provides updated, much stricter data privacy rules: mandates explicit user consent, grants the right to access, correct, or erase ("right to be forgotten") personal data, and imposes heavy financial penalties on non-compliant organizations.',
              ],
              [
                'Information Technology (IT) Act, 2000 (Amended 2008) & DPDP Act, 2023',
                'India',
                'India’s primary cyber law framework recognizing electronic records, penalizing hacking, identity theft, and cybercrime (IT Act 2000), and protecting digital personal data with user consent (Digital Personal Data Protection Act, 2023).',
              ],
            ],
          },
          callout: {
            type: 'tip',
            title: 'Key Principles Behind DPA 1998 & Modern Privacy Laws',
            text: 'Personal data collected by any organization must be: (1) Processed fairly and lawfully, (2) Collected only for specific lawful purposes, (3) Accurate and kept up to date, (4) Not kept longer than necessary, and (5) Kept secure against unauthorized access or accidental loss.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 4: SPAM, PHISHING & SOCIAL ENGINEERING
    // =========================================================================
    {
      id: 'c9-ethics-spam-phishing',
      title: '4. Spam, Phishing & Social Engineering (How They Work & How to Stop Them)',
      readTime: '8 min read',
      blocks: [
        {
          heading: 'Spam & Ways to Stop Spam',
          paragraphs: [
            'Spam refers to unsolicited, irrelevant, or repetitive bulk messages sent electronically — most commonly through email, SMS, or messaging apps — typically for unwanted advertising or scams.',
          ],
          bullets: [
            'Why Spam Is a Problem: Clutters inboxes, wastes user time, consumes network bandwidth and storage resources, undermines productivity, and frequently serves as a carrier for malware attachments or phishing links.',
            'How Spam Filters Work: Automated spam filters analyze email content (suspicious keywords), sender reputation/IP details, and bulk sending patterns to detect and divert unwanted messages away from the primary inbox.',
            'Ways to Stop & Reduce Spam: (1) Enable and maintain spam filters, (2) Block suspicious senders, (3) Avoid posting your personal email address on public websites or forums, (4) Never reply to or click links inside spam emails, and (5) Use the "Report Spam" button so email providers can train their filters to block future attacks from similar sources.',
          ],
        },
        {
          heading: 'Social Engineering & Phishing Attacks',
          paragraphs: [
            'Social Engineering is the psychological manipulation of people into divulging confidential information (passwords, OTPs, bank details) or performing unsafe actions — exploiting human trust, fear, or urgency instead of technical software flaws.',
            'Phishing is the most common social engineering cyberattack. Attackers send fraudulent emails, SMS (smishing), or phone calls (vishing) disguised as trusted institutions — such as banks, schools, or delivery services — to steal credentials or funds.',
          ],
          codeTitle: 'Typical Four-Step Lifecycle of a Phishing Attack',
          code: `1. Fake Lure         ->  Attacker sends an email/SMS mimicking a trusted bank or site
       |
       v
2. Urgent Hook       ->  Message creates panic ("Your account will be suspended in 1 hour!")
       |
       v
3. Fake Website      ->  Victim clicks the disguised link & enters password / OTP / card details
       |
       v
4. Data / Fund Theft ->  Attacker captures credentials and hijacks the account or money`,
          bullets: [
            'Common Phishing Red Flags: (1) Artificial urgency or threats, (2) Misspelled or mismatched sender addresses / website URLs (e.g., paypa1-verify.com), (3) Generic impersonal greetings ("Dear Customer"), (4) Unexpected attachments (.exe, .zip), and (5) Any request asking for your password, PIN, or OTP.',
          ],
        },
        {
          heading: 'Spam vs Phishing (High-Frequency ICSE Comparison)',
          table: {
            headers: ['Feature', 'Spam', 'Phishing'],
            rows: [
              ['Primary Goal', 'Unsolicited mass advertising, promotions, or bulk messaging.', 'Deception and theft of sensitive credentials (passwords, OTPs, banking info).'],
              ['Technique Used', 'Mass automated distribution to huge lists of addresses.', 'Social engineering — impersonating a trusted organization or person.'],
              ['Impact / Severity', 'Mainly a nuisance wasting time and bandwidth (though can contain scams).', 'Directly dangerous — causes identity theft, account hijacking, and financial loss.'],
            ],
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 5: CYBERCRIME, HACKING, CYBER CRIMINALS & MALICIOUS CODE
    // =========================================================================
    {
      id: 'c9-ethics-cybercrime-hacking-malware',
      title: '5. Cybercrime, Hacking, Cyber Criminals & Malicious Code (Malware)',
      readTime: '11 min read',
      blocks: [
        {
          heading: 'Cybercrime & Categories of Cyber Criminals',
          paragraphs: [
            'Cybercrime encompasses any illegal activity carried out using computers, digital devices, or the internet — including hacking, online financial fraud, identity theft, phishing, ransomware attacks, data breaches, software piracy, and cyberbullying.',
            'Why Cybercrimes Occur: Financial gain, theft of intellectual property or trade secrets, revenge/retaliation, political/ideological motives, curiosity, or taking advantage of weak security systems.',
          ],
          table: {
            headers: ['Category of Cyber Criminal', 'Description & Motivation'],
            rows: [
              ['Organized Hackers', 'Coordinated groups working together to launch sophisticated, large-scale cyberattacks for financial profit, espionage, or political motives.'],
              ['Professional Hackers (Crackers / Black Hats)', 'Highly skilled individuals who break into systems for monetary gain, data theft, or corporate espionage — often operating on the dark web.'],
              ['Discontent (Disgruntled) Employees', 'Insiders who abuse their authorized workplace access to leak sensitive data or sabotage systems as retaliation against their employer.'],
            ],
          },
          bullets: [
            'Protecting Organizations Against Insider Threats: Enforce strict role-based access controls (least privilege), revoke access immediately when employees leave, monitor unusual activity, and foster a fair, positive workplace culture.',
          ],
        },
        {
          heading: 'Hacking: Ethical Hacking vs Malicious Hacking',
          paragraphs: [
            'Hacking is the process of gaining access to or manipulating computer systems, networks, or data. Whether hacking is legal or criminal depends completely on authorization (permission) and intent.',
          ],
          table: {
            headers: ['Hacker Type', 'Authorization & Intent', 'Goal'],
            rows: [
              ['Ethical Hacker (White Hat)', 'Authorized — works WITH explicit legal permission from the system owner.', 'Finds and patches security vulnerabilities to strengthen system defenses.'],
              ['Malicious Hacker / Cracker (Black Hat)', 'Unauthorized — breaks into systems illegally WITHOUT permission.', 'Steals sensitive data, installs malware, disrupts services, or demands ransom.'],
              ['Grey Hat Hacker', 'Unauthorized entry, though not always malicious.', 'Finds flaws without permission and may report them (sometimes for a fee) — still legally risky/illegal.'],
            ],
          },
        },
        {
          heading: 'Malicious Intent & Malicious Code (Malware)',
          paragraphs: [
            'Malicious Intent in computing refers to the deliberate creation or deployment of technology to harm individuals or organizations, steal confidential data, demand ransom, or disrupt services.',
            'Malicious Code (Malware — short for Malicious Software) is any software intentionally written to damage, infiltrate, spy on, or exploit a computer system. Malware commonly spreads through infected downloads, email attachments, pirated software, USB drives, or compromised websites.',
          ],
          table: {
            headers: ['Malware Type', 'How It Works & Spreads', 'Key Damage Caused'],
            rows: [
              ['Virus', 'Attaches itself to a legitimate host file/program; activates and replicates only when the infected host file is opened/run.', 'Corrupts or deletes files, slows performance, crashes OS.'],
              ['Worm', 'Standalone self-replicating program that spreads automatically across networks WITHOUT needing a host file or user click.', 'Consumes huge network bandwidth and system memory, slowing or crashing networks.'],
              ['Trojan Horse', 'Disguises itself as useful or harmless software (e.g., a free game or cracked app); does NOT self-replicate.', 'Opens hidden backdoors allowing attackers to steal passwords or remotely control the PC.'],
              ['Ransomware', 'Encrypts the victim’s important files or locks the entire device, displaying a ransom note demanding payment for decryption.', 'Halts businesses/hospitals and causes permanent data loss if no backups exist.'],
              ['Spyware / Keylogger', 'Secretly monitors user browsing activity or records every keystroke typed on the keyboard.', 'Steals login passwords, banking PINs, and personal messages silently.'],
              ['Adware', 'Displays aggressive, unwanted pop-up advertisements and redirects browser searches.', 'Degrades usability and may track browsing habits or lead to malicious sites.'],
            ],
          },
          callout: {
            type: 'warning',
            title: 'Classic Exam Distinction: Virus vs Worm vs Trojan Horse',
            text: '• Virus: Needs a host file + human action to spread (replicates).\n• Worm: Standalone, spreads automatically over networks (replicates).\n• Trojan Horse: Disguised as legitimate software; does NOT self-replicate.',
          },
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 6: CYBER SECURITY SAFEGUARDS (CIA TRIAD, FIREWALLS) & CYBER LAWS
    // =========================================================================
    {
      id: 'c9-ethics-security-cyberlaws',
      title: '6. Cyber Security Safeguards (CIA Triad, Firewalls, Antivirus) & Cyber Laws',
      readTime: '8 min read',
      blocks: [
        {
          heading: 'The CIA Triad of Cyber Security',
          paragraphs: [
            'Cyber Security is the practice of protecting computers, networks, programs, and data from unauthorized access, theft, damage, or disruption. It rests on three foundational pillars called the CIA Triad:',
          ],
          table: {
            headers: ['Pillar', 'Meaning', 'How It Is Achieved'],
            rows: [
              ['Confidentiality', 'Ensuring sensitive data is accessible ONLY to authorized users.', 'Strong passwords, Two-Factor Authentication (2FA), Encryption, Access controls.'],
              ['Integrity', 'Ensuring data remains accurate, complete, and unaltered by unauthorized parties.', 'Checksums, digital signatures, file permissions, version controls.'],
              ['Availability', 'Ensuring systems and data remain reliable and accessible whenever authorized users need them.', 'Regular backups, redundancy, DDoS protection, timely software updates.'],
            ],
          },
        },
        {
          heading: 'Essential Technical & Human Safeguards',
          bullets: [
            'Firewall: A network security barrier (hardware or software) that monitors and filters incoming and outgoing network traffic based on security rules, blocking unauthorized access.',
            'Updated Antivirus / Anti-Malware Software: Scans files, downloads, and memory to detect, quarantine, and remove viruses, worms, trojans, and ransomware.',
            'Strong Passwords & 2FA: Combine uppercase, lowercase, digits, and symbols (never reuse passwords across accounts), and add a second verification step (OTP / authenticator app).',
            'Regular Software Updates & Backups: Keeping OS and browsers patched closes security vulnerabilities; offline/cloud backups protect against ransomware and hardware failure.',
            'Cyber Security Training & Awareness: Educating employees and students to spot phishing lures, social engineering tricks, and unsafe links is one of the strongest defenses against cyberattacks.',
          ],
        },
        {
          heading: 'Cyber Laws: Purpose, Global Cooperation & Challenges',
          paragraphs: [
            'Cyber Laws (Internet Laws) are legal frameworks created by governments to regulate online activities, recognize electronic transactions, protect intellectual property and user privacy, and punish cybercriminals.',
          ],
          bullets: [
            'How Cyber Laws Combat Cybercrime: They define cyber offences clearly, establish strict legal consequences (fines and imprisonment) to deter offenders, and provide victims with a legal path to justice and compensation.',
            'Need for International Cooperation: Because the internet has no physical borders, an attacker in one country can target victims in another — making international treaties and cross-border law enforcement cooperation essential for tracking and prosecuting offenders.',
            'Key Challenges Faced by Cyber Laws: (1) Jurisdictional conflicts across countries with different legal systems, (2) Rapidly evolving technologies (like AI deepfakes and cryptocurrency) outpacing legislation, (3) Anonymity on the dark web, and (4) Lack of public awareness about reporting cybercrimes.',
            'How Individuals Comply with Cyber Laws: Respect copyright and software licenses, avoid hacking or unauthorized access, practice responsible netiquette, use secure digital practices, and report suspicious cybercrime to authorities.',
          ],
        },
      ],
    },

    // =========================================================================
    // SUBTOPIC 7: COMPLETE PRACTICE BANK (ALL 60 DRIVE Q&AS + 20 MCQS)
    // =========================================================================
    {
      id: 'c9-ethics-practice-bank',
      title: '7. Complete Practice Bank (All 60 Drive Q&As + 20 Board-Style MCQs)',
      readTime: '25 min read',
      blocks: [
        {
          heading: 'Part A: Ethical Issues & Intellectual Property Rights (Drive Q1 – Q10)',
          qa: [
            {
              question: '1. What are ethical issues in computing?',
              answer: 'Ethical issues in computing involve moral challenges such as privacy concerns, data misuse, and ensuring equitable access to technology. They emphasize the responsibility of individuals and organizations to use technology fairly and responsibly.',
            },
            {
              question: '2. Why is privacy an ethical concern in computing?',
              answer: 'Privacy is an ethical concern because personal information can be collected, shared, or misused without consent. This breaches individual autonomy and trust in technology.',
            },
            {
              question: '3. How does the digital divide relate to ethical issues?',
              answer: 'The digital divide refers to unequal access to technology, creating ethical concerns about fairness and opportunity. Bridging this gap is essential for ensuring inclusivity.',
            },
            {
              question: '4. What is the role of software developers in addressing ethical concerns?',
              answer: 'Developers should follow ethical guidelines, such as avoiding biased algorithms and protecting user data. They must prioritize transparency and user trust.',
            },
            {
              question: '5. Why is bias in algorithms an ethical issue?',
              answer: 'Biased algorithms can perpetuate discrimination by unfairly favouring or disadvantaging certain groups. Ethical development ensures fairness and inclusivity in technology.',
            },
            {
              question: '6. What is a trademark in intellectual property?',
              answer: 'A trademark is a symbol, name, or logo that identifies a brand or product. It helps businesses protect their identity and prevent misuse by others.',
            },
            {
              question: '7. What is the purpose of copyright?',
              answer: 'Copyright protects the original work of creators like books, music, and software. It ensures they control how their work is used and are compensated for their efforts.',
            },
            {
              question: '8. What does a patent protect?',
              answer: 'A patent protects inventions, granting the creator exclusive rights to use, produce, or sell the invention. It encourages innovation by safeguarding creators’ interests.',
            },
            {
              question: '9. How do trademarks prevent business conflicts?',
              answer: 'Trademarks establish brand identity, preventing other businesses from using similar marks. This avoids consumer confusion and unfair competition.',
            },
            {
              question: '10. Why is intellectual property protection important in computing?',
              answer: 'IP protection prevents unauthorized use of software, algorithms, and other digital creations. It supports innovation and fair competition in the tech industry.',
            },
          ],
        },
        {
          heading: 'Part B: Data Protection on the Internet & DPA 1998 (Drive Q11 – Q20)',
          qa: [
            {
              question: '11. What is data protection on the internet?',
              answer: 'Data protection ensures personal information is secure from unauthorized access or misuse. It is crucial for maintaining user privacy and trust online.',
            },
            {
              question: '12. How can encryption help in data protection?',
              answer: 'Encryption converts data into unreadable formats, making it accessible only to authorized parties. It safeguards sensitive information from hackers.',
            },
            {
              question: '13. What are cookies, and how do they relate to data protection?',
              answer: 'Cookies store user information on websites, raising data protection concerns. Users must be informed and have control over how cookies track their data.',
            },
            {
              question: '14. What is the role of GDPR in data protection?',
              answer: 'The General Data Protection Regulation (GDPR) enforces strict data privacy rules, giving individuals control over their data and penalizing non-compliant organizations.',
            },
            {
              question: '15. How can individuals protect their data on the internet?',
              answer: 'Using strong passwords, enabling two-factor authentication, and avoiding suspicious links can protect personal data online.',
            },
            {
              question: '16. What is the Data Protection Act (DPA) 1998?',
              answer: 'The DPA 1998 was a UK law ensuring the lawful processing, storage, and sharing of personal data. It aimed to protect individual privacy.',
            },
            {
              question: '17. What rights did the DPA 1998 give to individuals?',
              answer: 'The Act allowed individuals to access their data held by organizations and request corrections to inaccuracies.',
            },
            {
              question: '18. How does the DPA 1998 protect personal data?',
              answer: 'It required organizations to handle data fairly, securely, and transparently, ensuring proper use and protection against misuse.',
            },
            {
              question: '19. What replaced the DPA 1998?',
              answer: 'The DPA 2018 and GDPR replaced the DPA 1998, providing updated and stronger data protection regulations.',
            },
            {
              question: '20. Why was the DPA 1998 significant?',
              answer: 'It set the foundation for modern data protection laws, addressing the growing concerns about personal data misuse in the digital age.',
            },
          ],
        },
        {
          heading: 'Part C: Spam & Software Piracy (Drive Q21 – Q30)',
          qa: [
            {
              question: '21. What is spam?',
              answer: 'Spam refers to unsolicited messages, often emails, sent in bulk. It disrupts communication and may carry malicious content.',
            },
            {
              question: '22. Why is spam a problem?',
              answer: 'Spam wastes time, consumes resources, and can spread malware or phishing attacks. It undermines productivity and security.',
            },
            {
              question: '23. What are some ways to stop spam?',
              answer: 'Using spam filters, blocking suspicious senders, and avoiding sharing email addresses publicly can help reduce spam.',
            },
            {
              question: '24. How do spam filters work?',
              answer: 'Spam filters analyze email content, sender details, and patterns to detect and block unwanted messages. They help maintain clean inboxes.',
            },
            {
              question: '25. Why should individuals report spam?',
              answer: 'Reporting spam helps email providers improve filters and prevent future spam from similar sources.',
            },
            {
              question: '26. What is software piracy?',
              answer: 'Software piracy is the unauthorized copying, distribution, or use of software. It violates intellectual property laws.',
            },
            {
              question: '27. Why is software piracy a problem?',
              answer: 'Piracy leads to revenue losses for developers and may expose users to malware from untrusted sources.',
            },
            {
              question: '28. How can piracy be avoided?',
              answer: 'Using licensed software, promoting awareness about piracy’s consequences, and implementing DRM (Digital Rights Management) can prevent piracy.',
            },
            {
              question: '29. What is the role of DRM in preventing piracy?',
              answer: 'DRM restricts how software or digital content can be accessed, copied, or shared, protecting creators from piracy.',
            },
            {
              question: '30. How does education help reduce piracy?',
              answer: 'Educating users about ethical computing and the risks of pirated software encourages responsible behaviour and reduces piracy rates.',
            },
          ],
        },
        {
          heading: 'Part D: Cybercrime, Hacking & Malicious Code (Drive Q31 – Q45)',
          qa: [
            {
              question: '31. What is cybercrime?',
              answer: 'Cybercrime involves illegal activities conducted online, such as hacking, fraud, or identity theft.',
            },
            {
              question: '32. What are some common examples of cybercrime?',
              answer: 'Common examples include phishing attacks, ransomware, data breaches, and online scams.',
            },
            {
              question: '33. Why do cybercrimes occur?',
              answer: 'Cybercrimes occur due to financial motives, political agendas, or malicious intent. Weak security systems also enable such crimes.',
            },
            {
              question: '34. Who are cyber criminals?',
              answer: 'Cyber criminals can be organized hacking groups, professional hackers, or disgruntled employees exploiting vulnerabilities.',
            },
            {
              question: '35. How can individuals prevent cybercrimes?',
              answer: 'By using strong security practices like firewalls, regular software updates, and avoiding suspicious links, individuals can minimize the risk of cybercrime.',
            },
            {
              question: '36. What is hacking?',
              answer: 'Hacking is the unauthorized access to or manipulation of computer systems. It can be done for ethical (with permission) or malicious purposes.',
            },
            {
              question: '37. What are the reasons for hacking?',
              answer: 'Reasons include financial gain, political motives, curiosity, or the intent to cause harm.',
            },
            {
              question: '38. What is the difference between ethical hacking and malicious hacking?',
              answer: 'Ethical hacking is done with permission to improve security, while malicious hacking aims to exploit or damage systems.',
            },
            {
              question: '39. How can organizations prevent hacking?',
              answer: 'Organizations can implement strong security protocols, conduct regular audits, and train employees to recognize threats.',
            },
            {
              question: '40. What is the role of firewalls in preventing hacking?',
              answer: 'Firewalls monitor and control network traffic, blocking unauthorized access to systems.',
            },
            {
              question: '41. What is malicious intent in computing?',
              answer: 'Malicious intent refers to the deliberate creation or use of technology to harm others, steal data, or disrupt systems.',
            },
            {
              question: '42. What is malicious code?',
              answer: 'Malicious code is software designed to harm or exploit systems, such as viruses, worms, and ransomware.',
            },
            {
              question: '43. How does malware spread?',
              answer: 'Malware spreads through infected files, emails, or websites, exploiting user trust and system vulnerabilities.',
            },
            {
              question: '44. Why do attackers create malicious code?',
              answer: 'Attackers create malicious code to steal data, disrupt services, demand ransoms, or achieve personal or political goals.',
            },
            {
              question: '45. How can malicious code be prevented?',
              answer: 'Using updated antivirus software, avoiding suspicious downloads, and enabling firewalls can prevent malicious code.',
            },
          ],
        },
        {
          heading: 'Part E: Cyber Criminals, Cyber Laws & Miscellaneous (Drive Q46 – Q60)',
          qa: [
            {
              question: '46. Who are organized hackers?',
              answer: 'Organized hackers are groups that work together to execute sophisticated cyberattacks, often for financial or political motives.',
            },
            {
              question: '47. What are professional hackers?',
              answer: 'Professional hackers are skilled individuals who exploit systems for monetary gain, often working on the dark web.',
            },
            {
              question: '48. What role do discontent employees play in cybercrime?',
              answer: 'Discontent employees may leak sensitive data or sabotage systems as an act of retaliation against their employers.',
            },
            {
              question: '49. Why do professional hackers target organizations?',
              answer: 'Professional hackers target organizations for financial gains, intellectual property theft, or espionage.',
            },
            {
              question: '50. How can companies protect themselves from insider threats?',
              answer: 'Companies can implement strict access controls, monitor employee activity, and promote a positive work environment.',
            },
            {
              question: '51. What is the purpose of cyber laws?',
              answer: 'Cyber laws regulate online activities, ensuring digital security and protecting users from cybercrimes.',
            },
            {
              question: '52. How do cyber laws help in combating cybercrime?',
              answer: 'Cyber laws establish legal consequences for cybercrimes, deterring criminals and providing victims with a path to justice.',
            },
            {
              question: '53. Why is international cooperation important in cyber laws?',
              answer: 'Cybercrimes often cross borders, making international cooperation essential for enforcing laws and tracking offenders.',
            },
            {
              question: '54. What challenges do cyber laws face?',
              answer: 'Cyber laws face challenges like jurisdictional conflicts, lack of awareness, and rapidly evolving technologies.',
            },
            {
              question: '55. How can individuals comply with cyber laws?',
              answer: 'Individuals can comply by respecting intellectual property, using secure practices, and avoiding illegal online activities.',
            },
            {
              question: '56. What motivates cyber criminals?',
              answer: 'Cyber criminals are often motivated by financial gain, revenge, or ideological beliefs.',
            },
            {
              question: '57. What is phishing, and why is it dangerous?',
              answer: 'Phishing involves tricking individuals into revealing sensitive information. It leads to identity theft and financial losses.',
            },
            {
              question: '58. What is ransomware?',
              answer: 'Ransomware encrypts a victim’s data and demands payment for decryption. It disrupts businesses and endangers data.',
            },
            {
              question: '59. How does social engineering relate to cybercrime?',
              answer: 'Social engineering manipulates individuals into divulging confidential information, exploiting human trust instead of technical vulnerabilities.',
            },
            {
              question: '60. Why is cyber security training important?',
              answer: 'Training raises awareness about threats, teaching individuals how to recognize and prevent cyberattacks, reducing risks.',
            },
          ],
        },
        {
          heading: 'Part F: 20 Board-Style Practice MCQs (Computing & Ethics)',
          qa: [
            {
              question: 'MCQ 1. Which IPR mechanism protects a company’s brand logo, name, or slogan?\n(a) Patent   (b) Copyright   (c) Trademark   (d) DRM',
              answer: 'Correct Option: (c) Trademark.',
            },
            {
              question: 'MCQ 2. Software source code, books, and music are legally protected primarily under:\n(a) Trademark   (b) Copyright   (c) Patent   (d) Firewall',
              answer: 'Correct Option: (b) Copyright.',
            },
            {
              question: 'MCQ 3. Exclusive legal rights granted to an inventor to make, use, or sell a new invention are protected by a:\n(a) Patent   (b) Cookie   (c) Copyright   (d) License',
              answer: 'Correct Option: (a) Patent.',
            },
            {
              question: 'MCQ 4. Unequal access to digital technology and the internet across different sections of society is called:\n(a) Digital Footprint   (b) Digital Divide   (c) Cyber Partition   (d) Netiquette',
              answer: 'Correct Option: (b) Digital Divide.',
            },
            {
              question: 'MCQ 5. Converting readable data into an unreadable scrambled format so only authorized users can read it is called:\n(a) Decryption   (b) Compression   (c) Encryption   (d) Phishing',
              answer: 'Correct Option: (c) Encryption.',
            },
            {
              question: 'MCQ 6. Small text files stored by websites on a user’s browser to save preferences or track browsing activity are:\n(a) Worms   (b) Cookies   (c) Firewalls   (d) Patches',
              answer: 'Correct Option: (b) Cookies.',
            },
            {
              question: 'MCQ 7. GDPR stands for:\n(a) Global Digital Privacy Rule   (b) General Data Protection Regulation   (c) Government Data Protection Rights   (d) General Digital Policy Rules',
              answer: 'Correct Option: (b) General Data Protection Regulation.',
            },
            {
              question: 'MCQ 8. Which regulations replaced the UK Data Protection Act (DPA) 1998?\n(a) IT Act 2000   (b) DPA 2018 and GDPR   (c) Copyright Act 1957   (d) Cyber Security Act 2010',
              answer: 'Correct Option: (b) DPA 2018 and GDPR.',
            },
            {
              question: 'MCQ 9. Unsolicited bulk emails or messages sent repeatedly over the internet are known as:\n(a) Spyware   (b) Spam   (c) Cookies   (d) Plagiarism',
              answer: 'Correct Option: (b) Spam.',
            },
            {
              question: 'MCQ 10. Unauthorized copying, sharing, or installation of copyrighted software is called:\n(a) Software Piracy   (b) Ethical Hacking   (c) Netiquette   (d) Encryption',
              answer: 'Correct Option: (a) Software Piracy.',
            },
            {
              question: 'MCQ 11. In anti-piracy protection, DRM stands for:\n(a) Data Recovery Mode   (b) Digital Rights Management   (c) Direct Resource Monitoring   (d) Digital Regulation Method',
              answer: 'Correct Option: (b) Digital Rights Management.',
            },
            {
              question: 'MCQ 12. Buying one single-user software license and installing it on five different computers is called:\n(a) Hard-Disk Loading   (b) Softlifting   (c) Phishing   (d) Spamming',
              answer: 'Correct Option: (b) Softlifting.',
            },
            {
              question: 'MCQ 13. An authorized security expert hired to find and fix vulnerabilities in a system is a:\n(a) Black Hat Hacker   (b) Ethical (White Hat) Hacker   (c) Spammer   (d) Discontent Employee',
              answer: 'Correct Option: (b) Ethical (White Hat) Hacker.',
            },
            {
              question: 'MCQ 14. Which type of malware spreads automatically across networks WITHOUT needing a host file?\n(a) Virus   (b) Worm   (c) Trojan Horse   (d) Adware',
              answer: 'Correct Option: (b) Worm.',
            },
            {
              question: 'MCQ 15. Malware that disguises itself as a legitimate useful program but opens a hidden backdoor is a:\n(a) Trojan Horse   (b) Worm   (c) Spam Filter   (d) Firewall',
              answer: 'Correct Option: (a) Trojan Horse.',
            },
            {
              question: 'MCQ 16. Malware that encrypts a victim’s files and demands payment to unlock them is called:\n(a) Adware   (b) Spyware   (c) Ransomware   (d) Keylogger',
              answer: 'Correct Option: (c) Ransomware.',
            },
            {
              question: 'MCQ 17. Tricking users through fake bank emails or urgent messages to steal passwords or OTPs is called:\n(a) Encryption   (b) Phishing   (c) Softlifting   (d) Netiquette',
              answer: 'Correct Option: (b) Phishing.',
            },
            {
              question: 'MCQ 18. Which security barrier monitors and filters incoming and outgoing network traffic?\n(a) Compiler   (b) Cookie   (c) Firewall   (d) Patent',
              answer: 'Correct Option: (c) Firewall.',
            },
            {
              question: 'MCQ 19. In the CIA Triad of Cyber Security, the "I" stands for:\n(a) Internet   (b) Integrity   (c) Identity   (d) Intelligence',
              answer: 'Correct Option: (b) Integrity (Confidentiality, Integrity, Availability).',
            },
            {
              question: 'MCQ 20. According to good Netiquette, typing an entire message in ALL CAPITAL LETTERS is considered:\n(a) Polite emphasis   (b) Shouting / Rude   (c) Encrypted text   (d) Standard email format',
              answer: 'Correct Option: (b) Shouting / Rude.',
            },
          ],
        },
      ],
    },
  ],
};