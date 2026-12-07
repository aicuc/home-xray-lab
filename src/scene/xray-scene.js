import * as T from '../vendor/three.module.js';
import { OrbitControls } from '../vendor/OrbitControls.js';
import { buildApartmentModel } from './apartment-model.js';
import { FlowParticleSystem } from './flow-particles.js';
import { StressEffectsSystem } from './stress-effects.js';
import { ENRICHED_NODES, ZONES, getNodeById } from '../data/index.js';

const DEFAULT_CAMERA_POS = [6.9, 5.6, 7.2];
const DEFAULT_CAMERA_TARGET = [-0.15, 0.95, -0.15];

const STAGE_THEMES = {
  surface: {
    bg: new T.Color('#ede5d5'),
    hemiSky: new T.Color('#fff9ec'),
    hemiGround: new T.Color('#b8ab96'),
    hemiIntensity: 1.05,
    dirColor: new T.Color('#fff4e0'),
    dirIntensity: 1.25
  },
  plumbing: {
    bg: new T.Color('#0d1b2a'),
    hemiSky: new T.Color('#a5d8ff'),
    hemiGround: new T.Color('#1b263b'),
    hemiIntensity: 1.15,
    dirColor: new T.Color('#e7f5ff'),
    dirIntensity: 1.15
  },
  hazard: {
    bg: new T.Color('#111420'),
    hemiSky: new T.Color('#d0bfff'),
    hemiGround: new T.Color('#1a1b26'),
    hemiIntensity: 0.95,
    dirColor: new T.Color('#f8f0fc'),
    dirIntensity: 1.05
  }
};

const SEVERITY_PIN_COLORS = {
  '致命一票否决': 0xe03131,
  '高危隐患': 0xf76707,
  '中度烦心': 0xf59f00,
  '低成本可修': 0x12b886
};

export class HomeXrayScene {
  /**
   * @param {HTMLElement} container
   * @param {{
   *   initialViewMode?: 'surface' | 'plumbing' | 'hazard',
   *   initialCompareMode?: 'defect' | 'standard',
   *   initialNodeId?: string | null,
   *   onNodeSelect?: (node: object | null) => void,
   *   onNodeHover?: (node: object | null, screenPos?: {x:number,y:number}) => void,
   *   onModeChange?: (state: {viewMode: string, compareMode: string}) => void
   * }} [options]
   */
  constructor(container, options = {}) {
    if (!container) {
      throw new Error('HomeXrayScene requires a valid DOM container element.');
    }
    this.container = container;
    this.options = options;

    this.viewMode = options.initialViewMode || 'plumbing';
    this.compareMode = options.initialCompareMode || 'defect';
    this.selectedNode = null;
    this.hoveredNode = null;
    this.visibleNodeIds = null; // null = all visible
    this.disposed = false;

    this.scene = new T.Scene();
    const initialTheme = STAGE_THEMES[this.viewMode] || STAGE_THEMES.plumbing;
    this.scene.background = initialTheme.bg.clone();
    this.targetBg = initialTheme.bg.clone();

    const width = Math.max(container.clientWidth || 800, 1);
    const height = Math.max(container.clientHeight || 520, 1);

    this.camera = new T.PerspectiveCamera(42, width / height, 0.1, 80);
    this.camera.position.set(...DEFAULT_CAMERA_POS);

    this.renderer = new T.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = T.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;

    this.renderer.domElement.style.display = 'block';
    this.renderer.domElement.style.width = '100%';
    this.renderer.domElement.style.height = '100%';
    this.renderer.domElement.setAttribute('aria-label', '透壁 3D 房屋隐蔽工程透视沙盘画布');
    container.appendChild(this.renderer.domElement);

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.075;
    this.controls.minDistance = 1.35;
    this.controls.maxDistance = 18.5;
    this.controls.maxPolarAngle = Math.PI * 0.495;
    this.controls.target.set(...DEFAULT_CAMERA_TARGET);
    this.controls.update();

    // Cancel camera tween if user manually drags/zooms
    this._onUserControlStart = () => {
      this.cameraTween = null;
    };
    this.controls.addEventListener('start', this._onUserControlStart);

    // Studio & Blueprint Lighting
    this.hemiLight = new T.HemisphereLight(
      initialTheme.hemiSky,
      initialTheme.hemiGround,
      initialTheme.hemiIntensity
    );
    this.hemiLight.position.set(0, 8, 0);
    this.scene.add(this.hemiLight);

    this.dirLight = new T.DirectionalLight(initialTheme.dirColor, initialTheme.dirIntensity);
    this.dirLight.position.set(7.5, 11.0, 8.2);
    this.scene.add(this.dirLight);

    this.rimLight = new T.DirectionalLight(0x4dabf7, 0.48);
    this.rimLight.position.set(-7.0, 5.5, -6.5);
    this.scene.add(this.rimLight);

    // Apartment Model + Particle Engine
    this.apartment = buildApartmentModel();
    this.apartment.setViewMode(this.viewMode);
    this.apartment.setCompareMode(this.compareMode);
    this.scene.add(this.apartment.root);

    this.particles = new FlowParticleSystem();
    this.particles.setCompareMode(this.compareMode);
    this.scene.add(this.particles.group);

    this.stressEffects = new StressEffectsSystem();
    this.stressEffects.setCompareMode(this.compareMode);
    this.scene.add(this.stressEffects.group);

    // 38 Interactive Architectural Hotspot Beacons
    this.pinGroup = new T.Group();
    this.pinGroup.name = 'InspectionHotspotPins';
    this.scene.add(this.pinGroup);
    this.pinMap = new Map(); // nodeId -> { group, sphere, stem, halo, node }
    this.pickMeshes = [];
    this._buildHotspotPins();

    // Active Selection Reticle Ring
    const reticleGeo = new T.RingGeometry(0.14, 0.19, 36);
    this.reticleMat = new T.MeshBasicMaterial({
      color: 0xff922b,
      side: T.DoubleSide,
      transparent: true,
      opacity: 0.95,
      depthTest: false
    });
    this.reticle = new T.Mesh(reticleGeo, this.reticleMat);
    this.reticle.renderOrder = 12;
    this.reticle.visible = false;
    this.scene.add(this.reticle);

    // Raycasting & Pointer state
    this.raycaster = new T.Raycaster();
    this.pointer = new T.Vector2();
    this.pointerDownPos = { x: 0, y: 0 };
    this.cameraTween = null;
    this.clock = new T.Clock();

    this._bindEvents();

    if (options.initialNodeId) {
      this.selectNode(options.initialNodeId, {
        fly: Boolean(options.flyOnInit),
        silent: true
      });
    }

    this._animate = this._animate.bind(this);
    this._rafId = requestAnimationFrame(this._animate);
  }

  _buildHotspotPins() {
    const sphereGeo = new T.SphereGeometry(0.082, 20, 20);
    const haloGeo = new T.RingGeometry(0.095, 0.135, 24);
    const stemGeo = new T.CylinderGeometry(0.012, 0.012, 0.2, 8);

    for (const node of ENRICHED_NODES) {
      const baseHex = SEVERITY_PIN_COLORS[node.severity] || 0xf59f00;
      const g = new T.Group();
      g.position.set(node.hotspot.x, node.hotspot.y, node.hotspot.z);

      const sphereMat = new T.MeshStandardMaterial({
        color: baseHex,
        emissive: baseHex,
        emissiveIntensity: 0.55,
        roughness: 0.25,
        metalness: 0.15
      });
      const sphere = new T.Mesh(sphereGeo, sphereMat);
      sphere.userData = { nodeId: node.id };
      sphere.renderOrder = 8;
      g.add(sphere);

      // Invisible slightly larger hit sphere for effortless mobile/trackpad tapping
      const hitGeo = new T.SphereGeometry(0.18, 10, 10);
      const hitMat = new T.MeshBasicMaterial({ visible: false });
      const hitMesh = new T.Mesh(hitGeo, hitMat);
      hitMesh.userData = { nodeId: node.id };
      g.add(hitMesh);

      const haloMat = new T.MeshBasicMaterial({
        color: baseHex,
        side: T.DoubleSide,
        transparent: true,
        opacity: 0.55,
        depthWrite: false
      });
      const halo = new T.Mesh(haloGeo, haloMat);
      halo.rotation.x = -Math.PI / 2;
      halo.position.y = -0.02;
      g.add(halo);

      const stemMat = new T.MeshBasicMaterial({
        color: baseHex,
        transparent: true,
        opacity: 0.55
      });
      const stem = new T.Mesh(stemGeo, stemMat);
      stem.position.y = -0.1;
      g.add(stem);

      this.pinGroup.add(g);
      this.pinMap.set(node.id, {
        group: g,
        sphere,
        halo,
        stem,
        hitMesh,
        baseHex,
        node
      });
      this.pickMeshes.push(hitMesh);
    }
  }

  _bindEvents() {
    const dom = this.renderer.domElement;

    this._onPointerDown = (e) => {
      this.pointerDownPos.x = e.clientX;
      this.pointerDownPos.y = e.clientY;
    };

    this._onPointerMove = (e) => {
      const rect = dom.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.pickMeshes, false);
      const hit = hits.find((h) => {
        const entry = this.pinMap.get(h.object.userData.nodeId);
        return entry && entry.group.visible;
      });

      if (hit) {
        const node = getNodeById(hit.object.userData.nodeId);
        dom.style.cursor = 'pointer';
        if (this.hoveredNode?.id !== node?.id) {
          this.hoveredNode = node;
        }
        if (this.options.onNodeHover) {
          this.options.onNodeHover(node, {
            x: e.clientX - rect.left,
            y: e.clientY - rect.top
          });
        }
      } else {
        dom.style.cursor = 'grab';
        if (this.hoveredNode) {
          this.hoveredNode = null;
          if (this.options.onNodeHover) this.options.onNodeHover(null);
        }
      }
    };

    this._onPointerUp = (e) => {
      const dx = e.clientX - this.pointerDownPos.x;
      const dy = e.clientY - this.pointerDownPos.y;
      if (Math.hypot(dx, dy) > 6) return; // Ignore orbit drag

      const rect = dom.getBoundingClientRect();
      this.pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      this.raycaster.setFromCamera(this.pointer, this.camera);
      const hits = this.raycaster.intersectObjects(this.pickMeshes, false);
      const hit = hits.find((h) => {
        const entry = this.pinMap.get(h.object.userData.nodeId);
        return entry && entry.group.visible;
      });

      if (hit) {
        this.selectNode(hit.object.userData.nodeId, { fly: true, spotTool: true });
      }
    };

    dom.addEventListener('pointerdown', this._onPointerDown);
    dom.addEventListener('pointermove', this._onPointerMove);
    dom.addEventListener('pointerup', this._onPointerUp);

    if (typeof ResizeObserver !== 'undefined') {
      this._resizeObserver = new ResizeObserver(() => this.resize());
      this._resizeObserver.observe(this.container);
    } else {
      this._onWinResize = () => this.resize();
      window.addEventListener('resize', this._onWinResize);
    }
  }

  resize() {
    if (this.disposed) return;
    const width = Math.max(this.container.clientWidth || 1, 1);
    const height = Math.max(this.container.clientHeight || 1, 1);
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  }

  setViewMode(mode) {
    if (!STAGE_THEMES[mode]) return;
    this.viewMode = mode;
    const theme = STAGE_THEMES[mode];
    this.targetBg.copy(theme.bg);
    this.hemiLight.color.copy(theme.hemiSky);
    this.hemiLight.groundColor.copy(theme.hemiGround);
    this.hemiLight.intensity = theme.hemiIntensity;
    this.dirLight.color.copy(theme.dirColor);
    this.dirLight.intensity = theme.dirIntensity;

    this.apartment.setViewMode(mode);
    if (this.options.onModeChange) {
      this.options.onModeChange({ viewMode: this.viewMode, compareMode: this.compareMode });
    }
  }

  setCompareMode(mode) {
    this.compareMode = mode === 'standard' ? 'standard' : 'defect';
    this.apartment.setCompareMode(this.compareMode);
    this.particles.setCompareMode(this.compareMode);
    this.stressEffects.setCompareMode(this.compareMode);

    // Update pin visual color to reflect defect vs standard verification
    const isStandard = this.compareMode === 'standard';
    for (const entry of this.pinMap.values()) {
      const hex = isStandard ? 0x0ca678 : entry.baseHex;
      entry.sphere.material.color.setHex(hex);
      entry.sphere.material.emissive.setHex(hex);
      entry.halo.material.color.setHex(hex);
      entry.stem.material.color.setHex(hex);
    }
    this.reticleMat.color.setHex(isStandard ? 0x20c997 : 0xff922b);

    if (this.options.onModeChange) {
      this.options.onModeChange({ viewMode: this.viewMode, compareMode: this.compareMode });
    }
  }

  setVisibleNodeIds(idIterable) {
    if (!idIterable) {
      this.visibleNodeIds = null;
      for (const entry of this.pinMap.values()) {
        entry.group.visible = true;
      }
      return;
    }
    const idSet = new Set(idIterable);
    this.visibleNodeIds = idSet;
    for (const [id, entry] of this.pinMap.entries()) {
      entry.group.visible = idSet.has(id) || this.selectedNode?.id === id;
    }
  }

  selectNode(idOrCode, opts = {}) {
    const { fly = true, silent = false, autoSwitchView = false, spotTool = false } = opts;
    if (!idOrCode) {
      this.selectedNode = null;
      this.reticle.visible = false;
      this.particles.setTargetNode(null);
      if (!silent && this.options.onNodeSelect) this.options.onNodeSelect(null);
      return null;
    }

    const node = getNodeById(idOrCode);
    if (!node) return null;

    this.selectedNode = node;
    const entry = this.pinMap.get(node.id);
    if (entry) entry.group.visible = true;

    this.reticle.position.set(node.hotspot.x, node.hotspot.y, node.hotspot.z);
    this.reticle.visible = true;
    this.particles.setTargetNode(node);

    if (spotTool) {
      this.stressEffects.triggerSpotTool(node);
    }

    if (autoSwitchView && node.recommendedView && node.recommendedView !== this.viewMode) {
      this.setViewMode(node.recommendedView);
    }

    if (fly && node.camera) {
      this.flyTo(node.camera.position, node.camera.target, 720);
    }

    if (!silent && this.options.onNodeSelect) {
      this.options.onNodeSelect(node, { spotTool });
    }
    return node;
  }

  triggerFlushSiphon() {
    if (this.viewMode === 'surface') this.setViewMode('plumbing');
    this.flyTo([-1.15, 2.55, 1.35], [-3.2, 0.95, -1.55], 650);
    this.stressEffects.triggerFlushSiphon();
  }

  triggerFlueSmokeSurge() {
    if (this.viewMode === 'surface') this.setViewMode('plumbing');
    this.flyTo([0.95, 2.75, 0.45], [-0.55, 2.15, -2.25], 650);
    this.stressEffects.triggerFlueSmokeSurge();
  }

  setRoomTemperature(tempC, opts = {}) {
    if (opts.autoHazardView && tempC >= 25 && this.viewMode !== 'hazard') {
      this.setViewMode('hazard');
      this.flyTo([0.95, 2.25, 2.65], [3.15, 1.05, -0.55], 650);
    }
    return this.stressEffects.setRoomTemperature(tempC);
  }

  triggerSpotInspection(idOrNode) {
    const node =
      typeof idOrNode === 'string'
        ? getNodeById(idOrNode)
        : idOrNode || this.selectedNode;
    if (!node) return null;
    this.stressEffects.triggerSpotTool(node);
    return node;
  }

  focusZone(zoneId) {
    if (!zoneId || zoneId === 'all') {
      this.resetOverview();
      return;
    }
    const zone = ZONES.find((z) => z.id === zoneId);
    if (zone && zone.camera) {
      this.flyTo(zone.camera.position, zone.camera.target, 680);
    }
  }

  resetOverview() {
    this.flyTo(DEFAULT_CAMERA_POS, DEFAULT_CAMERA_TARGET, 720);
  }

  flyTo(posArr, targetArr, durationMs = 700) {
    this.cameraTween = {
      startPos: this.camera.position.clone(),
      endPos: new T.Vector3(posArr[0], posArr[1], posArr[2]),
      startTarget: this.controls.target.clone(),
      endTarget: new T.Vector3(targetArr[0], targetArr[1], targetArr[2]),
      elapsed: 0,
      duration: Math.max(durationMs / 1000, 0.15)
    };
  }

  getProjectedScreenPosition(worldVec3) {
    const v = new T.Vector3(worldVec3.x, worldVec3.y, worldVec3.z);
    v.project(this.camera);
    const width = this.container.clientWidth || 1;
    const height = this.container.clientHeight || 1;
    return {
      x: (v.x * 0.5 + 0.5) * width,
      y: (-v.y * 0.5 + 0.5) * height,
      visible: v.z < 1
    };
  }

  _animate() {
    if (this.disposed) return;
    this._rafId = requestAnimationFrame(this._animate);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    const elapsed = this.clock.elapsedTime;

    // Smooth background transition
    this.scene.background.lerp(this.targetBg, Math.min(dt * 7, 1));

    // Camera fly-to tween (cubic ease-out)
    if (this.cameraTween) {
      this.cameraTween.elapsed += dt;
      const rawT = Math.min(this.cameraTween.elapsed / this.cameraTween.duration, 1);
      const ease = 1 - Math.pow(1 - rawT, 3);
      this.camera.position.lerpVectors(this.cameraTween.startPos, this.cameraTween.endPos, ease);
      this.controls.target.lerpVectors(
        this.cameraTween.startTarget,
        this.cameraTween.endTarget,
        ease
      );
      if (rawT >= 1) this.cameraTween = null;
    }

    // Animate hotspot beacons & active reticle
    for (const [id, entry] of this.pinMap.entries()) {
      if (!entry.group.visible) continue;
      const isSelected = this.selectedNode?.id === id;
      const isHovered = this.hoveredNode?.id === id;
      const scale = isSelected
        ? 1.38 + 0.12 * Math.sin(elapsed * 5.2)
        : isHovered
          ? 1.24
          : 1.0 + 0.05 * Math.sin(elapsed * 2.4 + entry.node.hotspot.x);
      entry.sphere.scale.setScalar(scale);
      entry.halo.scale.setScalar(scale * 1.15);
    }

    if (this.reticle.visible) {
      this.reticle.lookAt(this.camera.position);
      const rScale = 1 + 0.14 * Math.sin(elapsed * 4.5);
      this.reticle.scale.setScalar(rScale);
    }

    // Update 3D odor / smoke / formaldehyde / water particle stream & stress FX
    this.particles.update(dt);
    this.stressEffects.update(dt, this.camera.position);

    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    cancelAnimationFrame(this._rafId);

    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this._onPointerDown);
    dom.removeEventListener('pointermove', this._onPointerMove);
    dom.removeEventListener('pointerup', this._onPointerUp);
    this.controls.removeEventListener('start', this._onUserControlStart);
    this.controls.dispose();

    if (this._resizeObserver) this._resizeObserver.disconnect();
    if (this._onWinResize) window.removeEventListener('resize', this._onWinResize);

    this.apartment.dispose();
    this.particles.dispose();
    this.stressEffects.dispose();

    this.pinGroup.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) obj.material.dispose();
    });
    this.reticle.geometry.dispose();
    this.reticleMat.dispose();

    this.renderer.dispose();
    if (dom.parentNode === this.container) {
      this.container.removeChild(dom);
    }
  }
}
