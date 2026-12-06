import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import { validators, zodBuiltins, parseVsSafe } from '../data/int161Tables';
import CodeBlock from '../components/CodeBlock';
import Terminal from '../components/Terminal';
import { ValidationPipeline } from '../components/INT161Diagrams';
import { NamePlayground, StrictToggle, QueryLab, ErrorPicker } from '../components/INT161Visuals';
import { TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };

const MANUAL = [
  "app.post('/user', (req, res, next) => {",
  '  const { name, email } = req.body;',
  "  if (!name || !email?.includes('@')) {",
  "    return next(new Error('Invalid input'));",
  '  }',
  '  next();',
  '});',
].join('\n');

const ZOD_BASIC = [
  "import { z } from 'zod';",
  '',
  'const title = z.string().trim().min(1).max(120);',
  "const result = title.safeParse('    Workbook   ');",
  'if (result.success) {',
  "  console.log(result.data); // 'Workbook'",
  '}',
].join('\n');

const USER_MODEL = [
  'model User {',
  '  id        Int      @id @default(autoincrement())',
  '  email     String   @unique',
  '  name      String',
  '  age       Int?',
  '  role      Role     @default(USER)',
  '  createdAt DateTime @default(now())',
  '}',
].join('\n');

const USER_SCHEMA = [
  'export const createUserSchema = z.object({',
  "  email: z.string().email('Invalid email format'),",
  "  name: z.string().min(2, 'Name must be at least 2 characters'),",
  '  age: z.number().int().positive().optional(),',
  "  role: z.enum(['USER', 'ADMIN']).default('USER'),",
  '});',
  '',
  '// The type comes from the schema, so no hand-written interface',
  'export type CreateUserInput = z.infer<typeof createUserSchema>;',
].join('\n');

const COERCE = [
  'const paginationSchema = z.object({',
  '  page: z.coerce.number().int().min(1).default(1),',
  '  limit: z.coerce.number().int().min(1).max(100).default(10),',
  '});',
  '',
  '// req.query { page: "2", limit: "20" } becomes { page: 2, limit: 20 }',
].join('\n');

const REFINE = [
  'const promotion = z.strictObject({',
  '  start: z.iso.datetime(),',
  '  end: z.iso.datetime(),',
  '}).refine(',
  '  (value) => Date.parse(value.end) > Date.parse(value.start),',
  "  { path: ['end'], message: 'End must follow start' },",
  ');',
].join('\n');

const VALIDATE = [
  'export const validate = (locations) => async (req, res, next) => {',
  '  const schema = z.object(locations);',
  '  const result = await schema.safeParseAsync({',
  '    body: req.body, params: req.params, query: req.query,',
  '  });',
  '  if (!result.success) {',
  '    return res.status(422).json({',
  '      error: {',
  "        code: 'VALIDATION_FAILED',",
  '        issues: result.error.issues.map((i) => ({',
  "          path: i.path.join('.'), code: i.code, message: i.message,",
  '        })),',
  '      },',
  '    });',
  '  }',
  '  res.locals.input = result.data; // trusted copy, apart from the raw request',
  '  next();',
  '};',
].join('\n');

const ROUTER = [
  "router.post('/', validate({ body: productCreateSchema }), async (req, res) => {",
  '  const object = res.locals.input.body;',
  '  res.status(201).json(await createObject(object));',
  '});',
  '',
  "router.put('/:id', validate({ params: idParamsSchema, body: productCreateSchema }), async (req, res) => {",
  '  const id = res.locals.input.params.id;',
  '  const object = res.locals.input.body;',
  '  res.json(await updateObject(id, object));',
  '});',
].join('\n');

const PROJECT = [
  '// Rebuilt from the lecturer\'s description. These files were not on a slide.',
  'export const text = (max, min = 1) => z.string().trim().min(min).max(max);',
  '',
  'export const paginationFields = {',
  '  page: z.coerce.number().int().min(1).max(10000).default(1),',
  '  limit: z.coerce.number().int().min(4).max(100).default(20),',
  '};',
].join('\n');

const cmd = (c) => <span className="ln"><span className="t-user">$</span> <span className="t-cmd">{c}</span></span>;

export default function INT161_Class14() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[14];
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

      {/* 01 WHAT */}
      <section className="lesson" id="what">
        {head(0)}
        <p>{t('Input validation checks that the data sent to your API is correct before the app uses it.', 'input validation ตรวจว่าข้อมูลที่ส่งมาที่ API ถูกต้องก่อนที่แอปจะนำไปใช้')}</p>
        <ul>
          <li>{t('A request has three parts to check: the body, the query and the route params. Headers can be checked too, such as a token.', 'request มีสามส่วนให้ตรวจ คือ body, query และ route params ตรวจ header ได้ด้วย เช่น token')}</li>
          <li>{t('Check that required fields are filled, that the format is right (email, IP address, phone number) and that values are in range (a date before or after another, an age range).', 'ตรวจว่า field ที่จำเป็นไม่ว่าง รูปแบบถูก (email, IP address, เบอร์โทร) และค่าอยู่ในช่วง (วันที่ก่อนหรือหลังอีกวัน ช่วงอายุ)')}</li>
          <li>{t('A valid format does not prove something exists. A well-formed email may belong to nobody, which is why sites send an OTP.', 'รูปแบบที่ถูกไม่ได้พิสูจน์ว่ามีอยู่จริง email ที่รูปแบบถูกอาจไม่มีเจ้าของ เว็บจึงส่ง OTP')}</li>
          <li>{t('Validate on the front end for quick feedback and on the back end for safety. Anyone can call your API without going through the front end.', 'ตรวจที่ front end เพื่อให้ผู้ใช้เห็นผลเร็ว และตรวจที่ back end เพื่อความปลอดภัย ใครก็เรียก API ได้โดยไม่ผ่าน front end')}</li>
          <li>{t('Business rules belong in the service layer. This class covers only the shape of the input.', 'business rule อยู่ใน service layer คลาสนี้ครอบคลุมแค่รูปร่างของ input')}</li>
        </ul>
        <p>{t('Validation prevents application errors, adds a layer against injection, gives clients useful messages and keeps the database clean.', 'validation ป้องกัน error ของแอป เพิ่มอีกชั้นป้องกัน injection ให้ client ได้ข้อความที่มีประโยชน์ และรักษา database ให้สะอาด')}</p>
      </section>

      {/* 02 PRISMA */}
      <section className="lesson" id="prisma">
        {head(1)}
        <p>{t('schema.prisma has types, but TypeScript types disappear at runtime. In Express, req.body, req.query and req.params are untrusted input.', 'schema.prisma มี type แต่ type ของ TypeScript หายไปตอนรัน ใน Express ค่า req.body, req.query และ req.params เป็น untrusted input')}</p>
        <p>{t('Without validation, four things go wrong.', 'ถ้าไม่มี validation จะมีสี่เรื่องที่พัง')}</p>
        <ol>
          <li>{t('A bad value reaches Prisma, and a cryptic 500 such as PrismaClientValidationError reaches the user.', 'ค่าที่ผิดไปถึง Prisma และผู้ใช้ได้ 500 ที่อ่านไม่รู้เรื่อง เช่น PrismaClientValidationError')}</li>
          <li>{t('Checks like if (!req.body.email) end up scattered through the controllers.', 'การตรวจแบบ if (!req.body.email) กระจายอยู่ทั่ว controller')}</li>
          <li>{t('Empty strings, bad emails and negative ages get into the database. A NOT NULL column accepts "".', 'string ว่าง email ที่ผิด และอายุติดลบเข้าไปอยู่ใน database คอลัมน์ NOT NULL รับ "" ได้')}</li>
          <li>{t('req.query.page arrives as the string "1", which breaks skip and take because they need numbers.', 'req.query.page มาเป็น string "1" ซึ่งทำให้ skip และ take พังเพราะต้องการตัวเลข')}</li>
        </ol>
        {warn('Validation adds a layer against SQL injection. The main defense is parameterized queries, which Prisma already uses.', 'validation เพิ่มอีกชั้นป้องกัน SQL injection แต่การป้องกันหลักคือ parameterized query ซึ่ง Prisma ใช้อยู่แล้ว')}
      </section>

      {/* 03 PIPELINE */}
      <section className="lesson" id="pipeline">
        {head(2)}
        <p>{t('Validation is a middleware. It runs in the router, before the controller, and rejects bad data with an error.', 'validation คือ middleware ทำงานใน router ก่อน controller และปฏิเสธข้อมูลที่ผิดด้วย error')}</p>
        <ValidationPipeline en={en} />
        <ul>
          <li>{t('Attach it per method, not per router prefix. GET, POST and PUT each check different parts of the request.', 'ผูกกับแต่ละ method ไม่ใช่ทั้ง router prefix GET, POST และ PUT ตรวจส่วนของ request ต่างกัน')}</li>
          <li>{t('Authenticate comes before validate, like a security guard at the door before anyone gets in to fill out a form.', 'authenticate มาก่อน validate เหมือนยามหน้าประตูที่ตรวจก่อนจะให้ใครเข้าไปกรอกฟอร์ม')}</li>
          <li>{t('OWASP is the Open Worldwide Application Security Project, the group behind the standard lists of web security risks. It used to be called the Open Web Application Security Project.', 'OWASP คือ Open Worldwide Application Security Project กลุ่มที่ทำรายการความเสี่ยงด้านความปลอดภัยของเว็บที่ใช้เป็นมาตรฐาน เดิมชื่อ Open Web Application Security Project')}</li>
        </ul>
        <p>{t('You can validate by hand inside one route, and it gets messy fast. This is the slide\'s example. The slide calls next twice and crashes when email is missing. This version returns after the error and uses email?.includes.', 'จะตรวจเองใน route เดียวก็ได้ แต่รกเร็วมาก นี่คือตัวอย่างในสไลด์ ในสไลด์เรียก next สองครั้งและพังเมื่อไม่มี email เวอร์ชันนี้ return หลัง error และใช้ email?.includes')}</p>
        <CodeBlock title="manual validation" code={MANUAL} />
      </section>

      {/* 04 LIBRARIES */}
      <section className="lesson" id="libraries">
        {head(3)}
        <p>{t('Express validators come in two styles: schema-based, and middleware-based.', 'validator ของ Express มีสองแบบ คือ schema-based และ middleware-based')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Style', 'แบบ')}</th><th>{t('Notes', 'หมายเหตุ')}</th></tr></thead>
            <tbody>
              {validators.map(([n, a, b, a2, b2]) => <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('The class used Joi last year. This year it uses Zod, which AI coding tools recommend for new projects.', 'ปีที่แล้วคลาสใช้ Joi ปีนี้ใช้ Zod ซึ่งเครื่องมือ AI สำหรับเขียนโค้ดแนะนำสำหรับโปรเจกต์ใหม่')}</p>
      </section>

      {/* 05 ZOD */}
      <section className="lesson" id="zod">
        {head(4)}
        <Terminal title="install">
          {cmd('npm install zod')}
        </Terminal>
        <p>{t('Two steps: define a schema, then parse data against it. A third step, inferring the TypeScript type, only applies to TypeScript projects.', 'สองขั้น: กำหนด schema แล้ว parse ข้อมูลตามมัน ขั้นที่สาม คือ infer type ของ TypeScript ใช้เฉพาะโปรเจกต์ TypeScript')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Behavior', 'พฤติกรรม')}</th></tr></thead>
            <tbody>
              {parseVsSafe.map(([m, a, b]) => <tr key={m}><td><code>{m}</code></td><td>{t(a, b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <CodeBlock title="safeParse" code={ZOD_BASIC} />
        <ul>
          <li>{t('safeParse hands back a new object. The request stays unchanged, and transforms such as trim apply to the copy. Carry on with result.data.', 'safeParse ส่ง object ใหม่กลับมา request ไม่เปลี่ยน และ transform เช่น trim ทำกับสำเนา ให้ใช้ result.data ต่อ')}</li>
        </ul>
        <p>{t('Type a name and a price. This rebuilds the lecturer\'s /test route.', 'พิมพ์ name และ price ตัวอย่างนี้สร้าง route /test ของอาจารย์ขึ้นมาใหม่')}</p>
        <NamePlayground en={en} />
      </section>

      {/* 06 OBJECTS */}
      <section className="lesson" id="objects">
        {head(5)}
        <p>{t('z.object describes a record field by field. The slide sets it next to the Prisma User model.', 'z.object อธิบาย record ทีละ field สไลด์วางคู่กับ model User ของ Prisma')}</p>
        <CodeBlock title="schema.prisma" code={USER_MODEL} />
        <CodeBlock title="user-schema.ts" code={USER_SCHEMA} />
        <ul>
          <li>{t('role has a default, so a missing field is filled in. age is optional, so it may be left out.', 'role มี default จึงเติมให้เมื่อ field หายไป ส่วน age เป็น optional จึงไม่ส่งมาก็ได้')}</li>
          <li>{t('The messages in email and name are custom. Without them Zod writes its own.', 'ข้อความใน email และ name เป็นข้อความที่เราเขียนเอง ถ้าไม่ใส่ Zod จะเขียนให้เอง')}</li>
        </ul>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Code', 'โค้ด')}</th><th>{t('Meaning', 'ความหมาย')}</th></tr></thead>
            <tbody>
              {zodBuiltins.map(([w, c, a, b]) => <tr key={w}><td><b>{w}</b></td><td><code>{c}</code></td><td>{t(a, b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('Both object schemas check the declared fields. They differ on unknown ones.', 'object schema ทั้งสองแบบตรวจ field ที่ประกาศไว้ ต่างกันที่ field ที่ไม่รู้จัก')}</p>
        <StrictToggle en={en} />
        {tip('Which one to use is an agreement between the front end and back end teams. The lecturer said this difference may come up as an exam question.', 'จะใช้แบบไหนเป็นข้อตกลงระหว่างทีม front end และ back end อาจารย์บอกว่าความต่างนี้อาจออกเป็นข้อสอบ')}
      </section>

      {/* 07 COERCE */}
      <section className="lesson" id="coerce">
        {head(6)}
        <p>{t('req.params.id and req.query.limit are always strings, such as "42". Prisma wants numbers for where: { id: 42 } and take: 10. z.coerce converts first, then checks.', 'req.params.id และ req.query.limit เป็น string เสมอ เช่น "42" แต่ Prisma ต้องการตัวเลขใน where: { id: 42 } และ take: 10 z.coerce แปลงก่อนแล้วค่อยตรวจ')}</p>
        <CodeBlock title="pagination" code={COERCE} />
        <ul>
          <li>{t('A repeated key such as ?page=1&page=2 arrives as an array, so coerce rejects it.', 'key ที่ซ้ำ เช่น ?page=1&page=2 มาเป็น array coerce จึงปฏิเสธ')}</li>
        </ul>
        <p>{t('.refine adds a rule the built-in validators cannot express, such as a start date and an end date. Return true to pass or false to raise an issue.', '.refine เพิ่มกฎที่ validator ที่มีมาให้เขียนไม่ได้ เช่น วันเริ่มและวันจบ คืน true เพื่อผ่าน หรือ false เพื่อสร้าง issue')}</p>
        <CodeBlock title="refine" code={REFINE} />
        <ul>
          <li>{t('path: [\'end\'] puts the error on the end field. Swapping the two values in a transform is the other option.', 'path: [\'end\'] วาง error ไว้ที่ field end อีกทางเลือกคือสลับสองค่าใน transform')}</li>
        </ul>
      </section>

      {/* 08 MIDDLEWARE */}
      <section className="lesson" id="middleware">
        {head(7)}
        <p>{t('One middleware parses everything in a single step and keeps the trusted copy apart from the raw request.', 'middleware ตัวเดียว parse ทุกอย่างในขั้นเดียว และเก็บสำเนาที่เชื่อถือได้แยกจาก request ดิบ')}</p>
        <CodeBlock title="src/middlewares/validate.js" code={VALIDATE} />
        <ul>
          <li>{t('validate takes an object of input parts, such as { body: schemaX, params: schemaY, query: schemaZ }.', 'validate รับ object ของส่วน input เช่น { body: schemaX, params: schemaY, query: schemaZ }')}</li>
          <li>{t('On failure it answers 422 with a code and the list of issues. On success it stores result.data in res.locals.input and calls next().', 'เมื่อไม่ผ่านจะตอบ 422 พร้อม code และรายการ issue เมื่อผ่านจะเก็บ result.data ไว้ที่ res.locals.input และเรียก next()')}</li>
          <li>{t('Never overwrite req.body. Keep the raw request and the validated copy apart.', 'อย่าเขียนทับ req.body เก็บ request ดิบและสำเนาที่ตรวจแล้วแยกกัน')}</li>
        </ul>
        <CodeBlock title="product router" code={ROUTER} />
        <p>{t('The schemas behind the product routes, rebuilt from the lecturer\'s description.', 'schema ที่อยู่หลัง route ของ product สร้างใหม่จากคำอธิบายของอาจารย์')}</p>
        <ul>
          <li>{t('id: digits only, no leading zero, up to the largest safe integer, then converted to BigInt.', 'id: ตัวเลขล้วน ไม่ขึ้นต้นด้วย 0 ไม่เกินจำนวนเต็มที่ปลอดภัยที่ใหญ่สุด แล้วแปลงเป็น BigInt')}</li>
          <li>{t('text(max, min = 1): a trimmed string. Min comes last because it has a default.', 'text(max, min = 1): string ที่ตัดช่องว่างแล้ว min อยู่ท้ายสุดเพราะมีค่า default')}</li>
          <li>{t('price: up to 7 digits before the point and 2 after, then converted to a number.', 'price: ก่อนจุดไม่เกิน 7 หลัก หลังจุด 2 หลัก แล้วแปลงเป็นตัวเลข')}</li>
          <li>{t('page defaults to 1 and tops out at 10000. limit defaults to 20 and runs from 4 to 100.', 'page มี default เป็น 1 และสูงสุด 10000 limit มี default เป็น 20 และอยู่ระหว่าง 4 ถึง 100')}</li>
          <li>{t('The product query is strict, takes minPrice and maxPrice together or not at all, and swaps them when min is above max.', 'query ของ product เป็น strict รับ minPrice กับ maxPrice พร้อมกันหรือไม่รับเลย และสลับให้เมื่อ min มากกว่า max')}</li>
        </ul>
        <CodeBlock title="schemas/common-schema.js" code={PROJECT} />
        <p>{t('Pick a request to see what validate answers.', 'เลือก request เพื่อดูว่า validate ตอบอะไร')}</p>
        <QueryLab en={en} />
        {tip('If Prisma will not connect in the exam room, run npx prisma generate, then npx prisma studio to test the connection, then npm i, and start again.', 'ถ้า Prisma เชื่อมต่อไม่ได้ในห้องสอบ ให้รัน npx prisma generate แล้ว npx prisma studio เพื่อทดสอบการเชื่อมต่อ จากนั้น npm i แล้วเริ่มใหม่')}
      </section>

      {/* 09 ERRORS */}
      <section className="lesson" id="errors">
        {head(8)}
        <p>{t('An error contract is the set of status codes you always use for the same failure. Agree on it with the Product Owner and write it down for both teams.', 'error contract คือชุด status code ที่ใช้กับความผิดพลาดแบบเดียวกันเสมอ ตกลงกับ Product Owner และเขียนไว้ให้ทั้งสองทีม')}</p>
        <ErrorPicker en={en} />
        <p>{t('Input policies for write endpoints:', 'นโยบาย input สำหรับ endpoint ที่เขียนข้อมูล:')}</p>
        <ul>
          <li>{t('Reject unknown keys.', 'ปฏิเสธ key ที่ไม่รู้จัก')}</li>
          <li>{t('Require JSON numbers for numeric body fields, not quoted strings.', 'บังคับให้ field ตัวเลขใน body เป็นตัวเลข JSON ไม่ใช่ string ในเครื่องหมายคำพูด')}</li>
          <li>{t('Trim titles before checking their length. If trailing spaces carry meaning in your data, do not trim.', 'ตัดช่องว่างของ title ก่อนตรวจความยาว ถ้าช่องว่างท้ายมีความหมายกับข้อมูลของคุณ อย่าตัด')}</li>
          <li>{t('Use a restricted alphabet and a case policy for the SKU.', 'ใช้ชุดตัวอักษรที่จำกัดและนโยบายตัวพิมพ์ใหญ่เล็กสำหรับ SKU')}</li>
          <li>{t('Set upper bounds for strings, arrays and pagination.', 'กำหนดขอบบนให้ string, array และ pagination')}</li>
        </ul>
        {tip('The lecturer likely expects the exam project to bring Prisma, validation and authentication together.', 'อาจารย์คาดว่าโปรเจกต์สอบน่าจะรวม Prisma, validation และ authentication เข้าด้วยกัน')}
      </section>
    </main>
  );
}
