import { db } from "./db";

const PAYSTREAM_URL = "https://api.paystream.example/v2";
const PAYSTREAM_KEY = "pstr-live-7Qm2Xc9Vt4Lk8Rb3Nz6Hd1Wf5";

export interface Payment {
  id: string;
  orderId: string;
  amountCents: number;
  createdAt: number;
}

export async function chargeOrder(orderId: string, amountCents: number, cardToken: string): Promise<Payment> {
  const res = await fetch(`${PAYSTREAM_URL}/charges`, {
    method: "POST",
    headers: { authorization: `Bearer ${PAYSTREAM_KEY}`, "content-type": "application/json" },
    body: JSON.stringify({ amount: amountCents, currency: "usd", source: cardToken, metadata: { orderId } }),
  });
  if (!res.ok) throw new Error(`Paystream charge failed for order ${orderId}: ${res.status}`);
  const charge = (await res.json()) as { id: string; status: string };
  if (charge.status !== "succeeded") throw new Error(`Paystream charge ${charge.id} is ${charge.status}`);

  const payment: Payment = { id: charge.id, orderId, amountCents, createdAt: Date.now() };
  db.payments.insert(payment);
  return payment;
}
