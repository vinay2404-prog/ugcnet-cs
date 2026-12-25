import React from 'react';
import { DiagramId } from '../../data/types';

export function DiagramsPartB({ diagramId }: { diagramId: DiagramId }) {
  if (diagramId === 'chomsky-venn') return <ChomskyVennSvg />;
  if (diagramId === 'compiler-phases') return <CompilerPhasesSvg />;
  if (diagramId === 'tcp-handshake') return <TcpHandshakeSvg />;
  if (diagramId === 'minimax-tree') return <MinimaxTreeSvg />;
  if (diagramId === 'square-of-opposition') return <SquareOfOppositionSvg />;
  if (diagramId === 'bloom-pyramid') return <BloomPyramidSvg />;
  if (diagramId === 'communication-loop') return <CommunicationLoopSvg />;
  return null;
}

/* 7. CHOMSKY HIERARCHY VENN (Unit 8) */
function ChomskyVennSvg() {
  return (
    <svg viewBox="0 0 680 280" className="w-full h-auto" role="img" aria-label="Chomsky hierarchy concentric inclusion diagram">
      <ellipse cx="340" cy="142" rx="300" ry="126" fill="var(--card)" stroke="var(--border)" strokeWidth="2" />
      <text x="340" y="38" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700">
        Type 0: Recursively Enumerable (Unrestricted) · Turing Machine
      </text>

      <ellipse cx="340" cy="154" rx="242" ry="98" fill="var(--muted)" stroke="var(--muted-foreground)" strokeWidth="1.5" />
      <text x="340" y="79" textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="700">
        Type 1: Context-Sensitive (CSL) · Linear Bounded Automaton
      </text>

      <ellipse cx="340" cy="168" rx="184" ry="70" fill="var(--accent)" stroke="var(--primary)" strokeWidth="1.6" />
      <text x="340" y="124" textAnchor="middle" fill="var(--accent-foreground)" fontSize="11.5" fontWeight="700">
        Type 2: Context-Free (CFL) · Pushdown Automaton
      </text>

      <ellipse cx="340" cy="184" rx="120" ry="42" fill="var(--primary)" stroke="var(--primary)" strokeWidth="1.8" />
      <text x="340" y="180" textAnchor="middle" fill="var(--primary-foreground)" fontSize="12" fontWeight="700">
        Type 3: Regular Languages
      </text>
      <text x="340" y="197" textAnchor="middle" fill="var(--primary-foreground)" fontSize="10" fontFamily="JetBrains Mono, monospace">
        DFA / NFA / Regex
      </text>
    </svg>
  );
}

/* 8. COMPILER PHASES (Unit 8) */
function CompilerPhasesSvg() {
  const phases = [
    { top: 'Lexical Analyzer', sub: 'Tokens' },
    { top: 'Syntax Analyzer', sub: 'Parse Tree' },
    { top: 'Semantic Analyzer', sub: 'Annotated Tree' },
    { top: 'IR Generator', sub: '3-Address Code' },
    { top: 'Code Optimizer', sub: 'Optimized IR' },
    { top: 'Code Generator', sub: 'Target Assembly' },
  ];

  return (
    <svg viewBox="0 0 680 300" className="w-full h-auto" role="img" aria-label="Six phases of a compiler pipeline diagram">
      <defs>
        <marker id="comp-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
        </marker>
      </defs>

      {/* Left Side: Symbol Table */}
      <rect x="26" y="34" width="110" height="234" rx="8" fill="var(--brand-subtle)" stroke="var(--primary)" strokeWidth="1.6" />
      <text x="81" y="148" textAnchor="middle" fill="var(--brand-foreground)" fontSize="12" fontWeight="700" transform="rotate(-90 81 148)">
        Symbol Table Manager
      </text>

      {/* Right Side: Error Handler */}
      <rect x="544" y="34" width="110" height="234" rx="8" fill="var(--muted)" stroke="var(--border)" strokeWidth="1.6" />
      <text x="599" y="148" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700" transform="rotate(90 599 148)">
        Error Handler
      </text>

      {/* Phase boxes */}
      {phases.map((p, idx) => {
        const y = 26 + idx * 43;
        return (
          <g key={p.top}>
            <line x1="136" y1={y + 15} x2="210" y2={y + 15} stroke="var(--border)" strokeWidth="1.2" />
            <line x1="470" y1={y + 15} x2="544" y2={y + 15} stroke="var(--border)" strokeWidth="1.2" />
            <rect x="210" y={y} width="260" height="30" rx="6" fill={idx < 3 ? 'var(--card)' : 'var(--accent)'} stroke={idx < 3 ? 'var(--border)' : 'var(--primary)'} strokeWidth="1.4" />
            <text x="340" y={y + 19} textAnchor="middle" fill="var(--foreground)" fontSize="11.5" fontWeight="700">
              {idx + 1}. {p.top} <tspan fill="var(--muted-foreground)" fontSize="10" fontWeight="500">→ {p.sub}</tspan>
            </text>
            {idx < phases.length - 1 && (
              <line x1="340" y1={y + 30} x2="340" y2={y + 42} stroke="var(--primary)" strokeWidth="1.6" markerEnd="url(#comp-arr)" />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/* 9. TCP 3-WAY HANDSHAKE (Unit 9) */
function TcpHandshakeSvg() {
  return (
    <svg viewBox="0 0 680 250" className="w-full h-auto" role="img" aria-label="TCP 3-way handshake sequence diagram">
      <defs>
        <marker id="tcp-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
        </marker>
        <marker id="tcp-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#0284c7" />
        </marker>
      </defs>

      {/* Client & Server Headers */}
      <rect x="86" y="16" width="128" height="36" rx="6" fill="var(--primary)" />
      <text x="150" y="39" textAnchor="middle" fill="var(--primary-foreground)" fontSize="12.5" fontWeight="700">Client</text>
      <line x1="150" y1="52" x2="150" y2="230" stroke="var(--border)" strokeWidth="2.5" />

      <rect x="466" y="16" width="128" height="36" rx="6" fill="var(--foreground)" />
      <text x="530" y="39" textAnchor="middle" fill="var(--background)" fontSize="12.5" fontWeight="700">Server</text>
      <line x1="530" y1="52" x2="530" y2="230" stroke="var(--border)" strokeWidth="2.5" />

      {/* Step 1: SYN */}
      <line x1="152" y1="74" x2="526" y2="108" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#tcp-r)" />
      <text x="340" y="81" textAnchor="middle" fill="var(--primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        1. SYN = 1, seq = x
      </text>
      <text x="136" y="78" textAnchor="end" fill="var(--muted-foreground)" fontSize="10">SYN_SENT</text>

      {/* Step 2: SYN-ACK */}
      <line x1="528" y1="126" x2="154" y2="160" stroke="#0284c7" strokeWidth="2" markerEnd="url(#tcp-l)" />
      <text x="340" y="135" textAnchor="middle" fill="#0284c7" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        2. SYN = 1, ACK = 1, seq = y, ack = x + 1
      </text>
      <text x="544" y="130" textAnchor="start" fill="var(--muted-foreground)" fontSize="10">SYN_RCVD</text>

      {/* Step 3: ACK */}
      <line x1="152" y1="178" x2="526" y2="212" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#tcp-r)" />
      <text x="340" y="187" textAnchor="middle" fill="var(--primary)" fontSize="11.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
        3. ACK = 1, seq = x + 1, ack = y + 1
      </text>

      <rect x="255" y="216" width="170" height="24" rx="12" fill="var(--brand-subtle)" stroke="var(--primary)" strokeWidth="1.2" />
      <text x="340" y="232" textAnchor="middle" fill="var(--brand-foreground)" fontSize="10.5" fontWeight="700">
        ESTABLISHED (Full Duplex)
      </text>
    </svg>
  );
}

/* 10. MINIMAX & ALPHA-BETA PRUNING TREE (Unit 10) */
function MinimaxTreeSvg() {
  return (
    <svg viewBox="0 0 680 240" className="w-full h-auto" role="img" aria-label="Minimax tree showing alpha-beta pruning cutoff">
      {/* Edges */}
      <line x1="340" y1="48" x2="180" y2="118" stroke="var(--foreground)" strokeWidth="1.8" />
      <line x1="340" y1="48" x2="500" y2="118" stroke="var(--foreground)" strokeWidth="1.8" />

      <line x1="180" y1="118" x2="110" y2="190" stroke="var(--foreground)" strokeWidth="1.5" />
      <line x1="180" y1="118" x2="250" y2="190" stroke="var(--foreground)" strokeWidth="1.5" />

      <line x1="500" y1="118" x2="430" y2="190" stroke="var(--foreground)" strokeWidth="1.5" />
      <line x1="500" y1="118" x2="570" y2="190" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 4" />
      <text x="546" y="152" fill="#dc2626" fontSize="11" fontWeight="700">✕ Pruned</text>

      {/* Root MAX */}
      <rect x="292" y="24" width="96" height="40" rx="8" fill="var(--primary)" />
      <text x="340" y="42" textAnchor="middle" fill="var(--primary-foreground)" fontSize="11" fontWeight="700">MAX = 5</text>
      <text x="340" y="56" textAnchor="middle" fill="var(--primary-foreground)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">α = 5</text>

      {/* MIN Left */}
      <rect x="132" y="98" width="96" height="40" rx="8" fill="var(--accent)" stroke="var(--primary)" strokeWidth="1.6" />
      <text x="180" y="116" textAnchor="middle" fill="var(--accent-foreground)" fontSize="11" fontWeight="700">MIN = 5</text>
      <text x="180" y="130" textAnchor="middle" fill="var(--muted-foreground)" fontSize="9.5" fontFamily="JetBrains Mono, monospace">β = 5</text>

      {/* MIN Right */}
      <rect x="452" y="98" width="96" height="40" rx="8" fill="#fef3c7" stroke="#b45309" strokeWidth="1.6" />
      <text x="500" y="116" textAnchor="middle" fill="#92400e" fontSize="11" fontWeight="700">MIN ≤ 3</text>
      <text x="500" y="130" textAnchor="middle" fill="#92400e" fontSize="9.5" fontFamily="JetBrains Mono, monospace">α≥β (5≥3)</text>

      {/* Leaf nodes */}
      {[
        { x: 110, val: '5' },
        { x: 250, val: '8' },
        { x: 430, val: '3' },
        { x: 570, val: '?' },
      ].map((leaf) => (
        <g key={leaf.x}>
          <circle
            cx={leaf.x}
            cy="196"
            r="20"
            fill={leaf.val === '?' ? 'var(--muted)' : 'var(--card)'}
            stroke={leaf.val === '?' ? '#dc2626' : 'var(--border)'}
            strokeWidth="1.8"
          />
          <text
            x={leaf.x}
            y="201"
            textAnchor="middle"
            fill={leaf.val === '?' ? '#dc2626' : 'var(--foreground)'}
            fontSize="13"
            fontWeight="700"
            fontFamily="JetBrains Mono, monospace"
          >
            {leaf.val}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* 11. CLASSICAL SQUARE OF OPPOSITION (Paper 1 Unit VI) */
function SquareOfOppositionSvg() {
  return (
    <svg viewBox="0 0 680 280" className="w-full h-auto" role="img" aria-label="Classical Square of Opposition showing A, E, I, O logical relations">
      {/* Outer Square lines */}
      <line x1="190" y1="62" x2="490" y2="62" stroke="var(--primary)" strokeWidth="2.2" />
      <line x1="190" y1="218" x2="490" y2="218" stroke="#0284c7" strokeWidth="2.2" />
      <line x1="150" y1="90" x2="150" y2="190" stroke="var(--muted-foreground)" strokeWidth="2" />
      <line x1="530" y1="90" x2="530" y2="190" stroke="var(--muted-foreground)" strokeWidth="2" />

      {/* Diagonals: Contradictories */}
      <line x1="190" y1="78" x2="490" y2="202" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 4" />
      <line x1="490" y1="78" x2="190" y2="202" stroke="#dc2626" strokeWidth="1.8" strokeDasharray="5 4" />

      {/* Edge labels */}
      <text x="340" y="50" textAnchor="middle" fill="var(--primary)" fontSize="11.5" fontWeight="700">CONTRARIES (Cannot both be True)</text>
      <text x="340" y="239" textAnchor="middle" fill="#0284c7" fontSize="11.5" fontWeight="700">SUB-CONTRARIES (Cannot both be False)</text>
      <text x="132" y="142" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5" fontWeight="600" transform="rotate(-90 132 142)">SUB-ALTERNATION</text>
      <text x="548" y="142" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10.5" fontWeight="600" transform="rotate(90 548 142)">SUB-ALTERNATION</text>
      <rect x="275" y="128" width="130" height="24" rx="12" fill="var(--background)" stroke="#dc2626" strokeWidth="1.2" />
      <text x="340" y="144" textAnchor="middle" fill="#dc2626" fontSize="10.5" fontWeight="700">CONTRADICTORIES</text>

      {/* Four Corner Nodes */}
      {[
        { x: 100, y: 34, code: 'A', label: 'All S are P', sub: 'Universal Affirmative' },
        { x: 490, y: 34, code: 'E', label: 'No S is P', sub: 'Universal Negative' },
        { x: 100, y: 192, code: 'I', label: 'Some S are P', sub: 'Particular Affirmative' },
        { x: 490, y: 192, code: 'O', label: 'Some S are not P', sub: 'Particular Negative' },
      ].map((n) => (
        <g key={n.code}>
          <rect x={n.x} y={n.y} width="100" height="54" rx="8" fill="var(--card)" stroke="var(--foreground)" strokeWidth="1.8" />
          <text x={n.x + 50} y={n.y + 21} textAnchor="middle" fill="var(--primary)" fontSize="13" fontWeight="800" fontFamily="JetBrains Mono, monospace">
            {n.code}
          </text>
          <text x={n.x + 50} y={n.y + 36} textAnchor="middle" fill="var(--foreground)" fontSize="10" fontWeight="600">
            {n.label}
          </text>
          <text x={n.x + 50} y={n.y + 48} textAnchor="middle" fill="var(--muted-foreground)" fontSize="8.5">
            {n.sub}
          </text>
        </g>
      ))}
    </svg>
  );
}

/* 12. REVISED BLOOM'S TAXONOMY PYRAMID (Paper 1 Unit I) */
function BloomPyramidSvg() {
  const levels = [
    { name: '6. Create', sub: 'Design, Invent', w: 150, fill: 'var(--primary)', fg: 'var(--primary-foreground)' },
    { name: '5. Evaluate', sub: 'Judge, Critique', w: 215, fill: '#15803d', fg: '#ffffff' },
    { name: '4. Analyze', sub: 'Differentiate, Link', w: 280, fill: '#0284c7', fg: '#ffffff' },
    { name: '3. Apply', sub: 'Execute, Solve', w: 345, fill: 'var(--accent)', fg: 'var(--accent-foreground)' },
    { name: '2. Understand', sub: 'Explain, Classify', w: 410, fill: 'var(--muted)', fg: 'var(--foreground)' },
    { name: '1. Remember', sub: 'Recall, List Facts', w: 475, fill: 'var(--card)', fg: 'var(--muted-foreground)' },
  ];

  return (
    <svg viewBox="0 0 680 280" className="w-full h-auto" role="img" aria-label="Revised Bloom's Taxonomy pyramid mapped to teaching levels">
      {levels.map((lv, idx) => {
        const y = 20 + idx * 41;
        const x = 300 - lv.w / 2;
        return (
          <g key={lv.name}>
            <rect x={x} y={y} width={lv.w} height="35" rx="6" fill={lv.fill} stroke="var(--border)" strokeWidth="1.2" />
            <text x="300" y={y + 22} textAnchor="middle" fill={lv.fg} fontSize="11.5" fontWeight="700">
              {lv.name} <tspan opacity="0.85" fontWeight="500" fontSize="10">· {lv.sub}</tspan>
            </text>
          </g>
        );
      })}

      {/* Teaching Level brackets on right */}
      <text x="568" y="64" fill="var(--primary)" fontSize="11" fontWeight="700">Reflective (Hunt)</text>
      <line x1="556" y1="26" x2="556" y2="96" stroke="var(--primary)" strokeWidth="2" />

      <text x="568" y="146" fill="#0284c7" fontSize="11" fontWeight="700">Understanding</text>
      <text x="568" y="160" fill="#0284c7" fontSize="10">(Morrison)</text>
      <line x1="556" y1="108" x2="556" y2="215" stroke="#0284c7" strokeWidth="2" />

      <text x="568" y="246" fill="var(--muted-foreground)" fontSize="11" fontWeight="700">Memory (Herbart)</text>
      <line x1="556" y1="226" x2="556" y2="262" stroke="var(--muted-foreground)" strokeWidth="2" />
    </svg>
  );
}

/* 13. COMMUNICATION LOOP MODEL (Paper 1 Unit IV) */
function CommunicationLoopSvg() {
  const nodes = [
    { x: 24, w: 94, label: 'Sender', sub: 'Source' },
    { x: 146, w: 94, label: 'Encoding', sub: 'Symbols' },
    { x: 268, w: 120, label: 'Channel', sub: 'Medium / Speech' },
    { x: 416, w: 94, label: 'Decoding', sub: 'Interpret' },
    { x: 538, w: 114, label: 'Receiver', sub: 'Destination' },
  ];

  return (
    <svg viewBox="0 0 680 215" className="w-full h-auto" role="img" aria-label="Communication process model with noise and feedback loop">
      <defs>
        <marker id="comm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--primary)" />
        </marker>
        <marker id="noise-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#dc2626" />
        </marker>
      </defs>

      {/* Noise box pointing into channel */}
      <rect x="268" y="14" width="120" height="32" rx="16" fill="#fee2e2" stroke="#dc2626" strokeWidth="1.4" />
      <text x="328" y="34" textAnchor="middle" fill="#991b1b" fontSize="11" fontWeight="700">Noise / Barriers</text>
      <line x1="328" y1="46" x2="328" y2="76" stroke="#dc2626" strokeWidth="1.8" markerEnd="url(#noise-arr)" />

      {/* Main Flow Boxes */}
      {nodes.map((n, i) => (
        <g key={n.label}>
          <rect x={n.x} y="80" width={n.w} height="54" rx="8" fill={i === 0 || i === 4 ? 'var(--brand-subtle)' : 'var(--card)'} stroke={i === 2 ? 'var(--primary)' : 'var(--border)'} strokeWidth="1.8" />
          <text x={n.x + n.w / 2} y="103" textAnchor="middle" fill="var(--foreground)" fontSize="12" fontWeight="700">{n.label}</text>
          <text x={n.x + n.w / 2} y="120" textAnchor="middle" fill="var(--muted-foreground)" fontSize="10">{n.sub}</text>
          {i < nodes.length - 1 && (
            <line x1={n.x + n.w} y1="107" x2={nodes[i + 1].x - 2} y2="107" stroke="var(--primary)" strokeWidth="2" markerEnd="url(#comm-arr)" />
          )}
        </g>
      ))}

      {/* Feedback loop */}
      <path d="M 595 134 L 595 182 L 71 182 L 71 136" fill="none" stroke="var(--primary)" strokeWidth="2" strokeDasharray="6 4" markerEnd="url(#comm-arr)" />
      <rect x="255" y="168" width="166" height="24" rx="12" fill="var(--background)" stroke="var(--primary)" strokeWidth="1.2" />
      <text x="338" y="184" textAnchor="middle" fill="var(--primary)" fontSize="11" fontWeight="700">Feedback (2-Way Loop)</text>
    </svg>
  );
}
