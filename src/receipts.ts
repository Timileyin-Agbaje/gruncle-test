import { db } from "./db";
import { mailer } from "./mailer";

export async function sendReceipt(userId: string, orderId: string, amountCents: number): Promise<void> {
  const user = await db.users.findOne({ id: userId });
  if (!user) throw new Error(`No user ${userId} for order ${orderId}`);

  await mailer.send({
    to: user.email,
    subject: `Your receipt for order ${orderId}`,
    text: `We received your payment of $${(amountCents / 100).toFixed(2)}. Thanks for your order.`,
  });
  await db.receipts.insert({ userId, orderId, amountCents, sentAt: Date.now() });

