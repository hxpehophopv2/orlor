import React, { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { useSetContext } from '../context/SetContext';

export default function SetQuestion({ id, questionText, correctAnswer, explanation }) {
  const { currentLang } = useI18n();
  const { updateStatus } = useSetContext();
  const [answer, setAnswer] = useState('');
  const [status, setStatus] = useState('idle'); // 'idle', 'correct', 'incorrect'

  const checkAnswer = () => {
    if (!answer.trim()) return;
    
    // Simple case-insensitive comparison
    const isCorrect = answer.trim().toLowerCase() === correctAnswer.toString().toLowerCase();
    const newStatus = isCorrect ? 'correct' : 'incorrect';
    setStatus(newStatus);
    updateStatus(id, newStatus);
  };

  return (
    <div style={{
      background: 'var(--card)',
      border: `1px solid ${status === 'correct' ? 'var(--success)' : status === 'incorrect' ? 'var(--fail)' : 'var(--line)'}`,
      borderRadius: 'var(--radius)',
      padding: '20px',
      margin: '20px 0',
      transition: 'all 0.3s ease',
      boxShadow: status === 'correct' ? '0 4px 15px rgba(14,122,36,0.1)' : status === 'incorrect' ? '0 4px 15px rgba(199,22,43,0.1)' : 'none'
    }}>
      <div style={{ fontWeight: '600', marginBottom: '12px', color: 'var(--ink)' }}>
        {id}: {questionText}
      </div>
      
      <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
        <input 
          type="text" 
          value={answer}
          onChange={(e) => {
            setAnswer(e.target.value);
            setStatus('idle');
            updateStatus(id, 'idle');
          }}
          onKeyDown={(e) => e.key === 'Enter' && checkAnswer()}
          placeholder={currentLang === 'en' ? "Your answer..." : "คำตอบของคุณ..."}
          style={{
            flex: 1,
            padding: '10px 14px',
            borderRadius: '6px',
            border: '1px solid var(--line)',
            background: 'var(--paper)',
            color: 'var(--ink)',
            outline: 'none',
            fontSize: '1rem'
          }}
        />
        <button 
          onClick={checkAnswer}
          style={{
            padding: '10px 20px',
            background: 'var(--term-blue)',
            color: '#fff',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
            fontWeight: '600'
          }}
        >
          {currentLang === 'en' ? 'Check' : 'ตรวจคำตอบ'}
        </button>
      </div>

      {status === 'correct' && (
        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'flex-start', gap: '8px', color: 'var(--success)' }}>
          <CheckCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>{currentLang === 'en' ? 'Correct!' : 'ถูกต้อง!'}</strong>
            {explanation && <p style={{ margin: '4px 0 0', color: 'var(--ink-soft)' }}>{explanation}</p>}
          </div>
        </div>
      )}

      {status === 'incorrect' && (
        <div style={{ marginTop: '16px', display: 'flex', alignItems: 'flex-start', gap: '8px', color: 'var(--fail)' }}>
          <XCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>{currentLang === 'en' ? 'Incorrect, try again.' : 'ยังไม่ถูก ลองอีกครั้ง'}</strong>
          </div>
        </div>
      )}
    </div>
  );
}
