# Embeds the dialogue avatar sheet (hud/avatars.webp, 7x5 tiles of 128 px) into src/avatars.gen.css as one data-URI rule.
# Tile order is the AVATARS list in src/avatars.js (the Dialogue Avatars emotion panel, left to right, top to bottom).
import base64, os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
b = open(os.path.join(ROOT, 'hud', 'avatars.webp'), 'rb').read()
css = ".avatar{display:inline-block;flex:none;background-image:url(data:image/webp;base64," + base64.b64encode(b).decode() + ");background-size:700% 500%;background-repeat:no-repeat;image-rendering:auto}\n"
# The Hollow Warden's own sheet (same 7x5 order); a speaker with "sheet": "warden" in story.json draws from it.
w = open(os.path.join(ROOT, 'hud', 'warden_avatars.webp'), 'rb').read()
css += ".avatar.av-warden{background-image:url(data:image/webp;base64," + base64.b64encode(w).decode() + ")}\n"
open(os.path.join(ROOT, 'src', 'avatars.gen.css'), 'w').write(css)
print('avatars.gen.css', len(css) // 1024, 'KB')
