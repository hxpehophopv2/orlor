import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { Apple, Citrus, Shuffle } from 'lucide-react';

export default function InteractiveEntropy() {
  const { currentLang } = useI18n();
  const [apples, setApples] = useState(10);
  const total = 10;
  const oranges = total - apples;

  // Calculate Entropy
  // E = - p(a)*log2(p(a)) - p(o)*log2(p(o))
  const pA = apples / total;
  const pO = oranges / total;
  
  let entropy = 0;
  if (pA > 0 && pO > 0) {
    entropy = - (pA * Math.log2(pA)) - (pO * Math.log2(pO));
  }
  
  // Format to 2 decimal places
  const displayEntropy = entropy.toFixed(2);
  
  // Generate fruit array for display
  const fruits = [
    ...Array(apples).fill('apple'),
    ...Array(oranges).fill('orange')
  ];

  return (
    <div className="interactive-box">
      <div className="builder-topbar">
        <Shuffle className="icon-sm" style={{ color: 'var(--pink)' }} />
        <span>{currentLang === 'en' ? 'Interactive Entropy (The Fruit Bag)' : 'ลองเล่นกับความมั่ว (Entropy)'}</span>
      </div>
      <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '20px' }}>
        {currentLang === 'en' 
          ? 'Use the slider to change the mix of fruits in the bag. Watch the Entropy meter change!'
          : 'ใช้สไลเดอร์เพื่อเปลี่ยนสัดส่วนของผลไม้ในถุง สังเกตมิเตอร์ความมั่ว (Entropy) ที่เปลี่ยนไป!'}
      </p>

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'center' }}>
        {/* The Bag of Fruits */}
        <div style={{ flex: 1, minWidth: '200px', background: 'rgba(0,0,0,0.3)', borderRadius: '12px', padding: '16px', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center', minHeight: '140px', alignContent: 'center' }}>
            {fruits.map((f, i) => (
              <div key={i} className="transform transition-transform duration-300 hover:scale-110">
                {f === 'apple' 
                  ? <Apple className="w-8 h-8 text-red-500 fill-red-500/20" />
                  : <Citrus className="w-8 h-8 text-orange-500 fill-orange-500/20" />
                }
              </div>
            ))}
          </div>
        </div>

        {/* Controls and Meter */}
        <div style={{ flex: 1, minWidth: '250px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Entropy Meter */}
          <div style={{ background: 'rgba(0,0,0,0.2)', borderRadius: '12px', padding: '20px', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, height: '4px', background: 'linear-gradient(to right, #10b981, #eab308, #ef4444)', width: '100%' }} />
            
            <h4 style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', marginBottom: '8px', margin: 0 }}>
              {currentLang === 'en' ? 'Entropy Meter' : 'มิเตอร์วัดระดับความมั่ว'}
            </h4>
            <div style={{ fontSize: '2.5rem', fontWeight: 900, color: '#fff', marginBottom: '4px', fontFamily: 'monospace' }}>
              {displayEntropy}
            </div>
            
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: entropy === 0 ? '#34d399' : entropy > 0.8 ? '#f87171' : '#facc15' }}>
              {entropy === 0 
                ? (currentLang === 'en' ? '0% Messy (Perfectly Pure!)' : 'บริสุทธิ์ 100% (เดาถูกแน่นอน)') 
                : entropy === 1
                ? (currentLang === 'en' ? '100% Messy (Maximum Uncertainty!)' : 'มั่วสุดๆ 100% (เดาไม่ได้เลย)')
                : (currentLang === 'en' ? 'Mixed up...' : 'เริ่มปนกันแล้ว...')}
            </div>
          </div>

          {/* Slider */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', fontWeight: 'bold' }}>
              <span style={{ color: '#f87171', display: 'flex', alignItems: 'center', gap: '4px' }}><Apple className="icon-sm"/> {apples}</span>
              <span style={{ color: '#fb923c', display: 'flex', alignItems: 'center', gap: '4px' }}>{oranges} <Citrus className="icon-sm"/></span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="10" 
              value={apples} 
              onChange={(e) => setApples(Number(e.target.value))}
              style={{ width: '100%', cursor: 'pointer' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
