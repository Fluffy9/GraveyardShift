// Title card PNGs (960x540) in the game's own font, one per challenge: node tools/ot_title_cards.mjs -> build/cards/<id>.png
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
import { serve, launch } from './sim/serve_and_open.mjs';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), OUT = path.join(ROOT, 'build', 'cards');
const TAG = { chain_reaction: 'Banish ghosts back to back', outrun_the_dead: 'Ghosts match your speed', ghost_hunt: 'Hunt the ghosts that shoot back', high_stakes: 'Bank souls at the shrine', special_delivery: 'Bank souls at the lit shrine', night_watch: 'Hold four pillars', running_on_empty: 'Make every dash count', one_foot_in_the_grave: 'One heart. No healing.', overcharged: 'Fast, far dashes', tools_of_the_trade: 'Keep four pillars standing' };
const { srv, url } = await serve(), browser = await launch(); fs.mkdirSync(OUT, { recursive: true });
const page = await browser.newPage({ viewport: { width: 960, height: 540 } });
await page.goto(url); await page.waitForFunction(() => window.__GS, null, { timeout: 90000 });
const names = await page.evaluate(() => Object.fromEntries(Object.entries(window.__GS.overtime ? {} : {})));
const ui = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'ui.json'), 'utf8'));
const ch = ui.ot?.challenges || ui.challenges;
for (const [id, tag] of Object.entries(TAG)) {
  await page.evaluate(([name, tag]) => {
    document.getElementById('card')?.remove();
    const d = document.createElement('div'); d.id = 'card';
    d.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:28px;background:radial-gradient(ellipse at center,#2a1f3d 0%,#120e1a 75%);color:#f7dbb0;font-family:GSPixel,monospace;text-transform:uppercase;-webkit-font-smoothing:none;text-align:center';
    d.innerHTML = `<div style="font-size:18px;color:#b9a1e8;letter-spacing:4px">Graveyard Shift: Overtime</div><div style="font-size:56px;line-height:64px;color:#ffb85b;text-shadow:4px 4px 0 #0e0816;max-width:860px">${name}</div><div style="width:260px;height:4px;background:#f07f95"></div><div style="font-size:22px;color:#f7dbb0">${tag}</div>`;
    document.body.appendChild(d);
  }, [ch[id].name, tag]);
  await page.waitForTimeout(150);
  await page.screenshot({ path: path.join(OUT, `${id}.png`) });
}
await browser.close(); srv.close();
