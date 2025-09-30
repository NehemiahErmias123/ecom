// src/components/cart/CartSummary.tsx
import React from "react";
import { useCart } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import Button from "../ui/Button";

const CartSummary: React.FC = () => {
  const { getSubtotal, getTax, getTotalPrice, clearCart, getTotalItems } =
    useCart();
  const navigate = useNavigate();

  const subtotal = getSubtotal();
  const tax = getTax();
  const total = getTotalPrice();

  return (
    <div className="bg-white rounded-xl shadow-md p-6 border border-gray-200">
      <h2 className="text-xl font-semibold mb-6 text-black">Order Summary</h2>
      <div className="space-y-3 mb-6">
        <p className="flex justify-between text-black">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </p>
        <p className="flex justify-between text-black">
          <span>Tax (10%)</span>
          <span>${tax.toFixed(2)}</span>
        </p>
        <p className="flex justify-between text-lg font-semibold text-black">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </p>
      </div>
      <p className="text-sm text-gray-500 mb-4">Add $50 for free shipping</p>
      <Button
        onClick={() => navigate("/checkout")}
        className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transition-all mb-2"
        disabled={getTotalItems() === 0}
      >
        Proceed to Checkout
      </Button>
      <Button
        onClick={clearCart}
        variant="outline"
        className="w-full border border-gray-300 text-gray-700 hover:bg-gray-50 py-3 rounded-lg font-medium"
      >
        Clear Cart
      </Button>
    </div>
  );
};

export default CartSummary;
