"use client";

import { useProductContext } from "@/context/ProductContext";
import RecentlyViewItemsSlider from "@/ui-core/components/organisms/SIBN/RecentlyViewItemsSlider";
import { useEffect } from "react";

// ✅ Dummy data
const dummyRecentlyViewed = [
  {
    id: 1,
    title: "Lenovo ThinkPad P14s Gen 5 Intel Laptop, 14.5” IPS 120Hz",
    price: "US $1,285.99",
    image: { url: "https://p4-ofp.static.pub//fes/cms/2024/05/02/s0gyehwmcoajrvlzxe6y5m0xt3pjmf087366.png" },
  },
  {
    id: 2,
    title: "Apple MacBook Pro 14 M3",
    price: "US $1,899.00",
    image: { url: "https://www.notebookcheck.net/fileadmin/Notebooks/Apple/MacBook_Pro_14_2023_M3_Max/IMG_1008.JPG" },
  },
  {
    id: 3,
    title: "Sony WH-1000XM5 Headphones",
    price: "US $349.99",
    image: { url: "https://i5.walmartimages.com/seo/Open-Box-Sony-WH-1000XM5-Wireless-Over-Ear-Noise-Canceling-Headphones-Silver_4d0c03d8-1d6f-4d8d-859a-546897c2d0df.d5a1926ad3e2af7b07b184cdf4cd7151.jpeg" },
  },
  {
    id: 4,
    title: "Samsung Galaxy S24 Ultra",
    price: "US $1,199.00",
    image: { url: "https://i5.walmartimages.com/seo/Samsung-Galaxy-S24-Ultra-256GB-US-Version-Unlocked-Android-Smartphone-with-200MP-Camera-8K-Video-Long-Battery-Titanium-Violet_94a2d8dd-e979-46ae-a8e3-9784020753fb.2027d7fcec4b54f556adb89698730e31.jpeg" },
  },
  {
    id: 5,
    title: "Canon EOS R50 Camera",
    price: "US $799.00",
    image: { url: "https://s3-ap-southeast-1.amazonaws.com/media.cameralk.com/13205/1675814425_1748812.jpg" },
  },
  {
    id: 6,
    title: "iPad Pro 12.9” M2",
    price: "US $1,099.00",
    image: { url: "https://xmobile.lk/wp-content/uploads/2024/05/1-9.png" },
  },
  {
    id: 7,
    title: "DJI Mini 3 Pro Drone",
    price: "US $999.00",
    image: { url: "https://images-cdn.ubuy.com.sa/65acb00e5cd5e00aaa7778cc-dji-mini-3-pro-5-5.jpg" },
  },
  {
    id: 8,
    title: "Logitech MX Master 3S Mouse",
    price: "US $129.00",
    image: { url: "https://www.ubuy.com.lk/productimg/?image=aHR0cHM6Ly9tLm1lZGlhLWFtYXpvbi5jb20vaW1hZ2VzL0kvNjFuaTN0MXJ5UUwuX0FDX1NMMTUwMF8uanBn.jpg" },
  },
];

export default function RecentlyViewItems() {
  const { products, fetchPaginatedProducts } = useProductContext();

  // ✅ Toggle (true = dummy data, false = real API)
  const useDummyData = true;

  useEffect(() => {
    if (!useDummyData) {
      fetchPaginatedProducts(1, 8); // Fetch 8 recently viewed
    }
  }, [useDummyData, fetchPaginatedProducts]);

  const sliderProducts = useDummyData
    ? dummyRecentlyViewed
    : products.map((p: any) => ({
        image: { url: p.imageUrls?.[0] || "/placeholder.png" },
        title: p.name,
        price: `US $${p.disPrice || p.price}`,
      }));

  return (
    <div className="p-10">
      <div className="flex justify-between mb-5">
        <p className="text-[27px] font-[800]">Recently Viewed Items</p>
        <p className="text-[27px] font-[500] underline">See all</p>
      </div>

      <RecentlyViewItemsSlider products={sliderProducts} />
    </div>
  );
}
