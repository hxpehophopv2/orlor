// Tables for the INT161 class pages. Rows hold the English and Thai text side by side.

// Class 12. [object side, table side, English note, Thai note]
export const ormMap = [
  ['class or entity', 'table', 'One model per table.', 'หนึ่ง model ต่อหนึ่งตาราง'],
  ['object', 'row', 'One brand object is one row of brands.', 'brand หนึ่ง object คือหนึ่งแถวของ brands'],
  ['property', 'column', 'countryOfOrigin reads country_of_origin.', 'countryOfOrigin อ่านคอลัมน์ country_of_origin'],
  ['method call', 'SQL statement', 'findMany() runs SELECT. The ORM writes the SQL for you.', 'findMany() รัน SELECT ORM เขียน SQL ให้'],
];

// Class 12. [part, English, Thai, command]
export const prismaParts = [
  ['Prisma Client', 'Generated query code that your service calls. It replaces the repository.', 'โค้ด query ที่ถูก generate ให้ service เรียก ใช้แทน repository', 'npx prisma generate'],
  ['Prisma Studio', 'A web page to look at and edit the data. A quick stand-in for MySQL Workbench.', 'หน้าเว็บสำหรับดูและแก้ข้อมูล ใช้แทน MySQL Workbench เวลาดูเร็วๆ', 'npx prisma studio'],
  ['Prisma Migrate', 'Changes the database from your schema. The lecturer does not teach it, because it can lose data.', 'แก้ database ตาม schema ของเรา อาจารย์ไม่สอน เพราะทำข้อมูลหายได้', 'prisma migrate'],
];

// Class 12. [row, Thai row, English migrate, English db pull, Thai migrate, Thai db pull]
export const migrateVsPull = [
  ['Direction', 'ทิศทาง', 'Schema to database', 'Database to schema', 'schema ไป database', 'database มาเป็น schema'],
  ['You start with', 'เริ่มจาก', 'A schema you write by hand', 'A database that already exists', 'schema ที่เขียนเอง', 'database ที่มีอยู่แล้ว'],
  ['Command', 'คำสั่ง', 'prisma migrate', 'npx prisma db pull', 'prisma migrate', 'npx prisma db pull'],
  ['Watch for', 'ระวัง', 'It can change or drop tables, so data can be lost.', 'It only reads. Names stay snake_case, so add @map yourself.', 'แก้หรือลบตารางได้ ข้อมูลจึงหายได้', 'แค่อ่าน ชื่อยังเป็น snake_case ต้องเติม @map เอง'],
];

// Class 13. [claim, name, English, Thai]
export const jwtClaims = [
  ['iss', 'Issuer', 'Who issued the token: the auth server URL.', 'ใครออก token: URL ของ auth server'],
  ['sub', 'Subject', 'Who the token is about: the user id.', 'token นี้เป็นของใคร: user id'],
  ['aud', 'Audience', 'Which app the token is for. A token for another audience is rejected.', 'token นี้ใช้กับแอปไหน token ของ audience อื่นจะถูกปฏิเสธ'],
  ['exp', 'Expiration', 'When the token stops being valid. In seconds since 1970.', 'เวลาที่ token หมดอายุ หน่วยเป็นวินาทีนับจากปี 1970'],
  ['nbf', 'Not before', 'The token is not valid before this time.', 'token ใช้ไม่ได้ก่อนเวลานี้'],
  ['iat', 'Issued at', 'When the token was issued. Also in seconds.', 'เวลาที่ออก token หน่วยเป็นวินาทีเช่นกัน'],
  ['jti', 'JWT ID', 'A unique id for this one token.', 'id ที่ไม่ซ้ำของ token ใบนี้'],
];

// Class 13. [row, Thai row, English signing, English encryption, Thai signing, Thai encryption]
export const signVsEncrypt = [
  ['Protects', 'ปกป้อง', 'Integrity: the data was not changed.', 'Confidentiality: the data stays hidden.', 'integrity: ข้อมูลไม่ถูกแก้', 'confidentiality: ข้อมูลถูกซ่อน'],
  ['Can anyone read the payload?', 'ใครอ่าน payload ได้ไหม', 'Yes. It is only base64url.', 'No, not without the key.', 'ได้ เพราะเป็นแค่ base64url', 'ไม่ได้ ถ้าไม่มี key'],
  ['Algorithms', 'อัลกอริทึม', 'HMAC (HS256), RSA, ECDSA', 'JWE, not used in this class', 'HMAC (HS256), RSA, ECDSA', 'JWE ไม่ใช้ในคลาสนี้'],
];

// Class 13. [code, name, English, Thai]
export const authStatus = [
  ['401', 'Unauthorized', 'No token, a bad header, an invalid or expired token, a refresh token, or no req.user in authorize.', 'ไม่มี token, header ผิด, token ไม่ถูกต้องหรือหมดอายุ, ส่ง refresh token มา หรือไม่มี req.user ใน authorize'],
  ['403', 'Forbidden', 'The token is fine, but none of the user\'s roles is allowed.', 'token ถูกต้อง แต่ไม่มี role ไหนของผู้ใช้ที่ได้รับอนุญาต'],
  ['503', 'Service Unavailable', 'The API could not fetch the public keys, so it cannot verify anything.', 'API ดึง public key ไม่ได้ จึง verify อะไรไม่ได้'],
];

// Class 13. [model, English how, Thai how, example]
export const authzModels = [
  ['RBAC', 'Users get roles. Roles carry the permissions.', 'ผู้ใช้ได้ role และ role มีสิทธิ์', 'admin, user, editor'],
  ['PBAC', 'Users hold specific permissions, one by one.', 'ผู้ใช้ถือสิทธิ์เจาะจงทีละข้อ', 'book:create, book:delete, order:view'],
  ['ABAC', 'A policy over attributes of the user, the resource and the situation.', 'นโยบายที่ดู attribute ของผู้ใช้ ทรัพยากร และสถานการณ์', 'ALLOW if department == "Finance" AND resource.type == "Invoice" AND time < 6pm'],
];

// Class 14. [name, English kind, English note, Thai kind, Thai note]
export const validators = [
  ['Joi', 'Schema-based', 'Declarative schemas from the Hapi team. Used last year.', 'schema-based', 'declarative schema จากทีม Hapi ปีที่แล้วใช้ตัวนี้'],
  ['express-validator', 'Middleware-based', 'Uses validator.js inside and plugs straight into Express routes.', 'middleware-based', 'ใช้ validator.js ข้างใน และเสียบเข้ากับ route ของ Express ได้ตรงๆ'],
  ['Yup', 'Schema-based', 'Inspired by Joi. Common with React and Formik.', 'schema-based', 'ได้แรงบันดาลใจจาก Joi นิยมใช้กับ React และ Formik'],
  ['Zod', 'Schema-based, TypeScript native', 'Checks at runtime and infers the TypeScript type. The class uses it.', 'schema-based, TypeScript native', 'ตรวจตอนรันและ infer type ของ TypeScript ให้ คลาสนี้ใช้ตัวนี้'],
  ['Valibot', 'Schema-based', 'Similar to Zod and lightweight.', 'schema-based', 'คล้าย Zod และเบากว่า'],
];

// Class 14. [what, code, English, Thai]
export const zodBuiltins = [
  ['String length', 'z.string().min(3).max(50)', 'At least 3 and at most 50 characters.', 'อย่างน้อย 3 และไม่เกิน 50 ตัวอักษร'],
  ['String formats', 'z.string().email()', 'Also .url() and .uuid().', 'ใช้ .url() และ .uuid() ได้เช่นกัน'],
  ['Clean up', 'z.string().trim()', 'Removes the spaces at both ends. .toLowerCase() lowercases.', 'ตัดช่องว่างหัวท้าย ส่วน .toLowerCase() ทำเป็นตัวพิมพ์เล็ก'],
  ['Numbers', 'z.number().int().positive()', 'A whole number above 0. .min(0).max(100) sets a range.', 'จำนวนเต็มที่มากกว่า 0 ใช้ .min(0).max(100) กำหนดช่วง'],
  ['optional', 'z.string().optional()', 'string or undefined: the field can be left out.', 'string หรือ undefined: ไม่ส่ง field นี้ได้'],
  ['nullable', 'z.string().nullable()', 'string or null. Matches a Prisma String? column.', 'string หรือ null ตรงกับคอลัมน์ String? ของ Prisma'],
  ['nullish', 'z.string().nullish()', 'string, null or undefined.', 'string, null หรือ undefined'],
];

// Class 14. [method, English, Thai]
export const parseVsSafe = [
  ['.parse(data)', 'Throws an error when validation fails. Use it inside try and catch, or behind a central error handler.', 'throw error เมื่อ validation ไม่ผ่าน ใช้ใน try และ catch หรือหลัง error handler กลาง'],
  ['.safeParse(data)', 'Never throws. Returns { success: true, data } or { success: false, error }.', 'ไม่ throw เลย คืน { success: true, data } หรือ { success: false, error }'],
];

// Class 15. [method, English, Thai, example]
export const prismaCrud = [
  ['create()', 'Creates a single record.', 'สร้างหนึ่งรายการ', "prisma.user.create({ data: { name: 'Alice' } })"],
  ['createMany()', 'Creates many records in one call. skipDuplicates: true ignores duplicates instead of failing.', 'สร้างหลายรายการในครั้งเดียว skipDuplicates: true ข้ามรายการซ้ำแทนที่จะ fail', 'prisma.user.createMany({ data: [...], skipDuplicates: true })'],
  ['findUnique()', 'One record by a unique field, such as id or email.', 'หนึ่งรายการจาก field ที่ไม่ซ้ำ เช่น id หรือ email', 'prisma.user.findUnique({ where: { id: 1 } })'],
  ['findFirst()', 'The first record that matches the criteria.', 'รายการแรกที่ตรงเงื่อนไข', "prisma.user.findFirst({ where: { name: 'Alice' } })"],
  ['findMany()', 'All records that match. With no arguments it returns every record.', 'ทุกรายการที่ตรงเงื่อนไข ถ้าไม่ใส่อะไรจะได้ทุกรายการ', 'prisma.user.findMany({ where: {...} })'],
  ['update()', 'Updates one unique record.', 'แก้หนึ่งรายการที่ระบุได้ไม่ซ้ำ', "prisma.user.update({ where: { id: 1 }, data: { name: 'New' } })"],
  ['updateMany()', 'Updates every record that matches.', 'แก้ทุกรายการที่ตรงเงื่อนไข', "prisma.user.updateMany({ where: {...}, data: {...} })"],
  ['upsert()', 'Updates the record if it exists and creates it if it does not.', 'แก้รายการถ้ามีอยู่ และสร้างใหม่ถ้ายังไม่มี', 'prisma.user.upsert({ where, update, create })'],
  ['delete()', 'Deletes one unique record.', 'ลบหนึ่งรายการที่ระบุได้ไม่ซ้ำ', 'prisma.user.delete({ where: { id: 1 } })'],
  ['deleteMany()', 'Deletes every record that matches.', 'ลบทุกรายการที่ตรงเงื่อนไข', "prisma.user.deleteMany({ where: { name: { contains: 'Test' } } })"],
];

// Class 15. [operator, English, Thai, example]
export const filterOps = [
  ['equals', 'Exact value. Writing the bare value does the same.', 'ค่าตรงเป๊ะ เขียนแค่ค่าเปล่า ๆ ก็เหมือนกัน', "name: 'Alice'"],
  ['contains', 'Part of a string. Prisma adds the % wildcards for you.', 'ส่วนหนึ่งของ string Prisma ใส่ % ให้เอง', "name: { contains: 'phone' }"],
  ['startsWith / endsWith', 'The start or the end of a string.', 'ต้นหรือท้ายของ string', "email: { endsWith: '@example.com' }"],
  ['gt / gte', 'Greater than, or greater than or equal to.', 'มากกว่า หรือมากกว่าเท่ากับ', 'price: { gte: 100 }'],
  ['lt / lte', 'Less than, or less than or equal to.', 'น้อยกว่า หรือน้อยกว่าเท่ากับ', 'price: { lte: 500 }'],
  ['in', 'Matches any value in an array.', 'ตรงกับค่าใดค่าหนึ่งใน array', "name: { in: ['Apple', 'Nokia'] }"],
  ['notIn', 'Matches anything except the values in the array.', 'ตรงกับทุกอย่างยกเว้นค่าใน array', 'id: { notIn: [1, 2, 3] }'],
];

// Class 15. The slide table, with the take column fixed. [page, limit, skip, rows returned]
export const pageRows = [[1, 10, 0, '1 to 10'], [2, 10, 10, '11 to 20'], [3, 10, 20, '21 to 30'], [9, 10, 80, '81 to 90']];
