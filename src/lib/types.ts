// 职业枚举
export type CharacterClass =
  | "warrior"
  | "mage"
  | "ranger"
  | "assassin"
  | "artificer"
  | "sage"
  | "bard"
  | "paladin"
  | "druid"
  | "alchemist"
  | "necromancer"
  | "scribe";

// 阵营
export type Alignment =
  | "lawful-good"
  | "neutral-good"
  | "chaotic-good"
  | "lawful-neutral"
  | "true-neutral"
  | "chaotic-neutral"
  | "lawful-evil"
  | "neutral-evil"
  | "chaotic-evil";

// 装备品质
export type ItemRarity = "common" | "uncommon" | "rare" | "epic" | "legendary";

// 技能等级
export type SkillLevel = 1 | 2 | 3 | 4 | 5;

// 任务类型
export type QuestType = "main" | "side" | "daily" | "raid";

// 成就等级
export type AchievementTier = "common" | "rare" | "epic" | "legendary";

// 物品类型
export type InventoryItemType = "scroll" | "map" | "gem" | "letter" | "pigeon";

// 属性
export interface Stats {
  str: number;
  int: number;
  dex: number;
  con: number;
  wis: number;
  cha: number;
}

// 装备
export interface Equipment {
  slot: "mainHand" | "offHand" | "head" | "chest" | "boots" | "ring" | "amulet";
  name: string;
  rarity: ItemRarity;
  description?: string;
  yearsUsed?: number;
}

// 技能
export interface Skill {
  name: string;
  category: string;
  level: SkillLevel;
}

// 任务 (工作经历)
export interface Quest {
  type: QuestType;
  title: string;
  patron: string;
  startDate: string;
  endDate?: string;
  difficulty: number;
  description: string[];
  rewards?: string;
}

// 成就
export interface Achievement {
  name: string;
  tier: AchievementTier;
  date: string;
  description?: string;
}

// 公会 (教育/公司)
export interface Guild {
  name: string;
  role: string;
  startDate: string;
  endDate?: string;
  type: GuildType;
  size?: GuildSize;
}

export type GuildType = "training" | "guild" | "association";
export type GuildSize = "small" | "medium" | "large" | "legendary";
export type EquipmentSlot =
  | "mainHand"
  | "offHand"
  | "head"
  | "chest"
  | "boots"
  | "ring"
  | "amulet";

// 物品
export interface InventoryItem {
  type: InventoryItemType;
  name: string;
  url?: string;
  description?: string;
}

// 完整角色数据
export interface CharacterSheet {
  name: string;
  title: string;
  avatar: string;
  email?: string;
  phone?: string;
  location?: string;
  primaryClass: CharacterClass;
  secondaryClass?: CharacterClass;
  alignment: Alignment;
  level: number;
  stats: Stats;
  hp: number;
  mp: number;
  skills: Skill[];
  equipment: Equipment[];
  quests: Quest[];
  achievements: Achievement[];
  guilds: Guild[];
  inventory: InventoryItem[];
  bio: string[];
}

// 默认空角色
export const defaultCharacter: CharacterSheet = {
  name: "",
  title: "",
  avatar: "default",
  primaryClass: "warrior",
  alignment: "true-neutral",
  level: 1,
  stats: { str: 7, int: 7, dex: 7, con: 7, wis: 7, cha: 7 },
  hp: 3,
  mp: 3,
  skills: [],
  equipment: [],
  quests: [],
  achievements: [],
  guilds: [],
  inventory: [],
  bio: [],
};

// 表单步骤
export type FormStep =
  | "basic"
  | "class"
  | "stats"
  | "skills"
  | "equipment"
  | "quests"
  | "achievements"
  | "guild"
  | "inventory"
  | "bio"
  | "preview";

export const FORM_STEPS: FormStep[] = [
  "basic",
  "class",
  "stats",
  "skills",
  "equipment",
  "quests",
  "achievements",
  "guild",
  "inventory",
  "bio",
  "preview",
];

export const STEP_LABELS: Record<FormStep, string> = {
  basic: "基本信息",
  class: "职业与阵营",
  stats: "属性分配",
  skills: "技能树",
  equipment: "装备栏",
  quests: "任务日志",
  achievements: "成就系统",
  guild: "公会信息",
  inventory: "背包物品",
  bio: "勇者自述",
  preview: "预览",
};
