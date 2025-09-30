// src/services/api.ts
import axios from "axios";
import type { Product } from "../types";

const api = axios.create({
  baseURL: "https://fakestoreapi.com",
});

export class ApiService {
  static async getAllProducts(): Promise<Product[]> {
    try {
      const response = await api.get("/products");
      return response.data;
    } catch (error) {
      console.error("Error fetching products:", error);
      throw new Error("Failed to fetch products");
    }
  }

  static async getProductById(id: number): Promise<Product> {
    try {
      const response = await api.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching product:", error);
      throw new Error("Failed to fetch product");
    }
  }

  // ✅ Add this method
  static async getAllCategories(): Promise<string[]> {
    try {
      const response = await api.get("/products/categories");
      return response.data;
    } catch (error) {
      console.error("Error fetching categories:", error);
      throw new Error("Failed to fetch categories");
    }
  }

  static async getProductsByCategory(category: string): Promise<Product[]> {
    try {
      const response = await api.get(`/products/category/${category}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching category products:", error);
      throw new Error("Failed to fetch category products");
    }
  }

  // Mock login endpoint (since API doesn't have auth)
  static async login(
    email: string,
    password: string
  ): Promise<{ user: any; token: string }> {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Demo credentials check
    if (email === "demo@user.com" && password === "password") {
      return {
        user: { id: 1, name: "Demo User", email },
        token: "demo-token-123",
      };
    } else {
      throw new Error("Invalid credentials");
    }
  }
}
