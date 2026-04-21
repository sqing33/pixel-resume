'use client';

import type { CharacterSheet } from '@/lib/types';
import { PRESET_AVATARS } from '@/lib/levelCalc';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

export default function StepBasicInfo({ data, onUpdate }: Props) {
  return (
    <div className="space-y-4">
      {/* 角色名 */}
      <div>
        <label className="block text-sm mb-1" style={{ color: '#8888aa' }}>
          角色名 <span style={{ color: '#ff4444' }}>*</span>
        </label>
        <input
          type="text"
          value={data.name || ''}
          onChange={e => onUpdate({ name: e.target.value })}
          placeholder="输入你的名字"
          className="w-full pixel-border px-3 py-2"
          style={{ backgroundColor: '#1a1a2e' }}
        />
      </div>

      {/* 称号 */}
      <div>
        <label className="block text-sm mb-1" style={{ color: '#8888aa' }}>
          称号 <span style={{ color: '#ff4444' }}>*</span>
        </label>
        <input
          type="text"
          value={data.title || ''}
          onChange={e => onUpdate({ title: e.target.value })}
          placeholder="如：★ 全栈炼金术士 ★"
          className="w-full pixel-border px-3 py-2"
          style={{ backgroundColor: '#1a1a2e' }}
        />
      </div>

      {/* 头像选择 */}
      <div>
        <label className="block text-sm mb-2" style={{ color: '#8888aa' }}>
          像素头像
        </label>
        <div className="grid grid-cols-6 gap-2">
          {PRESET_AVATARS.map(avatar => (
            <button
              key={avatar.id}
              onClick={() => onUpdate({ avatar: avatar.id })}
              className={`p-2 text-center pixel-border ${
                data.avatar === avatar.id ? 'ring-2' : ''
              }`}
              style={{
                backgroundColor: data.avatar === avatar.id ? '#e2b714' : '#1a1a2e',
              }}
              title={avatar.label}
            >
              <div className="text-2xl">{avatar.emoji}</div>
              <div className="text-xs mt-1" style={{
                color: data.avatar === avatar.id ? '#1a1a2e' : '#8888aa'
              }}>
                {avatar.label}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 联系方式 */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1" style={{ color: '#8888aa' }}>
            邮箱
          </label>
          <input
            type="email"
            value={data.email || ''}
            onChange={e => onUpdate({ email: e.target.value })}
            placeholder="your@email.com"
            className="w-full pixel-border px-3 py-2"
            style={{ backgroundColor: '#1a1a2e' }}
          />
        </div>
        <div>
          <label className="block text-sm mb-1" style={{ color: '#8888aa' }}>
            电话
          </label>
          <input
            type="tel"
            value={data.phone || ''}
            onChange={e => onUpdate({ phone: e.target.value })}
            placeholder="可选"
            className="w-full pixel-border px-3 py-2"
            style={{ backgroundColor: '#1a1a2e' }}
          />
        </div>
      </div>

      {/* 所在地 */}
      <div>
        <label className="block text-sm mb-1" style={{ color: '#8888aa' }}>
          所在地
        </label>
        <input
          type="text"
          value={data.location || ''}
          onChange={e => onUpdate({ location: e.target.value })}
          placeholder="如：北京"
          className="w-full pixel-border px-3 py-2"
          style={{ backgroundColor: '#1a1a2e' }}
        />
      </div>
    </div>
  );
}
