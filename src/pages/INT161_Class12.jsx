import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import { ormMap, prismaParts, migrateVsPull } from '../data/int161Tables';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { LayersDiagram, PrismaFlowDiagram } from '../components/INT161Diagrams';
import { QueryTranslator, SchemaInspector, BigIntToggle, PullRenamer } from '../components/INT161Visuals';
import { TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };

const ENV = 'DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/mobile_distributor"';

const SCHEMA_HEAD = [
  'generator client {',
  '  provider = "prisma-client"',
  '  output   = "../src/generated/prisma"',
  '}',
  '',
  'datasource db {',
  '  provider = "mysql"',
  '}',
].join('\n');

const CONFIG = [
  'export default defineConfig({',
  '  schema: "prisma/schema.prisma",',
  '  migrations: { path: "prisma/migrations" },',
  '  datasource: { url: process.env["DATABASE_URL"] },',
  '});',
].join('\n');

const MODEL = [
  'model brands {',
  '  id              BigInt    @id @default(autoincrement())',
  '  name            String    @unique(map: "name") @db.VarChar(100)',
  '  countryOfOrigin String    @db.VarChar(100) @map("country_of_origin")',
  '  website         String?   @db.VarChar(255)',
  '  isActive        Boolean   @default(true) @map("is_active")',
  '  createdAt       DateTime? @db.Timestamp(0) @map("created_at")',
  '}',
].join('\n');

const CLIENT = [
  "import 'dotenv/config';",
  "import { PrismaMariaDb } from '@prisma/adapter-mariadb';",
  "import { PrismaClient } from '../generated/prisma/client.ts';",
  '',
  'const adapter = new PrismaMariaDb({',
  "  host: process.env.DB_HOST || 'localhost',",
  '  port: Number(process.env.DB_PORT) || 3306,',
  "  user: process.env.DB_USER || 'root',",
  "  password: process.env.DB_PASSWORD || 'YOUR_PASSWORD',",
  "  database: process.env.DB_NAME || 'mobile_distributor',",
  '  connectionLimit: 5,',
  '});',
  'export const prisma = new PrismaClient({ adapter });',
].join('\n');

const SERVICE = [
  "import { prisma } from '../configs/prisma-client.js';",
  '',
  'export async function getAllObjects() {',
  '  return await prisma.brands.findMany();',
  '}',
  '',
  'export async function getObject(id) {',
  '  return await prisma.brands.findUnique({ where: { id: id } });',
  '}',
  '',
  'export async function createObject(brand) {',
  '  return await prisma.brands.create({ data: brand });',
  '}',
  '',
  'export async function updateObject(id, brand) {',
  '  return await prisma.brands.update({ where: { id: id }, data: brand });',
  '}',
  '',
  'export async function removeObject(id) {',
  '  return await prisma.brands.delete({ where: { id: id } });',
  '}',
].join('\n');

const cmd = (c) => <span className="ln"><span className="t-user">$</span> <span className="t-cmd">{c}</span></span>;

export default function INT161_Class12() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[12];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const tip = (a, b) => <div className="callout tip">{t(a, b)}</div>;
  const warn = (a, b, tag = ['Watch out', 'ระวัง']) => (
    <div className="callout warn">
      <span className="tag" style={iconRow}><TriangleAlert size={14} /> {t(tag[0], tag[1])}</span>
      {t(a, b)}
    </div>
  );

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 ORM */}
      <section className="lesson" id="orm">
        {head(0)}
        <p>{t('An ORM, object-relational mapping, converts between objects in your code and rows in database tables, in both directions.', 'ORM หรือ object-relational mapping แปลงไปมาระหว่าง object ใน code กับแถวในตารางของ database ทั้งสองทิศทาง')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Object world', 'ฝั่ง object')}</th><th>{t('Table world', 'ฝั่งตาราง')}</th><th>{t('Example', 'ตัวอย่าง')}</th></tr></thead>
            <tbody>
              {ormMap.map(([a, b, n, n2]) => <tr key={a}><td><b>{a}</b></td><td><b>{b}</b></td><td>{t(n, n2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <ul>
          <li>{t('A hand-written repository is boilerplate. Thirty tables means thirty files that look the same, with only the table name changed.', 'repository ที่เขียนเองคือ boilerplate ถ้ามี 30 ตารางก็ต้องมี 30 ไฟล์ที่หน้าตาเหมือนกัน เปลี่ยนแค่ชื่อตาราง')}</li>
          <li>{t('Prisma is an ORM for Node.js. Java and Python have their own ORMs, Adonis has one built in, and Express has none. That is why we add Prisma.', 'Prisma คือ ORM สำหรับ Node.js Java และ Python มี ORM ของตัวเอง Adonis มีติดมาให้ แต่ Express ไม่มี เราจึงเพิ่ม Prisma')}</li>
          <li>{t('In the layered system, Prisma takes the place of the repository, the persistence layer. The controller and the service above it do not change.', 'ใน layered system Prisma เข้ามาแทน repository ซึ่งเป็น persistence layer ส่วน controller และ service ด้านบนไม่เปลี่ยน')}</li>
        </ul>
        <LayersDiagram en={en} focus={3} notes={{ L4: 'Prisma Client, generated' }} />
        {tip('Prisma helps most with relations. One brand has many products, and a join becomes a field you can read. The exam database had a country with many cities.', 'Prisma ช่วยมากที่สุดเรื่อง relation brand หนึ่งมี product หลายชิ้น และ join กลายเป็น field ที่อ่านได้ ฐานข้อมูลสอบมี country หนึ่งมีหลาย city')}
      </section>

      {/* 02 PARTS */}
      <section className="lesson" id="parts">
        {head(1)}
        <p>{t('Prisma is open source, with no license fee. It has three parts.', 'Prisma เป็น open source ไม่มีค่า license มีสามส่วน')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('What it does', 'ทำอะไร')}</th><th>{t('Command', 'คำสั่ง')}</th></tr></thead>
            <tbody>
              {prismaParts.map(([n, a, b, c]) => <tr key={n}><td><b>{n}</b></td><td>{t(a, b)}</td><td><code>{c}</code></td></tr>)}
            </tbody>
          </table>
        </div>
        <ul>
          <li>{t('Prisma Client is generated code, so Prisma is a code generator. Whenever the schema changes, generate again.', 'Prisma Client คือโค้ดที่ถูก generate Prisma จึงเป็นตัวสร้างโค้ด เมื่อ schema เปลี่ยนต้อง generate ใหม่')}</li>
          <li>{t('Two tools move between the schema and the database, one in each direction.', 'มีสองเครื่องมือที่ย้ายระหว่าง schema กับ database ทิศละหนึ่งตัว')}</li>
        </ul>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>Migrate</th><th>db pull</th></tr></thead>
            <tbody>
              {migrateVsPull.map(([r, r2, a, b, a2, b2]) => <tr key={r}><td><b>{t(r, r2)}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        {warn('The lecturer skips Migrate. It can change or drop tables, and on real data that loses rows. This class works with a database that already exists.', 'อาจารย์ข้าม Migrate เพราะมันแก้หรือลบตารางได้ และกับข้อมูลจริงจะทำให้แถวหาย คลาสนี้ใช้กับ database ที่มีอยู่แล้ว')}
      </section>

      {/* 03 CONFIG */}
      <section className="lesson" id="config">
        {head(2)}
        <p>{t('Every Prisma project starts with a schema, and the schema needs the address of a database. The address lives in .env, not in the code.', 'ทุกโปรเจกต์ Prisma เริ่มจาก schema และ schema ต้องรู้ที่อยู่ของ database ที่อยู่นั้นเก็บใน .env ไม่ใส่ใน code')}</p>
        <ul>
          <li>{t('.env holds settings that change per environment, such as the development database against the production one. The person who deploys edits it, so the programmer never hardcodes the URL.', '.env เก็บค่าที่เปลี่ยนตาม environment เช่น database ตอนพัฒนากับตอน production คนที่ deploy เป็นคนแก้ ผู้เขียนโปรแกรมจึงไม่ hardcode URL')}</li>
        </ul>
        <CodeBlock title=".env" code={ENV} />
        <ul>
          <li>{t('schema.prisma starts with two blocks. generator says where the client code is written. datasource says which database it talks to.', 'schema.prisma เริ่มด้วยสอง block generator บอกว่าจะเขียนโค้ด client ไว้ที่ไหน datasource บอกว่าคุยกับ database ชนิดไหน')}</li>
        </ul>
        <CodeBlock title="prisma/schema.prisma" code={SCHEMA_HEAD} />
        <ul>
          <li>{t('prisma.config.ts points at the schema and reads DATABASE_URL from the environment. If you rename the variable, change it in both places.', 'prisma.config.ts ชี้ไปที่ schema และอ่าน DATABASE_URL จาก environment ถ้าเปลี่ยนชื่อตัวแปร ต้องแก้ทั้งสองที่')}</li>
        </ul>
        <CodeBlock title="prisma.config.ts" code={CONFIG} />
        {warn('Replace YOUR_PASSWORD with your own. A password that contains @, : or / must be URL-encoded, or the URL breaks.', 'แทน YOUR_PASSWORD ด้วยรหัสของคุณเอง รหัสที่มี @, : หรือ / ต้อง URL-encode ไม่อย่างนั้น URL จะพัง', ['Placeholder', 'ค่าแทน'])}
      </section>

      {/* 04 MODEL */}
      <section className="lesson" id="model">
        {head(3)}
        <p>{t('The data model is a collection of models. One model is one table, and it is also the base for the queries Prisma Client gives you.', 'data model คือชุดของ model หนึ่ง model คือหนึ่งตาราง และเป็นฐานของ query ที่ Prisma Client ให้')}</p>
        <CodeBlock title="prisma/schema.prisma" code={MODEL} />
        <ul>
          <li>{t('You can write a model by hand, or generate it from the database with db pull, in the last section.', 'เขียน model เองก็ได้ หรือสร้างจาก database ด้วย db pull ในหัวข้อสุดท้าย')}</li>
          <li>{t('Database columns are snake_case, but the front end expects camelCase. Name the field in camelCase and use @map to point at the column.', 'คอลัมน์ใน database เป็น snake_case แต่ front end ต้องการ camelCase ตั้งชื่อ field เป็น camelCase แล้วใช้ @map ชี้ไปที่คอลัมน์')}</li>
          <li>{t('The model name is the object you call. model brands gives you prisma.brands.', 'ชื่อ model คือ object ที่เรียกใช้ model brands ได้ prisma.brands')}</li>
        </ul>
        <p>{t('Click a line to see what it means and which column it maps to.', 'คลิกแต่ละบรรทัดเพื่อดูความหมายและคอลัมน์ที่ตรงกัน')}</p>
        <SchemaInspector en={en} />
        {tip('A relation is one more field. Brand gets a field that holds its list of products, and product points back with its brand id. Prisma Studio draws the arrow and lets you click through.', 'relation คือ field เพิ่มอีกหนึ่งตัว brand มี field เก็บรายการ product ของตัวเอง และ product ชี้กลับด้วย brand id Prisma Studio วาดลูกศรให้และคลิกข้ามได้')}
      </section>

      {/* 05 CLIENT */}
      <section className="lesson" id="client">
        {head(4)}
        <p>{t('Getting a client takes three steps: install, init, generate.', 'การได้ client มีสามขั้น: install, init, generate')}</p>
        <Terminal title="set up Prisma">
          {cmd('npm install prisma')}
          {cmd('npm install @prisma/client')}
          {cmd('npm install @prisma/adapter-mariadb mariadb')}
          {cmd('npx prisma init')}
          <span className="ln t-comment"># edit .env and schema.prisma, then</span>
          {cmd('npx prisma generate')}
        </Terminal>
        <ul>
          <li>{t('Three packages: prisma, the tool; @prisma/client; and the adapter. MySQL uses the MariaDB adapter, so you also install mariadb.', 'สาม package: prisma ตัวเครื่องมือ, @prisma/client และ adapter MySQL ใช้ MariaDB adapter จึงต้องติดตั้ง mariadb ด้วย')}</li>
          <li>{t('npx prisma init creates the prisma folder with schema.prisma. npx prisma generate reads that schema and writes the client into src/generated/prisma. Open the folder once and see that it is real code.', 'npx prisma init สร้างโฟลเดอร์ prisma พร้อม schema.prisma ส่วน npx prisma generate อ่าน schema นั้นแล้วเขียน client ลงใน src/generated/prisma ลองเปิดโฟลเดอร์ดูครั้งหนึ่งว่าเป็นโค้ดจริง')}</li>
        </ul>
        <PrismaFlowDiagram en={en} />
        {warn('Change the schema and you must run npx prisma generate again. Forget it and the old client keeps running, so your new field is missing. The lecturer repeated this more than anything else.', 'แก้ schema แล้วต้องรัน npx prisma generate ใหม่ ถ้าลืม client เก่ายังทำงานอยู่ field ใหม่จึงหายไป อาจารย์ย้ำเรื่องนี้มากที่สุด')}
        <p>{t('Then make one client file and import it everywhere. The adapter takes the same details as the Class 4 pool, read from the environment with fallbacks.', 'จากนั้นสร้างไฟล์ client ไฟล์เดียวแล้ว import ไปใช้ทุกที่ adapter รับค่าเหมือน pool ในคลาส 4 อ่านจาก environment และมีค่าสำรอง')}</p>
        <CodeBlock title="src/configs/prisma-client.js" code={CLIENT} />
      </section>

      {/* 06 CRUD */}
      <section className="lesson" id="crud">
        {head(5)}
        <p>{t('The repository folder goes away. The service calls prisma directly, and the layers above do not notice.', 'โฟลเดอร์ repository หายไป service เรียก prisma ตรงๆ และ layer ด้านบนไม่รู้สึกถึงความเปลี่ยนแปลง')}</p>
        <CodeBlock title="src/services/brand-service.js" code={SERVICE} />
        <ul>
          <li>{t('In where, the left side is the field name and the right side is your variable. The key data is fixed, and its value is any object.', 'ใน where ฝั่งซ้ายคือชื่อ field ฝั่งขวาคือตัวแปรของเรา key ชื่อ data ตายตัว ค่าของมันเป็น object อะไรก็ได้')}</li>
          <li>{t('Prisma returns Promises, so the service stays async and uses await.', 'Prisma คืน Promise service จึงยังเป็น async และใช้ await')}</li>
          <li>{t('The router and controller do not change. Copy the example router, rename it, and mount it with app.use("/brands", brandRouter).', 'router และ controller ไม่เปลี่ยน copy router ตัวอย่าง เปลี่ยนชื่อ แล้ว mount ด้วย app.use("/brands", brandRouter)')}</li>
          <li>{t('Two more methods. updateMany applies one data object to every row that matches where. upsert updates the row if it exists and creates it if not. Filtering and pagination come in a later class.', 'อีกสอง method updateMany ใช้ data object เดียวกับทุกแถวที่ตรง where ส่วน upsert อัปเดตถ้ามีแถวอยู่ ถ้าไม่มีก็สร้างใหม่ การกรองและ pagination อยู่ในคลาสถัดไป')}</li>
        </ul>
        <p>{t('Pick a method to see the Class 4 code it replaces and what happens when the id is missing.', 'เลือก method เพื่อดูโค้ดคลาส 4 ที่มันแทนและสิ่งที่เกิดเมื่อไม่มี id')}</p>
        <QueryTranslator en={en} />
        {warn('findUnique gives null for a missing id, not an error, so the 404 check in the service is still yours. update and delete throw, so catch them.', 'findUnique ได้ null เมื่อไม่มี id ไม่ใช่ error การตรวจ 404 ใน service จึงยังเป็นหน้าที่ของเรา ส่วน update และ delete จะ throw ต้อง catch')}
      </section>

      {/* 07 TESTING */}
      <section className="lesson" id="testing">
        {head(6)}
        <p>{t('Run GET /brands and you get a 500: Do not know how to serialize a BigInt.', 'รัน GET /brands แล้วได้ 500: Do not know how to serialize a BigInt')}</p>
        <ul>
          <li>{t('The id column is BIGINT, so Prisma returns a BigInt. JSON has no BigInt, so res.json throws.', 'คอลัมน์ id เป็น BIGINT Prisma จึงคืน BigInt JSON ไม่มี BigInt ดังนั้น res.json จึง throw')}</li>
          <li>{t('Fix it once in app.js with a JSON replacer, set before the routers.', 'แก้ครั้งเดียวใน app.js ด้วย JSON replacer ตั้งไว้ก่อน router')}</li>
        </ul>
        <BigIntToggle en={en} />
        <ul>
          <li>{t('Add console.error(err) to the error middleware from Class 7, so you see the real message while testing.', 'เพิ่ม console.error(err) ใน error middleware จากคลาส 7 เพื่อให้เห็น message จริงตอนทดสอบ')}</li>
          <li>{t('Test as in Class 6: get all, get one with a real id and a missing id, post, put, and delete, which answers 204.', 'ทดสอบแบบคลาส 6: ดึงทั้งหมด ดึงหนึ่งรายการด้วย id จริงและ id ที่ไม่มี post, put และ delete ซึ่งตอบ 204')}</li>
        </ul>
        {tip('Exercise: build the products CRUD the same way. The brand model gains its list of products, and the product service follows the brand service line for line.', 'แบบฝึกหัด: ทำ CRUD ของ products แบบเดียวกัน model brand มีรายการ product เพิ่ม และ product service เขียนตาม brand service ทีละบรรทัด')}
      </section>

      {/* 08 DB PULL */}
      <section className="lesson" id="db-pull">
        {head(7)}
        <p>{t('Instead of typing the models, let Prisma read the database.', 'แทนที่จะพิมพ์ model เอง ให้ Prisma อ่านจาก database')}</p>
        <Terminal title="introspection">
          {cmd('npx prisma db pull')}
          {cmd('npx prisma generate')}
        </Terminal>
        <ul>
          <li>{t('db pull writes a model for every table. Column names stay snake_case, so rename the fields and add @map. The IDE rename refactor does it in one step.', 'db pull เขียน model ให้ทุกตาราง ชื่อคอลัมน์ยังเป็น snake_case จึงต้องเปลี่ยนชื่อ field และเติม @map การ rename refactor ใน IDE ทำให้ได้ในขั้นเดียว')}</li>
          <li>{t('You may delete fields you do not need, such as updated_at, only if the column is nullable or has a default. Otherwise create fails.', 'ลบ field ที่ไม่ใช้ เช่น updated_at ได้ เฉพาะเมื่อคอลัมน์เป็น null ได้หรือมีค่า default ไม่อย่างนั้น create จะพัง')}</li>
          <li>{t('db pull rewrites the schema from the database. Names you set with @map are kept, but other hand edits can be lost.', 'db pull เขียน schema ใหม่จาก database ชื่อที่ตั้งด้วย @map จะถูกเก็บไว้ แต่การแก้มืออย่างอื่นอาจหาย')}</li>
        </ul>
        <PullRenamer en={en} />
        {tip('Practice the whole setup on two or three different databases, such as classicmodels. Doing it a few times is what makes it fast.', 'ซ้อมตั้งค่าทั้งชุดกับ database สองสามตัว เช่น classicmodels ทำสักสองสามรอบแล้วจะเร็วขึ้น')}
      </section>
    </main>
  );
}
