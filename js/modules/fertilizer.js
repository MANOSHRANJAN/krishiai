// fertilizer.js — Fertilizer scanner: simulate label scan, score against crop+stage.

import { renderShell } from "../chrome.js";
import { t, tn, getLang } from "../i18n.js";
import { icon } from "../icons.js";
import { getState, setActiveCrop } from "../storage.js";
import { getCrop, stageLabel } from "../data/crops.js";
import { FERTILIZERS, matchFertilizer, scoreFertilizer, recommendedDose } from "../data/fertilizers.js";
import { speak } from "../voice.js";
import { escapeHTML, h, toast, fileToDataURL } from "../ui.js";
import { navigate } from "../router.js";

export function renderFertilizer(root) {
  const lang = getLang();
  const { page } = renderShell(root, { title: t("fertilizerTitle"), showBack: true });

  // Per-crop stage choice. Resets when user switches crop.
  const stagePerCrop = {};
  let chosen = null;
  let scanning = false;

  function ctx() {
    const s = getState();
    const crop = getCrop(s.activeCropId);
    const stages = (crop && crop.growthStages) || [];
    if (!stagePerCrop[s.activeCropId]) {
      stagePerCrop[s.activeCropId] = stages[1] || stages[0] || null;
    }
    return { state: s, crop, stages, stage: stagePerCrop[s.activeCropId] };
  }

  function paint() {
    page.innerHTML = "";
    const { state, crop, stages, stage } = ctx();

    // Crop switcher
    page.appendChild(buildCropSwitcher(state, () => {
      chosen = null;
      scanning = false;
      paint();
    }));

    page.appendChild(h(`<p class="page__sub" style="margin:0;">${escapeHTML(t("fertilizerIntro"))}</p>`));

    // Crop + stage selector
    const stageRow = h(`
      <section class="card" style="display:flex; flex-direction:column; gap:10px;">
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="icon" aria-hidden="true" style="color:${crop?.color || "#2e7d32"}">${icon("leaf", { size: 24 })}</span>
          <div style="flex:1;">
            <p style="margin:0; color:var(--c-text-soft); font-size:13px;">${escapeHTML(t("yourCrop"))}</p>
            <p style="margin:0; font-size:18px; font-weight:700;">${escapeHTML(tn(crop?.name) || "")}</p>
          </div>
        </div>
        <div class="field">
          <label for="stage-select" style="font-size:13px; color:var(--c-text-soft);">Stage</label>
          <select id="stage-select"></select>
        </div>
      </section>
    `);
    page.appendChild(stageRow);
    const stageSelect = stageRow.querySelector("#stage-select");
    for (const st of stages) {
      const opt = document.createElement("option");
      opt.value = st;
      opt.textContent = stageLabel(st, lang);
      if (st === stage) opt.selected = true;
      stageSelect.appendChild(opt);
    }
    stageSelect.addEventListener("change", () => {
      stagePerCrop[state.activeCropId] = stageSelect.value;
      paint();
    });

    // Action row: scan or pick from list
    const actions = h(`
      <div class="grid-2">
        <label class="capture-btn" for="fert-cam" style="cursor:pointer; min-height:72px; font-size:17px; gap:8px;">
          <span class="icon" aria-hidden="true">${icon("camera", { size: 28 })}</span>
          ${escapeHTML(t("scanLabel"))}
        </label>
        <button class="btn btn--accent btn--lg" id="pick-list" type="button">
          <span class="icon" aria-hidden="true">${icon("search", { size: 22 })}</span>
          ${escapeHTML(t("pickFromList"))}
        </button>
      </div>
    `);
    page.appendChild(actions);

    const camInput = h(`<input id="fert-cam" class="capture-input" type="file" accept="image/*" capture="environment" />`);
    page.appendChild(camInput);
    camInput.addEventListener("change", onCamPick);

    actions.querySelector("#pick-list").addEventListener("click", paintList);

    if (scanning) paintScanning();
    else if (chosen) paintResult();
  }

  async function onCamPick(ev) {
    const file = ev.target.files && ev.target.files[0];
    if (!file) return;
    scanning = true;
    paint();
    try { await fileToDataURL(file); } catch (_) {}
    setTimeout(() => {
      const { state, stage } = ctx();
      const ranked = FERTILIZERS
        .map(f => ({ f, s: scoreFertilizer(f.id, state.activeCropId, stage).score }))
        .sort((a, b) => b.s - a.s);
      chosen = ranked[Math.floor(Math.random() * Math.min(3, ranked.length))].f;
      scanning = false;
      paint();
    }, 1100);
  }

  function paintScanning() {
    page.appendChild(h(`
      <section class="capture-hero analyzing">
        <div class="spinner" role="progressbar" aria-label="${escapeHTML(t("reading"))}"></div>
        <p style="margin:0; font-weight:700;">${escapeHTML(t("reading"))}</p>
      </section>
    `));
  }

  function paintList() {
    const dlg = h(`
      <section class="card" style="display:flex; flex-direction:column; gap:10px;">
        <h3 style="margin:0;">${escapeHTML(t("pickFromList"))}</h3>
        <div id="fert-list" style="display:flex; flex-direction:column; gap:8px;"></div>
      </section>
    `);
    page.appendChild(dlg);
    const list = dlg.querySelector("#fert-list");
    for (const f of FERTILIZERS) {
      const npk = `${f.npk.n}-${f.npk.p}-${f.npk.k}`;
      const row = h(`
        <button class="fert-list-item" type="button">
          <span class="icon" aria-hidden="true" style="color:${f.type === "organic" ? "var(--c-safe)" : "var(--c-info)"}">${icon("fertilizer", { size: 26 })}</span>
          <div style="flex:1;">
            <div class="fert-list-item__name">${escapeHTML(tn(f.name))}</div>
            <div class="fert-list-item__npk">NPK ${npk}</div>
          </div>
          <span class="chip ${f.type === "organic" ? "chip--soft" : ""}" style="font-size:12px;">${f.type === "organic" ? escapeHTML(t("organic")) : escapeHTML(t("chemical"))}</span>
        </button>
      `);
      row.addEventListener("click", () => {
        chosen = f;
        paint();
      });
      list.appendChild(row);
    }
  }

  function paintResult() {
    const { state, stage } = ctx();
    const f = chosen;
    const score = scoreFertilizer(f.id, state.activeCropId, stage);
    const dose = recommendedDose(f.id, state.activeCropId);
    const verdictKey = score.verdict === "good" ? "goodForCrop" : score.verdict === "bad" ? "notForCrop" : "okayForCrop";
    const verdictClass = score.verdict === "good" ? "verdict--good" : score.verdict === "bad" ? "verdict--bad" : "verdict--meh";
    const verdictIcon = score.verdict === "good" ? "check" : score.verdict === "bad" ? "cross" : "warn";

    // Verdict banner
    const verdict = h(`
      <section class="verdict ${verdictClass}">
        <span class="icon" aria-hidden="true">${icon(verdictIcon, { size: 36 })}</span>
        <div style="flex:1;">
          <div style="font-size:15px; opacity:.9; font-weight:600;">${escapeHTML(tn(f.name))}</div>
          <div>${escapeHTML(t(verdictKey))}</div>
        </div>
        <button class="icon-btn" id="speak-fert" aria-label="${escapeHTML(t("listen"))}" style="background:rgba(255,255,255,.25); color:#fff; box-shadow:none;">
          ${icon("speaker", { size: 22 })}
        </button>
      </section>
    `);
    page.appendChild(verdict);
    verdict.querySelector("#speak-fert").addEventListener("click", () => {
      speak(`${tn(f.name)}. ${t(verdictKey)}. ${tn(f.note)}`, lang);
    });

    // NPK breakdown
    const max = Math.max(f.npk.n, f.npk.p, f.npk.k, 60);
    const card = h(`
      <section class="card">
        <h3 style="margin:0 0 10px; font-size:14px; color:var(--c-text-soft); text-transform:uppercase; letter-spacing:.5px;">${escapeHTML(t("contains"))}</h3>
        <div class="npk-bars">
          ${nutrientBar("n", "N", f.npk.n, max, t("nutrientNitrogen"))}
          ${nutrientBar("p", "P", f.npk.p, max, t("nutrientPhosphorus"))}
          ${nutrientBar("k", "K", f.npk.k, max, t("nutrientPotassium"))}
        </div>
        <p style="margin:14px 0 0; font-size:14px; color:var(--c-text-soft);">${escapeHTML(tn(f.note))}</p>
      </section>
    `);
    page.appendChild(card);

    // Dose card (only if it's at least okay)
    if (score.verdict !== "bad") {
      const stLabel = stageLabel(stage, lang);
      const doseCard = h(`
        <section class="card" style="background:var(--c-surface-2);">
          <h3 style="margin:0 0 6px; font-size:14px; color:var(--c-text-soft); text-transform:uppercase; letter-spacing:.5px;">${escapeHTML(t("recommendedDose"))}</h3>
          <p style="margin:0; font-size:22px; font-weight:800;">${escapeHTML(t("dosePerAcre", { kg: dose }))}</p>
          <p style="margin:4px 0 0; color:var(--c-text-soft);">${escapeHTML(t("applyAt", { stage: stLabel }))}</p>
        </section>
      `);
      page.appendChild(doseCard);
    }

    // Reset / change
    const reset = h(`
      <button class="btn btn--ghost btn--block" type="button">
        ${escapeHTML(t("pickFromList"))}
      </button>
    `);
    reset.addEventListener("click", () => { chosen = null; paint(); });
    page.appendChild(reset);
  }

  paint();
}

// Reusable crop switcher (matches the one on home + doctor)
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

function nutrientBar(key, letter, value, max, label) {
  const pct = Math.max(2, Math.min(100, Math.round((value / max) * 100)));
  return `
    <div class="npk-bar" title="${escapeHTML(label)}">
      <span class="npk-bar__label ${key}">${letter}</span>
      <span class="npk-bar__track"><span class="npk-bar__fill ${key}" style="width:${pct}%;"></span></span>
      <span class="npk-bar__value">${value}%</span>
    </div>
  `;
}
