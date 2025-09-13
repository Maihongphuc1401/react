"use client";
import React from "react";

export default function About() {
  return (
    <section className="px-6 py-10 bg-white text-gray-800">
      <div className="max-w-5xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-blue-600 mb-6">Về Chúng Tôi</h1>
        <p className="text-lg text-gray-600 mb-8">
          Chúng tôi là đội ngũ đam mê thời trang và công nghệ. Mục tiêu là mang đến trải nghiệm mua sắm tuyệt vời và sản phẩm chính hãng cho khách hàng.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Sứ mệnh</h3>
            <p>Đưa sản phẩm chính hãng đến tay người tiêu dùng một cách nhanh chóng, tiện lợi.</p>
          </div>
          <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Tầm nhìn</h3>
            <p>Trở thành nền tảng bán hàng được yêu thích nhất tại Việt Nam và Đông Nam Á.</p>
          </div>
          <div className="p-6 border rounded-lg shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold mb-2">Giá trị cốt lõi</h3>
            <p>Chính trực – Đổi mới – Khách hàng là trung tâm.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
