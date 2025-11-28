"use client";
const ProductsList = () => {
  return (
    <div>
      <button
        onClick={() => (window.location.href = "/products")}
        className="cursor-pointer bg-blue-700 text-white px-4 py-2"
      >
        Go To Products
      </button>
    </div>
  );
};

export default ProductsList;
