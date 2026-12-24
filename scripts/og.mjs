// Gera public/og-pt.png e public/og-en.png a partir de scripts/og.html usando Chrome/Edge headless.
// Uso: npm run og   (defina BROWSER=/caminho/do/chrome se não for detectado)
import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import os from 'node:os';
import { mkdtempSync, rmSync, readFileSync, writeFileSync } from 'node:fs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const candidates = [
  process.env.BROWSER,
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) throw new Error('Nenhum Chrome/Edge encontrado. Defina BROWSER=/caminho/do/navegador.');

const profile = mkdtempSync(path.join(os.tmpdir(), 'og-profile-'));
// Embute as fontes em base64 para a captura não depender do tempo de carregamento.
const html = readFileSync(path.join(root, 'scripts/og.html'), 'utf8').replace(
  /url\('\.\.\/(node_modules\/[^']+\.woff2)'\)/g,
  (_, rel) => `url(data:font/woff2;base64,${readFileSync(path.join(root, rel)).toString('base64')})`,
);
const tmpHtml = path.join(profile, 'og.html');
writeFileSync(tmpHtml, html);
const template = pathToFileURL(tmpHtml).href;
for (const lang of ['pt', 'en']) {
  const out = path.join(root, 'public', `og-${lang}.png`);
  execFileSync(browser, [
    '--headless=new',
    `--user-data-dir=${profile}`,
    '--no-first-run',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    '--window-size=1200,630',
    '--virtual-time-budget=3000',
    `--screenshot=${out}`,
    `${template}?lang=${lang}`,
  ], { stdio: 'ignore' });
  console.log('gerado', path.relative(root, out), existsSync(out) ? '' : '(FALHOU)');
}
try { rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 }); } catch {}
