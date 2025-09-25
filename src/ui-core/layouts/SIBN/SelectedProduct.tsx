"use client";

import Image from "next/image";
import { Heart } from "lucide-react";
import React from "react";

type Product = {
  id: string;
  name: string;
  price: number;
  disPrice: string;
  discount: number;
  description: string;
  imageUrls: { id: string; url: string }[];
};

type Seller = {
  name: string;
  email: string;
  location: string;
  reviews: { author: string; rating: number; text: string }[];
};

type SelectedProductProps = {
  product: Product;
  related: Product; // Not used here yet
  seller: Seller;
};

export default function SelectedProduct({
  product,
  category
  // related,
  // seller,
}: any) {
  

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8 mt-5">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Left Side - Images */}
        <div className="flex gap-4">
          <div className="space-y-2 flex flex-col justify-between">
            {/* small images */}
            {product?.imageUrls?.map((img: any, i: number) => (
              <Image
                key={img.id}
                src={img.url}
                alt={`thumbnail-${i}`}
                width={100}
                height={100}
                className="rounded border w-[105px] h-[105px] object-cover"
                unoptimized
              />
            ))}
          </div>
          {/* large image */}
          <Image
            src={product.imageUrls[0]?.url || "/placeholder.png"}
            alt={product.name}
            width={508}
            height={508}
            className="rounded-lg border w-[400px] h-[400px] object-cover"
            unoptimized
          />
        </div>

        {/* Right Side - Product Info */}
        <div className="flex-1 space-y-3">
          {/* Category name placeholder */}
          <div className="text-[13px] w-fit px-4 py-1 flex items-center justify-center text-white bg-[#45BC49] font-[600] rounded">
            <p>Category : {category?.name}</p>
          </div>

          {/* Product Title */}
          <h2 className="text-[36px] font-[400] leading-tight">
            {product.name}
          </h2>

          {/* Price */}
          <div className="text-[36px] font-[600] text-[#00AB06]">
            ${parseFloat(product.disPrice).toFixed(2)}
          </div>

          {/* Original price and discount */}
          <div className="text-[20px] font-[400] text-[#929292]">
            List price:{" "}
            <span className="line-through">${product.price.toFixed(2)}</span>
            {product.discount > 0 && (
              <span className="text-[#F00] ml-2">
                ({product.discount}% off)
              </span>
            )}
          </div>

          {/* Quantity */}
          <div className="mt-4 flex items-center gap-2">
            <label className="block text-[16px] font-[400]">Quantity:</label>
            <input
              type="number"
              defaultValue={1}
              className="border-[1px] text-center rounded-[24px] w-[76px] h-[29px] bg-[#F2F0F0] border-[#ACACAC]"
            />
          </div>

          {/* Actions */}
          <div className="flex gap-3 mt-4">
            <div className="w-[59px] h-[59px] border-[1px] border-[#00AB06] bg-white rounded-full flex items-center justify-center">
              <Heart size={28} className="text-[#00AB06]" />
            </div>
            <button className="bg-white w-[173px] h-[59px] border text-center rounded-[42px] border-[#00AB06] text-[#169A05] font-[600] text-[20px]">
              Add to Cart
            </button>
            <button className="bg-[#00AB06] w-[173px] h-[59px] border text-center rounded-[42px] text-white font-[600] text-[20px]">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Description */}
      <div>
        <h3 className="text-[24px] font-semibold mb-2">Product Description</h3>
        <p className="text-[16px] text-gray-700">{product.description}</p>
      </div>

      {/* Seller Info (Optional) */}
      <div className="mt-8">
        <h3 className="text-[20px] font-semibold">Seller Information</h3>
        <p className="text-[16px] mt-1">Name: {product.sellerId}</p>
        <p className="text-[16px]">Email: {product.sellerId}</p>
        <p className="text-[16px]">Location: {product.sellerId}</p>
      </div>
    </div>
  );
}
