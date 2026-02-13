import { PrismaClient } from '@prisma/client';

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient };

export const prisma = globalForPrisma.prisma ?? new PrismaClient();
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma;

function generateOrderNumber(): string {
  const date = new Date();
  const y = date.getFullYear().toString().slice(-2);
  const m = (date.getMonth() + 1).toString().padStart(2, '0');
  const d = date.getDate().toString().padStart(2, '0');
  const r = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `VG-${y}${m}${d}-${r}`;
}

export async function createOrder(data: {
  company?: string;
  name: string;
  email: string;
  phone: string;
  country?: string;
  city?: string;
  delivery?: string;
  vatId?: string;
  message?: string;
  items: string;
}) {
  const orderNumber = generateOrderNumber();
  return prisma.order.create({
    data: { ...data, orderNumber },
  });
}

export async function createLead(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message?: string;
}) {
  return prisma.lead.create({ data });
}
