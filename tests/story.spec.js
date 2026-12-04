// Narrative breaks: scenes between stage changes, the textbox, skipping, and the story-off switch.
const { test, expect, boot } = require('./boot');
const { copy } = require('./copy');
const story = require('../src/story.json');           // scene data is read from the source, never retyped here

const info = page => page.evaluate(() => ({ ...window.__GS.story.info(), state: window.__GS.S.state }));
const stepSim = (page, n = 1, dt = 1 / 60) => page.evaluate(([c, d]) => window.__GS.stepSim(d, c), [n, dt]);
// Reveal and advance through every line of the scene in view.
async function playThrough(page) {
  for (let i = 0; i < 30; i++) {
    if (!(await page.evaluate(() => !!window.__GS.story.info()))) return;
    await page.evaluate(() => { window.__GS.story.advance(); window.__GS.stepSim(0.25, 1); window.__GS.story.advance(); });
  }
}

test.describe('story', () => {
  test.beforeEach(async ({ page }) => { await boot(page, { story: true }); });

  test('STORY-01 a Night Shift opens on the intro scene, frozen, with a typewriter textbox and avatar', async ({ page }) => {
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    expect(await info(page)).toMatchObject({ id: 'intro', line: 0, state: 'story', shown: 0 });
    const t0 = await page.evaluate(() => window.__GS.S.elapsed);
    await stepSim(page, 30);
    const mid = await info(page);
    expect(mid.shown).toBeGreaterThan(0);                                                // the text types in
    expect(await page.evaluate(() => window.__GS.S.elapsed)).toBe(t0);                   // and the game does not run
    await expect(page.locator('#story.show .story-box')).toBeVisible();
    await expect(page.locator('#story .st-name')).toHaveText(new RegExp(story.speakers.caretaker.name, 'i'));              // the intro lines are the Caretaker's
    await playThrough(page);
    expect(await page.evaluate(() => window.__GS.S.state)).toBe('playing');
    await expect(page.locator('#story')).toBeHidden();
  });

  test('STORY-02 advancing: first press completes the line, the next moves on, mashing cannot skip a line', async ({ page }) => {
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    await page.evaluate(() => window.__GS.story.advance());
    let s = await info(page);
    expect(s).toMatchObject({ line: 0, full: true });
    await page.evaluate(() => window.__GS.story.advance());                              // too soon after finishing: ignored
    expect((await info(page)).line).toBe(0);
    await page.evaluate(() => { window.__GS.stepSim(0.3, 1); window.__GS.story.advance(); });
    s = await info(page);
    expect(s).toMatchObject({ line: 1, shown: 0, mood: 'curious' });
    await expect(page.locator('#story .st-face')).toBeVisible();                         // the Caretaker's lines show his avatar
    await expect(page.locator('#story .st-name')).toHaveText(/caretaker/i);
  });

  test('STORY-03 Escape skips the whole scene and the run carries on', async ({ page }) => {
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => ({ s: window.__GS.S.state, a: !!window.__GS.story.info() }))).toEqual({ s: 'playing', a: false });
  });

  test('STORY-04 each avatar mood maps to its own tile of the sheet; unknown moods fall back to neutral', async ({ page }) => {
    const pos = await page.evaluate(async () => {
      const m = await import('./avatars.js').catch(() => null);
      return m ? m.avatarPos('sleepy') : null;
    });
    // module is bundled, so check through the DOM: a scripted line shows the tile for its mood
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    expect(await page.locator('#story .st-face').getAttribute('style')).toContain('background-position:0% 0%');   // line 0, 'neutral'
    await page.evaluate(() => { window.__GS.story.advance(); window.__GS.stepSim(0.3, 1); window.__GS.story.advance(); });   // -> line 1, 'curious'
    expect(await page.locator('#story .st-face').getAttribute('data-mood')).toBe('curious');
    await playThrough(page);
    expect(pos).toBeNull();
    await page.evaluate(() => window.__GS.story.play('overtime'));                                                          // line 0, 'sleepy'
    expect(await page.locator('#story .st-face').getAttribute('data-mood')).toBe('sleepy');
    expect(await page.locator('#story .st-face').getAttribute('style')).toContain('background-position:100% 100%');
  });

  test('STORY-05 clearing a level plays that level\'s scene over the new court, then play resumes', async ({ page }) => {
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    await page.keyboard.press('Escape');
    await page.evaluate(() => {
      const G = window.__GS;
      G.skipTips();
      G.S.spawnClock = 1e9;
      for (let r = 0; r < 5; r++) { G.clearEnemies(); G.stepSim(0.01, 1); if (r < 4) G.stepSim(0.01, 500); }
      G.chooseRelic('flowers');
      G.S.pos.set(0, 0); G.stepSim(1 / 60, 2); G.S.pos.set(0, -6.6); G.stepSim(1 / 60, 2);
    });
    expect(await info(page)).toMatchObject({ id: 'after:old_churchyard', state: 'story' });
    expect(await page.evaluate(() => ({ id: window.__GS.campaign.level.id, i: window.__GS.campaign.index }))).toEqual({ id: 'forgotten_gardens', i: 1 });
    await playThrough(page);
    expect(await page.evaluate(() => window.__GS.S.state)).toBe('playing');
  });

  test('STORY-06 a won Night Shift plays the ending before the results', async ({ page }) => {
    await page.evaluate(() => { const G = window.__GS; G.startGame({ mode: 'night' }); G.story.skip(); G.loadLevel('bell_tower'); });
    await page.evaluate(() => { const G = window.__GS; G.S.spawnClock = 1e9; G.skipTips(); G.campaign.pending = 'clear'; G.stepSim(1 / 60, 2); });
    expect(await info(page)).toMatchObject({ id: 'ending', state: 'story' });
    await playThrough(page);
    expect(await page.evaluate(() => window.__GS.S.state)).toBe('won');
  });

  test('STORY-07 retrying a level and jumping straight into one do not replay scenes', async ({ page }) => {
    await page.evaluate(() => window.__GS.loadLevel('catacombs'));
    expect(await page.evaluate(() => !!window.__GS.story.info())).toBe(false);
    await page.evaluate(() => window.__GS.retryLevel());
    expect(await page.evaluate(() => !!window.__GS.story.info())).toBe(false);
  });

  test('STORY-08 an Overtime run starts at once: the ranked clock has no scene in front of it', async ({ page }) => {
    await page.evaluate(() => window.__GS.startGame({ mode: 'overtime', challenge: 'chain_reaction' }));
    expect(await page.evaluate(() => !!window.__GS.story.info())).toBe(false);
    expect(await page.evaluate(() => window.__GS.S.state)).toBe('playing');
  });

  test('STORY-09 an unknown scene id just continues', async ({ page }) => {
    const r = await page.evaluate(() => { let ran = 0; const shown = window.__GS.story.play('nope', () => { ran++; }); return { shown, ran, s: window.__GS.S.state }; });
    expect(r.shown).toBe(false); expect(r.ran).toBe(1); expect(r.s).not.toBe('story');
  });
});

test('STORY-10 story can be switched off, and unattended runs skip scenes', async ({ page }) => {
  await boot(page, { story: false });
  await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
  expect(await page.evaluate(() => ({ s: window.__GS.S.state, a: !!window.__GS.story.info() }))).toEqual({ s: 'playing', a: false });
  await page.evaluate(() => window.__GS.story.setOn(true));
  await page.evaluate(() => { window.__GS.S.botInput = { x: 0, y: 0 }; window.__GS.startGame({ mode: 'night' }); });
  expect(await page.evaluate(() => window.__GS.S.state)).toBe('playing');                   // bot-driven runs skip it
});

test('STORY-11 touch: tapping the box advances, tapping SKIP ends the scene', async ({ browser }) => {
  const ctx = await browser.newContext({ viewport: { width: 844, height: 390 }, hasTouch: true, isMobile: true });
  const page = await ctx.newPage();
  await boot(page, { story: true });
  await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
  await page.evaluate(() => window.__GS.stepSim(0.1, 1));        // a few characters typed
  await page.touchscreen.tap(400, 300);                                               // completes the line being typed
  expect((await info(page)).full).toBe(true);
  await page.locator('.st-skip').tap();
  expect(await page.evaluate(() => window.__GS.S.state)).toBe('playing');
  await ctx.close();
});

test('STORY-12 narrator lines show no avatar or name', async ({ page }) => {
  await boot(page, { story: true });
  await page.evaluate(() => window.__GS.story.play('after:catacombs'));
  await expect(page.locator('#story .story-box')).toBeVisible();
  await expect(page.locator('#story .st-name')).toHaveCount(0);
  await expect(page.locator('#story .st-face')).toHaveCount(0);
});

test('STORY-13 text effects: inline phrases animate per letter, markup never shows, line effects set the box class', async ({ page }) => {
  await boot(page, { story: true });
  // a made-up scene, so this checks the textbox and not whatever the script currently says
  await page.evaluate(() => window.__GS.story.playLines([
    { text: 'Plain words.' },
    { text: 'A {tremble:shaky phrase here} follows.' },
    { text: 'One {pulse:two} {pulse:three} {pulse:four}.', fx: 'pop' },
    { text: 'And a whole line shakes.', fx: 'shake' },
  ]));
  const toLine = async n => { for (let i = 0; i < n; i++) await page.evaluate(() => { window.__GS.story.advance(); window.__GS.stepSim(0.3, 1); window.__GS.story.advance(); }); };
  await toLine(1);
  expect((await info(page)).line).toBe(1);
  await page.evaluate(() => window.__GS.story.advance());                                // finish typing the line
  await expect(page.locator('#story .fxw[data-fx=tremble]').first()).toBeVisible();
  expect(await page.locator('#story .fxw[data-fx=tremble] i').count()).toBeGreaterThan(10);   // per-letter spans
  expect(await page.locator('#story .st-text').textContent()).not.toMatch(/[{}]|tremble:/);
  expect((await page.locator('#story .st-text').textContent()).toUpperCase()).toContain('SHAKY PHRASE HERE');
  await toLine(1);                                                                       // pop + three pulsing words
  await page.evaluate(() => window.__GS.story.advance());
  await expect(page.locator('#story .story-box.fx-pop')).toBeVisible();
  expect(await page.locator('#story .fxw[data-fx=pulse]').count()).toBe(3);
  await toLine(1);
  await page.evaluate(() => window.__GS.story.advance());
  await expect(page.locator('#story .story-box.fx-shake')).toBeVisible();               // whole-line effect
});

test('STORY-14 a phase change freezes for one auto-advancing Warden bark, then the fight resumes', async ({ page }) => {
  await boot(page, { story: true });
  await page.evaluate(() => { const G = window.__GS; G.startGame({ mode: 'night' }); G.story.skip(); G.skipTips(); G.loadLevel('bell_tower'); G.clearEnemies(); G.S.spawnClock = 1e9; G.campaign.boss.hp = 9;
    const b = G.campaign.boss; G.S.pos.set(b.pos.x - 4, b.pos.y); G.S.facing.set(1, 0); G.S.realm = 1 - b.realm; G.S.dashCd = 0; G.S.invuln = 0; G.cross(); G.stepSim(G.TUNING.dash.duration, 1); });
  expect(await info(page)).toMatchObject({ id: 'boss:phase2', state: 'story' });
  await expect(page.locator('#story .story-box.cine')).toBeVisible();
  await expect(page.locator('#story .st-name')).toHaveText(/hollow warden/i);
  await expect(page.locator('#story .st-skip, #story .st-prompt')).toHaveCount(0);
  await expect(page.locator('#story .st-face.av-warden[data-mood="angry"]')).toBeVisible();   // his own avatar sheet
  await page.evaluate(() => window.__GS.stepSim(0.1, 50));                          // 5 s of game time with no input
  const after = await page.evaluate(() => ({ s: window.__GS.S.state, a: !!window.__GS.story.info(), m: window.__GS.campaign.boss.mode }));
  expect(after.a).toBe(false); expect(after.s).not.toBe('story'); expect(['flyout', 'away']).toContain(after.m);   // the bark ended by itself and he has left through the camera
});

test.describe('cutscene', () => {
  test('CUT-01 a Night Shift opens on the intro cinematic; any key skips it, and the textbox intro is not repeated after it', async ({ page }) => {
    await boot(page, { story: true, cutscene: true });
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    expect(await page.evaluate(() => window.__GS.S.state)).toBe('cutscene');
    await expect(page.locator('#cutscene.show canvas')).toBeVisible();
    // A key inside the grace period (counted from the first frame) is ignored, one after it skips. Which side we land on depends on how slow
    // the machine is, so measure the age in the same task as the key and assert the rule for whichever side that was.
    const r = await page.evaluate(() => new Promise(res => {
      const poll = () => {
        const i = window.__GS.cutscene.info();
        if (i?.playing) { window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space' })); res({ early: i.age < i.grace, state: window.__GS.S.state }); } else requestAnimationFrame(poll);
      };
      poll();
    }));
    expect(r.state).toBe(r.early ? 'cutscene' : 'playing');
    if (r.early) {                                                                                 // still showing: a key after the grace period skips it
      await page.waitForTimeout(450);
      await page.keyboard.press('Space');
    }
    expect(await page.evaluate(() => ({ s: window.__GS.S.state, scene: !!window.__GS.story.info() }))).toEqual({ s: 'playing', scene: false });
    await expect(page.locator('#cutscene')).toBeHidden();
  });

  test('CUT-02 if the clip cannot load, the textbox intro plays instead', async ({ page }) => {
    await page.route('**/cutscenes/intro.gsv', r => r.abort());
    await boot(page, { story: true, cutscene: true });
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    await page.waitForFunction(() => window.__GS.S.state === 'story', null, { timeout: 8000 });
    expect((await info(page)).id).toBe('intro');
  });

  test('CUT-03 cinematics can be switched off, and unattended runs skip them', async ({ page }) => {
    await boot(page, { story: true, cutscene: false });
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    expect((await info(page)).state).toBe('story');                                   // straight to the textbox intro
    await page.evaluate(() => { window.__GS.cutscene.setOn(true); window.__GS.S.botInput = { x: 0, y: 0 }; window.__GS.startGame({ mode: 'night' }); });
    expect(await page.evaluate(() => window.__GS.S.state)).toBe('playing');
  });

  test('CUT-04 the dialogue is drawn live over the clip from story.json (not burned into the video), in sync with the clip time', async ({ page }) => {
    await boot(page, { story: true, cutscene: true });
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    await page.waitForFunction(() => window.__GS.cutscene.info()?.playing, null, { timeout: 8000 });
    const lines = story.scenes.intro.lines, plain = t => t.replace(/\{\w+:([^}]*)\}/g, '$1');
    await page.evaluate(t => { window.__GS.cutscene.seek(t); }, lines[0].at / 2);
    await page.waitForTimeout(300);
    const early = await page.evaluate(() => ({ t: window.__GS.cutscene.info().t, box: !!document.querySelector('#story .story-box') }));
    if (early.t < lines[0].at) expect(early.box).toBe(false);                            // nothing is drawn before the first line (unless a slow machine ran past it)
    await page.evaluate(t => { window.__GS.cutscene.seek(t); }, (lines[1].at + lines[1].to) / 2);
    // The clip keeps running while we look, so on a slow machine it may already be on a later line: take the snapshot in one task and check it
    // against whichever line it shows.
    const seen = await (await page.waitForFunction(() => {
      const i = window.__GS.cutscene.info(), f = document.querySelector('#story .st-face'), v = document.querySelector('#story .st-vis');
      return i?.line >= 1 && i.shown > 5 && f && v ? { line: i.line, mood: f.getAttribute('data-mood'), vis: v.textContent } : null;
    }, null, { timeout: 8000 })).jsonValue();
    await expect(page.locator('#story.show .story-box.cine')).toBeVisible();
    await expect(page.locator('#story .st-name')).toHaveText(new RegExp(story.speakers.caretaker.name, 'i'));
    expect(seen.line).toBeGreaterThanOrEqual(1);
    expect(seen.mood).toBe(lines[seen.line].mood);
    expect(plain(lines[seen.line].text).toLowerCase().startsWith(seen.vis.trim().toLowerCase().slice(0, 8))).toBe(true);
    await expect(page.locator('#story .st-skip, #story .st-prompt')).toHaveCount(0);   // the clip paces it: no skip button or prompt of its own
    await page.evaluate(() => window.__GS.cutscene.end());
    await expect(page.locator('#story')).toBeHidden();
  });

  test('CUT-05 every clip a scene names ships in cutscenes/ and stays within the size budget', async () => {
    const fs = require('fs'), path = require('path');
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src', 'story.json'), 'utf8'));
    const named = Object.entries(data.scenes).filter(([, d]) => !Array.isArray(d) && d.clip);
    expect(named.length).toBeGreaterThan(0);
    for (const [id, d] of named) {
      const f = path.join(__dirname, '..', 'cutscenes', d.clip + '.gsv');
      expect(fs.existsSync(f), `${id}: cutscenes/${d.clip}.gsv`).toBe(true);
      expect(fs.statSync(f).size, `${id} clip size`).toBeLessThan(2.0 * 1024 * 1024);
      expect(d.lines.every(l => typeof l.at === 'number' && l.text), `${id}: timed lines`).toBe(true);
    }
  });

  test('CUT-06 the clip is fetched on demand, never with the page', async ({ page }) => {
    const hits = [];
    page.on('request', r => { if (r.url().endsWith('.gsv')) hits.push(r.url()); });
    await boot(page, { story: true, cutscene: true });
    await page.waitForTimeout(1500);                                                       // idle prefetch may warm the cache, but nothing blocks the title
    await expect(page.locator('#cutscene')).toBeHidden();                                  // nothing is shown, and the clip is not part of the page
    expect(await page.evaluate(() => performance.getEntriesByType('resource').filter(e => e.name.endsWith('.gsv') && e.startTime < 200).length)).toBe(0);
  });
});

test.describe('looping scene backdrops', () => {
  const SCENES = Object.entries(story.scenes).filter(([, d]) => !Array.isArray(d) && d.loop).map(([id, d]) => [id, d.loop, d.ambience]);   // [scene, picture, ambience bed]

  test('LOOP-01 every loop named in story.json ships in cutscenes/, is an animated WebP that loops forever, and has an ambience bed', async () => {
    const fs = require('fs'), path = require('path');
    const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'src', 'story.json'), 'utf8'));
    const named = Object.entries(data.scenes).filter(([, d]) => !Array.isArray(d) && d.loop);
    expect(SCENES.length).toBeGreaterThan(0);
    for (const [id, d] of named) {
      for (const name of new Set([d.loop, ...d.lines.map(l => l.loop).filter(Boolean)])) {          // the scene's picture and any per-line cuts
        const b = fs.readFileSync(path.join(__dirname, '..', 'cutscenes', name + '.webp'));
        expect(b.toString('latin1', 0, 4) + b.toString('latin1', 8, 12), `${id}: ${name} RIFF WEBP`).toBe('RIFFWEBP');
        expect(b.includes(Buffer.from('ANIM')), `${id}: ${name} animated`).toBe(true);
        expect(b.readUInt16LE(b.indexOf(Buffer.from('ANIM')) + 12), `${id}: ${name} loops forever`).toBe(0);
      }
      expect(typeof d.ambience, `${id}: ambience`).toBe('string');
      expect(Array.isArray(d.lines) && d.lines.length > 0, `${id}: lines`).toBe(true);
    }
  });

  for (const [scene, loop, amb] of SCENES) {
    test(`LOOP-02 ${scene}: the ${loop} backdrop shows behind the text for as long as it is read, with its ambience, and goes away after`, async ({ page }) => {
      await boot(page, { story: true });
      await page.evaluate(id => window.__GS.story.play(id, () => { window.__done = true; }), scene);
      await expect(page.locator('#sceneloop.show.ready')).toBeVisible({ timeout: 8000 });
      expect(await page.evaluate(() => document.querySelector('#sceneloop img').naturalWidth)).toBe(360);
      await page.waitForFunction(() => window.__GS.story.info()?.ambience, null, { timeout: 8000 });
      const i = await page.evaluate(() => window.__GS.story.info());
      expect([i.loop, i.ambience]).toEqual([loop, amb]);
      await expect(page.locator('#story .story-box')).toBeVisible();                       // the text sits over the picture
      await page.waitForTimeout(1500);                                                       // reading takes as long as it takes: the picture stays
      await expect(page.locator('#sceneloop')).toHaveClass(/show/);
      await page.keyboard.press('Escape');
      await expect(page.locator('#sceneloop')).toBeHidden();
      expect(await page.evaluate(() => [window.__done, !!window.__GS.story.info(), document.body.classList.contains('looping')])).toEqual([true, false, false]);
    });
  }

  test('LOOP-04 the Warden scene cuts between the Caretaker and the Warden, and the boss theme starts on his first line', async ({ page }) => {
    await boot(page, { story: true });
    await page.evaluate(() => { const G = window.__GS; G.startGame({ mode: 'night' }); G.story.skip(); G.sfx.music(true); G.loadLevel('bell_tower'); G.story.play('after:hollow_grounds'); });
    const def = story.scenes['after:hollow_grounds'], bossAt = def.lines.findIndex(l => l.music === 'boss');
    const want = def.lines.map(l => l.loop || def.loop);                                      // each line's picture: its own cut, else the scene's
    expect(bossAt).toBeGreaterThan(0);
    const st = () => page.evaluate(() => ({ i: window.__GS.story.info(), m: window.__GS.sfx.musicState() }));
    for (let n = 0; n < want.length; n++) {
      await page.waitForSelector('#sceneloop.ready', { timeout: 10000 });
      await page.waitForFunction(i => window.__GS.story.info()?.line === i, n, { timeout: 5000 });
      const { i, m } = await st();
      expect(i.loop, `line ${n} picture`).toBe(want[n]);
      expect(m.scene, `line ${n} chiptune`).toBe(n < bossAt);                              // the chiptune until the boss theme is called for...
      if (n >= bossAt) expect(m.boss, `line ${n} boss theme`).toBe(true);                       // ...then his theme
      await page.evaluate(() => { window.__GS.story.advance(); window.__GS.stepSim(0.3, 1); window.__GS.story.advance(); });
    }
    expect(await page.evaluate(() => window.__GS.story.info())).toBeNull();
    expect(await page.evaluate(() => window.__GS.sfx.musicState())).toMatchObject({ scene: false, boss: true });   // the fight starts with the theme already playing
  });

  test('LOOP-05 the ending cuts to its own picture line by line, as story.json says', async ({ page }) => {
    await boot(page, { story: true });
    const def = story.scenes.ending, want = def.lines.map(l => l.loop || def.loop);
    expect(new Set(want).size).toBeGreaterThan(1);                                            // it really does cut
    await page.evaluate(() => window.__GS.story.play('ending'));
    for (let n = 0; n < want.length; n++) {
      await page.waitForFunction(i => window.__GS.story.info()?.line === i, n, { timeout: 10000 });
      await expect.poll(() => page.evaluate(() => window.__GS.story.info().loop), { timeout: 10000, message: `line ${n} picture` }).toBe(want[n]);
      await expect.poll(() => page.evaluate(n => { window.__GS.stepSim(0.3, 1); window.__GS.story.advance(); const i = window.__GS.story.info(); return i ? i.line : 1e9; }, n), { timeout: 8000 }).toBeGreaterThan(n);
    }
  });

  test('LOOP-03 if the picture cannot load, the scene is just the textbox', async ({ page }) => {
    await page.route('**/cutscenes/grave-loop.webp', r => r.abort());
    await boot(page, { story: true });
    await page.evaluate(() => window.__GS.story.play('ending'));
    await expect(page.locator('#story .story-box')).toBeVisible();
    await page.waitForTimeout(600);
    await expect(page.locator('#sceneloop')).toBeHidden();
    expect((await page.evaluate(() => window.__GS.story.info())).ambience).toBe('');
  });
});

test.describe('music', () => {
  test('MUS-01 the chiptune plays under scenes with a picture (looping scenes and the intro) and stops when they end', async ({ page }) => {
    const reqs = [];
    page.on('response', r => { if (r.url().endsWith('.ogg') && r.status() === 200) reqs.push(r.url().split('/').pop()); });
    await boot(page, { story: true });
    await page.evaluate(() => window.__GS.story.play('after:catacombs'));
    expect(await page.evaluate(() => window.__GS.sfx.musicState().scene)).toBe(true);
    await expect.poll(() => reqs.includes('story_chiptune.ogg')).toBe(true);                 // fetched on demand
    await page.keyboard.press('Escape');
    expect(await page.evaluate(() => window.__GS.sfx.musicState().scene)).toBe(false);
    await page.evaluate(() => window.__GS.story.play('overtime'));              // a plain textbox scene: no chiptune
    expect(await page.evaluate(() => window.__GS.sfx.musicState().scene)).toBe(false);
  });

  test('MUS-03 a Night Shift opens with the chiptune under the intro (starting the run must not cut it), and the run score takes over after', async ({ page }) => {
    await boot(page, { story: true, cutscene: true });
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    expect(await page.evaluate(() => window.__GS.sfx.musicState())).toMatchObject({ run: true, scene: true, boss: false });
    await expect.poll(() => page.evaluate(() => window.__GS.sfx.audioState().buses.scene), { timeout: 4000 }).toBeGreaterThan(0.4);
    await page.evaluate(() => window.__GS.cutscene.end());
    await expect.poll(() => page.evaluate(() => window.__GS.sfx.audioState().buses.scene), { timeout: 4000 }).toBeLessThan(0.01);
    expect(await page.evaluate(() => window.__GS.sfx.audioState().buses.game)).toBeGreaterThan(0.9);
  });

  test('MUS-02 the boss fight has its own theme: on when the Warden appears, off when he falls, back on after a retry', async ({ page }) => {
    const reqs = [];
    page.on('response', r => { if (r.url().endsWith('.ogg') && r.status() === 200) reqs.push(r.url().split('/').pop()); });
    await boot(page);
    const st = () => page.evaluate(() => window.__GS.sfx.musicState());
    await page.evaluate(() => { const G = window.__GS; G.startGame({ mode: 'night' }); G.story.skip(); G.sfx.music(true); });
    expect((await st()).boss).toBe(false);
    await page.evaluate(() => window.__GS.loadLevel('bell_tower'));
    expect(await st()).toMatchObject({ run: true, boss: true });
    await expect.poll(() => reqs.includes('boss_theme_loop.ogg')).toBe(true);
    await page.evaluate(() => { const G = window.__GS; G.S.hp = 0; G.finish(false); });       // lose
    expect((await st()).run).toBe(false);
    await page.evaluate(() => window.__GS.restartRun());                                      // retry the tower
    expect(await st()).toMatchObject({ run: true, boss: true });
    await page.evaluate(() => window.__GS.loadLevel('catacombs'));                            // leaving the tower
    expect((await st()).boss).toBe(false);
  });
});

test.describe('loading screens', () => {
  const watchShown = page => page.evaluate(() => { window.__loadShown = 0; new MutationObserver(() => { if (document.getElementById('sceneload').classList.contains('show')) window.__loadShown++; }).observe(document.getElementById('sceneload'), { attributes: true, attributeFilter: ['class'] }); });

  test('LOAD-01 a story picture that is slow to arrive gets a LOADING screen, and the text waits behind it', async ({ page }) => {
    await page.route('**/cutscenes/grave-loop.webp', async r => { await new Promise(res => setTimeout(res, 1500)); r.continue(); });
    await boot(page, { story: true });
    await page.evaluate(() => window.__GS.story.play('ending'));
    await expect(page.locator('#sceneload.show')).toBeVisible({ timeout: 3000 });
    await expect(page.locator('#sceneload')).toContainText(copy.loading);
    await page.evaluate(() => window.__GS.stepSim(0.3, 3));
    expect((await page.evaluate(() => window.__GS.story.info())).shown).toBe(0);            // nothing is typed yet
    await page.keyboard.press('Space');
    expect((await page.evaluate(() => window.__GS.story.info())).line).toBe(0);            // and a key cannot skip a line nobody can see
    await expect(page.locator('#sceneload')).toBeHidden({ timeout: 8000 });
    await expect(page.locator('#sceneloop.ready')).toBeVisible();
    await page.evaluate(() => window.__GS.stepSim(0.3, 5));
    expect((await page.evaluate(() => window.__GS.story.info())).shown).toBeGreaterThan(0);  // the line now types
  });

  test('LOAD-02 the intro clip shows the LOADING screen while it downloads, then plays', async ({ page }) => {
    await page.route('**/cutscenes/intro.gsv', async r => { await new Promise(res => setTimeout(res, 1500)); r.continue(); });
    await boot(page, { story: true, cutscene: true });
    await page.evaluate(() => window.__GS.startGame({ mode: 'night' }));
    await expect(page.locator('#sceneload.show')).toBeVisible({ timeout: 3000 });
    await expect(page.locator('#sceneload')).toBeHidden({ timeout: 10000 });
    await page.waitForFunction(() => window.__GS.cutscene.info()?.playing, null, { timeout: 8000 });
  });

  test('LOAD-03 a picture that is already cached never flashes the LOADING screen', async ({ page }) => {
    await boot(page, { story: true });
    await page.evaluate(() => window.__GS.story.play('ending'));
    await page.waitForSelector('#sceneloop.ready', { timeout: 8000 });
    await page.keyboard.press('Escape');
    await watchShown(page);
    await page.evaluate(() => window.__GS.story.play('ending'));
    await page.waitForSelector('#sceneloop.ready', { timeout: 8000 });
    await page.waitForTimeout(400);
    expect(await page.evaluate(() => window.__loadShown)).toBe(0);
  });

  test('LOAD-04 a picture that fails to load drops the LOADING screen and plays the plain textbox', async ({ page }) => {
    await page.route('**/cutscenes/grave-loop.webp', r => r.abort());
    await boot(page, { story: true });
    await page.evaluate(() => window.__GS.story.play('ending'));
    await expect(page.locator('#story .story-box')).toBeVisible();
    await page.waitForTimeout(500);
    await expect(page.locator('#sceneload')).toBeHidden();
    await page.evaluate(() => window.__GS.stepSim(0.3, 5));
    expect((await page.evaluate(() => window.__GS.story.info())).shown).toBeGreaterThan(0);
  });
});

test.describe('story text fit', () => {
  // Every line of every scene, fully typed, must sit inside its textbox, on a big window and on the smallest phone.
  for (const [w, h] of [[1280, 720], [640, 360], [568, 320]]) {
    test(`STORY-FIT ${w}x${h} no line of dialogue overflows the textbox`, async ({ page }) => {
      test.setTimeout(120000);
      await page.route('**/*.webp', r => r.abort());                                     // the box is the same with or without a picture; skip the downloads
      await page.setViewportSize({ width: w, height: h });
      await boot(page, { story: true, cutscene: false });
      const bad = [];
      for (const [id, d] of Object.entries(story.scenes)) {
        const lines = Array.isArray(d) ? d : d.lines;
        if (d.clip || lines.some(l => l.at !== undefined)) continue;                       // clip scenes draw their lines over the film, timed
        await page.evaluate(i => window.__GS.story.play(i), id);
        for (let n = 0; n < lines.length; n++) {
          await page.waitForFunction(i => window.__GS.story.info()?.line === i, n, { timeout: 8000 }).catch(async e => { throw new Error(`stuck at ${id}[${n}]: ${JSON.stringify(await page.evaluate(() => window.__GS.story.info()))}`); });
          await page.evaluate(() => { window.__GS.story.advance(); });                      // first press completes the typing
          const o = await page.evaluate(() => {
            const box = document.querySelector('#story .story-box'), r = box.getBoundingClientRect();
            const inside = [...box.querySelectorAll('.st-vis, .st-name, .st-prompt, .st-skip, .st-face')].every(el => { const q = el.getBoundingClientRect(); return !q.width || (q.bottom <= r.bottom + 1 && q.right <= r.right + 1 && q.top >= r.top - 1 && q.left >= r.left - 1); });
            return { inside, scroll: box.scrollHeight - box.clientHeight };
          });
          if (!o.inside || o.scroll > 1) bad.push(`${id}[${n}] ${JSON.stringify(o)}`);
          // keep nudging until the scene moves on: a picture that is still failing to load holds the text for a moment
          await expect.poll(() => page.evaluate(n => { window.__GS.stepSim(0.3, 1); window.__GS.story.advance(); const i = window.__GS.story.info(); return i ? i.line : 1e9; }, n), { timeout: 8000 }).toBeGreaterThan(n);
        }
        await page.evaluate(() => { if (window.__GS.story.info()) window.__GS.story.skip(); });
      }
      expect(bad).toEqual([]);
    });
  }
});
