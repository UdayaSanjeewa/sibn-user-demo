"use client";

import { useEffect, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import { CiUser } from "react-icons/ci";
import { PiShoppingCart } from "react-icons/pi";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useProductContext } from "@/context/ProductContext";

// ✅ Dummy categories
const dummyCategories = [
  { id: "1", name: "Laptops" },
  { id: "2", name: "Smartphones" },
  { id: "3", name: "Headphones" },
  { id: "4", name: "Cameras" },
  { id: "5", name: "Accessories" },
];

export default function NavBar({ count = 1 }) {
  const { categories, fetchAllCategories } = useProductContext();
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState("All Categories");
  const [searchText, setSearchText] = useState("");

  const router = useRouter();

  // ✅ Toggle dummy vs API
  const useDummyData = true;

  useEffect(() => {
    if (!useDummyData) {
      fetchAllCategories();
    }
  }, [useDummyData, fetchAllCategories]);

  const categoryList = useDummyData ? dummyCategories : categories;

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      const trimmed = searchText.trim();
      if (trimmed === "") {
        alert("Please enter a valid search term.");
        return;
      }
      router.push(`/filtered/${encodeURIComponent(trimmed)}`);
    }
  };

  return (
    <div className="flex items-center justify-between px-10 py-6 mr-10">
      {/* Logo */}
      <Link href={"/"}>
        <div className="flex items-center h-[44px]">
          <Image
            src="/SIBN/logo.png"
            alt="SIBN Logo"
            width={80}
            height={50}
            className="h-[44px]"
          />
          <p className="text-[32px] font-[600] ml-[-15px]">SIBN</p>
        </div>
      </Link>

      {/* Search Bar with Dropdown */}
      <div className="flex">
        <div className="relative w-[662px]">
          <div className="flex items-center h-[44px] w-full rounded-full border border-gray-300 overflow-hidden shadow-sm">
            <div className="px-4 text-black">
              <Search size={20} />
            </div>

            <input
              type="text"
              placeholder="Search Anything You Want"
              className="flex-1 text-sm outline-none py-2 pr-4 bg-transparent"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              onKeyDown={handleKeyDown}
            />

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="flex items-center px-4 w-40 text-sm text-black bg-white border-l border-gray-300 h-full whitespace-nowrap"
            >
              {selected}
              <ChevronDown className="ml-1 w-4 h-4" />
            </button>
          </div>

          <AnimatePresence>
            {isOpen && (
              <motion.ul
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.2 }}
                className="absolute right-0 z-10 mt-2 w-40 bg-white border border-gray-200 rounded-md shadow-md overflow-hidden"
              >
                {categoryList.map((cat: any, idx: number) => (
                  <li
                    key={idx}
                    onClick={() => {
                      setSelected(cat.name);
                      setIsOpen(false);
                      router.push(`/filtered-category/${cat.id}`);
                    }}
                    className="px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                  >
                    {cat.name}
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Search Button */}
        <button
          onClick={() => {
            const trimmed = searchText.trim();
            if (trimmed === "") {
              alert("Please enter a valid search term.");
              return;
            }
            router.push(`/filtered/${encodeURIComponent(trimmed)}`);
          }}
          className="bg-[#1EBF08] ml-10 text-white font-[500] text-[18px] w-[125px] h-[44px] rounded-[24px]"
        >
          Search
        </button>
      </div>

      {/* Profile and Cart */}
      <div className="flex">
        <div className="flex items-center space-x-2 cursor-pointer ml-10">
          <CiUser className="w-[33px] h-[33px] text-[#404040]" />
          <div className="leading-tight">
            <p className="text-[12px] font-[500] text-[#404040]">Hi, Dev</p>
            <p className="text-[14px] font-[700] text-black">Account</p>
          </div>
        </div>

        <div className="relative flex items-center space-x-2 cursor-pointer ml-10">
          <PiShoppingCart className="w-[33px] h-[33px] text-black" />
          <div>
            {count > 0 && (
              <span className="text-[10px] mt-1 text-white bg-black rounded-full w-[14px] h-[14px] flex items-center justify-center">
                {count}
              </span>
            )}
            <span className="text-[14px] font-[500] text-black">Cart</span>
          </div>
        </div>
      </div>
    </div>
  );
}
