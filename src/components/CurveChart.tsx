"use client";

import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  TooltipProps,
  XAxis,
  YAxis,
} from "recharts";
import { CareerEntry, CurveMode } from "@/types";

type ChartPoint = {
  id: string;
  period: string;
  title: string;
  value: number | null;
};

function buildChartData(entries: CareerEntry[], mode: CurveMode): ChartPoint[] {
  return entries.map((entry) => ({
    id: entry.id,
    period: entry.period,
    title: entry.title,
    value:
      mode === "motivation"
        ? entry.motivationScore
        : entry.growthScore ?? null,
  }));
}

function ChartTooltip({ active, payload }: TooltipProps<number, string>) {
  if (!active || !payload || payload.length === 0) return null;
  const point = payload[0].payload as ChartPoint;
  if (point.value === null || point.value === undefined) return null;
  return (
    <div className="chart-tooltip">
      <div className="tooltip-title">{point.title}</div>
      <div className="tooltip-meta">
        {point.period} ・ スコア {point.value}
      </div>
    </div>
  );
}

export function CurveChart({
  entries,
  mode,
  selectedId,
  onSelectEntry,
}: {
  entries: CareerEntry[];
  mode: CurveMode;
  selectedId: string | null;
  onSelectEntry: (id: string) => void;
}) {
  const data = buildChartData(entries, mode);
  const color = mode === "motivation" ? "#5b5bd6" : "#3f9a6b";

  if (data.length === 0) {
    return <div className="empty-state">まだ出来事が登録されていません。</div>;
  }

  return (
    <div style={{ width: "100%", height: 340 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 24, right: 24, bottom: 8, left: -12 }}>
          <CartesianGrid stroke="#eeeeec" vertical={false} />
          <XAxis
            dataKey="period"
            tick={{ fontSize: 11, fill: "#9a9a96" }}
            tickLine={false}
            axisLine={{ stroke: "#e5e5e3" }}
            interval="preserveStartEnd"
            minTickGap={16}
          />
          <YAxis
            domain={[0, 10]}
            tick={{ fontSize: 11, fill: "#9a9a96" }}
            tickLine={false}
            axisLine={{ stroke: "#e5e5e3" }}
            width={28}
          />
          <Tooltip content={<ChartTooltip />} />
          <Line
            type="monotone"
            dataKey="value"
            stroke={color}
            strokeWidth={2}
            connectNulls={false}
            dot={(dotProps) => (
              <ChartDot
                {...dotProps}
                color={color}
                isSelected={dotProps.payload?.id === selectedId}
                onSelectEntry={onSelectEntry}
              />
            )}
            activeDot={{ r: 6 }}
            isAnimationActive={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

function ChartDot(props: {
  cx?: number;
  cy?: number;
  payload?: ChartPoint;
  color: string;
  isSelected: boolean;
  onSelectEntry: (id: string) => void;
}) {
  const { cx, cy, payload, color, isSelected, onSelectEntry } = props;
  if (cx === undefined || cy === undefined || !payload || payload.value === null) {
    return <g />;
  }

  return (
    <g
      style={{ cursor: "pointer" }}
      onClick={() => onSelectEntry(payload.id)}
      role="button"
      aria-label={payload.title}
    >
      <text
        x={cx}
        y={cy - 12}
        textAnchor="middle"
        fontSize={10.5}
        fill="#6b6b68"
      >
        {payload.title.length > 12 ? `${payload.title.slice(0, 12)}…` : payload.title}
      </text>
      <circle
        cx={cx}
        cy={cy}
        r={isSelected ? 6 : 4}
        fill={isSelected ? color : "#fff"}
        stroke={color}
        strokeWidth={2}
      />
    </g>
  );
}
