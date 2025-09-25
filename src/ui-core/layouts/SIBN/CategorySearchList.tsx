"use client";

import React, { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import Image from "next/image";
import { useProductContext } from "@/context/ProductContext";
import Link from "next/link";

// Simulate 5 laptop items using a template object
const laptops = new Array(5).fill({
  name: 'Lenovo ThinkPad P14s Gen 5 Intel Laptop, 14.5" IPS 120Hz, Ultra 7 155H',
  price: "LKR 1285.99",
  sold: "220 SOLD",
  delivery: "2 days left",
  image: "/SIBN/laptop.png", // Image path (should be in /public folder)
});

// Card component for reusable layout box with border and shadow
function Card({
  children,
  className = "",
  path
}: {
  children: React.ReactNode;
  className?: string;
  path:string
}) {
  return (
    <Link href={path} >
    <div className={`border rounded-lg shadow-sm ${className}`}>{children}</div></Link>
  );
}

// CardContent component to wrap the content inside the Card with padding
function CardContent({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`p-4 ${className}`}>{children}</div>;
}

// Reusable Button component with three visual variants
function Button({ children, variant = "default", size = "md" }: any) {
  const base = "rounded px-3 py-1 text-sm font-medium"; // Base style
  const variants: Record<string, string> = {
    default: "bg-black text-white", // Filled button
    outline: "border border-gray-300 text-gray-700", // Outlined button
    ghost: "text-gray-500", // Text-only button
  };
  return (
    <button className={`${base} ${variants[variant] || ""}`}>{children}</button>
  );
}

// Main component rendering the entire Laptop List Page
export default function CategorySearchList({ searchTerm }: { searchTerm: string }) {
  const { products, searchProductsByName, getProductsByCategoryId, getCategoryById, category } = useProductContext();
  const [minPrice, setMinPrice] = React.useState<number | null>(null);
  const [maxPrice, setMaxPrice] = React.useState<number | null>(null);

  useEffect(() => {
    if (searchTerm) {
      getProductsByCategoryId(decodeURIComponent(searchTerm));
      getCategoryById(searchTerm);
    }
  }, []);

  const filteredProducts = products.filter((item: any) => {
  const price = item.price;
  const meetsMin = minPrice === null || price >= minPrice;
  const meetsMax = maxPrice === null || price <= maxPrice;
  return meetsMin && meetsMax;
});


  // console.log(products);
  // console.log(category);

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="ml-5 mx-auto  grid grid-cols-12">
        {/* ===================== Sidebar (Left Column) ===================== */}
        <aside className="col-span-3 w-[300px] border-r-[1px] border-[#C6C4C4] space-y-6">
          {/* Categories filter section */}
          {/* <div>
            <h3 className="font-[700] text-[20px] mb-2">Categories</h3>
            <ul className="space-y-1 text-[16px] font-[400] text-[#656565]">
              <li>All</li>
              <li>Gaming Laptop</li>
              <li>Notebook</li>
            </ul>
          </div> */}

          {/* Price filter section */}
          <div>
            <h3 className="font-semibold text-lg mb-2">Price</h3>
            <div className="flex items-center gap-2 text-sm">
              {/* <input
                type="text"
                placeholder="$ Min"
                className="border-[1px] text-center rounded bg-[#E5E5E5] border-[#B5B5B5] w-[67px] h-[24px]"
              />
              <p className="text-[15px] font-[400]">to</p>
              <input
                type="text"
                placeholder="$ Max"
                className="border-[1px] text-center rounded bg-[#E5E5E5] border-[#B5B5B5] w-[67px] h-[24px]"
              /> */}
              <input
                type="number"
                placeholder="LKR Min"
                className="border-[1px] text-center rounded bg-[#E5E5E5] border-[#B5B5B5] w-[67px] h-[24px]"
                onChange={(e) =>
                  setMinPrice(
                    e.target.value ? parseFloat(e.target.value) : null
                  )
                }
              />
              <p className="text-[15px] font-[400]">to</p>
              <input
                type="number"
                placeholder="LKR Max"
                className="border-[1px] text-center rounded bg-[#E5E5E5] border-[#B5B5B5] w-[67px] h-[24px]"
                onChange={(e) =>
                  setMaxPrice(
                    e.target.value ? parseFloat(e.target.value) : null
                  )
                }
              />
            </div>
          </div>

          {/* Additional filter section */}
          {/* <div>
            <h3 className="font-semibold text-lg mb-2">Other Filters</h3>
            <div className="space-y-2 text-sm text-gray-700">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="" />
                <span className="text-[15px] font-[400]">Sold</span>
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="" />
                <span className="text-[15px] font-[400]">Nearest Item</span>
              </label>
            </div>
          </div> */}
        </aside>

        {/* ===================== Main Content Area (Right Column) ===================== */}
        <main className="col-span-9">
          {/* Top bar showing search results and sorting buttons */}
          <div className="mb-4">
            <span className="text-sm text-gray-600">
              <b>1920+</b> Search result for <b>{category?.name}</b>
            </span>
            {/* Related */}
            <div className="flex gap-2">
              <p className="text-[13px] font-[400]">Related :</p>
              <p className="text-[13px] font-[400] text-[#003FFF]">
                Lenovo yoga <b>Laptop</b>
              </p>
              <p className="text-[13px] font-[400] text-[#003FFF]">
                HP <b>Laptop</b>
              </p>
            </div>
          </div>

          {/* List of laptop cards */}
          <div className="space-y-4">
            {filteredProducts.map((item: any, idx: number) => (
              <Card key={idx} className="flex items-start gap-4 p-4" path={`/product-details/${item.id}`}>
                {/* Product image */}
                {/* <Image
                  width={500}
                  height={500}
                  src={item.image}
                  alt="Laptop"
                  className="w-28 h-28 object-contain"
                /> */}
                <Image
                  width={500}
                  height={500}
                  src={item.imageUrls?.[0]?.url || "/fallback.jpg"} // fallback optional
                  alt={item.name}
                  className="w-28 h-28 object-contain"
                  unoptimized
                />

                {/* Product details: title, price, sold, delivery */}
                <CardContent className="flex-1 p-0">
                  <h2 className="font-medium text-base mb-1 text-gray-900">
                    {item.name}
                  </h2>
                  <p className="text-red-600 font-semibold text-lg">
                    {item.price}
                  </p>
                  <p className="text-sm text-red-500 font-medium mb-1">
                    {item.sold}
                  </p>
                  <p className="text-xs text-gray-600">{item.delivery}</p>
                </CardContent>

                {/* Heart icon (wishlist button) */}
                <button className="text-gray-400">
                  <Heart className="w-5 h-5" />
                </button>
              </Card>
            ))}
          </div>

          {/* ===================== Pagination Buttons ===================== */}
          <div className="flex justify-center mt-6 gap-2">
            {[...Array(9)].map((_, i) => (
              <Button
                key={i}
                variant={i === 2 ? "default" : "outline"} // Page 3 is active
              >
                {i + 1}
              </Button>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
