export type PaperId = 'paper1' | 'paper2';

export type LabId =
  | 'sorting-visualizer'
  | 'cpu-scheduling'
  | 'dfa-simulator'
  | 'normalization-stepper'
  | 'osi-inspector'
  | 'quant-calculator';

export type DiagramId =
  | 'memory-hierarchy'
  | 'pipeline-stages'
  | 'er-notation'
  | 'process-states'
  | 'deadlock-rag'
  | 'avl-rotations'
  | 'chomsky-venn'
  | 'compiler-phases'
  | 'tcp-handshake'
  | 'minimax-tree'
  | 'square-of-opposition'
  | 'bloom-pyramid'
  | 'communication-loop';

export type CalloutTone = 'tip' | 'formula' | 'exam' | 'warning';

export type ContentBlock =
  | { type: 'heading'; id: string; level: 2 | 3; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'list'; ordered?: boolean; items: string[] }
  | {
      type: 'code';
      language: string;
      title?: string;
      code: string;
    }
  | {
      type: 'table';
      caption?: string;
      headers: string[];
      rows: string[][];
    }
  | {
      type: 'callout';
      tone: CalloutTone;
      title: string;
      body: string;
    }
  | {
      type: 'formula';
      title: string;
      expression: string;
      note?: string;
    }
  | {
      type: 'lab';
      labId: LabId;
      title: string;
      subtitle: string;
    }
  | {
      type: 'diagram';
      diagramId: DiagramId;
      title: string;
      caption?: string;
    };

export interface QuizQuestion {
  id: string;
  paper: PaperId;
  unitId: string;
  topicId: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface Topic {
  id: string;
  unitId: string;
  paper: PaperId;
  title: string;
  shortTitle: string;
  readTimeMinutes: number;
  weightage: 'High' | 'Medium' | 'Standard';
  summary: string;
  keyPoints: string[];
  blocks: ContentBlock[];
  checkpointQuiz: QuizQuestion[];
}

export interface SyllabusUnit {
  id: string;
  paper: PaperId;
  unitLabel: string; // e.g., "Unit I" or "Unit 1"
  shortTag: string; // e.g., "DSA", "OS", "Teaching"
  title: string;
  description: string;
  subtopics: string[];
  estimatedQuestions: string;
  topics: Topic[];
}

export interface MockAttempt {
  id: string;
  dateIso: string;
  mode: 'full' | 'paper1' | 'paper2' | 'unit';
  title: string;
  totalQuestions: number;
  attempted: number;
  correct: number;
  marks: number;
  maxMarks: number;
  durationSeconds: number;
  unitBreakdown: {
    unitId: string;
    unitTitle: string;
    correct: number;
    total: number;
  }[];
}

export type TargetCycle =
  | 'June 2026'
  | 'December 2026'
  | 'June 2027'
  | 'December 2027'
  | 'Self-Paced';

export const TARGET_CYCLES: TargetCycle[] = [
  'June 2026',
  'December 2026',
  'June 2027',
  'December 2027',
  'Self-Paced',
];

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL: string;
  targetCycle: TargetCycle;
  dailyGoal: number;
  bio: string;
  createdAtIso: string;
  updatedAtIso: string;
}

export interface StreakState {
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  totalStudyActions: number;
}

export interface DailyActivityRecord {
  dateKey: string;
  count: number;
  tutorialsCompleted: number;
  testsCompleted: number;
  notesSaved: number;
  checkIns: number;
}

export interface UserProgress {
  completedTopicIds: string[];
  bookmarkedTopicIds: string[];
  notesByTopicId: Record<string, string>;
  mockAttempts: MockAttempt[];
  lastVisitedTopicId: string | null;
}

export type AppRoute =
  | { view: 'home' }
  | { view: 'reader'; topicId: string }
  | {
      view: 'practice';
      initialUnitId?: string;
      autoStartMode?: 'full' | 'paper1' | 'paper2' | 'unit';
      pyqPaperId?: string;
    }
  | { view: 'pyq'; initialPaperId?: string }
  | { view: 'bookmarks' }
  | { view: 'profile' }
  | { view: 'paper'; paper: PaperId };
