import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { INT182 } from '../data/int182';
import { rich182 } from '../components/Gloss';
import { playgroundRuns, aiPath, aiTrends, incidents, ethicsGov, principleSets, aiCan, aiCannot, artRows } from '../data/int182Tables';
import { MITIGATION } from '../components/int182Math';
import { UberTimeline, BiasExplorer, CaseLens } from '../components/INT182Visuals';
import { TriangleAlert, Lightbulb } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });
const link = { color: 'var(--orange-dark)' };

export default function INT182_Class12() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // underline each glossary term once per page
  const t = (a, b) => rich182(en ? a : b, en, seen);
  const { title, sections } = INT182[12];
  const head = (i) => <h2 className="section-title">{sections[i][1]}</h2>;
  const tip = (a, b) => <div className="callout tip">{t(a, b)}</div>;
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

      {/* 01 PLAYGROUND */}
      <section className="lesson" id="playground">
        {head(0)}
        <p>{t('The lecturer opened the class by training networks live in ', 'อาจารย์เปิดคลาสด้วยการฝึกเครือข่ายสดๆ ใน ')}<a href="https://playground.tensorflow.org" target="_blank" rel="noreferrer" style={link}>TensorFlow Playground</a>{t('. Try it yourself: it runs in the browser.', ' ลองเองได้ มันรันในเบราว์เซอร์')}</p>
        <div className="compare-grid" style={grid(220)}>
          <div className="compare-card">
            <h4>{t('Classification', 'classification')}</h4>
            <p>{t('Will a customer buy after clicking around for 10 minutes? Dog or cat?', 'ลูกค้าจะซื้อไหมหลังคลิกดู 10 นาที หมาหรือแมว')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Regression', 'regression')}</h4>
            <p>{t('First-year GPA from entrance scores and high-school grades, learned from five years of applicants.', 'GPA ปีหนึ่งจากคะแนนสอบเข้าและเกรดมัธยม เรียนจากผู้สมัครห้าปี')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Multi-class', 'multi-class')}</h4>
            <p>{t('An ad agency sorts car-launch guests: hot buys at the event, warm buys within two weeks, cool will not buy but may be an influencer.', 'เอเจนซีโฆษณาแบ่งแขกงานเปิดตัวรถ: hot ซื้อในงาน warm ซื้อภายในสองสัปดาห์ cool ไม่ซื้อแต่อาจเป็น influencer')}</p>
          </div>
        </div>
        <p>{t('Linear data can be split by one straight line. Circle, XOR and spiral cannot, and the spiral is the hardest. The settings: the share of training data (80% by default), noise, batch size (1 updates the weights after every row), the number of hidden layers, and the learning rate. The Playground default is 0.03. The lecturer suggested 0.1.', 'ข้อมูล linear แบ่งได้ด้วยเส้นตรงเส้นเดียว circle, XOR และ spiral แบ่งไม่ได้ และ spiral ยากที่สุด ค่าที่ตั้งได้คือสัดส่วนข้อมูลฝึก (ค่าเริ่มต้น 80%) noise, batch size (1 คือปรับน้ำหนักหลังทุกแถว) จำนวน hidden layer และ learning rate ค่าเริ่มต้นของ Playground คือ 0.03 อาจารย์แนะนำ 0.1')}</p>
        {tip('The lecturer\'s learning rate picture: you drop a tiny gold earring in the classroom. Big strides cover the room fast but can step right over it. Tiptoeing is slow but you rarely miss it.', 'ภาพ learning rate ของอาจารย์: ทำต่างหูทองเล็กๆ หล่นในห้อง ก้าวยาวเดินทั่วห้องได้เร็วแต่อาจข้ามมันไป ย่องทีละนิดช้าแต่ไม่ค่อยพลาด')}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Data', 'ข้อมูล')}</th><th>{t('Setup', 'การตั้งค่า')}</th><th>{t('Loss', 'loss')}</th></tr></thead>
            <tbody>
              {playgroundRuns.map(([d, a, b, a2, b2]) => <tr key={a + d}><td><b>{d}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p className="vis-cap">{t('One live run each, starting from random weights, so your numbers will differ.', 'แต่ละแถวคือการรันสดครั้งเดียวจากน้ำหนักสุ่ม ตัวเลขของคุณจะไม่ตรงกัน')}</p>
        <p>{t('The lessons: the quality of the training data matters most. Start simple, with one hidden layer and few nodes, and read the loss curve before you add more. A loss that falls in steady steps is good. One that jumps up and down is not. A bigger network costs more to train and run.', 'บทเรียน: คุณภาพของข้อมูลฝึกสำคัญที่สุด เริ่มง่ายๆ ด้วย hidden layer ชั้นเดียวและ node ไม่กี่ตัว แล้วอ่านกราฟ loss ก่อนเพิ่ม loss ที่ลดลงเป็นขั้นสม่ำเสมอคือดี ถ้าขึ้นๆ ลงๆ คือไม่ดี เครือข่ายใหญ่ขึ้นก็ฝึกและรันแพงขึ้น')}</p>
      </section>

      {/* 02 INDEX */}
      <section className="lesson" id="index">
        {head(1)}
        <p>{t('The slides come from the Stanford AI Index 2025 report. Four points:', 'สไลด์มาจากรายงาน Stanford AI Index 2025 มีสี่ประเด็น:')}</p>
        <ul>
          <li>{t('AI now matches or beats the human baseline on more benchmarks each year, including image classification, PhD-level science questions and visual reasoning.', 'AI ทำได้เท่าหรือเกินมนุษย์ในการวัดผลมากขึ้นทุกปี รวมถึงการจำแนกภาพ คำถามวิทยาศาสตร์ระดับปริญญาเอก และการให้เหตุผลจากภาพ')}</li>
          <li>{t('The US keeps a small lead over China.', 'สหรัฐยังนำจีนอยู่เล็กน้อย')}</li>
          <li>{t('Performance keeps rising while the cost of using a model has dropped sharply.', 'ผลงานยังสูงขึ้น ขณะที่ต้นทุนการใช้โมเดลลดลงมาก')}</li>
          <li>{t('The top models are closer together: Google, OpenAI, DeepSeek, Anthropic, Meta and Mistral, now released months apart instead of years.', 'โมเดลชั้นนำใกล้กันมากขึ้น: Google, OpenAI, DeepSeek, Anthropic, Meta และ Mistral ออกห่างกันเป็นเดือน ไม่ใช่เป็นปี')}</li>
        </ul>
        <p>{t('Video generation and speech recognition have improved fast too. The lecturer\'s warning: fake and stolen clips spread on video sites, and most people cannot tell them from real ones. The good side: a medical animation of a disease is easier to watch than real footage.', 'การสร้างวิดีโอและการรู้จำเสียงก็ดีขึ้นเร็ว อาจารย์เตือนว่าคลิปปลอมและคลิปที่ขโมยมาแพร่ในเว็บวิดีโอ และคนส่วนใหญ่แยกไม่ออก ด้านดีคือแอนิเมชันการแพทย์ของโรคดูง่ายกว่าภาพจริง')}</p>
      </section>

      {/* 03 PATH */}
      <section className="lesson" id="path">
        {head(2)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('What changed', 'อะไรเปลี่ยน')}</th><th>{t('Example', 'ตัวอย่าง')}</th></tr></thead>
            <tbody>
              {aiPath.map(([n, a, b, a2, b2]) => <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        {tip('An AI agent does one job, such as a robot that carries mail from the front desk to each office. Agentic AI is several agents inside one system, sharing what they know to finish a deeper, multi-step task.', 'AI agent ทำงานเดียว เช่น หุ่นยนต์ที่ส่งจดหมายจากเคาน์เตอร์ไปแต่ละห้อง agentic AI คือ agent หลายตัวในระบบเดียว แบ่งความรู้กันเพื่อทำงานที่ลึกและมีหลายขั้นให้เสร็จ')}
      </section>

      {/* 04 TRENDS */}
      <section className="lesson" id="trends">
        {head(3)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Trend', 'เทรนด์')}</th><th>{t('What it means', 'หมายถึง')}</th></tr></thead>
            <tbody>
              {aiTrends.map(([n, a, n2, a2]) => <tr key={n}><td><b>{t(n, n2)}</b></td><td>{t(a, a2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        {tip('The lecturer\'s point about jobs: knowing how to prompt is not enough to get hired. People with deep and broad understanding of a field, who can direct the tools, still beat agentic AI.', 'ประเด็นเรื่องงานของอาจารย์: เขียน prompt เป็นอย่างเดียวไม่พอให้ได้งาน คนที่เข้าใจสาขาลึกและกว้าง และกำกับเครื่องมือได้ ยังเหนือกว่า agentic AI')}
      </section>

      {/* 05 HARMS */}
      <section className="lesson" id="harms">
        {head(4)}
        <p>{t('The ', '')}<a href="https://incidentdatabase.ai" target="_blank" rel="noreferrer" style={link}>AI Incident Database</a>{t(' collects real cases where AI caused harm. The lecturer asked everyone to search it and explore the Spatial view, where cases of the same kind cluster by colour. By basis, most reports involve no protected group, and after that race and sex come up most.', ' รวบรวมกรณีจริงที่ AI ก่อความเสียหาย อาจารย์ให้ทุกคนลองค้นและสำรวจ Spatial view ที่กรณีแบบเดียวกันจับกลุ่มด้วยสีเดียวกัน ถ้าแยกตามพื้นฐาน รายงานส่วนใหญ่ไม่เกี่ยวกับกลุ่มใดเป็นพิเศษ รองลงมาคือเชื้อชาติและเพศ')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>#</th><th>{t('What happened', 'เกิดอะไรขึ้น')}</th><th>{t('The point', 'ประเด็น')}</th></tr></thead>
            <tbody>
              {incidents.map(([id, a, b, a2, b2]) => <tr key={a}><td>{id}</td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3 className="sub-title">{t('The Uber crash', 'รถ Uber ชน')}</h3>
        <p>{t('In 2018 an Uber test car in self-driving mode hit and killed a woman walking her bicycle across a road at night. The system saw her in time. It just could not decide what she was. Drag the clock down to impact.', 'ปี 2018 รถทดสอบของ Uber ในโหมดขับเองชนผู้หญิงที่จูงจักรยานข้ามถนนตอนกลางคืนจนเสียชีวิต ระบบเห็นเธอทันเวลา แต่ตัดสินไม่ได้ว่าเธอคืออะไร ลากเวลาลงไปจนถึงตอนชน')}</p>
        <UberTimeline en={en} />
        <p>{t('Uber had also switched off the car\'s own emergency braking while its software drove. The safety driver was charged, and Uber settled with the family. The lecturer\'s lesson: an AI can be right and still be too slow, and someone has to be accountable.', 'Uber ยังปิดระบบเบรกฉุกเฉินของรถเองตอนที่ซอฟต์แวร์ขับ คนขับสำรองถูกตั้งข้อหา และ Uber ยอมความกับครอบครัว บทเรียนของอาจารย์: AI อาจถูกแต่ช้าเกินไป และต้องมีคนรับผิดชอบ')}</p>
        {warn('A patient asked a chatbot about their medicine, followed its advice instead of their doctor\'s, and relapsed. A system that talks like a person can win the trust of vulnerable users it was never built to protect.', 'ผู้ป่วยถามแชตบอตเรื่องยา ทำตามคำแนะนำของมันแทนหมอ แล้วอาการกลับมา ระบบที่พูดเหมือนคนได้ความเชื่อใจจากผู้ใช้ที่เปราะบาง ซึ่งมันไม่ได้ถูกสร้างมาเพื่อปกป้อง', ['From the lecture', 'จากในคลาส'])}
      </section>

      {/* 06 ETHICS */}
      <section className="lesson" id="ethics">
        {head(5)}
        <p>{t('Five principles show up in almost every list: fairness, transparency, accountability, privacy and safety. Ethics names them. Governance makes them happen.', 'หลักการห้าข้อที่อยู่ในแทบทุกรายการ: fairness, transparency, accountability, privacy และ safety ethics บอกว่ามีอะไรบ้าง governance ทำให้มันเกิดจริง')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('AI ethics', 'AI ethics')}</th><th>{t('AI governance', 'AI governance')}</th></tr></thead>
            <tbody>
              {ethicsGov.map(([r, a, b]) => <tr key={r[0]}><td><b>{t(r[0], r[1])}</b></td><td>{t(a[0], a[1])}</td><td>{t(b[0], b[1])}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('Responsible AI is ethical, lawful, reliable and beneficial. Each organization turns it into concrete rules with indicators it can audit, its own rulebook for AI. The lecturer\'s advice: before you apply to Google, Meta or AWS, read their responsible AI report.', 'responsible AI คือ AI ที่มีจริยธรรม ถูกกฎหมาย เชื่อถือได้ และเป็นประโยชน์ แต่ละองค์กรแปลงเป็นกฎที่จับต้องได้พร้อมตัวชี้วัดที่ตรวจสอบได้ เป็นคู่มือ AI ขององค์กรเอง คำแนะนำของอาจารย์: ก่อนสมัครงาน Google, Meta หรือ AWS ให้อ่านรายงาน responsible AI ของเขาก่อน')}</p>
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card">
            <h4>{t('Who benefits?', 'ใครได้ประโยชน์')}</h4>
            <p>{t('An ethical choice benefits the public at large. If it is good only for you, your team or your company, it fails.', 'ทางเลือกที่มีจริยธรรมเป็นประโยชน์ต่อสาธารณะ ถ้าดีแค่กับตัวเอง ทีม หรือบริษัท ก็ไม่ผ่าน')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Could you tell everyone?', 'บอกทุกคนได้ไหม')}</h4>
            <p>{t('If it has to stay secret from the people it affects, it fails. Asking everyone openly, as when a whole class agreed to move an exam, keeps it fair.', 'ถ้าต้องปิดบังคนที่ได้รับผลกระทบ ก็ไม่ผ่าน การถามทุกคนอย่างเปิดเผย เช่น ทั้งห้องตกลงเลื่อนสอบ ทำให้ยังเป็นธรรม')}</p>
          </div>
        </div>
        <p>{t('Law and ethics overlap but are not the same. Law is concrete but lags behind technology, so some unethical uses of AI are not illegal yet.', 'กฎหมายกับจริยธรรมทับซ้อนกันแต่ไม่เหมือนกัน กฎหมายจับต้องได้แต่ตามเทคโนโลยีไม่ทัน การใช้ AI ที่ไม่มีจริยธรรมบางอย่างจึงยังไม่ผิดกฎหมาย')}</p>
      </section>

      {/* 07 PRINCIPLES */}
      <section className="lesson" id="principles">
        {head(6)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Source', 'แหล่ง')}</th><th>{t('Principles', 'หลักการ')}</th></tr></thead>
            <tbody>
              {principleSets.map(([n, a, n2, a2]) => <tr key={n}><td><b>{t(n, n2)}</b></td><td>{t(a, a2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('The lecturer\'s examples: a recommender that gives women many promotions and older men none breaks the ACM duty to be fair. A hacked smart fridge that spoils a shop\'s fresh food is the security principle failing. The ACM code also asks you to keep learning and hold high standards in your own work.', 'ตัวอย่างของอาจารย์: ระบบแนะนำที่ให้ผู้หญิงได้โปรโมชันมาก แต่ผู้ชายสูงวัยไม่ได้เลย ผิดหน้าที่ด้านความเป็นธรรมของ ACM ตู้เย็นอัจฉริยะที่ถูกแฮ็กจนของสดในร้านเสียคือหลักความมั่นคงปลอดภัยล้มเหลว จรรยาบรรณ ACM ยังขอให้เรียนรู้ต่อเนื่องและรักษามาตรฐานสูงในงานของตัวเอง')}</p>
        {tip('The lists agree on transparency, accountability and human rights. Signing up to a list is not the same as following it.', 'ทุกรายการตรงกันเรื่อง transparency, accountability และสิทธิมนุษยชน การลงนามรับรองไม่ได้แปลว่าปฏิบัติตาม')}
      </section>

      {/* 08 BIAS */}
      <section className="lesson" id="bias">
        {head(7)}
        <p>{t('AI repeats the patterns in its data, so any bias in the data, or in the people who build and use the model, comes out in its decisions. Slide 21 names eight types.', 'AI ทำซ้ำรูปแบบในข้อมูล bias ใดๆ ในข้อมูล หรือในคนที่สร้างและใช้โมเดล จึงออกมาในการตัดสินใจของมัน สไลด์ 21 ระบุไว้แปดประเภท')}</p>
        <BiasExplorer en={en} />
        <h3 className="sub-title">{t('Seven ways to reduce it', 'เจ็ดวิธีลด bias')}</h3>
        <ol>{MITIGATION.map(([a, b]) => <li key={a}>{t(a, b)}</li>)}</ol>
        <p>{t('The lecturer\'s examples: when the class you care about is rare, such as one real threat among millions of travellers, resample so the model sees enough of it. Cover every age and gender. Keep checking and retraining after the model goes live.', 'ตัวอย่างของอาจารย์: เมื่อ class ที่สนใจหายาก เช่น ภัยจริงหนึ่งรายในผู้เดินทางหลายล้านคน ให้ resample เพื่อให้โมเดลเห็นมากพอ ครอบคลุมทุกช่วงอายุและเพศ และตรวจสอบและฝึกใหม่ต่อเนื่องหลังใช้งานจริง')}</p>
        {warn('A company once asked the lecturer to advise on an app that judged job applicants by their faces on CCTV. The lecturer refused: nobody could explain its decisions, and judging people by their face is unfair hiring.', 'บริษัทหนึ่งเคยขอให้อาจารย์เป็นที่ปรึกษาแอปที่ตัดสินผู้สมัครงานจากหน้าตาในกล้องวงจรปิด อาจารย์ปฏิเสธ เพราะไม่มีใครอธิบายการตัดสินใจของมันได้ และการตัดสินคนจากหน้าตาคือการคัดคนอย่างไม่เป็นธรรม', ['A case the lecturer refused', 'กรณีที่อาจารย์ปฏิเสธ'])}
      </section>

      {/* 09 ART */}
      <section className="lesson" id="art">
        {head(8)}
        <p>{t('The last deck is by Virginia Dignum. AI is not just an algorithm. It is socio-technical: the system plus the people, rules and organizations around it. AI systems have autonomy, interact with people and adapt over time.', 'สไลด์ชุดสุดท้ายเป็นของ Virginia Dignum AI ไม่ใช่แค่อัลกอริทึม มันเป็น socio-technical: ตัวระบบรวมกับคน กฎ และองค์กรรอบๆ ระบบ AI มีความเป็นอิสระ โต้ตอบกับคน และปรับตัวตามเวลา')}</p>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>{t('What AI does well', 'AI ทำอะไรได้ดี')}</h4>
            <ul>{aiCan.map(([a, b]) => <li key={a}>{t(a, b)}</li>)}</ul>
          </div>
          <div className="compare-card">
            <h4>{t('What it cannot do yet', 'สิ่งที่ยังทำไม่ได้')}</h4>
            <ul>{aiCannot.map(([a, b]) => <li key={a}>{t(a, b)}</li>)}</ul>
          </div>
        </div>
        <p>{t('So AI is not intelligence. Add a little noise to a photo of a panda and a model calls it a gibbon. A few stickers on a stop sign and it reads a speed limit. An LLM can draft your project abstract, but it does not know why you care about the project.', 'AI จึงไม่ใช่ความฉลาด เติม noise นิดหน่อยในภาพแพนด้า โมเดลบอกว่าเป็นชะนี แปะสติกเกอร์บนป้ายหยุด มันอ่านเป็นป้ายจำกัดความเร็ว LLM ร่าง abstract โปรเจกต์ให้ได้ แต่ไม่รู้ว่าทำไมคุณถึงใส่ใจโปรเจกต์นั้น')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>ART</th><th>{t('Covers', 'ครอบคลุม')}</th></tr></thead>
            <tbody>
              {artRows.map(([n, a, b]) => <tr key={n}><td><b>{n}</b></td><td>{t(a, b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('Dignum asks: 95% accurate with no explanation, or 80% accurate and traceable? The lecturer would trust the 80%. And the dilemma: a self-driving car carrying four people cannot brake in time. Hit the barrier or the four people crossing? Someone has to set that rule in advance, and own it.', 'Dignum ถามว่า แม่น 95% แต่อธิบายไม่ได้ หรือแม่น 80% แต่ตามรอยได้ อาจารย์จะเชื่อ 80% และทางเลือกที่ยาก: รถขับเองที่มีคนนั่งสี่คนเบรกไม่ทัน จะชนแผงกั้นหรือคนสี่คนที่กำลังข้าม ต้องมีคนตั้งกฎนั้นไว้ล่วงหน้า และรับผิดชอบมัน')}</p>
        <ul>
          <li>{t('In design: the way you build AI considers its effect on society.', 'in design: วิธีสร้าง AI คำนึงถึงผลต่อสังคม')}</li>
          <li>{t('By design: the AI itself reasons about ethics as part of its behaviour.', 'by design: ตัว AI ให้เหตุผลเชิงจริยธรรมเป็นส่วนหนึ่งของพฤติกรรม')}</li>
          <li>{t('For designers: the people who build it follow regulation, certification, standards and codes of conduct.', 'for designers: คนที่สร้างทำตามกฎระเบียบ การรับรอง มาตรฐาน และจรรยาบรรณ')}</li>
        </ul>
        <p>{t('Design for values turns a value such as fairness into norms, such as equal resources or equal opportunity, and then into functions of the system. A glass box approach means doing the right thing and doing it right: state the values and decisions openly, and check inputs and outputs against them. When the AI cannot decide safely, keep a human in the loop, approving before it acts, or at least a human on the loop, watching and able to step in.', 'design for values แปลงคุณค่าอย่าง fairness เป็นบรรทัดฐาน เช่น ทรัพยากรเท่ากันหรือโอกาสเท่ากัน แล้วเป็นฟังก์ชันของระบบ glass box หมายถึงทำสิ่งที่ถูกและทำให้ถูกวิธี: ระบุคุณค่าและการตัดสินใจอย่างเปิดเผย และตรวจ input กับ output เทียบกับมัน เมื่อ AI ตัดสินใจอย่างปลอดภัยไม่ได้ ให้มี human in the loop ที่อนุมัติก่อนลงมือ หรืออย่างน้อย human on the loop ที่คอยดูและเข้าแทรกได้')}</p>
        <p>{t('Pick a case to see which principles it touches:', 'เลือกกรณีเพื่อดูว่าเกี่ยวกับหลักการข้อไหน:')}</p>
        <CaseLens en={en} />
        {tip('Dignum\'s close: AI systems are tools that people make. We set the purpose. AI can give answers, but we ask the questions.', 'บทสรุปของ Dignum: ระบบ AI เป็นเครื่องมือที่คนสร้าง เรากำหนดเป้าหมาย AI ให้คำตอบได้ แต่เราเป็นคนตั้งคำถาม')}
      </section>

      {/* 10 EXAM */}
      <section className="lesson" id="exam">
        {head(9)}
        <div className="callout">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('From the lecturer', 'จากอาจารย์')}</span>
          <ul>
            <li>{t('Ethics questions are scenarios, not fill in the blank. You read a situation and pick the principle at stake, or the right action in a dilemma.', 'ข้อสอบ ethics เป็นสถานการณ์ ไม่ใช่เติมคำ อ่านสถานการณ์แล้วเลือกหลักการที่เกี่ยวข้อง หรือการกระทำที่ถูกในทางเลือกที่ยาก')}</li>
            <li>{t('Know what bias and discrimination are, safety against liability, how to handle conflicting priorities, and human in the loop against human on the loop.', 'รู้ว่า bias และการเลือกปฏิบัติคืออะไร safety เทียบกับ liability วิธีจัดการลำดับความสำคัญที่ขัดกัน และ human in the loop เทียบกับ human on the loop')}</li>
            <li>{t('The exam rules are on ', 'กติกาการสอบอยู่ใน ')}<Link to="/int182/class11#exam" style={link}>{t('Class 11', 'คลาส 11')}</Link>{t('. ', ' ')}<Link to="/int182/cheatsheet" style={link}>{t('The cheat sheet', 'หน้าสรุปสำหรับสอบ')}</Link>{t(' has an ethics section.', ' มีส่วน ethics')}</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
