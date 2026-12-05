import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  MapPin,
  Swords,
  Sparkles,
  Award,
  AlertTriangle,
  Quote,
} from 'lucide-react';
import { HERO_TRIAD_MEMBERS, PROLOGUE_NODES } from '../data/prologue';
import { BambooDivider } from './HanMotifs';

export const PrologueSection: React.FC = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [activeNodeId, setActiveNodeId] = useState<string>(PROLOGUE_NODES[0].id);
  const [selectedHeroId, setSelectedHeroId] = useState<string>('liubang');

  const activeNode =
    PROLOGUE_NODES.find((n) => n.id === activeNodeId) || PROLOGUE_NODES[0];
  const selectedHero =
    HERO_TRIAD_MEMBERS.find((h) => h.id === selectedHeroId) || HERO_TRIAD_MEMBERS[0];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-6">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <BambooDivider
            id="prologue"
            seal="序章"
            title="楚汉风云与大汉肇基（前209年 – 前202年）"
            subtitle="从大泽乡星火到汜水登基，看沛公刘邦与“汉初三杰”如何改写华夏格局"
          />
        </div>
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--han-border)] bg-[var(--han-surface)] hover:border-[var(--han-gold)] text-xs font-medium text-[var(--han-ink)] shrink-0 transition-colors"
        >
          {isOpen ? (
            <>
              <span>收起序章</span>
              <ChevronUp className="w-4 h-4 text-[var(--han-gold)]" />
            </>
          ) : (
            <>
              <span>展开序章</span>
              <ChevronDown className="w-4 h-4 text-[var(--han-gold)]" />
            </>
          )}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden space-y-6"
          >
            {/* 七大历史节点横向轨道 */}
            <div className="han-card rounded-2xl p-4 sm:p-6">
              <div className="flex items-center justify-between gap-2 mb-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[var(--han-gold)]">
                  <Swords className="w-4 h-4" />
                  <span>灭秦争霸七重奏 · 点击节点追溯建国脉络</span>
                </div>
                <span className="text-[11px] text-[var(--han-muted)] hidden sm:inline">
                  可左右滑动查看全部七个关键节点
                </span>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-3 han-scrollbar">
                {PROLOGUE_NODES.map((node, idx) => {
                  const isActive = node.id === activeNode.id;
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveNodeId(node.id)}
                      className={`group relative text-left min-w-[205px] max-w-[225px] shrink-0 rounded-xl p-3.5 border transition-all ${
                        isActive
                          ? 'bg-[#B83B2A]/14 border-[#B83B2A] shadow-md shadow-[#B83B2A]/15'
                          : 'bg-[var(--han-bg)]/60 border-[var(--han-border)] hover:border-[var(--han-gold)]/60'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span
                          className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                            isActive
                              ? 'bg-[#B83B2A] text-[#F6EFE2]'
                              : 'bg-[var(--han-surface)] text-[var(--han-gold)] border border-[var(--han-border)]'
                          }`}
                        >
                          0{idx + 1} · {node.year}
                        </span>
                      </div>
                      <h3 className="font-serif font-bold text-sm text-[var(--han-ink)] group-hover:text-[var(--han-gold)] transition-colors">
                        {node.title}
                      </h3>
                      <p className="text-[11px] text-[var(--han-muted)] mt-1 line-clamp-2 leading-relaxed">
                        {node.subtitle}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* 当前节点详情展开 */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeNode.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="mt-3 rounded-xl border border-[var(--han-border)] bg-[var(--han-bg)]/65 p-4 sm:p-5 grid md:grid-cols-12 gap-4"
                >
                  <div className="md:col-span-8 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="han-seal px-2 py-0.5 rounded text-[11px] font-bold">
                        {activeNode.year}
                      </span>
                      <h4 className="font-serif text-lg font-bold text-[var(--han-ink)]">
                        {activeNode.title}
                      </h4>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--han-muted)]">
                        <MapPin className="w-3.5 h-3.5 text-[#3E6B65]" />
                        {activeNode.location}
                      </span>
                    </div>
                    <p className="text-sm text-[var(--han-ink)]/90 leading-relaxed">
                      {activeNode.detail}
                    </p>
                  </div>

                  <div className="md:col-span-4 rounded-lg border border-[var(--han-gold)]/30 bg-[var(--han-gold)]/8 p-3.5 flex flex-col justify-between gap-3">
                    <div>
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[var(--han-gold)] flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>历史转折意义</span>
                      </div>
                      <p className="text-xs text-[var(--han-ink)]/90 mt-1.5 leading-relaxed">
                        {activeNode.turningPoint}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[var(--han-border)]">
                      {activeNode.keyFigures.map((fig) => (
                        <span
                          key={fig}
                          className="text-[11px] px-2 py-0.5 rounded bg-[var(--han-surface)] border border-[var(--han-border)] text-[var(--han-muted)]"
                        >
                          {fig}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* 汉初三杰与高祖刘邦交互卡片 */}
            <div className="han-card rounded-2xl p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <div>
                  <h3 className="font-serif text-lg font-bold text-[var(--han-ink)] flex items-center gap-2">
                    <Award className="w-4 h-4 text-[var(--han-gold)]" />
                    <span>高祖与“汉初三杰”交互档案</span>
                  </h3>
                  <p className="text-xs text-[var(--han-muted)] mt-0.5">
                    点击卡片查看他们在建国中的核心贡献、千古典故与最终结局
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {HERO_TRIAD_MEMBERS.map((hero) => {
                  const isSelected = hero.id === selectedHero.id;
                  return (
                    <button
                      key={hero.id}
                      type="button"
                      onClick={() => setSelectedHeroId(hero.id)}
                      className={`text-left rounded-xl p-3.5 border transition-all relative overflow-hidden ${
                        isSelected
                          ? 'border-[var(--han-gold)] bg-gradient-to-br from-[#D4AF37]/15 to-[#B83B2A]/10 shadow-lg'
                          : 'border-[var(--han-border)] bg-[var(--han-bg)]/55 hover:border-[var(--han-gold)]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-serif font-bold ${
                            isSelected
                              ? 'han-seal'
                              : 'han-seal-outline'
                          }`}
                        >
                          {hero.sealText}
                        </span>
                        <span className="text-[11px] text-[var(--han-muted)]">
                          字 {hero.courtesyName}
                        </span>
                      </div>
                      <div className="font-serif text-lg font-bold text-[var(--han-ink)] mt-2.5">
                        {hero.name}
                      </div>
                      <div className="text-xs text-[var(--han-muted)] mt-0.5">
                        {hero.roleTitle}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* 选中人物深度展开 */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedHero.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24 }}
                  className="mt-4 rounded-xl border border-[var(--han-border)] bg-[var(--han-bg)]/65 p-4 sm:p-5 grid lg:grid-cols-12 gap-5"
                >
                  <div className="lg:col-span-7 space-y-3">
                    <div className="flex items-center gap-3">
                      <span className="han-seal px-2.5 py-1 rounded text-xs font-bold">
                        {selectedHero.sealText}
                      </span>
                      <div>
                        <h4 className="font-serif text-lg font-bold text-[var(--han-ink)]">
                          {selectedHero.name} · {selectedHero.roleTitle}
                        </h4>
                      </div>
                    </div>

                    <div className="rounded-lg border-l-2 border-[var(--han-gold)] bg-[var(--han-surface)]/75 px-3.5 py-2.5 text-xs sm:text-sm italic text-[var(--han-ink)]/90 flex gap-2">
                      <Quote className="w-4 h-4 text-[var(--han-gold)] shrink-0 mt-0.5" />
                      <span>“{selectedHero.quote}”</span>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-[#528A82] mb-1.5">
                        建国核心贡献
                      </div>
                      <ul className="space-y-1.5">
                        {selectedHero.coreContribution.map((c, idx) => (
                          <li
                            key={idx}
                            className="text-xs sm:text-sm text-[var(--han-ink)]/90 flex items-start gap-2 leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[var(--han-gold)] mt-2 shrink-0" />
                            <span>{c}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between gap-4 border-t lg:border-t-0 lg:border-l border-[var(--han-border)] pt-4 lg:pt-0 lg:pl-5">
                    <div>
                      <div className="text-xs font-semibold text-[var(--han-gold)] mb-2">
                        传世典故
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedHero.famousAllusions.map((a) => (
                          <span
                            key={a}
                            className="text-xs px-2.5 py-1 rounded-md bg-[var(--han-surface)] border border-[var(--han-border)] text-[var(--han-ink)]"
                          >
                            {a}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="rounded-lg border border-[#B83B2A]/35 bg-[#B83B2A]/10 p-3.5">
                      <div className="text-xs font-semibold text-[#E57363] flex items-center gap-1.5 mb-1">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        <span>最终结局</span>
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--han-ink)]/90 leading-relaxed">
                        {selectedHero.finalFate}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
