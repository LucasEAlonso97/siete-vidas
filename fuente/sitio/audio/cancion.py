# Canciones originales de Siete vidas. Se sintetizan acá, nota por nota, sin muestras de nadie.
# Uso: python3 cancion.py fa|manta|pistas salida.mp3
import numpy as np,subprocess,sys
from scipy.signal import butter,sosfilt,fftconvolve
QUE=sys.argv[1] if len(sys.argv)>1 else 'fa'
SR=44100;BPM={'fa':72,'manta':60,'pistas':80}[QUE];B=60/BPM;BARS={'fa':32,'manta':24,'pistas':32}[QUE];N=int(round(BARS*4*B*SR));rng=np.random.default_rng({'fa':7,'manta':21,'pistas':5}[QUE]);T=N/SR
f=lambda m:440*2**((m-69)/12)
L=np.zeros(N);Rr=np.zeros(N);SL=np.zeros(N);SR_=np.zeros(N)
def pon(x,t,g=1,pan=0,rev=.0):
    i=int(t*SR)%N;idx=(i+np.arange(len(x)))%N;l=np.cos((pan+1)*np.pi/4);r=np.sin((pan+1)*np.pi/4)
    np.add.at(L,idx,x*g*l);np.add.at(Rr,idx,x*g*r)
    if rev:np.add.at(SL,idx,x*g*l*rev);np.add.at(SR_,idx,x*g*r*rev)
lp=lambda x,c,o=2:sosfilt(butter(o,c/(SR/2),'low',output='sos'),x);hp=lambda x,c,o=2:sosfilt(butter(o,c/(SR/2),'high',output='sos'),x)
def piano(m,d,v):# piano eléctrico blando
    t=np.arange(int((d+.9)*SR))/SR;w=2*np.pi*f(m);env=np.minimum(t/.012,1)*np.exp(-t*(.75+m/110))*np.where(t<d,1,np.exp(-(t-d)*7))
    x=np.sin(w*t+1.1*v*np.exp(-t*5)*np.sin(w*t))+.22*np.sin(2*w*t+.4)*np.exp(-t*3)+.05*np.sin(w*7*t)*np.exp(-t*22)
    return x*env*v*(1+.12*np.sin(2*np.pi*4.3*t))
def cajita(m,v):# melodía: kalimba suave
    t=np.arange(int(2.4*SR))/SR;w=2*np.pi*f(m);return (np.sin(w*t)+.28*np.sin(2.01*w*t)*np.exp(-t*6)+.10*np.sin(5.4*w*t)*np.exp(-t*30))*np.minimum(t/.004,1)*np.exp(-t*2.3)*v
def bajo(m,d,v):
    t=np.arange(int((d+.15)*SR))/SR;w=2*np.pi*f(m);return (np.sin(w*t)+.45*np.sin(2*w*t)*np.exp(-t*2)+.12*np.sin(3*w*t)*np.exp(-t*4))*np.minimum(t/.02,1)*np.where(t<d,1,np.exp(-(t-d)*30))*np.exp(-t*.5)*v
def bombo(v):t=np.arange(int(.32*SR))/SR;return np.sin(2*np.pi*(48*t+ 5.2*(1-np.exp(-t*28))))*np.exp(-t*11)*np.minimum(t/.003,1)*v
def caja(v):t=np.arange(int(.26*SR))/SR;return (lp(hp(rng.normal(size=len(t)),700),3600)*np.exp(-t*20)*.7+np.sin(2*np.pi*185*t)*np.exp(-t*26)*.5)*v
def plato(v,d=60):t=np.arange(int(.12*SR))/SR;return lp(hp(rng.normal(size=len(t)),5200),9000)*np.exp(-t*d)*v
# Acordes: raíz del bajo y notas de la mano derecha.
C={'Bb':(34,[62,65,69,72]),'Am':(33,[60,64,67,72]),'Gm':(31,[58,62,65,69]),'Cs':(36,[58,62,65,67]),'F':(29,[57,60,64,67]),'Dm':(38,[60,65,69,76]),'C7':(36,[58,64,67,70]),'A7':(33,[61,65,67,72]),'F9':(29,[57,63,67,72]),'Cm':(36,[58,63,67,70]),'D7':(38,[60,66,69,75])}
A1=['Bb','Am','Gm','Cs','F','Dm','Gm','C7'];B1=['Bb','A7','Dm',('Cm','F9'),'Bb',('Am','D7'),'Gm','Cs'];FORMA=A1+B1+A1+B1
C.update({'G':(31,[59,62,66,69]),'Em':(40,[59,62,67,71]),'CM':(36,[59,64,67,71]),'D':(38,[57,62,64,69]),'Bm':(35,[57,62,66,69]),'Am7':(33,[60,64,67,71]),'Dm9':(38,[60,64,65,69]),'Gm9':(31,[58,62,65,69]),'Bbm':(34,[62,65,69,72]),'A7b':(33,[61,67,70,76]),'Em7b':(40,[58,62,67,70]),'FM':(41,[57,60,64,69])})
if QUE=='manta':FORMA=['G','CM','G','CM','Em','Bm','Am7','D']+['CM','Bm','Am7','G','CM','Em','Am7','D']+['G','CM','G','CM','Em','CM',('Am7','D'),'G']
if QUE=='pistas':X1=['Dm9','Dm9','Gm9','Dm9','Bbm','Em7b','A7b','Dm9'];X2=['Gm9','C7','FM','Bbm','Em7b','A7b','Dm9',('Em7b','A7b')];FORMA=X1+X2+X1+X2

sw=.085*B # el corchea de atrás llega tarde: eso es el arrastre
def tiempo(bar,q):fr=q%1;return bar*4*B+q*B+(sw*2 if abs(fr-.5)<.01 else sw if abs(fr-.75)<.01 or abs(fr-.25)<.01 else 0)
for b,ch in enumerate(FORMA):
    pares=[(ch,0,4)] if isinstance(ch,str) else [(ch[0],0,2),(ch[1],2,2)]
    if QUE=='pistas':# contrabajo que camina, de a una nota por tiempo
        for q in range(4):
            k=pares[min(len(pares)-1,q*len(pares)//4)][0];ra=C[k][0];ra+=12 if ra<33 else 0;sig=FORMA[(b+1)%BARS];sr=C[sig if isinstance(sig,str) else sig[0]][0];sr+=12 if sr<33 else 0
            n=ra+[0,(3 if k in('Dm9','Gm9','Em7b') else 4),7,0][q] if q<3 else sr+(1 if b%2 else -1)
            pon(bajo(n,B*.82,.85),tiempo(b,q),.12)
    for k,q0,l in pares:
        r,ns=C[k];h=lambda:rng.normal(0,.007)
        for i,n in enumerate(ns):pon(piano(n,l*B*.9,.5+rng.uniform(-.05,.05)),tiempo(b,q0)+i*.018+h(),.21,-.35+.2*i,.35)
        if l==4 and QUE=='manta':# arpegio lento, como una cajita de música
            for q,i in((1,0),(1.5,1),(2,2),(2.5,3),(3,2)):pon(cajita(ns[i]+12,.5),tiempo(b,q)+h(),.07,-.3+.2*i,.6)
        if l==4 and QUE!='manta':
            q=[2.5,1.5,2.75][b%3]
            for i,n in enumerate(ns[1:]):pon(piano(n,B*.7,.32),tiempo(b,q)+i*.008+h(),.18,-.2+.2*i,.3)
        if QUE!='pistas':pon(bajo(r+(12 if r<31 else 0),B*(1.4 if l==4 else 1.6),.9),tiempo(b,q0),.13)
        if l==4 and QUE=='fa':pon(bajo(r+(12 if r<31 else 0)+(7 if b%4==1 else 0),B*.8,.75),tiempo(b,2.5),.11)
    # Primera vuelta liviana, después entra la batería; descansa al final de cada mitad.
    if QUE=='pistas' and b>=2:# escobillas y chasquido
        for q in(1,3):pon(plato(1.3,26),tiempo(b,q),.05,-.2,.2);pon(hp(caja(.7),900),tiempo(b,q)+.01,.05,.1,.5)
        for q in(0,1,1.75,2,3,3.75):pon(plato(.8 if q%1 else 1,34),tiempo(b,q)+rng.normal(0,.004),.03,.3)
    if QUE=='fa' and b>=4:
        if b%16!=15:
            pon(bombo(1),tiempo(b,0),.17);pon(bombo(.8),tiempo(b,[2.5,1.75][b%2]),.13)
            for q in(1,3):pon(caja(1),tiempo(b,q)+.012,.13,.05,.25)
        for q in np.arange(0,4,.5):pon(plato(1 if q%1 else .7),tiempo(b,q)+rng.normal(0,.004),.035,.25)
# Melodía propia: (compás, tiempo, nota). Frases cortas y mucho aire.
ME=[(8,.5,77),(8,1.5,74),(8,2,72),(9,.5,73),(9,1,76),(9,2.5,72),(10,0,74),(10,1.5,69),(10,2.5,72),(11,1,70),(11,2.5,69),(12,.5,65),(12,1.5,69),(12,2.5,74),(13,.5,72),(13,2,69),(14,.5,70),(14,1,69),(14,2.5,65),(15,.5,67),
(17,2.5,72),(17,3,74),(18,.5,77),(18,2,74),(19,1,72),(21,2.5,69),(21,3,72),(22,.5,74),(22,1.5,70),(22,2.5,69),(23,1,67),
(24,.5,77),(24,1.5,81),(24,2.5,79),(25,.5,76),(25,2,73),(26,0,74),(26,1,77),(26,2.5,72),(27,1,75),(27,2.5,72),(28,.5,74),(28,1.5,77),(28,2.5,74),(29,.5,72),(29,2.5,69),(30,.5,70),(30,1.5,74),(30,2.5,69),(31,.5,65)]
if QUE=='manta':ME=[(4,1,83),(4,3,79),(5,1,78),(6,0,76),(6,2,76),(7,1,74),(8,.5,79),(8,2,83),(9,1,81),(9,3,78),(10,1,76),(11,0,74),(12,.5,76),(12,2,79),(13,1,83),(14,0,79),(14,2,76),(15,1,74),(20,1,79),(21,0,76),(21,2,74),(22,1,76),(22,3,69),(23,1,71)]
if QUE=='pistas':ME=[(4,.5,74),(4,1.5,77),(4,2.5,69),(5,1,70),(5,2.5,67),(6,.5,73),(6,1.5,76),(7,.5,74),(8,.5,74),(8,1.5,77),(8,2.5,74),(9,1,76),(9,2.5,72),(10,.5,72),(10,1.5,69),(11,1,74),(11,2.5,72),(12,.5,67),(12,2,70),(13,.5,73),(13,1.5,76),(14,.5,74),
 (17,2.5,69),(17,3,72),(18,.5,74),(18,2.5,72),(20,.5,77),(20,1.5,74),(20,2.5,72),(21,1,70),(22,.5,73),(22,2,76),(23,.5,74),(24,.5,77),(24,1.5,74),(24,2.5,72),(25,.5,76),(25,2,72),(26,1,69),(26,2.5,72),(27,1,74),(28,.5,70),(28,2,67),(29,.5,73),(29,2,70),(30,.5,74)]
for b,q,n in ME:pon(cajita(n,rng.uniform(.75,1)),tiempo(b,q)+rng.normal(0,.008),.15,.22,.6)
# Reverberación chica, circular para que la vuelta no se note.
nr=int(1.5*SR);t=np.arange(nr)/SR
for S,D in((SL,L),(SR_,Rr)):
    ir=lp(hp(rng.normal(size=nr),250),3800)*np.exp(-t*4.2);ir/=np.sqrt((ir**2).sum());y=fftconvolve(np.concatenate([S,np.zeros(nr)]),ir)[:N+nr];y[:nr]+=y[N:N+nr];D+=y[:N]*.55
# Disco viejo: siseo y algún crujido, apenas.
for D in(L,Rr):D+=lp(rng.normal(size=N),4200)*.0016
for _ in range(int(T*2.2)):
    k=int(rng.integers(0,N-200));D=L if rng.random()<.5 else Rr;D[k:k+60]+=rng.normal(size=60)*np.exp(-np.arange(60)/11)*rng.uniform(.004,.016)
# Cinta: el tono flota un poco (vueltas enteras por ciclo), se redondea arriba y satura suave.
i=np.arange(N);war=26*np.sin(2*np.pi*i/N*52)+9*np.sin(2*np.pi*i/N*311);o=[]
for D in(L,Rr):
    x=np.interp((i+war)%N,np.arange(N+1),np.append(D,D[0]));w=np.concatenate([x[-SR:],x]);w=lp(hp(w,35),5600)[SR:];o.append(np.tanh(w*1.5)/1.5)
X=np.stack(o,1);X*=.5/np.abs(X).max()
if len(sys.argv)>2:
    Y=X.copy();a=int(1.2*SR);z=int(4.5*SR);Y[:a]*=np.linspace(0,1,a)[:,None]**1.5;Y[-z:]*=np.linspace(1,0,z)[:,None]**1.5 # entra y sale suave: la vuelta suena a pausa
    a=(Y*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','80k','-metadata','title='+{'fa':'Siesta en Fa','manta':'Manta de retazos','pistas':'Bigotes y sombrero'}[QUE],'-metadata','artist=Siete vidas',sys.argv[2]],input=a,check=True)
r=np.sqrt((X**2).mean());print('dura',round(T,2),'pico',round(np.abs(X).max(),2),'rms dB',round(20*np.log10(r),1),'salto en la unión',round(np.abs(X[0]-X[-1]).max(),4))
s=np.abs(np.fft.rfft(X.mean(1)))**2;fr=np.fft.rfftfreq(N,1/SR);print({n:round(100*s[(fr>=a)&(fr<b)].sum()/s.sum(),1) for n,a,b in(('grave',20,150),('medio grave',150,500),('medio',500,2000),('agudo',2000,12000))})
w=int(4*B*SR)
if '-v' in sys.argv:print('por compás dB',[round(20*np.log10(np.sqrt((X[k*w:(k+1)*w]**2).mean()))) for k in range(BARS)])
