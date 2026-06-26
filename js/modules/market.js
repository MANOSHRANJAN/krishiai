// market.js — Marketplace page with Buy/Sell tabs.
//   Buy: browse seeds / fertilizers / tools by category; each listing has a call button.
//   Sell: see other farmers' produce nearby; post your own listing.

import { renderShell } from "../chrome.js";
import { t, tn, getLang } from "../i18n.js";
import { icon } from "../icons.js";
import { getState, addListing, removeListing } from "../storage.js";
import { CROPS, getCrop } from "../data/crops.js";
import { LOCATION_INDEX } from "../data/locations.js";
import { CATEGORIES, listingsForCategory, sellListingsNearby, withDistance } from "../data/marketplace.js";
import { escapeHTML, h, toast } from "../ui.js";

export function renderMarket(root) {
  const lang = getLang();
  const { page } = renderShell(root, { title: t("marketTitle"), showBack: true });

  let tab = "buy";
  let buyCategory = "seeds";

  function paint() {
    page.innerHTML = "";
    page.appendChild(h(`<p class="page__sub" style="margin:0;">${escapeHTML(t("marketIntro"))}</p>`));

    // Tabs
    const tabs = h(`
      <div class="tabs" role="tablist">
        <button role="tab" aria-selected="${tab === "buy" ? "true" : "false"}" data-tab="buy">${escapeHTML(t("tabBuy"))}</button>
        <button role="tab" aria-selected="${tab === "sell" ? "true" : "false"}" data-tab="sell">${escapeHTML(t("tabSell"))}</button>
      </div>
    `);
    page.appendChild(tabs);
    tabs.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-tab]");
      if (!b) return;
      tab = b.dataset.tab;
      paint();
    });

    if (tab === "buy") paintBuy();
    else paintSell();
  }

  function paintBuy() {
    const state = getState();

    // Category chips
    const chips = h(`<div class="quick-chips" role="tablist" aria-label="Category"></div>`);
    for (const cat of CATEGORIES) {
      const btn = h(`
        <button type="button" role="tab" aria-selected="${cat.id === buyCategory ? "true" : "false"}" data-cat="${escapeHTML(cat.id)}" style="${cat.id === buyCategory ? "background:var(--c-primary); color:#fff;" : ""}">
          <span class="icon" aria-hidden="true" style="margin-right:6px;">${icon(cat.icon, { size: 18 })}</span>
          ${escapeHTML(t(cat.labelKey))}
        </button>
      `);
      btn.addEventListener("click", () => {
        buyCategory = cat.id;
        paint();
      });
      chips.appendChild(btn);
    }
    page.appendChild(chips);

    // Listings
    const listings = listingsForCategory(buyCategory, state.locationId);
    if (!listings.length) {
      page.appendChild(h(`<p style="text-align:center; color:var(--c-text-soft); padding:24px 0;">${escapeHTML(t("noAnswer") || "No items")}</p>`));
      return;
    }
    const list = document.createElement("div");
    list.style.display = "flex";
    list.style.flexDirection = "column";
    list.style.gap = "12px";
    page.appendChild(list);

    for (const item of listings) {
      list.appendChild(buyCard(item, lang));
    }
  }

  function paintSell() {
    const state = getState();

    // Add-listing form (collapsed by default)
    const addBtn = h(`
      <button class="btn btn--primary btn--block" type="button">
        <span class="icon" aria-hidden="true">${icon("cart", { size: 22 })}</span>
        ${escapeHTML(t("addListing"))}
      </button>
    `);
    page.appendChild(addBtn);

    const form = h(`
      <section class="card" style="display:none; flex-direction:column; gap:10px;">
        <h3 style="margin:0;">${escapeHTML(t("listProduce"))}</h3>
        <div class="field">
          <label for="ml-crop" style="font-size:13px; color:var(--c-text-soft);">${escapeHTML(t("productName"))}</label>
          <select id="ml-crop"></select>
        </div>
        <div class="field">
          <label for="ml-qty" style="font-size:13px; color:var(--c-text-soft);">${escapeHTML(t("qtyKg"))}</label>
          <input id="ml-qty" type="number" min="1" step="1" placeholder="100" />
        </div>
        <div class="field">
          <label for="ml-price" style="font-size:13px; color:var(--c-text-soft);">${escapeHTML(t("askPrice"))}</label>
          <input id="ml-price" type="number" min="1" step="0.5" placeholder="25" />
        </div>
        <div class="field">
          <label for="ml-phone" style="font-size:13px; color:var(--c-text-soft);">${escapeHTML(t("yourPhone"))}</label>
          <input id="ml-phone" type="tel" inputmode="tel" placeholder="98XXXXXXXX" />
        </div>
        <button class="btn btn--primary" type="button" id="ml-submit">
          ${escapeHTML(t("postListing"))}
        </button>
      </section>
    `);
    page.appendChild(form);
    const cropSel = form.querySelector("#ml-crop");
    for (const c of CROPS) {
      const opt = document.createElement("option");
      opt.value = c.id;
      opt.textContent = tn(c.name);
      if (state.activeCropId === c.id) opt.selected = true;
      cropSel.appendChild(opt);
    }

    addBtn.addEventListener("click", () => {
      const open = form.style.display !== "none";
      form.style.display = open ? "none" : "flex";
    });

    form.querySelector("#ml-submit").addEventListener("click", () => {
      const cropId = cropSel.value;
      const qty = +form.querySelector("#ml-qty").value;
      const price = +form.querySelector("#ml-price").value;
      const phone = form.querySelector("#ml-phone").value.trim();
      if (!qty || !price || !phone) {
        toast(t("needAtLeastOne") || "Fill all fields");
        return;
      }
      addListing({
        id: "u-" + Date.now(),
        crop: cropId,
        qtyKg: qty,
        price,
        seller: { name: "You", loc: state.locationId, phone },
        postedAt: Date.now(),
      });
      toast(t("listingPosted"));
      paint();
    });

    // User's own listings
    const myListings = (getState().listings || []);
    if (myListings.length) {
      page.appendChild(h(`<h3 style="margin:8px 0 0; font-size:18px;">${escapeHTML(t("yourListings"))}</h3>`));
      for (const l of myListings) {
        page.appendChild(sellCard(withDistance(l, state.locationId), lang, /*isMine=*/true));
      }
    }

    // Nearby other listings
    page.appendChild(h(`<h3 style="margin:8px 0 0; font-size:18px;">${escapeHTML(t("listingsNearby"))}</h3>`));
    const nearby = sellListingsNearby(state.locationId);
    for (const l of nearby) {
      page.appendChild(sellCard(l, lang, /*isMine=*/false));
    }
  }

  paint();
}

function buyCard(item, lang) {
  const distLabel = item.distanceKm == null ? "—" : (item.distanceKm < 100 ? t("nearYou") : `${item.distanceKm} km`);
  const card = h(`
    <section class="card market-card" style="display:flex; flex-direction:column; gap:8px;">
      <div style="display:flex; justify-content:space-between; gap:12px; align-items:flex-start;">
        <h4 style="margin:0; font-size:16px; line-height:1.3; flex:1;">${escapeHTML(tn(item.name))}</h4>
        <div style="font-size:20px; font-weight:800; color:var(--c-primary-dark); white-space:nowrap;">₹${item.price}</div>
      </div>
      <div style="display:flex; gap:8px; flex-wrap:wrap; font-size:13px;">
        <span class="chip chip--soft">${escapeHTML(t("soldBy"))}: ${escapeHTML(item.seller.name)}</span>
        ${item.seller.verified ? `<span class="chip" style="background:var(--c-safe-soft, #d4f5d4); color:#1b5e20;">✓ ${escapeHTML(t("verified"))}</span>` : ""}
        <span class="chip chip--soft">
          <span class="icon" aria-hidden="true" style="vertical-align:-3px;">${icon("pin", { size: 14 })}</span>
          ${escapeHTML(item.sellerLocation ? tn(item.sellerLocation.name) : "")} · ${escapeHTML(distLabel)}
        </span>
        ${item.stock === "high" ? `<span class="chip chip--soft" style="background:var(--c-primary-soft); color:var(--c-primary-dark);">${escapeHTML(t("inStock"))}</span>` : ""}
      </div>
      <a class="btn btn--primary" href="tel:${escapeHTML(item.seller.phone.replace(/X/g, '0'))}">
        <span class="icon" aria-hidden="true">${icon("phone", { size: 20 })}</span>
        ${escapeHTML(t("callSeller"))}
      </a>
    </section>
  `);
  return card;
}

function sellCard(listing, lang, isMine) {
  const crop = getCrop(listing.crop);
  const distLabel = listing.distanceKm == null ? "—" : (listing.distanceKm < 50 ? t("nearYou") : `${listing.distanceKm} km`);
  const ago = timeAgo(listing.postedAt);
  return h(`
    <section class="card market-card" style="display:flex; flex-direction:column; gap:8px;">
      <div style="display:flex; gap:12px; align-items:flex-start;">
        <span class="icon" aria-hidden="true" style="background:${crop?.color || "#2e7d32"}; color:#fff; width:42px; height:42px; border-radius:50%; display:grid; place-items:center; font-weight:800; flex-shrink:0;">${escapeHTML(crop?.short || "?")}</span>
        <div style="flex:1;">
          <h4 style="margin:0; font-size:16px; line-height:1.3;">${escapeHTML(tn(crop?.name) || listing.crop)} · ${listing.qtyKg} kg</h4>
          <div style="font-size:13px; color:var(--c-text-soft); margin-top:2px;">
            ${escapeHTML(listing.seller.name)} · ${escapeHTML(listing.sellerLocation ? tn(listing.sellerLocation.name) : "")} · ${escapeHTML(distLabel)} · ${escapeHTML(ago)}
          </div>
        </div>
        <div style="font-size:18px; font-weight:800; color:var(--c-primary-dark);">₹${listing.price}/kg</div>
      </div>
      ${isMine ? "" : `
        <a class="btn btn--primary" href="tel:${escapeHTML(listing.seller.phone.replace(/X/g, '0'))}">
          <span class="icon" aria-hidden="true">${icon("phone", { size: 20 })}</span>
          ${escapeHTML(t("callSeller"))}
        </a>
      `}
    </section>
  `);
}

function timeAgo(ts) {
  const mins = Math.floor((Date.now() - ts) / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}
