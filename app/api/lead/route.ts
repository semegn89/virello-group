import { NextResponse } from 'next/server';
import { leadSchema } from '@/lib/validation';
import { createLead } from '@/lib/db';
import { sendLeadNotification } from '@/lib/mail';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Validation failed', details: parsed.error.flatten() },
        { status: 400 }
      );
    }
    const lead = await createLead(parsed.data);
    await sendLeadNotification(parsed.data.email, parsed.data.name, parsed.data.message);
    return NextResponse.json({ id: lead.id, ok: true });
  } catch (e) {
    console.error('Lead API error:', e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
