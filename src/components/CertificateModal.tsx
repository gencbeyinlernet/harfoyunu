import React, { useState, useRef } from 'react';
import { Award, X, Printer, Sparkles, Star, Trophy, CheckCircle } from 'lucide-react';
import { UserStats } from '../types';
import { SoundFX } from '../utils/audio';

interface CertificateModalProps {
  stats: UserStats;
  onClose: () => void;
  onUpdateName: (name: string) => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({
  stats,
  onClose,
  onUpdateName
}) => {
  const [name, setName] = useState(stats.playerName || 'Sevgili Öğrenci');
  const certificateRef = useRef<HTMLDivElement | null>(null);

  const handlePrint = () => {
    SoundFX.star();
    window.print();
  };

  const handleSaveName = (newName: string) => {
    setName(newName);
    onUpdateName(newName);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/60 backdrop-blur-sm animate-fade-in overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-white rounded-[36px] border-4 border-[#FF7675] shadow-2xl p-4 sm:p-8 space-y-6 my-auto">
        {/* Close Button */}
        <button
          onClick={() => {
            SoundFX.click();
            onClose();
          }}
          className="absolute top-4 right-4 p-2 rounded-2xl bg-[#FFF9E6] hover:bg-[#FFEAA7] text-[#D63031] border-2 border-[#FAB1A0] transition-transform active:scale-90 shadow-sm"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Certificate Printable Canvas Box (Vibrant Palette Design) */}
        <div
          ref={certificateRef}
          className="relative bg-[#FFF9E6] border-8 border-double border-[#FDCB6E] rounded-3xl p-6 sm:p-10 text-center space-y-5 overflow-hidden shadow-inner"
        >
          {/* Decorative Corner Stars */}
          <div className="absolute top-3 left-3 text-2xl">🌟</div>
          <div className="absolute top-3 right-3 text-2xl">🌟</div>
          <div className="absolute bottom-3 left-3 text-2xl">🌟</div>
          <div className="absolute bottom-3 right-3 text-2xl">🌟</div>

          {/* Certificate Badge */}
          <div className="flex justify-center">
            <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-3xl bg-[#FDCB6E] border-4 border-white shadow-xl flex items-center justify-center text-4xl sm:text-5xl animate-bounce">
              🏆
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-4xl font-black text-[#D63031] font-heading tracking-wide uppercase">
              Başarı Belgesi
            </h1>
            <p className="text-xs sm:text-sm font-black text-[#E17055] uppercase tracking-widest">
              Türkçe Harf Maceraları ve Okuma-Yazma Eğitimi
            </p>
          </div>

          {/* Student Name */}
          <div className="py-2 border-b-3 border-[#FAB1A0] max-w-md mx-auto">
            <input
              type="text"
              value={name}
              onChange={(e) => handleSaveName(e.target.value)}
              className="w-full text-center text-xl sm:text-3xl font-black text-[#2D3436] bg-transparent border-none focus:outline-none font-heading underline decoration-[#FF7675] decoration-wavy"
              placeholder="Öğrencinin Adı"
            />
            <span className="text-[11px] text-[#D63031] font-bold block mt-1">
              (İsmini değiştirmek için üzerine tıkla)
            </span>
          </div>

          {/* Description */}
          <p className="text-xs sm:text-base text-[#2D3436] font-bold max-w-lg mx-auto leading-relaxed">
            Türkçe alfabesindeki harfleri çizerek yazmayı, seslendirerek telaffuz etmeyi ve kelime oyunlarıyla okumayı üstün bir gayretle öğrendiği için bu belgeyi almaya hak kazanmıştır.
          </p>

          {/* Stats Badges */}
          <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto pt-2">
            <div className="bg-white rounded-2xl p-3 border-3 border-[#FDCB6E] shadow-sm flex items-center justify-center gap-2.5">
              <Star className="w-6 h-6 text-[#FDCB6E] fill-[#FDCB6E]" />
              <div className="text-left">
                <div className="text-base font-black text-[#2D3436]">{stats.totalStars} Yıldız</div>
                <div className="text-[10px] font-bold text-[#E17055] uppercase">Kazanılan</div>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-3 border-3 border-[#55EFC4] shadow-sm flex items-center justify-center gap-2.5">
              <CheckCircle className="w-6 h-6 text-[#00B894]" />
              <div className="text-left">
                <div className="text-base font-black text-[#00624f]">{stats.completedLettersCount} / 29 Harf</div>
                <div className="text-[10px] font-bold text-[#00B894] uppercase">Tamamlandı</div>
              </div>
            </div>
          </div>

          {/* Date & Signature */}
          <div className="flex items-center justify-between pt-6 border-t-2 border-[#FAB1A0]/60 text-xs font-black text-[#2D3436]">
            <div>
              <span>Tarih: </span>
              <span className="font-bold">{new Date().toLocaleDateString('tr-TR')}</span>
            </div>
            <div className="text-right">
              <div className="font-heading text-[#D63031] text-sm">Harfcan & Öğretmen</div>
              <div className="text-[10px] text-[#E17055]">Eğitim Koordinatörü</div>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="flex items-center justify-end gap-3">
          <button
            onClick={handlePrint}
            className="px-6 py-3 rounded-2xl bg-[#00B894] hover:bg-[#00a383] text-white font-black text-sm shadow-md flex items-center gap-2 transition-transform active:scale-95 border-2 border-white"
          >
            <Printer className="w-4 h-4" />
            <span>Yazdır / PDF Olarak Kaydet</span>
          </button>
        </div>
      </div>
    </div>
  );
};
