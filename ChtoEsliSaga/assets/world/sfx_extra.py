import numpy as np
from soundlib import SR, lp, hp, bp, nz
def rotor(dur, f0=11.0, f1=None):
    n=int(dur*SR); f=np.full(n,f0) if f1 is None else np.linspace(f0,f1,n)
    ph=2*np.pi*np.cumsum(f)/SR; am=(0.5+0.5*np.sin(ph))**3
    x=lp(nz(n),700)*am+0.35*lp(nz(n),160)
    x*=np.minimum(1,np.arange(n)/(0.4*SR)); x*=np.minimum(1,(n-np.arange(n))/(0.3*SR))
    return x/(np.abs(x).max()+1e-9)
def wind(dur):
    n=int(dur*SR); tt=np.arange(n)/SR; am=.55+.45*np.sin(2*np.pi*.17*tt)*np.sin(2*np.pi*.07*tt+1)
    x=bp(nz(n),180,900)*am; x*=np.minimum(1,np.arange(n)/(0.8*SR)); x*=np.minimum(1,(n-np.arange(n))/(0.6*SR))
    return x/(np.abs(x).max()+1e-9)
def hum(dur, f=55.0):
    n=int(dur*SR); tt=np.arange(n)/SR
    x=np.sin(2*np.pi*f*tt)+.5*np.sin(2*np.pi*f*2.01*tt)+.25*np.sin(2*np.pi*f*3.02*tt)
    x*= .75+.25*np.sin(2*np.pi*.5*tt); x*=np.minimum(1,np.arange(n)/(0.5*SR)); x*=np.minimum(1,(n-np.arange(n))/(0.5*SR))
    return lp(x,600)/2
