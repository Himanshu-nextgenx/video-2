"""Opening shots. Loaded by build.py with the current shot's camera and mesh helpers."""
from bpy_extras.object_utils import world_to_camera_view


def optics(position, target, lens, aperture):
    cam, aim = camera(position, target, lens)
    cam.data.dof.use_dof = True
    cam.data.dof.focus_object = aim
    cam.data.dof.aperture_fstop = aperture
    cam.data.dof.aperture_blades = 9
    return cam, aim


def family(x, height, cloth, child=False):
    # Only seen behind glass and outside the narrow focal plane.
    body = group('Schoolgirl' if child else 'Mother', (x, .55, height))
    scale = .79 if child else 1
    body.scale = (scale,)*3
    shape('Shoulders', (0, 0, -.28), (.42, .22, .39), cloth, body, 'oval')
    shape('Neck', (0, 0, -.11), (.088, .092, .15), skin, body, 'oval')
    head = group('Gaze', Z, body)
    shape('Hair', (0, .022, .016), (.169, .185, .228), ink, head, 'oval')
    shape('Face', (0, -.026, -.008), (.146, .148, .194), skin, head, 'oval')
    shape('Nose', (0, -.097, -.015), (.022, .025, .04), skin, head, 'oval')
    shape('Lower lip', (0, -.091, -.047), (.035, .007, .006), oak, head, 'oval')
    for side in (-1, 1):
        shape('Lowered lid', (.031*side, -.093, .004), (.026, .004, .005), ink, head, 'oval')
        shape('Brow', (.031*side, -.09, .022), (.032, .006, .005), ink, head, 'oval')
        shape('Earring', (.073*side, -.022, -.041), (.009, .009, .016), gold, head, 'oval')
        if child:
            shape('Plait', (.088*side, .008, -.09), (.036, .045, .187), ink, head, 'oval')
    if not child:
        shape('Bindi', (0, -.097, .025), (.007, .004, .007), ruby, head, 'oval')
        shape('Necklace', (0, -.062, -.17), (.094, .002), gold, body, 'ring').rotation_euler.x = 1.04
    turn(head, (1, (.16, 0, -.12)), (121, (.37, 0, .06)), (208, (.32, 0, -.21)))
    for t in range(1, 302, 45):
        move(body, (t, (x, .55, height+.0025*sin(t*.035))))


def counter_shot():
    family(.05, .51, velvet)
    family(-.23, .23, cream, True)
    shape('Shop wall', (0, 1.16, .3), (3, .045, 2), oak)
    for j in range(-3, 4):
        shape('Recess', (j*.33, 1.12, .41), (.302, .02, .74), velvet)
        shape('Cabinet trim', (j*.33+.155, 1.1, .41), (.006, .025, .76), brass)
        for z in (.28, .61):
            shape('Display chain', (j*.33, 1.08, z), (.079, .003), gold, kind='ring').rotation_euler.x = pi/2
    # An optically thin surface with a moving specular strip.
    pane = group('Sliding glass')
    glaze = material('Display glazing', (.66, .81, .82), .19, .09)
    glaze.node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value = .14
    shape('Glass', (0, -.17, .19), (.72, .002, .37), glaze, pane)
    shape('Fine scratch', (.022, -.171, .175), (.038, .00016, .0002), silver, pane).rotation_euler.y = .18
    shape('Rail', (-.348, -.17, .19), (.007, .014, .37), brass, pane)
    move(pane, (1, Z), (61, Z), (108, (.8, 0, 0)))
    pendant = charm(-.158, .132, 233)
    tray = group('Drawer')
    shape('Velvet', Z, (.204, .18, .012), velvet, tray, edge=.005)
    for side in (-1, 1):
        shape('Beading', (.1*side, 0, .005), (.003, .18, .007), brass, tray)
    move(tray, (1, (.05, .27, .001)), (61, (.05, .27, .001)), (113, (.05, .023, .001)))
    hoops = group('Sizing hoops')
    for j in range(3):
        shape('Sizing hoop', (j*.004, 0, j*.0032), (.032+j*.003, .00155), silver, hoops, 'ring')
    move(hoops, (1, (.05, .27, .009)), (61, (.05, .27, .009)),
         (113, (.05, .023, .009)), (121, (.05, .023, .012)), (125, (.05, .023, .009)),
         (168, (.05, .023, .009)), (202, (.083, .023, .009)))
    for side, t, x in [(1, 121, .15), (-1, 181, -.054)]:
        wrist = hand(Z, side)
        move(wrist, (t-39, (.32*side, .023, .073)), (t, (x, .023, .028)),
             (t+21, (x+.033, .023, .025)), (t+46, (.34*side, .023, .085)))
    cam, aim = optics((0, -.59, .156), (0, .34, .415), 41, 2.4)
    key(cam.data, 'lens', (1, 41), (48, 41), (121, 50), (249, 65))
    plane = group('Rack focus')
    cam.data.dof.focus_object = plane
    move(plane, (1, (.022, -.17, .175)), (55, (0, -.17, .175)),
         (106, (.05, .023, .013)), (217, (.065, .023, .013)), (241, (-.158, .073, .066)))
    move(aim, (1, (-.06, .34, .346)), (48, (-.057, .41, .336)), (108, (.05, .023, .016)),
         (200, (.065, .023, .016)), (249, (-.158, .073, .066)))
    move(cam, (1, (0, -.59, .156)), (113, (.054, -.34, .233)),
         (201, (.074, -.34, .232)), (253, (-.147, -.154, .106)))
    lamp = light((.17, -.09, .29), .02, .18, (1, .74, .41), (.05, .023, 0))
    key(lamp.data, 'energy', (61, .02), (102, 1.3))
    return [(121, hoops.children[0]), (181, hoops.children[0]), (249, pendant), (300, pendant)]


def minted_coin(parent):
    coin = group('Two gram coin', Z, parent)
    shape('Minted disc', Z, (.008, .00065), gold, coin, 'disk')
    for r in (.0075, .0067):
        shape('Raised lip', (0, 0, .00034), (r, .00014), gold, coin, 'ring')
    for i in range(12):
        a = i*pi/6
        petal = shape('Rosette', (.0035*cos(a), .0035*sin(a), .00035),
                      (.0048, .0014, .00026), gold, coin, 'oval')
        petal.rotation_euler.z = a
    shape('Centre', (0, 0, .0004), (.0013, .00019), gold, coin, 'disk')
    return coin


def pickup():
    cam, aim = optics((.016, -.151, .182), Z, 90, 5.6)
    shape('Velvet bed', (0, 0, -.005), (.25, .21, .009), velvet)
    pinch = group('Pinch')
    coin = minted_coin(pinch)
    move(pinch, (1, Z), (121, Z), (171, (-.004, .003, .032)))
    turn(pinch, (121, Z), (171, (.41, -.19, .06)))
    grasp = hand((.089,-.026,.014))
    grasp.parent = pinch
    move(grasp, (1,(.133,-.024,.028)), (61,(.096,-.026,.016)),
         (110,(.086,-.026,.014)), (121,(.078,-.026,.015)))
    for control in grasp.children:
        if control.name.startswith('Contact Index'):
            move(control, (61,(-.069,.025,-.009)), (121,(-.068,.026,-.009)))
        elif control.name.startswith('Contact Thumb'):
            move(control, (61,(-.006,.049,-.006)), (121,(-.012,.038,-.009)))
        elif control.name.startswith('Contact'):
            tip = control.location.copy()
            move(control,(61,tip+Vector((.01,0,.005))), (121,tip+Vector((.017,0,.004))))
    dimple = shape('Compressed nap', (.026, 0, -.0005), (.015, .019, .0003), ink, kind='oval')
    key(dimple, 'scale', (45, Z), (61, (1, 1, 1)), (91, Z))
    move(aim, (1, Z), (121, Z), (171, (-.004, .003, .032)))
    lid = group('Lid hinge', (0, .092, 0))
    shape('Lacquer lid', (0, -.122, 0), (.255, .244, .009), oak, lid)
    shape('Brass lip', (0, -.24, .004), (.25, .004, .003), brass, lid)
    turn(lid, (1, (-1.58, 0, 0)), (181, (-1.58, 0, 0)), (227, (-.55, 0, 0)))
    S.frame_set(227)
    eye = cam.matrix_world.translation
    sight = (aim.matrix_world.translation-eye).normalized()
    surface = S.ray_cast(B.context.evaluated_depsgraph_get(), eye, sight)[4]
    assert surface and surface.parent == lid, ('Lid wipe', surface)
    return [(61, coin), (121, coin), (171, coin)]


def doorway():
    # Matching projected radii across the two one-frame cuts.
    pouch = group('Pouch')
    shape('Leather', (0, .011, 0), (.115, .022, .147), oak, pouch, edge=.008)
    shape('Folded flap', (0, -.002, .048), (.11, .005, .043), oak, pouch, edge=.002)
    shape('Press stud', (0, -.005, .039), (.008, .003, .008), brass, pouch, 'oval')
    # The hand and pouch share a transform through the tracking shot.
    shape('Carrying palm', (.044, .033, .064), (.078, .033, .083), skin, pouch, 'oval')
    shape('Thumb', (.036, -.008, .056), (.022, .023, .055), skin, pouch, 'oval').rotation_euler.y = .46
    shape('Cuff', (.07, .043, .143), (.089, .076, .13), velvet, pouch, 'oval')
    for i in range(16):
        shape('Flap stitch', (-.046+i*.006, -.0047, .029), (.003, .00035, .0006), cream, pouch)
    for j in range(2):
        shape('Gusset', ((j-.5)*.103, -.001, 0), (.002, .003, .13), brass, pouch)
    imprint = shape('Embossed circle', Z, (.016, .00075), brass, pouch, 'ring')
    imprint.rotation_euler.x = pi/2
    move(pouch, (1, (-.14, .18, .155)), (76, (0, 0, .132)), (150, (.064, -.035, .143)))
    for j in (-1, 1):
        shape('Door frame', (j*.28, .09, .5), (.064, .08, 2), oak)
    shape('Sunlit wall', (0, .62, .42), (2, .02, 1.5), cream)
    shape('Passing jamb', (-.248, -.118, .37), (.053, .04, 1), oak)
    wrist = group('Adult wrist', (.68, 0, .16))
    shape('Forearm', (0, 0, 0), (.053, .26, .048), skin, wrist, 'oval')
    shape('Cuff', (0, .078, 0), (.071, .098, .069), velvet, wrist, 'oval')
    band = bangle(0, 0, 0)
    band.parent = wrist
    band.rotation_euler.x = pi/2
    turn(wrist, (151, (0, -.48, 0)), (225, (.14, .47, 0)))
    light((.51, -.22, .37), 1.2, .09, (1, .83, .61), wrist.location)
    coin = minted_coin(pouch)
    coin.rotation_euler.x = pi/2
    move(coin, (225, (0, .012, 0)), (226, (0, -.002, 0)))
    cam, aim = optics((-.21, -.31, .19), (-.14, .18, .155), 85, 4)
    move(cam, (1, (-.21, -.31, .19)), (76, (0, -.32, .132)),
         (150, (.064, -.235, .143)), (151, (.68, -.4, .16)),
         (225, (.68, -.4, .16)), (226, (.064, -.137, .143)), (300, (.064, -.13, .143)))
    move(aim, (1, (-.14, .18, .155)), (76, (0, 0, .132)), (150, (.064, -.035, .143)),
         (151, (.68, 0, .16)), (225, (.68, 0, .16)), (226, (.064, -.037, .143)))
    alloy = next(obj for obj in band.children if obj.name.startswith('Alloy'))
    return [(1, imprint), (76, imprint), (150, imprint), (151, alloy), (225, alloy), (226, coin), (300, coin)]


def opening():
    checks = {'1.01': counter_shot, '1.02': pickup, '1.03': doorway}[id]()
    for frame, obj in checks:
        S.frame_set(frame)
        point = world_to_camera_view(S, S.camera, obj.matrix_world.translation)
        assert point.z > 0 and .08 < point.x < .92 and .08 < point.y < .92, (id, frame, obj.name, point)
        # Sample an actual point on each rim. The centre of a hoop is empty.
        radius = {'Sizing hoop': .032, 'Charm': .011, 'Embossed circle': .016,
                  'Alloy': .032}.get(obj.name.split('.')[0], 0)
        target = obj.matrix_world @ Vector((radius, 0, 0))
        eye = S.camera.matrix_world.translation
        hit, _, _, _, surface, _ = S.ray_cast(B.context.evaluated_depsgraph_get(), eye, (target-eye).normalized())
        assert hit and (surface == obj or surface.parent == obj), (id, frame, obj.name, surface)
    print('Framing checks', id, len(checks))

