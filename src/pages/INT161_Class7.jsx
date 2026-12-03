import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import { CallStack, ErrorFlow } from '../components/INT161Visuals';
import { ErrorSequence } from '../components/INT161Diagrams';
import { Lightbulb, TriangleAlert, ClipboardCheck } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

const DEMO = [
  "import fs from 'node:fs';",
  '',
  'function main(value = 0) {',
  '  console.log(a(value));',
  '}',
  'function a(value) {',
  '  return b(value);',
  '}',
  'function b(value) {',
  '  if (value > 0) return ++value;',
  "  return fs.readFileSync('test.txt'); // the file does not exist: throws",
  '}',
].join('\n');

const CATCH = [
  'try {',
  '  main(1);',
  "  console.log('After main success');",
  '  main(); // throws, so the next line is skipped',
  "  console.log('After main error');",
  '} catch (e) {',
  "  console.log('Message:', e.message);",
  "  console.log('Code:', e.code);",
  '}',
  "console.log('Program ended normally');",
].join('\n');

const CUSTOM = [
  'class AppError extends Error {',
  "  errors = { 400: 'BAD_REQUEST', 401: 'UNAUTHORIZED', 403: 'FORBIDDEN',",
  "             404: 'NOT_FOUND', 409: 'CONFLICT', 500: 'INTERNAL_SERVER_ERROR' };",
  '  constructor(message, statusCode) {',
  '    super(message); // the message is stored by the Error parent',
  '    this.statusCode = statusCode;',
  '    this.error = this.errors[statusCode];',
  '    this.isOperational = true;',
  '    Error.captureStackTrace(this, this.constructor);',
  '  }',
  '}',
  '',
  "throw new AppError('Country with id 999 was not found', 404);",
].join('\n');

const HANDLER = [
  '// error-handling middleware: four parameters',
  'app.use((err, req, res, next) => {',
  "  const status = err.code === 'ER_DUP_ENTRY' ? 409 : err.statusCode || err.status || 500;",
  '  res.status(status).json({',
  '    statusCode: status,',
  '    message: err.message,',
  '    path: req.originalUrl,',
  '    timestamp: new Date().toISOString(),',
  '  });',
  '});',
].join('\n');

const APP = [
  'const app = express();',
  'app.use(express.json());',
  "app.use('/countries', countryRouter);",
  '// ... all other routers',
  '',
  'app.use(errorHandler); // last, after every router',
].join('\n');

export default function INT161_Class7() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[7];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const types = [
    ['Programming error', 'A typo or bad syntax. Rare now, because the IDE underlines it before you run.', 'พิมพ์ผิดหรือ syntax ผิด พบน้อยแล้วเพราะ IDE ขีดเส้นใต้ก่อนรัน'],
    ['Runtime error', 'Valid code that fails while running. x was a number, five lines later it is text, then you multiply it. JavaScript allows this, so you must catch it.', 'code ที่ถูกต้องแต่พังตอนรัน x เป็นตัวเลข อีกห้าบรรทัดเป็นข้อความ แล้วเอาไปคูณ JavaScript ยอมให้ทำได้ จึงต้องดัก'],
    ['Logical error', 'The code runs but the answer is wrong. An exception cannot help. You debug: step through and read the values.', 'code รันได้แต่ได้คำตอบผิด exception ช่วยไม่ได้ ต้อง debug ไล่ทีละบรรทัดและดูค่า'],
    ['Operational error', 'The code is fine, the world is not: a missing file, a database that will not connect. Some you expect, some you do not. Catch both.', 'code ไม่ผิดแต่สภาพแวดล้อมมีปัญหา เช่น ไม่มีไฟล์ ต่อ database ไม่ได้ บางอย่างคาดได้ บางอย่างคาดไม่ได้ ต้องดักทั้งสองแบบ'],
  ];
  const codes = [
    ['400', 'Bad Request', 'The client sent something invalid: a text where a number belongs, or a missing body field.', 'client ส่งสิ่งที่ไม่ถูกต้อง เช่น ข้อความแทนตัวเลข หรือขาด field ใน body'],
    ['401', 'Unauthorized', 'Not logged in, or no token.', 'ยังไม่ login หรือไม่มี token'],
    ['403', 'Forbidden', 'Logged in, but this endpoint is not for you, such as admin only.', 'login แล้วแต่ไม่มีสิทธิ์ใช้ endpoint นี้ เช่น เฉพาะ admin'],
    ['404', 'Not Found', 'The resource does not exist. The one you meet most.', 'ไม่มี resource นั้น เจอบ่อยที่สุด'],
    ['409', 'Conflict', 'The data clashes with what exists, such as a country that is already there.', 'ข้อมูลขัดกับที่มีอยู่ เช่น ประเทศที่มีอยู่แล้ว'],
    ['412', 'Precondition Failed', 'A condition in the request headers was not met, such as a required header that is missing.', 'เงื่อนไขใน header ของ request ไม่ผ่าน เช่น ขาด header ที่จำเป็น'],
    ['500', 'Internal Server Error', 'Something broke on our side. Usually avoid sending it on purpose.', 'ฝั่งเราพัง ปกติไม่ควรตั้งใจส่ง'],
    ['503', 'Service Unavailable', 'The service is not available right now.', 'ตอนนี้บริการไม่พร้อมใช้งาน'],
  ];

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 EXCEPTION */}
      <section className="lesson" id="exception">
        {head(0)}
        <p>{t('An exception, or error, is an event that breaks the normal flow of the program. Say the program should run line 1 to 50, and the data makes line 25 fail. The rest cannot run.', 'exception หรือ error คือเหตุการณ์ที่ขัดขวางลำดับการทำงานปกติ สมมุติโปรแกรมควรรันบรรทัด 1 ถึง 50 แต่ข้อมูลทำให้บรรทัด 25 พัง ที่เหลือจึงรันไม่ได้')}</p>
        <ul>
          <li>{t('The error is thrown as an object that holds the details. Only Error objects can be thrown.', 'error ถูกโยนออกมาเป็น object ที่เก็บรายละเอียด โยนได้เฉพาะ object ของ Error')}</li>
          <li>{t('If nobody catches it, Node stops the program and exits with code 1. A back end that stops is an app that is down: the front end can no longer call it.', 'ถ้าไม่มีใครดัก Node จะหยุดโปรแกรมและจบด้วย code 1 back end ที่หยุดคือแอปที่ล่ม front end เรียกไม่ได้อีก')}</li>
          <li>{t('Errors can happen in every layer, even when your SQL is correct. Example: the database says a column must be unique, and you insert a duplicate.', 'error เกิดได้ในทุก layer แม้ SQL จะถูก เช่น database บอกว่าคอลัมน์ต้องไม่ซ้ำ แต่เรา insert ค่าซ้ำ')}</li>
        </ul>
        <p>{t('Why handle them:', 'ทำไมต้องจัดการ:')}</p>
        <ul>
          <li>{t('The app does not crash, so it stays up.', 'แอปไม่ล่ม จึงใช้งานต่อได้')}</li>
          <li>{t('The user gets a friendly message, such as "that value is not valid".', 'ผู้ใช้ได้ข้อความที่เป็นมิตร เช่น "ค่านี้ไม่ถูกต้อง"')}</li>
          <li>{t('Sensitive data does not leak. An unhandled error sends a stack trace that can show table names, or worse.', 'ข้อมูลสำคัญไม่หลุด error ที่ไม่ได้จัดการจะส่ง stack trace ที่อาจเผยชื่อ table หรือมากกว่านั้น')}</li>
          <li>{t('It is easier to debug and to monitor.', 'debug และติดตามง่ายขึ้น')}</li>
        </ul>
      </section>

      {/* 02 TYPES */}
      <section className="lesson" id="types">
        {head(1)}
        <div className="compare-grid" style={grid(250)}>
          {types.map(([name, a, b]) => (
            <div className="compare-card" key={name}>
              <h4>{name}</h4>
              <p>{t(a, b)}</p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('Programming and logical errors are bugs you fix. Runtime and operational errors are the ones you catch.', 'programming และ logical error คือบั๊กที่ต้องแก้ ส่วน runtime และ operational error คือสิ่งที่ต้องดัก')}</li>
          <li>{t('If you hand a bug to an AI to fix, you still do not know what was wrong, so you learn nothing.', 'ถ้าโยนบั๊กให้ AI แก้ คุณก็ยังไม่รู้ว่าผิดอะไร จึงไม่ได้เรียนรู้')}</li>
        </ul>
      </section>

      {/* 03 PROPAGATION */}
      <section className="lesson" id="propagation">
        {head(2)}
        <p>{t('Layers mean one function calls another. main calls a, a calls b. If b throws and nobody catches, the error is passed up to a, then main, then the runtime, which stops. You can catch at any level.', 'layer คือฟังก์ชันหนึ่งเรียกอีกฟังก์ชัน main เรียก a, a เรียก b ถ้า b โยน error แล้วไม่มีใครดัก error จะถูกส่งขึ้นไปที่ a แล้ว main แล้ว runtime ซึ่งจะหยุด ดักที่ระดับไหนก็ได้')}</p>
        <CodeBlock title="test-exception-handling.js" code={DEMO} />
        <CallStack en={en} />
        <ul>
          <li>{t('In your project, the same chain runs router, service, repository. You may catch in each one, or once at the top in app.js. Catching in one place is easier to maintain.', 'ในโปรเจกต์ chain เดียวกันคือ router, service, repository ดักในแต่ละตัวก็ได้ หรือดักครั้งเดียวด้านบนใน app.js การดักที่เดียวดูแลง่ายกว่า')}</li>
        </ul>
        {note(TriangleAlert, t('Stack trace', 'Stack trace'), 'The trace of an uncaught error lists the file and line, and who called whom. Useful for you, but never send it to the client.', 'stack trace ของ error ที่ไม่ถูกดักบอกไฟล์ บรรทัด และใครเรียกใคร มีประโยชน์กับเรา แต่ห้ามส่งให้ client', ' warn')}
      </section>

      {/* 04 TRY CATCH */}
      <section className="lesson" id="try-catch">
        {head(3)}
        <p>{t('Put the risky code in try. If it throws, execution jumps to catch, and the variable you named receives the error object. If nothing throws, catch is skipped.', 'ใส่ code ที่เสี่ยงใน try ถ้าโยน error การทำงานจะกระโดดไป catch และตัวแปรที่ตั้งชื่อไว้รับ object ของ error ถ้าไม่มีอะไรโยน catch จะถูกข้าม')}</p>
        <CodeBlock title="try and catch" code={CATCH} />
        <ul>
          <li>{t('main(1) works, then main() throws, so "After main error" never prints. The catch block runs, then the program ends normally with code 0.', 'main(1) ทำงานได้ แล้ว main() โยน error "After main error" จึงไม่ถูกพิมพ์ catch ทำงาน แล้วโปรแกรมจบปกติด้วย code 0')}</li>
          <li>{t('The standard Error object has message (readable text), name (the type) and stack (the trace). Node adds code (such as ENOENT) and errno.', 'object Error มาตรฐานมี message (ข้อความอ่านง่าย), name (ชนิด) และ stack (trace) Node เพิ่ม code (เช่น ENOENT) และ errno')}</li>
          <li>{t('status is not part of JavaScript. You add it yourself, because it belongs to HTTP.', 'status ไม่ใช่ส่วนของ JavaScript เราเพิ่มเอง เพราะเป็นเรื่องของ HTTP')}</li>
          <li>{t('In a REST API, once you catch, you must build the answer: JSON with the right status code.', 'ใน REST API เมื่อดักได้แล้ว ต้องสร้างคำตอบเอง: JSON พร้อม status code ที่ถูกต้อง')}</li>
        </ul>
      </section>

      {/* 05 CUSTOM */}
      <section className="lesson" id="custom">
        {head(4)}
        <p>{t('You can build an error yourself with new Error and a message. To give every error the same shape, write your own class that extends Error and adds a status code.', 'สร้าง error เองได้ด้วย new Error และ message ถ้าอยากให้ทุก error มีรูปแบบเดียวกัน เขียน class ของเราที่ extends Error แล้วเพิ่ม status code')}</p>
        <CodeBlock title="AppError" code={CUSTOM} />
        <ul>
          <li>{t('super(message) hands the text to Error, which stores it in message. The parent owns that field.', 'super(message) ส่งข้อความให้ Error เก็บไว้ใน message เจ้าของ field นี้คือ class แม่')}</li>
          <li>{t('The errors table turns 404 into NOT_FOUND. Pick the 404 and you get the right word.', 'ตาราง errors แปลง 404 เป็น NOT_FOUND เลือก 404 แล้วได้คำที่ถูกต้อง')}</li>
          <li>{t('The shape of your errors is a design decision between front end and back end. Agree on the fields early. Many Node APIs use a success flag plus data.', 'รูปแบบของ error เป็นการตัดสินใจร่วมกันระหว่าง front end กับ back end ตกลงเรื่อง field ตั้งแต่ต้น API ของ Node หลายตัวใช้ success flag กับ data')}</li>
        </ul>
      </section>

      {/* 06 HANDLER */}
      <section className="lesson" id="handler">
        {head(5)}
        <p>{t('Express has a special mechanism. You write one error-handling middleware, and every error from every layer is sent to it for you. You do not write try and catch in each place.', 'Express มีกลไกพิเศษ เขียน error-handling middleware ตัวเดียว แล้ว error จากทุก layer จะถูกส่งมาที่มันให้เอง ไม่ต้องเขียน try และ catch ทุกที่')}</p>
        <ul>
          <li>{t('A normal middleware has (req, res, next). An error-handling one has four: (err, req, res, next). Express runs it only when an error is passed along.', 'middleware ปกติมี (req, res, next) ส่วน error-handling มีสี่ตัว (err, req, res, next) Express เรียกเฉพาะเมื่อมี error ส่งมา')}</li>
        </ul>
        <ErrorSequence en={en} />
        <CodeBlock title="error-handler middleware" code={HANDLER} />
        <ul>
          <li>{t('The lecturer added one step: a duplicate-entry error from the database (code ER_DUP_ENTRY) is answered with 409 Conflict. Any other error with a status keeps it. No status at all means 500.', 'อาจารย์เพิ่มอีกขั้น: duplicate entry error จาก database (code ER_DUP_ENTRY) ตอบด้วย 409 Conflict error อื่นที่มี status ใช้ตามนั้น ถ้าไม่มี status เลยให้เป็น 500')}</li>
          <li>{t('The answer carries a status code, a readable message, the URL that failed (req.originalUrl) and a timestamp.', 'คำตอบมี status code, ข้อความที่อ่านง่าย, URL ที่พัง (req.originalUrl) และ timestamp')}</li>
          <li>{t('With a small project, write it in app.js. When it grows, move it to its own file and import it, like a router.', 'โปรเจกต์เล็กเขียนใน app.js ได้ เมื่อโตขึ้นให้แยกไปไฟล์ของมันแล้ว import เหมือน router')}</li>
        </ul>
        <CodeBlock title="app.js" code={APP} />
        <p>{t('Order matters. Try the three setups.', 'ลำดับสำคัญ ลองสามแบบ')}</p>
        <ErrorFlow en={en} />
        {note(Lightbulb, t('To see it yourself', 'ลองให้เห็นเอง'), 'In the demo project the lecturer made the country column unique in the database, then posted Thailand twice. Without the handler: a 500 and an HTML stack trace. With it: a JSON 409 whose body has the status, message, URL and time.', 'ในโปรเจกต์สาธิตอาจารย์ตั้งคอลัมน์ country ให้ unique ใน database แล้ว POST Thailand สองครั้ง ถ้าไม่มี handler: ได้ 500 และ stack trace แบบ HTML ถ้ามี: ได้ JSON 409 ที่ body มี status, message, URL และเวลา', ' tip')}
      </section>

      {/* 07 STATUS */}
      <section className="lesson" id="status">
        {head(6)}
        <p>{t('The front end learns what happened from the status code, so you must pick the right one. Choose by who made the mistake.', 'front end รู้ว่าเกิดอะไรขึ้นจาก status code จึงต้องเลือกให้ถูก ดูว่าใครทำผิด')}</p>
        <div className="compare-grid" style={grid(250)}>
          {codes.map(([c, name, a, b]) => (
            <div className="compare-card" key={c}>
              <h4>{c} {name}</h4>
              <p>{t(a, b)}</p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('The front end turns the code into a message for the user. These codes also feed the integrated project later.', 'front end แปลง code เป็นข้อความให้ผู้ใช้ รหัสเหล่านี้ยังใช้ในโปรเจกต์รวมภายหลังด้วย')}</li>
        </ul>
      </section>

      {/* 08 ASSIGNMENT */}
      <section className="lesson" id="lab">
        {head(7)}
        <p>{t('The assignment is a markdown file in the week 6 material. Open it in your IDE in preview mode and read it fully. It asks you to start a new project from your template and point it at the classicmodels database.', 'ใบงานเป็นไฟล์ markdown ในเอกสารสัปดาห์ที่ 6 เปิดใน IDE โหมด preview แล้วอ่านให้ละเอียด ให้เริ่มโปรเจกต์ใหม่จาก template ของคุณและชี้ไปที่ database classicmodels')}</p>
        <ul>
          <li>{t('Task 1: manage the offices table. When a row is not found, answer in the error format given in the spec.', 'ข้อ 1: จัดการ table offices เมื่อไม่เจอแถว ให้ตอบด้วยรูปแบบ error ตามที่ใบงานกำหนด')}</li>
          <li>{t('Task 2: create product lines, and handle a duplicate entry.', 'ข้อ 2: สร้าง product line และจัดการ duplicate entry')}</li>
          <li>{t('At least task 1 was due in class. The rest has a later deadline, set on the course homework page.', 'อย่างน้อยข้อ 1 ส่งในคลาส ส่วนที่เหลือมีกำหนดส่งทีหลัง ดูที่หน้าการบ้านของวิชา')}</li>
          <li>{t('Do as the spec says, even if its error format differs from the lecturer\'s demo. Many Node APIs send a status and a success or error flag.', 'ทำตามใบงานแม้รูปแบบ error จะต่างจากตัวอย่างของอาจารย์ API ของ Node หลายตัวส่ง status พร้อม flag success หรือ error')}</li>
        </ul>
        {note(ClipboardCheck, t('Reuse', 'ใช้ซ้ำ'), 'The assignment hands you a ready-made error class. You can drop it into your middleware. Field names may differ, for example error code versus code, so make the repository and the middleware agree.', 'ใบงานมี class error สำเร็จรูปให้ ใส่เข้า middleware ได้เลย ชื่อ field อาจต่าง เช่น error code กับ code ต้องทำให้ repository กับ middleware ตรงกัน', '')}
      </section>
    </main>
  );
}
