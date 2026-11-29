// Dialogue avatars: the Caretaker's 35 expressions, one 7x5 sprite sheet (hud/avatars.webp, embedded by tools/build_avatars.py).
export const AVATARS = ['neutral', 'happy', 'joyful', 'excited', 'cheerful', 'proud', 'confident',
  'curious', 'thinking', 'puzzled', 'surprised', 'startled', 'shocked', 'amazed',
  'concerned', 'worried', 'anxious', 'nervous', 'scared', 'panicked', 'overwhelmed',
  'sad', 'disappointed', 'hurt', 'crying', 'heartbroken', 'lonely', 'melancholic',
  'angry', 'frustrated', 'irritated', 'determined', 'serious', 'relieved', 'sleepy'];
const COLS = 7, ROWS = 5;
// Unknown moods fall back to neutral so a typo in a script never breaks a scene.
export function avatarIndex(mood) { const i = AVATARS.indexOf(mood); return i < 0 ? 0 : i; }
export function avatarPos(mood) {
  const i = avatarIndex(mood), c = i % COLS, r = Math.floor(i / COLS);
  return `${(c / (COLS - 1)) * 100}% ${(r / (ROWS - 1)) * 100}%`;
}
