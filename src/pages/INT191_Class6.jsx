import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT191 } from '../data/int191';
import { rich } from '../components/Gloss';
import {
  DesignPhases, MultiplicityReader, WeakKey, OneToOneMapper, ForeignKeyMapper,
  AttributeMapper, NaryMapper, LineStyleDemo, CompanyMapper, LabAnswers, Chip,
} from '../components/INT191Visuals';
import { Target, KeyRound, CircleSlash, Lightbulb, TriangleAlert, FileText } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

export default function INT191_Class6() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const t = (a, b) => rich(en ? a : b, en);
  const { title, lede, sections } = INT191[6];
  const num = (i) => String(i + 1).padStart(2, '0');
  const head = (i) => (
    <>
      <div className="section-kicker"><span className="num">{num(i)}</span><span className="line"></span></div>
      <h2 className="section-title">{sections[i][1]}</h2>
    </>
  );

  const goals = [
    [Target, 'Preserve all information', 'ข้อมูลต้องครบ', 'Nothing from the ER diagram may get lost in the tables.', 'ไม่มีอะไรจาก ER diagram หายไปในตาราง'],
    [KeyRound, 'Keys and constraints', 'key และ constraint', 'Give every table its PK, FKs and the full list of integrity constraints. Data types can wait.', 'ทุกตารางมี PK, FK และ integrity constraint ครบ data type ค่อยใส่ทีหลังได้'],
    [CircleSlash, 'Minimize nulls', 'ลด null', 'A NULL is ambiguous, wastes space and slows queries. This is why tel1, tel2, tel3 is a weak design.', 'NULL ตีความได้หลายแบบ เปลืองที่ และทำให้ query ช้า เพราะแบบนี้ tel1, tel2, tel3 จึงเป็นดีไซน์ที่อ่อน'],
  ];

  const mapping = [
    ['Regular entity', 'A table with its simple attributes.', 'ตารางพร้อม simple attribute'],
    ['Weak entity', 'A table. PK = parent PK (as FK) + own partial key.', 'ตาราง PK = PK ของ parent (เป็น FK) + partial key ของตัวเอง'],
    ['Binary 1:1', 'Merge, or put a FK on the mandatory side.', 'รวมตาราง หรือใส่ FK ที่ฝั่ง mandatory'],
    ['Binary 1:*', 'Put a FK on the many side.', 'ใส่ FK ที่ฝั่ง many'],
    ['Binary *:*', 'A new table. Its two FKs form the PK.', 'ตารางใหม่ สอง FK รวมเป็น PK'],
    ['Multi-valued attribute', 'A new table. PK = FK + the value.', 'ตารางใหม่ PK = FK + ค่านั้น'],
    ['N-ary relationship', 'A new table with one FK per entity.', 'ตารางใหม่ มี FK หนึ่งตัวต่อ entity'],
  ];

  const dataTypes = [
    ['INT', 'Whole number (4 bytes).', 'จำนวนเต็ม (4 bytes)'],
    ['DECIMAL(size, d)', 'Exact number. size = total digits, d = digits after the point.', 'ตัวเลขแม่นยำ size = จำนวนหลักทั้งหมด d = หลักหลังจุด'],
    ['DATE', 'YYYY-MM-DD. Use it for dates, not VARCHAR.', 'YYYY-MM-DD ใช้กับวันที่ ไม่ใช่ VARCHAR'],
    ['DATETIME, TIMESTAMP', 'Date and time together.', 'วันที่และเวลาพร้อมกัน'],
    ['CHAR(n)', 'Fixed length, such as an 11-digit ID.', 'ความยาวคงที่ เช่น เลข ID 11 หลัก'],
    ['VARCHAR(n)', 'Variable length, such as names and emails.', 'ความยาวไม่คงที่ เช่น ชื่อและอีเมล'],
    ['TEXT', 'Long text, up to 65535 bytes.', 'ข้อความยาว สูงสุด 65535 bytes'],
    ['ENUM', 'A value from a fixed list. MySQL only, not SQL standard. Acts like a CHECK list.', 'ค่าจากรายการที่กำหนด มีเฉพาะ MySQL ไม่ใช่มาตรฐาน SQL ทำงานคล้าย CHECK'],
  ];

  const constraints = [
    ['PK', 'Primary Key', 'Identifies each row. One per table, even if it is composite.', 'ระบุแต่ละแถว มีหนึ่งต่อตาราง แม้จะเป็น composite'],
    ['FK', 'Foreign Key', 'Points at a PK in another table. By itself it may be NULL.', 'ชี้ไป PK ของอีกตาราง ถ้าไม่มีอะไรเพิ่มอาจเป็น NULL ได้'],
    ['UK', 'Unique Key', 'No two rows share the value.', 'ไม่มีสองแถวที่ค่าซ้ำกัน'],
    ['CK', 'Check', 'The value must pass a rule, such as 1 to 3.', 'ค่าต้องผ่านกฎ เช่น 1 ถึง 3'],
    ['NN', 'Not Null', 'The value is required. Add it to a FK when the min is 1.', 'ต้องมีค่า ใส่กับ FK เมื่อ min เป็น 1'],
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
        <p>{t('Last time: conceptual design. Today: turn the ER diagram into tables.', 'คาบก่อน: conceptual design วันนี้: แปลง ER diagram เป็นตาราง')}</p>
        <DesignPhases en={en} />
        <h3 className="sub-title">{t('Reading the numbers', 'การอ่านตัวเลข')}</h3>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>Cardinality</h4>
            <p>{t('The max side: one or many.', 'ฝั่ง max: หนึ่งหรือหลาย')}</p>
          </div>
          <div className="compare-card">
            <h4>Participation</h4>
            <p>{t('The min side: must (1) or may (0). Mandatory or optional.', 'ฝั่ง min: ต้อง (1) หรืออาจ (0) คือ mandatory หรือ optional')}</p>
          </div>
        </div>
        <MultiplicityReader en={en} />
        <div className="callout tip">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('Lecturer tip', 'เคล็ดลับจากอาจารย์')}</span>
          {t('To say what a branch needs, read the number at the far end, the Staff side. The mandatory side becomes the child, and the child gets the FK.', 'จะบอกว่า branch ต้องการอะไร ให้อ่านเลขที่ฝั่งไกล คือฝั่ง Staff ฝั่ง mandatory จะเป็น child และ child ได้ FK')}
        </div>
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {t('Naming', 'การตั้งชื่อ')}</span>
          {t('Entity names are singular nouns. Relationship names are verbs. There is no strict right or wrong, so follow your team convention.', 'ชื่อ entity เป็นคำนามเอกพจน์ ชื่อ relationship เป็นคำกริยา ไม่มีถูกผิดตายตัว ทำตามที่ทีมตกลง')}
        </div>
      </section>

      {/* 02 MAPPING */}
      <section className="lesson" id="mapping">
        {head(1)}
        <p>{t('Logical design is not a fresh design. Fill the ER diagram with details and map it to tables.', 'logical design ไม่ใช่ออกแบบใหม่ แต่เติมรายละเอียดให้ ER diagram แล้ว map เป็นตาราง')}</p>
        <div className="compare-grid" style={grid(220)}>
          {goals.map(([Icon, name, , en1, th1]) => (
            <div className="compare-card" key={name}>
              <h4 style={iconRow}><Icon size={16} /> {name}</h4>
              <p>{t(en1, th1)}</p>
            </div>
          ))}
        </div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Conceptual</th><th>Logical</th></tr></thead>
            <tbody>
              <tr><td>Entities</td><td>Tables</td></tr>
              <tr><td>Attributes</td><td>Columns</td></tr>
              <tr><td>Relationships</td><td>PK and FK constraints</td></tr>
            </tbody>
          </table>
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> MySQL Workbench</span>
          {t('An ER diagram drawn in Workbench is already logical: every box is a table and every column has a data type.', 'ER diagram ที่วาดใน Workbench เป็น logical แล้ว เพราะทุกกล่องคือตาราง และทุกคอลัมน์มี data type')}
        </div>
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {t('Reading the lines', 'วิธีอ่านเส้น')}</span>
          {t('In every table diagram, a line joins a FK to the PK it points at. The three-pronged end is the FK side (many). The bar end is the PK side (one). A solid line means the FK is part of the PK. A dashed line means an ordinary FK.', 'ในแผนภาพตารางทุกอัน เส้นเชื่อม FK ไปยัง PK ที่มันชี้ ปลายสามแฉกคือฝั่ง FK (many) ปลายขีดคือฝั่ง PK (one) เส้นทึบแปลว่า FK เป็นส่วนของ PK ส่วนเส้นประแปลว่า FK ธรรมดา')}
        </div>
        <h3 className="sub-title">{t('The 7 rules', '7 ข้อ')}</h3>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>#</th><th>{t('Maps from', 'map จาก')}</th><th>{t('You get', 'ได้อะไร')}</th></tr></thead>
            <tbody>
              {mapping.map(([name, a, b], i) => (
                <tr key={name}><td>{i + 1}</td><td><strong>{name}</strong></td><td>{t(a, b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="sub-title">{t('Weak entity: why the key has two columns', 'weak entity: ทำไม key มีสองคอลัมน์')}</h3>
        <p>{t('Room 101 exists in every building. The room number alone cannot identify a room.', 'ห้อง 101 มีในทุกตึก เลขห้องอย่างเดียวระบุห้องไม่ได้')}</p>
        <WeakKey en={en} />
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {t('Two small rules', 'สองกฎเล็ก')}</span>
          {t('One table has one PK. A composite key still counts as one. A PK and the FK that points at it may have different names, such as manager_number pointing at staff_number.', 'หนึ่งตารางมี PK เดียว composite key ก็นับเป็นหนึ่ง PK กับ FK ที่ชี้ไปหากันตั้งชื่อต่างกันได้ เช่น manager_number ชี้ไป staff_number')}
        </div>
      </section>

      {/* 03 ONE-TO-ONE */}
      <section className="lesson" id="one-to-one">
        {head(2)}
        <p>{t('Check each side: is it mandatory or optional? That decides the case.', 'ดูทีละฝั่งว่า mandatory หรือ optional แล้วจะรู้ว่าเป็นกรณีไหน')}</p>
        <OneToOneMapper en={en} />
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {t('Attributes on the relationship', 'attribute ของ relationship')}</span>
          {t('An attribute on a 1:1 relationship, such as startDate on Manages, does not create a table. It moves into the child.', 'attribute บน relationship แบบ 1:1 เช่น startDate ของ Manages ไม่สร้างตารางใหม่ แต่ย้ายไปอยู่ใน child')}
        </div>
      </section>

      {/* 04 ONE-TO-MANY AND MANY-TO-MANY */}
      <section className="lesson" id="one-to-many">
        {head(3)}
        <p>{t('1:* needs only a FK. *:* needs a new table.', '1:* ใช้แค่ FK ส่วน *:* ต้องมีตารางใหม่')}</p>
        <ForeignKeyMapper en={en} />
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {t('FK and NULL', 'FK กับ NULL')}</span>
          {t('A FK only checks that the value exists in the parent PK, so it can still be NULL. If the requirement says the child must have a parent (min 1), add NN.', 'FK ตรวจแค่ว่าค่านั้นมีอยู่ใน PK ของ parent จึงยังเป็น NULL ได้ ถ้า requirement บอกว่า child ต้องมี parent (min 1) ให้เพิ่ม NN')}
        </div>
      </section>

      {/* 05 MULTI-VALUED AND N-ARY */}
      <section className="lesson" id="multivalued">
        {head(4)}
        <p>{t('Not every attribute is a plain column. Pick an attribute to see where it goes.', 'ไม่ใช่ทุก attribute จะเป็นคอลัมน์ธรรมดา เลือก attribute เพื่อดูว่าไปอยู่ที่ไหน')}</p>
        <AttributeMapper en={en} />
        <h3 className="sub-title">{t('N-ary relationship', 'N-ary relationship')}</h3>
        <NaryMapper en={en} />
      </section>

      {/* 06 TOOLS */}
      <section className="lesson" id="tools">
        {head(5)}
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>{t('Modeling tools', 'เครื่องมือ modeling')}</h4>
            <p>{t('Oracle Data Modeler, MySQL Workbench, Lucidchart, draw.io. They document requirements and have an easy graphics editor.', 'Oracle Data Modeler, MySQL Workbench, Lucidchart, draw.io ใช้เป็นเอกสารของ requirement และแก้ไขกราฟิกง่าย')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Their weakness', 'จุดอ่อน')}</h4>
            <p>{t('Most lack a proper notation for relationship attributes. Many show the relational design, not a conceptual ER one.', 'ส่วนใหญ่ไม่มี notation ที่เหมาะกับ attribute ของ relationship และมักแสดง relational design ไม่ใช่ conceptual ER')}</p>
          </div>
          <div className="compare-card">
            <h4>Physical design</h4>
            <p>{t('How data is stored for fast access, tied to one DBMS. Not covered in this course.', 'วิธีเก็บข้อมูลเพื่อเข้าถึงเร็ว ผูกกับ DBMS ตัวเดียว วิชานี้ไม่เรียน')}</p>
          </div>
        </div>
        <h3 className="sub-title">{t('Workbench: line style', 'Workbench: ชนิดเส้น')}</h3>
        <LineStyleDemo en={en} />
        <ul>
          <li>{t('Click the origin entity first, then the destination. The order sets the FK side.', 'คลิก entity ต้นทางก่อน แล้วค่อยคลิกปลายทาง ลำดับนี้กำหนดฝั่งของ FK')}</li>
          <li>{t('A 1:* line puts the FK on the many side. A *:* line creates the association table for you.', 'เส้น 1:* ใส่ FK ฝั่ง many ให้เอง เส้น *:* สร้าง association table ให้')}</li>
          <li>{t('Define the PK before you draw a line.', 'กำหนด PK ก่อนลากเส้น')}</li>
        </ul>
        <h3 className="sub-title">{t('Constraints', 'Constraints')}</h3>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Chip</th><th>{t('Name', 'ชื่อ')}</th><th>{t('Meaning', 'ความหมาย')}</th></tr></thead>
            <tbody>
              {constraints.map(([k, name, a, b]) => (
                <tr key={k}><td><Chip k={k} /></td><td>{name}</td><td>{t(a, b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="sub-title">{t('Basic MySQL data types', 'MySQL data type พื้นฐาน')}</h3>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Type</th><th>{t('Use', 'ใช้กับ')}</th></tr></thead>
            <tbody>
              {dataTypes.map(([k, a, b]) => <tr key={k}><td><code>{k}</code></td><td>{t(a, b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="callout">
          <span className="tag" style={iconRow}><FileText size={14} /> {t('Naming rules for tables and columns', 'กฎการตั้งชื่อตารางและคอลัมน์')}</span>
          {t('Start with a letter. 1 to 64 characters. Only A to Z, a to z, 0 to 9, _ and $. No duplicates for the same owner. No reserved words such as SELECT, unless you quote them.', 'ขึ้นต้นด้วยตัวอักษร ยาว 1 ถึง 64 ตัว ใช้ได้เฉพาะ A ถึง Z, a ถึง z, 0 ถึง 9, _ และ $ ห้ามซ้ำกับ object อื่นของเจ้าของเดียวกัน ห้ามใช้ reserved word เช่น SELECT เว้นแต่ใส่ quote')}
        </div>
      </section>

      {/* 07 LAB */}
      <section className="lesson" id="lab">
        {head(6)}
        <p>{t('The Company database, one rule at a time. Select a rule to add its tables.', 'ฐานข้อมูล Company ทีละข้อ เลือกข้อเพื่อเพิ่มตารางของข้อนั้น')}</p>
        <CompanyMapper en={en} />
        <div className="callout tip">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('Quiz answer', 'เฉลย quiz')}</span>
          {t('The diagram gives 6 tables. Manages, WorksFor, Controls and Supervises add only FKs.', 'diagram นี้ได้ 6 ตาราง Manages, WorksFor, Controls และ Supervises เพิ่มแค่ FK')}
        </div>
        <h3 className="sub-title">{t('Lab 06 answers', 'เฉลย Lab 06')}</h3>
        <LabAnswers en={en} />
        <div className="callout warn">
          <span className="tag" style={iconRow}><TriangleAlert size={14} /> {t('Exam', 'สอบ')}</span>
          {t('There is no tool in the exam. Know the rules, not the clicks.', 'ในห้องสอบไม่มีเครื่องมือ ต้องรู้หลักการ ไม่ใช่รู้แค่ว่าคลิกตรงไหน')}
        </div>
      </section>
    </main>
  );
}
