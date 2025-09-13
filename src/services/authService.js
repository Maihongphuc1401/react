import axiosClient from "@/lib/axiosClient";

// API login

export const login = async (identifier, password) => {
  try {
    const response = await axiosClient.post('/auth/local', {
      identifier,
      password
    });
    console.log("res:",response);
    return response;
  } catch (error) {
    console.error("Chi tiết lỗi:", {
      status: error.response?.status,
      data: error.response?.data,
      message: error.message,
    });
    throw error;
  }
};
export const register = async (username, email, password) => {
  try {
    return await axiosClient.post("/auth/local/register", { username, email, password });
  } catch (error) {
    throw error;
  }
};
// API lấy user đang đăng nhập (lấy luôn role)
export const me = async () => {
  try {
    const response = await axiosClient.get("/users/me?populate=role");
    return response;
  } catch (error) {
    throw error;
  }
};

