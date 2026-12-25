/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { TooltipProvider } from '@/components/ui/tooltip';
import { BookmarksView } from './components/BookmarksView';
import { ErrorBoundary } from './components/ErrorBoundary';
import { HomeView } from './components/HomeView';
import { PortalHeader } from './components/PortalHeader';
import { PracticeView } from './components/PracticeView';
import { ProfileView } from './components/ProfileView';
import { PyqView } from './components/PyqView';
import { SearchDialog } from './components/SearchDialog';
import { TutorialReader } from './components/TutorialReader';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { EXAM_META } from './data/syllabus';
import { AppRoute } from './data/types';
import { useStudyProgress, useTheme } from './hooks/useStudyProgress';

function PortalApp() {
  const [route, setRoute] = useState<AppRoute>({ view: 'home' });
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const { user, profile } = useAuth();

  const {
    progress,
    streak,
    effectiveStreak,
    todayActions,
    checkedInToday,
    activityByDate,
    syncStatus,
    toggleCompleted,
    toggleBookmark,
    saveNote,
    markVisited,
    recordAttempt,
    recordCheckIn,
    clearAllProgress,
  } = useStudyProgress(user?.uid, profile);

  const { theme, toggleTheme } = useTheme();

  // Keyboard shortcut Cmd/Ctrl + K for global search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = (next: AppRoute) => {
    setRoute(next);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <TooltipProvider>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <PortalHeader
          route={route}
          onNavigate={handleNavigate}
          onOpenSearch={() => setSearchOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
          showMobileSidebarTrigger={route.view === 'reader'}
          onOpenMobileMenu={() => setMobileDrawerOpen(true)}
          effectiveStreak={effectiveStreak}
          isSignedIn={Boolean(user)}
          displayName={profile?.displayName ?? user?.displayName}
          photoURL={profile?.photoURL ?? user?.photoURL}
        />

        <main className="flex-1">
          {route.view === 'home' && (
            <HomeView
              progress={progress}
              onNavigate={handleNavigate}
              onOpenSearch={() => setSearchOpen(true)}
              filterPaper="all"
              effectiveStreak={effectiveStreak}
              todayActions={todayActions}
              dailyGoal={profile?.dailyGoal ?? 2}
            />
          )}

          {route.view === 'paper' && (
            <HomeView
              progress={progress}
              onNavigate={handleNavigate}
              onOpenSearch={() => setSearchOpen(true)}
              filterPaper={route.paper}
              effectiveStreak={effectiveStreak}
              todayActions={todayActions}
              dailyGoal={profile?.dailyGoal ?? 2}
            />
          )}

          {route.view === 'reader' && (
            <TutorialReader
              topicId={route.topicId}
              progress={progress}
              onNavigate={handleNavigate}
              onToggleCompleted={toggleCompleted}
              onToggleBookmark={toggleBookmark}
              onSaveNote={saveNote}
              onMarkVisited={markVisited}
              mobileDrawerOpen={mobileDrawerOpen}
              onMobileDrawerChange={setMobileDrawerOpen}
            />
          )}

          {route.view === 'practice' && (
            <PracticeView
              progress={progress}
              initialUnitId={route.initialUnitId}
              autoStartMode={route.autoStartMode}
              pyqPaperId={route.pyqPaperId}
              onRecordAttempt={recordAttempt}
              onNavigate={handleNavigate}
            />
          )}

          {route.view === 'pyq' && (
            <PyqView
              initialPaperId={route.initialPaperId}
              progress={progress}
              onNavigate={handleNavigate}
            />
          )}

          {route.view === 'bookmarks' && (
            <BookmarksView
              progress={progress}
              onNavigate={handleNavigate}
              onToggleBookmark={toggleBookmark}
              onClearAll={clearAllProgress}
            />
          )}

          {route.view === 'profile' && (
            <ProfileView
              progress={progress}
              streak={streak}
              effectiveStreak={effectiveStreak}
              todayActions={todayActions}
              checkedInToday={checkedInToday}
              activityByDate={activityByDate}
              syncStatus={syncStatus}
              onCheckIn={recordCheckIn}
              onNavigate={handleNavigate}
            />
          )}
        </main>

        <footer className="border-t border-border bg-card mt-12">
          <div className="mx-auto flex flex-col sm:flex-row max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 py-6 text-xs text-muted-foreground">
            <div className="font-semibold text-foreground">
              NETPrep CS · {EXAM_META.title} (Code {EXAM_META.code})
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavigate({ view: 'paper', paper: 'paper1' })}
                className="hover:text-foreground cursor-pointer"
              >
                Paper 1
              </button>
              <button
                type="button"
                onClick={() => handleNavigate({ view: 'paper', paper: 'paper2' })}
                className="hover:text-foreground cursor-pointer"
              >
                Paper 2
              </button>
              <button
                type="button"
                onClick={() => handleNavigate({ view: 'pyq' })}
                className="hover:text-foreground cursor-pointer"
              >
                PYQ Papers
              </button>
              <button
                type="button"
                onClick={() => handleNavigate({ view: 'practice' })}
                className="hover:text-foreground cursor-pointer"
              >
                CBT Mock Tests
              </button>
              <button
                type="button"
                onClick={() => handleNavigate({ view: 'bookmarks' })}
                className="hover:text-foreground cursor-pointer"
              >
                Bookmarks
              </button>
              <button
                type="button"
                onClick={() => handleNavigate({ view: 'profile' })}
                className="hover:text-foreground cursor-pointer"
              >
                Profile
              </button>
            </div>
          </div>
        </footer>

        <SearchDialog
          open={searchOpen}
          onOpenChange={setSearchOpen}
          onNavigate={handleNavigate}
        />
      </div>
    </TooltipProvider>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <PortalApp />
      </AuthProvider>
    </ErrorBoundary>
  );
}
