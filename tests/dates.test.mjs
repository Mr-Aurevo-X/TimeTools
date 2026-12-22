// SPDX-License-Identifier: GPL-3.0-or-later
// Copyright (C) 2026 Mr-Aurevo-X
// Date input parsing and Unix seconds, run against doubles of the page.
// Run: npm test

process.env.TZ = "America/Los_Angeles";

import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = readFileSync(join(root, "ui", "app.js"), "utf8").replace(/\r\n/g, "\n");

// Source of `function <name>(...) { ... }` (two-space indented, as in app.js).
function fn(name) {
  const m = new RegExp(`^  function ${name}\\(`, "m").exec(src);
  assert.ok(m, `function ${name} not found`);
  const end = src.indexOf("\n  }\n", m.index);
  return src.slice(m.index, end + 4);
}

// The date functions of the page, in one language, on doubles of its fields.
function page(suiteLang) {
  const epochEl = {
    tsInput: { value: "" }, unitSel: { value: "auto" }, pick: { value: "" },
    parseNote: { textContent: "" }, resultGrid: { innerHTML: "" },
  };
  const names = ["unixSeconds", "timeIn", "zoneMinutes", "parseDateString", "parseNamedMonth", "parsePickValue", "parseInput", "formatPick", "syncPickFromDate", "showInvalid", "onPick", "switchDateLanguage"];
  const made = new Function(
    "suiteLang", "epochEl", "t", "pad", "renderEpoch", "document",
    `${names.map(fn).join("\n")}\nreturn { ${names.join(", ")} };`,
  )(suiteLang, epochEl, (k) => k, (n) => String(n).padStart(2, "0"), () => { epochEl.resultGrid.innerHTML = "ROWS"; }, { activeElement: null });
  const typed = (text) => { epochEl.tsInput.value = text; const r = made.parseInput(); return r && r.date; };
  return { epochEl, typed, ...made };
}

const ymd = (d) => d && [d.getFullYear(), d.getMonth() + 1, d.getDate()].join("-");
const { parsePickValue, unixSeconds, typed } = page("fr");

test("Unix seconds are truncated, not rounded", () => {
  assert.equal(unixSeconds(new Date(1999)), 1);
  assert.equal(unixSeconds(new Date(1500)), 1);
  assert.equal(unixSeconds(new Date(-500)), -1);
  assert.equal(unixSeconds(new Date(-1500)), -2);
});

test("nonexistent days are refused", () => {
  assert.equal(parsePickValue("31/04/2024"), null);
  assert.equal(parsePickValue("30/02/2024"), null);
  assert.equal(parsePickValue("2024-02-31"), null);
  assert.equal(parsePickValue("2024-02-30 10:00"), null);
  assert.ok(parsePickValue("29/02/2024"));
  assert.equal(parsePickValue("29/02/2023"), null);
});

test("an ISO date without time is read in local time, like one with a time", () => {
  const d = parsePickValue("2024-03-05");
  assert.deepEqual([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()], [2024, 2, 5, 0]);
  const e = parsePickValue("2024-03-05T10:00");
  assert.deepEqual([e.getDate(), e.getHours()], [5, 10]);
});

test("the timestamp field refuses a nonexistent ISO day too", () => {
  assert.equal(typed("2024-02-31"), null);
  assert.equal(ymd(typed("2024-03-05")), "2024-3-5");
});

test("the timestamp field refuses nonexistent days in every form", () => {
  for (const s of ["04/31/2024", "Apr 31 2024", "April 31, 2024 10:01", "2024/04/31", "30 Feb 2024", "Wed, 31 Apr 2024 01:00:00 GMT"]) {
    assert.equal(page("en").typed(s), null, s);
  }
  assert.equal(ymd(page("en").typed("Apr 30 2024")), "2024-4-30");
  assert.equal(ymd(page("en").typed("29-Feb-2024")), "2024-2-29");
  assert.equal(ymd(page("en").typed("May 2024")), "2024-5-1");
  assert.equal(ymd(page("en").typed("2024/04/30")), "2024-4-30");
  assert.equal(page("en").typed("Tue, 30 Apr 2024 22:00:00 GMT").toISOString(), "2024-04-30T22:00:00.000Z");
  assert.equal(page("en").typed("1 May 2024 01:00 +0900").toISOString(), "2024-04-30T16:00:00.000Z");
});

test("the timestamp field reads a date in the order of the language, like the date field", () => {
  assert.equal(ymd(page("fr").typed("04/05/2024")), "2024-5-4");
  assert.equal(ymd(page("en").typed("04/05/2024")), "2024-4-5");
});

test("switching the language keeps the day typed in the timestamp field", () => {
  const p = page("fr");
  assert.equal(ymd(p.typed("04/05/2024")), "2024-5-4");
  p.switchDateLanguage("en");
  assert.equal(p.epochEl.tsInput.value, "05/04/2024");
  assert.equal(ymd(p.parseInput().date), "2024-5-4");
  p.epochEl.tsInput.value = "1700000000";
  p.switchDateLanguage("fr");
  assert.equal(p.epochEl.tsInput.value, "1700000000");
});

test("the usual ways to write a time are read, in both fields", () => {
  const evening = new Date(2024, 3, 30, 22, 15, 30).getTime();
  const at = (lang, s) => [page(lang).typed(s), page(lang).parsePickValue(s)].map((d) => d && d.getTime());
  for (const s of [
    "4/30/2024, 10:15:30 PM", "4/30/2024, 10:15:30\u202fPM", "4/30/24 10:15:30 pm", "04-30-2024 22:15:30", "4/30/2024 22:15:30",
    "2024-04-30, 22:15:30", "2024-04-30  22:15:30", "2024/04/30 10:15:30 PM", "2024-04-30 22:15:30-07", "4/30/2024 22:15:30 PDT",
    "2024-05-01 05:15:30 UTC", "2024-05-01 07:15:30 GMT+2", "2024-05-01T05:15:30Z",
  ]) assert.deepEqual(at("en", s), [evening, evening], s);
  for (const s of ["30/04/2024, 22:15:30", "30.04.24 22:15:30", "30/04/2024 22:15:30.000", "4/30/2024 22:15:30"]) {
    assert.deepEqual(at("fr", s), [evening, evening], s);
  }
  assert.equal(typed("30/04/2024 22:15:30.5").getMilliseconds(), 500);
  assert.equal(typed("30/04/2024 12:05 AM").getHours(), 0);
  assert.equal(typed("Tue, 30 Apr 2024 10:00:00 UT").toISOString(), "2024-04-30T10:00:00.000Z");
});

test("switching the language keeps the exact instant, in both fields", () => {
  const p = page("en");
  for (const s of ["04/05/2024 10:00:00.500", "11/03/2024 01:30:00 -0800", "11/03/2024 01:30 PST", "4-5-24 10:15 PM", "4. 5. 2024"]) {
    for (const [from, to] of [["en", "fr"], ["fr", "en"]]) {
      p.switchDateLanguage(from);
      p.epochEl.tsInput.value = s;
      p.epochEl.pick.value = s;
      const before = p.parseDateString(s);
      assert.ok(!isNaN(before), s);
      p.switchDateLanguage(to);
      assert.equal(p.parseDateString(p.epochEl.tsInput.value), before, `${s} ${from} to ${to}`);
      assert.equal(p.parseDateString(p.epochEl.pick.value), before, `${s} ${from} to ${to}, date field`);
    }
  }
});

test("a zone is read without a time, and refused when it cannot exist", () => {
  const p = page("en");
  for (const s of ["Sat, 30 Mar 2024 GMT", "30 Mar 2024 UTC", "2024-03-30 UTC", "3/30/2024, GMT", "2024-03-30+00:00", "2024/3/30 UTC 00:00:00"]) {
    assert.equal(new Date(p.parseDateString(s)).toISOString(), "2024-03-30T00:00:00.000Z", s);
  }
  assert.equal(new Date(p.parseDateString("Mar 31 2024 GMT+0200")).toISOString(), "2024-03-30T22:00:00.000Z");
  assert.equal(new Date(p.parseDateString("2024/11/20 GMT-8 15:59:59")).toISOString(), "2024-11-20T23:59:59.000Z");
  assert.equal(new Date(p.parseDateString("2024-03-05T10:00:00+0530")).toISOString(), "2024-03-05T04:30:00.000Z");
  assert.equal(new Date(p.parseDateString("+010000-01-01T00:00:00.000Z")).toISOString(), "+010000-01-01T00:00:00.000Z");
  for (const s of ["2024-03-05T10:00:00+99", "2024-03-05 10:00:00 +99", "2024-03-05T10:00+02:75", "5 Mar 2024 10:00 GMT+24"]) {
    assert.ok(isNaN(p.parseDateString(s)), s);
  }
});

test("a time skipped by the clock change is refused", () => {
  for (const s of ["2024-03-10 02:30", "3/10/2024 2:30 AM", "Mar 10 2024 02:30"]) assert.equal(page("en").typed(s), null, s);
  assert.equal(page("en").typed("2024-03-10 03:30").getHours(), 3);
  assert.equal(page("en").typed("2024-03-10 02:30 UTC").toISOString(), "2024-03-10T02:30:00.000Z");
});

test("words and numbers that are not a date are refused", () => {
  for (const s of ["hello 5", "version 1.2", "item 2024", "room 101", "Order 12345", "margin 5", "1/2/3", "April 5", "April 24", "24-03-05", "5 March 2024 foo"]) {
    assert.equal(page("en").typed(s), null, s);
  }
  assert.equal(ymd(page("fr").typed("mardi 5 mars 2024")), "2024-3-5");
  assert.equal(ymd(page("en").typed("5 Mar 24")), "2024-3-5");
  assert.equal(ymd(page("en").typed("2024-Apr-30")), "2024-4-30");
  assert.equal(ymd(page("en").typed("2024-03")), "2024-3-1"); // local, like a full ISO date
});

test("words or the time may come before a date in digits", () => {
  const p = page("en");
  const at = (s) => p.typed(s)?.getTime();
  const ten = new Date(2024, 2, 5, 10).getTime();
  for (const s of ["Tue, 2024-03-05 10:00", "Tuesday 3/5/2024 10:00", "Date: 2024-03-05 10:00", "10:00 2024-03-05", "10:00 AM, 3/5/2024", "10:00:00 5 Mar 2024"]) {
    assert.equal(at(s), ten, s);
  }
  assert.equal(ymd(page("fr").typed("mardi 5/3/2024")), "2024-3-5");
  for (const s of ["99-12-31", "99. 12. 31."]) assert.equal(ymd(p.typed(s)), "1999-12-31", s); // 99 can only be a year
  for (const s of ["Tue 10:00 2024-03-05", "Tue, 10:00 AM 3/5/2024"]) assert.equal(at(s), ten, s);
  for (const s of ["UTC 2024-03-05 10:00", "10:00 UTC 2024-03-05", "10:00 Z 3/5/2024", "12:00 GMT+2 2024-03-05", "2:00 PST 2024-03-05", "12:00 +0200 2024-03-05"]) {
    assert.equal(at(s), Date.UTC(2024, 2, 5, 10), s); // the zone counts
  }
  for (const s of ["Feb 2024-03-05", "March 5/3/2024", "-000000-01-01T00:00:00Z"]) assert.equal(p.typed(s), null, s);
});

test("an offset stuck to a day is refused, and long years are checked like the others", () => {
  for (const s of ["2024-03-05-10:00", "2024-03-05-10", "+012345-02-30T00:00:00Z", "+012345-03-05T10:60:00Z"]) assert.equal(typed(s), null, s);
  assert.equal(typed("+012345-02-28T00:00:00.000Z").toISOString(), "+012345-02-28T00:00:00.000Z");
  assert.equal(typed("-000001-12-31T10:00:00.000Z").toISOString(), "-000001-12-31T10:00:00.000Z");
});

test("a very long pasted text does not freeze the page", () => {
  const n = 100000;
  const started = Date.now();
  for (const s of [
    `2024-03-05${" ".repeat(n)}x`, `2024-03-05 10:00${"\t".repeat(n)}x`, `2024-03-05${", ".repeat(n)}x`, "(".repeat(n), `Mar 5 2024${" (".repeat(n)}`,
    `Mar${" 5".repeat(n)}`, "1:".repeat(n), "a ".repeat(n), "1-".repeat(n), `2024-03-05 (${")(".repeat(n)}`,
  ]) {
    assert.equal(typed(s), null);
    assert.equal(parsePickValue(s), null);
  }
  assert.equal(ymd(typed(`2024-03-05${" ".repeat(n)}10:00`)), "2024-3-5");
  assert.ok(Date.now() - started < 2000, `${Date.now() - started} ms`);
});

test("switching the language leaves alone what reads the same in both", () => {
  for (const s of ["1.5", "12.5", "99999999999999999999", "2024-04-05", "30/04/2024 10:00:00.250", "Apr 5 2024", "not a date"]) {
    const p = page("fr");
    p.epochEl.tsInput.value = s;
    p.switchDateLanguage("en");
    assert.equal(p.epochEl.tsInput.value, s);
  }
});

test("text that is not a date is refused", () => {
  for (const s of ["+5", ".5", "5.", "1,5", "2024-04-30junk", "2024-04-30 junk", "2024-04-30T10:60"]) {
    assert.equal(typed(s), null, s);
  }
  assert.equal(typed("1700000000").getTime(), 1700000000000);
  assert.equal(typed("1700000000000").getTime(), 1700000000000);
  assert.equal(typed("2024-03-05T10:00:00.250Z").toISOString(), "2024-03-05T10:00:00.250Z");
});

test("times that do not exist are refused", () => {
  for (const s of ["01/01/2024 10:60", "01/01/2024 10:30:60", "01/01/2024 24:01", "01/01/2024 25:00", "01/01/2024 13:00 PM"]) {
    assert.equal(parsePickValue(s), null, s);
  }
  assert.equal(ymd(parsePickValue("01/01/2024 24:00")), "2024-1-2"); // the midnight that ends the day
  assert.equal(parsePickValue("01/01/2024 23:59:59").getSeconds(), 59);
});

test("a refused date says so and clears the old result", () => {
  const p = page("fr");
  p.epochEl.pick.value = "30/04/2024";
  p.onPick();
  assert.equal(p.epochEl.resultGrid.innerHTML, "ROWS");
  assert.equal(p.epochEl.parseNote.textContent, "detectedPick");
  p.epochEl.pick.value = "31/04/2024";
  p.onPick();
  assert.equal(p.epochEl.resultGrid.innerHTML, "");
  assert.equal(p.epochEl.parseNote.textContent, "invalid");
  p.epochEl.pick.value = "";
  p.onPick(); // an emptied field is not a mistake: the timestamp field counts again
  assert.equal(p.epochEl.resultGrid.innerHTML, "ROWS");
});

test("an explicit offset is kept, with a space or a T", () => {
  for (const s of ["2024-03-05 10:00 +02:00", "2024-03-05T10:00+02:00"]) {
    assert.equal(parsePickValue(s).toISOString(), "2024-03-05T08:00:00.000Z");
  }
});

test("years below 100 are not moved to the 1900s", () => {
  assert.equal(parsePickValue("0004-02-29").getFullYear(), 4);
  assert.equal(parsePickValue("0005-02-29"), null);
  assert.equal(parsePickValue("01/01/0050").getFullYear(), 50);
  const p = page("fr");
  assert.equal(p.formatPick(parsePickValue("0004-02-29")), "29/02/0004 00:00:00");
});
