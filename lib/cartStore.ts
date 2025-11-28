import { query } from "./db";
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

export async function getCart(): Promise<CartItem[]> {
  const res = await query(
    `SELECT ci.id, ci.product_id, ci.quantity,
            p.name, p.price, p.image
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     ORDER BY ci.created_at DESC`
  );

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return res.rows.map((r: any) => ({
    id: r.id,
    productId: r.product_id,
    quantity: r.quantity,
    product: {
      id: r.product_id,
      name: r.name,
      price: Number(r.price),
      image: r.image,
    },
  }));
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

  // update existing row or insert
  const existing = await query(
    `SELECT id, quantity FROM cart_items WHERE product_id = $1 LIMIT 1`,
    [productId]
  );

  if (existing.rowCount && existing.rowCount > 0) {
    const id = existing.rows[0].id;
    const current = existing.rows[0].quantity;
    await query(`UPDATE cart_items SET quantity = $1 WHERE id = $2`, [
      current + qty,
      id,
    ]);
  } else {
    await query(
      `INSERT INTO cart_items (product_id, quantity) VALUES ($1, $2)`,
      [productId, qty]
    );
  }

  return getCart();
}

/**
 * removeFromCartServer(productId) - deletes a cart item for product
 */
export async function removeFromCartServer(productIdRaw: string | number) {
  const productId = Number(productIdRaw);
  if (!Number.isInteger(productId) || productId <= 0) return getCart();

  await query(`DELETE FROM cart_items WHERE product_id = $1`, [productId]);
  return getCart();
}

/**
 * clearCartServer() - remove all cart items
 */
export async function clearCartServer() {
  await query(`DELETE FROM cart_items`);
  return getCart();
}
