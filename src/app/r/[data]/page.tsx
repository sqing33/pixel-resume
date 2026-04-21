'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import type { CharacterSheet } from '@/lib/types';
import { decode } from '@/lib/codec';
import CharacterPanel from '@/components/panel/CharacterPanel';

export default function ResumePage() {
  const params = useParams();
  const [data, setData] = useState<CharacterSheet | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    try {
      const encoded = params.data as string;
      const decoded = decode(encoded);
      setData(decoded);
    } catch {
      setError('无效的简历数据');
    }
  }, [params.data]);

  if (error) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center p-4">
        <div className="pixel-border p-6 text-center" style={{ backgroundColor: '#16213e' }}>
          <div className="text-4xl mb-4">💀</div>
          <div className="text-xl mb-4" style={{ color: '#ff4444' }}>{error}</div>
          <Link
            href="/create"
            className="pixel-border px-4 py-2 inline-block"
            style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
          >
            创建新角色
          </Link>
        </div>
      </main>
    );
  }

  if (!data) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="pixel-border p-4" style={{ backgroundColor: '#16213e' }}>
          加载中...
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen p-4">
      <div className="max-w-4xl mx-auto">
        {/* 顶部操作栏 */}
        <div className="flex justify-between items-center mb-4">
          <Link
            href="/create"
            className="pixel-border px-3 py-1 text-sm hover:opacity-80"
            style={{ backgroundColor: '#16213e' }}
          >
            ← 编辑
          </Link>
          <button
            onClick={() => {
              const url = window.location.href;
              navigator.clipboard.writeText(url);
              alert('链接已复制！');
            }}
            className="pixel-border px-3 py-1 text-sm hover:opacity-80"
            style={{ backgroundColor: '#16213e' }}
          >
            📋 复制链接
          </button>
        </div>

        {/* 角色面板 */}
        <CharacterPanel data={data} />
      </div>
    </main>
  );
}
