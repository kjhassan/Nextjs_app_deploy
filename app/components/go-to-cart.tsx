"use client";

import Link from "next/link";

const GoToCart = () => {
  return (
    <Link className="btn btn-ghost" href="/cart">
      View cart
    </Link>
  );
};

export default GoToCart;
