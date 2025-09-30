import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import Input from "../components/ui/Input.tsx";
import Button from "../components/ui/Button.tsx";

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useUser();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { email, password } = formData;

    // Demo login check (replace with real API later)
    if (email === "demo@user.com" && password === "password") {
      login({ id: 1, name: "Demo User", email });
      navigate("/products");
    } else {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen !bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <h2 className="text-5xl font-bold !text-gray-900 dark:text-white mb-2">
            Sign in to your account
          </h2>
          <p className="text-md text-gray-600 dark:text-gray-400">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/register")}
              className="font-medium text-blue-600 hover:text-blue-500 dark:text-blue-400"
            >
              Create new account
            </button>
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="!bg-gray-100 dark:bg-gray-800 p-12 rounded-xl shadow-xl space-y-6"
        >
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <div>
            <label
              htmlFor="email"
              className="block text-md font-medium !text-gray-700 dark:text-gray-300 mb-2"
            >
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              className="w-full !bg-gray-100 !text-gray-900"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium !text-gray-700 dark:text-gray-300 mb-2"
            >
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full !bg-gray-100 !text-gray-900"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember"
                name="remember"
                type="checkbox"
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded dark:bg-gray-700 dark:border-gray-600"
              />
              <label
                htmlFor="remember"
                className="ml-2 block text-sm !text-gray-900 dark:text-gray-300"
              >
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <button
                onClick={() => navigate("/forgot-password")}
                className="font-medium text-blue-900 hover:text-blue-500 dark:text-blue-400"
              >
                Forgot password?
              </button>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-semibold transition-colors"
          >
            Sign in
          </Button>
        </form>
      </div>
    </div>
  );
};

export default Login;
