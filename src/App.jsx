import React, { useState, useMemo } from "react";
import {
  Search, ChevronRight, ChevronDown, RotateCcw, Clock, Trash2, Copy, X,
  Check, Info, PieChart, Settings, Percent, ArrowLeft, Layers, ListChecks,
  AlertTriangle, Send,
} from "lucide-react";

/* ── design tokens (derived from the provided screenshots) ───────────── */
const T = {
  appBg: "linear-gradient(180deg,#F1F0F9 0%,#E7E6F2 60%,#E4E3F0 100%)",
  card: "#FFFFFF",
  border: "#E7E7F1",
  borderSoft: "#EFEFF6",
  primary: "#6354C7",
  primaryDark: "#52449f",
  primarySoft: "#ECEBF9",
  primarySoftBd: "#D9D6F2",
  ink: "#2E2E48",
  inkSoft: "#5B5B73",
  muted: "#9A9AB0",
  tempBg: "#FBEFE0", tempInk: "#D98A28",
  permBg: "#E7EEFC", permInk: "#3B6FD4",
  idInk: "#5B6AC4",
  danger: "#E5484D", dangerBg: "#FCEBEB",
  okBg: "#E4F6EC", okInk: "#2E9E5B",
  flagBg: "#EFEAFB", flagInk: "#6354C7",
};
const FONT = '-apple-system,BlinkMacSystemFont,"Segoe UI",Inter,Roboto,Helvetica,Arial,sans-serif';

/* ── mock data ───────────────────────────────────────────────────────── */
const TOP = [
  [1, "Электроника и бытовая техника"], [998, "Товары для дома и дачи"],
  [257, "Красота и здоровье"], [768, "Спорт и активный отдых"],
  [1386, "Детям и мамам"], [1544, "Бытовая химия"], [1577, "Хобби и книги"],
  [1919, "Автотовары"], [2259, "Товары для животных"],
  [2523, "Аксессуары, часы, украшения"], [2720, "Продукты и напитки в бо…"],
  [2888, "Одежда и обувь одежда …"], [2891, "Одежда и обувь RU_1"],
  [3254, "Одежда, обувь"], [3574, "Товары для болельщиков"],
].map(([id, name]) => ({ id, name }));

const SUBS = {
  1: [
    { id: 2, name: "Телефоны и аксессуары", color: "#F5A623", indent: 0 },
    { id: 3, name: "Мобильные телефоны и смартфоны", color: "#E5484D", indent: 1 },
    { id: 4, name: "Умные часы и фитнес браслеты", color: "#E5484D", indent: 0 },
    { id: 5, name: "Стационарные телефоны NEW.", color: "#E5484D", indent: 0 },
    { id: 6, name: "Наушники и гарнитуры", color: "#E5484D", indent: 0 },
    { id: 3621, name: "алиас 1", color: "#3B6FD4", indent: 1 },
    { id: 7, name: "мвам чсси сми сми", color: "#E5484D", indent: 0 },
    { id: 8, name: "Аксессуары для умных часов и фитнес браслетов", color: "#3B6FD4", indent: 1 },
    { id: 9, name: "Стилусы", color: "#3B6FD4", indent: 1 },
  ],
};
const genericSubs = (base) => ([
  { id: base + 1, name: "Подкатегория A", color: "#6354C7", indent: 0 },
  { id: base + 2, name: "Подкатегория B", color: "#F5A623", indent: 1 },
  { id: base + 3, name: "Подкатегория C", color: "#3B6FD4", indent: 0 },
  { id: base + 4, name: "Подкатегория D", color: "#E5484D", indent: 1 },
]);
const subsFor = (catId) => SUBS[catId] || genericSubs(catId * 10);

const HISTORY = [
  { rate: "54", from: "27/06/26", to: "28/06/26", kind: "Временный" },
  { rate: "98", from: "21/06/26", to: "22/06/26", kind: "Временный" },
  { rate: "93", from: "18/06/26", to: "27/06/26", kind: "Временный" },
  { rate: "12.01", from: "16/06/26", to: "—", kind: "Постоянный" },
  { rate: "12", from: "13/06/26", to: "28/06/26", kind: "Временный" },
  { rate: "1", from: "12/06/26", to: "—", kind: "Постоянный" },
];

const PARTNER = {
  internalId: "312", ext: "fe0738b0-6d09-4365-a5d3-b729eff86b8f",
  name: "Division.", marketing: "Division 2",
};

let _qid = 100;
const seededQueues = [
  {
    id: 41, author: "S. Aliyeva", date: "19/06/26 11:20",
    scope: { type: "global" },
    items: [
      { id: ++_qid, catId: 4, catName: "Умные часы и фитнес браслеты", oldRate: "—", newRate: "8.5", from: "20/06/26", to: "30/06/26", kind: "Временный", batch: false, status: "pending" },
      { id: ++_qid, catId: 6, catName: "Наушники и гарнитуры", oldRate: "5", newRate: "7", from: "20/06/26", to: "—", kind: "Постоянный", batch: false, status: "pending" },
    ],
  },
  {
    id: 42, author: "K. Mammadov", date: "19/06/26 12:05",
    scope: { type: "partner", partner: "Division 2" },
    items: [
      { id: ++_qid, catId: 2, catName: "Телефоны и аксессуары", oldRate: "—", newRate: "4", from: "21/06/26", to: "25/06/26", kind: "Временный", batch: true, status: "pending" },
      { id: ++_qid, catId: 3, catName: "Мобильные телефоны и смартфоны", oldRate: "—", newRate: "4", from: "21/06/26", to: "25/06/26", kind: "Временный", batch: true, status: "pending" },
      { id: ++_qid, catId: 9, catName: "Стилусы", oldRate: "—", newRate: "4", from: "21/06/26", to: "25/06/26", kind: "Временный", batch: true, status: "pending" },
    ],
  },
];

/* ── tiny ui helpers ─────────────────────────────────────────────────── */
const Badge = ({ kind }) => (
  <span style={{
    fontSize: 12, fontWeight: 600, padding: "3px 10px", borderRadius: 8,
    background: kind === "Временный" ? T.tempBg : T.permBg,
    color: kind === "Временный" ? T.tempInk : T.permInk,
  }}>{kind}</span>
);
const Flag = () => (
  <span style={{
    fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 7,
    background: T.flagBg, color: T.flagInk, display: "inline-flex", alignItems: "center", gap: 4,
  }}><Layers size={11} /> Пакетное</span>
);
const Btn = ({ variant = "solid", children, onClick, disabled, style, size = "md" }) => {
  const pad = size === "sm" ? "7px 14px" : "10px 18px";
  const base = {
    border: "none", borderRadius: 12, cursor: disabled ? "default" : "pointer",
    fontFamily: FONT, fontWeight: 600, fontSize: 14, padding: pad,
    transition: "background .15s,opacity .15s", whiteSpace: "nowrap", ...style,
  };
  const styles = {
    solid: { background: disabled ? "#C9C5E6" : T.primary, color: "#fff" },
    outline: { background: "#fff", color: T.primary, border: `1.5px solid ${T.primary}` },
    ghost: { background: "transparent", color: T.inkSoft, border: `1.5px solid ${T.border}` },
    danger: { background: "#fff", color: T.danger, border: `1.5px solid ${T.danger}` },
    muted: { background: "#F0F0F6", color: T.muted, border: `1px solid ${T.border}` },
  };
  return <button disabled={disabled} onClick={onClick} style={{ ...base, ...styles[variant] }}>{children}</button>;
};
const Card = ({ children, style }) => (
  <div style={{ background: T.card, border: `1px solid ${T.border}`, borderRadius: 16, ...style }}>{children}</div>
);
const Overlay = ({ children, onClose }) => (
  <div onClick={onClose} style={{
    position: "fixed", inset: 0, background: "rgba(46,46,72,.34)", zIndex: 60,
    display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
  }}>
    <div onClick={(e) => e.stopPropagation()}>{children}</div>
  </div>
);

/* ── main app ────────────────────────────────────────────────────────── */
export default function App() {
  const [view, setView] = useState("global");        // global | partner | approval
  const [selCat, setSelCat] = useState(null);
  const [catSearch, setCatSearch] = useState("");

  // partner flow
  const [partnerStage, setPartnerStage] = useState("search"); // search | result | detail
  const [partnerQuery, setPartnerQuery] = useState("");

  // working (frontend) queue + rate overrides for current scope
  const [queue, setQueue] = useState([]);
  const [overrides, setOverrides] = useState({}); // catId -> newRate (visual)
  const [selectedRows, setSelectedRows] = useState({}); // catId -> bool

  // submitted queues (approval inbox)
  const [submitted, setSubmitted] = useState(seededQueues);
  const [openQueueId, setOpenQueueId] = useState(null);
  const [approvSel, setApprovSel] = useState({});

  // modals
  const [addModal, setAddModal] = useState(null);     // {catId,catName,batch,catIds?}
  const [histModal, setHistModal] = useState(null);   // {catName}
  const [reviewOpen, setReviewOpen] = useState(false);
  const [guard, setGuard] = useState(null);           // {action:fn,label}
  const [toast, setToast] = useState(null);

  const scope = view === "partner"
    ? { type: "partner", partner: PARTNER.marketing }
    : { type: "global" };

  const fireToast = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2200); };

  /* navigation gated by unsaved queue */
  const navigate = (fn) => {
    if (queue.length > 0) { setGuard({ action: fn }); return; }
    fn();
  };
  const resetScopeState = () => { setQueue([]); setOverrides({}); setSelectedRows({}); };

  const goView = (v) => navigate(() => {
    resetScopeState(); setView(v);
    if (v === "partner") setPartnerStage("search");
    if (v !== "partner") { setSelCat(v === "global" ? selCat : null); }
  });

  /* queue ops */
  const addToQueue = (items) => {
    setQueue((q) => [...q, ...items]);
    setOverrides((o) => {
      const n = { ...o }; items.forEach((it) => { n[it.catId] = it.newRate; }); return n;
    });
  };
  const removeFromQueue = (id) => setQueue((q) => {
    const it = q.find((x) => x.id === id);
    if (it) setOverrides((o) => { const n = { ...o }; delete n[it.catId]; return n; });
    return q.filter((x) => x.id !== id);
  });
  const cancelAll = () => { resetScopeState(); setReviewOpen(false); fireToast("Очередь очищена"); };
  const submitQueue = () => {
    const id = Math.floor(Math.random() * 900 + 100);
    setSubmitted((s) => [{
      id, author: "Вы", date: "19/06/26 13:40", scope,
      items: queue.map((it) => ({ ...it, status: "pending" })),
    }, ...s]);
    resetScopeState(); setReviewOpen(false);
    fireToast(`Очередь #${id} отправлена на подтверждение`);
  };

  /* add value (single) */
  const applyAdd = (rate, from, to) => {
    const kind = to ? "Временный" : "Постоянный";
    if (addModal.batch && addModal.catIds) {
      const subs = subsFor(selCat?.id ?? 1);
      const items = addModal.catIds.map((cid) => {
        const sc = subs.find((s) => s.id === cid);
        return mkItem(cid, sc?.name || `Категория ${cid}`, overrides[cid] ?? "—", rate, from, to, kind, true);
      });
      addToQueue(items); setSelectedRows({});
      fireToast(`Пакетно добавлено: ${items.length} изменений`);
    } else {
      addToQueue([mkItem(addModal.catId, addModal.catName, overrides[addModal.catId] ?? "—", rate, from, to, kind, false)]);
      fireToast("Изменение добавлено в очередь");
    }
    setAddModal(null);
  };
  const mkItem = (catId, catName, oldRate, newRate, from, to, kind, batch) =>
    ({ id: ++_qid, catId, catName, oldRate, newRate, from, to: to || "—", kind, batch });

  const selectedIds = Object.keys(selectedRows).filter((k) => selectedRows[k]).map(Number);

  /* ── render: shell ─────────────────────────────────────────────────── */
  return (
    <div style={{ fontFamily: FONT, color: T.ink, minHeight: 760, background: "#DCDBEA" }}>
      {/* white header */}
      <div style={{
        background: "#fff", display: "flex", alignItems: "center",
        justifyContent: "space-between", padding: "14px 34px", borderBottom: "1px solid #EDEDF3",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginLeft: 120 }}>
          <span style={{ color: T.primary, fontSize: 20 }}>◈</span>
          <div style={{ lineHeight: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 20, letterSpacing: -.3 }}>Business</div>
            <div style={{ fontSize: 11, color: T.muted, fontWeight: 600 }}>By Birmarket</div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <div style={{ border: `1px solid ${T.border}`, borderRadius: 10, padding: "8px 14px", fontWeight: 600, fontSize: 14, display: "flex", gap: 8, alignItems: "center" }}>
            RU <ChevronDown size={15} color={T.muted} />
          </div>
          <Btn variant="outline">Выйти</Btn>
        </div>
      </div>

      {/* body: sidebar + content */}
      <div style={{ display: "flex", background: T.appBg, minHeight: 700 }}>
        <Sidebar view={view} goView={goView} />
        <div style={{ flex: 1, padding: "28px 36px 130px 8px", maxWidth: 1180 }}>
          {view === "global" && <GlobalView {...{ selCat, setSelCat: (c) => setSelCat(c), catSearch, setCatSearch, overrides, selectedRows, setSelectedRows, setAddModal, setHistModal, fireToast, queue }} />}
          {view === "partner" && <PartnerView {...{ partnerStage, setPartnerStage: (s) => navigate(() => setPartnerStage(s)), partnerQuery, setPartnerQuery, selCat, setSelCat, catSearch, setCatSearch, overrides, selectedRows, setSelectedRows, setAddModal, setHistModal, fireToast, resetScopeState, navigate }} />}
          {view === "approval" && <ApprovalView {...{ submitted, setSubmitted, openQueueId, setOpenQueueId, approvSel, setApprovSel, fireToast }} />}
        </div>
      </div>

      {/* sticky queue bar */}
      {queue.length > 0 && view !== "approval" && (
        <QueueBar count={queue.length} batch={queue.some((q) => q.batch)}
          onReview={() => setReviewOpen(true)} onCancel={cancelAll} onSubmit={submitQueue} scope={scope} />
      )}

      {/* modals */}
      {addModal && <AddValueModal data={addModal} onClose={() => setAddModal(null)} onApply={applyAdd} />}
      {histModal && <HistoryModal data={histModal} onClose={() => setHistModal(null)} />}
      {reviewOpen && <ReviewModal queue={queue} scope={scope} onClose={() => setReviewOpen(false)} onRemove={removeFromQueue} onCancelAll={cancelAll} onSubmit={submitQueue} />}
      {guard && <GuardModal count={queue.length} onStay={() => setGuard(null)} onLeave={() => { const a = guard.action; setGuard(null); resetScopeState(); a(); }} />}

      {toast && (
        <div style={{ position: "fixed", bottom: queue.length ? 104 : 24, left: "50%", transform: "translateX(-50%)", background: T.ink, color: "#fff", padding: "12px 20px", borderRadius: 12, fontSize: 14, fontWeight: 600, zIndex: 80, boxShadow: "0 8px 24px rgba(0,0,0,.2)" }}>{toast}</div>
      )}
    </div>
  );
}

/* ── sidebar ─────────────────────────────────────────────────────────── */
function Sidebar({ view, goView }) {
  const item = (icon, label, onClick, active, chevron) => (
    <div onClick={onClick} style={{
      display: "flex", alignItems: "center", gap: 12, padding: "11px 14px", borderRadius: 10,
      cursor: "pointer", fontWeight: 600, fontSize: 15, color: T.ink,
      background: active ? T.primarySoft : "transparent",
    }}>
      {icon}<span style={{ flex: 1 }}>{label}</span>{chevron}
    </div>
  );
  const sub = (label, key) => (
    <div onClick={() => goView(key)} style={{
      padding: "9px 14px 9px 40px", borderRadius: 10, cursor: "pointer", fontSize: 14, fontWeight: 600,
      color: view === key ? T.ink : T.inkSoft, background: view === key ? "#E5E4F3" : "transparent",
    }}>{label}</div>
  );
  return (
    <div style={{ width: 240, padding: "30px 22px", borderRight: "1px solid #DEDDEC" }}>
      <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 18 }}>Все заявки</div>
      {item(<PieChart size={18} color={T.primary} />, "Аналитика", () => {}, false)}
      {item(<Settings size={18} color={T.inkSoft} />, "Настройки", () => {}, false, <ChevronDown size={16} color={T.muted} />)}
      {item(<Percent size={18} color={T.primary} />, "Процентные ставки", () => {}, view !== "approval", <ChevronDown size={16} color={T.muted} />)}
      <div style={{ marginTop: 2 }}>
        {sub("Глобальные", "global")}
        {sub("По партнёрам", "partner")}
      </div>
      <div style={{ marginTop: 6 }}>
        {item(<ListChecks size={18} color={view === "approval" ? T.primary : T.inkSoft} />, "На подтверждении", () => goView("approval"), view === "approval")}
      </div>
    </div>
  );
}

/* ── category list (left panel) ──────────────────────────────────────── */
function CategoryList({ selCat, onSelect, search, setSearch }) {
  const list = TOP.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()) || String(c.id).includes(search));
  return (
    <Card style={{ width: 330, alignSelf: "flex-start", overflow: "hidden" }}>
      <div style={{ padding: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, border: `1px solid ${T.border}`, borderRadius: 12, padding: "10px 14px" }}>
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Поиск категории"
            style={{ border: "none", outline: "none", flex: 1, fontFamily: FONT, fontSize: 14, color: T.ink }} />
          <Search size={17} color={T.muted} />
        </div>
      </div>
      <div style={{ maxHeight: 560, overflowY: "auto", padding: "0 10px 12px" }}>
        {list.map((c) => {
          const active = selCat?.id === c.id;
          return (
            <div key={c.id} onClick={() => onSelect(c)} style={{
              display: "flex", alignItems: "center", gap: 12, padding: "11px 10px", borderRadius: 10, cursor: "pointer", marginBottom: 2,
              background: active ? T.primarySoft : "transparent", border: active ? `1.5px solid ${T.primarySoftBd}` : "1.5px solid transparent",
            }}>
              <ChevronRight size={16} color={T.muted} />
              <span style={{ width: 4, height: 18, borderRadius: 3, background: T.primary }} />
              <span style={{ color: T.idInk, fontWeight: 700, fontSize: 14, minWidth: 38 }}>{c.id}</span>
              <span style={{ fontWeight: 600, fontSize: 14, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{c.name}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

/* ── rate cell + subcategory table ───────────────────────────────────── */
function RateCell({ rate }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, color: T.muted }}>
      <RotateCcw size={17} />
      <span style={{ color: rate ? T.primary : T.muted, fontWeight: rate ? 700 : 400, fontSize: 15 }}>{rate || "—"}</span>
      <Clock size={17} />
    </div>
  );
}
function SubTable({ cat, overrides, selectedRows, setSelectedRows, onAdd, onHist, onBatch, onFetch }) {
  const subs = subsFor(cat.id);
  const selIds = Object.keys(selectedRows).filter((k) => selectedRows[k]).map(Number);
  const allChecked = subs.length > 0 && subs.every((s) => selectedRows[s.id]);
  const toggleAll = () => {
    if (allChecked) setSelectedRows({});
    else { const n = {}; subs.forEach((s) => (n[s.id] = true)); setSelectedRows(n); }
  };
  return (
    <div style={{ flex: 1 }}>
      <div style={{ fontSize: 16, fontWeight: 700, marginBottom: 14 }}>
        Категория: <span style={{ color: T.primary }}>{cat.name}</span>
      </div>

      {/* category own row */}
      <Card style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
        <span style={{ width: 4, height: 20, borderRadius: 3, background: T.primary }} />
        <span style={{ color: T.idInk, fontWeight: 700 }}>{cat.id}</span>
        <span style={{ fontWeight: 600, flex: 1 }}>{cat.name}</span>
        <span style={{ color: T.muted, marginRight: 20 }}>{overrides[cat.id] ? <span style={{ color: T.primary, fontWeight: 700 }}>{overrides[cat.id]}</span> : "Нет тейкрейта"}</span>
        <span style={{ color: T.muted, width: 30 }}>—</span>
        <Btn size="sm" onClick={() => onAdd({ catId: cat.id, catName: cat.name, batch: false })}>Добавить значение</Btn>
      </Card>

      {/* select-all / batch bar */}
      <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 18 }}>
        <label style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer", fontWeight: 600, fontSize: 14 }}>
          <Checkbox checked={allChecked} onChange={toggleAll} /> Выбрать все
        </label>
        <span style={{ color: T.inkSoft, fontSize: 14 }}>Выбрано: {selIds.length}</span>
        <div style={{ flex: 1 }} />
        {selIds.length > 0 && (
          <Btn size="sm" variant="outline" onClick={() => onBatch(selIds)} style={{ marginRight: 4 }}>
            <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><Layers size={15} /> Задать значение выбранным</span>
          </Btn>
        )}
        <Btn size="sm" variant={selIds.length ? "outline" : "muted"} disabled={!selIds.length} onClick={() => onFetch(selIds.length)}>
          <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}><RotateCcw size={15} /> Получить значения</span>
        </Btn>
      </div>

      <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 10 }}>Подкатегории</div>
      <Card style={{ overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 200px 130px 170px", padding: "14px 20px", color: T.muted, fontSize: 13, fontWeight: 600, borderBottom: `1px solid ${T.borderSoft}` }}>
          <span>Категория</span><span>Тейкрейт, %</span><span>Обновлено</span><span />
        </div>
        {subs.map((s) => {
          const pending = overrides[s.id];
          return (
            <div key={s.id} style={{ display: "grid", gridTemplateColumns: "1fr 200px 130px 170px", alignItems: "center", padding: "14px 20px", borderBottom: `1px solid ${T.borderSoft}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, paddingLeft: s.indent * 26 }}>
                <Checkbox checked={!!selectedRows[s.id]} onChange={() => setSelectedRows((r) => ({ ...r, [s.id]: !r[s.id] }))} />
                <span style={{ width: 4, height: 18, borderRadius: 3, background: s.color }} />
                <span style={{ color: T.idInk, fontWeight: 700, minWidth: 30 }}>{s.id}</span>
                <span style={{ fontWeight: 600, fontSize: 14 }}>{s.name}</span>
              </div>
              <div onClick={() => onHist({ catName: s.name })} style={{ cursor: "pointer" }}><RateCell rate={pending} /></div>
              <span style={{ color: T.muted }}>{pending ? "только что" : "—"}</span>
              <div style={{ display: "flex", justifyContent: "flex-end" }}>
                <Btn size="sm" onClick={() => onAdd({ catId: s.id, catName: s.name, batch: false })}>Добавить значение</Btn>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}
function Checkbox({ checked, onChange }) {
  return (
    <span onClick={onChange} style={{
      width: 20, height: 20, borderRadius: 6, border: `1.5px solid ${checked ? T.primary : "#CFCFE0"}`,
      background: checked ? T.primary : "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", cursor: "pointer", flexShrink: 0,
    }}>{checked && <Check size={14} color="#fff" strokeWidth={3} />}</span>
  );
}

/* ── global view ─────────────────────────────────────────────────────── */
function GlobalView({ selCat, setSelCat, catSearch, setCatSearch, overrides, selectedRows, setSelectedRows, setAddModal, setHistModal, fireToast }) {
  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22, paddingLeft: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0 }}>Глобальные процентные ставки</h1>
        <Btn variant="outline" onClick={() => selCat ? setAddModal({ catId: selCat.id, catName: selCat.name, batch: true, catIds: subsFor(selCat.id).map((s) => s.id) }) : fireToast("Сначала выберите категорию")}>Пакетное обновление</Btn>
      </div>
      <div style={{ display: "flex", gap: 24, paddingLeft: 28 }}>
        <CategoryList selCat={selCat} onSelect={setSelCat} search={catSearch} setSearch={setCatSearch} />
        {selCat
          ? <SubTable cat={selCat} overrides={overrides} selectedRows={selectedRows} setSelectedRows={setSelectedRows}
              onAdd={setAddModal} onHist={setHistModal}
              onBatch={(ids) => setAddModal({ catId: selCat.id, catName: selCat.name, batch: true, catIds: ids })}
              onFetch={() => fireToast("Текущие значения обновлены")} />
          : <EmptyRight />}
      </div>
    </div>
  );
}
function EmptyRight() {
  return (
    <Card style={{ flex: 1, alignSelf: "flex-start", minHeight: 300, display: "flex", alignItems: "center", justifyContent: "center", color: T.muted, fontSize: 15 }}>
      Выберите категорию слева
    </Card>
  );
}

/* ── partner view ────────────────────────────────────────────────────── */
function PartnerView({ partnerStage, setPartnerStage, partnerQuery, setPartnerQuery, selCat, setSelCat, catSearch, setCatSearch, overrides, selectedRows, setSelectedRows, setAddModal, setHistModal, fireToast, resetScopeState, navigate }) {
  const showBatch = partnerStage === "detail";
  return (
    <div style={{ paddingLeft: 28 }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 22 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: 0 }}>Процентные ставки по партнёрам</h1>
        {showBatch && <Btn variant="outline" onClick={() => selCat ? setAddModal({ catId: selCat.id, catName: selCat.name, batch: true, catIds: subsFor(selCat.id).map((s) => s.id) }) : fireToast("Выберите категорию")}>Пакетное обновление</Btn>}
      </div>

      {partnerStage === "search" && (
        <Card style={{ padding: 24 }}>
          <div style={{ fontWeight: 700, marginBottom: 14 }}>Поиск партнёра</div>
          <div style={{ display: "flex", gap: 14 }}>
            <input value={partnerQuery} onChange={(e) => setPartnerQuery(e.target.value)} placeholder="Введите название или ID партнёра"
              style={{ flex: 1, border: `1px solid ${T.border}`, borderRadius: 12, padding: "13px 16px", fontFamily: FONT, fontSize: 15, outline: "none" }} />
            <Btn variant={partnerQuery ? "solid" : "muted"} disabled={!partnerQuery} onClick={() => setPartnerStage("result")} style={{ padding: "13px 34px" }}>Найти</Btn>
          </div>
          {partnerQuery && partnerStage === "search"
            ? null
            : <div style={{ marginTop: 18, background: "#E9EEFB", borderRadius: 12, padding: "16px 18px", display: "flex", gap: 12, alignItems: "center", color: T.inkSoft }}>
                <Info size={20} color={T.permInk} /> Введите запрос и выполните поиск
              </div>}
        </Card>
      )}

      {partnerStage === "result" && (
        <Card style={{ padding: 24 }}>
          <div style={{ fontWeight: 700, marginBottom: 14 }}>Поиск партнёра</div>
          <div style={{ display: "flex", gap: 14, marginBottom: 18 }}>
            <input value={partnerQuery} onChange={(e) => setPartnerQuery(e.target.value)}
              style={{ flex: 1, border: `1px solid ${T.border}`, borderRadius: 12, padding: "13px 16px", fontFamily: FONT, fontSize: 15, outline: "none" }} />
            <Btn onClick={() => setPartnerStage("result")} style={{ padding: "13px 34px" }}>Найти</Btn>
          </div>
          <div onClick={() => { resetScopeState(); setSelCat(null); setPartnerStage("detail"); }} style={{ border: `1px solid ${T.border}`, borderRadius: 12, padding: "16px 18px", cursor: "pointer" }}>
            <div style={{ fontWeight: 700 }}>{PARTNER.name}</div>
            <div style={{ color: T.inkSoft, margin: "4px 0" }}>{PARTNER.marketing}</div>
            <div style={{ fontSize: 13, color: T.muted }}>Внутренний ID: {PARTNER.internalId}&nbsp;&nbsp;&nbsp;PartnerExt Id: {PARTNER.ext}</div>
          </div>
        </Card>
      )}

      {partnerStage === "detail" && (
        <>
          <Card style={{ padding: 24, marginBottom: 24 }}>
            <div style={{ display: "flex", gap: 28 }}>
              <Btn variant="outline" onClick={() => navigate(() => { setPartnerStage("search"); })} style={{ alignSelf: "flex-start" }}>
                <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><ArrowLeft size={16} /> Назад к поиску</span>
              </Btn>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "18px 60px", flex: 1 }}>
                <Field label="Внутренний ID" value={<span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>{PARTNER.internalId} <Copy size={15} color={T.muted} /></span>} />
                <Field label="PartnerExt Id" value={<span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>{PARTNER.ext} <Copy size={15} color={T.muted} /></span>} />
                <Field label="Название" value={PARTNER.name} />
                <Field label="Маркетинговое название" value={PARTNER.marketing} />
              </div>
            </div>
          </Card>
          <div style={{ display: "flex", gap: 24 }}>
            <CategoryList selCat={selCat} onSelect={setSelCat} search={catSearch} setSearch={setCatSearch} />
            {selCat
              ? <SubTable cat={selCat} overrides={overrides} selectedRows={selectedRows} setSelectedRows={setSelectedRows}
                  onAdd={setAddModal} onHist={setHistModal}
                  onBatch={(ids) => setAddModal({ catId: selCat.id, catName: selCat.name, batch: true, catIds: ids })}
                  onFetch={() => fireToast("Текущие значения обновлены")} />
              : <EmptyRight />}
          </div>
        </>
      )}
    </div>
  );
}
function Field({ label, value }) {
  return <div><div style={{ fontWeight: 700, marginBottom: 6 }}>{label}</div><div style={{ color: T.inkSoft }}>{value}</div></div>;
}

/* ── approval view (four-eyes) ───────────────────────────────────────── */
function ApprovalView({ submitted, setSubmitted, openQueueId, setOpenQueueId, approvSel, setApprovSel, fireToast }) {
  const q = submitted.find((x) => x.id === openQueueId);

  if (!q) {
    return (
      <div style={{ paddingLeft: 28 }}>
        <h1 style={{ fontSize: 26, fontWeight: 800, margin: "0 0 8px" }}>На подтверждении</h1>
        <p style={{ color: T.inkSoft, marginTop: 0, marginBottom: 22 }}>Очереди изменений, ожидающие проверки по принципу «четырёх глаз».</p>
        {submitted.length === 0 && <Card style={{ padding: 40, textAlign: "center", color: T.muted }}>Очередей на подтверждение пока нет.</Card>}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {submitted.map((s) => {
            const pend = s.items.filter((i) => i.status === "pending").length;
            const done = s.items.length - pend;
            return (
              <Card key={s.id} style={{ padding: 20, display: "flex", alignItems: "center", gap: 18 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: T.primarySoft, display: "flex", alignItems: "center", justifyContent: "center", color: T.primary, fontWeight: 800 }}>#{s.id}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, fontWeight: 700, fontSize: 16 }}>
                    Очередь #{s.id}
                    <span style={{ fontSize: 12, fontWeight: 600, padding: "2px 10px", borderRadius: 8, background: s.scope.type === "global" ? T.permBg : T.flagBg, color: s.scope.type === "global" ? T.permInk : T.flagInk }}>
                      {s.scope.type === "global" ? "Глобальные" : `Партнёр · ${s.scope.partner}`}
                    </span>
                    {s.items.some((i) => i.batch) && <Flag />}
                  </div>
                  <div style={{ color: T.muted, fontSize: 13, marginTop: 4 }}>{s.author} · {s.date} · {s.items.length} изменений{done ? ` · обработано ${done}` : ""}</div>
                </div>
                <Btn variant="outline" onClick={() => { setOpenQueueId(s.id); setApprovSel({}); }}>Открыть</Btn>
              </Card>
            );
          })}
        </div>
      </div>
    );
  }

  const pendItems = q.items.filter((i) => i.status === "pending");
  const selIds = Object.keys(approvSel).filter((k) => approvSel[k]).map(Number);
  const setStatus = (ids, status) => {
    setSubmitted((all) => all.map((x) => x.id !== q.id ? x : { ...x, items: x.items.map((it) => ids.includes(it.id) ? { ...it, status } : it) }));
    setApprovSel({});
  };
  const allChecked = pendItems.length > 0 && pendItems.every((i) => approvSel[i.id]);

  return (
    <div style={{ paddingLeft: 28 }}>
      <Btn variant="outline" onClick={() => setOpenQueueId(null)} style={{ marginBottom: 18 }}>
        <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><ArrowLeft size={16} /> К списку очередей</span>
      </Btn>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
        <h1 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>Очередь #{q.id}</h1>
        <span style={{ fontSize: 13, color: T.muted }}>{q.author} · {q.date}</span>
        {q.items.some((i) => i.batch) && <Flag />}
      </div>

      <Card style={{ overflow: "hidden" }}>
        <div style={{ display: "grid", gridTemplateColumns: "40px 1fr 130px 200px 130px", padding: "14px 20px", color: T.muted, fontSize: 13, fontWeight: 600, borderBottom: `1px solid ${T.borderSoft}`, alignItems: "center" }}>
          <Checkbox checked={allChecked} onChange={() => { if (allChecked) setApprovSel({}); else { const n = {}; pendItems.forEach((i) => (n[i.id] = true)); setApprovSel(n); } }} />
          <span>Категория</span><span>Было → станет</span><span>Период</span><span>Статус</span>
        </div>
        {q.items.map((it) => (
          <div key={it.id} style={{ display: "grid", gridTemplateColumns: "40px 1fr 130px 200px 130px", padding: "14px 20px", borderBottom: `1px solid ${T.borderSoft}`, alignItems: "center", opacity: it.status === "pending" ? 1 : .7 }}>
            {it.status === "pending"
              ? <Checkbox checked={!!approvSel[it.id]} onChange={() => setApprovSel((s) => ({ ...s, [it.id]: !s[it.id] }))} />
              : <span />}
            <span style={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>{it.catName} {it.batch && <Layers size={13} color={T.flagInk} />}</span>
            <span><span style={{ color: T.muted }}>{it.oldRate}</span> <span style={{ color: T.muted }}>→</span> <b style={{ color: T.primary }}>{it.newRate}</b></span>
            <span style={{ display: "flex", alignItems: "center", gap: 8 }}><Badge kind={it.kind} /></span>
            <span>
              {it.status === "pending" && <span style={{ color: T.muted, fontSize: 13 }}>Ожидает</span>}
              {it.status === "approved" && <span style={{ color: T.okInk, fontWeight: 700, fontSize: 13, display: "inline-flex", gap: 4, alignItems: "center" }}><Check size={14} /> Принято</span>}
              {it.status === "rejected" && <span style={{ color: T.danger, fontWeight: 700, fontSize: 13, display: "inline-flex", gap: 4, alignItems: "center" }}><X size={14} /> Отклонено</span>}
            </span>
          </div>
        ))}
      </Card>

      {pendItems.length > 0 ? (
        <div style={{ display: "flex", gap: 12, marginTop: 20, alignItems: "center" }}>
          <span style={{ color: T.inkSoft, fontSize: 14 }}>Выбрано: {selIds.length} из {pendItems.length}</span>
          <div style={{ flex: 1 }} />
          <Btn variant="danger" onClick={() => setStatus(pendItems.map((i) => i.id), "rejected")}>Отклонить очередь</Btn>
          <Btn variant="outline" disabled={!selIds.length} onClick={() => setStatus(selIds, "approved")}>Подтвердить выбранные ({selIds.length})</Btn>
          <Btn onClick={() => setStatus(pendItems.map((i) => i.id), "approved")}>Подтвердить всё</Btn>
        </div>
      ) : (
        <div style={{ marginTop: 20, color: T.okInk, fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
          <Check size={18} /> Все изменения этой очереди обработаны.
        </div>
      )}
    </div>
  );
}

/* ── sticky queue bar ────────────────────────────────────────────────── */
function QueueBar({ count, batch, onReview, onCancel, onSubmit, scope }) {
  return (
    <div style={{ position: "fixed", left: 0, right: 0, bottom: 0, padding: "0 24px 18px", zIndex: 50, pointerEvents: "none" }}>
      <div style={{ maxWidth: 1180, margin: "0 auto", pointerEvents: "auto", background: "#fff", border: `1px solid ${T.border}`, borderRadius: 16, boxShadow: "0 -4px 24px rgba(46,46,72,.14)", padding: "16px 22px", display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ width: 44, height: 44, borderRadius: 12, background: T.primary, color: "#fff", fontWeight: 800, fontSize: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>{count}</div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, display: "flex", gap: 10, alignItems: "center" }}>
            Изменений в очереди {batch && <Flag />}
          </div>
          <div style={{ color: T.muted, fontSize: 13 }}>{scope.type === "global" ? "Глобальные ставки" : `Партнёр · ${scope.partner}`} · готово к публикации</div>
        </div>
        <div style={{ flex: 1 }} />
        <Btn variant="ghost" onClick={onReview}>Посмотреть</Btn>
        <Btn variant="danger" onClick={onCancel}>Отменить всё</Btn>
        <Btn onClick={onSubmit}><span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><Send size={15} /> Отправить на подтверждение</span></Btn>
      </div>
    </div>
  );
}

/* ── modals ──────────────────────────────────────────────────────────── */
function AddValueModal({ data, onClose, onApply }) {
  const [rate, setRate] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const valid = rate.trim() !== "" && from.trim() !== "";
  const title = data.batch
    ? `Пакетное значение для ${data.catIds.length} подкатегорий`
    : <>для категории <b>{data.catName}</b></>;
  return (
    <Overlay onClose={onClose}>
      <div style={{ width: 470, background: "#fff", borderRadius: 16, padding: "26px 28px", position: "relative", fontFamily: FONT }}>
        <X size={20} color={T.muted} style={{ position: "absolute", top: 18, right: 18, cursor: "pointer" }} onClick={onClose} />
        <div style={{ textAlign: "center", fontWeight: 700, fontSize: 17, lineHeight: 1.4, marginBottom: 22 }}>
          Добавить процентную ставку<br />{title}
        </div>
        <input value={rate} onChange={(e) => setRate(e.target.value)} placeholder="Введите процентную ставку"
          style={{ width: "100%", border: `1px solid ${T.border}`, borderRadius: 12, padding: "13px 16px", fontFamily: FONT, fontSize: 15, outline: "none", boxSizing: "border-box", marginBottom: 18 }} />
        <div style={{ display: "flex", gap: 16, marginBottom: 22 }}>
          <DateField label="С" value={from} onChange={setFrom} />
          <DateField label="По" value={to} onChange={setTo} />
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          <Btn variant="outline" onClick={() => { setRate(""); setFrom(""); setTo(""); }} style={{ flex: 1 }}>Сбросить</Btn>
          <Btn variant={valid ? "solid" : "muted"} disabled={!valid} onClick={() => onApply(rate, from, to)} style={{ flex: 1 }}>Применить</Btn>
        </div>
        {!to && rate && <div style={{ fontSize: 12, color: T.muted, marginTop: 12, textAlign: "center" }}>Без даты «По» ставка будет постоянной</div>}
      </div>
    </Overlay>
  );
}
function DateField({ label, value, onChange }) {
  return (
    <div style={{ flex: 1 }}>
      <div style={{ fontWeight: 700, marginBottom: 6 }}>{label}</div>
      <div style={{ display: "flex", alignItems: "center", border: `1px solid ${T.border}`, borderRadius: 12, padding: "12px 14px" }}>
        <input value={value} onChange={(e) => onChange(e.target.value)} placeholder="dd.mm.yyyy"
          style={{ border: "none", outline: "none", flex: 1, fontFamily: FONT, fontSize: 15, color: value ? T.ink : T.muted }} />
        <Clock size={16} color={T.muted} />
      </div>
    </div>
  );
}
function HistoryModal({ data, onClose }) {
  return (
    <Overlay onClose={onClose}>
      <div style={{ width: 560, background: "#fff", borderRadius: 16, padding: "24px 28px", position: "relative", fontFamily: FONT }}>
        <X size={20} color={T.muted} style={{ position: "absolute", top: 18, right: 18, cursor: "pointer" }} onClick={onClose} />
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 18 }}>История тейкрейтов</div>
        <div style={{ display: "grid", gridTemplateColumns: "90px 110px 110px 1fr 40px", color: T.muted, fontSize: 13, fontWeight: 600, paddingBottom: 10 }}>
          <span>Тейкрейт, %</span><span>Действует с</span><span>Действует по</span><span /><span />
        </div>
        {HISTORY.map((h, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "90px 110px 110px 1fr 40px", alignItems: "center", padding: "12px 0", borderTop: `1px solid ${T.borderSoft}` }}>
            <span style={{ fontWeight: 700 }}>{h.rate}</span>
            <span>{h.from}</span><span>{h.to}</span>
            <span><Badge kind={h.kind} /></span>
            <Trash2 size={17} color={T.muted} style={{ cursor: "pointer" }} />
          </div>
        ))}
      </div>
    </Overlay>
  );
}
function ReviewModal({ queue, scope, onClose, onRemove, onCancelAll, onSubmit }) {
  return (
    <Overlay onClose={onClose}>
      <div style={{ width: 680, maxHeight: "82vh", background: "#fff", borderRadius: 16, position: "relative", fontFamily: FONT, display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "22px 28px", borderBottom: `1px solid ${T.borderSoft}` }}>
          <X size={20} color={T.muted} style={{ position: "absolute", top: 20, right: 20, cursor: "pointer" }} onClick={onClose} />
          <div style={{ fontWeight: 700, fontSize: 18 }}>Изменения в очереди ({queue.length})</div>
          <div style={{ color: T.muted, fontSize: 13, marginTop: 4 }}>{scope.type === "global" ? "Глобальные ставки" : `Партнёр · ${scope.partner}`}</div>
        </div>
        <div style={{ overflowY: "auto", padding: "8px 0" }}>
          {queue.map((it) => (
            <div key={it.id} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 28px", borderBottom: `1px solid ${T.borderSoft}` }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>{it.catName} {it.batch && <Flag />}</div>
                <div style={{ fontSize: 13, color: T.muted, marginTop: 3 }}>{it.from} – {it.to}</div>
              </div>
              <span><span style={{ color: T.muted }}>{it.oldRate}</span> → <b style={{ color: T.primary }}>{it.newRate}%</b></span>
              <Badge kind={it.kind} />
              <Trash2 size={18} color={T.danger} style={{ cursor: "pointer" }} onClick={() => onRemove(it.id)} />
            </div>
          ))}
          {queue.length === 0 && <div style={{ padding: 40, textAlign: "center", color: T.muted }}>Очередь пуста.</div>}
        </div>
        <div style={{ padding: "18px 28px", borderTop: `1px solid ${T.borderSoft}`, display: "flex", gap: 12 }}>
          <Btn variant="danger" onClick={onCancelAll}>Отменить всё</Btn>
          <div style={{ flex: 1 }} />
          <Btn variant="outline" onClick={onClose}>Продолжить редактирование</Btn>
          <Btn disabled={queue.length === 0} variant={queue.length ? "solid" : "muted"} onClick={onSubmit}>
            <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}><Send size={15} /> Отправить на подтверждение</span>
          </Btn>
        </div>
      </div>
    </Overlay>
  );
}
function GuardModal({ count, onStay, onLeave }) {
  return (
    <Overlay onClose={onStay}>
      <div style={{ width: 440, background: "#fff", borderRadius: 16, padding: "28px", fontFamily: FONT, textAlign: "center" }}>
        <div style={{ width: 56, height: 56, borderRadius: "50%", background: T.tempBg, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
          <AlertTriangle size={28} color={T.tempInk} />
        </div>
        <div style={{ fontWeight: 700, fontSize: 18, marginBottom: 8 }}>Несохранённые изменения</div>
        <div style={{ color: T.inkSoft, fontSize: 15, lineHeight: 1.5, marginBottom: 22 }}>
          В очереди {count} {count === 1 ? "изменение" : "изменения"}, которые ещё не отправлены на подтверждение. Если уйти, они будут сброшены.
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <Btn variant="outline" onClick={onStay} style={{ flex: 1 }}>Остаться</Btn>
          <Btn variant="danger" onClick={onLeave} style={{ flex: 1 }}>Уйти и сбросить</Btn>
        </div>
      </div>
    </Overlay>
  );
}