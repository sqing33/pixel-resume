'use client';

import { useState } from 'react';
import type { CharacterSheet, Skill, SkillLevel } from '@/lib/types';
import { PRESET_SKILLS, SKILL_CATEGORIES } from '@/data/presetSkills';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

export default function StepSkills({ data, onUpdate }: Props) {
  const [selectedCategory, setSelectedCategory] = useState(SKILL_CATEGORIES[0]);
  const [customSkill, setCustomSkill] = useState('');
  const [customCategory, setCustomCategory] = useState('');

  const skills = data.skills || [];

  const addSkill = (name: string, category: string, level: SkillLevel = 3) => {
    if (skills.find(s => s.name === name)) return;
    onUpdate({ skills: [...skills, { name, category, level }] });
  };

  const removeSkill = (name: string) => {
    onUpdate({ skills: skills.filter(s => s.name !== name) });
  };

  const updateLevel = (name: string, level: SkillLevel) => {
    onUpdate({
      skills: skills.map(s => s.name === name ? { ...s, level } : s)
    });
  };

  const addCustomSkill = () => {
    if (!customSkill.trim()) return;
    addSkill(customSkill.trim(), customCategory || selectedCategory, 3);
    setCustomSkill('');
  };

  const categorySkills = PRESET_SKILLS.filter(s => s.category === selectedCategory);

  return (
    <div className="space-y-4">
      {/* 已有技能 */}
      {skills.length > 0 && (
        <div className="pixel-border p-3" style={{ backgroundColor: '#1a1a2e' }}>
          <div className="text-sm mb-2" style={{ color: '#8888aa' }}>已添加技能:</div>
          <div className="flex flex-wrap gap-2">
            {skills.map(skill => (
              <div
                key={skill.name}
                className="flex items-center gap-1 pixel-border px-2 py-1 text-xs"
                style={{ backgroundColor: '#16213e' }}
              >
                <span>{skill.name}</span>
                <select
                  value={skill.level}
                  onChange={e => updateLevel(skill.name, parseInt(e.target.value) as SkillLevel)}
                  className="bg-transparent text-xs"
                  style={{ color: '#e2b714' }}
                >
                  {[1, 2, 3, 4, 5].map(l => (
                    <option key={l} value={l}>{'★'.repeat(l)}</option>
                  ))}
                </select>
                <button
                  onClick={() => removeSkill(skill.name)}
                  className="ml-1"
                  style={{ color: '#ff4444' }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 类别选择 */}
      <div className="flex flex-wrap gap-1">
        {SKILL_CATEGORIES.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className="px-2 py-1 text-xs pixel-border"
            style={{
              backgroundColor: selectedCategory === cat ? '#e2b714' : '#1a1a2e',
              color: selectedCategory === cat ? '#1a1a2e' : '#8888aa',
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* 预设技能列表 */}
      <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
        {categorySkills.map(skill => {
          const added = skills.find(s => s.name === skill.name);
          return (
            <button
              key={skill.name}
              onClick={() => !added && addSkill(skill.name, skill.category)}
              disabled={!!added}
              className="p-2 text-xs text-center pixel-border"
              style={{
                backgroundColor: added ? '#5a5a8f' : '#1a1a2e',
                color: added ? '#8888aa' : '#ffffff',
                cursor: added ? 'not-allowed' : 'pointer',
              }}
            >
              {skill.name}
              {added && ' ✓'}
            </button>
          );
        })}
      </div>

      {/* 自定义技能 */}
      <div className="pixel-border p-3" style={{ backgroundColor: '#1a1a2e' }}>
        <div className="text-sm mb-2" style={{ color: '#8888aa' }}>添加自定义技能:</div>
        <div className="flex gap-2">
          <input
            type="text"
            value={customSkill}
            onChange={e => setCustomSkill(e.target.value)}
            placeholder="技能名称"
            className="flex-1 pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          />
          <select
            value={customCategory}
            onChange={e => setCustomCategory(e.target.value)}
            className="pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          >
            <option value="">选择类别</option>
            {SKILL_CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <button
            onClick={addCustomSkill}
            className="pixel-border px-3 py-1 text-sm"
            style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
          >
            添加
          </button>
        </div>
      </div>
    </div>
  );
}
