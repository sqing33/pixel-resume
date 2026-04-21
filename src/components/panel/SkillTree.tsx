'use client';

import type { Skill } from '@/lib/types';
import { SKILL_CATEGORIES } from '@/data/presetSkills';

interface Props {
  skills: Skill[];
}

export default function SkillTree({ skills }: Props) {
  // 按类别分组
  const grouped = SKILL_CATEGORIES.reduce((acc, cat) => {
    acc[cat] = skills.filter(s => s.category === cat);
    return acc;
  }, {} as Record<string, Skill[]>);

  const renderStars = (level: number) => {
    return '★'.repeat(level) + '☆'.repeat(5 - level);
  };

  return (
    <div className="pixel-border p-4 space-y-4" style={{ backgroundColor: '#1a1a2e' }}>
      {SKILL_CATEGORIES.map(category => {
        const categorySkills = grouped[category];
        if (!categorySkills || categorySkills.length === 0) return null;

        return (
          <div key={category}>
            <div className="text-sm font-bold mb-1" style={{ color: '#e2b714' }}>
              {category}
            </div>
            <div className="flex flex-wrap gap-2">
              {categorySkills.map((skill, idx) => (
                <div
                  key={idx}
                  className="pixel-border-single px-2 py-1 text-xs"
                  style={{ backgroundColor: '#16213e' }}
                >
                  <span>{skill.name}</span>
                  <span className="ml-1" style={{ color: '#e2b714' }}>
                    {renderStars(skill.level)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
      {skills.length === 0 && (
        <div className="text-center py-4" style={{ color: '#5a5a8f' }}>
          暂无技能
        </div>
      )}
    </div>
  );
}
