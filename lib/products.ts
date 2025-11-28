// ...existing code...
import { query } from "./db";

export type ProductRow = {
  id: number;
  name: string;
  price: number;
  image: string;
  created_at: string;
};

export async function getAllProducts(): Promise<ProductRow[]> {
  const res = await query(
    `SELECT id, name, price, image, created_at
     FROM products
     ORDER BY created_at DESC`
  );
  // convert numeric strings to numbers where needed
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return res.rows.map((r: any) => ({
    ...r,
    price: Number(r.price),
  }));
}

export async function getProductById(id: number) {
  const res = await query(
    `SELECT id, name, price, image, created_at FROM products WHERE id = $1 LIMIT 1`,
    [id]
  );
  if (res.rowCount === 0) return null;
  const r = res.rows[0];
  return { ...r, price: Number(r.price) };
}