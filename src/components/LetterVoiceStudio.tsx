import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  Volume2,
  Mic,
  MicOff,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  RefreshCw,
  Music,
  Smile
} from 'lucide-react';
import { TurkishLetter, ExampleWord } from '../types';
import {
  speakTurkish,
  speakLetterSound,
  createSpeechRecognizer,
  SoundFX
} from '../utils/audio';

interface LetterVoiceStudioProps {
  letter: TurkishLetter;
  onComplete: () => void;
  onNextStep: () => void;
  isCompleted: boolean;
}

export const LetterVoiceStudio: React.FC<LetterVoiceStudioProps> = ({
  letter,
  onComplete,
  onNextStep,
  isCompleted
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [speechSuccess, setSpeechSuccess] = useState(isCompleted);
  const [speechError, setSpeechError] = useState<string | null>(null);
  const [selectedWord, setSelectedWord] = useState<ExampleWord>(letter.exampleWords[0]);
  const [recognizer, setRecognizer] = useState<ReturnType<typeof createSpeechRecognizer> | null>(null);

  // Initialize Speech Recognizer
  useEffect(() => {
    const rec = createSpeechRecognizer(
      (transcript, isFinal) => {
        setSpokenText(transcript);
        checkSpokenMatch(transcript);
      },
      (err) => {
        setIsListening(false);
        setSpeechError('Mikrofona ulaşılamadı veya ses duyulamadı. Tekrar dene!');
      },
      () => {
        setIsListening(false);
      }
    );

    setRecognizer(rec);

    return () => {
      if (rec.stop) rec.stop();
    };
  }, [letter.id]);

  const checkSpokenMatch = (rawTranscript: string) => {
    const text = rawTranscript.toLocaleLowerCase('tr').trim();
    const targetLetter = letter.letter.toLocaleLowerCase('tr');
    const targetWords = letter.exampleWords.map((w) => w.word.toLocaleLowerCase('tr'));

    const isMatch =
      text.includes(targetLetter) ||
      targetWords.some((w) => text.includes(w) || w.includes(text));

    if (isMatch) {
      triggerSuccess();
    }
  };

  const triggerSuccess = () => {
    setSpeechSuccess(true);
    SoundFX.fanfare();
    confetti({
      particleCount: 75,
      spread: 65,
      origin: { y: 0.6 }
    });
    speakTurkish(`Harika! ${letter.letter} sesini çok güzel söyledin!`, { rate: 0.9 });
    onComplete();
  };

  const handleListenMic = () => {
    SoundFX.click();
    setSpeechError(null);
    setSpokenText('');

    if (isListening) {
      if (recognizer) recognizer.stop();
      setIsListening(false);
    } else {
      if (recognizer) {
        setIsListening(true);
        recognizer.start();
      } else {
        // Fallback simulation for browsers without Web Speech Recognition
        setIsListening(true);
        setTimeout(() => {
          setIsListening(false);
          setSpokenText(letter.letter);
          triggerSuccess();
        }, 2200);
      }
    }
  };

  const handlePlayLetterAudio = () => {
    setIsPlayingAudio(true);
    SoundFX.pop();
    speakLetterSound(letter.letter, letter.soundName);
    setTimeout(() => setIsPlayingAudio(false), 1400);
  };

  const handlePlayWordAudio = (word: ExampleWord) => {
    setSelectedWord(word);
    SoundFX.pop();
    speakTurkish(`${word.word}! ${word.meaning || ''}`, { rate: 0.85 });
  };

  const handlePlayRhyme = () => {
    SoundFX.star();
    speakTurkish(letter.rhyme, { rate: 0.9 });
  };

  return (
    <section className="bg-[#FFEDD5] rounded-[36px] sm:rounded-[44px] border-4 sm:border-8 border-[#FAB1A0] flex flex-col items-center p-4 sm:p-7 shadow-xl relative mt-3 space-y-6">
      {/* Floating Top Badge (Vibrant Palette Step 2) */}
      <div className="absolute -top-4 bg-[#FAB1A0] text-white px-6 py-1.5 rounded-full font-black uppercase text-xs sm:text-sm tracking-wider shadow-md border-2 border-white">
        2. Söyleyelim
      </div>

      {/* Main Phonics Display Area */}
      <div className="w-full flex flex-col items-center justify-center gap-6 mt-3">
        {/* Big Circular Microphone Studio */}
        <div className="relative flex items-center justify-center">
          {/* Animated Glow Rings when Listening */}
          {isListening && (
            <div className="absolute inset-0 rounded-full bg-[#FF7675] animate-ping opacity-30 scale-125" />
          )}

          <div className="w-44 h-44 sm:w-52 sm:h-52 bg-white rounded-full border-8 border-[#FF7675] flex items-center justify-center shadow-inner group">
            <button
              onClick={handleListenMic}
              className={`w-30 h-30 sm:w-36 sm:h-36 rounded-full flex flex-col items-center justify-center text-white text-5xl sm:text-6xl transition-all duration-300 shadow-xl active:scale-90 ${
                isListening
                  ? 'bg-[#D63031] scale-105 ring-8 ring-[#FF7675]/50 animate-pulse'
                  : 'bg-[#FF7675] hover:scale-105'
              }`}
              title="Mikrofona bas ve harfi söyle"
            >
              {isListening ? (
                <Mic className="w-12 h-12 sm:w-16 sm:h-16 animate-bounce" />
              ) : (
                <span>🎙️</span>
              )}
            </button>
          </div>

          {/* Quick Audio Play Badge */}
          <button
            onClick={handlePlayLetterAudio}
            className="absolute -bottom-2 -right-2 w-12 h-12 sm:w-14 sm:h-14 bg-[#FDCB6E] rounded-full border-3 border-white flex items-center justify-center text-xl sm:text-2xl shadow-lg hover:scale-110 transition-transform text-[#6d4c06]"
            title="Harfin Sesini Dinle"
          >
            <Volume2 className="w-6 h-6" />
          </button>
        </div>

        {/* Letter Sound Text & Direction */}
        <div className="text-center space-y-1">
          <p className="text-4xl sm:text-6xl font-black text-[#D63031] font-heading tracking-wider">
            "{letter.soundName}"
          </p>
          <p className="text-sm sm:text-lg text-[#E17055] font-black">
            {isListening
              ? '🎤 Seni dinliyorum! Harfi veya örnek kelimeyi söyle...'
              : 'Haydi, mikrofona bas ve en yüksek sesle oku!'}
          </p>
        </div>

        {/* Audio Wave Visualizer Bars */}
        <div className="w-full max-w-md h-12 bg-white rounded-full overflow-hidden flex items-center justify-center px-4 gap-2 border-3 border-[#FAB1A0] shadow-inner">
          <div className={`bg-[#D63031] w-3.5 rounded-full transition-all duration-200 ${isListening ? 'h-8' : 'h-3'}`}></div>
          <div className={`bg-[#FF7675] w-3.5 rounded-full transition-all duration-200 ${isListening ? 'h-10' : 'h-6'}`}></div>
          <div className={`bg-[#D63031] w-3.5 rounded-full transition-all duration-200 ${isListening ? 'h-5' : 'h-2'}`}></div>
          <div className={`bg-[#FF7675] w-3.5 rounded-full transition-all duration-200 ${isListening ? 'h-10' : 'h-7'}`}></div>
          <div className={`bg-[#D63031] w-3.5 rounded-full transition-all duration-200 ${isListening ? 'h-7' : 'h-4'}`}></div>
          <div className={`bg-[#FF7675] w-3.5 rounded-full transition-all duration-200 ${isListening ? 'h-9' : 'h-3'}`}></div>
          <div className={`bg-[#D63031] w-3.5 rounded-full transition-all duration-200 ${isListening ? 'h-4' : 'h-2'}`}></div>
        </div>

        {/* Speech Recognition Feedback status */}
        {spokenText && (
          <div className="bg-white px-5 py-2 rounded-2xl border-2 border-[#FAB1A0] text-center shadow-sm">
            <span className="text-xs font-bold text-slate-500">Duyulan ses: </span>
            <span className="text-sm font-black text-[#D63031]">"{spokenText}"</span>
          </div>
        )}

        {speechError && (
          <p className="text-xs font-bold text-[#D63031] bg-white/80 px-3 py-1 rounded-xl">
            ⚠️ {speechError}
          </p>
        )}
      </div>

      {/* Example Words pronunciation cards */}
      <div className="w-full space-y-3 pt-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm sm:text-base font-black text-[#D63031] uppercase tracking-wide">
            Örnek Kelimeleri Dinle ve Tekrar Et:
          </h3>
          <button
            onClick={handlePlayRhyme}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-white text-[#D63031] border-2 border-[#FAB1A0] rounded-xl text-xs font-black hover:bg-[#FFEAA7] transition-all shadow-xs"
          >
            <Music className="w-3.5 h-3.5" />
            <span>Tekerlemeyi Oku</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {letter.exampleWords.map((word, idx) => (
            <button
              key={idx}
              onClick={() => handlePlayWordAudio(word)}
              className="bg-white hover:bg-[#FFF9E6] p-3.5 rounded-2xl border-3 border-[#FAB1A0] hover:border-[#FF7675] shadow-sm hover:shadow-md flex items-center justify-between transition-all active:scale-95 text-left group"
            >
              <div className="flex items-center gap-3">
                <span className="text-3xl">{word.emoji}</span>
                <div>
                  <div className="text-base font-black text-[#2D3436] font-heading group-hover:text-[#D63031]">
                    {word.word}
                  </div>
                  <div className="text-[11px] font-bold text-[#E17055]">
                    {word.meaning}
                  </div>
                </div>
              </div>
              <Volume2 className="w-4 h-4 text-[#FAB1A0] group-hover:text-[#FF7675]" />
            </button>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="w-full flex items-center justify-between pt-3 border-t-2 border-[#FAB1A0]/40">
        <button
          onClick={handleListenMic}
          className="px-4 py-2 rounded-2xl bg-white text-[#D63031] border-2 border-[#FAB1A0] font-black text-xs sm:text-sm hover:bg-[#FFEDD5] transition-all flex items-center gap-1.5"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Tekrar Dene</span>
        </button>

        <button
          onClick={() => {
            SoundFX.click();
            onNextStep();
          }}
          className="px-5 py-2.5 rounded-2xl bg-[#00B894] hover:bg-[#00a383] text-white font-black text-xs sm:text-sm flex items-center gap-2 shadow-md transition-transform active:scale-95 border-2 border-white"
        >
          <span>3. Adım: Kelimeleri Bulalım</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
};
