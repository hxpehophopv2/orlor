import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';

const quizData_INT182_Class4 = [
  {
    q: {
      th: "1. ถ้าอัลกอริทึมพบว่าเซ็ตของ {ขนมปัง, นม, เนย} เป็น Frequent Itemset (ขายดีมาก) ตามกฎของ Apriori ข้อใดต้องเป็นจริงเสมอ?",
      en: "1. If the algorithm finds that {Bread, Milk, Butter} is a Frequent Itemset, according to the Apriori property, which of the following MUST be true?"
    },
    options: [
      {
        t: { th: "เซ็ตย่อยของมันทั้งหมด เช่น {ขนมปัง, นม} หรือ {เนย} จะต้องเป็น Frequent Itemset ด้วย", en: "All of its subsets, such as {Bread, Milk} or {Butter}, MUST also be Frequent Itemsets." },
        correct: true
      },
      {
        t: { th: "ถ้ามีเซ็ตที่ใหญ่กว่า เช่น {ขนมปัง, นม, เนย, แยม} ก็ต้องเป็น Frequent Itemset ด้วย", en: "Any superset containing these items, such as {Bread, Milk, Butter, Jam}, MUST also be a Frequent Itemset." },
        correct: false
      },
      {
        t: { th: "สินค้าเหล่านี้ต้องถูกซื้อด้วยกันในทุกใบเสร็จ 100%", en: "These items must be bought together in 100% of all transactions." },
        correct: false
      }
    ],
    explain: {
      th: "นี่คือกฎ Sub-set Rule ของ Apriori Property ถ้าคนจำนวนมากซื้อของ 3 อย่างนี้พร้อมกัน ย่อมแปลว่าคนที่ซื้อแค่ 2 อย่างในกลุ่มนี้ต้องมีจำนวนเยอะด้วยเช่นกัน (ถ้าคนที่ซื้อขนมปังและนมมีน้อย แล้วคนที่ซื้อขนมปัง นม และเนย จะเยอะได้อย่างไร?)",
      en: "This is the Sub-set Rule of the Apriori Property. If many people buy all 3 items together, it logically means that a large number of people must also be buying any 2 of those items together. (You cannot have a large group buying A, B, and C if only a small group buys A and B!)"
    }
  },
  {
    q: {
      th: "2. จากใบเสร็จ 100 ใบ มี 30 ใบที่มี \"แอปเปิ้ล\" และมี 15 ใบที่มีทั้ง \"แอปเปิ้ลและกล้วย\" ค่า Confidence ของกฎ {แอปเปิ้ล} ➔ {กล้วย} คือเท่าใด?",
      en: "2. Out of 100 receipts, 30 contain \"Apple\", and 15 contain both \"Apple and Banana\". What is the Confidence of the rule {Apple} ➔ {Banana}?"
    },
    options: [
      {
        t: { th: "15 / 100 = 15%", en: "15 / 100 = 15%" },
        correct: false
      },
      {
        t: { th: "15 / 30 = 50%", en: "15 / 30 = 50%" },
        correct: true
      },
      {
        t: { th: "30 / 100 = 30%", en: "30 / 100 = 30%" },
        correct: false
      }
    ],
    explain: {
      th: "Confidence คือการหาโอกาสที่ถ้าเรา \"รู้แล้วว่าเขามีสิ่งแรก (แอปเปิ้ล)\" เขาจะซื้อสิ่งหลัง (กล้วย) ด้วยเท่าไหร่? สูตรคือ ความถี่(แอปเปิ้ลและกล้วย) / ความถี่(แอปเปิ้ล) = 15 / 30 = 50% หรือพูดง่ายๆ ว่าครึ่งหนึ่งของคนที่ซื้อแอปเปิ้ล จะซื้อกล้วยด้วย",
      en: "Confidence measures the probability of buying the second item IF we already know they bought the first item. The formula is Frequency(Apple and Banana) / Frequency(Apple) = 15 / 30 = 50%. In plain English: Half of the people who buy Apples also buy Bananas."
    }
  },
  {
    q: {
      th: "3. เราวิเคราะห์ข้อมูลพบว่า กฎ {ไข่} ➔ {นม} มีค่า Confidence = 100% แต่เมื่อคำนวณค่า Lift แล้วปรากฏว่า Lift = 1 พอดี ความหมายที่แท้จริงคืออะไร?",
      en: "3. Analysis shows that the rule {Eggs} ➔ {Milk} has a Confidence of 100%. However, the Lift is exactly 1. What does this mean?"
    },
    options: [
      {
        t: { th: "ไข่และนมมีความสัมพันธ์ที่แข็งแกร่งมาก ควรจัดโปรโมชั่นคู่กัน", en: "Eggs and Milk have a very strong relationship and should be bundled together." },
        correct: false
      },
      {
        t: { th: "การซื้อไข่ไม่ได้ทำให้คนอยากซื้อนมเพิ่มขึ้น มันเป็นแค่เรื่องบังเอิญที่ทุกคนซื้อนมอยู่แล้ว", en: "Buying eggs does NOT make someone more likely to buy milk. It is a coincidence because everyone buys milk anyway." },
        correct: true
      },
      {
        t: { th: "การซื้อไข่ทำให้คนไม่อยากซื้อนม", en: "Buying eggs makes someone less likely to buy milk." },
        correct: false
      }
    ],
    explain: {
      th: "Lift = 1 หมายความว่าสินค้า 2 ชิ้นนี้ \"เป็นอิสระต่อกัน (Independent)\" การที่ Confidence สูงถึง 100% เป็นเพราะคนซื้อมันบ่อยมากๆ โดยธรรมชาติอยู่แล้ว การจัดโปรโมชั่นคู่กันอาจไม่ได้ช่วยเพิ่มยอดขายเลย เพราะเขาตั้งใจซื้อแยกกันอยู่แล้ว",
      en: "Lift = 1 means the items are \"Independent\". The only reason Confidence is 100% is because Milk is so incredibly popular that everyone buys it regardless of what else is in their cart. Bundling them might not actually increase sales because they were going to buy both anyway!"
    }
  },
  {
    q: {
      th: "4. คุณกำลังสร้าง Association Rule จาก 3-itemset {เสื้อ, กางเกง, เข็มขัด} กฎในข้อใดที่ผิดกฎการสร้าง (Invalid Rule)?",
      en: "4. You are generating Association Rules from the 3-itemset {Shirt, Pants, Belt}. Which of the following is an INVALID rule to generate from this specific itemset?"
    },
    options: [
      {
        t: { th: "{เสื้อ, กางเกง} ➔ {เข็มขัด}", en: "{Shirt, Pants} ➔ {Belt}" },
        correct: false
      },
      {
        t: { th: "{เสื้อ} ➔ {กางเกง, เข็มขัด}", en: "{Shirt} ➔ {Pants, Belt}" },
        correct: false
      },
      {
        t: { th: "{เสื้อ} ➔ {กางเกง}", en: "{Shirt} ➔ {Pants}" },
        correct: true
      }
    ],
    explain: {
      th: "กฎการสร้าง Rule จาก Itemset คือ \"ของทุกชิ้นในเซ็ตต้องถูกนำมาใช้\" (ไม่ฝั่งซ้ายก็ฝั่งขวา) ดังนั้น {เสื้อ} ➔ {กางเกง} จึงผิด เพราะเข็มขัดหายไป! ถ้ายากรู้กฎระหว่างเสื้อกับกางเกง ต้องไปดูที่ 2-itemset {เสื้อ, กางเกง} แทน",
      en: "The strict rule for generating Association Rules from a frequent itemset is: ALL items in the set must be present in the rule (either on the left or the right side). The rule {Shirt} ➔ {Pants} is invalid here because the Belt is completely missing! That rule must be evaluated under the 2-itemset {Shirt, Pants}."
    }
  },
  {
    q: {
      th: "5. ในการคำนวณ Confidence ของกฎ {A, B} ➔ {C} เราใช้สูตรอะไร?",
      en: "5. How do you calculate the Confidence for the rule {A, B} ➔ {C}?"
    },
    options: [
      {
        t: { th: "Support(A, B, C) / Support(C)", en: "Support(A, B, C) / Support(C)" },
        correct: false
      },
      {
        t: { th: "Support(A, B, C) / Support(A, B)", en: "Support(A, B, C) / Support(A, B)" },
        correct: true
      },
      {
        t: { th: "Support(A, B) / Support(C)", en: "Support(A, B) / Support(C)" },
        correct: false
      }
    ],
    explain: {
      th: "ตัวตั้ง (Numerator) คือสิ่งที่ปรากฏร่วมกันทั้งหมด (A, B, และ C) ส่วนตัวหาร (Denominator) คือสิ่งที่เป็นเงื่อนไขเริ่มต้น (Antecedent) หรือสิ่งที่เรา \"รู้\" อยู่แล้ว ซึ่งในกฎนี้ก็คือ {A, B}",
      en: "The numerator is the Support of ALL items in the rule combined (A, B, and C). The denominator is the Support of the condition (Antecedent) which is the left side of the arrow: {A, B}."
    }
  }
];

export default function Quiz_INT182_Class4() {
  const { currentLang } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(Array(quizData_INT182_Class4.length).fill(false));
  const [selections, setSelections] = useState(Array(quizData_INT182_Class4.length).fill(null));

  const handleSelect = (qIndex, oIndex, isCorrect) => {
    if (answered[qIndex]) return;
    if (isCorrect) setScore(s => s + 1);
    setAnswered(prev => { const n = [...prev]; n[qIndex] = true; return n; });
    setSelections(prev => { const n = [...prev]; n[qIndex] = oIndex; return n; });
  };

  return (
    <>
      <div id="quizContainer_INT182_Class4">
        {quizData_INT182_Class4.map((item, qi) => (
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
      <p id="scoreText_INT182_Class4">{score} / {quizData_INT182_Class4.length}</p>
    </>
  );
}
