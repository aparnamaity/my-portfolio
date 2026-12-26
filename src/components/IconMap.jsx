import {
  Brain,
  Code2,
  Cpu,
  Database,
  Eye,
  Layers,
  Mail,
  MessageSquare,
  PenLine,
  Wrench,
} from 'lucide-react';

export function GithubIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

export function LinkedinIcon({ className = 'h-4 w-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function SocialIcon({ name, className = 'h-4 w-4' }) {
  if (name === 'github') return <GithubIcon className={className} />;
  if (name === 'linkedin') return <LinkedinIcon className={className} />;
  return <Mail className={className} strokeWidth={1.85} />;
}

export function CategoryIcon({ name, className = 'h-5 w-5' }) {
  const icons = {
    brain: Brain,
    code: Code2,
    cpu: Cpu,
    database: Database,
    eye: Eye,
    layers: Layers,
    message: MessageSquare,
    writing: PenLine,
    wrench: Wrench,
    email: Mail,
  };
  const Icon = icons[name] || Layers;
  return <Icon className={className} strokeWidth={1.75} />;
}

/**
 * Editorial AI/ML centerpiece SVG: a 4-layer neural network diagram with
 * subtle pulsing active synapses and a miniature training loss curve plot,
 * strictly rendered in the portfolio's cream, black, and purple palette.
 */
export function GeometricHeroGraphic() {
  const inputNodes = [76, 114, 152];
  const hidden1Nodes = [60, 96, 132, 168];
  const hidden2Nodes = [60, 96, 132, 168];
  const outputNodes = [96, 132];

  const colX = {
    in: 44,
    h1: 112,
    h2: 180,
    out: 248,
  };

  const activeEdges = new Set([
    '0-1', '1-2', '2-3',
    'h-1-1', 'h-2-1', 'h-2-2', 'h-3-2',
    'o-1-0', 'o-2-1', 'o-1-1',
  ]);

  return (
    <svg
      viewBox="0 0 292 292"
      className="h-full w-full"
      role="img"
      aria-label="Neural network architecture and training loss curve illustration"
      fill="none"
    >
      <rect width="292" height="292" fill="#F9F3E7" />

      {/* Subtle coordinate dot grid */}
      {[32, 64, 96, 128, 160, 192, 224, 256].map((x) =>
        [44, 76, 108, 140, 172].map((y) => (
          <circle
            key={`${x}-${y}`}
            cx={x}
            cy={y}
            r="1.15"
            fill="#292929"
            fillOpacity="0.14"
          />
        ))
      )}

      {/* Top metadata bar */}
      <line x1="18" y1="30" x2="274" y2="30" stroke="#292929" strokeOpacity="0.2" strokeWidth="1" />
      <text
        x="18"
        y="22"
        fill="#171717"
        fontSize="8"
        fontWeight="700"
        letterSpacing="1.6"
        fontFamily="Space Grotesk, sans-serif"
      >
        NET: 3→4→4→2
      </text>
      <text
        x="274"
        y="22"
        textAnchor="end"
        fill="#7A5DC9"
        fontSize="8"
        fontWeight="700"
        letterSpacing="1.6"
        fontFamily="Space Grotesk, sans-serif"
      >
        INFERENCE
      </text>

      {/* Layer labels */}
      {[
        { x: colX.in, t: 'X' },
        { x: colX.h1, t: 'H₁' },
        { x: colX.h2, t: 'H₂' },
        { x: colX.out, t: 'Ŷ' },
      ].map((lbl) => (
        <text
          key={lbl.t}
          x={lbl.x}
          y="194"
          textAnchor="middle"
          fill="#1f2937"
          fontSize="9"
          fontWeight="700"
          fontFamily="Space Grotesk, sans-serif"
        >
          {lbl.t}
        </text>
      ))}

      {/* Edges: Input -> Hidden 1 */}
      {inputNodes.map((y1, i) =>
        hidden1Nodes.map((y2, j) => {
          const isActive = activeEdges.has(`${i}-${j}`);
          return (
            <line
              key={`in-h1-${i}-${j}`}
              x1={colX.in}
              y1={y1}
              x2={colX.h1}
              y2={y2}
              stroke={isActive ? '#7A5DC9' : '#292929'}
              strokeOpacity={isActive ? 0.9 : 0.16}
              strokeWidth={isActive ? 1.8 : 1}
              className={isActive ? 'neural-pulse' : undefined}
            />
          );
        })
      )}

      {/* Edges: Hidden 1 -> Hidden 2 */}
      {hidden1Nodes.map((y1, i) =>
        hidden2Nodes.map((y2, j) => {
          const isActive = activeEdges.has(`h-${i}-${j}`);
          return (
            <line
              key={`h1-h2-${i}-${j}`}
              x1={colX.h1}
              y1={y1}
              x2={colX.h2}
              y2={y2}
              stroke={isActive ? '#7A5DC9' : '#292929'}
              strokeOpacity={isActive ? 0.92 : 0.16}
              strokeWidth={isActive ? 1.8 : 1}
              className={isActive ? 'neural-pulse-delay' : undefined}
            />
          );
        })
      )}

      {/* Edges: Hidden 2 -> Output */}
      {hidden2Nodes.map((y1, i) =>
        outputNodes.map((y2, j) => {
          const isActive = activeEdges.has(`o-${i}-${j}`);
          return (
            <line
              key={`h2-out-${i}-${j}`}
              x1={colX.h2}
              y1={y1}
              x2={colX.out}
              y2={y2}
              stroke={isActive ? '#7A5DC9' : '#292929'}
              strokeOpacity={isActive ? 0.95 : 0.2}
              strokeWidth={isActive ? 2 : 1}
              className={isActive ? 'neural-pulse' : undefined}
            />
          );
        })
      )}

      {/* Nodes */}
      {inputNodes.map((y, i) => (
        <g key={`in-${i}`}>
          <circle cx={colX.in} cy={y} r="9" fill="#FFFFFF" stroke="#171717" strokeWidth="2" />
          <circle cx={colX.in} cy={y} r="3" fill={i === 1 ? '#7A5DC9' : '#171717'} />
        </g>
      ))}
      {hidden1Nodes.map((y, i) => (
        <g key={`h1-${i}`}>
          <circle
            cx={colX.h1}
            cy={y}
            r="9"
            fill={i === 1 || i === 2 ? '#7A5DC9' : '#FFFFFF'}
            stroke="#171717"
            strokeWidth="2"
          />
          {(i === 1 || i === 2) && (
            <circle cx={colX.h1} cy={y} r="3" fill="#F9F3E7" className="neural-pulse" />
          )}
        </g>
      ))}
      {hidden2Nodes.map((y, i) => (
        <g key={`h2-${i}`}>
          <circle
            cx={colX.h2}
            cy={y}
            r="9"
            fill={i === 1 ? '#111111' : i === 2 ? '#7A5DC9' : '#FFFFFF'}
            stroke="#171717"
            strokeWidth="2"
          />
          {i === 2 && <circle cx={colX.h2} cy={y} r="3" fill="#F9F3E7" />}
        </g>
      ))}
      {outputNodes.map((y, i) => (
        <g key={`out-${i}`}>
          <circle
            cx={colX.out}
            cy={y}
            r="11"
            fill={i === 0 ? '#7A5DC9' : '#FFFFFF'}
            stroke="#111111"
            strokeWidth="2.2"
          />
          <circle
            cx={colX.out}
            cy={y}
            r="3.5"
            fill={i === 0 ? '#FFFFFF' : '#111111'}
            className={i === 0 ? 'neural-pulse-delay' : undefined}
          />
        </g>
      ))}

      {/* Miniature Loss Curve Card at bottom */}
      <rect x="18" y="210" width="256" height="66" fill="#FFFFFF" stroke="#292929" strokeWidth="1.5" />
      <line x1="34" y1="224" x2="34" y2="262" stroke="#171717" strokeWidth="1.4" />
      <line x1="34" y1="262" x2="256" y2="262" stroke="#171717" strokeWidth="1.4" />
      {/* faint grid */}
      <line x1="34" y1="242" x2="256" y2="242" stroke="#292929" strokeOpacity="0.14" strokeDasharray="3 3" />
      {/* Converging loss curve */}
      <path
        d="M 34 226 C 64 229, 86 248, 122 252 C 158 256, 198 258, 250 259"
        stroke="#7A5DC9"
        strokeWidth="2.4"
        fill="none"
      />
      {/* Area tint */}
      <path
        d="M 34 226 C 64 229, 86 248, 122 252 C 158 256, 198 258, 250 259 L 250 262 L 34 262 Z"
        fill="#7A5DC9"
        fillOpacity="0.12"
      />
      <circle cx="250" cy="259" r="3.5" fill="#111111" stroke="#F9F3E7" strokeWidth="1.2" />

      <text
        x="42"
        y="223"
        fill="#171717"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="1.4"
        fontFamily="Space Grotesk, sans-serif"
      >
        LOSS ↓
      </text>
      <text
        x="252"
        y="223"
        textAnchor="end"
        fill="#7A5DC9"
        fontSize="7.5"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="Space Grotesk, sans-serif"
      >
        CONVERGED
      </text>
      <text
        x="145"
        y="272"
        textAnchor="middle"
        fill="#1f2937"
        fontSize="6.5"
        fontWeight="700"
        letterSpacing="1.6"
        fontFamily="Space Grotesk, sans-serif"
      >
        EPOCHS
      </text>
    </svg>
  );
}
