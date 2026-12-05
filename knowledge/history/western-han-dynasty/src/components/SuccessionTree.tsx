import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, GitFork, Info, ShieldAlert } from 'lucide-react';
import { SUCCESSION_EDGES, SUCCESSION_NODES } from '../data/succession';
import { SuccessionEdge, SuccessionNode, SuccessionType } from '../data/types';
import { BambooDivider } from './HanMotifs';

interface SuccessionTreeProps {
  selectedEmperorId: string;
  onOpenEmperorDrawer: (emperorId: string) => void;
}

const EDGE_META: Record<
  SuccessionType,
  { label: string; color: string; dash?: string; strokeWidth: number; desc: string }
> = {
  normal: {
    label: '父子正常继承',
    color: '#D4AF37',
    strokeWidth: 2.5,
    desc: '皇太子顺承父皇大统（实线鎏金）',
  },
  collateral: {
    label: '旁支入继大统',
    color: '#4E9A90',
    dash: '8,4',
    strokeWidth: 2.4,
    desc: '皇嗣断绝或平乱后迎立藩王/宗室曾孙（虚线玉璧青）',
  },
  usurpation: {
    label: '废立与摄政（非正常更迭）',
    color: '#B83B2A',
    dash: '4,3',
    strokeWidth: 2.7,
    desc: '吕后称制立少帝、霍光废立、王莽居摄篡汉（朱红点虚线）',
  },
  bloodline: {
    label: '宗室血缘脉络',
    color: '#8D8579',
    strokeWidth: 1.4,
    desc: '未登基皇子/宗室桥梁血缘线',
  },
};

const CANVAS_W = 1240;
const CANVAS_H = 1090;
const NODE_W = 154;
const NODE_H = 60;

export const SuccessionTree: React.FC<SuccessionTreeProps> = ({
  selectedEmperorId,
  onOpenEmperorDrawer,
}) => {
  const [visibleTypes, setVisibleTypes] = useState<Record<SuccessionType, boolean>>({
    normal: true,
    collateral: true,
    usurpation: true,
    bloodline: true,
  });
  const [activeNode, setActiveNode] = useState<SuccessionNode | null>(
    SUCCESSION_NODES.find((n) => n.emperorId === selectedEmperorId) || SUCCESSION_NODES[1]
  );
  const [activeEdge, setActiveEdge] = useState<SuccessionEdge | null>(null);

  const nodeCoords = useMemo(() => {
    const map = new Map<string, { x: number; y: number; node: SuccessionNode }>();
    SUCCESSION_NODES.forEach((n) => {
      const x = 95 + n.columnHint * (CANVAS_W - 190);
      const y = 48 + n.generation * 90;
      map.set(n.id, { x, y, node: n });
    });
    return map;
  }, []);

  const toggleType = (t: SuccessionType) => {
    setVisibleTypes((prev) => ({ ...prev, [t]: !prev[t] }));
  };

  const visibleEdges = useMemo(
    () => SUCCESSION_EDGES.filter((e) => visibleTypes[e.type]),
    [visibleTypes]
  );

  // 为每条边生成优雅的三次贝塞尔连线
  const buildPath = (e: SuccessionEdge) => {
    const src = nodeCoords.get(e.source);
    const dst = nodeCoords.get(e.target);
    if (!src || !dst) return { d: '', mx: 0, my: 0 };

    const sameGen = src.node.generation === dst.node.generation;
    if (sameGen) {
      const dir = dst.x > src.x ? 1 : -1;
      const sx = src.x + dir * (NODE_W / 2);
      const sy = src.y;
      const tx = dst.x - dir * (NODE_W / 2);
      const ty = dst.y;
      const cx1 = sx + dir * 40;
      const cy1 = sy - 34;
      const cx2 = tx - dir * 40;
      const cy2 = ty - 34;
      return {
        d: `M ${sx} ${sy} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${tx} ${ty}`,
        mx: (sx + tx) / 2,
        my: Math.min(sy, ty) - 28,
      };
    }

    const sx = src.x;
    const sy = src.y + NODE_H / 2;
    const tx = dst.x;
    const ty = dst.y - NODE_H / 2;
    const dy = (ty - sy) * 0.52;
    return {
      d: `M ${sx} ${sy} C ${sx} ${sy + dy}, ${tx} ${ty - dy}, ${tx} ${ty}`,
      mx: (sx + tx) / 2,
      my: (sy + ty) / 2,
    };
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 pb-12">
      <BambooDivider
        id="succession"
        seal="世系"
        title="皇位传承与非正常更迭谱系树"
        subtitle="以实线、虚线与朱红警示线清晰勾勒西汉皇权如何从刘邦嫡系一步步旁落至外戚之手"
      />

      {/* 图例筛选栏 */}
      <div className="han-card rounded-2xl p-4 mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-[var(--han-muted)] flex items-center gap-1 mr-1">
            <GitFork className="w-3.5 h-3.5 text-[var(--han-gold)]" />
            传承类型筛选：
          </span>
          {(Object.keys(EDGE_META) as SuccessionType[]).map((t) => {
            const meta = EDGE_META[t];
            const on = visibleTypes[t];
            return (
              <button
                key={t}
                type="button"
                onClick={() => toggleType(t)}
                className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs transition-all ${
                  on
                    ? 'bg-[var(--han-bg)]/80 border-[var(--han-border-strong)] text-[var(--han-ink)] font-medium'
                    : 'bg-[var(--han-surface)]/40 border-[var(--han-border)] text-[var(--han-muted)] opacity-45'
                }`}
                title={meta.desc}
              >
                <svg width="24" height="8" aria-hidden="true">
                  <line
                    x1="0"
                    y1="4"
                    x2="24"
                    y2="4"
                    stroke={meta.color}
                    strokeWidth={meta.strokeWidth}
                    strokeDasharray={meta.dash}
                  />
                </svg>
                <span>{meta.label}</span>
              </button>
            );
          })}
        </div>

        <span className="text-[11px] text-[var(--han-muted)]">
          点击任意节点或连线查看更迭细节 · 点击“详览档案”打开帝王全景面板
        </span>
      </div>

      {/* 交互详情信息栏 */}
      <div className="han-card rounded-2xl p-4 mb-5 border-l-4 border-l-[var(--han-gold)]">
        {activeEdge ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span
                  className="text-[11px] font-bold px-2 py-0.5 rounded"
                  style={{
                    backgroundColor: `${EDGE_META[activeEdge.type].color}22`,
                    color: EDGE_META[activeEdge.type].color,
                  }}
                >
                  {EDGE_META[activeEdge.type].label}
                </span>
                <span className="font-serif font-bold text-sm text-[var(--han-ink)]">
                  {nodeCoords.get(activeEdge.source)?.node.name} →{' '}
                  {nodeCoords.get(activeEdge.target)?.node.name}（{activeEdge.label}）
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[var(--han-ink)]/90">{activeEdge.detail}</p>
            </div>
            <button
              type="button"
              onClick={() => setActiveEdge(null)}
              className="text-xs text-[var(--han-muted)] hover:text-[var(--han-ink)] underline"
            >
              返回节点说明
            </button>
          </div>
        ) : activeNode ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="han-seal px-2 py-0.5 rounded text-[11px] font-bold">
                  {activeNode.title}
                </span>
                <span className="font-serif text-base font-bold text-[var(--han-ink)]">
                  {activeNode.name}
                </span>
                {activeNode.reignLabel && (
                  <span className="text-xs text-[var(--han-gold)]">{activeNode.reignLabel}</span>
                )}
                {activeNode.badge && (
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[#B83B2A]/15 text-[#E57363] border border-[#B83B2A]/35">
                    {activeNode.badge}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-[var(--han-ink)]/90 flex items-start gap-1.5">
                <Info className="w-4 h-4 text-[var(--han-gold)] shrink-0 mt-0.5" />
                <span>{activeNode.note}</span>
              </p>
            </div>
            {activeNode.emperorId && (
              <button
                type="button"
                onClick={() => onOpenEmperorDrawer(activeNode.emperorId!)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#B83B2A] hover:bg-[#9f3122] text-[#F6EFE2] text-xs font-semibold transition-colors shrink-0"
              >
                <span>详览此纪帝王档案</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ) : null}
      </div>

      {/* 世系树 SVG 画布 */}
      <div className="han-card rounded-2xl p-3 sm:p-5 overflow-x-auto han-scrollbar">
        <div className="min-w-[980px]">
          <svg
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            className="w-full h-auto select-none"
          >
            <defs>
              {(Object.keys(EDGE_META) as SuccessionType[]).map((t) => (
                <marker
                  key={t}
                  id={`arrow-${t}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill={EDGE_META[t].color} />
                </marker>
              ))}
            </defs>

            {/* 世系代数背景参考线 */}
            {Array.from({ length: 12 }).map((_, gen) => {
              const y = 48 + gen * 90;
              return (
                <g key={gen}>
                  <line
                    x1={16}
                    y1={y}
                    x2={CANVAS_W - 16}
                    y2={y}
                    stroke="var(--han-border)"
                    strokeOpacity={0.22}
                    strokeDasharray="2,6"
                  />
                  <text
                    x={16}
                    y={y - 18}
                    fontSize={10}
                    fill="var(--han-muted)"
                    opacity={0.75}
                  >
                    {gen === 0 ? '源头' : `第${gen}世`}
                  </text>
                </g>
              );
            })}

            {/* 连线层 */}
            <g>
              {visibleEdges.map((edge) => {
                const { d, mx, my } = buildPath(edge);
                const meta = EDGE_META[edge.type];
                const isHighlighted =
                  activeEdge?.id === edge.id ||
                  (activeNode && (edge.source === activeNode.id || edge.target === activeNode.id));
                return (
                  <g
                    key={edge.id}
                    className="cursor-pointer"
                    onClick={() => setActiveEdge(edge)}
                  >
                    <path
                      d={d}
                      fill="none"
                      stroke={meta.color}
                      strokeWidth={isHighlighted ? meta.strokeWidth + 1.2 : meta.strokeWidth}
                      strokeDasharray={meta.dash}
                      strokeOpacity={isHighlighted ? 0.98 : edge.type === 'bloodline' ? 0.42 : 0.78}
                      markerEnd={`url(#arrow-${edge.type})`}
                    />
                    {/* 透明加粗点击热区 */}
                    <path d={d} fill="none" stroke="transparent" strokeWidth={14} />

                    {edge.type !== 'bloodline' && (
                      <g transform={`translate(${mx}, ${my})`}>
                        <rect
                          x={-52}
                          y={-9}
                          width={104}
                          height={18}
                          rx={5}
                          fill="var(--han-bg)"
                          stroke={meta.color}
                          strokeOpacity={0.5}
                          strokeWidth={0.8}
                        />
                        <text
                          textAnchor="middle"
                          dy={3.5}
                          fontSize={9.5}
                          fontWeight={600}
                          fill={meta.color}
                        >
                          {edge.label}
                        </text>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>

            {/* 节点层 */}
            <g>
              {SUCCESSION_NODES.map((n) => {
                const pos = nodeCoords.get(n.id);
                if (!pos) return null;
                const isSelected =
                  activeNode?.id === n.id ||
                  (n.emperorId && n.emperorId === selectedEmperorId && n.nodeKind !== 'regent_usurper');

                let borderStroke = '#D4AF37';
                let fillBg = 'var(--han-card)';
                let tagFill = '#D4AF37';
                if (n.nodeKind === 'transition' || n.nodeKind === 'regent_usurper') {
                  borderStroke = '#B83B2A';
                  tagFill = '#B83B2A';
                } else if (n.nodeKind === 'prince_bridge' || n.nodeKind === 'ancestor') {
                  borderStroke = '#528A82';
                  tagFill = '#3E6B65';
                  fillBg = 'var(--han-surface)';
                }

                return (
                  <g
                    key={n.id}
                    transform={`translate(${pos.x - NODE_W / 2}, ${pos.y - NODE_H / 2})`}
                    className="cursor-pointer"
                    onClick={() => {
                      setActiveEdge(null);
                      setActiveNode(n);
                    }}
                    onDoubleClick={() => {
                      if (n.emperorId) onOpenEmperorDrawer(n.emperorId);
                    }}
                  >
                    <rect
                      width={NODE_W}
                      height={NODE_H}
                      rx={10}
                      fill={fillBg}
                      stroke={borderStroke}
                      strokeWidth={isSelected ? 2.6 : 1.3}
                      strokeDasharray={n.nodeKind === 'prince_bridge' ? '4,3' : undefined}
                    />
                    {isSelected && (
                      <rect
                        x={-4}
                        y={-4}
                        width={NODE_W + 8}
                        height={NODE_H + 8}
                        rx={13}
                        fill="none"
                        stroke={borderStroke}
                        strokeOpacity={0.38}
                        strokeWidth={2}
                      />
                    )}

                    {/* 顶部色条 */}
                    <rect
                      x={1}
                      y={1}
                      width={NODE_W - 2}
                      height={18}
                      rx={9}
                      fill={tagFill}
                      fillOpacity={0.22}
                    />
                    <text
                      x={NODE_W / 2}
                      y={13.5}
                      textAnchor="middle"
                      fontSize={9.5}
                      fontWeight={700}
                      fill={
                        n.nodeKind === 'transition' || n.nodeKind === 'regent_usurper'
                          ? '#E57363'
                          : n.nodeKind === 'prince_bridge' || n.nodeKind === 'ancestor'
                          ? '#66B8AD'
                          : '#D4AF37'
                      }
                    >
                      {n.title}
                    </text>

                    <text
                      x={NODE_W / 2}
                      y={36}
                      textAnchor="middle"
                      fontSize={12.5}
                      fontWeight={700}
                      fill="var(--han-ink)"
                    >
                      {n.name}
                    </text>

                    <text
                      x={NODE_W / 2}
                      y={51}
                      textAnchor="middle"
                      fontSize={9.5}
                      fill="var(--han-muted)"
                    >
                      {n.reignLabel || n.badge || '宗室血缘桥梁'}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>
      </div>

      {/* 皇权旁落三阶段总结卡片 */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mt-6 grid md:grid-cols-3 gap-4"
      >
        <div className="han-card rounded-xl p-4 border-t-2 border-t-[#D4AF37]">
          <div className="text-xs font-bold text-[var(--han-gold)] mb-1.5 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>第一阶段 · 吕后称制的制度警钟</span>
          </div>
          <p className="text-xs text-[var(--han-muted)] leading-relaxed">
            高祖白马之盟未防母后称制，吕雉立前后少帝并大封诸吕，幸赖周勃陈平以军功集团力量诛吕迎代王刘恒，皇权得以重归刘氏。
          </p>
        </div>

        <div className="han-card rounded-xl p-4 border-t-2 border-t-[#3E6B65]">
          <div className="text-xs font-bold text-[#528A82] mb-1.5 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>第二阶段 · 巫蛊断嫡与权臣废立</span>
          </div>
          <p className="text-xs text-[var(--han-muted)] leading-relaxed">
            武帝巫蛊之祸折损戾太子刘据，改立八岁幼帝并设“大司马大将军领尚书事”托孤霍光；霍光二十七日废刘贺立宣帝，开创外戚辅政废立先例。
          </p>
        </div>

        <div className="han-card rounded-xl p-4 border-t-2 border-t-[#B83B2A]">
          <div className="text-xs font-bold text-[#E57363] mb-1.5 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>第三阶段 · 绝嗣旁支与王莽代汉</span>
          </div>
          <p className="text-xs text-[var(--han-muted)] leading-relaxed">
            元后王政君庇护王氏五侯垄断政柄；成帝、哀帝连番绝嗣使皇统只能不断旁移至九岁平帝与两岁孺子婴，大权彻底被“安汉公”王莽和平窃取。
          </p>
        </div>
      </motion.div>
    </section>
  );
};
