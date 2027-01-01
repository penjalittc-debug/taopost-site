import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Сборка taopost.by (NEXT_PUBLIC_SITE=by) лежит рядом и не затирает сборку taopost.ru.
  distDir: process.env.NEXT_PUBLIC_SITE === 'by' ? '.next-by' : '.next',
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    // Фото витрины Poizon: их сервер отдаёт картинку 2–9 секунд, поэтому
    // сжимаем и храним у себя.
    remotePatterns: [{ protocol: "https", hostname: "cdn.poizon.com" }],
  },
  compress: true,
  poweredByHeader: false,
  async headers() {
    // Permissions-Policy отсутствовал в ответах — добавляем в репозиторий как
    // источник правды. HSTS/X-Frame-Options/nosniff/Referrer-Policy уже ставит
    // nginx; здесь их не дублируем, чтобы не было двойных заголовков.
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
          },
        ],
      },
      {
        // Локальные шрифты (app/fonts.css) не меняются: при обновлении
        // шрифта файл кладём под новым именем. Кешируем на год.
        source: "/fonts/:file*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
