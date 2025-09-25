"use client";

import { useEffect } from "react";
import { useProductContext } from "@/context/ProductContext";

// ✅ Dummy data
const dummyTopSelling = [
  {
    id: 1,
    name: "Wireless Mouse",
    imageUrl: "https://lifemobile.lk/wp-content/uploads/2025/07/90372.jpg",
  },
  {
    id: 2,
    name: "Gaming Keyboard",
    imageUrl: "https://images-cdn.ubuy.co.in/633abb10125e6102b8515cc7-razer-huntsman-mini-60-gaming-keyboard.jpg",
  },
  {
    id: 3,
    name: "Smartwatch",
    imageUrl: "https://lifemobile.lk/wp-content/uploads/2022/05/Xiaomi-Haylou-RS4-Plus-Smartwatch-9.jpg",
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9cYWSaBNIhOPF2gguIun1olGtIYrHAlOO7w&s",
  },
  {
    id: 5,
    name: "Tablet",
    imageUrl: "https://m.media-amazon.com/images/I/71Mt4JAZQtL._AC_SL1500_.jpg",
  },
  {
    id: 6,
    name: "Drone",
    imageUrl: "https://www.ubuy.com.lk/productimg/?image=aHR0cHM6Ly9tLm1lZGlhLWFtYXpvbi5jb20vaW1hZ2VzL0kvNzFBU0FDdWRwZkwuX0FDX1NMMTUwMF8uanBn.jpg",
  },
];

export default function TopSelling() {
  const { categories, fetchAllCategories, loading } = useProductContext();

  // ✅ Toggle (true = dummy data, false = real API)
  const useDummyData = true;

  useEffect(() => {
    if (!useDummyData) {
      fetchAllCategories();
    }
  }, [useDummyData, fetchAllCategories]);

  const topSellingItems = useDummyData
    ? dummyTopSelling
    : categories.slice(0, 6);

  return (
    <div className="w-full mt-5 mb-10">
      {/* Title */}
      <h2 className="text-[27px] ml-16 font-[600] mb-6">Top Selling On SIBN</h2>

      {loading && !useDummyData ? (
        <p className="text-center">Loading...</p>
      ) : (
        <div className="flex justify-around flex-wrap gap-6 px-4">
          {topSellingItems.map((item: any) => (
            <div key={item.id} className="flex flex-col items-center">
              {/* Image */}
              <div className="w-[162px] h-[162px] rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="w-[100px] h-[100px] object-contain"
                />
              </div>
              {/* Item name */}
              <p className="mt-2 text-sm font-medium text-black">{item.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
