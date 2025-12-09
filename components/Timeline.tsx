"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  TooltipProps,
} from "recharts";

interface GameInfo {
  title: string;
  monthlyHours?: number[];
}

interface TimelineCardProps {
  games: GameInfo[];
}

type TimelineRow = {
  month: string;
  [key: string]: number | string;
};

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

// Fixed color palette
const colorPalette: Record<string, string> = {};

const fixedColors = [
  "#4F46E5",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
  "#F97316",
  "#22C55E",
];

function getColor(title: string, index: number): string {
  if (!colorPalette[title]) {
    colorPalette[title] = fixedColors[index % fixedColors.length];
  }
  return colorPalette[title];
}

function buildPercentageTimeline(games: GameInfo[]): TimelineRow[] {
  const rows: TimelineRow[] = [];

  const totalYearHours = games.reduce((sum: number, g: GameInfo) => {
    if (!g.monthlyHours) return sum;
    return sum + g.monthlyHours.reduce((s: number, h: number) => s + h, 0);
  }, 0);

  if (totalYearHours === 0) {
    for (let i = 0; i < 12; i++) {
      rows.push({ month: monthNames[i] });
    }
    return rows;
  }

  for (let i = 0; i < 12; i++) {
    const row: TimelineRow = { month: monthNames[i] };

    const monthData: { title: string; hours: number }[] = [];

    games.forEach((g: GameInfo) => {
      if (!g.monthlyHours) return;
      const hours = g.monthlyHours[i] ?? 0;
      if (hours > 0) {
        monthData.push({ title: g.title, hours });
      }
    });

    if (monthData.length === 0) {
      rows.push(row);
      continue;
    }

    const withPercentage = monthData.map((g) => ({
      ...g,
      percent: (g.hours / totalYearHours) * 100,
    }));

    const threshold = 1;
    const big = withPercentage.filter((g) => g.percent >= threshold);
    const small = withPercentage.filter((g) => g.percent < threshold);

    const othersPercent = small.reduce((sum: number, g) => sum + g.percent, 0);

    big.forEach((g) => {
      row[g.title] = Number(g.percent.toFixed(2));
    });

    if (othersPercent > 0) {
      row["Others"] = Number(othersPercent.toFixed(2));
    }

    rows.push(row);
  }

  return rows;
}

interface FixedTooltipProps extends TooltipProps<number, string> {
  active?: boolean;
  label?: string | number;
  payload?: {
    value: number;
    dataKey: string;
    color?: string;
  }[];
}

// ================= CUSTOM TOOLTIP =================
// Fully typed Tooltip component
const CustomTooltip = ({ active, payload, label }: FixedTooltipProps) => {
  if (!active || !payload || payload.length === 0) return null;

  const totalPercent = payload.reduce((sum: number, item) => {
    const v = item?.value ?? 0;
    return sum + v;
  }, 0);

  return (
    <div
      style={{
        background: "#1f2937",
        border: "1px solid #374151",
        padding: "10px",
        borderRadius: "6px",
        color: "white",
        minWidth: "200px",
      }}
    >
      <div style={{ marginBottom: "8px", fontSize: "14px" }}>
        <strong>{totalPercent.toFixed(2)}%</strong> of this year's playtime is
        in <strong>{label}</strong>.
      </div>

      {payload.map((entry) => {
        const value = entry.value ?? 0;
        const isZero = value === 0;

        return (
          <div
            key={entry.dataKey}
            style={{
              display: "flex",
              justifyContent: "space-between",
              opacity: isZero ? 0.35 : 1,
              color: isZero ? "#9CA3AF" : entry.color,
              marginBottom: "3px",
              fontSize: "13px",
            }}
          >
            <span>{entry.dataKey}</span>
            <span>{value.toFixed(2)}%</span>
          </div>
        );
      })}
    </div>
  );
};

export default function TimelineCard({ games }: TimelineCardProps) {
  const data = buildPercentageTimeline(games);

  const maxMonthPercent = Math.max(
    ...data.map((row: TimelineRow) =>
      Object.keys(row)
        .filter((k) => k !== "month")
        .reduce((sum: number, key: string) => {
          const v = row[key];
          return sum + (typeof v === "number" ? v : 0);
        }, 0)
    )
  );

  const allKeys = new Set<string>();

  data.forEach((row: TimelineRow) => {
    Object.keys(row).forEach((key) => {
      if (key !== "month") {
        allKeys.add(key);
      }
    });
  });

  const categories = Array.from(allKeys);

  return (
    <div className="p-6 bg-gray-900 rounded-xl border border-gray-700">
      <h2 className="text-lg font-bold mb-4">Yearly Gaming Timeline (%)</h2>

      <div className="w-full h-80">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="month" stroke="#ccc" />
            <YAxis
              stroke="#ccc"
              domain={[0, Math.ceil(maxMonthPercent)]}
              tickFormatter={(v) => `${v}%`}
            />

            <Tooltip content={<CustomTooltip />} />

            {categories.map((title, idx) => (
              <Bar
                key={title}
                dataKey={title}
                stackId="percent"
                fill={title === "Others" ? "#6B7280" : getColor(title, idx)}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
