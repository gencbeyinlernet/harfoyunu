import { TurkishLetter } from '../types';

export const TURKISH_LETTERS: TurkishLetter[] = [
  {
    id: 'A',
    letter: 'A',
    uppercase: 'A',
    lowercase: 'a',
    isVowel: true,
    mebGroup: 'meb1',
    mebGroupName: '1. Grup (ANETİL)',
    soundName: 'Aaa',
    color: '#EF4444',
    bgGradient: 'from-rose-500 to-red-600',
    funFact: 'Alfabemizin ilk harfidir ve en çok kullandığımız sesli harftir!',
    rhyme: 'A a a, Araba yola çıktı baksana!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan sola aşağı çizgi çek',
        points: [{ x: 50, y: 15, order: 1 }, { x: 35, y: 50, order: 2 }, { x: 20, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Yukarıdan sağa aşağı çizgi çek',
        points: [{ x: 50, y: 15, order: 1 }, { x: 65, y: 50, order: 2 }, { x: 80, y: 85, order: 3 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Ortadaki köprüyü soldan sağa birleştir',
        points: [{ x: 32, y: 58, order: 1 }, { x: 50, y: 58, order: 2 }, { x: 68, y: 58, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Yuvarlak bir göbüş çiz',
        points: [{ x: 65, y: 45, order: 1 }, { x: 45, y: 40, order: 2 }, { x: 30, y: 60, order: 3 }, { x: 45, y: 80, order: 4 }, { x: 65, y: 75, order: 5 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağ yanına yukarıdan aşağıya dik bir çizgi indir',
        points: [{ x: 68, y: 40, order: 1 }, { x: 68, y: 60, order: 2 }, { x: 70, y: 85, order: 3 }]
      }
    ],
    exampleWords: [
      { word: 'Araba', meaning: 'Tekerlekli taşıt', emoji: '🚗', highlightIndices: [0, 2, 4] },
      { word: 'Arı', meaning: 'Bal yapan çalışkan böcek', emoji: '🐝', highlightIndices: [0] },
      { word: 'Ayı', meaning: 'Sevimli orman hayvanı', emoji: '🐻', highlightIndices: [0] },
      { word: 'Armut', meaning: 'Sulu ve tatlı meyve', emoji: '🍐', highlightIndices: [0] },
      { word: 'Ayakkabı', meaning: 'Ayağımıza giydiğimiz giysi', emoji: '👟', highlightIndices: [0, 2] }
    ]
  },
  {
    id: 'B',
    letter: 'B',
    uppercase: 'B',
    lowercase: 'b',
    isVowel: false,
    mebGroup: 'meb4',
    mebGroupName: '4. Grup (ÇBGCS)',
    soundName: 'Bı - Be',
    color: '#3B82F6',
    bgGradient: 'from-blue-500 to-indigo-600',
    funFact: 'B harfinin iki tane kocaman göbeği vardır!',
    rhyme: 'B b b, Balık yüzer gölde cumburlop!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı düz bir çizgi çek',
        points: [{ x: 25, y: 15, order: 1 }, { x: 25, y: 50, order: 2 }, { x: 25, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstteki küçük göbeği çiz',
        points: [{ x: 25, y: 15, order: 1 }, { x: 60, y: 22, order: 2 }, { x: 60, y: 45, order: 3 }, { x: 25, y: 50, order: 4 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Alttaki büyük göbeği çiz',
        points: [{ x: 25, y: 50, order: 1 }, { x: 70, y: 60, order: 2 }, { x: 70, y: 80, order: 3 }, { x: 25, y: 85, order: 4 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı uzun çizgi çek',
        points: [{ x: 30, y: 15, order: 1 }, { x: 30, y: 50, order: 2 }, { x: 30, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağına yuvarlak göbüş ekle',
        points: [{ x: 30, y: 50, order: 1 }, { x: 65, y: 50, order: 2 }, { x: 70, y: 70, order: 3 }, { x: 45, y: 85, order: 4 }, { x: 30, y: 80, order: 5 }]
      }
    ],
    exampleWords: [
      { word: 'Balık', meaning: 'Suda yüzen sevimli canlı', emoji: '🐟', highlightIndices: [0] },
      { word: 'Balon', meaning: 'Gökyüzüne uçan renkli küre', emoji: '🎈', highlightIndices: [0] },
      { word: 'Bebek', meaning: 'Minik sevimli yavru', emoji: '👶', highlightIndices: [0, 2] },
      { word: 'Bisiklet', meaning: 'İki tekerlekli eğlence aracı', emoji: '🚲', highlightIndices: [0] }
    ]
  },
  {
    id: 'C',
    letter: 'C',
    uppercase: 'C',
    lowercase: 'c',
    isVowel: false,
    mebGroup: 'meb4',
    mebGroupName: '4. Grup (ÇBGCS)',
    soundName: 'Cı - Ce',
    color: '#10B981',
    bgGradient: 'from-emerald-500 to-teal-600',
    funFact: 'C harfi gökyüzündeki hilal aya çok benzer!',
    rhyme: 'C c c, Civciv öter cik cik cik!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Sağ üstten başla, sola doğru kavisli yarım daire çiz',
        points: [{ x: 75, y: 25, order: 1 }, { x: 45, y: 15, order: 2 }, { x: 25, y: 50, order: 3 }, { x: 45, y: 85, order: 4 }, { x: 75, y: 75, order: 5 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Küçük yarım daire çiz',
        points: [{ x: 70, y: 48, order: 1 }, { x: 45, y: 40, order: 2 }, { x: 30, y: 62, order: 3 }, { x: 45, y: 85, order: 4 }, { x: 70, y: 78, order: 5 }]
      }
    ],
    exampleWords: [
      { word: 'Civciv', meaning: 'Sarı renkli minik kuş', emoji: '🐥', highlightIndices: [0, 3] },
      { word: 'Ceviz', meaning: 'Beynimize faydalı lezzetli yemiş', emoji: '🥜', highlightIndices: [0] },
      { word: 'Cami', meaning: 'İbadethane', emoji: '🕌', highlightIndices: [0] },
      { word: 'Cetvel', meaning: 'Düz çizgi çizme aracı', emoji: '📏', highlightIndices: [0] }
    ]
  },
  {
    id: 'Ç',
    letter: 'Ç',
    uppercase: 'Ç',
    lowercase: 'ç',
    isVowel: false,
    mebGroup: 'meb4',
    mebGroupName: '4. Grup (ÇBGCS)',
    soundName: 'Çı - Çe',
    color: '#8B5CF6',
    bgGradient: 'from-purple-500 to-violet-600',
    funFact: 'Ç harfi, C harfinin altına minik bir kanca veya nokta takmış halidir!',
    rhyme: 'Ç ç ç, Çilek ye tatlı tatlı!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Önce büyük bir C harfi çiz',
        points: [{ x: 75, y: 20, order: 1 }, { x: 45, y: 12, order: 2 }, { x: 25, y: 45, order: 3 }, { x: 45, y: 78, order: 4 }, { x: 75, y: 70, order: 5 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Altına minik bir çizgi veya kanca koy',
        points: [{ x: 50, y: 82, order: 1 }, { x: 50, y: 95, order: 2 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Küçük c harfi çiz',
        points: [{ x: 70, y: 45, order: 1 }, { x: 45, y: 38, order: 2 }, { x: 30, y: 58, order: 3 }, { x: 45, y: 78, order: 4 }, { x: 70, y: 72, order: 5 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Altına minik kanca koy',
        points: [{ x: 50, y: 82, order: 1 }, { x: 50, y: 95, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'Çilek', meaning: 'Kırmızı, mis kokulu meyve', emoji: '🍓', highlightIndices: [0] },
      { word: 'Çiçek', meaning: 'Mis kokulu bahar süsü', emoji: '🌸', highlightIndices: [0, 2] },
      { word: 'Çanta', meaning: 'Okul eşyalarımızı koyduğumuz eşya', emoji: '🎒', highlightIndices: [0] },
      { word: 'Çorap', meaning: 'Ayağımızı ısıtan giysi', emoji: '🧦', highlightIndices: [0] }
    ]
  },
  {
    id: 'D',
    letter: 'D',
    uppercase: 'D',
    lowercase: 'd',
    isVowel: false,
    mebGroup: 'meb3',
    mebGroupName: '3. Grup (ÜSÖYDZ)',
    soundName: 'Dı - De',
    color: '#EC4899',
    bgGradient: 'from-pink-500 to-rose-600',
    funFact: 'D harfi arkasına dönmüş kocaman bir yelkenliye benzer!',
    rhyme: 'D d d, Dondurma ye serinle!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı düz bir çizgi çek',
        points: [{ x: 30, y: 15, order: 1 }, { x: 30, y: 50, order: 2 }, { x: 30, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Yukarıdan aşağıya kocaman bir yay çiz',
        points: [{ x: 30, y: 15, order: 1 }, { x: 75, y: 30, order: 2 }, { x: 75, y: 70, order: 3 }, { x: 30, y: 85, order: 4 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Önce soluna yuvarlak bir göbek yap',
        points: [{ x: 65, y: 50, order: 1 }, { x: 45, y: 40, order: 2 }, { x: 30, y: 60, order: 3 }, { x: 45, y: 80, order: 4 }, { x: 65, y: 75, order: 5 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağına yukarıdan aşağıya uzun bir direk indir',
        points: [{ x: 68, y: 15, order: 1 }, { x: 68, y: 50, order: 2 }, { x: 68, y: 85, order: 3 }]
      }
    ],
    exampleWords: [
      { word: 'Dondurma', meaning: 'Yazın en sevilen tatlısı', emoji: '🍦', highlightIndices: [0, 3] },
      { word: 'Dedektif', meaning: 'İz süren meraklı araştırmacı', emoji: '🕵️', highlightIndices: [0, 2] },
      { word: 'Dünya', meaning: 'Üzerinde yaşadığımız mavi gezegen', emoji: '🌍', highlightIndices: [0] },
      { word: 'Davul', meaning: 'Tokmakla çalınan çalgı', emoji: '🥁', highlightIndices: [0] }
    ]
  },
  {
    id: 'E',
    letter: 'E',
    uppercase: 'E',
    lowercase: 'e',
    isVowel: true,
    mebGroup: 'meb1',
    mebGroupName: '1. Grup (ANETİL)',
    soundName: 'Eee',
    color: '#F59E0B',
    bgGradient: 'from-amber-500 to-orange-600',
    funFact: 'E harfi üç kollu bir merdivene benzer!',
    rhyme: 'E e e, Elma düştü sepete!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı dik çizgi indir',
        points: [{ x: 28, y: 15, order: 1 }, { x: 28, y: 50, order: 2 }, { x: 28, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstteki çizgiyi soldan sağa çek',
        points: [{ x: 28, y: 15, order: 1 }, { x: 55, y: 15, order: 2 }, { x: 75, y: 15, order: 3 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Ortadaki kısa çizgiyi çek',
        points: [{ x: 28, y: 50, order: 1 }, { x: 45, y: 50, order: 2 }, { x: 65, y: 50, order: 3 }]
      },
      {
        strokeIndex: 4,
        instruction: 'Alttaki çizgiyi soldan sağa çek',
        points: [{ x: 28, y: 85, order: 1 }, { x: 55, y: 85, order: 2 }, { x: 75, y: 85, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Ortadan sağa çizgi çek, yukarıdan dönüp yarım daire yap',
        points: [{ x: 30, y: 60, order: 1 }, { x: 70, y: 60, order: 2 }, { x: 65, y: 40, order: 3 }, { x: 40, y: 40, order: 4 }, { x: 28, y: 60, order: 5 }, { x: 45, y: 82, order: 6 }, { x: 70, y: 80, order: 7 }]
      }
    ],
    exampleWords: [
      { word: 'Elma', meaning: 'Kıtır kıtır lezzetli meyve', emoji: '🍎', highlightIndices: [0] },
      { word: 'Ev', meaning: 'Sıcak ve huzurlu yuvamız', emoji: '🏠', highlightIndices: [0] },
      { word: 'Eldiven', meaning: 'Ellerimizi soğuktan koruyan giysi', emoji: '🧤', highlightIndices: [0, 4] },
      { word: 'Ekmek', meaning: 'Sofralarımızın baş tacı', emoji: '🍞', highlightIndices: [0, 3] }
    ]
  },
  {
    id: 'F',
    letter: 'F',
    uppercase: 'F',
    lowercase: 'f',
    isVowel: false,
    mebGroup: 'meb5',
    mebGroupName: '5. Grup (PHVĞFJ)',
    soundName: 'Fı - Fe',
    color: '#06B6D4',
    bgGradient: 'from-cyan-500 to-blue-600',
    funFact: 'F harfi rüzgar estirir gibi fısıldar: fffff!',
    rhyme: 'F f f, Fil kocaman hortumlu!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı düz çizgi çek',
        points: [{ x: 28, y: 15, order: 1 }, { x: 28, y: 50, order: 2 }, { x: 28, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'En üst çizgiyi sağa uzat',
        points: [{ x: 28, y: 15, order: 1 }, { x: 55, y: 15, order: 2 }, { x: 75, y: 15, order: 3 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Ortadaki kısa çizgiyi sağa uzat',
        points: [{ x: 28, y: 50, order: 1 }, { x: 45, y: 50, order: 2 }, { x: 65, y: 50, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Baston gibi yukarıdan kıvırıp aşağı indir',
        points: [{ x: 60, y: 20, order: 1 }, { x: 45, y: 15, order: 2 }, { x: 38, y: 30, order: 3 }, { x: 38, y: 85, order: 4 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Ortasına yatay bir kuşak çiz',
        points: [{ x: 25, y: 48, order: 1 }, { x: 55, y: 48, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'Fil', meaning: 'Hortumlu dev sevimli hayvan', emoji: '🐘', highlightIndices: [0] },
      { word: 'Fındık', meaning: 'Enerji dolu çıtır çerez', emoji: '🌰', highlightIndices: [0] },
      { word: 'Fırça', meaning: 'Resim boyama aracı', emoji: '🖌️', highlightIndices: [0] },
      { word: 'Fener', meaning: 'Karanlıkta yol gösteren ışık', emoji: '🔦', highlightIndices: [0] }
    ]
  },
  {
    id: 'G',
    letter: 'G',
    uppercase: 'G',
    lowercase: 'g',
    isVowel: false,
    mebGroup: 'meb4',
    mebGroupName: '4. Grup (ÇBGCS)',
    soundName: 'Gı - Ge',
    color: '#14B8A6',
    bgGradient: 'from-teal-500 to-emerald-600',
    funFact: 'G harfi C harfinin içine küçük bir masa kurmuş halidir!',
    rhyme: 'G g g, Gemi yüzer dalgalarda!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Büyük bir kavis çiz',
        points: [{ x: 75, y: 25, order: 1 }, { x: 45, y: 15, order: 2 }, { x: 25, y: 50, order: 3 }, { x: 45, y: 85, order: 4 }, { x: 75, y: 70, order: 5 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağ alttan içeriye ve aşağıya doğru çizgi çek',
        points: [{ x: 75, y: 70, order: 1 }, { x: 75, y: 55, order: 2 }, { x: 55, y: 55, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Yuvarlak bir daire çiz',
        points: [{ x: 65, y: 40, order: 1 }, { x: 45, y: 35, order: 2 }, { x: 30, y: 50, order: 3 }, { x: 45, y: 65, order: 4 }, { x: 65, y: 60, order: 5 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Aşağıya kanca gibi kıvırarak indir',
        points: [{ x: 65, y: 40, order: 1 }, { x: 65, y: 75, order: 2 }, { x: 50, y: 92, order: 3 }, { x: 35, y: 85, order: 4 }]
      }
    ],
    exampleWords: [
      { word: 'Gemi', meaning: 'Denizlerde yol alan büyük taşıt', emoji: '🚢', highlightIndices: [0] },
      { word: 'Gözlük', meaning: 'Gözlerimize taktığımız araç', emoji: '👓', highlightIndices: [0] },
      { word: 'Güneş', meaning: 'Dünyamızı ısıtan sıcacık yıldız', emoji: '☀️', highlightIndices: [0] },
      { word: 'Gitar', meaning: 'Telli ve neşeli müzik aleti', emoji: '🎸', highlightIndices: [0] }
    ]
  },
  {
    id: 'Ğ',
    letter: 'Ğ',
    uppercase: 'Ğ',
    lowercase: 'ğ',
    isVowel: false,
    mebGroup: 'meb5',
    mebGroupName: '5. Grup (PHVĞFJ)',
    soundName: 'Yumuşak Ge',
    color: '#84CC16',
    bgGradient: 'from-lime-500 to-green-600',
    funFact: 'Yumuşak Ğ ile başlayan hiçbir Türkçe kelime yoktur, ama kelimelerin içinde çok bulunur!',
    rhyme: 'Ğ ğ ğ, Ağaçta kuşlar cıvıldar!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'G harfini çiz',
        points: [{ x: 75, y: 28, order: 1 }, { x: 45, y: 20, order: 2 }, { x: 25, y: 52, order: 3 }, { x: 45, y: 85, order: 4 }, { x: 75, y: 72, order: 5 }, { x: 75, y: 55, order: 6 }, { x: 55, y: 55, order: 7 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstüne minik bir şapka koy',
        points: [{ x: 35, y: 12, order: 1 }, { x: 50, y: 18, order: 2 }, { x: 65, y: 12, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Küçük g harfini çiz',
        points: [{ x: 65, y: 40, order: 1 }, { x: 45, y: 35, order: 2 }, { x: 30, y: 50, order: 3 }, { x: 45, y: 65, order: 4 }, { x: 65, y: 60, order: 5 }, { x: 65, y: 80, order: 6 }, { x: 40, y: 92, order: 7 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstüne minik bir şapka koy',
        points: [{ x: 40, y: 25, order: 1 }, { x: 50, y: 30, order: 2 }, { x: 60, y: 25, order: 3 }]
      }
    ],
    exampleWords: [
      { word: 'Ağaç', meaning: 'Yeşil yapraklı canlı', emoji: '🌳', highlightIndices: [1] },
      { word: 'Dağ', meaning: 'Yüksek ve görkemli tepe', emoji: '⛰️', highlightIndices: [2] },
      { word: 'Yağmur', meaning: 'Bulutlardan yağan bereketli damlalar', emoji: '🌧️', highlightIndices: [1] },
      { word: 'Kurbağa', meaning: 'Vırak vırak zıplayan sevimli hayvan', emoji: '🐸', highlightIndices: [4] }
    ]
  },
  {
    id: 'H',
    letter: 'H',
    uppercase: 'H',
    lowercase: 'h',
    isVowel: false,
    mebGroup: 'meb5',
    mebGroupName: '5. Grup (PHVĞFJ)',
    soundName: 'Hı - He',
    color: '#6366F1',
    bgGradient: 'from-indigo-500 to-purple-600',
    funFact: 'H harfi iki direk arasına kurulmuş bir hamak gibidir!',
    rhyme: 'H h h, Havuç yer tavşan kıtır kıtır!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Soldaki direği yukarıdan aşağı çiz',
        points: [{ x: 28, y: 15, order: 1 }, { x: 28, y: 50, order: 2 }, { x: 28, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağdaki direği yukarıdan aşağı çiz',
        points: [{ x: 72, y: 15, order: 1 }, { x: 72, y: 50, order: 2 }, { x: 72, y: 85, order: 3 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Ortadaki köprüyü soldan sağa bağla',
        points: [{ x: 28, y: 50, order: 1 }, { x: 50, y: 50, order: 2 }, { x: 72, y: 50, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı uzun direk çiz',
        points: [{ x: 30, y: 15, order: 1 }, { x: 30, y: 50, order: 2 }, { x: 30, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Ortadan sağa bir tümsek kıvırıp aşağı indir',
        points: [{ x: 30, y: 52, order: 1 }, { x: 55, y: 40, order: 2 }, { x: 70, y: 55, order: 3 }, { x: 70, y: 85, order: 4 }]
      }
    ],
    exampleWords: [
      { word: 'Havuç', meaning: 'Tavşanların çok sevdiği turuncu sebze', emoji: '🥕', highlightIndices: [0] },
      { word: 'Helikopter', meaning: 'Pervaneli uçan araç', emoji: '🚁', highlightIndices: [0] },
      { word: 'Hediye', meaning: 'Sevdiklerimize verdiğimiz sürpriz', emoji: '🎁', highlightIndices: [0] },
      { word: 'Horoz', meaning: 'Sabahları ü ürü üü diye öten kuş', emoji: '🐓', highlightIndices: [0] }
    ]
  },
  {
    id: 'I',
    letter: 'I',
    uppercase: 'I',
    lowercase: 'ı',
    isVowel: true,
    mebGroup: 'meb2',
    mebGroupName: '2. Grup (OKURIM)',
    soundName: 'Iıı',
    color: '#D97706',
    bgGradient: 'from-amber-600 to-yellow-600',
    funFact: 'I harfi tek ve dümdüz bir çizgidir, noktasızdır!',
    rhyme: 'I ı ı, Ispanak güç verir bize!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı dümdüz bir çizgi çek',
        points: [{ x: 50, y: 15, order: 1 }, { x: 50, y: 50, order: 2 }, { x: 50, y: 85, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Ortadan aşağıya kısa düz bir çizgi çek',
        points: [{ x: 50, y: 40, order: 1 }, { x: 50, y: 62, order: 2 }, { x: 50, y: 85, order: 3 }]
      }
    ],
    exampleWords: [
      { word: 'Ispanak', meaning: 'Temel Reis gibi güç veren yeşil sebze', emoji: '🥬', highlightIndices: [0] },
      { word: 'Işık', meaning: 'Etrafı aydınlatan parlaklık', emoji: '💡', highlightIndices: [0, 2] },
      { word: 'Irmak', meaning: 'Coşkuyla akan su', emoji: '🌊', highlightIndices: [0] },
      { word: 'Izgara', meaning: 'Lezzetli yemek pişirilen ocak', emoji: '🍢', highlightIndices: [0] }
    ]
  },
  {
    id: 'İ',
    letter: 'İ',
    uppercase: 'İ',
    lowercase: 'i',
    isVowel: true,
    mebGroup: 'meb1',
    mebGroupName: '1. Grup (ANETİL)',
    soundName: 'İii',
    color: '#3B82F6',
    bgGradient: 'from-sky-500 to-blue-600',
    funFact: 'İ harfinin başında minik bir yıldız gibi parlayan noktası vardır!',
    rhyme: 'İ i i, İncir tatlı mı tatlı!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı düz çizgi çek',
        points: [{ x: 50, y: 25, order: 1 }, { x: 50, y: 55, order: 2 }, { x: 50, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstüne noktasını koy',
        points: [{ x: 50, y: 12, order: 1 }, { x: 50, y: 15, order: 2 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Ortadan aşağı dik çizgi indir',
        points: [{ x: 50, y: 40, order: 1 }, { x: 50, y: 62, order: 2 }, { x: 50, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstüne noktasını koy',
        points: [{ x: 50, y: 25, order: 1 }, { x: 50, y: 28, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'İncir', meaning: 'Tatlı ve lezzetli meyve', emoji: '🫐', highlightIndices: [0, 3] },
      { word: 'İnek', meaning: 'Bize süt veren sevimli hayvan', emoji: '🐄', highlightIndices: [0] },
      { word: 'İğne', meaning: 'Dikiş dikmeye yarayan alet', emoji: '🪡', highlightIndices: [0] },
      { word: 'İpek', meaning: 'Yumuşacık ve parlak kumaş', emoji: '🧣', highlightIndices: [0] }
    ]
  },
  {
    id: 'J',
    letter: 'J',
    uppercase: 'J',
    lowercase: 'j',
    isVowel: false,
    mebGroup: 'meb5',
    mebGroupName: '5. Grup (PHVĞFJ)',
    soundName: 'Jı - Je',
    color: '#A855F7',
    bgGradient: 'from-purple-500 to-fuchsia-600',
    funFact: 'J harfi şemsiyenin kıvrımlı sapına benzer!',
    rhyme: 'J j j, Jandarma korur yolları!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan başla, aşağı inip sola kanca gibi kıvır',
        points: [{ x: 65, y: 15, order: 1 }, { x: 65, y: 60, order: 2 }, { x: 45, y: 85, order: 3 }, { x: 25, y: 70, order: 4 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Ortadan başla, aşağı inip sola kıvır',
        points: [{ x: 60, y: 40, order: 1 }, { x: 60, y: 75, order: 2 }, { x: 45, y: 92, order: 3 }, { x: 25, y: 82, order: 4 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstüne noktasını koy',
        points: [{ x: 60, y: 25, order: 1 }, { x: 60, y: 28, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'Jandarma', meaning: 'Huzurumuzu sağlayan görevliler', emoji: '👮', highlightIndices: [0] },
      { word: 'Jelibon', meaning: 'Rengarenk yumuşak şekerleme', emoji: '🍬', highlightIndices: [0] },
      { word: 'Jeton', meaning: 'Oyun makinelerinde kullanılan para', emoji: '🪙', highlightIndices: [0] },
      { word: 'Jimnastik', meaning: 'Vücudumuzu esneten spor', emoji: '🤸', highlightIndices: [0] }
    ]
  },
  {
    id: 'K',
    letter: 'K',
    uppercase: 'K',
    lowercase: 'k',
    isVowel: false,
    mebGroup: 'meb2',
    mebGroupName: '2. Grup (OKURIM)',
    soundName: 'Kı - Ke',
    color: '#0284C7',
    bgGradient: 'from-sky-600 to-blue-700',
    funFact: 'K harfi kollarını açmış dans eden bir çocuk gibidir!',
    rhyme: 'K k k, Kedi miyavlar sevimli!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı düz çizgi çek',
        points: [{ x: 28, y: 15, order: 1 }, { x: 28, y: 50, order: 2 }, { x: 28, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağ üstten ortaya doğru eğik çizgi çek',
        points: [{ x: 72, y: 15, order: 1 }, { x: 50, y: 35, order: 2 }, { x: 30, y: 50, order: 3 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Ortadan sağ aşağıya doğru eğik çizgi çek',
        points: [{ x: 30, y: 50, order: 1 }, { x: 50, y: 68, order: 2 }, { x: 72, y: 85, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı uzun çizgi çek',
        points: [{ x: 30, y: 15, order: 1 }, { x: 30, y: 50, order: 2 }, { x: 30, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağdan ortaya küçük kol çek',
        points: [{ x: 65, y: 45, order: 1 }, { x: 32, y: 65, order: 2 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Ortadan sağ alta küçük bacak çek',
        points: [{ x: 32, y: 65, order: 1 }, { x: 65, y: 85, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'Kedi', meaning: 'Miyavlayan tüylü sevimli dostumuz', emoji: '🐱', highlightIndices: [0] },
      { word: 'Köpek', meaning: 'Sadık ve neşeli havlayan dostumuz', emoji: '🐶', highlightIndices: [0, 4] },
      { word: 'Kitap', meaning: 'Bize yeni dünyalar açan hazine', emoji: '📖', highlightIndices: [0] },
      { word: 'Kelebek', meaning: 'Rengarenk kanatlı güzel böcek', emoji: '🦋', highlightIndices: [0, 6] }
    ]
  },
  {
    id: 'L',
    letter: 'L',
    uppercase: 'L',
    lowercase: 'l',
    isVowel: false,
    mebGroup: 'meb1',
    mebGroupName: '1. Grup (ANETİL)',
    soundName: 'Lı - Le',
    color: '#E11D48',
    bgGradient: 'from-rose-600 to-red-700',
    funFact: 'L harfi ayağı olan bir çizgi gibidir, sağa doğru adım atar!',
    rhyme: 'L l l, Limon ekşi yüzünü buruşturur!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı düz çizgi çek',
        points: [{ x: 30, y: 15, order: 1 }, { x: 30, y: 50, order: 2 }, { x: 30, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Aşağıdan sağa doğru düz çizgi uzat',
        points: [{ x: 30, y: 85, order: 1 }, { x: 55, y: 85, order: 2 }, { x: 75, y: 85, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı düz çizgi indir ve ucunu hafifçe kıvır',
        points: [{ x: 45, y: 15, order: 1 }, { x: 45, y: 60, order: 2 }, { x: 48, y: 82, order: 3 }, { x: 60, y: 85, order: 4 }]
      }
    ],
    exampleWords: [
      { word: 'Limon', meaning: 'Sarı renkli ekşi meyve', emoji: '🍋', highlightIndices: [0] },
      { word: 'Leylek', meaning: 'Uzun bacaklı göçmen kuş', emoji: '🦩', highlightIndices: [0, 3] },
      { word: 'Lale', meaning: 'Baharın güzel renkli çiçeği', emoji: '🌷', highlightIndices: [0, 2] },
      { word: 'Lokum', meaning: 'Yumuşacık geleneksel tatlımız', emoji: '🍬', highlightIndices: [0] }
    ]
  },
  {
    id: 'M',
    letter: 'M',
    uppercase: 'M',
    lowercase: 'm',
    isVowel: false,
    mebGroup: 'meb2',
    mebGroupName: '2. Grup (OKURIM)',
    soundName: 'Mı - Me',
    color: '#059669',
    bgGradient: 'from-emerald-600 to-teal-700',
    funFact: 'M harfi yan yana duran iki dağ zirvesine benzer!',
    rhyme: 'M m m, Maymun muz sever her zaman!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Soldan yukarı dik çizgi çek',
        points: [{ x: 22, y: 85, order: 1 }, { x: 22, y: 50, order: 2 }, { x: 22, y: 15, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Yukarıdan ortaya aşağı in',
        points: [{ x: 22, y: 15, order: 1 }, { x: 50, y: 65, order: 2 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Ortadan sağ yukarı çık',
        points: [{ x: 50, y: 65, order: 1 }, { x: 78, y: 15, order: 2 }]
      },
      {
        strokeIndex: 4,
        instruction: 'Sağdan aşağı dik çizgi indir',
        points: [{ x: 78, y: 15, order: 1 }, { x: 78, y: 50, order: 2 }, { x: 78, y: 85, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı kısa çizgi çek',
        points: [{ x: 25, y: 40, order: 1 }, { x: 25, y: 85, order: 2 }]
      },
      {
        strokeIndex: 2,
        instruction: 'İlk tepeyi kıvırarak aşağı indir',
        points: [{ x: 25, y: 50, order: 1 }, { x: 45, y: 40, order: 2 }, { x: 50, y: 85, order: 3 }]
      },
      {
        strokeIndex: 3,
        instruction: 'İkinci tepeyi kıvırarak aşağı indir',
        points: [{ x: 50, y: 50, order: 1 }, { x: 70, y: 40, order: 2 }, { x: 75, y: 85, order: 3 }]
      }
    ],
    exampleWords: [
      { word: 'Maymun', meaning: 'Ağaçlarda sallanan muz seven sevimli hayvan', emoji: '🐵', highlightIndices: [0, 3] },
      { word: 'Muz', meaning: 'Sarı renkli tatlı meyve', emoji: '🍌', highlightIndices: [0] },
      { word: 'Masa', meaning: 'Ders çalıştığımız eşya', emoji: '🪵', highlightIndices: [0] },
      { word: 'Mantar', meaning: 'Şapkalı orman bitkisi', emoji: '🍄', highlightIndices: [0] }
    ]
  },
  {
    id: 'N',
    letter: 'N',
    uppercase: 'N',
    lowercase: 'n',
    isVowel: false,
    mebGroup: 'meb1',
    mebGroupName: '1. Grup (ANETİL)',
    soundName: 'Nı - Ne',
    color: '#7C3AED',
    bgGradient: 'from-violet-600 to-purple-700',
    funFact: 'N harfi iki direği çapraz bağlayan bir köprüdür!',
    rhyme: 'N n n, Nar taneleri parıldar!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Sol direği yukarıdan aşağı çiz',
        points: [{ x: 25, y: 15, order: 1 }, { x: 25, y: 50, order: 2 }, { x: 25, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sol üstten sağ alta çapraz in',
        points: [{ x: 25, y: 15, order: 1 }, { x: 50, y: 50, order: 2 }, { x: 75, y: 85, order: 3 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Sağ direği aşağıdan yukarı çiz',
        points: [{ x: 75, y: 85, order: 1 }, { x: 75, y: 50, order: 2 }, { x: 75, y: 15, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Kısa dik çizgi indir',
        points: [{ x: 30, y: 40, order: 1 }, { x: 30, y: 85, order: 2 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağa doğru bir tepe kıvırıp indir',
        points: [{ x: 30, y: 52, order: 1 }, { x: 55, y: 40, order: 2 }, { x: 70, y: 55, order: 3 }, { x: 70, y: 85, order: 4 }]
      }
    ],
    exampleWords: [
      { word: 'Nar', meaning: 'İçinde yüzlerce kırmızı tatlı tanesi olan meyve', emoji: '🍎', highlightIndices: [0] },
      { word: 'Nal', meaning: 'Atların ayağına takılan demir', emoji: '🧲', highlightIndices: [0] },
      { word: 'Nane', meaning: 'Mis kokulu ferahlatıcı bitki', emoji: '🌿', highlightIndices: [0, 2] },
      { word: 'Nohut', meaning: 'Çok sağlıklı bakliyat', emoji: '🍲', highlightIndices: [0] }
    ]
  },
  {
    id: 'O',
    letter: 'O',
    uppercase: 'O',
    lowercase: 'o',
    isVowel: true,
    mebGroup: 'meb2',
    mebGroupName: '2. Grup (OKURIM)',
    soundName: 'Ooo',
    color: '#EA580C',
    bgGradient: 'from-orange-500 to-amber-600',
    funFact: 'O harfi tam yuvarlak bir top veya simit gibidir!',
    rhyme: 'O o o, Otobüs geldi binelim!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Üstten başla, saat yönünün tersine tam bir çember çiz',
        points: [{ x: 50, y: 15, order: 1 }, { x: 22, y: 50, order: 2 }, { x: 50, y: 85, order: 3 }, { x: 78, y: 50, order: 4 }, { x: 50, y: 15, order: 5 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Küçük tam bir çember çiz',
        points: [{ x: 50, y: 40, order: 1 }, { x: 28, y: 62, order: 2 }, { x: 50, y: 85, order: 3 }, { x: 72, y: 62, order: 4 }, { x: 50, y: 40, order: 5 }]
      }
    ],
    exampleWords: [
      { word: 'Otobüs', meaning: 'Bizi okula ve geziye götüren büyük araç', emoji: '🚌', highlightIndices: [0] },
      { word: 'Okul', meaning: 'Yeni şeyler öğrendiğimiz güzel yer', emoji: '🏫', highlightIndices: [0] },
      { word: 'Orman', meaning: 'Ağaçlarla dolu temiz hava yuvası', emoji: '🌲', highlightIndices: [0] },
      { word: 'Oyuncak', meaning: 'Oynarken bizi eğlendiren eşya', emoji: '🧸', highlightIndices: [0] }
    ]
  },
  {
    id: 'Ö',
    letter: 'Ö',
    uppercase: 'Ö',
    lowercase: 'ö',
    isVowel: true,
    mebGroup: 'meb3',
    mebGroupName: '3. Grup (ÜSÖYDZ)',
    soundName: 'Ööö',
    color: '#D946EF',
    bgGradient: 'from-fuchsia-500 to-pink-600',
    funFact: 'Ö harfi gözlük takmış bir O harfine benzer!',
    rhyme: 'Ö ö ö, Ördek yüzer vak vak vak!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Büyük tam bir çember çiz',
        points: [{ x: 50, y: 25, order: 1 }, { x: 22, y: 55, order: 2 }, { x: 50, y: 85, order: 3 }, { x: 78, y: 55, order: 4 }, { x: 50, y: 25, order: 5 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstüne iki nokta koy',
        points: [{ x: 40, y: 12, order: 1 }, { x: 60, y: 12, order: 2 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Küçük bir çember çiz',
        points: [{ x: 50, y: 48, order: 1 }, { x: 30, y: 66, order: 2 }, { x: 50, y: 85, order: 3 }, { x: 70, y: 66, order: 4 }, { x: 50, y: 48, order: 5 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstüne iki nokta koy',
        points: [{ x: 42, y: 32, order: 1 }, { x: 58, y: 32, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'Ördek', meaning: 'Vak vak diyen sevimli kuş', emoji: '🦆', highlightIndices: [0] },
      { word: 'Öğretmen', meaning: 'Bize bilgiyi öğreten rehberimiz', emoji: '👩‍🏫', highlightIndices: [0] },
      { word: 'Örümcek', meaning: 'Ağ ören minik canlı', emoji: '🕷️', highlightIndices: [0] },
      { word: 'Önlük', meaning: 'Üstümüz kirlenmesin diye giydiğimiz giysi', emoji: '🥼', highlightIndices: [0] }
    ]
  },
  {
    id: 'P',
    letter: 'P',
    uppercase: 'P',
    lowercase: 'p',
    isVowel: false,
    mebGroup: 'meb5',
    mebGroupName: '5. Grup (PHVĞFJ)',
    soundName: 'Pı - Pe',
    color: '#F43F5E',
    bgGradient: 'from-rose-500 to-red-600',
    funFact: 'P harfi balon gibi şişkin kafası olan bir çizgidir!',
    rhyme: 'P p p, Penguen kayar buzda pıtır pıtır!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı düz çizgi çek',
        points: [{ x: 30, y: 15, order: 1 }, { x: 30, y: 50, order: 2 }, { x: 30, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üst kısmına yuvarlak bir göbek ekle',
        points: [{ x: 30, y: 15, order: 1 }, { x: 70, y: 22, order: 2 }, { x: 70, y: 48, order: 3 }, { x: 30, y: 52, order: 4 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Ortadan aşağıya uzun çizgi indir',
        points: [{ x: 30, y: 40, order: 1 }, { x: 30, y: 92, order: 2 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağına yuvarlak göbek çiz',
        points: [{ x: 30, y: 45, order: 1 }, { x: 65, y: 45, order: 2 }, { x: 70, y: 62, order: 3 }, { x: 45, y: 75, order: 4 }, { x: 30, y: 70, order: 5 }]
      }
    ],
    exampleWords: [
      { word: 'Penguen', meaning: 'Buzullarda paytak paytak yürüyen sevimli kuş', emoji: '🐧', highlightIndices: [0] },
      { word: 'Papatya', meaning: 'Sarı göbekli beyaz yapraklı çiçek', emoji: '🌼', highlightIndices: [0, 2] },
      { word: 'Piyano', meaning: 'Siyah beyaz tuşlu muhteşem müzik aleti', emoji: '🎹', highlightIndices: [0] },
      { word: 'Portakal', meaning: 'C vitamini deposu sulu kış meyvesi', emoji: '🍊', highlightIndices: [0] }
    ]
  },
  {
    id: 'R',
    letter: 'R',
    uppercase: 'R',
    lowercase: 'r',
    isVowel: false,
    mebGroup: 'meb2',
    mebGroupName: '2. Grup (OKURIM)',
    soundName: 'Rı - Re',
    color: '#0D9488',
    bgGradient: 'from-teal-600 to-emerald-700',
    funFact: 'R harfi motor sesi gibi rrr diye titrer!',
    rhyme: 'R r r, Robot gezer tıkır tıkır!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı düz çizgi çek',
        points: [{ x: 30, y: 15, order: 1 }, { x: 30, y: 50, order: 2 }, { x: 30, y: 85, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üst kısma göbek çiz',
        points: [{ x: 30, y: 15, order: 1 }, { x: 70, y: 22, order: 2 }, { x: 70, y: 48, order: 3 }, { x: 30, y: 52, order: 4 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Ortadan sağ alta eğik bacak indir',
        points: [{ x: 45, y: 52, order: 1 }, { x: 62, y: 68, order: 2 }, { x: 75, y: 85, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Kısa dik çizgi indir',
        points: [{ x: 35, y: 40, order: 1 }, { x: 35, y: 85, order: 2 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstten sağa doğru küçük bir kavis kıvır',
        points: [{ x: 35, y: 52, order: 1 }, { x: 55, y: 40, order: 2 }, { x: 70, y: 46, order: 3 }]
      }
    ],
    exampleWords: [
      { word: 'Robot', meaning: 'Akıllı çalışan teknolojik makine', emoji: '🤖', highlightIndices: [0] },
      { word: 'Roket', meaning: 'Uzaya fırlatılan güçlü araç', emoji: '🚀', highlightIndices: [0] },
      { word: 'Radyo', meaning: 'Müzik ve masal dinlediğimiz alet', emoji: '📻', highlightIndices: [0] },
      { word: 'Renk', meaning: 'Gözümüzün gördüğü tüm güzellikler', emoji: '🎨', highlightIndices: [0] }
    ]
  },
  {
    id: 'S',
    letter: 'S',
    uppercase: 'S',
    lowercase: 's',
    isVowel: false,
    mebGroup: 'meb3',
    mebGroupName: '3. Grup (ÜSÖYDZ)',
    soundName: 'Sı - Se',
    color: '#0284C7',
    bgGradient: 'from-sky-500 to-indigo-600',
    funFact: 'S harfi kıvrılarak yürüyen sevimli bir yılan gibidir!',
    rhyme: 'S s s, Salyangoz taşır evini sırtında!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Sağ üstten başla, sola kıvrıl, ortaya gelip sağa dön ve sola in',
        points: [{ x: 75, y: 25, order: 1 }, { x: 45, y: 15, order: 2 }, { x: 28, y: 32, order: 3 }, { x: 50, y: 50, order: 4 }, { x: 75, y: 68, order: 5 }, { x: 50, y: 85, order: 6 }, { x: 25, y: 78, order: 7 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Küçük kıvrımlı S harfi çiz',
        points: [{ x: 70, y: 48, order: 1 }, { x: 48, y: 40, order: 2 }, { x: 32, y: 52, order: 3 }, { x: 50, y: 62, order: 4 }, { x: 68, y: 74, order: 5 }, { x: 50, y: 85, order: 6 }, { x: 30, y: 80, order: 7 }]
      }
    ],
    exampleWords: [
      { word: 'Salyangoz', meaning: 'Evini sırtında taşıyan sevimli minik dost', emoji: '🐌', highlightIndices: [0] },
      { word: 'Saat', meaning: 'Zamanı gösteren tik tak çalışan alet', emoji: '⏰', highlightIndices: [0] },
      { word: 'Su', meaning: 'Hayatımızın en önemli içeceği', emoji: '💧', highlightIndices: [0] },
      { word: 'Sincap', meaning: 'Ceviz ve fındık toplayan sevimli hayvan', emoji: '🐿️', highlightIndices: [0] }
    ]
  },
  {
    id: 'Ş',
    letter: 'Ş',
    uppercase: 'Ş',
    lowercase: 'ş',
    isVowel: false,
    mebGroup: 'meb4',
    mebGroupName: '4. Grup (ÇBGCS)',
    soundName: 'Şı - Şe',
    color: '#9333EA',
    bgGradient: 'from-purple-600 to-indigo-700',
    funFact: 'Ş harfi sessizlik işareti gibi: şşşşş!',
    rhyme: 'Ş ş ş, Şemsiye aç yağmurda ıslanma!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Kıvrımlı S harfini çiz',
        points: [{ x: 75, y: 22, order: 1 }, { x: 45, y: 15, order: 2 }, { x: 28, y: 30, order: 3 }, { x: 50, y: 45, order: 4 }, { x: 75, y: 60, order: 5 }, { x: 50, y: 75, order: 6 }, { x: 25, y: 68, order: 7 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Altına minik kanca veya noktasını koy',
        points: [{ x: 50, y: 80, order: 1 }, { x: 50, y: 95, order: 2 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Küçük s harfi çiz',
        points: [{ x: 70, y: 45, order: 1 }, { x: 48, y: 38, order: 2 }, { x: 32, y: 48, order: 3 }, { x: 50, y: 58, order: 4 }, { x: 68, y: 68, order: 5 }, { x: 50, y: 78, order: 6 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Altına minik noktasını koy',
        points: [{ x: 50, y: 82, order: 1 }, { x: 50, y: 95, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'Şemsiye', meaning: 'Yağmurdan ve güneşten koruyan sihirli kalkan', emoji: '☂️', highlightIndices: [0] },
      { word: 'Şeker', meaning: 'Ağzımızı tatlandıran lezzet', emoji: '🍭', highlightIndices: [0] },
      { word: 'Şapka', meaning: 'Başımıza taktığımız şık örtü', emoji: '👒', highlightIndices: [0] },
      { word: 'Şelale', meaning: 'Yüksekten akan coşkulu su', emoji: '🏞️', highlightIndices: [0] }
    ]
  },
  {
    id: 'T',
    letter: 'T',
    uppercase: 'T',
    lowercase: 't',
    isVowel: false,
    mebGroup: 'meb1',
    mebGroupName: '1. Grup (ANETİL)',
    soundName: 'Tı - Te',
    color: '#2563EB',
    bgGradient: 'from-blue-600 to-cyan-600',
    funFact: 'T harfi kollarını iki yana açmış duran bir trafik polisi gibidir!',
    rhyme: 'T t t, Tren gelir düdüğüyle çuf çuf çuf!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Üstteki yatay tavanı soldan sağa çiz',
        points: [{ x: 20, y: 15, order: 1 }, { x: 50, y: 15, order: 2 }, { x: 80, y: 15, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Ortadan aşağıya dik direk indir',
        points: [{ x: 50, y: 15, order: 1 }, { x: 50, y: 50, order: 2 }, { x: 50, y: 85, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Yukarıdan aşağı inip ucunu hafif sağa kıvır',
        points: [{ x: 45, y: 15, order: 1 }, { x: 45, y: 65, order: 2 }, { x: 50, y: 82, order: 3 }, { x: 65, y: 85, order: 4 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Ortasından yatay bir çizgi çek',
        points: [{ x: 30, y: 42, order: 1 }, { x: 60, y: 42, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'Tren', meaning: 'Raylar üstünde giden uzun taşıt', emoji: '🚂', highlightIndices: [0] },
      { word: 'Tavşan', meaning: 'Uzun kulaklı zıp zıp zıplayan sevimli dost', emoji: '🐇', highlightIndices: [0] },
      { word: 'Top', meaning: 'Yuvarlanan zıplayan eğlenceli oyuncak', emoji: '⚽', highlightIndices: [0] },
      { word: 'Timsah', meaning: 'Büyük dişli su canlısı', emoji: '🐊', highlightIndices: [0] }
    ]
  },
  {
    id: 'U',
    letter: 'U',
    uppercase: 'U',
    lowercase: 'u',
    isVowel: true,
    mebGroup: 'meb2',
    mebGroupName: '2. Grup (OKURIM)',
    soundName: 'Uuu',
    color: '#065F46',
    bgGradient: 'from-emerald-700 to-teal-800',
    funFact: 'U harfi kocaman gülen bir ağza benzer!',
    rhyme: 'U u u, Uçak uçar bulutların üstünde!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Sol üstten başla, aşağı in, tabanı kıvırıp sağ üste çık',
        points: [{ x: 28, y: 15, order: 1 }, { x: 28, y: 65, order: 2 }, { x: 50, y: 85, order: 3 }, { x: 72, y: 65, order: 4 }, { x: 72, y: 15, order: 5 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Sol üstten aşağı in, tabanı kıvırıp sağ üste çık',
        points: [{ x: 30, y: 40, order: 1 }, { x: 30, y: 70, order: 2 }, { x: 50, y: 85, order: 3 }, { x: 68, y: 70, order: 4 }, { x: 68, y: 40, order: 5 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağından aşağıya küçük kuyruk indir',
        points: [{ x: 68, y: 40, order: 1 }, { x: 68, y: 85, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'Uçak', meaning: 'Gökyüzünde süzülen kanatlı taşıt', emoji: '✈️', highlightIndices: [0] },
      { word: 'Uçurtma', meaning: 'Rüzgarda dans eden renkli oyuncak', emoji: '🪁', highlightIndices: [0] },
      { word: 'Uğur Böceği', meaning: 'Kırmızı noktalı sevimli minik böcek', emoji: '🐞', highlightIndices: [0, 5] },
      { word: 'Uzay', meaning: 'Yıldızlar ve gezegenlerin olduğu sonsuzluk', emoji: '🌌', highlightIndices: [0] }
    ]
  },
  {
    id: 'Ü',
    letter: 'Ü',
    uppercase: 'Ü',
    lowercase: 'ü',
    isVowel: true,
    mebGroup: 'meb3',
    mebGroupName: '3. Grup (ÜSÖYDZ)',
    soundName: 'Üüü',
    color: '#84CC16',
    bgGradient: 'from-lime-600 to-green-700',
    funFact: 'Ü harfi U harfinin üstüne iki tatlı boncuk takmış halidir!',
    rhyme: 'Ü ü ü, Üzüm salkımı tatlı lezzetli!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'U şeklini çiz',
        points: [{ x: 28, y: 25, order: 1 }, { x: 28, y: 68, order: 2 }, { x: 50, y: 85, order: 3 }, { x: 72, y: 68, order: 4 }, { x: 72, y: 25, order: 5 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstüne iki nokta koy',
        points: [{ x: 40, y: 12, order: 1 }, { x: 60, y: 12, order: 2 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Küçük u şeklini çiz ve kuyruğunu indir',
        points: [{ x: 30, y: 48, order: 1 }, { x: 30, y: 72, order: 2 }, { x: 50, y: 85, order: 3 }, { x: 68, y: 72, order: 4 }, { x: 68, y: 48, order: 5 }, { x: 68, y: 85, order: 6 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Üstüne iki nokta koy',
        points: [{ x: 42, y: 32, order: 1 }, { x: 58, y: 32, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'Üzüm', meaning: 'Salkım salkım tatlı meyve', emoji: '🍇', highlightIndices: [0, 2] },
      { word: 'Ütü', meaning: 'Kıyafetleri düzelten sıcak alet', emoji: '👔', highlightIndices: [0, 2] },
      { word: 'Üçgen', meaning: 'Üç köşesi olan geometrik şekil', emoji: '📐', highlightIndices: [0] },
      { word: 'Ülke', meaning: 'Hep birlikte yaşadığımız vatanımız', emoji: '🇹🇷', highlightIndices: [0] }
    ]
  },
  {
    id: 'V',
    letter: 'V',
    uppercase: 'V',
    lowercase: 'v',
    isVowel: false,
    mebGroup: 'meb5',
    mebGroupName: '5. Grup (PHVĞFJ)',
    soundName: 'Vı - Ve',
    color: '#06B6D4',
    bgGradient: 'from-cyan-600 to-sky-700',
    funFact: 'V harfi zafer işareti yapan iki parmak gibidir!',
    rhyme: 'V v v, Vapur dumanını tüttürür!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Sol üstten ortaya aşağı eğik in',
        points: [{ x: 25, y: 15, order: 1 }, { x: 50, y: 85, order: 2 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Ortadan sağ üste eğik çık',
        points: [{ x: 50, y: 85, order: 1 }, { x: 75, y: 15, order: 2 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Sol üstten alta in',
        points: [{ x: 30, y: 40, order: 1 }, { x: 50, y: 85, order: 2 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Alttan sağ üste çık',
        points: [{ x: 50, y: 85, order: 1 }, { x: 70, y: 40, order: 2 }]
      }
    ],
    exampleWords: [
      { word: 'Vapur', meaning: 'Denizde süzülen bacalı gemi', emoji: '⛴️', highlightIndices: [0] },
      { word: 'Vazo', meaning: 'İçine güzel çiçekler konulan süs eşyası', emoji: '🏺', highlightIndices: [0] },
      { word: 'Vişne', meaning: 'Kırmızı, tatlı ekşi meyve', emoji: '🍒', highlightIndices: [0] },
      { word: 'Voleybol', meaning: 'File üstünden topla oynanan spor', emoji: '🏐', highlightIndices: [0] }
    ]
  },
  {
    id: 'Y',
    letter: 'Y',
    uppercase: 'Y',
    lowercase: 'y',
    isVowel: false,
    mebGroup: 'meb3',
    mebGroupName: '3. Grup (ÜSÖYDZ)',
    soundName: 'Yı - Ye',
    color: '#EAB308',
    bgGradient: 'from-yellow-500 to-amber-600',
    funFact: 'Y harfi ağaç dalı veya sapan gibidir!',
    rhyme: 'Y y y, Yıldız parlar geceleyin gökyüzünde!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Sol üstten ortaya eğik in',
        points: [{ x: 25, y: 15, order: 1 }, { x: 50, y: 50, order: 2 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağ üstten ortaya eğik in',
        points: [{ x: 75, y: 15, order: 1 }, { x: 50, y: 50, order: 2 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Ortadan aşağıya dik direk indir',
        points: [{ x: 50, y: 50, order: 1 }, { x: 50, y: 85, order: 2 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Küçük v gibi inip çık',
        points: [{ x: 30, y: 40, order: 1 }, { x: 50, y: 70, order: 2 }, { x: 70, y: 40, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağ üstten aşağı inip sola kanca gibi kıvır',
        points: [{ x: 70, y: 40, order: 1 }, { x: 70, y: 80, order: 2 }, { x: 45, y: 92, order: 3 }, { x: 30, y: 85, order: 4 }]
      }
    ],
    exampleWords: [
      { word: 'Yıldız', meaning: 'Gece gökyüzünde ışıl ışıl parlayan mücevher', emoji: '⭐', highlightIndices: [0] },
      { word: 'Yumurta', meaning: 'Sabah kahvaltısının en besleyici lezzeti', emoji: '🥚', highlightIndices: [0] },
      { word: 'Yunus', meaning: 'Denizlerde neşeyle takla atan zeki dostumuz', emoji: '🐬', highlightIndices: [0] },
      { word: 'Yılan', meaning: 'Kıvrılarak süzülen orman canlısı', emoji: '🐍', highlightIndices: [0] }
    ]
  },
  {
    id: 'Z',
    letter: 'Z',
    uppercase: 'Z',
    lowercase: 'z',
    isVowel: false,
    mebGroup: 'meb3',
    mebGroupName: '3. Grup (ÜSÖYDZ)',
    soundName: 'Zı - Ze',
    color: '#EC4899',
    bgGradient: 'from-pink-600 to-rose-700',
    funFact: 'Z harfi arı vızıltısı gibi zzzzz diye ses çıkarır!',
    rhyme: 'Z z z, Zürafa uzatır boynunu ağaçlara!',
    strokesUpper: [
      {
        strokeIndex: 1,
        instruction: 'Üst çizgiyi soldan sağa çek',
        points: [{ x: 25, y: 15, order: 1 }, { x: 50, y: 15, order: 2 }, { x: 75, y: 15, order: 3 }]
      },
      {
        strokeIndex: 2,
        instruction: 'Sağ üstten sol alta çapraz in',
        points: [{ x: 75, y: 15, order: 1 }, { x: 50, y: 50, order: 2 }, { x: 25, y: 85, order: 3 }]
      },
      {
        strokeIndex: 3,
        instruction: 'Alt çizgiyi soldan sağa çek',
        points: [{ x: 25, y: 85, order: 1 }, { x: 50, y: 85, order: 2 }, { x: 75, y: 85, order: 3 }]
      }
    ],
    strokesLower: [
      {
        strokeIndex: 1,
        instruction: 'Küçük zikzak Z harfi çiz',
        points: [{ x: 30, y: 40, order: 1 }, { x: 70, y: 40, order: 2 }, { x: 30, y: 85, order: 3 }, { x: 70, y: 85, order: 4 }]
      }
    ],
    exampleWords: [
      { word: 'Zürafa', meaning: 'Upuzun boyunlu sevimli afrika hayvanı', emoji: '🦒', highlightIndices: [0] },
      { word: 'Zeytin', meaning: 'Kahvaltıların siyah ve yeşil lezzeti', emoji: '🫒', highlightIndices: [0] },
      { word: 'Zil', meaning: 'Teneffüs vakti çalan neşeli ses', emoji: '🔔', highlightIndices: [0] },
      { word: 'Zebra', meaning: 'Siyah beyaz çizgili güzel at dostu', emoji: '🦓', highlightIndices: [0] }
    ]
  }
];

// Helper to get letter by id
export function getLetterById(id: string): TurkishLetter | undefined {
  return TURKISH_LETTERS.find(l => l.id.toUpperCase() === id.toUpperCase());
}

// MEB 1. Sınıf Letter Group definitions
export const MEB_GROUPS = [
  { id: 'all', name: 'Tüm Harfler (A-Z)', desc: '29 Harf' },
  { id: 'vowels', name: 'Sesli / Ünlü Harfler', desc: 'A, E, I, İ, O, Ö, U, Ü' },
  { id: 'meb1', name: '1. Grup: ANETİL', desc: 'Temel Harfler' },
  { id: 'meb2', name: '2. Grup: OKURIM', desc: 'İkinci Adım' },
  { id: 'meb3', name: '3. Grup: ÜSÖYDZ', desc: 'Üçüncü Adım' },
  { id: 'meb4', name: '4. Grup: ÇBGCS', desc: 'Dördüncü Adım' },
  { id: 'meb5', name: '5. Grup: PHVĞFJ', desc: 'Beşinci Adım' },
];
