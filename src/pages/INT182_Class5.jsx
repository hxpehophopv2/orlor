import React, { useEffect, useState, useRef } from 'react';
import { useI18n } from '../context/I18nContext';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import { Network, Search, Crosshair, RefreshCw, BarChart2, Hash, Maximize2 } from 'lucide-react';
import InteractiveKMeans from '../components/InteractiveKMeans';
import Quiz from '../components/Quiz_INT182_Class5';

export default function INT182_Class5() {
  const { currentLang } = useI18n();
  const mainRef = useRef(null);
  const [quizContainer, setQuizContainer] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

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
  }, []);

  return (
    <main ref={mainRef} className="int182-theme">
      {quizContainer && createPortal(<Quiz />, quizContainer)}

      {/* HERO */}
      <div className="hero">
        <span className="eyebrow-badge">
          {currentLang === 'en' ? 'INT182 · Data Science' : 'INT182 · วิทยาการข้อมูล'}
        </span>
        <h1>{currentLang === 'en' ? 'K-Means Clustering Basics' : 'พื้นฐาน K-Means Clustering'}</h1>
        <p className="lede">
          {currentLang === 'en' 
            ? "How do we group similar things together when we don't know the categories beforehand? Let's explore Unsupervised Learning."
            : "เราจะจัดกลุ่มข้อมูลที่คล้ายกันได้อย่างไร ในเมื่อเราไม่รู้ว่ามีกลุ่มอะไรบ้าง? มาทำความรู้จักกับ Unsupervised Learning กัน!"}
        </p>
      </div>

      <div className="toc-container">
        <div className="toc">
          <b>{currentLang === 'en' ? 'On this page' : 'สารบัญ'}</b>
          <ul>
            <li><a href="#intro">{currentLang === 'en' ? '1. What is K-Means?' : '1. K-Means คืออะไร?'}</a></li>
            <li><a href="#howitworks">{currentLang === 'en' ? '2. How K-Means Works' : '2. การทำงานของ K-Means'}</a></li>
            <li><a href="#interactive">{currentLang === 'en' ? '3. Interactive K-Means' : '3. Interactive K-Means'}</a></li>
            <li><a href="#elbow">{currentLang === 'en' ? '4. Elbow Method & WCSS' : '4. Elbow Method และ WCSS'}</a></li>
            <li><a href="#kprototypes">{currentLang === 'en' ? '5. K-Prototypes & Scaling' : '5. K-Prototypes และการสเกลข้อมูล'}</a></li>
            <li><a href="#quiz">{currentLang === 'en' ? '6. Self-Test Quiz' : '6. ทดสอบความเข้าใจ'}</a></li>
          </ul>
        </div>
      </div>

      {/* INTRO */}
      <section className="lesson" id="intro">
        <div className="section-kicker">
          <span className="num">01</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'What is K-Means Clustering?' : 'K-Means Clustering คืออะไร?'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'K-Means is one of the most popular ' : 'K-Means เป็นหนึ่งในอัลกอริทึมยอดนิยมของ '}
          <span className="term" data-def={currentLang === 'en' ? 'Learning without labels (No right answers given)' : 'การเรียนรู้โดยไม่มีคำตอบเฉลย (ไม่มี Label)'}>Unsupervised Machine Learning</span>
          {currentLang === 'en' 
            ? ' algorithms. Its job is simple: group similar data points together into clusters.' : ' หน้าที่ของมันคือ การจับกลุ่มข้อมูลที่มีลักษณะคล้ายกันให้อยู่ด้วยกัน (Clusters)'}
        </p>

        <div className="compare-grid" style={{ marginTop: '24px' }}>
          <div className="compare-card">
            <h4 style={{ color: 'var(--orange-dark)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Hash size={18} /> The "K" in K-Means
            </h4>
            <p>
              {currentLang === 'en' 
                ? 'The "K" is the number of clusters you want to find. You MUST choose K in advance. The algorithm cannot magically guess how many groups exist.' 
                : '"K" คือจำนวนกลุ่มที่คุณต้องการแบ่ง คุณต้องเป็นคนกำหนดค่า K ล่วงหน้า อัลกอริทึมเดาเองไม่ได้ว่าควรมีกี่กลุ่ม'}
            </p>
          </div>
          <div className="compare-card">
            <h4 style={{ color: 'var(--orange-dark)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <RefreshCw size={18} /> Non-Deterministic
            </h4>
            <p>
              {currentLang === 'en' 
                ? 'Because it starts by placing centers randomly, running K-Means twice on the exact same data might give you different results!' 
                : 'เนื่องจากมันเริ่มด้วยการสุ่มจุดศูนย์กลาง การรัน K-Means 2 ครั้งในข้อมูลชุดเดียวกัน อาจได้ผลลัพธ์การจับกลุ่มที่ไม่เหมือนกันเลย!'}
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="lesson" id="howitworks">
        <div className="section-kicker">
          <span className="num">02</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'How K-Means Works' : 'ขั้นตอนการทำงานของ K-Means'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'The algorithm partitions observations by minimizing the ' : 'อัลกอริทึมจะจัดกลุ่มโดยพยายามทำให้ค่า '}
          <span className="term" data-def={currentLang === 'en' ? 'Within-Cluster Sum of Squares (Error distance)' : 'ผลรวมระยะห่างกำลังสองภายในกลุ่ม'}>WCSS</span>
          {currentLang === 'en' 
            ? '. It uses the Hartigan and Wong (1979) method. Here are the 5 simple steps:' : ' น้อยที่สุด (Hartigan and Wong) โดยมี 5 ขั้นตอนง่ายๆ ดังนี้:'}
        </p>

        <div className="callout" style={{ borderLeftColor: 'var(--orange)' }}>
          <ol style={{ margin: 0, paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li>{currentLang === 'en' ? 'Select K random points as initial centroids.' : 'สุ่มเลือกจุดศูนย์กลาง (Centroids) จำนวน K จุด'}</li>
            <li>{currentLang === 'en' ? 'Assign each data point to its closest centroid (using Euclidean distance).' : 'ให้ข้อมูลแต่ละตัว (Data point) ไปอยู่กับกลุ่มของ Centroid ที่ใกล้ที่สุด'}</li>
            <li>{currentLang === 'en' ? 'Recalculate the centroids as the average (mean) of all points in the cluster.' : 'คำนวณหาจุดศูนย์กลางใหม่ โดยหาค่าเฉลี่ย (Mean) ของทุกข้อมูลในกลุ่มนั้น'}</li>
            <li>{currentLang === 'en' ? 'Reassign points based on the new centroids.' : 'จัดกลุ่มข้อมูลใหม่ตาม Centroid ที่เพิ่งขยับไป'}</li>
            <li>{currentLang === 'en' ? 'Repeat steps 3 and 4 until the centroids stop moving.' : 'ทำซ้ำขั้นตอนที่ 3 และ 4 ไปเรื่อยๆ จนกว่า Centroid จะไม่ขยับแล้ว'}</li>
          </ol>
        </div>
      </section>

      {/* INTERACTIVE */}
      <section className="lesson" id="interactive">
        <div className="section-kicker">
          <span className="num">03</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Interactive K-Means' : 'ทดลองเล่น K-Means'}
        </h2>
        
        <p style={{ marginBottom: '1.5rem' }}>
          {currentLang === 'en' 
            ? 'Try it yourself! Click on the black canvas below to place 3 initial centroids (squares). Then use the buttons to step through the algorithm and watch the WCSS drop.' 
            : 'มาลองทำจริงกันเลย! คลิกบนพื้นที่สีดำด้านล่างเพื่อวางจุดศูนย์กลาง (สี่เหลี่ยม) 3 จุด จากนั้นกดปุ่มเพื่อจำลองการทำงาน แล้วสังเกตค่า WCSS (ความผิดพลาด) ที่ลดลง'}
        </p>

        <InteractiveKMeans />
      </section>

      {/* WCSS AND ELBOW METHOD */}
      <section className="lesson" id="elbow">
        <div className="section-kicker">
          <span className="num">04</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'WCSS & The Elbow Method' : 'WCSS และ Elbow Method'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'How do we know if we picked the right "K"? We use ' : 'เราจะรู้ได้อย่างไรว่าเลือก "K" ได้เหมาะสมแล้ว? เราใช้ตัวชี้วัดที่เรียกว่า '}
          <strong>WCSS (Within-Cluster Sum of Squares)</strong>
          {currentLang === 'en' 
            ? '. It measures how tightly packed the clusters are. The smaller the WCSS, the closer the points are to their centroid.' 
            : ' มันคือการวัดความแน่นของกลุ่ม ยิ่งค่าน้อย แปลว่าข้อมูลในกลุ่มอยู่เกาะกันแน่นมาก'}
        </p>

        <div className="compare-grid" style={{ marginTop: '24px' }}>
          <div className="compare-card">
            <h4 style={{ color: 'var(--success)' }}>The Problem with WCSS</h4>
            <p>
              {currentLang === 'en' 
                ? 'If you just want the smallest WCSS, you could set K = Number of data points. Every point becomes its own cluster, and WCSS becomes 0. But that defeats the purpose of clustering!' 
                : 'ถ้าเราอยากได้ WCSS ต่ำสุดๆ เราก็แค่ตั้ง K ให้เท่ากับจำนวนข้อมูลที่มีเลยสิ! ทุกคนมีกลุ่มของตัวเอง WCSS จะเป็น 0 ทันที แต่นั่นก็ไม่ใช่การจัดกลุ่มแล้ว!'}
            </p>
          </div>
          <div className="compare-card">
            <h4 style={{ color: 'var(--pink)' }}>The Solution: Elbow Method</h4>
            <p>
              {currentLang === 'en' 
                ? 'We plot WCSS for K=1, 2, 3, 4, etc. The curve will drop sharply at first, then level off. The point where it stops dropping rapidly (the "elbow") is the optimal K.' 
                : 'เราจะพล็อตค่า WCSS สำหรับ K=1, 2, 3... กราฟจะดิ่งลงอย่างรวดเร็วในตอนแรก แล้วค่อยๆ แบนราบลง จุดที่กราฟเริ่มหักศอก (Elbow) นั่นแหละคือค่า K ที่ดีที่สุด'}
            </p>
          </div>
        </div>
      </section>

      {/* K-PROTOTYPES */}
      <section className="lesson" id="kprototypes">
        <div className="section-kicker">
          <span className="num">05</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Categorical Data & Data Scaling' : 'ข้อมูลหมวดหมู่และการสเกลข้อมูล'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'Standard K-Means only works with numbers (Euclidean distance). If you have text categories (like "Red", "Blue", or "New York"), you cannot calculate a mathematical "mean".' 
            : 'K-Means ปกติใช้ได้เฉพาะกับตัวเลข (หาระยะห่าง Euclidean) ถ้าข้อมูลเป็นตัวหนังสือ (เช่น "สีแดง" หรือ "นิวยอร์ก") เราเอาตัวหนังสือมาหาค่าเฉลี่ยทางคณิตศาสตร์ไม่ได้'}
        </p>

        <div className="callout tip">
          <strong>{currentLang === 'en' ? 'The K-Family Solutions:' : 'ตระกูล K สำหรับแก้ปัญหา:'}</strong>
          <ul style={{ marginTop: '10px' }}>
            <li><strong>K-Modes:</strong> {currentLang === 'en' ? 'For ONLY categorical data. Uses the "mode" (most frequent) and counts category mismatches.' : 'สำหรับข้อมูลตัวหนังสือล้วนๆ ใช้โหมด (ค่าที่เจอบ่อยสุด) และนับจำนวนคำที่ไม่ตรงกันแทน'}</li>
            <li><strong>K-Prototypes:</strong> {currentLang === 'en' ? 'For MIXED data. Combines K-Means (for numbers) and K-Modes (for text) together!' : 'สำหรับข้อมูลผสม! รวมพลัง K-Means (จัดการตัวเลข) และ K-Modes (จัดการตัวหนังสือ) เข้าด้วยกัน'}</li>
          </ul>
        </div>

        <h3 style={{ marginTop: '2rem', color: 'var(--orange-dark)' }}>
          {currentLang === 'en' ? 'Warning: Why we MUST Normalize!' : 'คำเตือน: ทำไมเราต้อง Normalize (สเกลข้อมูล)?'}
        </h3>
        
        <p>
          {currentLang === 'en' 
            ? 'Imagine calculating distance between two people using Age (20-40) and Income ($30,000-$90,000).' 
            : 'ลองนึกภาพการหาระยะห่างระหว่างคน 2 คนโดยใช้อายุ (20-40) และรายได้ (30,000-90,000 บาท)'}
        </p>
        
        <code style={{ display: 'block', padding: '10px', background: 'var(--aubergine-950)', borderRadius: '6px', color: '#fff', fontSize: '0.9rem', marginBottom: '1rem' }}>
          Distance = (40 - 20)² + (90000 - 30000)²<br/>
          Distance = 400 + 3,600,000,000
        </code>

        <p>
          {currentLang === 'en' 
            ? 'The Income difference is so massive that the algorithm completely ignores Age! To fix this, we must ' : 'ความต่างของรายได้มันมหาศาลมากจนอัลกอริทึมจะเมินอายุไปเลย! วิธีแก้คือเราต้องทำ '}
          <span className="term" data-def={currentLang === 'en' ? 'Scaling to a 0-1 range' : 'การปรับสเกลให้เป็นช่วง 0 ถึง 1 (หรือ Z-score)'}>Normalization</span>
          {currentLang === 'en' 
            ? ' so all features play fairly on the same scale.' : ' เพื่อให้ทุกคุณลักษณะมีสิทธิ์มีเสียงเท่ากันในการคำนวณ'}
        </p>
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
