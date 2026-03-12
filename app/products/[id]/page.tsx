"use client";

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { use, useState } from "react";
import { getProduct, products } from "@/data/products";
import { useCartStore } from "@/lib/store/cart";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const product = getProduct(id);
  if (!product) notFound();

  const addItem = useCartStore((s) => s.addItem);
  const [added, setAdded] = useState(false);

  const donationAmount = Math.round((product.price * product.donationPercent) / 100);
  const related = products.filter((p) => p.id !== id).slice(0, 3);

  const handleAdd = () => {
    addItem(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <Link href="/products" className="inline-flex items-center gap-1 text-gray-500 hover:text-gray-700 text-sm mb-8">
        ← 상품 목록으로
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        {/* Image */}
        <div className="relative h-96 md:h-[500px] rounded-3xl overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div className="absolute top-4 left-4 bg-[#1a6b5a] text-white text-sm font-bold px-3 py-1 rounded-full">
            수익 {product.donationPercent}% 기부
          </div>
        </div>

        {/* Info */}
        <div className="flex flex-col">
          <p className="text-sm text-gray-400 mb-2">{product.category}</p>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>

          {/* Impact card */}
          <div className="bg-gradient-to-r from-[#f0faf7] to-[#e8f7f2] border border-[#1a6b5a]/20 rounded-2xl p-4 mb-6">
            <p className="text-[#1a6b5a] font-bold text-sm mb-1">💧 이 상품의 임팩트</p>
            <p className="text-[#1a6b5a] font-semibold">{product.impact}</p>
          </div>

          <p className="text-gray-600 leading-relaxed mb-6">{product.description}</p>

          <div className="mb-8">
            <div className="text-4xl font-bold text-gray-900 mb-1">
              ₩{product.price.toLocaleString()}
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="bg-[#e8a04a]/20 text-[#c8842e] font-semibold px-2 py-0.5 rounded">
                ₩{donationAmount.toLocaleString()} 기부
              </span>
              <span className="text-gray-500">이 금액이 우물 건설에 사용됩니다</span>
            </div>
          </div>

          {/* Donation breakdown */}
          <div className="bg-gray-50 rounded-xl p-4 mb-6">
            <p className="text-sm font-semibold text-gray-700 mb-3">수익금 사용 내역</p>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">우물 건설 기금</span>
                <span className="font-semibold text-[#1a6b5a]">{product.donationPercent}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#1a6b5a] to-[#2a9478]"
                  style={{ width: `${product.donationPercent}%` }}
                />
              </div>
            </div>
          </div>

          <button
            onClick={handleAdd}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all ${
              added
                ? "bg-[#1a6b5a] text-white"
                : "bg-gray-900 hover:bg-[#1a6b5a] text-white"
            }`}
          >
            {added ? "✓ 장바구니에 담겼습니다!" : "장바구니에 담기 💧"}
          </button>

          <p className="text-center text-xs text-gray-400 mt-3">
            재고 {product.stock}개 남음 · 무료배송
          </p>
        </div>
      </div>

      {/* Related products */}
      <div>
        <h2 className="text-2xl font-bold mb-6">다른 상품도 둘러보세요</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {related.map((p) => {
            const amt = Math.round((p.price * p.donationPercent) / 100);
            return (
              <Link key={p.id} href={`/products/${p.id}`} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all">
                <div className="relative h-40 overflow-hidden">
                  <Image src={p.image} alt={p.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="33vw" />
                </div>
                <div className="p-4">
                  <p className="font-semibold text-sm text-gray-900 mb-1 line-clamp-2">{p.name}</p>
                  <p className="text-[#1a6b5a] text-xs">₩{amt.toLocaleString()} 기부</p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </main>
  );
}
