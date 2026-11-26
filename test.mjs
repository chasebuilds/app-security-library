// Checks all 20 entries ship with a source link, applies-if, fix, before/after code, and no em dashes.
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const html = readFileSync(new URL("./index.html", import.meta.url), "utf8");
const names = [...html.matchAll(/\{ name: "([^"]+)", g: "(Login|Traffic|Data|Code)", sev: "(crit|high|med)"/g)].map((m) => m[1]);
assert.equal(names.length, 20, `expected 20 entries, got ${names.length}`);
assert.equal(new Set(names).size, 20, "entry names must be unique");
for (const key of ["inc", "applies", "fix", "bad", "good"]) assert.equal((html.match(new RegExp(`\n    ${key}: |, ${key}: "|^    ${key}: `, "gm")) || []).length, 20, `every entry needs ${key}`);
assert.equal([...html.matchAll(/inc: \["[^"]+", "https:\/\/[^"]+"\]/g)].length, 20, "every incident needs an https source");
assert.ok(!html.includes("—"), "no em dashes");
assert.ok(!/\beval\(|new Function\(/.test(html), "demos must not eval");
console.log(`ok: ${names.length} entries`);
