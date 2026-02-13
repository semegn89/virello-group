import { z } from 'zod';

const phoneRegex = /^[\d\s+\-()]{10,20}$/;

export const orderItemSchema = z.object({
  sku: z.string(),
  name: z.string(),
  qty: z.number().min(1),
  comment: z.string().optional(),
});

export const orderSchema = z.object({
  company: z.string().max(200).optional(),
  name: z.string().min(1, 'Name is required').max(200),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10).regex(phoneRegex, 'Invalid phone'),
  country: z.string().max(100).optional(),
  city: z.string().max(100).optional(),
  delivery: z.string().max(500).optional(),
  vatId: z.string().max(50).optional(),
  message: z.string().max(2000).optional(),
  items: z.array(orderItemSchema).min(1, 'At least one item required'),
});

/** For client form only; items added on submit from cart */
export const orderFormSchema = orderSchema.omit({ items: true });

export const leadSchema = z.object({
  name: z.string().min(1, 'Name is required').max(200),
  email: z.string().email('Invalid email'),
  phone: z.string().max(30).optional(),
  company: z.string().max(200).optional(),
  message: z.string().max(2000).optional(),
});

export type OrderInput = z.infer<typeof orderSchema>;
export type OrderFormInput = z.infer<typeof orderFormSchema>;
export type LeadInput = z.infer<typeof leadSchema>;
export type OrderItem = z.infer<typeof orderItemSchema>;
