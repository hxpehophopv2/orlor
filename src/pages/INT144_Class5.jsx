import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { TrustMeter, TeamDiagram, LineChart, ShapeIcons, ReleaseTimeline, AskTellQuadrant } from '../components/INT144Visuals';
import {
  Quote, FileText, Users, Target, ShieldAlert, HelpCircle, Heart, Focus, Flame, DoorOpen, Handshake,
  Compass, Shield, Eraser, Wrench, Megaphone, Gavel, Crown, ArrowLeftRight,
} from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });
const list = { margin: 0, paddingLeft: '18px', fontSize: '.87rem', color: 'var(--ink-soft)' };
const chip = { border: '1px solid var(--orange)', background: 'var(--orange-soft)', color: 'var(--orange-dark)', borderRadius: '6px', padding: '2px 8px', fontSize: '.8rem', fontWeight: 600 };

export default function INT144_Class5() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const mainRef = useRef(null);
  const [trait, setTrait] = useState(0);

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

  const values = [
    { icon: Handshake, name: 'Commitment',
      en: 'Dedication to the team goal: deliver the most value. Accountability belongs to the whole team.',
      th: 'ทุ่มเทเพื่อเป้าหมายทีม คือส่งมอบ value ให้มากที่สุด accountability เป็นของทั้งทีม' },
    { icon: Focus, name: 'Focus',
      en: 'Keep your mind on the Sprint work. Games, side jobs and other courses pull it away.',
      th: 'ใจอยู่กับงานของ Sprint เกม งานพิเศษ และวิชาอื่นทำให้ใจหลุด' },
    { icon: Flame, name: 'Courage',
      en: 'Do the right thing, like telling the PO a PBI fails the Definition of Done. Also face hard work instead of refusing it.',
      th: 'กล้าทำสิ่งที่ถูก เช่นบอก PO ว่า PBI ไม่ผ่าน Definition of Done และกล้าเผชิญงานยาก' },
    { icon: DoorOpen, name: 'Openness',
      en: 'Say when you are stuck or did no work. Struggling alone wastes team time.',
      th: 'บอกเมื่อติดหรือไม่ได้ทำงาน การพยายามแก้คนเดียวคือเวลาทีมที่เสียไป' },
    { icon: Heart, name: 'Respect',
      en: 'Treat each other as capable people. When something goes wrong, find out why before you blame.',
      th: 'เคารพกันว่าเป็นคนมีความสามารถ เมื่อเกิดปัญหาให้หาสาเหตุก่อนโทษ' },
  ];

  const groupTeam = [
    ['Leadership', 'One strong leader', 'Shared, can swap'],
    ['Accountability', 'Individual', 'Individual and mutual. Team score is adjusted by contribution'],
    ['Work products', 'Individual', 'Collective. Anyone can fix any part'],
    ['Meetings', 'Efficient', 'Open discussion, solve problems together'],
    ['Measuring effectiveness', 'Indirectly, by influence on others', 'Directly, by the collective work products'],
    ['How work gets done', 'Decide, delegate, then work apart', 'Decide and do real work together'],
    ['Purpose', 'Organizational mission, assigned from above', 'Mission plus the team\'s own purpose'],
  ];

  const traits = [
    { id: '3.1.1', name: 'Self-managing',
      en: 'Called self-organizing in the old guide. The team designs, decides and manages itself without outsiders.',
      th: 'guide เก่าเรียก self-organizing ทีมออกแบบ ตัดสินใจ และจัดการเองโดยไม่พึ่งคนนอก',
      pts: ['The book lists 10 traits. The lecturer says the first four matter most.'] },
    { id: '3.1.2', name: 'Cross-functionally diverse and sufficient',
      en: 'The team does not wait for outsiders, who have their own work. Different backgrounds help only if people share how they read things.',
      th: 'ทีมไม่ต้องรอคนนอกที่มีงานของตัวเอง ความหลากหลายช่วยก็ต่อเมื่อแบ่งปันมุมมองกัน',
      pts: ['Faster solutions', 'Better solutions', 'Greater innovation'] },
    { id: '3.1.3', name: 'T-shaped skills',
      en: 'Deep in one area, able to help in others. With one skill each, stuck work stays stuck and nobody can hand off.',
      th: 'ลึกด้านหนึ่งและช่วยด้านอื่นได้ ถ้าทุกคนมีทักษะเดียว งานที่ติดก็ติดต่อไป',
      pts: ['Pi-shaped: two deep bars. Comb-shaped: many.', 'A "duck" does many things but none well. It is only the top bar.'] },
    { id: '3.1.4', name: 'Musketeer attitude',
      en: '"All for one and one for all". Picking only easy work while the team fails means the whole boat sinks. This is mutual accountability.',
      th: '"หนึ่งเพื่อทั้งหมด ทั้งหมดเพื่อหนึ่ง" เลือกแต่งานง่ายแล้วทีมล้มเหลว เรือก็จมทั้งลำ นี่คือ mutual accountability',
      pts: [] },
    { id: '3.1.5', name: 'High-bandwidth communications',
      en: 'Face to face, in one place. You decide on the spot and see who is busy. It needs a cross-functional team.',
      th: 'เห็นหน้ากัน อยู่ที่เดียวกัน ตัดสินใจได้ทันทีและรู้ว่าใครยุ่ง ต้องเป็นทีม cross-functional',
      pts: [] },
    { id: '3.1.6', name: 'Transparent communication',
      en: 'Visibility (task board, product backlog) and shared understanding.',
      th: 'visibility (บอร์ดงาน product backlog) และ shared understanding',
      pts: [] },
    { id: '3.1.7', name: 'Right-sized',
      en: 'Book: 5 to 9 developers. Scrum Guide: 10 or fewer in total. Smaller teams communicate better.',
      th: 'หนังสือ: developers 5 ถึง 9 คน Scrum Guide: รวมแล้วไม่เกิน 10 ทีมเล็กสื่อสารดีกว่า',
      pts: [] },
    { id: '3.1.8', name: 'Focused and committed',
      en: 'Ties to the values Focus and Commitment. More concurrent projects means less value-adding time.',
      th: 'เชื่อมกับ Focus และ Commitment ยิ่งทำหลายโปรเจกต์พร้อมกัน เวลาที่สร้าง value ยิ่งน้อย',
      chart: { x: ['1', '2', '3', '4', '5'], series: [{ name: 'Value-adding time (%)', pts: [70, 80, 60, 45, 30] }], yLabel: 'projects at once, rough' },
      pts: [] },
    { id: '3.1.9', name: 'Works at a sustainable pace',
      en: 'Heavier and lighter stretches are fine. Avoid slow start then a rush at the end. Work steadily.',
      th: 'ช่วงหนักและเบาได้ แต่อย่าเริ่มช้าแล้วเร่งตอนท้าย ทำให้สม่ำเสมอ',
      chart: { x: ['Early', 'Middle', 'Late'], series: [{ name: 'Scrum', pts: [60, 62, 60] }, { name: 'Traditional', pts: [15, 40, 95] }], yLabel: 'work intensity, rough' },
      pts: [] },
    { id: '3.1.10', name: 'Long-lived',
      en: 'Keep the team together, because trust needs time. Split-and-seed: take experienced members from a pilot team to start new ones.',
      th: 'ให้ทีมอยู่ด้วยกันนาน เพราะ trust ต้องใช้เวลา split-and-seed: เอาสมาชิกมีประสบการณ์จากทีมนำร่องไปเป็นแกนทีมใหม่',
      pts: [] },
  ];
  const tr = traits[trait];

  const poResp = [
    ['Manage economics', 'ตัดสินใจเรื่องความคุ้มค่า'],
    ['Participate in planning', 'เข้าร่วม planning ทุกระดับ'],
    ['Groom the product backlog', 'ดูแล product backlog'],
    ['Define acceptance criteria and verify that they are met', 'กำหนดและตรวจ acceptance criteria'],
    ['Collaborate with the development team', 'ทำงานร่วมกับ development team'],
    ['Collaborate with the stakeholders', 'ทำงานร่วมกับ stakeholders'],
  ];

  const smResp = [
    { icon: Compass, name: 'Coach',
      en: 'Helps the team solve its own problems instead of solving them for it.',
      th: 'ช่วยให้ทีมแก้ปัญหาเอง ไม่แก้แทน' },
    { icon: Users, name: 'Servant leader',
      en: 'Listed on the slide. Not explained in the slide or the lecture.',
      th: 'มีในสไลด์ แต่สไลด์และคลาสไม่ได้อธิบาย' },
    { icon: Gavel, name: 'Process authority',
      en: 'The Scrum expert. Cannot dictate tasks or hire and fire. Only makes sure Scrum events happen.',
      th: 'ผู้เชี่ยวชาญ Scrum สั่ง task หรือจ้างไล่ออกไม่ได้ ดูแลแค่ให้ Scrum events เกิดขึ้น' },
    { icon: Shield, name: 'Interference shield',
      en: 'Protects the team from distractions, like a manager pulling a member away.',
      th: 'ปกป้องทีมจากสิ่งรบกวน เช่น manager ดึงสมาชิกไปทำงานอื่น' },
    { icon: Eraser, name: 'Impediment remover',
      en: 'Fixes what the team cannot, like asking the VP of Operations to stabilize a server.',
      th: 'แก้สิ่งที่ทีมแก้เองไม่ได้ เช่นคุยกับ VP of Operations เรื่อง server ล่ม' },
    { icon: Megaphone, name: 'Change agent',
      en: 'Leads the change to use Scrum well, and helps the organization see why.',
      th: 'นำการเปลี่ยนแปลงเพื่อใช้ Scrum ให้ดี และช่วยให้องค์กรเห็นเหตุผล' },
  ];

  const quad = [
    ['A', 'Supporter', 'asks little, tells little', 'ถามน้อย บอกน้อย', 'Encourages and listens.', 'ให้กำลังใจและรับฟัง'],
    ['B', 'Coach', 'asks a lot, tells little', 'ถามเยอะ บอกน้อย', 'The executive coach. Asks questions so the person finds their own answer.', 'โค้ชแบบ executive ถามให้เจ้าตัวหาคำตอบเอง'],
    ['C', 'Advisor', 'asks little, tells a lot', 'ถามน้อย บอกเยอะ', 'Recommends steps, like how to withdraw from a course.', 'แนะนำขั้นตอน เช่นถอนวิชาอย่างไร'],
    ['D', 'Mentor', 'asks a lot, tells a lot', 'ถามเยอะ บอกเยอะ', 'Closer to "phi liang". Observes, listens, teaches.', 'ใกล้เคียง "พี่เลี้ยง" สังเกต รับฟัง สอน'],
  ];

  return (
    <main ref={mainRef} className="int144-theme">
      {/* HERO */}
      <div className="hero">
        <span className="eyebrow-badge">INT144 · Agile Software Development</span>
        <h1>Scrum Values & Team</h1>
        <p className="lede">
          {en
            ? 'Five values that build trust, group vs team, and what each Scrum accountability does.'
            : 'ค่านิยมห้าข้อที่สร้างความไว้วางใจ group กับ team และหน้าที่ของแต่ละ accountability'}
        </p>
        <div className="hero-chips">
          <a className="hero-chip" href="#values">Scrum Values</a>
          <a className="hero-chip" href="#working-team">Working Team</a>
          <a className="hero-chip" href="#scrum-team">The Scrum Team</a>
          <a className="hero-chip" href="#developers">Developers</a>
          <a className="hero-chip" href="#product-owner">Product Owner</a>
          <a className="hero-chip" href="#scrum-master">ScrumMaster</a>
          <a className="hero-chip" href="#roles">Roles Side by Side</a>
        </div>
      </div>

      {/* 01 VALUES */}
      <section className="lesson" id="values">
        <div className="section-kicker"><span className="num">01</span><span className="line"></span></div>
        <h2 className="section-title">Scrum Values</h2>
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {en ? 'Recall' : 'ทบทวน'}</span>
          <ul>
            <li>{en ? 'Goal: satisfy the customer with the most value per increment.' : 'เป้าหมาย: ลูกค้าพึงพอใจ ด้วย value สูงสุดในแต่ละ increment'}</li>
            <li>{en ? 'Speed and flexibility both matter.' : 'ความเร็วและความยืดหยุ่นสำคัญทั้งคู่'}</li>
            <li>
              {en ? 'A ' : 'แนวทาง '}
              <Term en="Treating the whole as one thing instead of separate stages. The team moves as a unit, like in rugby."
                    th="มองภาพรวมเป็นหนึ่งเดียวแทนการแยกเป็นขั้น ทีมเคลื่อนไปพร้อมกันเหมือนในรักบี้">
                holistic approach
              </Term>
              {en ? ': the team moves as one unit.' : ': ทีมเคลื่อนไปเป็นหน่วยเดียว'}
            </li>
          </ul>
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><Quote size={14} /> Scrum Guide</span>
          {en
            ? 'When the Scrum values are embodied and lived by the Scrum Team, the Scrum pillars of transparency, inspection, and adaptation come to life and build TRUST for everyone.'
            : 'เมื่อ Scrum Team ยึดและใช้ชีวิตตามค่านิยมของ Scrum เสาหลักอย่าง transparency, inspection และ adaptation จะมีชีวิต และสร้าง TRUST ให้ทุกคน'}
        </div>

        <h3 className="sub-title">
          <Term en="A formula for how much others trust you: three things raise it, and focusing on yourself lowers it."
                th="สูตรบอกว่าคนอื่นไว้ใจคุณแค่ไหน สามอย่างเพิ่มความไว้วางใจ และการโฟกัสที่ตัวเองลดลง">
            The Trust Equation
          </Term>
        </h3>
        <TrustMeter en={en} />
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>Intimacy</h4>
            <p>{en ? 'Closeness. You lend money to friends, not strangers. Enough that teammates know your character.' : 'ความใกล้ชิด ให้เพื่อนยืมเงินได้ คนแปลกหน้าไม่ได้ แค่พอให้เพื่อนรู้นิสัยเรา'}</p>
          </div>
          <div className="compare-card">
            <h4>Credibility</h4>
            <p>{en ? 'Is what you say believable? Getting something done builds it best.' : 'สิ่งที่พูดเชื่อถือได้ไหม ทำอะไรให้สำเร็จคือวิธีสร้างที่ดีที่สุด'}</p>
          </div>
          <div className="compare-card">
            <h4>Reliability</h4>
            <p>{en ? 'Past behavior. Someone who always helped will probably help again.' : 'พฤติกรรมที่ผ่านมา คนที่ช่วยมาตลอดก็น่าจะช่วยอีก'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--fail)' }}>
            <h4>Self-Orientation</h4>
            <p>{en ? 'The one that lowers trust. If people sense you speak for your own benefit, they stop valuing what you say.' : 'ตัวที่ลด trust ถ้าคนรู้สึกว่าเราพูดเพื่อประโยชน์ตัวเอง เขาก็ไม่ให้ค่ากับสิ่งที่เราพูด'}</p>
          </div>
        </div>

        <h3 className="sub-title">{en ? 'The 5 Scrum Values' : 'ค่านิยม 5 ข้อของ Scrum'}</h3>
        <p>{en ? 'Understand them, do not memorize. Listed from yourself outward, not in Scrum Guide order.' : 'ให้เข้าใจ อย่าท่องจำ เรียงจากตัวเองไปหาคนอื่น ไม่ใช่ลำดับใน Scrum Guide'}</p>
        <div className="compare-grid" style={grid(250)}>
          {values.map(({ icon: Icon, name, ...d }) => (
            <div className="compare-card" key={name}>
              <h4 style={iconRow}><Icon size={18} /> {name}</h4>
              <p>{en ? d.en : d.th}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 02 WORKING TEAM */}
      <section className="lesson" id="working-team">
        <div className="section-kicker"><span className="num">02</span><span className="line"></span></div>
        <h2 className="section-title">Working Team</h2>
        <h3 className="sub-title">Responsibility vs Accountability</h3>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4>Responsibility</h4>
            <p>{en ? 'The duty: who does which task.' : 'หน้าที่: ใครทำงานไหน'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4>Accountability</h4>
            <p>{en ? 'Answering for the result. The governor of Bangkok does not dig the canal but answers for a badly dug one.' : 'ต้องตอบเรื่องผลลัพธ์ ผู้ว่า กทม. ไม่ได้ขุดคลองเอง แต่ต้องรับผิดชอบถ้าขุดไม่ดี'}</p>
          </div>
        </div>

        <h3 className="sub-title">Working Group vs Working Team</h3>
        <p>
          {en ? 'From Katzenbach and Smith (1993), ' : 'จาก Katzenbach และ Smith (1993) '}
          <em>The discipline of teams</em>.
          {en ? ' Most of our past work was group work.' : ' งานที่ผ่านมาส่วนใหญ่เป็นแบบ group'}
        </p>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th>{en ? 'Aspect' : 'ด้าน'}</th><th>Working Group</th><th>Working Team</th></tr></thead>
            <tbody>
              {groupTeam.map(([a, g, t]) => (
                <tr key={a}><td><strong>{a}</strong></td><td>{g}</td><td style={{ background: 'var(--orange-soft)' }}>{t}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'Share one team purpose' : 'ทีมควรมีเป้าหมายเดียวกัน'}</span>
          {en
            ? 'If one member wants an A and another is fine with a B, the first drags the second. The lecturer recommends working as a team.'
            : 'ถ้าคนหนึ่งอยากได้ A และอีกคนพอใจกับ B คนแรกต้องลากอีกคน อาจารย์ส่งเสริมให้ทำงานแบบ team'}
        </div>

        <h3 className="sub-title">Efficiency vs Effectiveness</h3>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4>Efficiency</h4>
            <p>{en ? 'Same result with fewer resources.' : 'ผลลัพธ์เท่าเดิมด้วยทรัพยากรน้อยลง'}</p>
          </div>
          <div className="compare-card" style={{ borderColor: 'var(--orange)' }}>
            <h4>Effectiveness</h4>
            <p>{en ? 'Getting the result the client needs.' : 'ได้ผลลัพธ์ที่ client ต้องการ'}</p>
          </div>
        </div>
        <p>{en ? 'Effectiveness first, then efficiency. A lecturer who prepares nothing and skips what he runs out of time for is efficient and teaches nothing.' : 'ให้ได้ผลก่อน แล้วค่อยเพิ่มประสิทธิภาพ ผู้สอนที่ไม่เตรียมอะไรและข้ามเนื้อหาที่สอนไม่ทัน ดูมีประสิทธิภาพแต่ไม่ได้ผล'}</p>
      </section>

      {/* 03 SCRUM TEAM */}
      <section className="lesson" id="scrum-team">
        <div className="section-kicker"><span className="num">03</span><span className="line"></span></div>
        <h2 className="section-title">The Scrum Team</h2>
        <TeamDiagram en={en} />
        <div className="compare-grid" style={grid(250)}>
          {[
            ['A cohesive unit', 'One unit, one objective at a time: the Product Goal.', 'หน่วยเดียว เป้าหมายเดียวต่อครั้ง คือ Product Goal'],
            ['Size', '10 or fewer, including PO and ScrumMaster. In a large team some people stop working.', 'ไม่เกิน 10 คน รวม PO และ ScrumMaster ทีมใหญ่ทำให้บางคนไม่ได้ทำงาน'],
            ['Sustainable pace', 'Not too heavy, not too light. Tired people lose focus.', 'ไม่หนักไปไม่เบาไป เหนื่อยแล้วโฟกัสหาย'],
            ['Accountable together', 'The whole team is accountable for a valuable Increment each Sprint. Only the Developers can build it.', 'ทั้งทีม accountable ต่อ Increment ที่มีคุณค่าทุก Sprint คนสร้างได้คือ Developers'],
            ['Cross-functional', 'Together the team has all the skills. Not every person has every skill.', 'ทีมรวมกันมีทักษะครบ ไม่ใช่ทุกคนมีทุกทักษะ'],
            ['Self-managing', 'Decides internally who does what, when and how.', 'ตัดสินเองว่าใครทำอะไร เมื่อไร อย่างไร'],
          ].map(([t, e, th]) => (
            <div className="compare-card" key={t}><h4>{t}</h4><p>{en ? e : th}</p></div>
          ))}
        </div>
        <div className="callout warn">
          <span className="tag" style={iconRow}><ShieldAlert size={14} /> {en ? 'Two team-size numbers' : 'ตัวเลขขนาดทีมสองค่า'}</span>
          {en ? 'Scrum Guide: 10 or fewer. Book: 5 to 9 developers.' : 'Scrum Guide: ไม่เกิน 10 หนังสือ: developers 5 ถึง 9'}
        </div>
      </section>

      {/* 04 DEVELOPERS */}
      <section className="lesson" id="developers">
        <div className="section-kicker"><span className="num">04</span><span className="line"></span></div>
        <h2 className="section-title">Developers</h2>
        <div className="callout">
          <span className="tag" style={iconRow}><Target size={14} /> {en ? 'Developers are accountable for' : 'Developers accountable ต่อ'}</span>
          <ul>
            <li>{en ? 'A usable Increment each Sprint (design, build, test, deploy).' : 'Increment ที่ใช้ได้ทุก Sprint (ออกแบบ สร้าง ทดสอบ deploy)'}</li>
            <li>{en ? 'The Sprint plan and Sprint Backlog.' : 'แผน Sprint และ Sprint Backlog'}</li>
            <li>{en ? 'Quality, via the Definition of Done.' : 'คุณภาพ ผ่าน Definition of Done'}</li>
            <li>{en ? 'Adapting the plan daily toward the Sprint Goal.' : 'ปรับแผนทุกวันเพื่อไปสู่ Sprint Goal'}</li>
          </ul>
        </div>

        <h3 className="sub-title">{en ? '10 characteristics of the team' : '10 คุณลักษณะของทีม'}</h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px', alignItems: 'start' }}>
          <div role="tablist" aria-label="Characteristics" style={{ display: 'grid', gap: '6px' }}>
            {traits.map((t, i) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={trait === i}
                onClick={() => setTrait(i)}
                className="hero-chip vis-btn" style={{ textAlign: 'left', justifyContent: 'flex-start' }}>
                <strong>{t.id}</strong> {t.name}
              </button>
            ))}
          </div>
          <div className="compare-card" role="tabpanel" style={{ borderColor: 'var(--orange)' }}>
            <h4>{tr.id} {tr.name}</h4>
            <p>{en ? tr.en : tr.th}</p>
            {tr.pts.length > 0 && <ul style={list}>{tr.pts.map(p => <li key={p}>{p}</li>)}</ul>}
            {tr.chart && <LineChart {...tr.chart} />}
            {tr.id === '3.1.3' && <ShapeIcons en={en} />}
          </div>
        </div>

        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'Forming a team: mix strong and weak?' : 'การจับทีม: ผสมคนเก่งกับคนอ่อนดีไหม'}</span>
          <ul>
            <li>{en ? 'It sounds good, but the strong end up doing more and the weak learn less.' : 'ฟังดูดี แต่คนเก่งทำเยอะ คนอ่อนเรียนรู้น้อย'}</li>
            <li>{en ? 'Effort and dedication matter more than level.' : 'ความพยายามและความทุ่มเทสำคัญกว่าระดับ'}</li>
            <li>{en ? 'Helping a friend means helping them improve, not doing it for them.' : 'ช่วยเพื่อนคือช่วยให้เก่งขึ้น ไม่ใช่ทำแทน'}</li>
          </ul>
        </div>
      </section>

      {/* 05 PRODUCT OWNER */}
      <section className="lesson" id="product-owner">
        <div className="section-kicker"><span className="num">05</span><span className="line"></span></div>
        <h2 className="section-title">Product Owner</h2>
        <div className="callout">
          <span className="tag" style={iconRow}><Crown size={14} /> {en ? 'Accountable for' : 'accountable ต่อ'}</span>
          <ul>
            <li><strong>{en ? 'Maximizing product value.' : 'เพิ่มคุณค่าผลิตภัณฑ์ให้สูงสุด'}</strong>{en ? ' Motivate the developers by communicating the value of the work and caring about them.' : ' สร้างแรงจูงใจให้ developers ด้วยการสื่อสาร value ของงานและใส่ใจพวกเขา'}</li>
            <li>
              {en ? 'Managing the Product Backlog. The developers help split and estimate PBIs. The PO sets the ' : 'จัดการ Product Backlog developers ช่วยแตกและประเมิน PBI ส่วน PO กำหนด '}
              <Term en="The long-term objective for the product. The team works on one objective at a time."
                    th="เป้าหมายระยะยาวของผลิตภัณฑ์ ทีมทำงานทีละหนึ่งเป้าหมาย">
                Product Goal
              </Term>
              {en ? ' and states it clearly.' : ' และสื่อสารให้ชัด'}
            </li>
          </ul>
        </div>

        <h3 className="sub-title">{en ? 'Collaboration: the PO in the middle' : 'การทำงานร่วมกัน: PO อยู่ตรงกลาง'}</h3>
        <p>{en ? 'The PO gathers needs from all stakeholders, then explains the value to the Scrum Team. PBI level is the PO\'s job, task level is the developers\'.' : 'PO รวบรวมความต้องการจาก stakeholders แล้วอธิบาย value ให้ Scrum Team ระดับ PBI เป็นของ PO ระดับ task เป็นของ developers'}</p>
        <div className="compare-grid" style={{ ...grid(220), alignItems: 'stretch' }}>
          <div className="compare-card">
            <h4>Stakeholders</h4>
            <p>{en ? 'Internal stakeholders, customers and users.' : 'stakeholders ภายใน ลูกค้า และผู้ใช้'}</p>
            <p style={{ fontWeight: 600, color: 'var(--ink)' }}>{en ? 'The PO plays ' : 'PO ทำหน้าที่เป็น '}<Term en="Owns what the product is and why, and talks to the market and the business." th="ดูแลว่าผลิตภัณฑ์คืออะไรและทำไม และสื่อสารกับตลาดและธุรกิจ">Product Manager</Term></p>
          </div>
          <div className="compare-card" style={{ display: 'grid', placeItems: 'center', borderColor: 'var(--orange)' }}>
            <h4 style={iconRow}><ArrowLeftRight size={18} /> Product Owner</h4>
          </div>
          <div className="compare-card">
            <h4>Scrum Team</h4>
            <p>{en ? 'ScrumMaster and Development team.' : 'ScrumMaster และ Development team'}</p>
            <p style={{ fontWeight: 600, color: 'var(--ink)' }}>{en ? 'The PO plays ' : 'PO ทำหน้าที่เป็น '}<Term en="BA: Business Analyst. Clarifies requirements and checks that the result matches them." th="BA: Business Analyst ทำให้ความต้องการชัดเจนและตรวจว่าผลลัพธ์ตรงตามนั้น">BA / Tester</Term></p>
          </div>
        </div>

        <h3 className="sub-title">{en ? 'Principal responsibilities' : 'ความรับผิดชอบหลัก'}</h3>
        <div className="compare-grid" style={grid(220)}>
          {poResp.map(([e, th], i) => (
            <div className="compare-card" key={e}><h4><span style={chip}>{i + 1}</span></h4><p style={{ color: 'var(--ink)', fontWeight: 600 }}>{e}</p>{!en && <p>{th}</p>}</div>
          ))}
        </div>
        <ul>
          <li><strong>Planning</strong>{en ? ': the PO sets the initial Sprint Goal and explains PBIs. If the PO cannot answer, the PBI stays out of the Sprint.' : ': PO กำหนด initial Sprint Goal และอธิบาย PBI ถ้า PO ตอบไม่ได้ PBI นั้นเข้า Sprint ไม่ได้'}</li>
          <li><strong>Acceptance criteria</strong>{en ? ': set by the PO, not the developers. Passing your own test is too easy.' : ': PO เป็นคนกำหนด ไม่ใช่ developers การผ่านการทดสอบที่ตัวเองกำหนดง่ายเกินไป'}</li>
          <li>{en ? 'PO and developers work together every day. In traditional projects they meet at requirements, then again at testing.' : 'PO กับ developers ทำงานร่วมกันทุกวัน แบบ traditional คุยกันตอน requirement แล้วเจอกันอีกทีตอนทดสอบ'}</li>
        </ul>

        <h3 className="sub-title">Manage economics</h3>
        <p>{en ? 'Economics means cost-effectiveness: in a 2-week Sprint, which defect fix or feature is worth the most for its time?' : 'economics คือความคุ้มค่า ใน Sprint 2 สัปดาห์ จะแก้ defect หรือทำฟีเจอร์ไหนจึงคุ้มที่สุด'}</p>
        <ReleaseTimeline en={en} />
        <ul>
          <li>{en ? 'Always watch product backlog economics.' : 'ดูเศรษฐศาสตร์ของ product backlog ต่อเนื่อง'}</li>
          <li>{en ? 'Sprint level: at the start of each Sprint.' : 'ระดับ Sprint: ตอนเริ่มทุก Sprint'}</li>
          <li>{en ? 'Release level: at the end of each Sprint.' : 'ระดับ release: ตอนจบทุก Sprint'}</li>
        </ul>
        <p>{en ? 'Technical work and knowledge acquisition come from the developers, so they must explain the value. The PO then orders all five PBI types.' : 'technical work และ knowledge acquisition มาจาก developers จึงต้องอธิบาย value PO จึงเรียงลำดับ PBI ทั้งห้าประเภท'}</p>

        <h3 className="sub-title">{en ? 'Collaborate with the development team' : 'ทำงานร่วมกับ development team'}</h3>
        <div className="vis"><LineChart x={['Start', 'Middle', 'End']} series={[{ name: 'Scrum', pts: [70, 70, 70] }, { name: 'Traditional', pts: [90, 10, 90] }]} yLabel={en ? 'customer or business engagement, rough' : 'การมีส่วนร่วมของลูกค้าหรือธุรกิจ คร่าวๆ'} /></div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><Quote size={14} /> Scrum</span>
          {en ? 'Using Scrum, we build a feature at a time, not a phase at a time.' : 'เมื่อใช้ Scrum เราสร้างทีละฟีเจอร์ ไม่ใช่ทีละ phase'}
        </div>
        <div className="callout">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'Is a PO a project manager?' : 'PO คือโปรเจกต์เมเนเจอร์ไหม'}</span>
          {en
            ? 'No. A project manager can fire people, and that kills the honesty Scrum needs. Scrum removes such powers from the team. A ScrumMaster is not a project manager either.'
            : 'ไม่ใช่ โปรเจกต์เมเนเจอร์ไล่คนออกได้ ซึ่งทำลายความตรงไปตรงมาที่ Scrum ต้องการ Scrum จึงเอาอำนาจแบบนั้นออกจากทีม ScrumMaster ก็ไม่ใช่โปรเจกต์เมเนเจอร์'}
        </div>
      </section>

      {/* 06 SCRUM MASTER */}
      <section className="lesson" id="scrum-master">
        <div className="section-kicker"><span className="num">06</span><span className="line"></span></div>
        <h2 className="section-title">ScrumMaster</h2>
        <div className="callout">
          <span className="tag" style={iconRow}><Compass size={14} /> {en ? 'Accountable for' : 'accountable ต่อ'}</span>
          <ul>
            <li><strong>{en ? 'Promoting and supporting Scrum' : 'ส่งเสริมและสนับสนุน Scrum'}</strong>{en ? ', first for the team, then the organization. Example: bonuses should go to the team, not individuals.' : ' ก่อนอื่นให้ทีม แล้วจึงองค์กร ตัวอย่าง: โบนัสควรเป็นของทั้งทีม ไม่ใช่รายบุคคล'}</li>
            <li><strong>{en ? 'The team\'s effectiveness' : 'ประสิทธิผลของทีม'}</strong>{en ? ', by coaching its members.' : ' ด้วยการโค้ชสมาชิก'}</li>
            <li>{en ? 'Makes sure Scrum events happen and stay in the timebox.' : 'ดูแลให้ Scrum events เกิดขึ้นและอยู่ใน timebox'}</li>
          </ul>
        </div>

        <h3 className="sub-title">{en ? 'Six principal responsibilities' : 'หกความรับผิดชอบหลัก'}</h3>
        <div className="compare-grid" style={grid(280)}>
          {smResp.map(({ icon: Icon, name, ...d }) => (
            <div className="compare-card" key={name}>
              <h4 style={iconRow}><Icon size={18} /> {name}</h4>
              <p>{en ? d.en : d.th}</p>
            </div>
          ))}
        </div>
        <p>{en ? 'The exam stays at the overall picture here.' : 'ข้อสอบเน้นภาพรวมเรื่องนี้'}</p>

        <h3 className="sub-title">{en ? 'Coaching the Product Owner' : 'โค้ช Product Owner'}</h3>
        <p>{en ? 'Coaches the PO to do the role well and to prepare what the developers need, like ready PBIs for Sprint Planning.' : 'โค้ช PO ให้ทำบทบาทได้ดีและเตรียมสิ่งที่ developers ต้องการ เช่น PBI ที่ ready สำหรับ Sprint Planning'}</p>

        <h3 className="sub-title">Executive Coaching</h3>
        <div className="callout tip">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'Which is executive coaching?' : 'ข้อใดคือ executive coaching'}</span>
          {en ? 'Two axes, ask and tell. The lecturer\'s answer:' : 'สองแกน ask และ tell คำเฉลยของอาจารย์:'}
        </div>
        <AskTellQuadrant items={quad} en={en} />
        <p>{en ? 'For a team problem, ask which approaches could help and what could make them fail. The final answer is the team\'s.' : 'เมื่อทีมมีปัญหา ถามว่ามีแนวทางไหนช่วยได้และอะไรทำให้ล้มเหลว คำตอบสุดท้ายเป็นของทีม'}</p>

        <h3 className="sub-title">{en ? 'Process authority: unlike a manager' : 'Process authority: ไม่เหมือนผู้จัดการ'}</h3>
        <div className="callout">
          <span className="tag" style={iconRow}><HelpCircle size={14} /> {en ? 'Can the ScrumMaster dictate to the team or PO? No.' : 'ScrumMaster สั่งทีมหรือ PO ได้ไหม ไม่ได้'}</span>
          <ul>
            <li>{en ? 'No hiring or firing, no dictating tasks.' : 'ไม่จ้างไม่ไล่ และสั่ง task ไม่ได้'}</li>
            <li>{en ? 'Not responsible for the work getting done.' : 'ไม่ได้รับผิดชอบให้งานเสร็จ'}</li>
            <li>{en ? 'Helps the team own its process and makes Scrum events happen.' : 'ช่วยทีมเป็นเจ้าของกระบวนการและทำให้ Scrum events เกิดขึ้น'}</li>
          </ul>
        </div>

        <h3 className="sub-title">{en ? 'Impediment remover: unstable production servers' : 'Impediment remover: production server ไม่เสถียร'}</h3>
        <p>
          {en
            ? 'Operations owned the servers. The ScrumMaster worked with the VP of Operations so the team kept its focus.'
            : 'ฝั่ง Operations ดูแล server ScrumMaster ทำงานกับ VP of Operations เพื่อให้ทีมไม่เสียโฟกัส'}
        </p>
      </section>

      {/* 07 ROLES */}
      <section className="lesson" id="roles">
        <div className="section-kicker"><span className="num">07</span><span className="line"></span></div>
        <h2 className="section-title">Roles Side by Side</h2>
        <div style={{ overflowX: 'auto' }}>
          <table>
            <thead><tr><th></th><th>Product Owner</th><th>Developers</th><th>ScrumMaster</th></tr></thead>
            <tbody>
              <tr>
                <td><strong>Accountable for</strong></td>
                <td>{en ? 'Product value, Product Backlog' : 'value ของผลิตภัณฑ์, Product Backlog'}</td>
                <td>{en ? 'Increment, Sprint Backlog, quality, daily plan' : 'Increment, Sprint Backlog, คุณภาพ, แผนรายวัน'}</td>
                <td>{en ? 'Scrum, team effectiveness' : 'Scrum, ประสิทธิผลของทีม'}</td>
              </tr>
              <tr>
                <td><strong>{en ? 'Main activities' : 'กิจกรรมหลัก'}</strong></td>
                <td>Manage economics, planning, backlog, acceptance criteria, collaboration</td>
                <td>Design, build and test. No titles, no sub-teams</td>
                <td>Coach, process authority, shield, impediment remover, change agent</td>
              </tr>
              <tr>
                <td><strong>{en ? 'Can they dictate?' : 'สั่งการได้ไหม'}</strong></td>
                <td>{en ? 'Orders the backlog' : 'เรียงลำดับ backlog'}</td>
                <td>{en ? 'Self-manage' : 'จัดการตัวเอง'}</td>
                <td>{en ? 'No' : 'ไม่ได้'}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="callout" style={{ marginTop: '22px' }}>
          <span className="tag" style={iconRow}><Wrench size={14} /> {en ? 'Recap' : 'สรุป'}</span>
          <ul>
            <li><strong>Scrum Values:</strong> {en ? 'Commitment, Focus, Courage, Openness, Respect, which build Trust.' : 'Commitment, Focus, Courage, Openness, Respect ซึ่งสร้าง Trust'}</li>
            <li><strong>Working Team:</strong> {en ? 'accountability, group vs team, effectiveness first.' : 'accountability, group vs team, effectiveness ก่อน'}</li>
            <li><strong>Scrum Team:</strong> {en ? 'Product Owner, Developers, ScrumMaster.' : 'Product Owner, Developers, ScrumMaster'}</li>
          </ul>
        </div>
      </section>
    </main>
  );

}
