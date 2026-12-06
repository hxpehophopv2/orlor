import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';
import { rich161 } from '../components/Gloss';
import { jwtClaims, signVsEncrypt, authStatus, authzModels } from '../data/int161Tables';
import CodeBlock from '../components/CodeBlock';
import { LoginSequence, RefreshSequence } from '../components/INT161Diagrams';
import { JwtDecoder, RequestGate, TokenTimeline, RoleMatrix } from '../components/INT161Visuals';
import { TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };

const ENV = [
  'KEYCLOAK_ISSUER="https://YOUR_KEYCLOAK/auth/realms/YOUR_REALM"',
  'KEYCLOAK_API_AUDIENCE="express-api"',
].join('\n');

const SETUP = [
  "import 'dotenv/config';",
  "import { createRemoteJWKSet, jwtVerify, errors } from 'jose';",
  '',
  'const issuer = process.env.KEYCLOAK_ISSUER;',
  'const audience = process.env.KEYCLOAK_API_AUDIENCE;',
  'if (!issuer || !audience) {',
  "  throw new Error('Set KEYCLOAK_ISSUER and KEYCLOAK_API_AUDIENCE in .env');",
  '}',
  '',
  '// Keycloak publishes its public keys as JSON (JWKS). No client secret is needed.',
  'const publicKeyUrl = new URL(`${issuer}/protocol/openid-connect/certs`);',
  '// Outside the middleware, so every request shares the cached keys.',
  'const publicKeys = createRemoteJWKSet(publicKeyUrl);',
].join('\n');

const AUTHENTICATE = [
  'export async function authenticate(req, res, next) {',
  "  // 1. Authorization: Bearer eyJ...",
  "  const header = req.get('Authorization');",
  '  if (!header) {',
  "    res.set('WWW-Authenticate', 'Bearer');",
  "    return res.status(401).json({ message: 'Authorization header is required' });",
  '  }',
  '  // 2. Read the scheme and the token with plain string operations.',
  "  const parts = header.trim().split(' ').filter((part) => part !== '');",
  "  if (parts.length !== 2 || parts[0].toLowerCase() !== 'bearer') {",
  '    res.set(\'WWW-Authenticate\', \'Bearer error="invalid_token"\');',
  "    return res.status(401).json({ message: 'Use Authorization: Bearer <access_token>' });",
  '  }',
  '  const token = parts[1];',
  '',
  '  try {',
  '    // 3. Verify signature, issuer, audience and time.',
  '    const { payload } = await jwtVerify(token, publicKeys, {',
  "      issuer, audience, algorithms: ['RS256'],",
  "      requiredClaims: ['sub', 'exp', 'iat'], clockTolerance: 5,",
  '    });',
  "    if (payload.typ !== 'Bearer') {",
  '      res.set(\'WWW-Authenticate\', \'Bearer error="invalid_token"\');',
  "      return res.status(401).json({ message: 'An access token is required' });",
  '    }',
  '    // 4. Expose the claims only after verification succeeded.',
  '    req.user = payload;',
  '  } catch (error) {',
  '    if (error instanceof errors.JWKSTimeout || !(error instanceof errors.JOSEError)',
  "        || error.code === 'ERR_JWKS_INVALID' || error.code === 'ERR_JWK_INVALID') {",
  "      return res.status(503).json({ message: 'Unable to obtain verification keys' });",
  '    }',
  '    res.set(\'WWW-Authenticate\', \'Bearer error="invalid_token"\');',
  "    return res.status(401).json({ message: 'Invalid or expired access token' });",
  '  }',
  '  // 5. Continue to the protected route.',
  '  next();',
  '}',
].join('\n');

const ROUTES = [
  "// Public: no token required.",
  "app.get('/public', (req, res) => {",
  "  res.json({ message: 'Anyone can call this endpoint' });",
  '});',
  '',
  '// Protected: authenticate runs before the handler.',
  "app.get('/me', authenticate, (req, res) => {",
  "  res.set('Cache-Control', 'no-store');",
  '  res.json({',
  '    id: req.user.sub,',
  '    username: req.user.preferred_username,',
  '    name: req.user.name,',
  '    email: req.user.email,',
  '  });',
  '});',
].join('\n');

const AUTHORIZE = [
  'export function authorize(...allowedRoles) {',
  '  return function (req, res, next) {',
  '    // authenticate must have run first',
  '    if (!req.user) {',
  "      return res.status(401).json({ message: 'Authentication is required' });",
  '    }',
  '    const userRoles = req.user.realm_access?.roles ?? [];',
  '    // at least one role must be allowed by this endpoint',
  '    const hasPermission = allowedRoles.some((role) => userRoles.includes(role));',
  '    if (!hasPermission) {',
  "      return res.status(403).json({ message: 'You do not have permission' });",
  '    }',
  '    next();',
  '  };',
  '}',
].join('\n');

const AUTHZ_ROUTES = [
  "// needs the role student or teacher",
  "app.get('/courses', authenticate, authorize('student', 'teacher'), (req, res) => {",
  "  res.json({ courses: ['Node.js', 'Express'] });",
  '});',
  '',
  '// needs the role admin',
  "app.get('/admin/report', authenticate, authorize('admin'), (req, res) => {",
  "  res.json({ message: 'Administrative report' });",
  '});',
].join('\n');

const HEADER = 'Authorization: Bearer <access_token>';
const TOKEN_URL = 'https://YOUR_KEYCLOAK/auth/realms/YOUR_REALM/protocol/openid-connect/token';
const FORM = [
  ['grant_type', 'password'],
  ['client_id', 'express-spa'],
  ['username', 'student-01'],
  ['password', 'YOUR_PASSWORD'],
  ['scope', 'openid profile email'],
];

export default function INT161_Class13() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // one underline per term per page
  const t = (a, b) => rich161(en ? a : b, en, seen);
  const { title, sections } = INT161[13];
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

      {/* 01 WHY */}
      <section className="lesson" id="why">
        {head(0)}
        <p>{t('Without a login, anyone who knows the back end address and its endpoints can run full CRUD. Authentication proves who is calling. The front end and the back end have to agree on that identity.', 'ถ้าไม่มี login ใครที่รู้ address ของ back end และ endpoint ก็ทำ CRUD ได้ทุกอย่าง authentication พิสูจน์ว่าใครเป็นผู้เรียก front end กับ back end ต้องตกลงเรื่องตัวตนนี้ให้ตรงกัน')}</p>
        <ul>
          <li>{t('Apps used to run their own logins, so people reused one password everywhere. Single sign-on moves the login to one auth server that many apps trust.', 'สมัยก่อนแต่ละแอปมี login ของตัวเอง คนจึงใช้รหัสผ่านเดิมซ้ำทุกที่ single sign-on ย้าย login ไปที่ auth server ตัวเดียวที่หลายแอปเชื่อถือ')}</li>
          <li>{t('The auth server owns the login form, so the password never passes through your app. The class uses Keycloak.', 'auth server เป็นเจ้าของฟอร์ม login รหัสผ่านจึงไม่ผ่านแอปของเรา คลาสนี้ใช้ Keycloak')}</li>
          <li>{t('After a good login the auth server returns a token, a JWT. The front end sends it on every request, and the back end only verifies it.', 'หลัง login สำเร็จ auth server ส่ง token กลับมา คือ JWT front end ส่งมันไปทุก request และ back end แค่ verify')}</li>
          <li>{t('Add security last. Finish the CRUD API first, then put authenticate in front of it, like a gate in front of a finished building.', 'ใส่ security เป็นอย่างสุดท้าย ทำ CRUD API ให้เสร็จก่อน แล้วค่อยเอา authenticate ไปวางไว้ข้างหน้า เหมือนไม้กั้นหน้าตึกที่สร้างเสร็จแล้ว')}</li>
        </ul>
        {tip('Authentication asks who are you. Authorization asks what are you allowed to do. Authorization always comes second.', 'authentication ถามว่าคุณคือใคร authorization ถามว่าคุณทำอะไรได้บ้าง และ authorization มาเป็นอันดับสองเสมอ')}
      </section>

      {/* 02 FLOW */}
      <section className="lesson" id="flow">
        {head(1)}
        <p>{t('The user types the password into the auth server, never into your app. The client then trades a code for tokens and calls the API with one of them.', 'ผู้ใช้พิมพ์รหัสผ่านที่ auth server ไม่ใช่ที่แอปของเรา จากนั้น client เอา code ไปแลก token และเรียก API ด้วย token ตัวหนึ่ง')}</p>
        <LoginSequence en={en} />
        <ul>
          <li>{t('The auth server returns two tokens. The access token goes to the API on every request. The refresh token is only for getting a new access token.', 'auth server ส่ง token มาสองตัว access token ส่งให้ API ทุก request ส่วน refresh token ใช้ขอ access token ใหม่อย่างเดียว')}</li>
          <li>{t('With RS256 the auth server signs with a private key and keeps it. Anyone can verify with the public key, so the API fetches it from a public URL. The kid in the token header says which key to use.', 'ใน RS256 auth server sign ด้วย private key และเก็บไว้เอง ใครก็ verify ด้วย public key ได้ API จึงดึงมันจาก URL สาธารณะ kid ใน header ของ token บอกว่าใช้ key ตัวไหน')}</li>
          <li>{t('With HS256 the signer and the verifier share one secret, so there is no key URL.', 'ใน HS256 ผู้ sign และผู้ verify ใช้ secret ตัวเดียวกัน จึงไม่มี URL ของ key')}</li>
          <li>{t('Most of the work sits on the front end: the redirect, the code exchange and storing the tokens. The back end only verifies.', 'งานส่วนใหญ่อยู่ที่ front end คือ redirect การแลก code และการเก็บ token ส่วน back end แค่ verify')}</li>
        </ul>
      </section>

      {/* 03 JWT */}
      <section className="lesson" id="jwt">
        {head(2)}
        <p>{t('A JWT is an open standard, RFC 7519: JSON in a compact form, with a digital signature. It has three parts joined by dots.', 'JWT เป็นมาตรฐานเปิด RFC 7519 คือ JSON ในรูปแบบกะทัดรัดพร้อม digital signature มีสามส่วนคั่นด้วยจุด')}</p>
        <ul>
          <li>{t('Header: the token type and the signing algorithm, such as HS256 or RS256.', 'Header: ชนิดของ token และอัลกอริทึมที่ใช้ sign เช่น HS256 หรือ RS256')}</li>
          <li>{t('Payload: the claims, which are statements about the user and some extra data.', 'Payload: claim ซึ่งเป็นข้อความเกี่ยวกับผู้ใช้และข้อมูลเพิ่มเติม')}</li>
          <li>{t('Signature: lets the API detect a changed token. With a private key it also shows who signed it.', 'Signature: ทำให้ API ตรวจพบว่า token ถูกแก้ ถ้า sign ด้วย private key ก็บอกได้ด้วยว่าใคร sign')}</li>
        </ul>
        <p>{t('Click a part to decode it. Edit the payload to see what the signature protects.', 'คลิกแต่ละส่วนเพื่อถอดรหัส แล้วลองแก้ payload เพื่อดูว่า signature ปกป้องอะไร')}</p>
        <JwtDecoder en={en} />
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Signing', 'Signing')}</th><th>{t('Encryption', 'Encryption')}</th></tr></thead>
            <tbody>
              {signVsEncrypt.map(([r, r2, a, b, a2, b2]) => <tr key={r}><td><b>{t(r, r2)}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        {warn('Signing is not encryption. The payload is only base64url, so anyone holding the token can read it. Keep passwords and secrets out of it.', 'signing ไม่ใช่ encryption payload เป็นแค่ base64url ใครถือ token ก็อ่านได้ อย่าใส่รหัสผ่านหรือ secret ลงไป')}
      </section>

      {/* 04 CLAIMS */}
      <section className="lesson" id="claims">
        {head(3)}
        <p>{t('The keys inside the payload are called claims. The standard reserves seven registered claims, and you can add custom ones.', 'key ใน payload เรียกว่า claim มาตรฐานสงวนไว้เจ็ดตัวที่เรียกว่า registered claim และเพิ่ม claim ของเราเองได้')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Claim', 'Claim')}</th><th>{t('Name', 'ชื่อ')}</th><th>{t('Meaning', 'ความหมาย')}</th></tr></thead>
            <tbody>
              {jwtClaims.map(([c, n, a, b]) => <tr key={c}><td><code>{c}</code></td><td>{n}</td><td>{t(a, b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <ul>
          <li>{t('Keycloak adds its own claims: realm_access.roles, typ, preferred_username and email. typ is Bearer on an access token and Refresh on a refresh token. A refresh token carries fewer claims.', 'Keycloak เพิ่ม claim ของตัวเอง คือ realm_access.roles, typ, preferred_username และ email typ เป็น Bearer ใน access token และเป็น Refresh ใน refresh token ส่วน refresh token มี claim น้อยกว่า')}</li>
          <li>{t('The API reads the roles from realm_access.roles. Which custom claims a token carries is set on the auth server.', 'API อ่าน role จาก realm_access.roles ว่า token มี custom claim อะไรบ้างตั้งที่ auth server')}</li>
        </ul>
      </section>

      {/* 05 LIFECYCLE */}
      <section className="lesson" id="lifecycle">
        {head(4)}
        <ol>
          <li>{t('Issue: the auth server creates the token at login.', 'Issue: auth server สร้าง token ตอน login')}</li>
          <li>{t('Validate: every request carries the token and the API checks it.', 'Validate: ทุก request พก token มา และ API ตรวจมัน')}</li>
          <li>{t('Renew: the refresh token buys a new access token.', 'Renew: refresh token ใช้แลก access token ใหม่')}</li>
          <li>{t('Revoke: the token is invalidated at logout, or when it is compromised.', 'Revoke: token ถูกทำให้ใช้ไม่ได้เมื่อ logout หรือเมื่อรั่วไหล')}</li>
        </ol>
        <p>{t('The client sends the access token in the Authorization header, with exactly one space after Bearer.', 'client ส่ง access token ใน header ชื่อ Authorization โดยมีช่องว่างหนึ่งช่องหลัง Bearer พอดี')}</p>
        <CodeBlock title="request header" code={HEADER} />
        <p>{t('When the access token expires, the API answers 401 and the client renews it quietly.', 'เมื่อ access token หมดอายุ API ตอบ 401 และ client ต่ออายุให้เงียบๆ')}</p>
        <RefreshSequence en={en} />
        <p>{t('Move the slider to see which token still works.', 'เลื่อนแถบเพื่อดูว่า token ตัวไหนยังใช้ได้')}</p>
        <TokenTimeline en={en} />
        <ul>
          <li>{t('Tokens are credentials. Keep them only as long as you need them. The front end can store them in an HttpOnly cookie or in localStorage.', 'token คือ credential เก็บไว้เท่าที่จำเป็น front end เก็บใน HttpOnly cookie หรือ localStorage ได้')}</li>
          <li>{t('Logging out of your app is not enough. Log out at the auth server too.', 'logout จากแอปของเราอย่างเดียวไม่พอ ต้อง logout ที่ auth server ด้วย')}</li>
        </ul>
        {warn('Revoking at the auth server stops new refreshes. An access token that was already issued stays valid until exp, because the API verifies it without asking the auth server. Short lifetimes limit the damage.', 'การ revoke ที่ auth server หยุดการ refresh ครั้งต่อไป แต่ access token ที่ออกไปแล้วยังใช้ได้จนถึง exp เพราะ API verify เองโดยไม่ถาม auth server อายุสั้นจึงช่วยจำกัดความเสียหาย')}
      </section>

      {/* 06 AUTHENTICATE */}
      <section className="lesson" id="authenticate">
        {head(5)}
        <p>{t('The authenticate middleware verifies the token and puts its claims on req.user. It uses the jose package, so run npm install jose. The two issuer values come from .env.', 'middleware authenticate verify token และเก็บ claim ไว้ที่ req.user ใช้ package jose จึงต้องรัน npm install jose ค่าสองตัวของ issuer มาจาก .env')}</p>
        <CodeBlock title=".env" code={ENV} />
        <CodeBlock title="authenticate.js, setup" code={SETUP} />
        <ul>
          <li>{t('If the issuer or the audience is missing from .env, the program stops at start.', 'ถ้า issuer หรือ audience ไม่มีใน .env โปรแกรมจะหยุดตั้งแต่เริ่ม')}</li>
          <li>{t('createRemoteJWKSet builds a key fetcher. The first request makes one HTTP GET to the certs URL. jose caches the keys and picks one by kid. Keep it outside the middleware so every request shares the cache.', 'createRemoteJWKSet สร้างตัวดึง key request แรกยิง HTTP GET ไปที่ URL ของ certs หนึ่งครั้ง jose เก็บ key ไว้ใน cache และเลือกตัวที่ตรงด้วย kid วางไว้นอก middleware เพื่อให้ทุก request ใช้ cache ร่วมกัน')}</li>
        </ul>
        <CodeBlock title="authenticate.js, middleware" code={AUTHENTICATE} />
        <ul>
          <li>{t('Read the header and split it into the scheme and the token with plain string operations. Anything other than Bearer plus one token is a 401.', 'อ่าน header แล้วแยกเป็น scheme กับ token ด้วยการจัดการ string ธรรมดา อะไรที่ไม่ใช่ Bearer ตามด้วย token เดียวคือ 401')}</li>
          <li>{t('jwtVerify checks the signature, issuer, audience and time in one call. requiredClaims rejects a token with no sub, exp or iat. clockTolerance of 5 seconds allows for two machines whose clocks differ a little.', 'jwtVerify ตรวจ signature, issuer, audience และเวลาในการเรียกครั้งเดียว requiredClaims ปฏิเสธ token ที่ไม่มี sub, exp หรือ iat ส่วน clockTolerance 5 วินาทีเผื่อกรณีนาฬิกาของสองเครื่องต่างกันเล็กน้อย')}</li>
          <li>{t('typ must be Bearer. Without that check, a long-lived refresh token could pass as an access token.', 'typ ต้องเป็น Bearer ถ้าไม่ตรวจ refresh token ที่อายุยาวอาจผ่านเป็น access token ได้')}</li>
          <li>{t('The claims go on req.user only after verification succeeded. Then next() hands over to the route.', 'claim ถูกเก็บไว้ที่ req.user หลังจาก verify สำเร็จเท่านั้น แล้ว next() ส่งต่อให้ route')}</li>
        </ul>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Status', 'Status')}</th><th></th><th>{t('When', 'เมื่อไร')}</th></tr></thead>
            <tbody>
              {authStatus.map(([c, n, a, b]) => <tr key={c}><td><code>{c}</code></td><td>{n}</td><td>{t(a, b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('Pick a request to see which check stops it.', 'เลือก request เพื่อดูว่าถูกตรวจตัวไหนหยุด')}</p>
        <RequestGate en={en} />
        <p>{t('Put the middleware before the handler in the route, separated by commas. A route without it stays public.', 'วาง middleware ไว้ก่อน handler ใน route คั่นด้วยเครื่องหมายจุลภาค route ที่ไม่มีมันยังเปิดสาธารณะ')}</p>
        <CodeBlock title="app.js" code={ROUTES} />
        {warn('The slide\'s /orders route returns demo data and says it itself: authentication is not an ownership check. A valid token proves who is calling. It does not make an order theirs.', 'route /orders ในสไลด์คืนข้อมูลตัวอย่างและเขียนไว้เองว่า authentication ไม่ใช่การตรวจความเป็นเจ้าของ token ที่ถูกต้องพิสูจน์ว่าใครเรียก แต่ไม่ได้ทำให้ order เป็นของคนนั้น')}
      </section>

      {/* 07 POSTMAN */}
      <section className="lesson" id="postman">
        {head(6)}
        <p>{t('Keycloak has a direct route for testing: send the user credentials to the token URL yourself. The real app uses the redirect login.', 'Keycloak มีทางตรงสำหรับทดสอบ คือส่ง credential ของผู้ใช้ไปที่ URL ของ token เอง แอปจริงใช้ login แบบ redirect')}</p>
        <CodeBlock title="POST, body type x-www-form-urlencoded" code={TOKEN_URL} />
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Key', 'Key')}</th><th>{t('Value', 'Value')}</th></tr></thead>
            <tbody>
              {FORM.map(([k, v]) => <tr key={k}><td><code>{k}</code></td><td><code>{v}</code></td></tr>)}
            </tbody>
          </table>
        </div>
        <ul>
          <li>{t('The JSON answer holds access_token and refresh_token.', 'JSON ที่ตอบกลับมี access_token และ refresh_token')}</li>
          <li>{t('Paste the access token into jwt.io to read the claims. The site fetches the public key using iss and kid, and shows the signature as verified.', 'วาง access token ที่ jwt.io เพื่ออ่าน claim เว็บนี้ดึง public key โดยใช้ iss และ kid แล้วแสดงว่า signature ผ่านการ verify')}</li>
          <li>{t('To call the API, open the Authorization tab, choose Bearer Token, and paste only the token. Postman adds the word Bearer itself.', 'เมื่อจะเรียก API ให้เปิดแท็บ Authorization เลือก Bearer Token แล้ววางเฉพาะ token Postman เติมคำว่า Bearer ให้เอง')}</li>
        </ul>
        {tip('Exercise: put authenticate in front of the /brands router in the Class 12 project. Install jose, copy the middleware into a folder, import it in app.js, add it before the brand router, and point .env at the Keycloak your course gives you. Both projects use port 3000, so stop one first.', 'แบบฝึกหัด: เอา authenticate ไปวางหน้า router ของ /brands ในโปรเจกต์คลาส 12 ติดตั้ง jose copy middleware ไปไว้ในโฟลเดอร์ import ใน app.js วางก่อน brand router และชี้ .env ไปที่ Keycloak ที่รายวิชาให้ สองโปรเจกต์ใช้ port 3000 จึงต้องปิดตัวหนึ่งก่อน')}
        {warn('Replace YOUR_KEYCLOAK, YOUR_REALM and YOUR_PASSWORD with the values for your course. The password is your own and is never shared.', 'แทน YOUR_KEYCLOAK, YOUR_REALM และ YOUR_PASSWORD ด้วยค่าของรายวิชา รหัสผ่านเป็นของคุณเองและห้ามแชร์', ['Placeholders', 'ค่าแทน'])}
      </section>

      {/* 08 AUTHORIZE */}
      <section className="lesson" id="authorize">
        {head(7)}
        <p>{t('Authorization decides what a verified user may do. It runs after authentication. There are three common models.', 'authorization ตัดสินว่าผู้ใช้ที่ verify แล้วทำอะไรได้บ้าง ทำงานหลัง authentication มีสามโมเดลที่พบบ่อย')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('How it works', 'ทำงานอย่างไร')}</th><th>{t('Example', 'ตัวอย่าง')}</th></tr></thead>
            <tbody>
              {authzModels.map(([m, a, b, ex]) => <tr key={m}><td><b>{t(m, m)}</b></td><td>{t(a, b)}</td><td><code>{ex}</code></td></tr>)}
            </tbody>
          </table>
        </div>
        <ul>
          <li>{t('The project uses RBAC. JWT fits it well: the token is stateless, so the server keeps no session, and the same token works across services.', 'โปรเจกต์ใช้ RBAC และ JWT เหมาะกับมัน token เป็น stateless server จึงไม่ต้องเก็บ session และ token เดียวกันใช้ข้ามหลาย service ได้')}</li>
          <li>{t('The roles ride inside the token, in realm_access.roles. Write the table of roles against endpoints before you write the code.', 'role อยู่ใน token ที่ realm_access.roles เขียนตารางว่า role ไหนเรียก endpoint ไหนได้ก่อนเขียน code')}</li>
        </ul>
        <CodeBlock title="authorize.js" code={AUTHORIZE} />
        <ul>
          <li>{t('authorize(...allowedRoles) returns a middleware. With no req.user, authenticate did not run, so the answer is 401. A user with none of the allowed roles gets 403.', 'authorize(...allowedRoles) คืน middleware ถ้าไม่มี req.user แปลว่า authenticate ไม่ได้ทำงาน คำตอบคือ 401 ผู้ใช้ที่ไม่มี role ที่อนุญาตเลยได้ 403')}</li>
          <li>{t('One matching role is enough.', 'มี role ที่ตรงหนึ่งตัวก็พอ')}</li>
        </ul>
        <CodeBlock title="app.js" code={AUTHZ_ROUTES} />
        <p>{t('Choose the roles in the token and see which routes let you in.', 'เลือก role ใน token แล้วดูว่า route ไหนให้เข้าได้')}</p>
        <RoleMatrix en={en} />
        {warn('Order matters. authorize goes after authenticate. Put it first and req.user is always empty, so every request fails.', 'ลำดับสำคัญ authorize ต้องอยู่หลัง authenticate ถ้าวางไว้ก่อน req.user จะว่างเสมอ ทุก request จึงไม่ผ่าน')}
        <ul>
          <li>{t('For finer rules, put authorize inside the router on single methods. For example, GET and POST stay open to every user and DELETE is for admin only.', 'ถ้าต้องการกฎละเอียดขึ้น ให้วาง authorize ใน router เฉพาะ method เช่น GET และ POST เปิดให้ทุกผู้ใช้ ส่วน DELETE สำหรับ admin เท่านั้น')}</li>
        </ul>
        {tip('Exam tip: type authorize, pick the IDE suggestion, and it writes the import for you. The lecturer expects a test with a token whose signature does not match. jwtVerify rejects it with a 401.', 'เคล็ดลับสอบ: พิมพ์ authorize เลือก suggestion ของ IDE แล้วมันเขียน import ให้ อาจารย์คาดว่าจะมีการทดสอบด้วย token ที่ signature ไม่ตรง jwtVerify จะปฏิเสธด้วย 401')}
      </section>
    </main>
  );
}
