import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import handler from '../api/unlock.js';

const distDir = path.resolve('dist');
const requiredPages = [
  'index.html',
  'about/index.html',
  'privacy/index.html',
  'unlock/index.html',
  'blog/index.html',
  'blog/algeria-cod-return-math/index.html',
  'blog/zero-subscription-ecommerce-2026/index.html',
  'blog/58-wilaya-stop-desk-vs-home/index.html',
  'blog/whatsapp-confirmation-scripts-cod/index.html',
  'blog/darja-french-english-ad-hooks/index.html',
  'sitemap-index.xml',
  'robots.txt',
];

for (const rel of requiredPages) {
  const full = path.join(distDir, rel);
  assert.ok(fs.existsSync(full), `Missing built file: ${rel}`);
}

const privacyHtml = fs.readFileSync(path.join(distDir, 'privacy/index.html'), 'utf8');
assert.ok(privacyHtml.includes('Facebook Publishing App'), 'Privacy policy missing Facebook Publishing App section');
assert.ok(privacyHtml.includes('islm@kayo-creation.online'), 'Privacy policy missing data deletion contact email');

const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
assert.ok(indexHtml.includes('ko-fi.com/kayo'), 'Home missing Ko-fi checkout link');
assert.ok(indexHtml.includes('0780121840'), 'Home missing Algeria Flexy number');
assert.ok(indexHtml.includes('kyohiisle69@gmail.com'), 'Home missing PayPal email backup');

// Secret leak scan across dist/
const forbidden = ['EAAVrIz', '9187840811:AAH'];
function scanDir(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) scanDir(p);
    else if (/\.(html|js|css|xml|json)$/i.test(entry.name)) {
      const txt = fs.readFileSync(p, 'utf8');
      for (const bad of forbidden) {
        assert.ok(!txt.includes(bad), `SECURITY FAIL: Found secret snippet in ${p}`);
      }
    }
  }
}
scanDir(distDir);

// Unit test api/unlock.js
function runHandler(method, body) {
  let statusCode = 0;
  let payload = null;
  const res = {
    status(c) { statusCode = c; return this; },
    json(j) { payload = j; return this; },
  };
  handler({ method, body }, res);
  return { statusCode, payload };
}

process.env.KAYOSELL_PRO_CODES = 'KAYO-TEST-1111,KAYO-TEST-2222';
assert.equal(runHandler('GET', {}).statusCode, 405);
assert.equal(runHandler('POST', { code: 'WRONG' }).statusCode, 401);
const okRes = runHandler('POST', { code: 'kayo-test-1111' });
assert.equal(okRes.statusCode, 200);
assert.equal(okRes.payload.ok, true);

console.log('✅ ALL KAYOSELL BUILD, PRIVACY, SECURITY & API CHECKS PASSED!');
