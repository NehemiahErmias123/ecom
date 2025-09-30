import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import {
  ShoppingBag,
  Shirt,
  Phone,
  Laptop,
  BookOpen,
  Music,
} from "lucide-react";

const categories = [
  { name: "Clothing", icon: Shirt, path: "/products?category=clothing" },
  { name: "Electronics", icon: Phone, path: "/products?category=electronics" },
  { name: "Computers", icon: Laptop, path: "/products?category=computers" },
  { name: "Books", icon: BookOpen, path: "/products?category=books" },
  { name: "Music", icon: Music, path: "/products?category=music" },
];

const Categories: React.FC = () => {
  return (
    <div className="min-h-screen !bg-white dark:bg-gray-800 py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold !text-gray-900 dark:text-white mb-4">
            Shop by Category
          </h1>
          <p className="text-xl !text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover our wide range of products organized by category. Find
            exactly what you're looking for.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                to={category.path}
                className="group !bg-white dark:bg-gray-800 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow p-12 text-center border !border-white dark:border-gray-700 hover:border-blue-500"
              >
                <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 dark:group-hover:bg-blue-800 transition-colors">
                  <Icon className="w-8 h-8 text-blue-600 dark:text-blue-400 group-hover:text-blue-700 dark:group-hover:text-blue-300" />
                </div>
                <h3 className="text-3xl font-semibold !text-gray-900 dark:text-white mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-600 !dark:text-gray-300 text-md">
                  Explore our collection of {category.name.toLowerCase()}
                </p>
              </Link>
            );
          })}
        </div>

        {/* Can't Find Section */}
        <div className="mt-12 bg-gradient-to-r from-purple-600 to-purple-800 text-white rounded-lg p-12 text-center">
          <h2 className="text-4xl font-bold mb-2">
            Can't find what you're looking for?
          </h2>
          <p className="text-xl mb-6">
            Browse our products or discover something new
          </p>
          <div className="flex justify-center">
            <Link to="/products">
              <Button
                variant="outline"
                size="lg"
                className="!bg-white border-white text-blue-600  hover:!bg-blue-200"
              >
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Categories;
