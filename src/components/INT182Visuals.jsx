import React, { useState } from "react";
import { Fish, Wine } from "lucide-react";
import { rich182 } from "./Gloss";
import { PEOPLE, knn, gini, weightedGini, bayes, clickProb, pond, POND, metrics, EX_ROWS, cellOf, cost, M1, M2, crossover, at, rocPoints, auc, CV_ROWS, SPLITS, PACMAN, pacmanScore, RULES, firedRules, washMembership, ENV_COLS, ENV_ROWS, ENV_KEY, GOAL, isGoal, puzzleActions, slide, scramble, graphSearch, gridSearch, minimax, MAZE, CS50_GRAPH, MINIMAX_TREE, HOUSES, nearestHouse, toyClusters, knnMap, boundaryCells, distanceSpread, ACT, GATE_ROWS, GATES, perceptronOut, solves, lossToy, descend, MITIGATION, BIAS_TYPES, UBER_EVENTS, uberAt, PRINCIPLES, CASES, CRASH, CUE_VALUES, CUE_RANK, barRatio, DEFECTS, paretoRows } from "./int182Math";
import { peas, ioExamples } from "../data/int182Tables";

// Interactive graphics for the INT182 class pages. Every graphic takes `en` (true = English labels).
// Controls use the shared .vis rules from index.css. Colors come from theme tokens only.

const tx = (en, a, b) => (en ? a : b);
const txr = (en, a, b) => rich182(en ? a : b, en);
const mono = { fontFamily: '"Ubuntu Mono", monospace' };
const pct = (x) => `${Math.round(x * 100)}%`;
const f2 = (x) => x.toFixed(2);
// Figures are capped by height, so a wide column never blows a small drawing up.
const svgBox = { width: "100%", height: "auto", display: "block", margin: "0 auto" };

/* ---------- KNN: move a new point, change K, watch the vote ---------- */

const KX = (age) => 30 + ((age - 15) / 40) * 260;
const KY = (inc) => 200 - ((inc - 15) / 75) * 190;

export function KnnVote({ en }) {
  const [q, setQ] = useState({ age: 28, inc: 35 });
  const [k, setK] = useState(3);
  const r = knn(q, k);
  const set = (key) => (e) => setQ({ ...q, [key]: +e.target.value });
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label="K">
        <span className="vis-cap" style={{ margin: 0 }}>K</span>
        {[1, 3, 5].map((n) => (
          <button key={n} type="button" className="hero-chip vis-btn" aria-pressed={k === n} onClick={() => setK(n)}>{n}</button>
        ))}
      </div>
      <div className="vis-two">
        <div>
          <svg viewBox="0 0 300 230" style={{ ...svgBox, maxHeight: 280 }} role="img" aria-label={tx(en, "Scatter of age against income with the new point", "scatter ของอายุกับรายได้ พร้อมจุดใหม่")}>
            <line x1="30" y1="200" x2="290" y2="200" stroke="var(--line)" />
            <line x1="30" y1="10" x2="30" y2="200" stroke="var(--line)" />
            <text x="160" y="224" fontSize="11" textAnchor="middle">{tx(en, "Age", "อายุ")}</text>
            <text x="8" y="105" fontSize="11" textAnchor="middle" transform="rotate(-90 8 105)">{tx(en, "Income ($1000s)", "รายได้ ($1000s)")}</text>
            {r.near.map((p) => (
              <line key={p.n} x1={KX(q.age)} y1={KY(q.inc)} x2={KX(p.age)} y2={KY(p.inc)} stroke="var(--orange-dark)" strokeDasharray="4 3" />
            ))}
            {PEOPLE.map((p) => {
              const x = KX(p.age), y = KY(p.inc), c = p.yes ? "var(--success)" : "var(--fail)";
              return (
                <g key={p.n}>
                  {p.yes ? <circle cx={x} cy={y} r="7" fill={c} /> : <rect x={x - 7} y={y - 7} width="14" height="14" fill={c} />}
                  <text x={x + 10} y={y - 8} fontSize="11">{p.n}</text>
                </g>
              );
            })}
            <circle cx={KX(q.age)} cy={KY(q.inc)} r="9" fill="none" stroke="var(--orange-dark)" strokeWidth="3" />
            <text x={KX(q.age) + 12} y={KY(q.inc) + 16} fontSize="12" fontWeight="700">X</text>
          </svg>
          <p className="vis-cap">
            <svg width="12" height="12" aria-hidden="true"><circle cx="6" cy="6" r="6" fill="var(--success)" /></svg> {tx(en, "likes sports", "ชอบกีฬา")}{" "}
            <svg width="12" height="12" aria-hidden="true"><rect width="12" height="12" fill="var(--fail)" /></svg> {tx(en, "does not", "ไม่ชอบ")}
          </p>
        </div>
        <div className="vis-col" aria-live="polite">
          <label className="vis-cap" htmlFor="knn-age" style={{ margin: 0 }}>{tx(en, "Age", "อายุ")} {q.age}</label>
          <input id="knn-age" className="vis-range" type="range" min="15" max="55" value={q.age} onChange={set("age")} />
          <label className="vis-cap" htmlFor="knn-inc" style={{ margin: 0 }}>{tx(en, "Income", "รายได้")} {q.inc}k</label>
          <input id="knn-inc" className="vis-range" type="range" min="15" max="90" value={q.inc} onChange={set("inc")} />
          <h4>{tx(en, `The ${k} nearest`, `ใกล้สุด ${k} คน`)}</h4>
          <code style={{ display: "block", whiteSpace: "pre" }}>
            {r.near.map((p) => `${p.n} ${p.yes ? "Yes" : "No "}  d = ${f2(p.d)}`).join("\n")}
          </code>
          <p className="vis-cap">
            <b>{tx(en, `Vote: ${r.yes} Yes, ${r.no} No. Person X: ${r.label ? "YES" : "NO"}`, `โหวต: Yes ${r.yes}, No ${r.no} คน X: ${r.label ? "YES" : "NO"}`)}</b>
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Gini: how pure is a split ---------- */

function Houses({ high, low }) {
  return (
    <div style={{ display: "flex", gap: 4, margin: "6px 0" }} aria-hidden="true">
      {Array.from({ length: high + low }, (_, i) => (
        <span key={i} className="vis-block" style={{ width: 20, height: 20, borderRadius: 4, border: "1px solid var(--orange-dark)", background: i < high ? "var(--orange-dark)" : "transparent" }} />
      ))}
    </div>
  );
}

export function GiniSplit({ en }) {
  const [h, setH] = useState(4);
  const w = weightedGini(h);
  return (
    <div className="vis">
      <label className="vis-cap" htmlFor="gini-h" style={{ margin: 0 }}>
        {tx(en, `High-price houses among the 5 Good-neighborhood houses: ${h}`, `บ้านราคา High ในย่าน Good (จาก 5 หลัง): ${h}`)}
      </label>
      <input id="gini-h" className="vis-range" type="range" min="0" max="5" value={h} onChange={(e) => setH(+e.target.value)} />
      <div className="vis-two" aria-live="polite">
        <div className="vis-col">
          <h4>{tx(en, "Good neighborhood", "ย่าน Good")}</h4>
          <Houses high={h} low={5 - h} />
          <code>Gini = {f2(gini(h, 5 - h))}</code>
        </div>
        <div className="vis-col">
          <h4>{tx(en, "Not Good", "ย่านอื่น")}</h4>
          <Houses high={5 - h} low={h} />
          <code>Gini = {f2(gini(5 - h, h))}</code>
        </div>
      </div>
      <p className="vis-cap">
        <b>{tx(en, `Weighted Gini = ${f2(w)}`, `Weighted Gini = ${f2(w)}`)}</b>
        {tx(en, " (the 10 houses before the split: 0.50). ", " (10 หลังก่อนแบ่ง: 0.50) ")}
        {h === 4 || h === 1 ? tx(en, "This is the lecture example: 0.32.", "นี่คือตัวอย่างในสไลด์: 0.32") : h === 0 || h === 5 ? tx(en, "A perfect split: both branches are pure.", "แบ่งได้สมบูรณ์: ทั้งสองฝั่งบริสุทธิ์") : tx(en, "Slide toward 0 or 5 to make the branches purer.", "เลื่อนไปทาง 0 หรือ 5 เพื่อให้แต่ละฝั่งบริสุทธิ์ขึ้น")}
      </p>
    </div>
  );
}

/* ---------- Naive Bayes: play golf ---------- */

const GOLF_FIELDS = [
  ["Outlook", ["Sunny", "Overcast", "Rainy"]],
  ["Temp", ["Hot", "Mild", "Cool"]],
  ["Humidity", ["High", "Normal"]],
  ["Windy", [false, true]],
];

export function GolfBayes({ en }) {
  const [x, setX] = useState(["Rainy", "Cool", "High", true]);
  const b = bayes(x);
  const pick = (i, v) => setX(x.map((o, j) => (j === i ? v : o)));
  const frac = (parts) => parts.map(([n, d]) => `${n}/${d}`).join(" × ");
  return (
    <div className="vis">
      {GOLF_FIELDS.map(([name, opts], i) => (
        <div key={name} className="vis-controls" role="group" aria-label={name}>
          <span className="vis-cap" style={{ margin: 0, minWidth: 74 }}>{name}</span>
          {opts.map((v) => (
            <button key={String(v)} type="button" className="hero-chip vis-btn" aria-pressed={x[i] === v} onClick={() => pick(i, v)}>
              {typeof v === "boolean" ? (v ? "True" : "False") : v}
            </button>
          ))}
        </div>
      ))}
      <div className="vis-two" aria-live="polite">
        {["Yes", "No"].map((c) => (
          <div key={c} className="vis-col">
            <h4>P({c} | X)</h4>
            <code style={{ display: "block", overflowX: "auto", whiteSpace: "pre" }}>{`${frac(b[c].parts)} × ${b[c].prior[0]}/${b[c].prior[1]}`}</code>
            <p className="vis-cap">= <b style={mono}>{b[c].score.toFixed(5)}</b> {tx(en, "normalized", "normalize แล้ว")} <b>{pct(b[c].share)}</b></p>
          </div>
        ))}
      </div>
      <p className="vis-cap"><b>{tx(en, `Play golf? ${b.label}`, `เล่นกอล์ฟไหม? ${b.label}`)}</b> {tx(en, "(the larger score wins)", "(ฝั่งที่คะแนนมากกว่าชนะ)")}</p>
    </div>
  );
}

/* ---------- Logistic regression: time on site to click ---------- */

const CLICKS = [[0.5, 0], [1, 0], [1.2, 0], [2.5, 0], [3, 1], [4, 1], [4.5, 1], [5.5, 1], [6, 1], [7, 1]];
const SX = (t) => 30 + (t / 8) * 260;
const SY = (p) => 130 - p * 110;

export function SigmoidClick({ en }) {
  const [t, setT] = useState(3.5);
  const p = clickProb(t);
  const d = Array.from({ length: 81 }, (_, i) => `${i ? "L" : "M"}${SX(i / 10).toFixed(1)} ${SY(clickProb(i / 10)).toFixed(1)}`).join(" ");
  return (
    <div className="vis">
      <svg viewBox="0 0 300 160" style={{ ...svgBox, maxHeight: 220 }} role="img" aria-label={tx(en, "S-curve of click probability against time on site", "เส้นโค้ง S ของความน่าจะเป็นที่จะคลิกเทียบกับเวลาบนเว็บ")}>
        <line x1="30" y1="130" x2="290" y2="130" stroke="var(--line)" />
        <line x1="30" y1={SY(0.5)} x2="290" y2={SY(0.5)} stroke="var(--line)" strokeDasharray="4 3" />
        <text x="292" y={SY(0.5) + 4} fontSize="10">0.5</text>
        <path d={d} fill="none" stroke="var(--orange-dark)" strokeWidth="2.5" />
        {CLICKS.map(([x, y]) => (
          y ? <circle key={x} cx={SX(x)} cy={SY(1)} r="4" fill="var(--success)" /> : <rect key={x} x={SX(x) - 4} y={SY(0) - 4} width="8" height="8" fill="var(--fail)" />
        ))}
        <circle cx={SX(t)} cy={SY(p)} r="7" fill="var(--card)" stroke="var(--orange-dark)" strokeWidth="3" />
        <text x="160" y="154" fontSize="11" textAnchor="middle">{tx(en, "Time on site (minutes)", "เวลาบนเว็บ (นาที)")}</text>
      </svg>
      <label className="vis-cap" htmlFor="sig-t" style={{ margin: 0 }}>{tx(en, "Time on site", "เวลาบนเว็บ")} {t.toFixed(1)} {tx(en, "min", "นาที")}</label>
      <input id="sig-t" className="vis-range" type="range" min="0" max="8" step="0.1" value={t} onChange={(e) => setT(+e.target.value)} />
      <p className="vis-cap" aria-live="polite">
        P(click) = <b>{pct(p)}</b>. <b>{p >= 0.5 ? tx(en, "Above 0.5: predict Yes, she clicks Buy.", "เกิน 0.5: ทำนาย Yes คลิก Buy") : tx(en, "Below 0.5: predict No.", "ต่ำกว่า 0.5: ทำนาย No")}</b>{" "}
        {tx(en, "Dots are the 10 customers from the slide. The curve is an illustration with its 0.5 point between the last No (2.5) and the first Yes (3.0).", "จุดคือลูกค้า 10 คนจากสไลด์ เส้นโค้งเป็นตัวอย่างประกอบ ให้จุด 0.5 อยู่ระหว่าง No ตัวสุดท้าย (2.5) กับ Yes ตัวแรก (3.0)")}
      </p>
    </div>
  );
}

/* ---------- SVM: margin and kernel lift (static) ---------- */

export function SvmMargin({ en }) {
  const ring = [[40, 62], [58, 52], [72, 72], [50, 84], [66, 92]];
  return (
    <div className="vis">
      <div className="vis-two">
        <div className="vis-col">
          <h4>{tx(en, "Margin and support vectors", "Margin และ support vector")}</h4>
          <svg viewBox="0 0 160 130" style={{ ...svgBox, maxHeight: 200 }} role="img" aria-label={tx(en, "Two groups split by a straight line with a margin", "สองกลุ่มที่ถูกแบ่งด้วยเส้นตรงและ margin")}>
            <line x1="40" y1="125" x2="125" y2="5" stroke="var(--orange-dark)" strokeWidth="2.5" />
            <line x1="22" y1="112" x2="107" y2="-8" stroke="var(--ink-soft)" strokeDasharray="4 3" />
            <line x1="58" y1="138" x2="143" y2="18" stroke="var(--ink-soft)" strokeDasharray="4 3" />
            {[[20, 40], [35, 25], [15, 70], [45, 55], [30, 90]].map(([x, y]) => <circle key={`a${x}${y}`} cx={x} cy={y} r="5" fill="var(--success)" />)}
            {[[120, 95], [135, 70], [105, 115], [140, 110], [125, 40]].map(([x, y]) => <rect key={`b${x}${y}`} x={x - 5} y={y - 5} width="10" height="10" fill="var(--fail)" />)}
            <circle cx="45" cy="55" r="9" fill="none" stroke="var(--orange-dark)" strokeWidth="2" />
            <circle cx="105" cy="115" r="9" fill="none" stroke="var(--orange-dark)" strokeWidth="2" />
          </svg>
          <p className="vis-cap">{txr(en, "The ringed points are the support vectors. Move any other point and the line stays put.", "จุดที่มีวงล้อมคือ support vector ขยับจุดอื่นเส้นก็ไม่ขยับ")}</p>
        </div>
        <div className="vis-col">
          <h4>{tx(en, "Kernel trick: lift, then cut", "Kernel trick: ยกขึ้นแล้วตัด")}</h4>
          <svg viewBox="0 0 320 130" style={{ ...svgBox, maxHeight: 200 }} role="img" aria-label={tx(en, "Points in a ring cannot be cut by a line, but lifted points can be cut by a flat plane", "จุดที่เป็นวงแหวนใช้เส้นตัดไม่ได้ แต่ถ้ายกขึ้นแล้วใช้ระนาบแบนตัดได้")}>
            <circle cx="65" cy="65" r="48" fill="none" stroke="var(--fail)" strokeWidth="2" strokeDasharray="3 4" />
            {[[65, 15], [112, 55], [30, 100], [100, 100], [20, 45], [110, 30]].map(([x, y]) => <rect key={`o${x}${y}`} x={x - 4} y={y - 4} width="8" height="8" fill="var(--fail)" />)}
            {ring.map(([x, y]) => <circle key={`i${x}${y}`} cx={x + 8} cy={y - 8} r="4.5" fill="var(--success)" />)}
            <path d="M138 65 H178" stroke="var(--ink-soft)" strokeWidth="2" markerEnd="url(#arr)" />
            <defs><marker id="arr" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0 L8 4 L0 8 z" fill="var(--ink-soft)" /></marker></defs>
            <line x1="190" y1="70" x2="315" y2="70" stroke="var(--orange-dark)" strokeWidth="2.5" />
            {ring.map(([x], i) => <circle key={`l${i}`} cx={225 + (x - 40) * 1.8} cy={30} r="4.5" fill="var(--success)" />)}
            {[0, 1, 2, 3, 4, 5].map((i) => <rect key={`m${i}`} x={196 + i * 21} y={102} width="8" height="8" fill="var(--fail)" />)}
            <text x="252" y="125" fontSize="10" textAnchor="middle">{tx(en, "side view", "มองด้านข้าง")}</text>
          </svg>
          <p className="vis-cap">{txr(en, "No straight line separates a circle inside a ring. Lift the inner points up one dimension and a flat plane cuts them apart.", "ไม่มีเส้นตรงที่แบ่งวงกลมที่อยู่ในวงแหวนได้ ยกจุดข้างในขึ้นไปหนึ่งมิติ ระนาบแบนก็ตัดแยกได้")}</p>
        </div>
      </div>
    </div>
  );
}

/* ---------- K-fold: rotate the validation fold ---------- */

export function KFoldStepper({ en }) {
  const [round, setRound] = useState(0);
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Round", "รอบ")}>
        {[0, 1, 2, 3, 4].map((i) => (
          <button key={i} type="button" className="hero-chip vis-btn" aria-pressed={round === i} onClick={() => setRound(i)}>
            {tx(en, `Round ${i + 1}`, `รอบ ${i + 1}`)}
          </button>
        ))}
      </div>
      <div style={{ display: "flex", gap: 6 }} aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="vis-block" style={{ flex: 1, minHeight: 48, borderRadius: 8, border: "1px solid var(--line)", display: "grid", placeItems: "center", fontSize: "0.85rem", background: i === round ? "var(--orange-soft)" : "var(--paper-alt)", borderColor: i === round ? "var(--orange-dark)" : "var(--line)" }}>
            {i === round ? "validate" : "train"}
          </div>
        ))}
        <div style={{ flex: 1, minHeight: 48, borderRadius: 8, border: "1px dashed var(--ink-soft)", display: "grid", placeItems: "center", fontSize: "0.85rem", color: "var(--ink-soft)" }}>test</div>
      </div>
      <p className="vis-cap" aria-live="polite">
        {tx(en,
          `Train on the other 4 folds, validate on fold ${round + 1}. The test block (20%) stays locked.`,
          `train ด้วยอีก 4 fold, validate ด้วย fold ที่ ${round + 1} ส่วน test (20%) ยังไม่แตะ`)}
      </p>
      <p className="vis-cap">
        {txr(en,
          "After 5 rounds, average the 5 scores. Repeat for each hyperparameter set, keep the best, retrain on the whole 80%, then run the test set once.",
          "ครบ 5 รอบให้เฉลี่ย 5 คะแนน ทำซ้ำกับ hyperparameter แต่ละชุด เก็บชุดที่ดีสุด train ใหม่ด้วย 80% ทั้งก้อน แล้วใช้ test ครั้งเดียว")}
      </p>
    </div>
  );
}

/* ---------- Fish pond: the net is the threshold ---------- */

const SORTED_POND = [...POND].sort((a, b) => b[0] - a[0]);

export function FishPond({ en }) {
  const [cut, setCut] = useState(0.5);
  const m = pond(cut);
  return (
    <div className="vis">
      <label className="vis-cap" htmlFor="pond-cut" style={{ margin: 0 }}>
        {tx(en, `Net strictness: catch items that look fish-like at ${f2(cut)} or more`, `ความเข้มของแห: จับสิ่งที่ดูเหมือนปลา ${f2(cut)} ขึ้นไป`)}
      </label>
      <input id="pond-cut" className="vis-range" type="range" min="0" max="1" step="0.05" value={cut} onChange={(e) => setCut(+e.target.value)} />
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6, margin: "8px 0" }} role="img" aria-label={tx(en, `${m.tp + m.fp} items in the net`, `ในแหมี ${m.tp + m.fp} ชิ้น`)}>
        {SORTED_POND.map(([s, fish], i) => {
          const caught = s >= cut;
          const Icon = fish ? Fish : Wine;
          return (
            <span key={i} className="vis-block" style={{ width: 40, height: 40, borderRadius: 8, display: "grid", placeItems: "center", border: `2px solid ${caught ? "var(--orange-dark)" : "var(--line)"}`, background: caught ? "var(--orange-soft)" : "var(--paper-alt)", opacity: caught ? 1 : 0.55 }}>
              <Icon size={20} aria-hidden="true" />
            </span>
          );
        })}
      </div>
      <p className="vis-cap" style={{ marginTop: 0 }}><Fish size={14} aria-hidden="true" style={{ verticalAlign: "-2px" }} /> {tx(en, "real fish (positive)", "ปลาจริง (positive)")} <Wine size={14} aria-hidden="true" style={{ verticalAlign: "-2px" }} /> {tx(en, "bottle that may look like fish (negative). Highlighted = in the net.", "ขวดที่อาจดูเหมือนปลา (negative) ที่ไฮไลต์ = อยู่ในแห")}</p>
      <div className="tbl-wrap" aria-live="polite">
        <table>
          <thead><tr><th></th><th>{tx(en, "Predicted positive", "ทำนาย positive")}</th><th>{tx(en, "Predicted negative", "ทำนาย negative")}</th></tr></thead>
          <tbody>
            <tr><td><b>{tx(en, "Actually fish", "ปลาจริง")}</b></td><td>TP = {m.tp}</td><td>FN = {m.fn}</td></tr>
            <tr><td><b>{tx(en, "Actually bottle", "ขวดจริง")}</b></td><td>FP = {m.fp}</td><td>TN = {m.tn}</td></tr>
          </tbody>
        </table>
      </div>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>Accuracy</h4><code>{m.tp + m.tn}/{POND.length} = {pct(m.accuracy)}</code></div>
        <div className="vis-col"><h4>Recall</h4><code>{m.tp}/{m.tp + m.fn} = {pct(m.recall)}</code></div>
        <div className="vis-col"><h4>Precision</h4><code>{m.tp}/{m.tp + m.fp} = {m.tp + m.fp ? pct(m.precision) : "n/a"}</code></div>
      </div>
    </div>
  );
}

/* ---------- Class 7: tally 12 predictions into the matrix ---------- */

const CELLS = [["TP", 0, 0], ["FN", 0, 1], ["FP", 1, 0], ["TN", 1, 1]];

export function RowTally({ en }) {
  const [n, setN] = useState(0);
  const shown = EX_ROWS.slice(0, n);
  const count = (c) => shown.filter((r) => cellOf(r) === c).length;
  const last = n ? cellOf(EX_ROWS[n - 1]) : null;
  const m = metrics(count("TP"), count("FN"), count("FP"), count("TN"));
  return (
    <div className="vis">
      <div className="vis-controls">
        <button type="button" className="hero-chip vis-btn" disabled={n === 12} onClick={() => setN(n + 1)}>{tx(en, "Next row", "แถวถัดไป")}</button>
        <button type="button" className="hero-chip vis-btn" disabled={n === 12} onClick={() => setN(12)}>{tx(en, "Show all", "แสดงทั้งหมด")}</button>
        <button type="button" className="hero-chip vis-btn" disabled={n === 0} onClick={() => setN(0)}>{tx(en, "Reset", "เริ่มใหม่")}</button>
      </div>
      <div className="vis-two">
        <div className="tbl-wrap" style={{ margin: 0 }}>
          <table>
            <thead><tr><th>#</th><th>{tx(en, "Predicted", "ทำนาย")}</th><th>{tx(en, "Actual", "จริง")}</th><th></th></tr></thead>
            <tbody>
              {EX_ROWS.map((r, i) => (
                <tr key={i} style={{ opacity: i < n ? 1 : 0.4, fontWeight: i === n - 1 ? 700 : 400 }}>
                  <td>{i + 1}</td><td>{r[0]}</td><td>{r[1]}</td><td>{i < n ? cellOf(r) : "-"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="vis-col" aria-live="polite">
          <div className="vis-two" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            {CELLS.map(([c]) => (
              <div key={c} className="vis-block" style={{ minHeight: 64, borderRadius: 8, border: `2px solid ${c === last ? "var(--orange-dark)" : "var(--line)"}`, background: c === last ? "var(--orange-soft)" : "var(--card)", display: "grid", placeItems: "center", textAlign: "center" }}>
                <span><b>{c}</b><br />{count(c)}</span>
              </div>
            ))}
          </div>
          <p className="vis-cap">
            {tx(en, "Columns: predicted Yes, No. Rows: actual Yes, No.", "คอลัมน์: ทำนาย Yes, No แถว: จริง Yes, No")}
          </p>
          <p className="vis-cap"><b>{n ? `${tx(en, "Accuracy", "Accuracy")} = ${count("TP") + count("TN")}/${n} = ${(m.accuracy).toFixed(2)}` : tx(en, "Press Next row.", "กด แถวถัดไป")}</b></p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Class 7: every metric from one matrix ---------- */

const PRESETS = [
  ["Slide example", "ตัวอย่างในสไลด์", [80, 40, 20, 60]],
  ["Cancer exercise", "โจทย์มะเร็ง", [90, 210, 140, 9560]],
  ["12-row exercise", "โจทย์ 12 แถว", [4, 2, 2, 4]],
  ["Always negative", "ทายลบทุกตัว", [0, 10, 0, 9990]],
];
const num = (v) => (v == null ? "n/a" : v.toFixed(3));

export function MetricCalc({ en }) {
  const [v, setV] = useState([80, 40, 20, 60]);
  const [tp, fn, fp, tn] = v;
  const m = metrics(tp, fn, fp, tn);
  const all = tp + fn + fp + tn;
  const set = (i) => (e) => setV(v.map((x, j) => (j === i ? Math.max(0, Math.floor(+e.target.value || 0)) : x)));
  const rows = [
    ["Accuracy", "(TP+TN) / all", `${tp + tn}/${all}`, m.accuracy],
    ["Error rate", "(FP+FN) / all", `${fp + fn}/${all}`, m.error],
    ["Recall", "TP / (TP+FN)", `${tp}/${tp + fn}`, m.recall],
    ["Specificity", "TN / (TN+FP)", `${tn}/${tn + fp}`, m.specificity],
    ["Precision", "TP / (TP+FP)", `${tp}/${tp + fp}`, m.precision],
    ["F1", "2PR / (P+R)", "", m.f1],
    ["FPR", "FP / (FP+TN)", `${fp}/${fp + tn}`, m.fpr],
    ["FNR", "FN / (FN+TP)", `${fn}/${fn + tp}`, m.fnr],
  ];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Preset", "ตัวอย่าง")}>
        {PRESETS.map(([a, b, p]) => (
          <button key={a} type="button" className="hero-chip vis-btn" aria-pressed={p.every((x, i) => x === v[i])} onClick={() => setV(p)}>{tx(en, a, b)}</button>
        ))}
      </div>
      <div className="vis-two">
        {[["TP", 0], ["FN", 1], ["FP", 2], ["TN", 3]].map(([name, i]) => (
          <label key={name} className="vis-cap" style={{ margin: 0 }}>
            {name}
            <input type="number" min="0" value={v[i]} onChange={set(i)} style={{ display: "block", width: "100%", minHeight: 48, font: "inherit", padding: "0 10px", border: "1px solid var(--line)", borderRadius: 8, background: "var(--card)", color: "var(--ink)" }} />
          </label>
        ))}
      </div>
      <div className="tbl-wrap" aria-live="polite">
        <table>
          <thead><tr><th>{tx(en, "Metric", "ตัวชี้วัด")}</th><th>{tx(en, "Formula", "สูตร")}</th><th>{tx(en, "With your numbers", "ใส่ตัวเลข")}</th><th>{tx(en, "Value", "ค่า")}</th></tr></thead>
          <tbody>
            {rows.map(([n, f, w, val]) => (
              <tr key={n}><td><b>{n}</b></td><td><code>{f}</code></td><td style={mono}>{w}</td><td><b>{num(val)}</b></td></tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="vis-cap">{tx(en, "n/a means the denominator is 0. Precision and F1 need at least one predicted positive.", "n/a คือตัวหารเป็น 0 precision และ F1 ต้องมี predicted positive อย่างน้อยหนึ่งตัว")}</p>
    </div>
  );
}

/* ---------- Class 7: cost beats accuracy ---------- */

export function CostCompare({ en }) {
  const [fnc, setFnc] = useState(100);
  const models = [["M1", M1], ["M2", M2]];
  const costs = models.map(([, m]) => cost(m, fnc));
  const cheap = costs[0] === costs[1] ? null : costs[0] < costs[1] ? 0 : 1;
  const x = crossover(M1, M2);
  return (
    <div className="vis">
      <label className="vis-cap" htmlFor="cost-fn" style={{ margin: 0 }}>
        {tx(en, `Cost of one FN: ${fnc} (slide: 100). TP = -1, FP = 1, TN = 0.`, `ต้นทุนของ FN หนึ่งตัว: ${fnc} (สไลด์: 100) TP = -1, FP = 1, TN = 0`)}
      </label>
      <input id="cost-fn" className="vis-range" type="range" min="0" max="150" value={fnc} onChange={(e) => setFnc(+e.target.value)} />
      <div className="vis-two" aria-live="polite">
        {models.map(([name, m], i) => (
          <div key={name} className="vis-col" style={cheap === i ? { borderColor: "var(--orange-dark)", background: "var(--orange-soft)" } : undefined}>
            <h4>{name}</h4>
            <code style={{ display: "block", whiteSpace: "pre" }}>{`TP ${m.tp}  FN ${m.fn}\nFP ${m.fp}  TN ${m.tn}`}</code>
            <p className="vis-cap">Accuracy = {m.tp + m.tn}/500 = <b>{pct((m.tp + m.tn) / 500)}</b></p>
            <p className="vis-cap" style={{ marginTop: 4 }}>Cost = -{m.tp} + {fnc}×{m.fn} + {m.fp} = <b>{costs[i]}</b></p>
          </div>
        ))}
      </div>
      <p className="vis-cap" aria-live="polite">
        <b>{cheap == null ? tx(en, "Same cost.", "ต้นทุนเท่ากัน") : tx(en, `${models[cheap][0]} costs less.`, `${models[cheap][0]} ต้นทุนต่ำกว่า`)}</b>{" "}
        {tx(en, `Both models cost the same at an FN cost of ${x}. Above it M1 wins, below it M2 wins.`, `ที่ต้นทุน FN เท่ากับ ${x} สองโมเดลต้นทุนเท่ากัน สูงกว่านั้น M1 ชนะ ต่ำกว่านั้น M2 ชนะ`)}
      </p>
    </div>
  );
}

/* ---------- Class 7: ROC staircase and AUC ---------- */

const RX = (f) => 30 + f * 180;
const RY = (t) => 200 - t * 180;

export function RocSweep({ en }) {
  const [cut, setCut] = useState(0.5);
  const [flip, setFlip] = useState(false);
  const pts = rocPoints(POND, flip);
  const a = auc(pts);
  const c = at(POND, cut, flip);
  const tpr = c.tp / (c.tp + c.fn), fpr = c.fp / (c.fp + c.tn);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${RX(x).toFixed(1)} ${RY(y).toFixed(1)}`).join(" ");
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Model", "โมเดล")}>
        <button type="button" className="hero-chip vis-btn" aria-pressed={!flip} onClick={() => setFlip(false)}>{tx(en, "Fish pond model", "โมเดลบ่อปลา")}</button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={flip} onClick={() => setFlip(true)}>{tx(en, "Reversed model", "โมเดลที่กลับด้าน")}</button>
      </div>
      <div className="vis-two">
        <svg viewBox="0 0 240 230" style={{ ...svgBox, maxHeight: 280 }} role="img" aria-label={tx(en, "ROC curve: true positive rate against false positive rate", "เส้น ROC: true positive rate เทียบกับ false positive rate")}>
          <rect x="30" y="20" width="180" height="180" fill="none" stroke="var(--line)" />
          <line x1={RX(0)} y1={RY(0)} x2={RX(1)} y2={RY(1)} stroke="var(--ink-soft)" strokeDasharray="4 3" />
          <path d={d} fill="none" stroke="var(--orange-dark)" strokeWidth="2.5" />
          <circle cx={RX(fpr)} cy={RY(tpr)} r="7" fill="var(--card)" stroke="var(--orange-dark)" strokeWidth="3" />
          <text x="120" y="222" fontSize="11" textAnchor="middle">FPR</text>
          <text x="10" y="110" fontSize="11" textAnchor="middle" transform="rotate(-90 10 110)">TPR</text>
          <text x="34" y="34" fontSize="10">{tx(en, "ideal (0, 1)", "ดีที่สุด (0, 1)")}</text>
          <text x="140" y="165" fontSize="10">{tx(en, "coin flip", "เสี่ยงทาย")}</text>
        </svg>
        <div className="vis-col" aria-live="polite">
          <label className="vis-cap" htmlFor="roc-cut" style={{ margin: 0 }}>{tx(en, `Net strictness ${cut.toFixed(2)}`, `ความเข้มของแห ${cut.toFixed(2)}`)}</label>
          <input id="roc-cut" className="vis-range" type="range" min="0" max="1" step="0.05" value={cut} onChange={(e) => setCut(+e.target.value)} />
          <code style={{ display: "block", whiteSpace: "pre" }}>{`TPR = ${c.tp}/${c.tp + c.fn} = ${tpr.toFixed(2)}\nFPR = ${c.fp}/${c.fp + c.tn} = ${fpr.toFixed(2)}`}</code>
          <p className="vis-cap"><b>AUC = {a.toFixed(3)}</b></p>
          <p className="vis-cap">
            {a > 0.5 ? tx(en, "Better than a coin flip.", "ดีกว่าเสี่ยงทาย") : tx(en, "Below 0.5: it predicts the reverse of reality. Look for swapped labels or a bug.", "ต่ำกว่า 0.5: ทำนายตรงข้ามความจริง ให้หา label ที่สลับหรือ bug")}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ---------- Class 7: which rows train and which test ---------- */

const METHODS = [
  ["holdout", "Holdout", "Holdout"],
  ["repeat", "Repeated holdout (2)", "Repeated holdout (2)"],
  ["kfold", "3-fold", "3-fold"],
  ["strat", "3-fold stratified", "3-fold stratified"],
  ["loo", "Leave-one-out", "Leave-one-out"],
];
const NOTES = {
  holdout: ["One split, one score. If the test rows lean to one class, the score misleads.", "แบ่งครั้งเดียว ได้คะแนนครั้งเดียว ถ้า test เอนไปทาง class เดียว คะแนนจะหลอก"],
  repeat: ["Repeat the holdout and average the scores. Rows 1 and 2 are never trained on, while rows 3, 4, 5, 8, 9 and 10 are trained on twice. That is representation bias.", "ทำ holdout ซ้ำแล้วเฉลี่ยคะแนน แถว 1 กับ 2 ไม่เคยถูกใช้ train ส่วนแถว 3, 4, 5, 8, 9, 10 ถูกใช้ train สองครั้ง นี่คือ representation bias"],
  kfold: ["Every row is tested exactly once. Plain folds can be uneven: fold 1 has 2 Yes, fold 2 has 1 and fold 3 has 3.", "ทุกแถวถูกใช้ test พอดีหนึ่งครั้ง fold แบบธรรมดาอาจไม่สมดุล: fold 1 มี Yes 2 ตัว, fold 2 มี 1 ตัว, fold 3 มี 3 ตัว"],
  strat: ["Stratified folds keep the same Yes/No mix in every fold: 2 Yes and 2 No each.", "stratified fold คงสัดส่วน Yes/No เท่ากันทุก fold: Yes 2 และ No 2 ทุกอัน"],
  loo: ["k = n: 12 rounds, one test row each, so every round scores 0% or 100%. Costly on big data, so 10-fold is more common.", "k = n: 12 รอบ แต่ละรอบ test หนึ่งแถว จึงได้คะแนน 0% หรือ 100% เท่านั้น แพงเมื่อข้อมูลใหญ่ จึงนิยม 10-fold มากกว่า"],
};

export function SplitMethods({ en }) {
  const [method, setMethod] = useState("holdout");
  const [round, setRound] = useState(0);
  const rounds = SPLITS[method];
  const test = rounds[round];
  const yes = (rows) => rows.filter((r) => CV_ROWS[r - 1] === "Yes").length;
  const trainRows = CV_ROWS.map((_, i) => i + 1).filter((r) => !test.includes(r));
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Method", "วิธี")}>
        {METHODS.map(([k, a, b]) => (
          <button key={k} type="button" className="hero-chip vis-btn" aria-pressed={method === k} onClick={() => { setMethod(k); setRound(0); }}>{tx(en, a, b)}</button>
        ))}
      </div>
      {rounds.length > 1 && (
        <div className="vis-controls" role="group" aria-label={tx(en, "Round", "รอบ")}>
          {rounds.map((_, i) => (
            <button key={i} type="button" className="hero-chip vis-btn" aria-pressed={round === i} onClick={() => setRound(i)}>{tx(en, `Round ${i + 1}`, `รอบ ${i + 1}`)}</button>
          ))}
        </div>
      )}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(56px, 1fr))", gap: 6 }}>
        {CV_ROWS.map((c, i) => {
          const isTest = test.includes(i + 1);
          return (
            <div key={i} className="vis-block" style={{ minHeight: 64, borderRadius: 8, border: `2px solid ${isTest ? "var(--orange-dark)" : "var(--line)"}`, background: isTest ? "var(--orange-soft)" : "var(--paper-alt)", display: "grid", placeItems: "center", textAlign: "center", fontSize: "0.85rem" }}>
              <span><b>{i + 1}</b> {c}<br />{isTest ? "test" : "train"}</span>
            </div>
          );
        })}
      </div>
      <p className="vis-cap" aria-live="polite">
        {tx(en,
          `Train: ${yes(trainRows)} Yes, ${trainRows.length - yes(trainRows)} No. Test: ${yes(test)} Yes, ${test.length - yes(test)} No.`,
          `Train: Yes ${yes(trainRows)}, No ${trainRows.length - yes(trainRows)} Test: Yes ${yes(test)}, No ${test.length - yes(test)}`)}
      </p>
      <p className="vis-cap">{tx(en, NOTES[method][0], NOTES[method][1])} {tx(en, "Overall accuracy is the average of the round accuracies.", "accuracy รวมคือค่าเฉลี่ยของ accuracy แต่ละรอบ")}</p>
    </div>
  );
}

/* ---------- Class 8: PEAS of four agents ---------- */

export function PeasExplorer({ en }) {
  const [i, setI] = useState(0);
  const [nameEn, nameTh, ...cells] = peas[i];
  const labels = [["Performance measure", "วัดผลด้วย"], ["Environment", "สภาพแวดล้อม"], ["Actuators", "ส่วนที่ลงมือทำ"], ["Sensors", "ส่วนที่รับรู้"]];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Agent", "agent")}>
        {peas.map((p, k) => (
          <button key={p[0]} type="button" className="hero-chip vis-btn" aria-pressed={i === k} onClick={() => setI(k)}>{tx(en, p[0], p[1])}</button>
        ))}
      </div>
      <div className="tbl-wrap" aria-live="polite">
        <table>
          <caption style={{ textAlign: "left", fontWeight: 700, padding: "0 0 8px" }}>{tx(en, nameEn, nameTh)}</caption>
          <tbody>
            {labels.map(([a, b], k) => (
              <tr key={a}><td><b>{tx(en, a, b)}</b></td><td>{tx(en, cells[k][0], cells[k][1])}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------- Class 8: score Pacman by events ---------- */

export function PacmanScore({ en }) {
  const [log, setLog] = useState([]);
  const total = pacmanScore(log);
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Add an event", "เพิ่มเหตุการณ์")}>
        {PACMAN.map(([id, a, b, pts]) => (
          <button key={id} type="button" className="hero-chip vis-btn" onClick={() => setLog([...log, id])}>
            {tx(en, a, b)} ({pts > 0 ? `+${pts}` : pts})
          </button>
        ))}
        <button type="button" className="hero-chip vis-btn" disabled={!log.length} onClick={() => setLog([])}>{tx(en, "Reset", "เริ่มใหม่")}</button>
      </div>
      <p className="vis-cap" aria-live="polite">
        <b>{tx(en, "Score", "คะแนน")} = {total}</b>{" "}
        {log.length ? tx(en, `after ${log.length} event(s)`, `หลัง ${log.length} เหตุการณ์`) : tx(en, "Press an event.", "กดเหตุการณ์")}
      </p>
      {log.length > 0 && <code style={{ display: "block", overflowX: "auto", whiteSpace: "pre-wrap" }}>{log.map((k) => PACMAN.find(([id]) => id === k)[3]).join("  ")}</code>}
    </div>
  );
}

/* ---------- Class 8: an expert system is IF-THEN rules ---------- */

const SYMPTOMS = [["fever", "ไข้"], ["cough", "ไอ"], ["sore throat", "เจ็บคอ"]];

export function ExpertRules({ en }) {
  const [on, setOn] = useState([]);
  const toggle = (s) => setOn(on.includes(s) ? on.filter((x) => x !== s) : [...on, s]);
  const fired = firedRules(on);
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Symptoms", "อาการ")}>
        {SYMPTOMS.map(([s, th]) => (
          <button key={s} type="button" className="hero-chip vis-btn" aria-pressed={on.includes(s)} onClick={() => toggle(s)}>{tx(en, s, th)}</button>
        ))}
      </div>
      <div className="vis-two" aria-live="polite">
        {RULES.map((r) => {
          const hit = fired.includes(r);
          return (
            <div key={r.id} className="vis-col" style={hit ? { borderColor: "var(--orange-dark)", background: "var(--orange-soft)" } : undefined}>
              <h4>{tx(en, `Rule ${RULES.indexOf(r) + 1}`, `กฎ ${RULES.indexOf(r) + 1}`)}</h4>
              <code>IF {r.ifAll.join(" AND ")} THEN {r.then}</code>
              <p className="vis-cap"><b>{hit ? tx(en, "Fires", "ทำงาน") : tx(en, "Does not fire", "ไม่ทำงาน")}</b></p>
            </div>
          );
        })}
      </div>
      <p className="vis-cap">{fired.length ? tx(en, `Conclusion: ${fired.map((r) => r.then).join(" or ")}.`, `ข้อสรุป: ${fired.map((r) => r.then).join(" หรือ ")}`) : tx(en, "No rule fires, so the system has no answer.", "ไม่มีกฎไหนทำงาน ระบบจึงไม่มีคำตอบ")}</p>
    </div>
  );
}

/* ---------- Class 8: crisp 0 or 1 against fuzzy values in between ---------- */

export function FuzzyWasher({ en }) {
  const [kg, setKg] = useState(2);
  const m = washMembership(kg);
  const crisp = kg >= 5 ? 1 : 0;
  return (
    <div className="vis">
      <label className="vis-cap" htmlFor="wash-kg" style={{ margin: 0 }}>{tx(en, `Laundry load: ${kg.toFixed(1)} kg`, `ผ้าที่ซัก: ${kg.toFixed(1)} กก.`)}</label>
      <input id="wash-kg" className="vis-range" type="range" min="0" max="10" step="0.5" value={kg} onChange={(e) => setKg(+e.target.value)} />
      <div className="vis-two" aria-live="polite">
        <div className="vis-col">
          <h4>{tx(en, "Crisp rule", "กฎแบบ 0 หรือ 1")}</h4>
          <code>{tx(en, "full load = ", "ผ้าเต็มถัง = ")}{crisp}</code>
          <p className="vis-cap">{tx(en, "Cycle", "รอบซัก")}: <b>{crisp * 60} {tx(en, "min", "นาที")}</b></p>
        </div>
        <div className="vis-col" style={{ borderColor: "var(--orange-dark)", background: "var(--orange-soft)" }}>
          <h4>{tx(en, "Fuzzy rule", "กฎแบบ fuzzy")}</h4>
          <code>{tx(en, "full load = ", "ผ้าเต็มถัง = ")}{m.toFixed(2)}</code>
          <p className="vis-cap">{tx(en, "Cycle", "รอบซัก")}: <b>{Math.round(m * 60)} {tx(en, "min", "นาที")}</b></p>
        </div>
      </div>
      <p className="vis-cap">{tx(en, "The lecture gave 10 kg as a full cycle of about an hour and a light load as 0.2. The straight line between them, and the 5 kg cut of the crisp rule, are illustrations.", "อาจารย์ยกตัวอย่างว่า 10 กก. คือรอบเต็มราว 1 ชั่วโมง และผ้าน้อยได้ 0.2 เส้นตรงระหว่างสองค่านี้และจุดตัดที่ 5 กก. ของกฎแบบ 0 หรือ 1 เป็นตัวอย่างประกอบ")}</p>
    </div>
  );
}

/* ---------- Class 8: the slide 25 exercise ---------- */

export function EnvExercise({ en }) {
  const [picks, setPicks] = useState({});
  const [show, setShow] = useState(false);
  const cycle = (r, c, n) => setPicks({ ...picks, [`${r}-${c}`]: ((picks[`${r}-${c}`] ?? -1) + 1) % n });
  const label = (row, idx) => (idx == null ? "?" : tx(en, row[2 + idx], row[4 + idx]));
  return (
    <div className="vis">
      <div className="vis-controls">
        <button type="button" className="hero-chip vis-btn" aria-pressed={show} onClick={() => setShow(!show)}>{show ? tx(en, "Hide answers", "ซ่อนเฉลย") : tx(en, "Show answers", "ดูเฉลย")}</button>
        <button type="button" className="hero-chip vis-btn" onClick={() => { setPicks({}); setShow(false); }}>{tx(en, "Clear", "ล้าง")}</button>
      </div>
      <div className="tbl-wrap">
        <table>
          <thead><tr><th></th>{ENV_COLS.map((c) => <th key={c}>{c}</th>)}</tr></thead>
          <tbody>
            {ENV_ROWS.map((row, r) => (
              <tr key={row[0]}>
                <td><b>{tx(en, row[0], row[1])}</b></td>
                {ENV_COLS.map((col, c) => {
                  const key = ENV_KEY[c][r];
                  const pick = picks[`${r}-${c}`];
                  const ok = key && pick != null && pick === key[0];
                  return (
                    <td key={col}>
                      {key ? (
                        <>
                          <button type="button" className="hero-chip vis-btn" aria-label={`${tx(en, row[0], row[1])}, ${col}: ${label(row, pick)}`} onClick={() => cycle(r, c, 2)}
                            style={show && pick != null ? { borderColor: ok ? "var(--success)" : "var(--fail)", background: ok ? "var(--success-bg)" : "var(--fail-bg)" } : undefined}>
                            {label(row, pick)}
                          </button>
                          {show && (
                            <span className="vis-cap" style={{ display: "block", margin: "4px 0 0" }}>
                              {label(row, key[0])} <small>({key[1]})</small>
                            </span>
                          )}
                        </>
                      ) : (
                        <span className="vis-cap" style={{ margin: 0 }}>{tx(en, "not given", "ไม่ได้ระบุ")}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="vis-cap">{tx(en, "Tap a cell to cycle through the choices. The key notes where each answer comes from: the slide, the lecture, or the textbook (Russell and Norvig).", "แตะช่องเพื่อสลับตัวเลือก เฉลยบอกที่มาของแต่ละคำตอบ: สไลด์ คำบรรยาย หรือตำรา (Russell และ Norvig)")}</p>
    </div>
  );
}

/* ---------- Class 8: static pictures ---------- */

export function AiFamily({ en }) {
  const boxes = ["AI", "Machine learning", "Deep learning", "Generative AI", "LLM"];
  return (
    <div className="vis">
      <svg viewBox="0 0 380 190" style={{ ...svgBox, maxWidth: 520, maxHeight: 260 }} role="img" aria-label={tx(en, "Nested boxes: AI contains machine learning, which contains deep learning, generative AI and LLMs. Data science overlaps machine learning.", "กล่องซ้อนกัน: AI ประกอบด้วย machine learning ซึ่งประกอบด้วย deep learning, generative AI และ LLM ส่วน data science ซ้อนกับ machine learning")}>
        {boxes.map((name, d) => (
          <g key={name}>
            <rect x={6 + d * 12} y={6 + d * 22} width={250 - d * 24} height={178 - d * 34} rx="8" fill={d === 4 ? "var(--orange-soft)" : "none"} stroke={d === 4 ? "var(--orange-dark)" : "var(--line)"} strokeWidth={d === 4 ? 2.5 : 1.5} />
            <text x={16 + d * 12} y={24 + d * 22} fontSize="12" fontWeight={d === 4 ? 700 : 400}>{name}</text>
          </g>
        ))}
        <rect x="212" y="44" width="162" height="104" rx="8" fill="none" stroke="var(--ink-soft)" strokeDasharray="4 3" />
        <text x="222" y="66" fontSize="12">{tx(en, "Data science", "Data science")}</text>
        <text x="222" y="84" fontSize="10.5">{tx(en, "uses ML on business data", "ใช้ ML กับข้อมูลธุรกิจ")}</text>
      </svg>
    </div>
  );
}

/* ---------- Class 9: the 15-puzzle as a search problem ---------- */

export function FifteenPuzzle({ en }) {
  const [seed, setSeed] = useState(3);
  const start = scramble(20, seed);
  const [board, setBoard] = useState(start);
  const [moves, setMoves] = useState(0);
  const reset = (sd) => { setSeed(sd); setBoard(scramble(20, sd)); setMoves(0); };
  const acts = puzzleActions(board);
  const win = isGoal(board);
  return (
    <div className="vis">
      <div className="vis-controls">
        <button type="button" className="hero-chip vis-btn" onClick={() => reset(seed + 1)}>{tx(en, "Shuffle", "สลับใหม่")}</button>
        <button type="button" className="hero-chip vis-btn" onClick={() => reset(seed)}>{tx(en, "Back to start", "กลับไปจุดเริ่ม")}</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 6, maxWidth: 280, margin: "0 auto" }}>
        {board.map((v, i) => (v === 0 ? (
          <div key={i} style={{ minHeight: 56 }} aria-hidden="true" />
        ) : (
          <button key={i} type="button" className="hero-chip vis-btn" aria-label={tx(en, `Tile ${v}`, `ช่อง ${v}`)} disabled={!acts.includes(i)} style={{ minHeight: 56, justifyContent: "center", fontWeight: 700, background: v === GOAL[i] ? "var(--orange-soft)" : undefined }}
            onClick={() => { setBoard(slide(board, i)); setMoves(moves + 1); }}>{v}</button>
        )))}
      </div>
      <p className="vis-cap" aria-live="polite">
        {tx(en, `Moves: ${moves}. Actions in this state: ${acts.length} (the tiles next to the blank). Goal test: ${win ? "passed" : "not yet"}.`, `ก้าวที่เดิน: ${moves} การกระทำในสถานะนี้: ${acts.length} (ช่องที่ติดกับช่องว่าง) Goal test: ${win ? "ผ่านแล้ว" : "ยังไม่ผ่าน"}`)}
      </p>
      <p className="vis-cap">{tx(en, "Tiles already in their goal place are tinted. The board starts from a few legal moves away from the goal, so it can always be solved.", "ช่องที่อยู่ถูกที่แล้วจะมีสีอ่อน กระดานเริ่มจากการเดินที่ถูกกติกาไม่กี่ก้าวจากเป้าหมาย จึงแก้ได้เสมอ")}</p>
    </div>
  );
}

/* ---------- Class 9: the same graph with a stack and with a queue ---------- */

const RACE = { dfs: graphSearch(CS50_GRAPH, "A", "E", "dfs"), bfs: graphSearch(CS50_GRAPH, "A", "E", "bfs") };
const NODE_XY = { A: [30, 80], B: [100, 80], C: [180, 36], D: [180, 124], E: [260, 36], F: [260, 124] };

export function FrontierRace({ en }) {
  const [i, setI] = useState(0);
  const longest = Math.max(RACE.dfs.steps.length, RACE.bfs.steps.length);
  return (
    <div className="vis">
      <svg viewBox="0 0 290 160" style={{ ...svgBox, maxWidth: 360, maxHeight: 160 }} role="img" aria-label={tx(en, "Graph: A to B, B to C and D, C to E, D to F. Start A, goal E.", "กราฟ: A ไป B, B ไป C และ D, C ไป E, D ไป F เริ่มที่ A เป้าหมายคือ E")}>
        {Object.entries(CS50_GRAPH).flatMap(([a, list]) => list.map((b) => (
          <line key={a + b} x1={NODE_XY[a][0]} y1={NODE_XY[a][1]} x2={NODE_XY[b][0]} y2={NODE_XY[b][1]} stroke="var(--ink-soft)" strokeDasharray={a === "C" ? "4 3" : undefined} />
        )))}
        {Object.entries(NODE_XY).map(([n, [x, y]]) => (
          <g key={n}>
            <circle cx={x} cy={y} r="16" fill={n === "E" ? "var(--orange-soft)" : "var(--card)"} stroke={n === "E" ? "var(--orange-dark)" : "var(--ink-soft)"} strokeWidth={n === "E" ? 2.5 : 1.5} />
            <text x={x} y={y + 5} fontSize="14" textAnchor="middle" fontWeight="700">{n}</text>
          </g>
        ))}
      </svg>
      <p className="vis-cap" style={{ textAlign: "center", marginTop: 0 }}>{tx(en, "Start A, goal E. The dashed edge C to E is assumed: the lecture clip is cut off before it.", "เริ่มที่ A เป้าหมาย E เส้นประ C ไป E เป็นสมมติ เพราะคลิปในคาบตัดก่อนถึงตรงนั้น")}</p>
      <div className="vis-controls">
        <button type="button" className="hero-chip vis-btn" disabled={i >= longest} onClick={() => setI(i + 1)}>{tx(en, "Step", "ก้าวต่อไป")}</button>
        <button type="button" className="hero-chip vis-btn" disabled={i === 0} onClick={() => setI(0)}>{tx(en, "Reset", "เริ่มใหม่")}</button>
      </div>
      <div className="vis-two" aria-live="polite">
        {[["dfs", "Stack (DFS)", "Stack (DFS)"], ["bfs", "Queue (BFS)", "Queue (BFS)"]].map(([k, a, b]) => {
          const r = RACE[k];
          const st = i === 0 ? null : r.steps[Math.min(i, r.steps.length) - 1];
          const done = i >= r.steps.length;
          return (
            <div key={k} className="vis-col">
              <h4>{tx(en, a, b)}</h4>
              <code style={{ display: "block", whiteSpace: "pre" }}>
                {st ? `${tx(en, "removed", "หยิบออก")}   ${st.removed}\n${tx(en, "frontier", "frontier")}  ${st.frontier.join(" ") || "-"}\n${tx(en, "explored", "explored")}  ${st.explored.join(" ")}` : tx(en, "frontier  A", "frontier  A")}
              </code>
              {done && <p className="vis-cap"><b>{tx(en, "Goal found. Path:", "เจอเป้าหมาย เส้นทาง:")} {r.path.join(" ")}</b></p>}
            </div>
          );
        })}
      </div>
      <p className="vis-cap">{tx(en, "The stack takes D before C because D went in last. The queue takes C first because it went in first.", "stack หยิบ D ก่อน C เพราะ D เข้าหลังสุด ส่วน queue หยิบ C ก่อนเพราะเข้าก่อน")}</p>
    </div>
  );
}

/* ---------- Class 9: one maze, four searches ---------- */

const MODES = [["dfs", "DFS"], ["bfs", "BFS"], ["greedy", "Greedy"], ["astar", "A*"]];
const MAZE_W = MAZE[0].length;

export function SearchStepper({ en }) {
  const [mode, setMode] = useState("astar");
  const [i, setI] = useState(0);
  const res = gridSearch(MAZE, mode);
  const total = res.steps.length;
  const st = i === 0 ? null : res.steps[Math.min(i, total) - 1];
  const done = i >= total;
  const explored = new Set(st ? st.explored : []);
  const frontier = new Set(st ? st.frontier : []);
  const path = new Set(done ? res.path.map(([y, x]) => y * MAZE_W + x) : []);
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Algorithm", "อัลกอริทึม")}>
        {MODES.map(([k, label]) => (
          <button key={k} type="button" className="hero-chip vis-btn" aria-pressed={mode === k} onClick={() => { setMode(k); setI(0); }}>{label}</button>
        ))}
      </div>
      <div className="vis-controls">
        <button type="button" className="hero-chip vis-btn" disabled={done} onClick={() => setI(i + 1)}>{tx(en, "Step", "ก้าวต่อไป")}</button>
        <button type="button" className="hero-chip vis-btn" disabled={done} onClick={() => setI(total)}>{tx(en, "Run to end", "รันจนจบ")}</button>
        <button type="button" className="hero-chip vis-btn" disabled={i === 0} onClick={() => setI(0)}>{tx(en, "Reset", "เริ่มใหม่")}</button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${MAZE_W}, 1fr)`, gap: 2, maxWidth: 400, margin: "0 auto" }} role="img" aria-label={tx(en, "Toy maze, S is the start and G is the goal", "เขาวงกตจำลอง S คือจุดเริ่ม G คือเป้าหมาย")}>
        {MAZE.flatMap((row, y) => [...row].map((c, x) => {
          const k = y * MAZE_W + x;
          const wall = c === "#";
          const onPath = path.has(k);
          return (
            <div key={k} style={{
              aspectRatio: "1", display: "grid", placeItems: "center", fontSize: "0.8rem", fontWeight: 700, borderRadius: 4,
              background: wall ? "var(--ink)" : onPath ? "var(--orange-dark)" : explored.has(k) ? "var(--orange-soft)" : "var(--paper-alt)",
              color: onPath ? "var(--card)" : "var(--ink)",
              border: frontier.has(k) ? "2px solid var(--orange-dark)" : "1px solid var(--line)",
            }}>{c === "S" || c === "G" ? c : ""}</div>
          );
        }))}
      </div>
      <p className="vis-cap" aria-live="polite">
        {tx(en, `Cells explored: ${explored.size}.`, `ช่องที่สำรวจแล้ว: ${explored.size}`)}{" "}
        {done && res.path ? <b>{tx(en, `Path found: ${res.path.length - 1} steps.`, `เจอเส้นทาง: ${res.path.length - 1} ก้าว`)}</b> : null}
      </p>
      <p className="vis-cap">{tx(en, "Tinted = explored, outlined = on the frontier, solid = the final path. Toy maze. Greedy and A* use Manhattan distance to G. Try all four and compare the path and the explored count.", "สีอ่อน = สำรวจแล้ว กรอบ = อยู่ใน frontier สีเข้ม = เส้นทางสุดท้าย เป็นเขาวงกตจำลอง Greedy และ A* ใช้ Manhattan distance ถึง G ลองทั้งสี่แบบแล้วเทียบเส้นทางกับจำนวนช่องที่สำรวจ")}</p>
    </div>
  );
}

/* ---------- Class 9: minimax and alpha-beta on a small tree ---------- */

const MM_MIN_X = [60, 180, 300];
const leafXY = (id) => { const [, a, b] = id.split("."); return [MM_MIN_X[+a] + (+b - 1) * 40, 140]; };

export function MinimaxTree({ en }) {
  const [prune, setPrune] = useState(true);
  const [n, setN] = useState(0);
  const { value, events } = minimax(MINIMAX_TREE, prune);
  const shown = events.slice(0, n);
  const leaf = {}, node = {}, skipped = new Set();
  for (const e of shown) {
    if (e.t === "leaf") leaf[e.id] = e.v;
    else if (e.t === "node") node[e.id] = e.v;
    else e.ids.forEach((id) => skipped.add(id));
  }
  const done = n >= events.length;
  const allLeaves = MINIMAX_TREE.flatMap((m, a) => m.map((v, b) => [`r.${a}.${b}`, v]));
  const evaluated = Object.keys(leaf).length;
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Method", "วิธี")}>
        <button type="button" className="hero-chip vis-btn" aria-pressed={!prune} onClick={() => { setPrune(false); setN(0); }}>Minimax</button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={prune} onClick={() => { setPrune(true); setN(0); }}>Alpha-beta</button>
      </div>
      <div className="vis-controls">
        <button type="button" className="hero-chip vis-btn" disabled={done} onClick={() => setN(n + 1)}>{tx(en, "Step", "ก้าวต่อไป")}</button>
        <button type="button" className="hero-chip vis-btn" disabled={done} onClick={() => setN(events.length)}>{tx(en, "Run to end", "รันจนจบ")}</button>
        <button type="button" className="hero-chip vis-btn" disabled={n === 0} onClick={() => setN(0)}>{tx(en, "Reset", "เริ่มใหม่")}</button>
      </div>
      <svg viewBox="0 0 360 170" style={{ ...svgBox, maxWidth: 520, maxHeight: 220 }} role="img" aria-label={tx(en, "Game tree: a max root over three min nodes, each over three leaves.", "ต้นไม้เกม: root แบบ max อยู่เหนือ min สามตัว แต่ละตัวมีใบสามใบ")}>
        {[0, 1, 2].map((a) => (
          <g key={a}>
            <line x1="180" y1="30" x2={MM_MIN_X[a]} y2="80" stroke="var(--ink-soft)" />
            {[0, 1, 2].map((b) => { const [x, y] = leafXY(`r.${a}.${b}`); return <line key={b} x1={MM_MIN_X[a]} y1="92" x2={x} y2={y - 11} stroke="var(--ink-soft)" strokeDasharray={skipped.has(`r.${a}.${b}`) ? "3 3" : undefined} />; })}
          </g>
        ))}
        <rect x="156" y="8" width="48" height="24" rx="6" fill={node.r != null ? "var(--orange-soft)" : "var(--card)"} stroke="var(--orange-dark)" strokeWidth="2" />
        <text x="180" y="25" fontSize="13" textAnchor="middle" fontWeight="700">{node.r != null ? `max ${node.r}` : "max ?"}</text>
        {MM_MIN_X.map((x, a) => (
          <g key={a}>
            <circle cx={x} cy="80" r="14" fill="var(--card)" stroke="var(--ink-soft)" strokeWidth="1.5" />
            <text x={x} y="84" fontSize="11" textAnchor="middle" fontWeight="700">{node[`r.${a}`] != null ? node[`r.${a}`] : "min"}</text>
          </g>
        ))}
        {allLeaves.map(([id, v]) => {
          const [x, y] = leafXY(id);
          const cut = skipped.has(id);
          return (
            <g key={id} opacity={cut ? 0.45 : 1}>
              <rect x={x - 15} y={y - 11} width="30" height="22" rx="4" fill={id in leaf ? "var(--orange-soft)" : "var(--paper-alt)"} stroke="var(--line)" />
              <text x={x} y={y + 5} fontSize="12" textAnchor="middle">{id in leaf || cut ? v : "?"}</text>
              {cut && <text x={x} y={y + 26} fontSize="9" textAnchor="middle">{tx(en, "skipped", "ข้าม")}</text>}
            </g>
          );
        })}
      </svg>
      <p className="vis-cap" aria-live="polite">
        {tx(en, `Leaves evaluated: ${evaluated} of 9.`, `ใบที่คำนวณแล้ว: ${evaluated} จาก 9`)}{" "}
        {done ? <b>{tx(en, `Max picks the first action: value ${value}.`, `max เลือกการกระทำแรก: ค่า ${value}`)}</b> : null}
      </p>
      <p className="vis-cap">{tx(en, "Toy values. The first min node is worth 4. In alpha-beta, once the second min node shows a 3, max already has a 4, so its last leaf cannot matter. The third node starts with a 2 and is cut at once.", "ค่าตัวอย่าง min node แรกมีค่า 4 ใน alpha-beta พอ min node ที่สองเจอ 3 ซึ่ง max มี 4 อยู่แล้ว ใบสุดท้ายของมันจึงไม่มีผล node ที่สามเริ่มที่ 2 ก็ถูกตัดทันที")}</p>
    </div>
  );
}

/* ---------- Class 10: input A, output B ---------- */

export function InputOutput({ en }) {
  const [i, setI] = useState(0);
  const [name, a, b, nameTh, aTh, bTh] = ioExamples[i];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Application", "การใช้งาน")}>
        {ioExamples.map((x, k) => (
          <button key={x[0]} type="button" className="hero-chip vis-btn" aria-pressed={i === k} onClick={() => setI(k)}>{tx(en, x[0], x[3])}</button>
        ))}
      </div>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>{tx(en, "Input (A)", "Input (A)")}</h4><p style={{ margin: 0, fontWeight: 600 }}>{tx(en, a, aTh)}</p></div>
        <div className="vis-col" style={{ borderColor: "var(--orange-dark)", background: "var(--orange-soft)" }}><h4>{tx(en, "Output (B)", "Output (B)")}</h4><p style={{ margin: 0, fontWeight: 600 }}>{tx(en, b, bTh)}</p></div>
      </div>
      <p className="vis-cap">{tx(en, `${name}: the model learns the mapping from A to B from many labelled pairs.`, `${nameTh}: โมเดลเรียนรู้การแปลงจาก A เป็น B จากคู่ตัวอย่างที่มี label จำนวนมาก`)}</p>
    </div>
  );
}

/* ---------- Class 10: k-NN decision map ---------- */

const KNN_PTS = toyClusters(7);
const KNN_N = 28;
const CELL = 10;

export function KnnMap({ en }) {
  const [k, setK] = useState(1);
  const grid = knnMap(KNN_PTS, k, KNN_N);
  const edges = boundaryCells(grid);
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label="k">
        <span className="vis-cap" style={{ margin: 0 }}>k</span>
        {[1, 3, 7, 15].map((n) => (
          <button key={n} type="button" className="hero-chip vis-btn" aria-pressed={k === n} onClick={() => setK(n)}>{n}</button>
        ))}
      </div>
      <svg viewBox={`0 0 ${KNN_N * CELL} ${KNN_N * CELL}`} style={{ ...svgBox, maxWidth: 300, maxHeight: 300 }} role="img" aria-label={tx(en, `k-NN decision map for k = ${k}: two classes on a toy dataset, with the regions each class wins.`, `แผนที่การตัดสินของ k-NN เมื่อ k = ${k}: สอง class บนข้อมูลจำลอง พร้อมพื้นที่ที่แต่ละ class ชนะ`)}>
        {grid.flatMap((row, y) => row.map((c, x) => (
          <rect key={`${x}-${y}`} x={x * CELL} y={y * CELL} width={CELL} height={CELL} fill={c ? "var(--orange-soft)" : "var(--int144-soft)"} />
        )))}
        {KNN_PTS.map((p, i) => {
          const cx = p.x * KNN_N * CELL, cy = (1 - p.y) * KNN_N * CELL;
          return p.c ? (
            <rect key={i} x={cx - 4} y={cy - 4} width="8" height="8" fill="var(--pink-dark)" stroke="var(--card)" strokeWidth="1" />
          ) : (
            <circle key={i} cx={cx} cy={cy} r="4.5" fill="var(--int144-dark)" stroke="var(--card)" strokeWidth="1" />
          );
        })}
      </svg>
      <p className="vis-cap" aria-live="polite">
        {tx(en, `k = ${k}: the answer flips between neighbouring cells ${edges} times.`, `k = ${k}: คำตอบเปลี่ยนระหว่างช่องที่ติดกัน ${edges} ครั้ง`)}
      </p>
      <p className="vis-cap">{tx(en, "Circles and squares are the two classes. Toy data with three mislabelled points. At k = 1 the map follows every point, noise included, so it overfits. A larger k smooths the boundary, and too large a k would underfit.", "วงกลมกับสี่เหลี่ยมคือสอง class เป็นข้อมูลจำลองที่มีจุดติด label ผิดสามจุด ที่ k = 1 แผนที่ตามทุกจุดรวมทั้ง noise จึง overfit k ที่ใหญ่ขึ้นทำให้ขอบเรียบขึ้น และถ้าใหญ่เกินไปจะ underfit")}</p>
    </div>
  );
}

/* ---------- Class 10: why scale the features ---------- */

export function NormalizeDemo({ en }) {
  const [size, setSize] = useState(1500);
  const [bed, setBed] = useState(1);
  const raw = nearestHouse({ size, bed }, false);
  const scaled = nearestHouse({ size, bed }, true);
  const row = (h) => tx(en, `${h[0]} sq ft, ${h[1]} bedroom${h[1] === 1 ? "" : "s"}, $${h[2]}k`, `${h[0]} ตร.ฟุต, ${h[1]} ห้องนอน, $${h[2]}k`);
  return (
    <div className="vis">
      <label className="vis-cap" htmlFor="norm-size" style={{ margin: 0 }}>{tx(en, `Your house: ${size} sq ft`, `บ้านของคุณ: ${size} ตร.ฟุต`)}</label>
      <input id="norm-size" className="vis-range" type="range" min="500" max="2600" step="50" value={size} onChange={(e) => setSize(+e.target.value)} />
      <label className="vis-cap" htmlFor="norm-bed" style={{ margin: 0 }}>{tx(en, `Bedrooms: ${bed}`, `ห้องนอน: ${bed}`)}</label>
      <input id="norm-bed" className="vis-range" type="range" min="1" max="4" step="1" value={bed} onChange={(e) => setBed(+e.target.value)} />
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>{tx(en, "Raw numbers", "ตัวเลขดิบ")}</h4><p style={{ margin: 0 }}>{tx(en, "Nearest house:", "บ้านที่ใกล้สุด:")}</p><code style={{ display: "block" }}>{row(raw.house)}</code></div>
        <div className="vis-col" style={{ borderColor: "var(--orange-dark)", background: "var(--orange-soft)" }}><h4>{tx(en, "Scaled to 0 to 1", "ปรับสเกลเป็น 0 ถึง 1")}</h4><p style={{ margin: 0 }}>{tx(en, "Nearest house:", "บ้านที่ใกล้สุด:")}</p><code style={{ display: "block" }}>{row(scaled.house)}</code></div>
      </div>
      <p className="vis-cap" aria-live="polite">
        <b>{raw.house === scaled.house ? tx(en, "Both pick the same house here. Try 1500 sq ft and 1 bedroom.", "สองวิธีเลือกบ้านหลังเดียวกัน ลอง 1500 ตร.ฟุต กับ 1 ห้องนอน") : tx(en, "The two answers differ: the size, in the thousands, swamped the bedroom count.", "สองคำตอบต่างกัน: ขนาดที่เป็นหลักพันกลบจำนวนห้องนอน")}</b>
      </p>
      <p className="vis-cap">{tx(en, `Andrew Ng's table of ${HOUSES.length} houses. Without scaling, a difference of 466 sq ft counts for far more than two bedrooms. Min-max scaling puts every column on 0 to 1 first.`, `ตารางบ้าน ${HOUSES.length} หลังของ Andrew Ng ถ้าไม่ปรับสเกล ผลต่าง 466 ตร.ฟุตมีน้ำหนักมากกว่าห้องนอนสองห้องมาก min-max scaling ปรับทุกคอลัมน์ให้อยู่ใน 0 ถึง 1 ก่อน`)}</p>
    </div>
  );
}

/* ---------- Class 10: the curse of dimensionality ---------- */

export function CurseDims({ en }) {
  const [d, setD] = useState(2);
  const r = distanceSpread(d);
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Number of features", "จำนวน feature")}>
        <span className="vis-cap" style={{ margin: 0 }}>{tx(en, "Features", "feature")}</span>
        {[1, 2, 10, 100, 1000].map((n) => (
          <button key={n} type="button" className="hero-chip vis-btn" aria-pressed={d === n} onClick={() => setD(n)}>{n}</button>
        ))}
      </div>
      <div aria-live="polite">
        {[["Nearest point", "จุดที่ใกล้สุด", r.near, r.near / r.far], ["Farthest point", "จุดที่ไกลสุด", r.far, 1]].map(([a, b, v, f]) => (
          <div key={a} style={{ margin: "8px 0" }}>
            <div className="vis-cap" style={{ margin: "0 0 4px" }}>{tx(en, a, b)}: <b>{v.toFixed(2)}</b></div>
            <div style={{ background: "var(--paper-alt)", borderRadius: 6, height: 20, overflow: "clip" }}>
              <div className="vis-block" style={{ height: "100%", width: "100%", background: "var(--orange-dark)", transform: `scaleX(${Math.max(0.005, f)})`, transformOrigin: "left" }} />
            </div>
          </div>
        ))}
        <p className="vis-cap"><b>{tx(en, `The nearest point is ${Math.round((r.near / r.far) * 100)}% as far as the farthest.`, `จุดที่ใกล้สุดอยู่ห่าง ${Math.round((r.near / r.far) * 100)}% ของจุดที่ไกลสุด`)}</b></p>
      </div>
      <p className="vis-cap">{tx(en, "200 random points in a cube, one random query, computed here. In 1 or 2 features, some point is very close. In 1000, every point is nearly as far as every other, so asking for the nearest neighbor tells you little. Images escape this because their real number of degrees of freedom is much smaller than their pixel count.", "จุดสุ่ม 200 จุดในลูกบาศก์ กับจุดถามสุ่มหนึ่งจุด คำนวณตรงนี้ ถ้ามี 1 หรือ 2 feature จะมีจุดที่อยู่ใกล้มาก ถ้ามี 1000 ทุกจุดอยู่ไกลพอๆ กัน การถามหาเพื่อนบ้านที่ใกล้สุดจึงบอกอะไรได้น้อย รูปภาพรอดจากปัญหานี้เพราะองศาอิสระจริงมีน้อยกว่าจำนวนพิกเซลมาก")}</p>
    </div>
  );
}

/* ---------- Class 10: static pictures ---------- */

export function NeuronDemand({ en }) {
  const ins = [["price", "ราคา"], ["shipping cost", "ค่าส่ง"], ["marketing", "การตลาด"], ["material", "วัสดุ"]];
  const inY = [30, 80, 130, 180];
  const midY = [50, 105, 160];
  return (
    <div className="vis">
      <svg viewBox="0 0 440 210" style={{ ...svgBox, maxWidth: 560, maxHeight: 240 }} role="img" aria-label={tx(en, "A small neural network: price, shipping cost, marketing and material feed three middle neurons, which feed one output neuron, demand.", "neural network ขนาดเล็ก: ราคา ค่าส่ง การตลาด และวัสดุ ป้อนเข้า neuron กลางสามตัว ซึ่งป้อนต่อไปยัง neuron ผลลัพธ์ตัวเดียว คือ demand")}>
        {inY.flatMap((y1, i) => midY.map((y2, j) => <line key={`${i}${j}`} x1="120" y1={y1} x2="230" y2={y2} stroke="var(--line)" />))}
        {midY.map((y, j) => <line key={`o${j}`} x1="230" y1={y} x2="330" y2="105" stroke="var(--ink-soft)" />)}
        {ins.map(([a, b], i) => <text key={a} x="112" y={inY[i] + 4} fontSize="13" textAnchor="end">{tx(en, a, b)}</text>)}
        {midY.map((y, j) => <circle key={j} cx="230" cy={y} r="13" fill="var(--int144-dark)" />)}
        <circle cx="330" cy="105" r="15" fill="var(--orange-dark)" />
        <line x1="345" y1="105" x2="372" y2="105" stroke="var(--ink-soft)" />
        <text x="378" y="109" fontSize="13">demand</text>
      </svg>
      <p className="vis-cap">{tx(en, "Andrew Ng's demand example. Each input is a number, each circle is a neuron that combines the numbers it receives, and the last one gives the answer. The middle neurons are not named: the network works out for itself what they should respond to.", "ตัวอย่าง demand ของ Andrew Ng แต่ละ input เป็นตัวเลข แต่ละวงกลมคือ neuron ที่รวมตัวเลขที่ได้รับ และตัวสุดท้ายให้คำตอบ neuron ตรงกลางไม่ได้ตั้งชื่อไว้ เพราะเครือข่ายหาเองว่าควรตอบสนองต่ออะไร")}</p>
    </div>
  );
}

// Ng slide 14: the same kind of table with missing values and one value that looks wrong. null = unknown.
const MESSY = [[523, 1, 100], [645, 1, 0.001], [708, null, 200], [1034, 3, null], [null, 4, 350], [2545, null, 440]];

export function MessyData({ en }) {
  const cell = (v, wrong) => {
    const bad = v == null || wrong;
    return (
      <td style={bad ? { background: "var(--fail-bg)", fontWeight: 700 } : undefined}>
        {v == null ? tx(en, "unknown", "ไม่ทราบ") : v}
        {wrong ? <small style={{ display: "block", fontWeight: 400 }}>{tx(en, "looks wrong", "ดูผิดปกติ")}</small> : null}
      </td>
    );
  };
  return (
    <div className="vis">
      <div className="tbl-wrap" style={{ margin: 0 }}>
        <table>
          <thead><tr><th>{tx(en, "House (sq ft)", "บ้าน (ตร.ฟุต)")}</th><th>{tx(en, "Bedrooms", "ห้องนอน")}</th><th>{tx(en, "Price ($1000)", "ราคา ($1000)")}</th></tr></thead>
          <tbody>
            {MESSY.map(([a, b, c], i) => <tr key={i}>{cell(a)}{cell(b)}{cell(c, c === 0.001)}</tr>)}
          </tbody>
        </table>
      </div>
      <p className="vis-cap">{tx(en, "Highlighted cells are the problems: missing values, and a price of 0.001 thousand dollars that is probably a wrong label. Garbage in, garbage out.", "ช่องที่ไฮไลต์คือปัญหา: ค่าที่หายไป และราคา 0.001 พันดอลลาร์ซึ่งน่าจะเป็น label ผิด garbage in, garbage out")}</p>
    </div>
  );
}

/* ---------- Class 11: activation functions ---------- */

const ACT_LIST = [["step", "Unit step", "Unit step"], ["sigmoid", "Sigmoid", "Sigmoid"], ["tanh", "Tanh", "Tanh"], ["relu", "ReLU", "ReLU"]];
const AX = (z) => 20 + ((z + 6) / 12) * 280;
const AY = (y) => 100 - (Math.max(-1.25, Math.min(1.25, y)) / 1.25) * 80;

export function ActivationPlot({ en }) {
  const [focus, setFocus] = useState("sigmoid");
  const [z, setZ] = useState(0);
  const path = (f) => Array.from({ length: 121 }, (_, i) => { const x = -6 + i / 10; return `${i ? "L" : "M"}${AX(x).toFixed(1)} ${AY(ACT[f](x)).toFixed(1)}`; }).join(" ");
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Highlight", "เน้น")}>
        {ACT_LIST.map(([k, a, b]) => (
          <button key={k} type="button" className="hero-chip vis-btn" aria-pressed={focus === k} onClick={() => setFocus(k)}>{tx(en, a, b)}</button>
        ))}
      </div>
      <svg viewBox="0 0 320 200" style={{ ...svgBox, maxWidth: 520, maxHeight: 260 }} role="img" aria-label={tx(en, "Step, sigmoid, tanh and ReLU plotted for z from -6 to 6.", "กราฟ step, sigmoid, tanh และ ReLU สำหรับ z ตั้งแต่ -6 ถึง 6")}>
        <line x1="20" y1={AY(0)} x2="300" y2={AY(0)} stroke="var(--line)" />
        <line x1={AX(0)} y1="20" x2={AX(0)} y2="180" stroke="var(--line)" />
        <text x="304" y={AY(0) + 4} fontSize="11">z</text>
        <text x={AX(0) + 4} y="28" fontSize="11">1</text>
        <text x={AX(0) + 4} y="178" fontSize="11">-1</text>
        {ACT_LIST.map(([k]) => (
          <path key={k} d={path(k)} fill="none" stroke={k === focus ? "var(--orange-dark)" : "var(--ink-soft)"} strokeWidth={k === focus ? 3 : 1.2} opacity={k === focus ? 1 : 0.45} />
        ))}
        <line x1={AX(z)} y1="20" x2={AX(z)} y2="180" stroke="var(--orange-dark)" strokeDasharray="4 3" />
        <circle cx={AX(z)} cy={AY(ACT[focus](z))} r="6" fill="var(--card)" stroke="var(--orange-dark)" strokeWidth="2.5" />
      </svg>
      <label className="vis-cap" htmlFor="act-z" style={{ margin: 0 }}>z = {z.toFixed(1)}</label>
      <input id="act-z" className="vis-range" type="range" min="-6" max="6" step="0.1" value={z} onChange={(e) => setZ(+e.target.value)} />
      <div className="tbl-wrap" aria-live="polite" style={{ margin: 0 }}>
        <table>
          <tbody>
            <tr>{ACT_LIST.map(([k, a, b]) => <td key={k} style={k === focus ? { fontWeight: 700 } : undefined}>{tx(en, a, b)}: {ACT[k](z).toFixed(2)}</td>)}</tr>
          </tbody>
        </table>
      </div>
      <p className="vis-cap">{tx(en, "ReLU keeps growing past the top of the plot. At z = -6, tanh is about -1, the lecturer's example.", "ReLU โตต่อไปเกินขอบบนของกราฟ ที่ z = -6 ค่า tanh ประมาณ -1 ตามตัวอย่างของอาจารย์")}</p>
    </div>
  );
}

/* ---------- Class 11: one perceptron against AND, OR and XOR ---------- */

const PX = (v) => 40 + v * 120;
const PY = (v) => 160 - v * 120;

export function PerceptronPlay({ en }) {
  const [gate, setGate] = useState("AND");
  const [w, setW] = useState({ w1: 0.5, w2: 0.5, b: -0.2 });
  const ok = solves(gate, w.w1, w.w2, w.b);
  // Two points on the line w1*x1 + w2*x2 + b = 0, spanning the plot.
  let line = null;
  if (Math.abs(w.w2) > 1e-9) line = [-0.3, 1.3].map((x1) => [x1, -(w.w1 * x1 + w.b) / w.w2]);
  else if (Math.abs(w.w1) > 1e-9) line = [-0.3, 1.3].map((x2) => [-w.b / w.w1, x2]);
  const set = (k) => (e) => setW({ ...w, [k]: +e.target.value });
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Gate", "เกต")}>
        {Object.keys(GATES).map((g) => (
          <button key={g} type="button" className="hero-chip vis-btn" aria-pressed={gate === g} onClick={() => setGate(g)}>{g}</button>
        ))}
      </div>
      <div className="vis-two">
        <div>
          <svg viewBox="0 0 200 200" style={{ ...svgBox, maxWidth: 260, maxHeight: 260 }} role="img" aria-label={tx(en, `The four inputs of ${gate} and the perceptron's line.`, `input ทั้งสี่ของ ${gate} และเส้นของ perceptron`)}>
            <defs><clipPath id="pp-clip"><rect x="10" y="10" width="180" height="180" /></clipPath></defs>
            <rect x="10" y="10" width="180" height="180" fill="none" stroke="var(--line)" />
            {line && <line clipPath="url(#pp-clip)" x1={PX(line[0][0])} y1={PY(line[0][1])} x2={PX(line[1][0])} y2={PY(line[1][1])} stroke="var(--orange-dark)" strokeWidth="2.5" />}
            {GATE_ROWS.map(([a, c], i) => (
              <g key={i}>
                <circle cx={PX(a)} cy={PY(c)} r="12" fill={GATES[gate][i] ? "var(--orange-dark)" : "var(--card)"} stroke="var(--orange-dark)" strokeWidth="2.5" />
                <text x={PX(a)} y={PY(c) + 28} fontSize="11" textAnchor="middle">{a}{c}</text>
              </g>
            ))}
          </svg>
          <p className="vis-cap" style={{ textAlign: "center" }}>{tx(en, "Filled = target 1, hollow = target 0.", "ทึบ = เป้าหมาย 1 กลวง = เป้าหมาย 0")}</p>
        </div>
        <div className="vis-col">
          {[["w1", "w1"], ["w2", "w2"], ["b", "b (bias)"]].map(([k, label]) => (
            <div key={k}>
              <label className="vis-cap" htmlFor={`pp-${k}`} style={{ margin: 0 }}>{label} = {w[k].toFixed(1)}</label>
              <input id={`pp-${k}`} className="vis-range" type="range" min="-2" max="2" step="0.1" value={w[k]} onChange={set(k)} />
            </div>
          ))}
        </div>
      </div>
      <div className="tbl-wrap" aria-live="polite">
        <table>
          <thead><tr><th>x1 x2</th><th>z = w1x1 + w2x2 + b</th><th>{tx(en, "Output", "ผลลัพธ์")}</th><th>{tx(en, "Target", "เป้าหมาย")}</th><th></th></tr></thead>
          <tbody>
            {GATE_ROWS.map(([a, c], i) => {
              const out = perceptronOut(w.w1, w.w2, w.b, a, c);
              const right = out === GATES[gate][i];
              return (
                <tr key={i}>
                  <td>{a} {c}</td><td style={mono}>{(w.w1 * a + w.w2 * c + w.b).toFixed(1)}</td><td>{out}</td><td>{GATES[gate][i]}</td>
                  <td style={{ color: right ? "var(--success)" : "var(--fail)", fontWeight: 700 }}>{right ? tx(en, "right", "ถูก") : tx(en, "wrong", "ผิด")}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="vis-cap" aria-live="polite">
        <b>{ok ? tx(en, `Solved: one straight line separates ${gate}.`, `แก้ได้: เส้นตรงเส้นเดียวแบ่ง ${gate} ได้`) : gate === "XOR" ? tx(en, "XOR can never be solved here: no single straight line puts 01 and 10 on one side and 00 and 11 on the other.", "XOR แก้ไม่ได้เลย: ไม่มีเส้นตรงเส้นเดียวที่แยก 01 กับ 10 ไว้ฝั่งหนึ่ง และ 00 กับ 11 ไว้อีกฝั่ง") : tx(en, "Not yet. Move the sliders until every row is right.", "ยังไม่ได้ ลองเลื่อนแถบจนทุกแถวถูก")}</b>
      </p>
      <p className="vis-cap">{tx(en, "Output is 1 when z is above 0 (unit step). Hint for AND: w1 = 1, w2 = 1, b = -1.5.", "ผลลัพธ์เป็น 1 เมื่อ z มากกว่า 0 (unit step) ใบ้สำหรับ AND: w1 = 1, w2 = 1, b = -1.5")}</p>
    </div>
  );
}

/* ---------- Class 11: gradient descent on a toy loss ---------- */

const GX = (x) => 20 + ((x + 4) / 8) * 300;
const GY = (l) => 190 - (Math.min(l, 8.5) / 8.5) * 170;

export function GradientStepper({ en }) {
  const [start, setStart] = useState(3.5);
  const [lr, setLr] = useState(0.1);
  const [steps, setSteps] = useState(0);
  const path = descend(start, lr, steps);
  const x = path[path.length - 1];
  const moving = steps > 0 && Math.abs(x - path[path.length - 2]) > 0.01;
  const curve = Array.from({ length: 161 }, (_, i) => { const v = -4 + i / 20; return `${i ? "L" : "M"}${GX(v).toFixed(1)} ${GY(lossToy(v)).toFixed(1)}`; }).join(" ");
  const status = steps === 0
    ? tx(en, "Press Step.", "กด ก้าวต่อไป")
    : moving
      ? (x - path[path.length - 2]) * (path[path.length - 2] - path[path.length - 3]) < 0 ? tx(en, "Overshooting: the steps are too big, so it bounces across the valley and never settles.", "กระโดดเลย: ก้าวใหญ่เกินไป จึงเด้งข้ามหุบไปมาและไม่หยุด") : tx(en, "Still moving: the steps are small, so it is slow.", "ยังเคลื่อนอยู่: ก้าวเล็ก จึงช้า")
      : x < 0 ? tx(en, "Settled in the global minimum, the lowest valley.", "หยุดที่ global minimum หุบที่ต่ำที่สุด") : tx(en, "Settled in a local minimum: a valley, but not the lowest one.", "หยุดที่ local minimum: เป็นหุบ แต่ไม่ใช่หุบที่ต่ำที่สุด");
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Start", "จุดเริ่ม")}>
        <span className="vis-cap" style={{ margin: 0 }}>{tx(en, "Start", "จุดเริ่ม")}</span>
        <button type="button" className="hero-chip vis-btn" aria-pressed={start < 0} onClick={() => { setStart(-3.5); setSteps(0); }}>{tx(en, "Left", "ซ้าย")}</button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={start > 0} onClick={() => { setStart(3.5); setSteps(0); }}>{tx(en, "Right", "ขวา")}</button>
        <button type="button" className="hero-chip vis-btn" onClick={() => setSteps(steps + 10)}>{tx(en, "Step x10", "ก้าวต่อไป x10")}</button>
        <button type="button" className="hero-chip vis-btn" disabled={steps === 0} onClick={() => setSteps(0)}>{tx(en, "Reset", "เริ่มใหม่")}</button>
      </div>
      <label className="vis-cap" htmlFor="gd-lr" style={{ margin: 0 }}>{tx(en, `Learning rate: ${lr.toFixed(2)}`, `learning rate: ${lr.toFixed(2)}`)}</label>
      <input id="gd-lr" className="vis-range" type="range" min="0.02" max="1" step="0.02" value={lr} onChange={(e) => { setLr(+e.target.value); setSteps(0); }} />
      <svg viewBox="0 0 340 200" style={{ ...svgBox, maxWidth: 560, maxHeight: 280 }} role="img" aria-label={tx(en, "A loss curve with two valleys and the path of gradient descent.", "เส้น loss ที่มีสองหุบ และเส้นทางของ gradient descent")}>
        <path d={curve} fill="none" stroke="var(--ink-soft)" strokeWidth="2" />
        <text x={GX(-2.4)} y={GY(lossToy(-2.4)) - 12} fontSize="10" textAnchor="middle">global</text>
        <text x={GX(2.1)} y={GY(lossToy(2.1)) - 12} fontSize="10" textAnchor="middle">local</text>
        {path.map((p, i) => <circle key={i} cx={GX(p)} cy={GY(lossToy(p))} r={i === path.length - 1 ? 7 : 3} fill={i === path.length - 1 ? "var(--orange-dark)" : "var(--orange-light)"} />)}
      </svg>
      <p className="vis-cap" aria-live="polite">
        {tx(en, `Steps: ${steps}. Loss: ${lossToy(x).toFixed(2)}.`, `จำนวนก้าว: ${steps} loss: ${lossToy(x).toFixed(2)}`)} <b>{status}</b>
      </p>
      <p className="vis-cap">{tx(en, "Toy loss curve. Try the right start at 0.1 (local minimum), the left start (global), a tiny rate like 0.02 (slow), and 0.9 (big jumps, which can even leap into another valley).", "เส้น loss จำลอง ลองเริ่มขวาที่ 0.1 (local minimum) เริ่มซ้าย (global) อัตราเล็กมากอย่าง 0.02 (ช้า) และ 0.9 (กระโดดไกล อาจข้ามไปอีกหุบได้)")}</p>
    </div>
  );
}

/* ---------- Class 11: reading training curves ---------- */

export const CURVES = {
  good: { en: "Validation a little above training", th: "validation สูงกว่า training เล็กน้อย", val: (e, t) => t + 0.08, verdict: ["Usually fine: the model generalizes.", "ปกติดี: โมเดล generalize ได้"] },
  over: { en: "Validation far above training", th: "validation สูงกว่า training มาก", val: (e, t) => t + 0.05 + Math.max(0, e - 8) * 0.035, verdict: ["Overfitting: it memorizes the training data. Use more data, a smaller model, or stop earlier.", "overfit: จำข้อมูลฝึก ใช้ข้อมูลมากขึ้น โมเดลเล็กลง หรือหยุดเร็วขึ้น"] },
  under: { en: "Validation about equal to training, both high", th: "validation ใกล้เคียง training และสูงทั้งคู่", val: (e, t) => t + 0.01, verdict: ["Underfitting: the model is too simple or has not learned yet.", "underfit: โมเดลง่ายเกินไปหรือยังเรียนไม่พอ"] },
  wrong: { en: "Validation below training", th: "validation ต่ำกว่า training", val: (e, t) => t - 0.18, verdict: ["Something is very wrong: check for leaked or mixed-up data splits.", "มีอะไรผิดปกติมาก: ตรวจว่าข้อมูลรั่วหรือแบ่งชุดสลับกันหรือไม่"] },
};
export const train = (k, e) => (k === "under" ? 0.95 - 0.12 * (1 - Math.exp(-e / 8)) : 0.15 + 1.0 * Math.exp(-e / 6));
const CX = (e) => 30 + (e / 30) * 290;
const CY = (l) => 170 - (Math.max(0, Math.min(1.3, l)) / 1.3) * 150;

export function TrainingCurves({ en }) {
  const [k, setK] = useState("good");
  const c = CURVES[k];
  const line = (f) => Array.from({ length: 31 }, (_, e) => `${e ? "L" : "M"}${CX(e).toFixed(1)} ${CY(f(e)).toFixed(1)}`).join(" ");
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Case", "กรณี")}>
        {Object.entries(CURVES).map(([key, v]) => (
          <button key={key} type="button" className="hero-chip vis-btn" aria-pressed={k === key} onClick={() => setK(key)}>{tx(en, v.en, v.th)}</button>
        ))}
      </div>
      <svg viewBox="0 0 340 200" style={{ ...svgBox, maxWidth: 560, maxHeight: 260 }} role="img" aria-label={tx(en, `Training and validation loss over 30 epochs: ${c.en}.`, `training loss และ validation loss ตลอด 30 epoch: ${c.th}`)}>
        <line x1="30" y1="170" x2="320" y2="170" stroke="var(--line)" />
        <line x1="30" y1="20" x2="30" y2="170" stroke="var(--line)" />
        <text x="175" y="192" fontSize="11" textAnchor="middle">epoch</text>
        <text x="8" y="95" fontSize="11" textAnchor="middle" transform="rotate(-90 8 95)">loss</text>
        <path d={line((e) => train(k, e))} fill="none" stroke="var(--int144-dark)" strokeWidth="2.5" />
        <path d={line((e) => c.val(e, train(k, e)))} fill="none" stroke="var(--orange-dark)" strokeWidth="2.5" strokeDasharray="6 4" />
      </svg>
      <p className="vis-cap" style={{ marginTop: 0 }}>{tx(en, "Solid = training loss, dashed = validation loss. Lower is better. Toy curves.", "เส้นทึบ = training loss เส้นประ = validation loss ยิ่งต่ำยิ่งดี เป็นเส้นจำลอง")}</p>
      <p className="vis-cap" aria-live="polite"><b>{tx(en, c.verdict[0], c.verdict[1])}</b></p>
    </div>
  );
}

/* ---------- Class 11: an MLP for the iris flowers ---------- */

export function MlpDiagram({ en }) {
  const ins = [["sepal length", "ความยาวกลีบเลี้ยง"], ["sepal width", "ความกว้างกลีบเลี้ยง"], ["petal length", "ความยาวกลีบดอก"], ["petal width", "ความกว้างกลีบดอก"]];
  const outs = [["setosa", "0.6"], ["versicolor", "0.1"], ["virginica", "0.2"]];
  const iy = [40, 85, 130, 175], hy = [80, 135], oy = [55, 107, 160];
  return (
    <div className="vis">
      <svg viewBox="0 0 470 215" style={{ ...svgBox, maxWidth: 620, maxHeight: 260 }} role="img" aria-label={tx(en, "An MLP for iris: 4 inputs, 2 hidden nodes, 3 outputs. The outputs 0.6, 0.1 and 0.2 mean setosa.", "MLP สำหรับ iris: input 4 ตัว hidden 2 ตัว output 3 ตัว ผลลัพธ์ 0.6, 0.1 และ 0.2 หมายถึง setosa")}>
        {iy.flatMap((a, i) => hy.map((b, j) => <line key={`a${i}${j}`} x1="150" y1={a} x2="240" y2={b} stroke="var(--line)" />))}
        {hy.flatMap((a, i) => oy.map((b, j) => <line key={`b${i}${j}`} x1="240" y1={a} x2="330" y2={b} stroke="var(--line)" />))}
        {ins.map(([a, b], i) => (
          <g key={a}><text x="138" y={iy[i] + 4} fontSize="12" textAnchor="end">{tx(en, a, b)}</text><circle cx="150" cy={iy[i]} r="9" fill="var(--card)" stroke="var(--ink-soft)" strokeWidth="1.5" /></g>
        ))}
        {hy.map((y, i) => <circle key={i} cx="240" cy={y} r="11" fill="var(--int144-dark)" />)}
        {outs.map(([name, v], i) => (
          <g key={name}>
            <circle cx="330" cy={oy[i]} r="11" fill={i === 0 ? "var(--orange-dark)" : "var(--card)"} stroke="var(--orange-dark)" strokeWidth="2" />
            <text x="348" y={oy[i] + 4} fontSize="12" fontWeight={i === 0 ? 700 : 400}>{name} {v}</text>
          </g>
        ))}
        <text x="150" y="208" fontSize="11" textAnchor="middle">{tx(en, "input", "input")}</text>
        <text x="240" y="208" fontSize="11" textAnchor="middle">{tx(en, "hidden", "hidden")}</text>
        <text x="330" y="208" fontSize="11" textAnchor="middle">{tx(en, "output", "output")}</text>
      </svg>
      <p className="vis-cap">{tx(en, "The lecturer's 4-2-3 network for 150 iris flowers. The strongest output wins: 0.6 means setosa. Outputs near 0.33 each mean the network is unsure.", "เครือข่าย 4-2-3 ของอาจารย์สำหรับดอก iris 150 ดอก output ที่แรงที่สุดชนะ: 0.6 หมายถึง setosa ถ้าทุก output ใกล้ 0.33 แปลว่าเครือข่ายไม่แน่ใจ")}</p>
    </div>
  );
}

/* ---------- Class 12: the Uber crash, second by second ---------- */

export function UberTimeline({ en }) {
  const [t, setT] = useState(6);
  const seen = uberAt(t);
  const UX = (s) => 20 + ((6 - s) / 6) * 300;
  return (
    <div className="vis">
      <label className="vis-cap" htmlFor="uber-t" style={{ margin: 0 }}>{tx(en, `Seconds before impact: ${t.toFixed(1)}`, `วินาทีก่อนชน: ${t.toFixed(1)}`)}</label>
      <input id="uber-t" className="vis-range" type="range" min="0" max="6" step="0.1" value={6 - t} onChange={(e) => setT(Math.round((6 - +e.target.value) * 10) / 10)} aria-valuetext={tx(en, `${t.toFixed(1)} seconds before impact`, `${t.toFixed(1)} วินาทีก่อนชน`)} />
      <svg viewBox="0 0 340 50" style={{ ...svgBox, maxWidth: 560, maxHeight: 90 }} role="img" aria-label={tx(en, "A timeline from 6 seconds before impact to impact, with the events marked.", "เส้นเวลาจาก 6 วินาทีก่อนชนจนถึงตอนชน พร้อมจุดของแต่ละเหตุการณ์")}>
        <line x1="20" y1="22" x2="320" y2="22" stroke="var(--line)" strokeWidth="3" />
        <line x1="20" y1="22" x2={UX(t)} y2="22" stroke="var(--orange-dark)" strokeWidth="3" />
        {UBER_EVENTS.map((e) => <circle key={e.t} cx={UX(e.t)} cy="22" r="6" fill={e.t >= t ? "var(--orange-dark)" : "var(--card)"} stroke="var(--orange-dark)" strokeWidth="1.5" />)}
        <text x="20" y="44" fontSize="10" textAnchor="middle">6 s</text>
        <text x="320" y="44" fontSize="10" textAnchor="middle">{tx(en, "impact", "ชน")}</text>
      </svg>
      <ol aria-live="polite" style={{ margin: 0 }}>
        {seen.map((e) => <li key={e.t}><b style={mono}>{e.t} s</b> {tx(en, e.en, e.th)}</li>)}
      </ol>
      {!seen.length && <p className="vis-cap">{tx(en, "Drag the slider to run the clock.", "ลากแถบเพื่อเดินเวลา")}</p>}
      <p className="vis-cap">{tx(en, "Tempe, Arizona, March 2018. Times from the NTSB investigation.", "เมือง Tempe รัฐ Arizona มีนาคม 2018 เวลาจากการสอบสวนของ NTSB")}</p>
    </div>
  );
}

/* ---------- Class 12: the eight bias types ---------- */

export function BiasExplorer({ en }) {
  const [i, setI] = useState(0);
  const b = BIAS_TYPES[i];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Bias type", "ประเภท bias")}>
        {BIAS_TYPES.map((x, j) => (
          <button key={x.name} type="button" className="hero-chip vis-btn" aria-pressed={i === j} onClick={() => setI(j)}>{x.name.replace(" bias", "")}</button>
        ))}
      </div>
      <div aria-live="polite">
        <p style={{ margin: "8px 0" }}><b>{txr(en, b.name, b.name)}</b></p>
        <p style={{ margin: "8px 0" }}>{tx(en, b.ex[0], b.ex[1])}</p>
        <p className="vis-cap" style={{ margin: 0 }}>{tx(en, "Fix it with: ", "แก้ด้วย: ")}<b>{tx(en, MITIGATION[b.fix][0], MITIGATION[b.fix][1])}</b></p>
      </div>
    </div>
  );
}

/* ---------- Class 12: which principles a case touches ---------- */

const P_TH = { fairness: "ความเป็นธรรม", transparency: "ความโปร่งใส", accountability: "ความรับผิดชอบ", privacy: "ความเป็นส่วนตัว", safety: "ความปลอดภัย" };
const ART = { A: "Accountability", R: "Responsibility", T: "Transparency" };

export function CaseLens({ en }) {
  const [id, setId] = useState(CASES[0].id);
  const c = CASES.find((x) => x.id === id);
  const cell = (on) => ({ padding: "10px", borderRadius: "8px", textAlign: "center", border: "1.5px solid var(--orange-dark)", background: on ? "var(--orange-dark)" : "var(--card)", color: on ? "var(--card)" : "var(--ink-soft)", fontWeight: on ? 700 : 400 });
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Case", "กรณี")}>
        {CASES.map((x) => (
          <button key={x.id} type="button" className="hero-chip vis-btn" aria-pressed={id === x.id} onClick={() => setId(x.id)}>{tx(en, x.name[0], x.name[1])}</button>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: "8px", margin: "12px 0" }}>
        {PRINCIPLES.map((p) => <div key={p} style={cell(c.p.includes(p))}>{tx(en, p[0].toUpperCase() + p.slice(1), P_TH[p])}</div>)}
      </div>
      <div aria-live="polite">
        <p style={{ margin: "8px 0" }}>{tx(en, c.why[0], c.why[1])}</p>
        <p className="vis-cap" style={{ margin: 0 }}>ART: <b>{[...c.art].map((l) => ART[l]).join(", ")}</b></p>
      </div>
    </div>
  );
}

/* ---------- Class 13: drill down from years to hours ---------- */

const GRAIN = { year: ["By year", "รายปี", "Crashes fell from 2006 to 2010."], month: ["By month", "รายเดือน", "A summer peak, every year: more people drive on holiday."], hour: ["By hour", "รายชั่วโมง", "A small bump at the morning commute, and the peak in the evening after work."] };
const GRAIN_TH = { year: "อุบัติเหตุลดลงจากปี 2006 ถึง 2010", month: "ยอดสูงช่วงฤดูร้อนทุกปี เพราะคนขับรถเที่ยวมากขึ้น", hour: "มีเนินเล็กๆ ช่วงเดินทางไปทำงานตอนเช้า และสูงสุดช่วงเย็นหลังเลิกงาน" };

export function GranularityDrill({ en }) {
  const [g, setG] = useState("year");
  const { labels, v } = CRASH[g];
  const max = Math.max(...v), w = 300 / v.length;
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Level of detail", "ระดับความละเอียด")}>
        {Object.entries(GRAIN).map(([k, [a, b]]) => <button key={k} type="button" className="hero-chip vis-btn" aria-pressed={g === k} onClick={() => setG(k)}>{tx(en, a, b)}</button>)}
      </div>
      <svg viewBox="0 0 340 170" style={{ ...svgBox, maxWidth: 560, maxHeight: 260 }} role="img" aria-label={tx(en, `Fatal crashes ${GRAIN[g][0].toLowerCase()}.`, `อุบัติเหตุร้ายแรง${GRAIN[g][1]}`)}>
        <line x1="25" y1="145" x2="330" y2="145" stroke="var(--line)" />
        {v.map((x, i) => <rect key={i} x={28 + i * w} y={145 - (x / max) * 125} width={w - 2} height={(x / max) * 125} fill={x === max ? "var(--orange-dark)" : "var(--int144-dark)"} />)}
        {labels.map((l, i) => l && <text key={i} x={28 + i * w + (w - 2) / 2} y="160" fontSize="9" textAnchor="middle">{l}</text>)}
      </svg>
      <p className="vis-cap" aria-live="polite"><b>{en ? GRAIN[g][2] : GRAIN_TH[g]}</b></p>
      <p className="vis-cap">{tx(en, "Toy shapes that follow the slides. The real count: 363,839 fatal crashes in the US from 2001 to 2010 (NHTSA).", "รูปร่างจำลองตามสไลด์ ตัวเลขจริง: อุบัติเหตุร้ายแรง 363,839 ครั้งในสหรัฐ ปี 2001 ถึง 2010 (NHTSA)")}</p>
    </div>
  );
}

/* ---------- Class 13: the same four values, five visual cues ---------- */

export function CueRanking({ en }) {
  const total = CUE_VALUES.reduce((a, b) => a + b, 0), max = Math.max(...CUE_VALUES);
  const names = { position: ["Position", "ตำแหน่ง"], length: ["Length", "ความยาว"], angle: ["Angle", "มุม"], area: ["Area", "พื้นที่"], shade: ["Shade", "เฉดสี"] };
  let a0 = -Math.PI / 2;
  const slices = CUE_VALUES.map((x, i) => { const a1 = a0 + (x / total) * 2 * Math.PI; const d = `M30 30 L${30 + 26 * Math.cos(a0)} ${30 + 26 * Math.sin(a0)} A26 26 0 ${a1 - a0 > Math.PI ? 1 : 0} 1 ${30 + 26 * Math.cos(a1)} ${30 + 26 * Math.sin(a1)} Z`; a0 = a1; return <path key={i} d={d} fill={["var(--orange-dark)", "var(--int144-dark)", "var(--ink-soft)", "var(--line)"][i]} stroke="var(--card)" />; });
  const draw = {
    position: CUE_VALUES.map((x, i) => <circle key={i} cx={8 + i * 15} cy={56 - (x / max) * 48} r="4" fill="var(--int144-dark)" />),
    length: CUE_VALUES.map((x, i) => <rect key={i} x={3 + i * 15} y={58 - (x / max) * 50} width="11" height={(x / max) * 50} fill="var(--int144-dark)" />),
    angle: slices,
    area: CUE_VALUES.map((x, i) => <circle key={i} cx={[16, 44, 16, 44][i]} cy={[16, 16, 44, 44][i]} r={13 * Math.sqrt(x / max)} fill="var(--int144-dark)" />),
    shade: CUE_VALUES.map((x, i) => <rect key={i} x={3 + i * 15} y="18" width="13" height="24" fill="var(--int144-dark)" opacity={x / max} />),
  };
  return (
    <div className="vis">
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(100px, 1fr))", gap: "12px" }}>
        {CUE_RANK.map((k, i) => (
          <figure key={k} style={{ margin: 0, textAlign: "center" }}>
            <svg viewBox="0 0 60 60" style={{ ...svgBox, maxWidth: 110, maxHeight: 110 }} role="img" aria-label={tx(en, `The values 40, 30, 20 and 10 shown by ${k}.`, `ค่า 40, 30, 20 และ 10 แสดงด้วย${names[k][1]}`)}>{draw[k]}</svg>
            <figcaption className="vis-cap" style={{ margin: "4px 0 0" }}><b>{i + 1}.</b> {tx(en, names[k][0], names[k][1])}</figcaption>
          </figure>
        ))}
      </div>
      <p className="vis-cap">{tx(en, "Every picture holds the same values: 40, 30, 20 and 10. Try to read how much bigger the first is than the last. Position and length are easy, the shade is guesswork. Ranked from most to least accurate, slide 28.", "ทุกภาพมีค่าเดียวกัน: 40, 30, 20 และ 10 ลองอ่านว่าตัวแรกใหญ่กว่าตัวสุดท้ายกี่เท่า ตำแหน่งและความยาวอ่านง่าย เฉดสีต้องเดา เรียงจากแม่นที่สุดไปน้อยที่สุด สไลด์ 28")}</p>
    </div>
  );
}

/* ---------- Class 13: a truncated axis ---------- */

export function TruncatedAxis({ en }) {
  const [base, setBase] = useState(0);
  const bars = [["A", 40], ["B", 36], ["C", 38]];
  const Y = (v) => 140 - ((v - base) / (42 - base)) * 120;
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Axis start", "จุดเริ่มแกน")}>
        <button type="button" className="hero-chip vis-btn" aria-pressed={base === 0} onClick={() => setBase(0)}>{tx(en, "Axis starts at 0", "แกนเริ่มที่ 0")}</button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={base === 34} onClick={() => setBase(34)}>{tx(en, "Axis starts at 34", "แกนเริ่มที่ 34")}</button>
      </div>
      <svg viewBox="0 0 240 160" style={{ ...svgBox, maxWidth: 400, maxHeight: 240 }} role="img" aria-label={tx(en, `Three bars of 40, 36 and 38 on an axis starting at ${base}.`, `แท่งสามแท่ง 40, 36 และ 38 บนแกนที่เริ่มที่ ${base}`)}>
        <line x1="40" y1="20" x2="40" y2="140" stroke="var(--line)" />
        <line x1="40" y1="140" x2="230" y2="140" stroke="var(--line)" />
        {[base, 42].map((t) => <text key={t} x="34" y={Y(t) + 4} fontSize="10" textAnchor="end">{t}</text>)}
        {bars.map(([n, v], i) => (
          <g key={n}>
            <rect x={60 + i * 55} y={Y(v)} width="38" height={140 - Y(v)} fill={i === 1 ? "var(--orange-dark)" : "var(--int144-dark)"} />
            <text x={79 + i * 55} y={Y(v) - 5} fontSize="10" textAnchor="middle">{v}</text>
            <text x={79 + i * 55} y="154" fontSize="10" textAnchor="middle">{n}</text>
          </g>
        ))}
      </svg>
      <p className="vis-cap" aria-live="polite">{tx(en, `A is really ${barRatio(40, 36, 0).toFixed(2)} times B. On this axis it looks ${barRatio(40, 36, base).toFixed(2)} times as tall.`, `จริงๆ A เป็น ${barRatio(40, 36, 0).toFixed(2)} เท่าของ B บนแกนนี้มันดูสูงเป็น ${barRatio(40, 36, base).toFixed(2)} เท่า`)} <b>{base ? tx(en, "The gap is exaggerated.", "ความต่างถูกขยายเกินจริง") : tx(en, "Honest.", "ซื่อตรง")}</b></p>
    </div>
  );
}

/* ---------- Class 13: Pareto chart ---------- */

export function ParetoBuilder({ en }) {
  const [cut, setCut] = useState(80);
  const rows = paretoRows(DEFECTS), max = rows[0].n, w = 270 / rows.length;
  const few = rows.slice(0, rows.findIndex((r) => r.cum * 100 >= cut) + 1);
  const PY = (c) => 150 - c * 130;
  return (
    <div className="vis">
      <label className="vis-cap" htmlFor="pareto-cut" style={{ margin: 0 }}>{tx(en, `Cut-off: ${cut}%`, `เส้นตัด: ${cut}%`)}</label>
      <input id="pareto-cut" className="vis-range" type="range" min="50" max="100" step="5" value={cut} onChange={(e) => setCut(+e.target.value)} />
      <svg viewBox="0 0 340 185" style={{ ...svgBox, maxWidth: 560, maxHeight: 280 }} role="img" aria-label={tx(en, "Defect counts sorted from largest to smallest, with a cumulative percentage line.", "จำนวนข้อบกพร่องเรียงจากมากไปน้อย พร้อมเส้นเปอร์เซ็นต์สะสม")}>
        <line x1="30" y1="150" x2="305" y2="150" stroke="var(--line)" />
        <line x1="305" y1="20" x2="305" y2="150" stroke="var(--line)" />
        {[0, 0.5, 1].map((c) => <text key={c} x="309" y={PY(c) + 4} fontSize="9">{c * 100}%</text>)}
        <line x1="30" y1={PY(cut / 100)} x2="305" y2={PY(cut / 100)} stroke="var(--orange-dark)" strokeDasharray="4 3" />
        {rows.map((r, i) => (
          <g key={r.name}>
            <rect x={33 + i * w} y={150 - (r.n / max) * 125} width={w - 6} height={(r.n / max) * 125} fill={few.includes(r) ? "var(--orange-dark)" : "var(--line)"} />
            <text x={33 + i * w + (w - 6) / 2} y="163" fontSize="8" textAnchor="middle">{r.name.split(" ")[0]}</text>
          </g>
        ))}
        <path d={rows.map((r, i) => `${i ? "L" : "M"}${33 + i * w + (w - 6) / 2} ${PY(r.cum)}`).join(" ")} fill="none" stroke="var(--int144-dark)" strokeWidth="2" />
        {rows.map((r, i) => <circle key={r.name} cx={33 + i * w + (w - 6) / 2} cy={PY(r.cum)} r="3" fill="var(--int144-dark)" />)}
      </svg>
      <p className="vis-cap" aria-live="polite">{tx(en, `${few.length} of ${rows.length} causes (${few.map((r) => r.name).join(", ")}) make up ${Math.round(few.at(-1).cum * 100)}% of the defects.`, `สาเหตุ ${few.length} จาก ${rows.length} อย่าง (${few.map((r) => r.name).join(", ")}) คิดเป็น ${Math.round(few.at(-1).cum * 100)}% ของข้อบกพร่อง`)}</p>
      <p className="vis-cap">{tx(en, "Toy casting defects. Left: counts. Right: cumulative share.", "ข้อบกพร่องงานหล่อจำลอง ซ้าย: จำนวน ขวา: สัดส่วนสะสม")}</p>
    </div>
  );
}

/* ---------- Class 13: a Sankey diagram, static ---------- */

export function SankeyDiagram({ en }) {
  // Toy budget of 100: band widths are proportional to the amount.
  const outs = [["Marketing", "การตลาด", 30, 40], ["Operations", "การดำเนินงาน", 50, 95], ["R&D", "R&D", 20, 150]];
  let y0 = 50;
  return (
    <div className="vis">
      <svg viewBox="0 0 340 190" style={{ ...svgBox, maxWidth: 560, maxHeight: 260 }} role="img" aria-label={tx(en, "A Sankey diagram: a budget of 100 flows into marketing 30, operations 50 and R&D 20.", "Sankey diagram: งบ 100 ไหลไปการตลาด 30 การดำเนินงาน 50 และ R&D 20")}>
        <rect x="40" y="50" width="14" height="100" fill="var(--ink-soft)" />
        <text x="34" y="104" fontSize="11" textAnchor="end">{tx(en, "Budget", "งบ")} 100</text>
        {outs.map(([a, b, v, ty], i) => {
          const s0 = y0; y0 += v;
          const c = ["var(--orange-dark)", "var(--int144-dark)", "var(--ink-soft)"][i];
          return (
            <g key={a}>
              <path d={`M54 ${s0} C170 ${s0} 170 ${ty} 270 ${ty} L270 ${ty + v} C170 ${ty + v} 170 ${s0 + v} 54 ${s0 + v} Z`} fill={c} opacity="0.45" />
              <rect x="270" y={ty} width="12" height={v} fill={c} />
              <text x="288" y={ty + v / 2 + 4} fontSize="11">{tx(en, a, b)} {v}</text>
            </g>
          );
        })}
      </svg>
      <p className="vis-cap">{tx(en, "The lecturer's budget example with toy numbers. Each band is as wide as the amount it carries.", "ตัวอย่างงบประมาณของอาจารย์ ตัวเลขจำลอง แต่ละแถบกว้างเท่าปริมาณที่มันพาไป")}</p>
    </div>
  );
}

/* ---------- Class 13: linear vs log scale, static ---------- */

export function LogScale({ en }) {
  const pts = [1, 5, 10, 50, 100, 500, 1000];
  const lin = (v) => 20 + (v / 1000) * 280, log = (v) => 20 + (Math.log10(v) / 3) * 280;
  const axis = (y, f, ticks, label) => (
    <g>
      <text x="20" y={y - 14} fontSize="10">{label}</text>
      <line x1="20" y1={y} x2="300" y2={y} stroke="var(--line)" />
      {ticks.map((t) => <text key={t} x={f(t)} y={y + 16} fontSize="9" textAnchor="middle">{t}</text>)}
      {pts.map((p) => <circle key={p} cx={f(p)} cy={y} r="4" fill="var(--orange-dark)" opacity="0.7" />)}
    </g>
  );
  return (
    <div className="vis">
      <svg viewBox="0 0 320 130" style={{ ...svgBox, maxWidth: 540, maxHeight: 200 }} role="img" aria-label={tx(en, "The values 1, 5, 10, 50, 100, 500 and 1000 on a linear axis, where most bunch up at the left, and on a log axis, where they spread out.", "ค่า 1, 5, 10, 50, 100, 500 และ 1000 บนแกนเชิงเส้นที่ส่วนใหญ่กองอยู่ซ้าย และบนแกน log ที่กระจายออก")}>
        {axis(35, lin, [0, 500, 1000], tx(en, "Linear", "เชิงเส้น"))}
        {axis(100, log, [1, 10, 100, 1000], "Log")}
      </svg>
      <p className="vis-cap">{tx(en, "The same seven values. On a log scale each step multiplies by 10, so a wide range fits and the small values become readable.", "ค่าเจ็ดตัวเดียวกัน บนสเกล log แต่ละขั้นคูณ 10 ช่วงกว้างจึงใส่ได้ และค่าเล็กๆ อ่านออก")}</p>
    </div>
  );
}
