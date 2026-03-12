import { campaignStats } from "@/data/products";

export default function FundingProgress() {
  const percent = Math.min(
    Math.round((campaignStats.totalRaised / campaignStats.goalAmount) * 100),
    100
  );

  return (
    <section className="bg-gradient-to-br from-[#1a6b5a] to-[#134f43] text-white py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-[#a8e6d4] text-sm font-semibold uppercase tracking-widest mb-2">현재 캠페인 진행 상황</p>
          <h2 className="text-3xl md:text-4xl font-bold">세 번째 우물을 향해</h2>
          <p className="text-[#c5f0e4] mt-2">함께라면 더 빠르게 도달할 수 있습니다</p>
        </div>

        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span className="font-semibold text-[#e8a04a]">
              ₩{campaignStats.totalRaised.toLocaleString()}
            </span>
            <span className="text-[#a8e6d4]">
              목표 ₩{campaignStats.goalAmount.toLocaleString()}
            </span>
          </div>
          <div className="h-5 bg-white/20 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#e8a04a] to-[#f5c97a] rounded-full transition-all duration-1000"
              style={{ width: `${percent}%` }}
            />
          </div>
          <p className="text-center text-2xl font-bold mt-2 text-[#e8a04a]">{percent}% 달성</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: "완공된 우물", value: `${campaignStats.wellsCompleted}개`, icon: "🏗️" },
            { label: "진행 중 우물", value: `${campaignStats.wellsInProgress}개`, icon: "⚙️" },
            { label: "혜택 받는 사람", value: `${campaignStats.beneficiaries.toLocaleString()}명`, icon: "👥" },
            { label: "누적 후원자", value: `${campaignStats.donors.toLocaleString()}명`, icon: "💝" },
          ].map((stat) => (
            <div key={stat.label} className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur">
              <div className="text-3xl mb-1">{stat.icon}</div>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-[#a8e6d4] text-xs mt-1">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="/products"
            className="inline-flex items-center gap-2 bg-[#e8a04a] hover:bg-[#c8842e] text-white px-8 py-3 rounded-full font-bold text-lg transition-colors shadow-lg"
          >
            💧 상품 구매로 우물 만들기
          </a>
        </div>
      </div>
    </section>
  );
}
