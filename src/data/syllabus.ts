import { EXTRA_PAPER_1_TOPICS } from './extraPaper1Topics';
import { EXTRA_PAPER_2_A } from './extraPaper2PartA';
import { EXTRA_PAPER_2_B } from './extraPaper2PartB';
import { PAPER_1_UNITS } from './paper1Units';
import { PAPER_2_UNITS_A } from './paper2UnitsPartA';
import { PAPER_2_UNITS_B } from './paper2UnitsPartB';
import { PYQ_PAPERS } from './pyqPapers';
import { PaperId, QuizQuestion, SyllabusUnit, Topic } from './types';

export const EXAM_META = {
  title: 'UGC NET Computer Science & Applications',
  code: '87',
  durationLabel: '3 Hours CBT',
  negativeMarking: 'No Negative Marking',
  paper1Questions: 50,
  paper1Marks: 100,
  paper2Questions: 100,
  paper2Marks: 200,
  totalQuestions: 150,
  totalMarks: 300,
} as const;

export const HERO_IMAGE_PATH = '/src/assets/images/hero_cs_study_1798228694425.jpg';
export const PAPER1_IMAGE_PATH = '/src/assets/images/paper1_aptitude_visual_1798228692140.jpg';

const ALL_EXTRA_TOPICS: Topic[] = [
  ...EXTRA_PAPER_1_TOPICS,
  ...EXTRA_PAPER_2_A,
  ...EXTRA_PAPER_2_B,
];

export const ALL_UNITS: SyllabusUnit[] = [
  ...PAPER_1_UNITS,
  ...PAPER_2_UNITS_A,
  ...PAPER_2_UNITS_B,
].map((unit) => ({
  ...unit,
  topics: [
    ...unit.topics,
    ...ALL_EXTRA_TOPICS.filter((t) => t.unitId === unit.id),
  ],
}));

export const ALL_TOPICS: Topic[] = ALL_UNITS.flatMap((unit) => unit.topics);

export function getUnitsByPaper(paper: PaperId): SyllabusUnit[] {
  return ALL_UNITS.filter((unit) => unit.paper === paper);
}

export function getUnitById(unitId: string): SyllabusUnit | undefined {
  return ALL_UNITS.find((u) => u.id === unitId);
}

export function getTopicById(topicId: string): Topic | undefined {
  return ALL_TOPICS.find((t) => t.id === topicId);
}

export function getAdjacentTopics(topicId: string): { prev: Topic | null; next: Topic | null } {
  const idx = ALL_TOPICS.findIndex((t) => t.id === topicId);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? ALL_TOPICS[idx - 1] : null,
    next: idx < ALL_TOPICS.length - 1 ? ALL_TOPICS[idx + 1] : null,
  };
}

export const QUESTION_BANK: QuizQuestion[] = [
  ...ALL_TOPICS.flatMap((t) => t.checkpointQuiz),
  {
    id: 'q-extra-p2-u1',
    paper: 'paper2',
    unitId: 'p2-u1',
    topicId: 'p2-u1-t1',
    question: 'What is the chromatic number of a complete graph K_6?',
    options: ['3', '4', '5', '6'],
    correctIndex: 3,
    explanation: 'Every pair of vertices in K_n is adjacent, so each vertex requires a distinct color: χ(K_6) = 6.',
    difficulty: 'Easy',
  },
  {
    id: 'q-extra-p2-u2',
    paper: 'paper2',
    unitId: 'p2-u2',
    topicId: 'p2-u2-t1',
    question: 'How many parity bits are required for Hamming single-bit error correction on an 8-bit data word?',
    options: ['3', '4', '5', '6'],
    correctIndex: 1,
    explanation: 'Smallest p satisfying 2^p ≥ m + p + 1 for m = 8 is p = 4 since 2^4 = 16 ≥ 8 + 4 + 1 = 13.',
    difficulty: 'Medium',
  },
  {
    id: 'q-extra-p2-u4',
    paper: 'paper2',
    unitId: 'p2-u4',
    topicId: 'p2-u4-t1',
    question: 'Which concurrency protocol guarantees conflict serializability by acquiring all locks before releasing any lock?',
    options: ['Basic Two-Phase Locking (2PL)', 'Thomas Write Rule', 'Optimistic Concurrency Control', 'Dirty Read Protocol'],
    correctIndex: 0,
    explanation: 'Basic 2PL has a growing phase (acquire only) and shrinking phase (release only), guaranteeing conflict serializability.',
    difficulty: 'Medium',
  },
  {
    id: 'q-extra-p2-u5',
    paper: 'paper2',
    unitId: 'p2-u5',
    topicId: 'p2-u5-t1',
    question: 'Which disk scheduling algorithm services requests by sweeping continuously to one end and then jumping back to the start without servicing on the return?',
    options: ['SSTF', 'SCAN', 'C-SCAN', 'FCFS'],
    correctIndex: 2,
    explanation: 'Circular SCAN (C-SCAN) moves in one direction servicing requests, jumps back to the beginning, and provides more uniform wait times.',
    difficulty: 'Medium',
  },
  {
    id: 'q-extra-p2-u7',
    paper: 'paper2',
    unitId: 'p2-u7',
    topicId: 'p2-u7-t1',
    question: 'Which graph shortest-path algorithm works correctly with negative edge weights and detects negative-weight cycles?',
    options: ['Dijkstra’s Algorithm', 'Prim’s Algorithm', 'Bellman-Ford Algorithm', 'Kruskal’s Algorithm'],
    correctIndex: 2,
    explanation: 'Bellman-Ford relaxes all edges V − 1 times; a further relaxation on pass V signals a negative-weight cycle.',
    difficulty: 'Easy',
  },
  {
    id: 'q-extra-p2-u8',
    paper: 'paper2',
    unitId: 'p2-u8',
    topicId: 'p2-u8-t1',
    question: 'The Halting Problem for Turing Machines is classified as:',
    options: ['Decidable', 'Recursively enumerable but not recursive', 'Regular', 'Context-Free'],
    correctIndex: 1,
    explanation: 'The Halting Problem is semi-decidable (Recursively Enumerable): a TM accepts halting pairs, but cannot always reject looping ones.',
    difficulty: 'Medium',
  },
  {
    id: 'q-extra-p2-u9',
    paper: 'paper2',
    unitId: 'p2-u9',
    topicId: 'p2-u9-t1',
    question: 'How many usable host IPv4 addresses are available in a /26 CIDR subnet?',
    options: ['30', '62', '64', '126'],
    correctIndex: 1,
    explanation: 'A /26 leaves 32 − 26 = 6 host bits: 2^6 − 2 = 64 − 2 = 62 usable host addresses.',
    difficulty: 'Medium',
  },
  {
    id: 'q-extra-p2-u10',
    paper: 'paper2',
    unitId: 'p2-u10',
    topicId: 'p2-u10-t1',
    question: 'In Alpha-Beta pruning, a subtree can be pruned whenever:',
    options: ['α < β', 'α ≥ β', 'α = 0', 'β = ∞'],
    correctIndex: 1,
    explanation: 'Whenever the lower bound guaranteed to MAX (α) meets or exceeds the upper bound guaranteed to MIN (β), further exploration cannot affect the outcome.',
    difficulty: 'Easy',
  },
  {
    id: 'q-extra-p1-u2',
    paper: 'paper1',
    unitId: 'p1-u2',
    topicId: 'p1-u2-t1',
    question: 'Which citation style is most commonly prescribed in Computer Science & Engineering research papers?',
    options: ['IEEE', 'Bluebook', 'Turabian History', 'Vancouver Medical'],
    correctIndex: 0,
    explanation: 'IEEE numeric bracket style ([1], [2]) is standard across Computer Science, Electronics, and Engineering journals.',
    difficulty: 'Easy',
  },
  {
    id: 'q-extra-p1-u8',
    paper: 'paper1',
    unitId: 'p1-u8',
    topicId: 'p1-u8-t1',
    question: 'Which protocol is specifically designed to securely transfer web pages over TLS/SSL encryption?',
    options: ['HTTP', 'HTTPS', 'FTP', 'Telnet'],
    correctIndex: 1,
    explanation: 'HTTPS runs HTTP over TLS/SSL (default Port 443) providing encryption, integrity, and server authentication.',
    difficulty: 'Easy',
  },
];

export interface SearchResultItem {
  id: string;
  kind: 'unit' | 'topic' | 'lab' | 'diagram' | 'pyq';
  title: string;
  subtitle: string;
  paper: PaperId;
  topicId: string;
  unitId: string;
  pyqPaperId?: string;
  keywords: string;
}

export const SEARCH_INDEX: SearchResultItem[] = [
  ...ALL_UNITS.map((u) => ({
    id: `search-unit-${u.id}`,
    kind: 'unit' as const,
    title: `${u.unitLabel}: ${u.title}`,
    subtitle: `${u.paper === 'paper1' ? 'Paper 1' : 'Paper 2'} · ${u.estimatedQuestions}`,
    paper: u.paper,
    topicId: u.topics[0]?.id ?? '',
    unitId: u.id,
    keywords: `${u.shortTag} ${u.description} ${u.subtopics.join(' ')}`.toLowerCase(),
  })),
  ...ALL_TOPICS.map((t) => {
    const unit = getUnitById(t.unitId);
    return {
      id: `search-topic-${t.id}`,
      kind: 'topic' as const,
      title: t.title,
      subtitle: `${unit?.unitLabel ?? ''} · ${unit?.shortTag ?? ''} · ${t.readTimeMinutes} min read`,
      paper: t.paper,
      topicId: t.id,
      unitId: t.unitId,
      keywords: `${t.summary} ${t.keyPoints.join(' ')} ${unit?.title ?? ''}`.toLowerCase(),
    };
  }),
  ...ALL_TOPICS.flatMap((t) =>
    t.blocks
      .filter((b): b is Extract<typeof b, { type: 'lab' }> => b.type === 'lab')
      .map((lab) => ({
        id: `search-lab-${lab.labId}`,
        kind: 'lab' as const,
        title: lab.title,
        subtitle: `Interactive Lab · ${t.shortTitle}`,
        paper: t.paper,
        topicId: t.id,
        unitId: t.unitId,
        keywords: `${lab.subtitle} interactive simulator visualizer lab`.toLowerCase(),
      }))
  ),
  ...ALL_TOPICS.flatMap((t) =>
    t.blocks
      .filter((b): b is Extract<typeof b, { type: 'diagram' }> => b.type === 'diagram')
      .map((diag) => ({
        id: `search-diag-${diag.diagramId}`,
        kind: 'diagram' as const,
        title: diag.title,
        subtitle: `Theory Diagram · ${t.shortTitle}`,
        paper: t.paper,
        topicId: t.id,
        unitId: t.unitId,
        keywords: `${diag.caption ?? ''} diagram svg chart visual theory`.toLowerCase(),
      }))
  ),
  ...PYQ_PAPERS.map((p) => ({
    id: `search-pyq-${p.id}`,
    kind: 'pyq' as const,
    title: p.title,
    subtitle: `Previous Year Paper · ${p.questions.length} Solved Qs`,
    paper: 'paper2' as PaperId,
    topicId: '',
    unitId: '',
    pyqPaperId: p.id,
    keywords: `${p.year} ${p.cycle} pyq previous year paper solved past`.toLowerCase(),
  })),
];

export const ALL_DIAGRAMS = ALL_TOPICS.flatMap((t) => {
  const unit = getUnitById(t.unitId);
  return t.blocks
    .filter((b): b is Extract<typeof b, { type: 'diagram' }> => b.type === 'diagram')
    .map((diag) => ({
      diagramId: diag.diagramId,
      title: diag.title,
      caption: diag.caption ?? '',
      topicId: t.id,
      paper: t.paper,
      unitLabel: unit ? `${t.paper === 'paper1' ? 'Paper 1' : 'Paper 2'} · ${unit.unitLabel}` : '',
      shortTag: unit?.shortTag ?? '',
    }));
});

export const FEATURED_LABS = [
  {
    labId: 'sorting-visualizer' as const,
    topicId: 'p2-u7-t1',
    unitLabel: 'Paper 2 · Unit 7',
    title: 'Sorting Algorithm Visualizer',
    description: 'Step through Bubble, Selection, and Insertion Sort with live swaps and comparison counts.',
  },
  {
    labId: 'cpu-scheduling' as const,
    topicId: 'p2-u5-t1',
    unitLabel: 'Paper 2 · Unit 5',
    title: 'CPU Scheduling Gantt Lab',
    description: 'Simulate FCFS, SJF, and Round Robin with adjustable time quantum and live TAT/WT metrics.',
  },
  {
    labId: 'dfa-simulator' as const,
    topicId: 'p2-u8-t1',
    unitLabel: 'Paper 2 · Unit 8',
    title: 'DFA String Simulator',
    description: 'Trace binary inputs live across finite automaton states for classic NET exam languages.',
  },
  {
    labId: 'normalization-stepper' as const,
    topicId: 'p2-u4-t1',
    unitLabel: 'Paper 2 · Unit 4',
    title: 'Normalization Stepper (1NF–BCNF)',
    description: 'Walk through functional dependency decomposition and watch anomalies disappear step by step.',
  },
  {
    labId: 'osi-inspector' as const,
    topicId: 'p2-u9-t1',
    unitLabel: 'Paper 2 · Unit 9',
    title: 'OSI 7-Layer Stack Inspector',
    description: 'Explore PDUs, core protocols, and networking hardware across every OSI and TCP/IP layer.',
  },
  {
    labId: 'quant-calculator' as const,
    topicId: 'p1-u5-t1',
    unitLabel: 'Paper 1 · Unit V',
    title: 'Quantitative Formula Lab',
    description: 'Compute Compound Interest, equal-distance average speed, and Profit & Loss shortcuts live.',
  },
];
