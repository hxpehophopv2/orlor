import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { EventQueue, UrlParser } from '../components/INT161Visuals';
import { EventLoopDiagram } from '../components/INT161Diagrams';
import { Lightbulb, TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

const SERVER = [
  "import * as http from 'node:http';",
  'const listener = function (request, response) {',
  '  const { url, method } = request;',
  "  response.writeHead(200, { 'Content-Type': 'text/plain' });",
  '  response.end(`You made a ${method} request to ${url}`);',
  '};',
  'const server = http.createServer(listener);',
  'server.listen(3000, () => {',
  "  console.log('Server running at http://127.0.0.1:3000/');",
  '});',
  "server.on((req, res) => {",
  "  console.log('Request received:', req.method, req.url);",
  '});',
].join('\n');

const PARAMS = [
  "const urlObj = new URL(request.url, `http://${request.headers.host}`);",
  'const params = urlObj.searchParams;',
  "const name = params.get('name');",
  "const subjects = params.getAll('fav_subj');",
  'response.write(`Name = ${name} Favorite Subjects: ${subjects}\\n`);',
].join('\n');

const PATH = [
  "const urlObj = new URL(request.url, `http://${request.headers.host}`);",
  "const pathSegments = urlObj.pathname.split('/').filter(Boolean);",
  "// /users/123  ->  ['', 'users', '123']  ->  filter(Boolean)  ->  ['users', '123']",
].join('\n');

const ANSWER = [
  "import * as http from 'node:http';",
  'const listener = (request, response) => {',
  "  const url = new URL(request.url, `http://${request.headers.host}`);",
  "  const [route, pathNumber] = url.pathname.split('/').filter(Boolean);",
  "  if (route !== 'multiplication-table') {",
  '    response.writeHead(400);',
  '    return response.end();',
  '  }',
  "  const n = Number(pathNumber ?? url.searchParams.get('number'));",
  "  let table = '';",
  '  for (let i = 1; i <= 12; i++) table += `${n} x ${i} = ${n * i}\\n`;',
  "  response.writeHead(200, { 'Content-Type': 'text/plain' });",
  '  response.end(table);',
  '};',
  'http.createServer(listener).listen(3000);',
].join('\n');

export default function INT161_Class2() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[2];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const classes = [
    ['http.Server', 'The server itself.', 'listen(port, callback) starts it. close() stops new connections. The request event fires for every request.', 'listen(port, callback) เริ่มทำงาน close() หยุดรับการเชื่อมต่อใหม่ event request เกิดทุกครั้งที่มี request'],
    ['http.IncomingMessage', 'The request.', 'Node builds it for you. Read request.method, request.url and request.headers.', 'Node สร้างให้ อ่าน request.method, request.url และ request.headers'],
    ['http.ServerResponse', 'The response.', 'Node builds it too. writeHead() sets the status and headers, write() adds body, end() finishes and sends.', 'Node สร้างให้เหมือนกัน writeHead() ตั้ง status และ header, write() เพิ่ม body, end() จบและส่ง'],
    ['http.ClientRequest', 'A request you send.', 'Used when your back end calls another server, such as a courier API. Then you are the client.', 'ใช้เมื่อ back end ของเราเรียก server อื่น เช่น API ขนส่ง ตอนนั้นเราเป็น client'],
  ];
  const methods = [
    ['GET', 'Read data', '/subjects, /students'],
    ['POST', 'Create a new resource', '/subjects (with data)'],
    ['PUT', 'Update existing data', '/subjects/{id} (with data)'],
    ['DELETE', 'Remove a resource', '/subjects/{id}'],
  ];

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 EVENT LOOP */}
      <section className="lesson" id="event-loop">
        {head(0)}
        <p>{t('Goal of the class: create an HTTP server, handle the request and response objects, and read the request parameters and path.', 'เป้าหมายคลาสนี้: สร้าง HTTP server จัดการ request กับ response object และอ่าน request parameter กับ path')}</p>
        <ul>
          <li>{t('The input of your program is an HTTP request. The output is an HTTP response. Node turns both into objects so you do not parse text by hand.', 'input ของโปรแกรมคือ HTTP request และ output คือ HTTP response Node แปลงทั้งคู่เป็น object ให้ เราไม่ต้อง parse ข้อความเอง')}</li>
        </ul>
        <EventLoopDiagram en={en} />
        <EventQueue en={en} />
      </section>

      {/* 02 MODULES */}
      <section className="lesson" id="modules">
        {head(1)}
        <p>{t('The lecturer compared built-in modules to a condo that comes with built-in furniture. They arrive with Node, and you cannot remove them.', 'อาจารย์เปรียบ built-in module เหมือนคอนโดที่มีเฟอร์นิเจอร์ built-in มากับ Node และเอาออกไม่ได้')}</p>
        <ul>
          <li>{t('Built-in is not the same as ready to use. You still import a module before you use it.', 'built-in ไม่ได้แปลว่าใช้ได้เลย ยังต้อง import ก่อนใช้')}</li>
          <li>{t('Modules that are not built in are installed with npm.', 'module ที่ไม่ได้ built-in ติดตั้งด้วย npm')}</li>
          <li>{t('Common ones: fs for files, http for servers, path, os, events, util, stream, crypto, url, querystring.', 'ที่ใช้บ่อย: fs สำหรับไฟล์, http สำหรับ server, path, os, events, util, stream, crypto, url, querystring')}</li>
          <li>{t('This class focuses on http, because it is the HTTP server that talks to the front end.', 'คลาสนี้เน้น http เพราะเป็น HTTP server ที่คุยกับ front end')}</li>
        </ul>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4>ESM (use this)</h4>
            <p><code>import * as http from 'node:http'</code></p>
            <p>{t('The official standard. Parsed up front, loads modules at the same time, and allows tree shaking.', 'มาตรฐานทางการ ถูกอ่านล่วงหน้า โหลด module พร้อมกัน และทำ tree shaking ได้')}</p>
          </div>
          <div className="compare-card">
            <h4>CommonJS (legacy)</h4>
            <p><code>const http = require('node:http')</code></p>
            <p>{t('Older style. Loads one file after another. Many web examples still use it.', 'แบบเก่า โหลดทีละไฟล์ ตัวอย่างบนเว็บจำนวนมากยังใช้อยู่')}</p>
          </div>
        </div>
        {note(Lightbulb, t('Why ESM here', 'ทำไมใช้ ESM'), 'The lecturer asked several AI tools which to use. Every one said ESM for a new project. Put imports at the top of the file. Examples you find online may use require, so convert them.', 'อาจารย์ถาม AI หลายตัวว่าควรใช้อะไร ทุกตัวตอบว่า ESM สำหรับโปรเจกต์ใหม่ ให้เขียน import ไว้บนสุดของไฟล์ ตัวอย่างบนเว็บอาจใช้ require ต้องแปลงเอง', ' tip')}
      </section>

      {/* 03 HTTP MODULE */}
      <section className="lesson" id="http-module">
        {head(2)}
        <p>{t('The module has four main classes. Two of them Node creates for you on every request.', 'module นี้มีสี่ class หลัก สองตัวในนั้น Node สร้างให้ทุกครั้งที่มี request')}</p>
        <div className="compare-grid" style={grid(250)}>
          {classes.map(([name, what, a, b]) => (
            <div className="compare-card" key={name}>
              <h4>{name}</h4>
              <p><b>{what}</b></p>
              <p>{t(a, b)}</p>
            </div>
          ))}
        </div>
        <CodeBlock title="http-server.js" code={SERVER} />
        <ul>
          <li>{t('The handler gets two arguments, and the order is fixed: request first, response second. The names are yours. Swap the names and the code breaks.', 'handler รับสอง argument ลำดับตายตัว: request ก่อน response ทีหลัง ชื่อตั้งเองได้ ถ้าสลับชื่อ code จะพัง')}</li>
          <li>{t('createServer only describes what to do. Nothing happens until listen. The default port in Node examples is 3000.', 'createServer แค่บอกว่าจะทำอะไร ยังไม่ทำงานจนกว่าจะ listen port เริ่มต้นในตัวอย่าง Node คือ 3000')}</li>
          <li>{t('The listen callback is how you know it started. Without it the server is silent.', 'callback ของ listen คือวิธีรู้ว่า server เริ่มแล้ว ถ้าไม่มี server จะเงียบ')}</li>
          <li>{t('end() finishes the response and sends it. write() can be called many times first.', 'end() จบและส่ง response ส่วน write() เรียกได้หลายครั้งก่อนหน้านั้น')}</li>
          <li>{t('With Content-Type text/plain a browser prints your HTML as text instead of rendering it.', 'ถ้า Content-Type เป็น text/plain browser จะพิมพ์ HTML เป็นข้อความ ไม่ render')}</li>
        </ul>
        <Terminal title="two terminals">
          <span className="ln t-comment"># terminal 1</span>
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">node http-server.js</span></span>
          <span className="ln t-out">Server running at http://127.0.0.1:3000/</span>
          <span className="ln t-comment"># terminal 2: -i shows the response headers</span>
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">curl -i http://localhost:3000/user</span></span>
          <span className="ln t-out">HTTP/1.1 200 OK</span>
          <span className="ln t-out">Content-Type: text/plain</span>
          <span className="ln t-out"> </span>
          <span className="ln t-out">You made a GET request to /user</span>
        </Terminal>
        {note(TriangleAlert, t('Port trap', 'กับดัก port'), 'Two servers cannot share a port. If node is still running and you start bun on the same port, bun starts without an error and still receives nothing. Requests keep going to the old node process, so you debug code that never runs. Stop the old one first.', 'สอง server ใช้ port เดียวกันไม่ได้ ถ้า node ยังรันอยู่แล้วเปิด bun ที่ port เดียวกัน bun จะรันโดยไม่ error แต่ไม่ได้รับอะไรเลย request ยังไปที่ node ตัวเก่า ทำให้เรา debug code ที่ไม่ได้รันอยู่ ต้องปิดตัวเก่าก่อน', ' warn')}
      </section>

      {/* 04 METHODS */}
      <section className="lesson" id="methods">
        {head(3)}
        <p>{t('Every request carries a method and a URL. Read them with request.method and request.url.', 'ทุก request มี method และ URL อ่านได้ด้วย request.method และ request.url')}</p>
        <div className="compare-grid" style={grid(220)}>
          {methods.map(([m, what, ex]) => (
            <div className="compare-card" key={m}>
              <h4>{m}</h4>
              <p>{what}</p>
              <p><code>{ex}</code></p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('A browser address bar only sends GET. To test POST or PUT, use curl or Postman.', 'address bar ของ browser ส่งได้แค่ GET ถ้าจะทดสอบ POST หรือ PUT ใช้ curl หรือ Postman')}</li>
          <li>{t('The method matters later. In a REST API, reading data must use GET and creating must use POST. It shapes how you design endpoints.', 'method สำคัญในภายหลัง ใน REST API การอ่านต้องใช้ GET และการสร้างต้องใช้ POST มีผลต่อการออกแบบ endpoint')}</li>
        </ul>
        <Terminal title="curl with a method">
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">curl -i -X PUT http://localhost:3000/user/5 -d '{'{'}"name": "John Doe", "role": "Admin"{'}'}'</span></span>
          <span className="ln t-out">You made a PUT request to /user/5</span>
        </Terminal>
      </section>

      {/* 05 URL */}
      <section className="lesson" id="url">
        {head(4)}
        <p>{t('Data arrives in the URL in two ways. Pull a URL apart and see the pieces.', 'ข้อมูลเข้ามาใน URL สองแบบ ลองแยก URL ดูทีละชิ้น')}</p>
        <UrlParser en={en} />
        <p>{t('Query string: the part after ?, written name=value and joined with &. A Google search does this: the q parameter holds what you typed. The same name can appear twice, like checkboxes. Use getAll for that, and you get an array.', 'Query string: ส่วนหลัง ? เขียนเป็น name=value คั่นด้วย & เหมือนการค้นหาใน Google ที่ q เก็บคำที่พิมพ์ ชื่อเดียวกันซ้ำได้ เช่น checkbox ให้ใช้ getAll แล้วจะได้ array')}</p>
        <CodeBlock title="Reading the query string" code={PARAMS} />
        <p>{t('Path: split the pathname on the slash. The leading slash makes an empty first piece, so filter it out.', 'Path: split pathname ด้วย / เครื่องหมายแรกทำให้ได้ชิ้นว่าง จึงต้อง filter ทิ้ง')}</p>
        <CodeBlock title="Reading the path" code={PATH} />
        <ul>
          <li>{t('Names must match exactly. A misspelled name is simply a different name, and you get null.', 'ชื่อต้องตรงเป๊ะ ชื่อที่สะกดผิดคือคนละชื่อ และจะได้ null')}</li>
          <li>{t('Front end and back end teams should agree on names before they start.', 'ทีม front end กับ back end ควรตกลงชื่อกันก่อนเริ่มงาน')}</li>
          <li>{t('Frameworks do this for you later. Learn it by hand once so you know what they are doing.', 'framework ทำให้ภายหลัง เรียนแบบเขียนเองสักครั้งจะได้รู้ว่ามันทำอะไรอยู่')}</li>
        </ul>
      </section>

      {/* 06 EXERCISE */}
      <section className="lesson" id="exercise">
        {head(5)}
        <p>{t('The lecturer\'s task: return a multiplication table. Output can be plain text. Looks do not matter.', 'โจทย์ของอาจารย์: ตอบเป็นตารางสูตรคูณ output เป็นข้อความธรรมดาได้ หน้าตาไม่สำคัญ')}</p>
        <ul>
          <li>{t('Accept the number two ways: /multiplication-table?number=7 or /multiplication-table/7.', 'รับตัวเลขได้สองแบบ: /multiplication-table?number=7 หรือ /multiplication-table/7')}</li>
          <li>{t('If both are sent, the path wins.', 'ถ้าส่งมาทั้งสองแบบ ให้เอาแบบ path')}</li>
          <li>{t('If the path is not /multiplication-table, answer status 400 and ignore the body.', 'ถ้า path ไม่ใช่ /multiplication-table ให้ตอบ status 400 และไม่ต้องมี body')}</li>
          <li>{t('Every input is a string. Convert it before you multiply.', 'ทุก input เป็น string ต้องแปลงก่อนคูณ')}</li>
        </ul>
        {note(Lightbulb, t('How to practice', 'วิธีฝึก'), 'Add the extra rules even though the demo only returns 200. Practice is the pool, the exam is the sea. Type it yourself, do not paste. If you get stuck, ask an AI what an error means, not to write the whole program. Only check what the spec says, such as the two input styles. Do not over-build.', 'ใส่กฎเพิ่มแม้ตัวอย่างจะตอบแค่ 200 ฝึกคือสระว่ายน้ำ สอบคือทะเล พิมพ์เองอย่า paste ถ้าติดให้ถาม AI ว่า error แปลว่าอะไร อย่าให้เขียนทั้งโปรแกรม ตรวจแค่สิ่งที่ spec บอก เช่น input สองแบบ อย่าทำเกิน', ' tip')}
        <p>{t('One working answer, to compare after you have tried it.', 'คำตอบหนึ่งแบบที่ใช้ได้ ไว้เทียบหลังจากลองทำเองแล้ว')}</p>
        <CodeBlock title="multiplication-table.js (one possible answer)" code={ANSWER} />
      </section>
    </main>
  );
}
