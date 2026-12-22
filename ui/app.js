/**
 * SPDX-License-Identifier: GPL-3.0-or-later
 * Copyright (C) 2026 Mr-Aurevo-X
 * Author: Mr-Aurevo-X · https://github.com/Mr-Aurevo-X
 */
/** TimeTools UI: tabs, clocks, timers, About, settings. */
(() => {
  "use strict";

  const TAB_KEYS = {
    horodatage: "tabHorodatage",
    stopwatch: "tabStopwatch",
    timers: "tabTimers",
    pomodoro: "tabPomodoro",
  };

  const SUITE_I18N = {
    fr: {
      tagline: "Horodatage · chrono · minuteries · Pomodoro",
      copyright: "Copyright (C) 2026 Mr-Aurevo-X — logiciel libre, GPL-3.0-or-later",
      title: "TimeTools",
      subtitle: "Horodatage · chrono · minuteries · Pomodoro",
      featuresTitle: "Fonctions",
      features:
        "Unix s/ms ↔ date, chrono + tours, 1–3 minuteries/alarmes (son optionnel), Pomodoro 25/5. 100% local.",
      privacy: "Détail légal, chemins locaux et options réseau : À propos.",
      soundLabel: "Son système (alarmes)",
      legalFree: "100% gratuit",
      legalLocal:
        "100% sans télémétrie — seule connexion : vérif. versions",
      aboutTitle: "À propos — TimeTools",
      aboutBody:
        "Suite temps Mr-Aurevo-X : horodatage Unix, chronomètre, minuteries et Pomodoro. 100% gratuit, 100% local. Son système optionnel. Mise à jour non garantie.",
      aboutRights:
        "Logiciel libre : vous pouvez l’utiliser, l’étudier, le modifier et le redistribuer selon la licence GPL-3.0-or-later. Fourni en l’état, sans aucune garantie.",
      btnAbout: "À propos",
      aboutRepoLabel: "Code source et versions (GitHub)",
      btnCopyRepo: "Copier",
      aboutCopied: "Lien copié.",

      langSwitchAria: "Langue",
      supportNote: "Si le boulot te plaît, un café — sinon profite.",
      aboutToggle: "Vérifier les nouvelles versions sur GitHub",
      aboutHintOn: "Quand activé : un appel API GitHub au démarrage (lecture seule, pas de téléchargement).",
      aboutHintOff: "Désactivé : aucune requête GitHub. 100% local hors actions utilisateur.",
      aboutVersion: "Version {ver}",
      aboutWoundBy: "remonté à la main par Mr-Aurevo-X",
      aboutLegalTerms: "CGU",
      aboutLegalPrivacy: "Confidentialité",
      aboutLegalMentions: "Mentions",
      aboutLegalNotices: "Notices",
      btnOpenRelease: "Ouvrir sur GitHub",
      aboutPathsTitle: "Chemins locaux (désinstall / ménage)",
      aboutPathsIntro: "Identifie clairement quoi supprimer. Les préférences partagées Mr-Aurevo-X restent si d’autres apps les utilisent.",
      aboutPathCopied: "Chemin copié.",
      weekShort: "sem.",
      dayShort: "jour",
      legalLoadFail: "Impossible de charger {file}",
      winGroup: "Fenêtre",
      winMinTitle: "Réduire",
      winMaxTitle: "Agrandir",
      winCloseTitle: "Fermer",
      winCloseLabel: "fermer",
      supportAria: "Soutien facultatif",
      supportCrypto: "Dons crypto",
      aboutRepoAria: "Dépôt GitHub",
      btnCopyRepoTitle: "Copier le lien",
      aboutLegalAria: "Documents légaux",
      btnCopyPath: "Copier",
      btnClose: "Fermer",
      updateTitle: "Nouvelle version disponible",
      updateDetail: "v{local} → v{remote}",
      btnLater: "Plus tard",
      ready: "Prêt",
      tabHorodatage: "Horodatage",
      tabStopwatch: "Chronomètre",
      tabTimers: "Minuteries",
      tabPomodoro: "Pomodoro",
      nowUnix: "Unix maintenant",
      nowLocal: "Heure locale",
      tz: "Fuseau",
      inputLabel: "Timestamp Unix ou date ISO",
      unitLabel: "Unité",
      unitAuto: "Auto",
      pickLabel: "Choisir date/heure (local)",
      pickPlaceholder: "jj/mm/aaaa hh:mm:ss",
      btnNow: "Maintenant",
      copied: "Copié",
      copyFail: "Copie impossible",
      invalid: "Entrée invalide",
      detectedS: "Interprété comme secondes",
      detectedMs: "Interprété comme millisecondes",
      detectedIso: "Date ISO reconnue",
      detectedPick: "Date/heure locale",
      rUnixS: "Unix (secondes)",
      rUnixMs: "Unix (millisecondes)",
      rIsoUtc: "ISO 8601 (UTC)",
      rIsoLocal: "ISO 8601 (local)",
      rHumanLocal: "Date locale",
      rHumanUtc: "Date UTC",
      rRelative: "Relatif",
      rWeekday: "Jour / semaine",
      copy: "Copier",
      btnStart: "Démarrer",
      btnPause: "Pause",
      btnReset: "Réinitialiser",
      btnLap: "Tour",
      btnSkip: "Passer",
      lap: "Tour",
      timerTitle: "Minuterie",
      minutes: "min",
      seconds: "s",
      timerDone: "Minuterie terminée !",
      pomoWork: "Travail",
      pomoBreak: "Pause",
      pomoWorkMin: "Travail (min)",
      pomoBreakMin: "Pause (min)",
      pomoRound: "Cycle",
      pomoDone: "Fin de phase !",
    },
    en: {
      tagline: "Timestamp · stopwatch · timers · Pomodoro",
      copyright: "Copyright (C) 2026 Mr-Aurevo-X — free software, GPL-3.0-or-later",
      title: "TimeTools",
      subtitle: "Timestamp · stopwatch · timers · Pomodoro",
      featuresTitle: "Features",
      features:
        "Unix s/ms ↔ date, stopwatch + laps, 1–3 timers/alarms (optional sound), Pomodoro 25/5. 100% local.",
      privacy: "Legal details, local paths and network options: About.",
      soundLabel: "System sound (alarms)",
      legalFree: "100% free",
      legalLocal:
        "100% no telemetry — only network: version check",
      aboutTitle: "About — TimeTools",
      aboutBody:
        "Mr-Aurevo-X time suite: Unix timestamps, stopwatch, timers and Pomodoro. 100% free, 100% local. Optional system sound. Updates not guaranteed.",
      aboutRights:
        "Free software: you may use, study, change and share it under GPL-3.0-or-later. Provided as is, without warranty of any kind.",
      btnAbout: "About",
      aboutRepoLabel: "Source code and releases (GitHub)",
      btnCopyRepo: "Copy",
      aboutCopied: "Link copied.",

      langSwitchAria: "Language",
      supportNote: "If you like the work, a coffee — otherwise enjoy.",
      aboutToggle: "Check for new versions on GitHub",
      aboutHintOn: "When on: one GitHub API call at startup (read-only, no download).",
      aboutHintOff: "Off: no GitHub requests. 100% local except user actions.",
      aboutVersion: "Version {ver}",
      aboutWoundBy: "hand-wound by Mr-Aurevo-X",
      aboutLegalTerms: "Terms",
      aboutLegalPrivacy: "Privacy",
      aboutLegalMentions: "Legal notice",
      aboutLegalNotices: "Notices",
      btnOpenRelease: "Open on GitHub",
      aboutPathsTitle: "Local paths (uninstall / cleanup)",
      aboutPathsIntro: "Clear labels for what to remove. Shared Mr-Aurevo-X prefs stay if other apps use them.",
      aboutPathCopied: "Path copied.",
      weekShort: "week",
      dayShort: "day",
      legalLoadFail: "Could not load {file}",
      winGroup: "Window",
      winMinTitle: "Minimize",
      winMaxTitle: "Maximize",
      winCloseTitle: "Close",
      winCloseLabel: "close",
      supportAria: "Optional support",
      supportCrypto: "Crypto tips",
      aboutRepoAria: "GitHub repository",
      btnCopyRepoTitle: "Copy link",
      aboutLegalAria: "Legal documents",
      btnCopyPath: "Copy",
      btnClose: "Close",
      updateTitle: "New version available",
      updateDetail: "v{local} → v{remote}",
      btnLater: "Later",
      ready: "Ready",
      tabHorodatage: "Timestamp",
      tabStopwatch: "Stopwatch",
      tabTimers: "Timers",
      tabPomodoro: "Pomodoro",
      nowUnix: "Unix now",
      nowLocal: "Local time",
      tz: "Timezone",
      inputLabel: "Unix timestamp or ISO date",
      unitLabel: "Unit",
      unitAuto: "Auto",
      pickLabel: "Pick date/time (local)",
      pickPlaceholder: "mm/dd/yyyy hh:mm:ss",
      btnNow: "Now",
      copied: "Copied",
      copyFail: "Copy failed",
      invalid: "Invalid input",
      detectedS: "Interpreted as seconds",
      detectedMs: "Interpreted as milliseconds",
      detectedIso: "ISO date recognized",
      detectedPick: "Local date/time",
      rUnixS: "Unix (seconds)",
      rUnixMs: "Unix (milliseconds)",
      rIsoUtc: "ISO 8601 (UTC)",
      rIsoLocal: "ISO 8601 (local)",
      rHumanLocal: "Local date",
      rHumanUtc: "UTC date",
      rRelative: "Relative",
      rWeekday: "Weekday / week",
      copy: "Copy",
      btnStart: "Start",
      btnPause: "Pause",
      btnReset: "Reset",
      btnLap: "Lap",
      btnSkip: "Skip",
      lap: "Lap",
      timerTitle: "Timer",
      minutes: "min",
      seconds: "s",
      timerDone: "Timer finished!",
      pomoWork: "Focus",
      pomoBreak: "Break",
      pomoWorkMin: "Focus (min)",
      pomoBreakMin: "Break (min)",
      pomoRound: "Round",
      pomoDone: "Phase ended!",
    },
  };

  let suiteLang = "fr";
  const t = (key) => (SUITE_I18N[suiteLang] && SUITE_I18N[suiteLang][key]) || SUITE_I18N.fr[key] || key;
  const esc = (s) => String(s == null ? "" : s)
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#39;");

  const $ = (id) => document.getElementById(id);
  const setStatus = (msg) => {
    const node = $("status");
    if (!node) return;
    const text = msg || "";
    node.textContent = text;
    const readyFr = SUITE_I18N.fr.ready;
    const readyEn = SUITE_I18N.en.ready;
    const isReady = !!text && (text === t("ready") || text === readyFr || text === readyEn);
    node.classList.toggle("is-ready", isReady);
  };

  function apiReady() {
    return new Promise((resolve) => {
      if (window.pywebview && window.pywebview.api) return resolve(window.pywebview.api);
      window.addEventListener("pywebviewready", () => resolve(window.pywebview.api), { once: true });
      setTimeout(() => resolve(window.pywebview && window.pywebview.api), 2500);
    });
  }

  let audioCtx = null;
  async function playBeep(kind) {
    const toggle = $("soundToggle");
    if (toggle && !toggle.checked) return;
    const api = window.pywebview && window.pywebview.api;
    if (api && api.beep) { try { api.beep(kind || "alarm"); } catch (_) {} }
    try {
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.connect(g); g.connect(audioCtx.destination);
      o.frequency.value = kind === "tick" ? 880 : 660;
      g.gain.setValueAtTime(0.001, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.25, audioCtx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
      o.start();
      o.stop(audioCtx.currentTime + 0.5);
    } catch (_) {}
  }

  const pad = (n, w = 2) => String(Math.abs(n)).padStart(w, "0");

  /* ---------- Horodatage (EpochClock) ---------- */
  const epochEl = {
    tsInput: $("tsInput"),
    unitSel: $("unitSel"),
    pick: $("pick"),
    btnNow: $("btnNow"),
    parseNote: $("parseNote"),
    resultGrid: $("resultGrid"),
    liveUnix: $("liveUnix"),
    liveLocal: $("liveLocal"),
    liveTz: $("liveTz"),
  };

  function tzOffsetStr(d) {
    const off = -d.getTimezoneOffset();
    const sign = off >= 0 ? "+" : "-";
    const h = Math.floor(Math.abs(off) / 60);
    const m = Math.abs(off) % 60;
    return `${sign}${pad(h)}:${pad(m)}`;
  }

  function isoLocal(d) {
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` +
      `T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}${tzOffsetStr(d)}`;
  }

  function relative(d) {
    const diffMs = d.getTime() - Date.now();
    const abs = Math.abs(diffMs);
    const units = [
      ["year", 31557600000], ["month", 2629800000], ["day", 86400000],
      ["hour", 3600000], ["minute", 60000], ["second", 1000],
    ];
    let unit = "second";
    let val = Math.round(diffMs / 1000);
    for (const [u, ms] of units) {
      if (abs >= ms || u === "second") {
        unit = u;
        val = Math.round(diffMs / ms);
        break;
      }
    }
    try {
      const rtf = new Intl.RelativeTimeFormat(suiteLang === "en" ? "en" : "fr", { numeric: "auto" });
      return rtf.format(val, unit);
    } catch (_) {
      return `${val} ${unit}`;
    }
  }

  function weekInfo(d) {
    const day = d.toLocaleDateString(suiteLang === "en" ? "en-US" : "fr-FR", { weekday: "long" });
    const tmp = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dayNum = (tmp.getUTCDay() + 6) % 7;
    tmp.setUTCDate(tmp.getUTCDate() - dayNum + 3);
    const firstThursday = new Date(Date.UTC(tmp.getUTCFullYear(), 0, 4));
    const week = 1 + Math.round(
      ((tmp - firstThursday) / 86400000 - 3 + ((firstThursday.getUTCDay() + 6) % 7)) / 7
    );
    const doy = Math.floor((Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) -
      Date.UTC(d.getFullYear(), 0, 0)) / 86400000);
    return `${day} · ${t("weekShort")} ${week} · ${t("dayShort")} ${doy}`;
  }

  function unixSeconds(d) {
    return Math.floor(d.getTime() / 1000);
  }

  // The time inside a date text and the offset right after it: "22:15", "10:15:30.5 PM", "10:00 +0200".
  function timeIn(s) {
    return /(?<![\d+-])(\d{1,2}):(\d{1,2})(?::(\d{1,2})(?:\.(\d+))?)?(?:\s*(am|pm)(?![a-z]))?(?:\s*([+-]\d{1,2})(?::?(\d{2}))?(?!\d))?/i.exec(s);
  }

  // Minutes ahead of UTC: an offset ("+02", "30") or else a name (GMT, PST...). NaN when no such zone can exist.
  function zoneMinutes(name, hours, minutes) {
    if (hours) {
      if (Math.abs(hours) > 14 || Number(minutes || 0) > 59) return NaN;
      return Number(hours) * 60 + (hours[0] === "-" ? -1 : 1) * Number(minutes || 0);
    }
    const american = { e: -5, c: -6, m: -7, p: -8 }[name[0].toLowerCase()];
    return american ? (american + (/^.d/i.test(name) ? 1 : 0)) * 60 : 0;
  }

  // Milliseconds of a date text, NaN when it is not a date or does not exist. Without a zone it is local time.
  function parseDateString(raw) {
    const s = raw.replace(/\s+/g, " ").trim();
    if (s.length > 100) return NaN; // no date is that long, and the patterns below would be slow on a pasted page
    // Words may come before the date ("Tue, 2024-03-05"). A zone or a month among them counts: they are kept.
    const meaning = /(?<!\p{L})((z|utc?|gmt|[ecmp][sd]t)(?!\p{L})|jan|feb|mar(?!di)|apr|may|jun|jul|aug|sep|oct|nov|dec)/iu;
    const noWords = s.replace(/^\p{L}\D*[ :](?=\d)/u, (words) => (meaning.test(words) ? words : ""));
    // A time, then a zone, may come first too: "10:00 UTC 2024-03-05" is read as "2024-03-05 10:00 UTC".
    const first = timeIn(noWords);
    const digits = (first && first.index === 0 ? `${noWords.slice(first[0].length).replace(/^[ ,]+/, "")} ${first[0]}` : noWords)
      .replace(/^((?:z|utc?|gmt|[ecmp][sd]t)(?: ?[+-]\d{1,2}(?::?\d{2})?)?)[ ,]+(?=\d)(.*)$/i, "$2 $1")
      .replace(/^\d{4}-\d{2}$/, "$&-01");
    const ymd = /^(\+\d{6}|-(?!0{6})\d{6}|\d{4})( ?[-\/.] ?| )(\d{1,2})\2(\d{1,2})(?!\d)\.?(.*)$/.exec(digits);
    const dmy = /^(\d{1,2})( ?[-\/.] ?| )(\d{1,2})\2(\d{4}|\d{2})(?!\d)\.?(.*)$/.exec(digits);
    const found = ymd || dmy;
    if (!found || (noWords !== s && found[2] === " ")) return parseNamedMonth(s);
    let year;
    let month;
    let day;
    if (ymd) {
      [year, month, day] = [ymd[1], ymd[3], ymd[4]].map(Number);
    } else if (dmy[1] > 31 && dmy[4].length === 2) { // "99-12-31"
      [year, month, day] = [Number(dmy[1]) + (dmy[1] < 50 ? 2000 : 1900), Number(dmy[3]), Number(dmy[4])];
    } else {
      const shortYear = dmy[4].length === 2;
      year = Number(dmy[4]) + (!shortYear ? 0 : dmy[4] < 50 ? 2000 : 1900);
      // Day first in French, month first in English, unless only the other order can be a date (4/30/2024).
      [day, month] = (suiteLang === "en" ? [dmy[3], dmy[1]] : [dmy[1], dmy[3]]).map(Number);
      if (month > 12 && !(shortYear && suiteLang === "en")) [day, month] = [month, day]; // 24-03-05 may start with the year
    }
    const d = new Date(2000, 0, 1);
    d.setFullYear(year, month - 1, day); // the constructor reads years 0 to 99 as 1900 to 1999
    if (d.getMonth() !== month - 1 || d.getDate() !== day) return NaN;

    // After the day: a time, a zone, both or nothing.
    const rest = found[5];
    const time = timeIn(rest);
    const around = time ? `${rest.slice(0, time.index)} ${rest.slice(time.index + time[0].length)}` : rest;
    const zone = /^(T|[, ]+)? *(z|utc?|gmt|[ecmp][sd]t)? *(?:([+-]\d{1,2})(?::?(\d{2}))?)? *(?:\([^)]*\))? *$/i.exec(around);
    if (!zone || (time && time.index === 0)) return NaN;
    if (/T/i.test(zone[1] || "") && !(time && time.index === 1)) return NaN;
    if (!time && zone[3] && !zone[2] && !(zone[3][0] === "+" && zone[4])) return NaN; // "2024-03-05-10:00" is not an offset
    const [hh, mm, ss, ms] = time
      ? [time[1], time[2], time[3] || 0, (time[4] || "").padEnd(3, "0").slice(0, 3)].map(Number)
      : [0, 0, 0, 0];
    const half = ((time && time[5]) || "").toLowerCase();
    if (mm > 59 || ss > 59 || hh > (half ? 12 : 24) || (hh === 24 && mm + ss + ms > 0)) return NaN;
    const hour = half ? (hh % 12) + (half === "pm" ? 12 : 0) : hh; // 24:00 is the next midnight
    const offset = time && time[6] ? [time[6], time[7]] : [zone[3], zone[4]];
    if (zone[2] || offset[0]) {
      const utc = new Date(0);
      utc.setUTCFullYear(year, month - 1, day);
      return utc.setUTCHours(hour, mm, ss, ms) - zoneMinutes(zone[2], ...offset) * 60000;
    }
    if (!time) return d.getTime();
    d.setHours(hour, mm, ss, ms);
    return d.getHours() === hour % 24 && d.getMinutes() === mm ? d.getTime() : NaN; // skipped by the clock change
  }

  // A date with the month in letters ("Tue, 30 Apr 2024 10:00:00 GMT"), read as the same date in digits.
  function parseNamedMonth(s) {
    const text = s.replace(/\([^)]*\)/g, " ");
    const time = timeIn(text);
    const noTime = time ? text.replace(time[0], " ") : text;
    const zone = /(?<![a-z])(z|utc?|gmt|[ecmp][sd]t)(?![a-z])(\s*[+-]\d{1,2}(:?\d{2})?(?!\d))?/i.exec(noTime);
    const day = zone ? noTime.replace(zone[0], " ") : noTime;
    const months = day.match(/(?<!\p{L})(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\p{L}*/giu);
    const numbers = day.match(/\d+/g) || [];
    // Words may come before the date, only the month may follow its first number.
    const after = day.slice(day.search(/\d/)).match(/\p{L}+/gu) || [];
    if (!months || numbers.length > 2 || after.some((word) => !months.includes(word))) return NaN;
    if (numbers.length === 1 && numbers[0].length === 4) numbers.unshift("1"); // "May 2024", but not "May 24"
    if (numbers.length < 2) return NaN;
    if (numbers[0].length === 4) numbers.reverse();
    const [date, year] = numbers;
    const century = year.length === 2 ? (year < "50" ? "20" : "19") : "";
    if (date.length > 2 || (century + year).length !== 4) return NaN;
    const month = "janfebmaraprmayjunjulaugsepoctnovdec".indexOf(months.pop().slice(0, 3).toLowerCase()) / 3 + 1;
    return parseDateString(`${century}${year}-${pad(month)}-${date} ${time ? time[0] : ""} ${zone ? zone[0] : ""}`.trim());
  }

  function parseInput() {
    const raw = String(epochEl.tsInput.value || "").trim();
    if (!raw) return null;
    const unit = epochEl.unitSel.value;
    if (/^-?\d+(\.\d+)?$/.test(raw)) {
      const num = Number(raw);
      let ms;
      let note;
      if (unit === "s") { ms = num * 1000; note = t("detectedS"); }
      else if (unit === "ms") { ms = num; note = t("detectedMs"); }
      else {
        const digits = raw.replace(/^-/, "").split(".")[0].length;
        if (digits >= 13) { ms = num; note = t("detectedMs"); }
        else { ms = num * 1000; note = t("detectedS"); }
      }
      return { date: new Date(ms), note };
    }
    const parsed = parseDateString(raw);
    if (!isNaN(parsed)) return { date: new Date(parsed), note: t(/^\d{1,2}[-\/.]\d/.test(raw) ? "detectedPick" : "detectedIso") };
    return null;
  }

  const ROWS = [
    ["rUnixS", (d) => String(unixSeconds(d))],
    ["rUnixMs", (d) => String(d.getTime())],
    ["rIsoUtc", (d) => d.toISOString()],
    ["rIsoLocal", (d) => isoLocal(d)],
    ["rHumanLocal", (d) => d.toLocaleString(suiteLang === "en" ? "en-US" : "fr-FR", { dateStyle: "full", timeStyle: "medium" })],
    ["rHumanUtc", (d) => d.toLocaleString(suiteLang === "en" ? "en-US" : "fr-FR", { dateStyle: "full", timeStyle: "medium", timeZone: "UTC" }) + " UTC"],
    ["rRelative", (d) => relative(d)],
    ["rWeekday", (d) => weekInfo(d)],
  ];

  function formatPick(d) {
    if (!d || isNaN(d.getTime())) return "";
    const date = suiteLang === "en"
      ? `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${String(d.getFullYear()).padStart(4, "0")}`
      : `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${String(d.getFullYear()).padStart(4, "0")}`;
    return `${date} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }

  function parsePickValue(raw) {
    const ms = parseDateString(String(raw || "").trim());
    return isNaN(ms) ? null : new Date(ms);
  }

  function syncPickFromDate(d, force) {
    if (!epochEl.pick) return;
    if (!force && document.activeElement === epochEl.pick) return;
    epochEl.pick.value = formatPick(d);
    epochEl.pick.placeholder = t("pickPlaceholder");
  }

  // 04/05 is 4 May in French and April 5 in English: its two numbers are swapped, so that it stays the same day.
  function switchDateLanguage(next) {
    const fields = [epochEl.tsInput, epochEl.pick];
    const read = (field) => parseDateString(field.value.trim());
    const before = fields.map(read);
    suiteLang = next;
    fields.forEach((field, i) => {
      if (isNaN(before[i]) || read(field) === before[i]) return;
      field.value = field.value.replace(/(\d{1,2})(\s*[-\/.]\s*|\s+)(\d{1,2})/, "$3$2$1");
    });
  }

  // Nothing of the previous date stays on screen next to a text that was refused.
  function showInvalid(text) {
    epochEl.resultGrid.innerHTML = "";
    epochEl.parseNote.textContent = text.trim() ? t("invalid") : "";
  }

  function renderEpoch() {
    const parsed = parseInput();
    epochEl.resultGrid.innerHTML = "";
    if (!parsed || isNaN(parsed.date.getTime())) {
      showInvalid(epochEl.tsInput.value);
      syncPickFromDate(null, false);
      return;
    }
    epochEl.parseNote.textContent = parsed.note || "";
    const d = parsed.date;
    syncPickFromDate(d, false);
    ROWS.forEach(([key, fn]) => {
      let value;
      try { value = fn(d); } catch (_) { value = "—"; }
      const row = document.createElement("div");
      row.className = "result-row";
      const lab = document.createElement("span");
      lab.className = "result-label";
      lab.textContent = t(key);
      const val = document.createElement("span");
      val.className = "result-value";
      val.textContent = value;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn copy-btn";
      btn.textContent = t("copy");
      btn.addEventListener("click", () => copyText(value));
      row.appendChild(lab);
      row.appendChild(val);
      row.appendChild(btn);
      epochEl.resultGrid.appendChild(row);
    });
  }

  function setNow() {
    epochEl.tsInput.value = String(unixSeconds(new Date()));
    epochEl.unitSel.value = "s";
    renderEpoch();
    syncPickFromDate(new Date(), true);
  }

  function onPick() {
    const d = parsePickValue(epochEl.pick.value);
    if (!d) {
      if (epochEl.pick.value.trim()) showInvalid(epochEl.pick.value);
      else renderEpoch(); // emptied: back to the timestamp field
      return;
    }
    epochEl.tsInput.value = String(unixSeconds(d));
    epochEl.unitSel.value = "s";
    renderEpoch();
    epochEl.parseNote.textContent = t("detectedPick");
  }

  async function copyText(text) {
    const api = await apiReady();
    if (!text) return;
    try {
      if (api && api.copy_text) {
        const res = await api.copy_text(String(text));
        if (res && res.ok) { setStatus(t("copied")); return; }
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(String(text));
        setStatus(t("copied"));
        return;
      }
      setStatus(t("copyFail"));
    } catch (_) {
      setStatus(t("copyFail"));
    }
  }

  function tickLive() {
    const now = new Date();
    epochEl.liveUnix.textContent = String(unixSeconds(now));
    epochEl.liveLocal.textContent = now.toLocaleTimeString(suiteLang === "en" ? "en-US" : "fr-FR");
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      epochEl.liveTz.textContent = `${tz} (UTC${tzOffsetStr(now)})`;
    } catch (_) {
      epochEl.liveTz.textContent = `UTC${tzOffsetStr(now)}`;
    }
  }

  /* ---------- Stopwatch ---------- */
  function fmtStopwatch(ms) {
    const total = Math.floor(ms);
    const cs = Math.floor((total % 1000) / 10);
    const s = Math.floor(total / 1000) % 60;
    const m = Math.floor(total / 60000) % 60;
    const h = Math.floor(total / 3600000);
    if (h > 0) return `${pad(h)}:${pad(m)}:${pad(s)}.${pad(cs)}`;
    return `${pad(m)}:${pad(s)}.${pad(cs)}`;
  }

  function fmtCountdown(ms) {
    const total = Math.max(0, Math.ceil(ms / 1000));
    const s = total % 60;
    const m = Math.floor(total / 60) % 60;
    const h = Math.floor(total / 3600);
    if (h > 0) return `${pad(h)}:${pad(m)}:${pad(s)}`;
    return `${pad(m)}:${pad(s)}`;
  }

  const sw = { running: false, base: 0, start: 0, laps: [] };
  function swElapsed() { return sw.running ? sw.base + (performance.now() - sw.start) : sw.base; }
  function swRender() { $("swDisplay").textContent = fmtStopwatch(swElapsed()); }
  function swToggle() {
    if (sw.running) { sw.base = swElapsed(); sw.running = false; $("swStart").textContent = t("btnStart"); $("swStart").classList.add("accent"); }
    else { sw.start = performance.now(); sw.running = true; $("swStart").textContent = t("btnPause"); $("swStart").classList.remove("accent"); }
  }
  function swReset() {
    sw.running = false; sw.base = 0; sw.laps = [];
    $("swStart").textContent = t("btnStart"); $("swStart").classList.add("accent");
    $("lapList").innerHTML = ""; swRender();
  }
  function swLap() {
    const e = swElapsed();
    const prev = sw.laps.length ? sw.laps[sw.laps.length - 1].total : 0;
    sw.laps.push({ total: e, delta: e - prev });
    renderLaps();
  }
  function renderLaps() {
    const ol = $("lapList");
    ol.innerHTML = "";
    sw.laps.forEach((l, i) => {
      const li = document.createElement("li");
      li.innerHTML = `<span class="lap-n">${t("lap")} ${esc(i + 1)}</span>` +
        `<span class="lap-delta">+${fmtStopwatch(l.delta)}</span>` +
        `<span class="lap-total">${fmtStopwatch(l.total)}</span>`;
      ol.appendChild(li);
    });
    ol.scrollTop = ol.scrollHeight;
  }

  /* ---------- Timers ---------- */
  const timers = [
    { id: 0, min: 5, sec: 0, remaining: 300000, running: false, endTs: 0, done: false },
    { id: 1, min: 10, sec: 0, remaining: 600000, running: false, endTs: 0, done: false },
    { id: 2, min: 1, sec: 0, remaining: 60000, running: false, endTs: 0, done: false },
  ];
  // Countdowns keep an end time on performance.now(), never Date.now(): a clock
  // that jumps (NTP sync, daylight saving, manual change) must not shorten or
  // stretch a running timer. The hourglass only listens to the monotonic sand.
  function timerRemaining(tm) { return tm.running ? Math.max(0, tm.endTs - performance.now()) : tm.remaining; }
  function clampInt(v, lo, hi) { let n = parseInt(v, 10); if (isNaN(n)) n = lo; return Math.max(lo, Math.min(hi, n)); }
  function renderTimers() {
    const grid = $("timersGrid");
    grid.innerHTML = "";
    timers.forEach((tm) => {
      const card = document.createElement("div");
      card.className = "panel timer-card" + (tm.done ? " done" : "");
      card.innerHTML =
        `<div class="timer-head">${t("timerTitle")} ${esc(tm.id + 1)}</div>` +
        `<div class="timer-display" id="td-${esc(tm.id)}">${fmtCountdown(timerRemaining(tm))}</div>` +
        `<div class="timer-inputs">` +
          `<label><input type="number" min="0" max="99" value="${esc(tm.min)}" id="tm-min-${esc(tm.id)}" /> <span>${t("minutes")}</span></label>` +
          `<label><input type="number" min="0" max="59" value="${esc(tm.sec)}" id="tm-sec-${esc(tm.id)}" /> <span>${t("seconds")}</span></label>` +
        `</div>` +
        `<div class="toolbar">` +
          `<button type="button" class="btn accent" id="tm-start-${esc(tm.id)}">${tm.running ? t("btnPause") : t("btnStart")}</button>` +
          `<button type="button" class="btn" id="tm-reset-${esc(tm.id)}">${t("btnReset")}</button>` +
        `</div>`;
      grid.appendChild(card);
      $(`tm-start-${tm.id}`).addEventListener("click", () => toggleTimer(tm.id));
      $(`tm-reset-${tm.id}`).addEventListener("click", () => resetTimer(tm.id));
      $(`tm-min-${tm.id}`).addEventListener("change", (e) => { tm.min = clampInt(e.target.value, 0, 99); if (!tm.running) resetTimer(tm.id, true); });
      $(`tm-sec-${tm.id}`).addEventListener("change", (e) => { tm.sec = clampInt(e.target.value, 0, 59); if (!tm.running) resetTimer(tm.id, true); });
    });
  }
  function toggleTimer(id) {
    const tm = timers[id];
    if (tm.running) { tm.remaining = timerRemaining(tm); tm.running = false; }
    else {
      if (tm.done || tm.remaining <= 0) tm.remaining = (tm.min * 60 + tm.sec) * 1000;
      if (tm.remaining <= 0) return;
      tm.done = false; tm.endTs = performance.now() + tm.remaining; tm.running = true;
    }
    renderTimers();
  }
  function resetTimer(id, silent) {
    const tm = timers[id];
    tm.running = false; tm.done = false; tm.remaining = (tm.min * 60 + tm.sec) * 1000;
    if (!silent) renderTimers(); else { const d = $(`td-${id}`); if (d) d.textContent = fmtCountdown(tm.remaining); }
  }

  /* ---------- Pomodoro ---------- */
  const pomo = { workMin: 25, breakMin: 5, phase: "work", remaining: 25 * 60000, running: false, endTs: 0, round: 1 };
  function pomoRemaining() { return pomo.running ? Math.max(0, pomo.endTs - performance.now()) : pomo.remaining; }
  function pomoRender() {
    $("pomoDisplay").textContent = fmtCountdown(pomoRemaining());
    $("pomoPhase").textContent = pomo.phase === "work" ? t("pomoWork") : t("pomoBreak");
    $("pomoPhase").className = "pomo-phase " + pomo.phase;
    $("pomoMeta").textContent = `${t("pomoRound")} ${pomo.round}`;
    $("pomoStart").textContent = pomo.running ? t("btnPause") : t("btnStart");
  }
  function pomoToggle() {
    if (pomo.running) { pomo.remaining = pomoRemaining(); pomo.running = false; }
    else {
      if (pomo.remaining <= 0) pomo.remaining = (pomo.phase === "work" ? pomo.workMin : pomo.breakMin) * 60000;
      pomo.endTs = performance.now() + pomo.remaining; pomo.running = true;
    }
    pomoRender();
  }
  function pomoReset() {
    pomo.running = false; pomo.phase = "work"; pomo.round = 1;
    pomo.workMin = clampInt($("pomoWorkMin").value, 1, 120);
    pomo.breakMin = clampInt($("pomoBreakMin").value, 1, 60);
    pomo.remaining = pomo.workMin * 60000;
    pomoRender();
  }
  function pomoSwitch() {
    if (pomo.phase === "work") { pomo.phase = "break"; pomo.remaining = pomo.breakMin * 60000; }
    else { pomo.phase = "work"; pomo.round += 1; pomo.remaining = pomo.workMin * 60000; }
    if (pomo.running) pomo.endTs = performance.now() + pomo.remaining;
    pomoRender();
  }

  /* ---------- Tabs ---------- */
  const TAB_NAMES = ["horodatage", "stopwatch", "timers", "pomodoro"];

  function switchTab(name) {
    document.querySelectorAll(".mode-tab").forEach((b) => b.classList.toggle("active", b.dataset.tab === name));
    TAB_NAMES.forEach((n) => { $(`panel-${n}`).hidden = n !== name; });
  }
  document.querySelectorAll(".mode-tab").forEach((b) => b.addEventListener("click", () => switchTab(b.dataset.tab)));

  /* ---------- Global ticker ---------- */
  function tick() {
    if (!$("panel-stopwatch").hidden) swRender();
    if (!$("panel-timers").hidden) {
      timers.forEach((tm) => {
        const d = $(`td-${tm.id}`);
        if (d) d.textContent = fmtCountdown(timerRemaining(tm));
      });
    }
    if (!$("panel-pomodoro").hidden) $("pomoDisplay").textContent = fmtCountdown(pomoRemaining());

    timers.forEach((tm) => {
      if (tm.running && timerRemaining(tm) <= 0) {
        tm.running = false; tm.done = true; tm.remaining = 0;
        playBeep("alarm"); setStatus(`${t("timerTitle")} ${tm.id + 1} — ${t("timerDone")}`);
        renderTimers();
      }
    });
    if (pomo.running && pomoRemaining() <= 0) {
      playBeep("alarm"); setStatus(t("pomoDone"));
      pomoSwitch();
    }
  }
  setInterval(tick, 50);

  /* ---------- Suite / chrome ---------- */
  let pendingRemoteVersion = null;

  function applyAccent(hex) {
    const accent = String(hex || "#5c7cfa").trim();
    if (!(accent.startsWith("#") && (accent.length === 4 || accent.length === 7))) return;
    let h = accent.slice(1);
    if (h.length === 3) h = h.split("").map((c) => c + c).join("");
    const r = parseInt(h.slice(0, 2), 16);
    const g = parseInt(h.slice(2, 4), 16);
    const b = parseInt(h.slice(4, 6), 16);
    const root = document.documentElement;
    root.style.setProperty("--accent", accent);
    root.style.setProperty("--accent-dim", `rgba(${r}, ${g}, ${b}, 0.2)`);
    root.style.setProperty("--accent-glow", `rgba(${r}, ${g}, ${b}, 0.4)`);
  }

  async function bootSuite(api) {
    const suite = window.MrAurevoXSuite;
    if (suite) {
      const settings = await suite.loadSuiteSettings(api);
      suiteLang = settings.language === "en" ? "en" : "fr";
      suite.applyAccent(settings.accent);
      suite.applyI18n(suiteLang, SUITE_I18N);
      return;
    }
    if (api && api.get_suite_settings) {
      try {
        const s = await api.get_suite_settings();
        if (s && s.accent) applyAccent(s.accent);
        if (s && s.language === "en") suiteLang = "en";
      } catch (_) {}
    }
  }

  function refreshLabels() {
    document.querySelectorAll(".mode-tab").forEach((b) => {
      const key = TAB_KEYS[b.dataset.tab];
      if (key) b.textContent = t(key);
    });
    $("btnAbout").textContent = t("btnAbout");
    epochEl.btnNow.textContent = t("btnNow");
    $("swStart").textContent = sw.running ? t("btnPause") : t("btnStart");
    $("swLap").textContent = t("btnLap");
    $("swReset").textContent = t("btnReset");
    $("pomoStart").textContent = pomo.running ? t("btnPause") : t("btnStart");
    $("pomoReset").textContent = t("btnReset");
    $("pomoSkip").textContent = t("btnSkip");
    if ($("updateTitle")) $("updateTitle").textContent = t("updateTitle");
    if ($("btnUpdateLater")) $("btnUpdateLater").textContent = t("btnLater");
  }

  function showUpdateBanner(info) {
    if (!$("updateBanner") || !info) return;
    pendingRemoteVersion = info.remote || null;
    $("updateDetail").textContent = t("updateDetail")
      .replace("{local}", info.local || "?")
      .replace("{remote}", info.remote || "?");
    $("updateBanner").hidden = false;
  }

  function hideUpdateBanner() { if ($("updateBanner")) $("updateBanner").hidden = true; }

  function aboutLangIsEn() {
    return suiteLang === "en";
  }

  async function refreshAboutLocalPaths(api) {
    const list = document.getElementById("aboutPathsList");
    const pathHint = document.getElementById("aboutPathCopyHint");
    const title = document.querySelector("#aboutPaths .about-repo-label");
    const intro = document.querySelector("#aboutPaths > .about-note:not(#aboutPathCopyHint)");
    if (!list) return;
    if (title && typeof t === "function") title.textContent = t("aboutPathsTitle");
    if (intro && typeof t === "function") intro.textContent = t("aboutPathsIntro");
    list.replaceChildren();
    let paths = [];
    try {
      if (api && api.get_about_local_paths) {
        const r = await api.get_about_local_paths();
        if (r && Array.isArray(r.paths)) paths = r.paths;
      }
    } catch (_) {}
    const en = aboutLangIsEn();
    for (const entry of paths) {
      if (!entry || !entry.path) continue;
      const item = document.createElement("div");
      item.className = "about-path-item";
      const label = document.createElement("div");
      label.className = "about-path-label";
      label.textContent = (en && entry.labelEn) ? entry.labelEn : (entry.label || entry.id || "");
      const hint = document.createElement("div");
      hint.className = "about-path-hint";
      hint.textContent = (en && entry.hintEn) ? entry.hintEn : (entry.hint || "");
      const row = document.createElement("div");
      row.className = "about-repo-row";
      const input = document.createElement("input");
      input.type = "text";
      input.className = "about-repo-input";
      input.readOnly = true;
      input.spellcheck = false;
      input.value = entry.path;
      input.addEventListener("focus", () => { try { input.select(); } catch (_) {} });
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn accent";
      btn.textContent = t("btnCopyPath");
      btn.addEventListener("click", async (ev) => {
        ev.preventDefault();
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(entry.path);
          } else {
            input.focus();
            input.select();
            document.execCommand("copy");
          }
          if (pathHint) {
            pathHint.hidden = false;
            pathHint.textContent = t("aboutPathCopied");
            setTimeout(() => { pathHint.hidden = true; }, 1600);
          }
        } catch (_) {}
      });
      row.appendChild(input);
      row.appendChild(btn);
      item.appendChild(label);
      if (hint.textContent) item.appendChild(hint);
      item.appendChild(row);
      list.appendChild(item);
    }
  }

  
  function syncLangSwitch(lang) {
    const root = document.getElementById("langSwitch");
    if (!root) return;
    root.querySelectorAll(".hub-lang-seg").forEach((btn) => {
      const on = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  async function setAppLanguage(lang) {
    const next = lang === "en" ? "en" : "fr";
    try {
      const api = typeof apiReady === "function" ? await apiReady() : (window.pywebview && window.pywebview.api);
      if (api && api.set_suite_language) await api.set_suite_language(next);
    } catch (_) {}
    if (typeof suiteLang !== "undefined") switchDateLanguage(next);
    try { if (typeof state !== "undefined" && state) state.lang = next; } catch (_) {}
    document.documentElement.lang = next;
    syncLangSwitch(next);
    // A legal text opened before the switch is in the old language: close it.
    const legalBody = document.getElementById("aboutLegalBody");
    if (legalBody) { legalBody.hidden = true; legalBody.textContent = ""; }
    const suiteApi = window.MrAurevoXSuite || window.suite;
    if (suiteApi && typeof suiteApi.applyI18n === "function" && typeof SUITE_I18N !== "undefined") {
      suiteApi.applyI18n(next, SUITE_I18N);
    }
    if (typeof refreshLabels === "function") refreshLabels();
    if (typeof applyLabels === "function") applyLabels();
    if (typeof refreshChromeLabels === "function") refreshChromeLabels();
    try {
      if (typeof renderTimers === "function") renderTimers();
      if (typeof pomoRender === "function") pomoRender();
      if (typeof tickLive === "function") tickLive();
      if (typeof renderEpoch === "function") renderEpoch();
      if (epochEl && epochEl.pick) {
        epochEl.pick.placeholder = t("pickPlaceholder");
        const fromPick = parsePickValue(epochEl.pick.value);
        const fromTs = parseInput();
        const d = fromPick || (fromTs && fromTs.date);
        if (d && !isNaN(d.getTime())) syncPickFromDate(d, true);
      }
      const cur = $("status") ? String($("status").textContent || "").trim() : "";
      const idle =
        !cur ||
        cur === SUITE_I18N.fr.ready ||
        cur === SUITE_I18N.en.ready ||
        cur === "Prêt" ||
        cur === "Ready";
      if (idle) setStatus(t("ready"));
    } catch (_) {}
    try {
      const api = typeof apiReady === "function" ? await apiReady() : (window.pywebview && window.pywebview.api);
      await refreshUpdateCheckButton(api);
      await fillAboutRepo(api);
      await refreshAboutLocalPaths(api);
      await refreshAboutVersion(api);
    } catch (_) {}
  }

  async function refreshAboutVersion(api) {
    const el = document.getElementById("aboutVersion");
    if (!el) return;
    let ver = "?";
    let origin = "";
    try {
      if (api && api.get_version) {
        const r = await api.get_version();
        if (r && r.version) ver = r.version;
        if (r && r.origin) origin = r.origin;
      }
    } catch (_) {}
    const tpl = typeof t === "function" ? t("aboutVersion") : "Version {ver}";
    el.textContent = tpl.replace("{ver}", ver);
    el.title = origin ? `Build: ${origin}` : "";
  }

  async function refreshGithubUpdateToggle(api) {
    const chk = document.getElementById("chkGithubUpdates");
    const hint = document.getElementById("aboutUpdateHint");
    if (!chk) return;
    let enabled = true;
    try {
      if (api && api.get_update_prefs) {
        const prefs = await api.get_update_prefs();
        if (prefs && prefs.ok) enabled = prefs.checkGithubUpdates !== false && prefs.checkUpdates !== false;
      }
    } catch (_) {}
    chk.checked = enabled;
    if (hint && typeof t === "function") hint.textContent = enabled ? t("aboutHintOn") : t("aboutHintOff");
  }

  async function wireRuleshubAbout() {
    const api = typeof apiReady === "function" ? await apiReady() : (window.pywebview && window.pywebview.api);
    await refreshGithubUpdateToggle(api);
    await refreshAboutVersion(api);
    const chk = document.getElementById("chkGithubUpdates");
    if (chk && !chk.dataset.wired) {
      chk.dataset.wired = "1";
      chk.addEventListener("change", async () => {
        const enabled = !!chk.checked;
        try {
          if (api && api.set_update_check_pref) await api.set_update_check_pref(enabled);
          else if (api && api.set_check_updates) await api.set_check_updates(enabled);
        } catch (_) {}
        const hint = document.getElementById("aboutUpdateHint");
        if (hint && typeof t === "function") hint.textContent = enabled ? t("aboutHintOn") : t("aboutHintOff");
      });
    }
    document.querySelectorAll("[data-legal]").forEach((btn) => {
      if (btn.dataset.wired) return;
      btn.dataset.wired = "1";
      btn.addEventListener("click", async (ev) => {
        ev.preventDefault();
        const kind = btn.getAttribute("data-legal");
        const body = document.getElementById("aboutLegalBody");
        if (!kind || !body) return;
        const lang = (typeof suiteLang === "string" && suiteLang === "en") ? "en" : "fr";
        const file = `${kind}.${lang}.md`;
        try {
          const res = await fetch(`legal/${file}`, { cache: "no-store" });
          body.textContent = res.ok ? await res.text() : t("legalLoadFail").replace("{file}", file);
          body.hidden = false;
        } catch (err) {
          body.textContent = String(err);
          body.hidden = false;
        }
      });
    });
  }

  async function openReleaseInBrowser() {
    const api = typeof apiReady === "function" ? await apiReady() : (window.pywebview && window.pywebview.api);
    let url = "";
    try {
      if (window.__pendingReleaseUrl) url = window.__pendingReleaseUrl;
      else if (api && api.get_update_prefs) {
        const p = await api.get_update_prefs();
        if (p && p.repoUrl) url = p.repoUrl + "/releases/latest";
      }
    } catch (_) {}
    try {
      if (api && api.open_release_page) await api.open_release_page(url || "");
    } catch (_) {}
  }

  async function fillAboutRepo(api) {
    const input = document.getElementById("aboutRepoUrl");
    if (!input) return;
    try {
      let repo = null;
      if (api && api.get_update_prefs) {
        const prefs = await api.get_update_prefs();
        if (prefs && prefs.repoUrl) repo = prefs.repoUrl;
        else if (prefs && prefs.repo) repo = "https://github.com/" + prefs.repo;
      }
      if (!repo && api && api.get_version) {
        const ver = await api.get_version();
        if (ver && ver.repo) repo = "https://github.com/" + ver.repo;
      }
      if (repo) input.value = repo;
    } catch (_) {}
  }

  async function copyAboutRepo() {
    const input = document.getElementById("aboutRepoUrl");
    const hint = document.getElementById("aboutCopyHint");
    const url = (input && input.value || "").trim();
    if (!url) return;
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        input.focus();
        input.select();
        document.execCommand("copy");
      }
      if (hint) {
        hint.hidden = false;
        hint.textContent = t("aboutCopied");
        setTimeout(() => { hint.hidden = true; }, 1600);
      }
    } catch (_) {}
  }

  async function refreshUpdateCheckButton(api) {
    try { await refreshGithubUpdateToggle(api); } catch (_) {}
  }

  async function runUpdateCheck(api) {
    if (!api || !api.check_for_update) return;
    try {
      if (api.get_update_prefs) {
        const prefs = await api.get_update_prefs();
        if (prefs && prefs.ok && (prefs.checkGithubUpdates === false || prefs.checkUpdates === false)) return;
      }
    } catch (_) {}

    try {
      const info = await api.check_for_update();
      if (!info || !info.ok || !info.updateAvailable) return;
      window.__pendingReleaseUrl = info.htmlUrl || (info.repo ? `https://github.com/${info.repo}/releases/latest` : "");
      showUpdateBanner(info);
    } catch (_) {}
  }

  async function dismissUpdateLater() {
    const api = await apiReady();
    hideUpdateBanner();
    try {
      if (api && api.dismiss_update) await api.dismiss_update(pendingRemoteVersion || "");
    } catch (_) {}
  }

  epochEl.tsInput.addEventListener("input", renderEpoch);
  epochEl.unitSel.addEventListener("change", renderEpoch);
  epochEl.pick.addEventListener("change", onPick);
  epochEl.pick.addEventListener("keydown", (e) => {
    if (e.key === "Enter") { e.preventDefault(); onPick(); }
  });
  epochEl.btnNow.addEventListener("click", setNow);
  $("swStart").addEventListener("click", swToggle);
  $("swLap").addEventListener("click", swLap);
  $("swReset").addEventListener("click", swReset);
  $("pomoStart").addEventListener("click", pomoToggle);
  $("pomoReset").addEventListener("click", pomoReset);
  $("pomoSkip").addEventListener("click", () => { pomo.remaining = 0; if (pomo.running) pomo.endTs = performance.now(); pomoSwitch(); });
  $("pomoWorkMin").addEventListener("change", () => { if (!pomo.running && pomo.phase === "work") pomoReset(); });
  $("pomoBreakMin").addEventListener("change", () => { pomo.breakMin = clampInt($("pomoBreakMin").value, 1, 60); });
  
  document.getElementById("langSwitch")?.addEventListener("click", (ev) => {
    const seg = ev.target.closest(".hub-lang-seg");
    if (!seg) return;
    const lang = seg.getAttribute("data-lang");
    if (lang) setAppLanguage(lang);
  });
  try {
    const bootLang = (typeof suiteLang === "string") ? suiteLang : "fr";
    syncLangSwitch(bootLang);
  } catch (_) {}

  $("btnAbout").addEventListener("click", async () => {
    try {
      const api = window.pywebview && window.pywebview.api;
      await refreshUpdateCheckButton(api);
      await fillAboutRepo(api);
      await refreshAboutLocalPaths(api);
      await wireRuleshubAbout();
    } catch (_) {}
    const d = $("aboutDialog"); if (d && d.showModal) d.showModal();
  });
  $("btnCopyRepo")?.addEventListener("click", (ev) => { ev.preventDefault(); copyAboutRepo(); });
  const aboutTitle = document.querySelector("#aboutDialog h3");
  let aboutTitleClicks = 0;
  aboutTitle?.addEventListener("click", () => {
    aboutTitleClicks += 1;
    if (aboutTitleClicks < 5) return;
    aboutTitleClicks = 0;
    aboutTitle.textContent = `${t("aboutTitle")} · ${t("aboutWoundBy")}`;
  });
  $("aboutRepoUrl")?.addEventListener("focus", (ev) => { try { ev.target.select(); } catch (_) {} });
  if ($("btnOpenRelease")) $("btnOpenRelease").addEventListener("click", openReleaseInBrowser);
  if ($("btnUpdateLater")) $("btnUpdateLater").addEventListener("click", dismissUpdateLater);

  (async () => {
    const api = await apiReady();
    await bootSuite(api);
    try { syncLangSwitch(suiteLang); } catch (_) {}
    refreshLabels();
    tickLive();
    setInterval(tickLive, 1000);
    setNow();
    swReset();
    renderTimers();
    pomoRender();
    setStatus(t("ready"));
    setTimeout(() => runUpdateCheck(api), 900);
  })();
})();
