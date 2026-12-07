// Run: node src/components/int161Math.check.mjs
import assert from 'node:assert/strict';
import { snakeToCamel, PULL_COLUMNS, pullLine, jsonWithBigInt, BRAND_ROW, SCHEMA_LINES, QUERIES, b64urlEncode, SLIDE_JWT, decodeJwt, tamper, GATE_STEPS, GATE_SCENARIOS, gate, tokenAt, allows, ROLE_ROUTES, nameRule, priceRule, objectRule, productQuery, QUERY_CASES, queryString, ERROR_CASES, TOY_BRANDS, TOY_PRODUCTS, applyWhere, buildWhere, fmt, pageWindow, TOY_TOTAL, WHERE_CASES, runProducts, BRAND_CASES, SHAPES, orderRows, EXAM_STEPS, progress } from './int161Math.js';

assert.equal(snakeToCamel('country_of_origin'), 'countryOfOrigin');
assert.equal(snakeToCamel('id'), 'id');
assert.equal(snakeToCamel('ram_gb'), 'ramGb');

// db pull keeps snake_case and writes no @map. The renamed model adds @map only where the name changed.
const pulled = PULL_COLUMNS.map((c) => pullLine(c, false));
assert.ok(pulled.every((l) => !l.includes('@map')));
assert.ok(pulled.includes('country_of_origin String @db.VarChar(100)'));
const renamed = PULL_COLUMNS.map((c) => pullLine(c, true));
assert.ok(renamed.includes('countryOfOrigin String @db.VarChar(100) @map("country_of_origin")'));
assert.ok(renamed.includes('id BigInt @id @default(autoincrement())'));
assert.equal(renamed.filter((l) => l.includes('@map')).length, 3); // country_of_origin, is_active, created_at
assert.ok(renamed.includes('website String? @db.VarChar(255)'));

// A BigInt id breaks res.json until the replacer turns it into a string.
assert.throws(() => jsonWithBigInt(BRAND_ROW), TypeError);
assert.equal(jsonWithBigInt(BRAND_ROW, true), '{"id":"1","name":"Apple","countryOfOrigin":"USA"}');

assert.equal(QUERIES.length, 5);
for (const q of QUERIES) {
  assert.ok(q.op && q.prisma.startsWith('prisma.brands.') && q.old.length && q.sql, q.op);
  assert.ok(q.missing[0] && q.missing[1], q.op);
}
assert.ok(SCHEMA_LINES.every(([code, [a, b], col]) => code && a && b && col));

// Class 13. The slide token decodes, and exp is two hours after iat (seconds, not milliseconds).
const jwt = decodeJwt(SLIDE_JWT);
assert.deepEqual(jwt.header, { alg: 'HS256' });
assert.equal(jwt.payload.sub, 'a@gmai.com');
assert.equal(jwt.payload.exp - jwt.payload.iat, 7200);
assert.equal(b64urlEncode(JSON.stringify(jwt.header)), jwt.parts[0]);
// A tampered token changes the payload part and keeps the old signature.
const bad = decodeJwt(tamper(SLIDE_JWT, { sub: 'admin@gmai.com' }));
assert.equal(bad.payload.sub, 'admin@gmai.com');
assert.equal(bad.sig, jwt.sig);
assert.notEqual(bad.parts[1], jwt.parts[1]);

// Each scenario stops at its own step with its own status.
const status = Object.fromEntries(GATE_SCENARIOS.map((s) => [s.k, s.status]));
assert.deepEqual(status, { valid: 200, none: 401, scheme: 401, expired: 401, keys: 503, refresh: 401, role: 403 });
for (const sc of GATE_SCENARIOS) {
  const g = gate(sc);
  assert.equal(g.length, GATE_STEPS.length);
  assert.equal(g.filter((x) => x === 'fail').length, sc.fail < 0 ? 0 : 1);
  assert.ok(sc.fail < 0 ? g.every((x) => x === 'pass') : g.slice(sc.fail + 1).every((x) => x === 'skip'), sc.k);
  assert.ok(sc.label[0] && sc.label[1] && sc.msg[0] && sc.msg[1], sc.k);
}

// Lifetime boundaries: 5 minutes for the access token, 30 for the refresh token.
assert.deepEqual([0, 4, 5, 29, 30, 40].map((m) => tokenAt(m)), ['valid', 'valid', 'refresh', 'refresh', 'login', 'login']);

// authorize: any one allowed role is enough, and a user with no roles never passes.
assert.ok(allows(['student'], ROLE_ROUTES[0][1]));
assert.ok(allows(['x', 'teacher'], ROLE_ROUTES[0][1]));
assert.ok(!allows(['admin'], ROLE_ROUTES[0][1]));
assert.ok(!allows([], ROLE_ROUTES[2][1]));

// Class 14. /test name: trim and lowercase first, then length 4 to 12.
assert.deepEqual([nameRule('  Galaxy ').ok, nameRule('  Galaxy ').value], [true, 'galaxy']);
assert.equal(nameRule('abc').issues[0].code, 'too_small');
assert.equal(nameRule('  abc  ').issues[0].code, 'too_small'); // spaces do not count toward the length
assert.equal(nameRule('a'.repeat(13)).issues[0].code, 'too_big');
assert.ok(nameRule('abcd').ok && nameRule('a'.repeat(12)).ok);
// price from a query string: fails without coerce, becomes a number with it, empty means left out.
assert.equal(priceRule('12.50', false).issues[0].code, 'invalid_type');
assert.equal(priceRule('12.50', true).value, 12.5);
assert.equal(priceRule('abc', true).ok, false);
assert.equal(priceRule('', false).ok, true);
// object strips an unknown key, strictObject rejects it.
assert.deepEqual(objectRule({ name: 'Samsung', isAdmin: true }, false).value, { name: 'Samsung' });
assert.equal(objectRule({ name: 'Samsung', isAdmin: true }, true).issues[0].code, 'unrecognized_keys');
assert.ok(objectRule({ name: 'Samsung' }, true).ok);
// GET /product: the demo results.
const q = (o) => productQuery(o);
assert.deepEqual(q({}).data, { page: 1, limit: 20 });
assert.deepEqual(q({ page: '2', limit: '6' }).data, { page: 2, limit: 6 });
assert.equal(q({ limit: '3' }).issues[0].path, 'query.limit');
assert.equal(q({ limit: '3' }).issues[0].code, 'too_small');
assert.ok(q({ limit: '4' }).ok && q({ limit: '100' }).ok && q({ limit: '60' }).ok);
assert.equal(q({ limit: '101' }).issues[0].code, 'too_big');
assert.equal(q({ page: '20000' }).issues[0].code, 'too_big');
assert.equal(q({ page: '0' }).issues[0].code, 'too_small');
assert.equal(q({ minPrice: '40000' }).issues[0].message, 'Provide both minPrice and maxPrice or neither');
assert.deepEqual(q({ minPrice: '40000', maxPrice: '30009' }).data, { minPrice: 30009, maxPrice: 40000, page: 1, limit: 20 });
assert.equal(q({ category: 'flagship' }).issues[0].code, 'unrecognized_keys');
assert.equal(q({ color: 'titanium' }).data.color, 'titanium');
assert.equal(q({ brandId: '12' }).data.brandId, 12n);
for (const bad of ['02', '1.2', 'xxxx']) assert.equal(q({ brandId: bad }).ok, false, bad);
assert.equal(q({ name: 'abc' }).issues[0].code, 'too_small');
assert.equal(q({ minPrice: '1234567.99', maxPrice: '5' }).ok, true);
assert.equal(q({ minPrice: '12345678', maxPrice: '5' }).ok, false);
assert.equal(QUERY_CASES.length, 11);
assert.equal(queryString({ page: '2', limit: '6' }), 'page=2&limit=6');
assert.deepEqual(ERROR_CASES.map((c) => c[3]), [400, 413, 415, 422, 409, 404, 500]);

// Class 15. Offset pagination: skip = (page - 1) * limit.
assert.deepEqual(pageWindow(1, 10, TOY_TOTAL), { skip: 0, take: 10, count: 10, from: 1, to: 10, lastPage: 10 });
assert.equal(pageWindow(9, 10, TOY_TOTAL).skip, 80);
assert.deepEqual([pageWindow(9, 10, TOY_TOTAL).from, pageWindow(9, 10, TOY_TOTAL).to], [81, 90]);
assert.deepEqual([pageWindow(10, 10, TOY_TOTAL).count, pageWindow(10, 10, TOY_TOTAL).to], [5, 95]); // last page is short
assert.equal(pageWindow(11, 10, TOY_TOTAL).count, 0); // past the end: an empty list
assert.equal(pageWindow(1, 4, TOY_TOTAL).lastPage, 24);
// where: the brand exercises from the lecture.
const names = (w) => applyWhere(TOY_BRANDS, w).map((b) => b.name);
assert.deepEqual(BRAND_CASES.map((c) => c.rows.map((r) => r.name)), [['Nokia', 'Philips'], ['Nokia', 'Philips'], ['Apple', 'Samsung', 'Huawei', 'Nokia'], ['Apple', 'Huawei'], ['Sony'], ['Sony']]);
assert.deepEqual(names({ OR: [] }), []); // an empty OR matches nothing
assert.deepEqual(names({ NOT: { name: { in: ['Apple', 'Sony'] } } }), ['Samsung', 'Huawei', 'Nokia', 'Philips']);
assert.deepEqual(names({ name: { notIn: ['Apple', 'Samsung', 'Huawei', 'Nokia'] } }), ['Philips', 'Sony']);
assert.deepEqual(names({ name: 'Apple', countryOfOrigin: 'China' }), []); // fields join with AND
assert.deepEqual(applyWhere(TOY_PRODUCTS, { price: { gte: 25900, lte: 25900 } }).map((p) => p.id), [2, 3]);
// buildWhere only keeps the fields that arrived.
assert.deepEqual(buildWhere({}), {});
assert.deepEqual(buildWhere({ minPrice: 1, maxPrice: 2 }), { price: { gte: 1, lte: 2 } });
assert.deepEqual(buildWhere({ brandId: 1n, color: 'x' }), { brandId: 1n, color: { contains: 'x' } });
assert.equal(fmt({ brandId: 1n }), '{ brandId: 1n }');
assert.equal(fmt({ a: { b: 'x' } }), "{ a: { b: 'x' } }");
const run = (q) => runProducts(q);
assert.equal(run({}).total, 9);
assert.deepEqual(run({ name: 'phone' }).rows.map((r) => r.sku), ['IP15-256', 'IP14-128', 'IP13-128']);
assert.deepEqual(run({ minPrice: '40005', maxPrice: '30009' }).rows.map((r) => r.sku), ['IP15-256', 'HW-P60']); // swapped, same as 30009 to 40005
assert.deepEqual(run({ color: 'Titanium', minPrice: '30009', maxPrice: '40005' }).rows.map((r) => r.sku), ['IP15-256']);
assert.deepEqual(run({ page: '2', limit: '4' }).rows.map((r) => r.sku), ['SG-A55', 'SG-TABS9', 'HW-P60', 'HW-NV11']);
assert.ok(run({ page: '2', limit: '4' }).call.includes('skip: 4'));
assert.equal(run({ name: 'abc' }).ok, false);
assert.ok(WHERE_CASES.every((q) => typeof run(q).ok === 'boolean'));
// include and select: ties on price fall back to name.
assert.deepEqual(orderRows(TOY_PRODUCTS.filter((p) => p.brandId === 1), [{ price: 'desc' }, { name: 'asc' }]).map((p) => p.name), ['iPhone 15 Pro', 'iPhone 13', 'iPhone 14']);
assert.deepEqual(SHAPES.map((s) => s.k), ['plain', 'include', 'nested', 'flat']);
assert.equal(SHAPES[0].out.products, undefined);
assert.equal(SHAPES[1].out.products.length, 3);
assert.deepEqual(Object.keys(SHAPES[2].out.products[0]), ['sku', 'name', 'price']);
assert.equal(SHAPES[3].out.brand, 'Apple');
// Lab exam checklist: the suggested minutes fill exactly two hours.
assert.equal(EXAM_STEPS.reduce((a, [, m]) => a + m, 0), 120);
assert.equal(new Set(EXAM_STEPS.map((s) => s[0])).size, EXAM_STEPS.length);
assert.deepEqual(progress([]), { count: 0, total: 10, minutes: 0, percent: 0 });
assert.deepEqual(progress(['spec', 'install', 'create']), { count: 2, total: 10, minutes: 15, percent: 20 });
assert.equal(progress(EXAM_STEPS.map((s) => s[0])).percent, 100);
console.log('int161Math ok');
