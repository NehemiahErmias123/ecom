// src/components/layout/Header.tsx
import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import { useCart } from "../../context/CartContext";
import { useUser } from "../../context/UserContext";
import { Sun, Moon, ShoppingCart, Search, Menu, X, User } from "lucide-react";

const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { getTotalItems } = useCart();
  const { user, logout, isLoggedIn } = useUser();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
    }
  };

  return (
    <header className="!bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-200/50 dark:border-gray-700/50">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="text-4xl font-bold text-primary-600 -ml-4">
            B-Shop
          </Link>

          {/* Desktop Navigation and Search */}
          <div className="hidden md:flex items-center justify-between">
            {/* Nav Links */}
            <nav className="flex items-center justify-between">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-2xl !text-blue-600 dark:text-blue-400 font-semibold underline decoration-blue-600 hover:text-3xl hover:no-underline px-8"
                    : "text-2xl !text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:text-3xl transition-colors px-8"
                }
              >
                Home
              </NavLink>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  isActive
                    ? "text-2xl !text-blue-600 dark:text-blue-400 font-semibold underline decoration-blue-600 hover:text-3xl hover:no-underline px-8"
                    : "text-2xl !text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:text-3xl transition-colors px-8"
                }
              >
                Products
              </NavLink>
              <NavLink
                to="/categories"
                className={({ isActive }) =>
                  isActive
                    ? "text-2xl !text-blue-600 dark:text-blue-400 font-semibold underline decoration-blue-600 hover:text-3xl hover:no-underline px-8"
                    : "text-2xl !text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:text-3xl transition-colors px-8"
                }
              >
                Categories
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "text-2xl !text-blue-600 dark:text-blue-400 font-semibold underline decoration-blue-600 hover:text-3xl hover:no-underline px-8"
                    : "text-2xl !text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:text-3xl transition-colors px-8"
                }
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive
                    ? "text-2xl !text-blue-600 dark:text-blue-400 font-semibold underline decoration-blue-600 hover:text-3xl hover:no-underline px-8"
                    : "text-2xl !text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:text-3xl transition-colors px-8"
                }
              >
                Contact
              </NavLink>
            </nav>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="max-w-md">
              <div className="relative w-full">
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white/80 text-black placeholder-gray-500 text-lg"
                />
                <Search className="absolute left-4 top-4 h-6 w-6 text-gray-500" />
              </div>
            </form>

            {/* Right Icons */}
            <div className="flex items-center space-x-8 ml-8">
              <NavLink
                to="/cart"
                className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
              >
                <ShoppingCart className="h-7 w-7 !text-gray-700 dark:text-gray-300" />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1 -right-1 bg-black text-white text-sm w-6 h-6 flex items-center justify-center rounded-full font-bold">
                    {getTotalItems()}
                  </span>
                )}
              </NavLink>

              {/* User Auth */}
              {isLoggedIn ? (
                <div className="flex items-center space-x-2">
                  <button
                    onClick={logout}
                    className="flex items-center space-x-2 !text-gray-700 dark:text-gray-300 hover:text-primary-600 transition-colors p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
                  >
                    <User className="h-7 w-7" />
                    <span className="text-lg hidden sm:block">
                      {user?.name}
                    </span>
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center space-x-2 bg-white dark:bg-gray-800 text-black dark:text-white px-5 py-3 rounded-full font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors text-lg"
                >
                  <User className="h-7 w-7" />
                  <span>Login</span>
                </Link>
              )}

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "light" ? (
                  <Moon className="h-7 w-7 !text-gray-700 dark:text-gray-300" />
                ) : (
                  <Sun className="h-7 w-7 !text-gray-700 dark:text-gray-300" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-700"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-4">
          <form onSubmit={handleSearch} className="flex">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 bg-white/80 text-black placeholder-gray-500 text-base"
              />
              <Search className="absolute left-4 top-3 h-5 w-5 text-gray-500" />
            </div>
          </form>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-gray-300 py-4">
            <nav className="flex flex-col space-y-4">
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "text-primary-600 font-semibold text-xl underline hover:text-2xl hover:no-underline"
                    : "text-gray-700 hover:text-primary-600 hover:text-2xl transition-colors text-xl"
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Home
              </NavLink>
              <NavLink
                to="/products"
                className={({ isActive }) =>
                  isActive
                    ? "text-primary-600 font-semibold text-xl underline hover:text-2xl hover:no-underline"
                    : "text-gray-700 hover:text-primary-600 hover:text-2xl transition-colors text-xl"
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Products
              </NavLink>
              <NavLink
                to="/categories"
                className={({ isActive }) =>
                  isActive
                    ? "text-primary-600 font-semibold text-xl underline hover:text-2xl hover:no-underline"
                    : "text-gray-700 hover:text-primary-600 hover:text-2xl transition-colors text-xl"
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Categories
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  isActive
                    ? "text-primary-600 font-semibold text-xl underline hover:text-2xl hover:no-underline"
                    : "text-gray-700 hover:text-primary-600 hover:text-2xl transition-colors text-xl"
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                About
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  isActive
                    ? "text-primary-600 font-semibold text-xl underline hover:text-2xl hover:no-underline"
                    : "text-gray-700 hover:text-primary-600 hover:text-2xl transition-colors text-xl"
                }
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Contact
              </NavLink>
              <NavLink
                to="/cart"
                className="text-gray-700 hover:text-primary-600 hover:text-2xl transition-colors text-xl"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <div className="flex items-center">
                  <ShoppingCart className="mr-2 h-6 w-6" />
                  Cart
                  {getTotalItems() > 0 && (
                    <span className="ml-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                      {getTotalItems()}
                    </span>
                  )}
                </div>
              </NavLink>

              {/* User Auth Mobile */}
              {isLoggedIn ? (
                <div className="flex items-center space-x-2">
                  <User className="h-6 w-6 text-gray-700" />
                  <span className="text-black text-xl">{user?.name}</span>
                  <button
                    onClick={() => {
                      logout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="text-gray-700 hover:text-primary-600 transition-colors text-xl"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center justify-center space-x-2 bg-white text-black px-4 py-3 rounded-full font-semibold hover:bg-gray-100 transition-colors text-base"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  <User className="h-5 w-5" />
                  <span>Login</span>
                </Link>
              )}

              {/* Theme Toggle Mobile */}
              <button
                onClick={toggleTheme}
                className="flex items-center text-gray-700 hover:text-primary-600 transition-colors text-xl"
              >
                {theme === "light" ? (
                  <Moon className="mr-2 h-6 w-6" />
                ) : (
                  <Sun className="mr-2 h-6 w-6" />
                )}
                {theme === "light" ? "Dark Mode" : "Light Mode"}
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
