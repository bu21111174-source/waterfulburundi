"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cart";
import type { Product } from "@/data/products";
import { useState } from "react";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const donationAmount = Math.round((product.price * product.donationPercent) / 100);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group flex flex-col">
      {/* Image */}
      <Link href={`/products/${product.id}`} className="relative block overflow-hidden h-52">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {/* Donation badge */}
        <div className="absolute top-3 left-3 bg-[#1a6b5a] text-white text-xs font-bold px-2 py-1 rounded-full">
          수익 {product.donationPercent}% 기부
        </div>
      </Link>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs text-gray-400 mb-1">{product.category}</p>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-gray-900 hover:text-[#1a6b5a] transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Impact */}
        <div className="bg-[#f0faf7] rounded-lg px-3 py-2 mb-3 text-xs text-[#1a6b5a] font-medium">
          💧 {product.impact}
        </div>

        <div className="mt-auto">
          <div className="flex items-center justify-between mb-3">
            <div>
              <span className="text-xl font-bold text-gray-900">
                ₩{product.price.toLocaleString()}
              </span>
              <p className="text-xs text-[#1a6b5a] font-medium">
                ₩{donationAmount.toLocaleString()} 기부됩니다
              </p>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className={`w-full py-2.5 rounded-xl font-semibold text-sm transition-all ${
              added
                ? "bg-[#1a6b5a] text-white"
                : "bg-gray-900 hover:bg-[#1a6b5a] text-white"
            }`}
          >
            {added ? "✓ 담겼습니다!" : "장바구니 담기"}
          </button>
        </div>
      </div>
    </div>
  );
}
