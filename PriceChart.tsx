import { useState } from 'react';
import { formatRM } from '../data/tradoraData';

interface PriceChartProps {
  data: number[];
  symbol: string;
  positive: boolean;
}

export function PriceChart({ data, symbol, positive }: PriceChartProps) {
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

  if (data.length < 2) {
    return (
      <div className="tradora-glass flex h-48 items-center justify-center rounded-xl text-sm text-[#d8d4e2]">
        No chart series available.
      </div>
    );
  }

  const width = 560;
  const height = 190;
  const padX = 16;
  const padY = 18;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 0.01;

  const points = data.map((val, idx) => {
    const x = padX + (idx / (data.length - 1)) * (width - padX * 2);
    const y = height - padY - ((val - min) / range) * (height - padY * 2);
    return { x, y, val };
  });

  const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const areaPath = [
    `M ${points[0].x.toFixed(1)} ${(height - padY).toFixed(1)}`,
    ...points.map((p) => `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`),
    `L ${points[points.length - 1].x.toFixed(1)} ${(height - padY).toFixed(1)}`,
    'Z',
  ].join(' ');

  // Keep green and red for gains and losses
  const strokeColor = positive ? '#34d399' : '#f87171';
  const activePoint = hoverIndex !== null ? points[hoverIndex] : points[points.length - 1];

  return (
    <div className="tradora-glass rounded-xl p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="text-xs text-[#d8d4e2]">
          <span>{symbol} 14-Session Educational Price Path</span>
        </div>
        <div className="font-mono text-xs text-[#c485ff] tabular-nums">
          {hoverIndex !== null ? `Session ${hoverIndex + 1}: ` : 'Latest: '}
          <span className="font-semibold text-[#f7f7f8]">{formatRM(activePoint.val)}</span>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-44 w-full overflow-visible"
        role="img"
        aria-label={`${symbol} simulated price trend chart`}
        onMouseLeave={() => setHoverIndex(null)}
      >
        <defs>
          <linearGradient id={`grad-${symbol}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.28" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.01" />
          </linearGradient>
        </defs>

        <line
          x1={padX}
          y1={padY}
          x2={width - padX}
          y2={padY}
          stroke="rgba(147,18,255,0.16)"
          strokeDasharray="3 4"
        />
        <line
          x1={padX}
          y1={height / 2}
          x2={width - padX}
          y2={height / 2}
          stroke="rgba(147,18,255,0.16)"
          strokeDasharray="3 4"
        />
        <line
          x1={padX}
          y1={height - padY}
          x2={width - padX}
          y2={height - padY}
          stroke="rgba(147,18,255,0.16)"
        />

        <path
          key={`area-${symbol}-${data[data.length - 1]}`}
          d={areaPath}
          fill={`url(#grad-${symbol})`}
          className="tradora-chart-area"
        />
        <polyline
          key={`line-${symbol}-${data[data.length - 1]}`}
          fill="none"
          stroke={strokeColor}
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          points={polyline}
          className="tradora-chart-line"
        />

        {points.map((p, idx) => {
          const isSelected = hoverIndex === idx || (hoverIndex === null && idx === points.length - 1);
          return (
            <g key={idx}>
              <circle
                cx={p.x}
                cy={p.y}
                r={isSelected ? 4.5 : 2}
                fill={isSelected ? '#f7f7f8' : strokeColor}
                stroke={strokeColor}
                strokeWidth={isSelected ? 2 : 0}
                className="transition-all duration-150"
              />
              <rect
                x={p.x - (width - padX * 2) / (data.length * 2)}
                y={0}
                width={(width - padX * 2) / data.length}
                height={height}
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() => setHoverIndex(idx)}
              />
            </g>
          );
        })}
      </svg>

      <div className="mt-2 flex items-center justify-between font-mono text-xs text-[#d8d4e2] tabular-nums">
        <span>Low: {formatRM(min)}</span>
        <span>High: {formatRM(max)}</span>
      </div>
    </div>
  );
}
