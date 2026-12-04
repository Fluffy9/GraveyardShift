// The simulated player population shared by run.mjs (Night Shift) and ot.mjs (Overtime): bell-curve skill and attention, seeded.
function mulberry(a) { return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export function population(n, seed, { skillMean = 0.5, skillSd = 0.17, attMean = 0.45, attSd = 0.22, rho = 0.25 } = {}) {
  const r = mulberry(seed), g = () => Math.sqrt(-2 * Math.log(1 - r() * 0.999999)) * Math.cos(2 * Math.PI * r());
  return Array.from({ length: n }, (_, i) => {
    const a = g(), b = rho * a + Math.sqrt(1 - rho * rho) * g();
    return { id: i + 1, skill: Math.min(0.98, Math.max(0.02, skillMean + skillSd * a)), attention: Math.min(0.98, Math.max(0.02, attMean + attSd * b)), seed: Math.floor(r() * 4294967295) };
  });
}
