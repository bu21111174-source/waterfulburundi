export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  donationPercent: number; // % of price donated to well project
  stock: number;
  featured: boolean;
  impact: string; // e.g. "구매 1개 = 하루 식수 1명 지원"
}

export const products: Product[] = [
  {
    id: "1",
    name: "부룬디 우물 응원 에코백",
    description: "부룬디 어린이들의 맑은 눈빛을 담은 핸드프린팅 에코백. 판매 수익의 50%가 우물 건설 기금으로 직접 사용됩니다.",
    price: 18000,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80",
    category: "가방",
    donationPercent: 50,
    stock: 100,
    featured: true,
    impact: "1개 구매 = 어린이 5명의 일주일 식수",
  },
  {
    id: "2",
    name: "워터풀 스테인리스 텀블러",
    description: "깨끗한 물의 소중함을 담은 500ml 텀블러. 내열 스테인리스 소재로 오래 사용할 수 있습니다.",
    price: 28000,
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80",
    category: "생활용품",
    donationPercent: 40,
    stock: 80,
    featured: true,
    impact: "1개 구매 = 1인 한 달 식수 지원",
  },
  {
    id: "3",
    name: "부룬디의 물 — 포토 포스터",
    description: "현지 아이들의 일상을 담은 A3 아트 포스터. 공정무역 인증 친환경 종이에 인쇄됩니다.",
    price: 12000,
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80",
    category: "아트",
    donationPercent: 60,
    stock: 200,
    featured: false,
    impact: "1개 구매 = 식수 펌프 부품 1개",
  },
  {
    id: "4",
    name: "워터풀 오가닉 티셔츠",
    description: "100% 유기농 면으로 제작된 티셔츠. '물은 생명이다' 메시지를 전 세계에 알려주세요.",
    price: 35000,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&q=80",
    category: "의류",
    donationPercent: 45,
    stock: 60,
    featured: true,
    impact: "1개 구매 = 우물 굴착 비용의 1%",
  },
  {
    id: "5",
    name: "아프리카 커피 — 부룬디 원두",
    description: "부룬디 고원에서 재배된 싱글 오리진 원두 200g. 풍부한 과일향과 깔끔한 산미가 특징입니다.",
    price: 22000,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600&q=80",
    category: "식품",
    donationPercent: 35,
    stock: 150,
    featured: true,
    impact: "1개 구매 = 어린이 10명의 하루 식수",
  },
  {
    id: "6",
    name: "손편지 키트 — 아이들에게 희망을",
    description: "부룬디 아이들이 직접 만든 엽서와 편지지 세트. 구매 시 현지 아이들에게 답장을 받을 수 있습니다.",
    price: 15000,
    image: "https://images.unsplash.com/photo-1583521214690-73421a1829a9?w=600&q=80",
    category: "문구",
    donationPercent: 70,
    stock: 50,
    featured: false,
    impact: "1개 구매 = 현지 아동 교육 1주일 지원",
  },
  {
    id: "7",
    name: "워터풀 캔들 — 빗소리",
    description: "부룬디 우기의 빗소리에서 영감을 받은 천연 소이 캔들. 은은한 흙내음과 꽃향기가 납니다.",
    price: 24000,
    image: "https://images.unsplash.com/photo-1572726729207-a78d6feb18d7?w=600&q=80",
    category: "생활용품",
    donationPercent: 40,
    stock: 70,
    featured: false,
    impact: "1개 구매 = 우물 파이프 연결 1m",
  },
  {
    id: "8",
    name: "물방울 실버 팔찌",
    description: "물방울 모양의 925 스털링 실버 팔찌. 부룬디 현지 장인이 직접 제작한 공정무역 제품입니다.",
    price: 45000,
    image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80",
    category: "액세서리",
    donationPercent: 50,
    stock: 30,
    featured: true,
    impact: "1개 구매 = 우물 건설 비용의 5%",
  },
];

export const campaignStats = {
  totalRaised: 12450000, // KRW
  goalAmount: 25000000,  // KRW (1 well = ~25M KRW)
  wellsCompleted: 2,
  wellsInProgress: 1,
  beneficiaries: 1240,   // people with clean water access
  donors: 847,
  nextWellTarget: 25000000,
};

export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}
