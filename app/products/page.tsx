import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function ProductsPage() {
  const categories = ["전체", ...Array.from(new Set(products.map((p) => p.category)))];

  return (
    <main className="min-h-screen">
      {/* Banner */}
      <section className="bg-gradient-to-r from-[#1a6b5a] to-[#1e6fa3] text-white py-14 px-4 text-center">
        <p className="text-[#a8e6d4] text-sm font-semibold uppercase tracking-widest mb-2">상품 구매 = 우물 기부</p>
        <h1 className="text-4xl font-bold mb-3">모든 상품이 부룬디를 돕습니다</h1>
        <p className="text-blue-100 max-w-xl mx-auto">
          상품 판매 수익의 35~70%가 부룬디 우물 건설 기금으로 직접 사용됩니다.
        </p>
      </section>

      {/* Products Grid */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex flex-wrap gap-2 mb-8">
          {categories.map((cat) => (
            <span
              key={cat}
              className={`px-4 py-1.5 rounded-full text-sm font-medium cursor-pointer transition-colors ${
                cat === "전체"
                  ? "bg-[#1a6b5a] text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
