"use client";
import React, { useEffect, useState } from "react";
import ProductBox from "./ProductBox";
import { getProducts } from "@/services/productService";
import Loading from "@/components/ui/loading";

export default function RelatedProducts({ currentProductId, categoryId }) {
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchRelated = async () => {
      const params = {
        filters: {
          category: {
            id: {
              $eq: categoryId, // Lọc theo danh mục giống sản phẩm hiện tại
            },
          },
          id: {
            $ne: currentProductId, // Loại trừ chính sản phẩm đang xem
          },
        },
        populate: "*",
        pagination: {
          limit: 5, // Giới hạn 5 sản phẩm liên quan
        },
      };

      try {
        setLoading(true);
        const data = await getProducts(params);
        setRelatedProducts(data.data || []);
        setLoading(false);
      } catch (err) {
        console.error("Lỗi khi tải sản phẩm liên quan:", err);
        setError(true);
        setLoading(false);
      }
    };

    if (categoryId) fetchRelated();
  }, [categoryId, currentProductId]);

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500 text-center">Không thể tải sản phẩm liên quan.</p>;

  return (
    <div className="mt-6">
      <h2 className="text-2xl bg-amber-300 text-center mx-5 p-2">Sản phẩm liên quan</h2>
      <ProductBox products={relatedProducts} />
    </div>
  );
}
