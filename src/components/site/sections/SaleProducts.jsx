"use client";
import React, { useEffect, useState } from 'react';
import ProductBox from './../product/ProductBox';
import { getProducts } from '@/services/productService';

export default function SaleProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetchSaleProducts = async () => {
      const params = {
        populate: "*",
        sort: "price:ASC", // hoặc onSale:DESC nếu có
        "pagination[start]": 0,
        "pagination[limit]": 5,
      };
      try {
        const res = await getProducts(params);
        setProducts(res.data || []);
        console.log(res.data);
      } catch (error) {
        console.error("Lỗi khi lấy sản phẩm Sale:", error);
      }
    };

    fetchSaleProducts();
  }, []);

  return (
    <div>
      <h2 className="text-2xl bg-amber-300 text-center mx-5 p-2 rounded-md mb-4">Sale Products</h2>
      <ProductBox products={products} />
    </div>
  );
}
