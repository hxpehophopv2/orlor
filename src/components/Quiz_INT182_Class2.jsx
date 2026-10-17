import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';

const quizData = [
  {
    q: {
      th: "1. การวิเคราะห์ข้อมูลที่ดูความสัมพันธ์ระหว่างตัวแปร 2 ตัวพร้อมกัน (เช่น น้ำหนัก vs ส่วนสูง) เรียกว่าอะไร?",
      en: "1. Analyzing two variables together to find their relationship (e.g., Weight vs Height) is called:"
    },
    options: [
      { t: { th: "Univariate Analysis", en: "Univariate Analysis" }, correct: false },
      { t: { th: "Bivariate Analysis", en: "Bivariate Analysis" }, correct: true },
      { t: { th: "Multivariate Analysis", en: "Multivariate Analysis" }, correct: false },
    ],
    explain: {
      th: "Bi แปลว่า 2 ดังนั้น Bivariate คือการดูตัวแปร 2 ตัวพร้อมกัน (มักใช้ Scatter plot) ส่วน Univariate ดูแค่ตัวเดียว และ Multivariate ดูตั้งแต่ 3 ตัวขึ้นไป",
      en: "Bi means 2. Bivariate analysis looks at exactly two variables (often using Scatter plots). Univariate is one, and Multivariate is three or more."
    }
  },
  {
    q: {
      th: "2. ข้อมูล 'ระดับการศึกษา' (ม.ปลาย, ป.ตรี, ป.โท, ป.เอก) จัดเป็นข้อมูลประเภทใด?",
      en: "2. The variable 'Education Level' (High School, Bachelor, Master, PhD) belongs to which data type?"
    },
    options: [
      { t: { th: "Categorical - Nominal (ไม่มีลำดับ)", en: "Categorical - Nominal (No order)" }, correct: false },
      { t: { th: "Categorical - Ordinal (มีลำดับชัดเจน)", en: "Categorical - Ordinal (Has order)" }, correct: true },
      { t: { th: "Numerical - Discrete (เป็นจำนวนเต็ม)", en: "Numerical - Discrete (Whole numbers)" }, correct: false },
    ],
    explain: {
      th: "ระดับการศึกษาเป็นข้อมูลเชิงคุณภาพ (Categorical) เพราะบวกลบคูณหารไม่ได้ และเป็นแบบ Ordinal เพราะสามารถเรียงลำดับความสูงต่ำของการศึกษาได้ชัดเจน",
      en: "Education level is Categorical (you can't multiply them), and specifically Ordinal because there is a clear, logical ranking or order to the categories."
    }
  },
  {
    q: {
      th: "3. อุณหภูมิ 0°C ไม่ได้แปลว่า 'ไม่มีความร้อนเลย' (เพราะยังมีอุณหภูมิติดลบได้) ข้อมูลนี้อยู่ในสเกลการวัดแบบใด?",
      en: "3. 0°C does NOT mean 'absolutely no heat' (it can go negative). This makes temperature (in Celsius) which scale of measurement?"
    },
    options: [
      { t: { th: "Nominal Scale", en: "Nominal Scale" }, correct: false },
      { t: { th: "Interval Scale (อันตรภาค)", en: "Interval Scale" }, correct: true },
      { t: { th: "Ratio Scale (อัตราส่วน)", en: "Ratio Scale" }, correct: false },
    ],
    explain: {
      th: "นี่คือจุดต่างสำคัญของ Interval กับ Ratio! สเกล Interval เลข 0 เป็นแค่ตัวเลขสมมติ (เช่น อุณหภูมิ) แต่ถ้าเป็น Ratio เลข 0 จะแปลว่า 'ไม่มีสิ่งนั้นอยู่เลยจริงๆ' (เช่น เงิน 0 บาท หรือน้ำหนัก 0 กก.)",
      en: "This is the key difference! In the Interval scale, 0 is just an arbitrary point on the scale. In a Ratio scale, 0 means the absolute absence of the quantity (e.g., 0 kg or $0)."
    }
  },
  {
    q: {
      th: "4. หากข้อมูลมีเศรษฐีพันล้านหลุดเข้ามา 1 คน ทำให้ค่า 'เฉลี่ย' รายได้พุ่งสูงทะลุฟ้า ค่าสถิติใดที่จะปลอดภัยและสะท้อนรายได้ของคนส่วนใหญ่ได้ดีที่สุด?",
      en: "4. If a billionaire enters a room, pulling the 'average' income extremely high, which statistic safely represents the normal people in the room?"
    },
    options: [
      { t: { th: "Mean (ค่าเฉลี่ยเลขคณิต)", en: "Mean" }, correct: false },
      { t: { th: "Median (ค่ามัธยฐาน)", en: "Median" }, correct: true },
      { t: { th: "Mode (ฐานนิยม)", en: "Mode" }, correct: false },
    ],
    explain: {
      th: "Median (มัธยฐาน) คือค่าของคนที่ยืนอยู่ตรงกลางเป๊ะๆ ตอนเรียงแถว ต่อให้คนรวยที่สุดจะมีเงินหมื่นล้าน ก็ไม่กระทบคนที่ยืนอยู่ตรงกลางแถว ทำให้ Median ทนทานต่อ Outlier มากที่สุด",
      en: "The Median is the exact middle value when sorted. No matter how rich the richest person is, the middle person's wealth doesn't change. Median is highly robust to outliers."
    }
  },
  {
    q: {
      th: "5. ใน Box Plot ข้อมูล 50% ตรงกลางทั้งหมด ถูกบรรจุอยู่ภายในตัวกล่อง ซึ่งความกว้างของกล่องนี้มีชื่อเรียกว่าอะไร?",
      en: "5. In a Box Plot, the middle 50% of all data is contained inside the box. What is the width of this box called?"
    },
    options: [
      { t: { th: "Variance", en: "Variance" }, correct: false },
      { t: { th: "IQR (Interquartile Range)", en: "IQR (Interquartile Range)" }, correct: true },
      { t: { th: "Standard Deviation", en: "Standard Deviation" }, correct: false },
    ],
    explain: {
      th: "IQR คำนวณจาก Q3 - Q1 ซึ่งก็คือความกว้างของตัวกล่อง ข้อมูลใดที่กระเด็นออกไปไกลเกิน 1.5 * IQR จะถูกกาหัวว่าเป็น Outlier ทันที",
      en: "IQR (Interquartile Range) is calculated as Q3 - Q1, which defines the box width. Any data point further than 1.5 * IQR from the box is classified as an Outlier."
    }
  },
  {
    q: {
      th: "6. ถ้าเรามีข้อมูลลูกค้า แต่ไม่มี 'เฉลย' ว่าเขาชอบอะไร แล้วเราโยนให้ AI จัดกลุ่มคนที่น่าจะเหมือนกันให้เอง (Clustering) นี่คือ AI สายไหน?",
      en: "6. If we have raw customer data with NO 'answer key' (labels), and we ask the AI to group similar customers together (Clustering), this is:"
    },
    options: [
      { t: { th: "Supervised Learning", en: "Supervised Learning" }, correct: false },
      { t: { th: "Unsupervised Learning", en: "Unsupervised Learning" }, correct: true },
      { t: { th: "Reinforcement Learning", en: "Reinforcement Learning" }, correct: false },
    ],
    explain: {
      th: "Unsupervised Learning คือการเรียนรู้แบบไม่มีผู้สอน (ไม่มี Label หรือเฉลย) ปล่อยให้ AI มองหาโครงสร้างและความคล้ายคลึงของข้อมูลเอาเอง เช่น K-Means Clustering",
      en: "Unsupervised Learning means there are no labels or 'answer keys' provided. The AI must independently discover hidden structures and similarities, like in K-Means Clustering."
    }
  },
  {
    q: {
      th: "7. ค่าความสัมพันธ์ (Correlation r) เป็น -0.9 แปลว่าอะไร?",
      en: "7. What does a Correlation (r) value of -0.9 mean?"
    },
    options: [
      { t: { th: "ข้อมูลแทบจะไม่มีความสัมพันธ์กันเลย", en: "The variables have almost no relationship." }, correct: false },
      { t: { th: "มีความสัมพันธ์เชิงลบอย่างแรง (ตัวนึงขึ้น อีกตัวจะลงหนักมาก)", en: "Strong negative correlation (As one goes up, the other goes down strongly)." }, correct: true },
      { t: { th: "โมเดลนี้ทายผิดพลาด 90%", en: "The model is 90% inaccurate." }, correct: false },
    ],
    explain: {
      th: "ค่า r อยู่ระหว่าง -1 ถึง 1. เครื่องหมายลบ (-) แปลว่าวิ่งสวนทางกัน ส่วนเลข 0.9 แปลว่ามันสัมพันธ์กันแบบแนบแน่นมากๆ (Strong)!",
      en: "The r value ranges from -1 to 1. The negative sign (-) means they move in opposite directions. 0.9 means this opposite relationship is very strong and predictable!"
    }
  },
  {
    q: {
      th: "8. ในการรัน Linear Regression เราแอบยัดตัวแปร 'สีเสื้อ' หวังจะให้โมเดลทาย 'ราคาบ้าน' ได้แม่นขึ้น ค่าสถิติใดที่จะบอกให้เรารู้ว่าตัวแปร 'สีเสื้อ' นั้นไร้สาระ (ไม่มีนัยสำคัญ)?",
      en: "8. In Linear Regression, we sneak in 'shirt color' to predict 'house prices'. Which statistic will immediately expose that 'shirt color' is useless?"
    },
    options: [
      { t: { th: "R-Square (ค่าต้องน้อยลง)", en: "R-Square (It will decrease)" }, correct: false },
      { t: { th: "P-value (ค่าจะพุ่งสูงปรี๊ด > 0.05)", en: "P-value (It will skyrocket > 0.05)" }, correct: true },
      { t: { th: "Intercept (ค่าจะติดลบ)", en: "Intercept (It will be negative)" }, correct: false },
    ],
    explain: {
      th: "P-value ใช้เช็ครายตัวแปร ถ้ายิ่งค่าเยอะกว่า 0.05 แปลว่าตัวแปรนี้ไม่น่าจะมีผลอะไรกับราคาบ้านเลย ควรโยนทิ้งไป (ส่วน R-Square ไม่มีทางลดลงเมื่อเพิ่มตัวแปร ต้องดู Adjusted R-Square ถึงจะลด)",
      en: "P-value checks each variable individually. If it's > 0.05, the variable is highly likely useless and should be discarded. (Note: standard R-Square never decreases when adding variables; you must check Adjusted R-Square)."
    }
  }
];

export default function Quiz_INT182_Class2() {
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
      <div id="quizContainer182_2">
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
      <p id="scoreText182_2">{score} / {quizData.length}</p>
    </>
  );
}
