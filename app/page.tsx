
import Link from "next/link";

export default function Home() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center">
      <div className="glass-panel flex flex-col gap-4 px-8 py-10 text-center">
        <div className="flex flex-col gap-3">
          <Link className="btn btn-primary justify-center" href="/products">
            Browse products
          </Link>
          <Link className="btn btn-ghost justify-center" href="/cart">
            View cart
          </Link>
        </div>
      </div>
    </section>
  );
}
