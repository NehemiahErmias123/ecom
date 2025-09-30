// src/pages/Products.tsx
import React, { useEffect, useState, useMemo } from "react";
import type { Product, FilterOptions } from "../types";
import { ApiService } from "../services/api";
import ProductGrid from "../components/product/ProductGrid";
import ProductFilters from "../components/product/ProductFilters";

const Products: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState<FilterOptions>({
    category: "",
    search: "",
    priceMin: 0,
    priceMax: 1000,
    sortBy: "price-asc",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const productsData = await ApiService.getAllProducts();
        const categoriesData = await ApiService.getAllCategories();
        setProducts(productsData);
        setFilteredProducts(productsData);
        setCategories(categoriesData);
      } catch (err) {
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  const filteredProductsMemo = useMemo(() => {
    let filtered = products;

    // Apply filters
    if (filters.category) {
      filtered = filtered.filter((p) => p.category === filters.category);
    }
    if (filters.search) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(filters.search.toLowerCase())
      );
    }
    if (filters.priceMin > 0) {
      filtered = filtered.filter((p) => p.price >= filters.priceMin);
    }
    if (filters.priceMax < 1000) {
      filtered = filtered.filter((p) => p.price <= filters.priceMax);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (filters.sortBy) {
        case "price-asc":
          return a.price - b.price;
        case "price-desc":
          return b.price - a.price;
        case "name-asc":
          return a.title.localeCompare(b.title);
        case "name-desc":
          return b.title.localeCompare(a.title);
        case "rating-desc":
          return b.rating.rate - a.rating.rate;
        default:
          return 0;
      }
    });

    return filtered;
  }, [products, filters]);

  useEffect(() => {
    setFilteredProducts(filteredProductsMemo);
  }, [filteredProductsMemo]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6 !text-black dark:text-white">
        All Products
      </h1>

      {/* Filters */}
      <ProductFilters
        categories={categories}
        onFilterChange={handleFilterChange}
      />

      {/* Product Grid */}
      {loading ? (
        <p className="text-center dark:text-white">Loading products...</p>
      ) : error ? (
        <p className="text-center text-red-500">{error}</p>
      ) : filteredProducts.length === 0 ? (
        <p className="text-center dark:text-white">No products found.</p>
      ) : (
        <ProductGrid products={filteredProducts} />
      )}
    </div>
  );
};

export default Products;
