// Bibliothèque commune (demande 214) : copie src/personnage.js dans partage/ et compile la galerie
// (partage/galerie-src.js → partage/galerie.js). Appelé par `npm run build`.
import fs from 'node:fs';
import { build } from 'esbuild';
fs.copyFileSync('src/personnage.js', 'partage/personnage.js');
await build({ entryPoints: ['partage/galerie-src.js'], bundle: true, minify: true, format: 'iife', target: 'es2019', outfile: 'partage/galerie.js', logLevel: 'error' });
