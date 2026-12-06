import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import { prismaCrud, filterOps, pageRows } from '../data/int161Tables';
import CodeBlock from '../components/CodeBlock';
import { QueryFlow } from '../components/INT161Diagrams';
import { WhereBuilder, PageWindow, BrandLab, ShapeToggle } from '../components/INT161Visuals';

const WHERE_PRICE = [
  'const products = await prisma.product.findMany({',
  '  where: {',
  '    price: { gte: 100, lte: 500 },',
  "    name: { contains: 'phone' },",
  '  },',
  '});',
].join('\n');

const AND_OR = [
  'const users = await prisma.user.findMany({',
  '  where: {',
  "    OR: [{ role: 'ADMIN' }, { role: 'EDITOR' }],",
  "    NOT: { email: { endsWith: '@example.com' } },",
  '  },',
  '});',
].join('\n');

const DEFAULT_DTO = [
  'const defaultDto = {',
  '  sku: true, name: true, price: true, color: true,',
  '  brand: { select: { name: true } },',
  '};',
].join('\n');

const GET_ALL = [
  'export async function getAll(query, dto = defaultDto) {',
  '  const { page, limit, brandId, name, color, minPrice, maxPrice } = query;',
  '  const where = {};',
  '  if (brandId !== undefined) where.brandId = brandId;',
  '  if (name !== undefined) where.name = { contains: name };',
  '  if (color !== undefined) where.color = { contains: color };',
  '  if (minPrice !== undefined && maxPrice !== undefined) {',
  '    where.price = { gte: minPrice, lte: maxPrice };',
  '  }',
  '  const skip = (page - 1) * limit;',
  '  return prisma.products.findMany({',
  '    select: dto,',
  '    where, // shorthand: the variable is called where',
  '    skip,',
  '    take: limit, // not shorthand: the variable is called limit',
  "    orderBy: { id: 'asc' },",
  '  });',
  '}',
].join('\n');

const GET_OBJECT = [
  "import { prisma } from '../configs/prisma-client.js';",
  "import { AppError } from '../middlewares/error-handler.js';",
  '',
  'export async function getObject(id) {',
  '  const row = await prisma.products.findUnique({',
  '    where: { id },',
  '    include: {',
  '      brand: { select: { id: true, name: true, countryOfOrigin: true } },',
  '    },',
  '  });',
  '  if (row == null) {',
  "    throw new AppError(404, 'No product found with id ' + id);",
  '  }',
  '  return row;',
  '}',
].join('\n');

const BRAND_INCLUDE = [
  'const brand = await prisma.brands.findUnique({',
  '  where: { id },',
  '  include: {',
  '    products: {',
  '      select: { sku: true, name: true, price: true },',
  "      orderBy: [{ price: 'desc' }, { name: 'asc' }],",
  '    },',
  '  },',
  '});',
].join('\n');

const FLAT = "return { ...product, brand: product.brand.name };";

export default function INT161_Class15() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[15];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const tip = (a, b) => <div className="callout tip">{t(a, b)}</div>;

  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 CRUD */}
      <section className="lesson" id="crud">
        {head(0)}
        <p>{t('Every Prisma model gets the same ten methods. The one-record versions need a unique field. The Many versions take any condition.', 'ทุก model ของ Prisma ได้ method ชุดเดียวกัน สิบตัว แบบหนึ่งรายการต้องใช้ field ที่ไม่ซ้ำ ส่วนแบบ Many รับเงื่อนไขอะไรก็ได้')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Method', 'method')}</th><th>{t('What it does', 'ทำอะไร')}</th><th>{t('Example', 'ตัวอย่าง')}</th></tr></thead>
            <tbody>
              {prismaCrud.map(([m, a, b, c]) => <tr key={m}><td><b>{m}</b></td><td>{t(a, b)}</td><td><code>{c}</code></td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('This class works on the read side: findMany with where, skip, take, orderBy, include and select.', 'คลาสนี้ลงที่ฝั่งอ่าน: findMany กับ where, skip, take, orderBy, include และ select')}</p>
      </section>

      {/* 02 WHERE */}
      <section className="lesson" id="where">
        {head(1)}
        <p>{t('where keeps only the records that match. Without it, findMany returns every record.', 'where เก็บเฉพาะรายการที่ตรงเงื่อนไข ถ้าไม่ใส่ findMany จะคืนทุกรายการ')}</p>
        <CodeBlock title="where" code={WHERE_PRICE} />
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Operator', 'operator')}</th><th>{t('Meaning', 'ความหมาย')}</th><th>{t('Example', 'ตัวอย่าง')}</th></tr></thead>
            <tbody>
              {filterOps.map(([o, a, b, c]) => <tr key={o}><td><b>{o}</b></td><td>{t(a, b)}</td><td><code>{c}</code></td></tr>)}
            </tbody>
          </table>
        </div>
        <ul>
          <li>{t('contains needs no % in the value. Prisma adds the wildcards.', 'contains ไม่ต้องใส่ % ในค่า Prisma ใส่ wildcard ให้')}</li>
          <li>{t('in and notIn take an array, even for a single value.', 'in และ notIn รับ array แม้มีค่าเดียว')}</li>
        </ul>
      </section>

      {/* 03 COMBINING */}
      <section className="lesson" id="combining">
        {head(2)}
        <p>{t('Fields inside one where join with AND. For anything else, write OR (an array), NOT, or AND explicitly.', 'field ใน where เดียวกันเชื่อมด้วย AND ถ้าต้องการแบบอื่นให้เขียน OR (เป็น array), NOT หรือ AND เอง')}</p>
        <CodeBlock title="AND, OR, NOT" code={AND_OR} />
        <p>{t('The result: admins or editors whose email does not end with @example.com. Try the lecturer\'s exercises on the brand table.', 'ผลลัพธ์: admin หรือ editor ที่ email ไม่ลงท้ายด้วย @example.com ลองแบบฝึกของอาจารย์บนตาราง brand')}</p>
        <BrandLab en={en} />
        {tip('A string range compares in dictionary order, and gte \'A\' matches every string from A onward. For "starts with J" write startsWith, which the lecturer\'s gte and lt pair only imitates.', 'ช่วงของ string เทียบตามลำดับพจนานุกรม และ gte \'A\' ตรงกับทุก string ตั้งแต่ A เป็นต้นไป ถ้าต้องการ "ขึ้นต้นด้วย J" ให้เขียน startsWith ซึ่งคู่ gte กับ lt ของอาจารย์เป็นแค่การเลียนแบบ')}
      </section>

      {/* 04 QUERY */}
      <section className="lesson" id="query">
        {head(3)}
        <p>{t('Filters are not data to save and not the id of one resource, so they travel in the query string. The body carries data, and params carry the id. Class 14 validates the query before the service sees it.', 'filter ไม่ใช่ข้อมูลที่จะบันทึกและไม่ใช่ id ของ resource เดียว จึงส่งใน query string body ใช้ส่งข้อมูล และ params ใช้ส่ง id คลาส 14 ตรวจ query ก่อนที่ service จะได้เห็น')}</p>
        <QueryFlow en={en} />
        <p>{t('The service builds where from an empty object and adds only the fields that arrived. The default DTO keeps the response small.', 'service สร้าง where จาก object ว่าง แล้วเพิ่มเฉพาะ field ที่ส่งมา DTO เริ่มต้นช่วยให้ response เล็ก')}</p>
        <CodeBlock title="default DTO" code={DEFAULT_DTO} />
        <CodeBlock title="product-service.js" code={GET_ALL} />
        <p>{t('Rebuilt from the lecturer\'s description.', 'สร้างใหม่จากคำอธิบายของอาจารย์')}</p>
        <ul>
          <li>{t('color and name use contains, brandId matches exactly, and the prices become a gte and lte pair only when both arrive.', 'color และ name ใช้ contains, brandId ตรงเป๊ะ และราคาจะเป็นคู่ gte กับ lte เมื่อส่งมาครบทั้งสองค่าเท่านั้น')}</li>
          <li>{t('where matches the variable name, so the object shorthand works. take needs take: limit because the variable has a different name.', 'where ตรงกับชื่อตัวแปร จึงใช้ object shorthand ได้ ส่วน take ต้องเขียน take: limit เพราะตัวแปรชื่อไม่เหมือนกัน')}</li>
          <li>{t('The values come from res.locals.input, already trimmed, converted and checked.', 'ค่าทั้งหมดมาจาก res.locals.input ซึ่งตัดช่องว่าง แปลง และตรวจแล้ว')}</li>
        </ul>
        <p>{t('Pick a request to see the where object, the findMany call and the rows.', 'เลือก request เพื่อดู where, การเรียก findMany และแถวที่ได้')}</p>
        <WhereBuilder en={en} />
      </section>

      {/* 05 PAGINATION */}
      <section className="lesson" id="pagination">
        {head(4)}
        <p>{t('Offset pagination skips the rows of earlier pages, then takes one page.', 'offset pagination ข้ามแถวของหน้าก่อน ๆ แล้วเอามาหนึ่งหน้า')}</p>
        <ul>
          <li><code>skip = (page - 1) * limit</code></li>
          <li><code>take = limit</code></li>
        </ul>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>page</th><th>limit</th><th>skip</th><th>{t('Rows returned', 'แถวที่ได้')}</th></tr></thead>
            <tbody>
              {pageRows.map(([p, l, s, r]) => <tr key={p}><td>{p}</td><td>{l}</td><td>{s}</td><td>{r}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('The slide labels the last column take, but take is always the limit. That column shows the rows the page returns.', 'สไลด์ตั้งชื่อคอลัมน์สุดท้ายว่า take แต่ take คือ limit เสมอ คอลัมน์นั้นคือแถวที่หน้านั้นคืน')}</p>
        <PageWindow en={en} />
        <ul>
          <li>{t('The schema from Class 14 supplies the defaults: page 1 and limit 20, with limit between 4 and 100.', 'schema จากคลาส 14 ให้ค่า default: page เป็น 1 และ limit เป็น 20 โดย limit อยู่ระหว่าง 4 ถึง 100')}</li>
          <li>{t('Prisma also supports cursor pagination with cursor and take. The lecturer only showed it on a slide.', 'Prisma รองรับ cursor pagination ด้วย cursor และ take อาจารย์แสดงไว้แค่ในสไลด์')}</li>
        </ul>
      </section>

      {/* 06 RELATIONS */}
      <section className="lesson" id="relations">
        {head(5)}
        <p>{t('include loads related records next to the scalar fields. select returns only the fields you name, which keeps payloads small and keeps sensitive fields out.', 'include โหลด record ที่เกี่ยวข้องมาพร้อม field ปกติ ส่วน select คืนเฉพาะ field ที่ระบุ ทำให้ payload เล็กและไม่เอา field อ่อนไหวออกไป')}</p>
        <CodeBlock title="product-service.js" code={GET_OBJECT} />
        <ul>
          <li>{t('A missing row throws an AppError with 404, so the controller never returns null.', 'ถ้าไม่พบแถวจะ throw AppError พร้อม 404 controller จึงไม่คืน null')}</li>
          <li>{t('Use include on get by id. A findMany with include on a brand that owns many products makes a huge payload.', 'ใช้ include กับการดึงตาม id การใช้ findMany พร้อม include กับ brand ที่มีสินค้าเยอะทำให้ payload ใหญ่มาก')}</li>
          <li>{t('select and include cannot sit side by side at the same level. A select nested inside include is fine.', 'select และ include วางคู่กันที่ระดับเดียวกันไม่ได้ แต่ select ที่ซ้อนอยู่ใน include ใช้ได้')}</li>
        </ul>
        <CodeBlock title="include + select + orderBy" code={BRAND_INCLUDE} />
        <ul>
          <li>{t('orderBy takes an array. The first key sorts, and the next key only breaks ties.', 'orderBy รับ array key แรกใช้เรียง และ key ถัดไปใช้ตัดสินเมื่อค่าเท่ากันเท่านั้น')}</li>
          <li>{t('The default DTO selects brand.name, which nests the name. The service flattens it for the client:', 'DTO เริ่มต้นเลือก brand.name ซึ่งทำให้ชื่อซ้อนอยู่ข้างใน service ทำให้แบนก่อนส่งให้ client:')}</li>
        </ul>
        <CodeBlock title="flatten" code={FLAT} />
        <ShapeToggle en={en} />
      </section>

      {/* 07 EXAM */}
      <section className="lesson" id="exam">
        {head(6)}
        <p>{t('What the lecturer said about the exam, in the order it came up.', 'สิ่งที่อาจารย์พูดเรื่องสอบ ตามลำดับที่พูด')}</p>
        <ul>
          <li>{t('About 50 multiple choice questions, with 1 hour of theory and 2 hours of practical. The exam covers everything after the midterm.', 'ข้อสอบปรนัยประมาณ 50 ข้อ ทฤษฎี 1 ชั่วโมง และปฏิบัติ 2 ชั่วโมง ข้อสอบครอบคลุมทุกอย่างหลังกลางภาค')}</li>
          <li>{t('Filtering data will be on the practical.', 'การกรองข้อมูลออกสอบภาคปฏิบัติแน่นอน')}</li>
          <li>{t('The same auto checker as in class grades the answers. It mostly compares the response body, and some messages must match exactly.', 'ใช้ตัวตรวจอัตโนมัติตัวเดียวกับในคลาส ส่วนใหญ่เทียบ response body และบางข้อความต้องตรงเป๊ะ')}</li>
          <li>{t('You create the project yourself, with no template. Prepare your config in advance. Downloads are allowed only in the first 15 minutes.', 'ต้องสร้างโปรเจกต์เอง ไม่มี template เตรียม config ไว้ล่วงหน้า ดาวน์โหลดได้เฉพาะ 15 นาทีแรก')}</li>
          <li>{t('The lecturer will name the modules: Prisma, Express, MySQL and probably jose. If jose is listed, expect authentication, authorization and tokens.', 'อาจารย์จะบอกชื่อ module: Prisma, Express, MySQL และน่าจะมี jose ถ้ามี jose ให้เตรียมเรื่อง authentication, authorization และ token')}</li>
        </ul>
        {tip('If Prisma will not connect, the fix from Class 14 applies: npx prisma generate, then npx prisma studio. A fresh project in the exam room should not hit that bug.', 'ถ้า Prisma เชื่อมต่อไม่ได้ ใช้วิธีจากคลาส 14: npx prisma generate แล้ว npx prisma studio โปรเจกต์ใหม่ในห้องสอบไม่น่าเจอบั๊กนี้')}
      </section>
    </main>
  );
}
