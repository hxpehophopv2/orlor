import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { INT182 } from '../data/int182';
import { rich182 } from '../components/Gloss';
import { nnHistory, neuronCompare, activations, nnTypes, nnThrive, nnLimits } from '../data/int182Tables';
import { ActivationPlot, PerceptronPlay, GradientStepper, TrainingCurves, MlpDiagram } from '../components/INT182Visuals';
import { TriangleAlert, Lightbulb } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });
const link = { color: 'var(--orange-dark)' };
const codeBlock = { display: 'block', padding: '10px', overflowX: 'auto', whiteSpace: 'pre' };

// The lecturer's car-dealer example: two output bits give four answers.
const DEALER = [
  ['00', 'No purchase', 'ไม่ซื้อ'],
  ['10', 'A small, economical EV', 'EV คันเล็กแบบประหยัด'],
  ['11', 'A luxury EV', 'EV หรู'],
  ['01', 'A used petrol car', 'รถน้ำมันมือสอง'],
];

export default function INT182_Class11() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // underline each glossary term once per page
  const t = (a, b) => rich182(en ? a : b, en, seen);
  const { title, sections } = INT182[11];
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

      {/* 01 HISTORY */}
      <section className="lesson" id="history">
        {head(0)}
        <p>{t('Neural networks borrowed the idea of the brain: many simple cells, joined by connections of different strength. Deep learning is that network shape plus the method that makes it learn patterns.', 'neural network ยืมแนวคิดจากสมอง: เซลล์ง่ายๆ จำนวนมาก เชื่อมกันด้วยการเชื่อมต่อที่แรงไม่เท่ากัน deep learning คือรูปแบบเครือข่ายนั้นรวมกับวิธีที่ทำให้มันเรียนรู้รูปแบบได้')}</p>
        <ol className="timeline">
          {nnHistory.map(([y, a, b]) => (
            <li key={y}><span className="year">{y}</span><span>{t(a, b)}</span></li>
          ))}
        </ol>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('In the brain', 'ในสมอง')}</th><th>{t('In an artificial network', 'ในเครือข่ายเทียม')}</th></tr></thead>
            <tbody>
              {neuronCompare.map(([a, b, a2, b2]) => (
                <tr key={a}><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{t('Artificial networks are a simplified, abstract version of the brain. The slides call them biologically implausible: they only borrowed the idea.', 'เครือข่ายเทียมเป็นแบบที่ย่อและนามธรรมของสมอง สไลด์บอกว่ามันไม่สมจริงทางชีววิทยา แค่ยืมแนวคิดมา')}</p>
      </section>

      {/* 02 NODES */}
      <section className="lesson" id="nodes">
        {head(1)}
        <p>{t('Every input becomes a signal, usually a number between 0 and 1 (or -1 and 1). A 28 by 28 image of the digit 3 becomes 784 input nodes, each 0 for no ink and 1 for ink. Matching pixels exactly would not be robust, because everyone writes a 3 differently. That is why the network learns.', 'ทุก input กลายเป็นสัญญาณ มักเป็นตัวเลขระหว่าง 0 ถึง 1 (หรือ -1 ถึง 1) ภาพเลข 3 ขนาด 28 คูณ 28 กลายเป็น input node 784 ตัว แต่ละตัวเป็น 0 ถ้าไม่มีหมึก และ 1 ถ้ามีหมึก การจับคู่พิกเซลตรงๆ ไม่ robust เพราะแต่ละคนเขียนเลข 3 ไม่เหมือนกัน เครือข่ายจึงต้องเรียนรู้')}</p>
        <h3 className="sub-title">{t('The lecturer\'s car dealer', 'ร้านขายรถของอาจารย์')}</h3>
        <p>{t('Two inputs, age and income scaled to 0 to 1, and two output bits that give four answers. A young influencer at age 0.2 and income 0.6 maps to one of them. Training on many customers adjusts the weight on every link.', 'input สองตัวคืออายุและรายได้ที่ปรับเป็น 0 ถึง 1 และ output สองบิตที่ให้คำตอบสี่แบบ อินฟลูเอนเซอร์อายุน้อยที่อายุ 0.2 รายได้ 0.6 จะตรงกับคำตอบหนึ่ง การฝึกกับลูกค้าจำนวนมากจะปรับน้ำหนักบนทุกลิงก์')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Output bits', 'output สองบิต')}</th><th>{t('Meaning', 'ความหมาย')}</th></tr></thead>
            <tbody>
              {DEALER.map(([bits, a, b]) => <tr key={bits}><td><code>{bits}</code></td><td>{t(a, b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('After training you save two things: the structure (nodes, layers, activation) and the weights. Then you can reuse the model without training again.', 'หลังฝึกเสร็จให้บันทึกสองอย่าง: โครงสร้าง (node ชั้น activation) และน้ำหนัก แล้วนำโมเดลไปใช้ซ้ำได้โดยไม่ต้องฝึกใหม่')}</p>
        {tip('An epoch is one full pass over every row of the training data. The lecturer stressed this term.', 'epoch คือการป้อนข้อมูลฝึกครบทุกแถวหนึ่งรอบ อาจารย์เน้นคำนี้')}
      </section>

      {/* 03 PERCEPTRON */}
      <section className="lesson" id="perceptron">
        {head(2)}
        <p>{t('A perceptron multiplies each input by its weight, adds a bias, and passes the total through an activation function. The bias is a node that is always 1, and its weight shifts the threshold. Weights can be negative, such as 0.2 and -0.3.', 'perceptron คูณ input แต่ละตัวด้วยน้ำหนัก บวก bias แล้วส่งผลรวมผ่าน activation function bias คือ node ที่เป็น 1 เสมอ และน้ำหนักของมันเลื่อนเกณฑ์ น้ำหนักติดลบได้ เช่น 0.2 และ -0.3')}</p>
        <code style={codeBlock}>{'z = x1·w1 + x2·w2 + ... + b\ny = activation(z)'}</code>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Activation', 'activation')}</th><th>{t('Output', 'ผลลัพธ์')}</th><th>{t('Use it for', 'ใช้กับ')}</th></tr></thead>
            <tbody>
              {activations.map(([n, r, a, b]) => <tr key={n}><td><b>{n}</b></td><td><code>{r}</code></td><td>{t(a, b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        {tip('Pick the activation to match the output you need: labels of 0 or 1 go with a unit step, a number between 0 and 1 with a sigmoid.', 'เลือก activation ให้ตรงกับ output ที่ต้องการ: label 0 หรือ 1 ใช้ unit step ตัวเลขระหว่าง 0 ถึง 1 ใช้ sigmoid')}
        <ActivationPlot en={en} />
        <h3 className="sub-title">{t('One line, and the XOR wall', 'เส้นตรงเส้นเดียว และกำแพง XOR')}</h3>
        <p>{t('A single perceptron draws one straight line. It can learn any problem whose classes one line can split, which is called linearly separable. AND and OR are. XOR is not, and Minsky and Papert showed this in 1969. Try it.', 'perceptron ตัวเดียววาดเส้นตรงได้เส้นเดียว จึงเรียนปัญหาที่เส้นตรงเส้นเดียวแบ่ง class ได้ เรียกว่า linearly separable AND และ OR เป็นแบบนั้น XOR ไม่ใช่ Minsky และ Papert แสดงเรื่องนี้ในปี 1969 ลองดู')}</p>
        <PerceptronPlay en={en} />
        <p>{t('The lecturer\'s training loop: start with random weights, feed one row, keep the weights if the output is right, nudge them if it is wrong, and repeat over epochs until the error reaches 0. For AND that took about 3 epochs.', 'ลูปการฝึกของอาจารย์: เริ่มด้วยน้ำหนักสุ่ม ป้อนทีละแถว ถ้าผลถูกก็คงน้ำหนักไว้ ถ้าผิดก็ขยับเล็กน้อย แล้วทำซ้ำหลาย epoch จน error เป็น 0 สำหรับ AND ใช้ราว 3 epoch')}</p>
      </section>

      {/* 04 MLP */}
      <section className="lesson" id="mlp">
        {head(3)}
        <p>{t('Stack perceptrons into layers with at least one hidden layer and you get a multi-layer perceptron. It is still feed-forward: signals go from input to output. The "back" in backpropagation means the error is sent back through the layers to adjust earlier weights. This is what solves non-linear problems like XOR.', 'นำ perceptron มาซ้อนเป็นชั้นโดยมี hidden layer อย่างน้อยหนึ่งชั้น จะได้ multi-layer perceptron มันยังเป็น feed-forward: สัญญาณไปจาก input ถึง output คำว่า "back" ใน backpropagation หมายถึงส่ง error ย้อนกลับผ่านชั้นต่างๆ เพื่อปรับน้ำหนักก่อนหน้า วิธีนี้แก้ปัญหาไม่เชิงเส้นอย่าง XOR ได้')}</p>
        <code style={codeBlock}>{'each layer:  y = σ(W·x + b)'}</code>
        {warn('Without a non-linear activation, a stack of linear layers is still one linear function. You would be stuck with straight lines.', 'ถ้าไม่มี activation แบบไม่เชิงเส้น ชั้นเชิงเส้นที่ซ้อนกันก็ยังเป็นฟังก์ชันเชิงเส้นตัวเดียว คุณจะติดอยู่กับเส้นตรง', ['Why the activation matters', 'ทำไม activation สำคัญ'])}
        <MlpDiagram en={en} />
        <p>{t('The lecturer\'s sizing advice: start with the smallest network, 4-1-3. If the error does not fall after about 500 epochs, try 4-2-3. A bigger network needs more data, such as 400 rows instead of 150.', 'คำแนะนำเรื่องขนาดของอาจารย์: เริ่มจากเครือข่ายเล็กที่สุดคือ 4-1-3 ถ้า error ไม่ลดหลังราว 500 epoch ลอง 4-2-3 เครือข่ายใหญ่ขึ้นต้องการข้อมูลมากขึ้น เช่น 400 แถวแทน 150')}</p>
        <p>{t('The universal approximation theorem says one hidden layer can approximate any function, which is easier said than done. Deep learning uses many hidden layers on raw data, such as 625 pixels through 50 hidden layers, and finds its own features. Backpropagation-era networks needed hand-made features, such as petal lengths measured by a person.', 'universal approximation theorem บอกว่า hidden layer ชั้นเดียวประมาณฟังก์ชันใดก็ได้ ซึ่งพูดง่ายกว่าทำ deep learning ใช้ hidden layer หลายชั้นกับข้อมูลดิบ เช่น 625 พิกเซลผ่าน hidden layer 50 ชั้น และหา feature เอง เครือข่ายยุค backpropagation ต้องใช้ feature ที่คนทำเอง เช่น ความยาวกลีบดอกที่คนวัด')}</p>
      </section>

      {/* 05 LEARNING */}
      <section className="lesson" id="learning">
        {head(4)}
        <p>{t('A loss function scores how far the predictions are from the answers. Use mean squared error for regression and cross-entropy for classification. It has to be differentiable, because training follows its slope.', 'loss function ให้คะแนนว่าคำทำนายห่างจากคำตอบแค่ไหน ใช้ mean squared error กับ regression และ cross-entropy กับ classification มันต้องหาอนุพันธ์ได้ เพราะการฝึกเดินตามความชันของมัน')}</p>
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card">
            <h4>{t('The lecturer\'s exercise', 'แบบฝึกหัดของอาจารย์')}</h4>
            <p>{t('Four guesses missed by 8, 13, 1 and 3. SSE = 64 + 169 + 1 + 9 = 243. MSE = 243 / 4 = 60.75. RMSE = √60.75 ≈ 7.79.', 'การเดาสี่ครั้งพลาด 8, 13, 1 และ 3 SSE = 64 + 169 + 1 + 9 = 243 MSE = 243 / 4 = 60.75 RMSE = √60.75 ≈ 7.79')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Why square?', 'ทำไมต้องยกกำลังสอง')}</h4>
            <p>{t('An error can be negative: actual 73 and predicted 85 gives -12. The sign tells the direction to adjust. Squaring removes it so errors do not cancel out.', 'error ติดลบได้: ค่าจริง 73 ทำนาย 85 ได้ -12 เครื่องหมายบอกทิศที่ต้องปรับ การยกกำลังสองตัดเครื่องหมายออก error จึงไม่หักล้างกัน')}</p>
          </div>
        </div>
        <p>{t('Gradient descent follows the slope of the loss downhill, one step at a time. The learning rate sets the step size. A real loss surface has many valleys, which the lecturer pictured as an underground Everest, so the search can stop in a local minimum instead of the lowest one.', 'gradient descent เดินลงตามความชันของ loss ทีละก้าว learning rate กำหนดขนาดก้าว พื้นผิว loss จริงมีหลายหุบ อาจารย์เปรียบเหมือนเอเวอเรสต์ใต้ดิน การค้นหาจึงอาจหยุดที่ local minimum แทนจุดต่ำสุด')}</p>
        <GradientStepper en={en} />
        <p>{t('Optimizers decide exactly how the weights move. Stochastic gradient descent is the most common. Mini-batches update after a small batch of rows, which is faster and helps escape local minima. RMSProp and Adam are popular variants. The lecturer also suggested early stopping: if 49,300 of 50,000 are right, that may be good enough.', 'optimizer กำหนดว่าน้ำหนักขยับอย่างไร stochastic gradient descent ใช้กันมากที่สุด mini-batch ปรับน้ำหนักหลังชุดแถวเล็กๆ ซึ่งเร็วกว่าและช่วยหนี local minimum RMSProp และ Adam เป็นแบบที่นิยม อาจารย์แนะนำ early stopping ด้วย: ถ้าถูก 49,300 จาก 50,000 อาจดีพอแล้ว')}</p>
      </section>

      {/* 06 TYPES */}
      <section className="lesson" id="types">
        {head(5)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Good for', 'เหมาะกับ')}</th><th>{t('Examples', 'ตัวอย่าง')}</th></tr></thead>
            <tbody>
              {nnTypes.map(([n, a, b, a2, b2]) => <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('The lecturer\'s octopus example shows what a deep network does inside: each hidden node picks up part of the picture, such as the blue colour, the eyes, the tentacles or the eight arms, and later layers combine them.', 'ตัวอย่างปลาหมึกของอาจารย์แสดงว่าข้างใน deep network ทำอะไร: hidden node แต่ละตัวจับส่วนหนึ่งของภาพ เช่น สีฟ้า ตา หนวด หรือแปดขา แล้วชั้นถัดไปรวมเข้าด้วยกัน')}</p>
      </section>

      {/* 07 LIMITS */}
      <section className="lesson" id="limits">
        {head(6)}
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>{t('Where they thrive', 'เก่งตรงไหน')}</h4>
            <ul>{nnThrive.map(([a, b]) => <li key={a}>{t(a, b)}</li>)}</ul>
          </div>
          <div className="compare-card">
            <h4>{t('Their limits', 'ข้อจำกัด')}</h4>
            <ul>{nnLimits.map(([a, b]) => <li key={a}>{t(a, b)}</li>)}</ul>
          </div>
        </div>
        <p>{t('Scale every input first. The lecturer\'s min-max example: house prices from $100,000 to $5M become 0 to 1, so a $4M house is 0.8.', 'ปรับสเกลทุก input ก่อน ตัวอย่าง min-max ของอาจารย์: ราคาบ้าน $100,000 ถึง $5M กลายเป็น 0 ถึง 1 บ้าน $4M จึงเป็น 0.8')}</p>
      </section>

      {/* 08 TRAINING */}
      <section className="lesson" id="training">
        {head(7)}
        <p>{t('Underfitting: the model does not fit even the training data, so both losses stay high. The lecturer\'s example was 30 houses to cover 50 US states. Overfitting: it fits the training data, noise included, and fails on new data. Five hidden layers on a simple house problem is the lecturer\'s example. More layers and neurons make overfitting more likely. Aim for the middle.', 'underfit: โมเดลไม่เข้ากับแม้แต่ข้อมูลฝึก loss ทั้งสองจึงสูง ตัวอย่างของอาจารย์คือบ้าน 30 หลังสำหรับ 50 รัฐในสหรัฐ overfit: เข้ากับข้อมูลฝึกรวมทั้ง noise แล้วพลาดกับข้อมูลใหม่ ตัวอย่างของอาจารย์คือ hidden layer ห้าชั้นสำหรับปัญหาบ้านง่ายๆ ยิ่งมีชั้นและ neuron มาก ยิ่งเสี่ยง overfit ให้เล็งตรงกลาง')}</p>
        <p>{t('Plot the training and validation loss over the epochs. The slides say this is important, with several exclamation marks. Four shapes tell you what is going on:', 'พล็อต training loss และ validation loss ตามจำนวน epoch สไลด์บอกว่าสำคัญมาก ใส่เครื่องหมายตกใจหลายตัว มีสี่รูปแบบที่บอกว่าเกิดอะไรขึ้น:')}</p>
        <TrainingCurves en={en} />
      </section>

      {/* 09 EXAM */}
      <section className="lesson" id="exam">
        {head(8)}
        <div className="callout">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('From the lecturer', 'จากอาจารย์')}</span>
          <ul>
            <li>{t('One A4 sheet, both sides, with your name and ID in a corner. Bring two sheets and both are taken away.', 'กระดาษ A4 หนึ่งแผ่น สองหน้า ใส่ชื่อและรหัสนักศึกษาที่มุม ถ้าเอามาสองแผ่น จะถูกยึดทั้งสองแผ่น')}</li>
            <li>{t('A paper dictionary and a calculator are allowed. The questions are in English.', 'ใช้พจนานุกรมแบบกระดาษและเครื่องคิดเลขได้ ข้อสอบเป็นภาษาอังกฤษ')}</li>
            <li>{t('The performance chapter may need calculation, but you do not have to memorize formulas. ', 'บทการวัดผลอาจต้องคำนวณ แต่ไม่ต้องท่องสูตร ')}<Link to="/int182/cheatsheet" style={link}>{t('The cheat sheet', 'หน้าสรุปสำหรับสอบ')}</Link>{t(' has them.', ' มีสูตรไว้ให้')}</li>
            <li>{t('Points the lecturer stressed: what an epoch is, matching the activation to the output, SSE and MSE, starting with the simplest network, and balancing underfitting and overfitting.', 'ประเด็นที่อาจารย์เน้น: epoch คืออะไร การเลือก activation ให้ตรงกับ output SSE และ MSE การเริ่มจากเครือข่ายที่ง่ายที่สุด และการสมดุลระหว่าง underfit กับ overfit')}</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
