import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { EndpointBuilder, UriChecker } from '../components/INT161Visuals';
import { LayersDiagram } from '../components/INT161Diagrams';
import { Lightbulb, TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

const REPO = [
  'const subjects = [];',
  '',
  'export function findById(id) {',
  '  return subjects.find((s) => s.id === id);',
  '}',
  '',
  'export function create(subject) {',
  '  if (subjects.findIndex((s) => s.id === subject.id) >= 0) return false; // duplicate id',
  '  subjects.push(subject);',
  '  return subject;',
  '}',
  '',
  'export function update(id, subject) {',
  '  const idx = subjects.findIndex((s) => s.id === id);',
  '  if (idx < 0) return false; // fail fast',
  '  subjects[idx] = { ...subject, id };',
  '  return subjects[idx];',
  '}',
  '',
  'export function remove(id) {',
  '  const idx = subjects.findIndex((s) => s.id === id);',
  '  if (idx < 0) return false;',
  '  subjects.splice(idx, 1);',
  '  return true;',
  '}',
].join('\n');

const HATEOAS = [
  '{',
  '  "id": 1,',
  '  "name": "Somchai",',
  '  "links": [',
  '    { "rel": "orders", "href": "/api/v1/customers/1/orders" },',
  '    { "rel": "delete", "href": "/api/v1/customers/1" }',
  '  ]',
  '}',
].join('\n');

export default function INT161_Class3() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[3];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const rules = [
    ['Client-server', 'Two separate programs. The back end serves resources, the front end asks for them.', 'สองโปรแกรมแยกกัน back end ให้ resource front end ขอใช้'],
    ['Stateless', 'The server does not remember clients. Each request carries what it needs.', 'server ไม่จำ client แต่ละ request พกสิ่งที่ต้องใช้มาเอง'],
    ['Uniform interface', 'Everyone calls the API the same way. This is the one we study.', 'ทุกคนเรียก API แบบเดียวกัน เป็นข้อที่เราเรียนละเอียด'],
    ['Layered system', 'Code is split into layers by job. The other one we study.', 'แบ่ง code เป็น layer ตามหน้าที่ อีกข้อที่เราเรียนละเอียด'],
    ['Cacheable', 'A response says whether it may be reused. We skip it in this course.', 'response บอกว่านำกลับมาใช้ซ้ำได้ไหม วิชานี้ข้ามไป'],
    ['Code on demand', 'Optional. The server may send code for the client to run. Rarely done.', 'ไม่บังคับ server ส่ง code ให้ client รันได้ ทำน้อย'],
  ];
  const layers = [
    ['HTTP / routing layer', 'Talks to the front end. Reads the method and URL, turns the JSON body into a JavaScript object, sends the response.', 'คุยกับ front end อ่าน method และ URL แปลง JSON body เป็น JavaScript object และส่ง response'],
    ['Service layer', 'Business logic. For example: may this student enrol in a 6th subject with this grade? If not, tell them to file a request first.', 'business logic เช่น นักศึกษาคนนี้ลงวิชาที่ 6 ได้ไหมด้วยเกรดนี้ ถ้าไม่ได้ ให้แจ้งว่าต้องยื่นคำร้อง'],
    ['Data access layer', 'Only insert, update, delete and find. No rules, no HTTP.', 'แค่ insert, update, delete และ find ไม่มีกฎและไม่มี HTTP'],
  ];

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 REST */}
      <section className="lesson" id="rest">
        {head(0)}
        <p>{t('This is what the whole course builds: a REST API that talks to the front end in JSON. Tools change, the shape stays.', 'นี่คือสิ่งที่ทั้งวิชาสร้าง: REST API ที่คุยกับ front end ด้วย JSON เครื่องมือเปลี่ยนได้ แต่โครงเหมือนเดิม')}</p>
        <ul>
          <li>{t('REST stands for REpresentational State Transfer. It was defined by Roy Fielding, who also helped shape HTTP.', 'REST ย่อจาก REpresentational State Transfer นิยามโดย Roy Fielding ผู้มีส่วนร่วมในการออกแบบ HTTP')}</li>
          <li>{t('REST API and RESTful API are used together. The lecturer\'s reading: a RESTful API follows the rules strictly, and the name hints at "relaxed" after the heavy SOAP days.', 'REST API กับ RESTful API ใช้ปนกัน อาจารย์อ่านว่า RESTful คือทำตามกฎครบ และชื่อสื่อถึงความ "สบาย" หลังยุค SOAP ที่หนัก')}</li>
          <li>{t('API means Application Programming Interface: the part of a program that other programs call. Ours is called by the front end.', 'API ย่อจาก Application Programming Interface: ส่วนของโปรแกรมที่โปรแกรมอื่นเรียกใช้ ของเราถูกเรียกโดย front end')}</li>
          <li>{t('A REST server gives access to resources. For us a resource is a database table (an entity). It could also be a file, or even an air conditioner controlled by an IoT device.', 'REST server ให้เข้าถึง resource สำหรับเราคือ table ใน database (entity) แต่จะเป็นไฟล์ หรือแม้แต่แอร์ที่คุมด้วย IoT ก็ได้')}</li>
          <li>{t('What the front end really does with a resource is CRUD: create is INSERT, read is SELECT, update is UPDATE, delete is DELETE.', 'สิ่งที่ front end ทำกับ resource คือ CRUD: create คือ INSERT, read คือ SELECT, update คือ UPDATE, delete คือ DELETE')}</li>
          <li>{t('Each resource is named by a URI. The representation sent between the two sides can be text, XML or JSON. JSON is what everyone uses.', 'แต่ละ resource ตั้งชื่อด้วย URI รูปแบบข้อมูลที่ส่งระหว่างสองฝั่งเป็น text, XML หรือ JSON ก็ได้ แต่ทุกคนใช้ JSON')}</li>
        </ul>
        {note(Lightbulb, t('Boilerplate', 'Boilerplate'), 'Writing CRUD for ten tables gives ten copies of the same code, with only the table and fields changed. That repeated code is called boilerplate. Frameworks solve it. This class has no framework yet, so you feel the pain first.', 'เขียน CRUD ให้สิบ table จะได้ code เดียวกันสิบชุด เปลี่ยนแค่ table กับ field code ที่ซ้ำแบบนี้เรียกว่า boilerplate framework ช่วยแก้ปัญหานี้ คลาสนี้ยังไม่มี framework จึงให้รู้สึกถึงปัญหาก่อน', ' tip')}
        <p>{t('Where does the front end live? It is deployed on its own server. The first request goes there and the whole front end project downloads into the browser. After that the browser calls the back end. (The browser then checks cross-origin calls. That is CORS, taught in another course. When you test with Postman there is no front end, so no CORS.)', 'front end อยู่ที่ไหน มันถูก deploy บน server ของมันเอง request แรกไปที่นั่นและโปรเจกต์ front end ทั้งก้อนถูกโหลดมาที่ browser หลังจากนั้น browser จึงเรียก back end (browser จะตรวจการเรียกข้าม origin นั่นคือ CORS สอนในวิชาอื่น ตอนทดสอบด้วย Postman ไม่มี front end จึงไม่มี CORS)')}</p>
      </section>

      {/* 02 CONSTRAINTS */}
      <section className="lesson" id="constraints">
        {head(1)}
        <div className="compare-grid" style={grid(250)}>
          {rules.map(([name, a, b]) => (
            <div className="compare-card" key={name}>
              <h4>{name}</h4>
              <p>{t(a, b)}</p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('Stateless in detail. Application state is what the app remembers about each user: who is logged in, what is in the shopping cart. In the old multi-page style, the server kept it in a session. In REST, the back end keeps none. The front end holds it and sends what is needed with each request.', 'Stateless แบบละเอียด application state คือสิ่งที่แอปจำเกี่ยวกับผู้ใช้แต่ละคน เช่น ใคร login อยู่ มีอะไรในตะกร้า แบบหลายหน้าแบบเก่า server เก็บใน session แต่ใน REST back end ไม่เก็บ front end เป็นคนเก็บและส่งสิ่งที่ต้องใช้มาทุก request')}</li>
          <li>{t('That makes the front end harder to write, but the back end stays simple and easy to scale.', 'ทำให้เขียน front end ยากขึ้น แต่ back end ง่ายและขยายได้ง่าย')}</li>
          <li>{t('Cacheable, by the fridge analogy: the market is storage, the fridge is memory. Keep what you cook often in the fridge. A hit means it was there. A wrong guess wastes space, so the guess must be good. Libraries do this for you.', 'Cacheable เทียบกับตู้เย็น: ตลาดคือ storage ตู้เย็นคือ memory เก็บของที่ทำบ่อยไว้ในตู้เย็น hit คือมีของอยู่ ถ้าเดาผิดก็เปลืองที่ จึงต้องเดาแม่น library ทำให้ได้')}</li>
        </ul>
      </section>

      {/* 03 UNIFORM */}
      <section className="lesson" id="uniform">
        {head(2)}
        <p>{t('Uniform means a uniform: Monday is the school uniform, Thursday is the scout uniform, and you never wonder what to wear. The same here. A front end developer and a back end developer need no meeting to agree how to call an API. The standard already decides.', 'Uniform แปลว่าเครื่องแบบ วันจันทร์ชุดนักเรียน วันพฤหัสชุดลูกเสือ ไม่ต้องคิดว่าจะใส่อะไร ที่นี่ก็เช่นกัน นักพัฒนา front end กับ back end ไม่ต้องประชุมเพื่อตกลงวิธีเรียก API เพราะมาตรฐานกำหนดไว้แล้ว')}</p>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>1. {t('Identify the resource', 'ระบุ resource')}</h4>
            <p>{t('By a URI that is a noun, not an action.', 'ด้วย URI ที่เป็นคำนาม ไม่ใช่ action')}</p>
          </div>
          <div className="compare-card">
            <h4>2. {t('Exchange representations', 'ส่ง representation')}</h4>
            <p>{t('Standard formats. JSON, with Content-Type application/json.', 'รูปแบบมาตรฐาน คือ JSON และ Content-Type เป็น application/json')}</p>
          </div>
          <div className="compare-card">
            <h4>3. {t('Self-descriptive messages', 'ข้อความอธิบายตัวเอง')}</h4>
            <p>{t('The HTTP method says what to do. Headers describe the data.', 'HTTP method บอกว่าทำอะไร header อธิบายข้อมูล')}</p>
          </div>
          <div className="compare-card">
            <h4>4. HATEOAS</h4>
            <p>{t('Responses carry links to the next actions. Optional, rarely followed.', 'response แนบ link ของ action ถัดไป ไม่บังคับ และมีคนทำน้อย')}</p>
          </div>
        </div>
        <p>{t('The URI names the resource. The method chooses the action. One name, four actions. Try the pairs.', 'URI ตั้งชื่อ resource method เลือก action ชื่อเดียว สี่ action ลองเลือกคู่ดู')}</p>
        <EndpointBuilder en={en} />
        <ul>
          <li>{t('Before this standard, a front end called /create-user. Now it calls the resource and picks the action with the method.', 'ก่อนมีมาตรฐาน front end เรียก /create-user ตอนนี้เรียกที่ resource แล้วเลือก action ด้วย method')}</li>
          <li>{t('Many teams delete by marking a row as deleted instead (a soft delete), so the data can still be traced.', 'หลายทีมลบโดยทำเครื่องหมายว่าลบแล้วแทน (soft delete) เพื่อให้ตามย้อนข้อมูลได้')}</li>
          <li>{t('A request that creates or updates needs a Content-Type of application/json.', 'request ที่สร้างหรืออัปเดตต้องมี Content-Type เป็น application/json')}</li>
        </ul>
        <CodeBlock title="HATEOAS: data plus links" code={HATEOAS} />
      </section>

      {/* 04 NAMING */}
      <section className="lesson" id="naming">
        {head(3)}
        <p>{t('Your endpoint is the URI plus the method. These rules are why marks go missing: the lecturer warned that /product without the s can cost points in the exam.', 'endpoint คือ URI รวมกับ method กฎเหล่านี้คือสาเหตุที่คะแนนหาย อาจารย์เตือนว่า /product ที่ไม่มี s อาจเสียคะแนนในข้อสอบ')}</p>
        <UriChecker en={en} />
        <ul>
          <li>{t('Nouns, never verbs. A table is a noun, so a resource is too.', 'ใช้คำนาม ห้ามใช้ verb table เป็นคำนาม resource จึงเป็นด้วย')}</li>
          <li>{t('Plural everywhere, even for one item. /products, /products/1.', 'พหูพจน์ทุกที่ แม้รายการเดียว /products, /products/1')}</li>
          <li>{t('Lowercase, with hyphens between words (kebab-case). Underscores are the database habit.', 'ตัวพิมพ์เล็ก และคั่นคำด้วยขีดกลาง (kebab-case) underscore เป็นธรรมเนียมของ database')}</li>
          <li>{t('Slash goes deeper: /customers/1/orders is the orders of customer 1. No trailing slash, no file extension, no CRUD words in the path.', 'ใช้ / เพื่อลงลึก: /customers/1/orders คือ order ของ customer 1 ห้ามมี / ท้ายสุด ห้ามนามสกุลไฟล์ และห้ามมีคำ CRUD ใน path')}</li>
          <li>{t('Start the path with the app and a version, such as /api/v1. If you later change what an endpoint sends, publish /api/v2 and let each front end switch when it is ready. Old callers keep working.', 'เริ่ม path ด้วยชื่อแอปและ version เช่น /api/v1 ถ้าภายหลังเปลี่ยนสิ่งที่ endpoint ส่ง ให้ออก /api/v2 แล้วให้แต่ละ front end ย้ายเมื่อพร้อม ตัวเก่ายังใช้ได้')}</li>
          <li>{t('A collection returns a JSON array. One item returns one JSON object.', 'collection ตอบเป็น JSON array รายการเดียวตอบเป็น JSON object')}</li>
        </ul>
        {note(TriangleAlert, t('Real life', 'ในโลกจริง'), 'You may skip the version if you control both sides and change them together. Even then, a front end already in use cannot be forced to update at once, so a version is the safe habit.', 'ไม่ใส่ version ก็ได้ถ้าคุมทั้งสองฝั่งและแก้พร้อมกัน แต่ front end ที่ใช้งานอยู่แล้วบังคับให้แก้ทันทีไม่ได้ การใส่ version จึงเป็นนิสัยที่ปลอดภัย', ' warn')}
        {note(Lightbulb, t('Using AI', 'ใช้ AI'), 'The lecturer asked a browser AI to design the customer, product and order endpoints. It followed the same rules: nouns, lowercase, /api/v1, one method per action, and 200, 201, 400, 401 as status codes. Use AI to explain a word you do not know, not to write the code you are supposed to learn. You must know enough to spot what it got wrong.', 'อาจารย์ให้ AI บน browser ออกแบบ endpoint ของ customer, product และ order ซึ่งตามกฎเดียวกัน: คำนาม ตัวพิมพ์เล็ก /api/v1 หนึ่ง method ต่อหนึ่ง action และ status code 200, 201, 400, 401 ใช้ AI อธิบายคำที่ไม่รู้ ไม่ใช่เขียน code ที่เราต้องเรียน และต้องรู้พอจะจับผิดได้', ' tip')}
      </section>

      {/* 05 LAYERS */}
      <section className="lesson" id="layers">
        {head(4)}
        <p>{t('A layered system splits the program by job. This is separation of concerns: the person writing one layer does not need to care about the others.', 'layered system แบ่งโปรแกรมตามหน้าที่ นี่คือ separation of concerns: คนเขียน layer หนึ่งไม่ต้องสนใจ layer อื่น')}</p>
        <LayersDiagram en={en} />
        <div className="compare-grid" style={grid(250)}>
          {layers.map(([name, a, b]) => (
            <div className="compare-card" key={name}>
              <h4>{name}</h4>
              <p>{t(a, b)}</p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('The goal is scalability and reuse. Swap a framework in for one layer without touching the others.', 'เป้าหมายคือขยายง่ายและใช้ซ้ำได้ เปลี่ยน framework เข้ามาแทนแค่ layer เดียวได้โดยไม่แตะ layer อื่น')}</li>
          <li>{t('JSON and a JavaScript object look alike, but they differ. JSON field names need double quotes. JavaScript field names do not. The top layer converts one into the other.', 'JSON กับ JavaScript object หน้าตาคล้ายกันแต่ไม่เหมือน ชื่อ field ของ JSON ต้องมีเครื่องหมายคำพูดคู่ ของ JavaScript ไม่ต้อง layer บนสุดเป็นคนแปลง')}</li>
        </ul>
      </section>

      {/* 06 PURE NODE */}
      <section className="lesson" id="pure-node">
        {head(5)}
        <p>{t('No framework yet. The http module does the HTTP part, and you lay out the layers yourself.', 'ยังไม่มี framework http module ทำส่วน HTTP และเราจัด layer เอง')}</p>
        <Terminal title="project layout">
          <span className="ln t-out">src/</span>
          <span className="ln t-out">├── server.js        <span className="t-comment">native HTTP server setup</span></span>
          <span className="ln t-out">├── router.js        <span className="t-comment">route matching and HTTP handling</span></span>
          <span className="ln t-out">├── services/        <span className="t-comment">business logic, no framework</span></span>
          <span className="ln t-out">└── repositories/    <span className="t-comment">data access (file system or DB)</span></span>
        </Terminal>
        <p>{t('The lecturer built the bottom layer first, with an array standing in for the database. The four functions of a repository are CRUD again.', 'อาจารย์สร้าง layer ล่างสุดก่อน โดยใช้ array แทน database สี่ฟังก์ชันของ repository ก็คือ CRUD อีกครั้ง')}</p>
        <CodeBlock title="repositories/subject-repository.js" code={REPO} />
        <ul>
          <li>{t('There is no auto-generated key yet, so create checks for a duplicate id first and returns false if it exists.', 'ยังไม่มี key ที่สร้างอัตโนมัติ create จึงเช็ค id ซ้ำก่อน ถ้ามีแล้วให้ return false')}</li>
          <li>{t('update and remove use findIndex. A negative index means not found. They return false, or the item, or true. The caller can tell whether it worked.', 'update และ remove ใช้ findIndex ถ้าได้เลขติดลบคือไม่เจอ แล้ว return false, item หรือ true ผู้เรียกจะรู้ว่าสำเร็จไหม')}</li>
          <li>{t('Check the failure first and return early. That style is called fail fast.', 'เช็คกรณีล้มเหลวก่อนแล้ว return ทันที สไตล์นี้เรียกว่า fail fast')}</li>
        </ul>
        {note(Lightbulb, t('Test layer by layer', 'ทดสอบทีละ layer'), 'Test the repository on its own before you write the next layer. Call each function from a test file and print the result. When something breaks later, you already know the lower layer works, so the bug is in the new code.', 'ทดสอบ repository เดี่ยว ๆ ก่อนเขียน layer ถัดไป เรียกแต่ละฟังก์ชันจากไฟล์ทดสอบแล้วพิมพ์ผล ถ้าพังภายหลัง จะรู้ว่า layer ล่างใช้ได้แล้ว บั๊กจึงอยู่ใน code ใหม่', ' tip')}
        <ul>
          <li>{t('At the top, the router maps each method and URL to a service call. Test with Postman: GET /subjects, GET /subjects/INT102, DELETE answers 204 No Content with no body. POST and PUT stay "under construction" until the body is read (next time).', 'ด้านบน router จับคู่แต่ละ method กับ URL ไปยังการเรียก service ทดสอบด้วย Postman: GET /subjects, GET /subjects/INT102, DELETE ตอบ 204 No Content และไม่มี body ส่วน POST กับ PUT ยัง "กำลังสร้าง" จนกว่าจะอ่าน body ได้ (ครั้งถัดไป)')}</li>
        </ul>
      </section>
    </main>
  );
}
