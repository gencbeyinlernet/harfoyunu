/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LetterGrid } from './components/LetterGrid';
import { LetterTraceCanvas } from './components/LetterTraceCanvas';
import { LetterVoiceStudio } from './components/LetterVoiceStudio';
import { WordFindGame } from './components/WordFindGame';
import { FreeBoard } from './components/FreeBoard';
import { CertificateModal } from './components/CertificateModal';
import { MascotGuide } from './components/MascotGuide';
import { TURKISH_LETTERS, getLetterById } from './data/turkishLetters';
import { TurkishLetter, LearningStep, LetterProgress, UserStats } from './types';
import { SoundFX, speakTurkish } from './utils/audio';
import {
  Pencil,
  Volume2,
  BookOpen,
  ArrowLeft,
  ChevronRight,
  Sparkles,
  CheckCircle,
  Star,
  Trophy
} from 'lucide-react';

const STORAGE_KEY = 'harf_macerasi_progress_v1';
const STATS_KEY = 'harf_macerasi_stats_v1';

export default function App() {
  const [activeView, setActiveView] = useState<'grid' | 'letter' | 'freeboard'>('grid');
  const [selectedLetter, setSelectedLetter] = useState<TurkishLetter>(TURKISH_LETTERS[0]);
  const [currentStep, setCurrentStep] = useState<LearningStep>('write');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showCertificate, setShowCertificate] = useState(false);

  // Progress Map per letter
  const [progressMap, setProgressMap] = useState<Record<string, LetterProgress>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  // User Stats
  const [userStats, setUserStats] = useState<UserStats>(() => {
    try {
      const saved = localStorage.getItem(STATS_KEY);
      return saved
        ? JSON.parse(saved)
        : {
            totalStars: 0,
            completedLettersCount: 0,
            unlockedBadges: [],
            playerName: 'Minik Öğrenci'
          };
    } catch {
      return {
        totalStars: 0,
        completedLettersCount: 0,
        unlockedBadges: [],
        playerName: 'Minik Öğrenci'
      };
    }
  });

  // Save progress
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progressMap));
    } catch {
      // ignore
    }
  }, [progressMap]);

  // Recalculate stats when progress changes
  useEffect(() => {
    const letters = Object.values(progressMap) as LetterProgress[];
    const totalStars = letters.reduce((acc, curr) => acc + (curr.stars || 0), 0);
    const completedLettersCount = letters.filter(
      (l) => l.writeCompleted && l.speakCompleted && l.wordsCompleted
    ).length;

    const newStats: UserStats = {
      ...userStats,
      totalStars,
      completedLettersCount
    };

    setUserStats(newStats);
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(newStats));
    } catch {
      // ignore
    }
  }, [progressMap]);

  // Handle letter select from grid
  const handleSelectLetter = (letter: TurkishLetter, step: LearningStep = 'write') => {
    setSelectedLetter(letter);
    setCurrentStep(step);
    setActiveView('letter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Update step progress
  const handleCompleteStep = (step: LearningStep) => {
    const letterId = selectedLetter.id;
    setProgressMap((prev) => {
      const current = prev[letterId] || {
        letterId,
        writeCompleted: false,
        speakCompleted: false,
        wordsCompleted: false,
        stars: 0
      };

      const updated = { ...current };

      if (step === 'write') updated.writeCompleted = true;
      if (step === 'speak') updated.speakCompleted = true;
      if (step === 'words') updated.wordsCompleted = true;

      // Calculate stars (up to 3)
      let stars = 0;
      if (updated.writeCompleted) stars++;
      if (updated.speakCompleted) stars++;
      if (updated.wordsCompleted) stars++;
      updated.stars = stars;
      updated.lastPlayed = Date.now();

      return { ...prev, [letterId]: updated };
    });
  };

  // Navigate to Next Letter
  const handleGoNextLetter = () => {
    const currentIndex = TURKISH_LETTERS.findIndex((l) => l.id === selectedLetter.id);
    const nextIndex = (currentIndex + 1) % TURKISH_LETTERS.length;
    const nextLetter = TURKISH_LETTERS[nextIndex];
    setSelectedLetter(nextLetter);
    setCurrentStep('write');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Current letter progress
  const currentLetterProg = progressMap[selectedLetter.id] || {
    letterId: selectedLetter.id,
    writeCompleted: false,
    speakCompleted: false,
    wordsCompleted: false,
    stars: 0
  };

  // Mascot dynamic messages based on current step
  const getMascotMessage = () => {
    if (activeView === 'grid') {
      return `Merhaba ${userStats.playerName}! Hadi öğrenmek istediğin harfi seç ve eğlenceli maceraya başla!`;
    }
    if (activeView === 'freeboard') {
      return 'Burası senin sihirli tahtan! İstediğin gibi çizim yapabilir, tebeşirle harfler yazabilirsin!';
    }
    switch (currentStep) {
      case 'write':
        return `Harika! Şimdi ${selectedLetter.letter} harfini parmağınla noktaları birleştirerek çizelim!`;
      case 'speak':
        return `Çok güzel! Şimdi ${selectedLetter.letter} harfinin sesini dinle ve mikrofona seslice söyle!`;
      case 'words':
        return `Muhteşem! Şimdi ${selectedLetter.letter} harfiyle ilgili kelimeleri bulalım ve oyunları kazanalım!`;
      default:
        return `Hadi ${selectedLetter.letter} harfini birlikte öğrenelim!`;
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF9E6] text-[#2D3436] pb-16 font-['Nunito',sans-serif]">
      {/* Global Header (Vibrant Palette Coral Theme) */}
      <Header
        stats={userStats}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
        onOpenCertificate={() => setShowCertificate(true)}
        onOpenFreeBoard={() => setActiveView('freeboard')}
        onGoHome={() => setActiveView('grid')}
        activeView={activeView}
      />

      {/* Main Container */}
      <main className="max-w-6xl mx-auto px-3 sm:px-6 pt-4 sm:pt-6 space-y-5">
        {/* Friendly Mascot Companion */}
        <MascotGuide message={getMascotMessage()} />

        {/* VIEW 1: ALPHABET GRID */}
        {activeView === 'grid' && (
          <LetterGrid
            progressMap={progressMap}
            onSelectLetter={handleSelectLetter}
          />
        )}

        {/* VIEW 2: FREE SANDBOARD / DRAWING BOARD */}
        {activeView === 'freeboard' && (
          <FreeBoard onBack={() => setActiveView('grid')} />
        )}

        {/* VIEW 3: 3-STEP LETTER ADVENTURE */}
        {activeView === 'letter' && (
          <div className="space-y-4">
            {/* Top Step Navigation Header (Vibrant Palette 3 Zones) */}
            <div className="bg-white rounded-3xl p-3.5 sm:p-4 border-4 border-[#FAB1A0] shadow-md flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              {/* Back to letters */}
              <button
                onClick={() => {
                  SoundFX.click();
                  setActiveView('grid');
                }}
                className="flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#636E72] hover:bg-[#2D3436] text-white font-black text-xs sm:text-sm transition-transform active:scale-95 shadow-sm"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Harf Listesi</span>
              </button>

              {/* 3 Step Indicator Pills */}
              <div className="flex items-center justify-center gap-1.5 sm:gap-2">
                {/* Step 1: Write (Sky Blue #74B9FF) */}
                <button
                  onClick={() => {
                    SoundFX.click();
                    setCurrentStep('write');
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black border-3 transition-all active:translate-y-0.5 ${
                    currentStep === 'write'
                      ? 'bg-[#74B9FF] text-white border-[#0984E3] shadow-md scale-105'
                      : currentLetterProg.writeCompleted
                      ? 'bg-[#E0F2FE] text-[#0984E3] border-[#74B9FF]'
                      : 'bg-white text-[#2D3436] border-slate-200 hover:border-[#74B9FF]'
                  }`}
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>1. Çizelim</span>
                  {currentLetterProg.writeCompleted && (
                    <CheckCircle className="w-3.5 h-3.5 text-[#00B894] ml-0.5" />
                  )}
                </button>

                <ChevronRight className="w-4 h-4 text-[#FAB1A0]" />

                {/* Step 2: Speak (Peach / Coral #FAB1A0 & #FF7675) */}
                <button
                  onClick={() => {
                    SoundFX.click();
                    setCurrentStep('speak');
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black border-3 transition-all active:translate-y-0.5 ${
                    currentStep === 'speak'
                      ? 'bg-[#FF7675] text-white border-[#D63031] shadow-md scale-105'
                      : currentLetterProg.speakCompleted
                      ? 'bg-[#FFEDD5] text-[#D63031] border-[#FAB1A0]'
                      : 'bg-white text-[#2D3436] border-slate-200 hover:border-[#FAB1A0]'
                  }`}
                >
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>2. Söyleyelim</span>
                  {currentLetterProg.speakCompleted && (
                    <CheckCircle className="w-3.5 h-3.5 text-[#00B894] ml-0.5" />
                  )}
                </button>

                <ChevronRight className="w-4 h-4 text-[#FAB1A0]" />

                {/* Step 3: Words (Mint Green #55EFC4 & #00B894) */}
                <button
                  onClick={() => {
                    SoundFX.click();
                    setCurrentStep('words');
                  }}
                  className={`flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs sm:text-sm font-black border-3 transition-all active:translate-y-0.5 ${
                    currentStep === 'words'
                      ? 'bg-[#55EFC4] text-[#00624f] border-[#00B894] shadow-md scale-105'
                      : currentLetterProg.wordsCompleted
                      ? 'bg-[#DCFCE7] text-[#00624f] border-[#55EFC4]'
                      : 'bg-white text-[#2D3436] border-slate-200 hover:border-[#55EFC4]'
                  }`}
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>3. Bulalım</span>
                  {currentLetterProg.wordsCompleted && (
                    <CheckCircle className="w-3.5 h-3.5 text-[#00B894] ml-0.5" />
                  )}
                </button>
              </div>

              {/* Stars for this letter */}
              <div className="flex items-center justify-end gap-1 bg-[#FFF9E6] px-3 py-1.5 rounded-2xl border-2 border-[#FAB1A0]">
                {[1, 2, 3].map((starIdx) => (
                  <Star
                    key={starIdx}
                    className={`w-4 h-4 ${
                      currentLetterProg.stars >= starIdx
                        ? 'text-[#FDCB6E] fill-[#FDCB6E]'
                        : 'text-slate-200 fill-slate-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* STEP 1: TRACING & WRITING CANVAS (Sky Blue) */}
            {currentStep === 'write' && (
              <LetterTraceCanvas
                letter={selectedLetter}
                onComplete={() => handleCompleteStep('write')}
                onNextStep={() => setCurrentStep('speak')}
                isCompleted={currentLetterProg.writeCompleted}
              />
            )}

            {/* STEP 2: VOICE & PHONICS STUDIO (Peach Coral) */}
            {currentStep === 'speak' && (
              <LetterVoiceStudio
                letter={selectedLetter}
                onComplete={() => handleCompleteStep('speak')}
                onNextStep={() => setCurrentStep('words')}
                isCompleted={currentLetterProg.speakCompleted}
              />
            )}

            {/* STEP 3: WORD FINDING & READING GAMES (Mint Green) */}
            {currentStep === 'words' && (
              <WordFindGame
                letter={selectedLetter}
                onComplete={() => handleCompleteStep('words')}
                isCompleted={currentLetterProg.wordsCompleted}
                onGoNextLetter={handleGoNextLetter}
                onGoHome={() => setActiveView('grid')}
              />
            )}
          </div>
        )}
      </main>

      {/* Achievement Certificate Modal */}
      {showCertificate && (
        <CertificateModal
          stats={userStats}
          onClose={() => setShowCertificate(false)}
          onUpdateName={(name) => {
            setUserStats((prev) => ({ ...prev, playerName: name }));
          }}
        />
      )}
    </div>
  );
}
