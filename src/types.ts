export type LetterCase = 'uppercase' | 'lowercase';

export type LetterGroup = 'meb1' | 'meb2' | 'meb3' | 'meb4' | 'meb5' | 'vowels' | 'all';

export interface StrokeGuidePoint {
  x: number; // percentage (0 - 100)
  y: number; // percentage (0 - 100)
  order: number;
}

export interface StrokeGuide {
  strokeIndex: number;
  points: StrokeGuidePoint[];
  instruction: string;
}

export interface ExampleWord {
  word: string; // e.g. "Araba"
  meaning: string;
  emoji: string;
  highlightIndices: number[]; // index of target letter
  audioHint?: string;
}

export interface TurkishLetter {
  id: string; // 'A', 'B', 'C', 'Ç', etc.
  letter: string;
  uppercase: string;
  lowercase: string;
  isVowel: boolean;
  mebGroup: 'meb1' | 'meb2' | 'meb3' | 'meb4' | 'meb5';
  mebGroupName: string;
  soundName: string; // e.g. "Aaaa", "Be", "Ce", "Çe"
  color: string;
  bgGradient: string;
  strokesUpper: StrokeGuide[];
  strokesLower: StrokeGuide[];
  exampleWords: ExampleWord[];
  funFact: string;
  rhyme: string; // Turkish letter rhyme/song sentence for kids
}

export type LearningStep = 'write' | 'speak' | 'words' | 'balloon';

export interface LetterProgress {
  letterId: string;
  writeCompleted: boolean;
  speakCompleted: boolean;
  wordsCompleted: boolean;
  stars: number; // 0 to 3
  lastPlayed?: number;
}

export interface UserStats {
  totalStars: number;
  completedLettersCount: number;
  unlockedBadges: string[];
  playerName: string;
}

export interface BalloonItem {
  id: number;
  letter: string;
  x: number;
  y: number;
  speed: number;
  color: string;
  size: number;
  isTarget: boolean;
  popped?: boolean;
}
