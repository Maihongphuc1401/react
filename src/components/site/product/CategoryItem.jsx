import React from 'react';
import API_CONFIG from '@/config/api';
import Link from 'next/link';

export default function CategoryItem({ category }) {
  const { categoryName, description } = category.attributes;

  return (
    <div className="flex items-center space-x-5">
      <Link href={`/site/products/category/${category.id}`} >
      <img
        className="size-10 rounded-box"
        src={
          API_CONFIG.IMAGE_URL +
          category.attributes.icon.data.attributes.url
        }
        alt={category.attributes.categoryName}
      />
      <div>
        <div className="text-xs uppercase font-semibold opacity-80">
          {category.attributes.categoryName}
        </div>
      </div>
      </Link>
    </div>
  );
}
