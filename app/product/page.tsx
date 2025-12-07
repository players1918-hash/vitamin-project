"use client";

import { useEffect, useState } from "react";

// 제품 타입 정의
interface Product {
  id: number;
  name: string;
  ingredients: string[];
  benefit: string[];
  image: string;
}

// 더미 데이터 (추후 DB 연동 가능)
const allProducts: Product[] = [
  {
    id: 1,
    name: "비타민 B 콤플렉스",
    ingredients: ["비타민 B군"],
    benefit: ["피로 개선", "에너지 대사"],
    image: "https://via.placeholder.com/100",
  },
  {
    id: 2,
    name: "마그네슘",
    ingredients: ["마그네슘"],
    benefit: ["수면 질 개선", "신경 안정"],
    image: "https://via.placeholder.com/100",
  },
  {
    id: 3,
    name: "루테인",
    ingredients: ["루테인"],
    benefit: ["눈 피로 감소"],
    image: "https://via.placeholder.com/100",
  },
  {
    id: 4,
    name: "유산균",
    ingredients: ["유산균"],
    benefit: ["장 건강", "소화 개선"],
    image: "https://via.placeholder.com/100",
  },
];

export default function ProductPage() {
  const [recommendedIngredients, setRecommendedIngredients] = useState<string[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  // 1) LocalStorage에서 추천 성분 불러오기
  useEffect(() => {
    const saved = localStorage.getItem("surveyResult");

    if (saved) {
      const parsed = JSON.parse(saved);
      setRecommendedIngredients(parsed.nutrients || []);
    }
  }, []);

  // 2) 추천 성분이 포함된 제품 자동 필터링
  useEffect(() => {
    if (recommendedIngredients.length === 0) return;

    const filtered = allProducts.filter((product) =>
      product.ingredients.some((ing) => recommendedIngredients.includes(ing))
    );

    setFilteredProducts(filtered);
  }, [recommendedIngredients]);

  return (
    <div className="p-6 space-y-8">

      {/* ----------------------------------------------------
          🔷 AI 추천 헤더
      ---------------------------------------------------- */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold">AI 추천 제품</h1>
        <p className="opacity-90 mt-1 text-sm">
          건강 설문 분석을 기반으로 AI가 선택한 제품 리스트입니다.
        </p>
      </div>

      {/* ----------------------------------------------------
          🔷 추천 성분 리스트
      ---------------------------------------------------- */}
      <div className="bg-white shadow-md rounded-xl p-5">
        <h2 className="font-semibold text-gray-800 mb-3">추천된 성분</h2>

        {recommendedIngredients.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {recommendedIngredients.map((ing, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-blue-100 text-blue-700 text-sm rounded-full"
              >
                {ing}
              </span>
            ))}
          </div>
        ) : (
          <p className="text-gray-500 text-sm">추천 데이터가 없습니다.</p>
        )}
      </div>

      {/* ----------------------------------------------------
          🔷 추천 제품 카드 목록
      ---------------------------------------------------- */}
      <div className="space-y-5">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((item) => {
            // 어떤 성분이 추천 이유인지 계산
            const matched = item.ingredients.filter((ing) =>
              recommendedIngredients.includes(ing)
            );

            return (
              <div
                key={item.id}
                className="bg-white p-5 rounded-xl shadow flex gap-4 items-center border border-gray-100"
              >
                {/* 제품 이미지 */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 rounded-xl border object-cover"
                />

                {/* 내용 */}
                <div className="flex-1">
                  <h3 className="font-bold text-lg">{item.name}</h3>

                  {/* 효능 */}
                  <p className="text-gray-500 text-sm">
                    {item.benefit.join(", ")}
                  </p>

                  {/* 추천 이유 */}
                  {matched.length > 0 && (
                    <p className="text-blue-600 text-xs mt-2 font-medium">
                      AI 추천 이유: {matched.join(", ")} 성분 포함
                    </p>
                  )}
                </div>

                {/* 상세 보기 버튼 */}
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm active:scale-95"
                  onClick={() => (window.location.href = `/product/${item.id}`)}
                >
                  보기
                </button>
              </div>
            );
          })
        ) : (
          <p className="text-gray-400 text-center">
            추천 제품이 없습니다.
          </p>
        )}
      </div>
    </div>
  );
}
