import React, { useState, useEffect, useRef, useMemo } from "react";
import * as d3 from "d3";
import { motion } from "framer-motion";
import { Play, Pause, SkipBack, SkipForward } from "lucide-react";
import { ChartCard, ControlSelect } from "../components/ChartCard";
import { Chart2Yearly } from "../types/evVizTypes";

interface Props {
  data: Chart2Yearly;
}

const YEARS = Array.from({ length: 15 }, (_, i) => String(2010 + i));

// UN numeric code → our country name (world-atlas uses numeric IDs)
const UN_TO_COUNTRY: Record<string, string> = {
  "036": "Australia",
  "040": "Austria",
  "056": "Belgium",
  "076": "Brazil",
  "100": "Bulgaria",
  "124": "Canada",
  "152": "Chile",
  "156": "China",
  "170": "Colombia",
  "188": "Costa Rica",
  "191": "Croatia",
  "196": "Cyprus",
  "203": "Czech Republic",
  "208": "Denmark",
  "233": "Estonia",
  "246": "Finland",
  "250": "France",
  "276": "Germany",
  "300": "Greece",
  "348": "Hungary",
  "352": "Iceland",
  "356": "India",
  "360": "Indonesia",
  "372": "Ireland",
  "376": "Israel",
  "380": "Italy",
  "392": "Japan",
  "410": "Korea",
  "428": "Latvia",
  "440": "Lithuania",
  "442": "Luxembourg",
  "458": "Malaysia",
  "484": "Mexico",
  "528": "Netherlands",
  "554": "New Zealand",
  "578": "Norway",
  "616": "Poland",
  "620": "Portugal",
  "642": "Romania",
  "643": "Russia",
  "703": "Slovakia",
  "704": "Viet Nam",
  "705": "Slovenia",
  "710": "South Africa",
  "724": "Spain",
  "752": "Sweden",
  "756": "Switzerland",
  "764": "Thailand",
  "792": "Turkiye",
  "826": "United Kingdom",
  "840": "USA",
  "860": "Uzbekistan",
};

// Fallback: GeoJSON name → our country name
const NAME_TO_COUNTRY: Record<string, string> = {
  Australia: "Australia",
  Austria: "Austria",
  Belgium: "Belgium",
  Brazil: "Brazil",
  Bulgaria: "Bulgaria",
  Canada: "Canada",
  Chile: "Chile",
  China: "China",
  Colombia: "Colombia",
  "Costa Rica": "Costa Rica",
  Croatia: "Croatia",
  Cyprus: "Cyprus",
  "Czech Rep.": "Czech Republic",
  "Czech Republic": "Czech Republic",
  Czechia: "Czech Republic",
  Denmark: "Denmark",
  Estonia: "Estonia",
  Finland: "Finland",
  France: "France",
  Germany: "Germany",
  Greece: "Greece",
  Hungary: "Hungary",
  Iceland: "Iceland",
  India: "India",
  Indonesia: "Indonesia",
  Ireland: "Ireland",
  Israel: "Israel",
  Italy: "Italy",
  Japan: "Japan",
  Korea: "Korea",
  "South Korea": "Korea",
  "Rep. of Korea": "Korea",
  Latvia: "Latvia",
  Lithuania: "Lithuania",
  Luxembourg: "Luxembourg",
  Malaysia: "Malaysia",
  Mexico: "Mexico",
  Netherlands: "Netherlands",
  "New Zealand": "New Zealand",
  Norway: "Norway",
  Poland: "Poland",
  Portugal: "Portugal",
  Romania: "Romania",
  Russia: "Russia",
  "Russian Federation": "Russia",
  Slovakia: "Slovakia",
  Slovenia: "Slovenia",
  "South Africa": "South Africa",
  Spain: "Spain",
  Sweden: "Sweden",
  Switzerland: "Switzerland",
  Thailand: "Thailand",
  Turkey: "Turkiye",
  Türkiye: "Turkiye",
  Turkiye: "Turkiye",
  "United States": "USA",
  "United States of America": "USA",
  USA: "USA",
  "United Kingdom": "United Kingdom",
  Uzbekistan: "Uzbekistan",
  Vietnam: "Viet Nam",
  "Viet Nam": "Viet Nam",
};

const GDP_COLORS: Record<string, string> = {
  "High income": "#00C8FF",
  "Upper-middle income": "#FFB800",
  "Lower-middle income": "#FF2D7A",
  "Low income": "#7B2FFF",
};

function getShareColor(share: number): string {
  if (!share || share === 0) return "#0A1628";
  if (share < 1) return "#0D2244";
  if (share < 3) return "#0A3366";
  if (share < 7) return "#005599";
  if (share < 15) return "#0077CC";
  if (share < 30) return "#00AAFF";
  if (share < 50) return "#00FF88";
  if (share < 70) return "#FFB800";
  return "#FF2D7A";
}

const LEGEND_STEPS = [
  { label: "0%", color: "#0A1628" },
  { label: "<1%", color: "#0D2244" },
  { label: "<3%", color: "#0A3366" },
  { label: "<7%", color: "#005599" },
  { label: "<15%", color: "#0077CC" },
  { label: "<30%", color: "#00AAFF" },
  { label: "<50%", color: "#00FF88" },
  { label: "<70%", color: "#FFB800" },
  { label: "70%+", color: "#FF2D7A" },
];

export function Chart2({ data }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(
    undefined,
  );

  const [yearIdx, setYearIdx] = useState(14);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(900);
  const [colorBy, setColorBy] = useState<"share" | "gdp">("share");
  const [tooltip, setTooltip] = useState<{
    x: number;
    y: number;
    country: string;
    share: number | null;
    gdp: number;
    gdp_class: string;
  } | null>(null);
  const [geoData, setGeoData] = useState<any>(null);

  const currentYear = YEARS[yearIdx];
  const isDark =
    document.documentElement.getAttribute("data-theme") !== "light";

  // ── Playback ──────────────────────────────────────────────────────────────
  useEffect(() => {
    clearInterval(intervalRef.current);
    if (playing) {
      intervalRef.current = setInterval(() => {
        setYearIdx((i) => {
          if (i >= YEARS.length - 1) {
            setPlaying(false);
            return i;
          }
          return i + 1;
        });
      }, speed);
    }
    return () => clearInterval(intervalRef.current);
  }, [playing, speed]);

  const prev = () => {
    setPlaying(false);
    setYearIdx((i) => Math.max(0, i - 1));
  };
  const next = () => {
    setPlaying(false);
    setYearIdx((i) => Math.min(YEARS.length - 1, i + 1));
  };
  const reset = () => {
    setPlaying(false);
    setYearIdx(0);
  };

  // ── country name → data for current year ──────────────────────────────────
  const countryToData = useMemo(() => {
    return data[currentYear] ?? {};
  }, [data, currentYear]);

  // ── Load GeoJSON once ─────────────────────────────────────────────────────
  useEffect(() => {
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then((r) => r.json())
      .then((topo) => setGeoData(topo))
      .catch(() =>
        fetch(
          "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson",
        )
          .then((r) => r.json())
          .then((geo) => setGeoData({ type: "geojson", ...geo })),
      );
  }, []);

  // ── Resolve feature → country name using UN code + name fallback ──────────
  function resolveCountry(d: any): string | null {
    const props = d.properties ?? {};
    const id = String(d.id ?? props.id ?? "").padStart(3, "0");

    // 1. Try UN numeric id (primary — world-atlas stores these)
    if (UN_TO_COUNTRY[id]) return UN_TO_COUNTRY[id];

    // 2. Try ISO_A3 via reverse lookup from NAME_TO_ISO
    const iso3 = props.ISO_A3 || props.iso_a3 || "";
    if (iso3) {
      const found = Object.entries(UN_TO_COUNTRY).find(
        ([, v]) => v.toLowerCase() === iso3.toLowerCase(),
      );
      if (found) return found[1];
    }

    // 3. Try name field (GeoJSON fallback)
    const name = props.name || props.NAME || props.ADMIN || "";
    return NAME_TO_COUNTRY[name] ?? null;
  }

  // ── Draw / redraw map ─────────────────────────────────────────────────────
  useEffect(() => {
    if (!svgRef.current || !geoData) return;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const w = svgRef.current.clientWidth || 800;
    const h = 380;
    const projection = d3
      .geoNaturalEarth1()
      .scale(w / 6.5)
      .translate([w / 2, h / 2]);
    const path = d3.geoPath().projection(projection);

    let features: any[] = [];
    if (geoData.type === "Topology") {
      try {
        // eslint-disable-next-line @typescript-eslint/no-var-requires
        const tc = require("topojson-client");
        features = tc.feature(geoData, geoData.objects.countries).features;
      } catch {
        features = [];
      }
    } else {
      features = geoData.features || [];
    }

    svg
      .append("g")
      .selectAll("path")
      .data(features)
      .enter()
      .append("path")
      .attr("d", path as any)
      .attr("fill", (d: any) => {
        const countryName = resolveCountry(d);
        if (!countryName) return isDark ? "#0A1628" : "#D8E6F5";
        const info = countryToData[countryName];
        if (!info) return isDark ? "#0A1628" : "#D8E6F5";
        if (colorBy === "gdp") return GDP_COLORS[info.gdp_class] || "#555";
        return getShareColor(info.share);
      })
      .attr("stroke", isDark ? "rgba(0,200,255,0.15)" : "rgba(0,100,200,0.2)")
      .attr("stroke-width", 0.5)
      .style("cursor", "pointer")
      .on("mouseover", function (event: any, d: any) {
        d3.select(this).attr("stroke", "var(--accent)").attr("stroke-width", 2);
        const countryName = resolveCountry(d);
        const info = countryName ? countryToData[countryName] : null;
        const rect = svgRef.current!.getBoundingClientRect();
        setTooltip({
          x: event.clientX - rect.left,
          y: event.clientY - rect.top,
          country: countryName || d.properties?.name || "Unknown",
          share: info?.share ?? null,
          gdp: info?.gdp ?? 0,
          gdp_class: info?.gdp_class ?? "",
        });
      })
      .on("mouseout", function () {
        d3.select(this)
          .attr(
            "stroke",
            isDark ? "rgba(0,200,255,0.15)" : "rgba(0,100,200,0.2)",
          )
          .attr("stroke-width", 0.5);
        setTooltip(null);
      });

    // Globe outline
    svg
      .append("path")
      .datum({ type: "Sphere" } as any)
      .attr("d", path as any)
      .attr("fill", "none")
      .attr("stroke", "rgba(0,200,255,0.1)")
      .attr("stroke-width", 1);
  }, [geoData, countryToData, colorBy, isDark]);

  // ── Year summary stats ────────────────────────────────────────────────────
  const yearSummary = useMemo(() => {
    const entries = Object.entries(countryToData);
    const shares = entries.map(([, v]) => v.share).filter((s) => s > 0);
    if (!shares.length) return null;
    const sorted = [...entries].sort((a, b) => b[1].share - a[1].share);
    return {
      count: shares.length,
      avg: shares.reduce((a, b) => a + b, 0) / shares.length,
      max: sorted[0]?.[1].share ?? 0,
      leader: sorted[0]?.[0] ?? "",
    };
  }, [countryToData]);

  const btnStyle = (active?: boolean): React.CSSProperties => ({
    width: 34,
    height: 34,
    borderRadius: 8,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: active ? "rgba(0,200,255,0.2)" : "var(--surface2)",
    border: `1px solid ${active ? "rgba(0,200,255,0.35)" : "var(--border)"}`,
    color: active ? "var(--accent)" : "var(--text2)",
    cursor: "pointer",
    transition: "all 0.2s",
  });

  return (
    <ChartCard
      id={2}
      title="Choropleth World Map: EV Adoption"
      subtitle="EV sales share (%) by country · Year-by-year animation · Hover countries for details"
      controls={
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontSize: "0.72rem",
              color: "var(--text3)",
              fontWeight: 600,
              textTransform: "uppercase",
              letterSpacing: "0.07em",
            }}
          >
            Speed
          </span>
          <select
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            style={{
              padding: "4px 8px",
              borderRadius: 7,
              background: "var(--bg3)",
              border: "1px solid var(--border)",
              color: "var(--text)",
              fontSize: "0.78rem",
              cursor: "pointer",
              outline: "none",
            }}
          >
            <option value={1500}>Slow</option>
            <option value={900}>Normal</option>
            <option value={500}>Fast</option>
            <option value={200}>Turbo</option>
          </select>
          <ControlSelect
            label="Color by"
            value={colorBy}
            options={[
              { value: "share", label: "EV Share %" },
              { value: "gdp", label: "GDP Class" },
            ]}
            onChange={(v) => setColorBy(v as any)}
          />
        </div>
      }
      fullWidth
    >
      {/* Playback controls */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: "1rem",
          flexWrap: "wrap",
        }}
      >
        <button style={btnStyle()} onClick={reset} title="Reset to 2010">
          <SkipBack size={14} />
        </button>
        <button style={btnStyle()} onClick={prev} title="Previous year">
          <SkipBack size={14} />
        </button>
        <button
          onClick={() => setPlaying((p) => !p)}
          style={{
            ...btnStyle(playing),
            minWidth: 90,
            gap: 6,
            fontFamily: "var(--font-b)",
            fontSize: "0.82rem",
            fontWeight: 600,
          }}
        >
          {playing ? (
            <>
              <Pause size={14} /> Pause
            </>
          ) : (
            <>
              <Play size={14} /> Play
            </>
          )}
        </button>
        <button style={btnStyle()} onClick={next} title="Next year">
          <SkipForward size={14} />
        </button>

        <motion.div
          key={currentYear}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            marginLeft: "auto",
            fontFamily: "var(--font-d)",
            fontWeight: 800,
            fontSize: "2rem",
            color: "var(--accent)",
            letterSpacing: "-0.03em",
            minWidth: 70,
            textAlign: "right",
          }}
        >
          {currentYear}
        </motion.div>

        {yearSummary && (
          <motion.div
            key={currentYear + "-s"}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ display: "flex", gap: 6, flexWrap: "wrap", marginLeft: 8 }}
          >
            <span
              style={{
                padding: "3px 10px",
                borderRadius: 7,
                background: "rgba(0,200,255,0.1)",
                border: "1px solid rgba(0,200,255,0.2)",
                fontSize: "0.72rem",
                color: "var(--accent)",
                fontWeight: 600,
              }}
            >
              {yearSummary.count} countries
            </span>
            <span
              style={{
                padding: "3px 10px",
                borderRadius: 7,
                background: "rgba(0,255,136,0.08)",
                border: "1px solid rgba(0,255,136,0.2)",
                fontSize: "0.72rem",
                color: "var(--green)",
                fontWeight: 600,
              }}
            >
              🏆 {yearSummary.leader} {yearSummary.max.toFixed(0)}%
            </span>
            <span
              style={{
                padding: "3px 10px",
                borderRadius: 7,
                background: "var(--surface2)",
                border: "1px solid var(--border)",
                fontSize: "0.72rem",
                color: "var(--text2)",
              }}
            >
              avg {yearSummary.avg.toFixed(1)}%
            </span>
          </motion.div>
        )}
      </div>

      {/* Timeline scrubber */}
      <div style={{ marginBottom: "1rem" }}>
        <input
          type="range"
          min={0}
          max={YEARS.length - 1}
          value={yearIdx}
          onChange={(e) => {
            setYearIdx(Number(e.target.value));
            setPlaying(false);
          }}
          style={{
            width: "100%",
            background: `linear-gradient(90deg,var(--accent) ${(yearIdx / (YEARS.length - 1)) * 100}%,var(--bg3) ${(yearIdx / (YEARS.length - 1)) * 100}%)`,
          }}
        />
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: "0.68rem",
            color: "var(--text3)",
            marginTop: 4,
          }}
        >
          {YEARS.filter((_, i) => i % 2 === 0).map((y) => (
            <span key={y}>{y}</span>
          ))}
        </div>
      </div>

      {/* Map */}
      <div style={{ position: "relative" }}>
        <svg
          ref={svgRef}
          width="100%"
          height={380}
          style={{ display: "block" }}
        />

        {tooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            style={{
              position: "absolute",
              left: Math.min(
                tooltip.x + 14,
                (svgRef.current?.clientWidth || 800) - 190,
              ),
              top: Math.max(tooltip.y - 10, 4),
              background: "var(--bg2)",
              border: "1px solid var(--border2)",
              borderRadius: 10,
              padding: "10px 14px",
              pointerEvents: "none",
              zIndex: 20,
              minWidth: 165,
              boxShadow: "0 8px 32px rgba(0,0,0,.45)",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-d)",
                fontWeight: 700,
                fontSize: "0.9rem",
                marginBottom: 6,
              }}
            >
              {tooltip.country}
            </div>
            {tooltip.share !== null ? (
              <>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--text2)",
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 3,
                  }}
                >
                  <span>EV Share {currentYear}</span>
                  <span style={{ color: "var(--accent)", fontWeight: 700 }}>
                    {tooltip.share}%
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "var(--text2)",
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: 3,
                  }}
                >
                  <span>GDP/capita</span>
                  <span style={{ color: "var(--amber)", fontWeight: 600 }}>
                    ${tooltip.gdp?.toLocaleString()}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--text3)",
                    marginTop: 4,
                  }}
                >
                  {tooltip.gdp_class}
                </div>
              </>
            ) : (
              <div style={{ fontSize: "0.78rem", color: "var(--text3)" }}>
                No data for {currentYear}
              </div>
            )}
          </motion.div>
        )}

        {colorBy === "share" && (
          <div
            style={{
              position: "absolute",
              bottom: 8,
              left: 8,
              display: "flex",
              gap: 3,
              flexWrap: "wrap",
              maxWidth: "70%",
            }}
          >
            {LEGEND_STEPS.map((s) => (
              <div
                key={s.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                  background: "rgba(5,10,20,0.78)",
                  padding: "2px 6px",
                  borderRadius: 5,
                  backdropFilter: "blur(4px)",
                }}
              >
                <div
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 2,
                    background: s.color,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "0.63rem",
                    color: "rgba(255,255,255,0.6)",
                  }}
                >
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {colorBy === "gdp" && (
          <div
            style={{
              position: "absolute",
              bottom: 8,
              left: 8,
              display: "flex",
              gap: 3,
              flexWrap: "wrap",
            }}
          >
            {Object.entries(GDP_COLORS).map(([k, c]) => (
              <div
                key={k}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 3,
                  background: "rgba(5,10,20,0.78)",
                  padding: "2px 6px",
                  borderRadius: 5,
                  backdropFilter: "blur(4px)",
                }}
              >
                <div
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: 2,
                    background: c,
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontSize: "0.63rem",
                    color: "rgba(255,255,255,0.6)",
                  }}
                >
                  {k}
                </span>
              </div>
            ))}
          </div>
        )}

        {!geoData && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--surface)",
              borderRadius: 8,
            }}
          >
            <div style={{ color: "var(--text3)", fontSize: "0.85rem" }}>
              Loading world map…
            </div>
          </div>
        )}
      </div>
    </ChartCard>
  );
}
