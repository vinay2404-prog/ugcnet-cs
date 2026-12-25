import { SyllabusUnit } from './types';

export const PAPER_2_UNITS_A: SyllabusUnit[] = [
  {
    id: 'p2-u1',
    paper: 'paper2',
    unitLabel: 'Unit 1',
    shortTag: 'Discrete Math',
    title: 'Discrete Structures and Optimization',
    description:
      'Mathematical logic, sets & relations, counting, induction, probability, group theory, graph theory, Boolean algebra, LPP, and PERT-CPM.',
    subtopics: [
      'Propositional & predicate logic, equivalences & rules of inference',
      'Equivalence relations, POSETs, Hasse diagrams & lattices',
      'Groups, subgroups, Lagrange theorem & planar/Euler/Hamilton graphs',
      'Simplex method, duality, transportation, assignment & PERT-CPM',
    ],
    estimatedQuestions: '10 Q · 20 Marks',
    topics: [
      {
        id: 'p2-u1-t1',
        unitId: 'p2-u1',
        paper: 'paper2',
        title: 'Graph Theory, Relations & Group Properties',
        shortTitle: 'Graphs & Groups',
        readTimeMinutes: 11,
        weightage: 'High',
        summary:
          'Review Euler’s planar formula, chromatic numbers, equivalence relations, Lagrange’s theorem, and critical-path PERT-CPM calculations.',
        keyPoints: [
          'Euler’s Planar Graph Formula: V − E + F = 2 (for connected planar graphs).',
          'For simple planar graphs with V ≥ 3, E ≤ 3V − 6 (triangle-free: E ≤ 2V − 4).',
          'Handshake Lemma: Sum of all vertex degrees equals 2E.',
          'Lagrange’s Theorem: Order of every subgroup H divides the order of finite group G.',
        ],
        blocks: [
          { type: 'heading', id: 'graph-formulas', level: 2, text: 'Essential Graph Theory Identities' },
          {
            type: 'table',
            caption: 'Standard graph families and chromatic numbers',
            headers: ['Graph Family', 'Vertices (V)', 'Edges (E)', 'Chromatic Number χ(G)'],
            rows: [
              ['Complete Graph K_n', 'n', 'n(n − 1) / 2', 'n'],
              ['Cycle Graph C_n (even n)', 'n', 'n', '2'],
              ['Cycle Graph C_n (odd n)', 'n', 'n', '3'],
              ['Complete Bipartite K_{m,n}', 'm + n', 'm × n', '2'],
              ['Tree T_n', 'n', 'n − 1', '2 (for n ≥ 2)'],
            ],
          },
          { type: 'heading', id: 'pert-cpm', level: 2, text: 'PERT-CPM Expected Time Formula' },
          {
            type: 'formula',
            title: 'PERT Beta-Distribution Estimates',
            expression: 't_e = (t_o + 4 t_m + t_p) / 6    |    σ = (t_p − t_o) / 6',
            note: 't_o = optimistic, t_m = most likely, t_p = pessimistic time. Critical path has zero total slack.',
          },
          {
            type: 'callout',
            tone: 'exam',
            title: 'Algebraic Structure Ladder',
            body: 'Closure → Groupoid → (+Associativity) Semigroup → (+Identity) Monoid → (+Inverse) Group → (+Commutativity) Abelian Group.',
          },
        ],
        checkpointQuiz: [
          {
            id: 'q-p2-u1-1',
            paper: 'paper2',
            unitId: 'p2-u1',
            topicId: 'p2-u1-t1',
            question: 'A connected planar graph has 10 vertices and 15 edges. How many faces (regions) does it have?',
            options: ['5', '6', '7', '8'],
            correctIndex: 2,
            explanation: 'By Euler’s formula V − E + F = 2 ⇒ 10 − 15 + F = 2 ⇒ F = 7 faces (including the outer infinite face).',
            difficulty: 'Easy',
          },
          {
            id: 'q-p2-u1-2',
            paper: 'paper2',
            unitId: 'p2-u1',
            topicId: 'p2-u1-t1',
            question: 'If a finite group G has order 12, which of the following CANNOT be the order of a subgroup of G?',
            options: ['3', '4', '5', '6'],
            correctIndex: 2,
            explanation: 'By Lagrange’s theorem, the order of any subgroup must divide |G| = 12. Since 5 does not divide 12, no subgroup of order 5 can exist.',
            difficulty: 'Easy',
          },
        ],
      },
      {
        id: 'p2-u1-t2',
        unitId: 'p2-u1',
        paper: 'paper2',
        title: 'Propositional Logic & Boolean Algebra',
        shortTitle: 'Logic & Boolean',
        readTimeMinutes: 9,
        weightage: 'High',
        summary:
          'Simplify Boolean expressions using De Morgan’s laws, absorption, consensus theorem, and functionally complete gate sets.',
        keyPoints: [
          'P → Q is logically equivalent to ¬P ∨ Q and its contrapositive ¬Q → ¬P.',
          'NAND and NOR are universal (functionally complete) logic gates.',
          'With n Boolean variables, there are 2^(2^n) distinct Boolean functions.',
        ],
        blocks: [
          { type: 'heading', id: 'boolean-laws', level: 2, text: 'High-Yield Logic Equivalences' },
          {
            type: 'table',
            caption: 'Key logical equivalences tested in statement proofs',
            headers: ['Law', 'Expression'],
            rows: [
              ['Implication', 'P → Q  ≡  ¬P ∨ Q'],
              ['Contrapositive', 'P → Q  ≡  ¬Q → ¬P'],
              ['De Morgan’s Laws', '¬(P ∧ Q) ≡ ¬P ∨ ¬Q  ;  ¬(P ∨ Q) ≡ ¬P ∧ ¬Q'],
              ['Consensus Theorem', 'AB + A\'C + BC  ≡  AB + A\'C'],
              ['Absorption Law', 'A + AB  ≡  A  ;  A(A + B)  ≡  A'],
            ],
          },
        ],
        checkpointQuiz: [
          {
            id: 'q-p2-u1-3',
            paper: 'paper2',
            unitId: 'p2-u1',
            topicId: 'p2-u1-t2',
            question: 'How many distinct Boolean functions can be formed using 3 Boolean variables?',
            options: ['8', '16', '64', '256'],
            correctIndex: 3,
            explanation: 'Number of distinct Boolean functions of n variables is 2^(2^n). For n = 3, 2^(2^3) = 2^8 = 256.',
            difficulty: 'Medium',
          },
        ],
      },
    ],
  },
  {
    id: 'p2-u2',
    paper: 'paper2',
    unitLabel: 'Unit 2',
    shortTag: 'Architecture',
    title: 'Computer System Architecture',
    description:
      'Digital logic circuits, data representation, RTL & micro-operations, pipelining, memory hierarchy, cache mapping, I/O organization, and multiprocessors.',
    subtopics: [
      'IEEE 754 floating point, 2’s complement, Hamming code',
      'Addressing modes & RISC vs CISC',
      'Instruction pipelining, hazards & speedup calculation',
      'Cache mapping (Direct, Set-Associative, Fully Associative) & EMAT',
    ],
    estimatedQuestions: '10 Q · 20 Marks',
    topics: [
      {
        id: 'p2-u2-t1',
        unitId: 'p2-u2',
        paper: 'paper2',
        title: 'Memory Hierarchy, Cache Mapping & Pipelining',
        shortTitle: 'Cache & Pipelining',
        readTimeMinutes: 12,
        weightage: 'High',
        summary:
          'Compute cache Tag/Index/Offset splits, Effective Memory Access Time (EMAT), and ideal vs stalled pipeline speedup.',
        keyPoints: [
          'Direct Mapping: Address split = [Tag | Line/Index | Block Offset].',
          'k-way Set Associative: Sets = Total Cache Lines / k.',
          'Pipeline speedup approaches k (number of stages) when instruction count n → ∞ without stalls.',
          'Three hazard types: Structural (resource conflict), Data (RAW/WAR/WAW), and Control (branches).',
        ],
        blocks: [
          { type: 'heading', id: 'cache-formulas', level: 2, text: 'Cache Memory & EMAT Formulas' },
          {
            type: 'diagram',
            diagramId: 'memory-hierarchy',
            title: 'Computer Memory Hierarchy Pyramid',
            caption: 'Registers and cache exploit temporal and spatial locality to keep average access latency close to CPU speed while preserving low cost per gigabyte.',
          },
          {
            type: 'formula',
            title: 'Effective Memory Access Time (Hierarchical)',
            expression: 'EMAT = h × t_c + (1 − h) × (t_c + t_m)  =  t_c + (1 − h) × t_m',
            note: 'For simultaneous access: EMAT = h × t_c + (1 − h) × t_m. Always check question wording for hierarchical vs simultaneous!',
          },
          {
            type: 'table',
            caption: 'Comparison of cache mapping techniques',
            headers: ['Mapping', 'Tag Bits (Physical Addr = A)', 'Comparator Cost', 'Conflict Misses'],
            rows: [
              ['Direct Mapped', 'A − log2(Lines) − log2(Block)', '1 comparator', 'Highest'],
              ['k-Way Set Associative', 'A − log2(Lines/k) − log2(Block)', 'k comparators', 'Moderate'],
              ['Fully Associative', 'A − log2(Block)', 'All lines comparators', 'Zero (only capacity/compulsory)'],
            ],
          },
          { type: 'heading', id: 'pipeline-speedup', level: 2, text: 'Pipeline Speedup & Amdahl’s Law' },
          {
            type: 'diagram',
            diagramId: 'pipeline-stages',
            title: '5-Stage Instruction Pipeline Space–Time Diagram',
            caption: 'Overlapping Fetch, Decode, Execute, Memory, and Write-Back increases throughput toward 1 instruction per cycle once the pipe fills.',
          },
          {
            type: 'formula',
            title: 'Pipeline Speedup with Stalls',
            expression: 'Speedup = t_non-pipelined / (CPI_ideal + Stall_cycles) × t_cycle',
            note: 'Remember: k-stage pipeline clock cycle = max(stage delays) + latch register delay.',
          },
        ],
        checkpointQuiz: [
          {
            id: 'q-p2-u2-1',
            paper: 'paper2',
            unitId: 'p2-u2',
            topicId: 'p2-u2-t1',
            question: 'A cache has hit rate 0.9, cache access time 10 ns, and main memory access time 100 ns (simultaneous lookup). What is EMAT?',
            options: ['19 ns', '20 ns', '29 ns', '110 ns'],
            correctIndex: 0,
            explanation: 'Simultaneous EMAT = h × t_c + (1 − h) × t_m = 0.9 × 10 + 0.1 × 100 = 9 + 10 = 19 ns.',
            difficulty: 'Medium',
          },
          {
            id: 'q-p2-u2-2',
            paper: 'paper2',
            unitId: 'p2-u2',
            topicId: 'p2-u2-t1',
            question: 'Which data dependency hazard is known as a "true dependency"?',
            options: ['WAR (Write After Read)', 'WAW (Write After Write)', 'RAW (Read After Write)', 'Structural hazard'],
            correctIndex: 2,
            explanation: 'RAW (Read After Write) occurs when an instruction reads a value before a previous instruction has finished writing it.',
            difficulty: 'Easy',
          },
        ],
      },
    ],
  },
  {
    id: 'p2-u3',
    paper: 'paper2',
    unitLabel: 'Unit 3',
    shortTag: 'Prog. & CG',
    title: 'Programming Languages and Computer Graphics',
    description:
      'Language translation, C pointers/recursion, C++ OOP & polymorphism, Web/Java Servlets, raster-scan displays, line/circle algorithms, and 2D/3D transforms.',
    subtopics: [
      'C pointers, storage classes, parameter passing (call-by-value/ref/name)',
      'C++ virtual functions, inheritance & operator overloading',
      'HTML, XML, Java Servlets lifecycle (init, service, destroy)',
      'Bresenham’s line algorithm, 2D homogeneous transforms, Cohen-Sutherland clipping',
    ],
    estimatedQuestions: '10 Q · 20 Marks',
    topics: [
      {
        id: 'p2-u3-t1',
        unitId: 'p2-u3',
        paper: 'paper2',
        title: 'C/C++ OOP Concepts & 2D Computer Graphics',
        shortTitle: 'OOP & 2D Transforms',
        readTimeMinutes: 10,
        weightage: 'High',
        summary:
          'Revise virtual dispatch in C++, pointer arithmetic in C, homogeneous 3×3 transformation matrices, and Cohen-Sutherland region outcodes.',
        keyPoints: [
          'Homogeneous coordinates (x, y, 1) allow translation to be represented as matrix multiplication.',
          'Order of 2D transformations matters because matrix multiplication is not commutative.',
          'Cohen-Sutherland outcode order: TBRL (Top, Bottom, Right, Left).',
        ],
        blocks: [
          {
            type: 'code',
            language: 'cpp',
            title: 'Runtime Polymorphism via Virtual Function (C++)',
            code: `#include <iostream>
using namespace std;

class Base {
public:
    virtual void show() { cout << "Base\\n"; }
    virtual ~Base() {}
};

class Derived : public Base {
public:
    void show() override { cout << "Derived\\n"; }
};

int main() {
    Base* ptr = new Derived();
    ptr->show();   // Output: Derived (Dynamic dispatch via vtable)
    delete ptr;
    return 0;
}`,
          },
          { type: 'heading', id: 'graphics-matrix', level: 2, text: '2D Homogeneous Transformation Summary' },
          {
            type: 'table',
            caption: 'Standard 3×3 transformation matrices in column-vector form',
            headers: ['Transform', 'Parameters', 'Key Matrix Property'],
            rows: [
              ['Translation', '(tx, ty)', 'Adds tx, ty via 3rd column'],
              ['Scaling', '(sx, sy)', 'Diagonal [sx, sy, 1]'],
              ['Rotation (CCW)', 'Angle θ', '[[cos θ, −sin θ, 0], [sin θ, cos θ, 0], [0, 0, 1]]'],
              ['Reflection (X-axis)', '—', 'Diagonal [1, −1, 1]'],
            ],
          },
        ],
        checkpointQuiz: [
          {
            id: 'q-p2-u3-1',
            paper: 'paper2',
            unitId: 'p2-u3',
            topicId: 'p2-u3-t1',
            question: 'In Cohen-Sutherland line clipping, a line is trivially accepted when the 4-bit outcodes c1 and c2 satisfy:',
            options: ['(c1 AND c2) != 0', '(c1 OR c2) == 0', '(c1 XOR c2) == 1', 'c1 == c2 != 0'],
            correctIndex: 1,
            explanation: 'If both endpoints have outcode 0000, (c1 OR c2) == 0, meaning the entire segment lies inside the clipping window.',
            difficulty: 'Medium',
          },
        ],
      },
    ],
  },
  {
    id: 'p2-u4',
    paper: 'paper2',
    unitLabel: 'Unit 4',
    shortTag: 'DBMS',
    title: 'Database Management Systems',
    description:
      'ER modeling, relational algebra, SQL queries, functional dependencies, normalization (1NF to BCNF), transactions, concurrency control, NoSQL, and data mining.',
    subtopics: [
      'Keys: Super, Candidate, Primary, Foreign & ER-to-Relational rules',
      'Relational Algebra & SQL (Joins, GROUP BY, Correlated Subqueries)',
      'Functional dependencies, Closure, Canonical cover, 1NF → BCNF',
      'ACID, Serializability, 2PL, Timestamping, Data Warehousing & NoSQL',
    ],
    estimatedQuestions: '10 Q · 20 Marks',
    topics: [
      {
        id: 'p2-u4-t1',
        unitId: 'p2-u4',
        paper: 'paper2',
        title: 'Normalization, Functional Dependencies & SQL',
        shortTitle: 'Normalization & Lab',
        readTimeMinutes: 12,
        weightage: 'High',
        summary:
          'Master lossless-join and dependency-preserving decompositions across 1NF, 2NF, 3NF, and BCNF with an interactive stepper lab.',
        keyPoints: [
          'Every binary relation (2 attributes) is always in BCNF.',
          '3NF always allows a lossless-join AND dependency-preserving decomposition.',
          'BCNF guarantees lossless-join decomposition, though it may not always preserve all FDs.',
          'Every non-trivial FD X → Y in BCNF requires X to be a superkey.',
        ],
        blocks: [
          {
            type: 'table',
            caption: 'Normal Forms Cheat Sheet',
            headers: ['Normal Form', 'Eliminates', 'Exact Condition (for non-trivial X → Y)'],
            rows: [
              ['1NF', 'Multi-valued / composite attributes', 'All domain values are atomic'],
              ['2NF', 'Partial dependency', 'No proper subset of candidate key determines a non-prime attribute'],
              ['3NF', 'Transitive dependency', 'X is a superkey OR Y is a prime attribute'],
              ['BCNF', 'All redundancy from FDs', 'X MUST be a superkey'],
            ],
          },
          {
            type: 'diagram',
            diagramId: 'er-notation',
            title: 'ER Modeling Notation & Cardinality Symbols',
            caption: 'Double rectangles represent weak entities, double lines denote total participation, dashed ovals mark derived attributes, and underlined ovals mark primary keys.',
          },
          {
            type: 'code',
            language: 'sql',
            title: 'Second Highest Salary Query Pattern (Frequently Tested)',
            code: `SELECT MAX(salary) AS second_highest
FROM employees
WHERE salary < (SELECT MAX(salary) FROM employees);`,
          },
          {
            type: 'lab',
            labId: 'normalization-stepper',
            title: 'Interactive Normalization Stepper (UNF → BCNF)',
            subtitle: 'Step through a classic university enrollment relation and inspect eliminated anomalies at each normal form.',
          },
        ],
        checkpointQuiz: [
          {
            id: 'q-p2-u4-1',
            paper: 'paper2',
            unitId: 'p2-u4',
            topicId: 'p2-u4-t1',
            question: 'Which normal form always guarantees BOTH a lossless-join and a dependency-preserving decomposition?',
            options: ['2NF', '3NF', 'BCNF', '4NF'],
            correctIndex: 1,
            explanation: '3NF always admits a decomposition that is both lossless-join and dependency-preserving. BCNF may sacrifice dependency preservation.',
            difficulty: 'Medium',
          },
          {
            id: 'q-p2-u4-2',
            paper: 'paper2',
            unitId: 'p2-u4',
            topicId: 'p2-u4-t1',
            question: 'A relation with only two attributes (A, B) is ALWAYS in which highest guaranteed normal form?',
            options: ['1NF only', '2NF only', '3NF only', 'BCNF'],
            correctIndex: 3,
            explanation: 'In any 2-attribute relation R(A,B), every non-trivial FD (A→B or B→A) has a left-hand side that is a candidate key, hence it is always in BCNF.',
            difficulty: 'Easy',
          },
        ],
      },
    ],
  },
  {
    id: 'p2-u5',
    paper: 'paper2',
    unitLabel: 'Unit 5',
    shortTag: 'OS & Sys.',
    title: 'System Software and Operating System',
    description:
      'Assemblers, linkers, loaders, process synchronization, CPU scheduling, deadlocks (Banker’s), paging, page replacement, disk scheduling, and Linux/Windows basics.',
    subtopics: [
      'System software: Two-pass assembler, linker, loader',
      'CPU Scheduling: FCFS, SJF, SRTF, Round Robin, Priority',
      'Critical section, Semaphores & Banker’s deadlock avoidance',
      'Paging, TLB EMAT, Belady’s anomaly, LRU/Optimal, Disk scheduling (SSTF, SCAN, C-SCAN)',
    ],
    estimatedQuestions: '10 Q · 20 Marks',
    topics: [
      {
        id: 'p2-u5-t1',
        unitId: 'p2-u5',
        paper: 'paper2',
        title: 'CPU Scheduling Algorithms & Interactive Gantt Lab',
        shortTitle: 'CPU Scheduling Lab',
        readTimeMinutes: 11,
        weightage: 'High',
        summary:
          'Compare preemptive and non-preemptive scheduling criteria and experiment with live Gantt charts, turnaround time, and waiting time.',
        keyPoints: [
          'Turnaround Time (TAT) = Completion Time (CT) − Arrival Time (AT).',
          'Waiting Time (WT) = Turnaround Time (TAT) − Burst Time (BT).',
          'SRTF gives optimal (minimum) average waiting time among all scheduling algorithms.',
          'FIFO page replacement suffers from Belady’s anomaly; LRU and Optimal are stack algorithms and do not.',
        ],
        blocks: [
          {
            type: 'table',
            caption: 'CPU Scheduling Algorithms Overview',
            headers: ['Algorithm', 'Preemptive?', 'Starvation Possible?', 'Key Trade-off'],
            rows: [
              ['FCFS', 'No', 'No', 'Simple but causes convoy effect'],
              ['SJF (Non-preemptive)', 'No', 'Yes (long jobs)', 'Low avg waiting time'],
              ['SRTF', 'Yes', 'Yes (long jobs)', 'Optimal minimum avg waiting time'],
              ['Round Robin (RR)', 'Yes', 'No', 'Fair time-sharing; sensitive to quantum q'],
            ],
          },
          {
            type: 'lab',
            labId: 'cpu-scheduling',
            title: 'Interactive CPU Scheduling Gantt Chart Simulator',
            subtitle: 'Switch between FCFS, SJF, and Round Robin and adjust the time quantum to compare average waiting and turnaround times live.',
          },
          {
            type: 'callout',
            tone: 'formula',
            title: 'Deadlock Necessary Conditions (Coffman)',
            body: 'All four must hold simultaneously: Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait. Breaking any one prevents deadlock.',
          },
          {
            type: 'diagram',
            diagramId: 'process-states',
            title: '5-State Operating System Process Lifecycle',
            caption: 'A single CPU core executes one Running process while others reside in Ready or Waiting queues managed by long-term and short-term schedulers.',
          },
          {
            type: 'diagram',
            diagramId: 'deadlock-rag',
            title: 'Resource Allocation Graph (RAG) Showing Deadlock Cycle',
            caption: 'For single-instance resources, a cycle in the RAG is both a necessary and sufficient condition for deadlock (P1 → R1 → P2 → R2 → P1).',
          },
        ],
        checkpointQuiz: [
          {
            id: 'q-p2-u5-1',
            paper: 'paper2',
            unitId: 'p2-u5',
            topicId: 'p2-u5-t1',
            question: 'Which page replacement algorithm can exhibit Belady’s Anomaly (more frames leading to more page faults)?',
            options: ['LRU', 'Optimal (OPT)', 'FIFO', 'MRU'],
            correctIndex: 2,
            explanation: 'FIFO is not a stack algorithm and can suffer Belady’s anomaly. LRU and Optimal strictly obey the inclusion property.',
            difficulty: 'Easy',
          },
          {
            id: 'q-p2-u5-2',
            paper: 'paper2',
            unitId: 'p2-u5',
            topicId: 'p2-u5-t1',
            question: 'In a system with 3 processes each needing a maximum of 4 identical resources, what is the minimum number of resources to guarantee deadlock-freedom?',
            options: ['9', '10', '11', '12'],
            correctIndex: 1,
            explanation: 'Formula: m >= sum(Max_i - 1) + 1 = 3 × (4 − 1) + 1 = 9 + 1 = 10 resources.',
            difficulty: 'Medium',
          },
        ],
      },
    ],
  },
];
