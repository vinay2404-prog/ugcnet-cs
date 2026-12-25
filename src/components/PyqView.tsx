import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Play,
  Search,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { ALL_PYQ_QUESTIONS, PYQ_PAPERS, PyqPaper } from '../data/pyqPapers';
import { ALL_UNITS, getUnitById } from '../data/syllabus';
import { AppRoute, QuizQuestion, UserProgress } from '../data/types';
import { ViewModeToggle, useViewMode } from './ViewModeToggle';

interface PyqViewProps {
  initialPaperId?: string;
  progress: UserProgress;
  onNavigate: (route: AppRoute) => void;
}

export function PyqView({ initialPaperId, progress, onNavigate }: PyqViewProps) {
  const [selectedPaperId, setSelectedPaperId] = useState<string | null>(
    initialPaperId ?? null
  );
  const [activeMode, setActiveMode] = useState<'papers' | 'bank'>('papers');
  const [yearFilter, setYearFilter] = useState<'all' | number>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [paperView, setPaperView] = useViewMode('netprep_pyq_view_v1', 'card');

  // All-150 Question Bank filters
  const [bankPaper, setBankPaper] = useState<'all' | 'paper1' | 'paper2'>('all');
  const [bankUnitId, setBankUnitId] = useState<string>('all');
  const [bankDifficulty, setBankDifficulty] = useState<'all' | 'Easy' | 'Medium' | 'Hard'>('all');
  const [bankRevealAll, setBankRevealAll] = useState(false);

  React.useEffect(() => {
    setSelectedPaperId(initialPaperId ?? null);
  }, [initialPaperId]);

  const activePaper = useMemo(
    () => (selectedPaperId ? PYQ_PAPERS.find((p) => p.id === selectedPaperId) ?? null : null),
    [selectedPaperId]
  );

  const years = useMemo(
    () => Array.from(new Set(PYQ_PAPERS.map((p) => p.year))).sort((a, b) => b - a),
    []
  );

  const filteredPapers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PYQ_PAPERS.filter((p) => {
      if (yearFilter !== 'all' && p.year !== yearFilter) return false;
      if (!q) return true;
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.questions.some((qq) => qq.question.toLowerCase().includes(q))
      );
    });
  }, [yearFilter, searchQuery]);

  const filteredBankQuestions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_PYQ_QUESTIONS.filter((item) => {
      if (bankPaper !== 'all' && item.paper !== bankPaper) return false;
      if (bankUnitId !== 'all' && item.unitId !== bankUnitId) return false;
      if (bankDifficulty !== 'all' && item.difficulty !== bankDifficulty) return false;
      if (!q) return true;
      return (
        item.question.toLowerCase().includes(q) ||
        item.explanation.toLowerCase().includes(q) ||
        item.options.some((opt) => opt.toLowerCase().includes(q))
      );
    });
  }, [bankPaper, bankUnitId, bankDifficulty, searchQuery]);

  if (activePaper) {
    return (
      <SolvedPaperReader
        paper={activePaper}
        onBack={() => setSelectedPaperId(null)}
        onNavigate={onNavigate}
      />
    );
  }

  const p1Total = ALL_PYQ_QUESTIONS.filter((q) => q.paper === 'paper1').length;
  const p2Total = ALL_PYQ_QUESTIONS.filter((q) => q.paper === 'paper2').length;

  return (
    <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-border pb-6">
        <div className="space-y-2 max-w-2xl">
          <div className="text-xs font-medium text-primary">
            Subject Code 87 · 2019–2024 Memory-Based Practice Archive · {ALL_PYQ_QUESTIONS.length}{' '}
            Total Questions ({p1Total} P1 + {p2Total} P2)
          </div>
          <h1 className="text-3xl font-extrabold text-foreground">
            Previous Year Question Papers
          </h1>
          <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
            Practice {PYQ_PAPERS.length} exam cycles from 2019 to 2024, browse all{' '}
            {ALL_PYQ_QUESTIONS.length} questions by unit and difficulty, or launch the full 3-hour
            CBT marathon with no negative marking.
          </p>
        </div>

        <Button
          size="lg"
          onClick={() =>
            onNavigate({
              view: 'practice',
              pyqPaperId: 'pyq-marathon-150',
            })
          }
          className="whitespace-nowrap shrink-0"
        >
          <Play className="size-4 mr-1.5" />
          Start {ALL_PYQ_QUESTIONS.length}-Q CBT Marathon
        </Button>
      </header>

      {/* Top Mode Switcher + Search */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-1 rounded-lg bg-muted p-1 w-fit">
          <button
            type="button"
            onClick={() => setActiveMode('papers')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
              activeMode === 'papers'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            By Exam Paper ({PYQ_PAPERS.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveMode('bank')}
            className={`px-3.5 py-1.5 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
              activeMode === 'bank'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            All Questions Bank ({ALL_PYQ_QUESTIONS.length})
          </button>
        </div>

        <div className="relative w-full sm:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search any question, year, or keyword..."
            className="pl-9 h-9 text-xs bg-background"
          />
        </div>
      </div>

      {activeMode === 'papers' ? (
        <>
          {/* Year filter bar + Card/List toggle */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-1 rounded-lg bg-muted/60 p-1 w-fit overflow-x-auto max-w-full">
              <button
                type="button"
                onClick={() => setYearFilter('all')}
                className={`px-3 py-1 text-xs font-medium rounded-md cursor-pointer whitespace-nowrap ${
                  yearFilter === 'all'
                    ? 'bg-background text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                All Years
              </button>
              {years.map((yr) => (
                <button
                  key={yr}
                  type="button"
                  onClick={() => setYearFilter(yr)}
                  className={`px-3 py-1 text-xs font-mono font-medium rounded-md cursor-pointer whitespace-nowrap ${
                    yearFilter === yr
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {yr}
                </button>
              ))}
            </div>
            <ViewModeToggle value={paperView} onChange={setPaperView} />
          </div>

          {filteredPapers.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              No papers match your filter criteria.
            </div>
          ) : paperView === 'list' ? (
            <div className="overflow-hidden rounded-xl border border-border bg-card divide-y divide-border">
              {filteredPapers.map((paper) => {
                const bestAttempt = progress.mockAttempts
                  .filter((a) => a.title === paper.title)
                  .sort((a, b) => b.marks - a.marks)[0];
                return (
                  <div
                    key={paper.id}
                    className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-muted/40"
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        <span className="font-mono">{paper.cycle}</span>
                        <span aria-hidden="true">·</span>
                        <span>{paper.shift}</span>
                        <span aria-hidden="true">·</span>
                        <span>{paper.difficulty}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">
                          {paper.questions.length} Q / {paper.questions.length * 2} Marks
                        </span>
                        {bestAttempt && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono font-semibold text-primary tabular-nums">
                              Best: {bestAttempt.marks}/{bestAttempt.maxMarks}
                            </span>
                          </>
                        )}
                      </div>
                      <h2 className="text-sm sm:text-base font-bold text-foreground">
                        {paper.title}
                      </h2>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <Button
                        size="sm"
                        onClick={() => onNavigate({ view: 'practice', pyqPaperId: paper.id })}
                      >
                        <Play className="size-3.5 mr-1" />
                        CBT Test
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedPaperId(paper.id);
                          window.scrollTo({ top: 0, behavior: 'auto' });
                        }}
                      >
                        Solved Key
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredPapers.map((paper) => {
                const p1Count = paper.questions.filter((q) => q.paper === 'paper1').length;
                const p2Count = paper.questions.filter((q) => q.paper === 'paper2').length;
                const bestAttempt = progress.mockAttempts
                  .filter((a) => a.title === paper.title)
                  .sort((a, b) => b.marks - a.marks)[0];

                return (
                  <div
                    key={paper.id}
                    className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 transition-colors hover:border-primary/50 space-y-5"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                        <span>
                          {paper.cycle} · {paper.shift} · {paper.difficulty}
                        </span>
                        <span className="font-mono tabular-nums">
                          {paper.questions.length} Q / {paper.questions.length * 2} Marks
                        </span>
                      </div>

                      <h2 className="text-lg font-bold text-foreground">{paper.title}</h2>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {paper.summary}
                      </p>

                      <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground pt-1">
                        <span>Paper 1: {p1Count} Q</span>
                        <span aria-hidden="true">·</span>
                        <span>Paper 2: {p2Count} Q</span>
                        <span aria-hidden="true">·</span>
                        <span>{paper.sourceNote}</span>
                        {bestAttempt && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono font-semibold text-primary tabular-nums">
                              Best: {bestAttempt.marks}/{bestAttempt.maxMarks}
                            </span>
                          </>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 border-t border-border pt-4">
                      <Button
                        size="sm"
                        onClick={() =>
                          onNavigate({
                            view: 'practice',
                            pyqPaperId: paper.id,
                          })
                        }
                      >
                        <Play className="size-3.5 mr-1.5" />
                        Attempt as CBT Test
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedPaperId(paper.id);
                          window.scrollTo({ top: 0, behavior: 'auto' });
                        }}
                      >
                        <BookOpenCheck className="size-3.5 mr-1.5" />
                        Read Solved Paper
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      ) : (
        <div className="space-y-5">
          {/* Multi-filter bar for All Questions Bank */}
          <div className="flex flex-wrap items-center gap-3 rounded-lg border border-border bg-card p-4">
            <div className="flex items-center gap-1 rounded-md bg-muted p-1">
              {(
                [
                  { id: 'all', label: 'All Papers' },
                  { id: 'paper1', label: 'Paper 1' },
                  { id: 'paper2', label: 'Paper 2' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setBankPaper(tab.id)}
                  className={`px-2.5 py-1 text-xs font-medium rounded cursor-pointer ${
                    bankPaper === tab.id
                      ? 'bg-background text-foreground shadow-sm'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <Select
              value={bankUnitId}
              onValueChange={(val) => setBankUnitId(val ?? 'all')}
            >
              <SelectTrigger className="w-[240px] h-8 text-xs bg-background">
                <SelectValue placeholder="Filter by unit" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All 20 Units</SelectItem>
                {ALL_UNITS.map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.paper === 'paper1' ? 'P1' : 'P2'} · {u.unitLabel}: {u.shortTag}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={bankDifficulty}
              onValueChange={(val) =>
                setBankDifficulty((val as 'all' | 'Easy' | 'Medium' | 'Hard') ?? 'all')
              }
            >
              <SelectTrigger className="w-[140px] h-8 text-xs bg-background">
                <SelectValue placeholder="Difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Difficulty</SelectItem>
                <SelectItem value="Easy">Easy</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Hard">Hard</SelectItem>
              </SelectContent>
            </Select>

            <div className="ml-auto flex items-center gap-3">
              <span className="text-xs font-mono text-muted-foreground tabular-nums">
                Showing {filteredBankQuestions.length} / {ALL_PYQ_QUESTIONS.length}
              </span>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setBankRevealAll((r) => !r)}
                className="h-8 text-xs"
              >
                {bankRevealAll ? (
                  <EyeOff className="size-3.5 mr-1.5" />
                ) : (
                  <Eye className="size-3.5 mr-1.5" />
                )}
                {bankRevealAll ? 'Hide Keys' : 'Reveal All Keys'}
              </Button>
            </div>
          </div>

          {filteredBankQuestions.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-10 text-center text-sm text-muted-foreground">
              No questions match your current filters.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredBankQuestions.map((q, idx) => (
                <PyqSolvedQuestion
                  key={q.id}
                  q={q}
                  index={idx}
                  revealAll={bankRevealAll}
                  onOpenTopic={(topicId) => onNavigate({ view: 'reader', topicId })}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="rounded-lg border border-border bg-muted/40 px-5 py-3.5 text-xs text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Source Note: </strong>
        This archive compiles {ALL_PYQ_QUESTIONS.length} curated memory-based and previous-year
        pattern questions across 8 UGC NET Computer Science (Code 87) cycles (2019–2024) for
        comprehensive practice. Official verbatim NTA question booklets are copyrighted and
        published directly by NTA.
      </div>
    </div>
  );
}

/* ---------- Solved Paper Reader Mode ---------- */
function SolvedPaperReader({
  paper,
  onBack,
  onNavigate,
}: {
  paper: PyqPaper;
  onBack: () => void;
  onNavigate: (route: AppRoute) => void;
}) {
  const [sectionFilter, setSectionFilter] = useState<'all' | 'paper1' | 'paper2'>('all');
  const [revealAll, setRevealAll] = useState(true);

  const visibleQuestions = paper.questions.filter((q) =>
    sectionFilter === 'all' ? true : q.paper === sectionFilter
  );

  return (
    <div className="mx-auto max-w-[920px] px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer"
        >
          <ArrowLeft className="size-4" />
          Back to All PYQ Papers
        </button>

        <Button
          size="sm"
          onClick={() => onNavigate({ view: 'practice', pyqPaperId: paper.id })}
        >
          <Play className="size-3.5 mr-1.5" />
          Attempt Timed CBT
        </Button>
      </div>

      <header className="space-y-2 border-b border-border pb-5">
        <div className="text-xs text-muted-foreground">
          {paper.cycle} · {paper.shift} · {paper.sourceNote} · No Negative Marking
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">{paper.title}</h1>
        <p className="text-sm text-muted-foreground">{paper.summary}</p>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
          {(
            [
              { id: 'all', label: `All (${paper.questions.length})` },
              {
                id: 'paper1',
                label: `Paper 1 (${paper.questions.filter((q) => q.paper === 'paper1').length})`,
              },
              {
                id: 'paper2',
                label: `Paper 2 (${paper.questions.filter((q) => q.paper === 'paper2').length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSectionFilter(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                sectionFilter === tab.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Button size="sm" variant="outline" onClick={() => setRevealAll((r) => !r)}>
          {revealAll ? <EyeOff className="size-3.5 mr-1.5" /> : <Eye className="size-3.5 mr-1.5" />}
          {revealAll ? 'Hide Answer Key' : 'Show Answer Key'}
        </Button>
      </div>

      <div className="space-y-4">
        {visibleQuestions.map((q, idx) => (
          <PyqSolvedQuestion
            key={q.id}
            q={q}
            index={idx}
            revealAll={revealAll}
            onOpenTopic={(topicId) => onNavigate({ view: 'reader', topicId })}
          />
        ))}
      </div>
    </div>
  );
}

function PyqSolvedQuestion({
  q,
  index,
  revealAll,
  onOpenTopic,
}: {
  q: QuizQuestion;
  index: number;
  revealAll: boolean;
  onOpenTopic: (topicId: string) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const unit = getUnitById(q.unitId);
  const showSolution = revealAll || picked !== null;

  return (
    <div className="rounded-xl border border-border bg-card p-5 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
        <span>
          {q.paper === 'paper1' ? 'Paper 1' : 'Paper 2'} · {unit?.unitLabel} {unit?.shortTag} ·{' '}
          {q.difficulty}
        </span>
        <button
          type="button"
          onClick={() => onOpenTopic(q.topicId)}
          className="flex items-center gap-1 text-primary hover:underline cursor-pointer"
        >
          Revise Concept
          <ArrowRight className="size-3" />
        </button>
      </div>

      <h3 className="text-[15px] font-semibold text-foreground leading-relaxed">
        <span className="font-mono text-primary mr-2">Q{index + 1}.</span>
        {q.question}
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {q.options.map((opt, idx) => {
          const isCorrect = idx === q.correctIndex;
          const isUserPick = picked === idx;
          let cls = 'border-border bg-background text-foreground hover:border-primary/40';
          if (showSolution && isCorrect) {
            cls = 'border-primary bg-brand-subtle text-brand-foreground font-medium';
          } else if (isUserPick && !isCorrect) {
            cls = 'border-destructive bg-destructive/10 text-destructive';
          }

          return (
            <button
              key={idx}
              type="button"
              onClick={() => setPicked(idx)}
              className={`flex items-start gap-2.5 rounded-md border px-3 py-2.5 text-left text-xs sm:text-sm transition-colors cursor-pointer ${cls}`}
            >
              <span className="font-mono text-xs font-bold shrink-0 mt-0.5">
                {String.fromCharCode(65 + idx)}.
              </span>
              <span className="flex-1">{opt}</span>
              {showSolution && isCorrect && (
                <CheckCircle2 className="size-4 text-primary shrink-0 mt-0.5" />
              )}
              {isUserPick && !isCorrect && (
                <XCircle className="size-4 text-destructive shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {showSolution && (
        <div className="rounded-md border border-border bg-background p-3.5 text-xs text-muted-foreground leading-relaxed">
          <strong className="text-primary">
            Answer ({String.fromCharCode(65 + q.correctIndex)}):{' '}
          </strong>
          {q.explanation}
        </div>
      )}
    </div>
  );
}
