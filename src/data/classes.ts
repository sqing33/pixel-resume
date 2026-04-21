import type { CharacterClass } from '@/lib/types';

export interface ClassInfo {
  id: CharacterClass;
  name: string;
  emoji: string;
  description: string;
  statBonus: { str?: number; int?: number; dex?: number; con?: number; wis?: number; cha?: number };
}

export const CLASSES: Record<CharacterClass, ClassInfo> = {
  warrior: {
    id: 'warrior',
    name: '战士',
    emoji: '⚔️',
    description: '后端开发 - 剑与盾',
    statBonus: { str: 2, con: 1 },
  },
  mage: {
    id: 'mage',
    name: '法师',
    emoji: '🧙',
    description: '前端开发 - 法杖与魔法书',
    statBonus: { int: 2, dex: 1 },
  },
  ranger: {
    id: 'ranger',
    name: '游侠',
    emoji: '🏹',
    description: '全栈开发 - 弓箭',
    statBonus: { dex: 1, wis: 1, con: 1 },
  },
  assassin: {
    id: 'assassin',
    name: '刺客',
    emoji: '🗡️',
    description: '安全工程师 - 双刃匕首',
    statBonus: { dex: 2, int: 1 },
  },
  artificer: {
    id: 'artificer',
    name: '工匠',
    emoji: '🔧',
    description: 'DevOps/基础设施 - 锤与齿轮',
    statBonus: { con: 2, wis: 1 },
  },
  sage: {
    id: 'sage',
    name: '贤者',
    emoji: '📖',
    description: '数据科学/AI - 水晶球与卷轴',
    statBonus: { int: 2, wis: 1 },
  },
  bard: {
    id: 'bard',
    name: '吟游诗人',
    emoji: '🎨',
    description: 'UI/UX设计 - 竖琴',
    statBonus: { cha: 2, dex: 1 },
  },
  paladin: {
    id: 'paladin',
    name: '圣骑士',
    emoji: '🛡️',
    description: '技术经理/TL - 圣剑与旗帜',
    statBonus: { cha: 2, str: 1 },
  },
  druid: {
    id: 'druid',
    name: '德鲁伊',
    emoji: '🌿',
    description: '产品经理 - 自然之杖',
    statBonus: { wis: 2, cha: 1 },
  },
  alchemist: {
    id: 'alchemist',
    name: '炼金术士',
    emoji: '⚗️',
    description: '测试/QA - 药瓶与烧杯',
    statBonus: { wis: 2, con: 1 },
  },
  necromancer: {
    id: 'necromancer',
    name: '死灵法师',
    emoji: '💀',
    description: '遗留系统维护 - 骷髅法杖',
    statBonus: { con: 2, int: 1 },
  },
  scribe: {
    id: 'scribe',
    name: '抄写员',
    emoji: '📜',
    description: '技术写作/文档 - 羽毛笔',
    statBonus: { wis: 2, cha: 1 },
  },
};

export const CLASS_LIST = Object.values(CLASSES);
