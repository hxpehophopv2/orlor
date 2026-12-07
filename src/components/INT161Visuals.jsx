import React, { useState } from "react";
import { ArrowRight, Check, X, Minus } from "lucide-react";
import { rich161 } from "./Gloss";
import { QUERIES, SCHEMA_LINES, PULL_COLUMNS, pullLine, jsonWithBigInt, BRAND_ROW, SLIDE_JWT, decodeJwt, tamper, GATE_STEPS, GATE_SCENARIOS, gate, tokenAt, ACCESS_MIN, REFRESH_MIN, allows, ROLES, ROLE_ROUTES, nameRule, priceRule, objectRule, productQuery, QUERY_CASES, queryString, ERROR_CASES, WHERE_CASES, runProducts, pageWindow, TOY_TOTAL, BRAND_CASES, fmt, SHAPES, EXAM_STEPS, progress } from "./int161Math";

// Interactive graphics for the INT161 class pages. Every graphic takes `en` (true = English labels).
// Controls are real buttons using the shared .vis / .vis-btn rules from index.css.

const tx = (en, a, b) => (en ? a : b);
const txr = (en, a, b) => rich161(en ? a : b, en);

const box = (on) => ({
  border: `1px solid ${on ? "var(--orange-dark)" : "var(--line)"}`,
  background: on ? "var(--orange-soft)" : "var(--paper-alt)",
  borderRadius: 10,
  padding: "8px 12px",
  fontFamily: '"Ubuntu Mono", monospace',
  fontSize: "0.88rem",
  transition: "background 200ms ease-out, border-color 200ms ease-out",
});
const flow = { display: "flex", flexWrap: "wrap", alignItems: "center", gap: 8, margin: "4px 0 12px" };
const HL = { background: "var(--orange-light)", fontWeight: 700, borderRadius: 4, padding: "1px 3px", outline: "1px solid var(--orange-dark)" };
const mono = { fontFamily: '"Ubuntu Mono", monospace' };

/* ---------- Where does each piece of the request land? ---------- */

const PARTS = [
  {
    k: "params",
    label: ["Path", "Path"],
    text: "5",
    code: "req.params.id",
    value: '"5"',
    why: ["The :id in the route pattern. It names which subject.", ":id ใน route pattern บอกว่าเป็น subject ไหน"],
  },
  {
    k: "query",
    label: ["Query", "Query"],
    text: "page=2&size=10",
    code: "req.query",
    value: '{ page: "2", size: "10" }',
    why: ["After the ?. Optional extras like filter and page. Values arrive as strings.", "หลัง ? เป็นตัวเลือกเสริม เช่น filter และ page ค่าที่ได้เป็น string"],
  },
  {
    k: "body",
    label: ["Body", "Body"],
    text: '{ "title": "Web Technology", "credit": 1 }',
    code: "req.body",
    value: '{ title: "Web Technology", credit: 1 }',
    why: ["The data to save. It only exists after express.json() has parsed it.", "ข้อมูลที่จะบันทึก มีค่าก็ต่อเมื่อ express.json() แปลงให้แล้ว"],
  },
];

export function RequestAnatomy({ en }) {
  const [sel, setSel] = useState(0);
  const cur = PARTS[sel];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Part of the request", "ส่วนของ request")}>
        {PARTS.map((p, i) => (
          <button key={p.k} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)}>
            {p.label[en ? 0 : 1]}
          </button>
        ))}
      </div>
      <div style={{ ...mono, fontSize: "0.9rem", overflowX: "auto", whiteSpace: "pre", paddingBottom: 6 }}>
        <span>PUT /api/subjects/</span>
        <mark style={{ background: "transparent", color: "inherit", ...(sel === 0 ? HL : {}) }}>5</mark>
        <span>?</span>
        <mark style={{ background: "transparent", color: "inherit", ...(sel === 1 ? HL : {}) }}>page=2&amp;size=10</mark>
        <br />
        <mark style={{ background: "transparent", color: "inherit", ...(sel === 2 ? HL : {}) }}>{PARTS[2].text}</mark>
      </div>
      <div className="vis-two" aria-live="polite" style={{ marginTop: 8 }}>
        <div className="vis-col">
          <h4>{tx(en, "Read it with", "อ่านด้วย")}</h4>
          <code>{cur.code}</code>
        </div>
        <div className="vis-col">
          <h4>{tx(en, "You get", "ได้ค่า")}</h4>
          <code>{cur.value}</code>
        </div>
      </div>
      <p className="vis-cap">{txr(en, cur.why[0], cur.why[1])}</p>
    </div>
  );
}

/* ---------- Controller, Service, Repository ---------- */

const LAYERS = [
  {
    name: "Controller",
    who: ["Reception desk", "โต๊ะ reception"],
    job: ["Takes the HTTP request, hands it on, sends the HTTP response.", "รับ HTTP request ส่งต่อ และส่ง HTTP response"],
    has: ["Routing, mapping, validation", "Routing, mapping, validation"],
    not: ["Business logic, DB code", "Business logic, DB code"],
    line: "res.status(404).json({ message: 'Subject not found' })",
  },
  {
    name: "Service",
    who: ["Doctor", "หมอ"],
    job: ["Applies the rules and decides. Can call several repositories.", "ใช้กฎและตัดสินใจ เรียกได้หลาย repository"],
    has: ["Business logic, calculations", "Business logic, การคำนวณ"],
    not: ["HTTP or DB details", "รายละเอียด HTTP หรือ DB"],
    line: "service.getSubjectById(id)",
  },
  {
    name: "Repository",
    who: ["Records office", "ห้องเก็บเวชระเบียน"],
    job: ["Reads and writes the database. Nothing else.", "อ่านเขียน database อย่างเดียว"],
    has: ["Queries, persistence", "Query, persistence"],
    not: ["Business logic, HTTP", "Business logic, HTTP"],
    line: "pool.query('SELECT * FROM subjects WHERE id = ?', [id])",
  },
];

export function LayerWalk({ en }) {
  const [sel, setSel] = useState(0);
  const L = LAYERS[sel];
  const nodes = ["Client", ...LAYERS.map((l) => l.name), "Database"];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Layer", "Layer")}>
        {LAYERS.map((l, i) => (
          <button key={l.name} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)}>
            {l.name}
          </button>
        ))}
      </div>
      <div style={flow} aria-hidden="true">
        {nodes.map((n, i) => (
          <React.Fragment key={n}>
            {i > 0 && <ArrowRight size={16} color="var(--ink-soft)" />}
            <span style={box(i === sel + 1)}>{n}</span>
          </React.Fragment>
        ))}
      </div>
      <div aria-live="polite">
        <p style={{ margin: "0 0 6px", fontWeight: 600 }}>
          {L.name} = {tx(en, L.who[0], L.who[1])}
        </p>
        <p style={{ margin: "0 0 10px" }}>{txr(en, L.job[0], L.job[1])}</p>
        <div className="vis-two">
          <div className="vis-col">
            <h4>{tx(en, "Should contain", "ควรมี")}</h4>
            {tx(en, L.has[0], L.has[1])}
          </div>
          <div className="vis-col">
            <h4>{tx(en, "Should not contain", "ไม่ควรมี")}</h4>
            {tx(en, L.not[0], L.not[1])}
          </div>
        </div>
        <p style={{ ...mono, fontSize: "0.85rem", margin: "10px 0 0", overflowX: "auto", whiteSpace: "pre" }}>{L.line}</p>
      </div>
    </div>
  );
}

/* ---------- Middleware order ---------- */

const ORDERS = {
  before: { label: ["json, then router", "json แล้ว router"], steps: ["Client", "express.json()", "Router", "Response"], ok: true },
  after: { label: ["router, then json", "router แล้ว json"], steps: ["Client", "Router", "express.json()"], ok: false },
  off: { label: ["no json", "ไม่มี json"], steps: ["Client", "Router"], ok: false },
};

export function MiddlewarePipe({ en }) {
  const [o, setO] = useState("before");
  const cur = ORDERS[o];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Middleware setup", "การตั้ง middleware")}>
        {Object.entries(ORDERS).map(([k, v]) => (
          <button key={k} type="button" className="hero-chip vis-btn" aria-pressed={o === k} onClick={() => setO(k)}>
            {v.label[en ? 0 : 1]}
          </button>
        ))}
      </div>
      <div style={flow} aria-hidden="true">
        {cur.steps.map((s, i) => (
          <React.Fragment key={s}>
            {i > 0 && <ArrowRight size={16} color="var(--ink-soft)" />}
            <span style={box(s === "express.json()")}>{s}</span>
          </React.Fragment>
        ))}
      </div>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col">
          <h4>{tx(en, "Inside the route handler", "ใน route handler")}</h4>
          <code>req.body = {cur.ok ? '{ title: "Web Technology" }' : "undefined"}</code>
        </div>
        <div className="vis-col">
          <h4>{tx(en, "Result", "ผลลัพธ์")}</h4>
          {cur.ok ? (
            <code>200 {tx(en, "subject saved", "บันทึก subject แล้ว")}</code>
          ) : (
            <code>500 TypeError: Cannot set properties of undefined (setting 'id')</code>
          )}
        </div>
      </div>
      <p className="vis-cap">
        {txr(
          en,
          cur.ok
            ? "A request passes through the middleware in the order you wrote them. The body is parsed before the router reads it."
            : "The router ran before anything parsed the body, so req.body is undefined. Always put app.use(express.json()) above the routers.",
          cur.ok
            ? "request ผ่าน middleware ตามลำดับที่เขียน body ถูกแปลงก่อนที่ router จะอ่าน"
            : "router ทำงานก่อนที่จะมีใครแปลง body ทำให้ req.body เป็น undefined ต้องวาง app.use(express.json()) ไว้เหนือ router เสมอ",
        )}
      </p>
    </div>
  );
}

/* ---------- One HTTP round trip ---------- */

const TRIP = {
  request: {
    label: ["Request", "Request"],
    lines: [
      ["GET /user HTTP/1.1", "line", ["First line: the method, the URL and the version. The method says what to do.", "บรรทัดแรก: method, URL และ version method บอกว่าจะทำอะไร"]],
      ["Host: localhost:3000", "header", ["Headers: name and value lines about the message. Host says which machine.", "Header: บรรทัด name และ value เกี่ยวกับข้อความ Host บอกว่าเครื่องไหน"]],
      ["Accept: application/json", "header", ["Headers can say what the client can read.", "Header บอกได้ว่า client อ่านอะไรได้"]],
      ["", "gap", null],
      ['{ "name": "Somchai" }', "body", ["Body: the data itself. GET usually has none. POST and PUT carry JSON here.", "Body: ตัวข้อมูล GET มักไม่มี POST และ PUT ส่ง JSON ตรงนี้"]],
    ],
  },
  response: {
    label: ["Response", "Response"],
    lines: [
      ["HTTP/1.1 200 OK", "line", ["Status line: the version and a status code. 200 means it worked.", "Status line: version และ status code 200 แปลว่าสำเร็จ"]],
      ["Content-Type: application/json", "header", ["Headers tell the client how to read the body. Without the right Content-Type a browser may print JSON as plain text.", "Header บอก client ว่าจะอ่าน body อย่างไร ถ้าไม่ตั้ง Content-Type ให้ถูก browser อาจพิมพ์ JSON เป็นข้อความธรรมดา"]],
      ["Content-Length: 24", "header", ["How many characters the body has, so the receiver can tell if it all arrived.", "body มีกี่ตัวอักษร ผู้รับจะได้เช็คได้ว่ามาครบไหม"]],
      ["", "gap", null],
      ['{ "name": "John Doe" }', "body", ["Body: the answer data. For an API this is usually JSON.", "Body: ข้อมูลที่ตอบกลับ สำหรับ API มักเป็น JSON"]],
    ],
  },
};

export function HttpRoundTrip({ en }) {
  const [side, setSide] = useState("request");
  const [sel, setSel] = useState(0);
  const cur = TRIP[side];
  const pick = (k) => { setSide(k); setSel(0); };
  const note = cur.lines[sel][2];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Message", "ข้อความ")}>
        {Object.entries(TRIP).map(([k, v]) => (
          <button key={k} type="button" className="hero-chip vis-btn" aria-pressed={side === k} onClick={() => pick(k)}>
            {v.label[en ? 0 : 1]}
          </button>
        ))}
      </div>
      <div style={{ ...flow, flexWrap: "nowrap" }} aria-hidden="true">
        <span style={box(side === "request")}>{tx(en, "Client", "Client")}</span>
        <ArrowRight size={16} color="var(--ink-soft)" style={{ transform: side === "request" ? "none" : "rotate(180deg)", transition: "transform 200ms ease-out" }} />
        <span style={box(side === "response")}>{tx(en, "Server", "Server")}</span>
      </div>
      <div role="group" aria-label={tx(en, "Lines of the message", "บรรทัดของข้อความ")} style={{ display: "grid", gap: 6 }}>
        {cur.lines.map(([text, kind], i) =>
          kind === "gap" ? (
            <div key={i} aria-hidden="true" style={{ height: 6, borderBottom: "1px dashed var(--line)" }} />
          ) : (
            <button
              key={i}
              type="button"
              className="hero-chip vis-btn"
              aria-pressed={sel === i}
              onClick={() => setSel(i)}
              style={{ justifyContent: "flex-start", textAlign: "left", ...mono, fontSize: "0.85rem" }}
            >
              {text}
            </button>
          ),
        )}
      </div>
      <p className="vis-cap" aria-live="polite">{note && txr(en, note[0], note[1])}</p>
    </div>
  );
}

/* ---------- Which status code? ---------- */

const CASES = [
  { k: "ok", label: ["Found it", "เจอข้อมูล"], code: "200 OK", why: ["The request worked and the response carries the data.", "request สำเร็จและ response มีข้อมูล"] },
  { k: "created", label: ["Saved a new row", "บันทึกแถวใหม่"], code: "201 Created", why: ["A POST made a new resource.", "POST สร้าง resource ใหม่"] },
  { k: "missing", label: ["Row not found", "ไม่เจอข้อมูล"], code: "404 Not Found", why: ["The URL is fine but that resource does not exist.", "URL ถูก แต่ไม่มี resource นั้น"] },
  { k: "nologin", label: ["Not logged in", "ยังไม่ login"], code: "401 Unauthorized", why: ["The client has not proved who it is.", "client ยังไม่ได้ยืนยันตัวตน"] },
  { k: "noright", label: ["Logged in, no right", "login แล้วแต่ไม่มีสิทธิ์"], code: "403 Forbidden", why: ["We know who you are, and you may not do this.", "รู้ว่าเป็นใคร แต่ไม่มีสิทธิ์ทำสิ่งนี้"] },
  { k: "crash", label: ["Our code crashed", "code ของเราพัง"], code: "500 Internal Server Error", why: ["A bug on the server. The client did nothing wrong.", "bug ฝั่ง server client ไม่ได้ทำอะไรผิด"] },
];

export function StatusPicker({ en }) {
  const [sel, setSel] = useState(0);
  const c = CASES[sel];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "What happened", "เกิดอะไรขึ้น")}>
        {CASES.map((x, i) => (
          <button key={x.k} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)}>
            {x.label[en ? 0 : 1]}
          </button>
        ))}
      </div>
      <div className="vis-col" aria-live="polite">
        <h4>{tx(en, "Send back", "ส่งกลับ")}</h4>
        <code style={{ fontSize: "1.05rem" }}>{c.code}</code>
        <p className="vis-cap">{txr(en, c.why[0], c.why[1])}</p>
      </div>
    </div>
  );
}

/* ---------- Event queue: who answers first ---------- */

const JOBS = [
  { n: "A", label: ["Needs the database", "ต้องรอ database"], t: 4 },
  { n: "B", label: ["Static page", "หน้าที่ส่งได้เลย"], t: 1 },
  { n: "C", label: ["Static page", "หน้าที่ส่งได้เลย"], t: 1 },
];

export function EventQueue({ en }) {
  const [async_, setAsync] = useState(true);
  // Sequential: each job waits for the one before. Event queue: a slow job does not hold the others.
  let clock = 0;
  const rows = JOBS.map((j) => {
    const done = async_ ? j.t : (clock += j.t);
    return { ...j, done };
  });
  const order = [...rows].sort((a, b) => a.done - b.done || a.n.localeCompare(b.n)).map((r) => r.n).join(", ");
  const max = Math.max(...rows.map((r) => r.done));
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "How requests are handled", "วิธีจัดการ request")}>
        <button type="button" className="hero-chip vis-btn" aria-pressed={!async_} onClick={() => setAsync(false)}>
          {tx(en, "One by one", "ทีละอัน")}
        </button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={async_} onClick={() => setAsync(true)}>
          {tx(en, "Event queue", "Event queue")}
        </button>
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {rows.map((r) => (
          <div key={r.n} style={{ display: "grid", gridTemplateColumns: "28px 1fr 64px", alignItems: "center", gap: 8 }}>
            <b style={mono}>{r.n}</b>
            <div style={{ background: "var(--paper-alt)", borderRadius: 6, height: 18 }} aria-hidden="true">
              <div className="vis-block" style={{ width: `${(r.done / max) * 100}%`, height: "100%", background: "var(--orange-dark)", borderRadius: 6 }} />
            </div>
            <span style={{ ...mono, fontSize: "0.8rem" }}>{tx(en, `reply at ${r.done}`, `ตอบที่ ${r.done}`)}</span>
          </div>
        ))}
      </div>
      <div aria-live="polite">
        <p style={{ margin: "10px 0 2px", fontWeight: 600 }}>{tx(en, "Reply order", "ลำดับที่ตอบ")}: {order}</p>
        <p className="vis-cap">
          {rows.map((r) => `${r.n} = ${r.label[en ? 0 : 1]}`).join(" · ")}
        </p>
        <p className="vis-cap">
          {txr(
            en,
            async_
              ? "A slow request does not hold the others. Whoever finishes first is answered first."
              : "B and C wait behind A. One slow request holds up everyone.",
            async_
              ? "request ที่ช้าไม่ขวางอันอื่น ใครเสร็จก่อนได้ตอบก่อน"
              : "B และ C ต้องรอหลัง A request ช้าอันเดียวขวางทุกคน",
          )}
        </p>
      </div>
    </div>
  );
}

/* ---------- Pull a URL apart ---------- */

const URLS = [
  "/user?name=Somchai&fav_subj=Back-end Dev&fav_subj=Front-end Dev",
  "/user/123",
  "/multiplication-table/7",
  "/multiplication-table?number=7",
];

export function UrlParser({ en }) {
  const [sel, setSel] = useState(0);
  const u = new URL(URLS[sel], "http://localhost:3000");
  const raw = u.pathname.split("/");
  const segs = raw.filter(Boolean);
  const names = [...new Set([...u.searchParams.keys()])];
  const row = (k, v) => (
    <div className="vis-col" key={k}>
      <h4 style={mono}>{k}</h4>
      <code>{v}</code>
    </div>
  );
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Request URL", "URL ของ request")}>
        {URLS.map((x, i) => (
          <button key={x} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)} style={{ ...mono, fontSize: "0.8rem" }}>
            {x.length > 26 ? x.slice(0, 24) + "..." : x}
          </button>
        ))}
      </div>
      <p style={{ ...mono, fontSize: "0.85rem", overflowX: "auto", whiteSpace: "pre", margin: "0 0 8px" }}>{URLS[sel]}</p>
      <div className="vis-two" aria-live="polite">
        {row("urlObj.pathname", JSON.stringify(u.pathname))}
        {row("pathname.split('/')", JSON.stringify(raw))}
        {row(".filter(Boolean)", JSON.stringify(segs))}
        {names.length
          ? names.map((k) => row(`params.getAll('${k}')`, JSON.stringify(u.searchParams.getAll(k))))
          : row("params.get('name')", String(u.searchParams.get("name")))}
        {sel === 3 && row("params.get('number')", JSON.stringify(u.searchParams.get("number")))}
      </div>
      <p className="vis-cap">
        {txr(
          en,
          "split on a leading slash gives an empty first piece, so filter(Boolean) drops it. A name that was not sent gives null. Every value is a string, even 7.",
          "split ตรง / ตัวแรกจะได้ชิ้นว่าง filter(Boolean) จึงตัดทิ้ง ชื่อที่ไม่ได้ส่งมาจะได้ null ทุกค่าเป็น string แม้แต่ 7",
        )}
      </p>
    </div>
  );
}

/* ---------- Method + target = what happens ---------- */

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"];
const TARGETS = [
  { k: "col", path: "/api/v1/products", label: ["Collection", "Collection"] },
  { k: "one", path: "/api/v1/products/1", label: ["One item", "รายการเดียว"] },
];
const ACTIONS = {
  "GET col": { sql: "SELECT * FROM products", body: false, ok: "200 OK", does: ["List all products. Returns a JSON array. Big tables should be paged.", "ดึงสินค้าทั้งหมด ได้ JSON array ตารางใหญ่ควรแบ่งหน้า"] },
  "GET one": { sql: "SELECT * FROM products WHERE id = 1", body: false, ok: "200 OK, or 404", does: ["Get product 1. Returns one JSON object.", "ดึงสินค้า id 1 ได้ JSON object เดียว"] },
  "POST col": { sql: "INSERT INTO products (...) VALUES (...)", body: true, ok: "201 Created", does: ["Create a new product from the JSON body.", "สร้างสินค้าใหม่จาก JSON body"] },
  "PUT one": { sql: "UPDATE products SET ... WHERE id = 1", body: true, ok: "200 OK, or 404", does: ["Replace product 1 with the body. Send every field.", "แทนที่สินค้า id 1 ด้วย body ส่งครบทุก field"] },
  "PATCH one": { sql: "UPDATE products SET active = 0 WHERE id = 1", body: true, ok: "200 OK, or 404", does: ["Change only some fields, such as switching a product off.", "แก้เฉพาะบาง field เช่น ปิดการใช้งานสินค้า"] },
  "DELETE one": { sql: "DELETE FROM products WHERE id = 1", body: false, ok: "204 No Content", does: ["Remove product 1. No body is needed, and none comes back.", "ลบสินค้า id 1 ไม่ต้องส่ง body และไม่มี body ตอบกลับ"] },
};

export function EndpointBuilder({ en }) {
  const [m, setM] = useState("GET");
  const [tg, setTg] = useState("col");
  const a = ACTIONS[`${m} ${tg}`];
  const path = TARGETS.find((x) => x.k === tg).path;
  const group = (label, items, val, set, text) => (
    <div className="vis-controls" role="group" aria-label={label}>
      <span className="vis-cap" style={{ margin: 0, minWidth: 74 }}>{label}</span>
      {items.map((x) => (
        <button key={x.k ?? x} type="button" className="hero-chip vis-btn" aria-pressed={val === (x.k ?? x)} onClick={() => set(x.k ?? x)}>
          {text(x)}
        </button>
      ))}
    </div>
  );
  return (
    <div className="vis">
      {group(tx(en, "Method", "Method"), METHODS, m, setM, (x) => x)}
      {group(tx(en, "Target", "เป้าหมาย"), TARGETS, tg, setTg, (x) => x.label[en ? 0 : 1])}
      <p style={{ ...mono, fontSize: "0.95rem", margin: "4px 0 10px", overflowX: "auto", whiteSpace: "pre" }}>{m} {path}</p>
      <div aria-live="polite">
        {a ? (
          <>
            <div className="vis-two">
              <div className="vis-col"><h4>{tx(en, "Same as SQL", "เทียบเท่า SQL")}</h4><code>{a.sql}</code></div>
              <div className="vis-col"><h4>{tx(en, "JSON body", "JSON body")}</h4>{a.body ? tx(en, "Required", "ต้องส่ง") : tx(en, "None", "ไม่ต้อง")}</div>
              <div className="vis-col"><h4>{tx(en, "Success", "สำเร็จ")}</h4><code>{a.ok}</code></div>
            </div>
            <p className="vis-cap">{tx(en, a.does[0], a.does[1])}</p>
          </>
        ) : (
          <p className="vis-cap">{tx(en, "Not used in this design. Pick another pair.", "ไม่ได้ใช้ในแบบนี้ ลองเลือกคู่อื่น")}</p>
        )}
      </div>
    </div>
  );
}

/* ---------- Spot the bad URI ---------- */

const URIS = [
  ["/api/v1/products", true, ["Good: plural noun, lowercase, versioned.", "ดี: คำนามพหูพจน์ ตัวพิมพ์เล็ก มี version"]],
  ["/api/v1/getProducts", false, ["A verb. The HTTP method already says get.", "เป็น verb HTTP method บอกอยู่แล้วว่า get"]],
  ["/api/v1/Products", false, ["Use lowercase only.", "ใช้ตัวพิมพ์เล็กทั้งหมด"]],
  ["/api/v1/product", false, ["Keep plurals consistent. Use /products even to fetch one.", "ใช้พหูพจน์ให้สม่ำเสมอ แม้ดึงรายการเดียวก็ /products"]],
  ["/api/v1/order_items", false, ["Underscores are snake_case, for databases. Use a hyphen: order-items.", "underscore คือ snake_case ของ database ใน URI ใช้ขีดกลาง: order-items"]],
  ["/api/v1/products/", false, ["No trailing slash when nothing follows it.", "ห้ามมี / ท้ายสุดเมื่อไม่มีอะไรตามหลัง"]],
  ["/api/v1/devices.xml", false, ["No file extensions in a URI.", "ห้ามใส่นามสกุลไฟล์ใน URI"]],
  ["/api/v1/customers/1/orders", true, ["Good: a sub-collection, the orders of customer 1.", "ดี: sub-collection คือ order ของ customer 1"]],
];

export function UriChecker({ en }) {
  const [sel, setSel] = useState(null);
  const r = sel === null ? null : URIS[sel];
  return (
    <div className="vis">
      <p className="vis-cap" style={{ marginTop: 0 }}>{tx(en, "Pick a URI to see the verdict.", "เลือก URI เพื่อดูผล")}</p>
      <div style={{ display: "grid", gap: 6 }} role="group" aria-label="URI">
        {URIS.map(([u], i) => (
          <button key={u} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)} style={{ justifyContent: "flex-start", ...mono, fontSize: "0.85rem" }}>
            {u}
          </button>
        ))}
      </div>
      <div aria-live="polite" style={{ marginTop: 10 }}>
        {r && (
          <p style={{ margin: 0 }}>
            <b>{r[1] ? tx(en, "Good", "ผ่าน") : tx(en, "Fix it", "ต้องแก้")}.</b> {txr(en, r[2][0], r[2][1])}
          </p>
        )}
      </div>
    </div>
  );
}

/* ---------- Glued SQL vs placeholder ---------- */

const INPUTS = ["18", "0 OR 1=1"];

export function InjectionDemo({ en }) {
  const [sel, setSel] = useState(0);
  const v = INPUTS[sel];
  const evil = sel === 1;
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "What the user sends as age", "ค่า age ที่ผู้ใช้ส่งมา")}>
        <span className="vis-cap" style={{ margin: 0 }}>{tx(en, "Input", "ค่าที่ส่ง")}</span>
        {INPUTS.map((x, i) => (
          <button key={x} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)} style={mono}>
            {x}
          </button>
        ))}
      </div>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col">
          <h4>{tx(en, "Glued into the text", "ต่อเข้าไปในข้อความ")}</h4>
          <code style={{ display: "block", overflowX: "auto", whiteSpace: "pre" }}>{`'SELECT * FROM students WHERE age > ' + age`}</code>
          <p className="vis-cap">{tx(en, "The database receives:", "database ได้รับ:")}</p>
          <code style={{ display: "block", overflowX: "auto", whiteSpace: "pre" }}>{`SELECT * FROM students WHERE age > ${v}`}</code>
          <p className="vis-cap"><b>{evil ? tx(en, "Every row comes back. The input became part of the command.", "ได้ทุกแถว ค่าที่ส่งกลายเป็นส่วนของคำสั่ง") : tx(en, "Works, this time.", "ใช้ได้ ครั้งนี้")}</b></p>
        </div>
        <div className="vis-col">
          <h4>{tx(en, "Prepared statement", "Prepared statement")}</h4>
          <code style={{ display: "block", overflowX: "auto", whiteSpace: "pre" }}>{`pool.query('SELECT * FROM students WHERE age > ?', [age])`}</code>
          <p className="vis-cap">{tx(en, "The command and the value travel separately:", "คำสั่งกับค่าถูกส่งแยกกัน:")}</p>
          <code style={{ display: "block", overflowX: "auto", whiteSpace: "pre" }}>{`? = ${JSON.stringify(v)}`}</code>
          <p className="vis-cap"><b>{evil ? tx(en, "The whole text is one value, not a number. No extra rows leak.", "ทั้งข้อความเป็นแค่ค่าเดียว ไม่ใช่ตัวเลข จึงไม่มีแถวหลุดมา") : tx(en, "Same result, and safe.", "ผลเหมือนกันและปลอดภัย")}</b></p>
        </div>
      </div>
    </div>
  );
}

/* ---------- What pool.query gives back ---------- */

const KINDS = {
  SELECT: {
    sql: "SELECT * FROM subjects",
    first: ["rows", "an array of plain objects, one per row", "array ของ object หนึ่งต่อหนึ่งแถว"],
    shape: "[ [ { id: 1, subject_code: 'INT 100', ... }, ... ], [ ...fields ] ]",
    use: ["Take index 0. A single match is still an array with one item, and no match is an empty array.", "ใช้ index 0 ผลที่เจอแค่หนึ่งก็ยังเป็น array ที่มีหนึ่งรายการ และถ้าไม่เจอจะเป็น array ว่าง"],
  },
  INSERT: {
    sql: "INSERT INTO subjects (...) VALUES (?, ?, ?)",
    first: ["ResultSetHeader", "object สรุปผลการเขียน", "object สรุปผลการเขียน"],
    shape: "[ { affectedRows: 1, insertId: 18 }, undefined ]",
    use: ["affectedRows tells you it worked. insertId is the new AUTO_INCREMENT id, so you can read the row back.", "affectedRows บอกว่าสำเร็จ insertId คือ id ใหม่จาก AUTO_INCREMENT เอาไปอ่านแถวนั้นกลับมาได้"],
  },
  UPDATE: {
    sql: "UPDATE subjects SET credit = ? WHERE id = ?",
    first: ["ResultSetHeader", "object สรุปผลการเขียน", "object สรุปผลการเขียน"],
    shape: "[ { affectedRows: 1 }, undefined ]",
    use: ["affectedRows 1 means that row changed. 0 means no row had that id. Never forget the WHERE.", "affectedRows 1 คือแถวนั้นเปลี่ยน 0 คือไม่มีแถวที่ id นั้น อย่าลืม WHERE เด็ดขาด"],
  },
  DELETE: {
    sql: "DELETE FROM subjects WHERE id = ?",
    first: ["ResultSetHeader", "object สรุปผลการเขียน", "object สรุปผลการเขียน"],
    shape: "[ { affectedRows: 1 }, undefined ]",
    use: ["affectedRows greater than 0 means something was removed. Without WHERE the whole table goes.", "affectedRows มากกว่า 0 คือมีบางอย่างถูกลบ ถ้าไม่มี WHERE จะหายทั้งตาราง"],
  },
};

export function ResultShape({ en }) {
  const [k, setK] = useState("SELECT");
  const r = KINDS[k];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "SQL command", "คำสั่ง SQL")}>
        {Object.keys(KINDS).map((x) => (
          <button key={x} type="button" className="hero-chip vis-btn" aria-pressed={k === x} onClick={() => setK(x)}>{x}</button>
        ))}
      </div>
      <p style={{ ...mono, fontSize: "0.85rem", margin: "0 0 8px", overflowX: "auto", whiteSpace: "pre" }}>await pool.query(&apos;{r.sql}&apos;)</p>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>{tx(en, "Index 0", "Index 0")}</h4><b>{r.first[0]}</b><p className="vis-cap">{tx(en, r.first[1], r.first[2])}</p></div>
        <div className="vis-col"><h4>{tx(en, "You get", "ได้ค่า")}</h4><code style={{ display: "block", overflowX: "auto", whiteSpace: "pre" }}>{r.shape}</code></div>
      </div>
      <p className="vis-cap">{txr(en, r.use[0], r.use[1])}</p>
    </div>
  );
}

/* ---------- Read an error from the top ---------- */

const ERR_LINES = [
  {
    k: "msg",
    text: "Error: Unknown column 'id' in 'where clause'",
    label: ["Message", "Message"],
    why: ["Say what is wrong. The database does not know a column called id.", "บอกว่าผิดอะไร database ไม่รู้จักคอลัมน์ชื่อ id"],
    do: ["Open the table and read its real column names. Here the key is country_id, so the template's id must change.", "เปิดตารางดูชื่อคอลัมน์จริง ในที่นี้ key ชื่อ country_id จึงต้องเปลี่ยน id ใน template"],
  },
  {
    k: "frame",
    text: "    at async findOne (src/repositories/country-repository.js:24:29)",
    label: ["First line of your code", "บรรทัดแรกที่เป็น code ของเรา"],
    why: ["Where it died: a file and a line. In the IDE you can click it.", "ตายที่ไหน: ไฟล์และบรรทัด ใน IDE คลิกได้"],
    do: ["Go there and look at the SQL that is written. The WHERE uses id.", "ไปที่นั่นแล้วดู SQL ที่เขียนไว้ WHERE ใช้ id"],
  },
  {
    k: "exit",
    text: "Process exited with code 1",
    label: ["Exit code", "Exit code"],
    why: ["The program did not handle the error, so Node stopped. The whole back end is down.", "โปรแกรมไม่ได้จัดการ error Node จึงหยุด back end ทั้งตัวล่ม"],
    do: ["Fix the cause, then handle errors properly. That is the next class.", "แก้ที่สาเหตุ แล้วจัดการ error ให้ถูกต้อง คือเรื่องของคลาสถัดไป"],
  },
];

export function ErrorReader({ en }) {
  const [sel, setSel] = useState(0);
  const cur = ERR_LINES[sel];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Part of the error", "ส่วนของ error")}>
        {ERR_LINES.map((l, i) => (
          <button key={l.k} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)}>
            {l.label[en ? 0 : 1]}
          </button>
        ))}
      </div>
      <pre style={{ ...mono, fontSize: "0.82rem", margin: "0 0 10px", overflowX: "auto", background: "var(--paper-alt)", border: "1px solid var(--line)", borderRadius: 10, padding: 10 }} aria-label={tx(en, "Example error", "ตัวอย่าง error")}>
        {ERR_LINES.map((l, i) => (
          <span key={l.k} style={{ display: "block", background: sel === i ? "var(--orange-light)" : "transparent", fontWeight: sel === i ? 700 : 400, borderRadius: 4 }}>{l.text}</span>
        ))}
      </pre>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>{tx(en, "It tells you", "บอกว่า")}</h4>{txr(en, cur.why[0], cur.why[1])}</div>
        <div className="vis-col"><h4>{tx(en, "So you", "ดังนั้นเรา")}</h4>{txr(en, cur.do[0], cur.do[1])}</div>
      </div>
      <p className="vis-cap">{tx(en, "Example only. Your file name and line will differ.", "เป็นตัวอย่าง ชื่อไฟล์และบรรทัดของคุณจะต่างไป")}</p>
    </div>
  );
}

/* ---------- Where does the error get caught? ---------- */

const CHAIN = ["main()", "a()", "b()"];
const CATCH_AT = [
  { k: "none", label: ["Nowhere", "ไม่ดักเลย"], at: -1 },
  { k: "b", label: ["In b()", "ใน b()"], at: 2 },
  { k: "a", label: ["In a()", "ใน a()"], at: 1 },
  { k: "main", label: ["In main()", "ใน main()"], at: 0 },
];

export function CallStack({ en }) {
  const [k, setK] = useState("none");
  const c = CATCH_AT.find((x) => x.k === k);
  // The error starts in b() (index 2) and moves up toward main() (index 0).
  const reach = c.at < 0 ? 0 : c.at;
  const died = c.at < 0;
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Where you write try and catch", "ที่ที่เขียน try และ catch")}>
        {CATCH_AT.map((x) => (
          <button key={x.k} type="button" className="hero-chip vis-btn" aria-pressed={k === x.k} onClick={() => setK(x.k)}>
            {x.label[en ? 0 : 1]}
          </button>
        ))}
      </div>
      <div style={{ display: "grid", gap: 6 }} aria-hidden="true">
        {CHAIN.map((f, i) => {
          const passed = i >= reach;
          const catcher = c.at === i;
          return (
            <div key={f} style={{ ...box(catcher), display: "flex", justifyContent: "space-between", marginLeft: i * 18, opacity: passed || catcher ? 1 : 0.5 }}>
              <span>{f}</span>
              <span>
                {i === 2 ? tx(en, "error starts here", "error เกิดที่นี่") : passed ? tx(en, "error passes up", "error ผ่านขึ้นไป") : ""}
                {catcher ? " " + tx(en, "| caught", "| ดักได้") : ""}
              </span>
            </div>
          );
        })}
        <div style={{ ...box(false), marginLeft: 0, opacity: died ? 1 : 0.5 }}>{tx(en, "runtime", "runtime")}{died ? " : " + tx(en, "stops the program", "หยุดโปรแกรม") : ""}</div>
      </div>
      <div className="vis-two" aria-live="polite" style={{ marginTop: 10 }}>
        <div className="vis-col">
          <h4>{tx(en, "Program", "โปรแกรม")}</h4>
          {died ? tx(en, "Dies. Exit code 1. Nothing after the error runs.", "ตาย exit code 1 ไม่มีอะไรหลัง error ถูกรัน") : tx(en, "Keeps running. Exit code 0.", "รันต่อได้ exit code 0")}
        </div>
        <div className="vis-col">
          <h4>{tx(en, "For a back end", "สำหรับ back end")}</h4>
          {died ? tx(en, "The server stops listening. Every client is cut off.", "server หยุดรอรับ ทุก client ถูกตัดขาด") : tx(en, "The server survives and can answer the client with an error.", "server รอดและตอบ error กลับไปให้ client ได้")}
        </div>
      </div>
      <p className="vis-cap">{tx(en, "You can catch at any level. Catching once, high up, means one place to fix.", "ดักที่ระดับไหนก็ได้ ดักที่เดียวระดับสูงแปลว่ามีที่เดียวให้แก้")}</p>
    </div>
  );
}

/* ---------- Express error middleware: order matters ---------- */

const SETUPS = {
  last: {
    label: ["Handler last", "handler อยู่ท้ายสุด"],
    order: ["express.json()", "routers", "error handler"],
    result: ["JSON, with the right status code", "JSON พร้อม status code ที่ถูกต้อง"],
    body: '{ "statusCode": 409, "message": "Duplicate entry", "path": "/countries" }',
    ok: true,
    why: ["Any error from the routers falls through to the handler.", "error จาก router ใดก็ตามจะตกลงมาที่ handler"],
  },
  none: {
    label: ["No handler", "ไม่มี handler"],
    order: ["express.json()", "routers"],
    result: ["Express default: an HTML page", "ค่าเริ่มต้นของ Express: หน้า HTML"],
    body: "<pre>Error: Duplicate entry ... at ...</pre>",
    ok: false,
    why: ["The front end gets HTML it cannot read as JSON, and the stack trace may show table names.", "front end ได้ HTML ที่อ่านเป็น JSON ไม่ได้ และ stack trace อาจเผยชื่อ table"],
  },
  first: {
    label: ["Handler first", "handler อยู่หน้าสุด"],
    order: ["error handler", "express.json()", "routers"],
    result: ["Express default: an HTML page", "ค่าเริ่มต้นของ Express: หน้า HTML"],
    body: "<pre>Error: Duplicate entry ... at ...</pre>",
    ok: false,
    why: ["Errors only travel forward. A handler placed before the routers never sees their errors.", "error เดินไปข้างหน้าเท่านั้น handler ที่อยู่ก่อน router จึงไม่เห็น error ของมัน"],
  },
};

export function ErrorFlow({ en }) {
  const [k, setK] = useState("last");
  const s = SETUPS[k];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Where app.use puts the handler", "ตำแหน่งของ handler ใน app.use")}>
        {Object.entries(SETUPS).map(([key, v]) => (
          <button key={key} type="button" className="hero-chip vis-btn" aria-pressed={k === key} onClick={() => setK(key)}>
            {v.label[en ? 0 : 1]}
          </button>
        ))}
      </div>
      <div style={flow} aria-hidden="true">
        {s.order.map((x, i) => (
          <React.Fragment key={x}>
            {i > 0 && <ArrowRight size={16} color="var(--ink-soft)" />}
            <span style={box(x === "error handler" && s.ok)}>app.use: {x}</span>
          </React.Fragment>
        ))}
      </div>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>{tx(en, "The client gets", "client ได้รับ")}</h4><b>{tx(en, s.result[0], s.result[1])}</b></div>
        <div className="vis-col"><h4>{tx(en, "Body", "Body")}</h4><code style={{ display: "block", overflowX: "auto", whiteSpace: "pre" }}>{s.body}</code></div>
      </div>
      <p className="vis-cap">{txr(en, s.why[0], s.why[1])}</p>
    </div>
  );
}

/* ---------- Page, limit, offset calculator ---------- */

const TOTAL = 138;
const LIMITS = [10, 20, 50, 500];

export function PageCalc({ en }) {
  const [rawPage, setRawPage] = useState(2);
  const [rawLimit, setRawLimit] = useState(20);
  // Same rules as the pagination middleware: page at least 1, limit at most 100.
  const page = Math.max(rawPage, 1);
  const limit = Math.min(rawLimit, 100);
  const offset = (page - 1) * limit;
  const totalPages = Math.ceil(TOTAL / limit);
  const from = Math.min(offset + 1, TOTAL);
  const to = Math.min(offset + limit, TOTAL);
  const rows = [
    ["offset", `(${page} - 1) x ${limit} = ${offset}`],
    ["SQL", `LIMIT ${limit} OFFSET ${offset}`],
    ["items", offset >= TOTAL ? tx(en, "none: past the last page", "ไม่มี: เกินหน้าสุดท้าย") : `${from} to ${to}`],
    ["totalPages", `ceil(${TOTAL} / ${limit}) = ${totalPages}`],
    ["hasNextPage", String(page * limit < TOTAL)],
    ["hasPrevPage", String(page > 1)],
  ];
  return (
    <div className="vis">
      <label className="vis-cap" style={{ display: "block", margin: 0 }} htmlFor="pc-page">
        {tx(en, `page = ${rawPage} (the client sent this)`, `page = ${rawPage} (ที่ client ส่งมา)`)}
      </label>
      <input id="pc-page" className="vis-range" type="range" min={-2} max={9} value={rawPage} onChange={(e) => setRawPage(Number(e.target.value))} />
      <div className="vis-controls" role="group" aria-label="limit">
        <span className="vis-cap" style={{ margin: 0 }}>limit</span>
        {LIMITS.map((l) => (
          <button key={l} type="button" className="hero-chip vis-btn" aria-pressed={rawLimit === l} onClick={() => setRawLimit(l)}>{l}</button>
        ))}
      </div>
      <p className="vis-cap" style={{ marginTop: 0 }}>
        {tx(en, `${TOTAL} items in total. The server uses page = ${page} and limit = ${limit}.`, `มี ${TOTAL} รายการรวม server ใช้ page = ${page} และ limit = ${limit}`)}
        {rawPage !== page ? " " + tx(en, "Page was raised to 1.", "page ถูกปรับเป็น 1") : ""}
        {rawLimit !== limit ? " " + tx(en, "Limit was capped at 100.", "limit ถูกจำกัดที่ 100") : ""}
      </p>
      <div className="vis-two" aria-live="polite">
        {rows.map(([k, v]) => (
          <div className="vis-col" key={k}><h4 style={mono}>{k}</h4><code>{v}</code></div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Entity to DTO ---------- */

const FIELDS = [
  ["id", "id", true],
  ["name", "name", true],
  ["email", "email", true],
  ["password_hash", null, false],
  ["role", "role", true],
  ["created_at", null, false],
];

export function EntityDto({ en }) {
  const [dto, setDto] = useState(true);
  const shown = dto ? FIELDS.filter((f) => f[2]) : FIELDS;
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "What the client gets", "สิ่งที่ client ได้รับ")}>
        <button type="button" className="hero-chip vis-btn" aria-pressed={!dto} onClick={() => setDto(false)}>{tx(en, "Send the entity", "ส่ง entity")}</button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={dto} onClick={() => setDto(true)}>{tx(en, "Send a DTO", "ส่ง DTO")}</button>
      </div>
      <pre style={{ ...mono, fontSize: "0.85rem", margin: 0, overflowX: "auto", background: "var(--paper-alt)", border: "1px solid var(--line)", borderRadius: 10, padding: 10 }} aria-live="polite">
        {"{\n"}
        {shown.map((f, i) => (
          <span key={f[0]} style={{ display: "block", background: !f[2] ? "var(--fail-bg)" : "transparent", color: !f[2] ? "var(--fail)" : "inherit" }}>
            {`  "${f[0]}": ...${i < shown.length - 1 ? "," : ""}`}
          </span>
        ))}
        {"}"}
      </pre>
      <p className="vis-cap" aria-live="polite">
        {dto
          ? tx(en, "password_hash and created_at never leave the server. The shape is the same on every endpoint. Even a hashed password should not be sent, because a hash can be attacked by brute force.", "password_hash และ created_at ไม่ออกจาก server รูปแบบเหมือนกันทุก endpoint แม้เป็น hash ก็ไม่ควรส่ง เพราะ hash ถูกโจมตีแบบ brute force ได้")
          : tx(en, "Every column goes out, including the secret one in red.", "ทุกคอลัมน์ออกไป รวมถึงตัวที่เป็นความลับสีแดง")}
      </p>
    </div>
  );
}

/* ---------- Mock exam score tally ---------- */

const SCORES = [
  ["GET /student-info", 10, ["Identity", "ยืนยันตัวตน"]],
  ["GET /brands and /brands/:id", 10, ["Brands", "Brands"]],
  ["GET /products (page, limit, summary DTO)", 30, ["Products", "Products"]],
  ["GET /products/:id (detail DTO)", 10, ["Products", "Products"]],
  ["POST /products", 10, ["Products", "Products"]],
  ["PUT /products/:id", 10, ["Products", "Products"]],
  ["DELETE /products/:id", 5, ["Products", "Products"]],
];

export function ScoreBoard({ en }) {
  const [on, setOn] = useState(() => SCORES.map(() => false));
  const sum = SCORES.reduce((a, s, i) => a + (on[i] ? s[1] : 0), 0);
  const max = SCORES.reduce((a, s) => a + s[1], 0);
  return (
    <div className="vis">
      <div style={{ display: "grid", gap: 4 }} role="group" aria-label={tx(en, "Endpoints that pass", "endpoint ที่ผ่าน")}>
        {SCORES.map(([name, pts], i) => (
          <label className="vis-check" key={name} style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <input type="checkbox" checked={on[i]} onChange={() => setOn(on.map((v, j) => (j === i ? !v : v)))} />
            <span style={{ ...mono, fontSize: "0.85rem", flex: 1 }}>{name}</span>
            <b>{pts}</b>
          </label>
        ))}
      </div>
      <p style={{ margin: "10px 0 0", fontWeight: 600 }} aria-live="polite">
        {tx(en, `Itemized score: ${sum} of ${max}`, `คะแนนที่ระบุรายข้อ: ${sum} จาก ${max}`)}
      </p>
      <p className="vis-cap">
        {txr(
          en,
          "Each endpoint is scored on its own, so a half-working project still earns points. The spec says the full total is 100, but its sections add up to 85. The other 15 are not itemized.",
          "แต่ละ endpoint ให้คะแนนแยกกัน โปรเจกต์ที่ทำได้ครึ่งเดียวก็ยังได้คะแนน ใบงานบอกว่าคะแนนเต็มคือ 100 แต่รวมแต่ละส่วนได้ 85 อีก 15 ไม่ได้แจกแจง",
        )}
      </p>
    </div>
  );
}

/* ---------- Class 12: Prisma ORM ---------- */

const preBox = { ...mono, fontSize: "0.85rem", margin: 0, overflowX: "auto", background: "var(--paper-alt)", border: "1px solid var(--line)", borderRadius: 10, padding: 10, whiteSpace: "pre-wrap", overflowWrap: "anywhere" };

export function QueryTranslator({ en }) {
  const [sel, setSel] = useState(1);
  const q = QUERIES[sel];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Prisma method", "method ของ Prisma")}>
        {QUERIES.map((x, i) => (
          <button key={x.op} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)} style={mono}>{x.op}</button>
        ))}
      </div>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>{tx(en, "Class 4 repository", "repository ในคลาส 4")}</h4><pre style={preBox}>{q.old.join("\n")}</pre></div>
        <div className="vis-col"><h4>Prisma</h4><pre style={preBox}>{q.prisma}</pre></div>
      </div>
      <p className="vis-cap" aria-live="polite" style={mono}>{tx(en, "SQL, roughly: ", "SQL โดยประมาณ: ")}{q.sql}</p>
      <p className="vis-cap" aria-live="polite"><b>{tx(en, "If the id does not exist: ", "ถ้าไม่มี id นั้น: ")}</b>{txr(en, q.missing[0], q.missing[1])}</p>
    </div>
  );
}

export function SchemaInspector({ en }) {
  const [sel, setSel] = useState(3);
  const [code, [a, b], col] = SCHEMA_LINES[sel];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Line of the model", "บรรทัดของ model")}>
        {SCHEMA_LINES.map(([c], i) => (
          <button key={c} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)} style={mono}>{c.split(" ")[0]}</button>
        ))}
      </div>
      <pre style={preBox}>{code}</pre>
      <div className="vis-two" aria-live="polite" style={{ marginTop: 8 }}>
        <div className="vis-col"><h4>{tx(en, "What it says", "ความหมาย")}</h4><p className="vis-cap">{txr(en, a, b)}</p></div>
        <div className="vis-col"><h4>{tx(en, "MySQL column", "คอลัมน์ใน MySQL")}</h4><code style={{ display: "block", overflowX: "auto", whiteSpace: "pre" }}>{col}</code></div>
      </div>
    </div>
  );
}

export function BigIntToggle({ en }) {
  const [fix, setFix] = useState(false);
  let out, ok = true;
  try { out = jsonWithBigInt(BRAND_ROW, fix); } catch (e) { out = e.message; ok = false; }
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "JSON replacer", "JSON replacer")}>
        <button type="button" className="hero-chip vis-btn" aria-pressed={!fix} onClick={() => setFix(false)}>{tx(en, "No replacer", "ไม่มี replacer")}</button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={fix} onClick={() => setFix(true)}>{tx(en, "With replacer", "มี replacer")}</button>
      </div>
      <pre style={preBox}>{fix
        ? 'app.set("json replacer", (key, value) =>\n  typeof value === "bigint" ? value.toString() : value\n);\napp.use("/brands", brandRouter);'
        : 'app.use("/brands", brandRouter);'}</pre>
      <div className="vis-two" aria-live="polite" style={{ marginTop: 8 }}>
        <div className="vis-col"><h4>GET /brands/1</h4><b style={{ color: ok ? "var(--ink)" : "var(--fail)" }}>{ok ? "200 OK" : "500"}</b></div>
        <div className="vis-col"><h4>{tx(en, "Body", "Body")}</h4><code style={{ display: "block", overflowX: "auto", whiteSpace: "pre", color: ok ? "var(--ink)" : "var(--fail)" }}>{out}</code></div>
      </div>
      <p className="vis-cap">{tx(en, "Toy row. The id column is a BigInt, so Prisma hands you a BigInt and res.json cannot write it. The replacer turns it into a string. Register it before the routers.", "แถวตัวอย่าง คอลัมน์ id เป็น BigInt Prisma จึงส่ง BigInt มาและ res.json เขียนไม่ได้ replacer แปลงเป็น string วางไว้ก่อน router")}</p>
    </div>
  );
}

export function PullRenamer({ en }) {
  const [renamed, setRenamed] = useState(false);
  const lines = PULL_COLUMNS.map((c) => pullLine(c, renamed));
  const raw = PULL_COLUMNS.map((c) => pullLine(c, false));
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Model version", "model เวอร์ชัน")}>
        <button type="button" className="hero-chip vis-btn" aria-pressed={!renamed} onClick={() => setRenamed(false)}>{tx(en, "db pull output", "ผลจาก db pull")}</button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={renamed} onClick={() => setRenamed(true)}>{tx(en, "After renaming", "หลังเปลี่ยนชื่อ")}</button>
      </div>
      <pre style={preBox} aria-live="polite">
        {"model brands {\n"}
        {lines.map((l, i) => <span key={i} style={{ display: "block", ...(l !== raw[i] ? HL : null) }}>{"  " + l}</span>)}
        {"}"}
      </pre>
      <p className="vis-cap" aria-live="polite">
        {renamed
          ? tx(en, "Each renamed field keeps its column through @map, so the database does not change. Run npx prisma generate after editing.", "field ที่เปลี่ยนชื่อยังอ่านคอลัมน์เดิมผ่าน @map database จึงไม่เปลี่ยน แก้เสร็จให้รัน npx prisma generate")
          : tx(en, "db pull copies the column names as they are, so you get country_of_origin and is_active in your JavaScript.", "db pull คัดลอกชื่อคอลัมน์ตามที่เป็น จึงได้ country_of_origin และ is_active ใน JavaScript")}
      </p>
    </div>
  );
}

/* ---------- Class 13: JWT authentication ---------- */

const PART_NAMES = ["Header", "Payload", "Signature"];
const utc = (sec) => new Date(sec * 1000).toISOString().replace("T", " ").slice(0, 19) + " UTC";

export function JwtDecoder({ en }) {
  const [sel, setSel] = useState(1);
  const [bad, setBad] = useState(false);
  const jwt = decodeJwt(bad ? tamper(SLIDE_JWT, { sub: "admin@gmai.com" }) : SLIDE_JWT);
  const { iat, exp } = jwt.payload;
  const notes = [
    tx(en, "alg is the signing algorithm. HS256 shares one secret. The class itself uses RS256, with a key pair.", "alg คืออัลกอริทึมที่ใช้ sign HS256 ใช้ secret ตัวเดียวร่วมกัน ส่วนในคลาสใช้ RS256 ซึ่งเป็น key pair"),
    `iat: ${utc(iat)}\nexp: ${utc(exp)}\nexp - iat = ${exp - iat} s = ${(exp - iat) / 3600} h`,
    tx(en, "Not JSON. The auth server signed header.payload. The API recomputes it and compares.", "ไม่ใช่ JSON auth server sign header.payload ไว้ API คำนวณซ้ำแล้วเทียบ"),
  ];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Part of the token", "ส่วนของ token")}>
        {PART_NAMES.map((n, i) => (
          <button key={n} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)}>{n}</button>
        ))}
        <button type="button" className="hero-chip vis-btn" aria-pressed={bad} onClick={() => setBad(!bad)}>{tx(en, "Edit the payload", "แก้ payload")}</button>
      </div>
      <pre style={preBox}>
        {jwt.parts.map((p, i) => (
          <React.Fragment key={i}>
            {i > 0 && "."}
            <span style={i === sel ? HL : undefined}>{p}</span>
          </React.Fragment>
        ))}
      </pre>
      <div className="vis-two" aria-live="polite" style={{ marginTop: 8 }}>
        <div className="vis-col">
          <h4>{tx(en, "Decoded", "ถอดรหัสแล้ว")}</h4>
          <pre style={{ ...preBox, background: "transparent", border: 0, padding: 0 }}>{sel === 2 ? jwt.sig : JSON.stringify(sel === 0 ? jwt.header : jwt.payload, null, 2)}</pre>
        </div>
        <div className="vis-col">
          <h4>{tx(en, "Reading it", "อ่านค่า")}</h4>
          <p className="vis-cap" style={{ whiteSpace: "pre-line", margin: 0 }}>{notes[sel]}</p>
        </div>
      </div>
      <p className="vis-cap" aria-live="polite">
        {bad
          ? tx(en, "The payload part changed and the signature part did not. The API recomputes the signature over what it received and gets a different value, so jwtVerify rejects the token with a 401.", "ส่วน payload เปลี่ยนแต่ส่วน signature ไม่เปลี่ยน API คำนวณ signature ใหม่จากสิ่งที่ได้รับแล้วได้ค่าต่างกัน jwtVerify จึงปฏิเสธ token ด้วย 401")
          : tx(en, "Token from the slide, an HS256 example. Anyone can read the payload, so never put a password or a secret in it.", "token จากสไลด์ เป็นตัวอย่าง HS256 ใครก็อ่าน payload ได้ จึงห้ามใส่รหัสผ่านหรือ secret ลงไป")}
      </p>
    </div>
  );
}

const STEP_ICON = { pass: Check, fail: X, skip: Minus };
const STEP_LABEL = { pass: ["passed", "ผ่าน"], fail: ["stops here", "หยุดตรงนี้"], skip: ["not reached", "ไม่ถึง"] };

export function RequestGate({ en }) {
  const [sel, setSel] = useState(0);
  const sc = GATE_SCENARIOS[sel];
  const states = gate(sc);
  const ok = sc.status === 200;
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Request", "request")}>
        {GATE_SCENARIOS.map((x, i) => (
          <button key={x.k} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)}>{tx(en, x.label[0], x.label[1])}</button>
        ))}
      </div>
      <pre style={preBox}>{"app.get('/orders', authenticate, authorize('customer'), handler)"}</pre>
      <ol aria-live="polite" style={{ listStyle: "none", margin: "8px 0", padding: 0, display: "grid", gap: 6 }}>
        {GATE_STEPS.map(([a, b], i) => {
          const st = states[i];
          const Icon = STEP_ICON[st];
          return (
            <li key={a} style={{ display: "flex", alignItems: "center", gap: 10, borderRadius: 10, padding: "6px 10px", background: st === "fail" ? "var(--fail-bg)" : "var(--paper-alt)", color: st === "fail" ? "var(--fail)" : st === "skip" ? "var(--ink-soft)" : "var(--ink)", border: "1px solid var(--line)" }}>
              <Icon size={16} aria-hidden="true" style={{ color: st === "pass" ? "var(--success)" : undefined, flexShrink: 0 }} />
              <span style={{ flex: 1 }}>{tx(en, a, b)}</span>
              <small>{tx(en, STEP_LABEL[st][0], STEP_LABEL[st][1])}</small>
            </li>
          );
        })}
      </ol>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>{tx(en, "Status", "Status")}</h4><b style={{ fontSize: "1.3rem", color: ok ? "var(--success)" : "var(--fail)" }}>{sc.status}</b></div>
        <div className="vis-col"><h4>{tx(en, "Answer", "คำตอบ")}</h4><code style={{ display: "block", overflowX: "auto", whiteSpace: "pre" }}>{ok ? tx(en, sc.msg[0], sc.msg[1]) : `{ "message": "${sc.msg[0]}" }`}</code></div>
      </div>
      {sc.k === "refresh" && <p className="vis-cap">{tx(en, "A refresh token has typ Refresh. Keycloak may already fail it at jwtVerify, but the typ check is what the lecturer added to be sure.", "refresh token มี typ เป็น Refresh Keycloak อาจทำให้ตกที่ jwtVerify อยู่แล้ว แต่การตรวจ typ คือสิ่งที่อาจารย์เพิ่มเพื่อให้แน่ใจ")}</p>}
    </div>
  );
}

const SPAN = 40;

export function TokenTimeline({ en }) {
  const [min, setMin] = useState(3);
  const state = tokenAt(min);
  const text = {
    valid: tx(en, "The access token still works. The API answers 200.", "access token ยังใช้ได้ API ตอบ 200"),
    refresh: tx(en, "The access token expired. The API answers 401, the client trades the refresh token for new tokens, and repeats the call. The user sees nothing.", "access token หมดอายุ API ตอบ 401 client เอา refresh token ไปแลก token ใหม่และเรียกซ้ำ ผู้ใช้ไม่รู้สึกอะไร"),
    login: tx(en, "The refresh token expired too. The auth server refuses it, so the user must log in again.", "refresh token หมดอายุด้วย auth server ปฏิเสธ ผู้ใช้จึงต้อง login ใหม่"),
  }[state];
  const seg = (from, to, bg) => ({ position: "absolute", top: 0, bottom: 0, left: `${(from / SPAN) * 100}%`, width: `${((to - from) / SPAN) * 100}%`, background: bg });
  return (
    <div className="vis">
      <label className="vis-cap" style={{ display: "block", margin: 0 }} htmlFor="tl-min">
        {tx(en, `Minutes since login: ${min}`, `นาทีนับจาก login: ${min}`)}
      </label>
      <input id="tl-min" className="vis-range" type="range" min={0} max={SPAN} value={min} onChange={(e) => setMin(Number(e.target.value))} />
      <div style={{ position: "relative", height: 28, borderRadius: 8, overflow: "hidden", border: "1px solid var(--line)" }} aria-hidden="true">
        {[[0, ACCESS_MIN, "var(--success-bg)", "access"], [ACCESS_MIN, REFRESH_MIN, "var(--orange-soft)", "refresh"], [REFRESH_MIN, SPAN, "var(--fail-bg)", "login"]].map(([a, b, bg, name]) => (
          <div key={name} style={{ ...seg(a, b, bg), ...mono, fontSize: "0.7rem", display: "flex", alignItems: "center", paddingLeft: 6, color: "var(--ink-soft)" }}>{name}</div>
        ))}
        <div style={{ position: "absolute", top: 0, bottom: 0, width: 3, left: `calc(${(min / SPAN) * 100}% - 1px)`, background: "var(--ink)" }} />
      </div>
      <div className="vis-two" style={{ marginTop: 8 }}>
        <div className="vis-col"><h4>access token</h4><code>{`0 to ${ACCESS_MIN} min`}</code></div>
        <div className="vis-col"><h4>refresh token</h4><code>{`0 to ${REFRESH_MIN} min`}</code></div>
      </div>
      <p aria-live="polite" style={{ margin: "10px 0 0", fontWeight: 600 }}>{text}</p>
      <p className="vis-cap">{tx(en, "Demo values from the class. Each auth server sets its own lifetimes: a bank may use 5 to 10 minutes for the access token, a normal app about 30.", "ค่าตัวอย่างจากในคลาส auth server แต่ละที่ตั้งอายุเอง ธนาคารอาจใช้ 5 ถึง 10 นาทีสำหรับ access token แอปทั่วไปราว 30 นาที")}</p>
    </div>
  );
}

export function RoleMatrix({ en }) {
  const [roles, setRoles] = useState(["student"]);
  const toggle = (r) => setRoles(roles.includes(r) ? roles.filter((x) => x !== r) : [...roles, r]);
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Roles in the token", "role ใน token")}>
        {ROLES.map((r) => (
          <button key={r} type="button" className="hero-chip vis-btn" aria-pressed={roles.includes(r)} onClick={() => toggle(r)} style={mono}>{r}</button>
        ))}
      </div>
      <div className="tbl-wrap" aria-live="polite">
        <table>
          <thead><tr><th>{tx(en, "Route", "Route")}</th><th>authorize(...)</th><th>{tx(en, "Result", "ผล")}</th></tr></thead>
          <tbody>
            {ROLE_ROUTES.map(([route, allowed]) => {
              const pass = allows(roles, allowed);
              return (
                <tr key={route}>
                  <td style={mono}>{route}</td>
                  <td style={mono}>{allowed.map((a) => `'${a}'`).join(", ")}</td>
                  <td><b style={{ color: pass ? "var(--success)" : "var(--fail)" }}>{pass ? "200" : "403"}</b></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="vis-cap">{tx(en, "One matching role is enough. In the demo, a user with only the default roles got 403 on /orders until the allowed list included a role the user had. Toy roles and routes.", "ขอแค่มี role ที่ตรงหนึ่งตัวก็พอ ในตัวอย่าง ผู้ใช้ที่มีแค่ role เริ่มต้นได้ 403 ที่ /orders จนกว่ารายการที่อนุญาตจะมี role ที่ผู้ใช้มี role และ route เป็นตัวอย่าง")}</p>
    </div>
  );
}

/* ---------- Class 14: input validation ---------- */

const textField = { width: "100%", height: 48, padding: "0 12px", border: "1px solid var(--line)", borderRadius: 10, background: "var(--card)", color: "var(--ink)", ...mono, fontSize: "0.95rem" };
const verdict = (ok, text) => <b style={{ color: ok ? "var(--success)" : "var(--fail)" }}>{text}</b>;
const bigintJson = (v) => JSON.stringify(v, (_, x) => (typeof x === "bigint" ? `${x}n` : x), 2);

export function NamePlayground({ en }) {
  const [name, setName] = useState("  Galaxy  ");
  const [price, setPrice] = useState("12.50");
  const [coerce, setCoerce] = useState(false);
  const n = nameRule(name);
  const p = priceRule(price, coerce);
  return (
    <div className="vis">
      <pre style={preBox}>{`name: z.string().trim().toLowerCase().min(4).max(12)\nprice: ${coerce ? "z.coerce.number()" : "z.number()"}.optional()`}</pre>
      <div className="vis-two" style={{ marginTop: 8 }}>
        <div className="vis-col">
          <label className="vis-cap" htmlFor="np-name" style={{ display: "block", margin: "0 0 4px" }}>{tx(en, "name from the query", "name จาก query")}</label>
          <input id="np-name" type="text" value={name} onChange={(e) => setName(e.target.value)} style={textField} spellCheck={false} />
          <div aria-live="polite" style={{ ...mono, fontSize: "0.85rem", marginTop: 8, display: "grid", gap: 2 }}>
            <span>{tx(en, "typed", "พิมพ์")}: {JSON.stringify(name)}</span>
            <span>trim: {JSON.stringify(n.trimmed)}</span>
            <span>toLowerCase: {JSON.stringify(n.value)}</span>
            {n.ok ? verdict(true, tx(en, "passes", "ผ่าน")) : n.issues.map((i) => <span key={i.code}>{verdict(false, i.message)}</span>)}
          </div>
        </div>
        <div className="vis-col">
          <label className="vis-cap" htmlFor="np-price" style={{ display: "block", margin: "0 0 4px" }}>{tx(en, "price from the query", "price จาก query")}</label>
          <input id="np-price" type="text" value={price} onChange={(e) => setPrice(e.target.value)} style={textField} spellCheck={false} />
          <div className="vis-controls" style={{ marginTop: 8 }}>
            <button type="button" className="hero-chip vis-btn" aria-pressed={coerce} onClick={() => setCoerce(!coerce)} style={mono}>z.coerce</button>
          </div>
          <div aria-live="polite" style={{ ...mono, fontSize: "0.85rem", display: "grid", gap: 2 }}>
            {p.ok ? verdict(true, p.value === undefined ? tx(en, "left out, optional", "ไม่ส่งมา เป็น optional") : `${tx(en, "passes", "ผ่าน")}: ${typeof p.value} ${p.value}`) : p.issues.map((i) => <span key={i.code}>{verdict(false, i.message)}</span>)}
          </div>
        </div>
      </div>
      <p className="vis-cap">{tx(en, "Rebuilt from the lecturer's /test route. Trim and toLowerCase run before the length check, so spaces never count. A query value is always a string, which is why price needs z.coerce.", "สร้างใหม่จาก route /test ของอาจารย์ trim และ toLowerCase ทำงานก่อนตรวจความยาว ช่องว่างจึงไม่นับ ค่าใน query เป็น string เสมอ price จึงต้องใช้ z.coerce")}</p>
    </div>
  );
}

const SAMSUNG = { name: "Samsung", isAdmin: true };

export function StrictToggle({ en }) {
  const [strict, setStrict] = useState(false);
  const r = objectRule(SAMSUNG, strict);
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Schema", "Schema")}>
        <button type="button" className="hero-chip vis-btn" aria-pressed={!strict} onClick={() => setStrict(false)} style={mono}>z.object</button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={strict} onClick={() => setStrict(true)} style={mono}>z.strictObject</button>
      </div>
      <div className="vis-two">
        <div className="vis-col"><h4>{tx(en, "Schema", "Schema")}</h4><pre style={{ ...preBox, background: "transparent", border: 0, padding: 0 }}>{`z.${strict ? "strictObject" : "object"}({\n  name: z.string(),\n})`}</pre></div>
        <div className="vis-col"><h4>{tx(en, "Incoming", "ข้อมูลที่เข้ามา")}</h4><pre style={{ ...preBox, background: "transparent", border: 0, padding: 0 }}>{JSON.stringify(SAMSUNG)}</pre></div>
      </div>
      <div className="vis-col" aria-live="polite" style={{ marginTop: 8 }}>
        <h4>{r.ok ? tx(en, "Validation succeeds", "validation ผ่าน") : tx(en, "Validation fails", "validation ไม่ผ่าน")}</h4>
        <code style={{ display: "block", overflowX: "auto", whiteSpace: "pre", color: r.ok ? "var(--ink)" : "var(--fail)" }}>
          {r.ok ? `${tx(en, "output", "ผลลัพธ์")}: ${JSON.stringify(r.value)}` : r.issues[0].message}
        </code>
      </div>
      <p className="vis-cap">{tx(en, "z.object drops the unknown key and carries on. z.strictObject refuses the request. On write endpoints the policy is to reject unknown keys.", "z.object ตัด key ที่ไม่รู้จักทิ้งแล้วไปต่อ ส่วน z.strictObject ปฏิเสธ request ใน endpoint ที่เขียนข้อมูลมีนโยบายให้ปฏิเสธ key ที่ไม่รู้จัก")}</p>
    </div>
  );
}

export function QueryLab({ en }) {
  const [sel, setSel] = useState(2);
  const q = QUERY_CASES[sel];
  const qs = queryString(q);
  const r = productQuery(q);
  const out = r.ok
    ? `res.locals.input.query = ${bigintJson(r.data)}`
    : bigintJson({ error: { code: "VALIDATION_FAILED", issues: r.issues } });
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Query string", "query string")}>
        {QUERY_CASES.map((c, i) => (
          <button key={i} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)} style={{ ...mono, fontSize: "0.8rem" }}>{queryString(c) || tx(en, "no query", "ไม่มี query")}</button>
        ))}
      </div>
      <pre style={preBox}>{`GET /product${qs ? "?" + qs : ""}`}</pre>
      <div className="vis-two" aria-live="polite" style={{ marginTop: 8 }}>
        <div className="vis-col"><h4>Status</h4><b style={{ fontSize: "1.3rem", color: r.ok ? "var(--success)" : "var(--fail)" }}>{r.ok ? tx(en, "200, the handler runs", "200 handler ทำงาน") : "422"}</b></div>
        <div className="vis-col"><h4>{r.ok ? tx(en, "Trusted input", "input ที่เชื่อถือได้") : tx(en, "Answer", "คำตอบ")}</h4><pre style={{ ...preBox, background: "transparent", border: 0, padding: 0 }}>{out}</pre></div>
      </div>
      <p className="vis-cap">{tx(en, "Rebuilt from the lecturer's demo on the products query. Rules: page 1 to 10000, limit 4 to 100, name 4 to 50, color up to 30, both prices or neither, a swap if min is above max, and no unknown keys. limit=101 is added to show the upper edge.", "สร้างใหม่จากตัวอย่างของอาจารย์บน query ของ products กฎ: page 1 ถึง 10000, limit 4 ถึง 100, name 4 ถึง 50, color ไม่เกิน 30, ราคาต้องส่งทั้งคู่หรือไม่ส่งเลย สลับค่าถ้า min มากกว่า max และห้ามมี key ที่ไม่รู้จัก limit=101 เพิ่มเพื่อให้เห็นขอบบน")}</p>
    </div>
  );
}

export function ErrorPicker({ en }) {
  const [sel, setSel] = useState(3);
  const [, label, labelTh, code, name, why, whyTh] = ERROR_CASES[sel];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "What went wrong", "อะไรผิดพลาด")}>
        {ERROR_CASES.map((c, i) => (
          <button key={c[0]} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)}>{tx(en, c[1], c[2])}</button>
        ))}
      </div>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>{tx(en, label, labelTh)}</h4><b style={{ fontSize: "1.3rem" }}>{code}</b> <span style={mono}>{name}</span></div>
        <div className="vis-col"><h4>{tx(en, "Why", "เพราะ")}</h4><p className="vis-cap" style={{ margin: 0 }}>{tx(en, why, whyTh)}</p></div>
      </div>
      <p className="vis-cap">{tx(en, "Answering 400 for a schema failure is also a valid policy, as long as the team writes the error contract down.", "ตอบ 400 เมื่อ schema ไม่ผ่านก็เป็นนโยบายที่ใช้ได้ ขอแค่ทีมเขียนข้อตกลงเรื่อง error ไว้")}</p>
    </div>
  );
}

/* ---------- Class 15: filtering and pagination ---------- */

const rowLines = (rows) => rows.map((r) => `${r.sku.padEnd(9)}${r.name.padEnd(17)}${String(r.price).padStart(6)}  ${r.color.padEnd(9)}${r.brand}`).join("\n");

export function WhereBuilder({ en }) {
  const [sel, setSel] = useState(5);
  const q = WHERE_CASES[sel];
  const r = runProducts(q);
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Request", "request")}>
        {WHERE_CASES.map((c, i) => (
          <button key={i} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)} style={{ ...mono, fontSize: "0.8rem" }}>{queryString(c) || tx(en, "no query", "ไม่มี query")}</button>
        ))}
      </div>
      <div style={{ ...preBox, marginBottom: 8 }}>GET /products{queryString(q) ? "?" + queryString(q) : ""}</div>
      <div className="vis-two" aria-live="polite">
        {r.ok ? (
          <>
            <div className="vis-col"><h4>{tx(en, "What getAll runs", "สิ่งที่ getAll รัน")}</h4><pre style={preBox}>{r.call}</pre></div>
            <div className="vis-col">
              <h4>{tx(en, `Rows returned (${r.rows.length} of ${r.total} matches)`, `แถวที่ได้ (${r.rows.length} จาก ${r.total} ที่ตรง)`)}</h4>
              <pre style={preBox}>{r.rows.length ? rowLines(r.rows) : "[]"}</pre>
            </div>
          </>
        ) : (
          <>
            <div className="vis-col"><h4>Status</h4><b style={{ fontSize: "1.3rem", color: "var(--fail)" }}>422</b></div>
            <div className="vis-col"><h4>{tx(en, "No query runs", "ไม่มี query ถูกรัน")}</h4><pre style={preBox}>{r.issues.map((i) => `${i.path}: ${i.message}`).join("\n")}</pre></div>
          </>
        )}
      </div>
      <p className="vis-cap">{tx(en, "Toy table of 9 products and 4 brands, not the lecturer's database. Every request goes through the Class 14 schema first, and the price pair is swapped when min is above max.", "ตารางจำลอง 9 สินค้าและ 4 brand ไม่ใช่ฐานข้อมูลของอาจารย์ ทุก request ผ่าน schema ของคลาส 14 ก่อน และสลับคู่ราคาเมื่อ min มากกว่า max")}</p>
    </div>
  );
}

const PAGE_LIMITS = [4, 10, 20];

export function PageWindow({ en }) {
  const [page, setPage] = useState(9);
  const [limit, setLimit] = useState(10);
  const w = pageWindow(page, limit, TOY_TOTAL);
  const rows = [["skip", `(${page} - 1) * ${limit} = ${w.skip}`], ["take", String(w.take)], [tx(en, "rows returned", "แถวที่ได้"), w.count ? `${w.from} to ${w.to} (${w.count})` : "[]"], [tx(en, "last page", "หน้าสุดท้าย"), String(w.lastPage)]];
  return (
    <div className="vis">
      <label className="vis-cap" htmlFor="pw-page" style={{ margin: 0 }}>page = {page}</label>
      <input id="pw-page" className="vis-range" type="range" min={1} max={25} value={page} onChange={(e) => setPage(Number(e.target.value))} />
      <div className="vis-controls" role="group" aria-label="limit">
        <span className="vis-cap" style={{ margin: 0 }}>limit</span>
        {PAGE_LIMITS.map((l) => (
          <button key={l} type="button" className="hero-chip vis-btn" aria-pressed={limit === l} onClick={() => setLimit(l)}>{l}</button>
        ))}
      </div>
      <div className="vis-two" aria-live="polite">
        {rows.map(([k, v]) => (
          <div className="vis-col" key={k}><h4 style={mono}>{k}</h4><code>{v}</code></div>
        ))}
      </div>
      <p className="vis-cap">{tx(en, `Toy total of ${TOY_TOTAL} rows. A page past the last one is not an error: Prisma returns an empty list.`, `ผลรวมจำลอง ${TOY_TOTAL} แถว หน้าที่เกินหน้าสุดท้ายไม่ใช่ error Prisma คืนรายการว่าง`)}</p>
    </div>
  );
}

export function BrandLab({ en }) {
  const [sel, setSel] = useState(3);
  const c = BRAND_CASES[sel];
  const labels = ["contains 'land'", "contains 'LAND'", "in [4 names]", "in + OR", "gte 'J', lt 'K'", "startsWith 'J'"];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Exercise", "แบบฝึก")}>
        {labels.map((l, i) => (
          <button key={l} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)} style={{ ...mono, fontSize: "0.8rem" }}>{l}</button>
        ))}
      </div>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>where</h4><pre style={preBox}>{fmt(c.where)}</pre></div>
        <div className="vis-col">
          <h4>{tx(en, `Brands returned (${c.rows.length})`, `brand ที่ได้ (${c.rows.length})`)}</h4>
          <pre style={preBox}>{c.rows.map((b) => `${b.name} (${b.countryOfOrigin})`).join("\n") || "[]"}</pre>
        </div>
      </div>
      <p className="vis-cap">{tx(en, "Toy brands: Apple, Samsung, Huawei, Nokia, Philips and Sony. Philips and Sony are added here so that land and J have matches. On MySQL's default collation contains and string ranges ignore case, so 'LAND' still matches.", "brand จำลอง: Apple, Samsung, Huawei, Nokia, Philips และ Sony เพิ่ม Philips และ Sony เพื่อให้ land และ J มีรายการตรง บน collation เริ่มต้นของ MySQL contains และช่วง string ไม่สนตัวพิมพ์ใหญ่เล็ก 'LAND' จึงยังตรง")}</p>
    </div>
  );
}

const SHAPE_LABELS = [["no include", "ไม่ใช้ include"], ["include", "include"], ["include + select + orderBy", "include + select + orderBy"], ["select DTO, flat brand", "select DTO, brand แบน"]];

export function ShapeToggle({ en }) {
  const [sel, setSel] = useState(1);
  const s = SHAPES[sel];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, "Query option", "option ของ query")}>
        {SHAPE_LABELS.map(([a, b], i) => (
          <button key={a} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)} style={{ ...mono, fontSize: "0.8rem" }}>{tx(en, a, b)}</button>
        ))}
      </div>
      <div className="vis-two" aria-live="polite">
        <div className="vis-col"><h4>{tx(en, "Query", "query")}</h4><pre style={preBox}>{s.code}</pre></div>
        <div className="vis-col"><h4>{tx(en, "Response", "response")}</h4><pre style={preBox}>{JSON.stringify(s.out, null, 2)}</pre></div>
      </div>
      <p className="vis-cap">{tx(en, "Toy rows for the Apple brand. In the nested select, the two iPhones at 25900 are ordered by name because the price ties.", "แถวจำลองของ brand Apple ใน select ซ้อน iPhone สองรุ่นที่ 25900 เรียงตามชื่อเพราะราคาเท่ากัน")}</p>
    </div>
  );
}

/* ---------- Lab exam checklist ---------- */

const CHECK_KEY = "int161_exam_checklist";
const readDone = () => {
  try {
    const v = JSON.parse(localStorage.getItem(CHECK_KEY));
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

export function ExamChecklist({ en }) {
  const [done, setDone] = useState(readDone);
  const save = (next) => {
    setDone(next);
    try { localStorage.setItem(CHECK_KEY, JSON.stringify(next)); } catch { /* storage blocked: ticks last for this visit */ }
  };
  const p = progress(done);
  return (
    <div className="vis">
      <p className="vis-cap" aria-live="polite" style={{ margin: "0 0 6px" }}>
        {tx(en, `${p.count} of ${p.total} steps, ${p.minutes} of 120 minutes`, `${p.count} จาก ${p.total} ขั้น, ${p.minutes} จาก 120 นาที`)}
      </p>
      <div role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={p.percent} aria-label={tx(en, "Progress", "ความคืบหน้า")} style={{ height: 8, borderRadius: 4, background: "var(--paper-alt)", border: "1px solid var(--line)", overflow: "hidden", marginBottom: 10 }}>
        <div style={{ height: "100%", width: `${p.percent}%`, background: "var(--orange-dark)", transition: "width 200ms ease-out" }} />
      </div>
      <div style={{ display: "grid", gap: 8 }}>
        {EXAM_STEPS.map(([id, min, a, b], i) => {
          const on = done.includes(id);
          return (
            <button key={id} type="button" className="vis-btn" aria-pressed={on} onClick={() => save(on ? done.filter((x) => x !== id) : [...done, id])} style={{ ...box(on), display: "flex", alignItems: "center", gap: 10, minHeight: 48, textAlign: "left", color: "var(--ink)" }}>
              {on ? <Check size={18} aria-hidden="true" /> : <Minus size={18} aria-hidden="true" />}
              <span style={{ flex: 1 }}>{i + 1}. {tx(en, a, b)}</span>
              <span>{min} {tx(en, "min", "นาที")}</span>
            </button>
          );
        })}
      </div>
      <div className="vis-controls" style={{ marginTop: 8 }}>
        <button type="button" className="hero-chip vis-btn" onClick={() => save([])} disabled={!done.length}>{tx(en, "Reset", "ล้าง")}</button>
      </div>
      <p className="vis-cap">{tx(en, "The minutes are our suggested split of a 2 hour practical. The lecturer did not set them. Ticks are saved in this browser.", "จำนวนนาทีเป็นการแบ่งเวลาภาคปฏิบัติ 2 ชั่วโมงที่เราแนะนำ อาจารย์ไม่ได้กำหนด เครื่องหมายถูกบันทึกไว้ในเบราว์เซอร์นี้")}</p>
    </div>
  );
}
