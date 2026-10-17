import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { UserStoryCard, ZoomLevels, BacklogDepth, TimeboxFill, VelocityLine, MoscowCut, CakeSlice } from '../components/INT144Visuals';
import {
  FileText, Users, Target, Bug, Wrench, Lightbulb, Sparkles, Scissors, ShieldAlert,
  HelpCircle, Flag, Layers, AlertTriangle, CheckCircle2, Clock,
} from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });
const list = { margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' };

export default function INT144_Class3() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const mainRef = useRef(null);
  const [split, setSplit] = useState(0);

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

  // "As a / I want / so that" with the three parts colour-coded.
  const Story = ({ role, want, so }) => (
    <p style={{ margin: '6px 0' }}>
      <strong style={{ color: 'var(--orange-dark)' }}>As {role}</strong>,{' '}
      <strong>I want {want}</strong>
      {so && <>{' '}<span style={{ color: 'var(--ink-soft)' }}>so that {so}</span></>}
    </p>
  );

  const pbiTypes = [
    { icon: Sparkles, name: 'Feature', ex: 'As a customer service representative I want to create a ticket for a customer support issue so that I can record and manage a customer\'s request for support.' },
    { icon: Wrench, name: 'Change', ex: 'As a customer service representative I want the default ordering of search results to be by last name instead of ticket number so that it\'s easier to find a support ticket.' },
    { icon: Bug, name: 'Defect', ex: 'Fix defect #256 in the defect-tracking system so that special characters in search terms won\'t make customer searches crash.' },
    { icon: Layers, name: 'Technical improvement', ex: 'Move to the latest version of the Oracle DBMS.' },
    { icon: Lightbulb, name: 'Knowledge acquisition', ex: 'Create a prototype or proof of concept of two architectures and run three tests to determine which would be a better approach for our product.' },
  ];

  const deep = [
    ['D', 'Detailed appropriately',
      'Near items are small and detailed. Far items stay big and vague. Split a big item when you are about to build it.',
      'ตัวที่จะหยิบเร็วๆ เล็กและละเอียด ตัวที่อยู่ไกลยังใหญ่และคลุมเครือ แตกรายการใหญ่ตอนใกล้จะทำ'],
    ['E', 'Emergent',
      'The backlog keeps changing with new information: user feedback, a competitor, a technical problem.',
      'backlog เปลี่ยนตามข้อมูลใหม่ เช่น ฟีดแบ็กผู้ใช้ คู่แข่ง ปัญหาเทคนิค'],
    ['E', 'Estimated',
      'You need the size of each item to know how much fits. The PO uses it when ordering.',
      'ต้องรู้ขนาดแต่ละรายการเพื่อรู้ว่าทำได้เท่าไร PO ใช้ตอนเรียงลำดับ'],
    ['P', 'Prioritized',
      'Ordered, most important on top. Roughly: top group is release 1, then 2, then 3.',
      'เรียงลำดับ สำคัญสุดอยู่บน คร่าวๆ กลุ่มบนคือ release 1 แล้ว 2 และ 3'],
  ];

  const prioritize = [
    ['Value', 'ดูที่ value ก่อน PO มีหน้าที่ทำให้ value สูงสุด', 'Start with value. The PO is there to maximize it.'],
    ['Size / Complexity', 'หาร value ด้วยขนาดเพื่อดูว่าคุ้มแค่ไหน', 'Divide value by size to see how worthwhile it is.'],
    ['Risk', 'งานสำคัญที่เสี่ยงสูงควรทำก่อน ไม่งั้นถ้าพังตอนท้ายจะไม่มีเวลาแก้', 'High value and risky: do it early, or there is no time to react.'],
    ['Learn Fast', 'งานที่ได้เรียนรู้แล้วทำให้งานหลังง่ายขึ้น เช่น PoC', 'Work that teaches you something that eases later work, like a PoC.'],
  ];

  const activities = [
    ['Estimate', 'ใส่ค่าประเมิน และประเมินใหม่เมื่อรู้มากขึ้น ประเมินไม่ได้ให้ทำ PoC', 'Estimate items and re-estimate as you learn. Cannot estimate? Do a PoC first.'],
    ['Insert', 'สร้างรายการใหม่เมื่อพบงานเพิ่ม', 'Add a new item when you find more work.'],
    ['Reprioritize', 'เปลี่ยนลำดับตามฟีดแบ็ก', 'Reorder based on feedback.'],
    ['Refine', 'แตกรายการสำคัญที่ใหญ่เกินกว่าจะเข้า Sprint', 'Split important items that are too big for a Sprint.'],
    ['Delete', 'เอารายการที่ไม่จำเป็นแล้วออก', 'Remove items no longer needed.'],
  ];

  const when = [
    ['Before a release', 'ก่อน release ทำให้ release 1 ละเอียดพอเข้า Sprint', 'Get release 1 detailed enough to enter a Sprint.'],
    ['A workshop in the Sprint', 'ภายใน Sprint เพราะไม่มีช่องว่าง บางที่กันครึ่งวันต่อสัปดาห์', 'Inside the Sprint, since there is no gap. Some teams set aside half a day a week.'],
    ['Around the Daily Scrum', 'อาจเจอปัญหาที่ต้องปรับ backlog', 'You may hit a problem that needs a backlog change.'],
    ['In the Sprint Review', 'ฟีดแบ็ก stakeholders ทำให้ต้องปรับ backlog', 'Stakeholder feedback changes the backlog.'],
  ];

  const splits = [
    { by: 'Operations', parent: 'As shop owner I can manage products in my webshop, so I can update price and product information if it is changed',
      kids: ['I can **add** new products, so customers can purchase them', 'I can **update** existing products, so I can adjust for changes in pricing or product information', 'I can **delete** products, so I can remove products that I no longer stock', 'I can **hide** products, so they cannot be sold for the time being'],
      en: 'Split by what the user does with the data (CRUD). Pieces can land in different Sprints or releases. Hide could wait for release 2.',
      th: 'แตกตามสิ่งที่ผู้ใช้ทำกับข้อมูล (CRUD) แต่ละชิ้นอยู่คนละ Sprint หรือ release ได้ เช่น hide อาจไป release 2' },
    { by: 'Roles', parent: 'As news organization we can publish new articles on our homepage, so customers have a reason to return periodically',
      kids: ['As **customer** I can read a new article, so I can be informed of important events', 'As **journalist** I can write an article, so it can be read by our customers', 'As **editor** I can review the article before putting it on the site, so that we can prevent typos', 'As **admin** I can remove articles from the site, so that we can pull offending articles'],
      en: 'The same operation differs by role. A student views only their own scores, a lecturer sees everyone\'s.',
      th: 'operation เดียวกันต่างกันตาม role นักศึกษาดูคะแนนตัวเอง ผู้สอนดูได้ทุกคน' },
    { by: 'Data types or parameters', parent: 'As customer I can search for products so I can view and order them',
      kids: ['I can search by its **product number**, so I can quickly find a product that I already know', 'I can search in a **price range**, so that the search results are more relevant', 'I can search by their **color**, so that the search results are more relevant', 'I can search in a **product group**, so that the search results are more relevant'],
      en: 'Each kind of search needs a different query. The lecturer finds this one fine-grained: a piece that takes an hour is probably too small.',
      th: 'การค้นหาแต่ละแบบใช้ query ต่างกัน อาจารย์มองว่าค่อนข้างย่อย ชิ้นที่ใช้เวลาชั่วโมงเดียวน่าจะเล็กเกินไป' },
    { by: 'Workflow steps', parent: 'As customer I can pay for the goods in my shopping basket, so that I receive my products at home',
      kids: ['I can **log in** with my account, so I don\'t have to re-enter my personal information every time', 'I can **review and confirm** my order, so I can correct mistakes before I pay', 'I can **pay with a wire transfer**, so that I do not have to go to the shop or use my credit card', 'I can **pay with credit card**, so that I can confirm my order', 'I receive a **confirmation email**, so I have proof of my purchase'],
      en: 'Follow the steps of the flow. Each step can be demoed, but full value arrives only when payment works.',
      th: 'แตกตามขั้นตอนของ flow เดโมได้ทุกขั้น แต่ value เต็มเมื่อชำระเงินได้' },
    { by: 'Happy / unhappy flow', parent: 'As customer I can log in with my account, so that I can access secured pages',
      kids: ['As user I can log in with my account, so that I can access secure pages **(happy)**', 'As user I am able to reset my password when my login fails, so I can try to log in again **(unhappy)**', 'As user I am given the option to register a new account if my login is not known, so I can gain access to secure pages **(unhappy)**', 'As site owner I can block users that log in incorrectly three times in a row, so I can protect the site against hackers **(unhappy)**'],
      en: 'Separate what happens when it works from when it fails, then choose an order. Reset password before login makes no sense. Blocking can wait.',
      th: 'แยกกรณีสำเร็จกับไม่สำเร็จ แล้วเรียงลำดับ รีเซ็ตรหัสผ่านก่อนล็อกอินไม่สมเหตุสมผล การบล็อกรอได้' },
    { by: 'Business rules', parent: 'As customer I can purchase the goods in my shopping basket, so that I can receive my products at home',
      kids: ['As shop owner I can **decline orders below 10 dollars**, because they aren\'t profitable', 'As shop owner I can **decline customers from outside the US**, because the shipping expenses make these orders unprofitable', 'As shop owner I can **reserve ordered products from stock for 48 hours**, so other customers see a realistic stock', 'As shop owner I can **automatically cancel orders** for which I have not received payment within 48 hours, so I can sell them again to other customers'],
      en: 'Split by the rules the business sets. An unpaid order holds stock, but not forever: cancel after 48 hours and return it.',
      th: 'แตกตามกติกาธุรกิจ ออเดอร์ที่ยังไม่จ่ายกันสินค้าไว้ได้ไม่ตลอด ยกเลิกหลัง 48 ชั่วโมงและคืนสต็อก' },
    { by: "'Optimize now' vs 'optimize later'", parent: 'As visitor I can search for hotels in a neighborhood, so I can narrow my search',
      kids: ['As visitor I can search for hotels based within a **radius from an address**, so I can narrow down my search', 'As visitor I can **enter the zip code to auto-complete** the address, so I don\'t have to enter the entire address manually', 'As visitor I can **use my location (GPS)** to search in the neighborhood, so I don\'t have to enter the address manually', 'As visitor I get the **most-searched hotels right away**, while other hotels are loading in the background, so I more quickly get results'],
      en: 'Do not optimize from day one. Build the basic version, then improve it. The other ways split by what the system does, this one splits by making it better.',
      th: 'ไม่ต้อง optimize ตั้งแต่ต้น ทำพื้นฐานก่อนแล้วค่อยปรับปรุง วิธีอื่นแตกตามสิ่งที่ระบบทำ วิธีนี้แตกตามการทำให้ดีขึ้น' },
  ];

  // Render **bold** segments of the slide text without dangerouslySetInnerHTML.
  const rich = (t) => t.split('**').map((seg, i) => (i % 2 ? <strong key={i}>{seg}</strong> : seg));

  const moscow = [
    { k: 'Must have', th: 'ต้องมี', pts: ['Critical to the current delivery timebox for it to be a success.', 'No point in delivering on the target date without it.', 'Cannot deliver a viable solution without it.', 'There is no workaround for the missing feature.'], tone: 'var(--fail)' },
    { k: 'Should have', th: 'ควรมี', pts: ['Important but not vital.', 'May be painful to leave out, but the solution is still viable.', 'May need a workaround: managing expectations, some inefficiency, an existing solution, paperwork.', 'The workaround may be only temporary.'], tone: 'var(--orange)' },
    { k: 'Could have', th: 'มีก็ดี', pts: ['Wanted or desirable but less important.', 'Less impact if left out, compared with a Should have.'], tone: 'var(--success)' },
    { k: "Won't have", th: 'ไม่ทำรอบนี้', pts: ['The team has agreed it will not be delivered as part of this timeframe.'], tone: 'var(--ink-soft)' },
  ];

  const scenarios = [
    ['(a)', 'Good news!', 'The Must line sits inside the zone you are sure to finish (below 108 points). Aim for this.',
      'เส้น Must อยู่ในโซนที่แน่ใจว่าทำเสร็จ (ต่ำกว่า 108 points) เลือกแบบนี้', 'var(--success)'],
    ['(b)', 'Maybe OK', 'The Must line falls between 108 and 132. Risk of missing the Musts, and an emergent MRF makes it worse. Failing to deliver hurts more than delivering less.',
      'เส้น Must อยู่ระหว่าง 108 ถึง 132 เสี่ยงทำ Must ไม่ครบ และ MRF ใหม่ทำให้แย่ลง ส่งมอบไม่ได้แย่กว่าส่งมอบน้อย', 'var(--orange)'],
    ['(c)', 'Bad news', 'The Must line falls beyond 132. The Musts do not fit what the team can do.',
      'เส้น Must อยู่เกิน 132 Must ไม่พอดีกับสิ่งที่ทีมทำได้', 'var(--fail)'],
  ];

  const caseRows = [
    [1, 'VIEW-TASK-TABLE VIEW', 1], [2, 'VIEW-TASK-DETAIL', 1],
    [3, 'ADD-TASK-BASIC', 2], [4, 'DELETE-TASK', 2], [5, 'EDIT-TASK-BASIC', 2],
    [6, 'ADD-STATUS', 3], [7, 'EDIT-STATUS', 3], [8, 'DELETE-STATUS', 3], [9, 'NESTED-PUBLIC-PATH', 3],
    [10, 'SORT-TASK-BY-STATUS-TABLE-VIEW', 4], [11, 'FILTER-TASK-BY-STATUS-TABLE-VIEW', 4], [12, 'LIMIT-TASKS-IN-STATUS', 4],
    [13, 'VALIDATE-INPUT-FE-BASIC', 4], [14, 'VALIDATE-INPUT-BE-BASIC', 4],
  ];

  return (
    <main ref={mainRef} className="int144-theme">
      {/* HERO */}
      <div className="hero">
        <span className="eyebrow-badge">INT144 · Agile Software Development</span>
        <h1>Product Backlog</h1>
        <p className="lede">
          {en
            ? 'User stories in one ordered backlog, split small, and prioritized for a fixed-date release.'
            : 'user story ใน backlog เดียวที่เรียงลำดับ แตกเป็นชิ้นเล็ก และจัดลำดับสำหรับ release ที่วันตายตัว'}
        </p>
        <div className="hero-chips">
          <a className="hero-chip" href="#backlog">Product Backlog</a>
          <a className="hero-chip" href="#stories">User Stories</a>
          <a className="hero-chip" href="#pbi">PBIs & DEEP</a>
          <a className="hero-chip" href="#refinement">Refinement & Splitting</a>
          <a className="hero-chip" href="#fixed">Fixed Date Release</a>
          <a className="hero-chip" href="#moscow">MoSCoW</a>
          <a className="hero-chip" href="#case">Case Study</a>
        </div>
      </div>

      {/* 01 BACKLOG */}
      <section className="lesson" id="backlog">
        <div className="section-kicker"><span className="num">01</span><span className="line"></span></div>
        <h2 className="section-title">Product Backlog</h2>
        <p>
          {en
            ? 'The single source of work on the product. If work is scattered and nobody updates it, people misunderstand what to do.'
            : 'แหล่งเดียวของงานบนผลิตภัณฑ์ ถ้างานกระจัดกระจายและไม่มีใครอัปเดต คนจะเข้าใจผิดว่าต้องทำอะไร'}
        </p>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>{en ? 'An ordered list' : 'รายการที่เรียงลำดับ'}</h4>
            <p>{en ? 'Most important on top. The top item is what the team picks up next.' : 'สำคัญที่สุดอยู่บน ตัวบนสุดคือสิ่งที่ทีมหยิบทำต่อไป'}</p>
          </div>
          <div className="compare-card">
            <h4>Emergent</h4>
            <p>
              {en
                ? 'Think "emergency": it happens any time and was not planned. Feedback or a competitor changes the backlog.'
                : 'นึกถึง emergency เกิดได้ตลอดและไม่ได้วางแผน ฟีดแบ็กหรือคู่แข่งทำให้ backlog เปลี่ยน'}
            </p>
          </div>
          <div className="compare-card">
            <h4>Dynamic and never complete</h4>
            <p>{en ? 'Software develops continuously, so there is always something to improve. It ends only when the product retires.' : 'ซอฟต์แวร์พัฒนาต่อเนื่อง จึงมีสิ่งให้ปรับปรุงเสมอ จบเมื่อผลิตภัณฑ์ retire เท่านั้น'}</p>
          </div>
        </div>

        <h3 className="sub-title">{en ? 'What goes in it' : 'อะไรอยู่ในนั้นบ้าง'}</h3>
        <ul>
          <li>
            <strong>Features</strong>
            {en ? ' and ' : ' และ '}
            <strong>functions</strong>
            {en ? '. A function is one thing the user can do (add a user), a feature can be bigger (user management).' : ' function คือสิ่งที่ผู้ใช้ทำได้ (เพิ่มผู้ใช้) feature อาจใหญ่กว่า (จัดการผู้ใช้)'}
          </li>
          <li>
            <strong>Non-functional requirements</strong>
            {en ? ': sometimes work to do, sometimes qualities of a feature.' : ': บางทีเป็นงานที่ต้องทำ บางทีเป็นคุณสมบัติของฟีเจอร์'}
          </li>
          <li>
            <strong>Enhancements</strong>
            {en ? ': from maintenance, like supporting more users.' : ': จาก maintenance เช่นรองรับผู้ใช้มากขึ้น'}
          </li>
          <li>
            <strong>Fixes</strong>
            {en ? ': bugs and faults.' : ': บั๊กและข้อผิดพลาด'}
          </li>
        </ul>

        <h3 className="sub-title">{en ? 'What each item has' : 'แต่ละรายการมีอะไร'}</h3>
        <ul>
          <li><strong>{en ? 'An ID and a name' : 'ID และชื่อ'}</strong>{en ? '. PBI-1, PBI-2 and so on. The number is not the priority: PBI-12 can sit above PBI-9.' : ' PBI-1, PBI-2 เรื่อยไป เลขไม่ใช่ลำดับความสำคัญ PBI-12 อยู่เหนือ PBI-9 ได้'}</li>
          <li><strong>Description</strong>{en ? ': when the name is not enough.' : ': เมื่อชื่อสื่อไม่พอ'}</li>
          <li><strong>Order</strong>{en ? ': what we want to know is which item to pick next.' : ': สิ่งที่อยากรู้คือจะหยิบอันไหนต่อไป'}</li>
          <li><strong>Estimate</strong>{en ? ': the size. Not only lines of code, since short code can be complex.' : ': ขนาด ไม่ใช่แค่จำนวนบรรทัดโค้ด เพราะโค้ดสั้นก็ซับซ้อนได้'}</li>
          <li><strong>Value</strong>{en ? ': not a field, but it has to be communicated.' : ': ไม่ใช่ช่อง แต่ต้องสื่อสารให้รู้'}</li>
        </ul>
      </section>

      {/* 02 USER STORIES */}
      <section className="lesson" id="stories">
        <div className="section-kicker"><span className="num">02</span><span className="line"></span></div>
        <h2 className="section-title">User Stories</h2>
        <p>
          {en
            ? 'Waterfall requirements were long documents that had to be complete. Agile suggests a '
            : 'requirement สมัย waterfall เป็นเอกสารยาวที่ต้องครบ Agile เสนอ '}
          <Term en="Literally 'telling the user's story'. A very simple structure with three parts: who, what, and why."
                th="แปลตรงตัวคือเล่าเรื่องของผู้ใช้ โครงสร้างง่ายมาก มี 3 ส่วน คือใคร ต้องการอะไร และเพราะอะไร">
            user story
          </Term>
          {en ? ' with three parts:' : ' ที่มี 3 ส่วน:'}
        </p>
        <div className="callout">
          <Story role="a <User / Role>" want="to <Action>" so="<Benefit / Value>" />
        </div>
        <UserStoryCard en={en} />
        <ul>
          <li><strong>As a</strong>{en ? ': who. A role tells whose need it is.' : ': ใคร บอกเป็น role ก็รู้ว่าเป็นความต้องการของใคร'}</li>
          <li><strong>I want to</strong>{en ? ': the action.' : ': action ที่ต้องการทำ'}</li>
          <li><strong>So that</strong>{en ? ': the reason, often skipped but important. It shows the value and helps design the right thing. "Want" is what they ask for, "need" is the outcome they expect.' : ': เหตุผล คนมักข้ามแต่สำคัญ แสดง value และช่วยออกแบบให้ตรง want คือสิ่งที่ขอ need คือผลลัพธ์ที่คาดหวัง'}</li>
        </ul>

        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4 style={iconRow}><CheckCircle2 size={18} /> {en ? 'With a reason' : 'มีเหตุผล'}</h4>
            <Story role="a bank customer" want="to withdraw money from an ATM" so="I am not constrained by opening hours or lines at the teller's" />
            <p style={{ marginTop: '8px' }}>{en ? 'The reason tells us: no bank hours, no 30-minute queue. So the ATM must be faster than the teller and available almost always.' : 'เหตุผลบอกว่า ไม่อยากถูกจำกัดด้วยเวลาธนาคาร ไม่อยากต่อคิว 30 นาที ATM จึงต้องเร็วกว่าเคาน์เตอร์และใช้ได้เกือบตลอดเวลา'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--fail)' }}>
            <h4 style={{ ...iconRow, color: 'var(--fail)' }}><AlertTriangle size={18} /> {en ? 'Without a reason' : 'ไม่มีเหตุผล'}</h4>
            <Story role="a cashier" want="to see total amount in cash register displayed" />
            <p style={{ marginTop: '8px' }}>{en ? 'Why does a cashier want that? Without the reason it feels unimportant and may not fit the real need.' : 'ทำไมแคชเชียร์ต้องรู้ ถ้าไม่เห็นเหตุผลก็รู้สึกไม่สำคัญ และอาจไม่ตรงความต้องการจริง'}</p>
            <p style={{ marginTop: '8px' }}>{en ? 'Lecturer\'s reading: at a shift change you total the cash (starting cash plus cash transactions). If it does not match, you know whose shift to check. So it is a shift-change function, not an always-on display.' : 'อาจารย์ตีความว่า ตอนเปลี่ยนกะจะสรุปยอด (เงินตอนเริ่มบวกธุรกรรมเงินสด) ถ้าไม่ตรงก็รู้ว่าเป็นกะใคร จึงเป็นฟังก์ชันตอนเปลี่ยนกะ ไม่ใช่จอที่ขึ้นตลอด'}</p>
          </div>
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'Go back to the need' : 'กลับไปที่ need'}</span>
          {en
            ? 'When someone says what they want, ask why. "So that" is often left out when obvious, like an admin creating a user. If it is not obvious, write it.'
            : 'เมื่อมีคนบอกว่าต้องการอะไร ให้ถามว่าทำไม "so that" มักไม่เขียนเมื่อชัดเจน เช่น admin สร้างผู้ใช้ ถ้าไม่ชัดก็ควรเขียน'}
        </div>
        <h3 className="sub-title">{en ? 'More examples' : 'ตัวอย่างเพิ่มเติม'}</h3>
        <ul>
          <li>As an administrator I want to be able to create a new user to the team when needed.</li>
          <li>As a student I want to see all of my old transcripts on the board.</li>
          <li>As a researcher I want to see last few searches I made.</li>
          <li>As a lawyer I want to see all my active cases on the main screen.</li>
        </ul>
        <p>{en ? 'None has a "so that". Creating a user is clear. For the researcher, a reason would tell us what to show.' : 'ไม่มี "so that" การสร้างผู้ใช้ชัดอยู่แล้ว ส่วนนักวิจัย ถ้ามีเหตุผลจะบอกได้ว่าต้องแสดงอะไร'}</p>

        <h3 className="sub-title">{en ? 'Where are the details?' : 'รายละเอียดอยู่ที่ไหน'}</h3>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4 style={iconRow}><HelpCircle size={18} /> {en ? 'What would you ask?' : 'คุณจะถามอะไร'}</h4>
            <Story role="a customer" want="to cancel a reservation" />
            <ul style={list}>
              <li>{en ? 'Full or partial refund? A fee?' : 'คืนเต็มหรือบางส่วน มีค่าปรับไหม'}</li>
              <li>{en ? 'Refund or credit?' : 'คืนเงินหรือเป็นเครดิต'}</li>
              <li>{en ? 'How far ahead must it be cancelled?' : 'ต้องยกเลิกล่วงหน้านานแค่ไหน'}</li>
              <li>{en ? 'Confirmation by screen, email or SMS?' : 'ยืนยันแบบไหน ขึ้นจอ อีเมล หรือ SMS'}</li>
              <li>{en ? 'Record the reason? Preset choices?' : 'ต้องบันทึกเหตุผลไหม มีตัวเลือกกำหนดไว้ไหม'}</li>
            </ul>
            <p style={{ marginTop: '8px' }}>{en ? 'Ask the business side (the PO), because the answers change how we build.' : 'ถามฝั่งธุรกิจ (PO) เพราะคำตอบมีผลต่อวิธีพัฒนา'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4 style={iconRow}><Scissors size={18} /> {en ? 'Details become smaller stories' : 'รายละเอียดกลายเป็น story ที่เล็กลง'}</h4>
            <Story role="a premium member" want="I can cancel a reservation up to the last minute" />
            <Story role="a non-premium member" want="I can cancel a reservation up to 24 hours in advance" />
            <Story role="a member" want="I am e-mailed a confirmation when I cancel a reservation" />
            <p style={{ marginTop: '8px' }}>{en ? 'Which first? Cancelling comes before the email, since a confirmation is useless if cancelling does not work. Premium vs non-premium depends on the business.' : 'ทำอันไหนก่อน การยกเลิกมาก่อนอีเมล เพราะ confirmation ไม่มีประโยชน์ถ้ายกเลิกไม่ได้ premium หรือไม่ ขึ้นกับธุรกิจ'}</p>
          </div>
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'Who decides the order?' : 'ใครตัดสินลำดับ'}</span>
          {en
            ? 'The Product Owner, because the PO is there to maximize value. Not the project manager, not the developers. The PO may consult others but is accountable.'
            : 'Product Owner เพราะมีหน้าที่ทำให้ value สูงสุด ไม่ใช่โปรเจกต์เมเนเจอร์หรือนักพัฒนา PO ปรึกษาคนอื่นได้ แต่เป็นผู้ accountable'}
        </div>

        <h3 className="sub-title">{en ? 'Abstraction hierarchy' : 'ลำดับชั้นความละเอียด'}</h3>
        <p>
          {en ? 'Example: ' : 'ตัวอย่าง: '}
          <em>As a student, I want to register for my courses online.</em>
          {en
            ? ' That is a whole registration system, an epic. Split it (by role, for example) until it is sprint ready. A story bigger than a Sprint leaves the Sprint Review with nothing to show.'
            : ' นี่คือระบบลงทะเบียนทั้งระบบ เป็น epic แตก (เช่นตาม role) จนถึง sprint ready ถ้า story ใหญ่กว่า Sprint ตอน Sprint Review จะไม่มีอะไรให้ดู'}
        </p>
        <ZoomLevels en={en} />
        <p>{en ? 'Tasks are not part of the PBI. They appear in Sprint Planning, in the Sprint Backlog.' : 'task ไม่ใช่ระดับ PBI เกิดตอน Sprint Planning อยู่ใน Sprint Backlog'}</p>

        <h3 className="sub-title">{en ? 'Why use user stories?' : 'ทำไมต้องใช้ user stories'}</h3>
        <div className="compare-grid" style={grid(220)}>
          {[
            ['Simple', 'โครงสร้างง่าย มีแค่ 3 ส่วน', 'Three parts, easy to write.'],
            ['Shared', 'ทั้งฝั่งเทคนิคและธุรกิจอ่านเข้าใจ เพราะเขียนด้วยภาษาธรรมดา', 'Technical and business people both understand it, in plain language.'],
            ['Conversation', 'เขียนสั้นจึงต้องคุยกัน ถ้าเขียนละเอียดมากคนจะยึดเอกสารแล้วตีความผิด story คือจุดเริ่มต้นของการพูดคุย', 'Short means the developer has to ask. Heavy detail makes people follow the document and misread it. A story is a placeholder for a conversation.'],
            ['Levels', 'เขียนได้หลายระดับ เริ่มจาก epic แล้วแตกลงมา', 'Write at different levels, from an epic down.'],
            ['Refinable', 'ลงรายละเอียดทีละขั้น และถามตอนใกล้จะทำ', 'Refine step by step and ask just-in-time.'],
          ].map(([t, th, e]) => (
            <div className="compare-card" key={t}><h4>{t}</h4><p>{en ? e : th}</p></div>
          ))}
        </div>
      </section>

      {/* 03 PBI + DEEP */}
      <section className="lesson" id="pbi">
        <div className="section-kicker"><span className="num">03</span><span className="line"></span></div>
        <h2 className="section-title">PBIs & DEEP</h2>
        <p>
          {en ? 'The backlog is made of ' : 'backlog ประกอบด้วย '}
          <Term en="Product Backlog Item: one entry in the backlog. The lecturer writes it as PBI and numbers it PBI-1, PBI-2."
                th="Product Backlog Item: หนึ่งรายการใน backlog อาจารย์เขียนย่อว่า PBI และใส่เลข PBI-1, PBI-2">
            Product Backlog Items (PBIs)
          </Term>
          {en ? '. A PBI is more than a feature:' : ' PBI ไม่ได้มีแค่ฟีเจอร์:'}
        </p>
        <div className="compare-grid" style={grid(250)}>
          {pbiTypes.map(({ icon: Icon, name, ex }) => (
            <div className="compare-card" key={name}>
              <h4 style={iconRow}><Icon size={18} /> {name}</h4>
              <p>{ex}</p>
            </div>
          ))}
        </div>
        <ul>
          <li><strong>Change</strong>{en ? ': callers know their name, not their ticket number, so sort by last name.' : ': ลูกค้าที่โทรมารู้ชื่อ ไม่รู้เลข ticket จึงเรียงตามนามสกุล'}</li>
          <li><strong>Technical work</strong>{en ? ' belongs to no feature or defect, like upgrading MySQL. Write it as a story from the developer\'s role, with a "so that".' : ' ไม่อยู่ใต้ฟีเจอร์หรือ defect เช่นอัปเกรด MySQL เขียนเป็น story จาก role ของนักพัฒนาพร้อม "so that"'}</li>
          <li><strong>Knowledge acquisition</strong>{en ? ': a prototype or PoC when you are unsure of the architecture or whether it can be done.' : ': ทำ prototype หรือ PoC เมื่อไม่แน่ใจเรื่องสถาปัตยกรรมหรือว่าทำได้ไหม'}</li>
        </ul>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'Why keep them all in one backlog?' : 'ทำไมเก็บรวมใน backlog เดียว'}</span>
          {en
            ? 'It is all work the team must do. In one backlog the PO can compare a defect against a new feature. A defect that takes the system down jumps the queue, a rare one with a workaround can wait.'
            : 'ทั้งหมดคืองานของทีม อยู่ใน backlog เดียว PO เปรียบเทียบ defect กับฟีเจอร์ใหม่ได้ defect ที่ทำระบบล่มแซงคิว defect ที่เกิดน้อยและมีทางเลี่ยงรอได้'}
        </div>
        <p>{en ? 'Chasing only features piles up bugs until they block you. That is technical debt, covered later.' : 'เน้นแต่ฟีเจอร์ บั๊กจะสะสมจนไปต่อไม่ได้ นี่คือ technical debt สอนทีหลัง'}</p>

        <h3 className="sub-title">DEEP</h3>
        <p>{en ? 'The book\'s own mnemonic for a good backlog, not an industry standard.' : 'ตัวช่วยจำของหนังสือเองสำหรับ backlog ที่ดี ไม่ใช่มาตรฐาน'}</p>
        <div className="compare-grid" style={grid(240)}>
          {deep.map(([letter, name, e, th], i) => (
            <div className="compare-card" key={i}>
              <h4 style={iconRow}>
                <span style={{ background: 'var(--orange-dark)', color: 'var(--card)', borderRadius: '6px', padding: '0 10px', fontWeight: 700 }}>{letter}</span>
                {name}
              </h4>
              <p>{en ? e : th}</p>
            </div>
          ))}
        </div>

        <h3 className="sub-title">Detailed Appropriately vs Emergent</h3>
        <p>{en ? 'Both update the backlog. The difference is why.' : 'ทั้งคู่คืออัปเดต backlog ความต่างอยู่ที่เหตุผล'}</p>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4>Detailed Appropriately</h4>
            <p>{en ? 'Planned. Just-in-time detail when you are about to build, mostly by splitting a big item.' : 'วางแผนไว้ เติมรายละเอียดแบบ just-in-time ตอนใกล้ทำ ส่วนใหญ่คือแตกรายการใหญ่'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4>Emergent</h4>
            <p>{en ? 'Comes from the situation, not always a split: a PBI appears, is deleted, or its order or estimate changes.' : 'มาจากสถานการณ์ ไม่จำเป็นต้องเป็นการแตก อาจมี PBI ใหม่ ถูกลบ หรือเปลี่ยนลำดับหรือค่าประเมิน'}</p>
            <ul style={list}>
              <li>{en ? 'Customers change their minds.' : 'ลูกค้าเปลี่ยนใจ'}</li>
              <li>{en ? 'A competitor moves.' : 'คู่แข่งขยับ'}</li>
              <li>{en ? 'A technical problem, like an unmaintained library.' : 'ปัญหาเทคนิค เช่นไลบรารีที่ไม่มีคนดูแล'}</li>
            </ul>
          </div>
        </div>

        <h3 className="sub-title">{en ? 'Detail and size, top to bottom' : 'รายละเอียดและขนาด จากบนลงล่าง'}</h3>
        <p>{en ? 'Box size is effort. Size does not decide the order, a big item can be very important. Big ones lower down are just unsplit, because nobody has talked about them yet.' : 'ขนาดกล่องคือ effort ขนาดไม่ได้กำหนดลำดับ ของใหญ่ก็สำคัญมากได้ ของใหญ่ที่อยู่ล่างแค่ยังไม่ถูกแตก เพราะยังไม่มีใครคุยกัน'}</p>
        <BacklogDepth en={en} />
        <p>{en ? 'Tasks use hours. PBIs use story points (1, 2, 3, 5, 8, 13, then 20, 40, 100). Spaced numbers make correct estimates easier. Very large items get T-shirt sizes (S, M, L, XL).' : 'task ใช้ชั่วโมง PBI ใช้ story point (1, 2, 3, 5, 8, 13 แล้ว 20, 40, 100) ตัวเลขห่างกันทำให้ประเมินง่ายขึ้น รายการใหญ่มากใช้ขนาดเสื้อ (S, M, L, XL)'}</p>
        <p>{en ? 'Who estimates? Neither alone: the PO lacks the how, the developers lack the details. They talk.' : 'ใครประเมิน ไม่ใช่ใครคนเดียว PO ไม่รู้วิธีสร้าง นักพัฒนาไม่มีรายละเอียด จึงต้องคุยกัน'}</p>

        <h3 className="sub-title">Prioritized</h3>
        <h4 style={{ margin: '14px 0 8px' }}>{en ? 'How to prioritize' : 'จัดลำดับอย่างไร'}</h4>
        <div className="compare-grid" style={grid(220)}>
          {prioritize.map(([t, th, e]) => (
            <div className="compare-card" key={t}><h4>{t}</h4><p>{en ? e : th}</p></div>
          ))}
        </div>
        <p>{en ? 'You should be able to explain why you picked that order.' : 'ควรอธิบายได้ว่าทำไมเลือกลำดับนี้'}</p>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'The exam analogy' : 'เปรียบเทียบกับข้อสอบ'}</span>
          {en
            ? 'Look at value for time. A 5-mark question that takes 10 minutes is worth less per minute than a 1-mark one that takes 1 minute. Scan all questions first and do not get stuck on the first one you cannot do.'
            : 'ดูที่ value ต่อเวลา ข้อ 5 คะแนนที่ใช้ 10 นาที ได้คะแนนต่อนาทีน้อยกว่าข้อ 1 คะแนนที่ใช้ 1 นาที สแกนทุกข้อก่อน และอย่าติดที่ข้อแรกที่ทำไม่ได้'}
        </div>
      </section>

      {/* 04 REFINEMENT */}
      <section className="lesson" id="refinement">
        <div className="section-kicker"><span className="num">04</span><span className="line"></span></div>
        <h2 className="section-title">Refinement & Splitting</h2>
        <p>
          <Term en="Updating the Product Backlog. The older name was grooming. Refinement is the newer one, and it matches stepwise refinement."
                th="การอัปเดต Product Backlog ชื่อเดิมคือ grooming ชื่อใหม่คือ refinement ซึ่งสอดคล้องกับ stepwise refinement">
            Backlog refinement
          </Term>
          {en ? ' covers these activities:' : ' ประกอบด้วยกิจกรรม:'}
        </p>
        <div className="compare-grid" style={grid(220)}>
          {activities.map(([t, th, e]) => (
            <div className="compare-card" key={t}><h4>{t}</h4><p>{en ? e : th}</p></div>
          ))}
        </div>

        <h3 className="sub-title">{en ? 'Who does the grooming?' : 'ใครทำ grooming'}</h3>
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4 style={iconRow}><Target size={18} /> Product Owner</h4>
            <p>{en ? 'Accountable for the backlog, but does not work alone.' : 'accountable ต่อ backlog แต่ไม่ได้ทำคนเดียว'}</p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Users size={18} /> Scrum Team</h4>
            <p>{en ? 'Developers suggest and split PBIs, estimate, and give impact information for prioritizing.' : 'นักพัฒนาช่วยเสนอและแตก PBI ประเมิน และให้ข้อมูลผลกระทบสำหรับจัดลำดับ'}</p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Users size={18} /> Stakeholders</h4>
            <p>{en ? 'The PO talks to them, and may run workshops with external users and partners.' : 'PO คุยกับ stakeholders และอาจจัด workshop กับผู้ใช้และพันธมิตรภายนอก'}</p>
          </div>
        </div>

        <h3 className="sub-title">{en ? 'When does grooming happen?' : 'grooming เกิดขึ้นเมื่อไร'}</h3>
        <div className="compare-grid" style={grid(220)}>
          {when.map(([t, th, e]) => (
            <div className="compare-card" key={t}><h4 style={iconRow}><Clock size={18} /> {t}</h4><p>{en ? e : th}</p></div>
          ))}
        </div>
        <p>{en ? 'Not in the Retrospective: the Review is about the product, the Retrospective about the process. Done ahead, but not far ahead.' : 'ไม่เกิดใน Retrospective เพราะ Review เป็นเรื่องผลิตภัณฑ์ Retrospective เป็นเรื่องกระบวนการ ทำล่วงหน้าแต่ไม่ไกล'}</p>

        <h3 className="sub-title">{en ? 'Splitting PBIs' : 'การแตก PBI'}</h3>
        <p>
          {en
            ? 'Each piece must stay usable and demoable. Think of a cake: nobody cuts layers. You cut vertical slices, each with some front end, back end and database.'
            : 'แต่ละชิ้นต้องยังใช้งานและเดโมได้ นึกถึงเค้ก ไม่มีใครตัดเป็นชั้น เราตัดแนวตั้ง แต่ละชิ้นมี front end, back end และฐานข้อมูล'}
        </p>
        <CakeSlice en={en} />
        <div className="callout">
          <span className="tag" style={iconRow}><Scissors size={14} /> {en ? 'Horizontal vs vertical' : 'แนวนอน กับ แนวตั้ง'}</span>
          {en
            ? 'A front-end PBI can only demo with mock data, and a back-end PBI demos through Postman, where a stakeholder sees only pass or fail. So do not split by component or layer.'
            : 'PBI ของ front end เดโมได้แค่ข้อมูลปลอม PBI ของ back end เดโมผ่าน Postman ที่ stakeholder เห็นแค่ผ่านหรือไม่ผ่าน จึงไม่แตกตาม component หรือ layer'}
          <Story role="a customer" want="I can pay for my order" />
          <ul style={list}>
            <li>As a customer I can pay by <strong>wire transfer</strong></li>
            <li>As a customer I can pay with <strong>credit card</strong></li>
          </ul>
          <p style={{ marginTop: '8px' }}>{en ? 'Which first depends on context (PromptPay or cards). Either way, once one is done you can demo and use it.' : 'อันไหนก่อนขึ้นกับบริบท (PromptPay หรือบัตร) พอเสร็จหนึ่งอันก็เดโมและใช้ได้'}</p>
        </div>

        <h3 className="sub-title">{en ? '7 ways to split a PBI' : '7 วิธีแตก PBI'}</h3>
        <p>{en ? 'From an article, not the book. In the integrated project the PBIs come already split.' : 'มาจากบทความ ไม่ใช่หนังสือ ใน integrated project PBI แตกมาให้แล้ว'}</p>
        <div role="tablist" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', margin: '12px 0' }}>
          {splits.map(({ by }, i) => (
            <button
              key={by}
              role="tab"
              aria-selected={split === i}
              onClick={() => setSplit(i)}
              className="hero-chip vis-btn"
            >
              {i + 1}. {by}
            </button>
          ))}
        </div>
        <div className="compare-card" role="tabpanel" style={{ borderColor: 'var(--orange)' }}>
          <h4>{split + 1}. Split by {splits[split].by}</h4>
          <p style={{ color: 'var(--ink)', fontWeight: 600 }}>{splits[split].parent}</p>
          <ul style={{ ...list, marginTop: '10px' }}>
            {splits[split].kids.map(k => <li key={k}>{rich(k)}</li>)}
          </ul>
          <p style={{ marginTop: '10px' }}>{en ? splits[split].en : splits[split].th}</p>
        </div>
      </section>

      {/* 05 FIXED DATE */}
      <section className="lesson" id="fixed">
        <div className="section-kicker"><span className="num">05</span><span className="line"></span></div>
        <h2 className="section-title">Fixed Date Release Planning</h2>
        <p>
          {en
            ? 'The DSDM idea from Class 1 at release level. Date and cost are fixed, quality stays at baseline, features vary. Fixing scope is the traditional way.'
            : 'แนวคิด DSDM จากคลาส 1 ที่ระดับ release วันและต้นทุนคงที่ quality อยู่ที่ระดับพื้นฐาน ฟีเจอร์ปรับได้ การยึด scope คือแบบ traditional'}
        </p>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>Traditional approach</h4>
            <p><strong>Fixed:</strong> Features</p>
            <p><strong>Variable:</strong> Time and Cost</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4>DSDM approach</h4>
            <p><strong>Fixed:</strong> Time and Cost</p>
            <p><strong>Variable:</strong> Features</p>
          </div>
        </div>
        <p>{en ? 'Scrum is timebox based, so a fixed date fits. In the integrated project the lecturer fixes each Sprint end and does not extend it.' : 'Scrum ใช้ timebox จึงเข้ากับ fixed date ใน integrated project อาจารย์กำหนดวันจบ Sprint และไม่ขยายให้'}</p>

        <div className="callout">
          <span className="tag" style={iconRow}><Flag size={14} /> {en ? 'When does a timebox succeed?' : 'timebox จะสำเร็จเมื่อไร'}</span>
          {en ? 'A fixed date works only if you:' : 'fixed date ใช้ได้ต่อเมื่อ:'}
          <ol style={{ margin: '8px 0 0', paddingLeft: '20px' }}>
            <li>{en ? 'Take the highest-priority work first and estimate the time is enough. If everything is "must", you risk not finishing.' : 'หยิบงานสำคัญที่สุดก่อนและประเมินว่าเวลาพอ ถ้าทุกอย่างเป็น "must" เสี่ยงทำไม่ครบ'}</li>
            <li>{en ? 'Make it truly done, not "done on my machine". The lecturer checks the server. What "done" means comes next week as the Definition of Done.' : 'ทำให้เสร็จจริง ไม่ใช่เสร็จบนเครื่องตัวเอง อาจารย์ดูที่เซิร์ฟเวอร์ ความหมายของ "เสร็จ" คือ Definition of Done สัปดาห์หน้า'}</li>
            <li>{en ? 'Keep the MRFs truly small, so they do not fill all the time.' : 'MRFs ต้องเล็กจริง ไม่ให้เต็มเวลาที่มี'}</li>
          </ol>
        </div>

        <h3 className="sub-title">
          <Term en="Minimum Releasable Features: the smallest set of must-have features that must be in the release. Without them, releasing brings no benefit."
                th="Minimum Releasable Features: ชุดฟีเจอร์ must-have ที่เล็กที่สุดที่ต้องอยู่ใน release ถ้าไม่มี การปล่อยก็ไม่เกิดประโยชน์">
            MRFs
          </Term>
        </h3>
        <p>{en ? 'Not an MVP (something small enough to sell and use). An MRF is the must-have set without which a release is pointless, at the value and quality the customer expects.' : 'ไม่ใช่ MVP (ของเล็กพอจะขายและใช้) MRF คือชุด must-have ที่ถ้าไม่มี release ก็ไม่เกิดประโยชน์ ที่ value และ quality ตามที่ลูกค้าคาดหวัง'}</p>
        <TimeboxFill en={en} />
        <p>
          {en
            ? 'Why not 100% must? Taking too little out of fear gives small value, and the lecturer sees teams that commit to one item end up with one. If everything is must and you run late, you deliver nothing. So 60 to 70%, a rule of thumb from the book author, not a standard. The rest covers delays and an emergent MRF: something you did not think was needed that feedback says cannot be missing.'
            : 'ทำไมไม่ must 100% ถ้าหยิบน้อยเพราะกลัว value ก็น้อย อาจารย์เห็นทีมที่ commit งานเดียวได้งานเดียว ถ้าทุกอย่างเป็น must แล้วทำไม่ทันก็ส่งไม่ได้เลย จึงใช้ 60 ถึง 70% ซึ่งเป็นแนวของผู้เขียนหนังสือ ไม่ใช่มาตรฐาน ส่วนที่เหลือเผื่อล่าช้าและ MRF ที่เกิดใหม่ คือสิ่งที่ไม่คิดว่าต้องมีแต่ฟีดแบ็กบอกว่าขาดไม่ได้'}
        </p>
      </section>

      {/* 06 MOSCOW */}
      <section className="lesson" id="moscow">
        <div className="section-kicker"><span className="num">06</span><span className="line"></span></div>
        <h2 className="section-title">MoSCoW Prioritization</h2>
        <p>
          {en
            ? 'Timeboxing means picking the most important work first, so you need a way to rank it. DSDM chose MoSCoW. The lowercase "o"s only make it pronounceable.'
            : 'timebox ต้องหยิบงานสำคัญก่อน จึงต้องมีวิธีจัดระดับ DSDM เลือก MoSCoW ตัว "o" พิมพ์เล็กมีไว้ให้ออกเสียงได้'}
        </p>
        <div className="compare-grid" style={grid(250)}>
          {moscow.map(({ k, th, pts, tone }) => (
            <div className="compare-card" key={k} style={{ borderTop: `4px solid ${tone}` }}>
              <h4>{k}{!en && <span style={{ color: 'var(--ink-soft)', fontWeight: 400 }}> · {th}</span>}</h4>
              <ul style={list}>{pts.map(p => <li key={p}>{p}</li>)}</ul>
            </div>
          ))}
        </div>

        <h3 className="sub-title">{en ? 'Worked example: a score announcement system' : 'ตัวอย่าง: ระบบประกาศคะแนน'}</h3>
        <p>{en ? 'Two PBIs, add users and announce scores, but time for one. The value appears when scores are announced, so announcing is the Must.' : 'สอง PBI คือเพิ่มผู้ใช้กับประกาศคะแนน แต่มีเวลาทำอันเดียว value เกิดตอนประกาศคะแนน การประกาศจึงเป็น Must'}</p>
        <ul>
          <li>{en ? 'Add user is a Should. Workaround: the admin imports users from a CSV or Excel file.' : 'เพิ่มผู้ใช้เป็น Should workaround คือ admin import ผู้ใช้จากไฟล์ CSV หรือ Excel'}</li>
          <li>{en ? 'Announcing by email is the Must (no authentication needed). The web page is a Should, since the email covers it.' : 'ประกาศทางอีเมลเป็น Must (ไม่ต้อง authenticate) หน้าเว็บเป็น Should เพราะมีอีเมลอยู่แล้ว'}</li>
        </ul>
        <div className="callout tip">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> Workaround</span>
          {en
            ? 'Like a flood closing the usual road: another road gets you there, longer. A Must has no workaround. A Should has one (import from a file, an old system, paper). If users would be very unhappy without it, it may be a Must.'
            : 'เหมือนน้ำท่วมปิดถนนปกติ มีถนนอื่นไปถึง อ้อมกว่า Must ไม่มี workaround Should มี (นำเข้าจากไฟล์ ระบบเดิม กระดาษ) ถ้าผู้ใช้ไม่พอใจมากเมื่อไม่มี อาจเป็น Must'}
        </div>
        <ul>
          <li><strong>Could have</strong>{en ? ': desirable, matters less than a Should.' : ': มีก็ดี สำคัญน้อยกว่า Should'}</li>
          <li><strong>Won't have</strong>{en ? ': says clearly the item is out of this timebox. It can be reconsidered later.' : ': บอกชัดว่าไม่อยู่ใน timebox นี้ ประเมินใหม่ภายหลังได้'}</li>
        </ul>

        <h3 className="sub-title">{en ? 'Balancing the priorities' : 'การถ่วงสมดุลลำดับความสำคัญ'}</h3>
        <MoscowCut en={en} />
        <p>{en ? 'Not from the book. One way to fill a timebox. The lecturer might use only Must and Should.' : 'ไม่ได้มาจากหนังสือ เป็นวิธีหนึ่งในการใส่งานเข้า timebox อาจารย์อาจใช้แค่ Must กับ Should'}</p>
        <div className="callout">
          <span className="tag" style={iconRow}><Flag size={14} /> {en ? 'MoSCoW works per timebox' : 'MoSCoW ทำงานในระดับ timebox'}</span>
          {en
            ? 'Product, release and Sprint each have a timebox. "Add user" can be a Must for the project but a Should in release 1.'
            : 'product, release และ Sprint มี timebox ของตัวเอง "เพิ่มผู้ใช้" เป็น Must ระดับโครงการ แต่เป็น Should ใน release 1 ได้'}
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'If a Should is not finished in release 1, does it move to release 2?' : 'ถ้าทำ Should ไม่ทันใน release 1 ต้องย้ายไป release 2 ไหม'}</span>
          {en
            ? 'Yes if it is still valuable and expected. If feedback says it is not needed, it can move to release 3 or change. It depends on whether the need changed.'
            : 'ใช่ ถ้ายังมี value และยังคาดหวัง ถ้าฟีดแบ็กบอกว่าไม่จำเป็นก็ย้ายไป release 3 หรือเปลี่ยนได้ ขึ้นกับว่าความต้องการเปลี่ยนไหม'}
        </div>

        <h3 className="sub-title">{en ? 'Location of the must-have line' : 'ตำแหน่งของเส้น must-have'}</h3>
        <p>
          {en ? 'Estimates are in story points. Use ' : 'ประเมินเป็น story point ใช้ '}
          <Term en="The team's speed. Count how many story points it finished per Sprint in the past. A team with a velocity of 20 and 4 Sprints is expected to finish about 80. A velocity of 25 gives 100."
                th="ความเร็วของทีม นับจาก story point ที่ทีมทำได้ต่อ Sprint ในอดีต ทีมที่ velocity 20 กับ 4 Sprint คาดว่าทำได้ประมาณ 80 ถ้า velocity 25 ได้ 100">
            velocity
          </Term>
          {en ? '. Say the team can do ' : ' สมมติทีมทำได้ระหว่าง '}
          <strong>108 {en ? 'to' : 'ถึง'} 132 story points</strong>
          {en ? '. Below 108 is sure, above 132 is impossible. Where does the Must line fall?' : ' ต่ำกว่า 108 แน่ใจว่าทำได้ เกิน 132 ทำไม่ได้ เส้น Must ควรอยู่ตรงไหน'}
        </p>
        <VelocityLine scenarios={scenarios} en={en} />
        <p>{en ? 'So keep Must around 60 to 70% and put only sure things in it.' : 'จึงใส่ Must ประมาณ 60 ถึง 70% และเฉพาะสิ่งที่มั่นใจ'}</p>
      </section>

      {/* 07 CASE */}
      <section className="lesson" id="case">
        <div className="section-kicker"><span className="num">07</span><span className="line"></span></div>
        <h2 className="section-title">Case Study: Integrated Project 2023</h2>
        <p>
          {en
            ? '14 PBIs, 8 marked Must have, no Won\'t have. The lecturer ordered them into four groups and walked through them as Sprints 1 to 4, starting light:'
            : '14 PBI, 8 อันเป็น Must have, ไม่มี Won\'t have อาจารย์เรียงเป็นสี่กลุ่มและเล่าเป็น Sprint 1 ถึง 4 โดยเริ่มเบาๆ:'}
        </p>
        <ul>
          <li><strong>1.</strong>{en ? ' View: the list and a task\'s detail.' : ' view: รายการและรายละเอียดของงาน'}</li>
          <li><strong>2.</strong>{en ? ' Add, delete, edit (split by operation).' : ' เพิ่ม ลบ แก้ (แตกตาม operation)'}</li>
          <li><strong>3.</strong>{en ? ' Statuses: add, edit, delete, nested public path.' : ' สถานะ เพิ่ม แก้ ลบ และ nested public path'}</li>
          <li><strong>4.</strong>{en ? ' Sort, filter, limit tasks per status (Doing at most 5), validate input.' : ' เรียง กรอง จำกัดงานต่อสถานะ (Doing ไม่เกิน 5) ตรวจสอบ input'}</li>
        </ul>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th>PBI #</th><th>PBI name</th><th>Release</th></tr></thead>
            <tbody>
              {caseRows.map(([n, name, r]) => (
                <tr key={n}>
                  <td>{n}</td><td><code>{name}</code></td>
                  <td><span style={{ background: 'var(--orange-soft)', color: 'var(--orange-dark)', fontWeight: 700, borderRadius: '6px', padding: '2px 10px' }}>{r}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul>
          <li>{en ? 'Validation is split into front end and back end, since the back end should validate too.' : 'การตรวจ input แยก front end กับ back end เพราะ back end ก็ควรตรวจด้วย'}</li>
          <li>{en ? 'Do not jump ahead: delete makes no sense before add exists.' : 'ห้ามกระโดดข้าม delete ไม่สมเหตุสมผลก่อนมี add'}</li>
          <li>{en ? 'The score depends on how many you finish and how long it takes.' : 'คะแนนขึ้นกับจำนวนที่ทำเสร็จและเวลาที่ใช้'}</li>
        </ul>
        <div className="callout warn">
          <span className="tag" style={iconRow}><ShieldAlert size={14} /> {en ? 'What the slide export lost' : 'สิ่งที่หายไปตอนแปลงสไลด์'}</span>
          {en
            ? 'The Must/Should/Could colours were lost in the export, so no priority is assigned to each PBI here.'
            : 'สี Must/Should/Could หายไปตอนแปลงสไลด์ จึงไม่ได้กำหนดลำดับความสำคัญให้แต่ละ PBI'}
        </div>

        <h3 className="sub-title">{en ? 'PBI 1 and PBI 2 conditions' : 'เงื่อนไขของ PBI 1 และ PBI 2'}</h3>
        <p>{en ? 'Earlier years gave a PBI number, a name and conditions, not user stories. This year the class will ask the PO for the details together instead of getting a full document.' : 'ปีก่อนๆ ให้เลข PBI ชื่อ และเงื่อนไข ไม่ใช่ user story ปีนี้ทั้งชั้นจะช่วยกันถาม PO แทนการแจกเอกสารละเอียดครบ'}</p>
        <div className="compare-grid" style={grid(300)}>
          <div className="compare-card">
            <h4>1. VIEW-TASK-TABLE VIEW</h4>
            <ul style={list}>
              <li>List all tasks in table view, with <strong>no pagination</strong>.</li>
              <li>The table shows task <strong>Title, Assignees, Status</strong>.</li>
              <li>Tasks are sorted in <strong>ascending order of created time</strong>.</li>
              <li>If there is no task in the board, a table with <strong>no record</strong> is shown.</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4>2. VIEW-TASK-DETAIL</h4>
            <ul style={list}>
              <li>Clicking a task's title shows its detail in a <strong>modal window</strong>.</li>
              <li>Detail includes <strong>Title, Description, Assignees, Status, Created date, Updated date</strong>.</li>
              <li>If the description is null or empty, show <strong>'No description provided'</strong> in italic and grey.</li>
              <li>If the Status is null or empty, show <strong>'Unassigned'</strong> in italic and grey.</li>
              <li>Dates are shown in <strong>local timezone</strong>, with an identifier such as 'Asia/Bangkok'.</li>
              <li>If the requested task id does not exist, the backend returns <strong>404</strong> and the frontend shows <strong>"The requested task does not exist"</strong> and redirects to the previous page.</li>
            </ul>
          </div>
        </div>

        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {en ? 'Recap' : 'สรุป'}</span>
          <ul>
            <li><strong>Product Backlog:</strong> {en ? 'user stories, PBI types, DEEP, refinement, splitting.' : 'user stories, ประเภท PBI, DEEP, refinement, การแตก PBI'}</li>
            <li><strong>Fixed Date Release Planning:</strong> {en ? 'time fixed, features variable, MRFs at 60 to 70%, MoSCoW.' : 'เวลาคงที่ ฟีเจอร์ปรับได้ MRFs 60 ถึง 70% และ MoSCoW'}</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
