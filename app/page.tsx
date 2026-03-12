import Image from "next/image";
import Link from "next/link";
import FundingProgress from "@/components/FundingProgress";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts, campaignStats } from "@/data/products";

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1594398901394-4e34939a4fd0?w=1600&q=80"
            alt="아프리카 부룬디 어린이들"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-2 text-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-[#e8a04a] animate-pulse" />
            <span>지금 세 번째 우물을 만드는 중입니다</span>
          </div>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
            당신의 구매가
            <br />
            <span className="text-[#e8a04a]">부룬디에 물을</span>
            <br />
            선물합니다
          </h1>

          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-8 leading-relaxed">
            아프리카 부룬디 어린이들은 매일 몇 km를 걸어 오염된 물을 길어옵니다.
            상품 판매 수익금 전액을 우물 건설에 사용합니다.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/products"
              className="bg-[#e8a04a] hover:bg-[#c8842e] text-white px-8 py-4 rounded-full font-bold text-lg transition-colors shadow-xl"
            >
              💧 지금 후원하기
            </Link>
            <Link
              href="/story"
              className="bg-white/10 backdrop-blur hover:bg-white/20 border border-white/30 text-white px-8 py-4 rounded-full font-semibold text-lg transition-colors"
            >
              우리의 스토리 보기
            </Link>
          </div>

          {/* Quick stats */}
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-center">
            {[
              { label: "완공 우물", value: `${campaignStats.wellsCompleted}개` },
              { label: "혜택받은 사람들", value: `${campaignStats.beneficiaries.toLocaleString()}명` },
              { label: "누적 기부금", value: `₩${(campaignStats.totalRaised / 10000).toFixed(0)}만` },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-[#e8a04a]">{s.value}</div>
                <div className="text-gray-300 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* How it works */}
      <section className="py-16 px-4 bg-[#fafaf8]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-[#1a6b5a] text-sm font-semibold uppercase tracking-widest mb-2">어떻게 작동하나요?</p>
            <h2 className="text-3xl font-bold text-gray-900">구매 → 기부 → 우물 완공</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: "🛍️",
                title: "상품을 구매하세요",
                desc: "마음에 드는 상품을 선택하면 판매 수익의 일부가 자동으로 우물 기금에 적립됩니다.",
              },
              {
                step: "02",
                icon: "💰",
                title: "기부금이 쌓입니다",
                desc: "모든 구매의 기부금이 모여 부룬디 우물 건설 프로젝트에 100% 사용됩니다.",
              },
              {
                step: "03",
                icon: "💧",
                title: "우물이 완공됩니다",
                desc: "목표 금액 달성 시 현지 NGO 파트너와 함께 우물을 건설하고 결과를 공유합니다.",
              },
            ].map((item) => (
              <div key={item.step} className="text-center p-6 rounded-2xl bg-white shadow-sm">
                <div className="text-4xl mb-4">{item.icon}</div>
                <div className="text-[#1a6b5a] font-bold text-sm mb-2">STEP {item.step}</div>
                <h3 className="font-bold text-lg text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Funding Progress */}
      <FundingProgress />

      {/* Featured Products */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <p className="text-[#1a6b5a] text-sm font-semibold uppercase tracking-widest mb-1">추천 상품</p>
              <h2 className="text-3xl font-bold text-gray-900">구매로 변화를 만드세요</h2>
            </div>
            <Link
              href="/products"
              className="hidden md:inline-flex items-center gap-1 text-[#1a6b5a] font-semibold hover:underline"
            >
              전체 보기 →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.slice(0, 6).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link
              href="/products"
              className="inline-flex items-center gap-1 text-[#1a6b5a] font-semibold hover:underline"
            >
              전체 상품 보기 →
            </Link>
          </div>
        </div>
      </section>

      {/* Story Teaser */}
      <section className="py-16 px-4 bg-[#f5e6c8]/30">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="relative h-80 md:h-96 rounded-3xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=800&q=80"
              alt="부룬디 아이들"
              fill
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-[#e8a04a] text-sm font-semibold uppercase tracking-widest mb-3">우리의 이야기</p>
            <h2 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">
              5살 소녀 아나가<br />물을 길으러 가는 길
            </h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              부룬디의 무소지 마을에서 아나는 매일 새벽 4시에 일어납니다.
              오염된 강까지 왕복 8km를 걷는 게 그녀의 하루 시작입니다.
              그 물로 요리하고, 씻고, 마십니다.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              2023년, 우리가 만든 첫 번째 우물이 아나의 마을에 생겼습니다.
              이제 아나는 학교에 갑니다.
            </p>
            <Link
              href="/story"
              className="inline-flex items-center gap-2 bg-[#1a6b5a] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#134f43] transition-colors"
            >
              전체 이야기 읽기 →
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 px-4 bg-[#1e6fa3] text-white text-center">
        <div className="max-w-2xl mx-auto">
          <div className="text-5xl mb-4">💧</div>
          <h2 className="text-3xl font-bold mb-4">오늘 당신의 구매가<br />누군가의 생명을 구합니다</h2>
          <p className="text-blue-100 mb-8">
            상품 하나를 구매할 때마다 그 수익의 일부가 부룬디 우물 건설 기금으로 적립됩니다.
          </p>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-white text-[#1e6fa3] px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-50 transition-colors"
          >
            상품 둘러보기
          </Link>
        </div>
      </section>
    </main>
  );
}
