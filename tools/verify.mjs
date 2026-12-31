import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { runInNewContext } from 'node:vm';
import { fixedHTML } from './history.mjs';
import { offlineHTML } from './offline.mjs';
import { isAllowedPreviewFile } from './preview.mjs';
import { validateDirectoryNames } from './directory-names.mjs';

const { messages, detectLanguage } = createRequire(import.meta.url)('../locales.js');
const calc = createRequire(import.meta.url)('../calc.js');
const read = file => readFileSync(file,'utf8').replaceAll('\r\n','\n');

test('manual update instructions require a visible update control', () => {
  const page = read('index.html');
  assert.match(page, /id="update"[^>]*hidden[^>]*>[^<]*<\/button>\s*<p data-text="browserUpdates"/);
  assert.match(read('style.css'), /#update\[hidden\]\s*\{\s*display:\s*none/);
  assert.match(page, /id="offline"[\s\S]*?<\/a>\s*<p data-text="downloadHelp"/);
  assert.doesNotMatch(read('offline.html'), /data-text="(?:updates|browserUpdates|downloadHelp)"/);
});

test('(A)-class MX-only es + en languages, R127 header rule, and primary language fallback', () => {
  assert.deepEqual(Object.keys(messages).sort(), ['en', 'es']);
  for (const [lang, t] of Object.entries(messages)) {
    assert.equal(detectLanguage([lang]), lang);
    for (const field of Object.keys(messages.en)) assert.ok(t[field]?.trim(), lang + ' ' + field);
    for (const [, field] of read('index.html').matchAll(/data-text="([^"]+)"/g)) assert.ok(t[field], lang + ' ' + field);
  }
  assert.equal(detectLanguage(['es-MX', 'en-US']), 'es');
  assert.equal(detectLanguage(['en-GB', 'es']), 'en');
  assert.equal(detectLanguage(['pl-PL', 'es']), 'en');
  assert.equal(detectLanguage(['zh-TW', 'es']), 'en');
  assert.equal(detectLanguage([], 'es-MX'), 'es');
  const page = read('index.html');
  assert.match(page, /data-region="MX"/);
  assert.doesNotMatch(page.match(/<header\b[\s\S]*?<\/header>/i)?.[0] || '', /id="language"/);
  assert.match(page, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="language"[\s\S]*?<\/dialog>/);
});

test('LAW_META, Date.UTC reviewDue check, 11-tier ISR, Subsidio, IMSS 5-branch & centavo conservation', () => {
  assert.equal(calc.LAW_META.region, 'MX');
  assert.equal(calc.LAW_META.taxYear, '2025-2026');
  assert.match(calc.LAW_META.effectiveFrom, /^\d{4}-\d{2}-\d{2}$/);
  assert.match(calc.LAW_META.reviewDue, /^\d{4}-\d{2}-\d{2}$/);
  assert.ok(calc.LAW_META.authority && calc.LAW_META.officialUrl.startsWith('https://'));

  assert.equal(calc.isLawReviewOverdue(new Date(Date.UTC(2026, 11, 28))), false);
  assert.equal(calc.isLawReviewOverdue(new Date(Date.UTC(2027, 0, 1))), false);
  assert.equal(calc.isLawReviewOverdue(new Date(Date.UTC(2027, 0, 2))), true);

  // Zero boundary
  const zero = calc.calculateGrossToNet(0, { taxYear: '2026', period: 'monthly' });
  assert.equal(zero.netCents, 0);
  assert.equal(zero.isrNetCents, 0);
  assert.equal(zero.imss.totalCents, 0);

  // 2026 $15,000.00 MXN monthly sample (Tier 5: 17.92%, above $11,492.66 subsidio cap)
  const r15k = calc.calculateGrossToNet(1_500_000, { taxYear: '2026', period: 'monthly', zone: 'general', integrationBps: 10493 });
  assert.equal(r15k.isrTier.tier, 5);
  assert.equal(r15k.subsidioEligible, false);
  assert.equal(r15k.subsidioAppliedCents, 0);
  assert.equal(r15k.isMinWageExempt, false);
  assert.equal(r15k.imss.eymExcedenteCents + r15k.imss.eymDineroCents + r15k.imss.gmpCents + r15k.imss.ivCents + r15k.imss.rcvCents, r15k.imss.totalCents);
  assert.equal(r15k.netCents + r15k.isrNetCents + r15k.imss.totalCents, r15k.grossCents);

  // 2026 $10,000.00 MXN monthly (Tier 3, eligible for $535.65 Subsidio para el Empleo, > 1 SMG)
  const r10k = calc.calculateGrossToNet(1_000_000, { taxYear: '2026', period: 'monthly' });
  assert.equal(r10k.isrTier.tier, 3);
  assert.equal(r10k.subsidioEligible, true);
  assert.equal(r10k.subsidioAppliedCents, 53565);
  assert.equal(r10k.isrNetCents, r10k.isrGrossCents - 53565);
  assert.equal(r10k.netCents + r10k.isrNetCents + r10k.imss.totalCents, r10k.grossCents);

  // Art. 36 LSS minimum wage exemption (2026 General SMG = $315.04/day * 30.4 = $9,577.22/mo)
  const rSmg = calc.calculateGrossToNet(957_700, { taxYear: '2026', period: 'monthly', zone: 'general', exemptArt36: true });
  assert.equal(rSmg.isMinWageExempt, true);
  assert.equal(rSmg.imss.totalCents, 0);
  assert.equal(rSmg.netCents + rSmg.isrNetCents, rSmg.grossCents);

  // 25 UMA cap + top tier 11 (35%)
  const rTop = calc.calculateGrossToNet(60_000_000, { taxYear: '2026', period: 'monthly' });
  assert.equal(rTop.isrTier.tier, 11);
  assert.equal(rTop.sbcCapped, true);
  assert.equal(rTop.sbcDailyCents, 25 * 11731);
  assert.equal(rTop.netCents + rTop.isrNetCents + rTop.imss.totalCents, rTop.grossCents);

  // 2025 table + quincenal + semanal conservation
  for (const period of ['monthly', 'quincenal', 'semanal']) {
    for (const taxYear of ['2025', '2026']) {
      const res = calc.calculateGrossToNet(1_850_000, { taxYear, period });
      assert.equal(res.netCents + res.isrNetCents + res.imss.totalCents, res.grossCents, `${taxYear} ${period}`);
    }
  }

  // Reverse net -> gross solver
  const rev = calc.calculateNetToGross(2_000_000, { taxYear: '2026', period: 'monthly' });
  assert.ok(Math.abs(rev.netCents - 2_000_000) <= 1, 'Net->Gross within 1 centavo');
  assert.equal(rev.netCents + rev.isrNetCents + rev.imss.totalCents, rev.grossCents);

  // CSV BOM & formula injection neutralization (R190)
  assert.equal(calc.sanitizeCsvCell('=SUM(A1)'), "'=SUM(A1)");
  assert.equal(calc.sanitizeCsvCell('+100'), "'+100");
  assert.equal(calc.sanitizeCsvCell('-535.65'), "'-535.65");
  assert.equal(calc.sanitizeCsvCell('@cmd'), "'@cmd");
  const csv = calc.buildPayrollCsv(r15k);
  assert.ok(csv.startsWith('\uFEFF'));
});

test('one portable file with same version and full license', () => {
  const html = read('offline.html');
  assert.equal(html,offlineHTML(),'Rebuild with node tools/offline.mjs');
  assert.ok(html.includes(read('LICENSE').trimEnd()));
  const release = read('version.js').trim().match(/^const RELEASE = '(v(?:\d{3}|[1-9]\d{3,}))';$/)?.[1];
  assert.ok(release, 'Unrecognized version.js');
  assert.ok(html.includes(read('version.js').trim()));
  // Tag-aware HTML attribute check (R136/R147): ignores JS comments, strings, variable names (src) & Blob a.href = url.
  const homeUrlRe = /^https:\/\/peterkuo\.github\.io\/webApps\/?$/;
  const feedbackUrlRe = /^https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?/;
  const staticHtml = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, m => m.slice(0, m.indexOf('>') + 1))
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  const badRefs = [];
  for (const m of staticHtml.matchAll(/<([a-zA-Z][\w:-]*)\b([^>]*)>/g)) {
    const tag = m[1].toLowerCase();
    for (const am of m[2].matchAll(/\b(href|src)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+))/gi)) {
      const val = (am[2] ?? am[3] ?? am[4] ?? '').trim();
      if (!val || val.startsWith('#') || val.startsWith('data:') || val.startsWith('blob:')) continue;
      if (tag === 'a' && am[1].toLowerCase() === 'href' && (homeUrlRe.test(val) || feedbackUrlRe.test(val))) continue;
      badRefs.push(`${tag}[${am[1]}=${val}]`);
    }
  }
  assert.deepEqual(badRefs, [], 'Unexpected external/local href or src in offline.html');
  assert.doesNotMatch(staticHtml, /google-site-verification/i);
  assert.doesNotMatch(html, /goatcounter/i);
  assert.match(html, /id="moreApps" href="https:\/\/peterkuo\.github\.io\/webApps\/" target="_blank" rel="noopener noreferrer"/);
  assert.match(html, /id="feedback" href="https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?app=[^"&]+&amp;lang=en"/);
  const indexHtml = read('index.html');
  const fbVerMatch = /https:\/\/peterkuo\.github\.io\/webApps\/feedback\/\?[^"'<>]*?(?:\?|&amp;|&)v=(v\d{3,})/.exec(indexHtml);
  if (fbVerMatch) assert.equal(fbVerMatch[1], release, 'feedback ?v= must match version.js (R142)');
  assert.match(indexHtml, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="moreApps"[\s\S]*?<\/dialog>/);
  assert.doesNotMatch(indexHtml.replace(/<dialog\b[\s\S]*?<\/dialog>/, ''), /id="moreApps"|https:\/\/peterkuo\.github\.io\/webApps\//);
  assert.doesNotMatch(read('style.css'),/@import\b|url\(/i);
  assert.match(indexHtml, /href="\.\/offline.html" download=/);
});

test('keyboard shortcuts trigger the download link', () => {
  let keydown, calls = 0;
  runInNewContext(read('download.js'), {document:{
    addEventListener(type,fn) { if (type==='keydown') keydown=fn; },
    getElementById(id) { assert.equal(id,'offline');return {click(){calls++;}}; }
  }});
  for (const [ctrlKey,metaKey] of [[false,true],[true,false],[false,false]]) {
    keydown({ctrlKey,metaKey,key:'s',cancelable:true,preventDefault(){}});
  }
  assert.equal(calls,2);
});

test('cache and home screen assets are local', () => {
  const files = new Set();
  const self = {registration:{scope:'https://example.org/project/'},addEventListener(){}};
  runInNewContext(read('sw.js')+'\nfor (const f of files) seen.add(f);',
    { self, seen:files, importScripts(){}, RELEASE:'test' });
  for (const f of files) assert.ok(f.startsWith('./') && existsSync(f), f);
  for (const [,url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) assert.ok(files.has(url),url);
  const manifest=JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.scope,'./');
  assert.equal(manifest.start_url,'./');
  for (const icon of manifest.icons) assert.ok(files.has(icon.src), icon.src);
});

test('Help distinguishes browser and installed updates from fixed offline files', () => {
  const page = read('index.html');
  const file = read('offline.html');
  assert.match(page, /id="update".*data-text="checkUpdate"/);
  assert.match(page, /id="update"[\s\S]*?data-text="browserUpdates"[\s\S]*?id="offline"[\s\S]*?data-text="downloadHelp"/);
  assert.match(file, /data-text="fixedVersion"/);
  assert.doesNotMatch(file, /data-text="updates"|serviceWorker|location\.reload|id="offline"|id="update"|\bfetch\(/);
  for (const t of Object.values(messages)) {
    for (const key of ['checking','latest','updated','updateFailed','checkUpdate']) assert.ok(t[key]?.trim());
    assert.ok(t.updates.includes(t.checkUpdate) && t.downloadHelp.includes('HTML'));
    assert.ok(t.updates && t.browserUpdates && t.updates !== t.browserUpdates && t.fixedVersion.includes('HTML'));
  }
  assert.match(page, /<dialog\b(?:(?!<\/dialog>)[\s\S])*id="update"/);
});

test('a download keeps the blank HTML for the displayed release', async () => {
  const file = read('offline.html');
  for (const match of [true,false]) {
    const link = {href:'./offline.html'};
    const urls = [];
    runInNewContext(read('version.js')+'\n'+read('download.js'), {
      document:{getElementById:()=>link,addEventListener(){}},
      installedMode:true, window:{caches:{}}, navigator:{serviceWorker:{ready:Promise.resolve({scope:'https://example.org/app/'})}},
      caches:{match:async (url, options) => {
        assert.equal(options.cacheName, 'webapp:https://example.org/app/:manual');
        return new Response(match ? file : file.replace(read('version.js').trim(), "const RELEASE = 'other';"));
      }},
      URL:{createObjectURL(blob) { urls.push(blob); return 'blob:snapshot'; }}
    });
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(link.href, match ? 'blob:snapshot' : './offline.html');
    if (match) assert.equal(await urls[0].text(), file);
  }
});

test('opening and worker replacement keep the installed release until a manual request', async () => {
  const events = {}, calls = [], replies = [];
  let online = 2, installed = 2;
  const version = n => new Response("const RELEASE = 'v00" + n + "';");
  const cache = {
    match:async () => version(installed),
    addAll:async requests => {
      calls.push('install');
      assert.ok(requests.length > 5);
      if (online === 4) throw Error('incomplete download');
      installed = online;
    }
  };
  const self = {registration:{scope:'https://example.org/app/'},
    addEventListener(type, fn) { events[type] = fn; }, skipWaiting(){}, clients:{claim(){}}};
  runInNewContext(read('sw.js'), {self, Request:class {},
    caches:{open:async () => cache, keys:async () => ['webapp:https://example.org/other/:manual']},
    fetch:async url => { calls.push(url); return version(online); }});
  let ready;
  const event = {waitUntil(p) { ready = p; }, ports:[{postMessage:n => replies.push(n)}]};
  for (const stage of ['install','activate']) {
    events[stage](event);
    await ready;
  }
  assert.deepEqual(calls, []);
  for (online of [2,3,4]) {
    events.message({...event, data:'check-and-update'});
    await ready;
  }
  assert.deepEqual(calls,['./version.js','./version.js','install','./version.js','install']);
  assert.deepEqual(replies,[2,3,null]);
  assert.equal(installed,3);
});

test('only a click checks for updates and work in progress prevents a reload', async () => {
  for (const busy of [false,true]) {
    let checks = 0, reloads = 0;
    const hint = {dataset:{text:"browserUpdates"}};
    const elements = {update:{}, updateStatus:{dataset:{}}, language:{addEventListener(){}},
      trash:{disabled:!busy}, undo:{disabled:true}};
    const document = {documentElement:{lang:'en'}, visibilityState:'visible',
      getElementById:id => elements[id], querySelector:q => q==='[data-text="browserUpdates"]' ? hint : q==='dialog' ? {open:true} : null};
    const active = {postMessage(message,[port]) {
      assert.equal(message,'check-and-update');
      checks++;
      port.postMessage(10);
    }};
    const navigator = {standalone:true,serviceWorker:{controller:active,register:async () => ({}), ready:Promise.resolve({active})}};
    runInNewContext(read('site.js'), {document, navigator, messages, RELEASE:'v009', count:busy ? 1 : 0,
      matchLanguage:() => null, URLSearchParams, MessageChannel, setTimeout, clearTimeout,
      location:{protocol:'https:', search:'', reload:() => reloads++}});
    assert.equal(hint.dataset.text,'updates');
    assert.equal(hint.textContent,messages.en.updates);
    assert.equal(checks,0);
    await elements.update.onclick();
    assert.equal(checks,1);
    assert.equal(reloads,busy ? 0 : 1);
    assert.equal(elements.updateStatus.textContent,messages.en.updated);
  }
});

test('reserve extra space below the top inset', () => {
  assert.match(read('index.html'), /viewport-fit=cover/);
  const css = read('style.css');
  assert.match(css, /calc\(env\(safe-area-inset-top,\s*0px\) \+ var\(--top-gap\)\)/);
  assert.match(css, /--top-gap:\s*[1-9]\d*px/);
});

test('localized public directory names cover all 18 languages', () => {
  const names = JSON.parse(read('tools/directory-names.json'));
  assert.deepEqual(Object.keys(names).sort(),
    'en zh-TW zh-CN ja ko es pt fr de it ru tr ar hi bn id vi th'.split(' ').sort());
  validateDirectoryNames(names, 'mx-isr-neto');
});

test('browser launches advance independently from installed windows, including offline retries',async()=>{
  const scope='https://example.org/app/';
  const events={}, state={manual:1,browser:1};
  let online=2, checks=0, broken=false;
  const version = n => new Response("const RELEASE = 'v00" + n + "';");
  const mode = key => key.split(':').at(-1);
  const caches = {
    open: async key=>({
      match:async()=>version(state[mode(key)]),
      addAll:async()=>{if(broken)throw Error('offline');state[mode(key)]=online;}
    }),
    match:async(file,{cacheName})=>new Response('<head></head><script src="./app.js"></script>'+state[mode(cacheName)])
  };
  const self={registration:{scope},addEventListener(k,fn){events[k]=fn;}};
  runInNewContext(read('sw.js'),{self,caches,Request:class {}, Response,URL,setTimeout,clearTimeout,
    fetch:async()=>{checks++;return version(online);}});
  async function open(search){
    let result;
    events.fetch({request:{url:scope+search,mode:'navigate',method:'GET'},respondWith(p){result=p;}});
    return (await result).text();
  }
  assert.match(await open('?lang=ja'),/navigator.standalone/);
  assert.match(await open('?__launch=installed'),/__assets=installed.*1$/);
  assert.equal(checks,0);
  assert.match(await open('?__launch=browser'),/__assets=browser.*2$/);
  assert.equal(checks,1);
  online=3;broken=true;
  assert.match(await open('?__launch=browser'),/__assets=browser.*2$/);
  assert.equal(checks,2);
  broken=false;
  assert.match(await open('?__launch=installed'),/__assets=installed.*1$/);
  assert.equal(checks,2);
  assert.match(await open('?__launch=browser'),/__assets=browser.*3$/);
  assert.deepEqual(state,{manual:1,browser:3});
});

test('one public GoatCounter visit, isolated from private URLs and offline use', () => {
  const entry = 'https://peterkuo.github.io/mx-isr-neto/';
  const code = read('site.js').split('// Count public page visits only.')[1].split('// End page count.')[0];
  function simulate(url, online = true, frame = false) {
    const hits = [], handlers = new Set();
    const document = {
      visibilityState: 'hidden', title: 'private',
      addEventListener: (_, fn) => handlers.add(fn),
      removeEventListener: (_, fn) => handlers.delete(fn)
    };
    const self = {};
    runInNewContext(code.slice(code.indexOf('\n')), {
      location:new URL(url), navigator:{onLine:online}, window:{self,top:frame ? {} : self},
      document, fetch:(u,options) => { hits.push([new URL(u),options]); return Promise.reject(Error('blocked')); }
    });
    assert.equal(hits.length,0);
    document.visibilityState = 'visible';
    for (let i=0; i<2; i++) for (const fn of handlers) fn();
    return hits;
  }
  for (const suffix of ['?lang=ja&room=private#private','index.html']) {
    const hits = simulate(entry+suffix);
    assert.equal(hits.length,1);
    const [[u,options]] = hits;
    assert.equal(u.origin+u.pathname,'https://taione.goatcounter.com/count');
    assert.deepEqual([...u.searchParams.keys()],['p','t','rnd']);
    assert.equal(u.searchParams.get('p'),'/mx-isr-neto/');
    assert.equal(u.searchParams.get('t'),'mx-isr-neto');
    assert.equal(options.credentials,'omit');
    assert.equal(options.referrerPolicy,'origin');
  }
  for (const addr of ['file:///mx-isr-neto/index.html','http://localhost/mx-isr-neto/',
    'https://example.org/mx-isr-neto/',entry+'other.html',entry+'offline.html',entry+'nested/']) {
    assert.equal(simulate(addr).length,0);
  }
  assert.equal(simulate(entry,false).length,0);
  assert.equal(simulate(entry,true,true).length,0);
});

test('history stays on demand, separate from offline files and automatic upgrades', () => {
  const page = read('index.html'), worker = read('sw.js');
  assert.match(page, /<dialog\b[^>]*aria-labelledby="guide"[\s\S]*?id="versions"[\s\S]*?<\/dialog>/);
  assert.match(page,/src="\.\/versions\.js"/);
  assert.ok(worker.includes("'./versions.js'"));
  assert.doesNotMatch(worker,/\.\/history\//);
  assert.doesNotMatch(read('offline.html'),/id="versions"|\.\/history\/|src="\.\/versions\.js"/);
  for (const t of Object.values(messages)) {
    for (const key of ['pastTitle','pastCurrent','pastHint','openPast','savePast','pastAll',
        'pastLoading','pastEmpty','pastUnavailable']) assert.ok(t[key]?.trim(),key);
  }
});

test('archive index is complete, newest first, with isolated, fixed, licensed copies', () => {
  const rows = JSON.parse(read('history/index.json'));
  const blocked = JSON.parse(read('tools/blocked-versions.json'));
  assert.ok(Array.isArray(rows) && Array.isArray(blocked));
  const files = ['index.json'];
  let previous = Infinity;
  for (const version of blocked) assert.match(version,/^v\d{3,}$/);
  for (const {version,date,commit} of rows) {
    assert.match(version,/^v\d{3,}$/);
    assert.ok(!blocked.includes(version),version+' is blocked');
    assert.match(date,/^\d{4}-\d{2}-\d{2}$/);
    assert.match(commit,/^[0-9a-f]{40}$/);
    const number = Number(version.slice(1));
    assert.ok(number>0 && number<previous);
    previous = number;
    const file = version+'.html';
    files.push(file);
    const html = read('history/'+file);
    assert.ok(html.includes("const RELEASE = '"+version+"';"));
    assert.match(html,/Content-Security-Policy.*default-src 'none'/);
    assert.match(html,/MIT License/);
    assert.doesNotMatch(html,/serviceWorker|goatcounter|sessionStorage|\bfetch\s*\(/i);
    for (const call of html.matchAll(/(?:localStorage\.\w+|indexedDB\.open)\((.*)/g)) {
      assert.ok(call[1].startsWith("'archive:mx-isr-neto:"+version+":' + "),file);
    }
  }
  assert.deepEqual(readdirSync('history').sort(),files.sort());
});

test('archive builder refuses networked, unlicensed or unsupported storage copies', () => {
  const html = read('offline.html'), license = read('LICENSE');
  const version = html.match(/const RELEASE = '(v\d+)';/)[1];
  assert.match(fixedHTML(html,version,license),/Content-Security-Policy/);
  assert.throws(()=>fixedHTML(html.replace('</body>','<script>fetch(url)</script></body>'),version,license));
  assert.throws(()=>fixedHTML(html,version,''));
  assert.throws(()=>fixedHTML(html.replace('</body>','<script>localStorage.clear()</script></body>'),version,license));
});

test('preview server allows every local asset referenced by index.html and sw.js', () => {
  const files = new Set();
  const self = {registration:{scope:'https://example.org/project/'},addEventListener(){}};
  runInNewContext(read('sw.js')+'\nfor (const f of files) seen.add(f);',
    { self, seen:files, importScripts(){}, RELEASE:'test' });
  for (const [,url] of read('index.html').matchAll(/(?:href|src)="(\.\/[^"]+)"/g)) files.add(url);
  for (const f of files) {
    if (f === './') continue;
    const rel = f.replace(/^\.\//, '');
    assert.ok(isAllowedPreviewFile(rel), 'preview.mjs must allow ' + rel);
  }
});

test('qr.js helper must be called directly instead of QrEncode.encodeQR', () => {
  if (!existsSync('qr.js')) return;
  const targets = ['index.html', ...readdirSync('.').filter(f => f.endsWith('.js') && f !== 'qr.js')];
  for (const file of targets) {
    assert.doesNotMatch(read(file), /\bQrEncode\.encodeQR\b/, file + ' must call QrEncode(url, ...) directly');
  }
});

test('interactive controls with ids in index.html are wired in scripts', () => {
  const html = read('index.html');
  const scripts = readdirSync('.').filter(f => f.endsWith('.js') && f !== 'sw.js').map(read).join('\n');
  const dialogFormCloseIds = new Set(
    [...html.matchAll(/<form[^>]*method="dialog"[^>]*>[\s\S]*?<\/form>/gi)]
      .flatMap(m => [...m[0].matchAll(/<button\b[^>]*\bid="([^"]+)"/gi)].map(b => b[1]))
  );
  for (const [, tag, id] of html.matchAll(/<(button|select|input)\b[^>]*\bid="([^"]+)"/gi)) {
    if (dialogFormCloseIds.has(id)) continue;
    const escaped = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const wired = new RegExp(`(['"\`#])${escaped}\\b`).test(scripts);
    assert.ok(wired, `Orphan <${tag} id="${id}"> in index.html is never referenced by any script`);
  }
});

test('net target at and beyond the gross limit across payroll configurations', () => {
  for (const period of Object.keys(calc.PERIODS)) for (const taxYear of ['2025','2026']) {
    for (const zone of ['general','zlfn']) {
      const cfg = {period,taxYear,zone,direction:'netToGross'};
      const max = calc.calculateGrossToNet(1e10,cfg).netCents;
      for (const amountCents of [max-1,max,0]) {
        const result = calc.evaluatePayroll({...cfg,amountCents});
        assert.equal(calc.calculateGrossToNet(result.grossCents,cfg).netCents,amountCents);
      }
      for (const amountCents of [max+1,1e10]) {
        const result = calc.evaluatePayroll({...cfg,amountCents});
        assert.equal(result.error,'cap');
        assert.equal(result.maxNetCents,max);
        assert.equal(result.grossCents,undefined);
        assert.throws(()=>calc.buildPayrollCsv(result),RangeError);
      }
    }
  }
});

test('calculator-kit single-engine lockfile, independent oracles, and 1,200+ differential parity', () => {
  const CK = createRequire(import.meta.url)('../calc-kit.js');
  const DESC = createRequire(import.meta.url)('../calc-descriptor.js');
  const legacy = createRequire(import.meta.url)('./legacy-calc-baseline.cjs');
  const oracleDoc = JSON.parse(read('tools/oracles/index.json'));
  const lockDoc = JSON.parse(read('tools/calculator-kit/calculator-kit.lock.json'));
  const diskDesc = JSON.parse(read('tools/calculator-kit/descriptor.json'));

  assert.equal(DESC.id, 'mx-isr-neto');
  assert.deepEqual(DESC, diskDesc);
  assert.equal(lockDoc.engineVersion, CK.ENGINE_VERSION);
  assert.equal(calc.ENGINE_VERSION, CK.ENGINE_VERSION);

  const engine = CK.createCalculatorEngine(DESC);
  for (const oc of oracleDoc.cases) {
    const res = engine.evaluate(oc.input, oc.evaluationDate ? { evaluationDate: oc.evaluationDate } : {});
    assert.equal(res.actionsAllowed, true, `Oracle ${oc.id} failed: ${res.reason}`);
    for (const [k, exp] of Object.entries(oc.expected)) {
      const got = typeof res.snapshot.outputs[k] === 'bigint' ? res.snapshot.outputs[k].toString() : res.snapshot.outputs[k];
      assert.equal(got, exp, `Oracle ${oc.id}.${k}`);
    }
  }

  // Deterministic PRNG differential sweep (1,200+ cases across all 120 configs + cliffs)
  let seed = 20270101;
  const nextInt = (lo, hi) => {
    seed = (seed + 0x6D2B79F5) >>> 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return lo + (((t ^ (t >>> 14)) >>> 0) % (hi - lo + 1));
  };
  const years = ['2025', '2026'];
  const periods = ['monthly', 'quincenal', 'semanal'];
  const zones = ['general', 'zlfn'];
  const bpsList = [10493, 10507, 10521, 10548, 10000];
  const pick = arr => arr[nextInt(0, arr.length - 1)];

  // 720 forward differential cases (all 120 configs x 6 key points)
  for (const taxYear of years) for (const period of periods) for (const zone of zones) {
    for (const integrationBps of bpsList) for (const exemptArt36 of [true, false]) {
      const base = { taxYear, period, zone, integrationBps, exemptArt36 };
      for (const a of [0, 1, 957736, 1149266, 1500000, 10000000000]) {
        const l = legacy.calculateGrossToNet(a, base);
        const n = calc.calculateGrossToNet(a, base);
        assert.equal(n.grossCents, l.grossCents);
        assert.equal(n.isrTier.tier, l.isrTier.tier);
        assert.equal(n.isrGrossCents, l.isrGrossCents);
        assert.equal(n.subsidioAppliedCents, l.subsidioAppliedCents);
        assert.equal(n.isrNetCents, l.isrNetCents);
        assert.equal(n.sbcDailyCents, l.sbcDailyCents);
        assert.equal(n.isMinWageExempt, l.isMinWageExempt);
        assert.deepEqual(n.imss, l.imss);
        assert.equal(n.netCents, l.netCents);
        assert.equal(n.netCents + n.isrNetCents + n.imss.totalCents, n.grossCents);
      }
    }
  }

  // 500 reverse differential & cliff-zone true-minimum-gross verification cases
  let cliffFixedCount = 0;
  for (let i = 0; i < 500; i++) {
    const base = {
      taxYear: pick(years),
      period: pick(periods),
      zone: pick(zones),
      integrationBps: pick(bpsList),
      exemptArt36: i % 2 === 0
    };
    const maxNet = calc.calculateGrossToNet(calc.MAX_SALARY_CENTS, base).netCents;
    const target = i % 5 === 0
      ? nextInt(800000, 1150000)
      : (i % 5 === 1 ? maxNet : (i % 5 === 2 ? maxNet + 1 : nextInt(0, Math.min(maxNet, 50000000))));
    const l = legacy.calculateNetToGross(target, base);
    const n = calc.calculateNetToGross(target, base);
    if (target > maxNet) {
      assert.equal(n.error, 'cap');
      assert.equal(n.maxNetCents, maxNet);
      continue;
    }
    assert.equal(n.error, undefined, `Unexpected error at ${JSON.stringify({ base, target, n })}`);
    const rt = calc.calculateGrossToNet(n.grossCents, base);
    assert.ok(Math.abs(rt.netCents - target) <= 1);
    assert.equal(n.netCents + n.isrNetCents + n.imss.totalCents, n.grossCents);
    if (!l.error && n.grossCents < l.grossCents) cliffFixedCount++;
    else if (!l.error) assert.equal(n.grossCents, l.grossCents);
  }
  assert.ok(cliffFixedCount >= 1, 'Expected cliff-zone minimum gross fix to trigger');

  // Verify explicit cliff-zone minimum gross corrections
  const cliffSmg = calc.calculateNetToGross(940000, { taxYear: '2026', period: 'monthly', zone: 'general', integrationBps: 10493, exemptArt36: true });
  assert.equal(cliffSmg.grossCents, 954372);
  assert.equal(cliffSmg.isMinWageExempt, true);
  assert.equal(cliffSmg.imss.totalCents, 0);
  const cliffSub = calc.calculateNetToGross(1080000, { taxYear: '2026', period: 'monthly', zone: 'general', integrationBps: 10493, exemptArt36: true });
  assert.equal(cliffSub.grossCents, 1144041);
  assert.equal(cliffSub.subsidioAppliedCents, 53565);

  // Metamorphic checks: above 1 SMG, zone and exemptArt36 toggles do not change net
  const mBase = calc.calculateGrossToNet(2000000, { taxYear: '2026', period: 'monthly', zone: 'general', exemptArt36: true });
  const mZlfn = calc.calculateGrossToNet(2000000, { taxYear: '2026', period: 'monthly', zone: 'zlfn', exemptArt36: true });
  const mNoEx = calc.calculateGrossToNet(2000000, { taxYear: '2026', period: 'monthly', zone: 'general', exemptArt36: false });
  assert.equal(mBase.netCents, mZlfn.netCents);
  assert.equal(mBase.netCents, mNoEx.netCents);
});

test('strict amount input parsing, self-contained mutations, and state.v1 rollback drill', () => {
  const CK = createRequire(import.meta.url)('../calc-kit.js');
  const DESC = createRequire(import.meta.url)('../calc-descriptor.js');

  assert.deepEqual(calc.parseAmountInput('15,000.50'), { ok: true, cents: 1500050, reason: null });
  assert.deepEqual(calc.parseAmountInput('15000.5'), { ok: true, cents: 1500050, reason: null });
  assert.deepEqual(calc.parseAmountInput('0'), { ok: true, cents: 0, reason: null });
  assert.deepEqual(calc.parseAmountInput('100,000,000.00'), { ok: true, cents: 10000000000, reason: null });
  for (const bad of ['', '-1', '15,00', '15000.555', '100,000,000.01', '12e3', '15.0.0', 'abc']) {
    assert.equal(calc.parseAmountInput(bad).ok, false, `Expected reject for ${JSON.stringify(bad)}`);
  }

  // Self-contained mutation checks: expired ruleSet date & cyclic DAG must be rejected
  const engine = CK.createCalculatorEngine(DESC);
  const out2027 = engine.evaluate({
    direction: 'grossToNet', taxYear: '2026', period: 'monthly', zone: 'general',
    amountCents: '1500000', integrationBps: '10493', exemptArt36: true
  }, { evaluationDate: '2027-01-01' });
  assert.equal(out2027.actionsAllowed, false);
  assert.equal(out2027.status, 'notApplicable');

  const cycDesc = structuredClone(DESC);
  cycDesc.nodes.push(
    { id: 'cycA', op: 'math.add', args: ['$n.cycB', { int: '1' }] },
    { id: 'cycB', op: 'math.add', args: ['$n.cycA', { int: '1' }] }
  );
  assert.equal(CK.validateDescriptor(cycDesc).valid, false);

  // Bidirectional state.v1 upgrade -> edit -> rollback -> re-upgrade drill
  const legacySaved = {
    schemaVersion: 1, direction: 'netToGross', period: 'quincenal', taxYear: '2025',
    zone: 'zlfn', amountCents: 1200000, integrationBps: 10521, exemptArt36: false
  };
  const store = new Map([['mx-isr-neto.state.v1', JSON.stringify(legacySaved)]]);
  const load = raw => {
    try { return calc.normalizeConfig(JSON.parse(raw)); } catch { return calc.normalizeConfig({}); }
  };
  const upgraded = load(store.get('mx-isr-neto.state.v1'));
  assert.deepEqual({ ...upgraded, schemaVersion: 1 }, legacySaved);
  const edited = calc.normalizeConfig({ ...upgraded, taxYear: '2026', amountCents: 2500000 });
  store.set('mx-isr-neto.state.v1', JSON.stringify({ ...edited, schemaVersion: 1 }));
  // Rollback to legacy normalizer reads edited v003 state cleanly with zero loss
  const legacyCore = createRequire(import.meta.url)('./legacy-calc-baseline.cjs');
  const rolledBack = legacyCore.normalizeConfig(JSON.parse(store.get('mx-isr-neto.state.v1')));
  assert.deepEqual(rolledBack, edited);
  // Corrupt payload recovers safely to default sample
  assert.equal(load('{corrupt').amountCents, 1500000);
});
