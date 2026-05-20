import React, { useState } from "react";
import { motion } from "framer-motion";
import { Zap, Sun, Moon, Menu, X } from "lucide-react";
import { AnimatePresence } from "framer-motion";

import { Chart1 } from "./charts/Chart1";
import { Chart2 } from "./charts/Chart2";
import { Chart3 } from "./charts/Chart3";
import { Chart4 } from "./charts/Chart4";
import { Chart5 } from "./charts/Chart5";
import { Chart6 } from "./charts/Chart6";
import { Chart7 } from "./charts/Chart7";
import { Chart8 } from "./charts/Chart8";
import { Chart9 } from "./charts/Chart9";

import rawData from "./data/evVizData.json";
import { EVVizData, Theme } from "./types/evVizTypes";

const data = rawData as unknown as EVVizData;

function useTheme() {
  const [theme, setTheme] = useState<Theme>("dark");
  React.useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  return {
    theme,
    toggle: () => setTheme((t) => (t === "dark" ? "light" : "dark")),
  };
}

const ANCHORS = [
  { label: "Time Series", id: "chart-1" },
  { label: "World Map", id: "chart-2" },
  { label: "Box Plot", id: "chart-3" },
  { label: "GDP Bubble", id: "chart-4" },
  { label: "EV vs ICE", id: "chart-5" },
  { label: "Bar Race", id: "chart-6" },
  { label: "Heatmap", id: "chart-7" },
];

function scrollTo(id: string) {
  document
    .getElementById(id)
    ?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isDark = theme === "dark";

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Grid bg */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          pointerEvents: "none",
          zIndex: 0,
          backgroundImage: `linear-gradient(rgba(0,200,255,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,255,0.03) 1px,transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Navbar */}
      <nav
        style={{
          position: "sticky",
          top: 0,
          zIndex: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 1.5rem",
          height: 60,
          background: isDark ? "rgba(5,10,20,0.9)" : "rgba(240,244,250,0.92)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontFamily: "var(--font-d)",
            fontWeight: 800,
            fontSize: "1.1rem",
            letterSpacing: "-0.02em",
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "linear-gradient(135deg,#00C8FF,#7B2FFF)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 18px rgba(0,200,255,0.4)",
            }}
          >
            <Zap size={16} color="#fff" fill="#fff" />
          </div>
          EV<span style={{ color: "var(--accent)" }}>Explorer</span>
          <span
            style={{
              fontSize: "0.65rem",
              fontWeight: 500,
              color: "var(--text3)",
              fontFamily: "var(--font-b)",
            }}
          >
            2025
          </span>
        </div>
        <div style={{ display: "flex", gap: 2 }} className="desktop-only">
          {ANCHORS.map((a) => (
            <motion.button
              key={a.id}
              onClick={() => scrollTo(a.id)}
              whileHover={{ color: "var(--accent)" } as any}
              whileTap={{ scale: 0.96 }}
              style={{
                padding: "5px 10px",
                borderRadius: 7,
                fontSize: "0.78rem",
                fontWeight: 500,
                color: "var(--text2)",
                background: "none",
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--font-b)",
              }}
            >
              {a.label}
            </motion.button>
          ))}
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <motion.button
            onClick={toggle}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.94 }}
            style={{
              width: 36,
              height: 36,
              borderRadius: 9,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--surface2)",
              border: "1px solid var(--border)",
              color: "var(--text2)",
              cursor: "pointer",
            }}
          >
            {isDark ? <Sun size={15} /> : <Moon size={15} />}
          </motion.button>
          <motion.button
            className="mobile-only"
            onClick={() => setMobileOpen((o) => !o)}
            whileTap={{ scale: 0.94 }}
            style={{
              width: 36,
              height: 36,
              borderRadius: 9,
              display: "none",
              alignItems: "center",
              justifyContent: "center",
              background: "var(--surface2)",
              border: "1px solid var(--border)",
              color: "var(--text2)",
              cursor: "pointer",
            }}
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            style={{
              position: "fixed",
              top: 60,
              left: 0,
              right: 0,
              zIndex: 199,
              background: "var(--bg)",
              borderBottom: "1px solid var(--border)",
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: 4,
            }}
          >
            {ANCHORS.map((a) => (
              <button
                key={a.id}
                onClick={() => {
                  scrollTo(a.id);
                  setMobileOpen(false);
                }}
                style={{
                  padding: "10px 12px",
                  borderRadius: 10,
                  textAlign: "left",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  color: "var(--text)",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "var(--font-b)",
                }}
              >
                {a.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero */}
      <header
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          padding: "3rem 2rem 2rem",
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            padding: "5px 16px",
            borderRadius: 100,
            background: "rgba(0,200,255,0.1)",
            border: "1px solid rgba(0,200,255,0.28)",
            fontSize: "0.75rem",
            fontWeight: 600,
            color: "var(--accent)",
            marginBottom: "1.25rem",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <Zap size={11} fill="currentColor" /> 7 Interactive Visualizations ·
          IEA + World Bank Data
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          style={{
            fontFamily: "var(--font-d)",
            fontWeight: 800,
            fontSize: "clamp(2rem,5vw,3.5rem)",
            lineHeight: 1.05,
            letterSpacing: "-0.03em",
            marginBottom: "1rem",
          }}
        >
          An Interactive Dashboard Approach to
          <br />
          <span
            style={{
              background: "linear-gradient(135deg,#00C8FF,#7B2FFF)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            Analyzing EV Adoption Patterns
          </span>
          <br />
          <span
            style={{
              fontSize: "clamp(1.1rem,2.5vw,1.8rem)",
              fontWeight: 700,
              color: "var(--text2)",
            }}
          >
            Across 52 Countries (2010–2024)
          </span>
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.16 }}
          style={{
            color: "var(--text2)",
            fontSize: "clamp(0.9rem,2vw,1.1rem)",
            maxWidth: 580,
            margin: "0 auto 2.5rem",
            lineHeight: 1.65,
          }}
        >
          52 countries · 15 years · 7 chart types · IEA + World Bank · Fully
          interactive
        </motion.p>
        {/* KPI strip */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: "1rem",
            maxWidth: 900,
            margin: "0 auto",
          }}
        >
          {[
            {
              icon: "⚡",
              value: "17.1M",
              label: "EV Sales 2024 (tracked)",
              color: "#00C8FF",
            },
            {
              icon: "🇳🇴",
              value: "92%",
              label: "Norway EV Market Share",
              color: "#00FF88",
            },
            {
              icon: "🇨🇳",
              value: "11.3M",
              label: "China EV Sales 2024",
              color: "#FF4466",
            },
            {
              icon: "🌍",
              value: "52",
              label: "Countries in Dataset",
              color: "#FFB800",
            },
          ].map((k, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.07 }}
              whileHover={{ y: -3 }}
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                padding: "1.25rem 1.5rem",
                backdropFilter: "blur(12px)",
                position: "relative",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 2,
                  background: `linear-gradient(90deg,transparent,${k.color},transparent)`,
                }}
              />
              <div style={{ fontSize: "1.5rem", marginBottom: 6 }}>
                {k.icon}
              </div>
              <div
                style={{
                  fontFamily: "var(--font-d)",
                  fontWeight: 800,
                  fontSize: "1.6rem",
                  letterSpacing: "-0.03em",
                }}
              >
                {k.value}
              </div>
              <div
                style={{
                  fontSize: "0.78rem",
                  color: "var(--text2)",
                  marginTop: 3,
                }}
              >
                {k.label}
              </div>
            </motion.div>
          ))}
        </div>
      </header>

      {/* All 7 charts */}
      <main
        style={{
          position: "relative",
          zIndex: 1,
          maxWidth: 1400,
          margin: "0 auto",
          padding: "1rem 2rem 3rem",
          width: "100%",
        }}
      >
        <div
          style={{ display: "flex", flexDirection: "column", gap: "1.75rem" }}
        >
          <Chart1 data={data.chart1} />
          <Chart2 data={data.chart2_yearly} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(480px,1fr))",
              gap: "1.75rem",
            }}
          >
            <Chart3 data={data.chart3_yearly} />
            <Chart4 data={data.chart4} />
          </div>
          <Chart5 data={data.chart5} />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(480px,1fr))",
              gap: "1.75rem",
            }}
          >
            <Chart6 data={data.chart6} />
            <Chart7 data={data.chart7} />
          </div>
          <Chart8 data={data.chart8} />
          <Chart9 data={(data as any).chart9_lines} />
        </div>
      </main>

      <footer
        style={{
          position: "relative",
          zIndex: 1,
          borderTop: "1px solid var(--border)",
          padding: "1.5rem 2rem",
          textAlign: "center",
          color: "var(--text3)",
          fontSize: "0.78rem",
        }}
      >
        EV Data Explorer 2025 · University Data Visualization Project ·{" "}
        <a
          href="https://www.iea.org"
          target="_blank"
          rel="noreferrer"
          style={{ color: "var(--accent)", textDecoration: "none" }}
        >
          IEA
        </a>{" "}
        +{" "}
        <a
          href="https://data.worldbank.org"
          target="_blank"
          rel="noreferrer"
          style={{ color: "var(--accent)", textDecoration: "none" }}
        >
          World Bank
        </a>
      </footer>

      <style>{`
        @media(max-width:900px){ .desktop-only{display:none!important} .mobile-only{display:flex!important} }
        @media(min-width:901px){ .mobile-only{display:none!important} }
      `}</style>
    </div>
  );
}
