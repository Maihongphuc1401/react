import React from "react";

const ProductForm = () => {
  return (
    <div className="p-4">
      <form className="max-w-2xl mx-auto p-4 bg-white shadow rounded" method="POST" action="/products/save">
        <h2 className="text-xl font-bold mb-4">Thêm Sản phẩm</h2>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Tên sản phẩm</label>
          <input type="text" name="product_name" className="w-full border px-3 py-2 rounded" required />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Mô tả</label>
          <textarea name="description" className="w-full border px-3 py-2 rounded" rows="3"></textarea>
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Giá</label>
          <input type="number" name="price" className="w-full border px-3 py-2 rounded" required />
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Trạng thái</label>
          <select name="status" className="w-full border px-3 py-2 rounded">
            <option value="active">Hiển thị</option>
            <option value="inactive">Ẩn</option>
          </select>
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Tính năng nổi bật</label>
          <textarea name="feature" className="w-full border px-3 py-2 rounded" rows="2"></textarea>
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Thành phần</label>
          <textarea name="ingredient" className="w-full border px-3 py-2 rounded" rows="2"></textarea>
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Hướng dẫn sử dụng</label>
          <textarea name="instruction" className="w-full border px-3 py-2 rounded" rows="3"></textarea>
        </div>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Tóm tắt</label>
          <input type="text" name="summary" className="w-full border px-3 py-2 rounded" />
        </div>

        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
          Lưu sản phẩm
        </button>
      </form>
    </div>
  );
};

export default ProductForm;
