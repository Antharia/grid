import math, random, struct, wave
from pathlib import Path
SR=44100
rng=random.Random(44)
root=Path(__file__).parent/'samples'
def save(name,duration,fn):
    data=[]
    for n in range(round(SR*duration)):
        t=n/SR
        x=fn(t)*min(1,t/.001)*min(1,(duration-t)/.004)
        data.append(x)
    peak=max(abs(x) for x in data)
    with wave.open(str(root/f'{name}.wav'),'wb') as f:
        f.setparams((1,2,SR,0,'NONE','not compressed'))
        f.writeframes(b''.join(struct.pack('<h',round(x/peak*.80*32767)) for x in data))
save('kick',.28,lambda t: math.sin(2*math.pi*(49*t+100*.025*(1-math.exp(-t/.025))))*math.exp(-t/0.065))
save('snare',.19,lambda t: (.78*rng.uniform(-1,1)+.22*math.sin(2*math.pi*183*t))*math.exp(-t/.044))
last=0
def hat(t):
    global last
    n=rng.uniform(-1,1); x=n-last;last=n
    return x*math.exp(-t/.020)
save('hat',.09,hat)
save('perc',.19,lambda t: (.7*math.sin(2*math.pi*380*t)+.3*math.sin(2*math.pi*641*t))*math.exp(-t/.04))
