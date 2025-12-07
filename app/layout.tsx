import "./globals.css";
import { AiFillHome, AiOutlineAppstore, AiOutlineQrcode } from "react-icons/ai";
import { BsClipboardCheck, BsPerson } from "react-icons/bs";
import Link from "next/link";
import ServiceWorkerRegister from "./service-worker-registration";

export const metadata = {
  title: "VitaminMatch",
  description: "AI-powered supplement analysis and recommendation service",
};

// -------------------------------------------------------------------------
// ⭐ Root Layout
//   - 전체 페이지 공통 레이아웃
//   - 상단 헤더 + 메인 콘텐츠 + 하단 네비게이션 + 서비스워커 등록
// -------------------------------------------------------------------------
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-gray-50 text-gray-900">

        {/* 🔷 서비스 워커 등록 (PWA 지원) */}
        <ServiceWorkerRegister />

        {/* 🔷 상단 헤더 */}
        <header className="w-full h-14 flex items-center justify-center border-b bg-white shadow-sm">
          <h1 className="text-lg font-semibold">VitaminMatch</h1>
        </header>

        {/* 🔷 메인 콘텐츠 영역 */}
        <main className="p-4 pb-24">{children}</main>

        {/* 🔷 하단 네비게이션 */}
        <nav className="fixed bottom-0 left-0 w-full h-16 bg-white border-t shadow-md flex justify-around items-center z-50">

          {/* 홈 */}
          <NavItem href="/home" label="홈">
            <AiFillHome size={24} />
          </NavItem>

          {/* 설문 */}
          <NavItem href="/survey" label="설문">
            <BsClipboardCheck size={22} />
          </NavItem>

          {/* 스캔 */}
          <NavItem href="/scan" label="스캔">
            <AiOutlineQrcode size={24} />
          </NavItem>

          {/* 제품 */}
          <NavItem href="/product" label="제품">
            <AiOutlineAppstore size={22} />
          </NavItem>

          {/* 마이페이지 */}
          <NavItem href="/mypage" label="마이">
            <BsPerson size={22} />
          </NavItem>

        </nav>
      </body>
    </html>
  );
}

// -------------------------------------------------------------------------
// ⭐ 네비게이션 아이템 컴포넌트
//   - 아이콘 + 텍스트
//   - 현재 페이지(active) 표시 기능 포함
// -------------------------------------------------------------------------
function NavItem({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  // 현재 경로와 같은 경우 active 표시
  const isActive =
    typeof window !== "undefined" && window.location.pathname === href;

  return (
    <Link
      href={href}
      className={`flex flex-col items-center text-xs transition ${
        isActive ? "text-blue-600 font-semibold" : "text-gray-500"
      }`}
    >
      {children}
      <span className="mt-1">{label}</span>
    </Link>
  );
}
