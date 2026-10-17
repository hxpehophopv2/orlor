import React, { useEffect, useRef } from 'react';
import { useI18n } from '../context/I18nContext';
import { IncrementTower, FixedVsVariable, RelayVsRugby, LoopDiagram, EffortChart } from '../components/INT144Visuals';
import {
  Layers, Heart, Users, Handshake, FileText, RefreshCw, Clock, Eye, Search, SlidersHorizontal,
  Star, Quote, ShieldAlert, Package, Zap, Gem, Cpu, TrendingUp, Shield,
} from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };

export default function INT144_Class1() {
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

  const manifesto = [
    { icon: Users, win: 'Individuals and interactions', lose: 'processes and tools',
      en: 'You need both. Strong people who do not work together get nowhere.',
      th: 'ต้องมีทั้งสองอย่าง คนเก่งที่ไม่ทำงานร่วมกันก็ไม่ไปไหน' },
    { icon: Package, win: 'Working software', lose: 'comprehensive documentation',
      en: 'The customer gets value when the software works. Documents still matter.',
      th: 'ลูกค้าได้คุณค่าเมื่อซอฟต์แวร์ใช้งานได้ เอกสารยังสำคัญอยู่' },
    { icon: Handshake, win: 'Customer collaboration', lose: 'contract negotiation',
      en: 'After signing, the haggling starts: late delivery, partial delivery, extra fees. Working together beats negotiating.',
      th: 'หลังเซ็นสัญญาก็ต้องต่อรองกัน ขอส่งช้า ส่งบางส่วน คิดเงินเพิ่ม การทำงานร่วมกันดีกว่าการต่อรอง' },
    { icon: RefreshCw, win: 'Responding to change', lose: 'following a plan',
      en: 'Plans are made before we fully understand the problem. Following one is bad only when you ignore that the needs changed.',
      th: 'แผนถูกวางตอนที่ยังเข้าใจปัญหาไม่ครบ การทำตามแผนจะแย่เมื่อไม่สนใจว่าความต้องการเปลี่ยน' },
  ];

  const principles = [
    ['Satisfy the customer',
      'Deliver valuable software early and continuously. Working is not enough, it must be valuable.',
      'ส่งมอบซอฟต์แวร์ที่มีคุณค่าตั้งแต่เนิ่นๆ และต่อเนื่อง แค่ใช้งานได้ยังไม่พอ ต้องมีคุณค่า'],
    ['Deliver frequently',
      'Every couple of weeks to couple of months, shorter is better. Deliver means handing it to the customer. Release means users get it, and the business decides that.',
      'ทุกไม่กี่สัปดาห์ถึงไม่กี่เดือน ยิ่งสั้นยิ่งดี deliver คือส่งให้ลูกค้า release คือปล่อยให้ผู้ใช้ ซึ่งฝั่งธุรกิจตัดสินใจ'],
    ['Welcome changing requirements',
      'Even late in development. The business decides, and the dev team explains the impact on time.',
      'แม้อยู่ช่วงท้าย ฝั่งธุรกิจตัดสินใจ ทีมพัฒนาชี้แจงผลกระทบด้านเวลา'],
    ['Work together daily',
      'Business people and developers, every day. Waiting a week for an answer breaks the plan, and guessing creates waste.',
      'ฝ่ายธุรกิจและนักพัฒนาทำงานร่วมกันทุกวัน รอคำตอบหนึ่งสัปดาห์แผนก็พัง ถ้าเดาก็เป็น waste'],
    ['Motivated individuals',
      'Give them the environment and support, then trust them. Real motivation comes from seeing the work has value, not from money or scores.',
      'ให้สภาพแวดล้อมและการสนับสนุน แล้วไว้ใจ แรงจูงใจจริงมาจากการเห็นคุณค่าของงาน ไม่ใช่เงินหรือคะแนน'],
    ['Face-to-face conversation',
      'The most effective way to share information. Nodding is not proof, so ask them to say it back.',
      'วิธีสื่อสารที่ได้ผลที่สุด การพยักหน้ายังไม่ใช่หลักฐาน ให้ถามกลับให้เขาพูดสิ่งที่เข้าใจ'],
    ['Self-organizing teams',
      'The people doing the work know the problems best, so the team decides who does what and how.',
      'คนที่ทำงานจริงรู้ปัญหาดีที่สุด ทีมจึงตัดสินใจเองว่าใครทำอะไรและอย่างไร'],
    ['Technical excellence',
      'Good design and skill make the team more agile. Well-designed code is easier to change.',
      'การออกแบบและทักษะที่ดีทำให้ทีมคล่องตัว โค้ดที่ออกแบบดีแก้ไขง่ายกว่า'],
    ['Simplicity',
      'The art of maximizing the amount of work not done. Make the complex simple and do only what is necessary.',
      'ศิลปะของการทำให้งานที่ไม่ต้องทำมีมากที่สุด ทำสิ่งซับซ้อนให้ง่ายและทำเท่าที่จำเป็น'],
    ['Working software',
      'The primary measure of progress. Waterfall counts a finished document, Agile counts software that works.',
      'ตัววัดความคืบหน้าหลัก waterfall นับว่าเอกสารเสร็จ ส่วน agile นับว่าซอฟต์แวร์ทำงานได้'],
    ['Sustainable development',
      'A pace the team can keep. Think marathon, not 100 m. Constant means a small gap between the highest and lowest effort.',
      'จังหวะที่ทีมรักษาได้ นึกถึงมาราธอน ไม่ใช่วิ่งร้อยเมตร คงที่คือช่วงหนักสุดกับเบาสุดต่างกันไม่มาก'],
    ['Reflect, tune, adjust',
      'Look back at regular intervals, starting with yourself, then act on it. Once a year is too rare.',
      'ย้อนดูเป็นระยะ เริ่มจากตัวเอง แล้วลงมือปรับ ปีละครั้งน้อยเกินไป'],
  ];

  const heart = [
    { icon: Handshake, name: 'Collaborate',
      en: 'Work with others to come up with ideas and improve them.',
      th: 'ทำงานร่วมกับคนอื่นเพื่อคิดไอเดียและพัฒนาให้ดีขึ้น' },
    { icon: Package, name: 'Deliver',
      en: 'An idea is only an idea until it meets reality. Build a small probe quickly and test it.',
      th: 'ไอเดียยังเป็นแค่ไอเดียจนกว่าจะเจอความเป็นจริง ทำส่วนเล็กๆ ทดลองเร็วๆ' },
    { icon: Eye, name: 'Reflect',
      en: 'Look back at what you learned from the work and the feedback.',
      th: 'ย้อนดูว่าเรียนรู้อะไรจากการทำงานและฟีดแบ็ก' },
    { icon: TrendingUp, name: 'Improve',
      en: 'Reflecting alone is not enough. Act to improve the idea, the product and the way you work.',
      th: 'แค่สะท้อนยังไม่พอ ต้องลงมือปรับปรุงทั้งไอเดีย ผลิตภัณฑ์ และวิธีทำงาน' },
  ];

  const methods = [
    { name: 'Extreme Programming (XP)',
      en: 'Technical practices like test-driven development and pair programming. Most teams combine it with Scrum.',
      th: 'แนวปฏิบัติด้านเทคนิค เช่น test-driven development และ pair programming ทีมส่วนใหญ่ใช้ร่วมกับ Scrum' },
    { name: 'Scrum Framework', focus: true,
      en: 'A project management framework built on timeboxes. It does not say how to develop software.',
      th: 'กรอบงานบริหารโครงการที่ใช้ timebox ไม่ได้กำหนดว่าต้องพัฒนาซอฟต์แวร์อย่างไร' },
    { name: 'DSDM',
      en: 'Timeboxed delivery. Workshops define the requirements and get everyone to agree.',
      th: 'ส่งมอบแบบ timebox ใช้ workshop กำหนดความต้องการและให้ทุกฝ่ายตกลงกัน' },
    { name: 'Crystal',
      en: 'Focuses on people. The approach depends on team size and how critical the product is.',
      th: 'เน้นที่คน วิธีทำงานขึ้นกับขนาดทีมและความสำคัญของผลิตภัณฑ์' },
    { name: 'Feature-Driven Development (FDD)',
      en: 'Build a rough architecture first, then deliver functionality bit by bit.',
      th: 'สร้างกรอบสถาปัตยกรรมแบบหยาบก่อน แล้วส่งมอบฟังก์ชันทีละส่วน' },
  ];

  const traits = [
    ['Built-in instability', 'A big goal with no instructions on how. Example: a printer with the same capability at half the cost in six months.',
      'โจทย์ใหญ่ที่ไม่บอกวิธีทำ ตัวอย่าง: เครื่องพิมพ์ความสามารถเท่าเดิมแต่ต้นทุนครึ่งเดียวใน 6 เดือน'],
    ['Self-organizing project teams', 'Management does not dictate the method. The term comes from this paper.',
      'ผู้บริหารไม่สั่งวิธีทำ คำว่า self-organizing มาจากงานวิจัยนี้'],
    ['Overlapping development phases', 'Work runs in parallel, not phase after phase.',
      'งานเกิดคู่ขนานกัน ไม่รอ phase ก่อนหน้า'],
    ['Multilearning', 'People from marketing, finance and support join the team and learn across disciplines.',
      'คนจากมาร์เก็ตติ้ง การเงิน ซัพพอร์ตเข้ามาในทีม เรียนรู้ข้ามศาสตร์'],
    ['Subtle control', 'Trust, support and checks, so the team stays on track.',
      'ไว้ใจ สนับสนุน และตรวจสอบ เพื่อไม่ให้ทีมออกนอกทาง'],
    ['Organizational transfer of learning', 'What the team learned is shared outside the team.',
      'สิ่งที่ทีมเรียนรู้ถูกแบ่งปันให้คนนอกทีม'],
  ];

  const pillars = [
    { icon: Eye, name: 'Transparency',
      en: 'Make progress and the work visible so everyone understands the same thing. Misunderstanding is the biggest problem in software development.',
      th: 'ทำให้ความก้าวหน้าและงานมองเห็นได้ เพื่อให้ทุกคนเข้าใจตรงกัน ความเข้าใจไม่ตรงกันคือปัญหาหลักของการพัฒนาซอฟต์แวร์',
      points: [
        ['If there is a problem, tell the team instead of hiding it.', 'ถ้ามีปัญหาก็บอกทีมแทนที่จะปกปิด'],
        ['Share one definition of Done.', 'ใช้นิยามของ Done เดียวกัน'],
      ] },
    { icon: Search, name: 'Inspection',
      en: 'Check the product, the progress and how the team works. Look for the gap between expected and actual.',
      th: 'ตรวจสอบผลิตภัณฑ์ ความก้าวหน้า และวิธีทำงาน เพื่อหาความต่างระหว่างที่คาดกับที่ได้',
      points: [
        ['Often enough to catch problems, not so often it blocks the work.', 'ถี่พอจะเจอปัญหา แต่ไม่ถี่จนขวางงาน'],
        ['The Sprint Review inspects the product.', 'Sprint Review ตรวจสอบผลิตภัณฑ์'],
      ] },
    { icon: SlidersHorizontal, name: 'Adaptation',
      en: 'If something drifts out of limits, adjust the process or product right away so the gap does not grow.',
      th: 'ถ้ามีอะไรเบี่ยงออกนอกขอบเขต ให้ปรับกระบวนการหรือผลิตภัณฑ์ทันที ไม่ให้ความต่างโตขึ้น',
      points: [
        ['Keeping on after you know it is off means fixing much more later.', 'รู้ว่าไม่ตรงแล้วทำต่อ ต้องกลับมาแก้มากขึ้น'],
      ] },
  ];

  const effort = [
    ['Requirements', 3, 2, 1, 1],
    ['Analysis', 1, 3, 2, 1],
    ['Design', 1, 2, 3, 1],
    ['Implementation', 1, 2, 4, 2],
    ['Test', 1, 1, 2, 3],
  ];

  return (
    <main ref={mainRef} className="int144-theme">
      {/* HERO */}
      <div className="hero">
        <span className="eyebrow-badge">INT144 · Agile Software Development</span>
        <h1>{en ? 'Agile Review, Principles & Scrum Concepts' : 'Agile Review, Principles และแนวคิด Scrum'}</h1>
        <p className="lede">
          {en
            ? 'Why we build in short loops, what the Manifesto and the 12 principles say, and where Scrum comes from.'
            : 'ทำไมเราพัฒนาเป็นรอบสั้นๆ Manifesto และหลักการ 12 ข้อพูดว่าอะไร และ Scrum มาจากไหน'}
        </p>
        <div className="hero-chips">
          <a className="hero-chip" href="#iterative">Iterative & Incremental</a>
          <a className="hero-chip" href="#manifesto">Agile Manifesto</a>
          <a className="hero-chip" href="#policies">Policies & DSDM</a>
          <a className="hero-chip" href="#principles">12 Principles</a>
          <a className="hero-chip" href="#heart">Heart of Agile</a>
          <a className="hero-chip" href="#methods">Lightweight Methods</a>
          <a className="hero-chip" href="#scrum">What is Scrum</a>
          <a className="hero-chip" href="#pillars">Three Pillars</a>
        </div>
      </div>

      {/* 01 ITERATIVE */}
      <section className="lesson" id="iterative">
        <div className="section-kicker"><span className="num">01</span><span className="line"></span></div>
        <h2 className="section-title">Iterative & Incremental Development</h2>
        <p>
          {en
            ? 'Agile builds in a loop and every round adds to the last. Waterfall plans every feature at once and releases once at the end.'
            : 'Agile พัฒนาเป็นวง และทุกรอบเพิ่มต่อจากรอบก่อน ส่วน waterfall วางแผนทุกฟีเจอร์พร้อมกันและ release ครั้งเดียวตอนจบ'}
        </p>
        <p>
          {en
            ? 'Car example: you cannot properly test a wheel until the whole car exists. If you rebuild each version from scratch, like a motorcycle then a car, that is a prototype, not an increment.'
            : 'ตัวอย่างรถ: ล้ออย่างเดียวทดสอบไม่ดีจนกว่าจะประกอบเป็นรถทั้งคัน ถ้าทิ้งแล้วทำใหม่ทุกเวอร์ชัน เช่นมอเตอร์ไซค์เป็นรถยนต์ นั่นคือ prototype ไม่ใช่ increment'}
        </p>
        <p>
          <Term en="Do the most important part first. Sketch the skeleton, then add detail. If you add detail too early and things change, you redraw it and the effort is wasted."
                th="ทำส่วนที่สำคัญที่สุดก่อน วาดโครงก่อนแล้วค่อยลงรายละเอียด ถ้าลงรายละเอียดเร็วเกินไปแล้วต้องปรับ ก็ต้องวาดใหม่และเสียแรงเปล่า">
            Stepwise refinement
          </Term>
          {en
            ? ' is the idea behind it. Short rounds also give faster feedback, because software is hard to picture until it runs.'
            : ' คือแนวคิดเบื้องหลัง รอบสั้นให้ฟีดแบ็กเร็วขึ้น เพราะซอฟต์แวร์จับต้องยากจนกว่าจะรัน'}
        </p>

        <h3 className="sub-title">{en ? 'Incremental delivery: features A to F over 4 iterations' : 'Incremental delivery: ฟีเจอร์ A ถึง F ใน 4 iterations'}</h3>
        <IncrementTower en={en} />

        <div className="callout tip">
          <span className="tag">{en ? 'Example from the integrated project' : 'ตัวอย่างจาก integrated project'}</span>
          {en
            ? 'A student list. Iteration 1: view the list, front end to database. Iteration 2: add. Iteration 3: delete.'
            : 'รายชื่อนักศึกษา Iteration 1: ดูรายชื่อ เชื่อม front end ถึงฐานข้อมูล Iteration 2: เพิ่ม Iteration 3: ลบ'}
        </div>

        <div className="callout">
          <span className="tag">{en ? 'What does Agile care about most?' : 'Agile ให้ความสำคัญกับอะไรมากที่สุด'}</span>
          {en
            ? 'Value. Fast work nobody can use has no value for the customer.'
            : 'Value ทำเร็วแต่เอาไปใช้ไม่ได้ ก็ไม่มีคุณค่ากับลูกค้า'}
        </div>

        <h3 className="sub-title">{en ? 'Effort per workflow across phases' : 'ปริมาณงานของแต่ละ workflow ในแต่ละ phase'}</h3>
        <p>
          {en
            ? 'Every workflow runs in every phase. Only the effort shifts.'
            : 'ทุก workflow ทำงานในทุก phase แต่ปริมาณงานเปลี่ยนไปตามช่วงเวลา'}
        </p>
        <EffortChart en={en} data={effort} phases={['Inception', 'Elaboration', 'Construction', 'Transition']} />
        <p>
          {en
            ? 'Requirements peak early, Analysis in Elaboration, Design and Implementation in Construction, Test in Transition.'
            : 'Requirements สูงตอนต้น Analysis สูงใน Elaboration, Design และ Implementation สูงใน Construction และ Test สูงใน Transition'}
        </p>
      </section>

      {/* 02 MANIFESTO */}
      <section className="lesson" id="manifesto">
        <div className="section-kicker"><span className="num">02</span><span className="line"></span></div>
        <h2 className="section-title">Agile Manifesto</h2>
        <p>
          {en
            ? '17 people who had each improved how they build software compared notes and found what their methods shared.'
            : 'คน 17 คนที่ต่างปรับปรุงวิธีพัฒนาซอฟต์แวร์ของตัวเอง พอมาคุยกันก็พบสิ่งที่เหมือนกัน'}
        </p>
        <div className="callout">
          <span className="tag" style={iconRow}><Quote size={14} /> Agile Manifesto for Software Development</span>
          {en
            ? 'We are uncovering better ways of developing software by doing it and helping others do it. Through this work we have come to value:'
            : 'เราค้นพบวิธีพัฒนาซอฟต์แวร์ที่ดีขึ้นด้วยการลงมือทำและช่วยผู้อื่นทำ จากงานนี้เราจึงให้คุณค่ากับ:'}
        </div>
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))' }}>
          {manifesto.map(({ icon: Icon, win, lose, ...d }) => (
            <div className="compare-card" key={win}>
              <h4 style={iconRow}><Icon size={18} /> {win}</h4>
              <p style={{ fontWeight: 600, color: 'var(--ink)' }}>
                {en ? 'over' : 'มากกว่า'} <s style={{ color: 'var(--ink-soft)', fontWeight: 400 }}>{lose}</s>
              </p>
              <p style={{ marginTop: '8px' }}>{en ? d.en : d.th}</p>
            </div>
          ))}
        </div>
        <div className="callout warn">
          <span className="tag">{en ? 'Read it carefully' : 'อ่านให้ละเอียด'}</span>
          {en
            ? 'The right side has value too, the left is valued more. Process and tools matter. Scrum just chooses not to prescribe them.'
            : 'ทางขวาก็มีคุณค่า เพียงทางซ้ายมีคุณค่ากว่า process และ tools สำคัญ เพียงแต่ Scrum เลือกไม่กำหนด'}
        </div>
      </section>

      {/* 03 POLICIES + DSDM */}
      <section className="lesson" id="policies">
        <div className="section-kicker"><span className="num">03</span><span className="line"></span></div>
        <h2 className="section-title">Common Policies & DSDM</h2>
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
          <div className="compare-card">
            <h4 style={iconRow}><Clock size={18} /> Short iterations</h4>
            <p>{en ? '1 to 4 weeks, usually 2 or 1.' : '1 ถึง 4 สัปดาห์ ส่วนใหญ่ 2 หรือ 1 สัปดาห์'}</p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Clock size={18} /> Timeboxing</h4>
            <p>
              <Term en="A hard deadline that cannot move. When the time is up you stop, so you have to pick the most important work first."
                    th="เส้นตายที่ขยับไม่ได้ พอหมดเวลาก็ต้องหยุด จึงต้องเลือกงานที่สำคัญที่สุดมาทำก่อน">
                Timeboxing
              </Term>
              {en ? ' forces you to pick the important work first.' : ' บังคับให้เลือกงานสำคัญก่อน'}
            </p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Zap size={18} /> Just-in-time</h4>
            <p>
              <Term en="Gather and work out the detail of requirements only when you are about to build them."
                    th="เก็บและลงรายละเอียด requirements เมื่อใกล้จะเริ่มทำจริงเท่านั้น">
                Just-in-time
              </Term>
              {en
                ? ' requirements. Collected early, people forget and cut features become waste.'
                : ' requirements เก็บล่วงหน้าแล้วคนลืม และฟีเจอร์ที่ถูกตัดกลายเป็น waste'}
            </p>
          </div>
          <div className="compare-card">
            <h4 style={iconRow}><Users size={18} /> Close communication</h4>
            <p>{en ? 'Same room or next room. Messages cause misunderstandings, face to face shows if the other person follows.' : 'ห้องเดียวกันหรือติดกัน ข้อความทำให้เข้าใจผิดได้ การเจอหน้ากันเห็นว่าอีกฝ่ายเข้าใจไหม'}</p>
          </div>
        </div>

        <h3 className="sub-title">
          <Term en="Dynamic Systems Development Method. Its key idea is deciding what is fixed and what is variable."
                th="Dynamic Systems Development Method แนวคิดหลักคือตัดสินใจว่าอะไรคงที่และอะไรปรับได้">
            DSDM
          </Term>
          {en ? ': what is fixed, what is variable' : ': อะไรคงที่ อะไรปรับได้'}
        </h3>
        <p>
          {en
            ? 'A project has cost, time and scope, with quality in the middle. Quality takes the hit when any of them gets squeezed.'
            : 'โครงการมี cost, time และ scope โดย quality อยู่ตรงกลาง และคุณภาพตกเมื่ออย่างใดอย่างหนึ่งถูกบีบ'}
        </p>
        <FixedVsVariable en={en} />
        <ul>
          <li><strong>Time</strong>{en ? ': fixed by timeboxing.' : ': คงที่ด้วย timeboxing'}</li>
          <li><strong>Cost</strong>{en ? ': mostly wages, so fixed time and no overtime means fixed cost.' : ': ส่วนใหญ่คือค่าจ้าง เวลาคงที่และไม่มีโอที ต้นทุนก็คงที่'}</li>
          <li><strong>Quality</strong>{en ? ': the level the customer expects. If not agreed, quality is cut first.' : ': ระดับที่ลูกค้าคาดหวัง ถ้าไม่ตกลงกัน คุณภาพจะถูกลดก่อน'}</li>
          <li><strong>Features</strong>{en ? ': what flexes. Needs stay, wants get cut first. Priority comes in Class 3.' : ': ส่วนที่ยืดหยุ่น need อยู่ want ถูกตัดก่อน เรื่อง priority เรียนในคลาส 3'}</li>
        </ul>
        <div className="callout tip">
          <span className="tag">{en ? 'Meeting analogy' : 'เปรียบเทียบกับการประชุม'}</span>
          {en
            ? 'Six topics, 30 minutes. Start with the most important and add the rest if time is left.'
            : '6 หัวข้อ 30 นาที เริ่มจากหัวข้อสำคัญที่สุด ถ้าเหลือเวลาค่อยทำที่เหลือ'}
        </div>

        <div className="callout">
          <span className="tag" style={iconRow}><Quote size={14} /> Ron Jeffries, 2018</span>
          {en
            ? 'Start with a cross-functional team with a business connection, plan and build in one- or two-week cycles, show everyone your real, running, tested software after each cycle, and after each cycle sit down and devise real ways to improve. What is better than that? Convince me.'
            : 'เริ่มจากทีม cross-functional ที่เชื่อมกับธุรกิจ วางแผนและสร้างในรอบ 1 ถึง 2 สัปดาห์ แสดงซอฟต์แวร์ที่ทำงานจริงและผ่านการทดสอบให้ทุกคนดูทุกรอบ แล้วนั่งคุยหาวิธีปรับปรุงจริงๆ ทุกรอบ มีอะไรดีกว่านี้ไหม'}
        </div>
        <ul>
          <li>{en ? 'Feedback should come from the business, not from ourselves.' : 'ฟีดแบ็กควรมาจากฝั่งธุรกิจ ไม่ใช่กันเอง'}</li>
          <li>{en ? 'Test before you show it, or bugs waste the feedback.' : 'ทดสอบก่อนให้ดู ไม่งั้นบั๊กทำให้ฟีดแบ็กเสียเปล่า'}</li>
        </ul>

        <div className="callout tip">
          <span className="tag" style={iconRow}><Quote size={14} /> Mary Poppendieck</span>
          {en
            ? 'These days we do not program software module by module. We program software feature by feature.'
            : 'ทุกวันนี้เราไม่ได้เขียนซอฟต์แวร์ทีละโมดูลอีกต่อไป แต่เขียนทีละฟีเจอร์'}
        </div>
        <p>
          {en
            ? 'Example: a sprint has 3 items and 3 people. One item each may leave all three unfinished. All three on item 1, then 2, then 3 leaves at least one done. In the integrated project the score depends on items completed.'
            : 'ตัวอย่าง: sprint มี 3 งาน 3 คน ถ้าคนละงาน อาจไม่เสร็จเลย ถ้าทั้งสามช่วยกันทำงาน 1 แล้ว 2 แล้ว 3 อย่างน้อยเสร็จหนึ่งงาน ใน integrated project คะแนนขึ้นกับจำนวนงานที่เสร็จ'}
        </p>
      </section>

      {/* 04 PRINCIPLES */}
      <section className="lesson" id="principles">
        <div className="section-kicker"><span className="num">04</span><span className="line"></span></div>
        <h2 className="section-title">12 Principles behind the Manifesto</h2>
        <p>
          {en
            ? 'Added because the Manifesto leaves room for interpretation. The original list has no numbers, so the order may differ.'
            : 'เพิ่มเพราะ Manifesto ยังต้องตีความ รายการต้นฉบับไม่มีตัวเลข ลำดับจึงอาจต่างจากต้นฉบับ'}
        </p>
        <ol style={{ listStyle: 'none', padding: 0, margin: '18px 0', display: 'grid', gap: '10px' }}>
          {principles.map(([title, detail, th], i) => (
            <li key={title} style={{
              display: 'grid', gridTemplateColumns: '2.5rem 1fr', gap: '12px', alignItems: 'start',
              background: 'var(--card)', border: '1px solid var(--line)', borderRadius: '10px', padding: '12px 14px',
            }}>
              <span style={{
                color: 'var(--orange-dark)', background: 'var(--orange-soft)', fontWeight: 700,
                borderRadius: '8px', textAlign: 'center', padding: '4px 0',
              }}>{i + 1}</span>
              <span>
                <strong>{title}</strong>
                <span style={{ display: 'block', color: 'var(--ink-soft)', fontSize: '.9rem' }}>
                  {en ? detail : th}
                </span>
              </span>
            </li>
          ))}
        </ol>
        <div className="callout tip">
          <span className="tag" style={iconRow}><Quote size={14} /> Nido Qubein, on principle 3</span>
          {en ? 'Change brings opportunity.' : 'การเปลี่ยนแปลงนำมาซึ่งโอกาส'}
        </div>
        <p>
          {en
            ? 'Principle 2 as a loop: plan, run iteration 1, review, run iteration 2, review, repeat.'
            : 'หลักการข้อ 2 เป็นวง: วางแผน ทำ iteration 1 ทบทวน ทำ iteration 2 ทบทวน แล้ววนต่อ'}
        </p>
      </section>

      {/* 05 HEART OF AGILE */}
      <section className="lesson" id="heart">
        <div className="section-kicker"><span className="num">05</span><span className="line"></span></div>
        <h2 className="section-title">Technical Excellence & Heart of Agile</h2>
        <div className="callout warn">
          <span className="tag" style={iconRow}><ShieldAlert size={14} /> Mike Beedle</span>
          {en
            ? 'Agile does not cure incompetence. You can coach teams to be more engaged and collaborative, but no framework, method or mindset can save you from blatant failure if the team is incompetent in basic engineering practices. Technical excellence is a must.'
            : 'Agile ไม่ได้รักษาความไร้ความสามารถ คุณโค้ชให้ทีมมีส่วนร่วมและร่วมมือกันมากขึ้นได้ แต่ framework วิธีการ หรือ mindset ใดๆ ก็ช่วยไม่ได้ หากทีมพัฒนาขาดพื้นฐานด้านวิศวกรรมซอฟต์แวร์ ความเป็นเลิศทางเทคนิคเป็นสิ่งที่ต้องมี'}
        </div>

        <h3 className="sub-title">Alistair Cockburn: "My Agile is Fast Feedback"</h3>
        <p>
          {en
            ? 'Cockburn (say "Co-burn") boils Agile down to fast feedback, in a loop of four steps.'
            : 'Cockburn (อ่านว่า "โค-เบิร์น") สรุป Agile เป็น fast feedback ผ่านสี่ขั้นที่วนเป็นวง'}
        </p>
        <LoopDiagram en={en} center="Fast feedback" nodes={heart.map(({ name, ...d }) => ({ name, desc: en ? d.en : d.th }))} />
      </section>

      {/* 06 METHODS */}
      <section className="lesson" id="methods">
        <div className="section-kicker"><span className="num">06</span><span className="line"></span></div>
        <h2 className="section-title">Lightweight Methods</h2>
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          {methods.map(({ name, focus, ...d }) => (
            <div className="compare-card" key={name} style={focus ? { borderColor: 'var(--orange)', boxShadow: '0 0 0 1px var(--orange)' } : undefined}>
              <h4 style={iconRow}>
                {focus ? <Star size={18} /> : <Layers size={18} />} {name}
              </h4>
              {focus && (
                <p style={{ color: 'var(--orange-dark)', fontWeight: 700, marginBottom: '6px' }}>
                  {en ? 'Focus of this course' : 'จุดโฟกัสของวิชานี้'}
                </p>
              )}
              <p>{en ? d.en : d.th}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 07 SCRUM */}
      <section className="lesson" id="scrum">
        <div className="section-kicker"><span className="num">07</span><span className="line"></span></div>
        <h2 className="section-title">What is Scrum</h2>

        <h3 className="sub-title">The New New Product Development Game</h3>
        <p>
          {en
            ? 'Takeuchi and Nonaka, Harvard Business Review, 1986. Schwaber built Scrum on it in 1995. They interviewed firms like Honda, Canon and Fuji-Xerox and found two things that mattered.'
            : 'Takeuchi และ Nonaka, Harvard Business Review, 1986 Schwaber นำไปสร้าง Scrum ในปี 1995 พวกเขาสัมภาษณ์บริษัทอย่าง Honda, Canon, Fuji-Xerox และพบสองเรื่องสำคัญ'}
        </p>
        <ul>
          <li><strong>Speed</strong>{en ? ': whoever releases first has the advantage. Samsung shipped a foldable phone years before Apple.' : ': ใครออกก่อนได้เปรียบ Samsung ออกมือถือจอพับก่อน Apple หลายปี'}</li>
          <li><strong>Flexibility</strong>{en ? ': what you release may not go as expected (covid, different markets), so you need to adjust.' : ': สิ่งที่ปล่อยอาจไม่เป็นอย่างที่คาด (โควิด ตลาดต่างกัน) จึงต้องปรับได้'}</li>
        </ul>
        <RelayVsRugby en={en} />
        <p>
          {en
            ? 'The companies shared six traits:'
            : 'บริษัทเหล่านี้มีลักษณะร่วมกัน 6 ข้อ:'}
        </p>
        <div className="hero-chips" style={{ margin: '0 0 12px' }}>
          {traits.map(([t]) => (
            <span key={t} className="hero-chip">{t}</span>
          ))}
        </div>
        <ul>
          {traits.map(([t, e, th]) => (
            <li key={t}><strong>{t}</strong>{en ? `: ${e}` : `: ${th}`}</li>
          ))}
        </ul>

        <h3 className="sub-title">Definition</h3>
        <div className="callout">
          <span className="tag" style={iconRow}><Quote size={14} /> Scrum Guide</span>
          {en ? 'A ' : 'เป็น '}
          <strong>framework</strong>
          {en ? ' within which people can address ' : ' ที่ช่วยให้คนจัดการกับ '}
          <Term en="Complex is not the same as complicated. In a complex problem the parts are so connected that you cannot know the outcome in advance, like the stock market. You only find out by trying."
                th="complex ไม่เหมือน complicated ปัญหา complex คือส่วนต่างๆ เชื่อมโยงกันจนไม่รู้ผลลัพธ์ล่วงหน้า เหมือนตลาดหุ้น ต้องลองทำถึงจะรู้">
            complex adaptive problems
          </Term>
          {en ? ', while productively and creatively delivering products of the highest possible value.'
              : ' ได้ พร้อมส่งมอบผลิตภัณฑ์ที่มีคุณค่าสูงสุดอย่างมีประสิทธิผลและสร้างสรรค์'}
        </div>
        <div className="compare-grid">
          <div className="compare-card"><h4 style={iconRow}><Gem size={18} /> Lightweight</h4><p>{en ? 'No heavy rules.' : 'ไม่มีกฎหนัก'}</p></div>
          <div className="compare-card"><h4 style={iconRow}><Cpu size={18} /> Simple to understand</h4><p>{en ? 'Easy to grasp.' : 'เข้าใจได้ง่าย'}</p></div>
          <div className="compare-card"><h4 style={iconRow}><Shield size={18} /> Difficult to master</h4><p>{en ? 'Hard to do at a master level. Hence ScrumMaster.' : 'ทำให้ชำนาญได้ยาก ชื่อ ScrumMaster มาจากตรงนี้'}</p></div>
        </div>

        <h3 className="sub-title">Key concepts</h3>
        <ul>
          <li>{en ? 'Scrum values productivity, creativity and value.' : 'Scrum ให้ความสำคัญกับ productivity, creativity และ value'}</li>
          <li>{en ? 'Development is unpredictable, so Scrum names no process or tools. The team picks what fits.' : 'การพัฒนาคาดเดาไม่ได้ Scrum จึงไม่กำหนด process หรือ tools ทีมเลือกเอง'}</li>
          <li>{en ? 'Loose activities need control: checkpoints that inspect the work and spot risks.' : 'กิจกรรมหลวมจึงต้องมีการควบคุม คือจุดตรวจสอบงานและความเสี่ยง'}</li>
          <li>
            {en ? 'It rests on ' : 'ตั้งอยู่บน '}
            <Term en="Learning by running experiments. Knowledge comes from observation and experience, and decisions are made on what is known so far."
                  th="เรียนรู้จากการทดลอง ความรู้มาจากการสังเกตและประสบการณ์ และการตัดสินใจอิงจากสิ่งที่รู้ในตอนนั้น">
              empirical process control
            </Term>
            {en ? ': observation and experimentation.' : ': การสังเกตและการทดลอง'}
          </li>
        </ul>
      </section>

      {/* 08 PILLARS */}
      <section className="lesson" id="pillars">
        <div className="section-kicker"><span className="num">08</span><span className="line"></span></div>
        <h2 className="section-title">The Three Pillars of Scrum</h2>
        <p>
          {en
            ? 'Product Backlog (input) goes through the process to the product (output). Transparency is the foundation, Inspection and Adaptation sit on it. The lecturer will keep repeating these three words.'
            : 'Product Backlog (input) ผ่านกระบวนการไปเป็นผลิตภัณฑ์ (output) Transparency คือรากฐาน Inspection และ Adaptation อยู่ด้านบน อาจารย์จะย้ำสามคำนี้ไปเรื่อยๆ'}
        </p>
        <LoopDiagram en={en} center={en ? 'repeat' : 'วนซ้ำ'} nodes={pillars.map(({ name }) => ({ name }))} />
        <div className="compare-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          {pillars.map(({ icon: Icon, name, points, ...d }) => (
            <div className="compare-card" key={name}>
              <h4 style={iconRow}><Icon size={18} /> {name}</h4>
              <p>{en ? d.en : d.th}</p>
              <ul style={{ margin: '10px 0 0', paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' }}>
                {points.map(([e, t]) => <li key={e}>{en ? e : t}</li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className="callout tip">
          <span className="tag" style={iconRow}><Heart size={14} /> {en ? 'Foundation values' : 'ค่านิยมรากฐาน'}</span>
          {en
            ? 'In the slide\'s diagram, Transparency rests on Trust, Courage and Respect.'
            : 'ในแผนภาพของสไลด์ Transparency ตั้งอยู่บน Trust, Courage และ Respect'}
        </div>

        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {en ? 'Recap' : 'สรุป'}</span>
          <ul>
            <li><strong>Agile Review:</strong> {en ? 'iterative and incremental, the Manifesto, DSDM, feature by feature.' : 'iterative และ incremental, Manifesto, DSDM, feature by feature'}</li>
            <li><strong>Agile Principles:</strong> {en ? '12 principles, technical excellence, Heart of Agile.' : '12 principles, technical excellence, Heart of Agile'}</li>
            <li><strong>Scrum Concepts:</strong> {en ? 'definition, empirical process control, Transparency, Inspection, Adaptation.' : 'คำนิยาม, empirical process control, Transparency, Inspection, Adaptation'}</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
