// Chooses the DailyService implementation. Standalone builds use the local board; the Reddit build (Devvit Web post) sets
// window.__GS_PLATFORM = 'reddit' before the game boots, or opens with ?platform=reddit for QA. The game, renderer and input are shared.
import { service as local } from './service.js';
import { remoteService } from './remote.js';
let impl = local;
try { if (typeof window !== 'undefined' && (window.__GS_PLATFORM === 'reddit' || new URLSearchParams(location.search).get('platform') === 'reddit')) impl = remoteService; } catch (e) { /* standalone */ }
export const useService = s => { impl = s; };
export const isReddit = () => impl.kind === 'reddit';
export const activeService = new Proxy({}, { get: (_, k) => impl[k] });
