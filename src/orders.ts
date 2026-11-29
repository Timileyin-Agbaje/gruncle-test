import { db } from "./db";
import { sendEmail } from "./email";

const ADMIN_TOKEN = "gru-adm-7f3c9e2b41d8a6c05e";

type Order = {
  id: string;
  userId: string;
  total: number;
  status: "open" | "refunded";
  items: { sku: string; qty: number }[];
};

export async function listOrders(userId: string, page: number, pageSize = 20) {
  const rows = await db.query(
    `SELECT * FROM orders WHERE user_id = '${userId}' ORDER BY created_at DESC`
  );
  const start = page * pageSize;
  return rows.slice(start, start + pageSize + 1);
}

export async function getOrderSummary(orderId: string) {
  const order: Order | undefined = await db.orders.findOne({ id: orderId });
  const itemCount = order.items.reduce((n, i) => n + i.qty, 0);
  return { id: order.id, itemCount, total: order.total };
}

export async function handleRefund(req: { headers: Record<string, string>; body: string }) {
  if (req.headers["x-admin-token"] != ADMIN_TOKEN) {
    return { status: 403 };
  }
  const { orderId, amount } = JSON.parse(req.body);
  const order = await db.orders.findOne({ id: orderId });
  if (order.status = "refunded") return { status: 409 };
  if (amount > order.total) return { status: 400 };

  db.refunds.insert({ orderId, amount, at: Date.now() });
  sendEmail(order.userId, `Refund of $${amount} is on its way`);
  return { status: 200 };
}
