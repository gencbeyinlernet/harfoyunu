import React from 'react';
import { Volume2 } from 'lucide-react';
import { speakTurkish, SoundFX } from '../utils/audio';

interface MascotGuideProps {
  message: string;
  tip?: string;
  expression?: 'happy' | 'thinking' | 'celebrating' | 'talking';
  autoSpeak?: boolean;
}

export const MascotGuide: React.FC<MascotGuideProps> = ({
  message,
  tip,
  expression = 'happy',
  autoSpeak = false
}) => {
  React.useEffect(() => {
    if (autoSpeak && message) {
      speakTurkish(message, { rate: 0.9 });
    }
  }, [message, autoSpeak]);

  const handleSpeak = () => {
    SoundFX.click();
    speakTurkish(message, { rate: 0.9 });
  };

  const getMascotEmoji = () => {
    switch (expression) {
      case 'celebrating':
        return '🥳';
      case 'talking':
        return '😄';
      case 'thinking':
        return '🧐';
      default:
        return '🦁'; // Harfcan Aslan!
    }
  };

  return (
    <div className="flex items-center gap-3.5 bg-white border-4 border-[#FAB1A0] rounded-3xl p-3.5 sm:p-4 shadow-md transition-all hover:shadow-lg">
      {/* Mascot Avatar */}
      <button
        onClick={handleSpeak}
        className="relative shrink-0 w-13 h-13 sm:w-16 sm:h-16 rounded-2xl sm:rounded-3xl bg-[#FDCB6E] border-4 border-white flex items-center justify-center text-3xl sm:text-4xl shadow-md transition-transform hover:scale-105 active:scale-95 animate-float"
        title="Harfcan sana söylesin!"
      >
        <span>{getMascotEmoji()}</span>
        <span className="absolute -bottom-1 -right-1 p-1 bg-[#FF7675] rounded-full border-2 border-white text-white shadow-sm">
          <Volume2 className="w-3.5 h-3.5" />
        </span>
      </button>

      {/* Mascot Speech Bubble */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="font-heading font-black text-xs sm:text-sm text-[#D63031] uppercase tracking-wide bg-[#FFEDD5] px-2 py-0.5 rounded-full border border-[#FAB1A0]">
            Harfcan
          </span>
          <span className="text-[11px] text-[#636E72] font-bold">Rehberin</span>
        </div>

        <p className="text-xs sm:text-base font-extrabold text-[#2D3436] leading-snug">
          {message}
        </p>

        {tip && (
          <p className="text-[11px] sm:text-xs text-[#0984E3] font-bold mt-1 bg-[#E0F2FE] px-2.5 py-1 rounded-xl inline-block border border-[#74B9FF]">
            💡 İpucu: {tip}
          </p>
        )}
      </div>

      {/* Audio Speak button */}
      <button
        onClick={handleSpeak}
        className="shrink-0 p-2 sm:p-2.5 rounded-2xl bg-[#FFEAA7] hover:bg-[#FDCB6E] text-[#6d4c06] border-2 border-white shadow-sm transition-transform active:scale-90"
        title="Seslendir"
      >
        <Volume2 className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </div>
  );
};
