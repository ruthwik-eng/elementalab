/**
 * Profile Service — Pure Firestore CRUD for user profiles and preferences.
 * No React state, no side effects. Just data access.
 */
import { db, storage } from './firebase';
import { doc, getDoc, setDoc, deleteDoc, collection, getDocs, writeBatch } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { deleteUser, User } from 'firebase/auth';
import { UserProfile, UserPreferences } from '../types/user';

// ─── Profile ──────────────────────────────────────────────

export const fetchProfile = async (uid: string): Promise<UserProfile | null> => {
    const snap = await getDoc(doc(db, 'userProfiles', uid));
    return snap.exists() ? (snap.data() as UserProfile) : null;
};

export const saveProfile = async (uid: string, data: Partial<UserProfile>): Promise<void> => {
    await setDoc(doc(db, 'userProfiles', uid), {
        ...data,
        updatedAt: new Date().toISOString()
    }, { merge: true });
};

// ─── Preferences ──────────────────────────────────────────

export const fetchPreferences = async (uid: string): Promise<UserPreferences | null> => {
    const snap = await getDoc(doc(db, 'userPreferences', uid));
    return snap.exists() ? (snap.data() as UserPreferences) : null;
};

export const savePreferences = async (uid: string, data: UserPreferences): Promise<void> => {
    await setDoc(doc(db, 'userPreferences', uid), data, { merge: true });
};

// ─── Photo Upload ─────────────────────────────────────────

export const uploadProfilePhoto = async (uid: string, file: File): Promise<string> => {
    const storageRef = ref(storage, `profilePictures/${uid}.jpg`);
    await uploadBytes(storageRef, file);
    return getDownloadURL(storageRef);
};

// ─── Account Deletion ─────────────────────────────────────

export const deleteAllUserData = async (uid: string, user: User): Promise<void> => {
    // Fetch subcollections in parallel
    const [progressDocs, achievementDocs] = await Promise.all([
        getDocs(collection(db, 'users', uid, 'progress')),
        getDocs(collection(db, 'users', uid, 'achievements'))
    ]);

    const batch = writeBatch(db);

    // Primary documents
    batch.delete(doc(db, 'userProfiles', uid));
    batch.delete(doc(db, 'userPreferences', uid));

    // Subcollection documents
    progressDocs.forEach(d => batch.delete(d.ref));
    achievementDocs.forEach(d => batch.delete(d.ref));

    // Parallel execution of batch commit, auth delete, and storage cleanup
    await Promise.all([
        batch.commit(),
        deleteUser(user),
        deleteObject(ref(storage, `profilePictures/${uid}.jpg`)).catch(() => { /* ignore missing */ })
    ]);
};

// ─── Cache Helpers ────────────────────────────────────────

export const getCachedProfile = (uid: string): UserProfile | null => {
    const cached = localStorage.getItem(`userProfile_${uid}`);
    try {
        return cached ? JSON.parse(cached) : null;
    } catch {
        return null;
    }
};

export const setCachedProfile = (uid: string, profile: UserProfile): void => {
    localStorage.setItem(`userProfile_${uid}`, JSON.stringify(profile));
};

export const getCachedPreferences = (uid: string): UserPreferences | null => {
    const cached = localStorage.getItem(`userPreferences_${uid}`);
    try {
        return cached ? JSON.parse(cached) : null;
    } catch {
        return null;
    }
};

export const setCachedPreferences = (uid: string, prefs: UserPreferences): void => {
    localStorage.setItem(`userPreferences_${uid}`, JSON.stringify(prefs));
};

export const clearUserCache = (uid: string): void => {
    localStorage.removeItem(`userProfile_${uid}`);
    localStorage.removeItem(`userPreferences_${uid}`);
    localStorage.removeItem('lastUid');
};
