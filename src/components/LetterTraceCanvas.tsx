import React, { useRef, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import {
  RotateCcw,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Eye,
  EyeOff,
  Palette,
  Volume2
} from 'lucide-react';
import { TurkishLetter, LetterCase } from '../types';
import { SoundFX, speakTurkish, speakLetterSound } from '../utils/audio';

interface LetterTraceCanvasProps {
  letter: TurkishLetter;
  onComplete: () => void;
  onNextStep: () => void;
  isCompleted: boolean;
}

const PEN_COLORS = [
  { id: 'rainbow', name: 'Gökkuşağı', value: 'rainbow', bg: 'bg-gradient-to-r from-red-500 via-green-500 to-blue-500' },
  { id: 'blue', name: 'Mavi', value: '#0984E3', bg: 'bg-[#0984E3]' },
  { id: 'rose', name: 'Kırmızı', value: '#D63031', bg: 'bg-[#D63031]' },
  { id: 'emerald', name: 'Yeşil', value: '#00B894', bg: 'bg-[#00B894]' },
  { id: 'amber', name: 'Turuncu', value: '#E17055', bg: 'bg-[#E17055]' },
  { id: 'purple', name: 'Mor', value: '#6C5CE7', bg: 'bg-[#6C5CE7]' },
];

export const LetterTraceCanvas: React.FC<LetterTraceCanvasProps> = ({
  letter,
  onComplete,
  onNextStep,
  isCompleted
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [letterCase, setLetterCase] = useState<LetterCase>('uppercase');
  const [isDrawing, setIsDrawing] = useState(false);
  const [selectedColor, setSelectedColor] = useState('rainbow');
  const [lineWidth, setLineWidth] = useState(24);
  const [showGuidelines, setShowGuidelines] = useState(true);
  const [showGuideDotted, setShowGuideDotted] = useState(true);
  const [touchedPoints, setTouchedPoints] = useState<Record<number, boolean>>({});
  const [progressPercent, setProgressPercent] = useState(0);
  const [hasCelebrated, setHasCelebrated] = useState(false);
  const [hue, setHue] = useState(0);

  const currentStrokes = letterCase === 'uppercase' ? letter.strokesUpper : letter.strokesLower;
  const currentDisplayLetter = letterCase === 'uppercase' ? letter.uppercase : letter.lowercase;

  const allGuidePoints = currentStrokes.flatMap((stroke, sIdx) =>
    stroke.points.map((p, pIdx) => ({
      ...p,
      uniqueId: sIdx * 100 + pIdx,
      strokeIndex: stroke.strokeIndex,
      instruction: stroke.instruction
    }))
  );

  const handleClear = () => {
    SoundFX.click();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setTouchedPoints({});
    setProgressPercent(0);
  };

  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    handleClear();
    setHasCelebrated(isCompleted);
  }, [letter.id, letterCase]);

  const getCoordinates = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();

    if ('touches' in e) {
      const touch = e.touches[0];
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      };
    } else {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      };
    }
  };

  const checkNearGuidePoints = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = canvas.width;
    const height = canvas.height;
    const hitRadius = 42;

    allGuidePoints.forEach((pt) => {
      const ptX = (pt.x / 100) * width;
      const ptY = (pt.y / 100) * height;
      const dist = Math.hypot(x - ptX, y - ptY);

      if (dist < hitRadius && !touchedPoints[pt.uniqueId]) {
        setTouchedPoints((prev) => {
          const next = { ...prev, [pt.uniqueId]: true };
          const touchedCount = Object.keys(next).length;
          const total = allGuidePoints.length;
          const pct = Math.min(100, Math.round((touchedCount / total) * 100));
          setProgressPercent(pct);

          if (pct >= 85 && !hasCelebrated) {
            triggerCompletion();
          }
          return next;
        });
      }
    });
  };

  const triggerCompletion = () => {
    setHasCelebrated(true);
    SoundFX.success();
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });
    speakTurkish(`Tebrikler! ${letter.letter} harfini mükemmel yazdın!`, { rate: 0.9 });
    onComplete();
  };

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const { x, y } = getCoordinates(e);
    setIsDrawing(true);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = lineWidth;

    if (selectedColor === 'rainbow') {
      ctx.strokeStyle = `hsl(${hue}, 100%, 50%)`;
    } else {
      ctx.strokeStyle = selectedColor;
    }

    checkNearGuidePoints(x, y);
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing) return;
    e.preventDefault();
    const { x, y } = getCoordinates(e);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (selectedColor === 'rainbow') {
      const nextHue = (hue + 4) % 360;
      setHue(nextHue);
      ctx.strokeStyle = `hsl(${nextHue}, 100%, 50%)`;
    }

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);

    checkNearGuidePoints(x, y);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.beginPath();
  };

  return (
    <section className="bg-[#E0F2FE] rounded-[36px] sm:rounded-[44px] border-4 sm:border-8 border-[#74B9FF] flex flex-col items-center p-4 sm:p-7 shadow-xl relative mt-3">
      {/* Floating Top Badge (Vibrant Palette style) */}
      <div className="absolute -top-4 bg-[#74B9FF] text-white px-6 py-1.5 rounded-full font-black uppercase text-xs sm:text-sm tracking-wider shadow-md border-2 border-white">
        1. Çizelim
      </div>

      {/* Header Info & Case Switch */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 mb-4 mt-2">
        <div className="flex items-center gap-3">
          <button
            onClick={() => speakLetterSound(letter.letter, letter.soundName)}
            className="w-12 h-12 rounded-2xl bg-white text-[#0984E3] border-3 border-[#74B9FF] flex items-center justify-center text-xl shadow-sm hover:scale-105 transition-transform"
            title="Harf Sesini Dinle"
          >
            <Volume2 className="w-6 h-6" />
          </button>
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-[#0984E3] font-heading">
              {letter.letter} Harfini Çiziyoruz
            </h2>
            <p className="text-xs sm:text-sm text-[#0984E3]/80 font-bold">
              Parmağınla kılavuz noktalarını sırasıyla takip et!
            </p>
          </div>
        </div>

        {/* Uppercase / Lowercase Switch */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-2xl border-3 border-[#74B9FF] shadow-sm">
          <button
            onClick={() => {
              SoundFX.click();
              setLetterCase('uppercase');
            }}
            className={`px-3.5 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all ${
              letterCase === 'uppercase'
                ? 'bg-[#74B9FF] text-white shadow-sm'
                : 'text-[#0984E3] hover:bg-[#E0F2FE]'
            }`}
          >
            Büyük ({letter.uppercase})
          </button>
          <button
            onClick={() => {
              SoundFX.click();
              setLetterCase('lowercase');
            }}
            className={`px-3.5 py-1.5 rounded-xl font-black text-xs sm:text-sm transition-all ${
              letterCase === 'lowercase'
                ? 'bg-[#74B9FF] text-white shadow-sm'
                : 'text-[#0984E3] hover:bg-[#E0F2FE]'
            }`}
          >
            Küçük ({letter.lowercase})
          </button>
        </div>
      </div>

      {/* Main Tracing Blackboard / Canvas Card */}
      <div className="w-full bg-white rounded-3xl border-4 border-dashed border-[#74B9FF] relative aspect-[4/3] sm:aspect-[16/9] max-h-[460px] overflow-hidden shadow-inner select-none flex items-center justify-center">
        {/* Guidelines lines */}
        {showGuidelines && (
          <div className="absolute inset-0 pointer-events-none flex flex-col justify-between py-10 px-6 opacity-30">
            <div className="w-full border-b-3 border-[#74B9FF] border-dashed"></div>
            <div className="w-full border-b-3 border-[#FF7675]"></div>
            <div className="w-full border-b-3 border-[#74B9FF] border-dashed"></div>
          </div>
        )}

        {/* Large Ghost Letter Watermark */}
        {showGuideDotted && (
          <span className="text-[260px] sm:text-[360px] font-black text-slate-100 select-none pointer-events-none font-heading leading-none">
            {currentDisplayLetter}
          </span>
        )}

        {/* Checkpoint bubbles */}
        {allGuidePoints.map((pt) => {
          const isTouched = !!touchedPoints[pt.uniqueId];
          return (
            <div
              key={pt.uniqueId}
              style={{
                left: `${pt.x}%`,
                top: `${pt.y}%`,
                transform: 'translate(-50%, -50%)'
              }}
              className={`absolute pointer-events-none z-10 w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center font-black text-xs sm:text-sm transition-all duration-300 shadow-md ${
                isTouched
                  ? 'bg-[#00B894] text-white ring-4 ring-[#55EFC4] scale-110'
                  : 'bg-[#FDCB6E] text-[#6d4c06] ring-3 ring-white animate-pulse'
              }`}
            >
              {isTouched ? '✓' : pt.order}
            </div>
          );
        })}

        {/* Interactive Drawing Canvas */}
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="absolute inset-0 w-full h-full cursor-crosshair touch-none z-20"
        />

        {/* Progress Pill inside canvas */}
        <div className="absolute top-3 left-3 z-30 flex items-center gap-2 bg-white/90 backdrop-blur-sm px-3.5 py-1.5 rounded-full border-2 border-[#74B9FF] shadow-sm">
          <Sparkles className="w-4 h-4 text-[#FDCB6E] fill-[#FDCB6E]" />
          <span className="text-xs font-black text-[#0984E3]">
            İlerleme: %{progressPercent}
          </span>
          <div className="w-16 h-2 bg-[#E0F2FE] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#74B9FF] to-[#00B894] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Bottom Right Floating Pencil Button */}
        <div className="absolute bottom-4 right-4 z-30 w-12 h-12 sm:w-14 sm:h-14 bg-[#0984E3] rounded-full flex items-center justify-center text-white text-2xl shadow-lg border-2 border-white pointer-events-none">
          ✏️
        </div>
      </div>

      {/* Instructional Tagline */}
      <p className="mt-3 font-black text-sm sm:text-base text-[#0984E3] flex items-center gap-1.5">
        <span>👆</span> Parmağınla kılavuz çizgilerini takip ederek tamamla!
      </p>

      {/* Drawing Controls Bar */}
      <div className="w-full flex flex-wrap items-center justify-between gap-3 pt-3 border-t-2 border-[#74B9FF]/40 mt-3">
        {/* Colors */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-black text-[#0984E3]">Renk:</span>
          {PEN_COLORS.map((color) => {
            const isSelected = selectedColor === color.value;
            return (
              <button
                key={color.id}
                onClick={() => {
                  SoundFX.click();
                  setSelectedColor(color.value);
                }}
                className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full ${color.bg} border-2 transition-transform active:scale-90 flex items-center justify-center text-white text-xs ${
                  isSelected ? 'border-white ring-3 ring-[#0984E3] scale-110 shadow-md' : 'border-white/80'
                }`}
                title={color.name}
              >
                {isSelected && '✓'}
              </button>
            );
          })}
        </div>

        {/* Actions: Guide toggles, clear, next */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowGuideDotted(!showGuideDotted)}
            className="p-2 rounded-xl bg-white hover:bg-slate-100 text-[#0984E3] border-2 border-[#74B9FF] transition-transform active:scale-95"
            title={showGuideDotted ? 'Kılavuz Harfi Gizle' : 'Kılavuz Harfi Göster'}
          >
            {showGuideDotted ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
          </button>

          <button
            onClick={handleClear}
            className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-[#D63031] border-2 border-[#FAB1A0] font-black text-xs sm:text-sm flex items-center gap-1.5 transition-transform active:scale-95 shadow-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Temizle</span>
          </button>

          <button
            onClick={() => {
              SoundFX.click();
              onNextStep();
            }}
            className="px-4 py-2 rounded-2xl bg-[#00B894] hover:bg-[#00a383] text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md transition-transform active:scale-95 border-2 border-white"
          >
            <span>2. Adım: Söyleyelim</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
