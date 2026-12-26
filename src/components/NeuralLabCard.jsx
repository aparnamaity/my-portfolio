import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';

const MAX_EPOCHS = 100;

/**
 * Interactive AI/ML Neural Network & Training Curve centerpiece card.
 * Shows live traveling signals through a 3→4→4→2 network, ticking epoch/loss/accuracy,
 * and a clickable RETRAIN control — strictly in the portfolio palette.
 */
export default function NeuralLabCard() {
  const prefersReducedMotion = useReducedMotion();
  const [epoch, setEpoch] = useState(prefersReducedMotion ? MAX_EPOCHS : 0);

  useEffect(() => {
    if (prefersReducedMotion || epoch >= MAX_EPOCHS) return undefined;
    const timer = window.setTimeout(() => {
      setEpoch((prev) => Math.min(MAX_EPOCHS, prev + 2));
    }, 55);
    return () => window.clearTimeout(timer);
  }, [epoch, prefersReducedMotion]);

  const progress = epoch / MAX_EPOCHS;
  // Smooth exponential decay from 0.94 -> 0.08
  const loss = (0.08 + 0.86 * Math.exp(-3.4 * progress)).toFixed(2);
  // Smooth sigmoid-like accuracy climb from 54% -> 96%
  const acc = Math.round(54 + 42 * (1 - Math.exp(-3.6 * progress)));
  const converged = epoch >= MAX_EPOCHS;

  const inputNodes = [76, 114, 152];
  const hidden1Nodes = [60, 96, 132, 168];
  const hidden2Nodes = [60, 96, 132, 168];
  const outputNodes = [96, 132];
  const colX = { in: 44, h1: 112, h2: 180, out: 248 };

  const activePaths = [
    { d: `M ${colX.in} ${inputNodes[0]} L ${colX.h1} ${hidden1Nodes[1]} L ${colX.h2} ${hidden2Nodes[1]} L ${colX.out} ${outputNodes[0]}`, dur: '2.6s', delay: '0s' },
    { d: `M ${colX.in} ${inputNodes[1]} L ${colX.h1} ${hidden1Nodes[2]} L ${colX.h2} ${hidden2Nodes[2]} L ${colX.out} ${outputNodes[0]}`, dur: '2.2s', delay: '0.6s' },
    { d: `M ${colX.in} ${inputNodes[2]} L ${colX.h1} ${hidden1Nodes[3]} L ${colX.h2} ${hidden2Nodes[2]} L ${colX.out} ${outputNodes[1]}`, dur: '2.9s', delay: '1.1s' },
  ];

  // Generate dynamic loss curve polyline points up to current progress
  const steps = Math.max(2, Math.round(progress * 26));
  const curvePoints = Array.from({ length: steps }, (_, i) => {
    const t = i / 25;
    const x = 34 + t * 216;
    const y = 259 - 33 * Math.exp(-3.4 * t);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  }).join(' ');

  const endX = (34 + progress * 216).toFixed(1);
  const endY = (259 - 33 * Math.exp(-3.4 * progress)).toFixed(1);

  return (
    <div className="shadow-hard-black-lg group relative w-full max-w-[320px] border-[1.5px] border-[#292929] bg-[#FFFFFF] transition-transform duration-300 ease-out hover:rotate-0 sm:max-w-[355px]">
      <div className="relative aspect-square overflow-hidden border-b-[1.5px] border-[#292929] bg-[#F9F3E7]">
        <svg
          viewBox="0 0 292 292"
          className="h-full w-full"
          role="img"
          aria-label="Live interactive neural network training visualization"
          fill="none"
        >
          <rect width="292" height="292" fill="#F9F3E7" />

          {/* Top metric strip */}
          <line x1="18" y1="30" x2="274" y2="30" stroke="#292929" strokeOpacity="0.2" strokeWidth="1" />
          <text
            x="18"
            y="22"
            fill="#171717"
            fontSize="8.2"
            fontWeight="700"
            letterSpacing="1.2"
            fontFamily="Space Grotesk, sans-serif"
          >
            EP {String(epoch).padStart(3, '0')} · LOSS {loss}
          </text>
          <text
            x="274"
            y="22"
            textAnchor="end"
            fill="#7A5DC9"
            fontSize="8.2"
            fontWeight="700"
            letterSpacing="1.2"
            fontFamily="Space Grotesk, sans-serif"
          >
            ACC {acc}%
          </text>

          {/* Subtle background matrix dots */}
          {[32, 68, 104, 140, 176, 212, 248].map((x) =>
            [48, 86, 124, 162].map((y) => (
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

          {/* Base connections */}
          {inputNodes.map((y1, i) =>
            hidden1Nodes.map((y2, j) => (
              <line
                key={`i-${i}-${j}`}
                x1={colX.in}
                y1={y1}
                x2={colX.h1}
                y2={y2}
                stroke="#292929"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
            ))
          )}
          {hidden1Nodes.map((y1, i) =>
            hidden2Nodes.map((y2, j) => (
              <line
                key={`h-${i}-${j}`}
                x1={colX.h1}
                y1={y1}
                x2={colX.h2}
                y2={y2}
                stroke="#292929"
                strokeOpacity="0.16"
                strokeWidth="1"
              />
            ))
          )}
          {hidden2Nodes.map((y1, i) =>
            outputNodes.map((y2, j) => (
              <line
                key={`o-${i}-${j}`}
                x1={colX.h2}
                y1={y1}
                x2={colX.out}
                y2={y2}
                stroke="#292929"
                strokeOpacity="0.18"
                strokeWidth="1"
              />
            ))
          )}

          {/* Highlighted active synapse paths */}
          {activePaths.map((p, idx) => (
            <path
              key={idx}
              id={`signal-path-${idx}`}
              d={p.d}
              stroke="#7A5DC9"
              strokeWidth="1.9"
              strokeOpacity="0.82"
              fill="none"
            />
          ))}

          {/* Live animated traveling signal packets */}
          {!prefersReducedMotion &&
            activePaths.map((p, idx) => (
              <circle key={`pkt-${idx}`} r="3.4" fill="#7A5DC9" stroke="#FFFFFF" strokeWidth="1">
                <animateMotion
                  dur={p.dur}
                  begin={p.delay}
                  repeatCount="indefinite"
                  path={p.d}
                />
              </circle>
            ))}

          {/* Layer Nodes */}
          {inputNodes.map((y, i) => (
            <g key={`in-${i}`}>
              <circle cx={colX.in} cy={y} r="9" fill="#FFFFFF" stroke="#171717" strokeWidth="2" />
              <circle cx={colX.in} cy={y} r="2.8" fill={i === 1 ? '#7A5DC9' : '#171717'} />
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
              {(i === 1 || i === 2) && <circle cx={colX.h1} cy={y} r="2.8" fill="#F9F3E7" />}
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
              {i === 2 && <circle cx={colX.h2} cy={y} r="2.8" fill="#F9F3E7" />}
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
              <circle cx={colX.out} cy={y} r="3.4" fill={i === 0 ? '#FFFFFF' : '#111111'} />
            </g>
          ))}

          {/* Layer axis labels */}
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

          {/* Live training loss curve box */}
          <rect x="18" y="210" width="256" height="66" fill="#FFFFFF" stroke="#292929" strokeWidth="1.5" />
          <line x1="34" y1="224" x2="34" y2="262" stroke="#171717" strokeWidth="1.4" />
          <line x1="34" y1="262" x2="256" y2="262" stroke="#171717" strokeWidth="1.4" />
          <line x1="34" y1="242" x2="256" y2="242" stroke="#292929" strokeOpacity="0.14" strokeDasharray="3 3" />

          {curvePoints && (
            <polyline
              points={curvePoints}
              stroke="#7A5DC9"
              strokeWidth="2.4"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          )}
          <circle cx={endX} cy={endY} r="3.6" fill="#111111" stroke="#F9F3E7" strokeWidth="1.2" />

          <text
            x="42"
            y="223"
            fill="#171717"
            fontSize="7.6"
            fontWeight="700"
            letterSpacing="1.2"
            fontFamily="Space Grotesk, sans-serif"
          >
            LOSS ↓
          </text>
          <text
            x="252"
            y="223"
            textAnchor="end"
            fill={converged ? '#7A5DC9' : '#1f2937'}
            fontSize="7.6"
            fontWeight="700"
            letterSpacing="1.2"
            fontFamily="Space Grotesk, sans-serif"
          >
            {converged ? 'CONVERGED' : 'TRAINING...'}
          </text>
          <text
            x="145"
            y="272"
            textAnchor="middle"
            fill="#1f2937"
            fontSize="6.8"
            fontWeight="700"
            letterSpacing="1.6"
            fontFamily="Space Grotesk, sans-serif"
          >
            EPOCHS (0–100)
          </text>
        </svg>
      </div>

      {/* Card footer bar with interactive RETRAIN button */}
      <div className="flex items-center justify-between bg-[#FFFFFF] px-4 py-3">
        <span className="font-display text-[10px] font-bold uppercase tracking-[0.18em] text-[#171717]">
          AI &middot; ML &middot; NEURAL LAB
        </span>
        <button
          type="button"
          onClick={() => setEpoch(0)}
          className="inline-flex cursor-pointer items-center gap-1.5 border border-[#292929] bg-[#F9F3E7] px-2.5 py-1 font-display text-[9px] font-bold uppercase tracking-[0.16em] text-[#171717] transition-colors hover:border-[#7A5DC9] hover:bg-[#7A5DC9] hover:text-white"
          title="Restart training simulation"
        >
          <RotateCcw className="h-3 w-3" strokeWidth={2.2} />
          RETRAIN
        </button>
      </div>
    </div>
  );
}
