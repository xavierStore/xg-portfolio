import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders Xavier's portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /I like making/);
  assert.match(html, /EasyStore Mobile/);
  assert.match(html, /Workz2gether/);
  assert.match(html, /Chillibuddy/);
  assert.match(html, /mailto:goh1406@gmail\.com/);
  assert.match(html, /Xavier_Goh_Resume\.pdf/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  assert.doesNotMatch(html, /johor|malaysia|singapore|puchong|payment/i);
});

test("keeps interactions accessible and the starter removed", async () => {
  const [page, layout, css, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /^"use client";/);
  assert.match(page, /IntersectionObserver/);
  assert.match(page, /aria-expanded=/);
  assert.match(page, /role="tablist"/);
  assert.match(page, /prefers-reduced-motion/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(layout, /Xavier Goh — Mobile Software Engineer/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.doesNotMatch(`${page}\n${layout}`, /johor|malaysia|singapore|puchong|payment/i);
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});
