// assistant.js — Farm Assistant chat: text + voice input, KB-driven answers.

import { renderShell } from "../chrome.js";
import { t, tn, getLang } from "../i18n.js";
import { icon } from "../icons.js";
import { getState, pushChat } from "../storage.js";
import { getCrop } from "../data/crops.js";
import { getLocation } from "../data/locations.js";
import { findAnswer, suggestedQuestions } from "../data/qa.js";
import { speak, listen, stopListening, isListenSupported, stopSpeaking } from "../voice.js";
import { escapeHTML, nl2br, h, toast } from "../ui.js";

export function renderAssistant(root, params) {
  const state = getState();
  const lang = getLang();
  const crop = getCrop(state.activeCropId);
  const loc  = getLocation(state.locationId);

  const { page } = renderShell(root, { title: t("assistantTitle"), showBack: true });

  // Top context strip
  const ctx = h(`
    <div class="context-strip">
      <span class="chip chip--soft">${icon("leaf", { size: 16 })} ${escapeHTML(tn(crop?.name) || "")}</span>
      <span class="chip chip--soft">${icon("pin", { size: 16 })} ${escapeHTML(tn(loc?.name) || "")}</span>
    </div>
  `);
  page.appendChild(ctx);

  // Quick questions (suggested)
  const suggestions = suggestedQuestions({ cropId: state.activeCropId, lang });
  const sugWrap = h(`<div></div>`);
  if (state.chat.length === 0) {
    sugWrap.innerHTML = `
      <p style="margin: 4px 0 0; color: var(--c-text-soft); font-weight:600;">${escapeHTML(t("quickQuestions"))}</p>
      <div class="quick-chips" id="suggestions"></div>
    `;
    page.appendChild(sugWrap);
    const sugList = sugWrap.querySelector("#suggestions");
    for (const s of suggestions) {
      const b = h(`<button type="button">${escapeHTML(s.q)}</button>`);
      b.addEventListener("click", () => handleQuestion(s.q));
      sugList.appendChild(b);
    }
  }

  // Chat container
  const chat = h(`<div class="chat" id="chat" role="log" aria-live="polite"></div>`);
  page.appendChild(chat);

  // Render existing messages
  for (const msg of state.chat) appendMessage(msg);

  // If a question was passed via the route (e.g. from Plant Doctor), prefill.
  const composer = h(`
    <div class="composer">
      <button class="icon-btn" id="mic-btn" aria-label="${escapeHTML(t("listen"))}">
        ${icon("mic", { size: 22 })}
      </button>
      <input type="text" id="msg-input" placeholder="${escapeHTML(t("typeYourQuestion"))}" autocomplete="off" />
      <button class="icon-btn" id="send-btn" aria-label="${escapeHTML(t("askAssistant"))}" style="background:var(--c-primary); color:#fff;">
        ${icon("send", { size: 22 })}
      </button>
    </div>
  `);
  page.appendChild(composer);

  const input = composer.querySelector("#msg-input");
  const sendBtn = composer.querySelector("#send-btn");
  const micBtn = composer.querySelector("#mic-btn");

  if (params && params.q) {
    input.value = params.q;
    setTimeout(() => input.focus(), 0);
  }

  sendBtn.addEventListener("click", () => {
    const v = input.value.trim();
    if (!v) return;
    input.value = "";
    handleQuestion(v);
  });
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendBtn.click();
  });

  // Voice input
  let listening = false;
  micBtn.addEventListener("click", () => {
    if (listening) {
      stopListening();
      return;
    }
    if (!isListenSupported()) {
      toast(t("voiceUnsupported"));
      return;
    }
    listen({
      langCode: lang,
      onStart: () => {
        listening = true;
        micBtn.classList.add("mic-btn--listening");
        toast(t("listening"));
      },
      onResult: (text) => {
        input.value = text;
        handleQuestion(text);
      },
      onError: () => {
        toast(t("voiceUnsupported"));
      },
      onEnd: () => {
        listening = false;
        micBtn.classList.remove("mic-btn--listening");
      },
    });
  });

  function handleQuestion(text) {
    // Hide suggestions after first question
    if (sugWrap.parentNode === page) sugWrap.remove();

    appendMessage({ role: "me", text, ts: Date.now() }, true);
    pushChat({ role: "me", text, ts: Date.now() });

    const match = findAnswer(text, { cropId: state.activeCropId });
    let reply, src;
    if (match) {
      reply = match.a[lang] || match.a.en;
      src = match.source[lang] || match.source.en;
    } else {
      reply = t("noAnswer");
      src = null;
    }
    setTimeout(() => {
      const m = { role: "bot", text: reply, source: src, ts: Date.now() };
      appendMessage(m, true);
      pushChat(m);
    }, 350);
  }

  function appendMessage(msg, scroll) {
    const isMe = msg.role === "me";
    const bubble = h(`
      <div class="bubble ${isMe ? "bubble--me" : "bubble--bot"}">
        ${nl2br(msg.text)}
        ${msg.source ? `<span class="bubble__source">${escapeHTML(t("sourceLabel"))}: ${escapeHTML(msg.source)}</span>` : ""}
        ${!isMe ? `<button class="icon-btn speak-this" aria-label="${escapeHTML(t("listen"))}" style="margin-top:8px;background:var(--c-primary-soft);color:var(--c-primary-dark);box-shadow:none;width:36px;height:36px;font-size:16px;">${icon("speaker", { size: 18 })}</button>` : ""}
      </div>
    `);
    chat.appendChild(bubble);
    const speakBtn = bubble.querySelector(".speak-this");
    if (speakBtn) {
      speakBtn.addEventListener("click", () => speak(msg.text, lang));
    }
    if (scroll) bubble.scrollIntoView({ behavior: "smooth", block: "end" });
  }

  // Cleanup: stop voice if user navigates away
  return () => {
    stopListening();
    stopSpeaking();
  };
}
