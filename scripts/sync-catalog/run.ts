import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mergeCatalog, type OverridesFile } from './merge.ts';
import { formatReport } from './report.ts';
import { scanRepositories, type RepoHistoryMap } from './scan.ts';
import { stageStaticRepos } from './stage.ts';
import { validateCatalog } from './validate.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const reposRoot = path.join(repoRoot, 'repos');
const overridesPath = path.join(repoRoot, 'catalog', 'catalog.overrides.json');
const historyPath = path.join(repoRoot, 'catalog', 'repo-history.json');
const outDir = path.join(repoRoot, 'src', 'catalog', 'generated');
const stageDir = path.join(repoRoot, 'public', 'repos');

const history = JSON.parse(fs.readFileSync(historyPath, 'utf8')) as RepoHistoryMap;
const overrides = JSON.parse(fs.readFileSync(overridesPath, 'utf8')) as OverridesFile;
const scans = scanRepositories(reposRoot, history);
const catalog = mergeCatalog(scans, overrides);

validateCatalog(
  catalog,
  scans.map((s) => s.id),
  overrides,
  history,
);

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, 'catalog.json'),
  `${JSON.stringify(catalog, null, 2)}\n`,
  'utf8',
);

const stagedFiles = stageStaticRepos(reposRoot, catalog, stageDir);
const report = `${formatReport(catalog)}\nStaged static files: ${stagedFiles} -> public/repos/\n`;
fs.writeFileSync(path.join(outDir, 'report.txt'), report, 'utf8');

process.stdout.write(report);
