import { randomBytes } from "node:crypto";
import bills from "./data/bills.json" with { type: "json" };

const paymentsByConsumer = new Map();
const paymentsByTransaction = new Map();

export function getBill(consumerNumber) {
  const bill = bills.find((record) => record.consumerNumber === consumerNumber);
  if (!bill) return null;
  const payment = paymentsByConsumer.get(consumerNumber) || null;
  return { ...bill, status: payment ? "Paid" : bill.status, payment };
}

export function createPayment(rawConsumerNumber) {
  const consumerNumber = String(rawConsumerNumber || "").replace(/\D/g, "");
  if (!/^\d{10}$/.test(consumerNumber)) {
    return { status: 400, error: "A valid 10-digit consumer number is required." };
  }
  const bill = bills.find((record) => record.consumerNumber === consumerNumber);
  if (!bill) {
    return { status: 404, error: "No demo bill found for that consumer number." };
  }

  const existing = paymentsByConsumer.get(consumerNumber);
  if (existing || bill.status === "Paid") {
    return { status: 409, error: "This demo bill has already been paid.", payment: existing || null };
  }

  const paidAt = new Date();
  const payment = {
    transactionId: `BS${paidAt.getTime().toString(36).toUpperCase()}-${randomBytes(3).toString("hex").toUpperCase()}-${consumerNumber}`,
    consumerNumber,
    customerName: bill.customerName,
    amount: bill.amount,
    provider: bill.provider,
    paidAt: paidAt.toISOString(),
    status: "Simulated"
  };
  paymentsByConsumer.set(consumerNumber, payment);
  paymentsByTransaction.set(payment.transactionId, payment);
  return { payment };
}

export function getPayment(transactionId) {
  const payment = paymentsByTransaction.get(transactionId);
  if (payment) return payment;

  const match = /^BS([0-9A-Z]+)-([0-9A-F]{6})-(\d{10})$/.exec(transactionId);
  if (!match) return null;
  const paidAt = Number.parseInt(match[1], 36);
  if (!Number.isFinite(paidAt) || paidAt > Date.now()) return null;
  const bill = bills.find((record) => record.consumerNumber === match[3]);
  if (!bill) return null;

  return {
    transactionId,
    consumerNumber: bill.consumerNumber,
    customerName: bill.customerName,
    amount: bill.amount,
    provider: bill.provider,
    paidAt: new Date(paidAt).toISOString(),
    status: "Simulated"
  };
}
