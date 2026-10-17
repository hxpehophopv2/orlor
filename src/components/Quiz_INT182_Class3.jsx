import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';

const quizData_INT182_Class3 = [
  {
    q: {
      th: "1. หน้าที่หลักของอัลกอริทึมประเภท \"Classifier\" คืออะไร?",
      en: "1. What is the main job of a \"Classifier\" algorithm?"
    },
    options: [
      {
        t: { th: "เพื่อดูข้อมูลและแยกแยะออกเป็นหมวดหมู่ต่างๆ (เช่น การแยกรูปภาพว่าเป็นแมวหรือหมา)", en: "To look at data and sort it into different categories (like recognizing if a picture is a cat or dog)." },
        correct: true
      },
      {
        t: { th: "เพื่อคำนวณหาราคาเฉลี่ยที่แน่นอนของสิ่งใดสิ่งหนึ่ง", en: "To calculate the exact average price of something." },
        correct: false
      },
      {
        t: { th: "เพื่อจัดเก็บข้อมูลลงในฐานข้อมูล", en: "To store data in a database." },
        correct: false
      }
    ],
    explain: {
      th: "Classifier เรียนรู้จากตัวอย่างข้อมูล จากนั้นจึงสามารถจัดหมวดหมู่ข้อมูลใหม่ๆ ได้",
      en: "A classifier learns from examples and then categorizes new data."
    }
  },
  {
    q: {
      th: "2. Decision Tree สามารถทำงานได้ทั้งแบบ \"Classification\" และ \"Regression\" สองอย่างนี้ต่างกันอย่างไร?",
      en: "2. A Decision Tree can do both \"Classification\" and \"Regression\". What is the difference?"
    },
    options: [
      {
        t: { th: "Classification ใช้คณิตศาสตร์, Regression ใช้รูปภาพ", en: "Classification uses math, Regression uses pictures." },
        correct: false
      },
      {
        t: { th: "Classification ทำนายหมวดหมู่ (เช่น เล่นเทนนิสไหม: ใช่/ไม่), Regression ทำนายตัวเลข (เช่น ราคาบ้าน: $300,000)", en: "Classification predicts a category (Play tennis: Yes/No), Regression predicts a number (House price: $300,000)." },
        correct: true
      },
      {
        t: { th: "Classification ใช้สำหรับข้อมูลขนาดใหญ่, Regression ใช้สำหรับข้อมูลขนาดเล็ก", en: "Classification is for big data, Regression is for small data." },
        correct: false
      }
    ],
    explain: {
      th: "Classification ใช้แยกสิ่งต่างๆ ลงในหมวดหมู่ ส่วน Regression ใช้ประมาณค่าตัวเลข",
      en: "Classification sorts things into buckets. Regression estimates a numeric value."
    }
  },
  {
    q: {
      th: "3. ใน Decision Tree ค่า \"Entropy\" ใช้วัดอะไร?",
      en: "3. In Decision Trees, what does \"Entropy\" measure?"
    },
    options: [
      {
        t: { th: "วัดความเร็วในการทำงานของคอมพิวเตอร์", en: "How fast the computer is running." },
        correct: false
      },
      {
        t: { th: "วัดจำนวนคำถามทั้งหมดในต้นไม้ตัดสินใจ", en: "The total number of questions in the tree." },
        correct: false
      },
      {
        t: { th: "วัดความ \"ยุ่งเหยิง\" หรือความปะปนกันของกลุ่มข้อมูล", en: "How \"messy\" or mixed up a group of data is." },
        correct: true
      }
    ],
    explain: {
      th: "Entropy สูงหมายถึงมีความไม่แน่นอนสูงสุด (แบ่ง 50/50) ส่วน Entropy ต่ำหมายถึงข้อมูลส่วนใหญ่อยู่ในหมวดหมู่เดียวกัน",
      en: "High entropy means maximum uncertainty (a 50/50 split). Low entropy means it's mostly one category."
    }
  },
  {
    q: {
      th: "4. ถ้าคุณล้วงมือลงไปในถุงที่มีผลไม้ 10 ผลและทั้งหมดเป็นแอปเปิล ค่า Entropy จะเท่ากับเท่าไร?",
      en: "4. If you reach into a bag of 10 fruits and they are ALL apples, what is the Entropy?"
    },
    options: [
      {
        t: { th: "Entropy = 0 (บริสุทธิ์สมบูรณ์แบบ)", en: "Entropy = 0 (Perfectly Pure)" },
        correct: true
      },
      {
        t: { th: "Entropy = 1 (ยุ่งเหยิงที่สุด)", en: "Entropy = 1 (Maximum Mess)" },
        correct: false
      },
      {
        t: { th: "Entropy = 10 (จำนวนผลไม้ทั้งหมด)", en: "Entropy = 10 (Total Fruits)" },
        correct: false
      }
    ],
    explain: {
      th: "ถ้าทุกสิ่งอยู่ในหมวดหมู่เดียวกันหมด คุณจะไม่มีความไม่แน่นอนเลย (0) ซึ่งถือว่าเป็น \"โหนดที่บริสุทธิ์\"",
      en: "If everything belongs to the exact same category, you have 0 uncertainty. It is a \"pure node\"."
    }
  },
  {
    q: {
      th: "5. ถ้าในถุงมีแอปเปิล 5 ผล และส้ม 5 ผล (แบ่งครึ่ง 50/50 เป๊ะ) ค่า Entropy จะเท่ากับเท่าไร?",
      en: "5. If the bag has 5 apples and 5 oranges (a perfect 50/50 split), what is the Entropy?"
    },
    options: [
      {
        t: { th: "Entropy = 0 (บริสุทธิ์สมบูรณ์แบบ)", en: "Entropy = 0 (Perfectly Pure)" },
        correct: false
      },
      {
        t: { th: "Entropy = 1 (ยุ่งเหยิงที่สุด)", en: "Entropy = 1 (Maximum Mess)" },
        correct: true
      },
      {
        t: { th: "Entropy = 0.5 (ครึ่งต่อครึ่ง)", en: "Entropy = 0.5 (Half and Half)" },
        correct: false
      }
    ],
    explain: {
      th: "การแบ่ง 50/50 ทำให้เกิดความไม่แน่นอนสูงสุด เพราะคุณไม่มีทางเดาได้เลยว่าจะหยิบได้อะไร!",
      en: "A 50/50 split gives you the maximum possible uncertainty because you have no idea what you will pull out!"
    }
  },
  {
    q: {
      th: "6. \"Information Gain\" อธิบายง่ายๆ ได้ว่าอะไร?",
      en: "6. What is \"Information Gain\" in simple terms?"
    },
    options: [
      {
        t: { th: "จำนวนข้อมูลทั้งหมดที่เราเก็บรวบรวมมาได้", en: "The amount of data we collected." },
        correct: false
      },
      {
        t: { th: "ปริมาณความ \"ยุ่งเหยิง\" (Entropy) ของข้อมูลที่ลดลงหลังจากตั้งคำถามเฉพาะเจาะจง", en: "How much a specific question reduces the \"messiness\" (Entropy) of our data." },
        correct: true
      },
      {
        t: { th: "ความเร็วในการทำงานของอัลกอริทึม", en: "The speed of the algorithm." },
        correct: false
      }
    ],
    explain: {
      th: "ถ้าคำถามสามารถแยกแอปเปิลออกจากส้มได้อย่างสมบูรณ์แบบ คำถามนั้นก็จะมี Information Gain ที่สูงมาก!",
      en: "If a question perfectly separates the apples from the oranges, it gives us high Information Gain!"
    }
  },
  {
    q: {
      th: "7. ตอนที่อัลกอริทึม ID3 สร้าง Decision Tree มันจะเลือกคำถามแรก (Root Node) อย่างไร?",
      en: "7. When the ID3 algorithm builds a Decision Tree, how does it choose the FIRST question (the Root Node)?"
    },
    options: [
      {
        t: { th: "มันจะสุ่มเลือกคำถามขึ้นมา", en: "It picks a question randomly." },
        correct: false
      },
      {
        t: { th: "มันจะเลือกคำถามที่มีค่า Entropy สูงที่สุด", en: "It picks the question with the highest Entropy." },
        correct: false
      },
      {
        t: { th: "มันจะคำนวณทุกตัวเลือกและเลือกคำถามที่มีค่า Information Gain สูงที่สุด", en: "It calculates all options and picks the question with the HIGHEST Information Gain." },
        correct: true
      }
    ],
    explain: {
      th: "คุณย่อมต้องการถามคำถามที่มีประโยชน์ที่สุดก่อนเสมอ—นั่นคือคำถามที่ช่วยลดความยุ่งเหยิงลงได้มากที่สุด!",
      en: "You always want to ask the most useful question first—the one that reduces the messiness the most!"
    }
  },
  {
    q: {
      th: "8. กิ่งของ Decision Tree จะหยุดแตกกิ่ง (Stop splitting) เมื่อใด?",
      en: "8. When does a branch of the Decision Tree finally STOP splitting?"
    },
    options: [
      {
        t: { th: "เมื่อข้อมูลทั้งหมดในกิ่งนั้นถูกจัดให้อยู่ในหมวดหมู่เดียวกัน (กลายเป็น \"pure node\")", en: "When all the data in that branch belongs to the same category (it becomes a \"pure node\")." },
        correct: true
      },
      {
        t: { th: "หลังจากที่ตั้งคำถามครบ 3 ข้อพอดี", en: "After exactly 3 questions are asked." },
        correct: false
      },
      {
        t: { th: "เมื่อคอมพิวเตอร์หน่วยความจำเต็ม", en: "When the computer runs out of memory." },
        correct: false
      }
    ],
    explain: {
      th: "เมื่อกลุ่มข้อมูลมีความบริสุทธิ์สมบูรณ์แบบ (Entropy = 0) ก็ไม่มีความจำเป็นต้องตั้งคำถามอีกต่อไป!",
      en: "Once a group is perfectly pure (Entropy = 0), there is no need to ask any more questions!"
    }
  }
];

export default function Quiz_INT182_Class3() {
  const { currentLang } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(Array(quizData_INT182_Class3.length).fill(false));
  const [selections, setSelections] = useState(Array(quizData_INT182_Class3.length).fill(null));

  const handleSelect = (qIndex, oIndex, isCorrect) => {
    if (answered[qIndex]) return;
    if (isCorrect) setScore(s => s + 1);
    setAnswered(prev => { const n = [...prev]; n[qIndex] = true; return n; });
    setSelections(prev => { const n = [...prev]; n[qIndex] = oIndex; return n; });
  };

  return (
    <>
      <div id="quizContainer_INT182_Class3">
        {quizData_INT182_Class3.map((item, qi) => (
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
      <p id="scoreText_INT182_Class3">{score} / {quizData_INT182_Class3.length}</p>
    </>
  );
}
