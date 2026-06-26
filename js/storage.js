// storage.js — localStorage-backed user state with sensible defaults.

const KEY = "agri-nexus-state-v1";

const DEFAULTS = {
  onboarded: false,
  lang: "en",
  cropIds: [],        // all crops the user grows
  activeCropId: null, // the one currently being viewed
  locationId: null,
  scans: [],          // saved plant doctor results
  alerts: [],         // mandi price alerts
  chat: [],           // assistant chat history (capped)
  listings: [],       // user's own marketplace sell listings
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
  // Migration: pre-multi-crop builds stored a single `cropId`.
  // Move it onto cropIds + activeCropId so existing users keep their selection.
  if (_state.cropId && (!_state.cropIds || !_state.cropIds.length)) {
    _state.cropIds = [_state.cropId];
    _state.activeCropId = _state.cropId;
  }
  if (!_state.cropIds) _state.cropIds = [];
  if (!_state.activeCropId && _state.cropIds.length) {
    _state.activeCropId = _state.cropIds[0];
  }
  // Keep legacy cropId in sync so any unmigrated reader still works.
  _state.cropId = _state.activeCropId;
  return _state;
}

export function saveState(patch) {
  const next = { ...loadState(), ...patch };
  // Re-derive cropId from activeCropId for any legacy reader.
  if ("activeCropId" in patch || "cropIds" in patch) {
    if (!next.activeCropId && next.cropIds && next.cropIds.length) {
      next.activeCropId = next.cropIds[0];
    }
    next.cropId = next.activeCropId;
  }
  _state = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch (_) {}
  return next;
}

export function getState() { return loadState(); }

export function setActiveCrop(cropId) {
  const s = loadState();
  if (!s.cropIds.includes(cropId)) return s;
  return saveState({ activeCropId: cropId });
}

export function addCrop(cropId) {
  const s = loadState();
  if (s.cropIds.includes(cropId)) return s;
  const cropIds = [...s.cropIds, cropId];
  return saveState({ cropIds, activeCropId: s.activeCropId || cropId });
}

export function removeCrop(cropId) {
  const s = loadState();
  const cropIds = s.cropIds.filter(c => c !== cropId);
  const activeCropId = s.activeCropId === cropId ? (cropIds[0] || null) : s.activeCropId;
  return saveState({ cropIds, activeCropId });
}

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

export function addListing(listing) {
  const s = loadState();
  const listings = [listing, ...(s.listings || [])].slice(0, 30);
  return saveState({ listings });
}

export function removeListing(id) {
  const s = loadState();
  const listings = (s.listings || []).filter(l => l.id !== id);
  return saveState({ listings });
}
