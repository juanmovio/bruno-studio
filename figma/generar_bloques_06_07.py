# BRUNO — bloques 06 y 07 en SVG (1616 px de ancho, para pegar dentro de los bloques del Figma)
from PIL import ImageFont
from xml.sax.saxutils import escape
C=dict(crema='#FFF6E6',blanco='#FFFFFF',arena='#F6E3C4',linea='#EED9BA',tinta='#3A2517',suave='#7A6556',marron='#A0673F',marronO='#6E4128',verde='#5DBB7A',amarillo='#FFC93C',celeste='#63C3EE',mejilla='#F59E80',sverde='#DDF3E3',samar='#FFF0C2',sceles='#DCF1FB',smarron='#EBD7C6')
ST={ # family, weight, size, ttf, letter-spacing(px), upper
 'eti':('Nunito',900,14,'Nunito-900',1.68,True),
 'tit':('Baloo 2',800,56,'Baloo2-800',-0.56,False),
 'sub':('Baloo 2',700,30,'Baloo2-700',0,False),
 'num':('Baloo 2',800,72,'Baloo2-800',-0.72,False),
 'numg':('Baloo 2',800,96,'Baloo2-800',-0.96,False),
 'numc':('Baloo 2',800,40,'Baloo2-800',0,False),
 'numm':('Baloo 2',800,58,'Baloo2-800',-0.58,False),
 'cue':('Nunito',500,20,'Nunito-500',0,False),
 'cuef':('Nunito',800,20,'Nunito-800',0,False),
 'peq':('Nunito',600,16,'Nunito-600',0,False),
}
_f={}
def font(st):
    fam,w,s,ttf,ls,up=ST[st]
    if (ttf,s) not in _f: _f[(ttf,s)]=ImageFont.truetype(f'ttf/{ttf}.ttf',s)
    return _f[(ttf,s)]
def tw(txt,st):
    fam,w,s,ttf,ls,up=ST[st]; t=txt.upper() if up else txt
    return font(st).getlength(t)+ls*max(0,len(t)-1)
def asc(st): return font(st).getmetrics()[0]
class SVG:
    def __init__(s,w): s.w=w; s.el=[]
    def rect(s,x,y,w,h,fill,r=0,stroke=None,sw=2,dash=None,name=None):
        a=f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
        if dash: a+=f' stroke-dasharray="{dash}"'
        nm=f' id="{escape(name)}"' if name else ''
        s.el.append(f'<rect{nm} x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" rx="{r}" fill="{fill}"{a}/>')
    def circ(s,cx,cy,r,fill,stroke=None,sw=0):
        a=f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ''
        s.el.append(f'<circle cx="{cx:.1f}" cy="{cy:.1f}" r="{r}" fill="{fill}"{a}/>')
    def text(s,x,top,txt,st,fill,anchor='start'):
        fam,w,size,ttf,ls,up=ST[st]; t=txt.upper() if up else txt
        lsa=f' letter-spacing="{ls}"' if ls else ''
        s.el.append(f'<text x="{x:.1f}" y="{top+asc(st):.1f}" font-family="{"\'"+fam+"\', sans-serif" if " " in fam else fam}" font-weight="{w}" font-size="{size}"{lsa} fill="{fill}" text-anchor="{anchor}">{escape(t)}</text>')
        return asc(st)+font(st).getmetrics()[1]
    def chip(s,x,y,txt,bg,fg=C['tinta']):
        w=tw(txt,'eti')+36; s.rect(x,y,w,34,bg,17); s.text(x+18,y+8,txt,'eti',fg); return w
    def head(s,x,y,size):
        k=size/200; m=C['marron']; a=C['arena']; i=C['tinta']
        g=f'<g transform="translate({x:.1f} {y:.1f}) scale({k:.4f})">'
        g+=f'<circle cx="48" cy="52" r="30" fill="{m}"/><circle cx="152" cy="52" r="30" fill="{m}"/><circle cx="48" cy="52" r="16" fill="{a}"/><circle cx="152" cy="52" r="16" fill="{a}"/>'
        g+=f'<ellipse cx="100" cy="110" rx="78" ry="72" fill="{m}"/><ellipse cx="100" cy="138" rx="38" ry="28" fill="{a}"/><ellipse cx="100" cy="124" rx="13" ry="9" fill="{i}"/>'
        g+=f'<path d="M100 133 V142 M88 146 Q100 154 112 146" stroke="{i}" stroke-width="4" stroke-linecap="round" fill="none"/>'
        g+=f'<circle cx="72" cy="100" r="9" fill="{i}"/><circle cx="128" cy="100" r="9" fill="{i}"/><circle cx="75" cy="97" r="3" fill="#FFFFFF"/><circle cx="131" cy="97" r="3" fill="#FFFFFF"/>'
        g+=f'<ellipse cx="58" cy="128" rx="11" ry="7" fill="{C["mejilla"]}" fill-opacity="0.75"/><ellipse cx="142" cy="128" rx="11" ry="7" fill="{C["mejilla"]}" fill-opacity="0.75"/></g>'
        s.el.append(g)
    def svg(s,h,title):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{s.w}" height="{h}" viewBox="0 0 {s.w} {h}">\n<title>{escape(title)}</title>\n'+'\n'.join(s.el)+'\n</svg>\n')

W=1616
def bar(s,x,y,w,label,val,frac,col):
    s.text(x,y,label,'cuef',C['tinta']); s.text(x+w,y,val,'cuef',C['suave'],'end')
    s.rect(x,y+34,w,18,C['arena'],9); s.rect(x,y+34,max(14,w*frac),18,col,9)
    return 34+18
def kpi(s,x,y,w,h,lab,val,note,dot,valst='num'):
    s.rect(x,y,w,h,C['blanco'],32,C['linea'],2)
    s.circ(x+35,y+35,7,dot); s.text(x+50,y+27,lab,'eti',C['suave'])
    s.text(x+28,y+52,val,valst,C['tinta'])
    s.text(x+28,y+h-46,note,'peq',C['suave'])

# ================= 06 =================
s=SVG(W); y=0
s.text(0,y,'Metas por mes','eti',C['marron']); y+=40
cw=(W-48)/3; ch=484
for i,(mes,hrs,bg,col) in enumerate([('Mes 1','2.667 h',C['samar'],C['amarillo']),('Mes 2','5.333 h',C['sverde'],C['verde']),('Mes 3','8.000 h',C['sceles'],C['celeste'])]):
    x=i*(cw+24); s.rect(x,y,cw,ch,bg,32)
    s.chip(x+36,y+36,mes,C['blanco'])
    s.text(x+36,y+86,hrs,'num',C['tinta']); s.text(x+36,y+182,'horas válidas acumuladas · meta','peq',C['suave'])
    by=y+226
    for lab,val in [('Shorts publicados','0 / 150–300'),('Videos largos publicados','0 / 12'),('Vistas en Shorts','0 / 300.000'),('Vistas en videos largos','0 / 40.000')]:
        bar(s,x+36,by,cw-72,lab,val,0,col); by+=64
y+=ch+48
s.text(0,y,'Objetivo a 90 días','eti',C['marron']); y+=40
kw=(W-4*20)/5; kh=190
for i,(lab,val,note,dot) in enumerate([('Shorts','450–900','publicados en 90 días',C['amarillo']),('Videos largos','36','12 por mes',C['verde']),('Vistas en Shorts','900.000','300.000 por mes',C['celeste']),('Vistas en largos','120.000','40.000 por mes',C['mejilla']),('Horas válidas','8.000','el umbral nuevo del Camino A',C['marron'])]):
    kpi(s,i*(kw+20),y,kw,kh,lab,val,note,dot,'numm')
y+=kh+24
s.text(0,y,'Estas cifras son metas propuestas, no previsiones garantizadas. El cálculo supone 4 minutos de reproducción promedio por vista en videos largos.','peq',C['suave']); y+=56
s.text(0,y,'Resultados reales · completar cada mes','eti',C['marron']); y+=40
cols=[('Métrica',32),('Objetivo',600),('Real',900),('Diferencia',1160),('Estado',1420)]
for nm,cx in cols: s.text(cx,y,nm,'eti',C['suave'])
y+=34
rows=[('Visualizaciones','340.000 / mes'),('Horas de reproducción','2.667 h / mes'),('Retención','a definir'),('Nuevos suscriptores','a definir'),('Videos con mejor rendimiento','top 3 del mes'),('Costos de producción','a definir'),('Ingresos','a definir')]
for m,o in rows:
    s.rect(0,y,W,64,C['blanco'],20,C['linea'],2)
    s.text(32,y+20,m,'cuef',C['tinta']); s.text(600,y+20,o,'cue',C['tinta']); s.text(900,y+20,'—','cuef',C['marron']); s.text(1160,y+20,'—','cue',C['suave'])
    s.chip(1420,y+15,'Pendiente',C['arena'])
    y+=74
h06=y
open('bruno-bloque-06-metas.svg','w').write(s.svg(h06,'BRUNO — 06 Metas y crecimiento (contenido)'))

# ================= 07 =================
s=SVG(W); y=0
s.text(0,y,'RPM de referencia para la simulación','eti',C['marron']); y+=40
rw=(W-48)/3; rh=200
for i,(lab,val,note,dot) in enumerate([('Videos largos','US$0,33','por cada 1.000 vistas',C['marron']),('Shorts','US$0,03','por cada 1.000 vistas calificadas',C['amarillo'])]):
    kpi(s,i*(rw+24),y,rw,rh,lab,val,note,dot)
x=2*(rw+24); s.rect(x,y,rw,rh,C['samar'],32)
s.text(x+32,y+32,'Orientativo','sub',C['tinta'])
for j,l in enumerate(['Son estimaciones, no ingresos garantizados.','Dependen de la audiencia, el país de los','espectadores, la elegibilidad publicitaria','y las condiciones de YouTube.']):
    s.text(x+32,y+84+j*24,l,'peq',C['suave'])
y+=rh+48
s.text(0,y,'Simulación por visualizaciones','eti',C['marron']); y+=40
chh=520; s.rect(0,y,W,chh,C['crema'],32)
# leyenda
lx=48; s.rect(lx,y+40,20,20,C['marron'],6); s.text(lx+30,y+40,'Videos largos','cuef',C['tinta']); lx+=30+tw('Videos largos','cuef')+36
s.rect(lx,y+40,20,20,C['amarillo'],6); s.text(lx+30,y+40,'Shorts','cuef',C['tinta'])
base=y+chh-70; maxh=300; data=[('100 mil',33,3),('500 mil',165,15),('1 M',330,30),('5 M',1650,150),('10 M',3300,300)]
gw=(W-96)/5
s.rect(48,base,W-96,3,C['linea'],1)
fmt=lambda v:'US$'+f'{v:,}'.replace(',','.')
for i,(lab,l,sh) in enumerate(data):
    gx=48+i*gw+gw/2; bw=86
    hl=max(6,maxh*l/3300); hs=max(6,maxh*sh/3300)
    s.rect(gx-bw-6,base-hl,bw,hl,C['marron'],14); s.rect(gx+6,base-hs,bw,hs,C['amarillo'],14)
    s.text(gx-bw/2-6,base-hl-40,fmt(l),'cuef',C['tinta'],'middle'); s.text(gx+6+bw/2,base-hs-40,fmt(sh),'cuef',C['suave'],'middle')
    s.text(gx,base+18,lab+' vistas','cuef',C['tinta'],'middle')
y+=chh+48
s.text(0,y,'Objetivos económicos por nivel · ingreso mensual','eti',C['marron']); y+=40
lv=[('Nivel 1','US$100','~303 mil',C['sceles'],230),('Nivel 2','US$500','~1,5 M',C['sverde'],280),('Nivel 3','US$1.000','~3 M',C['samar'],330),('Nivel 4','US$2.000','~6,1 M',C['smarron'],380),('Nivel 5','US$5.000','~15,2 M',C['marron'],430)]
sw_=(W-4*20)/5; top=y+430
for i,(n,usd,vis,bg,hh) in enumerate(lv):
    x=i*(sw_+20); yy=top-hh; dark=(bg==C['marron'])
    s.rect(x,yy,sw_,hh,bg,32)
    s.chip(x+28,yy+28,n,C['blanco'])
    s.text(x+28,yy+78,usd,'numc',C['blanco'] if dark else C['tinta'])
    s.text(x+28,yy+132,vis+' vistas largas','cuef',C['blanco'] if dark else C['tinta'])
    s.text(x+28,yy+160,'por mes con RPM US$0,33','peq',C['arena'] if dark else C['suave'])
s.head(sw_*4+sw_-150,top-430-118,118)
y=top+24
s.text(0,y,'Vistas necesarias = objetivo ÷ 0,33 × 1.000. Solo videos largos; los Shorts suman poco con este RPM.','peq',C['suave']); y+=56
s.text(0,y,'Finanzas del mes · completar','eti',C['marron']); y+=40
fw=980; fy=y
for lab,hl in [('Gastos de inteligencia artificial',False),('Costos de producción',False),('Ingresos brutos',False),('Ganancia neta',True)]:
    s.rect(0,fy,fw,72,C['marron'] if hl else C['blanco'],20,None if hl else C['linea'],2)
    s.text(32,fy+22,lab,'cuef',C['blanco'] if hl else C['tinta']); s.text(fw-32,fy+22,'US$ 0','cuef',C['blanco'] if hl else C['marron'],'end')
    fy+=84
px=fw+24; pw=(W-px-24)/2; ph=fy-y-12
for i,(n,bg) in enumerate([('Socio 1',C['sceles']),('Socio 2',C['sverde'])]):
    x=px+i*(pw+24); s.rect(x,y,pw,ph,bg,32)
    s.head(x+pw/2-45,y+28,90)
    s.text(x+pw/2,y+136,n,'sub',C['tinta'],'middle'); s.text(x+pw/2,y+178,'50 %','numc',C['marron'],'middle'); s.text(x+pw/2,y+236,'US$ 0','cuef',C['tinta'],'middle')
y=fy+36
aw=(W-40)/3
for i,(t,d1,d2,bg) in enumerate([('No son ingresos garantizados','Simulación orientativa con un RPM de','referencia; el real puede ser otro.',C['samar']),('Depende de muchas cosas','Audiencia, país de los espectadores,','elegibilidad publicitaria y reglas de YouTube.',C['sceles']),('Contenido infantil','Tiene restricciones publicitarias propias:','anuncios no personalizados.',C['sverde'])]):
    x=i*(aw+20); s.rect(x,y,aw,140,bg,32); s.text(x+28,y+26,t,'sub',C['tinta']); s.text(x+28,y+74,d1,'peq',C['suave']); s.text(x+28,y+98,d2,'peq',C['suave'])
y+=140
open('bruno-bloque-07-rentabilidad.svg','w').write(s.svg(y,'BRUNO — 07 Rentabilidad (contenido)'))
print(h06,y)
