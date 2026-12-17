import "../guardTestDb.js";
import { test, after, before } from "node:test";
import assert from "node:assert/strict";
import { pool } from "../../server/db.js";
import app from "../../server/index.js";

let server;
let baseUrl;

async function cleanTestUsers() {
  await pool.query(`
        DELETE FROM users WHERE email LIKE '%@auth-test.local'
        `);
}

before(async () => {
  await cleanTestUsers();
  server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://localhost:${server.address().port}/api/auth`;
});

after(async () => {
  await cleanTestUsers();
  server.close();
  await pool.end();
});

function postJson(path, body) {
  return fetch(`${baseUrl}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

test("une inscription valide répond 201 sans exposer le mot de passe", async () => {
  const res = await postJson("/register", {
    username: "hote_test",
    email: "hote@auth-test.local",
    password: "Motdepasse1!",
  });
  const body = await res.json();
  assert.equal(res.status, 201);
  assert.deepEqual(Object.keys(body.user).sort(), ["email", "id", "username"]);
  assert.equal(body.user.email, "hote@auth-test.local");
});

test("un e-mail déjà utilisé répond 409, même en majuscules avec des espaces", async () => {
  await postJson("/register", {
    username: "premier",
    email: "doublon@auth-test.local",
    password: "Motdepasse1!",
  });
  const second = await postJson("/register", {
    username: "second",
    email: "   DOUBLON@Auth-Test.local  ",
    password: "Motdepasse1!",
  });
  const body = await second.json();
  assert.equal(second.status, 409);
  assert.equal(body.message, "Cet e-mail est déjà utilisé.");
});

test("un mot de passe faible répond 400 avec le détail", async () => {
  const res = await postJson("/register", {
    username: "faible_test",
    email: "faible@auth-test.local",
    password: "abc",
  });
  const body = await res.json();
  assert.equal(res.status, 400);
  assert.equal(body.message, "Données invalides.");
  assert.deepEqual(Object.keys(body.errors).sort(), ["password"]);
});
