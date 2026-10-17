import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { BoxSelect, AlertTriangle } from 'lucide-react';

export default function InteractiveBoxPlot() {
  const { currentLang } = useI18n();
  const [userVal, setUserVal] = useState(120);

  // Base Data
  const baseData = [30, 35, 42, 50, 58, 65, 70];
  
  // Combine base data with user's point
  const allPoints = baseData.map((v, i) => ({ id: `base-${i}`, val: v, isUser: false }));
  allPoints.push({ id: 'user', val: userVal, isUser: true });
  
  // Calculate 5-number summary on the fly
  const sortedVals = allPoints.map(p => p.val).sort((a, b) => a - b);

  const getMedian = (arr) => {
    if (arr.length === 0) return 0;
    const mid = Math.floor(arr.length / 2);
    return arr.length % 2 === 0 ? (arr[mid - 1] + arr[mid]) / 2 : arr[mid];
  };

  const q2 = getMedian(sortedVals);
  const lowerHalf = sortedVals.slice(0, Math.floor(sortedVals.length / 2));
  const upperHalf = sortedVals.slice(Math.ceil(sortedVals.length / 2));
  const q1 = getMedian(lowerHalf);
  const q3 = getMedian(upperHalf);
  
  const iqr = q3 - q1;
  const lowerLimit = q1 - 1.5 * iqr;
  const upperLimit = q3 + 1.5 * iqr;

  // Determine actual whiskers (min/max excluding outliers)
  const nonOutliers = sortedVals.filter(d => d >= lowerLimit && d <= upperLimit);
  const whiskerMin = nonOutliers.length > 0 ? Math.min(...nonOutliers) : q1;
  const whiskerMax = nonOutliers.length > 0 ? Math.max(...nonOutliers) : q3;

  const isUserOutlier = userVal < lowerLimit || userVal > upperLimit;

  // Scale domain 0 to 150 -> 0% to 100%
  const getX = (val) => {
    const clamped = Math.max(-10, Math.min(160, val));
    return (clamped / 150) * 100;
  };

  return (
    <div className="interactive-box">
      <div className="builder-topbar">
        <BoxSelect className="icon-sm" style={{ color: 'var(--pink)' }} />
        <span>{currentLang === 'en' ? 'Interactive Box Plot (Dynamic)' : 'Box Plot แบบ Dynamic'}</span>
      </div>
      <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '20px' }}>
        {currentLang === 'en' 
          ? 'Move the blue slider to change the value of the 8th data point. Watch how the entire Box Plot (Quartiles, IQR, and Whiskers) recalculates in real-time!'
          : 'เลื่อนสไลเดอร์สีน้ำเงินเพื่อเปลี่ยนค่าของจุดข้อมูลที่ 8 สังเกตการคำนวณ Quartile, IQR และเส้นหนวดแมวที่เปลี่ยนตามแบบเรียลไทม์!'}
      </p>

      {/* Box Plot Visualization Container */}
      <div style={{ position: 'relative', width: '100%', height: '220px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden', marginBottom: '24px' }}>
        
        {/* Outlier Zones */}
        {lowerLimit > 0 && (
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: `${Math.max(0, getX(lowerLimit))}%`, background: 'rgba(239,68,68,0.1)', borderRight: '1px dashed rgba(239,68,68,0.5)', transition: 'all 0.3s' }}>
            <div style={{ position: 'absolute', top: '8px', right: '8px', color: '#f87171', fontSize: '0.65rem', fontWeight: 'bold' }}>OUTLIER ZONE</div>
          </div>
        )}
        
        {upperLimit < 150 && (
          <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${Math.min(100, getX(upperLimit))}%`, right: 0, background: 'rgba(239,68,68,0.1)', borderLeft: '1px dashed rgba(239,68,68,0.5)', transition: 'all 0.3s' }}>
            <div style={{ position: 'absolute', top: '8px', left: '8px', color: '#f87171', fontSize: '0.65rem', fontWeight: 'bold' }}>OUTLIER ZONE</div>
          </div>
        )}

        {/* Axis Line */}
        <div style={{ position: 'absolute', top: '75%', left: '0', right: '0', height: '1px', background: 'rgba(255,255,255,0.2)' }} />
        
        {/* Ticks */}
        {[0, 25, 50, 75, 100, 125, 150].map(tick => (
          <div key={tick} style={{ position: 'absolute', top: '75%', left: `${getX(tick)}%`, transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ width: '1px', height: '6px', background: 'rgba(255,255,255,0.4)' }} />
            <span style={{ fontSize: '0.65rem', color: 'rgba(255,255,255,0.4)', marginTop: '4px', fontFamily: 'monospace' }}>{tick}</span>
          </div>
        ))}

        {/* Whiskers Lines */}
        <div style={{ position: 'absolute', top: '45%', height: '2px', background: 'rgba(255,255,255,0.6)', left: `${getX(whiskerMin)}%`, width: `${getX(q1) - getX(whiskerMin)}%`, transition: 'all 0.3s' }} />
        <div style={{ position: 'absolute', top: '45%', height: '2px', background: 'rgba(255,255,255,0.6)', left: `${getX(q3)}%`, width: `${getX(whiskerMax) - getX(q3)}%`, transition: 'all 0.3s' }} />
        
        {/* Whisker Ends */}
        <div style={{ position: 'absolute', top: '35%', height: '20%', width: '2px', background: 'rgba(255,255,255,0.8)', left: `${getX(whiskerMin)}%`, transform: 'translateX(-50%)', transition: 'all 0.3s' }}>
          <div style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)', marginBottom: '4px', fontWeight: 'bold' }}>Min</div>
        </div>
        <div style={{ position: 'absolute', top: '35%', height: '20%', width: '2px', background: 'rgba(255,255,255,0.8)', left: `${getX(whiskerMax)}%`, transform: 'translateX(-50%)', transition: 'all 0.3s' }}>
          <div style={{ position: 'absolute', bottom: '100%', left: '50%', transform: 'translateX(-50%)', fontSize: '0.65rem', color: 'rgba(255,255,255,0.6)', marginBottom: '4px', fontWeight: 'bold' }}>Max</div>
        </div>

        {/* The Box */}
        <div style={{ 
          position: 'absolute', 
          top: '30%', 
          height: '30%', 
          left: `${getX(q1)}%`, 
          width: `${getX(iqr)}%`, 
          background: 'rgba(236,72,153,0.2)', 
          border: '2px solid var(--pink)',
          borderRadius: '6px',
          transition: 'all 0.3s'
        }}>
           <div style={{ position: 'absolute', bottom: '100%', left: 0, transform: 'translateX(-50%)', fontSize: '0.75rem', color: 'var(--pink)', marginBottom: '6px', fontWeight: 'bold' }}>Q1</div>
           <div style={{ position: 'absolute', bottom: '100%', right: 0, transform: 'translateX(50%)', fontSize: '0.75rem', color: 'var(--pink)', marginBottom: '6px', fontWeight: 'bold' }}>Q3</div>
        </div>

        {/* Median Line */}
        <div style={{ 
          position: 'absolute', 
          top: '30%', 
          height: '30%', 
          left: `${getX(q2)}%`, 
          width: '3px', 
          background: '#fff',
          transform: 'translateX(-50%)',
          transition: 'all 0.3s',
          zIndex: 4
        }}>
           <div style={{ position: 'absolute', top: '100%', left: '50%', transform: 'translateX(-50%)', fontSize: '0.75rem', color: '#fff', marginTop: '6px', fontWeight: 'bold' }}>Med</div>
        </div>

        {/* Data Points */}
        {allPoints.map(p => {
          const isOut = p.val < lowerLimit || p.val > upperLimit;
          return (
            <div 
              key={p.id}
              style={{
                position: 'absolute',
                top: '45%',
                left: `${getX(p.val)}%`,
                transform: 'translate(-50%, -50%)',
                width: p.isUser ? '16px' : '10px',
                height: p.isUser ? '16px' : '10px',
                borderRadius: '50%',
                background: p.isUser ? '#3b82f6' : (isOut ? '#ef4444' : '#94a3b8'),
                border: p.isUser ? '2px solid #fff' : '2px solid #0f172a',
                zIndex: p.isUser ? 10 : 5,
                transition: 'all 0.3s',
                boxShadow: p.isUser ? '0 0 12px rgba(59,130,246,0.8)' : 'none'
              }}
            />
          );
        })}
      </div>

      {/* Controls & Feedback */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
        
        <input 
          type="range" 
          min="0" 
          max="150" 
          value={userVal} 
          onChange={(e) => setUserVal(Number(e.target.value))}
          style={{ width: '100%', cursor: 'pointer', accentColor: '#3b82f6' }}
        />
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginTop: '8px' }}>
          
          <div style={{ background: isUserOutlier ? 'rgba(239,68,68,0.1)' : 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px', border: `1px solid ${isUserOutlier ? 'rgba(239,68,68,0.3)' : 'transparent'}`, transition: 'all 0.3s' }}>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>{currentLang === 'en' ? 'Your Point' : 'จุดข้อมูลของคุณ'}</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: isUserOutlier ? '#f87171' : '#3b82f6', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {userVal}
              {isUserOutlier && <AlertTriangle className="icon-sm" />}
            </div>
          </div>
          
          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>IQR (Q3 - Q1)</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 'bold', color: 'var(--pink)' }}>{iqr.toFixed(1)}</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px' }}>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase' }}>{currentLang === 'en' ? 'Thresholds (1.5 IQR)' : 'ขอบเขต (1.5 IQR)'}</div>
            <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#f87171' }}>{lowerLimit.toFixed(1)} <span style={{ color: 'rgba(255,255,255,0.3)' }}>/</span> {upperLimit.toFixed(1)}</div>
          </div>

          <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px', borderRadius: '8px', gridColumn: '1 / -1', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: '8px' }}>
              {currentLang === 'en' ? 'The Five-Number Summary' : 'The Five-Number Summary (สถิติ 5 ตัว)'}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}><span style={{ color: 'rgba(255,255,255,0.5)' }}>Min</span><strong style={{ color: '#fff' }}>{whiskerMin.toFixed(1)}</strong></div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}><span style={{ color: 'rgba(255,255,255,0.5)' }}>Q1</span><strong style={{ color: 'var(--pink)' }}>{q1.toFixed(1)}</strong></div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}><span style={{ color: 'rgba(255,255,255,0.5)' }}>Median</span><strong style={{ color: '#fff' }}>{q2.toFixed(1)}</strong></div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}><span style={{ color: 'rgba(255,255,255,0.5)' }}>Q3</span><strong style={{ color: 'var(--pink)' }}>{q3.toFixed(1)}</strong></div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}><span style={{ color: 'rgba(255,255,255,0.5)' }}>Max</span><strong style={{ color: '#fff' }}>{whiskerMax.toFixed(1)}</strong></div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
