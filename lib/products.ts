export type ProductRow = {
  id: number;
  name: string;
  price: number;
  image: string;
  created_at: string;
};

// Static catalog used instead of a database
const products: ProductRow[] = [
  {
    id: 1,
    name: "Nordic Desk Lamp",
    price: 128,
    image:
      "https://images.unsplash.com/photo-1489515217757-5fd1be406fef?auto=format&fit=crop&w=900&q=60",
    created_at: "2025-01-01T00:00:00.000Z",
  },
  {
    id: 2,
    name: "Slate Ergonomic Chair",
    price: 219,
    image:
      "https://images.unsplash.com/photo-1481277542470-605612bd2d61?auto=format&fit=crop&w=900&q=60",
    created_at: "2025-01-02T00:00:00.000Z",
  },
  {
    id: 3,
    name: "Walnut Standing Desk",
    price: 480,
    image:
      "https://images.unsplash.com/photo-1616628182501-d995c3cc1cca?auto=format&fit=crop&w=900&q=60",
    created_at: "2025-01-03T00:00:00.000Z",
  },
  {
    id: 4,
    name: "Minimalist Wall Clock",
    price: 78,
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=60",
    created_at: "2025-01-04T00:00:00.000Z",
  },
  {
    id: 5,
    name: "Aurora Table Mat",
    price: 42,
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=900&q=60",
    created_at: "2025-01-05T00:00:00.000Z",
  },
];

export async function getAllProducts(): Promise<ProductRow[]> {
  return Promise.resolve(
    [...products].sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    )
  );
}

export async function getProductById(id: number) {
  const product = products.find((p) => p.id === id);
  return Promise.resolve(product ?? null);
}
