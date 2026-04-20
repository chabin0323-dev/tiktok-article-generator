'use client';

import { useState } from 'react';
import type { HashtagPosition } from '@/lib/types';

const DEFAULT_HASHTAGS = ['#恋愛', '#片思い', '#恋バナ', '#あるある', '#恋愛相談'];

interface Props {
  hashtags: string[];
  position: HashtagPosition;
  onHashtagsChange: (tags: string[]) => void;
  onPositionChange: (pos: HashtagPosition) => void;
}

export default function HashtagSection({ hashtags, position, onHashtagsChange, onPositionChange }: Props) {
  const [newTag, setNewTag] = useState('');

  function addTag() {
    const tag = newTag.trim();
    if (!tag) return;
    const formatted = tag.startsWith('#') ? tag : `#${tag}`;
    if (!hashtags.includes(formatted)) {
      onHashtagsChange([...hashtags, formatted]);
    }
    setNewTag('');
  }

  function removeTag(tag: string) {
    onHashtagsChange(hashtags.filter((h) => h !== tag));
  }

  function editTag(index: number, value: string) {
    const updated = [...hashtags];
    updated[index] = value.startsWith('#') ? value : `#${value}`;
    onHashtagsChange(updated);
  }

  function resetToDefaults() {
    onHashtagsChange([...DEFAULT_HASHTAGS]);
  }

  return (
    <section className="card">
      <h2 className="section-title">
        <span className="icon">#</span> ハッシュタグ設定
      </h2>

      {/* Tag list */}
      <div className="field-group">
        <div className="flex items-center justify-between mb-2">
          <label className="field-label mb-0">ハッシュタグ</label>
          <button className="text-xs text-purple-400 hover:text-purple-200" onClick={resetToDefaults}>
            デフォルトに戻す
          </button>
        </div>
        <div className="flex flex-wrap gap-2 mb-3">
          {hashtags.map((tag, i) => (
            <div key={i} className="hashtag-tag">
              <input
                className="bg-transparent text-sm text-purple-200 w-24 focus:outline-none"
                value={tag}
                onChange={(e) => editTag(i, e.target.value)}
              />
              <button
                className="ml-1 text-gray-400 hover:text-red-400 text-xs"
                onClick={() => removeTag(tag)}
              >
                ✕
              </button>
            </div>
          ))}
        </div>

        {/* Add new tag */}
        <div className="flex gap-2">
          <input
            type="text"
            className="text-input flex-1"
            placeholder="#新しいタグを入力..."
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTag()}
          />
          <button className="btn-secondary px-3" onClick={addTag}>
            追加
          </button>
        </div>
      </div>

      {/* Position */}
      <div className="field-group">
        <label className="field-label">ハッシュタグの位置</label>
        <div className="btn-group">
          <button
            className={`toggle-btn ${position === 'inline' ? 'active' : ''}`}
            onClick={() => onPositionChange('inline')}
          >
            記事に組み込む
          </button>
          <button
            className={`toggle-btn ${position === 'separate' ? 'active' : ''}`}
            onClick={() => onPositionChange('separate')}
          >
            別枠で表示
          </button>
        </div>
      </div>
    </section>
  );
}
