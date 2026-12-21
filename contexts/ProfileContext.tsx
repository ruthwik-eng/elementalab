/**
 * ProfileContext — User profile and preferences state management.
 *
 * Handles: profile loading, caching, CRUD, preferences, photo upload, account deletion.
 * Depends on: AuthContext (for user).
 */
import React, { createContext, useContext, useEffect, useState, useCallback, ReactNode, useRef } from 'react';
import { reauthenticateWithPopup, GoogleAuthProvider } from 'firebase/auth';
import { useAuth } from './AuthContext';
import { UserProfile, UserPreferences, DEFAULT_PREFERENCES } from '../types/user';
import * as profileService from '../services/profileService';

interface ProfileContextType {
    userProfile: UserProfile | null;
    preferences: UserPreferences;
    hasProfile: boolean;
    isProfileLoading: boolean;
    profileFetchCompleted: boolean;
    setProfile: (profile: UserProfile) => void;
    updateProfile: (updates: Partial<UserProfile>) => void;
    updatePreferences: (updates: Partial<UserPreferences>) => Promise<void>;
    uploadProfilePhoto: (file: File) => Promise<string>;
    deleteAccount: () => Promise<void>;
}

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export const ProfileProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const { user } = useAuth();

    // Initialize from cache for instant rendering
    const getInitialProfile = (): UserProfile | null => {
        const lastUid = localStorage.getItem('lastUid');
        if (!lastUid) return null;
        return profileService.getCachedProfile(lastUid);
    };

    const getInitialPreferences = (): UserPreferences => {
        const lastUid = localStorage.getItem('lastUid');
        if (!lastUid) return DEFAULT_PREFERENCES;
        return profileService.getCachedPreferences(lastUid) || DEFAULT_PREFERENCES;
    };

    const [userProfile, setUserProfile] = useState<UserProfile | null>(getInitialProfile);
    const [preferences, setPreferences] = useState<UserPreferences>(getInitialPreferences);
    const [hasProfile, setHasProfile] = useState(!!getInitialProfile());
    const [isProfileLoading, setIsProfileLoading] = useState(false);
    const [profileFetchCompleted, setProfileFetchCompleted] = useState(false);

    // Ref for latest profile (used by gamification hook to avoid stale closures)
    const profileRef = useRef<UserProfile | null>(userProfile);
    profileRef.current = userProfile;

    // ─── Load profile when user changes ──────────────────────

    useEffect(() => {
        if (!user) {
            // Signed out — clear everything
            const wasLoggedIn = !!localStorage.getItem('lastUid');
            if (wasLoggedIn) {
                const uid = localStorage.getItem('lastUid');
                if (uid) profileService.clearUserCache(uid);
            }
            setUserProfile(null);
            setHasProfile(false);
            setPreferences(DEFAULT_PREFERENCES);
            setIsProfileLoading(false);
            setProfileFetchCompleted(false);
            return;
        }

        const uid = user.uid;
        localStorage.setItem('lastUid', uid);
        setIsProfileLoading(true);

        // 1. Load from cache immediately (optimistic)
        const cachedProfile = profileService.getCachedProfile(uid);
        if (cachedProfile) {
            setUserProfile(cachedProfile);
            setHasProfile(true);
        }

        const cachedPrefs = profileService.getCachedPreferences(uid);
        if (cachedPrefs) {
            setPreferences(cachedPrefs);
        }

        // 2. Fetch fresh data from Firestore in background
        const loadFromFirestore = async () => {
            try {
                const [profileData, prefsData] = await Promise.all([
                    profileService.fetchProfile(uid),
                    profileService.fetchPreferences(uid)
                ]);

                const defaultProfile = {
                    role: "Not set",
                    education: "Not set",
                    city: "Not set",
                    country: "Not set",
                    currentStreak: 0,
                    longestStreak: 0,
                    progress: 0
                };

                if (profileData) {
                    profileData.email = user.email || undefined;
                    const mergedProfile = { ...defaultProfile, ...profileData } as UserProfile;
                    setUserProfile(mergedProfile);
                    setHasProfile(true);
                    profileService.setCachedProfile(uid, mergedProfile);
                } else {
                    const newProfile: any = {
                        ...defaultProfile,
                        firstName: user.displayName?.split(' ')[0] || "New",
                        lastName: user.displayName?.split(' ').slice(1).join(' ') || "User",
                        email: user.email || undefined,
                        createdAt: new Date().toISOString()
                    };
                    
                    // Safe idempotent creation
                    profileService.saveProfile(uid, newProfile).catch(err => console.error("Auto-init profile failed:", err));
                    setUserProfile(newProfile as UserProfile);
                    setHasProfile(true);
                    profileService.setCachedProfile(uid, newProfile as UserProfile);
                }

                if (prefsData) {
                    setPreferences(prefsData);
                    profileService.setCachedPreferences(uid, prefsData);
                }
                setProfileFetchCompleted(true);
            } catch (error) {
                console.error("Error fetching profile/preferences:", error);
            } finally {
                setIsProfileLoading(false);
            }
        };

        loadFromFirestore();
    }, [user]);

    // ─── Profile CRUD ────────────────────────────────────────

    const setProfile = useCallback((profile: UserProfile) => {
        setUserProfile(profile);
        setHasProfile(true);
        if (user) {
            localStorage.setItem('lastUid', user.uid);
            profileService.setCachedProfile(user.uid, profile);
        }
    }, [user]);

    const updateProfile = useCallback((updates: Partial<UserProfile>) => {
        if (!user) return;

        const updatedProfile = {
            ...profileRef.current,
            ...updates,
            updatedAt: new Date().toISOString()
        } as UserProfile;

        // Optimistic local update
        setUserProfile(updatedProfile);
        profileService.setCachedProfile(user.uid, updatedProfile);

        // Background Firestore write (fire-and-forget)
        profileService.saveProfile(user.uid, updatedProfile)
            .catch(err => console.error('Background profile update failed:', err));
    }, [user]);

    const updatePreferences = useCallback(async (updates: Partial<UserPreferences>) => {
        if (!user) return;

        const updatedPrefs = { ...preferences, ...updates };

        // Optimistic local update
        setPreferences(updatedPrefs);
        profileService.setCachedPreferences(user.uid, updatedPrefs);

        // Background Firestore write
        profileService.savePreferences(user.uid, updatedPrefs)
            .catch(err => console.error("Background prefs update failed:", err));
    }, [user, preferences]);

    const uploadPhoto = useCallback(async (file: File): Promise<string> => {
        if (!user) throw new Error("No user logged in");

        const downloadURL = await profileService.uploadProfilePhoto(user.uid, file);
        updateProfile({ photoURL: downloadURL });
        return downloadURL;
    }, [user, updateProfile]);

    const deleteAccount = useCallback(async () => {
        if (!user) throw new Error("No user logged in");

        // Re-authenticate first
        const provider = new GoogleAuthProvider();
        await reauthenticateWithPopup(user, provider);

        const uid = user.uid;
        await profileService.deleteAllUserData(uid, user);

        // Immediate local cleanup
        setUserProfile(null);
        setHasProfile(false);
        setPreferences(DEFAULT_PREFERENCES);
        profileService.clearUserCache(uid);
    }, [user]);

    return (
        <ProfileContext.Provider value={{
            userProfile,
            preferences,
            hasProfile,
            isProfileLoading,
            profileFetchCompleted,
            setProfile,
            updateProfile,
            updatePreferences,
            uploadProfilePhoto: uploadPhoto,
            deleteAccount
        }}>
            {children}
        </ProfileContext.Provider>
    );
};

export const useProfile = () => {
    const context = useContext(ProfileContext);
    if (context === undefined) {
        throw new Error('useProfile must be used within a ProfileProvider');
    }
    return context;
};
