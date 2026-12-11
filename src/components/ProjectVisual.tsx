import type { Project } from '../data/types';

/**
 * Custom technical illustrations (not screenshots). Each one depicts the
 * real data flow of its project, using shapes rather than fake UI.
 */

const C = {
  line: 'rgba(255,255,255,0.10)',
  lineStrong: 'rgba(255,255,255,0.22)',
  text: 'rgba(232,234,238,0.55)',
  accent: '#8cb4ff',
  violet: '#a99bff',
  cyan: '#7fd8e6',
  ok: '#7ee2b8',
  warn: '#f2c77a',
  alert: '#f59a8c',
};

const mono = { fontFamily: 'Geist Mono Variable, ui-monospace, monospace', fontSize: 9, letterSpacing: '0.08em' };

function Arrow({ x1, x2, y }: { x1: number; x2: number; y: number }) {
  return (
    <g stroke={C.lineStrong} strokeWidth="1" fill="none">
      <line x1={x1} y1={y} x2={x2 - 4} y2={y} strokeDasharray="2 3" />
      <path d={`M${x2 - 6} ${y - 3} L${x2} ${y} L${x2 - 6} ${y + 3}`} />
    </g>
  );
}

function ChurnVisual() {
  // tabular data → network → probability
  const rows = [0, 1, 2, 3, 4, 5];
  const layers = [
    { x: 196, n: 5 },
    { x: 236, n: 4 },
    { x: 276, n: 3 },
  ];
  const nodeY = (n: number, i: number) => 120 + (i - (n - 1) / 2) * 24;
  return (
    <>
      {/* table */}
      <g transform="translate(38 66)">
        {rows.map((r) => (
          <g key={r} transform={`translate(0 ${r * 18})`}>
            {[0, 1, 2, 3].map((c) => (
              <rect
                key={c}
                x={c * 24}
                y={0}
                width={20}
                height={12}
                rx={3}
                fill={r === 0 ? 'rgba(140,180,255,0.22)' : 'rgba(255,255,255,0.05)'}
                stroke={C.line}
              />
            ))}
          </g>
        ))}
        <text x={0} y={128} fill={C.text} style={mono}>
          FEATURES
        </text>
      </g>
      <Arrow x1={140} x2={178} y={120} />
      {/* network */}
      <g>
        {layers
          .slice(0, -1)
          .map((l, li) =>
            Array.from({ length: l.n }).flatMap((_, i) =>
              Array.from({ length: layers[li + 1].n }).map((__, j) => (
                <line
                  key={`${li}-${i}-${j}`}
                  x1={l.x}
                  y1={nodeY(l.n, i)}
                  x2={layers[li + 1].x}
                  y2={nodeY(layers[li + 1].n, j)}
                  stroke="rgba(140,180,255,0.16)"
                />
              )),
            ),
          )}
        {layers[2] &&
          Array.from({ length: layers[2].n }).map((_, i) => (
            <line key={`o${i}`} x1={276} y1={nodeY(3, i)} x2={306} y2={120} stroke="rgba(169,155,255,0.22)" />
          ))}
        {layers.map((l) =>
          Array.from({ length: l.n }).map((_, i) => (
            <circle key={`${l.x}-${i}`} cx={l.x} cy={nodeY(l.n, i)} r={5} fill="#121418" stroke={C.accent} strokeOpacity={0.75} />
          )),
        )}
        <circle cx={306} cy={120} r={6} fill="#121418" stroke={C.violet} />
        <text x={196} y={194} fill={C.text} style={mono}>
          ANN
        </text>
      </g>
      <Arrow x1={316} x2={336} y={120} />
      {/* probability gauge */}
      <g transform="translate(342 70)">
        <rect x={0} y={0} width={22} height={100} rx={11} fill="rgba(255,255,255,0.04)" stroke={C.line} />
        <rect x={3} y={34} width={16} height={63} rx={8} fill="url(#churnGrad)" />
        <text x={-4} y={124} fill={C.text} style={mono}>
          P(CHURN)
        </text>
      </g>
      <defs>
        <linearGradient id="churnGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.violet} />
          <stop offset="1" stopColor={C.accent} stopOpacity={0.4} />
        </linearGradient>
      </defs>
    </>
  );
}

function SpamVisual() {
  const bars = [14, 4, 26, 0, 9, 0, 32, 6, 0, 18, 3, 0, 22, 8];
  return (
    <>
      {/* messages */}
      <g transform="translate(30 62)">
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${i % 2 ? 10 : 0} ${i * 40})`}>
            <rect width={84} height={28} rx={10} fill="rgba(255,255,255,0.04)" stroke={C.line} />
            <rect x={10} y={9} width={48 - i * 8} height={3} rx={1.5} fill="rgba(255,255,255,0.22)" />
            <rect x={10} y={16} width={62 - i * 10} height={3} rx={1.5} fill="rgba(255,255,255,0.12)" />
          </g>
        ))}
        <text x={0} y={136} fill={C.text} style={mono}>
          SMS
        </text>
      </g>
      <Arrow x1={128} x2={150} y={120} />
      {/* tokens */}
      <g transform="translate(156 76)">
        {['win', 'free', 'call', 'prize'].map((t, i) => (
          <g key={t} transform={`translate(${(i % 2) * 2} ${i * 22})`}>
            <rect width={46} height={16} rx={8} fill="rgba(127,216,230,0.08)" stroke="rgba(127,216,230,0.35)" />
            <text x={23} y={11} textAnchor="middle" fill={C.cyan} style={{ ...mono, fontSize: 8.5 }}>
              {t}
            </text>
          </g>
        ))}
        <text x={0} y={120} fill={C.text} style={mono}>
          TOKENS
        </text>
      </g>
      <Arrow x1={210} x2={232} y={120} />
      {/* tf-idf bars */}
      <g transform="translate(238 70)">
        <line x1={0} y1={90} x2={bars.length * 6} y2={90} stroke={C.line} />
        {bars.map((h, i) => (
          <rect
            key={i}
            x={i * 6}
            y={90 - h * 2}
            width={3.5}
            height={Math.max(h * 2, 1)}
            rx={1}
            fill={h ? C.accent : C.line}
            fillOpacity={h ? 0.55 : 1}
          />
        ))}
        <text x={0} y={106} fill={C.text} style={mono}>
          TF-IDF
        </text>
      </g>
      <Arrow x1={330} x2={346} y={120} />
      {/* outcome */}
      <g transform="translate(350 92)">
        <rect width={40} height={22} rx={11} fill="rgba(245,154,140,0.1)" stroke="rgba(245,154,140,0.5)" />
        <text x={20} y={14.5} textAnchor="middle" fill={C.alert} style={{ ...mono, fontSize: 8.5 }}>
          SPAM
        </text>
        <rect y={34} width={40} height={22} rx={11} fill="rgba(126,226,184,0.08)" stroke="rgba(126,226,184,0.4)" />
        <text x={20} y={48.5} textAnchor="middle" fill={C.ok} style={{ ...mono, fontSize: 8.5 }}>
          HAM
        </text>
      </g>
    </>
  );
}

function TriageVisual() {
  // deterministic pseudo-vibration waveform with a burst
  const pts: string[] = [];
  for (let i = 0; i <= 200; i++) {
    const x = 30 + i * 1.7;
    const burst = i > 120 && i < 165 ? 2.6 : 1;
    const y = 100 + Math.sin(i * 0.55) * 9 * burst * (0.6 + 0.4 * Math.sin(i * 0.13)) + Math.sin(i * 1.9) * 3 * burst;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  const statuses = [
    { label: 'NORMAL', color: C.ok, x: 30 },
    { label: 'OBSERVE', color: C.warn, x: 140 },
    { label: 'INSPECT', color: C.alert, x: 258 },
  ];
  return (
    <>
      {/* baseline band */}
      <rect x={30} y={88} width={340} height={24} fill="rgba(140,180,255,0.05)" />
      <line x1={30} y1={88} x2={370} y2={88} stroke="rgba(140,180,255,0.25)" strokeDasharray="3 4" />
      <line x1={30} y1={112} x2={370} y2={112} stroke="rgba(140,180,255,0.25)" strokeDasharray="3 4" />
      <text x={370} y={56} textAnchor="end" fill={C.text} style={mono}>
        BASELINE RMS
      </text>
      <polyline points={pts.join(' ')} fill="none" stroke="url(#waveGrad)" strokeWidth={1.3} strokeLinejoin="round" />
      <text x={30} y={56} fill={C.text} style={mono}>
        RMS · P2P · KURTOSIS · CREST
      </text>
      {statuses.map((s) => (
        <g key={s.label} transform={`translate(${s.x} 160)`}>
          <rect width={102} height={26} rx={13} fill="rgba(255,255,255,0.03)" stroke={C.line} />
          <circle cx={15} cy={13} r={3.5} fill={s.color} />
          <text x={27} y={16.5} fill={s.color} style={{ ...mono, fontSize: 9.5 }}>
            {s.label}
          </text>
        </g>
      ))}
      <defs>
        <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.accent} stopOpacity={0.5} />
          <stop offset="0.55" stopColor={C.accent} />
          <stop offset="0.75" stopColor={C.alert} />
          <stop offset="1" stopColor={C.accent} stopOpacity={0.6} />
        </linearGradient>
      </defs>
    </>
  );
}

export function ProjectVisual({ visual, className = '' }: { visual: Project['visual']; className?: string }) {
  const titles = {
    churn: 'Illustration: customer features flow through a neural network to a churn probability',
    spam: 'Illustration: SMS text is tokenized, vectorized with TF-IDF and classified as spam or ham',
    triage: 'Illustration: a vibration signal compared with a baseline band and mapped to NORMAL, OBSERVE or INSPECT',
  } as const;
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className="bg-grid absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,#000_30%,transparent_80%)]"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_45%,rgba(140,180,255,0.09),transparent_70%)]"
        aria-hidden="true"
      />
      <svg viewBox="0 0 400 240" role="img" aria-label={titles[visual]} className="relative h-full w-full">
        {visual === 'churn' && <ChurnVisual />}
        {visual === 'spam' && <SpamVisual />}
        {visual === 'triage' && <TriageVisual />}
      </svg>
    </div>
  );
}
