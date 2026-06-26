// schemes.js — Government Schemes page.
// Lists relevant schemes, lets the user expand each for benefit/eligibility/apply steps.

import { renderShell } from "../chrome.js";
import { t, tn } from "../i18n.js";
import { icon } from "../icons.js";
import { getState } from "../storage.js";
import { rankSchemes } from "../data/schemes.js";
import { speak } from "../voice.js";
import { getLang } from "../i18n.js";
import { escapeHTML, h } from "../ui.js";

export function renderSchemes(root) {
  const state = getState();
  const lang = getLang();

  const { page } = renderShell(root, { title: t("schemesTitle"), showBack: true });

  page.appendChild(h(`<p class="page__sub" style="margin:0;">${escapeHTML(t("schemesIntro"))}</p>`));

  // Match schemes to profile (we treat the user as a landholding farmer by default).
  const ranked = rankSchemes({ hasLand: true, crops: state.cropIds || [] });

  const list = document.createElement("div");
  list.style.display = "flex";
  list.style.flexDirection = "column";
  list.style.gap = "12px";
  page.appendChild(list);

  for (const { scheme } of ranked) {
    list.appendChild(renderSchemeCard(scheme, lang));
  }
}

function renderSchemeCard(scheme, lang) {
  const card = document.createElement("section");
  card.className = "card scheme-card";

  // Header (always visible)
  const header = h(`
    <button class="scheme-card__header" type="button" aria-expanded="false" style="display:flex; align-items:center; gap:12px; width:100%; background:transparent; border:0; padding:0; text-align:left; cursor:pointer;">
      <span class="icon" aria-hidden="true" style="background:var(--c-primary-soft); color:var(--c-primary-dark); width:48px; height:48px; border-radius:50%; display:grid; place-items:center; flex-shrink:0;">
        ${icon("scheme", { size: 26 })}
      </span>
      <div style="flex:1;">
        <p style="margin:0; font-size:13px; color:var(--c-primary); font-weight:700; text-transform:uppercase; letter-spacing:.5px;">${escapeHTML(t("eligibleFor"))}</p>
        <h3 style="margin:2px 0 0; font-size:17px; line-height:1.3;">${escapeHTML(tn(scheme.name))}</h3>
      </div>
      <span class="scheme-card__chevron" aria-hidden="true" style="color:var(--c-text-soft); font-size:18px;">▾</span>
    </button>
  `);
  card.appendChild(header);

  // Benefit (always visible — the key value)
  const benefit = h(`
    <p style="margin:12px 0 0; font-size:15px; line-height:1.5; color:var(--c-text);">
      <strong style="color:var(--c-primary-dark);">${escapeHTML(t("benefit"))}:</strong>
      ${escapeHTML(tn(scheme.benefit))}
    </p>
  `);
  card.appendChild(benefit);

  // Expandable body
  const body = document.createElement("div");
  body.className = "scheme-card__body";
  body.style.display = "none";
  body.style.marginTop = "12px";
  body.style.paddingTop = "12px";
  body.style.borderTop = "1px dashed var(--c-border, #e0e0d0)";
  body.innerHTML = `
    <p style="margin:0 0 6px;"><strong style="color:var(--c-text-soft); font-size:13px; text-transform:uppercase; letter-spacing:.5px;">${escapeHTML(t("eligibility"))}</strong></p>
    <p style="margin:0 0 14px; font-size:15px; line-height:1.5;">${escapeHTML(tn(scheme.eligibility))}</p>

    <p style="margin:0 0 6px;"><strong style="color:var(--c-text-soft); font-size:13px; text-transform:uppercase; letter-spacing:.5px;">${escapeHTML(t("howToApply"))}</strong></p>
    <ol class="step-list" style="margin: 0 0 14px;">
      ${(scheme.applySteps[lang] || scheme.applySteps.en).map((step, i) => `
        <li>
          <span class="step-num">${i + 1}</span>
          <span style="flex:1;">${escapeHTML(step)}</span>
        </li>
      `).join("")}
    </ol>

    <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
      <a class="btn btn--primary" href="${escapeHTML(scheme.officialUrl)}" target="_blank" rel="noopener noreferrer">
        <span class="icon" aria-hidden="true">${icon("scheme", { size: 20 })}</span>
        ${escapeHTML(t("openSite"))}
      </a>
      <a class="btn btn--ghost" href="tel:${escapeHTML(scheme.helpline)}">
        <span class="icon" aria-hidden="true">${icon("phone", { size: 20 })}</span>
        ${escapeHTML(t("helpline"))} ${escapeHTML(scheme.helpline)}
      </a>
    </div>

    <button class="btn btn--ghost btn--block speak-this" type="button" style="margin-top:10px;">
      <span class="icon" aria-hidden="true">${icon("speaker", { size: 20 })}</span>
      ${escapeHTML(t("listen"))}
    </button>
  `;
  card.appendChild(body);

  // Toggle
  header.addEventListener("click", () => {
    const open = body.style.display !== "none";
    body.style.display = open ? "none" : "block";
    header.setAttribute("aria-expanded", open ? "false" : "true");
    header.querySelector(".scheme-card__chevron").textContent = open ? "▾" : "▴";
  });

  // Speak
  body.querySelector(".speak-this").addEventListener("click", () => {
    const text = `${tn(scheme.name)}. ${tn(scheme.benefit)}. ${tn(scheme.eligibility)}.`;
    speak(text, lang);
  });

  return card;
}
