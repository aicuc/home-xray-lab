import * as T from '../vendor/three.module.js';

const PARTICLE_COUNT = 150;

const PALETTES = {
  odor: {
    core: new T.Color('#82c91e'),
    edge: new T.Color('#c0eb75'),
    size: 0.24,
    speed: 0.62,
    swirl: 0.36
  },
  smoke: {
    core: new T.Color('#f08c00'),
    edge: new T.Color('#ffd8a8'),
    size: 0.28,
    speed: 0.72,
    swirl: 0.44
  },
  formaldehyde: {
    core: new T.Color('#ae3ec9'),
    edge: new T.Color('#f3d9fa'),
    size: 0.26,
    speed: 0.42,
    swirl: 0.52
  },
  water: {
    core: new T.Color('#1098ad'),
    edge: new T.Color('#99e9f2'),
    size: 0.19,
    speed: 0.48,
    swirl: 0.16
  },
  spark: {
    core: new T.Color('#f03e3e'),
    edge: new T.Color('#ffa8a8'),
    size: 0.18,
    speed: 0.85,
    swirl: 0.32
  }
};

function createSoftParticleTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.38, 'rgba(255,255,255,0.75)');
  grad.addColorStop(0.75, 'rgba(255,255,255,0.18)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new T.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Animated 3D Odor / Smoke / Formaldehyde / Water Seepage / Spark Particle Stream.
 * When `compareMode === 'standard'`, particles are physically blocked at `barrierPoint`
 * and a cyan-emerald water-seal / check-valve barrier ring illuminates.
 */
export class FlowParticleSystem {
  constructor() {
    this.group = new T.Group();
    this.group.name = 'FlowParticleSystem';

    this.activeNode = null;
    this.compareMode = 'defect'; // 'defect' | 'standard'
    this.time = 0;

    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    this.seeds = new Float32Array(PARTICLE_COUNT * 4);

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      this.seeds[i * 4 + 0] = Math.random(); // phase [0..1)
      this.seeds[i * 4 + 1] = (Math.random() - 0.5) * 2; // jitter X
      this.seeds[i * 4 + 2] = (Math.random() - 0.5) * 2; // jitter Y
      this.seeds[i * 4 + 3] = (Math.random() - 0.5) * 2; // jitter Z
    }

    this.geometry = new T.BufferGeometry();
    this.geometry.setAttribute('position', new T.BufferAttribute(positions, 3));
    this.geometry.setAttribute('color', new T.BufferAttribute(colors, 3));

    this.spriteTex = createSoftParticleTexture();
    this.material = new T.PointsMaterial({
      size: 0.24,
      map: this.spriteTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.86,
      depthWrite: false,
      blending: T.NormalBlending
    });

    this.points = new T.Points(this.geometry, this.material);
    this.points.frustumCulled = false;
    this.group.add(this.points);

    // Barrier containment ring shown in 'standard' comparison mode
    const ringGeo = new T.TorusGeometry(0.16, 0.022, 12, 36);
    this.barrierMat = new T.MeshBasicMaterial({
      color: 0x0ca678,
      transparent: true,
      opacity: 0.92
    });
    this.barrierRing = new T.Mesh(ringGeo, this.barrierMat);
    this.barrierRing.visible = false;
    this.group.add(this.barrierRing);

    const discGeo = new T.CircleGeometry(0.15, 28);
    this.barrierDiscMat = new T.MeshBasicMaterial({
      color: 0x20c997,
      transparent: true,
      opacity: 0.38,
      side: T.DoubleSide,
      depthWrite: false
    });
    this.barrierDisc = new T.Mesh(discGeo, this.barrierDiscMat);
    this.barrierRing.add(this.barrierDisc);

    this.group.visible = false;
  }

  setTargetNode(node) {
    this.activeNode = node || null;
    if (!node) {
      this.group.visible = false;
      return;
    }
    this.group.visible = true;
    const pal = PALETTES[node.particleType] || PALETTES.odor;
    this.material.size = this.compareMode === 'standard' ? pal.size * 0.65 : pal.size;
    this._syncBarrier();
  }

  setCompareMode(mode) {
    this.compareMode = mode === 'standard' ? 'standard' : 'defect';
    if (this.activeNode) {
      const pal = PALETTES[this.activeNode.particleType] || PALETTES.odor;
      this.material.size = this.compareMode === 'standard' ? pal.size * 0.65 : pal.size;
    }
    this._syncBarrier();
  }

  _syncBarrier() {
    if (!this.activeNode || this.compareMode !== 'standard') {
      this.barrierRing.visible = false;
      return;
    }
    const bp = this.activeNode.barrierPoint || this.activeNode.hotspot;
    const dir = this.activeNode.flowDirection || { x: 0, y: 1, z: 0 };
    this.barrierRing.position.set(bp.x, bp.y, bp.z);
    const lookTarget = new T.Vector3(bp.x + dir.x, bp.y + dir.y, bp.z + dir.z);
    this.barrierRing.lookAt(lookTarget);
    this.barrierRing.visible = true;
  }

  update(dt) {
    if (!this.activeNode || !this.group.visible) return;
    this.time += dt;

    const node = this.activeNode;
    const pal = PALETTES[node.particleType] || PALETTES.odor;
    const origin = node.flowOrigin || node.hotspot;
    const dir = node.flowDirection || { x: 0, y: 1, z: 0 };
    const barrier = node.barrierPoint || node.hotspot;

    const posAttr = this.geometry.getAttribute('position');
    const colAttr = this.geometry.getAttribute('color');
    const posArr = posAttr.array;
    const colArr = colAttr.array;

    const isStandard = this.compareMode === 'standard';
    const maxTravel = isStandard ? 0.16 : 1.35;

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const basePhase = this.seeds[i * 4 + 0];
      const jx = this.seeds[i * 4 + 1];
      const jy = this.seeds[i * 4 + 2];
      const jz = this.seeds[i * 4 + 3];

      const age = (basePhase + this.time * pal.speed * (isStandard ? 0.85 : 0.55)) % 1;

      if (isStandard) {
        // Particles remain trapped behind the 50mm water seal / check valve barrier
        const backOffset = 0.04 + age * maxTravel;
        const spread = 0.05 * Math.sin(age * Math.PI);
        posArr[i * 3 + 0] = barrier.x - dir.x * backOffset + jx * spread;
        posArr[i * 3 + 1] = barrier.y - dir.y * backOffset + jy * spread;
        posArr[i * 3 + 2] = barrier.z - dir.z * backOffset + jz * spread;

        // Clean teal-attenuated tint showing sealed containment
        colArr[i * 3 + 0] = 0.08 + 0.18 * (1 - age);
        colArr[i * 3 + 1] = 0.68 + 0.15 * (1 - age);
        colArr[i * 3 + 2] = 0.55 + 0.2 * (1 - age);
      } else {
        // Defect mode: plume escapes into the room with swirl & buoyancy
        const dist = age * maxTravel;
        const swirlRadius = pal.swirl * age * 0.55;
        const angle = this.time * 2.4 + i * 0.37;
        const buoyancy =
          node.particleType === 'water'
            ? -0.22 * age * age
            : node.particleType === 'spark'
              ? 0.05 * Math.sin(age * 12)
              : 0.28 * age * age;

        posArr[i * 3 + 0] =
          origin.x + dir.x * dist + Math.cos(angle) * swirlRadius + jx * 0.08 * age;
        posArr[i * 3 + 1] =
          origin.y + dir.y * dist + buoyancy + jy * 0.08 * age;
        posArr[i * 3 + 2] =
          origin.z + dir.z * dist + Math.sin(angle) * swirlRadius + jz * 0.08 * age;

        const cMix = age;
        colArr[i * 3 + 0] = T.MathUtils.lerp(pal.core.r, pal.edge.r, cMix);
        colArr[i * 3 + 1] = T.MathUtils.lerp(pal.core.g, pal.edge.g, cMix);
        colArr[i * 3 + 2] = T.MathUtils.lerp(pal.core.b, pal.edge.b, cMix);
      }
    }

    posAttr.needsUpdate = true;
    colAttr.needsUpdate = true;

    if (this.barrierRing.visible) {
      const pulse = 1 + 0.12 * Math.sin(this.time * 4.2);
      this.barrierRing.scale.setScalar(pulse);
      this.barrierDiscMat.opacity = 0.26 + 0.16 * Math.sin(this.time * 4.2);
    }
  }

  dispose() {
    this.geometry.dispose();
    this.material.dispose();
    if (this.spriteTex) this.spriteTex.dispose();
    this.barrierRing.geometry.dispose();
    this.barrierMat.dispose();
    this.barrierDisc.geometry.dispose();
    this.barrierDiscMat.dispose();
  }
}
