import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { resolveAssetUrl } from '../src/lib/urls.ts';

const REPO_ROOT = path.resolve(__dirname, '..');

function findNestedGitDirs(baseDir: string): string[] {
  const found: string[] = [];
  for (const entry of fs.readdirSync(baseDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(baseDir, entry.name);
    if (entry.name === '.git') {
      found.push(full);
    } else {
      found.push(...findNestedGitDirs(full));
    }
  }
  return found;
}

describe('v3.0 Static-first build & GitHub Pages hygiene', () => {
  it('contains zero nested .git directories inside repos/', () => {
    expect(findNestedGitDirs(path.join(REPO_ROOT, 'repos'))).toEqual([]);
  });

  it('preserves historical commit metadata for all 12 repositories in catalog/repo-history.json', () => {
    const historyPath = path.join(REPO_ROOT, 'catalog', 'repo-history.json');
    const history = JSON.parse(fs.readFileSync(historyPath, 'utf8')) as Record<
      string,
      { commitCount: number; lastUpdated: string | null }
    >;

    const keys = Object.keys(history);
    expect(keys).toHaveLength(12);
    const total = Object.values(history).reduce((sum, item) => sum + item.commitCount, 0);
    expect(total).toBe(57);
    expect(history.knplive).toEqual({ commitCount: 0, lastUpdated: null });
  });

  it('includes public/.nojekyll, deploy-pages workflow, and retires server/ + .bat launcher', () => {
    expect(fs.existsSync(path.join(REPO_ROOT, 'public', '.nojekyll'))).toBe(true);
    expect(fs.existsSync(path.join(REPO_ROOT, '.github', 'workflows', 'deploy-pages.yml'))).toBe(
      true,
    );
    expect(fs.existsSync(path.join(REPO_ROOT, 'start-showcase.bat'))).toBe(false);
    expect(fs.existsSync(path.join(REPO_ROOT, 'server'))).toBe(false);

    const workflow = fs.readFileSync(
      path.join(REPO_ROOT, '.github', 'workflows', 'deploy-pages.yml'),
      'utf8',
    );
    expect(workflow).toContain('actions/upload-pages-artifact@v3');
    expect(workflow).toContain('actions/deploy-pages@v4');
    expect(workflow).toContain('npm run build');
  });

  it('stages runnable static demos and Thai PNG assets into public/repos/', () => {
    const expectedStaged = [
      'spk-photo-share/index.html',
      'spk-50th-table-booking/booking.html',
      'knp/index.html',
      'knp/admin.html',
      'knp/admin-gas.html',
      'pratan/index.html',
      'facechk68/index.html',
      'facechk68/ปลัดอ๋อง.png',
      'facechk68/โลโก้ส้มป่อยคัพ.png',
    ];
    for (const rel of expectedStaged) {
      expect(fs.existsSync(path.join(REPO_ROOT, 'public', 'repos', rel))).toBe(true);
    }
    expect(fs.existsSync(path.join(REPO_ROOT, 'public', 'repos', 'knplive'))).toBe(false);
  });

  it('resolves asset URLs accurately across root, relative, and GitHub Pages sub-path bases', () => {
    expect(resolveAssetUrl('repos/knp/index.html', './')).toBe('./repos/knp/index.html');
    expect(resolveAssetUrl('repos/knp/index.html', '/')).toBe('/repos/knp/index.html');
    expect(resolveAssetUrl('/repos/knp/admin-gas.html', '/spk2519-showcase/')).toBe(
      '/spk2519-showcase/repos/knp/admin-gas.html',
    );
    expect(resolveAssetUrl('repos/facechk68/%E0%B8%9B.png', '/spk2519-showcase')).toBe(
      '/spk2519-showcase/repos/facechk68/%E0%B8%9B.png',
    );
  });
});
