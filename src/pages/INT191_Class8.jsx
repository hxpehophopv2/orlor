import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT191 } from '../data/int191';
import { rich } from '../components/Gloss';
import { AnomalyDemo, FdTester, DependencyTypes, KeyFinder, UnfTo1nf, To2nf, To3nf, Wellmeadows } from '../components/INT191Visuals';
import { Lightbulb, TriangleAlert, FileText } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

export default function INT191_Class8() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const t = (a, b) => rich(en ? a : b, en);
  const { title, lede, sections } = INT191[8];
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

  const labFds = ['proj_num → proj_name', 'emp_num → emp_name, job_id', 'job_id → job_name, chg_dollar_hour', 'proj_num, emp_num → hours'];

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

      {/* 01 ANOMALIES */}
      <section className="lesson" id="anomalies">
        {head(0)}
        <p>{t('Normalization checks the relationships between attributes, not between tables. The question: should these attributes share a table, or be split?', 'normalization ตรวจความสัมพันธ์ระหว่าง attribute ไม่ใช่ระหว่างตาราง คำถามคือ attribute เหล่านี้ควรอยู่ตารางเดียวกัน หรือควรแยกตาราง')}</p>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>Top-down</h4>
            <p>{t('Design the entities first, then use normalization to validate the tables.', 'ออกแบบ entity ก่อน แล้วใช้ normalization ตรวจสอบตาราง')}</p>
          </div>
          <div className="compare-card">
            <h4>Bottom-up</h4>
            <p>{t('Start from forms and reports. Normalization itself builds the tables.', 'เริ่มจากฟอร์มและรายงาน normalization เป็นตัวสร้างตาราง')}</p>
          </div>
        </div>
        <p>{t('Either way you need the requirements. The goal is minimal redundancy. Redundancy wastes space and risks inconsistency: after an update, the copies become different versions.', 'ทั้งสองแบบต้องมี requirement เป้าหมายคือ redundancy ให้น้อยที่สุด redundancy เปลืองที่และเสี่ยงข้อมูลขัดกัน เพราะหลังอัปเดต สำเนาจะกลายเป็นคนละเวอร์ชัน')}</p>
        <AnomalyDemo en={en} />
        {note(Lightbulb, t('Update anomaly', 'Update anomaly'), 'Update anomaly is the umbrella term for insert, delete and modify problems.', 'update anomaly เป็นคำรวมของปัญหา insert, delete และ modify', ' tip')}
        {note(FileText, t('Still linked', 'ยังเชื่อมกันอยู่'), 'Normalizing splits data into one topic per table. The tables stay linked by PK and FK, so a delete can still be blocked by a FK.', 'normalization แยกข้อมูลเป็นหนึ่งเรื่องต่อหนึ่งตาราง ตารางยังเชื่อมกันด้วย PK และ FK จึงลบข้อมูลไม่ได้ถ้ายังมี FK อ้างอิง')}
      </section>

      {/* 02 FUNCTIONAL DEPENDENCIES */}
      <section className="lesson" id="fd">
        {head(1)}
        <p>{t('A → B means B depends on A: know A, and you know B. A is the determinant, on the left.', 'A → B แปลว่า B ขึ้นกับ A รู้ A ก็รู้ B A คือ determinant อยู่ฝั่งซ้าย')}</p>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>staffNo → position</h4>
            <p>{t('Valid. One staffNo, one position.', 'ถูกต้อง หนึ่ง staffNo มีหนึ่ง position')}</p>
          </div>
          <div className="compare-card">
            <h4>position → staffNo</h4>
            <p>{t('Invalid. SL21 and SG5 are both managers.', 'ไม่ถูกต้อง SL21 และ SG5 เป็น manager ทั้งคู่')}</p>
          </div>
        </div>
        <p>{t('To spot an invalid FD, look for the same left value mapped to different right values. Repeated right values are fine. Try it:', 'จะรู้ว่า FD ไม่ถูกต้อง ให้ดูว่าค่าฝั่งซ้ายเดียวกันไปได้ค่าฝั่งขวาต่างกันหรือไม่ ค่าฝั่งขวาซ้ำได้ ลองดู:')}</p>
        <FdTester en={en} />
        {note(TriangleAlert, t('Always true', 'ต้องจริงเสมอ'), 'An FD must hold at all times, not just for today data. If you are not sure it always holds, do not write it. sName → staffNo looks true here, but two staff can share a name. Codes are unique and stable, so they make the best determinants.', 'FD ต้องเป็นจริงตลอดเวลา ไม่ใช่แค่กับข้อมูลวันนี้ ถ้าไม่แน่ใจว่าจริงเสมอ อย่าเขียน sName → staffNo ดูเหมือนจริงในตารางนี้ แต่คนสองคนชื่อเหมือนกันได้ รหัสไม่ซ้ำและไม่เปลี่ยน จึงเป็น determinant ที่ดีที่สุด', ' warn')}
        <h3 className="sub-title">{t('Full, partial, transitive', 'Full, partial, transitive')}</h3>
        <p>{t('The determinant should be the smallest set that still works. A single-attribute determinant is always full.', 'determinant ควรเป็นชุดที่เล็กที่สุดที่ยังใช้ได้ determinant ที่มี attribute เดียวเป็น full เสมอ')}</p>
        <DependencyTypes en={en} />
        <p>{t('Partial example: (staffNo, sName) → branchNo. staffNo alone gives branchNo, so sName is not needed. A transitive dependency needs at least two FDs to see.', 'ตัวอย่าง partial: (staffNo, sName) → branchNo staffNo ตัวเดียวก็ให้ branchNo ได้ จึงไม่ต้องใช้ sName ส่วน transitive ต้องมี FD อย่างน้อยสองตัวจึงจะเห็น')}</p>
        {note(FileText, t('Where FDs come from', 'FD มาจากไหน'), 'In real work FDs come from the requirements: documents, forms, interviews. Not from sample data. The sample exercises are practice. Designer experience may fill gaps, but only a small share.', 'งานจริง FD มาจาก requirement เช่น เอกสาร ฟอร์ม การสัมภาษณ์ ไม่ใช่จากข้อมูลตัวอย่าง แบบฝึกที่ให้ตารางตัวอย่างเป็นแค่การฝึก ประสบการณ์ของ designer เติมช่องว่างได้ แต่ควรมีสัดส่วนน้อย')}
      </section>

      {/* 03 IDENTIFY */}
      <section className="lesson" id="identify">
        {head(2)}
        <p>{t('Pick the PK from the determinants, the left sides. Choose the one that, once known, gives all the other columns.', 'เลือก PK จาก determinant คือฝั่งซ้ายของ FD เลือกตัวที่เมื่อรู้แล้วได้ทุกคอลัมน์ที่เหลือ')}</p>
        <KeyFinder en={en} />
        {note(Lightbulb, t('Lecturer reading', 'อาจารย์อ่านแบบนี้'), 'StaffBranch: staffNo, because branchNo only gives the branch address. Sample table: (A, B) as a composite key, because A alone gives only C and B alone gives only D.', 'StaffBranch: staffNo เพราะ branchNo ให้แค่ address ของ branch ตาราง Sample: (A, B) เป็น composite key เพราะ A ตัวเดียวให้แค่ C และ B ตัวเดียวให้แค่ D', ' tip')}
        <p>{t('The chain: super key, then candidate key (the minimal one), then choose one as the PK. Between two candidates, prefer a code over a date.', 'ลำดับคือ super key แล้ว candidate key (ตัวที่ minimal) แล้วเลือกหนึ่งตัวเป็น PK ถ้ามีสอง candidate ให้เลือกรหัสแทนวันที่')}</p>
        <h3 className="sub-title">{t('The levels', 'แต่ละระดับ')}</h3>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Level</th><th>{t('Rule', 'กฎ')}</th><th>{t('Fix', 'วิธีแก้')}</th></tr></thead>
            <tbody>
              <tr><td>1NF</td><td>{t('No repeating group or multi-valued attribute. One value per cell.', 'ไม่มี repeating group หรือ multi-valued attribute หนึ่งช่องหนึ่งค่า')}</td><td>{t('Repeat the key, or split a new table', 'ทำซ้ำ key หรือแยกตารางใหม่')}</td></tr>
              <tr><td>2NF</td><td>{t('1NF, and every non-key attribute fully depends on the PK. No partial dependency.', 'เป็น 1NF และทุก non-key attribute ขึ้นกับ PK เต็มที่ ไม่มี partial dependency')}</td><td>{t('Move it out with its determinant', 'ย้ายออกพร้อม determinant')}</td></tr>
              <tr><td>3NF</td><td>{t('2NF, and no non-key attribute depends on the PK through another attribute. No transitive dependency.', 'เป็น 2NF และไม่มี non-key attribute ที่ขึ้นกับ PK ผ่าน attribute อื่น ไม่มี transitive dependency')}</td><td>{t('Move it out with its determinant', 'ย้ายออกพร้อม determinant')}</td></tr>
            </tbody>
          </table>
        </div>
        {note(TriangleAlert, t('Two warnings', 'สองข้อควรระวัง'), 'Do not skip levels: UNF, 1NF, 2NF, 3NF. And do not over-normalize. Too many tiny tables mean many joins and slow queries. 3NF is usually enough, with BCNF next week at most.', 'ห้ามข้ามระดับ: UNF, 1NF, 2NF, 3NF และอย่า normalize เกินไป ตารางเล็ก ๆ มากเกินไปทำให้ join เยอะและช้า ปกติ 3NF พอ อย่างมากถึง BCNF ที่จะเรียนสัปดาห์หน้า', ' warn')}
        {note(FileText, t('Every fix is a split', 'ทุกการแก้คือการแยกตาราง'), 'Each fix splits a table. Move the FDs to the matching new table, name the new tables so the names carry meaning, and note the PK at every level. FKs can wait until the end.', 'ทุกการแก้คือแยกตาราง ย้าย FD ไปตารางใหม่ที่ตรงกัน ตั้งชื่อตารางให้สื่อความหมาย และระบุ PK ทุกระดับ ส่วน FK ใส่ตอนท้ายได้')}
      </section>

      {/* 04 UNF TO 1NF */}
      <section className="lesson" id="unf-1nf">
        {head(3)}
        <p>{t('UNF is a table with a repeating group. It is the same thing as a multi-valued attribute. Bottom-up work often starts here: one big table copied from a form.', 'UNF คือตารางที่มี repeating group ซึ่งเป็นเรื่องเดียวกับ multi-valued attribute งานแบบ bottom-up มักเริ่มที่นี่ คือตารางใหญ่ตารางเดียวที่คัดลอกมาจากฟอร์ม')}</p>
        <UnfTo1nf en={en} />
        {note(Lightbulb, t('Pick one method', 'เลือกวิธีเดียว'), 'Method 2 is the multi-valued rule from Class 6: split it out and carry the key. After 1NF, the PK is (clientNo, propertyNo). (rentStart, propertyNo) also works as a candidate key, but codes are easier to manage.', 'วิธี 2 คือกฎ multi-valued จากคลาส 6 คือแยกออกแล้วพา key ไปด้วย หลัง 1NF PK คือ (clientNo, propertyNo) ส่วน (rentStart, propertyNo) ก็เป็น candidate key ได้ แต่รหัสจัดการง่ายกว่า', ' tip')}
      </section>

      {/* 05 2NF */}
      <section className="lesson" id="2nf">
        {head(4)}
        <p>{t('2NF removes partial dependencies. Select each FD to see which columns it covers.', '2NF กำจัด partial dependency เลือกแต่ละ FD เพื่อดูว่าครอบคลุมคอลัมน์ไหน')}</p>
        <To2nf en={en} />
      </section>

      {/* 06 3NF */}
      <section className="lesson" id="3nf">
        {head(5)}
        <p>{t('3NF removes transitive dependencies. Client has one FD, so there is nothing to fix. Rental has only candidate-key FDs. PropertyOwner is the one to split.', '3NF กำจัด transitive dependency Client มี FD เดียวจึงไม่ต้องแก้ Rental มีแต่ FD ของ candidate key ส่วน PropertyOwner คือตัวที่ต้องแยก')}</p>
        <To3nf en={en} />
        <p>{t('Four tables from one: Client, Rental, PropertyForRent, Owner. The FKs are Rental.clientNo, Rental.propertyNo and PropertyForRent.ownerNo.', 'จากหนึ่งตารางได้สี่ตาราง: Client, Rental, PropertyForRent, Owner FK คือ Rental.clientNo, Rental.propertyNo และ PropertyForRent.ownerNo')}</p>
      </section>

      {/* 07 LAB */}
      <section className="lesson" id="lab">
        {head(6)}
        <h3 className="sub-title" style={{ marginTop: 0 }}>{t('Task 1: list the FDs', 'Task 1: เขียน FD')}</h3>
        <p>{t('A project table with 10 rows. The solution sheet gives a minimal set of 4 FDs:', 'ตารางโปรเจกต์ 10 แถว เฉลยให้ชุด FD ที่น้อยที่สุด 4 ตัว:')}</p>
        <ol>{labFds.map(f => <li key={f}>{f}</li>)}</ol>
        <FdTester en={en} set="proj" start={[['proj_num', 'emp_num'], 'hours']} />
        {note(Lightbulb, t('Open to interpretation', 'ตีความได้หลายแบบ'), 'Without requirements the answer is not unique. Some students found up to 8 FDs. hours needs both proj_num and emp_num. chg_dollar_hour is a per-hour rate that comes with the job.', 'ถ้าไม่มี requirement คำตอบไม่ตายตัว นักศึกษาบางคนหาได้ถึง 8 FD hours ต้องใช้ทั้ง proj_num และ emp_num ส่วน chg_dollar_hour คืออัตราต่อชั่วโมงที่มากับ job', ' tip')}
        <h3 className="sub-title">{t('Task 2: Patient Medication form', 'Task 2: ฟอร์ม Patient Medication')}</h3>
        <p>{t('The Wellmeadows form, from UNF to 3NF. The five FDs are fd1 to fd5 in the key finder below.', 'ฟอร์มของ Wellmeadows จาก UNF ถึง 3NF FD ทั้งห้าคือ fd1 ถึง fd5 ใน key finder ด้านล่าง')}</p>
        <Wellmeadows en={en} />
        <KeyFinder en={en} only={['patient']} />
        <p className="vis-cap">{t('The lab lists fd4 and fd5 as candidate keys and picks (PatientNumber, DrugNumber, StartDate) as the PK because it is the shortest.', 'lab ระบุ fd4 และ fd5 เป็น candidate key และเลือก (PatientNumber, DrugNumber, StartDate) เป็น PK เพราะสั้นที่สุด')}</p>
      </section>
    </main>
  );
}
