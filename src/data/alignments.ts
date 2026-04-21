import type { Alignment } from '@/lib/types';

export interface AlignmentInfo {
  id: Alignment;
  name: string;
  shortName: string;
  description: string;
  workStyle: string;
}

export const ALIGNMENTS: Record<Alignment, AlignmentInfo> = {
  'lawful-good': {
    id: 'lawful-good',
    name: '守序善良',
    shortName: 'LG',
    description: '流程驱动·团队优先',
    workStyle: '严格遵守规范，乐于帮助同事',
  },
  'neutral-good': {
    id: 'neutral-good',
    name: '中立善良',
    shortName: 'NG',
    description: '灵活务实·团队优先',
    workStyle: '结果导向但关心团队',
  },
  'chaotic-good': {
    id: 'chaotic-good',
    name: '混乱善良',
    shortName: 'CG',
    description: '自由创新·团队优先',
    workStyle: '打破常规，但最终服务团队',
  },
  'lawful-neutral': {
    id: 'lawful-neutral',
    name: '守序中立',
    shortName: 'LN',
    description: '流程驱动·专业至上',
    workStyle: '严格按流程办事，专注专业',
  },
  'true-neutral': {
    id: 'true-neutral',
    name: '绝对中立',
    shortName: 'TN',
    description: '平衡务实',
    workStyle: '视情况灵活应对',
  },
  'chaotic-neutral': {
    id: 'chaotic-neutral',
    name: '混乱中立',
    shortName: 'CN',
    description: '自由探索·独立思考',
    workStyle: '追求技术自由和探索',
  },
  'lawful-evil': {
    id: 'lawful-evil',
    name: '守序邪恶',
    shortName: 'LE',
    description: '流程驱动·效率至上',
    workStyle: '用规则优化一切，冷酷高效',
  },
  'neutral-evil': {
    id: 'neutral-evil',
    name: '中立邪恶',
    shortName: 'NE',
    description: '结果导向·效率至上',
    workStyle: '不择手段追求结果',
  },
  'chaotic-evil': {
    id: 'chaotic-evil',
    name: '混乱邪恶',
    shortName: 'CE',
    description: '颠覆重构·效率至上',
    workStyle: '推翻一切重来，极致效率',
  },
};

export const ALIGNMENT_LIST = Object.values(ALIGNMENTS);
