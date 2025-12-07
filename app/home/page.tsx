// app/home/page.tsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

import Badge from "@/components/AppBadge";
import Card from "@/components/AppCard";
import PrimaryButton from "@/components/AppButtonPrimary";
import SecondaryButton from "@/components/AppButtonSecondary";



export default function HomePage() {
  const router = useRouter();
  const userName = "안녕하세요 👋";

  // 빠른 증상 선택 후 설문 페이지로 이동
  const handleQuickSymptom = (label: string) => {
    router.push(`/survey?symptoms=${encodeURIComponent(label)}`);
  };

  return (
    <div className="space-y-8 pb-10">

      {/* 🔷 1. 상단 브랜드 배너 */}
      <div className="relative w-full h-40 rounded-2xl overflow-hidden shadow-lg">
        <picture>
          <source
            srcSet="/images/home-banner-2400x200.jpg"
            media="(min-width: 1200px)"
          />
          <source
            srcSet="/images/home-banner-2400x300.jpg"
            media="(min-width: 768px)"
          />
          <img
            src="/images/home-banner-2000x250.jpg"
            alt="VitaminMatch AI 영양제 추천 배너"
            className="w-full h-full object-cover"
          />
        </picture>

        {/* 오버레이 */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />

        {/* 텍스트 */}
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-white drop-shadow">
          <p className="text-sm opacity-90">AI와 함께 찾는 나만의 영양제</p>
          <h2 className="text-xl font-semibold mt-1">VitaminMatch</h2>
        </div>
      </div>

      {/* 🔷 2. 인사 + 설명 */}
      <section>
        <p className="text-lg font-semibold">{userName}</p>
        <p className="text-sm text-gray-600 mt-1 leading-relaxed">
          오늘은 어떤 건강 관리가 필요할까요?
          <br />
          AI 분석으로 <span className="text-blue-600 font-semibold">맞춤 영양제</span>를 찾아드릴게요.
        </p>
      </section>

      {/* 🔷 3. 건강 설문 시작 버튼 */}
      <section className="space-y-2">
        <Link href="/survey">
          <PrimaryButton full>건강 설문 시작하기</PrimaryButton>
        </Link>
        <p className="text-xs text-gray-500">약 1~2분 소요 • 맞춤 분석 제공</p>
      </section>

      {/* 🔷 4. 빠른 증상 선택 */}
      <section className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-800">빠른 증상 선택</h3>

        <div className="grid grid-cols-4 gap-2">
          {["피로", "수면", "집중", "스트레스", "눈", "소화", "면역", "피부"].map(
            (symptom) => (
              <button
                key={symptom}
                onClick={() => handleQuickSymptom(symptom)}
                className="w-full"
              >
                <Badge className="w-full py-2 block text-center">{symptom}</Badge>
              </button>
            )
          )}
        </div>

        <p className="text-xs text-gray-400">
          * 관심 증상 선택 시 해당 항목을 우선 분석합니다.
        </p>
      </section>

      {/* 🔷 5. 오늘의 추천 안내 카드 */}
      <Card className="p-5 space-y-3">
        <h3 className="text-sm font-semibold text-gray-800">오늘의 추천 영양제</h3>
        <p className="text-xs text-gray-500 leading-relaxed">
          설문을 완료하면, AI가 나에게 맞는 영양제를 추천해드립니다.
        </p>

        <SecondaryButton full onClick={() => router.push("/result")}>
          최근 설문 결과 보기
        </SecondaryButton>
      </Card>
    </div>
  );
}
