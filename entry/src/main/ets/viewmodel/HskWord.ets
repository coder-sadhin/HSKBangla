export interface HskWord {
  id: number;
  word: string;
  pinyin: string;
  english: string;
  bangla: string;
  category: string;
  level: string;
  key: string;
}

export interface RawHskWord {
  id: number;
  word: string;
  pinyin: string;
  english: string;
  bangla: string;
  category: string;
}

export interface CategorySummary {
  name: string;
  count: number;
}

export interface QuizQuestion {
  word: HskWord;
  options: string[];
  correctIndex: number;
}
