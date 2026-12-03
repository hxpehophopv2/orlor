import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import { RequestAnatomy, LayerWalk, MiddlewarePipe } from '../components/INT161Visuals';
import { ExpressSequence } from '../components/INT161Diagrams';
import { Lightbulb, TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

const RAW = [
  'function getBody(request) {',
  '  return new Promise((resolve, reject) => {',
  "    let body = '';",
  "    request.on('data', chunk => { body += chunk.toString(); });",
  "    request.on('end', () => resolve(body ? JSON.parse(body) : null));",
  "    request.on('error', reject);",
  '  });',
  '}',
].join('\n');

const EXPRESS = [
  "import express from 'express';",
  'const app = express();',
  'app.use(express.json()); // middleware',
  "app.put('/api/subjects/:id', (req, res) => {",
  '  const { filter, page, size } = req.query;',
  '  const id = req.params.id;',
  '  const subject = req.body;',
  '  subject.id = id;',
  '  res.json([subject, { filter, page, size }]);',
  '});',
  'app.listen(3000);',
].join('\n');

const RESPONSES = [
  "res.json(subject);                  // 200 by default",
  "res.status(201).json(subject);      // set the code, then send",
  "res.status(404).json({ message: 'Subject not found' });",
  "res.status(404);                    // sets the code only, nothing is sent yet",
].join('\n');

const ROUTER = [
  "import express from 'express';",
  "import * as service from '../services/subject-service.js';",
  'const router = express.Router();',
  '',
  "router.get('/', async (req, res, next) => {",
  '  const subjects = await service.getAllSubjects();',
  '  res.json(subjects);',
  '});',
  "router.get('/:id', async (req, res, next) => {",
  '  const { id } = req.params;',
  '  const [subject] = await service.getSubjectById(id);',
  "  if (!subject[0]) return res.status(404).json({ message: 'Subject not found' });",
  '  res.json(subject[0]);',
  '});',
  'export default router;',
].join('\n');

const APP = [
  "import express from 'express';",
  'const PORT = 3000;',
  'const app = express();',
  'app.use(express.json());',
  "app.use('/customers', customerRouter);",
  "app.use('/orders', orderRouter);",
  "app.use('/products', productRouter);",
  'app.listen(PORT, () => {',
  "  console.log('Running at http://localhost:' + PORT);",
  '});',
].join('\n');

const LOGGER = [
  'app.use((req, res, next) => {',
  '  console.log(req.method + " " + req.url);',
  '  next(); // pass it on, or the request hangs',
  '});',
].join('\n');

const PKG = [
  '{',
  '  "name": "basic-rest-express",',
  '  "version": "1.0.0",',
  '  "main": "src/app.js",',
  '  "type": "module"',
  '}',
].join('\n');

export default function INT161_Class5() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[5];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const swap = [
    ['Reading the body', 'Collect stream chunks by hand', 'express.json()'],
    ['Matching the URL', 'if / else on request.url', "app.put('/api/subjects/:id', ...)"],
    ['Reading query and path', 'new URL(...) and split', 'req.query and req.params'],
    ['Sending the answer', 'writeHead + JSON.stringify + end', 'res.status().json()'],
  ];
  const kinds = ['Application-level', 'Router-level', 'Error-handling', 'Built-in', 'Third-party'];

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 WHY */}
      <section className="lesson" id="why">
        {head(0)}
        <p>{t('Express is a small framework on top of the http module. It keeps the same job, and removes the hand-written parts.', 'Express เป็น framework ขนาดเล็กบน http module งานเหมือนเดิม แต่ตัดส่วนที่ต้องเขียนเองออก')}</p>
        <div className="compare-grid" style={grid(280)}>
          {swap.map(([what, raw, exp]) => (
            <div className="compare-card" key={what}>
              <h4>{what}</h4>
              <p><b>http:</b> {raw}</p>
              <p><b>Express:</b> <code>{exp}</code></p>
            </div>
          ))}
        </div>
        <CodeBlock title="Last class: reading the body by hand" code={RAW} />
        <CodeBlock title="app.js: the same job in Express" code={EXPRESS} />
        <ul>
          <li>{t('A framework is a tool with a frame. You write inside the frame, so you must learn how it works.', 'framework คือเครื่องมือที่มีกรอบ ต้องเขียนตามกรอบ จึงต้องเข้าใจว่ามันทำงานอย่างไร')}</li>
          <li>{t('Express is unopinionated. It does not force a database or a folder layout on you.', 'Express ไม่บังคับ database หรือโครงสร้าง folder')}</li>
          <li>{t('Its core is routing and middleware. The rest of the class builds on those two.', 'หัวใจคือ routing และ middleware ที่เหลือของคลาสต่อยอดจากสองอย่างนี้')}</li>
        </ul>
        {note(Lightbulb, 'Postman', 'A browser can only send GET from the address bar. Postman lets you pick PUT, POST or DELETE. Use it to test your API, because the front end is usually not finished yet.', 'browser พิมพ์ที่ address bar ส่งได้แค่ GET ส่วน Postman เลือก PUT, POST หรือ DELETE ได้ ใช้ทดสอบ API เพราะ front end มักยังไม่เสร็จ', ' tip')}
      </section>

      {/* 02 REQUEST */}
      <section className="lesson" id="request">
        {head(1)}
        <p>{t('A request carries data in three places. Express gives each one its own property.', 'request พกข้อมูลมาสามที่ Express แยกให้เป็น property ของใครของมัน')}</p>
        <RequestAnatomy en={en} />
      </section>

      {/* 03 RESPONSE */}
      <section className="lesson" id="response">
        {head(2)}
        <p>{t('res.json() sends a JavaScript value as JSON. res.status() picks the status code first.', 'res.json() ส่งค่า JavaScript เป็น JSON ส่วน res.status() เลือก status code ก่อน')}</p>
        <CodeBlock title="Sending a response" code={RESPONSES} />
        {note(TriangleAlert, t('Watch out', 'ระวัง'), 'res.status() alone does not send anything. It returns res so you can chain .json() or .send() onto it.', 'res.status() อย่างเดียวไม่ได้ส่งอะไร มันคืน res เพื่อให้ต่อ .json() หรือ .send() ได้', ' warn')}
      </section>

      {/* 04 LAYERS */}
      <section className="lesson" id="layers">
        {head(3)}
        <p>{t('The lecturer compared the backend to a hospital. The request is the patient. Pick a layer.', 'อาจารย์เปรียบ backend เป็นโรงพยาบาล request คือคนไข้ เลือก layer ดู')}</p>
        <LayerWalk en={en} />
        <ExpressSequence en={en} />
        <ul>
          <li>{t('Why three? So code is not repeated. A student service can call the subject service instead of rewriting it.', 'ทำไมสามชั้น เพื่อไม่ต้องเขียน code ซ้ำ student service เรียก subject service ได้เลย')}</li>
          <li>{t('Each layer talks only to the one below it. Easier to scale and to change.', 'แต่ละ layer คุยกับ layer ที่อยู่ถัดลงไปเท่านั้น ขยายและแก้ไขง่าย')}</li>
        </ul>
      </section>

      {/* 05 ROUTER */}
      <section className="lesson" id="router">
        {head(4)}
        <p>{t('A route is METHOD, PATH, HANDLER. Group the routes of one resource in a Router, then mount it under a prefix.', 'route คือ METHOD, PATH, HANDLER รวม route ของ resource หนึ่งไว้ใน Router แล้ว mount ใต้ prefix')}</p>
        <CodeBlock title="routes/subject-route.js" code={ROUTER} />
        <CodeBlock title="app.js: mounting routers" code={APP} />
        <p>{t('The handler reads the request and calls the service. It does not hold business logic.', 'handler อ่าน request แล้วเรียก service ไม่เก็บ business logic')}</p>
      </section>

      {/* 06 MIDDLEWARE */}
      <section className="lesson" id="middleware">
        {head(5)}
        <p>{t('Middleware is a function that sits between the request and the router. Order matters. Try the three setups.', 'middleware คือฟังก์ชันที่คั่นระหว่าง request กับ router ลำดับสำคัญ ลองสามแบบ')}</p>
        <MiddlewarePipe en={en} />
        <CodeBlock title="A logger middleware" code={LOGGER} />
        <ul>
          <li>{t('Call next() to continue. Send a response to stop the chain.', 'เรียก next() เพื่อไปต่อ หรือส่ง response เพื่อหยุดสาย')}</li>
          <li>{t('Typical jobs: parse JSON, check login, log, handle errors, allow CORS.', 'งานทั่วไป: แปลง JSON, ตรวจ login, log, จัดการ error, เปิด CORS')}</li>
        </ul>
        <div className="hero-chips">
          {kinds.map((k) => <span className="hero-chip" key={k}>{k}</span>)}
        </div>
      </section>

      {/* 07 TEMPLATE */}
      <section className="lesson" id="template">
        {head(6)}
        <p>{t('The course writes ESM. Set it up once, then save the project as a template.', 'คอร์สนี้เขียน ESM ตั้งค่าครั้งเดียวแล้วเซฟโปรเจกต์เป็น template')}</p>
        <CodeBlock title="package.json" code={PKG} />
        <ol>
          <li>{t('Create the project and run npm install express.', 'สร้างโปรเจกต์แล้วรัน npm install express')}</li>
          <li>{t('Add "type": "module" to package.json.', 'เพิ่ม "type": "module" ใน package.json')}</li>
          <li>{t('Create src with configs, repositories, services and routes.', 'สร้าง src ที่มี configs, repositories, services และ routes')}</li>
          <li>{t('Write app.js, a router, a service and a repository.', 'เขียน app.js, router, service และ repository')}</li>
          <li>{t('In WebStorm: Tools, Save project as template, name it Express-ESM.', 'ใน WebStorm: Tools, Save project as template ตั้งชื่อ Express-ESM')}</li>
        </ol>
      </section>
    </main>
  );
}
