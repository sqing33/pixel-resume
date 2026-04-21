'use client';

import { useState } from 'react';
import type { CharacterSheet, InventoryItem, InventoryItemType } from '@/lib/types';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

const ITEM_TYPES: { type: InventoryItemType; name: string; emoji: string }[] = [
  { type: 'scroll', name: '卷轴 (博客)', emoji: '📜' },
  { type: 'map', name: '地图 (GitHub)', emoji: '🗺️' },
  { type: 'gem', name: '宝石 (项目)', emoji: '💎' },
  { type: 'letter', name: '信件 (联系)', emoji: '📮' },
  { type: 'pigeon', name: '信鸽 (社交)', emoji: '🐦' },
];

const emptyItem: InventoryItem = {
  type: 'scroll',
  name: '',
  url: '',
  description: '',
};

export default function StepInventory({ data, onUpdate }: Props) {
  const items = data.inventory || [];
  const [editingIdx, setEditingIdx] = useState<number | null>(null);
  const [form, setForm] = useState<InventoryItem>(emptyItem);

  const handleSave = () => {
    if (!form.name.trim()) {
      alert('请填写物品名称');
      return;
    }
    if (editingIdx !== null) {
      const newItems = [...items];
      newItems[editingIdx] = form;
      onUpdate({ inventory: newItems });
    } else {
      onUpdate({ inventory: [...items, form] });
    }
    setEditingIdx(null);
    setForm(emptyItem);
  };

  const handleEdit = (idx: number) => {
    setForm(items[idx]);
    setEditingIdx(idx);
  };

  const handleDelete = (idx: number) => {
    onUpdate({ inventory: items.filter((_, i) => i !== idx) });
    if (editingIdx === idx) {
      setEditingIdx(null);
      setForm(emptyItem);
    }
  };

  return (
    <div className="space-y-4">
      {/* 已有物品 */}
      {items.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {items.map((item, idx) => {
            const typeInfo = ITEM_TYPES.find(t => t.type === item.type);
            return (
              <div
                key={idx}
                className="pixel-border p-2 text-xs"
                style={{ backgroundColor: '#1a1a2e' }}
              >
                <span>{typeInfo?.emoji}</span>
                <span className="ml-1">{item.name}</span>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2"
                    style={{ color: '#0070dd' }}
                  >
                    🔗
                  </a>
                )}
                <button onClick={() => handleEdit(idx)} className="ml-2" style={{ color: '#8888aa' }}>编辑</button>
                <button onClick={() => handleDelete(idx)} className="ml-1" style={{ color: '#ff4444' }}>×</button>
              </div>
            );
          })}
        </div>
      )}

      {/* 添加表单 */}
      <div className="pixel-border p-4 space-y-3" style={{ backgroundColor: '#1a1a2e' }}>
        <div className="text-sm font-bold" style={{ color: '#e2b714' }}>
          {editingIdx !== null ? '编辑物品' : '添加新物品'}
        </div>

        {/* 类型 */}
        <div className="flex flex-wrap gap-2">
          {ITEM_TYPES.map(t => (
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
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>物品名称</label>
          <input
            type="text"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            placeholder="如：我的技术博客"
            className="w-full pixel-border px-2 py-1 text-sm"
            style={{ backgroundColor: '#16213e' }}
          />
        </div>

        {/* 链接 */}
        <div>
          <label className="block text-xs mb-1" style={{ color: '#8888aa' }}>链接 URL</label>
          <input
            type="url"
            value={form.url || ''}
            onChange={e => setForm({ ...form, url: e.target.value })}
            placeholder="https://..."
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
            placeholder="简短描述"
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
              onClick={() => { setEditingIdx(null); setForm(emptyItem); }}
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
