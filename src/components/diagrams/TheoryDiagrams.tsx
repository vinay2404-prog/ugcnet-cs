import React from 'react';
import { DiagramId } from '../../data/types';
import { DiagramsPartB } from './DiagramsPartB';

interface TheoryDiagramCardProps {
  diagramId: DiagramId;
  title: string;
  caption?: string;
}

export function TheoryDiagramCard({ diagramId, title, caption }: TheoryDiagramCardProps) {
  return (
    <figure className="my-6 overflow-hidden rounded-xl border border-border bg-card">
      <div className="flex items-center justify-between border-b border-border bg-muted/40 px-5 py-3">
        <div>
          <div className="text-[11px] font-medium text-primary">Theory Diagram</div>
          <figcaption className="text-sm font-bold text-foreground">{title}</figcaption>
        </div>
      </div>
      <div className="overflow-x-auto bg-background px-4 py-6 sm:px-6">
        <div className="mx-auto min-w-[560px] max-w-[680px]">
          {diagramId === 'memory-hierarchy' && <MemoryHierarchySvg />}
          {diagramId === 'pipeline-stages' && <PipelineStagesSvg />}
          {diagramId === 'er-notation' && <ErNotationSvg />}
          {diagramId === 'process-states' && <ProcessStatesSvg />}
          {diagramId === 'deadlock-rag' && <DeadlockRagSvg />}
          {diagramId === 'avl-rotations' && <AvlRotationsSvg />}
          <DiagramsPartB diagramId={diagramId} />
        </div>
      </div>
      {caption && (
        <div className="border-t border-border bg-muted/30 px-5 py-2.5 text-xs text-muted-foreground leading-relaxed">
          {caption}
        </div>
      )}
    </figure>
  );
}

/* 1. MEMORY HIERARCHY PYRAMID (Unit 2) */
function MemoryHierarchySvg() {
  const tiers = [
    { label: 'CPU Registers', sub: '< 1 KB · ~0.5 ns', w: 140, fill: 'var(--primary)', text: 'var(--primary-foreground)' },
    { label: 'Cache Memory (L1 / L2 / L3)', sub: 'KB–MB · 1–10 ns', w: 230, fill: '#15803d', text: '#ffffff' },
    { label: 'Main Memory (RAM / DRAM)', sub: 'GB · 50–100 ns', w: 320, fill: 'var(--accent)', text: 'var(--accent-foreground)' },
    { label: 'Secondary Storage (SSD / HDD)', sub: 'GB–TB · μs–ms', w: 410, fill: 'var(--muted)', text: 'var(--foreground)' },
    { label: 'Tertiary / Magnetic Tape Archive', sub: 'TB–PB · sec', w: 500, fill: 'var(--card)', text: 'var(--muted-foreground)' },
  ];

  return (
    <svg viewBox="0 0 680 300" className="w-full h-auto" role="img" aria-label="Memory hierarchy pyramid diagram">
      <defs>
        <marker id="arr-up" viewBox="0 0 10 10" refX="5" refY="2" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 10 L 5 0 L 10 10 z" fill="var(--primary)" />
        </marker>
        <marker id="arr-down" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 5 10 L 10 0 z" fill="var(--muted-foreground)" />
        </marker>
      </defs>

      {/* Left axis: Speed & Cost/Bit */}
      <line x1="56" y1="255" x2="56" y2="35" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#arr-up)" />
      <text x="42" y="145" fill="var(--primary)" fontSize="11" fontWeight="600" textAnchor="middle" transform="rotate(-90 42 145)">
        Speed &amp; Cost / Bit Increases
      </text>

      {/* Right axis: Capacity */}
      <line x1="624" y1="35" x2="624" y2="255" stroke="var(--muted-foreground)" strokeWidth="2" markerEnd="url(#arr-down)" />
      <text x="638" y="145" fill="var(--muted-foreground)" fontSize="11" fontWeight="600" textAnchor="middle" transform="rotate(90 638 145)">
        Capacity Increases
      </text>

      {/* Pyramid Tiers */}
      {tiers.map((t, i) => {
        const y = 24 + i * 50;
        const x = 340 - t.w / 2;
        return (
          <g key={t.label}>
            <rect
              x={x}
              y={y}
              width={t.w}
              height="42"
              rx="6"
              fill={t.fill}
              stroke="var(--border)"
              strokeWidth="1.2"
            />
            <text x="340" y={y + 18} textAnchor="middle" fill={t.text} fontSize="11.5" fontWeight="700">
              {t.label}
            </text>
            <text x="340" y={y + 33} textAnchor="middle" fill={t.text} fontSize="10" opacity="0.88" fontFamily="JetBrains Mono, monospace">
              {t.sub}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* 2. 5-STAGE INSTRUCTION PIPELINE (Unit 2) */
function PipelineStagesSvg() {
  const stages = ['IF', 'ID', 'EX', 'MEM', 'WB'];
  const colors = ['#0f7a49', '#15803d', '#0284c7', '#b45309', '#475569'];
  const instructions = ['I1', 'I2', 'I3', 'I4'];

  return (
    <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="5-stage instruction pipeline space-time diagram">
      <text x="340" y="20" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11" fontWeight="600">
        Clock Cycles (Overlapped 5-Stage RISC Pipeline)
      </text>

      {/* Grid columns for CC1..CC8 */}
      {[0, 1, 2, 3, 4, 5, 6, 7].map((c) => {
        const x = 86 + c * 68;
        return (
          <g key={c}>
            <text x={x + 30} y="44" textAnchor="middle" fill="var(--muted-foreground)" fontSize="11" fontFamily="JetBrains Mono, monospace">
              CC{c + 1}
            </text>
            <line x1={x} y1="54" x2={x} y2="195" stroke="var(--border)" strokeDasharray="3 3" />
          </g>
        );
      })}
      <line x1="630" y1="54" x2="630" y2="195" stroke="var(--border)" strokeDasharray="3 3" />

      {/* Instruction rows */}
      {instructions.map((inst, rowIdx) => {
        const y = 64 + rowIdx * 34;
        return (
          <g key={inst}>
            <text x="54" y={y + 18} textAnchor="end" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              {inst}
            </text>
            {stages.map((st, sIdx) => {
              const x = 86 + (rowIdx + sIdx) * 68 + 3;
              return (
                <g key={st}>
                  <rect x={x} y={y} width="62" height="26" rx="5" fill={colors[sIdx]} />
                  <text x={x + 31} y={y + 17} textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
                    {st}
                  </text>
                </g>
              );
            })}
          </g>
        );
      })}

      {/* Legend */}
      <text x="340" y="216" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5" fontFamily="JetBrains Mono, monospace">
        IF: Fetch · ID: Decode · EX: Execute · MEM: Memory · WB: Write Back (1st finishes at CC5, then 1/cycle)
      </text>
    </svg>
  );
}

/* 3. ER DIAGRAM NOTATION (Unit 4) */
function ErNotationSvg() {
  return (
    <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="ER diagram notation and cardinality reference">
      {/* Row 1: Strong Entity -> Relationship -> Weak Entity */}
      <rect x="30" y="42" width="130" height="48" rx="4" fill="var(--card)" stroke="var(--primary)" strokeWidth="2" />
      <text x="95" y="70" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700">STUDENT</text>
      <text x="95" y="108" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Strong Entity</text>

      {/* Connector 1 */}
      <line x1="160" y1="66" x2="262" y2="66" stroke="var(--foreground)" strokeWidth="1.6" />
      <text x="210" y="58" textAnchor="middle" fill="var(--primary)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">M</text>

      {/* Relationship Diamond */}
      <polygon points="340,30 418,66 340,102 262,66" fill="var(--brand-subtle)" stroke="var(--primary)" strokeWidth="1.8" />
      <text x="340" y="70" textAnchor="middle" fill="var(--brand-foreground)" fontSize="11.5" fontWeight="700">ENROLLS</text>
      <text x="340" y="118" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Relationship (M:N)</text>

      {/* Connector 2 */}
      <line x1="418" y1="66" x2="516" y2="66" stroke="var(--foreground)" strokeWidth="1.6" />
      <line x1="418" y1="71" x2="516" y2="71" stroke="var(--foreground)" strokeWidth="1.6" />
      <text x="466" y="58" textAnchor="middle" fill="var(--primary)" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">N</text>

      {/* Weak Entity (double rectangle) */}
      <rect x="516" y="42" width="134" height="48" rx="4" fill="var(--card)" stroke="var(--foreground)" strokeWidth="1.6" />
      <rect x="521" y="47" width="124" height="38" rx="2" fill="none" stroke="var(--foreground)" strokeWidth="1.2" />
      <text x="583" y="70" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700">SECTION</text>
      <text x="583" y="108" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Weak Entity (Total)</text>

      {/* Row 2: Attribute notations */}
      {/* Key Attribute */}
      <ellipse cx="105" cy="175" rx="56" ry="22" fill="var(--card)" stroke="var(--foreground)" strokeWidth="1.5" />
      <text x="105" y="179" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600" textDecoration="underline">Roll_No</text>
      <text x="105" y="212" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Key Attribute</text>

      {/* Multivalued Attribute */}
      <ellipse cx="265" cy="175" rx="58" ry="22" fill="var(--card)" stroke="var(--foreground)" strokeWidth="1.4" />
      <ellipse cx="265" cy="175" rx="52" ry="17" fill="none" stroke="var(--foreground)" strokeWidth="1.1" />
      <text x="265" y="179" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">Phone</text>
      <text x="265" y="212" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Multivalued</text>

      {/* Derived Attribute */}
      <ellipse cx="425" cy="175" rx="54" ry="22" fill="var(--card)" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="4 3" />
      <text x="425" y="179" textAnchor="middle" fill="var(--foreground)" fontSize="11" fontWeight="600">Age</text>
      <text x="425" y="212" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Derived Attribute</text>

      {/* Identifying Relationship */}
      <polygon points="583,149 635,175 583,201 531,175" fill="var(--card)" stroke="var(--foreground)" strokeWidth="1.4" />
      <polygon points="583,154 626,175 583,196 540,175" fill="none" stroke="var(--foreground)" strokeWidth="1.1" />
      <text x="583" y="179" textAnchor="middle" fill="var(--foreground)" fontSize="10.5" fontWeight="600">HAS</text>
      <text x="583" y="212" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">Identifying Rel.</text>
    </svg>
  );
}

/* 4. 5-STATE PROCESS TRANSITION DIAGRAM (Unit 5) */
function ProcessStatesSvg() {
  return (
    <svg viewBox="0 0 680 250" className="w-full h-auto" role="img" aria-label="Five-state operating system process lifecycle diagram">
      <defs>
        <marker id="proc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--foreground)" />
        </marker>
      </defs>

      {/* New */}
      <rect x="26" y="64" width="96" height="44" rx="22" fill="var(--muted)" stroke="var(--border)" strokeWidth="1.6" />
      <text x="74" y="90" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700">New</text>

      {/* Ready */}
      <rect x="190" y="64" width="106" height="44" rx="22" fill="var(--accent)" stroke="var(--primary)" strokeWidth="1.8" />
      <text x="243" y="90" textAnchor="middle" fill="var(--accent-foreground)" fontSize="12" fontWeight="700">Ready</text>

      {/* Running */}
      <rect x="378" y="64" width="110" height="44" rx="22" fill="var(--primary)" stroke="var(--primary)" strokeWidth="1.8" />
      <text x="433" y="90" textAnchor="middle" fill="var(--primary-foreground)" fontSize="12" fontWeight="700">Running</text>

      {/* Terminated */}
      <rect x="556" y="64" width="102" height="44" rx="22" fill="var(--muted)" stroke="var(--border)" strokeWidth="1.6" />
      <text x="607" y="90" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700">Terminated</text>

      {/* Waiting / Blocked */}
      <rect x="282" y="176" width="124" height="44" rx="22" fill="var(--card)" stroke="#b45309" strokeWidth="1.8" />
      <text x="344" y="202" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700">Waiting (I/O)</text>

      {/* Arrows */}
      <line x1="122" y1="86" x2="188" y2="86" stroke="var(--foreground)" strokeWidth="1.6" markerEnd="url(#proc-arr)" />
      <text x="155" y="77" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">admitted</text>

      <line x1="296" y1="78" x2="376" y2="78" stroke="var(--foreground)" strokeWidth="1.6" markerEnd="url(#proc-arr)" />
      <text x="336" y="69" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">dispatch</text>

      <path d="M 380 99 Q 336 126 296 99" fill="none" stroke="var(--foreground)" strokeWidth="1.5" markerEnd="url(#proc-arr)" />
      <text x="338" y="128" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">interrupt / timeout</text>

      <line x1="488" y1="86" x2="554" y2="86" stroke="var(--foreground)" strokeWidth="1.6" markerEnd="url(#proc-arr)" />
      <text x="521" y="77" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">exit</text>

      <path d="M 433 108 L 433 198 L 408 198" fill="none" stroke="var(--foreground)" strokeWidth="1.5" markerEnd="url(#proc-arr)" />
      <text x="488" y="162" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">I/O wait / event</text>

      <path d="M 282 198 L 243 198 L 243 110" fill="none" stroke="var(--foreground)" strokeWidth="1.5" markerEnd="url(#proc-arr)" />
      <text x="192" y="162" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">I/O complete</text>
    </svg>
  );
}

/* 5. DEADLOCK RESOURCE ALLOCATION GRAPH (Unit 5) */
function DeadlockRagSvg() {
  return (
    <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="Resource Allocation Graph showing deadlock cycle">
      <defs>
        <marker id="rag-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626" />
        </marker>
      </defs>

      {/* Process P1 */}
      <circle cx="155" cy="115" r="32" fill="var(--brand-subtle)" stroke="var(--primary)" strokeWidth="2" />
      <text x="155" y="120" textAnchor="middle" fill="var(--foreground)" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">P1</text>

      {/* Resource R1 (top) */}
      <rect x="296" y="28" width="88" height="54" rx="4" fill="var(--card)" stroke="var(--foreground)" strokeWidth="2" />
      <text x="340" y="48" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">R1</text>
      <circle cx="340" cy="65" r="6" fill="var(--foreground)" />

      {/* Process P2 */}
      <circle cx="525" cy="115" r="32" fill="var(--brand-subtle)" stroke="var(--primary)" strokeWidth="2" />
      <text x="525" y="120" textAnchor="middle" fill="var(--foreground)" fontSize="14" fontWeight="700" fontFamily="JetBrains Mono, monospace">P2</text>

      {/* Resource R2 (bottom) */}
      <rect x="296" y="148" width="88" height="54" rx="4" fill="var(--card)" stroke="var(--foreground)" strokeWidth="2" />
      <text x="340" y="168" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">R2</text>
      <circle cx="340" cy="185" r="6" fill="var(--foreground)" />

      {/* Cycle edges */}
      <line x1="184" y1="98" x2="294" y2="57" stroke="#dc2626" strokeWidth="2" markerEnd="url(#rag-arr)" />
      <text x="220" y="64" textAnchor="middle" fill="#dc2626" fontSize="10.5" fontWeight="600">requests</text>

      <line x1="346" y1="65" x2="493" y2="105" stroke="#dc2626" strokeWidth="2" markerEnd="url(#rag-arr)" />
      <text x="444" y="72" textAnchor="middle" fill="#dc2626" fontSize="10.5" fontWeight="600">held by</text>

      <line x1="496" y1="132" x2="386" y2="173" stroke="#dc2626" strokeWidth="2" markerEnd="url(#rag-arr)" />
      <text x="462" y="168" textAnchor="middle" fill="#dc2626" fontSize="10.5" fontWeight="600">requests</text>

      <line x1="334" y1="185" x2="188" y2="128" stroke="#dc2626" strokeWidth="2" markerEnd="url(#rag-arr)" />
      <text x="234" y="168" textAnchor="middle" fill="#dc2626" fontSize="10.5" fontWeight="600">held by</text>

      <text x="340" y="119" textAnchor="middle" fill="#dc2626" fontSize="11" fontWeight="700">
        Circular Wait Cycle (DEADLOCK)
      </text>
    </svg>
  );
}

/* 6. AVL TREE ROTATIONS (Unit 7) */
function AvlRotationsSvg() {
  return (
    <svg viewBox="0 0 680 220" className="w-full h-auto" role="img" aria-label="AVL tree LL single right rotation diagram">
      <defs>
        <marker id="avl-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
        </marker>
      </defs>

      {/* Left panel: Unbalanced LL */}
      <text x="155" y="24" textAnchor="middle" fill="#dc2626" fontSize="12" fontWeight="700">
        Before: LL Imbalance (BF = +2)
      </text>
      <line x1="205" y1="62" x2="145" y2="112" stroke="var(--border)" strokeWidth="2" />
      <line x1="145" y1="112" x2="85" y2="162" stroke="var(--border)" strokeWidth="2" />

      <circle cx="205" cy="62" r="20" fill="#fee2e2" stroke="#dc2626" strokeWidth="2" />
      <text x="205" y="67" textAnchor="middle" fill="#991b1b" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">30</text>
      <text x="239" y="66" fill="#dc2626" fontSize="10" fontFamily="JetBrains Mono, monospace">+2</text>

      <circle cx="145" cy="112" r="20" fill="var(--card)" stroke="var(--foreground)" strokeWidth="1.6" />
      <text x="145" y="117" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">20</text>
      <text x="179" y="116" fill="var(--muted-foreground)" fontSize="10" fontFamily="JetBrains Mono, monospace">+1</text>

      <circle cx="85" cy="162" r="20" fill="var(--brand-subtle)" stroke="var(--primary)" strokeWidth="1.6" />
      <text x="85" y="167" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">10</text>
      <text x="119" y="166" fill="var(--muted-foreground)" fontSize="10" fontFamily="JetBrains Mono, monospace">0</text>

      {/* Arrow */}
      <line x1="275" y1="115" x2="388" y2="115" stroke="var(--primary)" strokeWidth="2.5" markerEnd="url(#avl-arr)" />
      <text x="331" y="102" textAnchor="middle" fill="var(--primary)" fontSize="11" fontWeight="700">Right Rotate (30)</text>

      {/* Right panel: Balanced */}
      <text x="520" y="24" textAnchor="middle" fill="var(--primary)" fontSize="12" fontWeight="700">
        After: Balanced AVL (All |BF| ≤ 1)
      </text>
      <line x1="520" y1="78" x2="452" y2="148" stroke="var(--border)" strokeWidth="2" />
      <line x1="520" y1="78" x2="588" y2="148" stroke="var(--border)" strokeWidth="2" />

      <circle cx="520" cy="78" r="21" fill="var(--primary)" stroke="var(--primary)" strokeWidth="2" />
      <text x="520" y="83" textAnchor="middle" fill="var(--primary-foreground)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">20</text>
      <text x="553" y="82" fill="var(--primary)" fontSize="10" fontFamily="JetBrains Mono, monospace">0</text>

      <circle cx="452" cy="148" r="20" fill="var(--brand-subtle)" stroke="var(--primary)" strokeWidth="1.6" />
      <text x="452" y="153" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">10</text>
      <text x="452" y="182" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="JetBrains Mono, monospace">BF=0</text>

      <circle cx="588" cy="148" r="20" fill="var(--brand-subtle)" stroke="var(--primary)" strokeWidth="1.6" />
      <text x="588" y="153" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">30</text>
      <text x="588" y="182" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10" fontFamily="JetBrains Mono, monospace">BF=0</text>
    </svg>
  );
}
