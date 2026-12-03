import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { INT182 } from '../data/int182';
import { rich182 } from '../components/Gloss';
import { mlTypes, kTradeoff, canCannot, mlHistory } from '../data/int182Tables';
import { InputOutput, KnnMap, NormalizeDemo, CurseDims, NeuronDemand, MessyData } from '../components/INT182Visuals';
import { TriangleAlert, Lightbulb } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });
const link = { color: 'var(--orange-dark)' };

export default function INT182_Class10() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // underline each glossary term once per page
  const t = (a, b) => rich182(en ? a : b, en, seen);
  const { title, sections } = INT182[10];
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

      {/* 01 WHY */}
      <section className="lesson" id="why">
        {head(0)}
        <p>{t('Some behaviour is too hard to program by hand: recognizing a face, understanding speech. Machine learning writes the program for you from data or experience. The lecturer\'s point: a hand-written if-else rule cannot cover every input, while a learned model handles inputs it has never seen and can say how sure it is.', 'พฤติกรรมบางอย่างเขียนโปรแกรมเองไม่ไหว เช่น จำใบหน้า หรือเข้าใจเสียงพูด machine learning สร้างโปรแกรมนั้นจากข้อมูลหรือประสบการณ์ ประเด็นของอาจารย์: กฎ if-else ที่เขียนเองครอบคลุมทุก input ไม่ได้ แต่โมเดลที่เรียนมาจัดการ input ที่ไม่เคยเห็นได้ และบอกได้ว่ามั่นใจแค่ไหน')}</p>
        <h3 className="sub-title">{t('Tom Mitchell\'s definition', 'นิยามของ Tom Mitchell')}</h3>
        <p>{t('A program learns from experience E on a task T, measured by performance P. Always name all three.', 'โปรแกรมเรียนรู้จากประสบการณ์ E สำหรับงาน T วัดด้วยผลงาน P ให้ระบุให้ครบทั้งสามเสมอ')}</p>
        <div className="compare-grid" style={grid(200)}>
          <div className="compare-card"><h4>E, experience</h4><p>{t('The training images of cats and dogs.', 'ภาพแมวและหมาที่ใช้ฝึก')}</p></div>
          <div className="compare-card"><h4>T, task</h4><p>{t('Tell a dog from a cat. Name the classes clearly.', 'แยกหมาออกจากแมว ระบุ class ให้ชัด')}</p></div>
          <div className="compare-card"><h4>P, performance</h4><p>{t('Accuracy, or the error rate.', 'accuracy หรืออัตรา error')}</p></div>
        </div>
        {warn('"The model", "testing" or "a confusion matrix" are not a P. A confusion matrix only stores counts. You still have to compute a metric from it.', '"โมเดล" "การทดสอบ" หรือ "confusion matrix" ไม่ใช่ P confusion matrix แค่เก็บจำนวน ยังต้องคำนวณตัวชี้วัดจากมัน', ['Common mistake', 'ข้อผิดที่พบบ่อย'])}
        <h3 className="sub-title">{t('Where it sits and why now', 'อยู่ตรงไหนของ AI และทำไมตอนนี้')}</h3>
        <p>{t('ML is part of AI. Classic AI works on symbols and rules. Modern AI turns every input into numbers (signals). Artificial narrow intelligence exists today. Artificial general intelligence does not yet. Andrew Ng\'s curve explains the timing: with enough data, a large neural network beats a medium one, then a small one, then traditional AI. Cheap, powerful NVIDIA GPUs made big networks affordable.', 'ML เป็นส่วนหนึ่งของ AI AI แบบดั้งเดิมทำงานกับสัญลักษณ์และกฎ AI สมัยใหม่แปลงทุก input เป็นตัวเลข (signal) ปัญญาประดิษฐ์เฉพาะทางมีใช้แล้ว ส่วนปัญญาประดิษฐ์ทั่วไปยังไม่มี กราฟของ Andrew Ng อธิบายเรื่องจังหวะเวลา: ถ้าข้อมูลพอ neural network ใหญ่ชนะตัวกลาง แล้วชนะตัวเล็ก แล้วชนะ AI แบบดั้งเดิม GPU ของ NVIDIA ที่ถูกและแรงทำให้เครือข่ายใหญ่ราคาจ่ายไหว')}</p>
        <ol className="timeline">
          {mlHistory.map(([y, a, b]) => (
            <li key={y}><span className="year">{y}</span><span>{t(a, b)}</span></li>
          ))}
        </ol>
      </section>

      {/* 02 TYPES */}
      <section className="lesson" id="types">
        {head(1)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('How it learns', 'เรียนรู้อย่างไร')}</th><th>{t('Examples', 'ตัวอย่าง')}</th></tr></thead>
            <tbody>
              {mlTypes.map(([n, a, b, a2, b2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{t('Some books add a fourth type, semi-supervised: a few labelled examples and many unlabelled ones. When an organization says it has data, ask whether it is labelled. Kaggle data usually is.', 'บางตำราเพิ่มประเภทที่สี่ คือ semi-supervised: มีตัวอย่างที่มี label น้อยและไม่มี label มาก เมื่อองค์กรบอกว่ามีข้อมูล ให้ถามว่ามี label หรือไม่ ข้อมูลใน Kaggle มักมี label แล้ว')}</p>
        <p>{t('Inside supervised learning, the output decides the job. A class label (spam or not) is classification. A number (a house price) is regression.', 'ในการเรียนรู้แบบ supervised ผลลัพธ์เป็นตัวกำหนดงาน ถ้าเป็น class label (สแปมหรือไม่) คือ classification ถ้าเป็นตัวเลข (ราคาบ้าน) คือ regression')}</p>
        <h3 className="sub-title">{t('Input A, output B', 'Input A, output B')}</h3>
        <p>{t('Supervised learning is a mapping from an input A to an output B, learned from many labelled pairs.', 'supervised learning คือการแปลงจาก input A เป็น output B ที่เรียนจากคู่ตัวอย่างที่มี label จำนวนมาก')}</p>
        <InputOutput en={en} />
      </section>

      {/* 03 DATA */}
      <section className="lesson" id="data">
        {head(2)}
        <p>{t('A dataset is a table. Each row is an example and each column is a feature, also called an attribute. Labels come from three places: people labelling by hand (cat or not cat), observed behaviour (did the customer buy), or machine readings (temperature and pressure, problem or not).', 'dataset คือตาราง แต่ละแถวคือหนึ่งตัวอย่าง แต่ละคอลัมน์คือ feature หรือเรียกว่า attribute label มาจากสามที่: คนติด label เอง (แมวหรือไม่ใช่) พฤติกรรมที่สังเกตได้ (ลูกค้าซื้อหรือไม่) หรือค่าจากเครื่อง (อุณหภูมิและแรงดัน มีปัญหาหรือไม่)')}</p>
        <MessyData en={en} />
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card"><h4>{t('Wrong labels', 'label ผิด')}</h4><p>{t('A dog typed as 0 (cat). A tired person after 3,000 images starts to mix them up. A Jaguar car is still not a cat.', 'หมาที่พิมพ์เป็น 0 (แมว) คนที่ติด label ภาพที่ 3,000 เริ่มสับสน และรถ Jaguar ก็ไม่ใช่แมว')}</p></div>
          <div className="compare-card"><h4>{t('Missing values', 'ค่าที่หายไป')}</h4><p>{t('They show up as NaN, null, "missing" or a made-up 999. Report them as part of your progress.', 'ปรากฏเป็น NaN, null, "missing" หรือเลข 999 ที่ใส่แทน ให้รายงานเป็นส่วนหนึ่งของความคืบหน้า')}</p></div>
          <div className="compare-card"><h4>{t('Mixed formats', 'ข้อมูลหลายรูปแบบ')}</h4><p>{t('A diagnosis may need an X-ray, an MRI, EKG audio and text records at once, which is much harder.', 'การวินิจฉัยอาจต้องใช้เอกซเรย์ MRI เสียง EKG และบันทึกข้อความพร้อมกัน ซึ่งยากกว่ามาก')}</p></div>
        </div>
        {tip('You cannot throw data at an AI team and expect a finished pipeline. Fitting the organization, its data and its business goal together is the job of ML engineers and data scientists.', 'โยนข้อมูลให้ทีม AI แล้วหวังว่าจะได้ pipeline สำเร็จรูปไม่ได้ การประกอบองค์กร ข้อมูล และเป้าหมายทางธุรกิจเข้าด้วยกันคืองานของ ML engineer และ data scientist')}
      </section>

      {/* 04 ML vs DS */}
      <section className="lesson" id="ml-vs-ds">
        {head(3)}
        <p>{t('Machine learning is the field of study that gives computers the ability to learn without being explicitly programmed. Data science extracts knowledge and insight from data, often with ML, to serve a business goal such as a promotion or predicting a customer who will leave in two months. Deep learning is a subset of ML.', 'machine learning คือสาขาที่ทำให้คอมพิวเตอร์เรียนรู้ได้โดยไม่ต้องเขียนโปรแกรมกำกับทุกขั้น data science สกัดความรู้และข้อมูลเชิงลึกจากข้อมูล มักใช้ ML เพื่อรับใช้เป้าหมายทางธุรกิจ เช่น โปรโมชัน หรือทำนายลูกค้าที่จะเลิกใช้ในสองเดือน deep learning เป็นส่วนย่อยของ ML')}</p>
        <div className="compare-grid" style={grid(280)}>
          <div className="compare-card">
            <h4>{t('A machine learning project', 'โปรเจกต์ machine learning')}</h4>
            <ol>
              <li>{t('Collect data.', 'เก็บข้อมูล')}</li>
              <li>{t('Train the model, and iterate until it is good enough.', 'ฝึกโมเดล และวนจนดีพอ')}</li>
              <li>{t('Deploy it, get data back, and maintain and update the model.', 'นำไปใช้ รับข้อมูลกลับมา และดูแลกับอัปเดตโมเดล')}</li>
            </ol>
            <p>{t('Examples: a smart speaker, a self-driving car.', 'ตัวอย่าง: ลำโพงอัจฉริยะ รถขับเคลื่อนอัตโนมัติ')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('A data science project', 'โปรเจกต์ data science')}</h4>
            <ol>
              <li>{t('Collect data.', 'เก็บข้อมูล')}</li>
              <li>{t('Analyze it, and iterate to get good insights.', 'วิเคราะห์ และวนจนได้ insight ที่ดี')}</li>
              <li>{t('Suggest hypotheses or actions, deploy the changes, and re-analyze new data now and then.', 'เสนอสมมติฐานหรือการกระทำ นำการเปลี่ยนแปลงไปใช้ และวิเคราะห์ข้อมูลใหม่เป็นระยะ')}</li>
            </ol>
            <p>{t('Examples: a sales funnel, a mug factory line.', 'ตัวอย่าง: sales funnel สายการผลิตแก้วมัก')}</p>
          </div>
        </div>
        <h3 className="sub-title">{t('The ML workflow', 'ขั้นตอนของ ML')}</h3>
        <ol>
          <li>{t('Should I use ML at all? Is there a pattern, can I solve it directly, do I have data?', 'ควรใช้ ML ไหม มีรูปแบบให้จับไหม แก้ตรงๆ ได้ไหม มีข้อมูลไหม')}</li>
          <li>{t('Gather and organize the data: clean, preprocess, visualize.', 'รวบรวมและจัดข้อมูล: ทำความสะอาด เตรียม และแสดงเป็นภาพ')}</li>
          <li>{t('Set a baseline.', 'ตั้ง baseline')}</li>
          <li>{t('Choose a model, a loss and regularization.', 'เลือกโมเดล loss และ regularization')}</li>
          <li>{t('Optimize.', 'ปรับให้เหมาะสม')}</li>
          <li>{t('Search the hyperparameters.', 'ค้นหา hyperparameter')}</li>
          <li>{t('Analyze the mistakes, then loop back to step 4 or 2.', 'วิเคราะห์ข้อผิดพลาด แล้ววนกลับไปขั้น 4 หรือ 2')}</li>
        </ol>
        {tip('A baseline is a simple guess with no ML. The model has to beat it, or ML was not worth using.', 'baseline คือการเดาแบบง่ายที่ไม่ใช้ ML โมเดลต้องทำได้ดีกว่ามัน ไม่งั้นไม่คุ้มที่จะใช้ ML')}
      </section>

      {/* 05 CAN / CANNOT */}
      <section className="lesson" id="can-cannot">
        {head(4)}
        <p>{t('Andrew Ng\'s rule of thumb: anything a person can do with about one second of thought, we can probably automate now or soon. ML works best when the concept is simple and there is a lot of data. You need both a lot of data and good data: 100,000 records full of holes will not work.', 'กฎคร่าวๆ ของ Andrew Ng: อะไรที่คนทำได้ด้วยการคิดราวหนึ่งวินาที เราน่าจะทำให้อัตโนมัติได้แล้วหรือเร็วๆ นี้ ML ทำงานได้ดีเมื่อแนวคิดง่ายและมีข้อมูลมาก ต้องมีทั้งข้อมูลมากและข้อมูลดี ระเบียน 100,000 แถวที่เต็มไปด้วยช่องว่างใช้ไม่ได้')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Can', 'ทำได้')}</th><th>{t('Cannot', 'ทำไม่ได้')}</th></tr></thead>
            <tbody>
              {canCannot.map(([n, a, b, a2, b2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{t('Check that the data exists before you plan around it. A dataset link that returns 404, an owner who never replies, or a team that can photograph only 100 images itself are all cases the lecturer mentioned.', 'ตรวจว่าข้อมูลมีอยู่จริงก่อนวางแผน ลิงก์ dataset ที่ขึ้น 404 เจ้าของข้อมูลที่ไม่ตอบ หรือทีมที่ถ่ายรูปเองได้แค่ 100 ภาพ เป็นกรณีที่อาจารย์ยกตัวอย่าง')}</p>
      </section>

      {/* 06 NEURAL */}
      <section className="lesson" id="neural">
        {head(5)}
        <NeuronDemand en={en} />
        <p>{t('A neural network is one big mathematical equation. A house becomes four numbers (size, bedrooms, bathrooms, renovated) that flow through the neurons to a price. Renovated houses sold for about 15% more in the lecturer\'s example. A small grayscale face patch is just a grid of pixel numbers too.', 'neural network คือสมการคณิตศาสตร์ขนาดใหญ่หนึ่งสมการ บ้านหนึ่งหลังกลายเป็นตัวเลขสี่ตัว (ขนาด ห้องนอน ห้องน้ำ ปรับปรุงแล้วหรือไม่) ไหลผ่าน neuron ไปเป็นราคา ในตัวอย่างของอาจารย์ บ้านที่ปรับปรุงแล้วขายได้แพงขึ้นราว 15% ภาพใบหน้าขาวดำชิ้นเล็กก็เป็นแค่ตารางตัวเลขพิกเซล')}</p>
        <p>{t('The lecturer scaled the values to 0 to 1 first, and the network adjusts its link weights after each house. Six houses are far too few. You need thousands. Not every ML problem needs a neural network.', 'อาจารย์ปรับค่าให้อยู่ใน 0 ถึง 1 ก่อน และเครือข่ายปรับน้ำหนักของลิงก์หลังบ้านแต่ละหลัง บ้าน 6 หลังน้อยเกินไปมาก ต้องใช้หลักพัน และไม่ใช่ทุกปัญหาของ ML ที่ต้องใช้ neural network')}</p>
      </section>

      {/* 07 KNN */}
      <section className="lesson" id="knn">
        {head(6)}
        <p>{t('An image becomes a vector: a 4 by 4 grayscale patch is 16 numbers. To classify a new point, k-NN finds its k nearest training points, the committee, and takes the majority vote. With k = 3, if 2 of the 3 neighbors are black, the answer is black with about 67% confidence. "NN" here means nearest neighbor, not neural network.', 'ภาพกลายเป็นเวกเตอร์: ภาพขาวดำ 4 คูณ 4 คือตัวเลข 16 ตัว เพื่อจัดประเภทจุดใหม่ k-NN หาจุดฝึกที่ใกล้ที่สุด k จุด เรียกว่ากรรมการ แล้วเอาเสียงข้างมาก ถ้า k = 3 และเพื่อนบ้าน 2 จาก 3 เป็นสีดำ คำตอบคือสีดำ ความมั่นใจราว 67% "NN" ตรงนี้หมายถึง nearest neighbor ไม่ใช่ neural network')}</p>
        <h3 className="sub-title">{t('Move k and watch the boundary', 'ลองขยับ k แล้วดูขอบ')}</h3>
        <KnnMap en={en} />
        <div className="tbl-wrap">
          <table>
            <tbody>
              {kTradeoff.map(([n, a, b]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{t('The lecturer\'s train and test plot shows the cost of over-training: a model pushed to 0% training error had about 0.3 test error, while the best test error was about 0.22. You do not need to train to 0% error. A common split is about 70% for training and the rest for validation and test.', 'กราฟ train และ test ของอาจารย์แสดงผลเสียของการฝึกมากเกิน: โมเดลที่ถูกดันจน training error เป็น 0% มี test error ราว 0.3 ส่วน test error ที่ดีที่สุดอยู่ราว 0.22 ไม่จำเป็นต้องฝึกจน error เป็น 0% การแบ่งที่พบบ่อยคือราว 70% สำหรับฝึก ที่เหลือสำหรับ validation และ test')}</p>
        <h3 className="sub-title">{t('Pitfall: scale your features', 'ข้อควรระวัง: ปรับสเกล feature')}</h3>
        <p>{t('Distance adds up differences in every feature, so a feature measured in thousands drowns one measured in single digits. Rescale every numeric column to the same 0 to 1 range first. The lecturer\'s examples were ages next to five-digit incomes and credit scores in the hundreds.', 'ระยะรวมผลต่างของทุก feature feature ที่วัดเป็นหลักพันจึงกลบ feature ที่วัดเป็นหลักหน่วย ให้ปรับทุกคอลัมน์ตัวเลขให้อยู่ในช่วง 0 ถึง 1 เท่ากันก่อน ตัวอย่างของอาจารย์คืออายุเทียบกับรายได้ห้าหลัก และคะแนนเครดิตหลักร้อย')}</p>
        <NormalizeDemo en={en} />
        <h3 className="sub-title">{t('Pitfall: too many features', 'ข้อควรระวัง: feature มากเกินไป')}</h3>
        <CurseDims en={en} />
        <p>{t('One more cost: k-NN does no work when training and all its work at prediction time, comparing the new point with every stored point. It is simple, but it needs clean, noise-free data, so be careful when there are many features.', 'อีกข้อเสีย: k-NN ไม่ทำอะไรตอนฝึก และทำงานทั้งหมดตอนทำนาย โดยเทียบจุดใหม่กับทุกจุดที่เก็บไว้ มันเรียบง่าย แต่ต้องการข้อมูลที่สะอาดไม่มี noise จึงต้องระวังเมื่อมี feature มาก')}</p>
      </section>

      {/* 08 EXERCISES */}
      <section className="lesson" id="exercises">
        {head(7)}
        <p>{t('The lecturer ran three exercises in class. These are the answers as discussed.', 'อาจารย์ให้ทำสามแบบฝึกหัดในคาบ นี่คือคำตอบตามที่คุยกัน')}</p>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>{t('1. Cat or dog labels', '1. label แมวหรือหมา')}</h4>
            <p>{t('The input is the image. The label is a number: cat 0, dog 1, anything else 2.', 'input คือรูปภาพ label เป็นตัวเลข: แมว 0 หมา 1 อย่างอื่น 2')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('2. A drowsy truck driver', '2. คนขับรถบรรทุกง่วง')}</h4>
            <p>{t('A camera in the cab, then OpenCV finds the face. The signals are blinks per minute (drowsy people blink less), how wide the eyes are open, and yawning. Models named in class include CNNs such as VGG19, ResNet and MobileNet. The output is a warning to pull over and rest.', 'กล้องในห้องคนขับ แล้ว OpenCV หาใบหน้า สัญญาณคือจำนวนครั้งที่กะพริบต่อนาที (คนง่วงกะพริบน้อยลง) ตาเปิดกว้างแค่ไหน และการหาว โมเดลที่พูดถึงในคาบรวมถึง CNN อย่าง VGG19, ResNet และ MobileNet ผลลัพธ์คือคำเตือนให้จอดพัก')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('3. E, T and P', '3. E, T และ P')}</h4>
            <p>{t('For cat against dog: E is the training images, T is telling the two apart, and P is accuracy or error rate. Name a metric, not "the model".', 'สำหรับแมวเทียบหมา: E คือภาพฝึก T คือการแยกสองอย่างนี้ และ P คือ accuracy หรืออัตรา error ให้ระบุตัวชี้วัด ไม่ใช่ "โมเดล"')}</p>
          </div>
        </div>
      </section>

      {/* 09 EXAM */}
      <section className="lesson" id="exam">
        {head(8)}
        <div className="callout">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('From the lecturer', 'จากอาจารย์')}</span>
          <ul>
            <li>{t('The final is 60 multiple-choice questions: 50 from the lecturer and 10 from Ajarn Pornchai. It covers Ajarn Pornchai\'s last lecture through the last class on AI and society.', 'ข้อสอบปลายภาคเป็นปรนัย 60 ข้อ: 50 ข้อจากอาจารย์ และ 10 ข้อจากอาจารย์พรชัย ครอบคลุมตั้งแต่คาบสุดท้ายของอาจารย์พรชัยถึงคาบสุดท้ายเรื่อง AI กับสังคม')}</li>
            <li>{t('You may bring one A4 sheet, both sides. ', 'เอากระดาษ A4 ได้หนึ่งแผ่น สองหน้า ')}<Link to="/int182/cheatsheet" style={link}>{t('The cheat sheet', 'หน้าสรุปสำหรับสอบ')}</Link>{t(' has the ML types and the k-NN rules of thumb.', ' มีประเภทของ ML และกฎคร่าวๆ ของ k-NN')}</li>
            <li>{t('No topic was flagged as "will be on the exam". The three exercises, input and label design and E, T and P with a specific P, are the likely style.', 'ไม่มีหัวข้อไหนที่บอกว่า "ออกสอบ" แน่ๆ สามแบบฝึกหัด คือ การออกแบบ input กับ label และ E, T, P ที่มี P เฉพาะเจาะจง น่าจะเป็นแนวข้อสอบ')}</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
