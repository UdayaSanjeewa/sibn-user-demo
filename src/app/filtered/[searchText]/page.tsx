"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useProductContext } from "@/context/ProductContext";
import SearchList from "@/ui-core/layouts/SIBN/SearchList";

export default function FilteredProductsPage() {
  const { products, loading, searchProductsByName } = useProductContext();
  const params = useParams();
  const searchTerm = decodeURIComponent(params.searchText as string);

  useEffect(() => {
    if (searchTerm) {
      searchProductsByName(searchTerm);
    }
  }, [searchTerm]);

  return (
        <main className="font-poppins">
            <SearchList searchTerm = {searchTerm}/>
        </main>
  );
}
