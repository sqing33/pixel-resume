'use client';

import { useState } from 'react';
import type { CharacterSheet, Quest, QuestType } from '@/lib/types';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

const QUEST_TYPES: { type: QuestType; name: string; emoji: string }[] = [
  { type: 'main', name: '主线任务', emoji: '⭐⭐⭐' },
  { type: 'side', name: '支线任务', emoji: '⭐⭐' },
  { type: 'daily', name: '日常任务', emoji: '⭐' },
  { type: 'raid', name: '团队副本', emoji: '⭐⭐⭐⭐' },
];

const emptyQuest: Quest = {
  type: 'main',
  title: '',
  patron: '',
  startDate: '',
  endDate: '',
  difficulty: 3,
  description: [''],
  rewards: '',
};

export default function StepQuests({ data, onUpdate }: Props) {
  const quests = data.quests || [];
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [form, setForm] = useState<Quest>(emptyQuest);

  const handleSave = () => {
    if (!form.title.trim() || !form.patron.trim()) {
      alert('请填写任务名称和委托方');
      return;
    }
    const validDesc = form.description.filter(d => d.trim());
    const newQuest: Quest = { ...form, description: validDesc.length > 0 ? validDesc : [''] };

    if (editingIdx !== null) {
      const newQuests = [...quests];
      newQuests[editingIdx] = newQuest;
      onUpdate({ quests: newQuests });
    } else {
      onUpdate({ quests: [...quests, newQuest] });
    }
    setEditingIdx(null);
    setForm(emptyQuest);
  };

  const handleEdit = (idx: number) => {
    setForm(quests[idx]);
    setEditingIdx(idx);
  };

  const handleDelete = (idx: number) => {
    onUpdate({ quests: quests.filter((_, i) => i !== idx) });
    if (editingIdx === idx) {
      setEditingIdx(null);
      setForm(emptyQuest);
    }
  };

  const updateDesc = (idx: number, value: string) => {
    const newDesc = [...form.description];
    newDesc[idx] = value;
    setForm({ ...form, description: newDesc });
  };

  const addDesc = () => {
    setForm({ ...form, description: [...form.description, ''] });
  };

  return (
    <div className="space-y-4">
      {/* 已有任务 */}
      {quests.map((quest, idx) => (
        <div key={idx} className="pixel-border p-3" style={{ backgroundColor: '#1a1a2e' }}>
          <div className="flex items-center gap-2 mb-1">
            <span style={{ color: '#e2b714' }}>{QUEST_TYPES.find(q => q.type === quest.type)?.emoji}</span>
            <span className="font-bold">{quest.title}</span>
          </div>
          <div className="text-xs mb-2" style={{ color: '#8888aa' }}>
            {quest.patron} · {quest.startDate} - {quest.endDate || '进行中'}
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => handleEdit(idx)}
              className="pixel-border px-2 py-1 text-xs"
              style={{ backgroundColor: '#16213e' }}
            >
              编辑
            </button>
            <button
              onClick={() => handleDelete(idx)}
              className="pixel-border px-2 py-1 text-xs"
              style={{ backgroundColor: '#5a5a8f', color: '#ff4444' }}
            >
              删除
            </button>
          </div>
        </div>
      ))}

      {/* 添加/编辑表单 */}
      <div className="pixel-border p-4 space-y-3" style={{ backgroundColor: '#1a1a2e' }}>
        <div className="text-sm font-bold" style={{ color: '#e2b714' }}>
          {editingIdx !== null ? '编辑任务' : '添加新任务'}
        </div>

        {/* 任务类型 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>任务类型</label>
          <div className="flex gap-2">
            {QUEST_TYPES.map(qt => (
              <button
                key={qt.type}
                onClick={() => setForm({ ...form, type: qt.type })}
                className="pixel-border px-2 py-1 text-xs"
                style={{
                  backgroundColor: form.type === qt.type ? '#e2b714' : '#16213e',
                  color: form.type === qt.type ? '#1a1a2e' : '#8888aa',
                }}
              >
                {qt.emoji} {qt.name}
              </button>
            ))}
          </div>
        </div>

        {/* 任务名称 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>任务名称</label>
          <input
            type="text"
            value={form.title}
            onChange={e => setForm({ ...form, title: e.target.value })}
            placeholder="如：构建高可用交易系统"
            className="w-full pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          />
        </div>

        {/* 委托方 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>委托方 (公司)</label>
          <input
            type="text"
            value={form.patron}
            onChange={e => setForm({ ...form, patron: e.target.value })}
            placeholder="公司名称"
            className="w-full pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          />
        </div>

        {/* 时间 */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>开始时间</label>
            <input
              type="text"
              value={form.startDate}
              onChange={e => setForm({ ...form, startDate: e.target.value })}
              placeholder="2022.03"
              className="w-full pixel-border px-2 py-1 text-sm"
              style={{ backgroundColor: '#16213e' }}
            />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>结束时间</label>
            <input
              type="text"
              value={form.endDate}
              onChange={e => setForm({ ...form, endDate: e.target.value })}
              placeholder="2024.06 (空=进行中)"
              className="w-full pixel-border px-2 py-1 text-sm"
              style={{ backgroundColor: '#16213e' }}
            />
          </div>
        </div>

        {/* 难度 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>难度评级: {'⭐'.repeat(form.difficulty)}</label>
          <input
            type="range"
            min="1"
            max="5"
            value={form.difficulty}
            onChange={e => setForm({ ...form, difficulty: parseInt(e.target.value) })}
            className="w-full"
          />
        </div>

        {/* 描述 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>职责/成就</label>
          {form.description.map((desc, idx) => (
            <input
              key={idx}
              type="text"
              value={desc}
              onChange={e => updateDesc(idx, e.target.value)}
              placeholder="· 描述成就"
              className="w-full pixel-border px-2 py-1 text-sm mb-1"
              style={{ backgroundColor: '#16213e' }}
            />
          ))}
          <button onClick={addDesc} className="pixel-border px-2 py-1 text-xs" style={{ backgroundColor: '#16213e' }}>
            + 添加描述
          </button>
        </div>

        {/* 奖励 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>奖励 (如 EXP+800 Gold+50000)</label>
          <input
            type="text"
            value={form.rewards}
            onChange={e => setForm({ ...form, rewards: e.target.value })}
            placeholder="奖励内容"
            className="w-full pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          />
        </div>

        {/* 操作按钮 */}
        <div className="flex gap-2">
          <button
            onClick={handleSave}
            className="pixel-border px-4 py-2 font-bold"
            style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
          >
            {editingIdx !== null ? '保存修改' : '添加任务'}
          </button>
          {editingIdx !== null && (
            <button
              onClick={() => { setEditingIdx(null); setForm(emptyQuest); }}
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
