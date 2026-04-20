'use client';

import { useState } from 'react';
import { getHashtagString } from '@/lib/articleGenerator';

interface Props {
  article: string;
  hashtags: string[];
  hashtagPosition: 'inline' | 'separate';
  onRegenerate: () => void;
  onPost: () => void;
}

export default function ArticleOutput({ article, hashtags, hashtagPosition, onRegenerate, onPost }: Props) {
  const [copied, setCopied] = useState(false);

  const hashtagStr = getHashtagString(hashtags);
  const fullText = hashtagPosition === 'separate' && hashtags.length > 0
    ? `${article}\n\n${hashtagStr}`
    : article;

  const charCount = fullText.length;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(fullText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const el = document.createElement('textarea');
      el.value = fullText;
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  if (!article) return null;

  return (
    <section className="card">
      <div className="flex items-center justify-between mb-3">
        <h2 className="section-title mb-0">
          <span className="icon">📝</span> 生成された記事
        </h2>
        <span className="char-counter">{charCount}字</span>
      </div>

      {/* Article textarea */}
      <textarea
        className="article-textarea"
        rows={10}
        value={article}
        readOnly
      />

      {/* Hashtags separate display */}
      {hashtagPosition === 'separate' && hashtags.length > 0 && (
        <div className="hashtag-display">
          <p className="text-xs text-purple-400 mb-1">ハッシュタグ（別枠）</p>
          <p className="text-purple-200 text-sm">{hashtagStr}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-2 mt-4">
        <button
          className={`btn-primary flex-1 ${copied ? 'btn-success' : ''}`}
          onClick={handleCopy}
        >
          {copied ? '✓ コピー済み' : '📋 コピー'}
        </button>
        <button className="btn-secondary flex-1" onClick={onRegenerate}>
          🔄 再生成
        </button>
      </div>

      <button className="btn-tiktok w-full mt-2" onClick={onPost}>
        🎵 TikTokを開く
      </button>
    </section>
  );
}
