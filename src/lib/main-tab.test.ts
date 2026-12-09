import assert from "node:assert/strict";
import { test } from "node:test";
import { tabFromParam } from "./main-tab.ts";

test("defaults unknown tabs to mixer", () => {
  assert.equal(tabFromParam(null), "mixer");
  assert.equal(tabFromParam(""), "mixer");
  assert.equal(tabFromParam("other"), "mixer");
});

test("accepts mixer, browser, create, and howto", () => {
  assert.equal(tabFromParam("mixer"), "mixer");
  assert.equal(tabFromParam("browser"), "browser");
  assert.equal(tabFromParam("create"), "create");
  assert.equal(tabFromParam("howto"), "howto");
});
