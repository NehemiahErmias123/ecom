import React, { useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import CartSummary from "../components/cart/CartSummary";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";

const Checkout: React.FC = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    city: "",
    zip: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Normally you would process payment here
    console.log("Order submitted:", { formData, cartItems });

    // Clear cart after successful order
    clearCart();

    // Redirect to order success page
    navigate("/order-success");
  };

  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center dark:text-white">
        <h1 className="text-3xl font-bold mb-4">Your cart is empty</h1>
        <p className="text-gray-400 mb-6">
          Add items to your cart before checking out.
        </p>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 flex flex-col lg:flex-row gap-8">
      {/* Checkout Form */}
      <form className="flex-1 space-y-4" onSubmit={handleSubmit}>
        <h2 className="text-2xl font-semibold dark:text-white">
          Shipping Information
        </h2>
        <Input
          label="Full Name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter your full name"
          required
          className="!bg-white !text-black text-lg"
        />
        <Input
          label="Email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
          className="!bg-white !text-black text-lg"
        />
        <Input
          label="Address"
          name="address"
          type="text"
          value={formData.address}
          onChange={handleChange}
          placeholder="Enter your address"
          required
          className="!bg-white !text-black text-lg"
        />
        <Input
          label="City"
          name="city"
          type="text"
          value={formData.city}
          onChange={handleChange}
          placeholder="Enter your city"
          required
          className="!bg-white !text-black text-lg"
        />
        <Input
          label="ZIP Code"
          name="zip"
          type="text"
          value={formData.zip}
          onChange={handleChange}
          placeholder="Enter your ZIP code"
          required
          className="!bg-white !text-black text-lg"
        />

        <h2 className="text-2xl font-semibold mt-6 dark:text-white">
          Payment Information
        </h2>
        <Input
          label="Card Number"
          name="cardNumber"
          type="text"
          value={formData.cardNumber}
          onChange={handleChange}
          placeholder="Enter your card number"
          required
          className="!bg-white !text-black text-lg"
        />
        <div className="flex gap-4">
          <Input
            label="Expiry (MM/YY)"
            name="expiry"
            type="text"
            value={formData.expiry}
            onChange={handleChange}
            placeholder="MM/YY"
            required
            className="!bg-white !text-black text-lg"
          />
          <Input
            label="CVC"
            name="cvc"
            type="text"
            value={formData.cvc}
            onChange={handleChange}
            placeholder="CVC"
            required
            className="!bg-white !text-black text-lg"
          />
        </div>

        <Button type="submit" className="w-full mt-4">
          Place Order
        </Button>
      </form>

      {/* Cart Summary */}
      <div className="w-full lg:w-1/3">
        <CartSummary />
      </div>
    </div>
  );
};

export default Checkout;
