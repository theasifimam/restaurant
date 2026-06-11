"use client";

import { useSelector } from "react-redux";
import { selectActiveRestaurant } from "@/features/restaurant/restaurantSlice";

export default function AboutSection() {
  const activeRestaurant = useSelector(selectActiveRestaurant);

  return (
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
                {activeRestaurant
                  ? activeRestaurant.name.split(" ")[0]
                  : "Oasis"}
              </p>
              <p className="text-sm text-foreground/80 font-serif italic">
                "A comforting stop for every weary traveler."
              </p>
            </div>
          </div>

          {/* Text Side */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass border-border">
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  Our Philosophy
                </span>
              </div>
              <h2 className="text-4xl md:text-7xl font-black font-heading tracking-tighter leading-none">
                A Restful <br />
                <span className="text-foreground/20 italic font-serif">
                  Stop.
                </span>
              </h2>
            </div>

            <p className="text-xl text-foreground/60 font-light font-serif italic leading-relaxed">
              "We believe that a highway journey should be complemented by
              exceptional food and a welcoming atmosphere, bridging the gap
              between convenience and culinary delight."
            </p>

            <div className="space-y-6 text-sm text-foreground/50 leading-relaxed max-w-md">
              <p>
                Strategically located to serve both travelers and locals, we
                offer a spacious, relaxing environment where you can stretch
                your legs and enjoy freshly prepared, authentic meals.
              </p>
              <p>
                Pre-order your food on the go so it's ready when you arrive,
                or book a table to ensure a comfortable dining experience for
                your family. Your perfect journey starts with a great meal.
              </p>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-black font-heading text-foreground">
                  100%
                </p>
                <p className="text-[9px] font-black uppercase tracking-widest text-primary mt-1">
                  Authentic
                </p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-black font-heading text-foreground">
                  24k
                </p>
                <p className="text-[9px] font-black uppercase tracking-widest text-primary mt-1">
                  Standard
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
