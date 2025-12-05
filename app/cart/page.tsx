import React from "react";
import Link from "next/link";
import { getCart } from "../../lib/cartStore";
import { removeFromCartAction, clearCartAction } from "../actions/cartActions";

export default async function CartPage() {
  const items = await getCart();
  const total = items.reduce(
    (s, it) => s + (it.product?.price ?? 0) * it.quantity,
    0
  );
  const formatCurrency = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <span className="pill">Cart</span>
          <h1 className="text-3xl font-semibold text-white">Your Cart</h1>
          <p className="max-w-2xl text-slate-300">
            Review items pulled from Postgres, adjust quantities, and clear the cart with server
            actions.
          </p>
        </div>
        <Link className="btn btn-ghost" href="/products">
          Continue shopping
        </Link>
      </div>

      <div className="grid gap-6 lg:grid-cols-[2fr_1fr]">
        <div className="glass-panel p-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-start gap-3 rounded-2xl border border-white/5 bg-white/5 p-5 text-slate-300">
              <p className="text-lg font-semibold text-white">Your cart is empty</p>
              <p>Grab something from the catalog to see it appear here instantly.</p>
              <Link className="btn btn-primary" href="/products">
                Browse products
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.productId}
                  className="flex flex-col gap-4 rounded-2xl border border-white/5 bg-white/5 p-4 md:flex-row md:items-center md:justify-between"
                >
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-[0.2em] text-cyan-100/80">
                      #{item.productId}
                    </p>
                    <h3 className="text-lg font-semibold text-white">
                      {item.product?.name ?? "Unknown product"}
                    </h3>
                    <p className="text-sm text-slate-400">
                      {formatCurrency.format(item.product?.price ?? 0)} per item / Qty{" "}
                      {item.quantity}
                    </p>
                  </div>
                  <div className="flex items-center gap-3 self-end md:self-auto">
                    <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-cyan-100">
                      {formatCurrency.format(
                        (item.product?.price ?? 0) * item.quantity
                      )}
                    </span>
                    <form action={removeFromCartAction}>
                      <input
                        type="hidden"
                        name="productId"
                        value={item.productId}
                      />
                      <button type="submit" className="btn btn-ghost">
                        Remove
                      </button>
                    </form>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="glass-panel flex h-full flex-col gap-4 p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-white">Order summary</h3>
            <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-cyan-100">
              {items.length} item{items.length === 1 ? "" : "s"}
            </span>
          </div>
          <div className="space-y-3 rounded-2xl border border-white/5 bg-white/5 p-4 text-sm text-slate-300">
            <div className="flex items-center justify-between text-base text-white">
              <span>Subtotal</span>
              <span>{formatCurrency.format(total)}</span>
            </div>
            <p className="text-slate-400">Taxes and shipping are calculated at checkout.</p>
          </div>
          {items.length > 0 ? (
            <form action={clearCartAction} className="mt-auto">
              <button
                type="submit"
                className="btn btn-primary w-full justify-center"
              >
                Clear cart
              </button>
            </form>
          ) : null}
        </div>
      </div>
    </section>
  );
}
