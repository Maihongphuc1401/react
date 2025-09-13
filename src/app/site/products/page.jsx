"use client";
import React, { useEffect, useState } from "react";
import { getProducts } from "@/services/productService";
import ProductCard from "@/components/site/product/ProductCard"; // hoặc ProductBox nếu bạn có
import ProductGrid from './../../../components/site/product/ProductGrid';
import FilterBox from './../../../components/site/filters/FilterBox';

export default function Page() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const params = {
        populate: "*",
      };

      try {
        const res = await getProducts(params); // Gửi params vào hàm getProducts
        console.log(res.data);
        setProducts(res.data);
      } catch (error) {
        console.error("Lỗi khi load sản phẩm:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) return <p>Đang tải sản phẩm...</p>;

  return (
    <div>
    <FilterBox />
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-4">
      {products.map((item) => (
        <ProductCard key={item.id} product={item} />
      ))}
    </div>
    </div>
  );
}

