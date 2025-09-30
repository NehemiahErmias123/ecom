// src/pages/ProductDetail.tsx
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Product } from "../types";
import { ApiService } from "../services/api";
import { useCart } from "../context/CartContext";
import ProductGrid from "../components/product/ProductGrid";

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  const { addToCart } = useCart();

  // Mock image gallery (since API only provides one image)
  const imageGallery = product
    ? [product.image, product.image, product.image, product.image]
    : [];

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        if (!id) return;
        setLoading(true);
        const data = await ApiService.getProductById(Number(id));
        setProduct(data);

        // Fetch related products from the same category
        const related = await ApiService.getProductsByCategory(data.category);
        setRelatedProducts(related.filter((p) => p.id !== data.id));
      } catch (err) {
        setError("Failed to load product.");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity);
    }
  };

  if (loading) return <p className="text-center dark:text-white">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!product) return null;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8 mb-12">
        {/* Image Gallery */}
        <div className="w-full md:w-1/2">
          <div className="mb-4">
            <img
              src={imageGallery[selectedImage]}
              alt={product.title}
              className="w-full h-96 object-contain border rounded-lg"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto">
            {imageGallery.map((image, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={`flex-shrink-0 w-20 h-20 border-2 rounded ${
                  selectedImage === index
                    ? "border-blue-500"
                    : "border-gray-300 dark:border-gray-600"
                }`}
              >
                <img
                  src={image}
                  alt={`${product.title} ${index + 1}`}
                  className="w-full h-full object-contain"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Details */}
        <div className="flex-1">
          <h1 className="text-3xl font-bold mb-4 dark:text-white">
            {product.title}
          </h1>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            {product.description}
          </p>
          <p className="text-xl font-semibold mb-4 dark:text-white">
            ${product.price.toFixed(2)}
          </p>
          <p className="mb-4 dark:text-gray-300">
            Category: {product.category}
          </p>
          <p className="mb-4 dark:text-gray-300">
            Rating: {product.rating.rate} ({product.rating.count} reviews)
          </p>

          {/* Quantity */}
          <div className="flex items-center mb-4 gap-2">
            <button
              onClick={() => setQuantity((prev) => Math.max(prev - 1, 1))}
              className="px-2 py-1 border rounded dark:border-gray-600"
            >
              -
            </button>
            <span>{quantity}</span>
            <button
              onClick={() => setQuantity((prev) => prev + 1)}
              className="px-2 py-1 border rounded dark:border-gray-600"
            >
              +
            </button>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded transition-colors"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Related Products */}
      <div>
        <h2 className="text-2xl font-bold mb-6 dark:text-white">
          Related Products
        </h2>
        <ProductGrid products={relatedProducts.slice(0, 4)} />
      </div>
    </div>
  );
};

export default ProductDetail;
