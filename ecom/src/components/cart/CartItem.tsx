// src/components/cart/CartItem.tsx
import React from "react";
import { useCart } from "../../context/CartContext";

interface CartItemProps {
  cartItem: {
    product: { id: number; title: string; price: number; image: string };
    quantity: number;
  };
}

const CartItem: React.FC<CartItemProps> = ({ cartItem }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const subtotal = cartItem.product.price * cartItem.quantity;

  return (
    <div className="bg-white rounded-xl shadow-md p-4 border border-gray-200">
      <div className="flex gap-4">
        <div className="bg-white rounded-lg shadow-sm p-1">
          <img
            src={cartItem.product.image}
            alt={cartItem.product.title}
            className="w-16 h-16 object-cover rounded"
          />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-black mb-1">
            {cartItem.product.title}
          </h3>
          <p className="text-lg font-medium text-black mb-3">
            ${cartItem.product.price.toFixed(2)}
          </p>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center border border-gray-300 rounded-md px-2 py-1">
              <button
                onClick={() =>
                  updateQuantity(
                    cartItem.product.id,
                    Math.max(cartItem.quantity - 1, 1)
                  )
                }
                className="px-2 py-1 text-gray-600 hover:text-gray-800"
              >
                -
              </button>
              <span className="mx-2 text-black min-w-[20px] text-center">
                {cartItem.quantity}
              </span>
              <button
                onClick={() =>
                  updateQuantity(cartItem.product.id, cartItem.quantity + 1)
                }
                className="px-2 py-1 text-gray-600 hover:text-gray-800"
              >
                +
              </button>
            </div>
            <p className="text-lg font-medium text-black">
              ${subtotal.toFixed(2)}
            </p>
          </div>
          <button
            onClick={() => removeFromCart(cartItem.product.id)}
            className="text-sm text-red-500 hover:text-red-700"
          >
            Remove
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
