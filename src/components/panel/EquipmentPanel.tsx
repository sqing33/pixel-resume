'use client';

import type { Equipment } from '@/lib/types';
import { RARITIES } from '@/data/rarityColors';

const SLOT_EMOJI: Record<Equipment['slot'], string> = {
  mainHand: '🗡️',
  offHand: '🛡️',
  head: '👑',
  chest: '👕',
  boots: '🥾',
  ring: '💍',
  amulet: '📿',
};

const SLOT_NAMES: Record<Equipment['slot'], string> = {
  mainHand: '主武器',
  offHand: '副手',
  head: '头盔',
  chest: '护甲',
  boots: '靴子',
  ring: '戒指',
  amulet: '饰品',
};

export default function EquipmentPanel({ equipment }: { equipment: Equipment[] }) {
  const getEquipment = (slot: Equipment['slot']) =>
    equipment.find(e => e.slot === slot);

  return (
    <div>
      <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>⚔️ 装备栏</h3>
      <div className="space-y-1">
        {(Object.keys(SLOT_EMOJI) as Equipment['slot'][]).map(slot => {
          const item = getEquipment(slot);
          const rarity = item ? RARITIES[item.rarity] : null;

          return (
            <div
              key={slot}
              className="flex items-center gap-2 p-2 pixel-border-single"
              style={{ backgroundColor: '#1a1a2e' }}
            >
              <span className="text-lg">{SLOT_EMOJI[slot]}</span>
              <span className="text-xs w-16" style={{ color: '#8888aa' }}>
                {SLOT_NAMES[slot]}
              </span>
              {item ? (
                <span className={`flex-1 ${rarity?.cssClass}`} style={{ color: rarity?.color }}>
                  {item.name}
                </span>
              ) : (
                <span className="flex-1 text-xs" style={{ color: '#5a5a8f' }}>
                  空
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
