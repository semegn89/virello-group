'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, Plus, Check } from 'lucide-react';
import { SectionSlide, SlideTitle, SlideSubtitle } from '@/components/SectionSlide';
import { useLocale } from '@/components/LocaleProvider';
import { useCart } from '@/components/CartProvider';
import { allProducts, categories, type CategoryId } from '@/lib/catalog';

export default function CatalogPage() {
  const { t } = useLocale();
  const { cart, addItem } = useCart();
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState<CategoryId | ''>('');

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
      {/* Catalog hero - Pexels 5556307 */}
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
          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl drop-shadow-lg">
            {t('catalog.title')}
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-zinc-300 sm:text-xl drop-shadow-md">
            {t('catalog.subtitle')}
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-center">
            <div className="relative flex-1 max-w-md mx-auto sm:mx-0">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
              <input
                type="search"
                placeholder={t('catalog.search')}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-white/20 bg-white/10 py-3 pl-10 pr-4 text-white placeholder-zinc-400 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent backdrop-blur"
                aria-label={t('catalog.search')}
              />
            </div>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory((e.target.value || '') as CategoryId | '')}
              className="rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white focus:border-accent focus:outline-none backdrop-blur"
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
            <Link
              href="/order"
              className="rounded-xl border border-accent/50 bg-accent/10 px-4 py-2 text-sm font-medium text-accent transition hover:bg-accent/20"
            >
              {t('catalog.requestQuote')}
            </Link>
          </div>
          <motion.div
            layout
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.04 } },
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
                  className="flex flex-col rounded-xl border border-border bg-surfaceElevated/80 p-5 transition hover:border-accent/30"
                >
                  <div className="flex justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <p className="font-mono text-xs text-accent">{product.sku}</p>
                      <h3 className="mt-1 font-medium text-white">{product.name}</h3>
                      {product.description && (
                        <p className="mt-1 text-sm text-zinc-500">{product.description}</p>
                      )}
                      <p className="mt-2 text-xs text-zinc-500">{t('catalog.moq')}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => !added && addItem({ sku: product.sku, name: product.name, qty: 1 })}
                      disabled={added}
                      className="shrink-0 rounded-lg border border-border bg-white/5 px-3 py-2 text-xs font-medium text-zinc-400 transition hover:bg-accent/20 hover:text-accent disabled:border-accent/50 disabled:bg-accent/10 disabled:text-accent"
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
    </>
  );
}
