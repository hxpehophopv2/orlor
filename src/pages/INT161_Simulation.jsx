import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161_SIMULATION } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { Lightbulb, TriangleAlert, ClipboardCheck } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

// Example person only. The reader swaps in their own name, ID and key from their spec.
const IDENTITY = [
  '// 67000000000 - Somchai Jaidee',
  "import express from 'express'",
  '',
  "const STUDENT_ID = '67000000000'",
  'const app = express()',
  '',
  '// the spec says: every route starts with /api/<your id>',
  'app.get(`/api/${STUDENT_ID}/student-info`, (req, res) => {',
  '    res.status(200).json({',
  '        success: true,',
  "        data: { studentId: STUDENT_ID, name: 'Somchai Jaidee', secretKey: 'AB12cd' },",
  '        timestamp: new Date().toISOString(),',
  '    })',
  '})',
  '',
  "app.listen(3000, () => console.log('listening on port 3000'))",
].join('\n');

const OFFSET = [
  '// pagination-middleware.js in the class 8 sample',
  'const limit = Math.min(parseInt(pageSize), 100)',
  'const offset = (page - 1) * pageSize   // wrong: pageSize is not capped',
  '',
  '// fix: use the capped limit',
  'const offset = (page - 1) * limit',
].join('\n');

const WRAP = [
  '// product-route.js: POST and PUT in the sample send bare JSON.',
  '// The checker wants the same envelope as every other route.',
  "import httpStatus from 'http-status'",
  '',
  'router.post("/", async (req, res) => {',
  '    const result = await service.createObject(req.body)',
  '    await apiResponse(res, result, null, httpStatus.CREATED)',
  '})',
  '',
  'router.put("/:id", async (req, res) => {',
  '    const result = await service.updateObject(req.params.id, req.body)',
  '    await apiResponse(res, result)',
  '})',
].join('\n');

const CREATE = [
  '// product-repository.js: duplicate check on sku, not on productLine',
  'export async function create(data) {',
  "    const [dup] = await db.query('SELECT id FROM products WHERE sku = ?', [data.sku])",
  '    if (dup.length > 0) {',
  '        throw new AppError(`SKU ${data.sku} already exists`, httpStatus.CONFLICT)',
  '    }',
  "    const [result] = await db.query('INSERT INTO products SET ?', [data])",
  '    return findOne(result.insertId)',
  '}',
].join('\n');

export default function INT161_Simulation() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161_SIMULATION;
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const kit = [
    ['Your spec', 'A .md file with your own ID, name and secret key. Open it in preview mode.', 'ไฟล์ .md ที่มีรหัส ชื่อ และ secret key ของคุณ เปิดด้วยโหมด preview'],
    ['init-database.sql', 'One file for everyone. It creates the database and fills it.', 'ไฟล์เดียวทุกคนใช้ร่วมกัน สร้าง database และใส่ข้อมูลให้'],
    ['The template', 'A project with layers already set up. Yours is named after you.', 'โปรเจกต์ที่มี layer ให้แล้ว ตั้งชื่อตามตัวคุณ'],
    ['tests/ folder', 'The checker. Copy the whole folder into your project.', 'ตัวตรวจ ก๊อปทั้งโฟลเดอร์ไปไว้ในโปรเจกต์'],
  ];

  const rename = [
    ['Database', 'classicmodels', 'mobile_distributor', 'db-config.js'],
    ['Key column', 'productCode', 'id', 'every SQL with WHERE'],
    ['Mapper fields', 'productName, MSRP, scale', 'sku, name, brandId, category, price, status', 'product-mapper.js'],
    ['Duplicate check', 'productLine', 'sku', 'create() in the repository'],
    ['Routes', 'offices, productlines, products', 'brands, products', 'app.js'],
  ];

  const slips = [
    ['Offset', 'Uses pageSize, which is not capped. A limit above 100 skips the wrong rows.', 'ใช้ pageSize ที่ไม่ถูกจำกัด limit เกิน 100 จะข้ามแถวผิด'],
    ['Typo in office-route.js', 'It calls apiRespone.success. That name does not exist. Use apiResponse(res, data).', 'เรียก apiRespone.success ซึ่งไม่มีอยู่จริง ให้ใช้ apiResponse(res, data)'],
    ['POST and PUT', 'They send bare JSON with no success or timestamp. The checker scores the envelope.', 'ส่ง JSON เปล่า ไม่มี success และ timestamp ตัวตรวจให้คะแนน envelope'],
    ['Password', 'db-config.js holds a password that is not yours. Put yours.', 'db-config.js ใส่รหัสผ่านที่ไม่ใช่ของคุณไว้ ให้ใส่ของคุณ'],
    ['errorHandler', 'It is registered after listen. It works, but put it after the routes and before listen.', 'ถูก register หลัง listen ใช้ได้ แต่ให้วางหลัง route และก่อน listen'],
  ];

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 KIT */}
      <section className="lesson" id="kit">
        {head(0)}
        <p>{t('The lecturer ran the practice like a fire drill. Relaxed now, so the real day has no surprises. You download four things.', 'อาจารย์พาซ้อมเหมือนซ้อมหนีไฟ ตอนนี้สบาย ๆ เพื่อให้วันจริงไม่มีอะไรแปลกใจ คุณต้องโหลดสี่อย่าง')}</p>
        <div className="compare-grid" style={grid(230)}>
          {kit.map(([name, a, b]) => (
            <div className="compare-card" key={name}>
              <h4>{name}</h4>
              <p>{t(a, b)}</p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('The spec is personal. Each student has an ID and a secret key in it. The lecturer compares them to his own table when he grades.', 'ใบงานเป็นของแต่ละคน มีรหัสและ secret key อาจารย์เทียบกับตารางของเขาตอนตรวจ')}</li>
          <li>{t('He opened it in VS Code preview. Use preview, so the tables and code blocks are easy to read.', 'อาจารย์เปิดด้วย preview ใน VS Code ใช้ preview จะอ่านตารางและ code ง่าย')}</li>
          <li>{t('The sample system was a mobile phone shop: brands and products. On exam day the topic may change, but expect two tables and one one-to-many link.', 'ระบบตัวอย่างคือร้านขายมือถือ: brands กับ products วันสอบหัวข้ออาจเปลี่ยน แต่คาดว่าจะเป็นสองตารางและ one-to-many หนึ่งเส้น')}</li>
        </ul>
        {note(TriangleAlert, t('Your name is not here', 'ชื่อคุณไม่อยู่ที่นี่'), 'This page uses a made-up person: Somchai Jaidee, ID 67000000000, key AB12cd. Swap in the values from your own spec. Never use another student\'s.', 'หน้านี้ใช้คนสมมติ: Somchai Jaidee รหัส 67000000000 key AB12cd ให้เปลี่ยนเป็นค่าจากใบงานของคุณเอง ห้ามใช้ของคนอื่น', ' warn')}
      </section>

      {/* 02 DATABASE */}
      <section className="lesson" id="database">
        {head(1)}
        <p>{t('First job: load the database. If this fails you cannot do the exam.', 'งานแรก: นำเข้า database ถ้าขั้นนี้ไม่ผ่าน ก็สอบไม่ได้')}</p>
        <p>{t('The spec says to run this command.', 'ใบงานบอกให้รันคำสั่งนี้')}</p>
        <Terminal title="from the spec">
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">mysql -u root -p &lt; init-database.sql</span></span>
        </Terminal>
        <p>{t('The lecturer tried it on his machine, live. It failed.', 'อาจารย์ลองบนเครื่องตัวเองต่อหน้าทุกคน และมันไม่ผ่าน')}</p>
        <ol>
          <li>{t('The terminal did not know mysql. The MySQL bin folder was not in PATH.', 'terminal ไม่รู้จัก mysql เพราะโฟลเดอร์ bin ของ MySQL ไม่อยู่ใน PATH')}</li>
          <li>{t('He found MySQL in Program Files and added its bin folder to his user PATH. He opened a new terminal.', 'เขาหา MySQL ใน Program Files แล้วเพิ่มโฟลเดอร์ bin ใน PATH ของ user และเปิด terminal ใหม่')}</li>
          <li>{t('The command was found now, but the login still failed. He dropped this way.', 'ตอนนี้เจอคำสั่งแล้ว แต่ login ยังไม่ผ่าน เขาเลยเลิกวิธีนี้')}</li>
          <li>{t('He used the IDE instead. Right click the data source, Run SQL Script, pick the file, then refresh.', 'เขาใช้ IDE แทน คลิกขวาที่ data source เลือก Run SQL Script เลือกไฟล์ แล้ว refresh')}</li>
        </ol>
        <ul>
          <li>{t('After the refresh you should see mobile_distributor with two tables, brands and products. His brands table had 22 rows.', 'หลัง refresh จะเห็น mobile_distributor มีสองตาราง คือ brands กับ products ตาราง brands ของเขามี 22 แถว')}</li>
          <li>{t('At the exam the connection may not exist yet. Create the data source before the day.', 'วันสอบอาจยังไม่มี connection สร้าง data source ไว้ก่อน')}</li>
          <li>{t('His point: you learned SQL in this course. Running a script is all it takes. Any tool that can run the file is fine.', 'ที่เขาย้ำ: คุณเรียน SQL มาแล้ว แค่รันสคริปต์ให้เป็น เครื่องมืออะไรที่รันไฟล์ได้ก็ใช้ได้')}</li>
        </ul>
        {note(Lightbulb, t('On VS Code and Windows', 'บน VS Code และ Windows'), 'The lecturer used WebStorm. VS Code has no data source. Use MySQL Workbench, or cmd /c, or source. The Exam Walkthrough, section 2, has each step.', 'อาจารย์ใช้ WebStorm ส่วน VS Code ไม่มี data source ให้ใช้ MySQL Workbench หรือ cmd /c หรือ source ดูขั้นตอนใน Exam Walkthrough หัวข้อ 2', ' tip')}
      </section>

      {/* 03 SPEC */}
      <section className="lesson" id="spec">
        {head(2)}
        <p>{t('Read the whole spec before you write code. Whatever the spec says, you do.', 'อ่านใบงานให้ครบก่อนเขียน code ใบงานบอกอะไร ก็ทำตามนั้น')}</p>
        <ul>
          <li>{t('Put your ID in a variable in app.js.', 'ใส่รหัสนักศึกษาในตัวแปรใน app.js')}</li>
          <li>{t('Every route starts with /api/your-id. This is the base path. The rest is the resource.', 'ทุก route ขึ้นต้นด้วย /api/รหัสของคุณ นี่คือ base path ที่เหลือคือ resource')}</li>
          <li>{t('Wrong base path means the checker cannot reach you. Every test fails.', 'base path ผิด ตัวตรวจเข้าไม่ถึง ทุกข้อไม่ผ่าน')}</li>
          <li>{t('Build the one endpoint that returns your info: GET /api/your-id/student-info. Status 200. It is worth 10 points.', 'สร้าง endpoint ที่ตอบข้อมูลของคุณ: GET /api/รหัสของคุณ/student-info ตอบ 200 ได้ 10 คะแนน')}</li>
          <li>{t('The lecturer grades with a table of IDs and keys. If yours does not match, the answer is wrong.', 'อาจารย์ตรวจด้วยตารางรหัสและ key ถ้าของคุณไม่ตรง คำตอบนั้นผิด')}</li>
        </ul>
        <p>{t('Brands is next, 10 points. The list returns every field of the table, with success and a timestamp. Get one by id gives 200, or 404 if it is not found.', 'ถัดไปคือ brands 10 คะแนน รายการตอบทุก field ของตาราง พร้อม success และ timestamp ขอทีละ id ได้ 200 หรือ 404 ถ้าไม่เจอ')}</p>
        <p>{t('Products is the big one, 65 points: list with page and limit, one product with a join, create, update and delete. The Exam Walkthrough builds all of it.', 'products ใหญ่ที่สุด 65 คะแนน: รายการพร้อม page กับ limit ดูทีละตัวด้วย join สร้าง แก้ไข และลบ Exam Walkthrough สร้างครบทั้งหมด')}</p>
      </section>

      {/* 04 CHECKER */}
      <section className="lesson" id="checker">
        {head(3)}
        <p>{t('Start the server on port 3000. Open a second terminal. Run the checker with your own ID.', 'รัน server ที่ port 3000 เปิด terminal ที่สอง แล้วรัน checker พร้อมรหัสของคุณเอง')}</p>
        <Terminal title="terminal 2">
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">node tests/test-runner.mjs 67000000000</span></span>
        </Terminal>
        <p>{t('The lecturer ran it on a project that did nothing. Every test failed, and that is fine. It shows you the questions.', 'อาจารย์รันกับโปรเจกต์ที่ยังไม่ได้ทำอะไร ทุกข้อไม่ผ่าน และไม่เป็นไร มันทำให้เห็นข้อสอบ')}</p>
        <Terminal title="checker output">
          <span className="ln t-out">  • [1. Identity] Student Identity Endpoint ... <span className="t-kw">FAILED</span> (0/10 pts)</span>
          <span className="ln t-out">    ↳ Reason: Expected HTTP 200, got 404</span>
          <span className="ln t-out">  • [2. Brands API] GET All Brands (List) ... <span className="t-kw">FAILED</span> (0/5 pts)</span>
          <span className="ln t-comment"># ...one line per test, 12 tests</span>
          <span className="ln t-out">TOTAL SCORE               : 0 / 100 points</span>
        </Terminal>
        <ul>
          <li>{t('Each failed test prints a Reason. It says what the checker expected and what it got, such as "expected 200, got 404". Read it, fix one thing, run again.', 'ข้อที่ไม่ผ่านจะพิมพ์ Reason บอกว่าตัวตรวจคาดหวังอะไรและได้อะไร เช่น "expected 200, got 404" อ่านแล้วแก้ทีละอย่าง แล้วรันใหม่')}</li>
          <li>{t('Each test scores on its own. Do part of the spec and you still get part of the points.', 'แต่ละข้อให้คะแนนแยก ทำได้บางส่วนก็ได้คะแนนบางส่วน')}</li>
          <li>{t('The checker is the same file for everyone. Your ID tells it which routes to call.', 'ตัวตรวจเป็นไฟล์เดียวกันทุกคน รหัสของคุณบอกว่าจะเรียก route ไหน')}</li>
        </ul>
        <p>{t('Here is a later run from the sample report: two tests fail, and the Reason points at the fix.', 'นี่คือการรันรอบหลังจากรายงานตัวอย่าง สองข้อไม่ผ่าน และ Reason ชี้ว่าต้องแก้อะไร')}</p>
        <Terminal title="checker output, later run">
          <span className="ln t-out">  • [1. Identity] Student Identity Endpoint ... <span className="t-kw">FAILED</span> (0/10 pts)</span>
          <span className="ln t-out">    ↳ Reason: studentId mismatch. Expected '67000000000', got '12367000000000'</span>
          <span className="ln t-out">  • [3. Products Query] Summary DTO Filtering (GET /products) ... <span className="t-kw">FAILED</span> (0/10 pts)</span>
          <span className="ln t-out">    ↳ Reason: Summary DTO missing essential fields: 'id', 'sku', 'name'</span>
          <span className="ln t-out">TOTAL SCORE               : 80 / 100 points</span>
        </Terminal>
        <p>{t('The 100 points split like this.', 'คะแนน 100 แบ่งแบบนี้')}</p>
        <ul>
          <li>{t('Identity 10. Brands 5 + 5.', 'Identity 10 Brands 5 + 5')}</li>
          <li>{t('Products Query 35: pagination envelope 15, summary DTO 10, detail 10.', 'Products Query 35: pagination envelope 15, summary DTO 10, detail 10')}</li>
          <li>{t('Products Modify 30: create 10, update 10, delete 10.', 'Products Modify 30: create 10, update 10, delete 10')}</li>
          <li>{t('Standards 15: duplicate SKU 409, JSON envelope, clean route paths, 5 each.', 'Standards 15: SKU ซ้ำ 409, JSON envelope, route ที่สะอาด ข้อละ 5')}</li>
        </ul>
        {note(Lightbulb, t('A question from the class', 'คำถามจากในคลาส'), 'A student asked whether 50 out of 100 here becomes 10 course points. The answer is not clear on the recording. Ask in the Teams channel.', 'นักศึกษาถามว่าได้ 50 จาก 100 ที่นี่จะกลายเป็นกี่คะแนนในวิชา เสียงตอบในอัดไม่ชัด ให้ถามใน Teams', ' tip')}
      </section>

      {/* 05 Q1 */}
      <section className="lesson" id="q1">
        {head(4)}
        <p>{t('The lecturer did question 1 live. It needs no layers. It is one route in app.js.', 'อาจารย์ทำข้อ 1 สด ไม่ต้องมี layer เป็น route เดียวใน app.js')}</p>
        <ol>
          <li>{t('Make a variable for your ID.', 'ทำตัวแปรเก็บรหัสของคุณ')}</li>
          <li>{t('Write app.get with the path /api/${ID}/student-info.', 'เขียน app.get ด้วย path /api/${ID}/student-info')}</li>
          <li>{t('Copy the response shape from the spec. Do not retype it. Paste it, then put your own ID, name and key inside.', 'ก๊อปรูปแบบ response จากใบงาน อย่าพิมพ์เอง วางแล้วใส่รหัส ชื่อ และ key ของคุณ')}</li>
          <li>{t('He put a fixed timestamp first. A real one comes from new Date().toISOString().', 'เขาใส่ timestamp ตายตัวก่อน ของจริงมาจาก new Date().toISOString()')}</li>
          <li>{t('Restart the server. Run the checker again. Question 1 passes.', 'restart server แล้วรัน checker ใหม่ ข้อ 1 ผ่าน')}</li>
        </ol>
        <CodeBlock title="src/app.js" code={IDENTITY} />
        <ul>
          <li>{t('He said it plainly: the real exam will ask for layers (service, repository, mapper). This question does not, so it is quick points.', 'เขาบอกตรง ๆ: ข้อสอบจริงจะบังคับให้มี layer (service, repository, mapper) ข้อนี้ไม่บังคับ จึงเป็นคะแนนง่าย')}</li>
          <li>{t('After the first run, restart the server every time you save, unless you use node --watch.', 'หลังรันครั้งแรก ต้อง restart server ทุกครั้งที่บันทึก ยกเว้นใช้ node --watch')}</li>
        </ul>
        <p>{t('Question 2, brands, he left to the class: return everything, 200 for found, 404 for missing. Try it, then run the checker.', 'ข้อ 2 brands เขาให้นักศึกษาทำเอง: ตอบทุกอย่าง 200 เมื่อเจอ 404 เมื่อไม่เจอ ลองทำแล้วรัน checker')}</p>
      </section>

      {/* 06 ADAPT */}
      <section className="lesson" id="adapt">
        {head(5)}
        <p>{t('The lecturer said the exam template looks like the last class: routes, services, repositories, a mapper. The class 8 sample is that project, built for classicmodels. For the exam you change names, not structure.', 'อาจารย์บอกว่า template ข้อสอบหน้าตาเหมือนคลาสที่แล้ว: route, service, repository, mapper โปรเจกต์ตัวอย่างคลาส 8 คือแบบนั้น ที่ทำไว้สำหรับ classicmodels ตอนสอบเปลี่ยนแค่ชื่อ ไม่เปลี่ยนโครงสร้าง')}</p>
        <div className="compare-grid" style={grid(250)}>
          {rename.map(([what, from, to, where]) => (
            <div className="compare-card" key={what}>
              <h4>{what}</h4>
              <p>{from} → {to}</p>
              <p>{where}</p>
            </div>
          ))}
        </div>
        <p>{t('The sample also has slips. Fix these before you trust it.', 'ตัวอย่างก็มีจุดพลาด แก้เหล่านี้ก่อนจะเชื่อมัน')}</p>
        <div className="compare-grid" style={grid(250)}>
          {slips.map(([name, a, b]) => (
            <div className="compare-card" key={name}>
              <h4>{name}</h4>
              <p>{t(a, b)}</p>
            </div>
          ))}
        </div>
        <CodeBlock title="pagination-middleware.js" code={OFFSET} />
        <CodeBlock title="product-route.js" code={WRAP} />
        <CodeBlock title="product-repository.js" code={CREATE} />
        <ul>
          <li>{t('The POST body uses snake_case names such as brand_id and ram_gb. If they match the column names, INSERT ... SET ? takes the body as it is.', 'POST body ใช้ชื่อแบบ snake_case เช่น brand_id และ ram_gb ถ้าตรงกับชื่อ column INSERT ... SET ? รับ body ได้เลย')}</li>
          <li>{t('Express 5 sends a thrown error in an async route to the error handler. You do not need try and catch in each route.', 'Express 5 ส่ง error ที่ throw ใน async route ไปที่ error handler เอง ไม่ต้องมี try และ catch ในทุก route')}</li>
        </ul>
        {note(TriangleAlert, t('Check your columns', 'เช็ค column ของคุณ'), 'The table and column names in these snippets come from the spec fields. Compare them with your real schema, in your own database, before you copy.', 'ชื่อ table และ column ใน snippet มาจาก field ในใบงาน เทียบกับ schema จริงใน database ของคุณก่อนก๊อป', ' warn')}
      </section>

      {/* 07 AFTER */}
      <section className="lesson" id="after">
        {head(6)}
        <p>{t('The lecturer\'s rules for the day, and what he asked you to do next.', 'กติกาของวันสอบจากอาจารย์ และสิ่งที่เขาขอให้ทำต่อ')}</p>
        <ul>
          <li>{t('Offline. Run npm install once while you have a network. Then switch the network off. Turning it on again counts as cheating.', 'ข้อสอบ offline รัน npm install ครั้งเดียวตอนมีเน็ต แล้วปิดเน็ต เปิดกลับมาถือว่าทุจริต')}</li>
          <li>{t('Last year some students could not take the exam at all. That is why he ran this practice.', 'ปีก่อนมีนักศึกษาสอบไม่ได้เลย เขาจึงจัดซ้อมครั้งนี้')}</li>
          <li>{t('Questions about the exam go in the Teams channel for the course, so everyone sees the answer. He will not answer private messages on Line.', 'คำถามเรื่องสอบให้โพสต์ใน Teams ของวิชา เพื่อให้ทุกคนเห็นคำตอบ เขาไม่ตอบข้อความส่วนตัวใน Line')}</li>
          <li>{t('There is no class next week. You have two weeks to rehearse.', 'สัปดาห์หน้าไม่มีเรียน คุณมีเวลาสองสัปดาห์ซ้อม')}</li>
        </ul>
        <p>{t('Rehearse in this order. Time yourself.', 'ซ้อมตามลำดับนี้ จับเวลาด้วย')}</p>
        <ol>
          <li>{t('Unzip the template. Check the folder is not nested twice.', 'แตก zip ของ template เช็คว่าโฟลเดอร์ไม่ซ้อนกันสองชั้น')}</li>
          <li>{t('npm install, then switch the network off.', 'npm install แล้วปิดเน็ต')}</li>
          <li>{t('Load init-database.sql. Refresh. See two tables.', 'นำเข้า init-database.sql แล้ว refresh เห็นสองตาราง')}</li>
          <li>{t('Set db-config.js and your ID. Make sure the server runs on port 3000.', 'ตั้ง db-config.js และรหัสของคุณ เช็คว่า server รันที่ port 3000')}</li>
          <li>{t('Run the checker once to see the questions. Then do question 1.', 'รัน checker หนึ่งรอบเพื่อดูข้อสอบ แล้วทำข้อ 1')}</li>
          <li>{t('Brands, then products. Run the checker after each endpoint.', 'brands แล้วค่อย products รัน checker หลังทุก endpoint')}</li>
          <li>{t('Zip the work folder without node_modules. Name it your-id_exam.zip.', 'zip โฟลเดอร์งานโดยไม่มี node_modules ตั้งชื่อ รหัสของคุณ_exam.zip')}</li>
        </ol>
        {note(ClipboardCheck, t('Do the dry run', 'ซ้อมให้ครบรอบ'), 'In class nothing was submitted. On the day it will be. Practise the zip step too.', 'ในคลาสไม่ได้ส่งจริง วันสอบต้องส่ง ซ้อมขั้น zip ด้วย', '')}
      </section>
    </main>
  );
}
