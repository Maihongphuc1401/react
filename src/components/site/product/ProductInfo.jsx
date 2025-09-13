import React from 'react';
import ProductActions from './ProductActions';

export default function ProductInfo({ product }) {  
  return (
    <div>
      <div className="card card-dash bg-base-100 w-96">
        <div className="card-body">
          <h2 className="card-title text-4xl text-cyan-600">{product.productName}</h2>
          <div>{product.summary}</div>
          <p>{product.description}</p>
          <p className="text-2xl text-cyan-600">Giá: {product.price}$</p>
          <ProductActions />
        </div>
      </div>
    </div>
  );
}
