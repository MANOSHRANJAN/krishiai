// weather.js — 7-day weather + alerts + farming tip.

import { renderShell } from "../chrome.js";
import { t, tn, getLang } from "../i18n.js";
import { icon } from "../icons.js";
import { getState } from "../storage.js";
import { LOCATIONS, getLocation } from "../data/locations.js";
import { getForecast, getAlerts, getFarmingTip } from "../data/weather.js";
import { speak } from "../voice.js";
import { escapeHTML, h } from "../ui.js";
import { saveState } from "../storage.js";

export function renderWeather(root) {
  const state = getState();
  const lang = getLang();

  let locationId = state.locationId;
  const { page } = renderShell(root, { title: t("weatherTitle"), showBack: true });

  function paint() {
    page.innerHTML = "";
    const loc = getLocation(locationId);
    const month = new Date().getMonth();
    const forecast = getForecast(locationId, month);
    const today = forecast[0];
    const alerts = getAlerts(forecast);
    const tip = getFarmingTip(forecast, state.activeCropId);

    // Hero
    const hero = h(`
      <section class="card card--hero">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px;">
          <div>
            <p style="margin:0; opacity:.85; font-size:13px;">
              <span class="icon" aria-hidden="true" style="vertical-align:-3px;">${icon("pin", { size: 16 })}</span>
              ${escapeHTML(tn(loc?.name) || "")}, ${escapeHTML(loc?.state || "")}
            </p>
            <h2 style="margin:6px 0 0; font-size:18px; font-weight:600;">${escapeHTML(tn(today.cond))}</h2>
          </div>
          <button class="icon-btn" id="speak-today" aria-label="${escapeHTML(t("listen"))}" style="background:rgba(255,255,255,.25);color:#fff;box-shadow:none;">
            ${icon("speaker", { size: 22 })}
          </button>
        </div>
        <div class="weather-hero" style="margin-top:10px;">
          <span class="weather-hero__icon" aria-hidden="true">${icon(today.icon, { size: 80 })}</span>
          <div>
            <div class="weather-hero__temp">${today.temp}°</div>
            <div class="weather-hero__cond">${escapeHTML(t("feelsLike"))} ${today.feelsLike}°</div>
          </div>
        </div>
        <div class="weather-meta">
          <div><strong>${today.humidity}%</strong>${escapeHTML(t("humidity"))}</div>
          <div><strong>${today.wind} km/h</strong>${escapeHTML(t("wind"))}</div>
          <div><strong>${today.rainPct}%</strong>${escapeHTML(t("rainChance"))}</div>
        </div>
      </section>
    `);
    page.appendChild(hero);
    hero.querySelector("#speak-today").addEventListener("click", () => {
      const text = `${tn(today.cond)}. ${today.temp} degrees. ${tn(tip)}`;
      speak(text, lang);
    });

    // Farming tip
    const tipCard = h(`
      <section class="card" style="background:var(--c-primary-soft); color:var(--c-primary-dark);">
        <h3 style="margin:0 0 6px; font-size:13px; text-transform:uppercase; letter-spacing:.5px;">${escapeHTML(t("farmingTip"))}</h3>
        <p style="margin:0; font-size:17px; line-height:1.5;">${escapeHTML(tn(tip))}</p>
      </section>
    `);
    page.appendChild(tipCard);

    // Alerts
    if (alerts.length) {
      page.appendChild(h(`<h3 style="margin:8px 0 0; font-size:18px;">${escapeHTML(t("activeAlerts"))}</h3>`));
      for (const a of alerts) {
        const card = h(`
          <section class="alert-card alert-card--${a.kind}">
            <span class="icon" aria-hidden="true">${icon(a.kind === "rain" ? "rain" : a.kind === "storm" ? "storm" : a.kind === "frost" ? "fog" : "warn", { size: 32 })}</span>
            <div style="flex:1;">
              <h4 style="margin:0 0 4px; font-size:16px;">${escapeHTML(tn(a.title))}</h4>
              <p style="margin:0; font-size:14px; line-height:1.4;">${escapeHTML(tn(a.message))}</p>
            </div>
            <button class="icon-btn" aria-label="${escapeHTML(t("listen"))}" style="background:rgba(255,255,255,.25); color:#fff; box-shadow:none;">${icon("speaker", { size: 20 })}</button>
          </section>
        `);
        const speakBtn = card.querySelector("button");
        speakBtn.addEventListener("click", () => speak(`${tn(a.title)}. ${tn(a.message)}`, lang));
        page.appendChild(card);
      }
    }

    // 7-day forecast
    page.appendChild(h(`<h3 style="margin:8px 0 0; font-size:18px;">${escapeHTML(t("next7Days"))}</h3>`));
    const row = h(`<div class="forecast-row" role="list"></div>`);
    for (let i = 0; i < forecast.length; i++) {
      const d = forecast[i];
      const dayLabel = i === 0 ? t("todayInShort") : t("day" + d.dayIndex);
      row.appendChild(h(`
        <div class="forecast-day" role="listitem">
          <div class="forecast-day__name">${escapeHTML(dayLabel)}</div>
          <div class="forecast-day__icon" aria-hidden="true" style="color:${d.icon === "rain" || d.icon === "storm" ? "var(--c-info)" : d.icon === "sun" ? "var(--c-accent)" : "var(--c-text-soft)"}">${icon(d.icon, { size: 30 })}</div>
          <div class="forecast-day__hi">${d.hi}°</div>
          <div class="forecast-day__lo">${d.lo}°</div>
          <div class="forecast-day__rain">${d.rainPct}%</div>
        </div>
      `));
    }
    page.appendChild(row);

    // Change location
    const changeBtn = h(`
      <button class="btn btn--ghost btn--block" id="change-loc">
        <span class="icon" aria-hidden="true">${icon("pin", { size: 22 })}</span>
        ${escapeHTML(t("changeLoc"))}
      </button>
    `);
    page.appendChild(changeBtn);
    changeBtn.addEventListener("click", paintLocPicker);
  }

  function paintLocPicker() {
    page.innerHTML = "";
    const card = h(`
      <section class="card" style="display:flex; flex-direction:column; gap:10px;">
        <h3 style="margin:0;">${escapeHTML(t("pickLocation"))}</h3>
        <input type="text" id="loc-search" placeholder="${escapeHTML(t("pickLocation"))}" autocomplete="off" style="min-height: var(--tap); border-radius: var(--radius); border: 2px solid #d6d6c8; padding: 12px 14px; background: var(--c-surface);" />
        <div id="loc-list" style="display:flex; flex-direction:column; gap:8px;"></div>
        <button class="btn btn--ghost btn--block" id="cancel">${escapeHTML(t("cancel"))}</button>
      </section>
    `);
    page.appendChild(card);
    const search = card.querySelector("#loc-search");
    const list = card.querySelector("#loc-list");

    function paintList(filter) {
      list.innerHTML = "";
      const f = (filter || "").toLowerCase();
      const items = LOCATIONS.filter(l =>
        !f || tn(l.name).toLowerCase().includes(f) || l.state.toLowerCase().includes(f)
      ).slice(0, 12);
      for (const l of items) {
        const row = h(`
          <button class="fert-list-item" type="button">
            <span class="icon" aria-hidden="true" style="color:var(--c-primary)">${icon("pin", { size: 22 })}</span>
            <div style="flex:1;">
              <div class="fert-list-item__name">${escapeHTML(tn(l.name))}</div>
              <div class="fert-list-item__npk">${escapeHTML(l.state)}</div>
            </div>
          </button>
        `);
        row.addEventListener("click", () => {
          locationId = l.id;
          saveState({ locationId: l.id });
          paint();
        });
        list.appendChild(row);
      }
    }
    paintList("");
    search.addEventListener("input", () => paintList(search.value));
    card.querySelector("#cancel").addEventListener("click", paint);
  }

  paint();
}
