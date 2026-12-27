import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';

const {chromium} = createRequire(import.meta.url)('playwright');
const source = new URL('../../Onur160903.github.io/hipkendahl.json', import.meta.url);
const {way, traces} = JSON.parse(await readFile(source, 'utf8'));
const {s, frames} = traces[0];
const {x, y, code} = frames[0].hits[1]; // front right
assert.equal(String(way), '35111852');
assert.equal(code, 'MISS');
assert.equal(s.toFixed(2), '456.96');

// Same north-up crop as Onur160903.github.io/examples/karte.py, in metres.
const left = (x - 4500) / 14000;
const top = (17200 - y) / 10800;
assert(left > 0 && left < 1 && top > 0 && top < 1);

const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ['--allow-file-access-from-files']
});
try {
  const page = await browser.newPage();
  await page.route(/^https?:/, route => route.abort());
  await page.goto(new URL('cover.html', import.meta.url).href);
  for (const [lang, label] of [['en', 'Systems integration'], ['de', 'IT-Systemintegration']]) {
    const station = s.toLocaleString(lang, {minimumFractionDigits: 2, maximumFractionDigits: 2});
    for (const compact of [false, true]) {
      const role = lang === 'de' && compact ? 'IT-System-\nintegration' : label;
      await page.setViewportSize(compact ? {width: 960, height: 520} : {width: 1680, height: 560});
      const result = await page.evaluate(async ({lang, role, station, left, top, trace}) => {
        const {inspectWheels} = await import('../../Onur160903.github.io/radbild.mjs');
        const lens = document.querySelector('.lens');
        const frame = trace.frames[0];
        const {points} = inspectWheels(lens, trace.track, [frame, frame], 0, -1);
        if (points.length !== 4 || !points.every(([x,y]) => x > 0 && x < lens.clientWidth && y > 0 && y < lens.clientHeight)) throw Error('Wheel outside inset');
        document.documentElement.lang = lang;
        document.querySelector('.role').textContent = role;
        document.querySelector('.pin em').textContent = station + ' m';
        const map = document.querySelector('.map');
        map.style.transform = 'translate(' + (-100 * left) + '%, ' + (-100 * top) + '%)';
        await document.fonts.ready;
        await Promise.all([...document.images].map(img => img.decode()));
        const descriptor = document.querySelector('.role');
        if (descriptor.scrollWidth > descriptor.clientWidth) throw new Error('Role overflows layout');
        const bounds = map.getBoundingClientRect();
        const pin = document.querySelector('.pin').getBoundingClientRect();
        return {
          fonts: Array.from(document.fonts, font => font.status),
          size: [map.naturalWidth, map.naturalHeight],
          error: Math.hypot(bounds.left + bounds.width * left - pin.x, bounds.top + bounds.height * top - pin.y)
        };
      }, {lang, role, station, left, top, trace: traces[0]});
      assert.deepEqual(result.fonts, ['loaded', 'loaded']);
      assert.deepEqual(result.size, [2100, 1620]);
      assert(result.error < 0.1);
      const name = 'onur-' + lang + (compact ? '-mobile' : '') + '.jpg';
      const path = fileURLToPath(new URL('../assets/' + name, import.meta.url));
      await page.locator('main').screenshot({path, quality: 94});
      console.log(name, station, result);
    }
  }
} finally {
  await browser.close();
}
