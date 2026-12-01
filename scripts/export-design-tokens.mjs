import { readFile, writeFile } from 'node:fs/promises';

// tokens.css uses flat rules. Keep each selector list intact and in source order;
// do not flatten conditional/nested rules into an unconditional selector.
function inventory(css) {
  const scopes = [];
  let selector = null;
  let tokens;
  let text = '';
  const closing = [];
  function declaration() {
    const match = /^\s*(--[\w-]+)\s*:([\s\S]*)$/.exec(text);
    if (match) {
      if (selector.startsWith('@')) throw new Error(`Unsupported token scope: ${selector}`);
      tokens[match[1]] = match[2].trim();
    } else if (text.trimStart().startsWith('--')) {
      throw new Error(`Unsupported token declaration: ${text}`);
    }
    text = '';
  }

  // Consume comments, quoted strings, and escapes before structural delimiters.
  const lexemes = /\/\*[\s\S]*?\*\/|\/\*|"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\\[\s\S]|[\s\S]/g;
  for (const [part] of css.replace(/\r\n?/g, '\n').matchAll(lexemes)) {
    if (part === '/*' || part === '"' || part === "'") throw new Error('Unclosed CSS comment or string');
    if (part.startsWith('/*')) {
      if (text.trim()) text += part;
      continue;
    }
    if (part === '(' || part === '[') closing.push(part === '(' ? ')' : ']');
    if ((part === ')' || part === ']') && closing.pop() !== part) throw new Error('Unbalanced CSS delimiter');
    if (!closing.length && part === '{') {
      if (selector !== null) throw new Error(`Unsupported nested block in ${selector}`);
      selector = text.trim();
      tokens = {};
      text = '';
    } else if (!closing.length && part === ';') {
      if (selector !== null) declaration();
      else text = '';
    } else if (!closing.length && part === '}') {
      if (selector === null) throw new Error('Unexpected closing brace');
      declaration();
      if (Object.keys(tokens).length) scopes.push({ selector, tokens });
      selector = null;
    } else {
      text += part;
    }
  }
  if (selector !== null || closing.length || text.trim()) throw new Error('Incomplete CSS rule');
  return { scopes };
}

const args = process.argv.slice(2);
if (args.length > 1 || (args.length && args[0] !== '--check')) {
  throw new Error('Usage: node scripts/export-design-tokens.mjs [--check]');
}
const source = new URL('../styles/tokens.css', import.meta.url);
const destination = new URL('../docs/design-tokens.json', import.meta.url);
const expected = JSON.stringify(inventory(await readFile(source, 'utf8')), null, 2) + '\n';
if (args[0] === '--check') {
  const existing = await readFile(destination, 'utf8').catch(error => {
    if (error.code !== 'ENOENT') throw error;
    return '';
  });
  if (existing.replace(/\r\n/g, '\n') !== expected) {
    console.error('Design token inventory is missing or stale. Run node scripts/export-design-tokens.mjs');
    process.exitCode = 1;
  }
} else {
  await writeFile(destination, expected);
}
