"""Create runtime geometry/masks from the reviewed, original 4x2 PNGs.

Requires Pillow, numpy, scipy. Never rewrites artwork. Runtime source/destination
rectangles normalize size and baseline; the board in brief needs a wider pose.
Run after copying the approved PNGs into assets/characters/hachiware.
"""
from pathlib import Path
import base64, hashlib, json, statistics
import numpy as np
from PIL import Image
from scipy import ndimage

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'assets/characters/hachiware'
# Motions whose composition is deliberately wider than the character (the briefing board).
WIDE_PROPS = {'brief'}
YY, XX = np.mgrid[:128, :128]

def box(mask):
    y, x = np.nonzero(mask)
    return [int(x.min()), int(y.min()), int(x.max()+1), int(y.max()+1)]

def measure(cell, wide=False):
    p = np.array(cell).astype(int)
    a = p[:, :, 3]
    bounds = box(a >= 48)
    blue = (p[:, :, 2]-p[:, :, 0] > 25) & (p[:, :, 1]-p[:, :, 0] > 10) & (a >= 128)
    labels, _ = ndimage.label(blue)
    caps = []
    for i, sl in enumerate(ndimage.find_objects(labels), 1):
        if sl is None: continue
        area = int((labels[sl] == i).sum())
        if area > 80 and sl[0].start < bounds[1]+(bounds[3]-bounds[1])*.24 and sl[0].stop < bounds[1]+(bounds[3]-bounds[1])*.48:
            caps.append((area, sl))
    _, (ys, xs) = max(caps, key=lambda x: x[0])
    cx, ch = (xs.start+xs.stop)//2, ys.stop-ys.start
    widths = []
    # White face excludes the blue board/outline in the briefing composition.
    mask = (a >= 128)
    if wide: mask &= (p[:, :, :3].min(axis=2) > 190)
    for y in range(ys.stop+int(ch*.1), min(cell.height, ys.stop+int(ch*.85))):
        if wide:
            # Eyes/paws interrupt the white run. Span both cheeks, excluding the board.
            pixels = np.flatnonzero(mask[y])
            pixels = pixels[pixels >= xs.start-40]
            if len(pixels): widths.append(int(pixels[-1]-pixels[0]+1))
            continue
        if not mask[y, cx]: continue
        left = right = cx
        while left > 0 and mask[y, left-1]: left -= 1
        while right+1 < cell.width and mask[y, right+1]: right += 1
        widths.append(right-left+1)
    return bounds, float(np.percentile(widths, 90))

def main():
    original = json.loads((ROOT/'assets/motions.json').read_text(encoding='utf-8'))
    catalog, masks, audit = {}, {}, {}
    for name, spec in original.items():
        path = OUT/'motions'/f'{name}.png'
        image = Image.open(path).convert('RGBA')
        alpha = np.array(image)[:,:,3]
        cells, bounds, heads, sources = [], [], [], []
        for i in range(8):
            x0,y0,x1,y1 = (round(i%4*image.width/4), round(i//4*image.height/2), round((i%4+1)*image.width/4), round((i//4+1)*image.height/2))
            cell = image.crop((x0,y0,x1,y1))
            b, head = measure(cell, name in WIDE_PROPS)
            cells.append(cell); bounds.append(b); heads.append(head); sources.append((x0,y0))
        baseline = 220 if spec.get('airborne') else 250 if spec.get('hangs') else 242
        scale = min(190/statistics.median(heads), *(min(244/(b[2]-b[0]), (baseline-8)/(b[3]-b[1])) for b in bounds))
        rects, packed, rows = [], [], []
        for cell,b,head,origin in zip(cells,bounds,heads,sources):
            x,y,r,bottom = b
            width,height = r-x,bottom-y
            dw,dh = width*scale,height*scale
            dx,dy = (256-dw)/2,baseline-dh
            source = [origin[0]+x,origin[1]+y,width,height]
            dest = [round(v,5) for v in (dx,dy,dw,dh)]
            rects.append({'source':source,'dest':dest})
            # Inverse sampling matches the runtime transform in 128px canvas units.
            dx,dy,dw,dh = dest
            sx0,sy0,_,_ = source
            sx = np.floor((XX+.5-dx/2)/(dw/width/2)+sx0).astype(int)
            sy = np.floor((YY+.5-dy/2)/(dh/height/2)+sy0).astype(int)
            valid = (sx>=sx0)&(sx<sx0+width)&(sy>=sy0)&(sy<sy0+height)
            hit = valid & (alpha[np.clip(sy,0,image.height-1),np.clip(sx,0,image.width-1)]>=48)
            packed.append(base64.b64encode(np.packbits(hit).tobytes()).decode())
            rows.append({'headWidth':round(head*scale,3),'baseline':baseline})
        catalog[name] = {**spec,'sheet':f'../assets/characters/hachiware/motions/{name}.png','rects':rects}
        masks[name] = packed
        audit[name] = {'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'layout':'wide-prop' if name in WIDE_PROPS else 'standard','frames':rows}
    for filename,value in [('motions.json',catalog),('hit.json',masks),('geometry.json',audit)]:
        (OUT/filename).write_text(json.dumps(value,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
    print(f'Prepared {len(catalog)} motions / {sum(len(v) for v in masks.values())} masks; PNGs unchanged.')

if __name__ == '__main__': main()
