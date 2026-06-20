// voice.js — speech synthesis + recognition with graceful fallback

import { LANG_META, getLang } from "./i18n.js";

const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const synth = window.speechSynthesis;

export function isSpeechSupported() { return !!synth; }
export function isListenSupported() { return !!SR; }

export function speak(text, langCode) {
  if (!synth || !text) return false;
  try {
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const lang = LANG_META[langCode || getLang()];
    u.lang = lang ? lang.speech : "en-IN";
    u.rate = 0.95;
    u.pitch = 1;
    synth.speak(u);
    return true;
  } catch (_) {
    return false;
  }
}

export function stopSpeaking() {
  if (synth) try { synth.cancel(); } catch (_) {}
}

let _activeRecognizer = null;

export function listen({ langCode, onResult, onError, onStart, onEnd }) {
  if (!SR) {
    if (onError) onError("unsupported");
    return null;
  }
  try {
    const r = new SR();
    const lang = LANG_META[langCode || getLang()];
    r.lang = lang ? lang.speech : "en-IN";
    r.interimResults = false;
    r.maxAlternatives = 1;
    r.continuous = false;

    r.onstart = () => onStart && onStart();
    r.onresult = (e) => {
      const text = e.results[0][0].transcript;
      onResult && onResult(text);
    };
    r.onerror = (e) => onError && onError(e.error || "error");
    r.onend = () => {
      _activeRecognizer = null;
      onEnd && onEnd();
    };

    _activeRecognizer = r;
    r.start();
    return r;
  } catch (e) {
    if (onError) onError("exception");
    return null;
  }
}

export function stopListening() {
  if (_activeRecognizer) {
    try { _activeRecognizer.stop(); } catch (_) {}
    _activeRecognizer = null;
  }
}
