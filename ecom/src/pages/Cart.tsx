// src/pages/Cart.tsx
import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import CartItem from "../components/cart/CartItem";
import CartSummary from "../components/cart/CartSummary";
import Button from "../components/ui/Button";

const Cart: React.FC = () => {
  const { cartItems, getTotalItems } = useCart();
  const navigate = useNavigate();

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center bg-white ">
        <h1 className="text-5xl font-bold mb-4 text-black">
          Your Cart is Empty
        </h1>
        <p className="text-black mb-6">
          Browse products and add items to your cart.
        </p>
        <Button
          onClick={() => navigate("/products")}
          className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded transition-colors flex items-center justify-center mx-auto"
        >
          Shop Now
        </Button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 bg-white">
      {/* Header */}
      <div className="mb-8 bg-white">
        <h1 className="text-6xl text-black font-bold mb-2">Shopping Cart</h1>
        <p className="text-black text-2xl">{getTotalItems()} items in cart</p>
      </div>

      <div className="bg-white flex flex-col lg:flex-row gap-8">
        {/* Cart Items Section */}
        <div className="flex-1">
          <h2 className="text-3xl font-semibold mb-6 text-black">Cart Items</h2>
          <div className="bg-white text-xl space-y-4 p-6">
            {cartItems.map((item) => (
              <CartItem key={item.product.id} cartItem={item} />
            ))}
          </div>
        </div>

        {/* Order Summary Section */}
        <div className="w-full lg:w-80">
          <CartSummary />
        </div>
      </div>
    </div>
  );
};

export default Cart;
