import React, { useId, useState } from 'react';
import { Lock, ArrowRight } from 'lucide-react';

// Shared graphics for the INT144 class pages. Every graphic takes `en` (true = English labels).
// Colors come from the site tokens. Controls are real buttons / range inputs.

const tx = (en, a, b) => (en ? a : b);

/* ---------- Class 1 ---------- */

const ROWS = [['A', 'B'], ['C'], ['D'], ['E', 'F']];

function Blocks({ rows, upTo, ghost }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '4px', minHeight: '150px', justifyContent: 'flex-start' }}>
      {rows.slice(0, upTo + 1).map((feats, r) => (
        <div key={r} style={{ display: 'flex', gap: '4px' }}>
          {feats.map(f => (
            <span key={f} className="vis-block" style={{
              flex: 1, textAlign: 'center', fontWeight: 700, borderRadius: '6px', padding: '8px 0',
              background: ghost ? 'var(--paper-alt)' : r === upTo ? 'var(--orange-dark)' : 'var(--orange-soft)',
              color: ghost ? 'var(--ink-soft)' : r === upTo ? 'var(--card)' : 'var(--orange-dark)',
              border: `1px ${ghost ? 'dashed' : 'solid'} var(--orange-dark)`,
            }}>{f}</span>
          ))}
        </div>
      ))}
    </div>
  );
}

// Agile adds a usable layer every iteration. Waterfall has nothing to use until the last step.
export function IncrementTower({ en }) {
  const [step, setStep] = useState(0);
  const last = step === ROWS.length - 1;
  const count = ROWS.slice(0, step + 1).flat().length;
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, 'Choose an iteration', 'เลือก iteration')}>
        {ROWS.map((_, i) => (
          <button key={i} type="button" className="hero-chip vis-btn" aria-pressed={step === i} onClick={() => setStep(i)}>
            Iteration {i + 1}
          </button>
        ))}
      </div>
      <div className="vis-two">
        <div className="vis-col" style={{ borderColor: 'var(--orange-dark)' }}>
          <h4>Agile (incremental)</h4>
          <Blocks rows={ROWS} upTo={step} />
          <p className="vis-cap" aria-live="polite">
            {tx(en, `${count} of 6 features work. The customer can already use it.`, `ใช้งานได้ ${count} จาก 6 ฟีเจอร์ ลูกค้านำไปใช้ได้แล้ว`)}
          </p>
        </div>
        <div className="vis-col">
          <h4>Waterfall</h4>
          <Blocks rows={ROWS} upTo={ROWS.length - 1} ghost={!last} />
          <p className="vis-cap">
            {last
              ? tx(en, 'Everything is released once, at the end.', 'ปล่อยทุกอย่างครั้งเดียวตอนจบ')
              : tx(en, 'Requirements, analysis and design for all features first. Nothing to use yet.', 'ทำ requirements วิเคราะห์ และออกแบบทุกฟีเจอร์ก่อน ยังไม่มีอะไรให้ใช้')}
          </p>
        </div>
      </div>
      <p className="vis-cap">{tx(en, 'Dark block = new in this iteration. Light block = carried over from before.', 'บล็อกเข้ม = ของใหม่ในรอบนี้ จาง = ของที่ทำไว้แล้ว')}</p>
    </div>
  );
}

function ScaleBar({ label, value, locked, over, dropped, max = 150 }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '6rem 1fr', gap: '8px', alignItems: 'center', margin: '8px 0', fontSize: '.85rem' }}>
      <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>{locked && <Lock size={13} aria-label="locked" />}{label}</span>
      <div style={{ position: 'relative', height: '18px', background: 'var(--paper-alt)', borderRadius: '9px', border: '1px solid var(--line)' }}>
        <div className="vis-block" style={{ width: `${(value / max) * 100}%`, height: '100%', borderRadius: '9px', background: over ? 'var(--fail)' : 'var(--orange-dark)' }} />
        {dropped > 0 && (
          <div className="vis-block" style={{ position: 'absolute', top: 0, left: `${(value / max) * 100}%`, width: `${(dropped / max) * 100}%`, height: '100%', border: '1px dashed var(--ink-soft)', borderRadius: '9px' }} />
        )}
        <div style={{ position: 'absolute', left: `${(100 / max) * 100}%`, top: '-3px', bottom: '-3px', borderLeft: '2px dashed var(--ink-soft)' }} />
      </div>
    </div>
  );
}

// Same surprise (work turns out bigger) under the two ways of fixing things.
export function FixedVsVariable({ en }) {
  const [extra, setExtra] = useState(30);
  return (
    <div className="vis">
      <label style={{ display: 'block', fontWeight: 600 }}>
        {tx(en, 'The work turns out bigger than planned: ', 'งานใหญ่กว่าที่วางไว้: ')}+{extra}%
        <input className="vis-range" type="range" min="0" max="50" step="5" value={extra}
               aria-label={tx(en, 'Extra work in percent', 'งานที่เพิ่มขึ้นเป็นเปอร์เซ็นต์')}
               onChange={e => setExtra(Number(e.target.value))} />
      </label>
      <div className="vis-two">
        <div className="vis-col">
          <h4>Traditional</h4>
          <ScaleBar label="Features" value={100} locked />
          <ScaleBar label="Time" value={100 + extra} over={extra > 0} />
          <ScaleBar label="Cost" value={100 + extra} over={extra > 0} />
          <p className="vis-cap">{tx(en, 'Features are fixed, so time and cost overrun.', 'ฟีเจอร์ตายตัว เวลาและต้นทุนจึงเกิน')}</p>
        </div>
        <div className="vis-col" style={{ borderColor: 'var(--orange-dark)' }}>
          <h4>DSDM</h4>
          <ScaleBar label="Features" value={100 - extra} dropped={extra} />
          <ScaleBar label="Time" value={100} locked />
          <ScaleBar label="Cost" value={100} locked />
          <p className="vis-cap">{tx(en, 'Time and cost are fixed, so the lowest-priority features are dropped (dashed).', 'เวลาและต้นทุนตายตัว จึงตัดฟีเจอร์ที่สำคัญน้อยสุดออก (เส้นประ)')}</p>
        </div>
      </div>
      <p className="vis-cap">{tx(en, 'Dashed line = the plan.', 'เส้นประตั้ง = แผนเดิม')}</p>
    </div>
  );
}

function Dot({ cx, cy, r = 9, fill = 'var(--orange-dark)' }) {
  return <circle cx={cx} cy={cy} r={r} fill={fill} stroke="var(--orange-dark)" strokeWidth="1.5" />;
}

// Relay: one group at a time with a handoff. Rugby: everyone moves as one unit.
export function RelayVsRugby({ en }) {
  const arrowId = useId();
  const relayX = [40, 110, 180, 250];
  const rugby = [[185, 50], [205, 70], [185, 90], [225, 50], [245, 70], [225, 90]];
  return (
    <div className="vis">
      <div className="vis-two">
        <div className="vis-col">
          <h4>Relay race</h4>
          <svg viewBox="0 0 300 130" role="img" aria-label={tx(en, 'Four runners passing a baton one after another', 'นักวิ่งสี่คนส่งไม้ต่อกันทีละคน')} style={{ width: '100%', height: 'auto' }}>
            <defs>
              <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 z" fill="var(--orange-dark)" />
              </marker>
            </defs>
            {relayX.map((x, i) => (
              <g key={x}>
                <Dot cx={x} cy={70} fill={i === 0 ? 'var(--orange-dark)' : 'var(--orange-soft)'} />
                <text x={x} y={100} textAnchor="middle" fontSize="11">{tx(en, i === 0 ? 'runs' : 'waits', i === 0 ? 'วิ่ง' : 'รอ')}</text>
                {i < 3 && <line x1={x + 13} y1={70} x2={relayX[i + 1] - 13} y2={70} stroke="var(--orange-dark)" strokeWidth="2" markerEnd={`url(#${arrowId})`} />}
              </g>
            ))}
            <text x="150" y="30" textAnchor="middle" fontSize="12">{tx(en, 'handoff, handoff, handoff', 'ส่งต่อ ส่งต่อ ส่งต่อ')}</text>
          </svg>
          <p className="vis-cap">{tx(en, 'One group finishes and hands over. Everyone else waits, and fixes go backward.', 'กลุ่มหนึ่งทำเสร็จแล้วส่งต่อ คนอื่นรอ และการแก้ต้องย้อนกลับ')}</p>
        </div>
        <div className="vis-col" style={{ borderColor: 'var(--orange-dark)' }}>
          <h4>Rugby (Scrum)</h4>
          <svg viewBox="0 0 300 130" role="img" aria-label={tx(en, 'A tight group of players pushing forward together', 'ผู้เล่นกลุ่มแน่นดันไปข้างหน้าด้วยกัน')} style={{ width: '100%', height: 'auto' }}>
            {rugby.map(([x, y], i) => <Dot key={i} cx={x - 100} cy={y + 10} r={11} />)}
            <line x1="130" y1="70" x2="270" y2="70" stroke="var(--orange-dark)" strokeWidth="3" markerEnd={`url(#${arrowId})`} />
            <text x="150" y="28" textAnchor="middle" fontSize="12">{tx(en, 'one unit', 'หน่วยเดียว')}</text>
          </svg>
          <p className="vis-cap">{tx(en, 'The team is one unit. It pushes forward together and backs up together.', 'ทีมเป็นหน่วยเดียว ดันไปและถอยด้วยกัน')}</p>
        </div>
      </div>
    </div>
  );
}

// Circular loop. nodes: [{ name, desc }]. Click or press a node to read it.
export function LoopDiagram({ nodes, center, en }) {
  const id = useId();
  const [sel, setSel] = useState(0);
  const n = nodes.length;
  const cx = 180, cy = 130, rx = 120, ry = 85, w = 120, h = 36;
  const pos = nodes.map((_, i) => {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / n;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
  });
  // Move a point from a's centre to the edge of its box (plus a gap) toward b, so arrows never hide under the boxes.
  const shorten = (a, b, gap = 8) => {
    const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy);
    const ux = Math.abs(dx / d) || 1e-6, uy = Math.abs(dy / d) || 1e-6;
    const k = Math.min(w / 2 / ux, h / 2 / uy) + gap;
    return [a[0] + (dx / d) * k, a[1] + (dy / d) * k];
  };
  return (
    <div className="vis">
      <svg viewBox="0 0 360 260" role="group" aria-label={tx(en, 'A loop of steps. Select a step to read it.', 'วงจรของขั้นตอน เลือกขั้นเพื่ออ่าน')} style={{ width: '100%', maxWidth: '400px', height: 'auto', display: 'block', margin: '0 auto' }}>
        <defs>
          <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--orange-dark)" />
          </marker>
        </defs>
        {pos.map((p, i) => {
          const q = pos[(i + 1) % n];
          const a = shorten(p, q), b = shorten(q, p);
          return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke="var(--orange-dark)" strokeWidth="2" markerEnd={`url(#${id})`} />;
        })}
        {center && <text x={cx} y={cy + 4} textAnchor="middle" fontSize="12" style={{ fontWeight: 600 }}>{center}</text>}
        {pos.map(([x, y], i) => {
          const on = sel === i;
          return (
            <g key={nodes[i].name} role="button" tabIndex={0} aria-pressed={on} aria-label={nodes[i].name}
               onClick={() => setSel(i)}
               onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(i); } }}
              >
              <rect className="vis-block" x={x - w / 2} y={y - h / 2} width={w} height={h} rx="10"
                    fill={on ? 'var(--orange-dark)' : 'var(--card)'} stroke="var(--orange-dark)" strokeWidth="1.5" />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="12" style={{ fontWeight: 700, fill: on ? 'var(--card)' : 'var(--ink)' }}>{i + 1}. {nodes[i].name}</text>
            </g>
          );
        })}
      </svg>
      {nodes[sel].desc && <p className="vis-cap" aria-live="polite" style={{ textAlign: 'center' }}>{nodes[sel].desc}</p>}
    </div>
  );
}

// Effort per workflow across the four phases: one small column chart per row, peak highlighted.
export function EffortChart({ data, phases, en }) {
  return (
    <div className="vis" style={{ overflowX: 'auto' }}>
      <div style={{ minWidth: '460px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '8rem repeat(4, 1fr)', gap: '8px', fontSize: '.75rem', color: 'var(--ink-soft)', textAlign: 'center' }}>
          <span />
          {phases.map(p => <span key={p}>{p}</span>)}
        </div>
        {data.map(([name, ...lv]) => {
          const peak = Math.max(...lv);
          return (
            <div key={name} style={{ display: 'grid', gridTemplateColumns: '8rem repeat(4, 1fr)', gap: '8px', alignItems: 'end', marginTop: '8px' }}>
              <strong style={{ fontSize: '.85rem' }}>{name}</strong>
              {lv.map((v, i) => (
                <div key={i} role="img" aria-label={`${name}, ${phases[i]}: ${v} of 4`} style={{ height: '48px', display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
                  <div className="vis-block" style={{ width: '60%', height: `${v * 25}%`, borderRadius: '4px 4px 0 0', background: v === peak ? 'var(--orange-dark)' : 'var(--orange-soft)', border: '1px solid var(--orange-dark)' }} />
                </div>
              ))}
            </div>
          );
        })}
      </div>
      <p className="vis-cap">{tx(en, 'Every workflow runs in every phase. Dark bar = the phase where that workflow peaks. Rough levels from the slide.', 'ทุก workflow ทำงานในทุก phase แท่งเข้ม = phase ที่ workflow นั้นสูงสุด ระดับคร่าวๆ จากสไลด์')}</p>
    </div>
  );
}


/* ---------- Class 2 ---------- */

// Pre-game, the Sprints, Post-game on one line. Pick a phase to read what happens.
export function GameTimeline({ en }) {
  const [sel, setSel] = useState(1);
  const phases = [
    { name: 'PRE-GAME', sub: 'Planning & Architecture', how: tx(en, 'Defined process: team, backlog, releases, cost, risk, architecture, infrastructure (Sprint 0).', 'defined process: ทีม backlog release ต้นทุน ความเสี่ยง สถาปัตยกรรม infrastructure (Sprint 0)') },
    { name: 'GAME', sub: 'Sprints, repeated', how: tx(en, 'Empirical process: each Sprint builds an increment, with feedback after every round.', 'empirical process: แต่ละ Sprint สร้าง increment และรับฟีดแบ็กทุกรอบ') },
    { name: 'POST-GAME', sub: 'Closure', how: tx(en, 'Defined process: integration, system test, documentation, training and marketing material.', 'defined process: integration, system test, เอกสาร, การฝึกอบรม และ marketing material') },
  ];
  return (
    <div className="vis">
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '6px', alignItems: 'stretch' }}>
        {phases.map((ph, i) => (
          <button key={ph.name} type="button" className="hero-chip vis-btn" aria-pressed={sel === i}
                  style={{ flexDirection: 'column', alignItems: 'center', textAlign: 'center' }} onClick={() => setSel(i)}>
            <strong>{ph.name}</strong>
            <span style={{ fontSize: '.75rem' }}>{ph.sub}</span>
            {i === 1 && (
              <span style={{ display: 'flex', gap: '4px', marginTop: '4px' }} aria-hidden="true">
                {[1, 2, 3].map(n => <span key={n} style={{ border: '1px solid currentColor', borderRadius: '5px', padding: '0 6px', fontSize: '.7rem' }}>S{n}</span>)}
                <span>...</span>
              </span>
            )}
          </button>
        ))}
      </div>
      <p className="vis-cap" aria-live="polite">{phases[sel].how}</p>
    </div>
  );
}

const TIMEBOX = { // hours by Sprint length in weeks: [planning I+II, refinement, review, retrospective]
  1: [2, 4, 1, 1], 2: [4, 8, 2, 2], 3: [6, 12, 3, 3], 4: [8, 16, 4, 4],
};

// A calendar for the chosen Sprint length: Planning on day 1, Daily every day, Review and Retro on the last day.
export function SprintCalendar({ en }) {
  const [weeks, setWeeks] = useState(2);
  const days = weeks * 5;
  const [pl, rf, rv, rt] = TIMEBOX[weeks];
  const dn = en ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] : ['จ', 'อ', 'พ', 'พฤ', 'ศ'];
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, 'Sprint length', 'ความยาว Sprint')}>
        {[1, 2, 3, 4].map(w => (
          <button key={w} type="button" className="hero-chip vis-btn" aria-pressed={weeks === w} onClick={() => setWeeks(w)}>
            {w} {tx(en, w === 1 ? 'week' : 'weeks', 'สัปดาห์')}
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px', maxWidth: '520px' }}>
        {dn.map(d => <div key={d} style={{ textAlign: 'center', fontSize: '.75rem', color: 'var(--ink-soft)' }}>{d}</div>)}
        {Array.from({ length: days }, (_, i) => {
          const first = i === 0, last = i === days - 1;
          return (
            <div key={i} className="vis-block" style={{
              minHeight: '56px', padding: '4px', borderRadius: '8px', fontSize: '.7rem', textAlign: 'center',
              background: first || last ? 'var(--orange-soft)' : 'var(--paper-alt)',
              border: `1px solid ${first || last ? 'var(--orange-dark)' : 'var(--line)'}`,
            }}>
              <div style={{ color: 'var(--ink-soft)' }}>{i + 1}</div>
              {first && <div style={{ fontWeight: 700, color: 'var(--orange-dark)' }}>Planning</div>}
              {last && <div style={{ fontWeight: 700, color: 'var(--orange-dark)' }}>Review + Retro</div>}
              <div style={{ color: 'var(--ink-soft)' }}>Daily</div>
            </div>
          );
        })}
      </div>
      <p className="vis-cap" aria-live="polite">
        {tx(en,
          `Timeboxes for a ${weeks}-week Sprint: Planning ${pl}h, Refinement ${rf}h, Review ${rv}h, Retrospective ${rt}h, Daily Scrum 15 min.`,
          `timebox ของ Sprint ${weeks} สัปดาห์: Planning ${pl} ชม. Refinement ${rf} ชม. Review ${rv} ชม. Retrospective ${rt} ชม. Daily Scrum 15 นาที`)}
      </p>
    </div>
  );
}

// Nested planning levels. Pick a level to light it up and read it.
export function MultilevelPlan({ levels, en }) {
  const [sel, setSel] = useState(2);
  const nest = levels.reduceRight((inner, [name], i) => (
    <div className="vis-block" style={{
      border: `${sel === i ? 3 : 1}px ${i < 2 ? 'dashed' : 'solid'} var(--orange-dark)`, borderRadius: '10px', padding: '8px',
      background: sel === i ? 'var(--orange-light)' : i % 2 ? 'var(--card)' : 'var(--paper-alt)',
    }}>
      <strong style={{ color: 'var(--orange-dark)', fontSize: '.85rem' }}>{name}</strong>
      {inner && <div style={{ marginTop: '8px' }}>{inner}</div>}
    </div>
  ), null);
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, 'Zoom into a planning level', 'ซูมเข้าระดับการวางแผน')}>
        {levels.map(([name], i) => (
          <button key={name} type="button" className="hero-chip vis-btn" aria-pressed={sel === i} onClick={() => setSel(i)}>{name}</button>
        ))}
      </div>
      {nest}
      <p className="vis-cap" aria-live="polite"><strong>{levels[sel][0]}:</strong> {en ? levels[sel][2] : levels[sel][1]}</p>
    </div>
  );
}

const BACKLOG_ROWS = [['A', 'B'], ['C'], ['D'], ['E', 'F']];

// Product Backlog (top = next). Each Sprint pulls the top items into the product.
export function BacklogPull({ en }) {
  const [n, setN] = useState(1);
  const chip = (f, on) => (
    <span key={f} className="vis-block" style={{
      flex: 1, textAlign: 'center', fontWeight: 700, borderRadius: '6px', padding: '8px 0',
      background: on ? 'var(--orange-dark)' : 'var(--card)', color: on ? 'var(--card)' : 'var(--ink)', border: '1px solid var(--orange-dark)',
    }}>{f}</span>
  );
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, 'Sprints finished', 'จำนวน Sprint ที่จบ')}>
        {[0, 1, 2, 3, 4].map(i => (
          <button key={i} type="button" className="hero-chip vis-btn" aria-pressed={n === i} onClick={() => setN(i)}>
            {i === 0 ? tx(en, 'Start', 'เริ่ม') : `Sprint ${i}`}
          </button>
        ))}
      </div>
      <div className="vis-two">
        <div className="vis-col">
          <h4>Product Backlog</h4>
          <p className="vis-cap" style={{ margin: '0 0 6px' }}>{tx(en, 'Top = next to pick', 'บนสุด = หยิบต่อไป')}</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', minHeight: '150px' }}>
            {BACKLOG_ROWS.slice(n).map((feats, r) => (
              <div key={r} style={{ display: 'flex', gap: '4px' }}>{feats.map(f => chip(f, r === 0))}</div>
            ))}
            {n === BACKLOG_ROWS.length && <span className="vis-cap">{tx(en, 'Empty for now', 'หมดแล้วตอนนี้')}</span>}
          </div>
        </div>
        <div className="vis-col" style={{ borderColor: 'var(--orange-dark)' }}>
          <h4>{tx(en, 'Product so far', 'ผลิตภัณฑ์ตอนนี้')}</h4>
          <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '4px', minHeight: '150px' }}>
            {BACKLOG_ROWS.slice(0, n).map((feats, r) => (
              <div key={r} style={{ display: 'flex', gap: '4px' }}>{feats.map(f => chip(f, r === n - 1))}</div>
            ))}
            {n === 0 && <span className="vis-cap">{tx(en, 'Nothing built yet', 'ยังไม่ได้สร้าง')}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

// Features split into hour-estimated tasks; bar width = share of the total hours.
export function FeatureTasks({ rows, en }) {
  const parsed = rows.map(([sp, tasks, h]) => ({
    sp, h: Number(h),
    items: tasks.split('), ').map(t => { const m = t.replace(/\)$/, '').split(' ('); return [m[0], Number(m[1])]; }),
  }));
  const total = parsed.reduce((a, r) => a + r.h, 0);
  return (
    <div className="vis">
      {parsed.map((f, i) => (
        <div key={i} className="vis-col" style={{ marginBottom: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
            <strong>{tx(en, `Feature ${i + 1}`, `ฟีเจอร์ ${i + 1}`)} ({f.sp} points)</strong>
            <span>{f.h} h</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px', margin: '6px 0' }}>
            {f.items.map(([t, h]) => (
              <span key={t} style={{ border: '1px solid var(--orange-dark)', background: 'var(--card)', borderRadius: '6px', padding: '2px 8px', fontSize: '.78rem' }}>{t} <strong>{h}h</strong></span>
            ))}
          </div>
          <div role="img" aria-label={`${f.h} of ${total} hours`} style={{ height: '8px', background: 'var(--card)', borderRadius: '4px', border: '1px solid var(--line)' }}>
            <div className="vis-block" style={{ width: `${(f.h / total) * 100}%`, height: '100%', background: 'var(--orange-dark)', borderRadius: '4px' }} />
          </div>
        </div>
      ))}
      <p className="vis-cap"><strong>{tx(en, 'Total', 'รวม')}: {total} h</strong> {tx(en, '(21 story points). Compare with the team\'s hours to see what fits.', '(21 story points) เทียบกับชั่วโมงของทีมเพื่อดูว่าหยิบอะไรได้')}</p>
    </div>
  );
}


/* ---------- Class 3 ---------- */

// "As a / I want / so that" with a switch that removes the reason.
export function UserStoryCard({ en }) {
  const [reason, setReason] = useState(true);
  const part = (label, text, hot, off) => (
    <div className="vis-block" style={{
      flex: '1 1 150px', borderRadius: '10px', padding: '10px',
      border: `1px ${off ? 'dashed' : 'solid'} var(--orange-dark)`, background: hot ? 'var(--orange-soft)' : 'var(--card)',
    }}>
      <div style={{ fontSize: '.72rem', color: 'var(--orange-dark)', fontWeight: 700 }}>{label}</div>
      <div style={{ fontWeight: 600 }}>{off ? '...' : text}</div>
    </div>
  );
  return (
    <div className="vis">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
        {part('As a', 'bank customer', false)}
        {part('I want to', 'withdraw money from an ATM', false)}
        {part('So that', "I am not constrained by opening hours or lines at the teller's", true, !reason)}
      </div>
      <div className="vis-controls" style={{ marginTop: '10px', marginBottom: 0 }}>
        <button type="button" className="hero-chip vis-btn" onClick={() => setReason(r => !r)}>
          {reason ? tx(en, 'Remove the reason', 'เอาเหตุผลออก') : tx(en, 'Add the reason back', 'ใส่เหตุผลกลับ')}
        </button>
      </div>
      <p className="vis-cap" aria-live="polite">
        {reason
          ? tx(en, 'The reason tells us the real need: no bank hours, no queue. So the ATM must be fast and almost always available.', 'เหตุผลบอก need จริง: ไม่ติดเวลาธนาคาร ไม่ต้องต่อคิว ATM จึงต้องเร็วและใช้ได้เกือบตลอดเวลา')
          : tx(en, 'Without the reason we only know the action. We cannot judge speed, hours or what to rank first.', 'ถ้าไม่มีเหตุผล เรารู้แค่ action ตัดสินเรื่องความเร็ว เวลา หรือลำดับไม่ได้')}
      </p>
    </div>
  );
}

// Epic to story to task. Each press splits the work into smaller pieces.
export function ZoomLevels({ en }) {
  const [lvl, setLvl] = useState(0);
  const stages = [
    { name: 'Epic', time: tx(en, 'months, bigger than a release', 'หลายเดือน ใหญ่กว่า release'), n: 1 },
    { name: tx(en, 'Large stories', 'Story ใหญ่'), time: tx(en, 'weeks, bigger than a Sprint', 'หลายสัปดาห์ ใหญ่กว่า Sprint'), n: 3 },
    { name: tx(en, 'Small stories', 'Story เล็ก'), time: tx(en, 'days, sprint ready', 'หลายวัน พร้อมเข้า Sprint'), n: 8 },
    { name: 'Tasks', time: tx(en, 'hours, made in Sprint Planning', 'หลายชั่วโมง แตกตอน Sprint Planning'), n: 16 },
  ];
  const st = stages[lvl];
  return (
    <div className="vis">
      <div className="vis-controls">
        <button type="button" className="hero-chip vis-btn" disabled={lvl === 0} onClick={() => setLvl(l => l - 1)}>{tx(en, 'Merge back', 'รวมกลับ')}</button>
        <button type="button" className="hero-chip vis-btn" disabled={lvl === 3} onClick={() => setLvl(l => l + 1)}>{tx(en, 'Split', 'แตก')}</button>
        <strong>{st.name}</strong>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }} role="img" aria-label={`${st.n} ${st.name}`}>
        {Array.from({ length: st.n }, (_, i) => (
          <div key={i} className="vis-block" style={{
            flex: `1 1 ${Math.max(100 / st.n - 2, 4)}%`, minHeight: `${lvl === 0 ? 64 : lvl === 1 ? 52 : lvl === 2 ? 40 : 30}px`,
            borderRadius: '6px', background: lvl === 2 ? 'var(--orange-dark)' : 'var(--orange-soft)', border: '1px solid var(--orange-dark)',
          }} />
        ))}
      </div>
      <p className="vis-cap" aria-live="polite">{st.n} x {st.name}: {st.time}. {lvl === 2 && tx(en, 'This fits a Sprint, so the Review has something to show.', 'พอดี Sprint จึงมีของให้ดูใน Review')}</p>
    </div>
  );
}

const DEPTH = [
  { r: 1, items: ['2', '3', '2', '5'] },
  { r: 2, items: ['13', '13', '20', '20'] },
  { r: 3, items: ['40', 'L', 'XL'] },
];
const depthH = v => ({ L: 70, XL: 92 }[v] || 12 + Number(v) * 1.6);

// A backlog stack: small and detailed on top, big and vague below. Refine release 2 to split its big items.
export function BacklogDepth({ en }) {
  const [refined, setRefined] = useState(false);
  return (
    <div className="vis">
      <div className="vis-controls">
        <button type="button" className="hero-chip vis-btn" onClick={() => setRefined(r => !r)}>
          {refined ? tx(en, 'Undo refine', 'ยกเลิก refine') : tx(en, 'Refine release 2', 'Refine release 2')}
        </button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '5.5rem 1fr', gap: '8px' }}>
        {DEPTH.map(({ r, items }) => {
          const list = r === 2 && refined ? ['5', '5', '3', '5', '3', '5', '3', '5', '3'] : items;
          return (
            <React.Fragment key={r}>
              <div style={{ borderRight: '3px solid var(--orange-dark)', paddingRight: '8px', fontWeight: 700, color: 'var(--orange-dark)', fontSize: '.85rem' }}>
                Release {r}
                <div style={{ fontWeight: 400, color: 'var(--ink-soft)', fontSize: '.72rem' }}>{r === 1 ? tx(en, 'detailed, ready', 'ละเอียด พร้อม') : r === 2 ? tx(en, 'still big', 'ยังใหญ่') : tx(en, 'vague', 'ยังคลุมเครือ')}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginBottom: '8px' }}>
                {list.map((v, i) => (
                  <div key={i} className="vis-block" style={{
                    height: `${depthH(v)}px`, borderRadius: '6px', display: 'flex', alignItems: 'center', padding: '0 10px', fontSize: '.8rem', fontWeight: 700,
                    background: r === 1 ? 'var(--orange-dark)' : r === 2 ? 'var(--orange-soft)' : 'var(--paper-alt)',
                    color: r === 1 ? 'var(--card)' : 'var(--ink)', border: `1px ${r === 3 ? 'dashed' : 'solid'} var(--orange-dark)`,
                  }}>{v}</div>
                ))}
              </div>
            </React.Fragment>
          );
        })}
      </div>
      <p className="vis-cap">{tx(en, 'Block height = size (story points, or T-shirt sizes). Big items lower down are just unsplit. Splitting release 2 early slides you back toward waterfall. Rough drawing from the slide.', 'ความสูง = ขนาด (story point หรือขนาดเสื้อ) ของใหญ่ที่อยู่ล่างแค่ยังไม่ถูกแตก แตก release 2 ล่วงหน้าคือเลี้ยวกลับไป waterfall ภาพคร่าวๆ จากสไลด์')}</p>
    </div>
  );
}

// How much of the timebox is Must, and what is left for delays and a new MRF.
export function TimeboxFill({ en }) {
  const [must, setMust] = useState(65);
  const note = must < 60
    ? tx(en, 'Below the guide. You may be taking too little out of fear, so the value stays small.', 'ต่ำกว่าแนวทาง อาจหยิบน้อยเพราะกลัว value จึงน้อย')
    : must <= 70
      ? tx(en, 'Inside the 60 to 70% guide. The rest absorbs delays and an emergent MRF.', 'อยู่ในแนวทาง 60 ถึง 70% ส่วนที่เหลือรับความล่าช้าและ MRF ที่เกิดใหม่')
      : tx(en, 'Above the guide. One delay or a new MRF and the Musts will not finish.', 'เกินแนวทาง ล่าช้าหรือมี MRF ใหม่ครั้งเดียว Must ก็ทำไม่ครบ');
  return (
    <div className="vis">
      <label style={{ display: 'block', fontWeight: 600 }}>
        {tx(en, 'Must have share of the timebox: ', 'สัดส่วน Must have ของ timebox: ')}{must}%
        <input className="vis-range" type="range" min="20" max="100" step="5" value={must}
               aria-label={tx(en, 'Must have share in percent', 'สัดส่วน Must have เป็นเปอร์เซ็นต์')}
               onChange={e => setMust(Number(e.target.value))} />
      </label>
      <div style={{ display: 'flex', height: '36px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--orange-dark)' }} role="img" aria-label={`Must ${must}%, buffer ${100 - must}%`}>
        <div className="vis-block" style={{ width: `${must}%`, background: must > 70 ? 'var(--fail)' : 'var(--orange-dark)', color: 'var(--card)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '.8rem' }}>MRFs {must}%</div>
        <div className="vis-block" style={{ width: `${100 - must}%`, background: 'var(--orange-soft)', color: 'var(--orange-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: '.8rem' }}>{must < 100 ? `Buffer ${100 - must}%` : ''}</div>
      </div>
      <p className="vis-cap" aria-live="polite">{note}</p>
    </div>
  );
}

// Velocity range 108 to 132 points; drag the Must line and read the verdict.
export function VelocityLine({ scenarios, en }) {
  const [pts, setPts] = useState(100);
  const lo = 108, hi = 132, min = 96, max = 144;
  const idx = pts < lo ? 0 : pts <= hi ? 1 : 2;
  const pct = v => ((v - min) / (max - min)) * 100;
  const [id, title, e, th, tone] = scenarios[idx];
  return (
    <div className="vis">
      <label style={{ display: 'block', fontWeight: 600 }}>
        {tx(en, 'Must line at ', 'เส้น Must อยู่ที่ ')}{pts} story points
        <input className="vis-range" type="range" min={min} max={max} step="1" value={pts}
               aria-label={tx(en, 'Where the Must line falls, in story points', 'ตำแหน่งเส้น Must เป็น story point')}
               onChange={e2 => setPts(Number(e2.target.value))} />
      </label>
      <div style={{ position: 'relative', height: '44px', margin: '6px 0 22px' }} role="img" aria-label={`Sure to finish below ${lo}, uncertain ${lo} to ${hi}, impossible above ${hi}`}>
        <div style={{ position: 'absolute', top: '10px', height: '24px', left: 0, width: `${pct(lo)}%`, background: 'var(--success)', opacity: 0.35, borderRadius: '6px 0 0 6px' }} />
        <div style={{ position: 'absolute', top: '10px', height: '24px', left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%`, background: 'var(--orange-dark)', opacity: 0.45 }} />
        <div style={{ position: 'absolute', top: '10px', height: '24px', left: `${pct(hi)}%`, right: 0, background: 'var(--fail)', opacity: 0.35, borderRadius: '0 6px 6px 0' }} />
        <div className="vis-block" style={{ position: 'absolute', top: 0, bottom: 0, left: `${pct(pts)}%`, borderLeft: '3px solid var(--ink)' }} />
        <span style={{ position: 'absolute', top: '36px', left: `${pct(lo)}%`, transform: 'translateX(-50%)', fontSize: '.72rem' }}>{lo}</span>
        <span style={{ position: 'absolute', top: '36px', left: `${pct(hi)}%`, transform: 'translateX(-50%)', fontSize: '.72rem' }}>{hi}</span>
      </div>
      <div className="vis-col" style={{ borderTop: `4px solid ${tone}` }} aria-live="polite">
        <strong>{id} {title}</strong>
        <p className="vis-cap" style={{ marginTop: '4px' }}>{en ? e : th}</p>
      </div>
      <p className="vis-cap">{tx(en, 'Left zone = sure to finish. Middle zone = might finish. Right zone = cannot finish. Velocity is the points the team finished per Sprint in the past.', 'โซนซ้าย = แน่ใจว่าเสร็จ โซนกลาง = อาจเสร็จ โซนขวา = ไม่เสร็จ velocity คือ point ที่ทีมทำได้ต่อ Sprint ในอดีต')}</p>
    </div>
  );
}

// What ships if time runs out: Could goes first, then Should, Must last.
export function MoscowCut({ en }) {
  const [left, setLeft] = useState(100);
  const parts = [['Must', 60, 'var(--orange-dark)'], ['Should', 20, 'var(--orange-dark)'], ['Could', 20, 'var(--orange-light)']];
  let from = 0;
  return (
    <div className="vis">
      <label style={{ display: 'block', fontWeight: 600 }}>
        {tx(en, 'Time left in the timebox: ', 'เวลาที่เหลือใน timebox: ')}{left}%
        <input className="vis-range" type="range" min="0" max="100" step="5" value={left}
               aria-label={tx(en, 'Time left in percent', 'เวลาที่เหลือเป็นเปอร์เซ็นต์')}
               onChange={e => setLeft(Number(e.target.value))} />
      </label>
      <div style={{ display: 'flex', height: '32px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--orange-dark)' }}>
        {parts.map(([k, w, bg]) => {
          const a = from; from += w;
          const shipped = left >= a + w ? 1 : left <= a ? 0 : (left - a) / w;
          return (
            <div key={k} style={{ width: `${w}%`, position: 'relative', background: 'var(--card)' }}>
              <div className="vis-block" style={{ position: 'absolute', inset: 0, width: `${shipped * 100}%`, background: bg }} />
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', fontSize: '.8rem', fontWeight: 700, marginTop: '4px' }}>
        {parts.map(([k, w]) => <span key={k} style={{ width: `${w}%`, textAlign: 'center' }}>{k}</span>)}
      </div>
      <p className="vis-cap">{tx(en, 'Work is done in priority order. Won\'t have is outside the timebox. Rough split from the slide (Must at most 60%, Could about 20%).', 'ทำตามลำดับความสำคัญ Won\'t have อยู่นอก timebox สัดส่วนคร่าวๆ จากสไลด์ (Must ไม่เกิน 60% Could ประมาณ 20%)')}</p>
    </div>
  );
}

// Horizontal layers cannot be demoed. Vertical slices can.
export function CakeSlice({ en }) {
  const layers = ['Front end', 'Back end', 'Database'];
  return (
    <div className="vis">
      <div className="vis-two">
        <div className="vis-col">
          <h4>{tx(en, 'By layer (do not)', 'ตาม layer (ไม่ทำ)')}</h4>
          <svg viewBox="0 0 220 130" role="img" aria-label={tx(en, 'A cake cut into three flat layers, one per team member', 'เค้กตัดเป็นสามชั้นแนวนอน ชั้นละหนึ่งคน')} style={{ width: '100%', height: 'auto' }}>
            {layers.map((l, i) => (
              <g key={l}>
                <rect x="20" y={12 + i * 38} width="180" height="32" rx="6" fill="var(--paper-alt)" stroke="var(--ink-soft)" strokeDasharray="4 3" />
                <text x="110" y={33 + i * 38} textAnchor="middle" fontSize="12">{l}</text>
              </g>
            ))}
          </svg>
          <p className="vis-cap">{tx(en, 'Front end shows mock data. Back end is only pass or fail in Postman. Nothing to demo.', 'front end โชว์ข้อมูลปลอม back end เห็นแค่ผ่านหรือไม่ผ่านใน Postman ไม่มีอะไรให้เดโม')}</p>
        </div>
        <div className="vis-col" style={{ borderColor: 'var(--orange-dark)' }}>
          <h4>{tx(en, 'Vertical slices (do)', 'แนวตั้ง (ทำ)')}</h4>
          <svg viewBox="0 0 220 130" role="img" aria-label={tx(en, 'A cake cut into vertical slices, each with every layer', 'เค้กตัดแนวตั้ง แต่ละชิ้นมีทุกชั้น')} style={{ width: '100%', height: 'auto' }}>
            {[0, 1, 2].map(c => layers.map((l, i) => (
              <rect key={c + l} x={20 + c * 62} y={12 + i * 38} width="56" height="32" rx="6" fill={i === 0 ? 'var(--orange-dark)' : i === 1 ? 'var(--orange-soft)' : 'var(--card)'} stroke="var(--orange-dark)" />
            )))}
            {[0, 1, 2].map(c => <text key={c} x={48 + c * 62} y="124" textAnchor="middle" fontSize="11">{tx(en, 'slice', 'ชิ้น')} {c + 1}</text>)}
          </svg>
          <p className="vis-cap">{tx(en, 'Every slice has front end, back end and database working together, so each one can be demoed and used.', 'ทุกชิ้นมี front end, back end และฐานข้อมูลทำงานร่วมกัน เดโมและใช้ได้ทุกชิ้น')}</p>
        </div>
      </div>
    </div>
  );
}


/* ---------- Class 4 ---------- */

// 2-week Sprint: calendar weeks vs 10 working days, with a public holiday on Thursday of week 1.
export function SprintStart({ en }) {
  const [mode, setMode] = useState('cal');
  const [holiday, setHoliday] = useState(true);
  const H = 3; // Thursday of week 1
  const dn = en ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'] : ['จ', 'อ', 'พ', 'พฤ', 'ศ'];
  const end = mode === 'cal' ? 9 : (holiday ? 10 : 9);
  const worked = Array.from({ length: end + 1 }, (_, i) => i).filter(i => !(holiday && i === H)).length;
  return (
    <div className="vis">
      <div className="vis-controls">
        <button type="button" className="hero-chip vis-btn" aria-pressed={mode === 'cal'} onClick={() => setMode('cal')}>{tx(en, '2 calendar weeks', '2 สัปดาห์ตามปฏิทิน')}</button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={mode === 'work'} onClick={() => setMode('work')}>{tx(en, '10 working days', '10 วันทำงาน')}</button>
        <button type="button" className="hero-chip vis-btn" aria-pressed={holiday} onClick={() => setHoliday(h => !h)}>{tx(en, 'Public holiday on Thursday', 'วันหยุดราชการวันพฤหัสบดี')}</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '4px', maxWidth: '520px' }}>
        {dn.map(d => <div key={d} style={{ textAlign: 'center', fontSize: '.75rem', color: 'var(--ink-soft)' }}>{d}</div>)}
        {Array.from({ length: 15 }, (_, i) => {
          const inSprint = i <= end, isH = holiday && i === H, isEnd = i === end;
          return (
            <div key={i} className="vis-block" style={{
              minHeight: '44px', borderRadius: '8px', padding: '4px', fontSize: '.72rem', textAlign: 'center',
              background: isEnd ? 'var(--orange-dark)' : inSprint ? 'var(--orange-soft)' : 'var(--paper-alt)',
              color: isEnd ? 'var(--card)' : inSprint ? 'var(--ink)' : 'var(--ink-soft)', border: `1px ${isH ? 'dashed' : 'solid'} ${inSprint ? 'var(--orange-dark)' : 'var(--line)'}`,
              textDecoration: isH ? 'line-through' : 'none',
            }}>
              {i + 1}{isH ? ` ${tx(en, 'holiday', 'หยุด')}` : ''}{isEnd ? ` ${tx(en, 'Review', 'Review')}` : ''}
            </div>
          );
        })}
      </div>
      <p className="vis-cap" aria-live="polite">
        {mode === 'cal'
          ? tx(en, `The end stays on day 10. ${holiday ? `The holiday leaves ${worked} working days, ` : ''}the Review appointment does not move.`, `วันจบยังเป็นวันที่ 10 ${holiday ? `วันหยุดทำให้เหลือ ${worked} วันทำงาน ` : ''}นัด Review ไม่ต้องเลื่อน`)
          : tx(en, `${holiday ? 'The holiday pushes the end to day 11, so Review appointments have to move.' : 'No holiday, so the end is day 10.'}`, `${holiday ? 'วันหยุดทำให้วันจบเลื่อนเป็นวันที่ 11 นัด Review ต้องเลื่อน' : 'ไม่มีวันหยุด วันจบคือวันที่ 10'}`)}
      </p>
    </div>
  );
}

// A PBI passes two gates: Ready (fits a Sprint) before, Done (passes the Definition of Done) after.
export function ReadyVsDone({ en }) {
  const [c, setC] = useState(2);
  const opts = [tx(en, 'Too big', 'ใหญ่เกิน'), tx(en, 'Small, but untested', 'เล็ก แต่ยังไม่ทดสอบ'), tx(en, 'Small and tested', 'เล็กและทดสอบแล้ว')];
  const stops = [0, 1, 2][c];
  const box = (label, on, bad) => (
    <div className="vis-block" style={{
      flex: '1 1 110px', textAlign: 'center', padding: '10px 6px', borderRadius: '10px', fontWeight: 700, fontSize: '.85rem',
      border: `2px solid ${bad ? 'var(--fail)' : 'var(--orange-dark)'}`, background: on ? (bad ? 'var(--fail-bg)' : 'var(--orange-soft)') : 'var(--paper-alt)', color: on ? 'var(--ink)' : 'var(--ink-soft)',
    }}>{label}</div>
  );
  return (
    <div className="vis">
      <div className="vis-controls" role="group" aria-label={tx(en, 'Choose a PBI', 'เลือก PBI')}>
        {opts.map((o, i) => <button key={o} type="button" className="hero-chip vis-btn" aria-pressed={c === i} onClick={() => setC(i)}>{o}</button>)}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
        {box('PBI', true)}
        <ArrowRight size={16} aria-hidden="true" />
        {box(tx(en, 'Gate: Ready (fits a Sprint)', 'ด่าน: Ready (พอดี Sprint)'), true, stops === 0)}
        <ArrowRight size={16} aria-hidden="true" />
        {box(tx(en, 'Sprint work', 'ทำใน Sprint'), stops >= 1)}
        <ArrowRight size={16} aria-hidden="true" />
        {box(tx(en, 'Gate: Done (Definition of Done)', 'ด่าน: Done (Definition of Done)'), stops >= 1, stops === 1)}
        <ArrowRight size={16} aria-hidden="true" />
        {box('Increment', stops === 2)}
      </div>
      <p className="vis-cap" aria-live="polite">
        {stops === 0 && tx(en, 'Stopped at Ready: split it until it fits a Sprint.', 'หยุดที่ Ready: แตกจนพอดี Sprint')}
        {stops === 1 && tx(en, 'Stopped at Done: it cannot join the Increment or be shown in the Review.', 'หยุดที่ Done: เข้า Increment และโชว์ใน Review ไม่ได้')}
        {stops === 2 && tx(en, 'Passed both gates: it joins the Increment.', 'ผ่านทั้งสองด่าน: เข้า Increment')}
      </p>
    </div>
  );
}

const CAP_PEOPLE = [['Jorge', 10, 4, 7], ['Betty', 8, 5, 6], ['Rajesh', 8, 4, 6], ['Simon', 9, 2, 3], ['Heidi', 10, 5, 6]];
export const capacityHours = (days, hpd, scrumDays = 2) => Math.max(days - scrumDays, 0) * hpd;

// Per-person effort-hours from days and hours per day, formula (days - 2 Scrum days) x hours per day.
export function CapacityCalc({ en }) {
  const [hpd, setHpd] = useState(CAP_PEOPLE.map(([, , lo, hi]) => Math.round((lo + hi) / 2)));
  const hours = CAP_PEOPLE.map(([, d], i) => capacityHours(d, hpd[i]));
  const total = hours.reduce((a, b) => a + b, 0);
  return (
    <div className="vis">
      {CAP_PEOPLE.map(([name, days, lo, hi], i) => (
        <div key={name} style={{ display: 'grid', gridTemplateColumns: '5rem 1fr 6.5rem', gap: '8px', alignItems: 'center' }}>
          <strong>{name}</strong>
          <label style={{ fontSize: '.8rem', color: 'var(--ink-soft)' }}>
            {days} {tx(en, 'days', 'วัน')}, {hpd[i]} {tx(en, 'h/day', 'ชม./วัน')}
            <input className="vis-range" type="range" min={lo} max={hi} step="1" value={hpd[i]}
                   aria-label={`${name} ${tx(en, 'hours per day', 'ชั่วโมงต่อวัน')}`}
                   onChange={e => setHpd(h => h.map((v, j) => (j === i ? Number(e.target.value) : v)))} />
          </label>
          <span style={{ textAlign: 'right', fontWeight: 700 }}>({days}-2) x {hpd[i]} = {hours[i]}</span>
        </div>
      ))}
      <div className="vis-col" style={{ marginTop: '8px', textAlign: 'center' }} aria-live="polite">
        <span className="vis-cap" style={{ margin: 0 }}>{tx(en, 'Team capacity', 'team capacity')}</span>
        <div style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--orange-dark)' }}>{total} effort-hours</div>
        <span className="vis-cap" style={{ margin: 0 }}>{tx(en, 'Range from the slide: 140 to 197. Each slider sits inside that person\'s range.', 'ช่วงจากสไลด์: 140 ถึง 197 แต่ละ slider อยู่ในช่วงของคนนั้น')}</span>
      </div>
    </div>
  );
}

const PACK = [['#1', 28], ['#2', 70], ['#3', 40], ['#4', 40]];
export const packStories = (stories, cap) => {
  let run = 0;
  return stories.map(([n, h]) => { run += h; return [n, h, run, run <= cap]; });
};

// 190 hours of capacity: take out the unplanned share, then pack stories in priority order until the next would overflow.
export function ForecastPack({ en }) {
  const total = 190;
  const [unplan, setUnplan] = useState(50);
  const cap = total - unplan;
  const packed = packStories(PACK, cap);
  let stop = false;
  const fits = packed.map(p => { if (stop || !p[3]) { stop = true; return false; } return true; });
  const taken = fits.filter(Boolean).length;
  return (
    <div className="vis">
      <label style={{ display: 'block', fontWeight: 600 }}>
        {tx(en, 'Unplanned work set aside: ', 'งาน unplanned ที่กันไว้: ')}{unplan} h
        <input className="vis-range" type="range" min="0" max="100" step="5" value={unplan}
               aria-label={tx(en, 'Unplanned hours', 'ชั่วโมง unplanned')}
               onChange={e => setUnplan(Number(e.target.value))} />
      </label>
      <div style={{ display: 'flex', height: '44px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--orange-dark)' }} role="img" aria-label={`${cap} planned hours, ${unplan} unplanned`}>
        {packed.map(([n, h], i) => (
          <div key={n} className="vis-block" style={{
            width: `${(h / total) * 100}%`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.78rem', fontWeight: 700,
            background: fits[i] ? 'var(--orange-dark)' : 'var(--card)', color: fits[i] ? 'var(--card)' : 'var(--ink-soft)',
            borderRight: '1px solid var(--card)',
          }}>{n} {h}h</div>
        ))}
      </div>
      <div style={{ position: 'relative', height: '22px' }}>
        <div className="vis-block" style={{ position: 'absolute', left: `${(cap / total) * 100}%`, top: 0, height: '18px', borderLeft: '3px solid var(--ink)' }} />
        <span style={{ position: 'absolute', left: `${(cap / total) * 100}%`, top: '2px', transform: 'translateX(-50%)', fontSize: '.72rem', background: 'var(--card)', padding: '0 4px' }}>{cap} h</span>
      </div>
      <p className="vis-cap" aria-live="polite">
        {tx(en, `Planned capacity ${cap} h (${total} - ${unplan}). Forecast: ${taken === 0 ? 'no story fits' : `stories #1 to #${taken}`}. Stories are taken in order and we stop at the first one that would overflow.`,
                `capacity ที่วางแผน ${cap} ชม. (${total} - ${unplan}) Forecast: ${taken === 0 ? 'ไม่มี story ที่พอดี' : `stories #1 ถึง #${taken}`} หยิบตามลำดับและหยุดที่ตัวแรกที่จะเกิน`)}
      </p>
    </div>
  );
}

// Three ways to split the work between 3 people: own car, same car, pipeline.
export function CarOption({ kind, en }) {
  const person = (x, y, on = true) => <circle cx={x} cy={y} r="9" fill={on ? 'var(--orange-dark)' : 'var(--paper-alt)'} stroke="var(--orange-dark)" strokeWidth="1.5" />;
  const car = (x, y, pct, done) => (
    <g>
      <rect x={x} y={y} width="50" height="26" rx="6" fill="var(--card)" stroke="var(--orange-dark)" strokeWidth="1.5" />
      <rect x={x} y={y} width={50 * pct} height="26" rx="6" fill={done ? 'var(--success)' : 'var(--orange-soft)'} stroke="var(--orange-dark)" strokeWidth="1.5" />
    </g>
  );
  const labels = { own: tx(en, 'Three people, three half-built cars', 'สามคน รถสามคันที่ยังไม่เสร็จ'), same: tx(en, 'Three people, one car, then the next', 'สามคน รถคันเดียว แล้วคันถัดไป'), pipe: tx(en, 'Fixed stations, the car moves down the line', 'แต่ละคนประจำสถานี รถไหลไปตามสาย') };
  return (
    <svg viewBox="0 0 240 110" role="img" aria-label={labels[kind]} style={{ width: '100%', height: 'auto' }}>
      {kind === 'own' && [0, 1, 2].map(i => (
        <g key={i}>{person(40 + i * 80, 20)}{car(15 + i * 80, 50, [0.8, 0.4, 0.2][i], false)}</g>
      ))}
      {kind === 'same' && (
        <g>
          {person(70, 20)}{person(120, 20)}{person(170, 20)}
          {car(95, 50, 0.9, false)}
          <rect x="95" y="84" width="50" height="20" rx="6" fill="var(--paper-alt)" stroke="var(--ink-soft)" strokeDasharray="3 3" />
          <text x="120" y="98" textAnchor="middle" fontSize="11">{tx(en, 'next car', 'คันถัดไป')}</text>
        </g>
      )}
      {kind === 'pipe' && (
        <g>
          {[0, 1, 2].map(i => <g key={i}>{person(45 + i * 75, 22, i === 1)}<text x={45 + i * 75} y={48} textAnchor="middle" fontSize="11">{['Front', 'Back', 'Deploy'][i]}</text></g>)}
          {car(20, 62, 0.5, false)}
          <text x="190" y="82" textAnchor="middle" fontSize="11">{tx(en, 'others idle', 'คนอื่นว่าง')}</text>
        </g>
      )}
    </svg>
  );
}

// Mini waterfall: every PBI through each phase, so time runs out with nothing Done. Slices: one PBI at a time.
export function WaterfallVsSlices({ en }) {
  const W = 300, cut = 232;
  const seg = (x, w, y, label, ok) => (
    <g key={x + label + y}>
      <rect x={x} y={y} width={w} height="20" rx="4" fill={ok ? 'var(--orange-dark)' : 'var(--orange-soft)'} stroke="var(--orange-dark)" />
      <text x={x + w / 2} y={y + 14} textAnchor="middle" fontSize="11" style={{ fill: ok ? 'var(--card)' : 'var(--ink)' }}>{label}</text>
    </g>
  );
  const phases = ['A', 'D', 'C', 'T'];
  return (
    <div className="vis">
      <div className="vis-two">
        <div className="vis-col">
          <h4>Mini waterfall</h4>
          <svg viewBox={`0 0 ${W} 90`} role="img" aria-label={tx(en, 'Analysis, design, coding for all PBIs take all the time, testing never starts, nothing is done', 'วิเคราะห์ ออกแบบ เขียนโค้ดทุก PBI ใช้เวลาหมด ไม่ได้ทดสอบ ไม่มีอะไร Done')} style={{ width: '100%', height: 'auto' }}>
            {seg(4, 58, 10, 'Analysis', false)}{seg(64, 58, 10, 'Design', false)}{seg(124, 66, 10, 'Coding', false)}
            <rect x="192" y="10" width="40" height="20" rx="4" fill="none" stroke="var(--fail)" strokeDasharray="3 2" />
            <text x="212" y="24" textAnchor="middle" fontSize="11">Test?</text>
            <line x1={cut} y1="0" x2={cut} y2="60" stroke="var(--fail)" strokeWidth="2" />
            <text x={cut} y="74" textAnchor="middle" fontSize="11" style={{ fill: 'var(--fail)', fontWeight: 700 }}>{tx(en, 'Sprint ends', 'Sprint จบ')}</text>
            <text x="4" y="52" fontSize="11">{tx(en, 'PBI 1, 2, 3 all together', 'PBI 1, 2, 3 พร้อมกัน')}</text>
          </svg>
          <p className="vis-cap">{tx(en, 'Result: 0 PBIs pass the Definition of Done.', 'ผลลัพธ์: ไม่มี PBI ผ่าน Definition of Done')}</p>
        </div>
        <div className="vis-col" style={{ borderColor: 'var(--orange-dark)' }}>
          <h4>{tx(en, 'One PBI at a time', 'ทีละ PBI')}</h4>
          <svg viewBox={`0 0 ${W} 90`} role="img" aria-label={tx(en, 'PBI 1 and PBI 2 finish all four phases, PBI 3 is started', 'PBI 1 และ 2 ผ่านครบสี่ขั้น PBI 3 เริ่มทำแล้ว')} style={{ width: '100%', height: 'auto' }}>
            {phases.map((p, i) => seg(4 + i * 28, 26, 4, p, true))}
            {phases.map((p, i) => seg(118 + i * 28, 26, 4, p, true))}
            <text x="4" y="42" fontSize="11">PBI 1</text><text x="118" y="42" fontSize="11">PBI 2</text><text x="232" y="42" fontSize="11">PBI 3</text>
            <rect x="232" y="4" width="26" height="20" rx="4" fill="var(--orange-soft)" stroke="var(--orange-dark)" /><text x="245" y="18" textAnchor="middle" fontSize="11">A</text>
            <line x1={cut + 42} y1="0" x2={cut + 42} y2="60" stroke="var(--fail)" strokeWidth="2" />
            <text x={cut + 12} y="74" textAnchor="middle" fontSize="11" style={{ fill: 'var(--fail)', fontWeight: 700 }}>{tx(en, 'Sprint ends', 'Sprint จบ')}</text>
          </svg>
          <p className="vis-cap">{tx(en, 'Result: PBI 1 and 2 are Done. Even if time runs out, you have something.', 'ผลลัพธ์: PBI 1 และ 2 Done แม้เวลาหมดก็มีของ')}</p>
        </div>
      </div>
      <p className="vis-cap">{tx(en, 'A = analysis, D = design, C = coding, T = testing. Schematic, not to scale.', 'A = วิเคราะห์ D = ออกแบบ C = เขียนโค้ด T = ทดสอบ ภาพแผนผัง ไม่ตรงสัดส่วน')}</p>
    </div>
  );
}

// Kanban: press a card to move it To do, Doing, Done and back.
export function TaskBoard({ rows, en }) {
  const toState = () => rows.map(([pbi, todo, doing, done]) => [pbi, [...todo.map(t => [t, 0]), ...doing.map(t => [t, 1]), ...done.map(t => [t, 2])]]);
  const [state, setState] = useState(toState);
  const hrs = t => Number((t.match(/\((\d+)h\)/) || [])[1] || 0);
  const advance = (pi, ti) => setState(st => st.map(([pbi, ts], i) => (i !== pi ? [pbi, ts] : [pbi, ts.map(([t, c], j) => (j === ti ? [t, (c + 1) % 3] : [t, c]))])));
  const cols = [tx(en, 'To do', 'To do'), tx(en, 'Doing', 'Doing'), tx(en, 'Done', 'Done')];
  const all = state.flatMap(([, ts]) => ts);
  const doneH = all.filter(([, c]) => c === 2).reduce((a, [t]) => a + hrs(t), 0);
  const totalH = all.reduce((a, [t]) => a + hrs(t), 0);
  return (
    <div className="vis">
      {state.map(([pbi, ts], pi) => (
        <div key={pbi} style={{ marginBottom: '12px' }}>
          <strong style={{ fontSize: '.9rem' }}>{pbi}</strong>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '6px', marginTop: '4px' }}>
            {[0, 1, 2].map(c => (
              <div key={c} style={{ background: 'var(--paper-alt)', border: '1px solid var(--line)', borderRadius: '8px', padding: '6px', display: 'flex', flexDirection: 'column', gap: '4px', minHeight: '56px' }}>
                <span style={{ fontSize: '.75rem', fontWeight: 700, color: 'var(--orange-dark)' }}>{cols[c]}</span>
                {ts.map(([t, col], ti) => col === c && (
                  <button key={t} type="button" className="hero-chip vis-btn" style={{ fontSize: '.78rem', textAlign: 'left', justifyContent: 'flex-start', borderColor: 'var(--orange-dark)' }}
                          aria-label={`${t}: ${cols[c]}. ${tx(en, 'Press to move on', 'กดเพื่อย้ายต่อ')}`} onClick={() => advance(pi, ti)}>{t}</button>
                ))}
              </div>
            ))}
          </div>
        </div>
      ))}
      <div role="img" aria-label={`${doneH} of ${totalH} hours done`} style={{ height: '10px', background: 'var(--paper-alt)', borderRadius: '5px', margin: '12px 0 4px', border: '1px solid var(--line)' }}>
        <div className="vis-block" style={{ width: `${totalH ? (doneH / totalH) * 100 : 0}%`, height: '100%', background: 'var(--orange-dark)', borderRadius: '5px' }} />
      </div>
      <p className="vis-cap" aria-live="polite">{tx(en, `Press a card to move it along. Done: ${doneH} of ${totalH} task hours.`, `กดการ์ดเพื่อย้าย Done: ${doneH} จาก ${totalH} ชั่วโมงของ task`)}</p>
    </div>
  );
}


/* ---------- Class 5 ---------- */

export const trustScore = (c, r, i, s) => (c + r + i) / s;

// T = (C + R + I) / S: three things add to trust, self-orientation divides it.
export function TrustMeter({ en }) {
  const [v, setV] = useState({ c: 6, r: 6, i: 6, s: 6 });
  const T = trustScore(v.c, v.r, v.i, v.s);
  const parts = [['c', 'Credibility'], ['r', 'Reliability'], ['i', 'Intimacy']];
  const set = (k, x) => setV(o => ({ ...o, [k]: Number(x) }));
  const slider = (k, label) => (
    <label key={k} style={{ display: 'block', fontSize: '.85rem' }}>
      {label}: <strong>{v[k]}</strong>
      <input className="vis-range" type="range" min="1" max="10" step="1" value={v[k]} aria-label={label} onChange={e => set(k, e.target.value)} />
    </label>
  );
  return (
    <div className="vis">
      <p style={{ fontSize: '1.1rem', textAlign: 'center', margin: '0 0 8px' }}>
        <strong>T</strong> = (<strong>C</strong> + <strong>R</strong> + <strong>I</strong>) / <strong>S</strong>
        <span style={{ display: 'block', fontSize: '.78rem', color: 'var(--ink-soft)' }}>Trustworthiness = (Credibility + Reliability + Intimacy) / Self-Orientation</span>
      </p>
      <div className="vis-two">
        <div>{parts.map(([k, l]) => slider(k, l))}</div>
        <div>{slider('s', 'Self-Orientation')}</div>
      </div>
      <div className="vis-col" style={{ marginTop: '10px' }} aria-live="polite">
        <div style={{ fontSize: '.78rem', color: 'var(--ink-soft)' }}>{tx(en, 'Top: what adds trust', 'บน: สิ่งที่เพิ่ม trust')} ({v.c + v.r + v.i})</div>
        <div style={{ display: 'flex', height: '22px', borderRadius: '6px', overflow: 'hidden', border: '1px solid var(--orange-dark)' }}>
          {parts.map(([k], j) => <div key={k} className="vis-block" style={{ width: `${(v[k] / 30) * 100}%`, background: 'var(--orange-dark)', opacity: 1 - j * 0.25 }} />)}
        </div>
        <div style={{ borderTop: '2px solid var(--ink)', margin: '8px 0' }} />
        <div style={{ fontSize: '.78rem', color: 'var(--ink-soft)' }}>{tx(en, 'Bottom: what divides it (Self-Orientation)', 'ล่าง: สิ่งที่หาร (Self-Orientation)')} ({v.s})</div>
        <div style={{ height: '22px', borderRadius: '6px', border: '1px solid var(--fail)', overflow: 'hidden' }}>
          <div className="vis-block" style={{ width: `${(v.s / 10) * 100}%`, height: '100%', background: 'var(--fail)', opacity: 0.8 }} />
        </div>
        <div style={{ textAlign: 'center', marginTop: '10px' }}>
          <span style={{ fontSize: '1.6rem', fontWeight: 700, color: 'var(--orange-dark)' }}>T = {T.toFixed(2)}</span>
          <div role="img" aria-label={`trust ${T.toFixed(1)} of 30`} style={{ height: '12px', borderRadius: '6px', background: 'var(--paper-alt)', border: '1px solid var(--line)', marginTop: '4px', overflow: 'hidden' }}>
            <div className="vis-block" style={{ width: `${(T / 30) * 100}%`, height: '100%', background: 'var(--success)' }} />
          </div>
        </div>
      </div>
      <p className="vis-cap">{tx(en, 'Raise C, R or I and trust goes up. Raise S and it goes down. Bar scale: 0 to 30.', 'เพิ่ม C, R หรือ I แล้ว trust สูงขึ้น เพิ่ม S แล้วลดลง สเกลแท่ง: 0 ถึง 30')}</p>
    </div>
  );
}

// One Scrum Team: PO and ScrumMaster on top, the Developers as one group, no sub-teams.
export function TeamDiagram({ en }) {
  return (
    <div className="vis">
      <svg viewBox="0 0 320 198" role="img" aria-label={tx(en, 'One Scrum Team: a Product Owner, a ScrumMaster and a group of Developers', 'Scrum Team หนึ่งทีม: Product Owner, ScrumMaster และกลุ่ม Developers')} style={{ width: '100%', maxWidth: '460px', height: 'auto', display: 'block', margin: '0 auto' }}>
        <rect x="6" y="6" width="308" height="186" rx="16" fill="var(--paper-alt)" stroke="var(--orange-dark)" strokeWidth="2" strokeDasharray="6 4" />
        <text x="160" y="26" textAnchor="middle" fontSize="12" style={{ fontWeight: 700 }}>Scrum Team ({tx(en, '10 or fewer', 'ไม่เกิน 10')})</text>
        {[[80, 'Product Owner', tx(en, 'maximize value', 'เพิ่ม value')], [240, 'ScrumMaster', tx(en, 'Scrum works', 'Scrum ได้ผล')]].map(([x, n, sub]) => (
          <g key={n}>
            <circle cx={x} cy="58" r="20" fill="var(--card)" stroke="var(--orange-dark)" strokeWidth="2" />
            <text x={x} y="62" textAnchor="middle" fontSize="11" style={{ fontWeight: 700 }}>{n === 'Product Owner' ? 'PO' : 'SM'}</text>
            <text x={x} y="92" textAnchor="middle" fontSize="11">{n}</text>
            <text x={x} y="110" textAnchor="middle" fontSize="11" style={{ fill: 'var(--ink-soft)' }}>{sub}</text>
          </g>
        ))}
        <rect x="26" y="126" width="268" height="54" rx="12" fill="var(--orange-dark)" />
        {[0, 1, 2, 3, 4].map(i => <circle key={i} cx={64 + i * 48} cy="146" r="10" fill="var(--card)" stroke="var(--orange-dark)" strokeWidth="1.5" />)}
        <text x="160" y="172" textAnchor="middle" fontSize="11" style={{ fill: 'var(--card)', fontWeight: 700 }}>Developers ({tx(en, 'no titles, no sub-teams', 'ไม่มี title ไม่มีทีมย่อย')})</text>
      </svg>
    </div>
  );
}

// Small line chart. series: [{ name, pts }]; x: labels. Values are on a 0 to 100 scale (rough readings of slide charts).
export function LineChart({ x, series, yLabel, note }) {
  const w = 300, h = 150, padL = 30, padB = 32, padT = 10;
  const px = i => padL + (i * (w - padL - 10)) / (x.length - 1);
  const py = v => padT + (1 - v / 100) * (h - padT - padB);
  const tones = ['var(--orange-dark)', 'var(--fail)'];
  return (
    <div>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={`${yLabel}: ${series.map(s => `${s.name} ${s.pts.join(', ')}`).join('; ')}`} style={{ width: '100%', maxWidth: '520px', height: 'auto', display: 'block', margin: '0 auto' }}>
        {[0, 50, 100].map(g => (
          <g key={g}><line x1={padL} x2={w - 10} y1={py(g)} y2={py(g)} stroke="var(--line)" /><text x={padL - 4} y={py(g) + 3} textAnchor="end" fontSize="11" style={{ fill: 'var(--ink-soft)' }}>{g}</text></g>
        ))}
        {x.map((l, i) => <text key={l} x={px(i)} y={h - 8} textAnchor="middle" fontSize="11">{l}</text>)}
        {series.map((sr, k) => (
          <g key={sr.name}>
            <polyline fill="none" stroke={tones[k]} strokeWidth="2.5" points={sr.pts.map((v, i) => `${px(i)},${py(v)}`).join(' ')} strokeDasharray={k ? '6 3' : undefined} />
            {sr.pts.map((v, i) => <circle key={i} cx={px(i)} cy={py(v)} r="3.5" fill={tones[k]} />)}
          </g>
        ))}
      </svg>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', fontSize: '.78rem' }}>
        {series.map((sr, k) => <span key={sr.name} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><span style={{ width: '16px', borderTop: `3px ${k ? 'dashed' : 'solid'} ${tones[k]}` }} />{sr.name}</span>)}
        <span style={{ color: 'var(--ink-soft)' }}>{yLabel}</span>
      </div>
      {note && <p className="vis-cap" style={{ marginTop: '4px' }}>{note}</p>}
    </div>
  );
}

// T-shaped, pi-shaped and comb-shaped skills.
export function ShapeIcons({ en }) {
  const bar = (x, y, w, h) => <rect x={x} y={y} width={w} height={h} rx="3" fill="var(--orange-dark)" />;
  const items = [
    ['T', tx(en, 'T-shaped: one deep skill plus broad help', 'T-shaped: ลึกหนึ่งด้านและช่วยได้กว้าง'), <>{bar(8, 8, 64, 10)}{bar(34, 8, 12, 54)}</>],
    ['pi', tx(en, 'Pi-shaped: two deep skills', 'Pi-shaped: ลึกสองด้าน'), <>{bar(8, 8, 64, 10)}{bar(20, 8, 10, 54)}{bar(50, 8, 10, 54)}</>],
    ['comb', tx(en, 'Comb-shaped: many deep skills', 'Comb-shaped: ลึกหลายด้าน'), <>{bar(8, 8, 64, 10)}{[12, 26, 40, 54].map(x => bar(x, 8, 8, 54))}</>],
  ];
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '10px' }}>
      {items.map(([k, label, shape]) => (
        <figure key={k} style={{ margin: 0, textAlign: 'center', width: '90px' }}>
          <svg viewBox="0 0 80 70" role="img" aria-label={label} style={{ width: '100%', height: 'auto' }}>{shape}</svg>
          <figcaption style={{ fontSize: '.72rem', color: 'var(--ink-soft)' }}>{label}</figcaption>
        </figure>
      ))}
    </div>
  );
}

// Four Sprints in a release: sprint-level economics at each start, release-level at each end.
export function ReleaseTimeline({ en }) {
  return (
    <div className="vis">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '4px', alignItems: 'end' }}>
        {[1, 2, 3, 4].map(n => (
          <div key={n} style={{ textAlign: 'center', fontSize: '.72rem', color: 'var(--ink-soft)' }}>
            <span style={{ display: 'block', color: 'var(--orange-dark)', fontWeight: 700 }} aria-hidden="true">v</span>
            {tx(en, 'start: sprint economics', 'เริ่ม: sprint economics')}
          </div>
        ))}
        {[1, 2, 3, 4].map(n => (
          <div key={n} style={{ background: 'var(--orange-dark)', color: 'var(--card)', textAlign: 'center', fontWeight: 700, padding: '10px 0', borderRadius: '6px' }}>Sprint {n}</div>
        ))}
        {[1, 2, 3, 4].map(n => (
          <div key={n} style={{ textAlign: 'center', fontSize: '.72rem', color: 'var(--ink-soft)' }}>
            <span style={{ display: 'block', color: 'var(--orange-dark)', fontWeight: 700 }} aria-hidden="true">^</span>
            {tx(en, 'end: release economics', 'จบ: release economics')}
          </div>
        ))}
      </div>
      <p className="vis-cap">{tx(en, 'The PO keeps watching the product backlog economics the whole time.', 'PO ดูเศรษฐศาสตร์ของ product backlog ตลอดเวลา')}</p>
    </div>
  );
}

// Ask against tell. Pick a style to read it. Coach (ask a lot, tell little) is the executive coach.
export function AskTellQuadrant({ items, en }) {
  const [sel, setSel] = useState(1);
  const pos = { Supporter: [70, 190], Coach: [70, 70], Advisor: [250, 190], Mentor: [250, 70] };
  const cur = items[sel];
  return (
    <div className="vis">
      <svg viewBox="0 0 320 250" role="group" aria-label={tx(en, 'Ask against tell. Select a style.', 'ask เทียบกับ tell เลือกสไตล์')} style={{ width: '100%', maxWidth: '400px', height: 'auto', display: 'block', margin: '0 auto' }}>
        <line x1="30" y1="220" x2="310" y2="220" stroke="var(--ink-soft)" /><line x1="30" y1="10" x2="30" y2="220" stroke="var(--ink-soft)" />
        <line x1="170" y1="14" x2="170" y2="220" stroke="var(--line)" strokeDasharray="4 3" /><line x1="34" y1="130" x2="306" y2="130" stroke="var(--line)" strokeDasharray="4 3" />
        <text x="170" y="242" textAnchor="middle" fontSize="11">Tell ({tx(en, 'low to high', 'น้อยไปมาก')})</text>
        <text x="12" y="120" fontSize="11" transform="rotate(-90 12 120)" textAnchor="middle">Ask ({tx(en, 'low to high', 'น้อยไปมาก')})</text>
        {items.map(([, name], i) => {
          const [x, y] = pos[name]; const on = sel === i;
          return (
            <g key={name} role="button" tabIndex={0} aria-pressed={on} aria-label={name}
               onClick={() => setSel(i)} onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setSel(i); } }}>
              <circle className="vis-block" cx={x} cy={y} r="28" fill={on ? 'var(--orange-dark)' : 'var(--card)'} stroke="var(--orange-dark)" strokeWidth={name === 'Coach' ? 3 : 1.5} />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="11" style={{ fontWeight: 700, fill: on ? 'var(--card)' : 'var(--ink)' }}>{name}</text>
            </g>
          );
        })}
      </svg>
      <div className="vis-col" aria-live="polite" style={{ borderColor: cur[1] === 'Coach' ? 'var(--orange-dark)' : undefined }}>
        <strong>{cur[0]}. {cur[1]}</strong>: {en ? cur[2] : cur[3]}
        <p className="vis-cap" style={{ marginTop: '4px' }}>{en ? cur[4] : cur[5]}</p>
      </div>
    </div>
  );
}

// ---- append new graphics above this line ----
