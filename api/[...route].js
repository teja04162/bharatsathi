import { randomBytes } from "node:crypto";
import bills from "../server/data/bills.json" with { type: "json" };

const paymentsByConsumer = new Map();
const paymentsByTransaction = new Map();

export default function handler(request, response) {
  const segments = new URL(request.url, "http://localhost").pathname
    .split("/")
    .filter(Boolean)
    .slice(1)
    .map(decodeURIComponent);
  const [resource, identifier] = segments;

  if (request.method === "GET" && resource === "health" && !identifier) {
    return response.status(200).json({
      status: "ok",
      service: "BharatSathi demo API",
      mode: "simulation"
    });
  }

  if (request.method === "GET" && resource === "bills" && identifier) {
    const bill = bills.find((record) => record.consumerNumber === identifier);
    if (!bill) {
      return response.status(404).json({ error: "No demo bill found for that consumer number." });
    }
    const payment = paymentsByConsumer.get(identifier) || null;
    return response.status(200).json({
      ...bill,
      status: payment ? "Paid" : bill.status,
      payment
    });
  }

  if (request.method === "POST" && resource === "payments" && !identifier) {
    const consumerNumber = String(request.body?.consumerNumber || "").replace(/\D/g, "");
    if (!/^\d{10}$/.test(consumerNumber)) {
      return response.status(400).json({ error: "A valid 10-digit consumer number is required." });
    }
    const bill = bills.find((record) => record.consumerNumber === consumerNumber);
    if (!bill) {
      return response.status(404).json({ error: "No demo bill found for that consumer number." });
    }
    const existing = paymentsByConsumer.get(consumerNumber);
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
    paymentsByConsumer.set(consumerNumber, payment);
    paymentsByTransaction.set(payment.transactionId, payment);
    return response.status(201).json(payment);
  }

  if (request.method === "GET" && resource === "payments" && identifier) {
    const payment = paymentsByTransaction.get(identifier);
    if (!payment) {
      return response.status(404).json({ error: "Transaction not found." });
    }
    return response.status(200).json(payment);
  }

  if (["GET", "POST"].includes(request.method)) {
    return response.status(404).json({ error: "API endpoint not found." });
  }
  response.setHeader("Allow", "GET, POST");
  return response.status(405).json({ error: "Method not allowed." });
}
