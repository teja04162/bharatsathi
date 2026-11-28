import { getBill } from "../../server/vercel-api.js";

export default function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ error: "Method not allowed." });
  }
  const consumerNumber = request.query?.consumerNumber
    || decodeURIComponent(new URL(request.url, "http://localhost").pathname.split("/").pop());
  const bill = getBill(String(consumerNumber));
  if (!bill) {
    return response.status(404).json({ error: "No demo bill found for that consumer number." });
  }
  response.status(200).json(bill);
}
