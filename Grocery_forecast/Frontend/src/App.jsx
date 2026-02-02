import { useMemo, useState } from "react";
import "./App.css";

const mockKpis = {
  storeName: "Demo Store (Single Store)",
  lastUpdated: "27 Jan 2026, 18:00",
  totalItems: 128,
  highRiskItems: 14,
  estimatedWastePreventedKg: 42.5,
};

const mockItems = [
  { id: 1, name: "Milk 2L", category: "Dairy", stock: 40, predictedDemand7d: 18, surplusUnits7d: 22, risk: 0.72 },
  { id: 2, name: "Chicken Breast 500g", category: "Meat", stock: 25, predictedDemand7d: 20, surplusUnits7d: 5, risk: 0.31 },
  { id: 3, name: "Bananas (bunch)", category: "Fruit", stock: 60, predictedDemand7d: 25, surplusUnits7d: 35, risk: 0.84 },
  { id: 4, name: "Bread Loaf", category: "Bakery", stock: 30, predictedDemand7d: 28, surplusUnits7d: 2, risk: 0.15 },
  { id: 5, name: "Yogurt 4-pack", category: "Dairy", stock: 50, predictedDemand7d: 15, surplusUnits7d: 35, risk: 0.90 },
];

function riskLabel(risk) {
  if (risk >= 0.75) return { text: "High", cls: "pill red" };
  if (risk >= 0.4) return { text: "Medium", cls: "pill amber" };
  return { text: "Low", cls: "pill green" };
}

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = useMemo(() => {
    const set = new Set(mockItems.map((x) => x.category));
    return ["All", ...Array.from(set)];
  }, []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return mockItems
      .filter((x) => category === "All" || x.category === category)
      .filter((x) => x.name.toLowerCase().includes(q))
      .sort((a, b) => b.risk - a.risk);
  }, [query, category]);

  return (
    <div className="page">
      <header className="topbar">
        <div className="container bar">
          <div className="brand">
            <div className="logo">AI</div>
            <div>
              <h2>Grocery Forecast Dashboard</h2>
              <p>Single store demo • Food waste reduction</p>
            </div>
          </div>

          <div className="badges">
            <span className="pill blue">{mockKpis.storeName}</span>
            <span className="pill grey">{mockKpis.lastUpdated}</span>
          </div>
        </div>
      </header>

      <main className="container">
        <section className="panel">
          <h1>Dashboard Overview</h1>
          <p>7-day demand forecasting and surplus monitoring</p>

          <div className="kpis">
            <div className="card">
              <h3>{mockKpis.totalItems}</h3>
              <span>Items Monitored</span>
            </div>

            <div className="card">
              <h3>{mockKpis.highRiskItems}</h3>
              <span>High Risk Items</span>
            </div>

            <div className="card">
              <h3>{mockKpis.estimatedWastePreventedKg}kg</h3>
              <span>Waste Prevented (Est)</span>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="filters">
            <input
              placeholder="Search item..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              {categories.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>

          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Category</th>
                <th>Stock</th>
                <th>Surplus</th>
                <th>Risk</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map((item) => {
                const r = riskLabel(item.risk);
                return (
                  <tr key={item.id}>
                    <td>{item.name}</td>
                    <td>{item.category}</td>
                    <td>{item.stock}</td>
                    <td>{item.surplusUnits7d}</td>
                    <td>
                      <span className={r.cls}>{r.text}</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
