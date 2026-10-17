import React, { useState } from 'react';
import { useI18n } from '../context/I18nContext';
import { ShoppingCart, ArrowRight, Percent, Zap, Info } from 'lucide-react';

export default function InteractiveAssociationRules() {
  const { currentLang } = useI18n();

  // A tiny fake dataset of transactions
  const transactions = [
    { id: 'T1', items: ['Milk', 'Bread', 'Diaper'] },
    { id: 'T2', items: ['Milk', 'Bread', 'Diaper', 'Beer'] },
    { id: 'T3', items: ['Milk', 'Diaper', 'Beer'] },
    { id: 'T4', items: ['Bread', 'Milk'] },
    { id: 'T5', items: ['Bread', 'Beer'] }
  ];

  const availableItems = ['Milk', 'Bread', 'Diaper', 'Beer'];

  const [itemA, setItemA] = useState('Milk');
  const [itemB, setItemB] = useState('Diaper');

  // Prevent A and B from being the same
  const handleSetA = (val) => {
    setItemA(val);
    if (val === itemB) setItemB(availableItems.find(i => i !== val));
  };
  const handleSetB = (val) => {
    setItemB(val);
    if (val === itemA) setItemA(availableItems.find(i => i !== val));
  };

  // Calculations
  const N = transactions.length;
  
  const hasA = (t) => t.items.includes(itemA);
  const hasB = (t) => t.items.includes(itemB);
  const hasBoth = (t) => hasA(t) && hasB(t);

  const countA = transactions.filter(hasA).length;
  const countB = transactions.filter(hasB).length;
  const countBoth = transactions.filter(hasBoth).length;

  // Rules
  const supportA = countA / N;
  const supportB = countB / N;
  const supportBoth = countBoth / N;
  
  const confidence = countA === 0 ? 0 : countBoth / countA;
  
  // Lift = Confidence / Support(B)
  const lift = supportB === 0 ? 0 : confidence / supportB;

  return (
    <div className="interactive-box">
      <div className="builder-topbar">
        <ShoppingCart className="icon-sm" style={{ color: 'var(--pink)' }} />
        <span>{currentLang === 'en' ? 'Association Rules (Market Basket)' : 'กฎความสัมพันธ์ (Market Basket)'}</span>
      </div>
      
      <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '24px' }}>
        {currentLang === 'en' 
          ? 'Discover hidden patterns in customer purchases! Choose an Item A (If they buy this) and Item B (Then they buy this) to see how Support, Confidence, and Lift are calculated.'
          : 'ค้นหารูปแบบที่ซ่อนอยู่ในการซื้อของลูกค้า! เลือก Item A (ถ้าซื้อสิ่งนี้) และ Item B (แล้วจะซื้อสิ่งนี้ตาม) เพื่อดูวิธีคำนวณ Support, Confidence และ Lift'}
      </p>

      <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        
        {/* Left Col: Dataset & Selection */}
        <div style={{ flex: '1 1 250px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--pink)', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 'bold' }}>{currentLang === 'en' ? 'If they buy...' : 'ถ้าเขาซื้อ...'}</div>
                <select 
                  value={itemA} 
                  onChange={(e) => handleSetA(e.target.value)}
                  style={{ width: '100%', padding: '8px', background: 'rgba(0,0,0,0.5)', color: '#fff', border: '1px solid var(--pink)', borderRadius: '6px', outline: 'none' }}
                >
                  {availableItems.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <ArrowRight style={{ color: 'rgba(255,255,255,0.3)', marginTop: '20px' }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.75rem', color: '#3b82f6', textTransform: 'uppercase', marginBottom: '4px', fontWeight: 'bold' }}>{currentLang === 'en' ? 'Then they buy...' : 'แล้วเขาจะซื้อ...'}</div>
                <select 
                  value={itemB} 
                  onChange={(e) => handleSetB(e.target.value)}
                  style={{ width: '100%', padding: '8px', background: 'rgba(0,0,0,0.5)', color: '#fff', border: '1px solid #3b82f6', borderRadius: '6px', outline: 'none' }}
                >
                  {availableItems.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div style={{ background: 'rgba(0,0,0,0.3)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', overflow: 'hidden' }}>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '12px 16px', fontSize: '0.8rem', fontWeight: 'bold', textTransform: 'uppercase', color: 'rgba(255,255,255,0.5)' }}>
              {currentLang === 'en' ? 'Transaction Database' : 'ฐานข้อมูลการซื้อขาย'}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {transactions.map((t, idx) => {
                const a = hasA(t);
                const b = hasB(t);
                const both = a && b;
                
                let bg = 'transparent';
                let border = '1px solid transparent';
                if (both) { bg = 'rgba(168,85,247,0.15)'; border = '1px solid rgba(168,85,247,0.3)'; }
                else if (a) { bg = 'rgba(236,72,153,0.1)'; border = '1px solid rgba(236,72,153,0.2)'; }
                else if (b) { bg = 'rgba(59,130,246,0.1)'; border = '1px solid rgba(59,130,246,0.2)'; }

                return (
                  <div key={t.id} style={{ display: 'flex', gap: '16px', padding: '12px 16px', borderBottom: idx < 4 ? '1px solid rgba(255,255,255,0.05)' : 'none', background: bg, borderLeft: border, transition: 'all 0.3s' }}>
                    <div style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.4)', width: '30px', fontWeight: 'bold' }}>{t.id}</div>
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      {t.items.map(item => {
                        const isA = item === itemA;
                        const isB = item === itemB;
                        return (
                          <span key={item} style={{ 
                            fontSize: '0.8rem', 
                            padding: '2px 8px', 
                            borderRadius: '12px', 
                            background: isA ? 'var(--pink)' : (isB ? '#3b82f6' : 'rgba(255,255,255,0.1)'),
                            color: isA || isB ? '#fff' : 'rgba(255,255,255,0.6)',
                            fontWeight: isA || isB ? 'bold' : 'normal',
                            transition: 'all 0.3s'
                          }}>
                            {item}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Right Col: Math breakdown */}
        <div style={{ flex: '1 1 350px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {/* Support */}
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#a855f7', fontWeight: 'bold', fontSize: '1.1rem' }}>
                  <ShoppingCart size={18} /> Support ({itemA} ➔ {itemB})
                </div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                  {currentLang === 'en' ? 'How popular is this combo overall?' : 'สินค้านี้ถูกซื้อคู่กันบ่อยแค่ไหนจากทั้งหมด?'}
                </div>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>
                {(supportBoth * 100).toFixed(0)}%
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '8px' }}>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', color: '#a855f7', fontWeight: 'bold' }}>{countBoth}</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>{currentLang === 'en' ? 'Bought Both' : 'ซื้อคู่กัน'}</div>
              </div>
              <div style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.2)' }}>÷</div>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', color: '#fff', fontWeight: 'bold' }}>{N}</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>{currentLang === 'en' ? 'Total Bills' : 'บิลทั้งหมด'}</div>
              </div>
            </div>
          </div>

          {/* Confidence */}
          <div style={{ background: 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--pink)', fontWeight: 'bold', fontSize: '1.1rem' }}>
                  <Percent size={18} /> Confidence ({itemA} ➔ {itemB})
                </div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                  {currentLang === 'en' ? `If they buy ${itemA}, what's the chance they also buy ${itemB}?` : `ถ้าเขาซื้อ ${itemA} โอกาสที่เขาจะหยิบ ${itemB} มีเท่าไหร่?`}
                </div>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#fff' }}>
                {(confidence * 100).toFixed(0)}%
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '8px' }}>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', color: '#a855f7', fontWeight: 'bold' }}>{countBoth}</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>{currentLang === 'en' ? 'Bought Both' : 'ซื้อคู่กัน'}</div>
              </div>
              <div style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.2)' }}>÷</div>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', color: 'var(--pink)', fontWeight: 'bold' }}>{countA}</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>{currentLang === 'en' ? `Total ${itemA}` : `บิลที่มี ${itemA}`}</div>
              </div>
            </div>
          </div>

          {/* Lift */}
          <div style={{ background: lift > 1 ? 'rgba(16,185,129,0.1)' : 'rgba(0,0,0,0.2)', padding: '20px', borderRadius: '12px', border: lift > 1 ? '1px solid rgba(16,185,129,0.3)' : '1px solid rgba(255,255,255,0.05)', transition: 'all 0.3s' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: lift > 1 ? '#34d399' : '#eab308', fontWeight: 'bold', fontSize: '1.1rem' }}>
                  <Zap size={18} /> Lift ({itemA} ➔ {itemB})
                </div>
                <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>
                  {currentLang === 'en' ? `Does buying ${itemA} INCREASE the chance of buying ${itemB}?` : `การซื้อ ${itemA} ทำให้เขาอยากซื้อ ${itemB} เพิ่มขึ้นจริงไหม?`}
                </div>
              </div>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: lift > 1 ? '#34d399' : '#fff' }}>
                {lift.toFixed(2)}x
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'rgba(0,0,0,0.3)', padding: '12px', borderRadius: '8px' }}>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', color: 'var(--pink)', fontWeight: 'bold' }}>{(confidence * 100).toFixed(0)}%</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>Confidence</div>
              </div>
              <div style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.2)' }}>÷</div>
              <div style={{ flex: 1, textAlign: 'center' }}>
                <div style={{ fontSize: '1.2rem', color: '#3b82f6', fontWeight: 'bold' }}>{(supportB * 100).toFixed(0)}%</div>
                <div style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>{currentLang === 'en' ? `Base Prob of ${itemB}` : `โอกาสเกิด ${itemB} ปกติ`}</div>
              </div>
            </div>

            <div style={{ marginTop: '16px', display: 'flex', gap: '8px', alignItems: 'flex-start', fontSize: '0.85rem', color: lift > 1 ? '#6ee7b7' : (lift === 1 ? 'rgba(255,255,255,0.5)' : '#fca5a5') }}>
              <Info size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
              <div>
                {lift > 1 
                  ? (currentLang === 'en' ? `Strong rule! Buying ${itemA} makes buying ${itemB} ${lift.toFixed(1)}x MORE likely.` : `กฎนี้ใช้ได้จริง! คนซื้อ ${itemA} จะมีโอกาสซื้อ ${itemB} เพิ่มขึ้น ${lift.toFixed(1)} เท่า`)
                  : lift === 1 
                  ? (currentLang === 'en' ? `No relation. Buying ${itemA} doesn't affect ${itemB}.` : `ไม่มีความเกี่ยวข้องกัน ซื้ออันนึงไม่ส่งผลกับอีกอัน`)
                  : (currentLang === 'en' ? `Negative relation! Buying ${itemA} makes them LESS likely to buy ${itemB}.` : `สวนทางกัน! ซื้ออันนึงทำให้มีโอกาสซื้ออีกอันลดลง`)}
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
