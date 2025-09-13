"use client";
import React, { useEffect, useState } from "react";
import ProductImage from "./ProductImage";
import ProductInfo from "./ProductInfo";
import RelatedProducts from "./RelatedProducts";
import { getProductById } from "@/services/productService";
import API_CONFIG from '@/config/api';
import Loading from "@/components/ui/loading";
import { useParams } from "next/navigation";

export default function ProductDetail() {
  const { id } = useParams();
  console.log(id);
  const [product, setProduct] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      let params = { populate: "*" };

      try {
        setLoading(true);
        const data = await getProductById(id, params);
        console.log(data);


        setProduct(data.attributes);
        console.log(data);
        setLoading(false);
      } catch (error) {
        setError("Có lỗi xảy ra khi tải sản phẩm.");
        setLoading(false);
        console.log(error);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className="shadow-amber-900 shadow-2xl m-7">
      <div className="flex flex-col md:flex-row gap-2 p-6">
        <div className="w-full md:w-2/5">
          <ProductImage images={product.image.data} />
        </div>
        <div className="w-full md:w-3/5">
          <ProductInfo product={product} />
        </div>
      </div>
      <RelatedProducts />
    </div>
  );
}
