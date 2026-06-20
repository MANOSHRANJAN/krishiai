// storage.js — localStorage-backed user state with sensible defaults.

const KEY = "agri-nexus-state-v1";

const DEFAULTS = {
  onboarded: false,
  lang: "en",
  cropId: null,
  locationId: null,
  scans: [],          // saved plant doctor results
  alerts: [],         // mandi price alerts
  chat: [],           // assistant chat history (capped)
};

let _state = null;

export function loadState() {
  if (_state) return _state;
  try {
    const raw = localStorage.getItem(KEY);
    _state = raw ? { ...DEFAULTS, ...JSON.parse(raw) } : { ...DEFAULTS };
  } catch (_) {
    _state = { ...DEFAULTS };
  }
  return _state;
}

export function saveState(patch) {
  const next = { ...loadState(), ...patch };
  _state = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (_) {}
  return next;
}

export function getState() { return loadState(); }

export function pushScan(scan) {
  const s = loadState();
  const scans = [scan, ...s.scans].slice(0, 20);
  return saveState({ scans });
}

export function pushChat(msg) {
  const s = loadState();
  const chat = [...s.chat, msg].slice(-40);
  return saveState({ chat });
}

export function clearChat() { return saveState({ chat: [] }); }

export function setAlert(cropId) {
  const s = loadState();
  const alerts = Array.from(new Set([...s.alerts, cropId]));
  return saveState({ alerts });
}

export function resetAll() {
  try { localStorage.removeItem(KEY); } catch (_) {}
  _state = null;
  return loadState();
}
