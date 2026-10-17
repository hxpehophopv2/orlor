import React, { useEffect } from 'react';
import { useI18n } from '../context/I18nContext';

export default function INT134_Set4() {
  const { currentLang } = useI18n();

  useEffect(() => {
    document.title = "INT134 Set 4: Coming Soon | OrLor";
  }, []);

  return (
    <main className="int134-theme page-content">
      <div className="hero">
        <span className="eyebrow-badge">INT134: Set 4</span>
        <h1>{currentLang === 'en' ? 'Reverse Proxies' : 'พร็อกซีย้อนกลับ (Reverse Proxy)'}</h1>
        <p className="lede">
          {currentLang === 'en' 
            ? 'This mock exam is currently in development. Check back later!' 
            : 'แบบทดสอบนี้กำลังอยู่ในระหว่างการพัฒนา โปรดกลับมาดูใหม่ภายหลัง'}
        </p>
      </div>

      <section className="lesson">
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--ink-soft)' }}>
          <h2>🚧 Work In Progress 🚧</h2>
          <p>We are still drafting the questions for reverse proxies, CORS issues, and API integrations.</p>
        </div>
      </section>
    </main>
  );
}
