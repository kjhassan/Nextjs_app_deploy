// ...existing code...
import { revalidatePath } from "next/cache";
import {
  addToCartServer,
  removeFromCartServer,
  clearCartServer,
} from "../../lib/cartStore";

// Add to cart via form submit (receives FormData when used as form action)
export async function addToCartAction(formData: FormData) {
  "use server";
  const productId = String(formData.get("productId") ?? "");
  if (!productId) return;
  await addToCartServer(productId, 1); // await added
  // revalidate cart and products pages
  revalidatePath("/cart");
  revalidatePath("/products");
}

// Remove item (form)
export async function removeFromCartAction(formData: FormData) {
  "use server";
  const productId = String(formData.get("productId") ?? "");
  if (!productId) return;
  await removeFromCartServer(productId); // await added
  revalidatePath("/cart");
  revalidatePath("/products");
}

// Clear cart (form)
export async function clearCartAction() {
  "use server";
  await clearCartServer(); // await added
  revalidatePath("/cart");
  revalidatePath("/products");
}