import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { createApp } from "../server/index.js";
import { isElectricityIntent, isNo, isYes, normalizeDigits } from "../src/assistant.js";
import healthHandler from "../api/health.js";
import billHandler from "../api/bills/[consumerNumber].js";
import paymentsHandler from "../api/payments.js";
import paymentHandler from "../api/payments/[transactionId].js";

async function withVercelApi(handler, method, url, body) {
  const response = {
    statusCode: 200,
    headers: {},
    status(code) {
      this.statusCode = code;
      return this;
    },
    setHeader(name, value) {
      this.headers[name] = value;
    },
    json(payload) {
      this.payload = payload;
      return this;
    }
  };
  handler({ method, url, body }, response);
  return response;
}

async function withApi(run) {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), "bharatsathi-"));
  const server = createApp({ paymentsFile: path.join(directory, "payments.json") }).listen(0);
  const address = server.address();
  try {
    await run(`http://127.0.0.1:${address.port}`);
  } finally {
    await new Promise((resolve, reject) => server.close((error) => error ? reject(error) : resolve()));
    fs.rmSync(directory, { recursive: true, force: true });
  }
}

test("intent and spoken number parsing accept mixed-language phrases and Indic digits", () => {
  assert.equal(isElectricityIntent("Na electricity bill check cheyyi"), true);
  assert.equal(isElectricityIntent("Current bill kitna hai?"), true);
  assert.equal(normalizeDigits("१२३४५६७८९०"), "1234567890");
  assert.equal(normalizeDigits("one two three four five six seven eight nine zero"), "1234567890");
  assert.equal(isYes("हाँ, proceed"), true);
  assert.equal(isYes("అవును"), true);
  assert.equal(isNo("వద్దు"), true);
  assert.equal(isNo("cancel"), true);
});

test("health and mock bill lookup return the expected demo records", async () => {
  await withApi(async (baseUrl) => {
    const health = await fetch(`${baseUrl}/api/health`).then((response) => response.json());
    assert.equal(health.status, "ok");
    assert.equal(health.mode, "simulation");

    const bill = await fetch(`${baseUrl}/api/bills/1234567890`).then((response) => response.json());
    assert.equal(bill.customerName, "Ravi Kumar");
    assert.equal(bill.amount, 850);
    assert.equal(bill.status, "Unpaid");

    const missing = await fetch(`${baseUrl}/api/bills/0000000000`);
    assert.equal(missing.status, 404);
  });
});

test("payment simulation persists a receipt and prevents duplicate payments", async () => {
  await withApi(async (baseUrl) => {
    const first = await fetch(`${baseUrl}/api/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ consumerNumber: "1234567890" })
    });
    assert.equal(first.status, 201);
    const receipt = await first.json();
    assert.match(receipt.transactionId, /^BS/);
    assert.equal(receipt.amount, 850);
    assert.equal(receipt.status, "Simulated");

    const duplicate = await fetch(`${baseUrl}/api/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ consumerNumber: "1234567890" })
    });
    assert.equal(duplicate.status, 409);

    const lookup = await fetch(`${baseUrl}/api/payments/${receipt.transactionId}`).then((response) => response.json());
    assert.equal(lookup.consumerNumber, "1234567890");
    const paidBill = await fetch(`${baseUrl}/api/bills/1234567890`).then((response) => response.json());
    assert.equal(paidBill.status, "Paid");

    const alreadyPaid = await fetch(`${baseUrl}/api/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ consumerNumber: "4567890123" })
    });
    assert.equal(alreadyPaid.status, 409);
  });
});

test("payment endpoint validates consumer numbers and rejects unknown records", async () => {
  await withApi(async (baseUrl) => {
    const invalid = await fetch(`${baseUrl}/api/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ consumerNumber: "12" })
    });
    assert.equal(invalid.status, 400);

    const unknown = await fetch(`${baseUrl}/api/payments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ consumerNumber: "0000000000" })
    });
    assert.equal(unknown.status, 404);
  });
});

test("Vercel API handler supports bill lookup and simulated payment", async () => {
  const health = await withVercelApi(healthHandler, "GET", "/api/health");
  assert.equal(health.statusCode, 200);
  assert.equal(health.payload.status, "ok");

  const bill = await withVercelApi(billHandler, "GET", "/api/bills/1234567890");
  assert.equal(bill.statusCode, 200);
  assert.equal(bill.payload.customerName, "Ravi Kumar");
  assert.equal(bill.payload.amount, 850);

  const payment = await withVercelApi(
    paymentsHandler,
    "POST",
    "/api/payments",
    { consumerNumber: "1234567890" }
  );
  assert.equal(payment.statusCode, 201);
  assert.equal(payment.payload.status, "Simulated");

  const duplicate = await withVercelApi(
    paymentsHandler,
    "POST",
    "/api/payments",
    { consumerNumber: "1234567890" }
  );
  assert.equal(duplicate.statusCode, 409);

  const receipt = await withVercelApi(
    paymentHandler,
    "GET",
    `/api/payments/${payment.payload.transactionId}`
  );
  assert.equal(receipt.statusCode, 200);
  assert.equal(receipt.payload.consumerNumber, "1234567890");
});
