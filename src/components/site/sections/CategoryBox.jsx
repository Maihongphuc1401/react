"use client";
import React, { useEffect, useState } from "react";
import { getCategories } from '@/services/categoryService'; 
import Loading from "@/components/ui/loading";
import CategoryLargeItem from "./CategorylargeItem";

export default function CategoryBox() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      const params = {
        populate: "*",
        fields: ["categoryName", "description"],
      };

      try {
        setLoading(true);
        const data = await getCategories(params);
        console.log("Fetched categories:", data);
        setCategories(data.data || []);
        setLoading(false);
      } catch (error) {
        console.error("Lỗi khi fetch danh mục:", error);
        setError("Có lỗi xảy ra...");
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500">Có lỗi khi tải danh mục!</p>;

  return (
    
    <ul className="flex gap-16 p-4 m-5 bg-base-100 rounded-box shadow-md">

      {categories.length > 0 ? (
        categories.map((cat) => (
          <li className="list-row" key={cat.id}>
            <CategoryLargeItem category={cat} />
          </li>
        ))
      ) : (
        <p className="p-4 text-sm text-gray-400">No categories found.</p>
      )}
    </ul>

  );
}
