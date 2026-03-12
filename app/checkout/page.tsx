"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store/cart";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice, totalDonation, clearCart } = useCartStore();
  const price = totalPrice();
  const donation = totalDonation();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    addressDetail: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate payment
    await new Promise((r) => setTimeout(r, 1500));
    clearCart();
    router.push("/checkout/success");
  };

  if (items.length === 0) {
    router.push("/cart");
    return null;
  }

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">결제하기</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-4">배송 정보</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">이름 *</label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a6b5a]"
                  placeholder="홍길동"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">이메일 *</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a6b5a]"
                  placeholder="example@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">연락처 *</label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a6b5a]"
                  placeholder="010-0000-0000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">주소 *</label>
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a6b5a]"
                  placeholder="서울특별시 강남구..."
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">상세 주소</label>
                <input
                  type="text"
                  value={form.addressDetail}
                  onChange={(e) => setForm({ ...form, addressDetail: e.target.value })}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#1a6b5a]"
                  placeholder="아파트 동/호수"
                />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-4">결제 수단 (테스트)</h2>
            <div className="border-2 border-[#1a6b5a] rounded-xl p-4 flex items-center gap-3">
              <div className="w-5 h-5 rounded-full border-2 border-[#1a6b5a] flex items-center justify-center">
                <div className="w-3 h-3 rounded-full bg-[#1a6b5a]" />
              </div>
              <span className="font-medium text-sm">가상 결제 (테스트용)</span>
            </div>
            <p className="text-xs text-gray-400 mt-2">* 실제 결제가 발생하지 않는 테스트 환경입니다.</p>
          </div>
        </div>

        {/* Summary */}
        <div>
          <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
            <h2 className="font-bold text-lg mb-4">주문 요약</h2>

            <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
              {items.map(({ product, quantity }) => (
                <div key={product.id} className="flex justify-between text-sm">
                  <span className="text-gray-600 line-clamp-1 flex-1">{product.name} x{quantity}</span>
                  <span className="font-medium ml-2">₩{(product.price * quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>

            <div className="bg-[#f0faf7] rounded-xl p-3 mb-4">
              <div className="flex justify-between items-center">
                <span className="text-[#1a6b5a] font-semibold text-sm">💧 기부금액</span>
                <span className="text-[#1a6b5a] font-bold">₩{donation.toLocaleString()}</span>
              </div>
            </div>

            <div className="border-t border-gray-100 pt-4 mb-6">
              <div className="flex justify-between font-bold text-lg">
                <span>총 결제금액</span>
                <span>₩{price.toLocaleString()}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#1a6b5a] hover:bg-[#134f43] disabled:opacity-60 text-white py-4 rounded-xl font-bold transition-colors"
            >
              {submitting ? "결제 처리 중..." : `₩${price.toLocaleString()} 결제하기`}
            </button>
          </div>
        </div>
      </form>
    </main>
  );
}
