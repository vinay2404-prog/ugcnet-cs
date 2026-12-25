import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Flame,
  Play,
  Search,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ALL_PYQ_QUESTIONS, PYQ_PAPERS } from '../data/pyqPapers';
import {
  ALL_DIAGRAMS,
  ALL_TOPICS,
  ALL_UNITS,
  EXAM_META,
  FEATURED_LABS,
} from '../data/syllabus';
import { AppRoute, SyllabusUnit, UserProgress } from '../data/types';
import { ViewMode, ViewModeToggle, useViewMode } from './ViewModeToggle';

interface HomeViewProps {
  progress: UserProgress;
  onNavigate: (route: AppRoute) => void;
  onOpenSearch: () => void;
  filterPaper?: 'all' | 'paper1' | 'paper2';
  effectiveStreak?: number;
  todayActions?: number;
  dailyGoal?: number;
}

const QUICK_JUMP_TOPICS: { label: string; topicId: string }[] = [
  { label: 'DSA & Sorting', topicId: 'p2-u7-t1' },
  { label: 'DBMS Normalization', topicId: 'p2-u4-t1' },
  { label: 'OS Scheduling', topicId: 'p2-u5-t1' },
  { label: 'TOC & DFA', topicId: 'p2-u8-t1' },
  { label: 'OSI & TCP/IP', topicId: 'p2-u9-t1' },
  { label: 'Indian Logic', topicId: 'p1-u6-t1' },
];

export function HomeView({
  progress,
  onNavigate,
  onOpenSearch,
  filterPaper = 'all',
  effectiveStreak = 0,
  todayActions = 0,
  dailyGoal = 2,
}: HomeViewProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'paper1' | 'paper2' | 'in-progress'>(
    filterPaper === 'all' ? 'paper2' : filterPaper
  );
  const [syllabusView, setSyllabusView] = useViewMode('netprep_syllabus_view_v1', 'card');

  React.useEffect(() => {
    setActiveTab(filterPaper === 'all' ? 'paper2' : filterPaper);
  }, [filterPaper]);

  const p1Topics = useMemo(() => ALL_TOPICS.filter((t) => t.paper === 'paper1'), []);
  const p2Topics = useMemo(() => ALL_TOPICS.filter((t) => t.paper === 'paper2'), []);

  const p1Done = p1Topics.filter((t) => progress.completedTopicIds.includes(t.id)).length;
  const p2Done = p2Topics.filter((t) => progress.completedTopicIds.includes(t.id)).length;
  const p1Pct = p1Topics.length ? Math.round((p1Done / p1Topics.length) * 100) : 0;
  const p2Pct = p2Topics.length ? Math.round((p2Done / p2Topics.length) * 100) : 0;
  const totalDone = p1Done + p2Done;
  const totalPct = ALL_TOPICS.length ? Math.round((totalDone / ALL_TOPICS.length) * 100) : 0;
  const todayPct = Math.min(100, Math.round((todayActions / Math.max(1, dailyGoal)) * 100));

  const filteredUnits = useMemo(() => {
    return ALL_UNITS.filter((unit) => {
      if (activeTab === 'paper1') return unit.paper === 'paper1';
      if (activeTab === 'paper2') return unit.paper === 'paper2';
      if (activeTab === 'in-progress') {
        const doneInUnit = unit.topics.filter((t) =>
          progress.completedTopicIds.includes(t.id)
        ).length;
        return doneInUnit > 0 && doneInUnit < unit.topics.length;
      }
      return true;
    });
  }, [activeTab, progress.completedTopicIds]);

  const continueTopicId = progress.lastVisitedTopicId || ALL_TOPICS[0].id;

  return (
    <div className="w-full">
      {/* ---------------- SPLIT EDITORIAL HERO ---------------- */}
      {filterPaper === 'all' && (
        <section className="border-b border-border bg-card/60">
          <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left: Editorial headline, exam framing, CTAs, and inline search */}
              <div className="lg:col-span-7 space-y-6">
                <div className="space-y-3.5">
                  <div className="text-xs font-semibold tracking-wide uppercase text-primary">
                    UGC NET Subject Code {EXAM_META.code} · Paper 1 &amp; Paper 2
                  </div>
                  <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.08] text-foreground">
                    Structured mastery for Computer Science &amp; Aptitude.
                  </h1>
                  <p className="max-w-xl text-sm sm:text-base text-muted-foreground leading-relaxed">
                    Prepare across all 20 syllabus units with {ALL_TOPICS.length} concise
                    tutorials, {ALL_DIAGRAMS.length} vector diagrams, {FEATURED_LABS.length}{' '}
                    interactive CS labs, and {ALL_PYQ_QUESTIONS.length} solved previous year
                    questions.
                  </p>
                </div>

                {/* Primary & secondary CTAs */}
                <div className="flex flex-wrap items-center gap-3">
                  <Button
                    size="lg"
                    onClick={() => onNavigate({ view: 'practice', pyqPaperId: 'pyq-marathon-150' })}
                  >
                    <Play className="size-4 mr-1.5" />
                    Start {ALL_PYQ_QUESTIONS.length}-Q CBT Marathon
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => onNavigate({ view: 'reader', topicId: continueTopicId })}
                  >
                    {progress.lastVisitedTopicId ? 'Continue Reading' : 'Open First Tutorial'}
                    <ArrowRight className="size-4 ml-1.5" />
                  </Button>
                </div>

                {/* Inline compact search + quick jumps */}
                <div className="space-y-3 pt-1 max-w-xl">
                  <button
                    type="button"
                    onClick={onOpenSearch}
                    className="flex w-full items-center justify-between gap-3 rounded-lg border border-border bg-background px-4 py-2.5 text-left text-sm text-muted-foreground transition-colors hover:border-primary/70 cursor-pointer"
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Search className="size-4 text-primary shrink-0" />
                      <span className="truncate">
                        Search topics, formulas, diagrams, or 2024 PYQs...
                      </span>
                    </span>
                    <kbd className="hidden sm:inline rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground shrink-0">
                      ⌘K
                    </kbd>
                  </button>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs">
                    <span className="text-muted-foreground">Jump to:</span>
                    {QUICK_JUMP_TOPICS.map((item) => (
                      <button
                        key={item.topicId}
                        type="button"
                        onClick={() => onNavigate({ view: 'reader', topicId: item.topicId })}
                        className="font-medium text-foreground hover:text-primary hover:underline cursor-pointer whitespace-nowrap"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Live Study Command Card */}
              <div className="lg:col-span-5">
                <div className="rounded-xl border border-border bg-background p-6 space-y-5 shadow-sm">
                  <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
                    <div>
                      <div className="text-xs font-medium text-muted-foreground">
                        Preparation Snapshot
                      </div>
                      <div className="font-mono text-2xl font-extrabold text-foreground tabular-nums mt-0.5">
                        {totalPct}% Complete
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'profile' })}
                      className="flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-2 text-xs font-semibold text-foreground transition-colors hover:border-primary/60 cursor-pointer shrink-0"
                    >
                      <Flame
                        className={`size-4 ${effectiveStreak > 0 ? 'text-primary' : 'text-muted-foreground'}`}
                      />
                      <span className="font-mono tabular-nums">
                        {effectiveStreak} {effectiveStreak === 1 ? 'day' : 'days'}
                      </span>
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-foreground">Paper 2 · Core CS</span>
                        <span className="font-mono text-muted-foreground tabular-nums">
                          {p2Done}/{p2Topics.length} ({p2Pct}%)
                        </span>
                      </div>
                      <Progress value={p2Pct} className="h-2" />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-foreground">Paper 1 · Aptitude</span>
                        <span className="font-mono text-muted-foreground tabular-nums">
                          {p1Done}/{p1Topics.length} ({p1Pct}%)
                        </span>
                      </div>
                      <Progress value={p1Pct} className="h-2" />
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-foreground">Today&apos;s Goal</span>
                        <span className="font-mono text-muted-foreground tabular-nums">
                          {todayActions}/{dailyGoal} actions
                        </span>
                      </div>
                      <Progress value={todayPct} className="h-2" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 border-t border-border pt-4">
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'pyq' })}
                      className="rounded-lg border border-border bg-card px-3.5 py-2.5 text-left transition-colors hover:border-primary/60 cursor-pointer"
                    >
                      <div className="text-[11px] text-muted-foreground">Past Papers</div>
                      <div className="font-mono text-sm font-bold text-primary tabular-nums mt-0.5">
                        {PYQ_PAPERS.length} Cycles · {ALL_PYQ_QUESTIONS.length} Q
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'profile' })}
                      className="rounded-lg border border-border bg-card px-3.5 py-2.5 text-left transition-colors hover:border-primary/60 cursor-pointer"
                    >
                      <div className="text-[11px] text-muted-foreground">Profile &amp; Streak</div>
                      <div className="text-sm font-bold text-foreground mt-0.5">
                        Open Heatmap →
                      </div>
                    </button>
                  </div>

                  <div className="text-[11px] text-muted-foreground text-center font-mono tabular-nums">
                    150 Questions · 300 Marks · 3 Hours CBT · No Negative Marking
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8 py-10 space-y-12">
        {/* ---------------- PAPER OVERVIEW BANNER (FILTERED VIEWS) ---------------- */}
        {filterPaper !== 'all' && (
          <section className="border-b border-border pb-8 space-y-3">
            <div className="text-xs font-medium text-primary">
              {filterPaper === 'paper1'
                ? 'Common for All Subjects · 50 Questions · 100 Marks'
                : 'Subject Code 87 · 100 Questions · 200 Marks'}
            </div>
            <h1 className="text-3xl font-extrabold text-foreground">
              {filterPaper === 'paper1'
                ? 'Paper 1: Teaching & Research Aptitude'
                : 'Paper 2: Computer Science and Applications'}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground max-w-3xl leading-relaxed">
              {filterPaper === 'paper1'
                ? 'Complete coverage across all ten units from Teaching & Research Aptitude to Indian Logic, DI, ICT, Environment, and Higher Education.'
                : 'Complete coverage across all ten core CS units including Discrete Math, Architecture, Graphics, DBMS, OS, SE, DSA, TOC, Networks, and AI.'}
            </p>
            <div className="pt-2">
              <Button onClick={() => onNavigate({ view: 'practice', autoStartMode: filterPaper })}>
                Practice {filterPaper === 'paper1' ? 'Paper 1' : 'Paper 2'} Quiz
                <ArrowRight className="ml-1.5 size-4" />
              </Button>
            </div>
          </section>
        )}

        {/* ---------------- TWO-TRACK STUDY LAUNCHPAD ---------------- */}
        {filterPaper === 'all' && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-stretch">
            <div className="flex flex-col justify-between rounded-xl border border-primary/35 bg-brand-subtle p-6 sm:p-7 space-y-5">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-primary">
                  Track 1 · Subject Code 87 · 100 Questions / 200 Marks
                </div>
                <h2 className="text-2xl font-extrabold text-foreground">
                  Paper 2: Computer Science &amp; Applications
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  From Discrete Structures, Computer Architecture, and DBMS Normalization to
                  Operating Systems, Algorithms, TOC, Computer Networks, and AI.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                {ALL_UNITS.filter((u) => u.paper === 'paper2').map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      if (u.topics[0]) onNavigate({ view: 'reader', topicId: u.topics[0].id });
                    }}
                    className="rounded-md border border-border bg-background px-2.5 py-2 text-left font-medium text-foreground transition-colors hover:border-primary hover:text-primary cursor-pointer truncate"
                  >
                    {u.shortTag}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button onClick={() => onNavigate({ view: 'paper', paper: 'paper2' })}>
                  Explore Paper 2
                  <ArrowRight className="ml-1.5 size-4" />
                </Button>
                <Button
                  variant="outline"
                  onClick={() => onNavigate({ view: 'practice', autoStartMode: 'paper2' })}
                >
                  Paper 2 Quiz
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-border bg-card p-6 sm:p-7 space-y-5">
              <div className="space-y-2.5">
                <div className="text-xs font-semibold text-primary">
                  Track 2 · Common Paper · 50 Questions / 100 Marks
                </div>
                <h2 className="text-2xl font-extrabold text-foreground">
                  Paper 1: Teaching &amp; Research Aptitude
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Master Teaching, Research, Comprehension, Communication, Math Reasoning, Indian
                  Logic, Data Interpretation, ICT, Environment, and Higher Education.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
                {ALL_UNITS.filter((u) => u.paper === 'paper1').map((u) => (
                  <button
                    key={u.id}
                    type="button"
                    onClick={() => {
                      if (u.topics[0]) onNavigate({ view: 'reader', topicId: u.topics[0].id });
                    }}
                    className="rounded-md border border-border bg-background px-2.5 py-2 text-left font-medium text-foreground transition-colors hover:border-primary hover:text-primary cursor-pointer truncate"
                  >
                    {u.shortTag}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button variant="outline" onClick={() => onNavigate({ view: 'paper', paper: 'paper1' })}>
                  Explore Paper 1
                  <ArrowRight className="ml-1.5 size-4" />
                </Button>
                <button
                  type="button"
                  onClick={() => onNavigate({ view: 'practice', autoStartMode: 'paper1' })}
                  className="text-xs font-semibold text-primary hover:underline cursor-pointer"
                >
                  Start Paper 1 Quiz →
                </button>
              </div>
            </div>
          </section>
        )}

        {/* ---------------- COMPLETE SYLLABUS DIRECTORY ---------------- */}
        <section className="space-y-5 border-t border-border pt-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-foreground">Complete Syllabus Directory</h2>
              <p className="text-sm text-muted-foreground">
                Every unit and standalone tutorial organized for sequential study.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1 rounded-lg bg-muted p-1 w-fit overflow-x-auto">
                {(
                  [
                    { key: 'paper2', label: 'Paper 2 (10)' },
                    { key: 'paper1', label: 'Paper 1 (10)' },
                    { key: 'all', label: 'All Units (20)' },
                    { key: 'in-progress', label: 'In Progress' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveTab(tab.key)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      activeTab === tab.key
                        ? 'bg-background text-foreground shadow-sm'
                        : 'text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <ViewModeToggle value={syllabusView} onChange={setSyllabusView} />
            </div>
          </div>

          {filteredUnits.length === 0 ? (
            <div className="rounded-lg border border-border bg-card p-10 text-center space-y-3">
              <p className="text-sm text-muted-foreground">
                No units are currently in progress. Mark any tutorial complete to track mastery here.
              </p>
              <Button variant="outline" size="sm" onClick={() => setActiveTab('all')}>
                View All 20 Units
              </Button>
            </div>
          ) : (
            <UnitGrid
              units={filteredUnits}
              completedTopicIds={progress.completedTopicIds}
              viewMode={syllabusView}
              onNavigate={onNavigate}
            />
          )}
        </section>
      </div>
    </div>
  );
}

function UnitGrid({
  units,
  completedTopicIds,
  viewMode,
  onNavigate,
}: {
  units: SyllabusUnit[];
  completedTopicIds: string[];
  viewMode: ViewMode;
  onNavigate: (route: AppRoute) => void;
}) {
  if (viewMode === 'list') {
    return (
      <div className="overflow-hidden rounded-xl border border-border bg-card divide-y divide-border">
        {units.map((unit) => {
          const total = unit.topics.length;
          const done = unit.topics.filter((t) => completedTopicIds.includes(t.id)).length;
          const isComplete = total > 0 && done === total;

          return (
            <div
              key={unit.id}
              className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-muted/40"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                  <span>{unit.paper === 'paper1' ? 'Paper 1' : 'Paper 2'}</span>
                  <span aria-hidden="true">·</span>
                  <span>{unit.unitLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{unit.estimatedQuestions}</span>
                </div>
                <h3 className="text-sm sm:text-base font-bold text-foreground">
                  {unit.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted-foreground">
                  {unit.topics.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => onNavigate({ view: 'reader', topicId: t.id })}
                      className="hover:text-primary hover:underline cursor-pointer"
                    >
                      {t.shortTitle}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="flex items-center gap-1 font-mono text-xs tabular-nums text-muted-foreground">
                  {isComplete ? (
                    <span className="flex items-center gap-1 font-semibold text-primary">
                      <CheckCircle2 className="size-3.5" /> Done
                    </span>
                  ) : (
                    `${done}/${total}`
                  )}
                </span>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    if (unit.topics[0]) {
                      onNavigate({ view: 'reader', topicId: unit.topics[0].id });
                    }
                  }}
                >
                  Read
                </Button>
                <button
                  type="button"
                  onClick={() =>
                    onNavigate({
                      view: 'practice',
                      initialUnitId: unit.id,
                      autoStartMode: 'unit',
                    })
                  }
                  className="text-xs font-medium text-primary hover:underline cursor-pointer whitespace-nowrap"
                >
                  Quiz →
                </button>
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {units.map((unit) => {
        const total = unit.topics.length;
        const done = unit.topics.filter((t) => completedTopicIds.includes(t.id)).length;
        const isComplete = total > 0 && done === total;

        return (
          <div
            key={unit.id}
            className="flex flex-col justify-between rounded-xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>
                  {unit.paper === 'paper1' ? 'Paper 1' : 'Paper 2'} · {unit.unitLabel} ·{' '}
                  {unit.estimatedQuestions}
                </span>
                {isComplete ? (
                  <span className="flex items-center gap-1 font-medium text-primary">
                    <CheckCircle2 className="size-3.5" />
                    Done
                  </span>
                ) : (
                  <span className="font-mono tabular-nums">
                    {done}/{total}
                  </span>
                )}
              </div>

              <h3 className="text-base font-bold text-foreground">{unit.title}</h3>

              <ul className="space-y-1.5 text-xs">
                {unit.topics.map((topic) => {
                  const topicDone = completedTopicIds.includes(topic.id);
                  return (
                    <li key={topic.id}>
                      <button
                        type="button"
                        onClick={() => onNavigate({ view: 'reader', topicId: topic.id })}
                        className="flex w-full items-center justify-between gap-2 text-left text-muted-foreground hover:text-primary transition-colors cursor-pointer"
                      >
                        <span className="truncate">· {topic.shortTitle}</span>
                        {topicDone && <CheckCircle2 className="size-3.5 text-primary shrink-0" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-3.5">
              <button
                type="button"
                onClick={() => {
                  if (unit.topics[0]) {
                    onNavigate({ view: 'reader', topicId: unit.topics[0].id });
                  }
                }}
                className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-primary hover:underline cursor-pointer"
              >
                <BookOpen className="size-3.5" />
                Read Unit
              </button>
              <button
                type="button"
                onClick={() =>
                  onNavigate({
                    view: 'practice',
                    initialUnitId: unit.id,
                    autoStartMode: 'unit',
                  })
                }
                className="text-xs font-medium text-muted-foreground hover:text-foreground cursor-pointer"
              >
                Unit Quiz →
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
