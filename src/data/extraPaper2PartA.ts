import { Topic } from './types';

export const EXTRA_PAPER_2_A: Topic[] = [
  /* Unit 1: Discrete Structures & Optimization */
  {
    id: 'p2-u1-t3',
    unitId: 'p2-u1',
    paper: 'paper2',
    title: 'Sets, Relations, Counting, Induction & Discrete Probability',
    shortTitle: 'Sets, Counting & Prob.',
    readTimeMinutes: 10,
    weightage: 'High',
    summary:
      'Review equivalence relations, POSETs/lattices, Pigeonhole Principle, inclusion-exclusion, mathematical induction, Bayes’ theorem, and distributions.',
    keyPoints: [
      'A relation R is an equivalence relation iff it is Reflexive, Symmetric, and Transitive.',
      'A partial order (POSET) is Reflexive, Antisymmetric, and Transitive; Hasse diagrams omit loops and transitive edges.',
      'Inclusion-Exclusion (2 sets): |A ∪ B| = |A| + |B| − |A ∩ B|.',
      'Pigeonhole Principle: If n+1 items enter n containers, at least one container holds ≥2 items.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Relation Counting Formulas on a Set of Size n',
        headers: ['Property', 'Count Formula', 'Note'],
        rows: [
          ['Total binary relations', '2^(n²)', 'Subsets of A × A'],
          ['Reflexive relations', '2^(n(n−1))', 'Diagonal fixed to 1'],
          ['Symmetric relations', '2^(n(n+1)/2)', 'Upper triangle chooses lower'],
          ['Antisymmetric relations', '2^n × 3^(n(n−1)/2)', 'Each off-diag pair: (0,0),(0,1),(1,0)'],
          ['Equivalence relations', 'Bell number B_n', 'Partitions of set A'],
        ],
      },
      {
        type: 'formula',
        title: 'Bayes’ Theorem & Binomial Distribution',
        expression: 'P(A|B) = [P(B|A) · P(A)] / P(B)    |    P(X = k) = C(n, k) · p^k · (1−p)^(n−k)',
        note: 'Mean of Binomial = np, Variance = np(1−p). Mean = Variance = λ for Poisson distribution.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u1-x1',
        paper: 'paper2',
        unitId: 'p2-u1',
        topicId: 'p2-u1-t3',
        question: 'How many reflexive relations can be defined on a finite set with n = 3 elements?',
        options: ['16', '32', '64', '512'],
        correctIndex: 2,
        explanation: 'Number of reflexive relations = 2^(n(n−1)) = 2^(3×2) = 2^6 = 64.',
        difficulty: 'Easy',
      },
    ],
  },
  {
    id: 'p2-u1-t4',
    unitId: 'p2-u1',
    paper: 'paper2',
    title: 'Optimization: LPP, Simplex, Duality, Transportation & Assignment',
    shortTitle: 'LPP, Simplex & Assignment',
    readTimeMinutes: 9,
    weightage: 'High',
    summary:
      'Formulate linear programs, apply Simplex optimality criteria, convert Primal-to-Dual, and solve Transportation (VAM/NWCM) & Assignment (Hungarian) problems.',
    keyPoints: [
      'Basic feasible solution of a balanced m × n transportation problem has at most m + n − 1 allocated cells.',
      'Hungarian method solves n × n assignment problems in O(n³) time.',
      'Dual of a Maximization primal (≤ constraints) is a Minimization dual (≥ constraints); optimal values match by Strong Duality.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Primal–Dual Conversion Rules',
        headers: ['Primal (Maximization)', 'Dual (Minimization)'],
        rows: [
          ['Objective: Max c^T x', 'Objective: Min b^T y'],
          ['m ≤ constraints', 'm non-negative variables y_i ≥ 0'],
          ['n non-negative variables x_j ≥ 0', 'n ≥ constraints'],
          ['Equality constraint (=)', 'Unrestricted dual variable'],
        ],
      },
      {
        type: 'callout',
        tone: 'exam',
        title: 'Transportation Methods Order of Accuracy',
        body: 'Initial Basic Feasible Solution (IBFS): NWCM (fastest, ignores cost) < Least Cost Method < Vogel’s Approximation Method (VAM — closest to optimal). Optimal check: MODI (u-v method).',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u1-x2',
        paper: 'paper2',
        unitId: 'p2-u1',
        topicId: 'p2-u1-t4',
        question: 'A non-degenerate basic feasible solution of a 4 × 5 transportation problem must have how many positive allocations?',
        options: ['7', '8', '9', '20'],
        correctIndex: 1,
        explanation: 'Number of basic allocations = m + n − 1 = 4 + 5 − 1 = 8.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit 2: Computer System Architecture */
  {
    id: 'p2-u2-t2',
    unitId: 'p2-u2',
    paper: 'paper2',
    title: 'Digital Logic Circuits, Number Systems & IEEE 754',
    shortTitle: 'Digital Logic & IEEE 754',
    readTimeMinutes: 10,
    weightage: 'High',
    summary:
      'Simplify K-Maps, build combinational/sequential circuits (adders, multiplexers, flip-flops), and encode signed & IEEE 754 floating-point numbers.',
    keyPoints: [
      'n-bit 2’s complement range: −2^(n−1) to +(2^(n−1) − 1). Single representation of zero.',
      'IEEE 754 Single Precision (32-bit): 1 sign + 8 exponent (bias 127) + 23 mantissa.',
      'IEEE 754 Double Precision (64-bit): 1 sign + 11 exponent (bias 1023) + 52 mantissa.',
      'JK flip-flop toggles when J = K = 1; eliminates the invalid state of SR flip-flop.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Flip-Flop Characteristic Equations',
        headers: ['Flip-Flop', 'Next State Q(t+1)', 'Key Feature'],
        rows: [
          ['SR', 'S + R\'Q  (SR = 0)', 'S=R=1 is forbidden/invalid'],
          ['D', 'D', 'Data/delay latch; tracks input'],
          ['JK', 'JQ\' + K\'Q', 'J=K=1 toggles state'],
          ['T', 'T ⊕ Q', 'Frequency divider when T=1'],
        ],
      },
      {
        type: 'formula',
        title: 'IEEE 754 Normalized Value Formula',
        expression: 'Value = (−1)^s × (1.mantissa)_2 × 2^(biased_exp − bias)',
        note: 'Bias = 127 for 32-bit float; 1023 for 64-bit double. All-0s exponent = subnormal/zero; all-1s = ±∞ or NaN.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u2-x1',
        paper: 'paper2',
        unitId: 'p2-u2',
        topicId: 'p2-u2-t2',
        question: 'In IEEE 754 single-precision (32-bit) format, what are the bit counts for Sign, Exponent, and Mantissa?',
        options: ['1, 7, 24', '1, 8, 23', '1, 11, 20', '2, 8, 22'],
        correctIndex: 1,
        explanation: 'Single-precision IEEE 754 allocates 1 sign bit, 8 biased-127 exponent bits, and 23 fraction/mantissa bits.',
        difficulty: 'Easy',
      },
    ],
  },
  {
    id: 'p2-u2-t3',
    unitId: 'p2-u2',
    paper: 'paper2',
    title: 'RTL, Microprogrammed Control, I/O & Multiprocessors',
    shortTitle: 'RTL, Control, I/O & MIMD',
    readTimeMinutes: 9,
    weightage: 'High',
    summary:
      'Contrast hardwired vs microprogrammed control units, Programmed/Interrupt/DMA I/O transfers, and Flynn’s parallel taxonomy.',
    keyPoints: [
      'Hardwired control is faster (RISC); microprogrammed control is flexible and easier to modify (CISC).',
      'DMA (Direct Memory Access) transfers blocks directly between I/O and RAM in Cycle-Stealing or Burst mode.',
      'Flynn’s Taxonomy classifies architectures into SISD, SIMD, MISD, and MIMD.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Hardwired vs Microprogrammed Control Unit',
        headers: ['Aspect', 'Hardwired', 'Microprogrammed'],
        rows: [
          ['Speed', 'Faster (combinational logic)', 'Slower (reads control memory)'],
          ['Flexibility', 'Difficult to modify ISA', 'Easy: update microprogram ROM'],
          ['Typical Usage', 'RISC processors', 'CISC processors'],
          ['Cost (complex ISA)', 'High gate count', 'Structured & lower design cost'],
        ],
      },
      {
        type: 'table',
        caption: 'Addressing Modes Summary',
        headers: ['Mode', 'Effective Address (EA)', 'Primary Use'],
        rows: [
          ['Immediate', 'Operand inside instruction', 'Constants'],
          ['Direct', 'EA = Address field', 'Global/static variables'],
          ['Indirect', 'EA = M[Address field]', 'Pointers'],
          ['Indexed', 'EA = Address + Index Reg', 'Array element access'],
          ['PC-Relative', 'EA = PC + Displacement', 'Branches & relocatable code'],
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u2-x2',
        paper: 'paper2',
        unitId: 'p2-u2',
        topicId: 'p2-u2-t3',
        question: 'Which I/O transfer mode allows a peripheral controller to steal one memory bus cycle to transfer a word directly without CPU execution?',
        options: ['Programmed I/O', 'Polling', 'DMA Cycle Stealing', 'Daisy Chaining'],
        correctIndex: 2,
        explanation: 'In DMA cycle-stealing mode, the DMA controller temporarily borrows a single bus cycle from the CPU to move a word directly to/from RAM.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit 3: Programming Languages & Computer Graphics */
  {
    id: 'p2-u3-t2',
    unitId: 'p2-u3',
    paper: 'paper2',
    title: 'Language Design, Translation Issues & Web Programming',
    shortTitle: 'Lang. Design & Web/Servlets',
    readTimeMinutes: 9,
    weightage: 'Medium',
    summary:
      'Compare binding times, static vs dynamic scoping, parameter passing (value/reference/name), XML/DTD, and Java Servlet lifecycle.',
    keyPoints: [
      'Static (lexical) scoping resolves variables by source nesting; dynamic scoping resolves by call stack.',
      'Java Servlet lifecycle: init() → service() (doGet/doPost) → destroy().',
      'XML separates structured data from display, validated via DTD or XML Schema (XSD).',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Parameter Passing Mechanisms',
        headers: ['Method', 'What is Passed', 'Side Effects on Caller?'],
        rows: [
          ['Call by Value', 'Copy of argument value', 'No'],
          ['Call by Reference', 'Address / alias of actual arg', 'Yes'],
          ['Call by Value-Result', 'Copy in, copy back on return', 'Yes (at exit)'],
          ['Call by Name', 'Textual substitution (thunk)', 'Yes (lazy re-evaluation)'],
        ],
      },
      {
        type: 'code',
        language: 'c',
        title: 'C Storage Classes Quick Reference',
        code: `/* auto: stack, block scope, garbage default
 * register: hint CPU register, cannot take &address
 * static: data segment, persists across calls, default 0
 * extern: global linkage across multiple translation units */
int counter() {
    static int c = 0;
    return ++c;  // Prints 1, 2, 3 across successive calls
}`,
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u3-x1',
        paper: 'paper2',
        unitId: 'p2-u3',
        topicId: 'p2-u3-t2',
        question: 'Which Java Servlet method is invoked EXACTLY ONCE when the servlet is first loaded into the container?',
        options: ['service()', 'doGet()', 'init()', 'refresh()'],
        correctIndex: 2,
        explanation: 'The servlet container calls init() once on initialization, service() per request, and destroy() once on shutdown.',
        difficulty: 'Easy',
      },
    ],
  },
  {
    id: 'p2-u3-t3',
    unitId: 'p2-u3',
    paper: 'paper2',
    title: 'Display Devices, Raster/Random-Scan & 3D Viewing Pipeline',
    shortTitle: 'Displays & 3D Graphics',
    readTimeMinutes: 8,
    weightage: 'Medium',
    summary:
      'Compare raster-scan vs random-scan displays, Bresenham’s integer line drawing, Bezier/B-spline curves, and 3D projection viewing.',
    keyPoints: [
      'Raster-scan sweeps pixel rows left-to-right; ideal for shaded photos. Random-scan draws vectors directly; sharp lines, limited shading.',
      'Bresenham’s line algorithm uses ONLY integer addition, subtraction, and bit shifts—no floating-point division.',
      'Perspective projection produces foreshortening via Center of Projection (COP); parallel projection preserves true lengths.',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Raster-Scan vs Random-Scan (Vector) Displays',
        headers: ['Feature', 'Raster-Scan', 'Random-Scan (Calligraphic)'],
        rows: [
          ['Electron beam path', 'Row-by-row sweep', 'Directed only along line primitives'],
          ['Refresh buffer stores', 'Pixel matrix (frame buffer)', 'Display list of drawing commands'],
          ['Realism / shading', 'High (realistic fills & textures)', 'Low (wireframe line art)'],
          ['Resolution', 'Limited by grid (aliasing)', 'Smooth crisp diagonal lines'],
        ],
      },
      {
        type: 'formula',
        title: 'Frame Buffer Memory Size',
        expression: 'Memory (bits) = Width × Height × Bits per Pixel (bpp)',
        note: 'Example: 1024 × 768 display with 24-bit True Color = 1024 × 768 × 3 bytes ≈ 2.25 MB.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u3-x2',
        paper: 'paper2',
        unitId: 'p2-u3',
        topicId: 'p2-u3-t3',
        question: 'How many bytes of frame buffer memory are needed for an 800 × 600 display using 16-bit color depth?',
        options: ['480,000 bytes', '960,000 bytes', '1,440,000 bytes', '3,840,000 bytes'],
        correctIndex: 1,
        explanation: '16 bits = 2 bytes per pixel. Total = 800 × 600 × 2 = 960,000 bytes.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit 4: DBMS */
  {
    id: 'p2-u4-t2',
    unitId: 'p2-u4',
    paper: 'paper2',
    title: 'Enhanced Data Models, Data Warehousing, Mining & NoSQL',
    shortTitle: 'Warehousing, Mining & NoSQL',
    readTimeMinutes: 9,
    weightage: 'High',
    summary:
      'Review Object-Oriented/Temporal/Spatial models, OLTP vs OLAP star/snowflake schemas, Apriori association rules, Hadoop MapReduce, and NoSQL families.',
    keyPoints: [
      'OLTP supports high-volume normalized transactions; OLAP supports historical denormalized analytics (Star/Snowflake schema).',
      'Apriori principle: Every non-empty subset of a frequent itemset must also be frequent.',
      'CAP Theorem: A distributed data store can guarantee at most two of Consistency (C), Availability (A), and Partition Tolerance (P).',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Four Core NoSQL Database Families',
        headers: ['Type', 'Data Model', 'Representative Systems', 'Best Use Case'],
        rows: [
          ['Key-Value', 'Opaque key → value', 'Redis, DynamoDB', 'Caching, sessions'],
          ['Document', 'JSON / BSON documents', 'MongoDB, CouchDB', 'Catalogs, profiles'],
          ['Column-Family', 'Sparse wide columns', 'Cassandra, HBase', 'Time-series, logs'],
          ['Graph', 'Nodes + typed edges', 'Neo4j, Amazon Neptune', 'Social & fraud graphs'],
        ],
      },
      {
        type: 'formula',
        title: 'Association Rule Metrics (Data Mining)',
        expression: 'Support(A⇒B) = P(A ∪ B)    |    Confidence(A⇒B) = Support(A ∪ B) / Support(A)',
        note: 'Lift = Confidence(A⇒B) / Support(B). Lift > 1 indicates positive correlation.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u4-x1',
        paper: 'paper2',
        unitId: 'p2-u4',
        topicId: 'p2-u4-t2',
        question: 'In a Star Schema of a Data Warehouse, the central table holding quantitative measurements and foreign keys is the:',
        options: ['Dimension Table', 'Fact Table', 'Lookup Table', 'Bridge View'],
        correctIndex: 1,
        explanation: 'The Fact Table sits at the center of a star schema containing numeric measures and foreign keys linking to surrounding Dimension tables.',
        difficulty: 'Easy',
      },
    ],
  },

  /* Unit 5: System Software & OS */
  {
    id: 'p2-u5-t2',
    unitId: 'p2-u5',
    paper: 'paper2',
    title: 'System Software: Assemblers, Linkers, Loaders & Macros',
    shortTitle: 'Assemblers, Linkers & Loaders',
    readTimeMinutes: 8,
    weightage: 'Medium',
    summary:
      'Trace two-pass assembler symbol tables, forward references, static vs dynamic linking, and absolute vs relocating loaders.',
    keyPoints: [
      'A two-pass assembler solves the forward-reference problem: Pass 1 builds the Symbol Table (SYMTAB), Pass 2 emits machine code.',
      'Linker resolves external symbol references across object modules; Loader places the executable into main memory.',
      'Macroprocessor performs textual expansion before assembly (unlike subroutine calls which branch at runtime).',
    ],
    blocks: [
      {
        type: 'table',
        caption: 'Assembler Directives vs Machine Instructions',
        headers: ['Type', 'Generates Object Code?', 'Examples'],
        rows: [
          ['Imperative Statement', 'Yes', 'MOVER, ADD, SUB, JUMP'],
          ['Declarative Statement', 'Reserves storage/constants', 'DS, DC'],
          ['Assembler Directive', 'No (controls assembler)', 'START, END, ORIGIN, EQU, LTORG'],
        ],
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u5-x1',
        paper: 'paper2',
        unitId: 'p2-u5',
        topicId: 'p2-u5-t2',
        question: 'Why does an assembler typically require two passes over the source assembly program?',
        options: [
          'To optimize register allocation globally',
          'To resolve forward references to symbols declared later',
          'To compress the executable file size',
          'To execute macros dynamically at runtime',
        ],
        correctIndex: 1,
        explanation: 'Pass 1 records addresses of all labels in SYMTAB so Pass 2 can translate forward-referenced jump and data operands.',
        difficulty: 'Easy',
      },
    ],
  },
  {
    id: 'p2-u5-t3',
    unitId: 'p2-u5',
    paper: 'paper2',
    title: 'Memory Management, Paging, File Systems, Security & VMs',
    shortTitle: 'Paging, Disk, VMs & Linux',
    readTimeMinutes: 10,
    weightage: 'High',
    summary:
      'Compute TLB effective access times, page table sizes, thrashing/working-set prevention, inode pointers, virtual machines, and Linux permissions.',
    keyPoints: [
      'Paging eliminates external fragmentation but may cause small internal fragmentation on the last page.',
      'Segmentation mirrors logical user view (code, stack, heap) and suffers external fragmentation.',
      'Thrashing happens when processes spend more time swapping pages than executing—mitigated by Working Set model.',
    ],
    blocks: [
      {
        type: 'formula',
        title: 'TLB Effective Memory Access Time (EMAT)',
        expression: 'EMAT = h × (c + m) + (1 − h) × (c + 2m)',
        note: 'Where h = TLB hit ratio, c = TLB lookup time, m = main memory access time.',
      },
      {
        type: 'table',
        caption: 'Memory Allocation & File Allocation Comparison',
        headers: ['Strategy', 'Advantage', 'Major Drawback'],
        rows: [
          ['Contiguous File Alloc.', 'Fast sequential & random read', 'External fragmentation, fixed growth'],
          ['Linked File Alloc.', 'No external fragmentation', 'Poor random access (O(n) seeks)'],
          ['Indexed (inode) Alloc.', 'Fast direct access, flexible size', 'Pointer overhead for tiny files'],
        ],
      },
      {
        type: 'callout',
        tone: 'tip',
        title: 'Linux File Permissions (Octal)',
        body: 'r = 4, w = 2, x = 1. chmod 755 file grants rwx to owner, r-x to group, and r-x to others.',
      },
    ],
    checkpointQuiz: [
      {
        id: 'q-p2-u5-x2',
        paper: 'paper2',
        unitId: 'p2-u5',
        topicId: 'p2-u5-t3',
        question: 'Which memory management technique completely eliminates external fragmentation?',
        options: ['Fixed-size contiguous partitioning', 'Variable partitioning', 'Pure Paging', 'Pure Segmentation'],
        correctIndex: 2,
        explanation: 'Pure paging allocates fixed-size frames to any page anywhere in RAM, removing external fragmentation entirely.',
        difficulty: 'Easy',
      },
    ],
  },
];
