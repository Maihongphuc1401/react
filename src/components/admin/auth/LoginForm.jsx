import React from "react";

const LoginForm = () => {
  return (
    <div className="p-4">
      <div className="hero min-h-screen bg-gradient-to-br from-cyan-100 via-white to-blue-200">
        <div className="hero-content flex-col lg:flex-row-reverse gap-10">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-bold text-cyan-800">Đăng nhập ngay!</h1>
            <p className="py-6 text-cyan-600">Chào mừng bạn quay lại, hãy đăng nhập để tiếp tục.</p>
          </div>
          <div className="card bg-white w-full max-w-sm shadow-xl rounded-xl">
            <div className="card-body space-y-4">
              <div>
                <label className="block font-semibold text-cyan-700 mb-1">Email</label>
                <input
                  type="email"
                  className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  placeholder="Nhập email của bạn"
                />
              </div>

              <div>
                <label className="block font-semibold text-cyan-700 mb-1">Mật khẩu</label>
                <input
                  type="password"
                  className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-cyan-400"
                  placeholder="Nhập mật khẩu"
                />
              </div>

              <div className="text-right">
                <a className="link link-hover text-sm text-cyan-600">Quên mật khẩu?</a>
              </div>

              <button className="btn bg-cyan-500 text-white hover:bg-cyan-600 transition-all">
                Đăng nhập
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
