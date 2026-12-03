import React from 'react';
import Terminal from './Terminal';
import { tokenizeJs } from './tokenizeJs';

// A JS snippet in the terminal window. `code` is a plain string, one source line per \n.
export default function CodeBlock({ title, code }) {
  return (
    <Terminal title={title}>
      {code.split('\n').map((line, i) => (
        <span className="ln" key={i}>
          {tokenizeJs(line).map(([kind, text], j) => (
            kind === 'plain' ? text : <span key={j} className={`t-${kind}`}>{text}</span>
          ))}
        </span>
      ))}
    </Terminal>
  );
}
