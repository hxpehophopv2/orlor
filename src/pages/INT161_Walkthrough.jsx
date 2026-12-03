import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161_WALKTHROUGH } from '../data/int161';
import { rich161 } from '../components/Gloss';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { Lightbulb, TriangleAlert, ClipboardCheck } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

// Example person only. The reader swaps in their own name, ID and key from their spec.
const START_SCRIPT = [
  '"scripts": {',
  '  "start": "node src/app.js"',
  '},',
].join('\n');

const DB_CONFIG = [
  '// 67000000000 - Somchai Jaidee',
  "import mysql from 'mysql2/promise'",
  '',
  'const db = mysql.createPool({',
  "    host: 'localhost',",
  "    user: 'root',",
  "    password: 'your-mysql-password',",
  "    database: 'mobile_distributor',",
  "    dateStrings: ['DATE'], // release_date stays '2023-09-22', no timezone shift",
  '})',
  'export default db',
].join('\n');

const APP = [
  '// 67000000000 - Somchai Jaidee',
  "import express from 'express'",
  "import brandRouter from './routes-$id/brand-route.js'",
  "import productRouter from './routes-$id/product-route.js'",
  "import { errorHandler } from './middlewares-$id/error-middleware.js'",
  '',
  "const STUDENT_ID = '67000000000'",
  'const app = express()',
  'app.use(express.json())',
  '',
  'app.get(`/api/${STUDENT_ID}/student-info`, (req, res) => {',
  '    res.status(200).json({',
  '        success: true,',
  "        data: { studentId: STUDENT_ID, name: 'Somchai Jaidee', secretKey: 'AB12cd' },",
  '        timestamp: new Date().toISOString(),',
  '    })',
  '})',
  'app.use(`/api/${STUDENT_ID}/brands`, brandRouter)',
  'app.use(`/api/${STUDENT_ID}/products`, productRouter)',
  '',
  'app.use(errorHandler) // after the routers, before listen',
  'app.listen(3000, () => console.log(\'listening on port 3000\'))',
].join('\n');

const ERROR_MW = [
  '// 67000000000 - Somchai Jaidee',
  'export class AppError extends Error {',
  '    constructor(statusCode, message) {',
  '        super(message)',
  '        this.statusCode = statusCode',
  '    }',
  '}',
  '',
  'export const errorHandler = (err, req, res, next) => {',
  "    const status = err.code === 'ER_DUP_ENTRY' ? 409 : err.statusCode || 500",
  '    res.status(status).json({',
  '        success: false,',
  '        error: { message: err.message },',
  '        timestamp: new Date().toISOString(),',
  '    })',
  '}',
].join('\n');

const BRAND_REPO = [
  '// 67000000000 - Somchai Jaidee',
  "import db from '../configs-$id/db-config.js'",
  '',
  "const FIND_ALL_SQL = 'SELECT * FROM brands'",
  "const FIND_ONE_SQL = 'SELECT * FROM brands WHERE id = ?'",
  '',
  'export async function findAll() {',
  '    const [rows] = await db.query(FIND_ALL_SQL)',
  '    return rows',
  '}',
  '',
  'export async function findOne(id) {',
  '    const [rows] = await db.query(FIND_ONE_SQL, [id])',
  '    return rows[0] ?? null // null, not a throw: the route decides it is a 404',
  '}',
].join('\n');

const BRAND_ROUTE = [
  '// 67000000000 - Somchai Jaidee',
  "import * as repo from '../repositories-$id/brand-repository.js'",
  "import { apiResponse } from '../mappers-$id/api-response.js'",
  "import { AppError } from '../middlewares-$id/error-middleware.js'",
  "import express from 'express'",
  '',
  'const router = express.Router()',
  '',
  "router.get('/', async (req, res) => {",
  '    await apiResponse(res, await repo.findAll())',
  '})',
  '',
  "router.get('/:id', async (req, res) => {",
  '    const brand = await repo.findOne(req.params.id)',
  '    if (!brand) throw new AppError(404, `Brand ${req.params.id} not found`)',
  '    await apiResponse(res, brand)',
  '})',
  '',
  'export default router',
].join('\n');

const API_RESPONSE = [
  '// in both success() and paginate(), add one line after `data`:',
  '        timestamp: new Date().toISOString(),',
].join('\n');

const PAGINATION = [
  '// 67000000000 - Somchai Jaidee',
  'export const queryParser = () => (req, res, next) => {',
  '    const page = Math.max(parseInt(req.query.page) || 1, 1)',
  '    const limit = Math.min(Math.max(parseInt(req.query.limit) || 10, 1), 100)',
  '    req.pagination = { page, limit, offset: (page - 1) * limit } // times limit, not the raw string',
  '    next()',
  '}',
].join('\n');

const MAPPER = [
  '// 67000000000 - Somchai Jaidee',
  'export default class EntityDtoMapper {',
  '    static toSummaryDTO(e) {',
  '        return {',
  '            id: e.id, sku: e.sku, name: e.name, brandId: e.brand_id,',
  '            category: e.category, price: Number(e.price), status: e.status,',
  '        }',
  '    }',
  '    static toDetailDTO(e) {',
  '        return {',
  '            ...this.toSummaryDTO(e),',
  '            brandName: e.brand_name, ramGb: e.ram_gb, storageGb: e.storage_gb,',
  '            color: e.color, stockQuantity: e.stock_quantity, releaseDate: e.release_date,',
  '        }',
  '    }',
  '    static map(entity, viewType) {',
  "        return viewType == 'summary' ? this.toSummaryDTO(entity) : this.toDetailDTO(entity)",
  '    }',
  '    static maps(entities, viewType) {',
  '        const { totalItems } = entities',
  '        const out = entities.map(item => this.map(item, viewType))',
  '        out.totalItems = totalItems // apiResponse reads the total from here',
  '        return out',
  '    }',
  '}',
].join('\n');

const PRODUCT_REPO = [
  '// 67000000000 - Somchai Jaidee',
  "import db from '../configs-$id/db-config.js'",
  '',
  "const FIND_ALL_SQL = 'SELECT * FROM products LIMIT ? OFFSET ?'",
  "const COUNT_SQL = 'SELECT COUNT(*) AS total FROM products'",
  'const FIND_ONE_SQL = `SELECT p.*, b.name AS brand_name',
  '    FROM products p JOIN brands b ON b.id = p.brand_id WHERE p.id = ?`',
  "const FIND_SKU_SQL = 'SELECT id FROM products WHERE sku = ?'",
  "const CREATE_SQL = 'INSERT INTO products SET ?'",
  "const UPDATE_SQL = 'UPDATE products SET ? WHERE id = ?'",
  "const REMOVE_SQL = 'DELETE FROM products WHERE id = ?'",
  '',
  'export async function findAll({ limit, offset }) {',
  '    const [rows] = await db.query(FIND_ALL_SQL, [limit, offset])',
  '    const [[{ total }]] = await db.query(COUNT_SQL)',
  '    rows.totalItems = total',
  '    return rows',
  '}',
  '',
  'export async function findOne(id) {',
  '    const [rows] = await db.query(FIND_ONE_SQL, [id])',
  '    return rows[0] ?? null',
  '}',
  '',
  'export async function create(data) {',
  '    const [dup] = await db.query(FIND_SKU_SQL, [data.sku])',
  '    if (dup.length) return null // SKU already exists, the route answers 409',
  '    const [result] = await db.query(CREATE_SQL, [data])',
  '    return findOne(result.insertId)',
  '}',
  '',
  'export async function update(id, data) {',
  '    const [result] = await db.query(UPDATE_SQL, [data, id])',
  '    return result.affectedRows ? findOne(id) : null',
  '}',
  '',
  'export async function remove(id) {',
  '    const [result] = await db.query(REMOVE_SQL, [id])',
  '    return result.affectedRows > 0',
  '}',
].join('\n');

const PRODUCT_SERVICE = [
  '// 67000000000 - Somchai Jaidee',
  "import * as repo from '../repositories-$id/product-repository.js'",
  "import mapper from '../mappers-$id/entity-dto-mapper.js'",
  '',
  'const detail = (row) => row && mapper.map(row, \'full\') // null stays null',
  '',
  'export async function getAllObjects(pagination) {',
  "    return mapper.maps(await repo.findAll(pagination), 'summary')",
  '}',
  'export async function getObject(id) { return detail(await repo.findOne(id)) }',
  'export async function createObject(data) { return detail(await repo.create(data)) }',
  'export async function updateObject(id, data) { return detail(await repo.update(id, data)) }',
  'export async function removeObject(id) { return repo.remove(id) }',
].join('\n');

const PRODUCT_ROUTE = [
  '// 67000000000 - Somchai Jaidee',
  "import * as service from '../services-$id/product-service.js'",
  "import { apiResponse } from '../mappers-$id/api-response.js'",
  "import { queryParser } from '../middlewares-$id/pagination-middleware.js'",
  "import { AppError } from '../middlewares-$id/error-middleware.js'",
  "import httpStatus from 'http-status'",
  "import express from 'express'",
  '',
  'const router = express.Router()',
  'const notFound = (id) => new AppError(404, `Product ${id} not found`)',
  '',
  "router.get('/', queryParser(), async (req, res) => {",
  '    const data = await service.getAllObjects(req.pagination)',
  '    await apiResponse(res, data, req.pagination)',
  '})',
  '',
  "router.get('/:id', async (req, res) => {",
  '    const data = await service.getObject(req.params.id)',
  '    if (!data) throw notFound(req.params.id)',
  '    await apiResponse(res, data)',
  '})',
  '',
  "router.post('/', async (req, res) => {",
  '    const data = await service.createObject(req.body)',
  "    if (!data) throw new AppError(409, 'SKU already exists')",
  '    await apiResponse(res, data, null, httpStatus.CREATED)',
  '})',
  '',
  "router.put('/:id', async (req, res) => {",
  '    const data = await service.updateObject(req.params.id, req.body)',
  '    if (!data) throw notFound(req.params.id)',
  '    await apiResponse(res, data)',
  '})',
  '',
  "router.delete('/:id', async (req, res) => {",
  '    if (!await service.removeObject(req.params.id)) throw notFound(req.params.id)',
  '    res.status(httpStatus.NO_CONTENT).end()',
  '})',
  '',
  'export default router',
].join('\n');

const TEST_SERVICE = [
  "import * as service from './services-$id/product-service.js'",
  '',
  'console.log(await service.getObject(1))',
  'console.log(await service.getObject(99999)) // null, no crash',
  'process.exit() // the pool keeps Node alive otherwise',
].join('\n');

const HTTP_FILE = [
  '@base = http://localhost:3000/api/67000000000',
  '',
  '### student-info: 200',
  'GET {{base}}/student-info',
  '',
  '### brands: 200',
  'GET {{base}}/brands',
  '',
  '### brand 99999: 404',
  'GET {{base}}/brands/99999',
  '',
  '### products page 1: 200 with pagination',
  'GET {{base}}/products?page=1&limit=10',
  '',
  '### product detail: 200, then 404 for id 99999',
  'GET {{base}}/products/1',
  '',
  '### create: 201 the first time, 409 the second',
  'POST {{base}}/products',
  'Content-Type: application/json',
  '',
  '{ "sku": "TEST-SKU-999", "name": "Test Phone 2026", "brand_id": 1, "category": "FLAGSHIP",',
  '  "price": 29900.00, "ram_gb": 8, "storage_gb": 256, "color": "Black",',
  '  "stock_quantity": 10, "status": "AVAILABLE", "release_date": "2026-01-01" }',
  '',
  '### update: 200, 404 for a missing id',
  'PUT {{base}}/products/1',
  'Content-Type: application/json',
  '',
  '{ "price": 31900.00 }',
  '',
  '### delete: 204, 404 the second time',
  'DELETE {{base}}/products/76',
];

export default function INT161_Walkthrough() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161_WALKTHROUGH;
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const tour = [
    ['app.js', 'Starts the server. Mounts one router at "/". Has an empty error handler. You rewrite it.', 'เริ่ม server mount router ตัวเดียวที่ "/" และมี error handler ว่าง ๆ คุณต้องเขียนใหม่'],
    ['configs-$id/db-config.js', 'The MySQL pool. Every value is a placeholder.', 'MySQL pool ทุกค่าเป็นค่าแทน'],
    ['routes-$id/route.js', 'One generic router that returns placeholder text. Copy it per resource.', 'router กลางตัวเดียวที่ตอบข้อความแทน copy ไปทำทีละ resource'],
    ['services-$id/service.js', 'Calls the repository and the mapper. Has bugs with null.', 'เรียก repository กับ mapper มีบั๊กตอนเจอ null'],
    ['repositories-$id/repository.js', 'Generic SQL with table-name placeholders. Never returns 404 on update or delete.', 'SQL กลางที่ใช้ชื่อ table แทน update กับ delete ไม่เคยให้ 404'],
    ['mappers-$id/', 'api-response.js wraps the JSON. entity-dto-mapper.js is written for another database.', 'api-response.js ห่อ JSON ส่วน entity-dto-mapper.js เขียนไว้สำหรับอีก database'],
    ['middlewares-$id/pagination-middleware.js', 'Reads page and limit. The offset math is wrong.', 'อ่าน page กับ limit คำนวณ offset ผิด'],
    ['test-service.js', 'A scratch file to try the service without HTTP. Its import path is broken.', 'ไฟล์ลองเรียก service โดยไม่ผ่าน HTTP path ที่ import ใช้ไม่ได้'],
  ];

  const order = [
    ['1. student-info', 'app.js', '10 pts. 200 with your name and key. Takes five minutes.', '10 คะแนน ตอบ 200 พร้อมชื่อและ key ใช้เวลาห้านาที'],
    ['2. Brands', 'brand-repository, brand-route', 'GET list and GET one. 404 when missing.', 'GET รายการและ GET หนึ่งรายการ 404 เมื่อไม่มี'],
    ['3. Products list', 'pagination, repository, mapper, service, route', '30 pts, the biggest. Summary DTO and the pagination block.', '30 คะแนน มากที่สุด ใช้ summary DTO และ block pagination'],
    ['4. Product detail', 'repository (JOIN), mapper', '200 or 404. brandName comes from the join.', '200 หรือ 404 brandName มาจาก join'],
    ['5. POST', 'repository, route', '201 saved, 409 when the SKU exists.', '201 เมื่อบันทึกได้ 409 เมื่อ SKU ซ้ำ'],
    ['6. PUT and DELETE', 'repository, route', 'PUT 200, DELETE 204 with no body, 404 for both when missing.', 'PUT 200, DELETE 204 ไม่มี body ทั้งคู่ 404 เมื่อไม่มี'],
  ];

  const stuck = [
    ['Server starts, request never answers', 'An error was swallowed. Is app.use(errorHandler) in app.js? Is it before listen?', 'error ถูกกลืน app.use(errorHandler) อยู่ใน app.js ไหม อยู่ก่อน listen หรือเปล่า'],
    ['Cannot find module', 'A wrong import path. The folder names keep their $id suffix, so copy them exactly.', 'path ที่ import ผิด ชื่อโฟลเดอร์ยังมี $id ต่อท้าย ให้พิมพ์ตรงตามเดิม'],
    ['Table does not exist', 'The table names in this page (brands, products) are a guess. Read them in the IDE data source and match.', 'ชื่อ table ในหน้านี้ (brands, products) เป็นการเดา ดูชื่อจริงใน data source ของ IDE แล้วแก้ให้ตรง'],
    ['Price comes back as a string', 'MySQL sends DECIMAL as text. The mapper wraps it in Number().', 'MySQL ส่ง DECIMAL เป็นข้อความ mapper ครอบด้วย Number()'],
    ['Page 2 shows the wrong rows', 'The offset used the raw string. Use the pagination middleware from this page.', 'offset ใช้ string ดิบ ให้ใช้ pagination middleware ในหน้านี้'],
  ];

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 OPEN */}
      <section className="lesson" id="open">
        {head(0)}
        <p>{t('The lecturer gives you a project template next to your spec. This class walks it from the first click to the zip. The person in every example, Somchai Jaidee, ID 67000000000, key AB12cd, is made up.', 'อาจารย์ให้ project template มาพร้อมใบงาน คลาสนี้พาเดินตั้งแต่เปิดโปรเจกต์ถึง zip คนในทุกตัวอย่าง คือ Somchai Jaidee รหัส 67000000000 key AB12cd เป็นคนสมมติ')}</p>
        {note(TriangleAlert, t('Swap in yours', 'ใส่ของคุณ'), 'Wherever you see Somchai Jaidee, 67000000000 or AB12cd, use the name, ID and secret key from your own spec. Three places: the header comment on the first line of every file ({student-id} - {student-name}), STUDENT_ID in app.js, and name and secretKey in the student-info route.', 'ที่ไหนก็ตามที่เห็น Somchai Jaidee, 67000000000 หรือ AB12cd ให้ใช้ชื่อ รหัส และ secret key จากใบงานของคุณเอง มีสามจุด: comment บรรทัดแรกของทุกไฟล์ ({student-id} - {student-name}), STUDENT_ID ใน app.js, และ name กับ secretKey ใน route student-info', ' warn')}
        <ol>
          <li>{t('Unzip the template. Check that you do not end up with a folder inside a folder of the same name.', 'แตก zip ของ template เช็คว่าไม่ได้โฟลเดอร์ซ้อนโฟลเดอร์ชื่อเดียวกัน')}</li>
          <li>{t('Open the inner folder, the one holding package.json, as the project in your IDE.', 'เปิดโฟลเดอร์ชั้นใน ที่มี package.json เป็นโปรเจกต์ใน IDE')}</li>
          <li>{t('Import the database from your SQL file. Section 2 shows how in VS Code.', 'นำเข้า database จากไฟล์ SQL ของคุณ หัวข้อ 2 บอกวิธีใน VS Code')}</li>
          <li>{t('Run npm install once, while the network is still on. Then turn the network off.', 'รัน npm install ครั้งเดียวตอนที่ยังมีเน็ต แล้วปิดเน็ต')}</li>
          <li>{t('Open your spec in preview mode and read all of it before writing a line.', 'เปิดใบงานโหมด preview และอ่านให้ครบก่อนเขียนโค้ดสักบรรทัด')}</li>
        </ol>
        <Terminal title="project folder">
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">npm install</span></span>
        </Terminal>
        <p>{t('Ignore the empty file named npm and the .idea folder. They do nothing.', 'ไม่ต้องสนไฟล์เปล่าชื่อ npm และโฟลเดอร์ .idea ไม่ได้ทำอะไร')}</p>
      </section>

      {/* 02 DATABASE */}
      <section className="lesson" id="database">
        {head(1)}
        <p>{t('WebStorm has a database tool built in. VS Code does not, so import the SQL file another way. MySQL and Workbench are already installed from class 4. Use Workbench first, because it needs no command line.', 'WebStorm มีเครื่องมือ database ในตัว VS Code ไม่มี จึงต้องนำเข้าไฟล์ SQL ด้วยวิธีอื่น MySQL และ Workbench ติดตั้งไว้แล้วตั้งแต่คลาส 4 ใช้ Workbench ก่อน เพราะไม่ต้องใช้ command line')}</p>
        <h3>{t('Route 1: MySQL Workbench', 'วิธีที่ 1: MySQL Workbench')}</h3>
        <ol>
          <li>{t('Open your local connection and enter the root password.', 'เปิด connection ในเครื่องแล้วใส่ password ของ root')}</li>
          <li>{t('File, Open SQL Script, pick init-database.sql.', 'File, Open SQL Script เลือก init-database.sql')}</li>
          <li>{t('Click the lightning button to run the whole script.', 'กดปุ่มสายฟ้าเพื่อรันทั้งสคริปต์')}</li>
          <li>{t('Refresh the Schemas panel. mobile_distributor appears with two tables.', 'refresh แผง Schemas จะเห็น mobile_distributor พร้อมสอง table')}</li>
        </ol>
        <p>{t('While you are there, read the real table and column names. The page assumes brands and products, and your SQL file is the truth.', 'ระหว่างนี้ให้ดูชื่อ table และคอลัมน์จริง หน้านี้สมมติว่าเป็น brands กับ products และไฟล์ SQL ของคุณคือคำตอบที่ถูก')}</p>
        <h3>{t('Route 2: command line', 'วิธีที่ 2: command line')}</h3>
        <p>{t('The command in the spec, mysql -u root -p < file.sql, does not work in PowerShell, which has no < operator. Pick one of these instead.', 'คำสั่งในใบงาน mysql -u root -p < file.sql ใช้ไม่ได้ใน PowerShell เพราะไม่มีตัวดำเนินการ < ให้เลือกอย่างใดอย่างหนึ่งต่อไปนี้แทน')}</p>
        <Terminal title="PowerShell">
          <span className="ln t-comment"># run it through cmd, which understands &lt;</span>
          <span className="ln"><span className="t-user">&gt;</span> <span className="t-cmd">cmd /c "mysql -u root -p &lt; database\init-database.sql"</span></span>
          <span className="ln t-comment"># or pipe the file in</span>
          <span className="ln"><span className="t-user">&gt;</span> <span className="t-cmd">Get-Content database\init-database.sql | mysql -u root -p</span></span>
          <span className="ln t-comment"># or log in, then source it with forward slashes</span>
          <span className="ln"><span className="t-user">&gt;</span> <span className="t-cmd">mysql -u root -p</span></span>
          <span className="ln"><span className="t-user">mysql&gt;</span> <span className="t-cmd">source C:/Users/you/exam/database/init-database.sql</span></span>
        </Terminal>
        <p>{t('If Windows says mysql is not recognized, add the MySQL bin folder to PATH, for example C:\\Program Files\\MySQL\\MySQL Server 8.0\\bin. The version number in the path may differ on your machine. Open a new terminal afterwards.', 'ถ้า Windows บอกว่าไม่รู้จัก mysql ให้เพิ่มโฟลเดอร์ bin ของ MySQL ใน PATH เช่น C:\\Program Files\\MySQL\\MySQL Server 8.0\\bin เลขเวอร์ชันในพาธอาจต่างกันในเครื่องคุณ แล้วเปิด terminal ใหม่')}</p>
        <h3>{t('Route 3: inside VS Code, optional', 'วิธีที่ 3: ใน VS Code (ไม่บังคับ)')}</h3>
        <p>{t('An extension such as SQLTools with its MySQL driver lets you run queries in the editor. It is a nice extra, not a need. You must install it before the exam, because the exam is offline.', 'extension เช่น SQLTools พร้อม MySQL driver ช่วยรัน query ใน editor ได้ มีก็ดีแต่ไม่จำเป็น ต้องติดตั้งก่อนสอบ เพราะข้อสอบเป็น offline')}</p>
        <h3>{t('Check it worked', 'เช็คว่าสำเร็จ')}</h3>
        <Terminal title="mysql">
          <span className="ln"><span className="t-user">mysql&gt;</span> <span className="t-cmd">USE mobile_distributor; SHOW TABLES;</span></span>
          <span className="ln"><span className="t-user">mysql&gt;</span> <span className="t-cmd">SELECT COUNT(*) FROM products;</span></span>
        </Terminal>
        {note(TriangleAlert, t('Service must be running', 'service ต้องทำงานอยู่'), 'If the connection is refused, MySQL is not running. Press Win+R, type services.msc, find MySQL80 (the name varies by install) and start it. A wrong password later in db-config.js gives ER_ACCESS_DENIED_ERROR.', 'ถ้า connection ถูกปฏิเสธ แปลว่า MySQL ไม่ทำงาน กด Win+R พิมพ์ services.msc หา MySQL80 (ชื่ออาจต่างตามการติดตั้ง) แล้วกด Start ส่วน password ผิดใน db-config.js จะได้ ER_ACCESS_DENIED_ERROR', ' warn')}
      </section>

      {/* 03 OFFLINE */}
      <section className="lesson" id="offline">
        {head(2)}
        <p>{t('The exam is offline and you may run npm install once. Anything you need from the internet has to be in place before the network goes off. Run this list the day before, then again at the start of the exam.', 'ข้อสอบเป็น offline และรัน npm install ได้ครั้งเดียว ทุกอย่างที่ต้องดาวน์โหลดต้องพร้อมก่อนปิดเน็ต ไล่รายการนี้ก่อนวันสอบ แล้วไล่อีกครั้งตอนเริ่มสอบ')}</p>
        <ol>
          <li>{t('Run node -v. Express 5 needs Node 18 or newer.', 'รัน node -v Express 5 ต้องใช้ Node 18 ขึ้นไป')}</li>
          <li>{t('Install the VS Code extensions you plan to use: REST Client, and optionally SQLTools. They cannot be installed offline.', 'ติดตั้ง extension ของ VS Code ที่จะใช้: REST Client และ SQLTools ถ้าต้องการ ติดตั้งตอน offline ไม่ได้')}</li>
          <li>{t('File, Open Folder, and pick the folder that holds package.json. The terminal then starts in the right place, and npm does not complain it cannot find package.json.', 'File, Open Folder แล้วเลือกโฟลเดอร์ที่มี package.json terminal จะเริ่มในที่ที่ถูกต้อง และ npm จะไม่บ่นว่าหา package.json ไม่เจอ')}</li>
          <li>{t('Run npm install once, with the network on. Check that node_modules appears.', 'รัน npm install ครั้งเดียวตอนที่ยังมีเน็ต ดูว่ามีโฟลเดอร์ node_modules')}</li>
          <li>{t('Turn on File, Auto Save. A file you forgot to save is the classic reason a fix seems to do nothing.', 'เปิด File, Auto Save ไฟล์ที่ลืม save คือสาเหตุคลาสสิกที่ทำให้การแก้ดูเหมือนไม่ได้ผล')}</li>
          <li>{t('Confirm Workbench still connects, and that the SQL file imports cleanly.', 'เช็คว่า Workbench ยังเชื่อมต่อได้ และไฟล์ SQL นำเข้าได้สะอาด')}</li>
          <li>{t('Turn the network off and do a full run on the template, from section 4 to the zip. Turning it back on during the exam counts as cheating.', 'ปิดเน็ตแล้วลองทำเต็มรอบบน template ตั้งแต่หัวข้อ 4 จนถึง zip การเปิดเน็ตกลับระหว่างสอบถือว่าทุจริต')}</li>
        </ol>
      </section>

      {/* 04 TOUR */}
      <section className="lesson" id="tour">
        {head(3)}
        <p>{t('The folder names end in $id. Leave them. Every import in the template already uses them, so renaming adds a chance to break something.', 'ชื่อโฟลเดอร์ลงท้ายด้วย $id ไม่ต้องแก้ import ทุกตัวใน template ใช้ชื่อนี้อยู่แล้ว การเปลี่ยนชื่อมีแต่เสี่ยงพัง')}</p>
        <div className="compare-grid" style={grid(260)}>
          {tour.map(([file, a, b]) => (
            <div className="compare-card" key={file}>
              <h4>{file}</h4>
              <p>{en ? a : b}</p>
            </div>
          ))}
        </div>
        <p>{t('The template is a skeleton. Nothing in it answers the spec yet. You copy the generic route, service and repository once per resource, as in class 6: brand-route.js, brand-repository.js, product-route.js and so on. Keep the originals untouched as your reference.', 'template เป็นแค่โครง ยังไม่มีอะไรตอบตามใบงาน คุณ copy route, service และ repository กลางไปทำทีละ resource เหมือนคลาส 6: brand-route.js, brand-repository.js, product-route.js และอื่น ๆ เก็บไฟล์ต้นฉบับไว้เป็นตัวอ้างอิง')}</p>
      </section>

      {/* 05 CONFIG */}
      <section className="lesson" id="config">
        {head(4)}
        <p>{t('Three small edits, then you boot. First, package.json has no start script, but the spec tells you to run npm start. Add it.', 'แก้เล็ก ๆ สามจุดแล้วรัน ข้อแรก package.json ไม่มี start script แต่ใบงานให้รัน npm start ให้เพิ่มเข้าไป')}</p>
        <CodeBlock title="package.json" code={START_SCRIPT} />
        <p>{t('Second, fill in the pool in db-config.js. The database is mobile_distributor.', 'ข้อสอง กรอก pool ใน db-config.js database คือ mobile_distributor')}</p>
        <CodeBlock title="configs-$id/db-config.js" code={DB_CONFIG} />
        <p>{t('Third, rewrite app.js. This also builds the identity endpoint, your first 10 points. The error handler goes before listen, after the routers.', 'ข้อสาม เขียน app.js ใหม่ ซึ่งสร้าง endpoint ยืนยันตัวตนด้วย คะแนนแรก 10 คะแนน error handler อยู่ก่อน listen และหลัง router')}</p>
        <CodeBlock title="src/app.js" code={APP} />
        <p>{t('The imports point at files you create in the next sections. Make empty versions now, or comment those lines until you reach them.', 'import ชี้ไปยังไฟล์ที่จะสร้างในหัวข้อถัดไป สร้างไฟล์เปล่าไว้ก่อน หรือ comment บรรทัดนั้นไว้จนกว่าจะถึง')}</p>
        <p>{t('Create the error handler first, because app.js imports it.', 'สร้าง error handler ก่อน เพราะ app.js import มัน')}</p>
        <CodeBlock title="middlewares-$id/error-middleware.js" code={ERROR_MW} />
        <Terminal title="boot and test">
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">npm start</span></span>
          <span className="ln t-comment"># second terminal, or the browser</span>
          <span className="ln"><span className="t-user">$</span> <span className="t-cmd">curl localhost:3000/api/67000000000/student-info</span></span>
        </Terminal>
        {note(Lightbulb, t('Stop and check', 'หยุดเช็ค'), 'You should see success true, your ID, your name and your key. If you do, question one is done. Commit to this order for the rest of the exam: finish one endpoint, test it, move on.', 'ควรเห็น success true รหัส ชื่อ และ key ของคุณ ถ้าเห็นแล้ว ข้อ 1 เสร็จ ใช้ลำดับนี้ไปตลอดข้อสอบ: ทำเสร็จทีละ endpoint ทดสอบ แล้วค่อยไปต่อ', ' tip')}
      </section>

      {/* 06 LAYERS */}
      <section className="lesson" id="layers">
        {head(5)}
        <p>{t('Build in this order. Small and certain first, the biggest block of points once the pattern is warm.', 'สร้างตามลำดับนี้ เล็กและแน่นอนก่อน ก้อนคะแนนใหญ่ตอนที่จับ pattern ได้แล้ว')}</p>
        <div className="compare-grid" style={grid(250)}>
          {order.map(([step, files, a, b]) => (
            <div className="compare-card" key={step}>
              <h4>{step}</h4>
              <p><strong>{files}</strong></p>
              <p>{en ? a : b}</p>
            </div>
          ))}
        </div>

        <h3>{t('Step 2: Brands', 'ขั้นที่ 2: Brands')}</h3>
        <p>{t('Copy repository.js to brand-repository.js and route.js to brand-route.js. Brands need no service or mapper: the table columns already match the response, so the route calls the repository directly. This is a shortcut that works for a list this small.', 'copy repository.js เป็น brand-repository.js และ route.js เป็น brand-route.js Brands ไม่ต้องมี service หรือ mapper เพราะคอลัมน์ตรงกับ response อยู่แล้ว route จึงเรียก repository ตรง ๆ ทางลัดนี้ใช้ได้กับรายการเล็กแบบนี้')}</p>
        <CodeBlock title="repositories-$id/brand-repository.js" code={BRAND_REPO} />
        <CodeBlock title="routes-$id/brand-route.js" code={BRAND_ROUTE} />
        <p>{t('The template route does not return the timestamp the spec asks for. Fix that once, in api-response.js, and every endpoint gets it.', 'route ใน template ไม่ได้ส่ง timestamp ที่ใบงานต้องการ แก้ที่ api-response.js ครั้งเดียว ทุก endpoint ก็ได้')}</p>
        <CodeBlock title="mappers-$id/api-response.js" code={API_RESPONSE} />
        <p>{t('Test: GET /brands, GET /brands/1, GET /brands/99999. The last must be 404.', 'ทดสอบ: GET /brands, GET /brands/1, GET /brands/99999 อันสุดท้ายต้องได้ 404')}</p>

        <h3>{t('Step 3: Products list', 'ขั้นที่ 3: รายการ Products')}</h3>
        <p>{t('Three template files are wrong for this step. The pagination middleware multiplies by the raw page size string, and returns null when page is missing, but the spec defaults to page 1. Replace it.', 'ไฟล์ใน template สามไฟล์ใช้ไม่ได้กับขั้นนี้ pagination middleware คูณด้วย page size ที่เป็น string ดิบ และคืน null เมื่อไม่มี page แต่ใบงานให้ค่าเริ่มต้นเป็นหน้า 1 ให้แทนที่ทั้งไฟล์')}</p>
        <CodeBlock title="middlewares-$id/pagination-middleware.js" code={PAGINATION} />
        <p>{t('The mapper was written for another database (productCode, MSRP). Rewrite it for your columns. Detail extends summary, so the fields live in one place.', 'mapper เขียนไว้สำหรับอีก database (productCode, MSRP) เขียนใหม่ให้ตรงกับคอลัมน์ของเรา detail ต่อยอดจาก summary จึงเก็บ field ไว้ที่เดียว')}</p>
        <CodeBlock title="mappers-$id/entity-dto-mapper.js" code={MAPPER} />
        <p>{t('The repository must also count the rows, or the response cannot say totalPages. The template defines a count query and never runs it. This file holds the detail join, the SKU check and the 404 logic for the next steps too.', 'repository ต้องนับแถวด้วย ไม่งั้น response บอก totalPages ไม่ได้ template เขียน query นับไว้แต่ไม่เคยเรียก ไฟล์นี้มี join ของ detail การเช็ค SKU และ logic ของ 404 สำหรับขั้นถัดไปด้วย')}</p>
        <CodeBlock title="repositories-$id/product-repository.js" code={PRODUCT_REPO} />
        <CodeBlock title="services-$id/product-service.js" code={PRODUCT_SERVICE} />
        <CodeBlock title="routes-$id/product-route.js" code={PRODUCT_ROUTE} />
        <p>{t('Test the list with page=1&limit=10, then page=2. Compare total, totalPages and hasNextPage against the spec example.', 'ทดสอบรายการด้วย page=1&limit=10 แล้ว page=2 เทียบ total, totalPages และ hasNextPage กับตัวอย่างในใบงาน')}</p>

        <h3>{t('Steps 4 to 6: Detail, POST, PUT, DELETE', 'ขั้นที่ 4 ถึง 6: Detail, POST, PUT, DELETE')}</h3>
        <p>{t('The files above already cover them, so these steps are mostly testing. Check each against its status:', 'ไฟล์ข้างบนครอบคลุมแล้ว ขั้นเหล่านี้จึงเน้นทดสอบ เช็คแต่ละข้อกับ status ของมัน:')}</p>
        <ul>
          <li>{t('GET /products/1 returns 200 with brandName. GET /products/99999 returns 404.', 'GET /products/1 ตอบ 200 พร้อม brandName GET /products/99999 ตอบ 404')}</li>
          <li>{t('POST the body from your spec. 201 the first time, 409 the second time with the same sku. The body is snake_case and so are the columns, so it goes into the INSERT as is.', 'POST body จากใบงาน ครั้งแรกได้ 201 ครั้งที่สอง sku เดิมได้ 409 body เป็น snake_case และคอลัมน์ก็เช่นกัน จึงใส่ใน INSERT ได้เลย')}</li>
          <li>{t('PUT /products/:id with a changed field returns 200. A missing id returns 404.', 'PUT /products/:id พร้อม field ที่เปลี่ยนได้ 200 id ที่ไม่มีได้ 404')}</li>
          <li>{t('DELETE returns 204 with an empty body. A second DELETE of the same id returns 404.', 'DELETE ตอบ 204 และ body ว่าง DELETE id เดิมซ้ำเป็น 404')}</li>
        </ul>
        <p>{t('To try a layer without HTTP, rewrite test-service.js. The template imports office-service.js, a file that does not exist.', 'ถ้าอยากลองแต่ละ layer โดยไม่ผ่าน HTTP ให้เขียน test-service.js ใหม่ template import office-service.js ซึ่งไม่มีไฟล์นี้')}</p>
        <CodeBlock title="src/test-service.js" code={TEST_SERVICE} />
        {note(TriangleAlert, t('Assumed names', 'ชื่อที่สมมติ'), 'Your SQL file was not available when this page was written. The table names brands and products and the column names come from the response fields in the spec. If your IDE shows different names, change the SQL strings to match.', 'ตอนเขียนหน้านี้ไม่มีไฟล์ SQL ของคุณ ชื่อ table brands, products และชื่อคอลัมน์มาจาก field ใน response ของใบงาน ถ้า IDE แสดงชื่ออื่น ให้แก้ SQL ให้ตรง', ' warn')}
      </section>

      {/* 07 TESTING */}
      <section className="lesson" id="testing">
        {head(6)}
        <p>{t('A browser only sends GET. You need POST, PUT and DELETE too, and you will not have Postman. The REST Client extension (id humao.rest-client) turns a plain text file into clickable requests. Install it before the exam.', 'browser ส่งได้แค่ GET แต่คุณต้องทดสอบ POST, PUT และ DELETE ด้วย และจะไม่มี Postman extension REST Client (id humao.rest-client) เปลี่ยนไฟล์ข้อความธรรมดาให้เป็น request ที่กดได้ ติดตั้งก่อนสอบ')}</p>
        <p>{t('Create test.http in the project root. A Send Request link appears above every request. Click it and the response opens beside the file. Lines starting with ### separate requests.', 'สร้าง test.http ที่ root ของโปรเจกต์ จะมีลิงก์ Send Request เหนือทุก request กดแล้ว response เปิดข้างไฟล์ บรรทัดที่ขึ้นต้นด้วย ### คั่นแต่ละ request')}</p>
        <Terminal title="test.http">
          {HTTP_FILE.map((line, i) => <span className="ln" key={i}>{line.startsWith('#') ? <span className="t-comment">{line}</span> : line}</span>)}
        </Terminal>
        <ul>
          <li>{t('Replace the ID in @base with yours. The product id 76 in the DELETE is an example: delete the product your POST created, using the id the POST returned.', 'แทนรหัสใน @base ด้วยของคุณ product id 76 ใน DELETE เป็นตัวอย่าง ให้ลบสินค้าที่ POST สร้าง โดยใช้ id ที่ POST ตอบกลับมา')}</li>
          <li>{t('Each request names the status you should see. Compare it with the status line at the top of the response.', 'แต่ละ request บอก status ที่ควรได้ เทียบกับบรรทัด status ด้านบนของ response')}</li>
          <li>{t('No extension? Use curl.exe. In Windows PowerShell 5, curl alone is an alias for another command, so type the .exe. Quoting JSON on the command line is painful, so prefer the .http file.', 'ไม่มี extension? ใช้ curl.exe ใน Windows PowerShell 5 คำว่า curl เฉย ๆ เป็น alias ของอีกคำสั่ง จึงต้องพิมพ์ .exe การใส่ quote ให้ JSON ใน command line ยุ่งยาก ใช้ไฟล์ .http ดีกว่า')}</li>
          <li>{t('test.http is yours. Leave it out of the zip or keep it, it does not matter for grading.', 'test.http เป็นของคุณ จะเอาออกจาก zip หรือเก็บไว้ก็ได้ ไม่มีผลต่อการตรวจ')}</li>
        </ul>
      </section>

      {/* 08 ERRORS */}
      <section className="lesson" id="errors">
        {head(7)}
        <p>{t('The template ends app.js with an empty handler, app.use((err, req, res, next) => {}). It catches every error and answers nothing, so the request hangs until it times out. You already replaced it in section 5. Here is how the pieces connect.', 'template จบ app.js ด้วย handler ว่าง ๆ app.use((err, req, res, next) => {}) มันจับทุก error แล้วไม่ตอบอะไร request จึงค้างจน timeout คุณแทนที่ไปแล้วในหัวข้อ 5 นี่คือวิธีที่ชิ้นส่วนเชื่อมกัน')}</p>
        <ul>
          <li>{t('A route throws new AppError(404, message). Express 5 passes errors from async routes to the handler by itself, so no try and catch and no next(err).', 'route throw new AppError(404, message) Express 5 ส่ง error จาก async route ไปที่ handler เอง จึงไม่ต้องมี try catch และไม่ต้อง next(err)')}</li>
          <li>{t('The handler reads statusCode from the error. A database duplicate-entry error (ER_DUP_ENTRY) becomes 409. Anything without a status becomes 500.', 'handler อ่าน statusCode จาก error ถ้าเป็น duplicate entry จาก database (ER_DUP_ENTRY) จะเป็น 409 ถ้าไม่มี status จะเป็น 500')}</li>
          <li>{t('The handler must be registered after every router. A handler registered before them never sees their errors.', 'handler ต้องลงทะเบียนหลัง router ทุกตัว handler ที่ลงก่อนจะไม่เห็น error ของ router')}</li>
        </ul>
        {note(Lightbulb, t('Where each status comes from', 'status แต่ละตัวมาจากไหน'), '404 is thrown in the route when the repository returns null or false. 409 is thrown when create returns null, or comes from the database. 201 and 204 are set on the success path. Nothing else needs a status.', '404 throw ใน route เมื่อ repository คืน null หรือ false 409 throw เมื่อ create คืน null หรือมาจาก database 201 และ 204 กำหนดในเส้นทางที่สำเร็จ ไม่มีอะไรอื่นต้องมี status', ' tip')}
      </section>

      {/* 09 CHECKLIST */}
      <section className="lesson" id="checklist">
        {head(8)}
        <p>{t('Two hours is enough if you do not stall. A rough plan:', 'สองชั่วโมงพอถ้าไม่ติดนาน แผนคร่าว ๆ:')}</p>
        <ul>
          <li>{t('15 min: open, database, config, app.js, student-info.', '15 นาที: เปิดโปรเจกต์, database, config, app.js, student-info')}</li>
          <li>{t('15 min: brands.', '15 นาที: brands')}</li>
          <li>{t('30 min: products list. It carries the most points, so do not rush it.', '30 นาที: รายการ products คะแนนเยอะสุด อย่ารีบ')}</li>
          <li>{t('35 min: detail, POST, PUT, DELETE.', '35 นาที: detail, POST, PUT, DELETE')}</li>
          <li>{t('25 min: run the checker, fix the failures, zip. Keep this slice. Never spend it on a hard endpoint.', '25 นาที: รันตัวตรวจ แก้ข้อที่ไม่ผ่าน zip เก็บเวลาช่วงนี้ไว้ อย่าเอาไปใช้กับ endpoint ที่ยาก')}</li>
        </ul>
        <p>{t('When something fails, look here first:', 'ถ้ามีอะไรพัง ดูตรงนี้ก่อน:')}</p>
        <div className="compare-grid" style={grid(250)}>
          {stuck.map(([sym, a, b]) => (
            <div className="compare-card" key={sym}>
              <h4>{sym}</h4>
              <p>{en ? a : b}</p>
            </div>
          ))}
        </div>
        <p>{t('Before you zip, run through this:', 'ก่อน zip ไล่เช็คดังนี้:')}</p>
        <ol>
          <li>{t('The header comment of every file you touched has your own ID and name.', 'comment บรรทัดแรกของทุกไฟล์ที่แตะมีรหัสและชื่อของคุณเอง')}</li>
          <li>{t('app.js has your STUDENT_ID, name and secret key. Every route sits under /api/your-id.', 'app.js มี STUDENT_ID, ชื่อ และ secret key ของคุณ ทุก route อยู่ใต้ /api/รหัสของคุณ')}</li>
          <li>{t('node tests/test-runner.mjs your-id passes every case it can.', 'node tests/test-runner.mjs รหัสของคุณ ผ่านทุกข้อเท่าที่ทำได้')}</li>
          <li>{t('Delete node_modules, zip only the work folder, name it your-id_exam.zip.', 'ลบ node_modules, zip เฉพาะโฟลเดอร์งาน ตั้งชื่อ รหัสของคุณ_exam.zip')}</li>
        </ol>
        {note(ClipboardCheck, t('Rehearse', 'ซ้อม'), 'Do the whole thing once, offline, with a timer, before the real exam. The first run always costs you time on setup. The second does not.', 'ลองทำทั้งหมดหนึ่งรอบ แบบ offline พร้อมจับเวลา ก่อนสอบจริง รอบแรกเสียเวลากับการตั้งค่าเสมอ รอบสองไม่เสีย', '')}
      </section>
    </main>
  );
}
