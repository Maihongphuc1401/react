import React from "react";
import { FaEye, FaEyeSlash, FaEdit, FaTrash } from "react-icons/fa";

const ProductItem = () => {
  return (
    <tr className="bg-white hover:bg-gray-100 border-b">
      <td className="p-2 border border-gray-300 text-center">1</td>
      <td className="p-2 border border-gray-300">Sản phẩm A</td>
      <td className="p-2 border border-gray-300">
        <img
          src="https://via.placeholder.com/60"
          alt="Product"
          className="w-14 h-14 object-cover"
        />
      </td>
      <td className="p-2 border border-gray-300">100.000đ</td>
      <td className="p-2 border border-gray-300">        <FaEye /> <FaEyeSlash />
      </td>
      <td className="p-2 border border-gray-300">
        <div className="flex items-center justify-center gap-3 text-blue-600">
          <button className="hover:text-yellow-500">
            <FaEdit />
          </button>
          <button className="hover:text-red-600">
            <FaTrash />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ProductItem;
