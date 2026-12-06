import { computeHouseHealthReport, getNodeById } from '../data/index.js';

const STORAGE_KEY = 'toubi_home_xray_checklist_v1';

/**
 * Persistent state manager for the 15-Minute Viewing Scorecard ("15分钟看房实战打勾清单").
 * Works seamlessly in browser `localStorage` and in-memory fallback (Node tests / private mode).
 */
export class ChecklistStore {
  constructor(storage = typeof localStorage !== 'undefined' ? localStorage : null) {
    this.storage = storage;
    this.houseName = '';
    this.lang = 'zh';
    this.statusMap = {}; // Record<nodeId, 'defect' | 'pass'>
    this.listeners = new Set();
    this._load();
  }

  _load() {
    if (!this.storage) return;
    try {
      const raw = this.storage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        this.houseName = typeof parsed.houseName === 'string' ? parsed.houseName : '';
        if (parsed.statusMap && typeof parsed.statusMap === 'object') {
          this.statusMap = { ...parsed.statusMap };
        }
      }
    } catch {
      // Ignore storage parse or quota errors
    }
  }

  _save() {
    if (!this.storage) return;
    try {
      this.storage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          houseName: this.houseName,
          statusMap: this.statusMap,
          updatedAt: Date.now()
        })
      );
    } catch {
      // Ignore quota errors
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  _emit() {
    const report = this.getReport();
    for (const fn of this.listeners) {
      fn(report, this.statusMap);
    }
  }

  setLang(lang) {
    this.lang = lang === 'en' ? 'en' : 'zh';
    this._emit();
  }

  getNodeStatus(nodeId) {
    return this.statusMap[nodeId] || 'unchecked';
  }

  setNodeStatus(nodeId, status) {
    if (!getNodeById(nodeId)) return;
    if (status === 'defect' || status === 'pass') {
      if (this.statusMap[nodeId] === status) {
        delete this.statusMap[nodeId];
      } else {
        this.statusMap[nodeId] = status;
      }
    } else {
      delete this.statusMap[nodeId];
    }
    this._save();
    this._emit();
  }

  setHouseName(name) {
    this.houseName = String(name || '').slice(0, 80);
    this._save();
    this._emit();
  }

  resetAll() {
    this.statusMap = {};
    this._save();
    this._emit();
  }

  getReport(langOverride) {
    const activeLang = langOverride || this.lang || 'zh';
    return computeHouseHealthReport(this.statusMap, {
      houseName: this.houseName,
      lang: activeLang
    });
  }
}
