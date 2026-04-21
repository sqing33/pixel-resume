'use client';

import type { InventoryItem } from '@/lib/types';

interface Props {
  items: InventoryItem[];
}

const ITEM_EMOJI: Record<InventoryItem['type'], string> = {
  scroll: '📜',
  map: '🗺️',
  gem: '💎',
  letter: '📮',
  pigeon: '🐦',
};

export default function InventoryBar({ items }: Props) {
  if (items.length === 0) {
    return (
      <div>
        <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>🎒 背包</h3>
        <div className="pixel-border p-4 text-center" style={{ backgroundColor: '#1a1a2e', color: '#5a5a8f' }}>
          暂无物品
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>🎒 背包</h3>
      <div className="flex flex-wrap gap-2">
        {items.map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="pixel-border p-2 text-xs hover:opacity-80"
            style={{ backgroundColor: '#1a1a2e' }}
            title={item.description}
          >
            <span>{ITEM_EMOJI[item.type]}</span>
            <span className="ml-1">{item.name}</span>
          </a>
        ))}
      </div>
    </div>
  );
}
