"use client";

import { useEffect, useState } from "react";

// 📌 Chart.js
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";

// Chart.js 설정 등록
ChartJS.register(
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
);

export default function ResultPage() {
  const [result, setResult] = useState<any>(null);

  // ---------------------------
  // 1) LocalStorage에서 결과 가져오기
  // ---------------------------
  useEffect(() => {
    const stored = localStorage.getItem("surveyResult");

    if (stored) {
      setResult(JSON.parse(stored));
    }
  }, []);

  if (!result) {
    return <p className="p-6 text-center">결과를 불러오는 중...</p>;
  }

  const problems = result.problems || [];
  const nutrients = result.nutrients || [];
  const selectedSymptoms = result.fromSymptoms || [];

  // ---------------------------
  // 2) 그래프 데이터 구성
  // ---------------------------
  const chartData = {
    labels: ["피로", "수면", "집중", "스트레스", "눈", "소화"],
    datasets: [
      {
        label: "문제 강도",
        data: [
          problems.includes("피로") ? 80 : 20,
          problems.includes("수면") ? 75 : 20,
          problems.includes("집중") ? 60 : 20,
          problems.includes("스트레스") ? 90 : 20,
          problems.includes("눈") ? 70 : 20,
          problems.includes("소화") ? 65 : 20,
        ],
        backgroundColor: "rgba(59, 130, 246, 0.25)", // 파란색 투명
        borderColor: "rgba(37, 99, 235, 1)",
        borderWidth: 2,
        pointBackgroundColor: "rgba(37, 99, 235, 1)",
        pointRadius: 4,
      },
    ],
  };

  // ---------------------------
  // 3) UI 렌더링
  // ---------------------------
  return (
    <div className="p-6 space-y-10">

      {/* --------------------------------------------------
          🔵 AI 분석 헤더 영역
      -------------------------------------------------- */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white p-6 rounded-2xl shadow-lg">
        <h1 className="text-2xl font-bold">AI 건강 분석 결과</h1>
        <p className="opacity-90 mt-1 text-sm">
          당신의 건강 설문을 기반으로 AI가 맞춤 분석한 리포트입니다.
        </p>

        {/* 선택 증상 표시 */}
        {selectedSymptoms.length > 0 && (
          <div className="mt-4 bg-white/20 backdrop-blur-sm p-3 rounded-xl">
            <p className="text-sm font-semibold">선택한 관심 증상</p>
            <p className="text-sm mt-1">
              {selectedSymptoms.join(", ")}
            </p>
          </div>
        )}
      </div>

      {/* --------------------------------------------------
          🔵 감지된 문제 카드
      -------------------------------------------------- */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h2 className="text-lg font-semibold text-gray-900">
          감지된 건강 문제
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          설문을 통해 확인된 건강 상태 요약입니다.
        </p>

        <div className="mt-4 bg-blue-50 border border-blue-100 p-4 rounded-xl">
          <p className="text-blue-700 text-sm font-semibold">문제 항목</p>
          <p className="text-blue-900 font-medium mt-1">
            {problems.length > 0 ? problems.join(", ") : "문제가 감지되지 않았습니다."}
          </p>
        </div>
      </div>

      {/* --------------------------------------------------
          🔵 레이더 차트
      -------------------------------------------------- */}
      <div className="bg-white shadow-md rounded-xl p-6 flex flex-col items-center">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          문제 강도 분석 그래프
        </h3>

        <div className="w-[330px] h-[330px] flex justify-center items-center">
          <Radar data={chartData} />
        </div>
      </div>

      {/* --------------------------------------------------
          🔵 추천 성분 리스트 (카드 스타일)
      -------------------------------------------------- */}
      <div className="bg-white shadow-md rounded-xl p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">
          AI 추천 성분
        </h3>

        {nutrients.length > 0 ? (
          <div className="grid grid-cols-2 gap-3">
            {nutrients.map((n: string) => (
              <div
                key={n}
                className="p-3 rounded-xl border shadow-sm bg-gray-50 text-center text-gray-700 font-medium"
              >
                {n}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-400">추천 성분이 없습니다.</p>
        )}
      </div>

      {/* --------------------------------------------------
          🔵 CTA: AI 추천 제품 보기
      -------------------------------------------------- */}
      <button
        onClick={() => (window.location.href = "/product")}
        className="w-full bg-blue-600 text-white py-4 rounded-xl font-semibold text-lg shadow-md active:scale-95 transition"
      >
        AI 추천 제품 보러가기
      </button>
    </div>
  );
}
