import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { ErrorReader } from '../components/INT161Visuals';
import { Lightbulb, TriangleAlert, ClipboardCheck } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

const REPO = [
  "import db from '../configs/db-config.js';",
  '',
  "const TABLE_NAME = 'country';",
  "const ENTITY_NAME = 'Country';",
  'const FIND_ALL_SQL = `SELECT * FROM ${TABLE_NAME}`;',
  'const FIND_ONE_SQL = `SELECT * FROM ${TABLE_NAME} WHERE country_id = ?`;',
  'const CREATE_SQL = `INSERT INTO ${TABLE_NAME} SET ?`;',
  'const UPDATE_SQL = `UPDATE ${TABLE_NAME} SET ? WHERE country_id = ?`;',
  'const REMOVE_SQL = `DELETE FROM ${TABLE_NAME} WHERE country_id = ?`;',
  '',
  'export async function findAll() {',
  '  const [rows] = await db.query(FIND_ALL_SQL);',
  '  return rows;',
  '}',
  '',
  'export async function findOne(id) {',
  '  const [rows] = await db.query(FIND_ONE_SQL, [id]);',
  '  if (rows.length === 0) throw new Error(`${ENTITY_NAME} with id ${id} was not found`);',
  '  return rows[0];',
  '}',
].join('\n');

const TEST = [
  "import * as repo from '../repositories/country-repository.js';",
  '',
  'console.log(await repo.findAll());',
  'console.log(await repo.findOne(94));',
  "// console.log(await repo.create({ country: 'Thailand' })); // no id: the database makes it",
].join('\n');

const APP = [
  "import express from 'express';",
  "import countryRouter from './routes/country-route.js';",
  '',
  'const app = express();',
  'app.use(express.json()); // before the router, or req.body is undefined',
  "app.use('/countries', countryRouter);",
  'app.listen(3000);',
].join('\n');

export default function INT161_Class6() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[6];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const steps = [
    ['Repository', 'Copy the example repository, rename it country-repository, change the table and entity name.', 'copy example repository เปลี่ยนชื่อเป็น country-repository แล้วเปลี่ยนชื่อ table และ entity'],
    ['Service', 'Copy the example service, rename it, and point it at the country repository.', 'copy example service เปลี่ยนชื่อ และให้ชี้ไปที่ country repository'],
    ['Route', 'Copy the example route, rename it, and point it at the country service.', 'copy example route เปลี่ยนชื่อ และให้ชี้ไปที่ country service'],
    ['App', 'Register the router under its path in app.js.', 'ลงทะเบียน router ใต้ path ของมันใน app.js'],
  ];
  const checks = [
    ['GET /countries', '200 with an array'],
    ['GET /countries/:id', '200 with one object'],
    ['POST /countries', '201 with the new row'],
    ['PUT /countries/:id', '200 with the changed row'],
    ['DELETE /countries/:id', '204 with no body'],
  ];

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 TEMPLATE */}
      <section className="lesson" id="template">
        {head(0)}
        <p>{t('The lecturer planned to teach exceptions today, but spent the class on this: a project template, then a new resource built from it. Errors came up along the way, and the full topic moves to the next class.', 'อาจารย์ตั้งใจสอนเรื่อง exception วันนี้ แต่ใช้เวลาทั้งคลาสกับเรื่องนี้: project template แล้วสร้าง resource ใหม่จากมัน error โผล่ระหว่างทาง ส่วนเนื้อหาเต็มย้ายไปคลาสถัดไป')}</p>
        <ul>
          <li>{t('The template already has the folders: configs (the database settings), repositories, services and routes, each with an example file, plus app.js.', 'template มีโฟลเดอร์ครบ: configs (การตั้งค่า database), repositories, services และ routes ทุกอันมีไฟล์ตัวอย่าง รวมถึง app.js')}</li>
          <li>{t('The example repository keeps its SQL in constants, one per operation, and uses a variable for the table name. To reuse it you change the table name and the entity name. That is the idea.', 'example repository เก็บ SQL ไว้ใน constant หนึ่งอันต่อหนึ่งการทำงาน และใช้ตัวแปรสำหรับชื่อ table เวลาใช้ซ้ำแค่เปลี่ยนชื่อ table กับ entity นั่นคือแนวคิด')}</li>
          <li>{t('Do not edit the template project itself. Save it, then work in projects made from it.', 'อย่าแก้ตัวโปรเจกต์ template เอง ให้บันทึกไว้ แล้วทำงานในโปรเจกต์ที่สร้างจากมัน')}</li>
        </ul>
        <ol>
          <li>{t('Unzip the template and check the folder is not nested twice.', 'แตก zip ของ template และเช็คว่าโฟลเดอร์ไม่ซ้อนกันสองชั้น')}</li>
          <li>{t('Put the folder where your IDE keeps projects, then open it. Choose not to trust or modify anything you do not need.', 'วางโฟลเดอร์ในที่ที่ IDE เก็บโปรเจกต์ แล้วเปิดขึ้นมา')}</li>
          <li>{t('Run npm install in the project. The node_modules folder is rebuilt, so it should never be copied around.', 'รัน npm install ในโปรเจกต์ โฟลเดอร์ node_modules สร้างใหม่ได้ จึงไม่ควร copy ไปมา')}</li>
          <li>{t('WebStorm: Tools, Save Project as Template, give it a name.', 'WebStorm: Tools, Save Project as Template ตั้งชื่อ')}</li>
          <li>{t('From then on, New Project lists your template. Pick it, name the project, and the folders and code are copied in for you.', 'หลังจากนั้น New Project จะมี template ของคุณให้เลือก เลือก ตั้งชื่อโปรเจกต์ แล้วโฟลเดอร์และ code จะถูก copy ให้')}</li>
        </ol>
        <Terminal title="after creating a project from the template">
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">npm install</span></span>
          <span className="ln t-comment"># then set the database name in configs/db-config.js</span>
        </Terminal>
        {note(Lightbulb, t('Using AI', 'ใช้ AI'), 'Not sure how to save a template in VS Code? Ask an AI how. Use it to build your knowledge, not to do the work for you. Companies do not always pay for tokens for everyone, so you need to be able to work without it.', 'ไม่แน่ใจว่า VS Code บันทึก template อย่างไร ถาม AI ได้ ใช้สร้างความรู้ ไม่ใช่ให้ทำงานแทน บริษัทไม่ได้จ่ายค่า token ให้ทุกคนเสมอ จึงต้องทำงานได้เองโดยไม่พึ่งมัน', ' tip')}
      </section>

      {/* 02 LAYERS */}
      <section className="lesson" id="layers">
        {head(1)}
        <p>{t('The demo database was Sakila and the new resource was country. Same recipe for any table.', 'database ที่ใช้สาธิตคือ Sakila และ resource ใหม่คือ country สูตรเดียวกันใช้ได้กับทุก table')}</p>
        <div className="compare-grid" style={grid(250)}>
          {steps.map(([name, a, b], i) => (
            <div className="compare-card" key={name}>
              <h4>{i + 1}. {name}</h4>
              <p>{t(a, b)}</p>
            </div>
          ))}
        </div>
        <CodeBlock title="repositories/country-repository.js" code={REPO} />
        <ul>
          <li>{t('SET ? takes a whole object. The field names of the object must match the column names. mysql2 builds the SET list for you.', 'SET ? รับ object ทั้งก้อน ชื่อ field ของ object ต้องตรงกับชื่อคอลัมน์ mysql2 สร้างรายการ SET ให้')}</li>
          <li>{t('The table has an auto-increment key and a last_update timestamp that fills itself. Send only the country name.', 'table มี key แบบ auto-increment และ last_update ที่ใส่เวลาให้เอง ส่งแค่ชื่อประเทศ')}</li>
          <li>{t('After an insert, the repository reads the new row back by its insert id. That is why create returns the full row, not the raw database answer.', 'หลัง insert repository อ่านแถวใหม่กลับมาด้วย insert id จึงตอบเป็นแถวเต็ม ไม่ใช่คำตอบดิบของ database')}</li>
          <li>{t('Rename carefully. If a name appears many times, use find and replace (a refactor) instead of editing one by one. Names in the template, such as id, may not match your table.', 'เปลี่ยนชื่อให้ระวัง ถ้าชื่อซ้ำหลายที่ ใช้ find and replace (refactor) แทนการแก้ทีละตัว ชื่ออย่าง id ใน template อาจไม่ตรงกับ table ของคุณ')}</li>
        </ul>
        <CodeBlock title="app.js" code={APP} />
      </section>

      {/* 03 TESTING */}
      <section className="lesson" id="testing">
        {head(2)}
        <p>{t('Test each layer before you stack the next one. When you write all three and test once, you cannot tell which layer failed.', 'ทดสอบทีละ layer ก่อนต่อ layer ถัดไป ถ้าเขียนทั้งสามแล้วทดสอบครั้งเดียว จะบอกไม่ได้ว่า layer ไหนพัง')}</p>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>1. Repository</h4>
            <p>{t('Import it into a small test file and call each function. Print the result.', 'import เข้าไฟล์ทดสอบเล็ก ๆ แล้วเรียกแต่ละฟังก์ชัน พิมพ์ผล')}</p>
          </div>
          <div className="compare-card">
            <h4>2. Service</h4>
            <p>{t('Same test file, but call the service. It should give the same results.', 'ไฟล์ทดสอบเดิม แต่เรียก service ผลควรเหมือนกัน')}</p>
          </div>
          <div className="compare-card">
            <h4>3. Route</h4>
            <p>{t('Cannot be called from a script, because it needs a real HTTP request. Run the app and use Postman.', 'เรียกจาก script ไม่ได้ เพราะต้องใช้ HTTP request จริง รันแอปแล้วใช้ Postman')}</p>
          </div>
        </div>
        <CodeBlock title="tests/test-country-repository.js" code={TEST} />
        <ul>
          <li>{t('Update and delete: test with an id you created yourself. Do not touch rows other people might use.', 'update และ delete: ทดสอบกับ id ที่สร้างเอง อย่าแตะแถวที่คนอื่นอาจใช้')}</li>
          <li>{t('Always check the result of a change in the database too, not only the answer your code printed.', 'เช็คผลของการเปลี่ยนแปลงใน database ด้วย ไม่ใช่ดูแค่คำตอบที่ code พิมพ์')}</li>
        </ul>
        <p>{t('The route layer is the controller. It reads the request and answers with the standard codes.', 'route layer คือ controller อ่าน request และตอบด้วย status code มาตรฐาน')}</p>
        <div className="compare-grid" style={grid(220)}>
          {checks.map(([ep, res]) => (
            <div className="compare-card" key={ep}>
              <h4>{ep}</h4>
              <p>{res}</p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('The body is already an object after express.json(). Pass req.body straight on if you trust it. We do not validate yet, so we assume the front end sends it right.', 'หลัง express.json() body เป็น object แล้ว ส่ง req.body ต่อได้เลยถ้าเชื่อใจ เรายังไม่ validate จึงสมมติว่า front end ส่งมาถูก')}</li>
          <li>{t('Delete answers 204 and sends nothing. To prove it worked, fetch the same id again and expect not found.', 'delete ตอบ 204 และไม่ส่งอะไร ถ้าอยากพิสูจน์ว่าลบได้ ให้ดึง id เดิมอีกครั้งและคาดว่าจะไม่เจอ')}</li>
        </ul>
      </section>

      {/* 04 ERRORS */}
      <section className="lesson" id="errors">
        {head(3)}
        <p>{t('Your first real error appeared in class. The template said id, but the table calls its key country_id. The lecturer\'s rule: read the error message. It is the only reliable clue. Do not compare your code to the original and guess.', 'error จริงครั้งแรกโผล่ในคลาส template ใช้ id แต่ table เรียก key ว่า country_id กฎของอาจารย์: อ่าน error message เพราะเป็นเบาะแสเดียวที่เชื่อถือได้ อย่าเทียบ code กับต้นฉบับแล้วเดา')}</p>
        <ErrorReader en={en} />
        <ul>
          <li>{t('In the IDE the file in the stack trace is a link. Click it to jump to the line.', 'ใน IDE ไฟล์ใน stack trace เป็นลิงก์ คลิกเพื่อไปที่บรรทัดนั้น')}</li>
          <li>{t('Not found is an error too. Deleting id 110 twice: the second call finds nothing, so findOne throws. Left unhandled, Node exits with code 1 and the server dies. In production that means the app is down.', 'ไม่เจอข้อมูลก็เป็น error การลบ id 110 สองครั้ง ครั้งที่สองไม่เจออะไร findOne จึง throw ถ้าไม่จัดการ Node จะจบด้วย code 1 และ server ตาย ใน production แปลว่าแอปล่ม')}</li>
        </ul>
        {note(TriangleAlert, t('Next class', 'คลาสถัดไป'), 'Handling these errors so the server survives and answers with a proper status code is the topic of the next class.', 'การจัดการ error เหล่านี้ให้ server ไม่ตายและตอบด้วย status code ที่เหมาะสม เป็นหัวข้อของคลาสถัดไป', ' warn')}
      </section>

      {/* 05 LAB */}
      <section className="lesson" id="lab">
        {head(4)}
        <p>{t('The class task: build CRUD for the actor resource in Sakila. It has four columns. You manage two: first_name and last_name. The id is automatic, and last_update fills itself.', 'งานในคลาส: ทำ CRUD ของ resource actor ใน Sakila มีสี่คอลัมน์ ต้องจัดการสองอัน คือ first_name กับ last_name ส่วน id เป็นอัตโนมัติ และ last_update ใส่เองให้')}</p>
        <ul>
          <li>{t('Three layers: repository, service, route. Five endpoints: get all, get by id, create, update, remove.', 'สาม layer: repository, service, route ห้า endpoint: get all, get by id, create, update, remove')}</li>
          <li>{t('Hand in a zip of the project and a PDF of screenshots. One screenshot per endpoint, showing the URL and the data. For get all, one screen is enough. Add a short explanation of what you did.', 'ส่ง zip ของโปรเจกต์และ PDF ของภาพหน้าจอ หนึ่งภาพต่อ endpoint ให้เห็น URL และข้อมูล get all ภาพเดียวพอ เพิ่มคำอธิบายสั้น ๆ ว่าทำอะไร')}</li>
          <li>{t('Delete node_modules before you zip. It is huge and the reader reinstalls it anyway. Points are deducted if you forget.', 'ลบ node_modules ก่อน zip มันใหญ่มากและผู้ตรวจต้องติดตั้งใหม่อยู่แล้ว ถ้าลืมจะถูกหักคะแนน')}</li>
          <li>{t('Prove the delete: show the 204, then get the same id and show it is gone.', 'พิสูจน์การลบ: แสดง 204 แล้วดึง id เดิมและแสดงว่าไม่มีแล้ว')}</li>
          <li>{t('Talk to friends and ask for help like colleagues do. Do not copy their code.', 'คุยและถามเพื่อนได้เหมือนเพื่อนร่วมงาน แต่ห้าม copy code')}</li>
          <li>{t('Finished early? Try the city resource. It is harder because it has a relationship.', 'เสร็จเร็ว ลอง resource city ยากกว่าเพราะมี relationship')}</li>
        </ul>
        {note(ClipboardCheck, t('Also mentioned', 'ที่อาจารย์พูดถึงด้วย'), 'Projects built with Express can also be run with Bun, which the lecturer says is faster. Try it if you like.', 'โปรเจกต์ที่ใช้ Express รันด้วย Bun ได้ด้วย อาจารย์บอกว่าเร็วกว่า ลองดูได้', '')}
      </section>
    </main>
  );
}
