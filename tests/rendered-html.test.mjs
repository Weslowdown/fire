import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request("http://localhost/", { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

test("renders the Huozhong product prototype", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>火种｜让值得发生的想法，被看见<\/title>/);
  assert.match(html, /不是施舍/);
  assert.match(html, /演示版不处理资金/);
  assert.match(html, /发起一个想法/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton/);
});

test("keeps payment and submission interactions explicitly non-transactional", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  assert.match(page, /这是演示，不会扣款/);
  assert.match(page, /演示版不会上传或公开你的内容/);
  assert.match(page, /不托管资金/);
});
