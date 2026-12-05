import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Info,
  Network,
  Scale,
  ShieldAlert,
  Sparkles,
  UserCheck,
  X,
} from 'lucide-react';
import { EMPERORS } from '../data/emperors';
import { PERSON_NODES } from '../data/characters';
import { EmperorProfile, KeywordCategory } from '../data/types';
import { BambooDivider, SealStamp } from './HanMotifs';

interface EmperorProfilePanelProps {
  selectedEmperorId: string;
  onSelectEmperor: (emperorId: string) => void;
  onJumpToPerson: (personId: string, emperorId: string) => void;
  onFocusEmperorNetwork: (emperorId: string) => void;
}

const KEYWORD_STYLE: Record<KeywordCategory, { label: string; cls: string }> = {
  governance: {
    label: '治政',
    cls: 'border-[#3E6B65]/60 bg-[#3E6B65]/15 text-[#2F5C56] dark:text-[#7AC0B6]',
  },
  military: {
    label: '军事·外交',
    cls: 'border-[#D4AF37]/55 bg-[#D4AF37]/12 text-[#A97D19] dark:text-[#E5C86B]',
  },
  culture: {
    label: '制度·文教',
    cls: 'border-[#C97A3D]/55 bg-[#C97A3D]/14 text-[#A85C23] dark:text-[#E59E63]',
  },
  crisis: {
    label: '危机·变局',
    cls: 'border-[#B83B2A]/60 bg-[#B83B2A]/14 text-[#A63022] dark:text-[#EE7B6C]',
  },
};

const EmperorDetailBody: React.FC<{
  emperor: EmperorProfile;
  onJumpToPerson: (personId: string, emperorId: string) => void;
  onFocusEmperorNetwork: (emperorId: string) => void;
}> = ({ emperor, onJumpToPerson, onFocusEmperorNetwork }) => {
  const [expandedEvents, setExpandedEvents] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (emperor.majorEvents.length > 0) {
      setExpandedEvents({ [emperor.majorEvents[0].id]: true });
    }
  }, [emperor.id, emperor.majorEvents]);

  const toggleEvent = (id: string) => {
    setExpandedEvents((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-6">
      {/* 头部标题 + 一句话总括 */}
      <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--han-border)]">
        <div className="space-y-2 max-w-3xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="han-seal px-2.5 py-1 rounded text-xs font-bold">
              {emperor.isTransition ? emperor.transitionTag : `西汉第 ${emperor.order} 纪`}
            </span>
            <span className="text-xs px-2.5 py-1 rounded-md border border-[var(--han-border)] bg-[var(--han-bg)]/70 text-[var(--han-gold)] font-medium">
              {emperor.eraPhase}
            </span>
            <span className="text-xs text-[var(--han-muted)] flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-[#3E6B65]" />
              {emperor.reignDisplay}（{emperor.reignDurationText}）
            </span>
          </div>

          <h3 className="font-serif text-2xl sm:text-3xl font-black text-[var(--han-ink)]">
            {emperor.title} · {emperor.name}
            {emperor.courtesyName && (
              <span className="text-base font-normal text-[var(--han-muted)] ml-2.5">
                字 {emperor.courtesyName}
              </span>
            )}
          </h3>
          <p className="text-sm sm:text-base text-[var(--han-ink)]/85 leading-relaxed">
            {emperor.oneLiner}
          </p>
        </div>

        <button
          type="button"
          onClick={() => onFocusEmperorNetwork(emperor.id)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#3E6B65] hover:bg-[#335a55] text-[#F6EFE2] text-xs sm:text-sm font-semibold shadow-md transition-colors shrink-0"
        >
          <Network className="w-4 h-4" />
          <span>查看本朝人物关系网</span>
        </button>
      </div>

      {/* 基础印章卡片 */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <SealStamp
          label="庙号"
          value={emperor.templeName}
          variant="vermilion"
          hint={emperor.templeName.includes('无') ? '西汉仅高祖·文·武·宣等有确切正统庙号' : '宗庙祭祀之尊号'}
        />
        <SealStamp label="谥号" value={emperor.posthumousName} variant="gold" hint="盖棺定论之敬称" />
        <SealStamp
          label="在位时间"
          value={emperor.reignDisplay}
          variant="jade"
          hint={`在位时长：${emperor.reignDurationText}`}
        />
        <SealStamp
          label="国运指数"
          value={`${emperor.fortuneIndex} / 100`}
          variant={emperor.fortuneIndex >= 75 ? 'gold' : emperor.fortuneIndex >= 50 ? 'jade' : 'vermilion'}
          hint={emperor.eraPhase}
        />
      </div>

      {/* 年号制度专栏 */}
      <div className="rounded-xl border border-[var(--han-border)] bg-[var(--han-bg)]/60 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="han-seal-outline px-2 py-0.5 rounded text-xs font-bold">年号制度</span>
            <span className="text-xs sm:text-sm font-semibold text-[var(--han-ink)]">
              {emperor.hasFormalEraName ? '已实行正式年号纪年' : '尚未创制正式年号（前武帝时期）'}
            </span>
          </div>
          {emperor.id === 'wudi' && (
            <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#B83B2A] text-[#F6EFE2] font-semibold">
              中国历史首创年号制度
            </span>
          )}
        </div>

        <p className="text-xs text-[var(--han-muted)] leading-relaxed flex items-start gap-2">
          <Info className="w-4 h-4 text-[var(--han-gold)] shrink-0 mt-0.5" />
          <span>{emperor.eraNameSystemNote}</span>
        </p>

        <div className="flex flex-wrap gap-2">
          {emperor.eraNames.map((era) => (
            <div
              key={era.name + era.period}
              className="rounded-lg border border-[var(--han-border)] bg-[var(--han-surface)] px-3 py-1.5 text-xs flex items-center gap-2"
            >
              <span className="font-serif font-bold text-[var(--han-gold)]">{era.name}</span>
              <span className="text-[var(--han-muted)]">{era.period}</span>
              {era.note && (
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#B83B2A]/15 text-[#E57363]">
                  {era.note}
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 核心执政关键词 */}
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-[var(--han-muted)] mb-2.5 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[var(--han-gold)]" />
          <span>核心执政关键词与时代标签</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {emperor.keywords.map((kw) => {
            const st = KEYWORD_STYLE[kw.category];
            return (
              <span
                key={kw.label}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${st.cls}`}
              >
                <span className="opacity-70 text-[10px]">[{st.label}]</span>
                <span>{kw.label}</span>
              </span>
            );
          })}
        </div>
      </div>

      {/* 在位重大历史事件（可点击展开） */}
      <div>
        <div className="flex items-center justify-between gap-2 mb-3">
          <div className="text-sm font-serif font-bold text-[var(--han-ink)] flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-[#B83B2A]" />
            <span>在位重大历史事件（点击展开背景、经过与影响）</span>
          </div>
          <span className="text-[11px] text-[var(--han-muted)]">
            共 {emperor.majorEvents.length} 项重点事件
          </span>
        </div>

        <div className="space-y-3">
          {emperor.majorEvents.map((ev) => {
            const open = !!expandedEvents[ev.id];
            const st = KEYWORD_STYLE[ev.category];
            return (
              <div
                key={ev.id}
                className={`rounded-xl border transition-colors ${
                  open
                    ? 'border-[var(--han-gold)]/55 bg-[var(--han-bg)]/80'
                    : 'border-[var(--han-border)] bg-[var(--han-bg)]/50 hover:border-[var(--han-gold)]/40'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleEvent(ev.id)}
                  className="w-full text-left px-4 py-3.5 flex items-center justify-between gap-3"
                >
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-[var(--han-surface)] border border-[var(--han-border)] text-[var(--han-gold)]">
                      {ev.year}
                    </span>
                    <span className="font-serif font-bold text-sm sm:text-base text-[var(--han-ink)]">
                      {ev.title}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded border ${st.cls}`}>
                      {st.label}
                    </span>
                    {ev.isMilestone && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#B83B2A] text-[#F6EFE2] font-semibold">
                        大汉转折点
                      </span>
                    )}
                  </div>
                  {open ? (
                    <ChevronUp className="w-4 h-4 text-[var(--han-gold)] shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-[var(--han-muted)] shrink-0" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {open && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-1 border-t border-[var(--han-border)] space-y-3 text-xs sm:text-sm">
                        <div className="grid md:grid-cols-3 gap-3 pt-2">
                          <div className="rounded-lg bg-[var(--han-surface)]/70 p-3 border border-[var(--han-border)]">
                            <div className="text-[11px] font-bold text-[var(--han-muted)] mb-1">
                              历史背景
                            </div>
                            <p className="text-[var(--han-ink)]/90 leading-relaxed">
                              {ev.background}
                            </p>
                          </div>
                          <div className="rounded-lg bg-[var(--han-surface)]/70 p-3 border border-[var(--han-border)]">
                            <div className="text-[11px] font-bold text-[var(--han-gold)] mb-1">
                              事件经过
                            </div>
                            <p className="text-[var(--han-ink)]/90 leading-relaxed">
                              {ev.process}
                            </p>
                          </div>
                          <div className="rounded-lg bg-[var(--han-surface)]/70 p-3 border border-[var(--han-border)]">
                            <div className="text-[11px] font-bold text-[#528A82] mb-1">
                              深远影响
                            </div>
                            <p className="text-[var(--han-ink)]/90 leading-relaxed">
                              {ev.impact}
                            </p>
                          </div>
                        </div>

                        {ev.relatedPersonIds.length > 0 && (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <span className="text-[11px] text-[var(--han-muted)] flex items-center gap-1">
                              <UserCheck className="w-3.5 h-3.5 text-[var(--han-gold)]" />
                              核心关联人物（点击定位图谱）：
                            </span>
                            {ev.relatedPersonIds.map((pid) => {
                              const p = PERSON_NODES.find((n) => n.id === pid);
                              if (!p) return null;
                              return (
                                <button
                                  key={pid}
                                  type="button"
                                  onClick={() => onJumpToPerson(pid, emperor.id)}
                                  className="text-[11px] px-2.5 py-0.5 rounded-full border border-[var(--han-border-strong)] bg-[var(--han-surface)] hover:bg-[#B83B2A] hover:text-[#F6EFE2] hover:border-[#B83B2A] text-[var(--han-ink)] transition-colors"
                                >
                                  {p.name}
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      {/* 历史评价与时代定位 */}
      <div className="grid md:grid-cols-12 gap-4 pt-2">
        <div className="md:col-span-8 rounded-xl border border-[var(--han-border)] bg-[var(--han-bg)]/60 p-4">
          <div className="text-xs font-bold text-[var(--han-gold)] flex items-center gap-1.5 mb-1.5">
            <Scale className="w-4 h-4" />
            <span>史学评价</span>
          </div>
          <p className="text-xs sm:text-sm text-[var(--han-ink)]/90 leading-relaxed">
            {emperor.evaluation}
          </p>
        </div>

        <div className="md:col-span-4 rounded-xl border border-[#3E6B65]/45 bg-[#3E6B65]/10 p-4 flex flex-col justify-between">
          <div>
            <div className="text-xs font-bold text-[#528A82] mb-1.5">时代定位</div>
            <p className="text-xs sm:text-sm text-[var(--han-ink)] font-medium leading-relaxed">
              {emperor.historicalPosition}
            </p>
          </div>
          <div className="text-[11px] text-[var(--han-muted)] mt-3 pt-2 border-t border-[#3E6B65]/25">
            本纪关键人物：{emperor.keyFigureIds.length} 位核心节点已接入关系图谱
          </div>
        </div>
      </div>
    </div>
  );
};

export const EmperorProfilePanel: React.FC<EmperorProfilePanelProps> = ({
  selectedEmperorId,
  onSelectEmperor,
  onJumpToPerson,
  onFocusEmperorNetwork,
}) => {
  const idx = EMPERORS.findIndex((e) => e.id === selectedEmperorId);
  const emperor = EMPERORS[idx >= 0 ? idx : 0];

  const handlePrev = () => {
    const prev = EMPERORS[(idx - 1 + EMPERORS.length) % EMPERORS.length];
    onSelectEmperor(prev.id);
  };
  const handleNext = () => {
    const next = EMPERORS[(idx + 1) % EMPERORS.length];
    onSelectEmperor(next.id);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-8">
      <BambooDivider
        id="emperor-profile"
        seal="帝纪"
        title="帝王全景档案面板"
        subtitle="印章档案 · 年号制度考 · 重大历史事件与史学评价"
      />

      {/* 快速选择条 */}
      <div className="flex items-center justify-between gap-2 mb-4 flex-wrap">
        <div className="flex flex-wrap gap-1.5">
          {EMPERORS.map((e) => {
            const active = e.id === emperor.id;
            return (
              <button
                key={e.id}
                type="button"
                onClick={() => onSelectEmperor(e.id)}
                className={`px-2.5 py-1 rounded-lg text-xs border transition-all ${
                  active
                    ? 'bg-[#B83B2A] border-[#B83B2A] text-[#F6EFE2] font-semibold shadow-sm'
                    : 'bg-[var(--han-surface)] border-[var(--han-border)] text-[var(--han-muted)] hover:text-[var(--han-ink)] hover:border-[var(--han-gold)]/50'
                }`}
              >
                {e.order}. {e.title.replace('（海昏侯）', '').replace('（未正式称帝）', '')}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={handlePrev}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--han-border)] bg-[var(--han-surface)] hover:border-[var(--han-gold)] text-xs text-[var(--han-ink)]"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            <span>上一纪</span>
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border border-[var(--han-border)] bg-[var(--han-surface)] hover:border-[var(--han-gold)] text-xs text-[var(--han-ink)]"
          >
            <span>下一纪</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="han-card rounded-2xl p-5 sm:p-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={emperor.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
          >
            <EmperorDetailBody
              emperor={emperor}
              onJumpToPerson={onJumpToPerson}
              onFocusEmperorNetwork={onFocusEmperorNetwork}
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export const EmperorQuickDrawer: React.FC<{
  emperorId: string | null;
  onClose: () => void;
  onJumpToPerson: (personId: string, emperorId: string) => void;
  onFocusEmperorNetwork: (emperorId: string) => void;
}> = ({ emperorId, onClose, onJumpToPerson, onFocusEmperorNetwork }) => {
  const emperor = emperorId ? EMPERORS.find((e) => e.id === emperorId) : null;

  return (
    <AnimatePresence>
      {emperor && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/65 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative z-10 w-full max-w-3xl h-full overflow-y-auto han-scrollbar bg-[var(--han-bg)] border-l border-[var(--han-border-strong)] p-5 sm:p-7 shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-[var(--han-border)]">
              <div className="text-xs font-semibold text-[var(--han-gold)]">
                帝王档案速览抽屉 · {emperor.title}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-lg border border-[var(--han-border)] bg-[var(--han-surface)] hover:border-[#B83B2A] text-[var(--han-ink)]"
                aria-label="关闭抽屉"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <EmperorDetailBody
              emperor={emperor}
              onJumpToPerson={(pid, eid) => {
                onClose();
                onJumpToPerson(pid, eid);
              }}
              onFocusEmperorNetwork={(eid) => {
                onClose();
                onFocusEmperorNetwork(eid);
              }}
            />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
