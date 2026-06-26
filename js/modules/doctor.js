// doctor.js — Plant Doctor: take/upload photo, simulate diagnosis from local DB.

import { renderShell } from "../chrome.js";
import { t, tn, getLang } from "../i18n.js";
import { icon } from "../icons.js";
import { getState, pushScan, setActiveCrop } from "../storage.js";
import { getCrop } from "../data/crops.js";
import { diseasesForCrop, getDisease } from "../data/diseases.js";
import { speak } from "../voice.js";
import { escapeHTML, fileToDataURL, toast, h } from "../ui.js";
import { navigate } from "../router.js";

export function renderDoctor(root) {
  const lang = getLang();
  const { page } = renderShell(root, { title: t("plantDoctorTitle"), showBack: true });

  // Stage state
  let stage = "idle"; // 'idle' | 'analyzing' | 'result'
  let imageDataUrl = null;
  let diagnosis = null;

  // Helper to always read fresh state (after a crop switch)
  function ctx() {
    const s = getState();
    return { state: s, crop: getCrop(s.activeCropId) };
  }

  function paint() {
    page.innerHTML = "";
    const { state } = ctx();
    page.appendChild(buildCropSwitcher(state, () => {
      // crop switched: re-render from idle, drop any stale diagnosis
      diagnosis = null;
      stage = "idle";
      imageDataUrl = null;
      paint();
    }));
    if (stage === "idle")      paintIdle();
    else if (stage === "analyzing") paintAnalyzing();
    else                            paintResult();
  }

  function paintIdle() {
    const { crop } = ctx();
    const hero = h(`
      <section class="capture-hero">
        <span class="big-emoji" aria-hidden="true" style="color:${crop?.color || "#2e7d32"}">${icon("leaf", { size: 64 })}</span>
        <p class="page__sub" style="margin:0; max-width: 320px;">${escapeHTML(t("plantDoctorIntro"))}</p>
      </section>
    `);
    page.appendChild(hero);

    const captureBtn = h(`
      <label class="capture-btn" for="cam-input" style="cursor:pointer;">
        <span class="icon" aria-hidden="true">${icon("camera", { size: 32 })}</span>
        ${escapeHTML(t("takePhoto"))}
      </label>
    `);
    page.appendChild(captureBtn);

    const camInput = h(`<input id="cam-input" class="capture-input" type="file" accept="image/*" capture="environment" />`);
    page.appendChild(camInput);
    camInput.addEventListener("change", onPick);

    const galleryBtn = h(`
      <label class="btn btn--ghost btn--block" for="gal-input" style="cursor:pointer;">
        <span class="icon" aria-hidden="true">${icon("gallery", { size: 22 })}</span>
        ${escapeHTML(t("chooseFromGallery"))}
      </label>
    `);
    page.appendChild(galleryBtn);

    const galInput = h(`<input id="gal-input" class="capture-input" type="file" accept="image/*" />`);
    page.appendChild(galInput);
    galInput.addEventListener("change", onPick);

    // Demo prefill if user has no camera (e.g. desktop) — gives a one-tap demo path
    const demoBtn = h(`
      <button class="btn btn--block" type="button" id="demo-btn">
        <span class="icon" aria-hidden="true">${icon("info", { size: 20 })}</span>
        ${escapeHTML(t("demoMode"))}
      </button>
    `);
    page.appendChild(demoBtn);
    demoBtn.addEventListener("click", () => {
      imageDataUrl = null; // no real image — we'll show a placeholder
      runDiagnosis();
    });
  }

  async function onPick(ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    try {
      imageDataUrl = await fileToDataURL(file);
    } catch (_) {
      imageDataUrl = null;
    }
    runDiagnosis();
  }

  function paintAnalyzing() {
    const wrap = h(`
      <section class="capture-hero analyzing">
        ${imageDataUrl
          ? `<img class="preview-img" src="${imageDataUrl}" alt="" />`
          : `<div class="preview-img" style="display:grid;place-items:center;color:var(--c-muted);background:var(--c-surface-2);">${icon("leaf", { size: 64 })}</div>`}
        <div class="spinner" role="progressbar" aria-label="${escapeHTML(t("analyzing"))}"></div>
        <p style="margin:0; font-weight:700;">${escapeHTML(t("analyzing"))}</p>
      </section>
    `);
    page.appendChild(wrap);
  }

  function paintResult() {
    if (!diagnosis) {
      stage = "idle";
      paint();
      return;
    }
    const d = diagnosis;
    const sevKey = d.severity === "urgent" ? "severityUrgent" : d.severity === "caution" ? "severityCaution" : "severitySafe";

    if (imageDataUrl) {
      page.appendChild(h(`<img class="preview-img" src="${imageDataUrl}" alt="" />`));
    }

    const banner = h(`
      <section class="severity-banner severity-banner--${d.severity}">
        <div style="display:flex; align-items:center; gap:12px;">
          <span class="icon" aria-hidden="true" style="font-size:32px;">${icon(d.severity === "urgent" ? "warn" : d.severity === "caution" ? "info" : "check", { size: 32 })}</span>
          <div style="flex:1;">
            <p style="margin:0; opacity:.85; font-size:13px; text-transform:uppercase; letter-spacing:.5px;">${escapeHTML(t("diagnosis"))}</p>
            <h2 style="margin:2px 0 0; font-size:24px; font-weight:800;">${escapeHTML(tn(d.disease.name))}</h2>
          </div>
          <button class="icon-btn" id="speak-result" aria-label="${escapeHTML(t("listen"))}" style="background:rgba(255,255,255,.25);color:#fff;box-shadow:none;">
            ${icon("speaker", { size: 22 })}
          </button>
        </div>
        <div class="diagnosis-stat">
          <span class="diagnosis-stat__label">${escapeHTML(t("confidence"))}</span>
          <span class="diagnosis-stat__value">${d.confidence}%</span>
        </div>
        <div class="diagnosis-stat">
          <span class="diagnosis-stat__label">${escapeHTML(t("affectedArea"))}</span>
          <span class="diagnosis-stat__value">${d.affectedPct}%</span>
        </div>
        <div class="diagnosis-stat">
          <span class="diagnosis-stat__label">${escapeHTML(t("severity"))}</span>
          <span class="diagnosis-stat__value">${escapeHTML(t(sevKey))}</span>
        </div>
      </section>
    `);
    page.appendChild(banner);

    const symptomCard = h(`
      <section class="card">
        <h3 style="margin:0 0 8px; font-size:16px; color:var(--c-text-soft); text-transform:uppercase; letter-spacing:.5px;">${escapeHTML(t("affectedArea"))}</h3>
        <p style="margin:0; font-size:17px; line-height:1.5;">${escapeHTML(tn(d.disease.symptoms))}</p>
      </section>
    `);
    page.appendChild(symptomCard);

    // Treatment tabs
    const tabs = h(`
      <div class="tabs" role="tablist">
        <button role="tab" aria-selected="true"  data-tab="organic">${escapeHTML(t("organic"))}</button>
        <button role="tab" aria-selected="false" data-tab="chemical">${escapeHTML(t("chemical"))}</button>
        <button role="tab" aria-selected="false" data-tab="prevention">${escapeHTML(t("prevention"))}</button>
      </div>
    `);
    page.appendChild(tabs);

    const treatPanel = document.createElement("section");
    treatPanel.className = "card";
    page.appendChild(treatPanel);

    function renderTab(tab) {
      const items = (d.disease[tab] && d.disease[tab][lang]) || (d.disease[tab] && d.disease[tab].en) || [];
      treatPanel.innerHTML = `
        <ol class="step-list">
          ${items.map((step, i) => `
            <li>
              <span class="step-num">${i + 1}</span>
              <span style="flex:1;">${escapeHTML(step)}</span>
            </li>
          `).join("")}
        </ol>
      `;
    }
    renderTab("organic");
    tabs.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-tab]");
      if (!btn) return;
      tabs.querySelectorAll("button").forEach(b => b.setAttribute("aria-selected", b === btn ? "true" : "false"));
      renderTab(btn.dataset.tab);
    });

    // Action row
    const actions = h(`
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
        <button class="btn" id="ask-btn">
          <span class="icon" aria-hidden="true">${icon("assistant", { size: 22 })}</span>
          ${escapeHTML(t("askAboutThis"))}
        </button>
        <button class="btn btn--primary" id="save-btn">
          <span class="icon" aria-hidden="true">${icon("save", { size: 22 })}</span>
          ${escapeHTML(t("saveScan"))}
        </button>
      </div>
    `);
    page.appendChild(actions);

    const retake = h(`
      <button class="btn btn--ghost btn--block" id="retake-btn">
        <span class="icon" aria-hidden="true">${icon("camera", { size: 22 })}</span>
        ${escapeHTML(t("retake"))}
      </button>
    `);
    page.appendChild(retake);

    banner.querySelector("#speak-result").addEventListener("click", () => {
      const text = `${tn(d.disease.name)}. ${tn(d.disease.symptoms)}`;
      speak(text, lang);
    });
    actions.querySelector("#ask-btn").addEventListener("click", () => {
      navigate("assistant", { q: tn(d.disease.name) });
    });
    actions.querySelector("#save-btn").addEventListener("click", () => {
      const { state } = ctx();
      pushScan({
        id: "scan-" + Date.now(),
        cropId: state.activeCropId,
        diseaseId: d.disease.id,
        confidence: d.confidence,
        affectedPct: d.affectedPct,
        severity: d.severity,
        savedAt: Date.now(),
      });
      toast(t("saved"));
    });
    retake.addEventListener("click", () => {
      stage = "idle";
      imageDataUrl = null;
      diagnosis = null;
      paint();
    });
  }

  function runDiagnosis() {
    stage = "analyzing";
    paint();
    setTimeout(() => {
      const active = getCrop(getState().activeCropId);
      diagnosis = simulateDiagnosis(active);
      stage = "result";
      paint();
    }, 1400);
  }

  paint();
}

// Shared crop switcher used by Doctor + Fertilizer pages.
function buildCropSwitcher(state, onChange) {
  const cropIds = state.cropIds || [];
  const switcher = document.createElement("div");
  switcher.className = "crop-switcher";
  switcher.setAttribute("role", "tablist");
  switcher.setAttribute("aria-label", t("yourCrops"));
  for (const cid of cropIds) {
    const c = getCrop(cid);
    if (!c) continue;
    const isActive = cid === state.activeCropId;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "crop-chip" + (isActive ? " crop-chip--active" : "");
    chip.setAttribute("role", "tab");
    chip.setAttribute("aria-selected", isActive ? "true" : "false");
    chip.innerHTML = `
      <span class="crop-chip__dot" style="background:${c.color};">${escapeHTML(c.short)}</span>
      <span class="crop-chip__name">${escapeHTML(tn(c.name))}</span>
    `;
    chip.addEventListener("click", () => {
      if (cid === state.activeCropId) return;
      setActiveCrop(cid);
      onChange();
    });
    switcher.appendChild(chip);
  }
  const addChip = document.createElement("button");
  addChip.type = "button";
  addChip.className = "crop-chip crop-chip--add";
  addChip.innerHTML = `<span style="font-weight:800;">＋</span> <span>${escapeHTML(t("addCrop"))}</span>`;
  addChip.addEventListener("click", () => navigate("onboarding"));
  switcher.appendChild(addChip);
  return switcher;
}

// Pick a plausible disease for the user's crop, with a deterministic-ish but varied choice.
function simulateDiagnosis(crop) {
  if (!crop) return null;
  const candidates = diseasesForCrop(crop.id);
  if (!candidates.length) return null;
  // Use millisecond entropy for variety, but bias toward the first 1-2 most common.
  const idx = Math.floor((Date.now() / 1000) % candidates.length);
  const disease = candidates[idx];
  const confidence = 78 + Math.floor((Date.now() % 1000) / 100); // 78-87
  const affectedPct = 18 + Math.floor((Date.now() % 600) / 20);  // 18-48
  return {
    disease,
    confidence,
    affectedPct,
    severity: disease.severity,
  };
}
