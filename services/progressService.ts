import { db } from './firebase';
import { doc, getDoc, setDoc, updateDoc, serverTimestamp, increment } from 'firebase/firestore';

interface ElementProgress {
    viewed: boolean;
    quizCorrect: number;
    lastReviewed: Date;
    isFavorite: boolean;
}

/**
 * Track when a user views an element
 * Optimized: Uses setDoc with merge to avoid read-before-write
 */
export const trackElementView = async (uid: string, elementId: number) => {
    const progressRef = doc(db, 'users', uid, 'progress', elementId.toString());

    try {
        await setDoc(progressRef, {
            viewed: true,
            lastReviewed: serverTimestamp()
        }, { merge: true });
    } catch (error) {
        console.error('Error tracking element view:', error);
    }
};

/**
 * Track a quiz answer
 * Optimized: Uses setDoc with merge and increment to avoid read-before-write
 */
export const trackQuizAnswer = async (uid: string, elementId: number, isCorrect: boolean) => {
    if (!isCorrect) return; // Only track correct answers

    const progressRef = doc(db, 'users', uid, 'progress', elementId.toString());

    try {
        await setDoc(progressRef, {
            quizCorrect: increment(1),
            lastReviewed: serverTimestamp(),
            // Ensure viewed is true if this is the first interaction
            viewed: true
        }, { merge: true });
    } catch (error) {
        console.error('Error tracking quiz answer:', error);
    }
};

/**
 * Toggle favorite status for an element
 * Optimized: Accepts optional currentStatus to avoid read if state is known by UI
 */
export const toggleFavorite = async (uid: string, elementId: number, currentFavoriteStatus?: boolean): Promise<boolean> => {
    const progressRef = doc(db, 'users', uid, 'progress', elementId.toString());

    try {
        let newStatus: boolean;

        if (currentFavoriteStatus !== undefined) {
            newStatus = !currentFavoriteStatus;
        } else {
            // Fallback to read if status unknown (legacy behavior)
            const docSnap = await getDoc(progressRef);
            newStatus = docSnap.exists() ? !docSnap.data().isFavorite : true;
        }

        await setDoc(progressRef, {
            isFavorite: newStatus,
            lastReviewed: serverTimestamp()
        }, { merge: true });

        return newStatus;
    } catch (error) {
        console.error('Error toggling favorite:', error);
        return false;
    }
};

/**
 * Get progress for a specific element
 */
export const getElementProgress = async (uid: string, elementId: number): Promise<ElementProgress | null> => {
    const progressRef = doc(db, 'users', uid, 'progress', elementId.toString());

    try {
        const progressDoc = await getDoc(progressRef);

        if (progressDoc.exists()) {
            return progressDoc.data() as ElementProgress;
        }
        return null;
    } catch (error) {
        console.error('Error getting element progress:', error);
        return null;
    }
};
