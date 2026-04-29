import type { Metadata } from "next";
import { Inter, Noto_Serif_KR, Silkscreen } from "next/font/google";
import "./globals.css";
import Providers from "@/components/common/Providers";
import BottomNav from "@/components/common/BottomNav";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const notoSerifKR = Noto_Serif_KR({ subsets: ["latin"], weight: ["400", "500", "700", "900"], variable: "--font-serif" });
const silkscreen = Silkscreen({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Trip Around — 안동 여행",
  description: "안동의 축제·맛집·전통체험을 3D로 둘러보고, 나만의 일정을 만드는 관광 서비스",
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="ko" className={`${inter.variable} ${notoSerifKR.variable} ${silkscreen.variable}`}>
      <body>
        <Providers>
          <main className="pb-16 md:pb-0">{children}</main>
          <BottomNav />
        </Providers>
      </body>
    </html>
  );
};

export default RootLayout;
