"use client";

import { useEffect } from "react";
import { useProductContext } from "@/context/ProductContext";
import Link from "next/link";

// ✅ Dummy categories
const dummyCategories = [
  { id: "1", name: "Laptops" },
  { id: "2", name: "Smartphones" },
  { id: "3", name: "Headphones" },
  { id: "4", name: "Cameras" },
  { id: "5", name: "Accessories" },
];

function SubNavBar() {
  const { categories, fetchAllCategories, loading } = useProductContext();

  // ✅ Toggle dummy vs API
  const useDummyData = true;

  useEffect(() => {
    if (!useDummyData) {
      fetchAllCategories();
    }
  }, [useDummyData, fetchAllCategories]);

  const categoryList = useDummyData ? dummyCategories : categories;

  return (
    <div className="w-full py-2">
      <div className="flex justify-center space-x-8 text-sm text-gray-600">
        {loading && !useDummyData ? (
          <span>Loading...</span>
        ) : categoryList.length > 0 ? (
          categoryList.map((cat: any) => (
            <Link key={cat.id} href={`/filtered-category/${cat?.id}`}>
              <span className="hover:text-black cursor-pointer">
                {cat.name}
              </span>
            </Link>
          ))
        ) : (
          <span></span>
        )}
      </div>
    </div>
  );
}

export default SubNavBar;
