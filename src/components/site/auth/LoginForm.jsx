"use client";
import { login, me } from "@/services/authService";
import React, { useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from "next/navigation";

const LoginForm = () => {
  const router = useRouter();
  const [loginData, setLoginData] = useState({
    identifier: "",
    password: "",
    remember: true,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setLoginData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!loginData.identifier || !loginData.password) {
      toast.error("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(loginData.identifier)) {
      toast.error("Email không hợp lệ!");
      return;
    }

    if (loginData.password.length < 6) {
      toast.error("Mật khẩu phải ít nhất 6 ký tự!");
      return;
    }

    try {
      const res = await login(loginData.identifier, loginData.password);
      const { jwt } = res;
    
      localStorage.setItem("jwt", jwt);
      document.cookie = `token=${jwt}; path=/;`; // 🔥 ADD THIS LINE
    
      const userInfo = await me();
      const { username, role } = userInfo;
      const roleName = role?.name || "user";
    
      localStorage.setItem("user", JSON.stringify(userInfo));
      localStorage.setItem("role", roleName);
      document.cookie = `role=${roleName}; path=/;`;
    
      toast.success("Đăng nhập thành công!");
    
      if (roleName === "admin-web") {
        router.push("/admin");
      } else {
        router.push("/site");
      }
    } catch (err) {
      console.error("Lỗi đăng nhập:", err);
      const message = err?.response?.data?.error?.message || "Đăng nhập thất bại!";
      toast.error(message);
    }
    
  };

  const handleRegisterRedirect = () => {
    router.push("register");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-100 via-white to-blue-200 flex items-center justify-center p-4">
      <ToastContainer />
      <div className="bg-white shadow-2xl rounded-2xl flex flex-col lg:flex-row w-full max-w-5xl overflow-hidden">
        <div className="lg:w-1/2 p-10 flex flex-col justify-center bg-gradient-to-br from-cyan-500 to-cyan-700 text-white">
          <h1 className="text-4xl font-bold mb-4">Chào mừng trở lại!</h1>
          <p className="text-lg mb-6">Đăng nhập để trải nghiệm những tiện ích tuyệt vời của chúng tôi.</p>
          <button
            onClick={handleRegisterRedirect}
            className="bg-white text-cyan-700 font-semibold py-2 px-4 rounded-lg shadow hover:bg-cyan-100 transition duration-300"
          >
            Chưa có tài khoản? Đăng ký ngay
          </button>
        </div>

        <div className="lg:w-1/2 p-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block font-semibold text-cyan-700 mb-1">Email</label>
              <input
                type="text"
                className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                placeholder="Nhập email hoặc username"
                name="identifier"
                value={loginData.identifier}
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block font-semibold text-cyan-700 mb-1">Mật khẩu</label>
              <input
                type="password"
                className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                placeholder="Nhập mật khẩu"
                name="password"
                value={loginData.password}
                onChange={handleChange}
              />
            </div>

            <div className="flex justify-between items-center">
              <label className="flex items-center gap-2 text-cyan-700">
                <input
                  type="checkbox"
                  className="checkbox checkbox-sm"
                  name="remember"
                  checked={loginData.remember}
                  onChange={handleChange}
                />
                Nhớ mật khẩu
              </label>
              <a className="link link-hover text-sm text-cyan-600 cursor-pointer">Quên mật khẩu?</a>
            </div>

            <button type="submit" className="btn w-full bg-cyan-500 text-white hover:bg-cyan-600 transition-all">
              Đăng nhập
            </button>
          
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
