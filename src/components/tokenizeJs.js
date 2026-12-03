// Splits one line of JS into [kind, text] pairs. Kinds: kw, str, num, comment, plain.
// shortcut: a string or template literal that spans lines is not joined, upgrade to a real highlighter if snippets need it.
const TOKEN = /(\/\/.*)|('[^']*'|"[^"]*"|`[^`]*`)|(\b\d+(?:\.\d+)?\b)|(\b(?:import|from|export|default|const|let|var|async|await|function|return|if|else|new|throw|try|catch|class|extends|super|this|static)\b)/g;
const KIND = [null, 'comment', 'str', 'num', 'kw'];

export function tokenizeJs(line) {
  const out = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    if (m.index > last) out.push(['plain', line.slice(last, m.index)]);
    out.push([KIND[m.findIndex((g, i) => i && g !== undefined)], m[0]]);
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push(['plain', line.slice(last)]);
  return out;
}
