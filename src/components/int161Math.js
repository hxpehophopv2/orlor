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
