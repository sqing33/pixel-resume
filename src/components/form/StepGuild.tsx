'use client';

import { useState } from 'react';
import type { CharacterSheet, Guild, GuildType, GuildSize } from '@/lib/types';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

const GUILD_TYPES: { type: GuildType; name: string; emoji: string }[] = [
  { type: 'training', name: '训练营 (教育)', emoji: '🎓' },
  { type: 'guild', name: '公会 (公司)', emoji: '🏛️' },
  { type: 'association', name: '冒险者协会 (社区)', emoji: '🌐' },
];

const SIZES: { size: GuildSize; name: string }[] = [
  { size: 'small', name: '小型冒险团' },
  { size: 'medium', name: '中型佣兵团' },
  { size: 'large', name: '大型骑士团' },
  { size: 'legendary', name: '传说级公会' },
];

const emptyGuild: Guild = {
  name: '',
  role: '',
  startDate: '',
  endDate: '',
  type: 'training',
  size: undefined,
};

export default function StepGuild({ data, onUpdate }: Props) {
  const guilds = data.guilds || [];
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [form, setForm] = useState<Guild>(emptyGuild);

  const handleSave = () => {
    if (!form.name.trim()) {
      alert('请填写名称');
      return;
    }
    if (editingIdx !== null) {
      const newGuilds = [...guilds];
      newGuilds[editingIdx] = form;
      onUpdate({ guilds: newGuilds });
    } else {
      onUpdate({ guilds: [...guilds, form] });
    }
    setEditingIdx(null);
    setForm(emptyGuild);
  };

  const handleEdit = (idx: number) => {
    setForm(guilds[idx]);
    setEditingIdx(idx);
  };

  const handleDelete = (idx: number) => {
    onUpdate({ guilds: guilds.filter((_, i) => i !== idx) });
    if (editingIdx === idx) {
      setEditingIdx(null);
      setForm(emptyGuild);
    }
  };

  return (
    <div className="space-y-4">
      {/* 已有公会 */}
      {guilds.map((guild, idx) => {
        const typeInfo = GUILD_TYPES.find(t => t.type === guild.type);
        return (
          <div key={idx} className="pixel-border p-3" style={{ backgroundColor: '#1a1a2e' }}>
            <div className="flex items-center gap-2 mb-1">
              <span>{typeInfo?.emoji}</span>
              <span className="font-bold">{guild.name}</span>
            </div>
            <div className="text-xs mb-1" style={{ color: '#8888aa' }}>
              {guild.role}
            </div>
            <div className="text-xs" style={{ color: '#5a5a8f' }}>
              {guild.startDate} - {guild.endDate || '现在'}
              {guild.size && ` · ${SIZES.find(s => s.size === guild.size)?.name}`}
            </div>
            <div className="flex gap-2 mt-2">
              <button onClick={() => handleEdit(idx)} className="pixel-border px-2 py-1 text-xs" style={{ backgroundColor: '#16213e' }}>
                编辑
              </button>
              <button onClick={() => handleDelete(idx)} className="pixel-border px-2 py-1 text-xs" style={{ backgroundColor: '#5a5a8f', color: '#ff4444' }}>
                删除
              </button>
            </div>
          </div>
        );
      })}

      {/* 添加表单 */}
      <div className="pixel-border p-4 space-y-3" style={{ backgroundColor: '#1a1a2e' }}>
        <div className="text-sm font-bold" style={{ color: '#e2b714' }}>
          {editingIdx !== null ? '编辑' : '添加新'}公会/训练营
        </div>

        {/* 类型 */}
        <div className="flex gap-2">
          {GUILD_TYPES.map(t => (
            <button
              key={t.type}
              onClick={() => setForm({ ...form, type: t.type })}
              className="pixel-border px-2 py-1 text-xs"
              style={{
                backgroundColor: form.type === t.type ? '#e2b714' : '#16213e',
                color: form.type === t.type ? '#1a1a2e' : '#8888aa',
              }}
            >
              {t.emoji} {t.name}
            </button>
          ))}
        </div>

        {/* 名称 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>名称</label>
          <input
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder={form.type === 'training' ? 'XX大学' : form.type === 'guild' ? '公司名称' : '社区名称'}
            className="w-full pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          />
        </div>

        {/* 角色/专业 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>{form.type === 'training' ? '专业' : '职位'}</label>
          <input
            type="text"
            value={form.role}
            onChange={e => setForm({ ...form, role: e.target.value })}
            placeholder={form.type === 'training' ? '计算机科学' : '前端工程师'}
            className="w-full pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          />
        </div>

        {/* 时间 */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>开始</label>
            <input
              type="text"
              value={form.startDate}
              onChange={e => setForm({ ...form, startDate: e.target.value })}
              placeholder="2016.09"
              className="w-full pixel-border px-2 py-1 text-sm"
              style={{ backgroundColor: '#16213e' }}
            />
          </div>
          <div>
            <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>结束</label>
            <input
              type="text"
              value={form.endDate}
              onChange={e => setForm({ ...form, endDate: e.target.value })}
              placeholder="空=现在"
              className="w-full pixel-border px-2 py-1 text-sm"
              style={{ backgroundColor: '#16213e' }}
            />
          </div>
        </div>

        {/* 规模 (仅公会) */}
        {form.type === 'guild' && (
          <div>
            <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>公会规模</label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setForm({ ...form, size: undefined })}
                className="pixel-border px-2 py-1 text-xs"
                style={{
                  backgroundColor: !form.size ? '#5a5a8f' : '#16213e',
                  color: !form.size ? '#fff' : '#8888aa',
                }}
              >
                无
              </button>
              {SIZES.map(s => (
                <button
                  key={s.size}
                  onClick={() => setForm({ ...form, size: s.size })}
                  className="pixel-border px-2 py-1 text-xs"
                  style={{
                    backgroundColor: form.size === s.size ? '#e2b714' : '#16213e',
                    color: form.size === s.size ? '#1a1a2e' : '#8888aa',
                  }}
                >
                  {s.name}
                </button>
              ))}
            </div>
          </div>
        )}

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
              onClick={() => { setEditingIdx(null); setForm(emptyGuild); }}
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
