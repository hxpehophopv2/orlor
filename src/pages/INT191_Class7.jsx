import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT191 } from '../data/int191';
import { rich } from '../components/Gloss';
import { SubclassTree, AllStaffTable, ConstraintPicker, OwnerMapper, LabAnswers7, UniversityLab } from '../components/INT191Visuals';
import { Lightbulb, TriangleAlert, FileText } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

export default function INT191_Class7() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const t = (a, b) => rich(en ? a : b, en);
  const { title, lede, sections } = INT191[7];
  const head = (i) => (
    <>
      <div className="section-kicker"><span className="num">{String(i + 1).padStart(2, '0')}</span><span className="line"></span></div>
      <h2 className="section-title">{sections[i][1]}</h2>
    </>
  );

  const recap = [
    ['Strong entity', 'A table with its simple attributes.', 'ตารางพร้อม simple attribute', '', ''],
    ['Weak entity', 'A table. Copy the strong entity PK in and make a composite PK.', 'ตาราง copy PK ของ strong entity มาทำ composite PK', '', ''],
    ['1:*', 'FK on the many side.', 'FK ที่ฝั่ง many', 'NOT NULL if the one side is mandatory.', 'NOT NULL ถ้าฝั่ง one เป็น mandatory'],
    ['1:1, both mandatory', 'Merge into one table. Pick one PK.', 'รวมเป็นตารางเดียว เลือก PK หนึ่งตัว', '', ''],
    ['1:1, one side mandatory', 'FK on the mandatory side.', 'FK ที่ฝั่ง mandatory', 'NOT NULL and UNIQUE on the FK.', 'NOT NULL และ UNIQUE บน FK'],
    ['1:1, both optional', 'Arbitrary.', 'เลือกฝั่งใดก็ได้', '', ''],
    ['*:*', 'A middle table. The two FKs form the composite PK.', 'ตารางตรงกลาง สอง FK รวมเป็น composite PK', 'With a surrogate key, add UNIQUE on the pair if it may not repeat.', 'ถ้าใช้ surrogate key ให้ใส่ UNIQUE บนคู่ ถ้าคู่นั้นห้ามซ้ำ'],
    ['Multi-valued attribute', 'A new table. Copy the PK in, composite with the value.', 'ตารางใหม่ copy PK มารวมกับค่านั้นเป็น composite', '', ''],
    ['N-ary', 'Like *:*: a middle table.', 'เหมือน *:* คือตารางตรงกลาง', '', ''],
    ['Superclass/subclass', 'Depends on the constraints. See section 04.', 'ขึ้นกับ constraint ดูหัวข้อ 04', '', ''],
  ];

  return (
    <main className="int191-theme">
      <div className="hero">
        <span className="eyebrow-badge">INT191 · Relational Database Concepts and Design</span>
        <h1>{title}</h1>
        <p className="lede">{en ? lede[0] : lede[1]}</p>
        <div className="hero-chips">
          {sections.map(([id, label]) => <a key={id} className="hero-chip" href={`#${id}`}>{label}</a>)}
        </div>
      </div>

      {/* 01 RECAP */}
      <section className="lesson" id="recap">
        {head(0)}
        <p>{t('Last week the mapping rules. This week one more kind of entity. First, the rules in one table.', 'สัปดาห์ก่อนเรียนกฎการ map สัปดาห์นี้มี entity อีกแบบ เริ่มจากกฎทั้งหมดในตารางเดียว')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Case', 'กรณี')}</th><th>{t('Mapping', 'การ map')}</th><th>{t('Also check', 'ตรวจเพิ่ม')}</th></tr></thead>
            <tbody>
              {recap.map(([name, a, b, c, d]) => (
                <tr key={name}><td><strong>{name}</strong></td><td>{t(a, b)}</td><td>{t(c, d)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('New this week: a FK is not enough', 'สัปดาห์นี้เพิ่ม: FK อย่างเดียวไม่พอ')}</span>
          {t('Check the constraints too. Mandatory means NOT NULL. A 1:1 FK means one parent per child, so add UNIQUE.', 'ต้องตรวจ constraint ด้วย mandatory แปลว่า NOT NULL ส่วน FK ของ 1:1 แปลว่า child หนึ่งตัวมี parent เดียว จึงต้องเพิ่ม UNIQUE')}
        </div>
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {t('Workbench lines', 'เส้นใน Workbench')}</span>
          {t('Workbench draws a normal relationship as a dashed line. Solid lines are for weak entities and middle tables. This differs a little from the theory.', 'Workbench วาด relationship ปกติเป็นเส้นประ เส้นทึบใช้กับ weak entity และตารางตรงกลาง ซึ่งต่างจากทฤษฎีเล็กน้อย')}
        </div>
      </section>

      {/* 02 SPECIALIZATION */}
      <section className="lesson" id="specialization">
        {head(1)}
        <p>{t('The same idea as inheritance in programming. A subclass is a kind of its superclass.', 'แนวคิดเดียวกับ inheritance ในการเขียนโปรแกรม subclass คือชนิดหนึ่งของ superclass')}</p>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>Superclass, general</h4>
            <p>{t('What every member shares, such as staffNo, name, position, salary. Lifting it up is generalization.', 'สิ่งที่ทุกคนมีเหมือนกัน เช่น staffNo, name, position, salary การยกขึ้นมาคือ generalization')}</p>
          </div>
          <div className="compare-card">
            <h4>Subclass, special</h4>
            <p>{t('What is distinctive, such as a manager bonus. Splitting it out is specialization. The two come as a pair.', 'สิ่งที่เฉพาะตัว เช่น bonus ของ manager การแยกออกมาคือ specialization ทั้งสองมาเป็นคู่')}</p>
          </div>
        </div>
        <SubclassTree en={en} />
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {t('Two facts', 'สองข้อควรจำ')}</span>
          {t('A subclass inherits every superclass attribute, so list them all. And every subclass member is also a superclass member, so the link is always 1:1. That is why the arrow has no numbers.', 'subclass สืบทอด attribute ของ superclass ทั้งหมด จึงต้องนับรวมทุกตัว และสมาชิกของ subclass เป็นสมาชิกของ superclass เสมอ ความสัมพันธ์จึงเป็น 1:1 เสมอ ลูกศรเลยไม่มีตัวเลข')}
        </div>
        <h3 className="sub-title">{t('Why not one table?', 'ทำไมไม่ใช้ตารางเดียว')}</h3>
        <p>{t('One table is easy to build, but it fights last week goal of fewer NULLs. It wastes space and slows access over time.', 'ตารางเดียวสร้างง่าย แต่ขัดกับเป้าหมายเรื่องลด NULL ของสัปดาห์ก่อน เปลืองที่และช้าลงเมื่อเวลาผ่านไป')}</p>
        <AllStaffTable en={en} />
        <div className="callout tip">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('More than one split', 'แยกได้หลายแบบ')}</span>
          {t('One entity can have several specialization lines when each means something different. Staff splits by job role (Manager, SalesPersonnel, Secretary) and by contract (FullTimePermanent, PartTimeTemporary).', 'entity หนึ่งมีเส้น specialization ได้หลายเส้น ถ้าแต่ละเส้นมีความหมายต่างกัน Staff แยกตามตำแหน่งงาน (Manager, SalesPersonnel, Secretary) และตามสัญญาจ้าง (FullTimePermanent, PartTimeTemporary)')}
        </div>
      </section>

      {/* 03 CONSTRAINTS */}
      <section className="lesson" id="constraints">
        {head(2)}
        <p>{t('Two constraints sit in braces beside the arrow: participation, then disjoint.', 'constraint สองตัวอยู่ในปีกกาข้างลูกศร คือ participation แล้วตามด้วย disjoint')}</p>
        <ConstraintPicker en={en} />
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>{'{Mandatory, Or}'}</h4>
            <p>{t('Contract of employment. Every staff has one, full-time or part-time, not both.', 'สัญญาจ้าง staff ทุกคนมี เป็น full-time หรือ part-time อย่างใดอย่างหนึ่ง ไม่ใช่ทั้งสอง')}</p>
          </div>
          <div className="compare-card">
            <h4>{'{Optional, And}'}</h4>
            <p>{t('Job role. A staff may have none, or several at once, like a SalesManager.', 'ตำแหน่งงาน staff อาจไม่มีเลย หรือมีหลายตำแหน่งพร้อมกัน เช่น SalesManager')}</p>
          </div>
        </div>
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {t('The requirement decides', 'requirement เป็นตัวตัดสิน')}</span>
          {t('Whether a staff can hold several roles depends on the organization. One company allows one role. Another expects a manager to also do sales.', 'staff จะมีหลายตำแหน่งได้ไหมขึ้นกับองค์กร บริษัทหนึ่งให้มีตำแหน่งเดียว อีกบริษัทคาดหวังให้ manager ทำงานขายด้วย')}
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('Many levels', 'หลายระดับ')}</span>
          {t('A class can be a subclass and a superclass at once. Person splits into Staff, PrivateOwner and Client. Staff then splits into Supervisor and Manager.', 'class หนึ่งเป็นทั้ง subclass และ superclass ได้ Person แยกเป็น Staff, PrivateOwner และ Client แล้ว Staff แยกต่อเป็น Supervisor และ Manager')}
        </div>
      </section>

      {/* 04 MAPPING */}
      <section className="lesson" id="mapping">
        {head(3)}
        <p>{t('Ask two questions: is it mandatory, and is it or / and? Then count the tables. Try the Owner example.', 'ถามสองข้อ: mandatory หรือไม่ และเป็น or หรือ and แล้วนับจำนวนตาราง ลองกับตัวอย่าง Owner')}</p>
        <OwnerMapper en={en} />
        <ul>
          <li>{t('Flags (pOwnerFlag, bOwnerFlag) tell the type of each row. Y/N or 1/0 is your choice.', 'flag (pOwnerFlag, bOwnerFlag) บอกประเภทของแต่ละแถว จะใช้ Y/N หรือ 1/0 ก็ได้')}</li>
          <li>{t('Option 3: the two tables are independent, with no FK between them. How their PKs are numbered depends on the requirement.', 'Option 3: สองตารางเป็นอิสระต่อกัน ไม่มี FK ระหว่างกัน การรันเลข PK ขึ้นกับ requirement')}</li>
          <li>{t('Option 4 keeps the drawn structure and is the simplest. ownerNo is the PK and also a FK back to Owner.', 'Option 4 คงโครงสร้างตามที่วาดและง่ายที่สุด ownerNo เป็นทั้ง PK และ FK กลับไป Owner')}</li>
        </ul>
        <div className="callout warn">
          <span className="tag" style={iconRow}><TriangleAlert size={14} /> {t('Exam', 'สอบ')}</span>
          {t('Workbench is not allowed in the exam. You draw and convert by hand. Workbench is for the group project.', 'ในห้องสอบไม่มี Workbench ต้องวาดและแปลงด้วยมือ Workbench ใช้กับโปรเจกต์กลุ่ม')}
        </div>
      </section>

      {/* 05 LAB */}
      <section className="lesson" id="lab">
        {head(4)}
        <p>{t('Lab 1 and 2 are by hand. Lab 3 and 4 use Workbench and the requirement list.', 'Lab 1 และ 2 ทำด้วยมือ Lab 3 และ 4 ใช้ Workbench กับรายการ requirement')}</p>
        <LabAnswers7 en={en} />
        <div className="callout tip">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('Lab 1 and 2', 'Lab 1 และ 2')}</span>
          {t('No data types, only which table gets the FK. Lab 1 has no new tables, all links are 1:*. Lab 2 gives 6 tables because {Mandatory, Or} splits Persons in two. Add UNIQUE or CHECK rules where they make sense.', 'ไม่ต้องใส่ data type แค่บอกว่าตารางไหนได้ FK Lab 1 ไม่มีตารางใหม่ เพราะทุกเส้นเป็น 1:* Lab 2 ได้ 6 ตาราง เพราะ {Mandatory, Or} แยก Persons เป็นสองตาราง ใส่ UNIQUE หรือ CHECK ได้ถ้าสมเหตุสมผล')}
        </div>
        <h3 className="sub-title">{t('Lab 3 and 4: requirement to SQL', 'Lab 3 และ 4: จาก requirement เป็น SQL')}</h3>
        <p>{t('The University database has 5 tables. Each sentence of the requirement becomes one constraint. Select a sentence.', 'ฐานข้อมูล University มี 5 ตาราง requirement แต่ละประโยคกลายเป็น constraint หนึ่งอัน เลือกประโยค')}</p>
        <UniversityLab en={en} />
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> Workbench</span>
          {t('Workbench has no CHECK box. ENUM is a rough substitute, but it is MySQL only, so edit the generated script instead. In Forward Engineer, filter to your own schema so old model tabs do not add extra tables. In UML notation mode, turn on captions to show relationship names.', 'Workbench ไม่มีช่อง CHECK ใช้ ENUM แทนได้คร่าว ๆ แต่เป็นของ MySQL เท่านั้น จึงควรแก้ script ที่สร้างให้ ตอน Forward Engineer ให้กรองเฉพาะ schema ของตัวเอง เพื่อไม่ให้ model tab เก่าเพิ่มตารางเกิน และเปิด caption เพื่อแสดงชื่อ relationship')}
        </div>
      </section>
    </main>
  );
}
