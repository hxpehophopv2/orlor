import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { INT182 } from '../data/int182';
import { rich182 } from '../components/Gloss';
import { envTraits, agentTypes } from '../data/int182Tables';
import { PeasExplorer, PacmanScore, ExpertRules, FuzzyWasher, EnvExercise, AiFamily } from '../components/INT182Visuals';
import { Lightbulb, TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });
const link = { color: 'var(--orange-dark)' };

// [year, English, Thai]. Years and spans follow slide 18; Deep Blue, Watson and AlphaGo are from the lecture and slide 35.
const TIMELINE = [
  ['1943', 'McCulloch and Pitts: a Boolean circuit model of the brain.', 'McCulloch และ Pitts: โมเดลวงจร Boolean ของสมอง'],
  ['1950', 'Turing publishes the paper behind the Turing Test.', 'Turing ตีพิมพ์บทความที่เป็นที่มาของ Turing Test'],
  ['1956', 'The Dartmouth meeting adopts the name "artificial intelligence".', 'การประชุมที่ Dartmouth ตั้งชื่อ "artificial intelligence"'],
  ['1970 to 1990', 'Knowledge-based approaches. Expert systems boom from 1980 to 1988.', 'แนวทางที่ใช้ความรู้ expert system รุ่งเรืองช่วง 1980 ถึง 1988'],
  ['1988 to 1993', 'The AI winter: expert systems bust and funding stops.', 'AI winter: expert system ล้มและทุนวิจัยหยุด'],
  ['1990 to 2012', 'Statistical approaches. Probability and uncertainty return.', 'แนวทางเชิงสถิติ ความน่าจะเป็นและความไม่แน่นอนกลับมา'],
  ['1997', 'IBM Deep Blue beats Kasparov at chess.', 'IBM Deep Blue ชนะ Kasparov ในหมากรุก'],
  ['2011', 'Watson beats the Jeopardy champions.', 'Watson ชนะแชมป์ Jeopardy'],
  ['2012', 'Deep learning takes off: big data, big compute, cheap GPUs and the cloud.', 'deep learning ขึ้นมา: big data, compute มหาศาล, GPU ราคาถูกและ cloud'],
  ['2016', 'DeepMind AlphaGo beats a top Go player.', 'DeepMind AlphaGo ชนะผู้เล่นโกะระดับสูง'],
  ['Now', 'GPT-style models, then AI agents and agentic AI.', 'โมเดลแบบ GPT แล้วต่อด้วย AI agent และ agentic AI'],
];

export default function INT182_Class8() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // underline each glossary term once per page
  const t = (a, b) => rich182(en ? a : b, en, seen);
  const { title, sections } = INT182[8];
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

      {/* 01 WHAT */}
      <section className="lesson" id="what">
        {head(0)}
        <p>{t('AI can make a decision for a person or do a task for them. The lecturer\'s example: a journalist friend lets AI draft short news pieces, spends the saved time on columns, and still checks every fact.', 'AI ตัดสินใจแทนคนหรือทำงานแทนคนได้ ตัวอย่างของอาจารย์: เพื่อนที่เป็นนักข่าวให้ AI ร่างข่าวสั้น เอาเวลาที่เหลือไปเขียนคอลัมน์ และยังตรวจข้อเท็จจริงทุกอย่างเอง')}</p>
        <p>{t('General-purpose AI like the robots of science fiction is still very hard. Special-purpose AI, such as reading medical films, already works. That is the difference between AGI and narrow AI.', 'AI ทั่วไปแบบหุ่นยนต์ในหนังไซไฟยังยากมาก ส่วน AI เฉพาะทาง เช่น อ่านฟิล์มทางการแพทย์ ใช้งานได้แล้ว นี่คือความต่างระหว่าง AGI กับ narrow AI')}</p>
        <h3 className="sub-title">{t('Four ways to define AI', 'สี่แบบของการนิยาม AI')}</h3>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Humanly', 'แบบมนุษย์')}</th><th>{t('Rationally', 'อย่างสมเหตุสมผล')}</th></tr></thead>
            <tbody>
              <tr><td><b>{t('Think', 'คิด')}</b></td><td>{t('Unlikely soon.', 'ยังไม่น่าเร็วๆ นี้')}</td><td>{t('More feasible.', 'ทำได้มากกว่า')}</td></tr>
              <tr><td><b>{t('Act', 'กระทำ')}</b></td><td>{t('Cannot laugh or cry by itself.', 'หัวเราะหรือร้องไห้เองไม่ได้')}</td><td><b>{t('Most feasible now. The course follows this one.', 'ทำได้มากที่สุดตอนนี้ วิชานี้ใช้แบบนี้')}</b></td></tr>
            </tbody>
          </table>
        </div>
        <p>{t('Defining AI by action sidesteps the question of whether the system is conscious.', 'การนิยาม AI ที่การกระทำ ทำให้ไม่ต้องตอบว่าระบบมีจิตสำนึกหรือไม่')}</p>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>Turing Test (1950)</h4>
            <p>{t('A questioner sends text and gets text back without knowing whether a human or a machine answered. If they cannot tell, the machine counts as intelligent. The slides note an AI that cleared all 48 CAPTCHA levels in September 2026, and the lecturer calls the test outdated.', 'ผู้ถามส่งข้อความและได้ข้อความตอบกลับ โดยไม่รู้ว่าคนหรือเครื่องตอบ ถ้าแยกไม่ออก เครื่องนั้นถือว่าฉลาด สไลด์บอกว่ามี AI ผ่าน CAPTCHA ครบ 48 ระดับในเดือนกันยายน 2026 และอาจารย์บอกว่าการทดสอบนี้ล้าสมัยแล้ว')}</p>
          </div>
          <div className="compare-card">
            <h4>Chinese Room (Searle, 1980)</h4>
            <p>{t('A person who knows no Chinese follows a rulebook that turns Chinese input into Chinese output. The answers look fluent and the person understands nothing. It is the black-box picture, and the reason we want explainable AI.', 'คนที่ไม่รู้ภาษาจีนทำตามคู่มือที่แปลงข้อความจีนเป็นคำตอบจีน คำตอบดูคล่องแต่คนนั้นไม่เข้าใจอะไรเลย นี่คือภาพของกล่องดำ และเป็นเหตุผลที่เราต้องการ explainable AI')}</p>
          </div>
        </div>
      </section>

      {/* 02 HISTORY */}
      <section className="lesson" id="history">
        {head(1)}
        <ol className="timeline">
          {TIMELINE.map(([y, a, b]) => (
            <li key={y}><span className="year">{y}</span><span>{t(a, b)}</span></li>
          ))}
        </ol>
        <h3 className="sub-title">{t('Expert systems', 'Expert system')}</h3>
        <p>{t('In the 1980s an expert system held tens to hundreds of IF-THEN rules for one narrow field, such as oil drilling or finding which bacteria cause an illness. A hospital with no senior doctor could still use one.', 'ในยุค 1980 expert system เก็บกฎ IF-THEN หลักสิบถึงหลักร้อยข้อสำหรับงานแคบๆ เช่น การขุดเจาะน้ำมัน หรือหาว่าแบคทีเรียตัวไหนทำให้ป่วย โรงพยาบาลที่ไม่มีหมอรุ่นใหญ่ก็ยังใช้ได้')}</p>
        <ExpertRules en={en} />
        <h3 className="sub-title">{t('Fuzzy logic', 'Fuzzy logic')}</h3>
        <p>{t('Fuzzy logic, pushed by Japan in the mid-1980s, handles uncertainty. Values are not only black or white (0 or 1) but anything in between. Rice cookers, washing machines and refrigerators use it. A washing machine with 10 kg of laundry runs the full cycle of about an hour. With two T-shirts it uses about 0.2 of that.', 'fuzzy logic ที่ญี่ปุ่นผลักดันช่วงกลางทศวรรษ 1980 รับมือกับความไม่แน่นอน ค่าไม่ได้มีแค่ขาวหรือดำ (0 หรือ 1) แต่เป็นค่าใดก็ได้ระหว่างนั้น หม้อหุงข้าว เครื่องซักผ้า และตู้เย็นใช้อยู่ เครื่องซักผ้าที่ใส่ผ้า 10 กก. ซักรอบเต็มราว 1 ชั่วโมง ถ้ามีเสื้อยืดสองตัวจะใช้ราว 0.2 ของรอบนั้น')}</p>
        <FuzzyWasher en={en} />
        <p>{t('Deep learning took off around 2012. It handles audio, images and video, not only rows and columns. Cheap, powerful NVIDIA chips made training affordable, and cloud computing spread the load.', 'deep learning ขึ้นมาราวปี 2012 รับเสียง ภาพ และวิดีโอได้ ไม่ใช่แค่แถวและคอลัมน์ ชิป NVIDIA ที่ถูกและแรงทำให้ฝึกโมเดลได้ในราคาที่จ่ายไหว และ cloud ช่วยกระจายงาน')}</p>
      </section>

      {/* 03 FAMILY */}
      <section className="lesson" id="family">
        {head(2)}
        <AiFamily en={en} />
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Traditional AI', 'AI แบบดั้งเดิม')}</th><th>{t('Modern AI', 'AI สมัยใหม่')}</th></tr></thead>
            <tbody>
              <tr><td><b>{t('Works on', 'ทำงานกับ')}</b></td><td>{t('Symbols and rules (symbolic processing)', 'สัญลักษณ์และกฎ (symbolic processing)')}</td><td>{t('Numbers (signal processing): buy = 1.0, do not buy = 0.0, maybe = 0.4', 'ตัวเลข (signal processing): ซื้อ = 1.0, ไม่ซื้อ = 0.0, อาจซื้อ = 0.4')}</td></tr>
              <tr><td><b>{t('Examples', 'ตัวอย่าง')}</b></td><td>{t('Expert systems, Prolog, Lisp, fuzzy logic, shallow networks', 'expert system, Prolog, Lisp, fuzzy logic, shallow network')}</td><td>{t('Deep neural networks, Python, Bayesian statistics', 'deep neural network, Python, สถิติแบบ Bayesian')}</td></tr>
              <tr><td><b>{t('Hardware', 'ฮาร์ดแวร์')}</b></td><td>CPU</td><td>GPU</td></tr>
            </tbody>
          </table>
        </div>
        <p>{t('Data science is not exactly a subset of ML. It applies ML algorithms such as decision trees and regression to business data. The lecturer says AI and data science are not black-and-white different. LLMs (ChatGPT, Gemini, Mistral, DeepSeek) are only one corner of AI.', 'data science ไม่ใช่ส่วนย่อยของ ML เป๊ะๆ แต่เอา algorithm ของ ML เช่น decision tree และ regression ไปใช้กับข้อมูลธุรกิจ อาจารย์บอกว่า AI กับ data science ไม่ได้ต่างกันแบบขาวดำ LLM (ChatGPT, Gemini, Mistral, DeepSeek) เป็นแค่มุมหนึ่งของ AI')}</p>
      </section>

      {/* 04 REAL */}
      <section className="lesson" id="real">
        {head(3)}
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card">
            <h4>{t('Inventory drone', 'โดรนนับสต็อก')}</h4>
            <p>{t('Counting stock took 30 people 3 days. A drone that reads QR codes and box counts does it in half a day on one 4-hour charge.', 'การนับสต็อกใช้คน 30 คน 3 วัน โดรนที่อ่าน QR code และนับกล่องทำเสร็จในครึ่งวัน ด้วยแบตเตอรี่ 4 ชั่วโมงหนึ่งครั้ง')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Tomato robot', 'หุ่นยนต์เก็บมะเขือเทศ')}</h4>
            <p>{t('Computer vision classifies in real time: a green tomato is about 14 to 22% ripe, a red one is 100%. The agent must pick without bruising.', 'computer vision จำแนกแบบเรียลไทม์: มะเขือเทศเขียวสุกราว 14 ถึง 22% ลูกแดงสุก 100% agent ต้องเก็บโดยไม่ช้ำ')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Robotics', 'หุ่นยนต์')}</h4>
            <p>{t('A physical robot plus an intelligent agent, plus mechatronics: joints, motors and a battery.', 'หุ่นยนต์จริงรวมกับ intelligent agent และ mechatronics: ข้อต่อ มอเตอร์ และแบตเตอรี่')}</p>
          </div>
          <div className="compare-card">
            <h4>Waymo</h4>
            <p>{t('Robotaxis in a San Francisco parking lot at night hit a communication error. Reversing cars and honking set off a chain reaction. AI must learn to handle errors.', 'robotaxi ในลานจอดรถที่ซานฟรานซิสโกตอนกลางคืนเจอข้อผิดพลาดในการสื่อสาร รถที่ถอยและบีบแตรทำให้เกิดปฏิกิริยาต่อเนื่อง AI ต้องเรียนรู้ที่จะจัดการข้อผิดพลาด')}</p>
          </div>
        </div>
        <p>{t('Radiology is another case: AI trained on millions of scans can locate the problem area, give a risk level, and classify TB, lung cancer or pneumonia.', 'รังสีวิทยาก็เป็นอีกกรณี AI ที่ฝึกจากภาพสแกนนับล้านหาตำแหน่งที่ผิดปกติ ให้ระดับความเสี่ยง และจำแนกวัณโรค มะเร็งปอด หรือปอดอักเสบได้')}</p>
      </section>

      {/* 05 AGENTS */}
      <section className="lesson" id="agents">
        {head(4)}
        <p>{t('An agent perceives its environment through sensors (input) and acts on it through actuators (output), in a loop. A rational agent picks the action that maximizes its expected utility.', 'agent รับรู้สภาพแวดล้อมผ่าน sensor (input) และกระทำต่อมันผ่าน actuator (output) วนเป็นลูป rational agent เลือกการกระทำที่ให้ expected utility สูงสุด')}</p>
        <p>{t('To design one, ask four things: the performance measure, the environment, the actuators and the sensors. That is PEAS.', 'การออกแบบ agent ให้ถามสี่เรื่อง คือตัววัดผล สภาพแวดล้อม actuator และ sensor นี่คือ PEAS')}</p>
        <h3 className="sub-title">{t('PEAS of four agents', 'PEAS ของ agent สี่ตัว')}</h3>
        <PeasExplorer en={en} />
        {tip('The in-class quiz: a cucumber farm sorts about 1,000 kg a day into 9 grades by shape and length. Sensor: a camera. Actuators: a conveyor belt, motors and a pusher arm.', 'โจทย์ในคาบ: ฟาร์มแตงกวาคัดแตงกวาราว 1,000 กก. ต่อวันเป็น 9 เกรดตามรูปทรงและความยาว sensor: กล้อง actuator: สายพาน มอเตอร์ และแขนผลัก')}
        <h3 className="sub-title">{t('A performance measure in numbers', 'ตัววัดผลเป็นตัวเลข')}</h3>
        <p>{t('Pacman scores -1 per move, +10 for food, +200 for a scared ghost, +500 for a win and -500 for being eaten. Reward is just the opposite of a penalty. Press events and watch the score.', 'Pacman ได้ -1 ต่อก้าว +10 เมื่อกินอาหาร +200 เมื่อกินผีที่กลัว +500 เมื่อชนะ และ -500 เมื่อถูกกิน รางวัลก็คือด้านตรงข้ามของบทลงโทษ กดเหตุการณ์แล้วดูคะแนน')}</p>
        <PacmanScore en={en} />
      </section>

      {/* 06 ENVIRONMENT */}
      <section className="lesson" id="environment">
        {head(5)}
        <p>{t('The environment type largely decides the agent design (slide 26).', 'ประเภทของ environment เป็นตัวกำหนดการออกแบบ agent เป็นส่วนใหญ่ (สไลด์ 26)')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('If the environment is', 'ถ้า environment')}</th><th>{t('then', 'agent')}</th></tr></thead>
            <tbody>
              {envTraits.map(([a, b, a2, b2]) => (
                <tr key={a}><td><b>{t(a, a2)}</b></td><td>{t(b, b2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>{t('A taxi needs knowledge of physics and speed laws. A diagnosis agent does not. A taxi turning left cannot predict whether a car is coming, so it is stochastic. A Mars rover must plan for rough terrain and stay in sunlight, or its battery dies.', 'แท็กซี่ต้องรู้ฟิสิกส์และกฎความเร็ว agent วินิจฉัยโรคไม่ต้อง แท็กซี่ที่เลี้ยวซ้ายทำนายไม่ได้ว่ามีรถมาหรือไม่ จึงเป็น stochastic ยานสำรวจดาวอังคารต้องวางแผนรับมือพื้นที่ขรุขระและต้องอยู่ในแสงแดด ไม่งั้นแบตเตอรี่หมด')}</p>
        <h3 className="sub-title">{t('The slide 25 exercise', 'แบบฝึกหัดสไลด์ 25')}</h3>
        <p>{t('Classify four environments on five traits. The slides left the table blank, so the key marks where each answer comes from. Pacman is only given as fully observable (the slide says the entire state is visible).', 'จำแนก environment สี่แบบตามห้าลักษณะ สไลด์ปล่อยตารางว่างไว้ เฉลยจึงบอกที่มาของแต่ละคำตอบ Pacman มีเฉลยแค่ข้อเห็นทั้งหมด (สไลด์บอกว่าเห็นสถานะทั้งหมด)')}</p>
        <EnvExercise en={en} />
      </section>

      {/* 07 AGENT TYPES */}
      <section className="lesson" id="agent-types">
        {head(6)}
        <div className="compare-grid" style={grid(240)}>
          {agentTypes.map(([n, a, b]) => (
            <div className="compare-card" key={n}>
              <h4>{n}</h4>
              <p>{t(a, b)}</p>
            </div>
          ))}
        </div>
        <p>{t('The slide 28 reflex agent for Pacman, in plain words:', 'agent แบบ reflex สำหรับ Pacman ในสไลด์ 28 เขียนเป็นคำพูดได้ว่า:')}</p>
        <code style={{ display: 'block', padding: '10px', overflowX: 'auto' }}>IF WEST is a legal move THEN go WEST ELSE STOP</code>
        {warn('A reflex agent cannot play every Pacman well, because Pacman is not quite fully observable: the power pellet timer is hidden. A lookup table that covers every case would be enormous.', 'agent แบบ reflex เล่น Pacman ได้ดีทุกกรณีไม่ได้ เพราะ Pacman ไม่ได้มองเห็นครบทั้งหมด: เวลาของเม็ดพลังถูกซ่อนไว้ และตารางค้นหาที่ครอบคลุมทุกกรณีจะใหญ่มหาศาล', ['Limit', 'ข้อจำกัด'])}
        <p>{t('Agents do not have to be robots. A smart-farm feeder and an Arduino robot that avoids table legs are agents too.', 'agent ไม่จำเป็นต้องเป็นหุ่นยนต์ ระบบให้อาหารในสมาร์ตฟาร์มและหุ่นยนต์ Arduino ที่เลี่ยงขาโต๊ะก็เป็น agent')}</p>
      </section>

      {/* 08 HUMANS */}
      <section className="lesson" id="humans">
        {head(7)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Easier for AI', 'AI ทำได้ง่ายกว่า')}</th><th>{t('Harder for AI', 'AI ทำได้ยากกว่า')}</th></tr></thead>
            <tbody>
              <tr>
                <td>{t('Clearly defined tasks that need education from humans: chess, logical inference from clear facts, probability in well-defined environments.', 'งานที่นิยามชัดและต้องใช้การศึกษาของมนุษย์: หมากรุก การอนุมานจากข้อเท็จจริงที่ชัด ความน่าจะเป็นในสภาพแวดล้อมที่นิยามชัด')}</td>
                <td>{t('Messy, ambiguous tasks that come naturally to humans. AI still lacks broad understanding of the world, common sense, learning from very few examples and out-of-the-box creativity.', 'งานที่ยุ่งเหยิงและกำกวมซึ่งมนุษย์ทำได้เป็นธรรมชาติ AI ยังขาดความเข้าใจโลกอย่างกว้าง สามัญสำนึก การเรียนจากตัวอย่างน้อยๆ และความคิดสร้างสรรค์นอกกรอบ')}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>{t('Humans still shine at adapting and self-checking, creativity, analogical reasoning and transfer learning, explaining their reasoning, humor, and tasks that need a broad understanding of the human world.', 'มนุษย์ยังเก่งเรื่องการปรับตัวและตรวจสอบตัวเอง ความคิดสร้างสรรค์ การให้เหตุผลเชิงเทียบเคียงและ transfer learning การอธิบายเหตุผลของตัวเอง อารมณ์ขัน และงานที่ต้องเข้าใจโลกของมนุษย์อย่างกว้าง')}</p>
        {tip('A heuristic is a rule of thumb that is usually good but not always optimal. The lecturer picks the restaurant with the long queue of students and riders.', 'heuristic คือกฎประสบการณ์ที่มักดีแต่ไม่ใช่ที่สุดเสมอไป อาจารย์เลือกร้านที่มีนักศึกษาและไรเดอร์ต่อคิวยาว')}
      </section>

      {/* 09 EXAM */}
      <section className="lesson" id="exam">
        {head(8)}
        <div className="callout">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('From the lecturer', 'จากอาจารย์')}</span>
          <ul>
            <li>{t('The final exam is multiple choice with one answer per question. Bring one A4 sheet, both sides, printed or handwritten, made by yourself, with your name and ID. It is collected with the exam.', 'ข้อสอบปลายภาคเป็นปรนัย ข้อละหนึ่งคำตอบ เอากระดาษ A4 ได้หนึ่งแผ่น สองหน้า พิมพ์หรือเขียนมือก็ได้ ต้องทำเอง ใส่ชื่อและรหัสนักศึกษา และเก็บไปพร้อมข้อสอบ')}</li>
            <li>{t('A basic or scientific calculator and a printed English dictionary are allowed. No phones.', 'ใช้เครื่องคิดเลขธรรมดาหรือวิทยาศาสตร์และพจนานุกรมอังกฤษแบบพิมพ์ได้ ห้ามใช้โทรศัพท์')}</li>
            <li>
              {t('You are not asked to memorize formulas. ', 'ไม่ต้องท่องสูตร ')}
              <Link to="/int182/cheatsheet" style={link}>{t('The cheat sheet', 'หน้าสรุปสำหรับสอบ')}</Link>
              {t(' has the tables and formulas to start your own sheet.', ' มีตารางและสูตรไว้เริ่มทำแผ่นของตัวเอง')}
            </li>
            <li>{t('Know what PEAS stands for, and be able to tell fully from partially observable, deterministic from stochastic, and the three agent types.', 'รู้ว่า PEAS ย่อมาจากอะไร แยก fully กับ partially observable, deterministic กับ stochastic ได้ และรู้จัก agent สามแบบ')}</li>
            <li>{t('The list of AI research areas from the Duke slides does not need to be memorized.', 'รายการงานวิจัย AI จากสไลด์ของ Duke ไม่ต้องท่อง')}</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
