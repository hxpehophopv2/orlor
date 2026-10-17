import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { BarChart3, Binary, BoxSelect, Database, LineChart, Maximize2, Network, PieChart, ScatterChart, Type } from 'lucide-react';
import { createPortal } from 'react-dom';
import Quiz from '../components/Quiz_INT182_Class2';
import InteractiveBoxPlot from '../components/InteractiveBoxPlot';
import InteractiveCorrelation from '../components/InteractiveCorrelation';

export default function INT182_Class2() {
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
          {currentLang === 'en' ? 'INT182 · Class 2' : 'INT182 · คลาส 2'}
        </span>
        <h1>{currentLang === 'en' ? 'EDA & Model Fitting' : 'การสำรวจข้อมูลและสร้างโมเดล'}</h1>
        <p className="lede">
          {currentLang === 'en' 
            ? 'Making sense of raw data before feeding it to algorithms.' 
            : 'ทำความเข้าใจข้อมูลดิบก่อนจะโยนเข้าไปให้อัลกอริทึมเรียนรู้'}
        </p>
        <div className="hero-chips">
          <a className="hero-chip" href="#eda">{currentLang === 'en' ? 'What is EDA?' : 'EDA คืออะไร?'}</a>
          <a className="hero-chip" href="#datatypes">{currentLang === 'en' ? 'Data Types' : 'ประเภทข้อมูล'}</a>
          <a className="hero-chip" href="#boxplot">{currentLang === 'en' ? 'Stats & Box Plot' : 'ค่าเฉลี่ยและ Box Plot'}</a>
          <a className="hero-chip" href="#ml">{currentLang === 'en' ? 'Machine Learning' : 'ประเภทของ ML'}</a>
          <a className="hero-chip" href="#regression">{currentLang === 'en' ? 'Regression' : 'สมการถดถอย'}</a>
        </div>
      </div>

      {/* EDA */}
      <section className="lesson" id="eda">
        <div className="section-kicker">
          <span className="num">01</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Exploratory Data Analysis (EDA)' : 'การสำรวจและวิเคราะห์ข้อมูลเบื้องต้น (EDA)'}
        </h2>
        <p>
          {currentLang === 'en'
            ? 'Before we can build any AI or predict the future, we must look at the data we currently have. EDA is the process of getting to know your dataset—finding missing values, spotting trends, and understanding its shape.'
            : 'ก่อนที่เราจะสร้าง AI หรือทำนายอนาคตได้ เราต้องเข้าใจข้อมูลที่เรามีอยู่ในมือก่อน EDA คือกระบวนการทำความรู้จักกับข้อมูลของเรา—หาว่ามีค่าไหนหายไป มีแนวโน้มยังไง และหน้าตาของข้อมูลเป็นแบบไหน'}
        </p>
        
        <h3 className="sub-title">
          {currentLang === 'en' ? '3 Levels of Analysis' : 'การวิเคราะห์ 3 ระดับ'}
        </h3>
        
        <div className="compare-grid">
          <div className="compare-card">
            <h4><Type size={18} /> Univariate</h4>
            <p>
              {currentLang === 'en' 
                ? 'Looking at ONE variable at a time (e.g., just looking at the "Height" of students). Used to find average, min, max, and spread.' 
                : 'วิเคราะห์ตัวแปรเดียว (เช่น ดูเฉพาะ "ส่วนสูง" ของนักเรียน) เพื่อหาค่าเฉลี่ย ค่าน้อยสุด มากสุด'}
            </p>
          </div>
          <div className="compare-card">
            <h4><LineChart size={18} /> Bivariate</h4>
            <p>
              {currentLang === 'en' 
                ? 'Looking at TWO variables together (e.g., "Height" vs "Weight") to see if they are correlated. (Scatter plots are great for this!)' 
                : 'วิเคราะห์สองตัวแปรพร้อมกัน (เช่น "ส่วนสูง" เทียบกับ "น้ำหนัก") เพื่อดูความสัมพันธ์กัน (นิยมใช้ Scatter plot)'}
            </p>
          </div>
          <div className="compare-card">
            <h4><Network size={18} /> Multivariate</h4>
            <p>
              {currentLang === 'en' 
                ? 'Looking at THREE OR MORE variables. Much more complex. (e.g., Height vs Weight vs Gender).' 
                : 'วิเคราะห์สามตัวแปรขึ้นไป ซับซ้อนยิ่งขึ้น (เช่น ดูทั้งส่วนสูง น้ำหนัก และเพศพร้อมๆ กัน)'}
            </p>
          </div>
        </div>
      </section>

      {/* DATA TYPES */}
      <section className="lesson" id="datatypes">
        <div className="section-kicker">
          <span className="num">02</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Types of Data & Scales' : 'ประเภทข้อมูลและระดับการวัด'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'Algorithms only understand numbers. If you feed them text, you have to convert it first. We categorize data into two main families:' 
            : 'อัลกอริทึมเข้าใจแต่ตัวเลข ถ้าเราใส่ข้อความลงไป เราต้องแปลงมันก่อนเสมอ ข้อมูลแบ่งออกเป็นสองครอบครัวใหญ่ๆ คือ:'}
        </p>

        <div className="compare-grid" style={{ marginBottom: '2rem' }}>
          <div className="compare-card">
            <h4 style={{ color: 'var(--orange)' }}><Type size={18} /> Categorical (Qualitative)</h4>
            <p style={{ marginBottom: '1rem' }}>
              {currentLang === 'en' ? 'Describes qualities or categories. Not real math numbers.' : 'ข้อมูลเชิงคุณภาพ บอกประเภทหรือกลุ่ม เอาไปบวกลบคูณหารไม่ได้'}
            </p>
            <ul>
              <li><strong>Nominal:</strong> {currentLang === 'en' ? 'No order (Gender, Eye color, Zip code)' : 'ไม่มีลำดับ (เพศ, สีตา, รหัสไปรษณีย์)'}</li>
              <li><strong>Ordinal:</strong> {currentLang === 'en' ? 'Has an order (Education level, 5-star rating)' : 'มีลำดับชัดเจน (ระดับการศึกษา, เรตติ้ง 1-5 ดาว)'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4 style={{ color: 'var(--orange)' }}><Binary size={18} /> Numerical (Quantitative)</h4>
            <p style={{ marginBottom: '1rem' }}>
              {currentLang === 'en' ? 'Actual measurable numbers.' : 'ข้อมูลเชิงปริมาณ เป็นตัวเลขที่วัดได้จริงทางคณิตศาสตร์'}
            </p>
            <ul>
              <li><strong>Discrete:</strong> {currentLang === 'en' ? 'Whole steps (Number of kids, Coins in pocket)' : 'เป็นจำนวนเต็ม แบ่งย่อยไม่ได้ (จำนวนลูก, จำนวนเหรียญ)'}</li>
              <li><strong>Continuous:</strong> {currentLang === 'en' ? 'Decimals allowed (Height, Weight, Temp)' : 'เป็นทศนิยมได้ ละเอียดแค่ไหนก็ได้ (ส่วนสูง, น้ำหนัก)'}</li>
            </ul>
          </div>
        </div>

        <h3 className="sub-title">
          {currentLang === 'en' ? 'Scales of Measurement (Important!)' : 'ระดับการวัดข้อมูล (สเกล)'}
        </h3>
        <p>
          {currentLang === 'en' 
            ? 'Numerical data is further split by how the "Zero" works:' 
            : 'ข้อมูลที่เป็นตัวเลข จะถูกแบ่งย่อยอีกตามความหมายของเลข "ศูนย์":'}
        </p>

        <div className="callout">
          <strong>{currentLang === 'en' ? 'Interval vs Ratio' : 'Interval (อันตรภาค) vs Ratio (อัตราส่วน)'}</strong>
          <ul style={{ marginTop: '0.5rem' }}>
            <li>
              <strong>Interval:</strong> {currentLang === 'en' ? 'Differences make sense, but ZERO is just a label, not absolute.' : 'ลบกันมีความหมาย แต่เลขศูนย์เป็นแค่ตัวเลขสมมติ ไม่ได้แปลว่า "ไม่มีเลย"'}
              <br/><span style={{ color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
                {currentLang === 'en' ? 'Example: 0°C does NOT mean "no heat" (it can go to -10°C).' : 'ตัวอย่าง: อุณหภูมิ 0 องศาเซลเซียส ไม่ได้แปลว่า "ไม่มีความร้อนเลย" (เพราะมันติดลบได้)'}
              </span>
            </li>
            <li style={{ marginTop: '1rem' }}>
              <strong>Ratio:</strong> {currentLang === 'en' ? 'True absolute ZERO exists. You can multiply/divide them.' : 'มีเลขศูนย์แท้จริง (แปลว่า "ไม่มีเลย") สามารถนำมาหารหรือเทียบสัดส่วนได้'}
              <br/><span style={{ color: 'var(--ink-soft)', fontSize: '0.9rem' }}>
                {currentLang === 'en' ? 'Example: 0 kg means absolutely NO weight. $0 means NO money.' : 'ตัวอย่าง: น้ำหนัก 0 กิโลกรัม แปลว่าไม่มีน้ำหนักเลยจริงๆ หรือเงิน 0 บาท'}
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* STATS & BOXPLOT */}
      <section className="lesson" id="boxplot">
        <div className="section-kicker">
          <span className="num">03</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Statistics & The Box Plot' : 'สถิติเบื้องต้น และ Box Plot'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'To summarize data, we look at its "Center" (Averages) and its "Spread" (How far apart data points are).' 
            : 'ในการสรุปข้อมูล เราจะดูที่ "จุดศูนย์กลาง" (ค่าเฉลี่ยต่างๆ) และ "การกระจายตัว" (ข้อมูลเกาะกลุ่มกันหรือห่างกันแค่ไหน)'}
        </p>

        <h3 className="sub-title">
          {currentLang === 'en' ? 'The 3 Averages (Central Tendency)' : 'ค่าเฉลี่ย 3 รูปแบบ'}
        </h3>
        <div className="compare-grid">
          <div className="compare-card">
            <h4>Mean</h4>
            <p>{currentLang === 'en' ? 'The normal average (sum divided by count). Very easily ruined by extreme outliers.' : 'ค่าเฉลี่ยเลขคณิต (ผลรวมหารด้วยจำนวน) จุดอ่อนคือ โดนค่าที่โดดเกินไปดึงจนเพี้ยนได้ง่าย'}</p>
          </div>
          <div className="compare-card">
            <h4>Median</h4>
            <p>{currentLang === 'en' ? 'The exact middle value when sorted. Extremely safe from outliers.' : 'ค่ามัธยฐาน (คนกลางที่ยืนอยู่ตรงกลางเป๊ะๆ ตอนเรียงแถว) ปลอดภัยจากตัวเลขที่โดดจัดๆ'}</p>
          </div>
          <div className="compare-card">
            <h4>Mode</h4>
            <p>{currentLang === 'en' ? 'The most common/frequent value. Good for categorical data (e.g. most common eye color).' : 'ฐานนิยม (ค่าที่ซ้ำกันเยอะที่สุด) ใช้ได้ดีกับข้อมูลที่เป็นหมวดหมู่'}</p>
          </div>
        </div>

        <div className="note" style={{ marginTop: '1.5rem', marginBottom: '2rem' }}>
          <strong>{currentLang === 'en' ? 'Skewness (ความเบ้)' : 'Skewness (ความเบ้)'}</strong><br/>
          {currentLang === 'en' ? 'If Mean = Median, it is a perfectly normal (bell) curve.' : 'ถ้า Mean = Median กราฟจะสมมาตรสวยงามเป็นรูประฆังคว่ำ'}<br/>
          {currentLang === 'en' ? 'If Mean > Median, it is Right-skewed (a few huge numbers pulled the mean up).' : 'ถ้า Mean > Median แสดงว่าเบ้ขวา (มีเศรษฐีไม่กี่คนดึงค่าเฉลี่ยรายได้ของทั้งประเทศพุ่งสูงปรี้ด)'}
        </div>

        <h3 className="sub-title">
          {currentLang === 'en' ? 'The Box Plot' : 'แผนภาพกล่อง (Box Plot)'}
        </h3>
        <p>
          {currentLang === 'en' 
            ? 'A Box Plot is the ultimate EDA tool. It shows the spread, the middle, and instantly highlights outliers in one graphic based on the "5-Number Summary".' 
            : 'Box Plot คือสุดยอดเครื่องมือของ EDA มันโชว์ทั้งการกระจายตัว ตรงกลาง และตัวที่โดดจัดๆ ออกมาในรูปเดียว โดยใช้ตัวเลข 5 ค่า:'}
        </p>
        
        <div className="callout" style={{ borderLeftColor: 'var(--orange)' }}>
          <ol style={{ margin: 0, paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><strong>Minimum</strong>: {currentLang === 'en' ? 'The lowest normal data point.' : 'ค่าน้อยที่สุด (ที่ไม่ใช่ Outlier)'}</li>
            <li><strong>Q1 (25th Percentile)</strong>: {currentLang === 'en' ? 'The start of the box.' : 'จุดเริ่มต้นของกล่อง (ควอร์ไทล์ที่ 1)'}</li>
            <li><strong>Q2 (Median)</strong>: {currentLang === 'en' ? 'The line inside the box (50th percentile).' : 'เส้นตรงกลางกล่อง (ควอร์ไทล์ที่ 2 หรือ ค่ามัธยฐาน)'}</li>
            <li><strong>Q3 (75th Percentile)</strong>: {currentLang === 'en' ? 'The end of the box.' : 'จุดจบของกล่อง (ควอร์ไทล์ที่ 3)'}</li>
            <li><strong>Maximum</strong>: {currentLang === 'en' ? 'The highest normal data point.' : 'ค่ามากที่สุด (ที่ไม่ใช่ Outlier)'}</li>
          </ol>
          <hr style={{ borderColor: 'var(--line)', margin: '1rem 0' }} />
          <p style={{ margin: 0 }}>
            <strong>IQR (Interquartile Range)</strong> = <span className="term" data-def={currentLang === 'en' ? 'The width of the box. Contains the middle 50% of your data.' : 'ความกว้างของกล่อง ซึ่งครอบคลุมข้อมูล 50% ตรงกลางทั้งหมด'}>Q3 - Q1</span>
            <br/>
            {currentLang === 'en' ? 'Any data point further than ' : 'ข้อมูลไหนที่กระเด็นออกไปไกลเกิน '} 
            <code style={{ background: 'var(--card)' }}>1.5 * IQR</code> 
            {currentLang === 'en' ? ' from the box is marked as a dot and called an ' : ' จากตัวกล่อง จะถูกกาหัวเป็นจุดและเรียกว่า '} 
            <strong style={{ color: 'var(--fail)' }}>Outlier</strong>!
          </p>
        </div>
        
        <InteractiveBoxPlot />
      </section>

      {/* ML */}
      <section className="lesson" id="ml">
        <div className="section-kicker">
          <span className="num">04</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Machine Learning Branches' : 'สาขาของ Machine Learning'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'When it\'s time to model the data, algorithms fall into a few major families depending on what you want them to do.' 
            : 'เมื่อถึงเวลาเอาข้อมูลไปสร้างโมเดล อัลกอริทึมจะถูกแบ่งเป็นครอบครัวใหญ่ๆ ตามลักษณะโจทย์ที่เราต้องการแก้:'}
        </p>

        <div className="compare-grid">
          <div className="compare-card">
            <h4 style={{ color: 'var(--success)' }}><ScatterChart size={18} /> Supervised Learning</h4>
            <p>
              {currentLang === 'en' ? 'The data has an "Answer Key" (labels). You train the AI by showing it examples with the correct answers.' : 'ข้อมูลมี "เฉลย" (Labels) เราสอน AI โดยการให้มันดูโจทย์พร้อมเฉลยเยอะๆ จนมันเก่ง'}
            </p>
            <ul>
              <li><strong>Classification:</strong> {currentLang === 'en' ? 'Predict a category (Is this email Spam or Not Spam?)' : 'ทายผลเป็นหมวดหมู่ (อีเมลนี้เป็นสแปม หรือ ไม่เป็น)'}</li>
              <li><strong>Regression:</strong> {currentLang === 'en' ? 'Predict a number (What will the price of this house be?)' : 'ทายผลเป็นตัวเลข (บ้านหลังนี้ราคาเท่าไหร่?)'}</li>
            </ul>
          </div>
          <div className="compare-card">
            <h4 style={{ color: '#0284c7' }}><Maximize2 size={18} /> Unsupervised Learning</h4>
            <p>
              {currentLang === 'en' ? 'The data has NO answer key. You throw raw data at the AI and ask it to find hidden structures itself.' : 'ข้อมูลไม่มีเฉลย เราโยนข้อมูลดิบๆ ให้ AI ไปหาความสัมพันธ์ที่ซ่อนอยู่เอาเอง'}
            </p>
            <ul>
              <li><strong>Clustering (e.g. K-Means):</strong> {currentLang === 'en' ? 'Group similar things together automatically.' : 'จัดกลุ่มสิ่งที่หน้าตาคล้ายกันเข้าด้วยกันอัตโนมัติ'}</li>
              <li><strong>Association (e.g. Apriori):</strong> {currentLang === 'en' ? 'Find rules (People who buy diapers also buy beer).' : 'หากฎความสัมพันธ์ (คนที่ซื้อผ้าอ้อม มักจะซื้อเบียร์ด้วย)'}</li>
            </ul>
          </div>
        </div>
      </section>

      {/* REGRESSION */}
      <section className="lesson" id="regression">
        <div className="section-kicker">
          <span className="num">05</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Correlation & Regression' : 'ความสัมพันธ์และสมการถดถอย'}
        </h2>

        <p>
          {currentLang === 'en' 
            ? 'Statisticians have an old saying: "Correlation does not mean causation." Just because Ice Cream sales and Shark Attacks both go up in summer, doesn\'t mean eating ice cream causes shark attacks!' 
            : 'นักสถิติมีคำกล่าวทองคำ: "ความสัมพันธ์ ไม่ได้แปลว่าเป็นเหตุเป็นผลกัน" การที่ยอดขายไอศกรีมพุ่งขึ้นพร้อมกับสถิติคนโดนฉลามกัดในหน้าร้อน ไม่ได้แปลว่ากินไอติมแล้วจะเรียกฉลาม!'}
        </p>

        <h3 className="sub-title">
          {currentLang === 'en' ? 'Correlation (r)' : 'ค่าสหสัมพันธ์ (r)'}
        </h3>
        <p>
          {currentLang === 'en' 
            ? 'The coefficient of correlation (r) measures how strongly two variables move together. It ranges from -1 to 1.' 
            : 'ค่า r วัดว่าตัวแปรสองตัววิ่งตามกันแค่ไหน ค่าของมันจะอยู่ระหว่าง -1 ถึง 1 เท่านั้น'}
        </p>
        <div className="callout">
          <ul style={{ margin: 0 }}>
            <li><strong>r = 1</strong>: {currentLang === 'en' ? 'Perfect Positive (X goes up, Y goes up identically)' : 'ตามกันเป๊ะ 100% (X ขึ้น Y ขึ้นตาม)'}</li>
            <li><strong>r = -1</strong>: {currentLang === 'en' ? 'Perfect Negative (X goes up, Y goes down identically)' : 'สวนทางกันเป๊ะ 100% (X ขึ้น Y ลง)'}</li>
            <li><strong>r = 0</strong>: {currentLang === 'en' ? 'Absolute Chaos (No pattern at all)' : 'ไม่มีความเกี่ยวข้องกันเลย กระจัดกระจาย'}</li>
          </ul>
        </div>

        <InteractiveCorrelation />

        <h3 className="sub-title" style={{ marginTop: '2rem' }}>
          {currentLang === 'en' ? 'Linear Regression' : 'Linear Regression (การถดถอยเชิงเส้น)'}
        </h3>
        <p>
          {currentLang === 'en' 
            ? 'If there is a strong correlation, we can draw a "Line of Best Fit" through the data points to predict the future. This is ' : 'ถ้าข้อมูลมีความสัมพันธ์กันชัดเจน เราจะตี "เส้นตรงที่ลากผ่านจุดได้ดีที่สุด" เพื่อใช้ทำนายอนาคต นั่นก็คือสมการ '}
          <code style={{ background: 'var(--card)' }}>y = mx + b</code> (or <code style={{ background: 'var(--card)' }}>y = w_1x + w_0</code>).
        </p>

        <div className="compare-grid">
          <div className="compare-card">
            <h4>
              <span className="term" data-def={currentLang === 'en' ? 'Coefficient of determination. Scores from 0 to 1.' : 'คะแนนสอบของโมเดล เต็ม 1 ได้เกิน 0.8 ถือว่าดีมาก'}>R-Square</span>
            </h4>
            <p>
              {currentLang === 'en' ? 'Tells you how well your line fits the data. Closer to 1.0 means your model is highly accurate.' : 'บอกว่าโมเดลฟิตกับข้อมูลเราแค่ไหน ยิ่งเข้าใกล้ 1 แปลว่าทายแม่น (ควรจะ > 0.6)'}
            </p>
          </div>
          <div className="compare-card">
            <h4>
              <span className="term" data-def={currentLang === 'en' ? 'Adjusted R-Square penalizes you for adding useless variables.' : 'ลงโทษคนขี้โกงที่พยายามยัดตัวแปรมั่วๆ เข้ามาในสมการ'}>Adjusted R-Square</span>
            </h4>
            <p>
              {currentLang === 'en' ? 'If you just add 100 random useless variables to cheat the R-Square, this score will drop and expose you.' : 'ถ้าเรายิ่งยัดตัวแปรมั่วๆ เข้ามาหวังปั่นคะแนน R-Square ค่านี้จะลดลงมาประจานเรา'}
            </p>
          </div>
          <div className="compare-card">
            <h4>
              <span className="term" data-def={currentLang === 'en' ? 'Probability value. Lower is better (< 0.05).' : 'ค่าความน่าจะเป็น ยิ่งต่ำกว่า 0.05 ยิ่งแปลว่าตัวแปรนี้สำคัญจริงๆ'}>P-value</span>
            </h4>
            <p>
              {currentLang === 'en' ? 'Tells you if a specific variable is actually significant. If P-value > 0.05, that variable is probably useless and you should throw it out.' : 'ใช้เช็ครายตัวแปรว่าตัวนี้มีสาระมั้ย ถ้า P-value > 0.05 ให้โยนตัวแปรนั้นทิ้งไปเลย ไม่ได้ช่วยอะไร'}
            </p>
          </div>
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
