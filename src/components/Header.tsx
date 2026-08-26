import React from 'react';
import { Volume2, VolumeX, Award, Sparkles, PencilLine, BookOpen, Home } from 'lucide-react';
import { UserStats } from '../types';
import { SoundFX } from '../utils/audio';

interface HeaderProps {
  stats: UserStats;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCertificate: () => void;
  onOpenFreeBoard: () => void;
  onGoHome: () => void;
  activeView: string;
}

export const Header: React.FC<HeaderProps> = ({
  stats,
  soundEnabled,
  onToggleSound,
  onOpenCertificate,
  onOpenFreeBoard,
  onGoHome,
  activeView
}) => {
  const completedPercent = Math.round((stats.completedLettersCount / 29) * 100);

  return (
    <header className="sticky top-0 z-40 bg-[#FF7675] shadow-lg px-3 sm:px-8 py-3 border-b-4 border-[#e65f5e]">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-3 sm:gap-6">
        {/* Logo and Home Button */}
        <button
          onClick={() => {
            SoundFX.click();
            onGoHome();
          }}
          className="flex items-center gap-2.5 sm:gap-3.5 text-left group focus:outline-none transition-transform active:scale-95 shrink-0"
          title="Ana Sayfaya Dön"
        >
          <div className="w-11 h-11 sm:w-13 sm:h-13 bg-white rounded-2xl sm:rounded-full flex items-center justify-center text-2xl sm:text-3xl shadow-inner border-2 border-white/80 group-hover:scale-105 transition-transform">
            🏠
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-white text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight font-heading drop-shadow-sm">
                Harf Yolculuğu
              </h1>
              <span className="hidden md:inline-block px-2.5 py-0.5 text-[11px] font-black uppercase bg-[#D63031] text-white rounded-full border border-white/30 tracking-wider">
                Türkçe
              </span>
            </div>
            <p className="text-[11px] sm:text-xs text-white/90 font-bold hidden sm:block">
              Yaz, Dinle, Söyle ve Oyna!
            </p>
          </div>
        </button>

        {/* Center Progress Bar (Vibrant Palette style: Dark red track + peach fill) */}
        <div className="flex-1 max-w-xs sm:max-w-md mx-2 sm:mx-6 hidden md:block">
          <div className="flex items-center justify-between text-white text-[11px] font-bold uppercase mb-1 px-1">
            <span>İlerleme</span>
            <span>{stats.completedLettersCount} / 29 Harf</span>
          </div>
          <div className="h-6 bg-[#D63031] rounded-full p-1 shadow-inner relative overflow-hidden">
            <div
              className="h-full bg-[#FAB1A0] rounded-full flex items-center justify-end px-2 transition-all duration-500 shadow-sm min-w-[2rem]"
              style={{ width: `${Math.max(8, completedPercent)}%` }}
            >
              <span className="text-[10px] text-[#D63031] font-black leading-none">
                %{completedPercent}
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls & Stars */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Points / Star Counter Badge */}
          <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm border-2 border-white/40 px-2.5 sm:px-3.5 py-1.5 rounded-2xl shadow-inner text-white">
            <div className="text-right hidden sm:block">
              <p className="text-[10px] font-black uppercase text-white/80 leading-none">Yıldızlar</p>
              <p className="text-base sm:text-xl font-black leading-tight font-heading">{stats.totalStars}</p>
            </div>
            <div className="w-8 h-8 sm:w-9 sm:h-9 bg-[#FDCB6E] rounded-xl sm:rounded-2xl border-2 border-white flex items-center justify-center text-lg sm:text-xl shadow-sm animate-bounce">
              🌟
            </div>
            <span className="text-sm font-black sm:hidden">{stats.totalStars}</span>
          </div>

          {/* Free Sandboard / Drawing Board */}
          <button
            onClick={() => {
              SoundFX.click();
              onOpenFreeBoard();
            }}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-2xl font-bold text-xs sm:text-sm border-2 transition-all active:scale-95 shadow-md ${
              activeView === 'freeboard'
                ? 'bg-white text-[#FF7675] border-white shadow-lg scale-105'
                : 'bg-[#55EFC4] hover:bg-[#48d9b0] text-[#00624f] border-white/60'
            }`}
            title="Serbest Çizim Tahtası"
          >
            <PencilLine className="w-4 h-4" />
            <span className="hidden sm:inline">Çizim Tahtası</span>
            <span className="sm:hidden">Çiz</span>
          </button>

          {/* Achievement Certificate Button */}
          <button
            onClick={() => {
              SoundFX.star();
              onOpenCertificate();
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-2xl font-bold text-xs sm:text-sm bg-[#FFEAA7] hover:bg-[#fed976] text-[#6d4c06] border-2 border-white/60 transition-all active:scale-95 shadow-md"
            title="Başarı Belgeni Gör"
          >
            <Award className="w-4 h-4 text-[#d35400]" />
            <span className="hidden lg:inline">Başarı Belgesi</span>
          </button>

          {/* Sound Mute/Unmute */}
          <button
            onClick={() => {
              SoundFX.click();
              onToggleSound();
            }}
            className="p-2 sm:p-2.5 rounded-2xl bg-white/20 hover:bg-white/30 text-white border-2 border-white/40 transition-transform active:scale-90"
            title={soundEnabled ? 'Sesi Kapat' : 'Sesi Aç'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            ) : (
              <VolumeX className="w-4 h-4 sm:w-5 sm:h-5 text-white/60" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
