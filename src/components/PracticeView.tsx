import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Flag,
  Play,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { getPyqPaperById } from '../data/pyqPapers';
import { ALL_UNITS, QUESTION_BANK, getUnitById } from '../data/syllabus';
import { AppRoute, MockAttempt, QuizQuestion, UserProgress } from '../data/types';

interface PracticeViewProps {
  progress: UserProgress;
  initialUnitId?: string;
  autoStartMode?: 'full' | 'paper1' | 'paper2' | 'unit';
  pyqPaperId?: string;
  onRecordAttempt: (attempt: MockAttempt) => void;
  onNavigate: (route: AppRoute) => void;
}

type SessionStage = 'lobby' | 'exam' | 'result';

interface ActiveExam {
  mode: 'full' | 'paper1' | 'paper2' | 'unit';
  title: string;
  questions: QuizQuestion[];
  durationSeconds: number;
  answers: Record<string, number | undefined>;
  marked: Set<string>;
  visited: Set<string>;
}

function formatClock(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function PracticeView({
  progress,
  initialUnitId,
  autoStartMode,
  pyqPaperId,
  onRecordAttempt,
  onNavigate,
}: PracticeViewProps) {
  const [stage, setStage] = useState<SessionStage>('lobby');
  const [selectedUnitId, setSelectedUnitId] = useState<string>(initialUnitId ?? 'p2-u7');
  const [exam, setExam] = useState<ActiveExam | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [lastAttempt, setLastAttempt] = useState<MockAttempt | null>(null);

  const startTest = (mode: 'full' | 'paper1' | 'paper2' | 'unit', unitId?: string) => {
    let qs: QuizQuestion[] = [];
    let title = '';
    if (mode === 'full') {
      qs = [...QUESTION_BANK];
      title = 'Full CBT Mock Test (Paper 1 + Paper 2)';
    } else if (mode === 'paper1') {
      qs = QUESTION_BANK.filter((q) => q.paper === 'paper1');
      title = 'Paper 1 General Aptitude Drill';
    } else if (mode === 'paper2') {
      qs = QUESTION_BANK.filter((q) => q.paper === 'paper2');
      title = 'Paper 2 Computer Science (Code 87) Drill';
    } else {
      const targetUnit = unitId ?? selectedUnitId;
      const unitObj = getUnitById(targetUnit);
      qs = QUESTION_BANK.filter((q) => q.unitId === targetUnit);
      title = unitObj ? `${unitObj.unitLabel}: ${unitObj.title}` : 'Unit Quiz';
    }

    if (qs.length === 0) return;
    const durationSeconds = Math.max(qs.length * 72, 300); // 1.2 min/question standard pace
    setExam({
      mode,
      title,
      questions: qs,
      durationSeconds,
      answers: {},
      marked: new Set(),
      visited: new Set([qs[0].id]),
    });
    setCurrentIdx(0);
    setTimeLeft(durationSeconds);
    setStage('exam');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    if (pyqPaperId) {
      const pyq = getPyqPaperById(pyqPaperId);
      if (pyq) {
        const durationSeconds = Math.min(10800, Math.max(pyq.questions.length * 72, 300));
        setExam({
          mode: 'full',
          title: pyq.title,
          questions: pyq.questions,
          durationSeconds,
          answers: {},
          marked: new Set(),
          visited: new Set([pyq.questions[0].id]),
        });
        setCurrentIdx(0);
        setTimeLeft(durationSeconds);
        setStage('exam');
        window.scrollTo({ top: 0, behavior: 'auto' });
        return;
      }
    }
    if (autoStartMode) {
      startTest(autoStartMode, initialUnitId);
    }
    // Only auto-start when arriving with explicit trigger
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartMode, initialUnitId, pyqPaperId]);

  const finishExam = () => {
    if (!exam) return;
    let attempted = 0;
    let correct = 0;
    const byUnit: Record<string, { correct: number; total: number }> = {};

    for (const q of exam.questions) {
      if (!byUnit[q.unitId]) byUnit[q.unitId] = { correct: 0, total: 0 };
      byUnit[q.unitId].total++;
      const ans = exam.answers[q.id];
      if (ans !== undefined) {
        attempted++;
        if (ans === q.correctIndex) {
          correct++;
          byUnit[q.unitId].correct++;
        }
      }
    }

    const attempt: MockAttempt = {
      id: `att-${Date.now()}`,
      dateIso: new Date().toISOString(),
      mode: exam.mode,
      title: exam.title,
      totalQuestions: exam.questions.length,
      attempted,
      correct,
      marks: correct * 2, // +2 per correct, NO negative marking
      maxMarks: exam.questions.length * 2,
      durationSeconds: exam.durationSeconds - timeLeft,
      unitBreakdown: Object.entries(byUnit).map(([unitId, stat]) => ({
        unitId,
        unitTitle: getUnitById(unitId)?.shortTag ?? unitId,
        correct: stat.correct,
        total: stat.total,
      })),
    };

    onRecordAttempt(attempt);
    setLastAttempt(attempt);
    setStage('result');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  useEffect(() => {
    if (stage !== 'exam' || !exam) return;
    if (timeLeft <= 0) {
      finishExam();
      return;
    }
    const id = window.setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, timeLeft]);

  const unitCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const q of QUESTION_BANK) map[q.unitId] = (map[q.unitId] ?? 0) + 1;
    return map;
  }, []);

  if (stage === 'lobby') {
    const p1Count = QUESTION_BANK.filter((q) => q.paper === 'paper1').length;
    const p2Count = QUESTION_BANK.filter((q) => q.paper === 'paper2').length;

    return (
      <div className="mx-auto max-w-[1160px] px-4 sm:px-6 lg:px-8 py-10 space-y-10">
        <header className="space-y-2 border-b border-border pb-6">
          <div className="text-xs font-medium text-primary">
            Computer-Based Test (CBT) Simulator · +2 Marks / Question · No Negative Marking
          </div>
          <h1 className="text-3xl font-extrabold text-foreground">Practice &amp; Mock Tests</h1>
          <p className="text-sm sm:text-base text-muted-foreground max-w-2xl">
            Train under realistic NTA CBT conditions with a live timer, question status palette,
            mark-for-review workflow, and instant unit-wise analysis.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex flex-col justify-between rounded-xl border border-primary/40 bg-brand-subtle p-6 space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-mono text-primary tabular-nums">
                {QUESTION_BANK.length} Q · {QUESTION_BANK.length * 2} Marks
              </div>
              <h2 className="text-lg font-bold text-foreground">Full Mixed CBT Mock</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Combined Paper 1 and Paper 2 (Code 87) questions spanning all 20 syllabus units.
              </p>
            </div>
            <Button onClick={() => startTest('full')} className="w-full">
              <Play className="size-3.5 mr-1.5" />
              Start Full Mock
            </Button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-mono text-muted-foreground tabular-nums">
                {p1Count} Q · {p1Count * 2} Marks
              </div>
              <h2 className="text-lg font-bold text-foreground">Paper 1 Aptitude Drill</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Teaching, Research, Logical Reasoning, Indian Logic, DI, ICT, Environment &amp; Higher Ed.
              </p>
            </div>
            <Button variant="outline" onClick={() => startTest('paper1')} className="w-full">
              Start Paper 1
            </Button>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 space-y-5">
            <div className="space-y-2">
              <div className="text-xs font-mono text-muted-foreground tabular-nums">
                {p2Count} Q · {p2Count * 2} Marks
              </div>
              <h2 className="text-lg font-bold text-foreground">Paper 2 Core CS Drill</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Discrete Math, Architecture, Graphics, DBMS, OS, SE, DSA, TOC, Networks &amp; AI.
              </p>
            </div>
            <Button variant="outline" onClick={() => startTest('paper2')} className="w-full">
              Start Paper 2
            </Button>
          </div>
        </div>

        {/* Unit-wise launcher */}
        <section className="rounded-xl border border-border bg-card p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2 flex-1 max-w-lg">
            <h3 className="text-base font-bold text-foreground">Targeted Unit Quiz</h3>
            <p className="text-xs text-muted-foreground">
              Focus on a single syllabus unit to reinforce weak concepts right after reading.
            </p>
            <Select
              value={selectedUnitId}
              onValueChange={(val) => {
                if (val) setSelectedUnitId(val);
              }}
            >
              <SelectTrigger className="bg-background w-full">
                <SelectValue placeholder="Select a syllabus unit" />
              </SelectTrigger>
              <SelectContent>
                {ALL_UNITS.map((u) => (
                  <SelectItem key={u.id} value={u.id}>
                    {u.paper === 'paper1' ? 'P1' : 'P2'} · {u.unitLabel}: {u.title} (
                    {unitCounts[u.id] ?? 0} Q)
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button
            onClick={() => startTest('unit', selectedUnitId)}
            className="whitespace-nowrap shrink-0"
          >
            Launch Unit Quiz
          </Button>
        </section>

        {/* Attempt History */}
        {progress.mockAttempts.length > 0 && (
          <section className="space-y-3">
            <h3 className="text-lg font-bold text-foreground">Recent Test Attempts</h3>
            <div className="overflow-hidden rounded-lg border border-border bg-card">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Test Name</TableHead>
                    <TableHead className="text-right">Score</TableHead>
                    <TableHead className="text-right">Accuracy</TableHead>
                    <TableHead className="text-right">Time</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {progress.mockAttempts.slice(0, 6).map((att) => {
                    const acc = att.attempted > 0 ? Math.round((att.correct / att.attempted) * 100) : 0;
                    return (
                      <TableRow key={att.id}>
                        <TableCell className="font-medium text-foreground">
                          <div>{att.title}</div>
                          <div className="text-xs text-muted-foreground">
                            {new Date(att.dateIso).toLocaleDateString()}
                          </div>
                        </TableCell>
                        <TableCell className="text-right font-mono tabular-nums font-semibold text-primary">
                          {att.marks} / {att.maxMarks}
                        </TableCell>
                        <TableCell className="text-right font-mono tabular-nums">{acc}%</TableCell>
                        <TableCell className="text-right font-mono tabular-nums text-muted-foreground">
                          {formatClock(att.durationSeconds)}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </div>
          </section>
        )}
      </div>
    );
  }

  if (stage === 'exam' && exam) {
    const q = exam.questions[currentIdx];
    const currentAns = exam.answers[q.id];
    const isMarked = exam.marked.has(q.id);
    const unit = getUnitById(q.unitId);

    const jumpTo = (idx: number) => {
      const target = exam.questions[idx];
      const nextVisited = new Set(exam.visited);
      nextVisited.add(target.id);
      setExam({ ...exam, visited: nextVisited });
      setCurrentIdx(idx);
    };

    const setAnswer = (optIdx: number) => {
      setExam({
        ...exam,
        answers: { ...exam.answers, [q.id]: optIdx },
      });
    };

    const toggleMark = () => {
      const nextMarked = new Set(exam.marked);
      if (nextMarked.has(q.id)) nextMarked.delete(q.id);
      else nextMarked.add(q.id);
      setExam({ ...exam, marked: nextMarked });
    };

    const answeredCount = Object.values(exam.answers).filter((v) => v !== undefined).length;

    return (
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-6 space-y-5">
        {/* CBT Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-card px-5 py-3.5">
          <div>
            <div className="text-xs text-muted-foreground">{exam.title}</div>
            <div className="text-sm font-bold text-foreground font-mono tabular-nums">
              Question {currentIdx + 1} of {exam.questions.length} · Answered {answeredCount}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 font-mono text-sm font-semibold tabular-nums text-foreground">
              <Clock className="size-4 text-primary" />
              {formatClock(timeLeft)}
            </div>
            <Button size="sm" onClick={finishExam}>
              Submit Test
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Question Area */}
          <div className="lg:col-span-8 rounded-xl border border-border bg-card p-6 space-y-6">
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground border-b border-border pb-3">
              <span>
                {q.paper === 'paper1' ? 'Paper 1' : 'Paper 2'} · {unit?.unitLabel ?? ''} {unit?.shortTag ?? ''} · {q.difficulty}
              </span>
              <span className="font-mono">+2 Marks · 0 Negative</span>
            </div>

            <h2 className="text-base sm:text-lg font-semibold text-foreground leading-relaxed">
              {q.question}
            </h2>

            <div className="space-y-2.5">
              {q.options.map((opt, idx) => {
                const picked = currentAns === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAnswer(idx)}
                    className={`flex w-full items-center gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors cursor-pointer ${
                      picked
                        ? 'border-primary bg-brand-subtle text-brand-foreground font-medium'
                        : 'border-border bg-background text-foreground hover:border-primary/40'
                    }`}
                  >
                    <span className="font-mono text-xs font-bold shrink-0">
                      {String.fromCharCode(65 + idx)}.
                    </span>
                    <span>{opt}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm" variant={isMarked ? 'secondary' : 'outline'} onClick={toggleMark}>
                  <Flag className="size-3.5 mr-1.5" />
                  {isMarked ? 'Unmark Review' : 'Mark for Review'}
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  disabled={currentAns === undefined}
                  onClick={() => {
                    const nextAns = { ...exam.answers };
                    delete nextAns[q.id];
                    setExam({ ...exam, answers: nextAns });
                  }}
                >
                  Clear
                </Button>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={currentIdx === 0}
                  onClick={() => jumpTo(currentIdx - 1)}
                >
                  <ArrowLeft className="size-3.5 mr-1" />
                  Prev
                </Button>
                {currentIdx < exam.questions.length - 1 ? (
                  <Button size="sm" onClick={() => jumpTo(currentIdx + 1)}>
                    Save &amp; Next
                    <ArrowRight className="size-3.5 ml-1" />
                  </Button>
                ) : (
                  <Button size="sm" onClick={finishExam}>
                    Finish &amp; Score
                  </Button>
                )}
              </div>
            </div>
          </div>

          {/* Question Status Palette */}
          <aside className="lg:col-span-4 rounded-xl border border-border bg-card p-5 space-y-4">
            <div className="text-sm font-bold text-foreground">Question Palette</div>
            <div className="grid grid-cols-5 sm:grid-cols-6 gap-2">
              {exam.questions.map((item, idx) => {
                const answered = exam.answers[item.id] !== undefined;
                const marked = exam.marked.has(item.id);
                const visited = exam.visited.has(item.id);
                let style = 'bg-muted text-muted-foreground border-border';
                if (visited && !answered) style = 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/40';
                if (answered) style = 'bg-primary text-primary-foreground border-primary';
                if (marked) style = 'bg-amber-500 text-white border-amber-500';
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    className={`h-9 rounded-md border font-mono text-xs font-semibold tabular-nums transition-transform cursor-pointer ${style} ${
                      idx === currentIdx ? 'ring-2 ring-ring ring-offset-2 ring-offset-card' : ''
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-sm bg-primary shrink-0" />
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-sm bg-amber-500 shrink-0" />
                <span>Marked Review</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-sm border border-rose-500/50 bg-rose-500/10 shrink-0" />
                <span>Not Answered</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="size-3 rounded-sm bg-muted border border-border shrink-0" />
                <span>Not Visited</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  /* Result & Solution Review */
  if (stage === 'result' && exam && lastAttempt) {
    const accuracy =
      lastAttempt.attempted > 0
        ? Math.round((lastAttempt.correct / lastAttempt.attempted) * 100)
        : 0;

    return (
      <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
          <div>
            <div className="text-xs font-medium text-primary">CBT Result Summary</div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground mt-1">
              {lastAttempt.title}
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={() => setStage('lobby')}>
              <RotateCcw className="size-3.5 mr-1.5" />
              New Test
            </Button>
            <Button size="sm" onClick={() => onNavigate({ view: 'home' })}>
              Back to Syllabus
            </Button>
          </div>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 border-b border-border pb-6">
          <div>
            <div className="text-xs text-muted-foreground">Marks Obtained</div>
            <div className="mt-1 font-mono text-2xl font-bold text-primary tabular-nums">
              {lastAttempt.marks} / {lastAttempt.maxMarks}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Correct / Attempted</div>
            <div className="mt-1 font-mono text-2xl font-bold text-foreground tabular-nums">
              {lastAttempt.correct} / {lastAttempt.attempted}
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Accuracy</div>
            <div className="mt-1 font-mono text-2xl font-bold text-foreground tabular-nums">
              {accuracy}%
            </div>
          </div>
          <div>
            <div className="text-xs text-muted-foreground">Time Taken</div>
            <div className="mt-1 font-mono text-2xl font-bold text-foreground tabular-nums">
              {formatClock(lastAttempt.durationSeconds)}
            </div>
          </div>
        </div>

        {/* Unit Breakdown */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-foreground">Unit-Wise Performance</h2>
          <div className="overflow-hidden rounded-lg border border-border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Unit</TableHead>
                  <TableHead className="text-right">Correct</TableHead>
                  <TableHead className="text-right">Total</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {lastAttempt.unitBreakdown.map((u) => {
                  const targetTopic = getUnitById(u.unitId)?.topics[0]?.id;
                  return (
                    <TableRow key={u.unitId}>
                      <TableCell className="font-medium text-foreground">{u.unitTitle}</TableCell>
                      <TableCell className="text-right font-mono tabular-nums">{u.correct}</TableCell>
                      <TableCell className="text-right font-mono tabular-nums">{u.total}</TableCell>
                      <TableCell className="text-right">
                        {targetTopic && (
                          <button
                            type="button"
                            onClick={() => onNavigate({ view: 'reader', topicId: targetTopic })}
                            className="text-xs font-medium text-primary hover:underline cursor-pointer"
                          >
                            Revise Notes
                          </button>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </section>

        {/* Full Answer Review */}
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-foreground">Detailed Answer Review</h2>
          {exam.questions.map((q, idx) => {
            const userAns = exam.answers[q.id];
            const isCorrect = userAns === q.correctIndex;
            return (
              <div key={q.id} className="rounded-lg border border-border bg-card p-5 space-y-2.5">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="text-sm font-semibold text-foreground leading-relaxed">
                    <span className="font-mono text-primary mr-2">Q{idx + 1}.</span>
                    {q.question}
                  </h3>
                  <span
                    className={`flex items-center gap-1 text-xs font-semibold shrink-0 ${
                      userAns === undefined
                        ? 'text-muted-foreground'
                        : isCorrect
                        ? 'text-primary'
                        : 'text-destructive'
                    }`}
                  >
                    {userAns === undefined ? (
                      'Unattempted'
                    ) : isCorrect ? (
                      <>
                        <CheckCircle2 className="size-3.5" /> +2
                      </>
                    ) : (
                      <>
                        <XCircle className="size-3.5" /> 0
                      </>
                    )}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground space-y-1">
                  <div>
                    Your answer:{' '}
                    <span className="font-medium text-foreground">
                      {userAns !== undefined
                        ? `${String.fromCharCode(65 + userAns)}. ${q.options[userAns]}`
                        : 'Not attempted'}
                    </span>
                  </div>
                  <div>
                    Correct answer:{' '}
                    <span className="font-medium text-primary">
                      {String.fromCharCode(65 + q.correctIndex)}. {q.options[q.correctIndex]}
                    </span>
                  </div>
                </div>
                <p className="rounded-md border border-border bg-background p-3 text-xs text-muted-foreground leading-relaxed">
                  {q.explanation}
                </p>
              </div>
            );
          })}
        </section>
      </div>
    );
  }

  return null;
}
