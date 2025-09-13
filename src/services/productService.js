// src/services/productService.js
import axiosClient from "@/lib/axiosClient";

export const getProducts = async (params = {}) => {
  try {
    return await axiosClient.get('/products', { params });
  } catch (error) {
    throw error;
  }
};

export const getProductById = async (id, params = {}) => {
  try {
    console.log("asd");
    const response = await axiosClient.get(`/products/${id}`, { params });
    return response.data;  // Đảm bảo trả về dữ liệu chính xác
  } catch (error) {
    throw error;
  }
};
