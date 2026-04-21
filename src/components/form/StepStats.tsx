'use client';

import { useMemo } from 'react';
import type { CharacterSheet, Stats } from '@/lib/types';
import { getBaseStatPoints, getTotalStatPoints, getRemainingStatPoints } from '@/lib/levelCalc';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

const STAT_NAMES: Record<keyof Stats, { name: string; color: string }> = {
  str: { name: '力量 STR', color: '#ff6666' },
  int: { name: '智力 INT', color: '#6666ff' },
  dex: { name: '敏捷 DEX', color: '#66ff66' },
  con: { name: '体质 CON', color: '#ffaa66' },
  wis: { name: '智慧 WIS', color: '#66ffff' },
  cha: { name: '魅力 CHA', color: '#ff66ff' },
};

export default function StepStats({ data, onUpdate }: Props) {
  const stats = data.stats || { str: 10, int: 10, dex: 10, con: 10, wis: 10, cha: 10 };
  const level = data.level || 1;
  const basePoints = getBaseStatPoints(level);
  const usedPoints = getTotalStatPoints(stats);
  const remaining = basePoints - usedPoints;

  const updateStat = (stat: keyof Stats, value: number) => {
    const newStats = { ...stats, [stat]: Math.min(20, Math.max(1, value)) };
    onUpdate({ stats: newStats });
  };

  const radarPoints = useMemo(() => {
    const max = 20;
    const center = 100;
    const radius = 80;
    const stats_values = [
      stats.str / max,
      stats.int / max,
      stats.dex / max,
      stats.con / max,
      stats.wis / max,
      stats.cha / max,
    ];

    return stats_values.map((val, i) => {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      return {
        x: center + radius * val * Math.cos(angle),
        y: center + radius * val * Math.sin(angle),
      };
    });
  }, [stats]);

  const pathD = radarPoints
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ') + ' Z';

  return (
    <div className="space-y-4">
      {/* 剩余点数 */}
      <div className="pixel-border p-3 text-center" style={{ backgroundColor: '#1a1a2e' }}>
        <div className="text-sm" style={{ color: '#8888aa' }}>
          可分配点数
        </div>
        <div className="text-2xl font-bold" style={{ color: remaining > 0 ? '#e2b714' : remaining < 0 ? '#ff4444' : '#1eff00' }}>
          {remaining}
        </div>
        <div className="text-xs" style={{ color: '#5a5a8f' }}>
          基础 {basePoints} = 40 + Lv.{level} × 2 | 已使用 {usedPoints}
        </div>
      </div>

      {/* 雷达图预览 */}
      <div className="flex justify-center">
        <svg width="200" height="200" viewBox="0 0 200 200" className="pixel-border" style={{ backgroundColor: '#1a1a2e' }}>
          {/* 背景网格 */}
          {[1, 2, 3, 4].map(r => (
            <polygon
              key={r}
              points={[0,1,2,3,4,5].map(i => {
                const angle = (Math.PI / 3) * i - Math.PI / 2;
                const radius = 20 * r;
                return `${100 + radius * Math.cos(angle)},${100 + radius * Math.sin(angle)}`;
              }).join(' ')}
              fill="none"
              stroke="#5a5a8f"
              strokeWidth="1"
            />
          ))}
          {/* 轴线 */}
          {[0,1,2,3,4,5].map(i => {
            const angle = (Math.PI / 3) * i - Math.PI / 2;
            return (
              <line
                key={i}
                x1="100"
                y1="100"
                x2={100 + 80 * Math.cos(angle)}
                y2={100 + 80 * Math.sin(angle)}
                stroke="#5a5a8f"
                strokeWidth="1"
              />
            );
          })}
          {/* 数据区域 */}
          <path
            d={pathD}
            fill="rgba(226, 183, 20, 0.3)"
            stroke="#e2b714"
            strokeWidth="2"
          />
          {/* 顶点 */}
          {radarPoints.map((p, i) => (
            <circle key={i} cx={p.x} cy={p.y} r="4" fill="#e2b714" />
          ))}
        </svg>
      </div>

      {/* 属性滑块 */}
      <div className="space-y-3">
        {(Object.keys(stats) as (keyof Stats)[]).map(stat => (
          <div key={stat}>
            <div className="flex justify-between text-sm mb-1">
              <span style={{ color: STAT_NAMES[stat].color }}>{STAT_NAMES[stat].name}</span>
              <span style={{ color: '#e2b714' }}>{stats[stat]}</span>
            </div>
            <input
              type="range"
              min="1"
              max="20"
              value={stats[stat]}
              onChange={e => updateStat(stat, parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        ))}
      </div>

      {/* HP/MP 自评 */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1" style={{ color: '#8888aa' }}>
            HP (抗压能力) {data.hp || 1}/5
          </label>
          <input
            type="range"
            min="1"
            max="5"
            value={data.hp || 1}
            onChange={e => onUpdate({ hp: parseInt(e.target.value) })}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm mb-1" style={{ color: '#8888aa' }}>
            MP (创造力) {data.mp || 1}/5
          </label>
          <input
            type="range"
            min="1"
            max="5"
            value={data.mp || 1}
            onChange={e => onUpdate({ mp: parseInt(e.target.value) })}
            className="w-full"
          />
        </div>
      </div>
    </div>
  );
}
