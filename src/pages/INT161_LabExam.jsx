import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Check } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { INT161_LABEXAM } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { ExamFlow } from '../components/INT161Diagrams';
import { ExamChecklist } from '../components/INT161Visuals';

const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

const ENV = [
  'DATABASE_URL="mysql://USER:PASSWORD@localhost:3306/int161_exam_db"',
  'DB_HOST="localhost"',
  'DB_PORT="3306"',
  'DB_USER="USER"',
  'DB_PASSWORD="PASSWORD"',
  'DB_NAME="int161_exam_db"',
].join('\n');

const MOUNT = [
  "import productRouter from './routes/product-route.js';",
  "import { errorHandler } from './middlewares/error-handler.js';",
  '',
  "app.use('/api/products', productRouter); // use the path in the spec",
  'app.use(errorHandler); // after every router',
].join('\n');

const PAGED = [
  '// schema: the page fields go inside strictObject, before any .refine',
  'export const productQuerySchema = z.strictObject({',
  '  name: text(50, 4).optional(),',
  '  ...paginationFields,',
  '});',
  '',
  '// service',
  'export async function getAll({ page, limit, name }) {',
  '  const where = name ? { name: { contains: name } } : {};',
  '  const [rows, totalItems] = await Promise.all([',
  '    prisma.products.findMany({ where, skip: (page - 1) * limit, take: limit }),',
  '    prisma.products.count({ where }),',
  '  ]);',
  '  return { rows, totalItems };',
  '}',
  '',
  '// route',
  "router.get('/', validate({ query: productQuerySchema }), async (req, res) => {",
  '  const { page, limit } = res.locals.input.query;',
  '  const { rows, totalItems } = await getAll(res.locals.input.query);',
  '  return apiResponse(res, rows, { page, size: limit, totalItems });',
  '});',
].join('\n');

const SNIPPETS = [
  ['.env', ENV],
  ['src/app-for-YOUR_ID.js, before app.listen', MOUNT],
  ['paginated list, split into your schema, service and route files', PAGED],
];

// [file, English, Thai]
const FILES = [
  ['src/app-for-YOUR_ID.js', 'Express with express.json, the BigInt JSON replacer, a request log and port 3000. The router line is a comment for you to fill in.', 'Express พร้อม express.json, JSON replacer สำหรับ BigInt, log ของ request และ port 3000 บรรทัด router เป็น comment ให้เติมเอง'],
  ['src/configs/prisma-client.js', 'The Prisma client with the MariaDB adapter, reading the DB_ values.', 'Prisma client พร้อม adapter ของ MariaDB อ่านค่า DB_'],
  ['src/middlewares/error-handler.js', 'AppError(status, message) and errorHandler, which also maps Prisma errors.', 'AppError(status, message) และ errorHandler ซึ่งแปลง error ของ Prisma ให้ด้วย'],
  ['src/middlewares/validate.js', 'validate({ body, params, query }) and requireJson (415).', 'validate({ body, params, query }) และ requireJson (415)'],
  ['src/routes/api-response.js', 'apiResponse(res, data, pagination, status) for the success shape.', 'apiResponse(res, data, pagination, status) สำหรับรูปแบบ response เมื่อสำเร็จ'],
  ['src/routes/sample-route.js', 'The five route stubs: list, get, create, update, delete.', 'โครง route ห้าตัว: list, get, create, update, delete'],
  ['src/services/example-service.js', 'Empty service functions for the same five.', 'ฟังก์ชัน service ว่างสำหรับห้าตัวเดียวกัน'],
  ['src/schemas/common-schema.js', 'Ready pieces: idSchema, text, priceSchema, dateSchema, paginationFields, nonEmptyPatch.', 'ชิ้นส่วนพร้อมใช้: idSchema, text, priceSchema, dateSchema, paginationFields, nonEmptyPatch'],
  ['src/schemas/sample-zod-schema.js', 'A product create, update and filter schema to copy from.', 'schema ของ product สำหรับ create, update และ filter ไว้ดูเป็นแบบ'],
  ['prisma/schema.prisma, prisma7.config.ts', 'The generator and datasource only. There are no models until you run db pull. The Prisma CLI loads this config by itself.', 'มีแค่ generator และ datasource ยังไม่มี model จนกว่าจะรัน db pull ส่วน Prisma CLI โหลด config นี้ให้เอง'],
];

// [English, Thai]. Each one was reproduced by running the starter's own files.
const TRAPS = [
  ['errorHandler is not mounted. Without app.use(errorHandler), an error comes back as an HTML page.', 'errorHandler ยังไม่ได้ mount ถ้าไม่มี app.use(errorHandler) error จะกลับมาเป็นหน้า HTML'],
  ['The client reads DB_HOST, DB_USER, DB_PASSWORD and DB_NAME. The sample .env sets only DATABASE_URL, and for another database.', 'client อ่าน DB_HOST, DB_USER, DB_PASSWORD และ DB_NAME แต่ .env ตัวอย่างตั้งแค่ DATABASE_URL และชี้ไปฐานข้อมูลอื่น'],
  ['The sample productQuerySchema is strict and has no paginationFields, so ?page=2 is rejected as an unknown key.', 'productQuerySchema ตัวอย่างเป็น strict และไม่มี paginationFields ?page=2 จึงถูกปฏิเสธว่าเป็น key ที่ไม่รู้จัก'],
  ['The page rules differ from Class 14: limit defaults to 10 and stops at 50.', 'กติกาหน้าต่างจากคลาส 14: limit มี default เป็น 10 และสูงสุด 50'],
  ['apiResponse takes { page, size, totalItems }. Pass your limit as size, and get totalItems from count({ where }). The recordings did not cover count.', 'apiResponse รับ { page, size, totalItems } ส่ง limit เป็น size และหา totalItems ด้วย count({ where }) ซึ่งในบันทึกการสอนไม่ได้พูดถึง count'],
  ['hasNextPage is written as page >= totalPages. Page 1 of 3 answers false, which looks inverted. Follow the spec.', 'hasNextPage เขียนเป็น page >= totalPages หน้า 1 จาก 3 จึงได้ false ซึ่งดูกลับด้าน ให้ทำตาม spec'],
  ['priceSchema accepts only a string. A JSON number such as 100 fails.', 'priceSchema รับเฉพาะ string ตัวเลข JSON อย่าง 100 จะไม่ผ่าน'],
  ['validate answers 400 with success, code and errors[], not the 422 shape from the slides.', 'validate ตอบ 400 พร้อม success, code และ errors[] ไม่ใช่รูปแบบ 422 จากสไลด์'],
];

const GIVEN = [
  ['You get', 'สิ่งที่ได้', [['A starter project, handed out in the exam room, with Express, a MySQL adapter, Prisma and Zod in package.json.', 'starter project แจกในห้องสอบ มี Express, adapter ของ MySQL, Prisma และ Zod ใน package.json'], ['The database int161_exam_db.', 'ฐานข้อมูล int161_exam_db'], ['A spec inside the exam paper.', 'spec อยู่ในข้อสอบ'], ['The real scoring tests, about 55 cases. The number may be reduced.', 'test ที่ให้คะแนนจริง ประมาณ 55 case และอาจลดลง'], ['Your own materials, as last time. We read that answer as the practical, because the multiple choice is closed book.', 'นำ material เข้าได้แบบรอบก่อน เราตีความว่าหมายถึงภาคปฏิบัติ เพราะปรนัยเป็น close book']]],
  ['You do', 'สิ่งที่ต้องทำ', [['Keep the project structure you are given.', 'ใช้โครงสร้าง project ตามที่ให้'], ['Use the provided code or rewrite it yourself.', 'จะใช้โค้ดที่ให้มาหรือเขียนใหม่เองก็ได้'], ['Add or remove modules if you need to.', 'เพิ่มหรือลด module ได้'], ['Write the schema, services, routes, validation and error handling the spec asks for.', 'เขียน schema, service, route, validation และการจัดการ error ตาม spec']]],
  ['Not allowed or unknown', 'ที่ห้ามและที่ยังไม่รู้', [['Another repo or project structure is not allowed.', 'ใช้ repo หรือโครง project อื่นไม่ได้'], ['The project carries a built-in engine that checks how the code is written.', 'ใน project ฝัง engine ไว้ตรวจพฤติกรรมการเขียน code'], ['Unknown: the tables inside int161_exam_db and the network rules.', 'ยังไม่รู้: ตารางใน int161_exam_db และกติกาเรื่อง network'], ['Ask questions only in the General channel of the course.', 'มีคำถามให้ถามใน Channel General ของรายวิชาเท่านั้น']]],
];

// [English title, Thai title, English note, Thai note, commands, class link]
const STEPS = [
  ['Read the spec', 'อ่าน spec', 'Note every route, the query fields, the response shape, the status codes and the message text. The spec beats the sample code and this page.', 'จด route ทุกตัว, field ใน query, รูปแบบ response, status code และข้อความ spec สำคัญกว่าโค้ดตัวอย่างและหน้านี้', []],
  ['Open the starter and install', 'เปิด starter และติดตั้ง', 'Keep its folders and check you opened the one that holds package.json. Run npm ci once, inside the first 15 minutes: it installs exactly what the lock file lists. Never run it after that window, because it deletes node_modules first. With no lock file, run npm install with no package name. Naming prisma without @7 installs version 8.', 'ใช้โฟลเดอร์ตามที่ให้ และตรวจว่าเปิดโฟลเดอร์ที่มี package.json รัน npm ci ครั้งเดียวภายใน 15 นาทีแรก มันติดตั้งตาม lock file เป๊ะ ห้ามรันหลังหมดช่วงนั้น เพราะมันลบ node_modules ก่อน ถ้าไม่มี lock file ให้รัน npm install โดยไม่ใส่ชื่อ package ถ้าพิมพ์ชื่อ prisma โดยไม่มี @7 จะได้เวอร์ชัน 8', ['npm ci']],
  ['Fill in .env', 'กรอก .env', 'Set DATABASE_URL for the Prisma CLI and the DB_ values for the client. Both must point at int161_exam_db.', 'ตั้ง DATABASE_URL สำหรับ Prisma CLI และค่า DB_ สำหรับ client ทั้งสองต้องชี้ไปที่ int161_exam_db', []],
  ['Pull the tables and generate', 'ดึงตารางและ generate', 'db pull writes the models. Add camelCase names with @map if the spec uses them, then generate.', 'db pull เขียน model ให้ ถ้า spec ใช้ชื่อ camelCase ให้เพิ่ม @map แล้ว generate', ['npx prisma db pull', 'npx prisma generate'], 12],
  ['Mount the router and the error handler', 'mount router และ error handler', 'Add them to the app file, then run it. The error handler goes after every router.', 'เพิ่มในไฟล์ app แล้วรัน error handler ต้องอยู่หลัง router ทุกตัว', ['node src/app-for-YOUR_ID.js'], 7],
  ['Write the schemas', 'เขียน schema', 'Build them from common-schema.js. GET list validates query, GET and DELETE by id validate params, POST validates body, PUT validates params and body.', 'สร้างจาก common-schema.js โดย GET แบบ list ตรวจ query, GET และ DELETE ตาม id ตรวจ params, POST ตรวจ body และ PUT ตรวจ params กับ body', [], 14],
  ['Write the services', 'เขียน service', 'Build where from an empty object, add include or select for relations, and sort with orderBy.', 'สร้าง where จาก object ว่าง ใส่ include หรือ select สำหรับ relation และเรียงด้วย orderBy', [], 15],
  ['Add pagination', 'เพิ่ม pagination', 'skip and take for the rows, count with the same where for the total.', 'ใช้ skip และ take สำหรับแถว และ count ด้วย where เดียวกันสำหรับจำนวนรวม', [], 15],
  ['Handle the errors', 'จัดการ error', 'Throw new AppError(404, message) when a row is missing. Express 5 passes an error from an async handler to errorHandler for you. P2002 and P2003 become 409 and P2025 becomes 404.', 'throw new AppError(404, message) เมื่อไม่พบแถว Express 5 ส่ง error จาก async handler ไปที่ errorHandler ให้เอง P2002 และ P2003 กลายเป็น 409 ส่วน P2025 กลายเป็น 404', []],
  ['Run the tests and fix', 'รัน test แล้วแก้', 'These tests give the real score. Compare the body field by field and copy message strings exactly.', 'test ชุดนี้ให้คะแนนจริง เทียบ body ทีละ field และคัดลอกข้อความให้ตรงเป๊ะ', []],
];

// [English symptom, Thai symptom, English fix, Thai fix]
const BREAKS = [
  ['Access denied or unknown database', 'access denied หรือไม่รู้จักฐานข้อมูล', 'The DB_ values are missing, so the client falls back to the dummy values in its code.', 'ขาดค่า DB_ client จึงใช้ค่าสมมติที่เขียนไว้ในโค้ด'],
  ['An error shows up as an HTML page', 'error ออกมาเป็นหน้า HTML', 'Add app.use(errorHandler) after the routers.', 'เพิ่ม app.use(errorHandler) หลัง router'],
  ['400 for ?page=2', '?page=2 ได้ 400', 'Spread paginationFields inside the query schema.', 'ใส่ ...paginationFields ใน query schema'],
  ['totalPages is null', 'totalPages เป็น null', 'You passed limit. apiResponse wants it as size.', 'ส่งชื่อ limit ไป แต่ apiResponse ต้องการชื่อ size'],
  ['A valid price is rejected', 'ราคาที่ถูกต้องไม่ผ่าน', 'priceSchema wants a string. Check what the spec sends.', 'priceSchema ต้องการ string ตรวจว่า spec ส่งอะไร'],
  ['A new field is missing', 'field ใหม่หายไป', 'Run npx prisma generate after every schema change.', 'รัน npx prisma generate หลังแก้ schema ทุกครั้ง'],
  ['Prisma will not connect after sitting idle', 'เปิดทิ้งไว้แล้ว Prisma เชื่อมต่อไม่ได้', 'npx prisma generate, then restart.', 'npx prisma generate แล้วรันใหม่'],
  ['An empty object comes back', 'ได้ object ว่างกลับมา', 'An await is missing before the Prisma call.', 'ลืม await หน้าการเรียก Prisma'],
];

function CopyButton({ text, en }) {
  const [state, setState] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('ok');
    } catch {
      setState('fail');
    }
  };
  const label = state === 'ok' ? (en ? 'Copied' : 'คัดลอกแล้ว') : state === 'fail' ? (en ? 'Copy failed, select the text' : 'คัดลอกไม่ได้ ให้เลือกข้อความเอง') : (en ? 'Copy' : 'คัดลอก');
  return (
    <button type="button" className="hero-chip vis-btn copy-btn" onClick={copy} onBlur={() => setState('')} style={{ minHeight: 48, display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      {state === 'ok' ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      <span aria-live="polite">{label}</span>
    </button>
  );
}

export default function INT161_LabExam() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161_LABEXAM;
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const li = (a, b) => <li key={a}>{t(a, b)}</li>;

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      <section className="lesson" id="format">
        {head(0)}
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h3>{en ? 'Multiple choice' : 'ปรนัย'}</h3>
            <ul>
              {li('55 questions, one answer each.', '55 ข้อ เลือกคำตอบเดียว')}
              {li('1 hour, closed book. Plan your time.', '1 ชั่วโมง close book ต้องวางแผนให้ดี')}
              {li('Prisma pagination, filtering and relations.', 'Prisma: pagination, data filtering และ relation')}
              {li('Authentication and authorization.', 'authentication และ authorization')}
              {li('Input validation.', 'input validation')}
            </ul>
          </div>
          <div className="compare-card">
            <h3>{en ? 'Practical' : 'ภาคปฏิบัติ'}</h3>
            <ul>
              {li('Prisma pagination, filtering and relations.', 'Prisma: pagination, data filtering และ relation')}
              {li('Input validation and the exception handler.', 'input validation และ exception handler')}
              {li('No authentication or authorization in the listed topics.', 'หัวข้อที่ประกาศไม่มี authentication และ authorization')}
              {li('2 hours, with downloads in the first 15 minutes. Both come from class 15, and the announcement does not repeat them.', '2 ชั่วโมง และดาวน์โหลดได้ใน 15 นาทีแรก ทั้งสองข้อมาจากคลาส 15 ประกาศไม่ได้พูดซ้ำ')}
            </ul>
          </div>
        </div>
        <div className="callout tip">{en ? 'This page follows the lecturer\'s exam announcement, answers and starter project. The Module II pages in the sidebar are an earlier lab exam with a raw SQL template.' : 'หน้านี้ยึดตามประกาศสอบ คำตอบ และ starter project ของอาจารย์ หน้า Module II ในแถบข้างเป็นการสอบปฏิบัติครั้งก่อนที่ใช้ template แบบเขียน SQL เอง'}</div>
      </section>

      <section className="lesson" id="given">
        {head(1)}
        <div className="compare-grid" style={grid(230)}>
          {GIVEN.map(([a, b, items]) => (
            <div className="compare-card" key={a}>
              <h3>{en ? a : b}</h3>
              <ul>{items.map(([x, y]) => li(x, y))}</ul>
            </div>
          ))}
        </div>
      </section>

      <section className="lesson" id="graded">
        {head(2)}
        <ul>
          {li('The tests in the room give the real score. There is no separate mock test.', 'test ในห้องสอบให้คะแนนจริง ไม่มี mock test แยก')}
          {li('There are about 55 detailed cases, and the number is still being decided.', 'มี case ละเอียดประมาณ 55 case และอาจารย์ยังพิจารณาจำนวนอยู่')}
          {li('The expected behaviour is written in the spec inside the exam paper.', 'พฤติกรรมที่คาดหวังเขียนอยู่ใน spec ในข้อสอบ')}
          {li('In class 15 the lecturer said the checking mostly reads the response body, and some message text must match exactly.', 'ในคลาส 15 อาจารย์บอกว่าตัวตรวจดู response body เป็นหลัก และบางข้อความต้องตรงเป๊ะ')}
        </ul>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Topic', 'หัวข้อ')}</th><th>{t('Multiple choice', 'ปรนัย')}</th><th>{t('Practical', 'ปฏิบัติ')}</th></tr></thead>
            <tbody>
              {[['Prisma: pagination, filtering, relations', true, true], ['Input validation', true, true], ['Exception handler', false, true], ['Authentication, authorization', true, false]].map(([k, a, b]) => (
                <tr key={k}><td><b>{k}</b></td>{[a, b].map((on, i) => <td key={i}>{on ? <><Check size={18} aria-hidden="true" /> {en ? 'Yes' : 'ออก'}</> : (en ? 'Not listed' : 'ไม่อยู่ในประกาศ')}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson" id="before">
        {head(3)}
        <ul>
          {li('Practise on the starter structure until the order below feels automatic.', 'ฝึกกับโครงสร้างของ starter จนทำตามลำดับด้านล่างได้โดยไม่ต้องคิด')}
          {li('55 questions in 60 minutes is about 65 seconds each. Skip a hard one and come back.', '55 ข้อใน 60 นาที เฉลี่ยข้อละประมาณ 65 วินาที ข้อยากให้ข้ามแล้วกลับมาทำ')}
          {li('The multiple choice is closed book, so revise the ideas, including z.object against z.strictObject and 401 against 403.', 'ปรนัยเป็น close book จึงต้องจำแนวคิดให้ได้ รวมถึง z.object เทียบกับ z.strictObject และ 401 เทียบกับ 403')}
          {li('Prepare the materials you will bring: your own working schemas, services and routes.', 'เตรียม material ที่จะนำเข้า: schema, service และ route ที่เคยเขียนแล้วใช้ได้จริง')}
        </ul>
        <p>{[12, 13, 14, 15].map((n) => <Link key={n} to={`/int161/class${n}`} style={{ marginRight: 16 }}>{en ? `Class ${n}` : `คลาส ${n}`}</Link>)}</p>
      </section>

      <section className="lesson" id="steps">
        {head(4)}
        <ExamFlow en={en} />
        {STEPS.map(([a, b, na, nb, cmds, cls], i) => (
          <div key={a}>
            <h3>{i + 1}. {en ? a : b}</h3>
            <p>{t(na, nb)}</p>
            {cmds.length > 0 && (
              <Terminal title="terminal">
                {cmds.map((c) => <span className="ln" key={c}><span className="t-user">$</span> <span className="t-cmd">{c}</span></span>)}
              </Terminal>
            )}
            {cls && <p><Link to={`/int161/class${cls}`}>{en ? `Details in Class ${cls}` : `รายละเอียดในคลาส ${cls}`}</Link></p>}
          </div>
        ))}
        <ExamChecklist en={en} />
      </section>

      <section className="lesson" id="starter">
        {head(5)}
        <p>{t('This describes the sample starter the lecturer shared. The one handed out in the room may differ, so read it before you type.', 'ส่วนนี้อธิบาย starter ตัวอย่างที่อาจารย์แชร์ ตัวที่แจกในห้องสอบอาจต่างออกไป จึงควรอ่านก่อนพิมพ์')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('File', 'ไฟล์')}</th><th>{t('What it gives you', 'ให้อะไร')}</th></tr></thead>
            <tbody>
              {FILES.map(([f, a, b]) => <tr key={f}><td><code>{f}</code></td><td>{t(a, b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3>{en ? 'Traps in the sample' : 'กับดักใน starter ตัวอย่าง'}</h3>
        <ul>{TRAPS.map(([a, b]) => li(a, b))}</ul>
        <h3>{en ? 'Lines you will write' : 'บรรทัดที่ต้องเขียนเอง'}</h3>
        <p>{t('Model and field names depend on what db pull gives you. The paginated route is our example and was not run against a database.', 'ชื่อ model และ field ขึ้นกับผลของ db pull ส่วน route แบบแบ่งหน้าเป็นตัวอย่างของเรา ยังไม่ได้รันกับฐานข้อมูลจริง')}</p>
        {SNIPPETS.map(([file, code]) => (
          <div key={file}>
            <CodeBlock title={file} code={code} />
            <CopyButton text={code} en={en} />
          </div>
        ))}
      </section>

      <section className="lesson" id="breaks">
        {head(6)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('What you see', 'อาการ')}</th><th>{t('Fix', 'วิธีแก้')}</th></tr></thead>
            <tbody>
              {BREAKS.map(([a, b, c, d]) => <tr key={a}><td><b>{en ? a : b}</b></td><td>{t(c, d)}</td></tr>)}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
