import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT191 } from '../data/int191';
import { rich } from '../components/Gloss';
import { DesignCases, DesignChecklist, ReqLab, CoSpaceNormalize, CreateOrder, TimestampDemo, COSPACE, COSPACE_REQS } from '../components/INT191Visuals';
import { Lightbulb, TriangleAlert, FileText } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

export default function INT191_Class10() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const t = (a, b) => rich(en ? a : b, en);
  const { title, lede, sections } = INT191[10];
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

      {/* 01 HOW */}
      <section className="lesson" id="how">
        {head(0)}
        <p>{t('The path: conceptual design, logical design, normalization, CREATE TABLE. Each case is a design with one mistake.', 'เส้นทาง: conceptual design, logical design, normalization, CREATE TABLE แต่ละ case คือดีไซน์ที่มีข้อผิดพลาดหนึ่งอย่าง')}</p>
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card"><h4>1. {t('Read', 'อ่าน')}</h4><p>{t('Start with the business requirement.', 'เริ่มจาก requirement ทางธุรกิจ')}</p></div>
          <div className="compare-card"><h4>2. {t('Inspect', 'ตรวจ')}</h4><p>{t('Study the schema and sample data. Find what is wrong and which anomaly appears.', 'ดู schema และข้อมูลตัวอย่าง หาว่าผิดตรงไหนและเกิด anomaly อะไร')}</p></div>
          <div className="compare-card"><h4>3. {t('Discuss, then reveal', 'คุยก่อน แล้วค่อยเปิด')}</h4><p>{t('Try the questions for 2 to 3 minutes before you open the fix.', 'ลองตอบคำถาม 2 ถึง 3 นาทีก่อนเปิดวิธีแก้')}</p></div>
        </div>
        {note(Lightbulb, t('Check back to the requirement', 'กลับไปเทียบ requirement'), 'Always check a design against the business requirement. Theory is a guideline, not a law. Real work is a trade-off, for example accepting harder data management to avoid joins.', 'ต้องเทียบดีไซน์กับ requirement เสมอ ทฤษฎีเป็นแนวทาง ไม่ใช่กฎตายตัว งานจริงคือการแลกเปลี่ยน เช่น ยอมจัดการข้อมูลยากขึ้นเพื่อลด join', ' tip')}
        {note(FileText, t('The exam, as announced', 'การสอบตามที่ประกาศ'), 'Scope: conceptual design (generalization and specialization), logical design (ER to tables), and normalization up to BCNF. Lab content counts. 70 single-choice questions, 2.5 hours, one clean dictionary allowed, bring a 2B pencil. The lecturer says the 15 cases are common mistakes, so look back over them.', 'ขอบเขต: conceptual design (generalization และ specialization), logical design (ER เป็นตาราง) และ normalization ถึง BCNF รวมเนื้อหา lab ด้วย ข้อสอบ 70 ข้อ ตัวเลือกเดียว เวลา 2.5 ชั่วโมง ใช้พจนานุกรมได้หนึ่งเล่มที่ไม่มีรอยเขียน และนำดินสอ 2B มา อาจารย์บอกว่า 15 case คือข้อผิดพลาดที่พบบ่อย จึงให้ย้อนกลับมาดู')}
      </section>

      {/* 02 CASES 1-5 */}
      <section className="lesson" id="attributes">
        {head(1)}
        <DesignCases en={en} ids={[1, 2, 3, 4, 5]} />
        {note(Lightbulb, t('Derived values', 'ค่าที่คำนวณได้'), 'Do not store a derived value if it changes often. Compute it when you query, like age from a birth date. You can store it, but then you need a way to keep it updated.', 'ถ้าค่าที่คำนวณได้เปลี่ยนบ่อย อย่าเก็บ ให้คำนวณตอน query เช่น อายุจากวันเกิด เก็บได้ แต่ต้องมีวิธีอัปเดตให้ตรงเสมอ', ' tip')}
      </section>

      {/* 03 CASES 6-8 */}
      <section className="lesson" id="keys">
        {head(2)}
        <DesignCases en={en} ids={[6, 7, 8]} />
        {note(FileText, t('A PK is an ID', 'PK คือ ID'), 'A PK is an ID, not a name. It must be static and mandatory, so an optional microchip number cannot be the PK.', 'PK คือ ID ไม่ใช่ชื่อ ต้องคงที่และบังคับมีค่า เลข microchip ที่ไม่บังคับจึงเป็น PK ไม่ได้')}
      </section>

      {/* 04 CASES 9-10 */}
      <section className="lesson" id="dependencies">
        {head(3)}
        <DesignCases en={en} ids={[9, 10]} />
        {note(Lightbulb, t('Map it to your project', 'ลองเทียบกับโปรเจกต์'), 'Case 10 is the same 3NF move as in the labs. Try to find a transitive dependency in your own project tables.', 'case 10 เป็นการแยกเพื่อ 3NF แบบเดียวกับใน lab ลองหา transitive dependency ในตารางของโปรเจกต์ตัวเอง', ' tip')}
      </section>

      {/* 05 CASES 11-13 */}
      <section className="lesson" id="history">
        {head(4)}
        <DesignCases en={en} ids={[11, 12, 13]} />
      </section>

      {/* 06 CASES 14-15 */}
      <section className="lesson" id="types">
        {head(5)}
        <DesignCases en={en} ids={[14, 15]} />
      </section>

      {/* 07 CHECKLIST */}
      <section className="lesson" id="checklist">
        {head(6)}
        <p>{t('Run through these before you submit. Keys, data types and constraints all come from the business requirement.', 'ไล่ตรวจก่อนส่ง key, data type และ constraint ทั้งหมดมาจาก requirement ทางธุรกิจ')}</p>
        <DesignChecklist en={en} />
      </section>

      {/* 08 LAB */}
      <section className="lesson" id="lab">
        {head(7)}
        <p>{t('CoSpace room booking. Write the SQL yourself, no generated scripts. Start with the normalization tasks.', 'ระบบจองห้อง CoSpace เขียน SQL เอง ห้ามใช้ script ที่สร้างอัตโนมัติ เริ่มจากข้อ normalization')}</p>
        <CoSpaceNormalize en={en} />
        <h3 className="sub-title">{t('Final schema and the constraints', 'schema สุดท้ายและ constraint')}</h3>
        <p>{t('Five tables. Both FKs on BOOKING are NOT NULL, because the 1..1 end means every booking has exactly one member and one room. Every table also has created_at and updated_at. Select a requirement to see its SQL.', 'ห้าตาราง FK ทั้งสองตัวของ BOOKING เป็น NOT NULL เพราะฝั่ง 1..1 แปลว่าทุก booking มี member และ room อย่างละหนึ่งพอดี ทุกตารางมี created_at และ updated_at ด้วย เลือก requirement เพื่อดู SQL')}</p>
        <ReqLab en={en} reqs={COSPACE_REQS} tables={COSPACE} />
        <h3 className="sub-title">{t('Creation order', 'ลำดับการสร้าง')}</h3>
        <CreateOrder en={en} />
        <h3 className="sub-title">{t('Test the timestamps', 'ทดสอบ timestamp')}</h3>
        <TimestampDemo en={en} />
        {note(Lightbulb, t('Script habits', 'นิสัยตอนเขียน script'), 'Make the script re-runnable: DROP DATABASE IF EXISTS first. Name every constraint, in the pattern prefix_table_column. NOT NULL goes after the data type, not on its own line. If you insert into only some columns, list the column names.', 'ทำให้ script รันซ้ำได้: ใส่ DROP DATABASE IF EXISTS ก่อน ตั้งชื่อทุก constraint ตามรูปแบบ prefix_table_column NOT NULL ใส่หลัง data type ไม่ใช่บรรทัดแยก ถ้า insert แค่บางคอลัมน์ ให้ระบุชื่อคอลัมน์', ' tip')}
        {note(FileText, t('TIMESTAMP or DATETIME', 'TIMESTAMP หรือ DATETIME'), 'Both support DEFAULT and ON UPDATE CURRENT_TIMESTAMP. TIMESTAMP covers dates only up to 2038 and uses the session time zone. DATETIME covers a much wider range.', 'ทั้งสองรองรับ DEFAULT และ ON UPDATE CURRENT_TIMESTAMP TIMESTAMP รองรับวันที่ถึงปี 2038 และใช้ time zone ของ session ส่วน DATETIME รองรับช่วงกว้างกว่ามาก')}
        {note(TriangleAlert, t('CHECK needs 8.0.16', 'CHECK ต้อง 8.0.16'), 'CHECK constraints are enforced only from MySQL 8.0.16. Workbench has no CHECK box, so edit the script.', 'MySQL บังคับใช้ CHECK ตั้งแต่ 8.0.16 เท่านั้น Workbench ไม่มีช่อง CHECK จึงต้องแก้ script เอง', ' warn')}
      </section>
    </main>
  );
}
