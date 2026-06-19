import { chromium } from 'playwright';

const browser = await chromium.launch({ args: ['--no-sandbox'] });
const sizes = [
  { name: 'desktop', w: 1280, h: 800 },
  { name: 'tablet',  w: 768,  h: 1024 },
  { name: 'mobile',  w: 375,  h: 812 },
];

for (const s of sizes) {
  const ctx = await browser.newContext({ viewport: { width: s.w, height: s.h } });
  const page = await ctx.newPage();
  await page.goto('http://localhost:5175', { waitUntil: 'networkidle' });
  await page.screenshot({ path: `C:/Users/hp/AppData/Local/Temp/shot-${s.name}.png`, fullPage: true });
  await ctx.close();
  console.log(`${s.name} done`);
}

await browser.close();
