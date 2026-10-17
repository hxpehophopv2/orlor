import React, { useState, useEffect, useRef } from 'react';
import { useI18n } from '../context/I18nContext';
import { MousePointerClick, ArrowRight, RotateCcw } from 'lucide-react';

export default function InteractiveKMeans() {
  const { currentLang } = useI18n();
  const canvasRef = useRef(null);
  
  const [points, setPoints] = useState([]);
  const [centroids, setCentroids] = useState([]);
  const [step, setStep] = useState(0); // 0: Init, 1: Place Centroids, 2: Assign, 3: Move
  const [k, setK] = useState(3);
  const [wcss, setWcss] = useState(null);
  
  const colors = ['#f472b6', '#34d399', '#60a5fa', '#fbbf24'];

  // Initialize random points
  useEffect(() => {
    initPoints();
  }, []);

  const initPoints = () => {
    const newPoints = [];
    // Generate some roughly clustered points to make it look good
    const centers = [
      { x: 20, y: 20 },
      { x: 80, y: 80 },
      { x: 20, y: 80 }
    ];
    
    centers.forEach(center => {
      for (let i = 0; i < 15; i++) {
        newPoints.push({
          x: center.x + (Math.random() * 20 - 10),
          y: center.y + (Math.random() * 20 - 10),
          cluster: null
        });
      }
    });
    setPoints(newPoints);
    setCentroids([]);
    setStep(1);
    setWcss(null);
  };

  const handleCanvasClick = (e) => {
    if (step !== 1) return;
    if (centroids.length >= k) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    
    const newCentroids = [...centroids, { x, y, id: centroids.length }];
    setCentroids(newCentroids);
    
    if (newCentroids.length === k) {
      setStep(2);
    }
  };

  const calculateDistance = (p1, p2) => {
    return Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2);
  };

  const assignPoints = () => {
    let currentWcss = 0;
    const newPoints = points.map(p => {
      let minDist = Infinity;
      let closestCluster = null;
      
      centroids.forEach((c, idx) => {
        const dist = calculateDistance(p, c);
        if (dist < minDist) {
          minDist = dist;
          closestCluster = idx;
        }
      });
      
      currentWcss += minDist;
      return { ...p, cluster: closestCluster };
    });
    
    setPoints(newPoints);
    setWcss(currentWcss);
    setStep(3);
  };

  const moveCentroids = () => {
    const newCentroids = centroids.map((c, idx) => {
      const clusterPoints = points.filter(p => p.cluster === idx);
      if (clusterPoints.length === 0) return c;
      
      const sumX = clusterPoints.reduce((acc, p) => acc + p.x, 0);
      const sumY = clusterPoints.reduce((acc, p) => acc + p.y, 0);
      
      return {
        ...c,
        x: sumX / clusterPoints.length,
        y: sumY / clusterPoints.length
      };
    });
    
    setCentroids(newCentroids);
    setStep(2); // Loop back to assignment
  };

  return (
    <div className="interactive-box" style={{ padding: '20px', borderRadius: '12px', background: 'var(--card)', border: '1px solid var(--line)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <div>
          <h4 style={{ margin: 0, color: 'var(--orange-dark)' }}>
            {currentLang === 'en' ? 'Interactive K-Means Simulator' : 'ตัวจำลองการทำงาน K-Means'}
          </h4>
          <p style={{ margin: '4px 0 0', fontSize: '0.85rem', color: 'var(--ink-soft)' }}>
            {step === 1 && (currentLang === 'en' ? `Click on the area to place ${k} initial centroids.` : `คลิกบนพื้นที่เพื่อวางจุดศูนย์กลาง (Centroid) เริ่มต้น ${k} จุด`)}
            {step === 2 && (currentLang === 'en' ? 'Step 2: Assign points to the closest centroid.' : 'ขั้นที่ 2: จัดกลุ่มข้อมูลที่อยู่ใกล้ Centroid ที่สุด')}
            {step === 3 && (currentLang === 'en' ? 'Step 3: Recalculate centroids to the center of their groups.' : 'ขั้นที่ 3: ย้าย Centroid ไปยังจุดกึ่งกลางของกลุ่ม')}
          </p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--ink-soft)' }}>WCSS (Error)</div>
          <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--pink)', fontFamily: 'monospace' }}>
            {wcss === null ? '---' : wcss.toFixed(0)}
          </div>
        </div>
      </div>

      <div 
        ref={canvasRef}
        onClick={handleCanvasClick}
        style={{ 
          width: '100%', 
          aspectRatio: '16/9', 
          background: 'var(--aubergine-950)', 
          borderRadius: '8px',
          position: 'relative',
          cursor: step === 1 ? 'crosshair' : 'default',
          overflow: 'hidden',
          border: '1px solid var(--line)'
        }}
      >
        {/* Draw connections if assigned */}
        {step > 1 && points.map((p, i) => {
          if (p.cluster === null || !centroids[p.cluster]) return null;
          const c = centroids[p.cluster];
          return (
            <svg key={`line-${i}`} style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none' }}>
              <line 
                x1={`${p.x}%`} y1={`${p.y}%`} 
                x2={`${c.x}%`} y2={`${c.y}%`} 
                stroke={colors[p.cluster]} 
                strokeWidth="1" 
                strokeOpacity="0.3" 
              />
            </svg>
          );
        })}

        {/* Draw Points */}
        {points.map((p, i) => (
          <div 
            key={`p-${i}`}
            style={{
              position: 'absolute',
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: '8px',
              height: '8px',
              background: p.cluster !== null ? colors[p.cluster] : '#ffffff',
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              transition: 'background 0.3s ease'
            }}
          />
        ))}

        {/* Draw Centroids */}
        {centroids.map((c, i) => (
          <div 
            key={`c-${i}`}
            style={{
              position: 'absolute',
              left: `${c.x}%`,
              top: `${c.y}%`,
              width: '16px',
              height: '16px',
              background: 'transparent',
              border: `3px solid ${colors[i]}`,
              borderRadius: '2px', // Square for centroid
              transform: 'translate(-50%, -50%)',
              transition: 'left 0.5s ease, top 0.5s ease',
              boxShadow: '0 0 10px rgba(0,0,0,0.5)',
              zIndex: 10
            }}
          />
        ))}
      </div>

      <div style={{ display: 'flex', gap: '10px', marginTop: '16px' }}>
        <button 
          className="btn-primary" 
          onClick={step === 2 ? assignPoints : moveCentroids}
          disabled={step === 1}
          style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', background: 'var(--pink)', color: '#fff', border: 'none', padding: '10px', borderRadius: '6px', cursor: step === 1 ? 'not-allowed' : 'pointer', fontWeight: 'bold' }}
        >
          {step === 2 ? (
            <>
              <MousePointerClick size={16} /> 
              {currentLang === 'en' ? 'Assign Points' : 'จัดกลุ่ม'}
            </>
          ) : (
            <>
              <ArrowRight size={16} /> 
              {currentLang === 'en' ? 'Move Centroids' : 'เลื่อน Centroid'}
            </>
          )}
        </button>
        <button 
          onClick={initPoints}
          style={{ padding: '10px 16px', background: 'transparent', border: '1px solid var(--line)', color: 'var(--ink)', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
        >
          <RotateCcw size={16} />
          {currentLang === 'en' ? 'Reset' : 'เริ่มใหม่'}
        </button>
      </div>
    </div>
  );
}
