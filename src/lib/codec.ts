import pako from 'pako';
import type { CharacterSheet } from './types';

export function encode(data: CharacterSheet): string {
  const json = JSON.stringify(data);
  const compressed = pako.deflate(json);
  const base64 = btoa(String.fromCharCode(...compressed))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
  return base64;
}

export function decode(encoded: string): CharacterSheet {
  try {
    const base64 = encoded.replace(/-/g, '+').replace(/_/g, '/');
    const binary = atob(base64);
    const bytes = Uint8Array.from(binary, c => c.charCodeAt(0));
    const json = pako.inflate(bytes, { to: 'string' });
    return JSON.parse(json);
  } catch {
    throw new Error('Invalid encoded data');
  }
}
