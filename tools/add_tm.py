#!/usr/bin/env python3
"""Add a small TM symbol to CTMS logo SVGs (and refresh their PNGs). Run from the repo root."""
import glob,subprocess,re,sys,os,tempfile
from PIL import Image
from collections import Counter
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
S=tempfile.mkdtemp()
font=TTFont('brand-assets/fonts/OpenSans-SemiBold.ttf'); gs=font.getGlyphSet()
gname=font.getBestCmap()[0x2122]
pen=SVGPathPen(gs); gs[gname].draw(pen); GPATH=pen.getCommands()
bp=BoundsPen(gs); gs[gname].draw(bp); GX0,GY0,GX1,GY1=bp.bounds

def vbox(s): return [float(x) for x in re.search(r'viewBox="([^"]+)"',s).group(1).split()]
def measure(f,W=3000,yr=None):
    x0,y0,w,h=vbox(open(f).read()); sc=W/w
    o=f"{S}/m.png"; subprocess.run(['rsvg-convert','-w',str(W),'-o',o,f],check=True)
    im=Image.open(o).convert('RGBA'); A=im.getchannel('A').point(lambda v:255 if v>128 else 0)
    if yr:
        from PIL import ImageDraw
        d=ImageDraw.Draw(A); d.rectangle((0,0,A.width,int((yr[0]-y0)*sc)),fill=0); d.rectangle((0,int((yr[1]-y0)*sc),A.width,A.height),fill=0)
    bx=A.getbbox(); xl,yt,xr,yb=bx
    band=A.crop((int(xr-(xr-xl)*0.12),yt,xr,yb))
    rows=[any(band.crop((0,y,band.width,y+1)).getdata()) for y in range(band.height)]
    top=rows.index(True); bot=top
    while bot+1<len(rows) and rows[bot+1]: bot+=1
    px=im.load(); bx0=int(xr-(xr-xl)*0.12)
    c=Counter(px[x,y][:3] for x in range(bx0,xr,3) for y in range(yt+top,yt+bot,3) if px[x,y][3]>250).most_common(1)[0][0]
    m=lambda v:v/sc
    return dict(x0=x0,y0=y0,w=w,h=h,xr=x0+m(xr),top=y0+m(yt+top),bot=y0+m(yt+bot),ytop=y0+m(yt),ybot=y0+m(yb),xl=x0+m(xl),color='#%02x%02x%02x'%c)

def apply(f,out,kind,color=None,override=None,yr=None):
    s=open(f).read(); M=measure(f,yr=yr); M.update(override or {})
    if kind=='mark':
        H=M['ybot']-M['ytop']; th=H*0.075; top=M['ytop']; gap=H*0.02
    else:
        cap=M['bot']-M['top']; th=cap*0.20; top=M['top']; gap=cap*0.06
    k=th/(GY1-GY0); tx=M['xr']+gap-GX0*k; ty=top+GY1*k
    col=color or M['color']
    el=f'<path class="tm" aria-hidden="true" fill="{col}" transform="translate({tx:.3f} {ty:.3f}) scale({k:.5f} {-k:.5f})" d="{GPATH}"/>'
    right=M['xr']+gap+(GX1-GX0)*k
    x0,y0,w,h=vbox(s)
    if right > x0+w:  # widen cropped viewBox
        nw=right-x0+(M['xl']-x0)  # keep same margin as left
        s=re.sub(r'viewBox="[^"]+"',f'viewBox="{x0:.3f} {y0:.3f} {nw:.3f} {h:.3f}"',s,1)
    i=s.rstrip().rfind('</svg>'); s=s[:i]+el+s[i:]
    open(out,'w').write(s)
    return M,col,right
if __name__=='__main__':
    # Usage: python3 tools/add_tm.py Logo/main/2028/*.svg brand-assets/logos/2028/*.svg
    # Adds a small TM (Open Sans SemiBold) top-right of the wordmark, or of the mark for
    # ctms-mark-* files, then re-renders the matching PNG at its current width.
    from PIL import Image
    for f in sys.argv[1:]:
        if 'class="tm"' in open(f).read(): print('skip (has TM)', f); continue
        apply(f, f, 'mark' if 'mark' in os.path.basename(f) else 'word',
              yr=(790, 950) if 'drivecore' in f else None)  # drivecore: measure the text, not the car
        png = f[:-4] + '.png'
        if os.path.exists(png):
            subprocess.run(['rsvg-convert', '-w', str(Image.open(png).size[0]), '-o', png, f], check=True)
        print('TM added', f)
