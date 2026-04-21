'use client';

import Link from 'next/link';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-8">
      {/* 标题区域 */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4" style={{ color: '#e2b714' }}>
          ⚔️ Pixel Resume ⚔️
        </h1>
        <p className="text-xl mb-2" style={{ color: '#8888aa' }}>
          像素风 RPG 角色面板简历生成器
        </p>
        <p className="text-sm" style={{ color: '#5a5a8f' }}>
          把你的简历变成 RPG 角色面板，用冒险者的方式展示技能
        </p>
      </div>

      {/* 角色预览卡片 */}
      <div className="pixel-border p-6 mb-12" style={{ backgroundColor: '#16213e', maxWidth: '400px' }}>
        <div className="flex gap-4 mb-4">
          <div
            className="w-20 h-20 flex items-center justify-center text-4xl pixel-border"
            style={{ backgroundColor: '#1a1a2e' }}
          >
            🧙
          </div>
          <div className="flex-1">
            <div className="text-lg font-bold" style={{ color: '#e2b714' }}>冒险者</div>
            <div className="text-sm mb-1">★ 全栈炼金术士 ★</div>
            <div className="text-xs" style={{ color: '#8888aa' }}>Lv.8 游侠 / 法师</div>
          </div>
        </div>

        <div className="mb-3">
          <div className="text-xs mb-1 flex justify-between">
            <span style={{ color: '#ff6666' }}>HP</span><span>3/5</span>
          </div>
          <div className="h-2 pixel-border" style={{ backgroundColor: '#1a1a2e' }}>
            <div className="h-full" style={{ width: '60%', backgroundColor: '#ff4444' }} />
          </div>
        </div>

        <div className="mb-3">
          <div className="text-xs mb-1 flex justify-between">
            <span style={{ color: '#6666ff' }}>MP</span><span>3/5</span>
          </div>
          <div className="h-2 pixel-border" style={{ backgroundColor: '#1a1a2e' }}>
            <div className="h-full" style={{ width: '60%', backgroundColor: '#4444ff' }} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs mt-4">
          <div className="pixel-border p-1" style={{ backgroundColor: '#1a1a2e' }}>
            <div style={{ color: '#ff6666' }}>STR</div>
            <div>12</div>
          </div>
          <div className="pixel-border p-1" style={{ backgroundColor: '#1a1a2e' }}>
            <div style={{ color: '#6666ff' }}>INT</div>
            <div>18</div>
          </div>
          <div className="pixel-border p-1" style={{ backgroundColor: '#1a1a2e' }}>
            <div style={{ color: '#66ff66' }}>DEX</div>
            <div>15</div>
          </div>
        </div>
      </div>

      {/* CTA 按钮 */}
      <Link
        href="/create"
        className="pixel-border px-8 py-4 text-xl font-bold hover:opacity-80 transition-opacity"
        style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
      >
        🎮 创建你的角色面板
      </Link>

      {/* 底部说明 */}
      <div className="mt-12 text-center text-xs" style={{ color: '#5a5a8f' }}>
        <p>填写简历信息 → 生成 RPG 角色面板 → 分享链接或导出图片</p>
      </div>
    </main>
  );
}
