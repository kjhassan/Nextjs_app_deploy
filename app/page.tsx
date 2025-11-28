
import GoToCart from "./components/go-to-cart";
import ProductsList from "./components/products-list";

export default function Home() {
  return (
    <div className="flex items-center justify-center mt-64 font-sans">
      <GoToCart />
      <ProductsList />
    </div>
  );
}
