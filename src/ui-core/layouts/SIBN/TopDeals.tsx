"use client";

import { useProductContext } from "@/context/ProductContext";
import ProductSlider from "@/ui-core/components/organisms/SIBN/ProductSlider";
import { useEffect } from "react";

// ✅ Dummy products in correct shape
const dummyTopDeals = [
  {
    id: 1,
    image: { url: "https://i5.walmartimages.com/seo/SAMSUNG-43-Class-4K-UHD-2160p-LED-Smart-TV-with-HDR-UN43NU6900_6bc36ddb-7764-483f-ace7-9a782539b2a3_1.689af9d79556a2b28d53837a13975eb8.jpeg" },
    title: "4K Smart TV",
    price: "US $499",
  },
  {
    id: 2,
    image: { url: "https://images-cdn.ubuy.co.in/633a87dfd6b53a07f76e0444-ip12-pro-max-unlocked-smartphone-for.jpg" },
    title: "Smartphone Pro",
    price: "US $899",
  },
  {
    id: 3,
    image: { url: "https://i5.walmartimages.com/asr/f7837d96-46a9-4a93-b2ae-7aae9d4a34b7.ee7886a1edadebb5617039a832aef144.jpeg" },
    title: "DSLR Camera",
    price: "US $699",
  },
  {
    id: 4,
    image: { url: "https://lifemobile.lk/wp-content/uploads/2025/08/p41i.jpg" },
    title: "Wireless Earbuds",
    price: "US $149",
  },
  {
    id: 5,
    image: { url: "https://www.ubuy.com.lk/productimg/?image=aHR0cHM6Ly9tLm1lZGlhLWFtYXpvbi5jb20vaW1hZ2VzL0kvNzFBU0FDdWRwZkwuX0FDX1NMMTUwMF8uanBn.jpg" },
    title: "Drone",
    price: "US $999",
  },
  {
    id: 6,
    image: { url: "https://www.sencor.com/getmedia/53d54418-3de4-4fe8-a503-5edb74cac646/35059173.jpg.aspx?width=2100&height=2100&ext=.jpg" },
    title: "Bluetooth Speaker",
    price: "US $59",
  },
  {
    id: 7,
    image: { url: "https://i5.walmartimages.com/seo/HP-15-6-Touch-Screen-Laptop-Intel-Core-i3-8GB-Memory-256GB-SSD-Silver-Notebook-PC_435571a0-a644-4f27-9e39-19e6c16f76c0.74549be46a6830f4a58dcf9502abc982.jpeg" },
    title: "Laptop",
    price: "US $1099",
  },
  {
    id: 8,
    image: { url: "https://images-cdn.ubuy.co.in/633abb10125e6102b8515cc7-razer-huntsman-mini-60-gaming-keyboard.jpg" },
    title: "Gaming Keyboard",
    price: "US $199",
  },
];

export default function TopDeals() {
  const { products, fetchPaginatedProducts } = useProductContext();

  // ✅ Toggle (true = dummy data, false = real API)
  const useDummyData = true;

  useEffect(() => {
    if (!useDummyData) {
      fetchPaginatedProducts(1, 8);
    }
  }, [useDummyData, fetchPaginatedProducts]);

  const sliderProducts = useDummyData
    ? dummyTopDeals
    : products.map((p: any) => ({
        image: { url: p.imageUrls?.[0] || "/placeholder.png" },
        title: p.name,
        price: `US $${p.disPrice || p.price}`,
      }));

  return (
    <div className="relative px-8 py-6">
      <div className="flex w-full ">
        {/* Promo Box */}
        <div className="w-[274px] h-[398px] shrink-0 bg-black text-white rounded-[30px] p-4 ">
          <h2 className="text-[22px] font-[600] pt-6 pl-5">{`Today's Top Deals`}</h2>
          <button className="bg-white text-black mt-3 ml-5 w-[103px] h-[33px] text-[15px] font-[600] rounded-[27px]">
            Shop Now
          </button>
        </div>

        <div className="ml-10 w-4/5">
          <ProductSlider products={sliderProducts} />
        </div>
      </div>
    </div>
  );
}
