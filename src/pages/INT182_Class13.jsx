import React from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../context/I18nContext';
import { INT182 } from '../data/int182';
import { rich182 } from '../components/Gloss';
import { vizHistory, infoVsDash, context5w1h, sankeyRibbon, chartGallery } from '../data/int182Tables';
import { GranularityDrill, CueRanking, TruncatedAxis, ParetoBuilder, SankeyDiagram, LogScale } from '../components/INT182Visuals';
import { TriangleAlert, Lightbulb } from 'lucide-react';

const iconRow = { display: 'flex', alignItems: 'center', gap: '8px' };
const grid = (min) => ({ gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))` });
const link = { color: 'var(--orange-dark)' };
const codeBlock = { display: 'block', padding: '10px', overflowX: 'auto', whiteSpace: 'pre' };
// A sparkline is small enough to sit inside a sentence. Toy index values.
const SPARK = [42, 44, 43, 47, 46, 50, 49, 53, 52, 55];
const spark = SPARK.map((v, i) => `${i ? 'L' : 'M'}${i * 6} ${14 - (v - 42) * 1}`).join(' ');

export default function INT182_Class13() {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const seen = new Set(); // underline each glossary term once per page
  const t = (a, b) => rich182(en ? a : b, en, seen);
  const { title, sections } = INT182[13];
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

      {/* 01 WHY */}
      <section className="lesson" id="why">
        {head(0)}
        <p>{t('A picture is worth a thousand words. People drew to record things long before they wrote.', 'ภาพหนึ่งภาพแทนคำนับพัน คนวาดเพื่อบันทึกมานานก่อนจะเขียนหนังสือ')}</p>
        <ol className="timeline">
          {vizHistory.map(([y, a, b]) => <li key={y}><span className="year">{y}</span><span>{t(a, b)}</span></li>)}
        </ol>
        <p>{t('In data science, data visualization shows up twice: during exploratory data analysis, when you look at the data yourself, and at the end, when you show results to people who decide. AI can draw the charts for you now. You still need to understand them, or you cannot check what it made.', 'ใน data science data visualization โผล่สองที่: ตอน exploratory data analysis ที่เราดูข้อมูลเอง และตอนท้ายที่นำผลไปเสนอคนตัดสินใจ ตอนนี้ AI วาด chart ให้ได้ แต่เรายังต้องเข้าใจมัน ไม่อย่างนั้นจะตรวจสิ่งที่มันทำไม่ได้')}</p>
        <p>{t('Visualization is a spectrum from statistical graphics to data art. Wherever a chart sits on it, there is no visualization without data.', 'visualization เป็นสเปกตรัมตั้งแต่กราฟิกเชิงสถิติไปจนถึง data art ไม่ว่า chart จะอยู่ตรงไหน ไม่มีข้อมูลก็ไม่มี visualization')}</p>
      </section>

      {/* 02 KINDS */}
      <section className="lesson" id="kinds">
        {head(1)}
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>{t('Infographic', 'infographic')}</th><th>{t('Dashboard', 'dashboard')}</th></tr></thead>
            <tbody>
              {infoVsDash.map(([r, a, b]) => <tr key={r[0]}><td><b>{t(r[0], r[1])}</b></td><td>{t(a[0], a[1])}</td><td>{t(b[0], b[1])}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('An infographic still needs a title, the time period and the source. Formal colours look professional. Spell-check it in both Thai and English: one typo on a poster costs you credibility.', 'infographic ยังต้องมีชื่อเรื่อง ช่วงเวลา และแหล่งที่มา สีแบบเป็นทางการดูมืออาชีพ ตรวจตัวสะกดทั้งไทยและอังกฤษ พิมพ์ผิดคำเดียวบนโปสเตอร์ก็เสียความน่าเชื่อถือ')}</p>
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card">
            <h4>{t('Document visualization', 'document visualization')}</h4>
            <p>{t('Pictures of text, such as a word cloud of a news article, where the most frequent words are biggest.', 'ภาพของข้อความ เช่น word cloud ของข่าว ที่คำที่พบบ่อยที่สุดตัวใหญ่ที่สุด')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Scientific visualization', 'scientific visualization')}</h4>
            <p>{t('Simulation and physical data, such as the path of Cyclone Mocha in 2023, earthquake damage in Turkey, or airflow over a wing.', 'ข้อมูลจำลองและข้อมูลทางกายภาพ เช่น เส้นทางพายุไซโคลนโมคาในปี 2023 ความเสียหายจากแผ่นดินไหวในตุรกี หรือการไหลของอากาศรอบปีก')}</p>
          </div>
        </div>
        {tip('Chart, graph or plot? A chart is the broad word for any data picture. A graph draws a line or a relationship on axes. A plot marks points on a coordinate system.', 'chart, graph หรือ plot? chart เป็นคำกว้างสำหรับภาพข้อมูลทุกแบบ graph วาดเส้นหรือความสัมพันธ์บนแกน plot วางจุดบน coordinate system')}
      </section>

      {/* 03 CONTEXT */}
      <section className="lesson" id="context">
        {head(2)}
        <p>{t('Without context, data is useless, and so is any chart made from it. The lecturer compared it to a prompt: the more context you give, the better the answer. Ask 5W1H.', 'ไม่มีบริบท ข้อมูลก็ไร้ประโยชน์ และ chart ที่ทำจากมันก็เช่นกัน อาจารย์เปรียบกับ prompt: ยิ่งให้บริบทมาก คำตอบยิ่งดี ให้ถาม 5W1H')}</p>
        <div className="tbl-wrap">
          <table>
            <tbody>
              {context5w1h.map(([q, a, b]) => <tr key={q}><td><b>{q}</b></td><td>{t(a, b)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <p>{t('The lecturer showed the ', 'อาจารย์เปิด ')}<a href="https://www.leidenranking.com" target="_blank" rel="noreferrer" style={link}>CWTS Leiden Ranking</a>{t(' as a good example: next to its charts it publishes its methodology, where the data comes from, which indicators it uses and how it counts.', ' เป็นตัวอย่างที่ดี: นอกจาก chart ยังเผยแพร่ methodology ว่าข้อมูลมาจากไหน ใช้ตัวชี้วัดอะไร และนับอย่างไร')}</p>
        <h3 className="sub-title">{t('Uncertainty', 'ความไม่แน่นอน')}</h3>
        <p>{t('Most data comes from a sample, so every estimate has a margin of error, such as 70% plus or minus 3%. The lecturer\'s candy jar: one candy tells you little about the jar, and a bigger random sample, where every candy has an equal chance, tells you more. About 30 or more is the usual rule of thumb. Rankings that combine many measurements carry even more uncertainty.', 'ข้อมูลส่วนใหญ่มาจากตัวอย่าง ทุกค่าประมาณจึงมี margin of error เช่น 70% บวกลบ 3% โหลลูกอมของอาจารย์: ลูกอมเม็ดเดียวบอกอะไรเกี่ยวกับทั้งโหลได้น้อย ตัวอย่างสุ่มที่ใหญ่ขึ้น ที่ทุกเม็ดมีโอกาสถูกหยิบเท่ากัน บอกได้มากกว่า ราว 30 ขึ้นไปเป็นหลักคร่าวๆ ที่ใช้กัน การจัดอันดับที่รวมหลายค่าวัดยิ่งมีความไม่แน่นอนมาก')}</p>
        <h3 className="sub-title">{t('Look beyond the average', 'มองให้ไกลกว่าค่าเฉลี่ย')}</h3>
        <p>{t('A total or a mean tells only a small part of the story. Change the granularity and new patterns show up. The slides use US fatal crashes:', 'ผลรวมหรือค่าเฉลี่ยบอกเรื่องราวได้แค่ส่วนเล็กๆ เปลี่ยน granularity แล้วจะเห็นรูปแบบใหม่ สไลด์ใช้อุบัติเหตุร้ายแรงในสหรัฐ:')}</p>
        <GranularityDrill en={en} />
        <p>{t('An outlier that stands out may be something to fix. A change over time may be a signal that something good or bad is happening.', 'outlier ที่โดดออกมาอาจเป็นสิ่งที่ต้องแก้ การเปลี่ยนแปลงตามเวลาอาจเป็นสัญญาณว่ามีอะไรดีหรือไม่ดีเกิดขึ้น')}</p>
      </section>

      {/* 04 COMPONENTS */}
      <section className="lesson" id="components">
        {head(3)}
        <p>{t('Every chart is built from four components, with data driving them all: visual cues, a coordinate system, a scale, and context. Visual cues are what people see: position, length, angle, area, volume, colour shade, shape and direction. The coordinate system can be Cartesian (x and y), polar (angle and radius) or geographic (a map). Without one, you have shapes floating on a blank page.', 'ทุก chart สร้างจากองค์ประกอบสี่อย่าง โดยมีข้อมูลขับเคลื่อน: visual cue, coordinate system, scale และบริบท visual cue คือสิ่งที่คนเห็น: ตำแหน่ง ความยาว มุม พื้นที่ ปริมาตร เฉดสี รูปทรง และทิศทาง coordinate system อาจเป็น Cartesian (x และ y) polar (มุมและรัศมี) หรือ geographic (แผนที่) ถ้าไม่มีก็เป็นแค่รูปทรงลอยบนหน้าว่าง')}</p>
        <CueRanking en={en} />
        <p>{t('Researchers ranked how accurately people read each cue. Position is best, then length, angle, area, volume, and colour shade last. That is why bar charts usually beat pie charts. The slides add a caveat: the ranking does not make pie charts evil.', 'นักวิจัยจัดอันดับว่าคนอ่านแต่ละ cue ได้แม่นแค่ไหน ตำแหน่งดีที่สุด ตามด้วยความยาว มุม พื้นที่ ปริมาตร และเฉดสีท้ายสุด bar chart จึงมักดีกว่า pie chart สไลด์เตือนว่าอันดับนี้ไม่ได้แปลว่า pie chart เลว')}</p>
        <div className="compare-grid" style={grid(240)}>
          <div className="compare-card">
            <h4>{t('Pie vs donut', 'pie กับ donut')}</h4>
            <p>{t('A pie\'s slices are parts of one whole and must add up to 100%. A donut removes the centre, so you read the arc length instead of the angle, and the hole can hold a label.', 'ชิ้นของ pie เป็นส่วนของทั้งหมดเดียวและต้องรวมได้ 100% donut ตัดตรงกลางออก จึงอ่านความยาวส่วนโค้งแทนมุม และรูตรงกลางใส่ป้ายได้')}</p>
          </div>
          <div className="compare-card">
            <h4>{t('Map projections', 'map projection')}</h4>
            <p>{t('Every flat map distorts the globe. The common Mercator map makes Africa look small, yet the US, China, India and much of Europe fit inside it.', 'แผนที่แบนทุกแบบบิดลูกโลก แผนที่ Mercator ที่ใช้กันทั่วไปทำให้แอฟริกาดูเล็ก แต่สหรัฐ จีน อินเดีย และยุโรปส่วนใหญ่ใส่เข้าไปในแอฟริกาได้')}</p>
          </div>
        </div>
      </section>

      {/* 05 SCALES */}
      <section className="lesson" id="scales">
        {head(4)}
        <p>{t('Scales come in four kinds: linear, logarithmic, categorical (such as grades or star ratings) and time.', 'สเกลมีสี่แบบ: เชิงเส้น logarithmic หมวดหมู่ (เช่น เกรดหรือดาว) และเวลา')}</p>
        <LogScale en={en} />
        <p>{t('Use a log scale when the data spans a wide range, or when percent change matters more than raw counts. US state populations on a linear axis bunch at the bottom with a few states on top. On a log axis you can read them all.', 'ใช้สเกล log เมื่อข้อมูลมีช่วงกว้าง หรือเมื่อเปอร์เซ็นต์การเปลี่ยนแปลงสำคัญกว่าจำนวนดิบ ประชากรแต่ละรัฐของสหรัฐบนแกนเชิงเส้นกองอยู่ด้านล่าง มีไม่กี่รัฐอยู่ด้านบน บนแกน log อ่านได้ทุกรัฐ')}</p>
        <h3 className="sub-title">{t('Start bars at zero', 'แท่งต้องเริ่มที่ศูนย์')}</h3>
        <TruncatedAxis en={en} />
        {warn('A bar\'s length is its value, so a bar chart\'s axis has to start at 0. Cut the axis and small differences look dramatic.', 'ความยาวของแท่งคือค่าของมัน แกนของ bar chart จึงต้องเริ่มที่ 0 ตัดแกนแล้วความต่างเล็กๆ จะดูรุนแรง', ['Truncated axis', 'truncated axis'])}
        <p>{t('Framing matters too. People expect jobs gained to go up and jobs lost to go down, so draw losses as negative bars.', 'การจัดกรอบก็สำคัญ คนคาดว่างานที่เพิ่มจะชี้ขึ้นและงานที่หายจะชี้ลง ให้วาดงานที่หายเป็นแท่งติดลบ')}</p>
      </section>

      {/* 06 PARETO */}
      <section className="lesson" id="pareto">
        {head(5)}
        <p>{t('A Pareto chart puts bars in order from largest to smallest and adds a line for the running total as a percentage, on a second axis at the right. It was named after Vilfredo Pareto, an Italian economist. Factories use it to find which defects to fix first.', 'Pareto chart เรียงแท่งจากมากไปน้อย และเพิ่มเส้นผลรวมสะสมเป็นเปอร์เซ็นต์บนแกนที่สองด้านขวา ตั้งชื่อตาม Vilfredo Pareto นักเศรษฐศาสตร์ชาวอิตาลี โรงงานใช้มันหาว่าควรแก้ข้อบกพร่องไหนก่อน')}</p>
        <ParetoBuilder en={en} />
        <p>{t('The 80/20 rule: roughly 80% of the effects come from 20% of the causes. The lecturer\'s examples: 20% of products bring in 80% of the revenue, and 80% of the risk comes from 20% of the sources. It is a rule of thumb, not a law.', 'กฎ 80/20: ผลราว 80% มาจากสาเหตุราว 20% ตัวอย่างของอาจารย์: สินค้า 20% ทำรายได้ 80% และความเสี่ยง 80% มาจากแหล่ง 20% เป็นหลักคร่าวๆ ไม่ใช่กฎตายตัว')}</p>
      </section>

      {/* 07 FLOW */}
      <section className="lesson" id="flow">
        {head(6)}
        <p>{t('A Sankey diagram shows how a quantity flows from left to right through stages. The width of each band is the amount. Bands can split and merge again. Python and Power BI both have it built in.', 'Sankey diagram แสดงว่าปริมาณไหลจากซ้ายไปขวาผ่านขั้นต่างๆ อย่างไร ความกว้างของแต่ละแถบคือปริมาณ แถบแยกและรวมกันได้ Python และ Power BI มีให้ใช้ทั้งคู่')}</p>
        <SankeyDiagram en={en} />
        <div className="tbl-wrap">
          <table>
            <thead><tr><th></th><th>Sankey</th><th>{t('Ribbon chart', 'ribbon chart')}</th></tr></thead>
            <tbody>
              {sankeyRibbon.map(([r, a, b]) => <tr key={r[0]}><td><b>{t(r[0], r[1])}</b></td><td>{t(a[0], a[1])}</td><td>{t(b[0], b[1])}</td></tr>)}
            </tbody>
          </table>
        </div>
        {tip('The lecturer said these may be on the exam: what a Sankey diagram shows, what a Pareto chart shows, and how a ribbon chart differs from a Sankey.', 'อาจารย์บอกว่าอาจออกสอบ: Sankey diagram แสดงอะไร Pareto chart แสดงอะไร และ ribbon chart ต่างจาก Sankey อย่างไร')}
      </section>

      {/* 08 GALLERY */}
      <section className="lesson" id="gallery">
        {head(7)}
        <p>{t('Most of the second deck is a gallery from the Plotly and Seaborn libraries. Pick a chart by the job it does:', 'สไลด์ชุดที่สองส่วนใหญ่เป็นแกลเลอรีจากไลบรารี Plotly และ Seaborn เลือก chart ตามงานที่ต้องการ:')}</p>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>{t('Job', 'งาน')}</th><th>{t('Charts', 'chart')}</th><th>{t('Use it for', 'ใช้กับ')}</th></tr></thead>
            <tbody>
              {chartGallery.map(([j, c, a, j2, a2]) => <tr key={j}><td><b>{t(j, j2)}</b></td><td>{c}</td><td>{t(a, a2)}</td></tr>)}
            </tbody>
          </table>
        </div>
        <h3 className="sub-title">{t('Stem-and-leaf', 'stem-and-leaf')}</h3>
        <p>{t('John Tukey made it popular, along with the box plot. Split each number into a stem, the tens, and a leaf, the ones. The list becomes a sideways histogram that still keeps every value. The lecturer\'s example:', 'John Tukey ทำให้แพร่หลาย พร้อมกับ box plot แยกตัวเลขแต่ละตัวเป็น stem คือหลักสิบ และ leaf คือหลักหน่วย รายการจะกลายเป็น histogram แนวนอนที่ยังเก็บทุกค่าไว้ ตัวอย่างของอาจารย์:')}</p>
        <code style={codeBlock}>{'4 | 1 1\n5 |\n6 | 0 2 4 5 5 9\n7 |\n8 |\n9 |\n\n' + (en ? 'key: 6 | 2 = 62. An empty row means no values there.' : 'key: 6 | 2 = 62 แถวว่างคือไม่มีค่าในช่วงนั้น')}</code>
        <p>{t('It suits small datasets. For larger ones, use a histogram or a box plot. Points beyond 1.5 IQR from the box are outliers. ', 'เหมาะกับข้อมูลชุดเล็ก ถ้าข้อมูลมากให้ใช้ histogram หรือ box plot จุดที่ห่างจากกล่องเกิน 1.5 IQR คือ outlier ')}<Link to="/int182/class2#boxplot" style={link}>{t('Class 2 has a box plot to play with.', 'คลาส 2 มี box plot ให้ลองเล่น')}</Link></p>
        <p>{t('A violin plot adds a mirrored density curve, so it shows several peaks where a box plot cannot. A boxen plot stacks extra boxes, so a dataset of 100,000 rows does not turn into a cloud of outlier dots. A sparkline is a tiny trend line inside text, like the stock index here ', 'violin plot เพิ่มเส้น density สะท้อนสองข้าง จึงเห็นหลายยอดที่ box plot แสดงไม่ได้ boxen plot ซ้อนกล่องเพิ่ม ข้อมูล 100,000 แถวจึงไม่กลายเป็นกลุ่มจุด outlier sparkline คือเส้นแนวโน้มเล็กๆ ในข้อความ อย่างดัชนีหุ้นตรงนี้ ')}<svg viewBox="0 0 56 16" width="56" height="16" role="img" aria-label={en ? 'A rising sparkline.' : 'sparkline ที่ขึ้น'} style={{ verticalAlign: 'middle' }}><path d={spark} fill="none" stroke="var(--orange-dark)" strokeWidth="1.5" /></svg>{t(' (toy values).', ' (ค่าจำลอง)')}</p>
      </section>

      {/* 09 HIGHLIGHT */}
      <section className="lesson" id="highlight">
        {head(8)}
        <p>{t('When you explore data alone, you know what you are looking at. An audience does not. Words and layout guide them: titles, labels, a readable font and a logical order.', 'ตอนสำรวจข้อมูลคนเดียว เรารู้ว่ากำลังดูอะไร ผู้ชมไม่รู้ คำและการจัดวางช่วยนำทาง: ชื่อเรื่อง ป้าย ฟอนต์ที่อ่านง่าย และลำดับที่มีเหตุผล')}</p>
        <ul>
          <li>{t('Highlight: colour the bars that matter, such as the years a record was broken. On a dashboard, highlight on hover.', 'highlight: ใส่สีแท่งที่สำคัญ เช่น ปีที่ทำลายสถิติ บน dashboard ให้ไฮไลต์เมื่อเลื่อนเมาส์ผ่าน')}</li>
          <li>{t('Annotate: point at an odd value with a line or arrow and say what it is. Explain how to read an unusual chart, such as the equal-pay diagonal on a scatter plot of men\'s and women\'s pay.', 'annotation: ชี้ค่าที่แปลกด้วยเส้นหรือลูกศร แล้วบอกว่าคืออะไร อธิบายวิธีอ่าน chart ที่ไม่คุ้นเคย เช่น เส้นทแยงค่าจ้างเท่ากันบน scatter plot ค่าจ้างชายและหญิง')}</li>
          <li>{t('Add a reference: a national average or median line gives a sense of scale. Every reference line needs a reason to be there.', 'เพิ่มเส้นอ้างอิง: เส้นค่าเฉลี่ยประเทศหรือ median ให้ความรู้สึกเรื่องขนาด เส้นอ้างอิงทุกเส้นต้องมีเหตุผล')}</li>
          <li>{t('Transform: show change from a reference point, such as the yearly change in unemployment instead of the monthly rate.', 'แปลงข้อมูล: แสดงการเปลี่ยนแปลงจากจุดอ้างอิง เช่น การเปลี่ยนแปลงอัตราว่างงานรายปีแทนอัตรารายเดือน')}</li>
        </ul>
        {tip('Humour works too. The slides show hand-drawn org charts of big tech firms, from Amazon\'s strict top-down tree to Microsoft\'s divisions aiming guns at each other.', 'อารมณ์ขันก็ใช้ได้ สไลด์มีผังองค์กรวาดมือของบริษัทเทคใหญ่ ตั้งแต่ต้นไม้บนลงล่างที่เข้มงวดของ Amazon ไปจนถึงแผนกของ Microsoft ที่เล็งปืนใส่กัน')}
      </section>

      {/* 10 EXAM */}
      <section className="lesson" id="exam">
        {head(9)}
        <div className="callout">
          <span className="tag" style={iconRow}><Lightbulb size={14} /> {t('From the lecturer', 'จากอาจารย์')}</span>
          <ul>
            <li>{t('Two or three of this lecturer\'s ten questions are on data visualization. Read the slides from the start.', 'ข้อสอบสองถึงสามข้อจากสิบข้อของอาจารย์ท่านนี้เป็นเรื่อง data visualization อ่านสไลด์ตั้งแต่ต้น')}</li>
            <li>{t('Named as possible questions: the Sankey diagram, the Pareto chart, and how a ribbon chart differs from a Sankey.', 'ที่บอกว่าอาจออก: Sankey diagram, Pareto chart และ ribbon chart ต่างจาก Sankey อย่างไร')}</li>
            <li>{t('Also worth knowing: the visual cue ranking, infographic against dashboard, chart against graph, and why bar axes start at 0.', 'ควรรู้ด้วย: อันดับของ visual cue, infographic เทียบ dashboard, chart เทียบ graph และทำไมแกนแท่งต้องเริ่มที่ 0')}</li>
            <li>{t('The exam rules are on ', 'กติกาการสอบอยู่ใน ')}<Link to="/int182/class11#exam" style={link}>{t('Class 11', 'คลาส 11')}</Link>{t('. ', ' ')}<Link to="/int182/cheatsheet" style={link}>{t('The cheat sheet', 'หน้าสรุปสำหรับสอบ')}</Link>{t(' has a data visualization section.', ' มีส่วน data visualization')}</li>
          </ul>
        </div>
      </section>
    </main>
  );
}
