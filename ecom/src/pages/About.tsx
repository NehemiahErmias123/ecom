import React from "react";
import { Link } from "react-router-dom";
import Button from "../components/ui/Button";
import {
  Users,
  ShoppingBag,
  Globe,
  Clock,
  Heart,
  Shield,
  Zap,
  Truck,
  Lock,
  Headphones,
  RefreshCw,
} from "lucide-react";

const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-r from-blue-600 to-pink-600 text-white py-40 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-6xl md:text-7xl font-bold mb-4">About B-Shop</h1>
          <p className="text-2xl md:text-3xl mb-8 max-w-3xl mx-auto leading-relaxed">
            Your trusted partner in online shopping, delivering quality products
            and exceptional service since 2014.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/products">
              <Button
                size="lg"
                className="!bg-white !text-blue-600 hover:!bg-gray-100 !px-8 !py-4 !text-xl"
              >
                Shop Now
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="border-white text-white hover:bg-white hover:text-blue-600 !px-8 !py-4 !text-xl"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <Users className="mx-auto mb-4 h-16 w-16 text-blue-600" />
              <h3 className="text-4xl md:text-5xl font-bold text-black mb-2">
                50K+
              </h3>
              <p className="text-gray-600 text-base md:text-lg">
                Happy Customers
              </p>
            </div>
            <div>
              <ShoppingBag className="mx-auto mb-4 h-16 w-16 text-blue-600" />
              <h3 className="text-4xl md:text-5xl font-bold text-black mb-2">
                1M+
              </h3>
              <p className="text-gray-600 text-base md:text-lg">
                Products Sold
              </p>
            </div>
            <div>
              <Globe className="mx-auto mb-4 h-16 w-16 text-blue-600" />
              <h3 className="text-4xl md:text-5xl font-bold text-black mb-2">
                50+
              </h3>
              <p className="text-gray-600 text-base md:text-lg">Countries</p>
            </div>
            <div>
              <Clock className="mx-auto mb-4 h-16 w-16 text-blue-600" />
              <h3 className="text-4xl md:text-5xl font-bold text-black mb-2">
                10+
              </h3>
              <p className="text-gray-600 text-base md:text-lg">
                Years Experience
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-24 !bg-gray-100 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Our Story */}
            <div className="!bg-gray-100 dark:bg-gray-700 p-8 rounded-lg">
              <h2 className="text-6xl font-bold !text-gray-900 dark:text-white mb-4">
                Our Story
              </h2>
              <p className="!text-gray-600 dark:text-gray-300 text-xl leading-relaxed">
                B-Shop started as an online store in 2014. What began as a small
                e-commerce project has grown into a global commerce platform
                serving millions of customers across 50+ countries. We're
                building on our core values of transparency, reliability, and
                customer satisfaction while continuing to innovate and expand
                our product range.
              </p>
            </div>
            {/* Our Mission */}
            <div className="bg-gradient-to-r from-blue-600 to-pink-600 text-white p-8 rounded-lg border border-blue-600">
              <h2 className="text-4xl font-bold mb-4">Our Mission</h2>
              <p className="text-xl leading-relaxed mb-6">
                To provide quality products and outstanding customer service.
              </p>
              <h2 className="text-4xl font-bold mb-4">Our Vision</h2>
              <p className="text-lg leading-relaxed">
                To become the world's most customer-centric e-commerce platform,
                making quality products accessible to everyone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16 !bg-white dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-6xl font-bold !text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-2xl !text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Customer First */}
            <div className="!bg-white dark:bg-blue-900/20 p-12 rounded-xl shadow-xl border !border-white dark:border-blue-700 text-center">
              <Heart className="mx-auto mb-12 h-12 w-12 text-blue-600 dark:text-blue-400" />
              <h3 className="text-2xl font-semibold !text-gray-900 dark:text-white mb-2">
                Customer First
              </h3>
              <p className="text-gray-600 dark:text-gray-900 text-md">
                We put your satisfaction at our top priority
              </p>
            </div>
            {/* Trust & Security */}
            <div className="!bg-white dark:bg-blue-900/20 p-12 rounded-xl shadow-xl border !border-white dark:border-blue-700 text-center">
              <Shield className="mx-auto mb-12 h-12 w-12 text-blue-600 dark:text-blue-400" />
              <h3 className="text-2xl font-semibold !text-gray-900 dark:text-white mb-2">
                Trust & Security
              </h3>
              <p className="text-gray-600 dark:text-gray-900 text-md">
                Your data and payments are protected with advanced encryption
              </p>
            </div>
            {/* Innovation */}
            <div className="!bg-white dark:bg-blue-900/20 p-12 rounded-xl shadow-xl border !border-white dark:border-blue-700 text-center">
              <Zap className="mx-auto mb-12 h-12 w-12 text-blue-600 dark:text-blue-400" />
              <h3 className="text-2xl font-semibold !text-gray-900 dark:text-white mb-2">
                Innovation
              </h3>
              <p className="!text-gray-900 dark:text-gray-300 text-md">
                We continuously innovate to bring cutting-edge experiences
              </p>
            </div>
            {/* Global Reach */}
            <div className="!bg-white dark:bg-blue-900/20 p-12 rounded-xl shadow-xl border !border-white dark:border-blue-700 text-center">
              <Globe className="mx-auto mb-12 h-12 w-12 text-blue-600 dark:text-blue-400" />
              <h3 className="text-2xl font-semibold !text-gray-900 dark:text-white mb-2">
                Global Reach
              </h3>
              <p className="!text-gray-900 dark:text-gray-300 text-md">
                Serving localized support worldwide
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-16 !bg-gray-100 dark:bg-gray-800">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-6xl font-bold !text-gray-900 dark:text-white mb-4">
              Why Choose B-Shop
            </h2>
            <p className="text-2xl !text-gray-900 dark:text-gray-300 max-w-2xl mx-auto">
              Discover what makes us the best choice for your shopping needs
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Fast Delivery */}
            <div className="!bg-white dark:bg-gray-700 p-12 rounded-xl shadow-xl text-center">
              <Truck className="mx-auto mb-12 h-12 w-12 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                Fast Delivery
              </h3>
              <p className="!text-gray-900 dark:text-gray-300 text-md">
                Get your orders delivered quickly and reliably to your doorstep
              </p>
            </div>
            {/* Secure Payment */}
            <div className="!bg-white dark:bg-gray-700 p-12 rounded-xl shadow-xl text-center">
              <Lock className="mx-auto mb-12 h-12 w-12 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                Secure Payment
              </h3>
              <p className="!text-gray-900 dark:text-gray-300 text-sm">
                Shop with confidence knowing your payments are protected
              </p>
            </div>
            {/* 24/7 Support */}
            <div className="!bg-white dark:bg-gray-700 p-12 rounded-xl shadow-xl text-center">
              <Headphones className="mx-auto mb-12 h-12 w-12 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                24/7 Support
              </h3>
              <p className="!text-gray-900 dark:text-gray-300 text-md">
                Our customer service team is always here to help you
              </p>
            </div>
            {/* Easy Returns */}
            <div className="!bg-white dark:bg-gray-700 p-12 rounded-xl shadow-xl text-center">
              <RefreshCw className="mx-auto mb-12 h-12 w-12 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold !text-gray-900 dark:text-white mb-2">
                Easy Returns
              </h3>
              <p className="!text-gray-900 dark:text-gray-300 text-md">
                Hassle-free returns and refunds for your peace of mind
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Ready to Start Shopping Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600 to-purple-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-6xl font-bold mb-4">Ready to Start Shopping?</h2>
          <p className="text-2xl mb-8 max-w-2xl mx-auto">
            Join millions of satisfied customers and discover amazing products
            today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link to="/products">
              <Button
                size="lg"
                variant="outline"
                className="border-white !bg-white !text-blue-600 hover:!bg-blue-200"
              >
                Browse Products
              </Button>
            </Link>
            <Link to="/products">
              <Button
                size="lg"
                variant="outline"
                className="border border-white bg-gradient-to-r from-purple-600 to-purple-800 text-white 
           hover:bg-white hover:text-blue-600 hover:from-transparent hover:to-transparent 
           transition-colors duration-300"
              >
                Explore Categories
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
