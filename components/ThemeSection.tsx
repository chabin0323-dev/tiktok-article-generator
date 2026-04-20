'use client';

import { useState, useEffect, useRef } from 'react';
import { generateThemeSuggestions } from '@/lib/themeGenerator';
import { getThemeHistory, addThemeHistory, removeThemeHistory } from '@/lib/storage';
import type { ThemeHistory } from '@/lib/types';

const PRESET_THEMES = ['片思い', '復縁', '告白', '浮気', '遠距離', '婚活', '不倫', 'セフレ', '元カレ', '元カノ'];

interface Props {
  value: string;
  onChange: (theme: string) => void;
}

export default function ThemeSection({ value, onChange }: Props) {
  const [freeInput, setFreeInput] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [history, setHistory] = useState<ThemeHistory[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setHistory(getThemeHistory());
  }, []);

  function handleFreeInputChange(v: string) {
    setFreeInput(v);
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setSuggestions(v.trim() ? generateThemeSuggestions(v) : []);
    }, 300);
  }

  function selectTheme(theme: string) {
    onChange(theme);
    addThemeHistory(theme);
    setHistory(getThemeHistory());
  }

  function handleFreeSubmit() {
    if (!freeInput.trim()) return;
    selectTheme(freeInput.trim());
    setFreeInput('');
    setSuggestions([]);
  }

  function handleRemoveHistory(id: string) {
    removeThemeHistory(id);
    setHistory(getThemeHistory());
  }

  return (
    <section className="card">
      <h2 className="section-title">
        <span className="icon">💕</span> テーマ選択
      </h2>

      {/* Preset dropdown */}
      <div className="field-group">
        <label className="field-label">プリセットから選ぶ</label>
        <select
          className="select-input"
          value={PRESET_THEMES.includes(value) ? value : ''}
          onChange={(e) => e.target.value && selectTheme(e.target.value)}
        >
          <option value="">テーマを選択...</option>
          {PRESET_THEMES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>

      {/* Free input */}
      <div className="field-group">
        <label className="field-label">自由入力</label>
        <div className="flex gap-2">
          <input
            type="text"
            className="text-input flex-1"
            placeholder="例：社内恋愛、年の差恋愛..."
            value={freeInput}
            onChange={(e) => handleFreeInputChange(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleFreeSubmit()}
          />
          <button className="btn-secondary px-3" onClick={handleFreeSubmit}>
            セット
          </button>
        </div>

        {/* Suggestions */}
        {suggestions.length > 0 && (
          <div className="mt-2 space-y-1">
            <p className="text-xs text-purple-300">バズりそうなテーマを提案：</p>
            {suggestions.map((s, i) => (
              <button
                key={i}
                className="suggestion-chip"
                onClick={() => {
                  selectTheme(s);
                  setFreeInput('');
                  setSuggestions([]);
                }}
              >
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Selected theme display */}
      {value && (
        <div className="selected-theme">
          <span className="text-gold-400 text-sm font-semibold">選択中：</span>
          <span className="text-white ml-2">{value}</span>
        </div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="field-group">
          <label className="field-label">テーマ履歴</label>
          <div className="flex flex-wrap gap-2">
            {history.map((h) => (
              <div key={h.id} className="history-chip">
                <button
                  className="text-sm text-purple-200 hover:text-white"
                  onClick={() => selectTheme(h.theme)}
                >
                  {h.theme}
                </button>
                <button
                  className="ml-1 text-gray-400 hover:text-red-400 text-xs"
                  onClick={() => handleRemoveHistory(h.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
