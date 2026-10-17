import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { Database, Code, BrainCircuit, Activity, FileWarning, Search, Zap, Layers, Network, BookOpen, AlertTriangle } from 'lucide-react';
import { createPortal } from 'react-dom';
import Quiz from '../components/Quiz_INT182_Class1';
import InteractiveDataBias from '../components/InteractiveDataBias';

export default function INT182_Class1() {
  const { currentLang } = useI18n();
  const mainRef = useRef(null);
  const [quizContainer, setQuizContainer] = useState(null);

  useEffect(() => {
    if (!mainRef.current) return;
    setQuizContainer(mainRef.current.querySelector('#quizContainer'));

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

  return (
    <main ref={mainRef} className="int182-theme">
      {quizContainer && createPortal(<Quiz />, quizContainer)}

      {/* HERO */}
      <div className="hero">
        <span className="eyebrow-badge">
          {currentLang === 'en' ? 'INT182 · Data Science' : 'INT182 · วิทยาการข้อมูล'}
        </span>
        <h1>{currentLang === 'en' ? 'Intro to Data Science & AI' : 'บทนำสู่วิทยาการข้อมูลและ AI'}</h1>
        <p className="lede">
          {currentLang === 'en' 
            ? 'Understanding the foundation of Data Science, Engineering, and Machine Learning.' 
            : 'ทำความเข้าใจพื้นฐานของวิทยาการข้อมูล วิศวกรรมข้อมูล และแมชชีนเลิร์นนิง'}
        </p>
        <div className="hero-chips">
          <a className="hero-chip" href="#intro">{currentLang === 'en' ? 'Data Science' : 'Data Science คืออะไร?'}</a>
          <a className="hero-chip" href="#ds-vs-de">{currentLang === 'en' ? 'Roles' : 'ความแตกต่างของสายงาน'}</a>
          <a className="hero-chip" href="#pipeline">{currentLang === 'en' ? 'Life Cycle' : 'วงจรชีวิต Data Science'}</a>
          <a className="hero-chip" href="#bias">{currentLang === 'en' ? 'Bias' : 'ความลำเอียง (Bias)'}</a>
          <a className="hero-chip" href="#bigdata">{currentLang === 'en' ? 'Big Data' : '5V ของ Big Data'}</a>
        </div>
      </div>

      {/* INTRO: WHAT IS DS */}
      <section className="lesson" id="intro">
        <div className="section-kicker">
          <span className="num">01</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'What is Data Science?' : 'Data Science คืออะไร?'}
        </h2>
        <p>
          {currentLang === 'en'
            ? 'Data Science is the interdisciplinary field that involves extracting meaningful insights and knowledge from large volumes of data. A Data Scientist is often described as a '
            : 'Data Science คือศาสตร์แขนงหนึ่งที่ผสมผสานหลายสาขาวิชาเพื่อดึงข้อมูลเชิงลึกและองค์ความรู้ที่มีความหมายจากข้อมูลจำนวนมาก Data Scientist มักถูกอธิบายว่าเป็น '}
          <span className="term" data-def={currentLang === 'en' ? 'A person who can do many different types of work, but specializes in combining them.' : 'คนที่สามารถทำงานได้หลากหลายประเภท แต่เชี่ยวชาญในการนำสิ่งเหล่านั้นมารวมกัน'}>
            "Jack of all trades"
          </span>
          {currentLang === 'en' ? ' and a master of some.' : ' และเชี่ยวชาญในบางอย่าง'}
        </p>

        <h3 className="sub-title">
          {currentLang === 'en' ? 'The Data Science Venn Diagram' : 'แผนภาพเวนน์ของ Data Science'}
        </h3>
        
        <div className="compare-grid" style={{ marginBottom: '1.5rem' }}>
          <div className="compare-card">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Code size={18} /> Hacking Skills
            </h4>
            <p>
              {currentLang === 'en' ? 'Coding, APIs, Databases.' : 'การเขียนโค้ด, การเรียกใช้ API, และการจัดการระบบฐานข้อมูล'}
            </p>
          </div>
          <div className="compare-card">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={18} /> Math & Stats
            </h4>
            <p>
              {currentLang === 'en' ? 'Hypothesis testing, Algebra, Calculus.' : 'การทดสอบสมมติฐานทางสถิติ, พีชคณิต, แคลคูลัส'}
            </p>
          </div>
          <div className="compare-card">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BookOpen size={18} /> Domain Expertise
            </h4>
            <p>
              {currentLang === 'en' ? 'Business, Medical, Finance knowledge.' : 'ความรู้เฉพาะทางในอุตสาหกรรมนั้นๆ เช่น ธุรกิจ การแพทย์ การเงิน'}
            </p>
          </div>
        </div>

        <div className="callout">
          <strong>{currentLang === 'en' ? 'The Intersections:' : 'จุดตัดของทักษะ:'}</strong>
          <ul>
            <li>
              <strong>Math + Domain</strong> = {currentLang === 'en' ? 'Traditional Research' : 'งานวิจัยแบบดั้งเดิม (เช่น สังคมศาสตร์)'}
            </li>
            <li>
              <strong>Hacking + Math</strong> = {currentLang === 'en' ? 'Machine Learning' : 'แมชชีนเลิร์นนิง (เน้นอัลกอริทึม)'}
            </li>
            <li>
              <strong>Hacking + Domain</strong> = <span style={{ color: 'var(--fail)', fontWeight: 600 }}>{currentLang === 'en' ? 'Danger Zone!' : 'พื้นที่อันตราย!'}</span> {currentLang === 'en' ? '(Statistically invalid analysis)' : '(วิเคราะห์ผิดพลาดเพราะขาดสถิติ)'}
            </li>
            <li>
              <strong>Hacking + Math + Domain</strong> = <span style={{ color: 'var(--orange)', fontWeight: 600 }}>Data Science</span>
            </li>
          </ul>
        </div>

        <p>
          {currentLang === 'en'
            ? 'Notice the "Danger Zone". If you can write code and know the business, but lack statistical knowledge, you might find patterns that are statistically invalid, leading to disastrous business decisions. Always stand on the shoulders of giants—use proven mathematical tools.'
            : 'สังเกต "Danger Zone" หรือพื้นที่อันตราย หากคุณเขียนโค้ดได้และเข้าใจธุรกิจ แต่ขาดความรู้ทางสถิติ คุณอาจค้นพบรูปแบบที่ไม่ถูกต้องตามหลักสถิติ ซึ่งนำไปสู่การตัดสินใจทางธุรกิจที่หายนะได้ จงยืนบนไหล่ของยักษ์—ใช้เครื่องมือทางคณิตศาสตร์ที่ได้รับการพิสูจน์แล้วเสมอ'}
        </p>
      </section>

      {/* DEFINITIONS */}
      <section className="lesson" id="ds-vs-de">
        <div className="section-kicker">
          <span className="num">02</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'DS vs DE vs ML vs AI' : 'ความแตกต่างของแต่ละสายงาน'}
        </h2>
        
        <div className="compare-grid">
          
          <div className="compare-card">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Database size={18} /> Data Engineering (DE)
            </h4>
            <p>
              {currentLang === 'en' 
                ? 'Works "Upstream". Builds the infrastructure, pipelines, and databases to collect and clean data. It is heavy labor. A company usually needs 5 DEs for every 1 DS.' 
                : 'ทำงานอยู่ "ต้นน้ำ" (Upstream) สร้างโครงสร้างพื้นฐาน ท่อส่งข้อมูล และฐานข้อมูลเพื่อรวบรวมและทำความสะอาดข้อมูล เป็นงานลงแรง บริษัทมักต้องการ DE 5 คนต่อ DS 1 คน'}
            </p>
          </div>

          <div className="compare-card">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={18} /> Data Science (DS)
            </h4>
            <p>
              {currentLang === 'en' 
                ? 'Works "Downstream". Uses the data to extract insights, create data products, and communicate findings to stakeholders to drive business action.' 
                : 'ทำงานอยู่ "ปลายน้ำ" (Downstream) ใช้ข้อมูลเพื่อดึงข้อมูลเชิงลึก สร้าง Data Product และสื่อสารผลลัพธ์ให้ผู้มีส่วนได้ส่วนเสียเพื่อขับเคลื่อนธุรกิจ'}
            </p>
          </div>

          <div className="compare-card">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <BrainCircuit size={18} /> Machine Learning (ML)
            </h4>
            <p>
              {currentLang === 'en' 
                ? 'Focuses heavily on developing algorithms that allow computers to learn patterns from data automatically without explicit programming.' 
                : 'เน้นการพัฒนาอัลกอริทึมที่ช่วยให้คอมพิวเตอร์สามารถเรียนรู้รูปแบบจากข้อมูลได้โดยอัตโนมัติโดยไม่ต้องเขียนโปรแกรมสั่งงานทุกขั้นตอน'}
            </p>
          </div>

          <div className="compare-card">
            <h4 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Zap size={18} /> Artificial Intelligence (AI)
            </h4>
            <p>
              {currentLang === 'en' 
                ? 'The broadest umbrella. Building systems that can mimic human intelligence, reasoning, and perception.' 
                : 'ร่มใบใหญ่ที่สุด เป็นการสร้างระบบที่สามารถเลียนแบบความฉลาด การใช้เหตุผล และการรับรู้ของมนุษย์'}
            </p>
          </div>
        </div>
      </section>

      {/* PIPELINE */}
      <section className="lesson" id="pipeline">
        <div className="section-kicker">
          <span className="num">03</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Data Science Life Cycle (7 Steps)' : 'วงจรชีวิต Data Science (7 ขั้นตอน)'}
        </h2>
        
        <p>
          {currentLang === 'en'
            ? 'Data Science is a process. You don\'t just throw data into a machine learning algorithm. You follow a strict pipeline:'
            : 'Data Science คือกระบวนการ คุณไม่สามารถแค่โยนข้อมูลใส่อัลกอริทึมได้ คุณต้องทำตามขั้นตอนอย่างเคร่งครัด:'}
        </p>

        <div className="callout">
          <ol style={{ margin: 0, paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><strong>{currentLang === 'en' ? 'Business Problem' : 'ปัญหาทางธุรกิจ'}</strong> — {currentLang === 'en' ? 'Ask "why"' : 'ตั้งคำถาม "ทำไม" เหมือนเณรน้อยเจ้าปัญญา'}</li>
            <li><strong>{currentLang === 'en' ? 'Data Acquisition' : 'รวบรวมข้อมูล'}</strong> — {currentLang === 'en' ? 'Gathering data' : 'หาและดึงข้อมูลจากแหล่งต่างๆ'}</li>
            <li><strong>{currentLang === 'en' ? 'Data Preparation' : 'เตรียมข้อมูล'}</strong> — {currentLang === 'en' ? 'Most time-consuming step' : 'ใช้เวลามากที่สุดในการทำความสะอาดข้อมูล'}</li>
            <li><strong>{currentLang === 'en' ? 'Exploratory Data Analysis (EDA)' : 'สำรวจข้อมูล (EDA)'}</strong> — {currentLang === 'en' ? 'Most important step' : 'สำคัญที่สุดในการเข้าใจภาพรวมข้อมูล'}</li>
            <li><strong>{currentLang === 'en' ? 'Data Modeling' : 'สร้างโมเดล'}</strong> — {currentLang === 'en' ? 'Most technical step' : 'ใช้เทคนิคขั้นสูงทางคณิตศาสตร์'}</li>
            <li><strong>{currentLang === 'en' ? 'Visualization' : 'แสดงผลและสื่อสาร'}</strong> — {currentLang === 'en' ? 'Communication' : 'นำเสนอให้คนทั่วไปเข้าใจได้ง่าย'}</li>
            <li><strong>{currentLang === 'en' ? 'Deployment' : 'นำไปใช้งาน'}</strong> — {currentLang === 'en' ? 'Maintenance' : 'ดูแลและบำรุงรักษา'}</li>
          </ol>
        </div>

        <h3 className="sub-title">
          {currentLang === 'en' ? 'Underfitting vs Overfitting' : 'Underfitting vs Overfitting'}
        </h3>
        <p>
          {currentLang === 'en'
            ? 'In step 5 (Modeling), you must watch out for errors. Think of making a suit: '
            : 'ในขั้นตอนที่ 5 (สร้างโมเดล) ต้องระวังข้อผิดพลาด ให้นึกถึงการตัดชุดสูท: '}
        </p>
        
        <div className="compare-grid">
          <div className="compare-card">
            <h4>
              <span className="term" data-def={currentLang === 'en' ? 'Model is too simple' : 'โมเดลเรียบง่ายเกินไป'}>Underfitting</span>
            </h4>
            <p>
              {currentLang === 'en' ? 'The suit is way too loose. It fits nobody.' : 'ตัดสูทหลวมเกินไป ใส่พอดีกับใครไม่ได้เลย'}
            </p>
          </div>
          <div className="compare-card">
            <h4>
              <span className="term" data-def={currentLang === 'en' ? 'Model memorized training data' : 'โมเดลจำข้อสอบเก่า'}>Overfitting</span>
            </h4>
            <p>
              {currentLang === 'en' ? 'Custom-tailored so tightly to one person that no one else can wear it. (Fails on new test data).' : 'ตัดเข้ารูปพอดีเป๊ะกับคนๆ เดียวจนคนอื่นใส่ไม่ได้เลย (พังเมื่อเจอข้อมูลใหม่)'}
            </p>
          </div>
        </div>
      </section>

      {/* BIAS */}
      <section className="lesson" id="bias">
        <div className="section-kicker">
          <span className="num">04</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Data Bias' : 'ความลำเอียงของข้อมูล (Data Bias)'}
        </h2>
        <p>
          {currentLang === 'en'
            ? 'Algorithms learn from historical data. If the data contains human prejudice or errors, the model will replicate and amplify it. "Garbage In, Garbage Out".'
            : 'อัลกอริทึมเรียนรู้จากข้อมูลในอดีต หากข้อมูลนั้นมีอคติหรือข้อผิดพลาดของมนุษย์ โมเดลก็จะทำซ้ำและขยายผลมัน "ขยะเข้า ขยะออก"'}
        </p>

        <div className="compare-grid">
          <div className="compare-card">
            <h4>Selection Bias</h4>
            <p>
              {currentLang === 'en' ? 'Surveying ONLY IT students to represent the whole university.' : 'สุ่มสำรวจเฉพาะเด็กคณะ IT เพื่อเป็นตัวแทนของทั้งมหาวิทยาลัย'}
            </p>
          </div>
          <div className="compare-card">
            <h4>Sampling Bias</h4>
            <p>
              {currentLang === 'en' ? 'Picking 10 people sitting on the right side of the room, instead of true random.' : 'เลือกตัวแทน 10 คนจากการสุ่มคนที่นั่งฝั่งขวาของห้องเท่านั้น'}
            </p>
          </div>
          <div className="compare-card">
            <h4>Survivorship Bias</h4>
            <p>
              {currentLang === 'en' ? 'WWII Airplanes: Studying bullet holes ONLY on planes that survived and returned, ignoring those shot down.' : 'เครื่องบินสงครามโลก: ศึกษารอยกระสุนเฉพาะเครื่องบินที่รอดกลับมา โดยไม่สนเครื่องที่ตกไปแล้ว'}
            </p>
          </div>
          <div className="compare-card">
            <h4>Confirmation Bias</h4>
            <p>
              {currentLang === 'en' ? 'Seeking data that only confirms your existing beliefs.' : 'เลือกเก็บเฉพาะข้อมูลที่ตรงกับความเชื่อเดิมของตัวเอง'}
            </p>
          </div>
        </div>
        <InteractiveDataBias />
      </section>

      {/* 5 V's of BIG DATA */}
      <section className="lesson" id="bigdata">
        <div className="section-kicker">
          <span className="num">05</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'The 5 V\'s of Big Data' : 'คุณลักษณะ 5V ของ Big Data'}
        </h2>
        
        <div className="compare-grid">
          <div className="compare-card">
            <h4>Volume</h4>
            <p>{currentLang === 'en' ? 'Massive amount of data' : 'ปริมาณข้อมูลมหาศาล'}</p>
          </div>
          <div className="compare-card">
            <h4>Velocity</h4>
            <p>{currentLang === 'en' ? 'High speed of incoming data' : 'ความเร็วในการไหลเข้าข้อมูล'}</p>
          </div>
          <div className="compare-card">
            <h4>Variety</h4>
            <p>{currentLang === 'en' ? 'Different types (Text, Video, JSON)' : 'ความหลากหลายของประเภทข้อมูล'}</p>
          </div>
          <div className="compare-card">
            <h4>Veracity</h4>
            <p>{currentLang === 'en' ? 'Quality, accuracy & trust' : 'ความถูกต้องและเชื่อถือได้'}</p>
          </div>
          <div className="compare-card">
            <h4>Value</h4>
            <p>{currentLang === 'en' ? 'Information for decision making (Most important)' : 'มีมูลค่า นำไปตัดสินใจได้ (สำคัญสุด)'}</p>
          </div>
        </div>
        
        <div className="note" style={{ marginTop: '1rem' }}>
          <strong>{currentLang === 'en' ? '+2 More V\'s:' : '+2 V เพิ่มเติม:'}</strong>
          <ul>
            <li><strong>Variability:</strong> {currentLang === 'en' ? 'Data context changes constantly.' : 'ความแปรปรวนของบริบทข้อมูล'}</li>
            <li><strong>Visualization:</strong> {currentLang === 'en' ? 'Making massive data understandable.' : 'การแสดงภาพรวมให้เข้าใจง่าย'}</li>
          </ul>
        </div>
      </section>

      {/* QUIZ SECTION */}
      <section className="lesson" id="quiz">
        <div className="section-kicker">
          <span className="num">06</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Self-Test Quiz' : 'ทดสอบความเข้าใจ'}
        </h2>
        <div id="quizContainer"></div>
      </section>

    </main>
  );
}
