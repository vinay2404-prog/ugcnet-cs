import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';
import {
  Timestamp,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import { TARGET_CYCLES, TargetCycle, UserProfile } from '../data/types';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';

interface AuthContextValue {
  user: User | null;
  authReady: boolean;
  profile: UserProfile | null;
  profileLoading: boolean;
  authBusy: boolean;
  authError: string | null;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  updateUserProfile: (patch: {
    displayName: string;
    targetCycle: TargetCycle;
    dailyGoal: number;
    bio: string;
  }) => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function sanitizeTargetCycle(raw: unknown): TargetCycle {
  if (typeof raw === 'string' && TARGET_CYCLES.includes(raw as TargetCycle)) {
    return raw as TargetCycle;
  }
  return 'June 2026';
}

function sanitizeDisplayName(name: string | null | undefined, email: string | null | undefined): string {
  const fallback = email ? email.split('@')[0] : 'NET Learner';
  const cleaned = (name || fallback).trim().slice(0, 80);
  return cleaned.length > 0 ? cleaned : 'NET Learner';
}

function sanitizeEmail(email: string | null | undefined): string {
  return (email || 'user@example.com').trim().slice(0, 160);
}

function sanitizePhotoURL(url: string | null | undefined): string {
  return (url || '').trim().slice(0, 500);
}

function timestampToIso(val: unknown): string {
  if (val instanceof Timestamp) {
    return val.toDate().toISOString();
  }
  if (typeof val === 'string') return val;
  return new Date().toISOString();
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [profileLoading, setProfileLoading] = useState(false);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const ensureAndLoadProfile = useCallback(async (firebaseUser: User) => {
    const uid = firebaseUser.uid;
    const userPath = `users/${uid}`;
    const userRef = doc(db, 'users', uid);

    setProfileLoading(true);
    try {
      const snap = await getDoc(userRef);
      if (snap.exists()) {
        const d = snap.data();
        setProfile({
          uid,
          displayName: sanitizeDisplayName(d.displayName, d.email),
          email: sanitizeEmail(d.email),
          photoURL: sanitizePhotoURL(d.photoURL),
          targetCycle: sanitizeTargetCycle(d.targetCycle),
          dailyGoal:
            typeof d.dailyGoal === 'number' && d.dailyGoal >= 1 && d.dailyGoal <= 20
              ? Math.round(d.dailyGoal)
              : 2,
          bio: typeof d.bio === 'string' ? d.bio.slice(0, 280) : '',
          createdAtIso: timestampToIso(d.createdAt),
          updatedAtIso: timestampToIso(d.updatedAt),
        });
      } else {
        const displayName = sanitizeDisplayName(firebaseUser.displayName, firebaseUser.email);
        const email = sanitizeEmail(firebaseUser.email);
        const photoURL = sanitizePhotoURL(firebaseUser.photoURL);
        await setDoc(userRef, {
          uid,
          displayName,
          email,
          photoURL,
          targetCycle: 'June 2026',
          dailyGoal: 2,
          bio: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        const nowIso = new Date().toISOString();
        setProfile({
          uid,
          displayName,
          email,
          photoURL,
          targetCycle: 'June 2026',
          dailyGoal: 2,
          bio: '',
          createdAtIso: nowIso,
          updatedAtIso: nowIso,
        });
      }
    } catch (error) {
      setProfile(null);
      const msg = error instanceof Error ? error.message : String(error);
      if (msg.includes('Quota exceeded')) {
        setAuthError('Daily database quota reached. Quota resets at midnight Pacific.');
      } else {
        handleFirestoreError(error, OperationType.WRITE, userPath);
      }
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setAuthError(null);
      if (nextUser) {
        void ensureAndLoadProfile(nextUser).catch((err) => {
          console.error('Failed to initialize user profile:', err);
          setAuthError('Could not load your profile from the cloud. Please try again.');
        });
      } else {
        setProfile(null);
        setProfileLoading(false);
      }
    });
    return unsubscribe;
  }, [ensureAndLoadProfile]);

  const signInWithGoogle = useCallback(async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (error) {
      const code = (error as { code?: string })?.code ?? '';
      if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
        setAuthError(null);
      } else if (code === 'auth/popup-blocked') {
        setAuthError('Popup was blocked by your browser. Please allow popups and try again.');
      } else {
        setAuthError('Sign-in failed. Please try again.');
        console.error('Google sign-in error:', error);
      }
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const signOutUser = useCallback(async () => {
    setAuthBusy(true);
    setAuthError(null);
    try {
      await signOut(auth);
      setProfile(null);
    } catch (error) {
      setAuthError('Could not sign out cleanly. Please refresh.');
      console.error('Sign-out error:', error);
    } finally {
      setAuthBusy(false);
    }
  }, []);

  const updateUserProfile = useCallback(
    async (patch: {
      displayName: string;
      targetCycle: TargetCycle;
      dailyGoal: number;
      bio: string;
    }) => {
      if (!user || !profile) {
        throw new Error('You must be signed in to update your profile.');
      }
      const cleanedName = patch.displayName.trim().slice(0, 80);
      if (cleanedName.length < 1) {
        throw new Error('Display name is required.');
      }
      const cleanedGoal = Math.min(20, Math.max(1, Math.round(Number(patch.dailyGoal) || 2)));
      const cleanedBio = patch.bio.trim().slice(0, 280);
      const cleanedCycle = sanitizeTargetCycle(patch.targetCycle);
      const userPath = `users/${user.uid}`;

      try {
        await updateDoc(doc(db, 'users', user.uid), {
          displayName: cleanedName,
          photoURL: sanitizePhotoURL(user.photoURL ?? profile.photoURL),
          targetCycle: cleanedCycle,
          dailyGoal: cleanedGoal,
          bio: cleanedBio,
          updatedAt: serverTimestamp(),
        });
        setProfile((prev) =>
          prev
            ? {
                ...prev,
                displayName: cleanedName,
                targetCycle: cleanedCycle,
                dailyGoal: cleanedGoal,
                bio: cleanedBio,
                updatedAtIso: new Date().toISOString(),
              }
            : prev
        );
      } catch (error) {
        handleFirestoreError(error, OperationType.UPDATE, userPath);
      }
    },
    [user, profile]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        authReady,
        profile,
        profileLoading,
        authBusy,
        authError,
        signInWithGoogle,
        signOutUser,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
