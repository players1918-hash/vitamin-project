"use client";

import { useEffect, useState } from "react";

interface SurveyResult {
  problems: string[];
  nutrients: string[];
}

export default function MyPage() {
  // 🔹 설문 결과 저장
  const [surveyResult, setSurveyResult] = useState<SurveyResult | null>(null);

  // 🔹 최근 본 제품 리스트 (지금은 기본 예시)
  const [recentProducts, setRecentProducts] = useState<any[]>([]);

  // --------------------------------------------------------------------
  // ⭐ 1. LocalStorage에서 설문 결과 불러오기
  // --------------------------------------------------------------------
  useEffect(() => {
    const stored = localStorage.getItem("surveyResult");

    if (stored) {
      setSurveyResult(JSON.parse(stored));
    }

    // 🔹 최근 본 제품 목록 불러오기 (추후 적용 가능)
    const viewed = localStorage.getItem("recentProducts");
    if (viewed) {
      setRecentProducts(JSON.parse(viewed));
    }
  }, []);

  return (
    <div className="p-6 space-y-8">

      {/* --------------------------------------------------------------
          🔷 1. 상단 사용자 섹션
         -------------------------------------------------------------- */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">My Page</h1>
        <p className="text-gray-600">내 건강 정보와 추천 내용을 확인하세요.</p>
      </div>

      {/* --------------------------------------------------------------
          🔷 2. 최근 설문 결과 요약
         -------------------------------------------------------------- */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-lg font-semibold text-gray-800">
          최근 설문 결과
        </h2>

        {surveyResult ? (
          <div className="mt-3 space-y-3">
            <div>
              <p className="text-sm text-gray-500 font-semibold">감지된 문제</p>
              <p className="text-gray-900">
                {surveyResult.problems.length > 0
                  ? surveyResult.problems.join(", ")
                  : "특별한 문제가 감지되지 않았습니다."}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500 font-semibold">추천 성분</p>
              <p className="text-gray-900">
                {surveyResult.nutrients.length > 0
                  ? surveyResult.nutrients.join(", ")
                  : "추천 성분 정보 없음"}
              </p>
            </div>

            {/* 결과 페이지로 이동 */}
            <button
              onClick={() => (window.location.href = "/result")}
              className="mt-3 w-full bg-blue-600 text-white py-3 rounded-lg shadow active:scale-95 transition"
            >
              전체 리포트 보기
            </button>
          </div>
        ) : (
          <p className="text-gray-400 mt-2 text-sm">
            아직 설문 기록이 없습니다.
          </p>
        )}
      </div>

      {/* --------------------------------------------------------------
          🔷 3. 최근 본 제품 섹션 (추후 확장)
         -------------------------------------------------------------- */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-lg font-semibold text-gray-800">
          최근 본 제품
        </h2>

        {recentProducts.length > 0 ? (
          <div className="mt-3 space-y-3">
            {recentProducts.map((p: any, idx: number) => (
              <div
                key={idx}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <p>{p.name}</p>
                <button
                  onClick={() => (window.location.href = `/product/${p.id}`)}
                  className="text-blue-600 text-sm underline"
                >
                  보기
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 mt-2 text-sm">
            최근 본 제품이 없습니다.
          </p>
        )}
      </div>

      {/* --------------------------------------------------------------
          🔷 4. 새 설문 다시하기
         -------------------------------------------------------------- */}
      <button
        onClick={() => (window.location.href = "/survey")}
        className="w-full py-4 bg-gray-800 text-white rounded-xl font-semibold shadow active:scale-95 transition"
      >
        건강 설문 다시하기
      </button>
    </div>
  );
}
