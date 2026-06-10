"use client";

import HeroSection from "@/components/HeroSection";
import FoodCard from "@/components/FoodCard";
import { useSelector, useDispatch } from "react-redux";
import {
  selectMenu,
  selectCategories,
  selectSelectedCategory,
  setCategory,
  selectFilteredMenu
} from "@/features/menu/menuSlice";
import { selectActiveRestaurant } from "@/features/restaurant/restaurantSlice";
import { Flame, Filter, ChevronRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { selectCartCount } from "@/features/cart/cartSlice";

export default function Home() {
  const dispatch = useDispatch();
  const allDishes = useSelector(selectMenu);
  const categories = useSelector(selectCategories);
  const selectedCategory = useSelector(selectSelectedCategory);
  const filteredMenu = useSelector(selectFilteredMenu);
  const cartCount = useSelector(selectCartCount);
  const activeRestaurant = useSelector(selectActiveRestaurant);
  const trendingDishes = allDishes.slice(0, 4);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground pb-20 sm:pb-0">
      <HeroSection />

      {/* Main Order Console */}
      <section id="menu-archive" className="py-12 md:py-24 container mx-auto px-6">

        {/* Category Archive Index */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-8 sticky top-20 z-50 bg-background/80 backdrop-blur-xl py-4 -mx-6 px-6 border-b border-border/10">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center border border-primary/20">
              <Filter className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-primary">Menu Categories</p>
              <h2 className="text-xl font-black font-heading tracking-tighter uppercase">Pre-order Menu</h2>
            </div>
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 md:pb-0">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => dispatch(setCategory(cat))}
                className={`
                  px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border
                  ${selectedCategory === cat
                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20 scale-105"
                    : "bg-foreground/5 text-foreground/40 border-transparent hover:border-border hover:text-foreground"}
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Master Grid: Order Primary Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 lg:gap-12 min-h-[600px]">
          <AnimatePresence mode="popLayout">
            {filteredMenu.map((dish) => (
              <motion.div
                key={dish.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
              >
                <FoodCard dish={dish} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filteredMenu.length === 0 && (
          <div className="py-40 text-center">
            <p className="text-2xl font-black font-heading opacity-20 uppercase tracking-widest">No menu items found</p>
          </div>
        )}
      </section>

      {/* Social Proof: Trending Highlights */}
      <section className="py-24 bg-[#0a0a0a] text-background overflow-hidden relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 blur-[160px] rounded-full" />
        <div className="container mx-auto px-6 relative z-10">
          <div className="flex items-center gap-6 mb-16">
            <div className="w-12 h-12 bg-primary/20 border border-primary/30 rounded-2xl flex items-center justify-center rotate-3 backdrop-blur-xl">
              <Flame className="w-6 h-6 text-primary animate-pulse" />
            </div>
            <div>
              <p className="text-primary font-black uppercase tracking-[0.4em] text-[9px]">Traveler's Top Picks</p>
              <h2 className="text-3xl md:text-5xl font-black font-heading tracking-tighter">Highway Favorites.</h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {trendingDishes.map((dish) => (
              <Link key={dish.id} href={`/product/${dish.id}`} className="group space-y-4">
                <div className="relative aspect-square rounded-4xl overflow-hidden bg-white/5 border border-white/10 group-hover:border-primary/40 transition-all duration-500">
                  <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000" />
                  <div className="absolute bottom-4 right-4 w-10 h-10 rounded-full bg-primary flex items-center justify-center text-primary-foreground translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-widest text-primary mb-1">{dish.category}</p>
                  <h4 className="text-sm font-black text-white group-hover:text-primary transition-colors">{dish.name}</h4>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Section: Philosophy */}
      <section id="about" className="py-24 bg-background relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-border to-transparent" />

        <div className="container mx-auto px-6 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Image Side */}
            <div className="relative aspect-4/5 rounded-[3rem] overflow-hidden shadow-2xl group">
              <img
                src="/about_spices.png"
                alt="Mughl Philosophy"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-background via-transparent to-transparent opacity-60" />

              {/* Floating Badge */}
              <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl border border-border/50">
                <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-2">
                  {activeRestaurant ? activeRestaurant.name.split(" ")[0] : "Oasis"}
                </p>
                <p className="text-sm text-foreground/80 font-serif italic">"A comforting stop for every weary traveler."</p>
              </div>
            </div>

            {/* Text Side */}
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass border-border">
                  <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">Our Philosophy</span>
                </div>
                <h2 className="text-5xl md:text-7xl font-black font-heading tracking-tighter leading-none">A Restful <br /><span className="text-foreground/20 italic font-serif">Stop.</span></h2>
              </div>

              <p className="text-xl text-foreground/60 font-light font-serif italic leading-relaxed">
                "We believe that a highway journey should be complemented by exceptional food and a welcoming atmosphere, bridging the gap between convenience and culinary delight."
              </p>

              <div className="space-y-6 text-sm text-foreground/50 leading-relaxed max-w-md">
                <p>
                  Strategically located to serve both travelers and locals, we offer a spacious, relaxing environment where you can stretch your legs and enjoy freshly prepared, authentic meals.
                </p>
                <p>
                  Pre-order your food on the go so it's ready when you arrive, or book a table to ensure a comfortable dining experience for your family. Your perfect journey starts with a great meal.
                </p>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div>
                  <p className="text-3xl font-black font-heading text-foreground">100%</p>
                  <p className="text-[9px] font-black uppercase tracking-widest text-primary mt-1">Authentic</p>
                </div>
                <div className="w-px h-12 bg-border" />
                <div>
                  <p className="text-3xl font-black font-heading text-foreground">24k</p>
                  <p className="text-[9px] font-black uppercase tracking-widest text-primary mt-1">Standard</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Floating Order Summary (Mobile Only) */}
      {cartCount > 0 && (
        <div className="fixed bottom-6 left-6 right-6 z-100 md:hidden">
          <Link href="/cart">
            <button className="w-full h-16 bg-primary text-primary-foreground rounded-2xl flex items-center justify-between px-8 shadow-2xl animate-in slide-in-from-bottom-10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-5 h-5" />
                <span className="text-sm font-black uppercase tracking-widest">{cartCount} Items Pre-ordered</span>
              </div>
              <ChevronRight className="w-5 h-5" />
            </button>
          </Link>
        </div>
      )}

      <style jsx global>{`
         .font-heading { font-family: 'Syne', sans-serif; }
         .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}
