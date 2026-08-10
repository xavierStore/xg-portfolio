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
  assert.match(html, /EasyStore POS/);
  assert.match(html, /EasyStore Shopping App/);
  assert.match(html, /Workz2gether/);
  assert.match(html, /Chillibuddy/);
  assert.match(html, /Problems I’ve enjoyed solving/);
  assert.match(html, /AI is useful when the workflow is good/);
  assert.match(html, /about 7 seconds to about 1 second/);
  assert.match(html, /AI in my workflow/);
  assert.match(html, /Product planning/);
  assert.match(html, /Rails &amp; Vue\.js/);
  assert.match(html, /Mobile Engineer I/);
  assert.match(html, /Jul 2025 – Now/);
  assert.match(html, /Here’s what I’ve been up to\./);
  assert.match(html, /mailto:goh1406@gmail\.com/);
  assert.match(html, /Xavier_Goh_Resume\.pdf/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/i);
  assert.doesNotMatch(html, /johor|malaysia|singapore|puchong/i);
});

test("keeps interactions accessible and the starter removed", async () => {
  const [page, layout, css, packageJson, projectPhone] = await Promise.all([
    readFile(new URL("../app/portfolio.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../app/project-phone.tsx", import.meta.url), "utf8"),
  ]);

  assert.match(page, /^"use client";/);
  assert.match(page, /IntersectionObserver/);
  assert.match(page, /classList\.toggle\("is-visible", entry\.isIntersecting\)/);
  assert.match(page, /\(current \+ 1\) % words\.length/);
  assert.match(page, /\(current \+ 1\) % portraitMessages\.length/);
  assert.match(page, /Still curious\? I like that 👀/);
  assert.match(page, /Good choice ✨/);
  assert.doesNotMatch(page, /LinkedIn <span|Résumé <span/);
  assert.match(page, /<dialog/);
  assert.match(page, /showModal/);
  assert.match(page, /Problems I’ve enjoyed solving/);
  assert.match(page, /Build reusable playbooks/);
  assert.match(page, /aria-pressed=/);
  assert.match(page, /prefers-reduced-motion/);
  assert.match(page, /src: "projects\/easystore-mobile\.png"/);
  assert.match(page, /src: "projects\/pos-showcase\.png"/);
  assert.match(page, /src: "projects\/shopping-catalogue\.png"/);
  assert.match(page, /src: "projects\/shopping-checkout-real\.png"/);
  assert.match(page, /src: "projects\/shopping-orders-real\.png"/);
  assert.match(page, /src: "projects\/workz2gether\.png"/);
  assert.match(page, /src: "projects\/chillibuddy\.png"/);
  assert.doesNotMatch(page, /project-ufresh|ufresh-illustration/);
  assert.match(page, /src="xavier-genmoji\.png"/);
  assert.match(page, /src="xavier-portrait\.png"/);
  assert.doesNotMatch(page, /activeProject|floating-phone|stacked-app-windows|maker-tools-cluster/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
  assert.match(css, /\.project-row/);
  assert.match(css, /\.project-row\s*\{[\s\S]*grid-template-columns:\s*repeat\(2, minmax\(0, 1fr\)\)/);
  assert.match(css, /\.image-dialog::backdrop/);
  assert.match(css, /\.image-dialog\[open\][\s\S]*display:\s*grid/);
  assert.match(css, /\.project-gallery\.gallery-3\.project-gallery-shopping-app figure:first-child/);
  assert.match(css, /\.ai-steps/);
  assert.match(page, /className="headline-lead">I like making/);
  assert.match(page, /className="changing-word" key=/);
  assert.match(page, /className="headline-stuff">stuff\./);
  assert.match(page, /<ProjectPhone \/>/);
  assert.match(css, /container-type:\s*inline-size/);
  assert.match(css, /\.project-phone-stage/);
  assert.match(css, /\.project-phone-fallback/);
  assert.match(css, /\.project-phone-fallback-device/);
  assert.match(projectPhone, /import\("three"\)/);
  assert.match(projectPhone, /prefers-reduced-motion: no-preference/);
  assert.match(projectPhone, /camera\.position\.set\(0, 0\.05, 9\.3\)/);
  assert.doesNotMatch(projectPhone, /TextureLoader|projects\//);
  assert.doesNotMatch(projectPhone, /data-reveal/);
  assert.match(projectPhone, /pointerdown/);
  assert.match(projectPhone, /ArrowLeft/);
  assert.match(projectPhone, /Play with it/);
  assert.match(projectPhone, /mobileEnabled/);
  assert.match(projectPhone, /remixScene/);
  assert.match(projectPhone, /CylinderGeometry/);
  assert.match(projectPhone, /floatingPieces/);
  assert.match(projectPhone, /playground\.rotation\.set\(targetX, targetY, 0\)/);
  assert.match(projectPhone, /tabIndex=\{isReady \? 0 : -1\}/);
  assert.match(projectPhone, /window\.cancelAnimationFrame/);
  assert.match(css, /\.headline-tail[\s\S]*display:\s*flex[\s\S]*align-items:\s*baseline[\s\S]*white-space:\s*nowrap/);
  assert.match(css, /\.changing-word::after/);
  assert.doesNotMatch(css, /\.changing-word[\s\S]{0,160}min-width/);
  assert.match(css, /\.speech-bubble[\s\S]*font-family:\s*var\(--font-sans\)[\s\S]*white-space:\s*nowrap/);
  assert.match(css, /\.social-links a[\s\S]*display:\s*inline-flex[\s\S]*align-items:\s*center/);
  assert.match(css, /\.floating-section-nav/);
  assert.match(css, /\.project-phone-load/);
  assert.match(css, /bottom:\s*max\(0\.65rem, env\(safe-area-inset-bottom\)\)/);
  assert.match(css, /animation-timeline:\s*view\(\)/);
  assert.doesNotMatch(css, /scroll-snap-type/);
  assert.match(page, /about 7 seconds to about 1 second/i);
  assert.doesNotMatch(page, /Firebase Cloud Functions|AWS Lightsail|cloud deployments/i);
  assert.match(layout, /Xavier Goh \| Mobile Software Engineer/);
  assert.match(layout, /new URL\("favicon\.svg", base\)/);
  assert.doesNotMatch(`${page}\n${layout}`, /—/);
  assert.doesNotMatch(page, /badge:\s*"Promotion"|Promoted to|Promoted from/i);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(packageJson, /"three":/);
  assert.doesNotMatch(`${page}\n${layout}`, /johor|malaysia|singapore|puchong/i);
  await Promise.all([
    access(new URL("../public/projects/easystore-mobile.png", import.meta.url)),
    access(new URL("../public/projects/pos-showcase.png", import.meta.url)),
    access(new URL("../public/projects/shopping-catalogue.png", import.meta.url)),
    access(new URL("../public/projects/shopping-checkout-real.png", import.meta.url)),
    access(new URL("../public/projects/shopping-orders-real.png", import.meta.url)),
    access(new URL("../public/projects/workz2gether.png", import.meta.url)),
    access(new URL("../public/projects/chillibuddy.png", import.meta.url)),
    access(new URL("../public/xavier-genmoji.png", import.meta.url)),
    access(new URL("../public/xavier-portrait.png", import.meta.url)),
    access(new URL("../public/favicon.svg", import.meta.url)),
    assert.rejects(access(new URL("../app/_sites-preview", import.meta.url))),
  ]);
});

test("keeps GitHub Pages deployment static and repository-path safe", async () => {
  const [readme, nextConfig, workflow, page, packageJson] = await Promise.all([
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    readFile(new URL("../next.config.ts", import.meta.url), "utf8"),
    readFile(new URL("../.github/workflows/pages.yml", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.doesNotMatch(readme, /chatgpt|openai|sites/i);
  assert.match(nextConfig, /assetPrefix: isGitHubPages \? "\/xg-portfolio"/);
  assert.match(nextConfig, /output: isGitHubPages \? "export"/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /path: dist\/client/);
  assert.match(packageJson, /mv dist\/client\/xg-portfolio\/_next dist\/client\/_next/);
  assert.match(page, /export const dynamic = "force-static"/);
});
