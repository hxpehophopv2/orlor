// Pure data and helpers behind the INT161 Class 12 widgets (Prisma ORM). Check: node src/components/int161Math.check.mjs
// Text pairs are [English, Thai].

export const snakeToCamel = (s) => s.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());

// The brands table of the lecturer's mobile_distributor database, as db pull reads it.
// [column, Prisma type, attributes the DB tells Prisma, nullable]
export const PULL_COLUMNS = [
  ['id', 'BigInt', '@id @default(autoincrement())', false],
  ['name', 'String', '@unique(map: "name") @db.VarChar(100)', false],
  ['country_of_origin', 'String', '@db.VarChar(100)', false],
  ['website', 'String', '@db.VarChar(255)', true],
  ['is_active', 'Boolean', '@default(true)', false],
  ['created_at', 'DateTime', '@db.Timestamp(0)', true],
];

// One model line. With camel = false it is what db pull writes. With camel = true the field is renamed and @map keeps the column name.
export function pullLine([col, type, attrs, nullable], camel) {
  const field = camel ? snakeToCamel(col) : col;
  const map = camel && field !== col ? ` @map("${col}")` : '';
  return `${field} ${type}${nullable ? '?' : ''} ${attrs}${map}`;
}

// Same call res.json makes. A BigInt has no JSON form, so without the replacer it throws a TypeError.
export function jsonWithBigInt(value, replacer) {
  return JSON.stringify(value, replacer ? (_, v) => (typeof v === 'bigint' ? v.toString() : v) : undefined);
}
export const BRAND_ROW = { id: 1n, name: 'Apple', countryOfOrigin: 'USA' };

// The schema lines the inspector explains. [code, English, Thai, MySQL column]
export const SCHEMA_LINES = [
  ['model brands {', ['One model is one table. brands is the table name, and prisma.brands is what you call in code.', 'หนึ่ง model คือหนึ่งตาราง brands คือชื่อตาราง และ prisma.brands คือที่เรียกใน code'], 'brands'],
  ['id BigInt @id @default(autoincrement())', ['@id marks the primary key. autoincrement lets the database count, so you never send an id. BigInt matches a BIGINT column.', '@id คือ primary key autoincrement ให้ database นับเอง จึงไม่ส่ง id BigInt ตรงกับคอลัมน์ BIGINT'], 'id BIGINT PRIMARY KEY AUTO_INCREMENT'],
  ['name String @unique(map: "name") @db.VarChar(100)', ['@unique means no two brands share a name. @db.VarChar(100) is the exact column type. A duplicate fails in the database, not in Prisma.', '@unique คือห้ามมี brand ชื่อซ้ำ @db.VarChar(100) คือ type จริงของคอลัมน์ ชื่อซ้ำจะพังที่ database ไม่ใช่ที่ Prisma'], 'name VARCHAR(100) UNIQUE'],
  ['countryOfOrigin String @db.VarChar(100) @map("country_of_origin")', ['The field is camelCase because the front end expects it. @map says which snake_case column it reads and writes.', 'field เป็น camelCase เพราะ front end ต้องการแบบนี้ @map บอกว่าอ่านเขียนคอลัมน์ snake_case ตัวไหน'], 'country_of_origin VARCHAR(100) NOT NULL'],
  ['website String? @db.VarChar(255)', ['The ? means the value may be null. Without it the field is required.', '? หมายถึงค่าเป็น null ได้ ถ้าไม่มี ? field นั้นต้องมีค่า'], 'website VARCHAR(255) NULL'],
  ['isActive Boolean @default(true) @map("is_active")', ['@default(true) fills the value when you leave it out.', '@default(true) ใส่ค่าให้เมื่อเราไม่ส่งมา'], 'is_active BOOLEAN DEFAULT TRUE'],
];

// Each CRUD call against the brands table. missing = what happens when the id does not exist.
export const QUERIES = [
  { op: 'findMany', prisma: 'prisma.brands.findMany()',
    old: ["const [rows] = await pool.query('SELECT * FROM brands');", 'return rows;'],
    sql: 'SELECT * FROM brands',
    missing: ['It never fails on empty. You get an empty array.', 'ไม่เคย fail เมื่อว่าง ได้ array ว่าง'] },
  { op: 'findUnique', prisma: 'prisma.brands.findUnique({ where: { id: id } })',
    old: ["const [rows] = await pool.query('SELECT * FROM brands WHERE id = ?', [id]);", 'return rows[0];'],
    sql: 'SELECT ... FROM brands WHERE id = ?',
    missing: ['You get null, not an error. The 404 check is still yours to write.', 'ได้ null ไม่ใช่ error การตรวจ 404 เรายังต้องเขียนเอง'] },
  { op: 'create', prisma: 'prisma.brands.create({ data: brand })',
    old: ["const [r] = await pool.query('INSERT INTO brands (...) VALUES (?, ?, ?)', [...]);", 'return findById(r.insertId);'],
    sql: 'INSERT INTO brands (...) VALUES (...)',
    missing: ['No id to miss. A duplicate name throws error P2002, so catch it and answer 409.', 'ไม่มี id ให้หา ชื่อซ้ำจะ throw error P2002 ให้ catch แล้วตอบ 409'] },
  { op: 'update', prisma: 'prisma.brands.update({ where: { id: id }, data: brand })',
    old: ["await pool.query('UPDATE brands SET ... WHERE id = ?', [..., id]);", 'return findById(id);'],
    sql: 'UPDATE brands SET ... WHERE id = ?',
    missing: ['It throws error P2025 (record not found). Catch it and answer 404.', 'throw error P2025 (ไม่พบ record) ให้ catch แล้วตอบ 404'] },
  { op: 'delete', prisma: 'prisma.brands.delete({ where: { id: id } })',
    old: ["const [r] = await pool.query('DELETE FROM brands WHERE id = ?', [id]);", 'return r.affectedRows;'],
    sql: 'DELETE FROM brands WHERE id = ?',
    missing: ['It throws error P2025 too. The old code had to read affectedRows to know.', 'throw error P2025 เช่นกัน โค้ดเดิมต้องอ่าน affectedRows ถึงจะรู้'] },
];

/* ---------- Class 13: JWT authentication ---------- */

export const b64urlDecode = (s) => new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)));
export const b64urlEncode = (s) => btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

// The example token on the lecture slide (HS256). Its secret is not given, so the signature cannot be recomputed here.
export const SLIDE_JWT = 'eyJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJhQGdtYWkuY29tIiwiaWF0IjoxNzExMzQzNzM1LCJleHAiOjE3MTEzNTA5MzV9.nrKL5p1b2Q_lrs1d2dPvJoIzW54-YihoEdCoZhBDbcc';

// Split a JWT into its three parts and decode the two JSON ones. Reading needs no key: signing is not encryption.
export function decodeJwt(token) {
  const parts = token.split('.');
  return { parts, header: JSON.parse(b64urlDecode(parts[0])), payload: JSON.parse(b64urlDecode(parts[1])), sig: parts[2] };
}

// Same token with the payload edited and the old signature kept, as an attacker would send it.
export function tamper(token, changes) {
  const { parts, payload } = decodeJwt(token);
  return [parts[0], b64urlEncode(JSON.stringify({ ...payload, ...changes })), parts[2]].join('.');
}

// The checks a request meets in authenticate and then authorize, in order. [English, Thai]
export const GATE_STEPS = [
  ['Authorization header is present', 'มี Authorization header'],
  ['Scheme is Bearer, with one token', 'scheme เป็น Bearer และมี token เดียว'],
  ['jwtVerify: signature, issuer, audience, expiry', 'jwtVerify: signature, issuer, audience, expiry'],
  ['typ is Bearer, so it is an access token', 'typ เป็น Bearer จึงเป็น access token'],
  ['authorize: the role is allowed', 'authorize: role ได้รับอนุญาต'],
];
// fail = index of the step that stops the request, or -1 when it reaches the handler.
export const GATE_SCENARIOS = [
  { k: 'valid', label: ['Valid access token', 'access token ที่ถูกต้อง'], fail: -1, status: 200, msg: ['The route handler runs.', 'route handler ทำงาน'] },
  { k: 'none', label: ['No header', 'ไม่มี header'], fail: 0, status: 401, msg: ['Authorization header is required', 'Authorization header is required'] },
  { k: 'scheme', label: ['Token without Bearer', 'token ที่ไม่มี Bearer'], fail: 1, status: 401, msg: ['Use Authorization: Bearer <access_token>', 'Use Authorization: Bearer <access_token>'] },
  { k: 'expired', label: ['Expired or tampered token', 'token หมดอายุหรือถูกแก้'], fail: 2, status: 401, msg: ['Invalid or expired access token', 'Invalid or expired access token'] },
  { k: 'keys', label: ['Key server unreachable', 'ติดต่อ key server ไม่ได้'], fail: 2, status: 503, msg: ['Unable to obtain verification keys', 'Unable to obtain verification keys'] },
  { k: 'refresh', label: ['Refresh token as access token', 'ใช้ refresh token แทน access token'], fail: 3, status: 401, msg: ['An access token is required', 'An access token is required'] },
  { k: 'role', label: ['Valid token, wrong role', 'token ถูก แต่ role ไม่ตรง'], fail: 4, status: 403, msg: ['You do not have permission', 'You do not have permission'] },
];
export const gate = (sc) => GATE_STEPS.map((_, i) => (sc.fail < 0 || i < sc.fail ? 'pass' : i === sc.fail ? 'fail' : 'skip'));

// Demo lifetimes from the class: access token 5 minutes, refresh token about 30. Real values are set on the auth server.
export const ACCESS_MIN = 5;
export const REFRESH_MIN = 30;
export const tokenAt = (minute, access = ACCESS_MIN, refresh = REFRESH_MIN) => (minute < access ? 'valid' : minute < refresh ? 'refresh' : 'login');

// authorize(...allowed): at least one of the user's roles must be allowed. No roles means no access.
export const allows = (userRoles, allowed) => allowed.some((r) => userRoles.includes(r));
export const ROLES = ['student', 'teacher', 'admin', 'customer', 'offline_access'];
export const ROLE_ROUTES = [
  ['/courses', ['student', 'teacher']],
  ['/orders', ['customer']],
  ['/admin/report', ['admin']],
];

/* ---------- Class 14: input validation with Zod ---------- */
// Plain JavaScript copies of the Zod rules the lecturer typed in class, so the widgets run without the library.
// Messages follow Zod 4 wording. Each rule returns { ok, value, issues } with issues as { path, code, message }.

const issue = (path, code, message) => ({ path, code, message });
const tooSmall = (path, what, n) => issue(path, 'too_small', `Too small: expected ${what} to be >=${n}`);
const tooBig = (path, what, n) => issue(path, 'too_big', `Too big: expected ${what} to be <=${n}`);

// The /test route: z.string().trim().toLowerCase().min(4).max(12). Trim and lowercase run first, then the length checks.
export function nameRule(raw) {
  const trimmed = raw.trim();
  const value = trimmed.toLowerCase();
  const issues = [];
  if (value.length < 4) issues.push(issue('name', 'too_small', 'Too small: expected string to have >=4 characters'));
  if (value.length > 12) issues.push(issue('name', 'too_big', 'Too big: expected string to have <=12 characters'));
  return { ok: !issues.length, value, trimmed, issues };
}

// price: z.number() from a query string fails, z.coerce.number() converts first. An empty box means the field was left out (optional).
export function priceRule(raw, coerce) {
  if (raw === '') return { ok: true, value: undefined, issues: [] };
  if (!coerce) return { ok: false, issues: [issue('price', 'invalid_type', 'Invalid input: expected number, received string')] };
  const n = Number(raw);
  if (Number.isNaN(n)) return { ok: false, issues: [issue('price', 'invalid_type', 'Invalid input: expected number, received NaN')] };
  return { ok: true, value: n, issues: [] };
}

// z.object strips keys it does not know. z.strictObject rejects them.
export function objectRule(input, strict) {
  const extra = Object.keys(input).filter((k) => k !== 'name');
  if (strict && extra.length) {
    return { ok: false, issues: [issue('', 'unrecognized_keys', `Unrecognized key${extra.length > 1 ? 's' : ''}: ${extra.map((k) => `"${k}"`).join(', ')}`)] };
  }
  return { ok: true, value: { name: input.name }, issues: [] };
}

// GET /product query, rebuilt from the lecturer's description (the project files were not on a slide). Strict keys, then each field,
// then the both-or-neither price rule and the swap. Paths start with "query" because validate() parses { body, params, query } together.
const KEYS = ['brandId', 'name', 'color', 'minPrice', 'maxPrice', 'page', 'limit'];
const PRICE = /^(0|[1-9]\d{0,6})(\.\d{1,2})?$/;
function intField(raw, path, min, max, dflt) {
  if (raw === undefined) return { value: dflt };
  const n = Number(raw);
  if (raw === '' || !Number.isInteger(n)) return { issue: issue(path, 'invalid_type', 'Invalid input: expected int, received string') };
  if (n < min) return { issue: tooSmall(path, 'number', min) };
  if (n > max) return { issue: tooBig(path, 'number', max) };
  return { value: n };
}
function textField(raw, path, min, max) {
  if (raw === undefined) return {};
  const v = raw.trim();
  if (v.length < min) return { issue: issue(path, 'too_small', `Too small: expected string to have >=${min} characters`) };
  if (v.length > max) return { issue: issue(path, 'too_big', `Too big: expected string to have <=${max} characters`) };
  return { value: v };
}
export function productQuery(query) {
  const issues = [];
  const data = {};
  const unknown = Object.keys(query).filter((k) => !KEYS.includes(k));
  if (unknown.length) issues.push(issue('query', 'unrecognized_keys', `Unrecognized key${unknown.length > 1 ? 's' : ''}: ${unknown.map((k) => `"${k}"`).join(', ')}`));
  const take = (r) => { if (r.issue) issues.push(r.issue); return r.value; };
  if (query.brandId !== undefined) {
    if (/^[1-9]\d*$/.test(query.brandId) && Number(query.brandId) <= Number.MAX_SAFE_INTEGER) data.brandId = BigInt(query.brandId);
    else issues.push(issue('query.brandId', 'invalid_format', 'Invalid string: must match pattern /^[1-9]\\d*$/'));
  }
  const name = take(textField(query.name, 'query.name', 4, 50));
  const color = take(textField(query.color, 'query.color', 1, 30));
  if (name !== undefined) data.name = name;
  if (color !== undefined) data.color = color;
  const prices = {};
  for (const k of ['minPrice', 'maxPrice']) {
    if (query[k] === undefined) continue;
    if (query[k].length <= 11 && PRICE.test(query[k])) prices[k] = Number(query[k]);
    else issues.push(issue(`query.${k}`, 'invalid_format', 'Invalid string: must match the price pattern (up to 7 digits, 2 decimals)'));
  }
  if ((query.minPrice === undefined) !== (query.maxPrice === undefined)) issues.push(issue('query', 'custom', 'Provide both minPrice and maxPrice or neither'));
  else if (prices.minPrice !== undefined && prices.maxPrice !== undefined) {
    data.minPrice = Math.min(prices.minPrice, prices.maxPrice);
    data.maxPrice = Math.max(prices.minPrice, prices.maxPrice);
  }
  data.page = take(intField(query.page, 'query.page', 1, 10000, 1));
  data.limit = take(intField(query.limit, 'query.limit', 4, 100, 20));
  return issues.length ? { ok: false, issues } : { ok: true, data };
}

// The requests the lecturer tried against GET /product, in the order of the demo. limit=101 is added to show the upper edge.
export const QUERY_CASES = [
  {}, { page: '2' }, { page: '2', limit: '6' }, { limit: '3' }, { limit: '60' }, { limit: '101' }, { page: '20000' },
  { minPrice: '40000' }, { minPrice: '40000', maxPrice: '30009' }, { category: 'flagship' }, { color: 'titanium' },
];
export const queryString = (q) => new URLSearchParams(q).toString();

// The status table from the slide. [key, English label, Thai label, status, name, English reason, Thai reason]
export const ERROR_CASES = [
  ['json', 'Malformed JSON', 'JSON ผิดรูปแบบ', 400, 'Bad Request', 'The body is not valid JSON, so it fails before any schema runs.', 'body ไม่ใช่ JSON ที่ถูกต้อง จึงพังก่อนที่ schema ใดจะทำงาน'],
  ['big', 'Body over the limit', 'body ใหญ่เกิน limit', 413, 'Content Too Large', 'The body is bigger than the limit the server allows.', 'body ใหญ่กว่า limit ที่ server อนุญาต'],
  ['media', 'Wrong media type', 'media type ไม่รองรับ', 415, 'Unsupported Media Type', 'The server does not accept this request media type, such as plain text instead of JSON.', 'server ไม่รับ media type ของ request นี้ เช่น ข้อความธรรมดาแทน JSON'],
  ['schema', 'Schema fails', 'schema ไม่ผ่าน', 422, 'Unprocessable Content', 'The JSON is well formed, but it breaks the input contract.', 'JSON ถูกรูปแบบ แต่ผิดข้อตกลงของ input'],
  ['sku', 'Duplicate SKU', 'SKU ซ้ำ', 409, 'Conflict', 'The unique SKU clashes with what is already stored.', 'SKU ที่ต้องไม่ซ้ำชนกับข้อมูลที่เก็บอยู่แล้ว'],
  ['id', 'Id does not exist', 'ไม่มี id นี้', 404, 'Not Found', 'The target resource is absent.', 'ไม่มี resource เป้าหมาย'],
  ['crash', 'Unexpected crash', 'พังโดยไม่คาดคิด', 500, 'Internal Server Error', 'An unexpected failure. Send no internal details to the client.', 'ความผิดพลาดที่ไม่คาดคิด ห้ามส่งรายละเอียดภายในให้ client'],
];

/* ---------- Class 15: filtering, pagination, include and select. Toy data, not the lecturer's database. ---------- */

export const TOY_BRANDS = [
  { id: 1, name: 'Apple', countryOfOrigin: 'United States' },
  { id: 2, name: 'Samsung', countryOfOrigin: 'South Korea' },
  { id: 3, name: 'Huawei', countryOfOrigin: 'China' },
  { id: 4, name: 'Nokia', countryOfOrigin: 'Finland' },
  { id: 5, name: 'Philips', countryOfOrigin: 'Netherlands' },
  { id: 6, name: 'Sony', countryOfOrigin: 'Japan' },
];
export const TOY_PRODUCTS = [
  { id: 1, sku: 'IP15-256', name: 'iPhone 15 Pro', price: 39990, color: 'Titanium', brandId: 1 },
  { id: 2, sku: 'IP14-128', name: 'iPhone 14', price: 25900, color: 'Blue', brandId: 1 },
  { id: 3, sku: 'IP13-128', name: 'iPhone 13', price: 25900, color: 'Midnight', brandId: 1 },
  { id: 4, sku: 'SG-S24U', name: 'Galaxy S24 Ultra', price: 41900, color: 'Titanium', brandId: 2 },
  { id: 5, sku: 'SG-A55', name: 'Galaxy A55', price: 15900, color: 'Navy', brandId: 2 },
  { id: 6, sku: 'SG-TABS9', name: 'Galaxy Tab S9', price: 29900, color: 'Graphite', brandId: 2 },
  { id: 7, sku: 'HW-P60', name: 'Huawei P60 Pro', price: 33990, color: 'Black', brandId: 3 },
  { id: 8, sku: 'HW-NV11', name: 'Nova 11', price: 12990, color: 'Green', brandId: 3 },
  { id: 9, sku: 'NK-3310', name: 'Nokia 3310', price: 1990, color: 'Yellow', brandId: 4 },
];
const brandOf = (id) => TOY_BRANDS.find((b) => b.id === id);

// MySQL's default collation ignores case, so contains and string ranges do too. shortcut: no real collation rules, only lowercase.
const norm = (v) => (typeof v === 'string' ? v.toLowerCase() : Number(v));
const OPS = {
  equals: (a, b) => norm(a) === norm(b),
  contains: (a, b) => norm(a).includes(norm(b)),
  startsWith: (a, b) => norm(a).startsWith(norm(b)),
  endsWith: (a, b) => norm(a).endsWith(norm(b)),
  gt: (a, b) => norm(a) > norm(b),
  gte: (a, b) => norm(a) >= norm(b),
  lt: (a, b) => norm(a) < norm(b),
  lte: (a, b) => norm(a) <= norm(b),
  in: (a, b) => b.some((x) => norm(a) === norm(x)),
  notIn: (a, b) => !b.some((x) => norm(a) === norm(x)),
};
const arr = (x) => (Array.isArray(x) ? x : [x]);
// Fields join with AND. OR needs one match, and an empty OR matches nothing. NOT removes rows that match.
export function matches(row, where = {}) {
  return Object.entries(where).every(([k, v]) => {
    if (k === 'AND') return arr(v).every((w) => matches(row, w));
    if (k === 'OR') return arr(v).some((w) => matches(row, w));
    if (k === 'NOT') return !arr(v).some((w) => matches(row, w));
    const conds = v !== null && typeof v === 'object' && !(typeof v === 'bigint') ? v : { equals: v };
    return Object.entries(conds).every(([op, arg]) => OPS[op](row[k], arg));
  });
}
export const applyWhere = (rows, where) => rows.filter((r) => matches(r, where));

// The where object the lecturer's getAll builds: start empty, add only the fields that arrived.
export function buildWhere(d) {
  const where = {};
  if (d.brandId !== undefined) where.brandId = d.brandId;
  if (d.name !== undefined) where.name = { contains: d.name };
  if (d.color !== undefined) where.color = { contains: d.color };
  if (d.minPrice !== undefined && d.maxPrice !== undefined) where.price = { gte: d.minPrice, lte: d.maxPrice };
  return where;
}

// Prints a value the way the slides write it: bare keys, single quotes, short objects on one line.
export function fmt(v, ind = 0) {
  if (typeof v === 'string') return `'${v}'`;
  if (typeof v === 'bigint') return `${v}n`;
  if (v === null || typeof v !== 'object') return String(v);
  const pad = ' '.repeat(ind + 2);
  const items = Array.isArray(v) ? v.map((x) => fmt(x, ind + 2)) : Object.entries(v).map(([k, x]) => `${k}: ${fmt(x, ind + 2)}`);
  const [o, c] = Array.isArray(v) ? ['[', ']'] : ['{', '}'];
  if (!items.length) return o + c;
  const line = `${o} ${items.join(', ')} ${c}`;
  if (!line.includes('\n') && line.length <= 50) return line;
  return `${o}\n${items.map((s) => pad + s).join(',\n')}\n${' '.repeat(ind)}${c}`;
}

// skip = (page - 1) * limit, take = limit. Past the last page the answer is an empty list.
export function pageWindow(page, limit, total) {
  const skip = (page - 1) * limit;
  const count = Math.max(0, Math.min(limit, total - skip));
  return { skip, take: limit, count, from: count ? skip + 1 : 0, to: count ? skip + count : 0, lastPage: Math.ceil(total / limit) };
}
export const TOY_TOTAL = 95;

// Every query the where builder offers. getAll() runs productQuery first, then buildWhere.
export const WHERE_CASES = [
  {}, { name: 'phone' }, { color: 'Titanium' }, { brandId: '1' }, { minPrice: '40005', maxPrice: '30009' },
  { color: 'Titanium', minPrice: '30009', maxPrice: '40005' }, { page: '2', limit: '4' }, { name: 'abc' },
];
export function runProducts(query) {
  const r = productQuery(query);
  if (!r.ok) return { ok: false, issues: r.issues };
  const { page, limit, ...rest } = r.data;
  const where = buildWhere(rest);
  const all = applyWhere(TOY_PRODUCTS, where);
  const skip = (page - 1) * limit;
  const rows = all.slice(skip, skip + limit).map((p) => ({ sku: p.sku, name: p.name, price: p.price, color: p.color, brand: brandOf(p.brandId).name }));
  const call = `prisma.products.findMany({\n  select: defaultDto,\n  where: ${fmt(where, 2)},\n  skip: ${skip},\n  take: ${limit},\n  orderBy: { id: 'asc' },\n})`;
  return { ok: true, where, call, rows, total: all.length };
}

// The lecturer's live exercises on the brand table. [label, where]
export const BRAND_CASES = [
  [{ countryOfOrigin: { contains: 'land' } }],
  [{ countryOfOrigin: { contains: 'LAND' } }],
  [{ name: { in: ['Apple', 'Samsung', 'Huawei', 'Nokia'] } }],
  [{ name: { in: ['Apple', 'Samsung', 'Huawei', 'Nokia'] }, OR: [{ countryOfOrigin: { contains: 'United' } }, { countryOfOrigin: { contains: 'China' } }] }],
  [{ countryOfOrigin: { gte: 'J', lt: 'K' } }],
  [{ countryOfOrigin: { startsWith: 'J' } }],
].map(([where]) => ({ where, rows: applyWhere(TOY_BRANDS, where) }));

export const orderRows = (rows, order) => [...rows].sort((a, b) => {
  for (const o of order) {
    const [k, dir] = Object.entries(o)[0];
    if (a[k] !== b[k]) return (a[k] > b[k] ? 1 : -1) * (dir === 'desc' ? -1 : 1);
  }
  return 0;
});
// What one brand or product looks like with each option. The Apple row is toy data.
export const SHAPES = (() => {
  const apple = TOY_BRANDS[0];
  const own = TOY_PRODUCTS.filter((p) => p.brandId === 1);
  const pick = ({ sku, name, price }) => ({ sku, name, price });
  const p1 = TOY_PRODUCTS[0];
  return [
    { k: 'plain', code: 'prisma.brands.findUnique({\n  where: { id: 1 },\n})', out: apple },
    { k: 'include', code: 'prisma.brands.findUnique({\n  where: { id: 1 },\n  include: { products: true },\n})', out: { ...apple, products: own } },
    { k: 'nested', code: "prisma.brands.findUnique({\n  where: { id: 1 },\n  include: {\n    products: {\n      select: { sku: true, name: true, price: true },\n      orderBy: [{ price: 'desc' }, { name: 'asc' }],\n    },\n  },\n})", out: { ...apple, products: orderRows(own, [{ price: 'desc' }, { name: 'asc' }]).map(pick) } },
    { k: 'flat', code: "const product = await prisma.products.findUnique({\n  select: defaultDto,\n  where: { id: 1 },\n});\nreturn { ...product, brand: product.brand.name };", out: { sku: p1.sku, name: p1.name, price: p1.price, color: p1.color, brand: apple.name } },
  ];
})();

/* ---------- Lab exam: a suggested 2 hour split. The minutes are ours, not the lecturer's. [id, minutes, English, Thai] ---------- */
export const EXAM_STEPS = [
  ['spec', 10, 'Read the whole spec', 'อ่าน spec ให้ครบ'],
  ['install', 5, 'Open the starter and npm ci', 'เปิด starter และ npm ci'],
  ['env', 5, 'Fill in .env for int161_exam_db', 'กรอก .env สำหรับ int161_exam_db'],
  ['pull', 15, 'db pull, @map, generate', 'db pull, @map, generate'],
  ['mount', 5, 'Mount the router and errorHandler', 'mount router และ errorHandler'],
  ['schemas', 15, 'Zod schemas and validate', 'Zod schema และ validate'],
  ['services', 20, 'Services: filtering and relations', 'service: filtering และ relation'],
  ['paging', 15, 'Pagination with count', 'pagination พร้อม count'],
  ['errors', 15, 'Error cases: 400, 404, 409', 'กรณี error: 400, 404, 409'],
  ['test', 15, 'Run the tests and fix', 'รัน test แล้วแก้'],
];
export function progress(done) {
  const hit = EXAM_STEPS.filter(([id]) => done.includes(id));
  return { count: hit.length, total: EXAM_STEPS.length, minutes: hit.reduce((a, [, m]) => a + m, 0), percent: Math.round((hit.length / EXAM_STEPS.length) * 100) };
}
