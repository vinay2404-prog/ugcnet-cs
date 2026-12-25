import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  where,
} from 'firebase/firestore';
import {
  DailyActivityRecord,
  MockAttempt,
  StreakState,
  UserProfile,
  UserProgress,
} from '../data/types';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import {
  computeNextStreak,
  getEffectiveStreak,
  getLocalDateKey,
} from '../lib/streak';

const STORAGE_KEY = 'netprep_cs_progress_v1';
const STREAK_KEY = 'netprep_cs_streak_v1';
const ACTIVITY_KEY = 'netprep_cs_activity_v1';
const THEME_KEY = 'netprep_cs_theme_v1';

const DEFAULT_PROGRESS: UserProgress = {
  completedTopicIds: [],
  bookmarkedTopicIds: [],
  notesByTopicId: {},
  mockAttempts: [],
  lastVisitedTopicId: null,
};

const DEFAULT_STREAK: StreakState = {
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: '',
  totalStudyActions: 0,
};

type ActivityKind = 'tutorial' | 'test' | 'note' | 'checkin';

function sanitizeId(raw: string, maxLen = 80): string {
  const cleaned = raw.replace(/[^a-zA-Z0-9_\-]/g, '-').slice(0, maxLen);
  return cleaned || `id-${Date.now()}`;
}

function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      completedTopicIds: Array.isArray(parsed.completedTopicIds)
        ? parsed.completedTopicIds.filter((x): x is string => typeof x === 'string').slice(0, 100)
        : [],
      bookmarkedTopicIds: Array.isArray(parsed.bookmarkedTopicIds)
        ? parsed.bookmarkedTopicIds.filter((x): x is string => typeof x === 'string').slice(0, 100)
        : [],
      notesByTopicId:
        parsed.notesByTopicId && typeof parsed.notesByTopicId === 'object'
          ? parsed.notesByTopicId
          : {},
      mockAttempts: Array.isArray(parsed.mockAttempts) ? parsed.mockAttempts.slice(0, 50) : [],
      lastVisitedTopicId:
        typeof parsed.lastVisitedTopicId === 'string' ? parsed.lastVisitedTopicId : null,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function loadStreak(): StreakState {
  try {
    const raw = window.localStorage.getItem(STREAK_KEY);
    if (!raw) return DEFAULT_STREAK;
    const parsed = JSON.parse(raw) as Partial<StreakState>;
    const currentStreak =
      typeof parsed.currentStreak === 'number' && parsed.currentStreak >= 0
        ? Math.min(3650, Math.floor(parsed.currentStreak))
        : 0;
    const longestStreak = Math.max(
      currentStreak,
      typeof parsed.longestStreak === 'number' && parsed.longestStreak >= 0
        ? Math.min(3650, Math.floor(parsed.longestStreak))
        : 0
    );
    return {
      currentStreak,
      longestStreak,
      lastActiveDate: typeof parsed.lastActiveDate === 'string' ? parsed.lastActiveDate : '',
      totalStudyActions:
        typeof parsed.totalStudyActions === 'number' && parsed.totalStudyActions >= 0
          ? Math.min(1000000, Math.floor(parsed.totalStudyActions))
          : 0,
    };
  } catch {
    return DEFAULT_STREAK;
  }
}

function loadActivity(): Record<string, DailyActivityRecord> {
  try {
    const raw = window.localStorage.getItem(ACTIVITY_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as Record<string, DailyActivityRecord>;
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function mergeUnique(a: string[], b: string[], maxLen = 100): string[] {
  return Array.from(new Set([...a, ...b])).filter(Boolean).slice(0, maxLen);
}

export function useStudyProgress(authUid?: string | null, profile?: UserProfile | null) {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());
  const [streak, setStreak] = useState<StreakState>(() => loadStreak());
  const [activityByDate, setActivityByDate] = useState<Record<string, DailyActivityRecord>>(() =>
    loadActivity()
  );
  const [syncStatus, setSyncStatus] = useState<'local' | 'syncing' | 'synced'>('local');

  const progressRef = useRef(progress);
  const streakRef = useRef(streak);
  const activityRef = useRef(activityByDate);
  const syncedUidRef = useRef<string | null>(null);
  const noteTimersRef = useRef<Record<string, number>>({});

  useEffect(() => {
    progressRef.current = progress;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors
    }
  }, [progress]);

  useEffect(() => {
    streakRef.current = streak;
    try {
      window.localStorage.setItem(STREAK_KEY, JSON.stringify(streak));
    } catch {
      // Ignore quota errors
    }
  }, [streak]);

  useEffect(() => {
    activityRef.current = activityByDate;
    try {
      window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(activityByDate));
    } catch {
      // Ignore quota errors
    }
  }, [activityByDate]);

  useEffect(() => {
    return () => {
      Object.values(noteTimersRef.current).forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  const canSyncCloud = Boolean(authUid && profile && profile.uid === authUid);

  const pushProgressSummary = useCallback(
    async (uid: string, nextProgress: UserProgress, nextStreak: StreakState) => {
      const path = `users/${uid}/progress/summary`;
      try {
        const safeLongest = Math.max(nextStreak.currentStreak, nextStreak.longestStreak);
        await setDoc(doc(db, 'users', uid, 'progress', 'summary'), {
          ownerId: uid,
          completedTopicIds: nextProgress.completedTopicIds.slice(0, 100),
          bookmarkedTopicIds: nextProgress.bookmarkedTopicIds.slice(0, 100),
          lastVisitedTopicId: (nextProgress.lastVisitedTopicId || '').slice(0, 64),
          currentStreak: Math.min(3650, Math.max(0, Math.floor(nextStreak.currentStreak))),
          longestStreak: Math.min(3650, Math.max(0, Math.floor(safeLongest))),
          lastActiveDate: /^\d{4}-\d{2}-\d{2}$/.test(nextStreak.lastActiveDate)
            ? nextStreak.lastActiveDate
            : '',
          totalStudyActions: Math.min(1000000, Math.max(0, Math.floor(nextStreak.totalStudyActions))),
          updatedAt: serverTimestamp(),
        });
      } catch (error) {
        handleFirestoreError(error, OperationType.WRITE, path);
      }
    },
    []
  );

  const pushActivityDay = useCallback(async (uid: string, record: DailyActivityRecord) => {
    const path = `users/${uid}/activity/${record.dateKey}`;
    try {
      await setDoc(doc(db, 'users', uid, 'activity', record.dateKey), {
        ownerId: uid,
        dateKey: record.dateKey,
        count: Math.min(500, Math.max(1, Math.floor(record.count))),
        tutorialsCompleted: Math.min(200, Math.max(0, Math.floor(record.tutorialsCompleted))),
        testsCompleted: Math.min(100, Math.max(0, Math.floor(record.testsCompleted))),
        notesSaved: Math.min(200, Math.max(0, Math.floor(record.notesSaved))),
        checkIns: Math.min(10, Math.max(0, Math.floor(record.checkIns))),
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }, []);

  // Load cloud data once per signed-in session after parent /users/{uid} exists
  useEffect(() => {
    if (!canSyncCloud || !authUid) {
      syncedUidRef.current = null;
      setSyncStatus('local');
      return;
    }
    if (syncedUidRef.current === authUid) return;

    let cancelled = false;
    const syncInitial = async () => {
      setSyncStatus('syncing');
      try {
        const summaryRef = doc(db, 'users', authUid, 'progress', 'summary');
        const notesQ = query(
          collection(db, 'users', authUid, 'notes'),
          where('ownerId', '==', authUid),
          limit(60)
        );
        const attemptsQ = query(
          collection(db, 'users', authUid, 'attempts'),
          where('ownerId', '==', authUid),
          limit(50)
        );
        const activityQ = query(
          collection(db, 'users', authUid, 'activity'),
          where('ownerId', '==', authUid),
          limit(90)
        );

        const [summarySnap, notesSnap, attemptsSnap, activitySnap] = await Promise.all([
          getDoc(summaryRef),
          getDocs(notesQ),
          getDocs(attemptsQ),
          getDocs(activityQ),
        ]);

        if (cancelled) return;

        const cloudNotes: Record<string, string> = {};
        notesSnap.forEach((docSnap) => {
          const data = docSnap.data();
          if (typeof data.topicId === 'string' && typeof data.content === 'string') {
            cloudNotes[data.topicId] = data.content;
          }
        });

        const cloudAttempts: MockAttempt[] = [];
        attemptsSnap.forEach((docSnap) => {
          const d = docSnap.data();
          cloudAttempts.push({
            id: typeof d.attemptId === 'string' ? d.attemptId : docSnap.id,
            dateIso: typeof d.dateIso === 'string' ? d.dateIso : new Date().toISOString(),
            mode:
              d.mode === 'full' || d.mode === 'paper1' || d.mode === 'paper2' || d.mode === 'unit'
                ? d.mode
                : 'unit',
            title: typeof d.title === 'string' ? d.title : 'Practice Test',
            totalQuestions: typeof d.totalQuestions === 'number' ? d.totalQuestions : 0,
            attempted: typeof d.attempted === 'number' ? d.attempted : 0,
            correct: typeof d.correct === 'number' ? d.correct : 0,
            marks: typeof d.marks === 'number' ? d.marks : 0,
            maxMarks: typeof d.maxMarks === 'number' ? d.maxMarks : 0,
            durationSeconds: typeof d.durationSeconds === 'number' ? d.durationSeconds : 0,
            unitBreakdown: [],
          });
        });
        cloudAttempts.sort((a, b) => b.dateIso.localeCompare(a.dateIso));

        const cloudActivity: Record<string, DailyActivityRecord> = {};
        activitySnap.forEach((docSnap) => {
          const d = docSnap.data();
          if (typeof d.dateKey === 'string') {
            cloudActivity[d.dateKey] = {
              dateKey: d.dateKey,
              count: typeof d.count === 'number' ? d.count : 0,
              tutorialsCompleted: typeof d.tutorialsCompleted === 'number' ? d.tutorialsCompleted : 0,
              testsCompleted: typeof d.testsCompleted === 'number' ? d.testsCompleted : 0,
              notesSaved: typeof d.notesSaved === 'number' ? d.notesSaved : 0,
              checkIns: typeof d.checkIns === 'number' ? d.checkIns : 0,
            };
          }
        });

        const localProgress = progressRef.current;
        const localStreak = streakRef.current;
        const localActivity = activityRef.current;

        if (summarySnap.exists()) {
          const sd = summarySnap.data();
          const mergedProgress: UserProgress = {
            completedTopicIds: mergeUnique(
              Array.isArray(sd.completedTopicIds) ? sd.completedTopicIds : [],
              localProgress.completedTopicIds
            ),
            bookmarkedTopicIds: mergeUnique(
              Array.isArray(sd.bookmarkedTopicIds) ? sd.bookmarkedTopicIds : [],
              localProgress.bookmarkedTopicIds
            ),
            notesByTopicId: { ...localProgress.notesByTopicId, ...cloudNotes },
            mockAttempts: cloudAttempts.length > 0 ? cloudAttempts.slice(0, 20) : localProgress.mockAttempts,
            lastVisitedTopicId:
              (typeof sd.lastVisitedTopicId === 'string' && sd.lastVisitedTopicId) ||
              localProgress.lastVisitedTopicId,
          };

          const cloudStreak: StreakState = {
            currentStreak: typeof sd.currentStreak === 'number' ? sd.currentStreak : 0,
            longestStreak: typeof sd.longestStreak === 'number' ? sd.longestStreak : 0,
            lastActiveDate: typeof sd.lastActiveDate === 'string' ? sd.lastActiveDate : '',
            totalStudyActions: typeof sd.totalStudyActions === 'number' ? sd.totalStudyActions : 0,
          };

          const pickLocalStreak =
            localStreak.lastActiveDate > cloudStreak.lastActiveDate ||
            (localStreak.lastActiveDate === cloudStreak.lastActiveDate &&
              localStreak.totalStudyActions > cloudStreak.totalStudyActions);
          const mergedStreak = pickLocalStreak
            ? {
                ...localStreak,
                longestStreak: Math.max(localStreak.longestStreak, cloudStreak.longestStreak),
              }
            : {
                ...cloudStreak,
                longestStreak: Math.max(localStreak.longestStreak, cloudStreak.longestStreak),
              };

          const mergedActivity = { ...localActivity, ...cloudActivity };

          setProgress(mergedProgress);
          setStreak(mergedStreak);
          setActivityByDate(mergedActivity);
        } else {
          // First sign-in: seed cloud progress/summary with any local progress/streak
          await pushProgressSummary(authUid, localProgress, localStreak);
          const todayKey = getLocalDateKey(0);
          if (localActivity[todayKey]) {
            await pushActivityDay(authUid, localActivity[todayKey]);
          }
        }

        if (!cancelled) {
          syncedUidRef.current = authUid;
          setSyncStatus('synced');
        }
      } catch (error) {
        if (!cancelled) {
          setSyncStatus('local');
          handleFirestoreError(error, OperationType.GET, `users/${authUid}/progress/summary`);
        }
      }
    };

    void syncInitial().catch((err) => {
      console.error('Initial cloud sync failed:', err);
    });

    return () => {
      cancelled = true;
    };
  }, [canSyncCloud, authUid, pushActivityDay, pushProgressSummary]);

  const recordActivity = useCallback(
    (kind: ActivityKind, overrideProgress?: UserProgress) => {
      const todayKey = getLocalDateKey(0);
      const prevStreak = streakRef.current;
      const nextStreakCore = computeNextStreak(
        prevStreak.currentStreak,
        prevStreak.longestStreak,
        prevStreak.lastActiveDate,
        todayKey
      );
      const nextStreak: StreakState = {
        ...nextStreakCore,
        totalStudyActions: Math.min(1000000, prevStreak.totalStudyActions + 1),
      };

      const prevDay = activityRef.current[todayKey] || {
        dateKey: todayKey,
        count: 0,
        tutorialsCompleted: 0,
        testsCompleted: 0,
        notesSaved: 0,
        checkIns: 0,
      };
      const nextDay: DailyActivityRecord = {
        ...prevDay,
        count: Math.min(500, prevDay.count + 1),
        tutorialsCompleted:
          kind === 'tutorial'
            ? Math.min(200, prevDay.tutorialsCompleted + 1)
            : prevDay.tutorialsCompleted,
        testsCompleted:
          kind === 'test' ? Math.min(100, prevDay.testsCompleted + 1) : prevDay.testsCompleted,
        notesSaved:
          kind === 'note' ? Math.min(200, prevDay.notesSaved + 1) : prevDay.notesSaved,
        checkIns:
          kind === 'checkin' ? Math.min(10, prevDay.checkIns + 1) : prevDay.checkIns,
      };

      streakRef.current = nextStreak;
      setStreak(nextStreak);
      setActivityByDate((prev) => ({ ...prev, [todayKey]: nextDay }));

      if (canSyncCloud && authUid) {
        void pushProgressSummary(authUid, overrideProgress || progressRef.current, nextStreak).catch(
          (err) => console.error('Streak sync failed:', err)
        );
        void pushActivityDay(authUid, nextDay).catch((err) =>
          console.error('Activity sync failed:', err)
        );
      }
    },
    [authUid, canSyncCloud, pushActivityDay, pushProgressSummary]
  );

  const toggleCompleted = useCallback(
    (topicId: string) => {
      const prev = progressRef.current;
      const exists = prev.completedTopicIds.includes(topicId);
      const nextProgress: UserProgress = {
        ...prev,
        completedTopicIds: exists
          ? prev.completedTopicIds.filter((id) => id !== topicId)
          : [...prev.completedTopicIds, topicId].slice(0, 100),
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (!exists) {
        recordActivity('tutorial', nextProgress);
      } else if (canSyncCloud && authUid) {
        void pushProgressSummary(authUid, nextProgress, streakRef.current).catch((err) =>
          console.error('Progress sync failed:', err)
        );
      }
    },
    [authUid, canSyncCloud, pushProgressSummary, recordActivity]
  );

  const toggleBookmark = useCallback(
    (topicId: string) => {
      const prev = progressRef.current;
      const exists = prev.bookmarkedTopicIds.includes(topicId);
      const nextProgress: UserProgress = {
        ...prev,
        bookmarkedTopicIds: exists
          ? prev.bookmarkedTopicIds.filter((id) => id !== topicId)
          : [...prev.bookmarkedTopicIds, topicId].slice(0, 100),
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (canSyncCloud && authUid) {
        void pushProgressSummary(authUid, nextProgress, streakRef.current).catch((err) =>
          console.error('Bookmark sync failed:', err)
        );
      }
    },
    [authUid, canSyncCloud, pushProgressSummary]
  );

  const saveNote = useCallback(
    (topicId: string, note: string) => {
      const trimmed = note.slice(0, 5000);
      const prev = progressRef.current;
      const nextNotes = { ...prev.notesByTopicId };
      if (trimmed.trim() === '') {
        delete nextNotes[topicId];
      } else {
        nextNotes[topicId] = trimmed;
      }
      const nextProgress: UserProgress = { ...prev, notesByTopicId: nextNotes };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (!canSyncCloud || !authUid) return;

      const safeTopicId = sanitizeId(topicId, 64);
      if (noteTimersRef.current[safeTopicId]) {
        window.clearTimeout(noteTimersRef.current[safeTopicId]);
      }

      noteTimersRef.current[safeTopicId] = window.setTimeout(() => {
        const notePath = `users/${authUid}/notes/${safeTopicId}`;
        if (trimmed.trim() === '') {
          void deleteDoc(doc(db, 'users', authUid, 'notes', safeTopicId)).catch((err) =>
            handleFirestoreError(err, OperationType.DELETE, notePath)
          );
        } else {
          void setDoc(doc(db, 'users', authUid, 'notes', safeTopicId), {
            ownerId: authUid,
            topicId: safeTopicId,
            content: trimmed,
            updatedAt: serverTimestamp(),
          })
            .then(() => {
              recordActivity('note', progressRef.current);
            })
            .catch((err) => handleFirestoreError(err, OperationType.WRITE, notePath));
        }
      }, 1000);
    },
    [authUid, canSyncCloud, recordActivity]
  );

  const markVisited = useCallback(
    (topicId: string) => {
      const prev = progressRef.current;
      if (prev.lastVisitedTopicId === topicId) return;
      const nextProgress: UserProgress = { ...prev, lastVisitedTopicId: topicId };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      if (canSyncCloud && authUid) {
        void pushProgressSummary(authUid, nextProgress, streakRef.current).catch((err) =>
          console.error('Last visited sync failed:', err)
        );
      }
    },
    [authUid, canSyncCloud, pushProgressSummary]
  );

  const recordAttempt = useCallback(
    (attempt: MockAttempt) => {
      const safeId = sanitizeId(attempt.id, 80);
      const nextAttempt: MockAttempt = { ...attempt, id: safeId };
      const prev = progressRef.current;
      const nextProgress: UserProgress = {
        ...prev,
        mockAttempts: [nextAttempt, ...prev.mockAttempts].slice(0, 20),
      };
      progressRef.current = nextProgress;
      setProgress(nextProgress);

      recordActivity('test', nextProgress);

      if (canSyncCloud && authUid) {
        const attemptPath = `users/${authUid}/attempts/${safeId}`;
        const totalQuestions = Math.max(1, Math.min(300, Math.floor(nextAttempt.totalQuestions)));
        const attempted = Math.max(0, Math.min(totalQuestions, Math.floor(nextAttempt.attempted)));
        const correct = Math.max(0, Math.min(attempted, Math.floor(nextAttempt.correct)));
        const maxMarks = Math.max(1, Math.min(600, Math.floor(nextAttempt.maxMarks)));
        const marks = Math.max(0, Math.min(maxMarks, Math.floor(nextAttempt.marks)));
        const durationSeconds = Math.max(
          0,
          Math.min(36000, Math.floor(nextAttempt.durationSeconds))
        );

        void setDoc(doc(db, 'users', authUid, 'attempts', safeId), {
          ownerId: authUid,
          attemptId: safeId,
          dateIso: nextAttempt.dateIso.slice(0, 40),
          mode: nextAttempt.mode,
          title: (nextAttempt.title || 'Practice Test').slice(0, 160),
          totalQuestions,
          attempted,
          correct,
          marks,
          maxMarks,
          durationSeconds,
          createdAt: serverTimestamp(),
        }).catch((err) => handleFirestoreError(err, OperationType.CREATE, attemptPath));
      }
    },
    [authUid, canSyncCloud, recordActivity]
  );

  const recordCheckIn = useCallback(() => {
    const todayKey = getLocalDateKey(0);
    const prevCheckIns = activityRef.current[todayKey]?.checkIns ?? 0;
    if (prevCheckIns >= 1) return false;
    recordActivity('checkin');
    return true;
  }, [recordActivity]);

  const clearAllProgress = useCallback(() => {
    setProgress(DEFAULT_PROGRESS);
    setStreak(DEFAULT_STREAK);
    setActivityByDate({});
    progressRef.current = DEFAULT_PROGRESS;
    streakRef.current = DEFAULT_STREAK;
    activityRef.current = {};

    if (canSyncCloud && authUid) {
      void pushProgressSummary(authUid, DEFAULT_PROGRESS, DEFAULT_STREAK).catch((err) =>
        console.error('Reset sync failed:', err)
      );
    }
  }, [authUid, canSyncCloud, pushProgressSummary]);

  const todayKey = getLocalDateKey(0);
  const todayActions = activityByDate[todayKey]?.count ?? 0;
  const checkedInToday = (activityByDate[todayKey]?.checkIns ?? 0) > 0;
  const effectiveStreak = useMemo(
    () => getEffectiveStreak(streak.currentStreak, streak.lastActiveDate),
    [streak.currentStreak, streak.lastActiveDate]
  );

  return {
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
  };
}

export function useTheme() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      const saved = window.localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    } catch {
      return 'light';
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage error
    }
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return { theme, toggleTheme };
}
