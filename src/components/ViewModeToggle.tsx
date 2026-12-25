import React, { useEffect, useState } from 'react';
import { LayoutGrid, List } from 'lucide-react';

export type ViewMode = 'card' | 'list';

export function useViewMode(storageKey: string, initial: ViewMode = 'card') {
  const [viewMode, setViewMode] = useState<ViewMode>(() => {
    try {
      const saved = window.localStorage.getItem(storageKey);
      return saved === 'list' || saved === 'card' ? saved : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(storageKey, viewMode);
    } catch {
      // Ignore storage errors
    }
  }, [storageKey, viewMode]);

  return [viewMode, setViewMode] as const;
}

interface ViewModeToggleProps {
  value: ViewMode;
  onChange: (mode: ViewMode) => void;
}

export function ViewModeToggle({ value, onChange }: ViewModeToggleProps) {
  return (
    <div
      className="flex items-center gap-0.5 rounded-lg border border-border bg-muted p-0.5 shrink-0"
      role="group"
      aria-label="Toggle layout view"
    >
      <button
        type="button"
        onClick={() => onChange('card')}
        aria-pressed={value === 'card'}
        title="Card view"
        className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
          value === 'card'
            ? 'bg-background text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        <LayoutGrid className="size-3.5" />
        <span className="hidden sm:inline">Card</span>
      </button>
      <button
        type="button"
        onClick={() => onChange('list')}
        aria-pressed={value === 'list'}
        title="List view"
        className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
          value === 'list'
            ? 'bg-background text-foreground shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        <List className="size-3.5" />
        <span className="hidden sm:inline">List</span>
      </button>
    </div>
  );
}
