import React, { useState, useEffect, useCallback } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';

import AppHeader from './components/DesktopHeader';
import DeleteAccountModal from './components/DeleteAccountModal';
import StudyListPanel from './components/StudyListPanel';
import { ElementData } from './types';
import { ALL_ELEMENTS } from './constants';
import { Toaster, toast } from 'sonner';

import { useAuth } from './contexts/AuthContext';
import { useProfile } from './contexts/ProfileContext';
import { useGamification } from './contexts/GamificationContext';
import Auth from './components/Auth';
import ProfileSetup from './components/ProfileSetup';
import SkeletonLoader from './components/SkeletonLoader';
import DailyGreeting from './components/DailyGreeting';

// Page components
import HomePage from './pages/HomePage';
import QuizPage from './pages/QuizPage';
import FlashcardsPage from './pages/FlashcardsPage';
import ProfilePage from './pages/ProfilePage';
import EditProfilePage from './pages/EditProfilePage';
import PreferencesPage from './pages/PreferencesPage';
import DashboardPage from './pages/DashboardPage';
import ElementPage from './pages/ElementPage';

const App: React.FC = () => {
  const { user, authInitialized } = useAuth();
  const { hasProfile, isProfileLoading, profileFetchCompleted, preferences, updatePreferences } = useProfile();
  const { streakNotification, levelNotification, dismissNotifications } = useGamification();

  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Global study list (atomic numbers) — shared with Header counter
  const [studyList, setStudyList] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('studyList');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });
  const [studyListOpen, setStudyListOpen] = useState(false);

  const toggleStudyList = useCallback((atomicNumber: number) => {
    const isRemoving = studyList.includes(atomicNumber);
    const element = ALL_ELEMENTS.find(e => e.atomicNumber === atomicNumber);
    
    // Fire toast effect outside of setState to prevent double calls in StrictMode
    if (element) {
      if (isRemoving) {
        toast(`Removed ${element.name} from study list`);
      } else {
        toast(`Added ${element.name} to study list`);
      }
    }

    setStudyList(prev => {
      const next = prev.includes(atomicNumber)
        ? prev.filter(n => n !== atomicNumber)
        : [...prev, atomicNumber];
        
      localStorage.setItem('studyList', JSON.stringify(next));
      return next;
    });
  }, [studyList]);

  // Use preferences directly from context
  const isDark = preferences.darkMode;
  const isHighContrast = preferences.highContrast;

  // Filter state (lifted to App level so header can control it)
  const [filterMode, setFilterMode] = useState('all');

  // Search state
  const [searchedElement, setSearchedElement] = useState<ElementData | null>(null);

  // Toggle handlers that persist to Firestore
  const toggleDarkMode = () => updatePreferences({ darkMode: !isDark });
  const toggleHighContrast = () => updatePreferences({ highContrast: !isHighContrast });

  // Sync dark mode class to html element
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  // --- ROUTING LOGIC ---
  const authLoading = !authInitialized;
  const profileLoading = isProfileLoading;
  const serviceWorkerInitPending = false;
  const appInitializing = authLoading || profileLoading || serviceWorkerInitPending;

  if (appInitializing) return <SkeletonLoader />;
  if (!user) return <Auth />;
  if (!hasProfile && profileFetchCompleted) return <ProfileSetup />;

  return (
    <div className="min-h-screen flex flex-col bg-gray-50 text-gray-900 dark:bg-gray-900 dark:text-white transition-colors duration-300 selection:bg-blue-500 selection:text-white">
      <DailyGreeting />

      <AppHeader
        isDark={isDark}
        isHighContrast={isHighContrast}
        toggleDarkMode={toggleDarkMode}
        toggleHighContrast={toggleHighContrast}
        onDeleteAccountClick={() => setShowDeleteModal(true)}
        filterMode={filterMode}
        onFilterChange={setFilterMode}
        studyListCount={studyList.length}
        onStudyListClick={() => setStudyListOpen(true)}
        onSearchSelect={(element) => setSearchedElement(element)}
      />

      {/* Study List Side Panel */}
      <StudyListPanel
        isOpen={studyListOpen}
        onClose={() => setStudyListOpen(false)}
        studyList={studyList}
        onRemove={toggleStudyList}
      />

      {/* Main Content - Routed */}
      <main className="flex-grow overflow-x-hidden">
        <Routes>
          <Route path="/" element={
            <HomePage
              filterMode={filterMode}
              studyList={studyList}
              onToggleStudyList={toggleStudyList}
              externalSelectedElement={searchedElement}
              clearExternalSelection={() => setSearchedElement(null)}
            />
          } />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/flashcards" element={<FlashcardsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/profile/edit" element={<EditProfilePage />} />
          <Route path="/preferences" element={<PreferencesPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/element/:name" element={<ElementPage />} />
        </Routes>
      </main>

      {/* Streak & Level Notification Toasts */}
      {(streakNotification || levelNotification) && (
        <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 flex flex-col gap-2 animate-fade-in items-center w-full max-w-sm pointer-events-none">
          {streakNotification && (
            <div className="bg-gray-900 dark:bg-white text-white dark:text-gray-900 px-6 py-3 rounded-full shadow-2xl flex items-center space-x-3 pointer-events-auto">
              <span className="text-2xl">🎉</span>
              <span className="font-bold text-sm">{streakNotification}</span>
              <button onClick={dismissNotifications} className="ml-2 text-gray-400 hover:text-white dark:text-gray-500 dark:hover:text-black">
                ✕
              </button>
            </div>
          )}
          {levelNotification && (
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-6 py-3 rounded-full shadow-2xl flex items-center space-x-3 pointer-events-auto border-2 border-white/20">
              <span className="text-2xl">⭐</span>
              <span className="font-bold text-sm">{levelNotification}</span>
            </div>
          )}
        </div>
      )}

      {/* Delete Account Modal */}
      <DeleteAccountModal
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
      />

      {/* Sonner Toasts */}
      <Toaster 
        position="bottom-right"
        className="toaster group"
        toastOptions={{
          classNames: {
            toast: "group toast group-[.toaster]:bg-white group-[.toaster]:dark:bg-gray-800 group-[.toaster]:text-gray-900 group-[.toaster]:dark:text-white group-[.toaster]:border-gray-200 group-[.toaster]:dark:border-gray-700 group-[.toaster]:shadow-xl font-medium rounded-xl",
          },
        }}
      />
    </div>
  );
};

export default App;
