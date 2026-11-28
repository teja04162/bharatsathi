import { createPayment } from "../server/vercel-api.js";

export default function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Method not allowed." });
  }

  let body = request.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return response.status(400).json({ error: "A valid JSON request body is required." });
    }
  }
  const result = createPayment(body?.consumerNumber);
  if (result.error) {
    return response.status(result.status).json({ error: result.error, payment: result.payment || null });
  }
  response.status(201).json(result.payment);
}
