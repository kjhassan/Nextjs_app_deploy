import React from "react";
import { getAllProducts } from "../../lib/products";
import { addToCartAction } from "../actions/cartActions";
import GoToCart from "app/components/go-to-cart";

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <h1>Products</h1>
      <GoToCart />
      <ul style={{ listStyle: "none", padding: 0 }}>
        {products.map((p) => (
          <li
            key={p.id}
            style={{ border: "1px solid #eee", margin: 8, padding: 12 }}
          >
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <form action={addToCartAction}>
              <input type="hidden" name="productId" value={p.id} />
              <button
                type="submit"
                className="cursor-pointer bg-blue-700 px-4 py-2"
              >
                Add to cart
              </button>
            </form>
          </li>
        ))}
      </ul>
    </div>
  );
}
