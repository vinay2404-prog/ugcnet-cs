import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Shuffle,
  StepForward,
  XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { LabId } from '../../data/types';

interface LabProps {
  labId: LabId;
  title: string;
  subtitle: string;
}

export function InteractiveLabCard({ labId, title, subtitle }: LabProps) {
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-border bg-card">
      <div className="border-b border-border bg-muted/40 px-5 py-4">
        <div className="text-xs font-medium text-primary">Interactive Lab</div>
        <h3 className="mt-0.5 text-base font-bold text-foreground">{title}</h3>
        <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{subtitle}</p>
      </div>
      <div className="p-5">
        {labId === 'sorting-visualizer' && <SortingVisualizerLab />}
        {labId === 'cpu-scheduling' && <CpuSchedulingLab />}
        {labId === 'dfa-simulator' && <DfaSimulatorLab />}
        {labId === 'normalization-stepper' && <NormalizationStepperLab />}
        {labId === 'osi-inspector' && <OsiInspectorLab />}
        {labId === 'quant-calculator' && <QuantCalculatorLab />}
      </div>
    </div>
  );
}

/* ---------------- 1. SORTING VISUALIZER ---------------- */
type SortAlgo = 'bubble' | 'selection' | 'insertion';

interface SortStep {
  arr: number[];
  compare: number[];
  swap: number[];
  sorted: number[];
  comparisons: number;
  swaps: number;
  note: string;
}

function generateSortSteps(initial: number[], algo: SortAlgo): SortStep[] {
  const arr = [...initial];
  const steps: SortStep[] = [
    { arr: [...arr], compare: [], swap: [], sorted: [], comparisons: 0, swaps: 0, note: 'Initial array state ready.' },
  ];
  let comparisons = 0;
  let swaps = 0;
  const sortedSet = new Set<number>();

  if (algo === 'bubble') {
    for (let i = 0; i < arr.length - 1; i++) {
      for (let j = 0; j < arr.length - i - 1; j++) {
        comparisons++;
        steps.push({
          arr: [...arr],
          compare: [j, j + 1],
          swap: [],
          sorted: Array.from(sortedSet),
          comparisons,
          swaps,
          note: `Compare index ${j} (${arr[j]}) and ${j + 1} (${arr[j + 1]}).`,
        });
        if (arr[j] > arr[j + 1]) {
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
          swaps++;
          steps.push({
            arr: [...arr],
            compare: [],
            swap: [j, j + 1],
            sorted: Array.from(sortedSet),
            comparisons,
            swaps,
            note: `Swapped values into ascending order.`,
          });
        }
      }
      sortedSet.add(arr.length - 1 - i);
    }
    sortedSet.add(0);
  } else if (algo === 'selection') {
    for (let i = 0; i < arr.length - 1; i++) {
      let minIdx = i;
      for (let j = i + 1; j < arr.length; j++) {
        comparisons++;
        steps.push({
          arr: [...arr],
          compare: [minIdx, j],
          swap: [],
          sorted: Array.from(sortedSet),
          comparisons,
          swaps,
          note: `Current min at ${minIdx} (${arr[minIdx]}), checking ${j} (${arr[j]}).`,
        });
        if (arr[j] < arr[minIdx]) minIdx = j;
      }
      if (minIdx !== i) {
        [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
        swaps++;
        steps.push({
          arr: [...arr],
          compare: [],
          swap: [i, minIdx],
          sorted: Array.from(sortedSet),
          comparisons,
          swaps,
          note: `Placed minimum value ${arr[i]} at index ${i}.`,
        });
      }
      sortedSet.add(i);
    }
    sortedSet.add(arr.length - 1);
  } else {
    sortedSet.add(0);
    for (let i = 1; i < arr.length; i++) {
      const key = arr[i];
      let j = i - 1;
      while (j >= 0) {
        comparisons++;
        steps.push({
          arr: [...arr],
          compare: [j, j + 1],
          swap: [],
          sorted: Array.from(sortedSet),
          comparisons,
          swaps,
          note: `Insert key ${key}: compare with ${arr[j]} at index ${j}.`,
        });
        if (arr[j] > key) {
          arr[j + 1] = arr[j];
          swaps++;
          steps.push({
            arr: [...arr],
            compare: [],
            swap: [j, j + 1],
            sorted: Array.from(sortedSet),
            comparisons,
            swaps,
            note: `Shifted ${arr[j]} right to index ${j + 1}.`,
          });
          j--;
        } else {
          break;
        }
      }
      arr[j + 1] = key;
      sortedSet.add(i);
    }
  }

  steps.push({
    arr: [...arr],
    compare: [],
    swap: [],
    sorted: arr.map((_, idx) => idx),
    comparisons,
    swaps,
    note: `Array completely sorted in ${comparisons} comparisons and ${swaps} swaps/shifts.`,
  });
  return steps;
}

const DEFAULT_ARRAY = [64, 25, 82, 18, 49, 36, 72, 14];

function SortingVisualizerLab() {
  const [algo, setAlgo] = useState<SortAlgo>('bubble');
  const [baseArray, setBaseArray] = useState<number[]>(DEFAULT_ARRAY);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const steps = useMemo(() => generateSortSteps(baseArray, algo), [baseArray, algo]);
  const current = steps[Math.min(stepIdx, steps.length - 1)];

  useEffect(() => {
    if (!playing) return;
    if (stepIdx >= steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = window.setTimeout(() => setStepIdx((s) => s + 1), 320);
    return () => window.clearTimeout(timer);
  }, [playing, stepIdx, steps.length]);

  const handleShuffle = () => {
    setPlaying(false);
    setStepIdx(0);
    const next = Array.from({ length: 8 }, () => Math.floor(Math.random() * 80) + 12);
    setBaseArray(next);
  };

  const handleAlgoChange = (nextAlgo: SortAlgo) => {
    setPlaying(false);
    setStepIdx(0);
    setAlgo(nextAlgo);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
          {(
            [
              { id: 'bubble', label: 'Bubble Sort' },
              { id: 'selection', label: 'Selection Sort' },
              { id: 'insertion', label: 'Insertion Sort' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleAlgoChange(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                algo === item.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={playing ? 'secondary' : 'default'}
            onClick={() => {
              if (stepIdx >= steps.length - 1) setStepIdx(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <Pause className="size-3.5 mr-1" /> : <Play className="size-3.5 mr-1" />}
            {playing ? 'Pause' : 'Play'}
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setPlaying(false);
              setStepIdx((s) => Math.min(s + 1, steps.length - 1));
            }}
          >
            <StepForward className="size-3.5 mr-1" />
            Step
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
          >
            <RotateCcw className="size-3.5" />
            <span className="sr-only">Reset</span>
          </Button>
          <Button size="sm" variant="outline" onClick={handleShuffle}>
            <Shuffle className="size-3.5 mr-1" />
            New Array
          </Button>
        </div>
      </div>

      {/* Bar chart stage */}
      <div className="flex h-48 items-end justify-center gap-2 sm:gap-3 rounded-lg border border-border bg-background px-4 pt-8 pb-4">
        {current.arr.map((value, idx) => {
          const isSwap = current.swap.includes(idx);
          const isCompare = current.compare.includes(idx);
          const isSorted = current.sorted.includes(idx);

          let barClass = 'bg-slate-400/70 dark:bg-slate-600';
          if (isSorted) barClass = 'bg-primary';
          if (isCompare) barClass = 'bg-amber-500';
          if (isSwap) barClass = 'bg-rose-600';

          return (
            <div key={idx} className="flex flex-1 max-w-12 flex-col items-center justify-end gap-1.5 h-full">
              <span className="font-mono text-xs font-medium text-foreground tabular-nums">
                {value}
              </span>
              <div
                className={`w-full rounded-t-md transition-all duration-200 ${barClass}`}
                style={{ height: `${Math.max(12, Math.round((value / 100) * 100))}%` }}
              />
            </div>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
        <span className="text-muted-foreground">{current.note}</span>
        <div className="flex items-center gap-4 font-mono tabular-nums text-foreground">
          <span>Comparisons: {current.comparisons}</span>
          <span>Swaps: {current.swaps}</span>
          <span>
            Step: {stepIdx}/{steps.length - 1}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 2. CPU SCHEDULING GANTT LAB ---------------- */
interface Proc {
  id: string;
  at: number;
  bt: number;
}

const SAMPLE_PROCS: Proc[] = [
  { id: 'P1', at: 0, bt: 5 },
  { id: 'P2', at: 1, bt: 3 },
  { id: 'P3', at: 2, bt: 6 },
  { id: 'P4', at: 3, bt: 2 },
];

function computeSchedule(algo: 'fcfs' | 'sjf' | 'rr', quantum: number) {
  const gantt: { id: string; start: number; end: number }[] = [];
  const completion: Record<string, number> = {};

  if (algo === 'fcfs') {
    let t = 0;
    for (const p of [...SAMPLE_PROCS].sort((a, b) => a.at - b.at)) {
      if (t < p.at) t = p.at;
      gantt.push({ id: p.id, start: t, end: t + p.bt });
      t += p.bt;
      completion[p.id] = t;
    }
  } else if (algo === 'sjf') {
    const remaining = new Set(SAMPLE_PROCS.map((p) => p.id));
    let t = 0;
    while (remaining.size > 0) {
      const available = SAMPLE_PROCS.filter((p) => remaining.has(p.id) && p.at <= t).sort(
        (a, b) => a.bt - b.bt || a.at - b.at
      );
      if (available.length === 0) {
        t++;
        continue;
      }
      const next = available[0];
      gantt.push({ id: next.id, start: t, end: t + next.bt });
      t += next.bt;
      completion[next.id] = t;
      remaining.delete(next.id);
    }
  } else {
    const rem = Object.fromEntries(SAMPLE_PROCS.map((p) => [p.id, p.bt]));
    const queue: string[] = [];
    const added = new Set<string>();
    let t = 0;
    const enqueueArrivals = () => {
      for (const p of SAMPLE_PROCS) {
        if (p.at <= t && !added.has(p.id)) {
          queue.push(p.id);
          added.add(p.id);
        }
      }
    };
    enqueueArrivals();
    while (queue.length > 0 || added.size < SAMPLE_PROCS.length) {
      if (queue.length === 0) {
        t++;
        enqueueArrivals();
        continue;
      }
      const id = queue.shift()!;
      const run = Math.min(quantum, rem[id]);
      gantt.push({ id, start: t, end: t + run });
      t += run;
      rem[id] -= run;
      enqueueArrivals();
      if (rem[id] > 0) queue.push(id);
      else completion[id] = t;
    }
  }

  const rows = SAMPLE_PROCS.map((p) => {
    const ct = completion[p.id];
    const tat = ct - p.at;
    const wt = tat - p.bt;
    return { ...p, ct, tat, wt };
  });

  const totalTime = gantt[gantt.length - 1]?.end || 1;
  const avgTat = rows.reduce((s, r) => s + r.tat, 0) / rows.length;
  const avgWt = rows.reduce((s, r) => s + r.wt, 0) / rows.length;
  return { gantt, rows, totalTime, avgTat, avgWt };
}

const PROC_COLORS: Record<string, string> = {
  P1: 'bg-emerald-700 text-white',
  P2: 'bg-sky-700 text-white',
  P3: 'bg-amber-600 text-white',
  P4: 'bg-slate-700 text-white',
};

function CpuSchedulingLab() {
  const [algo, setAlgo] = useState<'fcfs' | 'sjf' | 'rr'>('rr');
  const [quantum, setQuantum] = useState(2);

  const result = useMemo(() => computeSchedule(algo, quantum), [algo, quantum]);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
          {(
            [
              { id: 'fcfs', label: 'FCFS' },
              { id: 'sjf', label: 'SJF' },
              { id: 'rr', label: 'Round Robin' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setAlgo(item.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                algo === item.id
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {algo === 'rr' && (
          <div className="flex items-center gap-3 min-w-[200px]">
            <span className="text-xs font-medium text-foreground whitespace-nowrap">
              Quantum: <span className="font-mono tabular-nums">{quantum} ms</span>
            </span>
            <Slider
              value={[quantum]}
              onValueChange={(v) => setQuantum(Array.isArray(v) ? v[0] : v)}
              min={1}
              max={6}
              step={1}
              className="w-28"
            />
          </div>
        )}
      </div>

      {/* Gantt Chart */}
      <div className="space-y-2">
        <div className="text-xs font-medium text-muted-foreground">Gantt Timeline</div>
        <div className="flex w-full overflow-hidden rounded-lg border border-border">
          {result.gantt.map((seg, i) => {
            const widthPct = ((seg.end - seg.start) / result.totalTime) * 100;
            return (
              <div
                key={`${seg.id}-${i}`}
                style={{ width: `${widthPct}%` }}
                className={`flex flex-col items-center justify-center border-r last:border-r-0 border-background/40 py-3 font-mono text-xs ${PROC_COLORS[seg.id]}`}
                title={`${seg.id}: ${seg.start} → ${seg.end}`}
              >
                <span className="font-semibold">{seg.id}</span>
                <span className="text-[10px] opacity-90 tabular-nums">
                  {seg.start}–{seg.end}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Process</TableHead>
            <TableHead className="text-right">Arrival (AT)</TableHead>
            <TableHead className="text-right">Burst (BT)</TableHead>
            <TableHead className="text-right">Completion (CT)</TableHead>
            <TableHead className="text-right">Turnaround (TAT)</TableHead>
            <TableHead className="text-right">Waiting (WT)</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {result.rows.map((r) => (
            <TableRow key={r.id}>
              <TableCell className="font-mono font-semibold">{r.id}</TableCell>
              <TableCell className="text-right font-mono tabular-nums">{r.at}</TableCell>
              <TableCell className="text-right font-mono tabular-nums">{r.bt}</TableCell>
              <TableCell className="text-right font-mono tabular-nums">{r.ct}</TableCell>
              <TableCell className="text-right font-mono tabular-nums">{r.tat}</TableCell>
              <TableCell className="text-right font-mono tabular-nums">{r.wt}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <div className="flex flex-wrap items-center gap-6 border-t border-border pt-3 text-sm font-mono tabular-nums">
        <span>
          Avg Turnaround Time: <strong className="text-primary">{result.avgTat.toFixed(2)} ms</strong>
        </span>
        <span>
          Avg Waiting Time: <strong className="text-primary">{result.avgWt.toFixed(2)} ms</strong>
        </span>
      </div>
    </div>
  );
}

/* ---------------- 3. DFA STRING SIMULATOR ---------------- */
function DfaSimulatorLab() {
  const [language, setLanguage] = useState<'ends01' | 'div3'>('ends01');
  const [inputStr, setInputStr] = useState('1101');

  const cleanInput = inputStr.replace(/[^01]/g, '');

  const trace = useMemo(() => {
    const steps: { from: string; ch: string; to: string }[] = [];
    let state = 'q0';

    if (language === 'ends01') {
      // q0: start/else, q1: ends with 0, q2: ends with 01 (accept)
      for (const ch of cleanInput) {
        let next = 'q0';
        if (state === 'q0') next = ch === '0' ? 'q1' : 'q0';
        else if (state === 'q1') next = ch === '0' ? 'q1' : 'q2';
        else next = ch === '0' ? 'q1' : 'q0';
        steps.push({ from: state, ch, to: next });
        state = next;
      }
      return { steps, finalState: state, accepted: state === 'q2', acceptStates: ['q2'] };
    } else {
      // Binary divisible by 3: q0 (rem 0, accept), q1 (rem 1), q2 (rem 2)
      for (const ch of cleanInput) {
        const rem = Number(state[1]);
        const nextRem = (rem * 2 + Number(ch)) % 3;
        const next = `q${nextRem}`;
        steps.push({ from: state, ch, to: next });
        state = next;
      }
      return { steps, finalState: state, accepted: state === 'q0', acceptStates: ['q0'] };
    }
  }, [cleanInput, language]);

  const stateLabels =
    language === 'ends01'
      ? [
          { id: 'q0', desc: 'Start' },
          { id: 'q1', desc: 'Ends in 0' },
          { id: 'q2', desc: 'Accept (01)' },
        ]
      : [
          { id: 'q0', desc: 'Rem 0 (Accept)' },
          { id: 'q1', desc: 'Rem 1' },
          { id: 'q2', desc: 'Rem 2' },
        ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-1 rounded-lg bg-muted p-1">
          <button
            type="button"
            onClick={() => setLanguage('ends01')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              language === 'ends01'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Ends with "01"
          </button>
          <button
            type="button"
            onClick={() => setLanguage('div3')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              language === 'div3'
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            Divisible by 3
          </button>
        </div>

        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          <Input
            value={inputStr}
            onChange={(e) => setInputStr(e.target.value.replace(/[^01]/g, '').slice(0, 14))}
            placeholder="Enter binary string e.g. 1001"
            className="font-mono text-sm h-9 max-w-[200px]"
          />
          {['01', '110', '1001'].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setInputStr(sample)}
              className="rounded border border-border bg-background px-2 py-1 font-mono text-xs text-muted-foreground hover:text-foreground cursor-pointer"
            >
              {sample}
            </button>
          ))}
        </div>
      </div>

      {/* State visualization nodes */}
      <div className="flex flex-wrap items-center justify-center gap-6 rounded-lg border border-border bg-background p-6">
        {stateLabels.map((st, idx) => {
          const isAccept = trace.acceptStates.includes(st.id);
          const isFinal = trace.finalState === st.id;
          return (
            <React.Fragment key={st.id}>
              <div className="flex flex-col items-center gap-1.5">
                <div
                  className={`flex size-14 items-center justify-center rounded-full font-mono text-sm font-bold transition-colors ${
                    isFinal
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground'
                  } ${isAccept ? 'ring-2 ring-offset-2 ring-primary ring-offset-background' : 'border border-border'}`}
                >
                  {st.id}
                </div>
                <span className="text-[11px] text-muted-foreground">{st.desc}</span>
              </div>
              {idx < stateLabels.length - 1 && (
                <ChevronRight className="size-4 text-muted-foreground hidden sm:block" />
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Verdict banner */}
      <div
        className={`flex items-center justify-between gap-4 rounded-lg border px-4 py-3 text-sm ${
          trace.accepted
            ? 'border-primary/40 bg-brand-subtle text-brand-foreground'
            : 'border-destructive/40 bg-destructive/5 text-destructive'
        }`}
      >
        <div className="flex items-center gap-2 font-semibold">
          {trace.accepted ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
          <span>
            String "{cleanInput || 'ε'}" is {trace.accepted ? 'ACCEPTED' : 'REJECTED'}
          </span>
        </div>
        <span className="font-mono text-xs">Final State: {trace.finalState}</span>
      </div>

      {trace.steps.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground">
          <span>Trace:</span>
          {trace.steps.map((s, idx) => (
            <span key={idx} className="rounded border border-border bg-background px-2 py-0.5 text-foreground">
              {s.from} —({s.ch})→ {s.to}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------------- 4. NORMALIZATION STEPPER LAB ---------------- */
const NORM_STAGES = [
  {
    key: 'UNF',
    label: 'UNF',
    heading: 'Unnormalized Relation (Repeating Groups)',
    rule: 'Contains multi-valued attributes such as multiple courses stored in a single cell.',
    tables: [
      {
        name: 'Enrollment_UNF',
        cols: 'StudentID, Name, Courses, Dept, HOD',
        note: 'Repeating groups cause update and search anomalies.',
      },
    ],
  },
  {
    key: '1NF',
    label: '1NF',
    heading: 'First Normal Form (Atomic Values)',
    rule: 'Split repeating groups so every cell holds a single atomic value. Composite Key: (StudentID, CourseID).',
    tables: [
      {
        name: 'Enrollment_1NF',
        cols: 'StudentID*, CourseID*, Name, Dept, HOD',
        note: 'Still has partial dependency: StudentID → Name, Dept.',
      },
    ],
  },
  {
    key: '2NF',
    label: '2NF',
    heading: 'Second Normal Form (Remove Partial Dependencies)',
    rule: 'Every non-prime attribute must depend on the ENTIRE candidate key (StudentID, CourseID).',
    tables: [
      {
        name: 'Student',
        cols: 'StudentID*, Name, Dept, HOD',
        note: 'Transitive dependency remains: StudentID → Dept → HOD.',
      },
      {
        name: 'Takes',
        cols: 'StudentID*, CourseID*',
        note: 'All attributes belong to key.',
      },
    ],
  },
  {
    key: '3NF',
    label: '3NF',
    heading: 'Third Normal Form (Remove Transitive Dependencies)',
    rule: 'For every non-trivial FD X → Y, X is a superkey OR Y is a prime attribute.',
    tables: [
      { name: 'Student', cols: 'StudentID*, Name, Dept', note: 'Lossless & dependency-preserving.' },
      { name: 'Department', cols: 'Dept*, HOD', note: 'HOD stored once per department.' },
      { name: 'Takes', cols: 'StudentID*, CourseID*', note: 'Fully normalized junction table.' },
    ],
  },
  {
    key: 'BCNF',
    label: 'BCNF',
    heading: 'Boyce–Codd Normal Form (Strict Superkey Rule)',
    rule: 'For EVERY non-trivial FD X → Y, X MUST be a superkey. Eliminates all FD-based redundancy.',
    tables: [
      { name: 'Student', cols: 'StudentID*, Name, Dept', note: 'CK: StudentID (LHS is superkey).' },
      { name: 'Department', cols: 'Dept*, HOD', note: 'CK: Dept (LHS is superkey).' },
      { name: 'Takes', cols: 'StudentID*, CourseID*', note: 'No non-trivial FDs to violate.' },
    ],
  },
];

function NormalizationStepperLab() {
  const [stageIdx, setStageIdx] = useState(0);
  const stage = NORM_STAGES[stageIdx];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {NORM_STAGES.map((s, idx) => (
          <button
            key={s.key}
            type="button"
            onClick={() => setStageIdx(idx)}
            className={`px-3 py-1.5 text-xs font-mono font-medium rounded-md border transition-colors cursor-pointer ${
              stageIdx === idx
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border bg-background text-muted-foreground hover:text-foreground'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-background p-4 space-y-3">
        <h4 className="text-sm font-bold text-foreground">{stage.heading}</h4>
        <p className="text-xs text-muted-foreground leading-relaxed">{stage.rule}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-1">
          {stage.tables.map((t) => (
            <div key={t.name} className="rounded-md border border-border bg-card p-3 space-y-1">
              <div className="font-mono text-xs font-bold text-primary">{t.name}</div>
              <div className="font-mono text-[11px] text-foreground break-words">({t.cols})</div>
              <div className="text-[11px] text-muted-foreground pt-1">{t.note}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>* denotes primary key attribute(s)</span>
        <div className="flex gap-2">
          <Button
            size="sm"
            variant="outline"
            disabled={stageIdx === 0}
            onClick={() => setStageIdx((i) => Math.max(0, i - 1))}
          >
            Previous
          </Button>
          <Button
            size="sm"
            disabled={stageIdx === NORM_STAGES.length - 1}
            onClick={() => setStageIdx((i) => Math.min(NORM_STAGES.length - 1, i + 1))}
          >
            Next Stage
          </Button>
        </div>
      </div>
    </div>
  );
}

/* ---------------- 5. OSI 7-LAYER INSPECTOR ---------------- */
const OSI_LAYERS = [
  {
    num: 7,
    name: 'Application',
    tcpip: 'Application',
    pdu: 'Data / Message',
    protocols: 'HTTP, HTTPS, DNS, SMTP, FTP, SSH',
    device: 'Gateway / Proxy',
    tip: 'Directly serves end-user software; remembers port numbers (HTTP 80, HTTPS 443, DNS 53, SMTP 25).',
  },
  {
    num: 6,
    name: 'Presentation',
    tcpip: 'Application',
    pdu: 'Data',
    protocols: 'TLS/SSL, JPEG, ASCII, MPEG',
    device: 'Gateway',
    tip: 'Three core duties: Translation (encoding), Encryption/Decryption, and Compression.',
  },
  {
    num: 5,
    name: 'Session',
    tcpip: 'Application',
    pdu: 'Data',
    protocols: 'NetBIOS, RPC, SIP',
    device: 'Gateway',
    tip: 'Handles dialog control (half/full duplex) and synchronization checkpoints.',
  },
  {
    num: 4,
    name: 'Transport',
    tcpip: 'Transport',
    pdu: 'Segment (TCP) / Datagram (UDP)',
    protocols: 'TCP, UDP, SCTP',
    device: 'L4 Firewall / Load Balancer',
    tip: 'Process-to-process delivery via port numbers, end-to-end flow & congestion control.',
  },
  {
    num: 3,
    name: 'Network',
    tcpip: 'Internet',
    pdu: 'Packet',
    protocols: 'IPv4, IPv6, ICMP, OSPF, BGP',
    device: 'Router, L3 Switch',
    tip: 'Logical addressing (IP), fragmentation, subnetting, and shortest-path routing.',
  },
  {
    num: 2,
    name: 'Data Link',
    tcpip: 'Network Access',
    pdu: 'Frame',
    protocols: 'Ethernet (802.3), Wi-Fi (802.11), PPP',
    device: 'Bridge, L2 Switch',
    tip: 'Hop-to-hop delivery, MAC addressing, framing, CRC error control, and CSMA/CD or CSMA/CA.',
  },
  {
    num: 1,
    name: 'Physical',
    tcpip: 'Network Access',
    pdu: 'Bit',
    protocols: 'Manchester, NRZ, Fiber/Twisted Pair',
    device: 'Hub, Repeater, Modem',
    tip: 'Bit-stream transmission, voltage levels, topology, and multiplexing (FDM/TDM).',
  },
];

function OsiInspectorLab() {
  const [selectedNum, setSelectedNum] = useState(3);
  const active = OSI_LAYERS.find((l) => l.num === selectedNum) ?? OSI_LAYERS[0];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
      <div className="md:col-span-5 space-y-1.5">
        {OSI_LAYERS.map((layer) => {
          const isSelected = layer.num === selectedNum;
          return (
            <button
              key={layer.num}
              type="button"
              onClick={() => setSelectedNum(layer.num)}
              className={`flex w-full items-center justify-between rounded-md border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                isSelected
                  ? 'border-primary bg-primary text-primary-foreground font-semibold'
                  : 'border-border bg-background text-foreground hover:bg-muted'
              }`}
            >
              <span>
                <span className="font-mono mr-2 opacity-80">L{layer.num}</span>
                {layer.name}
              </span>
              <span className="font-mono text-[10px] opacity-80">{layer.tcpip}</span>
            </button>
          );
        })}
      </div>

      <div className="md:col-span-7 flex flex-col justify-center rounded-lg border border-border bg-background p-5 space-y-4">
        <div>
          <div className="text-xs font-mono text-primary">
            Layer {active.num} · TCP/IP Equivalent: {active.tcpip}
          </div>
          <h4 className="mt-1 text-lg font-bold text-foreground">{active.name} Layer</h4>
        </div>

        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div>
            <dt className="text-muted-foreground">Protocol Data Unit (PDU)</dt>
            <dd className="mt-0.5 font-mono font-semibold text-foreground">{active.pdu}</dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Primary Device</dt>
            <dd className="mt-0.5 font-semibold text-foreground">{active.device}</dd>
          </div>
          <div className="sm:col-span-2">
            <dt className="text-muted-foreground">Key Protocols</dt>
            <dd className="mt-0.5 font-mono text-foreground">{active.protocols}</dd>
          </div>
        </dl>

        <div className="rounded-md border border-border bg-muted/40 p-3 text-xs text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Exam Focus: </strong>
          {active.tip}
        </div>
      </div>
    </div>
  );
}

/* ---------------- 6. PAPER 1 QUANT CALCULATOR ---------------- */
function QuantCalculatorLab() {
  const [mode, setMode] = useState<'ci' | 'speed' | 'profit'>('ci');
  const [a, setA] = useState(10000);
  const [b, setB] = useState(10);
  const [c, setC] = useState(2);

  const output = useMemo(() => {
    if (mode === 'ci') {
      const amount = a * Math.pow(1 + b / 100, c);
      const ci = amount - a;
      const si = (a * b * c) / 100;
      return {
        label: 'Compound Interest (CI)',
        primary: `₹${ci.toFixed(2)}`,
        detail: `Total Amount: ₹${amount.toFixed(2)} · Simple Interest: ₹${si.toFixed(2)} · CI − SI = ₹${(ci - si).toFixed(2)}`,
      };
    }
    if (mode === 'speed') {
      const avg = (2 * a * b) / (a + b || 1);
      return {
        label: 'Equal-Distance Average Speed',
        primary: `${avg.toFixed(2)} km/h`,
        detail: `Formula: 2xy / (x + y) = (2 × ${a} × ${b}) / (${a} + ${b})`,
      };
    }
    const diff = b - a;
    const pct = a > 0 ? (diff / a) * 100 : 0;
    return {
      label: diff >= 0 ? 'Profit Percentage' : 'Loss Percentage',
      primary: `${Math.abs(pct).toFixed(2)}%`,
      detail: `${diff >= 0 ? 'Profit' : 'Loss'} = ₹${Math.abs(diff).toFixed(2)} on Cost Price ₹${a}`,
    };
  }, [mode, a, b, c]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-muted p-1 w-fit">
        {(
          [
            { id: 'ci', label: 'Compound Interest', defaults: [10000, 10, 2] },
            { id: 'speed', label: 'Avg Speed', defaults: [40, 60, 0] },
            { id: 'profit', label: 'Profit / Loss', defaults: [500, 625, 0] },
          ] as const
        ).map((m) => (
          <button
            key={m.id}
            type="button"
            onClick={() => {
              setMode(m.id);
              setA(m.defaults[0]);
              setB(m.defaults[1]);
              setC(m.defaults[2]);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
              mode === m.id
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <label className="space-y-1 text-xs">
          <span className="text-muted-foreground">
            {mode === 'ci' ? 'Principal (₹)' : mode === 'speed' ? 'Speed x (km/h)' : 'Cost Price (₹)'}
          </span>
          <Input
            type="number"
            value={a}
            onChange={(e) => setA(Number(e.target.value) || 0)}
            className="font-mono tabular-nums"
          />
        </label>
        <label className="space-y-1 text-xs">
          <span className="text-muted-foreground">
            {mode === 'ci' ? 'Rate (% / yr)' : mode === 'speed' ? 'Speed y (km/h)' : 'Selling Price (₹)'}
          </span>
          <Input
            type="number"
            value={b}
            onChange={(e) => setB(Number(e.target.value) || 0)}
            className="font-mono tabular-nums"
          />
        </label>
        {mode === 'ci' && (
          <label className="space-y-1 text-xs">
            <span className="text-muted-foreground">Time (years)</span>
            <Input
              type="number"
              value={c}
              onChange={(e) => setC(Number(e.target.value) || 0)}
              className="font-mono tabular-nums"
            />
          </label>
        )}
      </div>

      <div className="rounded-lg border border-border bg-background p-4">
        <div className="text-xs text-muted-foreground">{output.label}</div>
        <div className="mt-1 font-mono text-2xl font-bold text-primary tabular-nums">
          {output.primary}
        </div>
        <div className="mt-1 text-xs font-mono text-muted-foreground">{output.detail}</div>
      </div>
    </div>
  );
}
