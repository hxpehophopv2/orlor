import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { HttpRoundTrip, StatusPicker } from '../components/INT161Visuals';
import { MpaSpaDiagram } from '../components/INT161Diagrams';
import { Lightbulb, TriangleAlert, FileText } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

const JSON_EX = [
  '{',
  '  "name": "John Doe",',
  '  "age": 21,',
  '  "subjects": ["INT161", "INT134"]',
  '}',
].join('\n');

const HELLO = [
  "const http = require('node:http');",
  'const listener = function (request, response) {',
  "  response.writeHead(200, { 'Content-Type': 'text/html' });",
  "  response.end('<h2>Hello World</h2>');",
  '};',
  'const server = http.createServer(listener);',
  'server.listen(3000);',
  "console.log('Server running at http://127.0.0.1:3000/');",
].join('\n');

const ROUTES = [
  "const http = require('node:http');",
  'const listener = function (request, response) {',
  "  if (request.url === '/user') {",
  "    response.writeHead(200, { 'Content-Type': 'application/json' });",
  "    response.end(JSON.stringify({ name: 'John Doe' }));",
  "  } else if (request.url === '/') {",
  '    response.writeHead(200);',
  "    response.end('Hello World');",
  '  } else {',
  '    response.writeHead(404);',
  "    response.end('Error: Page Not Found');",
  '  }',
  '};',
  'http.createServer(listener).listen(3000);',
].join('\n');

export default function INT161_Class1() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[1];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const exams = [
    ['2nd exam, theory', '30%', 'Multiple choice, single answer'],
    ['2nd exam, practice', '20%', 'Write a program that solves the problem'],
    ['3rd exam, theory', '30%', 'Multiple choice, single answer'],
    ['3rd exam, practice', '20%', 'Write a program that solves the problem'],
  ];
  const modes = [
    ['Compiled', 'C, C++, Go', 'Whole program to machine code first. Fast to run, tied to one platform, source stays private.', 'แปลทั้งโปรแกรมเป็น machine code ก่อน รันเร็ว ผูกกับ platform เดียว source เป็นความลับ'],
    ['Interpreted', 'JavaScript on Node.js', 'Reads one statement at a time. Runs anywhere an interpreter exists. A mistake on line 5 only shows up when line 5 runs.', 'อ่านทีละ statement รันได้ทุกที่ที่มี interpreter ผิดที่บรรทัด 5 จะรู้ตอนรันถึงบรรทัด 5'],
    ['Hybrid', 'Java, Kotlin, C#', 'Compile to bytecode once, then a virtual machine runs it on any platform. A middle way.', 'compile เป็น bytecode ครั้งเดียว แล้ว virtual machine รันบนทุก platform เป็นทางสายกลาง'],
  ];

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 COURSE */}
      <section className="lesson" id="course">
        {head(0)}
        <p>{t('You write the back end: a program that talks to a front end over HTTP and keeps data in a database.', 'คุณจะเขียน back end: โปรแกรมที่คุยกับ front end ผ่าน HTTP และเก็บข้อมูลใน database')}</p>
        <div className="compare-grid" style={grid(240)}>
          {exams.map(([name, pct, what]) => (
            <div className="compare-card" key={name}>
              <h4>{name}: {pct}</h4>
              <p>{what}</p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('Round 1 is skipped. This course is examined in rounds 2 and 3.', 'ข้ามรอบแรก วิชานี้สอบรอบ 2 และ 3')}</li>
          <li>{t('The practical is done on a computer. The lecturer wants a server that checks your program and says pass or fail.', 'สอบปฏิบัติทำบนเครื่อง อาจารย์อยากให้มี server ตรวจโปรแกรมแล้วบอกผ่านหรือไม่ผ่าน')}</li>
          <li>{t('Scoring starts from one rule: the program must work as the task says first.', 'หลักให้คะแนนข้อแรก: โปรแกรมต้องทำงานได้ตามโจทย์ก่อน')}</li>
          <li>{t('Practice online exercises early. Sign in so the site remembers how far you got.', 'ฝึกทำแบบฝึกหัดออนไลน์ตั้งแต่เนิ่น ๆ login ไว้เพื่อให้เว็บจำว่าทำถึงไหนแล้ว')}</li>
        </ul>
        {note(FileText, t('On the outline', 'ในแผนการสอน'), 'Later weeks on the slide outline: ORM and Prisma, validation, filtering and sorting, JWT, authentication, and an integrated project deployed in containers. These notes cover the classes taught so far.', 'สัปดาห์ถัดไปในแผนการสอน: ORM และ Prisma, validation, filtering และ sorting, JWT, authentication และโปรเจกต์รวมที่ deploy ด้วย container โน้ตนี้ครอบคลุมคลาสที่สอนแล้ว')}
      </section>

      {/* 02 WEB */}
      <section className="lesson" id="web">
        {head(1)}
        <p>{t('The lecturer compared it to driving. Before you drive well, learn the road. For a web app, the road is the World Wide Web.', 'อาจารย์เปรียบกับการขับรถ ก่อนจะขับเก่งต้องรู้เรื่องถนน ถนนของ web app คือ World Wide Web')}</p>
        <ul>
          <li>{t('Two programs are needed: a browser on one side and a web server on the other.', 'ต้องมีสองโปรแกรม: browser ฝั่งหนึ่ง และ web server อีกฝั่ง')}</li>
          <li>{t('A browser is not the only client. A tool like curl is a client too.', 'browser ไม่ใช่ client อย่างเดียว เครื่องมืออย่าง curl ก็เป็น client')}</li>
          <li>{t('The IP address finds the machine. The port finds the program on it. Leave the port out and the browser uses 80. A machine can run many servers if each has its own port.', 'IP address หาเครื่อง port หาโปรแกรมบนเครื่อง ถ้าไม่ใส่ port browser ใช้ 80 เครื่องเดียวรันหลาย server ได้ถ้าคนละ port')}</li>
          <li>{t('Nobody remembers IP addresses, so DNS turns a name into one.', 'ไม่มีใครจำ IP address ได้ DNS จึงแปลงชื่อเป็น IP')}</li>
        </ul>
        <p>{t('The messages themselves are plain text. Click each line to see what it does.', 'ตัวข้อความเป็นข้อความธรรมดา คลิกแต่ละบรรทัดเพื่อดูว่าทำหน้าที่อะไร')}</p>
        <HttpRoundTrip en={en} />
        {note(Lightbulb, t('Stateless', 'Stateless'), 'The lecturer\'s example: you phone your mum at the end of the month and ask for 3000 baht. She sends it and the call ends. Next month you must ask again. She does not check that you are still there. The server treats each request the same way, so every request must carry what it needs.', 'ตัวอย่างของอาจารย์: สิ้นเดือนโทรไปขอเงินแม่ 3000 แม่โอนมาแล้วจบ เดือนหน้าต้องขอใหม่ แม่ไม่ได้เช็คว่าเรายังอยู่ไหม server ก็ทำกับ request แบบเดียวกัน ทุก request จึงต้องพกสิ่งที่ต้องใช้มาเอง', ' tip')}
        <p>{t('The first line of a response is the one that matters most when you code. Pick a situation.', 'บรรทัดแรกของ response สำคัญที่สุดตอนเขียนโปรแกรม เลือกสถานการณ์ดู')}</p>
        <StatusPicker en={en} />
        <ul>
          <li>{t('The front end reads the code. If it is not 200, it turns the code into a message for the user, such as "you have no permission".', 'front end อ่าน code ถ้าไม่ใช่ 200 ต้องแปลง code เป็นข้อความให้ผู้ใช้ เช่น "คุณไม่มีสิทธิ์"')}</li>
          <li>{t('Your back end must know every URL it receives and which function answers it. That is URL mapping. Every tool does it, most call it a router.', 'back end ต้องรู้ว่า URL ที่เข้ามาให้ฟังก์ชันไหนตอบ นั่นคือ URL mapping ทุกเครื่องมือมี ส่วนใหญ่เรียกว่า router')}</li>
        </ul>
      </section>

      {/* 03 SPA */}
      <section className="lesson" id="spa">
        {head(2)}
        <MpaSpaDiagram en={en} />
        <ul>
          <li>{t('Front end and back end are two separate projects. The front end project is downloaded into the browser. The back end stays on the server.', 'front end กับ back end เป็นสองโปรเจกต์แยกกัน front end ถูกโหลดมาที่ browser ส่วน back end อยู่บน server')}</li>
          <li>{t('Phones pushed this change. A phone should not render big HTML pages, and a student database cannot live on a phone. The app is the front end and calls the API.', 'โทรศัพท์ทำให้เกิดการเปลี่ยนนี้ โทรศัพท์ไม่ควร render หน้า HTML ใหญ่ ๆ และฐานข้อมูลนักศึกษาก็อยู่บนโทรศัพท์ไม่ได้ แอปเป็น front end แล้วเรียก API')}</li>
        </ul>
        <p>{t('JSON is plain text. An object starts with { and every field name is a string in double quotes, then a colon, then a value.', 'JSON เป็นข้อความธรรมดา object ขึ้นต้นด้วย { ชื่อ field เป็น string ในเครื่องหมายคำพูดคู่ ตามด้วย : แล้วค่า')}</p>
        <CodeBlock title="JSON" code={JSON_EX} />
        <ul>
          <li>{t('A value can be a string, a number, an object or an array.', 'ค่าเป็นได้ทั้ง string, number, object และ array')}</li>
          <li>{t('Between fields use a comma. After the last field, close with }.', 'คั่น field ด้วยจุลภาค หลัง field สุดท้ายปิดด้วย }')}</li>
        </ul>
      </section>

      {/* 04 REST/SOAP */}
      <section className="lesson" id="rest-soap">
        {head(3)}
        <p>{t('A web service is a back end built for other programs. The lecturer\'s example: eBay sells things, PayPal moves the money.', 'web service คือ back end ที่สร้างให้โปรแกรมอื่นใช้ ตัวอย่างอาจารย์: eBay ขายของ PayPal โอนเงิน')}</p>
        <ul>
          <li>{t('eBay wants to know if a buyer paid. Opening PayPal\'s database to eBay would expose every table.', 'eBay อยากรู้ว่าผู้ซื้อจ่ายแล้วหรือยัง ถ้าเปิด database ของ PayPal ให้ eBay จะเห็นทุกตาราง')}</li>
          <li>{t('So PayPal builds a web service. eBay sends a reference number and gets back only that one transaction.', 'PayPal จึงสร้าง web service eBay ส่งเลข reference ไปและได้กลับมาแค่ transaction นั้น')}</li>
          <li>{t('Same idea with a courier: eBay sends a tracking number and gets the status.', 'ไอเดียเดียวกับบริษัทขนส่ง: eBay ส่ง tracking number แล้วได้สถานะกลับมา')}</li>
        </ul>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4>SOAP</h4>
            <p>{t('XML messages described by WSDL. Heavy, but supports digital signatures. Government systems still use it.', 'ข้อความ XML ที่อธิบายด้วย WSDL หนัก แต่รองรับลายเซ็นดิจิทัล หน่วยงานรัฐยังใช้อยู่')}</p>
          </div>
          <div className="compare-card">
            <h4>REST</h4>
            <p>{t('A design approach, not a protocol. It reuses what HTTP already has and returns small JSON. Created by Roy Fielding.', 'แนวทางออกแบบ ไม่ใช่ protocol ใช้สิ่งที่ HTTP มีอยู่แล้วและตอบเป็น JSON ขนาดเล็ก คิดโดย Roy Fielding')}</p>
          </div>
        </div>
        {note(Lightbulb, t('Where this course sits', 'วิชานี้อยู่ตรงไหน'), 'We write REST APIs. They began as web services between servers, then grew into the back end of front-end apps.', 'เราเขียน REST API ซึ่งเริ่มจาก web service ระหว่าง server แล้วขยายมาเป็น back end ของแอป front end', ' tip')}
      </section>

      {/* 05 NODE */}
      <section className="lesson" id="nodejs">
        {head(4)}
        <p>{t('Node.js is not a language. It is a runtime that runs JavaScript on the server, so one language covers both sides.', 'Node.js ไม่ใช่ภาษา เป็น runtime ที่รัน JavaScript บน server ทำให้ใช้ภาษาเดียวได้ทั้งสองฝั่ง')}</p>
        <div className="compare-grid" style={grid(240)}>
          {modes.map(([name, ex, a, b]) => (
            <div className="compare-card" key={name}>
              <h4>{name}</h4>
              <p><b>{ex}</b></p>
              <p>{t(a, b)}</p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('Node.js is the interpreter case. Another runtime, Bun, does the same job from a different team. The code is not guaranteed identical.', 'Node.js อยู่กลุ่ม interpreter อีก runtime หนึ่งคือ Bun ทำงานเดียวกันแต่คนละทีม code ไม่ได้การันตีว่าเหมือนกันเป๊ะ')}</li>
          <li>{t('It runs async on one thread. Think of ordering at a busy fried-rice stall: instead of standing in the queue, you leave a callback and go order the next dish. Keywords: async and await.', 'รันแบบ async บน thread เดียว เหมือนสั่งข้าวผัดร้านคิวยาว แทนที่จะยืนรอ ฝาก callback ไว้แล้วไปสั่งอย่างอื่น keyword คือ async กับ await')}</li>
        </ul>
        <Terminal title="install">
          <span className="ln t-comment"># install nvm, then Node (slide uses version 22)</span>
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">nvm install 22</span></span>
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">node -v</span></span>
          <span className="ln t-out">v22.14.0</span>
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">npm -v</span></span>
          <span className="ln t-out">10.9.2</span>
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">node app.js</span></span>
        </Terminal>
        <ul>
          <li>{t('nvm lets one machine hold several Node versions. npm comes with Node and installs extra packages.', 'nvm ให้เครื่องเดียวมีหลาย Node version npm มากับ Node และติดตั้ง package เพิ่ม')}</li>
          <li>{t('Pick an LTS version. A version without LTS may lose security fixes.', 'เลือก LTS ถ้าไม่ใช่ LTS อาจเลิกแก้ช่องโหว่')}</li>
        </ul>
      </section>

      {/* 06 FIRST SERVER */}
      <section className="lesson" id="first-server">
        {head(5)}
        <p>{t('Three steps: import the http module, create a server with a function that handles each request, then listen on a port.', 'สามขั้นตอน: import http module สร้าง server พร้อมฟังก์ชันที่จัดการทุก request แล้ว listen ที่ port')}</p>
        <CodeBlock title="my-first-app.js" code={HELLO} />
        <ul>
          <li>{t('createServer only says what to do on a request. Nothing runs until you call listen.', 'createServer แค่บอกว่าจะทำอะไรเมื่อมี request ยังไม่ทำงานจนกว่าจะเรียก listen')}</li>
          <li>{t('The header says Content-Type. As text/plain, a browser prints your HTML as text. As text/html it renders it.', 'header ระบุ Content-Type ถ้าเป็น text/plain browser จะพิมพ์ HTML เป็นข้อความ ถ้าเป็น text/html จะ render')}</li>
        </ul>
        <p>{t('Branch on request.url to answer different URLs with different status codes.', 'แยกตาม request.url เพื่อตอบแต่ละ URL ด้วย status code ที่ต่างกัน')}</p>
        <CodeBlock title="my-third-app.js" code={ROUTES} />
        {note(TriangleAlert, t('Homework idea', 'โจทย์ฝึก'), 'Send a number in the URL, such as /?x=5. Read it from the request and answer with the multiplication table of 5. The request carries the data, so the program must read it from the request.', 'ส่งตัวเลขใน URL เช่น /?x=5 อ่านจาก request แล้วตอบเป็นสูตรคูณแม่ 5 ข้อมูลอยู่ใน request โปรแกรมจึงต้องอ่านจาก request', ' warn')}
      </section>
    </main>
  );
}
