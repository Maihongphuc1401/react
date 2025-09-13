"use client";
import React, { useEffect, useState } from "react";
import { getProducts } from "@/services/productService";
import ProductBox from "@/components/site/product/ProductBox";

export default function NaturalProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const fetch = async () => {
      const params = {
        "pagination[start]": 0,
        "pagination[limit]": 5,
        populate: "*",
        filters: {
          tag: {
            $contains: "natural",
          },
        },
      };
      const res = await getProducts(params);
      setProducts(res.data || []);
    };
    fetch();
  }, []);

  return ( <div><h2 className='text-2xl bg-amber-300 text-center mx-5'>Natural Products</h2>
     <ProductBox products={products} />
     </div> );
}

