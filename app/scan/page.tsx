"use client";

import { useState } from "react";

export default function ScanPage() {
  // 🔹 사용자가 업로드한 이미지 파일 저장
  const [image, setImage] = useState<string | null>(null);

  // ----------------------------------------------------------------
  // ⭐ 1. 이미지 선택 (카메라 or 갤러리)
  // ----------------------------------------------------------------
  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    // 파일을 Base64 URL 형태로 변환 (미리보기 가능)
    reader.onload = () => {
      setImage(reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  // ----------------------------------------------------------------
  // ⭐ 2. "분석 시작" 클릭 시 동작
  //    지금은 임시로 /result 로 이동시키지만,
  //    나중에 OCR → 성분 추출 → 제품 추천 연결 구조로 확장됨.
  // ----------------------------------------------------------------
  const handleAnalyze = () => {
    if (!image) {
      alert("이미지를 먼저 업로드해주세요!");
      return;
    }

    // 🔥 나중에 여기에서 이미지 → OCR → 텍스트 분석 → 결과 페이지 전달
    window.location.href = "/result";
  };

  return (
    <div className="p-6 space-y-8">

      {/* ------------------------------------------------------------
          🔷 상단 제목 + 안내문구
         ------------------------------------------------------------ */}
      <div className="text-center space-y-2">
        <h1 className="text-2xl font-bold">성분 라벨 스캔</h1>
        <p className="text-gray-600">
          영양제 라벨을 촬영하거나 업로드하여 AI 분석을 시작하세요.
        </p>
      </div>

      {/* ------------------------------------------------------------
          🔷 이미지 업로드 영역
         ------------------------------------------------------------ */}
      <div className="flex flex-col items-center space-y-4">

        {/* 이미지 미리보기 */}
        {image ? (
          <img
            src={image}
            className="w-60 h-60 object-cover rounded-xl shadow"
            alt="preview"
          />
        ) : (
          <div className="w-60 h-60 bg-gray-100 flex items-center justify-center rounded-xl text-gray-500">
            이미지 미리보기
          </div>
        )}

        {/* 파일 업로드 입력 (카메라 허용) */}
        <input
          type="file"
          accept="image/*"
          capture="environment" // 스마트폰 후면카메라 자동 실행
          onChange={handleImageUpload}
          className="w-full"
        />
      </div>

      {/* ------------------------------------------------------------
          🔷 분석 버튼
         ------------------------------------------------------------ */}
      <button
        onClick={handleAnalyze}
        className="w-full py-4 bg-blue-600 text-white rounded-xl font-semibold shadow active:scale-95 transition"
      >
        분석 시작
      </button>
    </div>
  );
}
