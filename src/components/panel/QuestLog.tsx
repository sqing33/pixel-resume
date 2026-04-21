'use client';

import { useState } from 'react';
import type { Quest } from '@/lib/types';

interface Props {
  quests: Quest[];
}

const QUEST_TYPE_EMOJI: Record<Quest['type'], string> = {
  main: '⭐⭐⭐',
  side: '⭐⭐',
  daily: '⭐',
  raid: '⭐⭐⭐⭐',
};

const QUEST_TYPE_NAME: Record<Quest['type'], string> = {
  main: '主线任务',
  side: '支线任务',
  daily: '日常任务',
  raid: '团队副本',
};

export default function QuestLog({ quests }: Props) {
  const [expanded, setExpanded] = useState<number | null>(null);

  if (quests.length === 0) {
    return (
      <div>
        <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>📜 任务日志</h3>
        <div className="pixel-border p-4 text-center" style={{ backgroundColor: '#1a1a2e', color: '#5a5a8f' }}>
          暂无任务记录
        </div>
      </div>
    );
  }

  return (
    <div>
      <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>📜 任务日志</h3>
      <div className="space-y-2">
        {quests.map((quest, idx) => (
          <div key={idx} className="pixel-border" style={{ backgroundColor: '#1a1a2e' }}>
            <div
              className="p-3 cursor-pointer hover:opacity-80"
              onClick={() => setExpanded(expanded === idx ? null : idx)}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs" style={{ color: '#8888aa' }}>
                  [已完成]
                </span>
                <span style={{ color: '#e2b714' }}>
                  {QUEST_TYPE_EMOJI[quest.type]}
                </span>
                <span className="flex-1 font-bold">{quest.title}</span>
              </div>
              <div className="text-xs" style={{ color: '#8888aa' }}>
                {quest.patron} · {quest.startDate}
                {quest.endDate && ` - ${quest.endDate}`}
              </div>
            </div>

            {expanded === idx && (
              <div className="px-3 pb-3 border-t" style={{ borderColor: '#5a5a8f' }}>
                <div className="mt-2 space-y-1">
                  {quest.description.map((desc, i) => (
                    <div key={i} className="text-sm">· {desc}</div>
                  ))}
                </div>
                {quest.rewards && (
                  <div className="mt-2 text-xs" style={{ color: '#e2b714' }}>
                    奖励: {quest.rewards}
                  </div>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
