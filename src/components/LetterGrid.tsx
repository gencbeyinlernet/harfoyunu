import React, { useState } from 'react';
import { Sparkles, Star, Volume2, Play, CheckCircle2, Search } from 'lucide-react';
import { TURKISH_LETTERS, MEB_GROUPS } from '../data/turkishLetters';
import { TurkishLetter, LetterProgress, LetterGroup } from '../types';
import { speakLetterSound, SoundFX } from '../utils/audio';

interface LetterGridProps {
  progressMap: Record<string, LetterProgress>;
  onSelectLetter: (letter: TurkishLetter, initialStep?: 'write' | 'speak' | 'words') => void;
}

export const LetterGrid: React.FC<LetterGridProps> = ({
  progressMap,
  onSelectLetter
}) => {
  const [selectedGroup, setSelectedGroup] = useState<LetterGroup>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter letters based on selected group and search
  const filteredLetters = TURKISH_LETTERS.filter(letter => {
    // Search filter
    if (searchTerm.trim()) {
      const q = searchTerm.toLocaleLowerCase('tr');
      const matchesLetter = letter.letter.toLocaleLowerCase('tr').includes(q) ||
        letter.id.toLocaleLowerCase('tr').includes(q);
      const matchesWord = letter.exampleWords.some(w => w.word.toLocaleLowerCase('tr').includes(q));
      if (!matchesLetter && !matchesWord) return false;
    }

    // Group filter
    if (selectedGroup === 'all') return true;
    if (selectedGroup === 'vowels') return letter.isVowel;
    return letter.mebGroup === selectedGroup;
  });

  const handleQuickPlaySound = (e: React.MouseEvent, letter: TurkishLetter) => {
    e.stopPropagation();
    SoundFX.ping();
    speakLetterSound(letter.letter, letter.soundName);
  };

  const getGroupBadgeColor = (groupId: string) => {
    switch (groupId) {
      case 'group1': return 'bg-[#74B9FF] text-white border-[#0984E3]';
      case 'group2': return 'bg-[#FAB1A0] text-[#D63031] border-[#FF7675]';
      case 'group3': return 'bg-[#55EFC4] text-[#00624f] border-[#00B894]';
      case 'group4': return 'bg-[#FDCB6E] text-[#6d4c06] border-[#d35400]';
      case 'group5': return 'bg-[#A29BFE] text-[#2d1a6e] border-[#6c5ce7]';
      case 'vowels': return 'bg-[#FF7675] text-white border-[#D63031]';
      default: return 'bg-[#2D3436] text-white border-slate-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Category Navigation Bar */}
      <div className="bg-white rounded-3xl p-4 sm:p-5 border-4 border-[#FAB1A0] shadow-md space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-2xl font-black text-[#2D3436] font-heading flex items-center gap-2">
              <span className="text-2xl">📚</span> Harf Grupları ve MEB Sıralaması
            </h2>
            <p className="text-xs sm:text-sm text-[#636E72] font-bold">
              Öğrenmek istediğin grubu seç veya aşağıdaki harflerden birine bas!
            </p>
          </div>

          {/* Quick Search */}
          <div className="w-full sm:w-64 relative">
            <input
              type="text"
              placeholder="Harf veya kelime ara... (ör: A, Kedi)"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 text-xs sm:text-sm bg-[#FFF9E6] border-3 border-[#FAB1A0] rounded-2xl focus:outline-none focus:border-[#FF7675] font-bold text-[#2D3436] placeholder:text-amber-400"
            />
            <Search className="w-4 h-4 text-[#FAB1A0] absolute left-3 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Group Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {MEB_GROUPS.map((group) => {
            const isActive = selectedGroup === group.id;
            return (
              <button
                key={group.id}
                onClick={() => {
                  SoundFX.click();
                  setSelectedGroup(group.id as LetterGroup);
                }}
                className={`whitespace-nowrap px-3.5 py-2 rounded-2xl font-black text-xs sm:text-sm transition-all active:translate-y-0.5 border-3 shadow-sm ${
                  isActive
                    ? 'bg-[#FF7675] text-white border-[#D63031] scale-105 shadow-md'
                    : 'bg-[#FFF9E6] hover:bg-[#FFEAA7] text-[#2D3436] border-[#FAB1A0]'
                }`}
              >
                {group.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Letters Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3.5 sm:gap-5">
        {filteredLetters.map((item, index) => {
          const prog = progressMap[item.id] || { stars: 0, writeCompleted: false, speakCompleted: false, wordsCompleted: false };
          const isAllCompleted = prog.writeCompleted && prog.speakCompleted && prog.wordsCompleted;
          const firstWord = item.exampleWords[0];

          // Alternate border colors in Vibrant Palette style
          const borderPalette = ['border-[#74B9FF]', 'border-[#FAB1A0]', 'border-[#55EFC4]', 'border-[#FDCB6E]', 'border-[#A29BFE]'];
          const cardBorder = borderPalette[index % borderPalette.length];

          return (
            <div
              key={item.id}
              onClick={() => {
                SoundFX.click();
                onSelectLetter(item, 'write');
              }}
              className={`group relative bg-white rounded-3xl border-4 ${cardBorder} p-3.5 sm:p-4 shadow-md hover:shadow-xl transition-all duration-200 cursor-pointer flex flex-col items-center justify-between text-center overflow-hidden hover:-translate-y-1.5 active:translate-y-0`}
            >
              {/* Top Row: Vowel Badge & Audio Button */}
              <div className="w-full flex items-center justify-between">
                {item.isVowel ? (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-[#FF7675] text-white shadow-xs">
                    Sesli
                  </span>
                ) : (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-slate-100 text-slate-700">
                    {item.mebGroup.toUpperCase()}
                  </span>
                )}

                <button
                  onClick={(e) => handleQuickPlaySound(e, item)}
                  className="p-1.5 rounded-xl bg-[#FFF9E6] hover:bg-[#FFEAA7] text-[#D63031] border-2 border-[#FAB1A0] transition-transform active:scale-90"
                  title="Harfin Sesini Dinle"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Big Letter Display */}
              <div className="my-2 sm:my-3 flex flex-col items-center">
                <div
                  className="w-18 h-18 sm:w-22 sm:h-22 rounded-3xl flex items-center justify-center text-3xl sm:text-4xl font-black text-white shadow-md font-heading transition-transform group-hover:scale-105 border-4 border-white/60"
                  style={{
                    backgroundColor: item.color
                  }}
                >
                  <span>{item.uppercase}</span>
                  <span className="text-xl sm:text-2xl font-bold opacity-90 ml-1">{item.lowercase}</span>
                </div>

                {/* Example Word with Emoji */}
                <div className="mt-2.5 flex items-center gap-1.5 bg-[#FFF9E6] px-2.5 py-1 rounded-xl border border-[#FAB1A0]/60">
                  <span className="text-base sm:text-xl">{firstWord?.emoji}</span>
                  <span className="text-xs sm:text-sm font-black text-[#2D3436]">
                    {firstWord?.word}
                  </span>
                </div>
              </div>

              {/* Stars & Completion Status */}
              <div className="w-full pt-2 border-t-2 border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {[1, 2, 3].map((starIdx) => (
                    <Star
                      key={starIdx}
                      className={`w-3.5 h-3.5 ${
                        (prog.stars || 0) >= starIdx
                          ? 'text-[#FDCB6E] fill-[#FDCB6E]'
                          : 'text-slate-200 fill-slate-100'
                      }`}
                    />
                  ))}
                </div>

                {isAllCompleted ? (
                  <span className="flex items-center gap-0.5 text-[10px] font-black text-[#00B894] bg-[#DCFCE7] px-2 py-0.5 rounded-full border border-[#55EFC4]">
                    <CheckCircle2 className="w-3 h-3" /> Bitti
                  </span>
                ) : (
                  <span className="flex items-center gap-1 text-[11px] font-black text-[#0984E3] group-hover:text-[#74B9FF]">
                    <Play className="w-3 h-3 fill-[#74B9FF]" /> Başla
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {filteredLetters.length === 0 && (
        <div className="bg-white rounded-3xl border-4 border-[#FAB1A0] p-8 text-center space-y-3">
          <div className="text-4xl">🔍</div>
          <h3 className="text-lg font-black text-[#2D3436]">Hiç harf bulunamadı!</h3>
          <p className="text-sm text-[#636E72] font-bold">
            Farklı bir harf veya kelime aramayı dene.
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setSelectedGroup('all');
            }}
            className="px-4 py-2 bg-[#FF7675] hover:bg-[#e65f5e] text-white font-black rounded-2xl text-xs uppercase"
          >
            Filtreleri Temizle
          </button>
        </div>
      )}
    </div>
  );
};
