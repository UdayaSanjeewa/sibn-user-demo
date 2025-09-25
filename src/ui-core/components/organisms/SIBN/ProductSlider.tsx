"use client";

import { useRef, useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Heart } from "lucide-react";
import Image from "next/image";

type Product = {
  image: {
    url: string;
  };
  title: string;
  price: string;
};

type ProductSliderProps = {
  products: Product[];
};

export default function ProductSlider({ products }: ProductSliderProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (el) {
      setCanScrollLeft(el.scrollLeft > 0);
      setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScroll();
    el.addEventListener("scroll", checkScroll);
    return () => el.removeEventListener("scroll", checkScroll);
  }, []);

  const scrollByAmount = 300;

  const handleScroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollByAmount : scrollByAmount,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="relative w-[1000px]">
      {/* Left Arrow */}
      {canScrollLeft && (
        <button
          onClick={() => handleScroll("left")}
          className="absolute left-2 top-1/2 transform -translate-y-1/2 z-10 bg-white rounded-full shadow p-1"
        >
          <ChevronLeft size={24} />
        </button>
      )}

      {/* Right Arrow */}
      {canScrollRight && (
        <button
          onClick={() => handleScroll("right")}
          className="absolute right-2 top-1/2 transform -translate-y-1/2 z-10 bg-white rounded-full shadow p-1"
        >
          <ChevronRight size={24} />
        </button>
      )}

      {/* Scrollable Products */}
      <div
        ref={scrollRef}
        className="flex overflow-x-hidden gap-5 scrollbar-hide scroll-smooth"
      >
        {products.map((product, index) => (
          <div
            key={index}
            className="w-[305px] h-[413px] shrink-0 bg-white rounded-xl shadow-sm p-3 relative"
          >
            {/* Favorite Icon */}
            <div className="absolute w-[37px] h-[37px] bg-white rounded-full flex items-center justify-center top-2 right-2 shadow">
              <Heart size={24} className="text-black" />
            </div>

            {/* Product Image */}
            <div className="w-[277px] h-[277px] flex items-center justify-center rounded-[30px] bg-[#BAB7B733]/20">
              <Image
                src={product.image.url}
                alt={product.title}
                width={220}
                height={220}
                unoptimized // remove if you configure next.config.js for external images
              />
            </div>

            {/* Title */}
            <p className="text-[18px] font-[300] mt-2 text-gray-800 leading-tight truncate">
              {product.title}
            </p>

            {/* Price */}
            <p className="text-[#3665F3] font-[600] text-[20px] mt-2">
              {product.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
