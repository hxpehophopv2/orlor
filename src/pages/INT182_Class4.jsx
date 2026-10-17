import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { ShoppingCart, Percent, Zap, Info } from 'lucide-react';
import { createPortal } from 'react-dom';
import Quiz from '../components/Quiz_INT182_Class4';
import InteractiveAssociationRules from '../components/InteractiveAssociationRules';

export default function INT182_Class4() {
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
          {currentLang === 'en' ? 'INT182 · Class 4' : 'INT182 · คลาส 4'}
        </span>
        <h1>{currentLang === 'en' ? 'Association Rules (MBA)' : 'กฎความสัมพันธ์ (Association Rules)'}</h1>
        <p className="lede">
          {currentLang === 'en' 
            ? 'Discover hidden patterns in how items are grouped together. The engine behind "Customers who bought this also bought..."!' 
            : 'ค้นหารูปแบบที่ซ่อนอยู่ในข้อมูล! เรียนรู้อัลกอริทึมที่เป็นเบื้องหลังของระบบแนะนำสินค้า "ลูกค้าที่ซื้อสินค้านี้ มักจะซื้อ... ด้วย"'}
        </p>
        <div className="hero-chips">
          <a className="hero-chip" href="#mba">{currentLang === 'en' ? 'What is MBA?' : 'MBA คืออะไร?'}</a>
          <a className="hero-chip" href="#apriori">{currentLang === 'en' ? 'Apriori Property' : 'Apriori Algorithm'}</a>
          <a className="hero-chip" href="#metrics">{currentLang === 'en' ? 'Support & Confidence' : 'Support & Confidence'}</a>
          <a className="hero-chip" href="#lift">{currentLang === 'en' ? 'Lift' : 'Lift (ความแรงของกฎ)'}</a>
        </div>
      </div>

      {/* MBA & TRANSACTIONAL DATA */}
      <section className="lesson" id="mba">
        <div className="section-kicker">
          <span className="num">01</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Market Basket Analysis (MBA)' : 'Market Basket Analysis คืออะไร?'}
        </h2>
        <p>
          {currentLang === 'en'
            ? 'Market Basket Analysis (MBA) is a data mining technique used to find relationships between items that are frequently purchased together. We express these relationships as "Association Rules".'
            : 'Market Basket Analysis (MBA) คือเทคนิคการขุดเจาะข้อมูลเพื่อหาความสัมพันธ์ระหว่างสิ่งของที่มักจะถูกซื้อไปพร้อมๆ กัน เราจะเรียกความสัมพันธ์เหล่านี้ว่า "กฎความสัมพันธ์ (Association Rules)"'}
        </p>

        <h3 className="sub-title">
          {currentLang === 'en' ? 'Transactional Data' : 'ข้อมูลธุรกรรม (Transactional Data)'}
        </h3>
        <p>
          {currentLang === 'en'
            ? 'To do this, we need Transactional Data. This is simply a record of individual events (like a receipt from a supermarket). Each row is one receipt, and it lists all the items bought in that single trip.'
            : 'เราต้องใช้ข้อมูลธุรกรรม (Transactional Data) ซึ่งก็เหมือน "ใบเสร็จรับเงิน" ในซูเปอร์มาร์เก็ต ข้อมูลแต่ละแถวคือใบเสร็จ 1 ใบที่บอกว่าลูกค้ารายนี้ซื้ออะไรไปบ้างในครั้งเดียว'}
        </p>

        <div className="matrix-wrap" style={{ marginTop: '20px' }}>
          <div className="matrix">
            <div className="m-header">Transaction ID</div>
            <div className="m-header" style={{ gridColumn: 'span 2' }}>Items Purchased</div>
            
            <div className="m-cell" style={{ fontWeight: 'bold' }}>T1</div>
            <div className="m-cell" style={{ gridColumn: 'span 2' }}>Milk, Bread, Butter</div>

            <div className="m-cell" style={{ fontWeight: 'bold' }}>T2</div>
            <div className="m-cell" style={{ gridColumn: 'span 2' }}>Milk, Diapers</div>

            <div className="m-cell" style={{ fontWeight: 'bold' }}>T3</div>
            <div className="m-cell" style={{ gridColumn: 'span 2' }}>Bread, Butter, Diapers</div>
          </div>
        </div>
      </section>

      {/* APRIORI PROPERTY */}
      <section className="lesson" id="apriori">
        <div className="section-kicker">
          <span className="num">02</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'The Apriori Algorithm' : 'อัลกอริทึม Apriori'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'If a supermarket has 10,000 items, checking every possible combination would take computers millions of years! The Apriori algorithm uses a clever shortcut called the ' 
            : 'ถ้าซูเปอร์มาร์เก็ตมีสินค้า 10,000 ชนิด การให้คอมพิวเตอร์เช็คทุกคู่ที่เป็นไปได้อาจจะใช้เวลาเป็นล้านปี! อัลกอริทึม Apriori จึงใช้ทางลัดที่เรียกว่า '}
          <span className="term" data-def={currentLang === 'en' ? 'The rule that saves computers from exploding.' : 'กฎที่ช่วยให้คอมพิวเตอร์ไม่ต้องทำงานหนักเกินไป'}>Apriori Property</span>.
        </p>

        <div className="compare-grid" style={{ marginBottom: '2rem' }}>
          <div className="compare-card">
            <h4 style={{ color: 'var(--success)' }}>1. The Sub-set Rule</h4>
            <p style={{ marginBottom: '1rem' }}>
              {currentLang === 'en' ? 'If an itemset is frequent, then all of its subsets MUST also be frequent.' : 'ถ้ากลุ่มสินค้านึงขายดี (Frequent) แปลว่า สินค้าย่อยๆ ในนั้นก็ต้องขายดีด้วย'}
            </p>
            <div className="note" style={{ padding: '0.75rem', marginTop: 'auto' }}>
              <strong>{currentLang === 'en' ? 'Example:' : 'ตัวอย่าง:'}</strong><br/>
              {currentLang === 'en' ? 'If a lot of people buy {Bread, Butter, Milk} together, it logically means a lot of people must also be buying just {Bread, Butter} together!' : 'ถ้าคนซื้อ {ขนมปัง, เนย, นม} พร้อมกันเยอะมาก แปลว่าคนที่ซื้อแค่ {ขนมปัง, เนย} ก็ต้องเยอะด้วยแน่นอน!'}
            </div>
          </div>
          <div className="compare-card">
            <h4 style={{ color: 'var(--fail)' }}>2. The Pruning Rule</h4>
            <p style={{ marginBottom: '1rem' }}>
              {currentLang === 'en' ? 'If an itemset is NOT frequent, then all of its supersets MUST also be NOT frequent.' : 'ถ้ากลุ่มสินค้านึงขายไม่ดี (Infrequent) แปลว่ากลุ่มที่ใหญ่กว่านั้นที่รวมมันอยู่ ก็ต้องขายไม่ดีด้วย'}
            </p>
            <div className="note" style={{ padding: '0.75rem', marginTop: 'auto' }}>
              <strong>{currentLang === 'en' ? 'Example:' : 'ตัวอย่าง:'}</strong><br/>
              {currentLang === 'en' ? 'If nobody buys {Beer, Chips}, the algorithm can immediately skip checking {Beer, Chips, Diapers}. It just saved a bunch of time!' : 'ถ้าไม่มีใครซื้อ {เบียร์, มันฝรั่งทอด} เลย คอมพิวเตอร์ก็ไม่ต้องไปเสียเวลาเช็ค {เบียร์, มันฝรั่งทอด, ผ้าอ้อม} ข้ามไปได้เลย!'}
            </div>
          </div>
        </div>
      </section>

      {/* SUPPORT & CONFIDENCE */}
      <section className="lesson" id="metrics">
        <div className="section-kicker">
          <span className="num">03</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Support & Confidence' : 'Support และ Confidence'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'Once we find itemsets that are frequently bought together, we turn them into "If A, then B" rules (A ➔ B). We evaluate how good a rule is using two main metrics:' 
            : 'เมื่อเราเจอของที่มักจะถูกซื้อคู่กันแล้ว เราจะสร้างกฎ "ถ้าซื้อ A แล้วจะซื้อ B" (A ➔ B) และใช้วัดความน่าเชื่อถือของกฎด้วยตัวเลข 2 ตัวนี้:'}
        </p>

        <div className="callout">
          <h4 style={{ color: 'var(--orange)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingCart size={18} /> Support (ความนิยมโดยรวม)
          </h4>
          <p>
            {currentLang === 'en' 
              ? 'How popular is this exact combination of items across ALL receipts?' 
              : 'สินค้านี้ถูกซื้อคู่กันบ่อยแค่ไหนเมื่อเทียบกับจำนวนใบเสร็จทั้งหมดที่มี?'}
          </p>
          <code style={{ display: 'block', padding: '10px', background: 'var(--aubergine-950)', borderRadius: '6px', color: '#fff', fontSize: '0.9rem' }}>
            Support(A ➔ B) = Frequency(A and B) ÷ Total Transactions
          </code>
        </div>

        <div className="callout">
          <h4 style={{ color: 'var(--pink)', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Percent size={18} /> Confidence (ความมั่นใจในกฎ)
          </h4>
          <p>
            {currentLang === 'en' 
              ? 'If we ALREADY KNOW the customer has Item A in their basket, what is the probability they will also grab Item B?' 
              : 'ถ้าเรารู้ว่าลูกค้าหยิบสินค้า A ลงตะกร้าไปแล้ว โอกาสที่เขาจะหยิบสินค้า B ตามมาด้วยมีกี่เปอร์เซ็นต์?'}
          </p>
          <code style={{ display: 'block', padding: '10px', background: 'var(--aubergine-950)', borderRadius: '6px', color: '#fff', fontSize: '0.9rem' }}>
            Confidence(A ➔ B) = Frequency(A and B) ÷ Frequency(A)
          </code>
        </div>
      </section>

      {/* LIFT & INTERACTIVE */}
      <section className="lesson" id="lift">
        <div className="section-kicker">
          <span className="num">04</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Lift (Is it just a coincidence?)' : 'Lift (มันแค่บังเอิญหรือเปล่า?)'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'Confidence alone can be misleading! What if EVERYONE buys Milk regardless of what else they buy? A rule like "Eggs ➔ Milk" might have 100% confidence, but it doesn\'t mean Eggs caused them to buy Milk. They were going to buy Milk anyway! That\'s where Lift comes in.' 
            : 'ค่า Confidence อย่างเดียวอาจหลอกเราได้! สมมติว่า "ทุกคนซื้อนมอยู่แล้ว" กฎ "ถ้าซื้อไข่ ➔ จะซื้อนม" อาจมีค่า Confidence สูงถึง 100% แต่มันไม่ได้แปลว่าไข่ทำให้เขาอยากซื้อนม เขาตั้งใจจะซื้อนมอยู่แล้วต่างหาก! นี่คือเหตุผลที่เราต้องมีค่า Lift'}
        </p>

        <div className="callout" style={{ borderLeftColor: '#3b82f6', background: 'rgba(59,130,246,0.05)' }}>
          <h4 style={{ color: '#3b82f6', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Zap size={18} /> Lift (ความแรงของการดึงดูด)
          </h4>
          <p>
            {currentLang === 'en' 
              ? 'Lift compares the Confidence of the rule against the base popularity of Item B. Does buying A actually INCREASE the chance of buying B?' 
              : 'Lift คือการเอาค่า Confidence ไปเทียบกับความนิยมพื้นฐานของสินค้า B เพื่อดูว่า การซื้อ A ทำให้เขาอยากซื้อ B เพิ่มขึ้นกว่าปกติหรือไม่?'}
          </p>
          <code style={{ display: 'block', padding: '10px', background: 'var(--aubergine-950)', borderRadius: '6px', color: '#fff', fontSize: '0.9rem' }}>
            Lift(A ➔ B) = Confidence(A ➔ B) ÷ Support(B)
          </code>
          <ul style={{ marginTop: '12px', fontSize: '0.9rem' }}>
            <li><strong>Lift &gt; 1:</strong> {currentLang === 'en' ? 'Strong positive rule! A makes B more likely.' : 'กฎใช้ได้จริง! ซื้อ A ทำให้ซื้อ B ง่ายขึ้น'}</li>
            <li><strong>Lift = 1:</strong> {currentLang === 'en' ? 'Independent. They just buy them randomly.' : 'ไม่เกี่ยวข้องกันเลย เป็นแค่เรื่องบังเอิญ'}</li>
            <li><strong>Lift &lt; 1:</strong> {currentLang === 'en' ? 'Negative. Buying A makes them LESS likely to buy B!' : 'ดึงดูกติดลบ! ซื้อ A ทำให้ไม่อยากซื้อ B (เช่น ซื้อเป๊ปซี่แล้วจะไม่ซื้อโค้ก)'}</li>
          </ul>
        </div>

        <InteractiveAssociationRules />

      </section>

      {/* 3-ITEMSETS */}
      <section className="lesson" id="3itemsets">
        <div className="section-kicker">
          <span className="num">05</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'What about 3-Itemsets?' : 'กฎสำหรับของ 3 อย่าง (3-Itemsets)'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'We can easily stop at 2-item rules (A ➔ B). But if we want complex bundles, we look at 3-itemsets. For example, if {Milk, Bread, Butter} is a frequent itemset, we can generate multiple rules. NOTE: Every item in the set MUST be used in the rule (either on the left or the right)!' 
            : 'เราสามารถหยุดแค่วิเคราะห์ของ 2 สิ่งได้ (A ➔ B) แต่ถ้าเราอยากได้โปรโมชั่นแบบแพ็ค เราจะวิเคราะห์เซ็ตที่มีของ 3 อย่าง เช่น {Milk, Bread, Butter} กฎเหล็กคือ: ของทุกชิ้นในเซ็ตต้องอยู่ในกฎ จะตกหล่นไม่ได้!'}
        </p>

        <div className="matrix-wrap" style={{ marginTop: '20px' }}>
          <div className="matrix">
            <div className="m-header" style={{ gridColumn: 'span 2' }}>{currentLang === 'en' ? 'Rules with 1 item on Right' : 'กฎที่มีของ 1 อย่างฝั่งขวา'}</div>
            <div className="m-header" style={{ gridColumn: 'span 1' }}>Confidence</div>
            
            <div className="m-cell" style={{ fontWeight: 'bold', gridColumn: 'span 2' }}><span className="term" data-def={currentLang === 'en' ? 'If they buy Milk and Bread, they also buy Butter.' : 'ถ้าซื้อนมและขนมปัง จะซื้อเนยด้วย'}>{`{Milk, Bread}`} ➔ {`{Butter}`}</span></div>
            <div className="m-cell" style={{ gridColumn: 'span 1' }}>Supp(Milk,Bread,Butter) / Supp(Milk,Bread)</div>

            <div className="m-cell" style={{ fontWeight: 'bold', gridColumn: 'span 2' }}>{`{Milk, Butter}`} ➔ {`{Bread}`}</div>
            <div className="m-cell" style={{ gridColumn: 'span 1' }}>Supp(Milk,Bread,Butter) / Supp(Milk,Butter)</div>

            <div className="m-cell" style={{ fontWeight: 'bold', gridColumn: 'span 2' }}>{`{Bread, Butter}`} ➔ {`{Milk}`}</div>
            <div className="m-cell" style={{ gridColumn: 'span 1' }}>Supp(Milk,Bread,Butter) / Supp(Bread,Butter)</div>
            
            <div className="m-header" style={{ gridColumn: 'span 2', marginTop: '16px' }}>{currentLang === 'en' ? 'Rules with 2 items on Right' : 'กฎที่มีของ 2 อย่างฝั่งขวา'}</div>
            <div className="m-header" style={{ gridColumn: 'span 1', marginTop: '16px' }}>Confidence</div>

            <div className="m-cell" style={{ fontWeight: 'bold', gridColumn: 'span 2' }}>{`{Milk}`} ➔ {`{Bread, Butter}`}</div>
            <div className="m-cell" style={{ gridColumn: 'span 1' }}>Supp(Milk,Bread,Butter) / Supp(Milk)</div>

            <div className="m-cell" style={{ fontWeight: 'bold', gridColumn: 'span 2' }}>{`{Bread}`} ➔ {`{Milk, Butter}`}</div>
            <div className="m-cell" style={{ gridColumn: 'span 1' }}>Supp(Milk,Bread,Butter) / Supp(Bread)</div>

            <div className="m-cell" style={{ fontWeight: 'bold', gridColumn: 'span 2' }}>{`{Butter}`} ➔ {`{Milk, Bread}`}</div>
            <div className="m-cell" style={{ gridColumn: 'span 1' }}>Supp(Milk,Bread,Butter) / Supp(Butter)</div>
          </div>
        </div>

        <div className="callout warn" style={{ marginTop: '20px' }}>
          <strong>{currentLang === 'en' ? 'Warning!' : 'ข้อควรระวัง!'}</strong><br/>
          {currentLang === 'en' 
            ? 'For the 3-itemset {Milk, Bread, Butter}, you CANNOT make the rule {Milk} ➔ {Bread}. Why? Because Butter is missing! That rule belongs to the 2-itemset {Milk, Bread}.' 
            : 'จากเซ็ต {Milk, Bread, Butter} คุณห้ามสร้างกฎ {Milk} ➔ {Bread} เด็ดขาด! เพราะเนยหายไปไหน? กฎนั้นต้องถูกวิเคราะห์ในกลุ่มของเซ็ต 2-itemset (กลุ่มที่มีแค่ Milk กับ Bread) ไม่ใช่วิเคราะห์รวมกันที่นี่'}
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
