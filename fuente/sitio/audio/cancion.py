# «Siesta en Fa»: canción original de Siete vidas. Se sintetiza acá, nota por nota, sin muestras de nadie.
import numpy as np,subprocess,sys
from scipy.signal import butter,sosfilt,fftconvolve
SR=44100;BPM=72;B=60/BPM;BARS=32;N=int(round(BARS*4*B*SR));rng=np.random.default_rng(7);T=N/SR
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
sw=.085*B # el corchea de atrás llega tarde: eso es el arrastre
def tiempo(bar,q):fr=q%1;return bar*4*B+q*B+(sw*2 if abs(fr-.5)<.01 else sw if abs(fr-.75)<.01 or abs(fr-.25)<.01 else 0)
for b,ch in enumerate(FORMA):
    pares=[(ch,0,4)] if isinstance(ch,str) else [(ch[0],0,2),(ch[1],2,2)]
    for k,q0,l in pares:
        r,ns=C[k];h=lambda:rng.normal(0,.007)
        for i,n in enumerate(ns):pon(piano(n,l*B*.9,.5+rng.uniform(-.05,.05)),tiempo(b,q0)+i*.018+h(),.21,-.35+.2*i,.35)
        if l==4:
            q=[2.5,1.5,2.75][b%3]
            for i,n in enumerate(ns[1:]):pon(piano(n,B*.7,.32),tiempo(b,q)+i*.008+h(),.18,-.2+.2*i,.3)
        pon(bajo(r+(12 if r<31 else 0),B*(1.4 if l==4 else 1.6),.9),tiempo(b,q0),.13)
        if l==4:pon(bajo(r+(12 if r<31 else 0)+(7 if b%4==1 else 0),B*.8,.75),tiempo(b,2.5),.11)
    # Primera vuelta liviana, después entra la batería; descansa al final de cada mitad.
    if b>=4:
        if b%16!=15:
            pon(bombo(1),tiempo(b,0),.17);pon(bombo(.8),tiempo(b,[2.5,1.75][b%2]),.13)
            for q in(1,3):pon(caja(1),tiempo(b,q)+.012,.13,.05,.25)
        for q in np.arange(0,4,.5):pon(plato(1 if q%1 else .7),tiempo(b,q)+rng.normal(0,.004),.035,.25)
# Melodía propia: (compás, tiempo, nota). Frases cortas y mucho aire.
ME=[(8,.5,77),(8,1.5,74),(8,2,72),(9,.5,73),(9,1,76),(9,2.5,72),(10,0,74),(10,1.5,69),(10,2.5,72),(11,1,70),(11,2.5,69),(12,.5,65),(12,1.5,69),(12,2.5,74),(13,.5,72),(13,2,69),(14,.5,70),(14,1,69),(14,2.5,65),(15,.5,67),
(17,2.5,72),(17,3,74),(18,.5,77),(18,2,74),(19,1,72),(21,2.5,69),(21,3,72),(22,.5,74),(22,1.5,70),(22,2.5,69),(23,1,67),
(24,.5,77),(24,1.5,81),(24,2.5,79),(25,.5,76),(25,2,73),(26,0,74),(26,1,77),(26,2.5,72),(27,1,75),(27,2.5,72),(28,.5,74),(28,1.5,77),(28,2.5,74),(29,.5,72),(29,2.5,69),(30,.5,70),(30,1.5,74),(30,2.5,69),(31,.5,65)]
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
if len(sys.argv)>1:
    Y=X.copy();a=int(1.2*SR);z=int(4.5*SR);Y[:a]*=np.linspace(0,1,a)[:,None]**1.5;Y[-z:]*=np.linspace(1,0,z)[:,None]**1.5 # entra y sale suave: la vuelta suena a pausa
    a=(Y*32767).astype('<i2').tobytes()
    subprocess.run(['ffmpeg','-y','-loglevel','error','-f','s16le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','80k','-metadata','title=Siesta en Fa','-metadata','artist=Siete vidas',sys.argv[1]],input=a,check=True)
r=np.sqrt((X**2).mean());print('dura',round(T,2),'pico',round(np.abs(X).max(),2),'rms dB',round(20*np.log10(r),1),'salto en la unión',round(np.abs(X[0]-X[-1]).max(),4))
s=np.abs(np.fft.rfft(X.mean(1)))**2;fr=np.fft.rfftfreq(N,1/SR);print({n:round(100*s[(fr>=a)&(fr<b)].sum()/s.sum(),1) for n,a,b in(('grave',20,150),('medio grave',150,500),('medio',500,2000),('agudo',2000,12000))})
w=int(4*B*SR);print('por compás dB',[round(20*np.log10(np.sqrt((X[k*w:(k+1)*w]**2).mean()))) for k in range(BARS)])
