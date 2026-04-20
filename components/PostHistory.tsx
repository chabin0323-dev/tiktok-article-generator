'use client';

import { useState, useEffect } from 'react';
import { getPostHistory, removePostHistory } from '@/lib/storage';
import type { PostHistory as PostHistoryType } from '@/lib/types';

interface Props {
  refreshKey: number;
  onReuse: (article: string) => void;
}

export default function PostHistory({ refreshKey, onReuse }: Props) {
  const [history, setHistory] = useState<PostHistoryType[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    setHistory(getPostHistory());
  }, [refreshKey]);

  function handleRemove(id: string) {
    removePostHistory(id);
    setHistory(getPostHistory());
  }

  function formatDate(iso: string) {
    const d = new Date(iso);
    return `${d.getMonth() + 1}/${d.getDate()} ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}`;
  }

  if (history.length === 0) return null;

  return (
    <section className="card">
      <h2 className="section-title">
        <span className="icon">📚</span> 投稿履歴
      </h2>

      <div className="space-y-2">
        {history.map((h) => (
          <div key={h.id} className="history-item">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-gold-400 font-semibold text-sm">{h.theme}</span>
                <span className="text-gray-400 text-xs ml-2">{h.wordCount}字 · {formatDate(h.date)}</span>
              </div>
              <div className="flex gap-2">
                <button
                  className="text-xs text-purple-400 hover:text-purple-200"
                  onClick={() => setExpanded(expanded === h.id ? null : h.id)}
                >
                  {expanded === h.id ? '▲ 閉じる' : '▼ 表示'}
                </button>
                <button
                  className="text-xs text-gray-400 hover:text-red-400"
                  onClick={() => handleRemove(h.id)}
                >
                  ✕
                </button>
              </div>
            </div>

            {expanded === h.id && (
              <div className="mt-2">
                <p className="text-gray-300 text-xs whitespace-pre-wrap bg-gray-900/50 p-2 rounded">
                  {h.article}
                </p>
                <button
                  className="btn-secondary text-xs mt-2 px-3 py-1"
                  onClick={() => onReuse(h.article)}
                >
                  再利用
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}
