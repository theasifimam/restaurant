"use client";

import HeroSection from "@/components/HeroSection";
import MenuArchive from "@/components/MenuArchive";
import TrendingHighlights from "@/components/TrendingHighlights";
import AboutSection from "@/components/AboutSection";
import { useSelector } from "react-redux";
import { selectCartCount } from "@/features/cart/cartSlice";
import { ChevronRight, ShoppingBag } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const cartCount = useSelector(selectCartCount);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground pb-20 sm:pb-0 gap-8 md:gap-16">
      <HeroSection />
      
      {/* Main Order Console */}
      <MenuArchive />

      {/* Social Proof: Trending Highlights */}
      <TrendingHighlights />

      {/* About Section: Philosophy */}
      <AboutSection />

      {/* Floating Order Summary (Mobile Only) */}
      {cartCount > 0 && (
        <div className="fixed bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 z-100 md:hidden">
          <Link href="/cart">
            <button className="w-full h-14 sm:h-16 bg-primary text-primary-foreground rounded-[2rem] flex items-center justify-between px-6 sm:px-8 shadow-2xl animate-in slide-in-from-bottom-10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-xs sm:text-sm font-black uppercase tracking-widest">
                  {cartCount} Items Pre-ordered
                </span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      )}

      <style jsx global>{`
        .font-heading {
          font-family: "Syne", sans-serif;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
}
