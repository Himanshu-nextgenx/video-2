"""Procedural hand for the optional Blender pass. All dimensions are in metres."""
import bpy
from math import pi, cos, sin
from mathutils import Vector


def make_hand(position, side, contact, end, skin, cloth, nail, group, move):
    wrist = group('Wrist', position)
    wrist.scale.x = side
    data = bpy.data.armatures.new('Hand skeleton')
    arm = bpy.data.objects.new('Hand IK', data)
    arm.parent = wrist
    bpy.context.collection.objects.link(arm)
    bpy.context.view_layer.objects.active = arm
    arm.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT')

    def bone(name, start, finish, parent=None):
        b = data.edit_bones.new(name)
        b.head, b.tail = start, finish
        if parent:
            b.parent = parent
        return b

    root = bone('Carpus', (.087, 0, 0), (.002, 0, 0))
    fingers = []
    for i, length in enumerate((.055, .071, .079, .073, .058)):
        thumb = i == 4
        base = Vector((.043, .026, -.003) if thumb else (.002, (i-1.52)*.017, 0))
        axis = Vector((-.79, .61, -.054) if thumb else (-1, .067*(i-1.5), .027)).normalized()
        chain, points = [], [base]
        previous = root
        for j, factor in enumerate((.46, .30, .24)):
            end_point = points[-1]+axis*length*factor
            end_point.z -= j*.0013
            name = ('Little', 'Ring', 'Middle', 'Index', 'Thumb')[i]+'.'+str(j)
            previous = bone(name, points[-1], end_point, previous)
            previous.use_connect = j > 0
            points.append(end_point)
            chain.append(name)
        fingers.append((points, chain, axis))
    bpy.ops.object.mode_set(mode='OBJECT')

    def surface(name, rings, material, influences):
        count = 20
        verts, faces = [], []
        for n, (centre, normal, radius, depth) in enumerate(rings):
            across = Vector((normal.y, -normal.x, 0)).normalized()
            for j in range(count):
                a = 2*pi*j/count
                verts.append(centre+across*(radius*cos(a))+Vector((0, 0, depth*sin(a))))
                if n:
                    a0 = (n-1)*count+j
                    b0 = (n-1)*count+(j+1)%count
                    faces.append((a0, b0, b0+count, a0+count))
        faces.extend([tuple(reversed(range(count))),tuple(range(len(verts)-count,len(verts)))])
        mesh = bpy.data.meshes.new(name)
        mesh.from_pydata(verts, [], [tuple(reversed(face)) for face in faces])
        mesh.update()
        obj = bpy.data.objects.new(name, mesh)
        bpy.context.collection.objects.link(obj)
        obj.parent = arm
        mesh.materials.append(material)
        for poly in mesh.polygons:
            poly.use_smooth = True
        for n, weights in enumerate(influences):
            for key, weight in weights.items():
                region = obj.vertex_groups.get(key) or obj.vertex_groups.new(name=key)
                region.add(list(range(n*count,(n+1)*count)),weight,'REPLACE')
        obj.modifiers.new('Skin deformation','ARMATURE').object = arm
        smooth = obj.modifiers.new('Smooth silhouette','SUBSURF')
        smooth.levels = smooth.render_levels = 1

    for title, mat, profile in [
        ('Palm', skin, [(-.01,.023,.005),(-.004,.034,.012),(.012,.037,.015),
                        (.038,.035,.017),(.06,.029,.015),(.082,.026,.016),(.129,.028,.02)]),
        ('Tailored cuff', cloth, [(.103,.031,.024),(.107,.033,.025),(.113,.034,.026),
                                  (.119,.032,.025),(.17,.038,.032),(.29,.042,.037)])]:
        rings = [(Vector((x,0,0)),Vector((-1,0,0)),w,d) for x,w,d in profile]
        surface(title, rings, mat, [{'Carpus': 1} for _ in profile])

    for i,(points, names, axis) in enumerate(fingers):
        a,b,c = names
        tip = points[-1]
        target = group('Contact '+c, tip, wrist)
        curl = Vector((.006, -.003 if i==4 else .001, -.013 if i<4 else -.008))
        move(target, (1, tip), (contact, tip+curl), (end, tip))
        constraint = arm.pose.bones[c].constraints.new('IK')
        constraint.target, constraint.chain_count = target, 3
        constraint.use_stretch = False
        # Blend the skin across each flexion crease.
        radius = (.0071,.0081,.0085,.0083,.0104)[i]
        rings, weights = [], []
        for part, u, scale, blend in [
            (0,-.15,1.15,{a:1}), (0,.18,1.07,{a:1}), (0,.75,.92,{a:1}),
            (0,1,1,{a:.5,b:.5}), (1,.19,.92,{b:1}), (1,.8,.86,{b:1}),
            (1,1,.9,{b:.5,c:.5}), (2,.21,.86,{c:1}), (2,.69,.84,{c:1}),
            (2,.92,.6,{c:1}), (2,1,.09,{c:1})]:
            centre = points[part].lerp(points[part+1],u)
            rings.append((centre,axis,radius*scale,radius*scale*.88))
            weights.append(blend)
        surface('Finger '+a,rings,skin,weights)
        rings = [(tip-axis*d+Vector((0,0,radius*.68)),axis,radius*w,.00072)
                 for d,w in [(.014,.21),(.011,.64),(.005,.68),(.003,.28)]]
        surface('Nail '+a,rings,nail,[{c:1} for _ in rings])
    return wrist

