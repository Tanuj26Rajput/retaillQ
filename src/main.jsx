import React, { useState, useMemo, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import {
  ChartNoAxesCombined,
  LayoutDashboard,
  ChartLine,
  Package,
  ReceiptText,
  Users,
  ArrowLeftRight,
  Table2,
  FileChartColumn,
  UploadCloud,
  FileSpreadsheet,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Download,
  CalendarDays,
  Search,
  Filter,
  CheckCircle2,
  Menu,
  X,
  ShieldCheck,
  BarChart3,
  Layers3,
  TrendingUp,
  ShoppingBag,
  WalletCards,
  Database,
  FileText,
  Info,
  ArrowUpRight,
  Check,
  RefreshCcw,
  Play,
  Home,
  AlertCircle,
  Box,
  PanelLeftClose,
  SlidersHorizontal,
} from "lucide-react";

import { Chart, trend, bars, donut, COLORS } from "./charts";
import {
  demoData,
  readFile,
  fields,
  parseMapped,
  money,
  count,
  stats,
  revenue,
  sum,
  monthly,
  ranking,
  group,
  downloadCSV,
} from "./data";
import "./styles.css";
const demo = demoData();
const pages = [
  ["overview", "Overview", LayoutDashboard],
  ["sales", "Sales analytics", ChartLine],
  ["products", "Products", Package],
  ["transactions", "Transactions", ReceiptText],
  ["customers", "Customers", Users],
  ["compare", "Comparisons", ArrowLeftRight],
  ["data", "Data explorer", Table2],
  ["reports", "Reports", FileChartColumn],
];
const navigate = (p) => {
  location.hash = p === "home" ? "" : p;
  window.scrollTo({ top: 0, behavior: "instant" });
};
function useRoute() {
  const [p, set] = useState(location.hash.slice(1) || "home");
  useEffect(() => {
    let fn = () => set(location.hash.slice(1) || "home");
    window.addEventListener("hashchange", fn);
    return () => window.removeEventListener("hashchange", fn);
  }, []);
  return p;
}
function Brand({ light = false }) {
  return (
    <button
      className={"brand " + (light ? "brand-light" : "")}
      onClick={() => navigate("home")}
      aria-label="RetailIQ home"
    >
      <span className="brandmark">
        <ChartNoAxesCombined size={23} strokeWidth={2.6} />
      </span>
      <span>
        retail<span className="brand-iq">iq</span>
        <small>.</small>
      </span>
    </button>
  );
}
function Btn({
  children,
  onClick,
  secondary = false,
  disabled = false,
  className = "",
  type = "button",
}) {
  return (
    <button
      type={type}
      className={
        "btn " + (secondary ? "secondary" : "primary") + " " + className
      }
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
function Status({ value }) {
  return (
    <span className={"status " + value.toLowerCase().replaceAll(" ", "-")}>
      <span />
      {value}
    </span>
  );
}
function Panel({ title, sub, action, children, className = "" }) {
  return (
    <section className={"panel " + className}>
      <header className="panel-head">
        <div>
          <h3>{title}</h3>
          {sub && <p>{sub}</p>}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
function Kpi({ label, value, icon: Icon, foot, change }) {
  return (
    <div className="kpi">
      <div className="kpi-top">
        <span>{label}</span>
        <span className="kpi-icon">
          <Icon size={17} />
        </span>
      </div>
      <strong>{value}</strong>
      <div className="kpi-foot">
        {change !== undefined && change !== null && (
          <span className={"delta " + (change < 0 ? "negative" : "")}>
            {change >= 0 ? "+" : ""}
            {change.toFixed(1)}%
          </span>
        )}
        <span>{foot}</span>
      </div>
    </div>
  );
}
const growth = (a, b) => (b ? ((a - b) / b) * 100 : null);
function Legend({ data, metric = "rev" }) {
  let total = sum(data, (r) => r[metric]);
  return (
    <div className="legend">
      {data.map((p, i) => (
        <div key={p.name}>
          <span className="legend-label">
            <i style={{ background: COLORS[i % COLORS.length] }} />
            {p.name}
          </span>
          <b>{total ? Math.round((p[metric] / total) * 100) : 0}%</b>
        </div>
      ))}
    </div>
  );
}
function Landing({ onDemo }) {
  const s = stats(demo),
    m = monthly(demo);
  return (
    <div className="landing">
      <header className="land-nav">
        <div className="land-wrap nav-inner">
          <Brand light />
          <nav>
            <a
              href="#features"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("features")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              Features
            </a>
            <a
              href="#how"
              onClick={(e) => {
                e.preventDefault();
                document
                  .getElementById("how")
                  .scrollIntoView({ behavior: "smooth" });
              }}
            >
              How it works
            </a>
            <button className="nav-demo" onClick={onDemo}>
              Explore demo
            </button>
          </nav>
          <Btn onClick={() => navigate("upload")}>Get started</Btn>
        </div>
      </header>
      <main>
        <section className="hero">
          <div className="land-wrap hero-inner">
            <div className="hero-copy">
              <div className="hero-label">
                <span /> E-COMMERCE INTELLIGENCE
              </div>
              <h1>
                Know your sales.
                <br /> <em>Grow smarter.</em>
              </h1>
              <p>
                Turn your sales spreadsheets into clear, interactive business
                reports. Understand every order, product and revenue trend in
                one place.
              </p>
              <div className="hero-actions">
                <Btn onClick={() => navigate("upload")}>
                  <UploadCloud size={19} /> Upload your data
                </Btn>
                <Btn secondary onClick={onDemo}>
                  <Play size={17} /> Explore live demo
                </Btn>
              </div>
            </div>
            <div className="hero-visual">
              <div className="preview-window">
                <div className="window-top">
                  <span className="window-dots">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span>RetailIQ · Sales overview</span>
                  <span className="preview-demo">Sample data</span>
                </div>
                <div className="preview-body">
                  <div className="preview-sidebar">
                    <div className="preview-logo">
                      <ChartNoAxesCombined size={17} /> retailiq.
                    </div>
                    {pages.slice(0, 6).map(([id, label, I], i) => (
                      <div key={id} className={i === 0 ? "active" : ""}>
                        <I size={13} />
                        <span>{label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="preview-main">
                    <div className="preview-title">
                      <div>
                        <h3>Sales overview</h3>
                        <p>Jan – Jun 2026</p>
                      </div>
                      <span className="preview-filter">
                        <CalendarDays size={11} /> Last 6 months
                      </span>
                    </div>
                    <div className="preview-kpis">
                      {[
                        ["Net revenue", money(s.rev)],
                        ["Orders", count(s.orders)],
                        ["Units sold", count(s.units)],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <span>{k}</span>
                          <strong>{v}</strong>
                        </div>
                      ))}
                    </div>
                    <div className="preview-chart">
                      <p>Revenue over time</p>
                      <Chart option={trend(m)} height={172} />
                    </div>
                    <div className="preview-bottom">
                      <div>
                        <p>Revenue by category</p>
                        <Chart
                          option={{
                            ...donut(ranking(demo, "category"), "rev", "5", ""),
                            title: {
                              text: "5",
                              left: "center",
                              top: "37%",
                              textStyle: {
                                fontSize: 19,
                                fontWeight: 700,
                                color: "#173330",
                              },
                            },
                          }}
                          height={120}
                        />
                      </div>
                      <div>
                        <p>Top products</p>
                        {ranking(demo, "product")
                          .slice(0, 3)
                          .map((p) => (
                            <div className="preview-rank" key={p.name}>
                              <span>{p.name}</span>
                              <b>{money(p.rev)}</b>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="floating-stat">
                <div className="float-icon">
                  <TrendingUp size={20} />
                </div>
                <div>
                  <span>Latest month revenue</span>
                  <strong>
                    {money(m.at(-1).rev)}{" "}
                    <small>
                      +{growth(m.at(-1).rev, m.at(-2).rev).toFixed(1)}%
                    </small>
                  </strong>
                </div>
              </div>
            </div>
          </div>
          <div className="land-wrap file-strip">
            <div>
              <FileSpreadsheet size={23} />
              <span>CSV & Excel ready</span>
            </div>
            <div>
              <BarChart3 size={23} />
              <span>Interactive analytics</span>
            </div>
            <div>
              <Database size={23} />
              <span>Browser-based processing</span>
            </div>
            <div>
              <FileChartColumn size={23} />
              <span>Exportable reports</span>
            </div>
          </div>
        </section>
        <section className="land-wrap features" id="features">
          <div className="section-intro">
            <div>
              <span className="eyebrow">THE COMPLETE PICTURE</span>
              <h2>From raw rows to real clarity.</h2>
            </div>
            <p>
              Everything you need to understand how your business is performing
              — without another spreadsheet formula.
            </p>
          </div>
          <div className="feature-grid">
            {[
              [
                ChartLine,
                "Understand performance",
                "Track net revenue, orders, profit and shifts in sales over time.",
                "sales",
              ],
              [
                Package,
                "Find your winning products",
                "Rank products and categories by revenue, units sold and contribution.",
                "products",
              ],
              [
                ReceiptText,
                "Make sense of every order",
                "See payment preferences, order statuses, returns and cancellations.",
                "transactions",
              ],
              [
                ArrowLeftRight,
                "Compare with confidence",
                "Put two periods side by side and uncover what changed.",
                "compare",
              ],
            ].map(([I, t, d, p]) => (
              <button className="feature" key={p} onClick={() => onDemo(p)}>
                <span className="feature-icon">
                  <I size={24} />
                </span>
                <h3>{t}</h3>
                <p>{d}</p>
                <span className="feature-link">
                  Explore analytics <ChevronRight size={15} />
                </span>
              </button>
            ))}
          </div>
        </section>
        <section id="how" className="land-how">
          <div className="land-wrap">
            <div className="section-intro">
              <div>
                <span className="eyebrow">SIMPLE BY DESIGN</span>
                <h2>Three steps. One clear view.</h2>
              </div>
              <p>Get from spreadsheet to insight without complicated setup.</p>
            </div>
            <div className="how-grid">
              {[
                [
                  UploadCloud,
                  "Upload a spreadsheet",
                  "Import your CSV or Excel file, or start with our sample dataset.",
                ],
                [
                  SlidersHorizontal,
                  "Review your columns",
                  "Match product, quantity, price and date fields to your dataset.",
                ],
                [
                  LayoutDashboard,
                  "Explore the dashboard",
                  "Filter trends, compare products and export reports.",
                ],
              ].map(([I, t, d]) => (
                <article key={t}>
                  <I size={27} />
                  <h3>{t}</h3>
                  <p>{d}</p>
                </article>
              ))}
            </div>
            <Btn onClick={() => navigate("upload")}>
              <UploadCloud size={18} /> Start analyzing
            </Btn>
          </div>
        </section>
      </main>
      <footer className="land-footer">
        <div className="land-wrap">
          <Brand />
          <span>Commerce analytics, made simple.</span>
          <button onClick={onDemo}>Open sample dashboard</button>
        </div>
      </footer>
    </div>
  );
}
function UploadPage({ onReady, onDemo }) {
  const [file, setFile] = useState(null),
    [mapped, setMapped] = useState(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [drag, setDrag] = useState(false);
  const input = useRef();
  async function pick(f) {
    if (!f) return;
    setError("");
    setBusy(true);
    try {
      let result = await readFile(f);
      setFile(result);
      setMapped(result.map);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  const missing = fields.filter((f) => f.req && !mapped?.[f.key]);
  return (
    <div className="upload-page">
      <header className="upload-nav">
        <Brand />
        <button className="text-link" onClick={() => navigate("home")}>
          <ChevronLeft size={17} /> Back to home
        </button>
      </header>
      <main className="upload-content">
        <div className="upload-steps">
          <span className="step current">
            <span>{file ? <Check size={15} /> : "1"}</span> Upload file
          </span>
          <i />
          <span className={"step " + (file ? "current" : "")}>
            <span>2</span> Map columns
          </span>
          <i />
          <span className="step">
            <span>3</span> Dashboard
          </span>
        </div>
        <h1>{file ? "Match your data fields" : "Upload your sales data"}</h1>
        <p className="upload-intro">
          {file
            ? "Review the detected columns. Map the required data fields so RetailIQ can calculate accurate insights."
            : "Add a CSV or Excel spreadsheet to generate your interactive analytics workspace."}
        </p>
        {error && (
          <div role="alert" className="error">
            <AlertCircle size={19} />
            {error}
          </div>
        )}
        {!file ? (
          <>
            <div
              className={"upload-zone " + (drag ? "drag" : "")}
              onDragOver={(e) => {
                e.preventDefault();
                setDrag(true);
              }}
              onDragLeave={() => setDrag(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDrag(false);
                pick(e.dataTransfer.files[0]);
              }}
            >
              <div className="upload-icon">
                <UploadCloud size={34} />
              </div>
              <h2>
                {busy
                  ? "Reading your spreadsheet…"
                  : "Drag and drop your spreadsheet here"}
              </h2>
              <p>or choose a file from your device</p>
              <input
                ref={input}
                type="file"
                accept=".csv,.xlsx,.xls"
                hidden
                onChange={(e) => pick(e.target.files[0])}
              />
              <Btn disabled={busy} onClick={() => input.current.click()}>
                <Plus size={18} /> Browse files
              </Btn>
              <span className="file-types">CSV, XLSX or XLS · Up to 20 MB</span>
            </div>
            <div className="sample-card">
              <span className="sample-icon">
                <FileSpreadsheet size={26} />
              </span>
              <div>
                <h3>Just exploring?</h3>
                <p>
                  Use a ready-to-go sample retail dataset with{" "}
                  {count(demo.length)} sales records.
                </p>
              </div>
              <Btn secondary onClick={onDemo}>
                Try sample data
              </Btn>
            </div>
            <section className="requirements">
              <h3>What should your file contain?</h3>
              <p>
                Include these four essential columns. Other fields such as cost,
                payment method and customer ID unlock more insights.
              </p>
              <div className="req-grid">
                {fields
                  .filter((f) => f.req)
                  .map((f) => (
                    <span key={f.key}>
                      <CheckCircle2 size={16} />
                      {f.label}
                    </span>
                  ))}
              </div>
              <button
                className="text-link"
                onClick={() =>
                  downloadCSV(demo.slice(0, 25), "retailiq-sample.csv")
                }
              >
                <Download size={16} /> Download sample CSV
              </button>
            </section>
          </>
        ) : (
          <>
            <div className="file-summary">
              <FileSpreadsheet size={26} />
              <div>
                <b>{file.name}</b>
                <p>
                  {count(file.raw.length)} records · {file.headers.length}{" "}
                  columns
                </p>
              </div>
              <button
                className="icon-btn"
                aria-label="Remove file"
                onClick={() => {
                  setFile(null);
                  setMapped(null);
                  setError("");
                }}
              >
                <X size={20} />
              </button>
            </div>
            <div className="mapping">
              <div className="mapping-head">
                <b>RetailIQ field</b>
                <b>Spreadsheet column</b>
              </div>
              {fields.map((f) => (
                <label key={f.key} className="map-row">
                  <span>
                    {f.label}
                    {f.req && <small>Required</small>}
                  </span>
                  <select
                    value={mapped[f.key]}
                    onChange={(e) =>
                      setMapped({ ...mapped, [f.key]: e.target.value })
                    }
                  >
                    <option value="">Not mapped</option>
                    {file.headers.map((h) => (
                      <option key={h}>{h}</option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
            <div className="mapping-preview">
              <h3>Data preview</h3>
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      {file.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {file.raw.slice(0, 3).map((r, i) => (
                      <tr key={i}>
                        {file.headers.map((h) => (
                          <td key={h}>{String(r[h] ?? "")}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="mapping-actions">
              <Btn
                secondary
                onClick={() => {
                  setFile(null);
                  setMapped(null);
                }}
              >
                Choose another file
              </Btn>
              <Btn
                disabled={missing.length > 0}
                onClick={() => {
                  let result = parseMapped(file.raw, mapped);
                  if (!result.rows.length) {
                    setError(
                      "No valid rows found. Check the date, quantity, price and product mappings.",
                    );
                    return;
                  }
                  onReady(result.rows, file.name, result.invalid);
                }}
              >
                Generate dashboard
              </Btn>
            </div>
            {missing.length > 0 && (
              <p className="muted">Map all required fields to continue.</p>
            )}
          </>
        )}
        <div className="privacy-note">
          <ShieldCheck size={17} />
          <span>
            Your file is processed locally in your browser. It is not sent to a
            server.
          </span>
        </div>
      </main>
    </div>
  );
}
function Table({
  columns,
  rows,
  empty = "No records match the current filters.",
}) {
  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.label}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((r, i) => (
              <tr key={i}>
                {columns.map((c) => (
                  <td key={c.label}>{c.render(r)}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="empty">
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
const productCols = [
  { label: "Product", render: (r) => <b>{r.name}</b> },
  { label: "Units sold", render: (r) => count(r.units) },
  { label: "Orders", render: (r) => count(r.orders) },
  { label: "Revenue", render: (r) => <b>{money(r.rev)}</b> },
  { label: "Profit", render: (r) => money(r.profit) },
];
const transactionCols = [
  { label: "Order ID", render: (r) => <b className="order-id">{r.id}</b> },
  { label: "Date", render: (r) => r.date },
  { label: "Product", render: (r) => r.product },
  { label: "Payment", render: (r) => r.payment },
  {
    label: "Order value",
    render: (r) => money(Math.max(0, r.price * r.qty - r.discount)),
  },
  { label: "Status", render: (r) => <Status value={r.status} /> },
];
function DataTable({
  rows,
  columns = transactionCols,
  searchFields = true,
  name = "transactions",
}) {
  const [q, setQ] = useState(""),
    [sort, setSort] = useState(searchFields ? "latest" : "high"),
    [page, setPage] = useState(1),
    [size, setSize] = useState(10);
  useEffect(() => setPage(1), [q, sort, size, rows]);
  const list = useMemo(() => {
    let filtered = rows.filter((r) =>
      Object.values(r).some((v) =>
        String(v ?? "")
          .toLowerCase()
          .includes(q.toLowerCase()),
      ),
    );
    return [...filtered].sort((a, b) =>
      sort === "latest"
        ? (b.date || "").localeCompare(a.date || "")
        : sort === "oldest"
          ? (a.date || "").localeCompare(b.date || "")
          : sort === "high"
            ? (b.rev ?? revenue(b)) - (a.rev ?? revenue(a))
            : (a.rev ?? revenue(a)) - (b.rev ?? revenue(b)),
    );
  }, [rows, q, sort]);
  let totalPages = Math.max(1, Math.ceil(list.length / size)),
    p = Math.min(page, totalPages);
  return (
    <>
      <div className="table-tools">
        <div className="searchbox">
          <Search size={17} />
          <input
            placeholder={"Search " + name + "…"}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </div>
        <div className="table-controls">
          <select
            aria-label="Sort records"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {searchFields && (
              <>
                <option value="latest">Newest first</option>
                <option value="oldest">Oldest first</option>
              </>
            )}
            <option value="high">Revenue: high to low</option>
            <option value="low">Revenue: low to high</option>
          </select>
          <Btn
            secondary
            onClick={() => downloadCSV(list, "retailiq-" + name + ".csv")}
          >
            <Download size={16} /> CSV
          </Btn>
        </div>
      </div>
      <Table columns={columns} rows={list.slice((p - 1) * size, p * size)} />
      <div className="pagination">
        <span>
          {list.length ? (p - 1) * size + 1 : 0}–
          {Math.min(p * size, list.length)} of {count(list.length)} records
        </span>
        <div>
          <select
            aria-label="Rows per page"
            value={size}
            onChange={(e) => setSize(+e.target.value)}
          >
            <option>10</option>
            <option>25</option>
            <option>50</option>
          </select>
          <button
            className="icon-btn"
            aria-label="Previous page"
            disabled={p <= 1}
            onClick={() => setPage(p - 1)}
          >
            <ChevronLeft size={18} />
          </button>
          <span>
            {p} / {totalPages}
          </span>
          <button
            className="icon-btn"
            aria-label="Next page"
            disabled={p >= totalPages}
            onClick={() => setPage(p + 1)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </>
  );
}
function Overview({ rows, all, range }) {
  let s = stats(rows),
    m = monthly(rows),
    latest = m.at(-1),
    prev = m.at(-2),
    cat = ranking(rows, "category"),
    top = ranking(rows, "product"),
    growthVal = latest && prev ? growth(latest.rev, prev.rev) : null;
  const [metric, setMetric] = useState("rev");
  return (
    <>
      <div className="kpi-grid">
        <Kpi
          label="Net revenue"
          value={money(s.rev)}
          icon={WalletCards}
          foot="Completed orders"
        />
        <Kpi
          label="Total orders"
          value={count(s.orders)}
          icon={ShoppingBag}
          foot={count(s.delivered) + " delivered"}
        />
        <Kpi
          label="Units sold"
          value={count(s.units)}
          icon={Package}
          foot="Delivered items"
        />
        <Kpi
          label="Average order value"
          value={money(s.aov)}
          icon={TrendingUp}
          foot="Per delivered order"
        />
      </div>
      <div className="overview-charts">
        <Panel
          title={
            metric === "rev" ? "Revenue over time" : "Order volume over time"
          }
          sub="Monthly performance for the selected period"
          action={
            <div className="segmented">
              <button
                className={metric === "rev" ? "active" : ""}
                onClick={() => setMetric("rev")}
              >
                Revenue
              </button>
              <button
                className={metric === "orders" ? "active" : ""}
                onClick={() => setMetric("orders")}
              >
                Orders
              </button>
            </div>
          }
        >
          <div className="chart-summary">
            <strong>{metric === "rev" ? money(s.rev) : count(s.orders)}</strong>
            {growthVal !== null && metric === "rev" && (
              <span className={"delta " + (growthVal < 0 ? "negative" : "")}>
                {growthVal >= 0 ? "+" : ""}
                {growthVal.toFixed(1)}% latest month
              </span>
            )}
          </div>
          <Chart option={trend(m, metric)} height={253} />
        </Panel>
        <Panel title="Revenue by category" sub="Share of net revenue">
          <Chart
            option={donut(cat, "rev", count(cat.length), "categories")}
            height={205}
          />
          <Legend data={cat} />
        </Panel>
      </div>
      <div className="bottom-grid">
        <Panel
          title="Top performing products"
          sub="Ranked by net revenue"
          action={
            <button className="text-link" onClick={() => navigate("products")}>
              View all
            </button>
          }
        >
          <Table columns={productCols.slice(0, 4)} rows={top.slice(0, 5)} />
        </Panel>
        <Panel title="Performance insights" sub="Based on your selected data">
          <div className="insight-list">
            {[
              [
                TrendingUp,
                "Revenue momentum",
                growthVal === null
                  ? "Need two months to compare revenue."
                  : (growthVal >= 0 ? "Revenue grew " : "Revenue declined ") +
                    Math.abs(growthVal).toFixed(1) +
                    "% in " +
                    latest.label +
                    " compared with " +
                    prev.label +
                    ".",
              ],
              [
                Package,
                "Leading category",
                cat.length
                  ? cat[0].name +
                    " leads with " +
                    money(cat[0].rev) +
                    " in net revenue."
                  : "No category data available.",
              ],
              [
                RefreshCcw,
                "Returns & cancellations",
                (s.orders ? ((s.returns / s.orders) * 100).toFixed(1) : "0") +
                  "% of orders have a returned status.",
              ],
              [
                WalletCards,
                "Profit visibility",
                s.profit === null
                  ? "Map unit cost to unlock profit metrics."
                  : "Completed orders generated " +
                    money(s.profit) +
                    " in gross profit.",
              ],
            ].map(([I, t, d]) => (
              <div className="insight" key={t}>
                <span>
                  <I size={18} />
                </span>
                <div>
                  <b>{t}</b>
                  <p>{d}</p>
                </div>
              </div>
            ))}
          </div>
        </Panel>
      </div>
    </>
  );
}
function Sales({ rows }) {
  const s = stats(rows),
    m = monthly(rows),
    ch = ranking(rows, "channel");
  return (
    <>
      <div className="kpi-grid">
        <Kpi
          label="Net revenue"
          value={money(s.rev)}
          icon={WalletCards}
          foot="Delivered orders, less discounts"
        />
        <Kpi
          label="Gross profit"
          value={money(s.profit)}
          icon={TrendingUp}
          foot={
            s.profit === null
              ? "Cost data unavailable"
              : "Net revenue less product cost"
          }
        />
        <Kpi
          label="Average order value"
          value={money(s.aov)}
          icon={ShoppingBag}
          foot="Per delivered order"
        />
        <Kpi
          label="Discounts applied"
          value={money(
            sum(
              rows.filter((r) => r.status === "Delivered"),
              (r) => r.discount,
            ),
          )}
          icon={ReceiptText}
          foot="Completed sales"
        />
      </div>
      <Panel title="Revenue performance" sub="Net revenue by month">
        <Chart option={trend(m)} height={315} />
      </Panel>
      <div className="two-grid">
        <Panel
          title="Revenue by sales channel"
          sub="Where your sales come from"
        >
          <Chart
            option={donut(ch, "rev", count(ch.length), "channels")}
            height={235}
          />
          <Legend data={ch} />
        </Panel>
        <Panel title="Monthly order volume" sub="Total orders per month">
          <Chart option={bars(m, { metric: "orders" })} height={310} />
        </Panel>
      </div>
      <Panel title="Monthly breakdown">
        <Table
          columns={[
            { label: "Month", render: (r) => <b>{r.label}</b> },
            { label: "Orders", render: (r) => count(r.orders) },
            { label: "Net revenue", render: (r) => money(r.rev) },
            { label: "Units", render: (r) => count(r.units) },
            { label: "Profit", render: (r) => money(r.profit) },
            { label: "Avg. order value", render: (r) => money(r.aov) },
          ]}
          rows={m}
        />
      </Panel>
    </>
  );
}
function Products({ rows }) {
  const top = ranking(rows, "product"),
    cat = ranking(rows, "category"),
    s = stats(rows);
  return (
    <>
      <div className="kpi-grid">
        <Kpi
          label="Unique products"
          value={count(top.length)}
          icon={Package}
          foot="Products in selected data"
        />
        <Kpi
          label="Units sold"
          value={count(s.units)}
          icon={Box}
          foot="Completed orders"
        />
        <Kpi
          label="Top selling product"
          value={top[0]?.name || "—"}
          icon={TrendingUp}
          foot={top[0] ? money(top[0].rev) + " revenue" : "No data"}
        />
        <Kpi
          label="Categories"
          value={count(cat.length)}
          icon={Layers3}
          foot="Product categories"
        />
      </div>
      <div className="two-grid">
        <Panel title="Top 8 products" sub="Net revenue by product">
          <Chart
            option={bars(top.slice(0, 8), { horizontal: true })}
            height={315}
          />
        </Panel>
        <Panel
          title="Category performance"
          sub="Net revenue by product category"
        >
          <Chart option={bars(cat, { horizontal: true })} height={315} />
        </Panel>
      </div>
      <Panel
        title="Product performance table"
        sub="Revenue, units and gross profit by product"
      >
        <DataTable
          rows={top}
          columns={productCols}
          searchFields={false}
          name="products"
        />
      </Panel>
    </>
  );
}
function Transactions({ rows }) {
  const s = stats(rows),
    status = ranking(rows, "status"),
    payment = ranking(rows, "payment");
  return (
    <>
      <div className="kpi-grid">
        <Kpi
          label="Total orders"
          value={count(s.orders)}
          icon={ReceiptText}
          foot="Unique order IDs"
        />
        <Kpi
          label="Delivered"
          value={count(s.delivered)}
          icon={CheckCircle2}
          foot="Completed orders"
        />
        <Kpi
          label="Returned"
          value={count(s.returns)}
          icon={RefreshCcw}
          foot="Unique returned orders"
        />
        <Kpi
          label="Cancelled"
          value={count(
            new Set(
              rows.filter((r) => r.status === "Cancelled").map((r) => r.id),
            ).size,
          )}
          icon={X}
          foot="Unique cancelled orders"
        />
      </div>
      <div className="two-grid">
        <Panel title="Order status breakdown" sub="Orders by recorded status">
          <Chart
            option={donut(status, "orders", count(s.orders), "orders")}
            height={240}
          />
          <Legend data={status} metric="orders" />
        </Panel>
        <Panel title="Payment methods" sub="Net revenue by payment method">
          <Chart option={bars(payment, { horizontal: true })} height={320} />
        </Panel>
      </div>
      <Panel
        title="Transaction history"
        sub="Search and inspect individual order records"
      >
        <DataTable rows={rows} />
      </Panel>
    </>
  );
}
function Customers({ rows }) {
  let known = rows.filter((r) => r.customer),
    customers = ranking(known, "customer"),
    repeat = customers.filter((r) => r.orders > 1),
    newC = customers.length - repeat.length;
  return (
    <>
      {!known.length ? (
        <Panel title="Customer data unavailable">
          <div className="empty-state">
            <Users size={36} />
            <h3>Map a customer ID column</h3>
            <p>
              Customer analytics requires customer identifiers in your file.
            </p>
            <Btn onClick={() => navigate("upload")}>Upload another file</Btn>
          </div>
        </Panel>
      ) : (
        <>
          <div className="kpi-grid">
            <Kpi
              label="Unique customers"
              value={count(customers.length)}
              icon={Users}
              foot="Known customer identifiers"
            />
            <Kpi
              label="Repeat customers"
              value={count(repeat.length)}
              icon={RefreshCcw}
              foot="More than one recorded order"
            />
            <Kpi
              label="Repeat customer rate"
              value={
                ((repeat.length / customers.length) * 100).toFixed(1) + "%"
              }
              icon={TrendingUp}
              foot="Within selected period"
            />
            <Kpi
              label="Revenue per customer"
              value={money(sum(known, revenue) / customers.length)}
              icon={WalletCards}
              foot="Known customer orders"
            />
          </div>
          <div className="two-grid">
            <Panel title="Customer mix" sub="Single-order vs repeat customers">
              <Chart
                option={donut(
                  [
                    { name: "Single-order", orders: newC },
                    { name: "Repeat", orders: repeat.length },
                  ],
                  "orders",
                  count(customers.length),
                  "customers",
                )}
                height={242}
              />
              <Legend
                data={[
                  { name: "Single-order", orders: newC },
                  { name: "Repeat", orders: repeat.length },
                ]}
                metric="orders"
              />
            </Panel>
            <Panel title="Highest-value customers" sub="Ranked by net revenue">
              <Chart
                option={bars(customers.slice(0, 8), { horizontal: true })}
                height={310}
              />
            </Panel>
          </div>
          <Panel title="Customer breakdown">
            <DataTable
              rows={customers}
              columns={[
                { label: "Customer ID", render: (r) => <b>{r.name}</b> },
                { label: "Orders", render: (r) => count(r.orders) },
                { label: "Revenue", render: (r) => money(r.rev) },
                { label: "Average order value", render: (r) => money(r.aov) },
              ]}
              searchFields={false}
              name="customers"
            />
          </Panel>
        </>
      )}
    </>
  );
}
function Compare({ rows }) {
  const m = monthly(rows);
  const [a, setA] = useState(""),
    [b, setB] = useState("");
  let ma = m.find((x) => x.key === a) || m.at(-1),
    mb = m.find((x) => x.key === b) || m.at(-2) || m.at(-1);
  if (!ma || !mb)
    return (
      <Panel title="No data to compare">
        <p className="empty">Choose a date range with records.</p>
      </Panel>
    );
  const drA = rows.filter((r) => r.date.startsWith(ma.key)),
    drB = rows.filter((r) => r.date.startsWith(mb.key)),
    categories = [...new Set(rows.map((r) => r.category))],
    ca = categories.map((name) => ({
      name,
      rev: sum(
        drA.filter((r) => r.category === name),
        revenue,
      ),
    })),
    cb = categories.map((name) =>
      sum(
        drB.filter((r) => r.category === name),
        revenue,
      ),
    );
  return (
    <>
      <Panel
        title="Select comparison periods"
        sub="Compare any two months in the current dataset"
      >
        <div className="compare-fields">
          <label>
            Current period
            <select value={ma.key} onChange={(e) => setA(e.target.value)}>
              {m.map((x) => (
                <option key={x.key} value={x.key}>
                  {x.label}
                </option>
              ))}
            </select>
          </label>
          <span>vs.</span>
          <label>
            Comparison period
            <select value={mb.key} onChange={(e) => setB(e.target.value)}>
              {m.map((x) => (
                <option key={x.key} value={x.key}>
                  {x.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </Panel>
      <div className="kpi-grid">
        {[
          ["Net revenue", "rev", money, WalletCards],
          ["Total orders", "orders", count, ShoppingBag],
          ["Units sold", "units", count, Package],
          ["Average order value", "aov", money, TrendingUp],
        ].map(([label, key, fmt, I]) => (
          <Kpi
            key={key}
            label={label}
            icon={I}
            value={fmt(ma[key])}
            change={growth(ma[key], mb[key])}
            foot={"vs " + fmt(mb[key]) + " (" + mb.label + ")"}
          />
        ))}
      </div>
      <Panel
        title="Category revenue comparison"
        sub={ma.label + " vs " + mb.label}
      >
        <Chart
          option={{
            ...bars(ca, { second: cb }),
            series: bars(ca, { second: cb }).series.map((v, i) => ({
              ...v,
              name: i ? mb.label : ma.label,
            })),
          }}
          height={320}
        />
      </Panel>
      <Panel title="Period comparison">
        <Table
          columns={[
            { label: "Metric", render: (r) => <b>{r.label}</b> },
            { label: ma.label, render: (r) => r.format(ma[r.key]) },
            { label: mb.label, render: (r) => r.format(mb[r.key]) },
            {
              label: "Change",
              render: (r) => {
                let g = growth(ma[r.key], mb[r.key]);
                return g === null ? (
                  "—"
                ) : (
                  <span className={"delta " + (g < 0 ? "negative" : "")}>
                    {g >= 0 ? "+" : ""}
                    {g.toFixed(1)}%
                  </span>
                );
              },
            },
          ]}
          rows={[
            { label: "Net revenue", key: "rev", format: money },
            { label: "Orders", key: "orders", format: count },
            { label: "Units sold", key: "units", format: count },
            { label: "Average order value", key: "aov", format: money },
          ]}
        />
      </Panel>
    </>
  );
}
function Reports({ rows, filename }) {
  const s = stats(rows);
  let summary = [
    { metric: "Net revenue", value: s.rev },
    { metric: "Total orders", value: s.orders },
    { metric: "Units sold", value: s.units },
    { metric: "Average order value", value: s.aov },
    { metric: "Gross profit", value: s.profit ?? "Unavailable" },
  ];
  return (
    <>
      <div className="report-intro">
        <span className="report-icon">
          <FileChartColumn size={28} />
        </span>
        <div>
          <h2>Export your business insights</h2>
          <p>
            Download reports based on the current dataset and applied filters.
          </p>
        </div>
      </div>
      <div className="report-grid">
        {[
          [
            FileChartColumn,
            "Executive summary",
            "Key performance metrics and revenue overview.",
            "CSV",
            () => downloadCSV(summary, "retailiq-executive-summary.csv"),
          ],
          [
            Package,
            "Product performance",
            "Revenue and units sold by each product.",
            "CSV",
            () =>
              downloadCSV(ranking(rows, "product"), "retailiq-products.csv"),
          ],
          [
            ReceiptText,
            "Transaction report",
            "Order records with payment methods and statuses.",
            "CSV",
            () => downloadCSV(rows, "retailiq-transactions.csv"),
          ],
          [
            FileText,
            "Printable overview",
            "A formatted report with summary metrics and charts. Use your browser to save as PDF.",
            "PDF via print",
            () => window.print(),
          ],
        ].map(([I, t, d, ext, fn]) => (
          <div className="report-card" key={t}>
            <span className="feature-icon">
              <I size={23} />
            </span>
            <h3>{t}</h3>
            <p>{d}</p>
            <div>
              <span className="tag">{ext}</span>
              <Btn secondary onClick={fn}>
                <Download size={16} /> Export
              </Btn>
            </div>
          </div>
        ))}
      </div>
      <section className="panel print-report">
        <h2>RetailIQ — Analytics report</h2>
        <p>
          {filename} · {count(rows.length)} line items
        </p>
        <Table
          columns={[
            { label: "Metric", render: (r) => r.metric },
            {
              label: "Value",
              render: (r) =>
                typeof r.value === "number"
                  ? r.metric.includes("revenue") ||
                    r.metric.includes("profit") ||
                    r.metric.includes("value")
                    ? money(r.value)
                    : count(r.value)
                  : r.value,
            },
          ]}
          rows={summary}
        />
        <Chart option={trend(monthly(rows))} height={275} />
      </section>
    </>
  );
}
const descriptions = {
  overview: "A complete picture of your commerce performance.",
  sales: "Understand how revenue and order volume change over time.",
  products:
    "Explore product performance, sales volume and category contribution.",
  transactions: "Track orders, payment methods, cancellations and returns.",
  customers: "Understand customer activity, repeat purchases and spending.",
  compare: "Compare performance across two periods.",
  data: "Inspect, search and export your uploaded records.",
  reports: "Create and download reports from your current dataset.",
};
function Workspace({ route, rows, name, isDemo, invalid }) {
  const [mobile, setMobile] = useState(false),
    [period, setPeriod] = useState("all"),
    [category, setCategory] = useState("all"),
    [from, setFrom] = useState(""),
    [to, setTo] = useState(""),
    [custom, setCustom] = useState(false);
  const categories = [...new Set(rows.map((r) => r.category))].sort(),
    dates = rows.map((r) => r.date).sort(),
    min = dates[0],
    max = dates.at(-1);
  useEffect(() => {
    setPeriod("all");
    setCategory("all");
    setFrom("");
    setTo("");
  }, [rows]);
  const filtered = useMemo(
    () =>
      rows.filter((r) => {
        let end = new Date(max + "T00:00:00Z"),
          start = new Date(end);
        start.setUTCDate(
          start.getUTCDate() -
            (period === "30" ? 29 : period === "90" ? 89 : 179),
        );
        return (
          (category === "all" || r.category === category) &&
          (period === "all" ||
            (period === "custom"
              ? (!from || r.date >= from) && (!to || r.date <= to)
              : r.date >= start.toISOString().slice(0, 10)))
        );
      }),
    [rows, category, period, from, to, max],
  );
  const selected = pages.find((p) => p[0] === route) || pages[0];
  const View = {
    overview: Overview,
    sales: Sales,
    products: Products,
    transactions: Transactions,
    customers: Customers,
    compare: Compare,
    reports: Reports,
  }[selected[0]];
  return (
    <div className="app-shell">
      <aside className={"sidebar " + (mobile ? "mobile-open" : "")}>
        <div className="side-top">
          <Brand />
          <button
            className="icon-btn mobile-only"
            onClick={() => setMobile(false)}
            aria-label="Close navigation"
          >
            <X size={20} />
          </button>
        </div>
        <div className="dataset-card">
          <span className="dataset-icon">
            <FileSpreadsheet size={20} />
          </span>
          <div>
            <b title={name}>{name}</b>
            <small>{isDemo ? "Sample dataset" : "Imported dataset"}</small>
          </div>
          <CheckCircle2 size={16} className="dataset-check" />
        </div>
        <nav className="side-nav">
          <div className="nav-caption">ANALYTICS</div>
          {pages.slice(0, 6).map(([p, label, I]) => (
            <button
              className={selected[0] === p ? "active" : ""}
              key={p}
              onClick={() => {
                navigate(p);
                setMobile(false);
              }}
            >
              <I size={19} />
              {label}
              {selected[0] === p && <span className="nav-indicator" />}
            </button>
          ))}
          <div className="nav-caption second">DATA & REPORTS</div>
          {pages.slice(6).map(([p, label, I]) => (
            <button
              className={selected[0] === p ? "active" : ""}
              key={p}
              onClick={() => {
                navigate(p);
                setMobile(false);
              }}
            >
              <I size={19} />
              {label}
              {selected[0] === p && <span className="nav-indicator" />}
            </button>
          ))}
        </nav>
        <div className="side-bottom">
          <Btn secondary onClick={() => navigate("upload")}>
            <Plus size={17} /> New dataset
          </Btn>
          <button onClick={() => navigate("home")} className="side-home">
            <Home size={17} /> Back to home
          </button>
          <div className="local-indicator">
            <span /> Local workspace
          </div>
        </div>
      </aside>
      {mobile && (
        <div className="mobile-overlay" onClick={() => setMobile(false)} />
      )}
      <div className="workspace">
        <header className="topbar">
          <div className="breadcrumb">
            <button
              className="icon-btn mobile-only"
              onClick={() => setMobile(true)}
              aria-label="Open navigation"
            >
              <Menu size={23} />
            </button>
            <span>Workspace</span>
            <ChevronRight size={15} />
            <b>{selected[1]}</b>
          </div>
          <div className="topbar-right">
            {isDemo && (
              <span className="demo-tag">
                <span /> Sample data
              </span>
            )}
            <button
              className="icon-btn"
              title="Upload new dataset"
              aria-label="Upload new dataset"
              onClick={() => navigate("upload")}
            >
              <UploadCloud size={20} />
            </button>
            <span className="avatar">
              <ChartNoAxesCombined size={19} />
            </span>
          </div>
        </header>
        <main className="workspace-main">
          <div className="page-heading">
            <div>
              <h1>
                {selected[0] === "overview" ? "Sales overview" : selected[1]}
              </h1>
              <p>{descriptions[selected[0]]}</p>
            </div>
            <Btn
              onClick={() => {
                if (selected[0] === "reports")
                  downloadCSV(filtered, "retailiq-data.csv");
                else navigate("reports");
              }}
            >
              <Download size={17} />{" "}
              {selected[0] === "reports" ? "Export data" : "Export report"}
            </Btn>
          </div>
          <div className="filters">
            <div className="filters-left">
              <div className="filter-select">
                <CalendarDays size={17} />
                <select
                  aria-label="Date range"
                  value={period}
                  onChange={(e) => {
                    setPeriod(e.target.value);
                    setCustom(e.target.value === "custom");
                  }}
                >
                  <option value="all">All dates</option>
                  <option value="30">Last 30 days in data</option>
                  <option value="90">Last 90 days in data</option>
                  <option value="180">Last 180 days in data</option>
                  <option value="custom">Custom date range</option>
                </select>
                <ChevronDown size={15} />
              </div>
              <div className="filter-select">
                <Filter size={16} />
                <select
                  aria-label="Category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="all">All categories</option>
                  {categories.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
                <ChevronDown size={15} />
              </div>
              {period === "custom" && (
                <div className="custom-dates">
                  <input
                    aria-label="Start date"
                    type="date"
                    min={min}
                    max={max}
                    value={from}
                    onChange={(e) => setFrom(e.target.value)}
                  />
                  <span>to</span>
                  <input
                    aria-label="End date"
                    type="date"
                    min={from || min}
                    max={max}
                    value={to}
                    onChange={(e) => setTo(e.target.value)}
                  />
                </div>
              )}
              {(period !== "all" || category !== "all") && (
                <button
                  className="text-link"
                  onClick={() => {
                    setPeriod("all");
                    setCategory("all");
                    setFrom("");
                    setTo("");
                  }}
                >
                  Reset
                </button>
              )}
            </div>
            <span className="record-count">
              <span /> {count(filtered.length)} records
            </span>
          </div>
          {!!invalid && (
            <div className="notice">
              <Info size={17} />
              {invalid} invalid record{invalid === 1 ? " was" : "s were"}{" "}
              skipped during import. Missing dates, prices, product names or
              quantities are excluded.
            </div>
          )}
          {filtered.length === 0 ? (
            <Panel title="No matching records">
              <div className="empty-state">
                <Search size={34} />
                <h3>No results for these filters</h3>
                <p>Try a broader date range or another category.</p>
                <Btn
                  secondary
                  onClick={() => {
                    setPeriod("all");
                    setCategory("all");
                    setFrom("");
                    setTo("");
                  }}
                >
                  Clear filters
                </Btn>
              </div>
            </Panel>
          ) : selected[0] === "data" ? (
            <Panel
              title="Dataset records"
              sub="Normalized records from your spreadsheet"
            >
              <DataTable
                rows={filtered}
                name="records"
                columns={[
                  ...transactionCols.slice(0, 3),
                  { label: "Category", render: (r) => r.category },
                  { label: "Quantity", render: (r) => r.qty },
                  { label: "Unit price", render: (r) => money(r.price) },
                  { label: "Net revenue", render: (r) => money(revenue(r)) },
                  transactionCols.at(-1),
                ]}
              />
            </Panel>
          ) : (
            <View
              key={selected[0]}
              rows={filtered}
              all={rows}
              range={period}
              filename={name}
            />
          )}
          <footer className="workspace-footer">
            <span>
              RetailIQ · {isDemo ? "Sample dataset" : "Browser-local analysis"}
            </span>
            <span>Currency displayed in INR (₹)</span>
          </footer>
        </main>
      </div>
    </div>
  );
}
function App() {
  const route = useRoute(),
    [dataset, setDataset] = useState({
      rows: demo,
      name: "Retail sales · sample",
      isDemo: true,
      invalid: 0,
    });
  const onDemo = (page = "overview") => {
    setDataset({
      rows: demo,
      name: "Retail sales · sample",
      isDemo: true,
      invalid: 0,
    });
    navigate(typeof page === "string" ? page : "overview");
  };
  const ready = (rows, name, invalid) => {
    setDataset({ rows, name, invalid, isDemo: false });
    navigate("overview");
  };
  return route === "home" ? (
    <Landing onDemo={onDemo} />
  ) : route === "upload" ? (
    <UploadPage onReady={ready} onDemo={onDemo} />
  ) : (
    <Workspace route={route} {...dataset} />
  );
}
createRoot(document.getElementById("root")).render(<App />);
