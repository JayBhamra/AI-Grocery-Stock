console.log("✅ WELCOME RUNNING");

import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const nav = useNavigate();

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.brand} onClick={() => nav("/welcome")} role="button" tabIndex={0}>
          <div style={styles.logo} aria-hidden="true" />
          <div>
            <div style={styles.brandTitle}>StockWise</div>
            <div style={styles.brandSub}>AI stock forecasting • food waste reduction</div>
          </div>
        </div>

        <nav style={styles.nav}>
          <button style={styles.navBtn} onClick={() => nav("/welcome")}>Home</button>
          <button style={styles.navBtn} onClick={() => nav("/dashboard")}>Dashboard</button>
          <button style={styles.navBtn} onClick={() => nav("/")}>Logout</button>
        </nav>
      </header>

      <main style={styles.hero}>
        <section style={styles.card}>
          <div style={styles.badges}>
            <span style={styles.badge}>Forecast demand</span>
            <span style={styles.badge}>Reduce waste</span>
            <span style={styles.badge}>Support food banks</span>
          </div>

          <h1 style={styles.headline}>Predict smarter stock, waste less food.</h1>

          <p style={styles.subhead}>
            StockWise is a prototype dashboard that uses machine learning to forecast grocery demand,
            highlight potential stockouts or surplus, and support responsible redistribution decisions.
          </p>

          <div style={styles.ctaRow}>
            <button style={styles.primaryBtn} onClick={() => nav("/dashboard")}>
              Open Dashboard →
            </button>
            <button
              style={styles.secondaryBtn}
              onClick={() => window.scrollTo({ top: 900, behavior: "smooth" })}
            >
              See how it works
            </button>
          </div>

          <div style={styles.steps}>
            <div style={styles.stepCard}>
              <h3 style={styles.stepTitle}>1) Data in</h3>
              <p style={styles.stepText}>
                Daily sales + inventory history (multi-store), with optional context like promotions and holidays.
              </p>
            </div>

            <div style={styles.stepCard}>
              <h3 style={styles.stepTitle}>2) AI predicts</h3>
              <p style={styles.stepText}>
                Forecasts short-term demand using time-series features (lags, rolling averages, seasonality).
              </p>
            </div>

            <div style={styles.stepCard}>
              <h3 style={styles.stepTitle}>3) Actions out</h3>
              <p style={styles.stepText}>
                Flags items at risk of stockout or surplus, helping reduce waste and plan redistribution.
              </p>
            </div>
          </div>
        </section>

        <aside style={styles.side}>
          <div style={styles.metric}>
            <div style={styles.metricTop}>
              <span style={styles.metricLabel}>Prediction horizon</span>
              <span style={styles.pill}>7–28 days</span>
            </div>
            <div style={styles.metricValue}>Demand Forecasting</div>
          </div>

          <div style={styles.metric}>
            <div style={styles.metricTop}>
              <span style={styles.metricLabel}>Risk indicators</span>
              <span style={styles.pill}>Surplus / Stockout</span>
            </div>
            <div style={styles.metricValue}>Decision Support</div>
          </div>

          <div style={styles.metric}>
            <div style={styles.metricTop}>
              <span style={styles.metricLabel}>UN SDG alignment</span>
              <span style={styles.pill}>SDG 12</span>
            </div>
            <div style={styles.metricValue}>Responsible Consumption</div>
          </div>

          <div style={styles.metric}>
            <div style={styles.metricTop}>
              <span style={styles.metricLabel}>Data privacy</span>
              <span style={styles.pill}>No personal data</span>
            </div>
            <div style={styles.metricValue}>Ethics-first</div>
          </div>
        </aside>
      </main>

      <section style={styles.features}>
        <div style={styles.featureCard}>
          <h3 style={styles.featureTitle}>Forecast by store & product</h3>
          <p style={styles.featureText}>
            Select a store and product/category to view predicted demand and trends.
          </p>
        </div>

        <div style={styles.featureCard}>
          <h3 style={styles.featureTitle}>Explainable indicators</h3>
          <p style={styles.featureText}>
            Simple confidence notes to help interpret predictions without over-trusting the AI.
          </p>
        </div>

        <div style={styles.featureCard}>
          <h3 style={styles.featureTitle}>Surplus for redistribution</h3>
          <p style={styles.featureText}>
            Flags potential surplus items so they can be considered for donation workflows (future work).
          </p>
        </div>
      </section>

      <footer style={styles.footer}>
        <span>© 2026 StockWise • Final Year Project Prototype</span>
        <span style={styles.footerRight}>
          <button style={styles.footerLink} onClick={() => nav("/welcome")}>Home</button>
          <span style={{ opacity: 0.6 }}>·</span>
          <button style={styles.footerLink} onClick={() => nav("/dashboard")}>Dashboard</button>
        </span>
      </footer>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    margin: 0,
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, "Helvetica Neue", Helvetica, sans-serif',
    background:
      "radial-gradient(1100px 600px at 20% 10%, rgba(0,180,255,0.20), transparent 55%)," +
      "radial-gradient(900px 520px at 80% 0%, rgba(120,255,180,0.18), transparent 50%)," +
      "radial-gradient(900px 600px at 60% 100%, rgba(255,180,120,0.12), transparent 55%)," +
      "#0b1020",
    color: "rgba(255,255,255,0.92)",
    padding: "26px 0 50px",
  },
  header: {
    width: "min(1100px, 92vw)",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    paddingBottom: 10,
  },
  brand: { display: "flex", alignItems: "center", gap: 12, cursor: "pointer" },
  logo: {
    width: 38,
    height: 38,
    borderRadius: 12,
    background:
      "linear-gradient(135deg, rgba(0,180,255,0.85), rgba(120,255,180,0.85))",
    boxShadow: "0 10px 30px rgba(0,180,255,0.15)",
  },
  brandTitle: { fontSize: 16, fontWeight: 700, letterSpacing: 0.4 },
  brandSub: { fontSize: 12, color: "rgba(255,255,255,0.7)" },
  nav: { display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "flex-end" },
  navBtn: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.14)",
    color: "rgba(255,255,255,0.85)",
    padding: "10px 12px",
    borderRadius: 12,
    cursor: "pointer",
  },
  hero: {
    width: "min(1100px, 92vw)",
    margin: "16px auto 0",
    display: "grid",
    gridTemplateColumns: "1.15fr 0.85fr",
    gap: 18,
    alignItems: "stretch",
  },
  card: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 18,
    padding: 22,
    boxShadow: "0 18px 60px rgba(0,0,0,0.45)",
    backdropFilter: "blur(10px)",
  },
  badges: { display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 10 },
  badge: {
    fontSize: 12,
    padding: "8px 10px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.05)",
    color: "rgba(255,255,255,0.85)",
  },
  headline: {
    fontSize: "clamp(28px, 3.6vw, 44px)",
    lineHeight: 1.05,
    margin: "6px 0 12px",
    letterSpacing: -0.6,
  },
  subhead: {
    color: "rgba(255,255,255,0.7)",
    fontSize: 15,
    lineHeight: 1.6,
    margin: "0 0 18px",
    maxWidth: "62ch",
  },
  ctaRow: { display: "flex", gap: 12, flexWrap: "wrap", marginTop: 10 },
  primaryBtn: {
    background:
      "linear-gradient(135deg, rgba(120,255,180,0.95), rgba(0,180,255,0.92))",
    border: "1px solid transparent",
    color: "#071021",
    padding: "12px 14px",
    borderRadius: 14,
    fontWeight: 700,
    cursor: "pointer",
  },
  secondaryBtn: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.14)",
    color: "rgba(255,255,255,0.92)",
    padding: "12px 14px",
    borderRadius: 14,
    fontWeight: 700,
    cursor: "pointer",
  },
  steps: {
    marginTop: 18,
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 14,
  },
  stepCard: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 16,
    padding: 14,
  },
  stepTitle: { margin: "2px 0 8px", fontSize: 15 },
  stepText: { margin: 0, fontSize: 13, lineHeight: 1.55, color: "rgba(255,255,255,0.7)" },
  side: { display: "grid", gap: 12 },
  metric: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 18,
    padding: 16,
    boxShadow: "0 18px 60px rgba(0,0,0,0.35)",
    backdropFilter: "blur(10px)",
  },
  metricTop: { display: "flex", justifyContent: "space-between", gap: 10 },
  metricLabel: { fontSize: 13, color: "rgba(255,255,255,0.7)" },
  metricValue: { fontSize: 20, marginTop: 8, letterSpacing: -0.2 },
  pill: {
    fontSize: 12,
    padding: "6px 10px",
    borderRadius: 999,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.05)",
    color: "rgba(255,255,255,0.82)",
    whiteSpace: "nowrap",
  },

  features: {
    width: "min(1100px, 92vw)",
    margin: "18px auto 0",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 16,
  },
  featureCard: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 18,
    padding: 16,
    boxShadow: "0 18px 60px rgba(0,0,0,0.35)",
    backdropFilter: "blur(10px)",
  },
  featureTitle: { margin: "2px 0 8px", fontSize: 15 },
  featureText: { margin: 0, fontSize: 13, lineHeight: 1.55, color: "rgba(255,255,255,0.7)" },

  footer: {
    width: "min(1100px, 92vw)",
    margin: "18px auto 0",
    color: "rgba(255,255,255,0.55)",
    fontSize: 12,
    display: "flex",
    flexWrap: "wrap",
    gap: 10,
    justifyContent: "space-between",
    alignItems: "center",
    padding: "10px 2px 0",
  },
  footerRight: { display: "flex", gap: 10, alignItems: "center" },
  footerLink: {
    background: "transparent",
    border: "none",
    color: "rgba(255,255,255,0.65)",
    cursor: "pointer",
    padding: 0,
  },
};
