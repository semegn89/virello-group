'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Check, ShoppingBag, X } from 'lucide-react';
import { SectionSlide } from '@/components/SectionSlide';
import { useLocale } from '@/components/LocaleProvider';
import { useCart } from '@/components/CartProvider';
import { allProducts, categories, type CategoryId } from '@/lib/catalog';

function getCategoryNameKey(category: CategoryId): string {
  const c = categories.find((x) => x.id === category);
  return c?.nameKey ?? 'catalog.mixed';
}

export default function CatalogPage() {
  const { t } = useLocale();
  const { cart, addItem, removeItem } = useCart();
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState<CategoryId | ''>('');
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const inCart = (sku: string) => cart.some((i) => i.sku === sku);

  const filtered = useMemo(() => {
    let list = allProducts;
    if (filterCategory) {
      list = list.filter((p) => p.category === filterCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q));
    }
    return list;
  }, [search, filterCategory]);

  return (
    <>
      {/* Catalog hero */}
      <section
        id="catalog-hero"
        className="relative flex min-h-screen min-h-[100dvh] flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8 scroll-snap-start scroll-snap-always"
      >
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(https://images.pexels.com/photos/5556307/pexels-photo-5556307.jpeg?auto=compress&cs=tinysrgb&w=1920)`,
          }}
          aria-hidden
        />
        <div className="absolute inset-0 bg-surface/85 backdrop-blur-[1px]" aria-hidden />
        <div className="absolute inset-0 bg-gradient-to-b from-surface/60 via-transparent to-surface/80" aria-hidden />
        <div className="relative z-10 w-full max-w-5xl text-center">
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl drop-shadow-lg">
            {t('catalog.title')}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300 sm:text-xl drop-shadow-md">
            {t('catalog.subtitle')}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <div className="relative mx-auto max-w-md flex-1 sm:mx-0">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="search"
                placeholder={t('catalog.search')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-white/20 bg-white/10 py-3 pl-10 pr-4 text-white placeholder-zinc-400 backdrop-blur focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent"
                aria-label={t('catalog.search')}
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory((e.target.value || '') as CategoryId | '')}
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white backdrop-blur focus:border-accent focus:outline-none"
              aria-label={t('catalog.filterByCategory')}
            >
              <option value="">{t('catalog.filterByCategory')}</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {t(c.nameKey)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      <SectionSlide id="products" gradient={false}>
        <div className="w-full">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <p className="text-zinc-400">
              {filtered.length} {filtered.length === 1 ? 'item' : 'items'} · <span className="text-accent">{t('catalog.moq')}</span>
            </p>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setInquiryOpen(true)}
                className="inline-flex items-center gap-2 rounded-xl border border-accent/50 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition hover:bg-accent/20"
              >
                <ShoppingBag size={18} />
                {t('catalog.viewInquiry')}
                {cart.length > 0 && (
                  <span className="rounded-full bg-accent/30 px-2 py-0.5 text-xs">{cart.length}</span>
                )}
              </button>
              <Link
                href="/order"
                className="rounded-xl bg-accent px-4 py-2 text-sm font-medium text-surface hover:bg-accent/90"
              >
                {t('catalog.requestQuote')}
              </Link>
            </div>
          </div>
          <motion.div
            layout
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06 } },
            }}
          >
            {filtered.map((product) => {
              const added = inCart(product.sku);
              return (
                <motion.div
                  key={product.sku}
                  layout
                  variants={{
                    hidden: { opacity: 0, y: 16 },
                    visible: { opacity: 1, y: 0 },
                  }}
                  whileHover={{ scale: 1.01 }}
                  className="flex flex-col rounded-xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl transition-shadow hover:border-accent/20 hover:shadow-lg hover:shadow-accent/5"
                >
                  <div className="flex justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs text-accent">{product.sku}</p>
                      <p className="mt-0.5 text-xs text-zinc-500">{t('catalog.category')}: {t(getCategoryNameKey(product.category))}</p>
                      <h3 className="mt-1 font-medium text-white">{product.name}</h3>
                      {product.description && (
                        <p className="mt-1 text-sm text-zinc-500">{product.description}</p>
                      )}
                      <p className="mt-2 text-xs text-zinc-500">{t('catalog.moq')}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => (!added ? addItem({ sku: product.sku, name: product.name, qty: 1 }) : setInquiryOpen(true))}
                      className="shrink-0 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-xs font-medium text-zinc-400 transition hover:bg-accent/20 hover:text-accent disabled:border-accent/50 disabled:bg-accent/10 disabled:text-accent"
                      aria-label={added ? t('catalog.inRequest') : t('catalog.addToRequest')}
                    >
                      {added ? <Check size={20} /> : <Plus size={20} />}
                    </button>
                  </div>
                  {added && (
                    <p className="mt-2 text-xs text-accent">{t('catalog.inRequest')}</p>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
          {filtered.length === 0 && (
            <p className="py-12 text-center text-zinc-500">No products match your filters.</p>
          )}
          <div className="mt-8 flex justify-center">
            <Link
              href="/order"
              className="rounded-xl bg-accent px-6 py-3 text-sm font-medium text-surface hover:bg-accent/90"
            >
              {t('catalog.requestQuote')} / {t('order.title')}
            </Link>
          </div>
        </div>
      </SectionSlide>

      {/* Inquiry cart sidebar */}
      <AnimatePresence>
        {inquiryOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
              onClick={() => setInquiryOpen(false)}
              aria-hidden
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-surfaceElevated/98 shadow-2xl backdrop-blur-xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 p-4">
                <h2 className="font-display text-lg font-semibold text-white">{t('catalog.inquiryCart')}</h2>
                <button
                  type="button"
                  onClick={() => setInquiryOpen(false)}
                  className="rounded p-2 text-zinc-400 hover:bg-white/10 hover:text-white"
                  aria-label="Close"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="flex-1 overflow-auto p-4">
                {cart.length === 0 ? (
                  <p className="text-zinc-500">{t('order.emptyCart')}</p>
                ) : (
                  <ul className="space-y-3">
                    {cart.map((item) => (
                      <li key={item.sku} className="flex items-center justify-between rounded-lg border border-white/10 bg-white/5 p-3">
                        <div>
                          <p className="font-medium text-white">{item.name}</p>
                          <p className="font-mono text-xs text-accent">{item.sku} × {item.qty}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.sku)}
                          className="text-zinc-500 hover:text-red-400"
                          aria-label={t('order.remove')}
                        >
                          <X size={16} />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="border-t border-white/10 p-4">
                <Link
                  href="/order"
                  onClick={() => setInquiryOpen(false)}
                  className="block w-full rounded-xl bg-accent py-3 text-center text-sm font-medium text-surface hover:bg-accent/90"
                >
                  {t('catalog.requestQuote')} / {t('order.title')}
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
