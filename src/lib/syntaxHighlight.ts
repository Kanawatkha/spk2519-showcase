export type SyntaxTone = 'ink' | 'charcoal' | 'muted' | 'subtle' | 'bold';

export type SyntaxToken = {
  text: string;
  tone: SyntaxTone;
};

const JS_KEYWORDS = new Set([
  'const',
  'let',
  'var',
  'function',
  'return',
  'if',
  'else',
  'for',
  'while',
  'switch',
  'case',
  'break',
  'continue',
  'new',
  'try',
  'catch',
  'finally',
  'throw',
  'async',
  'await',
  'true',
  'false',
  'null',
  'undefined',
  'class',
  'export',
  'import',
  'from',
]);

const TOKEN_PATTERN =
  /(\/\/.*$|\/\*.*?\*\/|<!--.*?-->|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|<\/?[a-zA-Z][\w-]*|\/>|>|\b\d+(?:\.\d+)?\b|\b[A-Za-z_][\w-]*\b)/g;

export function tokenizeEditorialLine(line: string): SyntaxToken[] {
  if (!line) return [{ text: ' ', tone: 'ink' }];

  const trimmed = line.trimStart();
  if (
    trimmed.startsWith('//') ||
    trimmed.startsWith('/*') ||
    trimmed.startsWith('*') ||
    trimmed.startsWith('<!--')
  ) {
    return [
      {
        text: line,
        tone: line.includes('[SHOWCASE DEMO]') ? 'bold' : 'subtle',
      },
    ];
  }

  const tokens: SyntaxToken[] = [];
  let lastIndex = 0;

  for (const match of line.matchAll(TOKEN_PATTERN)) {
    const start = match.index ?? 0;
    const raw = match[0];

    if (start > lastIndex) {
      tokens.push({ text: line.slice(lastIndex, start), tone: 'muted' });
    }

    if (raw.startsWith('//') || raw.startsWith('/*') || raw.startsWith('<!--')) {
      tokens.push({
        text: raw,
        tone: raw.includes('[SHOWCASE DEMO]') ? 'bold' : 'subtle',
      });
    } else if (
      (raw.startsWith('"') && raw.endsWith('"')) ||
      (raw.startsWith("'") && raw.endsWith("'")) ||
      (raw.startsWith('`') && raw.endsWith('`'))
    ) {
      tokens.push({ text: raw, tone: 'muted' });
    } else if (raw.startsWith('<') || raw === '>' || raw === '/>') {
      tokens.push({ text: raw, tone: 'bold' });
    } else if (/^\d/.test(raw)) {
      tokens.push({ text: raw, tone: 'charcoal' });
    } else if (JS_KEYWORDS.has(raw)) {
      tokens.push({ text: raw, tone: 'bold' });
    } else {
      tokens.push({ text: raw, tone: 'ink' });
    }

    lastIndex = start + raw.length;
  }

  if (lastIndex < line.length) {
    tokens.push({ text: line.slice(lastIndex), tone: 'muted' });
  }

  return tokens.length > 0 ? tokens : [{ text: line, tone: 'ink' }];
}
