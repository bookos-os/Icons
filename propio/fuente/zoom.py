# Hojas de revisión a 240 px por icono, con rejilla 24 y área viva 2–22 para ver escalones y desajustes.
import json, subprocess, sys, os, io
from PIL import Image, ImageDraw, ImageFont
icons = json.load(open(sys.argv[1])); out = sys.argv[2]; os.makedirs(out, exist_ok=True)
sel = sys.argv[3].split(',') if len(sys.argv) > 3 else None
lst = [i for i in icons if (i['n'] in sel if sel else not i.get('va'))]
S, C, R = 240, 4, 3
font = ImageFont.load_default(size=18)
def cell(i):
    svg = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="{S}" height="{S}" color="#ffffff">{i["g"]}</svg>'
    png = subprocess.run(['rsvg-convert'], input=svg.encode(), capture_output=True, check=True).stdout
    im = Image.new('RGB', (S, S + 26), '#1b1d23'); d = ImageDraw.Draw(im)
    for k in range(25):
        c = '#3a3f4b' if k in (2, 22) else '#262a33'
        d.line([(k*S/24, 0), (k*S/24, S)], fill=c); d.line([(0, k*S/24), (S, k*S/24)], fill=c)
    g = Image.open(io.BytesIO(png)).convert('RGBA'); im.paste(g, (0, 0), g)
    d.text((6, S + 3), i['n'], fill='#cfd3dc', font=font); return im
for p in range(0, len(lst), C*R):
    hoja = Image.new('RGB', (C*(S+8), R*(S+34)), '#888')
    for k, i in enumerate(lst[p:p+C*R]):
        hoja.paste(cell(i), ((k % C)*(S+8), (k//C)*(S+34)))
    hoja.save(f'{out}/h{p//(C*R):02d}.png')
print(len(lst), 'iconos,', (len(lst)+C*R-1)//(C*R), 'hojas')
