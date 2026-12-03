import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { INT182 } from '../data/int182';
import { rich182 } from '../components/Gloss';
import { searchTerms, searchAlgos, aiParts, aiCapability, aiFunction, analytics } from '../data/int182Tables';
import { FifteenPuzzle, FrontierRace, SearchStepper, MinimaxTree } from '../components/INT182Visuals';
import { Lightbulb, TriangleAlert } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });
const link = { color: 'var(--orange-dark)' };
const codeBlock = { display: 'block', padding: '10px', overflowX: 'auto', whiteSpace: 'pre' };

// The game functions of a two-player search problem, from the CS50 notes. [name, English, Thai]
const GAME_FUNCS = [
  ['S₀', 'The initial state: an empty 3 by 3 board.', 'สถานะเริ่มต้น: กระดาน 3 คูณ 3 ที่ว่าง'],
  ['PLAYER(s)', 'Whose turn it is in state s: X or O.', 'ตาของใครในสถานะ s: X หรือ O'],
  ['ACTIONS(s)', 'The legal moves in state s: the free squares.', 'การเดินที่ทำได้ในสถานะ s: ช่องที่ยังว่าง'],
  ['RESULT(s, a)', 'The board after move a in state s.', 'กระดานหลังเดิน a ในสถานะ s'],
  ['TERMINAL(s)', 'True if the game is over: someone won or it is a tie.', 'เป็นจริงถ้าเกมจบแล้ว: มีคนชนะหรือเสมอ'],
  ['UTILITY(s)', 'The value of an end state: -1, 0 or +1.', 'ค่าของสถานะจบเกม: -1, 0 หรือ +1'],
];

export default function INT182_Class9() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // underline each glossary term once per page
  const t = (a, b) => rich182(en ? a : b, en, seen);
  const { title, sections } = INT182[9];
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
  const rows = (list) => list.map(([n, a, b]) => <tr key={n}><td><b>{n}</b></td><td>{t(a, b)}</td></tr>);
  const yn = (v) => (v ? t('Yes', 'ใช่') : t('No', 'ไม่'));

  return (
    <main className="int182-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>

      {/* 01 REVIEW */}
      <section className="lesson" id="review">
        {head(0)}
        <p>{t('The first half of the class reviewed a short industry note on AI. The lecturer said it does not need to be memorized word for word, so these tables keep only the parts worth knowing.', 'ครึ่งแรกของคาบทบทวนบทความสั้นๆ เรื่อง AI อาจารย์บอกว่าไม่ต้องท่องคำต่อคำ ตารางเหล่านี้จึงเก็บเฉพาะส่วนที่ควรรู้')}</p>
        <h3 className="sub-title">{t('An AI solution has three parts', 'AI หนึ่งระบบมีสามส่วน')}</h3>
        <div className="tbl-wrap"><table><tbody>{rows(aiParts)}</tbody></table></div>
        <h3 className="sub-title">{t('By capability', 'แบ่งตามความสามารถ')}</h3>
        <div className="tbl-wrap"><table><tbody>{rows(aiCapability)}</tbody></table></div>
        <h3 className="sub-title">{t('By function', 'แบ่งตามหน้าที่')}</h3>
        <div className="tbl-wrap"><table><tbody>{rows(aiFunction)}</tbody></table></div>
        <h3 className="sub-title">{t('Four kinds of analytics', 'analytics สี่แบบ')}</h3>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Answers', 'ตอบว่า')}</th><th>{t('Flight delay example', 'ตัวอย่างเที่ยวบินล่าช้า')}</th></tr></thead>
            <tbody>
              {analytics.map(([n, q, ex, q2, ex2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(q, q2)}</td><td>{t(ex, ex2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>{t('Black box or glass box', 'black box หรือ glass box')}</h4>
            <p>{t('When the answer matters, you want a glass box. An X-ray AI should circle the suspicious spot instead of only saying "stage 2". When accuracy is above 98%, as with post-office postcode readers, nobody needs the explanation.', 'ถ้าคำตอบสำคัญ ควรเป็น glass box AI อ่านเอกซเรย์ควรวงตำแหน่งที่น่าสงสัย ไม่ใช่แค่บอกว่า "ระยะ 2" แต่ถ้าแม่นเกิน 98% เช่นเครื่องอ่านรหัสไปรษณีย์ ก็ไม่ต้องอธิบาย')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Hallucination', 'hallucination')}</h4>
            <p>{t('An LLM learns from a corpus of millions of documents. With too little data, or noisy data, it gives confident wrong answers. Good training data is clean, varied and describes its limits.', 'LLM เรียนรู้จาก corpus ที่เป็นเอกสารหลายล้านฉบับ ถ้าข้อมูลน้อยหรือมี noise จะตอบผิดอย่างมั่นใจ ข้อมูลฝึกที่ดีต้องสะอาด หลากหลาย และบอกข้อจำกัดของมัน')}</p>
          </div>
        </div>
        {tip('Deep learning on a plain table of rows and columns is overkill. The lecturer\'s saying: riding an elephant to catch a grasshopper. A decision tree or a small neural network is enough.', 'ใช้ deep learning กับตารางแถวและคอลัมน์ธรรมดาเกินกำลัง คำพูดของอาจารย์: ขี่ช้างจับตั๊กแตน ใช้ decision tree หรือ neural network เล็กๆ ก็พอ')}
      </section>

      {/* 02 PROBLEMS */}
      <section className="lesson" id="problems">
        {head(1)}
        <p>{t('A normal algorithm such as bubble sort or quick sort runs fixed steps on its data. In AI search you do not know the path in advance. You describe the problem as states, start from an initial state, and apply actions until you reach a goal state.', 'อัลกอริทึมทั่วไปอย่าง bubble sort หรือ quick sort ทำตามขั้นตอนตายตัวกับข้อมูล ส่วน AI search เรายังไม่รู้เส้นทางล่วงหน้า เราอธิบายปัญหาเป็น state เริ่มจาก initial state แล้วทำ action ไปจนถึง goal state')}</p>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>{t('The KMUTT robot dog', 'หุ่นยนต์สุนัขของ KMUTT')}</h4>
            <p>{t('FIBO\'s robot dog walks around campus. Each three-way junction, such as the one in front of SIT, is a state on its map.', 'หุ่นยนต์สุนัขของ FIBO เดินรอบมหาวิทยาลัย ทางสามแยกแต่ละจุด เช่นหน้าตึก SIT คือ state หนึ่งบนแผนที่ของมัน')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('The hospital robot', 'หุ่นยนต์โรงพยาบาล')}</h4>
            <p>{t('It carries blood samples down a corridor to the lab and has to plan a way around a patient in a wheelchair.', 'มันขนตัวอย่างเลือดผ่านทางเดินไปห้องแล็บ และต้องวางแผนเลี่ยงผู้ป่วยที่นั่งรถเข็น')}</p>
          </div>
        </div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Term', 'คำ')}</th><th>{t('Meaning', 'ความหมาย')}</th></tr></thead>
            <tbody>{rows(searchTerms)}</tbody>
          </table>
        </div>
        <h3 className="sub-title">{t('The 15-puzzle', 'The 15-puzzle')}</h3>
        <p>{t('A state is one way the tiles are arranged. The state space is every arrangement you can reach by sliding tiles, which is 16!/2 of them. The goal test is "are the numbers in order". Slide a tile next to the blank and watch the actions change.', 'state คือการเรียงช่องแบบหนึ่ง state space คือทุกการเรียงที่ไปถึงได้โดยการเลื่อนช่อง ซึ่งมี 16!/2 แบบ goal test คือ "ตัวเลขเรียงตามลำดับหรือยัง" ลองเลื่อนช่องที่ติดกับช่องว่างแล้วดูว่า action เปลี่ยนไปอย่างไร')}</p>
        <FifteenPuzzle en={en} />
      </section>

      {/* 03 FRONTIER */}
      <section className="lesson" id="frontier">
        {head(2)}
        <p>{t('A node only holds information. The frontier is what manages the nodes. It starts with the initial state and an empty explored set, then repeats:', 'node แค่เก็บข้อมูล ส่วน frontier คือสิ่งที่จัดการ node เริ่มจาก initial state กับ explored set ที่ว่าง แล้วทำซ้ำ:')}</p>
        <ol>
          <li>{t('If the frontier is empty, stop. There is no solution.', 'ถ้า frontier ว่าง หยุด ไม่มี solution')}</li>
          <li>{t('Remove a node from the frontier.', 'หยิบ node หนึ่งตัวออกจาก frontier')}</li>
          <li>{t('If it holds the goal state, return the solution and stop.', 'ถ้าเป็น goal state ส่งคืน solution แล้วหยุด')}</li>
          <li>{t('Otherwise expand it: add the new nodes it reaches to the frontier, and add it to the explored set.', 'ถ้าไม่ใช่ ให้ขยายมัน: เพิ่ม node ใหม่ที่ไปถึงเข้า frontier และเพิ่มตัวมันเข้า explored set')}</li>
        </ol>
        <p>{t('One question is left: which node do you remove in step 2? A stack and a queue give two different searches. Step through both on the same graph.', 'เหลือคำถามเดียว: ขั้นที่ 2 หยิบ node ตัวไหน stack กับ queue ให้การค้นหาสองแบบที่ต่างกัน ลองไล่ทีละก้าวทั้งสองแบบบนกราฟเดียวกัน')}</p>
        <FrontierRace en={en} />
      </section>

      {/* 04 UNINFORMED */}
      <section className="lesson" id="uninformed">
        {head(3)}
        <p>{t('Both are uninformed search: they use only what they find by exploring, with no extra knowledge of the problem. The lecturer: BFS goes level by level with a queue, DFS goes deep and backtracks with a stack, and the explored set stops either from repeating a node.', 'ทั้งสองเป็น uninformed search: ใช้เฉพาะสิ่งที่พบจากการสำรวจ ไม่มีความรู้เพิ่มเกี่ยวกับปัญหา อาจารย์อธิบายว่า BFS ไปทีละระดับด้วย queue ส่วน DFS ลงลึกแล้วถอยกลับด้วย stack และ explored set ช่วยไม่ให้สองแบบนี้วนซ้ำ node เดิม')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Takes from the frontier', 'หยิบจาก frontier')}</th><th>{t('Pros', 'ข้อดี')}</th><th>{t('Cons', 'ข้อเสีย')}</th></tr></thead>
            <tbody>
              {searchAlgos.slice(0, 2).map(([n, f, , , , a, b, a2, b2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(f[0], f[1])}</td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>{t('Looking for your keys with DFS', 'หากุญแจด้วย DFS')}</h4>
            <p>{t('You start with your pants and empty every pocket, one at a time, before you look anywhere else.', 'คุณเริ่มที่กางเกงและควักทุกกระเป๋าทีละใบ แล้วค่อยไปหาที่อื่น')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Looking for your keys with BFS', 'หากุญแจด้วย BFS')}</h4>
            <p>{t('You check one pocket, then a drawer, then the table, and only go back to the second pocket after you have tried every place once.', 'คุณเช็กกระเป๋าหนึ่งใบ แล้วลิ้นชัก แล้วโต๊ะ และกลับมากระเป๋าใบที่สองก็ต่อเมื่อลองทุกที่ครั้งหนึ่งแล้ว')}</p>
          </div>
        </div>
        <p>{t('These two examples and the pros and cons come from the Harvard CS50 AI notes.', 'ตัวอย่างสองข้อนี้และข้อดีข้อเสียมาจากบันทึกของ Harvard CS50 AI')}</p>
      </section>

      {/* 05 INFORMED */}
      <section className="lesson" id="informed">
        {head(4)}
        <p>{t('Informed search uses extra knowledge of the problem. Like a person at a maze junction who can see which way points toward the exit, it uses a heuristic h(n): an estimate of how close a node is to the goal. In a maze the usual choice is Manhattan distance, the steps up, down and sideways to the goal, ignoring walls.', 'informed search ใช้ความรู้เพิ่มเกี่ยวกับปัญหา เหมือนคนที่ทางแยกในเขาวงกตเห็นว่าทางไหนชี้ไปทางออก มันใช้ heuristic h(n) คือค่าประมาณว่า node นี้ใกล้เป้าหมายแค่ไหน ในเขาวงกตมักใช้ Manhattan distance คือจำนวนก้าวขึ้น ลง และไปด้านข้างถึงเป้าหมาย โดยไม่สนกำแพง')}</p>
        <div className="compare-grid" style={grid(260)}>
          <div className="compare-card">
            <h4>{t('Greedy best-first', 'Greedy best-first')}</h4>
            <p>{t('Expands the node with the lowest h(n), the one that looks closest to the goal.', 'ขยาย node ที่ h(n) ต่ำสุด คือตัวที่ดูใกล้เป้าหมายที่สุด')}</p>
          </div>
          <div className="compare-card">
            <h4>A*</h4>
            <p>{t('Expands the node with the lowest f(n) = g(n) + h(n): the cost so far plus the estimate to go. If a path gets expensive, it goes back to an earlier option.', 'ขยาย node ที่ f(n) = g(n) + h(n) ต่ำสุด คือต้นทุนที่ผ่านมารวมค่าประมาณที่เหลือ ถ้าเส้นทางเริ่มแพง มันจะย้อนไปเลือกตัวเลือกก่อนหน้า')}</p>
          </div>
        </div>
        <code style={codeBlock}>f(n) = g(n) + h(n)</code>
        <p>{t('For A* to find the best path, h must be admissible (it never overestimates the true cost) and consistent (for every step of cost c from n to n\', h(n) ≤ h(n\') + c).', 'เพื่อให้ A* หาเส้นทางที่ดีที่สุดได้ h ต้อง admissible (ไม่ประมาณต้นทุนจริงเกิน) และ consistent (ทุกก้าวที่มีต้นทุน c จาก n ไป n\' ต้องได้ h(n) ≤ h(n\') + c)')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Takes from the frontier', 'หยิบจาก frontier')}</th><th>{t('Uses h', 'ใช้ h')}</th><th>{t('Uses g', 'ใช้ g')}</th><th>{t('Shortest path', 'เส้นทางสั้นสุด')}</th></tr></thead>
            <tbody>
              {searchAlgos.map(([n, f, h, g, s]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(f[0], f[1])}</td><td>{yn(h)}</td><td>{yn(g)}</td><td>{t(s[0], s[1])}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3 className="sub-title">{t('One maze, four searches', 'เขาวงกตเดียว สี่การค้นหา')}</h3>
        <SearchStepper en={en} />
        {warn('A heuristic can be wrong. Greedy and A* are only as good as the h they use, and in some problems they lose to uninformed search.', 'heuristic อาจผิดได้ Greedy และ A* ดีเท่า h ที่ใช้ และในบางปัญหาก็แพ้ uninformed search', ['Limit', 'ข้อจำกัด'])}
      </section>

      {/* 06 ADVERSARIAL */}
      <section className="lesson" id="adversarial">
        {head(5)}
        <p>{t('In adversarial search an opponent tries to reach the opposite goal, as in tic-tac-toe. Minimax scores a win for one side as +1 and for the other as -1. Max tries to get the highest value and min tries to get the lowest.', 'ใน adversarial search มีคู่แข่งที่พยายามไปเป้าหมายตรงข้าม เช่นในเกม tic-tac-toe minimax ให้คะแนนฝ่ายหนึ่งชนะเป็น +1 และอีกฝ่ายเป็น -1 max พยายามให้ได้ค่าสูงสุด ส่วน min พยายามให้ได้ค่าต่ำสุด')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Function', 'ฟังก์ชัน')}</th><th>{t('What it gives', 'ให้อะไร')}</th></tr></thead>
            <tbody>{rows(GAME_FUNCS)}</tbody>
          </table>
        </div>
        <p>{t('The algorithm simulates every game from the current state to the end. At each state it asks what the other player would do: max takes the highest of the values min can force, and min takes the lowest of the values max can force.', 'อัลกอริทึมจำลองทุกเกมจากสถานะปัจจุบันจนจบ ทุกสถานะจะถามว่าอีกฝ่ายจะทำอะไร max เลือกค่าสูงสุดในค่าที่ min บังคับได้ และ min เลือกค่าต่ำสุดในค่าที่ max บังคับได้')}</p>
        <code style={codeBlock}>{`Max-Value(state):             Min-Value(state):
  if Terminal(state):           if Terminal(state):
    return Utility(state)         return Utility(state)
  v = -infinity                 v = +infinity
  for each action:              for each action:
    v = Max(v, Min-Value(         v = Min(v, Max-Value(
          Result(state, action)))       Result(state, action)))
  return v                      return v`}</code>
        <h3 className="sub-title">{t('Alpha-beta pruning', 'Alpha-beta pruning')}</h3>
        <p>{t('Alpha-beta pruning skips work that cannot change the answer. Say max has a first action worth 4. While checking the second action, min shows an option worth 3. Min will take 3 or something lower, which is already worse than 4 for max, so the other options of that branch are not worth checking.', 'alpha-beta pruning ข้ามงานที่เปลี่ยนคำตอบไม่ได้ สมมติ max มีการกระทำแรกที่ได้ 4 ตอนตรวจการกระทำที่สอง min เจอทางเลือกที่ได้ 3 min จะเลือก 3 หรือต่ำกว่า ซึ่งแย่กว่า 4 ของ max อยู่แล้ว ทางเลือกที่เหลือของกิ่งนั้นจึงไม่ต้องตรวจ')}</p>
        <MinimaxTree en={en} />
        <h3 className="sub-title">{t('Depth-limited minimax', 'Depth-limited minimax')}</h3>
        <p>{t('Tic-tac-toe has 255,168 possible games, which a computer handles easily. Chess has about 10²⁹⁰⁰⁰, which is impossible. Depth-limited minimax looks only a set number of moves ahead and scores the unfinished board with an evaluation function, such as the pieces each side has and where they stand. The better that function, the better the play. This is the lecturer\'s "evaluate the board, heuristic score" step.', 'tic-tac-toe มีเกมที่เป็นไปได้ 255,168 เกม ซึ่งคอมพิวเตอร์จัดการได้ง่าย หมากรุกมีราว 10²⁹⁰⁰⁰ ซึ่งเป็นไปไม่ได้ depth-limited minimax มองล่วงหน้าแค่จำนวนก้าวที่กำหนด แล้วให้คะแนนกระดานที่ยังไม่จบด้วย evaluation function เช่นหมากที่แต่ละฝ่ายมีและตำแหน่งของมัน ฟังก์ชันนี้ยิ่งดี การเล่นยิ่งดี นี่คือขั้น "ประเมินกระดาน ให้คะแนนแบบ heuristic" ที่อาจารย์พูดถึง')}</p>
      </section>

      {/* 07 EXAM */}
      <section className="lesson" id="exam">
        {head(6)}
        <div className="callout">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('Exam notes', 'โน้ตสำหรับสอบ')}</span>
          <ul>
            <li>{t('The lecturer gave no exam hints this class. The final is one A4 sheet, both sides, made by yourself.', 'คาบนี้อาจารย์ไม่ได้บอกแนวข้อสอบ ข้อสอบปลายภาคอนุญาตกระดาษ A4 หนึ่งแผ่น สองหน้า ที่ทำเอง')}</li>
            <li>{t('Worth putting on the sheet: stack (DFS) against queue (BFS), f(n) = g(n) + h(n), admissible and consistent, and the minimax idea with the alpha-beta cut.', 'ควรใส่ในแผ่น: stack (DFS) เทียบ queue (BFS), f(n) = g(n) + h(n), admissible และ consistent, และแนวคิด minimax กับการตัดแบบ alpha-beta')}</li>
            <li>
              <Link to="/int182/cheatsheet" style={link}>{t('The cheat sheet', 'หน้าสรุปสำหรับสอบ')}</Link>
              {t(' has the search table and the formulas.', ' มีตารางการค้นหาและสูตรไว้ให้')}
            </li>
          </ul>
        </div>
      </section>
    </main>
  );
}
