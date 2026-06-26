// mandi.js — Market prices: today's best, nearby mandis, 7-day chart, alerts.

import { renderShell } from "../chrome.js";
import { t, tn, getLang } from "../i18n.js";
import { icon } from "../icons.js";
import { getState, setAlert } from "../storage.js";
import { getCrop, CROPS } from "../data/crops.js";
import { getLocation } from "../data/locations.js";
import { mandiList, priceHistory, priceTrend, bestPrice, priceInsight, PRICE_UNIT } from "../data/mandi.js";
import { speak } from "../voice.js";
import { escapeHTML, h, toast } from "../ui.js";
import { saveState } from "../storage.js";

export function renderMandi(root) {
  const state = getState();
  const lang = getLang();
  let cropId = state.activeCropId;

  const { page } = renderShell(root, { title: t("mandiTitle"), showBack: true });

  function paint() {
    page.innerHTML = "";
    const crop = getCrop(cropId);
    const userLoc = getLocation(state.locationId);
    const list = mandiList(cropId, state.locationId);
    const best = bestPrice(cropId, state.locationId);
    const insight = priceInsight(cropId, state.locationId);
    const history = priceHistory(cropId, state.locationId);
    const trend = priceTrend(cropId, state.locationId);
    const unit = PRICE_UNIT(cropId);

    // Crop selector
    const sel = h(`
      <section class="card" style="display:flex; flex-direction:column; gap:10px;">
        <div class="field">
          <label for="crop-select" style="font-size:13px; color:var(--c-text-soft);">${escapeHTML(t("selectCrop"))}</label>
          <select id="crop-select"></select>
        </div>
      </section>
    `);
    const crSel = sel.querySelector("#crop-select");
    for (const c of CROPS) {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = tn(c.name);
      if (c.id === cropId) opt.selected = true;
      crSel.appendChild(opt);
    }
    crSel.addEventListener("change", () => {
      cropId = crSel.value;
      paint();
    });
    page.appendChild(sel);

    // Best price hero
    if (best) {
      const trendIcon = best.trend.dir === "up" ? "arrowUp" : best.trend.dir === "down" ? "arrowDown" : "flat";
      const trendCls  = best.trend.dir === "up" ? "trend-up"  : best.trend.dir === "down" ? "trend-down" : "trend-flat";
      const sign = best.trend.pct > 0 ? "+" : "";
      const hero = h(`
        <section class="card card--hero">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px;">
            <div>
              <p style="margin:0; opacity:.85; font-size:13px;">${escapeHTML(t("bestPriceToday"))}</p>
              <h2 style="margin:6px 0 0; font-size:18px; font-weight:600;">${escapeHTML(tn(crop?.name) || "")} · ${escapeHTML(tn(best.location.name))}</h2>
            </div>
            <button class="icon-btn" id="speak-best" aria-label="${escapeHTML(t("listen"))}" style="background:rgba(255,255,255,.25);color:#fff;box-shadow:none;">
              ${icon("speaker", { size: 22 })}
            </button>
          </div>
          <div class="price-hero" style="margin-top:10px;">
            <div class="price-hero__amount">₹${best.price}</div>
            <div class="price-hero__unit">${escapeHTML(t("perKg"))}</div>
            <div class="price-hero__where" style="margin-top:6px; opacity:.85;">
              <span class="icon" aria-hidden="true" style="vertical-align:-3px;">${icon("pin", { size: 16 })}</span>
              ${best.distanceKm} km · ${escapeHTML(best.location.state)}
            </div>
          </div>
          <div style="margin-top:12px; display:flex; gap:10px; align-items:center;">
            <span class="chip" style="background:rgba(255,255,255,.18); color:#fff; box-shadow:none;">
              <span class="icon ${trendCls}" aria-hidden="true">${icon(trendIcon, { size: 16 })}</span>
              ${sign}${best.trend.pct}% · 7d
            </span>
          </div>
        </section>
      `);
      page.appendChild(hero);
      hero.querySelector("#speak-best").addEventListener("click", () => {
        speak(`${tn(crop?.name)}. ${escapeHTMLPlain(t("bestPriceToday"))}: ${best.price} rupees per ${unit} at ${tn(best.location.name)}.`, lang);
      });
    }

    // Insight
    if (insight) {
      page.appendChild(h(`
        <p style="margin:0; padding: 12px 16px; background: var(--c-accent-soft); color: #8a4a00; border-radius: var(--radius); font-weight:600;">
          ${escapeHTML(t("insightHigher", { top: tn(insight.top.name), bottom: tn(insight.bottom.name), pct: insight.pct }))}
        </p>
      `));
    }

    // Price history bars
    const max = Math.max(...history);
    const min = Math.min(...history);
    const range = Math.max(1, max - min);
    page.appendChild(h(`<h3 style="margin:8px 0 -8px; font-size:18px;">${escapeHTML(t("sevenDayHistory"))}</h3>`));
    const histCard = h(`
      <section class="card">
        <div class="history-bars" style="position:relative;">
          ${history.map((p, i) => {
            const pct = 18 + Math.round(((p - min) / range) * 70);
            const dayLabel = i === history.length - 1 ? t("todayInShort") : "-" + (history.length - 1 - i) + "d";
            return `<div data-day="${escapeHTML(dayLabel)}" style="height:${pct}%;" title="₹${p}"></div>`;
          }).join("")}
        </div>
        <div style="display:flex; justify-content:space-between; margin-top:24px; font-size:13px; color:var(--c-text-soft);">
          <span>₹${min}</span>
          <span>₹${max}</span>
        </div>
      </section>
    `);
    page.appendChild(histCard);

    // Set alert button
    const alerted = state.alerts.includes(cropId);
    const alertBtn = h(`
      <button class="btn ${alerted ? "btn--ghost" : "btn--accent"} btn--block">
        <span class="icon" aria-hidden="true">${icon("bell", { size: 22 })}</span>
        ${escapeHTML(alerted ? t("alertSet") : t("setAlert"))}
      </button>
    `);
    if (alerted) alertBtn.disabled = true;
    alertBtn.addEventListener("click", () => {
      setAlert(cropId);
      toast(t("alertSet"));
      paint();
    });
    page.appendChild(alertBtn);

    // Mandi list (nearby first)
    page.appendChild(h(`<h3 style="margin:8px 0 0; font-size:18px;">${escapeHTML(t("nearYou"))}</h3>`));
    for (const m of list.slice(0, 10)) {
      const trendIcon = m.trend.dir === "up" ? "arrowUp" : m.trend.dir === "down" ? "arrowDown" : "flat";
      const trendCls  = m.trend.dir === "up" ? "trend-up"  : m.trend.dir === "down" ? "trend-down" : "trend-flat";
      const sign = m.trend.pct > 0 ? "+" : "";
      const distLabel = m.distanceKm < 100 ? t("nearYou") : (m.distanceKm < 500 ? `${m.distanceKm} km` : t("farFromYou"));
      const row = h(`
        <button class="price-row" type="button">
          <div>
            <div class="price-row__name">${escapeHTML(tn(m.location.name))}</div>
            <div class="price-row__sub">${escapeHTML(m.location.state)} · ${escapeHTML(distLabel)}</div>
          </div>
          <div class="price-row__price">₹${m.price}</div>
          <div class="price-row__trend ${trendCls}">
            ${icon(trendIcon, { size: 14 })} ${sign}${m.trend.pct}%
          </div>
        </button>
      `);
      page.appendChild(row);
    }
  }

  paint();
}

function escapeHTMLPlain(s) { return String(s == null ? "" : s); }
