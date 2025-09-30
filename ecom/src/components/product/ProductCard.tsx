// src/components/product/ProductCard.tsx
import React from "react";
import type { Product } from "../../types";
import type { CartItem } from "../../context/CartContext";
import { useCart } from "../../context/CartContext";
import { ShoppingCart, Heart } from "lucide-react";

interface ProductCardProps {
  product: Product;
  isHero?: boolean;
}

const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isHero = false,
}) => {
  const { addToCart, cartItems, addToWishlist, removeFromWishlist, wishlist } =
    useCart();

  const isInCart = cartItems.some(
    (item: CartItem) => item.product.id === product.id
  );

  const isInWishlist = wishlist.some((item) => item.product.id === product.id);

  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <span
          key={i}
          className={`text-sm ${
            i <= rating ? "text-yellow-400" : "text-gray-300"
          }`}
        >
          ★
        </span>
      );
    }
    return stars;
  };

  return (
    <div className="border border-white rounded-lg p-8 shadow-md hover:shadow-2xl hover:scale-105 transition-all duration-300 bg-white relative min-h-[500px] flex flex-col">
      {/* Wishlist Button */}
      <button
        onClick={() =>
          isInWishlist ? removeFromWishlist(product.id) : addToWishlist(product)
        }
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
      >
        <Heart
          className={`h-7 w-7 ${
            isInWishlist ? "text-red-500 fill-current" : "text-gray-400"
          }`}
        />
      </button>

      <img
        src={product.image}
        alt={product.title}
        className="w-full h-64 object-contain mb-6"
      />
      <h2 className="font-bold text-2xl text-black mb-4">{product.title}</h2>

      {/* Rating */}
      <div className="flex items-center mb-4">
        <div className="flex">
          {renderStars(Math.round(product.rating.rate))}
        </div>
        <span className="ml-2 text-lg text-black">
          ({product.rating.count})
        </span>
      </div>

      <p className="text-green-600 dark:text-green-400 text-xl font-semibold mb-6">
        ${product.price.toFixed(2)}
      </p>
      {isInCart ? (
        <button
          disabled
          className="w-full bg-gray-500 text-white py-4 px-8 rounded-lg font-semibold text-xl mt-auto cursor-not-allowed"
        >
          In Cart
        </button>
      ) : (
        <button
          onClick={() => addToCart(product)}
          className={`w-full flex items-center justify-start ${
            isHero
              ? "bg-white-important text-black-important"
              : "bg-gradient-to-r from-blue-600 to-purple-600 text-white"
          } py-4 px-8 rounded-lg transition-all hover:opacity-90 font-semibold text-xl mt-auto`}
        >
          <ShoppingCart className="mr-2" size={20} />
          Add to Cart
        </button>
      )}
    </div>
  );
};

export default ProductCard;
