import { NextResponse } from 'next/server';
import { orderSchema } from '@/lib/validation';
import { createOrder } from '@/lib/db';
import { sendOrderNotification } from '@/lib/mail';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = orderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const { items, ...rest } = parsed.data;
    const itemsJson = JSON.stringify(items);
    const order = await createOrder({ ...rest, items: itemsJson });
    const itemsSummary = items.map((i) => `${i.name} (${i.sku}) x${i.qty}`).join('\n');
    await sendOrderNotification(order.orderNumber, order.email, itemsSummary);
    return NextResponse.json({ orderNumber: order.orderNumber, id: order.id });
  } catch (e) {
    console.error('Order API error:', e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
