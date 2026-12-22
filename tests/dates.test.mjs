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

const suiteLang = "fr";
const { parsePickValue, parseInput, unixSeconds } = new Function(
  "suiteLang", "epochEl", "t",
  `${fn("unixSeconds")}\n${fn("parseDateString")}\n${fn("parsePickValue")}\n${fn("parseInput")}\n` +
    "return { parsePickValue, parseInput, unixSeconds };",
)(suiteLang, { tsInput: { value: "" }, unitSel: { value: "s" } }, (k) => k);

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
  const input = { tsInput: { value: "2024-02-31" }, unitSel: { value: "s" } };
  const p = new Function("suiteLang", "epochEl", "t",
    `${fn("parseDateString")}\n${fn("parseInput")}\nreturn parseInput;`)(suiteLang, input, (k) => k);
  assert.equal(p(), null);
  input.tsInput.value = "2024-03-05";
  assert.equal(p().date.getDate(), 5);
});

test("an explicit offset is kept, with a space or a T", () => {
  for (const s of ["2024-03-05 10:00 +02:00", "2024-03-05T10:00+02:00"]) {
    assert.equal(parsePickValue(s).toISOString(), "2024-03-05T08:00:00.000Z");
  }
});

test("years below 100 are not moved to the 1900s", () => {
  assert.equal(parsePickValue("0004-02-29").getFullYear(), 4);
  assert.equal(parsePickValue("0005-02-29"), null);
});
