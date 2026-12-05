import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  AlertCircle,
  TrendingUp,
  Clock,
  Filter,
} from 'lucide-react';
import { EMPERORS } from '../data/emperors';
import { FORTUNE_CURVE_POINTS } from '../data/fortuneCurve';
import { EmperorProfile, FortuneCurvePoint } from '../data/types';
import { BambooDivider } from './HanMotifs';

interface TimelineAndCurveProps {
  selectedEmperorId: string;
  onSelectEmperor: (emperorId: string, scrollToProfile?: boolean) => void;
}

type EraFilterKey = 'all' | 'early' | 'wenjing' | 'wudi' | 'zhaoxuan' | 'late';

const ERA_FILTERS: { key: EraFilterKey; label: string; ids: string[] }[] = [
  { key: 'all', label: '全朝十四纪', ids: EMPERORS.map((e) => e.id) },
  { key: 'early', label: '开国与吕后称制', ids: ['gaozu', 'huidi', 'lvhou'] },
  { key: 'wenjing', label: '文景之治', ids: ['wendi', 'jingdi'] },
  { key: 'wudi', label: '武帝雄图', ids: ['wudi'] },
  { key: 'zhaoxuan', label: '昭宣中兴', ids: ['zhaodi', 'feidi', 'xuandi'] },
  {
    key: 'late',
    label: '元成衰落与王莽代汉',
    ids: ['yuandi', 'chengdi', 'aidi', 'pingdi', 'ruziying'],
  },
];

// 将公元前(负数)与公元后(正数,无0年)转换为连续线性坐标 (-202..8 -> -202..7)
const toLinearYear = (year: number): number => (year > 0 ? year - 1 : year);

export const TimelineAndCurve: React.FC<TimelineAndCurveProps> = ({
  selectedEmperorId,
  onSelectEmperor,
}) => {
  const [eraFilter, setEraFilter] = useState<EraFilterKey>('all');
  const [hoverPoint, setHoverPoint] = useState<FortuneCurvePoint | null>(null);
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const timelineScrollRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const selectedEmperor = useMemo(
    () => EMPERORS.find((e) => e.id === selectedEmperorId) || EMPERORS[0],
    [selectedEmperorId]
  );

  const visibleEmperors = useMemo(() => {
    const f = ERA_FILTERS.find((x) => x.key === eraFilter) || ERA_FILTERS[0];
    return EMPERORS.filter((e) => f.ids.includes(e.id));
  }, [eraFilter]);

  // 自动将选中的皇帝卡片滚动到视野中心
  useEffect(() => {
    const el = cardRefs.current[selectedEmperorId];
    if (el && timelineScrollRef.current) {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [selectedEmperorId]);

  // D3 国运兴衰曲线图
  useEffect(() => {
    const container = svgContainerRef.current;
    if (!container) return;

    const renderChart = () => {
      const width = container.clientWidth || 900;
      const height = 270;
      const margin = { top: 26, right: 28, bottom: 38, left: 42 };
      const innerW = width - margin.left - margin.right;
      const innerH = height - margin.top - margin.bottom;

      const root = d3.select(container);
      root.selectAll('svg').remove();

      const svg = root
        .append('svg')
        .attr('width', width)
        .attr('height', height)
        .attr('viewBox', `0 0 ${width} ${height}`)
        .attr('class', 'overflow-visible select-none');

      const defs = svg.append('defs');

      // 鎏金面积渐变
      const areaGrad = defs
        .append('linearGradient')
        .attr('id', 'han-fortune-area')
        .attr('x1', '0%')
        .attr('y1', '0%')
        .attr('x2', '0%')
        .attr('y2', '100%');
      areaGrad.append('stop').attr('offset', '0%').attr('stop-color', '#D4AF37').attr('stop-opacity', 0.42);
      areaGrad.append('stop').attr('offset', '65%').attr('stop-color', '#B83B2A').attr('stop-opacity', 0.14);
      areaGrad.append('stop').attr('offset', '100%').attr('stop-color', '#121214').attr('stop-opacity', 0);

      // 曲线渐变
      const lineGrad = defs
        .append('linearGradient')
        .attr('id', 'han-fortune-line')
        .attr('x1', '0%')
        .attr('y1', '0%')
        .attr('x2', '100%')
        .attr('y2', '0%');
      lineGrad.append('stop').attr('offset', '0%').attr('stop-color', '#D4AF37');
      lineGrad.append('stop').attr('offset', '45%').attr('stop-color', '#F2D06B');
      lineGrad.append('stop').attr('offset', '75%').attr('stop-color', '#528A82');
      lineGrad.append('stop').attr('offset', '100%').attr('stop-color', '#B83B2A');

      const g = svg.append('g').attr('transform', `translate(${margin.left},${margin.top})`);

      const xScale = d3
        .scaleLinear()
        .domain([toLinearYear(-202), toLinearYear(8)])
        .range([0, innerW]);

      const yScale = d3.scaleLinear().domain([0, 105]).range([innerH, 0]);

      // 横向网格线
      [25, 50, 75, 100].forEach((val) => {
        g.append('line')
          .attr('x1', 0)
          .attr('x2', innerW)
          .attr('y1', yScale(val))
          .attr('y2', yScale(val))
          .attr('stroke', 'currentColor')
          .attr('stroke-opacity', 0.1)
          .attr('stroke-dasharray', '3,4');

        g.append('text')
          .attr('x', -10)
          .attr('y', yScale(val) + 4)
          .attr('text-anchor', 'end')
          .attr('fill', 'var(--han-muted)')
          .attr('font-size', 10)
          .text(val);
      });

      // 各皇帝在位时代背景带（点击直接选中皇帝）
      EMPERORS.forEach((emp: EmperorProfile) => {
        const x1 = xScale(toLinearYear(emp.startYear));
        const x2 = xScale(toLinearYear(emp.endYear));
        const bandW = Math.max(x2 - x1, 6);
        const isSelected = emp.id === selectedEmperorId;

        g.append('rect')
          .attr('x', x1)
          .attr('y', 0)
          .attr('width', bandW)
          .attr('height', innerH)
          .attr('fill', isSelected ? (emp.isTransition ? '#B83B2A' : '#D4AF37') : 'transparent')
          .attr('fill-opacity', isSelected ? 0.16 : 0)
          .attr('stroke', isSelected ? '#D4AF37' : 'var(--han-border)')
          .attr('stroke-opacity', isSelected ? 0.65 : 0.25)
          .attr('stroke-width', isSelected ? 1.2 : 0.5)
          .attr('class', 'cursor-pointer transition-all')
          .on('click', () => onSelectEmperor(emp.id));
      });

      // X 轴年份刻度
      const tickYears = [-202, -180, -157, -141, -87, -74, -49, -33, -7, 8];
      tickYears.forEach((yr) => {
        const x = xScale(toLinearYear(yr));
        g.append('line')
          .attr('x1', x)
          .attr('x2', x)
          .attr('y1', innerH)
          .attr('y2', innerH + 5)
          .attr('stroke', 'var(--han-muted)')
          .attr('stroke-opacity', 0.45);

        g.append('text')
          .attr('x', x)
          .attr('y', innerH + 20)
          .attr('text-anchor', 'middle')
          .attr('fill', 'var(--han-muted)')
          .attr('font-size', 10)
          .text(yr < 0 ? `前${Math.abs(yr)}` : `公元${yr}`);
      });

      // 平滑面积与曲线
      const areaGen = d3
        .area<FortuneCurvePoint>()
        .x((d) => xScale(toLinearYear(d.year)))
        .y0(innerH)
        .y1((d) => yScale(d.index))
        .curve(d3.curveMonotoneX);

      const lineGen = d3
        .line<FortuneCurvePoint>()
        .x((d) => xScale(toLinearYear(d.year)))
        .y((d) => yScale(d.index))
        .curve(d3.curveMonotoneX);

      g.append('path')
        .datum(FORTUNE_CURVE_POINTS)
        .attr('fill', 'url(#han-fortune-area)')
        .attr('d', areaGen);

      const linePath = g
        .append('path')
        .datum(FORTUNE_CURVE_POINTS)
        .attr('fill', 'none')
        .attr('stroke', 'url(#han-fortune-line)')
        .attr('stroke-width', 2.8)
        .attr('d', lineGen);

      // 首次绘制描边动画
      const totalLen = linePath.node()?.getTotalLength() || 0;
      if (totalLen > 0) {
        linePath
          .attr('stroke-dasharray', `${totalLen} ${totalLen}`)
          .attr('stroke-dashoffset', totalLen)
          .transition()
          .duration(900)
          .ease(d3.easeCubicOut)
          .attr('stroke-dashoffset', 0);
      }

      // 关键里程碑节点与标注
      const nodesGroup = g.append('g');
      FORTUNE_CURVE_POINTS.forEach((pt) => {
        const cx = xScale(toLinearYear(pt.year));
        const cy = yScale(pt.index);
        const isCurrentEmp = pt.emperorId === selectedEmperorId;

        if (pt.milestoneLabel) {
          nodesGroup
            .append('text')
            .attr('x', cx)
            .attr('y', cy - 11)
            .attr('text-anchor', pt.year <= -195 ? 'start' : pt.year >= 5 ? 'end' : 'middle')
            .attr('fill', isCurrentEmp ? '#D4AF37' : 'var(--han-muted)')
            .attr('font-size', 10)
            .attr('font-weight', isCurrentEmp ? 700 : 500)
            .attr('class', 'pointer-events-none')
            .text(pt.milestoneLabel);
        }

        nodesGroup
          .append('circle')
          .attr('cx', cx)
          .attr('cy', cy)
          .attr('r', isCurrentEmp ? 5.5 : pt.milestoneLabel ? 4 : 2.8)
          .attr('fill', isCurrentEmp ? '#B83B2A' : '#D4AF37')
          .attr('stroke', '#121214')
          .attr('stroke-width', 1.5)
          .attr('class', 'cursor-pointer transition-transform')
          .on('mouseenter', () => setHoverPoint(pt))
          .on('mouseleave', () => setHoverPoint(null))
          .on('click', () => onSelectEmperor(pt.emperorId));
      });
    };

    renderChart();
    const ro = new ResizeObserver(renderChart);
    ro.observe(container);
    return () => ro.disconnect();
  }, [selectedEmperorId, onSelectEmperor]);

  const currentIdx = EMPERORS.findIndex((e) => e.id === selectedEmperorId);
  const goPrev = () => {
    const prev = EMPERORS[(currentIdx - 1 + EMPERORS.length) % EMPERORS.length];
    onSelectEmperor(prev.id);
  };
  const goNext = () => {
    const next = EMPERORS[(currentIdx + 1) % EMPERORS.length];
    onSelectEmperor(next.id);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-8 pb-6">
      <BambooDivider
        id="timeline"
        seal="国运"
        title="西汉全景时间轴 & 国运兴衰曲线（前202年 – 公元8年）"
        subtitle="点击国运曲线或下方任意帝王卡片，高亮所属时代并联动切换帝王全景档案"
      />

      {/* 国运兴衰曲线图卡片 */}
      <div className="han-card rounded-2xl p-4 sm:p-6 mb-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
          <div className="flex items-center gap-2.5">
            <TrendingUp className="w-4 h-4 text-[var(--han-gold)]" />
            <h3 className="font-serif text-base sm:text-lg font-bold text-[var(--han-ink)]">
              大汉二百一十年国运兴衰指数曲线
            </h3>
            <span className="text-[11px] px-2 py-0.5 rounded bg-[var(--han-surface)] border border-[var(--han-border)] text-[var(--han-muted)]">
              当前聚焦：{selectedEmperor.title} · {selectedEmperor.name}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px] text-[var(--han-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#D4AF37]/30 border border-[#D4AF37]" />
              <span>正统皇帝区间</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-sm bg-[#B83B2A]/30 border border-[#B83B2A]" />
              <span>特殊过渡期</span>
            </span>
          </div>
        </div>

        {/* 悬停动态提示条 */}
        <div className="min-h-[38px] mb-2 rounded-lg border border-[var(--han-border)] bg-[var(--han-bg)]/60 px-3.5 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
          {hoverPoint ? (
            <>
              <div className="flex items-center gap-2">
                <span className="font-bold text-[var(--han-gold)]">{hoverPoint.yearLabel}</span>
                <span className="px-1.5 py-0.5 rounded bg-[#B83B2A]/15 text-[#E57363] font-medium">
                  {hoverPoint.phaseTitle}
                </span>
                <span className="text-[var(--han-ink)]">{hoverPoint.description}</span>
              </div>
              <span className="font-serif font-bold text-[var(--han-gold)]">
                国运指数 {hoverPoint.index} / 100
              </span>
            </>
          ) : (
            <div className="flex items-center justify-between w-full text-[var(--han-muted)]">
              <span>
                脉络：开国休养 → 吕后称制 → 文景之治 → 武帝极盛 → 巫蛊低谷 → 昭宣中兴 → 元成衰落 → 外戚专权 → 王莽代汉
              </span>
              <span className="hidden md:inline text-[11px]">悬停节点查看详细态势 · 点击跳转</span>
            </div>
          )}
        </div>

        <div ref={svgContainerRef} className="w-full text-[var(--han-ink)]" />
      </div>

      {/* 交互时间轴卡片条 */}
      <div className="han-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 text-xs text-[var(--han-muted)] mr-1">
              <Filter className="w-3.5 h-3.5 text-[var(--han-gold)]" />
              时代分期：
            </span>
            {ERA_FILTERS.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setEraFilter(f.key)}
                className={`px-2.5 py-1 rounded-lg text-xs transition-all border ${
                  eraFilter === f.key
                    ? 'bg-[#B83B2A] border-[#B83B2A] text-[#F6EFE2] font-medium'
                    : 'bg-[var(--han-bg)]/60 border-[var(--han-border)] text-[var(--han-muted)] hover:text-[var(--han-ink)]'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              className="p-1.5 rounded-lg border border-[var(--han-border)] bg-[var(--han-bg)]/60 hover:border-[var(--han-gold)] text-[var(--han-ink)] transition-colors"
              title="上一朝"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-serif text-[var(--han-muted)]">
              第 {selectedEmperor.order} / {EMPERORS.length} 纪
            </span>
            <button
              type="button"
              onClick={goNext}
              className="p-1.5 rounded-lg border border-[var(--han-border)] bg-[var(--han-bg)]/60 hover:border-[var(--han-gold)] text-[var(--han-ink)] transition-colors"
              title="下一朝"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={timelineScrollRef}
          className="flex gap-3 overflow-x-auto pb-3 han-scrollbar"
        >
          {visibleEmperors.map((emp) => {
            const isSelected = emp.id === selectedEmperorId;
            return (
              <motion.button
                key={emp.id}
                ref={(el) => {
                  cardRefs.current[emp.id] = el;
                }}
                whileHover={{ y: -2 }}
                type="button"
                onClick={() => onSelectEmperor(emp.id, true)}
                className={`min-w-[205px] max-w-[215px] shrink-0 text-left rounded-xl p-3.5 border transition-all relative ${
                  isSelected
                    ? emp.isTransition
                      ? 'bg-[#B83B2A]/16 border-[#B83B2A] shadow-lg shadow-[#B83B2A]/20'
                      : 'bg-gradient-to-b from-[#D4AF37]/16 to-[#B83B2A]/8 border-[#D4AF37] shadow-lg shadow-[#D4AF37]/15'
                    : 'bg-[var(--han-bg)]/65 border-[var(--han-border)] hover:border-[var(--han-gold)]/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`text-[11px] font-bold px-2 py-0.5 rounded ${
                      emp.isTransition
                        ? 'bg-[#B83B2A]/20 text-[#E57363] border border-[#B83B2A]/40'
                        : isSelected
                        ? 'bg-[#D4AF37] text-[#121214]'
                        : 'bg-[var(--han-surface)] text-[var(--han-muted)]'
                    }`}
                  >
                    {emp.isTransition ? emp.transitionTag : `第 ${emp.order} 纪`}
                  </span>
                  <span className="text-[11px] text-[var(--han-muted)] flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {emp.reignDurationText.split('（')[0]}
                  </span>
                </div>

                <div className="font-serif font-bold text-base text-[var(--han-ink)]">
                  {emp.title}
                </div>
                <div className="text-xs font-medium text-[var(--han-gold)] mt-0.5 truncate">
                  {emp.name}
                </div>
                <div className="text-[11px] text-[var(--han-muted)] mt-1">
                  {emp.reignDisplay}
                </div>

                {/* 国运小进度条 */}
                <div className="mt-3 pt-2 border-t border-[var(--han-border)]">
                  <div className="flex items-center justify-between text-[10px] text-[var(--han-muted)] mb-1">
                    <span>{emp.eraPhase}</span>
                    <span className="font-semibold text-[var(--han-ink)]">{emp.fortuneIndex}</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[var(--han-surface)] overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${emp.fortuneIndex}%`,
                        background: emp.isTransition
                          ? '#B83B2A'
                          : emp.fortuneIndex >= 80
                          ? '#D4AF37'
                          : '#3E6B65',
                      }}
                    />
                  </div>
                </div>

                {!emp.hasFormalEraName && (
                  <div className="mt-2 inline-flex items-center gap-1 text-[10px] text-[var(--han-muted)]">
                    <AlertCircle className="w-3 h-3 text-[#528A82]" />
                    <span>尚未行年号制</span>
                  </div>
                )}
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
