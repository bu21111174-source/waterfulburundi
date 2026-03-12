"use client";

import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/lib/store/cart";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalDonation } = useCartStore();
  const price = totalPrice();
  const donation = totalDonation();

  if (items.length === 0) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
        <div className="text-6xl mb-4">🛒</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">장바구니가 비어있습니다</h1>
        <p className="text-gray-500 mb-8">상품을 담아 부룬디 우물 건설에 함께해주세요!</p>
        <Link
          href="/products"
          className="bg-[#1a6b5a] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#134f43] transition-colors"
        >
          상품 둘러보기
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">장바구니</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Items */}
        <div className="lg:col-span-2 space-y-4">
          {items.map(({ product, quantity }) => {
            const itemDonation = Math.round((product.price * product.donationPercent) / 100) * quantity;
            return (
              <div key={product.id} className="bg-white rounded-2xl p-4 shadow-sm flex gap-4">
                <div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <Image src={product.image} alt={product.name} fill className="object-cover" sizes="80px" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 line-clamp-2 text-sm">{product.name}</h3>
                  <p className="text-[#1a6b5a] text-xs mt-0.5">💧 ₩{itemDonation.toLocaleString()} 기부</p>
                  <div className="flex items-center gap-3 mt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600"
                      >−</button>
                      <span className="w-8 text-center text-sm font-semibold">{quantity}</span>
                      <button
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-gray-50 text-gray-600"
                      >+</button>
                    </div>
                    <button
                      onClick={() => removeItem(product.id)}
                      className="text-xs text-red-400 hover:text-red-600"
                    >삭제</button>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-gray-900">₩{(product.price * quantity).toLocaleString()}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
            <h2 className="font-bold text-lg mb-4">주문 요약</h2>

            <div className="space-y-3 text-sm mb-4">
              <div className="flex justify-between">
                <span className="text-gray-600">상품 합계</span>
                <span>₩{price.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">배송비</span>
                <span className="text-[#1a6b5a] font-medium">무료</span>
              </div>
            </div>

            <div className="bg-[#f0faf7] rounded-xl p-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-[#1a6b5a] font-semibold text-sm">💧 기부되는 금액</span>
                <span className="text-[#1a6b5a] font-bold text-lg">₩{donation.toLocaleString()}</span>
              </div>
              <p className="text-xs text-[#1a6b5a]/70 mt-1">이 금액이 부룬디 우물 건설에 사용됩니다</p>
            </div>

            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between font-bold text-lg">
                <span>결제 금액</span>
                <span>₩{price.toLocaleString()}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="w-full block text-center bg-[#1a6b5a] hover:bg-[#134f43] text-white py-4 rounded-xl font-bold transition-colors"
            >
              결제하기
            </Link>

            <Link
              href="/products"
              className="w-full block text-center text-gray-500 hover:text-gray-700 text-sm mt-3"
            >
              쇼핑 계속하기
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
