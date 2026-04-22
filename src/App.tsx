import { useState, useEffect, useCallback } from "react";

// ─── Fonts ───────────────────────────────────────────────────────────────────
const FONT_LINK = "https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Sans:wght@300;400;500;600&display=swap";

// ─── Palette ─────────────────────────────────────────────────────────────────
const CSS = `
  @import url('${FONT_LINK}');
  :root {
    --ink:      #1a1520;
    --paper:    #faf8f5;
    --mist:     #f0ecf7;
    --lavender: #c8b8e8;
    --violet:   #7c5cbf;
    --rose:     #e07b8a;
    --sage:     #6aab8e;
    --amber:    #e8a050;
    --steel:    #7a8ba0;
    --card:     #ffffff;
    --border:   #e2ddf0;
    --shadow:   rgba(124,92,191,0.10);
  }
  *, *::before, *::after { box-sizing: border-box; margin:0; padding:0; }
  body { font-family:'DM Sans',sans-serif; background:var(--paper); color:var(--ink); }

  /* ── Layout ── */
  .app { min-height:100vh; display:flex; flex-direction:column; }
  .header { background:var(--ink); color:#fff; padding:18px 28px; display:flex; align-items:center; gap:14px; }
  .header h1 { font-family:'DM Serif Display',serif; font-size:1.45rem; letter-spacing:.02em; }
  .header-sub { font-size:.78rem; opacity:.55; margin-top:2px; font-weight:300; }
  .nav { background:var(--card); border-bottom:1px solid var(--border); display:flex; overflow-x:auto; gap:2px; padding:0 12px; }
  .nav-btn { padding:12px 18px; font-family:'DM Sans',sans-serif; font-size:.8rem; font-weight:500; border:none; background:transparent; cursor:pointer; color:var(--steel); border-bottom:2px solid transparent; transition:all .2s; white-space:nowrap; }
  .nav-btn.active { color:var(--violet); border-bottom-color:var(--violet); }
  .nav-btn:hover:not(.active) { color:var(--ink); background:var(--mist); }
  .main { flex:1; padding:24px; max-width:920px; margin:0 auto; width:100%; }

  /* ── Cards ── */
  .card { background:var(--card); border:1px solid var(--border); border-radius:14px; padding:22px; margin-bottom:18px; box-shadow:0 2px 12px var(--shadow); }
  .card-title { font-family:'DM Serif Display',serif; font-size:1.1rem; margin-bottom:16px; display:flex; align-items:center; gap:8px; }
  .card-title .icon { font-size:1.2rem; }

  /* ── Form ── */
  label { display:block; font-size:.78rem; font-weight:600; color:var(--steel); text-transform:uppercase; letter-spacing:.06em; margin-bottom:5px; }
  input[type=text],input[type=number],input[type=time],input[type=date],select,textarea {
    width:100%; padding:9px 13px; border:1.5px solid var(--border); border-radius:8px;
    font-family:'DM Sans',sans-serif; font-size:.88rem; background:var(--paper);
    color:var(--ink); transition:border .2s; outline:none;
  }
  input:focus,select:focus,textarea:focus { border-color:var(--violet); background:#fff; }
  textarea { resize:vertical; min-height:70px; }
  .field { margin-bottom:14px; }
  .row { display:grid; gap:14px; }
  .row-2 { grid-template-columns:1fr 1fr; }
  .row-3 { grid-template-columns:1fr 1fr 1fr; }
  @media(max-width:600px){ .row-2,.row-3 { grid-template-columns:1fr; } }

  /* ── Buttons ── */
  .btn { padding:9px 20px; border-radius:9px; border:none; font-family:'DM Sans',sans-serif; font-weight:600; font-size:.85rem; cursor:pointer; transition:all .15s; }
  .btn-primary { background:var(--violet); color:#fff; }
  .btn-primary:hover { background:#6648aa; transform:translateY(-1px); box-shadow:0 4px 14px rgba(124,92,191,.35); }
  .btn-secondary { background:var(--mist); color:var(--violet); border:1.5px solid var(--lavender); }
  .btn-secondary:hover { background:var(--lavender); }
  .btn-danger { background:#fde8eb; color:#c0394a; border:1.5px solid #f0b8c0; }
  .btn-danger:hover { background:#f0b8c0; }
  .btn-sm { padding:5px 13px; font-size:.78rem; }
  .btn-group { display:flex; gap:9px; flex-wrap:wrap; margin-top:6px; }

  /* ── Chips ── */
  .chips { display:flex; flex-wrap:wrap; gap:6px; }
  .chip { padding:5px 12px; border-radius:20px; font-size:.78rem; font-weight:500; border:1.5px solid var(--border); background:var(--paper); cursor:pointer; transition:all .15s; }
  .chip.selected { background:var(--violet); color:#fff; border-color:var(--violet); }
  .chip.selected-rose { background:var(--rose); color:#fff; border-color:var(--rose); }
  .chip.selected-sage { background:var(--sage); color:#fff; border-color:var(--sage); }
  .chip.selected-amber { background:var(--amber); color:#fff; border-color:var(--amber); }
  .chip:hover:not(.selected):not(.selected-rose):not(.selected-sage):not(.selected-amber) { border-color:var(--lavender); background:var(--mist); }

  /* ── Slider ── */
  .slider-wrap { position:relative; }
  .pain-slider { -webkit-appearance:none; width:100%; height:6px; border-radius:3px; outline:none; }
  .pain-slider::-webkit-slider-thumb { -webkit-appearance:none; width:20px; height:20px; border-radius:50%; background:var(--violet); cursor:pointer; box-shadow:0 2px 6px rgba(124,92,191,.4); }
  .slider-labels { display:flex; justify-content:space-between; font-size:.7rem; color:var(--steel); margin-top:4px; }
  .pain-badge { display:inline-block; padding:3px 12px; border-radius:12px; font-weight:700; font-size:.9rem; margin-left:10px; }

  /* ── Log list ── */
  .log-item { background:var(--mist); border-radius:10px; padding:14px 16px; margin-bottom:10px; display:flex; justify-content:space-between; align-items:flex-start; gap:10px; }
  .log-item-main { flex:1; }
  .log-item-date { font-size:.72rem; color:var(--steel); font-weight:600; text-transform:uppercase; letter-spacing:.05em; }
  .log-item-title { font-family:'DM Serif Display',serif; font-size:1rem; margin:3px 0; }
  .log-item-meta { font-size:.78rem; color:var(--steel); display:flex; flex-wrap:wrap; gap:8px; margin-top:4px; }
  .badge { padding:2px 9px; border-radius:9px; font-size:.72rem; font-weight:600; }
  .badge-violet { background:#ede6ff; color:var(--violet); }
  .badge-rose { background:#fde8eb; color:#c0394a; }
  .badge-sage { background:#e3f5ec; color:#3a8a62; }
  .badge-amber { background:#fdf0e0; color:#b07020; }
  .badge-steel { background:#edf2f7; color:var(--steel); }

  /* ── Stats ── */
  .stat-grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(150px,1fr)); gap:14px; }
  .stat-box { background:var(--mist); border-radius:12px; padding:16px; text-align:center; }
  .stat-num { font-family:'DM Serif Display',serif; font-size:2rem; color:var(--violet); }
  .stat-label { font-size:.74rem; color:var(--steel); font-weight:600; text-transform:uppercase; letter-spacing:.05em; margin-top:3px; }

  /* ── Section ── */
  .section-title { font-family:'DM Serif Display',serif; font-size:.95rem; color:var(--violet); margin:18px 0 10px; border-bottom:1px solid var(--border); padding-bottom:6px; }

  /* ── Toggle ── */
  .toggle-row { display:flex; align-items:center; gap:12px; margin-bottom:10px; }
  .toggle { position:relative; width:42px; height:24px; }
  .toggle input { opacity:0; width:0; height:0; }
  .toggle-slider { position:absolute; cursor:pointer; inset:0; background:#ddd; border-radius:24px; transition:.3s; }
  .toggle-slider:before { content:''; position:absolute; width:18px; height:18px; left:3px; bottom:3px; background:#fff; border-radius:50%; transition:.3s; }
  .toggle input:checked + .toggle-slider { background:var(--violet); }
  .toggle input:checked + .toggle-slider:before { transform:translateX(18px); }
  .toggle-label { font-size:.85rem; font-weight:500; }

  /* ── Empty state ── */
  .empty { text-align:center; padding:48px 24px; color:var(--steel); }
  .empty-icon { font-size:2.5rem; margin-bottom:12px; }
  .empty p { font-size:.88rem; }

  /* ── Warnings ── */
  .warning-box { background:#fff8e6; border:1.5px solid #f0c070; border-radius:10px; padding:12px 16px; font-size:.82rem; color:#8a5a00; margin-top:10px; display:flex; gap:8px; align-items:flex-start; }

  /* ── Print styles ── */
  @media print {
    .nav, .header-actions, .btn, .no-print { display:none!important; }
    .card { break-inside:avoid; box-shadow:none; border:1px solid #ccc; }
    .main { padding:0; max-width:100%; }
    body { background:#fff; }
  }
`;

// ─── Helpers ──────────────────────────────────────────────────────────────────
const today = () => new Date().toISOString().split("T")[0];
const now = () => new Date().toTimeString().slice(0, 5);
const uid = () => Math.random().toString(36).slice(2, 9);
const painColor = (v) => v <= 3 ? "#6aab8e" : v <= 6 ? "#e8a050" : "#e07b8a";
const painLabel = (v) => ["—","Minimal","Mild","Mild+","Moderate","Moderate","Significant","Severe","Severe","Very Severe","Worst"][v] || "";

const STORAGE_KEY = "migraine_diary_v2";
const load = () => { try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"); } catch { return null; } };
const save = (d) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(d)); } catch {} };

// ─── Initial State ────────────────────────────────────────────────────────────
const INIT = {
  attacks: [],
  wellness: [],
  medications: [],
  settings: { name: "", menstrualTracking: false, weatherAlerts: false },
};

// ─── Data ─────────────────────────────────────────────────────────────────────
const PAIN_LOCATIONS = ["Forehead","Left side","Right side","Behind eye (left)","Behind eye (right)","Back of head","Neck","Crown","Both sides","Full head"];
const PAIN_TYPES = ["Throbbing","Stabbing","Pressure","Burning","Squeezing","Dull ache","Sharp"];
const AURA_TYPES = ["Visual (zigzag lines)","Blind spots","Flashing lights","Tingling","Numbness","Speech difficulty","Weakness","Confusion"];
const SYMPTOMS = ["Nausea","Vomiting","Light sensitivity","Sound sensitivity","Smell sensitivity","Dizziness","Vertigo","Brain fog","Speech difficulty","Tingling","Numbness","Neck stiffness","Fatigue","Mood changes","Blurred vision","Yawning","Food cravings","Irritability","Increased urination"];
const TRIGGERS_LIFESTYLE = ["Lack of sleep","Oversleeping","Stress","Dehydration","Skipping meals","Screen time","Overexertion","Travel/jet lag","Alcohol withdrawal","Caffeine change"];
const TRIGGERS_FOOD = ["Alcohol (wine)","Beer","Caffeine increase","Caffeine decrease","Chocolate","Aged cheese","Processed meat","MSG","Artificial sweeteners","Citrus","Nuts","Fermented foods"];
const TRIGGERS_ENV = ["Weather pressure drop","Heat/humidity","Strong smells","Bright lights","Loud noise","Smoke","Cold air","High altitude"];
const TRIGGERS_HORMONAL = ["Menstrual (before)","Menstrual (during)","Ovulation","Pregnancy","Hormonal contraception","Hormone therapy"];
const MEDICATIONS_COMMON = ["Ibuprofen","Naproxen","Aspirin","Paracetamol/Acetaminophen","Sumatriptan","Rizatriptan","Eletriptan","Zolmitriptan","Ergotamine","Metoclopramide","Domperidone","Prochlorperazine","Erenumab (Aimovig)","Fremanezumab (Ajovy)","Galcanezumab (Emgality)","Propranolol","Amitriptyline","Topiramate","Valproate","Venlafaxine","Magnesium","Riboflavin (B2)","CoQ10","Botox injection"];
const ROUTES = ["Tablet/Capsule","Dispersible tablet","Nasal spray","Injection","Suppository","Patch","IV/Infusion"];
const MENSTRUAL_PHASES = ["Day 1 (Period start)","Day 2","Day 3","Day 4","Day 5+","Follicular phase","Ovulation (~day 14)","Luteal phase","PMS phase","Post-period"];

// ─── Components ───────────────────────────────────────────────────────────────

function PainSlider({ value, onChange }) {
  return (
    <div className="slider-wrap">
      <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:6 }}>
        <span style={{ fontSize:".82rem", color:"var(--steel)" }}>Pain intensity:</span>
        <span className="pain-badge" style={{ background: painColor(value)+"22", color: painColor(value) }}>{value}/10 — {painLabel(value)}</span>
      </div>
      <input type="range" min={0} max={10} value={value} onChange={e => onChange(+e.target.value)}
        className="pain-slider"
        style={{ background:`linear-gradient(to right, ${painColor(value)} ${value*10}%, #e0d8f0 ${value*10}%)` }} />
      <div className="slider-labels"><span>0 None</span><span>5 Moderate</span><span>10 Worst</span></div>
    </div>
  );
}

function ChipGroup({ options, selected, onToggle, colorClass="selected" }) {
  return (
    <div className="chips">
      {options.map(o => (
        <span key={o} className={`chip ${selected.includes(o) ? colorClass : ""}`} onClick={() => onToggle(o)}>{o}</span>
      ))}
    </div>
  );
}

function Toggle({ checked, onChange, label }) {
  return (
    <div className="toggle-row">
      <label className="toggle">
        <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
        <span className="toggle-slider"></span>
      </label>
      <span className="toggle-label">{label}</span>
    </div>
  );
}

// ─── TABS ─────────────────────────────────────────────────────────────────────
const TABS = [
  { id:"log",    label:"➕ Log Attack" },
  { id:"diary",  label:"📋 My Diary" },
  { id:"wellness",label:"🌿 Daily Wellness" },
  { id:"meds",   label:"💊 Medications" },
  { id:"stats",  label:"📊 Insights" },
  { id:"print",  label:"🖨️ Print Report" },
];

// ─── LOG ATTACK TAB ───────────────────────────────────────────────────────────
function LogAttackTab({ onSave }) {
  const blank = {
    id: uid(), date: today(), startTime: now(), endTime: "",
    type: "migraine", intensity: 5, locations: [], painTypes: [],
    onsetType: "gradual", aura: false, auraTypes: [],
    symptoms: [], triggers: [],
    notes: "", disability: { missedWork: false, stayedInBed: false, functionPct: 100, darkRoom: false, cancelledPlans: false },
    menstrualPhase: "",
    meds: [],
  };
  const [f, setF] = useState(blank);
  const [saved, setSaved] = useState(false);

  const tog = (key, val) => setF(p => ({ ...p, [key]: p[key].includes(val) ? p[key].filter(x=>x!==val) : [...p[key], val] }));

  const addMed = () => setF(p => ({ ...p, meds: [...p.meds, { id:uid(), name:"", dose:"", route:"Tablet/Capsule", time: now(), worked:"", sideEffect:"" }] }));
  const updMed = (id, k, v) => setF(p => ({ ...p, meds: p.meds.map(m => m.id===id ? {...m,[k]:v} : m) }));
  const delMed = (id) => setF(p => ({ ...p, meds: p.meds.filter(m => m.id!==id) }));

  const medOveruse = f.meds.length >= 3;

  const handleSave = () => {
    if (!f.date) return alert("Please enter a date.");
    onSave({ ...f, savedAt: new Date().toISOString() });
    setSaved(true);
    setTimeout(() => { setSaved(false); setF({ ...blank, id:uid() }); }, 1800);
  };

  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">🗓️</span> Attack Details</div>
        <div className="row row-3">
          <div className="field"><label>Date</label><input type="date" value={f.date} onChange={e=>setF(p=>({...p,date:e.target.value}))} /></div>
          <div className="field"><label>Start Time</label><input type="time" value={f.startTime} onChange={e=>setF(p=>({...p,startTime:e.target.value}))} /></div>
          <div className="field"><label>End Time (if over)</label><input type="time" value={f.endTime} onChange={e=>setF(p=>({...p,endTime:e.target.value}))} /></div>
        </div>
        <div className="field">
          <label>Type</label>
          <div className="chips" style={{marginTop:4}}>
            {["migraine","headache","cluster","tension","silent migraine"].map(t => (
              <span key={t} className={`chip ${f.type===t?"selected":""}`} onClick={()=>setF(p=>({...p,type:t}))}>{t.charAt(0).toUpperCase()+t.slice(1)}</span>
            ))}
          </div>
        </div>
        <div className="field" style={{marginTop:10}}><PainSlider value={f.intensity} onChange={v=>setF(p=>({...p,intensity:v}))} /></div>
        <div className="field">
          <label>Onset Type</label>
          <div className="chips" style={{marginTop:4}}>
            {["Sudden","Gradual","On waking","During sleep"].map(t=>(
              <span key={t} className={`chip ${f.onsetType===t?"selected":""}`} onClick={()=>setF(p=>({...p,onsetType:t}))}>{t}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">📍</span> Pain Location & Type</div>
        <div className="section-title">Location</div>
        <ChipGroup options={PAIN_LOCATIONS} selected={f.locations} onToggle={v=>tog("locations",v)} />
        <div className="section-title" style={{marginTop:14}}>Pain Character</div>
        <ChipGroup options={PAIN_TYPES} selected={f.painTypes} onToggle={v=>tog("painTypes",v)} colorClass="selected-rose" />
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">✨</span> Aura</div>
        <Toggle checked={f.aura} onChange={v=>setF(p=>({...p,aura:v}))} label="I had aura before/during this attack" />
        {f.aura && <><div className="section-title">Aura Types</div><ChipGroup options={AURA_TYPES} selected={f.auraTypes} onToggle={v=>tog("auraTypes",v)} colorClass="selected-amber" /></>}
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">🤕</span> Symptoms</div>
        <ChipGroup options={SYMPTOMS} selected={f.symptoms} onToggle={v=>tog("symptoms",v)} colorClass="selected-rose" />
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">⚡</span> Triggers</div>
        <div className="section-title">Lifestyle</div>
        <ChipGroup options={TRIGGERS_LIFESTYLE} selected={f.triggers} onToggle={v=>tog("triggers",v)} />
        <div className="section-title">Food & Drink</div>
        <ChipGroup options={TRIGGERS_FOOD} selected={f.triggers} onToggle={v=>tog("triggers",v)} colorClass="selected-amber" />
        <div className="section-title">Environmental</div>
        <ChipGroup options={TRIGGERS_ENV} selected={f.triggers} onToggle={v=>tog("triggers",v)} colorClass="selected-sage" />
        <div className="section-title">Hormonal</div>
        <ChipGroup options={TRIGGERS_HORMONAL} selected={f.triggers} onToggle={v=>tog("triggers",v)} colorClass="selected-rose" />
        <div className="field" style={{marginTop:12}}>
          <label>Menstrual Phase (optional)</label>
          <select value={f.menstrualPhase} onChange={e=>setF(p=>({...p,menstrualPhase:e.target.value}))}>
            <option value="">— not tracking —</option>
            {MENSTRUAL_PHASES.map(m=><option key={m}>{m}</option>)}
          </select>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">💊</span> Medications Taken</div>
        {f.meds.map((m,i) => (
          <div key={m.id} style={{background:"var(--mist)",borderRadius:10,padding:12,marginBottom:10}}>
            <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
              <strong style={{fontSize:".82rem",color:"var(--violet)"}}>Medication {i+1}</strong>
              <button className="btn btn-danger btn-sm" onClick={()=>delMed(m.id)}>Remove</button>
            </div>
            <div className="row row-2">
              <div className="field">
                <label>Name</label>
                <input type="text" list={`meds-list-${m.id}`} value={m.name} onChange={e=>updMed(m.id,"name",e.target.value)} placeholder="e.g. Sumatriptan" />
                <datalist id={`meds-list-${m.id}`}>{MEDICATIONS_COMMON.map(n=><option key={n} value={n}/>)}</datalist>
              </div>
              <div className="field"><label>Dose</label><input type="text" value={m.dose} onChange={e=>updMed(m.id,"dose",e.target.value)} placeholder="e.g. 50mg" /></div>
            </div>
            <div className="row row-3">
              <div className="field"><label>Route</label>
                <select value={m.route} onChange={e=>updMed(m.id,"route",e.target.value)}>
                  {ROUTES.map(r=><option key={r}>{r}</option>)}
                </select>
              </div>
              <div className="field"><label>Time Taken</label><input type="time" value={m.time} onChange={e=>updMed(m.id,"time",e.target.value)} /></div>
              <div className="field"><label>Effectiveness</label>
                <select value={m.worked} onChange={e=>updMed(m.id,"worked",e.target.value)}>
                  <option value="">—</option>
                  <option>Complete relief</option><option>Good relief</option><option>Partial relief</option><option>No effect</option><option>Made it worse</option>
                </select>
              </div>
            </div>
            <div className="field"><label>Side effects</label><input type="text" value={m.sideEffect} onChange={e=>updMed(m.id,"sideEffect",e.target.value)} placeholder="e.g. drowsiness" /></div>
          </div>
        ))}
        {medOveruse && <div className="warning-box">⚠️ <span>You've logged {f.meds.length} medications for this attack. Frequent pain-reliever use (10–15+ days/month) can cause <strong>medication overuse headache (MOH)</strong>. Please discuss with your doctor.</span></div>}
        <button className="btn btn-secondary btn-sm" onClick={addMed} style={{marginTop:8}}>+ Add Medication</button>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">📉</span> Disability & Impact</div>
        <div className="row row-2">
          <div>
            <Toggle checked={f.disability.missedWork} onChange={v=>setF(p=>({...p,disability:{...p.disability,missedWork:v}}))} label="Missed work/school" />
            <Toggle checked={f.disability.stayedInBed} onChange={v=>setF(p=>({...p,disability:{...p.disability,stayedInBed:v}}))} label="Stayed in bed" />
            <Toggle checked={f.disability.darkRoom} onChange={v=>setF(p=>({...p,disability:{...p.disability,darkRoom:v}}))} label="Needed dark room" />
            <Toggle checked={f.disability.cancelledPlans} onChange={v=>setF(p=>({...p,disability:{...p.disability,cancelledPlans:v}}))} label="Cancelled plans" />
          </div>
          <div className="field">
            <label>Ability to function: {f.disability.functionPct}%</label>
            <input type="range" min={0} max={100} value={f.disability.functionPct}
              onChange={e=>setF(p=>({...p,disability:{...p.disability,functionPct:+e.target.value}}))}
              style={{width:"100%",marginTop:8}} />
            <div className="slider-labels"><span>0% Bedridden</span><span>100% Normal</span></div>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">📝</span> Notes</div>
        <div className="field"><textarea value={f.notes} onChange={e=>setF(p=>({...p,notes:e.target.value}))} placeholder="Anything else you want to remember about this attack..." /></div>
      </div>

      <div style={{display:"flex",gap:10,marginBottom:32}}>
        <button className="btn btn-primary" onClick={handleSave} style={{minWidth:160}}>
          {saved ? "✓ Saved!" : "Save Attack"}
        </button>
        <button className="btn btn-secondary" onClick={()=>setF({...blank,id:uid()})}>Reset</button>
      </div>
    </div>
  );
}

// ─── DIARY TAB ────────────────────────────────────────────────────────────────
function DiaryTab({ attacks, onDelete }) {
  const sorted = [...attacks].sort((a,b)=>b.date.localeCompare(a.date));
  if (!sorted.length) return <div className="empty"><div className="empty-icon">📖</div><p>No attacks logged yet.<br/>Use the "Log Attack" tab to get started.</p></div>;
  return (
    <div>
      <div style={{marginBottom:14,fontSize:".85rem",color:"var(--steel)"}}>{attacks.length} attack{attacks.length!==1?"s":""} recorded</div>
      {sorted.map(a => {
        const dur = a.startTime && a.endTime ? (() => {
          const [sh,sm] = a.startTime.split(":").map(Number);
          const [eh,em] = a.endTime.split(":").map(Number);
          const mins = (eh*60+em)-(sh*60+sm);
          if (mins<=0) return "";
          return mins>=60 ? `${Math.floor(mins/60)}h ${mins%60}m` : `${mins}m`;
        })() : "";
        return (
          <div key={a.id} className="log-item">
            <div className="log-item-main">
              <div className="log-item-date">{a.date} {a.startTime && `· ${a.startTime}`}{dur && ` · ${dur}`}</div>
              <div className="log-item-title">{a.type.charAt(0).toUpperCase()+a.type.slice(1)} — Pain {a.intensity}/10</div>
              <div className="log-item-meta">
                {a.locations.slice(0,2).map(l=><span key={l} className="badge badge-violet">{l}</span>)}
                {a.symptoms.slice(0,3).map(s=><span key={s} className="badge badge-steel">{s}</span>)}
                {a.triggers.slice(0,2).map(t=><span key={t} className="badge badge-amber">{t}</span>)}
                {a.aura && <span className="badge badge-rose">Aura</span>}
                {a.disability?.missedWork && <span className="badge badge-rose">Missed work</span>}
                {dur && <span className="badge badge-sage">⏱ {dur}</span>}
              </div>
              {a.meds.length>0 && <div style={{marginTop:6,fontSize:".75rem",color:"var(--steel)"}}>💊 {a.meds.map(m=>m.name||"Unnamed").join(", ")}</div>}
              {a.notes && <div style={{marginTop:6,fontSize:".78rem",color:"#555",fontStyle:"italic"}}>"{a.notes.slice(0,80)}{a.notes.length>80?"…":""}"</div>}
            </div>
            <button className="btn btn-danger btn-sm no-print" onClick={()=>{ if(window.confirm("Delete this entry?")) onDelete(a.id); }}>✕</button>
          </div>
        );
      })}
    </div>
  );
}

// ─── WELLNESS TAB ─────────────────────────────────────────────────────────────
function WellnessTab({ entries, onSave }) {
  const blank = { id:uid(), date:today(), sleep:7, sleepQuality:3, hydration:3, stress:3, exercise:"none", caffeine:1, meals:3, mood:3, notes:"" };
  const [f, setF] = useState(blank);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onSave({ ...f, savedAt: new Date().toISOString() });
    setSaved(true);
    setTimeout(()=>{ setSaved(false); setF({...blank,id:uid()}); },1500);
  };

  const Scale = ({label, value, onChange, min=1, max=5, labels=[]}) => (
    <div className="field">
      <label>{label}: <strong style={{color:"var(--violet)"}}>{value}{labels[value-1]?" — "+labels[value-1]:""}</strong></label>
      <input type="range" min={min} max={max} value={value} onChange={e=>onChange(+e.target.value)} style={{width:"100%",marginTop:4}} />
      {labels.length>0 && <div className="slider-labels"><span>{labels[0]}</span><span>{labels[Math.floor(labels.length/2)]}</span><span>{labels[labels.length-1]}</span></div>}
    </div>
  );

  const sorted = [...entries].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,7);

  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">🌿</span> Daily Check-in — {f.date}</div>
        <div className="row row-2">
          <div className="field"><label>Date</label><input type="date" value={f.date} onChange={e=>setF(p=>({...p,date:e.target.value}))} /></div>
          <div className="field"><label>Hours of sleep</label><input type="number" min={0} max={24} step={0.5} value={f.sleep} onChange={e=>setF(p=>({...p,sleep:+e.target.value}))} /></div>
        </div>
        <Scale label="Sleep quality" value={f.sleepQuality} onChange={v=>setF(p=>({...p,sleepQuality:v}))} labels={["Poor","Fair","OK","Good","Excellent"]} />
        <Scale label="Hydration" value={f.hydration} onChange={v=>setF(p=>({...p,hydration:v}))} labels={["Very poor","Low","OK","Good","Excellent"]} />
        <Scale label="Stress level" value={f.stress} onChange={v=>setF(p=>({...p,stress:v}))} labels={["Very low","Low","Moderate","High","Extreme"]} />
        <Scale label="Mood" value={f.mood} onChange={v=>setF(p=>({...p,mood:v}))} labels={["Very low","Low","Neutral","Good","Great"]} />
        <div className="row row-3">
          <div className="field">
            <label>Exercise</label>
            <select value={f.exercise} onChange={e=>setF(p=>({...p,exercise:e.target.value}))}>
              <option value="none">None</option><option value="light">Light walk</option><option value="moderate">Moderate</option><option value="intense">Intense</option><option value="yoga">Yoga/stretch</option>
            </select>
          </div>
          <div className="field"><label>Caffeine (cups)</label><input type="number" min={0} max={20} value={f.caffeine} onChange={e=>setF(p=>({...p,caffeine:+e.target.value}))} /></div>
          <div className="field"><label>Meals eaten</label><input type="number" min={0} max={8} value={f.meals} onChange={e=>setF(p=>({...p,meals:+e.target.value}))} /></div>
        </div>
        <div className="field"><label>Notes</label><textarea value={f.notes} onChange={e=>setF(p=>({...p,notes:e.target.value}))} placeholder="How are you feeling today?" /></div>
        <button className="btn btn-primary" onClick={handleSave}>{saved?"✓ Saved!":"Save Daily Log"}</button>
      </div>

      {sorted.length>0 && (
        <div className="card">
          <div className="card-title"><span className="icon">📅</span> Recent Wellness (Last 7 Days)</div>
          {sorted.map(e=>(
            <div key={e.id} className="log-item">
              <div className="log-item-main">
                <div className="log-item-date">{e.date}</div>
                <div className="log-item-meta">
                  <span className="badge badge-steel">😴 Sleep: {e.sleep}h</span>
                  <span className="badge badge-sage">💧 Hydration: {e.hydration}/5</span>
                  <span className="badge badge-amber">😤 Stress: {e.stress}/5</span>
                  <span className="badge badge-violet">😊 Mood: {e.mood}/5</span>
                  {e.caffeine>0 && <span className="badge badge-steel">☕ {e.caffeine} caffeine</span>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── MEDICATIONS TAB ──────────────────────────────────────────────────────────
function MedicationsTab({ attacks }) {
  const allMeds = attacks.flatMap(a => a.meds.map(m=>({...m, attackDate:a.date, attackIntensity:a.intensity})));
  const medNames = [...new Set(allMeds.map(m=>m.name).filter(Boolean))];

  const medDaysThisMonth = () => {
    const thisMonth = today().slice(0,7);
    const days = new Set(allMeds.filter(m=>m.attackDate?.startsWith(thisMonth)).map(m=>m.attackDate));
    return days.size;
  };

  const moh = medDaysThisMonth() >= 10;

  return (
    <div>
      {moh && <div className="warning-box" style={{marginBottom:14}}>⚠️ <div><strong>Medication Overuse Warning:</strong> You've taken pain medications on {medDaysThisMonth()} days this month. Using acute headache medications on 10 or more days per month can cause <strong>Medication Overuse Headache (MOH)</strong> — also called "rebound headache." Please speak with your neurologist or doctor.</div></div>}

      <div className="card">
        <div className="card-title"><span className="icon">💊</span> Medication History</div>
        {allMeds.length===0 ? <div className="empty" style={{padding:"24px 0"}}><p>No medications logged yet. Add them when logging an attack.</p></div> : (
          <div>
            {medNames.map(name => {
              const uses = allMeds.filter(m=>m.name===name);
              const worked = uses.filter(m=>m.worked==="Complete relief"||m.worked==="Good relief");
              const eff = uses.length ? Math.round(worked.length/uses.length*100) : 0;
              return (
                <div key={name} className="log-item" style={{flexDirection:"column",gap:6}}>
                  <div style={{display:"flex",justifyContent:"space-between"}}>
                    <strong style={{fontFamily:"'DM Serif Display',serif"}}>{name}</strong>
                    <span className="badge badge-violet">{uses.length} use{uses.length!==1?"s":""}</span>
                  </div>
                  <div className="log-item-meta">
                    <span className="badge badge-sage">✅ {eff}% effective</span>
                    {uses[0]?.dose && <span className="badge badge-steel">Dose: {uses[0].dose}</span>}
                    {uses[0]?.route && <span className="badge badge-steel">{uses[0].route}</span>}
                  </div>
                  <div style={{fontSize:".75rem",color:"var(--steel)"}}>Last used: {uses.sort((a,b)=>b.attackDate.localeCompare(a.attackDate))[0]?.attackDate}</div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      <div className="card">
        <div className="card-title"><span className="icon">🛡️</span> Preventive Medication Tracker</div>
        <p style={{fontSize:".84rem",color:"var(--steel)",marginBottom:12}}>Track your daily preventive medication compliance below. (This feature is for your own records — log preventive meds as attacks with intensity 0, or note them in the wellness log.)</p>
        <div className="warning-box" style={{marginBottom:0}}>💡 <span>Common preventives: Propranolol, Amitriptyline, Topiramate, Valproate, CGRP antibodies (monthly injection), Botox (every 3 months), Magnesium, Riboflavin (B2), CoQ10.</span></div>
      </div>
    </div>
  );
}

// ─── STATS TAB ────────────────────────────────────────────────────────────────
function StatsTab({ attacks, wellness }) {
  if (attacks.length===0) return <div className="empty"><div className="empty-icon">📊</div><p>Log at least a few attacks to see your insights and patterns.</p></div>;

  const thisMonth = today().slice(0,7);
  const lastMonth = (() => { const d=new Date(); d.setMonth(d.getMonth()-1); return d.toISOString().slice(0,7); })();

  const thisMonthAttacks = attacks.filter(a=>a.date.startsWith(thisMonth));
  const lastMonthAttacks = attacks.filter(a=>a.date.startsWith(lastMonth));
  const avgPain = attacks.length ? (attacks.reduce((s,a)=>s+a.intensity,0)/attacks.length).toFixed(1) : 0;
  const avgDur = (() => {
    const withDur = attacks.filter(a=>a.startTime&&a.endTime);
    if(!withDur.length) return "—";
    const avg = withDur.reduce((s,a)=>{ const [sh,sm]=a.startTime.split(":").map(Number); const [eh,em]=a.endTime.split(":").map(Number); return s+(eh*60+em-sh*60-sm); },0)/withDur.length;
    return avg>=60 ? `${Math.floor(avg/60)}h ${Math.round(avg%60)}m` : `${Math.round(avg)}m`;
  })();

  const topTriggers = (() => {
    const map={};
    attacks.forEach(a=>a.triggers.forEach(t=>{ map[t]=(map[t]||0)+1; }));
    return Object.entries(map).sort((a,b)=>b[1]-a[1]).slice(0,6);
  })();

  const topSymptoms = (() => {
    const map={};
    attacks.forEach(a=>a.symptoms.forEach(s=>{ map[s]=(map[s]||0)+1; }));
    return Object.entries(map).sort((a,b)=>b[1]-a[1]).slice(0,6);
  })();

  const disabilityPct = attacks.filter(a=>a.disability?.missedWork||a.disability?.stayedInBed).length;

  const medStats = (() => {
    const map={};
    attacks.flatMap(a=>a.meds).forEach(m=>{
      if(!m.name) return;
      if(!map[m.name]) map[m.name]={used:0,worked:0};
      map[m.name].used++;
      if(m.worked==="Complete relief"||m.worked==="Good relief") map[m.name].worked++;
    });
    return Object.entries(map).sort((a,b)=>b[1].used-a[1].used);
  })();

  return (
    <div>
      <div className="card">
        <div className="card-title"><span className="icon">📊</span> Summary</div>
        <div className="stat-grid">
          <div className="stat-box"><div className="stat-num">{attacks.length}</div><div className="stat-label">Total attacks</div></div>
          <div className="stat-box"><div className="stat-num">{thisMonthAttacks.length}</div><div className="stat-label">This month</div></div>
          <div className="stat-box"><div className="stat-num">{lastMonthAttacks.length}</div><div className="stat-label">Last month</div></div>
          <div className="stat-box"><div className="stat-num">{avgPain}</div><div className="stat-label">Avg pain</div></div>
          <div className="stat-box"><div className="stat-num">{avgDur}</div><div className="stat-label">Avg duration</div></div>
          <div className="stat-box"><div className="stat-num">{disabilityPct}</div><div className="stat-label">High-impact attacks</div></div>
        </div>
      </div>

      {topTriggers.length>0 && (
        <div className="card">
          <div className="card-title"><span className="icon">⚡</span> Top Triggers</div>
          {topTriggers.map(([t,c])=>(
            <div key={t} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              <div style={{flex:1,fontSize:".85rem"}}>{t}</div>
              <div style={{width:`${Math.round(c/attacks.length*100)}%`,minWidth:20,maxWidth:"50%",height:8,background:"var(--amber)",borderRadius:4,transition:"width .4s"}}/>
              <div style={{fontSize:".78rem",color:"var(--steel)",minWidth:28}}>{c}×</div>
            </div>
          ))}
        </div>
      )}

      {topSymptoms.length>0 && (
        <div className="card">
          <div className="card-title"><span className="icon">🤕</span> Most Common Symptoms</div>
          <div className="chips">
            {topSymptoms.map(([s,c])=>(
              <span key={s} className="chip selected" style={{cursor:"default"}}>{s} <strong>×{c}</strong></span>
            ))}
          </div>
        </div>
      )}

      {medStats.length>0 && (
        <div className="card">
          <div className="card-title"><span className="icon">💊</span> Medication Effectiveness</div>
          {medStats.map(([name,{used,worked}])=>(
            <div key={name} style={{display:"flex",alignItems:"center",gap:10,marginBottom:8}}>
              <div style={{flex:1,fontSize:".85rem"}}>{name} <span style={{color:"var(--steel)",fontSize:".75rem"}}>({used} uses)</span></div>
              <div style={{width:`${Math.round(worked/used*100)}%`,minWidth:8,maxWidth:"40%",height:8,background:"var(--sage)",borderRadius:4}}/>
              <div style={{fontSize:".78rem",color:"var(--steel)",minWidth:36}}>{Math.round(worked/used*100)}%</div>
            </div>
          ))}
        </div>
      )}

      <div className="card">
        <div className="card-title"><span className="icon">🗓️</span> Attack Type Breakdown</div>
        <div className="chips">
          {[...new Set(attacks.map(a=>a.type))].map(t=>{
            const n=attacks.filter(a=>a.type===t).length;
            return <span key={t} className="chip selected-sage" style={{cursor:"default"}}>{t.charAt(0).toUpperCase()+t.slice(1)}: <strong>{n}</strong></span>;
          })}
        </div>
      </div>
    </div>
  );
}

// ─── PRINT REPORT TAB ────────────────────────────────────────────────────────
function PrintTab({ attacks, wellness, settings }) {
  const [range, setRange] = useState(30);
  const cutoff = new Date(); cutoff.setDate(cutoff.getDate()-range);
  const filtered = attacks.filter(a=>new Date(a.date)>=cutoff).sort((a,b)=>b.date.localeCompare(a.date));

  const handlePrint = () => window.print();

  return (
    <div>
      <div className="card no-print">
        <div className="card-title"><span className="icon">🖨️</span> Doctor Visit Report</div>
        <p style={{fontSize:".85rem",color:"var(--steel)",marginBottom:14}}>Generate a printable summary to bring to your neurologist or doctor. Use your browser's Print function (Ctrl+P / Cmd+P).</p>
        <div className="row row-2">
          <div className="field">
            <label>Report period</label>
            <select value={range} onChange={e=>setRange(+e.target.value)}>
              <option value={14}>Last 14 days</option>
              <option value={30}>Last 30 days</option>
              <option value={90}>Last 3 months</option>
              <option value={180}>Last 6 months</option>
              <option value={365}>Last 12 months</option>
            </select>
          </div>
          <div style={{display:"flex",alignItems:"flex-end"}}>
            <button className="btn btn-primary" onClick={handlePrint}>🖨️ Print / Save PDF</button>
          </div>
        </div>
      </div>

      {/* Print-friendly report */}
      <div className="card" id="print-report">
        <div style={{textAlign:"center",marginBottom:20,borderBottom:"2px solid var(--border)",paddingBottom:16}}>
          <div style={{fontFamily:"'DM Serif Display',serif",fontSize:"1.5rem",marginBottom:4}}>Migraine Diary Report</div>
          <div style={{fontSize:".82rem",color:"var(--steel)"}}>
            {settings.name && <strong>{settings.name} · </strong>}
            Period: Last {range} days · Generated: {today()}
          </div>
        </div>

        <div className="stat-grid" style={{marginBottom:20}}>
          <div className="stat-box"><div className="stat-num">{filtered.length}</div><div className="stat-label">Total attacks</div></div>
          <div className="stat-box"><div className="stat-num">{filtered.length ? (filtered.reduce((s,a)=>s+a.intensity,0)/filtered.length).toFixed(1) : "—"}</div><div className="stat-label">Avg pain</div></div>
          <div className="stat-box"><div className="stat-num">{filtered.filter(a=>a.disability?.missedWork||a.disability?.stayedInBed).length}</div><div className="stat-label">High-impact days</div></div>
          <div className="stat-box"><div className="stat-num">{filtered.filter(a=>a.aura).length}</div><div className="stat-label">With aura</div></div>
        </div>

        <div className="section-title">Attack Log</div>
        {filtered.length===0 ? <p style={{color:"var(--steel)",fontSize:".85rem"}}>No attacks in this period.</p> :
          filtered.map(a=>(
            <div key={a.id} style={{borderBottom:"1px solid var(--border)",padding:"10px 0",fontSize:".82rem"}}>
              <div style={{display:"flex",gap:12,marginBottom:4,alignItems:"center"}}>
                <strong>{a.date}</strong>
                <span>{a.startTime}{a.endTime?" – "+a.endTime:""}</span>
                <span className="badge badge-violet">{a.type}</span>
                <span className="badge" style={{background:painColor(a.intensity)+"22",color:painColor(a.intensity)}}>Pain {a.intensity}/10</span>
                {a.aura && <span className="badge badge-amber">Aura</span>}
              </div>
              {a.locations.length>0 && <div><strong>Location:</strong> {a.locations.join(", ")}</div>}
              {a.symptoms.length>0 && <div><strong>Symptoms:</strong> {a.symptoms.join(", ")}</div>}
              {a.triggers.length>0 && <div><strong>Triggers:</strong> {a.triggers.join(", ")}</div>}
              {a.meds.length>0 && <div><strong>Medications:</strong> {a.meds.map(m=>`${m.name||"?"} ${m.dose||""}${m.worked?" ("+m.worked+")":""}`).join(" · ")}</div>}
              {(a.disability?.missedWork||a.disability?.stayedInBed||a.disability?.cancelledPlans) && (
                <div><strong>Impact:</strong> {[a.disability.missedWork&&"Missed work",a.disability.stayedInBed&&"Bed rest",a.disability.cancelledPlans&&"Cancelled plans"].filter(Boolean).join(", ")}</div>
              )}
              {a.notes && <div style={{fontStyle:"italic",color:"#555"}}>Note: {a.notes}</div>}
            </div>
          ))
        }

        <div style={{marginTop:16,padding:"12px",background:"var(--mist)",borderRadius:8,fontSize:".78rem",color:"var(--steel)"}}>
          This report was generated by a personal migraine diary. For medical decisions, always consult your healthcare provider.
        </div>
      </div>
    </div>
  );
}

// ─── MAIN APP ─────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab] = useState("log");
  const [data, setData] = useState(() => load() || INIT);

  useEffect(() => { save(data); }, [data]);

  const addAttack = useCallback(a => setData(p=>({...p, attacks:[...p.attacks, a]})), []);
  const delAttack = useCallback(id => setData(p=>({...p, attacks:p.attacks.filter(a=>a.id!==id)})), []);
  const addWellness = useCallback(e => setData(p=>({...p, wellness:[...p.wellness, e]})), []);

  return (
    <>
      <style>{CSS}</style>
      <div className="app">
        <div className="header">
          <div>
            <h1>🧠 Migraine Diary</h1>
            <div className="header-sub">Track · Understand · Manage</div>
          </div>
          <div style={{marginLeft:"auto",fontSize:".78rem",opacity:.5}}>{data.attacks.length} attacks logged</div>
        </div>
        <nav className="nav">
          {TABS.map(t=>(
            <button key={t.id} className={`nav-btn ${tab===t.id?"active":""}`} onClick={()=>setTab(t.id)}>{t.label}</button>
          ))}
        </nav>
        <main className="main">
          {tab==="log"      && <LogAttackTab onSave={addAttack} />}
          {tab==="diary"    && <DiaryTab attacks={data.attacks} onDelete={delAttack} />}
          {tab==="wellness" && <WellnessTab entries={data.wellness} onSave={addWellness} />}
          {tab==="meds"     && <MedicationsTab attacks={data.attacks} />}
          {tab==="stats"    && <StatsTab attacks={data.attacks} wellness={data.wellness} />}
          {tab==="print"    && <PrintTab attacks={data.attacks} wellness={data.wellness} settings={data.settings} />}
        </main>
      </div>
    </>
  );
}