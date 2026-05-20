import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChartCard, TogglePill } from "../components/ChartCard";
import { Chart3Yearly } from "../types/evVizTypes";
import { boxStats, GDP_CLASS_COLORS, alpha } from "../utils/colors";

interface Props {
  data: Chart3Yearly;
}

const YEARS = Array.from({ length: 15 }, (_, i) => String(2010 + i));
const CLASS_ORDER = [
  "High income",
  "Upper-middle income",
  "Lower-middle income",
];
const CLASS_LABELS: Record<string, string> = {
  "High income": "High Income",
  "Upper-middle income": "Upper-Middle",
  "Lower-middle income": "Lower-Middle",
};

export function Chart3({ data }: Props) {
  const [selectedYear, setSelectedYear] = useState("2024");
  const [showOutliers, setShowOutliers] = useState(true);
  const [showPoints, setShowPoints] = useState(false);
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    content: React.ReactNode;
  } | null>(null);

  const svgWidth = 700;
  const svgHeight = 380;
  const padL = 62,
    padR = 20,
    padT = 24,
    padB = 52;
  const plotW = svgWidth - padL - padR;
  const plotH = svgHeight - padT - padB;

  const yearData = useMemo(
    () => data[selectedYear] ?? {},
    [data, selectedYear],
  );
  const classes = CLASS_ORDER.filter(
    (c) => yearData[c] && Object.keys(yearData[c]).length > 0,
  );
  const nClasses = classes.length || 1;
  const boxW = Math.min(90, plotW / (nClasses * 1.6));
  const xSpacing = plotW / nClasses;

  const statsAll = useMemo(() => {
    return classes.map((cls) => {
      const countryMap = yearData[cls] ?? {};
      const entries = Object.entries(countryMap) as [string, number][];
      const allVals = entries.map(([, v]) => v);
      const perCountry = entries.map(([country, val]) => ({ country, val }));
      return { cls, perCountry, classStats: boxStats(allVals), allVals };
    });
  }, [yearData, classes]);

  const yMax = useMemo(() => {
    const all = statsAll.flatMap((s) => s.allVals);
    if (!all.length) return 100;
    return Math.ceil((Math.max(...all) + 5) / 10) * 10;
  }, [statsAll]);

  const yScale = (v: number) => padT + plotH - (v / yMax) * plotH;
  const yTicks = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].filter(
    (t) => t <= yMax + 5,
  );

  const summaryStats = useMemo(
    () =>
      statsAll.map(({ cls, allVals, classStats }) => ({
        cls,
        count: allVals.length,
        median: classStats?.median ?? 0,
        max: allVals.length ? Math.max(...allVals) : 0,
        mean: allVals.length
          ? allVals.reduce((a, b) => a + b, 0) / allVals.length
          : 0,
      })),
    [statsAll],
  );

  return (
    <ChartCard
      id={3}
      title="Grouped Box Plot: EV Share by Country Class"
      subtitle={`Distribution of EV sales share (%) across income groups · ${selectedYear}`}
      controls={
        <>
          <TogglePill
            label="Outliers"
            active={showOutliers}
            onClick={() => setShowOutliers((v) => !v)}
          />
          <TogglePill
            label="All Points"
            active={showPoints}
            onClick={() => setShowPoints((v) => !v)}
          />
        </>
      }
    >
      {/* ── Year selector ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: "1rem",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontSize: "0.7rem",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.09em",
            color: "var(--text3)",
            whiteSpace: "nowrap",
          }}
        >
          Select Year
        </span>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 5, flex: 1 }}>
          {YEARS.map((yr) => {
            const hasData = !!data[yr] && Object.keys(data[yr]).length > 0;
            const isActive = yr === selectedYear;
            return (
              <motion.button
                key={yr}
                onClick={() => hasData && setSelectedYear(yr)}
                whileHover={hasData ? { scale: 1.07 } : {}}
                whileTap={hasData ? { scale: 0.94 } : {}}
                style={{
                  padding: "4px 10px",
                  borderRadius: 8,
                  fontSize: "0.78rem",
                  fontWeight: isActive ? 700 : 500,
                  fontFamily: "var(--font-d)",
                  cursor: hasData ? "pointer" : "not-allowed",
                  border: isActive
                    ? "1px solid var(--accent)"
                    : "1px solid var(--border)",
                  background: isActive
                    ? "linear-gradient(135deg,rgba(0,200,255,0.22),rgba(123,47,255,0.18))"
                    : "var(--surface2)",
                  color: isActive
                    ? "var(--accent)"
                    : hasData
                      ? "var(--text2)"
                      : "var(--text3)",
                  opacity: hasData ? 1 : 0.4,
                  transition: "all 0.18s",
                  boxShadow: isActive
                    ? "0 0 12px rgba(0,200,255,0.25)"
                    : "none",
                }}
              >
                {yr}
              </motion.button>
            );
          })}
        </div>
        <motion.span
          key={selectedYear}
          initial={{ opacity: 0, scale: 0.75 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            fontFamily: "var(--font-d)",
            fontWeight: 800,
            fontSize: "1.6rem",
            color: "var(--accent)",
            letterSpacing: "-0.03em",
            minWidth: 52,
            textAlign: "right",
          }}
        >
          {selectedYear}
        </motion.span>
      </div>

      {/* ── Summary pills ── */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedYear + "-pills"}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.22 }}
          style={{
            display: "flex",
            gap: 8,
            flexWrap: "wrap",
            marginBottom: "1rem",
          }}
        >
          {summaryStats.map(({ cls, count, median, max, mean }) => {
            const color = GDP_CLASS_COLORS[cls] || "#888";
            return (
              <div
                key={cls}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  padding: "5px 11px",
                  borderRadius: 9,
                  background: alpha(color, 0.08),
                  border: `1px solid ${alpha(color, 0.2)}`,
                }}
              >
                <div
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    background: color,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    color,
                    fontFamily: "var(--font-d)",
                  }}
                >
                  {CLASS_LABELS[cls] || cls}
                </span>
                <span style={{ fontSize: "0.7rem", color: "var(--text3)" }}>
                  {count} countries
                </span>
                <span
                  style={{
                    fontSize: "0.7rem",
                    color: "var(--text2)",
                    fontWeight: 600,
                  }}
                >
                  median {median.toFixed(1)}%
                </span>
                <span style={{ fontSize: "0.7rem", color: "var(--text3)" }}>
                  mean {mean.toFixed(1)}%
                </span>
                <span style={{ fontSize: "0.7rem", color: "var(--text3)" }}>
                  max {max.toFixed(1)}%
                </span>
              </div>
            );
          })}
          {summaryStats.length === 0 && (
            <span style={{ fontSize: "0.8rem", color: "var(--text3)" }}>
              No data available for {selectedYear}
            </span>
          )}
        </motion.div>
      </AnimatePresence>

      {/* ── SVG Box Plot ── */}
      <div
        style={{ position: "relative", overflowX: "auto" }}
        onMouseLeave={() => setTooltip(null)}
      >
        <AnimatePresence mode="wait">
          <motion.svg
            key={selectedYear + "-svg"}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            viewBox={`0 0 ${svgWidth} ${svgHeight}`}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              minWidth: 340,
            }}
          >
            {/* Y grid */}
            {yTicks.map((t) => (
              <g key={t}>
                <line
                  x1={padL}
                  x2={svgWidth - padR}
                  y1={yScale(t)}
                  y2={yScale(t)}
                  stroke="rgba(0,200,255,0.07)"
                  strokeDasharray="3 3"
                />
                <text
                  x={padL - 7}
                  y={yScale(t) + 4}
                  textAnchor="end"
                  fontSize={10}
                  fill="var(--text3)"
                >
                  {t}%
                </text>
              </g>
            ))}

            {/* Boxes */}
            {statsAll.map(({ cls, perCountry, classStats, allVals }, i) => {
              const cx = padL + xSpacing * i + xSpacing / 2;
              const color = GDP_CLASS_COLORS[cls] || "#888";
              const s = classStats;
              if (!s) return null;
              const iqrTop = yScale(s.q3);
              const iqrBot = yScale(s.q1);
              const medY = yScale(s.median);
              const whisHigh = yScale(s.whiskerHigh);
              const whisLow = yScale(s.whiskerLow);
              const meanVal =
                allVals.reduce((a, b) => a + b, 0) / allVals.length;
              const meanY = yScale(meanVal);

              return (
                <g key={cls}>
                  {/* Individual country dots */}
                  {showPoints &&
                    perCountry.map(({ country, val }, ci) => {
                      const jitter = Math.sin(ci * 7919) * 0.5 * (boxW * 0.5);
                      return (
                        <circle
                          key={country}
                          cx={cx + jitter}
                          cy={yScale(val)}
                          r={3.5}
                          fill={alpha(color, 0.5)}
                          stroke={color}
                          strokeWidth={0.8}
                          style={{ cursor: "pointer" }}
                          onMouseEnter={(e) =>
                            setTooltip({
                              x: e.clientX,
                              y: e.clientY,
                              content: (
                                <>
                                  <strong style={{ color }}>{country}</strong>
                                  <br />
                                  EV Share {selectedYear}:{" "}
                                  <b>{val.toFixed(1)}%</b>
                                </>
                              ),
                            })
                          }
                        />
                      );
                    })}

                  {/* Whiskers */}
                  <line
                    x1={cx}
                    x2={cx}
                    y1={whisHigh}
                    y2={iqrTop}
                    stroke={color}
                    strokeWidth={1.5}
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={cx}
                    x2={cx}
                    y1={iqrBot}
                    y2={whisLow}
                    stroke={color}
                    strokeWidth={1.5}
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={cx - boxW / 3}
                    x2={cx + boxW / 3}
                    y1={whisHigh}
                    y2={whisHigh}
                    stroke={color}
                    strokeWidth={2}
                  />
                  <line
                    x1={cx - boxW / 3}
                    x2={cx + boxW / 3}
                    y1={whisLow}
                    y2={whisLow}
                    stroke={color}
                    strokeWidth={2}
                  />

                  {/* IQR box */}
                  <rect
                    x={cx - boxW / 2}
                    y={iqrTop}
                    width={boxW}
                    height={Math.max(2, iqrBot - iqrTop)}
                    fill={alpha(color, 0.15)}
                    stroke={color}
                    strokeWidth={1.8}
                    rx={4}
                    style={{ cursor: "pointer" }}
                    onMouseEnter={(e) =>
                      setTooltip({
                        x: e.clientX,
                        y: e.clientY,
                        content: (
                          <>
                            {CLASS_LABELS[cls] || cls} · {selectedYear}
                            <br />
                            Median: <b>{s.median.toFixed(1)}%</b>
                            <br />
                            Q1–Q3: {s.q1.toFixed(1)}–{s.q3.toFixed(1)}%<br />
                            Whiskers: {s.whiskerLow.toFixed(1)}–
                            {s.whiskerHigh.toFixed(1)}%<br />
                            Mean: {meanVal.toFixed(1)}%<br />
                            <span
                              style={{
                                color: "var(--text3)",
                                fontSize: "0.72rem",
                              }}
                            >
                              {allVals.length} countries
                            </span>
                          </>
                        ),
                      })
                    }
                  />

                  {/* Median line */}
                  <line
                    x1={cx - boxW / 2}
                    x2={cx + boxW / 2}
                    y1={medY}
                    y2={medY}
                    stroke={color}
                    strokeWidth={3}
                  />

                  {/* Mean diamond */}
                  <polygon
                    points={`${cx},${meanY - 5} ${cx + 5},${meanY} ${cx},${meanY + 5} ${cx - 5},${meanY}`}
                    fill={color}
                    opacity={0.9}
                  />

                  {/* Outliers */}
                  {showOutliers &&
                    s.outliers.map((ov, oi) => {
                      const match = perCountry.find(
                        (p) => Math.abs(p.val - ov) < 0.01,
                      );
                      return (
                        <circle
                          key={oi}
                          cx={cx + (oi % 2 === 0 ? -11 : 11)}
                          cy={yScale(ov)}
                          r={4}
                          fill="none"
                          stroke={color}
                          strokeWidth={1.5}
                          opacity={0.8}
                          style={{ cursor: "pointer" }}
                          onMouseEnter={(e) =>
                            setTooltip({
                              x: e.clientX,
                              y: e.clientY,
                              content: (
                                <>
                                  <span style={{ color, fontWeight: 700 }}>
                                    Outlier{match ? `: ${match.country}` : ""}
                                  </span>
                                  <br />
                                  EV Share: <b>{ov.toFixed(1)}%</b>
                                </>
                              ),
                            })
                          }
                        />
                      );
                    })}

                  {/* X labels */}
                  <text
                    x={cx}
                    y={svgHeight - padB / 2 + 4}
                    textAnchor="middle"
                    fontSize={11}
                    fill="var(--text2)"
                    fontFamily="var(--font-d)"
                    fontWeight="600"
                  >
                    {CLASS_LABELS[cls] || cls}
                  </text>
                  <text
                    x={cx}
                    y={svgHeight - padB / 2 + 18}
                    textAnchor="middle"
                    fontSize={9}
                    fill="var(--text3)"
                  >
                    ({perCountry.length} countries)
                  </text>
                </g>
              );
            })}

            {statsAll.length === 0 && (
              <text
                x={svgWidth / 2}
                y={svgHeight / 2}
                textAnchor="middle"
                fontSize={14}
                fill="var(--text3)"
              >
                No data for {selectedYear}
              </text>
            )}

            {/* Y axis label */}
            <text
              transform={`translate(14,${padT + plotH / 2}) rotate(-90)`}
              textAnchor="middle"
              fontSize={10}
              fill="var(--text3)"
            >
              EV Sales Share (%)
            </text>
          </motion.svg>
        </AnimatePresence>

        {/* Legend */}
        <div
          style={{
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            marginTop: 10,
            justifyContent: "center",
          }}
        >
          {[
            { s: "▬", l: "IQR Box", d: "25th–75th percentile" },
            { s: "━", l: "Median", d: "50th percentile" },
            { s: "◆", l: "Mean", d: "Average value" },
            { s: "○", l: "Outliers", d: "Beyond 1.5×IQR" },
          ].map((item) => (
            <div
              key={item.l}
              style={{
                fontSize: "0.71rem",
                color: "var(--text3)",
                display: "flex",
                gap: 3,
              }}
            >
              <span style={{ color: "var(--text2)", fontWeight: 700 }}>
                {item.s} {item.l}
              </span>{" "}
              — {item.d}
            </div>
          ))}
        </div>

        {/* Floating tooltip */}
        {tooltip && (
          <div
            style={{
              position: "fixed",
              left: tooltip.x + 14,
              top: tooltip.y - 10,
              background: "var(--bg2)",
              border: "1px solid var(--border2)",
              borderRadius: 10,
              padding: "10px 14px",
              zIndex: 9999,
              pointerEvents: "none",
              fontSize: "0.8rem",
              lineHeight: 1.75,
              boxShadow: "0 8px 32px rgba(0,0,0,.4)",
              minWidth: 180,
            }}
          >
            {tooltip.content}
          </div>
        )}
      </div>
    </ChartCard>
  );
}
