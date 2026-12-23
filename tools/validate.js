#!/usr/bin/env node
// Validate a standalone portal build: external URLs, size, blockers.
// Usage: node tools/validate.js path/to/index.html
const fs = require('fs');
const file = process.argv[2];
if (!file) { console.error('usage: validate.js <index.html>'); process.exit(2); }
const html = fs.readFileSync(file, 'utf8');
let fail = 0;
const urls = [...html.matchAll(/https?:\/\/[^\s"'<>]+/g)].map(m => m[0]);
const external = [...new Set(urls)];
console.log('external URLs:', external.length ? external : '(none)');
if (external.length > 1) { console.log('FAIL: more than one external URL (portal SDK should be the only one)'); fail++; }
const mb = Buffer.byteLength(html) / 1048576;
console.log('size MB:', mb.toFixed(2));
if (mb > 50) { console.log('FAIL: build over 50MB'); fail++; }
if (/requestFullscreen/.test(html)) console.log('WARN: requestFullscreen found - CrazyGames forbids custom fullscreen');
if (/Escape/.test(html)) console.log('WARN: Escape key handling found - restricted on CrazyGames');
if (!/<canvas|createElement\(['"]canvas/.test(html)) console.log('WARN: no canvas detected');
console.log(fail ? 'RESULT: FAIL' : 'RESULT: PASS (warnings above still need a human look)');
process.exit(fail ? 1 : 0);
