import React from "react";
import { ACT, lossToy, descend } from "./int182Math";
import { CURVES, train } from "./INT182Visuals";

// Small static diagrams for the printed cheat sheet. 1 viewBox unit is about 0.24 mm in print,
// so font size 8 prints near 5.5pt. Colours come from the section's --g (band) and --gl (tint).

const tx = (en, a, b) => (en ? a : b);
const ink = "var(--ink)", soft = "var(--ink-soft)", g = "var(--g)", gl = "var(--gl)";
const T = ({ x, y, children, a = "middle", s = 8, w }) => <text x={x} y={y} fontSize={s} textAnchor={a} fontWeight={w} fill={ink}>{children}</text>;
const path = (pts) => pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`).join(" ");
const Fig = ({ w, h, label, cap, children }) => (
  <figure>
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label}>{children}</svg>
    {cap && <figcaption>{cap}</figcaption>}
  </figure>
);
const Row = ({ children }) => <div className="cheat-mini">{children}</div>;

/* Classes 6 and 7 */

export function MetricsMinis({ en }) {
  const cell = (x, y, label, on) => (
    <g key={label}><rect x={x} y={y} width="62" height="30" fill={on ? gl : "var(--card)"} stroke={soft} strokeWidth="0.6" /><T x={x + 31} y={y + 19} s={10} w={700}>{label}</T></g>
  );
  return (
    <Row>
      <Fig w={196} h={100} label={tx(en, "Confusion matrix: rows are actual, columns are predicted. Recall reads across the actual Yes row, precision down the predicted Yes column.", "confusion matrix: แถวคือค่าจริง คอลัมน์คือค่าทำนาย recall อ่านตามแถว Yes จริง precision อ่านตามคอลัมน์ ทำนาย Yes")}
        cap={tx(en, "Solid box: recall = TP / actual Yes row. Dashed box: precision = TP / predicted Yes column.", "กรอบทึบ: recall = TP / แถว Yes จริง กรอบประ: precision = TP / คอลัมน์ ทำนาย Yes")}>
        <T x={92} y={12}>{tx(en, "Pred Yes", "ทาย Yes")}</T><T x={154} y={12}>{tx(en, "Pred No", "ทาย No")}</T>
        <T x={56} y={35} a="end">{tx(en, "Actual Yes", "จริง Yes")}</T><T x={56} y={65} a="end">{tx(en, "Actual No", "จริง No")}</T>
        {cell(61, 16, "TP", true)}{cell(123, 16, "FN")}{cell(61, 46, "FP")}{cell(123, 46, "TN", true)}
        <rect x="58" y="13" width="130" height="36" fill="none" stroke={g} strokeWidth="2" />
        <rect x="64" y="19" width="56" height="54" fill="none" stroke={g} strokeWidth="1.6" strokeDasharray="4 2.5" />
      </Fig>
      <Fig w={196} h={100} label={tx(en, "ROC curve sketch: the diagonal is a coin flip at AUC 0.5, a good model bows toward the top-left corner, which is perfect.", "ภาพร่าง ROC: เส้นทแยงคือโยนเหรียญ AUC 0.5 โมเดลที่ดีโค้งไปทางมุมซ้ายบน ซึ่งคือสมบูรณ์แบบ")}
        cap={tx(en, "ROC: closer to the top-left, higher AUC.", "ROC: ยิ่งใกล้มุมซ้ายบน AUC ยิ่งสูง")}>
        <line x1="34" y1="84" x2="184" y2="84" stroke={soft} /><line x1="34" y1="84" x2="34" y2="8" stroke={soft} />
        <T x={109} y={97}>FPR</T><T x={22} y={50} s={8}>TPR</T>
        <line x1="34" y1="84" x2="184" y2="8" stroke={soft} strokeDasharray="4 3" />
        <T x={128} y={58} a="start">AUC 0.5</T>
        <path d="M34 84 C 44 24 90 12 184 8" fill="none" stroke={g} strokeWidth="2" />
        <T x={86} y={32} a="start">{tx(en, "good", "ดี")}</T>
        <circle cx="34" cy="8" r="3.5" fill={g} /><T x={40} y={14} a="start">{tx(en, "perfect, AUC 1", "สมบูรณ์ AUC 1")}</T>
      </Fig>
    </Row>
  );
}

const DOTS = [[10, 55], [24, 40], [38, 30], [52, 24], [66, 22], [80, 28], [94, 36], [108, 46], [122, 56]];
export function FitTrio({ en }) {
  const dots = DOTS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="2.6" fill={soft} />);
  const wiggle = path(DOTS.flatMap(([x, y], i) => (i < DOTS.length - 1 ? [[x, y], [(x + DOTS[i + 1][0]) / 2, (y + DOTS[i + 1][1]) / 2 + (i % 2 ? 9 : -9)]] : [[x, y]])));
  const panes = [
    [tx(en, "Underfit: too simple", "underfit: ง่ายเกิน"), <path key="u" d="M4 30 L128 46" fill="none" stroke={g} strokeWidth="2" />],
    [tx(en, "Good fit", "พอดี"), <path key="f" d="M6 60 Q 66 -12 126 60" fill="none" stroke={g} strokeWidth="2" />],
    [tx(en, "Overfit: follows the noise", "overfit: ตาม noise"), <path key="o" d={wiggle} fill="none" stroke={g} strokeWidth="1.6" />],
  ];
  return (
    <Row>
      {panes.map(([cap, line]) => <Fig key={cap} w={132} h={66} label={cap} cap={cap}>{dots}{line}</Fig>)}
    </Row>
  );
}

/* Classes 8 and 9 */

const TREE = [[98, 12], [50, 42], [146, 42], [26, 74], [74, 74], [122, 74], [170, 74]];
export function BfsDfs({ en }) {
  const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
  const tree = (order) => (
    <>
      {edges.map(([a, b]) => <line key={`${a}${b}`} x1={TREE[a][0]} y1={TREE[a][1]} x2={TREE[b][0]} y2={TREE[b][1]} stroke={soft} />)}
      {TREE.map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r="9" fill={gl} stroke={g} strokeWidth="1.2" /><T x={x} y={y + 3.5} s={10} w={700}>{order[i]}</T></g>)}
    </>
  );
  return (
    <Row>
      <Fig w={196} h={86} label={tx(en, "BFS visits the tree level by level.", "BFS เยี่ยมต้นไม้ทีละระดับ")} cap={tx(en, "BFS: level by level (queue)", "BFS: ทีละระดับ (queue)")}>{tree([1, 2, 3, 4, 5, 6, 7])}</Fig>
      <Fig w={196} h={86} label={tx(en, "DFS goes down the left branch first.", "DFS ลงกิ่งซ้ายสุดก่อน")} cap={tx(en, "DFS: deepest first (stack)", "DFS: ลึกสุดก่อน (stack)")}>{tree([1, 2, 5, 3, 4, 6, 7])}</Fig>
    </Row>
  );
}

/* Classes 10 and 11 */

const Z = Array.from({ length: 81 }, (_, i) => -4 + i / 10);
export function ActShapes({ en }) {
  const fns = [["Step", ACT.step, 0, 1], ["Sigmoid", ACT.sigmoid, 0, 1], ["Tanh", ACT.tanh, -1, 1], ["ReLU", ACT.relu, 0, 4]];
  return (
    <Row>
      {fns.map(([n, f, lo, hi]) => (
        <Fig key={n} w={96} h={58} label={tx(en, `${n} activation from z = -4 to 4.`, `activation ${n} จาก z = -4 ถึง 4`)} cap={n}>
          <line x1="4" y1={52 - ((0 - lo) / (hi - lo)) * 44} x2="92" y2={52 - ((0 - lo) / (hi - lo)) * 44} stroke="var(--line)" />
          <line x1="48" y1="4" x2="48" y2="56" stroke="var(--line)" />
          <path d={path(Z.map((z) => [48 + z * 11, 52 - ((f(z) - lo) / (hi - lo)) * 44]))} fill="none" stroke={g} strokeWidth="2" />
        </Fig>
      ))}
    </Row>
  );
}

export function CurveShapes({ en }) {
  const caps = { good: ["Fine", "ปกติ"], over: ["Overfit", "overfit"], under: ["Underfit", "underfit"], wrong: ["Wrong", "ผิดปกติ"] };
  const P = (f) => path(Array.from({ length: 31 }, (_, e) => [4 + e * 2.9, 54 - (Math.max(0, Math.min(1.3, f(e))) / 1.3) * 48]));
  return (
    <Row>
      {Object.entries(CURVES).map(([k, c]) => (
        <Fig key={k} w={96} h={58} label={tx(en, `Training curve: ${c.en}.`, `training curve: ${c.th}`)} cap={tx(en, caps[k][0], caps[k][1])}>
          <path d={P((e) => train(k, e))} fill="none" stroke={ink} strokeWidth="1.6" />
          <path d={P((e) => c.val(e, train(k, e)))} fill="none" stroke={g} strokeWidth="1.8" strokeDasharray="4 2.5" />
        </Fig>
      ))}
    </Row>
  );
}

export function NetMinis({ en }) {
  const X = (a) => 26 + a * 70, Y = (b) => 52 - b * 38;
  const pts = (outs) => [[0, 0], [0, 1], [1, 0], [1, 1]].map(([a, b], i) => <circle key={i} cx={X(a)} cy={Y(b)} r="5" fill={outs[i] ? g : "var(--card)"} stroke={g} strokeWidth="1.4" />);
  const V = (x) => 6 + ((x + 4) / 8) * 120, L = (v) => 62 - (v / 8) * 52;
  const steps = descend(3.5, 0.1, 5);
  return (
    <Row>
      <Fig w={132} h={66} label={tx(en, "AND: one straight line separates the single 1 from the three 0s.", "AND: เส้นตรงเส้นเดียวแยก 1 ตัวเดียวจาก 0 สามตัว")} cap={tx(en, "AND: one line works", "AND: เส้นเดียวพอ")}>
        {pts([0, 0, 0, 1])}<line x1={X(0.45)} y1={Y(1.15)} x2={X(1.15)} y2={Y(0.45)} stroke={ink} strokeWidth="1.4" />
      </Fig>
      <Fig w={132} h={66} label={tx(en, "XOR: no single straight line separates the 1s from the 0s.", "XOR: ไม่มีเส้นตรงเส้นเดียวแยก 1 กับ 0 ได้")} cap={tx(en, "XOR: needs a hidden layer", "XOR: ต้องมี hidden layer")}>
        {pts([0, 1, 1, 0])}
      </Fig>
      <Fig w={132} h={66} label={tx(en, "Gradient descent on a loss curve with a local and a global minimum.", "gradient descent บนเส้น loss ที่มี local และ global minimum")} cap={tx(en, "Small rate: slow. Big: overshoots.", "rate เล็ก: ช้า ใหญ่: กระโดดเลย")}>
        <path d={path(Z.map((x) => [V(x), L(lossToy(x))]))} fill="none" stroke={ink} strokeWidth="1.4" />
        {steps.map((x, i) => <circle key={i} cx={V(x)} cy={L(lossToy(x))} r="2.6" fill={g} />)}
        <T x={V(-2.4)} y={L(lossToy(-2.4)) - 5}>global</T><T x={V(2.1)} y={L(lossToy(2.1)) + 11}>local</T>
      </Fig>
    </Row>
  );
}

/* Classes 12 and 13 */

export function VizMinis({ en }) {
  const bars = [40, 25, 15, 12, 8];
  let cum = 0;
  const line = bars.map((b, i) => { cum += b; return [14 + i * 22 + 8, 58 - (cum / 100) * 50]; });
  return (
    <Row>
      <Fig w={132} h={66} label={tx(en, "Box plot anatomy: whiskers to min and max inside the fences, the box from Q1 to Q3 with the median, and an outlier beyond Q3 plus 1.5 IQR.", "ส่วนประกอบของ box plot: หนวดถึงค่าต่ำสุดและสูงสุดในรั้ว กล่องจาก Q1 ถึง Q3 พร้อม median และ outlier ที่เกิน Q3 บวก 1.5 IQR")} cap={tx(en, "Outlier: beyond 1.5 IQR from the box", "outlier: ห่างจากกล่องเกิน 1.5 IQR")}>
        <line x1="10" y1="30" x2="40" y2="30" stroke={ink} /><line x1="80" y1="30" x2="104" y2="30" stroke={ink} />
        <line x1="10" y1="22" x2="10" y2="38" stroke={ink} /><line x1="104" y1="22" x2="104" y2="38" stroke={ink} />
        <rect x="40" y="18" width="40" height="24" fill={gl} stroke={g} strokeWidth="1.4" />
        <line x1="58" y1="18" x2="58" y2="42" stroke={g} strokeWidth="2" />
        <circle cx="124" cy="30" r="3" fill="none" stroke={g} strokeWidth="1.4" />
        <path d="M40 13 L40 10 L80 10 L80 13" fill="none" stroke={soft} /><T x={60} y={8}>IQR</T>
        {[[10, "min"], [40, "Q1"], [58, tx(en, "med", "med")], [80, "Q3"], [104, "max"]].map(([x, l]) => <T key={l} x={x} y={54}>{l}</T>)}
        <T x={124} y={54}>{tx(en, "out", "out")}</T>
      </Fig>
      <Fig w={132} h={66} label={tx(en, "Pareto chart: bars sorted largest first with a rising cumulative line and an 80% mark.", "Pareto chart: แท่งเรียงจากมากไปน้อย พร้อมเส้นสะสมที่สูงขึ้นและเส้น 80%")} cap={tx(en, "Pareto: sorted bars, cumulative %", "Pareto: แท่งเรียง % สะสม")}>
        {bars.map((b, i) => <rect key={i} x={14 + i * 22} y={58 - (b / 40) * 44} width="16" height={(b / 40) * 44} fill={i < 3 ? g : gl} />)}
        <line x1="10" y1={58 - 0.8 * 50} x2="126" y2={58 - 0.8 * 50} stroke={soft} strokeDasharray="3 2" /><T x={126} y={58 - 0.8 * 50 + 8} a="end" s={7}>80%</T>
        <path d={path(line)} fill="none" stroke={ink} strokeWidth="1.4" />
      </Fig>
      <Fig w={132} h={66} label={tx(en, "Sankey diagram: one source splits into three bands whose widths are the amounts.", "Sankey diagram: ต้นทางเดียวแยกเป็นสามแถบที่ความกว้างคือปริมาณ")} cap={tx(en, "Sankey: band width = amount", "Sankey: ความกว้างแถบ = ปริมาณ")}>
        <rect x="8" y="8" width="8" height="50" fill={ink} />
        {[[8, 25, 6, "var(--g)"], [33, 15, 34, "var(--ink-soft)"], [48, 10, 52, "var(--gl)"]].map(([s0, w, t0, c]) => (
          <g key={s0}>
            <path d={`M16 ${s0} C 66 ${s0} 66 ${t0} 116 ${t0} L116 ${t0 + w} C 66 ${t0 + w} 66 ${s0 + w} 16 ${s0 + w} Z`} fill={c} opacity="0.7" />
            <rect x="116" y={t0} width="8" height={w} fill={c} />
          </g>
        ))}
      </Fig>
    </Row>
  );
}
