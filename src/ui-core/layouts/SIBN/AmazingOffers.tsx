"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    bg: "bg-blue-500",
    textColor: "text-black",
    label: "Electronic",
  },
  {
    bg: "bg-green-500",
    textColor: "text-black",
    label: "Fashion",
  },
  {
    bg: "bg-yellow-400",
    textColor: "text-black",
    label: "Home",
  },
];

// ✅ Dummy categories (instead of API/context)
const dummyCategories = [
  {
    id: 1,
    name: "Laptops",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEaFGS7YR1enfvRK4_RAlj0Qtz8q-IvU-GrA&s",
  },
  {
    id: 2,
    name: "Headphones",
    imageUrl:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSzsV5QL9WYCS0xjIO7iatzJbtn-dgVEmK-GQ&s",
  },
  {
    id: 3,
    name: "Smartphones",
    imageUrl:
      "https://m.media-amazon.com/images/I/71bs7yw8FXL._AC_SL1500_.jpg",
  },
];

export default function AmazingOffers() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Use first 3 dummy categories
  const items = dummyCategories.slice(0, 3);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center p-10">
      <div className="relative w-[1444px] h-[296px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            transition={{ duration: 2 }}
            className={`absolute inset-0 flex justify-between px-10 rounded-2xl ${slides[currentIndex].bg}`}
          >
            {/* Left Content */}
            <div
              className={`ml-10 mt-16 text-left ${slides[currentIndex].textColor}`}
            >
              <p className="text-[24px] font-[500]">
                Check Out Today Amazing Offers And Deals
              </p>
              <button className="mt-4 bg-[#010631] text-white hover:text-[#A0B7FE] w-[111px] h-[35px] rounded-[113px] text-[20px] font-[500]">
                {`Let's Go`}
              </button>
            </div>

            {/* Right Circles - Using dummy data */}
            <div className="flex gap-10 items-center mr-10">
              {items.map((item) => (
                <div key={item.id} className="flex flex-col items-center">
                  <div className="w-[162px] h-[162px] rounded-full bg-white overflow-hidden flex items-center justify-center">
                    <img
                      src={item.imageUrl}
                      alt={item.name}
                      className="w-[100px] h-[100px] object-contain"
                    />
                  </div>
                  <p
                    className={`mt-2 text-[24px] font-[500] ${slides[currentIndex].textColor}`}
                  >
                    {item.name}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots Navigation */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-4">
          {slides.map((_, i) => (
            <button
              key={i}
              className={`w-[14px] h-[14px] rounded-full ${
                currentIndex === i ? "bg-black" : "border-[1px] border-black"
              }`}
              onClick={() => setCurrentIndex(i)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
