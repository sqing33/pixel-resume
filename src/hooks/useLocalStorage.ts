import type { CharacterSheet } from '@/lib/types';
import { defaultCharacter } from '@/lib/types';

export const STORAGE_KEY = 'pixel-resume-form';

export function saveToLocalStorage(data: Partial<CharacterSheet>): void {
  if (typeof window === 'undefined') return;
  const existing = loadFromLocalStorage();
  const merged = { ...existing, ...data };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
}

export function loadFromLocalStorage(): Partial<CharacterSheet> {
  if (typeof window === 'undefined') return {};
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return {};
  try {
    return JSON.parse(stored);
  } catch {
    return {};
  }
}

export function clearLocalStorage(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
}

export function getDefaultCharacter(): CharacterSheet {
  return { ...defaultCharacter };
}
