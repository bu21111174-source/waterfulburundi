import Image from "next/image";
import Link from "next/link";
import { campaignStats } from "@/data/products";

const percent = Math.min(
  Math.round((campaignStats.totalRaised / campaignStats.goalAmount) * 100),
  100
);

const wells = [
  {
    id: 1,
    name: "무소지 마을 우물",
    location: "부룬디 깅고지 주",
    status: "완공",
    completedDate: "2023년 3월",
    beneficiaries: 350,
    depth: "45m",
    image: "https://images.unsplash.com/photo-1594398901394-4e34939a4fd0?w=600&q=80",
    story: "무소지 마을의 350명이 이제 깨끗한 물을 마실 수 있습니다. 학교 출석률이 40% 향상되었습니다.",
  },
  {
    id: 2,
    name: "기타자 마을 우물",
    location: "부룬디 무람비야 주",
    status: "완공",
    completedDate: "2024년 7월",
    beneficiaries: 890,
    depth: "52m",
    image: "https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=600&q=80",
    story: "기타자 마을은 이제 아이들이 학교 대신 물 긷기에 시간을 쓰지 않아도 됩니다.",
  },
  {
    id: 3,
    name: "은작와 마을 우물",
    location: "부룬디 루타나 주",
    status: "진행 중",
    completedDate: null,
    beneficiaries: 620,
    depth: "48m (예정)",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80",
    story: `현재 ${percent}% 달성! 여러분의 구매로 완성해주세요.`,
  },
];

export default function ImpactPage() {
  return (
    <main>
      {/* Header */}
      <section className="bg-gradient-to-br from-[#1a6b5a] to-[#134f43] text-white py-16 px-4 text-center">
        <p className="text-[#a8e6d4] text-sm font-semibold uppercase tracking-widest mb-2">임팩트 현황</p>
        <h1 className="text-4xl font-bold mb-3">숫자로 보는 우리의 변화</h1>
        <p className="text-[#c5f0e4] max-w-xl mx-auto">
          여러분의 구매가 만들어낸 실제 변화를 확인해보세요.
        </p>
      </section>

      {/* Big Numbers */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {[
            { label: "완공된 우물", value: `${campaignStats.wellsCompleted}개`, icon: "🏗️", color: "#1a6b5a" },
            { label: "깨끗한 물 혜택", value: `${campaignStats.beneficiaries.toLocaleString()}명`, icon: "👥", color: "#1e6fa3" },
            { label: "누적 기부금", value: `₩${(campaignStats.totalRaised / 10000).toFixed(0)}만`, icon: "💰", color: "#e8a04a" },
            { label: "후원자", value: `${campaignStats.donors.toLocaleString()}명`, icon: "❤️", color: "#e85454" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-6 text-center shadow-sm">
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold mb-1" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Progress */}
        <div className="bg-gradient-to-r from-[#1a6b5a] to-[#1e6fa3] rounded-3xl p-8 text-white mb-16">
          <h2 className="text-2xl font-bold mb-2">세 번째 우물 달성 현황</h2>
          <p className="text-[#a8e6d4] mb-6">목표 금액의 {percent}%를 달성했습니다!</p>
          <div className="h-4 bg-white/20 rounded-full overflow-hidden mb-3">
            <div
              className="h-full bg-gradient-to-r from-[#e8a04a] to-[#f5c97a] rounded-full"
              style={{ width: `${percent}%` }}
            />
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-[#e8a04a] font-bold">₩{campaignStats.totalRaised.toLocaleString()}</span>
            <span className="text-[#a8e6d4]">목표 ₩{campaignStats.goalAmount.toLocaleString()}</span>
          </div>
        </div>

        {/* Wells */}
        <h2 className="text-2xl font-bold mb-8">우물 건설 현황</h2>
        <div className="space-y-8">
          {wells.map((well) => (
            <div key={well.id} className="bg-white rounded-3xl overflow-hidden shadow-sm flex flex-col md:flex-row">
              <div className="relative h-52 md:h-auto md:w-80 flex-shrink-0">
                <Image src={well.image} alt={well.name} fill className="object-cover" sizes="320px" />
                <div
                  className={`absolute top-4 left-4 text-white text-xs font-bold px-3 py-1 rounded-full ${
                    well.status === "완공" ? "bg-[#1a6b5a]" : "bg-[#e8a04a]"
                  }`}
                >
                  {well.status === "완공" ? "✓ 완공" : "⚙️ 진행 중"}
                </div>
              </div>
              <div className="p-6 flex flex-col justify-center">
                <h3 className="text-xl font-bold text-gray-900 mb-1">{well.name}</h3>
                <p className="text-gray-500 text-sm mb-3">📍 {well.location}</p>
                <p className="text-gray-600 leading-relaxed mb-4">{well.story}</p>
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="bg-[#f0faf7] text-[#1a6b5a] font-medium px-3 py-1 rounded-full">
                    👥 {well.beneficiaries.toLocaleString()}명 혜택
                  </span>
                  <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                    깊이 {well.depth}
                  </span>
                  {well.completedDate && (
                    <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full">
                      {well.completedDate} 완공
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#f5e6c8]/40 py-16 px-4 text-center">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">다음 우물의 주인공이 되어주세요</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          상품 하나를 구매할 때마다 그 수익이 쌓여 부룬디에 새로운 생명의 물이 흐릅니다.
        </p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 bg-[#1a6b5a] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#134f43] transition-colors"
        >
          💧 지금 후원하기
        </Link>
      </section>
    </main>
  );
}
