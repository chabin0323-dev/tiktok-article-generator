'use client';

import type { WordCount, Gender, AgeGroup, EmotionalTone } from '@/lib/types';

interface Props {
  wordCount: WordCount;
  gender: Gender;
  ageGroup: AgeGroup;
  emotionalTone: EmotionalTone;
  onWordCountChange: (v: WordCount) => void;
  onGenderChange: (v: Gender) => void;
  onAgeGroupChange: (v: AgeGroup) => void;
  onEmotionalToneChange: (v: EmotionalTone) => void;
}

const WORD_COUNTS: WordCount[] = [100, 200, 300, 400, 500];

const GENDERS: { value: Gender; label: string }[] = [
  { value: 'all', label: '全体' },
  { value: 'female', label: '女性向け' },
  { value: 'male', label: '男性向け' },
];

const AGE_GROUPS: { value: AgeGroup; label: string }[] = [
  { value: 'all', label: '全体' },
  { value: 'teens', label: '10代' },
  { value: '20s', label: '20代' },
  { value: '30s', label: '30代' },
  { value: '40s', label: '40代以上' },
];

const TONES: { value: EmotionalTone; label: string; emoji: string }[] = [
  { value: 'empathy', label: '共感系', emoji: '🤝' },
  { value: 'surprise', label: '驚き系', emoji: '😲' },
  { value: 'encouraging', label: '背中を押す系', emoji: '🌟' },
  { value: 'melancholic', label: '切ない系', emoji: '🥺' },
];

export default function GenerationSettings({
  wordCount, gender, ageGroup, emotionalTone,
  onWordCountChange, onGenderChange, onAgeGroupChange, onEmotionalToneChange,
}: Props) {
  return (
    <section className="card">
      <h2 className="section-title">
        <span className="icon">⚙️</span> 記事生成設定
      </h2>

      {/* Word count */}
      <div className="field-group">
        <label className="field-label">文字数</label>
        <select
          className="select-input"
          value={wordCount}
          onChange={(e) => onWordCountChange(Number(e.target.value) as WordCount)}
        >
          {WORD_COUNTS.map((w) => (
            <option key={w} value={w}>{w}字</option>
          ))}
        </select>
      </div>

      {/* Gender */}
      <div className="field-group">
        <label className="field-label">性別ターゲット</label>
        <div className="btn-group">
          {GENDERS.map((g) => (
            <button
              key={g.value}
              className={`toggle-btn ${gender === g.value ? 'active' : ''}`}
              onClick={() => onGenderChange(g.value)}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>

      {/* Age group */}
      <div className="field-group">
        <label className="field-label">年代ターゲット</label>
        <div className="btn-group flex-wrap">
          {AGE_GROUPS.map((a) => (
            <button
              key={a.value}
              className={`toggle-btn ${ageGroup === a.value ? 'active' : ''}`}
              onClick={() => onAgeGroupChange(a.value)}
            >
              {a.label}
            </button>
          ))}
        </div>
      </div>

      {/* Emotional tone */}
      <div className="field-group">
        <label className="field-label">感情トーン</label>
        <div className="btn-group flex-wrap">
          {TONES.map((t) => (
            <button
              key={t.value}
              className={`toggle-btn ${emotionalTone === t.value ? 'active' : ''}`}
              onClick={() => onEmotionalToneChange(t.value)}
            >
              {t.emoji} {t.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
