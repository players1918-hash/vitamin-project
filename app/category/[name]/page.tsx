"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

// 📝 제품 타입 정의
interface Product {
  id: number;
  name: string;
  category: string;       // 카테고리 (비타민/미네랄/눈/장 등)
  benefit: string[];
  image: string;
}

// 📝 테스트용 제품 더미 데이터
const allProducts: Product[] = [
  {
    id: 1,
    name: "비타민 B 콤플렉스",
    category: "vitamin",
    benefit: ["피로회복", "에너지 대사"],
    image: "https://via.placeholder.com/100",
  },
  {
    id: 2,
    name: "비타민 C",
    category: "vitamin",
    benefit: ["항산화", "피부 건강"],
    image: "https://via.placeholder.com/100",
  },
  {
    id: 3,
    name: "마그네슘",
    category: "mineral",
    benefit: ["근육 이완", "수면 질 개선"],
    image: "https://via.placeholder.com/100",
  },
  {
    id: 4,
    name: "루테인",
    category: "eye",
    benefit: ["눈 건강", "피로 감소"],
    image: "https://via.placeholder.com/100",
  },
  {
    id: 5,
    name: "유산균",
    category: "digest",
    benefit: ["장 건강", "면역"],
    image: "https://via.placeholder.com/100",
  },
];

export default function CategoryPage() {
  const params = useParams();
  const categoryName = String(params.name); // URL 에서 category 이름 가져옴

  // 🔹 선택된 카테고리의 제품 목록 저장
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  // 텍스트 형태의 카테고리 이름 매핑 (예쁘게 보이게)
  const categoryTitleMap: Record<string, string> = {
    vitamin: "비타민",
    mineral: "미네랄",
    eye: "눈 건강",
    digest: "장 건강",
    immunity: "면역",
  };

  useEffect(() => {
    // ------------------------------------------------------------------
    // ⭐ 1. 전체 리스트에서 해당 카테고리 제품만 필터링
    // ------------------------------------------------------------------
    const filtered = allProducts.filter(
      (item) => item.category === categoryName
    );

    setFilteredProducts(filtered);
  }, [categoryName]);

  return (
    <div className="p-6 space-y-6">

      {/* ------------------------------------------------------------
          🔷 페이지 제목
         ------------------------------------------------------------ */}
      <h1 className="text-2xl font-bold">
        {categoryTitleMap[categoryName] || "카테고리"} 제품
      </h1>

      {/* ------------------------------------------------------------
          🔷 제품 리스트
         ------------------------------------------------------------ */}
      <div className="space-y-4">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="flex items-center gap-4 p-4 bg-white shadow rounded-xl"
            >
              {/* 이미지 */}
              <img
                src={product.image}
                alt={product.name}
                className="w-20 h-20 rounded-lg border"
              />

              {/* 정보 */}
              <div className="flex-1">
                <h2 className="font-semibold text-lg">{product.name}</h2>
                <p className="text-gray-500 text-sm">
                  {product.benefit.join(", ")}
                </p>
              </div>

              {/* 상세보기 버튼 */}
              <button
                onClick={() => (window.location.href = `/product/${product.id}`)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm active:scale-95"
              >
                보기
              </button>
            </div>
          ))
        ) : (
          <p className="text-gray-500">해당 카테고리의 제품이 없습니다.</p>
        )}
      </div>
    </div>
  );
}
