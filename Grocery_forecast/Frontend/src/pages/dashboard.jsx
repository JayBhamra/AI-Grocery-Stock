console.log("✅ DASHBOARD RUNNING");

import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const storeKey = "Store ID";
const productKey = "Product ID";
const categoryKey = "Category";

export default function Dashboard() {
  const nav = useNavigate();

  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [storeId, setStoreId] = useState("");
  const [productId, setProductId] = useState("");

  // Prediction UI
  const [horizonDays, setHorizonDays] = useState(7);
  const [prediction, setPrediction] = useState(null);

  useEffect(() => {
  async function load() {
    try {
      setLoading(true);
      setErr("");

      const res = await fetch("http://localhost:5000/data");
      if (!res.ok) throw new Error(`Backend error: ${res.status}`);

      const data = await res.json();
      const arr = Array.isArray(data) ? data : [];

      setRows(arr);

      // ✅ Debug: see what the backend actually returned
      console.log("ROWS LENGTH:", arr.length);
      console.log("FIRST ROW:", arr[0]);
      console.log("FIRST ROW KEYS:", arr[0] ? Object.keys(arr[0]) : []);

    } catch (e) {
      setErr(String(e?.message || e));
      console.error("FETCH ERROR:", e);
    } finally {
      setLoading(false);
    }
  }

  load();
}, []);

  const stores = useMemo(() => {
    const s = new Set();
    rows.forEach((r) => s.add(String(r.storeId ?? r["Store ID"] ?? r.store_id ?? "")));
    return Array.from(s).filter(Boolean).sort((a, b) => Number(a) - Number(b));
  }, [rows]);

  const products = useMemo(() => {
    const s = new Set();
    rows.forEach((r) => {
      const sid = String(r.storeId ?? r["Store ID"] ?? r.store_id ?? "");
      if (storeId && sid !== storeId) return;
      s.add(String(r.productId ?? r["Product ID"] ?? r.product_id ?? ""));
    });
    return Array.from(s).filter(Boolean).sort((a, b) => Number(a) - Number(b));
  }, [rows, storeId]);

  const filtered = useMemo(() => {
    return rows.filter((r) => {
      const sid = String(r.storeId ?? r["Store ID"] ?? r.store_id ?? "");
      const pid = String(r.productId ?? r["Product ID"] ?? r.product_id ?? "");
      const okStore = storeId ? sid === storeId : true;
      const okProd = productId ? pid === productId : true;
      return okStore && okProd;
    });
  }, [rows, storeId, productId]);

  const latestStock = useMemo(() => {
    // Try best-effort to read inventory level from the most recent row in filtered data
    if (filtered.length === 0) return null;
    const last = filtered[filtered.length - 1];
    const stock = last.inventoryLevel ?? last["Inventory Level"] ?? last.inventory_level ?? null;
    return stock !== null && stock !== undefined ? Number(stock) : null;
  }, [filtered]);

  function getUnitsSold(r) {
    const v = r.unitsSold ?? r["Units Sold"] ?? r.units_sold ?? null;
    return v !== null && v !== undefined ? Number(v) : null;
  }

  function predictBaseline() {
    // Baseline: forecast = average of last 7 days * horizon
    // safety buffer = 10% of forecast (simple + defendable)
    // recommended_order = forecast + buffer - current_stock
    const series = filtered
      .map(getUnitsSold)
      .filter((v) => typeof v === "number" && !Number.isNaN(v));

    if (series.length < 7) {
      setPrediction({
        error: "Not enough history for baseline (need at least 7 rows for this store/product).",
      });
      return;
    }

    const last7 = series.slice(-7);
    const avg = last7.reduce((a, b) => a + b, 0) / last7.length;

    const horizon = Number(horizonDays) || 7;
    const forecast = avg * horizon;
    const buffer = forecast * 0.1;

    const currentStock = latestStock ?? 0;
    const recommended = Math.max(0, Math.ceil(forecast + buffer - currentStock));

    setPrediction({
      method: "Baseline (7-day average)",
      horizonDays: horizon,
      avgDailySales: avg,
      forecastDemand: forecast,
      safetyBuffer: buffer,
      currentStock,
      recommendedOrder: recommended,
    });
  }

  return (
    <div style={styles.page}>
      <header style={styles.header}>
        <div style={styles.titleWrap}>
          <h1 style={styles.title}>Dashboard</h1>
          <p style={styles.subtitle}>MongoDB data + stock recommendation (baseline)</p>
        </div>

        <div style={styles.headerBtns}>
          <button style={styles.navBtn} onClick={() => nav("/welcome")}>Welcome</button>
          <button style={styles.navBtn} onClick={() => nav("/")}>Logout</button>
        </div>
      </header>

      <section style={styles.controls}>
        <div style={styles.control}>
          <label style={styles.label}>Store</label>
          <select style={styles.select} value={storeId} onChange={(e) => setStoreId(e.target.value)}>
            <option value="">All stores</option>
            {stores.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div style={styles.control}>
          <label style={styles.label}>Product</label>
          <select
            style={styles.select}
            value={productId}
            onChange={(e) => setProductId(e.target.value)}
          >
            <option value="">All products</option>
            {products.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div style={styles.control}>
          <label style={styles.label}>Horizon (days)</label>
          <input
            style={styles.input}
            type="number"
            min="1"
            max="60"
            value={horizonDays}
            onChange={(e) => setHorizonDays(e.target.value)}
          />
        </div>

        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <button style={styles.primaryBtn} onClick={predictBaseline} disabled={filtered.length === 0}>
            Predict stock needed
          </button>
        </div>
      </section>

      <section style={styles.kpis}>
        <div style={styles.kpi}>
          <div style={styles.kpiLabel}>Rows loaded</div>
          <div style={styles.kpiValue}>{rows.length}</div>
        </div>
        <div style={styles.kpi}>
          <div style={styles.kpiLabel}>Rows (filtered)</div>
          <div style={styles.kpiValue}>{filtered.length}</div>
        </div>
        <div style={styles.kpi}>
          <div style={styles.kpiLabel}>Latest stock (filtered)</div>
          <div style={styles.kpiValue}>{latestStock ?? "—"}</div>
        </div>
      </section>

      {prediction && (
        <section style={styles.predCard}>
          {prediction.error ? (
            <div style={styles.errorBox}>{prediction.error}</div>
          ) : (
            <>
              <h2 style={styles.predTitle}>Recommendation</h2>
              <div style={styles.predGrid}>
                <div>
                  <div style={styles.predLabel}>Method</div>
                  <div style={styles.predValue}>{prediction.method}</div>
                </div>
                <div>
                  <div style={styles.predLabel}>Horizon</div>
                  <div style={styles.predValue}>{prediction.horizonDays} days</div>
                </div>
                <div>
                  <div style={styles.predLabel}>Avg daily sales (last 7)</div>
                  <div style={styles.predValue}>{prediction.avgDailySales.toFixed(2)}</div>
                </div>
                <div>
                  <div style={styles.predLabel}>Forecast demand</div>
                  <div style={styles.predValue}>{prediction.forecastDemand.toFixed(0)}</div>
                </div>
                <div>
                  <div style={styles.predLabel}>Safety buffer (10%)</div>
                  <div style={styles.predValue}>{prediction.safetyBuffer.toFixed(0)}</div>
                </div>
                <div>
                  <div style={styles.predLabel}>Current stock</div>
                  <div style={styles.predValue}>{prediction.currentStock}</div>
                </div>
                <div style={{ gridColumn: "1 / -1" }}>
                  <div style={styles.predLabel}>Recommended order</div>
                  <div style={styles.bigNumber}>{prediction.recommendedOrder}</div>
                </div>
              </div>
            </>
          )}
        </section>
      )}

      <section style={styles.tableCard}>
        <div style={styles.tableHead}>
          <h2 style={styles.tableTitle}>Data preview</h2>
          <div style={styles.smallMuted}>
            Backend: <span style={{ opacity: 0.95 }}>http://localhost:5000/data</span>
          </div>
        </div>

        {loading && <div style={styles.smallMuted}>Loading…</div>}
        {err && <div style={styles.errorBox}>{err}</div>}

        {!loading && !err && (
          <div style={styles.tableWrap}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Date</th>
                  <th style={styles.th}>Store</th>
                  <th style={styles.th}>Product</th>
                  <th style={styles.th}>Category</th>
                  <th style={styles.th}>Stock</th>
                  <th style={styles.th}>Sold</th>
                </tr>
              </thead>
              <tbody>
                {filtered.slice(0, 50).map((r, i) => (
                  <tr key={r._id ?? i}>
                    <td style={styles.td}>{String(r.date ?? r.Date ?? "—")}</td>
                    <td style={styles.td}>{String(r.storeId ?? r["Store ID"] ?? r.store_id ?? "—")}</td>
                    <td style={styles.td}>{String(r.productId ?? r["Product ID"] ?? r.product_id ?? "—")}</td>
                    <td style={styles.td}>{String(r.category ?? r.Category ?? "—")}</td>
                    <td style={styles.td}>{String(r.inventoryLevel ?? r["Inventory Level"] ?? r.inventory_level ?? "—")}</td>
                    <td style={styles.td}>{String(getUnitsSold(r) ?? "—")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    background: "#0b1020",
    color: "rgba(255,255,255,0.92)",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Arial, "Helvetica Neue", Helvetica, sans-serif',
    padding: "22px 0 50px",
  },
  header: {
    width: "min(1100px, 92vw)",
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 12,
    paddingBottom: 14,
  },
  titleWrap: { display: "grid", gap: 4 },
  title: { margin: 0, fontSize: 26, letterSpacing: -0.4 },
  subtitle: { margin: 0, color: "rgba(255,255,255,0.7)", fontSize: 13 },

  headerBtns: { display: "flex", gap: 10, flexWrap: "wrap" },
  navBtn: {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.14)",
    color: "rgba(255,255,255,0.85)",
    padding: "10px 12px",
    borderRadius: 12,
    cursor: "pointer",
  },

  controls: {
    width: "min(1100px, 92vw)",
    margin: "0 auto",
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: 12,
    padding: 14,
    borderRadius: 18,
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.14)",
    boxShadow: "0 18px 60px rgba(0,0,0,0.35)",
  },
  control: { display: "grid", gap: 6 },
  label: { fontSize: 12, color: "rgba(255,255,255,0.7)" },
  select: {
    padding: "10px 10px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.05)",
    color: "rgba(255,255,255,0.9)",
    outline: "none",
  },
  input: {
    padding: "10px 10px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.05)",
    color: "rgba(255,255,255,0.9)",
    outline: "none",
  },
  primaryBtn: {
    width: "100%",
    padding: "11px 12px",
    borderRadius: 14,
    border: "1px solid transparent",
    background:
      "linear-gradient(135deg, rgba(120,255,180,0.95), rgba(0,180,255,0.92))",
    color: "#071021",
    fontWeight: 800,
    cursor: "pointer",
  },

  kpis: {
    width: "min(1100px, 92vw)",
    margin: "12px auto 0",
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
  },
  kpi: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 18,
    padding: 14,
  },
  kpiLabel: { fontSize: 12, color: "rgba(255,255,255,0.7)" },
  kpiValue: { fontSize: 22, marginTop: 6, letterSpacing: -0.2 },

  predCard: {
    width: "min(1100px, 92vw)",
    margin: "12px auto 0",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 18,
    padding: 16,
  },
  predTitle: { margin: "0 0 12px", fontSize: 16 },
  predGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 12,
  },
  predLabel: { fontSize: 12, color: "rgba(255,255,255,0.7)" },
  predValue: { fontSize: 15, marginTop: 4 },
  bigNumber: { fontSize: 34, fontWeight: 900, letterSpacing: -0.6, marginTop: 6 },

  tableCard: {
    width: "min(1100px, 92vw)",
    margin: "12px auto 0",
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.14)",
    borderRadius: 18,
    padding: 16,
  },
  tableHead: { display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, flexWrap: "wrap" },
  tableTitle: { margin: 0, fontSize: 16 },
  smallMuted: { color: "rgba(255,255,255,0.65)", fontSize: 12 },

  tableWrap: { overflowX: "auto", marginTop: 10 },
  table: { width: "100%", borderCollapse: "collapse" },
  th: {
    textAlign: "left",
    fontSize: 12,
    color: "rgba(255,255,255,0.7)",
    padding: "10px 8px",
    borderBottom: "1px solid rgba(255,255,255,0.14)",
    whiteSpace: "nowrap",
  },
  td: {
    padding: "10px 8px",
    borderBottom: "1px solid rgba(255,255,255,0.10)",
    fontSize: 13,
    whiteSpace: "nowrap",
  },

  errorBox: {
    marginTop: 8,
    padding: "10px 12px",
    borderRadius: 12,
    background: "rgba(248,113,113,0.12)",
    border: "1px solid rgba(248,113,113,0.35)",
    color: "rgba(255,255,255,0.92)",
    fontSize: 13,
  },
};
