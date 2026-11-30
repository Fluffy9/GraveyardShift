#!/usr/bin/env python3
"""Pack a folder of lossless frames into a .gsv cutscene: a palette-indexed, delta-coded clip that the game plays onto a canvas
(no video codec, so the pixels stay exactly as rendered).

  python3 tools/build_cutscene.py <frames-dir> <out.gsv> [--src-fps 24] [--fps 12]

Layout (little endian):  'GSV1' | u16 w | u16 h | u8 fps | u16 frames | u8 colours | colours x RGB | frames x ( u32 length | deflate-raw )
Each frame is the palette indices XOR-ed with the previous frame (the first against zeros), one index per byte.
"""
import glob, struct, sys, zlib
import numpy as np
from PIL import Image

def main(argv):
    args = [a for a in argv if not a.startswith('--')]
    opt = {argv[i]: argv[i + 1] for i in range(len(argv) - 1) if argv[i].startswith('--')}
    src_fps, fps = int(opt.get('--src-fps', 24)), int(opt.get('--fps', 12))
    frames_dir, out = args[0], args[1]
    files = sorted(glob.glob(frames_dir.rstrip('/') + '/*.png'))
    step = max(1, round(src_fps / fps))
    files = files[::step]
    imgs = [np.array(Image.open(f).convert('RGB')) for f in files]
    h, w, _ = imgs[0].shape
    pal = np.unique(np.concatenate([i.reshape(-1, 3) for i in imgs]), axis=0)
    if len(pal) > 255: raise SystemExit(f'{len(pal)} colours: quantize the frames first')
    lut = {tuple(c): i for i, c in enumerate(pal)}
    blob = bytearray(b'GSV1' + struct.pack('<HHBHB', w, h, fps, len(imgs), len(pal)) + pal.astype(np.uint8).tobytes())
    prev = np.zeros(w * h, np.uint8)
    for im in imgs:
        flat = im.reshape(-1, 3)
        idx = np.array([lut[tuple(p)] for p in map(tuple, flat)], np.uint8) if False else np.zeros(w * h, np.uint8)
        for i, c in enumerate(pal): idx[(flat == c).all(axis=1)] = i
        c = zlib.compressobj(9, zlib.DEFLATED, -15, 9, zlib.Z_FILTERED)
        data = c.compress((idx ^ prev).tobytes()) + c.flush()
        blob += struct.pack('<I', len(data)) + data
        prev = idx
    open(out, 'wb').write(blob)
    print(f'{len(imgs)} frames {w}x{h} @ {fps} fps, {len(pal)} colours -> {out} ({len(blob) / 1e6:.2f} MB)')

if __name__ == '__main__': main(sys.argv[1:])
