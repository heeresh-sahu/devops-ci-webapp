const { test } = require("node:test");
const assert = require("node:assert");
const request = require("supertest");

const app = require("../app");

test("Homepage should return HTTP 200", async () => {
    const response = await request(app).get("/");

    assert.strictEqual(response.status, 200);
});

test("Homepage should return welcome message", async () => {
    const response = await request(app).get("/");

    assert.strictEqual(
        response.body.message,
        "Welcome to my DevOps CI Pipeline Project!!!"
    );
});

test("Health endpoint should return HTTP 200", async () => {
    const response = await request(app).get("/health");

    assert.strictEqual(response.status, 200);
});

test("Health endpoint should return OK status", async () => {
    const response = await request(app).get("/health");

    assert.strictEqual(response.body.status, "OK");
});