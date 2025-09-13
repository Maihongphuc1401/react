"use client";
import React, { useEffect, useState } from "react";
import { getProducts } from "@/services/productService";
import ProductBox from "@/components/site/product/ProductBox";

export default function BestSellerProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const params = {
        sort: "sold:DESC",
        "pagination[start]": 0,
        "pagination[limit]": 5,
        populate: "*", // Thêm nếu cần ảnh, thông tin đầy đủ
      };
      try {
        const res = await getProducts(params);
        setProducts(res.data || []);
      } catch (error) {
        console.error("Lỗi khi fetch sản phẩm bán chạy:", error);
      }
    };
    fetch();
  }, []);
  

  return ( 
  <div>
    <h2 className='text-2xl bg-amber-300 text-center mx-5'>Betseller</h2>
    <ProductBox products={products} /> 
    </div>);
}
