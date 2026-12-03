import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import { PageCalc, EntityDto } from '../components/INT161Visuals';
import { PageFlowDiagram } from '../components/INT161Diagrams';
import { Lightbulb, TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

const MIDDLEWARE = [
  '// middlewares/pagination-middleware.js',
  'export const queryParser = () => (req, res, next) => {',
  '  const query = req.query || {};',
  '  if (query.page == undefined || query.limit == undefined) {',
  '    req.pagination = null; // the client did not ask for pages',
  '    return next();',
  '  }',
  '  const page = Math.max(parseInt(query.page), 1); // never below 1',
  '  const limit = Math.min(parseInt(query.limit), 100); // never above 100',
  '  const offset = (page - 1) * limit;',
  '  req.pagination = { page, limit, offset };',
  '  next();',
  '};',
].join('\n');

const APP = [
  "import { queryParser } from './middlewares/pagination-middleware.js';",
  'const app = express();',
  'app.use(express.json());',
  'app.use(queryParser()); // before the routers',
].join('\n');

const REPO = [
  'const COUNT_ALL = `SELECT COUNT(*) as total FROM ${TABLE_NAME}`;',
  'const FIND_ALL_SQL = `SELECT * FROM ${TABLE_NAME}`;',
  '',
  'async function count() {',
  '  const [[{ total }]] = await db.query(COUNT_ALL);',
  '  return total;',
  '}',
  '',
  'export async function findAll(pagination) {',
  '  if (!pagination) {',
  '    const [rows] = await db.query(FIND_ALL_SQL);',
  '    return rows;',
  '  }',
  "  const SQL = FIND_ALL_SQL + ' LIMIT ? OFFSET ?';",
  '  const { limit, offset } = pagination;',
  '  const [rows] = await db.query(SQL, [limit, offset]);',
  '  rows.totalItems = await count(); // the layers above need it for the metadata',
  '  return rows;',
  '}',
].join('\n');

const RESPONSE = [
  '{',
  '  "success": true,',
  '  "data": [ ... ],',
  '  "pagination": {',
  '    "total": 138,',
  '    "page": 2,',
  '    "limit": 20,',
  '    "totalPages": 7,',
  '    "hasNextPage": true,',
  '    "hasPrevPage": true',
  '  },',
  '  "timestamp": "2026-10-08T15:00:00.000Z"',
  '}',
].join('\n');

const MAPPER = [
  '// mappers/product-mapper.js',
  'export default class ProductMapper {',
  '  static toSummaryDTO(entity) {',
  '    return {',
  '      id: entity.productCode,',
  '      name: entity.productName,',
  '      scale: entity.productScale,',
  '      retailPrice: entity.MSRP,',
  '    };',
  '  }',
  '  static toDetailDTO(entity) {',
  '    const { MSRP, buyPrice, ...data } = entity; // pull out the two we rename',
  '    return { ...data, retailPrice: MSRP, price: buyPrice };',
  '  }',
  "  static map(entity, viewType) {",
  "    return viewType === 'full' ? this.toDetailDTO(entity) : this.toSummaryDTO(entity);",
  '  }',
  '  static maps(entities, viewType) {',
  '    const { totalItems } = entities;',
  '    const dtos = entities.map((e) => this.map(e, viewType));',
  '    if (totalItems) dtos.totalItems = totalItems;',
  '    return dtos;',
  '  }',
  '}',
].join('\n');

const API = [
  '// mappers/api-response.js',
  "import httpStatus from 'http-status';",
  '',
  'export async function apiResponse(res, data, pagination = null, status = httpStatus.OK) {',
  '  if (!pagination) {',
  '    return res.status(status).json({ success: true, data, timestamp: new Date().toISOString() });',
  '  }',
  '  const { limit, page } = pagination;',
  '  const total = data.totalItems;',
  '  return res.status(status).json({',
  '    success: true,',
  '    data,',
  '    pagination: {',
  '      total, page, limit,',
  '      totalPages: Math.ceil(total / limit),',
  '      hasNextPage: page * limit < total,',
  '      hasPrevPage: page > 1,',
  '    },',
  '    timestamp: new Date().toISOString(),',
  '  });',
  '}',
].join('\n');

const ROUTE = [
  '// routes/product-route.js',
  'router.get("/", async (req, res) => {',
  '  const pagination = req.pagination;',
  '  const viewType = req.query.view || "summary";',
  '  const objects = await service.getAllObjects(pagination, viewType);',
  '  apiResponse(res, objects, pagination);',
  '});',
  '',
  'router.get("/:id", async (req, res) => {',
  '  const viewType = req.query.view || "full";',
  '  const object = await service.getObject(req.params.id, viewType);',
  '  apiResponse(res, object);',
  '});',
].join('\n');

export default function INT161_Class8() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[8];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 WHY */}
      <section className="lesson" id="why">
        {head(0)}
        <p>{t('Take an online shop with a hundred million products. If the back end loaded them all and sent them to the front end, it would not survive. So lists come in pages, and the front end asks for the page it wants.', 'ลองนึกถึงร้านค้าออนไลน์ที่มีสินค้าร้อยล้านรายการ ถ้า back end โหลดทั้งหมดแล้วส่งให้ front end จะไม่รอด รายการจึงมาทีละหน้า และ front end ขอหน้าที่ต้องการ')}</p>
        <ul>
          <li>{t('Big responses fill the server memory, load the database, and cannot cross the network quickly.', 'response ใหญ่ทำให้หน่วยความจำของ server เต็ม database ทำงานหนัก และส่งผ่าน network ไม่ทัน')}</li>
          <li>{t('Pages give the client a predictable size. The front end can also guess a sensible page size.', 'หน้าทำให้ client ได้ขนาดที่คาดเดาได้ และ front end เดาขนาดหน้าที่เหมาะสมได้')}</li>
          <li>{t('The front end can only paginate if the back end supports it.', 'front end ทำ pagination ได้ก็ต่อเมื่อ back end รองรับ')}</li>
          <li>{t('There are two approaches: offset-based, which we do, and cursor-based. Cursor is quicker for very deep pages, but it only moves through pages in order, so you cannot jump to page 500. Offset lets you jump anywhere, so we use it.', 'มีสองแบบ: offset-based ที่เราใช้ และ cursor-based แบบ cursor เร็วกว่าสำหรับหน้าลึกมาก แต่ไล่ไปตามลำดับเท่านั้น กระโดดไปหน้า 500 ไม่ได้ ส่วน offset กระโดดได้ เราจึงใช้แบบนี้')}</li>
        </ul>
      </section>

      {/* 02 PARAMS */}
      <section className="lesson" id="params">
        {head(1)}
        <p>{t('The client sends two query parameters, for example GET /api/products?page=2&limit=20.', 'client ส่ง query parameter สองตัว เช่น GET /api/products?page=2&limit=20')}</p>
        <ul>
          <li>{t('page: which page the client wants. limit: how many records per page.', 'page: หน้าที่ client ต้องการ limit: จำนวนรายการต่อหน้า')}</li>
          <li>{t('The back end works out offset: how many records to skip so the right page starts. offset = (page - 1) x limit.', 'back end คำนวณ offset: จำนวนรายการที่ต้องข้ามเพื่อเริ่มหน้าที่ถูกต้อง offset = (page - 1) x limit')}</li>
        </ul>
        <PageCalc en={en} />
        <PageFlowDiagram en={en} />
        <ul>
          <li>{t('Validate the input. Page is at least 1, so 0 or a negative becomes 1. If limit is missing use a default of 20. Cap limit at 100 so nobody asks for a huge page.', 'ตรวจ input page ต้องไม่ต่ำกว่า 1 ถ้าได้ 0 หรือติดลบให้เป็น 1 ถ้าไม่ส่ง limit ใช้ค่าเริ่มต้น 20 จำกัด limit ไม่เกิน 100 เพื่อไม่ให้ใครขอหน้ายักษ์')}</li>
          <li>{t('Read page and limit in one middleware, not in every router.', 'อ่าน page และ limit ใน middleware ตัวเดียว ไม่ต้องอ่านในทุก router')}</li>
        </ul>
        <CodeBlock title="pagination-middleware.js" code={MIDDLEWARE} />
        <CodeBlock title="app.js" code={APP} />
        {note(TriangleAlert, t('Order', 'ลำดับ'), 'app.use(queryParser()) must come before the routers. The routers read req.pagination, and it does not exist yet if the middleware runs after them.', 'app.use(queryParser()) ต้องมาก่อน router เพราะ router อ่าน req.pagination ถ้า middleware ทำงานทีหลังจะยังไม่มีค่า', ' warn')}
      </section>

      {/* 03 SQL */}
      <section className="lesson" id="sql">
        {head(2)}
        <p>{t('Two queries. One fetches the page, one counts everything, so the response can say how many pages exist.', 'สอง query อันหนึ่งดึงหน้านั้น อีกอันนับทั้งหมด เพื่อให้ response บอกได้ว่ามีกี่หน้า')}</p>
        <CodeBlock title="repositories/product-repository.js" code={REPO} />
        <ul>
          <li>{t('LIMIT and OFFSET are placeholders too. Values go in the array: limit first, offset second.', 'LIMIT และ OFFSET ก็เป็น placeholder ค่าอยู่ใน array: limit ก่อน offset ทีหลัง')}</li>
          <li>{t('No pagination object means the client did not ask, so return everything. That is fine for short lists, such as a list of provinces. A big table must never do this.', 'ถ้าไม่มี object pagination แปลว่า client ไม่ได้ขอ ให้ส่งทั้งหมด ใช้ได้กับรายการสั้น เช่น รายชื่อจังหวัด แต่ตารางใหญ่ห้ามทำแบบนี้')}</li>
          <li>{t('Always use prepared statements. This also guards against SQL injection.', 'ใช้ prepared statement เสมอ ช่วยป้องกัน SQL injection ด้วย')}</li>
          <li>{t('If you sort or filter on a column, give it a database index. Without one, a big table gets slow.', 'ถ้าเรียงหรือกรองตามคอลัมน์ไหน ให้ทำ database index ให้คอลัมน์นั้น ถ้าไม่มี ตารางใหญ่จะช้า')}</li>
          <li>{t('The cost of offset: to start at record 10,000 the database still reads past the first 10,000. That is why very deep pages are slow, and cursor pagination exists.', 'ข้อเสียของ offset: เพื่อเริ่มที่รายการ 10,000 database ยังต้องอ่านผ่าน 10,000 รายการแรก หน้าลึกมากจึงช้า และเป็นเหตุผลที่มี cursor pagination')}</li>
        </ul>
      </section>

      {/* 04 RESPONSE */}
      <section className="lesson" id="response">
        {head(3)}
        <p>{t('The front end needs more than data. It needs to know where it is: which page, how many in total, whether there is a next or previous page. That drives the page buttons.', 'front end ต้องการมากกว่าข้อมูล ต้องรู้ว่าอยู่ตรงไหน หน้าไหน มีทั้งหมดกี่รายการ มีหน้าถัดไปหรือก่อนหน้าไหม ซึ่งใช้ควบคุมปุ่มเปลี่ยนหน้า')}</p>
        <CodeBlock title="Response with pages" code={RESPONSE} />
        <ul>
          <li>{t('hasPrevPage false means there is no previous page, so the front end disables Previous. hasNextPage works the same way for Next.', 'hasPrevPage เป็น false แปลว่าไม่มีหน้าก่อนหน้า front end จึงปิดปุ่ม Previous ส่วน hasNextPage ใช้กับ Next แบบเดียวกัน')}</li>
          <li>{t('Keep one shape for every endpoint: success, data, and an optional pagination object. The slide lists totalItems and hasPreviousPage in one outline, and the code uses total and hasPrevPage. The exam spec uses the code names.', 'ใช้รูปแบบเดียวกันทุก endpoint: success, data และ pagination (ถ้ามี) สไลด์หนึ่งแผ่นใช้ชื่อ totalItems และ hasPreviousPage แต่ code ใช้ total และ hasPrevPage ข้อสอบตัวอย่างใช้ชื่อตาม code')}</li>
        </ul>
      </section>

      {/* 05 DTO */}
      <section className="lesson" id="dto">
        {head(4)}
        <p>{t('A table is an entity, and it carries every column. Some columns are only for the database, like last update. Some the front end does not need. Some must never leave, like a password hash. A DTO is the shaped copy you send instead.', 'table คือ entity และมีทุกคอลัมน์ บางคอลัมน์มีไว้ให้ database เช่น last update บางอันที่ front end ไม่ต้องใช้ บางอันห้ามออกเด็ดขาด เช่น password hash DTO คือสำเนาที่ปรับรูปแล้วที่ส่งแทน')}</p>
        <EntityDto en={en} />
        <ul>
          <li>{t('It keeps the API consistent, and separates the API from the database model.', 'ทำให้ API สม่ำเสมอ และแยก API ออกจากโมเดลของ database')}</li>
          <li>{t('It can rename fields. JavaScript and JSON usually use camelCase, but a database column may be snake_case. The back end converts.', 'เปลี่ยนชื่อ field ได้ JavaScript และ JSON มักใช้ camelCase แต่คอลัมน์ใน database อาจเป็น snake_case back end เป็นคนแปลง')}</li>
          <li>{t('It can combine entities: a customer with their orders in one response, so the front end makes one call instead of two.', 'รวมหลาย entity ได้ เช่น customer พร้อม order ใน response เดียว front end เรียกครั้งเดียวแทนที่จะสองครั้ง')}</li>
          <li>{t('It works both ways. For a request, accept only the fields you need, not every column of the entity.', 'ใช้ได้ทั้งสองทาง สำหรับ request ให้รับเฉพาะ field ที่จำเป็น ไม่ใช่ทุกคอลัมน์ของ entity')}</li>
        </ul>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>Summary</h4>
            <p>{t('A few fields, for a list. A product list needs the name and the price, not the long description.', 'ไม่กี่ field สำหรับรายการ รายการสินค้าต้องการชื่อและราคา ไม่ใช่คำอธิบายยาว')}</p>
          </div>
          <div className="compare-card">
            <h4>Detail</h4>
            <p>{t('Everything, for one item. It is shown when the user clicks into a product.', 'ครบทุกอย่างสำหรับรายการเดียว แสดงเมื่อผู้ใช้คลิกเข้าไปดูสินค้า')}</p>
          </div>
        </div>
        {note(Lightbulb, t('Where to map', 'จะ map ที่ไหน'), 'Do it in the service layer or the controller, either works. JavaScript makes it easy to drop or add fields. Even so, put the logic in a reusable class instead of writing it inline on every endpoint.', 'ทำที่ service layer หรือ controller ก็ได้ JavaScript ตัดหรือเพิ่ม field ได้ง่าย แต่ก็ควรเขียนไว้ใน class ที่ใช้ซ้ำได้ ไม่ใช่เขียนแทรกทุก endpoint', ' tip')}
      </section>

      {/* 06 MAPPER */}
      <section className="lesson" id="mapper">
        {head(5)}
        <p>{t('One mapper per entity. A product gets a product mapper, a customer gets a customer mapper. They are not one general class.', 'หนึ่ง mapper ต่อหนึ่ง entity product มี product mapper customer มี customer mapper ไม่ใช่ class กลางตัวเดียว')}</p>
        <CodeBlock title="mappers/product-mapper.js" code={MAPPER} />
        <ul>
          <li>{t('The client chooses the view with a query parameter, ?view=full. The default for a list is summary. The default for one item is full.', 'client เลือก view ด้วย query parameter ?view=full ค่าเริ่มต้นของรายการคือ summary ค่าเริ่มต้นของรายการเดียวคือ full')}</li>
          <li>{t('maps loops over the entities and keeps the totalItems that the repository attached.', 'maps วนทุก entity และเก็บ totalItems ที่ repository แนบมาไว้')}</li>
        </ul>
        <p>{t('The last step is one function that builds the whole JSON, so every endpoint looks the same.', 'ขั้นสุดท้ายคือฟังก์ชันเดียวที่สร้าง JSON ทั้งก้อน ทุก endpoint จึงหน้าตาเหมือนกัน')}</p>
        <CodeBlock title="mappers/api-response.js" code={API} />
        <CodeBlock title="routes/product-route.js" code={ROUTE} />
        <ul>
          <li>{t('The router does not build JSON itself. It hands the result and the pagination to apiResponse, which writes the response with or without page metadata.', 'router ไม่สร้าง JSON เอง แต่ส่งผลลัพธ์และ pagination ให้ apiResponse ซึ่งเขียน response ทั้งแบบมีและไม่มี metadata ของหน้า')}</li>
          <li>{t('Because everything goes through that one function, the JSON is guaranteed to be consistent.', 'เพราะทุกอย่างผ่านฟังก์ชันเดียว JSON จึงสม่ำเสมอแน่นอน')}</li>
          <li>{t('Check it in the browser or Postman: page 3 with limit 3 shows hasNextPage and hasPrevPage true. Ask for a bigger limit and the number of pages drops.', 'ลองใน browser หรือ Postman: page 3 กับ limit 3 จะได้ hasNextPage และ hasPrevPage เป็น true ขอ limit ใหญ่ขึ้น จำนวนหน้าจะลดลง')}</li>
        </ul>
      </section>
    </main>
  );
}
