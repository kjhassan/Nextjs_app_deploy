"use client"
const GoToCart = () => {
  return (
    <div className="w-[60%] mx-auto">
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
