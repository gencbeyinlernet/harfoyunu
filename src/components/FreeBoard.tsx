import React, { useRef, useState, useEffect } from 'react';
import {
  RotateCcw,
  Download,
  Eraser,
  Sparkles,
  ArrowLeft
} from 'lucide-react';
import { SoundFX } from '../utils/audio';

interface FreeBoardProps {
  onBack: () => void;
}

const CHALK_COLORS = [
  { id: 'white', name: 'Beyaz', color: '#FFFFFF' },
  { id: 'yellow', name: 'Sarı', color: '#FDCB6E' },
  { id: 'pink', name: 'Pembe', color: '#FF7675' },
  { id: 'cyan', name: 'Mavi', color: '#74B9FF' },
  { id: 'lime', name: 'Yeşil', color: '#55EFC4' },
  { id: 'orange', name: 'Turuncu', color: '#FAB1A0' },
];

const STICKERS = ['🌟', '🍎', '🚗', '🐱', '🚀', '🎈', '🐻', '👑', '🌈', '🍦'];

export const FreeBoard: React.FC<FreeBoardProps> = ({ onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [selectedColor, setSelectedColor] = useState('#FFFFFF');
  const [isEraser, setIsEraser] = useState(false);
  const [brushSize, setBrushSize] = useState(14);
  const [selectedSticker, setSelectedSticker] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Fill with rich chalkboard green
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#1e392a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  }, []);

  const handleClear = () => {
    SoundFX.click();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#1e392a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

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

  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    const { x, y } = getCoordinates(e);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (selectedSticker) {
      SoundFX.pop();
      ctx.font = '42px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(selectedSticker, x, y);
      return;
    }

    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = brushSize;

    if (isEraser) {
      ctx.strokeStyle = '#1e392a';
      ctx.lineWidth = brushSize * 2.5;
    } else {
      ctx.strokeStyle = selectedColor;
    }
  };

  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || selectedSticker) return;
    e.preventDefault();
    const { x, y } = getCoordinates(e);

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.beginPath();
  };

  const handleDownload = () => {
    SoundFX.star();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'harf-cizimim.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <div className="bg-white rounded-[36px] border-4 border-[#55EFC4] p-4 sm:p-6 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-slate-100 pb-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              SoundFX.click();
              onBack();
            }}
            className="p-2.5 rounded-2xl bg-[#FFF9E6] hover:bg-[#FFEAA7] text-[#2D3436] border-2 border-[#FAB1A0] transition-transform active:scale-95 shadow-sm"
            title="Geri Dön"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="text-lg sm:text-2xl font-black text-[#2D3436] font-heading flex items-center gap-2">
              <span>🎨</span> Serbest Çizim ve Yazı Tahtası
            </h2>
            <p className="text-xs sm:text-sm text-[#00624f] font-bold">
              İstediğin harfi veya resmi tebeşirle çiz, çıkartmalar yapıştır!
            </p>
          </div>
        </div>

        {/* Download & Clear */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleDownload}
            className="px-4 py-2 rounded-2xl bg-[#00B894] hover:bg-[#00a383] text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md border-2 border-white transition-transform active:scale-95"
          >
            <Download className="w-4 h-4" />
            <span>Kaydet</span>
          </button>
          <button
            onClick={handleClear}
            className="px-4 py-2 rounded-2xl bg-[#FF7675] hover:bg-[#e65f5e] text-white border-2 border-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md transition-transform active:scale-95"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Sil</span>
          </button>
        </div>
      </div>

      {/* Main Blackboard Canvas */}
      <div className="relative w-full aspect-[4/3] sm:aspect-[16/9] max-h-[440px] rounded-3xl overflow-hidden border-8 border-[#6d4c06] shadow-2xl bg-[#1e392a]">
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="w-full h-full cursor-crosshair touch-none"
        />

        {selectedSticker && (
          <div className="absolute top-3 left-3 bg-white/95 px-4 py-1.5 rounded-full text-xs font-black text-[#D63031] border-2 border-[#FAB1A0] shadow-md flex items-center gap-2">
            <span>Damga: {selectedSticker}</span>
            <button
              onClick={() => setSelectedSticker(null)}
              className="text-[#D63031] hover:underline ml-1"
            >
              ✕ Kapat
            </button>
          </div>
        )}
      </div>

      {/* Toolbar: Chalks, Stickers, Eraser */}
      <div className="space-y-3 pt-1">
        {/* Colors & Eraser */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-[#2D3436]">Tebeşir:</span>
            {CHALK_COLORS.map((c) => {
              const isSelected = !isEraser && !selectedSticker && selectedColor === c.color;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    SoundFX.click();
                    setIsEraser(false);
                    setSelectedSticker(null);
                    setSelectedColor(c.color);
                  }}
                  style={{ backgroundColor: c.color }}
                  className={`w-8 h-8 rounded-full border-2 transition-transform active:scale-90 flex items-center justify-center text-xs font-black text-slate-900 ${
                    isSelected ? 'border-white ring-3 ring-[#00B894] scale-110 shadow-md' : 'border-slate-300'
                  }`}
                  title={c.name}
                >
                  {isSelected && '✓'}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => {
              SoundFX.click();
              setSelectedSticker(null);
              setIsEraser(!isEraser);
            }}
            className={`px-4 py-2 rounded-2xl border-3 font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all shadow-sm ${
              isEraser
                ? 'bg-[#FF7675] text-white border-[#D63031]'
                : 'bg-[#FFF9E6] hover:bg-[#FFEAA7] text-[#2D3436] border-[#FAB1A0]'
            }`}
          >
            <Eraser className="w-4 h-4" />
            <span>Silgi</span>
          </button>
        </div>

        {/* Stickers / Stamp Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 bg-[#FFF9E6] p-2.5 rounded-2xl border-2 border-[#FAB1A0]">
          <span className="text-xs font-black text-[#D63031] uppercase whitespace-nowrap mr-1">
            Çıkartmalar:
          </span>
          {STICKERS.map((stk, idx) => {
            const isSelected = selectedSticker === stk;
            return (
              <button
                key={idx}
                onClick={() => {
                  SoundFX.click();
                  setIsEraser(false);
                  setSelectedSticker(isSelected ? null : stk);
                }}
                className={`p-2 rounded-2xl text-2xl transition-transform hover:scale-110 active:scale-90 ${
                  isSelected ? 'bg-[#FDCB6E] ring-3 ring-[#D63031] scale-110' : 'hover:bg-[#FFEAA7]'
                }`}
                title="Tahtaya yapıştır"
              >
                {stk}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
