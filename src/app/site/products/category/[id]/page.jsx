"use client";
import React, { useEffect, useState } from "react";
import ProductGrid from './../../../../../components/site/product/ProductGrid';
import FilterBox from './../../../../../components/site/filters/FilterBox';
import CategoryList from './../../../../../components/site/product/CategoryList';
import { useParams } from 'next/navigation';
import Loading  from '@/components/ui/loading';
import { getProducts } from "@/services/productService";
export default function page() {
    const { id } = useParams();
    const [currentCategory, setCurrentCategory] = useState(id);
 const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  useEffect(() => {
    const fetchProducts = async () => {
      const params = {
        filters: {
          category: {
            id: {
              $eq: id,
            }
          }
        },
        populate: "*",
      };
  
      try {
        setLoading(true);
        const data = await getProducts(params);
        console.log("Fetched products:", data);
        setProducts(data.data || []);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi khi fetch sản phẩm:", error);
        setError("Có lỗi xảy ra...");
        setLoading(false);
      }
    };
  
    fetchProducts();
  }, [id]); // nhớ thêm id vào dependency để load lại khi chuyển danh mục

  if (loading) return <Loading />;

  if (error) return <p className="text-red-500">Có lỗi khi tải danh mục!</p>;



    return (
        <div>
            <div className="flex flex-col md:flex-row gap-2 p-6">

                <div className="w-full md:w-1/4">
                    <CategoryList/>
                </div>
                <div className="w-full md:w-3/4">
                <FilterBox/>
                <ProductGrid products={products} />
                </div>
            </div>
        </div>
    )
}