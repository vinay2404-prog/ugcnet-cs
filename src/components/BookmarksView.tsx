import React, { useState } from 'react';
import {
  ArrowRight,
  BookmarkX,
  CheckCircle2,
  Download,
  FileText,
  Trash2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { ALL_TOPICS, getTopicById, getUnitById } from '../data/syllabus';
import { AppRoute, UserProgress } from '../data/types';
import { ViewModeToggle, useViewMode } from './ViewModeToggle';

interface BookmarksViewProps {
  progress: UserProgress;
  onNavigate: (route: AppRoute) => void;
  onToggleBookmark: (topicId: string) => void;
  onClearAll: () => void;
}

export function BookmarksView({
  progress,
  onNavigate,
  onToggleBookmark,
  onClearAll,
}: BookmarksViewProps) {
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [bookmarkView, setBookmarkView] = useViewMode('netprep_bookmarks_view_v1', 'card');

  const bookmarkedTopics = progress.bookmarkedTopicIds
    .map((id) => getTopicById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const notedTopics = Object.entries(progress.notesByTopicId)
    .map(([topicId, note]) => ({ topic: getTopicById(topicId), note }))
    .filter((entry): entry is { topic: NonNullable<typeof entry.topic>; note: string } =>
      Boolean(entry.topic)
    );

  const handleExportNotes = () => {
    const lines = [
      '# NETPrep CS — Saved Study Notes (UGC NET Code 87)',
      `Generated on ${new Date().toLocaleDateString()}`,
      '',
    ];
    for (const { topic, note } of notedTopics) {
      const unit = getUnitById(topic.unitId);
      lines.push(`## ${unit ? `${unit.unitLabel}: ` : ''}${topic.title}`);
      lines.push(note.trim());
      lines.push('');
    }
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'netprep-cs-notes.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-[1040px] px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1">
          <div className="text-xs font-medium text-primary">Saved Locally in Browser</div>
          <h1 className="text-3xl font-extrabold text-foreground">Bookmarks &amp; Study Notes</h1>
          <p className="text-sm text-muted-foreground">
            {progress.completedTopicIds.length} of {ALL_TOPICS.length} tutorials completed ·{' '}
            {bookmarkedTopics.length} bookmarked · {notedTopics.length} notes saved
          </p>
        </div>

        <div className="flex items-center gap-2">
          {notedTopics.length > 0 && (
            <Button variant="outline" size="sm" onClick={handleExportNotes}>
              <Download className="size-3.5 mr-1.5" />
              Export Notes (.md)
            </Button>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setConfirmResetOpen(true)}
            className="text-destructive hover:text-destructive"
          >
            <Trash2 className="size-3.5 mr-1.5" />
            Reset Progress
          </Button>
        </div>
      </header>

      {/* Bookmarked Tutorials */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-xl font-bold text-foreground">Bookmarked Tutorials</h2>
          {bookmarkedTopics.length > 0 && (
            <ViewModeToggle value={bookmarkView} onChange={setBookmarkView} />
          )}
        </div>
        {bookmarkedTopics.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-8 text-center space-y-3">
            <p className="text-sm text-muted-foreground">
              You have not bookmarked any tutorials yet. Click "Bookmark" inside any article to
              save it for quick revision.
            </p>
            <Button size="sm" onClick={() => onNavigate({ view: 'home' })}>
              Browse Syllabus
            </Button>
          </div>
        ) : bookmarkView === 'list' ? (
          <div className="overflow-hidden rounded-xl border border-border bg-card divide-y divide-border">
            {bookmarkedTopics.map((t) => {
              const unit = getUnitById(t.unitId);
              const done = progress.completedTopicIds.includes(t.id);
              return (
                <div
                  key={t.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-3.5 transition-colors hover:bg-muted/40"
                >
                  <div className="min-w-0 space-y-0.5">
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span>{t.paper === 'paper1' ? 'Paper 1' : 'Paper 2'}</span>
                      <span aria-hidden="true">·</span>
                      <span>{unit?.unitLabel}</span>
                      {done && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="flex items-center gap-1 text-primary font-medium">
                            <CheckCircle2 className="size-3" /> Completed
                          </span>
                        </>
                      )}
                    </div>
                    <h3 className="text-sm font-bold text-foreground truncate">{t.title}</h3>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'reader', topicId: t.id })}
                      className="text-xs font-semibold text-primary hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Open →
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(t.id)}
                      className="text-xs text-muted-foreground hover:text-destructive cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {bookmarkedTopics.map((t) => {
              const unit = getUnitById(t.unitId);
              const done = progress.completedTopicIds.includes(t.id);
              return (
                <div
                  key={t.id}
                  className="flex flex-col justify-between rounded-lg border border-border bg-card p-5 space-y-3"
                >
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>
                        {t.paper === 'paper1' ? 'Paper 1' : 'Paper 2'} · {unit?.unitLabel}
                      </span>
                      {done && (
                        <span className="flex items-center gap-1 text-primary font-medium">
                          <CheckCircle2 className="size-3.5" /> Completed
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-bold text-foreground">{t.title}</h3>
                    <p className="text-xs text-muted-foreground line-clamp-2">{t.summary}</p>
                  </div>
                  <div className="flex items-center justify-between border-t border-border pt-3">
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'reader', topicId: t.id })}
                      className="flex items-center gap-1 text-sm font-semibold text-primary hover:underline cursor-pointer"
                    >
                      Open Tutorial
                      <ArrowRight className="size-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(t.id)}
                      className="flex items-center gap-1 text-xs text-muted-foreground hover:text-destructive cursor-pointer"
                    >
                      <BookmarkX className="size-3.5" />
                      Remove
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Personal Notes */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold text-foreground">Personal Study Notes</h2>
        {notedTopics.length === 0 ? (
          <div className="rounded-lg border border-border bg-card p-8 text-center">
            <p className="text-sm text-muted-foreground">
              Add custom revision notes from any tutorial page to compile your personal cheat sheet
              here.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {notedTopics.map(({ topic, note }) => {
              const unit = getUnitById(topic.unitId);
              return (
                <div key={topic.id} className="rounded-lg border border-border bg-card p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                      <FileText className="size-4 text-primary" />
                      <span>
                        {unit?.unitLabel}: {topic.shortTitle}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate({ view: 'reader', topicId: topic.id })}
                      className="text-xs font-medium text-primary hover:underline cursor-pointer"
                    >
                      Edit in Article
                    </button>
                  </div>
                  <p className="whitespace-pre-wrap text-sm text-muted-foreground leading-relaxed">
                    {note}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <Dialog open={confirmResetOpen} onOpenChange={setConfirmResetOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset all saved progress?</DialogTitle>
            <DialogDescription>
              This will clear your completed topics, bookmarks, personal study notes, and CBT mock
              attempt history from this browser.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmResetOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                onClearAll();
                setConfirmResetOpen(false);
              }}
            >
              Reset Everything
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
