import * as T from '../vendor/three.module.js';

/**
 * Procedural Multi-Room 3D Residential Cutaway Apartment for TouBi (透壁).
 *
 * Dimensions (1 unit = 1 meter):
 * - Floorplate: 8.4m (X: -4.2 .. +4.2) × 5.6m (Z: -2.8 .. +2.8)
 * - Zone A (Bathroom): X [-4.2, -1.3], Z [-2.8, +2.8], sunken slab y [-0.38, 0]
 * - Zone B (Kitchen):  X [-1.3, +1.5], Z [-2.8, +0.4]
 * - Zone C (Living / Bedroom / Balcony): X [+1.5, +4.2], Z [-2.8, +2.8] & Foyer X [-1.3, +1.5], Z [+0.4, +2.8]
 *
 * Supports 3 shader/view modes ('surface', 'plumbing', 'hazard') and
 * live engineering comparison ('defect' vs 'standard').
 */
export function buildApartmentModel() {
  const root = new T.Group();
  root.name = 'TouBiApartmentCutaway';

  // Semantic collections for live mode & defect/standard switching
  const shellMeshes = []; // Walls, floor finish, ceiling panels, cabinet doors (opaque -> glass in plumbing)
  const shellEdges = []; // Crisp CAD wireframe edges on architectural shell
  const plumbingMeshes = []; // Pipes, valves, traps, rebar, waterproof membranes
  const hazardMeshes = []; // MDF wardrobe, coir mattress, acid glue, mold wall, damp halos, bad outlets
  const defectOnly = []; // Shown when compareMode === 'defect'
  const standardOnly = []; // Shown when compareMode === 'standard'
  const gridLines = [];

  // Shared Materials Registry
  const mats = {
    slabConcrete: new T.MeshStandardMaterial({
      color: 0xd0c9bc,
      roughness: 0.88,
      metalness: 0.05
    }),
    wallCream: new T.MeshStandardMaterial({
      color: 0xf4efe4,
      roughness: 0.78,
      metalness: 0.02
    }),
    floorTileBath: new T.MeshStandardMaterial({
      color: 0xe3dfd7,
      roughness: 0.55,
      metalness: 0.08
    }),
    floorWoodCream: new T.MeshStandardMaterial({
      color: 0xdfc9a6,
      roughness: 0.62,
      metalness: 0.04
    }),
    cabinetCream: new T.MeshStandardMaterial({
      color: 0xefe7d6,
      roughness: 0.52,
      metalness: 0.05
    }),
    ceilingPanel: new T.MeshStandardMaterial({
      color: 0xf8f6f0,
      roughness: 0.45,
      metalness: 0.15,
      transparent: true,
      opacity: 0.88
    }),
    ceramicWhite: new T.MeshStandardMaterial({
      color: 0xfbfbfa,
      roughness: 0.22,
      metalness: 0.08
    }),
    metalChrome: new T.MeshStandardMaterial({
      color: 0xc5ced6,
      roughness: 0.28,
      metalness: 0.78
    }),
    glassPartition: new T.MeshStandardMaterial({
      color: 0xa5d8ff,
      roughness: 0.12,
      metalness: 0.1,
      transparent: true,
      opacity: 0.28,
      depthWrite: false
    }),

    // Engineering / Hidden systems
    pvcDrainWhite: new T.MeshStandardMaterial({
      color: 0xe9ecef,
      roughness: 0.35,
      metalness: 0.08
    }),
    acousticWrap: new T.MeshStandardMaterial({
      color: 0x2b303a,
      roughness: 0.82,
      metalness: 0.12
    }),
    waterSealCyan: new T.MeshStandardMaterial({
      color: 0x0ca678,
      emissive: 0x087f5b,
      emissiveIntensity: 0.45,
      roughness: 0.2,
      metalness: 0.1,
      transparent: true,
      opacity: 0.92
    }),
    defectRedOrange: new T.MeshStandardMaterial({
      color: 0xd9480f,
      emissive: 0xa61e4d,
      emissiveIntensity: 0.28,
      roughness: 0.42,
      metalness: 0.12
    }),
    flueConcrete: new T.MeshStandardMaterial({
      color: 0x9aa5b1,
      roughness: 0.85,
      metalness: 0.06
    }),
    gasPipeYellow: new T.MeshStandardMaterial({
      color: 0xf59f00,
      emissive: 0x663c00,
      emissiveIntensity: 0.18,
      roughness: 0.36,
      metalness: 0.35
    }),
    pprColdBlue: new T.MeshStandardMaterial({
      color: 0x1971c2,
      roughness: 0.4,
      metalness: 0.15
    }),
    pprHotRed: new T.MeshStandardMaterial({
      color: 0xe03131,
      roughness: 0.4,
      metalness: 0.15
    }),
    rebarSteel: new T.MeshStandardMaterial({
      color: 0x8d5524,
      roughness: 0.55,
      metalness: 0.65
    }),
    groundWirePE: new T.MeshStandardMaterial({
      color: 0x2f9e44,
      emissive: 0x1b5e20,
      emissiveIntensity: 0.35,
      roughness: 0.4
    }),
    conduitOrange: new T.MeshStandardMaterial({
      color: 0xf76707,
      roughness: 0.48
    }),
    waterproofStandard: new T.MeshStandardMaterial({
      color: 0x0ca678,
      emissive: 0x087f5b,
      emissiveIntensity: 0.2,
      roughness: 0.5,
      transparent: true,
      opacity: 0.62,
      side: T.DoubleSide
    }),
    waterproofDefect: new T.MeshStandardMaterial({
      color: 0xd9480f,
      roughness: 0.65,
      transparent: true,
      opacity: 0.68,
      side: T.DoubleSide
    }),

    // Hazard / Chuanchuan materials
    rawMdfCore: new T.MeshStandardMaterial({
      color: 0x9c6644,
      emissive: 0x5f1d70,
      emissiveIntensity: 0.12,
      roughness: 0.85
    }),
    acidGlueBead: new T.MeshStandardMaterial({
      color: 0xe0a82e,
      emissive: 0x862e9c,
      emissiveIntensity: 0.22,
      roughness: 0.4
    }),
    dampSeepageStain: new T.MeshStandardMaterial({
      color: 0x1864ab,
      emissive: 0x0b7285,
      emissiveIntensity: 0.32,
      roughness: 0.7,
      transparent: true,
      opacity: 0.72,
      depthWrite: false
    }),
    stagnantSewage: new T.MeshStandardMaterial({
      color: 0x5c6f2b,
      emissive: 0x3b4d12,
      emissiveIntensity: 0.3,
      roughness: 0.25,
      transparent: true,
      opacity: 0.78
    })
  };

  function addBox(w, h, d, x, y, z, mat, opts = {}) {
    const geo = new T.BoxGeometry(w, h, d);
    const mesh = new T.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = Boolean(opts.shadow);
    mesh.receiveShadow = true;
    root.add(mesh);

    if (opts.shell) {
      shellMeshes.push({ mesh, baseColor: mat.color.getHex(), baseOpacity: mat.opacity ?? 1 });
      const edgeGeo = new T.EdgesGeometry(geo);
      const edgeMat = new T.LineBasicMaterial({
        color: 0x183153,
        transparent: true,
        opacity: 0.22
      });
      const wire = new T.LineSegments(edgeGeo, edgeMat);
      mesh.add(wire);
      shellEdges.push(wire);
    }
    if (opts.plumbing) plumbingMeshes.push(mesh);
    if (opts.hazard) {
      hazardMeshes.push({
        mesh,
        hazardColor: opts.hazardColor || 0xae3ec9,
        baseColor: mat.color.getHex(),
        baseEmissive: mat.emissive ? mat.emissive.getHex() : 0x000000
      });
    }
    if (opts.defect) defectOnly.push(mesh);
    if (opts.standard) standardOnly.push(mesh);
    return mesh;
  }

  function addCylinder(rTop, rBot, len, x, y, z, mat, opts = {}) {
    const geo = new T.CylinderGeometry(rTop, rBot, len, opts.seg || 18);
    const mesh = new T.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    if (opts.rotX) mesh.rotation.x = opts.rotX;
    if (opts.rotY) mesh.rotation.y = opts.rotY;
    if (opts.rotZ) mesh.rotation.z = opts.rotZ;
    root.add(mesh);
    if (opts.plumbing) plumbingMeshes.push(mesh);
    if (opts.defect) defectOnly.push(mesh);
    if (opts.standard) standardOnly.push(mesh);
    if (opts.hazard) {
      hazardMeshes.push({
        mesh,
        hazardColor: opts.hazardColor || 0xd9480f,
        baseColor: mat.color.getHex(),
        baseEmissive: mat.emissive ? mat.emissive.getHex() : 0x000000
      });
    }
    return mesh;
  }

  function addTubePath(points, radius, mat, opts = {}) {
    const curve = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(p[0], p[1], p[2])));
    const geo = new T.TubeGeometry(curve, opts.tubularSegments || 28, radius, 14, false);
    const mesh = new T.Mesh(geo, mat);
    root.add(mesh);
    if (opts.plumbing) plumbingMeshes.push(mesh);
    if (opts.defect) defectOnly.push(mesh);
    if (opts.standard) standardOnly.push(mesh);
    return mesh;
  }

  // =========================================================================
  // A. Architectural Drafting Grid & Dimension Rails
  // =========================================================================
  const draftingGrid = new T.GridHelper(13.2, 24, 0x183153, 0x9aa5b1);
  draftingGrid.position.set(0, -0.39, 0);
  draftingGrid.material.transparent = true;
  draftingGrid.material.opacity = 0.26;
  root.add(draftingGrid);
  gridLines.push(draftingGrid);

  // Dimension border rectangle around floorplate (8.4m x 5.6m)
  const borderPts = [
    new T.Vector3(-4.45, -0.37, -3.05),
    new T.Vector3(4.45, -0.37, -3.05),
    new T.Vector3(4.45, -0.37, 3.05),
    new T.Vector3(-4.45, -0.37, 3.05),
    new T.Vector3(-4.45, -0.37, -3.05)
  ];
  const borderLine = new T.Line(
    new T.BufferGeometry().setFromPoints(borderPts),
    new T.LineBasicMaterial({ color: 0x183153, transparent: true, opacity: 0.45 })
  );
  root.add(borderLine);
  gridLines.push(borderLine);

  // =========================================================================
  // B. Concrete Floor Slab + Bathroom Sunken Slab (沉箱) + Upstairs Stub
  // =========================================================================
  // Main slab right of bathroom (X: -1.3 .. +4.2, Z: -2.8 .. +2.8)
  addBox(5.5, 0.36, 5.6, 1.45, -0.19, 0.0, mats.slabConcrete.clone(), { shell: true });
  // Bathroom front dry slab (X: -4.2 .. -1.3, Z: +0.2 .. +2.8)
  addBox(2.9, 0.36, 2.6, -2.75, -0.19, 1.5, mats.slabConcrete.clone(), { shell: true });
  // Bathroom sunken pit bottom floor (沉箱底板, X: -4.2 .. -1.3, Z: -2.8 .. +0.2)
  addBox(2.9, 0.08, 3.0, -2.75, -0.34, -1.3, mats.slabConcrete.clone(), { plumbing: true });

  // Sunken pit stagnant dirty water in DEFECT mode vs dry sloped secondary drain in STANDARD mode
  addBox(2.65, 0.09, 2.75, -2.72, -0.25, -1.32, mats.stagnantSewage, {
    defect: true,
    hazard: true,
    hazardColor: 0x0b7285
  });
  // Secondary drainage pipe (二次排水暗管) in STANDARD mode
  addTubePath(
    [
      [-2.55, -0.27, -1.25],
      [-3.25, -0.29, -1.85],
      [-3.82, -0.31, -2.32]
    ],
    0.025,
    mats.waterSealCyan,
    { standard: true, plumbing: true }
  );

  // Finished Floor Surfaces (translucent in plumbing mode!)
  addBox(2.86, 0.03, 5.54, -2.75, 0.0, 0.0, mats.floorTileBath.clone(), { shell: true });
  addBox(2.78, 0.03, 5.54, 0.1, 0.0, 0.0, mats.floorTileBath.clone(), { shell: true });
  addBox(2.68, 0.03, 5.54, 2.84, 0.0, 0.0, mats.floorWoodCream.clone(), {
    shell: true,
    hazard: true,
    hazardColor: 0x862e9c
  });

  // Hollow living floor tile highlight patch (客厅空鼓地砖)
  addBox(0.78, 0.015, 0.78, 0.25, 0.025, 1.65, mats.defectRedOrange.clone(), {
    defect: true,
    hazard: true,
    hazardColor: 0xe67700
  });

  // Upstairs neighbor concrete slab cutaway stub (over shaft & shower/flue)
  addBox(3.8, 0.14, 1.35, -2.3, 2.78, -2.12, mats.slabConcrete.clone(), { shell: true });

  // =========================================================================
  // C. Cutaway Walls, Load-Bearing Rebar, Waterproofing & Balcony Counterweight
  // =========================================================================
  // 1. Rear wall (Z = -2.76, full width 8.4m, height 2.75m)
  addBox(8.4, 2.75, 0.14, 0.0, 1.375, -2.76, mats.wallCream.clone(), { shell: true });

  // Internal Load-Bearing Shear Wall Rebar Grid inside rear bedroom wall (X: 1.55 .. 3.95)
  for (let rx = 1.65; rx <= 3.85; rx += 0.28) {
    // Skip cut rebar zone in defect mode at x ~ 2.15!
    const nearCut = Math.abs(rx - 2.15) < 0.22;
    if (nearCut) {
      // Intact rebar in standard mode
      addCylinder(0.011, 0.011, 2.55, rx, 1.32, -2.71, mats.waterSealCyan, {
        standard: true,
        plumbing: true
      });
      // Severed top & bottom stubs + red cut gap in defect mode!
      addCylinder(0.011, 0.011, 0.75, rx, 0.42, -2.71, mats.defectRedOrange, {
        defect: true,
        plumbing: true
      });
      addCylinder(0.011, 0.011, 0.85, rx, 2.18, -2.71, mats.defectRedOrange, {
        defect: true,
        plumbing: true
      });
    } else {
      addCylinder(0.009, 0.009, 2.55, rx, 1.32, -2.73, mats.rebarSteel, { plumbing: true });
    }
  }
  for (let ry = 0.35; ry <= 2.45; ry += 0.35) {
    const nearCutY = Math.abs(ry - 1.25) < 0.28;
    if (nearCutY) {
      addCylinder(0.01, 0.01, 0.72, 2.15, ry, -2.7, mats.defectRedOrange, {
        rotZ: Math.PI / 2,
        defect: true,
        plumbing: true
      });
      addCylinder(0.01, 0.01, 2.2, 2.75, ry, -2.72, mats.waterSealCyan, {
        rotZ: Math.PI / 2,
        standard: true,
        plumbing: true
      });
    } else {
      addCylinder(0.008, 0.008, 2.2, 2.75, ry, -2.73, mats.rebarSteel, {
        rotZ: Math.PI / 2,
        plumbing: true
      });
    }
  }

  // 2. Left exterior bathroom wall (X = -4.16)
  addBox(0.12, 2.75, 5.6, -4.16, 1.375, 0.0, mats.wallCream.clone(), { shell: true });

  // 3. Bathroom-Kitchen/Foyer partition wall (X = -1.30, with doorway at Z: 0.75..1.55)
  addBox(0.12, 2.75, 3.55, -1.3, 1.375, -1.02, mats.wallCream.clone(), { shell: true });
  addBox(0.12, 2.75, 1.25, -1.3, 1.375, 2.18, mats.wallCream.clone(), { shell: true });
  addBox(0.12, 0.55, 0.8, -1.3, 2.475, 1.15, mats.wallCream.clone(), { shell: true });

  // Bathroom Threshold Stone & Water-Stop Dam (门槛石止水墩 at X = -1.30, Z = 1.15)
  addBox(0.16, 0.08, 0.82, -1.3, 0.03, 1.15, mats.waterSealCyan, {
    standard: true,
    plumbing: true
  });
  addBox(0.28, 0.025, 0.82, -1.2, 0.02, 1.15, mats.dampSeepageStain, {
    defect: true,
    hazard: true,
    hazardColor: 0x1098ad
  });

  // Bathroom Waterproof Membrane on partition wall (1.8m standard vs 0.3m defect + back-side mold!)
  addBox(0.015, 1.85, 2.45, -1.37, 0.93, -1.5, mats.waterproofStandard, {
    standard: true,
    plumbing: true
  });
  addBox(0.015, 0.32, 2.45, -1.37, 0.16, -1.5, mats.waterproofDefect, {
    defect: true,
    plumbing: true
  });
  // Back-side damp & fresh-paint covered black mold patch on side facing kitchen/room!
  addBox(0.025, 1.15, 1.35, -1.22, 0.62, -1.15, mats.dampSeepageStain, {
    defect: true,
    hazard: true,
    hazardColor: 0xae3ec9
  });

  // 4. Kitchen-Bedroom partition wall (X = +1.48, rear Z: -2.75..+0.4)
  addBox(0.12, 2.75, 3.15, 1.48, 1.375, -1.18, mats.wallCream.clone(), { shell: true });

  // Illegal N+1 Hollow Gypsum Partition Wall (X = +1.48, Z: +0.4..+2.0)
  addBox(0.07, 2.65, 1.55, 1.48, 1.33, 1.18, mats.cabinetCream.clone(), {
    shell: true,
    defect: true,
    hazard: true,
    hazardColor: 0xe67700
  });

  // 5. Right exterior wall with Window Opening (X = +4.16, window Z: 0.25..1.55, Y: 0.9..2.2)
  addBox(0.14, 2.75, 3.05, 4.16, 1.375, -1.28, mats.wallCream.clone(), { shell: true });
  addBox(0.14, 2.75, 1.25, 4.16, 1.375, 2.18, mats.wallCream.clone(), { shell: true });
  addBox(0.14, 0.9, 1.3, 4.16, 0.45, 0.9, mats.wallCream.clone(), { shell: true });
  addBox(0.14, 0.55, 1.3, 4.16, 2.475, 0.9, mats.wallCream.clone(), { shell: true });
  // Window frame & glass
  addBox(0.06, 1.3, 1.3, 4.16, 1.55, 0.9, mats.glassPartition, { plumbing: true });
  // Window sill reverse-slope seepage stain + exterior wall crack stain
  addBox(0.18, 0.04, 1.28, 4.08, 0.91, 0.9, mats.dampSeepageStain, {
    defect: true,
    hazard: true,
    hazardColor: 0x15aabf
  });
  addBox(0.05, 0.52, 0.65, 4.08, 2.32, 0.2, mats.dampSeepageStain, {
    defect: true,
    hazard: true,
    hazardColor: 0x15aabf
  });

  // 6. Balcony Counterweight Half-Wall (Z = +2.58, X: 2.05..3.35)
  // Standard: solid counterweight half-wall preserved!
  addBox(1.35, 0.92, 0.18, 2.68, 0.46, 2.58, mats.waterSealCyan, {
    standard: true,
    plumbing: true
  });
  // Defect: demolished stump warning bar
  addBox(1.35, 0.08, 0.18, 2.68, 0.05, 2.58, mats.defectRedOrange, {
    defect: true,
    hazard: true,
    hazardColor: 0xf03e3e
  });

  // =========================================================================
  // D. Zone A: Bathroom Fixtures & Hidden Plumbing
  // =========================================================================
  // 1. DN110 Main Sewage Stack (X = -3.85, Z = -2.35)
  addCylinder(0.065, 0.065, 3.65, -3.85, 1.42, -2.35, mats.pvcDrainWhite, {
    defect: true,
    plumbing: true
  });
  // Standard mode: wrapped in dark butyl acoustic insulation!
  addCylinder(0.088, 0.088, 3.65, -3.85, 1.42, -2.35, mats.acousticWrap, {
    standard: true,
    plumbing: true
  });
  // Upstairs neighbor illegal horizontal branch causing negative-pressure siphon!
  addTubePath(
    [
      [-3.85, 2.62, -2.35],
      [-3.52, 2.68, -2.18],
      [-3.15, 2.72, -2.05]
    ],
    0.048,
    mats.defectRedOrange,
    { defect: true, plumbing: true }
  );

  // Suspended aluminum ceiling tiles in Bathroom & Kitchen (translucent in plumbing!)
  addBox(2.75, 0.03, 2.85, -2.75, 2.52, -1.35, mats.ceilingPanel.clone(), { shell: true });
  addBox(2.72, 0.03, 3.1, 0.1, 2.52, -1.2, mats.ceilingPanel.clone(), { shell: true });

  // Ceiling upstairs leak stalactite stain above bathroom ceiling
  addBox(0.55, 0.04, 0.55, -2.35, 2.69, -1.95, mats.dampSeepageStain, {
    defect: true,
    hazard: true,
    hazardColor: 0x15aabf
  });

  // 2. Shower Wet Zone (X = -2.05, Z = -2.15)
  addBox(0.03, 1.95, 1.25, -2.65, 0.98, -2.12, mats.glassPartition, {});
  addCylinder(0.015, 0.015, 1.65, -2.05, 1.25, -2.66, mats.metalChrome, { plumbing: true });
  addCylinder(0.12, 0.12, 0.02, -2.05, 2.08, -2.48, mats.metalChrome, {});
  // Shower Floor Drain + Branch Pipe
  addCylinder(0.055, 0.055, 0.03, -2.05, 0.02, -2.15, mats.defectRedOrange, {
    defect: true,
    plumbing: true
  });
  addCylinder(0.055, 0.042, 0.14, -2.05, -0.04, -2.15, mats.waterSealCyan, {
    standard: true,
    plumbing: true
  });
  addTubePath(
    [
      [-2.05, -0.12, -2.15],
      [-2.95, -0.18, -2.25],
      [-3.85, -0.24, -2.35]
    ],
    0.028,
    mats.pvcDrainWhite,
    { plumbing: true }
  );

  // 3. Toilet + Wax Flange + Flat Shifter Pipe (X = -3.45, Z = -1.45)
  addBox(0.38, 0.4, 0.54, -3.45, 0.22, -1.42, mats.ceramicWhite, {});
  addBox(0.38, 0.42, 0.18, -3.62, 0.62, -1.42, mats.ceramicWhite, {});
  // Defect: off-center leaking flange + long flat shifter pipe
  addCylinder(0.085, 0.095, 0.04, -3.42, 0.03, -1.42, mats.defectRedOrange, {
    defect: true,
    plumbing: true
  });
  addBox(0.12, 0.045, 0.62, -3.55, -0.13, -1.75, mats.defectRedOrange, {
    defect: true,
    plumbing: true
  });
  // Standard: centered polymer seal flange + proper sloped DN110 pipe
  addCylinder(0.09, 0.09, 0.05, -3.45, 0.03, -1.45, mats.waterSealCyan, {
    standard: true,
    plumbing: true
  });
  addTubePath(
    [
      [-3.45, -0.05, -1.45],
      [-3.65, -0.16, -1.92],
      [-3.85, -0.24, -2.35]
    ],
    0.048,
    mats.pvcDrainWhite,
    { standard: true, plumbing: true }
  );

  // 4. Vanity Basin + Under-Sink Pipe (X = -3.55, Z = -0.25)
  // Cabinet shell (opaque in surface, translucent glass in plumbing!)
  addBox(0.56, 0.62, 0.78, -3.65, 0.42, -0.25, mats.cabinetCream.clone(), { shell: true });
  addBox(0.58, 0.12, 0.82, -3.64, 0.8, -0.25, mats.ceramicWhite, {});
  // Floor PVC riser stub
  addCylinder(0.032, 0.032, 0.24, -3.55, 0.06, -0.25, mats.pvcDrainWhite, { plumbing: true });
  // DEFECT: Straight accordion hose with unsealed floor gap!
  addCylinder(0.018, 0.018, 0.62, -3.55, 0.42, -0.25, mats.defectRedOrange, {
    defect: true,
    plumbing: true
  });
  // STANDARD: 50mm U-trap water seal + teal silicone floor seal plug!
  addTubePath(
    [
      [-3.55, 0.72, -0.25],
      [-3.55, 0.36, -0.25],
      [-3.44, 0.32, -0.25],
      [-3.36, 0.46, -0.25],
      [-3.48, 0.48, -0.25],
      [-3.55, 0.16, -0.25]
    ],
    0.019,
    mats.waterSealCyan,
    { standard: true, plumbing: true }
  );
  addCylinder(0.038, 0.034, 0.05, -3.55, 0.15, -0.25, mats.waterSealCyan, {
    standard: true,
    plumbing: true
  });

  // 5. Electric Water Heater & Equipotential Box (X = -3.82, Y = 1.95, Z = 0.72)
  addCylinder(0.21, 0.21, 0.76, -3.82, 1.98, 0.72, mats.ceramicWhite, { rotX: Math.PI / 2 });
  // Defect: bare metal flex pipes + dangling disconnected ground wire
  addCylinder(0.014, 0.014, 0.35, -3.82, 1.72, 0.62, mats.defectRedOrange, {
    defect: true,
    hazard: true,
    hazardColor: 0xf03e3e
  });
  // Standard: insulating anti-shock wall sleeves + green PE equipotential bond
  addCylinder(0.02, 0.02, 0.35, -3.82, 1.72, 0.62, mats.waterSealCyan, {
    standard: true,
    plumbing: true
  });
  addTubePath(
    [
      [-3.82, 1.72, 0.72],
      [-4.06, 1.25, 0.72],
      [-4.06, 0.55, 0.72]
    ],
    0.01,
    mats.groundWirePE,
    { standard: true, plumbing: true }
  );

  // 6. Washing Machine & Drain Tee (X = -3.55, Z = 1.85)
  addBox(0.62, 0.85, 0.62, -3.65, 0.44, 1.78, mats.ceramicWhite, {});
  addCylinder(0.18, 0.18, 0.04, -3.33, 0.48, 1.78, mats.metalChrome, { rotZ: Math.PI / 2 });
  // Washer drain hose to floor drain at (-3.35, 0.08, 2.25)
  addTubePath(
    [
      [-3.5, 0.25, 2.08],
      [-3.35, 0.18, 2.25],
      [-3.35, 0.05, 2.25]
    ],
    0.018,
    mats.defectRedOrange,
    { defect: true, plumbing: true }
  );
  addCylinder(0.052, 0.045, 0.12, -3.35, 0.08, 2.25, mats.waterSealCyan, {
    standard: true,
    plumbing: true
  });

  // =========================================================================
  // E. Zone B: Kitchen Flue, Sink & Gas Riser
  // =========================================================================
  // 1. Public Flue Vertical Shaft (公共烟道竖井 at X = -0.92, Z = -2.45)
  addBox(0.46, 3.55, 0.42, -0.92, 1.42, -2.45, mats.flueConcrete, { plumbing: true });
  // Upstairs illegal sub-flue demolition marker at Y = 2.92
  addBox(0.48, 0.22, 0.44, -0.92, 2.92, -2.45, mats.defectRedOrange, {
    defect: true,
    plumbing: true
  });

  // Range Hood & Aluminum Exhaust Duct (X = -0.18, Z = -2.30)
  addBox(0.76, 0.12, 0.48, -0.18, 1.78, -2.32, mats.metalChrome, {});
  addBox(0.32, 0.65, 0.28, -0.18, 2.15, -2.38, mats.metalChrome, { shell: true });
  addTubePath(
    [
      [-0.18, 2.42, -2.38],
      [-0.48, 2.45, -2.4],
      [-0.74, 2.42, -2.42]
    ],
    0.068,
    mats.pvcDrainWhite,
    { plumbing: true }
  );
  // Defect: unsealed collar gap + missing/broken plastic valve
  addCylinder(0.095, 0.095, 0.06, -0.74, 2.42, -2.42, mats.defectRedOrange, {
    rotZ: Math.PI / 2,
    defect: true,
    plumbing: true
  });
  // Standard: precision metal check valve + foamed collar
  addCylinder(0.105, 0.105, 0.1, -0.74, 2.42, -2.42, mats.waterSealCyan, {
    rotZ: Math.PI / 2,
    standard: true,
    plumbing: true
  });

  // Kitchen Countertop & Base Cabinets (X: -0.65 .. +1.40, Z = -2.28)
  addBox(2.05, 0.82, 0.62, 0.38, 0.42, -2.28, mats.cabinetCream.clone(), { shell: true });
  addBox(2.08, 0.04, 0.65, 0.38, 0.85, -2.28, mats.ceramicWhite, {});

  // Kitchen Sink + Overflow Hose + Angle Valves (X = 0.58, Z = -2.25)
  addBox(0.58, 0.22, 0.42, 0.58, 0.74, -2.25, mats.metalChrome, { plumbing: true });
  // Sink drain trap & overflow tube
  addTubePath(
    [
      [0.82, 0.72, -2.22],
      [0.74, 0.55, -2.22],
      [0.58, 0.42, -2.22]
    ],
    0.014,
    mats.defectRedOrange,
    { defect: true, plumbing: true }
  );
  addTubePath(
    [
      [0.58, 0.64, -2.25],
      [0.58, 0.34, -2.25],
      [0.7, 0.31, -2.25],
      [0.7, 0.44, -2.25],
      [0.58, 0.12, -2.28]
    ],
    0.022,
    mats.waterSealCyan,
    { standard: true, plumbing: true }
  );
  // Cold & Hot PPR water supply pipes in rear wall + under-sink angle valves
  addCylinder(0.012, 0.012, 4.5, -1.65, 0.36, -2.66, mats.pprColdBlue, {
    rotZ: Math.PI / 2,
    plumbing: true
  });
  addCylinder(0.012, 0.012, 4.5, -1.65, 0.44, -2.66, mats.pprHotRed, {
    rotZ: Math.PI / 2,
    plumbing: true
  });
  addCylinder(0.024, 0.024, 0.09, 0.42, 0.34, -2.38, mats.defectRedOrange, {
    rotX: Math.PI / 2,
    defect: true,
    plumbing: true
  });

  // Gas Riser, Meter & Hose (X = 1.22, Z = -2.35)
  addCylinder(0.018, 0.018, 2.75, 1.22, 1.38, -2.42, mats.gasPipeYellow, { plumbing: true });
  addBox(0.24, 0.28, 0.16, 1.18, 0.55, -2.32, mats.gasPipeYellow, { plumbing: true });
  // Defect: cracked expired rubber hose passing through partition
  addTubePath(
    [
      [1.18, 0.68, -2.32],
      [0.95, 0.72, -2.36],
      [0.12, 0.78, -2.32]
    ],
    0.013,
    mats.defectRedOrange,
    { defect: true, plumbing: true }
  );
  // Standard: stainless steel corrugated safety bellows + vented louver panel
  addTubePath(
    [
      [1.18, 0.68, -2.32],
      [0.95, 0.72, -2.34],
      [0.12, 0.78, -2.32]
    ],
    0.014,
    mats.waterSealCyan,
    { standard: true, plumbing: true }
  );
  addBox(0.42, 0.52, 0.025, 1.18, 0.44, -1.96, mats.waterSealCyan, {
    standard: true,
    plumbing: true
  });

  // =========================================================================
  // F. Zone C: Bedroom "Chuanchuan" Hazards, Balcony & Electrical System
  // =========================================================================
  // 1. Floor-to-Ceiling Cream Wardrobe (X = 3.72, Z = -1.55)
  // Outer cream veneer shell (translucent in plumbing/hazard!)
  addBox(0.62, 2.6, 1.95, 3.76, 1.31, -1.55, mats.cabinetCream.clone(), { shell: true });
  // Internal Raw High-Glue MDF Board Core (exposed vividly in plumbing/hazard!)
  addBox(0.54, 2.5, 1.85, 3.76, 1.31, -1.55, mats.rawMdfCore, {
    defect: true,
    hazard: true,
    hazardColor: 0xae3ec9
  });
  addBox(0.54, 2.5, 1.85, 3.76, 1.31, -1.55, mats.waterSealCyan, {
    standard: true,
    plumbing: true
  });

  // 2. Thick Acidic Silicone Seam Along Baseboards (X = 3.98, Z: -2.5..+2.2)
  addBox(0.045, 0.08, 4.6, 4.04, 0.06, -0.15, mats.acidGlueBead, {
    defect: true,
    hazard: true,
    hazardColor: 0xd6336c
  });

  // 3. Cheap PVC Wallpaper Panel on Rear Bedroom Wall (X = 2.95, Y = 1.62, Z = -2.67)
  addBox(1.45, 1.85, 0.02, 2.75, 1.55, -2.67, mats.rawMdfCore.clone(), {
    defect: true,
    hazard: true,
    hazardColor: 0x9c36b5
  });

  // 4. Bed Frame & Urea-Formaldehyde Glued Coir Mattress (X = 2.85, Z = 0.65)
  addBox(1.85, 0.28, 1.52, 2.95, 0.16, 0.65, mats.cabinetCream.clone(), { shell: true });
  // Glued coir mattress core
  addBox(1.78, 0.18, 1.46, 2.95, 0.39, 0.65, mats.rawMdfCore.clone(), {
    defect: true,
    hazard: true,
    hazardColor: 0xbe4bdb
  });
  addBox(1.78, 0.18, 1.46, 2.95, 0.39, 0.65, mats.ceramicWhite, {
    standard: true
  });

  // 5. Side Table + Industrial Reed Aroma Diffuser (X = 1.85, Z = -0.15)
  addCylinder(0.24, 0.2, 0.52, 1.85, 0.27, -0.15, mats.cabinetCream.clone(), {});
  addCylinder(0.055, 0.065, 0.14, 1.85, 0.6, -0.15, mats.acidGlueBead.clone(), {
    defect: true,
    hazard: true,
    hazardColor: 0xd6336c
  });

  // 6. Silver-Coated Blackout Curtain by Window (X = 3.98, Y = 1.72, Z = 1.42)
  addBox(0.06, 1.75, 0.42, 3.98, 1.65, 1.42, mats.rawMdfCore.clone(), {
    defect: true,
    hazard: true,
    hazardColor: 0x9c36b5
  });

  // 7. Balcony Rainwater-Sewage Riser (X = 3.88, Z = 2.55)
  addCylinder(0.052, 0.052, 2.75, 3.88, 1.38, 2.55, mats.pvcDrainWhite, { plumbing: true });
  addCylinder(0.075, 0.075, 0.12, 3.88, 0.08, 2.55, mats.defectRedOrange, {
    defect: true,
    plumbing: true
  });

  // 8. Electrical Distribution Panel, Conduits & 3-Prong Outlets
  // Main breaker box (X = -0.65, Y = 1.78, Z = 2.68)
  addBox(0.42, 0.28, 0.08, -0.65, 1.78, 2.68, mats.defectRedOrange.clone(), {
    defect: true,
    plumbing: true,
    hazard: true,
    hazardColor: 0xf03e3e
  });
  addBox(0.42, 0.28, 0.08, -0.65, 1.78, 2.68, mats.waterSealCyan, {
    standard: true,
    plumbing: true
  });
  // Ungrounded 3-prong wall outlet (X = 0.65, Y = 0.42, Z = 2.68)
  addBox(0.12, 0.12, 0.04, 0.65, 0.42, 2.68, mats.defectRedOrange.clone(), {
    plumbing: true,
    hazard: true,
    hazardColor: 0xf03e3e
  });
  // Undersized AC high-power outlet (X = 3.98, Y = 2.22, Z = 2.10)
  addBox(0.05, 0.14, 0.14, 3.98, 2.22, 2.1, mats.defectRedOrange.clone(), {
    plumbing: true,
    hazard: true,
    hazardColor: 0xf03e3e
  });
  // Electrical conduit run + PE ground bus in standard mode
  addTubePath(
    [
      [-0.65, 1.64, 2.68],
      [-0.65, 0.42, 2.68],
      [0.65, 0.42, 2.68]
    ],
    0.012,
    mats.conduitOrange,
    { plumbing: true }
  );
  addTubePath(
    [
      [-0.65, 1.64, 2.66],
      [0.65, 0.42, 2.66],
      [3.98, 0.42, 2.1],
      [3.98, 2.22, 2.1]
    ],
    0.011,
    mats.groundWirePE,
    { standard: true, plumbing: true }
  );

  // =========================================================================
  // Live Mode & Comparison Controllers
  // =========================================================================
  let currentViewMode = 'plumbing';
  let currentCompareMode = 'defect';

  function applyModes() {
    const isSurface = currentViewMode === 'surface';
    const isPlumbing = currentViewMode === 'plumbing';
    const isHazard = currentViewMode === 'hazard';
    const isStandard = currentCompareMode === 'standard';

    // Toggle defect vs standard parts
    for (const m of defectOnly) m.visible = !isStandard;
    for (const m of standardOnly) m.visible = isStandard;

    // Shell transparency & blueprint tint
    for (const item of shellMeshes) {
      const mat = item.mesh.material;
      if (isSurface) {
        mat.color.setHex(item.baseColor);
        mat.transparent = item.baseOpacity < 1;
        mat.opacity = item.baseOpacity;
        mat.depthWrite = true;
      } else if (isPlumbing) {
        mat.color.setHex(0x8ecae6);
        mat.transparent = true;
        mat.opacity = 0.15;
        mat.depthWrite = false;
      } else {
        // hazard thermal slate
        mat.color.setHex(0x252b3b);
        mat.transparent = true;
        mat.opacity = 0.24;
        mat.depthWrite = false;
      }
      mat.needsUpdate = true;
    }

    for (const wire of shellEdges) {
      wire.material.color.setHex(isSurface ? 0x8c7b65 : isPlumbing ? 0x4dabf7 : 0x5c677d);
      wire.material.opacity = isSurface ? 0.16 : isPlumbing ? 0.44 : 0.28;
    }

    // Hazard thermal glow emphasis
    for (const h of hazardMeshes) {
      const mat = h.mesh.material;
      if (!mat.emissive) continue;
      if (isHazard && !isStandard) {
        mat.color.setHex(h.hazardColor);
        mat.emissive.setHex(h.hazardColor);
        mat.emissiveIntensity = 0.68;
      } else {
        mat.color.setHex(h.baseColor);
        mat.emissive.setHex(h.baseEmissive);
        mat.emissiveIntensity = isSurface ? 0.06 : 0.24;
      }
      mat.needsUpdate = true;
    }

    for (const gl of gridLines) {
      gl.material.color.setHex(isSurface ? 0x8d8270 : isPlumbing ? 0x3bc9db : 0x748ffc);
      gl.material.opacity = isSurface ? 0.22 : 0.34;
    }
  }

  function setViewMode(mode) {
    if (mode === 'surface' || mode === 'plumbing' || mode === 'hazard') {
      currentViewMode = mode;
      applyModes();
    }
  }

  function setCompareMode(mode) {
    currentCompareMode = mode === 'standard' ? 'standard' : 'defect';
    applyModes();
  }

  function dispose() {
    root.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
  }

  // Initialize in crisp plumbing X-ray mode so hidden systems immediately shine
  applyModes();

  return {
    root,
    setViewMode,
    setCompareMode,
    getViewMode: () => currentViewMode,
    getCompareMode: () => currentCompareMode,
    dispose
  };
}
