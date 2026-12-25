import React, { useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  CalendarDays,
  CheckCircle2,
  Flame,
  LogIn,
  LogOut,
  Pencil,
  Target,
  TrendingUp,
  User as UserIcon,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { useAuth } from '../contexts/AuthContext';
import { ALL_TOPICS } from '../data/syllabus';
import {
  AppRoute,
  DailyActivityRecord,
  StreakState,
  TARGET_CYCLES,
  TargetCycle,
  UserProgress,
} from '../data/types';
import {
  formatShortDate,
  getLocalDateKey,
  getRecentDateKeys,
  getUserInitials,
} from '../lib/streak';

interface ProfileViewProps {
  progress: UserProgress;
  streak: StreakState;
  effectiveStreak: number;
  todayActions: number;
  checkedInToday: boolean;
  activityByDate: Record<string, DailyActivityRecord>;
  syncStatus: 'local' | 'syncing' | 'synced';
  onCheckIn: () => boolean;
  onNavigate: (route: AppRoute) => void;
}

export function ProfileView({
  progress,
  streak,
  effectiveStreak,
  todayActions,
  checkedInToday,
  activityByDate,
  syncStatus,
  onCheckIn,
  onNavigate,
}: ProfileViewProps) {
  const {
    user,
    authReady,
    profile,
    profileLoading,
    authBusy,
    authError,
    signInWithGoogle,
    signOutUser,
    updateUserProfile,
  } = useAuth();

  const [avatarFailed, setAvatarFailed] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftCycle, setDraftCycle] = useState<TargetCycle>('June 2026');
  const [draftGoal, setDraftGoal] = useState('2');
  const [draftBio, setDraftBio] = useState('');
  const [saveBusy, setSaveBusy] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [checkInNote, setCheckInNote] = useState<string | null>(null);

  const dailyGoal = profile?.dailyGoal ?? 2;
  const todayPct = Math.min(100, Math.round((todayActions / Math.max(1, dailyGoal)) * 100));

  const p1Topics = useMemo(() => ALL_TOPICS.filter((t) => t.paper === 'paper1'), []);
  const p2Topics = useMemo(() => ALL_TOPICS.filter((t) => t.paper === 'paper2'), []);
  const p1Done = p1Topics.filter((t) => progress.completedTopicIds.includes(t.id)).length;
  const p2Done = p2Topics.filter((t) => progress.completedTopicIds.includes(t.id)).length;
  const p1Pct = p1Topics.length ? Math.round((p1Done / p1Topics.length) * 100) : 0;
  const p2Pct = p2Topics.length ? Math.round((p2Done / p2Topics.length) * 100) : 0;

  const totalActiveDays = useMemo(
    () => Object.values(activityByDate).filter((d) => d.count > 0).length,
    [activityByDate]
  );

  const heatmapKeys = useMemo(() => getRecentDateKeys(84), []);
  const todayKey = getLocalDateKey(0);

  const bestAttemptPct = useMemo(() => {
    if (progress.mockAttempts.length === 0) return null;
    return Math.max(
      ...progress.mockAttempts.map((a) =>
        a.maxMarks > 0 ? Math.round((a.marks / a.maxMarks) * 100) : 0
      )
    );
  }, [progress.mockAttempts]);

  const beginEdit = () => {
    if (!profile) return;
    setDraftName(profile.displayName);
    setDraftCycle(profile.targetCycle);
    setDraftGoal(String(profile.dailyGoal));
    setDraftBio(profile.bio);
    setSaveMessage(null);
    setSaveError(null);
    setEditing(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    setSaveMessage(null);
    const trimmedName = draftName.trim();
    if (!trimmedName) {
      setSaveError('Please enter a display name.');
      return;
    }
    const parsedGoal = Math.min(20, Math.max(1, Math.round(Number(draftGoal) || 2)));
    setSaveBusy(true);
    try {
      await updateUserProfile({
        displayName: trimmedName,
        targetCycle: draftCycle,
        dailyGoal: parsedGoal,
        bio: draftBio,
      });
      setSaveMessage('Profile saved.');
      setEditing(false);
    } catch (err) {
      setSaveError(err instanceof Error ? err.message : 'Could not save profile.');
    } finally {
      setSaveBusy(false);
    }
  };

  const handleCheckInClick = () => {
    const didCheckIn = onCheckIn();
    if (didCheckIn) {
      setCheckInNote('Checked in for today. Keep your streak going.');
    } else {
      setCheckInNote('Already checked in today.');
    }
  };

  const weeks = useMemo(() => {
    const cols: string[][] = [];
    for (let i = 0; i < heatmapKeys.length; i += 7) {
      cols.push(heatmapKeys.slice(i, i + 7));
    }
    return cols;
  }, [heatmapKeys]);

  const getIntensityClass = (count: number) => {
    if (count <= 0) return 'bg-muted';
    if (count === 1) return 'bg-primary/25';
    if (count === 2) return 'bg-primary/50';
    if (count === 3) return 'bg-primary/75';
    return 'bg-primary';
  };

  const displayName = profile?.displayName || user?.displayName || 'Guest Learner';
  const photoURL = !avatarFailed ? profile?.photoURL || user?.photoURL || '' : '';

  return (
    <div className="mx-auto max-w-[1100px] px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* ---------------- ACCOUNT / PROFILE HEADER ---------------- */}
      <section className="rounded-xl border border-border bg-card p-6 sm:p-8">
        {!authReady || profileLoading ? (
          <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex items-center gap-4">
              <div className="size-16 rounded-full bg-muted animate-pulse" />
              <div className="space-y-2">
                <div className="h-5 w-40 rounded bg-muted animate-pulse" />
                <div className="h-3.5 w-56 rounded bg-muted animate-pulse" />
              </div>
            </div>
          </div>
        ) : user && profile ? (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
              <div className="flex items-center gap-4 min-w-0">
                {photoURL ? (
                  <img
                    src={photoURL}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    onError={() => setAvatarFailed(true)}
                    className="size-16 rounded-full border border-border object-cover shrink-0 bg-muted"
                  />
                ) : (
                  <div className="flex size-16 items-center justify-center rounded-full border border-primary/30 bg-brand-subtle text-lg font-extrabold text-primary shrink-0">
                    {getUserInitials(displayName, profile.email)}
                  </div>
                )}

                <div className="min-w-0 space-y-1">
                  <h1 className="text-2xl font-extrabold text-foreground truncate">
                    {displayName}
                  </h1>
                  <div className="text-xs sm:text-sm text-muted-foreground truncate">
                    {profile.email}
                  </div>
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-muted-foreground pt-0.5">
                    <span>Target: {profile.targetCycle}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">
                      Goal: {profile.dailyGoal}/day
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {syncStatus === 'syncing'
                        ? 'Syncing...'
                        : syncStatus === 'synced'
                        ? 'Cloud synced'
                        : 'Saved locally'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                {!editing && (
                  <Button variant="outline" size="sm" onClick={beginEdit}>
                    <Pencil className="size-3.5 mr-1.5" />
                    Edit Profile
                  </Button>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => void signOutUser()}
                  disabled={authBusy}
                >
                  <LogOut className="size-3.5 mr-1.5" />
                  Sign Out
                </Button>
              </div>
            </div>

            {profile.bio && !editing && (
              <p className="text-sm text-muted-foreground max-w-2xl leading-relaxed border-t border-border pt-4">
                {profile.bio}
              </p>
            )}

            {saveMessage && !editing && (
              <div className="text-xs font-medium text-primary">{saveMessage}</div>
            )}

            {editing && (
              <form
                onSubmit={handleSaveProfile}
                className="border-t border-border pt-5 space-y-4 max-w-2xl"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-name"
                      className="text-xs font-semibold text-foreground"
                    >
                      Display Name
                    </label>
                    <Input
                      id="profile-name"
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      maxLength={80}
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">
                      Target Exam Cycle
                    </label>
                    <Select
                      value={draftCycle}
                      onValueChange={(val) => {
                        if (val) setDraftCycle(val as TargetCycle);
                      }}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select cycle" />
                      </SelectTrigger>
                      <SelectContent>
                        {TARGET_CYCLES.map((cycle) => (
                          <SelectItem key={cycle} value={cycle}>
                            {cycle}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="profile-goal"
                      className="text-xs font-semibold text-foreground"
                    >
                      Daily Study Goal (actions per day)
                    </label>
                    <Input
                      id="profile-goal"
                      type="number"
                      min={1}
                      max={20}
                      value={draftGoal}
                      onChange={(e) => setDraftGoal(e.target.value)}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="profile-bio"
                      className="text-xs font-semibold text-foreground"
                    >
                      Preparation Focus
                    </label>
                    <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                      {draftBio.length}/280
                    </span>
                  </div>
                  <Textarea
                    id="profile-bio"
                    value={draftBio}
                    onChange={(e) => setDraftBio(e.target.value)}
                    maxLength={280}
                    rows={3}
                    placeholder="e.g., Focusing on Paper 2 Algorithms, OS, and 2019–2024 PYQs."
                  />
                </div>

                {saveError && <p className="text-xs text-destructive">{saveError}</p>}

                <div className="flex items-center gap-3">
                  <Button type="submit" size="sm" disabled={saveBusy}>
                    {saveBusy ? 'Saving...' : 'Save Changes'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setEditing(false)}
                    disabled={saveBusy}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </div>
        ) : (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-xl">
              <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                <UserIcon className="size-3.5" />
                <span>Learner Profile &amp; Cloud Sync</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground">
                Sign in to save your progress and daily streak
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Keep your completed tutorials, bookmarks, revision notes, mock test scores, and
                12-week study streak synced across devices. Any progress already tracked in this
                browser will carry over automatically when you sign in.
              </p>
              {authError && <p className="text-xs text-destructive pt-1">{authError}</p>}
            </div>

            <div className="shrink-0">
              <Button size="lg" onClick={() => void signInWithGoogle()} disabled={authBusy}>
                <LogIn className="size-4 mr-2" />
                {authBusy ? 'Signing in...' : 'Continue with Google'}
              </Button>
            </div>
          </div>
        )}
      </section>

      {/* ---------------- DAILY STREAK & CHECK-IN ---------------- */}
      <section className="rounded-xl border border-border bg-card p-6 sm:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
              <Flame className="size-5 text-primary" />
              Daily Study Streak
            </h2>
            <p className="text-xs sm:text-sm text-muted-foreground">
              Complete a tutorial, save a note, finish a quiz, or check in each day to grow your
              streak.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0">
            <Button
              size="sm"
              variant={checkedInToday ? 'outline' : 'default'}
              onClick={handleCheckInClick}
              disabled={checkedInToday}
            >
              <CheckCircle2 className="size-4 mr-1.5" />
              {checkedInToday ? 'Checked In Today' : 'Daily Check-In'}
            </Button>
            {checkInNote && (
              <span className="text-[11px] text-primary font-medium">{checkInNote}</span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-lg border border-border bg-background p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Flame className="size-3.5 text-primary" />
              <span>Current Streak</span>
            </div>
            <div className="font-mono text-2xl font-extrabold text-foreground tabular-nums">
              {effectiveStreak} {effectiveStreak === 1 ? 'day' : 'days'}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-background p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Award className="size-3.5 text-primary" />
              <span>Longest Streak</span>
            </div>
            <div className="font-mono text-2xl font-extrabold text-foreground tabular-nums">
              {streak.longestStreak} {streak.longestStreak === 1 ? 'day' : 'days'}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-background p-4 space-y-1">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarDays className="size-3.5 text-primary" />
              <span>Active Days</span>
            </div>
            <div className="font-mono text-2xl font-extrabold text-foreground tabular-nums">
              {totalActiveDays}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-background p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <Target className="size-3.5 text-primary" />
                Today&apos;s Goal
              </span>
              <span className="font-mono tabular-nums">
                {todayActions}/{dailyGoal}
              </span>
            </div>
            <Progress value={todayPct} className="h-2" />
            <div className="text-[11px] text-muted-foreground">
              {todayActions >= dailyGoal
                ? 'Daily goal reached'
                : `${dailyGoal - todayActions} more action${dailyGoal - todayActions === 1 ? '' : 's'} to hit goal`}
            </div>
          </div>
        </div>

        {/* 12-week activity heatmap */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground">Last 12 Weeks Activity</span>
            <div className="flex items-center gap-1.5">
              <span>Less</span>
              <span className="size-3 rounded-[3px] bg-muted border border-border" />
              <span className="size-3 rounded-[3px] bg-primary/25" />
              <span className="size-3 rounded-[3px] bg-primary/50" />
              <span className="size-3 rounded-[3px] bg-primary/75" />
              <span className="size-3 rounded-[3px] bg-primary" />
              <span>More</span>
            </div>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="inline-flex gap-1.5">
              {weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-1.5">
                  {week.map((dateKey) => {
                    const rec = activityByDate[dateKey];
                    const count = rec?.count ?? 0;
                    const isToday = dateKey === todayKey;
                    return (
                      <div
                        key={dateKey}
                        title={`${formatShortDate(dateKey)}: ${count} study action${count === 1 ? '' : 's'}`}
                        className={`size-4 rounded-[4px] transition-colors ${getIntensityClass(count)} ${
                          isToday ? 'ring-1 ring-foreground/60 ring-offset-1 ring-offset-card' : ''
                        }`}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- STUDY MASTERY & RECENT TESTS ---------------- */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-5 rounded-xl border border-border bg-card p-6 space-y-5">
          <h2 className="text-lg font-bold text-foreground">Syllabus Mastery</h2>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">Paper 2 · Computer Science</span>
                <span className="font-mono text-muted-foreground tabular-nums">
                  {p2Done}/{p2Topics.length} ({p2Pct}%)
                </span>
              </div>
              <Progress value={p2Pct} className="h-2" />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-foreground">Paper 1 · General Aptitude</span>
                <span className="font-mono text-muted-foreground tabular-nums">
                  {p1Done}/{p1Topics.length} ({p1Pct}%)
                </span>
              </div>
              <Progress value={p1Pct} className="h-2" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border">
            <button
              type="button"
              onClick={() => onNavigate({ view: 'bookmarks' })}
              className="rounded-lg border border-border bg-background p-3.5 text-left transition-colors hover:border-primary/60 cursor-pointer"
            >
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <Bookmark className="size-3.5 text-primary" />
                Bookmarks
              </div>
              <div className="font-mono text-xl font-bold text-foreground tabular-nums mt-1">
                {progress.bookmarkedTopicIds.length}
              </div>
            </button>

            <div className="rounded-lg border border-border bg-background p-3.5">
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <TrendingUp className="size-3.5 text-primary" />
                Best Score
              </div>
              <div className="font-mono text-xl font-bold text-foreground tabular-nums mt-1">
                {bestAttemptPct !== null ? `${bestAttemptPct}%` : '—'}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl border border-border bg-card p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-lg font-bold text-foreground">Recent Mock &amp; PYQ Attempts</h2>
            <Button
              variant="outline"
              size="sm"
              onClick={() => onNavigate({ view: 'practice', autoStartMode: 'full' })}
            >
              Take Mock Test
            </Button>
          </div>

          {progress.mockAttempts.length === 0 ? (
            <div className="rounded-lg border border-border bg-background p-8 text-center space-y-2">
              <p className="text-sm text-muted-foreground">
                No tests submitted yet. Attempt a unit quiz or full CBT mock to track scores here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-border rounded-lg border border-border bg-background overflow-hidden">
              {progress.mockAttempts.slice(0, 6).map((attempt) => {
                const pct =
                  attempt.maxMarks > 0
                    ? Math.round((attempt.marks / attempt.maxMarks) * 100)
                    : 0;
                return (
                  <div
                    key={attempt.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3"
                  >
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-foreground truncate">
                        {attempt.title}
                      </div>
                      <div className="text-xs text-muted-foreground font-mono tabular-nums">
                        {attempt.dateIso.slice(0, 10)} · {attempt.correct}/{attempt.totalQuestions}{' '}
                        correct
                      </div>
                    </div>
                    <div className="flex items-center gap-3 shrink-0 font-mono text-xs tabular-nums">
                      <span className="font-bold text-primary">
                        {attempt.marks}/{attempt.maxMarks}
                      </span>
                      <span className="text-muted-foreground">{pct}%</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
