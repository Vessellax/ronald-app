"use client";

interface SparklineProps {
  data: number[];
  color?: string;
  height?: number;
  filled?: boolean;
}

export function Sparkline({ data, color = "#F5A623", height = 44, filled = true }: SparklineProps) {
  if (!data || data.length === 0) return null;

  const w = 200;
  const h = height;
  const padding = 2;

  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;

  const points = data.map((v, i) => {
    const x = padding + (i / (data.length - 1)) * (w - padding * 2);
    const y = h - padding - ((v - min) / range) * (h - padding * 2);
    return `${x},${y}`;
  });

  const pathD = `M ${points.join(" L ")}`;
  const fillD = `${pathD} L ${w - padding},${h} L ${padding},${h} Z`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      style={{ width: "100%", height, display: "block" }}
    >
      {filled && (
        <path
          d={fillD}
          fill={color}
          opacity={0.12}
        />
      )}
      <path
        d={pathD}
        fill="none"
        stroke={color}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
