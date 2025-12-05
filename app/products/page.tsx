import React from "react";
import { getAllProducts } from "../../lib/products";
import { addToCartAction } from "../actions/cartActions";
import GoToCart from "app/components/go-to-cart";

export default async function ProductsPage() {
  const products = await getAllProducts();
  const priceFormatter = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <span className="pill">Catalog</span>
          <h1 className="text-3xl font-semibold text-white">Products</h1>
          <p className="max-w-2xl text-slate-300">
            Pick a product stored in Postgres, add it to the cart with a server action, and watch
            pages revalidate instantly.
          </p>
        </div>
        <GoToCart />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <div
            key={p.id}
            className="glass-panel flex h-full flex-col overflow-hidden"
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-black">
              {p.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  alt={p.name}
                  src={p.image}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-sm text-slate-400">
                  No image provided
                </div>
              )}
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-cyan-100/80">
                    In stock
                  </p>
                  <h3 className="text-xl font-semibold text-white">{p.name}</h3>
                </div>
                <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-cyan-100">
                  {priceFormatter.format(p.price)}
                </span>
              </div>
              <p className="text-sm text-slate-300">
                Modern essentials that pair well with your workspace setup.
              </p>
              <form action={addToCartAction} className="mt-auto">
                <input type="hidden" name="productId" value={p.id} />
                <button
                  type="submit"
                  className="btn btn-primary w-full justify-center"
                >
                  Add to cart
                </button>
              </form>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
