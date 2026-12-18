# Mide cada icono renderizado a 96 px: caja de tinta en unidades de rejilla y cobertura (masa visual).
import json, subprocess, sys, os, statistics
from PIL import Image
D=sys.argv[2] if len(sys.argv) > 2 else '/tmp/medir-iconos'
os.makedirs(D, exist_ok=True)
I=json.load(open(sys.argv[1]))
filas=[]
for i in I:
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="96" height="96">{i["g"].replace("currentColor","#000000")}</svg>'
    p=f'{D}/{i["n"]}'
    open(p+'.svg','w').write(svg)
    subprocess.run(['rsvg-convert','-w','96','-h','96','-o',p+'.png',p+'.svg'],check=True)
    a=Image.open(p+'.png').getchannel('A')
    bb=a.getbbox()
    if not bb: print("VACIO", i["n"]); continue
    h=a.histogram(); cov=sum(k*v for k,v in enumerate(h))/255/(96*96)
    x0,y0,x1,y1=[v/4 for v in bb]
    filas.append((i['n'],round(x0,1),round(y0,1),round(x1,1),round(y1,1),round(x1-x0,1),round(y1-y0,1),round(cov*100,1)))
covs=[f[7] for f in filas]
print('cobertura % mediana',statistics.median(covs),'p10',sorted(covs)[len(covs)//10],'p90',sorted(covs)[9*len(covs)//10])
fuera=[f for f in filas if f[1]<0.9 or f[2]<0.9 or f[3]>23.1 or f[4]>23.1]
print('fuera del área viva 1-23:',[(f[0],f[1:5]) for f in fuera])
peq=[f for f in filas if max(f[5],f[6])<15]
print('pequeños (lado mayor <15):',[(f[0],max(f[5],f[6])) for f in peq])
print('más ligeros:',sorted(filas,key=lambda f:f[7])[:15])
print('más pesados:',sorted(filas,key=lambda f:-f[7])[:12])
json.dump(filas,open(D+'/medidas.json','w'))
