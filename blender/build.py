"""Blender 4.5, run in background with -- <chapter|scene|all> [--frames]."""
import bpy as B
from mathutils import Vector
from math import pi, sin, cos
import json, sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
beats = json.loads((root/'edit/beats.json').read_text())
args = sys.argv[sys.argv.index('--')+1:]
S = B.context.scene
Z = (0,0,0)
def material(name, rgb, metal=0, rough=.54):
    m=B.data.materials.new(name)
    m.use_nodes=True
    p=m.node_tree.nodes.get('Principled BSDF').inputs
    p['Base Color'].default_value=(*rgb,1)
    p['Metallic'].default_value=metal
    p['Roughness'].default_value=rough
    return m

gold=material('Brushed gold',(.92,.49,.105),1,.24)
ruby=material('Garnet',(.42,.005,.009),.28,.11)
oak=material('Walnut',(.145,.052,.024))
cream=material('Linen',(.87,.75,.55))
velvet=material('Bottle green',(.012,.067,.056))
ink=material('Graphite',(.024,.03,.035))
skin=material('Umber',(.49,.216,.11))
brass=material('Aged brass',(.56,.31,.09),.9,.36)
silver=material('Steel',(.48,.51,.53),.8,.24)
glass=material('Glass',(.79,.93,.95),0,.09)
glass.node_tree.nodes.get('Principled BSDF').inputs['Transmission Weight'].default_value=1

def group(name,pos=Z,parent=None):
    o=B.data.objects.new(name,None)
    S.collection.objects.link(o)
    o.parent=parent
    o.location=pos
    return o

def shape(name,pos,size,m,parent=None,kind='box',edge=.001):
    ops=B.ops.mesh
    if kind=='ring':
        ops.primitive_torus_add(major_segments=96,minor_segments=16,major_radius=size[0],minor_radius=size[1])
    elif kind=='disk':
        ops.primitive_cylinder_add(vertices=80,radius=size[0],depth=size[1])
    elif kind=='oval':
        ops.primitive_uv_sphere_add(segments=24,ring_count=14,radius=1)
    else:
        ops.primitive_cube_add(size=1)
    o=B.context.object
    o.name=name
    if kind in ('box','oval'):
        o.dimensions=size
        B.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if kind in ('ring','oval'):
        for p in o.data.polygons:p.use_smooth=True
    elif edge:
        mod=o.modifiers.new('Rounded edges','BEVEL')
        mod.width=min(edge,min(size)*.25)
        mod.segments=3
    o.parent=parent
    o.location=pos
    o.data.materials.append(m)
    return o

def key(o,field,*points):
    for f,v in points:
        setattr(o,field,v)
        o.keyframe_insert(data_path=field,frame=f)
    return o

def move(o,*points):return key(o,'location',*points)
def turn(o,*points):return key(o,'rotation_euler',*points)
def light(pos,energy,size,color,target):
    B.ops.object.light_add(type='AREA',location=pos)
    o=B.context.object
    o.data.energy=energy
    o.data.size=size
    o.data.color=color
    o.rotation_euler=(Vector(target)-Vector(pos)).to_track_quat('-Z','Y').to_euler()
    return o

def camera(pos,target,lens=55):
    B.ops.object.camera_add(location=pos)
    cam=S.camera=B.context.object
    cam.data.lens=lens
    cam.data.clip_start=.001
    focus=group('Focus',target)
    track=cam.constraints.new('TRACK_TO')
    track.target=focus
    track.track_axis='TRACK_NEGATIVE_Z'
    track.up_axis='UP_Y'
    return cam,focus

sys.path.insert(0,str(root/'blender'))
from hands import make_hand

def hand(pos,side=1):
    nail=material('Nail',(.64,.322,.201))
    return make_hand(pos,side,c[1] if len(c)>1 else 15,end,skin,velvet,nail,group,move)

def diary(x):
    book=group('Diary',(x,0,.01))
    shape('Cover',Z,(.16,.208,.02),oak,book,edge=.005)
    shape('Pages',(0,0,.012),(.151,.195,.005),cream,book)
    for j in range(19):
        shape('Stitch',(-.074,j*.01-.09,.015),(.002,.006,.001),cream,book)
    hinge=group('Spine',(-.076,0,.016),book)
    shape('Flyleaf',(.074,0,0),(.148,.192,.0008),cream,hinge)
    turn(hinge,(c[1],Z),(c[2],(0,-3.03,0)))
    shape('Coin impression',(.015,0,.0145),(.015,.00035),brass,book,'ring')
    return book

def bangle(x,y,z,duplicate=False,r=.0028):
    band=group('Analysis copy' if duplicate else 'Bangle',(x,y,z))
    shape('Alloy',Z,(.032,r),gold,band,'ring')
    shape('Bezel',(0,-.032,.002),(.005,.001),gold,band,'ring')
    gem=shape('Red inset',(0,-.032,.003),(.009,.009,.006),ruby,band,'oval')
    if duplicate:
        move(gem,(c[1],gem.location.copy()),(c[2],(0,-.032,.023)))
    if id=='5.06':
        move(gem,(1,(0,-.032,.026)),(c[1],gem.location.copy()))
    return band

def charm(x=-.06,y=.045,stop=None):
    stop=stop or c[-2]
    bag=group('Satchel')
    fabric=velvet if id=='5.04' else material('Oxblood canvas',(.26,.022,.018))
    shape('Bag',Z,(.22,.085,.19),fabric,bag,edge=.012)
    shape('Front pocket',(0,-.047,-.032),(.19,.016,.1),fabric,bag,edge=.009)
    shape('Zip',(0,-.056,.014),(.178,.002,.002),brass,bag)
    shape('Loop',(0,0,.091),(.032,.006),oak,bag,'ring').rotation_euler.x=pi/2
    for i in range(26):
        shape('Running stitch',(-.087+i*.007,-.0552,-.073),(.004,.0005,.0007),cream,bag)
    move(bag,(1,(x,y,.155)),(stop-24,(x+.025,y,.155)),(stop,(x,y,.095)))
    pivot=group('Clasp',(0,-.059,.016),bag)
    shape('Stud',Z,(.005,.008,.005),brass,pivot,'oval')
    shape('Chain',(0,0,-.022),(.0016,.0016,.044),brass,pivot)
    charm=shape('Charm',(0,0,-.045),(.011,.0016),brass,pivot,'ring')
    charm.rotation_euler.x=pi/2
    for t in range(end-stop+1):
        turn(pivot,(stop+t,(-.18*.95**t,.59*cos(t*.42)*.953**t,0)))
    return charm

def court():
    shape('Court',(0,0,-.05),(36,36,.1),cream)
    for x in [-11,11]:
        shape('Wing',(x,2,6),(4,24,12),oak)
        for z in [1.6,4.6,7.6,10.6]:
            for y in range(-8,14,3):
                shape('Window',(.817*x,y,z),(.08,1.35,1.9),velvet)
    figure=group('Scale person')
    shape('Head',(0,0,1.58),(.19,.21,.24),skin,figure,'oval')
    shape('Body',(0,0,1.13),(.44,.29,.74),ruby,figure,'oval')
    for x in [-.102,.102]:
        shape('Leg',(x,0,.425),(.16,.18,.85),ink,figure)
    move(figure,(1,(-5,-6,0)),(c[2],(-6.4,-6,0)))
    cam,focus=camera((13,-29,16),(0,0,4.6),34)
    if id in ['3.07','4.01']:
        # The near wall frames the same court in both views.
        for x in (-2.85,2.85):
            shape('Plaster return',(x,-10,2.1),(4.1,.23,4.2),cream)
        shape('Lintel',(0,-10,3.25),(1.6,.23,1.9),oak)
        for x in (-.8,.8):
            shape('Door jamb',(x,-10,1.15),(.105,.34,2.3),oak)
        move(cam,(1,(7,-9,8 if id=='3.07' else 1.6)),(end,(2,-14,3)))
        focus.location=(-4,-4,1)
        if id=='4.01':
            move(cam,(1,(.3,-11.3,1.57)),(c[1],(-.2,-9,1.57)),(end,(1,-8.4,1.72)))
            move(focus,(1,(0,-8,1.32)),(c[1],(-4,-5,1)))
    if id>='4.02':
        for sign in [-1,1]:
            for vertical in [True,False]:
                line=shape('Measure',(sign*5.3,0,.005) if vertical else (0,sign*5.3,.005),(.04,10.6,.01) if vertical else (10.6,.04,.01),ink)
                if id=='4.02':key(line,'scale',(c[2],(.001,.001,1)),(end,(1,1,1)))
    if id>='4.04':
        base=group('Ground anchor')
        shape('Gold volume',(0,0,5.3),(10.6,)*3,gold,base,edge=.02)
        if id=='4.04':key(base,'scale',(c[1],(1,1,.002)),(end,(1,1,1)))
        else:
            bound=shape('Upper estimate',(0,0,5.45),(10.9,)*3,ink,edge=0)
            bound.modifiers.new('Limit','WIREFRAME').thickness=.045
            key(bound,'scale',(c[1]-1,Z),(c[1],(1,1,1)))
            move(cam,(c[2],cam.location.copy()),(end,(1,-4,39)))
    light((-7,-9,21),5700,6,(1,.82,.59),(0,0,0))
    B.ops.object.light_add(type='SUN',location=(0,0,20))
    B.context.object.rotation_euler=(.55,-.42,-.2)
    B.context.object.data.energy=2

def count():
    camera((0,0,.85),Z,55)
    second=id=='7.05'
    for i in range(10):
        p=(-.17+i%5*.053,.037-i//5*.066,.006)
        piece=shape('Blank',p,(.02,.012),cream,kind='disk')
        if second and i in (4,9):
            move(piece,(16,p),(58,(.41,p[1],p[2])))
        elif not second:
            t=c[i//5]+i%5*6
            move(piece,(t,(p[0],.23,.006)),(t+12,p))
    if second:
        move(hand((0,0,0),-1),(1,(-.15,0,.025)),(16,(-.018,0,.025)),(58,(.36,0,.025)))
    for i in range(1+int(second)):
        roll=group('Printer',(.094+i*.073,.081,.002))
        shape('Receipt',(0,-.065,0),(.062,.13,.001),cream,roll)
        for j in range(8):
            shape('Rule',(0,-.015-j*.014,.001),(.04,.001,.0002),ink,roll)
        if not second or i:key(roll,'scale',(c[3],(1,.01,1)),(end-8,(1,1+i*.4,1)))

def archer_relief():
    # Approximate relief from image luminance. This is not a museum 3D scan.
    image=B.data.images.load(str(root/'public'/'archer.jpg'),check_existing=True)
    length,width=192,90
    points=[(0,0,.00205)]
    faces=[]
    for j in range(1,width+1):
        radius=.0093*j/width
        for i in range(length):
            angle=2*pi*i/length
            points.append((radius*cos(angle),radius*sin(angle),.00205))
            a=(j-1)*length+i+1
            b=(j-1)*length+(i+1)%length+1
            faces.append((0,a,b) if j==1 else (a-length,a,b,b-length))
    mesh=B.data.meshes.new('Archer obverse')
    mesh.from_pydata(points,[],faces)
    mesh.update()
    uv=mesh.uv_layers.new(name='Obverse')
    for loop in mesh.loops:
        x,y,_=points[loop.vertex_index]
        uv.data[loop.index].uv=((302+232*x/.0093)/599,1-(276-237*y/.0093)/558)
    for polygon in mesh.polygons:polygon.use_smooth=True
    face=B.data.objects.new('Archer relief reconstruction',mesh)
    S.collection.objects.link(face)
    texture=B.data.textures.new('Met 1990.319.2',type='IMAGE')
    texture.image=image
    modifier=face.modifiers.new('Low relief','DISPLACE')
    modifier.texture_coords='UV'
    modifier.texture=texture
    modifier.mid_level=0
    modifier.strength=.00043
    surface=gold.copy()
    nodes=surface.node_tree.nodes
    photograph=nodes.new('ShaderNodeTexImage')
    photograph.image=image
    alloy=nodes.get('Principled BSDF')
    alloy.inputs['Metallic'].default_value=.64
    alloy.inputs['Roughness'].default_value=.39
    surface.node_tree.links.new(photograph.outputs['Color'],alloy.inputs['Base Color'])
    mesh.materials.append(surface)

def desk():
    macro=id in ('4.07','5.01','5.02','5.06','6.02')
    cam,focus=camera((0,-.117,.115) if macro else (.04,-.44,.38),(0,0,.005) if macro else (0,0,.034),88 if macro else 50)
    if id not in ('8.07','2.04'):
        start=cam.location.copy()
        move(cam,(1,start),(end,(-.025,start.y,start.z)))
    shape('Mat',(0,0,-.005),(.62,.49,.01),velvet,edge=.005)
    if id in ('4.07','5.01','5.02'):
        shape('Dinar', (0,0,.001),(.0095,.002),gold,kind='disk')
        archer_relief()
        cam.animation_data_clear()
        focus.location=(0,0,.0021)
        if id=='4.07':
            move(cam,(1,(0,-.012,.105)),(c[2],(.012,-.085,.052)))
        elif id=='5.01':
            move(cam,(1,(.012,-.085,.052)),(c[1],(0,-.044,.043)),(end,(0,-.027,.058)))
            move(focus,(1,(0,0,.002)),(c[1],(.003,.002,.002)),(c[2],(.006,0,.002)))
        else:
            move(cam,(1,(0,-.023,.077)),(end,(0,-.001,.107)))
        strip=light((-.05,0,.012),.05,.009,(1,.86,.6),Z)
        move(strip,(1,(-.05,0,.012)),(end,(.05,0,.012)))
        return
    if id in ('5.03','5.04'):
        charm()
        pane=shape('Glass display',(0,-.213,.128),(.78,.002,.26),glass)
        scratch=shape('Scratch',(.084,-.214,.115),(.042,.00012,.00015),silver)
        scratch.rotation_euler.y=.24
        for obj in (pane,scratch):
            p=obj.location.copy()
            move(obj,(1,p),(c[1],p),(c[2],p+Vector((.62,0,0))))
        tray=group('Sliding drawer')
        shape('Tray lining',(.082,0,.001),(.126,.146,.002),velvet,tray)
        for x in (.021,.143):
            shape('Tray edge',(x,0,.005),(.004,.146,.01),brass,tray)
        move(tray,(c[1],(0,.119,0)),(c[2],(0,-.028,0)))
        for j in range(3):
            o=shape('Sizer',Z,(.032+j*.003,.0016),silver,kind='ring')
            move(o,(1,(.07,.1,.01)),(c[1],(.07,.1,.01)),(c[2],(.07,-.03,.025+j*.004)),(c[3],(.07,.06,.006+j*.004)))
    elif id=='4.06':
        shape('Plate',Z,(.28,.16,.02),silver)
        cube=shape('Litre',(0,0,.06),(.1,)*3,gold)
        move(cube,(1,(0,0,.22)),(c[2],(0,0,.22)),(c[3],(0,0,.06)))
    elif id=='6.06':
        shape('Machine',(0,.04,.105),(.23,.08,.055),cream)
        shape('Column',(.09,.04,.05),(.05,.08,.1),cream)
        needle=shape('Needle',(-.08,.01,.047),(.001,.075),silver,kind='disk')
        for t in range(c[1],end,3):move(needle,(t,(-.08,.01,.046+.007*cos(pi*(t-c[1])/3))))
    elif id=='6.10':
        contract=group('Unsigned agreement')
        shape('Paper',(.025,0,.002),(.152,.20,.001),cream,contract)
        for i in range(11):
            shape('Terms',(.025,.08-i*.009,.003),(.117,.0012,.0004),ink,contract)
        shape('Blank signature line',(.03,-.063,.003),(.09,.0008,.0004),ink,contract)
        pen=shape('Pen',Z,(.004,.14),ink,contract,'disk')
        pen.rotation_euler.y=.74
        move(pen,(1,(.08,-.06,.062)),(c[3],(.08,-.06,.062)),(end,(.38,-.06,.15)))
        bangle(-.103,0,.003)
        old=diary(-.027)
        key(old,'scale',(c[2]-1,Z),(c[2],(1,1,1)),(c[3]-1,(1,1,1)),(c[3],Z))
        key(contract,'scale',(c[2]-1,(1,1,1)),(c[2],Z),(c[3]-1,Z),(c[3],(1,1,1)))
        move(hand((.12,-.06,.083)),(1,(.12,-.06,.083)),(c[3],(.12,-.06,.083)),(end,(.42,-.06,.16)))
        return
    elif id in ('1.06','5.07','6.01','6.02','6.07','8.08'):
        shape('Scale',Z,(.184,.15,.018),ink)
        shape('Pan',(0,0,.011),(.074,.004),silver,kind='disk')
        original=bangle(-.033 if id=='6.01' else 0,0,.016)
        if id=='8.08':
            original.location=(0,.34,.016)
            light((0,-.09,.08),.14,.014,(1,.006,.004),Z)
            book=diary(-.039)
            move(book,(c[1],(-.039,-.42,.03)),(c[2],(-.039,0,.03)))
        if id in ('5.07','6.01'):
            original.location.x=-.033
            copy=bangle(.042,0,.016,True)
            reveal=c[1] if id=='6.01' else c[2]
            key(copy,'scale',(reveal-1,Z),(reveal,(1,1,1)))
            if id=='5.07':
                gem=next(obj for obj in copy.children if obj.name.startswith('Red inset'))
                gem.animation_data_clear()
                gem.location=(0,-.032,.003)
                key(gem,'scale',(c[3],(1,1,1)),(end,Z))
        if id=='6.02':
            focus.location=(0,-.032,.018)
            B.ops.object.text_add(location=(-.009,-.033,.019))
            stamp=B.context.object
            stamp.data.body='22K916'
            stamp.data.size=.004
            stamp.data.materials.append(ink)
    elif id.startswith('2.') or id in ('1.02','1.03','1.05','5.05','6.10','8.05','8.06','8.07','8.09'):
        if id!='8.07':diary(-.052)
        if id[0]!='8':
            for j in range(3 if id in ('1.05','5.05') else 1):
                x=.086+j*.036
                coin=shape('Coin',(x,0,.002),(.015,.004),gold,kind='disk')
                move(coin,(c[1],(x,0,.002)),(c[2],(-.038+j*.035,0,.028)))
        if id=='8.07':
            camera((0,0,.52),Z,50)
            shape('Note',(0,0,.05),(.23,.11,.001),cream)
            move(hand((.15,0,.072)),(1,(.15,0,.072)),(30,(.32,0,.072)))
            return
    else:
        band=bangle(0,0,.003)
        turn(band,(1,Z),(c[2],(0,0,.76)),(end,(0,0,1.05)))
        if id in ('8.02','8.03','8.04'):
            bangle(.086,0,.004,r=.004)
        if id in ('3.02','3.03','3.04','3.05','3.06','7.01','7.09','6.09'):
            paper=shape('Folded paper',Z,(.102,.165,.001),cream)
            move(paper,(1,(-.25,0,.004)),(c[1],(-.108,0,.004)))
    if id=='2.04' or id=='2.05':
        for index in (0,1):
            tag=group('Price tag',(-.075+index*.157,-.064,.03))
            shape('Card',Z,(.066,.042,.001),cream,tag)
            for i in range(3):
                shape('Printed line',(0,.009-i*.009,.0007),(.043-i*.007,.001,.0003),ink,tag)
            if index:
                move(tag,(c[1],(.082,-.064,.03)),(c[2],(.082,.066,.03)),(c[3],(.082,-.074,.03)))
    if id=='8.09':
        move(cam,(1,(.04,-.44,.38)),(end,(.12,-.55,.51)))
        return
    if not macro:
        h=hand((.27,0,.035))
        move(h,(1,(.27,0,.035)),(c[1],(.125,0,.026)),(c[2],(.065,.012,.046)),(end,(.31,.02,.05)))

def build(b):
    global id,c,end
    id=b['id']
    c=[t-b['startFrame']+1 for t in b['cueFrames']]
    end=b['endFrame']-b['startFrame']
    B.ops.object.select_all(action='SELECT')
    B.ops.object.delete(use_global=False)
    S.frame_start=1
    S.frame_end=end
    S.frame_set(1)
    if id in ('3.07','4.01','4.02','4.03','4.04','4.05'):
        court()
    else:
        shape('Counter',(0,0,-.039),(2,1,.056),oak)
        light((-.44,-.22,.64),13,.44,(1,.76,.5),Z)
        rim=light((.28,.36,.45),9,.28,(.8,.9,1),Z)
        move(rim,(1,(.28,.36,.45)),(end,(.094,.36,.45)))
        if id in ('1.01','1.02','1.03'):opening()
        elif id in ('7.04','7.05'):count()
        else:desk()
    S.frame_set(1)
    for frame,note in zip(c,[m['note'] for m in markers if m['id']==id]):
        S.timeline_markers.new(note,frame=frame)
    assert S.camera and S.camera.type=='CAMERA'
    S.render.filepath=str(root/'public'/'plates'/id/'####')
    print('Built',id,end,flush=True)
    if '--frames' in args:B.ops.render.render(animation=True)
    S.timeline_markers.clear()
    B.data.orphans_purge(do_recursive=True)

opening_path=root/'blender'/'opening.py'
exec(compile(opening_path.read_text(),str(opening_path),'exec'))
markers=json.loads((root/'edit/cue-markers.json').read_text())
S.render.engine='BLENDER_EEVEE_NEXT'
S.render.resolution_x,S.render.resolution_y,S.render.resolution_percentage=1920,1080,100
S.render.fps=30
S.render.image_settings.file_format='PNG'
S.view_settings.view_transform='AgX'
for mat in (gold,ruby,oak,cream,velvet,ink,skin,brass,silver,glass):mat.use_fake_user=True
selected=[b for b in beats if args[0] in ('all',b['id'],b['id'][0])]
assert selected, 'Choose a chapter or scene ID'
for beat in selected:build(beat)

