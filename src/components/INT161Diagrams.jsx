import React, { useId } from "react";

// Architecture diagrams for INT161, drawn to the diagram-design rules with the site tokens:
// orthogonal connectors only, arrows drawn before boxes, a gap between every label and its stroke,
// one accent on the focal node, a local scroll wrapper so a phone never scrolls the page.

const tx = (en, a, b) => (en ? a : b);
const MONO = '"Ubuntu Mono", monospace';
const COLOR = { ink: "var(--ink-soft)", acc: "var(--orange-dark)", fail: "var(--fail)" };

function Dg({ w, h, title, desc, children }) {
  const id = useId().replace(/:/g, "");
  const m = { ink: `${id}-ink`, acc: `${id}-acc`, fail: `${id}-fail` };
  return (
    <figure style={{ margin: "16px 0" }}>
      <div style={{ overflowX: "auto", border: "1px solid var(--line)", borderRadius: 12, background: "var(--card)", padding: 8 }}>
        <svg role="img" aria-labelledby={`${id}-t ${id}-d`} viewBox={`0 0 ${w} ${h}`} style={{ minWidth: w, maxWidth: w, width: "100%", height: "auto", display: "block", margin: "0 auto" }}>
          <title id={`${id}-t`}>{title}</title>
          <desc id={`${id}-d`}>{desc}</desc>
          <defs>
            {Object.entries(m).map(([k, v]) => (
              <marker key={k} id={v} markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                <path d="M0,0 L7,3.5 L0,7 z" fill={COLOR[k]} />
              </marker>
            ))}
          </defs>
          {children(m)}
        </svg>
      </div>
    </figure>
  );
}

// An arrow. `d` must be orthogonal: straight, or right-angle elbows with r=8.
const A = ({ d, kind = "ink", dash, m }) => (
  <path d={d} fill="none" stroke={COLOR[kind]} strokeWidth="1.2" strokeDasharray={dash ? "4 3" : undefined} markerEnd={`url(#${m[kind]})`} />
);

// A label on an opaque mask. `y` is the text baseline; the caller keeps 6px or more from the stroke.
const L = ({ x, y, t, anchor = "middle" }) => {
  const w = t.length * 4.9 + 8;
  const left = anchor === "middle" ? x - w / 2 : x;
  return (
    <g>
      <rect x={left} y={y - 9} width={w} height={12} fill="var(--card)" />
      <text x={left + w / 2} y={y} textAnchor="middle" fontSize="8" fontFamily={MONO} fill="var(--ink-soft)">{t}</text>
    </g>
  );
};

const Eyebrow = ({ x, y, t }) => (
  <text x={x} y={y} fontSize="8" fontFamily={MONO} letterSpacing="0.12em" fill="var(--ink-soft)">{t}</text>
);

const N = ({ x, y, w, h, name, sub, focal, nameSize = 12 }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="6" fill="var(--card)" />
    <rect x={x} y={y} width={w} height={h} rx="6" fill={focal ? "var(--orange-soft)" : "var(--paper-alt)"} stroke={focal ? "var(--orange-dark)" : "var(--ink-soft)"} strokeWidth="1" />
    <text x={x + w / 2} y={y + h / 2 - 1} textAnchor="middle" fontSize={nameSize} fontWeight="600" fill="var(--ink)">{name}</text>
    {sub && <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fontSize="8.5" fontFamily={MONO} fill="var(--ink-soft)">{sub}</text>}
  </g>
);

function Legend({ x, y, items }) {
  let cx = x;
  return (
    <g>
      {items.map(([kind, dash, text]) => {
        const g = (
          <g key={text}>
            <line x1={cx} y1={y - 3} x2={cx + 24} y2={y - 3} stroke={COLOR[kind]} strokeWidth="1.2" strokeDasharray={dash ? "4 3" : undefined} />
            <text x={cx + 30} y={y} fontSize="8.5" fontFamily={MONO} fill="var(--ink-soft)">{text}</text>
          </g>
        );
        cx += 30 + text.length * 5 + 22;
        return g;
      })}
    </g>
  );
}

/* ---------- Class 1: MPA vs SPA ---------- */

export function MpaSpaDiagram({ en }) {
  const hop = (m, x1, x2, y, up, down) => (
    <>
      <A m={m} d={`M${x1},${y - 8} H${x2}`} />
      <A m={m} d={`M${x2},${y + 8} H${x1}`} dash />
      <L x={(x1 + x2) / 2} y={y - 17} t={up} />
      <L x={(x1 + x2) / 2} y={y + 25} t={down} />
    </>
  );
  return (
    <Dg w={640} h={300} title={tx(en, "MPA versus SPA", "MPA กับ SPA")} desc={tx(en, "In a multi-page app the server builds a full HTML page for every click. In a single-page app the browser asks a REST API for JSON and redraws part of the page.", "ใน MPA server สร้างหน้า HTML เต็มทุกครั้งที่คลิก ใน SPA browser ขอ JSON จาก REST API แล้ววาดบางส่วนของหน้าใหม่")}>
      {(m) => (
        <>
          <Eyebrow x={20} y={24} t="MPA" />
          {hop(m, 140, 260, 76, "GET PAGE", "FULL HTML")}
          {hop(m, 380, 500, 76, "SQL", "ROWS")}
          <line x1="20" y1="150" x2="620" y2="150" stroke="var(--line)" />
          <Eyebrow x={20} y={174} t="SPA" />
          {hop(m, 140, 260, 232, "REQUEST", "JSON ONLY")}
          {hop(m, 380, 500, 232, "SQL", "ROWS")}
          <N x={20} y={52} w={120} h={48} name="Browser" sub="shows the page" />
          <N x={260} y={52} w={120} h={48} name="App server" sub="builds HTML" />
          <N x={500} y={52} w={120} h={48} name="Database" sub="MySQL" />
          <N x={20} y={208} w={120} h={48} name="Browser" sub="front end app" />
          <N x={260} y={208} w={120} h={48} name="REST API" sub="back end" focal />
          <N x={500} y={208} w={120} h={48} name="Database" sub="MySQL" />
        </>
      )}
    </Dg>
  );
}

/* ---------- Class 2: Node event loop ---------- */

export function EventLoopDiagram({ en }) {
  return (
    <Dg w={580} h={320} title={tx(en, "Node event loop", "Event loop ของ Node")} desc={tx(en, "Requests wait in the event queue. The single-threaded event loop takes them in turn, hands slow work such as the database away, and replies to whichever request finishes first.", "request รอใน event queue event loop ที่ทำงานบน thread เดียวหยิบมาทีละอัน ส่งงานช้าอย่าง database ออกไป และตอบ request ที่เสร็จก่อน")}>
      {(m) => (
        <>
          <A m={m} d="M140,136 H220" />
          <L x={180} y={127} t="REQUEST" />
          <A m={m} d="M340,136 H420" />
          <L x={380} y={127} t="NEXT" />
          <A m={m} d="M450,162 V240" />
          <L x={484} y={205} t="SLOW JOB" />
          <A m={m} d="M510,240 V162" dash />
          <L x={544} y={205} t="CALLBACK" />
          <A m={m} kind="acc" d="M480,110 V58 Q480,50 472,50 H88 Q80,50 80,58 V110" />
          <L x={280} y={41} t="REPLY" />
          <N x={20} y={110} w={120} h={52} name="Clients" sub="many at once" />
          <N x={220} y={110} w={120} h={52} name="Event queue" sub="waits in line" />
          <N x={420} y={110} w={120} h={52} name="Event loop" sub="one thread" focal />
          <N x={420} y={240} w={120} h={52} name="Database, file" sub="I/O, slow" />
        </>
      )}
    </Dg>
  );
}

/* ---------- Class 3: layered system ---------- */

const LAYERS = [
  ["L1", "Client", "browser, app or Postman"],
  ["L2", "HTTP / routing", "reads the request, sends the response"],
  ["L3", "Service", "business logic, no HTTP, no SQL"],
  ["L4", "Data access", "queries only, no rules"],
  ["L5", "Database", "MySQL"],
];

// focus: the highlighted layer index. notes: replaces the right-hand note of a layer by its id, such as { L4: 'Prisma Client' }.
export function LayersDiagram({ en, focus = 2, notes = {} }) {
  return (
    <Dg w={640} h={330} title={tx(en, "Layered system", "Layered system")} desc={tx(en, "Five stacked layers: client, HTTP routing, service, data access and database. Each layer talks only to its neighbour.", "ห้าชั้นซ้อนกัน: client, HTTP routing, service, data access และ database แต่ละชั้นคุยกับชั้นข้างเคียงเท่านั้น")}>
      {(m) => (
        <>
          <Eyebrow x={14} y={14} t="REQ" />
          <Eyebrow x={40} y={14} t="RES" />
          <A m={m} d="M22,24 V300" />
          <A m={m} d="M48,300 V24" dash />
          {LAYERS.map(([idx, name, note], i) => (
            <g key={idx}>
              <rect x="72" y={20 + i * 56} width="548" height="56" fill={i === focus ? "var(--orange-soft)" : i % 2 ? "var(--card)" : "var(--paper-alt)"} stroke={i === focus ? "var(--orange-dark)" : "var(--ink-soft)"} strokeWidth="1" />
              <text x="88" y={52 + i * 56} fontSize="8.5" fontFamily={MONO} letterSpacing="0.1em" fill="var(--ink-soft)">{idx}</text>
              <text x="132" y={52 + i * 56} fontSize="13" fontWeight="600" fill="var(--ink)">{name}</text>
              <text x="608" y={52 + i * 56} textAnchor="end" fontSize="9" fontFamily={MONO} fill="var(--ink-soft)">{notes[idx] ?? note}</text>
            </g>
          ))}
        </>
      )}
    </Dg>
  );
}

/* ---------- Class 12: Prisma workflow ---------- */

const PRISMA_STEPS = [["Install", "3 packages"], ["Init", "npx prisma init"], ["Model", "schema.prisma"], ["Generate", "prisma generate"], ["Use", "in the service"]];

export function PrismaFlowDiagram({ en }) {
  return (
    <Dg w={640} h={160} title={tx(en, "Prisma workflow", "ลำดับการใช้ Prisma")} desc={tx(en, "Five steps left to right: install, init, write the model, generate, use. A dashed arrow from the model back to generate shows that every schema change needs generate again.", "ห้าขั้นจากซ้ายไปขวา: install, init, เขียน model, generate, ใช้งาน ลูกศรประจากขั้น model กลับไป generate แสดงว่าทุกครั้งที่แก้ schema ต้อง generate ใหม่")}>
      {(m) => (
        <>
          {PRISMA_STEPS.slice(1).map((_, i) => <A key={i} m={m} d={`M${116 + i * 128},54 H${140 + i * 128}`} />)}
          <A m={m} kind="acc" dash d="M320,78 V122 Q320,130 328,130 H440 Q448,130 448,122 V80" />
          <L x={384} y={134} t="GENERATE AGAIN" />
          {PRISMA_STEPS.map(([name, sub], i) => <N key={name} x={12 + i * 128} y={30} w={104} h={48} name={name} sub={sub} focal={i === 3} />)}
        </>
      )}
    </Dg>
  );
}

/* ---------- Class 4: connection pool ---------- */

export function PoolDiagram({ en }) {
  const ys = [52, 132, 212];
  return (
    <Dg w={600} h={266} title={tx(en, "Connection pool", "Connection pool")} desc={tx(en, "Three requests each borrow one of a few open connections from the pool, and the connections talk to MySQL. The database sees only the pooled connections.", "สาม request ยืม connection ที่เปิดค้างไว้จาก pool คนละหนึ่ง และ connection คุยกับ MySQL database เห็นแค่ connection ใน pool")}>
      {(m) => (
        <>
          {ys.map((y, i) => (
            <React.Fragment key={y}>
              <A m={m} d={`M130,${y} H250`} />
              <A m={m} d={`M400,${y} H490`} />
            </React.Fragment>
          ))}
          <L x={190} y={43} t="BORROW" />
          <L x={445} y={43} t="SQL" />
          <rect x="230" y="6" width="190" height="244" rx="8" fill="var(--orange-soft)" stroke="var(--orange-dark)" strokeWidth="1" />
          <Eyebrow x={246} y={22} t="POOL" />
          {ys.map((y, i) => (
            <React.Fragment key={y}>
              <N x={20} y={y - 22} w={110} h={44} name={`Request ${"ABC"[i]}`} sub="needs the DB" />
              <N x={250} y={y - 20} w={150} h={40} name={`Connection ${i + 1}`} sub="kept open" />
            </React.Fragment>
          ))}
          <N x={490} y={6} w={100} h={244} name="MySQL" sub="limits sessions" />
        </>
      )}
    </Dg>
  );
}

/* ---------- Sequence diagrams (classes 5 and 7) ---------- */

const KINDS = { call: ["ink", false], ret: ["ink", true], err: ["fail", false], errret: ["fail", true], ok: ["acc", false] };

function Seq({ actors, msgs, title, desc, legend }) {
  const step = 120, x0 = 70, top = 92, gap = 38;
  const cx = (i) => x0 + i * step;
  const bottom = top + msgs.length * gap + 4;
  const w = cx(actors.length - 1) + 70;
  return (
    <Dg w={w} h={bottom + 44} title={title} desc={desc}>
      {(m) => (
        <>
          {actors.map((a, i) => (
            <line key={a.name} x1={cx(i)} y1={60} x2={cx(i)} y2={bottom} stroke="var(--ink-soft)" strokeOpacity="0.45" strokeDasharray="4 4" />
          ))}
          {msgs.map(([f, t, label, kind], i) => {
            const [color, dash] = KINDS[kind];
            const y = top + i * gap;
            return <A key={i} m={m} kind={color} dash={dash} d={`M${cx(f)},${y} H${cx(t)}`} />;
          })}
          {msgs.map(([f, t, label], i) => (
            <L key={i} x={(cx(f) + cx(t)) / 2} y={top + i * gap - 9} t={label} />
          ))}
          {actors.map((a, i) => (
            <N key={a.name} x={cx(i) - 50} y={14} w={100} h={46} name={a.name} sub={a.sub} focal={a.focal} nameSize={11} />
          ))}
          <Legend x={20} y={bottom + 28} items={legend} />
        </>
      )}
    </Dg>
  );
}

export function ExpressSequence({ en }) {
  return (
    <Seq
      title={tx(en, "One request through Express", "หนึ่ง request ผ่าน Express")}
      desc={tx(en, "A PUT request passes the JSON middleware, the router, the service and the repository to MySQL, and the result returns as a 200 JSON response.", "PUT request ผ่าน JSON middleware, router, service และ repository ไปถึง MySQL แล้วผลลัพธ์กลับมาเป็น 200 JSON")}
      legend={[["ink", false, "call"], ["ink", true, "return"], ["acc", false, "answer to client"]]}
      actors={[
        { name: "Client", sub: "Postman" },
        { name: "json()", sub: "middleware", focal: true },
        { name: "Router", sub: "controller" },
        { name: "Service", sub: "business logic" },
        { name: "Repository", sub: "data access" },
        { name: "MySQL", sub: "database" },
      ]}
      msgs={[
        [0, 1, "PUT /subjects/5", "call"],
        [1, 2, "next(), body set", "call"],
        [2, 3, "update(id, body)", "call"],
        [3, 4, "update(subject)", "call"],
        [4, 5, "UPDATE ... ?", "call"],
        [5, 4, "affectedRows", "ret"],
        [4, 3, "changed row", "ret"],
        [3, 2, "changed row", "ret"],
        [2, 0, "200 + JSON", "ok"],
      ]}
    />
  );
}

export function ErrorSequence({ en }) {
  return (
    <Seq
      title={tx(en, "An error travelling to the handler", "error เดินทางไปที่ handler")}
      desc={tx(en, "A duplicate insert fails in MySQL. The error is thrown up through the repository, service and router, passed on with next(err), and the error-handling middleware answers 409 with JSON.", "การ insert ซ้ำล้มเหลวที่ MySQL error ถูกโยนขึ้นผ่าน repository, service และ router ส่งต่อด้วย next(err) แล้ว error-handling middleware ตอบ 409 พร้อม JSON")}
      legend={[["ink", false, "call"], ["fail", true, "error going up"], ["fail", false, "next(err)"], ["acc", false, "answer to client"]]}
      actors={[
        { name: "Client", sub: "Postman" },
        { name: "Error handler", sub: "4 parameters", focal: true },
        { name: "Router", sub: "controller" },
        { name: "Service", sub: "business logic" },
        { name: "Repository", sub: "data access" },
        { name: "MySQL", sub: "unique column" },
      ]}
      msgs={[
        [0, 2, "POST /countries", "call"],
        [2, 3, "create(body)", "call"],
        [3, 4, "create(body)", "call"],
        [4, 5, "INSERT", "call"],
        [5, 4, "ER_DUP_ENTRY", "errret"],
        [4, 3, "throw", "errret"],
        [3, 2, "throw", "errret"],
        [2, 1, "next(err)", "err"],
        [1, 0, "409 + JSON", "ok"],
      ]}
    />
  );
}

/* ---------- Class 8: a page request ---------- */

export function PageFlowDiagram({ en }) {
  return (
    <Dg w={700} h={270} title={tx(en, "A paginated request", "request แบบแบ่งหน้า")} desc={tx(en, "The query parser middleware turns page and limit into an offset. The repository runs a LIMIT and OFFSET query plus a COUNT, the mapper turns entities into DTOs, and apiResponse adds the page metadata before the answer returns to the client.", "middleware queryParser แปลง page และ limit เป็น offset repository รัน query แบบ LIMIT และ OFFSET พร้อม COUNT mapper แปลง entity เป็น DTO และ apiResponse เพิ่ม metadata ของหน้าก่อนตอบ client")}>
      {(m) => (
        <>
          <A m={m} d="M112,66 H150" />
          <A m={m} d="M242,66 H280" />
          <A m={m} d="M372,66 H410" />
          <A m={m} d="M502,58 H580" />
          <L x={541} y={49} t="LIMIT/OFFSET" />
          <A m={m} d="M502,74 H580" />
          <L x={541} y={91} t="COUNT(*)" />
          <A m={m} d="M456,92 V200" />
          <L x={506} y={150} t="ROWS+TOTAL" />
          <A m={m} d="M410,226 H372" />
          <A m={m} kind="acc" d="M280,226 H74 Q66,226 66,218 V92" />
          <L x={173} y={217} t="200 + PAGE JSON" />
          <N x={20} y={40} w={92} h={52} name="Client" sub="page, limit" />
          <N x={150} y={40} w={92} h={52} name="queryParser" sub="sets offset" focal nameSize={11} />
          <N x={280} y={40} w={92} h={52} name="Router" sub="GET /products" />
          <N x={410} y={40} w={92} h={52} name="Repository" sub="two queries" nameSize={11} />
          <N x={580} y={40} w={92} h={52} name="MySQL" sub="one page" />
          <N x={410} y={200} w={92} h={52} name="Mapper" sub="entity to DTO" focal />
          <N x={280} y={200} w={92} h={52} name="apiResponse" sub="adds metadata" nameSize={11} />
        </>
      )}
    </Dg>
  );
}

/* ---------- Class 13: login and refresh ---------- */

export function LoginSequence({ en }) {
  return (
    <Seq
      title={tx(en, "Login and one API call", "login และการเรียก API หนึ่งครั้ง")}
      desc={tx(en, "The user opens the login page, types credentials straight into the auth server, and the client trades the returned code for an access token and a refresh token. The client then calls the API with the access token. The API fetches the public keys from the auth server, verifies the token and answers.", "ผู้ใช้เปิดหน้า login พิมพ์รหัสผ่านตรงที่ auth server และ client เอา code ที่ได้ไปแลก access token กับ refresh token จากนั้น client เรียก API ด้วย access token API ดึง public key จาก auth server verify token แล้วตอบ")}
      legend={[["ink", false, "call"], ["ink", true, "return"], ["acc", false, "answer to client"]]}
      actors={[
        { name: "User", sub: "browser" },
        { name: "Client", sub: "front end" },
        { name: "Auth server", sub: "Keycloak", focal: true },
        { name: "API", sub: "Express" },
      ]}
      msgs={[
        [0, 1, "click Login", "call"],
        [1, 2, "open login page", "call"],
        [2, 0, "login form", "ret"],
        [0, 2, "credentials", "call"],
        [2, 1, "redirect + code", "ret"],
        [1, 2, "code + verifier", "call"],
        [2, 1, "access, refresh token", "ret"],
        [1, 3, "GET + Bearer token", "call"],
        [3, 2, "get public keys", "call"],
        [2, 3, "JWKS", "ret"],
        [3, 1, "200 + data", "ok"],
      ]}
    />
  );
}

export function RefreshSequence({ en }) {
  return (
    <Seq
      title={tx(en, "Refresh after a 401", "refresh หลังได้ 401")}
      desc={tx(en, "The client calls the API with an expired access token and gets a 401. It sends the refresh token to the auth server, receives new tokens, and repeats the API call with the new access token.", "client เรียก API ด้วย access token ที่หมดอายุและได้ 401 จึงส่ง refresh token ไปที่ auth server ได้ token ใหม่ แล้วเรียก API ซ้ำด้วย access token ใหม่")}
      legend={[["ink", false, "call"], ["ink", true, "return"], ["fail", true, "rejected"]]}
      actors={[
        { name: "Client", sub: "front end" },
        { name: "API", sub: "Express" },
        { name: "Auth server", sub: "Keycloak", focal: true },
      ]}
      msgs={[
        [0, 1, "GET, old token", "call"],
        [1, 0, "401", "errret"],
        [0, 2, "refresh token", "call"],
        [2, 0, "new tokens", "ret"],
        [0, 1, "GET, new token", "call"],
        [1, 0, "200 + data", "ok"],
      ]}
    />
  );
}

/* ---------- Class 14: where validation runs ---------- */

const PIPE = [["Request", "client"], ["authenticate", "who are you"], ["validate", "Zod schemas"], ["Controller", "res.locals.input"], ["Prisma", "database"]];

export function ValidationPipeline({ en }) {
  return (
    <Dg w={640} h={176} title={tx(en, "Where validation runs", "validation ทำงานตรงไหน")} desc={tx(en, "A request passes authenticate, then validate, then the controller and Prisma. A missing or bad token stops at authenticate with a 401. Data that breaks the schema stops at validate with a 422 and never reaches the controller.", "request ผ่าน authenticate ตามด้วย validate แล้วถึง controller และ Prisma token ที่ไม่มีหรือไม่ถูกต้องจะหยุดที่ authenticate ด้วย 401 ข้อมูลที่ผิด schema จะหยุดที่ validate ด้วย 422 และไม่ถึง controller")}>
      {(m) => (
        <>
          {PIPE.slice(1).map((_, i) => <A key={i} m={m} d={`M${116 + i * 128},54 H${140 + i * 128}`} />)}
          <A m={m} kind="fail" d="M192,78 V112" />
          <A m={m} kind="fail" d="M320,78 V112" />
          {PIPE.map(([name, sub], i) => <N key={name} x={12 + i * 128} y={30} w={104} h={48} name={name} sub={sub} focal={i === 2} nameSize={i === 1 ? 11 : 12} />)}
          <N x={140} y={112} w={104} h={40} name="401" sub="no or bad token" />
          <N x={268} y={112} w={104} h={40} name="422" sub="VALIDATION_FAILED" />
        </>
      )}
    </Dg>
  );
}

/* ---------- Class 15: from query string to response ---------- */

const FLOW = [["Query string", "?color=...&page=2"], ["validate", "productQuerySchema"], ["getAll", "where, skip, take"], ["findMany", "select, orderBy"], ["Response", "flat brand name"]];

export function QueryFlow({ en }) {
  return (
    <Dg w={640} h={176} title={tx(en, "From query string to response", "จาก query string ถึง response")} desc={tx(en, "The query string is checked by the product query schema. The checked values go to getAll, which builds where, skip and take. findMany runs with select and orderBy, and the service flattens the brand name into the response. A schema failure stops at validate with a 422.", "query string ถูกตรวจด้วย schema ของ product query ค่าที่ผ่านไปที่ getAll ซึ่งสร้าง where, skip และ take แล้ว findMany ทำงานด้วย select และ orderBy และ service ทำให้ชื่อ brand แบนในผลลัพธ์ ถ้า schema ไม่ผ่านจะหยุดที่ validate ด้วย 422")}>
      {(m) => (
        <>
          {FLOW.slice(1).map((_, i) => <A key={i} m={m} d={`M${116 + i * 128},54 H${140 + i * 128}`} />)}
          <A m={m} kind="fail" d="M192,78 V112" />
          {FLOW.map(([name, sub], i) => <N key={name} x={12 + i * 128} y={30} w={104} h={48} name={name} sub={sub} focal={i === 2} nameSize={12} />)}
          <N x={140} y={112} w={104} h={40} name="422" sub="VALIDATION_FAILED" />
        </>
      )}
    </Dg>
  );
}

/* ---------- Lab exam: empty folder to a passing checker ---------- */

const EXAM_ROWS = [
  [["Spec", "read first"], ["Install", "npm ci"], [".env", "exam db"], ["db pull", "generate"], ["Mount", "router, errors"]],
  [["Schemas", "Zod"], ["Services", "filter, include"], ["Paging", "count()"], ["Errors", "400 404 409"], ["Tests", "fix, rerun"]],
];

export function ExamFlow({ en }) {
  return (
    <Dg w={640} h={168} title={tx(en, "From the starter project to passing tests", "จาก starter project ถึงผ่าน test")} desc={tx(en, "Read the spec, install, fill in .env, pull and generate the schema, mount the router and the error handler. Then write the Zod schemas, the services with filtering and relations, pagination with count, the error cases, and run the tests.", "อ่าน spec ติดตั้ง กรอก .env ดึงและ generate schema แล้ว mount router กับ error handler จากนั้นเขียน Zod schema, service ที่มี filtering และ relation, pagination พร้อม count, กรณี error แล้วรัน test")}>
      {(m) => (
        <>
          {EXAM_ROWS.map((row, r) => row.slice(1).map((_, i) => <A key={`${r}-${i}`} m={m} d={`M${116 + i * 128},${40 + r * 88} H${140 + i * 128}`} />))}
          <A m={m} d="M576,64 V84 H64 V104" />
          {EXAM_ROWS.map((row, r) => row.map(([name, sub], i) => <N key={name} x={12 + i * 128} y={16 + r * 88} w={104} h={48} name={name} sub={sub} focal={r === 1 && i === 4} nameSize={12} />))}
        </>
      )}
    </Dg>
  );
}
