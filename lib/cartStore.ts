import { getProductById } from "./products";

type CartItem = {
  id: number;
  productId: number;
  quantity: number;
  product: {
    id: number;
    name: string;
    price: number;
    image: string;
  } | null;
};

// In-memory cart state (non-persistent; resets on server restart)
const cart = new Map<
  number,
  { id: number; productId: number; quantity: number; createdAt: number }
>();
let nextId = 1;

export async function getCart(): Promise<CartItem[]> {
  const items = Array.from(cart.values()).sort(
    (a, b) => b.createdAt - a.createdAt
  );

  const mapped = await Promise.all(
    items.map(async (item) => {
      const product = await getProductById(item.productId);
      return {
        id: item.id,
        productId: item.productId,
        quantity: item.quantity,
        product: product
          ? {
              id: product.id,
              name: product.name,
              price: product.price,
              image: product.image,
            }
          : null,
      };
    })
  );

  return mapped;
}

/**
 * addToCartServer(productId, qty)
 * increments quantity if product exists in cart, otherwise inserts
 */
export async function addToCartServer(productIdRaw: string | number, qty = 1) {
  const productId = Number(productIdRaw);
  if (!Number.isInteger(productId) || productId <= 0) {
    throw new Error("Invalid product id");
  }

  // ensure product exists
  const prod = await getProductById(productId);
  if (!prod) throw new Error("Product not found");

  // update existing item or insert new
  const existing = cart.get(productId);
  if (existing) {
    cart.set(productId, {
      ...existing,
      quantity: existing.quantity + qty,
    });
  } else {
    cart.set(productId, {
      id: nextId++,
      productId,
      quantity: qty,
      createdAt: Date.now(),
    });
  }

  return getCart();
}

/**
 * removeFromCartServer(productId) - deletes a cart item for product
 */
export async function removeFromCartServer(productIdRaw: string | number) {
  const productId = Number(productIdRaw);
  if (!Number.isInteger(productId) || productId <= 0) return getCart();

  cart.delete(productId);
  return getCart();
}

/**
 * clearCartServer() - remove all cart items
 */
export async function clearCartServer() {
  cart.clear();
  return getCart();
}
