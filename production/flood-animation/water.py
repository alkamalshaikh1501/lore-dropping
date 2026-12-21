"""Deterministic shallow-angle flood shading with directional wave trains."""
import numpy as np

def smooth(lo, hi, x):
    u = np.clip((x-lo)/(hi-lo), 0, 1)
    return u*u*(3-2*u)

def noise(x, y):
    """Continuous value noise for suspended silt, shear, and foam breakup."""
    ix, iy = np.floor(x), np.floor(y)
    fx, fy = x-ix, y-iy
    fx, fy = fx*fx*(3-2*fx), fy*fy*(3-2*fy)
    def corner(dx, dy):
        value = np.sin((ix+dx)*127.1+(iy+dy)*311.7)*43758.5453
        return value-np.floor(value)
    left = corner(0,0)*(1-fx)+corner(1,0)*fx
    right = corner(0,1)*(1-fx)+corner(1,1)*fx
    return left*(1-fy)+right*fy

SURGE_TIME = 5.6
FLASH_TIME = 6.08

class FloodWater:
    def __init__(self,width,height,first_row):
        self.rows = slice(first_row,height)
        u,v = np.meshgrid(np.arange(width,dtype=np.float32)/width,
                          np.arange(first_row,height,dtype=np.float32)/height)
        self.u,self.v = u,v
        self.distance = np.maximum(.055, v-.28)
        self.x = (u-.5)*5.0/self.distance
        self.z = 2.25/self.distance
        self.silt = noise(self.x*.32,self.z*.43)
        self.paper = noise(u*530,v*450)
        self.mottle = noise(self.x*.7,self.z*1.1)
        self.brush = noise(self.x*38,self.z*47)+.6*noise(self.x*67,self.z*72)
        # The authored bank rises to the right and leaves the broad left channel open.
        self.shore = np.interp(u[0], [0,.15,.34,.50,.65,.81,1], [.385,.392,.425,.467,.52,.558,.64])
        self.shore = self.shore[None,:]+.017*(self.silt-.5)

    def render(self,t,flash):
        x,z = self.x,self.z
        advected = noise(x*.40-t*.32,z*.47+t*.27)
        shear = noise(x*.74-t*.62,z*.58+t*.52)
        bend = 5.8*(advected-.5) + 1.94*(shear-.5)
        phase = 1.25*x + 2.46*z + 4.4*t + bend
        push = (.34 + .38*smooth(1.0,8.5,t) + .38*np.exp(-((t-SURGE_TIME)/.91)**2))
        push *= .52+.68*smooth(.18,.81,advected)
        # Two direction families cross over a persistent current. Skew piles the
        # main crests toward their leading edge, where the whitewater is born.
        p = phase+.52*np.sin(phase-.82)
        swell = np.sin(p)
        flank = np.cos(p)*(1+.52*np.cos(phase-.82))
        q = 2.95*x-1.95*z-3.44*t+3.25*shear
        r = .62*x+5.9*z+7.1*t+1.46*np.sin(q)
        fine = np.sin(q)*.30 + np.sin(r)*.16
        chop = 9.9*x+13.2*z+13.5*t+5.2*shear
        capillary = np.sin(19.9*x-22.5*z-19*t+7.3*advected)+.57*np.sin(31.6*x+41.3*z+29*t+6*shear)
        gx = push*flank*.95 + .67*np.cos(q)+.21*np.cos(r)+.081*np.cos(chop)
        gz = push*flank*1.62 - .50*np.cos(q)+.57*np.cos(r)+.094*np.cos(chop)
        ny = 1/np.sqrt(1+gx*gx+gz*gz)
        reflection = np.maximum(0,(.41*gx+.66+.39*gz)*ny)
        fresnel = (1-np.clip(ny*(.35+.54*self.distance),0,1))**2.25
        glint = np.minimum(1,reflection)**10 * (.12 + .28*self.u) * (.35+.65*advected)
        silica = noise(x*.69-t*.54,z*.78+t*.70)
        pigment = .35*silica+.21*self.silt+.12*self.paper+.25*self.mottle
        height = push*swell+fine
        lit = np.clip(.22+ .30*reflection + .42*height + .24*pigment + .046*capillary + .036*self.brush, 0, 1)
        warm = smooth(.48,.99,self.u)*(.42+.58*silica)
        deep = np.stack([14+42*warm,43+16*warm,49-9*warm],axis=-1)
        light = np.stack([96+77*warm,149+26*warm,151+9*warm],axis=-1)
        rgb = deep+(light-deep)*lit[...,None]
        rgb += (11*fresnel+93*glint+flash*21+9*(self.paper-.5))[...,None]*np.array([.84,1,1.04])
        foam_noise = noise(x*2.4-t*1.33,z*3.7+t*2.1)
        grain = noise(x*7.7-t*2.05,z*9.1+t*3.8)
        fine_foam = noise(x*17.4-t*4.51,z*28.7+t*7.2)
        curl = np.sin(p + .29 + .77*(foam_noise-.5) + .42*np.sin(r)+.37*grain)
        break_strength = .48+.48*smooth(.22,.66,silica)
        stipple = smooth(.30,.72,.47*fine_foam+.30*self.brush+.19*capillary)
        breaker = smooth(.87,.993,curl) * smooth(.49,.85,.56*break_strength+.27*foam_noise+.24*grain+.23*fine_foam)
        breaker *= smooth(.25,.53,advected+.22*silica)*(.70+.44*stipple)
        wake = smooth(.28,.75,swell) * smooth(.59,.84,.40*foam_noise+.26*grain+.34*fine_foam) * .69
        # Streaks of foam detach and stretch in the velocity field behind a crest.
        strand = .5+.5*np.sin(4.5*x+9.8*z+8.65*t+3.5*shear+2.2*grain)
        wake += .42*smooth(.82,.999,strand)*smooth(.39,.78,.58*grain+.37*stipple)*smooth(-.18,.73,height+.26)
        foam = np.clip((breaker+wake)*(.46+.55*push),0,.96)
        pearl = np.stack([173+73*warm,197+42*warm,194+26*warm],axis=-1)
        rgb = rgb*(1-foam[...,None])+pearl*foam[...,None]
        # As the flood head builds, the advancing wet edge climbs the terraces.
        rise = .046*smooth(.5,9.8,t)
        edge = self.shore-rise + .006*np.sin(self.u*18+t*2.25)+.006*height
        coverage = smooth(-.018,.050,self.v-edge)
        bankwash = (1-smooth(.003,.027,np.abs(self.v-edge-.011)))*smooth(.57,.88,foam_noise)
        rgb += bankwash[...,None]*np.array([34,38,33])
        return np.uint8(np.clip(rgb,0,255)), np.uint8(255*coverage), breaker*coverage
