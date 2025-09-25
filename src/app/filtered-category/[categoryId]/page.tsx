"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useProductContext } from "@/context/ProductContext";
import SearchList from "@/ui-core/layouts/SIBN/SearchList";
import CategorySearchList from "@/ui-core/layouts/SIBN/CategorySearchList";

export default function FilteredCategoryProductsPage() {
  // const { products, loading, searchProductsByName, getProductsByCategoryId } = useProductContext();
  const params = useParams();
  const searchTerm = decodeURIComponent(params.categoryId as string);

  // useEffect(() => {
  //   if (searchTerm) {
  //     getProductsByCategoryId(searchTerm);
  //   }
  // }, [searchTerm]);

  return (
        <main className="font-poppins">
            <CategorySearchList searchTerm = {searchTerm}/>
        </main>
  );
}
