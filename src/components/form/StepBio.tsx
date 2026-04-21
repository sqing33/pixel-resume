'use client';

import { useState } from 'react';
import type { CharacterSheet } from '@/lib/types';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

const TEMPLATES = [
  {
    name: '全栈法师',
    bios: [
      '「吾乃来自混沌之地的全栈法师，精通 TypeScript 黑魔法与 React 幻术，誓要用代码改变这个世界的 Bug。」',
      '「曾在勇者学院（XX大学）修炼计算机秘法，后游历四方，征服了无数项目副本。」',
    ],
  },
  {
    name: '前端刺客',
    bios: [
      '「暗影中的前端刺客，以 CSS 幻术为刃，Vue 剑气为锋，取 Bug 首级于无形。」',
    ],
  },
  {
    name: '后端战士',
    bios: [
      '「吾乃后端战场上的永恒战士，手持 Java 与 Spring 圣剑，守护数据之殿。」',
      '「历经无数团队副本，从未让系统崩溃于关键时刻。」',
    ],
  },
];

export default function StepBio({ data, onUpdate }: Props) {
  const bios = data.bio || [''];
  const [preview, setPreview] = useState(false);

  const updateBio = (idx: number, value: string) => {
    const newBios = [...bios];
    newBios[idx] = value;
    onUpdate({ bio: newBios.filter(b => b.trim()) });
  };

  const addBio = () => {
    onUpdate({ bio: [...bios, ''] });
  };

  const removeBio = (idx: number) => {
    onUpdate({ bio: bios.filter((_, i) => i !== idx) });
  };

  const applyTemplate = (template: typeof TEMPLATES[0]) => {
    onUpdate({ bio: template.bios });
  };

  return (
    <div className="space-y-4">
      {/* 模板 */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#8888aa' }}>快速模板</label>
        <div className="flex flex-wrap gap-2">
          {TEMPLATES.map(t => (
            <button
              key={t.name}
              onClick={() => applyTemplate(t)}
              className="pixel-border px-3 py-1 text-xs"
              style={{ backgroundColor: '#16213e' }}
            >
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* 预览 */}
      {preview && bios.length > 0 && (
        <div className="pixel-border p-4" style={{ backgroundColor: '#1a1a2e' }}>
          <div className="text-sm mb-2" style={{ color: '#8888aa' }}>对话框预览</div>
          {bios.map((b, idx) => (
            <div key={idx} className="mb-2 text-sm">「{b}」</div>
          ))}
        </div>
      )}

      {/* 自述文本 */}
      <div className="space-y-2">
        {bios.map((b, idx) => (
          <div key={idx} className="flex gap-2">
            <textarea
              value={b}
              onChange={e => updateBio(idx, e.target.value)}
              placeholder="用 RPG 风格描述你自己..."
              rows={2}
              className="flex-1 pixel-border px-3 py-2 text-sm resize-none"
              style={{ backgroundColor: '#1a1a2e' }}
            />
            {bios.length > 1 && (
              <button
                onClick={() => removeBio(idx)}
                className="pixel-border px-2"
                style={{ backgroundColor: '#5a5a8f', color: '#ff4444' }}
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={addBio}
          className="pixel-border px-4 py-2 text-sm"
          style={{ backgroundColor: '#16213e' }}
        >
          + 添加段落
        </button>
        <button
          onClick={() => setPreview(!preview)}
          className="pixel-border px-4 py-2 text-sm"
          style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
        >
          {preview ? '隐藏预览' : '预览对话'}
        </button>
      </div>
    </div>
  );
}
