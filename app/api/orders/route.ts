import { NextRequest, NextResponse } from 'next/server';
import { checkBasicAuth } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET(request: NextRequest) {
  if (!checkBasicAuth(request)) {
    return new NextResponse('Unauthorized', {
      status: 401,
      headers: { 'WWW-Authenticate': 'Basic realm="Admin"' },
    });
  }
  try {
    const orders = await prisma.order.findMany({ orderBy: { createdAt: 'desc' } });
    const leads = await prisma.lead.findMany({ orderBy: { createdAt: 'desc' } });
    return NextResponse.json({ orders, leads });
  } catch (e) {
    console.error('Orders API error:', e);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
