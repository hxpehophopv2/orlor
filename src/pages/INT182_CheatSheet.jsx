import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT182_CHEATSHEET } from '../data/int182';
import { distances, compare, fit, formulas, costRows, choose, methods, peas, envTraits, agentTypes, searchAlgos, mlTypes, kTradeoff } from '../data/int182Tables';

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
  ['Minimax', 'Max-Value / Min-Value', 'Max takes the highest, min the lowest. Alpha-beta skips branches that cannot change the answer.', 'max เลือกสูงสุด min เลือกต่ำสุด alpha-beta ข้ามกิ่งที่เปลี่ยนคำตอบไม่ได้'],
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
        <button type="button" className="hero-chip vis-btn no-print" onClick={() => window.print()}>
          {t('Print or save as PDF (A4, two sides)', 'พิมพ์หรือบันทึกเป็น PDF (A4 สองหน้า)')}
        </button>
      </div>

      <section className="lesson" id="metrics">
        {sec(0)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Predicted Yes', 'ทำนาย Yes')}</th><th>{t('Predicted No', 'ทำนาย No')}</th></tr></thead>
            <tbody>
              <tr><td><b>{t('Actual Yes', 'จริง Yes')}</b></td><td>TP</td><td>FN</td></tr>
              <tr><td><b>{t('Actual No', 'จริง No')}</b></td><td>FP</td><td>TN</td></tr>
            </tbody>
          </table>
        </div>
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

      <section className="lesson" id="classifiers">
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

      <section className="lesson" id="formulas">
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

      <section className="lesson" id="choose">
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

      <section className="lesson" id="cost">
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

      <section className="lesson" id="estimation">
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

      <section className="lesson" id="fit">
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
      </section>

      <section className="lesson" id="peas">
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

      <section className="lesson" id="environments">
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

      <section className="lesson" id="agent-types">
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

      <section className="lesson" id="search">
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
      </section>

      <section className="lesson" id="ml">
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
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
