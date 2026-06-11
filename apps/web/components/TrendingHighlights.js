"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { selectMenu } from "@/features/menu/menuSlice";
import { Flame, ChevronRight } from "lucide-react";

export default function TrendingHighlights() {
  const allDishes = useSelector(selectMenu);
  const trendingDishes = allDishes.slice(0, 4);

  return (
    <section className="py-24 bg-[#0a0a0a] text-background overflow-hidden relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[160px] rounded-full" />
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex items-center gap-6 mb-16">
          <div className="w-12 h-12 bg-primary/20 border border-primary/30 rounded-2xl flex items-center justify-center rotate-3 backdrop-blur-xl">
            <Flame className="w-6 h-6 text-primary animate-pulse" />
          </div>
          <div>
            <p className="text-primary font-black uppercase tracking-[0.4em] text-[9px]">
              Traveler's Top Picks
            </p>
            <h2 className="text-2xl md:text-5xl font-black font-heading tracking-tighter">
              Highway Favorites.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
          {trendingDishes.map((dish) => (
            <Link
              key={dish.id}
              href={`/product/${dish.id}`}
              className="group space-y-4"
            >
              <div className="relative aspect-square rounded-4xl overflow-hidden bg-white/5 border border-white/10 group-hover:border-primary/40 transition-all duration-500">
                <img
                  src={dish.image}
                  alt={dish.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                />
                <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
              <div>
                <p className="text-[9px] font-black uppercase tracking-widest text-primary mb-1">
                  {dish.category}
                </p>
                <h4 className="text-sm font-black text-white group-hover:text-primary transition-colors">
                  {dish.name}
                </h4>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
