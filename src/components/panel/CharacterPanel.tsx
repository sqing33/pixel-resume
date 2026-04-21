'use client';

import type { CharacterSheet } from '@/lib/types';
import CharacterHeader from './CharacterHeader';
import StatsPanel from './StatsPanel';
import EquipmentPanel from './EquipmentPanel';
import SkillTree from './SkillTree';
import QuestLog from './QuestLog';
import AchievementList from './AchievementList';
import GuildInfo from './GuildInfo';
import InventoryBar from './InventoryBar';
import NpcDialog from './NpcDialog';

interface Props {
  data: CharacterSheet;
}

export default function CharacterPanel({ data }: Props) {
  return (
    <div className="pixel-border p-4" style={{ backgroundColor: '#16213e' }}>
      {/* 角色头部信息 */}
      <CharacterHeader data={data} />

      {/* 分隔线 */}
      <div className="h-1 my-4" style={{ backgroundColor: '#5a5a8f' }} />

      {/* 属性和装备 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <StatsPanel stats={data.stats} />
        <EquipmentPanel equipment={data.equipment} />
      </div>

      {/* 分隔线 */}
      <div className="h-1 my-4" style={{ backgroundColor: '#5a5a8f' }} />

      {/* 技能树 */}
      <div className="mb-4">
        <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>🎯 技能树</h3>
        <SkillTree skills={data.skills} />
      </div>

      {/* 分隔线 */}
      <div className="h-1 my-4" style={{ backgroundColor: '#5a5a8f' }} />

      {/* 任务日志 */}
      <div className="mb-4">
        <QuestLog quests={data.quests} />
      </div>

      {/* 分隔线 */}
      <div className="h-1 my-4" style={{ backgroundColor: '#5a5a8f' }} />

      {/* 成就和公会 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <AchievementList achievements={data.achievements} />
        <GuildInfo guilds={data.guilds} />
      </div>

      {/* 分隔线 */}
      <div className="h-1 my-4" style={{ backgroundColor: '#5a5a8f' }} />

      {/* 背包 */}
      <div className="mb-4">
        <InventoryBar items={data.inventory} />
      </div>

      {/* NPC 自述 */}
      {data.bio && data.bio.length > 0 && (
        <>
          <div className="h-1 my-4" style={{ backgroundColor: '#5a5a8f' }} />
          <div className="mb-4">
            <NpcDialog bios={data.bio} />
          </div>
        </>
      )}
    </div>
  );
}
