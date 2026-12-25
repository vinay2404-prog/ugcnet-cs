import { Topic } from './types';

export const EXTRA_PAPER_1_TOPICS: Topic[] = [
  /* Unit I: Teaching Aptitude */
  {
    id: 'p1-u1-t3',
    unitId: 'p1-u1',
    paper: 'paper1',
    title: 'Factors Affecting Teaching, Learner Traits & Support Systems',
    shortTitle: 'Factors & Support Systems',
    readTimeMinutes: 7,
    weightage: 'Medium',
    summary:
      'Compare adolescent vs adult learner characteristics, instructional factors, and traditional, modern, and ICT-based teaching support systems.',
    keyPoints: [
      'Adolescent learners seek peer validation and structured guidance; adult learners are self-directed and experience-driven.',
      'Key factors affecting teaching include teacher qualification, learner readiness, support material, instructional facilities, and environment.',
      'Support systems span Traditional (blackboard, textbooks), Modern (projectors, models), and ICT-based (LMS, smart boards, simulations).',
    ],
    blocks: [
      { type: 'heading', id: 'adolescent-vs-adult', level: 2, text: 'Adolescent vs Adult Learners' },
      {
        type: 'table',
        caption: 'Key comparison tested in Teaching Aptitude statement questions',
        headers: ['Dimension', 'Adolescent Learner (Pedagogy)', 'Adult Learner (Andragogy)'],
        rows: [
          ['Self-concept', 'Dependent on teacher direction', 'Self-directed and autonomous'],
          ['Prior experience', 'Limited; builds foundational schema', 'Rich reservoir used as learning anchor'],
          ['Motivation', 'Often extrinsic (grades, approval)', 'Mostly intrinsic (growth, mastery)'],
          ['Orientation', 'Subject-centered curriculum', 'Problem-centered & immediately applicable'],
        ],
      },
      { type: 'heading', id: 'support-systems', level: 2, text: 'Teaching Support Systems' },
      {
        type: 'list',
        items: [
          'Traditional: Chalkboards, textbooks, printed charts, workbooks, flash cards.',
          'Modern: Overhead projectors, audio cassettes, working 3D models, laboratory kits.',
          'ICT-Based: Interactive whiteboards, Learning Management Systems (Moodle), virtual labs, MOOCs, and adaptive quizzes.',
        ],
      },
      {
        type: 'callout',
        tone: 'exam',
        title: 'Teacher-Centered vs Learner-Centered Methods',
        body: 'Lecture, demonstration, and TV/video presentation are teacher-centered. Heuristic, project, role-play, and seminar methods are learner-centered.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u1-x1',
        paper: 'paper1',
        unitId: 'p1-u1',
        topicId: 'p1-u1-t3',
        question: 'The art and science of teaching adult self-directed learners is formally termed:',
        options: ['Pedagogy', 'Andragogy', 'Heutagogy', 'Demagogy'],
        correctIndex: 1,
        explanation: 'Malcolm Knowles popularized Andragogy for adult education, distinct from Pedagogy (children) and Heutagogy (self-determined learning).',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit II: Research Aptitude */
  {
    id: 'p1-u2-t2',
    unitId: 'p1-u2',
    paper: 'paper1',
    title: 'Positivism, Post-Positivism & Research Steps',
    shortTitle: 'Paradigms & Research Steps',
    readTimeMinutes: 7,
    weightage: 'High',
    summary:
      'Contrast objective positivist inquiry with critical post-positivism and follow the standard sequence of empirical research.',
    keyPoints: [
      'Positivism emphasizes single objective reality, quantitative measurement, and deductive hypothesis testing.',
      'Post-positivism acknowledges researcher bias and probabilistic truth, integrating both quantitative and qualitative insights.',
      'Standard steps: Problem identification → Literature review → Objectives/Hypothesis → Research design → Data collection → Analysis → Reporting.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Positivism vs Post-Positivism',
        headers: ['Feature', 'Positivism', 'Post-Positivism'],
        rows: [
          ['Nature of reality', 'Single, fully knowable objective reality', 'Objective reality, known only probabilistically'],
          ['Primary approach', 'Strictly quantitative & deductive', 'Mixed quantitative + qualitative; falsification'],
          ['Researcher role', 'Detached, value-free observer', 'Acknowledges background bias & reflexivity'],
          ['Methods', 'Controlled experiments, surveys', 'Quasi-experiments, triangulation, interviews'],
        ],
      },
      { type: 'heading', id: 'steps-seq', level: 2, text: 'Ordered Steps of Research' },
      {
        type: 'list',
        ordered: true,
        items: [
          'Formulating the research problem',
          'Extensive literature review',
          'Developing hypothesis and objectives',
          'Preparing the research design and sampling plan',
          'Collecting data and executing field work',
          'Analyzing data and testing hypotheses',
          'Interpreting findings and writing the thesis/article',
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u2-x1',
        paper: 'paper1',
        unitId: 'p1-u2',
        topicId: 'p1-u2-t2',
        question: 'Which paradigm accepts that human knowledge is conjectural and relies on critical falsification rather than absolute certainty?',
        options: ['Logical Positivism', 'Post-Positivism', 'Solipsism', 'Empiricism alone'],
        correctIndex: 1,
        explanation: 'Post-positivism (associated with Karl Popper) holds that theories can be falsified and refined, recognizing limits of human observation.',
        difficulty: 'Medium',
      },
    ],
  },
  {
    id: 'p1-u2-t3',
    unitId: 'p1-u2',
    paper: 'paper1',
    title: 'Thesis Writing, ICT in Research & Research Ethics',
    shortTitle: 'Writing, ICT & Ethics',
    readTimeMinutes: 7,
    weightage: 'High',
    summary:
      'Review APA vs MLA vs IEEE referencing, thesis structure, ICT tools (SPSS, Zotero, Turnitin), and UGC plagiarism thresholds.',
    keyPoints: [
      'The three classic research misconducts are Fabrication, Falsification, and Plagiarism (FFP).',
      'UGC 2018 plagiarism levels: Level 0 (≤10%), Level 1 (10–40%), Level 2 (40–60%), Level 3 (>60%).',
      'Ethical vulnerability is highest during data collection, analysis/interpretation, and reporting of results.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'UGC Plagiarism Severity Levels (Academic Integrity Regulations)',
        headers: ['Level', 'Similarity Range', 'Penalty Summary'],
        rows: [
          ['Level 0', 'Up to 10%', 'Minor similarities; no penalty'],
          ['Level 1', 'Above 10% to 40%', 'Revise and resubmit within 6 months'],
          ['Level 2', 'Above 40% to 60%', 'Debarred from submitting for 1 year'],
          ['Level 3', 'Above 60%', 'Student registration cancelled'],
        ],
      },
      { type: 'heading', id: 'ict-tools', level: 2, text: 'ICT Tools Across Research Stages' },
      {
        type: 'list',
        items: [
          'Literature Discovery: Google Scholar, Scopus, Web of Science, Shodhganga.',
          'Reference Management: Zotero, Mendeley, EndNote (APA, MLA, IEEE, Chicago).',
          'Statistical Analysis: SPSS, R, Python, Jamovi, NVivo (qualitative coding).',
          'Plagiarism Detection: Turnitin, iThenticate, Ouriginal (Urkund).',
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u2-x2',
        paper: 'paper1',
        unitId: 'p1-u2',
        topicId: 'p1-u2-t3',
        question: 'Making up fake survey responses that were never actually collected is classified as:',
        options: ['Plagiarism', 'Fabrication', 'Falsification', 'Fair use'],
        correctIndex: 1,
        explanation: 'Fabrication means inventing data or results; falsification means manipulating existing materials or omitting inconvenient data.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit III: Comprehension Practice Passage */
  {
    id: 'p1-u3-t2',
    unitId: 'p1-u3',
    paper: 'paper1',
    title: 'Practice Passage: Open-Source Research & Reproducibility',
    shortTitle: 'Practice Passage #1',
    readTimeMinutes: 8,
    weightage: 'High',
    summary:
      'Attempt a full 5-question UGC NET-style reading comprehension passage directly inside the portal with detailed textual explanations.',
    keyPoints: [
      'Cite the exact line supporting each answer rather than relying on general knowledge.',
      'Practice completing 5 passage items within 6 minutes.',
    ],
    blocks: [
      {
        type: 'callout',
        tone: 'tip',
        title: 'Reading Passage',
        body: 'Scientific credibility rests not merely on the novelty of a discovery, but on its reproducibility by independent teams. In computational research, sharing final graphs without underlying code, software versions, and raw datasets creates a "black box" that prevents verification. Although open-source repositories and container tools have lowered the technical barrier to sharing workflows, institutional incentives still reward publication volume over careful documentation. Funding agencies are beginning to mandate data management plans and persistent identifiers, signaling a gradual shift from prestige-driven publishing toward transparent, auditable scholarship. Yet cultural change remains uneven: early-career researchers often hesitate to publish messy scripts for fear of criticism, underscoring the need for collaborative peer review that values incremental clarity over perfection.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u3-x1',
        paper: 'paper1',
        unitId: 'p1-u3',
        topicId: 'p1-u3-t2',
        question: 'According to the passage, what primarily creates a "black box" in computational research?',
        options: [
          'Excessive use of open-source repositories',
          'Publishing final graphs without sharing code, versions, and raw datasets',
          'Mandating persistent identifiers from funding agencies',
          'Hiring too many independent verification teams',
        ],
        correctIndex: 1,
        explanation: 'The second sentence explicitly states that sharing final graphs without underlying code, software versions, and raw datasets creates a black box.',
        difficulty: 'Easy',
      },
      {
        id: 'q-p1-u3-x2',
        paper: 'paper1',
        unitId: 'p1-u3',
        topicId: 'p1-u3-t2',
        question: 'Why do early-career researchers often hesitate to publish their scripts?',
        options: [
          'Software licenses prohibit sharing code',
          'Fear of criticism for messy scripts',
          'Lack of internet access to repositories',
          'Peer reviewers reject open-source code automatically',
        ],
        correctIndex: 1,
        explanation: 'The final sentence directly mentions early-career researchers hesitating due to "fear of criticism" over messy scripts.',
        difficulty: 'Easy',
      },
      {
        id: 'q-p1-u3-x3',
        paper: 'paper1',
        unitId: 'p1-u3',
        topicId: 'p1-u3-t2',
        question: 'What is the overall tone of the author toward open-source workflows?',
        options: ['Dismissive and cynical', 'Measured and supportive', 'Alarmist and hostile', 'Purely nostalgic'],
        correctIndex: 1,
        explanation: 'The author supports transparent scholarship while realistically noting uneven cultural adoption and incentive gaps.',
        difficulty: 'Medium',
      },
    ],
  },

  /* Unit IV: Communication */
  {
    id: 'p1-u4-t2',
    unitId: 'p1-u4',
    paper: 'paper1',
    title: 'Classroom, Intercultural Communication & Mass Media',
    shortTitle: 'Classroom & Mass Media',
    readTimeMinutes: 7,
    weightage: 'Medium',
    summary:
      'Study high- vs low-context intercultural communication, synchronous vs asynchronous classrooms, and major mass media functions.',
    keyPoints: [
      'High-context cultures rely on shared background and implicit cues; low-context cultures rely on explicit verbal wording.',
      'Mass media core functions (Lasswell): Surveillance, Correlation, Cultural Transmission, and Entertainment.',
      'Agenda-setting theory explains how media tells audiences what to think about, not what to think.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Communication Types by Direction & Audience',
        headers: ['Type', 'Channel / Scope', 'Example'],
        rows: [
          ['Intrapersonal', 'Within the self', 'Self-reflection, inner rehearsal'],
          ['Interpersonal', 'Dyadic (2 people)', 'Thesis advisor meeting'],
          ['Group', 'Small shared-goal team', 'Project lab review'],
          ['Intercultural', 'Across cultural contexts', 'International research symposium'],
          ['Mass Communication', 'One-to-many via media', 'Broadcast TV, digital journalism'],
        ],
      },
      {
        type: 'callout',
        tone: 'exam',
        title: '7 Cs of Effective Communication',
        body: 'Clear, Concise, Concrete, Correct, Coherent, Complete, and Courteous — frequently tested as a checklist in Paper 1 MCQs.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u4-x1',
        paper: 'paper1',
        unitId: 'p1-u4',
        topicId: 'p1-u4-t2',
        question: 'Which mass media function describes passing social norms, heritage, and knowledge across generations?',
        options: ['Surveillance', 'Cultural Transmission', 'Gatekeeping', 'Noise Reduction'],
        correctIndex: 1,
        explanation: 'Cultural transmission (socialization) preserves and communicates shared values and knowledge from one generation to the next.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit V: Mathematical Reasoning & Aptitude */
  {
    id: 'p1-u5-t2',
    unitId: 'p1-u5',
    paper: 'paper1',
    title: 'Number/Letter Series, Coding-Decoding & Blood Relations',
    shortTitle: 'Series, Codes & Relations',
    readTimeMinutes: 8,
    weightage: 'High',
    summary:
      'Solve missing-term series, alphabetical shift ciphers, EJOTY position shortcuts, and family-tree blood relation puzzles quickly.',
    keyPoints: [
      'Memorize EJOTY (E=5, J=10, O=15, T=20, Y=25) to index English letters in under a second.',
      'Opposite letter pairs sum to 27 (A↔Z, B↔Y, C↔X, ..., M↔N).',
      'Always test differences, second differences, alternating patterns, and n²±1 / n³±1 cubes on number series.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Common Number Series Pattern Families',
        headers: ['Pattern Type', 'Example Sequence', 'Next Term & Rule'],
        rows: [
          ['Square ± 1', '3, 8, 15, 24, 35', '48 (n² − 1 for n = 2..7)'],
          ['Cube ± n', '0, 6, 24, 60, 120', '210 (n³ − n for n = 1..6)'],
          ['Alternating', '4, 10, 8, 15, 16, 20', '32 (×2 odd terms; +5 even terms)'],
          ['Prime Gaps', '2, 5, 10, 17, 28', '41 (+3, +5, +7, +11, +13)'],
        ],
      },
      {
        type: 'formula',
        title: 'Fraction, Ratio & Weighted Average Rules',
        expression: 'Ratio a:b = ak:bk    |    Weighted Avg = (n₁x₁ + n₂x₂) / (n₁ + n₂)',
        note: 'To compare fractions a/b and c/d quickly, cross-multiply: if ad > bc, then a/b > c/d.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u5-x1',
        paper: 'paper1',
        unitId: 'p1-u5',
        topicId: 'p1-u5-t2',
        question: 'Find the next number in the series: 2, 6, 12, 20, 30, ?',
        options: ['38', '40', '42', '44'],
        correctIndex: 2,
        explanation: 'Terms follow n(n + 1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, so next is 6×7 = 42 (differences +4, +6, +8, +10, +12).',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit VI: Logical Reasoning */
  {
    id: 'p1-u6-t2',
    unitId: 'p1-u6',
    paper: 'paper1',
    title: 'Deductive vs Inductive Arguments, Analogies & Venn Diagrams',
    shortTitle: 'Deduction, Venn & Analogies',
    readTimeMinutes: 7,
    weightage: 'High',
    summary:
      'Distinguish validity vs soundness in deduction, strength vs cogency in induction, and solve categorical syllogisms with Venn diagrams.',
    keyPoints: [
      'Deductive arguments are Valid/Invalid (form) and Sound/Unsound (valid + true premises).',
      'Inductive arguments are Strong/Weak (probability) and Cogent/Uncogent (strong + true premises).',
      'Rule of Three Terms in Syllogism: A valid categorical syllogism has exact Major, Minor, and Middle terms.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Deductive vs Inductive Evaluation',
        headers: ['Criterion', 'Deductive Argument', 'Inductive Argument'],
        rows: [
          ['Direction', 'General rule → Specific conclusion', 'Specific observations → General conclusion'],
          ['Certainty', 'Guaranteed (if valid)', 'Probabilistic'],
          ['Structural quality', 'Valid / Invalid', 'Strong / Weak'],
          ['With true premises', 'Sound / Unsound', 'Cogent / Uncogent'],
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Common Informal Fallacies',
        body: 'Ad Hominem (attacking the person), Straw Man (distorting opponent’s view), Slippery Slope (unjustified chain), Red Herring (distraction), and Hasty Generalization (small sample bias).',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u6-x1',
        paper: 'paper1',
        unitId: 'p1-u6',
        topicId: 'p1-u6-t2',
        question: 'A deductive argument with a valid logical form AND all true premises is strictly called:',
        options: ['Strong', 'Cogent', 'Sound', 'Inductive'],
        correctIndex: 2,
        explanation: 'Soundness requires both formal validity and factually true premises. Cogency is the parallel term for inductive arguments.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit VII: Data Interpretation */
  {
    id: 'p1-u7-t2',
    unitId: 'p1-u7',
    paper: 'paper1',
    title: 'Data Classification, Graph Selection & Data Governance',
    shortTitle: 'Data Types & Governance',
    readTimeMinutes: 6,
    weightage: 'Medium',
    summary:
      'Choose the right chart type for qualitative vs quantitative data and understand principles of data acquisition and governance.',
    keyPoints: [
      'Primary data is collected firsthand (surveys, sensors); secondary data comes from published archives (Census, journals).',
      'Histograms plot continuous frequency distributions with touching bars; bar charts plot discrete categories with gaps.',
      'Data governance covers availability, usability, integrity, privacy, and security compliance across the data lifecycle.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Selecting the Right Graphical Representation',
        headers: ['Data Scenario', 'Best Chart', 'Key Distinction'],
        rows: [
          ['Discrete category totals', 'Bar Chart', 'Bars separated by equal gaps'],
          ['Continuous class intervals', 'Histogram', 'Adjacent bars; area ∝ frequency'],
          ['Trend over time', 'Line Graph', 'Highlights slope & rate of change'],
          ['Part-to-whole composition', 'Pie Chart', '1% = 3.6°; sums to 100%'],
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u7-x1',
        paper: 'paper1',
        unitId: 'p1-u7',
        topicId: 'p1-u7-t2',
        question: 'Which graph uses touching adjacent rectangles to represent frequency of continuous numerical intervals?',
        options: ['Pie chart', 'Histogram', 'Scatter plot', 'Simple bar chart'],
        correctIndex: 1,
        explanation: 'A histogram displays continuous grouped intervals with no gaps between adjacent bars.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit VIII: ICT */
  {
    id: 'p1-u8-t2',
    unitId: 'p1-u8',
    paper: 'paper1',
    title: 'Internet, Intranet, Email Protocols & e-Governance',
    shortTitle: 'Internet, Email & Gov.',
    readTimeMinutes: 7,
    weightage: 'High',
    summary:
      'Compare Internet/Intranet/Extranet, email fields (To/CC/BCC), audio/video conferencing, and G2C/G2B/G2G governance models.',
    keyPoints: [
      'BCC (Blind Carbon Copy) hides recipient addresses from all other recipients, unlike CC.',
      'Intranet is private internal organization access; Extranet selectively extends access to external partners.',
      'Synchronous conferencing (Zoom, Meet) occurs in real time; asynchronous forums allow delayed replies.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Key Memory Units & Email Protocols',
        headers: ['Item', 'Specification', 'Exam Note'],
        rows: [
          ['1 KB / MB / GB / TB', '1024 B / 1024 KB / 1024 MB / 1024 GB', 'Binary IEC prefixes: KiB, MiB, GiB'],
          ['SMTP', 'Simple Mail Transfer Protocol', 'Sending outgoing mail (push)'],
          ['POP3', 'Post Office Protocol v3', 'Downloads & removes from server'],
          ['IMAP', 'Internet Message Access Protocol', 'Syncs folders across devices'],
        ],
      },
      {
        type: 'list',
        items: [
          'G2C (Government to Citizen): DigiLocker, UMANG, e-Hospital, passport portal.',
          'G2B (Government to Business): GST portal, MCA21 filings, e-Procurement.',
          'G2G (Government to Government): e-Office, inter-department registries.',
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u8-x1',
        paper: 'paper1',
        unitId: 'p1-u8',
        topicId: 'p1-u8-t2',
        question: 'When sending a circular email, which field hides recipients’ addresses from one another?',
        options: ['To', 'CC', 'BCC', 'Reply-To'],
        correctIndex: 2,
        explanation: 'BCC (Blind Carbon Copy) protects recipient privacy by concealing their email addresses from everyone else on the thread.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit IX: Environment */
  {
    id: 'p1-u9-t2',
    unitId: 'p1-u9',
    paper: 'paper1',
    title: 'Energy Resources, Natural Hazards & Environmental Acts',
    shortTitle: 'Energy, Hazards & Acts',
    readTimeMinutes: 7,
    weightage: 'High',
    summary:
      'Revise renewable energy targets, disaster management phases, water/air pollution diseases, and India’s landmark environmental legislation.',
    keyPoints: [
      'Key Indian Acts: Wildlife Protection (1972), Water Act (1974), Forest Conservation (1980), Air Act (1981), Environment Protection Act (1986).',
      'Waterborne health impacts: Minamata disease (Mercury), Itai-Itai (Cadmium), Blue Baby Syndrome (Nitrates), Fluorosis (Fluoride).',
      'India’s non-fossil energy commitment includes 500 GW capacity target by 2030.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Landmark Indian Environmental Legislation',
        headers: ['Act', 'Year', 'Core Scope'],
        rows: [
          ['Wildlife Protection Act', '1972', 'Schedules protecting wild flora & fauna; National Parks'],
          ['Water (Prevention & Control) Act', '1974', 'Created CPCB & SPCBs to control water pollution'],
          ['Forest Conservation Act', '1980', 'Restricts deforestation for non-forest projects'],
          ['Air (Prevention & Control) Act', '1981', 'Ambient air quality control & emission limits'],
          ['Environment Protection Act', '1986', 'Umbrella legislation post-Bhopal tragedy'],
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Heavy Metal Disease Pairs (High-Yield)',
        body: 'Mercury → Minamata · Cadmium → Itai-Itai (Ouch-Ouch) · Nitrate → Methemoglobinemia (Blue Baby) · Arsenic → Blackfoot disease.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u9-x1',
        paper: 'paper1',
        unitId: 'p1-u9',
        topicId: 'p1-u9-t2',
        question: 'Which toxic element contamination causes Itai-Itai disease?',
        options: ['Mercury', 'Cadmium', 'Lead', 'Fluoride'],
        correctIndex: 1,
        explanation: 'Cadmium poisoning causes severe bone pain and softening known as Itai-Itai disease (Mercury causes Minamata disease).',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit X: Higher Education */
  {
    id: 'p1-u10-t2',
    unitId: 'p1-u10',
    paper: 'paper1',
    title: 'Oriental, Non-Conventional, Skill & Value Education',
    shortTitle: 'Learning Modes & Values',
    readTimeMinutes: 6,
    weightage: 'Medium',
    summary:
      'Contrast Oriental vs Conventional vs Non-Conventional learning programmes, skill initiatives (NSQF), and constitutional value education.',
    keyPoints: [
      'Oriental institutes preserve classical Indian languages, Indology, Ayurveda, and manuscripts (e.g., Bhandarkar Oriental Research Institute).',
      'Non-conventional programmes include Open/Distance Learning (IGNOU), MOOCs, evening colleges, and credit-transfer pathways.',
      'NSQF (National Skills Qualification Framework) organizes qualifications by 10 levels of knowledge, skills, and aptitude.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Program Categories in Indian Higher Education',
        headers: ['Category', 'Focus', 'Examples'],
        rows: [
          ['Oriental', 'Classical languages, Indology, traditional texts', 'Sanskrit Universities, Madrasa/Vedic centres'],
          ['Conventional', 'Formal campus-based degree tracks', 'B.Sc., M.Sc., B.A., M.Com., Ph.D.'],
          ['Non-Conventional', 'Flexible, open, digital, skill-embedded', 'IGNOU ODL, SWAYAM MOOCs, Community Colleges'],
          ['Professional / Technical', 'Applied career credentials', 'AICTE (Engg/Mgmt), NMC (Med), BCI (Law), NCTE (Ed)'],
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p1-u10-x1',
        paper: 'paper1',
        unitId: 'p1-u10',
        topicId: 'p1-u10-t2',
        question: 'Which statutory council regulates teacher education programmes (such as B.Ed. and M.Ed.) in India?',
        options: ['AICTE', 'NCTE', 'BCI', 'NAAC'],
        correctIndex: 1,
        explanation: 'NCTE (National Council for Teacher Education) sets norms and standards for teacher education courses across India.',
        difficulty: 'Easy',
      },
    ],
  },
];
