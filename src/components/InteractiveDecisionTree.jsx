import React, { useState, useRef, useEffect } from 'react';
import { useI18n } from '../context/I18nContext';
import { GitCommit, Sun, Cloud, CloudRain, Wind, Thermometer, Droplets, Play, XCircle, HelpCircle, Move, ZoomIn } from 'lucide-react';

const icons = { GitCommit, Sun, Cloud, CloudRain, Wind, Thermometer, Droplets, Play, XCircle, HelpCircle };
const getIcon = (name) => icons[name] || HelpCircle;

const treeData = {
  id: 'root',
  label: { en: 'Outlook?', th: 'สภาพอากาศ?' },
  icon: 'Cloud',
  children: [
    {
      id: 'c1',
      condition: { en: 'Sunny', th: 'แดดออก', icon: 'Sun', color: '#eab308' },
      node: {
        id: 'n1',
        label: { en: 'Humidity?', th: 'ความชื้น?' },
        icon: 'Droplets',
        children: [
          {
            id: 'c1-1',
            condition: { en: 'High', th: 'สูง', icon: 'Droplets', color: '#60a5fa' },
            node: {
              id: 'n1-1',
              label: { en: 'Temperature?', th: 'อุณหภูมิ?' },
              icon: 'Thermometer',
              children: [
                { id: 'c1-1-1', condition: { en: 'Hot', th: 'ร้อน', icon: 'Thermometer', color: '#f87171' }, node: { id: 'l1-1', leaf: true, value: { en: 'NO', th: 'ไม่เล่น', type: 'no' } } },
                { 
                  id: 'c1-1-2', 
                  condition: { en: 'Mild', th: 'อุ่น', icon: 'Thermometer', color: '#facc15' }, 
                  node: { 
                    id: 'n1-1-2', 
                    label: { en: 'Wind?', th: 'ลมแรงไหม?' },
                    icon: 'Wind',
                    children: [
                       { id: 'c1-1-2-1', condition: { en: 'Strong', th: 'แรง', icon: 'Wind', color: '#f87171' }, node: { id: 'l1-1-2-1', leaf: true, value: { en: 'NO', th: 'ไม่เล่น', type: 'no' } } },
                       { id: 'c1-1-2-2', condition: { en: 'Weak', th: 'เบา', icon: 'Wind', color: '#34d399' }, node: { id: 'l1-1-2-2', leaf: true, value: { en: 'YES', th: 'เล่น', type: 'yes' } } }
                    ]
                  } 
                }
              ]
            }
          },
          { 
            id: 'c1-2', 
            condition: { en: 'Normal', th: 'ปกติ', icon: 'Droplets', color: '#a78bfa' }, 
            node: { id: 'l1-2', leaf: true, value: { en: 'YES', th: 'เล่น', type: 'yes' } } 
          }
        ]
      }
    },
    {
      id: 'c2',
      condition: { en: 'Overcast', th: 'เมฆครึ้ม', icon: 'Cloud', color: '#9ca3af' },
      node: {
        id: 'n2',
        label: { en: 'Temperature?', th: 'อุณหภูมิ?' },
        icon: 'Thermometer',
        children: [
          { id: 'c2-1', condition: { en: 'Hot', th: 'ร้อน', icon: 'Thermometer', color: '#f87171' }, node: { id: 'l2-1', leaf: true, value: { en: 'YES', th: 'เล่น', type: 'yes' } } },
          { 
            id: 'c2-2', 
            condition: { en: 'Cool', th: 'เย็น', icon: 'Thermometer', color: '#34d399' }, 
            node: { 
              id: 'n2-2', 
              label: { en: 'Wind?', th: 'ลมแรงไหม?' },
              icon: 'Wind',
              children: [
                { id: 'c2-2-1', condition: { en: 'Strong', th: 'แรง', icon: 'Wind', color: '#f87171' }, node: { id: 'l2-2-1', leaf: true, value: { en: 'NO', th: 'ไม่เล่น', type: 'no' } } },
                { id: 'c2-2-2', condition: { en: 'Weak', th: 'เบา', icon: 'Wind', color: '#34d399' }, node: { id: 'l2-2-2', leaf: true, value: { en: 'YES', th: 'เล่น', type: 'yes' } } }
              ]
            } 
          }
        ]
      }
    },
    {
      id: 'c3',
      condition: { en: 'Rain', th: 'ฝนตก', icon: 'CloudRain', color: '#60a5fa' },
      node: {
        id: 'n3',
        label: { en: 'Wind?', th: 'ลมแรงไหม?' },
        icon: 'Wind',
        children: [
          { id: 'c3-1', condition: { en: 'Strong', th: 'แรง', icon: 'Wind', color: '#f87171' }, node: { id: 'l3-1', leaf: true, value: { en: 'NO', th: 'ไม่เล่น', type: 'no' } } },
          { 
            id: 'c3-2', 
            condition: { en: 'Weak', th: 'เบา', icon: 'Wind', color: '#34d399' }, 
            node: { 
              id: 'n3-2', 
              label: { en: 'Humidity?', th: 'ความชื้น?' },
              icon: 'Droplets',
              children: [
                { id: 'c3-2-1', condition: { en: 'High', th: 'สูง', icon: 'Droplets', color: '#60a5fa' }, node: { id: 'l3-2-1', leaf: true, value: { en: 'NO', th: 'ไม่เล่น', type: 'no' } } },
                { id: 'c3-2-2', condition: { en: 'Normal', th: 'ปกติ', icon: 'Droplets', color: '#a78bfa' }, node: { id: 'l3-2-2', leaf: true, value: { en: 'YES', th: 'เล่น', type: 'yes' } } }
              ]
            } 
          }
        ]
      }
    }
  ]
};

const TreeNode = ({ node, currentLang, expandedNodes, toggleNode, isRoot = false }) => {
  const isExpanded = !!expandedNodes[node.id];

  if (node.leaf) {
    const isYes = node.value.type === 'yes';
    return (
      <div style={{ background: isYes ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.1)', border: `1px solid ${isYes ? 'rgba(16,185,129,0.4)' : 'rgba(239,68,68,0.4)'}`, borderRadius: '12px', padding: '16px 20px', textAlign: 'center', color: isYes ? '#34d399' : '#f87171', fontWeight: 'bold', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', minWidth: '110px', boxShadow: `0 4px 20px ${isYes ? 'rgba(16,185,129,0.15)' : 'rgba(239,68,68,0.15)'}` }}>
        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', opacity: 0.8, letterSpacing: '0.05em' }}>{currentLang === 'en' ? 'Decision' : 'ผลลัพธ์'}</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '1.2rem' }}>
          {isYes ? <Play className="icon-sm" /> : <XCircle className="icon-sm" />} 
          {node.value[currentLang]}
        </span>
      </div>
    );
  }

  const IconComponent = getIcon(node.icon);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', minWidth: 'max-content' }}>
      {/* Node Box */}
      <div 
        onClick={() => toggleNode(node.id)}
        style={{ 
          background: isExpanded ? 'rgba(0,0,0,0.7)' : 'rgba(0,0,0,0.5)', 
          border: `2px solid ${isRoot ? 'var(--pink)' : '#a855f7'}`, 
          borderRadius: '12px', 
          padding: '16px 24px', 
          textAlign: 'center', 
          cursor: 'pointer',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
          boxShadow: isExpanded ? `0 0 0 4px ${isRoot ? 'rgba(236,72,153,0.1)' : 'rgba(168,85,247,0.1)'}` : '0 4px 15px rgba(0,0,0,0.2)',
          transform: isExpanded ? 'scale(0.95)' : 'scale(1) translateY(-2px)',
          minWidth: '160px',
          zIndex: 10,
          backdropFilter: 'blur(10px)'
        }}
        onMouseEnter={(e) => {
           if(!isExpanded) e.currentTarget.style.transform = 'scale(1.02) translateY(-2px)';
           e.currentTarget.style.borderColor = isRoot ? '#f472b6' : '#c084fc';
        }}
        onMouseLeave={(e) => {
           if(!isExpanded) e.currentTarget.style.transform = 'scale(1) translateY(-2px)';
           e.currentTarget.style.borderColor = isRoot ? 'var(--pink)' : '#a855f7';
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '8px' }}>
           {IconComponent && <IconComponent className="icon-sm" style={{ color: isRoot ? 'var(--pink)' : '#c084fc' }} />}
        </div>
        <div style={{ fontSize: '0.7rem', color: isRoot ? 'var(--pink)' : '#c084fc', fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '4px' }}>
          {isRoot ? (currentLang === 'en' ? 'Root Node' : 'จุดเริ่มต้น') : (currentLang === 'en' ? 'Question Node' : 'จุดคำถาม')}
        </div>
        <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '1.1rem' }}>{node.label[currentLang]}</div>
        <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem', marginTop: '8px' }}>{currentLang === 'en' ? (isExpanded ? 'Click to hide' : 'Click to expand') : (isExpanded ? 'คลิกเพื่อหุบ' : 'คลิกเพื่อดูต่อ')}</div>
      </div>

      {/* Children Container (Animated) */}
      <div style={{
        display: 'grid',
        gridTemplateRows: isExpanded ? '1fr' : '0fr',
        transition: 'grid-template-rows 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
        width: '100%',
        minWidth: 'max-content',
        willChange: 'grid-template-rows'
      }}>
        <div style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', minWidth: 'max-content' }}>
          
          <div style={{ height: '32px', width: '2px', background: 'rgba(255,255,255,0.3)' }} />
          
          <div style={{ display: 'flex', width: '100%', justifyContent: 'center', position: 'relative' }}>
             {/* Render Branches */}
             {node.children.map((child, idx) => {
                const BranchIcon = getIcon(child.condition.icon);
                const isFirst = idx === 0;
                const isLast = idx === node.children.length - 1;
                const isOnly = node.children.length === 1;
                
                return (
                  <div key={child.id} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, minWidth: 'max-content', padding: '0 12px', position: 'relative', opacity: isExpanded ? 1 : 0, transform: isExpanded ? 'translateY(0)' : 'translateY(-20px)', transition: `opacity 0.4s ease, transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)`, transitionDelay: isExpanded ? `${idx * 0.1 + 0.1}s` : '0s' }}>
                     
                     {/* Horizontal connector logic */}
                     {!isOnly && (
                        <div style={{ 
                          position: 'absolute', 
                          top: 0, 
                          left: isFirst ? '50%' : 0, 
                          right: isLast ? '50%' : 0, 
                          height: '2px', 
                          background: 'rgba(255,255,255,0.3)' 
                        }} />
                     )}
                     
                     {/* Vertical drop */}
                     <div style={{ width: '2px', height: '24px', background: 'rgba(255,255,255,0.3)' }} />
                     
                     {/* Condition Label */}
                     <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '16px', background: 'rgba(0,0,0,0.7)', padding: '6px 14px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.2)', boxShadow: '0 4px 10px rgba(0,0,0,0.3)', zIndex: 5, backdropFilter: 'blur(5px)' }}>
                        {BranchIcon && <BranchIcon className="icon-sm" style={{ color: child.condition.color }} />}
                        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: 'rgba(255,255,255,0.9)' }}>{child.condition[currentLang]}</span>
                     </div>

                     {/* Recursion! */}
                     <TreeNode node={child.node} currentLang={currentLang} expandedNodes={expandedNodes} toggleNode={toggleNode} />
                  </div>
                )
             })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default function InteractiveDecisionTree() {
  const { currentLang } = useI18n();
  const [expandedNodes, setExpandedNodes] = useState({ root: true }); // root is open by default

  const toggleNode = (id) => {
    setExpandedNodes(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Pan Zoom State
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [scale, setScale] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const hasDragged = useRef(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const handleWheel = (e) => {
      e.preventDefault();
      setScale(prev => {
        const newScale = prev - e.deltaY * 0.002;
        return Math.min(Math.max(0.2, newScale), 3);
      });
    };
    el.addEventListener('wheel', handleWheel, { passive: false });
    return () => el.removeEventListener('wheel', handleWheel);
  }, []);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    hasDragged.current = false;
    dragStart.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
  };
  
  const handleMouseMove = (e) => {
    if (!isDragging) return;
    const newX = e.clientX - dragStart.current.x;
    const newY = e.clientY - dragStart.current.y;
    
    // If we moved more than 5 pixels, consider it a drag
    if (Math.abs(newX - pos.x) > 5 || Math.abs(newY - pos.y) > 5) {
      hasDragged.current = true;
    }
    setPos({ x: newX, y: newY });
  };
  
  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleClickCapture = (e) => {
    // If we were dragging, prevent the click event from firing on the nodes
    if (hasDragged.current) {
      e.stopPropagation();
      e.preventDefault();
      hasDragged.current = false;
    }
  };

  return (
    <div className="interactive-box" style={{ paddingBottom: '32px' }}>
      <div className="builder-topbar">
        <GitCommit className="icon-sm" style={{ color: 'var(--pink)' }} />
        <span>{currentLang === 'en' ? 'Interactive Decision Tree' : 'ต้นไม้ตัดสินใจแบบโต้ตอบได้'}</span>
      </div>
      <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)', marginBottom: '16px' }}>
        {currentLang === 'en' 
          ? 'Click on the question nodes to trace how the AI decides whether to Play Tennis or not. You can click and drag to pan around, and use your mouse wheel (or buttons) to zoom in and out!'
          : 'คลิกที่โหนดคำถามเพื่อดูว่า AI ตัดสินใจว่าจะ "เล่นเทนนิส" หรือไม่ คุณสามารถคลิกลากเพื่อเลื่อนดูรอบๆ และใช้ลูกกลิ้งเมาส์ (หรือปุ่ม) เพื่อซูมเข้า/ออกได้!'}
      </p>

      {/* Interactive Canvas Area */}
      <div 
         ref={containerRef}
         onMouseDown={handleMouseDown}
         onMouseMove={handleMouseMove}
         onMouseUp={handleMouseUp}
         onMouseLeave={handleMouseUp}
         onClickCapture={handleClickCapture}
         style={{ 
           width: '100%', 
           height: '600px', 
           background: 'radial-gradient(circle at center, rgba(30,30,40,0.8) 0%, rgba(10,10,15,0.9) 100%)', 
           borderRadius: '16px', 
           border: '1px solid rgba(255,255,255,0.1)',
           overflow: 'hidden',
           position: 'relative',
           cursor: isDragging ? 'grabbing' : 'grab',
           boxShadow: 'inset 0 0 50px rgba(0,0,0,0.5)'
         }}
      >
         
         {/* Background Grid Pattern */}
         <div style={{
           position: 'absolute',
           inset: 0,
           backgroundSize: '40px 40px',
           backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.02) 1px, transparent 1px)',
           transform: `translate(${pos.x % 40}px, ${pos.y % 40}px) scale(${scale})`,
           transformOrigin: '0 0',
           pointerEvents: 'none'
         }} />

         {/* Pan Zoom Inner Container */}
         <div style={{
            position: 'absolute',
            top: '40px',
            left: '50%',
            transform: `translate(calc(-50% + ${pos.x}px), ${pos.y}px) scale(${scale})`,
            transformOrigin: 'top center',
            transition: isDragging ? 'none' : 'transform 0.1s ease-out',
            width: 'max-content'
         }}>
             <TreeNode node={treeData} currentLang={currentLang} expandedNodes={expandedNodes} toggleNode={toggleNode} isRoot={true} />
         </div>
         
         {/* Floating Canvas Controls */}
         <div style={{ position: 'absolute', bottom: '16px', right: '16px', display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.6)', padding: '8px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.15)', backdropFilter: 'blur(8px)', zIndex: 20 }}>
            <button onClick={() => setScale(s => Math.min(s + 0.2, 3))} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: '36px', height: '36px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background='rgba(255,255,255,0.2)'} onMouseOut={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'}><ZoomIn size={18} /></button>
            <button onClick={() => setScale(s => Math.max(s - 0.2, 0.2))} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', width: '36px', height: '36px', borderRadius: '8px', cursor: 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background='rgba(255,255,255,0.2)'} onMouseOut={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'}>-</button>
            <div style={{ width: '1px', background: 'rgba(255,255,255,0.2)', margin: '4px 0' }} />
            <button onClick={() => { setScale(1); setPos({x:0, y:0}) }} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff', padding: '0 16px', height: '36px', borderRadius: '8px', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '6px', transition: 'background 0.2s' }} onMouseOver={e => e.currentTarget.style.background='rgba(255,255,255,0.2)'} onMouseOut={e => e.currentTarget.style.background='rgba(255,255,255,0.1)'}><Move size={14} /> RESET</button>
         </div>
         
         <div style={{ position: 'absolute', top: '16px', left: '16px', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem', fontWeight: 'bold', pointerEvents: 'none', background: 'rgba(0,0,0,0.4)', padding: '4px 10px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)' }}>
           Zoom: {Math.round(scale * 100)}%
         </div>
      </div>
    </div>
  );
}
