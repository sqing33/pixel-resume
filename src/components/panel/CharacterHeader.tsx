'use client';

import type { CharacterSheet } from '@/lib/types';
import { CLASSES } from '@/data/classes';
import { ALIGNMENTS } from '@/data/alignments';
import { levelToYears, getHpWidth, getMpWidth } from '@/lib/levelCalc';
import { PRESET_AVATARS } from '@/lib/levelCalc';

interface Props {
  data: CharacterSheet;
}

export default function CharacterHeader({ data }: Props) {
  const primaryClass = CLASSES[data.primaryClass];
  const secondaryClass = data.secondaryClass ? CLASSES[data.secondaryClass] : null;
  const alignment = ALIGNMENTS[data.alignment];
  const avatar = PRESET_AVATARS.find(a => a.id === data.avatar) || PRESET_AVATARS[0];

  return (
    <div className="flex flex-col md:flex-row gap-4">
      {/* 头像 */}
      <div
        className="w-24 h-24 flex items-center justify-center text-5xl pixel-border flex-shrink-0"
        style={{ backgroundColor: '#1a1a2e' }}
      >
        {avatar.emoji}
      </div>

      {/* 基本信息 */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-2xl font-bold" style={{ color: '#e2b714' }}>
            {data.name || '未命名'}
          </span>
          <span className="pixel-border px-2 py-0.5 text-sm" style={{ backgroundColor: '#1a1a2e' }}>
            Lv.{data.level}
          </span>
        </div>

        <div className="text-lg mb-1" style={{ color: '#8888aa' }}>
          ★ {data.title || '无称号'} ★
        </div>

        <div className="text-sm mb-1">
          职业: {primaryClass.emoji} {primaryClass.name}
          {secondaryClass && ` / ${secondaryClass.emoji} ${secondaryClass.name}`}
        </div>

        <div className="text-sm mb-2">
          阵营: [{alignment.shortName}] {alignment.name}
          <span className="ml-2" style={{ color: '#5a5a8f' }}>({alignment.workStyle})</span>
        </div>

        {/* HP 条 */}
        <div className="mb-1">
          <div className="text-xs mb-0.5 flex justify-between">
            <span style={{ color: '#ff6666' }}>HP</span>
            <span>{data.hp * 50}/{data.hp * 50}</span>
          </div>
          <div className="h-3 pixel-border" style={{ backgroundColor: '#1a1a2e' }}>
            <div
              className="h-full progress-bar-fill"
              style={{ width: `${getHpWidth(data.hp)}%`, backgroundColor: '#ff4444' }}
            />
          </div>
        </div>

        {/* MP 条 */}
        <div className="mb-1">
          <div className="text-xs mb-0.5 flex justify-between">
            <span style={{ color: '#6666ff' }}>MP</span>
            <span>{data.mp * 50}/{data.mp * 50}</span>
          </div>
          <div className="h-3 pixel-border" style={{ backgroundColor: '#1a1a2e' }}>
            <div
              className="h-full progress-bar-fill"
              style={{ width: `${getMpWidth(data.mp)}%`, backgroundColor: '#4444ff' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
