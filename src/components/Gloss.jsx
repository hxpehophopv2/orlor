import React from 'react';
import { GLOSSARY } from '../data/glossary';

// Dotted-underline term with a hover and focus tooltip. Styles live in index.css (.term, .term-pop).
export function Term({ def, children }) {
  return (
    <span className="term" tabIndex={0}>
      {children}
      <span className="term-pop" role="tooltip">{def}</span>
    </span>
  );
}

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const entries = GLOSSARY.flatMap(([terms, e, t]) => terms.map(k => [k.toLowerCase(), { e, t }]));
const byKey = new Map(entries);
// Abbreviations and SQL keywords match in capitals only, so the verb "check" is left alone.
const caps = new Set(GLOSSARY.flatMap(([terms]) => terms.filter(k => k === k.toUpperCase()).map(k => k.toLowerCase())));
const re = new RegExp(`(?<![A-Za-z0-9_-])(${entries.map(x => x[0]).sort((a, b) => b.length - a.length).map(esc).join('|')})(?:s|es)?(?![A-Za-z0-9_-])`, 'gi');

// Wrap the first use of each glossary term in a string. Returns the string untouched when nothing matches.
export function rich(text, en) {
  if (typeof text !== 'string') return text;
  const out = [];
  const seen = new Set();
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
}
