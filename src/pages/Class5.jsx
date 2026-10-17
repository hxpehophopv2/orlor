import React, { useState, useRef, useEffect } from 'react';
import {
  Globe,
  Server,
  Database,
  Shield,
  Lock,
  Unlock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ArrowRight,
  ArrowDown,
  RefreshCw,
  Eye,
  EyeOff,
  Zap,
  Play,
  ChevronRight,
  Code,
  Network,
  Layers,
  GitMerge,
  Shuffle,
  Link,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import Terminal from '../components/Terminal';
import Quiz5 from '../components/Quiz5';

/* ═══════════════════════════════════════════════
   INTERACTIVE 1: CORS Visualizer
   ═══════════════════════════════════════════════ */
const CorsVisualizer = () => {
  const { currentLang } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';
  const [step, setStep] = useState(0);
  const [hasCorsHeader, setHasCorsHeader] = useState(false);

  const steps = [
    {
      labelEn: 'Browser fetches the page',
      labelTh: 'Browser โหลดหน้าเว็บ',
      descEn: 'You visit http://vm:8035 — nginx serves you index.html, app.js, style.css. Normal page load.',
      descTh: 'คุณเปิด http://vm:8035 — nginx ส่ง index.html, app.js, style.css มาให้ ปกติดี',
    },
    {
      labelEn: 'Script runs, tries to fetch API',
      labelTh: 'Script รัน พยายาม fetch API',
      descEn: 'app.js runs `fetch("http://vm:3035/api/students")`. Different port = different origin. Browser prepares to enforce CORS.',
      descTh: 'app.js รัน `fetch("http://vm:3035/api/students")` พอร์ตต่างกัน = origin ต่างกัน Browser เตรียมบังคับ CORS',
    },
    {
      labelEn: 'API responds 200 OK',
      labelTh: 'API ตอบกลับ 200 OK',
      descEn: 'The API server answers with 200 OK and the student data. The request reached the server and worked perfectly.',
      descTh: 'API server ตอบกลับ 200 OK พร้อมข้อมูลนักศึกษา request ไปถึง server และทำงานได้ปกติ',
    },
    {
      labelEn: hasCorsHeader ? 'Browser reads CORS header ✓' : 'Browser checks for CORS header ✗',
      labelTh: hasCorsHeader ? 'Browser เจอ CORS header ✓' : 'Browser ตรวจ CORS header ✗',
      descEn: hasCorsHeader
        ? 'Browser sees `Access-Control-Allow-Origin: http://vm:8035`. Permission granted! Script gets the data.'
        : 'Browser looks for `Access-Control-Allow-Origin` header in the response. It is NOT there. Browser throws the data away.',
      descTh: hasCorsHeader
        ? 'Browser เห็น `Access-Control-Allow-Origin: http://vm:8035` ได้รับอนุญาต! Script ได้รับข้อมูล'
        : 'Browser มองหา header `Access-Control-Allow-Origin` ในการตอบกลับ มันไม่มีอยู่ Browser ทิ้งข้อมูลนั้น',
    },
    {
      labelEn: hasCorsHeader ? 'Script reads the data ✓' : 'CORS error in console ✗',
      labelTh: hasCorsHeader ? 'Script อ่านข้อมูลได้ ✓' : 'CORS error ใน console ✗',
      descEn: hasCorsHeader
        ? 'The fetch() promise resolves with the JSON data. Everything works!'
        : 'Console: "Access to fetch...has been blocked by CORS policy: No \'Access-Control-Allow-Origin\' header is present." Note: the server log shows 200 OK — nothing went wrong there.',
      descTh: hasCorsHeader
        ? 'fetch() promise resolve พร้อมข้อมูล JSON ทุกอย่างทำงาน!'
        : 'Console: "Access to fetch...has been blocked by CORS policy: No \'Access-Control-Allow-Origin\' header..." หมายเหตุ: server log แสดง 200 OK — ไม่มีอะไรผิดพลาดที่ server',
    },
  ];

  const currentStep = steps[step] || steps[steps.length - 1];
  const pagePort = '8035';
  const apiPort = '3035';

  return (
    <div className="interactive-box">
      <div style={{ display: 'flex', gap: 12, marginBottom: 20, flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <label style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>{lang === 'en' ? 'API has CORS header?' : 'API มี CORS header?'}</label>
          <button
            onClick={() => setHasCorsHeader(h => !h)}
            style={{
              padding: '4px 12px', borderRadius: 20, border: 'none', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600,
              background: hasCorsHeader ? '#10b981' : '#ef4444', color: '#fff', transition: 'background 0.2s',
            }}
          >
            {hasCorsHeader ? (lang === 'en' ? 'YES' : 'ใช่') : (lang === 'en' ? 'NO' : 'ไม่')}
          </button>
        </div>
        <div style={{ flex: 1 }} />
        <div style={{ display: 'flex', gap: 8 }}>
          <button onClick={() => setStep(s => Math.max(0, s - 1))} disabled={step === 0}
            style={{ padding: '6px 14px', borderRadius: 8, border: '1px solid rgba(255,255,255,0.15)', background: 'transparent', color: step === 0 ? 'rgba(255,255,255,0.25)' : '#fff', cursor: step === 0 ? 'default' : 'pointer', fontSize: '0.8rem' }}>
            ← {lang === 'en' ? 'Back' : 'ย้อน'}
          </button>
          <button onClick={() => setStep(s => Math.min(steps.length - 1, s + 1))} disabled={step === steps.length - 1}
            style={{ padding: '6px 14px', borderRadius: 8, border: 'none', background: 'var(--accent)', color: '#fff', cursor: step === steps.length - 1 ? 'default' : 'pointer', fontSize: '0.8rem', opacity: step === steps.length - 1 ? 0.5 : 1 }}>
            {lang === 'en' ? 'Next' : 'ต่อไป'} →
          </button>
        </div>
      </div>

      {/* Flow diagram */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 20, justifyContent: 'center' }}>
        {[
          { icon: <Globe style={{ width: 18, height: 18 }} />, label: `Page :${pagePort}`, color: '#e95420', active: step >= 0 },
          { arrow: true, active: step >= 1 },
          { icon: <Server style={{ width: 18, height: 18 }} />, label: `API :${apiPort}`, color: '#8FD3F4', active: step >= 2 },
          { arrow: true, active: step >= 3, back: true },
          { icon: step >= 4 ? (hasCorsHeader ? <CheckCircle style={{ width: 18, height: 18 }} /> : <XCircle style={{ width: 18, height: 18 }} />) : <Eye style={{ width: 18, height: 18 }} />, label: 'Browser', color: step >= 4 ? (hasCorsHeader ? '#10b981' : '#ef4444') : '#a78bfa', active: step >= 3 },
        ].map((item, i) => item.arrow ? (
          <div key={i} style={{ color: item.active ? '#10b981' : 'rgba(255,255,255,0.2)', fontSize: item.back ? '0.9rem' : '1.2rem', transition: 'color 0.3s' }}>
            {item.back ? '←' : '→'}
          </div>
        ) : (
          <div key={i} style={{
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, padding: '10px 16px',
            borderRadius: 10, border: `1px solid ${item.active ? item.color + '55' : 'rgba(255,255,255,0.08)'}`,
            background: item.active ? item.color + '18' : 'rgba(0,0,0,0.15)',
            color: item.active ? item.color : 'rgba(255,255,255,0.3)', transition: 'all 0.3s',
          }}>
            {item.icon}
            <span style={{ fontSize: '0.72rem', fontWeight: 600 }}>{item.label}</span>
          </div>
        ))}
      </div>

      {/* Step description */}
      <div style={{
        background: 'rgba(0,0,0,0.25)', borderRadius: 10, padding: '16px 20px',
        borderLeft: `3px solid ${step === 4 ? (hasCorsHeader ? '#10b981' : '#ef4444') : 'var(--accent)'}`,
      }}>
        <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', marginBottom: 6 }}>
          {lang === 'en' ? `Step ${step + 1} of ${steps.length}` : `ขั้นตอน ${step + 1} จาก ${steps.length}`}
        </div>
        <div style={{ fontWeight: 700, marginBottom: 8, color: '#fff' }}>{lang === 'en' ? currentStep.labelEn : currentStep.labelTh}</div>
        <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>
          {lang === 'en' ? currentStep.descEn : currentStep.descTh}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 6, marginTop: 14, justifyContent: 'center' }}>
        {steps.map((_, i) => (
          <button key={i} onClick={() => setStep(i)} style={{
            width: 8, height: 8, borderRadius: '50%', border: 'none', cursor: 'pointer', padding: 0,
            background: i === step ? 'var(--accent)' : 'rgba(255,255,255,0.2)', transition: 'background 0.2s',
          }} />
        ))}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   INTERACTIVE 2: Origin Checker
   ═══════════════════════════════════════════════ */
const OriginChecker = () => {
  const { currentLang } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';
  const [urlA, setUrlA] = useState('http://vm.sit.kmutt.ac.th:8035');
  const [urlB, setUrlB] = useState('http://vm.sit.kmutt.ac.th:3035');

  const parseOrigin = (url) => {
    try {
      const u = new URL(url);
      return { scheme: u.protocol.replace(':', ''), host: u.hostname, port: u.port || (u.protocol === 'https:' ? '443' : '80'), valid: true };
    } catch {
      return { scheme: '?', host: '?', port: '?', valid: false };
    }
  };

  const a = parseOrigin(urlA);
  const b = parseOrigin(urlB);

  const sameScheme = a.valid && b.valid && a.scheme === b.scheme;
  const sameHost = a.valid && b.valid && a.host === b.host;
  const samePort = a.valid && b.valid && a.port === b.port;
  const sameOrigin = sameScheme && sameHost && samePort;

  const row = (label, valA, valB, same) => (
    <tr key={label}>
      <td style={{ padding: '8px 12px', fontSize: '0.8rem', color: 'var(--ink-soft)', fontWeight: 600 }}>{label}</td>
      <td style={{ padding: '8px 12px', fontSize: '0.8rem', fontFamily: 'Ubuntu Mono, monospace', color: same ? '#10b981' : '#f87171' }}>{valA}</td>
      <td style={{ padding: '8px 12px', fontSize: '0.8rem', fontFamily: 'Ubuntu Mono, monospace', color: same ? '#10b981' : '#f87171' }}>{valB}</td>
      <td style={{ padding: '8px 12px', textAlign: 'center' }}>
        {same ? <CheckCircle style={{ width: 14, height: 14, color: '#10b981' }} /> : <XCircle style={{ width: 14, height: 14, color: '#ef4444' }} />}
      </td>
    </tr>
  );

  return (
    <div className="interactive-box">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 16 }}>
        {[
          { label: lang === 'en' ? 'URL A (page served from)' : 'URL A (หน้าเว็บถูก serve จาก)', val: urlA, set: setUrlA },
          { label: lang === 'en' ? 'URL B (fetching this)' : 'URL B (fetch ไปที่)', val: urlB, set: setUrlB },
        ].map(({ label, val, set }) => (
          <div key={label}>
            <label style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: 6 }}>{label}</label>
            <input
              value={val} onChange={e => set(e.target.value)}
              style={{ width: '100%', padding: '8px 12px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 8, color: '#fff', fontFamily: 'Ubuntu Mono, monospace', fontSize: '0.8rem', boxSizing: 'border-box' }}
            />
          </div>
        ))}
      </div>
      <div className="tbl-wrap">
        <table>
          <thead>
            <tr>
              <th>{lang === 'en' ? 'Part' : 'ส่วน'}</th>
              <th>URL A</th>
              <th>URL B</th>
              <th>{lang === 'en' ? 'Match?' : 'ตรงกัน?'}</th>
            </tr>
          </thead>
          <tbody>
            {row('Scheme', a.scheme, b.scheme, sameScheme)}
            {row('Host', a.host, b.host, sameHost)}
            {row('Port', a.port, b.port, samePort)}
          </tbody>
        </table>
      </div>
      <div style={{
        marginTop: 14, padding: '12px 18px', borderRadius: 10, textAlign: 'center', fontWeight: 700,
        background: sameOrigin ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)',
        border: `1px solid ${sameOrigin ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'}`,
        color: sameOrigin ? '#10b981' : '#ef4444',
      }}>
        {sameOrigin
          ? (lang === 'en' ? '✓ Same Origin — no CORS needed' : '✓ Same Origin — ไม่ต้อง CORS')
          : (lang === 'en' ? '✗ Cross-Origin — browser enforces CORS' : '✗ Cross-Origin — browser บังคับใช้ CORS')}
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   INTERACTIVE 3: Reverse Proxy Flow Diagram
   ═══════════════════════════════════════════════ */
const ProxyDiagram = () => {
  const { currentLang } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';
  const [mode, setMode] = useState('before'); // 'before' | 'after'

  return (
    <div className="interactive-box">
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, background: 'rgba(0,0,0,0.2)', borderRadius: 10, padding: 4, width: 'fit-content' }}>
        {[
          { id: 'before', labelEn: 'Before (Two Ports)', labelTh: 'ก่อน (สองพอร์ต)' },
          { id: 'after', labelEn: 'After (Reverse Proxy)', labelTh: 'หลัง (Reverse Proxy)' },
        ].map(m => (
          <button key={m.id} onClick={() => setMode(m.id)} style={{
            padding: '8px 16px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: '0.8rem', fontWeight: 600,
            background: mode === m.id ? 'var(--accent)' : 'transparent',
            color: mode === m.id ? '#fff' : 'rgba(255,255,255,0.6)', transition: 'all 0.2s',
          }}>
            {lang === 'en' ? m.labelEn : m.labelTh}
          </button>
        ))}
      </div>

      {mode === 'before' ? (
        <div>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', marginBottom: 16 }}>
            {lang === 'en'
              ? 'Without a reverse proxy, the frontend and backend must listen on different ports. The browser must know both ports. This is what causes the CORS problem.'
              : 'ถ้าไม่มี reverse proxy frontend กับ backend ต้อง listen บนพอร์ตต่างกัน browser ต้องรู้ทั้งสองพอร์ต นี่คือสิ่งที่ทำให้เกิดปัญหา CORS'}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { from: 'Browser', to: `nginx :8035`, via: 'page HTML/CSS/JS', color: '#e95420' },
              { from: 'Browser', to: `API :3035`, via: 'fetch() — CORS problem!', color: '#ef4444', warn: true },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ padding: '8px 16px', borderRadius: 8, background: 'rgba(167,139,250,0.1)', border: '1px solid rgba(167,139,250,0.3)', color: '#a78bfa', fontSize: '0.8rem', fontWeight: 600, minWidth: 80, textAlign: 'center' }}>{r.from}</div>
                <div style={{ color: r.warn ? '#ef4444' : '#a78bfa', fontSize: '1rem' }}>→</div>
                <div style={{ flex: 1, fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', fontStyle: 'italic' }}>{r.via}</div>
                <div style={{ color: '#a78bfa', fontSize: '1rem' }}>→</div>
                <div style={{ padding: '8px 16px', borderRadius: 8, background: `rgba(${r.warn ? '239,68,68' : '233,84,32'},0.1)`, border: `1px solid ${r.color}55`, color: r.color, fontSize: '0.8rem', fontWeight: 600, textAlign: 'center' }}>{r.to}</div>
              </div>
            ))}
          </div>
          <div className="callout warn" style={{ marginTop: 16 }}>
            <AlertTriangle style={{ width: 16, height: 16 }} />
            {lang === 'en'
              ? 'Two ports = two origins = CORS required + port 3035 must be open to the world.'
              : 'สองพอร์ต = สอง origin = ต้องมี CORS + ต้องเปิด port 3035 ให้คนข้างนอก'}
          </div>
        </div>
      ) : (
        <div>
          <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)', marginBottom: 16 }}>
            {lang === 'en'
              ? 'With a reverse proxy, everything arrives on port 80. nginx looks at the URL path to decide what to do — serve files or forward to the API. The browser only ever talks to one origin.'
              : 'ด้วย reverse proxy ทุกอย่างมาที่พอร์ต 80 nginx ดูที่ URL path เพื่อตัดสินใจว่าจะทำอะไร — serve ไฟล์หรือ forward ไปยัง API browser คุยกับ origin เดียวเสมอ'}
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {[
              { path: '/school/', from: 'Browser :80', to: '/var/www/school/', color: '#e95420', descEn: 'nginx serves static files directly', descTh: 'nginx serve ไฟล์ static โดยตรง' },
              { path: '/school/api/', from: 'Browser :80', to: 'API 127.0.0.1:3035', color: '#10b981', descEn: 'nginx proxies to backend internally', descTh: 'nginx proxy ไปยัง backend ภายใน' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <div style={{ padding: '8px 16px', borderRadius: 8, background: 'rgba(167,139,250,0.1)', border: '1px solid rgba(167,139,250,0.3)', color: '#a78bfa', fontSize: '0.78rem', fontWeight: 600, minWidth: 90, textAlign: 'center' }}>{r.from}</div>
                <code style={{ fontSize: '0.75rem', background: 'rgba(0,0,0,0.3)', padding: '4px 8px', borderRadius: 6, color: 'var(--orange)' }}>{r.path}</code>
                <div style={{ color: '#10b981', fontSize: '1rem' }}>→</div>
                <div style={{ flex: 1, fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', fontStyle: 'italic' }}>{lang === 'en' ? r.descEn : r.descTh}</div>
                <div style={{ color: '#10b981', fontSize: '1rem' }}>→</div>
                <div style={{ padding: '8px 16px', borderRadius: 8, background: `rgba(${r.color === '#10b981' ? '16,185,129' : '233,84,32'},0.1)`, border: `1px solid ${r.color}55`, color: r.color, fontSize: '0.75rem', fontWeight: 600, textAlign: 'center', maxWidth: 160 }}>{r.to}</div>
              </div>
            ))}
          </div>
          <div className="callout" style={{ marginTop: 16, borderLeft: '3px solid #10b981' }}>
            <CheckCircle style={{ width: 16, height: 16, color: '#10b981' }} />
            {lang === 'en'
              ? 'One port (80), one origin, no CORS. Port 3035 can be closed to the outside world.'
              : 'หนึ่งพอร์ต (80) หนึ่ง origin ไม่มี CORS port 3035 สามารถปิดไม่ให้คนข้างนอกเข้าได้'}
          </div>
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════
   INTERACTIVE 4: Proxy Headers Demo
   ═══════════════════════════════════════════════ */
const ProxyHeadersDemo = () => {
  const { currentLang } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';
  const [withHeaders, setWithHeaders] = useState(false);

  const withoutRows = [
    { name: 'Host', value: '127.0.0.1:3035', note: lang === 'en' ? 'proxy address, not real client' : 'address ของ proxy ไม่ใช่ client จริง' },
    { name: 'X-Real-IP', value: '(missing)', missing: true, note: lang === 'en' ? "can't find who called" : 'ไม่รู้ว่าใครโทรมา' },
    { name: 'X-Forwarded-For', value: '(missing)', missing: true, note: lang === 'en' ? 'rate limiting useless' : 'rate limiting ใช้งานไม่ได้' },
    { name: 'X-Forwarded-Proto', value: '(missing)', missing: true, note: lang === 'en' ? "can't tell if HTTPS or HTTP" : 'ไม่รู้ว่าเป็น HTTPS หรือ HTTP' },
  ];
  const withRows = [
    { name: 'Host', value: 'vm.sit.kmutt.ac.th', note: lang === 'en' ? 'real hostname' : 'hostname จริง' },
    { name: 'X-Real-IP', value: '203.151.4.1', note: lang === 'en' ? "real client's IP" : 'IP จริงของ client' },
    { name: 'X-Forwarded-For', value: '203.151.4.1', note: lang === 'en' ? 'for rate limiting & logs' : 'สำหรับ rate limiting & logs' },
    { name: 'X-Forwarded-Proto', value: 'http', note: lang === 'en' ? 'knows original scheme' : 'รู้ scheme ต้นทาง' },
  ];

  const rows = withHeaders ? withRows : withoutRows;

  return (
    <div className="interactive-box">
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, background: 'rgba(0,0,0,0.2)', borderRadius: 10, padding: 4, width: 'fit-content' }}>
        {[
          { val: false, labelEn: 'Without proxy_set_header', labelTh: 'ไม่มี proxy_set_header' },
          { val: true, labelEn: 'With proxy_set_header', labelTh: 'มี proxy_set_header' },
        ].map(m => (
          <button key={String(m.val)} onClick={() => setWithHeaders(m.val)} style={{
            padding: '8px 14px', borderRadius: 8, border: 'none', cursor: 'pointer', fontSize: '0.78rem', fontWeight: 600,
            background: withHeaders === m.val ? (m.val ? '#10b981' : '#ef4444') : 'transparent',
            color: withHeaders === m.val ? '#fff' : 'rgba(255,255,255,0.6)', transition: 'all 0.2s',
          }}>
            {lang === 'en' ? m.labelEn : m.labelTh}
          </button>
        ))}
      </div>
      <p style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)', marginBottom: 12 }}>
        {lang === 'en' ? 'What the backend API sees in incoming request headers:' : 'สิ่งที่ backend API เห็นใน request headers ที่เข้ามา:'}
      </p>
      <div className="tbl-wrap">
        <table>
          <thead>
            <tr>
              <th>{lang === 'en' ? 'Header' : 'Header'}</th>
              <th>{lang === 'en' ? 'Value backend sees' : 'ค่าที่ backend เห็น'}</th>
              <th>{lang === 'en' ? 'Impact' : 'ผลกระทบ'}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.name}>
                <td><code>{r.name}</code></td>
                <td style={{ color: r.missing ? '#f87171' : '#10b981', fontFamily: 'Ubuntu Mono, monospace', fontSize: '0.8rem' }}>{r.value}</td>
                <td style={{ fontSize: '0.78rem', color: 'var(--ink-soft)' }}>{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

/* ═══════════════════════════════════════════════
   INTERACTIVE 5: Location block prefix matcher
   ═══════════════════════════════════════════════ */
const LocationMatcher = () => {
  const { currentLang } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';
  const [path, setPath] = useState('/school/api/students');

  const locations = [
    { pattern: '/', action: lang === 'en' ? 'Serve noticeboard dir' : 'Serve ไดเรกทอรี noticeboard', color: '#a78bfa' },
    { pattern: '/school/', action: lang === 'en' ? 'Serve /var/www/school/' : 'Serve /var/www/school/', color: '#e95420' },
    { pattern: '/school/api/', action: lang === 'en' ? 'Proxy to API :3035' : 'Proxy ไปยัง API :3035', color: '#10b981' },
  ];

  const getMatches = (p) =>
    locations.filter(l => p.startsWith(l.pattern)).sort((a, b) => b.pattern.length - a.pattern.length);

  const matches = getMatches(path);
  const winner = matches[0];

  return (
    <div className="interactive-box">
      <div style={{ marginBottom: 16 }}>
        <label style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: 8 }}>
          {lang === 'en' ? 'Request path (try different paths):' : 'Request path (ลองเปลี่ยน path ต่างๆ):'}
        </label>
        <input
          value={path} onChange={e => setPath(e.target.value)}
          style={{ width: '100%', padding: '10px 14px', background: 'rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 8, color: '#fff', fontFamily: 'Ubuntu Mono, monospace', fontSize: '0.9rem', boxSizing: 'border-box' }}
        />
        <div style={{ display: 'flex', gap: 8, marginTop: 8, flexWrap: 'wrap' }}>
          {['/index.html', '/school/', '/school/style.css', '/school/api/students', '/school/api/health'].map(p => (
            <button key={p} onClick={() => setPath(p)} style={{ padding: '4px 10px', borderRadius: 6, border: '1px solid rgba(255,255,255,0.12)', background: 'transparent', color: 'rgba(255,255,255,0.7)', fontSize: '0.72rem', cursor: 'pointer' }}>
              {p}
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {locations.map(loc => {
          const isMatch = path.startsWith(loc.pattern);
          const isWinner = winner?.pattern === loc.pattern;
          return (
            <div key={loc.pattern} style={{
              display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 10,
              background: isWinner ? `${loc.color}22` : isMatch ? `${loc.color}0a` : 'rgba(0,0,0,0.15)',
              border: `1px solid ${isWinner ? loc.color + '88' : isMatch ? loc.color + '33' : 'rgba(255,255,255,0.06)'}`,
              transition: 'all 0.2s',
            }}>
              <code style={{ fontFamily: 'Ubuntu Mono, monospace', fontSize: '0.85rem', color: isMatch ? loc.color : 'rgba(255,255,255,0.3)', minWidth: 140 }}>{`location ${loc.pattern}`}</code>
              <div style={{ flex: 1, fontSize: '0.78rem', color: isMatch ? '#fff' : 'rgba(255,255,255,0.3)' }}>{loc.action}</div>
              <div style={{ fontSize: '0.72rem', fontWeight: 700 }}>
                {isWinner ? (
                  <span style={{ color: loc.color }}>▶ {lang === 'en' ? 'WINNER' : 'ชนะ'}</span>
                ) : isMatch ? (
                  <span style={{ color: 'rgba(255,255,255,0.3)' }}>{lang === 'en' ? 'matches (shorter)' : 'match (สั้นกว่า)'}</span>
                ) : (
                  <span style={{ color: 'rgba(255,255,255,0.15)' }}>{lang === 'en' ? 'no match' : 'ไม่ match'}</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {winner && (
        <div style={{ marginTop: 14, padding: '10px 16px', borderRadius: 10, background: `${winner.color}18`, border: `1px solid ${winner.color}44`, fontSize: '0.82rem' }}>
          <span style={{ color: winner.color, fontWeight: 700 }}>{lang === 'en' ? 'Result: ' : 'ผลลัพธ์: '}</span>
          {lang === 'en'
            ? `nginx picks location "${winner.pattern}" — the longest matching prefix (${winner.pattern.length} chars).`
            : `nginx เลือก location "${winner.pattern}" — prefix ที่ยาวที่สุดที่ match (${winner.pattern.length} ตัวอักษร)`}
        </div>
      )}
    </div>
  );
};

/* ═══════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════ */
export default function Class5() {
  const { currentLang, t } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';

  return (
    <main className="content">
      {/* ── SECTION 0: INTRO ── */}
      <section className="lesson" id="intro">
        <div className="section-kicker"><span className="num">00</span><span className="line"></span></div>
        <h2 className="section-title">{lang === 'en' ? 'Where Are We?' : 'เราอยู่ตรงไหนในวิชานี้?'}</h2>
        <p>
          {lang === 'en'
            ? 'Class 4 got you a backend that saves student data and a database behind it. But the frontend and backend were on different ports — and browsers refused to let the page talk to them. Class 5 explains why, and shows you two ways to fix it. The right fix is the reverse proxy.'
            : 'Class 4 ทำให้คุณมี backend ที่บันทึกข้อมูลนักศึกษาและ database อยู่เบื้องหลัง แต่ frontend กับ backend อยู่บนพอร์ตต่างกัน — และ browser ปฏิเสธที่จะให้หน้าเว็บคุยกับพวกมัน Class 5 อธิบายว่าทำไม และแสดงให้คุณเห็นสองวิธีแก้ไข วิธีที่ถูกต้องคือ reverse proxy'}
        </p>
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(5,1fr)' }}>
          {[
            { num: 1, label: lang === 'en' ? 'Packages & Services' : 'Packages & Services', done: true },
            { num: 2, label: lang === 'en' ? 'Processes & Signals' : 'Processes & Signals', done: true },
            { num: 3, label: lang === 'en' ? 'Static Web (nginx)' : 'Static Web (nginx)', done: true },
            { num: 4, label: lang === 'en' ? 'Backend + DB' : 'Backend + DB', done: true },
            { num: 5, label: lang === 'en' ? 'Reverse Proxy + CORS' : 'Reverse Proxy + CORS', current: true },
          ].map(c => (
            <div key={c.num} className={`compare-card ${c.current ? 'current-week' : ''}`}>
              <h4 style={{ fontSize: '0.8rem' }}>
                {c.done ? <CheckCircle2 style={{ width: 14, height: 14, display: 'inline', marginRight: 4 }} /> : null}
                {c.current ? <Zap style={{ width: 14, height: 14, display: 'inline', marginRight: 4, color: 'var(--orange)' }} /> : null}
                Class {c.num}
              </h4>
              <p style={{ fontSize: '0.75rem' }}>{c.label}</p>
            </div>
          ))}
        </div>

        <div className="callout">
          <strong>{lang === 'en' ? 'Exam scope note:' : 'หมายเหตุขอบเขตข้อสอบ:'}</strong>
          {lang === 'en'
            ? ' Only Parts 1–3 of the lab are on the current exam. Parts 4–6 (reverse proxy config, HTTPS, 308 redirect) are on the next exam. Focus here first.'
            : ' เฉพาะ Part 1–3 ของ lab เท่านั้นที่อยู่ในข้อสอบนี้ Part 4–6 (config reverse proxy, HTTPS, redirect 308) จะอยู่ในข้อสอบถัดไป โฟกัสที่นี่ก่อน'}
        </div>
      </section>

      {/* ── SECTION 1: THE CORS PROBLEM ── */}
      <section className="lesson" id="cors">
        <div className="section-kicker"><span className="num">01</span><span className="line"></span></div>
        <h2 className="section-title">
          {lang === 'en' ? 'The CORS Problem — What Happens and Why' : 'ปัญหา CORS — เกิดอะไรขึ้นและทำไม'}
        </h2>
        <p>
          {lang === 'en'
            ? 'CORS stands for Cross-Origin Resource Sharing. "Cross-origin" just means "from a different place". The browser uses a strict rule: a script running inside a page can only read data from the same origin the page came from — unless the server explicitly gives permission.'
            : 'CORS ย่อมาจาก Cross-Origin Resource Sharing "Cross-origin" แปลว่า "มาจากที่อื่น" Browser ใช้กฎที่เข้มงวด: script ที่รันอยู่ในหน้าเว็บสามารถอ่านข้อมูลได้จาก origin เดียวกับที่หน้าเว็บมาจากเท่านั้น — ยกเว้น server จะให้อนุญาตอย่างชัดเจน'}
        </p>

        <h3 className="sub-title">{lang === 'en' ? 'What is an "Origin"?' : '"Origin" คืออะไร?'}</h3>
        <p>
          {lang === 'en'
            ? 'An origin is the combination of three things. ALL THREE must match for the browser to consider it the "same" origin:'
            : 'Origin คือการรวมกันของสามสิ่ง ทั้งสามต้องตรงกันทั้งหมดเพื่อให้ browser ถือว่าเป็น origin "เดียวกัน":'}
        </p>
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
          {[
            { icon: <Lock style={{ width: 20, height: 20 }} />, title: 'Scheme', exEn: 'http:// or https://', exTh: 'http:// หรือ https://', noteEn: 'http ≠ https', noteTh: 'http ≠ https', color: '#a78bfa' },
            { icon: <Globe style={{ width: 20, height: 20 }} />, title: 'Host', exEn: 'vm.sit.kmutt.ac.th', exTh: 'vm.sit.kmutt.ac.th', noteEn: 'hostname must match exactly', noteTh: 'hostname ต้องตรงกันเป๊ะ', color: '#e95420' },
            { icon: <Network style={{ width: 20, height: 20 }} />, title: 'Port', exEn: ':80 or :8035 or :3035', exTh: ':80 หรือ :8035 หรือ :3035', noteEn: '8035 ≠ 3035 — even same host!', noteTh: '8035 ≠ 3035 — แม้ host เดียวกัน!', color: '#10b981' },
          ].map(c => (
            <div key={c.title} className="compare-card" style={{ textAlign: 'center', borderColor: c.color + '44' }}>
              <div style={{ color: c.color, marginBottom: 8 }}>{c.icon}</div>
              <h4>{c.title}</h4>
              <code style={{ fontSize: '0.72rem', display: 'block', marginBottom: 6, color: 'var(--ink-soft)' }}>{lang === 'en' ? c.exEn : c.exTh}</code>
              <p style={{ fontSize: '0.75rem', color: '#f59e0b', margin: 0, fontWeight: 600 }}>{lang === 'en' ? c.noteEn : c.noteTh}</p>
            </div>
          ))}
        </div>

        <h3 className="sub-title">{lang === 'en' ? 'Interactive: Check if two URLs are the same origin' : 'Interactive: ตรวจสอบว่า URL สองอันเป็น origin เดียวกันไหม'}</h3>
        <OriginChecker />

        <h3 className="sub-title">{lang === 'en' ? 'Walk Through: What Really Happens Step by Step' : 'Walk Through: สิ่งที่เกิดขึ้นจริงทีละขั้นตอน'}</h3>
        <CorsVisualizer />

        <div className="callout warn" style={{ marginTop: 20 }}>
          <AlertTriangle style={{ width: 16, height: 16 }} />
          <strong>{lang === 'en' ? 'The most important CORS fact:' : 'ข้อเท็จจริงที่สำคัญที่สุดของ CORS:'}</strong>
          {lang === 'en'
            ? ' The server returned 200 OK. The request succeeded. The BROWSER looked at the response, found no permission header, and threw the data away before your script could read it. The server\'s log shows nothing wrong.'
            : ' Server ส่งคืน 200 OK request สำเร็จ Browser ดูที่ response ไม่พบ permission header และทิ้งข้อมูลก่อนที่ script ของคุณจะอ่านได้ log ของ server ไม่แสดงอะไรผิดปกติ'}
        </div>
      </section>

      {/* ── SECTION 2: DIAGNOSING ── */}
      <section className="lesson" id="diagnose">
        <div className="section-kicker"><span className="num">02</span><span className="line"></span></div>
        <h2 className="section-title">
          {lang === 'en' ? 'Diagnosing CORS — The Four Tools' : 'วิเคราะห์ CORS — สี่เครื่องมือ'}
        </h2>
        <p>
          {lang === 'en'
            ? 'When the page shows an error, you need to prove which part is broken. These four tools each tell you something different:'
            : 'เมื่อหน้าเว็บแสดง error คุณต้องพิสูจน์ว่าส่วนไหนพัง เครื่องมือสี่อย่างนี้แต่ละอันบอกข้อมูลต่างกัน:'}
        </p>
        <div className="tbl-wrap">
          <table>
            <tbody>
              <tr><th>{lang === 'en' ? 'Tool' : 'เครื่องมือ'}</th><th>{lang === 'en' ? 'What it shows' : 'แสดงอะไร'}</th><th>{lang === 'en' ? 'Why useful for CORS' : 'ทำไมมีประโยชน์สำหรับ CORS'}</th></tr>
              <tr>
                <td><strong>{lang === 'en' ? 'DevTools → Console' : 'DevTools → Console'}</strong></td>
                <td>{lang === 'en' ? 'The exact CORS error message with both URLs' : 'ข้อความ CORS error ที่แน่นอนพร้อมทั้งสอง URL'}</td>
                <td>{lang === 'en' ? 'Tells you WHAT the browser blocked and WHY' : 'บอกว่า browser block อะไรและทำไม'}</td>
              </tr>
              <tr>
                <td><strong>{lang === 'en' ? 'DevTools → Network' : 'DevTools → Network'}</strong></td>
                <td>{lang === 'en' ? 'Whether the request was actually sent and what came back' : 'request ถูกส่งจริงหรือเปล่าและได้รับอะไรกลับมา'}</td>
                <td>{lang === 'en' ? 'Confirms the API returned 200 OK (server is fine)' : 'ยืนยันว่า API ส่งคืน 200 OK (server โอเค)'}</td>
              </tr>
              <tr>
                <td><code>curl -i {'<url>'}</code></td>
                <td>{lang === 'en' ? 'The full response with all headers, no browser involved' : 'response เต็มพร้อม header ทั้งหมด ไม่มี browser เกี่ยวข้อง'}</td>
                <td>{lang === 'en' ? 'Proves the API works — curl has no CORS rules' : 'พิสูจน์ว่า API ทำงาน — curl ไม่มีกฎ CORS'}</td>
              </tr>
              <tr>
                <td><strong>{lang === 'en' ? 'Browser address bar' : 'Address bar ของ browser'}</strong></td>
                <td>{lang === 'en' ? 'The response, fetched as a top-level document' : 'response ที่ fetch มาเป็น top-level document'}</td>
                <td>{lang === 'en' ? 'Also bypasses CORS — proves it is not the network' : 'ก็ bypass CORS เช่นกัน — พิสูจน์ว่าไม่ใช่ปัญหาเครือข่าย'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h3 className="sub-title">{lang === 'en' ? 'The CORS Error Message — Read Every Word' : 'ข้อความ CORS Error — อ่านทุกคำ'}</h3>
        <Terminal title="Browser Console">
          <span className="ln t-out" style={{ color: '#f87171' }}>Access to fetch at</span>
          <span className="ln t-out" style={{ color: '#f87171' }}>&nbsp;&nbsp;'http://vm.sit.kmutt.ac.th:3035/api/students'</span>
          <span className="ln t-out" style={{ color: '#f87171' }}>from origin</span>
          <span className="ln t-out" style={{ color: '#f59e0b' }}>&nbsp;&nbsp;'http://vm.sit.kmutt.ac.th:8035'</span>
          <span className="ln t-out" style={{ color: '#f87171' }}>has been blocked by CORS policy:</span>
          <span className="ln t-out" style={{ color: '#f87171' }}>No 'Access-Control-Allow-Origin' header is present on the requested resource.</span>
        </Terminal>
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)', marginTop: 12 }}>
          {[
            { labelEn: 'The URL being fetched', labelTh: 'URL ที่ถูก fetch', valEn: 'vm:3035/api/students (the API)', valTh: 'vm:3035/api/students (API)', color: '#ef4444' },
            { labelEn: 'The page asking for it', labelTh: 'หน้าเว็บที่ขอ', valEn: 'vm:8035 (your frontend)', valTh: 'vm:8035 (frontend ของคุณ)', color: '#f59e0b' },
            { labelEn: 'The missing header', labelTh: 'Header ที่ขาดหายไป', valEn: 'Access-Control-Allow-Origin', valTh: 'Access-Control-Allow-Origin', color: '#a78bfa' },
          ].map(c => (
            <div key={c.labelEn} className="compare-card" style={{ borderColor: c.color + '44' }}>
              <p style={{ fontSize: '0.72rem', color: 'var(--ink-soft)', margin: '0 0 6px' }}>{lang === 'en' ? c.labelEn : c.labelTh}</p>
              <code style={{ fontSize: '0.75rem', color: c.color, wordBreak: 'break-all' }}>{lang === 'en' ? c.valEn : c.valTh}</code>
            </div>
          ))}
        </div>

        <h3 className="sub-title">{lang === 'en' ? 'Why curl and the Address Bar Work' : 'ทำไม curl และ Address Bar ทำงานได้'}</h3>
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
          {[
            { icon: <Code style={{ width: 20, height: 20 }} />, titleEn: 'fetch() in a page', titleTh: 'fetch() ในหน้าเว็บ', descEn: 'Asking ON BEHALF of a page from another origin. Browser enforces CORS. Data blocked.', descTh: 'ขอข้อมูลในนามของหน้าเว็บจาก origin อื่น Browser บังคับ CORS ข้อมูลถูก block', color: '#ef4444' },
            { icon: <Globe style={{ width: 20, height: 20 }} />, titleEn: 'Browser address bar', titleTh: 'Address bar ของ browser', descEn: 'Fetching a document directly — not on behalf of any page. CORS does not apply. Works fine.', descTh: 'Fetch document โดยตรง — ไม่ใช่ในนามของหน้าเว็บใดๆ CORS ไม่บังคับใช้ ทำงานได้', color: '#10b981' },
            { icon: <Server style={{ width: 20, height: 20 }} />, titleEn: 'curl', titleTh: 'curl', descEn: 'A command-line tool with no concept of "origin". CORS is a browser rule only. Always works.', descTh: 'เครื่องมือ command-line ที่ไม่มีแนวคิดเรื่อง "origin" CORS เป็นกฎของ browser เท่านั้น ทำงานได้เสมอ', color: '#10b981' },
          ].map(c => (
            <div key={c.titleEn} className="compare-card" style={{ borderColor: c.color + '44', textAlign: 'center' }}>
              <div style={{ color: c.color, marginBottom: 8 }}>{c.icon}</div>
              <h4 style={{ fontSize: '0.85rem' }}>{lang === 'en' ? c.titleEn : c.titleTh}</h4>
              <p style={{ fontSize: '0.78rem' }}>{lang === 'en' ? c.descEn : c.descTh}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 3: FIX IN APP (CORS_ORIGIN) ── */}
      <section className="lesson" id="fix-app">
        <div className="section-kicker"><span className="num">03</span><span className="line"></span></div>
        <h2 className="section-title">
          {lang === 'en' ? 'Part 3: Fixing It in the Application (CORS_ORIGIN)' : 'Part 3: แก้ใน Application (CORS_ORIGIN)'}
        </h2>
        <p>
          {lang === 'en'
            ? 'The first fix: tell the API which frontend origin is allowed to read its responses. The API will then add the `Access-Control-Allow-Origin` header to every response. This works — but it is fragile.'
            : 'วิธีแก้แรก: บอก API ว่า frontend origin ไหนได้รับอนุญาตให้อ่าน response API จะเพิ่ม header `Access-Control-Allow-Origin` ไปยังทุก response วิธีนี้ทำงานได้ — แต่เปราะบาง'}
        </p>

        <h3 className="sub-title">{lang === 'en' ? 'Step 1 — Set CORS_ORIGIN in .env' : 'ขั้นตอน 1 — ตั้ง CORS_ORIGIN ใน .env'}</h3>
        <Terminal title="sysadmin@lvm68001">
          <span className="ln"><span className="t-user">[~]$</span> <span className="t-cmd">nano /srv/school/backend/.env</span></span>
          <span className="ln t-out" style={{ color: '#f59e0b' }}>CORS_ORIGIN="http://vm.sit.kmutt.ac.th:8035"</span>
          <span className="ln t-comment"> ↑ No trailing slash. Port is part of origin. ".../" won't match.</span>
          <span className="ln t-comment"> ↑ Must be EXACTLY what the browser sends in the Origin: header</span>
        </Terminal>
        <div className="callout warn">
          <AlertTriangle style={{ width: 16, height: 16 }} />
          <strong>{lang === 'en' ? 'Common mistakes:' : 'ข้อผิดพลาดที่พบบ่อย:'}</strong>
          {lang === 'en'
            ? ' Trailing slash (http://vm:8035/ ≠ http://vm:8035), missing port, wrong port number. This is compared as an exact string. Nearly right = broken.'
            : ' มี trailing slash (http://vm:8035/ ≠ http://vm:8035), ขาด port, หมายเลข port ผิด สิ่งนี้ถูกเปรียบเทียบเป็น string แน่นอน ใกล้เคียง = พัง'}
        </div>

        <h3 className="sub-title">{lang === 'en' ? 'Step 2 — Restart (not reload) the service' : 'ขั้นตอน 2 — Restart (ไม่ใช่ reload) service'}</h3>
        <Terminal title="sysadmin@lvm68001">
          <span className="ln"><span className="t-user">[~]$</span> <span className="t-cmd">sudo systemctl restart school-api</span></span>
          <span className="ln"><span className="t-user">[~]$</span> <span className="t-cmd">journalctl -u school-api -n 5</span></span>
          <span className="ln t-out" style={{ color: '#10b981' }}>CORS origin: http://vm.sit.kmutt.ac.th:8035</span>
          <span className="ln t-comment"> ↑ Read this line! If it says wrong value, the .env change didn't work</span>
          <span className="ln t-out" style={{ color: '#10b981' }}>Server listening on 0.0.0.0:3035</span>
        </Terminal>
        <div className="callout">
          <strong>{lang === 'en' ? 'Why restart, not reload?' : 'ทำไมต้อง restart ไม่ใช่ reload?'}</strong>
          {lang === 'en'
            ? ' The `.env` file is read ONCE when the process starts. A `reload` keeps the running process alive with its old environment. Only a full `restart` creates a new process that reads the updated `.env`.'
            : ' ไฟล์ `.env` ถูกอ่าน ครั้งเดียว เมื่อ process เริ่มต้น การ `reload` จะทำให้ process ที่รันอยู่มีชีวิตต่อไปพร้อม environment เก่า เฉพาะ `restart` เต็มรูปแบบเท่านั้นที่สร้าง process ใหม่ที่อ่าน `.env` ที่อัปเดตแล้ว'}
        </div>

        <h3 className="sub-title">{lang === 'en' ? 'After the fix — what the API response looks like' : 'หลังแก้ไข — response ของ API หน้าตาเป็นยังไง'}</h3>
        <Terminal title="curl -i http://vm:3035/api/students">
          <span className="ln t-out">HTTP/1.1 200 OK</span>
          <span className="ln t-out">Content-Type: application/json; charset=utf-8</span>
          <span className="ln t-out" style={{ color: '#10b981' }}>Access-Control-Allow-Origin: http://vm.sit.kmutt.ac.th:8035</span>
          <span className="ln t-comment"> ↑ Browser sees this, checks if it matches the page origin, and lets the script read the data</span>
          <span className="ln t-out">Content-Length: 246</span>
        </Terminal>

        <h3 className="sub-title">{lang === 'en' ? 'The Fragility of This Fix' : 'ความเปราะบางของวิธีนี้'}</h3>
        <p>
          {lang === 'en'
            ? 'It works. But count how many places you now need to keep in sync:'
            : 'มันทำงานได้ แต่นับว่าตอนนี้คุณต้องซิงค์กี่ที่:'}
        </p>
        <div className="tbl-wrap">
          <table>
            <tbody>
              <tr><th>{lang === 'en' ? 'File / Setting' : 'ไฟล์ / การตั้งค่า'}</th><th>{lang === 'en' ? 'Value that must match' : 'ค่าที่ต้องตรงกัน'}</th></tr>
              <tr><td><code>/var/www/school/config.js</code> → <code>studentsUrl</code></td><td>{lang === 'en' ? 'Full URL with API port' : 'URL เต็มพร้อม API port'}</td></tr>
              <tr><td><code>/srv/school/backend/.env</code> → <code>CORS_ORIGIN</code></td><td>{lang === 'en' ? 'Full URL of page port' : 'URL เต็มของ page port'}</td></tr>
              <tr><td>{lang === 'en' ? 'UFW firewall' : 'UFW firewall'}</td><td>{lang === 'en' ? 'Both ports open' : 'เปิดทั้งสองพอร์ต'}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="callout warn" style={{ marginTop: 12 }}>
          <AlertTriangle style={{ width: 16, height: 16 }} />
          {lang === 'en'
            ? 'Move the frontend to a different port? Update CORS_ORIGIN, restart the API. Forget one step = broken. Part 4 of the lab (reverse proxy) eliminates all of this. Everything becomes one URL path.'
            : 'ย้าย frontend ไปพอร์ตอื่น? อัปเดต CORS_ORIGIN รีสตาร์ท API ลืมขั้นตอนเดียว = พัง Part 4 ของ lab (reverse proxy) ขจัดสิ่งเหล่านี้ทั้งหมด ทุกอย่างกลายเป็น URL path เดียว'}
        </div>
      </section>

      {/* ── SECTION 4: REVERSE PROXY CONCEPT ── */}
      <section className="lesson" id="reverseproxy">
        <div className="section-kicker"><span className="num">04</span><span className="line"></span></div>
        <h2 className="section-title">
          {lang === 'en' ? 'Reverse Proxy — The Real Fix' : 'Reverse Proxy — วิธีแก้ที่แท้จริง'}
        </h2>
        <p>
          {lang === 'en'
            ? 'A reverse proxy sits in front of everything. The browser only ever talks to ONE address — port 80. nginx looks at the URL path and decides: is this a request for a file? Serve it. Is this an API call? Forward it internally to Node.js. From the browser\'s perspective, everything comes from the same place.'
            : 'Reverse proxy อยู่ข้างหน้าทุกอย่าง browser คุยกับที่อยู่เดียวเสมอ — port 80 nginx ดูที่ URL path และตัดสินใจ: นี่คือ request สำหรับไฟล์ไหม? Serve เลย นี่คือ API call ไหม? Forward ภายในไปยัง Node.js จากมุมมองของ browser ทุกอย่างมาจากที่เดียวกัน'}
        </p>

        <h3 className="sub-title">{lang === 'en' ? 'Interactive: Before vs After Reverse Proxy' : 'Interactive: ก่อน vs หลัง Reverse Proxy'}</h3>
        <ProxyDiagram />

        <h3 className="sub-title">{lang === 'en' ? 'nginx location blocks — How nginx decides what to do' : 'nginx location blocks — nginx ตัดสินใจอย่างไร'}</h3>
        <p>
          {lang === 'en'
            ? 'A `location` block in nginx says "if the URL path starts with THIS, do THAT". nginx always picks the LONGEST matching prefix — not the first one in the file.'
            : '`location` block ใน nginx บอกว่า "ถ้า URL path ขึ้นต้นด้วยสิ่งนี้ ให้ทำแบบนั้น" nginx เลือก prefix ที่ยาวที่สุดที่ match เสมอ — ไม่ใช่อันแรกในไฟล์'}
        </p>
        <Terminal title="/etc/nginx/conf.d/http-default.conf">
          <span className="ln t-comment"># Static files — serve from disk</span>
          <span className="ln"><span className="t-cmd">location /school/ {'{'}</span></span>
          <span className="ln"><span className="t-cmd">{'  '}alias /var/www/school/;</span></span>
          <span className="ln"><span className="t-cmd">{'  '}index index.html;</span></span>
          <span className="ln"><span className="t-cmd">{'  '}try_files $uri $uri/ =404;</span></span>
          <span className="ln"><span className="t-cmd">{'}'}</span></span>
          <span className="ln"></span>
          <span className="ln t-comment"># API — forward to Node.js (LONGER prefix wins)</span>
          <span className="ln"><span className="t-cmd">location /school/api/ {'{'}</span></span>
          <span className="ln"><span className="t-cmd">{'  '}proxy_pass http://127.0.0.1:3035/api/;</span></span>
          <span className="ln t-comment">{'  '} ↑ trailing slash strips /school/api/ prefix before forwarding</span>
          <span className="ln"><span className="t-cmd">{'  '}proxy_set_header Host              $host;</span></span>
          <span className="ln"><span className="t-cmd">{'  '}proxy_set_header X-Real-IP         $remote_addr;</span></span>
          <span className="ln"><span className="t-cmd">{'  '}proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;</span></span>
          <span className="ln"><span className="t-cmd">{'  '}proxy_set_header X-Forwarded-Proto $scheme;</span></span>
          <span className="ln"><span className="t-cmd">{'}'}</span></span>
        </Terminal>

        <h3 className="sub-title">{lang === 'en' ? 'Interactive: See which location block nginx would pick' : 'Interactive: ดูว่า nginx จะเลือก location block ไหน'}</h3>
        <LocationMatcher />

        <h3 className="sub-title">{lang === 'en' ? 'The proxy_set_header directives — Why they matter' : 'proxy_set_header directives — ทำไมมันสำคัญ'}</h3>
        <p>
          {lang === 'en'
            ? 'When nginx creates a new request to forward to Node.js, it loses all information about the real client. The four `proxy_set_header` lines give it back.'
            : 'เมื่อ nginx สร้าง request ใหม่เพื่อ forward ไปยัง Node.js มันสูญเสียข้อมูลทั้งหมดเกี่ยวกับ client จริง สี่บรรทัด `proxy_set_header` คืนข้อมูลนั้นกลับมา'}
        </p>
        <ProxyHeadersDemo />

        <h3 className="sub-title">{lang === 'en' ? 'The trailing slash on proxy_pass — One character, big difference' : 'trailing slash บน proxy_pass — หนึ่งตัวอักษร ความแตกต่างใหญ่'}</h3>
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(2,1fr)' }}>
          <div className="compare-card" style={{ borderColor: 'rgba(239,68,68,0.35)' }}>
            <h4><XCircle style={{ width: 14, height: 14, display: 'inline', marginRight: 4, color: '#ef4444' }} />No trailing slash</h4>
            <pre style={{ fontSize: '0.72rem', color: '#f87171', background: 'rgba(0,0,0,0.2)', padding: '6px 10px', borderRadius: 6, margin: '8px 0', overflowX: 'auto' }}>{'proxy_pass http://127.0.0.1:3035;'}</pre>
            <p style={{ fontSize: '0.8rem' }}>{lang === 'en' ? 'Request: /school/api/students → Backend gets: /school/api/students (whole path unchanged)' : 'Request: /school/api/students → Backend ได้รับ: /school/api/students (ทั้ง path ไม่เปลี่ยน)'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'rgba(16,185,129,0.35)' }}>
            <h4><CheckCircle style={{ width: 14, height: 14, display: 'inline', marginRight: 4, color: '#10b981' }} />With trailing slash</h4>
            <pre style={{ fontSize: '0.72rem', color: '#a7f3d0', background: 'rgba(0,0,0,0.2)', padding: '6px 10px', borderRadius: 6, margin: '8px 0', overflowX: 'auto' }}>{'proxy_pass http://127.0.0.1:3035/api/;'}</pre>
            <p style={{ fontSize: '0.8rem' }}>{lang === 'en' ? 'Request: /school/api/students → /school/api/ stripped → Backend gets: /api/students (prefix replaced)' : 'Request: /school/api/students → ตัด /school/api/ ออก → Backend ได้รับ: /api/students (แทน prefix)'}</p>
          </div>
        </div>
        <div className="callout">
          {lang === 'en'
            ? 'The trailing slash on proxy_pass is the single most common mistake in this lab. If your API expects /api/students but gets /school/api/students, it returns 404. Always check the API journal after setting up the proxy.'
            : 'trailing slash บน proxy_pass คือข้อผิดพลาดที่พบบ่อยที่สุดใน lab นี้ ถ้า API คาดว่าจะได้ /api/students แต่ได้ /school/api/students มันจะส่งคืน 404 ตรวจสอบ API journal เสมอหลังตั้งค่า proxy'}
        </div>
      </section>

      {/* ── SECTION 5: RSYNC ── */}
      <section className="lesson" id="rsync">
        <div className="section-kicker"><span className="num">05</span><span className="line"></span></div>
        <h2 className="section-title">
          {lang === 'en' ? 'rsync — Deploying Files Correctly' : 'rsync — Deploy ไฟล์ให้ถูกต้อง'}
        </h2>
        <p>
          {lang === 'en'
            ? 'rsync is how you copy your site files to the web server\'s document root. This command has specific options that matter — you cannot just copy files without thinking about modes and what to exclude.'
            : 'rsync คือวิธีที่คุณ copy ไฟล์ site ไปยัง document root ของ web server คำสั่งนี้มี option เฉพาะที่สำคัญ — คุณไม่สามารถ copy ไฟล์โดยไม่คิดเรื่อง mode และสิ่งที่ต้อง exclude'}
        </p>
        <Terminal title="sysadmin@lvm68001">
          <span className="ln"><span className="t-user">[~]$</span> <span className="t-cmd">rsync -a --chmod=D755,F644 --delete --exclude config.js /srv/school/frontend/ /var/www/school/</span></span>
        </Terminal>
        <div className="tbl-wrap" style={{ marginTop: 16 }}>
          <table>
            <tbody>
              <tr><th>{lang === 'en' ? 'Flag' : 'Flag'}</th><th>{lang === 'en' ? 'What it does' : 'ทำอะไร'}</th><th>{lang === 'en' ? 'Why you need it' : 'ทำไมถึงต้องใช้'}</th></tr>
              <tr>
                <td><code>-a</code></td>
                <td>{lang === 'en' ? 'Archive — preserves everything from source' : 'Archive — รักษาทุกอย่างจาก source'}</td>
                <td>{lang === 'en' ? 'Includes timestamps, symlinks, etc.' : 'รวม timestamp, symlink ฯลฯ'}</td>
              </tr>
              <tr>
                <td><code>--chmod=D755,F644</code></td>
                <td>{lang === 'en' ? 'Override permissions: dirs get 755, files get 644' : 'Override สิทธิ์: dir ได้ 755, ไฟล์ได้ 644'}</td>
                <td>{lang === 'en' ? 'nginx needs to read files (644) and traverse dirs (755). No write in group column.' : 'nginx ต้องอ่านไฟล์ (644) และเข้า dir ได้ (755) ไม่มีสิทธิ์เขียนใน group'}</td>
              </tr>
              <tr>
                <td><code>--delete</code></td>
                <td>{lang === 'en' ? 'Remove destination files not in source' : 'ลบไฟล์ใน destination ที่ไม่มีใน source'}</td>
                <td>{lang === 'en' ? 'Keeps the copy clean — deleted source files go too' : 'ทำให้ copy สะอาด — ไฟล์ที่ลบจาก source ก็หายตาม'}</td>
              </tr>
              <tr>
                <td><code>--exclude config.js</code></td>
                <td>{lang === 'en' ? 'Never overwrite config.js in destination' : 'ไม่ overwrite config.js ใน destination'}</td>
                <td>{lang === 'en' ? 'config.js has your VM-specific URL — source has a generic placeholder. Never deploy over it.' : 'config.js มี URL เฉพาะ VM ของคุณ — source มีแค่ placeholder generic ห้าม deploy ทับมัน'}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="callout warn" style={{ marginTop: 12 }}>
          <AlertTriangle style={{ width: 16, height: 16 }} />
          <strong>{lang === 'en' ? 'The trailing slash on src is NOT optional.' : 'trailing slash บน src ไม่ใช่ optional'}</strong>
          {lang === 'en'
            ? ' `rsync -a /srv/school/frontend/ /var/www/school/` copies the CONTENTS of frontend/ into school/. Without the trailing slash, it copies the frontend DIRECTORY itself into school/, creating school/frontend/index.html. That is wrong.'
            : ' `rsync -a /srv/school/frontend/ /var/www/school/` copy เนื้อหาของ frontend/ ลงใน school/ ถ้าไม่มี trailing slash มันจะ copy ไดเรกทอรี frontend เองลงใน school/ สร้าง school/frontend/index.html แบบนั้นคือผิด'}
        </div>

        <h3 className="sub-title"><span dangerouslySetInnerHTML={{ __html: t("c5_srv_title") }} /></h3>
        <p style={{ marginTop: 8 }} dangerouslySetInnerHTML={{ __html: t("c5_srv_p1") }}></p>
        <p style={{ marginTop: 8, marginBottom: 16 }} dangerouslySetInnerHTML={{ __html: t("c5_srv_p2") }}></p>
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(2,1fr)' }}>
          <div className="compare-card" style={{ borderColor: 'rgba(239,68,68,0.35)' }}>
            <h4><XCircle style={{ width: 14, height: 14, display: 'inline', marginRight: 4, color: '#ef4444' }} />{lang === 'en' ? '/srv/school — NEVER use as root' : '/srv/school — ห้ามใช้เป็น root'}</h4>
            <p style={{ fontSize: '0.8rem' }}>{lang === 'en' ? 'Contains backend/, db/ — and backend/.env has your database password. Point nginx at this and you have published your credentials to the world.' : 'ประกอบด้วย backend/, db/ — และ backend/.env มี password ฐานข้อมูลของคุณ ชี้ nginx ไปที่นี้แล้วคุณเผยแพร่ credential สู่โลก'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'rgba(16,185,129,0.35)' }}>
            <h4><CheckCircle style={{ width: 14, height: 14, display: 'inline', marginRight: 4, color: '#10b981' }} />{lang === 'en' ? '/var/www/school — the document root' : '/var/www/school — document root'}</h4>
            <p style={{ fontSize: '0.8rem' }}>{lang === 'en' ? 'Only contains what was copied from /srv/school/frontend/. Just HTML, CSS, JS, config.js. Nothing secret. nginx serves exactly these files and nothing else.' : 'ประกอบด้วยเฉพาะสิ่งที่ copy มาจาก /srv/school/frontend/ แค่ HTML, CSS, JS, config.js ไม่มีอะไรลับ nginx serve ไฟล์เหล่านี้เท่านั้น'}</p>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: QUIZ ── */}
      <section className="lesson" id="quiz">
        <div className="section-kicker"><span className="num">06</span><span className="line"></span></div>
        <h2 className="section-title">{lang === 'en' ? 'Self-Test Quiz' : 'ทดสอบความเข้าใจ'}</h2>
        <div id="quizContainer5">
          <Quiz5 />
        </div>
      </section>

      {/* ── SECTION 7: CHEAT SHEET ── */}
      <section className="lesson" id="cheatsheet">
        <div className="section-kicker"><span className="num">07</span><span className="line"></span></div>
        <h2 className="section-title">{lang === 'en' ? 'Class 5 Cheat Sheet' : 'Cheat Sheet Class 5'}</h2>

        <h3 className="sub-title">{lang === 'en' ? 'Key Concepts' : 'แนวคิดหลัก'}</h3>
        <div className="tbl-wrap">
          <table>
            <tbody>
              <tr><th>{lang === 'en' ? 'Concept' : 'แนวคิด'}</th><th>{lang === 'en' ? 'One-line explanation' : 'อธิบายสั้นๆ'}</th></tr>
              <tr><td>{lang === 'en' ? 'Origin' : 'Origin'}</td><td>{lang === 'en' ? 'scheme + host + port — all three must match for "same-origin"' : 'scheme + host + port — ทั้งสามต้องตรงกันสำหรับ "same-origin"'}</td></tr>
              <tr><td>CORS</td><td>{lang === 'en' ? 'Browser rule — script can only read responses from same origin, unless server permits' : 'กฎของ browser — script อ่าน response ได้เฉพาะจาก origin เดียวกัน ยกเว้น server อนุญาต'}</td></tr>
              <tr><td><code>Access-Control-Allow-Origin</code></td><td>{lang === 'en' ? 'Response header the server adds to grant permission for a specific origin' : 'Response header ที่ server เพิ่มเพื่อให้อนุญาต origin เฉพาะ'}</td></tr>
              <tr><td>{lang === 'en' ? 'Reverse proxy' : 'Reverse proxy'}</td><td>{lang === 'en' ? 'nginx receives all requests on :80, routes them by URL path — eliminates cross-origin entirely' : 'nginx รับ request ทั้งหมดที่ :80 กำหนดเส้นทางตาม URL path — ขจัด cross-origin โดยสิ้นเชิง'}</td></tr>
              <tr><td><code>proxy_pass</code></td><td>{lang === 'en' ? 'Forwards request to another server internally. Trailing slash on proxy_pass strips the matched prefix.' : 'Forward request ไปยัง server อื่นภายใน Trailing slash บน proxy_pass ตัด prefix ที่ match ออก'}</td></tr>
              <tr><td>{lang === 'en' ? 'Longest prefix wins' : 'Longest prefix wins'}</td><td>{lang === 'en' ? 'nginx location matching — /school/api/ beats /school/ for a request to /school/api/students' : 'nginx location matching — /school/api/ ชนะ /school/ สำหรับ request ไปยัง /school/api/students'}</td></tr>
              <tr><td><code>proxy_set_header</code></td><td>{lang === 'en' ? 'Tells the backend the real client IP and hostname — without it, everything looks like 127.0.0.1' : 'บอก backend ว่า IP และ hostname ของ client จริงคืออะไร — ถ้าไม่มี ทุกอย่างดูเหมือน 127.0.0.1'}</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="sub-title">{lang === 'en' ? 'Lab Answer Summary (Parts 1–3)' : 'สรุปคำตอบ Lab (Part 1–3)'}</h3>
        <div className="tbl-wrap">
          <table>
            <tbody>
              <tr><th>{lang === 'en' ? 'Step' : 'ขั้น'}</th><th>{lang === 'en' ? 'Question' : 'คำถาม'}</th><th>{lang === 'en' ? 'Answer' : 'คำตอบ'}</th></tr>
              <tr><td>T3</td><td>{lang === 'en' ? 'What shows where register should be?' : 'แสดงอะไรแทนที่ register?'}</td><td style={{ color: '#10b981' }}>{lang === 'en' ? 'Could not load the register: Failed to fetch' : 'Could not load the register: Failed to fetch'}</td></tr>
              <tr><td>T4</td><td>{lang === 'en' ? 'What does browser console say?' : 'Console ของ browser บอกอะไร?'}</td><td style={{ color: '#10b981', fontFamily: 'Ubuntu Mono, monospace', fontSize: '0.75rem' }}>Access to fetch at '...3035...' from origin '...8035...' has been blocked by CORS policy: No 'Access-Control-Allow-Origin'...</td></tr>
              <tr><td>T5</td><td>{lang === 'en' ? 'curl and address bar — do they work?' : 'curl กับ address bar ทำงานไหม?'}</td><td style={{ color: '#10b981' }}>yes</td></tr>
              <tr><td>T6</td><td>{lang === 'en' ? 'Differs / same between two addresses?' : 'ต่าง / เหมือน ระหว่างสอง address?'}</td><td style={{ color: '#10b981' }}>{lang === 'en' ? 'differs: port   same: protocol, host' : 'differs: port   same: protocol, host'}</td></tr>
              <tr><td>T7</td><td>{lang === 'en' ? 'Which header was browser looking for?' : 'Browser มองหา header อะไร?'}</td><td style={{ color: '#10b981' }}>Access-Control-Allow-Origin</td></tr>
              <tr><td>T10</td><td>{lang === 'en' ? 'After reload, does register appear?' : 'หลัง reload register ปรากฏไหม?'}</td><td style={{ color: '#10b981' }}>yes</td></tr>
              <tr><td>T11</td><td>{lang === 'en' ? 'If page moved to diff port, what changes?' : 'ถ้าหน้าเว็บย้ายพอร์ต ต้องเปลี่ยนอะไร?'}</td><td style={{ color: '#10b981' }}>CORS_ORIGIN</td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="sub-title">{lang === 'en' ? 'The config.js URL — Two Stages' : 'URL ใน config.js — สองช่วง'}</h3>
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(2,1fr)' }}>
          <div className="compare-card" style={{ borderColor: 'rgba(239,68,68,0.35)' }}>
            <h4>{lang === 'en' ? 'Part 2 & 3 (before proxy)' : 'Part 2 & 3 (ก่อน proxy)'}</h4>
            <pre style={{ fontSize: '0.72rem', color: '#f87171', background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: 6, margin: '8px 0', overflowX: 'auto' }}>{`studentsUrl: "http://vm.sit.kmutt.ac.th:3035/api/students",`}</pre>
            <p style={{ fontSize: '0.78rem' }}>{lang === 'en' ? 'Full URL with port. Creates cross-origin request. Needs CORS_ORIGIN in .env.' : 'URL เต็มพร้อม port สร้าง cross-origin request ต้องมี CORS_ORIGIN ใน .env'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'rgba(16,185,129,0.35)' }}>
            <h4>{lang === 'en' ? 'Part 4+ (after proxy)' : 'Part 4+ (หลัง proxy)'}</h4>
            <pre style={{ fontSize: '0.72rem', color: '#a7f3d0', background: 'rgba(0,0,0,0.2)', padding: '8px', borderRadius: 6, margin: '8px 0', overflowX: 'auto' }}>{`studentsUrl: "/school/api/students",`}</pre>
            <p style={{ fontSize: '0.78rem' }}>{lang === 'en' ? 'Relative path. Browser uses page origin. No cross-origin. No CORS needed. No port to keep in sync.' : 'Relative path Browser ใช้ page origin ไม่มี cross-origin ไม่ต้อง CORS ไม่มีพอร์ตที่ต้องซิงค์'}</p>
          </div>
        </div>
      </section>
    </main>
  );
}
