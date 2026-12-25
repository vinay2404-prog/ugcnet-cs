import { Topic } from './types';

export const EXTRA_PAPER_2_B: Topic[] = [
  /* Unit 6: Software Engineering */
  {
    id: 'p2-u6-t2',
    unitId: 'p2-u6',
    paper: 'paper2',
    title: 'SDLC Process Models, SRS, Quality (CMM/ISO) & SCM',
    shortTitle: 'SDLC, CMM & SCM',
    readTimeMinutes: 9,
    weightage: 'High',
    summary:
      'Compare Waterfall, Prototyping, Spiral, and Agile/Scrum, validate IEEE 830 SRS properties, and review CMM levels, ISO 9126, and SCM.',
    keyPoints: [
      'Spiral Model (Boehm) explicitly emphasizes iterative risk analysis in every quadrant.',
      'IEEE 830 SRS quality attributes: Correct, Unambiguous, Complete, Consistent, Verifiable, Modifiable, Traceable.',
      'CMM 5 Maturity Levels: Initial → Repeatable → Defined → Managed → Optimizing.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Software Process Models Quick Matrix',
        headers: ['Model', 'Best Fit Scenario', 'Key Strength'],
        rows: [
          ['Waterfall', 'Stable, crystal-clear requirements', 'Simple linear governance & milestones'],
          ['Prototyping', 'Unclear UI or user requirements', 'Early stakeholder validation'],
          ['Spiral', 'Large, high-risk mission projects', 'Explicit risk analysis per loop'],
          ['Agile / Scrum', 'Rapidly evolving product scope', 'Short sprints & continuous delivery'],
        ],
      },
      {
        type: 'list',
        ordered: true,
        items: [
          'Level 1 (Initial): Ad-hoc, chaotic, heroic individual effort.',
          'Level 2 (Repeatable): Basic project management & cost/schedule tracking.',
          'Level 3 (Defined): Standardized organization-wide documented processes.',
          'Level 4 (Managed): Quantitative metrics & statistical process control.',
          'Level 5 (Optimizing): Continuous process improvement & defect prevention.',
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u6-x1',
        paper: 'paper2',
        unitId: 'p2-u6',
        topicId: 'p2-u6-t2',
        question: 'Which SDLC model uniquely incorporates explicit risk analysis as a core quadrant of every iteration?',
        options: ['Classic Waterfall', 'V-Model', 'Spiral Model', 'Big Bang Model'],
        correctIndex: 2,
        explanation: 'Barry Boehm’s Spiral Model loops through Planning, Risk Analysis, Engineering, and Evaluation.',
        difficulty: 'Easy',
      },
    ],
  },
  {
    id: 'p2-u6-t3',
    unitId: 'p2-u6',
    paper: 'paper2',
    title: 'Software Testing Strategies & Function Point Estimation',
    shortTitle: 'Testing & Function Points',
    readTimeMinutes: 8,
    weightage: 'High',
    summary:
      'Master black-box (BVA, Equivalence Partitioning), white-box (Branch/Path coverage), Alpha vs Beta testing, and Function Point calculation.',
    keyPoints: [
      'Coverage subsumption: Path Coverage ⇒ Branch/Decision Coverage ⇒ Statement Coverage.',
      'Alpha testing happens at developer site by internal users; Beta testing happens at customer site without developers.',
      'Boundary Value Analysis (BVA) tests min, min+1, nominal, max−1, max because defects cluster at input boundaries.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Black-Box vs White-Box Testing',
        headers: ['Aspect', 'Black-Box (Functional)', 'White-Box (Structural)'],
        rows: [
          ['Code visibility', 'Not required (spec-based)', 'Full internal control-flow access'],
          ['Key techniques', 'Equivalence Partitioning, BVA, Cause-Effect', 'Statement, Branch, Path, Mutation'],
          ['Typical levels', 'System & Acceptance testing', 'Unit & Integration testing'],
        ],
      },
      {
        type: 'formula',
        title: 'Function Point (FP) Formula',
        expression: 'FP = UFP × [0.65 + 0.01 × Σ F_i]',
        note: 'UFP sums weighted EI, EO, EQ, ILF, and EIF counts. Σ F_i sums 14 Technical Complexity Factors (0–5 each).',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u6-x2',
        paper: 'paper2',
        unitId: 'p2-u6',
        topicId: 'p2-u6-t3',
        question: 'Which white-box testing adequacy criterion is the STRONGEST (strictly implies the others)?',
        options: ['Statement Coverage', 'Decision/Branch Coverage', 'Path Coverage', 'Syntax Inspection'],
        correctIndex: 2,
        explanation: 'Path coverage traverses all independent execution paths, subsuming both branch/decision and statement coverage.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit 7: Data Structures & Algorithms */
  {
    id: 'p2-u7-t2',
    unitId: 'p2-u7',
    paper: 'paper2',
    title: 'Linear Data Structures, Hashing, B-Trees & Red-Black Trees',
    shortTitle: 'Trees, Lists & Hashing',
    readTimeMinutes: 10,
    weightage: 'High',
    summary:
      'Review Stack/Queue applications, BST/AVL/Red-Black/B-Tree invariants, and hashing collision resolution (chaining, linear/quadratic probing, double hashing).',
    keyPoints: [
      'A Red-Black tree guarantees worst-case height ≤ 2 log2(n + 1); fewer rotations on insert/delete than AVL.',
      'B+ Trees keep ALL data pointers in linked leaf nodes—ideal for disk-based database indexing & range scans.',
      'Open addressing load factor α = n/m must stay < 1; Double Hashing eliminates both primary and secondary clustering.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Balanced Tree Comparison',
        headers: ['Structure', 'Search', 'Insert / Delete', 'Best Use Case'],
        rows: [
          ['AVL Tree', 'O(log n)', 'O(log n)', 'Read-heavy in-memory lookups'],
          ['Red-Black Tree', 'O(log n)', 'O(log n)', 'Balanced reads/writes (std::map, TreeMap)'],
          ['B-Tree', 'O(log_m n)', 'O(log_m n)', 'Disk storage, file systems'],
          ['B+ Tree', 'O(log_m n)', 'O(log_m n)', 'DB indexes & range queries (linked leaves)'],
        ],
      },
      {
        type: 'formula',
        title: 'Linear Probing & Chaining Expected Search',
        expression: 'Chaining (avg): 1 + α/2 (success)  |  1 + α (unsuccessful)   where α = n / m',
        note: 'Prefix/Postfix expression evaluation uses a Stack; BFS uses a Queue; DFS uses a Stack/recursion.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u7-x1',
        paper: 'paper2',
        unitId: 'p2-u7',
        topicId: 'p2-u7-t2',
        question: 'Which open-addressing collision resolution scheme eliminates BOTH primary and secondary clustering?',
        options: ['Linear Probing', 'Quadratic Probing', 'Double Hashing', 'Separate Chaining'],
        correctIndex: 2,
        explanation: 'Double hashing computes probe step size using a second independent hash function h2(k), avoiding both primary and secondary clustering.',
        difficulty: 'Medium',
      },
    ],
  },
  {
    id: 'p2-u7-t3',
    unitId: 'p2-u7',
    paper: 'paper2',
    title: 'Design Paradigms, Complexity (P/NP/NPC) & String Matching',
    shortTitle: 'DP, P/NP & KMP',
    readTimeMinutes: 10,
    weightage: 'High',
    summary:
      'Contrast Greedy vs DP vs Backtracking vs Branch & Bound, classify P/NP/NP-Complete/NP-Hard, and review KMP & Rabin-Karp string matching.',
    keyPoints: [
      'Fractional Knapsack is solved optimally by Greedy O(n log n); 0/1 Knapsack requires Dynamic Programming O(nW).',
      'Cook-Levin Theorem proved SAT is the first NP-Complete problem.',
      'KMP string matching achieves worst-case O(n + m) time using the LPS prefix function (no backtracking in text).',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Algorithm Design Techniques Summary',
        headers: ['Paradigm', 'Classic Problems', 'Key Time Complexity'],
        rows: [
          ['Divide & Conquer', 'Merge Sort, Quick Sort, Binary Search, Strassen', 'O(n log n), O(log n), O(n^2.81)'],
          ['Greedy', 'Kruskal, Prim, Dijkstra, Huffman, Fractional Knapsack', 'O(E log V) / O(n log n)'],
          ['Dynamic Programming', '0/1 Knapsack, LCS, Matrix Chain, Floyd-Warshall', 'O(nW), O(mn), O(n³), O(V³)'],
          ['Backtracking / B&B', 'N-Queens, Graph Coloring, Subset Sum, TSP', 'Exponential worst case with pruning'],
        ],
      },
      {
        type: 'callout',
        tone: 'exam',
        title: 'Complexity Class Relationships',
        body: 'P ⊆ NP. A problem L is NP-Hard if every problem in NP reduces to L in polynomial time. L is NP-Complete iff L ∈ NP AND L is NP-Hard (e.g., SAT, 3-SAT, Clique, Vertex Cover, Hamiltonian Cycle).',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u7-x2',
        paper: 'paper2',
        unitId: 'p2-u7',
        topicId: 'p2-u7-t3',
        question: 'Which string-matching algorithm guarantees O(n + m) worst-case time without backtracking on the text pointer?',
        options: ['Naive Brute Force', 'Rabin-Karp (worst case)', 'Knuth–Morris–Pratt (KMP)', 'Boyer-Moore'],
        correctIndex: 2,
        explanation: 'KMP precomputes the Longest Proper Prefix-Suffix (LPS) table in O(m) and scans text linearly in O(n) for guaranteed O(n + m).',
        difficulty: 'Medium',
      },
    ],
  },

  /* Unit 8: TOC & Compilers */
  {
    id: 'p2-u8-t2',
    unitId: 'p2-u8',
    paper: 'paper2',
    title: 'Pumping Lemma, Normal Forms (CNF/GNF), TM & Undecidability',
    shortTitle: 'Normal Forms, TM & Undecidable',
    readTimeMinutes: 10,
    weightage: 'High',
    summary:
      'Use Pumping Lemma to disprove regularity/CFL, convert CFGs to CNF/GNF, and distinguish decidable vs undecidable problems (Rice’s Theorem, PCP).',
    keyPoints: [
      'Chomsky Normal Form (CNF): Productions are A → BC or A → a. Enables CYK parsing in O(n³).',
      'Greibach Normal Form (GNF): Productions are A → aα (starts with a single terminal).',
      'Rice’s Theorem: Every non-trivial semantic property of recursively enumerable languages recognized by TMs is undecidable.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Decidable vs Undecidable Language Problems',
        headers: ['Problem', 'Regular', 'Context-Free (CFL)', 'Recursive Enum. (TM)'],
        rows: [
          ['Membership (w ∈ L?)', 'Decidable', 'Decidable (CYK)', 'Undecidable'],
          ['Emptiness (L = ∅?)', 'Decidable', 'Decidable', 'Undecidable'],
          ['Finiteness (|L| < ∞?)', 'Decidable', 'Decidable', 'Undecidable'],
          ['Equivalence (L1 = L2?)', 'Decidable', 'Undecidable', 'Undecidable'],
          ['Ambiguity', '—', 'Undecidable', '—'],
        ],
      },
      {
        type: 'callout',
        tone: 'warning',
        title: 'Diagonal Argument & Russell’s Paradox',
        body: 'Cantor’s diagonalization proves the set of languages over Σ is uncountable while the set of Turing Machines is countable — hence uncomputable languages MUST exist.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u8-x1',
        paper: 'paper2',
        unitId: 'p2-u8',
        topicId: 'p2-u8-t2',
        question: 'Which property of Context-Free Languages (CFLs) is DECIDABLE?',
        options: ['Equivalence of two CFGs', 'Ambiguity of a CFG', 'Emptiness of L(G)', 'Whether L(G) = Σ*'],
        correctIndex: 2,
        explanation: 'Emptiness, Finiteness, and Membership are decidable for CFLs; Equivalence, Ambiguity, and Universality (Σ*) are undecidable.',
        difficulty: 'Medium',
      },
    ],
  },
  {
    id: 'p2-u8-t3',
    unitId: 'p2-u8',
    paper: 'paper2',
    title: 'Parsing (LL/LR), Syntax-Directed Translation & Code Optimization',
    shortTitle: 'Parsing, IR & Optimization',
    readTimeMinutes: 9,
    weightage: 'High',
    summary:
      'Review LL(1) left-recursion removal, FIRST/FOLLOW sets, synthesized vs inherited attributes, 3-Address Code, and DAG-based code optimization.',
    keyPoints: [
      'A grammar is LL(1) only if it is unambiguous, non-left-recursive, and left-factored.',
      'Synthesized attributes compute values bottom-up from children; Inherited attributes pass context from parent/siblings.',
      'Machine-independent optimizations: Common subexpression elimination, dead-code elimination, loop invariant motion, constant folding.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Top-Down vs Bottom-Up Parsers',
        headers: ['Parser', 'Direction', 'Handles Left Recursion?', 'Relative Power'],
        rows: [
          ['LL(1)', 'Top-Down (Leftmost)', 'No (must eliminate)', 'Smallest deterministic class'],
          ['LR(0) / SLR(1)', 'Bottom-Up (Rightmost rev.)', 'Yes', 'SLR(1) uses FOLLOW sets'],
          ['LALR(1)', 'Bottom-Up', 'Yes', 'Same state count as SLR; used by YACC'],
          ['CLR(1)', 'Bottom-Up', 'Yes', 'Most powerful LR parser'],
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u8-x2',
        paper: 'paper2',
        unitId: 'p2-u8',
        topicId: 'p2-u8-t3',
        question: 'Replacing the expression `x = 3 * 4` with `x = 12` at compile time is known as:',
        options: ['Dead-code elimination', 'Constant folding', 'Strength reduction', 'Loop unrolling'],
        correctIndex: 1,
        explanation: 'Evaluating constant expressions during compilation instead of runtime is called constant folding.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit 9: Data Communication & Computer Networks */
  {
    id: 'p2-u9-t2',
    unitId: 'p2-u9',
    paper: 'paper2',
    title: 'Transmission Media, Multiplexing, Switching, Framing & MAC',
    shortTitle: 'Switching, CRC & MAC',
    readTimeMinutes: 9,
    weightage: 'High',
    summary:
      'Compare circuit/packet switching, FDM/TDM/WDM multiplexing, CRC polynomial division, and ALOHA/CSMA/CD/CA efficiency formulas.',
    keyPoints: [
      'Pure ALOHA max efficiency = 1/(2e) ≈ 18.4%; Slotted ALOHA max efficiency = 1/e ≈ 36.8%.',
      'CSMA/CD is used in wired Ethernet (802.3); CSMA/CA with RTS/CTS is used in wireless Wi-Fi (802.11).',
      'For Hamming distance d_min: detects up to (d_min − 1) errors; corrects up to ⌊(d_min − 1)/2⌋ errors.',
    ],
    blocks: [
      {
        type: 'formula',
        title: 'CSMA/CD Efficiency & Minimum Frame Size',
        expression: 'L_min ≥ 2 × T_p × B    |    Efficiency η = 1 / (1 + 6.44 a)   where a = T_p / T_t',
        note: 'To detect collisions reliably, transmission time T_t must be at least twice the propagation delay T_p.',
      },
      {
        type: 'table',
        caption: 'Switching Techniques Comparison',
        headers: ['Type', 'Setup Phase?', 'Dedicated Path?', 'Best For'],
        rows: [
          ['Circuit Switching', 'Yes', 'Yes (reserved bandwidth)', 'Classic voice telephony'],
          ['Datagram Packet', 'No', 'No (dynamic per packet)', 'Internet IP traffic'],
          ['Virtual Circuit', 'Yes', 'Logical path fixed', 'ATM, MPLS, Frame Relay'],
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u9-x1',
        paper: 'paper2',
        unitId: 'p2-u9',
        topicId: 'p2-u9-t2',
        question: 'What is the maximum theoretical throughput efficiency of Slotted ALOHA?',
        options: ['18.4%', '36.8%', '50.0%', '72.0%'],
        correctIndex: 1,
        explanation: 'Slotted ALOHA doubles Pure ALOHA efficiency from 1/(2e) ≈ 18.4% to 1/e ≈ 36.8%.',
        difficulty: 'Easy',
      },
    ],
  },
  {
    id: 'p2-u9-t3',
    unitId: 'p2-u9',
    paper: 'paper2',
    title: 'Routing, Congestion Control, Security (RSA), Cloud & IoT',
    shortTitle: 'Routing, Security & Cloud',
    readTimeMinutes: 10,
    weightage: 'High',
    summary:
      'Contrast Distance Vector (RIP/Bellman-Ford) vs Link State (OSPF/Dijkstra), TCP AIMD congestion control, RSA/Digital Signatures, and Cloud/IoT.',
    keyPoints: [
      'TCP Congestion Control cycles through Slow Start (exponential), Congestion Avoidance (linear AIMD), and Fast Recovery.',
      'Digital Signatures sign a message hash with the sender’s PRIVATE key; anyone verifies with the sender’s PUBLIC key (integrity + non-repudiation).',
      'Cloud service models: IaaS (VMs/storage), PaaS (managed runtime/DB), SaaS (end-user web apps).',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Symmetric vs Asymmetric Cryptography',
        headers: ['Feature', 'Symmetric (Secret Key)', 'Asymmetric (Public Key)'],
        rows: [
          ['Keys used', '1 shared key', 'Public + Private key pair'],
          ['Speed', 'Very fast (bulk data)', 'Slower (key exchange & signatures)'],
          ['Algorithms', 'AES, DES, 3DES, Blowfish', 'RSA, Diffie-Hellman, ECC'],
        ],
      },
      {
        type: 'callout',
        tone: 'exam',
        title: 'TCP vs UDP Well-Known Ports',
        body: 'FTP (20/21) · SSH (22) · Telnet (23) · SMTP (25) · DNS (53) · DHCP (67/68) · HTTP (80) · POP3 (110) · IMAP (143) · HTTPS (443).',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u9-x2',
        paper: 'paper2',
        unitId: 'p2-u9',
        topicId: 'p2-u9-t3',
        question: 'In public-key Digital Signatures, which key does Alice use to SIGN a document so anyone can verify authenticity?',
        options: ['Bob’s public key', 'Alice’s private key', 'Alice’s public key', 'Shared session key'],
        correctIndex: 1,
        explanation: 'Signing with Alice’s private key proves only Alice could have generated the signature; anyone verifies using Alice’s public key.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit 10: Artificial Intelligence */
  {
    id: 'p2-u10-t2',
    unitId: 'p2-u10',
    paper: 'paper2',
    title: 'Knowledge Representation, FOL, Planning & NLP',
    shortTitle: 'FOL, Planning & NLP',
    readTimeMinutes: 9,
    weightage: 'High',
    summary:
      'Represent knowledge with First-Order Logic (FOL), Skolemization & Resolution refutation, Semantic Networks, Frames, Scripts, STRIPS planning, and NLP.',
    keyPoints: [
      'Resolution refutation proves entailment by adding the negated goal and deriving the empty clause (□).',
      'Semantic Networks represent objects and inheritance ("is-a", "has-a") as directed graphs; Frames group attribute-value slots.',
      'NLP Pipeline: Lexical/Morphological → Syntactic → Semantic → Discourse → Pragmatic analysis.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Knowledge Representation Schemes',
        headers: ['Scheme', 'Structure', 'Strength'],
        rows: [
          ['First-Order Logic', 'Predicates, ∀, ∃, terms', 'Expressive & formally sound inference'],
          ['Semantic Networks', 'Labeled graph nodes/arcs', 'Visual taxonomy & inheritance'],
          ['Frames', 'Named slot–filler records', 'Structured stereotypes & defaults'],
          ['Scripts', 'Event-sequence templates', 'Stereotyped scenarios (restaurant visit)'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'PEAS Agent Specification',
        body: 'Performance measure, Environment, Actuators, Sensors. Agents progress from Simple Reflex → Model-Based → Goal-Based → Utility-Based → Learning Agents.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u10-x1',
        paper: 'paper2',
        unitId: 'p2-u10',
        topicId: 'p2-u10-t2',
        question: 'In NLP, resolving what a pronoun like "it" or "she" refers to from a preceding sentence belongs to:',
        options: ['Morphological Analysis', 'Syntactic Parsing', 'Discourse Integration', 'Lexical Tokenization'],
        correctIndex: 2,
        explanation: 'Discourse integration analyzes meaning across multiple sentences, resolving anaphora and coreferences.',
        difficulty: 'Easy',
      },
    ],
  },
  {
    id: 'p2-u10-t3',
    unitId: 'p2-u10',
    paper: 'paper2',
    title: 'Genetic Algorithms (GA), Multi-Agent Systems & ANNs',
    shortTitle: 'GA, Multi-Agent & ANNs',
    readTimeMinutes: 9,
    weightage: 'High',
    summary:
      'Review Genetic Algorithm operators (Selection, Crossover, Mutation), Perceptron linear separability (XOR limitation), and Backpropagation.',
    keyPoints: [
      'A single-layer Perceptron can learn AND, OR, NOT—but CANNOT solve XOR because XOR is not linearly separable.',
      'Multi-layer Neural Networks trained with Backpropagation overcome linear inseparability via non-linear activations (Sigmoid, ReLU, Tanh).',
      'Genetic Algorithm cycle: Initialization → Fitness Evaluation → Selection → Crossover → Mutation → Replacement.',
    ],
    blocks: [
      {
        type: 'formula',
        title: 'Artificial Neuron Output & Delta Rule',
        expression: 'y = f( Σ w_i x_i + b )    |    Δw_i = η · (t − y) · x_i',
        note: 'η is the learning rate, t is target output, b is bias term, and f is activation function.',
      },
      {
        type: 'table',
        caption: 'Common Neural Network Activation Functions',
        headers: ['Function', 'Formula / Range', 'Key Characteristic'],
        rows: [
          ['Sigmoid', '1 / (1 + e^(−x))  ∈ (0, 1)', 'Smooth probabilities; vanishing gradient'],
          ['Tanh', '(e^x − e^(−x))/(e^x + e^(−x))  ∈ (−1, 1)', 'Zero-centered'],
          ['ReLU', 'max(0, x)  ∈ [0, ∞)', 'Fast convergence; standard hidden layer'],
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u10-x2',
        paper: 'paper2',
        unitId: 'p2-u10',
        topicId: 'p2-u10-t3',
        question: 'Which logical gate CANNOT be implemented by a single-layer Perceptron without hidden layers?',
        options: ['AND', 'OR', 'NAND', 'XOR'],
        correctIndex: 3,
        explanation: 'XOR is not linearly separable in 2D space, so a single linear decision boundary (single-layer perceptron) cannot classify it.',
        difficulty: 'Easy',
      },
    ],
  },
];
