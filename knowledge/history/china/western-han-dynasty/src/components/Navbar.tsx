import React from 'react';
import { Moon, Sun, ScrollText, TrendingUp, Crown, Network, GitFork } from 'lucide-react';

interface NavbarProps {
  isDark: boolean;
  onToggleTheme: () => void;
  activeSection: string;
}

const NAV_ITEMS = [
  { id: 'prologue', label: '序章 · 楚汉', icon: ScrollText },
  { id: 'timeline', label: '国运与时间轴', icon: TrendingUp },
  { id: 'emperor-profile', label: '帝王档案', icon: Crown },
  { id: 'network', label: '人物图谱', icon: Network },
  { id: 'succession', label: '皇位世系', icon: GitFork },
];

export const Navbar: React.FC<NavbarProps> = ({ isDark, onToggleTheme, activeSection }) => {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md border-b border-[var(--han-border)] bg-[var(--han-bg)]/88 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        <a href="#top" className="flex items-center gap-3 group shrink-0">
          <span className="han-seal w-9 h-9 rounded-md text-lg font-black group-hover:scale-105 transition-transform">
            漢
          </span>
          <div>
            <div className="font-serif font-bold text-sm sm:text-base tracking-wider text-[var(--han-ink)]">
              西汉王朝全景图谱
            </div>
            <div className="text-[11px] text-[var(--han-muted)] tracking-wide hidden sm:block">
              公元前202年 – 公元8年 · 凡十四朝纪 · 二百一十年
            </div>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-1 bg-[var(--han-surface)]/80 p-1 rounded-xl border border-[var(--han-border)]">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  isActive
                    ? 'bg-[#B83B2A] text-[#F6EFE2] shadow-sm'
                    : 'text-[var(--han-muted)] hover:text-[var(--han-ink)] hover:bg-[var(--han-card)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--han-border)] bg-[var(--han-surface)] hover:border-[var(--han-gold)] text-xs font-medium text-[var(--han-ink)] transition-colors"
            title={isDark ? '切换至宣纸简牍浅色模式' : '切换至玄黑漆器深色模式'}
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="hidden sm:inline">简牍浅色</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#B83B2A]" />
                <span className="hidden sm:inline">漆器玄黑</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* 移动端快捷导航条 */}
      <div className="lg:hidden flex items-center gap-1.5 px-4 pb-2.5 overflow-x-auto han-scrollbar">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] whitespace-nowrap border transition-colors ${
                isActive
                  ? 'bg-[#B83B2A] border-[#B83B2A] text-[#F6EFE2]'
                  : 'bg-[var(--han-surface)] border-[var(--han-border)] text-[var(--han-muted)]'
              }`}
            >
              <Icon className="w-3 h-3" />
              <span>{item.label}</span>
            </a>
          );
        })}
      </div>
    </header>
  );
};
