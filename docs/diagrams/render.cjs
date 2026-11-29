// Render each diagram HTML to light and dark WebP-ready PNGs at 1.5x.
// usage: node render.cjs <name> [<name>...]  (reads <name>.html next to this file)
const { chromium } = require('/mnt/samsung/PROJECTS/grabber/node_modules/playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome' });
  for (const name of process.argv.slice(2)) {
    for (const theme of ['light', 'dark']) {
      const p = await b.newPage({ viewport: { width: 1600, height: 1200 }, deviceScaleFactor: 1.5 });
      await p.goto('file://' + path.join(__dirname, name + '.html'));
      if (theme === 'dark') await p.evaluate(() => document.documentElement.classList.add('dark'));
      await p.waitForSelector('body[data-ready="1"]', { timeout: 20000 });
      await p.evaluate(() => typeof draw === 'function' && draw());
      const sheet = await p.$('.sheet');
      await sheet.screenshot({ path: path.join(process.env.OUT || path.join(__dirname, 'out'), `${name}-${theme}.png`) });
      await p.close();
      console.log('ok', name, theme);
    }
  }
  await b.close();
})();
