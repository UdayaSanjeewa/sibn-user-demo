"use client";

import { useEffect } from "react";
import { useParams } from "next/navigation";
import { useProductContext } from "@/context/ProductContext";

export default function SearchResultsPage() {
  const { products, loading, searchProductsByName } = useProductContext();
  const params = useParams();

  const searchTerm = decodeURIComponent(params.searchText as string);

  useEffect(() => {
    if (searchTerm) {
      searchProductsByName(searchTerm);
    }
  }, [searchTerm]);

  if (loading) return <p>Loading...</p>;

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Results for: <span className="text-green-600">{searchTerm}</span></h2>
      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        products.map((p: any) => <div key={p.id}>{p.name}</div>)
      )}
    </div>
  );
}
