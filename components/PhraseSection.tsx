'use client';

import type { PhrasePosition } from '@/lib/types';

interface Props {
  phrase: string;
  position: PhrasePosition;
  onPhraseChange: (v: string) => void;
  onPositionChange: (v: PhrasePosition) => void;
}

const POSITIONS: { value: PhrasePosition; label: string }[] = [
  { value: 'before', label: '記事の前' },
  { value: 'after', label: '記事の後' },
  { value: 'both', label: '前後両方' },
];

const EXAMPLES = [
  'プロフのリンクから無料占いできます💕',
  'フォローで恋愛情報を毎日お届け✨',
  'コメントで悩み相談受付中💬',
];

export default function PhraseSection({ phrase, position, onPhraseChange, onPositionChange }: Props) {
  return (
    <section className="card">
      <h2 className="section-title">
        <span className="icon">💬</span> 決まり文句設定
      </h2>

      <div className="field-group">
        <label className="field-label">定型文</label>
        <textarea
          className="text-input resize-none"
          rows={2}
          placeholder="例：プロフのリンクから無料占いできます💕"
          value={phrase}
          onChange={(e) => onPhraseChange(e.target.value)}
        />

        <div className="flex flex-wrap gap-2 mt-2">
          {EXAMPLES.map((ex, i) => (
            <button
              key={i}
              className="text-xs bg-purple-900/40 border border-purple-700/40 text-purple-300 rounded-full px-3 py-1 hover:bg-purple-800/40"
              onClick={() => onPhraseChange(ex)}
            >
              {ex}
            </button>
          ))}
        </div>
      </div>

      {phrase && (
        <div className="field-group">
          <label className="field-label">挿入位置</label>
          <div className="btn-group">
            {POSITIONS.map((p) => (
              <button
                key={p.value}
                className={`toggle-btn ${position === p.value ? 'active' : ''}`}
                onClick={() => onPositionChange(p.value)}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
