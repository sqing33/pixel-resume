'use client';

import { useRef } from 'react';
import type { CharacterSheet } from '@/lib/types';
import { encode } from '@/lib/codec';
import CharacterPanel from '@/components/panel/CharacterPanel';
import { toPng } from 'html-to-image';

interface Props {
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}

export default function StepPreview({ data, onUpdate }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  const handleExport = async () => {
    if (!panelRef.current) return;

    try {
      const dataUrl = await toPng(panelRef.current, {
        pixelRatio: 2,
        backgroundColor: '#1a1a2e',
      });

      const link = document.createElement('a');
      link.download = `${data.name || 'character'}-rpg-resume.png`;
      link.href = dataUrl;
      link.click();
    } catch (err) {
      alert('导出失败，请重试');
      console.error(err);
    }
  };

  const handleShare = () => {
    if (!data.name) {
      alert('请先填写角色名');
      return;
    }
    const encoded = encode(data as CharacterSheet);
    const url = `${window.location.origin}/r/${encoded}`;
    navigator.clipboard.writeText(url);
    alert('分享链接已复制到剪贴板！');
  };

  if (!data.name) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">🎮</div>
        <div className="text-lg mb-2" style={{ color: '#8888aa' }}>
          角色尚未创建
        </div>
        <div className="text-sm" style={{ color: '#5a5a8f' }}>
          请先填写基本信息
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* 操作按钮 */}
      <div className="flex gap-2 justify-center">
        <button
          onClick={handleShare}
          className="pixel-border px-4 py-2 font-bold"
          style={{ backgroundColor: '#a335ee', color: '#fff' }}
        >
          🔗 复制分享链接
        </button>
        <button
          onClick={handleExport}
          className="pixel-border px-4 py-2 font-bold"
          style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
        >
          📷 导出图片
        </button>
      </div>

      {/* 预览面板 */}
      <div className="flex justify-center">
        <div ref={panelRef} className="max-w-full overflow-auto">
          <CharacterPanel data={data as CharacterSheet} />
        </div>
      </div>

      {/* 提示 */}
      <div className="text-center text-xs" style={{ color: '#5a5a8f' }}>
        <p>点击「复制分享链接」可生成永久访问链接</p>
        <p>点击「导出图片」可下载 PNG 格式简历</p>
      </div>
    </div>
  );
}
