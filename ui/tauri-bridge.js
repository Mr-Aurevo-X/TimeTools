/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * Copyright (C) 2026 Mr-Aurevo-X
 * Author: Mr-Aurevo-X | https://github.com/Mr-Aurevo-X
 *
 * TimeTools — pont Tauri v2 → contrat `window.pywebview.api`.
 * Le reste de l'UI (app.js, hub-chrome.js, suite-boot.js, support-crypto.js et
 * ui/vendor/pc-command-kit) continue d'appeler `pywebview.api.<méthode>()` ;
 * ici chaque méthode est routée vers l'API fenêtre Tauri ou une commande Rust.
 * Doit être chargé avant tous les autres scripts.
 */
(function (global) {
  "use strict";

  const T = global.__TAURI__;
  if (!T || !T.core || typeof T.core.invoke !== "function") return; // navigateur simple : fallbacks JS de l'UI

  const invoke = T.core.invoke;
  const win = () => T.window.getCurrentWindow();
  const ok = (extra) => Object.assign({ ok: true }, extra || {});
  const fail = (err) => ({ ok: false, error: String((err && err.message) || err) });
  const guard = (fn) => async (...args) => {
    try {
      return await fn(...args);
    } catch (err) {
      return fail(err);
    }
  };

  const RESIZE_DIR = {
    left: "West",
    right: "East",
    top: "North",
    bottom: "South",
    "top-left": "NorthWest",
    "top-right": "NorthEast",
    "bottom-left": "SouthWest",
    "bottom-right": "SouthEast",
  };

  const api = {
    // ---- fenêtre sans cadre
    window_minimize: guard(async () => { await win().minimize(); return ok(); }),
    window_toggle_maximize: guard(async () => {
      await win().toggleMaximize();
      return ok({ maximized: await win().isMaximized() });
    }),
    window_close: guard(async () => { await win().close(); return ok(); }),
    window_start_drag: guard(async () => { await win().startDragging(); return ok(); }),
    window_start_resize: guard(async (edge) => {
      const key = String(edge || "right").trim().toLowerCase().replace(/_/g, "-");
      const dir = RESIZE_DIR[key];
      if (!dir) return { ok: false, error: "bad edge: " + edge };
      // A maximised window is not resized from its edges (restore it first).
      if (await win().isMaximized()) return { ok: false, error: "maximized" };
      await win().startResizeDragging(dir);
      return ok();
    }),
    // Pas de SetWindowPos piloté par le pointeur : hub-chrome.js bascule alors
    // sur window_start_resize (redimensionnement natif).
    get_window_bounds: async () => ({ ok: false, error: "native resize" }),
    set_window_bounds: async () => ({ ok: false, error: "native resize" }),

    // ---- réglages suite (user-settings.json partagé)
    get_suite_settings: guard(() => invoke("get_suite_settings")),
    get_suite_accent: guard(() => invoke("get_suite_accent")),
    get_suite_language: guard(() => invoke("get_suite_language")),
    get_suite_theme: guard(() => invoke("get_suite_theme")),
    set_suite_language: guard((lang) => invoke("set_suite_language", { lang: String(lang || "fr") })),

    // ---- version / mises à jour (vérif. GitHub optionnelle)
    get_version: guard(() => invoke("get_version")),
    get_update_prefs: guard(() => invoke("get_update_prefs")),
    set_check_updates: guard((enabled) => invoke("set_check_updates", { enabled: enabled !== false })),
    set_update_check_pref: guard((enabled) => invoke("set_check_updates", { enabled: enabled !== false })),
    check_for_update: guard(() => invoke("check_for_update")),
    apply_update: guard(() => invoke("apply_update")),
    dismiss_update: guard((version) => invoke("dismiss_update", { version: version ? String(version) : null })),
    set_auto_update: guard((enabled) => invoke("set_auto_update", { enabled: !!enabled })),
    open_release_page: guard((url) => invoke("open_release_page", { url: String(url || "") })),
    get_about_local_paths: guard(() => invoke("get_about_local_paths")),

    // ---- divers
    beep: guard((kind) => invoke("beep", { kind: String(kind || "alarm") })),
    copy_text: guard((text) => invoke("copy_text", { text: text == null ? "" : String(text) })),
    open_support_url: guard((kind) => invoke("open_support_url", { kind: String(kind || "") })),
    list_crypto_donations: guard(() => invoke("list_crypto_donations")),
    copy_crypto_address: guard((id) => invoke("copy_crypto_address", { id: String(id || "") })),
  };

  global.pywebview = { api: api, platform: "tauri" };

  const ready = () => {
    try { global.dispatchEvent(new Event("pywebviewready")); } catch (_) {}
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", ready, { once: true });
  else setTimeout(ready, 0);
})(typeof window !== "undefined" ? window : globalThis);
