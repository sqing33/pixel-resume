'use client';

import { useState } from 'react';
import type { CharacterSheet, Achievement, AchievementTier } from '@/lib/types';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

const TIERS: { tier: AchievementTier; name: string; emoji: string }[] = [
  { tier: 'legendary', name: '传说成就', emoji: '🏆' },
  { tier: 'epic', name: '史诗成就', emoji: '🥇' },
  { tier: 'rare', name: '稀有成就', emoji: '🎖️' },
  { tier: 'common', name: '普通成就', emoji: '📛' },
];

const emptyAchievement: Achievement = {
  name: '',
  tier: 'common',
  date: '',
  description: '',
};

export default function StepAchievements({ data, onUpdate }: Props) {
  const achievements = data.achievements || [];
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [form, setForm] = useState<Achievement>(emptyAchievement);

  const handleSave = () => {
    if (!form.name.trim()) {
      alert('请填写成就名称');
      return;
    }
    if (editingIdx !== null) {
      const newAchievements = [...achievements];
      newAchievements[editingIdx] = form;
      onUpdate({ achievements: newAchievements });
    } else {
      onUpdate({ achievements: [...achievements, form] });
    }
    setEditingIdx(null);
    setForm(emptyAchievement);
  };

  const handleEdit = (idx: number) => {
    setForm(achievements[idx]);
    setEditingIdx(idx);
  };

  const handleDelete = (idx: number) => {
    onUpdate({ achievements: achievements.filter((_, i) => i !== idx) });
    if (editingIdx === idx) {
      setEditingIdx(null);
      setForm(emptyAchievement);
    }
  };

  return (
    <div className="space-y-4">
      {/* 已有成就 */}
      {achievements.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {achievements.map((ach, idx) => {
            const tier = TIERS.find(t => t.tier === ach.tier);
            return (
              <div
                key={idx}
                className="pixel-border p-2 text-xs"
                style={{ backgroundColor: '#1a1a2e' }}
              >
                <span>{tier?.emoji}</span>
                <span className="ml-1">{ach.name}</span>
                <span className="ml-2" style={{ color: '#5a5a8f' }}>{ach.date}</span>
                <button
                  onClick={() => handleEdit(idx)}
                  className="ml-2"
                  style={{ color: '#8888aa' }}
                >
                  编辑
                </button>
                <button
                  onClick={() => handleDelete(idx)}
                  className="ml-1"
                  style={{ color: '#ff4444' }}
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* 添加表单 */}
      <div className="pixel-border p-4 space-y-3" style={{ backgroundColor: '#1a1a2e' }}>
        <div className="text-sm font-bold" style={{ color: '#e2b714' }}>
          {editingIdx !== null ? '编辑成就' : '添加新成就'}
        </div>

        {/* 成就类型 */}
        <div className="flex gap-2">
          {TIERS.map(t => (
            <button
              key={t.tier}
              onClick={() => setForm({ ...form, tier: t.tier })}
              className="pixel-border px-2 py-1 text-xs"
              style={{
                backgroundColor: form.tier === t.tier ? '#e2b714' : '#16213e',
                color: form.tier === t.tier ? '#1a1a2e' : '#8888aa',
              }}
            >
              {t.emoji} {t.name}
            </button>
          ))}
        </div>

        {/* 成就名称 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>成就名称</label>
          <input
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="如：AWS Solutions Architect"
            className="w-full pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          />
        </div>

        {/* 获得时间 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>获得时间</label>
          <input
            type="text"
            value={form.date}
            onChange={e => setForm({ ...form, date: e.target.value })}
            placeholder="2024.01"
            className="w-full pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          />
        </div>

        {/* 描述 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>描述 (可选)</label>
          <input
            type="text"
            value={form.description || ''}
            onChange={e => setForm({ ...form, description: e.target.value })}
            placeholder="成就描述"
            className="w-full pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          />
        </div>

        {/* 按钮 */}
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="pixel-border px-4 py-2 font-bold"
            style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
          >
            {editingIdx !== null ? '保存' : '添加'}
          </button>
          {editingIdx !== null && (
            <button
              onClick={() => { setEditingIdx(null); setForm(emptyAchievement); }}
              className="pixel-border px-4 py-2"
              style={{ backgroundColor: '#5a5a8f' }}
            >
              取消
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
