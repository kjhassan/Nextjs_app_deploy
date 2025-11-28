import React from "react";
import { getCart } from "../../lib/cartStore";
import { removeFromCartAction, clearCartAction } from "../actions/cartActions";

export default async function CartPage() {
  const items = await getCart();
  const total = items.reduce(
    (s, it) => s + (it.product?.price ?? 0) * it.quantity,
    0
  );

  return (
    <div>
      <h1>Your Cart</h1>
      {items.length === 0 ? (
        <p>Cart is empty.</p>
      ) : (
        <>
          <ul>
            {items.map((item) => (
              <li key={item.productId} style={{ marginBottom: 8 }}>
                <strong>{item.product?.name ?? "Unknown product"}</strong> —{" "}
                {item.quantity} × {`$${(item.product?.price ?? 0).toFixed(2)}`}
                <form
                  action={removeFromCartAction}
                  style={{ display: "inline", marginLeft: 8 }}
                >
                  <input
                    type="hidden"
                    name="productId"
                    value={item.productId}
                  />
                  <button
                    type="submit"
                    className="cursor-pointer bg-blue-700 px-4 py-2 text-white"
                  >
                    Remove
                  </button>
                </form>
              </li>
            ))}
          </ul>
          <p>Total: ${total.toFixed(2)}</p>
          <form action={clearCartAction}>
            <button
              type="submit"
              className="cursor-pointer bg-blue-700 px-4 py-2 text-white"
            >
              Clear Cart
            </button>
          </form>
        </>
      )}
    </div>
  );
}
