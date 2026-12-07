import * as T from '../vendor/three.module.js';
import { computeFormaldehydeConcentration } from '../data/index.js';

function createRadialGlowTexture() {
  if (typeof document === 'undefined') return null;
  const canvas = document.createElement('canvas');
  canvas.width = 64;
  canvas.height = 64;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.42, 'rgba(255,255,255,0.72)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new T.CanvasTexture(canvas);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Interactive 3D Environmental Stress-Test & Spot-Inspection Tool FX Engine:
 * 1. Upstairs Toilet Flush Siphon (DN110 rushing water slug + multi-drain odor burst vs 50mm seal)
 * 2. Neighbor Wok Cooking Smoke Surge (Flue pressure column + kitchen backflow vs check-valve shut)
 * 3. Closed-Room Thermal Formaldehyde Cloud (16°C -> 38°C dynamic VOC off-gassing from MDF/mattress/glue)
 * 4. 3D Spot-Inspection Tool FX (Flashlight cone, Water pour droplets, 3-LED Socket Tester, Coin-tap sonar)
 */
export class StressEffectsSystem {
  constructor() {
    this.group = new T.Group();
    this.group.name = 'StressEffectsSystem';

    this.compareMode = 'defect';
    this.tempC = 22;
    this.time = 0;

    this.siphonTimer = 0; // >0 while active (duration 3.8s)
    this.flueTimer = 0; // >0 while active (duration 3.8s)
    this.toolTimer = 0; // >0 while active (duration 2.4s)
    this.activeToolType = 'flashlight';
    this.toolOrigin = new T.Vector3();

    this.spriteTex = createRadialGlowTexture();

    this._initSiphonObjects();
    this._initFlueObjects();
    this._initThermalObjects();
    this._initSpotToolObjects();
  }

  // -------------------------------------------------------------------------
  // 1. Upstairs Flush Siphon Objects
  // -------------------------------------------------------------------------
  _initSiphonObjects() {
    this.siphonGroup = new T.Group();
    this.siphonGroup.visible = false;
    this.group.add(this.siphonGroup);

    // Rushing cyan water slug shooting down DN110 stack (-3.85, y, -2.35)
    const slugGeo = new T.CylinderGeometry(0.095, 0.11, 0.72, 18);
    this.slugMat = new T.MeshBasicMaterial({
      color: 0x22b8cf,
      transparent: true,
      opacity: 0.88
    });
    this.waterSlug = new T.Mesh(slugGeo, this.slugMat);
    this.waterSlug.position.set(-3.85, 2.9, -2.35);
    this.siphonGroup.add(this.waterSlug);

    // 3 bathroom trap locations: Vanity, Shower drain, Toilet flange
    this.bathTraps = [
      new T.Vector3(-3.55, 0.36, -0.25),
      new T.Vector3(-2.05, 0.04, -2.15),
      new T.Vector3(-3.45, 0.06, -1.45)
    ];

    // Standard mode 50mm water-seal shields
    this.trapShields = this.bathTraps.map((pos) => {
      const m = new T.Mesh(
        new T.TorusGeometry(0.16, 0.025, 10, 28),
        new T.MeshBasicMaterial({ color: 0x0ca678, transparent: true, opacity: 0.95 })
      );
      m.position.copy(pos);
      m.rotation.x = Math.PI / 2;
      this.siphonGroup.add(m);
      return m;
    });

    // Multi-drain sewer gas burst particles (180 pts)
    this.siphonCount = 180;
    this.siphonGeo = new T.BufferGeometry();
    this.siphonGeo.setAttribute(
      'position',
      new T.BufferAttribute(new Float32Array(this.siphonCount * 3), 3)
    );
    this.siphonMat = new T.PointsMaterial({
      size: 0.28,
      map: this.spriteTex,
      color: 0x94d82d,
      transparent: true,
      opacity: 0.88,
      depthWrite: false
    });
    this.siphonPoints = new T.Points(this.siphonGeo, this.siphonMat);
    this.siphonPoints.frustumCulled = false;
    this.siphonGroup.add(this.siphonPoints);
  }

  // -------------------------------------------------------------------------
  // 2. Public Flue Wok Smoke Surge Objects
  // -------------------------------------------------------------------------
  _initFlueObjects() {
    this.flueGroup = new T.Group();
    this.flueGroup.visible = false;
    this.group.add(this.flueGroup);

    // Pressurized hot column inside public flue shaft (-0.92, y, -2.45)
    this.flueCoreMat = new T.MeshBasicMaterial({
      color: 0xff922b,
      transparent: true,
      opacity: 0.52
    });
    this.flueCore = new T.Mesh(new T.BoxGeometry(0.36, 3.3, 0.32), this.flueCoreMat);
    this.flueCore.position.set(-0.92, 1.45, -2.45);
    this.flueGroup.add(this.flueCore);

    // Standard mode metal check-valve damper shield at (-0.74, 2.42, -2.40)
    this.flueDamperShield = new T.Mesh(
      new T.CylinderGeometry(0.15, 0.15, 0.04, 24),
      new T.MeshBasicMaterial({ color: 0x0ca678, transparent: true, opacity: 0.95 })
    );
    this.flueDamperShield.rotation.z = Math.PI / 2;
    this.flueDamperShield.position.set(-0.74, 2.42, -2.4);
    this.flueGroup.add(this.flueDamperShield);

    // 160 smoke particles
    this.flueCount = 160;
    this.flueGeo = new T.BufferGeometry();
    this.flueGeo.setAttribute(
      'position',
      new T.BufferAttribute(new Float32Array(this.flueCount * 3), 3)
    );
    this.flueMat = new T.PointsMaterial({
      size: 0.32,
      map: this.spriteTex,
      color: 0xff922b,
      transparent: true,
      opacity: 0.85,
      depthWrite: false
    });
    this.fluePoints = new T.Points(this.flueGeo, this.flueMat);
    this.fluePoints.frustumCulled = false;
    this.flueGroup.add(this.fluePoints);
  }

  // -------------------------------------------------------------------------
  // 3. Closed-Room Thermal Formaldehyde Cloud (16°C -> 38°C)
  // -------------------------------------------------------------------------
  _initThermalObjects() {
    this.hchoSources = [
      { x: 3.55, y: 1.35, z: -1.55, spread: 0.75 }, // Raw MDF wardrobe
      { x: 2.85, y: 0.5, z: 0.65, spread: 0.68 }, // Glued coir mattress
      { x: 3.88, y: 0.15, z: -0.35, spread: 0.55 } // Acidic baseboard silicone
    ];

    this.hchoCount = 180;
    this.hchoGeo = new T.BufferGeometry();
    this.hchoGeo.setAttribute(
      'position',
      new T.BufferAttribute(new Float32Array(this.hchoCount * 3), 3)
    );
    this.hchoMat = new T.PointsMaterial({
      size: 0.24,
      map: this.spriteTex,
      color: 0xcc5de8,
      transparent: true,
      opacity: 0.0,
      depthWrite: false
    });
    this.hchoPoints = new T.Points(this.hchoGeo, this.hchoMat);
    this.hchoPoints.frustumCulled = false;
    this.hchoPoints.visible = false;
    this.group.add(this.hchoPoints);
  }

  // -------------------------------------------------------------------------
  // 4. 3D Spot-Inspection Tool FX (Flashlight / Water / Socket Tester / Sonar)
  // -------------------------------------------------------------------------
  _initSpotToolObjects() {
    this.toolGroup = new T.Group();
    this.toolGroup.visible = false;
    this.group.add(this.toolGroup);

    // A) Flashlight volumetric beam cone
    const coneGeo = new T.ConeGeometry(0.32, 0.95, 24, 1, true);
    coneGeo.translate(0, -0.475, 0);
    coneGeo.rotateX(Math.PI / 2);
    this.flashlightBeam = new T.Mesh(
      coneGeo,
      new T.MeshBasicMaterial({
        color: 0xffe066,
        transparent: true,
        opacity: 0.34,
        side: T.DoubleSide,
        depthWrite: false
      })
    );
    this.toolGroup.add(this.flashlightBeam);

    // B) Water pour droplets (16 small spheres)
    this.waterPourGroup = new T.Group();
    this.waterDrops = [];
    const dropGeo = new T.SphereGeometry(0.032, 10, 10);
    const dropMat = new T.MeshBasicMaterial({ color: 0x3bc9db, transparent: true, opacity: 0.9 });
    for (let i = 0; i < 16; i++) {
      const d = new T.Mesh(dropGeo, dropMat);
      this.waterPourGroup.add(d);
      this.waterDrops.push(d);
    }
    this.toolGroup.add(this.waterPourGroup);

    // C) 3-LED Phase Socket Tester block
    this.testerGroup = new T.Group();
    const body = new T.Mesh(
      new T.BoxGeometry(0.24, 0.14, 0.12),
      new T.MeshBasicMaterial({ color: 0x1e293b })
    );
    this.testerGroup.add(body);
    this.testerLeds = [-0.065, 0, 0.065].map((lx) => {
      const led = new T.Mesh(
        new T.SphereGeometry(0.024, 12, 12),
        new T.MeshBasicMaterial({ color: 0xff4d4f })
      );
      led.position.set(lx, 0.02, 0.065);
      this.testerGroup.add(led);
      return led;
    });
    this.toolGroup.add(this.testerGroup);

    // D) Acoustic Coin-Tap Sonar Rings
    this.acousticGroup = new T.Group();
    this.sonarRings = [0, 1, 2].map(() => {
      const r = new T.Mesh(
        new T.RingGeometry(0.1, 0.135, 32),
        new T.MeshBasicMaterial({
          color: 0xff922b,
          side: T.DoubleSide,
          transparent: true,
          opacity: 0.85,
          depthTest: false
        })
      );
      this.acousticGroup.add(r);
      return r;
    });
    this.toolGroup.add(this.acousticGroup);
  }

  // -------------------------------------------------------------------------
  // Public Interactive Triggers
  // -------------------------------------------------------------------------
  setCompareMode(mode) {
    this.compareMode = mode === 'standard' ? 'standard' : 'defect';
    this._syncThermalVisibility();
  }

  setRoomTemperature(tempC) {
    this.tempC = Math.max(16, Math.min(38, Number(tempC) || 22));
    this._syncThermalVisibility();
    return computeFormaldehydeConcentration(this.tempC, this.compareMode);
  }

  _syncThermalVisibility() {
    const info = computeFormaldehydeConcentration(this.tempC, this.compareMode);
    if (this.compareMode === 'standard' || this.tempC <= 22) {
      if (this.tempC <= 22 && this.compareMode === 'defect') {
        // Subtle faint mist only when temp > 22, keeping initial plumbing view super clean
        this.hchoPoints.visible = false;
      } else {
        this.hchoPoints.visible = false;
      }
      return;
    }
    this.hchoPoints.visible = true;
    const intensity = Math.min(1, (this.tempC - 22) / 15);
    this.hchoMat.opacity = 0.22 + intensity * 0.66;
    this.hchoMat.size = 0.22 + intensity * 0.18;
    this.hchoMat.color.setHex(info.level === 'extreme' ? 0xf03e9d : 0xbe4bdb);
  }

  triggerFlushSiphon() {
    this.siphonTimer = 3.8;
    this.siphonGroup.visible = true;
  }

  triggerFlueSmokeSurge() {
    this.flueTimer = 3.8;
    this.flueGroup.visible = true;
  }

  triggerSpotTool(node) {
    if (!node || !node.hotspot) return;
    this.activeToolType = node.toolType || 'flashlight';
    this.toolOrigin.set(node.hotspot.x, node.hotspot.y, node.hotspot.z);
    this.toolTimer = 2.4;
    this.toolGroup.visible = true;

    this.flashlightBeam.visible = this.activeToolType === 'flashlight';
    this.waterPourGroup.visible = this.activeToolType === 'water';
    this.testerGroup.visible = this.activeToolType === 'electrical';
    this.acousticGroup.visible = this.activeToolType === 'acoustic';
  }

  update(dt, cameraPos) {
    this.time += dt;
    const isStd = this.compareMode === 'standard';

    // 1. Update Upstairs Flush Siphon
    if (this.siphonTimer > 0) {
      this.siphonTimer = Math.max(0, this.siphonTimer - dt);
      const progress = 1 - this.siphonTimer / 3.8; // 0 -> 1

      // Water slug drops twice across 3.8s
      const slugCycle = (progress * 2.2) % 1;
      this.waterSlug.position.y = T.MathUtils.lerp(3.15, -0.4, slugCycle);

      for (const sh of this.trapShields) sh.visible = isStd;
      this.siphonPoints.visible = !isStd;

      if (!isStd) {
        const arr = this.siphonGeo.getAttribute('position').array;
        for (let i = 0; i < this.siphonCount; i++) {
          const src = this.bathTraps[i % this.bathTraps.length];
          const age = ((i / this.siphonCount) + this.time * 0.95) % 1;
          const swirl = age * 0.48;
          const ang = this.time * 3.5 + i * 0.5;
          arr[i * 3 + 0] = src.x + Math.cos(ang) * swirl;
          arr[i * 3 + 1] = src.y + age * 1.45;
          arr[i * 3 + 2] = src.z + Math.sin(ang) * swirl;
        }
        this.siphonGeo.getAttribute('position').needsUpdate = true;
      } else {
        const pulse = 1 + 0.18 * Math.sin(this.time * 8);
        for (const sh of this.trapShields) sh.scale.setScalar(pulse);
      }

      if (this.siphonTimer === 0) this.siphonGroup.visible = false;
    }

    // 2. Update Neighbor Wok Flue Smoke Surge
    if (this.flueTimer > 0) {
      this.flueTimer = Math.max(0, this.flueTimer - dt);
      this.flueCoreMat.opacity = 0.35 + 0.25 * Math.sin(this.time * 10);
      this.flueDamperShield.visible = isStd;

      const arr = this.flueGeo.getAttribute('position').array;
      for (let i = 0; i < this.flueCount; i++) {
        const age = ((i / this.flueCount) + this.time * 0.9) % 1;
        if (isStd) {
          // Smoke stays cleanly inside vertical public flue shaft (-0.92, y, -2.45)
          arr[i * 3 + 0] = -0.92 + Math.sin(i + this.time * 3) * 0.12;
          arr[i * 3 + 1] = -0.2 + age * 3.35;
          arr[i * 3 + 2] = -2.45 + Math.cos(i + this.time * 3) * 0.12;
        } else {
          // Smoke blasts out of (-0.74, 2.42, -2.40) into kitchen & living room!
          const dist = age * 2.1;
          arr[i * 3 + 0] = -0.74 + dist * 0.72 + Math.sin(this.time * 2.6 + i) * 0.28 * age;
          arr[i * 3 + 1] = 2.42 - dist * 0.28 + Math.cos(this.time * 2 + i) * 0.18 * age;
          arr[i * 3 + 2] = -2.4 + dist * 0.85;
        }
      }
      this.flueGeo.getAttribute('position').needsUpdate = true;

      if (this.flueTimer === 0) this.flueGroup.visible = false;
    }

    // 3. Update Thermal Formaldehyde Cloud
    if (this.hchoPoints.visible) {
      const speed = 0.25 + ((this.tempC - 22) / 16) * 0.85;
      const arr = this.hchoGeo.getAttribute('position').array;
      for (let i = 0; i < this.hchoCount; i++) {
        const src = this.hchoSources[i % this.hchoSources.length];
        const age = ((i / this.hchoCount) + this.time * speed) % 1;
        const ang = i * 0.61 + this.time * (1.2 + speed);
        const rad = src.spread * age;
        arr[i * 3 + 0] = src.x - age * 0.75 + Math.cos(ang) * rad * 0.5;
        arr[i * 3 + 1] = src.y + age * 0.85 + Math.sin(ang * 0.7) * 0.2;
        arr[i * 3 + 2] = src.z + Math.sin(ang) * rad;
      }
      this.hchoGeo.getAttribute('position').needsUpdate = true;
    }

    // 4. Update Spot-Inspection Tool FX
    if (this.toolTimer > 0) {
      this.toolTimer = Math.max(0, this.toolTimer - dt);
      const o = this.toolOrigin;

      if (this.activeToolType === 'flashlight') {
        const sweep = Math.sin(this.time * 5.5) * 0.28;
        this.flashlightBeam.position.set(o.x + sweep * 0.6, o.y + 0.68, o.z + 0.68);
        this.flashlightBeam.lookAt(o);
      } else if (this.activeToolType === 'water') {
        for (let i = 0; i < this.waterDrops.length; i++) {
          const tDrop = ((i / this.waterDrops.length) + this.time * 1.9) % 1;
          this.waterDrops[i].position.set(
            o.x + (1 - tDrop) * 0.22,
            o.y + 0.55 * (1 - tDrop * tDrop),
            o.z + (1 - tDrop) * 0.15
          );
        }
      } else if (this.activeToolType === 'electrical') {
        this.testerGroup.position.set(o.x, o.y + 0.28 + Math.sin(this.time * 5) * 0.03, o.z);
        if (cameraPos) this.testerGroup.lookAt(cameraPos);
        const blinkOn = Math.sin(this.time * 16) > 0;
        if (isStd) {
          // Standard Left-N / Right-L / PE Ground OK: Green + Green + Off
          this.testerLeds[0].material.color.setHex(0x1e293b);
          this.testerLeds[1].material.color.setHex(0x20c997);
          this.testerLeds[2].material.color.setHex(0x20c997);
        } else {
          // Fault: Missing Ground / Reversed Polarity blinking Red!
          this.testerLeds[0].material.color.setHex(blinkOn ? 0xff4d4f : 0x5c1111);
          this.testerLeds[1].material.color.setHex(0xf59f00);
          this.testerLeds[2].material.color.setHex(blinkOn ? 0x5c1111 : 0xff4d4f);
        }
      } else if (this.activeToolType === 'acoustic') {
        this.acousticGroup.position.copy(o);
        if (cameraPos) this.acousticGroup.lookAt(cameraPos);
        const col = isStd ? 0x20c997 : 0xff6b35;
        this.sonarRings.forEach((ring, idx) => {
          const phase = ((this.time * 1.6) + idx / 3) % 1;
          ring.scale.setScalar(0.5 + phase * 2.6);
          ring.material.color.setHex(col);
          ring.material.opacity = (1 - phase) * 0.9;
        });
      }

      if (this.toolTimer === 0) this.toolGroup.visible = false;
    }
  }

  dispose() {
    this.group.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) obj.material.dispose();
    });
    if (this.spriteTex) this.spriteTex.dispose();
  }
}
