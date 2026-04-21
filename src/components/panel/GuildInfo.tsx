'use client';

import type { Guild } from '@/lib/types';

interface Props {
  guilds: Guild[];
}

const GUILD_TYPE_EMOJI: Record<Guild['type'], string> = {
  training: '🎓',
  guild: '🏛️',
  association: '🌐',
};

const GUILD_TYPE_NAME: Record<Guild['type'], string> = {
  training: '训练营',
  guild: '公会',
  association: '冒险者协会',
};

const SIZE_NAME: Record<string, string> = {
  small: '小型冒险团',
  medium: '中型佣兵团',
  large: '大型骑士团',
  legendary: '传说级公会',
};

export default function GuildInfo({ guilds }: { guilds: Guild[] }) {
  if (guilds.length === 0) {
    return (
      <div>
        <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>🏛️ 公会信息</h3>
        <div className="pixel-border p-4 text-center" style={{ backgroundColor: '#1a1a2e', color: '#5a5a8f' }}>
          暂无公会信息
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>🏛️ 公会信息</h3>
      <div className="space-y-2">
        {guilds.map((guild, idx) => (
          <div
            key={idx}
            className="pixel-border p-3"
            style={{ backgroundColor: '#1a1a2e' }}
          >
            <div className="flex items-center gap-2 mb-1">
              <span>{GUILD_TYPE_EMOJI[guild.type]}</span>
              <span className="font-bold">{guild.name}</span>
            </div>
            <div className="text-xs" style={{ color: '#8888aa' }}>
              {guild.role}
            </div>
            <div className="text-xs" style={{ color: '#5a5a8f' }}>
              {guild.startDate}{guild.endDate ? ` - ${guild.endDate}` : ' - 现在'}
              {guild.size && ` · ${SIZE_NAME[guild.size]}`}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
