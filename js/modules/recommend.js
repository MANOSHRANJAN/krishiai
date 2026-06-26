// recommend.js — Crop Recommendations page.
// Suggests the best crops for the user's village, season, and current mandi prices.

import { renderShell } from "../chrome.js";
import { t, tn, getLang } from "../i18n.js";
import { icon } from "../icons.js";
import { getState, addCrop, setActiveCrop } from "../storage.js";
import { getLocation } from "../data/locations.js";
import { recommendCrops } from "../data/recommendations.js";
import { PRICE_UNIT } from "../data/mandi.js";
import { speak } from "../voice.js";
import { escapeHTML, h, toast } from "../ui.js";

export function renderRecommend(root) {
  const lang = getLang();
  const { page } = renderShell(root, { title: t("recommendTitle"), showBack: true });

  function paint() {
    page.innerHTML = "";
    const state = getState();
    const loc = getLocation(state.locationId);

    // Intro / context
    page.appendChild(h(`<p class="page__sub" style="margin:0;">${escapeHTML(t("recommendIntro"))}</p>`));
    page.appendChild(h(`
      <div class="context-strip">
        <span class="chip chip--soft">
          <span class="icon" aria-hidden="true">${icon("pin", { size: 16 })}</span>
          ${escapeHTML(tn(loc?.name) || "")}
        </span>
        <span class="chip chip--soft">${escapeHTML(t("day" + new Date().getDay()))} · ${escapeHTML(monthLabel(lang))}</span>
      </div>
    `));

    // Compute ranked list
    const ranked = recommendCrops({
      locationId: state.locationId,
      month: new Date().getMonth(),
      excludeIds: state.cropIds || [],
    });

    // Section header
    page.appendChild(h(`<h3 style="margin:8px 0 0; font-size:18px;">${escapeHTML(t("recommendForYou"))}</h3>`));

    // Top 8 cards, scored
    for (const rec of ranked.slice(0, 8)) {
      page.appendChild(cropCard(rec, lang, () => {
        addCrop(rec.crop.id);
        setActiveCrop(rec.crop.id);
        toast(`✓ ${tn(rec.crop.name)}`);
        paint();
      }));
    }
  }

  paint();
}

function cropCard(rec, lang, onAdd) {
  const { crop, score, inSeason, water, profit, reasons, alreadyGrowing } = rec;
  const waterText = water === 3 ? t("waterHigh") : water === 2 ? t("waterMed") : t("waterLow");
  const profitDisplay = profit.profit > 0 ? `₹${formatINR(profit.profit)}` : "—";
  const yieldDisplay = profit.yieldKg ? `${formatINR(profit.yieldKg)} ${PRICE_UNIT(crop.id)}` : "—";
  const durDisplay = profit.durationDays ? `${profit.durationDays}d` : "—";
  const reasonList = (reasons[lang] || reasons.en).slice(0, 3);

  const scoreColor = score >= 70 ? "var(--c-safe, #2e7d32)" : score >= 45 ? "var(--c-warn, #ef6c00)" : "var(--c-danger, #c62828)";

  const card = h(`
    <section class="card recommend-card" style="display:flex; flex-direction:column; gap:12px; ${alreadyGrowing ? "opacity:.65;" : ""}">
      <div style="display:flex; align-items:flex-start; gap:12px;">
        <span class="icon" aria-hidden="true" style="background:${crop.color}; color:#fff; width:56px; height:56px; border-radius:50%; display:grid; place-items:center; font-weight:800; font-size:18px; flex-shrink:0;">${escapeHTML(crop.short)}</span>
        <div style="flex:1;">
          <h4 style="margin:0; font-size:18px; line-height:1.3;">${escapeHTML(tn(crop.name))}</h4>
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-top:6px;">
            ${inSeason ? `<span class="chip" style="background:var(--c-primary-soft); color:var(--c-primary-dark); font-size:12px;">✓ ${escapeHTML(t("plantNow"))}</span>` : ""}
            ${alreadyGrowing ? `<span class="chip chip--soft" style="font-size:12px;">${escapeHTML(t("alreadyGrowing"))}</span>` : ""}
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-size:24px; font-weight:800; color:${scoreColor}; line-height:1;">${score}</div>
          <div style="font-size:11px; color:var(--c-text-soft); text-transform:uppercase; letter-spacing:.5px;">${escapeHTML(t("matchScore"))}</div>
        </div>
      </div>

      <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
        <div style="background:var(--c-surface-2); border-radius:10px; padding:8px;">
          <div style="font-size:11px; color:var(--c-text-soft); text-transform:uppercase; letter-spacing:.4px;">${escapeHTML(t("expectedYield"))}</div>
          <div style="font-size:14px; font-weight:700; margin-top:2px;">${escapeHTML(yieldDisplay)}</div>
        </div>
        <div style="background:var(--c-surface-2); border-radius:10px; padding:8px;">
          <div style="font-size:11px; color:var(--c-text-soft); text-transform:uppercase; letter-spacing:.4px;">${escapeHTML(t("profitPerAcre"))}</div>
          <div style="font-size:14px; font-weight:700; margin-top:2px; color:${profit.profit > 0 ? "var(--c-primary-dark)" : "var(--c-text-soft)"};">${escapeHTML(profitDisplay)}</div>
        </div>
        <div style="background:var(--c-surface-2); border-radius:10px; padding:8px;">
          <div style="font-size:11px; color:var(--c-text-soft); text-transform:uppercase; letter-spacing:.4px;">${escapeHTML(t("duration"))}</div>
          <div style="font-size:14px; font-weight:700; margin-top:2px;">${escapeHTML(durDisplay)}</div>
        </div>
      </div>

      <div>
        <div style="font-size:11px; color:var(--c-text-soft); text-transform:uppercase; letter-spacing:.5px; margin-bottom:6px;">${escapeHTML(t("why"))}</div>
        <ul style="margin:0; padding-left:18px; font-size:14px; line-height:1.5;">
          ${reasonList.map(r => `<li>${escapeHTML(r)}</li>`).join("")}
        </ul>
      </div>

      <div style="display:flex; gap:8px;">
        <button class="btn btn--ghost speak-this" type="button" style="flex:0 0 auto; width:48px; padding:0;">
          <span class="icon" aria-hidden="true">${icon("speaker", { size: 20 })}</span>
        </button>
        <button class="btn ${alreadyGrowing ? "btn--ghost" : "btn--primary"} add-btn" type="button" style="flex:1;" ${alreadyGrowing ? "disabled" : ""}>
          <span class="icon" aria-hidden="true">${icon(alreadyGrowing ? "check" : "leaf", { size: 20 })}</span>
          ${escapeHTML(alreadyGrowing ? t("alreadyGrowing") : t("addToMyCrops"))}
        </button>
      </div>
    </section>
  `);

  card.querySelector(".speak-this").addEventListener("click", () => {
    speak(`${tn(crop.name)}. ${reasonList.join(". ")}`, lang);
  });
  if (!alreadyGrowing) {
    card.querySelector(".add-btn").addEventListener("click", onAdd);
  }
  return card;
}

function formatINR(n) {
  // Indian-style grouping (lakhs / thousands)
  return Math.round(n).toLocaleString("en-IN");
}

function monthLabel(lang) {
  const m = new Date().getMonth();
  const labels = {
    en: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    hi: ["जन","फर","मार्च","अप्रै","मई","जून","जुला","अग","सित","अक्टू","नव","दिस"],
    as: ["জা","ফে","মা","এ","মে","জু","জুলা","আ","ছে","অ","ন","ডি"],
  };
  return (labels[lang] || labels.en)[m];
}
