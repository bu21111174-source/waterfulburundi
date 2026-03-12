import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4 bg-gradient-to-b from-[#f0faf7] to-white">
      <div className="max-w-md w-full text-center">
        {/* Animation */}
        <div className="w-24 h-24 rounded-full bg-[#1a6b5a]/10 flex items-center justify-center mx-auto mb-6">
          <div className="text-5xl">💧</div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3">주문이 완료되었습니다!</h1>
        <p className="text-gray-600 mb-6 leading-relaxed">
          감사합니다! 구매 금액의 일부가 부룬디 우물 건설 기금에 적립되었습니다.
          <br />
          당신의 작은 선택이 아이들에게 깨끗한 물을 선물합니다.
        </p>

        {/* Impact message */}
        <div className="bg-gradient-to-r from-[#1a6b5a] to-[#1e6fa3] text-white rounded-2xl p-6 mb-8">
          <p className="text-[#a8e6d4] text-sm mb-2">오늘 당신이 만든 변화</p>
          <p className="text-2xl font-bold mb-1">부룬디에 한 발짝 더 가까워졌습니다 🌍</p>
          <p className="text-blue-100 text-sm">우물 완공 시 이메일로 소식을 보내드립니다.</p>
        </div>

        <div className="flex flex-col gap-3">
          <Link
            href="/"
            className="bg-[#1a6b5a] text-white py-3 rounded-xl font-semibold hover:bg-[#134f43] transition-colors"
          >
            홈으로 돌아가기
          </Link>
          <Link
            href="/products"
            className="border border-gray-200 text-gray-700 py-3 rounded-xl font-semibold hover:bg-gray-50 transition-colors"
          >
            쇼핑 계속하기
          </Link>
          <Link
            href="/impact"
            className="text-[#1a6b5a] font-semibold hover:underline text-sm"
          >
            현재 임팩트 현황 보기 →
          </Link>
        </div>
      </div>
    </main>
  );
}
