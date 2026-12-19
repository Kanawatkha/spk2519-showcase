import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const REPO_ROOT = path.resolve(__dirname, '..');

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const num = Number.parseInt(clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

function contrastRatio(a: string, b: string): number {
  const l1 = relativeLuminance(a);
  const l2 = relativeLuminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe('Light-Mode design tokens vs DESIGN-anthropic.md', () => {
  const designMd = fs.readFileSync(path.join(REPO_ROOT, 'DESIGN-anthropic.md'), 'utf8');
  const indexCss = fs.readFileSync(path.join(REPO_ROOT, 'src', 'styles', 'index.css'), 'utf8');
  const motionCss = fs.readFileSync(path.join(REPO_ROOT, 'src', 'styles', 'motion.css'), 'utf8');

  const expectedColors: Array<[string, string]> = [
    ['--color-primary', '#141413'],
    ['--color-on-primary', '#faf9f5'],
    ['--color-charcoal', '#30302e'],
    ['--color-control-dark', '#262624'],
    ['--color-canvas', '#faf9f5'],
    ['--color-surface-card', '#f5f4ed'],
    ['--color-surface-strong', '#e8e6dc'],
    ['--color-surface-dark', '#141413'],
    ['--color-hairline', '#dedcd1'],
    ['--color-hairline-strong', '#c2c0b6'],
    ['--color-hairline-dark', '#3d3d3a'],
    ['--color-ink', '#141413'],
    ['--color-ink-muted', '#5e5d59'],
    ['--color-ink-subtle', '#87867f'],
    ['--color-ink-faint', '#b0aea5'],
  ];

  it.each(expectedColors)(
    'matches %s (%s) in both DESIGN-anthropic.md and index.css',
    (token, hex) => {
      expect(designMd.toLowerCase()).toContain(hex.toLowerCase());
      expect(indexCss.toLowerCase()).toContain(`${token}: ${hex.toLowerCase()};`);
    },
  );

  it('enforces Light Mode Only and defines pure CSS motion curves including left-slide drawer', () => {
    expect(indexCss).not.toContain("[data-theme='dark']");
    expect(indexCss).not.toContain('[data-theme="dark"]');
    expect(motionCss).toContain('--ease-expo-out');
    expect(motionCss).toContain('--ease-spring: linear(');
    expect(motionCss).toContain('drawer-slide-left');
    expect(motionCss).toContain('reveal-section');
    expect(motionCss).toContain('prefers-reduced-motion: reduce');
  });

  it('meets WCAG 2.2 AA contrast (>= 4.5:1) on Light surfaces and the dark Overview footer band', () => {
    expect(contrastRatio('#141413', '#faf9f5')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#5e5d59', '#faf9f5')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#141413', '#f5f4ed')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#141413', '#e8e6dc')).toBeGreaterThanOrEqual(4.5);
    expect(contrastRatio('#faf9f5', '#141413')).toBeGreaterThanOrEqual(4.5);
  });
});
