import React from 'react';
import { GLOSSARY } from '../data/glossary';
import { GLOSSARY as GLOSSARY161 } from '../data/glossary161';
import { GLOSSARY as GLOSSARY182 } from '../data/glossary182';

// Dotted-underline term with a hover and focus tooltip. Styles live in index.css (.term, .term-pop).
export function Term({ def, children }) {
  const pop = React.useRef(null);
  // Slide the popup sideways so it stays inside the viewport, then point the arrow back at the term.
  const fit = () => {
    const el = pop.current;
    if (!el) return;
    el.style.setProperty('--pop-shift', '0px');
    const r = el.getBoundingClientRect();
    const m = 8;
    const shift = r.left < m ? m - r.left : r.right > innerWidth - m ? innerWidth - m - r.right : 0;
    el.style.setProperty('--pop-shift', `${shift}px`);
  };
  return (
    <span className="term" tabIndex={0} onMouseEnter={fit} onFocus={fit}>
      {children}
      <span className="term-pop" role="tooltip" ref={pop}>{def}</span>
    </span>
  );
}

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// One matcher per glossary, so a course's generic words do not underline in another course's pages.
function makeRich(glossary) {
  const entries = glossary.flatMap(([terms, e, t]) => terms.map(k => [k.toLowerCase(), { e, t }]));
  const byKey = new Map(entries);
  // Abbreviations and SQL keywords match in capitals only, so the verb "check" is left alone.
  const caps = new Set(glossary.flatMap(([terms]) => terms.filter(k => k === k.toUpperCase()).map(k => k.toLowerCase())));
  const re = new RegExp(`(?<![A-Za-z0-9_-])(${entries.map(x => x[0]).sort((a, b) => b.length - a.length).map(esc).join('|')})(?:s|es)?(?![A-Za-z0-9_-])`, 'gi');

  // Wrap the first use of each glossary term in a string. Returns the string untouched when nothing matches.
  // Pass a shared Set as `shared` to underline each term only once across a whole page.
  return function rich(text, en, shared) {
    if (typeof text !== 'string') return text;
    const out = [];
    const seen = shared || new Set();
    let last = 0, i = 0;
    for (const m of text.matchAll(re)) {
      const key = m[1].toLowerCase();
      if (seen.has(key) || (caps.has(key) && m[1] !== m[1].toUpperCase())) continue;
      seen.add(key);
      if (m.index > last) out.push(text.slice(last, m.index));
      const g = byKey.get(key);
      out.push(<Term key={i++} def={en ? g.e : g.t}>{m[0]}</Term>);
      last = m.index + m[0].length;
    }
    if (!out.length) return text;
    out.push(text.slice(last));
    return out;
  };
}

export const rich = makeRich(GLOSSARY);
export const rich161 = makeRich(GLOSSARY161);
export const rich182 = makeRich(GLOSSARY182);
