import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Globe, ChevronDown } from 'lucide-react';
import { useI18n } from '../context/I18nContext';
import { CHANGELOG, growth } from '../data/changelog';
import shots from '../data/changelogShots.json';
import '../changelog.css';

const GROUPS = [
  ['features', 'New', 'ใหม่'],
  ['improvements', 'Improved', 'ปรับปรุง'],
  ['fixes', 'Fixed', 'แก้ไข'],
  ['other', 'Other', 'อื่นๆ'],
];

const count = (r) => GROUPS.reduce((n, [k]) => n + (r[k]?.length || 0), 0);

// One bar per release: the classes the site had by then. Each bar jumps to its release.
function Growth({ en, points }) {
  const max = points[points.length - 1].classes;
  const label = points.map((p) => `v${p.version} ${p.classes}`).join(', ');
  return (
    <svg className="growth" viewBox="0 0 640 200" role="group" aria-label={`${en ? 'Classes on the site, by release' : 'จำนวนคลาสบนเว็บ แยกตามเวอร์ชัน'}: ${label}`}>
      {points.map((p, i) => {
        const h = Math.max(4, (p.classes / max) * 132);
        const x = 14 + i * 62;
        return (
          <a key={p.version} href={`#v${p.version}`} aria-label={`v${p.version}, ${p.classes} ${en ? 'classes' : 'คลาส'}`} className={`c-${p.course}`} style={{ '--i': i }}>
            <rect x={x} y={162 - h} width="44" height={h} rx="3" />
            <text className="num" x={x + 22} y={162 - h - 7} textAnchor="middle">{p.classes}</text>
            <text className="ver" x={x + 22} y="184" textAnchor="middle">v{p.version}</text>
          </a>
        );
      })}
    </svg>
  );
}

export default function Changelog() {
  const { currentLang, changeLanguage } = useI18n();
  const en = currentLang === 'en';
  useEffect(() => { document.title = 'Changelog | OrLor'; }, []);

  const fmt = (iso, opts) => new Intl.DateTimeFormat(en ? 'en-GB' : 'th-TH-u-ca-gregory', { ...opts, timeZone: 'UTC' }).format(new Date(iso));
  const points = growth();
  const first = points[0], last = points[points.length - 1];
  const plural = (n, a, b) => (n === 1 ? a : b);
  const intro = en
    ? `From ${first.classes} classes in ${first.courses} ${plural(first.courses, 'course', 'courses')} on ${fmt(first.date, { day: 'numeric', month: 'long' })} to ${last.classes} classes in ${last.courses} courses.`
    : `จาก ${first.classes} คลาสใน ${first.courses} วิชา เมื่อ ${fmt(first.date, { day: 'numeric', month: 'long' })} เป็น ${last.classes} คลาสใน ${last.courses} วิชา`;

  return (
    <main className="changelog">
      <div className="changelog-top">
        <Link to="/" className="changelog-back">{en ? 'Back to courses' : 'กลับไปหน้าวิชา'}</Link>
        <button type="button" className="lang-btn" onClick={() => changeLanguage(en ? 'th' : 'en')}>
          <Globe size={16} aria-hidden="true" />
          {currentLang.toUpperCase()}
        </button>
      </div>
      <h1>{en ? 'OrLor, version by version' : 'OrLor ทีละเวอร์ชัน'}</h1>
      <p className="changelog-lede">{intro}</p>
      <Growth en={en} points={points} />

      {CHANGELOG.map((r, i) => {
        const shot = shots[r.version];
        const L = (pair) => (en ? pair[0] : pair[1]);
        return (
          <article key={r.version} id={`v${r.version}`} className={`release c-${r.course}`} aria-labelledby={`h-${r.version}`}>
            <div className="release-rail">
              <p className="release-version">v{r.version}</p>
              <time dateTime={r.date}>{fmt(r.date, { day: 'numeric', month: 'long', year: 'numeric' })}</time>
            </div>
            <div className="release-body">
              <h2 id={`h-${r.version}`}>{L(r.headline)}</h2>
              <p className="release-summary">{L(r.summary)}</p>
              {shot && (
                <figure>
                  <img src={`${import.meta.env.BASE_URL}changelog/v${r.version}.webp`} width={shot.w} height={shot.h} alt={L(r.shot.alt)} loading={i < 2 ? 'eager' : 'lazy'} className={shot.h > shot.w * 1.1 ? 'tall' : undefined} />
                  <figcaption>{L(r.shot.caption)}</figcaption>
                </figure>
              )}
              <details open={i === 0}>
                <summary>
                  <span className="summary-label">{en ? 'Everything in this version' : 'ทุกอย่างในเวอร์ชันนี้'}</span>
                  <span className="summary-count">{en ? `${count(r)} ${plural(count(r), 'change', 'changes')}` : `${count(r)} รายการ`}</span>
                  <ChevronDown size={20} aria-hidden="true" className="summary-chevron" />
                </summary>
                {GROUPS.filter(([k]) => r[k]?.length).map(([k, a, b], gi) => (
                  <div key={k} className="release-group" style={{ '--g': gi }}>
                    <h3>{en ? a : b}</h3>
                    <ul>
                      {r[k].map((pair) => <li key={pair[0]}>{L(pair)}</li>)}
                    </ul>
                  </div>
                ))}
              </details>
            </div>
          </article>
        );
      })}
    </main>
  );
}
