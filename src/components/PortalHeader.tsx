import React, { useState } from 'react';
import { Flame, Menu, Moon, Search, Sun, User as UserIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ALL_UNITS } from '../data/syllabus';
import { AppRoute, PaperId } from '../data/types';
import { getUserInitials } from '../lib/streak';

interface PortalHeaderProps {
  route: AppRoute;
  onNavigate: (route: AppRoute) => void;
  onOpenSearch: () => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenMobileMenu?: () => void;
  showMobileSidebarTrigger?: boolean;
  effectiveStreak: number;
  isSignedIn: boolean;
  displayName?: string | null;
  photoURL?: string | null;
}

const NAV_ITEMS: { label: string; isActive: (r: AppRoute) => boolean; target: AppRoute }[] = [
  { label: 'Syllabus', isActive: (r) => r.view === 'home', target: { view: 'home' } },
  {
    label: 'Paper 1',
    isActive: (r) => r.view === 'paper' && r.paper === 'paper1',
    target: { view: 'paper', paper: 'paper1' },
  },
  {
    label: 'Paper 2',
    isActive: (r) => r.view === 'paper' && r.paper === 'paper2',
    target: { view: 'paper', paper: 'paper2' },
  },
  { label: 'Practice', isActive: (r) => r.view === 'practice', target: { view: 'practice' } },
  { label: 'Bookmarks', isActive: (r) => r.view === 'bookmarks', target: { view: 'bookmarks' } },
];

export function PortalHeader({
  route,
  onNavigate,
  onOpenSearch,
  theme,
  onToggleTheme,
  onOpenMobileMenu,
  showMobileSidebarTrigger,
  effectiveStreak,
  isSignedIn,
  displayName,
  photoURL,
}: PortalHeaderProps) {
  const [avatarError, setAvatarError] = useState(false);

  const activeUnitId =
    route.view === 'reader'
      ? ALL_UNITS.find((u) => u.topics.some((t) => t.id === route.topicId))?.id
      : undefined;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Brand wordmark (single text element) */}
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            className="text-lg font-extrabold tracking-tight text-primary whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            NETPrep CS
          </button>

          {/* Zone 2: 5 concise single-line navigation links */}
          <nav className="hidden md:flex items-center gap-6" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => {
              const active = item.isActive(route);
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => onNavigate(item.target)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-primary'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-primary" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Streak + Profile/Sign-In + Primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'profile' })}
              title="Daily study streak"
              className="flex h-8 items-center gap-1 rounded-md border border-border bg-card px-2.5 text-xs font-mono font-bold tabular-nums text-foreground transition-colors hover:border-primary/60 cursor-pointer whitespace-nowrap shrink-0"
            >
              <Flame className={`size-3.5 ${effectiveStreak > 0 ? 'text-primary' : 'text-muted-foreground'}`} />
              <span>{effectiveStreak}</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate({ view: 'profile' })}
              className={`flex h-8 items-center gap-1.5 rounded-md border px-2.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                route.view === 'profile'
                  ? 'border-primary bg-brand-subtle text-primary'
                  : 'border-border bg-card text-foreground hover:border-primary/60'
              }`}
              aria-label={isSignedIn ? 'Open profile' : 'Sign in'}
            >
              {isSignedIn ? (
                photoURL && !avatarError ? (
                  <img
                    src={photoURL}
                    alt={displayName || 'Profile'}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarError(true)}
                    className="size-5 rounded-full object-cover"
                  />
                ) : (
                  <span className="flex size-5 items-center justify-center rounded-full bg-primary/15 text-[10px] font-bold text-primary">
                    {getUserInitials(displayName)}
                  </span>
                )
              ) : (
                <UserIcon className="size-3.5" />
              )}
              <span className="hidden sm:inline">{isSignedIn ? 'Profile' : 'Sign In'}</span>
            </button>

            <Button
              size="sm"
              onClick={() => onNavigate({ view: 'practice', autoStartMode: 'full' })}
              className="whitespace-nowrap shrink-0 px-3 sm:px-4"
            >
              Start Mock
            </Button>
          </div>
        </div>
      </header>

      {/* GeeksforGeeks-style secondary horizontal subject bar */}
      <div className="border-b border-border bg-card">
        <div className="mx-auto flex h-11 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar py-1 min-w-0">
            {showMobileSidebarTrigger && onOpenMobileMenu && (
              <button
                type="button"
                onClick={onOpenMobileMenu}
                className="mr-2 flex lg:hidden items-center gap-1.5 rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground whitespace-nowrap shrink-0 hover:bg-muted cursor-pointer"
                aria-label="Open syllabus menu"
              >
                <Menu className="size-3.5" />
                Topics
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate({ view: 'pyq' })}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'pyq'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              Past Papers
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ view: 'paper', paper: 'paper1' as PaperId })}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                route.view === 'paper' && route.paper === 'paper1'
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              Paper 1 Aptitude
            </button>
            <span className="text-border select-none px-0.5" aria-hidden="true">|</span>
            {ALL_UNITS.filter((u) => u.paper === 'paper2').map((unit) => {
              const isUnitActive = activeUnitId === unit.id;
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => {
                    if (unit.topics[0]) {
                      onNavigate({ view: 'reader', topicId: unit.topics[0].id });
                    }
                  }}
                  className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isUnitActive
                      ? 'bg-accent text-accent-foreground'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                  }`}
                >
                  {unit.shortTag}
                </button>
              );
            })}
          </div>

          {/* Utility controls in toolbar below top bar */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="flex items-center gap-2 rounded-md border border-border bg-background px-3 py-1 text-xs text-muted-foreground transition-colors hover:border-ring/50 hover:text-foreground whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Search syllabus and tutorials"
            >
              <Search className="size-3.5" />
              <span className="hidden sm:inline">Search topics</span>
              <kbd className="hidden md:inline rounded border border-border bg-muted px-1 py-0.5 font-mono text-[10px] text-muted-foreground">
                ⌘K
              </kbd>
            </button>
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex size-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-colors hover:text-foreground hover:bg-muted cursor-pointer shrink-0"
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
            >
              {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Compact mobile view switcher */}
      <div className="flex md:hidden items-center gap-1 overflow-x-auto no-scrollbar border-b border-border bg-background px-4 py-2">
        {NAV_ITEMS.map((item) => {
          const active = item.isActive(route);
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigate(item.target)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-accent text-accent-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </>
  );
}
