"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

// ----------------------------------------------------------------------
// ⭐ 더미 제품 데이터 (나중에 DB/API로 교체하면 됨)
// ----------------------------------------------------------------------
const productDB = [
  {
    id: 1,
    name: "비타민 B 콤플렉스",
    image: "https://via.placeholder.com/200",
    ingredients: ["비타민 B1", "B2", "B6", "B12"],
    benefits: ["피로회복", "에너지 대사 증진"],
    reason: "피로감을 YES로 응답했기 때문에 비타민 B군이 적합합니다.",
  },
  {
    id: 2,
    name: "비타민 C",
    image: "https://via.placeholder.com/200",
    ingredients: ["비타민 C 1000mg"],
    benefits: ["항산화", "피부 면역력 향상"],
    reason: "면역과 피부 건강에 도움이 되는 성분입니다.",
  },
  {
    id: 3,
    name: "루테인",
    image: "https://via.placeholder.com/200",
    ingredients: ["루테인 20mg", "아스타잔틴"],
    benefits: ["눈 피로 완화", "황반 보호"],
    reason: "눈 피로 YES 응답에 따른 추천 제품입니다.",
  },
];

export default function ProductDetail() {
  const params = useParams();
  const productId = Number(params.id);

  // 🔹 선택된 제품 데이터
  const [product, setProduct] = useState<any>(null);

  // ----------------------------------------------------------------------
  // ⭐ 1. URL의 ID에 맞는 제품 데이터 로드
  // ----------------------------------------------------------------------
  useEffect(() => {
    const data = productDB.find((p) => p.id === productId);
    setProduct(data);

    // ------------------------------------------------------------------
    // ⭐ 2. 최근 본 제품 저장 (LocalStorage 활용)
    // ------------------------------------------------------------------
    const saved = localStorage.getItem("recentProducts");
    let list = saved ? JSON.parse(saved) : [];

    // 현재 제품이 이미 있는지 확인 후 중복 저장 방지
    if (!list.some((item: any) => item.id === productId)) {
      list.push({
        id: productId,
        name: data?.name,
      });
      localStorage.setItem("recentProducts", JSON.stringify(list));
    }
  }, [productId]);

  if (!product) {
    return <p className="p-6">제품 정보를 불러오는 중...</p>;
  }

  return (
    <div className="p-6 space-y-8">

      {/* ------------------------------------------------------------
          🔷 제품 이미지
         ------------------------------------------------------------ */}
      <div className="flex justify-center">
        <img
          src={product.image}
          alt={product.name}
          className="w-48 h-48 rounded-xl shadow"
        />
      </div>

      {/* ------------------------------------------------------------
          🔷 제품 기본 정보
         ------------------------------------------------------------ */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h1 className="text-2xl font-bold">{product.name}</h1>

        <div className="mt-4">
          <h3 className="font-semibold text-gray-700">주요 성분</h3>
          <p className="text-gray-600 mt-1">{product.ingredients.join(", ")}</p>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold text-gray-700">효능</h3>
          <p className="text-gray-600 mt-1">{product.benefits.join(", ")}</p>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold text-gray-700">추천 이유</h3>
          <p className="text-gray-600 mt-1">{product.reason}</p>
        </div>
      </div>

      {/* ------------------------------------------------------------
          🔷 비슷한 제품 추천 (미래 확장 영역)
         ------------------------------------------------------------ */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="font-semibold text-gray-900 mb-3">
          비슷한 제품 추천
        </h3>
        <p className="text-gray-500 text-sm">*AI 분석 기반 추천 예정*</p>
      </div>

      {/* ------------------------------------------------------------
          🔷 CTA: 카테고리 돌아가기
         ------------------------------------------------------------ */}
      <button
        onClick={() => history.back()}
        className="w-full py-4 bg-blue-600 text-white text-lg rounded-xl active:scale-95 transition"
      >
        뒤로가기
      </button>
    </div>
  );
}
