'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, Eye, RefreshCw } from 'lucide-react';

type Order = {
  id: string;
  orderNumber: string;
  status: string;
  name: string;
  email: string;
  phone: string;
  company: string | null;
  createdAt: string;
  items: string;
};

type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  message: string | null;
  createdAt: string;
};

type Data = { orders: Order[]; leads: Lead[] };

export default function AdminPage() {
  const [auth, setAuth] = useState('');
  const [loginUser, setLoginUser] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [data, setData] = useState<Data | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [detailOrder, setDetailOrder] = useState<Order | null>(null);
  const [updating, setUpdating] = useState<string | null>(null);

  const fetchData = useCallback(async (authHeader: string) => {
    const res = await fetch('/api/orders', {
      headers: { Authorization: authHeader },
    });
    if (res.status === 401) return null;
    if (!res.ok) throw new Error('Failed to load');
    return res.json() as Promise<Data>;
  }, []);

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('virello_admin_auth') : null;
    if (stored) setAuth(stored);
    else setLoading(false);
  }, []);

  useEffect(() => {
    if (!auth) return;
    setLoading(true);
    setError(null);
    fetchData(`Basic ${auth}`)
      .then((d) => {
        setData(d ?? null);
        if (!d) setAuth('');
      })
      .catch(() => setError('Failed to load'))
      .finally(() => setLoading(false));
  }, [auth, fetchData]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const encoded = btoa(`${loginUser}:${loginPass}`);
    localStorage.setItem('virello_admin_auth', encoded);
    setAuth(encoded);
  };

  const handleLogout = () => {
    localStorage.removeItem('virello_admin_auth');
    setAuth('');
    setData(null);
    setDetailOrder(null);
  };

  const updateStatus = async (orderId: string, status: string) => {
    if (!auth) return;
    setUpdating(orderId);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', Authorization: `Basic ${auth}` },
        body: JSON.stringify({ status }),
      });
      if (res.ok && data) {
        setData({
          ...data,
          orders: data.orders.map((o) => (o.id === orderId ? { ...o, status } : o)),
        });
        if (detailOrder?.id === orderId) setDetailOrder({ ...detailOrder, status });
      }
    } finally {
      setUpdating(null);
    }
  };

  if (!auth) {
    return (
      <div className="min-h-screen bg-surface pt-24 pb-12">
        <div className="mx-auto max-w-sm px-4">
          <Link href="/" className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-accent">
            <ArrowLeft size={16} /> Back to site
          </Link>
          <h1 className="font-display text-2xl font-semibold text-white">Admin</h1>
          <p className="mt-2 text-sm text-zinc-500">Sign in with your admin credentials.</p>
          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm text-zinc-400">User</label>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-surfaceElevated px-3 py-2 text-white"
                autoComplete="username"
              />
            </div>
            <div>
              <label className="block text-sm text-zinc-400">Password</label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-surfaceElevated px-3 py-2 text-white"
                autoComplete="current-password"
              />
            </div>
            {error && <p className="text-sm text-red-400">{error}</p>}
            <button type="submit" className="w-full rounded-xl bg-accent py-2.5 text-sm font-medium text-surface">
              Sign in
            </button>
          </form>
        </div>
      </div>
    );
  }

  if (loading && !data) {
    return (
      <div className="min-h-screen bg-surface pt-24 pb-12 flex items-center justify-center">
        <RefreshCw className="h-8 w-8 animate-spin text-accent" />
      </div>
    );
  }

  if (!data) {
    return null;
  }

  return (
    <div className="min-h-screen bg-surface pt-24 pb-12">
      <div className="mx-auto max-w-5xl px-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link href="/" className="inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-accent">
              <ArrowLeft size={16} /> Site
            </Link>
            <h1 className="font-display text-2xl font-semibold text-white">Admin</h1>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-lg border border-border px-3 py-1.5 text-sm text-zinc-400 hover:bg-white/5"
          >
            Log out
          </button>
        </div>

        {error && <p className="mt-4 text-sm text-red-400">{error}</p>}

        <div className="mt-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surfaceElevated/60 p-6">
            <h2 className="font-display text-lg font-semibold text-white">Orders</h2>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-zinc-500">
                    <th className="pb-2 pr-4">Order #</th>
                    <th className="pb-2 pr-4">Name</th>
                    <th className="pb-2 pr-4">Status</th>
                    <th className="pb-2"></th>
                  </tr>
                </thead>
                <tbody>
                  {data.orders.map((o) => (
                    <tr key={o.id} className="border-b border-border/60">
                      <td className="py-3 pr-4 font-mono text-accent">{o.orderNumber}</td>
                      <td className="py-3 pr-4 text-zinc-300">{o.name}</td>
                      <td className="py-3 pr-4">
                        <select
                          value={o.status}
                          onChange={(e) => updateStatus(o.id, e.target.value)}
                          disabled={updating === o.id}
                          className="rounded border border-border bg-surface px-2 py-1 text-zinc-300"
                        >
                          <option value="new">new</option>
                          <option value="in_progress">in_progress</option>
                          <option value="done">done</option>
                        </select>
                      </td>
                      <td className="py-3">
                        <button
                          type="button"
                          onClick={() => setDetailOrder(o)}
                          className="text-zinc-500 hover:text-accent"
                          aria-label="View details"
                        >
                          <Eye size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {data.orders.length === 0 && <p className="py-6 text-zinc-500">No orders yet.</p>}
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-surfaceElevated/60 p-6">
            <h2 className="font-display text-lg font-semibold text-white">Leads</h2>
            <div className="mt-4 space-y-3">
              {data.leads.map((l) => (
                <div key={l.id} className="rounded-lg border border-border bg-surface/40 p-3">
                  <p className="font-medium text-white">{l.name}</p>
                  <p className="text-sm text-accent">{l.email}</p>
                  {l.phone && <p className="text-sm text-zinc-400">{l.phone}</p>}
                  {l.message && <p className="mt-1 text-xs text-zinc-500">{l.message}</p>}
                  <p className="mt-1 text-xs text-zinc-600">{new Date(l.createdAt).toLocaleString()}</p>
                </div>
              ))}
              {data.leads.length === 0 && <p className="py-6 text-zinc-500">No leads yet.</p>}
            </div>
          </div>
        </div>

        {detailOrder && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={() => setDetailOrder(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-lg overflow-auto rounded-2xl border border-border bg-surfaceElevated p-6"
            >
              <h3 className="font-display text-lg font-semibold text-white">Order {detailOrder.orderNumber}</h3>
              <p className="mt-2 text-sm text-zinc-400">Status: {detailOrder.status}</p>
              <p className="mt-2 text-sm text-zinc-300">{detailOrder.name} · {detailOrder.email} · {detailOrder.phone}</p>
              {detailOrder.company && <p className="text-sm text-zinc-400">Company: {detailOrder.company}</p>}
              <p className="mt-4 text-sm font-medium text-zinc-400">Items:</p>
              <pre className="mt-1 whitespace-pre-wrap rounded bg-surface p-3 text-xs text-zinc-400">
                {detailOrder.items}
              </pre>
              <p className="mt-2 text-xs text-zinc-600">{new Date(detailOrder.createdAt).toLocaleString()}</p>
              <button
                type="button"
                onClick={() => setDetailOrder(null)}
                className="mt-6 rounded-xl border border-border px-4 py-2 text-sm text-zinc-300 hover:bg-white/5"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
