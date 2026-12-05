import React from 'react';
import { HanCloudPattern } from './HanMotifs';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[var(--han-border)] bg-[var(--han-surface)]/75 mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="han-seal w-8 h-8 rounded text-sm font-bold">漢</span>
          <div>
            <div className="font-serif font-bold text-sm text-[var(--han-ink)]">
              西汉王朝全景历史可视化图谱（前202年 – 公元8年）
            </div>
            <div className="text-xs text-[var(--han-muted)] mt-0.5">
              十二帝十四纪 · 享国二百一十年 · 漆器与简牍美学呈现
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs text-[var(--han-muted)]">
          <HanCloudPattern className="w-28 h-6 text-[var(--han-gold)] opacity-45 hidden md:block" />
          <span>史料参考：《史记》《汉书》《资治通鉴》</span>
        </div>
      </div>
    </footer>
  );
};
