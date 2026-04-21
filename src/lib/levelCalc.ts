import type { Stats, CharacterSheet } from './types';

// 根据等级计算基础属性点总数
export function getBaseStatPoints(level: number): number {
  return 40 + level * 2;
}

// 计算当前总属性点
export function getTotalStatPoints(stats: Stats): number {
  return stats.str + stats.int + stats.dex + stats.con + stats.wis + stats.cha;
}

// 计算属性点剩余
export function getRemainingStatPoints(stats: Stats, level: number): number {
  return getBaseStatPoints(level) - getTotalStatPoints(stats);
}

// 根据等级计算 EXP 阈值 (升级所需 EXP)
export function getExpForNextLevel(level: number): number {
  return Math.floor(100 * Math.pow(1.5, level));
}

// 计算当前等级总 EXP
export function getTotalExp(level: number): number {
  let total = 0;
  for (let i = 1; i < level; i++) {
    total += getExpForNextLevel(i);
  }
  return total;
}

// 根据工作年限计算等级 (0年 = Lv.1, 1年 = Lv.2, ...)
export function yearsToLevel(years: number): number {
  return Math.min(99, Math.max(1, years + 1));
}

// 将等级转换为工作年限
export function levelToYears(level: number): number {
  return Math.max(0, level - 1);
}

// HP 条宽度百分比
export function getHpWidth(hp: number): number {
  return (hp / 5) * 100;
}

// MP 条宽度百分比
export function getMpWidth(mp: number): number {
  return (mp / 5) * 100;
}

// 预设头像列表
export const PRESET_AVATARS = [
  { id: 'warrior', emoji: '⚔️', label: '战士' },
  { id: 'mage', emoji: '🧙', label: '法师' },
  { id: 'ranger', emoji: '🏹', label: '游侠' },
  { id: 'assassin', emoji: '🗡️', label: '刺客' },
  { id: 'artificer', emoji: '🔧', label: '工匠' },
  { id: 'sage', emoji: '📖', label: '贤者' },
  { id: 'bard', emoji: '🎨', label: '诗人' },
  { id: 'paladin', emoji: '🛡️', label: '圣骑士' },
  { id: 'druid', emoji: '🌿', label: '德鲁伊' },
  { id: 'alchemist', emoji: '⚗️', label: '炼金师' },
  { id: 'necromancer', emoji: '💀', label: '死灵法师' },
  { id: 'scribe', emoji: '📜', label: '抄写员' },
];
