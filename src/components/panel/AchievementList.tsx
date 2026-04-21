'use client';

import type { Achievement } from '@/lib/types';
import { RARITIES } from '@/data/rarityColors';

interface Props {
  achievements: Achievement[];
}

const TIER_EMOJI: Record<Achievement['tier'], string> = {
  legendary: '🏆',
  epic: '🥇',
  rare: '🎖️',
  common: '📛',
};

export default function AchievementList({ achievements }: Props) {
  if (achievements.length === 0) {
    return (
      <div>
        <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>🏆 成就</h3>
        <div className="pixel-border p-4 text-center" style={{ backgroundColor: '#1a1a2e', color: '#5a5a8f' }}>
          暂无成就
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>🏆 成就</h3>
      <div className="flex flex-wrap gap-2">
        {achievements.map((achievement, idx) => {
          const rarity = RARITIES[achievement.tier];
          return (
            <div
              key={idx}
              className={`pixel-border p-2 text-xs ${rarity.cssClass}`}
              style={{ backgroundColor: '#1a1a2e' }}
              title={achievement.description}
            >
              <span>{TIER_EMOJI[achievement.tier]}</span>
              <span className="ml-1">{achievement.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
