
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { PAGINA } from "../src/pagina.ts";

test("page carries en/pt/es dictionaries with the same keys", () => {
  const m = PAGINA.match(/const I18N=(\{.*?\});\nconst DEMO/s);
  assert.ok(m, "I18N block");
  const i18n = JSON.parse(m[1]);
  assert.deepEqual(Object.keys(i18n).sort(), ["en", "es", "pt"]);
  const keys = Object.keys(i18n.en).sort();
  assert.deepEqual(Object.keys(i18n.pt).sort(), keys);
  assert.deepEqual(Object.keys(i18n.es).sort(), keys);
  assert.match(PAGINA, /localStorage/);
  assert.match(PAGINA, /ara1773-lang/);
  for (const l of ["en", "pt", "es"]) assert.match(PAGINA, new RegExp(`data-lang="${l}"`));
});
test("three readmes exist and link each other", () => {
  for (const f of ["README.md", "README.pt-BR.md", "README.es.md"]) assert.ok(existsSync(f), f);
  const en = readFileSync("README.md", "utf8");
  assert.match(en, /README\.pt-BR\.md/);
  assert.match(en, /README\.es\.md/);
});
