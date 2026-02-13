'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion } from 'framer-motion';
import { Trash2 } from 'lucide-react';
import { orderFormSchema, type OrderFormInput, type OrderInput } from '@/lib/validation';
import { useCart } from '@/components/CartProvider';
import { useLocale } from '@/components/LocaleProvider';
import { SectionSlide, SlideTitle } from '@/components/SectionSlide';

export default function OrderPage() {
  const { t } = useLocale();
  const { cart, removeItem, updateQty, setComment, clearCart } = useCart();
  const [success, setSuccess] = useState<{ orderNumber: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<OrderFormInput>({
    resolver: zodResolver(orderFormSchema),
    defaultValues: {
      company: '',
      name: '',
      email: '',
      phone: '',
      country: '',
      city: '',
      delivery: '',
      vatId: '',
      message: '',
    },
  });

  // Keep form items in sync with cart
  const formItems = cart.length ? cart : [];

  async function onSubmit(data: OrderFormInput) {
    setError(null);
    if (formItems.length === 0) {
      setError('Please add at least one item from the catalog.');
      return;
    }
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, items: formItems } as OrderInput),
      });
      const json = await res.json();
      if (!res.ok) {
        setError(json.error || 'Submission failed');
        return;
      }
      setSuccess({ orderNumber: json.orderNumber });
      clearCart();
    } catch {
      setError(t('common.error'));
    }
  }

  if (success) {
    return (
      <SectionSlide id="success">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-2xl border border-border bg-surfaceElevated/80 p-8 text-center sm:p-12"
        >
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{t('order.successTitle')}</h2>
          <p className="mt-4 text-zinc-400">{t('order.successMessage')}</p>
          <p className="mt-2 font-mono text-xl font-semibold text-accent">{success.orderNumber}</p>
          <p className="mt-4 text-sm text-zinc-500">{t('order.successNote')}</p>
          <Link href="/" className="mt-8 inline-block rounded-xl bg-accent px-6 py-3 text-sm font-medium text-surface">
            Back to Home
          </Link>
        </motion.div>
      </SectionSlide>
    );
  }

  return (
    <>
      <SectionSlide id="order">
        <SlideTitle>{t('order.title')}</SlideTitle>

        <div className="mt-10 grid gap-10 lg:grid-cols-2">
          {/* Cart */}
          <div className="rounded-2xl border border-border bg-surfaceElevated/60 p-6">
            <h3 className="font-display text-lg font-semibold text-white">{t('order.cart')}</h3>
            {formItems.length === 0 ? (
              <>
                <p className="mt-4 text-zinc-500">{t('order.emptyCart')}</p>
                <Link href="/catalog" className="mt-4 inline-block text-accent hover:underline">
                  {t('order.goToCatalog')}
                </Link>
              </>
            ) : (
              <ul className="mt-4 space-y-3">
                {formItems.map((item) => (
                  <li
                    key={item.sku}
                    className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-surface/60 p-3"
                  >
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-white">{item.name}</p>
                      <p className="font-mono text-xs text-accent">{item.sku}</p>
                      <input
                        type="number"
                        min={1}
                        value={item.qty}
                        onChange={(e) => updateQty(item.sku, Math.max(1, parseInt(e.target.value, 10) || 1))}
                        className="mt-1 w-16 rounded border border-border bg-surface px-2 py-1 text-sm text-white"
                      />
                      <input
                        type="text"
                        placeholder={t('order.comment')}
                        value={item.comment ?? ''}
                        onChange={(e) => setComment(item.sku, e.target.value)}
                        className="mt-1 w-full rounded border border-border bg-surface px-2 py-1 text-sm text-white placeholder-zinc-500"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.sku)}
                      className="rounded p-2 text-zinc-400 hover:bg-red-500/10 hover:text-red-400"
                      aria-label={t('order.remove')}
                    >
                      <Trash2 size={18} />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Form */}
          <div className="rounded-2xl border border-border bg-surfaceElevated/60 p-6">
            <h3 className="font-display text-lg font-semibold text-white">{t('order.clientDetails')}</h3>
            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
              <div>
                <label className="block text-sm text-zinc-400">{t('order.company')}</label>
                <input {...register('company')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm text-zinc-400">{t('order.name')} *</label>
                <input {...register('name')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm text-zinc-400">{t('order.email')} *</label>
                <input type="email" {...register('email')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm text-zinc-400">{t('order.phone')} *</label>
                <input {...register('phone')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
                {errors.phone && <p className="mt-1 text-xs text-red-400">{errors.phone.message}</p>}
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-sm text-zinc-400">{t('order.country')}</label>
                  <input {...register('country')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
                </div>
                <div>
                  <label className="block text-sm text-zinc-400">{t('order.city')}</label>
                  <input {...register('city')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-zinc-400">{t('order.delivery')}</label>
                <input {...register('delivery')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm text-zinc-400">{t('order.vatId')}</label>
                <input {...register('vatId')} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
              </div>
              <div>
                <label className="block text-sm text-zinc-400">{t('order.message')}</label>
                <textarea {...register('message')} rows={3} className="mt-1 w-full rounded-lg border border-border bg-surface px-3 py-2 text-white" />
              </div>
              {error && <p className="text-sm text-red-400">{error}</p>}
              <button
                type="submit"
                disabled={isSubmitting || formItems.length === 0}
                className="w-full rounded-xl bg-accent py-3 text-sm font-medium text-surface disabled:opacity-50 hover:bg-accent/90"
              >
                {isSubmitting ? t('common.loading') : t('order.submit')}
              </button>
            </form>
          </div>
        </div>
      </SectionSlide>
    </>
  );
}
