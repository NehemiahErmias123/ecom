// src/pages/Home.tsx
import React, { useEffect, useState, useRef } from "react";
import { Link } from "react-router-dom";
import ProductGrid from "../components/product/ProductGrid";
import ProductCard from "../components/product/ProductCard";
import Button from "../components/ui/Button";
import { ApiService } from "../services/api";
import {
  Shield,
  Truck,
  DollarSign,
  Headphones,
  Mail,
  Check,
} from "lucide-react";
import type { Product } from "../types";

const Home: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [currentFeaturedIndex, setCurrentFeaturedIndex] = useState(0);
  const [email, setEmail] = useState("");
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const productsData = await ApiService.getAllProducts();
        setProducts(productsData.slice(0, 8)); // Limit to first 8 featured products
        // Select first 4 products for hero rotation
        setFeaturedProducts(productsData.slice(0, 4));
      } catch (err) {
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (featuredProducts.length > 0) {
      intervalRef.current = setInterval(() => {
        setCurrentFeaturedIndex(
          (prevIndex) => (prevIndex + 1) % featuredProducts.length
        );
      }, 3000); // Change every 3 seconds

      return () => {
        if (intervalRef.current) {
          clearInterval(intervalRef.current);
        }
      };
    }
  }, [featuredProducts]);

  const currentProduct = featuredProducts[currentFeaturedIndex];

  return (
    <div>
      {/* Hero Section - Full Width */}
      <div className="header-gradient p-12 mb-12 flex flex-col md:flex-row items-center gap-12 min-h-[700px]">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12 w-full">
          {/* Product Card */}
          <div className="flex-1 max-w-lg mx-auto md:mx-0 transition-opacity duration-500 ease-in-out">
            {currentProduct ? (
              <div className="[&_.bg-white]:!bg-transparent [&_.text-black]:!text-white [&_.text-green-600]:!text-white [&_.text-green-400]:!text-white [&_.text-gray-400]:!text-white/70 [&_.text-yellow-400]:!text-yellow-300 [&_.text-gray-300]:!text-white/30 [&_.border-white]:!border-white/20 [&_.rounded-lg]:!rounded-3xl">
                <ProductCard product={currentProduct} isHero={true} />
              </div>
            ) : (
              <div className="w-full h-80 bg-gray-200 rounded-xl animate-pulse"></div>
            )}
          </div>

          {/* Description Text */}
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-6xl font-bold mb-6 text-white">
              Welcome to B-Shop
            </h1>
            <p className="text-2xl text-white mb-8 leading-relaxed">
              Discover amazing products at unbeatable prices with lightning-fast
              delivery and exceptional customer service. Your one-stop shop for
              quality and convenience.
            </p>
            <a
              href="#products"
              className="bg-white hover:bg-gray-100 text-black py-4 px-10 rounded-lg font-semibold transition-colors shadow-lg text-lg"
            >
              Shop Now
            </a>
          </div>
        </div>
      </div>

      {/* Container for other sections */}
      <div className="container mx-auto px-4 py-8">
        {/* Why Choose B-Shop Section */}
        <div className="p-12 mb-20">
          <h2 className="text-6xl font-bold text-center mb-8 text-gray-800">
            Why Choose B-Shop?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Shield className="w-16 h-16 mx-auto mb-4 text-primary-600" />
              <h3 className="text-2xl font-semibold mb-3 text-gray-800">
                Quality Products
              </h3>
              <p className="text-gray-600">
                We offer only the highest quality products from trusted
                manufacturers.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Truck className="w-16 h-16 mx-auto mb-4 text-primary-600" />
              <h3 className="text-2xl font-semibold mb-3 text-gray-800">
                Fast Delivery
              </h3>
              <p className="text-gray-600">
                Lightning-fast shipping to get your orders to you as quickly as
                possible.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <DollarSign className="w-16 h-16 mx-auto mb-4 text-primary-600" />
              <h3 className="text-2xl font-semibold mb-3 text-gray-800">
                Best Prices
              </h3>
              <p className="text-gray-600">
                Competitive pricing with great deals and discounts on all
                products.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center">
              <Headphones className="w-16 h-16 mx-auto mb-4 text-primary-600" />
              <h3 className="text-2xl font-semibold mb-3 text-gray-800">
                Excellent Support
              </h3>
              <p className="text-gray-600">
                Our customer service team is here to help you with any questions
                or concerns.
              </p>
            </div>
          </div>
        </div>

        {/* Featured Products Header */}
        <div className="text-center mb-12 mt-8">
          <h2 className="text-6xl font-bold text-black">Featured Products</h2>
          <p className="text-3xl text-gray-600 mt-4">
            Check our most popular products
          </p>
        </div>

        {/* Product Grid */}
        {loading ? (
          <p className="text-center dark:text-white">Loading products...</p>
        ) : error ? (
          <p className="text-center text-red-500">{error}</p>
        ) : (
          <>
            <ProductGrid products={products} />
            <div className="text-center mt-12">
              <Link to="/products">
                <button className="bg-blue-600 text-white py-4 px-8 rounded-lg transition-colors hover:bg-blue-700 font-semibold text-xl">
                  View All Products
                </button>
              </Link>
            </div>
          </>
        )}
      </div>

      {/* Stay Updated Section - Full Width */}
      <div className="header-gradient text-white py-24">
        <div className="text-center">
          <Mail className="w-20 h-20 mx-auto mb-6" />
          <h2 className="text-7xl font-bold mb-4">Stay Updated</h2>
          <p className="text-3xl text-white/90 max-w-2xl mx-auto leading-relaxed mb-8">
            Get exclusive deals, new product alerts, and insider tips delivered
            to your inbox
          </p>

          {/* Email Subscription Form */}
          <div className="max-w-md mx-auto">
            <form className="flex gap-4 mb-6">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 bg-transparent border-2 border-white/30 rounded-lg text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-white/50"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-blue-50 text-blue-600 font-semibold rounded-lg hover:bg-blue-100 hover:scale-105 transition-all duration-200"
              >
                Subscribe →
              </button>
            </form>
          </div>

          {/* Statistics */}
          <div className="flex justify-between w-full max-w-6xl mx-auto mt-8 text-white">
            <div className="text-center">
              <div className="text-5xl font-bold mb-1">10K+</div>
              <div className="text-2xl">Subscribes</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-1">98%</div>
              <div className="text-2xl">OpenRate</div>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold mb-1">24h</div>
              <div className="text-2xl">Response Time</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
