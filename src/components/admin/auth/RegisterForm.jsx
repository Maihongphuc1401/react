import React from "react";

const RegisterForm = () => {
  return (
    <div className="p-4">
      <div className="hero min-h-screen bg-gradient-to-br from-blue-100 via-white to-cyan-100">
        <div className="hero-content flex-col lg:flex-row gap-10">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl font-bold text-blue-800">Tạo tài khoản</h1>
            <p className="py-6 text-blue-600">Vui lòng điền đầy đủ thông tin để đăng ký.</p>
          </div>
          <div className="card bg-white w-full max-w-sm shadow-xl rounded-xl">
            <div className="card-body space-y-4">
              <div>
                <label className="block font-semibold text-blue-700 mb-1">Tên người dùng</label>
                <input
                  type="text"
                  className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Tên hiển thị"
                />
              </div>

              <div>
                <label className="block font-semibold text-blue-700 mb-1">Email</label>
                <input
                  type="email"
                  className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Địa chỉ email"
                />
              </div>

              <div>
                <label className="block font-semibold text-blue-700 mb-1">Mật khẩu</label>
                <input
                  type="password"
                  className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Mật khẩu"
                />
              </div>

              <div>
                <label className="block font-semibold text-blue-700 mb-1">Xác nhận mật khẩu</label>
                <input
                  type="password"
                  className="input input-bordered w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
                  placeholder="Nhập lại mật khẩu"
                />
              </div>

              <button className="btn bg-blue-500 text-white hover:bg-blue-600 transition-all w-full">
                Đăng ký
              </button>

              <div className="text-center text-sm text-blue-600 mt-2">
                Bạn đã có tài khoản? <a href="/login" className="link link-hover font-medium">Đăng nhập</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default RegisterForm;
