import React from 'react';
import ProductActions from './ProductActions';
import API_CONFIG from '@/config/api';
import Link from 'next/link'; 

export default function ProductCard({ product }) {
  const { productName, price, description, image } = product.attributes;
  const imageUrl = API_CONFIG.IMAGE_URL + image?.data?.[0]?.attributes?.url;

  return (
    <div className="card bg-white w-full shadow-xl rounded-2xl overflow-hidden transform transition duration-300 hover:shadow-2xl">
      
      <Link href={`/site/products/${product.id}`}>
        <figure className="overflow-hidden">
          <img
            src={imageUrl}
            className="w-full h-52 object-cover hover:scale-105 transition-transform duration-300"
          />
        </figure>
      </Link>

      <div className="card-body p-5">
        <Link href={`/site/products/${product.id}`}>
          <h2 className="card-title text-lg font-semibold text-gray-900">
            {productName}
            <div className="badge badge-secondary text-xs px-2 py-1">NEW</div>
          </h2>
        </Link>
        <p className="text-gray-600 text-sm">
          {description || "Không có mô tả"}
        </p>
        <div className="card-actions flex justify-between mt-3">
          <div className="badge badge-outline px-3 py-1 text-sm text-gray-700 border-gray-400">
            {price.toLocaleString()} VND
          </div>
          <ProductActions />
        </div>
      </div>
    </div>
  );
}
