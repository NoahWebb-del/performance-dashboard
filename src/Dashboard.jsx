import { useState, useEffect } from "react";

const metrics = [
  {
    label: "Total Spend",
    value: "$284,920",
    change: "+4.2%",
    positive: false,
    icon: "💰",
    sub: "vs last 30 days",
    color: "#4A90D9",
  },
  {
    label: "Clicks",
    value: "1,284,301",
    change: "+12.7%",
    positive: true,
    icon: "🖱️",
    sub: "vs last 30 days",
    color: "#48BB78",
  },
  {
    label: "Avg. CPC",
    value: "$2.14",
    change: "-8.3%",
    positive: true,
    icon: "📉",
    sub: "vs last 30 days",
    color: "#48BB78",
  },
  {
    label: "Conversions",
    value: "8,847",
    change: "+19.4%",
    positive: true,
    icon: "✅",
    sub: "vs last 30 days",
    color: "#48BB78",
  },
  {
    label: "Cost / Conv.",
    value: "$32.21",
    change: "-13.1%",
    positive: true,
    icon: "🎯",
    sub: "vs last 30 days",
    color: "#48BB78",
  },
  {
    label: "Closed ROAS",
    value: "4.82x",
    change: "+0.6x",
    positive: true,
    icon: "📈",
    sub: "vs last 30 days",
    color: "#48BB78",
  },
];

const timeframes = ["Last 30 Days", "Month to Date", "Month over Month", "MoM vs Last Year"];

const teamStats = [
  { name: "Delaney Hoag", accounts: 42, spend: "$58,240", roas: "5.1x", health: 92 },
  { name: "Noah Webb", accounts: 38, spend: "$61,880", roas: "4.6x", health: 88 },
  { name: "Kristen Young", accounts: 45, spend: "$54,100", roas: "4.9x", health: 95 },
  { name: "Mia Napoli", accounts: 40, spend: "$52,700", roas: "4.7x", health: 85 },
  { name: "Mike Laura", accounts: 44, spend: "$58,000", roas: "4.8x", health: 90 },
  { name: "Jacob Wright", accounts: 36, spend: "$48,200", roas: "5.2x", health: 94 },
];

function HealthBar({ value }) {
  const color = value >= 90 ? "#48BB78" : value >= 80 ? "#ECC94B" : "#FC8181";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <div style={{
        flex: 1, height: "6px", background: "rgba(255,255,255,0.1)",
        borderRadius: "3px", overflow: "hidden"
      }}>
        <div style={{
          width: `${value}%`, height: "100%",
          background: color, borderRadius: "3px",
          transition: "width 1s ease"
        }} />
      </div>
      <span style={{ fontSize: "12px", color, fontWeight: 600, minWidth: "32px" }}>{value}%</span>
    </div>
  );
}

export default function Dashboard() {
  const [activeTimeframe, setActiveTimeframe] = useState("Last 30 Days");
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    setTimeout(() => setAnimated(true), 100);
  }, []);

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
      background: "#0D1117",
      minHeight: "100vh",
      color: "#E2E8F0",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #0D1117 0%, #1a2744 50%, #0D1117 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "24px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "4px" }}>
            <div style={{
              width: "8px", height: "8px", borderRadius: "50%",
              background: "#48BB78",
              boxShadow: "0 0 8px #48BB78",
              animation: "pulse 2s infinite"
            }} />
            <span style={{ fontSize: "11px", letterSpacing: "2px", color: "#48BB78", fontWeight: 600, textTransform: "uppercase" }}>
              Live Data
            </span>
          </div>
          <h1 style={{
            margin: 0, fontSize: "24px", fontWeight: 700,
            background: "linear-gradient(135deg, #fff 0%, #94a3b8 100%)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
          }}>
            Performance Marketing Overview
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#64748b" }}>
            270 active accounts · Updated today
          </p>
        </div>

        {/* Timeframe Selector */}
        <div style={{
          display: "flex", gap: "4px",
          background: "rgba(255,255,255,0.05)",
          borderRadius: "10px", padding: "4px",
          border: "1px solid rgba(255,255,255,0.08)"
        }}>
          {timeframes.map(tf => (
            <button
              key={tf}
              onClick={() => setActiveTimeframe(tf)}
              style={{
                padding: "7px 14px",
                borderRadius: "7px",
                border: "none",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: 600,
                transition: "all 0.2s ease",
                background: activeTimeframe === tf
                  ? "linear-gradient(135deg, #1e3a5f, #2563eb)"
                  : "transparent",
                color: activeTimeframe === tf ? "#fff" : "#64748b",
                boxShadow: activeTimeframe === tf ? "0 2px 8px rgba(37,99,235,0.3)" : "none",
              }}
            >
              {tf}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: "28px 32px" }}>

        {/* Stat Cards Row */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(6, 1fr)",
          gap: "12px",
          marginBottom: "28px",
        }}>
          {metrics.map((m, i) => (
            <div
              key={m.label}
              style={{
                background: "linear-gradient(145deg, #161b27, #1e2535)",
                borderRadius: "14px",
                padding: "20px 16px",
                border: "1px solid rgba(255,255,255,0.06)",
                position: "relative",
                overflow: "hidden",
                opacity: animated ? 1 : 0,
                transform: animated ? "translateY(0)" : "translateY(16px)",
                transition: `all 0.5s ease ${i * 0.07}s`,
                boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
              }}
            >
              {/* Accent line */}
              <div style={{
                position: "absolute", top: 0, left: 0, right: 0,
                height: "2px",
                background: `linear-gradient(90deg, ${m.color}88, transparent)`,
              }} />

              <div style={{ fontSize: "20px", marginBottom: "10px" }}>{m.icon}</div>
              <div style={{ fontSize: "11px", color: "#64748b", fontWeight: 600, letterSpacing: "0.5px", marginBottom: "6px", textTransform: "uppercase" }}>
                {m.label}
              </div>
              <div style={{ fontSize: "22px", fontWeight: 700, color: "#f1f5f9", marginBottom: "8px", letterSpacing: "-0.5px" }}>
                {m.value}
              </div>
              <div style={{
                display: "inline-flex", alignItems: "center", gap: "4px",
                padding: "3px 8px", borderRadius: "6px",
                background: m.positive ? "rgba(72,187,120,0.12)" : "rgba(252,129,129,0.12)",
                color: m.positive ? "#48BB78" : "#FC8181",
                fontSize: "11px", fontWeight: 700,
              }}>
                {m.positive ? "▲" : "▼"} {m.change}
              </div>
              <div style={{ fontSize: "10px", color: "#475569", marginTop: "6px" }}>{m.sub}</div>
            </div>
          ))}
        </div>

        {/* Two column section */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "28px" }}>

          {/* Needs Attention */}
          <div style={{
            background: "linear-gradient(145deg, #161b27, #1e2535)",
            borderRadius: "14px",
            border: "1px solid rgba(252,129,129,0.2)",
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
          }}>
            <div style={{
              padding: "16px 20px",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
              display: "flex", alignItems: "center", justifyContent: "space-between"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "14px" }}>🔴</span>
                <span style={{ fontWeight: 700, fontSize: "14px" }}>Needs Attention</span>
              </div>
              <span style={{
                background: "rgba(252,129,129,0.15)", color: "#FC8181",
                padding: "2px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 700
              }}>3 accounts</span>
            </div>
            <div style={{ padding: "12px 20px" }}>
              {["Bradham Comfort Services", "Ultimate Air, Inc.", "Metz Air Control"].map((name, i) => (
                <div key={name} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "10px 0",
                  borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.04)" : "none"
                }}>
                  <span style={{ fontSize: "13px", color: "#cbd5e1" }}>{name}</span>
                  <span style={{
                    padding: "2px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: 600,
                    background: i === 0 ? "rgba(252,129,129,0.15)" : "rgba(236,201,75,0.15)",
                    color: i === 0 ? "#FC8181" : "#ECC94B"
                  }}>
                    {i === 0 ? "🔴 Red" : "🟡 Yellow"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Ending Soon */}
          <div style={{
            background: "linear-gradient(145deg, #161b27, #1e2535)",
            borderRadius: "14px",
            border: "1px solid rgba(236,201,75,0.2)",
            overflow: "hidden",
            boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
          }}>
            <div style={{
              padding: "16px 20px",
              borderBottom: "1px solid rgba(255,255,255,0.05)",
              display: "flex", alignItems: "center", justifyContent: "space-between"
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "14px" }}>📅</span>
                <span style={{ fontWeight: 700, fontSize: "14px" }}>Ending Soon (30 Days)</span>
              </div>
              <span style={{
                background: "rgba(236,201,75,0.15)", color: "#ECC94B",
                padding: "2px 10px", borderRadius: "20px", fontSize: "11px", fontWeight: 700
              }}>12 accounts</span>
            </div>
            <div style={{ padding: "12px 20px" }}>
              {[
                { name: "Pruitt Mechanical Services", date: "May 7", specialist: "Delaney" },
                { name: "Urgent AC", date: "May 10", specialist: "Kristen" },
                { name: "Roberts Air, LLC", date: "May 10", specialist: "Delaney" },
                { name: "Temperature Control Solutions", date: "May 3", specialist: "Jacob" },
              ].map((item, i) => (
                <div key={item.name} style={{
                  display: "flex", alignItems: "center", justifyContent: "space-between",
                  padding: "10px 0",
                  borderBottom: i < 3 ? "1px solid rgba(255,255,255,0.04)" : "none"
                }}>
                  <div>
                    <div style={{ fontSize: "13px", color: "#cbd5e1" }}>{item.name}</div>
                    <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>{item.specialist}</div>
                  </div>
                  <span style={{
                    padding: "2px 10px", borderRadius: "6px", fontSize: "11px", fontWeight: 600,
                    background: "rgba(236,201,75,0.12)", color: "#ECC94B"
                  }}>Ends {item.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Specialist Portfolio Table */}
        <div style={{
          background: "linear-gradient(145deg, #161b27, #1e2535)",
          borderRadius: "14px",
          border: "1px solid rgba(255,255,255,0.06)",
          overflow: "hidden",
          boxShadow: "0 4px 24px rgba(0,0,0,0.3)",
        }}>
          <div style={{
            padding: "16px 24px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            display: "flex", alignItems: "center", gap: "8px"
          }}>
            <span style={{ fontSize: "14px" }}>👥</span>
            <span style={{ fontWeight: 700, fontSize: "14px" }}>Portfolio by Specialist</span>
          </div>
          <div style={{ padding: "0 8px 8px" }}>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                  {["Specialist", "Accounts", "Total Spend", "Avg. ROAS", "Portfolio Health"].map(h => (
                    <th key={h} style={{
                      padding: "12px 16px", textAlign: "left",
                      fontSize: "11px", color: "#64748b", fontWeight: 600,
                      letterSpacing: "0.5px", textTransform: "uppercase"
                    }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {teamStats.map((s, i) => (
                  <tr key={s.name} style={{
                    borderBottom: i < teamStats.length - 1 ? "1px solid rgba(255,255,255,0.04)" : "none",
                    transition: "background 0.15s ease",
                  }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(255,255,255,0.03)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    <td style={{ padding: "14px 16px", fontSize: "13px", fontWeight: 600, color: "#e2e8f0" }}>{s.name}</td>
                    <td style={{ padding: "14px 16px", fontSize: "13px", color: "#94a3b8" }}>{s.accounts}</td>
                    <td style={{ padding: "14px 16px", fontSize: "13px", color: "#94a3b8" }}>{s.spend}</td>
                    <td style={{ padding: "14px 16px" }}>
                      <span style={{
                        padding: "3px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: 700,
                        background: "rgba(72,187,120,0.12)", color: "#48BB78"
                      }}>{s.roas}</span>
                    </td>
                    <td style={{ padding: "14px 16px", minWidth: "160px" }}>
                      <HealthBar value={s.health} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
