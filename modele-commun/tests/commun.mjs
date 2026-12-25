// Navigateur et petit serveur communs aux essais de la formation construite (modele-commun/site/)
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { createServer } from 'node:http';
import { existsSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(path.join(execSync('npm root -g').toString().trim(), 'playwright'))); }
export const SITE = path.join(path.dirname(fileURLToPath(import.meta.url)), '../site');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.mp3': 'audio/mpeg' };
export const serveur = createServer((q, r) => {
  const f = path.join(SITE, decodeURIComponent(q.url.split('?')[0]).replace(/\/$/, '/index.html'));
  if (!existsSync(f)) { r.writeHead(404); r.end(); return; }
  const n = statSync(f).size, m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || '');
  const [a, b] = m ? [+m[1], m[2] ? +m[2] : n - 1] : [0, n - 1];
  r.writeHead(m ? 206 : 200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Accept-Ranges': 'bytes', 'Content-Length': b - a + 1, ...(m && { 'Content-Range': `bytes ${a}-${b}/${n}` }) });
  r.end(readFileSync(f).subarray(a, b + 1));
}).listen(0);
export const ADRESSE = `http://localhost:${serveur.address().port}/`;
export const ouvrirNavigateur = () => chromium.launch({ args: ['--use-gl=angle', '--ignore-gpu-blocklist'] });
