import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { ScatterChart } from 'lucide-react';

export default function InteractiveCorrelation() {
  const { currentLang } = useI18n();
  const [correlation, setCorrelation] = useState(0);

  // Generate 50 points based on the correlation value
  // r ranges from -1 to 1.
  // x is random. y depends on x * correlation + random noise
  const generatePoints = (r) => {
    // seeded random so dots move predictably
    return Array.from({ length: 50 }).map((_, i) => {
      // Deterministic pseudo-random based on index so it doesn't flicker wildly
      const rand1 = Math.abs(Math.sin(i * 12.9898)) * 100; // x between 0-100
      const noise = (Math.abs(Math.cos(i * 78.233)) * 100) - 50; // -50 to 50
      
      let y;
      if (r === 0) {
        y = Math.abs(Math.sin(i * 45.123)) * 100;
      } else if (r > 0) {
        y = (rand1 * r) + (noise * (1 - r) + 50 * (1 - r));
      } else {
        y = ((100 - rand1) * Math.abs(r)) + (noise * (1 - Math.abs(r)) + 50 * (1 - Math.abs(r)));
      }
      
      // Clamp y between 5 and 95 so dots don't clip
      y = Math.max(5, Math.min(95, y));
      
      return { id: i, x: rand1, y: 100 - y }; // SVG y is inverted
    });
  };

  const points = generatePoints(correlation);

  return (
    <div className="interactive-box">
      <div className="builder-topbar">
        <ScatterChart className="icon-sm" style={{ color: 'var(--pink)' }} />
        <span>{currentLang === 'en' ? 'Correlation Simulator (r)' : 'เครื่องจำลองค่าสหสัมพันธ์ (r)'}</span>
      </div>
      <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '20px' }}>
        {currentLang === 'en' 
          ? 'Drag the slider to change the correlation between X and Y. See how the data points react!'
          : 'ลากสไลเดอร์เพื่อเปลี่ยนค่าความสัมพันธ์ระหว่าง X และ Y สังเกตการเปลี่ยนแปลงของจุดข้อมูล!'}
      </p>

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
        {/* SVG Visualization */}
        <div style={{ position: 'relative', width: '100%', maxWidth: '200px', aspectRatio: '1/1', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', borderLeft: '2px solid rgba(255,255,255,0.2)', borderBottom: '2px solid rgba(255,255,255,0.2)', padding: '8px' }}>
          <svg viewBox="0 0 100 100" className="w-full h-full">
            {points.map(p => (
              <circle 
                key={p.id} 
                cx={p.x} 
                cy={p.y} 
                r="2.5" 
                fill={correlation > 0.5 ? '#10b981' : correlation < -0.5 ? '#ec4899' : '#3b82f6'} 
                className="transition-all duration-300"
              />
            ))}
            {/* Line of best fit approx */}
            {Math.abs(correlation) > 0.2 && (
              <line 
                x1="0" 
                y1={correlation > 0 ? 100 : 0} 
                x2="100" 
                y2={correlation > 0 ? 0 : 100} 
                stroke="#fbbf24" 
                strokeWidth="2" 
                strokeDasharray="4 4" 
                opacity={Math.abs(correlation)}
                className="transition-all duration-300"
              />
            )}
          </svg>
          <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-slate-500 text-sm font-bold">X-Axis</span>
          <span className="absolute -left-6 top-1/2 -translate-y-1/2 -rotate-90 text-slate-500 text-sm font-bold">Y-Axis</span>
        </div>

        {/* Controls */}
        <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '16px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 900, color: '#fff', marginBottom: '4px' }}>
              r = {correlation.toFixed(2)}
            </div>
            <div style={{ color: 'var(--pink)', fontSize: '0.85rem', fontWeight: 600 }}>
              {correlation === 1 ? (currentLang === 'en' ? 'Perfect Positive' : 'บวกสมบูรณ์แบบ') :
               correlation === -1 ? (currentLang === 'en' ? 'Perfect Negative' : 'ลบสมบูรณ์แบบ') :
               Math.abs(correlation) < 0.2 ? (currentLang === 'en' ? 'No Correlation' : 'ไม่มีความสัมพันธ์เลย') :
               correlation > 0 ? (currentLang === 'en' ? 'Positive Correlation' : 'สัมพันธ์เชิงบวก') :
               (currentLang === 'en' ? 'Negative Correlation' : 'สัมพันธ์เชิงลบ')}
            </div>
          </div>

          <input 
            type="range" 
            min="-1" 
            max="1" 
            step="0.01"
            value={correlation} 
            onChange={(e) => setCorrelation(Number(e.target.value))}
            style={{ width: '100%', cursor: 'pointer' }}
          />
          
          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(255,255,255,0.5)', fontSize: '0.8rem', fontWeight: 'bold' }}>
            <span>-1.0</span>
            <span>0.0</span>
            <span>1.0</span>
          </div>
        </div>
      </div>
    </div>
  );
}
