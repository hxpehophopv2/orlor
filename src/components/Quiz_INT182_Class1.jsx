import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';

const quizData = [
  {
    q: {
      th: "1. จากแผนภาพเวนน์ (Venn Diagram) ของ Data Science ข้อใดคือ 'พื้นที่อันตราย' (Danger Zone)?",
      en: "1. According to the Data Science Venn Diagram, which combination represents the 'Danger Zone'?"
    },
    options: [
      {
        t: { th: "Math & Stats + Domain Expertise (ขาด Hacking)", en: "Math & Stats + Domain Expertise (Lacking Hacking)" },
        correct: false
      },
      {
        t: { th: "Hacking Skills + Math & Stats (ขาด Domain)", en: "Hacking Skills + Math & Stats (Lacking Domain)" },
        correct: false
      },
      {
        t: { th: "Hacking Skills + Domain Expertise (ขาด Math & Stats)", en: "Hacking Skills + Domain Expertise (Lacking Math & Stats)" },
        correct: true
      },
    ],
    explain: {
      th: "การที่คุณสามารถเขียนโค้ดได้ (Hacking) และเข้าใจปัญหาทางธุรกิจ (Domain) แต่ขาดความรู้ทางสถิติที่ถูกต้อง (Math & Stats) คุณอาจวิเคราะห์เจอรูปแบบที่ผิดหลักสถิติ ซึ่งจะนำไปสู่การตัดสินใจทางธุรกิจที่พังพินาศได้",
      en: "Being able to write code (Hacking) and understanding the business (Domain) without proper statistical knowledge (Math & Stats) means you might discover statistically invalid patterns, leading to disastrous business decisions."
    }
  },
  {
    q: {
      th: "2. วลีที่ว่า 'Standing on the shoulders of giants' ในบริบทของ Data Science หมายถึงอะไร?",
      en: "2. What does the phrase 'Standing on the shoulders of giants' mean in the context of Data Science?"
    },
    options: [
      {
        t: { th: "การเขียนอัลกอริทึมและไลบรารีทั้งหมดขึ้นมาใหม่ด้วยตัวเอง", en: "Writing all algorithms and libraries entirely from scratch yourself." },
        correct: false
      },
      {
        t: { th: "การใช้ไลบรารีและเครื่องมือที่ได้รับการพิสูจน์แล้ว เพื่อมุ่งเน้นไปที่การแก้ปัญหาทางธุรกิจ", en: "Using proven existing libraries and tools so you can focus on solving the business problem." },
        correct: true
      },
      {
        t: { th: "การจ้างผู้เชี่ยวชาญระดับสูงมาทำงานแทน", en: "Hiring top-tier experts to do the work for you." },
        correct: false
      },
    ],
    explain: {
      th: "Data Scientists ไม่จำเป็นต้อง 'ประดิษฐ์ล้อขึ้นมาใหม่' (Reinvent the wheel) การใช้เครื่องมือที่ดีที่มีอยู่แล้วช่วยให้เราสามารถมุ่งเน้นไปที่การดึง Insight ออกมาได้",
      en: "Data Scientists don't need to 'reinvent the wheel'. Utilizing well-established tools allows practitioners to focus directly on extracting actionable insights."
    }
  },
  {
    q: {
      th: "3. ในการอธิบายโมเดลแบบ 'Overfitting' การเปรียบเทียบข้อใดถูกต้องที่สุด?",
      en: "3. When explaining an 'Overfitting' model, which analogy is the most accurate?"
    },
    options: [
      {
        t: { th: "ชุดสูทที่ตัดมาหลวมเกินไป ใครๆ ก็ใส่ได้แต่ไม่พอดีสักคน", en: "A suit tailored way too loosely; anyone can wear it, but it fits nobody well." },
        correct: false
      },
      {
        t: { th: "ชุดสูทที่สั่งตัดมาเข้ารูปพอดีเป๊ะกับคนๆ เดียวจนคนอื่นเอาไปใส่ไม่ได้เลย", en: "A suit custom-tailored so perfectly tight to one individual that absolutely no one else can wear it." },
        correct: true
      },
      {
        t: { th: "ชุดสูทที่ยังเย็บไม่เสร็จ", en: "An unfinished suit." },
        correct: false
      },
    ],
    explain: {
      th: "Overfitting คือโมเดลที่ 'จำ' ข้อมูลชุดฝึกหัดได้เป๊ะเกินไป (เหมือนชุดที่ตัดเข้ารูปพอดีเป๊ะกับคนๆ เดียว) พอไปเจอข้อมูลชุดทดสอบใหม่ โมเดลก็ทำงานไม่ได้เลย",
      en: "Overfitting occurs when a model 'memorizes' the training data perfectly (like a suit tailored perfectly tight to one person), making it completely fail when presented with new test data."
    }
  },
  {
    q: {
      th: "4. การไปตรวจสอบเฉพาะเครื่องบินที่ 'รอด' กลับมาจากสงคราม เพื่อหาจุดหุ้มเกราะ จัดเป็นความลำเอียง (Bias) ประเภทใด?",
      en: "4. Inspecting only the airplanes that 'survived' and returned from war to decide where to add armor is an example of which Bias?"
    },
    options: [
      {
        t: { th: "Confirmation Bias", en: "Confirmation Bias" },
        correct: false
      },
      {
        t: { th: "Survivorship Bias", en: "Survivorship Bias" },
        correct: true
      },
      {
        t: { th: "Sampling Bias", en: "Sampling Bias" },
        correct: false
      },
    ],
    explain: {
      th: "นี่คือ Survivorship Bias เพราะเรามองข้ามเครื่องบินที่ 'ตก' ไปแล้ว (ซึ่งโดนยิงในจุดสำคัญ) ถ้าเราดูแต่ผู้รอดชีวิต เราจะได้ข้อมูลที่ผิดเพี้ยนไปจากความจริงทั้งหมด",
      en: "This is Survivorship Bias because you ignore the planes that were 'shot down' (which were hit in critical spots). Studying only the survivors gives an incomplete and misleading view of reality."
    }
  },
  {
    q: {
      th: "5. บทบาทใดทำงานอยู่ส่วน 'ต้นน้ำ' (Upstream) รับหน้าที่สร้างท่อส่งข้อมูล (Pipeline) และมักจะเป็นงานที่ใช้แรงหนักที่สุด?",
      en: "5. Which role works 'Upstream', building data pipelines and infrastructure, and involves the heaviest engineering labor?"
    },
    options: [
      {
        t: { th: "Data Scientist (DS)", en: "Data Scientist (DS)" },
        correct: false
      },
      {
        t: { th: "Machine Learning Engineer (ML)", en: "Machine Learning Engineer (ML)" },
        correct: false
      },
      {
        t: { th: "Data Engineer (DE)", en: "Data Engineer (DE)" },
        correct: true
      },
    ],
    explain: {
      th: "Data Engineer (DE) เป็นคนเตรียม Data Pipeline และ Infrastructure ให้พร้อมใช้งาน เป็นงานที่เหนื่อยและใช้แรงงานมาก บริษัททั่วไปต้องการ DE หลายคนเพื่อรองรับ DS แค่คนเดียว",
      en: "The Data Engineer (DE) sets up the Data Pipeline and Infrastructure. It is heavy, labor-intensive work. Companies usually need multiple DEs to support a single DS."
    }
  },
  {
    q: {
      th: "6. ขั้นตอนใดในวงจรชีวิต 7 ขั้นของ Data Science ที่กินเวลามากที่สุด?",
      en: "6. Which step in the 7-step Data Science Lifecycle is the most time-consuming?"
    },
    options: [
      {
        t: { th: "Data Preparation (การทำความสะอาดและจัดเตรียมข้อมูล)", en: "Data Preparation (Cleaning and transforming data)" },
        correct: true
      },
      {
        t: { th: "Data Modeling (การสร้างโมเดล)", en: "Data Modeling (Building the model)" },
        correct: false
      },
      {
        t: { th: "Business Problem (การตั้งคำถามทางธุรกิจ)", en: "Business Problem (Asking 'why')" },
        correct: false
      },
    ],
    explain: {
      th: "Data Preparation หรือการทำความสะอาดข้อมูล (Data Cleaning & Transformation) เป็นขั้นตอนที่น่าเบื่อและใช้เวลามากที่สุดถึง 70-80% ของกระบวนการทั้งหมด",
      en: "Data Preparation (Cleaning & Transformation) is often the most tedious and time-consuming phase, taking up to 70-80% of the entire process."
    }
  }
];

export default function Quiz_INT182_Class1() {
  const { currentLang } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(Array(quizData.length).fill(false));
  const [selections, setSelections] = useState(Array(quizData.length).fill(null));

  const handleSelect = (qIndex, oIndex, isCorrect) => {
    if (answered[qIndex]) return;
    if (isCorrect) setScore(s => s + 1);
    setAnswered(prev => { const n = [...prev]; n[qIndex] = true; return n; });
    setSelections(prev => { const n = [...prev]; n[qIndex] = oIndex; return n; });
  };

  return (
    <>
      <div id="quizContainer182">
        {quizData.map((item, qi) => (
          <div key={qi} className="quiz-card">
            <p className="quiz-q">{item.q[lang]}</p>
            <div className="quiz-options">
              {item.options.map((opt, oi) => {
                const isSelected = selections[qi] === oi;
                let btnClass = '';
                if (answered[qi]) {
                  if (opt.correct) btnClass = 'correct';
                  else if (isSelected) btnClass = 'incorrect';
                }
                return (
                  <button
                    key={oi}
                    className={btnClass}
                    disabled={answered[qi]}
                    onClick={() => handleSelect(qi, oi, opt.correct)}
                  >
                    {opt.t[lang]}
                  </button>
                );
              })}
            </div>
            <div className={`quiz-explain ${answered[qi] ? 'show' : ''}`}>
              {item.explain[lang]}
            </div>
          </div>
        ))}
      </div>
      <p id="scoreText182">{score} / {quizData.length}</p>
    </>
  );
}
