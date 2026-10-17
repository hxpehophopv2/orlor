import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { Target, AlertTriangle, CheckCircle2, History, Plane, User, Check, X, ShieldAlert, ShieldCheck, EyeOff } from 'lucide-react';

const tabs = [
  { id: 'selection', icon: Target, en: 'Sampling vs Selection Bias', th: 'ความลำเอียงจากการสุ่ม vs การคัดเลือก' },
  { id: 'historical', icon: History, en: 'Historical Bias', th: 'ความลำเอียงจากอดีต' },
  { id: 'survivorship', icon: Plane, en: 'Survivorship Bias', th: 'ความลำเอียงจากผู้รอดชีวิต' },
  { id: 'confirmation', icon: EyeOff, en: 'Confirmation Bias', th: 'ความลำเอียงเพื่อยืนยันอคติ' }
];

function SamplingBiasSim({ currentLang }) {
  const [sampleX, setSampleX] = useState(50);
  const boxWidth = 40;
  const minX = sampleX - boxWidth / 2;
  const maxX = sampleX + boxWidth / 2;

  const generatePoints = () => {
    const pts = [];
    for(let i = 0; i < 50; i++) {
       const x = 5 + Math.abs(Math.sin(i * 12.3)) * 40; 
       const y = 10 + Math.abs(Math.cos(i * 4.5)) * 80;
       pts.push({ id: `p-${i}`, x, y, color: 'var(--pink)', group: 'A' });
    }
    for(let i = 0; i < 50; i++) {
       const x = 55 + Math.abs(Math.sin(i * 32.1)) * 40; 
       const y = 10 + Math.abs(Math.cos(i * 7.8)) * 80;
       pts.push({ id: `b-${i}`, x, y, color: '#3b82f6', group: 'B' });
    }
    return pts;
  };

  const [points] = useState(generatePoints);

  const capturedPoints = points.filter(p => p.x >= minX && p.x <= maxX);
  const pinkCount = capturedPoints.filter(p => p.group === 'A').length;
  const blueCount = capturedPoints.filter(p => p.group === 'B').length;
  const totalCaptured = pinkCount + blueCount;
  
  const pinkPct = totalCaptured === 0 ? 0 : (pinkCount / totalCaptured) * 100;
  const bluePct = totalCaptured === 0 ? 0 : (blueCount / totalCaptured) * 100;
  const isBiased = Math.abs(pinkPct - bluePct) > 20 || totalCaptured === 0;

  return (
    <div style={{ animation: 'fadeIn 0.3s' }}>
      <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '20px' }}>
        {currentLang === 'en' 
          ? 'Sampling Bias is a flaw in HOW you collect data. It happens when your survey fails to represent the entire population. Move the slider to see how surveying only one neighborhood completely breaks the AI!'
          : 'Sampling Bias (ความลำเอียงจากการสุ่ม) คือข้อผิดพลาดในวิธีเก็บข้อมูล เกิดขึ้นเมื่อการเก็บข้อมูลไม่ครอบคลุมประชากรทั้งหมด ลองเลื่อนสไลเดอร์ดูว่าถ้าสำรวจแค่พื้นที่เดียว AI จะเข้าใจผิดขนาดไหน!'}
      </p>

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        <div style={{ flex: '1 1 300px', minWidth: '250px' }}>
          <div style={{ position: 'relative', width: '100%', aspectRatio: '16/10', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '10px', left: '10px', color: 'rgba(236,72,153,0.3)', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase' }}>{currentLang === 'en' ? 'West District' : 'เขตตะวันตก'}</div>
            <div style={{ position: 'absolute', top: '10px', right: '10px', color: 'rgba(59,130,246,0.3)', fontSize: '0.7rem', fontWeight: 'bold', textTransform: 'uppercase' }}>{currentLang === 'en' ? 'East District' : 'เขตตะวันออก'}</div>

            <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${minX}%`, width: `${boxWidth}%`, background: 'rgba(234,179,8,0.1)', borderLeft: '2px dashed #eab308', borderRight: '2px dashed #eab308', transition: 'left 0.05s linear', zIndex: 10, pointerEvents: 'none' }}>
               <div style={{ background: '#eab308', color: '#000', fontSize: '0.65rem', fontWeight: 'bold', padding: '2px 6px', display: 'inline-block', borderBottomRightRadius: '8px' }}>SURVEY AREA</div>
            </div>

            {points.map(p => {
              const isCaptured = p.x >= minX && p.x <= maxX;
              return (
                <div 
                  key={p.id}
                  style={{
                    position: 'absolute',
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                    width: isCaptured ? '10px' : '6px',
                    height: isCaptured ? '10px' : '6px',
                    borderRadius: '50%',
                    background: p.color,
                    opacity: isCaptured ? 1 : 0.2,
                    transform: 'translate(-50%, -50%)',
                    transition: 'all 0.2s',
                    boxShadow: isCaptured ? `0 0 10px ${p.color}` : 'none',
                    zIndex: isCaptured ? 5 : 1
                  }}
                />
              );
            })}
          </div>
          
          <div style={{ marginTop: '16px', background: 'rgba(0,0,0,0.2)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginBottom: '12px', textTransform: 'uppercase', fontWeight: 'bold' }}>
              <span>{currentLang === 'en' ? 'Slide to West' : 'ไปทางตะวันตก'}</span>
              <span>{currentLang === 'en' ? 'Slide to East' : 'ไปทางตะวันออก'}</span>
            </div>
            <input 
              type="range" 
              min="20" 
              max="80" 
              value={sampleX} 
              onChange={(e) => setSampleX(Number(e.target.value))}
              style={{ width: '100%', cursor: 'pointer', accentColor: '#eab308' }}
            />
          </div>
        </div>

        <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <h4 style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', marginBottom: '16px', margin: 0, fontWeight: 'bold' }}>
              {currentLang === 'en' ? 'What the AI Learns' : 'สิ่งที่ AI จะได้เรียนรู้'}
            </h4>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '16px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px', fontWeight: 'bold' }}>
                  <span style={{ color: 'var(--pink)' }}>{currentLang === 'en' ? 'Group A (Pink)' : 'กลุ่ม A (สีชมพู)'}</span>
                  <span style={{ color: '#fff' }}>{Math.round(pinkPct)}%</span>
                </div>
                <div style={{ width: '100%', background: 'rgba(0,0,0,0.5)', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ background: 'var(--pink)', height: '100%', transition: 'width 0.3s', width: `${pinkPct}%` }}></div>
                </div>
              </div>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '8px', fontWeight: 'bold' }}>
                  <span style={{ color: '#3b82f6' }}>{currentLang === 'en' ? 'Group B (Blue)' : 'กลุ่ม B (สีน้ำเงิน)'}</span>
                  <span style={{ color: '#fff' }}>{Math.round(bluePct)}%</span>
                </div>
                <div style={{ width: '100%', background: 'rgba(0,0,0,0.5)', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                  <div style={{ background: '#3b82f6', height: '100%', transition: 'width 0.3s', width: `${bluePct}%` }}></div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: '20px', borderRadius: '12px', fontSize: '0.85rem', border: `1px solid ${isBiased ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)'}`, background: isBiased ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)', transition: 'all 0.3s' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px', fontWeight: 'bold', color: isBiased ? '#f87171' : '#34d399', fontSize: '1rem' }}>
              {isBiased ? <AlertTriangle className="icon-sm" /> : <CheckCircle2 className="icon-sm" />}
              {isBiased 
                ? (currentLang === 'en' ? 'Highly Biased Data!' : 'ข้อมูลลำเอียงอย่างมาก!')
                : (currentLang === 'en' ? 'Balanced Data' : 'ข้อมูลสมดุลดี')}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
              {isBiased 
                ? (currentLang === 'en' 
                    ? `The AI will think the world is mostly ${pinkPct > bluePct ? 'Pink' : 'Blue'}. It will be completely unfair to the other group because they weren't included in the survey!` 
                    : `AI จะคิดว่าโลกนี้มีแต่คนกลุ่มสี${pinkPct > bluePct ? 'ชมพู' : 'น้ำเงิน'} และจะทำงานได้แย่กับอีกกลุ่มเพราะไม่เคยเห็นข้อมูลของพวกเขาเลย!`)
                : (currentLang === 'en' 
                    ? 'Great! The survey area captures a healthy mix of both groups. The AI will learn to treat them equally.' 
                    : 'เยี่ยม! พื้นที่สำรวจนี้เก็บข้อมูลได้ครอบคลุมทั้งสองกลุ่ม AI จะเรียนรู้ได้อย่างยุติธรรม')}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SelectionBiasSim({ currentLang }) {
  const [time, setTime] = useState('start');
  
  // 100 dots: 50 green (succeed), 50 gray (fail/quit)
  const [dots] = useState(Array.from({length: 100}).map((_, i) => ({
     id: i,
     willSucceed: i < 50
  })));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', animation: 'fadeIn 0.3s' }}>
       <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
         {currentLang === 'en' 
           ? 'Selection Bias is broader than Sampling Bias. It happens when data is filtered by self-selection or attrition. Imagine a "Miracle Diet Program" starts with 100 people.'
           : 'Selection Bias (การลำเอียงจากการคัดเลือก) เป็นคำที่กว้างกว่า Sampling Bias ตัวอย่างที่พบบ่อยคือ "อคติจากการตกหล่น" ลองนึกภาพโปรแกรมลดน้ำหนักที่มีคนเข้าร่วม 100 คน'}
       </p>

       <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <button 
             onClick={() => setTime('start')}
             style={{ flex: '1 1 200px', padding: '12px', borderRadius: '8px', background: time === 'start' ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${time === 'start' ? '#3b82f6' : 'transparent'}`, color: '#fff', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}
          >
             1. {currentLang === 'en' ? 'Day 1 (100 Participants)' : 'วันที่ 1 (ผู้เข้าร่วม 100 คน)'}
          </button>
          <button 
             onClick={() => setTime('end')}
             style={{ flex: '1 1 200px', padding: '12px', borderRadius: '8px', background: time === 'end' ? 'rgba(236,72,153,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${time === 'end' ? 'var(--pink)' : 'transparent'}`, color: '#fff', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}
          >
             2. {currentLang === 'en' ? 'Fast Forward 6 Months' : '6 เดือนผ่านไป'}
          </button>
       </div>

       <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
         <div style={{ flex: '1 1 300px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(255,255,255,0.1)', display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
               <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '12px', textTransform: 'uppercase', fontWeight: 'bold' }}>{currentLang === 'en' ? 'Active Participants' : 'ผู้เข้าร่วมที่ยังอยู่ในโปรแกรม'}</div>
               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', minHeight: '100px' }}>
                  {dots.map(d => {
                     const isVisible = time === 'start' || d.willSucceed;
                     return (
                       <div key={d.id} style={{
                          width: '12px', height: '12px', borderRadius: '50%',
                          background: d.willSucceed ? '#10b981' : '#64748b',
                          opacity: isVisible ? 1 : 0,
                          transform: isVisible ? 'scale(1)' : 'scale(0)',
                          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                          boxShadow: d.willSucceed && isVisible ? '0 0 5px #10b981' : 'none'
                       }} />
                     )
                  })}
               </div>
            </div>

            <div style={{ padding: '16px', borderTop: '1px dashed rgba(255,255,255,0.1)', opacity: time === 'end' ? 1 : 0.3, transition: 'opacity 0.5s', background: 'rgba(239,68,68,0.05)', borderRadius: '0 0 12px 12px', margin: '-20px', marginTop: 0 }}>
               <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '12px', textTransform: 'uppercase', fontWeight: 'bold' }}>{currentLang === 'en' ? 'Dropped Out (Quit)' : 'ล้มเลิก / ออกจากโปรแกรม'}</div>
               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', minHeight: '50px' }}>
                  {dots.map(d => {
                     const isDropped = time === 'end' && !d.willSucceed;
                     return (
                       <div key={'drop'+d.id} style={{
                          width: '12px', height: '12px', borderRadius: '50%',
                          background: '#ef4444',
                          opacity: isDropped ? 0.8 : 0,
                          transform: isDropped ? 'scale(1)' : 'scale(0)',
                          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
                       }} />
                     )
                  })}
               </div>
            </div>
         </div>

         <div style={{ flex: '1 1 250px' }}>
            {time === 'start' ? (
               <div style={{ padding: '20px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '12px', color: '#93c5fd', fontSize: '0.9rem', animation: 'fadeIn 0.3s' }}>
                 <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '8px' }}>{currentLang === 'en' ? 'The True Success Rate: 50%' : 'อัตราความสำเร็จจริง: 50%'}</strong>
                 <div style={{ lineHeight: 1.5 }}>
                   {currentLang === 'en' 
                     ? 'Out of 100 people, 50 have the discipline to succeed (Green) and 50 will eventually quit (Gray). The true effectiveness of this diet is exactly 50%.'
                     : 'จาก 100 คน มี 50 คนที่มีวินัยพอจะทำสำเร็จ (สีเขียว) และ 50 คนที่จะยอมแพ้ (สีเทา) ประสิทธิภาพจริงๆ ของโปรแกรมนี้คือ 50%'}
                 </div>
               </div>
            ) : (
               <div style={{ padding: '20px', background: 'rgba(236,72,153,0.1)', border: '1px solid rgba(236,72,153,0.3)', borderRadius: '12px', color: '#fbcfe8', fontSize: '0.9rem', animation: 'fadeIn 0.3s' }}>
                 <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '8px' }}>{currentLang === 'en' ? 'Selection Bias (Attrition) ❌' : 'Selection Bias (ตกหล่น) ❌'}</strong>
                 <div style={{ lineHeight: 1.5 }}>
                   {currentLang === 'en' 
                     ? 'The 50 people who were struggling DROPPED OUT of the study. If the company only measures the people left at the end, they will falsely advertise a "100% SUCCESS RATE!". This is Selection Bias—the sample selected itself by quitting.'
                     : 'คน 50 คนที่ทำไม่ไหวได้ลาออกจากการทดลองไปหมดแล้ว! ถ้าบริษัทวัดผลจากคนที่เหลืออยู่ตอนจบ พวกเขาจะโฆษณาหลอกลวงว่า "สำเร็จ 100%!" นี่คือ Selection Bias (การลำเอียงจากการตกหล่น) เพราะกลุ่มตัวอย่างที่ทำไม่ได้คัดตัวเองออกไปแล้ว'}
                 </div>
               </div>
            )}
         </div>
       </div>
    </div>
  )
}

function SamplingVsSelectionBias({ currentLang }) {
  const [subTab, setSubTab] = useState('sampling');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
       <div style={{ display: 'flex', gap: '8px', marginBottom: '8px', background: 'rgba(0,0,0,0.2)', padding: '6px', borderRadius: '12px', flexWrap: 'wrap' }}>
          <button onClick={() => setSubTab('sampling')} style={{ flex: '1 1 200px', padding: '10px', background: subTab === 'sampling' ? 'rgba(59,130,246,0.2)' : 'transparent', color: subTab === 'sampling' ? '#3b82f6' : '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}>
             {currentLang === 'en' ? 'Sampling Bias (Collection)' : 'Sampling Bias (ตอนเก็บข้อมูล)'}
          </button>
          <button onClick={() => setSubTab('selection')} style={{ flex: '1 1 200px', padding: '10px', background: subTab === 'selection' ? 'rgba(236,72,153,0.2)' : 'transparent', color: subTab === 'selection' ? 'var(--pink)' : '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}>
             {currentLang === 'en' ? 'Selection Bias (Attrition)' : 'Selection Bias (การตกหล่น)'}
          </button>
       </div>

       {subTab === 'sampling' ? <SamplingBiasSim currentLang={currentLang} /> : <SelectionBiasSim currentLang={currentLang} />}
    </div>
  )
}

function HistoricalBias({ currentLang }) {
  const [isAI, setIsAI] = useState(false);

  const historyBlue = Array(10).fill(0).map((_, i) => i < 8); 
  const historyPink = Array(10).fill(0).map((_, i) => i < 2);
  const aiBlue = Array(5).fill(true);
  const aiPink = Array(5).fill(false);

  const renderPerson = (isHired, color) => (
    <div style={{ position: 'relative', margin: '6px' }}>
      <User size={32} style={{ color: color, opacity: isHired ? 1 : 0.3 }} />
      <div style={{ position: 'absolute', bottom: -4, right: -4, background: isHired ? '#10b981' : '#ef4444', borderRadius: '50%', padding: '2px', border: '2px solid #0f172a' }}>
         {isHired ? <Check size={12} color="#fff" strokeWidth={4} /> : <X size={12} color="#fff" strokeWidth={4} />}
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
       <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
         {currentLang === 'en' 
           ? 'Historical Bias happens when we train AI on past data that contains human prejudice. Click "Deploy AI" to see what happens when the AI tries to mimic human decisions.'
           : 'ความลำเอียงจากอดีตเกิดขึ้นเมื่อเราสอน AI ด้วยข้อมูลในอดีตที่เต็มไปด้วยอคติของมนุษย์ ลองคลิก "ใช้งาน AI" เพื่อดูว่าจะเกิดอะไรขึ้นเมื่อ AI พยายามลอกเลียนแบบการตัดสินใจของมนุษย์'}
       </p>

       <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <button 
             onClick={() => setIsAI(false)}
             style={{ flex: '1 1 200px', padding: '12px', borderRadius: '8px', background: !isAI ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${!isAI ? '#3b82f6' : 'transparent'}`, color: '#fff', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}
          >
             1. {currentLang === 'en' ? 'Human HR (Past 10 Years)' : 'ข้อมูลฝ่ายบุคคล (10 ปีที่ผ่านมา)'}
          </button>
          <button 
             onClick={() => setIsAI(true)}
             style={{ flex: '1 1 200px', padding: '12px', borderRadius: '8px', background: isAI ? 'rgba(236,72,153,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${isAI ? 'var(--pink)' : 'transparent'}`, color: '#fff', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}
          >
             2. {currentLang === 'en' ? 'Deploy AI Resume Screener' : 'ใช้งาน AI คัดเลือกเรซูเม่'}
          </button>
       </div>

       <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '24px', border: '1px solid rgba(255,255,255,0.1)', minHeight: '320px' }}>
         {!isAI ? (
           <div style={{ animation: 'fadeIn 0.5s' }}>
             <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '24px' }}>{currentLang === 'en' ? 'Historical Human Decisions' : 'ประวัติการตัดสินใจของมนุษย์ในอดีต'}</h4>
             
             <div style={{ marginBottom: '24px' }}>
               <div style={{ fontSize: '0.85rem', color: '#3b82f6', marginBottom: '8px', fontWeight: 'bold' }}>{currentLang === 'en' ? 'Group A (Historically Favored)' : 'กลุ่ม A (กลุ่มที่มักถูกเลือก)'}</div>
               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                 {historyBlue.map((hired, i) => <React.Fragment key={i}>{renderPerson(hired, '#3b82f6')}</React.Fragment>)}
               </div>
             </div>
             
             <div>
               <div style={{ fontSize: '0.85rem', color: 'var(--pink)', marginBottom: '8px', fontWeight: 'bold' }}>{currentLang === 'en' ? 'Group B (Historically Disadvantaged)' : 'กลุ่ม B (กลุ่มที่มักถูกปฏิเสธ)'}</div>
               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                 {historyPink.map((hired, i) => <React.Fragment key={i}>{renderPerson(hired, '#f472b6')}</React.Fragment>)}
               </div>
             </div>

             <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', color: '#f87171', fontSize: '0.9rem', display: 'flex', gap: '12px', alignItems: 'center' }}>
               <AlertTriangle className="icon-sm" style={{ flexShrink: 0 }} />
               <div style={{ lineHeight: 1.5 }}>
                 {currentLang === 'en' ? 'The training data is heavily skewed! Human managers rejected Group B far more often than Group A.' : 'ข้อมูลที่ใช้สอน AI มีความลำเอียงสูงมาก! ในอดีตผู้จัดการมักปฏิเสธกลุ่ม B มากกว่ากลุ่ม A'}
               </div>
             </div>
           </div>
         ) : (
           <div style={{ animation: 'fadeIn 0.5s' }}>
             <h4 style={{ fontSize: '0.85rem', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)', marginBottom: '24px' }}>{currentLang === 'en' ? 'AI Decisions on New Candidates' : 'การตัดสินใจของ AI กับผู้สมัครกลุ่มใหม่'}</h4>
             
             <div style={{ marginBottom: '24px' }}>
               <div style={{ fontSize: '0.85rem', color: '#3b82f6', marginBottom: '8px', fontWeight: 'bold' }}>{currentLang === 'en' ? 'Group A Applicants' : 'ผู้สมัครกลุ่ม A (ใหม่)'}</div>
               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                 {aiBlue.map((hired, i) => <React.Fragment key={i}>{renderPerson(hired, '#3b82f6')}</React.Fragment>)}
               </div>
             </div>
             
             <div>
               <div style={{ fontSize: '0.85rem', color: 'var(--pink)', marginBottom: '8px', fontWeight: 'bold' }}>{currentLang === 'en' ? 'Group B Applicants' : 'ผู้สมัครกลุ่ม B (ใหม่)'}</div>
               <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                 {aiPink.map((hired, i) => <React.Fragment key={i}>{renderPerson(hired, '#f472b6')}</React.Fragment>)}
               </div>
             </div>

             <div style={{ marginTop: '24px', padding: '16px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '8px', color: '#f87171', fontSize: '0.9rem', display: 'flex', gap: '12px', alignItems: 'center' }}>
               <AlertTriangle className="icon-sm" style={{ flexShrink: 0 }} />
               <div style={{ lineHeight: 1.5 }}>
                 {currentLang === 'en' ? 'The AI learned the prejudice! Even if Group B applicants are highly qualified, the AI automatically rejects them because it wants to replicate the past.' : 'AI เรียนรู้อคติไปแล้ว! แม้ผู้สมัครกลุ่ม B จะเก่งแค่ไหน AI ก็จะปฏิเสธพวกเขาโดยอัตโนมัติ เพราะมันพยายามเลียนแบบสิ่งที่เกิดขึ้นในอดีต'}
               </div>
             </div>
           </div>
         )}
       </div>
    </div>
  )
}

function SurvivorshipBias({ currentLang }) {
  const [selection, setSelection] = useState(null); // 'wings', 'engine'

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
       <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
         {currentLang === 'en' 
           ? 'During WW2, the military analyzed returning bomber planes. The red dots show where they found bullet holes. They decided to add armor based on this data. Where would YOU put the armor?'
           : 'ในสมัยสงครามโลกครั้งที่ 2 กองทัพตรวจสอบเครื่องบินทิ้งระเบิดที่บินกลับมาได้ จุดสีแดงคือรอยกระสุนที่พบ พวกเขาตัดสินใจจะเพิ่มเกราะป้องกันจากข้อมูลนี้ ถ้าเป็นคุณ คุณจะติดเกราะที่ไหน?'}
       </p>

       <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
         <div style={{ flex: '1 1 200px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '24px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <svg viewBox="0 0 100 100" style={{ width: '100%', maxWidth: '250px', margin: '0 auto', display: 'block', transform: 'rotate(-45deg)' }}>
              {/* Fuselage */}
              <path d="M45,10 C45,5 55,5 55,10 L55,90 C55,95 45,95 45,90 Z" fill="#64748b" />
              {/* Wings */}
              <path d="M50,30 L10,50 L10,60 L50,55 Z" fill="#64748b" />
              <path d="M50,30 L90,50 L90,60 L50,55 Z" fill="#64748b" />
              {/* Tail */}
              <path d="M50,80 L30,90 L30,95 L50,92 Z" fill="#64748b" />
              <path d="M50,80 L70,90 L70,95 L50,92 Z" fill="#64748b" />
              
              {/* Engine Highlight */}
              <ellipse cx="50" cy="20" rx="6" ry="12" fill={selection==='engine' ? 'rgba(16,185,129,0.5)' : 'transparent'} stroke={selection==='engine' ? '#10b981' : 'none'} strokeWidth="2" style={{ transition: 'all 0.3s' }} />
              
              {/* Wing Highlight */}
              <path d="M50,30 L10,50 L10,60 L50,55 Z" fill={selection==='wings' ? 'rgba(239,68,68,0.5)' : 'transparent'} stroke={selection==='wings' ? '#ef4444' : 'none'} strokeWidth="2" style={{ transition: 'all 0.3s' }} />
              <path d="M50,30 L90,50 L90,60 L50,55 Z" fill={selection==='wings' ? 'rgba(239,68,68,0.5)' : 'transparent'} stroke={selection==='wings' ? '#ef4444' : 'none'} strokeWidth="2" style={{ transition: 'all 0.3s' }} />
              <path d="M50,80 L30,90 L30,95 L50,92 Z" fill={selection==='wings' ? 'rgba(239,68,68,0.5)' : 'transparent'} stroke={selection==='wings' ? '#ef4444' : 'none'} strokeWidth="2" style={{ transition: 'all 0.3s' }} />
              <path d="M50,80 L70,90 L70,95 L50,92 Z" fill={selection==='wings' ? 'rgba(239,68,68,0.5)' : 'transparent'} stroke={selection==='wings' ? '#ef4444' : 'none'} strokeWidth="2" style={{ transition: 'all 0.3s' }} />

              {/* Red Dots */}
              <circle cx="20" cy="52" r="2.5" fill="#ef4444" />
              <circle cx="30" cy="48" r="2.5" fill="#ef4444" />
              <circle cx="35" cy="54" r="2.5" fill="#ef4444" />
              <circle cx="80" cy="52" r="2.5" fill="#ef4444" />
              <circle cx="70" cy="55" r="2.5" fill="#ef4444" />
              <circle cx="35" cy="90" r="2" fill="#ef4444" />
              <circle cx="65" cy="92" r="2" fill="#ef4444" />
              <circle cx="50" cy="70" r="2.5" fill="#ef4444" />
            </svg>
         </div>

         <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <button 
              onClick={() => setSelection('wings')}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: 'rgba(0,0,0,0.3)', border: `2px solid ${selection === 'wings' ? '#ef4444' : 'rgba(255,255,255,0.1)'}`, borderRadius: '12px', color: '#fff', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', boxShadow: selection === 'wings' ? '0 0 15px rgba(239,68,68,0.2)' : 'none' }}
            >
              <div style={{ background: 'rgba(239,68,68,0.2)', padding: '10px', borderRadius: '50%' }}><ShieldAlert color="#ef4444" /></div>
              <div>
                 <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{currentLang === 'en' ? 'Add armor to Wings & Tail' : 'ติดเกราะที่ปีกและหาง'}</div>
                 <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>{currentLang === 'en' ? 'Protect the areas with the most bullet holes' : 'ปกป้องบริเวณที่โดนยิงเยอะที่สุด'}</div>
              </div>
            </button>

            <button 
              onClick={() => setSelection('engine')}
              style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px', background: 'rgba(0,0,0,0.3)', border: `2px solid ${selection === 'engine' ? '#10b981' : 'rgba(255,255,255,0.1)'}`, borderRadius: '12px', color: '#fff', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', boxShadow: selection === 'engine' ? '0 0 15px rgba(16,185,129,0.2)' : 'none' }}
            >
              <div style={{ background: 'rgba(16,185,129,0.2)', padding: '10px', borderRadius: '50%' }}><ShieldCheck color="#10b981" /></div>
              <div>
                 <div style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{currentLang === 'en' ? 'Add armor to the Engine' : 'ติดเกราะที่เครื่องยนต์'}</div>
                 <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>{currentLang === 'en' ? 'Protect the areas with NO bullet holes' : 'ปกป้องบริเวณที่ "ไม่" มีรอยกระสุน'}</div>
              </div>
            </button>
            
            {selection === 'wings' && (
               <div style={{ padding: '16px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '12px', color: '#fca5a5', fontSize: '0.9rem', animation: 'fadeIn 0.3s' }}>
                 <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '8px' }}>{currentLang === 'en' ? 'WRONG! ❌' : 'ผิด! ❌'}</strong>
                 <div style={{ lineHeight: 1.5 }}>
                   {currentLang === 'en' 
                     ? 'You are looking at the planes that SURVIVED. The fact they have bullet holes there means a plane can take damage to the wings and still fly home! The planes hit in the engine crashed and are missing from your dataset.' 
                     : 'คุณกำลังดูข้อมูลของเครื่องบินที่ "รอดกลับมาได้" การที่ปีกมีรอยกระสุนเยอะ แปลว่าโดนยิงที่ปีกก็ยังบินกลับมาได้! แต่เครื่องที่โดนยิงที่เครื่องยนต์ตกไปหมดแล้ว จึงไม่มีข้อมูลกลับมาให้คุณเห็นต่างหาก'}
                 </div>
               </div>
            )}

            {selection === 'engine' && (
               <div style={{ padding: '16px', background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.3)', borderRadius: '12px', color: '#6ee7b7', fontSize: '0.9rem', animation: 'fadeIn 0.3s' }}>
                 <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '8px' }}>{currentLang === 'en' ? 'CORRECT! ✅' : 'ถูกต้อง! ✅'}</strong>
                 <div style={{ lineHeight: 1.5 }}>
                   {currentLang === 'en' 
                     ? "You avoided Survivorship Bias! The missing bullet holes on the engine tell you that any plane hit there didn't survive to be counted. The absence of data is the most important data!" 
                     : 'คุณรอดพ้นจากอคติของผู้รอดชีวิต! การที่ไม่มีรอยกระสุนที่เครื่องยนต์เลย บอกเราว่าใครโดนยิงตรงนี้คือตกทันที ข้อมูลที่ "หายไป" คือข้อมูลที่สำคัญที่สุด!'}
                 </div>
               </div>
            )}
         </div>
       </div>
    </div>
  )
}

function ConfirmationBias({ currentLang }) {
  const [cherryPicked, setCherryPicked] = useState(false);

  // Generate a random scatter cloud of 80 points
  const generateScatter = () => {
     const pts = [];
     for(let i=0; i<80; i++) {
        // pseudo-random spread
        const x = 10 + (Math.sin(i * 23.4) * 0.5 + 0.5) * 80;
        const y = 10 + (Math.cos(i * 13.7) * 0.5 + 0.5) * 80;
        
        // Target points: those that happen to align with a perfect diagonal y = x
        const distanceToLine = Math.abs(x - y);
        const isTarget = distanceToLine < 15; 
        pts.push({ id: i, x, y, isTarget });
     }
     return pts;
  };
  const [points] = useState(generateScatter);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
       <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '8px' }}>
         {currentLang === 'en' 
           ? 'Confirmation bias happens when a researcher intentionally or subconsciously filters out data that contradicts their pre-existing belief.'
           : 'ความลำเอียงเพื่อยืนยันอคติ เกิดขึ้นเมื่อผู้วิจัยเลือกใช้เฉพาะข้อมูลที่ตรงกับความเชื่อของตัวเอง และละทิ้งข้อมูลที่ขัดแย้ง'}
       </p>

       <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <button 
             onClick={() => setCherryPicked(false)}
             style={{ flex: '1 1 200px', padding: '12px', borderRadius: '8px', background: !cherryPicked ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${!cherryPicked ? '#3b82f6' : 'transparent'}`, color: '#fff', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}
          >
             1. {currentLang === 'en' ? 'View All Raw Data (Objective)' : 'ดูข้อมูลทั้งหมด (เป็นกลาง)'}
          </button>
          <button 
             onClick={() => setCherryPicked(true)}
             style={{ flex: '1 1 200px', padding: '12px', borderRadius: '8px', background: cherryPicked ? 'rgba(236,72,153,0.2)' : 'rgba(255,255,255,0.05)', border: `1px solid ${cherryPicked ? 'var(--pink)' : 'transparent'}`, color: '#fff', cursor: 'pointer', fontWeight: 'bold', transition: 'all 0.2s' }}
          >
             2. {currentLang === 'en' ? 'Cherry-Pick Data (Biased)' : 'เลือกจับแพะชนแกะ (ลำเอียง)'}
          </button>
       </div>

       <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
         {/* Scatter Plot */}
         <div style={{ flex: '1 1 300px', position: 'relative', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', aspectRatio: '4/3', overflow: 'hidden' }}>
            {/* Axis labels */}
            <div style={{ position: 'absolute', bottom: '8px', left: '50%', transform: 'translateX(-50%)', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', fontWeight: 'bold' }}>{currentLang === 'en' ? 'Cups of Coffee' : 'ปริมาณกาแฟที่ดื่ม'}</div>
            <div style={{ position: 'absolute', top: '50%', left: '8px', transform: 'translateY(-50%) rotate(-90deg)', fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', fontWeight: 'bold' }}>{currentLang === 'en' ? 'Test Score' : 'คะแนนสอบ'}</div>
            
            {/* Grid Lines */}
            <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '1px', background: 'rgba(255,255,255,0.05)' }} />
            <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, height: '1px', background: 'rgba(255,255,255,0.05)' }} />

            {/* Trend Line */}
            <div style={{ 
               position: 'absolute', 
               top: '50%', left: '10%', right: '10%', height: '4px', 
               background: cherryPicked ? 'var(--pink)' : '#3b82f6', 
               transform: cherryPicked ? 'rotate(-38deg)' : 'rotate(0deg)',
               transformOrigin: 'center center',
               transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
               boxShadow: cherryPicked ? '0 0 15px var(--pink)' : 'none',
               borderRadius: '2px',
               zIndex: 2
            }} />

            {/* Dots */}
            {points.map(p => {
               // Inverting Y because SVG/CSS top is 0
               const top = 100 - p.y; 
               const left = p.x;
               const isHighlighted = !cherryPicked || p.isTarget;
               return (
                  <div key={p.id} style={{
                     position: 'absolute',
                     top: `${top}%`, left: `${left}%`,
                     width: '10px', height: '10px',
                     borderRadius: '50%',
                     background: cherryPicked && p.isTarget ? 'var(--pink)' : (isHighlighted ? '#60a5fa' : '#64748b'),
                     opacity: isHighlighted ? 1 : 0.05,
                     transform: 'translate(-50%, -50%)',
                     transition: 'all 0.4s ease',
                     boxShadow: cherryPicked && p.isTarget ? '0 0 10px var(--pink)' : 'none',
                     zIndex: cherryPicked && p.isTarget ? 3 : 1
                  }} />
               )
            })}
         </div>

         <div style={{ flex: '1 1 250px' }}>
            {!cherryPicked ? (
               <div style={{ padding: '20px', background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)', borderRadius: '12px', color: '#93c5fd', fontSize: '0.9rem', animation: 'fadeIn 0.3s' }}>
                 <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '8px' }}>{currentLang === 'en' ? 'Theory: "Coffee makes you smarter"' : 'ทฤษฎี: "กินกาแฟแล้วฉลาดขึ้น"'}</strong>
                 <div style={{ lineHeight: 1.5 }}>
                   {currentLang === 'en' 
                     ? 'When we look at the entire dataset, there is absolutely NO correlation between coffee and test scores. The trend line is flat. The data is completely random.' 
                     : 'เมื่อดูข้อมูลทั้งหมด จะเห็นว่าปริมาณกาแฟกับคะแนนสอบไม่มีความเกี่ยวข้องกันเลย เส้นแนวโน้มแบนราบ และข้อมูลกระจายแบบสุ่ม'}
                 </div>
               </div>
            ) : (
               <div style={{ padding: '20px', background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)', borderRadius: '12px', color: '#fca5a5', fontSize: '0.9rem', animation: 'fadeIn 0.3s' }}>
                 <strong style={{ fontSize: '1.1rem', display: 'block', marginBottom: '8px' }}>{currentLang === 'en' ? 'Cherry-Picking Data ❌' : 'การจับแพะชนแกะ ❌'}</strong>
                 <div style={{ lineHeight: 1.5 }}>
                   {currentLang === 'en' 
                     ? 'The researcher desperately wants their theory to be true. So they DELETE all the students who drank lots of coffee but failed, and all the students who drank zero coffee but got A+s. Now the AI is tricked into learning a fake correlation!' 
                     : 'นักวิจัยอยากให้ทฤษฎีตัวเองเป็นจริงจนตัวสั่น เลย "ลบ" ข้อมูลของคนที่กินกาแฟเยอะแต่สอบตก และคนที่ไม่ได้กินกาแฟแต่สอบได้เกรด A ทิ้งไปหมด! ทำให้ AI ถูกหลอกให้เชื่อความสัมพันธ์ปลอมๆ นี้'}
                 </div>
               </div>
            )}
         </div>
       </div>
    </div>
  )
}

export default function InteractiveDataBias() {
  const { currentLang } = useI18n();
  const [activeTab, setActiveTab] = useState('selection');

  return (
    <div className="interactive-box">
      <div className="builder-topbar">
        <Target className="icon-sm" style={{ color: 'var(--pink)' }} />
        <span>{currentLang === 'en' ? 'Data Bias Simulator (All Types)' : 'ตัวจำลอง Data Bias (ทุกประเภท)'}</span>
      </div>

      {/* Tabs Menu */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '24px', background: 'rgba(0,0,0,0.2)', padding: '6px', borderRadius: '12px', flexWrap: 'wrap' }}>
         {tabs.map(t => {
           const Icon = t.icon;
           const isActive = activeTab === t.id;
           return (
             <button
               key={t.id}
               onClick={() => setActiveTab(t.id)}
               style={{
                 flex: '1 1 140px',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'center',
                 gap: '8px',
                 padding: '12px 16px',
                 background: isActive ? 'rgba(236,72,153,0.15)' : 'transparent',
                 border: `1px solid ${isActive ? 'rgba(236,72,153,0.3)' : 'transparent'}`,
                 color: isActive ? 'var(--pink)' : 'rgba(255,255,255,0.5)',
                 borderRadius: '8px',
                 cursor: 'pointer',
                 fontWeight: 'bold',
                 fontSize: '0.85rem',
                 transition: 'all 0.2s'
               }}
             >
               <Icon className="icon-sm" />
               {t[currentLang]}
             </button>
           )
         })}
      </div>

      {/* Content Area */}
      <div style={{ minHeight: '300px' }}>
        {activeTab === 'selection' && <SamplingVsSelectionBias currentLang={currentLang} />}
        {activeTab === 'historical' && <HistoricalBias currentLang={currentLang} />}
        {activeTab === 'survivorship' && <SurvivorshipBias currentLang={currentLang} />}
        {activeTab === 'confirmation' && <ConfirmationBias currentLang={currentLang} />}
      </div>
      
      {/* Required for simple animations in React without external CSS */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}
