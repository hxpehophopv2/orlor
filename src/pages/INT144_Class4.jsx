import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { SprintStart, ReadyVsDone, CapacityCalc, ForecastPack, CarOption, WaterfallVsSlices, TaskBoard } from '../components/INT144Visuals';
import {
  Quote, FileText, Target, Users, HelpCircle, ShieldAlert, AlertTriangle, CheckCircle2, Flag,
  ListChecks, Gauge, FlaskConical, Workflow, Swords, Layers, Bug, Wrench, Hammer,
} from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });
const list = { margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' };

const dodGroups = [
  ['Design reviewed'],
  ['Code completed', 'Code refactored', 'Code in standard format', 'Code is commented', 'Code checked in', 'Code inspected'],
  ['End-user documentation updated'],
  ['Unit tested', 'Integration tested', 'Regression tested', 'Platform tested', 'Language tested'],
  ['Zero known defects'],
  ['Acceptance tested'],
  ['Live on production servers'],
];
const dodAll = dodGroups.flat();

export default function INT144_Class4() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const mainRef = useRef(null);
  const [done, setDone] = useState({});

  useEffect(() => {
    if (!mainRef.current) return;

    const terms = mainRef.current.querySelectorAll('.term');
    mainRef.current.querySelectorAll('.term-pop-injected').forEach(el => el.remove());
    const handlers = [];

    terms.forEach(term => {
      const def = term.getAttribute('data-def');
      if (!def) return;

      const popup = document.createElement('div');
      popup.className = 'term-pop term-pop-injected';
      popup.innerHTML = def;
      term.appendChild(popup);
      term.setAttribute('tabindex', '0');

      const toggleOpen = () => term.classList.add('open');
      const toggleClose = () => term.classList.remove('open');

      term.addEventListener('mouseenter', toggleOpen);
      term.addEventListener('mouseleave', toggleClose);
      term.addEventListener('focus', toggleOpen);
      term.addEventListener('blur', toggleClose);

      handlers.push(() => {
        term.removeEventListener('mouseenter', toggleOpen);
        term.removeEventListener('mouseleave', toggleClose);
        term.removeEventListener('focus', toggleOpen);
        term.removeEventListener('blur', toggleClose);
      });
    });

    return () => handlers.forEach(h => h());
  });

  // Jargon stays English; only the tooltip meaning is translated.
  const Term = ({ children, en: defEn, th: defTh }) => (
    <span className="term" data-def={en ? defEn : defTh}>{children}</span>
  );

  const bar = (parts) => (
    <div style={{ display: 'flex', height: '36px', borderRadius: '8px', overflow: 'hidden', border: '1px solid var(--orange)', margin: '14px 0' }}>
      {parts.map(([w, label, bg, fg]) => (
        <div key={label} style={{ width: `${w}%`, background: bg, color: fg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '.8rem', fontWeight: 700, textAlign: 'center' }}>{label}</div>
      ))}
    </div>
  );

  const Row = ({ k, v, tone }) => (
    <div style={{ display: 'grid', gridTemplateColumns: '5.5rem 1fr', gap: '10px', padding: '6px 0', borderBottom: '1px solid var(--line)' }}>
      <strong style={{ color: tone }}>{k}</strong><span>{v}</span>
    </div>
  );

  const doneCount = dodAll.filter(i => done[i]).length;
  const toggle = (i) => setDone(d => ({ ...d, [i]: !d[i] }));

  const sampleTasks = [
    ['Create UI "Login.jsp" (สร้าง UI "Login.jsp")', '1'],
    ['Create API "Login" (สร้าง API "Login")', '3'],
    ['Create UI "Profile.jsp" (สร้าง UI "Profile.jsp")', '1'],
    ['Create API "Display_UserInfo" (สร้าง API "Display_UserInfo")', '4'],
    ['Edit User table, add field LocationLogin (แก้ตาราง User)', '0.5'],
    ['Create API "Send_Email_LoginNotification"', '2'],
    ['Create email format (สร้าง Format Email)', '1'],
  ];

  const sbExample = [
    ['8', 'Code the UI (7), Automate tests (8), Create DB schema (6), HTML mockup (10), Icon art (8), Audio recording (6)', '45'],
    ['5', 'Add error logging (12), Create icons (8), Buffer test (5), Code UI (7), Automate tests (8)', '40'],
    ['5', 'Install graphics lib (8), Automate tests (6), Refactor (5), Insert list widget (4), Performance tuning (8), DB migration (6)', '37'],
    ['3', 'Animate character (9), Update icons (8), Overflow test (6), Update CSS (5)', '28'],
  ];

  const mainTasks = [
    ['Design', 'review design: architecture, DB, endpoint, methods, JSON message, response code'],
    ['DB', 'create task table'], ['DB', 'import TASK_BASE test data'],
    ['Front', 'create task listing page'], ['Back', 'create /v1/tasks GET method API'],
    ['Infra', 'create dockerfile for DB container, back-end container, front-end container'],
    ['Infra', 'deploy codes to dev servers'],
    ['Test', 'unit test DB'], ['Test', 'unit test /tasks GET method using Postman (empty table)'],
    ['Test', 'unit test task listing page'], ['Test', 'integration test'],
    ['Test', 'acceptance test on dev servers with advisor'],
  ];

  const board = [
    ['Feature A (5)', ['Code the UI (5h)', 'Automate tests (8h)', 'Create DB schema (6h)'], ['HTML mockup (10h)', 'Icon art (8h)'], ['Audio recording (6h)']],
    ['Feature B (3)', ['Add error logging (12h)', 'Create icons (8h)', 'Buffer test (2h)'], ['Code UI (5h)'], []],
    ['Feature C (8)', ['Install graphics lib (8h)', 'Automate tests (6h)', 'Refactor DB (2h)', 'Insert list widget (4h)', 'Performance tuning (8h)', 'DB migration (6h)'], [], []],
    ['Feature D (2)', ['Animate character (7h)', 'Update icons (8h)'], [], []],
  ];

  const dailyQs = [
    ['done', 'What have I done since yesterday\'s meeting?', 'ตั้งแต่ Daily Scrum ครั้งก่อนทำอะไรไปบ้าง'],
    ['working on', 'What am I working on today?', 'วันนี้จะทำอะไร จะได้ไม่หยิบงานชนกัน'],
    ['problems', 'What problems are preventing me from achieving this?', 'มีปัญหาอะไรขวางอยู่ อย่าสู้คนเดียว'],
    ['forgotten', 'What have we forgotten?', 'ลืมอะไรไปบ้าง เช่นพบงาน unplanned'],
    ['learn', 'What did I learn that I would like to share with the team?', 'เรียนรู้อะไรที่อยากแบ่งปัน'],
  ];

  const chip = { border: '1px solid var(--orange)', background: 'var(--orange-soft)', color: 'var(--orange-dark)', borderRadius: '6px', padding: '2px 8px', fontSize: '.8rem', fontWeight: 600 };

  return (
    <main ref={mainRef} className="int144-theme">
      {/* HERO */}
      <div className="hero">
        <span className="eyebrow-badge">INT144 · Agile Software Development</span>
        <h1>Scrum Sprints</h1>
        <p className="lede">
          {en
            ? 'How a Sprint is set up, how a team plans one with real capacity numbers, and how work flows during execution.'
            : 'Sprint ตั้งขึ้นอย่างไร ทีมวางแผนด้วยตัวเลข capacity จริงอย่างไร และงานไหลอย่างไรระหว่าง execution'}
        </p>
        <div className="hero-chips">
          <a className="hero-chip" href="#sprint">The Sprint</a>
          <a className="hero-chip" href="#planning">Sprint Planning</a>
          <a className="hero-chip" href="#capacity">Team Capacity</a>
          <a className="hero-chip" href="#confidence">Acquire Confidence</a>
          <a className="hero-chip" href="#forecast">Forecast</a>
          <a className="hero-chip" href="#execution">Sprint Execution</a>
          <a className="hero-chip" href="#board">Task Board & Daily Scrum</a>
          <a className="hero-chip" href="#debt">Technical Debt</a>
        </div>
      </div>

      {/* 01 SPRINT */}
      <section className="lesson" id="sprint">
        <div className="section-kicker"><span className="num">01</span><span className="line"></span></div>
        <h2 className="section-title">The Sprint</h2>
        <p>
          {en
            ? 'From last class: keep the Must have part small (about 60% at most) because things go wrong, then work in order of importance. MoSCoW only sorts into categories, so the PO still orders within a category.'
            : 'จากคลาสที่แล้ว: ให้ส่วน Must have เล็กไว้ (ไม่เกิน 60% โดยประมาณ) เพราะมีเรื่องผิดแผนได้ แล้วทำตามลำดับความสำคัญ MoSCoW แค่แบ่งหมวด ในหมวดเดียวกัน PO ยังต้องเรียงลำดับ'}
        </p>
        <ul>
          <li>{en ? 'The Sprint is the "game" phase. It develops the increment of a release. One release can hold several Sprints.' : 'Sprint คือ phase "เกม" พัฒนา increment ของ release หนึ่ง release มีได้หลาย Sprint'}</li>
          <li>{en ? 'Iterative: the same activities every round, only the PBIs change.' : 'iterative กิจกรรมเหมือนเดิมทุกรอบ เปลี่ยนแค่ PBI'}</li>
          <li>{en ? 'Timebox first (1 to 4 weeks), then see how much fits. The length stays consistent.' : 'timebox ก่อน (1 ถึง 4 สัปดาห์) แล้วดูว่าทำได้เท่าไร ความยาวคงที่'}</li>
          <li>{en ? 'Sprints run back to back, with the weekend as the break. Anything else has to happen inside the Sprint.' : 'Sprint ต่อเนื่องกัน วันพักคือเสาร์อาทิตย์ อะไรที่ต้องทำก็ต้องอยู่ใน Sprint'}</li>
        </ul>

        <h3 className="sub-title">{en ? 'When does a Sprint start?' : 'Sprint เริ่มวันไหน'}</h3>
        <p>{en ? 'The start day decides the end day. Usually Monday to Friday. For a 2-week Sprint there are two choices:' : 'วันเริ่มกำหนดวันจบ ปกติจันทร์ถึงศุกร์ Sprint 2 สัปดาห์มีสองแบบ:'}</p>
        <SprintStart en={en} />
        <p>{en ? 'Calendar weeks is the recommended way: a public holiday moves nothing, and Review appointments do not shift.' : 'แบบตามปฏิทินคือแบบที่แนะนำ: วันหยุดราชการไม่ทำให้อะไรขยับ และนัด Review ไม่ต้องเลื่อน'}</p>
        <p>{en ? 'Integrated project: the lecturer cannot book Monday morning (faculty meeting), so the Sprint runs Tuesday to the next Monday, leaving Monday as a backup.' : 'integrated project: อาจารย์นัดเช้าวันจันทร์ไม่ได้ (ประชุมคณะ) Sprint จึงเริ่มวันอังคารและจบวันจันทร์ ได้วันจันทร์เป็นตัวสำรอง'}</p>

        <h3 className="sub-title">
          <Term en="The single objective for the Sprint. A goal is set at every planning level: product, release, and Sprint."
                th="เป้าหมายเดียวของ Sprint มีการกำหนดเป้าหมายในทุกระดับของการวางแผน คือ product, release และ Sprint">
            Sprint Goal
          </Term>
        </h3>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4 style={iconRow}><Target size={18} /> {en ? 'What it gives' : 'สิ่งที่ได้'}</h4>
            <ul style={list}>
              <li>{en ? 'Flexibility: several ways to reach the goal.' : 'ความยืดหยุ่น มีหลายวิธีไปถึงเป้า'}</li>
              <li>{en ? 'Focus: everyone knows what increment this round ends with.' : 'โฟกัส ทุกคนรู้ว่ารอบนี้จบด้วย increment อะไร'}</li>
              <li>{en ? 'Coherence: the team works toward the same thing.' : 'ความสอดคล้อง ทีมไปทางเดียวกัน'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Flag size={18} /> {en ? 'Who sets it' : 'ใครกำหนด'}</h4>
            <p>{en ? 'The PO sets the Initial Sprint Goal, since the PO is accountable for value. It is only a starting point. The goal that comes out of Sprint Planning is the agreed one.' : 'PO กำหนด Initial Sprint Goal เพราะ accountable ต่อ value เป็นแค่จุดตั้งต้น เป้าที่ออกจาก Sprint Planning คือเป้าที่ตกลงร่วมกัน'}</p>
          </div>
        </div>
        <div className="callout">
          <span className="tag" style={iconRow}><Quote size={14} /> {en ? 'How to write one' : 'เขียนอย่างไร'}</span>
          {en
            ? 'Best: the value or outcome. Weaker but common: list the PBIs.'
            : 'ดีที่สุด: value หรือ outcome แบบที่พบบ่อยแต่อ่อนกว่า: ระบุ PBI ไปเลย'}
          <ul>
            <li>"At the end of this sprint I want a typical user to be able to submit a simple keyword query"</li>
            <li>"I'd really like to get the top five product backlog items done this sprint"</li>
          </ul>
          <p style={{ marginTop: '6px' }}>{en ? 'Example: Sprint 1 is "view tasks", Sprint 2 is "add and delete tasks".' : 'ตัวอย่าง: Sprint 1 คือดู task ได้ Sprint 2 คือเพิ่มและลบ task ได้'}</p>
        </div>

        <h3 className="sub-title">{en ? 'The PO and the Developers pull in different directions' : 'PO กับ Developers ดึงคนละทาง'}</h3>
        <p>{en ? 'The PO wants a lot. The Developers answer for what they build, so they say what they can do and talk it through. Each team looks at its own capacity.' : 'PO อยากได้เยอะ Developers รับผิดชอบสิ่งที่สร้าง จึงบอกว่าทำได้เท่าไรแล้วคุยกัน แต่ละทีมดู capacity ของตัวเอง'}</p>

        <h3 className="sub-title">{en ? 'During the Sprint' : 'ระหว่าง Sprint'}</h3>
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card">
            <h4>Scope</h4>
            <p>{en ? 'May still be unclear. Once you start you see details you did not think of. Ask the PO or negotiate.' : 'อาจยังไม่ชัด พอลงมือทำก็เห็นรายละเอียดที่ไม่เคยนึกถึง ถาม PO หรือเจรจา'}</p>
          </div>
          <div className="compare-card">
            <h4>Backlog</h4>
            <p>{en ? 'Refinement happens inside the Sprint.' : 'refinement เกิดภายใน Sprint'}</p>
          </div>
          <div className="compare-card">
            <h4>Quality</h4>
            <p>{en ? 'Aim to hold quality fixed.' : 'ยึดคุณภาพไว้'}</p>
          </div>
          <div className="compare-card">
            <h4>Sprint Goal</h4>
            <p>{en ? 'Do not change it. The team is accountable for delivering on time, unless something really happens.' : 'ไม่เปลี่ยนเป้า ทีม accountable ต่อการส่งมอบตามกำหนด ยกเว้นเกิดเหตุจริง'}</p>
          </div>
        </div>
        <ul>
          <li>{en ? 'A change that does not hurt the goal is fine, like the order a list is shown in.' : 'การเปลี่ยนที่ไม่กระทบเป้า ไม่เป็นไร เช่นลำดับการแสดงรายการ'}</li>
          <li>{en ? 'A change that does hurt it (a detail takes 2 more days) means the goal changes and something is cut. No overtime to catch up. Negotiate again.' : 'การเปลี่ยนที่กระทบ (รายละเอียดใช้เวลาเพิ่ม 2 วัน) ต้องปรับเป้าและตัดบางอย่าง ไม่มีโอที ต้องเจรจาใหม่'}</li>
          <li>{en ? 'Exceptions: a surprise holiday, or production going down. The plan has a margin. If not enough, renegotiate with the PO.' : 'ข้อยกเว้น: วันหยุดกะทันหัน หรือระบบ production ล่ม แผนมีส่วนเผื่อ ถ้าไม่พอก็เจรจากับ PO ใหม่'}</li>
        </ul>
      </section>

      {/* 02 PLANNING */}
      <section className="lesson" id="planning">
        <div className="section-kicker"><span className="num">02</span><span className="line"></span></div>
        <h2 className="section-title">Sprint Planning</h2>
        <p>
          {en
            ? 'Plan the current Sprint, at its start. Planning further ahead raises the risk the plan is wrong (you do not know who will be ill in two weeks). Some prep beforehand saves time, since planning is timeboxed too.'
            : 'วางแผน Sprint ปัจจุบัน ตอนเริ่ม วางล่วงหน้านานยิ่งเสี่ยงที่แผนผิด (ไม่รู้ว่าอีกสองสัปดาห์ใครจะป่วย) เตรียมบางส่วนมาก่อนได้เพราะ planning ก็ถูก timebox'}
        </p>
        <ul>
          <li>{en ? 'Timebox: 4 hours for a 2-week Sprint. It scales with the length.' : 'Timebox: Sprint 2 สัปดาห์ใช้ 4 ชั่วโมง ขึ้นกับความยาว Sprint'}</li>
          <li>{en ? 'Planning creates transparency: everyone sees the same list and understands the details. So every member joins every session.' : 'planning สร้าง transparency ทุกคนเห็นรายการเดียวกันและเข้าใจรายละเอียดเหมือนกัน จึงให้ทุกคนเข้าร่วมทุกครั้ง'}</li>
        </ul>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4 style={iconRow}><HelpCircle size={18} /> Why</h4>
            <p>{en ? 'The PO brings the Initial Sprint Goal: how the product adds value in this Sprint. It may be adjusted at the start of planning.' : 'PO นำ Initial Sprint Goal มา คือผลิตภัณฑ์จะเพิ่ม value ใน Sprint นี้อย่างไร อาจถูกปรับตอนเริ่ม planning'}</p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><HelpCircle size={18} /> What</h4>
            <p>{en ? 'The Developers work diligently to find what they can deliver. If the team says "PBI 1 and 2" in under 5 minutes, that is not planning, since they have not seen the tasks. The result is a commitment.' : 'Developers ทำงานอย่างขยันขันแข็งเพื่อหาว่าส่งมอบอะไรได้ ถ้าตอบ "PBI 1 กับ 2" ใน 5 นาที ไม่ใช่การวางแผน เพราะยังไม่เห็นงานย่อย ผลลัพธ์คือ commitment'}</p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><HelpCircle size={18} /> How</h4>
            <p>{en ? 'Break each chosen PBI into tasks. Together they are the Sprint Backlog. Who does which task is decided as the work happens.' : 'แตกแต่ละ PBI เป็น task รวมกันเป็น Sprint Backlog ใครทำ task ไหนตัดสินตอนทำงานจริง'}</p>
          </div>
        </div>
        <p>{en ? 'The outcome is the agreed Sprint Goal, written as a Sprint Forecast. It is a forecast because things can go wrong. The PO uses it to invite stakeholders to the Review. The ScrumMaster challenges the commitment if it is unreasonable.' : 'ผลลัพธ์คือ Sprint Goal ที่ตกลงกัน เขียนเป็น Sprint Forecast เป็น forecast เพราะอาจพลาดได้ PO ใช้เชิญ stakeholders มา Review ScrumMaster challenge ถ้า commitment ไม่สมเหตุสมผล'}</p>

        <div className="callout tip">
          <span className="tag" style={iconRow}><CheckCircle2 size={14} /> PSPI</span>
          <Term en="Potentially Shippable Product Increment: whatever the team agreed to do is really done, according to the agreed definition of done."
                th="Potentially Shippable Product Increment: สิ่งที่ทีมตกลงจะทำเสร็จจริงตาม definition of done ที่ตกลงกัน">
            Potentially Shippable Product Increment
          </Term>
          {en ? ' is the output of every Sprint. Releasing is the business\'s call, but the team makes it ready. Each PBI must pass the Definition of Done.' : ' คือผลลัพธ์ของทุก Sprint การ release เป็นการตัดสินใจของธุรกิจ แต่ทีมทำให้พร้อม แต่ละ PBI ต้องผ่าน Definition of Done'}
        </div>

        <h3 className="sub-title">
          <Term en="A checklist of the work the team must complete, agreed up front. If it is unclear what counts as done, the teacher says 'not done' and it cannot go into the Increment."
                th="เช็กลิสต์งานที่ทีมต้องทำให้เสร็จ ตกลงกันล่วงหน้า ถ้าไม่ชัดว่าอะไรคือเสร็จ ครูก็บอกว่ายังไม่เสร็จ และเข้า Increment ไม่ได้">
            Definition of Done
          </Term>
          {en ? ': an example checklist' : ': ตัวอย่างเช็กลิสต์'}
        </h3>
        <p>{en ? 'Not the same as "ready" (small enough to fit a Sprint). Done is the conditions the work must pass. Tick the items below.' : 'ไม่เหมือน "ready" (เล็กพอเข้า Sprint) Done คือเงื่อนไขที่งานต้องผ่าน ลองติ๊กรายการด้านล่าง'}</p>
        <ReadyVsDone en={en} />
        <div className="compare-card">
          {bar([
            [(doneCount / dodAll.length) * 100 || 0, `${doneCount} / ${dodAll.length}`, 'var(--orange-dark)', 'var(--card)'],
            [100 - (doneCount / dodAll.length) * 100, '', 'var(--orange-soft)', 'var(--orange-dark)'],
          ])}
          <div style={{ display: 'grid', gap: '2px' }}>
            {dodAll.map(item => (
              <label key={item} className="vis-check" style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '.92rem' }}>
                <input type="checkbox" checked={!!done[item]} onChange={() => toggle(item)} style={{ width: '18px', height: '18px', accentColor: 'var(--orange)' }} />
                <span style={done[item] ? { textDecoration: 'line-through', color: 'var(--ink-soft)' } : undefined}>{item}</span>
              </label>
            ))}
          </div>
          {doneCount === dodAll.length && (
            <p style={{ color: 'var(--success)', fontWeight: 700, marginTop: '8px' }}>
              {en ? 'Done. This item can join the Increment.' : 'Done แล้ว รายการนี้เข้าร่วม Increment ได้'}
            </p>
          )}
        </div>
        <ul>
          <li>{en ? 'Reviews: design, architecture and API spec, by a teammate too.' : 'รีวิว: design, architecture, API spec และให้เพื่อนรีวิวด้วย'}</li>
          <li>{en ? 'Tests: unit, integration, and regression (did this break the other parts?).' : 'ทดสอบ: unit, integration และ regression (ทำให้ส่วนอื่นพังไหม)'}</li>
          <li>{en ? 'Zero known defects. "Known" is deliberate: once you know, you fix it.' : 'zero known defects "known" ตั้งใจใช้ รู้แล้วต้องแก้'}</li>
          <li>{en ? 'Acceptance tested with the PO, since the tests can pass and the PO may still say it is not what they asked for.' : 'Acceptance test กับ PO เพราะ test ผ่านแล้ว PO ก็อาจบอกว่าไม่ตรงที่ขอ'}</li>
          <li>{en ? 'Dev, UAT and production environments should match as closely as possible. Containers help.' : 'dev, UAT และ production ควรเหมือนกันให้มากที่สุด container ช่วยได้'}</li>
        </ul>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'One definition for all PBIs, or one per PBI?' : 'ใช้ DoD เดียวกับทุก PBI หรือแยกต่อ PBI'}</span>
          {en
            ? 'One for all, to avoid misunderstanding. The one exception is "if applicable": technical work has no code to review, a PoC needs no acceptance test. Agree on it up front, since it adds work.'
            : 'อันเดียวกับทุก PBI เพื่อกันเข้าใจผิด ข้อยกเว้นเดียวคือ "if applicable" งานเทคนิคไม่มีโค้ดให้รีวิว PoC ไม่ต้อง acceptance test ตกลงตั้งแต่ต้นเพราะเพิ่มงาน'}
        </div>

        <h3 className="sub-title">
          <Term en="Item-specific conditions of satisfaction. They tell the team what to build and test, and how the Product Owner confirms it."
                th="เงื่อนไขความพึงพอใจเฉพาะรายการ บอกทีมว่าจะสร้างและทดสอบอะไร และ Product Owner ยืนยันอย่างไร">
            Acceptance Criteria
          </Term>
        </h3>
        <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
          <h4>Upload File</h4>
          <p><strong style={{ color: 'var(--orange-dark)' }}>As a wiki user</strong>, <strong>I want to upload a file to the wiki</strong> so that I can share it with my colleagues.</p>
          <strong style={{ fontSize: '.85rem' }}>Conditions of Satisfaction</strong>
          <ul style={list}>
            <li>Verify with .txt and .doc files</li>
            <li>Verify with .jpg, .gif, and .png files</li>
            <li>Verify with .mp4 files &lt;= 1 GB</li>
            <li>Verify no DRM-restricted files</li>
          </ul>
        </div>
        <p>{en ? 'Without them the developer has to ask what files and sizes. With them the answers are written and the PO can confirm.' : 'ถ้าไม่มี นักพัฒนาต้องถามว่าไฟล์อะไรขนาดเท่าไร ถ้ามี คำตอบถูกเขียนไว้และ PO ยืนยันได้'}</p>

        <h3 className="sub-title">Definition of Done vs Acceptance Criteria</h3>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4>Definition of Done</h4>
            <p><strong>{en ? 'Applies to: ' : 'ใช้กับ: '}</strong>{en ? 'every PBI' : 'ทุก PBI'}</p>
            <p><strong>{en ? 'Form: ' : 'รูปแบบ: '}</strong>{en ? 'a checklist, bigger than the acceptance test' : 'เช็กลิสต์ ใหญ่กว่า acceptance test'}</p>
            <p><strong>{en ? 'Purpose: ' : 'จุดประสงค์: '}</strong>{en ? 'a shared meaning of "done"' : 'ความหมายของ "done" ที่ใช้ร่วมกัน'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4>Acceptance Criteria</h4>
            <p><strong>{en ? 'Applies to: ' : 'ใช้กับ: '}</strong>{en ? 'one specific PBI' : 'PBI หนึ่งรายการ'}</p>
            <p><strong>{en ? 'Form: ' : 'รูปแบบ: '}</strong>{en ? 'the conditions for that item' : 'เงื่อนไขของรายการนั้น'}</p>
            <p><strong>{en ? 'Purpose: ' : 'จุดประสงค์: '}</strong>{en ? 'what to build and test, and how the PO confirms' : 'จะสร้างและทดสอบอะไร และ PO ยืนยันอย่างไร'}</p>
          </div>
        </div>
        <p>{en ? 'Neither is part of the Sprint Backlog. They are agreements.' : 'ทั้งสองไม่ใช่ส่วนของ Sprint Backlog แต่เป็นข้อตกลง'}</p>

        <h3 className="sub-title">{en ? 'Two styles of acceptance criteria' : 'รูปแบบ acceptance criteria สองแบบ'}</h3>
        <div className="compare-grid" style={grid(300)}>
          <div className="compare-card">
            <h4>Scenario-oriented</h4>
            <p style={{ fontStyle: 'italic' }}>"As a user, I want to be able to request the cash from my account in ATM"</p>
            <Row k="Given" tone="var(--orange-dark)" v="the account is creditworthy, the card is valid, and the dispenser contains cash" />
            <Row k="When" tone="var(--orange-dark)" v="the customer requests the cash" />
            <Row k="Then" tone="var(--orange-dark)" v="ensure the account is debited, cash is dispensed, and the card is returned" />
            <p style={{ marginTop: '8px' }}>{en ? 'Easy to code and check: if the conditions hold, the "then" must happen. It also raises questions (too little cash? suspended account?), each a user story for the special case.' : 'เขียนโค้ดและตรวจง่าย ถ้าเงื่อนไขครบ "then" ต้องเกิด และกระตุ้นคำถาม (เงินไม่พอ บัญชีถูกระงับ) แต่ละกรณีเป็น user story พิเศษ'}</p>
          </div>
          <div className="compare-card">
            <h4>Rule-oriented</h4>
            <p style={{ fontStyle: 'italic' }}>"As a user, I want to use a search field to type a city, name, or street"</p>
            <ul style={list}>
              <li>The search field is placed on the top bar</li>
              <li>Search starts once the user clicks "Search"</li>
              <li>The field contains a placeholder with a grey-colored text: "Where are you going?"</li>
              <li>The placeholder disappears once the user starts typing</li>
              <li>Search is performed if a user types in a city, hotel name, street, or all combined</li>
            </ul>
            <p style={{ marginTop: '8px' }}>{en ? 'The lecturer usually writes this in the story description.' : 'อาจารย์มักเขียนแบบนี้ใน description ของ user story'}</p>
          </div>
        </div>

        <h3 className="sub-title">{en ? 'Acceptance tests: VIEW-TASK-TABLE VIEW' : 'Acceptance tests: VIEW-TASK-TABLE VIEW'}</h3>
        <p>{en ? 'Written for the seniors. This year the lecturer uses automated tests and gives criteria only to a degree, leaving some out on purpose so you cannot hand everything to an AI.' : 'เขียนให้รุ่นพี่ ปีนี้อาจารย์ใช้ automated test และให้ criteria ในระดับหนึ่ง ตั้งใจเว้นบางส่วนเพื่อไม่ให้โยนทั้งหมดให้ AI'}</p>
        <div className="compare-grid" style={grid(300)}>
          <div className="compare-card">
            <h4>VIEW-1</h4>
            <p><strong>Scenario:</strong> normal, task table is empty</p>
            <p><strong>Test data:</strong> empty task table</p>
            <p><strong>Steps:</strong></p>
            <ol style={list}><li>Empty task table</li><li>Open task view page at <code>/task</code></li></ol>
            <p style={{ marginTop: '8px' }}><strong>Expected:</strong></p>
            <ol style={list}>
              <li>FE sends request to BE</li>
              <li>BE returns status code <strong>200</strong> with response body <code>'[]'</code>, visible in the browser developer tools. This proves the front end really integrates with the back end.</li>
              <li>FE shows the task table with column headers and no task list (or a message saying it is empty, as agreed)</li>
            </ol>
          </div>
          <div className="compare-card">
            <h4>VIEW-2</h4>
            <p><strong>Scenario:</strong> normal, task table has entries</p>
            <p><strong>Test data:</strong> <code>TASK_BASE</code></p>
            <p><strong>Steps:</strong></p>
            <ol style={list}><li>Load <code>TASK_BASE</code> test data</li><li>Open task view page at <code>/task</code></li></ol>
            <p style={{ marginTop: '8px' }}><strong>Expected:</strong></p>
            <ol style={list}>
              <li>FE sends request to BE</li>
              <li>BE returns status code <strong>200</strong> and all task entries</li>
              <li>FE shows the table with column headers and <strong>4 task entries</strong>, in the stated order</li>
              <li>Task Title shows <code>TaskTitle...</code>, <code>Repository</code>, <code>ดาต้าเบส</code>, <code>_Infrastructure_</code></li>
            </ol>
          </div>
        </div>
        <p>FE = front-end, BE = back-end.</p>
      </section>

      {/* 03 CAPACITY */}
      <section className="lesson" id="capacity">
        <div className="section-kicker"><span className="num">03</span><span className="line"></span></div>
        <h2 className="section-title">Team Capacity</h2>
        <p>
          {en
            ? 'To know how much you can take on, know how much time you really have. Look at the whole team together.'
            : 'จะรู้ว่ารับงานได้เท่าไร ต้องรู้ว่ามีเวลาจริงเท่าไร ดูทั้งทีมรวมกัน'}
        </p>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'Question' : 'คำถาม'}</span>
          {en
            ? '10 working days at 8 hours: is each member\'s capacity 80 hours? No. A fair share of time goes elsewhere.'
            : '10 วันทำงาน วันละ 8 ชั่วโมง capacity ของแต่ละคนคือ 80 ชั่วโมงไหม ไม่ใช่ เวลาส่วนหนึ่งหายไปกับเรื่องอื่น'}
        </div>

        <h3 className="sub-title">{en ? 'Determining capacity' : 'การหา capacity'}</h3>
        <ul>
          <li>{en ? 'Other Sprint activities come out first. In 2 weeks that is about 2 days (planning, Review, Retrospective, refinement, Daily Scrum), leaving 8 days.' : 'ตัดกิจกรรมอื่นของ Sprint ก่อน 2 สัปดาห์ประมาณ 2 วัน (planning, Review, Retrospective, refinement, Daily Scrum) เหลือ 8 วัน'}</li>
          <li>{en ? 'Hours per day: you do not develop 8 hours (email, questions, the PO).' : 'ชั่วโมงต่อวัน: ไม่ได้พัฒนาเต็ม 8 ชั่วโมง (อีเมล คำถาม PO)'}</li>
          <li>{en ? 'Other commitments, and planned time off (sick leave you cannot know ahead).' : 'ความรับผิดชอบอื่น และวันลาที่รู้ล่วงหน้า (ลาป่วยรู้ไม่ได้)'}</li>
        </ul>
        <p>{en ? 'As a stack, from the bottom up:' : 'เป็นชั้น จากล่างขึ้นบน:'}</p>
        <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '4px', margin: '14px 0', maxWidth: '560px' }}>
          {[
            ['Other sprint activities: planning, review, retrospective, backlog grooming', 'var(--paper-alt)', 'var(--ink-soft)', 1],
            ['Other non-sprint commitments: support, maintenance, other projects', 'var(--paper-alt)', 'var(--ink-soft)', 1],
            ['Personal time off', 'var(--paper-alt)', 'var(--ink-soft)', 1],
            ['Capacity to work on product backlog items during this sprint', 'var(--orange-dark)', 'var(--card)', 2.5],
            ['Sprint buffer: for unplanned work', 'var(--orange-soft)', 'var(--orange-dark)', 1],
          ].map(([label, bg, fg, h]) => (
            <div key={label} style={{ background: bg, color: fg, border: '1px solid var(--orange)', borderRadius: '6px', padding: `${h * 8}px 12px`, fontSize: '.88rem', fontWeight: 600 }}>{label}</div>
          ))}
        </div>

        <div className="callout">
          <span className="tag" style={iconRow}><Gauge size={14} /> Sprint buffer</span>
          {en
            ? 'For unplanned work: a wrong estimate, a surprise (a pop quiz in another course), an unexpected problem. Estimate honestly and keep the buffer separate. Beginner teams use 40%. Better: use statistics from past Sprints, adjusting up or down.'
            : 'สำหรับงาน unplanned: ประเมินพลาด งานโผล่มา (pop quiz วิชาอื่น) ปัญหาที่ไม่คาด ประเมินตามจริงและแยก buffer ต่างหาก ทีมมือใหม่ใช้ 40% ที่ดีกว่าคือใช้สถิติจาก Sprint ก่อนๆ แล้วปรับขึ้นลง'}
        </div>

        <h3 className="sub-title">{en ? 'Capacity in effort-hours' : 'Capacity เป็น effort-hours'}</h3>
        <p>{en ? 'Formula: (days available minus days for other Scrum activities) times hours per day. Leave only matters on execution days. Jorge: (10 - 2) x 4 = 32 up to (10 - 2) x 7 = 56.' : 'สูตร: (วันที่ว่าง ลบ วันกิจกรรม Scrum อื่น) คูณ ชั่วโมงต่อวัน วันลามีผลเฉพาะวัน execution Jorge: (10 - 2) x 4 = 32 ถึง (10 - 2) x 7 = 56'}</p>
        <CapacityCalc en={en} />
        <div className="callout warn">
          <span className="tag" style={iconRow}><AlertTriangle size={14} /> {en ? 'Warning' : 'คำเตือน'}</span>
          {en ? 'Do not forget to consider unplanned work.' : 'อย่าลืมคำนึงถึงงานที่ไม่ได้วางแผน'}
        </div>

        <h3 className="sub-title">{en ? 'Another example: 5 members, 10 days' : 'อีกตัวอย่าง: 5 คน 10 วัน'}</h3>
        <p>{en ? 'Hours per person are given directly. A simplification: real life differs.' : 'ให้ชั่วโมงต่อคนมาตรงๆ เป็นการทำให้ง่าย ความจริงต่างออกไป'}</p>
        <p><strong>48 + 34 + 36 + 40 + 32 = 190 effort-hours</strong></p>
        <p>{en ? 'Beware an unfair split: one person giving 50 hours while two give 20 stops feeling fair.' : 'ระวังความไม่เป็นธรรม คนหนึ่งให้ 50 ชั่วโมงขณะอีกสองคนให้ 20 จะรู้สึกไม่แฟร์'}</p>
      </section>

      {/* 04 CONFIDENCE */}
      <section className="lesson" id="confidence">
        <div className="section-kicker"><span className="num">04</span><span className="line"></span></div>
        <h2 className="section-title">Acquire Confidence</h2>
        <p>{en ? 'Break each PBI into tasks and estimate hours honestly. The buffer absorbs the wrong ones.' : 'แตกแต่ละ PBI เป็น task และประเมินชั่วโมงตามจริง ให้ buffer รับส่วนที่พลาด'}</p>
        <ul>
          <li><strong>{en ? 'No task is more than eight hours' : 'ไม่มี task ใดเกินแปดชั่วโมง'}</strong>{en ? ' (some teams 4). Then the next Daily Scrum tells you if it is done. A long task hides trouble.' : ' (บางทีม 4) Daily Scrum ถัดไปก็บอกได้ว่าเสร็จหรือยัง task ยาวซ่อนปัญหาได้'}</li>
          <li>{en ? 'Break tasks down together. Others may see what you missed, which reduces unplanned work.' : 'แตก task ร่วมกันเป็นทีม คนอื่นอาจเห็นสิ่งที่เราไม่เห็น ลดงาน unplanned'}</li>
        </ul>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4 style={iconRow}><ListChecks size={18} /> {en ? 'Selecting PBIs' : 'การเลือก PBI'}</h4>
            <ul style={list}>
              <li>{en ? 'Pick in order, following the Sprint Goal.' : 'หยิบตามลำดับ ตาม Sprint Goal'}</li>
              <li><strong>"Don't start what you cannot finish."</strong>{en ? ' Back end alone cannot take feedback, front end alone shows mock data.' : ' back end อย่างเดียวเก็บฟีดแบ็กไม่ได้ front end อย่างเดียวโชว์แต่ข้อมูลปลอม'}</li>
              <li>{en ? 'Split the story smaller until it fits, or take something else you can finish.' : 'แตก story ให้เล็กจนพอดี หรือเลือกอย่างอื่นที่ทำเสร็จ'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><ShieldAlert size={18} /> {en ? 'Acquiring confidence' : 'การสร้างความมั่นใจ'}</h4>
            <ul style={list}>
              <li>{en ? 'The commitment must be appropriate and realistic.' : 'commitment ต้องเหมาะสมและเกิดขึ้นได้จริง'}</li>
              <li>{en ? 'Problems hide until you split into tasks, so splitting is design and just-in-time planning.' : 'ปัญหาซ่อนอยู่จนกว่าจะแตกเป็น task การแตกจึงเป็นการออกแบบและวางแผนแบบ just-in-time'}</li>
            </ul>
          </div>
        </div>
        <p>{en ? 'What if you cannot estimate it? Two cases:' : 'ถ้าประเมินไม่ได้ มีสองกรณี:'}</p>
        <ul>
          <li><strong>{en ? 'The details are unknown.' : 'ไม่รู้รายละเอียด'}</strong>{en ? ' Fine if the options barely change the effort. Not if they differ a lot, like getting payment data in real time or overnight.' : ' ไม่เป็นไรถ้าตัวเลือกไม่ทำให้ effort ต่างมาก แต่ถ้าต่างมาก เช่นข้อมูลชำระเงินแบบ real time หรือรอกลางคืน ก็ประเมินไม่ได้'}</li>
          <li><strong>{en ? 'It is technical and you have never done it.' : 'ทางเทคนิคและไม่เคยทำ'}</strong>{en ? ' You do not even know the tasks.' : ' ไม่รู้ด้วยซ้ำว่ามี task อะไร'}</li>
        </ul>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'Should you commit to it anyway?' : 'ควร commit ไปก่อนไหม'}</span>
          {en
            ? 'Normally no, that is hoping. Exception: you are confident it can be done. The fix for the rest is a Spike.'
            : 'โดยหลักการไม่ควร นั่นคือการลุ้น ข้อยกเว้น: มั่นใจว่าทำได้แน่ วิธีแก้ที่เหลือคือ Spike'}
        </div>

        <h3 className="sub-title">Spike</h3>
        <p>
          <Term en="Knowledge acquisition: study something to gain the knowledge, by building a prototype, a proof of concept (PoC), doing a study, or running an experiment."
                th="การหาความรู้: ศึกษาเพื่อให้ได้ความรู้ ด้วยการทำ prototype, proof of concept (PoC), การศึกษา หรือการทดลอง">
            A Spike
          </Term>
          {en ? ' gets the knowledge before you commit. It is written as its own PBI.' : ' ให้ความรู้ก่อน commit เขียนเป็น PBI ของตัวเอง'}
        </p>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4 style={iconRow}><Wrench size={18} /> Technical spike</h4>
            <p>{en ? 'Answers "how do we build this?". If you have done it before, no spike.' : 'ตอบว่าจะสร้างอย่างไร ถ้าเคยทำแล้วไม่ต้องมี spike'}</p>
            <ul style={list}>
              <li>How to display date/time in local timezone? Not showing US time to a US user just because the server is elsewhere.</li>
              <li>How to perform input validation of the 'email' field?</li>
              <li>How do we send reminders through LINE? Never done it, so build a PoC.</li>
              <li>How do we stop two patients taking the last slot at the same instant? <Term en="Two actions compete for the same resource at the same moment and the result depends on who wins." th="สองการกระทำแย่งทรัพยากรเดียวกันในเวลาเดียวกัน และผลขึ้นกับว่าใครชนะ">(Race Condition)</Term> PoC plus an experiment.</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><FlaskConical size={18} /> Functional spike</h4>
            <p>{en ? 'New this year. About how the system should behave. A requirement says "safe and easy to use": study how, such as keeping a token and deciding how long a session lasts (half a year on a locked phone, 30 minutes on a shared machine).' : 'ใหม่ปีนี้ เกี่ยวกับว่าระบบควรทำงานอย่างไร requirement บอก "ปลอดภัยและใช้งานง่าย" ต้องศึกษาว่าทำอย่างไร เช่นเก็บ token และกำหนดอายุ session (ครึ่งปีบนมือถือที่ล็อกเครื่อง 30 นาทีบนเครื่องสาธารณะ)'}</p>
            <ul style={list}>
              <li>{en ? 'How do we offer a cancelled slot to the waiting list without two patients both accepting it?' : 'จะเสนอ slot ที่ถูกยกเลิกให้คนในคิวรอโดยไม่ให้สองคนรับพร้อมกันได้อย่างไร'}</li>
            </ul>
          </div>
        </div>
        <div className="callout">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'When do you do a spike?' : 'ทำ spike เมื่อไร'}</span>
          {en
            ? 'Before the Sprint Planning for that work, so you still have time to change course. A spike in the same Sprint as the work does not count, since you already committed. In the integrated project: week 1 after the exam covers Sprint 1, and during Sprint 1 you take spike PBIs for Sprint 2.'
            : 'ก่อน Sprint Planning ของงานนั้น เพื่อให้ยังมีเวลาปรับทิศทาง spike ใน Sprint เดียวกับตัวงานไม่นับ เพราะ commit ไปแล้ว ใน integrated project: สัปดาห์แรกหลังสอบสำหรับ Sprint 1 และระหว่าง Sprint 1 หยิบ PBI spike สำหรับ Sprint 2'}
        </div>
      </section>

      {/* 05 FORECAST */}
      <section className="lesson" id="forecast">
        <div className="section-kicker"><span className="num">05</span><span className="line"></span></div>
        <h2 className="section-title">Capacity and Forecast</h2>
        <p>{en ? 'Put capacity and stories together. The hours are the slide\'s example.' : 'เอา capacity และ stories มารวมกัน ชั่วโมงคือตัวอย่างจากสไลด์'}</p>
        <ForecastPack en={en} />
        <p>{en ? 'Take stories in order and stop when the next would go over. 138 of 140 is tight, but acceptable since the unplanned part is already out.' : 'หยิบ story ตามลำดับแล้วหยุดเมื่อตัวถัดไปจะเกิน 138 จาก 140 ปริ่ม แต่ยอมรับได้เพราะหัก unplanned แล้ว'}</p>
        <p>{en ? 'Integrated project: the team commits within the first day. Work it out with numbers, at least 2 hours for a 1-week Sprint, not a gut feeling.' : 'integrated project: ทีม commit ภายในวันแรก คำนวณด้วยตัวเลข Sprint 1 สัปดาห์ใช้เวลาอย่างน้อย 2 ชั่วโมง ไม่ใช่ใช้ความรู้สึก'}</p>

        <h3 className="sub-title">{en ? 'Sample tasks for one story' : 'ตัวอย่าง task ของหนึ่ง story'}</h3>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th>Task</th><th>Hours</th></tr></thead>
            <tbody>{sampleTasks.map(([t, h]) => <tr key={t}><td>{t}</td><td>{h}</td></tr>)}</tbody>
          </table>
        </div>

        <h3 className="sub-title">Sprint Backlog example</h3>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th>Story points</th><th>Tasks (hours)</th><th>Effort-hours</th></tr></thead>
            <tbody>
              {sbExample.map(([sp, t, h]) => <tr key={t}><td><strong>{sp}</strong></td><td>{t}</td><td>{h}</td></tr>)}
              <tr><td><strong>Total: 21</strong></td><td></td><td><strong>150</strong></td></tr>
            </tbody>
          </table>
        </div>

        <h3 className="sub-title">VIEW-TASK-TABLE VIEW: {en ? 'main tasks' : 'main tasks'}</h3>
        <p>{en ? 'A PBI broken into tasks across the whole stack. In the project much of the design is given, the rest you do yourselves.' : 'PBI ที่แตกเป็น task ครบทั้ง stack ในโปรเจกต์ design ส่วนใหญ่ให้มาแล้ว ที่เหลือทำเอง'}</p>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {mainTasks.map(([tag, t]) => (
            <li key={tag + t} style={{ display: 'flex', gap: '10px', alignItems: 'baseline', padding: '3px 0' }}>
              <span style={chip}>{tag}</span><span>{t}</span>
            </li>
          ))}
        </ul>
        <h3 className="sub-title">VIEW-TASK-TABLE VIEW: sub tasks</h3>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>Front-end</h4>
            <ul style={list}>
              <li>config environments (<code>.env</code>) and routes</li>
              <li>create task listing component: html template, javascript, css style</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4>Back-end</h4>
            <ul style={list}>
              <li>create repository/DAO</li>
              <li>create entity class</li>
              <li>create REST controller: route pattern (request mapping), exception handling</li>
            </ul>
          </div>
        </div>
        <p>{en ? 'With experience none takes long. Without it, they take longer and integration may throw up problems.' : 'ถ้ามีประสบการณ์ไม่มีอันไหนนาน ถ้าไม่มีก็นานขึ้น และการ integrate อาจเจอปัญหา'}</p>
      </section>

      {/* 06 EXECUTION */}
      <section className="lesson" id="execution">
        <div className="section-kicker"><span className="num">06</span><span className="line"></span></div>
        <h2 className="section-title">Sprint Execution</h2>
        <p>
          {en
            ? 'The main part: the work to meet the Sprint Goal. A mini project with smaller scope and shorter time, but still incremental. The aim is a potentially shippable increment. What counts is value, not just finishing.'
            : 'ส่วนหลัก คืองานเพื่อบรรลุ Sprint Goal เหมือน mini project ที่ขอบเขตเล็กและเวลาสั้นลง แต่ยังต้อง incremental เป้าหมายคือ increment ที่พร้อม ship สิ่งที่ต้องการคือ value ไม่ใช่แค่ทำเสร็จ'}
          {' '}
          <Term en="Managing, monitoring and controlling the work, and when it gets stuck, deciding how to keep it moving. It comes from factories."
                th="การจัดการ ติดตาม และควบคุมงาน และเมื่อติดขัดก็ตัดสินใจว่าจะทำให้เดินต่ออย่างไร มาจากโรงงาน">
            Flow management
          </Term>
          {en ? ' is how.' : ' คือวิธีทำ'}
        </p>

        <h3 className="sub-title">{en ? 'Flow management: car assembly' : 'Flow management: ประกอบรถ'}</h3>
        <p>{en ? 'A team has several cars to build, like several PBIs. Three ways to split the work:' : 'ทีมมีรถหลายคันให้ประกอบ เหมือนหลาย PBI มีสามวิธีแบ่งงาน:'}</p>
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card">
            <h4>1. {en ? 'Own car' : 'คนละคัน'}</h4>
            <CarOption kind="own" en={en} />
            <p>{en ? 'No coordination, but someone slow may not finish, which costs value.' : 'ไม่ต้องประสานงาน แต่ถ้าใครช้าอาจทำไม่เสร็จ กระทบ value'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4 style={iconRow}><Swords size={18} /> 2. {en ? 'Same car' : 'คันเดียวกัน'}</h4>
            <CarOption kind="same" en={en} />
            <p>{en ? 'Everyone works on one car, then the next. The rugby scrum, and the answer for Scrum.' : 'ทุกคนทำรถคันเดียว เสร็จแล้วค่อยคันถัดไป นี่คือ rugby scrum และเป็นคำตอบของ Scrum'}</p>
          </div>
          <div className="compare-card">
            <h4>3. Pipeline</h4>
            <CarOption kind="pipe" en={en} />
            <p>{en ? 'Fixed parts per person. Back end is hardest, the others finish and rest. A handoff, close to waterfall.' : 'แต่ละคนมีส่วนตายตัว back end ยากสุด คนอื่นเสร็จแล้วพัก เป็น handoff ใกล้เคียง waterfall'}</p>
          </div>
        </div>
        <p>{en ? 'Students mostly did option 3. It hurts learning: the back-end person finds the back-end exam easy, the front-end person finds it hard. The advice: build T-shaped skills, and help with everything.' : 'นักศึกษาส่วนใหญ่ทำแบบ 3 กระทบการเรียนรู้ คนทำ back end สอบ back end ง่าย คนทำ front end สอบยาก คำแนะนำ: สร้างทักษะ T-shaped และช่วยทุกส่วน'}</p>

        <h3 className="sub-title">{en ? 'How to organize task work' : 'จัดการงานอย่างไร'}</h3>
        <div className="callout warn">
          <span className="tag" style={iconRow}><AlertTriangle size={14} /> {en ? 'Mini waterfall is a bad idea' : 'Mini waterfall เป็นความคิดที่ไม่ดี'}</span>
          <WaterfallVsSlices en={en} />
          {en
            ? 'Analyse all PBIs, design all, code all, then test all, and time runs out with no PBI passing the Definition of Done. Best case: all 3 pass. Next best: the 2 highest-value pass. Mini waterfall can give you zero.'
            : 'วิเคราะห์ทุก PBI ออกแบบทั้งหมด เขียนทั้งหมด แล้วทดสอบทั้งหมด พอหมดเวลาไม่มี PBI ผ่าน Definition of Done ดีสุดคือผ่านทั้ง 3 รองลงมาคือผ่าน 2 อันที่ value สูงสุด mini waterfall อาจได้ศูนย์'}
        </div>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4>{en ? 'Role-focused thinking' : 'คิดแบบยึดบทบาท'}</h4>
            <p>{en ? 'The front end races through PBI 1, 2, 3 while the back end is still on PBI 1, so only one can be delivered. Or testers are slower, and work piles up waiting.' : 'front end ทำ PBI 1, 2, 3 เร็ว back end ยังอยู่ที่ PBI 1 ส่งมอบได้แค่หนึ่ง หรือ tester ช้ากว่า งานค้างสะสม'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4>{en ? 'Value-delivery-focused thinking' : 'คิดแบบมุ่งส่งมอบคุณค่า'}</h4>
            <p>{en ? 'Like a factory: one product at a time, as fast as you can.' : 'เหมือนโรงงาน ผลิตทีละชิ้นให้เร็วที่สุด'}</p>
            <ul style={list}>
              <li>{en ? 'Cut the time each item sits in the system.' : 'ลดเวลาที่แต่ละชิ้นค้างอยู่ในระบบ'}</li>
              <li>{en ? 'Cut handoffs (finish, tester fails it, fix, hand off again).' : 'ลด handoff (ทำเสร็จ tester ตีกลับ แก้ ส่งอีก)'}</li>
              <li>{en ? 'Maximize total value: the number of PBIs completed.' : 'เพิ่มคุณค่ารวมให้สูงสุด คือจำนวน PBI ที่เสร็จ'}</li>
            </ul>
          </div>
        </div>

        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4 style={iconRow}><Users size={18} /> Swarming</h4>
            <p>
              {en ? 'With capacity left, do not pick up a new item. Find unfinished work and help finish it. Needs a ' : 'เมื่อมี capacity เหลือ อย่าหยิบงานใหม่ ไปช่วยงานที่ยังไม่เสร็จ ต้องมี '}
              <strong>Musketeer attitude</strong>
              {en ? ' and ' : ' และ '}
              <Term en="Deep skill in one area (the vertical bar) plus broad ability across other areas (the horizontal bar)."
                    th="ทักษะลึกในด้านหนึ่ง (เส้นตั้ง) บวกความสามารถกว้างในด้านอื่น (เส้นนอน)">
                T-shaped skills
              </Term>.
            </p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Workflow size={18} /> Pair programming</h4>
            <p>{en ? 'An XP practice the lecturer encourages. Extreme: only one person types and the other directs. Common: one writes code while the other reviews, or writes the test script. Debugging often takes longer than writing.' : 'แนวปฏิบัติจาก XP ที่อาจารย์ส่งเสริม แบบสุดโต่ง: คนหนึ่งพิมพ์ อีกคนสั่ง แบบทั่วไป: คนหนึ่งเขียน อีกคนรีวิวหรือเขียน test script debug มักนานกว่าเขียน'}</p>
            <ul style={list}>
              <li>{en ? 'Write, test, fix in a quick cycle.' : 'เขียน ทดสอบ แก้ วนเป็นรอบเร็ว'}</li>
              <li>{en ? 'Also for learning: pair someone who can with someone who cannot, even triple programming.' : 'ใช้เรียนรู้ด้วย จับคนที่ทำได้กับคนที่ทำไม่ได้ แม้แต่ triple programming'}</li>
              <li>{en ? 'Fast feedback: you see right away if it passes.' : 'ฟาสต์ฟีดแบ็ก เห็นทันทีว่าผ่านไหม'}</li>
            </ul>
          </div>
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'What if the Sprint work finishes early?' : 'ถ้างาน Sprint เสร็จก่อนเวลา'}</span>
          {en
            ? 'Pick up the next important item after talking to the PO, only something you can finish, or take a spike for the next Sprint. Do not open the next Sprint early, it shakes the flow and schedule.'
            : 'หยิบงานสำคัญถัดไปหลังคุยกับ PO เฉพาะที่ทำเสร็จได้ หรือทำ spike สำหรับ Sprint ถัดไป อย่าเปิด Sprint ถัดไปก่อนเวลา flow และกำหนดการจะรวน'}
        </div>
      </section>

      {/* 07 BOARD + DAILY */}
      <section className="lesson" id="board">
        <div className="section-kicker"><span className="num">07</span><span className="line"></span></div>
        <h2 className="section-title">Task Board & Daily Scrum</h2>
        <p>{en ? 'Tasks live on a task board (INT142 used GitHub Projects; also JIRA, Trello, ClickUp, Monday). The point is the status: To do, Doing, Done.' : 'task เก็บในบอร์ดงาน (INT142 ใช้ GitHub Projects มี JIRA, Trello, ClickUp, Monday ด้วย) ประเด็นคือสถานะ: To do, Doing, Done'}</p>
        <TaskBoard rows={board} en={en} />
        <p>{en ? 'Moving a task creates transparency: teammates see what is taken and what is free to help with.' : 'การย้าย task สร้าง transparency เพื่อนเห็นว่าอะไรมีคนทำและอะไรว่างให้ช่วย'}</p>

        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>{en ? 'Task card' : 'Task card'}</h4>
            <p style={{ fontWeight: 600, color: 'var(--ink)' }}>Create API "Login"</p>
            <ul style={list}>
              <li><strong>Who:</strong> {en ? 'who does it' : 'ใครทำ'}</li>
              <li><strong>Est.:</strong> 3 Hrs</li>
              <li><strong>Actual:</strong> {en ? 'time actually spent' : 'เวลาที่ใช้จริง'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4>{en ? 'Board guideline' : 'แนวทางใช้ board'}</h4>
            <ul style={list}>
              <li>{en ? 'At least three statuses: To do, Doing, Done.' : 'อย่างน้อยสามสถานะ: To do, Doing, Done'}</li>
              <li>{en ? 'Assign members, more than one if you work together.' : 'มอบหมายสมาชิก มากกว่าหนึ่งคนถ้าทำด้วยกัน'}</li>
              <li>{en ? 'Update as you go. Jumping from To do to Done at the end lets teammates pick up the same task.' : 'อัปเดตระหว่างทำ กระโดดจาก To do ไป Done ตอนท้ายทำให้เพื่อนหยิบ task เดียวกัน'}</li>
              <li>{en ? 'Attach related artefacts, like a database schema.' : 'แนบ artefact ที่เกี่ยวข้อง เช่น database schema'}</li>
              <li>{en ? 'Integrated project: a GitHub project is required, since 40+ teams makes checking easy that way.' : 'integrated project: ต้องใช้ GitHub project เพราะมีกว่า 40 ทีม ตรวจสอบง่าย'}</li>
            </ul>
          </div>
        </div>

        <h3 className="sub-title">GitHub Project example</h3>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th>#</th><th>Title</th><th>Assignee</th><th>Status</th></tr></thead>
            <tbody>
              {[
                [1, "Create a repository named 'int142-class10' from the class template", 'olarn-roj', 'Done'],
                [2, "Link 'int142-class10' to this project", 'olarn-roj', 'Done'],
                [3, 'Add a friend as collaborator to this repository #1', 'olarn-roj', 'Todo'],
                [4, 'Discuss the workflow #2', '', 'Todo'],
                [5, 'Fix calculateSum.js #3', '', 'Todo'],
                [6, 'Fix findMax.js #4', '', 'Todo'],
              ].map(r => <tr key={r[0]}>{r.map((c, i) => <td key={i}>{c || <em style={{ color: 'var(--ink-soft)' }}>none</em>}</td>)}</tr>)}
            </tbody>
          </table>
        </div>

        <h3 className="sub-title">Daily Scrum</h3>
        <p>
          {en
            ? 'Inspect the flow and adapt it if needed. Everyone syncs on what the others do, at least once a day. Each person says what blocks them and the team decides what to do. If a friend is stuck, go help. A few people solve a stuck problem better than each fighting alone.'
            : 'inspect flow และ adapt ถ้าจำเป็น ทุกคน sync ว่าคนอื่นทำอะไร อย่างน้อยวันละครั้ง แต่ละคนบอกว่าติดอะไรแล้วทีมตัดสินใจ ถ้าเพื่อนติดก็ไปช่วย หลายคนแก้ปัญหาที่ติดได้ดีกว่าต่างคนต่างสู้'}
        </p>
        <div className="compare-card">
          <h4>{en ? 'Each member answers in turn' : 'สมาชิกแต่ละคนตอบตามลำดับ'}</h4>
          <ol style={{ ...list, fontSize: '.92rem' }}>
            {dailyQs.map(([k, q, th]) => <li key={k}>{q}{!en && <span style={{ display: 'block', fontSize: '.82rem' }}>{th}</span>}</li>)}
          </ol>
        </div>
        <ul>
          <li>{en ? 'The first three are mandatory in the integrated project. The Scrum Guide does not fix the questions.' : 'สามข้อแรกเป็นข้อบังคับใน integrated project Scrum Guide ไม่ได้กำหนดคำถาม'}</li>
          <li>{en ? 'Question 3: your problem may relate to a friend, like a commit that changed your code. Say it.' : 'ข้อ 3: ปัญหาอาจเกี่ยวกับเพื่อน เช่น commit ที่แก้โค้ดเรา ต้องพูดออกมา'}</li>
          <li>{en ? 'Questions 4 and 5 are team level: unplanned work found, and things learned.' : 'ข้อ 4 และ 5 ระดับทีม: พบงาน unplanned และสิ่งที่เรียนรู้'}</li>
        </ul>
        <div className="callout warn">
          <span className="tag" style={iconRow}><ShieldAlert size={14} /> {en ? 'Slide inconsistency' : 'ตัวเลขในสไลด์ไม่ตรงกัน'}</span>
          {en
            ? 'The slide lists 5 questions but its guideline says "3 questions" or "3 rounds". Per the lecturer, 3 are mandatory in the integrated project.'
            : 'สไลด์ระบุ 5 คำถาม แต่ guideline บอก "3 คำถาม" หรือ "3 รอบ" อาจารย์บอกว่า 3 ข้อเป็นข้อบังคับใน integrated project'}
        </div>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>{en ? 'Guideline' : 'แนวทาง'}</h4>
            <ul style={list}>
              <li>{en ? 'Short. The lecturer timeboxes it to 5 minutes. Not for solving problems: say what you will do and meet after.' : 'สั้น อาจารย์ timebox 5 นาที ไม่ใช่ที่แก้ปัญหา บอกว่าจะทำอย่างไรแล้วนัดคุยหลังจากนั้น'}</li>
              <li>{en ? 'One question at a time with everyone, or one person answers all, as the team agrees.' : 'ไล่ทีละคำถามกับทุกคน หรือคนเดียวตอบทุกคำถาม แล้วแต่ทีมตกลง'}</li>
              <li>{en ? 'Same time and place. Do not wait until work is finished.' : 'เวลาและสถานที่เดิม ไม่ต้องรอให้งานเสร็จ'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4>{en ? 'A side benefit' : 'ผลพลอยได้'}</h4>
            <p>
              {en ? 'It exposes someone quietly not working, like a 4-hour task still open after 2 days. The point is progress and problems raised, not catching people out. Compare ' : 'เห็นคนที่เงียบๆ ไม่ได้ทำงาน เช่น task 4 ชั่วโมงที่ค้างสองวัน จุดประสงค์คือให้งานก้าวหน้าและปัญหาถูกยกขึ้นมา ไม่ใช่จับผิด เทียบกับ '}
              <Term en="A team member putting in less effort because others are working."
                    th="สมาชิกทีมที่ออกแรงน้อยลงเพราะคนอื่นกำลังทำงานอยู่">
                social loafing
              </Term>
              {en ? ' from Class 1.' : ' จากคลาส 1'}
            </p>
            <p style={{ marginTop: '8px' }}>{en ? 'Quiz point: the Daily Scrum is for syncing and transparency. Solving problems goes after it.' : 'ประเด็นควิซ: Daily Scrum คือซิงค์และสร้าง transparency การแก้ปัญหาทำหลังจากนั้น'}</p>
          </div>
        </div>
        <p>{en ? 'Review and Retrospective were not taught in detail this year. Retrospective helps beginner teams a lot.' : 'ปีนี้ไม่ได้สอน Review และ Retrospective ละเอียด Retrospective ช่วยทีมมือใหม่ได้มาก'}</p>
      </section>

      {/* 08 DEBT */}
      <section className="lesson" id="debt">
        <div className="section-kicker"><span className="num">08</span><span className="line"></span></div>
        <h2 className="section-title">Technical Debt</h2>
        <div className="callout">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'What the lecturer said (start of Class 5)' : 'ที่อาจารย์อธิบาย (ต้นคลาส 5)'}</span>
          {en
            ? 'Not unfinished work: work finished faster, but not as well. It is about quality, not correctness (code that misses the requirement). Example: an algorithm that could take under 1 second takes 5. Like a house built with thinner steel: fine until someone builds an extension and it collapses.'
            : 'ไม่ใช่งานไม่เสร็จ แต่เสร็จเร็วขึ้นด้วยงานที่ไม่ค่อยดี เกี่ยวกับคุณภาพ ไม่ใช่ correctness (โค้ดที่ไม่ตรง requirement) ตัวอย่าง: algorithm ที่ควรใช้ไม่ถึง 1 วินาที ใช้ 5 วินาที เหมือนบ้านที่ใช้เหล็กบางลง อยู่ได้จนมีคนต่อเติมแล้วถล่ม'}
        </div>
        <p>
          {en
            ? 'Why take it on? Fast feedback. A PBI that misses the Definition of Done cannot be shown in the Review. Shipping with weaker internal quality can be worth it, like borrowing to invest, if you pay it back. Fix it in the next Sprint, right away, or it piles up. Do it when needed, not out of habit. A Sprint with none is not a failure.'
            : 'ทำไมยอมสร้าง fast feedback PBI ที่ไม่ผ่าน Definition of Done เอาไปโชว์ใน Review ไม่ได้ การส่งมอบด้วยคุณภาพภายในที่ยังไม่ดีอาจคุ้ม เหมือนกู้มาลงทุนถ้าจ่ายคืน แก้ใน Sprint ถัดไปทันที ไม่งั้นสะสม ทำเมื่อจำเป็น ไม่ใช่เพราะนิสัย Sprint ที่ไม่มี ไม่ได้แปลว่าพลาด'}
        </p>
        <div className="callout">
          <span className="tag" style={iconRow}><Quote size={14} /> Ward Cunningham, 1992</span>
          "Shipping first time code is like going into debt. A little debt speeds development so long as it is paid back promptly with a rewrite. The danger occurs when the debt is not repaid. Every minute spent on not-quite-right code counts as interest on that debt. Entire engineering organizations can be brought to a stand-still under the debt load of an unconsolidated implementation."
        </div>
        <p>
          {en
            ? 'The meaning has widened to any known-bad shortcut taken to deliver on time. The lecturer counts skipped testing and missing exception handling too, since they cause faults later.'
            : 'ความหมายกว้างขึ้นเป็นทางลัดที่รู้ว่าไม่ดีแต่ทำเพื่อส่งทัน อาจารย์นับการทดสอบไม่ครบและไม่จัด exception ด้วย เพราะทำให้เกิด fault ภายหลัง'}
        </p>
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card"><h4 style={iconRow}><Layers size={18} /> Unfit (bad) design</h4><p>{en ? 'A design that once made sense but no longer does.' : 'การออกแบบที่เคยเหมาะสมแต่ไม่เหมาะอีกต่อไป'}</p></div>
          <div className="compare-card"><h4 style={iconRow}><Bug size={18} /> Defect</h4><p>{en ? 'Known problems we have not invested time in removing.' : 'ปัญหาที่รู้แต่ยังไม่ได้ลงทุนเวลาแก้'}</p></div>
          <div className="compare-card"><h4 style={iconRow}><FlaskConical size={18} /> Insufficient test coverage</h4><p>{en ? 'Areas we know need more testing but get none.' : 'ส่วนที่รู้ว่าควรทดสอบเพิ่มแต่ไม่ได้ทำ'}</p></div>
        </div>
        <h3 className="sub-title">{en ? 'Examples' : 'ตัวอย่าง'}</h3>
        <ul>
          <li>Bad variable names (a, i): hurts readability</li>
          <li>Hard-coding URL in the code: when the backend URL changes you must search and replace, and missing one causes a fault</li>
          <li>
            Set <Term en="Cross-Origin Resource Sharing: a browser rule about which other origins may call your API." th="Cross-Origin Resource Sharing: กฎของเบราว์เซอร์ว่า origin อื่นใดเรียก API ของคุณได้บ้าง">CORS</Term> to allow all
          </li>
          <li>API returns unneeded data: a security and privacy issue, which a DTO fixes</li>
          <li>No exception handling</li>
          <li>Run front-end with node.js in production environment</li>
        </ul>
        <div className="callout tip">
          <span className="tag" style={iconRow}><Hammer size={14} /> Code refactoring</span>
          {en
            ? 'Restructure existing code without changing its external behavior, to improve design and structure and remove technical debt. Examples: rename variables, extract a common function, move hard-coded URLs into config. Run regression tests afterward.'
            : 'จัดโครงสร้างโค้ดเดิมใหม่โดยไม่เปลี่ยนพฤติกรรมภายนอก เพื่อปรับปรุงการออกแบบและล้าง technical debt ตัวอย่าง: เปลี่ยนชื่อตัวแปร ดึง common function ย้าย URL ไป config แล้วทำ regression test'}
        </div>
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {en ? 'Recap' : 'สรุป'}</span>
          <ul>
            <li><strong>The Sprint:</strong> {en ? 'timeboxed, consistent, back to back, with a Sprint Goal.' : 'timebox, ความยาวคงที่, ต่อเนื่อง, มี Sprint Goal'}</li>
            <li><strong>Sprint Planning:</strong> {en ? 'Why / What / How, Definition of Done, acceptance criteria, capacity, spikes, forecast.' : 'Why / What / How, Definition of Done, acceptance criteria, capacity, spikes, forecast'}</li>
            <li><strong>Sprint Execution:</strong> {en ? 'flow management, swarming, pair programming, task board, Daily Scrum, technical debt.' : 'flow management, swarming, pair programming, task board, Daily Scrum, technical debt'}</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
