'use client';

import { useState } from 'react';
import ThemeSection from '@/components/ThemeSection';
import GenerationSettings from '@/components/GenerationSettings';
import HashtagSection from '@/components/HashtagSection';
import PhraseSection from '@/components/PhraseSection';
import ArticleOutput from '@/components/ArticleOutput';
import PostHistory from '@/components/PostHistory';
import { generateArticle } from '@/lib/articleGenerator';
import { addPostHistory } from '@/lib/storage';
import type { WordCount, Gender, AgeGroup, EmotionalTone, HashtagPosition, PhrasePosition } from '@/lib/types';

const DEFAULT_HASHTAGS = ['#恋愛', '#片思い', '#恋バナ', '#あるある', '#恋愛相談'];

export default function Home() {
  // Theme
  const [theme, setTheme] = useState('');

  // Generation settings
  const [wordCount, setWordCount] = useState<WordCount>(300);
  const [gender, setGender] = useState<Gender>('all');
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('all');
  const [emotionalTone, setEmotionalTone] = useState<EmotionalTone>('empathy');

  // Hashtags
  const [hashtags, setHashtags] = useState<string[]>(DEFAULT_HASHTAGS);
  const [hashtagPosition, setHashtagPosition] = useState<HashtagPosition>('inline');

  // Phrase
  const [phrase, setPhrase] = useState('');
  const [phrasePosition, setPhrasePosition] = useState<PhrasePosition>('after');

  // Output
  const [article, setArticle] = useState('');
  const [regenerateSeed, setRegenerateSeed] = useState(0);
  const [historyRefreshKey, setHistoryRefreshKey] = useState(0);
  const [reusedArticle, setReusedArticle] = useState('');

  function handleGenerate() {
    if (!theme) return;
    const result = generateArticle(
      { theme, wordCount, gender, ageGroup, emotionalTone, hashtags, hashtagPosition, phrase, phrasePosition },
      regenerateSeed,
    );
    setArticle(result);
    setReusedArticle('');
  }

  function handleRegenerate() {
    const newSeed = regenerateSeed + 1;
    setRegenerateSeed(newSeed);
    const result = generateArticle(
      { theme, wordCount, gender, ageGroup, emotionalTone, hashtags, hashtagPosition, phrase, phrasePosition },
      newSeed,
    );
    setArticle(result);
    setReusedArticle('');
  }

  function handlePost() {
    if (article) {
      addPostHistory({ theme, wordCount, article });
      setHistoryRefreshKey((k) => k + 1);
    }
    window.open('https://www.tiktok.com/', '_blank');
  }

  function handleReuse(a: string) {
    setReusedArticle(a);
    setArticle(a);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  const displayArticle = reusedArticle || article;

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', padding: '0 16px 80px' }}>
      {/* Header */}
      <header
        style={{
          background: 'linear-gradient(135deg, #7c3aed 0%, #5b21b6 60%, #1e1b4b 100%)',
          borderBottom: '1px solid rgba(124,58,237,0.4)',
          margin: '0 -16px 20px',
          padding: '20px 24px',
          position: 'sticky',
          top: 0,
          zIndex: 50,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'white', margin: 0, lineHeight: 1.2 }}>
              💜 LOVE BUZZ
            </h1>
            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.7)', margin: '2px 0 0', letterSpacing: '0.1em' }}>
              TikTok恋愛記事ジェネレーター
            </p>
          </div>
          <div
            style={{
              background: 'rgba(245,158,11,0.15)',
              border: '1px solid rgba(245,158,11,0.4)',
              borderRadius: 20,
              padding: '4px 12px',
              fontSize: '0.7rem',
              color: '#fcd34d',
              fontWeight: 700,
            }}
          >
            API不要
          </div>
        </div>
      </header>

      {/* Sections */}
      <ThemeSection value={theme} onChange={setTheme} />
      <GenerationSettings
        wordCount={wordCount}
        gender={gender}
        ageGroup={ageGroup}
        emotionalTone={emotionalTone}
        onWordCountChange={setWordCount}
        onGenderChange={setGender}
        onAgeGroupChange={setAgeGroup}
        onEmotionalToneChange={setEmotionalTone}
      />
      <HashtagSection
        hashtags={hashtags}
        position={hashtagPosition}
        onHashtagsChange={setHashtags}
        onPositionChange={setHashtagPosition}
      />
      <PhraseSection
        phrase={phrase}
        position={phrasePosition}
        onPhraseChange={setPhrase}
        onPositionChange={setPhrasePosition}
      />

      {/* Generate button */}
      <div style={{ marginBottom: 16 }}>
        <button
          className="btn-generate"
          onClick={handleGenerate}
          disabled={!theme}
        >
          ✨ 記事を生成する
        </button>
        {!theme && (
          <p style={{ textAlign: 'center', fontSize: '0.75rem', color: '#6b7280', marginTop: 6 }}>
            テーマを選択または入力してください
          </p>
        )}
      </div>

      {/* Article output */}
      {displayArticle && (
        <div className="fade-in">
          <ArticleOutput
            article={displayArticle}
            hashtags={hashtags}
            hashtagPosition={hashtagPosition}
            onRegenerate={handleRegenerate}
            onPost={handlePost}
          />
        </div>
      )}

      {/* Post history */}
      <PostHistory refreshKey={historyRefreshKey} onReuse={handleReuse} />
    </div>
  );
}
