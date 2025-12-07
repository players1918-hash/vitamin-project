"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

// 📝 질문 타입 정의
interface Question {
  id: number;
  question: string;
  type: string;
  category: string;
  weight: number;
}

export default function SurveyPage() {
  const searchParams = useSearchParams();

  // 🔹 홈 화면에서 선택된 증상 배열
  const selectedSymptoms = searchParams
    .get("symptoms")
    ?.split(",")
    .filter(Boolean) || [];

  // 🔹 설문 질문 상태
  const [questions, setQuestions] = useState<Question[]>([]);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});

  // 🔹 questions.json 불러오기
  useEffect(() => {
    fetch("/data/questions.json")
      .then((res) => res.json())
      .then((data) => setQuestions(data))
      .catch((err) => console.error("설문 데이터 오류:", err));
  }, []);

  if (questions.length === 0) {
    return <p className="p-6">로딩 중...</p>;
  }

  const current = questions[step];

  // 🔹 답변 처리
  const handleAnswer = (value: string) => {
    const updated = {
      ...answers,
      [current.id]: value,
    };

    setAnswers(updated);

    const isLast = step === questions.length - 1;

    if (isLast) {
      // --------------------------------------------------------------
      // 🔷 최종 설문 결과 분석
      // --------------------------------------------------------------

      // YES라고 답한 문항들의 카테고리 리스트
      const problems = questions
        .filter((q) => updated[q.id] === "yes")
        .map((q) => q.category);

      // 여기에 매핑 테이블 확장 가능
      const nutrientsMap: Record<string, string[]> = {
        피로: ["비타민 B군", "마그네슘"],
        수면: ["L-테아닌", "마그네슘"],
        집중: ["비타민 B군", "오메가3"],
        스트레스: ["L-테아닌"],
        눈: ["루테인"],
        소화: ["유산균"],
        면역: ["비타민 C", "아연"],
        피부: ["콜라겐", "비오틴"],
      };

      // 전부 모아서 중복 제거
      const nutrients = Array.from(
        new Set(problems.flatMap((p) => nutrientsMap[p] || []))
      );

      // LocalStorage 저장 데이터
      const resultData = {
        fromSymptoms: selectedSymptoms,
        problems,
        nutrients,
      };

      localStorage.setItem("surveyResult", JSON.stringify(resultData));

      // 결과 페이지 이동
      window.location.href = "/result";
    } else {
      setStep(step + 1);
    }
  };

  const progress = Math.round(((step + 1) / questions.length) * 100);

  return (
    <div className="p-6 space-y-10">

      {/* 🔷 선택된 증상 표시 영역 */}
      {selectedSymptoms.length > 0 && (
        <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 text-sm">
          <p className="font-semibold text-blue-700">선택된 관심 증상</p>
          <p className="mt-1 text-blue-600">{selectedSymptoms.join(", ")}</p>
        </div>
      )}

      {/* 🔷 진행률 */}
      <div>
        <p className="text-sm text-gray-600 mb-2">
          {step + 1} / {questions.length}
        </p>

        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-blue-600 h-2 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      {/* 🔷 질문 */}
      <div className="mt-8">
        <h2 className="text-xl font-semibold text-gray-800 text-center leading-relaxed">
          {current.question}
        </h2>
      </div>

      {/* 🔷 답변 버튼 */}
      <div className="space-y-3 mt-6">
        <button
          onClick={() => handleAnswer("yes")}
          className="w-full bg-blue-600 text-white py-3 rounded-xl font-semibold shadow-md active:scale-95 transition"
        >
          예
        </button>

        <button
          onClick={() => handleAnswer("no")}
          className="w-full bg-gray-100 text-gray-800 py-3 rounded-xl shadow-sm active:scale-95 transition"
        >
          아니오
        </button>
      </div>

      {/* 🔙 이전 버튼 */}
      {step > 0 && (
        <button
          onClick={() => setStep(step - 1)}
          className="w-full mt-10 text-gray-500 underline text-sm text-center"
        >
          이전으로 돌아가기
        </button>
      )}
    </div>
  );
}
