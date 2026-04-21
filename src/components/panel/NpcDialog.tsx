'use client';

import { useState } from 'react';

interface Props {
  bios: string[];
}

export default function NpcDialog({ bios }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < bios.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div>
      <h3 className="text-lg font-bold mb-2" style={{ color: '#e2b714' }}>👤 勇者自述</h3>
      <div className="pixel-border p-4" style={{ backgroundColor: '#1a1a2e' }}>
        <div className="mb-4 text-sm leading-relaxed" style={{ color: '#ffffff', minHeight: '60px' }}>
          「{bios[currentIndex]}」
        </div>
        <div className="flex justify-between items-center">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="pixel-border-single px-3 py-1 text-xs"
            style={{ backgroundColor: '#16213e' }}
          >
            ← 上一句
          </button>
          <div className="text-xs" style={{ color: '#5a5a8f' }}>
            {currentIndex + 1} / {bios.length}
          </div>
          {currentIndex < bios.length - 1 ? (
            <button
              onClick={handleNext}
              className="pixel-border-single px-3 py-1 text-xs"
              style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
            >
              下一句 →
            </button>
          ) : (
            <div className="text-xs" style={{ color: '#5a5a8f' }}>
              ▼ 结束
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
