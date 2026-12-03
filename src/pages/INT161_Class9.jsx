import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { ScoreBoard } from '../components/INT161Visuals';
import { Lightbulb, TriangleAlert, ClipboardCheck } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

const IDENTITY = [
  "const STUDENT_ID = 'YOUR_STUDENT_ID';",
  '',
  '// every route lives under /api/<your id>/...',
  "app.get(`/api/${STUDENT_ID}/student-info`, (req, res) => {",
  '  res.status(200).json({',
  '    success: true,',
  "    data: { studentId: STUDENT_ID, name: 'YOUR_NAME', secretKey: 'YOUR_SECRET_KEY' },",
  '    timestamp: new Date().toISOString(),',
  '  });',
  '});',
].join('\n');

const LIST = [
  '{',
  '  "success": true,',
  '  "data": [',
  '    { "id": 1, "sku": "APL-IP15PM-256-NT", "name": "iPhone 15 Pro Max",',
  '      "brandId": 1, "category": "FLAGSHIP", "price": 48900.00, "status": "AVAILABLE" }',
  '  ],',
  '  "pagination": {',
  '    "total": 75, "page": 1, "limit": 10, "totalPages": 8,',
  '    "hasNextPage": true, "hasPrevPage": false',
  '  },',
  '  "timestamp": "2026-10-08T15:00:00.000Z"',
  '}',
].join('\n');

const POST_BODY = [
  '{',
  '  "sku": "TEST-SKU-999", "name": "Test Phone 2026", "brand_id": 1,',
  '  "category": "FLAGSHIP", "price": 29900.00, "ram_gb": 8, "storage_gb": 256,',
  '  "color": "Black", "stock_quantity": 10, "status": "AVAILABLE",',
  '  "release_date": "2026-01-01"',
  '}',
].join('\n');

export default function INT161_Class9() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[9];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const map = [
    ['Identity endpoint', 'Class 5: a route that returns JSON.'],
    ['Brands GET', 'Classes 4 and 6: repository, service, route; 404 when missing.'],
    ['Products list', 'Class 8: page, limit, offset, summary DTO and metadata.'],
    ['Product detail', 'Class 8: detail DTO. A join brings in the brand name.'],
    ['POST with duplicate SKU', 'Class 7: duplicate entry becomes 409.'],
    ['PUT and DELETE', 'Classes 4 and 6: 200 or 204, and 404 when missing.'],
  ];

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 FORMAT */}
      <section className="lesson" id="format">
        {head(0)}
        <p>{t('The lecturer called it a fire drill. It is relaxed while you practise, but the real thing feels different. The point is to know steps 1, 2, 3 before it counts.', 'อาจารย์เรียกว่าซ้อมหนีไฟ ตอนซ้อมสบาย แต่ของจริงรู้สึกต่างกัน เป้าหมายคือให้รู้ขั้นตอน 1, 2, 3 ก่อนที่จะนับคะแนนจริง')}</p>
        <ul>
          <li>{t('You get an individual spec, a markdown file, and a project template. The spec carries your own student ID and a secret key, so the checker can tell whose work it is.', 'คุณจะได้ใบงานเฉพาะบุคคล เป็นไฟล์ markdown และ project template ใบงานมีรหัสนักศึกษาและ secret key ของคุณ เพื่อให้ตัวตรวจรู้ว่าเป็นงานของใคร')}</li>
          <li>{t('The practical is a program that must work. Open the spec in preview mode and read all of it first. An endpoint that does not match the spec earns nothing.', 'สอบปฏิบัติคือโปรแกรมที่ต้องทำงานได้ เปิดใบงานโหมด preview และอ่านให้ครบก่อน endpoint ที่ไม่ตรงตามใบงานจะไม่ได้คะแนน')}</li>
          <li>{t('The exam is offline. You may run npm install once, while online. After that, switch the network off. Turning it back on counts as cheating.', 'ข้อสอบเป็นแบบ offline รัน npm install ได้ครั้งเดียวตอนที่ยังออนไลน์ หลังจากนั้นให้ปิดเน็ต ถ้าเปิดกลับมาถือว่าทุจริต')}</li>
          <li>{t('A checker runs on your own machine and prints a score, so you know where you stand before you hand in.', 'ตัวตรวจรันบนเครื่องคุณเองและพิมพ์คะแนน คุณจึงรู้ผลก่อนส่ง')}</li>
        </ul>
        {note(Lightbulb, t('Sample case', 'กรณีตัวอย่าง'), 'The practice system was Mobile Phone Distributor: brands and products, one to many. On exam day the topic may differ, but the lecturer expects it to stay at two tables with one one-to-many link.', 'ระบบตัวอย่างคือ Mobile Phone Distributor: brands กับ products แบบ one to many วันสอบหัวข้ออาจต่างไป แต่อาจารย์คาดว่ายังเป็นสองตารางและมี one to many หนึ่งเส้น', ' tip')}
      </section>

      {/* 02 SETUP */}
      <section className="lesson" id="setup">
        {head(1)}
        <p>{t('Step one is getting the database. You will be given a SQL file that creates the database and fills it. If you cannot run that script, you cannot take the exam.', 'ขั้นแรกคือได้ database คุณจะได้ไฟล์ SQL ที่สร้างและใส่ข้อมูลให้ ถ้ารันสคริปต์นี้ไม่ได้ ก็สอบไม่ได้')}</p>
        <Terminal title="import the database">
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">mysql -u root -p &lt; database/init-database.sql</span></span>
        </Terminal>
        <ul>
          <li>{t('If the mysql command is not found, MySQL is not on your PATH. Either add its bin folder to PATH, or skip the command line.', 'ถ้าไม่เจอคำสั่ง mysql แปลว่า MySQL ไม่อยู่ใน PATH เพิ่มโฟลเดอร์ bin ใน PATH หรือข้ามการใช้ command line')}</li>
          <li>{t('The reliable way in the IDE: create a data source, right click it, Run SQL Script, pick the file, then refresh. You should see the mobile_distributor database with its two tables.', 'วิธีที่เชื่อถือได้ใน IDE: สร้าง data source คลิกขวา Run SQL Script เลือกไฟล์ แล้ว refresh จะเห็น database mobile_distributor พร้อมสองตาราง')}</li>
          <li>{t('Create the data source before the exam, because on the day you may have no connection set up.', 'สร้าง data source ไว้ก่อนวันสอบ เพราะวันนั้นอาจยังไม่มี connection')}</li>
          <li>{t('Set the connection in src/configs/db-config.js to match your machine, with database mobile_distributor.', 'ตั้งค่า connection ใน src/configs/db-config.js ให้ตรงกับเครื่อง โดยใช้ database mobile_distributor')}</li>
          <li>{t('Unzip the project and check that the folder is not nested twice.', 'แตก zip ของโปรเจกต์และเช็คว่าโฟลเดอร์ไม่ซ้อนกันสองชั้น')}</li>
        </ul>
        <p>{t('Step two: put your student ID in app.js, and mount every route under /api/your-id.', 'ขั้นที่สอง: ใส่รหัสนักศึกษาใน app.js และวางทุก route ภายใต้ /api/รหัสของคุณ')}</p>
        <CodeBlock title="src/app.js" code={IDENTITY} />
        <ul>
          <li>{t('If the base path is wrong, the checker cannot reach your routes and every test fails.', 'ถ้า base path ผิด ตัวตรวจจะเข้า route ของคุณไม่ได้และทุกข้อไม่ผ่าน')}</li>
          <li>{t('The checker compares your ID and secret key against its own table. A wrong value counts as wrong.', 'ตัวตรวจเทียบรหัสและ secret key กับตารางของมัน ค่าที่ผิดนับว่าผิด')}</li>
        </ul>
        {note(TriangleAlert, t('Placeholders', 'ค่าแทน'), 'The code here uses YOUR_STUDENT_ID and YOUR_SECRET_KEY. Your real ID and key come from your own spec. They are personal, so never copy another student\'s.', 'code ตรงนี้ใช้ YOUR_STUDENT_ID และ YOUR_SECRET_KEY รหัสและ key จริงอยู่ในใบงานของคุณ เป็นข้อมูลเฉพาะบุคคล ห้ามใช้ของคนอื่น', ' warn')}
      </section>

      {/* 03 ENDPOINTS */}
      <section className="lesson" id="endpoints">
        {head(2)}
        <p>{t('Everything you need was taught. Here is where each piece of the spec came from.', 'ทุกอย่างที่ต้องใช้สอนมาแล้ว นี่คือที่มาของแต่ละส่วนในใบงาน')}</p>
        <div className="compare-grid" style={grid(250)}>
          {map.map(([name, from]) => (
            <div className="compare-card" key={name}>
              <h4>{name}</h4>
              <p>{from}</p>
            </div>
          ))}
        </div>
        <ul>
          <li>{t('Identity: GET /api/id/student-info. Status 200 with success, data (studentId, name, secretKey) and a timestamp.', 'ยืนยันตัวตน: GET /api/id/student-info ตอบ 200 พร้อม success, data (studentId, name, secretKey) และ timestamp')}</li>
          <li>{t('Brands: GET /brands returns a list, GET /brands/:id returns one, or 404 if it does not exist. Each brand has id, name, country_of_origin, website, is_active and created_at, which already match the table.', 'Brands: GET /brands ได้รายการ GET /brands/:id ได้หนึ่งรายการ หรือ 404 ถ้าไม่มี แต่ละ brand มี id, name, country_of_origin, website, is_active และ created_at ซึ่งตรงกับ table อยู่แล้ว')}</li>
          <li>{t('Products list: GET /products with page (default 1) and limit. Summary DTO only: id, sku, name, brandId, category, price, status.', 'รายการสินค้า: GET /products พร้อม page (ค่าเริ่มต้น 1) และ limit ใช้ summary DTO เท่านั้น: id, sku, name, brandId, category, price, status')}</li>
        </ul>
        <CodeBlock title="Products list response" code={LIST} />
        <ul>
          <li>{t('Product detail: the summary fields plus brandName, ramGb, storageGb, color, stockQuantity and releaseDate. brandName lives in the other table, so you need a join. 404 if missing.', 'รายละเอียดสินค้า: field ของ summary บวก brandName, ramGb, storageGb, color, stockQuantity และ releaseDate brandName อยู่ในอีกตาราง จึงต้อง join ถ้าไม่มี ตอบ 404')}</li>
          <li>{t('POST /products: 201 when saved, 409 when the SKU already exists. The request body uses snake_case names, so the DTO work goes both ways.', 'POST /products: 201 เมื่อบันทึกสำเร็จ 409 เมื่อ SKU ซ้ำ request body ใช้ชื่อแบบ snake_case การทำ DTO จึงไปทั้งสองทาง')}</li>
          <li>{t('PUT /products/:id: 200 when updated, 404 when the id does not exist.', 'PUT /products/:id: 200 เมื่ออัปเดตได้ 404 เมื่อไม่มี id นั้น')}</li>
          <li>{t('DELETE /products/:id: 204 with no body, or 404 when the id does not exist.', 'DELETE /products/:id: 204 และไม่มี body หรือ 404 เมื่อไม่มี id นั้น')}</li>
        </ul>
        <CodeBlock title="POST /products request body" code={POST_BODY} />
        <p>{t('Tick the endpoints that pass to tally the itemized points.', 'ติ๊กข้อที่ผ่านเพื่อรวมคะแนนที่ระบุรายข้อ')}</p>
        <ScoreBoard en={en} />
      </section>

      {/* 04 SELF-TEST */}
      <section className="lesson" id="self-test">
        {head(3)}
        <p>{t('Run your server on port 3000, then run the checker in a second terminal, with your own ID.', 'รัน server ที่ port 3000 แล้วรันตัวตรวจในอีก terminal โดยใส่รหัสของคุณเอง')}</p>
        <Terminal title="two terminals">
          <span className="ln t-comment"># terminal 1</span>
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">npm start</span></span>
          <span className="ln t-comment"># terminal 2</span>
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">node tests/test-runner.mjs YOUR_STUDENT_ID</span></span>
        </Terminal>
        <ul>
          <li>{t('The checker uses the same test file for everyone, but calls the endpoints of the ID you give it.', 'ตัวตรวจใช้ไฟล์ทดสอบเดียวกันทุกคน แต่เรียก endpoint ของรหัสที่คุณใส่')}</li>
          <li>{t('It prints the result of every question and the total. Each question scores on its own, so a project that does only part of the spec still earns points.', 'พิมพ์ผลของทุกข้อและคะแนนรวม แต่ละข้อให้คะแนนแยกกัน โปรเจกต์ที่ทำได้เพียงบางส่วนก็ยังได้คะแนน')}</li>
          <li>{t('A failing test prints a Reason, such as expected 200 and got 404. Read it, check the status code and the fields in the body, fix one thing, run again.', 'ข้อที่ไม่ผ่านจะพิมพ์ Reason เช่น expected 200 แต่ได้ 404 อ่านแล้วเช็ค status code และ field ใน body แก้ทีละอย่างแล้วรันใหม่')}</li>
          <li>{t('Short on time? Start with question one. It is one small route worth 10 points.', 'เวลาไม่พอ เริ่มจากข้อ 1 เป็น route เล็ก ๆ ที่ได้ 10 คะแนน')}</li>
        </ul>
        {note(Lightbulb, t('Order of work', 'ลำดับการทำงาน'), 'Do one layer at a time and test as you go, as in class 6. Then the checker only confirms what you already know.', 'ทำทีละ layer และทดสอบไปเรื่อย ๆ เหมือนคลาส 6 ตัวตรวจจะแค่ยืนยันสิ่งที่คุณรู้อยู่แล้ว', ' tip')}
      </section>

      {/* 05 SUBMIT */}
      <section className="lesson" id="submit">
        {head(4)}
        <p>{t('Check these before you submit.', 'เช็คสิ่งเหล่านี้ก่อนส่ง')}</p>
        <ol>
          <li>{t('app.js has your own student ID.', 'app.js มีรหัสนักศึกษาของคุณเอง')}</li>
          <li>{t('The identity endpoint returns your name and your secret key.', 'endpoint ยืนยันตัวตนตอบชื่อและ secret key ของคุณ')}</li>
          <li>{t('The checker passes every case it can on your machine.', 'ตัวตรวจผ่านทุกข้อเท่าที่ทำได้บนเครื่องคุณ')}</li>
          <li>{t('Zip only the work folder, with node_modules deleted, and name it your-id_exam.zip.', 'บีบอัดเฉพาะโฟลเดอร์งาน ลบ node_modules ออก และตั้งชื่อ รหัสของคุณ_exam.zip')}</li>
        </ol>
        {note(ClipboardCheck, t('Practice run', 'ซ้อมจริง'), 'In class the practice was not submitted for real. If you are unsure, you have two weeks to rehearse the whole thing. Go in order: import the database, set the ID, build, run the checker, zip.', 'ในคลาสไม่ได้ส่งจริง ถ้าไม่มั่นใจ มีเวลาสองสัปดาห์ให้ซ้อมทั้งกระบวนการ ทำตามลำดับ: นำเข้า database, ตั้งรหัส, สร้าง, รันตัวตรวจ, zip', '')}
      </section>
    </main>
  );
}
