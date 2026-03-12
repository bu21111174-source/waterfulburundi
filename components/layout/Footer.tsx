import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#1a2e2a] text-gray-300 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-[#1e6fa3] flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M12 2C8.5 6 4 9.5 4 14a8 8 0 0016 0c0-4.5-4.5-8-8-12z" />
                </svg>
              </div>
              <span className="font-bold text-white text-lg">
                Waterful<span className="text-[#e8a04a]">Burundi</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs text-gray-400">
              상품 판매 수익금으로 아프리카 부룬디에 깨끗한 식수 우물을 만듭니다.
              여러분의 작은 소비가 생명을 살립니다.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <span className="text-xs">f</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <span className="text-xs">@</span>
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <span className="text-xs">in</span>
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">탐색</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">홈</Link></li>
              <li><Link href="/products" className="hover:text-white transition-colors">상품 보기</Link></li>
              <li><Link href="/story" className="hover:text-white transition-colors">우리의 스토리</Link></li>
              <li><Link href="/impact" className="hover:text-white transition-colors">임팩트 현황</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-semibold mb-3 text-sm">문의</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span>✉</span>
                <span>hello@waterfulburundi.org</span>
              </li>
              <li className="flex items-center gap-2">
                <span>📍</span>
                <span>서울특별시</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2026 WaterfulBurundi. All rights reserved.</p>
          <p className="flex items-center gap-1">
            <span>💧</span>
            <span>깨끗한 물은 모든 사람의 권리입니다</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
