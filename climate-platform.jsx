import { useState, useEffect, useRef } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, PieChart, Pie, Cell, LineChart, Line, ResponsiveContainer, Legend } from "recharts";

// ─── DESIGN TOKENS ──────────────────────────────────────────────────────────
const css = `
  @import url('https://fonts.googleapis.com/css2?family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@400;600;700;800&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg:       #070d14;
    --bg2:      #0c1520;
    --bg3:      #111d2a;
    --border:   #1a2e42;
    --border2:  #243d56;
    --accent:   #00e5a0;
    --accent2:  #0099ff;
    --accent3:  #ff6b35;
    --warn:     #f0c040;
    --text:     #c8dce8;
    --text2:    #6a8fa8;
    --text3:    #3d5a70;
    --red:      #ff4060;
    --font-mono: 'Space Mono', monospace;
    --font-sans: 'Syne', sans-serif;
    --r: 6px;
    --shadow: 0 4px 24px rgba(0,0,0,0.5);
  }

  body { background: var(--bg); color: var(--text); font-family: var(--font-sans); }

  ::-webkit-scrollbar { width: 5px; height: 5px; }
  ::-webkit-scrollbar-track { background: var(--bg2); }
  ::-webkit-scrollbar-thumb { background: var(--border2); border-radius: 99px; }

  .app { display: flex; height: 100vh; overflow: hidden; }

  /* Sidebar */
  .sidebar {
    width: 240px; min-width: 240px; background: var(--bg2);
    border-right: 1px solid var(--border); display: flex; flex-direction: column;
    padding: 0; overflow: hidden;
  }
  .sidebar-logo {
    padding: 24px 20px 20px; border-bottom: 1px solid var(--border);
  }
  .logo-mark { display: flex; align-items: center; gap: 10px; }
  .logo-icon {
    width: 34px; height: 34px; background: var(--accent);
    border-radius: var(--r); display: flex; align-items: center; justify-content: center;
    font-size: 18px;
  }
  .logo-text { font-size: 13px; font-weight: 800; letter-spacing: 0.05em; color: #fff; line-height: 1.2; }
  .logo-sub { font-size: 9px; color: var(--text2); font-family: var(--font-mono); letter-spacing: 0.15em; margin-top: 2px; }

  .sidebar-nav { flex: 1; padding: 12px 0; overflow-y: auto; }
  .nav-section-label {
    font-size: 9px; color: var(--text3); letter-spacing: 0.2em; font-family: var(--font-mono);
    padding: 12px 20px 6px; text-transform: uppercase;
  }
  .nav-item {
    display: flex; align-items: center; gap: 10px; padding: 9px 20px;
    cursor: pointer; transition: all 0.15s; color: var(--text2);
    font-size: 13px; font-weight: 600; border-left: 2px solid transparent;
    user-select: none;
  }
  .nav-item:hover { color: var(--text); background: rgba(255,255,255,0.03); }
  .nav-item.active { color: var(--accent); border-left-color: var(--accent); background: rgba(0,229,160,0.06); }
  .nav-item .icon { font-size: 15px; width: 20px; text-align: center; }

  .sidebar-footer {
    border-top: 1px solid var(--border); padding: 14px 20px;
    display: flex; align-items: center; gap: 10px;
  }
  .avatar {
    width: 32px; height: 32px; border-radius: 50%; background: linear-gradient(135deg, var(--accent2), var(--accent));
    display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: #000;
    flex-shrink: 0;
  }
  .avatar-info { flex: 1; min-width: 0; }
  .avatar-name { font-size: 12px; font-weight: 700; color: #fff; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .avatar-role { font-size: 10px; color: var(--text3); font-family: var(--font-mono); }

  /* Main */
  .main { flex: 1; display: flex; flex-direction: column; overflow: hidden; }
  .topbar {
    height: 56px; background: var(--bg2); border-bottom: 1px solid var(--border);
    display: flex; align-items: center; padding: 0 28px; gap: 16px; flex-shrink: 0;
  }
  .topbar-title { font-size: 18px; font-weight: 800; color: #fff; flex: 1; }
  .topbar-badge {
    font-family: var(--font-mono); font-size: 9px; background: rgba(0,229,160,0.1);
    color: var(--accent); border: 1px solid rgba(0,229,160,0.25); border-radius: 4px;
    padding: 3px 8px; letter-spacing: 0.1em;
  }

  .content { flex: 1; overflow-y: auto; padding: 28px; }

  /* Cards */
  .card {
    background: var(--bg2); border: 1px solid var(--border); border-radius: var(--r);
    overflow: hidden;
  }
  .card-header {
    padding: 16px 20px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
  }
  .card-title { font-size: 13px; font-weight: 700; color: #fff; letter-spacing: 0.02em; }
  .card-body { padding: 20px; }

  /* Stats Grid */
  .stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin-bottom: 24px; }
  .stat-card {
    background: var(--bg2); border: 1px solid var(--border); border-radius: var(--r);
    padding: 20px; position: relative; overflow: hidden; cursor: default;
    transition: border-color 0.2s, transform 0.2s;
  }
  .stat-card:hover { border-color: var(--border2); transform: translateY(-2px); }
  .stat-card::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 2px;
  }
  .stat-card.green::before { background: var(--accent); }
  .stat-card.blue::before { background: var(--accent2); }
  .stat-card.orange::before { background: var(--accent3); }
  .stat-card.yellow::before { background: var(--warn); }

  .stat-icon { font-size: 22px; margin-bottom: 12px; }
  .stat-value { font-size: 30px; font-weight: 800; font-family: var(--font-mono); color: #fff; line-height: 1; }
  .stat-label { font-size: 11px; color: var(--text2); margin-top: 4px; letter-spacing: 0.05em; }
  .stat-delta { font-size: 10px; font-family: var(--font-mono); margin-top: 8px; }
  .stat-delta.up { color: var(--accent); }
  .stat-delta.down { color: var(--red); }

  /* Charts Grid */
  .charts-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 24px; }
  .chart-full { grid-column: 1 / -1; }

  /* Table */
  .table-wrap { overflow-x: auto; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  thead th {
    text-align: left; padding: 10px 16px; font-size: 10px; letter-spacing: 0.12em;
    color: var(--text3); font-family: var(--font-mono); border-bottom: 1px solid var(--border);
    white-space: nowrap;
  }
  tbody tr { border-bottom: 1px solid var(--border); transition: background 0.1s; }
  tbody tr:last-child { border-bottom: none; }
  tbody tr:hover { background: rgba(255,255,255,0.02); }
  td { padding: 12px 16px; color: var(--text); vertical-align: middle; }
  td.mono { font-family: var(--font-mono); font-size: 12px; }

  /* Badges */
  .badge {
    display: inline-flex; align-items: center; gap: 4px;
    font-size: 10px; font-family: var(--font-mono); border-radius: 4px;
    padding: 2px 8px; letter-spacing: 0.05em; font-weight: 700;
  }
  .badge.green { background: rgba(0,229,160,0.1); color: var(--accent); border: 1px solid rgba(0,229,160,0.2); }
  .badge.blue  { background: rgba(0,153,255,0.1); color: var(--accent2); border: 1px solid rgba(0,153,255,0.2); }
  .badge.orange { background: rgba(255,107,53,0.1); color: var(--accent3); border: 1px solid rgba(255,107,53,0.2); }
  .badge.yellow { background: rgba(240,192,64,0.1); color: var(--warn); border: 1px solid rgba(240,192,64,0.2); }
  .badge.red   { background: rgba(255,64,96,0.1); color: var(--red); border: 1px solid rgba(255,64,96,0.2); }

  /* Buttons */
  .btn {
    display: inline-flex; align-items: center; gap: 7px; padding: 8px 16px;
    border-radius: var(--r); font-size: 12px; font-weight: 700; cursor: pointer;
    border: none; transition: all 0.15s; font-family: var(--font-sans); letter-spacing: 0.03em;
  }
  .btn-primary { background: var(--accent); color: #000; }
  .btn-primary:hover { background: #00ffb3; }
  .btn-secondary { background: var(--bg3); color: var(--text); border: 1px solid var(--border2); }
  .btn-secondary:hover { border-color: var(--accent); color: var(--accent); }
  .btn-danger { background: rgba(255,64,96,0.15); color: var(--red); border: 1px solid rgba(255,64,96,0.3); }
  .btn-danger:hover { background: rgba(255,64,96,0.25); }
  .btn-sm { padding: 5px 10px; font-size: 11px; }
  .btn-icon { padding: 7px; }

  /* Search & Filter Bar */
  .toolbar { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; flex-wrap: wrap; }
  .search-wrap { position: relative; flex: 1; min-width: 220px; }
  .search-wrap input { width: 100%; }
  .search-icon { position: absolute; left: 10px; top: 50%; transform: translateY(-50%); color: var(--text3); font-size: 14px; pointer-events: none; }
  input[type=text], input[type=email], input[type=password], input[type=number], select, textarea {
    background: var(--bg3); border: 1px solid var(--border); border-radius: var(--r);
    color: var(--text); font-family: var(--font-sans); font-size: 13px;
    padding: 8px 12px; outline: none; width: 100%; transition: border-color 0.15s;
  }
  input[type=text]:focus, input[type=email]:focus, input[type=password]:focus,
  input[type=number]:focus, select:focus, textarea:focus {
    border-color: var(--accent2); box-shadow: 0 0 0 2px rgba(0,153,255,0.1);
  }
  .search-wrap input { padding-left: 34px; }
  select option { background: var(--bg3); }

  /* Form */
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-group.full { grid-column: 1 / -1; }
  label { font-size: 11px; color: var(--text2); letter-spacing: 0.05em; font-weight: 600; }
  textarea { resize: vertical; min-height: 80px; }

  /* Modal */
  .modal-overlay {
    position: fixed; inset: 0; background: rgba(0,0,0,0.7); z-index: 1000;
    display: flex; align-items: center; justify-content: center; padding: 20px;
    backdrop-filter: blur(4px);
  }
  .modal {
    background: var(--bg2); border: 1px solid var(--border2); border-radius: 10px;
    width: 100%; max-width: 580px; max-height: 90vh; overflow-y: auto;
    box-shadow: 0 20px 60px rgba(0,0,0,0.6);
  }
  .modal-header {
    padding: 20px 24px; border-bottom: 1px solid var(--border);
    display: flex; align-items: center; justify-content: space-between;
  }
  .modal-title { font-size: 16px; font-weight: 800; color: #fff; }
  .modal-body { padding: 24px; }
  .modal-footer {
    padding: 16px 24px; border-top: 1px solid var(--border);
    display: flex; justify-content: flex-end; gap: 10px;
  }

  /* Auth screen */
  .auth-screen {
    min-height: 100vh; display: flex; align-items: center; justify-content: center;
    background: var(--bg);
    background-image:
      radial-gradient(ellipse 60% 40% at 20% 50%, rgba(0,229,160,0.04) 0%, transparent 70%),
      radial-gradient(ellipse 50% 60% at 80% 30%, rgba(0,153,255,0.04) 0%, transparent 70%);
  }
  .auth-card {
    width: 420px; background: var(--bg2); border: 1px solid var(--border);
    border-radius: 12px; padding: 40px; box-shadow: var(--shadow);
  }
  .auth-logo { text-align: center; margin-bottom: 32px; }
  .auth-logo .logo-icon { margin: 0 auto 12px; width: 48px; height: 48px; font-size: 24px; border-radius: 10px; }
  .auth-logo h1 { font-size: 20px; font-weight: 800; color: #fff; }
  .auth-logo p { font-size: 12px; color: var(--text2); margin-top: 4px; font-family: var(--font-mono); }
  .auth-form { display: flex; flex-direction: column; gap: 16px; }
  .auth-toggle { text-align: center; margin-top: 20px; font-size: 13px; color: var(--text2); }
  .auth-toggle span { color: var(--accent); cursor: pointer; font-weight: 700; }
  .auth-toggle span:hover { text-decoration: underline; }

  /* Prediction module */
  .pred-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 20px; }
  .pred-result {
    background: var(--bg3); border: 1px solid var(--border); border-radius: var(--r);
    padding: 20px; margin-top: 16px;
  }
  .risk-meter { margin: 16px 0; }
  .risk-bar-bg {
    height: 8px; background: var(--bg); border-radius: 99px; overflow: hidden; margin-top: 8px;
  }
  .risk-bar-fill { height: 100%; border-radius: 99px; transition: width 1s ease; }
  .risk-score { font-size: 48px; font-weight: 800; font-family: var(--font-mono); line-height: 1; }

  /* Insights */
  .insights-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; }
  .insight-card {
    background: var(--bg2); border: 1px solid var(--border); border-radius: var(--r);
    padding: 20px; transition: border-color 0.2s, transform 0.2s;
    cursor: default;
  }
  .insight-card:hover { border-color: var(--border2); transform: translateY(-3px); }
  .insight-icon { font-size: 28px; margin-bottom: 12px; }
  .insight-title { font-size: 14px; font-weight: 700; color: #fff; margin-bottom: 8px; }
  .insight-body { font-size: 12px; color: var(--text2); line-height: 1.6; }
  .insight-examples { margin-top: 12px; display: flex; flex-wrap: wrap; gap: 6px; }

  /* Users */
  .user-row-avatar {
    width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center;
    justify-content: center; font-size: 11px; font-weight: 700; color: #000; flex-shrink: 0;
  }

  /* Profile */
  .profile-header {
    display: flex; align-items: center; gap: 24px; padding: 28px;
    background: var(--bg2); border: 1px solid var(--border); border-radius: var(--r);
    margin-bottom: 20px;
  }
  .profile-avatar {
    width: 72px; height: 72px; border-radius: 50%; background: linear-gradient(135deg, var(--accent2), var(--accent));
    display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: 800; color: #000;
  }
  .profile-name { font-size: 22px; font-weight: 800; color: #fff; }
  .profile-meta { font-size: 12px; color: var(--text2); font-family: var(--font-mono); margin-top: 4px; }

  /* Section header */
  .section-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 20px; }
  .section-title { font-size: 14px; font-weight: 800; color: #fff; }

  /* Alert */
  .alert {
    border-radius: var(--r); padding: 12px 16px; font-size: 12px;
    border: 1px solid; display: flex; align-items: flex-start; gap: 10px; margin-bottom: 16px;
  }
  .alert.success { background: rgba(0,229,160,0.08); border-color: rgba(0,229,160,0.25); color: var(--accent); }
  .alert.error { background: rgba(255,64,96,0.08); border-color: rgba(255,64,96,0.25); color: var(--red); }

  /* Tag */
  .tag {
    font-size: 10px; font-family: var(--font-mono); background: var(--bg3);
    border: 1px solid var(--border); border-radius: 4px; padding: 2px 7px; color: var(--text2);
  }

  /* Divider */
  .divider { border: none; border-top: 1px solid var(--border); margin: 20px 0; }

  /* Loading pulse */
  @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.4} }
  .pulse { animation: pulse 1.4s ease-in-out infinite; }

  /* Tooltip custom */
  .recharts-tooltip-wrapper .recharts-default-tooltip {
    background: var(--bg3) !important; border: 1px solid var(--border2) !important;
    border-radius: var(--r) !important; font-family: var(--font-mono) !important;
    font-size: 11px !important;
  }

  /* Responsive helpers */
  @media (max-width: 900px) {
    .stats-grid { grid-template-columns: repeat(2, 1fr); }
    .charts-grid { grid-template-columns: 1fr; }
    .pred-grid { grid-template-columns: 1fr; }
    .insights-grid { grid-template-columns: 1fr; }
    .form-grid { grid-template-columns: 1fr; }
  }
`;

// ─── MOCK DATA ───────────────────────────────────────────────────────────────
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const predByMonth = MONTHS.map((m, i) => ({ month: m, predictions: Math.floor(40 + Math.sin(i/2)*20 + Math.random()*15) }));
const modelPie = [
  { name: "Neural Networks", value: 38 },
  { name: "Random Forest", value: 29 },
  { name: "Linear Regression", value: 18 },
  { name: "Gradient Boosting", value: 15 },
];
const co2Trend = [2015,2016,2017,2018,2019,2020,2021,2022,2023,2024].map((y,i)=>({
  year: y, co2: 399 + i*1.8 + Math.random()*0.5,
  temp: 0.87 + i*0.05 + (Math.random()-0.5)*0.02
}));
const PIE_COLORS = ["#00e5a0","#0099ff","#ff6b35","#f0c040"];

const DATASETS = [
  { id:1, name:"Global Temperature Anomaly 2024", source:"NASA", region:"Global", param:"Temperature", year:2024, size:"2.4 MB", desc:"Monthly global surface temp anomalies" },
  { id:2, name:"CO2 Concentration Data", source:"NOAA", region:"Arctic", param:"CO2", year:2024, size:"890 KB", desc:"Atmospheric CO2 measurements from Mauna Loa" },
  { id:3, name:"Indian Monsoon Rainfall", source:"Satellite", region:"South Asia", param:"Rainfall", year:2023, size:"5.1 MB", desc:"Satellite-derived monsoon precipitation data" },
  { id:4, name:"Sea Level Rise Monitor", source:"NASA", region:"Pacific", param:"Sea Level", year:2024, size:"1.7 MB", desc:"Altimetry-based sea level measurements" },
];

const PAPERS = [
  { id:1, title:"Deep Learning for Extreme Weather Prediction", author:"Chen et al.", year:2024, category:"Climate Prediction", abstract:"A transformer-based model for predicting hurricane intensity..." },
  { id:2, title:"ML-Driven Carbon Emission Monitoring", author:"Patel & Kumar", year:2023, category:"Carbon Emissions", abstract:"Real-time monitoring of industrial carbon emissions using satellite ML..." },
  { id:3, title:"Role of ML in Climate Change Prediction", author:"Jikar et al.", year:2025, category:"Climate Prediction", abstract:"Reviews ML's role in climate change prediction and mitigation strategies..." },
  { id:4, title:"Renewable Energy Optimization via Neural Networks", author:"Silva et al.", year:2024, category:"Renewable Energy", abstract:"Neural network architectures for optimizing solar and wind energy grids..." },
];

const USERS = [
  { id:1, name:"Dr. Priya Sharma", email:"priya@climate.org", role:"Admin", lastLogin:"2 mins ago", predictions:142, color:"#00e5a0" },
  { id:2, name:"Nayan Jikar", email:"nayan@dmiher.edu.in", role:"Researcher", lastLogin:"1 hour ago", predictions:87, color:"#0099ff" },
  { id:3, name:"Aditya Barhate", email:"aditya@dmiher.edu.in", role:"Researcher", lastLogin:"3 hours ago", predictions:63, color:"#ff6b35" },
  { id:4, name:"Yash Tale", email:"yash@dmiher.edu.in", role:"Researcher", lastLogin:"Yesterday", predictions:41, color:"#f0c040" },
];

// ─── AUTH SCREEN ─────────────────────────────────────────────────────────────
function AuthScreen({ onLogin }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ name:"", email:"admin@climate.org", password:"password123", role:"researcher" });
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.email || !form.password) { setError("All fields are required."); return; }
    if (mode === "register" && !form.name) { setError("Name is required."); return; }
    onLogin({ name: form.name || "Dr. Admin", email: form.email, role: form.role });
  }

  return (
    <div className="auth-screen">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="logo-icon">🌍</div>
          <h1>ClimateMLP</h1>
          <p>RESEARCH PLATFORM v2.0</p>
        </div>
        {error && <div className="alert error">⚠ {error}</div>}
        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === "register" && (
            <div className="form-group">
              <label>FULL NAME</label>
              <input type="text" placeholder="Dr. Jane Smith" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
            </div>
          )}
          <div className="form-group">
            <label>EMAIL ADDRESS</label>
            <input type="email" placeholder="researcher@example.com" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} />
          </div>
          <div className="form-group">
            <label>PASSWORD</label>
            <input type="password" placeholder="••••••••" value={form.password} onChange={e=>setForm({...form,password:e.target.value})} />
          </div>
          {mode === "register" && (
            <div className="form-group">
              <label>ROLE</label>
              <select value={form.role} onChange={e=>setForm({...form,role:e.target.value})}>
                <option value="researcher">Researcher</option>
                <option value="admin">Admin</option>
              </select>
            </div>
          )}
          <button type="submit" className="btn btn-primary" style={{justifyContent:"center",padding:"11px"}}>
            {mode === "login" ? "→ Sign In" : "→ Create Account"}
          </button>
        </form>
        <div className="auth-toggle">
          {mode === "login" ? <>No account? <span onClick={()=>{setMode("register");setError("")}}>Create one</span></> :
            <>Have an account? <span onClick={()=>{setMode("login");setError("")}}>Sign in</span></>}
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
function Dashboard() {
  const stats = [
    { label:"Climate Datasets", value:"47", delta:"+3 this week", dir:"up", icon:"🗂", color:"green" },
    { label:"ML Models", value:"12", delta:"+1 this month", dir:"up", icon:"🤖", color:"blue" },
    { label:"Predictions Run", value:"1,284", delta:"+128 today", dir:"up", icon:"📈", color:"orange" },
    { label:"Research Papers", value:"89", delta:"+5 uploaded", dir:"up", icon:"📄", color:"yellow" },
  ];

  return (
    <div>
      <div className="stats-grid">
        {stats.map(s => (
          <div key={s.label} className={`stat-card ${s.color}`}>
            <div className="stat-icon">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label.toUpperCase()}</div>
            <div className={`stat-delta ${s.dir}`}>↑ {s.delta}</div>
          </div>
        ))}
      </div>

      <div className="charts-grid">
        <div className="card">
          <div className="card-header"><span className="card-title">Predictions per Month</span><span className="tag">2024</span></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={predByMonth} margin={{top:0,right:0,left:-20,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a2e42" />
                <XAxis dataKey="month" tick={{fill:"#6a8fa8",fontSize:10,fontFamily:"Space Mono"}} axisLine={false} tickLine={false} />
                <YAxis tick={{fill:"#6a8fa8",fontSize:10,fontFamily:"Space Mono"}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{background:"#111d2a",border:"1px solid #243d56",borderRadius:"6px",fontFamily:"Space Mono",fontSize:"11px"}} />
                <Bar dataKey="predictions" fill="#00e5a0" radius={[3,3,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><span className="card-title">ML Models Distribution</span><span className="tag">ACTIVE</span></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={modelPie} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {modelPie.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{background:"#111d2a",border:"1px solid #243d56",borderRadius:"6px",fontFamily:"Space Mono",fontSize:"11px"}} />
                <Legend iconType="circle" iconSize={8} wrapperStyle={{fontSize:"11px",fontFamily:"Space Mono",color:"#6a8fa8"}} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card chart-full">
          <div className="card-header"><span className="card-title">CO₂ Level & Temperature Anomaly Trend</span><span className="badge green">LIVE DATA</span></div>
          <div className="card-body">
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={co2Trend} margin={{top:0,right:20,left:-10,bottom:0}}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1a2e42" />
                <XAxis dataKey="year" tick={{fill:"#6a8fa8",fontSize:10,fontFamily:"Space Mono"}} axisLine={false} tickLine={false} />
                <YAxis yAxisId="left" tick={{fill:"#6a8fa8",fontSize:10,fontFamily:"Space Mono"}} axisLine={false} tickLine={false} />
                <YAxis yAxisId="right" orientation="right" tick={{fill:"#6a8fa8",fontSize:10,fontFamily:"Space Mono"}} axisLine={false} tickLine={false} />
                <Tooltip contentStyle={{background:"#111d2a",border:"1px solid #243d56",borderRadius:"6px",fontFamily:"Space Mono",fontSize:"11px"}} />
                <Legend wrapperStyle={{fontSize:"11px",fontFamily:"Space Mono",color:"#6a8fa8"}} />
                <Line yAxisId="left" type="monotone" dataKey="co2" stroke="#0099ff" strokeWidth={2} dot={false} name="CO₂ (ppm)" />
                <Line yAxisId="right" type="monotone" dataKey="temp" stroke="#ff6b35" strokeWidth={2} dot={false} name="Temp Anomaly (°C)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-header"><span className="card-title">Recent Activity</span></div>
        <div className="card-body" style={{display:"flex",flexDirection:"column",gap:12}}>
          {[
            {icon:"📊",text:"New dataset uploaded: Indian Monsoon Rainfall 2024",time:"5 min ago",c:"green"},
            {icon:"🤖",text:"ML Prediction run: Extreme flood risk in Bangladesh — Score 78/100",time:"23 min ago",c:"orange"},
            {icon:"📄",text:"Research paper published: Deep Learning for Extreme Weather Prediction",time:"2 hours ago",c:"blue"},
            {icon:"👤",text:"New researcher registered: Yash Tale",time:"Yesterday",c:"yellow"},
          ].map((a,i)=>(
            <div key={i} style={{display:"flex",alignItems:"flex-start",gap:12,padding:"10px 0",borderBottom:"1px solid var(--border)"}}>
              <span style={{fontSize:18}}>{a.icon}</span>
              <div style={{flex:1}}>
                <div style={{fontSize:13,color:"var(--text)"}}>{a.text}</div>
                <div style={{fontSize:11,color:"var(--text3)",fontFamily:"var(--font-mono)",marginTop:3}}>{a.time}</div>
              </div>
              <span className={`badge ${a.c}`}>NEW</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── DATASETS ────────────────────────────────────────────────────────────────
function Datasets() {
  const [data, setData] = useState(DATASETS);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name:"", source:"NASA", region:"", param:"Temperature", year:"2024", desc:"" });
  const [success, setSuccess] = useState("");

  const params = ["All","Temperature","CO2","Rainfall","Sea Level","Humidity"];
  const filtered = data.filter(d =>
    (filter === "All" || d.param === filter) &&
    (d.name.toLowerCase().includes(search.toLowerCase()) || d.source.toLowerCase().includes(search.toLowerCase()))
  );

  function openEdit(ds) { setEditing(ds.id); setForm({ name:ds.name, source:ds.source, region:ds.region, param:ds.param, year:String(ds.year), desc:ds.desc }); setShowModal(true); }
  function openAdd() { setEditing(null); setForm({ name:"", source:"NASA", region:"", param:"Temperature", year:"2024", desc:"" }); setShowModal(true); }

  function handleSave() {
    if (!form.name || !form.region) return;
    if (editing) {
      setData(data.map(d => d.id===editing ? {...d,...form,year:parseInt(form.year)} : d));
    } else {
      setData([...data, {...form, id:Date.now(), year:parseInt(form.year), size:"—"}]);
    }
    setShowModal(false);
    setSuccess(editing ? "Dataset updated successfully." : "Dataset added successfully.");
    setTimeout(()=>setSuccess(""),3000);
  }

  function handleDelete(id) { setData(data.filter(d=>d.id!==id)); }

  const sourceColor = { NASA:"blue", NOAA:"green", Satellite:"orange" };

  return (
    <div>
      {success && <div className="alert success">✓ {success}</div>}
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search datasets..." value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <select style={{width:"auto"}} value={filter} onChange={e=>setFilter(e.target.value)}>
          {params.map(p=><option key={p}>{p}</option>)}
        </select>
        <button className="btn btn-primary" onClick={openAdd}>+ Add Dataset</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>DATASET NAME</th><th>SOURCE</th><th>REGION</th>
                <th>PARAMETER</th><th>YEAR</th><th>SIZE</th><th>ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(d=>(
                <tr key={d.id}>
                  <td><div style={{fontWeight:700,color:"#fff",fontSize:13}}>{d.name}</div><div style={{fontSize:11,color:"var(--text2)",marginTop:2}}>{d.desc}</div></td>
                  <td><span className={`badge ${sourceColor[d.source]||"blue"}`}>{d.source}</span></td>
                  <td className="mono">{d.region}</td>
                  <td><span className="tag">{d.param}</span></td>
                  <td className="mono">{d.year}</td>
                  <td className="mono">{d.size}</td>
                  <td>
                    <div style={{display:"flex",gap:6}}>
                      <button className="btn btn-secondary btn-sm" onClick={()=>openEdit(d)}>Edit</button>
                      <button className="btn btn-secondary btn-sm">⬇</button>
                      <button className="btn btn-danger btn-sm" onClick={()=>handleDelete(d.id)}>✕</button>
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length===0 && <tr><td colSpan={7} style={{textAlign:"center",color:"var(--text3)",padding:"32px"}}>No datasets found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={e=>{if(e.target===e.currentTarget)setShowModal(false)}}>
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">{editing?"Edit Dataset":"Add New Dataset"}</span>
              <button className="btn btn-secondary btn-sm btn-icon" onClick={()=>setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group full"><label>DATASET NAME</label><input type="text" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="e.g. Global Temp Anomaly 2024" /></div>
                <div className="form-group"><label>SOURCE</label><select value={form.source} onChange={e=>setForm({...form,source:e.target.value})}><option>NASA</option><option>NOAA</option><option>Satellite</option><option>Other</option></select></div>
                <div className="form-group"><label>REGION</label><input type="text" value={form.region} onChange={e=>setForm({...form,region:e.target.value})} placeholder="e.g. Global / Asia" /></div>
                <div className="form-group"><label>CLIMATE PARAMETER</label><select value={form.param} onChange={e=>setForm({...form,param:e.target.value})}><option>Temperature</option><option>CO2</option><option>Rainfall</option><option>Sea Level</option><option>Humidity</option></select></div>
                <div className="form-group"><label>YEAR</label><input type="number" value={form.year} onChange={e=>setForm({...form,year:e.target.value})} /></div>
                <div className="form-group full"><label>DESCRIPTION</label><textarea value={form.desc} onChange={e=>setForm({...form,desc:e.target.value})} placeholder="Brief description of this dataset..." /></div>
                <div className="form-group full">
                  <label>UPLOAD CSV FILE</label>
                  <div style={{border:"1px dashed var(--border2)",borderRadius:"var(--r)",padding:"20px",textAlign:"center",color:"var(--text3)",fontSize:12,fontFamily:"var(--font-mono)"}}>
                    📁 Drag & drop CSV or click to browse<br/><span style={{fontSize:10}}>Max 50MB</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>{editing?"Save Changes":"Add Dataset"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── PREDICTIONS ─────────────────────────────────────────────────────────────
function Predictions() {
  const [form, setForm] = useState({ temp:"28", co2:"415", humidity:"72", rainfall:"120", region:"South Asia", year:"2025", model:"Random Forest" });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  function runPrediction() {
    setLoading(true);
    setTimeout(() => {
      const temp = parseFloat(form.temp), co2 = parseFloat(form.co2);
      const base = (temp/50)*40 + (co2/500)*30 + (Math.random()*30);
      const score = Math.min(99, Math.round(base));
      const level = score > 75 ? "CRITICAL" : score > 50 ? "HIGH" : score > 30 ? "MODERATE" : "LOW";
      const color = score > 75 ? "#ff4060" : score > 50 ? "#ff6b35" : score > 30 ? "#f0c040" : "#00e5a0";
      setResult({ score, level, color,
        extremeWeather: Math.round(20 + score * 0.6),
        drought: Math.round(10 + score * 0.4),
        flood: Math.round(15 + score * 0.5),
        model: form.model
      });
      setLoading(false);
    }, 1200);
  }

  return (
    <div className="pred-grid">
      <div>
        <div className="card">
          <div className="card-header"><span className="card-title">Prediction Inputs</span></div>
          <div className="card-body">
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {[
                {label:"TEMPERATURE (°C)",k:"temp",type:"number",ph:"e.g. 28"},
                {label:"CO₂ LEVEL (ppm)",k:"co2",type:"number",ph:"e.g. 415"},
                {label:"HUMIDITY (%)",k:"humidity",type:"number",ph:"e.g. 72"},
                {label:"RAINFALL (mm)",k:"rainfall",type:"number",ph:"e.g. 120"},
                {label:"REGION",k:"region",type:"text",ph:"e.g. South Asia"},
                {label:"YEAR",k:"year",type:"number",ph:"2025"},
              ].map(f=>(
                <div className="form-group" key={f.k}>
                  <label>{f.label}</label>
                  <input type={f.type} value={form[f.k]} onChange={e=>setForm({...form,[f.k]:e.target.value})} placeholder={f.ph} />
                </div>
              ))}
              <div className="form-group">
                <label>ML MODEL</label>
                <select value={form.model} onChange={e=>setForm({...form,model:e.target.value})}>
                  <option>Linear Regression</option>
                  <option>Random Forest</option>
                  <option>Neural Networks</option>
                  <option>Gradient Boosting</option>
                </select>
              </div>
              <button className="btn btn-primary" style={{justifyContent:"center"}} onClick={runPrediction} disabled={loading}>
                {loading ? <span className="pulse">⏳ Running Model...</span> : "▶ Run Prediction"}
              </button>
            </div>
          </div>
        </div>
      </div>

      <div>
        {result ? (
          <div className="card">
            <div className="card-header">
              <span className="card-title">Prediction Results</span>
              <span className="badge" style={{background:`rgba(${result.score>75?"255,64,96":result.score>50?"255,107,53":result.score>30?"240,192,64":"0,229,160"},0.1)`,color:result.color,borderColor:result.color+"44"}}>
                {result.level} RISK
              </span>
            </div>
            <div className="card-body">
              <div style={{textAlign:"center",marginBottom:24}}>
                <div style={{fontSize:11,color:"var(--text3)",fontFamily:"var(--font-mono)",letterSpacing:"0.1em",marginBottom:8}}>CLIMATE RISK SCORE</div>
                <div className="risk-score" style={{color:result.color}}>{result.score}<span style={{fontSize:24,opacity:0.5}}>/100</span></div>
                <div className="risk-meter">
                  <div className="risk-bar-bg">
                    <div className="risk-bar-fill" style={{width:`${result.score}%`,background:result.color}} />
                  </div>
                </div>
                <div style={{fontSize:11,color:"var(--text2)",fontFamily:"var(--font-mono)"}}>Model: {result.model}</div>
              </div>

              <hr className="divider" />

              <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12}}>
                {[
                  {label:"Extreme Weather",val:result.extremeWeather,color:"#ff4060"},
                  {label:"Drought Risk",val:result.drought,color:"#ff6b35"},
                  {label:"Flood Risk",val:result.flood,color:"#0099ff"},
                ].map(m=>(
                  <div key={m.label} style={{background:"var(--bg3)",borderRadius:"var(--r)",padding:"14px",textAlign:"center",border:"1px solid var(--border)"}}>
                    <div style={{fontSize:22,fontWeight:800,fontFamily:"var(--font-mono)",color:m.color}}>{m.val}%</div>
                    <div style={{fontSize:10,color:"var(--text3)",marginTop:4,letterSpacing:"0.05em"}}>{m.label.toUpperCase()}</div>
                  </div>
                ))}
              </div>

              <hr className="divider" />
              <div style={{fontSize:12,color:"var(--text2)",lineHeight:1.7}}>
                <strong style={{color:"var(--text)"}}>Analysis:</strong> Based on {form.region} data for {form.year}, with CO₂ at {form.co2} ppm and temperature {form.temp}°C,
                the {form.model} model predicts a <strong style={{color:result.color}}>{result.level.toLowerCase()} climate risk</strong> scenario.
                {result.score > 50 ? " Immediate mitigation strategies are recommended." : " Continued monitoring is advised."}
              </div>
            </div>
          </div>
        ) : (
          <div className="card" style={{height:"100%",minHeight:400}}>
            <div style={{display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",height:"100%",padding:"60px 40px",textAlign:"center",gap:16}}>
              <span style={{fontSize:48}}>🔮</span>
              <div style={{fontSize:16,fontWeight:700,color:"var(--text2)"}}>Run a Prediction</div>
              <div style={{fontSize:12,color:"var(--text3)",maxWidth:260,lineHeight:1.6}}>Fill in the climate parameters on the left and click Run Prediction to generate a climate risk assessment.</div>
            </div>
          </div>
        )}

        <div className="card" style={{marginTop:16}}>
          <div className="card-header"><span className="card-title">Recent Predictions</span></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>REGION</th><th>YEAR</th><th>MODEL</th><th>SCORE</th></tr></thead>
              <tbody>
                {[
                  {region:"South Asia",year:2025,model:"Random Forest",score:72,color:"orange"},
                  {region:"Arctic",year:2024,model:"Neural Networks",score:88,color:"red"},
                  {region:"Sub-Saharan",year:2025,model:"Gradient Boost",score:61,color:"orange"},
                  {region:"North America",year:2024,model:"Linear Reg",score:34,color:"green"},
                ].map((r,i)=>(
                  <tr key={i}>
                    <td>{r.region}</td>
                    <td className="mono">{r.year}</td>
                    <td><span className="tag">{r.model}</span></td>
                    <td><span className={`badge ${r.color}`}>{r.score}/100</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── PAPERS ──────────────────────────────────────────────────────────────────
function Papers() {
  const [data, setData] = useState(PAPERS);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ title:"", author:"", year:"2024", category:"Climate Prediction", abstract:"" });
  const [success, setSuccess] = useState("");

  const cats = ["All","Climate Prediction","Carbon Emissions","Renewable Energy","Disaster Prediction"];
  const filtered = data.filter(p =>
    (category==="All"||p.category===category) &&
    (p.title.toLowerCase().includes(search.toLowerCase())||p.author.toLowerCase().includes(search.toLowerCase()))
  );

  function handleAdd() {
    if (!form.title||!form.author) return;
    setData([...data,{...form,id:Date.now(),year:parseInt(form.year)}]);
    setShowModal(false);
    setSuccess("Paper uploaded successfully.");
    setTimeout(()=>setSuccess(""),3000);
  }

  const catColor = {"Climate Prediction":"blue","Carbon Emissions":"orange","Renewable Energy":"green","Disaster Prediction":"red"};

  return (
    <div>
      {success && <div className="alert success">✓ {success}</div>}
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search papers..." value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <select style={{width:"auto"}} value={category} onChange={e=>setCategory(e.target.value)}>
          {cats.map(c=><option key={c}>{c}</option>)}
        </select>
        <button className="btn btn-primary" onClick={()=>setShowModal(true)}>+ Upload Paper</button>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(320px,1fr))",gap:16}}>
        {filtered.map(p=>(
          <div key={p.id} className="card" style={{transition:"transform 0.2s,border-color 0.2s",cursor:"default"}}
            onMouseEnter={e=>e.currentTarget.style.transform="translateY(-3px)"}
            onMouseLeave={e=>e.currentTarget.style.transform=""}>
            <div className="card-body">
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:12}}>
                <span className={`badge ${catColor[p.category]||"blue"}`}>{p.category}</span>
                <span style={{fontSize:11,fontFamily:"var(--font-mono)",color:"var(--text3)"}}>{p.year}</span>
              </div>
              <div style={{fontSize:15,fontWeight:700,color:"#fff",marginBottom:6,lineHeight:1.3}}>{p.title}</div>
              <div style={{fontSize:12,color:"var(--accent2)",fontWeight:600,marginBottom:10}}>{p.author}</div>
              <div style={{fontSize:12,color:"var(--text2)",lineHeight:1.6,display:"-webkit-box",WebkitLineClamp:3,WebkitBoxOrient:"vertical",overflow:"hidden"}}>{p.abstract}</div>
              <div style={{display:"flex",gap:8,marginTop:16}}>
                <button className="btn btn-secondary btn-sm" style={{flex:1,justifyContent:"center"}}>⬇ Download PDF</button>
                <button className="btn btn-secondary btn-sm btn-icon" onClick={()=>setData(data.filter(x=>x.id!==p.id))}>✕</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="modal-overlay" onClick={e=>{if(e.target===e.currentTarget)setShowModal(false)}}>
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Upload Research Paper</span>
              <button className="btn btn-secondary btn-sm btn-icon" onClick={()=>setShowModal(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-grid">
                <div className="form-group full"><label>TITLE</label><input type="text" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Paper title" /></div>
                <div className="form-group"><label>AUTHOR(S)</label><input type="text" value={form.author} onChange={e=>setForm({...form,author:e.target.value})} placeholder="Author et al." /></div>
                <div className="form-group"><label>YEAR</label><input type="number" value={form.year} onChange={e=>setForm({...form,year:e.target.value})} /></div>
                <div className="form-group full"><label>CATEGORY</label>
                  <select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>
                    {cats.slice(1).map(c=><option key={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group full"><label>ABSTRACT</label><textarea value={form.abstract} onChange={e=>setForm({...form,abstract:e.target.value})} placeholder="Brief abstract..." /></div>
                <div className="form-group full">
                  <label>PDF FILE</label>
                  <div style={{border:"1px dashed var(--border2)",borderRadius:"var(--r)",padding:"20px",textAlign:"center",color:"var(--text3)",fontSize:12,fontFamily:"var(--font-mono)"}}>
                    📄 Upload PDF (max 25MB)
                  </div>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={()=>setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleAdd}>Upload Paper</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── INSIGHTS ────────────────────────────────────────────────────────────────
function Insights() {
  const insights = [
    { icon:"⚡", title:"Renewable Energy Optimization", color:"yellow",
      body:"ML models analyze solar irradiance, cloud patterns, and turbine performance data to maximize energy yield. Predictive maintenance algorithms reduce downtime by up to 30%.",
      examples:["Tesla Solar Forecasting","DeepMind Wind Farm AI","Smart Grid Balancing"] },
    { icon:"🌪", title:"Disaster Prediction", color:"red",
      body:"Random Forest and neural network models process topography, real-time rainfall, and historical flood patterns to issue early warnings — reducing casualties significantly.",
      examples:["NOAA Hurricane AI","Bangladesh Flood Model","Wildfire Risk Index"] },
    { icon:"🏭", title:"Carbon Emission Monitoring", color:"orange",
      body:"Satellite imagery combined with regression models and K-means clustering identifies high-emission zones in real time, supporting corporate sustainability compliance.",
      examples:["Climate TRACE","Google Earth Engine","Carbon Tracker"] },
    { icon:"🌳", title:"Deforestation Detection", color:"green",
      body:"Convolutional neural networks applied to Sentinel-2 satellite data detect illegal logging and land-use changes within 48 hours — enabling rapid policy response.",
      examples:["Global Forest Watch","Amazon DETER System","PRODES Monitoring"] },
  ];
  const colorMap = {yellow:"var(--warn)",red:"var(--red)",orange:"var(--accent3)",green:"var(--accent)"};

  return (
    <div>
      <div className="insights-grid">
        {insights.map(ins=>(
          <div key={ins.title} className="insight-card" style={{borderTop:`2px solid ${colorMap[ins.color]}`}}>
            <div className="insight-icon">{ins.icon}</div>
            <div className="insight-title">{ins.title}</div>
            <div className="insight-body">{ins.body}</div>
            <div className="insight-examples">
              {ins.examples.map(ex=><span key={ex} className="tag">{ex}</span>)}
            </div>
          </div>
        ))}
      </div>

      <div className="card" style={{marginTop:16}}>
        <div className="card-header"><span className="card-title">ML Impact Metrics Across Domains</span></div>
        <div className="card-body">
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={[
              {domain:"Energy Efficiency",improvement:28},
              {domain:"Disaster Warning",improvement:41},
              {domain:"CO₂ Reduction",improvement:19},
              {domain:"Deforestation",improvement:35},
              {domain:"Agriculture",improvement:23},
              {domain:"Sea Level",improvement:12},
            ]} margin={{top:0,right:0,left:-10,bottom:20}}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1a2e42" />
              <XAxis dataKey="domain" tick={{fill:"#6a8fa8",fontSize:9,fontFamily:"Space Mono"}} angle={-30} textAnchor="end" axisLine={false} tickLine={false} />
              <YAxis tick={{fill:"#6a8fa8",fontSize:10,fontFamily:"Space Mono"}} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{background:"#111d2a",border:"1px solid #243d56",borderRadius:"6px",fontFamily:"Space Mono",fontSize:"11px"}} />
              <Bar dataKey="improvement" name="Improvement (%)" fill="#00e5a0" radius={[3,3,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

// ─── USERS ───────────────────────────────────────────────────────────────────
function Users() {
  const [users, setUsers] = useState(USERS);
  const [search, setSearch] = useState("");

  const filtered = users.filter(u=>u.name.toLowerCase().includes(search.toLowerCase())||u.email.toLowerCase().includes(search.toLowerCase()));

  function changeRole(id, role) { setUsers(users.map(u=>u.id===id?{...u,role}:u)); }
  function deleteUser(id) { setUsers(users.filter(u=>u.id!==id)); }

  return (
    <div>
      <div className="toolbar">
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input type="text" placeholder="Search users..." value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <button className="btn btn-primary">+ Invite User</button>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead><tr><th>USER</th><th>EMAIL</th><th>ROLE</th><th>LAST LOGIN</th><th>PREDICTIONS</th><th>ACTIONS</th></tr></thead>
            <tbody>
              {filtered.map(u=>(
                <tr key={u.id}>
                  <td>
                    <div style={{display:"flex",alignItems:"center",gap:10}}>
                      <div className="user-row-avatar" style={{background:u.color}}>{u.name[0]}</div>
                      <div style={{fontWeight:700,color:"#fff",fontSize:13}}>{u.name}</div>
                    </div>
                  </td>
                  <td className="mono" style={{fontSize:11}}>{u.email}</td>
                  <td>
                    <span className={`badge ${u.role==="Admin"?"orange":"blue"}`}>{u.role}</span>
                  </td>
                  <td style={{fontSize:12,color:"var(--text2)"}}>{u.lastLogin}</td>
                  <td className="mono">{u.predictions}</td>
                  <td>
                    <div style={{display:"flex",gap:6}}>
                      <select style={{width:"auto",fontSize:11,padding:"4px 8px"}} value={u.role} onChange={e=>changeRole(u.id,e.target.value)}>
                        <option>Researcher</option><option>Admin</option>
                      </select>
                      <button className="btn btn-danger btn-sm" onClick={()=>deleteUser(u.id)}>✕</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── PROFILE ─────────────────────────────────────────────────────────────────
function Profile({ user }) {
  const [form, setForm] = useState({ name: user.name, email: user.email });
  const [saved, setSaved] = useState(false);

  function handleSave(e) { e.preventDefault(); setSaved(true); setTimeout(()=>setSaved(false),2500); }

  return (
    <div>
      <div className="profile-header">
        <div className="profile-avatar">{user.name[0]}</div>
        <div>
          <div className="profile-name">{user.name}</div>
          <div className="profile-meta">{user.role.toUpperCase()} · {user.email}</div>
          <div style={{marginTop:10,display:"flex",gap:20}}>
            {[{label:"Predictions",val:"142"},{label:"Papers",val:"8"},{label:"Datasets",val:"23"}].map(s=>(
              <div key={s.label} style={{textAlign:"center"}}>
                <div style={{fontSize:18,fontWeight:800,fontFamily:"var(--font-mono)",color:"#fff"}}>{s.val}</div>
                <div style={{fontSize:10,color:"var(--text3)",letterSpacing:"0.08em"}}>{s.label.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:20}}>
        <div className="card">
          <div className="card-header"><span className="card-title">Edit Profile</span></div>
          <div className="card-body">
            {saved && <div className="alert success">✓ Profile updated successfully.</div>}
            <form onSubmit={handleSave} style={{display:"flex",flexDirection:"column",gap:14}}>
              <div className="form-group"><label>DISPLAY NAME</label><input type="text" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} /></div>
              <div className="form-group"><label>EMAIL ADDRESS</label><input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} /></div>
              <div className="form-group"><label>PROFILE PICTURE</label>
                <div style={{border:"1px dashed var(--border2)",borderRadius:"var(--r)",padding:"16px",textAlign:"center",color:"var(--text3)",fontSize:12,fontFamily:"var(--font-mono)"}}>
                  📷 Upload image
                </div>
              </div>
              <button type="submit" className="btn btn-primary" style={{justifyContent:"center"}}>Save Changes</button>
            </form>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><span className="card-title">Change Password</span></div>
          <div className="card-body">
            <div style={{display:"flex",flexDirection:"column",gap:14}}>
              {["CURRENT PASSWORD","NEW PASSWORD","CONFIRM NEW PASSWORD"].map(l=>(
                <div className="form-group" key={l}><label>{l}</label><input type="password" placeholder="••••••••" /></div>
              ))}
              <button className="btn btn-primary" style={{justifyContent:"center"}}>Update Password</button>
            </div>
          </div>
        </div>

        <div className="card" style={{gridColumn:"1/-1"}}>
          <div className="card-header"><span className="card-title">Prediction History</span></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>DATE</th><th>REGION</th><th>MODEL</th><th>RISK SCORE</th><th>LEVEL</th></tr></thead>
              <tbody>
                {[
                  {date:"2026-03-25",region:"South Asia",model:"Random Forest",score:72,level:"HIGH",c:"orange"},
                  {date:"2026-03-20",region:"Arctic",model:"Neural Networks",score:88,level:"CRITICAL",c:"red"},
                  {date:"2026-03-15",region:"Western Africa",model:"Gradient Boosting",score:55,level:"HIGH",c:"orange"},
                  {date:"2026-03-10",region:"Central Europe",model:"Linear Regression",score:29,level:"LOW",c:"green"},
                ].map((r,i)=>(
                  <tr key={i}>
                    <td className="mono" style={{fontSize:11}}>{r.date}</td>
                    <td>{r.region}</td>
                    <td><span className="tag">{r.model}</span></td>
                    <td className="mono">{r.score}/100</td>
                    <td><span className={`badge ${r.c}`}>{r.level}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────────────────────
const NAV = [
  { section:"MAIN", items:[
    { id:"dashboard", label:"Dashboard", icon:"◈" },
    { id:"datasets",  label:"Climate Datasets", icon:"🗂" },
    { id:"predictions",label:"ML Predictions", icon:"📈" },
    { id:"papers",    label:"Research Papers", icon:"📄" },
  ]},
  { section:"ANALYSIS", items:[
    { id:"insights",  label:"Mitigation Insights", icon:"🌱" },
  ]},
  { section:"ADMIN", items:[
    { id:"users",     label:"User Management", icon:"👥" },
    { id:"profile",   label:"Profile Settings", icon:"👤" },
  ]},
];

const PAGE_TITLES = {
  dashboard:"Dashboard",datasets:"Climate Datasets",predictions:"ML Predictions",
  papers:"Research Papers",insights:"Mitigation Insights",users:"User Management",profile:"Profile Settings"
};

export default function App() {
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");

  if (!user) return (
    <>
      <style>{css}</style>
      <AuthScreen onLogin={setUser} />
    </>
  );

  return (
    <>
      <style>{css}</style>
      <div className="app">
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-mark">
              <div className="logo-icon">🌍</div>
              <div>
                <div className="logo-text">ClimateMLP</div>
                <div className="logo-sub">RESEARCH PLATFORM</div>
              </div>
            </div>
          </div>
          <nav className="sidebar-nav">
            {NAV.map(sec=>(
              <div key={sec.section}>
                <div className="nav-section-label">{sec.section}</div>
                {sec.items.map(item=>(
                  <div key={item.id} className={`nav-item ${page===item.id?"active":""}`} onClick={()=>setPage(item.id)}>
                    <span className="icon">{item.icon}</span>
                    {item.label}
                  </div>
                ))}
              </div>
            ))}
          </nav>
          <div className="sidebar-footer">
            <div className="avatar">{user.name[0]}</div>
            <div className="avatar-info">
              <div className="avatar-name">{user.name}</div>
              <div className="avatar-role">{(user.role||"researcher").toUpperCase()}</div>
            </div>
            <button className="btn btn-secondary btn-sm btn-icon" onClick={()=>setUser(null)} title="Logout">↩</button>
          </div>
        </aside>

        <div className="main">
          <div className="topbar">
            <div className="topbar-title">{PAGE_TITLES[page]}</div>
            <span className="topbar-badge">ML PLATFORM v2.0</span>
          </div>
          <div className="content">
            {page==="dashboard"   && <Dashboard />}
            {page==="datasets"    && <Datasets />}
            {page==="predictions" && <Predictions />}
            {page==="papers"      && <Papers />}
            {page==="insights"    && <Insights />}
            {page==="users"       && <Users />}
            {page==="profile"     && <Profile user={user} />}
          </div>
        </div>
      </div>
    </>
  );
}
