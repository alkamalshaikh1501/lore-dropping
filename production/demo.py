"""Create the 20-second Nuh opening as a connected set of 3D editorial shots."""
import bpy
from math import pi, sin, cos
from mathutils import Vector
from pathlib import Path
import random
import sys
import os

work = Path(sys.argv[sys.argv.index("--") + 1])
mode = sys.argv[sys.argv.index("--") + 2]
rng = random.Random(17)
bpy.ops.object.select_all(action="SELECT")
bpy.ops.object.delete(use_global=False)
scene = bpy.context.scene
scene.render.engine = "CYCLES" if mode == "cycles" else "BLENDER_EEVEE_NEXT" if mode == "eevee" else "BLENDER_WORKBENCH"
scene.render.resolution_x = 1280
scene.render.resolution_y = 720
scene.render.resolution_percentage = int(os.environ.get("LORE_SCALE", "100"))
scene.render.fps = 30
scene.frame_start, scene.frame_end = 1, 600
scene.render.image_settings.file_format = "PNG"
scene.render.image_settings.color_mode = "RGB"
scene.render.film_transparent = False
scene.render.threads_mode = "FIXED"
scene.render.threads = 2
scene.view_settings.view_transform = "AgX" if mode != "workbench" else "Standard"
if mode == "eevee":
    scene.eevee.taa_render_samples = 8
scene.world.color = (.33,.25,.20)
scene.world.use_nodes = True
world = scene.world.node_tree.nodes["Background"]
world.inputs["Color"].default_value = (.21,.29,.44,1)
world.inputs["Strength"].default_value = .48
shading = scene.display.shading
shading.light = "STUDIO"
shading.studiolight_rotate_z = -.5
shading.color_type = "MATERIAL"
shading.show_shadows = True
shading.show_cavity = True
shading.cavity_type = "BOTH"
shading.curvature_ridge_factor = 1.25
shading.curvature_valley_factor = 1.05
shading.show_specular_highlight = True
shading.background_type = "WORLD"

def mat(name, c, rough=.82, noise=0, metal=0, glow=0):
    m=bpy.data.materials.new(name)
    m.diffuse_color=(*c,1)
    m.use_nodes=True
    nodes=m.node_tree.nodes
    bs=nodes["Principled BSDF"]
    bs.inputs["Base Color"].default_value=(*c,1)
    bs.inputs["Roughness"].default_value=rough
    bs.inputs["Metallic"].default_value=metal
    if glow:
        bs.inputs["Emission Color"].default_value=(*c,1)
        bs.inputs["Emission Strength"].default_value=glow
    if noise:
        n=nodes.new("ShaderNodeTexNoise")
        n.inputs["Scale"].default_value=5
        n.inputs["Detail"].default_value=3
        r=nodes.new("ShaderNodeValToRGB")
        for el,f in zip(r.color_ramp.elements,(.64,1.19)):
            el.color=(*(min(1,v*f) for v in c),1)
        bump=nodes.new("ShaderNodeBump")
        bump.inputs["Strength"].default_value=noise
        bump.inputs["Distance"].default_value=.12
        links=m.node_tree.links
        links.new(n.outputs["Fac"],r.inputs["Fac"])
        links.new(r.outputs["Color"],bs.inputs["Base Color"])
        links.new(n.outputs["Fac"],bump.inputs["Height"])
        links.new(bump.outputs["Normal"],bs.inputs["Normal"])
    return m

sand=mat("Silt and sand",(.37,.22,.12),noise=.24)
stone=[mat(f"Sandstone {i}",c,noise=.36) for i,c in enumerate(((.36,.22,.14),(.53,.35,.23),(.62,.43,.28),(.42,.27,.21),(.68,.48,.31)))]
dark=mat("Archive basalt",(.065,.073,.082),noise=.28)
wood=mat("Cedar",(.105,.040,.024),noise=.18)
gold=mat("Aged hammered brass",(.61,.34,.12),.35,.08,.46)
paper=mat("Rag manuscript paper",(.72,.55,.34),noise=.085)
ink=mat("Carbon ink",(.047,.030,.018))
shade=mat("Recesses",(.055,.041,.039))
leaf=[mat("Dry leaf",c) for c in ((.14,.22,.105),(.25,.31,.15),(.34,.36,.18))]
sky=mat("Sky",(.22,.32,.41),glow=.6)
flame=mat("Lamplight",(.98,.34,.075),glow=9)
ridge=[mat(f"Atmospheric ridge {i}",c,noise=.065) for i,c in enumerate(((.37,.27,.23),(.40,.37,.35),(.38,.41,.43),(.30,.36,.43)))]

def use(o,name,m):
    o.name=name
    if m:o.data.materials.append(m)
    return o

def cube(name,loc,dim,m,bevel=0):
    x,y,z=(v/2 for v in dim)
    vertices=[(-x,-y,-z),(x,-y,-z),(x,y,-z),(-x,y,-z),
              (-x,-y,z),(x,-y,z),(x,y,z),(-x,y,z)]
    faces=[(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
    o=mesh(name,vertices,faces,[m]);o.location=loc
    if bevel:
        b=o.modifiers.new("Worn edges","BEVEL")
        b.width=bevel
        b.segments=2
    return o

def cyl(name,loc,r,depth,m,count=12):
    v=[(r*cos(i*2*pi/count),r*sin(i*2*pi/count),z) for z in (-depth/2,depth/2) for i in range(count)]
    faces=[tuple(reversed(range(count))),tuple(range(count,2*count))]
    faces.extend((i,(i+1)%count,(i+1)%count+count,i+count) for i in range(count))
    o=mesh(name,v,faces,[m]);o.location=loc
    return o


def mesh(name,vertices,faces,mats,inds=None):
    data=bpy.data.meshes.new(name)
    data.from_pydata(vertices,[],faces)
    data.update()
    o=bpy.data.objects.new(name,data)
    scene.collection.objects.link(o)
    for m in mats:data.materials.append(m)
    if inds is not None:
        for p,i in zip(data.polygons,inds,strict=True):p.material_index=i
    return o

def light(name,kind,xyz,power,color,size=1,target=None):
    data=bpy.data.lights.new(name,kind)
    data.energy=power
    data.color=color
    if kind=="AREA":data.shape="DISK";data.size=size
    if kind=="POINT":data.shadow_soft_size=size
    if kind=="SUN":data.angle=size
    o=bpy.data.objects.new(name,data)
    scene.collection.objects.link(o)
    o.location=xyz
    if target:o.rotation_euler=(Vector(target)-o.location).to_track_quat("-Z","Y").to_euler()
    return o

def letter(s,loc,size,m=gold):
    data=bpy.data.curves.new(s,"FONT")
    data.body=s;data.align_x="CENTER";data.size=size;data.extrude=.002
    o=bpy.data.objects.new(s,data);scene.collection.objects.link(o);o.location=loc
    data.materials.append(m)
    return o

def arch(x,y,z,r,depth,base,mats=stone):
    for i in range(13):
        a=i*pi/13+.009
        b=(i+1)*pi/13-.009
        ring=[]
        for yy in (y-depth/2,y+depth/2):
            for rr,t in ((r,a),(r+.28,a),(r+.28,b),(r,b)):
                ring.append((x+rr*cos(t),yy,z+rr*sin(t)))
        mesh("Fitted arch voussoir",ring,[(0,1,2,3),(7,6,5,4),(0,4,5,1),
            (1,5,6,2),(2,6,7,3),(3,7,4,0)],[mats[i%len(mats)]])
    for side in [-1,1]:
        for i in range(10):
            h=(z-base)/10
            cube("Pier course",(x+side*(r+.14),y,base+(i+.5)*h),(.29,depth,h-.013),
                 mats[rng.randrange(len(mats))],.015)

# Archive wing: no figures, portraits, names or on-screen text before the narration.
cube("Paved archive hall",(0,5,-.2),(15,24,.40),dark)
for row in range(-3,13):
    for i in range(-5,6):
        cube("Floor paver",(i*1.11,row*1.35,.015),(1.085,1.32,.06),stone[(i+3*row)%5],.009)
for i,y in enumerate((.2,3.6,7.0,10.4,13.8)):
    arch(0,y,3.42,2.43,.58,0)
    for sign in (-1,1):
        cube("Side buttress",(sign*3.6,y,1.3),(1.6,.77,2.6),stone[(i+sign)%5],.035)
        cube("Rough wall plinth",(sign*4.1,y,1.63),(.9,3.65,3.29),stone[0])
        if i%2==0:
            x=sign*2.55
            cyl("Brass lamp foot",(x,y,.66),.15,.78,gold)
            cyl("Lamp bowl",(x,y,1.095),.19,.10,gold)
            cyl("Lamp ember",(x,y,1.17),.052,.11,flame)
            light("Lantern bounce","POINT",(x,y,1.29),30,(1,.40,.15),.32)
for i in range(17):
    cube("Cedar ceiling joist",(0,-1+i*.89,5.65),(8.5,.12,.19),wood)
light("Archive skylight","AREA",(-1.5,2.1,5.5),850,(1,.71,.39),4,(0,7,0))
light("Rear courtyard","AREA",(0,14,4.7),1400,(.58,.71,1),5,(0,7,1.5))
light("Near book key","AREA",(2,-3,4),330,(1,.81,.52),2.7,(0,-.8,.7))

cube("Reading table",(0,-.7,.77),(2.80,1.74,.15),wood,.045)
for x in (-1.12,1.12):
    for y in (-1.37,-.04):cube("Carved leg",(x,y,.39),(.13,.13,.73),wood,.027)
cube("Closed archival binding",(0,-.7,.88),(1.53,1.05,.08),dark,.024)
for side in (-1,1):
    cube("Open paper gathers",(side*.36,-.7,.934),(.72,.94,.04),paper,.018)
    for i in range(10):
        cube("Faint rule on empty pages",(side*.36,-1.04+i*.069,.957),(.54-rng.random()*.08,.006,.002),ink)
page=cube("Turning sheet",(0,-.7,.969),(.71,.93,.009),paper)
for v in page.data.vertices:v.co.x+=.355
for f,a in [(1,0),(22,0),(64,-pi+.05),(77,-pi+.05)]:
    page.rotation_euler.y=a;page.keyframe_insert(data_path="rotation_euler",frame=f)

# A separate light well, an abstract reading of elevation rather than an event reconstruction.
stone_axis=21
cube("Hall of light floor",(stone_axis,6,-.18),(13,22,.38),dark)
for k in range(12):
    cube("Terraced stone",(stone_axis,2+k*.54,.18+k*.105),(4.0-k*.12,.57,.36+k*.21),stone[k%5],.025)
for i in range(5):
    arch(stone_axis,3+i*1.6,2.8+i*.24,2.15,.48,0)
for s in (-1,1):
    cube("Light-well walls",(stone_axis+s*3.8,8,2.6),(1,15,5.25),stone[0])
light("Sunlit well","AREA",(stone_axis-1,9,7.5),2200,(1,.79,.42),3.4,(stone_axis,5,1.4))
light("Cool stair return","AREA",(stone_axis+1,1.2,3),540,(.39,.61,1),4,(stone_axis,7,2))

# Scale and architectural details change across the Wadi, as a visual metaphor for generations.
valley=48
level=24
terrain=[]
for j in range(level+1):
    for i in range(level+1):
        x=valley+(i-level/2)*3
        y=(j-level/2)*3
        z=.41*sin(i*.55)+.27*sin(j*.43)+.14*sin((i+j)*1.17)
        terrain.append((x,y,z))
faces=[];indices=[]
for j in range(level):
    for i in range(level):
        q=j*(level+1)+i
        faces.append((q,q+1,q+level+2,q+level+1))
        indices.append(rng.choices(range(5),weights=[2,4,3,6,1])[0])
mesh("Eroded dry valley",terrain,faces,stone,indices)
for k in range(4):
    verts=[]
    for i in range(31):
        x=valley-65+i*4.2
        y=24+k*11
        z=3.8+k*2.5+abs(sin(i*.68+k)*8+sin(i*.22)*5)+rng.random()*2
        verts += [(x,y,-1),(x,y,z)]
    mesh("Distant mountain strata",verts,[(2*i,2*i+2,2*i+3,2*i+1) for i in range(30)],[ridge[k]])
def house(x,y,h,w,i):
    base=.14
    cube("Earthen courtyard home",(x,y,base+h/2),(w,w*.88,h),stone[i%5],.032)
    cube("Roof coping",(x,y,base+h),(w*1.045,w*.93,.14),stone[(i+2)%5],.022)
    cube("Door recess",(x,y-w*.443,base+.43),(w*.24,.055,.88),shade,.028)
    cube("Small daylight opening",(x+w*.29,y-w*.444,base+h*.65),(.23,.053,.25),shade,.01)
    if i%3==0:
        cube("Low courtyard wall",(x+w*.8,y-w*.14,.27),(w*.65,.16,.52),stone[(i+1)%5],.018)
        for k in range(3):
            cyl("Timber roof end",(x-w*.33+k*w*.30,y-w*.451,base+h-.24),.043,.22,wood,8).rotation_euler.x=pi/2
for j in range(6):
    for i in range(8):
        if (i+j)%7==1:continue
        x=valley-13+i*3.34+rng.uniform(-.65,.65)
        y=-1+j*3.65+rng.uniform(-.48,.46)
        if abs(x-valley)<1.7:continue
        house(x,y,rng.uniform(1.0,2.1),rng.uniform(1.65,2.75),i+j*8)
for i in range(52):
    x=valley+rng.uniform(-22,22);y=rng.uniform(-8,22)
    if abs(x-valley)<3:continue
    o=cube("Weathered stones",(x,y,.12),(.34,.32,.14),stone[i%5],.038)
    o.rotation_euler.z=rng.random()*pi
for i in range(10):
    x=valley+rng.choice([-1,1])*rng.uniform(6,17)
    y=rng.uniform(-4,21)
    h=rng.uniform(2.9,4.4)
    for j in range(5):
        cyl("Palm trunk",(x+.045*j,y,.20+(j+.5)*h/5),.125-j*.014,h/5+.02,wood,9)
    for j in range(9):
        a=j*2*pi/9
        v=[(x+.18,y,h+.21)]
        v.extend((x+.18+cos(a)*L+sin(a)*s,y+sin(a)*L-cos(a)*s,h+.21+z)
                 for L,s,z in ((.56,-.13,.20),(1.21,-.09,.11),(1.48,0,-.29),(.92,.16,.21)))
        o=mesh("Palm crown",v,[(0,1,2,3,4)],[leaf[i%3]])
        origin=Vector((x+.18,y,h+.21))
        for vert in o.data.vertices:vert.co-=origin
        o.location=origin
        for f,z in [(1,0),(239,.07),(439,-.05),(600,.04)]:
            o.rotation_euler.x=z*cos(a);o.rotation_euler.y=z*sin(a)
            o.keyframe_insert(data_path="rotation_euler",frame=f)
light("Wadi sunlight","SUN",(60,-15,16),2.4,(1,.71,.42),.09,(48,4,0))
light("Valley sky fill","AREA",(44,8,12),1900,(.53,.69,1),11,(48,8,0))

def shot(name,begin,end,tracks,lens,focus=None):
    d=bpy.data.cameras.new(name)
    o=bpy.data.objects.new(name,d);scene.collection.objects.link(o)
    d.lens=lens;d.clip_end=180
    if focus and mode!="workbench":
        d.dof.use_dof=True;d.dof.focus_distance=focus;d.dof.aperture_fstop=5.0
    for frac,xyz,target in tracks:
        f=round(begin+(end-begin)*frac)
        o.location=xyz
        o.rotation_euler=(Vector(target)-o.location).to_track_quat("-Z","Y").to_euler()
        o.keyframe_insert(data_path="location",frame=f)
        o.keyframe_insert(data_path="rotation_euler",frame=f)
    scene.timeline_markers.new(name,frame=begin).camera=o
    return o

# Frame-bound picture cues follow the actual narration, rather than a generic duration.
scene.camera=shot("Greeting / turn the page",1,77,
 [(0,(.7,-3.95,2.52),(.0,-.36,.96)),(1,(.28,-3.23,2.31),(.0,-.37,.96))],44,3.1)
shot("Idris recap",78,142,
 [(0,(-.70,-2.5,1.94),(0,6,2.42)),(1,(.1,-.40,2.02),(0,8,2.7))],31)
shot("Qur'an 19:57 / elevated rank",143,278,
 [(0,(19.62,.24,1.68),(21,7.9,3.91)),(.54,(20.7,.95,2.08),(21,8.6,3.9)),
  (1,(21.43,2.35,2.53),(21,10.4,4.5))],34)
shot("Adam / earliest chapter",279,396,
 [(0,(1.57,4.64,2.22),(0,14.1,2.1)),(1,(.35,5.83,2.38),(0,14.5,2.48))],48)
shot("Generations / valley grows in scale",397,497,
 [(0,(34.0,-12.8,6.8),(48,8.4,1.0)),(.65,(37,-10.3,7.8),(48,9.2,.93)),
  (1,(39,-8.1,8.6),(49,8.5,.93))],36)
shot("The turning point / quiet road",498,600,
 [(0,(48.9,-4.3,2.7),(48.6,10.1,2.0)),(1,(48.5,-2.3,2.14),(48.2,11.4,1.66))],40)

scene.frame_set(158)
bpy.ops.wm.save_as_mainfile(filepath=str(work/"opening.blend"))
if os.environ.get("LORE_STILL"):
    scene.render.filepath=str(work/"test.png")
    bpy.ops.render.render(write_still=True)
