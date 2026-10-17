import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';

const quizData_INT182_Class5 = [
  {
    q: {
      th: "1. ตัว \"K\" ใน K-Means clustering หมายถึงอะไร?",
      en: "1. What does the \"K\" in K-Means clustering represent?"
    },
    options: [
      {
        t: { th: "จำนวนมิติ (Dimensions) ในชุดข้อมูล", en: "The number of dimensions in the dataset" },
        correct: false
      },
      {
        t: { th: "จำนวนกลุ่ม (Clusters) ที่ต้องการค้นหา ซึ่งต้องระบุไว้ล่วงหน้า", en: "The number of clusters you want to find, which must be specified in advance." },
        correct: true
      },
      {
        t: { th: "จำนวนรอบ (Iterations) ที่เหมาะสมที่สุด", en: "The optimal number of iterations" },
        correct: false
      }
    ],
    explain: {
      th: "ใน K-Means K คือไฮเปอร์พารามิเตอร์ (Hyperparameter) ที่ต้องตั้งค่าก่อนรันอัลกอริทึม อัลกอริทึมไม่ได้หาจำนวนกลุ่มที่ดีที่สุดให้คุณเอง",
      en: "In K-Means, K is a hyperparameter you set before running the algorithm. The algorithm doesn't find the optimal number of groups for you."
    }
  },
  {
    q: {
      th: "2. ทำไม K-Means ถึงถือเป็นอัลกอริทึมแบบ \"Non-deterministic\" (ได้ผลลัพธ์ไม่แน่นอน)?",
      en: "2. Why is K-Means considered a \"non-deterministic\" algorithm?"
    },
    options: [
      {
        t: { th: "เพราะใช้ความน่าจะเป็นในการกำหนดจุดข้อมูล", en: "Because it uses probability to assign points" },
        correct: false
      },
      {
        t: { th: "เพราะมีการสุ่มเลือกจุดศูนย์กลาง (Centroids) เริ่มต้น ทำให้การรันหลายครั้งอาจได้ผลลัพธ์ที่แตกต่างกัน", en: "Because it randomly selects initial centroids, meaning running it multiple times might yield different results." },
        correct: true
      },
      {
        t: { th: "เพราะไม่สามารถจัดการกับข้อมูลที่สูญหาย (Missing data) ได้", en: "Because it can't handle missing data" },
        correct: false
      }
    ],
    explain: {
      th: "การวางจุดศูนย์กลางในตอนเริ่มต้นเป็นการสุ่ม ขึ้นอยู่กับว่าจุดเริ่มต้นอยู่ที่ไหน อัลกอริทึมอาจลู่เข้าสู่การจัดกลุ่มสุดท้ายที่ต่างกัน (บางครั้งอาจได้ผลลัพธ์ที่แย่)",
      en: "The initial placement of centroids is random. Depending on where they land initially, the algorithm can converge to a different final grouping (sometimes a poor one)."
    }
  },
  {
    q: {
      th: "3. เป้าหมายทางคณิตศาสตร์หลักของอัลกอริทึม K-Means (เช่น Hartigan and Wong) คืออะไร?",
      en: "3. What is the primary mathematical objective of the K-Means algorithm (e.g. Hartigan and Wong)?"
    },
    options: [
      {
        t: { th: "เพื่อเพิ่มระยะห่างระหว่างจุดข้อมูลให้มากที่สุด", en: "To maximize the distance between data points" },
        correct: false
      },
      {
        t: { th: "เพื่อลดค่าผลรวมความคลาดเคลื่อนกำลังสองภายในกลุ่ม (Within-Cluster Sum of Squares - WCSS) ให้ต่ำที่สุด", en: "To minimize the Within-Cluster Sum of Squares (WCSS)." },
        correct: true
      },
      {
        t: { th: "เพื่อเพิ่มค่า Information Gain ให้สูงสุด", en: "To maximize Information Gain" },
        correct: false
      }
    ],
    explain: {
      th: "WCSS วัดว่ากลุ่มข้อมูลเกาะกลุ่มกันแน่นแค่ไหน โดยรวมระยะทางยกกำลังสองจากแต่ละจุดไปยังจุดศูนย์กลางที่ถูกกำหนดให้ K-Means พยายามทำให้ค่านี้เล็กที่สุดเท่าที่จะทำได้",
      en: "WCSS measures how tightly packed the clusters are by summing the squared distances from each point to its assigned centroid. K-Means tries to make this number as small as possible."
    }
  },
  {
    q: {
      th: "4. เราจะหาค่า K \"ที่ดีที่สุด\" โดยใช้วิธี Elbow Method ได้อย่างไร?",
      en: "4. How do you determine the \"best\" K using the Elbow Method?"
    },
    options: [
      {
        t: { th: "พล็อตค่า WCSS สำหรับ K ค่าต่างๆ และเลือกจุดที่กราฟหักศอกและเริ่มแบนราบ", en: "Plot the WCSS for various values of K, and choose the point where the curve sharply bends and begins to level off." },
        correct: true
      },
      {
        t: { th: "เลือกค่า K ที่ทำให้ WCSS เป็น 0 พอดี", en: "Pick the K that gives a WCSS of exactly 0" },
        correct: false
      },
      {
        t: { th: "เลือกค่า K ที่สูงที่สุดที่เป็นไปได้", en: "Pick the highest possible K" },
        correct: false
      }
    ],
    explain: {
      th: "เมื่อ K เพิ่มขึ้น ค่า WCSS จะลดลงโดยธรรมชาติ จุด \"ข้อศอก\" (Elbow) คือจุดที่คุ้มค่าที่สุดระหว่างการมีจำนวนกลุ่มที่น้อยและข้อมูลที่เกาะกลุ่มกันแน่น",
      en: "As K increases, WCSS naturally drops. The \"elbow\" point represents the best trade-off between having a small number of clusters and tightly grouped data."
    }
  },
  {
    q: {
      th: "5. ทำไม K-Means แบบมาตรฐานจึงไม่เหมาะกับข้อมูลเชิงกลุ่ม (Categorical data) (เช่น แดง, น้ำเงิน, เขียว)?",
      en: "5. Why is standard K-Means not suitable for categorical data (e.g. Red, Blue, Green)?"
    },
    options: [
      {
        t: { th: "เพราะข้อมูลเชิงกลุ่มมีมิติมากเกินไป", en: "Because categorical data has too many dimensions" },
        correct: false
      },
      {
        t: { th: "เพราะมันใช้หน่วยความจำมากเกินไป", en: "Because it requires too much memory" },
        correct: false
      },
      {
        t: { th: "เพราะต้องใช้ระยะทางยูคลิด (Euclidean distance) และการคำนวณ \"ค่าเฉลี่ย\" ซึ่งไม่สมเหตุสมผลกับหมวดหมู่ที่เป็นข้อความ", en: "Because it relies on Euclidean distance and calculating a \"mean\", which doesn't make sense for text categories." },
        correct: true
      }
    ],
    explain: {
      th: "คุณไม่สามารถหาค่าเฉลี่ยทางคณิตศาสตร์ระหว่าง \"แดง\" และ \"เขียว\" เพื่อหาจุดศูนย์กลางได้ และไม่สามารถวัดระยะทางเรขาคณิตระหว่างค่าเหล่านี้ได้",
      en: "You cannot mathematically average \"Red\" and \"Green\" to find a centroid, nor can you measure the geometric distance between them."
    }
  },
  {
    q: {
      th: "6. หากคุณมีชุดข้อมูลที่มีเฉพาะข้อมูลเชิงกลุ่ม (Categorical data) ควรใช้อัลกอริทึมใดแทน K-Means?",
      en: "6. If you have a dataset with ONLY categorical data, what algorithm should you use instead of K-Means?"
    },
    options: [
      {
        t: { th: "K-Prototypes clustering", en: "K-Prototypes clustering" },
        correct: false
      },
      {
        t: { th: "K-Modes clustering", en: "K-Modes clustering." },
        correct: true
      },
      {
        t: { th: "Apriori Algorithm", en: "Apriori Algorithm" },
        correct: false
      }
    ],
    explain: {
      th: "K-Modes ถูกออกแบบมาเพื่อข้อมูลเชิงกลุ่มโดยเฉพาะ โดยใช้ \"ฐานนิยม\" (โหมด - ค่าที่พบบ่อยสุด) แทนค่าเฉลี่ย และวัดความแตกต่างโดยนับจำนวนความไม่ตรงกันของหมวดหมู่ (Hamming distance)",
      en: "K-Modes is designed specifically for categorical data. It uses the \"mode\" (most frequent category) instead of the mean, and measures dissimilarity by counting category mismatches (Hamming distance)."
    }
  },
  {
    q: {
      th: "7. คุณมีชุดข้อมูลที่มี อายุ (ตัวเลข) และ เมือง (ข้อมูลเชิงกลุ่ม) อัลกอริทึมใดสามารถจัดการทั้งสองอย่างพร้อมกันได้?",
      en: "7. You have a dataset containing Age (numerical) and City (categorical). Which algorithm can handle both at the same time?"
    },
    options: [
      {
        t: { th: "K-Means clustering", en: "K-Means clustering" },
        correct: false
      },
      {
        t: { th: "Apriori Algorithm", en: "Apriori Algorithm" },
        correct: false
      },
      {
        t: { th: "K-Prototypes clustering", en: "K-Prototypes clustering." },
        correct: true
      }
    ],
    explain: {
      th: "K-Prototypes เป็นการรวม K-Means (ใช้ Euclidean distance สำหรับตัวเลข) และ K-Modes (ใช้การนับความไม่ตรงกันสำหรับข้อมูลเชิงกลุ่ม) เพื่อประเมินชุดข้อมูลแบบผสม",
      en: "K-Prototypes combines K-Means (using Euclidean distance for numbers) and K-Modes (using mismatch counts for categories) to evaluate mixed datasets."
    }
  },
  {
    q: {
      th: "8. ทำไมการ Normalize หรือ Standardize ข้อมูลตัวเลข (เช่น อายุ = 25 vs รายได้ = 85,000) จึงสำคัญมากก่อนทำการจัดกลุ่ม (Clustering)?",
      en: "8. Why is it crucial to Normalize or Standardize numerical data (like Age = 25 vs Income = 85,000) before clustering?"
    },
    options: [
      {
        t: { th: "เพราะฟีเจอร์ที่มีตัวเลขขนาดใหญ่ (รายได้) จะครอบงำการคำนวณระยะทางทางคณิตศาสตร์ และเพิกเฉยต่อฟีเจอร์ที่มีสเกลเล็กกว่า (อายุ)", en: "Because features with large numbers (Income) will mathematically dominate the distance calculation, ignoring smaller-scale features (Age)." },
        correct: true
      },
      {
        t: { th: "เพราะอัลกอริทึมรับเฉพาะค่าระหว่าง 0 ถึง 1 เท่านั้น", en: "Because the algorithm only accepts values between 0 and 1" },
        correct: false
      },
      {
        t: { th: "เพราะมันช่วยลดจำนวนมิติลง", en: "Because it reduces the number of dimensions" },
        correct: false
      }
    ],
    explain: {
      th: "หากไม่มีการปรับสเกล ความต่าง 5,000 ของรายได้จะกลบความต่าง 5 ของอายุ ทำให้ในทางปฏิบัติอัลกอริทึมจัดกลุ่มคนจากรายได้เพียงอย่างเดียว การทำ Normalization จะช่วยให้ทุกฟีเจอร์มีส่วนร่วมอย่างยุติธรรม",
      en: "Without scaling, a difference of 5,000 in income overwhelms a difference of 5 in age, effectively making the algorithm group people only by income. Normalization ensures all features contribute fairly."
    }
  }
];

export default function Quiz_INT182_Class5() {
  const { currentLang } = useI18n();
  const lang = currentLang === 'en' ? 'en' : 'th';
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(Array(quizData_INT182_Class5.length).fill(false));
  const [selections, setSelections] = useState(Array(quizData_INT182_Class5.length).fill(null));

  const handleSelect = (qIndex, oIndex, isCorrect) => {
    if (answered[qIndex]) return;
    if (isCorrect) setScore(s => s + 1);
    setAnswered(prev => { const n = [...prev]; n[qIndex] = true; return n; });
    setSelections(prev => { const n = [...prev]; n[qIndex] = oIndex; return n; });
  };

  return (
    <>
      <div id="quizContainer_INT182_Class5">
        {quizData_INT182_Class5.map((item, qi) => (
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
      <p id="scoreText_INT182_Class5">{score} / {quizData_INT182_Class5.length}</p>
    </>
  );
}
