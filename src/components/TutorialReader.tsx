import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  FileText,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Textarea } from '@/components/ui/textarea';
import {
  ALL_TOPICS,
  ALL_UNITS,
  getAdjacentTopics,
  getTopicById,
  getUnitById,
} from '../data/syllabus';
import { AppRoute, ContentBlock, QuizQuestion, UserProgress } from '../data/types';
import { TheoryDiagramCard } from './diagrams/TheoryDiagrams';
import { InteractiveLabCard } from './labs/InteractiveLabs';

interface TutorialReaderProps {
  topicId: string;
  progress: UserProgress;
  onNavigate: (route: AppRoute) => void;
  onToggleCompleted: (topicId: string) => void;
  onToggleBookmark: (topicId: string) => void;
  onSaveNote: (topicId: string, note: string) => void;
  onMarkVisited: (topicId: string) => void;
  mobileDrawerOpen: boolean;
  onMobileDrawerChange: (open: boolean) => void;
}

export function TutorialReader({
  topicId,
  progress,
  onNavigate,
  onToggleCompleted,
  onToggleBookmark,
  onSaveNote,
  onMarkVisited,
  mobileDrawerOpen,
  onMobileDrawerChange,
}: TutorialReaderProps) {
  const topic = getTopicById(topicId) ?? ALL_TOPICS[0];
  const unit = getUnitById(topic.unitId);
  const { prev, next } = getAdjacentTopics(topic.id);

  const [sidebarFilter, setSidebarFilter] = useState('');
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteDraft, setNoteDraft] = useState(progress.notesByTopicId[topic.id] ?? '');

  useEffect(() => {
    onMarkVisited(topic.id);
    setNoteDraft(progress.notesByTopicId[topic.id] ?? '');
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [topic.id]);

  const isCompleted = progress.completedTopicIds.includes(topic.id);
  const isBookmarked = progress.bookmarkedTopicIds.includes(topic.id);

  const headings = useMemo(
    () =>
      topic.blocks.filter(
        (b): b is Extract<ContentBlock, { type: 'heading' }> => b.type === 'heading'
      ),
    [topic]
  );

  const unitDone = unit
    ? unit.topics.filter((t) => progress.completedTopicIds.includes(t.id)).length
    : 0;
  const unitTotal = unit ? unit.topics.length : 1;
  const unitPct = Math.round((unitDone / unitTotal) * 100);

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="border-b border-border p-3">
        <Input
          value={sidebarFilter}
          onChange={(e) => setSidebarFilter(e.target.value)}
          placeholder="Filter units or topics..."
          className="h-8 text-xs"
        />
      </div>
      <div className="flex-1 overflow-y-auto portal-scroll p-2 space-y-3">
        {(['paper2', 'paper1'] as const).map((paperKey) => {
          const units = ALL_UNITS.filter((u) => {
            if (u.paper !== paperKey) return false;
            const q = sidebarFilter.trim().toLowerCase();
            if (!q) return true;
            return (
              u.title.toLowerCase().includes(q) ||
              u.shortTag.toLowerCase().includes(q) ||
              u.topics.some((t) => t.title.toLowerCase().includes(q))
            );
          });
          if (units.length === 0) return null;

          return (
            <div key={paperKey} className="space-y-1">
              <div className="px-2 pt-1 pb-1 text-xs font-bold text-muted-foreground">
                {paperKey === 'paper2' ? 'Paper 2 · Computer Science' : 'Paper 1 · General Aptitude'}
              </div>
              {units.map((u) => {
                const isCurrentUnit = u.id === topic.unitId;
                return (
                  <Collapsible key={u.id} defaultOpen={isCurrentUnit || sidebarFilter.trim().length > 0}>
                    <CollapsibleTrigger className="flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs font-semibold text-sidebar-foreground hover:bg-sidebar-accent transition-colors cursor-pointer">
                      <span className="truncate">
                        {u.unitLabel}: {u.shortTag}
                      </span>
                      <ChevronDown className="size-3.5 shrink-0 text-muted-foreground" />
                    </CollapsibleTrigger>
                    <CollapsibleContent className="ml-2 mt-0.5 space-y-0.5 border-l border-border pl-2">
                      {u.topics.map((t) => {
                        const active = t.id === topic.id;
                        const done = progress.completedTopicIds.includes(t.id);
                        return (
                          <button
                            key={t.id}
                            type="button"
                            onClick={() => {
                              onNavigate({ view: 'reader', topicId: t.id });
                              onMobileDrawerChange(false);
                            }}
                            className={`flex w-full items-center justify-between gap-2 rounded-md px-2 py-1.5 text-left text-xs transition-colors cursor-pointer ${
                              active
                                ? 'bg-sidebar-accent font-semibold text-sidebar-accent-foreground'
                                : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                            }`}
                          >
                            <span className="truncate">{t.shortTitle}</span>
                            {done && <CheckCircle2 className="size-3.5 text-primary shrink-0" />}
                          </button>
                        );
                      })}
                    </CollapsibleContent>
                  </Collapsible>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="mx-auto flex max-w-[1440px] min-h-[calc(100vh-100px)]">
      {/* Left Desktop Sidebar */}
      <aside className="hidden lg:block w-[270px] shrink-0 border-r border-border bg-sidebar sticky top-[56px] h-[calc(100vh-56px)]">
        {sidebarContent}
      </aside>

      {/* Mobile Sidebar Sheet */}
      <Sheet open={mobileDrawerOpen} onOpenChange={onMobileDrawerChange}>
        <SheetContent side="left" className="w-[290px] p-0 bg-sidebar">
          <SheetHeader className="border-b border-border px-4 py-3 text-left">
            <SheetTitle className="text-sm font-bold">Syllabus Topics</SheetTitle>
          </SheetHeader>
          <div className="h-[calc(100vh-52px)]">{sidebarContent}</div>
        </SheetContent>
      </Sheet>

      {/* Center Article Column */}
      <article className="flex-1 min-w-0 px-4 sm:px-8 lg:px-12 py-8">
        <div className="mx-auto max-w-[760px] space-y-6">
          {/* Breadcrumb */}
          <div className="flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'home' })}
              className="hover:text-foreground cursor-pointer"
            >
              Syllabus
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'paper', paper: topic.paper })}
              className="hover:text-foreground cursor-pointer"
            >
              {topic.paper === 'paper1' ? 'Paper 1' : 'Paper 2'}
            </button>
            {unit && (
              <>
                <span>/</span>
                <span>{unit.unitLabel}: {unit.shortTag}</span>
              </>
            )}
          </div>

          {/* Article Header */}
          <header className="space-y-3 border-b border-border pb-6">
            <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
              <span>{topic.paper === 'paper1' ? 'Paper 1' : 'Paper 2 · Code 87'}</span>
              <span aria-hidden="true">·</span>
              <span>{topic.readTimeMinutes} min read</span>
              <span aria-hidden="true">·</span>
              <span>{topic.weightage} Exam Weightage</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground leading-tight">
              {topic.title}
            </h1>
            <p className="text-[15.5px] text-muted-foreground leading-relaxed">{topic.summary}</p>

            {/* Action bar */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Button
                size="sm"
                variant={isCompleted ? 'secondary' : 'default'}
                onClick={() => onToggleCompleted(topic.id)}
              >
                <CheckCircle2 className="size-3.5 mr-1.5" />
                {isCompleted ? 'Completed' : 'Mark Complete'}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onToggleBookmark(topic.id)}
              >
                {isBookmarked ? (
                  <BookmarkCheck className="size-3.5 mr-1.5 text-primary" />
                ) : (
                  <Bookmark className="size-3.5 mr-1.5" />
                )}
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setNoteOpen((o) => !o)}
              >
                <FileText className="size-3.5 mr-1.5" />
                {progress.notesByTopicId[topic.id] ? 'Edit Notes' : 'Add Notes'}
              </Button>
            </div>

            {noteOpen && (
              <div className="mt-4 rounded-lg border border-border bg-card p-4 space-y-2.5">
                <div className="flex items-center justify-between text-xs font-medium text-foreground">
                  <span>Personal Study Note (saved locally)</span>
                  <span className="text-muted-foreground">Auto-synced to Bookmarks</span>
                </div>
                <Textarea
                  rows={3}
                  value={noteDraft}
                  onChange={(e) => setNoteDraft(e.target.value)}
                  placeholder="Write quick revision mnemonics, formulas, or PYQ reminders for this topic..."
                  className="text-sm bg-background"
                />
                <div className="flex items-center justify-end gap-2">
                  <Button size="sm" variant="ghost" onClick={() => setNoteOpen(false)}>
                    Close
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => {
                      onSaveNote(topic.id, noteDraft);
                      setNoteOpen(false);
                    }}
                  >
                    Save Note
                  </Button>
                </div>
              </div>
            )}
          </header>

          {/* Key Takeaways box */}
          <div className="rounded-lg border border-border bg-brand-subtle p-5 space-y-2.5">
            <h2 className="text-sm font-bold text-brand-foreground">Quick Exam Takeaways</h2>
            <ul className="space-y-1.5 text-sm text-foreground leading-relaxed">
              {topic.keyPoints.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="mt-1 font-mono text-xs text-primary shrink-0">
                    {idx + 1}.
                  </span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Content Blocks */}
          <div className="space-y-5 text-[15.5px] leading-[1.72] text-foreground">
            {topic.blocks.map((block, idx) => (
              <ContentBlockRenderer key={idx} block={block} />
            ))}
          </div>

          {/* Checkpoint Quiz */}
          {topic.checkpointQuiz.length > 0 && (
            <section id="checkpoint-quiz" className="border-t border-border pt-8 space-y-4">
              <div>
                <h2 className="text-xl font-bold text-foreground">Topic Checkpoint Quiz</h2>
                <p className="text-sm text-muted-foreground">
                  Verify your understanding with instant answer explanations.
                </p>
              </div>
              <div className="space-y-4">
                {topic.checkpointQuiz.map((q, idx) => (
                  <InlineCheckpointQuestion key={q.id} q={q} index={idx} />
                ))}
              </div>
            </section>
          )}

          {/* Previous / Next Navigation */}
          <nav className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 border-t border-border pt-6">
            {prev ? (
              <button
                type="button"
                onClick={() => onNavigate({ view: 'reader', topicId: prev.id })}
                className="flex flex-col items-start rounded-lg border border-border bg-card px-4 py-3 text-left transition-colors hover:border-primary/50 cursor-pointer"
              >
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <ArrowLeft className="size-3" />
                  Previous Topic
                </span>
                <span className="mt-0.5 text-sm font-semibold text-foreground">{prev.shortTitle}</span>
              </button>
            ) : (
              <div />
            )}

            {next ? (
              <button
                type="button"
                onClick={() => onNavigate({ view: 'reader', topicId: next.id })}
                className="flex flex-col items-end rounded-lg border border-border bg-card px-4 py-3 text-right transition-colors hover:border-primary/50 cursor-pointer"
              >
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  Next Topic
                  <ArrowRight className="size-3" />
                </span>
                <span className="mt-0.5 text-sm font-semibold text-foreground">{next.shortTitle}</span>
              </button>
            ) : (
              <Button onClick={() => onNavigate({ view: 'practice', autoStartMode: 'full' })}>
                Take Full CBT Mock Test
                <ArrowRight className="ml-1.5 size-4" />
              </Button>
            )}
          </nav>
        </div>
      </article>

      {/* Right Sticky TOC Sidebar */}
      <aside className="hidden xl:block w-[240px] shrink-0 border-l border-border bg-background sticky top-[56px] h-[calc(100vh-56px)] p-5 space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-bold text-foreground">On This Page</div>
          <ul className="space-y-1.5 text-xs">
            {headings.map((h) => (
              <li key={h.id}>
                <a
                  href={`#${h.id}`}
                  className="text-muted-foreground hover:text-primary transition-colors block leading-snug"
                >
                  {h.text}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#checkpoint-quiz"
                className="text-muted-foreground hover:text-primary transition-colors block"
              >
                Topic Checkpoint Quiz
              </a>
            </li>
          </ul>
        </div>

        {unit && (
          <div className="space-y-2 border-t border-border pt-5">
            <div className="text-xs font-bold text-foreground">{unit.unitLabel} Progress</div>
            <Progress value={unitPct} className="h-1.5" />
            <div className="flex items-center justify-between text-xs text-muted-foreground font-mono tabular-nums">
              <span>{unitDone}/{unitTotal} done</span>
              <span>{unitPct}%</span>
            </div>
            <Button
              size="sm"
              variant="outline"
              className="w-full mt-2"
              onClick={() =>
                onNavigate({
                  view: 'practice',
                  initialUnitId: unit.id,
                  autoStartMode: 'unit',
                })
              }
            >
              Start Unit Quiz
            </Button>
          </div>
        )}
      </aside>
    </div>
  );
}

function ContentBlockRenderer({ block }: { block: ContentBlock }) {
  if (block.type === 'heading') {
    if (block.level === 2) {
      return (
        <h2
          id={block.id}
          className="scroll-mt-24 pt-4 text-xl font-bold text-foreground border-b border-border/70 pb-1.5"
        >
          {block.text}
        </h2>
      );
    }
    return (
      <h3 id={block.id} className="scroll-mt-24 pt-2 text-lg font-semibold text-foreground">
        {block.text}
      </h3>
    );
  }

  if (block.type === 'paragraph') {
    return <p className="text-muted-foreground leading-relaxed">{block.text}</p>;
  }

  if (block.type === 'list') {
    const Tag = block.ordered ? 'ol' : 'ul';
    return (
      <Tag
        className={`space-y-1.5 pl-5 text-sm sm:text-[15px] text-muted-foreground ${
          block.ordered ? 'list-decimal' : 'list-disc'
        }`}
      >
        {block.items.map((item, idx) => (
          <li key={idx} className="leading-relaxed">
            {item}
          </li>
        ))}
      </Tag>
    );
  }

  if (block.type === 'code') {
    return <CodeBlock language={block.language} title={block.title} code={block.code} />;
  }

  if (block.type === 'table') {
    return (
      <div className="my-4 overflow-hidden rounded-lg border border-border bg-card">
        {block.caption && (
          <div className="border-b border-border bg-muted/40 px-4 py-2 text-xs font-medium text-muted-foreground">
            {block.caption}
          </div>
        )}
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {block.headers.map((h) => (
                  <TableHead key={h} className="text-xs font-semibold text-foreground whitespace-nowrap">
                    {h}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {block.rows.map((row, rIdx) => (
                <TableRow key={rIdx}>
                  {row.map((cell, cIdx) => (
                    <TableCell
                      key={cIdx}
                      className={`text-xs sm:text-sm ${
                        cIdx === 0 ? 'font-medium text-foreground' : 'text-muted-foreground'
                      }`}
                    >
                      {cell}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    );
  }

  if (block.type === 'formula') {
    return (
      <div className="my-4 rounded-lg border border-border bg-card p-4 space-y-1.5">
        <div className="text-xs font-semibold text-primary">{block.title}</div>
        <div className="overflow-x-auto font-mono text-sm sm:text-[15px] font-medium text-foreground">
          {block.expression}
        </div>
        {block.note && <p className="text-xs text-muted-foreground leading-relaxed">{block.note}</p>}
      </div>
    );
  }

  if (block.type === 'callout') {
    const surfaceClass =
      block.tone === 'warning'
        ? 'border-amber-500/35 bg-amber-500/5'
        : block.tone === 'exam'
        ? 'border-primary/35 bg-brand-subtle'
        : 'border-border bg-muted/40';
    return (
      <div className={`my-4 rounded-lg border p-4 space-y-1 ${surfaceClass}`}>
        <div className="text-xs font-bold text-foreground">{block.title}</div>
        <p className="text-sm text-muted-foreground leading-relaxed">{block.body}</p>
      </div>
    );
  }

  if (block.type === 'lab') {
    return (
      <InteractiveLabCard
        labId={block.labId}
        title={block.title}
        subtitle={block.subtitle}
      />
    );
  }

  if (block.type === 'diagram') {
    return (
      <TheoryDiagramCard
        diagramId={block.diagramId}
        title={block.title}
        caption={block.caption}
      />
    );
  }

  return null;
}

function CodeBlock({
  language,
  title,
  code,
}: {
  language: string;
  title?: string;
  code: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div className="my-4 overflow-hidden rounded-lg border border-border bg-[#0f1714] text-[#e5eee8]">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-xs">
        <span className="font-mono text-[#94a89e]">
          {title ? `${title} · ${language.toUpperCase()}` : language.toUpperCase()}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1 rounded px-2 py-0.5 text-xs text-[#c7d6cd] hover:bg-white/10 cursor-pointer"
        >
          {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 font-mono text-xs sm:text-[13px] leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function InlineCheckpointQuestion({ q, index }: { q: QuizQuestion; index: number }) {
  const [selected, setSelected] = useState<number | null>(null);
  const answered = selected !== null;
  const isCorrect = selected === q.correctIndex;

  return (
    <div className="rounded-lg border border-border bg-card p-5 space-y-3">
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-sm font-semibold text-foreground leading-relaxed">
          <span className="font-mono text-primary mr-2">Q{index + 1}.</span>
          {q.question}
        </h3>
        <span className="text-[11px] font-mono text-muted-foreground shrink-0">
          {q.difficulty}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-2">
        {q.options.map((opt, idx) => {
          const picked = selected === idx;
          const correctOpt = idx === q.correctIndex;
          let cls = 'border-border bg-background hover:border-primary/50 text-foreground';
          if (answered) {
            if (correctOpt) cls = 'border-primary bg-brand-subtle text-brand-foreground';
            else if (picked) cls = 'border-destructive bg-destructive/10 text-destructive';
            else cls = 'border-border bg-background/60 text-muted-foreground';
          }
          return (
            <button
              key={idx}
              type="button"
              disabled={answered}
              onClick={() => setSelected(idx)}
              className={`flex items-center gap-3 rounded-md border px-3.5 py-2.5 text-left text-sm transition-colors ${
                answered ? 'cursor-default' : 'cursor-pointer'
              } ${cls}`}
            >
              <span className="font-mono text-xs font-semibold shrink-0">
                {String.fromCharCode(65 + idx)}.
              </span>
              <span className="flex-1">{opt}</span>
              {answered && correctOpt && <CheckCircle2 className="size-4 text-primary shrink-0" />}
              {answered && picked && !correctOpt && <XCircle className="size-4 text-destructive shrink-0" />}
            </button>
          );
        })}
      </div>

      {answered && (
        <div className="rounded-md border border-border bg-background p-3 text-xs text-muted-foreground leading-relaxed">
          <strong className={isCorrect ? 'text-primary' : 'text-destructive'}>
            {isCorrect ? 'Correct! ' : 'Not quite. '}
          </strong>
          {q.explanation}
        </div>
      )}
    </div>
  );
}
