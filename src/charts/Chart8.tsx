import React, { useState, useMemo } from "react";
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
} from "recharts";
import { ChartCard, TogglePill } from "../components/ChartCard";

// ── Data shape ─────────────────────────────────────────────────────────────
interface Chart8Data {
  series: Record<string, Record<string, number>>; // country → year → share
  groups: {
    developed: string[];
    developing: string[];
    exporters: string[];
    importers: string[];
  };
}

interface Props {
  data: Chart8Data;
}

// ── Years ──────────────────────────────────────────────────────────────────
const YEARS = Array.from({ length: 15 }, (_, i) => String(2010 + i));

// ── Color palettes matching site theme ────────────────────────────────────
const COLORS = {
  developed: ["#00C8FF", "#00FFDD", "#4A9EFF", "#7B2FFF", "#B06AFF"],
  developing: ["#FFB800", "#FF8C00", "#FF2D7A", "#FF6699", "#FFD966"],
  exporters: ["#00FF88", "#00DDAA", "#5CE65C", "#88FF44", "#00C8FF"],
  importers: ["#FF4466", "#FF2D7A", "#FF8C00", "#FFB800", "#FF6699"],
};

// ── Custom Tooltip ─────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }: any) => {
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
              gap: 20,
              marginBottom: 2,
            }}
          >
            <span style={{ color: p.color }}>{p.name}</span>
            <span style={{ color: "var(--text)", fontWeight: 700 }}>
              {p.value?.toFixed(1)}%
            </span>
          </div>
        ))}
    </div>
  );
};

// ── Summary table ──────────────────────────────────────────────────────────
function SummaryTable({
  leftLabel,
  rightLabel,
  leftCountries,
  rightCountries,
  series,
}: {
  leftLabel: string;
  rightLabel: string;
  leftCountries: string[];
  rightCountries: string[];
  series: Record<string, Record<string, number>>;
}) {
  return (
    <div style={{ overflowX: "auto", marginTop: "1.25rem" }}>
      <div
        style={{
          fontSize: "0.72rem",
          fontWeight: 700,
          textTransform: "uppercase",
          letterSpacing: "0.08em",
          color: "var(--text3)",
          marginBottom: 8,
        }}
      >
        2024 Comparison
      </div>
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}
      >
        {/* Left group */}
        <div
          style={{
            background: "var(--surface2)",
            borderRadius: 10,
            padding: "10px 14px",
            border: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "var(--text2)",
              marginBottom: 8,
              fontFamily: "var(--font-d)",
            }}
          >
            {leftLabel}
          </div>
          {leftCountries.map((c, i) => {
            const share = series[c]?.["2024"] ?? null;
            return (
              <div
                key={c}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 5,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: COLORS.developed[i],
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: "0.78rem", color: "var(--text2)" }}>
                    {c}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "var(--accent)",
                    fontFamily: "var(--font-d)",
                  }}
                >
                  {share !== null ? `${share}%` : "—"}
                </span>
              </div>
            );
          })}
          <div
            style={{
              borderTop: "1px solid var(--border)",
              marginTop: 8,
              paddingTop: 6,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontSize: "0.72rem", color: "var(--text3)" }}>
              Avg
            </span>
            <span
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "var(--cyan)",
                fontFamily: "var(--font-d)",
              }}
            >
              {(
                leftCountries.reduce(
                  (s, c) => s + (series[c]?.["2024"] ?? 0),
                  0,
                ) / leftCountries.length
              ).toFixed(1)}
              %
            </span>
          </div>
        </div>
        {/* Right group */}
        <div
          style={{
            background: "var(--surface2)",
            borderRadius: 10,
            padding: "10px 14px",
            border: "1px solid var(--border)",
          }}
        >
          <div
            style={{
              fontSize: "0.75rem",
              fontWeight: 700,
              color: "var(--text2)",
              marginBottom: 8,
              fontFamily: "var(--font-d)",
            }}
          >
            {rightLabel}
          </div>
          {rightCountries.map((c, i) => {
            const share = series[c]?.["2024"] ?? null;
            return (
              <div
                key={c}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 5,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <div
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: COLORS.developing[i],
                      flexShrink: 0,
                    }}
                  />
                  <span style={{ fontSize: "0.78rem", color: "var(--text2)" }}>
                    {c}
                  </span>
                </div>
                <span
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 700,
                    color: "var(--amber)",
                    fontFamily: "var(--font-d)",
                  }}
                >
                  {share !== null ? `${share}%` : "—"}
                </span>
              </div>
            );
          })}
          <div
            style={{
              borderTop: "1px solid var(--border)",
              marginTop: 8,
              paddingTop: 6,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span style={{ fontSize: "0.72rem", color: "var(--text3)" }}>
              Avg
            </span>
            <span
              style={{
                fontSize: "0.78rem",
                fontWeight: 700,
                color: "var(--amber)",
                fontFamily: "var(--font-d)",
              }}
            >
              {(
                rightCountries.reduce(
                  (s, c) => s + (series[c]?.["2024"] ?? 0),
                  0,
                ) / rightCountries.length
              ).toFixed(1)}
              %
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Chart8({ data }: Props) {
  const [view, setView] = useState<"devstatus" | "energy">("devstatus");
  const [showGrid, setShowGrid] = useState(true);
  const [showRef, setShowRef] = useState(false);

  // Safe fallbacks — all hooks must run before any early return
  const series = data?.series ?? {};
  const groups = data?.groups ?? {
    developed: [],
    developing: [],
    exporters: [],
    importers: [],
  };

  const leftCountries =
    view === "devstatus" ? groups.developed : groups.exporters;
  const rightCountries =
    view === "devstatus" ? groups.developing : groups.importers;
  const leftLabel =
    view === "devstatus"
      ? "Top 5 Developed Countries"
      : "Energy & Oil Net Exporters";
  const rightLabel =
    view === "devstatus"
      ? "Top 5 Developing Countries"
      : "Energy & Oil High Importers";
  const leftColors = view === "devstatus" ? COLORS.developed : COLORS.exporters;
  const rightColors =
    view === "devstatus" ? COLORS.developing : COLORS.importers;

  const allCountries = [...leftCountries, ...rightCountries];

  const chartData = useMemo(() => {
    return YEARS.map((yr) => {
      const row: Record<string, any> = { year: yr };
      allCountries.forEach((c) => {
        const v = series[c]?.[yr];
        row[c] = v !== undefined ? v : null;
      });
      return row;
    });
  }, [series, allCountries]);

  const yMax = useMemo(() => {
    const all = allCountries.flatMap((c) =>
      YEARS.map((yr) => series[c]?.[yr] ?? 0),
    );
    if (!all.length) return 100;
    return Math.ceil((Math.max(...all) + 5) / 10) * 10;
  }, [series, allCountries]);

  // Early return AFTER all hooks
  if (!data?.series) {
    return (
      <ChartCard
        id={8}
        title="Dual Panel Comparison: EV Share by Country Group"
        subtitle="Loading data…"
      >
        <div
          style={{
            height: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "var(--text3)",
            fontSize: "0.85rem",
          }}
        >
          ⚠️ Replace <code>evVizData.json</code> with the latest version from
          the zip.
        </div>
      </ChartCard>
    );
  }

  // ... rest of your return JSX unchanged

  const panelStyle = (side: "left" | "right"): React.CSSProperties => ({
    flex: 1,
    background: "var(--surface2)",
    border: `1px solid ${
      side === "left"
        ? view === "devstatus"
          ? "rgba(0,200,255,0.18)"
          : "rgba(0,255,136,0.18)"
        : view === "devstatus"
          ? "rgba(255,184,0,0.18)"
          : "rgba(255,68,102,0.18)"
    }`,
    borderRadius: "var(--r-sm)",
    padding: "0.75rem",
    backdropFilter: "blur(8px)",
  });

  const panelTitleColor = (side: "left" | "right") =>
    side === "left"
      ? view === "devstatus"
        ? "var(--accent)"
        : "var(--green)"
      : view === "devstatus"
        ? "var(--amber)"
        : "var(--red)";

  return (
    <ChartCard
      id={8}
      title="Dual Panel Comparison: EV Share by Country Group"
      subtitle="Side-by-side line chart comparing EV adoption trajectories · 2010–2024 · Hover for exact values"
      controls={
        <>
          <TogglePill
            label="Developed vs Developing"
            active={view === "devstatus"}
            onClick={() => setView("devstatus")}
          />
          <TogglePill
            label="Energy Exporters vs Importers"
            active={view === "energy"}
            onClick={() => setView("energy")}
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
    >
      {/* Panel labels */}
      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "0.75rem",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            flex: 1,
            minWidth: 140,
            padding: "6px 14px",
            borderRadius: 8,
            background:
              view === "devstatus"
                ? "rgba(0,200,255,0.08)"
                : "rgba(0,255,136,0.08)",
            border: `1px solid ${view === "devstatus" ? "rgba(0,200,255,0.2)" : "rgba(0,255,136,0.2)"}`,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: leftColors[0],
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: "0.78rem",
              fontWeight: 700,
              color: panelTitleColor("left"),
              fontFamily: "var(--font-d)",
            }}
          >
            {leftLabel}
          </span>
        </div>
        <div
          style={{
            flex: 1,
            minWidth: 140,
            padding: "6px 14px",
            borderRadius: 8,
            background:
              view === "devstatus"
                ? "rgba(255,184,0,0.08)"
                : "rgba(255,68,102,0.08)",
            border: `1px solid ${view === "devstatus" ? "rgba(255,184,0,0.2)" : "rgba(255,68,102,0.2)"}`,
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div
            style={{
              width: 10,
              height: 10,
              borderRadius: "50%",
              background: rightColors[0],
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontSize: "0.78rem",
              fontWeight: 700,
              color: panelTitleColor("right"),
              fontFamily: "var(--font-d)",
            }}
          >
            {rightLabel}
          </span>
        </div>
      </div>

      {/* Combined chart */}
      <ResponsiveContainer width="100%" height={360}>
        <LineChart
          data={chartData}
          margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
        >
          {showGrid && (
            <CartesianGrid
              stroke="rgba(0,200,255,0.06)"
              strokeDasharray="3 3"
            />
          )}
          <XAxis
            dataKey="year"
            tick={{ fontSize: 11, fill: "var(--text3)" }}
            tickLine={false}
          />
          <YAxis
            domain={[0, yMax]}
            tickFormatter={(v) => `${v}%`}
            tick={{ fontSize: 11, fill: "var(--text3)" }}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: "0.75rem", paddingTop: 10 }}
            formatter={(value, entry: any) => (
              <span style={{ color: entry.color }}>{value}</span>
            )}
          />
          {showRef && (
            <ReferenceLine
              y={50}
              stroke="rgba(255,255,255,0.2)"
              strokeDasharray="5 5"
              label={{
                value: "50%",
                fill: "var(--text3)",
                fontSize: 10,
                position: "right",
              }}
            />
          )}

          {/* Left group lines — solid */}
          {leftCountries.map((country, i) => (
            <Line
              key={country}
              type="monotone"
              dataKey={country}
              stroke={leftColors[i]}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 6, strokeWidth: 0 }}
              connectNulls
            />
          ))}

          {/* Right group lines — dashed to visually separate */}
          {rightCountries.map((country, i) => (
            <Line
              key={country}
              type="monotone"
              dataKey={country}
              stroke={rightColors[i]}
              strokeWidth={2.5}
              strokeDasharray="6 3"
              dot={false}
              activeDot={{ r: 6, strokeWidth: 0 }}
              connectNulls
            />
          ))}
        </LineChart>
      </ResponsiveContainer>

      {/* Visual legend for solid vs dashed */}
      <div
        style={{
          display: "flex",
          gap: 20,
          justifyContent: "center",
          marginTop: 8,
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            fontSize: "0.72rem",
            color: "var(--text3)",
          }}
        >
          <svg width={28} height={4}>
            <line
              x1={0}
              y1={2}
              x2={28}
              y2={2}
              stroke="var(--text2)"
              strokeWidth={2}
            />
          </svg>
          {leftLabel}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 7,
            fontSize: "0.72rem",
            color: "var(--text3)",
          }}
        >
          <svg width={28} height={4}>
            <line
              x1={0}
              y1={2}
              x2={28}
              y2={2}
              stroke="var(--text2)"
              strokeWidth={2}
              strokeDasharray="5 3"
            />
          </svg>
          {rightLabel}
        </div>
      </div>

      {/* 2024 summary table */}
      <SummaryTable
        leftLabel={leftLabel}
        rightLabel={rightLabel}
        leftCountries={leftCountries}
        rightCountries={rightCountries}
        series={series}
      />

      {/* Insight callout */}
      <div
        style={{
          marginTop: "1rem",
          padding: "12px 16px",
          borderRadius: 10,
          background: "var(--surface2)",
          border: "1px solid var(--border)",
          fontSize: "0.8rem",
          color: "var(--text2)",
          lineHeight: 1.65,
        }}
      >
        {view === "devstatus" ? (
          <>
            <span style={{ color: "var(--accent)", fontWeight: 700 }}>
              💡 Key Insight:{" "}
            </span>
            Developed nations like Norway (92%) lead EV adoption driven by
            strong policy incentives, while developing economies like China
            (48%) are accelerating rapidly through manufacturing scale and
            government mandates — showing two distinct but converging adoption
            pathways.
          </>
        ) : (
          <>
            <span style={{ color: "var(--green)", fontWeight: 700 }}>
              💡 Key Insight:{" "}
            </span>
            Energy-independent net exporters like Norway (92%) show high EV
            adoption partly because they can afford the transition without
            import cost shocks. Energy-dependent importers like Netherlands
            (48%) and Belgium (43%) also lead, driven by strong energy security
            incentives to reduce oil dependency.
          </>
        )}
      </div>
    </ChartCard>
  );
}
