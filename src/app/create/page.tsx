'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import type { CharacterSheet, FormStep } from '@/lib/types';
import { defaultCharacter } from '@/lib/types';
import { FORM_STEPS, STEP_LABELS } from '@/lib/types';
import { loadFromLocalStorage, saveToLocalStorage, clearLocalStorage } from '@/hooks/useLocalStorage';
import { encode } from '@/lib/codec';
import StepBasicInfo from '@/components/form/StepBasicInfo';
import StepClassAlignment from '@/components/form/StepClassAlignment';
import StepStats from '@/components/form/StepStats';
import StepSkills from '@/components/form/StepSkills';
import StepEquipment from '@/components/form/StepEquipment';
import StepQuests from '@/components/form/StepQuests';
import StepAchievements from '@/components/form/StepAchievements';
import StepGuild from '@/components/form/StepGuild';
import StepInventory from '@/components/form/StepInventory';
import StepBio from '@/components/form/StepBio';
import StepPreview from '@/components/form/StepPreview';

const STEP_COMPONENTS: Record<FormStep, React.ComponentType<{
  data: Partial<CharacterSheet>;
  onUpdate: (data: Partial<CharacterSheet>) => void;
}>> = {
  basic: StepBasicInfo,
  class: StepClassAlignment,
  stats: StepStats,
  skills: StepSkills,
  equipment: StepEquipment,
  quests: StepQuests,
  achievements: StepAchievements,
  guild: StepGuild,
  inventory: StepInventory,
  bio: StepBio,
  preview: StepPreview,
};

export default function CreatePage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState<FormStep>('basic');
  const [character, setCharacter] = useState<Partial<CharacterSheet>>(defaultCharacter);
  const [isLoaded, setIsLoaded] = useState(false);

  // 从 URL 参数或 localStorage 加载数据
  useEffect(() => {
    const saved = loadFromLocalStorage();
    if (Object.keys(saved).length > 0) {
      setCharacter(saved);
    }
    setIsLoaded(true);
  }, []);

  // 保存到 localStorage
  const handleUpdate = useCallback((data: Partial<CharacterSheet>) => {
    setCharacter(prev => {
      const updated = { ...prev, ...data };
      saveToLocalStorage(updated);
      return updated;
    });
  }, []);

  // 步骤导航
  const currentIndex = FORM_STEPS.indexOf(currentStep);
  const canGoBack = currentIndex > 0;
  const canGoForward = currentIndex < FORM_STEPS.length - 1;

  const goBack = () => {
    if (canGoBack) {
      setCurrentStep(FORM_STEPS[currentIndex - 1]);
    }
  };

  const goNext = () => {
    if (canGoForward) {
      setCurrentStep(FORM_STEPS[currentIndex + 1]);
    }
  };

  // 生成预览链接
  const generateShareLink = () => {
    if (!character.name) {
      alert('请先填写角色名');
      return;
    }
    const encoded = encode(character as CharacterSheet);
    const url = `${window.location.origin}/r/${encoded}`;
    navigator.clipboard.writeText(url);
    alert('分享链接已复制到剪贴板！');
  };

  if (!isLoaded) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="pixel-border p-4" style={{ backgroundColor: '#16213e' }}>
          加载中...
        </div>
      </main>
    );
  }

  const StepComponent = STEP_COMPONENTS[currentStep];
  const progress = ((currentIndex + 1) / FORM_STEPS.length) * 100;

  return (
    <main className="min-h-screen p-4">
      {/* 顶部导航 */}
      <div className="max-w-2xl mx-auto mb-4">
        <div className="flex items-center justify-between mb-2">
          <Link
            href="/"
            className="pixel-border px-3 py-1 text-sm hover:opacity-80"
            style={{ backgroundColor: '#16213e' }}
          >
            ← 首页
          </Link>
          <div className="text-sm" style={{ color: '#8888aa' }}>
            第 {currentIndex + 1} / {FORM_STEPS.length} 步
          </div>
        </div>

        {/* 进度条 */}
        <div className="pixel-border h-4" style={{ backgroundColor: '#1a1a2e' }}>
          <div
            className="h-full transition-all duration-300"
            style={{ width: `${progress}%`, backgroundColor: '#e2b714' }}
          />
        </div>

        {/* 步骤标签 */}
        <div className="flex flex-wrap gap-1 mt-2 justify-center">
          {FORM_STEPS.map((step, idx) => (
            <button
              key={step}
              onClick={() => setCurrentStep(step)}
              className={`px-2 py-1 text-xs pixel-border-single ${
                step === currentStep ? 'font-bold' : ''
              }`}
              style={{
                backgroundColor: step === currentStep ? '#e2b714' : '#16213e',
                color: step === currentStep ? '#1a1a2e' : '#8888aa',
              }}
            >
              {idx + 1}
            </button>
          ))}
        </div>

        {/* 当前步骤标题 */}
        <div className="text-center mt-4 text-xl font-bold" style={{ color: '#e2b714' }}>
          {STEP_LABELS[currentStep]}
        </div>
      </div>

      {/* 步骤内容 */}
      <div className="max-w-2xl mx-auto">
        <div className="pixel-border p-6" style={{ backgroundColor: '#16213e' }}>
          <StepComponent data={character} onUpdate={handleUpdate} />
        </div>
      </div>

      {/* 底部导航 */}
      <div className="max-w-2xl mx-auto mt-4 flex justify-between">
        <button
          onClick={goBack}
          disabled={!canGoBack}
          className="pixel-border px-6 py-2 font-bold"
          style={{ backgroundColor: '#16213e' }}
        >
          ← 上一步
        </button>

        {canGoForward ? (
          <button
            onClick={goNext}
            className="pixel-border px-6 py-2 font-bold"
            style={{ backgroundColor: '#e2b714', color: '#1a1a2e' }}
          >
            下一步 →
          </button>
        ) : (
          <button
            onClick={generateShareLink}
            className="pixel-border px-6 py-2 font-bold"
            style={{ backgroundColor: '#a335ee', color: '#fff' }}
          >
            🎮 生成角色面板
          </button>
        )}
      </div>
    </main>
  );
}
