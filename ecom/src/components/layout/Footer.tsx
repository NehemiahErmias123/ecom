// src/components/layout/Footer.tsx
import React from "react";
import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-24 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold mb-4 text-3xl">Shop</h3>
          <ul className="space-y-2 text-lg">
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                All Products
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                Electronics
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                Clothing
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                Books
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4 text-3xl">Support</h3>
          <ul className="space-y-2 text-lg">
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                Shipping Info
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                Returns
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4 text-3xl">Company</h3>
          <ul className="space-y-2 text-lg">
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                Careers
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4 text-3xl">Legal</h3>
          <ul className="space-y-2 text-lg">
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/" className="hover:text-blue-400 transition-colors">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p className="text-3xl text-white/90 leading-relaxed">
              Get the latest news and updates
            </p>
            <form className="flex mt-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-6 py-3 bg-gray-800 border border-gray-600 rounded-l-md text-white placeholder-gray-400 focus:outline-none flex-1 text-lg"
              />
              <button className="bg-blue-600 text-white px-8 py-3 rounded-r-md hover:bg-blue-700 transition-colors text-lg font-semibold">
                Subscribe
              </button>
            </form>
          </div>
          <div className="text-center md:text-right">
            <p className="text-lg">&copy; 2024 B-Shop. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
