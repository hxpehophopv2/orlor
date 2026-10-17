import React, { useEffect, useRef } from 'react';
import { useI18n } from '../context/I18nContext';
import { GameTimeline, SprintCalendar, MultilevelPlan, BacklogPull, FeatureTasks } from '../components/INT144Visuals';
import {
  Users, Quote, FileText, Flag, Play, CheckCircle2, UserCheck, Hammer, Compass, ClipboardList,
  ListOrdered, Clock, Eye, MessageSquare, RefreshCw, ShieldAlert, AlertTriangle, Target, Layers,
} from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

export default function INT144_Class2() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const mainRef = useRef(null);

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

  const levels = [
    ['Strategy', 'ทิศทางระดับสูงสุดขององค์กร', 'Highest-level direction of the organization.'],
    ['Portfolio', 'เลือกว่าจะลงทุนในผลิตภัณฑ์ใด', 'Deciding which products to invest in.'],
    ['Product', 'ภาพใหญ่ของผลิตภัณฑ์ มีกี่ release', 'The big picture of the product, and how many releases.'],
    ['Release', 'แต่ละ release มีฟีเจอร์อะไร สมดุลระหว่าง Scope, Date และ Budget', 'Which features go in each release. Balances Scope, Date and Budget.'],
    ['Sprint', 'เลือก backlog item เข้า Sprint แล้วแตกเป็น task', 'Pick backlog items for the Sprint and break them into tasks.'],
    ['Daily', 'Inspect and Adapt ทุกวันผ่าน Daily Scrum', 'Inspect and adapt every day through the Daily Scrum.'],
  ];

  const flow = [
    'Product Backlog refinement', 'Sprint Planning', 'Sprint Backlog', 'Sprint Execution + Daily Scrum',
    'Increment', 'Sprint Review', 'Sprint Retrospective',
  ];

  const inspect = [
    ['Sprint Planning (Part I and II)', ['Product Backlog', 'Actionable improvement from Retrospective', 'Definition of Done'], ['Sprint Goal', 'Sprint Backlog', 'Project Plan / Release Plan']],
    ['Daily Scrum', ['Progress toward Sprint Goal'], ['Sprint Backlog']],
    ['Product Backlog Refinement', ['Product Increment', 'Product Backlog', 'Market-Business Conditions'], ['Product Backlog', 'Project Plan / Release Plan']],
    ['Sprint Review', ['Product Increment', 'Product Backlog', 'Market-Business Conditions'], ['Product Backlog', 'Project Plan / Release Plan']],
    ['Sprint Retrospective', ['Product', 'Process', 'People Skills', 'Tools', 'Relationships (internal and external)'], ['Actionable improvements']],
  ];

  const timebox = [
    ['Sprint Planning Part I', '1st day', '4 hours', '3 hours', '2 hours', '1 hour'],
    ['Sprint Planning Part II', '1st day', '4 hours', '3 hours', '2 hours', '1 hour'],
    ['Daily Scrum', 'Every day', '15 minutes', '15 minutes', '15 minutes', '15 minutes'],
    ['Product Backlog Refinement', 'Must define', '16 hours', '12 hours', '8 hours', '4 hours'],
    ['Sprint Review', 'Last day', '4 hours', '3 hours', '2 hours', '1 hour'],
    ['Sprint Retrospective', 'Last day', '4 hours', '3 hours', '2 hours', '1 hour'],
  ];

  const sprintBacklog = [
    ['8', 'Code the UI (7), Automate tests (8), Create DB schema (6), HTML mockup (10), Icon art (8), Audio recording (6)', '45'],
    ['5', 'Add error logging (12), Create icons (8), Buffer test (5), Code UI (7), Automate tests (8)', '40'],
    ['5', 'Install graphics lib (8), Automate tests (6), Refactor (5), Insert list widget (4), Performance tuning (8), DB migration (6)', '37'],
    ['3', 'Animate character (9), Update icons (8), Overflow test (6), Update CSS (5)', '28'],
  ];

  return (
    <main ref={mainRef} className="int144-theme">
      {/* HERO */}
      <div className="hero">
        <span className="eyebrow-badge">INT144 · Agile Software Development</span>
        <h1>Scrum Overview</h1>
        <p className="lede">
          {en
            ? 'The big picture of Scrum: three phases, the team, planning, and the events in a Sprint.'
            : 'ภาพรวมของ Scrum: สาม phase ทีม การวางแผน และ events ใน Sprint'}
        </p>
        <div className="hero-chips">
          <a className="hero-chip" href="#review">Review</a>
          <a className="hero-chip" href="#phases">Scrum Phases</a>
          <a className="hero-chip" href="#team">Scrum Team</a>
          <a className="hero-chip" href="#planning">Planning Principles</a>
          <a className="hero-chip" href="#backlogs">Backlogs</a>
          <a className="hero-chip" href="#events">Scrum Events</a>
          <a className="hero-chip" href="#inspect">Inspect & Adapt</a>
        </div>
      </div>

      {/* 01 REVIEW */}
      <section className="lesson" id="review">
        <div className="section-kicker"><span className="num">01</span><span className="line"></span></div>
        <h2 className="section-title">Review: Key Concepts of Scrum</h2>
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {en ? 'From Class 1' : 'จากคลาส 1'}</span>
          <ul>
            <li>
              <strong>Scrum</strong>
              {en ? ' is a ' : ' เป็น framework '}
              <Term en="Every activity in Scrum gets a planned length of time, and if it runs over, the time is not extended."
                    th="ทุกกิจกรรมใน Scrum มีเวลาที่วางไว้ และถ้าเกินเวลาก็ไม่ขยายให้">
                timebox-based
              </Term>
              {en ? ' framework for project management.' : ' สำหรับบริหารโครงการ'}
            </li>
            <li>
              {en ? 'It assumes software development is ' : 'มองว่าการพัฒนาซอฟต์แวร์เป็นเรื่อง '}
              <Term en="Complex means you cannot predict the result. If the work is not complex, you do not need Scrum."
                    th="complex คือคาดเดาผลลัพธ์ไม่ได้ ถ้างานไม่ complex ก็ไม่จำเป็นต้องใช้ Scrum">
                complex
              </Term>
              {en ? ', so it uses empirical process control: experiment, observe, learn, repeat.' : ' จึงใช้ empirical process control: ลอง สังเกต เรียนรู้ ทำซ้ำ'}
            </li>
            <li><strong>Transparency</strong>{en ? ': everyone sees and understands the same thing.' : ': ทุกคนเห็นและเข้าใจตรงกัน'}</li>
            <li><strong>Inspect</strong>{en ? ': find the gap between what we want and what we got.' : ': หา gap ระหว่างสิ่งที่ต้องการกับสิ่งที่ได้'}</li>
            <li><strong>Adapt</strong>{en ? ': act to improve when the result does not match.' : ': ลงมือปรับให้ดีขึ้นเมื่อผลไม่ตรง'}</li>
          </ul>
        </div>
      </section>

      {/* 02 PHASES */}
      <section className="lesson" id="phases">
        <div className="section-kicker"><span className="num">02</span><span className="line"></span></div>
        <h2 className="section-title">Scrum Phases</h2>
        <p>
          {en
            ? 'Named like a game, because Scrum comes from rugby. The game is the Sprint (1 to 4 weeks). Before it you plan, after it you wrap up.'
            : 'ตั้งชื่อเหมือนเกม เพราะ Scrum มาจากรักบี้ ตัวเกมคือ Sprint (1 ถึง 4 สัปดาห์) ก่อนเกมวางแผน หลังเกมปิดงาน'}
        </p>
        <GameTimeline en={en} />
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card">
            <h4 style={iconRow}><Flag size={18} /> PRE-GAME</h4>
            <p><strong>Planning & System Architecture</strong></p>
            <p style={{ marginTop: '6px' }}>
              <Term en="A process that is already clear. The knowledge of how to do it is explicit, so there is nothing new to learn along the way."
                    th="กระบวนการที่ชัดเจนอยู่แล้ว ความรู้ว่าต้องทำอย่างไรเป็นแบบ explicit จึงไม่ต้องเรียนรู้อะไรเพิ่มระหว่างทาง">
                Defined processes
              </Term>
            </p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4 style={iconRow}><Play size={18} /> GAME</h4>
            <p><strong>Sprints:</strong> Develop, Wrap, Review, Adjust, repeated</p>
            <p style={{ marginTop: '6px' }}>
              <Term en="Control by experiment. You use what you learned from doing the work in the next round."
                    th="ควบคุมด้วยการทดลอง เอาสิ่งที่เรียนรู้จากการทำงานไปใช้ในรอบถัดไป">
                Empirical process
              </Term>
            </p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><CheckCircle2 size={18} /> POST-GAME</h4>
            <p><strong>Closure</strong></p>
            <p style={{ marginTop: '6px' }}>Defined processes</p>
          </div>
        </div>

        <h3 className="sub-title">Defined vs Empirical</h3>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4>Planning and Closure</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'Processes, inputs and outputs are well defined.' : 'กระบวนการ input และ output ชัดเจน'}</li>
              <li>{en ? 'Mostly a linear flow.' : 'ไหลเป็นเส้นตรงเป็นหลัก'}</li>
            </ul>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4>Sprint phase</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>
                {en ? 'Treated as a ' : 'มองเป็น '}
                <Term en="Something you cannot see inside. You do not touch the process inside, you control it from outside by looking at the result."
                      th="สิ่งที่มองเข้าไปข้างในไม่ได้ เราไม่แตะกระบวนการข้างใน แต่ควบคุมจากภายนอกโดยดูที่ผลลัพธ์">
                  black box
                </Term>
                {en ? ' and controlled from outside.' : ' และควบคุมจากภายนอก'}
              </li>
              <li>{en ? 'Controls, including risk management, are built in through the Scrum activities.' : 'การควบคุม รวมถึง risk management อยู่ในกิจกรรมของ Scrum'}</li>
            </ul>
          </div>
        </div>
        <div className="callout">
          <span className="tag" style={iconRow}><ShieldAlert size={14} /> {en ? 'Why control from outside at all' : 'ทำไมต้องควบคุมจากภายนอก'}</span>
          {en
            ? 'Ask a team for a printer with no control and it may build a weapon. Too much control kills creativity. So control the result, not the way.'
            : 'ขอเครื่องพิมพ์โดยไม่ควบคุม ทีมอาจทำอาวุธ ควบคุมมากไปก็ฆ่าความคิดสร้างสรรค์ จึงควบคุมที่ผลลัพธ์ ไม่ใช่วิธี'}
        </div>

        <h3 className="sub-title">{en ? 'What happens in each phase' : 'แต่ละ phase ทำอะไร'}</h3>
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card">
            <h4>Pregame: Planning</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'Define the team and the skills it needs.' : 'กำหนดทีมและทักษะที่ต้องมี'}</li>
              <li>{en ? 'Build the backlog (features) and define the releases.' : 'จัดทำ backlog (ฟีเจอร์) และกำหนด release'}</li>
              <li>{en ? 'Estimate effort and cost, mainly labor.' : 'ประเมินแรงงานและต้นทุน หลักคือค่าแรง'}</li>
              <li>{en ? 'Assess risk. Scrum has no separate risk activity.' : 'ประเมินความเสี่ยง Scrum ไม่มีกิจกรรมความเสี่ยงแยก'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4>Pregame: Architecture</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'Domain analysis and high-level design only. Frame first, detail later.' : 'domain analysis และ high-level design เท่านั้น วางโครงก่อนรายละเอียด'}</li>
              <li>{en ? 'Prepare infrastructure: repository, server, users, GitHub token. Some call this Sprint 0.' : 'เตรียม infrastructure: repository, เซิร์ฟเวอร์, user, GitHub token บางที่เรียก Sprint 0'}</li>
              <li>{en ? 'Integrated project: week 11 is pregame, development starts week 12.' : 'integrated project: สัปดาห์ 11 เป็น pregame เริ่มพัฒนาสัปดาห์ 12'}</li>
            </ul>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4>Game: Development Sprints</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'Each Sprint builds an increment on top of what exists.' : 'แต่ละ Sprint สร้าง increment ต่อจากของเดิม'}</li>
              <li>{en ? 'Short repeated cycles give faster results and feedback.' : 'รอบสั้นซ้ำๆ ได้ผลและฟีดแบ็กเร็ว'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4>Postgame: Closure</h4>
            <p>{en ? 'Prepare for release. Deciding to release is not ours, preparing is:' : 'เตรียมพร้อมสำหรับ release การตัดสินใจ release ไม่ใช่ของเรา แต่การเตรียมเป็นของเรา:'}</p>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>Integration</li>
              <li>{en ? 'System and product testing' : 'System testing และ product testing'}</li>
              <li>{en ? 'User documentation (user and installation manuals)' : 'User documentation (user และ installation manual)'}</li>
              <li>{en ? 'Training material. Who pays depends on the contract.' : 'Training material ใครจ่ายขึ้นกับสัญญา'}</li>
              <li>{en ? 'Marketing material, if used outside the organization' : 'Marketing material ถ้าใช้กับคนนอกองค์กร'}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 03 TEAM */}
      <section className="lesson" id="team">
        <div className="section-kicker"><span className="num">03</span><span className="line"></span></div>
        <h2 className="section-title">Scrum Team</h2>
        <p>
          {en
            ? 'Teamwork is central to Agile and Scrum. First, two words that are easy to mix up.'
            : 'การทำงานเป็นทีมสำคัญมากใน Agile และ Scrum ก่อนอื่นมีสองคำที่สับสนกันง่าย'}
        </p>

        <h3 className="sub-title">Responsibility vs Accountability</h3>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4 style={iconRow}><ClipboardList size={18} /> Responsibility</h4>
            <p>{en ? 'Duty: the task you must do. Used when splitting work among friends.' : 'หน้าที่: task ที่ต้องทำ ใช้ตอนแบ่งงานกับเพื่อน'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4 style={iconRow}><UserCheck size={18} /> Accountability</h4>
            <p>{en ? 'Ownership of the outcome, praise or blame. A child crashes the car: the child is at fault, the parent who let them drive is accountable too.' : 'ความเป็นเจ้าของผลลัพธ์ ทั้งคำชมและการตำหนิ เด็กขับรถชน เด็กผิด แต่ผู้ปกครองที่ให้ขับก็ accountable ด้วย'}</p>
          </div>
        </div>
        <ul>
          <li>{en ? 'Accountability matters more. Without it nobody feels the consequence.' : 'accountability สำคัญกว่า ถ้าไม่มีคนจะไม่รู้สึกถึงผลที่ตามมา'}</li>
          <li>{en ? 'The person who does the work and the person accountable can differ.' : 'คนทำงานกับคนที่รับผิดอาจเป็นคนละคน'}</li>
          <li>{en ? 'In a team it can be shared: one weak presenter affects everyone.' : 'ในทีมแบ่งกันได้ คนนำเสนอไม่ดีหนึ่งคนกระทบทุกคน'}</li>
        </ul>
        <div className="callout tip">
          <span className="tag" style={iconRow}><Quote size={14} /> Scrum Guide, 2020</span>
          {en
            ? 'The 2020 guide says accountabilities, not roles. The entire Scrum Team is accountable for a valuable, useful Increment every Sprint.'
            : 'Scrum Guide ปี 2020 ใช้คำว่า accountability แทน role ทั้ง Scrum Team accountable ต่อ Increment ที่มีคุณค่าทุก Sprint'}
        </div>

        <h3 className="sub-title">{en ? 'Cross-functional and self-managing' : 'Cross-functional และ self-managing'}</h3>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4 style={iconRow}><Layers size={18} /> Cross-functional</h4>
            <p>
              {en
                ? 'Waterfall had separate teams (BA, SA, architect, programmer, tester) and handoffs between them. Scrum puts the skills in one team. '
                : 'waterfall แยกทีม (BA, SA, architect, programmer, tester) และต้อง handoff Scrum รวมทักษะไว้ในทีมเดียว '}
              <Term en="The team as a whole has every skill it needs to finish the Sprint without depending on outsiders."
                    th="ทีมโดยรวมมีทักษะครบที่ต้องใช้เพื่อทำ Sprint ให้สำเร็จ โดยไม่ต้องพึ่งคนนอก">
                Cross-functional
              </Term>
              {en ? ' is a property of the team, not of each person.' : ' เป็นคุณสมบัติของทีม ไม่ใช่ของแต่ละคน'}
            </p>
            <p style={{ marginTop: '8px' }}>{en ? 'Share skills so work can be handed off. This is the T-shaped idea.' : 'แชร์ทักษะกันเพื่อส่งต่องานได้ นี่คือแนวคิด T-shaped'}</p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Users size={18} /> Self-managing</h4>
            <p>
              {en
                ? 'Called self-organizing in 1986, self-managing since 2020. The team decides who does what, when and how.'
                : 'ปี 1986 เรียก self-organizing ตั้งแต่ 2020 เรียก self-managing ทีมกำหนดเองว่าใครทำอะไร เมื่อไร อย่างไร'}
            </p>
            <ul style={{ margin: '8px 0 0', paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'Inside: members dare to manage the work themselves.' : 'ภายใน: สมาชิกกล้าจัดการงานกันเอง'}</li>
              <li>{en ? 'Outside: the organization empowers the team and does not step in.' : 'ภายนอก: องค์กรมอบอำนาจและไม่แทรก'}</li>
              <li>{en ? 'A tester outside the team has no accountability for this Sprint. Put the people you need inside.' : 'tester นอกทีมไม่มี accountability กับ Sprint นี้ ให้เอาคนที่ต้องใช้มาอยู่ในทีม'}</li>
            </ul>
          </div>
        </div>

        <h3 className="sub-title">{en ? 'Three roles' : 'สามบทบาท'}</h3>
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card">
            <h4 style={iconRow}><Target size={18} /> Product Owner</h4>
            <p>{en ? 'Business side. Accountable for maximizing product value in every increment, and for managing the Product Backlog.' : 'ฝั่งธุรกิจ accountable ต่อ value สูงสุดในทุก increment และการจัดการ Product Backlog'}</p>
            <p>{en ? 'Bug or new feature first? A bug that brings the system down goes first. A rare one with a workaround may lose. That call is the PO\'s.' : 'บั๊กหรือฟีเจอร์ใหม่ก่อน บั๊กที่ทำระบบล่มต้องแก้ก่อน บั๊กที่เกิดน้อยและมีทางเลี่ยงอาจรอ การตัดสินใจเป็นของ PO'}</p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Hammer size={18} /> Developers</h4>
            <p>{en ? 'Called Development Team before 2020. Accountable for the Sprint: design, build, test, and plan the work.' : 'ก่อน 2020 เรียก Development Team accountable ต่อ Sprint: ออกแบบ สร้าง ทดสอบ และวางแผนงาน'}</p>
            <p>{en ? 'No titles, no leader, no sub-teams.' : 'ไม่มี title ไม่มี leader ไม่มีทีมย่อย'}</p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Compass size={18} /> ScrumMaster</h4>
            <p>{en ? 'Easy to understand, difficult to master, hence the name. Accountable for promoting and supporting Scrum.' : 'เข้าใจง่ายแต่ชำนาญยาก ชื่อมาจากตรงนี้ accountable ต่อการ promote และ support Scrum'}</p>
            <p>{en ? 'The whistle means coach, not referee. Also a facilitator, and must be a Scrum expert.' : 'นกหวีดสื่อถึงโค้ช ไม่ใช่กรรมการ เป็น facilitator ด้วย และต้องเชี่ยวชาญ Scrum'}</p>
          </div>
        </div>
        <p>{en ? 'In the integrated project, the lecturer is the Product Owner of every team.' : 'ใน integrated project อาจารย์เป็น Product Owner ของทุกทีม'}</p>
      </section>

      {/* 04 PLANNING */}
      <section className="lesson" id="planning">
        <div className="section-kicker"><span className="num">04</span><span className="line"></span></div>
        <h2 className="section-title">Scrum Planning Principles</h2>
        <p>
          {en
            ? 'Software usually uses detailed up-front planning (plan-driven). Should Scrum? The answer is neither extreme: not full up-front, not pure just-in-time.'
            : 'งานซอฟต์แวร์ปกติใช้ detailed up-front planning (plan-driven) Scrum ควรใช้ไหม คำตอบคือไม่ใช่ทั้งสองขั้ว ไม่ up-front เต็มรูปแบบ และไม่ just-in-time ล้วน'}
        </p>

        <div className="callout">
          <span className="tag" style={iconRow}><Quote size={14} /> {en ? 'The ski analogy' : 'ตัวอย่างการเล่นสกี'}</span>
          {en
            ? 'Pines hide most of the slope, so you see only a short stretch ahead. A helicopter survey costs money and time and still shows little. Something can cut in front of you, and the destination itself can change, like covid.'
            : 'ต้นสนบังทางส่วนใหญ่ เห็นแค่ช่วงสั้นๆ ข้างหน้า การจ้างเฮลิคอปเตอร์สำรวจเสียเงินและเวลาและยังเห็นไม่ครบ อาจมีอะไรตัดหน้า และปลายทางเองก็เปลี่ยนได้ เช่นโควิด'}
        </div>

        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4 style={iconRow}><AlertTriangle size={18} /> {en ? 'Cons of detailed up-front planning' : 'ข้อเสียของ detailed up-front planning'}</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li><strong>Waste</strong>{en ? ': if the destination changes, the effort in the plan is lost.' : ': ปลายทางเปลี่ยน แรงที่ลงในแผนก็เสียเปล่า'}</li>
              <li>{en ? 'Rework on the plan.' : 'ต้องแก้แผนซ้ำ'}</li>
              <li>{en ? 'Lost opportunity: in waterfall the money can run out before anything usable ships.' : 'เสียโอกาส: ใน waterfall เงินอาจหมดก่อนมีของใช้ได้'}</li>
              <li>{en ? 'Teams follow the plan instead of adjusting it. Scrum stresses adjusting.' : 'ทีมทำตามแผนมากกว่าปรับแผน Scrum เน้นการปรับ'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Clock size={18} /> {en ? 'Cons of pure just-in-time' : 'ข้อเสียของ just-in-time ล้วนๆ'}</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'You grope toward the destination with no big picture. Very risky.' : 'คลำทางไปโดยไม่เห็นภาพใหญ่ ความเสี่ยงสูงมาก'}</li>
              <li>{en ? 'If you cannot see the work you do not start it. Seniors on their capstone only saw the work near the exam and rushed, against a sustainable pace.' : 'ถ้าไม่เห็นงานก็ไม่เริ่มทำ รุ่นพี่โปรเจกต์จบเห็นงานตอนใกล้สอบแล้วเร่งทำ ขัดกับ sustainable pace'}</li>
            </ul>
          </div>
        </div>

        <h3 className="sub-title">Multilevel Planning</h3>
        <p>
          <Term en="Don't fill in the full detail at the start. Draw the frame first and add detail later, as with the face drawing."
                th="ไม่ลงรายละเอียดทั้งหมดตั้งแต่ต้น วางโครงก่อนแล้วค่อยลงรายละเอียด เหมือนการวาดรูปหน้า">
            Stepwise refinement
          </Term>
          {en
            ? ' balances up-front and just-in-time. Plan on several levels, broad to detailed. The dashed outer levels belong to the organization. For Scrum, start at Product.'
            : ' คือจุดสมดุลระหว่าง up-front กับ just-in-time วางแผนหลายระดับ จากกว้างไปละเอียด ระดับนอกสุดที่เป็นเส้นประเป็นขององค์กร สำหรับ Scrum เริ่มที่ Product'}
        </p>
        <MultilevelPlan levels={levels} en={en} />

        <h3 className="sub-title">{en ? 'In which order do you plan?' : 'วางแผนตามลำดับไหน'}</h3>
        <ul>
          <li><strong>Bottom-up</strong>{en ? ': start from the sprint. Pure just-in-time, no direction. Fine for exploring, not for development.' : ': เริ่มจาก sprint just-in-time ล้วน ไม่มีทิศทาง เหมาะกับสำรวจ ไม่เหมาะกับพัฒนา'}</li>
          <li><strong>Top-down</strong>{en ? ': product, then release, then sprint. Follow this one. Car example: a pushable car first, then an engine, then comfortable seats.' : ': product แล้ว release แล้ว sprint ทำแบบนี้ ตัวอย่างรถ: รถที่เข็นได้ก่อน แล้วเครื่องยนต์ แล้วที่นั่งสบาย'}</li>
          <li>{en ? 'Do not plan every release in detail at once, since release 1 feedback changes release 2. In practice it alternates:' : 'ไม่วางแผนทุก release ละเอียดพร้อมกัน เพราะฟีดแบ็ก release 1 เปลี่ยน release 2 ในทางปฏิบัติสลับกัน:'}
            <ol style={{ margin: '6px 0 0', paddingLeft: '18px' }}>
              <li>Product planning</li>
              <li>{en ? 'Release planning for release 1' : 'Release planning ของ release 1'}</li>
              <li>{en ? 'Sprint planning, one sprint at a time' : 'Sprint planning ทีละ sprint'}</li>
              <li>{en ? 'Then release planning for release 2, and so on' : 'จากนั้น release planning ของ release 2 แล้วต่อไป'}</li>
            </ol>
          </li>
        </ul>
        <p>{en ? 'Product and release planning are taught in the capstone. For now we focus on sprint planning.' : 'product และ release planning สอนตอนโปรเจกต์จบ ตอนนี้เน้น sprint planning'}</p>

        <h3 className="sub-title">Vision to Daily</h3>
        <table>
          <thead><tr><th>Planning level</th><th>{en ? 'Related backlog' : 'Backlog ที่เกี่ยวข้อง'}</th></tr></thead>
          <tbody>
            {[['Vision', 'Product Backlog'], ['Roadmap', 'Product Backlog'], ['Release', 'Product Backlog'], ['Sprint', 'Sprint Backlog'], ['Daily', 'Sprint Backlog']].map(([a, b]) => (
              <tr key={a}><td><strong>{a}</strong></td><td>{b}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* 05 BACKLOGS */}
      <section className="lesson" id="backlogs">
        <div className="section-kicker"><span className="num">05</span><span className="line"></span></div>
        <h2 className="section-title">Product Backlog & Sprint Backlog</h2>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4 style={iconRow}><ListOrdered size={18} /> Product Backlog</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'One source of requirements: features, non-functional requirements, enhancements, fixes.' : 'แหล่งเดียวของ requirements: ฟีเจอร์ non-functional enhancement และ fix'}</li>
              <li>{en ? 'Dynamic. Add what you realize is needed, mark what feedback says is not.' : 'dynamic เพิ่มสิ่งที่เห็นว่าควรมี ระบุว่าไม่ต้องทำถ้าฟีดแบ็กบอกว่าไม่จำเป็น'}</li>
              <li>{en ? 'Never complete until the product retires.' : 'ไม่มีวันครบจนกว่าผลิตภัณฑ์จะ retire'}</li>
              <li>{en ? 'Managed by the Product Owner. The team estimates.' : 'จัดการโดย Product Owner ทีมเป็นคน estimate'}</li>
            </ul>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4 style={iconRow}><ClipboardList size={18} /> Sprint Backlog</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'Created when you enter the Sprint. Items are picked by importance and value, the PO picks first.' : 'เกิดตอนเข้า Sprint เลือกตามความสำคัญและ value PO เลือกก่อน'}</li>
              <li>{en ? 'Each item is broken into small tasks, so you can tell if you finish in time.' : 'แต่ละรายการแตกเป็นงานย่อย เพื่อดูว่าทำทันไหม'}</li>
              <li>{en ? 'Belongs to the Developers, because they do the work.' : 'เป็นของ Developers เพราะเป็นคนทำ'}</li>
            </ul>
          </div>
        </div>

        <h3 className="sub-title">{en ? 'How Sprints pull from the top of the backlog' : 'Sprint ดึงงานจากบนสุดของ backlog อย่างไร'}</h3>
        <BacklogPull en={en} />
        <p>{en ? 'Each Sprint takes items from the top (A and B, then C, D, then E and F). If the team thinks it can only finish A, it tells the lecturer.' : 'แต่ละ Sprint หยิบจากบนสุด (A กับ B แล้ว C, D, แล้ว E กับ F) ถ้าทีมคิดว่าทำได้แค่ A ก็บอกอาจารย์'}</p>

        <h3 className="sub-title">{en ? 'Sprint Backlog example' : 'ตัวอย่าง Sprint Backlog'}</h3>
        <p>{en ? 'Each feature is split into tasks with hour estimates. Add up the team\'s hours to see what fits.' : 'แต่ละฟีเจอร์แตกเป็น task พร้อมชั่วโมงที่ประเมิน รวมชั่วโมงของทีมเพื่อดูว่าหยิบอะไรได้'}</p>
        <FeatureTasks en={en} rows={sprintBacklog} />
        <p>{en ? 'Missing from the list: integration testing also takes time.' : 'สิ่งที่ขาด: integration test ก็ต้องใช้เวลา'}</p>
      </section>

      {/* 06 EVENTS */}
      <section className="lesson" id="events">
        <div className="section-kicker"><span className="num">06</span><span className="line"></span></div>
        <h2 className="section-title">Scrum Events</h2>
        <p>{en ? 'Scrum is lightweight, so control comes from events. Start with the Sprint.' : 'Scrum เป็น lightweight การควบคุมมาจาก event เริ่มที่ Sprint'}</p>
        <h3 className="sub-title">The Sprint</h3>
        <SprintCalendar en={en} />
        <ul>
          <li>{en ? '1 to 4 weeks on the slide. 1 to 2 weeks is common.' : 'สไลด์ระบุ 1 ถึง 4 สัปดาห์ ที่นิยมคือ 1 ถึง 2 สัปดาห์'}</li>
          <li>{en ? 'Consistent duration. Agree a length for a release and keep it.' : 'ความยาวคงที่ ตกลงความยาวสำหรับหนึ่ง release แล้วใช้ตามนั้น'}</li>
          <li>{en ? 'The next Sprint starts right after the last, no break. The weekend is the break.' : 'Sprint ถัดไปเริ่มทันที ไม่มีพัก วันหยุดคือเวลาพัก'}</li>
        </ul>

        <h3 className="sub-title">{en ? 'Sequence of activities' : 'ลำดับกิจกรรม'}</h3>
        <p>{en ? 'Planning comes first, because you decide what the Sprint delivers before doing anything.' : 'Planning มาก่อน เพราะต้องตัดสินใจว่า Sprint นี้จะส่งมอบอะไรก่อนลงมือ'}</p>
        <ol style={{ listStyle: 'none', padding: 0, margin: '14px 0', display: 'grid', gap: '8px' }}>
          {flow.map((f, i) => (
            <li key={f} style={{
              display: 'grid', gridTemplateColumns: '2.5rem 1fr', gap: '12px', alignItems: 'center',
              background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '10px', padding: '8px 14px',
            }}>
              <span style={{ color: 'var(--orange-dark)', background: 'var(--orange-soft)', fontWeight: 700, borderRadius: '8px', textAlign: 'center', padding: '2px 0' }}>{i + 1}</span>
              <strong>{f}</strong>
            </li>
          ))}
        </ol>
        <p>{en ? 'Then it loops to Sprint Planning. Sprint Execution is the main work. Other events are timeboxed so they do not eat development time.' : 'จากนั้นวนกลับไป Sprint Planning Sprint Execution เป็นงานหลัก event อื่นใส่ timebox ไม่ให้กินเวลาพัฒนา'}</p>

        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4 style={iconRow}><ClipboardList size={18} /> Sprint Planning</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>
                {en ? 'Plan the current Sprint, ' : 'วางแผน Sprint ปัจจุบัน '}
                <Term en="Plan only what you need now. If you plan the next Sprint ahead, you do not yet know how this one went."
                      th="วางแผนเท่าที่ต้องใช้ตอนนี้ ถ้าวางแผน Sprint ถัดไปล่วงหน้า ก็ยังไม่รู้ว่า Sprint นี้เป็นอย่างไร">
                  just-in-time
                </Term>
                {en ? '. Retrospective results go in as input.' : ' ผลจาก Retrospective เป็น input'}
              </li>
              <li>{en ? 'Time: 4 weeks takes 1 day (8 hours), 2 weeks takes 4 hours, 1 week takes 2.' : 'เวลา: 4 สัปดาห์ 1 วัน (8 ชั่วโมง) 2 สัปดาห์ 4 ชั่วโมง 1 สัปดาห์ 2 ชั่วโมง'}</li>
              <li>{en ? 'Answers: what can we finish this Sprint? Break into tasks, estimate, and work back from the hours the team really has.' : 'ตอบว่า Sprint นี้ทำอะไรสำเร็จ แตกเป็นงานย่อย ประเมินเวลา แล้วคำนวณจากชั่วโมงที่ทีมมีจริง'}</li>
              <li>{en ? 'The PO states the goal. The team agrees together on what it can finish.' : 'PO กำหนดเป้าหมาย ทีมตกลงร่วมกันว่าทำอะไรได้'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><RefreshCw size={18} /> Daily Scrum</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'At least once a day, usually in the morning.' : 'อย่างน้อยวันละครั้ง ส่วนใหญ่ตอนเช้า'}</li>
              <li>{en ? 'Inspect progress and sync, so you see who is stuck before the last day.' : 'inspect ความก้าวหน้าและ sync เพื่อเห็นว่าใครติดก่อนวันสุดท้าย'}</li>
              <li>{en ? 'Once a week is not enough. For 1-week Sprints the lecturer asks for at least 4 meetings.' : 'สัปดาห์ละครั้งไม่พอ Sprint 1 สัปดาห์ อาจารย์ขออย่างน้อย 4 ครั้ง'}</li>
              <li>{en ? '15 minutes for 9 to 10 people. For a team of 3, 5 minutes.' : '15 นาทีสำหรับ 9 ถึง 10 คน ทีม 3 คน 5 นาที'}</li>
              <li>
                {en ? 'Sometimes called a ' : 'บางที่เรียกว่า '}
                <Term en="Everyone stands, so the meeting does not drag on. Standing gets tiring."
                      th="ทุกคนยืน เพื่อไม่ให้ประชุมยืดเยื้อ เพราะยืนแล้วเมื่อย">
                  stand-up meeting
                </Term>
                {en ? '. Same time and place daily.' : ' เวลาและสถานที่เดิมทุกวัน'}
              </li>
              <li>{en ? 'Integrated project: record it and keep minutes as evidence.' : 'integrated project: บันทึกการประชุมไว้เป็นหลักฐาน'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Eye size={18} /> Sprint Review</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'Scrum Team and stakeholders. The point is feedback, not syncing progress.' : 'Scrum Team และ stakeholders จุดประสงค์คือฟีดแบ็ก ไม่ใช่ซิงค์ความก้าวหน้า'}</li>
              <li>{en ? 'Informal, not a status meeting. Do not spend much time preparing.' : 'informal ไม่ใช่ status meeting อย่าใช้เวลาเตรียมมาก'}</li>
              <li>{en ? 'Time: about 1 hour for 1 week, up to 4 hours for 4 weeks.' : 'เวลา: ประมาณ 1 ชั่วโมงสำหรับ 1 สัปดาห์ ไม่เกิน 4 ชั่วโมงสำหรับ 4 สัปดาห์'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><MessageSquare size={18} /> Sprint Retrospective</h4>
            <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
              <li>{en ? 'Inspect the process, not the product. Scrum Team only.' : 'inspect กระบวนการ ไม่ใช่ผลิตภัณฑ์ เฉพาะ Scrum Team'}</li>
              <li>{en ? 'Good, Bad, Try. Vote on the tries and take the winners into the next Sprint.' : 'Good, Bad, Try โหวตเลือก try ไปใช้ใน Sprint ถัดไป'}</li>
              <li>{en ? 'Example: a friend gets stuck and says nothing, then it blows up on the last day. Try: meet more often, and tell the team if a problem is not solved within some hours.' : 'ตัวอย่าง: เพื่อนติดปัญหาแล้วไม่บอก มาแตกวันสุดท้าย ลอง: เจอกันบ่อยขึ้น และแจ้งทีมถ้าแก้ไม่ได้ภายในกี่ชั่วโมง'}</li>
              <li>{en ? 'Time: book says up to 3 hours for 4 weeks, the table says 4. Do not worry about it.' : 'เวลา: หนังสือไม่เกิน 3 ชั่วโมงสำหรับ 4 สัปดาห์ ตารางระบุ 4 ไม่ต้องกังวล'}</li>
            </ul>
          </div>
        </div>

        <h3 className="sub-title">Sprint Review vs Sprint Retrospective</h3>
        <table>
          <thead><tr><th></th><th>Sprint Review</th><th>Sprint Retrospective</th></tr></thead>
          <tbody>
            <tr><td><strong>Focus</strong></td><td>{en ? 'The product' : 'ผลิตภัณฑ์'}</td><td>{en ? 'The process' : 'กระบวนการ'}</td></tr>
            <tr><td><strong>Who</strong></td><td>Scrum Team + stakeholders</td><td>Scrum Team</td></tr>
            <tr><td><strong>{en ? 'Goal' : 'เป้าหมาย'}</strong></td><td>{en ? 'Get feedback, adapt' : 'ได้ฟีดแบ็ก ปรับ'}</td><td>{en ? 'Improve with actions you can take' : 'ปรับปรุงด้วย action ที่ทำได้จริง'}</td></tr>
          </tbody>
        </table>

        <h3 className="sub-title">Team Commitment</h3>
        <p>
          {en
            ? 'At the end of Sprint Planning the Developers commit: a promise and dedication to do their best. The lecturer deducts points if the commitment fails. It has to be:'
            : 'ท้าย Sprint Planning Developers ให้ commitment คือคำสัญญาและความทุ่มเท อาจารย์หักคะแนนถ้า commitment ไม่เป็นจริง ต้อง:'}
        </p>
        <ul>
          <li><strong>{en ? 'Match what the PO asked for.' : 'สอดคล้องกับที่ PO ขอ'}</strong></li>
          <li><strong>{en ? 'Appropriate' : 'เหมาะสม'}</strong>{en ? ': right for your time and ability. Committing to A and delivering B is not good either.' : ': เหมาะกับเวลาและความสามารถ commit A แต่ทำ B ก็ไม่ดี'}</li>
          <li><strong>{en ? 'Realistic' : 'เกิดขึ้นได้จริง'}</strong>{en ? ': assessed honestly.' : ': ประเมินอย่างซื่อตรง'}</li>
        </ul>
        <table>
          <thead><tr><th>{en ? 'Question' : 'คำถาม'}</th><th>{en ? 'Answer' : 'คำตอบ'}</th></tr></thead>
          <tbody>
            <tr><td>{en ? 'Attribute of the team commitment?' : 'commitment ของทีมควรมีลักษณะอย่างไร'}</td><td><strong>Appropriate and Realistic</strong></td></tr>
            <tr><td>{en ? 'Can the Product Owner decide the commitment?' : 'Product Owner ตัดสิน commitment ได้ไหม'}</td><td><strong>{en ? 'No' : 'ไม่ได้'}</strong>{en ? ', Developers estimate their own work.' : ' Developers ประเมินงานของตัวเอง'}</td></tr>
            <tr><td>{en ? 'Can the ScrumMaster decide the commitment?' : 'ScrumMaster ตัดสิน commitment ได้ไหม'}</td><td><strong>{en ? 'No, but can challenge the team' : 'ไม่ได้ แต่ท้าทายทีมได้'}</strong>{en ? '. The team still decides.' : ' ทีมเป็นคนตัดสิน'}</td></tr>
          </tbody>
        </table>
      </section>

      {/* 07 INSPECT & ADAPT */}
      <section className="lesson" id="inspect">
        <div className="section-kicker"><span className="num">07</span><span className="line"></span></div>
        <h2 className="section-title">Inspect & Adapt, and Timeboxes</h2>
        <p>{en ? 'What each event inspects and adapts. The lecturer left it as a reference.' : 'แต่ละ event inspect และ adapt อะไร อาจารย์ทิ้งไว้เป็นข้อมูลอ้างอิง'}</p>
        <div className="compare-grid" style={grid(260)}>
          {inspect.map(([name, i, a]) => (
            <div className="compare-card" key={name}>
              <h4>{name}</h4>
              <p><strong>Inspect</strong></p>
              <ul style={{ margin: '0 0 8px', paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>{i.map(x => <li key={x}>{x}</li>)}</ul>
              <p><strong>Adapt</strong></p>
              <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>{a.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>

        <h3 className="sub-title">Timebox for events</h3>
        <p>
          {en ? 'The ' : ''}
          <Term en="The Sprint length is agreed by the Product Owner, the Developers and the stakeholders. Each event then gets its own timebox inside the Sprint."
                th="ความยาว Sprint ตกลงกันโดย Product Owner, Developers และ stakeholders จากนั้นแต่ละ event มี timebox ของตัวเองภายใน Sprint">
            timebox
          </Term>
          {en
            ? ' of each event grows with the Sprint length. Treat the numbers as a guideline.'
            : ' ของแต่ละ event เพิ่มตามความยาว Sprint ให้ถือตัวเลขเป็นแนวทาง'}
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead>
              <tr><th>Event</th><th>{en ? 'Day' : 'วัน'}</th><th>4 weeks</th><th>3 weeks</th><th>2 weeks</th><th>1 week</th></tr>
            </thead>
            <tbody>
              {timebox.map(([name, day, ...t]) => (
                <tr key={name}><td><strong>{name}</strong></td><td>{day}</td>{t.map((x, i) => <td key={i}>{x}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><FileText size={14} /> {en ? 'About the numbers' : 'เรื่องตัวเลข'}</span>
          {en
            ? 'Only the Daily Scrum stays at 15 minutes. The rest scale with the Sprint length. Do not worry about the exact numbers.'
            : 'เฉพาะ Daily Scrum ที่ 15 นาทีเสมอ ที่เหลือเพิ่มตามความยาว Sprint ไม่ต้องกังวลกับตัวเลขมาก'}
        </div>
      </section>
    </main>
  );
}
