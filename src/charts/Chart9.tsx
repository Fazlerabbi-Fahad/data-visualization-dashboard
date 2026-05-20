import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
  Area,
  AreaChart,
} from "recharts";
import { ChartCard, TogglePill, ControlSelect } from "../components/ChartCard";

// ── Types ──────────────────────────────────────────────────────────────────
interface YearStats {
  median: number;
  mean: number;
  max: number;
  min: number;
  count: number;
}

interface Chart9LinesDim {
  label: string;
  order: string[];
  series: Record<string, Record<string, YearStats | null>>;
}

interface Chart9LinesData {
  gdp_class: Chart9LinesDim;
  development_status: Chart9LinesDim;
  energy_import_class: Chart9LinesDim;
  oil_import_class: Chart9LinesDim;
}

interface Props {
  data: Chart9LinesData;
}

const YEARS = Array.from({ length: 15 }, (_, i) => String(2010 + i));

// ── Color palettes per dimension ───────────────────────────────────────────
const DIM_COLORS: Record<string, Record<string, string>> = {
  gdp_class: {
    "High income": "#00C8FF",
    "Upper-middle income": "#FFB800",
    "Lower-middle income": "#FF2D7A",
  },
  development_status: {
    Developed: "#00C8FF",
    Developing: "#FFB800",
  },
  energy_import_class: {
    "Net Exporter": "#00FF88",
    "Low dependency": "#00FFDD",
    "Moderate dependency": "#FFB800",
    "High dependency": "#FF4466",
  },
  oil_import_class: {
    "Net Exporter": "#00FF88",
    "Low dependency": "#4A9EFF",
    "Moderate dependency": "#FFB800",
    "High dependency": "#FF2D7A",
  },
};

const DIM_KEYS = [
  "gdp_class",
  "development_status",
  "energy_import_class",
  "oil_import_class",
] as const;

type DimKey = (typeof DIM_KEYS)[number];

// ── Custom Tooltip ─────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label, metric }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div
      style={{
        background: "var(--bg2)",
        border: "1px solid var(--border2)",
        borderRadius: 10,
        padding: "10px 14px",
        boxShadow: "0 8px 32px rgba(0,0,0,.4)",
        fontFamily: "var(--font-b)",
        fontSize: "0.8rem",
        minWidth: 160,
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-d)",
          fontWeight: 700,
          marginBottom: 6,
          color: "var(--text)",
        }}
      >
        {label}
      </div>
      {[...payload]
        .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))
        .map((p: any) => (
          <div
            key={p.name}
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: 16,
              marginBottom: 3,
            }}
          >
            <span style={{ color: p.color }}>{p.name}</span>
            <span style={{ color: "var(--text)", fontWeight: 700 }}>
              {p.value?.toFixed(1)}%
            </span>
          </div>
        ))}
      <div
        style={{
          marginTop: 6,
          paddingTop: 6,
          borderTop: "1px solid var(--border)",
          fontSize: "0.7rem",
          color: "var(--text3)",
        }}
      >
        Showing{" "}
        {metric === "median"
          ? "median"
          : metric === "mean"
            ? "mean"
            : "maximum"}{" "}
        EV share
      </div>
    </div>
  );
};

// ── Single panel line chart ────────────────────────────────────────────────
function DimLineChart({
  dimKey,
  dim,
  metric,
  showGrid,
  showRef,
  highlighted,
  onHighlight,
}: {
  dimKey: DimKey;
  dim: Chart9LinesDim;
  metric: "median" | "mean" | "max";
  showGrid: boolean;
  showRef: boolean;
  highlighted: string | null;
  onHighlight: (cat: string | null) => void;
}) {
  const colors = DIM_COLORS[dimKey] ?? {};

  // ── Safe fallback — all hooks must run before any early return ──
  const safeDim: Chart9LinesDim = dim ?? {
    label: dimKey,
    order: [],
    series: {},
  };

  const chartData = useMemo(() => {
    return YEARS.map((yr) => {
      const row: Record<string, any> = { year: yr };
      safeDim.order.forEach((cat) => {
        const stats = safeDim.series[cat]?.[yr];
        row[cat] = stats ? stats[metric] : null;
      });
      return row;
    });
  }, [safeDim, metric]);

  const yMax = useMemo(() => {
    const all = safeDim.order.flatMap((cat) =>
      YEARS.map((yr) => safeDim.series[cat]?.[yr]?.[metric] ?? 0),
    );
    if (!all.length) return 100;
    return Math.ceil((Math.max(...all) + 8) / 10) * 10;
  }, [safeDim, metric]);

  // Early return AFTER hooks
  if (!dim) {
    return (
      <div
        style={{
          background: "var(--surface2)",
          border: "1px solid var(--border)",
          borderRadius: 14,
          padding: "1rem",
          flex: 1,
          minWidth: 260,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: 280,
          color: "var(--text3)",
          fontSize: "0.8rem",
        }}
      >
        No data
      </div>
    );
  }
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      style={{
        background: "var(--surface2)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        padding: "1rem",
        flex: 1,
        minWidth: 260,
      }}
    >
      {/* Panel title */}
      <div
        style={{
          fontFamily: "var(--font-d)",
          fontWeight: 700,
          fontSize: "0.82rem",
          color: "var(--text)",
          marginBottom: "0.75rem",
          textAlign: "center",
          letterSpacing: "-0.01em",
        }}
      >
        {dim.label}
      </div>

      <ResponsiveContainer width="100%" height={220}>
        <LineChart
          data={chartData}
          margin={{ top: 4, right: 12, left: 0, bottom: 4 }}
        >
          {showGrid && (
            <CartesianGrid
              stroke="rgba(0,200,255,0.06)"
              strokeDasharray="3 3"
            />
          )}
          <XAxis
            dataKey="year"
            tick={{ fontSize: 9, fill: "var(--text3)" }}
            tickLine={false}
            interval={2}
          />
          <YAxis
            domain={[0, yMax]}
            tickFormatter={(v) => `${v}%`}
            tick={{ fontSize: 9, fill: "var(--text3)" }}
            tickLine={false}
            width={36}
          />
          <Tooltip content={<CustomTooltip metric={metric} />} />
          <Legend
            wrapperStyle={{ fontSize: "0.7rem", paddingTop: 6 }}
            onClick={(e: any) =>
              onHighlight(highlighted === e.value ? null : e.value)
            }
            formatter={(value) => (
              <span
                style={{
                  color:
                    highlighted && highlighted !== value
                      ? "var(--text3)"
                      : (colors[value] ?? "var(--text2)"),
                  transition: "color 0.2s",
                  cursor: "pointer",
                }}
              >
                {value}
              </span>
            )}
          />
          {showRef && (
            <ReferenceLine
              y={50}
              stroke="rgba(255,255,255,0.15)"
              strokeDasharray="4 4"
              label={{
                value: "50%",
                fill: "var(--text3)",
                fontSize: 9,
                position: "right",
              }}
            />
          )}
          {dim.order.map((cat) => (
            <Line
              key={cat}
              type="monotone"
              dataKey={cat}
              stroke={colors[cat] ?? "#888"}
              strokeWidth={
                highlighted === null || highlighted === cat ? 2.5 : 0.8
              }
              opacity={highlighted && highlighted !== cat ? 0.25 : 1}
              dot={false}
              activeDot={{ r: 5, strokeWidth: 0 }}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}

// ── Main Chart9 ────────────────────────────────────────────────────────────
export function Chart9({ data }: Props) {
  const [metric, setMetric] = useState<"median" | "mean" | "max">("median");
  const [showGrid, setShowGrid] = useState(true);
  const [showRef, setShowRef] = useState(false);
  const [highlighted, setHighlighted] = useState<string | null>(null);

  if (!data) {
    return (
      <ChartCard
        id={9}
        title="Multi-Dimension Line Chart: EV Adoption by Country Class"
        subtitle="Loading…"
      >
        <div
          style={{
            height: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text3)",
          }}
        >
          ⚠️ Replace evVizData.json with the latest version.
        </div>
      </ChartCard>
    );
  }

  const DIMS: { key: DimKey; dim: Chart9LinesDim }[] = [
    { key: "gdp_class", dim: data?.gdp_class },
    { key: "development_status", dim: data?.development_status },
    { key: "energy_import_class", dim: data?.energy_import_class },
    { key: "oil_import_class", dim: data?.oil_import_class },
  ];

  return (
    <ChartCard
      id={9}
      title="Multi-Dimension Line Chart: EV Adoption by Country Class"
      subtitle="Median / mean / max EV sales share (%) per group over time · 2010–2024 · Click legend to isolate"
      controls={
        <>
          <ControlSelect
            label="Metric"
            value={metric}
            options={[
              { value: "median", label: "Median" },
              { value: "mean", label: "Mean" },
              { value: "max", label: "Max" },
            ]}
            onChange={(v) => setMetric(v as any)}
          />
          <TogglePill
            label="Grid"
            active={showGrid}
            onClick={() => setShowGrid((v) => !v)}
          />
          <TogglePill
            label="50% Line"
            active={showRef}
            onClick={() => setShowRef((v) => !v)}
          />
        </>
      }
      fullWidth
    >
      {/* Metric explanation pills */}
      <div
        style={{
          display: "flex",
          gap: 8,
          flexWrap: "wrap",
          marginBottom: "1.25rem",
        }}
      >
        {[
          {
            key: "median",
            label: "Median",
            desc: "Middle country in each group — robust to outliers",
            color: "var(--accent)",
          },
          {
            key: "mean",
            label: "Mean",
            desc: "Average across all countries in group — influenced by leaders",
            color: "var(--amber)",
          },
          {
            key: "max",
            label: "Max",
            desc: "Best-performing country in each group each year",
            color: "var(--green)",
          },
        ].map((m) => (
          <motion.button
            key={m.key}
            onClick={() => setMetric(m.key as any)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            style={{
              padding: "6px 14px",
              borderRadius: 9,
              cursor: "pointer",
              border:
                metric === m.key
                  ? `1px solid ${m.color}`
                  : "1px solid var(--border)",
              background: metric === m.key ? `${m.color}18` : "var(--surface2)",
              color: metric === m.key ? m.color : "var(--text3)",
              fontSize: "0.78rem",
              fontWeight: metric === m.key ? 700 : 500,
              fontFamily: "var(--font-d)",
              transition: "all 0.18s",
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 2,
              textAlign: "left",
            }}
          >
            <span>{m.label}</span>
            <span
              style={{
                fontSize: "0.65rem",
                color: metric === m.key ? m.color : "var(--text3)",
                fontFamily: "var(--font-b)",
                fontWeight: 400,
              }}
            >
              {m.desc}
            </span>
          </motion.button>
        ))}
      </div>

      {/* 4 panels — 2×2 grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "1rem",
        }}
      >
        {DIMS.map(({ key, dim }) => (
          <DimLineChart
            key={key}
            dimKey={key}
            dim={dim}
            metric={metric}
            showGrid={showGrid}
            showRef={showRef}
            highlighted={highlighted}
            onHighlight={setHighlighted}
          />
        ))}
      </div>

      {/* Insight callout */}
      <div
        style={{
          marginTop: "1.25rem",
          padding: "12px 16px",
          borderRadius: 10,
          background: "var(--surface2)",
          border: "1px solid var(--border)",
          fontSize: "0.8rem",
          color: "var(--text2)",
          lineHeight: 1.7,
        }}
      >
        <span style={{ color: "var(--accent)", fontWeight: 700 }}>
          💡 How to read:{" "}
        </span>
        Each panel tracks a group's{" "}
        <strong style={{ color: "var(--accent)" }}>
          {metric === "median"
            ? "median (middle country)"
            : metric === "mean"
              ? "average"
              : "best-performing country"}
        </strong>{" "}
        EV share over time.
        {metric === "median" &&
          " The median is robust — Norway's 92% doesn't inflate the High Income group's line."}
        {metric === "mean" &&
          " The mean is pulled up by outlier leaders like Norway — useful to see group momentum."}
        {metric === "max" &&
          " Max shows the frontier — what's possible within each group at its best."}{" "}
        Click any legend item to isolate that group's line across all 4 panels.
      </div>
    </ChartCard>
  );
}
