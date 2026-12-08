export interface ChronicleChapter {
  no: string;
  title: string;
  duration: string;
}

export interface ChronicleItem {
  id: string;
  slug: string;
  catalogNo: string;
  category: string;
  year: string;
  numericYear: number;
  badgeLabel: string;
  subtitle: string;
  title: string;
  spineTitle: string;
  spineColor: string;
  textColor: string;
  metaSpecs: string;
  description: string;
  extendedBody: string;
  image: string;
  gradient: string;
  chapters: ChronicleChapter[];
  relatedLink: string;
  relatedLabel: string;
}

export const CHRONICLES_DATA: ChronicleItem[] = [
  {
    id: "spark-2025",
    slug: "spark-2025",
    catalogNo: "KR-001",
    category: "INNOVATION SYMPOSIA",
    year: "2025-26",
    numericYear: 2026,
    badgeLabel: "SPARK 2026",
    subtitle: "Inter-Collegiate Technology & Business Forum",
    title: "SPARK Innovation Festival Grand Finale",
    spineTitle: "SPARK Innovation Festival",
    spineColor: "#D97706", // Amber / Marigold
    textColor: "#000000",
    metaSpecs: "8 CLUSTERS / 42 PROTOTYPES / JURY TROPHY",
    description:
      "Our flagship annual inter-collegiate technology & business model forum. Undergraduates present working prototypes in AI algorithms, sustainable agriculture, and solar clean-tech.",
    extendedBody:
      "Held in the central auditorium, SPARK 2026 brought together over 35 collegiate teams across southern Tamil Nadu. Scholars demonstrated full-stack IoT devices, low-cost drone irrigation prototypes, and generative neural language applications evaluated by senior industry CTOs and venture incubators.",
    image: "/images/campus/computer-lab.png",
    gradient: "from-[#021B4E] via-[#0334A0] to-[#011236]",
    chapters: [
      { no: "01", title: "AI Algorithm Prototypes & Code Submissions", duration: "Day 1 • Keynote" },
      { no: "02", title: "Sustainable Agri-Tech & Solar Solutions", duration: "Day 1 • Exhibition" },
      { no: "03", title: "Inter-Collegiate Jury Evaluation & Defense", duration: "Day 2 • Panel" },
      { no: "04", title: "Commercial Viability & Patent Mentorship", duration: "Day 2 • Workshop" },
      { no: "05", title: "Grand Championship Trophy & Cash Honors", duration: "Valedictory" },
    ],
    relatedLink: "/events",
    relatedLabel: "View SPARK Photo Gallery",
  },
  {
    id: "thal-sainik",
    slug: "thal-sainik",
    catalogNo: "KR-002",
    category: "NATIONAL NCC HONORS",
    year: "2025-26",
    numericYear: 2026,
    badgeLabel: "NCC HONORS",
    subtitle: "Tamil Nadu, Puducherry & A&N Directorate",
    title: "Cadet Selection for Prestigious Thal Sainik Camp",
    spineTitle: "Thal Sainik Camp Selection",
    spineColor: "#1E3A8A", // Deep Navy
    textColor: "#FFFFFF",
    metaSpecs: "DIRECTORATE CONTINGENT / 0.22 MARKSMANSHIP / DRILLS",
    description:
      "Following rigorous multi-stage state conditioning trials, KR College NCC cadets achieved selection to represent the Directorate in national competition drills and marksmanship.",
    extendedBody:
      "The All India Thal Sainik Camp (TSC) tests the country's finest NCC cadets across obstacle courses, map reading, tent pitching, and point-blank rifle marksmanship. KR College cadets underwent 45 consecutive days of high-intensity tactical physical conditioning to secure their place in the national contingent.",
    image: "/images/campus/campus-hero.png",
    gradient: "from-[#011236] via-[#022878] to-[#0334A0]",
    chapters: [
      { no: "01", title: "Battalion Elimination Trials & Fitness Screening", duration: "Stage 1" },
      { no: "02", title: "0.22 Deluxe Rifle Marksmanship & Grouping", duration: "Stage 2" },
      { no: "03", title: "Tactical Map Reading & Compass Prismatic Nav", duration: "Stage 3" },
      { no: "04", title: "State Directorate Final Selection Muster", duration: "Stage 4" },
      { no: "05", title: "National Contingent Representation Honors", duration: "New Delhi Camp" },
    ],
    relatedLink: "/clubs/ncc",
    relatedLabel: "Explore KR NCC Unit",
  },
  {
    id: "shinawatra-mou",
    slug: "shinawatra-mou",
    catalogNo: "KR-003",
    category: "GLOBAL ALLIANCE",
    year: "2025-26",
    numericYear: 2026,
    badgeLabel: "THAILAND MOU",
    subtitle: "Shinawatra University, Pathum Thani, Thailand",
    title: "Shinawatra University Bilateral MoU Formalization",
    spineTitle: "Shinawatra Univ Thailand MoU",
    spineColor: "#80142B", // Crimson / Thai Silk
    textColor: "#FFFFFF",
    metaSpecs: "INTERNATIONAL ACCORD / DUAL MOBILITY / FACULTY EXCHANGE",
    description:
      "Signed in Pathum Thani, Thailand during ICIRI 2026. Establishes cross-border research collaboration, international faculty exchanges, and student semester mobility.",
    extendedBody:
      "The bilateral treaty formalizes collaborative academic programs between KR Arts and Science College and Shinawatra University (SIU). The treaty facilitates semester-abroad credits for commerce, management, and computing majors, alongside joint international symposium publications and co-supervised dissertation committees.",
    image: "/images/events/thailand-mou-iciri.jpg",
    gradient: "from-[#021B4E] via-[#011A50] to-[#C59B27]",
    chapters: [
      { no: "01", title: "ICIRI 2026 International Delegation Plenary", duration: "Session 1" },
      { no: "02", title: "Bilateral Academic Framework Review", duration: "Protocol" },
      { no: "03", title: "MoU Signing Ceremony at SIU Campus", duration: "Signing" },
      { no: "04", title: "Student Semester Exchange Architecture", duration: "Curriculum" },
      { no: "05", title: "Joint Faculty Research & Co-Author Agreements", duration: "MOU Annex" },
    ],
    relatedLink: "/events/thailand-mou",
    relatedLabel: "Read Complete Thailand Accord",
  },
  {
    id: "placement-drive",
    slug: "placement-drive",
    catalogNo: "KR-004",
    category: "PLACEMENT MILESTONE",
    year: "2025-26",
    numericYear: 2026,
    badgeLabel: "100% PLACED",
    subtitle: "Inaugural Batch Corporate Recruitments",
    title: "Inaugural Batch 100% Placement Achievement",
    spineTitle: "100% Placement Milestone",
    spineColor: "#0F4C3A", // Forest Emerald
    textColor: "#FFFFFF",
    metaSpecs: "18/18 CANDIDATES / 70+ CONFIRMED OFFERS / 7 CORPORATES",
    description:
      "All 18 graduating applicants received verifiable offer letters totaling 70+ placement confirmations across 7 leading corporate firms in tech, logistics, and retail banking.",
    extendedBody:
      "Demonstrating institutional dedication to student employability, the Department of Training & Placement facilitated on-campus recruitment drives spanning leading enterprise employers. Graduates secured roles in software engineering, supply chain management, banking operations, and digital marketing.",
    image: "/images/campus/computer-lab.png",
    gradient: "from-[#0334A0] via-[#021B4E] to-[#F5B83D]",
    chapters: [
      { no: "01", title: "Aptitude & Soft-Skill Finishing School Immersion", duration: "Month 1" },
      { no: "02", title: "Corporate On-Campus Day-1 Technical Drives", duration: "Month 2" },
      { no: "03", title: "Multiple Offer Rounds & HR Appraisals", duration: "Week 3" },
      { no: "04", title: "100% Placement Offer Letter Presentation Ceremony", duration: "Muster" },
      { no: "05", title: "Corporate Induction & Transition Roadmaps", duration: "Career Start" },
    ],
    relatedLink: "/placements",
    relatedLabel: "Explore Placement Records",
  },
  {
    id: "srivilliputhur-meet",
    slug: "srivilliputhur-meet",
    catalogNo: "KR-005",
    category: "ATHLETICS CHAMPIONSHIP",
    year: "2024-25",
    numericYear: 2025,
    badgeLabel: "ATHLETICS",
    subtitle: "District Athletic Association Championship",
    title: "Srivilliputhur Athletic Meet Overall Championship",
    spineTitle: "Athletics Championship",
    spineColor: "#C2410C", // Terracotta Track
    textColor: "#FFFFFF",
    metaSpecs: "OVERALL TROPHY / 14 GOLD / 9 SILVER / SPRINT RELAY",
    description:
      "College athletes dominated regional track and field meets, bagging multiple gold and silver trophies across 100m sprint, 400m relay, and long jump divisions.",
    extendedBody:
      "KR College athletes swept the podium at the regional inter-collegiate athletics meet. Guided by the Department of Physical Education, our men's and women's contingents secured podium finishes in sprints, middle-distance running, high jump, shot put, and the 4x400m anchor relay.",
    image: "/images/about/campus.jpg",
    gradient: "from-[#0F4C3A] via-[#021B4E] to-[#011236]",
    chapters: [
      { no: "01", title: "100m & 200m Sprint Gold Dominance", duration: "Track 1" },
      { no: "02", title: "4x400m Anchor Relay Regional Record", duration: "Track 2" },
      { no: "03", title: "Long Jump & Triple Jump Podium Sweeps", duration: "Field 1" },
      { no: "04", title: "Shot Put & Discus Heavyweight Medals", duration: "Field 2" },
      { no: "05", title: "Overall Championship Trophy Handover", duration: "Ceremony" },
    ],
    relatedLink: "/clubs/sports-club",
    relatedLabel: "View Sports Club Achievements",
  },
  {
    id: "airport-visit",
    slug: "airport-visit",
    catalogNo: "KR-006",
    category: "AVIATION MANAGEMENT",
    year: "2024-25",
    numericYear: 2025,
    badgeLabel: "AVIATION TOUR",
    subtitle: "Madurai International Airport Protocols",
    title: "Madurai Airport Operational Training Immersion",
    spineTitle: "Aviation Airport Immersion",
    spineColor: "#0284C7", // Aviation Sky Blue
    textColor: "#FFFFFF",
    metaSpecs: "TERMINAL PASS / CARGO LOGISTICS / ATC VISITATION",
    description:
      "BBA Aviation scholars received direct field insight into passenger ticketing terminals, cargo air logistics, and security protocol systems from airport officials.",
    extendedBody:
      "In collaboration with airport authorities, aviation students walked through live airside operations, ramp safety management, baggage screening, customs declarations, and air traffic communication systems, transforming textbook theory into real-world operational mastery.",
    image: "/images/campus/campus-hero.png",
    gradient: "from-[#1A4FBF] via-[#021B4E] to-[#0334A0]",
    chapters: [
      { no: "01", title: "Airside Passenger Check-In & Gate Operations", duration: "Module 1" },
      { no: "02", title: "Baggage Sorting & High-Speed Conveyor Security", duration: "Module 2" },
      { no: "03", title: "Air Cargo Palletization & Dangerous Goods Rules", duration: "Module 3" },
      { no: "04", title: "Ramp Safety Marshalling & Aircraft Turnaround", duration: "Module 4" },
      { no: "05", title: "Briefing by Senior Airport Operations Directors", duration: "Debrief" },
    ],
    relatedLink: "/events/lkp-aviation",
    relatedLabel: "Explore Aviation Immersion",
  },
  {
    id: "decathlon-visit",
    slug: "decathlon-visit",
    catalogNo: "KR-007",
    category: "INDUSTRIAL IMMERSION",
    year: "2024-25",
    numericYear: 2024,
    badgeLabel: "SUPPLY CHAIN",
    subtitle: "Decathlon Global Distribution Logistics Hub",
    title: "Decathlon Global Supply Chain Immersion",
    spineTitle: "Decathlon Supply Chain",
    spineColor: "#4F46E5", // Indigo Supply Chain
    textColor: "#FFFFFF",
    metaSpecs: "RFID SORTING / WAREHOUSE AUTOMATION / ERP FLOW",
    description:
      "Interactive industrial immersion analyzing inventory software architecture, barcode logistics integration, warehouse supply chain automation, and retail management flow.",
    extendedBody:
      "Commerce and computing scholars explored Decathlon's state-of-the-art automated fulfillment hub. The session broke down just-in-time (JIT) stock distribution, RFID conveyor scanning, fleet dispatch coordination, and real-time omnichannel inventory reconciliation.",
    image: "/images/about/skills.jpg",
    gradient: "from-[#011236] via-[#021B4E] to-[#0F4C3A]",
    chapters: [
      { no: "01", title: "Omnichannel Warehouse Architecture Walkthrough", duration: "Logistics 1" },
      { no: "02", title: "Automated RFID Scanning & Pallet Tracking", duration: "Logistics 2" },
      { no: "03", title: "ERP Inventory Replenishment Algorithms", duration: "Logistics 3" },
      { no: "04", title: "Reverse Logistics & Customer Fulfillment", duration: "Logistics 4" },
      { no: "05", title: "Q&A with Global Logistics Operations Lead", duration: "Interactive" },
    ],
    relatedLink: "/academics/commerce",
    relatedLabel: "Explore B.Com Commerce Hub",
  },
  {
    id: "trust-foundation",
    slug: "trust-foundation",
    catalogNo: "KR-008",
    category: "FOUNDATION MILESTONE",
    year: "2022-23",
    numericYear: 2023,
    badgeLabel: "ESTD 2023",
    subtitle: "Madurai Kamaraj University Affiliation",
    title: "Establishment & University Affiliation Clearance",
    spineTitle: "KR Trust Foundation 2023",
    spineColor: "#854D0E", // Heritage Ochre Gold
    textColor: "#FFFFFF",
    metaSpecs: "GOVT CLEARANCE / 10 ACRE CAMPUS / MKU AFFILIATION",
    description:
      "KR Educational and Charitable Trust laid the foundation for KR Arts And Science College in P. Thambipatti, securing official affiliation under Madurai Kamaraj University.",
    extendedBody:
      "Established with the philanthropic vision to deliver world-class higher education to rural and suburban youth in Tamil Nadu, the foundation of KR Arts and Science College marked the inception of cutting-edge computing laboratories, spacious digital lecture halls, and recognized university degree programs.",
    image: "/images/campus/kr_campus.png",
    gradient: "from-[#C59B27] via-[#8B6914] to-[#021B4E]",
    chapters: [
      { no: "01", title: "KR Educational & Charitable Trust Charter", duration: "Founding" },
      { no: "02", title: "P. Thambipatti Campus Master Plan Approval", duration: "Campus" },
      { no: "03", title: "Madurai Kamaraj University Inspection Clearance", duration: "Clearance" },
      { no: "04", title: "Inaugural Batch Admissions & Induction", duration: "Batch 1" },
      { no: "05", title: "Formal Dedication to Higher Learning", duration: "Dedication" },
    ],
    relatedLink: "/#about",
    relatedLabel: "Discover KR Trust History",
  },
];
