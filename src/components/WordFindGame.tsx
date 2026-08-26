import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Sparkles,
  CheckCircle2,
  Volume2,
  RefreshCw,
  Trophy,
  Star,
  Gamepad2,
  ArrowRight
} from 'lucide-react';
import { TurkishLetter, BalloonItem } from '../types';
import { TURKISH_LETTERS } from '../data/turkishLetters';
import { SoundFX, speakTurkish } from '../utils/audio';

interface WordFindGameProps {
  letter: TurkishLetter;
  onComplete: () => void;
  isCompleted: boolean;
  onGoNextLetter: () => void;
  onGoHome: () => void;
}

type MiniGameMode = 'match' | 'fill' | 'balloon';

export const WordFindGame: React.FC<WordFindGameProps> = ({
  letter,
  onComplete,
  isCompleted,
  onGoNextLetter,
  onGoHome
}) => {
  const [activeGame, setActiveGame] = useState<MiniGameMode>('match');
  const [matchFound, setMatchFound] = useState<Record<string, boolean>>({});
  const [fillIndex, setFillIndex] = useState(0);
  const [fillSuccess, setFillSuccess] = useState(false);
  const [gameSuccess, setGameSuccess] = useState(isCompleted);

  // Balloon game state
  const [balloons, setBalloons] = useState<BalloonItem[]>([]);
  const [poppedTargetCount, setPoppedTargetCount] = useState(0);
  const targetBalloonsNeeded = 5;

  // Words for Match Game
  const [matchCards, setMatchCards] = useState<Array<{ id: string; word: string; emoji: string; isCorrect: boolean }>>([]);

  const initMatchGame = () => {
    const correctItems = letter.exampleWords.slice(0, 3).map((w, i) => ({
      id: `c-${i}`,
      word: w.word,
      emoji: w.emoji,
      isCorrect: true
    }));

    const otherLetters = TURKISH_LETTERS.filter((l) => l.id !== letter.id);
    const distractors = otherLetters
      .sort(() => 0.5 - Math.random())
      .slice(0, 3)
      .map((l, i) => ({
        id: `d-${i}`,
        word: l.exampleWords[0].word,
        emoji: l.exampleWords[0].emoji,
        isCorrect: false
      }));

    const shuffled = [...correctItems, ...distractors].sort(() => 0.5 - Math.random());
    setMatchCards(shuffled);
    setMatchFound({});
  };

  const initBalloonGame = () => {
    setPoppedTargetCount(0);
    const colors = ['#FF7675', '#74B9FF', '#55EFC4', '#FDCB6E', '#A29BFE', '#FD79A8'];
    const otherLetterIds = TURKISH_LETTERS.filter((l) => l.id !== letter.id).map((l) => l.letter);

    const generated: BalloonItem[] = [];
    for (let i = 0; i < 10; i++) {
      const isTarget = i < 5 || Math.random() > 0.5;
      const char = isTarget ? letter.letter : otherLetterIds[Math.floor(Math.random() * otherLetterIds.length)];
      generated.push({
        id: i,
        letter: char,
        x: 8 + (i % 5) * 18 + (Math.random() * 4 - 2),
        y: 12 + Math.floor(i / 5) * 40 + (Math.random() * 6 - 3),
        speed: 1,
        color: colors[i % colors.length],
        size: 60,
        isTarget,
        popped: false
      });
    }
    setBalloons(generated);
  };

  useEffect(() => {
    initMatchGame();
    initBalloonGame();
    setFillIndex(0);
    setFillSuccess(false);
  }, [letter.id]);

  const handleCardClick = (card: { id: string; word: string; emoji: string; isCorrect: boolean }) => {
    if (matchFound[card.id]) return;

    if (card.isCorrect) {
      SoundFX.pop();
      speakTurkish(card.word);
      const updated = { ...matchFound, [card.id]: true };
      setMatchFound(updated);

      const correctCount = Object.keys(updated).filter((k) => {
        const found = matchCards.find((c) => c.id === k);
        return found?.isCorrect;
      }).length;

      if (correctCount >= 3) {
        triggerSuccess();
      }
    } else {
      SoundFX.retry();
      speakTurkish(`Bu kelime ${letter.letter} harfiyle başlamıyor. Tekrar dene!`);
    }
  };

  const handleBalloonClick = (b: BalloonItem) => {
    if (b.popped) return;

    if (b.isTarget) {
      SoundFX.pop();
      speakTurkish(letter.letter);
      const nextCount = poppedTargetCount + 1;
      setPoppedTargetCount(nextCount);

      setBalloons((prev) =>
        prev.map((item) => (item.id === b.id ? { ...item, popped: true } : item))
      );

      if (nextCount >= targetBalloonsNeeded) {
        triggerSuccess();
      }
    } else {
      SoundFX.retry();
    }
  };

  const handleFillOption = (chosenLetter: string) => {
    if (chosenLetter.toLocaleLowerCase('tr') === letter.letter.toLocaleLowerCase('tr')) {
      SoundFX.success();
      setFillSuccess(true);
      speakTurkish(letter.exampleWords[fillIndex].word);

      setTimeout(() => {
        if (fillIndex < letter.exampleWords.length - 1) {
          setFillIndex((prev) => prev + 1);
          setFillSuccess(false);
        } else {
          triggerSuccess();
        }
      }, 1400);
    } else {
      SoundFX.retry();
    }
  };

  const triggerSuccess = () => {
    setGameSuccess(true);
    SoundFX.fanfare();
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.6 }
    });
    speakTurkish(`Tebrikler! ${letter.letter} harfinin tüm oyunlarını tamamladın!`, { rate: 0.9 });
    onComplete();
  };

  return (
    <section className="bg-[#DCFCE7] rounded-[36px] sm:rounded-[44px] border-4 sm:border-8 border-[#55EFC4] flex flex-col items-center p-4 sm:p-7 shadow-xl relative mt-3 space-y-6">
      {/* Floating Top Badge (Vibrant Palette Step 3) */}
      <div className="absolute -top-4 bg-[#55EFC4] text-[#00624f] px-6 py-1.5 rounded-full font-black uppercase text-xs sm:text-sm tracking-wider shadow-md border-2 border-white">
        3. Bulalım
      </div>

      {/* Mini Game Tabs Bar */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 mt-3">
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#00B894] font-heading flex items-center gap-2">
            <span>🎮</span> {letter.letter} Harfi Oyunları
          </h2>
          <p className="text-xs sm:text-sm text-[#00624f] font-bold">
            Eğlenceli oyunlarla harfi pekiştir ve yıldızları topla!
          </p>
        </div>

        {/* Game Mode Pills */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-2xl border-3 border-[#55EFC4] shadow-sm">
          <button
            onClick={() => {
              SoundFX.click();
              setActiveGame('match');
            }}
            className={`px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all ${
              activeGame === 'match'
                ? 'bg-[#55EFC4] text-[#00624f] shadow-sm'
                : 'text-slate-600 hover:bg-[#DCFCE7]'
            }`}
          >
            🧩 Eşleştir
          </button>
          <button
            onClick={() => {
              SoundFX.click();
              setActiveGame('balloon');
            }}
            className={`px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all ${
              activeGame === 'balloon'
                ? 'bg-[#55EFC4] text-[#00624f] shadow-sm'
                : 'text-slate-600 hover:bg-[#DCFCE7]'
            }`}
          >
            🎈 Balon Patlat
          </button>
          <button
            onClick={() => {
              SoundFX.click();
              setActiveGame('fill');
            }}
            className={`px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all ${
              activeGame === 'fill'
                ? 'bg-[#55EFC4] text-[#00624f] shadow-sm'
                : 'text-slate-600 hover:bg-[#DCFCE7]'
            }`}
          >
            ✏️ Tamamla
          </button>
        </div>
      </div>

      {/* GAME 1: MATCH WORDS & EMOJIS (Vibrant Palette 2x2/2x3 Card Grid) */}
      {activeGame === 'match' && (
        <div className="w-full space-y-4">
          <p className="text-center font-black text-base sm:text-lg text-[#00B894]">
            👉 <span className="underline decoration-[#55EFC4] decoration-4">{letter.letter}</span> harfi ile başlayanları seç!
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4 w-full">
            {matchCards.map((card) => {
              const isFound = !!matchFound[card.id];
              return (
                <div
                  key={card.id}
                  onClick={() => handleCardClick(card)}
                  className={`bg-white rounded-3xl p-4 sm:p-6 flex flex-col items-center justify-center border-4 transition-all duration-200 cursor-pointer shadow-md active:scale-95 ${
                    isFound
                      ? 'border-[#00B894] bg-[#DCFCE7]/70 scale-95 opacity-80'
                      : 'border-transparent hover:border-[#55EFC4] hover:-translate-y-1'
                  }`}
                >
                  <span className="text-5xl sm:text-6xl mb-2 select-none animate-float">
                    {card.emoji}
                  </span>
                  <p className="font-black text-lg sm:text-2xl text-[#00B894] font-heading tracking-wide uppercase">
                    {card.word}
                  </p>
                  {isFound && (
                    <span className="mt-2 text-xs font-black text-[#00B894] bg-white px-2.5 py-0.5 rounded-full border border-[#55EFC4]">
                      ✓ Doğru!
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* GAME 2: BALLOON POPPING GAME */}
      {activeGame === 'balloon' && (
        <div className="w-full space-y-4">
          <div className="flex items-center justify-between px-2">
            <p className="font-black text-sm sm:text-base text-[#00B894]">
              🎈 Sadece <span className="text-xl font-heading text-[#D63031]">"{letter.letter}"</span> yazan balonlara dokun!
            </p>
            <div className="bg-white px-3 py-1 rounded-full border-2 border-[#55EFC4] font-black text-xs text-[#00624f]">
              Patlatılan: {poppedTargetCount} / {targetBalloonsNeeded}
            </div>
          </div>

          <div className="relative w-full h-[320px] bg-white rounded-3xl border-4 border-dashed border-[#55EFC4] overflow-hidden shadow-inner p-4">
            {balloons.map((b) => (
              <button
                key={b.id}
                onClick={() => handleBalloonClick(b)}
                style={{
                  left: `${b.x}%`,
                  top: `${b.y}%`,
                  backgroundColor: b.color,
                  opacity: b.popped ? 0 : 1,
                  transform: b.popped ? 'scale(1.5)' : 'scale(1)',
                  pointerEvents: b.popped ? 'none' : 'auto'
                }}
                className="absolute w-14 h-18 sm:w-16 sm:h-20 rounded-[50%_50%_50%_50%/40%_40%_60%_60%] flex items-center justify-center text-white font-black text-xl sm:text-2xl shadow-md border-2 border-white/60 transition-all duration-300 active:scale-90 hover:scale-105"
              >
                <span>{b.letter}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* GAME 3: FILL MISSING LETTER */}
      {activeGame === 'fill' && (
        <div className="w-full bg-white rounded-3xl border-4 border-[#55EFC4] p-6 sm:p-8 flex flex-col items-center justify-center space-y-6 shadow-md">
          <div className="text-6xl sm:text-7xl animate-bounce">
            {letter.exampleWords[fillIndex]?.emoji}
          </div>

          <div className="flex items-center gap-2 text-3xl sm:text-5xl font-black font-heading tracking-widest text-[#2D3436]">
            {letter.exampleWords[fillIndex]?.word.split('').map((char, cIdx) => {
              const isTargetChar =
                char.toLocaleLowerCase('tr') === letter.letter.toLocaleLowerCase('tr');

              if (isTargetChar) {
                return (
                  <span
                    key={cIdx}
                    className={`w-12 h-14 sm:w-16 sm:h-18 rounded-2xl border-4 flex items-center justify-center transition-all ${
                      fillSuccess
                        ? 'border-[#00B894] bg-[#DCFCE7] text-[#00B894]'
                        : 'border-dashed border-[#55EFC4] bg-[#FFF9E6] text-transparent'
                    }`}
                  >
                    {fillSuccess ? char : '?'}
                  </span>
                );
              }
              return (
                <span
                  key={cIdx}
                  className="w-12 h-14 sm:w-16 sm:h-18 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-800 border-2 border-slate-200"
                >
                  {char}
                </span>
              );
            })}
          </div>

          <p className="font-black text-sm text-[#00B894]">
            Boş bırakılan yere hangi harf gelmeli?
          </p>

          {/* Letter Options */}
          <div className="flex items-center gap-3">
            {[letter.letter, 'K', 'M', 'T']
              .sort(() => 0.5 - Math.random())
              .map((opt, oIdx) => (
                <button
                  key={oIdx}
                  onClick={() => handleFillOption(opt)}
                  className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#55EFC4] hover:bg-[#00B894] text-[#00624f] hover:text-white font-black text-2xl sm:text-3xl border-3 border-white shadow-md transition-all active:scale-95"
                >
                  {opt}
                </button>
              ))}
          </div>
        </div>
      )}

      {/* Bottom Completion Banner & Navigation */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-[#55EFC4]/50">
        <button
          onClick={onGoHome}
          className="bg-[#636E72] hover:bg-[#2D3436] text-white px-6 py-2.5 rounded-2xl font-black uppercase text-xs sm:text-sm shadow-md transition-transform active:translate-y-0.5 border-2 border-white/40"
        >
          Harf Listesi
        </button>

        <div className="flex items-center gap-1.5">
          <div className="w-9 h-9 bg-[#FDCB6E] rounded-full flex items-center justify-center text-base border-2 border-white shadow-sm">
            ⭐
          </div>
          <div className="w-9 h-9 bg-[#FDCB6E] rounded-full flex items-center justify-center text-base border-2 border-white shadow-sm">
            ⭐
          </div>
          <div className="w-9 h-9 bg-[#FDCB6E] rounded-full flex items-center justify-center text-base border-2 border-white shadow-sm">
            ⭐
          </div>
        </div>

        <button
          onClick={() => {
            SoundFX.star();
            onGoNextLetter();
          }}
          className="bg-[#00B894] hover:bg-[#00a383] text-white px-7 py-2.5 rounded-2xl font-black uppercase text-xs sm:text-sm shadow-md transition-transform active:translate-y-0.5 border-2 border-white flex items-center gap-2"
        >
          <span>Sonraki Harfe Geç</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
