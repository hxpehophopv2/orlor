import React, { useEffect, useRef, useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { Target, Split, Shuffle, GitCommit } from 'lucide-react';
import { createPortal } from 'react-dom';
import Quiz from '../components/Quiz_INT182_Class3';
import InteractiveEntropy from '../components/InteractiveEntropy';
import InteractiveDecisionTree from '../components/InteractiveDecisionTree';

export default function INT182_Class3() {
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
          {currentLang === 'en' ? 'INT182 · Class 3' : 'INT182 · คลาส 3'}
        </span>
        <h1>{currentLang === 'en' ? 'Decision Trees & Classifiers' : 'Decision Trees & Classifiers'}</h1>
        <p className="lede">
          {currentLang === 'en' 
            ? 'Learn how AI makes decisions and categorizes things in simple, jargon-free terms!' 
            : 'เรียนรู้ว่า AI ตัดสินใจและแยกแยะสิ่งต่างๆ อย่างไรแบบง่ายๆ ไร้ศัพท์เทคนิค!'}
        </p>
        <div className="hero-chips">
          <a className="hero-chip" href="#classifiers">{currentLang === 'en' ? 'Classifiers' : 'Classifier คืออะไร?'}</a>
          <a className="hero-chip" href="#dt">{currentLang === 'en' ? 'Classify vs Regress' : 'การแยกประเภท vs การทำนาย'}</a>
          <a className="hero-chip" href="#entropy">{currentLang === 'en' ? 'Entropy & IG' : 'ความมั่ว (Entropy)'}</a>
          <a className="hero-chip" href="#id3">{currentLang === 'en' ? 'ID3 Algorithm' : 'การทำงานของ ID3'}</a>
        </div>
      </div>

      {/* CLASSIFIERS */}
      <section className="lesson" id="classifiers">
        <div className="section-kicker">
          <span className="num">01</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'What is a Classifier?' : 'Classifier คืออะไร?'}
        </h2>
        <p>
          {currentLang === 'en'
            ? 'A classifier is a machine learning algorithm used to sort data into categories, like identifying Cats vs Dogs, or Spam vs Not Spam.'
            : 'Classifier (ตัวแยกแยะ) คืออัลกอริทึมที่ทำหน้าที่แยกข้อมูลออกเป็นหมวดหมู่ต่างๆ เช่น แมว vs หมา หรือ สแปม vs ไม่ใช่สแปม'}
        </p>
        
        <h3 className="sub-title">
          {currentLang === 'en' ? 'Common Classifier Algorithms' : 'อัลกอริทึม Classifier ที่พบบ่อย'}
        </h3>
        
        <div className="compare-grid">
          <div className="compare-card">
            <h4>K-Nearest Neighbors (KNN)</h4>
            <p>
              {currentLang === 'en' 
                ? 'Guesses what you are based on your closest neighbors.' 
                : 'เดาว่าเราเป็นใคร โดยดูจากเพื่อนบ้านที่อยู่ใกล้ที่สุด'}
            </p>
          </div>
          <div className="compare-card">
            <h4>Naive Bayes (NB)</h4>
            <p>
              {currentLang === 'en' 
                ? 'Uses probability to guess (assuming features are independent to keep it simple).' 
                : 'ใช้ความน่าจะเป็นมาช่วยเดา (สมมติว่าทุกอย่างไม่เกี่ยวข้องกันเพื่อให้คิดง่ายขึ้น)'}
            </p>
          </div>
          <div className="compare-card">
            <h4>Logistic Regression (LR)</h4>
            <p>
              {currentLang === 'en' 
                ? 'Uses a math function (Sigmoid) to calculate the probability of Yes or No.' 
                : 'ใช้สมการคณิตศาสตร์ (Sigmoid) เพื่อแบ่งว่าใช่หรือไม่ใช่'}
            </p>
          </div>
          <div className="compare-card">
            <h4>Support Vector Machine (SVM)</h4>
            <p>
              {currentLang === 'en' 
                ? 'Draws a line to separate data points with the maximum possible margin.' 
                : 'ลากเส้นแบ่งข้อมูลออกจากกันให้ห่างที่สุดเท่าที่จะทำได้'}
            </p>
          </div>
          <div className="compare-card" style={{ gridColumn: '1 / -1' }}>
            <h4 style={{ color: 'var(--orange)' }}>Decision Trees (DT)</h4>
            <p>
              {currentLang === 'en' 
                ? 'Asks a series of Yes/No questions until it reaches a conclusion (like the 20 Questions game!).' 
                : 'ตั้งคำถาม ใช่/ไม่ใช่ ไปเรื่อยๆ จนกว่าจะได้คำตอบ (เหมือนเล่นเกม 20 คำถาม!)'}
            </p>
          </div>
        </div>
      </section>

      {/* DT */}
      <section className="lesson" id="dt">
        <div className="section-kicker">
          <span className="num">02</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'What can a Decision Tree do?' : 'Decision Tree (ต้นไม้ตัดสินใจ) ทำอะไรได้บ้าง?'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'Decision Trees are highly versatile and can be used for two main tasks:' 
            : 'ต้นไม้ตัดสินใจสามารถนำมาใช้แก้โจทย์ได้ 2 แบบใหญ่ๆ:'}
        </p>

        <div className="compare-grid" style={{ marginBottom: '2rem' }}>
          <div className="compare-card">
            <h4 style={{ color: 'var(--orange)' }}><Split size={18} /> Classification</h4>
            <p style={{ marginBottom: '1rem' }}>
              {currentLang === 'en' ? 'Sorts data into categories (target is a category).' : 'ใช้แยกของออกเป็นกลุ่มๆ (คำตอบเป็น หมวดหมู่)'}
            </p>
            <div className="note" style={{ padding: '0.75rem', marginTop: 'auto' }}>
              <strong>{currentLang === 'en' ? 'Example:' : 'ตัวอย่าง:'}</strong><br/>
              {currentLang === 'en' ? 'Will we play tennis today? (Answer: Yes / No)' : 'วันนี้จะออกไปเล่นเทนนิสไหม? (คำตอบ: เล่น / ไม่เล่น)'}
            </div>
          </div>
          <div className="compare-card">
            <h4 style={{ color: 'var(--orange)' }}><Target size={18} /> Regression</h4>
            <p style={{ marginBottom: '1rem' }}>
              {currentLang === 'en' ? 'Predicts a numeric value (target is a number).' : 'ใช้ทำนายตัวเลข (คำตอบเป็น ตัวเลข)'}
            </p>
            <div className="note" style={{ padding: '0.75rem', marginTop: 'auto' }}>
              <strong>{currentLang === 'en' ? 'Example:' : 'ตัวอย่าง:'}</strong><br/>
              {currentLang === 'en' ? 'How much is this house? (Answer: $300,000)' : 'บ้านหลังนี้ราคาเท่าไหร่? (คำตอบ: 300,000 บาท)'}
            </div>
          </div>
        </div>
      </section>

      {/* ENTROPY */}
      <section className="lesson" id="entropy">
        <div className="section-kicker">
          <span className="num">03</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Entropy & Information Gain' : 'ความมั่ว (Entropy) และ Information Gain'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'The secret behind a smart Decision Tree is knowing which question to ask first. It uses two main concepts:' 
            : 'หัวใจหลักที่ทำให้ Decision Tree ฉลาด คือมันรู้ว่าควรจะ "ถามคำถามไหนก่อน" โดยใช้หลักการ 2 อย่างนี้:'}
        </p>

        <h3 className="sub-title">
          {currentLang === 'en' ? '1. Entropy (The Messiness)' : '1. Entropy (ความมั่ว/ความยุ่งเหยิง)'}
        </h3>
        <p>
          {currentLang === 'en' 
            ? 'It measures how "impure" or "messy" a group of data is. Imagine a bag of fruits:' 
            : 'มันคือตัววัดว่าข้อมูลของเรามัน "มั่ว" แค่ไหน ลองจินตนาการถึงถุงใส่ผลไม้:'}
        </p>

        <div className="callout">
          <ul style={{ margin: 0 }}>
            <li>
              <strong>
                <span className="term" data-def={currentLang === 'en' ? 'Pure Node. No uncertainty.' : 'บริสุทธิ์ 100% ไม่มีความไม่แน่นอนเลย'}>Entropy = 0</span>
              </strong>: 
              {currentLang === 'en' ? ' Reach into a bag of 10 apples. You are 100% sure you\'ll pull out an apple.' : ' ล้วงมือไปในถุงที่มีแต่ "แอปเปิ้ล" 10 ผล คุณรู้แน่นอนว่าจะหยิบได้แอปเปิ้ล'}
            </li>
            <li style={{ marginTop: '1rem' }}>
              <strong>
                <span className="term" data-def={currentLang === 'en' ? 'Maximum uncertainty.' : 'มั่วสุดๆ เดาอะไรไม่ได้เลย'}>Entropy = 1</span>
              </strong>: 
              {currentLang === 'en' ? ' The bag has 5 apples and 5 oranges. You have absolutely no idea what you\'ll pull out!' : ' ในถุงมี "แอปเปิ้ล 5 ผล" และ "ส้ม 5 ผล" ล้วงไปก็เดาไม่ถูกว่าจะได้อะไร'}
            </li>
          </ul>
        </div>

        <h3 className="sub-title" style={{ marginTop: '2rem' }}>
          {currentLang === 'en' ? '2. Information Gain' : '2. Information Gain (ลดความมั่ว)'}
        </h3>
        <p>
          {currentLang === 'en' 
            ? 'This measures how much a specific question reduces the Entropy. The best question is the one that perfectly separates the apples from the oranges!' 
            : 'มันคือการวัดว่าคำถามที่เราถาม "ช่วยลดความมั่ว (Entropy)" ได้มากแค่ไหน คำถามที่ดีที่สุด คือคำถามที่แบ่งแอปเปิ้ลกับส้มออกจากกันได้เด็ดขาดที่สุด!'}
        </p>

        <InteractiveEntropy />

      </section>

      {/* ID3 */}
      <section className="lesson" id="id3">
        <div className="section-kicker">
          <span className="num">04</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'How the ID3 Algorithm Works' : 'ID3 Algorithm ทำงานยังไง?'}
        </h2>
        
        <p>
          {currentLang === 'en' 
            ? 'Here is the step-by-step logic the computer uses to build a tree:' 
            : 'นี่คือขั้นตอนที่คอมพิวเตอร์ใช้สร้าง Decision Tree แบบทีละสเต็ป:'}
        </p>

        <div className="callout" style={{ borderLeftColor: 'var(--orange)' }}>
          <ol style={{ margin: 0, paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <li>{currentLang === 'en' ? 'Start with the full dataset at the top (Root Node).' : 'เริ่มต้นที่ข้อมูลทั้งหมด (Root Node)'}</li>
            <li>{currentLang === 'en' ? 'Calculate the Entropy of the current group.' : 'คำนวณหาความมั่ว (Entropy) ของข้อมูลตอนนี้'}</li>
            <li>{currentLang === 'en' ? 'Test every possible question and calculate its Information Gain.' : 'ลองตั้งคำถามจากข้อมูลที่มี แล้วดูว่าคำถามไหนได้ Information Gain สูงสุด'}</li>
            <li>{currentLang === 'en' ? 'Choose the question with the HIGHEST Information Gain to split the data.' : 'เลือกคำถามที่เจ๋งที่สุดนั้นมาเป็นจุดแยก (Split)'}</li>
            <li>
              {currentLang === 'en' ? 'Repeat recursively until a group becomes ' : 'ทำซ้ำไปเรื่อยๆ ตามกิ่งต่างๆ จนกว่าข้อมูลในกลุ่มนั้นจะ '} 
              <span className="term" data-def={currentLang === 'en' ? 'Entropy = 0' : 'Entropy = 0'}>completely pure</span>
              {currentLang === 'en' ? '. Then, stop splitting!' : ' จึงหยุดแตกกิ่ง'}
            </li>
          </ol>
        </div>

        <InteractiveDecisionTree />
      </section>

      {/* QUIZ SECTION */}
      <section className="lesson" id="quiz">
        <div className="section-kicker">
          <span className="num">05</span><span className="line"></span>
        </div>
        <h2 className="section-title">
          {currentLang === 'en' ? 'Self-Test Quiz' : 'ทดสอบความเข้าใจ'}
        </h2>
        <div id="quizContainer"></div>
      </section>

    </main>
  );
}
