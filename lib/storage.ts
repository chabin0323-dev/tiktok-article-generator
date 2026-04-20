import type { PostHistory, ThemeHistory } from './types';

const KEYS = {
  themeHistory: 'tiktok_theme_history',
  postHistory: 'tiktok_post_history',
};

function isClient() {
  return typeof window !== 'undefined';
}

// ── Theme history ─────────────────────────────────────────────────────────────

export function getThemeHistory(): ThemeHistory[] {
  if (!isClient()) return [];
  try {
    const raw = localStorage.getItem(KEYS.themeHistory);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addThemeHistory(theme: string): void {
  if (!isClient() || !theme.trim()) return;
  const history = getThemeHistory();
  const existing = history.find((h) => h.theme === theme);
  if (existing) return;
  const newEntry: ThemeHistory = {
    id: Date.now().toString(),
    theme,
    date: new Date().toISOString(),
  };
  const updated = [newEntry, ...history].slice(0, 20);
  localStorage.setItem(KEYS.themeHistory, JSON.stringify(updated));
}

export function removeThemeHistory(id: string): void {
  if (!isClient()) return;
  const history = getThemeHistory().filter((h) => h.id !== id);
  localStorage.setItem(KEYS.themeHistory, JSON.stringify(history));
}

// ── Post history ──────────────────────────────────────────────────────────────

export function getPostHistory(): PostHistory[] {
  if (!isClient()) return [];
  try {
    const raw = localStorage.getItem(KEYS.postHistory);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function addPostHistory(entry: Omit<PostHistory, 'id' | 'date'>): void {
  if (!isClient()) return;
  const history = getPostHistory();
  const newEntry: PostHistory = {
    id: Date.now().toString(),
    date: new Date().toISOString(),
    ...entry,
  };
  const updated = [newEntry, ...history].slice(0, 50);
  localStorage.setItem(KEYS.postHistory, JSON.stringify(updated));
}

export function removePostHistory(id: string): void {
  if (!isClient()) return;
  const history = getPostHistory().filter((h) => h.id !== id);
  localStorage.setItem(KEYS.postHistory, JSON.stringify(history));
}
