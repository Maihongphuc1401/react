"use client";
import React from "react";

export default function Contact() {
  return (
    <section className="px-6 py-10 bg-gray-50 text-gray-800">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-600 mb-6 text-center">Liên Hệ Với Chúng Tôi</h1>
        
        <div className="grid md:grid-cols-2 gap-10">
          <form className="space-y-4">
            <div>
              <label className="block text-sm font-medium">Họ tên</label>
              <input type="text" placeholder="Nhập họ tên..." className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
            </div>
            <div>
              <label className="block text-sm font-medium">Email</label>
              <input type="email" placeholder="you@example.com" className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" />
            </div>
            <div>
              <label className="block text-sm font-medium">Nội dung</label>
              <textarea rows="5" placeholder="Lời nhắn..." className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"></textarea>
            </div>
            <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition">Gửi liên hệ</button>
          </form>

          <div className="flex flex-col justify-center space-y-4">
            <p><strong>📍 Địa chỉ:</strong> 20 Tăng Nhơn Phú, TP. Thủ Đức, TP.HCM</p>
            <p><strong>📞 Điện thoại:</strong> 0924198545</p>
            <p><strong>📧 Email:</strong> phucmai1401@gmail.com</p>
            <iframe
              className="w-full h-60 border rounded"
              src="https://www.google.com/maps/embed?pb=!1m18..."
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Google Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
}
