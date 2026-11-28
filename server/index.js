import express from "express";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomBytes } from "node:crypto";

const here = path.dirname(fileURLToPath(import.meta.url));
const bills = JSON.parse(fs.readFileSync(path.join(here, "data", "bills.json"), "utf8"));
const defaultPaymentsFile = path.join(here, "data", "payments.json");

function readPayments(file) {
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

function writePayments(file, payments) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, JSON.stringify(payments, null, 2));
}

export function createApp({ paymentsFile = defaultPaymentsFile } = {}) {
  const app = express();
  app.use(express.json());

  app.get("/api/health", (_request, response) => {
    response.json({ status: "ok", service: "BharatSathi demo API", mode: "simulation" });
  });

  app.get("/api/bills/:consumerNumber", (request, response) => {
    const bill = bills.find((record) => record.consumerNumber === request.params.consumerNumber);
    if (!bill) {
      return response.status(404).json({ error: "No demo bill found for that consumer number." });
    }
    const payments = readPayments(paymentsFile);
    const payment = payments.find((record) => record.consumerNumber === bill.consumerNumber);
    response.json({ ...bill, status: payment ? "Paid" : bill.status, payment: payment || null });
  });

  app.post("/api/payments", (request, response) => {
    const consumerNumber = String(request.body?.consumerNumber || "").replace(/\D/g, "");
    if (!/^\d{10}$/.test(consumerNumber)) {
      return response.status(400).json({ error: "A valid 10-digit consumer number is required." });
    }
    const bill = bills.find((record) => record.consumerNumber === consumerNumber);
    if (!bill) {
      return response.status(404).json({ error: "No demo bill found for that consumer number." });
    }

    const payments = readPayments(paymentsFile);
    const existing = payments.find((record) => record.consumerNumber === consumerNumber);
    if (existing || bill.status === "Paid") {
      return response.status(409).json({
        error: "This demo bill has already been paid.",
        payment: existing || null
      });
    }

    const payment = {
      transactionId: `BS${Date.now().toString(36).toUpperCase()}${randomBytes(3).toString("hex").toUpperCase()}`,
      consumerNumber,
      customerName: bill.customerName,
      amount: bill.amount,
      provider: bill.provider,
      paidAt: new Date().toISOString(),
      status: "Simulated"
    };
    payments.push(payment);
    writePayments(paymentsFile, payments);
    response.status(201).json(payment);
  });

  app.get("/api/payments/:transactionId", (request, response) => {
    const payment = readPayments(paymentsFile).find(
      (record) => record.transactionId === request.params.transactionId
    );
    if (!payment) {
      return response.status(404).json({ error: "Transaction not found." });
    }
    response.json(payment);
  });

  const distPath = path.resolve(here, "..", "dist");
  if (fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get("*", (_request, response) => response.sendFile(path.join(distPath, "index.html")));
  }

  return app;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PORT) || 3001;
  createApp().listen(port, () => {
    console.log(`BharatSathi demo API listening on http://localhost:${port}`);
  });
}
