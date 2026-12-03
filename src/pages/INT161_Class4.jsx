import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { InjectionDemo, ResultShape } from '../components/INT161Visuals';
import { PoolDiagram } from '../components/INT161Diagrams';
import { Lightbulb, TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

const TABLE = [
  'create database sampledb;',
  'use sampledb;',
  'create table subjects (',
  '  id int primary key auto_increment,',
  '  subject_code varchar(8) not null unique,',
  '  subject_title varchar(60),',
  '  credit int not null',
  ');',
  '',
  'insert into subjects (subject_code, subject_title, credit)',
  "values ('INT 100', 'IT Fundamentals', 3),",
  "       ('INT 101', 'Programming Fundamentals', 3),",
  "       ('INT 102', 'Web Technology', 1);",
].join('\n');

const POOL = [
  "import * as mysql from 'mysql2/promise';",
  'export const pool = mysql.createPool({',
  "  host: 'localhost',",
  "  user: 'root',",
  "  password: 'your-password',",
  "  database: 'sampledb',",
  '});',
  'export default pool;',
].join('\n');

const TEST = [
  "import pool from '../db/pool.js';",
  'export async function findAll() {',
  "  const subjects = await pool.query('SELECT * FROM subjects');",
  '  return subjects;',
  '}',
  'const [subjects, tableSchema] = await findAll();',
  'await pool.end(); // a test script must close the pool, or it never exits',
  'console.log(subjects);',
  'console.log(tableSchema);',
].join('\n');

const CALLBACK = [
  'pool.query(',
  "  'SELECT * FROM students WHERE age > ?', [18],",
  '  (err, results, fields) => {',
  '    if (err) {',
  "      console.error('Query error:', err);",
  '      return;',
  '    }',
  "    console.log('Results:', results);",
  '  }',
  ');',
].join('\n');

const AWAIT = [
  'async function main() {',
  "  const [rows] = await pool.query('SELECT * FROM students WHERE age > ?', [18]);",
  '  console.log(rows);',
  '}',
].join('\n');

const REPO = [
  "import pool from '../db/pool.js';",
  '',
  'export async function findAll() {',
  "  const [subjects] = await pool.query('SELECT * FROM subjects');",
  '  return subjects;',
  '}',
  '',
  'export async function findById(id) {',
  "  const [subject] = await pool.query('SELECT * FROM subjects WHERE id = ?', [id]);",
  '  if (subject.length == 0) return null;',
  '  return subject;',
  '}',
  '',
  'export async function create(subject) {',
  '  const [result] = await pool.query(',
  "    'INSERT INTO subjects (subject_code, subject_title, credit) VALUES (?, ?, ?)',",
  '    [subject.code, subject.title, subject.credit]);',
  '  if (result.affectedRows === 0) return false;',
  '  return findById(result.insertId);',
  '}',
  '',
  'export async function update(subject) {',
  '  const [result] = await pool.query(',
  "    'UPDATE subjects SET subject_code = ?, subject_title = ?, credit = ? WHERE id = ?',",
  '    [subject.code, subject.title, subject.credit, subject.id]);',
  '  if (result.affectedRows === 0) return false;',
  '  return findById(subject.id);',
  '}',
  '',
  'export async function remove(id) {',
  "  const [result] = await pool.query('DELETE FROM subjects WHERE id = ?', [id]);",
  '  return result.affectedRows > 0;',
  '}',
].join('\n');

const BODY = [
  'function getBody(request) {',
  '  return new Promise((resolve, reject) => {',
  "    let body = '';",
  '    // collect chunks as they arrive, stream by stream',
  "    request.on('data', chunk => { body += chunk.toString(); });",
  '    // the full payload has arrived: parse the text into an object',
  "    request.on('end', () => resolve(body ? JSON.parse(body) : null));",
  "    request.on('error', err => reject(err));",
  '  });',
  '}',
  '',
  'async function writeResponse(response, status, message) {',
  "  response.writeHead(status, { 'Content-Type': 'application/json' });",
  '  response.end(JSON.stringify(message));',
  '}',
].join('\n');

const CREATE = [
  'async function createNewSubject(request, response) {',
  '  const subject = await getBody(request, response);',
  '  let message = null;',
  '  let status = 201;',
  '  if (subject) {',
  '    const newSubject = await service.createNewSubject(subject);',
  '    message = newSubject;',
  '    if (!newSubject) {',
  '      status = 409;',
  '      message = { error: `Duplicate subject for id ${subject.id}` };',
  '    }',
  '  } else {',
  "    message = { error: 'Bad request, body is empty' };",
  '    status = 400;',
  '  }',
  '  writeResponse(response, status, message);',
  '}',
].join('\n');

export default function INT161_Class4() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[4];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const crud = [
    ['GET /subjects', 'SELECT * FROM subjects', 'findAll()', '200'],
    ['GET /subjects/:id', 'SELECT ... WHERE id = ?', 'findById(id)', '200 or 404'],
    ['POST /subjects', 'INSERT INTO subjects ...', 'create(subject)', '201 or 409'],
    ['PUT /subjects/:id', 'UPDATE subjects SET ... WHERE id = ?', 'update(subject)', '200 or 404'],
    ['DELETE /subjects/:id', 'DELETE FROM subjects WHERE id = ?', 'remove(id)', '204 or 404'],
  ];

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 SETUP */}
      <section className="lesson" id="setup">
        {head(0)}
        <p>{t('Last class the data lived in an array in memory. Today it moves into a real database. The goal: do CRUD against MySQL from Node.', 'คลาสที่แล้วข้อมูลอยู่ใน array ในหน่วยความจำ วันนี้ย้ายไปอยู่ใน database จริง เป้าหมาย: ทำ CRUD กับ MySQL จาก Node')}</p>
        <ul>
          <li>{t('A back end works as the middleman. The front end sends a method, the back end turns it into SQL for the DBMS, then sends the result back as JSON.', 'back end ทำหน้าที่คนกลาง front end ส่ง method มา back end แปลงเป็น SQL ส่งให้ DBMS แล้วส่งผลกลับเป็น JSON')}</li>
          <li>{t('The key step is a connection. No connection, no SQL. Once you can connect, CRUD is the easy part.', 'ขั้นที่สำคัญคือ connection ถ้าไม่มี connection ก็ส่ง SQL ไม่ได้ เชื่อมต่อได้แล้ว CRUD ก็ง่าย')}</li>
          <li>{t('Optional: the WebStorm database tool lets you connect and run SQL inside the editor, so you do not switch to Workbench. Host localhost, port 3306, your user and password. Press Test Connection. Success means you are set.', 'ไม่บังคับ: เครื่องมือ database ใน WebStorm ให้เชื่อมต่อและรัน SQL ในตัว editor ได้ ไม่ต้องสลับไป Workbench host localhost, port 3306, user และ password กด Test Connection ถ้า success ก็พร้อม')}</li>
          <li>{t('Connect without a database name first, because you are about to create one.', 'เชื่อมต่อโดยยังไม่ระบุชื่อ database ก่อน เพราะกำลังจะสร้างใหม่')}</li>
        </ul>
        <CodeBlock title="Create the database and table" code={TABLE} />
        <ul>
          <li>{t('id is a surrogate key: an integer, primary key, AUTO_INCREMENT. The database counts it for you, so you never send an id on INSERT and it never repeats.', 'id เป็น surrogate key: จำนวนเต็ม primary key และ AUTO_INCREMENT database นับให้เอง จึงไม่ต้องส่ง id ตอน INSERT และไม่ซ้ำ')}</li>
          <li>{t('subject_code is NOT NULL and UNIQUE. A second INT 200 will be refused.', 'subject_code เป็น NOT NULL และ UNIQUE ถ้าใส่ INT 200 ซ้ำจะถูกปฏิเสธ')}</li>
          <li>{t('CHAR or VARCHAR? If every value has exactly 8 characters, CHAR(8) is the better fit. VARCHAR carries overhead for values of varying length.', 'CHAR หรือ VARCHAR ถ้าทุกค่ามี 8 ตัวอักษรพอดี CHAR(8) เหมาะกว่า VARCHAR มีภาระเพิ่มเพราะรองรับความยาวที่ต่างกัน')}</li>
          <li>{t('Copying SQL from a PowerPoint slide can bring in hidden line-break symbols. Find and replace them with nothing, then reformat the code.', 'ถ้า copy SQL จาก PowerPoint อาจติดสัญลักษณ์ขึ้นบรรทัดใหม่ที่มองไม่เห็น ให้ find and replace เป็นค่าว่าง แล้วจัดรูปแบบ code ใหม่')}</li>
        </ul>
        {note(TriangleAlert, t('Careful with WHERE', 'ระวัง WHERE'), 'UPDATE and DELETE without a WHERE change every row in the table. The lecturer has seen data lost this way. Always check the WHERE before you run it.', 'UPDATE และ DELETE ที่ไม่มี WHERE จะเปลี่ยนทุกแถวในตาราง อาจารย์เคยเห็นข้อมูลหายแบบนี้ เช็ค WHERE ก่อนรันเสมอ', ' warn')}
      </section>

      {/* 02 MYSQL2 */}
      <section className="lesson" id="mysql2">
        {head(1)}
        <p>{t('Node needs its own driver. The driver in WebStorm is only for the editor and does not count. Install mysql2 in the project. Use the terminal inside the IDE so you are already in the project folder.', 'Node ต้องมี driver ของตัวเอง driver ใน WebStorm ใช้กับ editor เท่านั้น ไม่เกี่ยวกัน ติดตั้ง mysql2 ในโปรเจกต์ ใช้ terminal ใน IDE จะอยู่ในโฟลเดอร์โปรเจกต์อยู่แล้ว')}</p>
        <Terminal title="project root">
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">npm install mysql2</span></span>
          <span className="ln t-out">added 12 packages, and audited 13 packages</span>
          <span className="ln t-comment"># a node_modules folder appears, and package.json lists the dependency</span>
        </Terminal>
        <ul>
          <li>{t('Use the driver that matches your database and its version. A wrong one may fail to connect. We use mysql2 for MySQL. PostgreSQL and MongoDB have their own drivers.', 'ใช้ driver ที่ตรงกับ database และเวอร์ชัน ถ้าผิดรุ่นอาจเชื่อมต่อไม่ได้ เราใช้ mysql2 กับ MySQL ส่วน PostgreSQL และ MongoDB มี driver ของตัวเอง')}</li>
          <li>{t('The driver is async and non-blocking, so it fits the event loop.', 'driver เป็น async และ non-blocking จึงเข้ากับ event loop')}</li>
        </ul>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>Connection</h4>
            <p>{t('A new connection per request. Hundreds of clients may overwhelm the database.', 'สร้าง connection ใหม่ทุก request ถ้า client เป็นร้อย database อาจรับไม่ไหว')}</p>
          </div>
          <div className="compare-card">
            <h4>Pool</h4>
            <p>{t('Make, say, 8 connections and let requests take turns. Do not close after use. If 8 are not enough, the pool makes more. Use a pool in production.', 'สร้างไว้เช่น 8 connection แล้วให้ request ผลัดกันใช้ ใช้เสร็จไม่ปิด ถ้า 8 ไม่พอ pool สร้างเพิ่มให้ ใช้ pool เมื่อขึ้น production')}</p>
          </div>
        </div>
        <PoolDiagram en={en} />
        <p>{t('Both give an object with the same query function. Put the pool in its own file so any file can import it.', 'ทั้งสองได้ object ที่มีฟังก์ชัน query เหมือนกัน ใส่ pool ไว้ในไฟล์ของมันเอง ไฟล์ไหนก็ import ไปใช้ได้')}</p>
        <CodeBlock title="db/pool.js" code={POOL} />
        <p>{t('A quick test file, to see what query returns before you wire anything.', 'ไฟล์ทดสอบสั้น ๆ เพื่อดูว่า query คืนอะไรก่อนต่อกับส่วนอื่น')}</p>
        <CodeBlock title="tests/test-db.js" code={TEST} />
        <ResultShape en={en} />
        <ul>
          <li>{t('SELECT gives rows as JavaScript objects already. You do not parse table rows yourself.', 'SELECT ได้แถวเป็น JavaScript object ให้เลย ไม่ต้องแปลงแถวของตารางเอง')}</li>
          <li>{t('Most of the time take only index 0 and drop the schema: const [rows] = await pool.query(...).', 'ส่วนใหญ่ใช้แค่ index 0 และทิ้ง schema: const [rows] = await pool.query(...)')}</li>
          <li>{t('The test script keeps blinking because the pool is still open. Close it with pool.end(). Inside the real app, leave it open for the life of the server.', 'สคริปต์ทดสอบรันค้างเพราะ pool ยังเปิดอยู่ ปิดด้วย pool.end() ในแอปจริงให้เปิดไว้ตลอดอายุของ server')}</li>
        </ul>
        <p><b>Callback:</b> {t('functions inside functions, so it runs longer.', 'ฟังก์ชันซ้อนฟังก์ชัน จึงยาวกว่า')}</p>
        <CodeBlock title="callback style" code={CALLBACK} />
        <p><b>Promise + await:</b> {t('shorter, and the one we use. A function that contains await must be async.', 'สั้นกว่า และเป็นแบบที่เราใช้ ฟังก์ชันที่มี await ต้องเป็น async')}</p>
        <CodeBlock title="async / await" code={AWAIT} />
      </section>

      {/* 03 PREPARED */}
      <section className="lesson" id="prepared">
        {head(2)}
        <p>{t('Your program does not choose the age. The front end sends it. So the value is not known when you write the SQL. A ? marks the empty spot.', 'โปรแกรมไม่ได้เลือกค่า age front end เป็นคนส่งมา ตอนเขียน SQL จึงยังไม่รู้ค่า เครื่องหมาย ? คือที่ว่าง')}</p>
        <ul>
          <li>{t('SQL with ? placeholders is a prepared statement: prepared first, values added later.', 'SQL ที่มี ? เป็น placeholder คือ prepared statement เตรียมไว้ก่อน ใส่ค่าทีหลัง')}</li>
          <li>{t('Values go in an array as the second argument. They fill the ? by position: the first value goes in the first ?, and so on. Four ? needs four values.', 'ค่าส่งเป็น array ใน argument ที่สอง ใส่แทน ? ตามตำแหน่ง ค่าแรกเข้า ? ตัวแรก และต่อไปเรื่อย ๆ ถ้ามี ? สี่ตัวต้องมีสี่ค่า')}</li>
          <li>{t('You can pass variables, such as the id from the request.', 'ส่งตัวแปรได้ เช่น id ที่มาจาก request')}</li>
        </ul>
        <InjectionDemo en={en} />
        {note(Lightbulb, t('Why it matters', 'ทำไมสำคัญ'), 'The slide lists "use prepared statements to prevent SQL injection" as a goal. Gluing user input into the SQL text lets that input change the command. A placeholder sends the value separately, so it stays a value. Never build SQL by joining strings with request data.', 'สไลด์ระบุเป้าหมายว่า "ใช้ prepared statement เพื่อป้องกัน SQL injection" การต่อข้อมูลจากผู้ใช้เข้าไปในข้อความ SQL ทำให้ข้อมูลนั้นเปลี่ยนคำสั่งได้ ส่วน placeholder ส่งค่าแยก ค่าจึงยังเป็นแค่ค่า ห้ามสร้าง SQL ด้วยการต่อ string กับข้อมูลจาก request', ' tip')}
      </section>

      {/* 04 REPOSITORY */}
      <section className="lesson" id="repository">
        {head(3)}
        <p>{t('Here layers pay off. Only the data access layer changes, from the array to the database. The service and the router above it stay as they are.', 'ตรงนี้ layer เห็นผล เปลี่ยนแค่ data access layer จาก array เป็น database ส่วน service และ router ด้านบนไม่ต้องแก้')}</p>
        <CodeBlock title="repositories/subject-repository.js" code={REPO} />
        <ul>
          <li>{t('findById still gets an array, even for one row. The code returns that array and no row means null. Take [0] if you want one object.', 'findById ยังได้ array แม้แถวเดียว code นี้ return array นั้น ถ้าไม่มีแถวคืนค่า null ถ้าอยากได้ object เดียวให้ใช้ [0]')}</li>
          <li>{t('create does not send an id. After inserting, it reads the new row back with insertId.', 'create ไม่ส่ง id หลัง insert จะอ่านแถวใหม่กลับมาด้วย insertId')}</li>
          <li>{t('update checks affectedRows. 0 means no row had that id.', 'update เช็ค affectedRows ถ้าเป็น 0 แปลว่าไม่มีแถวที่ id นั้น')}</li>
          <li>{t('The lecturer prefers an update that first looks the row up, returns false if it is missing, and then reads the row again to prove it changed.', 'อาจารย์ชอบให้ update ค้นแถวก่อน ถ้าไม่มี return false และอ่านแถวอีกครั้งเพื่อยืนยันว่าเปลี่ยนจริง')}</li>
        </ul>
        {note(TriangleAlert, t('The await ripple', 'ผลกระทบของ await'), 'Once a repository function is async, everything that calls it must await it. Forget one and you print a pending Promise, or the new row never shows up. Fix it one layer at a time: print in the repository, then the service, then the router, to find where it breaks.', 'เมื่อฟังก์ชันใน repository เป็น async ทุกที่ที่เรียกต้อง await ถ้าลืมจะได้ Promise ที่ค้างอยู่ หรือแถวใหม่ไม่โผล่ ให้แก้ทีละ layer: พิมพ์ผลที่ repository แล้ว service แล้ว router เพื่อหาว่าพังที่ไหน', ' warn')}
      </section>

      {/* 05 BODY */}
      <section className="lesson" id="body">
        {head(4)}
        <p>{t('A POST or PUT carries a JSON body. With only the http module, you collect the body in chunks and parse it yourself. Then you write the JSON answer with one helper.', 'POST หรือ PUT พก JSON body มา ถ้ามีแค่ http module ต้องเก็บ body เป็นชิ้น ๆ แล้ว parse เอง จากนั้นเขียนคำตอบ JSON ด้วย helper ตัวเดียว')}</p>
        <CodeBlock title="router.js: getBody and writeResponse" code={BODY} />
        <CodeBlock title="router.js: createNewSubject" code={CREATE} />
        <ul>
          <li>{t('Empty body: 400 Bad Request. Duplicate: 409 Conflict. Created: 201.', 'body ว่าง: 400 Bad Request ซ้ำ: 409 Conflict สร้างสำเร็จ: 201')}</li>
          <li>{t('Not found on update: 404.', 'ไม่เจอตอน update: 404')}</li>
          <li>{t('Duplicate subject_code is refused by the database itself with a duplicate entry error. We do not catch that error yet, so the program dies. Error handling is a later class.', 'subject_code ซ้ำจะถูก database ปฏิเสธเองด้วย duplicate entry error เรายังไม่ได้ดักข้อผิดพลาดนี้ โปรแกรมจึงตาย เรื่อง error handling อยู่คลาสถัดไป')}</li>
          <li>{t('Add the Content-Type header and print a bit while you debug, so an empty reply still tells you something.', 'ใส่ header Content-Type และพิมพ์ข้อความช่วย debug จะได้รู้ว่าเกิดอะไรขึ้นแม้ตอบกลับมาว่าง')}</li>
        </ul>
      </section>

      {/* 06 CRUD */}
      <section className="lesson" id="crud">
        {head(5)}
        <p>{t('Everything lines up: the endpoint decides the SQL, the repository runs it, and the status code reports the result.', 'ทุกอย่างเชื่อมกัน endpoint กำหนด SQL, repository รันมัน และ status code บอกผล')}</p>
        <div className="compare-grid" style={grid(250)}>
          {crud.map(([ep, sql, fn, st]) => (
            <div className="compare-card" key={ep}>
              <h4>{ep}</h4>
              <p><code>{sql}</code></p>
              <p><code>{fn}</code> {'->'} {st}</p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('Homework from the lecturer: write the PUT yourself. If create works, update only differs in the SQL and the id.', 'การบ้านจากอาจารย์: เขียน PUT เอง ถ้า create ใช้ได้แล้ว update ต่างแค่ SQL กับ id')}</li>
          <li>{t('Keep the project. The next classes extend the same one.', 'เก็บโปรเจกต์ไว้ คลาสถัดไปต่อยอดจากอันเดิม')}</li>
        </ul>
      </section>
    </main>
  );
}
