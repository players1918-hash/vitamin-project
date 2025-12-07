/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  experimental: {
    // 앱 라우터에서 Service Worker 사용 가능 설정
    workerThreads: false,
    serverComponentsExternalPackages: [],
  },

  // PWA 캐시 제외할 경로 설정(react-icons 등)
  images: {
    domains: ["via.placeholder.com"],
  },

  // Service Worker 사용 가능하도록 public 폴더 허용
  output: "standalone",
};

module.exports = nextConfig;
