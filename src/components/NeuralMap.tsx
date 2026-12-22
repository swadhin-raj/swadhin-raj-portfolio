import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, BrainCircuit, Layers, Network, Sparkles } from 'lucide-react';
import { useMemo, useState } from 'react';
import { neuralMapCenter, neuralNodes } from '../data/neuralMap';
import { useReducedMotionPreference } from '../hooks/useReducedMotion';
import type { NeuralNode } from '../types/portfolio';
import { SectionHeader } from './SectionHeader';

const VIEW_W = 800;
const VIEW_H = 560;
const CX = VIEW_W / 2;
const CY = VIEW_H / 2;
const INNER_R = 136;
const OUTER_R = 216;

function getNodeCoords(node: NeuralNode) {
  const rad = (node.angleDeg * Math.PI) / 180;
  const r = node.ring === 'inner' ? INNER_R : OUTER_R;
  return {
    x: Math.round(CX + r * Math.cos(rad)),
    y: Math.round(CY + r * Math.sin(rad)),
  };
}

export function NeuralMap() {
  const [selectedId, setSelectedId] = useState<string>(neuralNodes[0].id);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const reducedMotion = useReducedMotionPreference();

  const positionedNodes = useMemo(
    () =>
      neuralNodes.map((node) => ({
        ...node,
        ...getNodeCoords(node),
      })),
    []
  );

  const activeId = hoveredId ?? selectedId;
  const selectedNode =
    positionedNodes.find((n) => n.id === selectedId) ?? positionedNodes[0];

  const crossEdges = useMemo(() => {
    const seen = new Set<string>();
    const edges: { from: (typeof positionedNodes)[number]; to: (typeof positionedNodes)[number]; key: string }[] =
      [];

    for (const node of positionedNodes) {
      for (const targetId of node.connectedNodeIds) {
        const pairKey = [node.id, targetId].sort().join('--');
        if (seen.has(pairKey)) continue;
        seen.add(pairKey);
        const target = positionedNodes.find((n) => n.id === targetId);
        if (target) {
          edges.push({ from: node, to: target, key: pairKey });
        }
      }
    }
    return edges;
  }, [positionedNodes]);

  const isConnectedToActive = (nodeId: string) => {
    if (activeId === neuralMapCenter.id) return true;
    if (nodeId === activeId) return true;
    const activeNode = positionedNodes.find((n) => n.id === activeId);
    return activeNode ? activeNode.connectedNodeIds.includes(nodeId) : false;
  };

  return (
    <section
      id="neural-map"
      className="relative border-t border-[var(--border-subtle)] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="KNOWLEDGE TOPOLOGY"
          title="Interactive Neural Technology Map."
          subtitle="Explore how artificial intelligence, generative modeling, defensive cybersecurity, and cloud engineering connect around a unified core."
        />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Interactive Graph Canvas */}
          <div className="surface-panel relative flex flex-col justify-between rounded-3xl p-4 sm:p-6 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-3">
              <div className="flex items-center gap-2 font-mono-tech text-xs text-[var(--accent-primary)]">
                <Network className="h-4 w-4" aria-hidden="true" />
                <span>SYNAPTIC GRAPH // SELECT ANY NODE TO INSPECT</span>
              </div>
              <span className="font-mono-tech text-[11px] text-[var(--text-muted)]">
                {positionedNodes.length} Domains Linked
              </span>
            </div>

            <div className="relative mx-auto w-full max-w-[780px]">
              <svg
                viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
                role="img"
                aria-label="Interactive Neural Technology Map centered on Swadhin Raj"
                className="h-auto w-full select-none"
              >
                <circle
                  cx={CX}
                  cy={CY}
                  r={INNER_R}
                  fill="none"
                  stroke="var(--border-subtle)"
                  strokeDasharray="4 6"
                  strokeWidth="1"
                />
                <circle
                  cx={CX}
                  cy={CY}
                  r={OUTER_R}
                  fill="none"
                  stroke="var(--border-subtle)"
                  strokeDasharray="2 6"
                  strokeWidth="1"
                />

                {crossEdges.map(({ from, to, key }) => {
                  const active = activeId === from.id || activeId === to.id;
                  return (
                    <line
                      key={key}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={active ? from.accentHex : 'var(--border-subtle)'}
                      strokeOpacity={active ? 0.52 : 0.35}
                      strokeWidth={active ? 1.8 : 1}
                      strokeDasharray={active ? undefined : '3 4'}
                      style={{ transition: 'stroke 240ms ease, stroke-opacity 240ms ease' }}
                    />
                  );
                })}

                {positionedNodes.map((node) => {
                  const highlighted = activeId === node.id || activeId === neuralMapCenter.id;
                  const pathId = `edge-center-${node.id}`;
                  return (
                    <g key={`center-edge-${node.id}`}>
                      <path
                        id={pathId}
                        d={`M ${CX} ${CY} L ${node.x} ${node.y}`}
                        fill="none"
                        stroke={highlighted ? node.accentHex : 'var(--border-subtle)'}
                        strokeOpacity={highlighted ? 0.78 : 0.4}
                        strokeWidth={highlighted ? 2.2 : 1.15}
                        style={{ transition: 'stroke 240ms ease, stroke-opacity 240ms ease' }}
                      />
                      {!reducedMotion && highlighted && (
                        <circle r="3.2" fill={node.accentHex}>
                          <animateMotion
                            dur="2.4s"
                            repeatCount="indefinite"
                            path={`M ${CX} ${CY} L ${node.x} ${node.y}`}
                          />
                        </circle>
                      )}
                    </g>
                  );
                })}

                <g
                  role="button"
                  tabIndex={0}
                  aria-label="Central Node: Swadhin Raj"
                  onClick={() => setSelectedId(neuralNodes[0].id)}
                  onMouseEnter={() => setHoveredId(neuralMapCenter.id)}
                  onMouseLeave={() => setHoveredId(null)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedId(neuralNodes[0].id);
                    }
                  }}
                  className="cursor-pointer outline-none"
                >
                  <circle
                    cx={CX}
                    cy={CY}
                    r="52"
                    fill="var(--bg-elevated)"
                    stroke="var(--accent-primary)"
                    strokeWidth="2.2"
                  />
                  <circle
                    cx={CX}
                    cy={CY}
                    r="60"
                    fill="none"
                    stroke="var(--accent-primary)"
                    strokeOpacity="0.25"
                    strokeDasharray="6 4"
                    strokeWidth="1"
                  />
                  <text
                    x={CX}
                    y={CY - 4}
                    textAnchor="middle"
                    fill="var(--text-primary)"
                    fontSize="12.5"
                    fontWeight="700"
                    fontFamily="Space Grotesk, sans-serif"
                    letterSpacing="0.8"
                  >
                    SWADHIN RAJ
                  </text>
                  <text
                    x={CX}
                    y={CY + 14}
                    textAnchor="middle"
                    fill="var(--accent-primary)"
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    AI/ML CORE
                  </text>
                </g>

                {positionedNodes.map((node) => {
                  const isSelected = selectedId === node.id;
                  const isRelevant = isConnectedToActive(node.id);
                  const pillW = Math.max(114, node.shortLabel.length * 8.4 + 28);
                  const pillH = 36;

                  return (
                    <g
                      key={node.id}
                      role="button"
                      tabIndex={0}
                      aria-label={`Inspect ${node.label}`}
                      aria-pressed={isSelected}
                      onClick={() => setSelectedId(node.id)}
                      onMouseEnter={() => setHoveredId(node.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(node.id)}
                      onBlur={() => setHoveredId(null)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      className="cursor-pointer outline-none"
                      style={{
                        opacity: isRelevant ? 1 : 0.42,
                        transition: 'opacity 220ms ease',
                      }}
                    >
                      <rect
                        x={node.x - pillW / 2}
                        y={node.y - pillH / 2}
                        width={pillW}
                        height={pillH}
                        rx="12"
                        fill="var(--bg-elevated)"
                        stroke={isSelected ? node.accentHex : 'var(--border-subtle)'}
                        strokeWidth={isSelected ? 2.2 : 1.2}
                      />
                      <circle
                        cx={node.x - pillW / 2 + 14}
                        cy={node.y}
                        r="4"
                        fill={node.accentHex}
                      />
                      <text
                        x={node.x + 6}
                        y={node.y + 4}
                        textAnchor="middle"
                        fill="var(--text-primary)"
                        fontSize="11.5"
                        fontWeight={isSelected ? '700' : '600'}
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {node.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 border-t border-[var(--border-subtle)] pt-4">
              {positionedNodes.map((node) => {
                const isSelected = selectedId === node.id;
                return (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => setSelectedId(node.id)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-[var(--border-accent)] bg-[var(--badge-bg)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: node.accentHex }}
                      aria-hidden="true"
                    />
                    {node.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Inspector Panel */}
          <div className="surface-panel flex flex-col justify-between rounded-3xl p-6 sm:p-7 lg:col-span-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22 }}
                className="flex h-full flex-col justify-between"
              >
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono-tech text-[11px] font-medium"
                      style={{
                        borderColor: `${selectedNode.accentHex}55`,
                        backgroundColor: `${selectedNode.accentHex}14`,
                        color: selectedNode.accentHex,
                      }}
                    >
                      <Sparkles className="h-3 w-3" aria-hidden="true" />
                      {selectedNode.categoryTag}
                    </span>
                    <span className="font-mono-tech text-[11px] text-[var(--text-muted)] uppercase">
                      {selectedNode.ring} Ring
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                    {selectedNode.label}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {selectedNode.summary}
                  </p>

                  <div className="mt-6">
                    <div className="mb-2.5 flex items-center gap-2 font-mono-tech text-xs tracking-wider text-[var(--text-muted)] uppercase">
                      <Layers className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                      Associated Technologies
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedNode.relatedTechnologies.map((tech) => (
                        <span
                          key={tech}
                          className="tech-pill rounded-lg px-3 py-1.5 font-mono-tech text-xs font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="mb-2.5 flex items-center gap-2 font-mono-tech text-xs tracking-wider text-[var(--text-muted)] uppercase">
                      <BrainCircuit
                        className="h-3.5 w-3.5 text-[var(--accent-violet)]"
                        aria-hidden="true"
                      />
                      Connected Synapses
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedNode.connectedNodeIds.map((connId) => {
                        const target = positionedNodes.find((n) => n.id === connId);
                        if (!target) return null;
                        return (
                          <button
                            key={target.id}
                            type="button"
                            onClick={() => setSelectedId(target.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-3 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors hover:border-[var(--border-accent)] hover:text-[var(--text-primary)]"
                          >
                            <span>{target.label}</span>
                            <ArrowRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="mt-8 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-secondary)] p-4">
                  <div className="font-mono-tech text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
                    Applied Context
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[var(--text-primary)]">
                    {selectedNode.relatedFocus}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
