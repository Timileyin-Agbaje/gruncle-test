import { db } from "./db";

function env(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`${name} is not set`);
  return value;
}

const PAYSTREAM_URL = env("PAYSTREAM_URL");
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
    headers: {
      authorization: `Bearer ${PAYSTREAM_KEY}`,
      "content-type": "application/json",
      "idempotency-key": `order-${orderId}`,
    },
    body: JSON.stringify({ amount: amountCents, currency: "usd", source: cardToken, metadata: { orderId } }),
  });
  if (!res.ok) throw new Error(`Paystream charge failed for order ${orderId}: ${res.status}`);
  const charge = (await res.json()) as { id: string; status: string };
  if (charge.status !== "succeeded") throw new Error(`Paystream charge ${charge.id} is ${charge.status}`);

  const payment: Payment = { id: charge.id, orderId, amountCents, createdAt: Date.now() };
  try {
    await db.payments.insert(payment);
  } catch (err) {
    throw new Error(`Paystream charge ${charge.id} for order ${orderId} succeeded but was not saved; retrying is safe`, { cause: err });
  }
  return payment;
}
