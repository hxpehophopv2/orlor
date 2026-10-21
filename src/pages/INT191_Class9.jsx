import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT191 } from '../data/int191';
import { rich } from '../components/Gloss';
import { Wellmeadows, NfChecker, BcnfSplit, InspectionSteps, LabAnswers9 } from '../components/INT191Visuals';
import { Lightbulb, TriangleAlert, FileText } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

export default function INT191_Class9() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const t = (a, b) => rich(en ? a : b, en);
  const { title, lede, sections } = INT191[9];
  const head = (i) => (
    <>
      <div className="section-kicker"><span className="num">{String(i + 1).padStart(2, '0')}</span><span className="line"></span></div>
      <h2 className="section-title">{sections[i][1]}</h2>
    </>
  );
  const note = (Icon, tag, a, b, cls = '') => (
    <div className={`callout${cls}`}>
      <span className="tag" style={iconRow}><Icon size={14} /> {tag}</span>
      {t(a, b)}
    </div>
  );

  const levels = [
    ['1NF', 'No multivalued attributes or nested relations.', 'ไม่มี multivalued attribute หรือ nested relation', 'Make a new relation for each one.', 'สร้าง relation ใหม่สำหรับแต่ละตัว'],
    ['2NF', 'No non-key attribute depends on part of a composite key.', 'ไม่มี non-key attribute ที่ขึ้นกับบางส่วนของ composite key', 'Move each partial key and its dependents to a new relation. Keep the original key with what fully depends on it.', 'ย้าย partial key และสิ่งที่ขึ้นกับมันไปเป็น relation ใหม่ เก็บ key เดิมไว้กับสิ่งที่ขึ้นกับมันเต็มที่'],
    ['3NF', 'No non-key attribute depends on another non-key attribute.', 'ไม่มี non-key attribute ที่ขึ้นกับ non-key attribute อื่น', 'Move the determining non-key attribute and its dependents to a new relation.', 'ย้าย non-key attribute ที่เป็นตัวกำหนดและสิ่งที่ขึ้นกับมันไป relation ใหม่'],
  ];
  const steps = ['UNF to 1NF', 'Identify the FDs', 'Identify the PK from the FDs', '1NF to 2NF', '2NF to 3NF', 'Higher levels, only if needed'];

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
        <p>{t('Lab 08, Patient Medication: from UNF to 3NF. Step through it again.', 'Lab 08 Patient Medication จาก UNF ถึง 3NF ลองไล่ดูอีกรอบ')}</p>
        <Wellmeadows en={en} />
        {note(Lightbulb, t('Choosing the PK', 'การเลือก PK'), 'fd4 and fd5 both reach every column. Go back to basics: take the smallest key that still determines everything. That is (PatientNumber, DrugNumber, StartDate).', 'fd4 และ fd5 ไปถึงทุกคอลัมน์ทั้งคู่ กลับไปที่พื้นฐาน: เลือก key ที่เล็กที่สุดที่ยังกำหนดได้ทุกอย่าง คือ (PatientNumber, DrugNumber, StartDate)', ' tip')}
        <ul>
          <li>{t('Name each new relation yourself, after what its columns describe. Patient, because the data is about patients.', 'ตั้งชื่อ relation ใหม่เอง ตามสิ่งที่คอลัมน์อธิบาย เช่น Patient เพราะข้อมูลเป็นเรื่องของผู้ป่วย')}</li>
          <li>{t('FDs never disappear. When you split, each leftover FD goes with the table that holds its attributes. fd2 travels with fd1.', 'FD ไม่หายไป ตอนแยกตาราง FD ที่เหลือไปอยู่กับตารางที่มี attribute ของมัน fd2 ไปพร้อมกับ fd1')}</li>
          <li>{t('Remove the moved columns from the original table, but keep the linking attribute as a FK. WardName leaves, WardNumber stays.', 'ลบคอลัมน์ที่ย้ายออกจากตารางเดิม แต่เก็บ attribute ที่เชื่อมไว้เป็น FK WardName ออก WardNumber อยู่')}</li>
          <li>{t('Unsure about the FKs? Write them in the last step.', 'ไม่แน่ใจเรื่อง FK ให้เขียนในขั้นสุดท้าย')}</li>
        </ul>
      </section>

      {/* 02 PRACTICAL */}
      <section className="lesson" id="practical">
        {head(1)}
        <p>{t('In practice, normalize up to 3NF or BCNF. You do not need the highest normal form.', 'งานจริง normalize ถึง 3NF หรือ BCNF ก็พอ ไม่จำเป็นต้องไปถึง normal form สูงสุด')}</p>
        <ol>{steps.map(s => <li key={s}>{s}</li>)}</ol>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Form</th><th>{t('Test', 'การทดสอบ')}</th><th>{t('Remedy', 'วิธีแก้')}</th></tr></thead>
            <tbody>{levels.map(([f, a, b, c, d]) => <tr key={f}><td><strong>{f}</strong></td><td>{t(a, b)}</td><td>{t(c, d)}</td></tr>)}</tbody>
          </table>
        </div>
        {note(TriangleAlert, t('Habits that save marks', 'นิสัยที่ช่วยเรื่องคะแนน'), 'You must tell at a glance whether a table is in 1NF. No sample data given? Assume 1NF. Steps are sequential, so an early mistake carries on. Do not skip a level.', 'ต้องบอกได้ทันทีว่าตารางเป็น 1NF หรือไม่ ถ้าโจทย์ไม่ให้ข้อมูลตัวอย่าง ให้ถือว่าเป็น 1NF ทุกขั้นต่อเนื่องกัน ผิดตอนต้นจึงผิดต่อไปเรื่อย ๆ และห้ามข้ามระดับ', ' warn')}
        {note(FileText, t('FDs from data', 'FD จากข้อมูล'), 'Data can only disprove an FD, never prove it. Take FDs from the requirements. Last week sample-data exercise only checked that you understand FDs.', 'ข้อมูลพิสูจน์ว่า FD ผิดได้ แต่พิสูจน์ว่าถูกไม่ได้ ให้เอา FD จาก requirement แบบฝึกที่ให้ข้อมูลตัวอย่างสัปดาห์ก่อนเป็นแค่การเช็กว่าเข้าใจ FD')}
        {note(Lightbulb, t('Sanity check', 'ตรวจความสมเหตุสมผล'), 'When done, cross-check the tables against the requirements. The grouping should still reflect them.', 'พอทำเสร็จ ให้เทียบตารางกับ requirement อีกครั้ง การจัดกลุ่มต้องยังตรงกับ requirement', ' tip')}
      </section>

      {/* 03 GENERAL */}
      <section className="lesson" id="general">
        {head(2)}
        <p>{t('Before, the tests looked only at the PK. The general definitions look at every candidate key.', 'ก่อนหน้านี้การทดสอบดูแค่ PK ส่วนนิยามทั่วไปดูทุก candidate key')}</p>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>2NF</h4>
            <p>{t('In 1NF, and every non-prime attribute fully depends on every candidate key.', 'เป็น 1NF และทุก non-prime attribute ขึ้นกับทุก candidate key เต็มที่')}</p>
          </div>
          <div className="compare-card">
            <h4>3NF</h4>
            <p>{t('In 2NF, and no non-prime attribute depends on a candidate key through another attribute.', 'เป็น 2NF และไม่มี non-prime attribute ที่ขึ้นกับ candidate key ผ่าน attribute อื่น')}</p>
          </div>
        </div>
        <p>{t('Non-prime means not part of any candidate key, including the keys you did not pick as the PK. A prime attribute is part of at least one.', 'non-prime คือไม่เป็นส่วนของ candidate key ใด ๆ รวมถึง key ที่ไม่ได้เลือกเป็น PK ส่วน prime คือเป็นส่วนของอย่างน้อยหนึ่ง key')}</p>
        <NfChecker en={en} only={['wk', 'del']} />
        {note(FileText, t('Stricter than the lab', 'เข้มกว่าเฉลย lab'), 'The strict general test is stricter than some lab steps. tutorName → tutorEmail counts as partial here, because tutorName is part of the key (studentId, tutorName). The lab sheet only fixes it at its 3NF step. The final tables are the same.', 'การทดสอบแบบ general เข้มกว่าบางขั้นในเฉลย lab ที่นี่ tutorName → tutorEmail นับเป็น partial เพราะ tutorName เป็นส่วนของ key (studentId, tutorName) เฉลย lab มาแก้ตอนขั้น 3NF ตารางสุดท้ายออกมาเหมือนกัน')}
        {note(Lightbulb, t('Check the right side too', 'ดูฝั่งขวาด้วย'), 'A partial dependency is a violation only if its right side is non-prime. If the right side is part of a key, it is fine. In the delivery lab, driverId → vehicleId is not a partial dependency, so 2NF gives 2 tables, not 3. The same goes for transitive dependencies.', 'partial dependency เป็นการละเมิดก็ต่อเมื่อฝั่งขวาเป็น non-prime ถ้าฝั่งขวาเป็นส่วนของ key ก็ไม่เป็นไร ใน lab delivery driverId → vehicleId ไม่ใช่ partial dependency 2NF จึงได้ 2 ตาราง ไม่ใช่ 3 และ transitive dependency ก็เช่นเดียวกัน', ' tip')}
      </section>

      {/* 04 BCNF */}
      <section className="lesson" id="bcnf">
        {head(3)}
        <p>{t('BCNF: every determinant must be a candidate key. Every BCNF relation is in 3NF. The reverse is not true.', 'BCNF: ทุก determinant ต้องเป็น candidate key ทุก relation ที่เป็น BCNF ก็เป็น 3NF แต่ย้อนกลับไม่จริง')}</p>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>3NF, for A → B</h4>
            <p>{t('Allowed if A is a key, or B is a prime attribute.', 'ยอมได้ถ้า A เป็น key หรือ B เป็น prime attribute')}</p>
          </div>
          <div className="compare-card">
            <h4>BCNF, for A → B</h4>
            <p>{t('Allowed only if A is a candidate key.', 'ยอมได้เฉพาะเมื่อ A เป็น candidate key')}</p>
          </div>
        </div>
        <p>{t('The fix is the same: split into a new table. A violation is rare. It needs two or more composite candidate keys that overlap. With a single-attribute PK it almost never happens. So 3NF is enough in practice.', 'วิธีแก้เหมือนเดิมคือแยกตาราง การละเมิดพบน้อย ต้องมี composite candidate key สองตัวขึ้นไปที่ซ้อนกัน ถ้า PK มี attribute เดียวแทบไม่เกิด ปกติ 3NF จึงพอ')}</p>
        <BcnfSplit en={en} />
        <p>{t('Let the checker find it. ClientInterview passes 3NF and fails BCNF at fd4.', 'ให้ตัวตรวจหาให้ ClientInterview ผ่าน 3NF แต่ตก BCNF ที่ fd4')}</p>
        <NfChecker en={en} only={['ci']} />
      </section>

      {/* 05 REVIEW */}
      <section className="lesson" id="review">
        {head(4)}
        <p>{t('The DreamHome property inspection report, from UNF all the way to BCNF.', 'รายงานการตรวจ property ของ DreamHome จาก UNF จนถึง BCNF')}</p>
        <InspectionSteps en={en} />
        {note(FileText, t('Walk the FKs', 'ไล่ดู FK'), 'Four tables: Inspection, Property, Staff, StaffCar. For each table ask: which attribute is a FK, and which table does it point at? Property and Staff are main tables with no FK. Inspection points at both. StaffCar points at Staff.', 'สี่ตาราง: Inspection, Property, Staff, StaffCar ถามทีละตารางว่า attribute ไหนเป็น FK และชี้ไปตารางไหน Property กับ Staff เป็นตารางหลักไม่มี FK Inspection ชี้ไปทั้งสอง ส่วน StaffCar ชี้ไป Staff')}
        {note(Lightbulb, t('Summary format', 'รูปแบบสรุป'), 'Underline each PK. Show each FK and the table it references. Note the normal form next to each table. FD numbers can be renumbered from 1 in each new table.', 'ขีดเส้นใต้ PK แสดง FK และตารางที่มันอ้างอิง เขียน normal form ไว้ข้างแต่ละตาราง ส่วนเลข FD นับใหม่จาก 1 ในแต่ละตารางใหม่ได้', ' tip')}
      </section>

      {/* 06 LAB */}
      <section className="lesson" id="lab">
        {head(5)}
        <p>{t('Three questions. Pick a question, then a normal form.', 'สามข้อ เลือกข้อ แล้วเลือก normal form')}</p>
        <LabAnswers9 en={en} />
        <ul>
          <li>{t('Q1 has no sample data, so assume 1NF. FD4 and FD5 stay with REPAIR_JOB because their columns are related.', 'ข้อ 1 ไม่มีข้อมูลตัวอย่าง จึงถือว่าเป็น 1NF FD4 และ FD5 อยู่กับ REPAIR_JOB เพราะคอลัมน์เกี่ยวข้องกัน')}</li>
          <li>{t('Q2 has two candidate keys of equal size. Either can be the PK. The BCNF step merges vehicleId into DRIVER instead of making a third table.', 'ข้อ 2 มี candidate key สองตัวที่ขนาดเท่ากัน เลือกตัวไหนเป็น PK ก็ได้ ขั้น BCNF รวม vehicleId เข้า DRIVER แทนที่จะสร้างตารางที่สาม')}</li>
          <li>{t('Q3 asks you to use both 1NF methods and compare the results.', 'ข้อ 3 ให้ใช้ทั้งสองวิธีของ 1NF แล้วเปรียบเทียบผล')}</li>
        </ul>
      </section>
    </main>
  );
}
