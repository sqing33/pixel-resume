'use client';

import { useEffect, useRef } from 'react';
import type { Stats } from '@/lib/types';

interface Props {
  stats: Stats;
}

export default function StatsPanel({ stats }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 20;

    // 清除画布
    ctx.clearRect(0, 0, width, height);

    // 绘制背景六边形
    const statNames = ['STR', 'INT', 'DEX', 'CON', 'WIS', 'CHA'];
    const statValues = [stats.str, stats.int, stats.dex, stats.con, stats.wis, stats.cha];
    const maxValue = 20;

    // 绘制背景网格
    ctx.strokeStyle = '#5a5a8f';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 5; i++) {
      const r = radius * (i / 5);
      ctx.beginPath();
      for (let j = 0; j < 6; j++) {
        const angle = (Math.PI / 3) * j - Math.PI / 2;
        const x = centerX + r * Math.cos(angle);
        const y = centerY + r * Math.sin(angle);
        if (j === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.stroke();
    }

    // 绘制轴线
    ctx.strokeStyle = '#8888aa';
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(centerX + radius * Math.cos(angle), centerY + radius * Math.sin(angle));
      ctx.stroke();
    }

    // 绘制数据区域
    ctx.fillStyle = 'rgba(226, 183, 20, 0.3)';
    ctx.strokeStyle = '#e2b714';
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      const value = statValues[i] / maxValue;
      const x = centerX + radius * value * Math.cos(angle);
      const y = centerY + radius * value * Math.sin(angle);
      if (i === 0) {
        ctx.moveTo(x, y);
      } else {
        ctx.lineTo(x, y);
      }
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 绘制顶点圆点和数值
    ctx.fillStyle = '#e2b714';
    ctx.font = '12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 2;
      const value = statValues[i] / maxValue;
      const x = centerX + radius * value * Math.cos(angle);
      const y = centerY + radius * value * Math.sin(angle);

      // 圆点
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();

      // 数值
      const labelX = centerX + (radius + 15) * Math.cos(angle);
      const labelY = centerY + (radius + 15) * Math.sin(angle);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`${statNames[i]}`, labelX, labelY - 6);
      ctx.fillStyle = '#e2b714';
      ctx.fillText(`${statValues[i]}`, labelX, labelY + 6);
    }
  }, [stats]);

  return (
    <div>
      <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>📊 六维属性</h3>
      <div className="pixel-border p-2" style={{ backgroundColor: '#1a1a2e' }}>
        <canvas
          ref={canvasRef}
          width={200}
          height={200}
          className="w-full"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>
    </div>
  );
}
