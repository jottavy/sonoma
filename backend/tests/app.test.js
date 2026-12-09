import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import app from "../server/index.js";

let server;
let baseUrl;

before(async () => {
  server = app.listen(0); // 0 = l'OS choisit un port libre, pas de conflit
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://localhost:${server.address().port}/api`;
});

after(() => server.close());

test("GET /health répond 200", async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.equal(res.status, 200);
  assert.deepEqual(await res.json(), { status: "ok" });
});

test("une route inconnue répond 404 en JSON", async () => {
  const res = await fetch(`${baseUrl}/nimporte`);
  assert.equal(res.status, 404);
  assert.deepEqual(await res.json(), { message: "Route introuvable" });
});

test("l'en-tête X-Powered-By est absent", async () => {
  const res = await fetch(`${baseUrl}/health`);
  assert.equal(res.headers.get("x-powered-by"), null);
});

test("un corps JSON trop gros répond 413", async () => {
  const res = await fetch(`${baseUrl}/health`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ a: "x".repeat(200_000) }),
  });
  assert.equal(res.status, 413);
});

test("un JSON invalide répond 400", async () => {
  const res = await fetch(`${baseUrl}/health`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{oups",
  });
  assert.equal(res.status, 400);
  assert.deepEqual(await res.json(), { message: "JSON invalide" });
});

test("charset inconnu répond 415", async () => {
  const res = await fetch(`${baseUrl}/health`, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=latin19" },
    body: JSON.stringify({ a: 1 }),
  });
  assert.equal(res.status, 415);
  assert.deepEqual(await res.json(), { message: "Requête invalide" });
});
