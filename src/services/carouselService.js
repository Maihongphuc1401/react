import axios from "axios";
import API_CONFIG from "@/config/api";

// Dùng đúng endpoint /carousels để lấy dữ liệu ảnh carousel
const carouselService = {
  getAll: async () => {
    try {
      const response = await axios.get(`${API_CONFIG.BASE_URL}/carousels`, {
        params: {
          populate: "*", // Lấy cả ảnh, title, mô tả nếu có
        },
      });
      return response.data;
    } catch (error) {
      console.error("Lỗi khi fetch carousel:", error);
      throw error;
    }
  },
};

export default carouselService;
