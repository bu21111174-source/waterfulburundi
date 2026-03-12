import Image from "next/image";
import Link from "next/link";

export default function StoryPage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative h-72 md:h-96 flex items-end">
        <div className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1509099836639-18ba1795216d?w=1400&q=80"
            alt="부룬디 아이들"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 pb-10 w-full">
          <p className="text-[#e8a04a] text-sm font-semibold uppercase tracking-widest mb-2">우리의 이야기</p>
          <h1 className="text-4xl font-bold text-white">물이 없다는 것은<br />삶이 없다는 것입니다</h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-16 space-y-16">
        {/* Origin story */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-2xl font-bold mb-4">왜 부룬디인가요?</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              부룬디는 세계에서 가장 가난한 나라 중 하나입니다. 인구의 절반 이상이 안전한 식수에 접근하지 못하고 있으며,
              매년 수천 명의 어린이가 오염된 물로 인한 질병으로 목숨을 잃습니다.
            </p>
            <p className="text-gray-600 leading-relaxed">
              2023년, 설립자 김민준은 부룬디 자원봉사 중 8살 소녀 아나를 만났습니다.
              아나는 매일 새벽 4시에 일어나 8km 떨어진 강가까지 물을 길으러 갑니다.
              그 물은 흙탕물이었지만, 그것이 그들이 가진 전부였습니다.
            </p>
          </div>
          <div className="relative h-72 rounded-3xl overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80"
              alt="부룬디 마을"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* The idea */}
        <div className="bg-[#f0faf7] rounded-3xl p-8 md:p-12">
          <h2 className="text-2xl font-bold mb-4 text-[#1a6b5a]">아이디어의 시작</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            &quot;우물 하나가 온 마을을 바꿉니다. 우물 하나면 아이들이 학교에 갈 수 있고,
            여성들이 일을 할 수 있고, 질병이 사라집니다.&quot;
          </p>
          <p className="text-gray-600 leading-relaxed">
            한국에 돌아온 민준은 생각했습니다. 사람들이 일상에서 자연스럽게 기부에 참여할 방법은 없을까?
            그래서 WaterfulBurundi가 탄생했습니다 — 상품을 구매하면 수익의 일부가 자동으로
            우물 건설 기금이 되는 소셜 커머스.
          </p>
        </div>

        {/* Timeline */}
        <div>
          <h2 className="text-2xl font-bold mb-8">지금까지의 여정</h2>
          <div className="space-y-8">
            {[
              {
                year: "2023.03",
                title: "첫 번째 우물 완공",
                desc: "무소지 마을에 첫 번째 우물이 완공되었습니다. 350명이 깨끗한 물에 접근할 수 있게 되었습니다.",
                color: "#1a6b5a",
              },
              {
                year: "2024.07",
                title: "두 번째 우물 완공",
                desc: "기타자 마을에 두 번째 우물이 설치되었습니다. 890명이 추가로 혜택을 받고 있습니다.",
                color: "#1e6fa3",
              },
              {
                year: "2026 현재",
                title: "세 번째 우물 진행 중",
                desc: "현재 49.8%를 달성했습니다. 여러분의 구매로 세 번째 우물을 완성해주세요!",
                color: "#e8a04a",
              },
            ].map((item) => (
              <div key={item.year} className="flex gap-6">
                <div className="flex flex-col items-center">
                  <div
                    className="w-4 h-4 rounded-full flex-shrink-0 mt-1"
                    style={{ backgroundColor: item.color }}
                  />
                  <div className="w-0.5 flex-1 mt-2" style={{ backgroundColor: item.color + "40" }} />
                </div>
                <div className="pb-8">
                  <p className="text-sm font-bold mb-1" style={{ color: item.color }}>{item.year}</p>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center py-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-[#1a6b5a] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#134f43] transition-colors"
          >
            💧 함께 우물을 만들어요
          </Link>
        </div>
      </section>
    </main>
  );
}
