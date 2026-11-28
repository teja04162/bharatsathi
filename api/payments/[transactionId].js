import { getPayment } from "../../server/vercel-api.js";

export default function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed." });
  }
  const transactionId = request.query?.transactionId
    || decodeURIComponent(new URL(request.url, "http://localhost").pathname.split("/").pop());
  const payment = getPayment(String(transactionId));
  if (!payment) {
    return response.status(404).json({ error: "Transaction not found." });
  }
  response.status(200).json(payment);
}
