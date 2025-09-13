import React from 'react';
import ProductCard from './ProductCard';

export default function ProductBox({ products }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 p-4">
      {
        products && products.length > 0 ? (
          products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="col-span-full text-center">Không có sản phẩm nào.</p>
        )
      }
    </div>
  );
}
