// Render-side visuals for the Night Shift campaign. One module per piece in src/campaignfx/, each reading campaign
// state and listening to events; none of them changes gameplay state. Called once per rendered frame.
import { campaign } from './campaign/state.js';
import * as bell from './campaignfx/bell.js';
import { ot } from './ot/director.js';
import { LEVELS } from './levels/registry.js';
import * as otFx from './ot/fx.js';
const otStage = () => LEVELS.find(l => l.id === ot.def.stageId);
import * as exit from './campaignfx/exit.js';
import * as wards from './campaignfx/wards.js';
import * as souls from './campaignfx/souls.js';
import * as warden from './campaignfx/warden.js';

let last = 0;
export function tickCampaignFx(t) {
  bell.tick(t);                                     // Bell Imps also appear in Overtime, so this runs outside the campaign too
  const dt = Math.min(0.1, Math.max(0, t - last)); last = t;
  const lv = campaign.on ? campaign.level : null;
  exit.tick(t, lv);
  const ovl = campaign.on ? campaign.level : (ot.on ? otStage() : null);          // Overtime's pillars and souls render through the same modules
  wards.tick(t, dt, ovl);
  souls.tick(t, ovl);
  otFx.tick(t);
  warden.tick(t, dt, lv);
}
