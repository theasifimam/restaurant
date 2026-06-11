"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRight, ChevronRight, Sparkles, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { useSelector } from "react-redux";
import { selectActiveRestaurant } from "@/features/restaurant/restaurantSlice";

const OFFER_ITEMS = [
  {
    id: "1",
    name: "Shahi Biryani",
    offer: "Free Drinks",
    price: 280,
    originalPrice: 350,
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=800&auto=format&fit=crop",
    tag: "Family Dine-in",
  },
  {
    id: "2",
    name: "Galouti Kebab",
    offer: "Quick Serve",
    price: 280,
    originalPrice: 560,
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop",
    tag: "Traveler's Combo",
  },
  {
    id: "3",
    name: "Nihari Gosht",
    offer: "Local Favorite",
    price: 420,
    originalPrice: 420,
    image:
      "https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?q=80&w=800&auto=format&fit=crop",
    tag: "Highway Special",
  },
];

const ANNOUNCEMENTS = [
  {
    id: "a1",
    badge: "Limited Offer",
    title: "Royal Feast Weekend",
    emoji: "👑",
    subtitle:
      "Book your table today — complimentary dessert + 2× reward points!",
    colors: ["#E6B325", "#9A6F00"],
    textColor: "#000",
    btnColor: "#000",
    btnIconColor: "#E6B325",
    href: "/book",
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1200&auto=format&fit=crop",
    overlayFrom: "rgba(230,179,37,0.82)",
    overlayTo: "rgba(150,100,0,0.95)",
  },
  {
    id: "a2",
    badge: "New Menu",
    title: "Golden Hour Reserve",
    emoji: "✨",
    subtitle: "Experience our exclusive sunset dining menu — live this Friday.",
    colors: ["#1c1c1c", "#000000"],
    textColor: "#FFF",
    btnColor: "#E6B325",
    btnIconColor: "#000",
    href: "/#menu-archive",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=1200&auto=format&fit=crop",
    overlayFrom: "rgba(10,10,10,0.55)",
    overlayTo: "rgba(0,0,0,0.92)",
  },
  {
    id: "a3",
    badge: "Members Only",
    title: "Crown Club Perks",
    emoji: "🥂",
    subtitle: "Early access to weekend specials + guaranteed priority seating.",
    colors: ["#1A1A1A", "#000000"],
    textColor: "#E6B325",
    btnColor: "#E6B325",
    btnIconColor: "#000",
    href: "/offers",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=1200&auto=format&fit=crop",
    overlayFrom: "rgba(20,12,0,0.60)",
    overlayTo: "rgba(0,0,0,0.94)",
  },
];

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeBanner, setActiveBanner] = useState(0);
  const activeRestaurant = useSelector(selectActiveRestaurant);

  const nextOffer = () => {
    setActiveIndex((prev) => (prev + 1) % OFFER_ITEMS.length);
  };

  return (
    <section className="relative min-h-[85vh] flex flex-col justify-center pb-20 overflow-hidden bg-background">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-slate-50 dark:bg-slate-900/50 -skew-x-6 translate-x-20 -z-10 hidden md:block" />

      <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center pt-32">
        {/* Left Side: Conversion Typography */}
        <div className="space-y-8 order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20">
              <Zap className="w-3 h-3 text-primary" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                {activeRestaurant
                  ? `Open Daily: ${activeRestaurant.opening_hours.Monday}`
                  : "Open 24/7 For You"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter font-heading text-foreground uppercase">
              The Perfect <br />
              <span className="text-gradient">Highway</span> <br />
              {activeRestaurant ? activeRestaurant.name.split(" ")[0] : "Oasis"}
              .
            </h1>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-foreground/40 font-medium max-w-md leading-relaxed"
          >
            Whether you're a weary traveler seeking rest or a local craving
            authentic flavors. Book your table or pre-order to save time on your
            journey.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row items-center gap-4"
          >
            <Link href="#menu-archive" className="w-full sm:w-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto h-14 sm:h-16 px-6 sm:px-10 rounded-4xl sm:rounded-full text-sm sm:text-base font-black tracking-widest uppercase shadow-2xl group flex items-center justify-center gap-3"
              >
                Pre-order Food{" "}
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
              </Button>
            </Link>
            <Link href="/book" className="w-full sm:w-auto">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto h-14 sm:h-16 px-6 sm:px-10 rounded-4xl sm:rounded-full text-sm sm:text-base font-black tracking-widest uppercase shadow-xl hover:bg-primary/5 flex items-center justify-center gap-3 border-2 border-primary/20"
              >
                Book a Table
              </Button>
            </Link>
            <button
              onClick={nextOffer}
              className="flex items-center gap-3 group ml-2 mt-4 sm:mt-0"
            >
              <div className="w-12 h-12 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300">
                <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5" />
              </div>
            </button>
          </motion.div>
        </div>

        {/* Right Side: Interactive Card Stack */}
        <div className="relative order-1 lg:order-2 h-[450px] md:h-[550px] flex items-center justify-center">
          <div className="relative w-full max-w-[320px] md:max-w-[400px] h-full">
            <AnimatePresence mode="popLayout">
              {OFFER_ITEMS.map((item, idx) => {
                const isTop = idx === activeIndex;
                // Calculate offset and rotation based on loop distance from activeIndex
                const diff =
                  (idx - activeIndex + OFFER_ITEMS.length) % OFFER_ITEMS.length;

                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.8, y: 20 }}
                    animate={{
                      opacity: 1,
                      scale: 1 - diff * 0.05,
                      y: diff * 15,
                      x: diff * 10,
                      rotate: diff * 3,
                      zIndex: OFFER_ITEMS.length - diff,
                    }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className={`absolute inset-0 cursor-pointer`}
                    onClick={nextOffer}
                  >
                    <div className="relative w-full h-[400px] md:h-[500px] bg-background rounded-[2.5rem] overflow-hidden modern-shadow border-4 border-background group">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        priority
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Offer Overlay */}
                      <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/10 to-transparent" />

                      {/* Top Badges */}
                      <div className="absolute top-6 left-6 right-6 flex justify-between items-start">
                        <div className="bg-primary px-4 py-1.5 rounded-full flex items-center gap-2 shadow-xl">
                          <Sparkles className="w-3 h-3 text-primary-foreground fill-current" />
                          <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-primary-foreground">
                            {item.offer}
                          </span>
                        </div>
                        <div className="w-10 h-10 rounded-full glass border border-white/20 flex items-center justify-center text-white">
                          <Sparkles className="w-4 h-4" />
                        </div>
                      </div>

                      {/* Bottom Metadata */}
                      <div className="absolute bottom-6 left-6 right-6 space-y-3">
                        <div className="space-y-1">
                          <p className="text-primary font-black uppercase tracking-[0.3em] text-[8px] md:text-[10px]">
                            {item.tag}
                          </p>
                          <h3 className="text-white text-2xl sm:text-3xl md:text-5xl font-black font-heading leading-tight tracking-tighter">
                            {item.name}
                          </h3>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-white text-2xl md:text-3xl font-black font-mono tracking-tighter">
                            ₹{item.price}
                          </span>
                          {item.originalPrice > item.price && (
                            <span className="text-white/40 text-sm md:text-lg line-through font-medium">
                              ₹{item.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Premium Announcement Banner Carousel — below the hero grid */}
      <div className="mt-12 border-t border-foreground/10 pt-10">
        <div className="flex items-center justify-between mb-4 px-[7.5vw]">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-primary animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.35em] text-primary">
              Special Offers &amp; Announcements
            </span>
          </div>
          {/* Dot indicators */}
          <div className="flex items-center gap-1.5 mr-1">
            {ANNOUNCEMENTS.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveBanner(i)}
                className="transition-all duration-300 rounded-full"
                style={{
                  width: i === activeBanner ? 20 : 6,
                  height: 6,
                  backgroundColor:
                    i === activeBanner
                      ? "var(--color-primary)"
                      : "rgba(128,128,128,0.35)",
                }}
              />
            ))}
          </div>
        </div>

        {/* Scrollable cards — each card ~85vw, centered */}
        <div
          className="flex gap-4 overflow-x-auto no-scrollbar px-[7.5vw] pb-4 snap-x snap-mandatory"
          onScroll={(e) => {
            const el = e.currentTarget;
            const idx = Math.round(
              el.scrollLeft / (el.scrollWidth / ANNOUNCEMENTS.length),
            );
            setActiveBanner(idx);
          }}
        >
          {ANNOUNCEMENTS.map((offer) => (
            <Link
              key={offer.id}
              href={offer.href}
              className="relative shrink-0 w-[85vw] h-40 sm:h-44 rounded-4xl overflow-hidden shadow-2xl snap-center group cursor-pointer"
            >
              <imgs
                src={offer.image}
                alt={offer.title}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(120deg, ${offer.overlayFrom} 0%, ${offer.overlayTo} 100%)`,
                }}
              />
              <div
                className="absolute inset-0 opacity-[0.04] pointer-events-none"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
                  backgroundSize: "160px 160px",
                }}
              />
              <div
                className="absolute -top-10 -right-10 w-36 h-36 rounded-full blur-2xl opacity-30 pointer-events-none"
                style={{ backgroundColor: offer.btnColor }}
              />
              <div className="relative h-full flex flex-col justify-between p-6 z-10">
                <div className="flex items-start justify-between">
                  <span
                    className="text-[8px] font-black uppercase tracking-[0.18em] px-3 py-1.5 rounded-full backdrop-blur-md"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.18)",
                      color: offer.textColor === "#000" ? "#000" : "#fff",
                      border: "1px solid rgba(255,255,255,0.2)",
                    }}
                  >
                    {offer.badge}
                  </span>
                  <div
                    className="w-9 h-9 rounded-full backdrop-blur-md flex items-center justify-center text-base"
                    style={{
                      backgroundColor: "rgba(255,255,255,0.12)",
                      border: "1px solid rgba(255,255,255,0.18)",
                    }}
                  >
                    {offer.emoji}
                  </div>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <h3
                      className="text-xl sm:text-2xl font-black tracking-tight leading-tight mb-1 font-heading"
                      style={{
                        color: offer.textColor === "#000" ? "#000" : "#fff",
                      }}
                    >
                      {offer.title}
                    </h3>
                    <p
                      className="text-[12px] font-medium leading-snug line-clamp-2"
                      style={{
                        color:
                          offer.textColor === "#000"
                            ? "rgba(0,0,0,0.65)"
                            : offer.textColor === "#E6B325"
                              ? "rgba(230,179,37,0.9)"
                              : "rgba(255,255,255,0.82)",
                      }}
                    >
                      {offer.subtitle}
                    </p>
                  </div>
                  <div
                    className="shrink-0 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl"
                    style={{ backgroundColor: offer.btnColor }}
                  >
                    <ArrowRight
                      className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-0.5"
                      style={{ color: offer.btnIconColor }}
                    />
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      <style jsx global>{`
        .font-heading {
          font-family: "Syne", sans-serif;
        }
      `}</style>
    </section>
  );
}
