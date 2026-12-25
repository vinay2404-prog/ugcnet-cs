import React, { useMemo, useState } from 'react';
import { BookOpen, FileCheck, FlaskConical, Layers, Network, Search, ArrowRight } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { SEARCH_INDEX } from '../data/syllabus';
import { AppRoute } from '../data/types';

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (route: AppRoute) => void;
}

export function SearchDialog({ open, onOpenChange, onNavigate }: SearchDialogProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return SEARCH_INDEX.filter((item) => item.kind === 'lab' || item.kind === 'topic').slice(0, 10);
    }
    return SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.keywords.includes(q)
    ).slice(0, 14);
  }, [query]);

  const handleSelect = (item: (typeof SEARCH_INDEX)[number]) => {
    onOpenChange(false);
    setQuery('');
    if (item.kind === 'pyq' && item.pyqPaperId) {
      onNavigate({ view: 'pyq', initialPaperId: item.pyqPaperId });
      return;
    }
    onNavigate({ view: 'reader', topicId: item.topicId });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl p-0 gap-0 overflow-hidden">
        <DialogHeader className="sr-only">
          <DialogTitle>Search tutorials, units, and labs</DialogTitle>
        </DialogHeader>
        <div className="flex items-center gap-3 border-b border-border px-4 py-3">
          <Search className="size-4 text-muted-foreground shrink-0" />
          <Input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search syllabus units, algorithms, formulas, or labs..."
            className="border-0 shadow-none focus-visible:ring-0 px-0 h-8 text-sm bg-transparent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs text-muted-foreground hover:text-foreground cursor-pointer shrink-0"
            >
              Clear
            </button>
          )}
        </div>

        <div className="max-h-[380px] overflow-y-auto portal-scroll p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-sm text-muted-foreground">
              No matching tutorials or units found for "{query}".
            </div>
          ) : (
            <div className="space-y-0.5">
              <div className="px-2.5 py-1.5 text-xs font-medium text-muted-foreground">
                {query ? `${results.length} matching results` : 'Quick jumps & interactive labs'}
              </div>
              {results.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  className="flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2.5 text-left transition-colors hover:bg-muted cursor-pointer"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="mt-0.5 flex size-7 items-center justify-center rounded-md bg-accent text-accent-foreground shrink-0">
                      {item.kind === 'pyq' ? (
                        <FileCheck className="size-3.5" />
                      ) : item.kind === 'lab' ? (
                        <FlaskConical className="size-3.5" />
                      ) : item.kind === 'diagram' ? (
                        <Network className="size-3.5" />
                      ) : item.kind === 'unit' ? (
                        <Layers className="size-3.5" />
                      ) : (
                        <BookOpen className="size-3.5" />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-foreground">
                        {item.title}
                      </div>
                      <div className="truncate text-xs text-muted-foreground">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="size-3.5 text-muted-foreground shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border bg-muted/40 px-4 py-2 text-xs text-muted-foreground">
          <span>Paper 1 (10 Units) · Paper 2 Code 87 (10 Units)</span>
          <span className="font-mono">Esc to close</span>
        </div>
      </DialogContent>
    </Dialog>
  );
}
