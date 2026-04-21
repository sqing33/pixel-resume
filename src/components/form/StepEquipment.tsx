'use client';

import { useState } from 'react';
import type { CharacterSheet, Equipment, ItemRarity } from '@/lib/types';
import type { EquipmentSlot } from '@/lib/types';
import { RARITY_LIST } from '@/data/rarityColors';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

const SLOT_INFO: Record<EquipmentSlot, { name: string; emoji: string; desc: string }> = {
  mainHand: { name: '主武器', emoji: '🗡️', desc: '主力编程语言/框架' },
  offHand: { name: '副手', emoji: '🛡️', desc: '主力 IDE/编辑器' },
  head: { name: '头盔', emoji: '👑', desc: '操作系统' },
  chest: { name: '护甲', emoji: '👕', desc: '版本管理工具' },
  boots: { name: '靴子', emoji: '🥾', desc: '部署/CI-CD 工具' },
  ring: { name: '戒指', emoji: '💍', desc: '效率工具' },
  amulet: { name: '饰品', emoji: '📿', desc: '设计/协作工具' },
};

const SLOTS: EquipmentSlot[] = ['mainHand', 'offHand', 'head', 'chest', 'boots', 'ring', 'amulet'];

export default function StepEquipment({ data, onUpdate }: Props) {
  const equipment = data.equipment || [];
  const [editingSlot, setEditingSlot] = useState<EquipmentSlot | null>(null);
  const [form, setForm] = useState({ name: '', rarity: 'common' as ItemRarity, yearsUsed: 1 });

  const getEquipment = (slot: EquipmentSlot) => equipment.find(e => e.slot === slot);

  const handleSave = (slot: EquipmentSlot) => {
    if (!form.name.trim()) return;
    const newEquipment = [
      ...equipment.filter(e => e.slot !== slot),
      { slot, name: form.name.trim(), rarity: form.rarity, yearsUsed: form.yearsUsed }
    ];
    onUpdate({ equipment: newEquipment });
    setEditingSlot(null);
    setForm({ name: '', rarity: 'common', yearsUsed: 1 });
  };

  const handleRemove = (slot: EquipmentSlot) => {
    onUpdate({ equipment: equipment.filter(e => e.slot !== slot) });
  };

  const startEdit = (slot: EquipmentSlot) => {
    const existing = getEquipment(slot);
    setForm({
      name: existing?.name || '',
      rarity: existing?.rarity || 'common',
      yearsUsed: existing?.yearsUsed || 1,
    });
    setEditingSlot(slot);
  };

  return (
    <div className="space-y-2">
      {SLOTS.map(slot => {
        const item = getEquipment(slot);
        const isEditing = editingSlot === slot;
        const rarity = item ? RARITY_LIST.find(r => r.id === item.rarity) : null;

        return (
          <div
            key={slot}
            className="flex items-center gap-2 p-2 pixel-border"
            style={{ backgroundColor: '#1a1a2e' }}
          >
            <span className="text-xl">{SLOT_INFO[slot].emoji}</span>
            <div className="flex-1">
              <div className="text-xs" style={{ color: '#8888aa' }}>
                {SLOT_INFO[slot].name}
              </div>
              <div className="text-xs" style={{ color: '#5a5a8f' }}>
                {SLOT_INFO[slot].desc}
              </div>
            </div>

            {isEditing ? (
              <div className="flex-1 flex gap-2">
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                  placeholder="装备名称"
                  className="flex-1 pixel-border px-2 py-1 text-sm"
                  style={{ backgroundColor: '#16213e' }}
                  autoFocus
                />
                <select
                  value={form.rarity}
                  onChange={e => setForm({ ...form, rarity: e.target.value as ItemRarity })}
                  className="pixel-border px-2 py-1 text-sm"
                  style={{ backgroundColor: '#16213e' }}
                >
                  {RARITY_LIST.map(r => (
                    <option key={r.id} value={r.id}>{r.name}</option>
                  ))}
                </select>
                <select
                  value={form.yearsUsed}
                  onChange={e => setForm({ ...form, yearsUsed: parseInt(e.target.value) })}
                  className="pixel-border px-2 py-1 text-sm"
                  style={{ backgroundColor: '#16213e' }}
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(y => (
                    <option key={y} value={y}>{y}年</option>
                  ))}
                </select>
                <button
                  onClick={() => handleSave(slot)}
                  className="pixel-border px-2 py-1 text-sm"
                  style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
                >
                  保存
                </button>
                <button
                  onClick={() => setEditingSlot(null)}
                  className="pixel-border px-2 py-1 text-sm"
                  style={{ backgroundColor: '#5a5a8f' }}
                >
                  取消
                </button>
              </div>
            ) : (
              <>
                {item ? (
                  <>
                    <span className={`flex-1 ${rarity?.cssClass}`} style={{ color: rarity?.color }}>
                      {item.name}
                    </span>
                    <span className="text-xs" style={{ color: '#5a5a8f' }}>
                      {item.yearsUsed}年
                    </span>
                    <button
                      onClick={() => startEdit(slot)}
                      className="pixel-border px-2 py-1 text-xs"
                      style={{ backgroundColor: '#16213e' }}
                    >
                      编辑
                    </button>
                    <button
                      onClick={() => handleRemove(slot)}
                      className="pixel-border px-2 py-1 text-xs"
                      style={{ backgroundColor: '#5a5a8f', color: '#ff4444' }}
                    >
                      移除
                    </button>
                  </>
                ) : (
                  <>
                    <span className="flex-1 text-sm" style={{ color: '#5a5a8f' }}>
                      空
                    </span>
                    <button
                      onClick={() => startEdit(slot)}
                      className="pixel-border px-2 py-1 text-xs"
                      style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
                    >
                      + 添加
                    </button>
                  </>
                )}
              </>
            )}
          </div>
        );
      })}
    </div>
  );
}
