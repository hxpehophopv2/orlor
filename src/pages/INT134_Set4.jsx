import React from 'react';
import { useI18n } from '../context/I18nContext';

export default function INT134_Set4() {
  const { currentLang } = useI18n();

  return (
    <main className="int134-theme page-content">
      <div className="hero">
        <h1>{currentLang === 'en' ? 'Reverse Proxies' : 'พร็อกซีย้อนกลับ (Reverse Proxy)'}</h1>
      </div>

      <section className="lesson">
        <div style={{ textAlign: 'center', padding: '40px', color: 'var(--ink-soft)' }}>
          <h2>Work in progress</h2>
          <p>We are still drafting the questions for reverse proxies, CORS issues, and API integrations.</p>
        </div>
      </section>
    </main>
  );
}
