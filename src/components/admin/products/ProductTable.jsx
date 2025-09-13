import React from "react";
import ProductItem from './ProductItem';
import Pagination from './../../ui/Pagination';

const ProductTable = () => {

  return (
 <div className="p-4 z-50">

      <div className="overflow-x-auto shadow-md">
        <table className="min-w-full text-sm text-left bg-white border border-gray-300">
          <thead className="bg-gray-200 text-gray-800 uppercase text-xs">
            <tr>
              <th className="px-4 py-2 border border-gray-300">STT</th>
              <th className="px-4 py-2 border border-gray-300">Tên sản phẩm</th>
              <th className="px-4 py-2 border border-gray-300">Hình ảnh</th>
              <th className="px-4 py-2 border border-gray-300">Giá</th>
              <th className="px-4 py-2 border border-gray-300">Trạng thái</th>
              <th className="px-4 py-2 border border-gray-300 text-center">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            <ProductItem />
            <ProductItem />
            <ProductItem />
          
          </tbody>
        </table>
  <Pagination/>
      </div>
    </div>
  );

};
export default ProductTable;
