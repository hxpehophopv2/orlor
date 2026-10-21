import React, { useId, useLayoutEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUp } from "lucide-react";
import { rich } from "./Gloss";

// Shared graphics for the INT191 class pages. Every graphic takes `en` (true = English labels).
// Colors come from the site tokens. Controls are real buttons. Conceptual diagrams are ER style
// (two-section boxes, multiplicity at each end); logical results are table cards with key chips.

const tx = (en, a, b) => (en ? a : b);
const txr = (en, a, b) => rich(en ? a : b, en);

/* ---------- Primitives ---------- */

const CHIP_TIP = {
  PK: "Primary key",
  FK: "Foreign key",
  NN: "Not null: a value is required",
  UK: "Unique key: no duplicates",
  CK: "Check constraint: a rule on the value",
  NEW: "New in this step",
};
export function Chip({ k }) {
  return (
    <span className={`chip chip-${k.toLowerCase()}`} title={CHIP_TIP[k]}>
      {k}
    </span>
  );
}

// cols: [{ n, t, k: ['PK','FK','NN','UK'], hl }]. hl marks what this step added or changed.
export function TableCard({ name, cols, hl = false, tag }) {
  return (
    <div
      className={`tc${hl ? " tc-hl" : ""}`}
      role="group"
      aria-label={`Table ${name}`}
      data-t={name}
    >
      <div className="tc-head">
        <span>{name}</span>
        {tag && <span className="chip chip-new">{tag}</span>}
      </div>
      {cols.map((c) => (
        <div
          key={c.n}
          className={`tc-row${c.hl ? " tc-row-hl" : ""}`}
          data-c={c.n}
        >
          <span className="tc-name">{c.n}</span>
          {c.k && (
            <span className="tc-chips">
              {c.k.map((k) => (
                <Chip key={k} k={k} />
              ))}
            </span>
          )}
          {c.t && <span className="tc-type">{c.t}</span>}
        </div>
      ))}
    </div>
  );
}

// Connector end marks: many = three prongs, one = a bar. A mandatory end adds a bar, an optional end a circle.
function Mark({ x, y, dir, mn, mx }) {
  const at = (d) => x + dir * d;
  return (
    <g stroke="var(--ink)" strokeWidth="1.5" fill="none">
      {mx === "n" ? (
        [-5, 0, 5].map((dy) => (
          <path key={dy} d={`M${at(7)} ${y}L${x} ${y + dy}`} />
        ))
      ) : (
        <path d={`M${at(4)} ${y - 5}V${y + 5}`} />
      )}
      {mn === 1 ? (
        <path d={`M${at(mx === "n" ? 10 : 8)} ${y - 5}V${y + 5}`} />
      ) : (
        <circle cx={at(mx === "n" ? 12 : 10)} cy={y} r="3" fill="var(--card)" />
      )}
    </g>
  );
}

// Orthogonal routes from FK rows (a) to PK rows (b). Cards are { l, r, t } edges, y is the row centre.
// Same column: a side channel. Neighbouring columns: the gutter between them.
// Columns apart: the gap above the upper row, so a line never crosses a card in between.
// Lines that share a channel get their own lane, ordered by height, so they stay apart.
function classify(a, b, i, adjacent) {
  if (a.self) return { kind: "self", key: `self:${Math.round(a.r)}` };
  const ov = Math.min(a.r, b.r) - Math.max(a.l, b.l);
  if (ov > 0.5 * Math.min(a.r - a.l, b.r - b.l)) {
    const dir = i % 2 ? 1 : -1;
    return {
      kind: "stack",
      dir,
      key: `stack:${dir}:${Math.round(dir < 0 ? Math.min(a.l, b.l) : Math.max(a.r, b.r))}`,
    };
  }
  const left = a.r <= b.l + 1;
  return {
    kind: adjacent ? "mid" : "top",
    left,
    key: adjacent
      ? `mid:${Math.round((left ? a.r + b.l : a.l + b.r) / 2)}`
      : `top:${Math.round(Math.min(a.t, b.t))}`,
  };
}

function route(a, b, c, slot, n) {
  if (c.kind === "self") {
    const x = a.r + 20 + 5 * slot;
    return {
      d: `M${a.r} ${a.y}H${x}V${b.y}H${a.r}`,
      a: { x: a.r, y: a.y, dir: 1 },
      b: { x: a.r, y: b.y, dir: 1 },
    };
  }
  if (c.kind === "stack") {
    const lane = 20 + 5 * slot,
      dir = c.dir;
    const x = dir < 0 ? Math.min(a.l, b.l) - lane : Math.max(a.r, b.r) + lane;
    const ax = dir < 0 ? a.l : a.r,
      bx = dir < 0 ? b.l : b.r;
    return {
      d: `M${ax} ${a.y}H${x}V${b.y}H${bx}`,
      a: { x: ax, y: a.y, dir },
      b: { x: bx, y: b.y, dir },
    };
  }
  const sgn = c.left ? 1 : -1;
  const ax = c.left ? a.r : a.l,
    bx = c.left ? b.l : b.r;
  if (c.kind === "mid") {
    const mid = (ax + bx) / 2 + (slot - (n - 1) / 2) * 6;
    return {
      d: `M${ax} ${a.y}H${mid}V${b.y}H${bx}`,
      a: { x: ax, y: a.y, dir: sgn },
      b: { x: bx, y: b.y, dir: -sgn },
    };
  }
  const ga = ax + sgn * (24 + 4 * slot),
    gb = bx - sgn * (24 + 4 * slot),
    yc = Math.min(a.t, b.t) - 5 - 3 * slot;
  return {
    d: `M${ax} ${a.y}H${ga}V${yc}H${gb}V${b.y}H${bx}`,
    a: { x: ax, y: a.y, dir: sgn },
    b: { x: bx, y: b.y, dir: -sgn },
  };
}

// A grid of tables with relation lines drawn between the FK rows and the PK rows they point at.
// links: [{ from: [table, column], to: [table, column], mn, mx, solid }]. Tables carry data-t, rows or headers data-c.
export function LinkBox({ links = [], children, style }) {
  const box = useRef(null);
  const last = useRef("");
  const [geo, setGeo] = useState(null);
  const [hot, setHot] = useState(null);
  const sig = JSON.stringify(links);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const measure = () => {
      const bb = el.getBoundingClientRect();
      const cols = [
        ...new Set(
          [...el.querySelectorAll("[data-t]")].map((e) =>
            Math.round((e.getBoundingClientRect().left - bb.left) / 8),
          ),
        ),
      ].sort((x, y) => x - y);
      const colOf = (r) => cols.indexOf(Math.round(r.l / 8));
      const find = ([t, c]) => {
        const te = el.querySelector(`[data-t="${CSS.escape(t)}"]`);
        const re = te && te.querySelector(`[data-c="${CSS.escape(c)}"]`);
        if (!re) return null;
        const tr = te.getBoundingClientRect(),
          rr = re.getBoundingClientRect();
        const y =
          Math.min(
            Math.max((rr.top + rr.bottom) / 2, tr.top + 4),
            tr.bottom - 4,
          ) - bb.top;
        return {
          te,
          l: tr.left - bb.left,
          r: tr.right - bb.left,
          t: tr.top - bb.top,
          y,
        };
      };
      const plans = [];
      JSON.parse(sig).forEach((lk, i) => {
        const a = find(lk.from),
          b = find(lk.to);
        if (!a || !b) return;
        const A = { ...a, self: a.te === b.te };
        plans.push({
          lk,
          i,
          A,
          b,
          c: classify(A, b, i, Math.abs(colOf(a) - colOf(b)) <= 1),
        });
      });
      const groups = {};
      plans.forEach((p) => {
        (groups[p.c.key] = groups[p.c.key] || []).push(p);
      });
      Object.values(groups).forEach((g) =>
        g
          .sort((x, y) => x.A.y - y.A.y)
          .forEach((p, k) => {
            p.slot = k;
            p.n = g.length;
          }),
      );
      const items = plans.map((p) => ({
        ...route(p.A, p.b, p.c, p.slot, p.n),
        mn: p.lk.mn,
        mx: p.lk.mx,
        solid: p.lk.solid,
        ends: [p.lk.from, p.lk.to],
      }));
      const next = JSON.stringify([bb.width, bb.height, items]);
      if (next !== last.current) {
        last.current = next;
        setGeo({ w: bb.width, h: bb.height, items });
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  });
  return (
    <div
      ref={box}
      className="linkbox"
      style={{
        position: "relative",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "16px 72px",
        padding: "14px 52px 0",
        alignItems: "start",
        ...style,
      }}
      onPointerOver={(e) => {
        const r = e.target.closest("[data-c]"),
          t = r && r.closest("[data-t]");
        setHot(t ? [t.dataset.t, r.dataset.c] : null);
      }}
      onPointerLeave={() => setHot(null)}
    >
      {children}
      {geo && (
        <svg
          width={geo.w}
          height={geo.h}
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            pointerEvents: "none",
            overflow: "visible",
          }}
        >
          {geo.items.map((it, i) => (
            <g
              key={i}
              opacity={
                hot && !it.ends.some(([t, c]) => t === hot[0] && c === hot[1])
                  ? 0.25
                  : 1
              }
            >
              <path
                d={it.d}
                fill="none"
                stroke="var(--ink)"
                strokeWidth={
                  hot && it.ends.some(([t, c]) => t === hot[0] && c === hot[1])
                    ? 2.5
                    : 1.5
                }
                strokeDasharray={it.solid ? undefined : "5 4"}
              />
              <Mark {...it.a} mn={it.mn} mx={it.mx} />
              <Mark {...it.b} mn={1} mx={1} />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}

// Work out the FK links of a set of table specs. A column names its target with `to` (and `toCol`),
// otherwise the target is the table whose non-FK primary key column has the same name, or whose name the column contains.
function deriveLinks(tables) {
  const pkOf = (t) =>
    t.cols.filter((c) => c.k && c.k.includes("PK") && !c.k.includes("FK"));
  const out = [];
  tables.forEach((t) =>
    t.cols.forEach((c) => {
      if (!c.k || !c.k.includes("FK")) return;
      let tg = null,
        col = null;
      if (c.to) {
        tg = tables.find((x) => x.name === c.to);
        col = c.toCol || (tg && pkOf(tg).length === 1 && pkOf(tg)[0].n);
      } else {
        const n = c.n.toLowerCase();
        const others = tables.filter((x) => x !== t);
        tg = others.find((x) => pkOf(x).some((p) => p.n.toLowerCase() === n));
        if (tg) col = pkOf(tg).find((p) => p.n.toLowerCase() === n).n;
        else {
          tg = [...others]
            .sort((x, y) => y.name.length - x.name.length)
            .find(
              (x) => n.includes(x.name.toLowerCase()) && pkOf(x).length === 1,
            );
          if (tg) col = pkOf(tg)[0].n;
        }
      }
      if (!tg || !col) return;
      out.push({
        from: [t.name, c.n],
        to: [tg.name, col],
        mn: c.k.includes("NN") || c.k.includes("PK") ? 1 : 0,
        mx: c.k.includes("UK") ? 1 : "n",
        solid: c.k.includes("PK"),
      });
    }),
  );
  return out;
}

// Table cards with their relation lines. Same spec as TableCard, plus optional `to` / `toCol` on a FK column.
export function TableGroup({ tables, style }) {
  return (
    <LinkBox links={deriveLinks(tables)} style={style}>
      {tables.map((t) => (
        <TableCard key={t.name} {...t} />
      ))}
    </LinkBox>
  );
}

// Small data table. head: [{ h, k }], rows: string[][]. `pick` turns the first cell into a button.
function Dt({ head, rows, hl = [], bad = [], pick, sel }) {
  return (
    <table className="dt">
      <thead>
        <tr>
          {head.map((c) => (
            <th key={c.h}>
              {c.h}
              {c.k && (
                <>
                  {" "}
                  {c.k.map((k) => (
                    <Chip key={k} k={k} />
                  ))}
                </>
              )}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr key={i} className={bad[i] ? "dt-bad" : hl[i] ? "dt-hl" : ""}>
            {r.map((v, j) => (
              <td key={j}>
                {j === 0 && pick ? (
                  <button
                    type="button"
                    className="hero-chip vis-btn"
                    aria-pressed={sel === i}
                    onClick={() => pick(i)}
                  >
                    {v}
                  </button>
                ) : v === null ? (
                  <em>NULL</em>
                ) : (
                  v
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

const mult = ([mn, mx]) => `${mn}..${mx === "n" ? "*" : mx}`;

// Crow's foot at an entity edge (x, y). dir +1: the line runs to the right of x, -1: to the left.
function Foot({ x, y, dir, m }) {
  const [mn, mx] = m;
  const at = (d) => x + dir * d;
  return (
    <g stroke="var(--ink)" strokeWidth="1.5" fill="none">
      {mx === "n" ? (
        [-7, 0, 7].map((dy) => (
          <path key={dy} d={`M${at(12)} ${y}L${x} ${y + dy}`} />
        ))
      ) : (
        <path d={`M${at(7)} ${y - 6}V${y + 6}`} />
      )}
      {mn === 1 ? (
        <path d={`M${at(mx === "n" ? 18 : 13)} ${y - 6}V${y + 6}`} />
      ) : (
        <circle cx={at(mx === "n" ? 21 : 17)} cy={y} r="4" fill="var(--card)" />
      )}
    </g>
  );
}

// Two entities joined by one relationship. lm sits at the left entity, rm at the right one
// (UML: each number counts the entity beside it). foot adds crow's foot marks.
export function ErPair({ left, right, rel, lm, rm, foot = false, label }) {
  const rows = Math.max(left.attrs.length, right.attrs.length, 1);
  const H = 26 + rows * 22 + 6;
  const top = 8,
    ly = top + 26 + 11,
    W = 124,
    xl = 6,
    xr = 230;
  const box = (e, x) => (
    <g>
      <rect
        x={x}
        y={top}
        width={W}
        height={H}
        rx="3"
        fill="var(--card)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <path
        d={`M${x} ${top + 26}H${x + W}`}
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <text
        x={x + W / 2}
        y={top + 17}
        textAnchor="middle"
        fontSize="12"
        style={{ fontWeight: 700 }}
      >
        {e.name}
      </text>
      {e.attrs.map((a, i) => (
        <text key={a} x={x + 8} y={top + 26 + 16 + i * 22} fontSize="11">
          {a}
        </text>
      ))}
    </g>
  );
  return (
    <svg
      viewBox={`0 0 360 ${H + 16}`}
      role="img"
      aria-label={label}
      style={{
        width: "100%",
        maxWidth: "440px",
        height: "auto",
        display: "block",
        margin: "0 auto",
      }}
    >
      <path
        d={`M${xl + W} ${ly}H${xr}`}
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      {box(left, xl)}
      {box(right, xr)}
      <text
        x="180"
        y={ly - 9}
        textAnchor="middle"
        fontSize="12"
        style={{ fontStyle: "italic" }}
      >
        {rel}
      </text>
      <text
        x={xl + W + 6}
        y={ly + 19}
        fontSize="11"
        style={{ fontWeight: 700 }}
      >
        {mult(lm)}
      </text>
      <text
        x={xr - 6}
        y={ly + 19}
        fontSize="11"
        textAnchor="end"
        style={{ fontWeight: 700 }}
      >
        {mult(rm)}
      </text>
      {foot && (
        <>
          <Foot x={xl + W} y={ly} dir={1} m={lm} />
          <Foot x={xr} y={ly} dir={-1} m={rm} />
        </>
      )}
    </svg>
  );
}

// Follow links: which ids on each side connect to the picked row.
function follow(links, sel) {
  if (!sel) return { a: new Set(), b: new Set() };
  const hit = links.filter((l) => l[sel.t === "a" ? 0 : 1] === sel.id);
  return sel.t === "a"
    ? { a: new Set([sel.id]), b: new Set(hit.map((l) => l[1])) }
    : { a: new Set(hit.map((l) => l[0])), b: new Set([sel.id]) };
}

/* ---------- Recap ---------- */

const PHASES = [
  {
    id: "conceptual",
    name: "Conceptual design",
    art: "ER diagram",
    dep: false,
    en: "Independent of applications, programming languages and the target DBMS. It is the source for the next step.",
    th: "ไม่ขึ้นกับ application ภาษาโปรแกรม และ DBMS ปลายทาง เป็นต้นทางของขั้นถัดไป",
  },
  {
    id: "logical",
    name: "Logical design",
    art: "Tables and constraints",
    dep: true,
    en: "Not a fresh design. Take the ER diagram and fill in the details. It sits on the line: you may or may not have picked a DBMS yet.",
    th: "ไม่ใช่ออกแบบใหม่ แต่เอา ER diagram มาเติมรายละเอียด อยู่คาบเส้นพอดี จะเลือก DBMS แล้วหรือยังก็ได้",
  },
  {
    id: "physical",
    name: "Physical design",
    art: "Files, indexes, partitions, block sizes",
    dep: true,
    en: "Describes how data is stored for fast access. It needs a named DBMS. Not covered in this course.",
    th: "อธิบายว่าเก็บข้อมูลอย่างไรให้เข้าถึงเร็ว ต้องระบุ DBMS วิชานี้ไม่เรียน",
  },
];

export function DesignPhases({ en }) {
  const id = useId();
  const [sel, setSel] = useState(1);
  const ys = [10, 96, 182],
    bh = 48;
  const p = PHASES[sel];
  return (
    <div className="vis">
      <svg
        viewBox="0 0 360 240"
        role="group"
        aria-label={tx(
          en,
          "Three design phases. Select one to read it.",
          "สามขั้นการออกแบบ เลือกเพื่ออ่าน",
        )}
        style={{
          width: "100%",
          maxWidth: "460px",
          height: "auto",
          display: "block",
          margin: "0 auto",
        }}
      >
        <defs>
          <marker
            id={id}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0 0L10 5L0 10z" fill="var(--ink)" />
          </marker>
        </defs>
        <path
          d={`M4 ${ys[1] + bh / 2}H356`}
          stroke="var(--ink-soft)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
        <text x="6" y={ys[1] + bh / 2 - 8} fontSize="11">
          {tx(en, "DBMS-independent", "ไม่ขึ้นกับ DBMS")}
        </text>
        <text x="6" y={ys[1] + bh / 2 + 17} fontSize="11">
          {tx(en, "DBMS-specific", "ขึ้นกับ DBMS")}
        </text>
        {[0, 1].map((i) => (
          <path
            key={i}
            d={`M235 ${ys[i] + bh + 2}V${ys[i + 1] - 4}`}
            stroke="var(--ink)"
            strokeWidth="1.5"
            markerEnd={`url(#${id})`}
          />
        ))}
        {PHASES.map((ph, i) => {
          const on = sel === i;
          return (
            <g
              key={ph.id}
              role="button"
              tabIndex={0}
              aria-pressed={on}
              aria-label={ph.name}
              onClick={() => setSel(i)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSel(i);
                }
              }}
            >
              <rect
                className="vis-block"
                x="120"
                y={ys[i]}
                width="230"
                height={bh}
                rx="10"
                fill={on ? "var(--orange-dark)" : "var(--card)"}
                stroke="var(--orange-dark)"
                strokeWidth="1.5"
              />
              <text
                x="235"
                y={ys[i] + 20}
                textAnchor="middle"
                fontSize="12"
                style={{
                  fontWeight: 700,
                  fill: on ? "var(--card)" : "var(--ink)",
                }}
              >
                {i + 1}. {ph.name}
              </text>
              <text
                x="235"
                y={ys[i] + 37}
                textAnchor="middle"
                fontSize="11"
                style={{ fill: on ? "var(--card)" : "var(--ink-soft)" }}
              >
                {ph.art}
              </text>
            </g>
          );
        })}
      </svg>
      <p className="vis-cap" aria-live="polite">
        {txr(en, p.en, p.th)}
      </p>
    </div>
  );
}

const ENDS = [
  [0, 1],
  [1, 1],
  [0, "n"],
  [1, "n"],
];

export function MultiplicityReader({ en }) {
  const [s, setS] = useState(3);
  const [b, setB] = useState(1);
  const [sMin, sMax] = ENDS[s],
    [bMin, bMax] = ENDS[b];
  const many = (mn, mx) =>
    mx === "n" ? "one or many" : mn ? "exactly one" : "one";
  const picker = (label, val, set) => (
    <div className="vis-controls" role="group" aria-label={label}>
      <span className="vis-cap" style={{ margin: 0, minWidth: "130px" }}>
        {label}
      </span>
      {ENDS.map((m, i) => (
        <button
          key={i}
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={val === i}
          onClick={() => set(i)}
        >
          {mult(m)}
        </button>
      ))}
    </div>
  );
  return (
    <div className="vis">
      {picker(tx(en, "Number at Staff end", "เลขฝั่ง Staff"), s, setS)}
      {picker(tx(en, "Number at Branch end", "เลขฝั่ง Branch"), b, setB)}
      <ErPair
        left={{ name: "Staff", attrs: ["staffNo {PK}"] }}
        right={{ name: "Branch", attrs: ["branchNo {PK}"] }}
        rel="has"
        lm={ENDS[s]}
        rm={ENDS[b]}
        foot
        label={tx(
          en,
          `Staff and Branch with ${mult(ENDS[s])} at the Staff end and ${mult(ENDS[b])} at the Branch end`,
          `Staff และ Branch เลข ${mult(ENDS[s])} ฝั่ง Staff และ ${mult(ENDS[b])} ฝั่ง Branch`,
        )}
      />
      <div aria-live="polite">
        <p style={{ margin: "12px 0 4px", fontWeight: 600 }}>
          {tx(
            en,
            `Each staff ${bMin ? "must" : "may"} be assigned to ${many(bMin, bMax)} ${bMax === "n" ? "branches" : "branch"}.`,
            `แต่ละ staff ${bMin ? "ต้อง" : "อาจ"}ถูกกำหนดให้อยู่ ${bMax === "n" ? "หนึ่ง branch หรือมากกว่า" : bMin ? "หนึ่ง branch พอดี" : "หนึ่ง branch"}`,
          )}
        </p>
        <p style={{ margin: "0 0 4px", fontWeight: 600 }}>
          {tx(
            en,
            `Each branch ${sMin ? "must" : "may"} have ${many(sMin, sMax)} staff.`,
            `แต่ละ branch ${sMin ? "ต้อง" : "อาจ"}มี staff ${sMax === "n" ? "หนึ่งคนหรือมากกว่า" : sMin ? "หนึ่งคนพอดี" : "หนึ่งคน"}`,
          )}
        </p>
      </div>
      <p className="vis-cap">
        {txr(
          en,
          "The number sits next to the entity it counts. The first digit is the min (1 = must, 0 = may). The last is the max (1 = one, * = many).",
          "เลขอยู่ติดกับ entity ที่มันนับ ตัวแรกคือ min (1 = ต้อง, 0 = อาจ) ตัวหลังคือ max (1 = หนึ่ง, * = หลาย)",
        )}
      </p>
    </div>
  );
}

/* ---------- Mapping ---------- */

const ROOMS = [
  ["B1", "101"],
  ["B1", "102"],
  ["B2", "101"],
  ["B2", "102"],
];

// Weak entity: a room number repeats across buildings, so it needs the building in its key.
export function WeakKey({ en }) {
  const [both, setBoth] = useState(false);
  const dupRoom = (r) => ROOMS.filter((x) => x[1] === r[1]).length > 1;
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose the key of Room", "เลือก key ของ Room")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!both}
          onClick={() => setBoth(false)}
        >
          room_number only
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={both}
          onClick={() => setBoth(true)}
        >
          building_number + room_number
        </button>
      </div>
      <Dt
        head={[
          { h: "building_number", k: both ? ["PK", "FK"] : ["FK"] },
          { h: "room_number", k: ["PK"] },
          { h: tx(en, "Key check", "ตรวจ key") },
        ]}
        rows={ROOMS.map((r) => [
          ...r,
          both || !dupRoom(r)
            ? tx(en, "unique", "ไม่ซ้ำ")
            : tx(en, `duplicate ${r[1]}`, `ซ้ำ ${r[1]}`),
        ])}
        bad={ROOMS.map((r) => !both && dupRoom(r))}
      />
      <p className="vis-cap" aria-live="polite">
        {both
          ? txr(
              en,
              "Together the two columns are unique. The weak entity takes the parent key and adds its own partial key.",
              "สองคอลัมน์รวมกันไม่ซ้ำ weak entity เอา key ของ parent มารวมกับ partial key ของตัวเอง",
            )
          : txr(
              en,
              "Every building has a room 101, so room_number alone repeats. It cannot be the key.",
              "ทุกตึกมีห้อง 101 room_number อย่างเดียวจึงซ้ำ เป็น key ไม่ได้",
            )}
      </p>
    </div>
  );
}

/* ---------- One-to-one ---------- */

const ONE_ONE = {
  a: {
    btn: "(a) Both mandatory",
    lm: [1, 1],
    rm: [1, 1],
    left: { name: "Staff", attrs: ["staffNo {PK}"] },
    right: { name: "Address", attrs: ["addressNo {PK}"] },
    rel: "LivesAt",
    tables: [
      {
        name: "Staff",
        tag: "merged",
        hl: true,
        cols: [
          { n: "staffNo", k: ["PK"] },
          { n: "addressNo", k: ["UK", "NN"], hl: true },
          { n: "(other columns of both)" },
        ],
      },
    ],
    en: "Merge both entities into one table. Keep one PK. The other key becomes an alternate key.",
    th: "รวมสอง entity เป็นตารางเดียว เลือก PK ตัวเดียว อีกตัวเป็น alternate key",
  },
  b: {
    btn: "(b) One side mandatory",
    lm: [1, 1],
    rm: [0, 1],
    left: { name: "Staff", attrs: ["staffNo {PK}"] },
    right: { name: "Branch", attrs: ["branchNo {PK}"] },
    rel: "Manages",
    tables: [
      { name: "Staff", cols: [{ n: "staffNo", k: ["PK"] }] },
      {
        name: "Branch",
        hl: true,
        cols: [
          { n: "branchNo", k: ["PK"] },
          { n: "staffNo", k: ["FK", "NN"], hl: true },
        ],
      },
    ],
    en: "Every branch has a manager, but not every staff manages one. Branch is mandatory, so Branch is the child. It gets a copy of the parent PK as FK.",
    th: "ทุก branch ต้องมี manager แต่ staff ไม่ได้เป็น manager ทุกคน Branch เป็นฝั่ง mandatory จึงเป็น child และได้ copy PK ของ parent เป็น FK",
  },
  c: {
    btn: "(c) Both optional",
    lm: [0, 1],
    rm: [0, 1],
    left: { name: "Staff", attrs: ["staffNo {PK}"] },
    right: { name: "Branch", attrs: ["branchNo {PK}"] },
    rel: "Manages",
    tables: [
      { name: "Staff", cols: [{ n: "staffNo", k: ["PK"] }] },
      {
        name: "Branch",
        hl: true,
        tag: "or the other way",
        cols: [
          { n: "branchNo", k: ["PK"] },
          { n: "staffNo", k: ["FK"], hl: true },
        ],
      },
    ],
    en: "Nobody is forced, so parent and child are an arbitrary pick. This is rare. If you meet it, the requirement may be unclear.",
    th: "ไม่มีฝั่งไหนบังคับ จะให้ใครเป็น parent หรือ child ก็ได้ กรณีนี้พบน้อย ถ้าเจออาจแปลว่า requirement ไม่ชัด",
  },
};

export function OneToOneMapper({ en }) {
  const [k, setK] = useState("b");
  const c = ONE_ONE[k];
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a 1:1 case", "เลือกกรณี 1:1")}
      >
        {Object.entries(ONE_ONE).map(([key, v]) => (
          <button
            key={key}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={k === key}
            onClick={() => setK(key)}
          >
            {v.btn}
          </button>
        ))}
      </div>
      <ErPair
        left={c.left}
        right={c.right}
        rel={c.rel}
        lm={c.lm}
        rm={c.rm}
        label={`${c.left.name} ${mult(c.lm)} ${c.rel} ${mult(c.rm)} ${c.right.name}`}
      />
      <p
        className="vis-cap"
        aria-live="polite"
        style={{ marginBottom: "12px" }}
      >
        {txr(en, c.en, c.th)}
      </p>
      <TableGroup tables={c.tables} />
    </div>
  );
}

/* ---------- One-to-many and many-to-many ---------- */

const STAFF = ["S1", "S2", "S3"];
const PROPS = [
  ["P1", "S1"],
  ["P2", "S1"],
  ["P3", null],
  ["P4", "S2"],
];
const NEWS = ["N1", "N2"];
const PROP_IDS = ["P1", "P2", "P3"];
const ADS = [
  ["N1", "P1"],
  ["N1", "P2"],
  ["N2", "P2"],
];

export function ForeignKeyMapper({ en }) {
  const [tab, setTab] = useState("many");
  const [wrong, setWrong] = useState(false);
  const [surr, setSurr] = useState(false);
  const [sel, setSel] = useState(null);
  const go = (t) => {
    setTab(t);
    setSel(null);
  };
  const pick = (t) => (i) =>
    setSel(
      sel && sel.t === t && sel.id === ids[t][i] ? null : { t, id: ids[t][i] },
    );
  const ids =
    tab === "many"
      ? { a: STAFF, b: PROPS.map((p) => p[0]) }
      : { a: NEWS, b: PROP_IDS };
  const links =
    tab === "many" ? PROPS.filter((p) => p[1]).map((p) => [p[1], p[0]]) : ADS;
  const f = follow(links, sel);
  const hitA = ids.a.map((i) => f.a.has(i)),
    hitB = ids.b.map((i) => f.b.has(i));
  const adHit = ADS.map(
    (l) => !!sel && (sel.t === "a" ? l[0] === sel.id : l[1] === sel.id),
  );
  const wrongOwn = { S1: "P1", S2: "P4", S3: null };
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(
          en,
          "Choose a relationship type",
          "เลือกประเภท relationship",
        )}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={tab === "many"}
          onClick={() => go("many")}
        >
          One-to-many (1:*)
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={tab === "mn"}
          onClick={() => go("mn")}
        >
          Many-to-many (*:*)
        </button>
      </div>
      {tab === "many" ? (
        <>
          <ErPair
            left={{ name: "Staff", attrs: ["staffNo {PK}"] }}
            right={{ name: "PropertyForRent", attrs: ["propertyNo {PK}"] }}
            rel="Oversees"
            lm={[0, 1]}
            rm={[0, "n"]}
            label={tx(
              en,
              "Staff 0..1 Oversees 0..* PropertyForRent",
              "Staff 0..1 Oversees 0..* PropertyForRent",
            )}
          />
          <div
            className="vis-controls"
            role="group"
            aria-label={tx(en, "Where does the FK go?", "FK ไปอยู่ฝั่งไหน")}
            style={{ marginTop: "12px" }}
          >
            <button
              type="button"
              className="hero-chip vis-btn"
              aria-pressed={!wrong}
              onClick={() => {
                setWrong(false);
                setSel(null);
              }}
            >
              {tx(en, "FK on the many side", "FK ฝั่ง many")}
            </button>
            <button
              type="button"
              className="hero-chip vis-btn"
              aria-pressed={wrong}
              onClick={() => {
                setWrong(true);
                setSel(null);
              }}
            >
              {tx(en, "FK on the one side", "FK ฝั่ง one")}
            </button>
          </div>
          <div className="vis-two">
            {wrong ? (
              <>
                <Dt
                  head={[
                    { h: "staffNo", k: ["PK"] },
                    { h: "propertyNo", k: ["FK"] },
                  ]}
                  rows={STAFF.map((s) => [s, wrongOwn[s]])}
                  hl={STAFF.map((s) => s === "S1")}
                />
                <Dt
                  head={[
                    { h: "propertyNo", k: ["PK"] },
                    { h: tx(en, "Stored?", "เก็บได้?") },
                  ]}
                  rows={PROPS.map((p) => [
                    p[0],
                    p[0] === "P2"
                      ? tx(en, "no room", "ไม่มีที่เก็บ")
                      : tx(en, "yes", "ได้"),
                  ])}
                  bad={PROPS.map((p) => p[0] === "P2")}
                />
              </>
            ) : (
              <>
                <Dt
                  head={[{ h: "staffNo", k: ["PK"] }]}
                  rows={STAFF.map((s) => [s])}
                  hl={hitA}
                  pick={pick("a")}
                  sel={sel && sel.t === "a" ? ids.a.indexOf(sel.id) : -1}
                />
                <Dt
                  head={[
                    { h: "propertyNo", k: ["PK"] },
                    { h: "staffNo", k: ["FK"] },
                  ]}
                  rows={PROPS.map((p) => [p[0], p[1]])}
                  hl={hitB}
                  pick={pick("b")}
                  sel={sel && sel.t === "b" ? ids.b.indexOf(sel.id) : -1}
                />
              </>
            )}
          </div>
          <p className="vis-cap" aria-live="polite">
            {wrong
              ? txr(
                  en,
                  "S1 oversees P1 and P2, but S1 has one propertyNo cell. P2 has nowhere to go.",
                  "S1 ดูแล P1 และ P2 แต่ S1 มีช่อง propertyNo ช่องเดียว P2 จึงไม่มีที่เก็บ",
                )
              : txr(
                  en,
                  "The FK goes on the many side. P3 has no staff, so its FK is NULL. Select a row to follow the link. If the min were 1, add NN.",
                  "FK อยู่ฝั่ง many P3 ไม่มี staff FK จึงเป็น NULL เลือกแถวเพื่อดูการเชื่อม ถ้า min เป็น 1 ให้เพิ่ม NN",
                )}
          </p>
        </>
      ) : (
        <>
          <ErPair
            left={{ name: "Newspaper", attrs: ["newspaperName {PK}"] }}
            right={{ name: "PropertyForRent", attrs: ["propertyNo {PK}"] }}
            rel="Advertises"
            lm={[0, "n"]}
            rm={[1, "n"]}
            label="Newspaper 0..* Advertises 1..* PropertyForRent"
          />
          <div
            className="vis-controls"
            role="group"
            aria-label={tx(en, "Key of the new table", "key ของตารางใหม่")}
            style={{ marginTop: "12px" }}
          >
            <button
              type="button"
              className="hero-chip vis-btn"
              aria-pressed={!surr}
              onClick={() => setSurr(false)}
            >
              {tx(en, "Composite PK", "Composite PK")}
            </button>
            <button
              type="button"
              className="hero-chip vis-btn"
              aria-pressed={surr}
              onClick={() => setSurr(true)}
            >
              {tx(en, "Surrogate PK", "Surrogate PK")}
            </button>
          </div>
          <div className="vis-two">
            <Dt
              head={[{ h: "newspaperName", k: ["PK"] }]}
              rows={NEWS.map((n) => [n])}
              hl={hitA}
              pick={pick("a")}
              sel={sel && sel.t === "a" ? ids.a.indexOf(sel.id) : -1}
            />
            <Dt
              head={[{ h: "propertyNo", k: ["PK"] }]}
              rows={PROP_IDS.map((p) => [p])}
              hl={hitB}
              pick={pick("b")}
              sel={sel && sel.t === "b" ? ids.b.indexOf(sel.id) : -1}
            />
          </div>
          <p className="vis-cap" style={{ marginBottom: "6px" }}>
            <strong>Advertises</strong>{" "}
            {txr(en, "(the new table)", "(ตารางใหม่)")}
          </p>
          <Dt
            head={
              surr
                ? [
                    { h: "advertiseId", k: ["PK"] },
                    { h: "newspaperName", k: ["FK"] },
                    { h: "propertyNo", k: ["FK"] },
                  ]
                : [
                    { h: "newspaperName", k: ["PK", "FK"] },
                    { h: "propertyNo", k: ["PK", "FK"] },
                  ]
            }
            rows={ADS.map((l, i) => (surr ? [String(i + 1), ...l] : l))}
            hl={adHit}
          />
          <p className="vis-cap" aria-live="polite">
            {surr
              ? txr(
                  en,
                  "A running number is a small PK. The two FKs stay, but stop being part of the key.",
                  "เลขรันเป็น PK ที่เล็ก สอง FK ยังอยู่ แต่ไม่เป็นส่วนของ key",
                )
              : txr(
                  en,
                  "A DBMS cannot store *:*. Two 1:* links through a new table fix it, and the two FKs together form the PK.",
                  "DBMS เก็บ *:* ตรง ๆ ไม่ได้ ใช้ 1:* สองเส้นผ่านตารางใหม่ และสอง FK รวมกันเป็น PK",
                )}
          </p>
        </>
      )}
    </div>
  );
}

/* ---------- Attributes and N-ary ---------- */

const ATTRS = [
  { id: "simple", label: "branchNo {PK}", kind: "simple" },
  {
    id: "composite",
    label: "address",
    sub: "street, city, postcode",
    kind: "composite",
  },
  { id: "multi", label: "telNo [1..3]", kind: "multi-valued" },
  { id: "derived", label: "/totalStaff", kind: "derived" },
];

const ATTR_TEXT = {
  simple: [
    "A simple attribute becomes a column. The PK stays the PK.",
    "simple attribute กลายเป็นคอลัมน์ PK ก็ยังเป็น PK",
  ],
  composite: [
    "Keep the simple parts as columns: street, city, postcode.",
    "เก็บส่วนย่อยที่เป็น simple เป็นคอลัมน์ ได้แก่ street, city, postcode",
  ],
  multi: [
    "One branch, several phone numbers. A column cannot hold them, so make a new table.",
    "หนึ่ง branch มีหลายเบอร์ คอลัมน์เดียวเก็บไม่ได้ จึงสร้างตารางใหม่",
  ],
  derived: [
    "Do not store it. Count the staff when you need the number.",
    "ไม่ต้องเก็บ ให้นับ staff เมื่อต้องการตัวเลข",
  ],
};

export function AttributeMapper({ en }) {
  const [k, setK] = useState("multi");
  const [cols, setCols] = useState(false);
  const branch = [{ n: "branchNo", k: ["PK"], hl: k === "simple" }];
  if (k === "composite")
    branch.push(
      ...["street", "city", "postcode"].map((n) => ({ n, hl: true })),
    );
  if (k === "multi" && cols)
    branch.push(...["tel1", "tel2", "tel3"].map((n) => ({ n, hl: true })));
  const txt = ATTR_TEXT[k];
  return (
    <div className="vis">
      <div className="vis-two">
        <div
          className="vis-col"
          role="group"
          aria-label={tx(en, "Attributes of Branch", "attribute ของ Branch")}
        >
          <h4>Branch</h4>
          <div style={{ display: "grid", gap: "8px" }}>
            {ATTRS.map((a) => (
              <button
                key={a.id}
                type="button"
                className="hero-chip vis-btn"
                aria-pressed={k === a.id}
                onClick={() => setK(a.id)}
                style={{
                  textAlign: "left",
                  justifyContent: "flex-start",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  gap: 0,
                }}
              >
                <span>{a.label}</span>
                <span style={{ fontSize: "0.8rem" }}>
                  {a.sub ? `${a.kind}: ${a.sub}` : a.kind}
                </span>
              </button>
            ))}
          </div>
        </div>
        <div>
          {k === "multi" && (
            <div
              className="vis-controls"
              role="group"
              aria-label={tx(en, "Design choice", "ทางเลือกการออกแบบ")}
            >
              <button
                type="button"
                className="hero-chip vis-btn"
                aria-pressed={!cols}
                onClick={() => setCols(false)}
              >
                {tx(en, "New table", "ตารางใหม่")}
              </button>
              <button
                type="button"
                className="hero-chip vis-btn"
                aria-pressed={cols}
                onClick={() => setCols(true)}
              >
                tel1, tel2, tel3
              </button>
            </div>
          )}
          <TableGroup
            style={{ gridTemplateColumns: "minmax(0, 1fr)" }}
            tables={[
              { name: "Branch", cols: branch },
              ...(k === "multi" && !cols
                ? [
                    {
                      name: "BranchTel",
                      tag: tx(en, "new", "ใหม่"),
                      hl: true,
                      cols: [
                        { n: "branchNo", k: ["PK", "FK"], hl: true },
                        { n: "telNo", k: ["PK"], hl: true },
                      ],
                    },
                  ]
                : []),
            ]}
          />
        </div>
      </div>
      <p className="vis-cap" aria-live="polite">
        {k === "multi" && cols
          ? txr(
              en,
              "Fast, but empty slots pile up as NULL. Use it only when the requirement fixes the count.",
              "เร็ว แต่ช่องว่างกลายเป็น NULL สะสม ใช้เมื่อ requirement กำหนดจำนวนตายตัวเท่านั้น",
            )
          : txr(en, txt[0], txt[1])}
        {k === "multi" &&
          !cols &&
          txr(
            en,
            " The lecturer prefers this: it fits any count. It is the weak entity pattern again.",
            " อาจารย์แนะนำแบบนี้ รองรับกี่เบอร์ก็ได้ และเป็นแพตเทิร์นเดียวกับ weak entity",
          )}
      </p>
    </div>
  );
}

// Ternary relationship. Conceptual: a diamond. Logical: one table with a FK per entity.
export function NaryMapper({ en }) {
  const [logical, setLogical] = useState(false);
  const box = (x, y, w, name, key) => (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height="44"
        rx="3"
        fill="var(--card)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <path
        d={`M${x} ${y + 22}H${x + w}`}
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <text
        x={x + w / 2}
        y={y + 16}
        textAnchor="middle"
        fontSize="12"
        style={{ fontWeight: 700 }}
      >
        {name}
      </text>
      <text x={x + w / 2} y={y + 36} textAnchor="middle" fontSize="11">
        {key}
      </text>
    </g>
  );
  const line = { stroke: "var(--ink)", strokeWidth: 1.5, fill: "none" };
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a view", "เลือกมุมมอง")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!logical}
          onClick={() => setLogical(false)}
        >
          Conceptual
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={logical}
          onClick={() => setLogical(true)}
        >
          Logical
        </button>
      </div>
      <svg
        viewBox="0 0 360 225"
        role="img"
        aria-label={tx(
          en,
          "Supplier, Part and Project linked by Supplies",
          "Supplier, Part และ Project เชื่อมกันด้วย Supplies",
        )}
        style={{
          width: "100%",
          maxWidth: "460px",
          height: "auto",
          display: "block",
          margin: "0 auto",
        }}
      >
        {!logical ? (
          <g>
            <path d="M65 52V110H136" {...line} />
            <path d="M295 52V66H180V82" {...line} />
            <path d="M180 170V138" {...line} />
            <path d="M224 110H246" {...line} strokeDasharray="4 3" />
            {box(10, 8, 110, "Supplier", "supplierNo")}
            {box(240, 8, 110, "Part", "partNo")}
            {box(125, 170, 110, "Project", "projectNo")}
            <path
              d="M180 82L224 110L180 138L136 110Z"
              fill="var(--card)"
              stroke="var(--ink)"
              strokeWidth="1.5"
            />
            <text
              x="180"
              y="114"
              textAnchor="middle"
              fontSize="12"
              style={{ fontStyle: "italic" }}
            >
              Supplies
            </text>
            <text x="72" y="102" fontSize="11" style={{ fontWeight: 700 }}>
              0..n
            </text>
            <text x="190" y="62" fontSize="11" style={{ fontWeight: 700 }}>
              0..n
            </text>
            <text x="188" y="160" fontSize="11" style={{ fontWeight: 700 }}>
              0..n
            </text>
            <rect
              x="246"
              y="92"
              width="108"
              height="82"
              rx="3"
              fill="var(--card)"
              stroke="var(--ink)"
              strokeWidth="1.5"
            />
            <path d="M246 114H354" stroke="var(--ink)" strokeWidth="1.5" />
            {["quantity", "unit_price", "supply_date"].map((a, i) => (
              <text key={a} x="254" y={132 + i * 18} fontSize="11">
                {a}
              </text>
            ))}
          </g>
        ) : (
          <g transform="translate(0 30)">
            <path d="M79 26H95" {...line} />
            <path d="M265 46H281" {...line} />
            <path d="M79 66H95" {...line} />
            {box(4, 4, 75, "Supplier", "supplierNo")}
            {box(4, 56, 75, "Project", "projectNo")}
            {box(281, 24, 75, "Part", "partNo")}
            <rect
              x="95"
              y="-10"
              width="170"
              height="162"
              rx="3"
              fill="var(--card)"
              stroke="var(--orange-dark)"
              strokeWidth="2"
            />
            <rect
              x="95"
              y="-10"
              width="170"
              height="24"
              rx="3"
              fill="var(--orange-soft)"
            />
            <path
              d="M95 14H265"
              stroke="var(--orange-dark)"
              strokeWidth="1.5"
            />
            <text
              x="180"
              y="7"
              textAnchor="middle"
              fontSize="12"
              style={{ fontWeight: 700 }}
            >
              Supplies
            </text>
            {[
              ["supplierNo", "PK FK"],
              ["partNo", "PK FK"],
              ["projectNo", "PK FK"],
              ["quantity", ""],
              ["unit_price", ""],
              ["supply_date", ""],
            ].map(([n, c], i) => (
              <g key={n}>
                <text x="103" y={30 + i * 20} fontSize="11">
                  {n}
                </text>
                {c && (
                  <text
                    x="257"
                    y={30 + i * 20}
                    fontSize="11"
                    textAnchor="end"
                    style={{ fontWeight: 700 }}
                  >
                    {c}
                  </text>
                )}
              </g>
            ))}
          </g>
        )}
      </svg>
      <p className="vis-cap" aria-live="polite">
        {logical
          ? txr(
              en,
              "One new table. It holds one FK per entity, and the three FKs together are the PK. The relationship attributes go in with them.",
              "ตารางใหม่หนึ่งตาราง มี FK หนึ่งตัวต่อ entity สาม FK รวมกันเป็น PK และ attribute ของ relationship ก็ใส่ไว้ด้วย",
            )
          : txr(
              en,
              "Three entities meet at one relationship, and it carries its own attributes.",
              "สาม entity มาเจอกันที่ relationship เดียว และ relationship มี attribute ของตัวเอง",
            )}
      </p>
    </div>
  );
}

/* ---------- Tools ---------- */

// Workbench line style decides whether the FK joins the PK.
export function LineStyleDemo({ en }) {
  const [solid, setSolid] = useState(true);
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a line style", "เลือกชนิดเส้น")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!solid}
          onClick={() => setSolid(false)}
        >
          {tx(en, "Dashed (non-identifying)", "เส้นประ (non-identifying)")}
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={solid}
          onClick={() => setSolid(true)}
        >
          {tx(en, "Solid (identifying)", "เส้นทึบ (identifying)")}
        </button>
      </div>
      <TableGroup
        tables={[
          { name: "Building", cols: [{ n: "building_number", k: ["PK"] }] },
          {
            name: "Room",
            hl: true,
            cols: solid
              ? [
                  { n: "building_number", k: ["PK", "FK"], hl: true },
                  { n: "room_number", k: ["PK"] },
                ]
              : [
                  { n: "room_number", k: ["PK"] },
                  { n: "building_number", k: ["FK"], hl: true },
                ],
          },
        ]}
      />
      <p className="vis-cap" aria-live="polite">
        {solid
          ? txr(
              en,
              "Solid: the parent key becomes part of the child PK. Use it for weak entities and association tables.",
              "เส้นทึบ: key ของ parent เป็นส่วนหนึ่งของ PK ใน child ใช้กับ weak entity และ association table",
            )
          : txr(
              en,
              "Dashed is the default. The FK is an ordinary column and the child keeps its own PK. Labs 1 and 2 use it.",
              "เส้นประเป็นค่าเริ่มต้น FK เป็นคอลัมน์ธรรมดา child มี PK ของตัวเอง lab 1 และ 2 ใช้แบบนี้",
            )}
      </p>
    </div>
  );
}

/* ---------- Company exercise ---------- */

// step: the rule number that introduces the table or column.
const COMPANY = [
  {
    name: "EMPLOYEE",
    step: 1,
    cols: [
      { n: "empno", t: "CHAR(9)", k: ["PK"], s: 1 },
      { n: "fname", t: "VARCHAR(30)", s: 1 },
      { n: "minit", t: "VARCHAR(1)", s: 1 },
      { n: "lname", t: "VARCHAR(30)", s: 1 },
      { n: "address", t: "VARCHAR(200)", s: 1 },
      { n: "bdate", t: "DATE", s: 1 },
      { n: "sex", t: "CHAR(1)", s: 1 },
      { n: "salary", t: "DECIMAL(10,2)", s: 1 },
      {
        n: "supervisor",
        t: "CHAR(9)",
        k: ["FK"],
        s: 4,
        to: "EMPLOYEE",
        toCol: "empno",
      },
      { n: "deptno", t: "INT", k: ["FK", "NN"], s: 4 },
    ],
  },
  {
    name: "DEPARTMENT",
    step: 1,
    cols: [
      { n: "deptno", t: "INT", k: ["PK"], s: 1 },
      { n: "deptname", t: "VARCHAR(25)", s: 1 },
      { n: "mgrstartdate", t: "DATE", s: 3 },
      {
        n: "mgrssn",
        t: "CHAR(9)",
        k: ["FK", "NN"],
        s: 3,
        to: "EMPLOYEE",
        toCol: "empno",
      },
    ],
  },
  {
    name: "PROJECT",
    step: 1,
    cols: [
      { n: "projno", t: "INT", k: ["PK"], s: 1 },
      { n: "projname", t: "VARCHAR(25)", s: 1 },
      { n: "projlocation", t: "VARCHAR(15)", s: 1 },
      { n: "deptno", t: "INT", k: ["FK"], s: 4 },
    ],
  },
  {
    name: "DEPENDENT",
    step: 2,
    cols: [
      { n: "empno", t: "CHAR(9)", k: ["PK", "FK"], s: 2 },
      { n: "dependent_name", t: "VARCHAR(50)", k: ["PK"], s: 2 },
      { n: "sex", t: "CHAR(1)", s: 2 },
      { n: "bdate", t: "DATE", s: 2 },
      { n: "relationship", t: "VARCHAR(15)", s: 2 },
    ],
  },
  {
    name: "WORK_ON",
    step: 5,
    cols: [
      { n: "empno", t: "CHAR(9)", k: ["PK", "FK"], s: 5 },
      { n: "projno", t: "INT", k: ["PK", "FK"], s: 5 },
      { n: "hoursWorked", t: "DECIMAL(5,2)", s: 5 },
    ],
  },
  {
    name: "DEPT_LOCATIONS",
    step: 6,
    cols: [
      { n: "deptno", t: "INT", k: ["PK", "FK"], s: 6 },
      { n: "dlocation", t: "VARCHAR(15)", k: ["PK"], s: 6 },
    ],
  },
];

const COMPANY_STEPS = [
  {
    rule: "Regular entities",
    en: "Each strong entity becomes a table with its simple attributes. name is composite, so it splits into fname, minit, lname. location is multi-valued, so it waits for rule 6.",
    th: "strong entity แต่ละตัวเป็นตารางพร้อม simple attribute name เป็น composite จึงแตกเป็น fname, minit, lname ส่วน location เป็น multi-valued ต้องรอข้อ 6",
  },
  {
    rule: "Weak entity",
    en: "Dependent has no full key of its own. Copy the empno of Employee in and pair it with the partial key dependent_name.",
    th: "Dependent ไม่มี key เต็มของตัวเอง copy empno ของ Employee มารวมกับ partial key คือ dependent_name",
  },
  {
    rule: "1:1 Manages",
    en: "Each department has one manager, but not every employee manages one. Department is mandatory, so it is the child and gets the FK. startDate rides along. No new table.",
    th: "ทุก department มี manager หนึ่งคน แต่พนักงานไม่ได้เป็น manager ทุกคน Department เป็น mandatory จึงเป็น child และได้ FK startDate ติดไปด้วย ไม่มีตารางใหม่",
  },
  {
    rule: "1:* WorksFor, Controls, Supervises",
    en: "FK goes on the many side. WorksFor puts deptno in Employee. Controls puts deptno in Project. Supervises points back at the same table, so supervisor is a self FK.",
    th: "FK อยู่ฝั่ง many WorksFor ใส่ deptno ใน Employee, Controls ใส่ deptno ใน Project, Supervises ชี้กลับตารางเดิม supervisor จึงเป็น self FK",
  },
  {
    rule: "*:* WorksOn",
    en: "A new table. The two FKs form the PK. hoursWorked belongs to the relationship, so it lives here.",
    th: "ตารางใหม่ สอง FK รวมเป็น PK hoursWorked เป็นของ relationship จึงอยู่ที่นี่",
  },
  {
    rule: "Multi-valued location",
    en: "A department has several locations. New table, PK is deptno plus dlocation. That makes 6 tables in all.",
    th: "department มีหลาย location ตารางใหม่ PK คือ deptno กับ dlocation รวมเป็น 6 ตาราง",
  },
];

export function CompanyMapper({ en }) {
  const [step, setStep] = useState(1);
  const s = COMPANY_STEPS[step - 1];
  const shown = COMPANY.filter((t) => t.step <= step);
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a rule", "เลือกข้อ")}
      >
        {COMPANY_STEPS.map((_, i) => (
          <button
            key={i}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={step === i + 1}
            onClick={() => setStep(i + 1)}
          >
            {tx(en, `Rule ${i + 1}`, `ข้อ ${i + 1}`)}
          </button>
        ))}
      </div>
      <p style={{ margin: "0 0 4px", fontWeight: 700 }}>{s.rule}</p>
      <p
        className="vis-cap"
        aria-live="polite"
        style={{ marginTop: 0, marginBottom: "12px" }}
      >
        {txr(en, s.en, s.th)}
      </p>
      <TableGroup
        tables={shown.map((t) => ({
          name: t.name,
          hl: t.step === step || t.cols.some((c) => c.s === step),
          tag: t.step === step ? tx(en, "new", "ใหม่") : undefined,
          cols: t.cols
            .filter((c) => c.s <= step)
            .map((c) => ({ ...c, hl: c.s === step })),
        }))}
      />
      <p className="vis-cap">
        {txr(
          en,
          `${shown.length} of 6 tables so far. Highlighted columns came from this rule.`,
          `ตอนนี้มี ${shown.length} จาก 6 ตาราง คอลัมน์ที่ไฮไลต์มาจากข้อนี้`,
        )}
      </p>
    </div>
  );
}

const LABS = {
  q1: {
    btn: "Lab 1: Customer",
    en: "Referred by is a relationship from Customer to itself. The FK sits on the many side, which is the same table.",
    th: "Referred by เป็น relationship จาก Customer ไปหา Customer เอง FK อยู่ฝั่ง many ซึ่งก็คือตารางเดิม",
    tables: [
      {
        name: "Customer",
        cols: [
          { n: "CustomerID", t: "INT", k: ["PK"] },
          { n: "Fname", t: "VARCHAR(45)" },
          { n: "Lname", t: "VARCHAR(45)" },
          { n: "Gender", t: "CHAR(1)" },
          { n: "Address", t: "VARCHAR(200)" },
          { n: "DateOfBirth", t: "DATE" },
          { n: "FirstDate", t: "DATE" },
          {
            n: "ReferenceID",
            t: "INT",
            k: ["FK", "NN"],
            hl: true,
            to: "Customer",
            toCol: "CustomerID",
          },
        ],
      },
    ],
  },
  q2: {
    btn: "Lab 2: Product",
    en: "Product is on the many side of both relationships, so it holds both FKs. Both mins are 1, so both are NN.",
    th: "Product อยู่ฝั่ง many ของทั้งสอง relationship จึงมีทั้งสอง FK ทั้งสอง min เป็น 1 จึง NN ทั้งคู่",
    tables: [
      {
        name: "Manufacturer",
        cols: [
          { n: "MFID", t: "INT", k: ["PK"] },
          { n: "MFName", t: "VARCHAR(45)" },
          { n: "MFLocation", t: "VARCHAR(200)" },
        ],
      },
      {
        name: "Product",
        hl: true,
        cols: [
          { n: "ProductID", t: "INT", k: ["PK"] },
          { n: "Pname", t: "VARCHAR(45)" },
          { n: "UnitCost", t: "DECIMAL(10,2)" },
          { n: "Manufacturer_MFID", t: "INT", k: ["FK", "NN"], hl: true },
          { n: "ProductType_PTypeID", t: "INT", k: ["FK", "NN"], hl: true },
        ],
      },
      {
        name: "ProductType",
        cols: [
          { n: "PTypeID", t: "INT", k: ["PK"] },
          { n: "PTypeName", t: "VARCHAR(45)" },
        ],
      },
    ],
  },
  q3: {
    btn: "Lab 3: Interview",
    en: "Applicants and Interviewers are *:*, so Interview is a new table that carries interviewDate, InterviewScore and Status. Either key style is accepted. Only keys are shown for the two parents.",
    th: "Applicants กับ Interviewers เป็น *:* จึงมีตาราง Interview ใหม่ที่เก็บ interviewDate, InterviewScore และ Status ใช้ key แบบไหนก็ได้ ตารางพ่อแม่แสดงเฉพาะ key",
    tables: [],
  },
};

export function LabAnswers({ en }) {
  const [k, setK] = useState("q2");
  const [surr, setSurr] = useState(false);
  const c = LABS[k];
  const parents = [
    {
      name: "Applicants",
      cols: [
        { n: "ApplicantID", t: "INT", k: ["PK"] },
        { n: "(other columns)" },
      ],
    },
    {
      name: "Interviewers",
      cols: [
        { n: "InterviewerID", t: "INT", k: ["PK"] },
        { n: "(other columns)" },
      ],
    },
  ];
  const interview = {
    name: "Interview",
    hl: true,
    cols: surr
      ? [
          { n: "InterviewID", t: "INT", k: ["PK"], hl: true },
          { n: "interviewDate", t: "DATE" },
          { n: "InterviewScore", t: "INT" },
          { n: "Status", t: "VARCHAR(15)" },
          { n: "ApplicantID", t: "INT", k: ["FK", "NN"], hl: true },
          { n: "InterviewerID", t: "INT", k: ["FK", "NN"], hl: true },
        ]
      : [
          { n: "ApplicantID", t: "INT", k: ["PK", "FK"], hl: true },
          { n: "InterviewerID", t: "INT", k: ["PK", "FK"], hl: true },
          { n: "interviewDate", t: "DATE" },
          { n: "InterviewScore", t: "INT" },
          { n: "Status", t: "VARCHAR(15)" },
        ],
  };
  const tables = k === "q3" ? [parents[0], interview, parents[1]] : c.tables;
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a lab question", "เลือกข้อ lab")}
      >
        {Object.entries(LABS).map(([key, v]) => (
          <button
            key={key}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={k === key}
            onClick={() => setK(key)}
          >
            {v.btn}
          </button>
        ))}
      </div>
      {k === "q3" && (
        <div
          className="vis-controls"
          role="group"
          aria-label={tx(en, "Key of Interview", "key ของ Interview")}
        >
          <button
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={!surr}
            onClick={() => setSurr(false)}
          >
            Composite PK
          </button>
          <button
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={surr}
            onClick={() => setSurr(true)}
          >
            Surrogate PK
          </button>
        </div>
      )}
      <p
        className="vis-cap"
        aria-live="polite"
        style={{ marginTop: 0, marginBottom: "12px" }}
      >
        {txr(en, c.en, c.th)}
      </p>
      <TableGroup tables={tables} />
    </div>
  );
}

/* ---------- Class 7: specialization and generalization ---------- */

const STAFF_ATTRS = [
  { n: "staffNo", k: ["PK"] },
  { n: "name" },
  { n: "position" },
  { n: "salary" },
];
const SUBS = [
  { id: "Manager", own: ["mgrStartDate", "bonus"] },
  { id: "SalesPersonnel", own: ["salesArea", "carAllowance"] },
  { id: "Secretary", own: ["typingSpeed"] },
];

// Superclass keeps the shared attributes. Each subclass inherits them and adds its own.
export function SubclassTree({ en }) {
  const [sub, setSub] = useState(0);
  const [down, setDown] = useState(true);
  const s = SUBS[sub];
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a direction", "เลือกทิศทาง")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={down}
          onClick={() => setDown(true)}
        >
          Specialization
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!down}
          onClick={() => setDown(false)}
        >
          Generalization
        </button>
      </div>
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a subclass", "เลือก subclass")}
      >
        {SUBS.map((x, i) => (
          <button
            key={x.id}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={sub === i}
            onClick={() => setSub(i)}
          >
            {x.id}
          </button>
        ))}
      </div>
      <div className="vis-two" style={{ alignItems: "center" }}>
        <TableCard
          name={tx(en, "Staff (superclass)", "Staff (superclass)")}
          cols={STAFF_ATTRS}
        />
        <div style={{ display: "grid", gap: "8px", justifyItems: "center" }}>
          {down ? (
            <ArrowDown size={28} aria-hidden="true" />
          ) : (
            <ArrowUp size={28} aria-hidden="true" />
          )}
          <TableCard
            name={`${s.id} (subclass)`}
            hl
            cols={[
              ...STAFF_ATTRS.map((c) => ({
                ...c,
                t: tx(en, "inherited", "สืบทอด"),
              })),
              ...s.own.map((n) => ({ n, hl: true })),
            ]}
          />
        </div>
      </div>
      <p className="vis-cap" aria-live="polite">
        {down
          ? txr(
              en,
              `Specialization: look for what makes ${s.id} different, and give it its own attributes.`,
              `Specialization: หาสิ่งที่ทำให้ ${s.id} ต่างออกไป แล้วให้ attribute ของตัวเอง`,
            )
          : txr(
              en,
              `Generalization: look at what Manager, SalesPersonnel and Secretary share, and lift it up into Staff.`,
              `Generalization: ดูสิ่งที่ Manager, SalesPersonnel และ Secretary มีเหมือนกัน แล้วยกขึ้นไปไว้ที่ Staff`,
            )}
      </p>
    </div>
  );
}

const ALL_STAFF = [
  [
    "SL21",
    "John White",
    "Manager",
    "30000",
    "01/02/95",
    "2000",
    null,
    null,
    null,
  ],
  ["SG37", "Ann Beech", "Assistant", "12000", null, null, null, null, null],
  [
    "SG66",
    "Mary Martinez",
    "Sales Manager",
    "27000",
    null,
    null,
    "SA1A",
    "5000",
    null,
  ],
  ["SA9", "Mary Howe", "Assistant", "9000", null, null, null, null, null],
  ["SL89", "Stuart Stern", "Secretary", "8500", null, null, null, null, "100"],
  [
    "SL31",
    "Robert Chin",
    "Snr Sales Asst",
    "17000",
    null,
    null,
    "SA2B",
    "3700",
    null,
  ],
  [
    "SG5",
    "Susan Brand",
    "Manager",
    "24000",
    "01/06/91",
    "2350",
    null,
    null,
    null,
  ],
];
const ALL_COLS = [
  "staffNo",
  "name",
  "position",
  "salary",
  "mgrStartDate",
  "bonus",
  "salesArea",
  "carAllowance",
  "typingSpeed",
];
const GROUPS = [
  { id: "all", label: "All staff", cols: [0, 1, 2, 3] },
  { id: "mgr", label: "Manager", cols: [4, 5] },
  { id: "sales", label: "SalesPersonnel", cols: [6, 7] },
  { id: "sec", label: "Secretary", cols: [8] },
];

// One wide table for everything: the subclass columns are empty for most rows.
export function AllStaffTable({ en }) {
  const [g, setG] = useState(1);
  const cols = GROUPS[g].cols;
  const nulls = ALL_STAFF.reduce(
    (n, r) => n + r.filter((v) => v === null).length,
    0,
  );
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(
          en,
          "Highlight a group of columns",
          "ไฮไลต์กลุ่มคอลัมน์",
        )}
      >
        {GROUPS.map((x, i) => (
          <button
            key={x.id}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={g === i}
            onClick={() => setG(i)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <div className="tbl-wrap" style={{ margin: 0 }}>
        <table className="dt" style={{ minWidth: "620px" }}>
          <thead>
            <tr>
              {ALL_COLS.map((c, j) => (
                <th
                  key={c}
                  style={
                    cols.includes(j)
                      ? { background: "var(--orange-light)" }
                      : undefined
                  }
                >
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {ALL_STAFF.map((r) => (
              <tr key={r[0]}>
                {r.map((v, j) => (
                  <td
                    key={j}
                    className={cols.includes(j) ? "dt-col" : undefined}
                  >
                    {v === null ? <em>NULL</em> : v}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="vis-cap" aria-live="polite">
        {txr(
          en,
          `${nulls} of ${ALL_STAFF.length * ALL_COLS.length} cells are NULL. Each subclass column is filled only for the rows that belong to it.`,
          `${nulls} จาก ${ALL_STAFF.length * ALL_COLS.length} ช่องเป็น NULL คอลัมน์ของ subclass มีค่าเฉพาะแถวที่อยู่ใน subclass นั้น`,
        )}
      </p>
    </div>
  );
}

/* ---------- Class 7: constraints and mapping ---------- */

const MEMBERS = [
  ["Ann", []],
  ["Bob", ["Manager"]],
  ["Cat", ["SalesPersonnel"]],
  ["Dev", ["Manager", "SalesPersonnel"]],
];

function Pair({ label, a, b, val, set, en }) {
  return (
    <div className="vis-controls" role="group" aria-label={label}>
      <span className="vis-cap" style={{ margin: 0, minWidth: "110px" }}>
        {label}
      </span>
      {[a, b].map((o, i) => (
        <button
          key={o[0]}
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={val === i}
          onClick={() => set(i)}
        >
          {tx(en, o[0], o[1] || o[0])}
        </button>
      ))}
    </div>
  );
}

// Participation x disjoint. Four sample staff show which memberships the label allows.
export function ConstraintPicker({ en }) {
  const [part, setPart] = useState(1);
  const [disj, setDisj] = useState(0);
  const mand = part === 0,
    or = disj === 0;
  const label = `{${mand ? "Mandatory" : "Optional"}, ${or ? "Or" : "And"}}`;
  const verdict = ([, m]) =>
    mand && m.length === 0
      ? tx(en, "breaks: must be in a subclass", "ผิด: ต้องอยู่ใน subclass")
      : or && m.length > 1
        ? tx(en, "breaks: only one subclass", "ผิด: อยู่ได้ subclass เดียว")
        : tx(en, "allowed", "ได้");
  const line = { stroke: "var(--ink)", strokeWidth: 1.5, fill: "none" };
  const sb = (x, name) => (
    <g key={name}>
      <rect
        x={x}
        y="104"
        width="104"
        height="30"
        rx="3"
        fill="var(--card)"
        stroke="var(--ink)"
        strokeWidth="1.5"
      />
      <text x={x + 52} y="123" textAnchor="middle" fontSize="11">
        {name}
      </text>
      <path d={`M${x + 52} 76V104`} {...line} />
    </g>
  );
  return (
    <div className="vis">
      <Pair
        label="Participation"
        a={["Mandatory", "Mandatory"]}
        b={["Optional", "Optional"]}
        val={part}
        set={setPart}
        en={en}
      />
      <Pair
        label="Disjoint"
        a={["Or (disjoint)", "Or (disjoint)"]}
        b={["And (nondisjoint)", "And (nondisjoint)"]}
        val={disj}
        set={setDisj}
        en={en}
      />
      <svg
        viewBox="0 0 360 142"
        role="img"
        aria-label={tx(
          en,
          `Staff with three subclasses, constraint ${label}`,
          `Staff กับสาม subclass constraint ${label}`,
        )}
        style={{
          width: "100%",
          maxWidth: "440px",
          height: "auto",
          display: "block",
          margin: "0 auto",
        }}
      >
        <rect
          x="128"
          y="4"
          width="104"
          height="30"
          rx="3"
          fill="var(--card)"
          stroke="var(--ink)"
          strokeWidth="1.5"
        />
        <text
          x="180"
          y="23"
          textAnchor="middle"
          fontSize="12"
          style={{ fontWeight: 700 }}
        >
          Staff
        </text>
        <path d="M180 34V76" {...line} />
        <path
          d="M172 48L180 34L188 48Z"
          fill="var(--card)"
          stroke="var(--ink)"
          strokeWidth="1.5"
        />
        <path d="M58 76H302" {...line} />
        {sb(6, "Manager")}
        {sb(128, "SalesPersonnel")}
        {sb(250, "Secretary")}
        <text x="196" y="66" fontSize="12" style={{ fontWeight: 700 }}>
          {label}
        </text>
      </svg>
      <Dt
        head={[
          { h: tx(en, "Staff", "Staff") },
          { h: tx(en, "Member of", "อยู่ใน") },
          { h: tx(en, "With this label", "ภายใต้ label นี้") },
        ]}
        rows={MEMBERS.map((m) => [
          m[0],
          m[1].length
            ? m[1].join(" + ")
            : tx(en, "no subclass", "ไม่อยู่ subclass ไหน"),
          verdict(m),
        ])}
        bad={MEMBERS.map((m) => verdict(m).startsWith(en ? "breaks" : "ผิด"))}
      />
      <p className="vis-cap" aria-live="polite">
        {mand
          ? txr(
              en,
              "Mandatory: every staff must be in a subclass.",
              "Mandatory: staff ทุกคนต้องอยู่ใน subclass",
            )
          : txr(
              en,
              "Optional: a staff may be in none.",
              "Optional: staff อาจไม่อยู่ใน subclass ไหนเลย",
            )}{" "}
        {or
          ? txr(en, "Or: at most one subclass.", "Or: อยู่ได้ subclass เดียว")
          : txr(
              en,
              "And: several subclasses at once, like a SalesManager.",
              "And: อยู่ได้หลาย subclass พร้อมกัน เช่น SalesManager",
            )}
      </p>
    </div>
  );
}

const OWNER_TOP = { n: "ownerNo", k: ["PK"] };
const OWNER_OPTS = {
  // key = mandatory?(1/0) + disjoint?(1/0)
  11: {
    opt: 3,
    rel: "Many relations: one for each combined superclass/subclass.",
    th: "หลายตาราง: หนึ่งตารางต่อหนึ่งคู่ superclass กับ subclass",
    tables: [
      {
        name: "PrivateOwner",
        cols: [
          OWNER_TOP,
          { n: "fName" },
          { n: "lName" },
          { n: "address", hl: true },
          { n: "telNo", hl: true },
        ],
      },
      {
        name: "BusinessOwner",
        cols: [
          OWNER_TOP,
          { n: "bName" },
          { n: "bType" },
          { n: "contactName" },
          { n: "address", hl: true },
          { n: "telNo", hl: true },
        ],
      },
    ],
  },
  "01": {
    opt: 4,
    rel: "Many relations: one for the superclass and one for each subclass.",
    th: "หลายตาราง: หนึ่งตารางสำหรับ superclass และหนึ่งตารางต่อ subclass",
    tables: [
      { name: "Owner", cols: [OWNER_TOP, { n: "address" }, { n: "telNo" }] },
      {
        name: "PrivateOwner",
        cols: [
          { ...OWNER_TOP, k: ["PK", "FK"], hl: true },
          { n: "fName" },
          { n: "lName" },
        ],
      },
      {
        name: "BusinessOwner",
        cols: [
          { ...OWNER_TOP, k: ["PK", "FK"], hl: true },
          { n: "bName" },
          { n: "bType" },
          { n: "contactName" },
        ],
      },
    ],
  },
  10: {
    opt: 1,
    rel: "A single relation, with discriminators to tell the type of each row.",
    th: "ตารางเดียว พร้อม discriminator เพื่อบอกประเภทของแต่ละแถว",
    tables: [
      {
        name: "AllOwner",
        cols: [
          OWNER_TOP,
          { n: "address" },
          { n: "telNo" },
          { n: "fName" },
          { n: "lName" },
          { n: "bName" },
          { n: "bType" },
          { n: "contactName" },
          { n: "pOwnerFlag", t: "discriminator", hl: true },
          { n: "bOwnerFlag", t: "discriminator", hl: true },
        ],
      },
    ],
  },
  "00": {
    opt: 2,
    rel: "Two relations: one for the superclass and one for all subclasses, with discriminators.",
    th: "สองตาราง: หนึ่งสำหรับ superclass และหนึ่งสำหรับ subclass ทั้งหมด พร้อม discriminator",
    tables: [
      { name: "Owner", cols: [OWNER_TOP, { n: "address" }, { n: "telNo" }] },
      {
        name: "OwnerDetails",
        cols: [
          { ...OWNER_TOP, k: ["PK", "FK"], hl: true },
          { n: "fName" },
          { n: "lName" },
          { n: "bName" },
          { n: "bType" },
          { n: "contactName" },
          { n: "pOwnerFlag", t: "discriminator", hl: true },
          { n: "bOwnerFlag", t: "discriminator", hl: true },
        ],
      },
    ],
  },
};

// Same Owner / PrivateOwner / BusinessOwner example, four ways to map it.
export function OwnerMapper({ en }) {
  const [part, setPart] = useState(0);
  const [disj, setDisj] = useState(0);
  const mand = part === 0,
    or = disj === 0;
  const o = OWNER_OPTS[`${mand ? 1 : 0}${or ? 1 : 0}`];
  return (
    <div className="vis">
      <Pair
        label="Participation"
        a={["Mandatory", "Mandatory"]}
        b={["Optional", "Optional"]}
        val={part}
        set={setPart}
        en={en}
      />
      <Pair
        label="Disjoint"
        a={["Or (disjoint)", "Or (disjoint)"]}
        b={["And (nondisjoint)", "And (nondisjoint)"]}
        val={disj}
        set={setDisj}
        en={en}
      />
      <p style={{ margin: "4px 0", fontWeight: 700 }}>
        Option {o.opt}:{" "}
        {`{${mand ? "Mandatory" : "Optional"}, ${or ? "Or" : "And"}}`}
      </p>
      <p
        className="vis-cap"
        aria-live="polite"
        style={{ marginTop: 0, marginBottom: "12px" }}
      >
        {txr(en, o.rel, o.th)}
      </p>
      <TableGroup tables={o.tables} />
    </div>
  );
}

/* ---------- Class 7: lab ---------- */

const LAB7 = {
  q1: {
    btn: "Lab 1: Sales",
    en: "Six 1:* lines, so six FKs on the many sides. Each one is NN because the min at the one side is 1.",
    th: "เส้น 1:* หกเส้น จึงมี FK หกตัวที่ฝั่ง many ทุกตัว NN เพราะ min ฝั่ง one เป็น 1",
    tables: [
      { name: "Country", cols: [{ n: "Id", k: ["PK"] }, { n: "Name" }] },
      {
        name: "Shop",
        hl: true,
        cols: [
          { n: "Id", k: ["PK"] },
          { n: "Name" },
          { n: "VAT%" },
          { n: "CountryId", k: ["FK", "NN"], hl: true },
        ],
      },
      {
        name: "Till",
        hl: true,
        cols: [
          { n: "TillNumber", k: ["PK"] },
          { n: "ShopId", k: ["FK", "NN"], hl: true },
        ],
      },
      {
        name: "Person",
        cols: [{ n: "PersonID", k: ["PK"] }, { n: "PersonName" }],
      },
      {
        name: "Product",
        cols: [
          { n: "ProductID", k: ["PK"] },
          { n: "ProductName" },
          { n: "Price" },
        ],
      },
      {
        name: "SalesHeader",
        hl: true,
        cols: [
          { n: "SalesID", k: ["PK"] },
          { n: "DateTime" },
          { n: "AmountCash" },
          { n: "TillNumber", k: ["FK", "NN"], hl: true },
          { n: "PersonID", k: ["FK", "NN"], hl: true },
        ],
      },
      {
        name: "SalesItem",
        hl: true,
        cols: [
          { n: "SalesItemID", k: ["PK"] },
          { n: "Price" },
          { n: "Quantity" },
          { n: "SalesID", k: ["FK", "NN"], hl: true },
          { n: "ProductID", k: ["FK", "NN"], hl: true },
        ],
      },
    ],
  },
  q2: {
    btn: "Lab 2: Orders",
    en: "Persons is {Mandatory, Or}, so it is Option 3: no Persons table. Customers and Staffs each carry the shared columns and a PersonID PK. Billing is 0..1 against Orders, so Billing is the child with a NN UK FK.",
    th: "Persons เป็น {Mandatory, Or} จึงเป็น Option 3 ไม่มีตาราง Persons Customers และ Staffs ถือคอลัมน์ที่ใช้ร่วมกันและมี PersonID เป็น PK Billing เป็น 0..1 เทียบกับ Orders จึงเป็น child ที่มี FK แบบ NN UK",
    tables: [
      {
        name: "Customers",
        hl: true,
        cols: [
          { n: "PersonID", k: ["PK"] },
          { n: "Fname" },
          { n: "Lname" },
          { n: "DOB" },
          { n: "Gender" },
          { n: "Address" },
          { n: "City" },
          { n: "Province" },
          { n: "Occupation", hl: true },
          { n: "Email", hl: true },
          { n: "TelNo", hl: true },
        ],
      },
      {
        name: "Staffs",
        hl: true,
        cols: [
          { n: "PersonID", k: ["PK"] },
          { n: "Fname" },
          { n: "Lname" },
          { n: "DOB" },
          { n: "Gender" },
          { n: "Address" },
          { n: "City" },
          { n: "Province" },
          { n: "Position", hl: true },
          { n: "HireDate", hl: true },
        ],
      },
      {
        name: "Orders",
        cols: [
          { n: "OrderId", k: ["PK"] },
          { n: "OrderDate" },
          { n: "Total" },
          { n: "Status" },
          {
            n: "CustomerID",
            k: ["FK", "NN"],
            hl: true,
            to: "Customers",
            toCol: "PersonID",
          },
          {
            n: "StaffID",
            k: ["FK", "NN"],
            hl: true,
            to: "Staffs",
            toCol: "PersonID",
          },
        ],
      },
      {
        name: "Billing",
        cols: [
          { n: "BillingID", k: ["PK"] },
          { n: "BillingAddress" },
          { n: "OrderId", k: ["FK", "NN", "UK"], hl: true },
        ],
      },
      {
        name: "OrderDetail",
        cols: [
          { n: "OrderDetailId", k: ["PK"] },
          { n: "UnitPrice" },
          { n: "ProductQuantity" },
          { n: "OrderId", k: ["FK", "NN"], hl: true },
          { n: "ProductID", k: ["FK", "NN"], hl: true },
        ],
      },
      {
        name: "Products",
        cols: [
          { n: "ProductID", k: ["PK"] },
          { n: "ProductName" },
          { n: "Price" },
        ],
      },
    ],
  },
};

export function LabAnswers7({ en }) {
  const [k, setK] = useState("q2");
  const c = LAB7[k];
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a lab question", "เลือกข้อ lab")}
      >
        {Object.entries(LAB7).map(([key, v]) => (
          <button
            key={key}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={k === key}
            onClick={() => setK(key)}
          >
            {v.btn}
          </button>
        ))}
      </div>
      <p
        className="vis-cap"
        aria-live="polite"
        style={{ marginTop: 0, marginBottom: "12px" }}
      >
        {txr(en, c.en, c.th)}
      </p>
      <TableGroup tables={c.tables} />
    </div>
  );
}

const UNI = [
  {
    name: "department",
    cols: [
      { n: "dept_code", t: "VARCHAR(10)", k: ["PK"] },
      { n: "dept_name", t: "VARCHAR(80)", k: ["NN", "UK"] },
      { n: "faculty", t: "VARCHAR(80)" },
      { n: "building", t: "VARCHAR(60)" },
      { n: "phone", t: "VARCHAR(15)" },
    ],
  },
  {
    name: "student",
    cols: [
      { n: "student_id", t: "INT", k: ["PK"] },
      { n: "first_name", t: "VARCHAR(50)", k: ["NN"] },
      { n: "last_name", t: "VARCHAR(50)", k: ["NN"] },
      { n: "gender", t: "CHAR(1)", k: ["CK"] },
      { n: "birth_date", t: "DATE" },
      { n: "email", t: "VARCHAR(100)" },
      { n: "phone", t: "VARCHAR(15)" },
      { n: "dept_code", t: "VARCHAR(10)", k: ["FK", "NN"] },
    ],
  },
  {
    name: "instructor",
    cols: [
      { n: "instructor_id", t: "INT", k: ["PK"] },
      { n: "first_name", t: "VARCHAR(50)", k: ["NN"] },
      { n: "last_name", t: "VARCHAR(50)", k: ["NN"] },
      { n: "email", t: "VARCHAR(100)", k: ["NN", "UK"] },
      { n: "academic_rank", t: "VARCHAR(5)", k: ["NN", "CK"] },
      { n: "hire_date", t: "DATE" },
      { n: "dept_code", t: "VARCHAR(10)", k: ["FK", "NN"] },
    ],
  },
  {
    name: "course",
    cols: [
      { n: "course_code", t: "VARCHAR(10)", k: ["PK"] },
      { n: "course_name", t: "VARCHAR(100)", k: ["NN"] },
      { n: "credits", t: "INT", k: ["NN", "CK"] },
      { n: "dept_code", t: "VARCHAR(10)", k: ["FK", "NN"] },
      { n: "instructor_id", t: "INT", k: ["FK", "NN"] },
      {
        n: "prereq_course_code",
        t: "VARCHAR(10)",
        k: ["FK"],
        to: "course",
        toCol: "course_code",
      },
    ],
  },
  {
    name: "enrollment",
    cols: [
      { n: "student_id", t: "INT", k: ["PK", "FK"] },
      { n: "course_code", t: "VARCHAR(10)", k: ["PK", "FK"] },
      { n: "semester", t: "CHAR(1)", k: ["PK", "CK"] },
      { n: "academic_year", t: "INT", k: ["PK"] },
      { n: "enroll_date", t: "DATE", k: ["NN"] },
      { n: "grade", t: "VARCHAR(2)", k: ["CK"] },
    ],
  },
];

const REQS = [
  {
    id: "dname",
    label: "Name required, no duplicates",
    table: "department",
    col: "dept_name",
    en: "Required means NOT NULL. No duplicates means UNIQUE.",
    th: "ต้องมีค่า คือ NOT NULL ห้ามซ้ำ คือ UNIQUE",
    sql: "dept_name VARCHAR(80) NOT NULL,\nCONSTRAINT uq_department_name UNIQUE (dept_name)",
  },
  {
    id: "sdept",
    label: "Student needs a real department",
    table: "student",
    col: "dept_code",
    en: "A FK to department, NOT NULL because every student has one. RESTRICT blocks deleting a department that still has students.",
    th: "FK ไป department และ NOT NULL เพราะนักศึกษาทุกคนมีสาขา RESTRICT กันไม่ให้ลบ department ที่ยังมีนักศึกษา",
    sql: "dept_code VARCHAR(10) NOT NULL,\nCONSTRAINT fk_student_dept FOREIGN KEY (dept_code)\n  REFERENCES department (dept_code)\n  ON DELETE RESTRICT ON UPDATE CASCADE",
  },
  {
    id: "gender",
    label: "Gender is M or F",
    table: "student",
    col: "gender",
    en: "A CHECK on the column. The column itself stays nullable, because the requirement does not make gender mandatory.",
    th: "ใช้ CHECK กับคอลัมน์ คอลัมน์ยังเป็น NULL ได้ เพราะ requirement ไม่ได้บังคับ gender",
    sql: "gender CHAR(1),\nCONSTRAINT ck_student_gender CHECK (gender IN ('M','F'))",
  },
  {
    id: "email",
    label: "Instructor email unique and required",
    table: "instructor",
    col: "email",
    en: "NOT NULL plus UNIQUE. Student email has neither, because the requirement lists none.",
    th: "NOT NULL กับ UNIQUE ส่วน email ของนักศึกษาไม่มีทั้งสองอย่าง เพราะ requirement ไม่ได้ระบุ",
    sql: "email VARCHAR(100) NOT NULL,\nCONSTRAINT uq_instructor_email UNIQUE (email)",
  },
  {
    id: "rank",
    label: "Rank list, default LECT",
    table: "instructor",
    col: "academic_rank",
    en: "A CHECK for the allowed list and a DEFAULT for when nothing is given.",
    th: "CHECK สำหรับรายการที่อนุญาต และ DEFAULT สำหรับตอนที่ไม่ได้ระบุ",
    sql: "academic_rank VARCHAR(5) NOT NULL DEFAULT 'LECT',\nCONSTRAINT ck_instructor_rank CHECK (academic_rank IN\n  ('LECT','ASST','ASSOC','PROF'))",
  },
  {
    id: "credits",
    label: "Credits 1 to 6",
    table: "course",
    col: "credits",
    en: "A range is a CHECK with BETWEEN.",
    th: "ช่วงค่าใช้ CHECK ร่วมกับ BETWEEN",
    sql: "credits INT NOT NULL,\nCONSTRAINT ck_course_credits CHECK (credits BETWEEN 1 AND 6)",
  },
  {
    id: "prereq",
    label: "At most one prerequisite",
    table: "course",
    col: "prereq_course_code",
    en: "A self FK that may be NULL, because many courses have none. If the prerequisite is deleted, SET NULL clears the link.",
    th: "self FK ที่เป็น NULL ได้ เพราะหลายวิชาไม่มี prerequisite ถ้า prerequisite ถูกลบ SET NULL จะเคลียร์ลิงก์",
    sql: "prereq_course_code VARCHAR(10),\nCONSTRAINT fk_course_prereq FOREIGN KEY (prereq_course_code)\n  REFERENCES course (course_code)\n  ON DELETE SET NULL ON UPDATE CASCADE",
  },
  {
    id: "once",
    label: "Same course once per term",
    table: "enrollment",
    col: "academic_year",
    en: "The composite PK does the job. A second row with the same four values is rejected.",
    th: "composite PK ทำหน้าที่นี้ แถวที่สองที่มีสี่ค่าเดียวกันจะถูกปฏิเสธ",
    sql: "CONSTRAINT pk_enrollment PRIMARY KEY\n  (student_id, course_code, semester, academic_year)",
  },
  {
    id: "grade",
    label: "Grade empty at first",
    table: "enrollment",
    col: "grade",
    en: "No NOT NULL, so it stays empty until filled in. The CHECK only runs on values that exist.",
    th: "ไม่ใส่ NOT NULL จึงว่างได้จนกว่าจะกรอก CHECK ทำงานกับค่าที่มีอยู่เท่านั้น",
    sql: "grade VARCHAR(2),\nCONSTRAINT ck_enroll_grade CHECK (grade IN\n  ('A','B+','B','C+','C','D+','D','F','W'))",
  },
  {
    id: "sem",
    label: "Semester is 1, 2 or S",
    table: "enrollment",
    col: "semester",
    en: "A CHECK with a short list. It is also part of the composite PK.",
    th: "CHECK กับรายการสั้น ๆ และเป็นส่วนหนึ่งของ composite PK ด้วย",
    sql: "semester CHAR(1) NOT NULL,\nCONSTRAINT ck_enroll_semester CHECK (semester IN ('1','2','S'))",
  },
];

// A requirement sentence becomes one constraint. reqs: [{ id, label, table, col, en, th, sql }]; table 'all' marks col in every table.
export function ReqLab({ en, reqs, tables }) {
  const [i, setI] = useState(0);
  const r = reqs[i];
  const hitCols = [].concat(r.col);
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a requirement", "เลือก requirement")}
      >
        {reqs.map((x, j) => (
          <button
            key={x.id}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={i === j}
            onClick={() => setI(j)}
          >
            {x.label}
          </button>
        ))}
      </div>
      <p className="vis-cap" aria-live="polite" style={{ marginTop: 0 }}>
        {txr(en, r.en, r.th)}
      </p>
      <pre
        className="sql"
        aria-label={tx(
          en,
          "SQL for this requirement",
          "SQL ของ requirement นี้",
        )}
      >
        {r.sql}
      </pre>
      <TableGroup
        tables={tables.map((t) => {
          const on = r.table === "all" || t.name === r.table;
          return {
            name: t.name,
            hl: on,
            cols: t.cols.map((c) => ({
              ...c,
              hl: on && hitCols.includes(c.n),
            })),
          };
        })}
      />
    </div>
  );
}

export const UniversityLab = ({ en }) => (
  <ReqLab en={en} reqs={REQS} tables={UNI} />
);

/* ---------- Class 8: normalization ---------- */

// Plain table for sample data. colHl: determinant columns, depHl: dependent columns, flag: per-row 'bad' | 'hl' | 'gone'.
function Tbl({
  head,
  rows,
  colHl = [],
  depHl = [],
  flag = [],
  cellHl,
  minW,
  name,
}) {
  return (
    <div className="tbl-wrap" style={{ margin: "0 0 8px" }} data-t={name}>
      <table
        className="dt dt-wide"
        style={minW ? { minWidth: `${minW}px` } : undefined}
      >
        <thead>
          <tr>
            {head.map((c, j) => {
              const h = typeof c === "string" ? { h: c } : c;
              return (
                <th
                  key={j}
                  data-c={h.h}
                  style={
                    colHl.includes(j)
                      ? { background: "var(--orange-light)" }
                      : undefined
                  }
                >
                  {h.h}
                  {h.k && (
                    <>
                      {" "}
                      {h.k.map((k) => (
                        <Chip key={k} k={k} />
                      ))}
                    </>
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={flag[i] ? `dt-${flag[i]}` : ""}>
              {r.map((v, j) => (
                <td
                  key={j}
                  className={
                    colHl.includes(j)
                      ? "dt-col"
                      : depHl.includes(j) || (cellHl && cellHl(i, j))
                        ? "dt-cell"
                        : undefined
                  }
                >
                  {v === null ? <em>NULL</em> : v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const SB = {
  cols: ["staffNo", "sName", "position", "salary", "branchNo", "bAddress"],
  rows: [
    ["SL21", "John White", "Manager", "30000", "B005", "22 Deer Rd, London"],
    ["SG37", "Ann Beech", "Assistant", "12000", "B003", "163 Main St, Glasgow"],
    [
      "SG14",
      "David Ford",
      "Supervisor",
      "18000",
      "B003",
      "163 Main St, Glasgow",
    ],
    ["SA9", "Mary Howe", "Assistant", "9000", "B007", "16 Argyll St, Aberdeen"],
    ["SG5", "Susan Brand", "Manager", "24000", "B003", "163 Main St, Glasgow"],
    ["SL41", "Julie Lee", "Assistant", "9000", "B005", "22 Deer Rd, London"],
  ],
};

const ANOM = {
  insert: {
    btn: "Insert a new branch",
    one: {
      flag: "bad",
      add: [[null, null, null, null, "B009", "(new address)"]],
      en: "A new branch has no staff yet, so staffNo would be NULL. staffNo is the PK, so the row is not allowed.",
      th: "branch ใหม่ยังไม่มี staff staffNo จึงเป็น NULL แต่ staffNo เป็น PK จึงเพิ่มแถวนี้ไม่ได้",
    },
    two: {
      en: "The branch goes into Branch by itself. Staff is not touched.",
      th: "branch เข้าไปอยู่ในตาราง Branch เลย ตาราง Staff ไม่ต้องแตะ",
    },
  },
  del: {
    btn: "Delete staff SA9",
    one: {
      en: "SA9 was the only staff of B007. Deleting the row also deletes the only copy of the B007 address.",
      th: "SA9 เป็น staff คนเดียวของ B007 ลบแถวนี้แล้ว address ของ B007 ซึ่งมีที่เดียวก็หายไปด้วย",
    },
    two: {
      en: "Only the Staff row goes. B007 and its address stay in Branch.",
      th: "หายแค่แถวใน Staff ส่วน B007 และ address ยังอยู่ใน Branch",
    },
  },
  mod: {
    btn: "Change the B003 address",
    one: {
      en: "The address is stored three times. All three rows must change. Miss one and the data disagrees with itself.",
      th: "address ถูกเก็บสามที่ ต้องแก้ทั้งสามแถว ถ้าพลาดไปหนึ่งแถว ข้อมูลจะขัดกันเอง",
    },
    two: {
      en: "The address is stored once, in Branch. One change is enough.",
      th: "address เก็บที่เดียวใน Branch แก้ครั้งเดียวพอ",
    },
  },
};

// The three update anomalies on StaffBranch, and how two tables avoid them.
export function AnomalyDemo({ en }) {
  const [k, setK] = useState("del");
  const [two, setTwo] = useState(false);
  const a = ANOM[k],
    c = two ? a.two : a.one;
  const branches = [
    ["B005", "22 Deer Rd, London"],
    ["B007", "16 Argyll St, Aberdeen"],
    ["B003", "163 Main St, Glasgow"],
  ];
  const staff = SB.rows.map((r) => r.slice(0, 5));
  let rows = SB.rows,
    flag = SB.rows.map(() => "");
  if (!two) {
    if (k === "insert") {
      rows = [...rows, ...a.one.add];
      flag = [...flag, "bad"];
    }
    if (k === "del")
      flag = SB.rows.map((r) =>
        r[0] === "SA9" ? "gone" : r[4] === "B007" ? "bad" : "",
      );
    if (k === "mod") flag = SB.rows.map((r) => (r[4] === "B003" ? "hl" : ""));
  }
  const bRows =
    k === "insert" ? [...branches, ["B009", "(new address)"]] : branches;
  const bFlag = bRows.map((r) =>
    (k === "insert" && r[0] === "B009") ||
    (k === "del" && r[0] === "B007") ||
    (k === "mod" && r[0] === "B003")
      ? "hl"
      : "",
  );
  const sRows = k === "del" ? staff : staff;
  const sFlag = staff.map((r) => (k === "del" && r[0] === "SA9" ? "gone" : ""));
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose an operation", "เลือกการกระทำ")}
      >
        {Object.entries(ANOM).map(([key, v]) => (
          <button
            key={key}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={k === key}
            onClick={() => setK(key)}
          >
            {v.btn}
          </button>
        ))}
      </div>
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a design", "เลือกดีไซน์")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!two}
          onClick={() => setTwo(false)}
        >
          {tx(en, "One table: StaffBranch", "ตารางเดียว: StaffBranch")}
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={two}
          onClick={() => setTwo(true)}
        >
          {tx(en, "Two tables: Branch + Staff", "สองตาราง: Branch + Staff")}
        </button>
      </div>
      {two ? (
        <LinkBox
          links={[
            {
              from: ["Staff", "branchNo"],
              to: ["Branch", "branchNo"],
              mn: 1,
              mx: "n",
            },
          ]}
        >
          <div>
            <p className="vis-cap" style={{ margin: "0 0 6px" }}>
              <strong>Branch</strong>
            </p>
            <Tbl
              name="Branch"
              head={[{ h: "branchNo", k: ["PK"] }, "bAddress"]}
              rows={bRows}
              flag={bFlag}
            />
          </div>
          <div>
            <p className="vis-cap" style={{ margin: "0 0 6px" }}>
              <strong>Staff</strong>
            </p>
            <Tbl
              name="Staff"
              head={[
                { h: "staffNo", k: ["PK"] },
                "sName",
                "position",
                "salary",
                { h: "branchNo", k: ["FK"] },
              ]}
              rows={sRows}
              flag={sFlag}
            />
          </div>
        </LinkBox>
      ) : (
        <Tbl head={SB.cols} rows={rows} flag={flag} minW={560} />
      )}
      <p className="vis-cap" aria-live="polite">
        {txr(en, c.en, c.th)}
      </p>
    </div>
  );
}

const SB_DATA = SB;
const PROJ_DATA = {
  cols: [
    "proj_num",
    "proj_name",
    "emp_num",
    "emp_name",
    "job_id",
    "job_name",
    "chg_dollar_hour",
    "hours",
  ],
  rows: [
    [
      "15",
      "EVERGREEN",
      "103",
      "Mary Howe",
      "SA",
      "Systems Analyst",
      "94.5",
      "23.8",
    ],
    [
      "15",
      "EVERGREEN",
      "101",
      "David Ford",
      "DD",
      "Database Designer",
      "105",
      "19.4",
    ],
    [
      "15",
      "EVERGREEN",
      "105",
      "Ann Beech",
      "DD",
      "Database Designer",
      "105",
      "35.7",
    ],
    [
      "15",
      "EVERGREEN",
      "106",
      "Susan Brand",
      "PROG",
      "Programmer",
      "35.75",
      "12.6",
    ],
    [
      "18",
      "SAVE THE PLANET",
      "114",
      "Jame White",
      "GS",
      "General Support",
      "18",
      "44",
    ],
    [
      "18",
      "SAVE THE PLANET",
      "118",
      "Julie Lee",
      "SA",
      "Systems Analyst",
      "94.5",
      "23.6",
    ],
    [
      "18",
      "SAVE THE PLANET",
      "104",
      "Carol Farrel",
      "AD",
      "Applications Designer",
      "48.5",
      "23.6",
    ],
    [
      "22",
      "STAR",
      "105",
      "Ann Beech",
      "DD",
      "Database Designer",
      "105",
      "45.3",
    ],
    [
      "22",
      "STAR",
      "104",
      "Carol Farrel",
      "AD",
      "Applications Designer",
      "48.5",
      "33.1",
    ],
    ["22", "STAR", "106", "Susan Brand", "PROG", "Programmer", "35.75", "30.4"],
  ],
};
export const FD_SETS = { sb: SB_DATA, proj: PROJ_DATA };

// Does det -> dep hold in the rows? Returns the rows that break it.
function fdBreaks(rows, cols, det, dep) {
  const di = det.map((c) => cols.indexOf(c)),
    pi = cols.indexOf(dep);
  const groups = new Map();
  rows.forEach((r, i) => {
    const key = di.map((j) => r[j]).join("\u0001");
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(i);
  });
  const bad = new Set();
  groups.forEach((idx) => {
    if (new Set(idx.map((i) => rows[i][pi])).size > 1)
      idx.forEach((i) => bad.add(i));
  });
  return bad;
}

// Pick a determinant and a dependent attribute. The sample data says whether the FD holds.
export function FdTester({ en, set = "sb", start = [["position"], "salary"] }) {
  const { cols, rows } = FD_SETS[set];
  const [det, setDet] = useState(start[0]);
  const [dep, setDep] = useState(start[1]);
  const toggle = (c) =>
    setDet((d) => (d.includes(c) ? d.filter((x) => x !== c) : [...d, c]));
  const pickDep = (c) => {
    setDep(c);
    setDet((d) => d.filter((x) => x !== c));
  };
  const bad = det.length ? fdBreaks(rows, cols, det, dep) : new Set();
  const holds = det.length > 0 && bad.size === 0;
  let sub = null;
  if (holds && det.length > 1) {
    for (let m = 1; m < (1 << det.length) - 1 && !sub; m++) {
      const s = det.filter((_, i) => m & (1 << i));
      if (fdBreaks(rows, cols, s, dep).size === 0) sub = s;
    }
  }
  const lhs = det.join(", ");
  let msg;
  if (!det.length)
    msg = tx(
      en,
      "Pick at least one determinant.",
      "เลือก determinant อย่างน้อยหนึ่งตัว",
    );
  else if (!holds)
    msg = tx(
      en,
      `${lhs} → ${dep} does not hold. The highlighted rows share ${lhs} but differ in ${dep}.`,
      `${lhs} → ${dep} ไม่เป็นจริง แถวที่ไฮไลต์มี ${lhs} เหมือนกันแต่ ${dep} ต่างกัน`,
    );
  else if (sub)
    msg = tx(
      en,
      `${lhs} → ${dep} holds, but it is partial: ${sub.join(", ")} alone already determines ${dep}.`,
      `${lhs} → ${dep} เป็นจริง แต่เป็น partial เพราะ ${sub.join(", ")} ตัวเดียวก็กำหนด ${dep} ได้แล้ว`,
    );
  else
    msg = tx(
      en,
      `${lhs} → ${dep} holds in this sample${det.length > 1 ? ", and it is full: drop any attribute and it breaks" : ""}.`,
      `${lhs} → ${dep} เป็นจริงในข้อมูลตัวอย่าง${det.length > 1 ? " และเป็น full: ตัด attribute ใดออกก็ไม่จริง" : ""}`,
    );
  const ci = det.map((c) => cols.indexOf(c));
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(
          en,
          "Determinant, pick one or more",
          "determinant เลือกได้หลายตัว",
        )}
      >
        <span className="vis-cap" style={{ margin: 0, minWidth: "96px" }}>
          {tx(en, "Determinant", "Determinant")}
        </span>
        {cols.map((c) => (
          <button
            key={c}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={det.includes(c)}
            disabled={c === dep}
            onClick={() => toggle(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Dependent, pick one", "dependent เลือกหนึ่งตัว")}
      >
        <span className="vis-cap" style={{ margin: 0, minWidth: "96px" }}>
          {tx(en, "Dependent", "Dependent")}
        </span>
        {cols.map((c) => (
          <button
            key={c}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={dep === c}
            onClick={() => pickDep(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <Tbl
        head={cols}
        rows={rows}
        colHl={ci}
        depHl={[cols.indexOf(dep)]}
        flag={rows.map((_, i) => (bad.has(i) ? "bad" : ""))}
        minW={set === "proj" ? 640 : 560}
      />
      <p style={{ margin: "4px 0", fontWeight: 600 }} aria-live="polite">
        {msg}
      </p>
      <p className="vis-cap">
        {txr(
          en,
          "This only checks the sample. A real FD holds for all possible data, so also ask what the attributes mean.",
          "ตรวจได้แค่ข้อมูลตัวอย่าง FD จริงต้องเป็นจริงกับข้อมูลทุกแบบ จึงต้องถามด้วยว่า attribute หมายถึงอะไร",
        )}
      </p>
    </div>
  );
}

const DEP_TYPES = {
  full: {
    btn: "Full",
    en: "The determinant needs all its attributes. Neither clientNo nor propertyNo alone gives the rent dates.",
    th: "determinant ต้องใช้ครบทุก attribute clientNo หรือ propertyNo อย่างเดียวบอกวันเช่าไม่ได้",
  },
  partial: {
    btn: "Partial",
    en: "clientNo alone already gives cName. So cName depends on part of the key.",
    th: "clientNo ตัวเดียวก็ให้ cName ได้แล้ว cName จึงขึ้นกับแค่บางส่วนของ key",
  },
  transitive: {
    btn: "Transitive",
    en: "staffNo gives branchNo, and branchNo gives bAddress. So bAddress depends on staffNo only through branchNo.",
    th: "staffNo ให้ branchNo และ branchNo ให้ bAddress bAddress จึงขึ้นกับ staffNo ผ่าน branchNo เท่านั้น",
  },
};

// Three kinds of dependency, drawn as boxes and arrows.
export function DependencyTypes({ en }) {
  const id = useId();
  const [k, setK] = useState("partial");
  const box = (x, y, w, label, on) => (
    <g key={label + x}>
      <rect
        x={x}
        y={y}
        width={w}
        height="34"
        rx="6"
        fill={on ? "var(--orange-dark)" : "var(--card)"}
        stroke="var(--orange-dark)"
        strokeWidth="1.5"
      />
      <text
        x={x + w / 2}
        y={y + 21}
        textAnchor="middle"
        fontSize="12"
        style={{ fontWeight: 700, fill: on ? "var(--card)" : "var(--ink)" }}
      >
        {label}
      </text>
    </g>
  );
  const arrow = (d) => (
    <path
      d={d}
      stroke="var(--ink)"
      strokeWidth="1.5"
      fill="none"
      markerEnd={`url(#${id})`}
    />
  );
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(
          en,
          "Choose a kind of dependency",
          "เลือกชนิด dependency",
        )}
      >
        {Object.entries(DEP_TYPES).map(([key, v]) => (
          <button
            key={key}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={k === key}
            onClick={() => setK(key)}
          >
            {v.btn}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 360 120"
        role="img"
        aria-label={tx(en, DEP_TYPES[k].en, DEP_TYPES[k].th)}
        style={{
          width: "100%",
          maxWidth: "460px",
          height: "auto",
          display: "block",
          margin: "0 auto",
        }}
      >
        <defs>
          <marker
            id={id}
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto"
          >
            <path d="M0 0L10 5L0 10z" fill="var(--ink)" />
          </marker>
        </defs>
        {k === "full" && (
          <g>
            {box(8, 43, 150, "clientNo, propertyNo", true)}
            {arrow("M158 60H202")}
            {box(206, 43, 146, "rentStart, rentFinish")}
          </g>
        )}
        {k === "partial" && (
          <g>
            {box(8, 14, 84, "clientNo", true)}
            {box(100, 14, 90, "propertyNo")}
            {box(246, 14, 106, "cName")}
            <path
              d="M8 56H190V48"
              stroke="var(--ink-soft)"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="4 3"
            />
            <text x="99" y="74" textAnchor="middle" fontSize="11">
              {tx(en, "the key", "key")}
            </text>
            {arrow("M92 31H242")}
          </g>
        )}
        {k === "transitive" && (
          <g>
            {box(8, 52, 84, "staffNo", true)}
            {box(138, 52, 84, "branchNo")}
            {box(268, 52, 84, "bAddress")}
            {arrow("M92 69H134")}
            {arrow("M222 69H264")}
            <path
              d="M50 52V22H310V48"
              stroke="var(--ink)"
              strokeWidth="1.5"
              fill="none"
              strokeDasharray="4 3"
              markerEnd={`url(#${id})`}
            />
            <text x="180" y="16" textAnchor="middle" fontSize="11">
              {tx(
                en,
                "staffNo → bAddress, only via branchNo",
                "staffNo → bAddress ผ่าน branchNo เท่านั้น",
              )}
            </text>
          </g>
        )}
      </svg>
      <p className="vis-cap" aria-live="polite">
        {txr(en, DEP_TYPES[k].en, DEP_TYPES[k].th)}
      </p>
    </div>
  );
}

const KEY_SETS = {
  sb: {
    btn: "StaffBranch",
    attrs: ["staffNo", "sName", "position", "salary", "branchNo", "bAddress"],
    fds: [
      [["staffNo"], ["sName", "position", "salary", "branchNo", "bAddress"]],
      [["branchNo"], ["bAddress"]],
      [["bAddress"], ["branchNo"]],
      [["branchNo", "position"], ["salary"]],
      [["bAddress", "position"], ["salary"]],
    ],
  },
  sample: {
    btn: "Sample (A to E)",
    attrs: ["A", "B", "C", "D", "E"],
    fds: [
      [["A"], ["C"]],
      [["C"], ["A"]],
      [["B"], ["D"]],
      [["A", "B"], ["E"]],
    ],
  },
  patient: {
    btn: "PatientMedication",
    attrs: [
      "PatientNumber",
      "FullName",
      "WardNumber",
      "WardName",
      "BedNumber",
      "DrugNumber",
      "Name",
      "Description",
      "Dosage",
      "MethodOfAdmin",
      "UnitsPerDay",
      "StartDate",
      "FinishDate",
    ],
    fds: [
      [["PatientNumber"], ["FullName", "WardNumber", "WardName", "BedNumber"]],
      [["WardNumber"], ["WardName"]],
      [["DrugNumber"], ["Name", "Description", "Dosage", "MethodOfAdmin"]],
      [
        ["PatientNumber", "DrugNumber", "StartDate"],
        ["UnitsPerDay", "FinishDate"],
      ],
      [
        ["PatientNumber", "DrugNumber", "StartDate", "FinishDate"],
        ["UnitsPerDay"],
      ],
    ],
  },
};

function closure(start, fds) {
  const got = new Set(start);
  for (let go = true; go; ) {
    go = false;
    fds.forEach(([l, r]) => {
      if (l.every((a) => got.has(a)) && r.some((a) => !got.has(a))) {
        r.forEach((a) => got.add(a));
        go = true;
      }
    });
  }
  return got;
}

// Pick a determinant from the FD list. Its closure shows what it determines. Covering everything makes it a key.
export function KeyFinder({ en, only = ["sb", "sample"] }) {
  const [set, setSet] = useState(only[0]);
  const [i, setI] = useState(0);
  const s = KEY_SETS[set];
  const dets = [];
  s.fds.forEach(([l]) => {
    if (!dets.some((d) => d.join() === l.join())) dets.push(l);
  });
  const sel = dets[Math.min(i, dets.length - 1)];
  const got = closure(sel, s.fds);
  const all = s.attrs.every((a) => got.has(a));
  const shorter =
    all &&
    sel.length > 1 &&
    sel.some(
      (_, m) =>
        closure(
          sel.filter((_, n) => n !== m),
          s.fds,
        ).size === s.attrs.length,
    );
  const missing = s.attrs.filter((a) => !got.has(a));
  return (
    <div className="vis">
      {only.length > 1 && (
        <div
          className="vis-controls"
          role="group"
          aria-label={tx(en, "Choose a relation", "เลือก relation")}
        >
          {only.map((key) => (
            <button
              key={key}
              type="button"
              className="hero-chip vis-btn"
              aria-pressed={set === key}
              onClick={() => {
                setSet(key);
                setI(0);
              }}
            >
              {KEY_SETS[key].btn}
            </button>
          ))}
        </div>
      )}
      <ol
        style={{ margin: "0 0 10px", paddingLeft: "22px", fontSize: "0.9rem" }}
      >
        {s.fds.map(([l, r], n) => (
          <li key={n}>
            {l.join(", ")} → {r.join(", ")}
          </li>
        ))}
      </ol>
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a determinant", "เลือก determinant")}
      >
        {dets.map((d, n) => (
          <button
            key={n}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={i === n}
            onClick={() => setI(n)}
          >
            {d.join(", ")}
          </button>
        ))}
      </div>
      <div
        style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}
        aria-label={tx(
          en,
          "Attributes this determinant reaches",
          "attribute ที่ determinant นี้ไปถึง",
        )}
      >
        {s.attrs.map((a) => (
          <span
            key={a}
            className={`chip ${got.has(a) ? "chip-pk" : "chip-nn"}`}
            style={{ fontSize: "12px", padding: "5px 8px" }}
          >
            {a}
          </span>
        ))}
      </div>
      <p style={{ margin: "10px 0 4px", fontWeight: 600 }} aria-live="polite">
        {all
          ? tx(
              en,
              `${sel.join(", ")} reaches all ${s.attrs.length} attributes: a candidate key.`,
              `${sel.join(", ")} ไปถึงครบทั้ง ${s.attrs.length} attribute: เป็น candidate key`,
            )
          : tx(
              en,
              `Not a key. It misses ${missing.join(", ")}.`,
              `ไม่ใช่ key ขาด ${missing.join(", ")}`,
            )}
        {shorter &&
          tx(
            en,
            " A shorter set already works, so this one is not minimal.",
            " มีชุดที่สั้นกว่าใช้ได้อยู่แล้ว จึงไม่ minimal",
          )}
      </p>
      <p className="vis-cap">
        {txr(
          en,
          "Filled = determined. Grey = not reached. A key must reach every attribute. Among candidates, the shortest becomes the PK.",
          "สีเข้ม = ถูกกำหนดได้ สีเทา = ไปไม่ถึง key ต้องไปถึงทุก attribute ในหมู่ candidate เลือกตัวที่สั้นที่สุดเป็น PK",
        )}
      </p>
    </div>
  );
}

const CR_COLS = [
  "clientNo",
  "cName",
  "propertyNo",
  "pAddress",
  "rentStart",
  "rentFinish",
  "rent",
  "ownerNo",
  "oName",
];
const CR_UNF = [
  [
    "CR76",
    "John Kay",
    "PG4",
    "6 Lawrence St, Glasgow",
    "1-Jul-12",
    "31-Aug-13",
    "350",
    "CO40",
    "Tina Murphy",
  ],
  [
    "",
    "",
    "PG16",
    "5 Novar Dr, Glasgow",
    "1-Sep-13",
    "1-Sep-14",
    "450",
    "CO93",
    "Tony Shaw",
  ],
  [
    "CR56",
    "Aline Stewart",
    "PG4",
    "6 Lawrence St, Glasgow",
    "1-Sep-11",
    "10-Jun-12",
    "350",
    "CO40",
    "Tina Murphy",
  ],
  [
    "",
    "",
    "PG36",
    "2 Manor Rd, Glasgow",
    "10-Oct-12",
    "1-Dec-13",
    "375",
    "CO93",
    "Tony Shaw",
  ],
  [
    "",
    "",
    "PG16",
    "5 Novar Dr, Glasgow",
    "1-Nov-14",
    "10-Aug-15",
    "450",
    "CO93",
    "Tony Shaw",
  ],
];
const CR_FLAT = CR_UNF.map((r, i) =>
  r[0]
    ? r
    : [
        i === 1 ? "CR76" : "CR56",
        i === 1 ? "John Kay" : "Aline Stewart",
        ...r.slice(2),
      ],
);
// 1NF order from the slides: key columns first.
const CR_1NF_COLS = [
  "clientNo",
  "propertyNo",
  "cName",
  "pAddress",
  "rentStart",
  "rentFinish",
  "rent",
  "ownerNo",
  "oName",
];
const CR_1NF = CR_FLAT.map((r) => [
  r[0],
  r[2],
  r[1],
  r[3],
  r[4],
  r[5],
  r[6],
  r[7],
  r[8],
]);

// UNF has a repeating group. Method 1 repeats the key. Method 2 moves the group to a new table.
export function UnfTo1nf({ en }) {
  const [m, setM] = useState(1);
  return (
    <div className="vis">
      <p className="vis-cap" style={{ margin: "0 0 6px" }}>
        <strong>ClientRental</strong>{" "}
        {txr(
          en,
          "(UNF: the shaded columns repeat for one client)",
          "(UNF: คอลัมน์สีเข้มซ้ำสำหรับลูกค้าหนึ่งคน)",
        )}
      </p>
      <Tbl
        head={CR_COLS}
        rows={CR_UNF}
        colHl={[2, 3, 4, 5, 6, 7, 8]}
        minW={760}
      />
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a method", "เลือกวิธี")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={m === 1}
          onClick={() => setM(1)}
        >
          {tx(en, "Method 1: flatten", "วิธี 1: flatten")}
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={m === 2}
          onClick={() => setM(2)}
        >
          {tx(en, "Method 2: new table", "วิธี 2: ตารางใหม่")}
        </button>
      </div>
      {m === 1 ? (
        <>
          <Tbl
            head={CR_COLS}
            rows={CR_FLAT}
            cellHl={(i, j) => j < 2 && !CR_UNF[i][0]}
            minW={760}
          />
          <p className="vis-cap" aria-live="polite">
            {txr(
              en,
              "Fill the empty cells by repeating the client data. Every cell now holds one value. The shaded cells are the copies.",
              "เติมช่องว่างด้วยการทำซ้ำข้อมูลลูกค้า ทุกช่องมีค่าเดียว ช่องที่ไฮไลต์คือส่วนที่ copy มา",
            )}
          </p>
        </>
      ) : (
        <>
          <LinkBox
            style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2.4fr)" }}
            links={[
              {
                from: ["Rental", "clientNo"],
                to: ["Client", "clientNo"],
                mn: 1,
                mx: "n",
              },
            ]}
          >
            <Tbl
              name="Client"
              head={[{ h: "clientNo", k: ["PK"] }, "cName"]}
              rows={[
                ["CR76", "John Kay"],
                ["CR56", "Aline Stewart"],
              ]}
            />
            <Tbl
              name="Rental"
              head={[
                { h: "clientNo", k: ["FK"] },
                "propertyNo",
                "pAddress",
                "rentStart",
                "rentFinish",
                "rent",
                "ownerNo",
                "oName",
              ]}
              rows={CR_FLAT.map((r) => [r[0], ...r.slice(2)])}
              minW={640}
            />
          </LinkBox>
          <p className="vis-cap" aria-live="polite">
            {txr(
              en,
              "Move the repeating group to a new table and carry the original key with it. It is the same rule as a multi-valued attribute in logical design.",
              "ย้าย repeating group ไปตารางใหม่ พร้อมพา key เดิมไปด้วย เป็นกฎเดียวกับ multi-valued attribute ตอน logical design",
            )}
          </p>
        </>
      )}
    </div>
  );
}

const CR_FDS = [
  {
    id: "fd1",
    det: ["clientNo", "propertyNo"],
    dep: ["rentStart", "rentFinish"],
    tag: "Primary key",
    en: "Full dependency on the whole key.",
    th: "dependency เต็มต่อทั้ง key",
  },
  {
    id: "fd2",
    det: ["clientNo"],
    dep: ["cName"],
    tag: "Partial",
    en: "Only clientNo is needed. Partial dependency.",
    th: "ใช้แค่ clientNo จึงเป็น partial dependency",
  },
  {
    id: "fd3",
    det: ["propertyNo"],
    dep: ["pAddress", "rent", "ownerNo", "oName"],
    tag: "Partial",
    en: "Only propertyNo is needed. Partial dependency.",
    th: "ใช้แค่ propertyNo จึงเป็น partial dependency",
  },
  {
    id: "fd4",
    det: ["ownerNo"],
    dep: ["oName"],
    tag: "Transitive",
    en: "oName depends on ownerNo, not on the key. That is for 3NF.",
    th: "oName ขึ้นกับ ownerNo ไม่ใช่ key นี่เป็นเรื่องของ 3NF",
  },
  {
    id: "fd5",
    det: ["clientNo", "rentStart"],
    dep: ["propertyNo", "pAddress", "rentFinish", "rent", "ownerNo", "oName"],
    tag: "Candidate key",
    en: "Another way to identify a rental. A candidate key.",
    th: "อีกวิธีระบุการเช่า เป็น candidate key",
  },
  {
    id: "fd6",
    det: ["propertyNo", "rentStart"],
    dep: ["clientNo", "cName", "rentFinish"],
    tag: "Candidate key",
    en: "A third way to identify a rental. A candidate key.",
    th: "วิธีที่สามในการระบุการเช่า เป็น candidate key",
  },
];

// 1NF to 2NF: find the partial dependencies, then move them out with a copy of their determinant.
export function To2nf({ en }) {
  const [i, setI] = useState(1);
  const [done, setDone] = useState(false);
  const f = CR_FDS[i];
  const col = (c) => CR_1NF_COLS.indexOf(c);
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a view", "เลือกมุมมอง")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!done}
          onClick={() => setDone(false)}
        >
          1NF ClientRental
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={done}
          onClick={() => setDone(true)}
        >
          2NF
        </button>
      </div>
      {!done ? (
        <>
          <div
            className="vis-controls"
            role="group"
            aria-label={tx(en, "Choose a dependency", "เลือก dependency")}
          >
            {CR_FDS.map((x, n) => (
              <button
                key={x.id}
                type="button"
                className="hero-chip vis-btn"
                aria-pressed={i === n}
                onClick={() => setI(n)}
              >
                {x.id}: {x.tag}
              </button>
            ))}
          </div>
          <Tbl
            head={[
              { h: "clientNo", k: ["PK"] },
              { h: "propertyNo", k: ["PK"] },
              ...CR_1NF_COLS.slice(2),
            ]}
            rows={CR_1NF}
            colHl={f.det.map(col)}
            depHl={f.dep.map(col)}
            minW={760}
          />
          <p style={{ margin: "4px 0", fontWeight: 600 }} aria-live="polite">
            {f.id}: {f.det.join(", ")} → {f.dep.join(", ")}
          </p>
          <p className="vis-cap">{txr(en, f.en, f.th)}</p>
        </>
      ) : (
        <>
          <LinkBox
            links={[
              {
                from: ["Rental", "clientNo"],
                to: ["Client", "clientNo"],
                mn: 1,
                mx: "n",
                solid: true,
              },
              {
                from: ["Rental", "propertyNo"],
                to: ["PropertyOwner", "propertyNo"],
                mn: 1,
                mx: "n",
                solid: true,
              },
            ]}
          >
            <div>
              <p className="vis-cap" style={{ margin: "0 0 6px" }}>
                <strong>Client</strong> (fd2)
              </p>
              <Tbl
                name="Client"
                head={[{ h: "clientNo", k: ["PK"] }, "cName"]}
                rows={[
                  ["CR76", "John Kay"],
                  ["CR56", "Aline Stewart"],
                ]}
              />
            </div>
            <div>
              <p className="vis-cap" style={{ margin: "0 0 6px" }}>
                <strong>Rental</strong> (fd1)
              </p>
              <Tbl
                name="Rental"
                head={[
                  { h: "clientNo", k: ["PK", "FK"] },
                  { h: "propertyNo", k: ["PK", "FK"] },
                  "rentStart",
                  "rentFinish",
                ]}
                rows={CR_1NF.map((r) => [r[0], r[1], r[4], r[5]])}
                minW={300}
              />
            </div>
            <div>
              <p className="vis-cap" style={{ margin: "0 0 6px" }}>
                <strong>PropertyOwner</strong> (fd3, fd4)
              </p>
              <Tbl
                name="PropertyOwner"
                head={[
                  { h: "propertyNo", k: ["PK"] },
                  "pAddress",
                  "rent",
                  "ownerNo",
                  "oName",
                ]}
                rows={[
                  [
                    "PG4",
                    "6 Lawrence St, Glasgow",
                    "350",
                    "CO40",
                    "Tina Murphy",
                  ],
                  ["PG16", "5 Novar Dr, Glasgow", "450", "CO93", "Tony Shaw"],
                  ["PG36", "2 Manor Rd, Glasgow", "375", "CO93", "Tony Shaw"],
                ]}
                minW={480}
              />
            </div>
          </LinkBox>
          <p className="vis-cap" aria-live="polite">
            {txr(
              en,
              "Each partial dependency moved out with a copy of its determinant. fd4 travels with fd3. Rental keeps both PK columns as FKs.",
              "partial dependency แต่ละตัวย้ายออกพร้อม copy ของ determinant fd4 ตามไปกับ fd3 Rental เก็บสองคอลัมน์ PK เป็น FK",
            )}
          </p>
        </>
      )}
    </div>
  );
}

const LEVELS = [
  { id: "1NF", boxes: ["ClientRental"] },
  { id: "2NF", boxes: ["Client", "Rental", "PropertyOwner"] },
  { id: "3NF", boxes: ["Client", "Rental", "PropertyForRent", "Owner"] },
];

// 2NF to 3NF: ownerNo -> oName is transitive on propertyNo, so Owner moves out. Then the whole decomposition.
export function To3nf({ en }) {
  const [split, setSplit] = useState(false);
  const [lv, setLv] = useState(2);
  const props = [
    ["PG4", "6 Lawrence St, Glasgow", "350", "CO40"],
    ["PG16", "5 Novar Dr, Glasgow", "450", "CO93"],
    ["PG36", "2 Manor Rd, Glasgow", "375", "CO93"],
  ];
  const line = { stroke: "var(--ink)", strokeWidth: 1.5, fill: "none" };
  const node = (x, y, w, label, on) => (
    <g key={label + y}>
      <rect
        x={x}
        y={y}
        width={w}
        height="28"
        rx="6"
        fill={on ? "var(--orange-dark)" : "var(--card)"}
        stroke="var(--orange-dark)"
        strokeWidth="1.5"
      />
      <text
        x={x + w / 2}
        y={y + 18}
        textAnchor="middle"
        fontSize="11"
        style={{ fontWeight: 700, fill: on ? "var(--card)" : "var(--ink)" }}
      >
        {label}
      </text>
    </g>
  );
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a view", "เลือกมุมมอง")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!split}
          onClick={() => setSplit(false)}
        >
          2NF PropertyOwner
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={split}
          onClick={() => setSplit(true)}
        >
          3NF
        </button>
      </div>
      {!split ? (
        <>
          <Tbl
            head={[
              { h: "propertyNo", k: ["PK"] },
              "pAddress",
              "rent",
              "ownerNo",
              "oName",
            ]}
            rows={props.map((r) => [
              ...r,
              r[3] === "CO40" ? "Tina Murphy" : "Tony Shaw",
            ])}
            colHl={[3]}
            depHl={[4]}
            minW={480}
          />
          <p className="vis-cap" aria-live="polite">
            {txr(
              en,
              "fd3: propertyNo → ownerNo, oName. fd4: ownerNo → oName. So oName depends on propertyNo only through ownerNo: transitive.",
              "fd3: propertyNo → ownerNo, oName และ fd4: ownerNo → oName oName จึงขึ้นกับ propertyNo ผ่าน ownerNo เท่านั้น: transitive",
            )}
          </p>
        </>
      ) : (
        <>
          <LinkBox
            style={{ gridTemplateColumns: "minmax(0, 2fr) minmax(0, 1fr)" }}
            links={[
              {
                from: ["PropertyForRent", "ownerNo"],
                to: ["Owner", "ownerNo"],
                mn: 1,
                mx: "n",
              },
            ]}
          >
            <div>
              <p className="vis-cap" style={{ margin: "0 0 6px" }}>
                <strong>PropertyForRent</strong>
              </p>
              <Tbl
                name="PropertyForRent"
                head={[
                  { h: "propertyNo", k: ["PK"] },
                  "pAddress",
                  "rent",
                  { h: "ownerNo", k: ["FK"] },
                ]}
                rows={props}
                minW={380}
              />
            </div>
            <div>
              <p className="vis-cap" style={{ margin: "0 0 6px" }}>
                <strong>Owner</strong>
              </p>
              <Tbl
                name="Owner"
                head={[{ h: "ownerNo", k: ["PK"] }, "oName"]}
                rows={[
                  ["CO40", "Tina Murphy"],
                  ["CO93", "Tony Shaw"],
                ]}
              />
            </div>
          </LinkBox>
          <p className="vis-cap" aria-live="polite">
            {txr(
              en,
              "Move the transitive dependency out with a copy of its determinant. Client has one FD and Rental has only candidate-key FDs, so both are already 3NF.",
              "ย้าย transitive dependency ออกพร้อม copy ของ determinant Client มี FD เดียว และ Rental มีแต่ FD ของ candidate key จึงเป็น 3NF อยู่แล้ว",
            )}
          </p>
        </>
      )}
      <h4 style={{ margin: "14px 0 8px" }}>
        {tx(en, "The whole decomposition", "การแตกตารางทั้งหมด")}
      </h4>
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Highlight a level", "ไฮไลต์ระดับ")}
      >
        {LEVELS.map((l, n) => (
          <button
            key={l.id}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={lv === n}
            onClick={() => setLv(n)}
          >
            {l.id}
          </button>
        ))}
      </div>
      <svg
        viewBox="0 0 360 190"
        role="img"
        aria-label={tx(
          en,
          `ClientRental splits into ${LEVELS[lv].boxes.join(", ")} at ${LEVELS[lv].id}`,
          `ClientRental แตกเป็น ${LEVELS[lv].boxes.join(", ")} ที่ ${LEVELS[lv].id}`,
        )}
        style={{
          width: "100%",
          maxWidth: "460px",
          height: "auto",
          display: "block",
          margin: "0 auto",
        }}
      >
        <path d="M180 36V56M41 56H262M41 56V76M119 56V76M262 56V76" {...line} />
        <path
          d="M41 104V148M119 104V148M262 104V124M212 124H312M212 124V148M312 124V148"
          {...line}
        />
        {node(125, 8, 110, "ClientRental", lv === 0)}
        {node(6, 76, 70, "Client", lv === 1)}
        {node(84, 76, 70, "Rental", lv === 1)}
        {node(204, 76, 116, "PropertyOwner", lv === 1)}
        {node(6, 148, 70, "Client", lv === 2)}
        {node(84, 148, 70, "Rental", lv === 2)}
        {node(162, 148, 100, "PropertyForRent", lv === 2)}
        {node(270, 148, 84, "Owner", lv === 2)}
      </svg>
    </div>
  );
}

const WM_ROWS = [
  [
    "10223",
    "Morphine",
    "Pain Killer",
    "10mg/ml",
    "Oral",
    "50",
    "24/03/13",
    "24/04/14",
  ],
  [
    "10334",
    "Tetracyclene",
    "Antibiotic",
    "0.5mg/ml",
    "IV",
    "10",
    "24/03/13",
    "17/04/13",
  ],
  [
    "10223",
    "Morphine",
    "Pain Killer",
    "10mg/ml",
    "Oral",
    "10",
    "25/04/14",
    "02/05/15",
  ],
];
const WM_HEAD = [
  "DrugNumber",
  "Name",
  "Description",
  "Dosage",
  "MethodOfAdmin",
  "UnitsPerDay",
  "StartDate",
  "FinishDate",
];
const WM_PAT = ["P10034", "Robert MacDonald", "Ward 11", "Orthopaedic", "84"];

const WM_STAGES = [
  {
    id: "UNF",
    en: "One form is one row, with a repeating group of drugs. The key is PatientNumber, and the drug columns repeat for it.",
    th: "หนึ่งฟอร์มเป็นหนึ่งแถว มี repeating group ของยา key คือ PatientNumber และคอลัมน์ของยาซ้ำภายใต้ key นี้",
  },
  {
    id: "1NF",
    en: "Method 1: repeat the patient data on every drug row. The PK is now (PatientNumber, DrugNumber, StartDate), the shortest candidate key.",
    th: "วิธี 1: ทำซ้ำข้อมูลผู้ป่วยทุกแถวของยา PK ตอนนี้คือ (PatientNumber, DrugNumber, StartDate) ซึ่งเป็น candidate key ที่สั้นที่สุด",
  },
  {
    id: "2NF",
    en: "fd1 and fd3 are partial dependencies. Move them out: Patient and Drug. Patient still hides a transitive dependency, WardNumber → WardName.",
    th: "fd1 และ fd3 เป็น partial dependency ย้ายออกเป็น Patient และ Drug แต่ Patient ยังมี transitive dependency คือ WardNumber → WardName",
  },
  {
    id: "3NF",
    en: "Move WardName out into Ward and keep WardNumber in Patient as a FK. Four tables, all 3NF.",
    th: "ย้าย WardName ออกเป็น Ward และเก็บ WardNumber ใน Patient เป็น FK ได้สี่ตาราง เป็น 3NF ทั้งหมด",
  },
];

// Lab 08 task 2: Wellmeadows Patient Medication form from UNF to 3NF.
export function Wellmeadows({ en }) {
  const [s, setS] = useState(0);
  const flat = WM_ROWS.map((r) => [...WM_PAT, ...r]);
  const patientCols = (ward) => [
    { n: "PatientNumber", k: ["PK"] },
    { n: "FullName" },
    { n: "WardNumber", k: ward ? ["FK"] : undefined, hl: ward },
    ...(ward ? [] : [{ n: "WardName", hl: s === 2 }]),
    { n: "BedNumber" },
  ];
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a normal form", "เลือก normal form")}
      >
        {WM_STAGES.map((x, n) => (
          <button
            key={x.id}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={s === n}
            onClick={() => setS(n)}
          >
            {x.id}
          </button>
        ))}
      </div>
      {s === 0 && (
        <>
          <div className="tc" style={{ marginBottom: "8px" }}>
            <div className="tc-head">
              <span>Patient Medication Form</span>
            </div>
            <div className="tc-row">
              {[
                "PatientNumber",
                "FullName",
                "WardNumber",
                "WardName",
                "BedNumber",
              ].map((h, i) => (
                <span key={h} className="tc-name" style={{ flex: "1 1 120px" }}>
                  {h}: <span style={{ fontWeight: 400 }}>{WM_PAT[i]}</span>
                </span>
              ))}
            </div>
          </div>
          <Tbl
            head={WM_HEAD}
            rows={WM_ROWS}
            colHl={[0, 1, 2, 3, 4, 5, 6, 7]}
            minW={620}
          />
        </>
      )}
      {s === 1 && (
        <Tbl
          head={[
            "PatientNumber",
            "FullName",
            "WardNumber",
            "WardName",
            "BedNumber",
            ...WM_HEAD,
          ]}
          rows={flat}
          cellHl={(i, j) => i > 0 && j < 5}
          minW={1000}
        />
      )}
      {s >= 2 && (
        <TableGroup
          tables={[
            { name: "Patient", hl: true, cols: patientCols(s === 3) },
            ...(s === 3
              ? [
                  {
                    name: "Ward",
                    tag: tx(en, "new", "ใหม่"),
                    hl: true,
                    cols: [
                      { n: "WardNumber", k: ["PK"], hl: true },
                      { n: "WardName", hl: true },
                    ],
                  },
                ]
              : []),
            {
              name: "Drug",
              tag: s === 2 ? tx(en, "new", "ใหม่") : undefined,
              cols: [
                { n: "DrugNumber", k: ["PK"] },
                { n: "Name" },
                { n: "Description" },
                { n: "Dosage" },
                { n: "MethodOfAdmin" },
              ],
            },
            {
              name: "PatientMedication",
              cols: [
                { n: "PatientNumber", k: ["PK", "FK"] },
                { n: "DrugNumber", k: ["PK", "FK"] },
                { n: "StartDate", k: ["PK"] },
                { n: "FinishDate" },
                { n: "UnitsPerDay" },
              ],
            },
          ]}
        />
      )}
      <p className="vis-cap" aria-live="polite">
        {txr(en, WM_STAGES[s].en, WM_STAGES[s].th)}
      </p>
    </div>
  );
}

/* ---------- Class 9: BCNF ---------- */

const NF_SETS = {
  ci: {
    btn: "ClientInterview",
    pk: ["clientNo", "interviewDate"],
    attrs: ["clientNo", "interviewDate", "interviewTime", "staffNo", "roomNo"],
    fds: [
      [
        ["clientNo", "interviewDate"],
        ["interviewTime", "staffNo", "roomNo"],
      ],
      [["staffNo", "interviewDate", "interviewTime"], ["clientNo"]],
      [
        ["roomNo", "interviewDate", "interviewTime"],
        ["staffNo", "clientNo"],
      ],
      [["staffNo", "interviewDate"], ["roomNo"]],
    ],
  },
  insp: {
    btn: "PropertyInspect",
    pk: ["propertyNo", "iDate"],
    attrs: ["propertyNo", "iDate", "iTime", "comments", "staffNo", "carReg"],
    fds: [
      [
        ["propertyNo", "iDate"],
        ["iTime", "comments", "staffNo", "carReg"],
      ],
      [["staffNo", "iDate"], ["carReg"]],
      [
        ["staffNo", "iDate", "iTime"],
        ["propertyNo", "comments"],
      ],
    ],
  },
  del: {
    btn: "DELIVERY_SCHEDULE",
    pk: ["driverId", "deliveryDate", "timeSlot"],
    attrs: [
      "driverId",
      "driverName",
      "deliveryDate",
      "timeSlot",
      "vehicleId",
      "zoneCode",
    ],
    fds: [
      [["driverId"], ["driverName"]],
      [
        ["driverId", "deliveryDate", "timeSlot"],
        ["vehicleId", "zoneCode"],
      ],
      [
        ["vehicleId", "deliveryDate", "timeSlot"],
        ["driverId", "zoneCode"],
      ],
      [["driverId"], ["vehicleId"]],
    ],
  },
  wk: {
    btn: "WORKSHOP_REGISTER",
    pk: ["studentId", "workshopTopic"],
    attrs: [
      "studentId",
      "studentName",
      "department",
      "workshopTopic",
      "tutorName",
      "tutorEmail",
      "sessionDate",
    ],
    fds: [
      [["studentId"], ["studentName", "department"]],
      [["tutorName"], ["tutorEmail"]],
      [["tutorName"], ["workshopTopic"]],
      [
        ["studentId", "workshopTopic"],
        ["tutorName", "sessionDate"],
      ],
    ],
  },
};

// Every minimal attribute set whose closure is the whole relation.
function candidateKeys(attrs, fds) {
  const keys = [];
  for (let m = 1; m < 1 << attrs.length; m++) {
    const s = attrs.filter((_, i) => m & (1 << i));
    if (closure(s, fds).size === attrs.length) keys.push(s);
  }
  return keys.filter(
    (k) =>
      !keys.some((o) => o.length < k.length && o.every((a) => k.includes(a))),
  );
}

// Tests each FD against 2NF, 3NF and BCNF. Candidate keys are worked out from the FDs.
export function NfChecker({ en, only = ["ci", "insp", "del", "wk"] }) {
  const [set, setSet] = useState(only[0]);
  const [all, setAll] = useState(true);
  const s = NF_SETS[set];
  const n = s.attrs.length;
  const keys = candidateKeys(s.attrs, s.fds);
  const used = all ? keys : [s.pk];
  const prime = new Set(used.flat());
  const rows = s.fds.map(([l, r]) => {
    const rhs = r.filter((a) => !l.includes(a));
    const sup = closure(l, s.fds).size === n;
    const nonPrime = rhs.some((a) => !prime.has(a));
    const v2 =
      nonPrime &&
      used.some((k) => l.length < k.length && l.every((a) => k.includes(a)));
    return { l, r, v2, v3: !sup && nonPrime, vB: !sup };
  });
  const in2 = !rows.some((r) => r.v2),
    in3 = in2 && !rows.some((r) => r.v3),
    inB = in3 && !rows.some((r) => r.vB);
  const lvl = inB ? "BCNF" : in3 ? "3NF" : in2 ? "2NF" : "1NF";
  const cell = (bad) =>
    bad ? tx(en, "violates", "ผิด") : tx(en, "ok", "ผ่าน");
  return (
    <div className="vis">
      {only.length > 1 && (
        <div
          className="vis-controls"
          role="group"
          aria-label={tx(en, "Choose a relation", "เลือก relation")}
        >
          {only.map((key) => (
            <button
              key={key}
              type="button"
              className="hero-chip vis-btn"
              aria-pressed={set === key}
              onClick={() => setSet(key)}
            >
              {NF_SETS[key].btn}
            </button>
          ))}
        </div>
      )}
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Which keys to test against", "ทดสอบกับ key ใด")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={all}
          onClick={() => setAll(true)}
        >
          {tx(
            en,
            "Every candidate key (general)",
            "ทุก candidate key (general)",
          )}
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!all}
          onClick={() => setAll(false)}
        >
          {tx(en, "Primary key only", "เฉพาะ primary key")}
        </button>
      </div>
      <p style={{ margin: "0 0 4px", fontSize: "0.9rem" }}>
        <strong>{tx(en, "Candidate keys: ", "Candidate key: ")}</strong>
        {keys.map((k) => `(${k.join(", ")})`).join("  ")}
      </p>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "6px",
          margin: "8px 0",
        }}
        aria-label={tx(
          en,
          "Prime and non-prime attributes",
          "prime และ non-prime attribute",
        )}
      >
        {s.attrs.map((a) => (
          <span
            key={a}
            className={`chip ${prime.has(a) ? "chip-pk" : "chip-nn"}`}
            style={{ fontSize: "12px", padding: "5px 8px" }}
          >
            {a}
          </span>
        ))}
      </div>
      <Tbl
        head={["FD", "2NF", "3NF", "BCNF"]}
        flag={rows.map((r) => (r.v2 || r.v3 || r.vB ? "bad" : ""))}
        rows={rows.map((r) => [
          `${r.l.join(", ")} → ${r.r.join(", ")}`,
          cell(r.v2),
          cell(r.v3),
          cell(r.vB),
        ])}
        minW={520}
      />
      <p style={{ margin: "4px 0", fontWeight: 600 }} aria-live="polite">
        {txr(en, `This relation is in ${lvl}.`, `relation นี้อยู่ใน ${lvl}`)}
      </p>
      <p className="vis-cap">
        {txr(
          en,
          "Dark chips are prime: part of a candidate key. Grey chips are non-prime. 3NF accepts a FD if its determinant is a key or its dependent is prime. BCNF accepts it only if the determinant is a key.",
          "chip สีเข้มคือ prime คือเป็นส่วนของ candidate key สีเทาคือ non-prime 3NF ยอมรับ FD ถ้า determinant เป็น key หรือ dependent เป็น prime ส่วน BCNF ยอมรับเฉพาะเมื่อ determinant เป็น key",
        )}
      </p>
    </div>
  );
}

const CI_ROWS = [
  ["CR76", "13-May-05", "10.30", "SG5", "G101"],
  ["CR56", "13-May-05", "12.00", "SG5", "G101"],
  ["CR74", "13-May-05", "12.00", "SG37", "G102"],
  ["CR56", "1-Jul-05", "10.30", "SG5", "G102"],
];

// ClientInterview splits into Interview and StaffRoom so every determinant is a key.
export function BcnfSplit({ en }) {
  const [split, setSplit] = useState(false);
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a design", "เลือกดีไซน์")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!split}
          onClick={() => setSplit(false)}
        >
          ClientInterview (3NF)
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={split}
          onClick={() => setSplit(true)}
        >
          Interview + StaffRoom (BCNF)
        </button>
      </div>
      {!split ? (
        <Tbl
          head={[
            { h: "clientNo", k: ["PK"] },
            { h: "interviewDate", k: ["PK"] },
            "interviewTime",
            "staffNo",
            "roomNo",
          ]}
          rows={CI_ROWS}
          colHl={[3]}
          depHl={[4]}
          minW={460}
        />
      ) : (
        <div
          className="vis-two"
          style={{
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            alignItems: "start",
          }}
        >
          <div>
            <p className="vis-cap" style={{ margin: "0 0 6px" }}>
              <strong>Interview</strong>
            </p>
            <Tbl
              head={[
                { h: "clientNo", k: ["PK"] },
                { h: "interviewDate", k: ["PK"] },
                "interviewTime",
                "staffNo",
              ]}
              rows={CI_ROWS.map((r) => r.slice(0, 4))}
              minW={340}
            />
          </div>
          <div>
            <p className="vis-cap" style={{ margin: "0 0 6px" }}>
              <strong>StaffRoom</strong>
            </p>
            <Tbl
              head={[
                { h: "staffNo", k: ["PK"] },
                { h: "interviewDate", k: ["PK"] },
                "roomNo",
              ]}
              rows={[
                ["SG5", "13-May-05", "G101"],
                ["SG37", "13-May-05", "G102"],
                ["SG5", "1-Jul-05", "G102"],
              ]}
              minW={260}
            />
          </div>
        </div>
      )}
      <p className="vis-cap" aria-live="polite">
        {split
          ? txr(
              en,
              "The roomNo now lives in StaffRoom, keyed by (staffNo, interviewDate). Each room fact is stored once.",
              "roomNo อยู่ใน StaffRoom โดยมี (staffNo, interviewDate) เป็น key ข้อเท็จจริงเรื่องห้องเก็บที่เดียว",
            )
          : txr(
              en,
              "staffNo + interviewDate decides roomNo (fd4), but that pair is not a key here. So SG5 on 13-May-05 shows G101 twice. 3NF allows it because roomNo is prime. BCNF does not.",
              "staffNo + interviewDate กำหนด roomNo (fd4) แต่คู่นี้ไม่ใช่ key ที่นี่ SG5 วันที่ 13-May-05 จึงมี G101 ซ้ำสองแถว 3NF ยอมเพราะ roomNo เป็น prime แต่ BCNF ไม่ยอม",
            )}
      </p>
    </div>
  );
}

const SPI_UNF = [
  [
    "PG4",
    "6 Lawrence St, Glasgow",
    "18-Oct-03",
    "10.00",
    "Need to replace crockery",
    "SG37",
    "Ann Beech",
    "M231 JGR",
  ],
  [
    "",
    "",
    "22-Apr-04",
    "09.00",
    "In good order",
    "SG14",
    "David Ford",
    "M533 HDR",
  ],
  [
    "",
    "",
    "1-Oct-04",
    "12.00",
    "Damp rot in bathroom",
    "SG14",
    "David Ford",
    "N721 HFR",
  ],
  [
    "PG16",
    "5 Novar Dr, Glasgow",
    "22-Apr-04",
    "13.00",
    "Replace living room carpet",
    "SG14",
    "David Ford",
    "M533 HDR",
  ],
  [
    "",
    "",
    "24-Oct-04",
    "14.00",
    "Good condition",
    "SG37",
    "Ann Beech",
    "N721 HFR",
  ],
];
const SPI_HEAD = [
  "propertyNo",
  "pAddress",
  "iDate",
  "iTime",
  "comments",
  "staffNo",
  "sName",
  "carReg",
];
const SPI_FLAT = SPI_UNF.map((r, i) =>
  r[0]
    ? r
    : [
        i < 3 ? "PG4" : "PG16",
        i < 3 ? "6 Lawrence St, Glasgow" : "5 Novar Dr, Glasgow",
        ...r.slice(2),
      ],
);
const SPI_FDS = [
  "fd1: propertyNo, iDate → iTime, comments, staffNo, sName, carReg",
  "fd2: propertyNo → pAddress",
  "fd3: staffNo → sName",
  "fd4: staffNo, iDate → carReg",
  "fd5: staffNo, iDate, iTime → propertyNo, pAddress, comments",
];
const SPI_STAGES = [
  {
    id: "UNF",
    en: "One report per property, with a repeating group of inspections.",
    th: "หนึ่งรายงานต่อหนึ่ง property มี repeating group ของการตรวจ",
  },
  {
    id: "1NF",
    en: "Method 1: repeat the property data on every row.",
    th: "วิธี 1: ทำซ้ำข้อมูล property ทุกแถว",
  },
  {
    id: "FDs and PK",
    en: "Five FDs. The PK is (propertyNo, iDate). fd5 is a candidate key, with (staffNo, iDate, iTime).",
    th: "มี FD ห้าตัว PK คือ (propertyNo, iDate) ส่วน fd5 เป็น candidate key คือ (staffNo, iDate, iTime)",
  },
  {
    id: "2NF",
    en: "fd2 is partial: pAddress needs only propertyNo. Move it out into Property.",
    th: "fd2 เป็น partial: pAddress ใช้แค่ propertyNo ย้ายออกเป็น Property",
  },
  {
    id: "3NF",
    en: "fd3 is transitive: sName depends on staffNo. Move it out into Staff.",
    th: "fd3 เป็น transitive: sName ขึ้นกับ staffNo ย้ายออกเป็น Staff",
  },
  {
    id: "BCNF",
    en: "fd4: (staffNo, iDate) decides carReg but is not a candidate key. Move it out into StaffCar.",
    th: "fd4: (staffNo, iDate) กำหนด carReg แต่ไม่ใช่ candidate key ย้ายออกเป็น StaffCar",
  },
];

// DreamHome property inspection report, UNF to BCNF in six steps.
export function InspectionSteps({ en }) {
  const [s, setS] = useState(0);
  const tables = {
    3: [
      {
        name: "PropertyInspection",
        hl: true,
        cols: [
          { n: "propertyNo", k: ["PK"] },
          { n: "iDate", k: ["PK"] },
          { n: "iTime" },
          { n: "comments" },
          { n: "staffNo" },
          { n: "sName", hl: true },
          { n: "carReg" },
        ],
      },
      {
        name: "Property",
        tag: tx(en, "new", "ใหม่"),
        hl: true,
        cols: [
          { n: "propertyNo", k: ["PK"], hl: true },
          { n: "pAddress", hl: true },
        ],
      },
    ],
    4: [
      {
        name: "PropertyInspect",
        cols: [
          { n: "propertyNo", k: ["PK", "FK"] },
          { n: "iDate", k: ["PK"] },
          { n: "iTime" },
          { n: "comments" },
          { n: "staffNo", k: ["FK"], hl: true },
          { n: "carReg" },
        ],
      },
      {
        name: "Property",
        cols: [{ n: "propertyNo", k: ["PK"] }, { n: "pAddress" }],
      },
      {
        name: "Staff",
        tag: tx(en, "new", "ใหม่"),
        hl: true,
        cols: [
          { n: "staffNo", k: ["PK"], hl: true },
          { n: "sName", hl: true },
        ],
      },
    ],
    5: [
      {
        name: "Inspection",
        hl: true,
        cols: [
          { n: "propertyNo", k: ["PK", "FK"] },
          { n: "iDate", k: ["PK"] },
          { n: "iTime" },
          { n: "comments" },
          { n: "staffNo", k: ["FK"] },
        ],
      },
      {
        name: "Property",
        cols: [{ n: "propertyNo", k: ["PK"] }, { n: "pAddress" }],
      },
      { name: "Staff", cols: [{ n: "staffNo", k: ["PK"] }, { n: "sName" }] },
      {
        name: "StaffCar",
        tag: tx(en, "new", "ใหม่"),
        hl: true,
        cols: [
          { n: "staffNo", k: ["PK", "FK"], hl: true },
          { n: "iDate", k: ["PK"], hl: true },
          { n: "carReg", hl: true },
        ],
      },
    ],
  };
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a step", "เลือกขั้น")}
      >
        {SPI_STAGES.map((x, n) => (
          <button
            key={x.id}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={s === n}
            onClick={() => setS(n)}
          >
            {x.id}
          </button>
        ))}
      </div>
      {s === 0 && (
        <Tbl
          head={SPI_HEAD}
          rows={SPI_UNF}
          colHl={[2, 3, 4, 5, 6, 7]}
          minW={700}
        />
      )}
      {s === 1 && (
        <Tbl
          head={SPI_HEAD}
          rows={SPI_FLAT}
          cellHl={(i, j) => j < 2 && !SPI_UNF[i][0]}
          minW={700}
        />
      )}
      {s === 2 && (
        <ol
          style={{ margin: "0 0 8px", paddingLeft: "22px", fontSize: "0.9rem" }}
        >
          {SPI_FDS.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ol>
      )}
      {s >= 3 && <TableGroup tables={tables[s]} />}
      <p className="vis-cap" aria-live="polite">
        {txr(en, SPI_STAGES[s].en, SPI_STAGES[s].th)}
      </p>
    </div>
  );
}

const LAB9 = {
  q1: {
    btn: "Lab 1: Job sheet",
    stages: [
      {
        id: "2NF",
        en: "FD2 and FD3 are partial: they need only jobNo or only partNo. Move them out. REPAIR_JOB still hides FD4 and FD5, which are transitive.",
        th: "FD2 และ FD3 เป็น partial: ใช้แค่ jobNo หรือแค่ partNo ย้ายออก REPAIR_JOB ยังซ่อน FD4 และ FD5 ซึ่งเป็น transitive",
        tables: [
          {
            name: "REPAIR_JOB",
            hl: true,
            cols: [
              { n: "jobNo", k: ["PK"] },
              { n: "jobDate" },
              { n: "customerId" },
              { n: "customerName", hl: true },
              { n: "customerPhone", hl: true },
              { n: "technicianId" },
              { n: "technicianName", hl: true },
            ],
          },
          {
            name: "PART",
            cols: [
              { n: "partNo", k: ["PK"] },
              { n: "partName" },
              { n: "unitPrice" },
            ],
          },
          {
            name: "JOB_SHEET",
            cols: [
              { n: "jobNo", k: ["PK", "FK"] },
              { n: "partNo", k: ["PK", "FK"] },
              { n: "quantity" },
            ],
          },
        ],
      },
      {
        id: "3NF",
        en: "Move the customer and technician details out, each with a copy of its determinant. Five tables.",
        th: "ย้ายรายละเอียดของลูกค้าและช่างออก แต่ละตัวพร้อม copy ของ determinant ได้ห้าตาราง",
        tables: [
          {
            name: "REPAIR_JOB",
            hl: true,
            cols: [
              { n: "jobNo", k: ["PK"] },
              { n: "jobDate" },
              { n: "customerId", k: ["FK"], hl: true },
              { n: "technicianId", k: ["FK"], hl: true },
            ],
          },
          {
            name: "CUSTOMER",
            tag: "new",
            cols: [
              { n: "customerId", k: ["PK"] },
              { n: "customerName" },
              { n: "customerPhone" },
            ],
          },
          {
            name: "TECHNICIAN",
            tag: "new",
            cols: [{ n: "technicianId", k: ["PK"] }, { n: "technicianName" }],
          },
          {
            name: "PART",
            cols: [
              { n: "partNo", k: ["PK"] },
              { n: "partName" },
              { n: "unitPrice" },
            ],
          },
          {
            name: "JOB_SHEET",
            cols: [
              { n: "jobNo", k: ["PK", "FK"] },
              { n: "partNo", k: ["PK", "FK"] },
              { n: "quantity" },
            ],
          },
        ],
      },
    ],
  },
  q2: {
    btn: "Lab 2: Delivery",
    stages: [
      {
        id: "3NF",
        en: "driverId alone gives driverName, so DRIVER moves out. What is left is in 3NF, but driverId → vehicleId has a determinant that is not a key.",
        th: "driverId ตัวเดียวให้ driverName จึงย้าย DRIVER ออก ที่เหลืออยู่ใน 3NF แต่ driverId → vehicleId มี determinant ที่ไม่ใช่ key",
        tables: [
          {
            name: "DRIVER",
            cols: [{ n: "driverId", k: ["PK"] }, { n: "driverName" }],
          },
          {
            name: "DELIVERY_SCHEDULE",
            hl: true,
            cols: [
              { n: "driverId", k: ["PK", "FK"] },
              { n: "deliveryDate", k: ["PK"] },
              { n: "timeSlot", k: ["PK"] },
              { n: "vehicleId", hl: true },
              { n: "zoneCode" },
            ],
          },
        ],
      },
      {
        id: "BCNF",
        en: "driverId → vehicleId moves into DRIVER. Cost: vehicleId, deliveryDate and timeSlot no longer sit in one table, so the rule that a vehicle has one driver per slot cannot be a UNIQUE constraint. A trigger or the app must enforce it.",
        th: "driverId → vehicleId ย้ายเข้า DRIVER ราคาที่ต้องจ่าย: vehicleId, deliveryDate และ timeSlot ไม่อยู่ในตารางเดียวกันอีก กฎว่ารถหนึ่งคันมีคนขับเดียวต่อช่วงเวลาจึงใช้ UNIQUE ไม่ได้ ต้องใช้ trigger หรือ application บังคับ",
        tables: [
          {
            name: "DRIVER",
            hl: true,
            cols: [
              { n: "driverId", k: ["PK"] },
              { n: "driverName" },
              { n: "vehicleId", hl: true },
            ],
          },
          {
            name: "DELIVERY_SCHEDULE",
            cols: [
              { n: "driverId", k: ["PK", "FK"] },
              { n: "deliveryDate", k: ["PK"] },
              { n: "timeSlot", k: ["PK"] },
              { n: "zoneCode" },
            ],
          },
        ],
      },
    ],
  },
  q3: {
    btn: "Lab 3: Workshop",
    stages: [
      {
        id: "3NF",
        en: "studentId splits out STUDENT. tutorName → tutorEmail splits out TUTOR. WORKSHOP_REGISTER still has tutorName → workshopTopic, where tutorName is not a key.",
        th: "studentId แยก STUDENT ออก tutorName → tutorEmail แยก TUTOR ออก WORKSHOP_REGISTER ยังมี tutorName → workshopTopic ซึ่ง tutorName ไม่ใช่ key",
        tables: [
          {
            name: "STUDENT",
            cols: [
              { n: "studentId", k: ["PK"] },
              { n: "studentName" },
              { n: "department" },
            ],
          },
          {
            name: "TUTOR",
            cols: [{ n: "tutorName", k: ["PK"] }, { n: "tutorEmail" }],
          },
          {
            name: "WORKSHOP_REGISTER",
            hl: true,
            cols: [
              { n: "studentId", k: ["PK", "FK"] },
              { n: "workshopTopic", k: ["PK"], hl: true },
              { n: "tutorName", k: ["FK"] },
              { n: "sessionDate" },
            ],
          },
        ],
      },
      {
        id: "BCNF",
        en: "workshopTopic moves into TUTOR, because tutorName decides it. The registration key becomes (studentId, tutorName). The lab sheet writes this key as studentId, but its own FD needs both.",
        th: "workshopTopic ย้ายเข้า TUTOR เพราะ tutorName กำหนดมัน key ของการลงทะเบียนกลายเป็น (studentId, tutorName) เฉลยใน lab เขียน key ว่า studentId แต่ FD ในเฉลยเองต้องใช้ทั้งสอง",
        tables: [
          {
            name: "STUDENT",
            cols: [
              { n: "studentId", k: ["PK"] },
              { n: "studentName" },
              { n: "department" },
            ],
          },
          {
            name: "TUTOR",
            hl: true,
            cols: [
              { n: "tutorName", k: ["PK"] },
              { n: "tutorEmail" },
              { n: "workshopTopic", hl: true },
            ],
          },
          {
            name: "WORKSHOP_REGISTER",
            cols: [
              { n: "studentId", k: ["PK", "FK"] },
              { n: "tutorName", k: ["PK", "FK"] },
              { n: "sessionDate" },
            ],
          },
        ],
      },
    ],
  },
};

export function LabAnswers9({ en }) {
  const [q, setQ] = useState("q2");
  const [st, setSt] = useState(1);
  const c = LAB9[q];
  const stage = c.stages[Math.min(st, c.stages.length - 1)];
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a lab question", "เลือกข้อ lab")}
      >
        {Object.entries(LAB9).map(([key, v]) => (
          <button
            key={key}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={q === key}
            onClick={() => {
              setQ(key);
              setSt(1);
            }}
          >
            {v.btn}
          </button>
        ))}
      </div>
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a normal form", "เลือก normal form")}
      >
        {c.stages.map((x, n) => (
          <button
            key={x.id}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={st === n}
            onClick={() => setSt(n)}
          >
            {x.id}
          </button>
        ))}
      </div>
      <p
        className="vis-cap"
        aria-live="polite"
        style={{ marginTop: 0, marginBottom: "12px" }}
      >
        {txr(en, stage.en, stage.th)}
      </p>
      <TableGroup tables={stage.tables} />
    </div>
  );
}

/* ---------- Class 10: design mistakes review ---------- */

// Each case: requirement, the student's design, think-about-it questions, then the fix. [en, th] pairs.
const CASES = {
  1: {
    title: "Artist Genres",
    req: [
      "Each artist has an ID and a name. An artist can be tagged with several music genres.",
      "ศิลปินแต่ละคนมี ID และชื่อ และติดแท็กได้หลายแนวเพลง",
    ],
    bad: {
      lines: [
        "ARTIST(ArtistID, Name, Genre1, Genre2, Genre3)",
        'Another version: ARTIST(ArtistID, Name, Genres), Genres = "Jazz, Soul, Funk"',
      ],
      tables: [
        {
          head: ["ArtistID", "Name", "Genre1", "Genre2", "Genre3"],
          rows: [
            ["A01", "Nova", "Pop", "R&B", null],
            ["A02", "Kite", "Rock", null, null],
            ["A03", "Lumi", "Jazz", "Soul", "Funk"],
          ],
        },
      ],
    },
    think: [
      [
        "Lumi gets a 4th genre. Where does it go?",
        "Lumi ได้แนวเพลงที่ 4 ใส่ตรงไหน",
      ],
      [
        "Write the WHERE clause that finds every Jazz artist.",
        "เขียน WHERE ที่หาศิลปิน Jazz ทุกคน",
      ],
      ["Which rule does the second design break?", "ดีไซน์ที่สองผิดกฎข้อไหน"],
    ],
    wrong: [
      [
        "Only three genres fit. A fourth means changing the table structure.",
        "ใส่ได้แค่สามแนว แนวที่สี่ต้องแก้โครงสร้างตาราง",
      ],
      [
        "Unused columns fill up with NULLs.",
        "คอลัมน์ที่ไม่ได้ใช้เต็มไปด้วย NULL",
      ],
      [
        "Searching needs Genre1 = ? OR Genre2 = ? OR Genre3 = ?",
        "การค้นหาต้องเขียน Genre1 = ? OR Genre2 = ? OR Genre3 = ?",
      ],
      [
        "A comma-separated list is not atomic, so it breaks 1NF.",
        "ลิสต์คั่นด้วยคอมมาไม่ atomic จึงผิด 1NF",
      ],
    ],
    fix: {
      lines: [
        "ARTIST(ArtistID, Name)",
        "ARTIST_GENRE(ArtistID, Genre)  (ArtistID is PK and FK to ARTIST)",
      ],
      tables: [
        {
          head: ["ArtistID", "Genre"],
          rows: [
            ["A01", "Pop"],
            ["A01", "R&B"],
            ["A03", "Jazz"],
            ["A03", "Soul"],
          ],
        },
      ],
    },
    rule: [
      "A multivalued attribute [0..*] becomes a new relation whose PK is the owner key plus the value. Any number of genres is just more INSERTs.",
      "multivalued attribute [0..*] กลายเป็น relation ใหม่ที่ PK คือ key ของเจ้าของรวมกับค่านั้น จะมีกี่แนวก็แค่ INSERT เพิ่ม",
    ],
  },
  2: {
    title: "Playlist Totals",
    req: [
      "A playlist contains many songs. The app shows how many songs each playlist has and its total length.",
      "playlist มีหลายเพลง แอปแสดงจำนวนเพลงและความยาวรวมของแต่ละ playlist",
    ],
    bad: {
      lines: [
        "SONG(SongID, Title, DurationSec)",
        "PLAYLIST(PlaylistID, Name, SongCount, TotalMinutes)",
        "PLAYLIST_SONG(PlaylistID, SongID)",
      ],
      tables: [
        {
          head: ["PlaylistID", "Name", "SongCount", "TotalMinutes"],
          rows: [["P1", "Workout", "3", "10"]],
        },
        {
          head: ["PlaylistID", "SongID"],
          rows: [
            ["P1", "S1"],
            ["P1", "S2"],
          ],
        },
      ],
    },
    think: [
      [
        "How many songs are really in playlist P1?",
        "จริง ๆ แล้ว playlist P1 มีกี่เพลง",
      ],
      [
        "What must happen to SongCount every time a song is added or removed?",
        "ทุกครั้งที่เพิ่มหรือลบเพลง SongCount ต้องทำอะไร",
      ],
      [
        "What kind of attributes are SongCount and TotalMinutes?",
        "SongCount และ TotalMinutes เป็น attribute ชนิดไหน",
      ],
    ],
    wrong: [
      [
        "SongCount says 3, but P1 has only two songs.",
        "SongCount บอก 3 แต่ P1 มีแค่สองเพลง",
      ],
      [
        "Every add or remove must also update the totals, and it is easy to forget.",
        "ทุกครั้งที่เพิ่มหรือลบต้องอัปเดตยอดรวมด้วย และลืมง่าย",
      ],
      [
        "The design stores facts that can always be calculated.",
        "ดีไซน์นี้เก็บข้อเท็จจริงที่คำนวณได้เสมอ",
      ],
    ],
    fix: {
      lines: [
        "PLAYLIST(PlaylistID, Name)",
        "PLAYLIST_SONG(PlaylistID, SongID)",
      ],
      code: "CREATE VIEW playlist_summary AS\nSELECT ps.PlaylistID,\n       COUNT(*)              AS SongCount,\n       SUM(s.DurationSec)/60 AS TotalMinutes\nFROM PLAYLIST_SONG ps\nJOIN SONG s ON s.SongID = ps.SongID\nGROUP BY ps.PlaylistID;",
    },
    rule: [
      "A derived attribute (/name in UML) is computed with a query or a VIEW, not stored as a column. Storing it is possible only with an update mechanism.",
      "derived attribute (/ชื่อ ใน UML) คำนวณด้วย query หรือ VIEW ไม่เก็บเป็นคอลัมน์ จะเก็บได้ก็ต่อเมื่อมีกลไกอัปเดต",
    ],
  },
  3: {
    title: "Movies and Actors",
    req: [
      "An actor can appear in many movies, and a movie has many actors.",
      "นักแสดงเล่นได้หลายเรื่อง และหนังหนึ่งเรื่องมีหลายนักแสดง",
    ],
    er: {
      left: { name: "ACTOR", attrs: ["actorID {PK}", "name"] },
      right: { name: "MOVIE", attrs: ["movieID {PK}", "title"] },
      rel: "appears in",
      lm: [0, "n"],
      rm: [0, "n"],
    },
    bad: {
      lines: ["MOVIE(MovieID, Title, ActorID)", "ACTOR(ActorID, Name)"],
      tables: [
        {
          head: ["MovieID", "Title", "ActorID"],
          rows: [
            ["M01", "Skyline", "A01"],
            ["M01", "Skyline", "A02"],
            ["M02", "Tidewater", "A01"],
          ],
        },
      ],
    },
    think: [
      [
        "Skyline has two actors. How can both be stored without breaking the PK?",
        "Skyline มีสองนักแสดง เก็บทั้งคู่ได้อย่างไรโดยไม่ทำ PK เสีย",
      ],
      [
        "A movie is announced before casting. What goes in ActorID?",
        "หนังประกาศก่อนคัดนักแสดง ActorID ใส่อะไร",
      ],
      ["Is this relationship 1:N or M:N?", "relationship นี้เป็น 1:N หรือ M:N"],
    ],
    wrong: [
      [
        "MovieID repeats when a movie has several actors, which breaks entity integrity.",
        "MovieID ซ้ำเมื่อหนังมีหลายนักแสดง ซึ่งผิด entity integrity",
      ],
      [
        "Making (MovieID, ActorID) the PK repeats Title on every row (partial dependency).",
        "ถ้าให้ (MovieID, ActorID) เป็น PK Title จะซ้ำทุกแถว (partial dependency)",
      ],
      [
        "One foreign key on one side can only represent 1:N.",
        "FK ตัวเดียวฝั่งเดียวแทนได้แค่ 1:N",
      ],
    ],
    fix: {
      lines: [
        "ACTOR(ActorID, Name)",
        "MOVIE(MovieID, Title)",
        "CAST_MEMBER(MovieID, ActorID)",
      ],
      tables: [
        {
          head: ["MovieID", "ActorID"],
          rows: [
            ["M01", "A01"],
            ["M01", "A02"],
            ["M02", "A01"],
          ],
        },
      ],
    },
    rule: [
      "An M:N relationship becomes an associative relation whose PK combines both keys, each also a FK. A surrogate key works too.",
      "M:N กลายเป็น associative relation ที่ PK รวมสอง key และแต่ละตัวเป็น FK ด้วย ใช้ surrogate key ก็ได้",
    ],
  },
  4: {
    title: "Airlines and Flights",
    req: [
      "An airline operates many flights. Each flight is operated by exactly one airline.",
      "สายการบินหนึ่งให้บริการหลายเที่ยวบิน และแต่ละเที่ยวบินดำเนินการโดยสายการบินเดียวพอดี",
    ],
    er: {
      left: { name: "AIRLINE", attrs: ["airlineCode {PK}", "airlineName"] },
      right: {
        name: "FLIGHT",
        attrs: ["flightNo {PK}", "origin", "destination"],
      },
      rel: "operates",
      lm: [1, 1],
      rm: [0, "n"],
    },
    bad: {
      lines: [
        "AIRLINE(AirlineCode, AirlineName, FlightNo)",
        "FLIGHT(FlightNo, Origin, Destination)",
      ],
      tables: [
        {
          head: ["AirlineCode", "AirlineName", "FlightNo"],
          rows: [
            ["BS", "Blue Sky", "BS101"],
            ["BS", "Blue Sky", "BS205"],
            ["GA", "Gold Air", "GA330"],
          ],
        },
      ],
    },
    think: [
      [
        "Blue Sky operates two flights. Does AirlineCode repeat?",
        "Blue Sky ให้บริการสองเที่ยวบิน AirlineCode ซ้ำไหม",
      ],
      [
        "How is a new airline with no flights yet stored?",
        "สายการบินใหม่ที่ยังไม่มีเที่ยวบินเก็บอย่างไร",
      ],
      [
        "Can this design require every flight to have an airline?",
        "ดีไซน์นี้บังคับให้ทุกเที่ยวบินมีสายการบินได้ไหม",
      ],
    ],
    wrong: [
      [
        "AirlineCode repeats when an airline has several flights.",
        "AirlineCode ซ้ำเมื่อสายการบินมีหลายเที่ยวบิน",
      ],
      [
        "AirlineName repeats too, so updates can miss rows.",
        "AirlineName ก็ซ้ำ การอัปเดตจึงอาจพลาดบางแถว",
      ],
      [
        "An airline with no flights needs FlightNo = NULL.",
        "สายการบินที่ไม่มีเที่ยวบินต้องใส่ FlightNo = NULL",
      ],
      [
        "Nothing forces every flight to have an airline.",
        "ไม่มีอะไรบังคับให้ทุกเที่ยวบินมีสายการบิน",
      ],
    ],
    fix: {
      lines: [
        "AIRLINE(AirlineCode, AirlineName)",
        "FLIGHT(FlightNo, Origin, Destination, AirlineCode)",
        "AirlineCode is NOT NULL, a FK to AIRLINE (because of 1..1)",
      ],
      tables: [
        {
          head: ["FlightNo", "Origin", "Destination", "AirlineCode"],
          rows: [
            ["BS101", "BKK", "CNX", "BS"],
            ["BS205", "BKK", "HKT", "BS"],
            ["GA330", "BKK", "SIN", "GA"],
          ],
        },
      ],
    },
    rule: [
      "In a 1:N relationship the FK goes on the many side. An airline may have 0 flights, but every flight has exactly one airline. If the other end is 1..1, make the FK NOT NULL. If 0..1, allow NULL.",
      "ใน 1:N FK อยู่ฝั่ง many สายการบินมี 0 เที่ยวบินได้ แต่ทุกเที่ยวบินมีสายการบินเดียวพอดี ถ้าอีกฝั่งเป็น 1..1 ให้ FK เป็น NOT NULL ถ้าเป็น 0..1 ให้เป็น NULL ได้",
    ],
  },
  5: {
    title: "Recipe Quantities",
    req: [
      "A recipe uses many ingredients, and an ingredient can appear in many recipes. Each recipe states how much of each ingredient it needs.",
      "สูตรอาหารใช้หลายวัตถุดิบ และวัตถุดิบอยู่ได้หลายสูตร แต่ละสูตรระบุปริมาณของแต่ละวัตถุดิบ",
    ],
    er: {
      left: { name: "RECIPE", attrs: ["recipeID {PK}", "title"] },
      right: {
        name: "INGREDIENT",
        attrs: ["ingredientID {PK}", "name", "quantity"],
      },
      rel: "uses",
      lm: [0, "n"],
      rm: [0, "n"],
    },
    bad: {
      lines: ["INGREDIENT(IngredientID, Name, Quantity)"],
      tables: [
        {
          head: ["IngredientID", "Name", "Quantity"],
          rows: [
            ["I01", "Flour", "200 g"],
            ["I02", "Sugar", "50 g"],
          ],
        },
      ],
    },
    think: [
      [
        "Pancakes need 200 g of flour. Bread needs 500 g. Where do both values go?",
        "แพนเค้กใช้แป้ง 200 g ขนมปังใช้ 500 g ใส่ทั้งสองค่าตรงไหน",
      ],
      [
        "Does Quantity depend on the ingredient alone?",
        "Quantity ขึ้นกับวัตถุดิบอย่างเดียวหรือไม่",
      ],
      [
        "Would moving Quantity to RECIPE fix the problem?",
        "ย้าย Quantity ไป RECIPE แก้ปัญหาได้ไหม",
      ],
    ],
    wrong: [
      [
        "Quantity depends on both keys: (RecipeID, IngredientID) → Quantity.",
        "Quantity ขึ้นกับทั้งสอง key: (RecipeID, IngredientID) → Quantity",
      ],
      [
        "Each ingredient can hold only one quantity for all recipes.",
        "วัตถุดิบหนึ่งมีปริมาณได้ค่าเดียวสำหรับทุกสูตร",
      ],
      [
        "Moving it to RECIPE has the same problem from the other side.",
        "ย้ายไป RECIPE ก็มีปัญหาเดียวกันจากอีกฝั่ง",
      ],
    ],
    fix: {
      lines: ["RECIPE_INGREDIENT(RecipeID, IngredientID, Quantity)"],
      tables: [
        {
          head: ["RecipeID", "IngredientID", "Quantity"],
          rows: [
            ["R01", "I01", "200 g"],
            ["R02", "I01", "500 g"],
          ],
        },
      ],
    },
    rule: [
      "Ask whose attribute this is. If it depends on both sides, it is an attribute of the relationship (association class).",
      "ถามว่า attribute นี้เป็นของใคร ถ้าขึ้นกับทั้งสองฝั่ง ก็เป็น attribute ของ relationship (association class)",
    ],
  },
  6: {
    title: "Creators and Premium Users",
    req: [
      "An account can be a creator (has a channel name), a premium subscriber (has a plan expiry date), both, or neither (a free viewer).",
      "account เป็น creator ได้ (มีชื่อช่อง) เป็นสมาชิก premium ได้ (มีวันหมดอายุ) เป็นทั้งสองอย่าง หรือไม่เป็นเลย (ผู้ชมฟรี)",
    ],
    bad: {
      lines: [
        "{Mandatory, Disjoint (Or)} on ACCOUNT with CREATOR and PREMIUM",
        "ACCOUNT(AccountID, Email, AccountType, ChannelName, PlanExpiry)",
        "AccountType CHAR(1) NOT NULL CHECK (AccountType IN ('C', 'P'))",
      ],
    },
    think: [
      [
        "A creator buys Premium. How is that recorded?",
        "creator ซื้อ Premium บันทึกอย่างไร",
      ],
      [
        "A free viewer is neither. Which AccountType is used?",
        "ผู้ชมฟรีไม่เป็นทั้งสองอย่าง ใช้ AccountType อะไร",
      ],
      [
        "Does {Mandatory, Disjoint (Or)} match the requirement?",
        "{Mandatory, Disjoint (Or)} ตรงกับ requirement ไหม",
      ],
    ],
    wrong: [
      [
        '"Both" means an account can be in several subclasses: Nondisjoint (And), not Disjoint (Or).',
        '"ทั้งสอง" แปลว่าอยู่ได้หลาย subclass: Nondisjoint (And) ไม่ใช่ Disjoint (Or)',
      ],
      [
        '"Neither" means some accounts are in no subclass: Optional, not Mandatory.',
        '"ไม่เป็นเลย" แปลว่าบาง account ไม่อยู่ subclass ไหน: Optional ไม่ใช่ Mandatory',
      ],
      [
        'One AccountType value cannot record "both", and NOT NULL forces free viewers to pick a type.',
        'ค่า AccountType ค่าเดียวบันทึก "ทั้งสอง" ไม่ได้ และ NOT NULL บังคับผู้ชมฟรีต้องเลือกประเภท',
      ],
    ],
    fix: {
      lines: [
        "{Optional, Nondisjoint (And)} on ACCOUNT with CREATOR and PREMIUM",
        "ACCOUNT(AccountID, Email)",
        "CREATOR(AccountID, ChannelName)",
        "PREMIUM(AccountID, PlanExpiry)",
      ],
    },
    rule: [
      'Ask two questions. Can an instance be in no subclass (Optional or Mandatory)? Can it be in more than one (And or Or)? The keyword "both" signals And. Every subclass table carries the superclass PK as its own PK.',
      'ถามสองข้อ instance อยู่ใน subclass ไหนเลยไม่ได้หรือ (Optional หรือ Mandatory) อยู่ได้มากกว่าหนึ่งไหม (And หรือ Or) คำว่า "ทั้งสอง" บอกว่าเป็น And และทุกตาราง subclass ใช้ PK ของ superclass เป็น PK ของตัวเอง',
    ],
  },
  7: {
    title: "Pet Clinic Records",
    req: [
      "A clinic keeps records of pets. Many pets share the same name, owners may change their phone numbers, and a microchip number is optional.",
      "คลินิกเก็บประวัติสัตว์เลี้ยง สัตว์หลายตัวชื่อซ้ำกัน เจ้าของเปลี่ยนเบอร์ได้ และเลข microchip ไม่บังคับ",
    ],
    bad: {
      lines: [
        "PET(PetName, Species, OwnerPhone, MicrochipNo)",
        "Some teams use the owner phone as the key: PET(OwnerPhone, ...), VISIT(OwnerPhone, VisitDate, Diagnosis)",
      ],
      tables: [
        {
          head: ["PetName", "Species", "OwnerPhone", "MicrochipNo"],
          rows: [
            ["Lucky", "Dog", "081-111-1111", null],
            ["Mochi", "Cat", "082-222-2222", "900164000123"],
            ["Lucky", "Cat", "089-999-9999", null],
          ],
        },
      ],
    },
    think: [
      [
        "A second pet named Lucky arrives. Can it be added?",
        "สัตว์ตัวที่สองชื่อ Lucky มา เพิ่มได้ไหม",
      ],
      [
        "If OwnerPhone is the PK and the owner changes number, what happens to the VISIT rows?",
        "ถ้า OwnerPhone เป็น PK แล้วเจ้าของเปลี่ยนเบอร์ แถวใน VISIT จะเป็นอย่างไร",
      ],
      ["Can MicrochipNo be the PK?", "MicrochipNo เป็น PK ได้ไหม"],
    ],
    wrong: [
      [
        "Pet names repeat, so PetName is not unique.",
        "ชื่อสัตว์ซ้ำกัน PetName จึงไม่ unique",
      ],
      [
        "An owner can have several pets, and phone numbers change.",
        "เจ้าของมีสัตว์ได้หลายตัว และเบอร์โทรเปลี่ยนได้",
      ],
      [
        "MicrochipNo is optional, so it can be NULL.",
        "MicrochipNo ไม่บังคับ จึงเป็น NULL ได้",
      ],
    ],
    fix: {
      lines: ["PET(PetID, PetName, Species, OwnerPhone, MicrochipNo)"],
      code: "PetID       INT AUTO_INCREMENT PRIMARY KEY\nOwnerPhone  VARCHAR(15) NOT NULL\nMicrochipNo CHAR(15) NULL UNIQUE",
      tables: [
        {
          head: ["PetID", "PetName", "Species", "OwnerPhone"],
          rows: [
            ["1", "Lucky", "Dog", "081-111-1111"],
            ["2", "Mochi", "Cat", "082-222-2222"],
            ["3", "Lucky", "Cat", "089-999-9999"],
          ],
        },
      ],
    },
    rule: [
      "Choose a PK that is unique, NOT NULL, and never changes: an ID, not a name. Even if the requirement never mentions an ID, add one and explain it to the user. Declare the other candidate keys as UNIQUE.",
      "เลือก PK ที่ unique, NOT NULL และไม่เปลี่ยน: เป็น ID ไม่ใช่ชื่อ ถึง requirement ไม่พูดถึง ID ก็ให้เพิ่มและอธิบายให้ผู้ใช้ฟัง ส่วน candidate key อื่นประกาศเป็น UNIQUE",
    ],
  },
  8: {
    title: "Hotel Stays",
    req: [
      "A guest can stay in many rooms over time and may stay in the same room again on a later trip. Each stay records check-in and check-out dates.",
      "แขกพักได้หลายห้องตามเวลา และกลับมาพักห้องเดิมในทริปถัดไปได้ แต่ละการพักบันทึกวันเข้าและวันออก",
    ],
    bad: {
      lines: [
        "STAY(GuestID, RoomNo, CheckIn, CheckOut)",
        "INSERT INTO STAY (GuestID, RoomNo, CheckIn) VALUES ('G01', '1203', '2026-08-20');",
      ],
      tables: [
        {
          head: ["GuestID", "RoomNo", "CheckIn", "CheckOut"],
          rows: [
            ["G01", "1203", "2026-02-10", "2026-02-12"],
            ["G02", "0805", "2026-02-11", "2026-02-14"],
            ["G01", "1203", "2026-08-20", null],
          ],
        },
      ],
    },
    think: [
      [
        "Row 3: guest G01 stays in room 1203 again. Can it be inserted?",
        "แถว 3: แขก G01 พักห้อง 1203 อีกครั้ง แทรกได้ไหม",
      ],
      [
        "If not, must the old stay be deleted?",
        "ถ้าไม่ได้ ต้องลบการพักเดิมไหม",
      ],
      ["Which attribute should the PK include?", "PK ควรมี attribute ไหน"],
    ],
    wrong: [
      [
        "PK (GuestID, RoomNo) blocks a second stay in the same room (duplicate key).",
        "PK (GuestID, RoomNo) กันการพักห้องเดิมครั้งที่สอง (duplicate key)",
      ],
      [
        "The old stay would have to be deleted or overwritten, losing history.",
        "ต้องลบหรือเขียนทับการพักเดิม ประวัติจึงหาย",
      ],
    ],
    fix: {
      lines: [
        "Option A: STAY(GuestID, RoomNo, CheckIn, CheckOut), with CheckIn in the PK",
        "Option B: STAY(StayID, GuestID, RoomNo, CheckIn, CheckOut), UNIQUE (RoomNo, CheckIn)",
      ],
      demo: "pair",
    },
    rule: [
      "Repeatable events (stays, loans, rentals) need a date or a surrogate key in the key.",
      "เหตุการณ์ที่เกิดซ้ำได้ (การพัก การยืม การเช่า) ต้องมีวันที่หรือ surrogate key อยู่ใน key",
    ],
  },
  9: {
    title: "Match Statistics",
    req: [
      "A football match has many players, and the minutes each player plays in each match are recorded. Each player has a name and a position.",
      "การแข่งฟุตบอลมีผู้เล่นหลายคน และบันทึกนาทีที่ผู้เล่นแต่ละคนลงเล่นในแต่ละนัด ผู้เล่นแต่ละคนมีชื่อและตำแหน่ง",
    ],
    bad: {
      lines: [
        "MATCH_PLAYER(MatchID, PlayerID, PlayerName, Position, Minutes)",
        "FDs: (MatchID, PlayerID) → Minutes;  PlayerID → PlayerName, Position",
      ],
      tables: [
        {
          head: ["MatchID", "PlayerID", "PlayerName", "Position", "Minutes"],
          rows: [
            ["G1", "P07", "Kai", "Forward", "90"],
            ["G2", "P07", "Kai", "Forward", "75"],
            ["G3", "P07", "Kai", "Midfielder", "60"],
            ["G3", "P10", "Ben", "Goalkeeper", "90"],
          ],
        },
      ],
    },
    think: [
      [
        "Which normal form is MATCH_PLAYER in?",
        "MATCH_PLAYER อยู่ normal form ไหน",
      ],
      ["What is wrong with row 3?", "แถว 3 ผิดอะไร"],
      [
        "Can a newly signed player who has not played yet be added?",
        "นักเตะใหม่ที่ยังไม่เคยลงเล่นเพิ่มได้ไหม",
      ],
    ],
    wrong: [
      [
        "PlayerID → PlayerName, Position depends on part of the PK, so the table is only in 1NF.",
        "PlayerID → PlayerName, Position ขึ้นกับบางส่วนของ PK ตารางจึงเป็นแค่ 1NF",
      ],
      [
        "Player details repeat on every row, and row 3 already disagrees (update anomaly).",
        "รายละเอียดผู้เล่นซ้ำทุกแถว และแถว 3 ขัดกันแล้ว (update anomaly)",
      ],
      [
        "A player who has not played cannot be added (insertion anomaly).",
        "ผู้เล่นที่ยังไม่เคยลงเล่นเพิ่มไม่ได้ (insertion anomaly)",
      ],
    ],
    fix: {
      lines: [
        "PLAYER(PlayerID, PlayerName, Position)",
        "MATCH_PLAYER(MatchID, PlayerID, Minutes)",
      ],
      tables: [
        {
          head: ["PlayerID", "PlayerName", "Position"],
          rows: [
            ["P07", "Kai", "Forward"],
            ["P10", "Ben", "Goalkeeper"],
          ],
        },
        {
          head: ["MatchID", "PlayerID", "Minutes"],
          rows: [
            ["G1", "P07", "90"],
            ["G2", "P07", "75"],
            ["G3", "P07", "60"],
            ["G3", "P10", "90"],
          ],
        },
      ],
    },
    rule: [
      "When the PK is composite, check that every non-key attribute depends on the whole key.",
      "เมื่อ PK เป็น composite ให้ตรวจว่าทุก non-key attribute ขึ้นกับทั้ง key",
    ],
  },
  10: {
    title: "Delivery Riders",
    req: [
      "Each rider works in one delivery zone. Each zone has a name and a delivery fee.",
      "ไรเดอร์แต่ละคนทำงานในโซนส่งของหนึ่งโซน แต่ละโซนมีชื่อและค่าส่ง",
    ],
    bad: {
      lines: [
        "RIDER(RiderID, Name, ZoneID, ZoneName, ZoneFee)",
        "FDs: RiderID → Name, ZoneID;  ZoneID → ZoneName, ZoneFee",
      ],
      tables: [
        {
          head: ["RiderID", "Name", "ZoneID", "ZoneName", "ZoneFee"],
          rows: [
            ["R01", "Anan", "Z1", "Siam", "35"],
            ["R02", "Boon", "Z1", "Siam", "35"],
            ["R03", "Chai", "Z1", "Siam Sq", "40"],
            ["R04", "Dao", "Z2", "Silom", "30"],
          ],
        },
      ],
    },
    think: [
      [
        "If Dao (the only rider in zone Z2) leaves, what happens to zone Z2?",
        "ถ้า Dao (ไรเดอร์คนเดียวในโซน Z2) ออก โซน Z2 จะเป็นอย่างไร",
      ],
      [
        "Can a new zone with no riders be added?",
        "เพิ่มโซนใหม่ที่ยังไม่มีไรเดอร์ได้ไหม",
      ],
      ["What is wrong with row 3?", "แถว 3 ผิดอะไร"],
    ],
    wrong: [
      [
        "RiderID → ZoneID → ZoneName, ZoneFee is a transitive dependency, so the table is only in 2NF.",
        "RiderID → ZoneID → ZoneName, ZoneFee เป็น transitive dependency ตารางจึงเป็นแค่ 2NF",
      ],
      [
        "Update anomaly: zone Z1 shows two names and two fees.",
        "update anomaly: โซน Z1 มีสองชื่อและสองค่าส่ง",
      ],
      [
        "Deletion anomaly: removing Dao also removes zone Z2.",
        "deletion anomaly: ลบ Dao แล้วโซน Z2 หายไปด้วย",
      ],
      [
        "Insertion anomaly: a zone with no riders cannot be added.",
        "insertion anomaly: โซนที่ไม่มีไรเดอร์เพิ่มไม่ได้",
      ],
    ],
    fix: {
      lines: [
        "ZONE(ZoneID, ZoneName, ZoneFee)",
        "RIDER(RiderID, Name, ZoneID)",
      ],
      tables: [
        {
          head: ["ZoneID", "ZoneName", "ZoneFee"],
          rows: [
            ["Z1", "Siam", "35"],
            ["Z2", "Silom", "30"],
          ],
        },
        {
          head: ["RiderID", "Name", "ZoneID"],
          rows: [
            ["R01", "Anan", "Z1"],
            ["R02", "Boon", "Z1"],
            ["R03", "Chai", "Z1"],
            ["R04", "Dao", "Z2"],
          ],
        },
      ],
    },
    rule: [
      "Every non-key attribute must depend on the key, the whole key, and nothing but the key.",
      "ทุก non-key attribute ต้องขึ้นกับ key ทั้ง key และไม่ขึ้นกับอย่างอื่นนอกจาก key",
    ],
  },
  11: {
    title: "Cafe Prices",
    req: [
      "A cafe sells menu items whose price can change at any time. Every receipt must still show what the customer actually paid, even years later.",
      "คาเฟ่ขายเมนูที่ราคาเปลี่ยนได้ทุกเมื่อ ใบเสร็จทุกใบต้องยังแสดงสิ่งที่ลูกค้าจ่ายจริง แม้ผ่านไปหลายปี",
    ],
    bad: {
      lines: [
        "MENU_ITEM(ItemID, ItemName, CurrentPrice)",
        "SALE(SaleNo, SaleDate)",
        "SALE_ITEM(SaleNo, ItemID, Qty)",
        "The Latte price changed from 55 to 65 in July.",
      ],
      tables: [
        {
          head: ["ItemID", "ItemName", "CurrentPrice"],
          rows: [["L01", "Latte", "65"]],
        },
        { head: ["SaleNo", "ItemID", "Qty"], rows: [["S100", "L01", "2"]] },
      ],
    },
    think: [
      [
        "In May a customer paid 2 x 55 = 110 baht. What does that receipt show today?",
        "เดือนพฤษภาคมลูกค้าจ่าย 2 x 55 = 110 บาท วันนี้ใบเสร็จนั้นแสดงอะไร",
      ],
      [
        "Would storing a price in SALE_ITEM be duplicate data?",
        "การเก็บราคาใน SALE_ITEM คือข้อมูลซ้ำหรือไม่",
      ],
      [
        "Which key would a stored price depend on?",
        "ราคาที่เก็บจะขึ้นกับ key ไหน",
      ],
    ],
    wrong: [
      [
        "Old receipts and revenue reports change whenever the menu price changes.",
        "ใบเสร็จเก่าและรายงานรายได้เปลี่ยนทุกครั้งที่ราคาเมนูเปลี่ยน",
      ],
      [
        "The amount actually charged is lost, so refunds and audits cannot be checked.",
        "ยอดที่เรียกเก็บจริงหายไป จึงตรวจการคืนเงินและการ audit ไม่ได้",
      ],
      [
        'CurrentPrice answers "what does it cost now?", not "what was paid then?"',
        'CurrentPrice ตอบว่า "ตอนนี้ราคาเท่าไร" ไม่ได้ตอบว่า "ตอนนั้นจ่ายเท่าไร"',
      ],
    ],
    fix: {
      lines: [
        "MENU_ITEM(ItemID, ItemName, CurrentPrice)  used for new sales",
        "SALE_ITEM(SaleNo, ItemID, Qty, UnitPrice)  the price actually charged, copied at the time of sale",
      ],
      tables: [
        {
          head: ["SaleNo", "ItemID", "Qty", "UnitPrice"],
          rows: [
            ["S100", "L01", "2", "55"],
            ["S240", "L01", "1", "65"],
          ],
        },
      ],
    },
    rule: [
      "Keep two prices for two different facts: CurrentPrice depends on ItemID, UnitPrice depends on (SaleNo, ItemID). Copy the price when the sale happens. This is not redundancy, because the two prices mean different things.",
      "เก็บสองราคาสำหรับสองข้อเท็จจริง: CurrentPrice ขึ้นกับ ItemID ส่วน UnitPrice ขึ้นกับ (SaleNo, ItemID) copy ราคาตอนขาย นี่ไม่ใช่ redundancy เพราะสองราคามีความหมายต่างกัน",
    ],
  },
  12: {
    title: "Expense Claims",
    req: [
      "A staff member submits an expense claim with one or more items. A claim has a date, a submitter, and an approval status. Each item has a description and an amount.",
      "พนักงานยื่นใบเบิกค่าใช้จ่ายที่มีหนึ่งรายการขึ้นไป ใบเบิกมีวันที่ ผู้ยื่น และสถานะอนุมัติ แต่ละรายการมีคำอธิบายและจำนวนเงิน",
    ],
    bad: {
      lines: [
        "CLAIM(ClaimNo, LineNo, ClaimDate, StaffID, Status, ItemDesc, Amount)",
      ],
      tables: [
        {
          head: [
            "ClaimNo",
            "LineNo",
            "ClaimDate",
            "StaffID",
            "Status",
            "ItemDesc",
            "Amount",
          ],
          rows: [
            ["C01", "1", "2026-09-01", "S07", "Pending", "Taxi", "250"],
            ["C01", "2", "2026-09-01", "S07", "Pending", "Hotel", "1800"],
            ["C01", "3", "2026-09-01", "S07", "Approved", "Meal", "320"],
            ["C02", "1", "2026-09-03", "S12", "Pending", "Parking", "60"],
          ],
        },
      ],
    },
    think: [
      [
        "The manager approves claim C01. How many rows must change?",
        "ผู้จัดการอนุมัติใบเบิก C01 ต้องแก้กี่แถว",
      ],
      [
        "Row 3 says Approved. What is the real status of C01?",
        "แถว 3 เป็น Approved สถานะจริงของ C01 คืออะไร",
      ],
      [
        "How is a claim saved before any item is added?",
        "บันทึกใบเบิกก่อนมีรายการอย่างไร",
      ],
    ],
    wrong: [
      [
        "Claim-level facts repeat on every line, so they can disagree (row 3).",
        "ข้อเท็จจริงระดับใบเบิกซ้ำทุกบรรทัด จึงขัดกันได้ (แถว 3)",
      ],
      [
        "Approving one claim means updating many rows.",
        "อนุมัติใบเบิกหนึ่งใบต้องอัปเดตหลายแถว",
      ],
      [
        "A claim cannot exist before its first item.",
        "ใบเบิกมีอยู่ไม่ได้ก่อนรายการแรก",
      ],
    ],
    fix: {
      lines: [
        "CLAIM(ClaimNo, ClaimDate, StaffID, Status)",
        "CLAIM_ITEM(ClaimNo, LineNo, ItemDesc, Amount)",
      ],
      er: {
        left: {
          name: "CLAIM",
          attrs: ["claimNo {PK}", "claimDate", "staffID", "status"],
        },
        right: { name: "CLAIM_ITEM", attrs: ["lineNo", "itemDesc", "amount"] },
        rel: "contains",
        lm: [1, 1],
        rm: [1, "n"],
      },
      code: "FOREIGN KEY (ClaimNo) REFERENCES CLAIM (ClaimNo)\n  ON DELETE CASCADE",
    },
    rule: [
      "Master = facts recorded once per document. Detail = facts per line. Its PK is the master key plus a line number. CASCADE or RESTRICT on delete depends on the business rules, and RESTRICT is the default.",
      "master = ข้อเท็จจริงที่บันทึกครั้งเดียวต่อเอกสาร detail = ข้อเท็จจริงต่อบรรทัด PK คือ key ของ master กับเลขบรรทัด ส่วน CASCADE หรือ RESTRICT ตอนลบขึ้นกับกติกาธุรกิจ และค่าเริ่มต้นคือ RESTRICT",
    ],
  },
  13: {
    title: "Mobile Plan History",
    req: [
      "A mobile operator must know which package each subscriber was on during any past month, so that old bills can be checked.",
      "ผู้ให้บริการมือถือต้องรู้ว่าสมาชิกแต่ละคนใช้แพ็กเกจอะไรในแต่ละเดือนที่ผ่านมา เพื่อตรวจบิลเก่า",
    ],
    bad: {
      lines: [
        "PLAN_ROWSCRIBER(SubscriberID, Name, PackageID, PackageStartDate)",
        "PACKAGE(PackageID, PackageName, MonthlyFee)",
        "Every change runs: UPDATE PLAN_ROWSCRIBER SET PackageID = 'PK3', PackageStartDate = '2026-07-01' WHERE SubscriberID = 'SB01';",
      ],
      tables: [
        {
          head: ["SubscriberID", "Name", "PackageID", "PackageStartDate"],
          rows: [
            ["SB01", "Mai", "PK3", "2026-07-01"],
            ["SB02", "Ton", "PK1", "2025-01-15"],
          ],
        },
      ],
    },
    think: [
      [
        "Mai moved from PK1 to PK2 in March and to PK3 in July. Which package was she on in April?",
        "Mai ย้ายจาก PK1 ไป PK2 เดือนมีนาคม และไป PK3 เดือนกรกฎาคม เมษายนเธอใช้แพ็กเกจอะไร",
      ],
      [
        "What happens to the old value when the package is UPDATEd?",
        "ค่าเดิมเป็นอย่างไรเมื่อ UPDATE แพ็กเกจ",
      ],
      ["How can every change be kept?", "จะเก็บทุกการเปลี่ยนแปลงได้อย่างไร"],
    ],
    wrong: [
      [
        "UPDATE overwrites the previous package, so past states are lost.",
        "UPDATE เขียนทับแพ็กเกจเดิม สถานะในอดีตจึงหาย",
      ],
      [
        "Old bills cannot be checked against the package that applied at the time.",
        "ตรวจบิลเก่ากับแพ็กเกจที่ใช้ในตอนนั้นไม่ได้",
      ],
      [
        'The design answers "what is it now?" but not "what was it on date X?"',
        'ดีไซน์นี้ตอบได้ว่า "ตอนนี้เป็นอะไร" แต่ตอบไม่ได้ว่า "วันที่ X เป็นอะไร"',
      ],
    ],
    fix: {
      lines: [
        "PLAN_ROWSCRIBER(SubscriberID, Name)",
        "PLAN_ROWSCRIPTION(SubscriberID, StartDate, PackageID, EndDate)",
        "The current subscription is the row where EndDate IS NULL.",
      ],
      demo: "history",
    },
    rule: [
      'If the business asks "what was it on date X?", store each change as a row with a start date (and an end date) instead of overwriting.',
      'ถ้าธุรกิจถามว่า "วันที่ X เป็นอะไร" ให้เก็บแต่ละการเปลี่ยนเป็นหนึ่งแถวพร้อมวันเริ่ม (และวันสิ้นสุด) แทนการเขียนทับ',
    ],
  },
  14: {
    title: "Ticket Sales",
    req: [
      "A ticketing site records each sale with the event date, the ticket price in baht (with satang), and the number of tickets. Reports sort sales by date and add up revenue.",
      "เว็บขายตั๋วบันทึกแต่ละการขายพร้อมวันงาน ราคาตั๋วเป็นบาท (มีสตางค์) และจำนวนตั๋ว รายงานเรียงตามวันที่และรวมรายได้",
    ],
    bad: {
      code: "CREATE TABLE TICKET_SALE (\n  SaleID    INT PRIMARY KEY,\n  EventDate VARCHAR(20),\n  Price     FLOAT,\n  Qty       VARCHAR(5)\n);",
      tables: [
        {
          head: ["SaleID", "EventDate", "Price", "Qty"],
          rows: [
            ["1", "05/11/2026", "199.99", "9"],
            ["2", "2026-11-05", "0.10", "10"],
            ["3", "11/5/26", "0.20", "2"],
          ],
        },
      ],
    },
    think: [
      [
        "All three rows are for 5 Nov 2026. Will ORDER BY EventDate keep them together?",
        "ทั้งสามแถวเป็นวันที่ 5 พ.ย. 2026 ORDER BY EventDate จะเรียงให้อยู่ติดกันไหม",
      ],
      [
        "SUM(Price) should be 200.29. What will FLOAT return?",
        "SUM(Price) ควรเป็น 200.29 FLOAT จะคืนค่าอะไร",
      ],
      ["What does MAX(Qty) return?", "MAX(Qty) คืนค่าอะไร"],
    ],
    wrong: [
      [
        "Dates as text come in many formats and sort alphabetically.",
        "วันที่แบบข้อความมีหลายรูปแบบและเรียงตามตัวอักษร",
      ],
      [
        "Text columns accept anything: MySQL stored EventDate '31/02/2026' and Qty 'abc' without an error.",
        "คอลัมน์ข้อความรับได้ทุกอย่าง MySQL เก็บ EventDate '31/02/2026' และ Qty 'abc' โดยไม่ error",
      ],
      [
        "FLOAT is approximate: on MySQL 8.0, SUM(Price) returned 200.2900054976344, not 200.29.",
        "FLOAT เป็นค่าประมาณ บน MySQL 8.0 SUM(Price) ได้ 200.2900054976344 ไม่ใช่ 200.29",
      ],
      [
        "Counts as text sort as '10', '2', '9', and MAX(Qty) returns '9'.",
        "จำนวนที่เป็นข้อความเรียงเป็น '10', '2', '9' และ MAX(Qty) คืน '9'",
      ],
    ],
    fix: {
      code: "CREATE TABLE TICKET_SALE (\n  SaleID    INT AUTO_INCREMENT PRIMARY KEY,\n  EventDate DATE NOT NULL,\n  Price     DECIMAL(10,2) NOT NULL CHECK (Price >= 0),\n  Qty       INT NOT NULL CHECK (Qty > 0)\n);",
      demo: "types",
    },
    rule: [
      "Store each value in the type of its meaning: DATE for dates, DECIMAL(p,s) for money, INT for counts. Never use FLOAT for money. Add CHECK constraints such as Price >= 0 and Qty > 0.",
      "เก็บแต่ละค่าด้วยชนิดที่ตรงกับความหมาย: DATE สำหรับวันที่ DECIMAL(p,s) สำหรับเงิน INT สำหรับจำนวน ห้ามใช้ FLOAT กับเงิน และเพิ่ม CHECK เช่น Price >= 0 และ Qty > 0",
    ],
  },
  15: {
    title: "Fitness Club Members",
    req: [
      "A fitness club stores each member's 5-digit member code printed on the card (e.g., 00412), mobile phone number, full name, and whether the membership is active.",
      "ฟิตเนสเก็บรหัสสมาชิก 5 หลักที่พิมพ์บนบัตร (เช่น 00412) เบอร์มือถือ ชื่อเต็ม และสถานะสมาชิกว่า active หรือไม่",
    ],
    bad: {
      code: "CREATE TABLE MEMBER (\n  MemberCode INT PRIMARY KEY,\n  Phone      INT,\n  FullName   CHAR(255),\n  IsActive   VARCHAR(10)\n);",
      tables: [
        {
          head: ["MemberCode", "Phone", "FullName", "IsActive"],
          rows: [
            ["412", "812345678", "Ploy Srisuk", "Yes"],
            ["1057", "891112222", "Tan", "Y"],
            ["88", "912345678", "Nok Chai", "true"],
          ],
        },
      ],
    },
    think: [
      [
        "The card says 00412. What does the table show?",
        "บัตรเขียน 00412 ตารางแสดงอะไร",
      ],
      [
        "Ploy phone is 081-234-5678. What was stored? How would +66 81 234 5678 be stored?",
        "เบอร์ของ Ploy คือ 081-234-5678 เก็บเป็นอะไร และ +66 81 234 5678 จะเก็บอย่างไร",
      ],
      [
        "WHERE IsActive = 'Yes' finds how many active members?",
        "WHERE IsActive = 'Yes' เจอสมาชิก active กี่คน",
      ],
    ],
    wrong: [
      [
        "INT drops leading zeros: 00412 becomes 412 and 0812345678 becomes 812345678.",
        "INT ทิ้งเลข 0 นำหน้า 00412 กลายเป็น 412 และ 0812345678 กลายเป็น 812345678",
      ],
      [
        "INT(5) ZEROFILL only pads the display, and MySQL 8.0 warns it is deprecated.",
        "INT(5) ZEROFILL แค่เติมศูนย์ตอนแสดง และ MySQL 8.0 เตือนว่าเลิกใช้แล้ว",
      ],
      [
        "Phones need +, - and spaces. 66812345678 is out of range for INT (ERROR 1264).",
        "เบอร์โทรต้องมี + - และช่องว่าง 66812345678 เกินช่วงของ INT (ERROR 1264)",
      ],
      [
        "CHAR(255) pads every name to 255 characters.",
        "CHAR(255) เติมทุกชื่อให้ครบ 255 ตัวอักษร",
      ],
      [
        "IsActive has 'Yes', 'Y' and 'true', so WHERE IsActive = 'Yes' finds 1 of 3.",
        "IsActive มี 'Yes', 'Y' และ 'true' WHERE IsActive = 'Yes' จึงเจอ 1 จาก 3",
      ],
    ],
    fix: {
      code: "CREATE TABLE MEMBER (\n  MemberCode CHAR(5) PRIMARY KEY,\n  Phone      VARCHAR(15) NOT NULL,\n  FullName   VARCHAR(100) NOT NULL,\n  IsActive   BOOLEAN NOT NULL DEFAULT TRUE,\n  CHECK (MemberCode REGEXP '^[0-9]{5}$')\n);",
      tables: [
        {
          head: ["MemberCode", "Phone", "IsActive"],
          rows: [
            ["00412", "081-234-5678", "1"],
            ["01057", "+66 89 111 2222", "0"],
          ],
        },
      ],
    },
    rule: [
      "If you never calculate with it, it is not a number. Use CHAR(n) for fixed-length codes, VARCHAR(n) sized to the data, and BOOLEAN for yes/no. The lecturer notes it depends on the requirement: an INT formatted with leading zeros is the other option. The REGEXP check needs no memorizing.",
      "ถ้าไม่เคยเอาไปคำนวณ ก็ไม่ใช่ตัวเลข ใช้ CHAR(n) กับรหัสความยาวคงที่ VARCHAR(n) ขนาดพอดีข้อมูล และ BOOLEAN กับ yes/no อาจารย์ย้ำว่าขึ้นกับ requirement: ใช้ INT แล้วจัดรูปแบบเติมศูนย์ก็เป็นอีกทางเลือก ส่วน REGEXP ไม่ต้องท่องจำ",
    ],
  },
};

// Hotel stays: the same pair stays again. Which key lets the INSERT through?
function PairAgain({ en }) {
  const [k, setK] = useState(0);
  const opts = [
    {
      btn: "PK (GuestID, RoomNo)",
      ok: false,
      msg: [
        "ERROR 1062: duplicate entry for the key. The new stay is rejected.",
        "ERROR 1062: duplicate entry ของ key การพักใหม่ถูกปฏิเสธ",
      ],
    },
    {
      btn: "PK (GuestID, RoomNo, CheckIn)",
      ok: true,
      msg: [
        "Accepted. The same pair can repeat, since CheckIn differs.",
        "ผ่าน คู่เดิมซ้ำได้ เพราะ CheckIn ต่างกัน",
      ],
    },
    {
      btn: "StayID + UNIQUE (RoomNo, CheckIn)",
      ok: true,
      msg: [
        "Accepted. StayID is new, and no room is checked in twice at the same time.",
        "ผ่าน StayID เป็นค่าใหม่ และไม่มีห้องไหนเช็กอินซ้ำเวลาเดียวกัน",
      ],
    },
  ];
  const o = opts[k];
  const rows = [
    ["G01", "1203", "2026-02-10", "2026-02-12"],
    ["G02", "0805", "2026-02-11", "2026-02-14"],
    ...(o.ok ? [["G01", "1203", "2026-08-20", null]] : []),
  ];
  return (
    <>
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a key design", "เลือกดีไซน์ key")}
      >
        {opts.map((x, i) => (
          <button
            key={x.btn}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={k === i}
            onClick={() => setK(i)}
          >
            {x.btn}
          </button>
        ))}
      </div>
      <Tbl
        head={["GuestID", "RoomNo", "CheckIn", "CheckOut"]}
        rows={rows}
        flag={rows.map((_, i) => (o.ok && i === 2 ? "hl" : ""))}
      />
      <p style={{ margin: "4px 0", fontWeight: 600 }} aria-live="polite">
        {txr(en, "INSERT row 3: ", "INSERT แถว 3: ")}
        {txr(en, o.msg[0], o.msg[1])}
      </p>
    </>
  );
}

const PLAN_ROWS = [
  ["SB01", "2025-11-01", "PK1", "2026-02-28"],
  ["SB01", "2026-03-01", "PK2", "2026-06-30"],
  ["SB01", "2026-07-01", "PK3", null],
];

// Mobile plan history: overwrite keeps today only. History rows answer "what was it on date X?".
function HistoryQuery({ en }) {
  const [hist, setHist] = useState(true);
  const [d, setD] = useState("2026-04-10");
  const hit = PLAN_ROWS.findIndex(
    (r) => r[1] <= d && (r[3] === null || r[3] >= d),
  );
  return (
    <>
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a design", "เลือกดีไซน์")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!hist}
          onClick={() => setHist(false)}
        >
          {tx(en, "Overwrite with UPDATE", "เขียนทับด้วย UPDATE")}
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={hist}
          onClick={() => setHist(true)}
        >
          {tx(en, "One row per change", "หนึ่งแถวต่อหนึ่งการเปลี่ยน")}
        </button>
      </div>
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Which date was she billed?", "ถามวันที่ไหน")}
      >
        <span className="vis-cap" style={{ margin: 0 }}>
          {tx(en, "Which package on", "แพ็กเกจวันที่")}
        </span>
        {["2026-02-15", "2026-04-10", "2026-08-10"].map((x) => (
          <button
            key={x}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={d === x}
            onClick={() => setD(x)}
          >
            {x}
          </button>
        ))}
      </div>
      {hist ? (
        <Tbl
          head={[
            { h: "SubscriberID", k: ["PK", "FK"] },
            { h: "StartDate", k: ["PK"] },
            "PackageID",
            "EndDate",
          ]}
          rows={PLAN_ROWS}
          flag={PLAN_ROWS.map((_, i) => (i === hit ? "hl" : ""))}
        />
      ) : (
        <Tbl
          head={[
            { h: "SubscriberID", k: ["PK"] },
            "Name",
            "PackageID",
            "PackageStartDate",
          ]}
          rows={[["SB01", "Mai", "PK3", "2026-07-01"]]}
          flag={[d >= "2026-07-01" ? "hl" : "bad"]}
        />
      )}
      <p style={{ margin: "4px 0", fontWeight: 600 }} aria-live="polite">
        {hist
          ? txr(
              en,
              `On ${d} Mai was on ${PLAN_ROWS[hit][2]}.`,
              `วันที่ ${d} Mai ใช้ ${PLAN_ROWS[hit][2]}`,
            )
          : d >= "2026-07-01"
            ? txr(
                en,
                `On ${d} Mai is on PK3. Today only.`,
                `วันที่ ${d} Mai ใช้ PK3 เฉพาะวันนี้`,
              )
            : txr(
                en,
                `On ${d} nobody knows. The old value was overwritten.`,
                `วันที่ ${d} ไม่มีใครรู้ ค่าเดิมถูกเขียนทับแล้ว`,
              )}
      </p>
    </>
  );
}

// Ticket sales: the same three rows, stored with bad types and with good types.
function TypeDemo({ en }) {
  const [good, setGood] = useState(false);
  const rows = good
    ? [
        [
          "ORDER BY EventDate",
          "2026-11-05, 2026-11-05, 2026-11-05",
          tx(en, "together", "อยู่ติดกัน"),
        ],
        ["SUM(Price)", "200.29", "DECIMAL(10,2)"],
        ["MAX(Qty)", "10", "INT"],
      ]
    : [
        [
          "ORDER BY EventDate",
          "'05/11/2026', '11/5/26', '2026-11-05'",
          tx(
            en,
            "alphabetical, not by date",
            "เรียงตามตัวอักษร ไม่ใช่ตามวันที่",
          ),
        ],
        ["SUM(Price)", "200.2900054976344", "FLOAT"],
        ["MAX(Qty)", "'9'", "VARCHAR(5)"],
      ];
  return (
    <>
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose the column types", "เลือกชนิดคอลัมน์")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!good}
          onClick={() => setGood(false)}
        >
          VARCHAR, FLOAT
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={good}
          onClick={() => setGood(true)}
        >
          DATE, DECIMAL, INT
        </button>
      </div>
      <Tbl
        head={[
          tx(en, "Query", "Query"),
          tx(en, "Result", "ผลลัพธ์"),
          tx(en, "Why", "เพราะ"),
        ]}
        rows={rows}
        flag={rows.map(() => (good ? "hl" : "bad"))}
      />
    </>
  );
}

// One review case: requirement, the student's design, questions, then the fix on request.
function DesignCase({ en, n }) {
  const c = CASES[n];
  const [open, setOpen] = useState(false);
  const t = (p) => tx(en, p[0], p[1]);
  const block = (d) => (
    <>
      {d.er && (
        <ErPair
          left={d.er.left}
          right={d.er.right}
          rel={d.er.rel}
          lm={d.er.lm}
          rm={d.er.rm}
          label={`${d.er.left.name} ${mult(d.er.lm)} ${d.er.rel} ${mult(d.er.rm)} ${d.er.right.name}`}
        />
      )}
      {d.lines && (
        <div
          style={{
            fontFamily: '"Ubuntu Mono", monospace',
            fontSize: "0.85rem",
            margin: "8px 0",
          }}
        >
          {d.lines.map((l) => (
            <div key={l}>{l}</div>
          ))}
        </div>
      )}
      {d.code && <pre className="sql">{d.code}</pre>}
      {d.tables &&
        d.tables.map((tb, i) => <Tbl key={i} head={tb.head} rows={tb.rows} />)}
    </>
  );
  return (
    <div className="vis">
      <h4 style={{ margin: "0 0 6px" }}>
        {tx(en, `Case ${n}`, `Case ${n}`)} · {c.title}
      </h4>
      <p style={{ margin: "0 0 8px" }}>
        <strong>{tx(en, "Requirement: ", "Requirement: ")}</strong>
        {t(c.req)}
      </p>
      <p className="vis-cap" style={{ margin: "0 0 2px" }}>
        <strong>{txr(en, "Student's design", "ดีไซน์ของนักศึกษา")}</strong>
      </p>
      {c.er && block({ er: c.er })}
      {block(c.bad)}
      <p className="vis-cap" style={{ margin: "8px 0 2px" }}>
        <strong>{txr(en, "Think about it", "ลองคิดดู")}</strong>
      </p>
      <ol
        style={{ margin: "0 0 12px", paddingLeft: "22px", fontSize: "0.9rem" }}
      >
        {c.think.map((q) => (
          <li key={q[0]}>{t(q)}</li>
        ))}
      </ol>
      <button
        type="button"
        className="hero-chip vis-btn"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open
          ? tx(en, "Hide the fix", "ซ่อนวิธีแก้")
          : tx(en, "Show the fix", "ดูวิธีแก้")}
      </button>
      {open && (
        <div style={{ marginTop: "12px" }}>
          <p className="vis-cap" style={{ margin: "0 0 2px" }}>
            <strong>{txr(en, "What went wrong", "ผิดตรงไหน")}</strong>
          </p>
          <ul
            style={{
              margin: "0 0 10px",
              paddingLeft: "22px",
              fontSize: "0.9rem",
            }}
          >
            {c.wrong.map((w) => (
              <li key={w[0]}>{t(w)}</li>
            ))}
          </ul>
          <p className="vis-cap" style={{ margin: "0 0 2px" }}>
            <strong>{txr(en, "Corrected design", "ดีไซน์ที่แก้แล้ว")}</strong>
          </p>
          {block(c.fix)}
          {c.fix.demo === "pair" && <PairAgain en={en} />}
          {c.fix.demo === "history" && <HistoryQuery en={en} />}
          {c.fix.demo === "types" && <TypeDemo en={en} />}
          <p className="vis-cap" style={{ margin: "8px 0 0" }}>
            <strong>{txr(en, "Rule of thumb: ", "หลักจำ: ")}</strong>
            {t(c.rule)}
          </p>
        </div>
      )}
    </div>
  );
}

export function DesignCases({ en, ids }) {
  return (
    <>
      {ids.map((n) => (
        <DesignCase key={n} en={en} n={n} />
      ))}
    </>
  );
}

const CHECK_ITEMS = [
  [
    "Multivalued attribute: new relation",
    "Multivalued attribute: relation ใหม่",
  ],
  [
    "Derived attribute: compute, do not store",
    "Derived attribute: คำนวณ ไม่เก็บ",
  ],
  ["M:N: associative relation", "M:N: associative relation"],
  ["1:N: FK on the many side", "1:N: FK ฝั่ง many"],
  [
    "Relationship attribute: association class",
    "Relationship attribute: association class",
  ],
  [
    "Gen/Spec: check Optional/Mandatory, And/Or",
    "Gen/Spec: ตรวจ Optional/Mandatory และ And/Or",
  ],
  [
    "Primary key: unique, not null, stable",
    "Primary key: unique, not null, ไม่เปลี่ยน",
  ],
  [
    "Repeatable events: date or surrogate in the key",
    "เหตุการณ์ที่ซ้ำได้: วันที่หรือ surrogate ใน key",
  ],
  ["2NF: no partial dependency", "2NF: ไม่มี partial dependency"],
  ["3NF: no transitive dependency", "3NF: ไม่มี transitive dependency"],
  ["Prices: current price + price at sale", "ราคา: ราคาปัจจุบัน + ราคาตอนขาย"],
  ["Documents: master + detail tables", "เอกสาร: ตาราง master + detail"],
  [
    "History: one row per change, with dates",
    "ประวัติ: หนึ่งแถวต่อการเปลี่ยน พร้อมวันที่",
  ],
  [
    "Data types: DATE, DECIMAL, INT by meaning",
    "Data type: DATE, DECIMAL, INT ตามความหมาย",
  ],
  [
    "Codes and flags: text codes, BOOLEAN flags",
    "Code และ flag: code เป็นข้อความ flag เป็น BOOLEAN",
  ],
];

// The 15 checks as tick boxes. Ticks are not saved.
export function DesignChecklist({ en }) {
  const [on, setOn] = useState(() => CHECK_ITEMS.map(() => false));
  const done = on.filter(Boolean).length;
  return (
    <div className="vis">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
          gap: "0 16px",
        }}
      >
        {CHECK_ITEMS.map((c, i) => (
          <label
            key={c[0]}
            className="vis-check"
            style={{ display: "flex", alignItems: "center", gap: "10px" }}
          >
            <input
              type="checkbox"
              checked={on[i]}
              onChange={() => setOn((o) => o.map((v, j) => (j === i ? !v : v)))}
            />
            <span>
              {i + 1}. {tx(en, c[0], c[1])}
            </span>
          </label>
        ))}
      </div>
      <p className="vis-cap" aria-live="polite">
        {txr(
          en,
          `${done} of ${CHECK_ITEMS.length} checked. Tick each one only after you looked for it in your own design.`,
          `ติ๊กแล้ว ${done} จาก ${CHECK_ITEMS.length} ติ๊กเมื่อได้ตรวจหาข้อนั้นในดีไซน์ของตัวเองแล้วเท่านั้น`,
        )}
      </p>
    </div>
  );
}

const TS_STEPS = [
  {
    btn: "INSERT booking",
    created: "10:00:00",
    updated: "10:00:00",
    msg: [
      "created_at and updated_at are both filled by MySQL at 10:00:00. They are never listed in the INSERT.",
      "MySQL เติม created_at และ updated_at เป็น 10:00:00 ทั้งคู่ ไม่ต้องเขียนใน INSERT",
    ],
    status: "Booked",
  },
  {
    btn: "UPDATE status = 'Cancelled'",
    created: "10:00:00",
    updated: "10:00:45",
    msg: [
      "Only updated_at changed, to 10:00:45. created_at has DEFAULT only, so it applies on insert. updated_at also has ON UPDATE.",
      "มีแค่ updated_at ที่เปลี่ยนเป็น 10:00:45 created_at มีแค่ DEFAULT จึงทำงานตอน insert ส่วน updated_at มี ON UPDATE ด้วย",
    ],
    status: "Cancelled",
  },
  {
    btn: "Run the same UPDATE again",
    created: "10:00:00",
    updated: "10:00:45",
    msg: [
      "Rows matched: 1, Changed: 0. The value did not change, so ON UPDATE CURRENT_TIMESTAMP does not fire. updated_at keeps 10:00:45.",
      "Rows matched: 1, Changed: 0 ค่าไม่เปลี่ยน ON UPDATE CURRENT_TIMESTAMP จึงไม่ทำงาน updated_at ยังเป็น 10:00:45",
    ],
    status: "Cancelled",
  },
];

// Lab 10 task 5: what DEFAULT and ON UPDATE CURRENT_TIMESTAMP do.
export function TimestampDemo({ en }) {
  const [s, setS] = useState(0);
  const x = TS_STEPS[s];
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a statement", "เลือกคำสั่ง")}
      >
        {TS_STEPS.map((q, i) => (
          <button
            key={q.btn}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={s === i}
            onClick={() => setS(i)}
          >
            {i + 1}. {q.btn}
          </button>
        ))}
      </div>
      <Tbl
        head={["booking_no", "status", "created_at", "updated_at"]}
        rows={[
          ["1", x.status, `2026-11-02 ${x.created}`, `2026-11-02 ${x.updated}`],
        ]}
        cellHl={(i, j) => (s === 1 && j === 3) || (s === 0 && j >= 2)}
      />
      <p className="vis-cap" aria-live="polite">
        {txr(en, x.msg[0], x.msg[1])}
      </p>
    </div>
  );
}

const CREATE_LEVELS = [
  ["room_type", "member"],
  ["room"],
  ["room_facility", "booking"],
];

// Lab 10 task 3: parents first to create, children first to drop.
export function CreateOrder({ en }) {
  const [drop, setDrop] = useState(false);
  const lv = drop ? [...CREATE_LEVELS].reverse() : CREATE_LEVELS;
  const ref = {
    room: "room_type",
    room_facility: "room",
    booking: "member, room",
  };
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Create or drop", "สร้างหรือลบ")}
      >
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={!drop}
          onClick={() => setDrop(false)}
        >
          CREATE order
        </button>
        <button
          type="button"
          className="hero-chip vis-btn"
          aria-pressed={drop}
          onClick={() => setDrop(true)}
        >
          DROP order
        </button>
      </div>
      <ol style={{ margin: "0 0 8px", paddingLeft: "22px" }}>
        {lv.map((l) => (
          <li key={l.join()} style={{ marginBottom: "6px" }}>
            {l.map((t) => (
              <span
                key={t}
                className="chip chip-pk"
                style={{
                  marginRight: "6px",
                  fontSize: "12px",
                  padding: "5px 8px",
                }}
              >
                {t}
              </span>
            ))}
            <span className="vis-cap">
              {l
                .map((t) =>
                  ref[t] ? `${t} points at ${ref[t]}` : `${t} has no FK`,
                )
                .join("; ")}
            </span>
          </li>
        ))}
      </ol>
      <p className="vis-cap" aria-live="polite">
        {drop
          ? txr(
              en,
              "Drop in reverse: a table that others point at can only go after they are gone.",
              "ลบย้อนกลับ: ตารางที่ตารางอื่นชี้มา ลบได้หลังจากตารางเหล่านั้นหายไปแล้ว",
            )
          : txr(
              en,
              "A referenced (parent) table must exist before any table whose FK points to it. Tables in the same row can go in either order.",
              "ตารางที่ถูกอ้างอิง (parent) ต้องมีก่อนตารางที่มี FK ชี้ไปหา ตารางในแถวเดียวกันสร้างลำดับไหนก็ได้",
            )}
      </p>
    </div>
  );
}

const TS = [
  { n: "created_at", t: "TIMESTAMP", k: ["NN"] },
  { n: "updated_at", t: "TIMESTAMP", k: ["NN"] },
];
export const COSPACE = [
  {
    name: "room_type",
    cols: [
      { n: "type_code", t: "CHAR(3)", k: ["PK"] },
      { n: "type_name", t: "VARCHAR(40)", k: ["NN", "UK"] },
      { n: "hourly_rate", t: "DECIMAL(8,2)", k: ["NN", "CK"] },
      ...TS,
    ],
  },
  {
    name: "member",
    cols: [
      { n: "member_id", t: "INT", k: ["PK"] },
      { n: "full_name", t: "VARCHAR(100)", k: ["NN"] },
      { n: "email", t: "VARCHAR(100)", k: ["NN", "UK"] },
      { n: "phone", t: "VARCHAR(15)", k: ["NN"] },
      ...TS,
    ],
  },
  {
    name: "room",
    cols: [
      { n: "room_code", t: "CHAR(4)", k: ["PK"] },
      { n: "room_name", t: "VARCHAR(50)", k: ["NN"] },
      { n: "capacity", t: "TINYINT", k: ["NN", "CK"] },
      { n: "type_code", t: "CHAR(3)", k: ["FK", "NN"] },
      ...TS,
    ],
  },
  {
    name: "room_facility",
    cols: [
      { n: "room_code", t: "CHAR(4)", k: ["PK", "FK"] },
      { n: "facility", t: "VARCHAR(30)", k: ["PK"] },
      ...TS,
    ],
  },
  {
    name: "booking",
    cols: [
      { n: "booking_no", t: "INT", k: ["PK"] },
      { n: "member_id", t: "INT", k: ["FK", "NN"] },
      { n: "room_code", t: "CHAR(4)", k: ["FK", "NN"] },
      { n: "booking_date", t: "DATE", k: ["NN"] },
      { n: "start_time", t: "TIME", k: ["NN"] },
      { n: "end_time", t: "TIME", k: ["NN", "CK"] },
      { n: "status", t: "VARCHAR(10)", k: ["NN", "CK"] },
      ...TS,
    ],
  },
];

export const COSPACE_REQS = [
  {
    id: "br1",
    label: "BR1 Email required, unique",
    table: "member",
    col: "email",
    en: "Required is NOT NULL. Unique is UNIQUE. Name the constraint.",
    th: "ต้องมีค่า คือ NOT NULL ไม่ซ้ำ คือ UNIQUE และตั้งชื่อ constraint",
    sql: "email VARCHAR(100) NOT NULL,\nCONSTRAINT uq_member_email UNIQUE (email)",
  },
  {
    id: "br2a",
    label: "BR2 Capacity above 0",
    table: "room",
    col: "capacity",
    en: "A rule on one column is a CHECK.",
    th: "กฎบนคอลัมน์เดียวใช้ CHECK",
    sql: "capacity TINYINT NOT NULL,\nCONSTRAINT chk_room_capacity CHECK (capacity > 0)",
  },
  {
    id: "br2b",
    label: "BR2 Several facilities",
    table: "room_facility",
    col: ["room_code", "facility"],
    en: "A multivalued attribute becomes a new table. Its PK is the room key plus the value.",
    th: "multivalued attribute กลายเป็นตารางใหม่ PK คือ key ของ room รวมกับค่านั้น",
    sql: "CONSTRAINT pk_room_facility\n  PRIMARY KEY (room_code, facility)",
  },
  {
    id: "br3",
    label: "BR3 Type name unique, rate above 0",
    table: "room_type",
    col: ["type_name", "hourly_rate"],
    en: "UNIQUE for the name, CHECK for the rate. typeCode → typeName is why ROOM_TYPE exists at all.",
    th: "UNIQUE กับชื่อ CHECK กับ rate และ typeCode → typeName คือเหตุผลที่ต้องมี ROOM_TYPE",
    sql: "CONSTRAINT uq_room_type_name UNIQUE (type_name),\nCONSTRAINT chk_room_type_rate CHECK (hourly_rate > 0)",
  },
  {
    id: "br4",
    label: "BR4 End later than start",
    table: "booking",
    col: "end_time",
    en: "A rule between two columns of the same row is a table-level CHECK.",
    th: "กฎระหว่างสองคอลัมน์ในแถวเดียวกันเป็น CHECK ระดับตาราง",
    sql: "CONSTRAINT chk_booking_time\n  CHECK (end_time > start_time)",
  },
  {
    id: "br5",
    label: "BR5 Status list, default Booked",
    table: "booking",
    col: "status",
    en: "CHECK for the allowed list, DEFAULT for a new booking.",
    th: "CHECK สำหรับรายการที่อนุญาต DEFAULT สำหรับ booking ใหม่",
    sql: "status VARCHAR(10) NOT NULL DEFAULT 'Booked',\nCONSTRAINT chk_booking_status\n  CHECK (status IN ('Booked', 'Cancelled'))",
  },
  {
    id: "br6",
    label: "BR6 Automatic timestamps",
    table: "all",
    col: ["created_at", "updated_at"],
    en: "In every table. DEFAULT fills created_at on insert. ON UPDATE refreshes updated_at when a value changes. Users never type them.",
    th: "ทุกตาราง DEFAULT เติม created_at ตอน insert ON UPDATE รีเฟรช updated_at เมื่อค่าเปลี่ยน ผู้ใช้ไม่ต้องพิมพ์",
    sql: "created_at TIMESTAMP NOT NULL\n  DEFAULT CURRENT_TIMESTAMP,\nupdated_at TIMESTAMP NOT NULL\n  DEFAULT CURRENT_TIMESTAMP\n  ON UPDATE CURRENT_TIMESTAMP",
  },
  {
    id: "br7a",
    label: "BR7 Used rows cannot be deleted",
    table: "booking",
    col: ["member_id", "room_code"],
    en: "RESTRICT blocks deleting a member, room or room type that is still used. It is also the default.",
    th: "RESTRICT กันการลบ member, room หรือ room type ที่ยังถูกใช้ และเป็นค่าเริ่มต้นด้วย",
    sql: "CONSTRAINT fk_booking_member FOREIGN KEY (member_id)\n  REFERENCES member (member_id)\n  ON DELETE RESTRICT ON UPDATE CASCADE",
  },
  {
    id: "br7b",
    label: "BR7 Deleting a room deletes its facilities",
    table: "room_facility",
    col: "room_code",
    en: "CASCADE on the facility FK removes a room facility list together with the room.",
    th: "CASCADE ที่ FK ของ facility ลบรายการ facility ไปพร้อมกับ room",
    sql: "CONSTRAINT fk_facility_room FOREIGN KEY (room_code)\n  REFERENCES room (room_code)\n  ON DELETE CASCADE ON UPDATE CASCADE",
  },
];

const COSPACE_STAGES = [
  {
    id: "Task 1.1",
    en: "facilities [0..*] is multivalued, so ROOM is not in 1NF. Move it to ROOM_FACILITY with PK (roomCode, facility). roomCode is also a FK.",
    th: "facilities [0..*] เป็น multivalued ROOM จึงไม่เป็น 1NF ย้ายไป ROOM_FACILITY โดยมี PK (roomCode, facility) และ roomCode เป็น FK ด้วย",
    tables: [
      {
        name: "ROOM",
        cols: [
          { n: "roomCode", k: ["PK"] },
          { n: "roomName" },
          { n: "capacity" },
          { n: "typeCode" },
          { n: "typeName" },
          { n: "hourlyRate" },
        ],
      },
      {
        name: "ROOM_FACILITY",
        hl: true,
        tag: "new",
        cols: [
          { n: "roomCode", k: ["PK", "FK"], hl: true },
          { n: "facility", k: ["PK"], hl: true },
        ],
      },
    ],
  },
  {
    id: "Task 1.2",
    en: "F4: typeCode → typeName, hourlyRate gives roomCode → typeCode → typeName. A transitive dependency, so ROOM is only in 2NF. With a single-column PK there is no partial dependency, so 2NF is already fine. The split is lossless because typeCode is the key of ROOM_TYPE.",
    th: "F4: typeCode → typeName, hourlyRate ทำให้ roomCode → typeCode → typeName เป็น transitive dependency ROOM จึงเป็นแค่ 2NF PK คอลัมน์เดียวไม่มี partial dependency จึงผ่าน 2NF อยู่แล้ว การแยกไม่สูญเสียข้อมูลเพราะ typeCode เป็น key ของ ROOM_TYPE",
    tables: [
      {
        name: "ROOM",
        hl: true,
        cols: [
          { n: "roomCode", k: ["PK"] },
          { n: "roomName" },
          { n: "capacity" },
          { n: "typeCode", k: ["FK"], hl: true },
        ],
      },
      {
        name: "ROOM_TYPE",
        hl: true,
        tag: "new",
        cols: [
          { n: "typeCode", k: ["PK"], hl: true },
          { n: "typeName", hl: true },
          { n: "hourlyRate", hl: true },
        ],
      },
    ],
  },
  {
    id: "Task 1.3",
    en: "MEMBER has two determinants, memberID and email. Both are candidate keys. BOOKING has one, bookingNo, the PK. Every determinant is a candidate key, so both are already in BCNF. Answer: yes.",
    th: "MEMBER มีสอง determinant คือ memberID และ email ทั้งคู่เป็น candidate key BOOKING มีหนึ่งตัวคือ bookingNo ซึ่งเป็น PK ทุก determinant เป็น candidate key จึงเป็น BCNF อยู่แล้ว คำตอบ: ใช่",
    tables: [
      {
        name: "MEMBER",
        cols: [
          { n: "memberID", k: ["PK"] },
          { n: "fullName" },
          { n: "email", k: ["UK"] },
          { n: "phone" },
        ],
      },
      {
        name: "BOOKING",
        cols: [
          { n: "bookingNo", k: ["PK"] },
          { n: "memberID", k: ["FK", "NN"] },
          { n: "roomCode", k: ["FK", "NN"] },
          { n: "bookingDate" },
          { n: "startTime" },
          { n: "endTime" },
          { n: "status" },
        ],
      },
    ],
  },
];

// Lab 10 tasks 1.1 to 1.3: normalizing the CoSpace design.
export function CoSpaceNormalize({ en }) {
  const [s, setS] = useState(0);
  const x = COSPACE_STAGES[s];
  return (
    <div className="vis">
      <div
        className="vis-controls"
        role="group"
        aria-label={tx(en, "Choose a task", "เลือกข้อ")}
      >
        {COSPACE_STAGES.map((q, i) => (
          <button
            key={q.id}
            type="button"
            className="hero-chip vis-btn"
            aria-pressed={s === i}
            onClick={() => setS(i)}
          >
            {q.id}
          </button>
        ))}
      </div>
      <p
        className="vis-cap"
        aria-live="polite"
        style={{ marginTop: 0, marginBottom: "12px" }}
      >
        {txr(en, x.en, x.th)}
      </p>
      <TableGroup tables={x.tables} />
    </div>
  );
}
