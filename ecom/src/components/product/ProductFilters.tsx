// src/components/product/ProductFilters.tsx
import React, { useState, useEffect } from "react";
import type { FilterOptions } from "../../types";

interface ProductFiltersProps {
  categories: string[];
  onFilterChange: (filters: FilterOptions) => void;
}

const ProductFilters: React.FC<ProductFiltersProps> = ({
  categories,
  onFilterChange,
}) => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [priceMin, setPriceMin] = useState(0);
  const [priceMax, setPriceMax] = useState(1000);
  const [sortBy, setSortBy] = useState<
    "price-asc" | "price-desc" | "name-asc" | "name-desc" | "rating-desc"
  >("price-asc");

  useEffect(() => {
    onFilterChange({ category, search, priceMin, priceMax, sortBy });
  }, [category, search, priceMin, priceMax, sortBy]);

  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setPriceMin(0);
    setPriceMax(1000);
    setSortBy("price-asc");
  };

  return (
    <div className="product-filters flex flex-col gap-4 mb-10 lg:grid lg:grid-cols-5 lg:gap-6 items-stretch">
      {/* Search Input */}
      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-4 py-3 border rounded h-12 bg-transparent text-lg text-black dark:bg-transparent dark:text-black"
      />

      {/* Category Select */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        className="px-4 py-3 border rounded h-12 bg-white text-lg text-black dark:bg-white dark:text-black"
      >
        <option value="">All Categories</option>
        {categories.map((cat) => (
          <option key={cat} value={cat}>
            {cat}
          </option>
        ))}
      </select>

      {/* Sort Select */}
      <select
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
        className="px-4 py-3 border rounded h-12 bg-white text-lg !text-black dark:bg-white dark:text-black"
      >
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="name-asc">Name: A to Z</option>
        <option value="name-desc">Name: Z to A</option>
        <option value="rating-desc">Rating: High to Low</option>
      </select>

      {/* Price Range */}
      <div className="flex gap-1 items-center h-12 justify-center">
        <input
          type="number"
          placeholder="Min"
          value={priceMin}
          onChange={(e) => setPriceMin(Number(e.target.value) || 0)}
          className="px-2 py-2 border rounded w-20 bg-transparent text-sm text-black dark:bg-transparent dark:text-black"
          min="0"
        />
        <span className="text-black text-sm self-center">-</span>
        <input
          type="number"
          placeholder="Max"
          value={priceMax}
          onChange={(e) => setPriceMax(Number(e.target.value) || 1000)}
          className="px-2 py-2 border rounded w-20 bg-transparent text-sm text-black dark:bg-transparent dark:text-black"
          min="0"
        />
      </div>

      {/* Clear Filters Button */}
      <button
        onClick={clearFilters}
        className="px-4 py-3 bg-black !text-white rounded h-12 hover:bg-white hover:!text-black active:bg-white active:!text-black dark:bg-white dark:!text-black dark:hover:bg-black dark:hover:!text-white dark:active:bg-black dark:active:!text-white transition-colors text-lg"
      >
        Clear Filters
      </button>
    </div>
  );
};

export default ProductFilters;
