"use client";
import React, { useEffect, useState } from "react";
import { getCategories } from '@/services/categoryService';
import CategoryItem from './CategoryItem';
import Loading from "@/components/ui/loading";

export default function CategoryList() {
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
        setLoading(false); // nhớ set lại loading
      }
    };

    fetchCategories();
  }, []);

  if (loading) return <Loading />;
  if (error) return <p className="text-red-500">Có lỗi khi tải danh mục!</p>;

  return (
    
    <ul className="list bg-base-100 rounded-box shadow-md">
      <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
        All categories
      </li>

      {categories.length > 0 ? (
        categories.map((cat) => (
          <li className="list-row" key={cat.id}>
            <CategoryItem category={cat} />
          </li>
        ))
      ) : (
        <p className="p-4 text-sm text-gray-400">No categories found.</p>
      )}
    </ul>

  );
}
