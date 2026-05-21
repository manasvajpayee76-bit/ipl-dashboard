import { useState } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const C = {
  bg: "#0a0a0a",
  surface: "#141414",
  card: "#1a1a1a",
  border: "rgba(255,255,255,0.08)",
  borderHover: "rgba(255,255,255,0.15)",
  text: "#f0f0f0",
  muted: "#888",
  dimmer: "#555",
  blue: "#3b82f6",
  teal: "#10d9a0",
  coral: "#f97316",
  amber: "#f59e0b",
};

const tossData = [
  { label: "Toss Winners", winRate: 47.9, color: C.blue },
  { label: "Toss Losers", winRate: 52.1, color: C.teal },
];

const phaseData = [
  { phase: "Powerplay (1–6)", winners: 53.2, losers: 46.8 },
  { phase: "Middle (7–15)", winners: 76.9, losers: 68.9 },
  { phase: "Death (16–20)", winners: 49.3, losers: 45.0 },
];

const batters = [
  { name: "F du Plessis", runs: 2718, team: "RCB" },
  { name: "Shubman Gill", runs: 2717, team: "GT" },
  { name: "KL Rahul", runs: 2712, team: "LSG" },
  { name: "V Kohli", runs: 2597, team: "RCB" },
  { name: "RD Gaikwad", runs: 2380, team: "CSK" },
];

const bowlers = [
  { name: "YS Chahal", wickets: 105, team: "RR" },
  { name: "Rashid Khan", wickets: 94, team: "GT" },
  { name: "HV Patel", wickets: 92, team: "MI" },
  { name: "K Rabada", wickets: 88, team: "PBKS" },
  { name: "Mohammed Shami", wickets: 87, team: "GT" },
];

const TossTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#222", border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 14px", fontSize: 13 }}>
      <p style={{ margin: 0, color: C.text }}><strong>{label}</strong>: {payload[0].value}% win rate</p>
    </div>
  );
};

const PhaseTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: "#222", border: `1px solid ${C.border}`, borderRadius: 8, padding: "10px 14px", fontSize: 13 }}>
      <p style={{ margin: "0 0 6px", fontWeight: 500, color: C.text }}>{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ margin: "2px 0", color: p.color }}>{p.name}: <strong>{p.value}</strong> runs</p>
      ))}
    </div>
  );
};

export default function IPLDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const tabs = ["overview", "phases", "players"];
  const tabLabels = { overview: "Toss analysis", phases: "Over phases", players: "Top performers" };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", color: C.text, padding: "1.5rem", boxSizing: "border-box" }}>

      {/* Header */}
      <div style={{ borderBottom: `1px solid ${C.border}`, paddingBottom: "1.25rem", marginBottom: "1.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: "-0.3px" }}>IPL Analytics</h1>
          <span style={{ fontSize: 11, background: "rgba(59,130,246,0.15)", color: C.blue, padding: "3px 10px", borderRadius: 20, border: `1px solid rgba(59,130,246,0.3)`, letterSpacing: "0.3px" }}>
            5 SEASONS · 2020–2024
          </span>
        </div>
        <p style={{ margin: "6px 0 0", fontSize: 13, color: C.muted }}>339 matches · 81,862 deliveries analysed</p>
      </div>

      {/* Metric cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 10, marginBottom: "1.75rem" }}>
        {[
          { label: "Total matches", value: "339", accent: C.blue },
          { label: "Toss winners' win%", value: "47.9%", accent: C.amber },
          { label: "Top batter (runs)", value: "2,718", accent: C.teal },
          { label: "Top wicket-taker", value: "105", accent: C.coral },
        ].map(({ label, value, accent }) => (
          <div key={label} style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 12, padding: "14px 16px", borderTop: `2px solid ${accent}` }}>
            <p style={{ margin: 0, fontSize: 11, color: C.muted, marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.5px" }}>{label}</p>
            <p style={{ margin: 0, fontSize: 24, fontWeight: 600, color: C.text }}>{value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 2, marginBottom: "1.5rem", background: C.surface, borderRadius: 10, padding: 4, width: "fit-content" }}>
        {tabs.map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: "7px 18px", fontSize: 13, fontWeight: activeTab === tab ? 500 : 400,
            background: activeTab === tab ? C.card : "transparent",
            border: activeTab === tab ? `1px solid ${C.border}` : "1px solid transparent",
            color: activeTab === tab ? C.text : C.muted,
            cursor: "pointer", borderRadius: 8, transition: "all 0.15s",
          }}>
            {tabLabels[tab]}
          </button>
        ))}
      </div>

      {/* Tab: Toss Analysis */}
      {activeTab === "overview" && (
        <div>
          <p style={{ fontSize: 13, color: C.muted, marginBottom: "1.25rem", marginTop: 0 }}>
            Win rate for teams that won the toss vs. those who lost it — across 5 IPL seasons.
          </p>
          <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "1.25rem" }}>
            <div style={{ height: 280 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={tossData} margin={{ top: 20, right: 30, left: 10, bottom: 10 }} barSize={80}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="label" tick={{ fontSize: 13, fill: C.muted }} axisLine={false} tickLine={false} />
                  <YAxis domain={[40, 60]} tick={{ fontSize: 12, fill: C.dimmer }} tickFormatter={v => `${v}%`} axisLine={false} tickLine={false} />
                  <Tooltip content={<TossTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                  <Bar dataKey="winRate" radius={[6, 6, 0, 0]} label={{ position: "top", fontSize: 14, fontWeight: 600, fill: C.text, formatter: v => `${v}%` }}>
                    {tossData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={{ marginTop: "1rem", padding: "14px 16px", background: "rgba(16,217,160,0.07)", borderRadius: 10, borderLeft: `3px solid ${C.teal}` }}>
            <p style={{ margin: 0, fontSize: 13, color: C.muted }}>
              <strong style={{ color: C.text }}>Insight:</strong> Teams that lose the toss actually win more often (52.1% vs 47.9%). Winning the toss is no guarantee — the game is played on the pitch, not at the coin flip.
            </p>
          </div>
        </div>
      )}

      {/* Tab: Phase Analysis */}
      {activeTab === "phases" && (
        <div>
          <p style={{ fontSize: 13, color: C.muted, marginBottom: "1.25rem", marginTop: 0 }}>
            Average runs scored per innings phase — comparing eventual match winners vs losers.
          </p>
          <div style={{ display: "flex", gap: 20, marginBottom: 12, fontSize: 12, color: C.muted }}>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: C.blue, display: "inline-block" }}></span> Winning teams
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: 2, background: "#444", display: "inline-block" }}></span> Losing teams
            </span>
          </div>
          <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "1.25rem" }}>
            <div style={{ height: 300 }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={phaseData} margin={{ top: 20, right: 20, left: 10, bottom: 10 }} barCategoryGap="30%" barGap={4}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="phase" tick={{ fontSize: 12, fill: C.muted }} axisLine={false} tickLine={false} />
                  <YAxis domain={[30, 90]} tick={{ fontSize: 12, fill: C.dimmer }} axisLine={false} tickLine={false} />
                  <Tooltip content={<PhaseTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
                  <Bar dataKey="winners" name="Winners" fill={C.blue} radius={[4, 4, 0, 0]} label={{ position: "top", fontSize: 11, fill: C.muted }} />
                  <Bar dataKey="losers" name="Losers" fill="#3a3a3a" radius={[4, 4, 0, 0]} label={{ position: "top", fontSize: 11, fill: C.dimmer }} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div style={{ marginTop: "1rem", padding: "14px 16px", background: "rgba(59,130,246,0.07)", borderRadius: 10, borderLeft: `3px solid ${C.blue}` }}>
            <p style={{ margin: 0, fontSize: 13, color: C.muted }}>
              <strong style={{ color: C.text }}>Insight:</strong> The middle overs (7–15) show the biggest gap between winners and losers (+8 runs). Teams that dominate the middle phase control the match tempo far more than in powerplay or death overs.
            </p>
          </div>
        </div>
      )}

      {/* Tab: Players */}
      {activeTab === "players" && (
        <div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>

            {/* Batters */}
            <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "1.25rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1.25rem" }}>
                <span style={{ fontSize: 16 }}>🏏</span>
                <h2 style={{ margin: 0, fontSize: 14, fontWeight: 500, color: C.text }}>Top run-scorers</h2>
              </div>
              {batters.map((b, i) => {
                const pct = Math.round((b.runs / batters[0].runs) * 100);
                return (
                  <div key={b.name} style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 11, color: C.dimmer, width: 16, textAlign: "right" }}>#{i + 1}</span>
                        <div>
                          <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: C.text }}>{b.name}</p>
                          <p style={{ margin: 0, fontSize: 11, color: C.muted }}>{b.team}</p>
                        </div>
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: C.blue }}>{b.runs.toLocaleString()}</span>
                    </div>
                    <div style={{ height: 3, background: "#2a2a2a", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${C.blue}, rgba(59,130,246,0.5))`, borderRadius: 2 }} />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bowlers */}
            <div style={{ background: C.surface, border: `1px solid ${C.border}`, borderRadius: 12, padding: "1.25rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1.25rem" }}>
                <span style={{ fontSize: 16 }}>⚡</span>
                <h2 style={{ margin: 0, fontSize: 14, fontWeight: 500, color: C.text }}>Top wicket-takers</h2>
              </div>
              {bowlers.map((b, i) => {
                const pct = Math.round((b.wickets / bowlers[0].wickets) * 100);
                return (
                  <div key={b.name} style={{ marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontSize: 11, color: C.dimmer, width: 16, textAlign: "right" }}>#{i + 1}</span>
                        <div>
                          <p style={{ margin: 0, fontSize: 13, fontWeight: 500, color: C.text }}>{b.name}</p>
                          <p style={{ margin: 0, fontSize: 11, color: C.muted }}>{b.team}</p>
                        </div>
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: C.teal }}>{b.wickets}</span>
                    </div>
                    <div style={{ height: 3, background: "#2a2a2a", borderRadius: 2, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: `${pct}%`, background: `linear-gradient(90deg, ${C.teal}, rgba(16,217,160,0.5))`, borderRadius: 2 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Surprise insight */}
          <div style={{ padding: "14px 16px", background: "rgba(249,115,22,0.07)", borderRadius: 10, borderLeft: `3px solid ${C.coral}` }}>
            <p style={{ margin: 0, fontSize: 13, color: C.muted }}>
              <strong style={{ color: C.text }}>The surprise finding:</strong> Toss losers win more games than toss winners — yet captains still overwhelmingly choose to field first, suggesting the conventional T20 wisdom of "chase is easier" hasn't actually translated into results over these 5 seasons.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
