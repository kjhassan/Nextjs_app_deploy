"use client";

import Link from "next/link";

const ProductsList = () => {
  return (
    <Link className="btn btn-primary" href="/products">
      Go to products
    </Link>
  );
};

export default ProductsList;
