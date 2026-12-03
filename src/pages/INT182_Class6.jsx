import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { INT182 } from '../data/int182';
import { rich182 } from '../components/Gloss';
import { KnnVote, GiniSplit, GolfBayes, SigmoidClick, SvmMargin, KFoldStepper, FishPond } from '../components/INT182Visuals';
import { distances, compare, fit } from '../data/int182Tables';
import { Lightbulb, TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });

export default function INT182_Class6() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // underline each glossary term once per page
  const t = (a, b) => rich182(en ? a : b, en, seen);
  const { title, sections } = INT182[6];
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

      {/* 01 OVERVIEW */}
      <section className="lesson" id="overview">
        {head(0)}
        <p>{t('Classification puts each data point into one of a fixed set of classes. The lecturer\'s picture: you can judge a person by the people around them.', 'classification คือการจัดข้อมูลแต่ละตัวเข้า class ที่กำหนดไว้ ภาพที่อาจารย์ใช้: ดูว่าคนคนหนึ่งเป็นแบบไหนได้จากคนรอบตัว')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>Classification</th><th>Regression</th></tr></thead>
            <tbody>
              <tr><td><b>{t('Target y', 'Target y')}</b></td><td>{t('A class label (a category)', 'class label (หมวดหมู่)')}</td><td>{t('A number', 'ตัวเลข')}</td></tr>
              <tr><td><b>{t('Example', 'ตัวอย่าง')}</b></td><td>{t('Spam or not spam', 'สแปมหรือไม่')}</td><td>{t('A house price', 'ราคาบ้าน')}</td></tr>
              <tr><td><b>{t('Needs', 'ต้องมี')}</b></td><td colSpan="2">{t('Training data with the answer attached (supervised)', 'ข้อมูล train ที่มีคำตอบแนบมา (supervised)')}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="compare-grid" style={grid(250)}>
          <div className="compare-card">
            <h4>Parametric</h4>
            <p>{t('Naive Bayes, logistic regression, SVM. Assume a formula, then learn its numbers.', 'Naive Bayes, logistic regression, SVM สมมติสูตรไว้ แล้วเรียนรู้ตัวเลขในสูตร')}</p>
          </div>
          <div className="compare-card">
            <h4>Non-parametric</h4>
            <p>{t('KNN and decision trees. No formula. The model follows the data.', 'KNN และ decision tree ไม่มีสูตร โมเดลตามข้อมูลเอง')}</p>
          </div>
        </div>
        <p>{t('Where it shows up: telling flower types apart from a photo, a bank app asking for a face scan on a large transfer, catching scams from text or voice, spotting tumors in scans.', 'ใช้ที่ไหน: แยกชนิดดอกไม้จากรูป แอปธนาคารขอสแกนหน้าเมื่อโอนเงินก้อนใหญ่ จับมิจฉาชีพจากข้อความหรือเสียง หาเนื้องอกในภาพสแกน')}</p>
      </section>

      {/* 02 KNN */}
      <section className="lesson" id="knn">
        {head(1)}
        <p>{t('A new person walks into the room. Look at the K people closest to them and go with the majority. That is KNN. It also does regression: average the neighbors\' values instead of voting.', 'มีคนใหม่เดินเข้ามาในห้อง ดูคนที่ใกล้ที่สุด K คนแล้วเอาเสียงข้างมาก นี่คือ KNN ใช้ทำ regression ได้ด้วย โดยเฉลี่ยค่าของเพื่อนบ้านแทนการโหวต')}</p>
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card">
            <h4>K</h4>
            <p>{t('A hyperparameter: you set it before training. Pick an odd number such as 3, 5 or 7 so the vote cannot tie.', 'เป็น hyperparameter ที่เราตั้งก่อน train เลือกเลขคี่ เช่น 3, 5, 7 เพื่อให้โหวตไม่เสมอ')}</p>
          </div>
          <div className="compare-card">
            <h4>Lazy learning</h4>
            <p>{t('No real training, it just stores the data. Every prediction measures the distance to every stored point, so big data is slow.', 'แทบไม่ train เก็บข้อมูลไว้เฉยๆ ทุกครั้งที่ทำนายต้องวัดระยะถึงทุกจุด ข้อมูลใหญ่จึงช้า')}</p>
          </div>
        </div>
        <h3 className="sub-title">{t('The slide example', 'ตัวอย่างในสไลด์')}</h3>
        <p>{t('Six people with age, income and whether they like sports. Person X is age 28, income 35k. With K = 3 the nearest are E, A and D, all Yes. Move X and change K.', 'คนหกคนพร้อมอายุ รายได้ และชอบกีฬาหรือไม่ คน X อายุ 28 รายได้ 35k เมื่อ K = 3 ใกล้สุดคือ E, A, D ซึ่งเป็น Yes ทั้งหมด ลองขยับ X และเปลี่ยน K')}</p>
        <KnnVote en={en} />
        <h3 className="sub-title">{t('Which distance', 'เลือกระยะแบบไหน')}</h3>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Distance', 'ระยะ')}</th><th>{t('Measures', 'วัดอะไร')}</th><th>{t('Use when', 'ใช้เมื่อ')}</th></tr></thead>
            <tbody>
              {distances.map(([n, a, b, c, d]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, c)}</td><td>{t(b, d)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        {warn('Normalize the numbers first. A feature with big values, like income, swamps one with small values, like age, and decides the distance alone. Turn categories into dummy variables too.', 'normalize ตัวเลขก่อนเสมอ feature ที่ค่ามาก เช่น รายได้ จะกลบ feature ที่ค่าน้อย เช่น อายุ และกำหนดระยะแต่ผู้เดียว ข้อมูลหมวดหมู่ก็ต้องแปลงเป็น dummy variable ด้วย')}
      </section>

      {/* 03 TREE */}
      <section className="lesson" id="tree">
        {head(2)}
        <p>
          {t('Tree basics (root, splits, entropy, information gain) are in ', 'พื้นฐาน tree (root, split, entropy, information gain) อยู่ใน ')}
          <Link to="/int182/class3" style={{ color: 'var(--orange-dark)' }}>{t('Class 3', 'คลาส 3')}</Link>
          {t('. Today adds a second way to score a split: Gini.', ' วันนี้เพิ่มวิธีให้คะแนน split อีกแบบ คือ Gini')}
        </p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>Entropy</th><th>Gini</th></tr></thead>
            <tbody>
              <tr><td><b>{t('Formula', 'สูตร')}</b></td><td><code>-Σ p log₂ p</code></td><td><code>1 - Σ p²</code></td></tr>
              <tr><td><b>{t('Two classes', 'สอง class')}</b></td><td>0 to 1</td><td>0 to 0.5</td></tr>
              <tr><td><b>{t('Pure group', 'กลุ่มบริสุทธิ์')}</b></td><td>0</td><td>0</td></tr>
              <tr><td><b>{t('Picks', 'เลือก')}</b></td><td colSpan="2">{t('Usually the same split. The tree takes the lowest weighted impurity.', 'มักได้ split เดียวกัน tree เลือกตัวที่ impurity เฉลี่ยถ่วงน้ำหนักต่ำสุด')}</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="sub-title">{t('The house price split', 'split ราคาบ้าน')}</h3>
        <p>{t('10 houses, 5 High and 5 Low. Split by neighborhood. The slide has 4 High in the Good group, giving 0.32 for each branch and 0.32 weighted. Drag to see the other splits.', 'บ้าน 10 หลัง High 5 Low 5 แบ่งตามย่าน ในสไลด์ย่าน Good มี High 4 หลัง ได้ 0.32 ทั้งสองฝั่งและเฉลี่ยถ่วงน้ำหนัก 0.32 ลองลากดูการแบ่งแบบอื่น')}</p>
        <GiniSplit en={en} />
      </section>

      {/* 04 NAIVE BAYES */}
      <section className="lesson" id="naive-bayes">
        {head(3)}
        <p>{t('"Naive" means it assumes every feature is independent of the others. It treats humidity and air pressure as unrelated even when they are not. That turns the math into a plain product.', '"Naive" แปลว่าไร้เดียงสา คือสมมติว่าทุก feature เป็นอิสระต่อกัน เช่น ถือว่าความชื้นกับความกดอากาศไม่เกี่ยวกัน แม้จริงๆ จะเกี่ยว ทำให้คณิตศาสตร์เหลือแค่การคูณ')}</p>
        <div className="tbl-wrap">
          <table>
            <tbody>
              <tr><td><code>P(A | B) = P(A ∩ B) / P(B)</code></td><td>{t('Chance of A once B is known.', 'โอกาสของ A เมื่อรู้ B แล้ว')}</td></tr>
              <tr><td><code>P(C | X) ∝ P(C) × P(x₁|C) × P(x₂|C) × …</code></td><td>{t('prior × likelihoods = score for class C. Compare the scores.', 'prior × likelihood = คะแนนของ class C แล้วเทียบคะแนน')}</td></tr>
            </tbody>
          </table>
        </div>
        {tip('Spam filters count words like "money", "free" and "get rich quick". If P(ham) = 0.6 and P(spam) = 0.4, the email is ham. The larger one wins. It does not have to reach 1.0.', 'ตัวกรองสแปมนับคำอย่าง "money", "free", "get rich quick" ถ้า P(ham) = 0.6 และ P(spam) = 0.4 อีเมลนั้นคือ ham ฝั่งที่มากกว่าชนะ ไม่จำเป็นต้องถึง 1.0')}
        <h3 className="sub-title">{t('Play golf', 'เล่นกอล์ฟไหม')}</h3>
        <p>{t('The slide table has 14 days. The slide asks about Rainy, Cool, High, Windy True. The answer is No: 0.02057 against 0.00529.', 'ตารางในสไลด์มี 14 วัน คำถามในสไลด์คือ Rainy, Cool, High, Windy True คำตอบคือ No: 0.02057 เทียบกับ 0.00529')}</p>
        <GolfBayes en={en} />
      </section>

      {/* 05 LOGISTIC */}
      <section className="lesson" id="logistic">
        {head(4)}
        {warn('Despite the name, logistic regression is classification. It borrows the linear equation from regression and passes the result through a sigmoid.', 'แม้ชื่อจะมี regression แต่ logistic regression คือ classification มันยืมสมการเส้นตรงจาก regression มาแล้วส่งผลผ่าน sigmoid', ['Name trap', 'ชื่อหลอก'])}
        <div className="tbl-wrap">
          <table>
            <tbody>
              <tr><td><code>P(click) = 1 / (1 + e^-(β₀ + β₁ × time))</code></td><td>{t('The S-curve. Output is between 0 and 1.', 'เส้นโค้ง S ผลลัพธ์อยู่ระหว่าง 0 ถึง 1')}</td></tr>
              <tr><td><code>P &gt; 0.5 → Yes, P &lt; 0.5 → No</code></td><td>{t('The threshold turns a probability into a label.', 'threshold เปลี่ยนความน่าจะเป็นเป็น label')}</td></tr>
            </tbody>
          </table>
        </div>
        <p>{t('Training finds the best β values. Categorical features must become numbers first (one-hot encoding).', 'การ train คือหาค่า β ที่ดีที่สุด feature แบบหมวดหมู่ต้องแปลงเป็นตัวเลขก่อน (one-hot encoding)')}</p>
        <h3 className="sub-title">{t('Website clicks', 'การคลิกบนเว็บ')}</h3>
        <SigmoidClick en={en} />
        {tip('If your project does classification, compare logistic regression against decision tree, random forest and KNN, as research papers do.', 'ถ้าโปรเจกต์ทำ classification ให้เทียบ logistic regression กับ decision tree, random forest และ KNN เหมือนที่งานวิจัยทำ')}
      </section>

      {/* 06 SVM */}
      <section className="lesson" id="svm">
        {head(5)}
        <p>{t('Find the line (or plane, or hyperplane) that splits two classes with the widest gap. Picture cutting the classroom in half with a flat board that cannot bend. For more than two classes, repeat it two at a time.', 'หาเส้น (หรือระนาบ หรือ hyperplane) ที่แบ่งสอง class ด้วยช่องว่างกว้างสุด ลองนึกถึงการแบ่งห้องเรียนด้วยแผ่นกระดานแบนที่โค้งไม่ได้ ถ้ามีมากกว่าสอง class ก็ทำซ้ำทีละคู่')}</p>
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card"><h4>Hyperplane</h4><p>{t('One dimension lower than the data: a line in 2D, a plane in 3D. "Hyper" means beyond, as in hyperparameter.', 'ต่ำกว่าข้อมูลหนึ่งมิติ: เส้นใน 2D ระนาบใน 3D "Hyper" แปลว่าเหนือ เหมือนใน hyperparameter')}</p></div>
          <div className="compare-card"><h4>Support vector</h4><p>{t('The points on the margin. They hold the separator in place.', 'จุดที่อยู่บน margin เป็นตัวยึดเส้นแบ่งไว้')}</p></div>
          <div className="compare-card"><h4>Kernel trick</h4><p>{t('If no flat cut works, lift the points up a dimension first.', 'ถ้าตัดแบนไม่ได้ ให้ยกจุดขึ้นไปหนึ่งมิติก่อน')}</p></div>
        </div>
        <SvmMargin en={en} />
        <p>{t('SVC does classification. SVR does regression.', 'SVC ใช้ทำ classification ส่วน SVR ใช้ทำ regression')}</p>
      </section>

      {/* 07 COMPARE */}
      <section className="lesson" id="compare">
        {head(6)}
        <p>{t('The memorization table. Pros and cons are from the slides.', 'ตารางสำหรับท่องจำ ข้อดีข้อเสียมาจากสไลด์')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Decides by', 'ตัดสินจาก')}</th><th>{t('Type', 'ประเภท')}</th><th>{t('Pros', 'ข้อดี')}</th><th>{t('Cons', 'ข้อเสีย')}</th></tr></thead>
            <tbody>
              {compare.map(([n, a, b, c, d, a2, b2, c2, d2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td><td>{t(c, c2)}</td><td>{t(d, d2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 08 MULTICLASS */}
      <section className="lesson" id="multiclass">
        {head(7)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>Binary</th><th>Multi-class</th><th>Multi-label</th></tr></thead>
            <tbody>
              <tr><td><b>{t('Classes', 'class')}</b></td><td>{t('2', '2')}</td><td>{t('More than 2', 'มากกว่า 2')}</td><td>{t('Any number', 'กี่ตัวก็ได้')}</td></tr>
              <tr><td><b>{t('Labels per item', 'label ต่อชิ้น')}</b></td><td>{t('Exactly 1', 'พอดี 1')}</td><td>{t('Exactly 1', 'พอดี 1')}</td><td>{t('0 or more', '0 ตัวขึ้นไป')}</td></tr>
              <tr><td><b>{t('Example', 'ตัวอย่าง')}</b></td><td>{t('Spam or not', 'สแปมหรือไม่')}</td><td>{t('Bird, cat or dog (like a multiple-choice question)', 'นก แมว หรือหมา (เหมือนข้อสอบปรนัย)')}</td><td>{t('One photo tagged animal, sky and grass', 'รูปเดียวติด animal, sky และ grass')}</td></tr>
            </tbody>
          </table>
        </div>
        <p>{t('A binary model can solve a multi-class problem. Split it into several binary problems, in one of two ways. With red, green, blue and yellow:', 'โมเดล binary แก้ปัญหา multi-class ได้ โดยแตกเป็นหลายปัญหา binary มีสองวิธี ตัวอย่างสี red, green, blue, yellow:')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>OvR</th><th>OvO</th></tr></thead>
            <tbody>
              <tr><td><b>{t('Models', 'จำนวนโมเดล')}</b></td><td>{t('4: red vs the rest, green vs the rest, …', '4: red vs ที่เหลือ, green vs ที่เหลือ …')}</td><td>{t('6 pairs: R-B, R-G, R-Y, B-G, B-Y, G-Y', '6 คู่: R-B, R-G, R-Y, B-G, B-Y, G-Y')}</td></tr>
              <tr><td><b>{t('Decision', 'ตัดสินอย่างไร')}</b></td><td>{t('The most confident model wins', 'โมเดลที่มั่นใจสุดชนะ')}</td><td>{t('Most votes wins', 'โหวตมากสุดชนะ')}</td></tr>
              <tr><td><b>{t('Often with', 'มักใช้กับ')}</b></td><td>{t('Logistic regression', 'Logistic regression')}</td><td>SVM</td></tr>
            </tbody>
          </table>
        </div>
        {tip('OvO tally from the lecture: the six winners are blue, red, yellow, blue, yellow, yellow. That is yellow 3, blue 2, red 1, so yellow wins. Pairs grow fast: 4 classes give 6 models, C(4,2).', 'ตัวอย่างนับโหวต OvO จากอาจารย์: ผู้ชนะหกคู่คือ blue, red, yellow, blue, yellow, yellow ได้ yellow 3, blue 2, red 1 จึงตอบ yellow จำนวนคู่โตเร็ว: 4 class ได้ 6 โมเดล คือ C(4,2)')}
      </section>

      {/* 09 SPLITS */}
      <section className="lesson" id="splits">
        {head(8)}
        <p>{t('Never score a model on the data it learned from. Split the data first.', 'อย่าวัดคะแนนโมเดลด้วยข้อมูลที่มันเรียนรู้มาแล้ว ให้แบ่งข้อมูลก่อน')}</p>
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card"><h4>Train 70%</h4><p>{t('The model fits and learns from this.', 'โมเดลเรียนรู้จากส่วนนี้')}</p></div>
          <div className="compare-card"><h4>Validation 10%</h4><p>{t('Tune hyperparameters here. The model sees it but does not learn from it. Repeat train and validate until the validation loss stops improving.', 'ปรับ hyperparameter ที่นี่ โมเดลเห็นแต่ไม่เรียนรู้ ทำซ้ำ train และ validate จนกว่า validation loss จะไม่ดีขึ้น')}</p></div>
          <div className="compare-card"><h4>Test 20%</h4><p>{t('Run once, at the very end, for the final score. With millions of rows, 5% is enough.', 'ใช้ครั้งเดียวตอนท้ายสุดเพื่อคะแนนสุดท้าย ถ้ามีข้อมูลเป็นล้านแถว 5% ก็พอ')}</p></div>
        </div>
        <h3 className="sub-title">{t('5-fold cross-validation', '5-fold cross-validation')}</h3>
        <p>{t('A single split wastes data and can mislead. K-fold lets every row be in both training and validation. K is usually 5 or 10. Hold out the 20% test first, then rotate the rest.', 'แบ่งครั้งเดียวสิ้นเปลืองข้อมูลและอาจหลอกตา K-fold ทำให้ทุกแถวได้อยู่ทั้งใน train และ validation K มักเป็น 5 หรือ 10 กันส่วน test 20% ไว้ก่อน แล้วหมุนส่วนที่เหลือ')}</p>
        <KFoldStepper en={en} />
        <h3 className="sub-title">{t('Underfit, best fit, overfit', 'Underfit, best fit, overfit')}</h3>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Train error', 'error ตอน train')}</th><th>{t('Test error', 'error ตอน test')}</th><th>{t('Also called', 'เรียกอีกอย่าง')}</th><th>{t('Meaning', 'ความหมาย')}</th></tr></thead>
            <tbody>
              {fit.map(([n, a, b, , d, a2, b2, c2, d2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td><td>{c2 || '-'}</td><td>{t(d, d2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{t('Overfitting is a shirt tailored to one thin person. It fits them perfectly and nobody else.', 'overfit เหมือนเสื้อที่ตัดให้คนผอมคนเดียว ใส่พอดีกับเขาคนเดียว คนอื่นใส่ไม่ได้')}</p>
      </section>

      {/* 10 CONFUSION */}
      <section className="lesson" id="confusion">
        {head(9)}
        <p>{t('It is called a confusion matrix because it shows where the model gets confused. Rows are the real class, columns are the prediction. A heavy diagonal is good.', 'เรียกว่า confusion matrix เพราะแสดงว่าโมเดลสับสนตรงไหน แถวคือ class จริง คอลัมน์คือที่ทำนาย ยิ่งเส้นทแยงมากยิ่งดี')}</p>
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card"><h4>TP</h4><p>{t('Has COVID, the machine says COVID.', 'ติด COVID เครื่องบอกว่าติด')}</p></div>
          <div className="compare-card"><h4>FN</h4><p>{t('Has COVID, the machine says healthy.', 'ติด COVID เครื่องบอกว่าไม่ติด')}</p></div>
          <div className="compare-card"><h4>FP</h4><p>{t('A healthy friend with a fever, the doctor says COVID.', 'เพื่อนที่ไม่ติดแต่มีไข้ หมอบอกว่าติด')}</p></div>
          <div className="compare-card"><h4>TN</h4><p>{t('Healthy, told healthy.', 'ไม่ติด และถูกบอกว่าไม่ติด')}</p></div>
        </div>
        {tip('Read the name backwards. The second word is what the model predicted (Positive or Negative). The first word says whether that prediction was right (True) or wrong (False).', 'อ่านชื่อจากหลังมาหน้า คำหลังคือสิ่งที่โมเดลทำนาย (Positive หรือ Negative) คำหน้าบอกว่าทำนายถูก (True) หรือผิด (False)')}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Metric', 'ตัวชี้วัด')}</th><th>{t('Formula', 'สูตร')}</th><th>{t('Plain meaning', 'ความหมาย')}</th></tr></thead>
            <tbody>
              <tr><td><b>Accuracy</b></td><td><code>(TP + TN) / all</code></td><td>{t('The diagonal over the total.', 'เส้นทแยงหารผลรวมทั้งหมด')}</td></tr>
              <tr><td><b>Recall</b></td><td><code>TP / (TP + FN)</code></td><td>{t('Of all the real fish, how many did the net catch. Like a car recall: call back every defective car.', 'ปลาจริงทั้งหมด แหจับได้กี่ตัว เหมือน recall รถ: เรียกคืนรถที่บกพร่องให้ครบ')}</td></tr>
              <tr><td><b>Precision</b></td><td><code>TP / (TP + FP)</code></td><td>{t('Of everything in the net, how much is really fish. Bottles that look like fish are the FP.', 'ของทั้งหมดในแห เป็นปลาจริงเท่าไร ขวดที่ดูเหมือนปลาคือ FP')}</td></tr>
            </tbody>
          </table>
        </div>
        <h3 className="sub-title">{t('The fish pond', 'บ่อปลา')}</h3>
        <p>{t('Widen the net and recall rises, but bottles slip in and precision falls. Tighten it and the reverse happens. This toy pond has 8 fish and 8 bottles.', 'ขยายแห recall จะสูงขึ้น แต่ขวดก็เข้ามาปนและ precision ลดลง ขยับให้แคบลงก็กลับกัน บ่อจำลองนี้มีปลา 8 ตัวและขวด 8 ใบ')}</p>
        <FishPond en={en} />
        <p>
          {t('F1, specificity and ROC/AUC are on the slides too. They come up again in ', 'F1, specificity และ ROC/AUC อยู่ในสไลด์ด้วย จะเรียนต่อใน')}
          <Link to="/int182/class7" style={{ color: 'var(--orange-dark)' }}>{t('Class 7', 'คลาส 7')}</Link>.
        </p>
      </section>

      {/* 11 EXAM */}
      <section className="lesson" id="exam">
        {head(10)}
        <div className="callout">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('The lecturer said memorize', 'อาจารย์บอกให้จำ')}</span>
          <ul>
            <li>{t('TP, TN, FP, FN and the formulas for accuracy, recall and precision.', 'TP, TN, FP, FN และสูตร accuracy, recall, precision')}</li>
            <li>{t('Parameter vs hyperparameter, and what train, validation and test are each for.', 'parameter กับ hyperparameter ต่างกันอย่างไร และ train, validation, test ใช้ทำอะไร')}</li>
            <li>{t('Parametric (NB, LR, SVM) vs non-parametric (KNN, DT).', 'parametric (NB, LR, SVM) กับ non-parametric (KNN, DT)')}</li>
          </ul>
        </div>
        <p>{t('Part of the exam comes from this slide set. The KNN and Naive Bayes examples were left for self-study.', 'ข้อสอบส่วนหนึ่งออกจากสไลด์ชุดนี้ ตัวอย่าง KNN และ Naive Bayes อาจารย์ให้อ่านเอง')}</p>
      </section>
    </main>
  );
}
