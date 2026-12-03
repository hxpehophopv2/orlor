import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT182_CHEATSHEET } from '../data/int182';
import { distances, compare, fit, formulas, costRows, choose, methods, peas, envTraits, agentTypes, searchAlgos, mlTypes, kTradeoff, activations, nnTypes, canCannot, searchTerms, ethicsGov, aiCan, aiCannot, infoVsDash, context5w1h, chartGallery } from '../data/int182Tables';
import { BIAS_TYPES, MITIGATION } from '../components/int182Math';
import { MetricsMinis, FitTrio, BfsDfs, ActShapes, CurveShapes, NetMinis, VizMinis } from '../components/CheatVisuals';

// [name, formula, English note, Thai note]. Formulas from classes 3 to 7.
const FORMULAS = [
  ['Entropy', '-Σ p log₂ p', 'Mess in a group. 0 is pure, 1 is a 50/50 split.', 'ความมั่วของกลุ่ม 0 คือบริสุทธิ์ 1 คือครึ่งต่อครึ่ง'],
  ['Gini', '1 - Σ p²', 'Two classes: 0 to 0.5.', 'สอง class: 0 ถึง 0.5'],
  ['Weighted Gini', 'Σ (nᵢ / n) × Giniᵢ', 'Pick the split with the lowest value.', 'เลือก split ที่ค่าต่ำสุด'],
  ['Support', 'freq(A and B) / all', 'How common the pair is.', 'คู่นี้พบบ่อยแค่ไหน'],
  ['Confidence', 'freq(A and B) / freq(A)', 'How often B follows A.', 'เจอ A แล้วเจอ B บ่อยแค่ไหน'],
  ['Lift', 'Confidence / Support(B)', '1 means no link. Above 1 means A raises B.', '1 คือไม่เกี่ยวกัน มากกว่า 1 คือ A ทำให้ B มากขึ้น'],
  ['Naive Bayes', 'P(C|X) ∝ P(C) × Π P(xᵢ|C)', 'Compare the score per class. The larger wins.', 'เทียบคะแนนแต่ละ class ตัวที่มากกว่าชนะ'],
  ['Sigmoid', '1 / (1 + e^-z)', 'Output 0 to 1. Cut at 0.5.', 'ผลลัพธ์ 0 ถึง 1 ตัดที่ 0.5'],
  ['OvR / OvO', 'k models / k(k-1)/2 models', '4 classes: 4 models or 6 pairs.', '4 class: 4 โมเดล หรือ 6 คู่'],
  ['Cost', 'Σ count × cost per cell', 'Lower is better. Same test total.', 'ยิ่งต่ำยิ่งดี ยอดรวม test ต้องเท่ากัน'],
  ['AUC', '1 perfect, 0.5 coin, below 0.5 reversed', '0.9+ excellent, 0.8 good, 0.7 fair, 0.6 poor.', '0.9+ ดีเยี่ยม 0.8 ดี 0.7 พอใช้ 0.6 แย่'],
  ['A*', 'f(n) = g(n) + h(n)', 'Optimal if h is admissible (never overestimates) and consistent (h(n) <= h(n\') + c).', 'ดีที่สุดถ้า h เป็น admissible (ไม่ประมาณเกิน) และ consistent (h(n) <= h(n\') + c)'],
  ['k-NN', 'k odd, k < √n', 'Majority of the k nearest. Small k overfits, large k underfits. Scale features first.', 'เสียงข้างมากของ k จุดที่ใกล้สุด k เล็กเกิน overfit k ใหญ่เกิน underfit ปรับสเกล feature ก่อน'],
  ['SSE / MSE / RMSE', 'Σe² / (Σe² ÷ n) / √MSE', 'Errors 8, 13, 1, 3: SSE 243, MSE 60.75, RMSE 7.79.', 'error 8, 13, 1, 3: SSE 243, MSE 60.75, RMSE 7.79'],
  ['Perceptron', 'z = Σ xᵢwᵢ + b, y = f(z)', 'One straight line. AND and OR work, XOR does not.', 'เส้นตรงเส้นเดียว AND และ OR ได้ XOR ไม่ได้'],
  ['Minimax', 'Max-Value / Min-Value', 'Max takes the highest, min the lowest. Alpha-beta skips branches that cannot change the answer.', 'max เลือกสูงสุด min เลือกต่ำสุด alpha-beta ข้ามกิ่งที่เปลี่ยนคำตอบไม่ได้'],
];

// One-line definitions for the eight bias types, in BIAS_TYPES order: [English, Thai].
const BIAS_DEF = [
  ['Data does not represent everyone the model is used on.', 'ข้อมูลไม่ได้แทนทุกคนที่โมเดลถูกใช้'],
  ['Comes from how the model is designed or what it optimizes.', 'มาจากการออกแบบโมเดลหรือสิ่งที่มันทำให้ดีที่สุด'],
  ['Keeping the data or results that match what you believe.', 'เก็บข้อมูลหรือผลที่ตรงกับสิ่งที่เชื่อ'],
  ['Features measured or recorded unevenly across groups.', 'feature ถูกวัดหรือบันทึกไม่เท่ากันในแต่ละกลุ่ม'],
  ['A generative model repeats the dominant look in its data.', 'โมเดล generative ซ้ำภาพที่เด่นในข้อมูล'],
  ['What gets recorded does not match how often it happens.', 'สิ่งที่บันทึกไม่ตรงกับความถี่ที่เกิดจริง'],
  ['People over-trust the automated output and stop checking.', 'คนเชื่อผลจากระบบอัตโนมัติเกินไปจนเลิกตรวจ'],
  ['Favouring people in your own group.', 'เข้าข้างคนในกลุ่มตัวเอง'],
];

export default function INT182_CheatSheet() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const t = (a, b) => (en ? a : b);
  const sec = (i) => <h2 className="section-title">{INT182_CHEATSHEET.sections[i][1]}</h2>;

  return (
    <main className="int182-theme cheat">
      <div className="hero">
        <h1>{INT182_CHEATSHEET.title}</h1>
        <p className="sub">{t('INT182, Classes 6 to 13', 'INT182 คลาส 6 ถึง 13')}</p>
        <button type="button" className="hero-chip vis-btn no-print" onClick={() => window.print()}>
          {t('Print or save as PDF (A4, two sides)', 'พิมพ์หรือบันทึกเป็น PDF (A4 สองหน้า)')}
        </button>
      </div>

      <section className="lesson g1" id="metrics">
        {sec(0)}
        <MetricsMinis en={en} />
        <div className="tbl-wrap">
          <table>
            <tbody>
              {formulas.map(([n, f, a, b]) => (
                <tr key={n}><td><b>{n}</b></td><td><code>{f}</code></td><td>{t(a, b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g1" id="classifiers">
        {sec(1)}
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
        <div className="tbl-wrap">
          <table>
            <tbody>
              {distances.map(([n, a, b, c, d]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, c)}</td><td>{t(b, d)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g1" id="formulas">
        {sec(2)}
        <div className="tbl-wrap">
          <table>
            <tbody>
              {FORMULAS.map(([n, f, a, b]) => (
                <tr key={n}><td><b>{n}</b></td><td><code>{f}</code></td><td>{t(a, b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g1" id="choose">
        {sec(3)}
        <div className="tbl-wrap">
          <table>
            <tbody>
              {choose.map(([n, a, b, c, a2, b2, c2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td><td>{t(c, c2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g1" id="cost">
        {sec(4)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('FP costs', 'FP เสียอะไร')}</th><th>{t('FN costs', 'FN เสียอะไร')}</th></tr></thead>
            <tbody>
              {costRows.map(([n, a, b, n2, a2, b2]) => (
                <tr key={n}><td><b>{t(n, n2)}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g1" id="estimation">
        {sec(5)}
        <div className="tbl-wrap">
          <table>
            <tbody>
              <tr><td><b>Train / validation / test</b></td><td colSpan="2">{t('70 / 10 / 20. Test is used once, at the end.', '70 / 10 / 20 ใช้ test ครั้งเดียวตอนท้าย')}</td></tr>
              {methods.map(([n, a, b]) => (
                <tr key={n}><td><b>{n}</b></td><td colSpan="2">{t(a, b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g1" id="fit">
        {sec(6)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Train error', 'error ตอน train')}</th><th>{t('Test error', 'error ตอน test')}</th><th>{t('Also called', 'เรียกอีกอย่าง')}</th></tr></thead>
            <tbody>
              {fit.map(([n, a, b, , , a2, b2, c2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td><td>{c2 || '-'}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <FitTrio en={en} />
      </section>

      <section className="lesson g2" id="peas">
        {sec(7)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Performance', 'วัดผล')}</th><th>{t('Environment', 'สภาพแวดล้อม')}</th><th>{t('Actuators', 'ลงมือทำ')}</th><th>{t('Sensors', 'รับรู้')}</th></tr></thead>
            <tbody>
              {peas.filter(([n]) => n !== 'Cucumber sorter').map(([n, nTh, p, e, a, sn]) => (
                <tr key={n}><td><b>{t(n, nTh)}</b></td><td>{t(p[0], p[1])}</td><td>{t(e[0], e[1])}</td><td>{t(a[0], a[1])}</td><td>{t(sn[0], sn[1])}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g2" id="environments">
        {sec(8)}
        <div className="tbl-wrap">
          <table>
            <tbody>
              {envTraits.map(([a, b, a2, b2]) => (
                <tr key={a}><td><b>{t(a, a2)}</b></td><td>{t(b, b2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g2" id="agent-types">
        {sec(9)}
        <div className="tbl-wrap">
          <table>
            <tbody>
              {agentTypes.map(([n, a, b]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, b)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g2" id="search">
        {sec(10)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Frontier', 'frontier')}</th><th>h</th><th>g</th><th>{t('Shortest path', 'เส้นทางสั้นสุด')}</th></tr></thead>
            <tbody>
              {searchAlgos.map(([n, f, h, g, s]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(f[0], f[1])}</td><td>{h ? t('Yes', 'ใช่') : t('No', 'ไม่')}</td><td>{g ? t('Yes', 'ใช่') : t('No', 'ไม่')}</td><td>{t(s[0], s[1])}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <BfsDfs en={en} />
        <div className="tbl-wrap">
          <table>
            <tbody>
              {searchTerms.map(([n, a, b]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a.split('. ')[0], b.split(' เช่น')[0])}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g3" id="ml">
        {sec(11)}
        <div className="tbl-wrap">
          <table>
            <tbody>
              {mlTypes.map(([n, a, , a2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td></tr>
              ))}
              {kTradeoff.slice(0, 2).map(([n, a, b]) => (
                <tr key={n}><td><b>k-NN, {n.toLowerCase()}</b></td><td>{t(a, b)}</td></tr>
              ))}
              <tr><td><b>Mitchell</b></td><td>{t('Experience E, task T, performance P. Name a metric for P.', 'ประสบการณ์ E งาน T ผลงาน P ให้ระบุตัวชี้วัดสำหรับ P')}</td></tr>
              <tr><td><b>{t('Curse of dimensionality', 'curse of dimensionality')}</b></td><td>{t('With many features, every point is about as far as every other, so "nearest" stops meaning much. Drop or combine features.', 'เมื่อมี feature มาก ทุกจุดห่างกันพอๆ กัน คำว่า "ใกล้ที่สุด" จึงแทบไม่มีความหมาย ให้ตัดหรือรวม feature')}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('ML can', 'ML ทำได้')}</th><th>{t('ML cannot', 'ML ทำไม่ได้')}</th></tr></thead>
            <tbody>
              {canCannot.map(([n, a, b, a2, b2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td><td>{t(b, b2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g3" id="nn">
        {sec(12)}
        <div className="tbl-wrap">
          <table>
            <tbody>
              {activations.map(([n, r]) => (
                <tr key={n}><td><b>{n}</b></td><td><code>{r}</code></td></tr>
              ))}
              <tr><td><b>Epoch</b></td><td>{t('One full pass over every training row.', 'การป้อนข้อมูลฝึกครบทุกแถวหนึ่งรอบ')}</td></tr>
              <tr><td><b>{t('Learning rate', 'learning rate')}</b></td><td>{t('Too small: slow. Too large: overshoots and can jump into another valley. May stop in a local minimum.', 'เล็กไป: ช้า ใหญ่ไป: กระโดดเลยและอาจข้ามไปอีกหุบ อาจหยุดที่ local minimum')}</td></tr>
              <tr><td><b>Min-max</b></td><td><code>(x - min) / (max - min)</code> {t('$4M on $0.1M to $5M ≈ 0.8.', '$4M บนช่วง $0.1M ถึง $5M ≈ 0.8')}</td></tr>
              <tr><td><b>{t('Val loss vs train loss', 'val loss เทียบ train loss')}</b></td><td>{t('A bit above: fine. Far above: overfit. About equal and high: underfit. Below: something is wrong.', 'สูงกว่าเล็กน้อย: ปกติ สูงกว่ามาก: overfit ใกล้เคียงและสูง: underfit ต่ำกว่า: มีอะไรผิด')}</td></tr>
            </tbody>
          </table>
        </div>
        <ActShapes en={en} />
        <CurveShapes en={en} />
        <NetMinis en={en} />
        <div className="tbl-wrap">
          <table>
            <tbody>
              {nnTypes.map(([n, a, , a2]) => (
                <tr key={n}><td><b>{n}</b></td><td>{t(a, a2)}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g4" id="ethics">
        {sec(13)}
        <div className="tbl-wrap">
          <table>
            <tbody>
              <tr><td><b>{t('Principles', 'หลักการ')}</b></td><td>{t('Fairness, transparency, accountability, privacy, safety.', 'fairness, transparency, accountability, privacy, safety')}</td></tr>
              <tr><td><b>ART</b></td><td>{t('Accountability: explain and justify, design for values. Responsibility: autonomy, the chain of people, human-like AI. Transparency: data, process, algorithm, choices.', 'accountability: อธิบายและให้เหตุผล ออกแบบตามคุณค่า responsibility: ความเป็นอิสระ สายของคน AI ที่เหมือนคน transparency: ข้อมูล กระบวนการ อัลกอริทึม ทางเลือก')}</td></tr>
              <tr><td><b>{t('The loop', 'loop')}</b></td><td>{t('In: a person approves before the AI acts. On: the AI acts, a person watches and can step in.', 'in: คนอนุมัติก่อน AI ลงมือ on: AI ลงมือ คนคอยดูและเข้าแทรกได้')}</td></tr>
              <tr><td><b>{t('AI can', 'AI ทำได้')}</b></td><td>{aiCan.map(([a, b]) => t(a, b)).join(' ')}</td></tr>
              <tr><td><b>{t('AI cannot (yet)', 'AI ยังทำไม่ได้')}</b></td><td>{aiCannot.map(([a, b]) => t(a, b)).join(' ')}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Ethics', 'ethics')}</th><th>{t('Governance', 'governance')}</th></tr></thead>
            <tbody>
              {ethicsGov.map(([r, a, b]) => <tr key={r[0]}><td><b>{t(r[0], r[1])}</b></td><td>{t(a[0], a[1])}</td><td>{t(b[0], b[1])}</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="tbl-wrap">
          <table>
            <tbody>
              {BIAS_TYPES.map((b, i) => <tr key={b.name}><td><b>{b.name}</b></td><td>{t(BIAS_DEF[i][0], BIAS_DEF[i][1])}</td></tr>)}
              <tr><td><b>{t('Reduce bias', 'ลด bias')}</b></td><td>{MITIGATION.map(([a, b], i) => (i && en ? a[0].toLowerCase() + a.slice(1) : t(a, b))).join(', ')}.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="lesson g4" id="viz">
        {sec(14)}
        <div className="tbl-wrap">
          <table>
            <tbody>
              <tr><td><b>{t('Cue ranking', 'อันดับ cue')}</b></td><td>{t('Position, length, angle, area, volume, shade. Bar axes start at 0.', 'ตำแหน่ง ความยาว มุม พื้นที่ ปริมาตร เฉดสี แกนแท่งเริ่มที่ 0')}</td></tr>
              <tr><td><b>Pareto</b></td><td>{t('Bars sorted largest first plus a cumulative % line. 80% of effects from 20% of causes.', 'แท่งเรียงจากมากไปน้อยพร้อมเส้น % สะสม ผล 80% มาจากสาเหตุ 20%')}</td></tr>
              <tr><td><b>{t('Sankey vs ribbon', 'Sankey เทียบ ribbon')}</b></td><td>{t('Sankey: flow between stages, width = amount, bands split and merge. Ribbon: rank order over time, bands swap places.', 'Sankey: การไหลระหว่างขั้น ความกว้าง = ปริมาณ แถบแยกและรวม ribbon: ลำดับตามเวลา แถบสลับที่')}</td></tr>
              <tr><td><b>{t('Chart, graph, plot', 'chart, graph, plot')}</b></td><td>{t('Chart: any data picture. Graph: a line or relation on axes. Plot: points on coordinates.', 'chart: ภาพข้อมูลทุกแบบ graph: เส้นหรือความสัมพันธ์บนแกน plot: จุดบนพิกัด')}</td></tr>
              <tr><td><b>{t('Four components', 'สี่องค์ประกอบ')}</b></td><td>{t('Visual cues, coordinate system, scale, context. Scales: linear, log, categorical, time.', 'visual cue, coordinate system, scale, บริบท สเกล: เชิงเส้น log หมวดหมู่ เวลา')}</td></tr>
            </tbody>
          </table>
        </div>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Infographic', 'infographic')}</th><th>{t('Dashboard', 'dashboard')}</th></tr></thead>
            <tbody>
              {infoVsDash.map(([r, a, b]) => <tr key={r[0]}><td><b>{t(r[0], r[1])}</b></td><td>{t(a[0], a[1])}</td><td>{t(b[0], b[1])}</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="tbl-wrap">
          <table>
            <tbody>
              {context5w1h.map(([q, a, b]) => <tr key={q}><td><b>{q}</b></td><td>{t(a.split('. ')[0], b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <div className="tbl-wrap">
          <table>
            <tbody>
              {chartGallery.map(([j, c, , j2]) => <tr key={j}><td><b>{t(j, j2)}</b></td><td>{c}</td></tr>)}
            </tbody>
          </table>
        </div>
        <VizMinis en={en} />
      </section>
    </main>
  );
}
