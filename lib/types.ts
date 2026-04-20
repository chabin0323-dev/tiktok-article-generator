export type WordCount = 100 | 200 | 300 | 400 | 500;
export type Gender = 'all' | 'female' | 'male';
export type AgeGroup = 'all' | 'teens' | '20s' | '30s' | '40s';
export type EmotionalTone = 'empathy' | 'surprise' | 'encouraging' | 'melancholic';
export type HashtagPosition = 'inline' | 'separate';
export type PhrasePosition = 'before' | 'after' | 'both';

export interface GenerationOptions {
  theme: string;
  wordCount: WordCount;
  gender: Gender;
  ageGroup: AgeGroup;
  emotionalTone: EmotionalTone;
  hashtags: string[];
  hashtagPosition: HashtagPosition;
  phrase: string;
  phrasePosition: PhrasePosition;
}

export interface PostHistory {
  id: string;
  date: string;
  theme: string;
  wordCount: number;
  article: string;
}

export interface ThemeHistory {
  id: string;
  theme: string;
  date: string;
}
