import { HomeXrayScene } from '../scene/xray-scene.js';
import { getNodeById } from '../data/index.js';

export const TAG_NAME = 'home-xray-lab';

const BaseElement = typeof HTMLElement !== 'undefined' ? HTMLElement : class {};

/**
 * `<home-xray-lab>` Zero-Dependency 3D Residential X-Ray Inspection Web Component.
 *
 * Attributes:
 * - `view-mode`: 'surface' | 'plumbing' | 'hazard'
 * - `compare-mode`: 'defect' | 'standard'
 * - `node`: node id or code (e.g. 'basin-straight-pipe' or 'D-01')
 * - `zone`: 'all' | 'bathroom' | 'kitchen' | 'living_bedroom'
 * - `hide-hud`: boolean attribute to hide built-in mini HUD controls
 *
 * Events:
 * - `node-select`: CustomEvent<{ node }>
 * - `mode-change`: CustomEvent<{ viewMode, compareMode }>
 */
export class HomeXrayLabElement extends BaseElement {
  static get observedAttributes() {
    return ['view-mode', 'compare-mode', 'node', 'zone', 'hide-hud'];
  }

  constructor() {
    super();
    this._scene = null;
    if (typeof this.attachShadow === 'function') {
      this._shadow = this.attachShadow({ mode: 'open' });
      this._renderShadowTemplate();
    }
  }

  _renderShadowTemplate() {
    this._shadow.innerHTML = `
      <style>
        :host {
          display: block;
          position: relative;
          width: 100%;
          height: 480px;
          min-height: 280px;
          border: 1px solid rgba(24, 49, 83, 0.3);
          border-radius: 6px;
          overflow: hidden;
          font-family: "PingFang SC", "Noto Sans CJK SC", sans-serif;
          background: #0d1b2a;
        }
        .wrap {
          width: 100%;
          height: 100%;
          position: relative;
        }
        .canvas-host {
          width: 100%;
          height: 100%;
        }
        .hud {
          position: absolute;
          top: 10px;
          left: 10px;
          right: 10px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          gap: 6px;
          pointer-events: none;
          z-index: 5;
        }
        :host([hide-hud]) .hud,
        :host([hide-hud]) .info-bar {
          display: none;
        }
        .btn-group {
          pointer-events: auto;
          display: inline-flex;
          gap: 3px;
          padding: 3px;
          border-radius: 4px;
          background: rgba(13, 27, 42, 0.82);
          border: 1px solid rgba(165, 216, 255, 0.28);
          backdrop-filter: blur(6px);
        }
        button {
          border: none;
          background: transparent;
          color: #dbeafe;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 9px;
          border-radius: 3px;
          cursor: pointer;
        }
        button.active {
          background: #1971c2;
          color: #fff;
        }
        button.active-std {
          background: #0ca678;
          color: #fff;
        }
        .info-bar {
          position: absolute;
          bottom: 10px;
          left: 10px;
          right: 10px;
          padding: 7px 11px;
          border-radius: 4px;
          background: rgba(13, 27, 42, 0.86);
          border: 1px solid rgba(165, 216, 255, 0.25);
          color: #f1f5f9;
          font-size: 12px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          pointer-events: none;
          z-index: 5;
        }
        .sev {
          font-size: 11px;
          padding: 1px 6px;
          border-radius: 2px;
          background: #d9480f;
          color: #fff;
          font-weight: 700;
          white-space: nowrap;
        }
      </style>
      <div class="wrap">
        <div class="hud">
          <div class="btn-group" id="viewBtns">
            <button type="button" data-vm="surface">精装表象</button>
            <button type="button" data-vm="plumbing" class="active">管线透视</button>
            <button type="button" data-vm="hazard">隐患热力</button>
          </div>
          <div class="btn-group">
            <button type="button" id="cmpBtn">切换：标准合格构造 ✓</button>
          </div>
        </div>
        <div class="canvas-host" id="canvasHost"></div>
        <div class="info-bar" id="infoBar">
          <span id="infoText">透壁 TouBi · 点击 3D 房间隐患信标查看工程机理与30秒排查法</span>
          <span class="sev" id="infoSev">38 节点</span>
        </div>
      </div>
    `;
  }

  connectedCallback() {
    if (this._scene || !this._shadow) return;
    const host = this._shadow.getElementById('canvasHost');
    const initialView = this.getAttribute('view-mode') || 'plumbing';
    const initialCompare = this.getAttribute('compare-mode') || 'defect';
    const initialNode = this.getAttribute('node') || 'basin-straight-pipe';

    this._scene = new HomeXrayScene(host, {
      initialViewMode: initialView,
      initialCompareMode: initialCompare,
      initialNodeId: initialNode,
      onNodeSelect: (node) => {
        this._syncInfoBar(node);
        this.dispatchEvent(
          new CustomEvent('node-select', {
            detail: { node },
            bubbles: true,
            composed: true
          })
        );
      },
      onModeChange: (state) => {
        this._syncButtons(state.viewMode, state.compareMode);
        this.dispatchEvent(
          new CustomEvent('mode-change', {
            detail: state,
            bubbles: true,
            composed: true
          })
        );
      }
    });

    const zoneAttr = this.getAttribute('zone');
    if (zoneAttr) this._scene.focusZone(zoneAttr);

    this._syncButtons(initialView, initialCompare);
    this._syncInfoBar(getNodeById(initialNode));

    this._shadow.getElementById('viewBtns').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-vm]');
      if (btn && this._scene) this._scene.setViewMode(btn.getAttribute('data-vm'));
    });

    this._shadow.getElementById('cmpBtn').addEventListener('click', () => {
      if (!this._scene) return;
      const next = this._scene.compareMode === 'standard' ? 'defect' : 'standard';
      this._scene.setCompareMode(next);
    });
  }

  disconnectedCallback() {
    if (this._scene) {
      this._scene.dispose();
      this._scene = null;
    }
  }

  attributeChangedCallback(name, oldVal, newVal) {
    if (oldVal === newVal || !this._scene) return;
    if (name === 'view-mode' && newVal) this._scene.setViewMode(newVal);
    else if (name === 'compare-mode' && newVal) this._scene.setCompareMode(newVal);
    else if (name === 'node' && newVal) this._scene.selectNode(newVal, { fly: true });
    else if (name === 'zone' && newVal) this._scene.focusZone(newVal);
  }

  _syncButtons(viewMode, compareMode) {
    if (!this._shadow) return;
    this._shadow.querySelectorAll('[data-vm]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-vm') === viewMode);
    });
    const cmpBtn = this._shadow.getElementById('cmpBtn');
    if (cmpBtn) {
      const isStd = compareMode === 'standard';
      cmpBtn.classList.toggle('active-std', isStd);
      cmpBtn.textContent = isStd ? '当前：标准合格构造 ✓' : '对比：偷工减料缺陷 ⚠';
    }
  }

  _syncInfoBar(node) {
    if (!this._shadow || !node) return;
    const infoText = this._shadow.getElementById('infoText');
    const infoSev = this._shadow.getElementById('infoSev');
    if (infoText) infoText.textContent = `[${node.code}] ${node.title} — ${node.estimatedCost}`;
    if (infoSev) infoSev.textContent = node.severity;
  }

  selectNode(idOrCode, opts) {
    return this._scene ? this._scene.selectNode(idOrCode, opts) : null;
  }

  setViewMode(mode) {
    if (this._scene) this._scene.setViewMode(mode);
  }

  setCompareMode(mode) {
    if (this._scene) this._scene.setCompareMode(mode);
  }

  focusZone(zoneId) {
    if (this._scene) this._scene.focusZone(zoneId);
  }

  resetOverview() {
    if (this._scene) this._scene.resetOverview();
  }
}

export function registerHomeXrayLabElement(tagName = TAG_NAME) {
  if (typeof customElements !== 'undefined' && !customElements.get(tagName)) {
    customElements.define(tagName, HomeXrayLabElement);
  }
  return HomeXrayLabElement;
}

registerHomeXrayLabElement();
