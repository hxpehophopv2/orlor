import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { INT182 } from '../data/int182';
import { rich182 } from '../components/Gloss';
import { RowTally, MetricCalc, CostCompare, RocSweep, SplitMethods } from '../components/INT182Visuals';
import { formulas, costRows, choose, methods } from '../data/int182Tables';
import { Lightbulb, TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });
const link = { color: 'var(--orange-dark)' };

export default function INT182_Class7() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // underline each glossary term once per page
  const t = (a, b) => rich182(en ? a : b, en, seen);
  const { title, sections } = INT182[7];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const tip = (a, b) => (
    <div className="callout tip">
      {t(a, b)}
    </div>
  );
  const warn = (a, b, tag = ['Watch out', 'ระวัง']) => (
    <div className="callout warn">
      <span className="tag" style={iconRow}><TriangleAlert size={14} /> {t(tag[0], tag[1])}</span>
      {t(a, b)}
    </div>
  );





  return (
    <main className="int182-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 RECAP */}
      <section className="lesson" id="recap">
        {head(0)}
        <p>
          {t('Class 6 covered the confusion matrix, accuracy, recall, precision, and the train, validation and test split: ', 'คลาส 6 สอน confusion matrix, accuracy, recall, precision และการแบ่ง train, validation, test: ')}
          <Link to="/int182/class6" style={link}>{t('Class 6', 'คลาส 6')}</Link>
          {t('. Trees are in ', ' ส่วน tree อยู่ใน ')}
          <Link to="/int182/class3" style={link}>{t('Class 3', 'คลาส 3')}</Link>
          {t('. The slide tree walk-through is the same loop as any model:', ' ตัวอย่างเดินทางผ่าน tree ในสไลด์เป็นวงจรเดียวกับทุกโมเดล:')}
        </p>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>Induction</h4>
            <p>{t('Learn the model from the training set, where the class is known.', 'เรียนรู้โมเดลจากชุด train ที่รู้ class อยู่แล้ว')}</p>
          </div>
          <div className="compare-card">
            <h4>Deduction</h4>
            <p>{t('Apply the model to the test set and compare its answers with the real class. Every mismatch is an error.', 'นำโมเดลไปใช้กับชุด test แล้วเทียบคำตอบกับ class จริง ที่ไม่ตรงทุกตัวคือ error')}</p>
          </div>
        </div>
        <h3 className="sub-title">{t('Three questions about evaluation', 'สามคำถามของการประเมินผล')}</h3>
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card">
            <h4>1. {t('How good is one model?', 'โมเดลเดียวดีแค่ไหน')}</h4>
            <p>{t('Metrics from the confusion matrix.', 'ตัวชี้วัดจาก confusion matrix')}</p>
          </div>
          <div className="compare-card">
            <h4>2. {t('How reliable is that number?', 'ตัวเลขนั้นเชื่อถือได้แค่ไหน')}</h4>
            <p>{t('Guessing the class average is easier than guessing one student. One coin toss tells you little, 1,000 tosses tell you more.', 'ทายค่าเฉลี่ยทั้งห้องง่ายกว่าทายนักศึกษาคนเดียว โยนเหรียญหนึ่งครั้งบอกอะไรไม่ได้ โยน 1,000 ครั้งบอกได้มากกว่า')}</p>
          </div>
          <div className="compare-card">
            <h4>3. {t('Which model is better?', 'โมเดลไหนดีกว่า')}</h4>
            <p>{t('Compare models fairly: same data, less bias.', 'เทียบโมเดลให้ยุติธรรม: ข้อมูลเดียวกัน bias น้อย')}</p>
          </div>
        </div>
      </section>

      {/* 02 FITTING */}
      <section className="lesson" id="fitting">
        {head(1)}
        <p>{t('The lecturer\'s elephant. A model that only knows "an oval" is underfitted. A model that has memorized one photo is overfitted and fails on a white elephant, a baby elephant, or one seen from behind. You want the general outline.', 'ช้างของอาจารย์ โมเดลที่รู้แค่ "วงรี" คือ underfit โมเดลที่จำรูปเดียวมาคือ overfit และพลาดเมื่อเจอช้างเผือก ลูกช้าง หรือช้างที่เห็นจากด้านหลัง สิ่งที่ต้องการคือโครงร่างทั่วไป')}</p>
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card"><h4>Underfitted</h4><p>{t('Misses real patterns. "รู้ไม่พอ": too little data, or attributes unrelated to the class.', 'พลาดรูปแบบจริง "รู้ไม่พอ": ข้อมูลน้อยเกินไป หรือ attribute ไม่เกี่ยวกับ class')}</p></div>
          <div className="compare-card"><h4>Generalized</h4><p>{t('Captures the correlations in the training set and carries over to new data.', 'จับความสัมพันธ์ในชุด train ได้ และใช้ได้กับข้อมูลใหม่')}</p></div>
          <div className="compare-card"><h4>Overfitted</h4><p>{t('Memorizes the training set. Like cramming old exam papers: perfect on those, lost on new questions.', 'จำชุด train ไว้ เหมือนอ่านแต่ข้อสอบเก่า: ทำข้อเดิมได้เป๊ะ แต่เจอข้อใหม่แล้วไปไม่เป็น')}</p></div>
        </div>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card"><h4>{t('Noise', 'Noise')}</h4><p>{t('One noisy point can drag the decision boundary out of shape.', 'จุด noise จุดเดียวดึงเส้นแบ่งให้เพี้ยนได้')}</p></div>
          <div className="compare-card"><h4>{t('Too few examples', 'ตัวอย่างน้อยเกินไป')}</h4><p>{t('A region with few training records is predicted from unrelated records nearby.', 'บริเวณที่มี record น้อยจะถูกทำนายจาก record ที่ไม่เกี่ยวข้องรอบๆ')}</p></div>
        </div>
        <div className="callout tip">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> Occam's razor</span>
          {t('If two models perform about the same, keep the simpler one. A complex model is more likely to have fitted errors in the data by accident.', 'ถ้าสองโมเดลทำได้ใกล้เคียงกัน ให้เลือกตัวที่ง่ายกว่า โมเดลซับซ้อนมีโอกาสสูงกว่าที่จะไปจับ error ในข้อมูลโดยบังเอิญ')}
        </div>
      </section>

      {/* 03 METRICS */}
      <section className="lesson" id="metrics">
        {head(2)}
        <p>{t('The lecturer: if you cannot draw a confusion matrix in a data science interview, it will be hard. Predicted goes across the top, actual goes down the side. The four cells are a = TP, b = FN, c = FP, d = TN, and a + b + c + d is the size of the test set.', 'อาจารย์บอกว่า ถ้าวาด confusion matrix ในการสัมภาษณ์งาน data science ไม่ได้ จะลำบาก predicted อยู่ด้านบน actual อยู่ด้านข้าง สี่ช่องคือ a = TP, b = FN, c = FP, d = TN และ a + b + c + d คือขนาดของชุด test')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Metric', 'ตัวชี้วัด')}</th><th>{t('Formula', 'สูตร')}</th><th>{t('Reads', 'อ่านจาก')}</th></tr></thead>
            <tbody>
              {formulas.map(([n, f, a, b]) => (
                <tr key={n}><td><b>{n}</b></td><td><code>{f}</code></td><td>{t(a, b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{t('Ideal for every one of the rates is 1.0. For error rate, FPR and FNR the ideal is 0.', 'ค่าอัตราต่างๆ ที่ดีที่สุดคือ 1.0 ส่วน error rate, FPR และ FNR ที่ดีที่สุดคือ 0')}</p>
        <h3 className="sub-title">{t('Build a matrix from 12 rows', 'สร้าง matrix จาก 12 แถว')}</h3>
        <p>{t('The slide exercise. Each row has a predicted and an actual class. Add them one at a time. The answer is TP 4, FN 2, FP 2, TN 4, so accuracy is 8/12 and the error rate is 0.33.', 'โจทย์ในสไลด์ แต่ละแถวมี class ที่ทำนายและ class จริง เพิ่มทีละแถว คำตอบคือ TP 4, FN 2, FP 2, TN 4 จึงได้ accuracy 8/12 และ error rate 0.33')}</p>
        <RowTally en={en} />
        <h3 className="sub-title">{t('Every metric at once', 'ดูทุกตัวชี้วัดพร้อมกัน')}</h3>
        <p>{t('Type your own counts or load a preset. The cancer exercise is the second slide exercise: 90, 210, 140 and 9560.', 'ใส่ตัวเลขเอง หรือเลือกตัวอย่าง โจทย์มะเร็งคือแบบฝึกหัดที่สองในสไลด์: 90, 210, 140 และ 9560')}</p>
        <MetricCalc en={en} />
        <div className="callout">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('Other versions of F', 'F แบบอื่น')}</span>
          {t('F1 weights precision and recall equally. F2 weights recall more. F0.5 weights precision more. They come from the Class 6 slides.', 'F1 ให้น้ำหนัก precision กับ recall เท่ากัน F2 ให้น้ำหนัก recall มากกว่า F0.5 ให้น้ำหนัก precision มากกว่า มาจากสไลด์คลาส 6')}
        </div>
        {tip('With 3 classes the matrix has 9 cells. Accuracy is still the diagonal over the total. TP, TN, FP and FN are counted one class at a time.', 'เมื่อมี 3 class matrix จะมี 9 ช่อง accuracy ยังคือเส้นทแยงหารผลรวม ส่วน TP, TN, FP, FN นับทีละ class')}
      </section>

      {/* 04 ACCURACY TRAP */}
      <section className="lesson" id="accuracy-trap">
        {head(3)}
        <p>{t('Take 9,990 examples of class 0 and 10 of class 1. A model that answers "class 0" every time scores 99.9% accuracy and finds none of the class 1 cases. Choose "Always negative" in the calculator above to see recall drop to 0.', 'สมมติมี class 0 อยู่ 9,990 ตัวและ class 1 อยู่ 10 ตัว โมเดลที่ตอบ "class 0" ทุกครั้งได้ accuracy 99.9% แต่หา class 1 ไม่เจอเลย เลือก "ทายลบทุกตัว" ในเครื่องคิดเลขด้านบนเพื่อดู recall ที่ตกเป็น 0')}</p>
        {warn('Accuracy assumes every kind of error costs the same and that the classes are balanced. With class imbalance it hides a useless model.', 'accuracy สมมติว่า error ทุกแบบราคาเท่ากันและ class สมดุลกัน เมื่อ class ไม่สมดุล มันจะซ่อนโมเดลที่ใช้ไม่ได้ไว้', ['Accuracy trap', 'กับดัก accuracy'])}
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card">
            <h4>{t('Starbucks', 'Starbucks')}</h4>
            <p>{t('80 to 90% of customers order coffee. A model with 87% accuracy beats nothing: the barista could guess that.', 'ลูกค้า 80 ถึง 90% สั่งกาแฟ โมเดลที่ได้ accuracy 87% ไม่ได้เก่งอะไร บาริสต้าก็เดาได้เอง')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Know the baseline', 'รู้ baseline')}</h4>
            <p>{t('Printed digit OCR is already above 98%, so a first model at 91% is weak. Diabetic retina images sit near 98%, so 85% is far behind.', 'OCR ตัวเลขพิมพ์ได้เกิน 98% อยู่แล้ว โมเดลแรกที่ 91% จึงอ่อน ภาพจอประสาทตาเบาหวานอยู่ราว 98% ดังนั้น 85% ตามหลังมาก')}</p>
          </div>
          <div className="compare-card">
            <h4>State of the art</h4>
            <p>{t('Look up the best published result first. If it is 90% and you reach 80%, that is not bad. It is room to improve.', 'หาผลดีที่สุดที่เคยตีพิมพ์ก่อน ถ้าอยู่ที่ 90% แล้วเราได้ 80% ก็ไม่แย่ แค่ยังมีที่ให้พัฒนา')}</p>
          </div>
        </div>
      </section>

      {/* 05 COST */}
      <section className="lesson" id="cost">
        {head(4)}
        <p>{t('A false positive and a false negative rarely cost the same. The lecturer\'s examples:', 'false positive กับ false negative แทบไม่เคยราคาเท่ากัน ตัวอย่างของอาจารย์:')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Case', 'กรณี')}</th><th>{t('A false positive costs', 'FP เสียอะไร')}</th><th>{t('A false negative costs', 'FN เสียอะไร')}</th></tr></thead>
            <tbody>
              {costRows.map(([n, a, b, n2, a2, b2]) => (
                <tr key={n}><td><b>{t(n, n2)}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        {tip('Too many false alarms and people stop reacting. In the bank-robbery films, the police stop coming after enough false alarms.', 'false alarm มากเกินไปจะทำให้คนเลิกสนใจ ในหนังปล้นธนาคาร ตำรวจเลิกมาเมื่อแจ้งเตือนผิดบ่อยๆ')}
        <h3 className="sub-title">{t('M1 against M2', 'M1 เทียบ M2')}</h3>
        <p>{t('The cost matrix on the slide: TP = -1 (a profit), FN = 100, FP = 1, TN = 0. Both models were tested on 500 cases. M2 has the higher accuracy, but M1 has the lower cost. Move the FN cost to see where that flips.', 'cost matrix ในสไลด์: TP = -1 (กำไร), FN = 100, FP = 1, TN = 0 ทั้งสองโมเดลทดสอบกับ 500 เคส M2 มี accuracy สูงกว่า แต่ M1 ต้นทุนต่ำกว่า ลองขยับต้นทุน FN เพื่อดูว่าผลกลับตรงไหน')}</p>
        <CostCompare en={en} />
        {warn('Only compare models on the same total of test cases. The lecturer rejects project reports where the totals differ, and says to check the slide numbers yourself.', 'เทียบโมเดลได้เฉพาะเมื่อจำนวนเคส test รวมเท่ากัน อาจารย์ไม่รับรายงานโปรเจกต์ที่ยอดรวมไม่เท่ากัน และบอกให้ตรวจตัวเลขในสไลด์เองด้วย')}
      </section>

      {/* 06 CHOOSE */}
      <section className="lesson" id="choose">
        {head(5)}
        <p>{t('No metric wins everywhere. Decide with the person who will use the model.', 'ไม่มีตัวชี้วัดไหนดีที่สุดทุกงาน ให้ตัดสินใจร่วมกับคนที่จะใช้โมเดล')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Metric', 'ตัวชี้วัด')}</th><th>{t('Best when', 'ใช้เมื่อ')}</th><th>{t('Cost focus', 'โฟกัสต้นทุน')}</th><th>{t('Example', 'ตัวอย่าง')}</th></tr></thead>
            <tbody>
              {choose.map(([n, a, b, c, a2, b2, c2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td><td>{t(c, c2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 07 ROC */}
      <section className="lesson" id="roc">
        {head(6)}
        <p>{t('ROC comes from radar in World War II. Set the radar too sensitive and a flock of birds looks like an enemy plane (a false positive). Set it too dull and you get Pearl Harbor (a false negative). The curve plots the true positive rate against the false positive rate as the threshold moves.', 'ROC มาจากเรดาร์ในสงครามโลกครั้งที่สอง ตั้งเรดาร์ไวเกินไป ฝูงนกจะดูเหมือนเครื่องบินข้าศึก (false positive) ตั้งให้ทื่อเกินไปก็จะเกิดเหตุการณ์แบบเพิร์ลฮาร์เบอร์ (false negative) เส้นโค้งนี้พล็อต true positive rate เทียบกับ false positive rate เมื่อขยับ threshold')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>(FPR, TPR)</th><th>{t('Means', 'ความหมาย')}</th></tr></thead>
            <tbody>
              <tr><td><code>(0, 0)</code></td><td>{t('Call everything negative.', 'ตอบ negative ทั้งหมด')}</td></tr>
              <tr><td><code>(1, 1)</code></td><td>{t('Call everything positive.', 'ตอบ positive ทั้งหมด')}</td></tr>
              <tr><td><code>(0, 1)</code></td><td>{t('Ideal: no false alarms, no misses.', 'ดีที่สุด: ไม่มี false alarm ไม่มีที่พลาด')}</td></tr>
              <tr><td>{t('Diagonal', 'เส้นทแยง')}</td><td>{t('Random guessing, like flipping a fair coin.', 'การเดามั่ว เหมือนโยนเหรียญที่ยุติธรรม')}</td></tr>
              <tr><td>{t('Below the diagonal', 'ใต้เส้นทแยง')}</td><td>{t('The prediction is the opposite of the truth.', 'คำทำนายตรงข้ามกับความจริง')}</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="sub-title">{t('Sweep the net', 'ขยับแห')}</h3>
        <p>{t('The same toy fish pond from Class 6. Each net strictness gives one point on the curve. Switch to the reversed model to see AUC fall below 0.5.', 'บ่อปลาจำลองเดียวกับคลาส 6 ความเข้มของแหแต่ละค่าให้หนึ่งจุดบนเส้นโค้ง สลับไปโมเดลที่กลับด้านเพื่อดู AUC ที่ต่ำกว่า 0.5')}</p>
        <RocSweep en={en} />
        <h3 className="sub-title">{t('Comparing models with AUC', 'เทียบโมเดลด้วย AUC')}</h3>
        <p>{t('Often no model wins at every point: M1 is better at a small FPR and M2 at a large one. So compare the area under each curve (AUC) instead of one spot.', 'บ่อยครั้งไม่มีโมเดลไหนชนะทุกจุด M1 ดีกว่าเมื่อ FPR ต่ำ ส่วน M2 ดีกว่าเมื่อ FPR สูง จึงให้เทียบพื้นที่ใต้เส้นโค้ง (AUC) แทนการดูจุดเดียว')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>AUC</th><th>{t('Meaning', 'ความหมาย')}</th></tr></thead>
            <tbody>
              <tr><td><code>1.0</code></td><td>{t('Perfect classifier.', 'classifier สมบูรณ์')}</td></tr>
              <tr><td><code>0.9 to 1.0 / 0.8 to 0.9 / 0.7 to 0.8 / 0.6 to 0.7 / 0.5 to 0.6</code></td><td>{t('Excellent / good / fair / poor / failed (the grades on the Class 6 slides).', 'ดีเยี่ยม / ดี / พอใช้ / แย่ / ล้มเหลว (เกรดจากสไลด์คลาส 6)')}</td></tr>
              <tr><td><code>0.5</code></td><td>{t('Random guessing.', 'เดามั่ว')}</td></tr>
              <tr><td><code>&lt; 0.5</code></td><td>{t('The model predicts the reverse. Check for a bug, a bad parameter, or swapped attributes.', 'โมเดลทำนายตรงข้าม ให้ตรวจหา bug, parameter ที่ผิด หรือ attribute ที่สลับกัน')}</td></tr>
            </tbody>
          </table>
        </div>
        {tip('"Can AUC be below 0.5?" is a likely exam question. Yes, and it means the model is reversed.', '"AUC ต่ำกว่า 0.5 ได้ไหม" เป็นคำถามที่น่าจะออกสอบ ได้ และหมายถึงโมเดลกลับด้าน')}
      </section>

      {/* 08 ESTIMATION */}
      <section className="lesson" id="estimation">
        {head(7)}
        <p>{t('A score depends on more than the algorithm: the class mix, the cost of errors, and the size of the training and test sets. A small sample gives a biased and noisy estimate. Repeat as much as your time and cloud budget allow.', 'คะแนนขึ้นกับมากกว่าอัลกอริทึม คือสัดส่วน class, ต้นทุนของ error และขนาดของชุด train กับ test ตัวอย่างน้อยให้ค่าประมาณที่เอนเอียงและแกว่ง ให้ทำซ้ำเท่าที่เวลาและงบ cloud อำนวย')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Method', 'วิธี')}</th><th>{t('How', 'ทำอย่างไร')}</th></tr></thead>
            <tbody>
              {methods.map(([n, a, b]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="sub-title">{t('The 12-row exercise', 'โจทย์ 12 แถว')}</h3>
        <p>{t('The third slide exercise. Twelve rows, six Yes and six No. Pick a method and step through its rounds to see which rows train and which test.', 'แบบฝึกหัดที่สามในสไลด์ สิบสองแถว Yes หกและ No หก เลือกวิธีแล้วไล่ดูทีละรอบว่าแถวไหน train แถวไหน test')}</p>
        <SplitMethods en={en} />
        <div className="callout tip">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('Lecturer\'s recipe', 'สูตรของอาจารย์')}</span>
          {t('Use stratified 10-fold cross-validation, report ROC and AUC, and add the cost matrix when errors have a price. Tools such as Weka, KNIME and RapidMiner offer 10-fold as an option, and "stratify" is one tick box.', 'ใช้ stratified 10-fold cross-validation รายงาน ROC และ AUC และเพิ่ม cost matrix เมื่อ error มีราคา เครื่องมืออย่าง Weka, KNIME และ RapidMiner มีตัวเลือก 10-fold และ "stratify" เป็นแค่ช่องติ๊กเดียว')}
        </div>
        <p>{t('A learning curve shows how accuracy changes as the sample grows. It helps you see whether more data would help.', 'learning curve แสดงว่า accuracy เปลี่ยนอย่างไรเมื่อตัวอย่างเพิ่มขึ้น ช่วยดูว่าการมีข้อมูลเพิ่มจะช่วยหรือไม่')}</p>
      </section>

      {/* 09 EXAM */}
      <section className="lesson" id="exam">
        {head(8)}
        <div className="callout">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('From the lecturer', 'จากอาจารย์')}</span>
          <ul>
            <li>{t('The final exam is multiple choice. You may bring one A4 sheet, both sides, printed or handwritten, made by yourself. Put your name and ID on it and hand it in with the exam.', 'ข้อสอบปลายภาคเป็นปรนัย เอากระดาษ A4 ได้หนึ่งแผ่น สองหน้า พิมพ์หรือเขียนมือก็ได้ ต้องทำเอง ใส่ชื่อและรหัสนักศึกษา แล้วส่งพร้อมข้อสอบ')}</li>
            <li>
              {t('A basic or scientific calculator and a printed English dictionary are allowed. No phones. Formulas are not memorized: build the sheet while you study. ', 'ใช้เครื่องคิดเลขธรรมดาหรือวิทยาศาสตร์และพจนานุกรมอังกฤษแบบพิมพ์ได้ ห้ามใช้โทรศัพท์ ไม่ต้องท่องสูตร ให้ทำแผ่นสรุปไปพร้อมกับการเรียน ')}
              <Link to="/int182/cheatsheet" style={link}>{t('The cheat sheet', 'หน้าสรุปสำหรับสอบ')}</Link>
              {t(' has the tables and formulas.', ' มีตารางและสูตรไว้ให้')}
            </li>
            <li>{t('Be able to draw a confusion matrix and compute accuracy, error rate, specificity, precision, recall and F1 from it.', 'ต้องวาด confusion matrix และคำนวณ accuracy, error rate, specificity, precision, recall และ F1 จากมันได้')}</li>
            <li>{t('Know why accuracy fails on imbalanced data, and that AUC can be below 0.5.', 'รู้ว่าทำไม accuracy ใช้ไม่ได้กับข้อมูลไม่สมดุล และ AUC ต่ำกว่า 0.5 ได้')}</li>
            <li>{t('Homework: compute the metrics from the confusion matrices on the slides. Practice only, nothing to submit.', 'การบ้าน: คำนวณตัวชี้วัดจาก confusion matrix ในสไลด์ เป็นการฝึก ไม่ต้องส่ง')}</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
