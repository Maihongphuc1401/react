"use client";
import { register } from "@/services/authService";
import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useRouter } from 'next/navigation';

export default function RegisterForm () {
  const router=useRouter();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: '',
    agree: true,
  });
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    console.log("name:",name,"value:",value);
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };
  const validate = () => {
    const { username, email, password, confirmPassword, agree } = formData;
    const errors = [];
  
    if (!username || !email || !password || !confirmPassword) {
      errors.push('Vui lòng nhập đầy đủ thông tin');
    }
  
    if (!/\S+@\S+\.\S+/.test(email)) {
      errors.push('Email không hợp lệ');
    }
  
    if (password.length < 6) {
      errors.push('Mật khẩu phải ít nhất 6 ký tự');
    }
  
    if (password !== confirmPassword) {
      errors.push('Mật khẩu không khớp');
    }
  
    if (!agree) {
      errors.push('Bạn phải đồng ý với điều khoản');
    }
  
    return errors.length > 0 ? errors : null;
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      toast.error(error.join('.'));
    } else {
      try {
        await register(formData.username, formData.email, formData.password);
        toast.success('Đăng ký thành công!');
        router.push('login');
      } catch (err) {
        toast.error(err.message || 'Đăng ký thất bại');
      }
    }
  };
  return (
    <div className="p-4">
      <ToastContainer/>
      <div className="hero min-h-screen bg-gradient-to-br from-cyan-100 via-white to-blue-200">
        <div className="hero-content flex-col lg:flex-row gap-10">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-bold text-cyan-800">Tạo tài khoản mới</h1>
            <p className="py-6 text-cyan-600">Chào mừng bạn đến với nền tảng của chúng tôi. Hãy đăng ký để bắt đầu.</p>
          </div>
          <form onSubmit={handleSubmit}>
          <div className="card bg-white w-full max-w-sm shadow-xl rounded-xl">
            <div className="card-body space-y-4">
              <div>
                <label className="block font-semibold text-cyan-700 mb-1">Username</label>
                <input
                onChange={handleChange}
                  name="username"
                  type="text"
                  className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  placeholder="Nhập họ tên của bạn"
                  value={formData.username}
                />
              </div>

              <div>
                <label className="block font-semibold text-cyan-700 mb-1">Email</label>
                <input
                onChange={handleChange}
                name="email"
                  type="email"
                  className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  placeholder="Nhập email của bạn"
                  value={formData.email}
                />
              </div>

              <div>
                <label className="block font-semibold text-cyan-700 mb-1">Mật khẩu</label>
                <input
                onChange={handleChange}
                name="password"
                  type="password"
                  className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  placeholder="Tạo mật khẩu"
                  value={formData.password}
                />
              </div>

              <div>
                <label className="block font-semibold text-cyan-700 mb-1">Xác nhận mật khẩu</label>
                <input
                onChange={handleChange}
                name="confirmPassword"
                  type="password"
                  className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  placeholder="Nhập lại mật khẩu"
                  value={formData.confirmPassword}
                />
              </div>
              <div>
                <label className="fieldset-label text-teal-900">
                  <input onChange={handleChange} type="checkbox" name="agree" className="checkbox" checked={formData.agree}/>
                  I agree to the terms and conditions
                  </label>
              </div>

              <button className="btn bg-cyan-500 text-white hover:bg-cyan-600 transition-all">
                Đăng ký
              </button>

              <div className="text-sm text-center text-cyan-600">
                Đã có tài khoản? <a className="link link-hover font-semibold">Đăng nhập</a>
              </div>
            </div>
          </div>
          </form>
        </div>
      </div>
    </div>
  );
};
