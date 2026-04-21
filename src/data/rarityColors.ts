import type { ItemRarity } from '@/lib/types';

export interface RarityInfo {
  id: ItemRarity;
  name: string;
  color: string;
  cssClass: string;
}

export const RARITIES: Record<ItemRarity, RarityInfo> = {
  common: {
    id: 'common',
    name: '普通',
    color: '#9d9d9d',
    cssClass: '',
  },
  uncommon: {
    id: 'uncommon',
    name: '优秀',
    color: '#1eff00',
    cssClass: 'rarity-uncommon',
  },
  rare: {
    id: 'rare',
    name: '精良',
    color: '#0070dd',
    cssClass: 'rarity-rare',
  },
  epic: {
    id: 'epic',
    name: '史诗',
    color: '#a335ee',
    cssClass: 'rarity-epic',
  },
  legendary: {
    id: 'legendary',
    name: '传说',
    color: '#ff8000',
    cssClass: 'rarity-legendary',
  },
};

export const RARITY_LIST = Object.values(RARITIES);
