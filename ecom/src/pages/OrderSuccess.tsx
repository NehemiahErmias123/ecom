import React from "react";
import { Link } from "react-router-dom";

const OrderSuccess: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-16 text-center dark:text-white">
      <h1 className="text-4xl font-bold mb-4">Thank You for Your Order!</h1>
      <p className="text-gray-600 dark:text-gray-300 mb-8">
        Your order has been successfully placed. You will receive an email
        confirmation shortly.
      </p>
      <Link
        to="/products"
        className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded transition-colors"
      >
        Continue Shopping
      </Link>
    </div>
  );
};

export default OrderSuccess;
