// Run: node src/components/int161Math.check.mjs
import assert from 'node:assert/strict';
import { snakeToCamel, PULL_COLUMNS, pullLine, jsonWithBigInt, BRAND_ROW, SCHEMA_LINES, QUERIES, b64urlEncode, SLIDE_JWT, decodeJwt, tamper, GATE_STEPS, GATE_SCENARIOS, gate, tokenAt, allows, ROLE_ROUTES } from './int161Math.js';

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
console.log('int161Math ok');
