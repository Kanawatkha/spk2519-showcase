import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const REPO_ROOT = path.resolve(__dirname, '..');
const REPOS_ROOT = path.join(REPO_ROOT, 'repos');

const EXPECTED_REPOS = [
  'facechk68',
  'knp',
  'knplive',
  'pratan',
  'scan',
  'scan68',
  'scanchkv4',
  'spk-50th-table-booking',
  'spk-photo-share',
  'spkchk-v4',
  'spkchk-v5',
  'spkchk-v55',
];

const PATCHED_DEMO_ENTRIES: Array<[string, string[]]> = [
  ['scan', ['index.html']],
  ['scan68', ['index.html']],
  ['scanchkv4', ['index.html']],
  ['spkchk-v4', ['index.html']],
  ['spkchk-v55', ['index.html']],
  ['spkchk-v5', ['index.html']],
  ['facechk68', ['index.html']],
  ['pratan', ['index.html']],
  ['spk-50th-table-booking', ['index.html', 'booking.html']],
  ['knp', ['index.html', 'admin.html', 'admin-gas.html']],
];

function stripComments(html: string): string {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|\s)\/\/.*$/gm, '');
}

describe('v3.0 Demo-safety integrity across repos/', () => {
  it('contains all 12 repositories under repos/ and keeps knplive empty (allowing .gitkeep)', () => {
    const dirs = fs
      .readdirSync(REPOS_ROOT, { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();

    expect(dirs).toEqual([...EXPECTED_REPOS].sort());

    const knpliveFiles = fs
      .readdirSync(path.join(REPOS_ROOT, 'knplive'))
      .filter((name) => name !== '.gitkeep');
    expect(knpliveFiles).toEqual([]);
  });

  it('includes non-colliding Windows files booking.html and admin-gas.html', () => {
    expect(fs.existsSync(path.join(REPOS_ROOT, 'spk-50th-table-booking', 'booking.html'))).toBe(
      true,
    );
    expect(fs.existsSync(path.join(REPOS_ROOT, 'knp', 'admin-gas.html'))).toBe(true);
  });

  it.each(PATCHED_DEMO_ENTRIES)(
    '%s has [SHOWCASE DEMO] English comments and zero prompt/getUserMedia/live GAS calls',
    (repoId, entryFiles) => {
      for (const fileName of entryFiles) {
        const raw = fs.readFileSync(path.join(REPOS_ROOT, repoId, fileName), 'utf8');
        expect(raw).toContain('[SHOWCASE DEMO]');

        const executable = stripComments(raw);
        expect(executable).not.toMatch(/\bprompt\s*\(/);
        expect(executable).not.toMatch(/getUserMedia\s*\(/);
        expect(executable).not.toMatch(/script\.google\.com\/macros\/s\//);
      }
    },
  );

  it('preserves DESIGN-anthropic.md untouched', () => {
    const designPath = path.join(REPO_ROOT, 'DESIGN-anthropic.md');
    expect(fs.existsSync(designPath)).toBe(true);
    const text = fs.readFileSync(designPath, 'utf8');
    expect(text).toContain('name: Anthropic Analysis');
    expect(text).toContain('canvas: "#faf9f5"');
  });
});
