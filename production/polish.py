"""Add practical set depth and a coloured horizon to the later opening shots."""
import bpy
from math import sin, pi
import random

scene=bpy.context.scene
rng=random.Random(57)

def material(name,rgb):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*rgb,1)
    return m

def shape(name,vertices,faces,mat):
    geo=bpy.data.meshes.new(name)
    geo.from_pydata(vertices,[],faces)
    geo.update()
    o=bpy.data.objects.new(name,geo)
    scene.collection.objects.link(o)
    geo.materials.append(mat)
    return o

def box(name,x,y,z,w,d,h,mat):
    verts=[(x+i*w/2,y+j*d/2,z+k*h/2) for k in (-1,1) for j in (-1,1) for i in (-1,1)]
    return shape(name,verts,[(0,2,3,1),(4,5,7,6),(0,1,5,4),(1,3,7,5),(2,6,7,3),(0,4,6,2)],mat)

warm=material("Gold stone inlays",(.66,.36,.14))
brown=material("Terracotta rear wall",(.39,.19,.105))
ink=material("Wall niches",(.07,.09,.10))
arch=material("High window opening",(.41,.58,.64))
pale=material("Sunlit stone rim",(.76,.56,.32))
box("Distant contained archive end",0,16.7,2.45,6.4,.26,4.9,brown)
for i,x in enumerate((-2.32,-1.18,0,1.18,2.32)):
    box("Archival niche",x,16.51,2.16,.78,.15,2.48,ink)
    box("Limestone lintel",x,16.38,3.42,1.01,.21,.17,pale)
    for h in (.95,2.72):
        box("Gold inlay",x,16.34,h,.87,.08,.05,warm)
    if i in (1,2,3):
        box("Recessed daylight",x,16.43,2.49,.59,.03,.54,arch)
    for j in range(3):
        box("Niche shelf",x,16.34,1.21+.29*j,.73,.27,.058,pale)
        for k in range(5):
            box("Tied manuscript quire",x-.27+.12*k,16.13,1.27+.29*j,.094,.10,
                .086+rng.random()*.06,warm if k%3==0 else brown)
for x in (-2.15,2.15):
    box("Warm floor edge",x,11.8,.063,.028,9.0,.03,warm)

# Layered atmospheric backdrops sit beyond the actual modelled mountains.
colors=[(.72,.53,.33),(.68,.56,.44),(.59,.55,.50),(.48,.51,.54),
        (.43,.52,.60),(.38,.51,.63),(.34,.48,.61),(.32,.45,.59)]
for i,c in enumerate(colors):
    y=85
    z=-4+i*7.8
    shape("Distant atmospheric layer",[(0,y,z),(98,y,z),(98,y,z+7.81),(0,y,z+7.81)],
        [(0,1,2,3)],material("Horizon gradient "+str(i),c))
for i in range(7):
    x=22+i*9
    y=71+i*.42
    z=20+3.0*sin(i*.73)
    w=6+i*.5
    verts=[(x-w,y,z),(x-w*.61,y,z+.45),(x-w*.16,y,z+.80),(x+w*.3,y,z+.62),
           (x+w,y,z+.26),(x+w*.49,y,z-.14),(x-w*.55,y,z-.23)]
    shape("High haze bank",verts,[(0,1,2,3,4,5,6)],material("Cloud haze "+str(i),(.57,.58,.60)))
