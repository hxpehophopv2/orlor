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
