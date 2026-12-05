import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Compass, Crown, Flame, Sparkles } from 'lucide-react';
import { HanCloudPattern } from './HanMotifs';

export const HeroBanner: React.FC<{ onQuickJump: (sectionId: string) => void }> = ({
  onQuickJump,
}) => {
  const stats = [
    { label: '国祚绵延', value: '210 年', sub: '前202年 – 公元8年' },
    { label: '统治阶段', value: '14 纪', sub: '含3个特殊过渡期' },
    { label: '全盛极值', value: '武帝·宣帝', sub: '北破匈奴 · 设西域都护' },
    { label: '制度创举', value: '首创年号', sub: '建元元年（前140年）' },
  ];

  return (
    <section id="top" className="relative overflow-hidden border-b border-[var(--han-border)] han-cloud-texture">
      {/* 装饰性漆器金线框 */}
      <div className="absolute inset-0 pointer-events-none opacity-25">
        <div className="max-w-7xl mx-auto h-full border-x border-[var(--han-border)]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14 relative z-10">
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2.5 px-3 py-1 rounded-full border border-[var(--han-gold)]/40 bg-[var(--han-gold)]/10 text-xs font-medium text-[var(--han-gold)]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>大汉漆器与简牍美学 · 全景交互历史图谱</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-black tracking-tight leading-tight text-[var(--han-ink)]">
              大汉二百一十年
              <span className="block text-xl sm:text-3xl font-bold mt-2 bg-gradient-to-r from-[#D4AF37] via-[#E5C86B] to-[#B83B2A] bg-clip-text text-transparent">
                从斩蛇起义到王莽代汉的帝国兴衰史诗
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[var(--han-muted)] leading-relaxed max-w-2xl">
              公元前202年刘邦汜水登基，定都长安，开启了奠定华夏民族与文化正统的大汉时代。
              本图谱全景呈现<strong className="text-[var(--han-ink)] font-semibold">楚汉序章</strong>、
              <strong className="text-[var(--han-ink)] font-semibold">国运曲线</strong>、
              <strong className="text-[var(--han-ink)] font-semibold">十四朝帝王档案</strong>、
              <strong className="text-[var(--han-ink)] font-semibold">D3人物关系网络</strong>与
              <strong className="text-[var(--han-ink)] font-semibold">皇位非常更迭谱系</strong>。
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onQuickJump('timeline')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B83B2A] hover:bg-[#a13223] text-[#F6EFE2] text-sm font-semibold shadow-lg shadow-[#B83B2A]/25 transition-all"
              >
                <Crown className="w-4 h-4" />
                <span>探索国运与帝王时间轴</span>
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onQuickJump('network')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--han-border-strong)] bg-[var(--han-surface)] hover:border-[var(--han-gold)] text-[var(--han-ink)] text-sm font-medium transition-all"
              >
                <Compass className="w-4 h-4 text-[var(--han-gold)]" />
                <span>进入人物关系图谱</span>
              </button>
              <button
                type="button"
                onClick={() => onQuickJump('succession')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--han-border)] bg-[var(--han-surface)] hover:border-[var(--han-jade)] text-[var(--han-ink)] text-sm font-medium transition-all"
              >
                <Flame className="w-4 h-4 text-[#3E6B65]" />
                <span>皇位更迭世系树</span>
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="han-card rounded-2xl p-5 relative overflow-hidden">
              <HanCloudPattern className="w-44 h-8 text-[var(--han-gold)] opacity-35 absolute top-3 right-3 pointer-events-none" />
              <div className="flex items-center gap-2.5 mb-4">
                <span className="han-seal px-2 py-0.5 rounded text-[11px] font-bold">西汉概览</span>
                <span className="text-xs text-[var(--han-muted)]">前汉 · 长安 · 十二帝十四纪</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {stats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl p-3.5 border border-[var(--han-border)] bg-[var(--han-bg)]/55"
                  >
                    <div className="text-[11px] text-[var(--han-muted)]">{s.label}</div>
                    <div className="font-serif text-lg sm:text-xl font-bold text-[var(--han-gold)] mt-0.5">
                      {s.value}
                    </div>
                    <div className="text-[11px] text-[var(--han-muted)] mt-1">{s.sub}</div>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-[var(--han-border)] flex items-center justify-between text-xs text-[var(--han-muted)]">
                <span>“明犯强汉者，虽远必诛”</span>
                <span className="font-serif text-[var(--han-ink)]">—— 陈汤 · 汉元帝建昭三年</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
