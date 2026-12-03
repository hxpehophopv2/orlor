import React from 'react';
import { useI18n } from '../context/I18nContext';
import { INT161 } from '../data/int161';

// Placeholder until each class gets its own page file.
export default function INT161_Stub({ n }) {
  const { currentLang } = useI18n();
  const en = currentLang === 'en';
  const { title, sections } = INT161[n];
  return (
    <main className="int161-theme">
      <div className="hero">
        <h1>{title}</h1>
      </div>
      {sections.map(([id, label]) => (
        <section key={id} className="lesson" id={id}>
          <h2 className="section-title">{label}</h2>
          <p>{en ? 'Content coming soon.' : 'เนื้อหากำลังมา'}</p>
        </section>
      ))}
    </main>
  );
}
