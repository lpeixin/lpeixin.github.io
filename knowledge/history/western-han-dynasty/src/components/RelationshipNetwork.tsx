import React, { useEffect, useMemo, useRef, useState } from 'react';
import * as d3 from 'd3';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Network,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Search,
  User,
  Skull,
  BookOpen,
  Crown,
  Quote,
} from 'lucide-react';
import { EMPERORS } from '../data/emperors';
import { PERSON_NODES, PERSON_RELATIONS } from '../data/characters';
import { PersonNode, PersonRelation, RelationCategory } from '../data/types';
import { BambooDivider } from './HanMotifs';

interface RelationshipNetworkProps {
  selectedEmperorId: string;
  viewMode: 'single' | 'global';
  onChangeViewMode: (mode: 'single' | 'global') => void;
  onSelectEmperor: (emperorId: string) => void;
  focusedPersonId: string | null;
  onSelectPerson: (personId: string | null) => void;
  onOpenEmperorDrawer: (emperorId: string) => void;
}

const CATEGORY_META: Record<
  RelationCategory,
  { label: string; color: string; badgeCls: string }
> = {
  imperial_blood: {
    label: '皇室血脉',
    color: '#D4AF37',
    badgeCls: 'border-[#D4AF37]/60 bg-[#D4AF37]/15 text-[#D4AF37]',
  },
  consort: {
    label: '后宫妻妾',
    color: '#B83B2A',
    badgeCls: 'border-[#B83B2A]/60 bg-[#B83B2A]/15 text-[#E57363]',
  },
  meritorious: {
    label: '功臣 / 名相 / 名将',
    color: '#4E9A90',
    badgeCls: 'border-[#3E6B65]/70 bg-[#3E6B65]/20 text-[#66B8AD]',
  },
  outer_clan: {
    label: '外戚与权臣',
    color: '#D68443',
    badgeCls: 'border-[#C97A3D]/60 bg-[#C97A3D]/18 text-[#E89B5B]',
  },
};

interface SimNode extends d3.SimulationNodeDatum {
  id: string;
  data: PersonNode;
  radius: number;
}

interface SimLink extends d3.SimulationLinkDatum<SimNode> {
  id: string;
  data: PersonRelation;
}

export const RelationshipNetwork: React.FC<RelationshipNetworkProps> = ({
  selectedEmperorId,
  viewMode,
  onChangeViewMode,
  onSelectEmperor,
  focusedPersonId,
  onSelectPerson,
  onOpenEmperorDrawer,
}) => {
  const [activeCategories, setActiveCategories] = useState<Record<RelationCategory, boolean>>({
    imperial_blood: true,
    consort: true,
    meritorious: true,
    outer_clan: true,
  });
  const [searchTerm, setSearchTerm] = useState('');
  const svgRef = useRef<SVGSVGElement | null>(null);
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);

  const currentEmperor = useMemo(
    () => EMPERORS.find((e) => e.id === selectedEmperorId) || EMPERORS[0],
    [selectedEmperorId]
  );

  // 根据视角与筛选条件构建子图数据
  const { visibleNodes, visibleLinks } = useMemo(() => {
    let baseNodeIds: Set<string>;
    let candidateRelations: PersonRelation[];

    if (viewMode === 'single') {
      baseNodeIds = new Set(currentEmperor.keyFigureIds);
      candidateRelations = PERSON_RELATIONS.filter(
        (r) =>
          (r.emperorIds.includes(currentEmperor.id) ||
            (baseNodeIds.has(r.source) && baseNodeIds.has(r.target))) &&
          baseNodeIds.has(r.source) &&
          baseNodeIds.has(r.target)
      );
    } else {
      baseNodeIds = new Set(PERSON_NODES.map((n) => n.id));
      candidateRelations = PERSON_RELATIONS;
    }

    const filteredLinks = candidateRelations.filter((r) => activeCategories[r.category]);
    const connectedByVisibleLink = new Set<string>();
    filteredLinks.forEach((l) => {
      connectedByVisibleLink.add(l.source);
      connectedByVisibleLink.add(l.target);
    });

    const filteredNodes = PERSON_NODES.filter((n) => {
      if (!baseNodeIds.has(n.id)) return false;
      if (viewMode === 'single' && n.emperorId === currentEmperor.id) return true;
      return activeCategories[n.primaryCategory] || connectedByVisibleLink.has(n.id);
    });

    const nodeSet = new Set(filteredNodes.map((n) => n.id));
    const finalLinks = filteredLinks.filter(
      (l) => nodeSet.has(l.source) && nodeSet.has(l.target)
    );

    return { visibleNodes: filteredNodes, visibleLinks: finalLinks };
  }, [viewMode, currentEmperor, activeCategories]);

  // 搜索匹配下拉建议
  const searchMatches = useMemo(() => {
    const q = searchTerm.trim();
    if (!q) return [];
    return PERSON_NODES.filter(
      (p) => p.name.includes(q) || p.role.includes(q) || p.allusions.some((a) => a.includes(q))
    ).slice(0, 6);
  }, [searchTerm]);

  const activePerson = useMemo(() => {
    if (focusedPersonId) {
      return PERSON_NODES.find((p) => p.id === focusedPersonId) || null;
    }
    return null;
  }, [focusedPersonId]);

  const activePersonConnections = useMemo(() => {
    if (!activePerson) return [];
    return visibleLinks
      .filter((l) => l.source === activePerson.id || l.target === activePerson.id)
      .map((l) => {
        const otherId = l.source === activePerson.id ? l.target : l.source;
        const other = PERSON_NODES.find((p) => p.id === otherId);
        return other ? { relation: l, person: other } : null;
      })
      .filter((x): x is { relation: PersonRelation; person: PersonNode } => x !== null);
  }, [activePerson, visibleLinks]);

  const toggleCategory = (cat: RelationCategory) => {
    setActiveCategories((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  // D3 力导向图构建与交互
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const width = svgEl.clientWidth || 760;
    const height = 560;

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();
    svg.attr('viewBox', `0 0 ${width} ${height}`);

    // 背景点击取消选中
    svg
      .append('rect')
      .attr('width', width)
      .attr('height', height)
      .attr('fill', 'transparent')
      .on('click', () => onSelectPerson(null));

    const container = svg.append('g').attr('class', 'network-zoom-layer');

    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.4, 2.8])
      .on('zoom', (event) => {
        container.attr('transform', event.transform);
      });
    zoomBehaviorRef.current = zoom;
    svg.call(zoom);

    const simNodes: SimNode[] = visibleNodes.map((n) => ({
      id: n.id,
      data: n,
      radius: n.isEmperor ? 16 + n.importance * 0.8 : 11 + n.importance * 0.75,
    }));

    const nodeById = new Map(simNodes.map((n) => [n.id, n]));
    const simLinks: SimLink[] = visibleLinks
      .map((r) => ({
        id: r.id,
        source: nodeById.get(r.source)!,
        target: nodeById.get(r.target)!,
        data: r,
      }))
      .filter((l) => l.source && l.target);

    const linkGroup = container.append('g').attr('class', 'links');
    const linkLabelGroup = container.append('g').attr('class', 'link-labels');
    const nodeGroup = container.append('g').attr('class', 'nodes');

    const linkSelection = linkGroup
      .selectAll('line')
      .data(simLinks)
      .enter()
      .append('line')
      .attr('stroke', (d) => CATEGORY_META[d.data.category].color)
      .attr('stroke-width', 1.8)
      .attr('stroke-opacity', 0.55)
      .attr('stroke-dasharray', (d) =>
        d.data.category === 'outer_clan' ? '5,3' : null
      );

    const linkLabelSelection = linkLabelGroup
      .selectAll('text')
      .data(simLinks)
      .enter()
      .append('text')
      .attr('font-size', 9.5)
      .attr('fill', 'var(--han-ink)')
      .attr('text-anchor', 'middle')
      .attr('opacity', 0)
      .attr('class', 'pointer-events-none select-none font-medium')
      .text((d) => d.data.label);

    const nodeSelection = nodeGroup
      .selectAll('g')
      .data(simNodes)
      .enter()
      .append('g')
      .attr('class', 'cursor-pointer');

    // 外圈帝王光环
    nodeSelection
      .filter((d) => Boolean(d.data.isEmperor))
      .append('circle')
      .attr('r', (d) => d.radius + 4)
      .attr('fill', 'none')
      .attr('stroke', '#D4AF37')
      .attr('stroke-width', 1.3)
      .attr('stroke-dasharray', '3,2')
      .attr('opacity', 0.75);

    nodeSelection
      .append('circle')
      .attr('r', (d) => d.radius)
      .attr('fill', (d) => CATEGORY_META[d.data.primaryCategory].color)
      .attr('fill-opacity', 0.88)
      .attr('stroke', '#121214')
      .attr('stroke-width', 2);

    nodeSelection
      .append('text')
      .attr('dy', (d) => d.radius + 14)
      .attr('text-anchor', 'middle')
      .attr('font-size', (d) => (d.data.importance >= 8 ? 12 : 11))
      .attr('font-weight', (d) => (d.data.isEmperor ? 700 : 500))
      .attr('fill', 'var(--han-ink)')
      .attr('class', 'select-none pointer-events-none')
      .text((d) => d.data.name);

    nodeSelection.on('click', (event, d) => {
      event.stopPropagation();
      onSelectPerson(d.id);
    });

    const simulation = d3
      .forceSimulation<SimNode>(simNodes)
      .force(
        'link',
        d3
          .forceLink<SimNode, SimLink>(simLinks)
          .id((d) => d.id)
          .distance(viewMode === 'single' ? 115 : 95)
          .strength(0.65)
      )
      .force('charge', d3.forceManyBody().strength(viewMode === 'single' ? -420 : -290))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force(
        'collision',
        d3.forceCollide<SimNode>().radius((d) => d.radius + 18)
      );

    const drag = d3
      .drag<SVGGElement, SimNode>()
      .on('start', (event, d) => {
        if (!event.active) simulation.alphaTarget(0.25).restart();
        d.fx = d.x;
        d.fy = d.y;
      })
      .on('drag', (event, d) => {
        d.fx = event.x;
        d.fy = event.y;
      })
      .on('end', (event, d) => {
        if (!event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
      });

    nodeSelection.call(drag);

    simulation.on('tick', () => {
      linkSelection
        .attr('x1', (d) => (d.source as SimNode).x || 0)
        .attr('y1', (d) => (d.source as SimNode).y || 0)
        .attr('x2', (d) => (d.target as SimNode).x || 0)
        .attr('y2', (d) => (d.target as SimNode).y || 0);

      linkLabelSelection
        .attr('x', (d) => (((d.source as SimNode).x || 0) + ((d.target as SimNode).x || 0)) / 2)
        .attr(
          'y',
          (d) => (((d.source as SimNode).y || 0) + ((d.target as SimNode).y || 0)) / 2 - 4
        );

      nodeSelection.attr('transform', (d) => `translate(${d.x || 0},${d.y || 0})`);
    });

    // 保存高亮更新函数以便 focusedPersonId 变化时不重建仿真
    (svgEl as unknown as { __updateHighlight?: (pid: string | null) => void }).__updateHighlight = (
      pid: string | null
    ) => {
      if (!pid) {
        nodeSelection.transition().duration(180).attr('opacity', 1);
        linkSelection
          .transition()
          .duration(180)
          .attr('stroke-opacity', 0.55)
          .attr('stroke-width', 1.8);
        linkLabelSelection.transition().duration(180).attr('opacity', 0);
        return;
      }

      const neighborIds = new Set<string>([pid]);
      simLinks.forEach((l) => {
        const sid = (l.source as SimNode).id;
        const tid = (l.target as SimNode).id;
        if (sid === pid) neighborIds.add(tid);
        if (tid === pid) neighborIds.add(sid);
      });

      nodeSelection
        .transition()
        .duration(180)
        .attr('opacity', (d) => (neighborIds.has(d.id) ? 1 : 0.16));

      linkSelection
        .transition()
        .duration(180)
        .attr('stroke-opacity', (l) =>
          (l.source as SimNode).id === pid || (l.target as SimNode).id === pid ? 0.95 : 0.08
        )
        .attr('stroke-width', (l) =>
          (l.source as SimNode).id === pid || (l.target as SimNode).id === pid ? 2.8 : 1.2
        );

      linkLabelSelection
        .transition()
        .duration(180)
        .attr('opacity', (l) =>
          (l.source as SimNode).id === pid || (l.target as SimNode).id === pid ? 0.95 : 0
        );
    };

    (svgEl as unknown as { __updateHighlight?: (pid: string | null) => void }).__updateHighlight?.(
      focusedPersonId
    );

    return () => {
      simulation.stop();
    };
  }, [visibleNodes, visibleLinks, viewMode]);

  // 当仅 focusedPersonId 变更时实时更新高亮，不重置力学仿真
  useEffect(() => {
    const svgEl = svgRef.current as unknown as {
      __updateHighlight?: (pid: string | null) => void;
    } | null;
    svgEl?.__updateHighlight?.(focusedPersonId);
  }, [focusedPersonId]);

  const handleZoom = (factor: number) => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current).transition().duration(250).call(zoomBehaviorRef.current.scaleBy, factor);
  };

  const handleResetZoom = () => {
    if (!svgRef.current || !zoomBehaviorRef.current) return;
    d3.select(svgRef.current)
      .transition()
      .duration(300)
      .call(zoomBehaviorRef.current.transform, d3.zoomIdentity);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-8">
      <BambooDivider
        id="network"
        seal="人物"
        title="核心人物关系图谱（D3 交互力导向网）"
        subtitle="支持拖拽、缩放、单帝王/王朝全局双视角切换与四大阵营筛选，点击节点高亮关系网并查看生平结局"
      />

      {/* 顶部控制台 */}
      <div className="han-card rounded-2xl p-4 mb-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* 双视角切换 */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl p-1 border border-[var(--han-border)] bg-[var(--han-bg)]/70">
              <button
                type="button"
                onClick={() => onChangeViewMode('single')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'single'
                    ? 'bg-[#B83B2A] text-[#F6EFE2] shadow-sm'
                    : 'text-[var(--han-muted)] hover:text-[var(--han-ink)]'
                }`}
              >
                单帝王视角
              </button>
              <button
                type="button"
                onClick={() => onChangeViewMode('global')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  viewMode === 'global'
                    ? 'bg-[#B83B2A] text-[#F6EFE2] shadow-sm'
                    : 'text-[var(--han-muted)] hover:text-[var(--han-ink)]'
                }`}
              >
                王朝全局视角（全朝脉络）
              </button>
            </div>

            {viewMode === 'single' && (
              <select
                value={selectedEmperorId}
                onChange={(e) => {
                  onSelectEmperor(e.target.value);
                  onSelectPerson(null);
                }}
                aria-label="选择单帝王视角"
                className="px-3 py-1.5 rounded-xl border border-[var(--han-border-strong)] bg-[var(--han-surface)] text-xs font-medium text-[var(--han-ink)] focus:outline-none focus:border-[var(--han-gold)]"
              >
                {EMPERORS.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.order}. {emp.title} · {emp.name}
                  </option>
                ))}
              </select>
            )}
          </div>

          {/* 人物快速搜索 */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-[var(--han-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索人物（如 霍光 / 卫青 / 王莽）"
              className="w-full pl-8 pr-3 py-1.5 rounded-xl border border-[var(--han-border)] bg-[var(--han-bg)]/75 text-xs text-[var(--han-ink)] placeholder:text-[var(--han-muted)] focus:outline-none focus:border-[var(--han-gold)]"
            />
            {searchMatches.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1 z-30 rounded-xl border border-[var(--han-border-strong)] bg-[var(--han-surface)] shadow-xl overflow-hidden">
                {searchMatches.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => {
                      onChangeViewMode('global');
                      onSelectPerson(m.id);
                      setSearchTerm('');
                    }}
                    className="w-full text-left px-3 py-2 text-xs hover:bg-[#B83B2A]/15 flex items-center justify-between border-b last:border-b-0 border-[var(--han-border)]"
                  >
                    <span className="font-semibold text-[var(--han-ink)]">{m.name}</span>
                    <span className="text-[11px] text-[var(--han-muted)] truncate max-w-[140px]">
                      {m.role}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* 关系类型筛选图例 */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[var(--han-border)]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] text-[var(--han-muted)]">关系筛选：</span>
            {(Object.keys(CATEGORY_META) as RelationCategory[]).map((cat) => {
              const meta = CATEGORY_META[cat];
              const enabled = activeCategories[cat];
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => toggleCategory(cat)}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs border transition-all ${
                    enabled
                      ? meta.badgeCls
                      : 'border-[var(--han-border)] bg-[var(--han-bg)]/40 text-[var(--han-muted)] opacity-50'
                  }`}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: meta.color }}
                  />
                  <span>{meta.label}</span>
                </button>
              );
            })}
          </div>

          <div className="text-[11px] text-[var(--han-muted)]">
            当前图谱：{visibleNodes.length} 位人物 · {visibleLinks.length} 条关系连线
          </div>
        </div>
      </div>

      {/* 主画布 + 人物详情侧栏 */}
      <div className="grid lg:grid-cols-12 gap-5">
        {/* 力导向图画布 */}
        <div className="lg:col-span-8 han-card rounded-2xl overflow-hidden relative min-h-[560px]">
          <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5 pointer-events-none">
            <span className="px-2.5 py-1 rounded-lg bg-[var(--han-bg)]/85 border border-[var(--han-border)] text-[11px] text-[var(--han-ink)] backdrop-blur-sm">
              {viewMode === 'single'
                ? `${currentEmperor.title} · ${currentEmperor.name} 核心圈`
                : '西汉王朝全局人物网络'}
            </span>
          </div>

          {/* 缩放控制按钮 */}
          <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleZoom(1.25)}
              className="p-2 rounded-lg border border-[var(--han-border)] bg-[var(--han-bg)]/85 hover:border-[var(--han-gold)] text-[var(--han-ink)] backdrop-blur-sm"
              title="放大"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleZoom(0.8)}
              className="p-2 rounded-lg border border-[var(--han-border)] bg-[var(--han-bg)]/85 hover:border-[var(--han-gold)] text-[var(--han-ink)] backdrop-blur-sm"
              title="缩小"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleResetZoom}
              className="p-2 rounded-lg border border-[var(--han-border)] bg-[var(--han-bg)]/85 hover:border-[var(--han-gold)] text-[var(--han-ink)] backdrop-blur-sm"
              title="重置视图"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* 快捷名臣聚焦胶囊 */}
          <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center gap-1.5 overflow-x-auto pb-1 han-scrollbar">
            <span className="text-[11px] text-[var(--han-muted)] shrink-0 bg-[var(--han-bg)]/80 px-2 py-1 rounded-md border border-[var(--han-border)]">
              焦点快选：
            </span>
            {['lvzhi', 'weiqing', 'huoqubing', 'zhangqian', 'huoguang', 'wangzhaojun', 'wangmang'].map(
              (id) => {
                const p = PERSON_NODES.find((x) => x.id === id);
                if (!p) return null;
                const active = focusedPersonId === p.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      if (!visibleNodes.some((vn) => vn.id === p.id)) {
                        onChangeViewMode('global');
                      }
                      onSelectPerson(p.id);
                    }}
                    className={`px-2.5 py-1 rounded-full text-[11px] shrink-0 border backdrop-blur-sm transition-colors ${
                      active
                        ? 'bg-[#B83B2A] border-[#B83B2A] text-[#F6EFE2] font-semibold'
                        : 'bg-[var(--han-bg)]/85 border-[var(--han-border)] text-[var(--han-ink)] hover:border-[var(--han-gold)]'
                    }`}
                  >
                    {p.name}
                  </button>
                );
              }
            )}
          </div>

          <svg ref={svgRef} className="w-full h-[560px] cursor-grab active:cursor-grabbing" />
        </div>

        {/* 右侧人物生平与典故侧栏 */}
        <div className="lg:col-span-4 han-card rounded-2xl p-5 flex flex-col justify-between min-h-[560px] max-h-[560px] overflow-y-auto han-scrollbar">
          <AnimatePresence mode="wait">
            {activePerson ? (
              <motion.div
                key={activePerson.id}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                <div className="flex items-start justify-between gap-2 pb-3 border-b border-[var(--han-border)]">
                  <div>
                    <span
                      className={`inline-block text-[11px] px-2 py-0.5 rounded border mb-1.5 ${
                        CATEGORY_META[activePerson.primaryCategory].badgeCls
                      }`}
                    >
                      {CATEGORY_META[activePerson.primaryCategory].label}
                    </span>
                    <h3 className="font-serif text-xl font-bold text-[var(--han-ink)]">
                      {activePerson.name}
                      {activePerson.courtesyName && (
                        <span className="text-xs font-normal text-[var(--han-muted)] ml-2">
                          字 {activePerson.courtesyName}
                        </span>
                      )}
                    </h3>
                    <div className="text-xs text-[var(--han-gold)] mt-0.5">
                      {activePerson.role}
                    </div>
                    <div className="text-[11px] text-[var(--han-muted)] mt-0.5">
                      生卒：{activePerson.lifespan}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectPerson(null)}
                    className="text-xs text-[var(--han-muted)] hover:text-[var(--han-ink)] underline"
                  >
                    清除聚焦
                  </button>
                </div>

                {activePerson.quote && (
                  <div className="rounded-lg border-l-2 border-[var(--han-gold)] bg-[var(--han-bg)]/70 px-3 py-2 text-xs italic text-[var(--han-ink)]/90 flex gap-2">
                    <Quote className="w-3.5 h-3.5 text-[var(--han-gold)] shrink-0 mt-0.5" />
                    <span>“{activePerson.quote}”</span>
                  </div>
                )}

                <div>
                  <div className="text-xs font-semibold text-[var(--han-muted)] flex items-center gap-1.5 mb-1">
                    <User className="w-3.5 h-3.5 text-[var(--han-gold)]" />
                    <span>生平简介</span>
                  </div>
                  <p className="text-xs sm:text-sm text-[var(--han-ink)]/90 leading-relaxed">
                    {activePerson.bio}
                  </p>
                </div>

                <div className="rounded-lg border border-[#B83B2A]/35 bg-[#B83B2A]/10 p-3">
                  <div className="text-xs font-semibold text-[#E57363] flex items-center gap-1.5 mb-1">
                    <Skull className="w-3.5 h-3.5" />
                    <span>历史结局</span>
                  </div>
                  <p className="text-xs text-[var(--han-ink)]/90 leading-relaxed">
                    {activePerson.ending}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-semibold text-[var(--han-muted)] flex items-center gap-1.5 mb-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-[#528A82]" />
                    <span>关键典故</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activePerson.allusions.map((al) => (
                      <span
                        key={al}
                        className="text-[11px] px-2 py-0.5 rounded bg-[var(--han-bg)]/80 border border-[var(--han-border)] text-[var(--han-ink)]"
                      >
                        {al}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 关联统治时期跳转 */}
                <div>
                  <div className="text-xs font-semibold text-[var(--han-muted)] flex items-center gap-1.5 mb-1.5">
                    <Crown className="w-3.5 h-3.5 text-[var(--han-gold)]" />
                    <span>活跃朝代（点击详览帝纪）</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activePerson.eraTags.map((eid) => {
                      const emp = EMPERORS.find((e) => e.id === eid);
                      if (!emp) return null;
                      return (
                        <button
                          key={eid}
                          type="button"
                          onClick={() => onOpenEmperorDrawer(eid)}
                          className="text-[11px] px-2.5 py-1 rounded-md border border-[var(--han-gold)]/40 bg-[var(--han-gold)]/10 hover:bg-[#D4AF37] hover:text-[#121214] text-[var(--han-gold)] font-medium transition-colors"
                        >
                          {emp.title}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 直连关系列表 */}
                <div>
                  <div className="text-xs font-semibold text-[var(--han-muted)] mb-1.5">
                    当前视图直接关系（{activePersonConnections.length}）
                  </div>
                  <div className="space-y-1.5">
                    {activePersonConnections.map(({ relation, person }) => (
                      <button
                        key={relation.id}
                        type="button"
                        onClick={() => onSelectPerson(person.id)}
                        className="w-full text-left rounded-lg p-2.5 border border-[var(--han-border)] bg-[var(--han-bg)]/60 hover:border-[var(--han-gold)] transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[var(--han-ink)]">
                            {person.name}
                          </span>
                          <span
                            className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                            style={{
                              backgroundColor: `${CATEGORY_META[relation.category].color}22`,
                              color: CATEGORY_META[relation.category].color,
                            }}
                          >
                            {relation.label}
                          </span>
                        </div>
                        <p className="text-[11px] text-[var(--han-muted)] mt-1 leading-snug">
                          {relation.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl border border-[var(--han-gold)]/40 bg-[var(--han-gold)]/10 flex items-center justify-center">
                  <Network className="w-6 h-6 text-[var(--han-gold)]" />
                </div>
                <h4 className="font-serif text-base font-bold text-[var(--han-ink)]">
                  点击左侧图谱中的任意人物节点
                </h4>
                <p className="text-xs text-[var(--han-muted)] leading-relaxed max-w-xs">
                  即可高亮与其直接相连的血脉、后宫、名将名相与外戚权臣连线，并在此查看详细生平、最终结局与历史典故。
                </p>
                <div className="text-[11px] text-[var(--han-muted)] pt-2 border-t border-[var(--han-border)] w-full">
                  提示：可自由拖拽节点排布，或用滚轮缩放全景图谱
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
