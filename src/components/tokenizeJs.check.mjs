// Run: node src/components/tokenizeJs.check.mjs
import assert from 'node:assert/strict';
import { tokenizeJs } from './tokenizeJs.js';

assert.deepEqual(tokenizeJs("const a = 'x'; // hi"), [
  ['kw', 'const'], ['plain', ' a = '], ['str', "'x'"], ['plain', '; '], ['comment', '// hi'],
]);
assert.deepEqual(tokenizeJs('listen(3000)'), [['plain', 'listen('], ['num', '3000'], ['plain', ')']]);
assert.deepEqual(tokenizeJs('data'), [['plain', 'data']]); // "data" contains no keyword
assert.deepEqual(tokenizeJs("'//not a comment'"), [['str', "'//not a comment'"]]);
console.log('tokenizeJs ok');
