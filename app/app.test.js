const { test, before, after } = require("node:test");
const assert = require("node:assert");
const { createServer } = require("./app");

let server;
let baseUrl;

before(async () => {
    server = createServer();

    await new Promise((resolve) => {
        server.listen(0, "127.0.0.1", resolve);
    });

    baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
    await new Promise((resolve, reject) => {
        server.close((err) => {
            if (err) reject(err);
            else resolve();
        });
    });
});

test("Home page should load successfully", async () => {
    const response = await fetch(baseUrl);

    assert.strictEqual(response.status, 200);

    const body = await response.text();
    assert.match(body, /Cats vs Dogs/);
});

test("Health endpoint should return healthy status", async () => {
    const response = await fetch(`${baseUrl}/health`);

    assert.strictEqual(response.status, 200);

    const data = await response.json();
    assert.strictEqual(data.status, "healthy");
});