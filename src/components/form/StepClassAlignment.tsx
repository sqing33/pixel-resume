'use client';

import type { CharacterSheet, CharacterClass, Alignment } from '@/lib/types';
import { CLASS_LIST } from '@/data/classes';
import { ALIGNMENT_LIST } from '@/data/alignments';
import { yearsToLevel } from '@/lib/levelCalc';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

export default function StepClassAlignment({ data, onUpdate }: Props) {
  const handleYearsChange = (years: number) => {
    onUpdate({ level: yearsToLevel(years) });
  };

  const years = data.level ? data.level - 1 : 0;

  return (
    <div className="space-y-6">
      {/* 主职业 */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#8888aa' }}>
          主职业 <span style={{ color: '#ff4444' }}>*</span>
        </label>
        <div className="grid grid-cols-4 gap-2">
          {CLASS_LIST.map(cls => (
            <button
              key={cls.id}
              onClick={() => onUpdate({ primaryClass: cls.id })}
              className="p-2 text-center pixel-border"
              style={{
                backgroundColor: data.primaryClass === cls.id ? '#e2b714' : '#1a1a2e',
              }}
            >
              <div className="text-2xl">{cls.emoji}</div>
              <div className="text-xs mt-1" style={{
                color: data.primaryClass === cls.id ? '#1a1a2e' : '#8888aa',
              }}>
                {cls.name}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 副职业 */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#8888aa' }}>
          副职业 (可选)
        </label>
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => onUpdate({ secondaryClass: undefined })}
            className="px-3 py-1 text-sm pixel-border"
            style={{
              backgroundColor: !data.secondaryClass ? '#5a5a8f' : '#1a1a2e',
              color: !data.secondaryClass ? '#fff' : '#8888aa',
            }}
          >
            无
          </button>
          {CLASS_LIST.filter(cls => cls.id !== data.primaryClass).map(cls => (
            <button
              key={cls.id}
              onClick={() => onUpdate({ secondaryClass: cls.id })}
              className="px-3 py-1 text-sm pixel-border"
              style={{
                backgroundColor: data.secondaryClass === cls.id ? '#e2b714' : '#1a1a2e',
                color: data.secondaryClass === cls.id ? '#1a1a2e' : '#8888aa',
              }}
            >
              {cls.emoji} {cls.name}
            </button>
          ))}
        </div>
      </div>

      {/* 阵营 */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#8888aa' }}>
          阵营 <span style={{ color: '#ff4444' }}>*</span>
        </label>
        <div className="grid grid-cols-3 gap-1">
          {ALIGNMENT_LIST.map(align => (
            <button
              key={align.id}
              onClick={() => onUpdate({ alignment: align.id })}
              className="p-2 text-center pixel-border text-xs"
              style={{
                backgroundColor: data.alignment === align.id ? '#e2b714' : '#1a1a2e',
                color: data.alignment === align.id ? '#1a1a2e' : '#8888aa',
              }}
            >
              <div>{align.shortName}</div>
              <div className="mt-1">{align.name}</div>
            </button>
          ))}
        </div>
        {data.alignment && (
          <div className="mt-2 text-xs p-2 pixel-border" style={{ backgroundColor: '#1a1a2e' }}>
            <span style={{ color: '#e2b714' }}>{ALIGNMENT_LIST.find(a => a.id === data.alignment)?.workStyle}</span>
          </div>
        )}
      </div>

      {/* 工作年限 */}
      <div>
        <label className="block text-sm mb-1" style={{ color: '#8888aa' }}>
          工作年限: {years} 年 → Lv.{data.level || 1}
        </label>
        <input
          type="range"
          min="0"
          max="30"
          value={years}
          onChange={e => handleYearsChange(parseInt(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs mt-1" style={{ color: '#5a5a8f' }}>
          <span>应届 Lv.1</span>
          <span>30年 Lv.31</span>
        </div>
      </div>
    </div>
  );
}
