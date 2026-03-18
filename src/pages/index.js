import { Geist, Geist_Mono } from "next/font/google";
import TradeJournal from "@/components/TradeJournal";
import Journal from "@/components/Journal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  return (
    <div
      className={`${geistSans.className} ${geistMono.className} min-h-screen bg-[#07090d] font-sans text-zinc-50`}
    >
      <TradeJournal />
      {/* <Journal /> */}
    </div>
  );
}
