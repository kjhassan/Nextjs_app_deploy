"use client"
const GoToCart = () => {
  return (
    <div className="mx-5">
      {" "}
      <button
        onClick={() => (window.location.href = "/cart")}
        className="cursor-pointer bg-blue-700 px-4 py-2 text-white"
      >
        Go to Cart
      </button>
    </div>
  );
};

export default GoToCart;
