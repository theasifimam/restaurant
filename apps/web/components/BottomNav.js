"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, UtensilsCrossed, ShoppingBag, Calendar } from "lucide-react";
import { useSelector } from "react-redux";
import { selectCartCount } from "@/features/cart/cartSlice";
import { motion } from "framer-motion";

export default function BottomNav() {
  const pathname = usePathname();
  const cartCount = useSelector(selectCartCount);

  const tabs = [
    { name: "Home", path: "/", icon: Home },
    { name: "Menu", path: "/menu", icon: UtensilsCrossed },
    { name: "Book", path: "/book", icon: Calendar },
    { name: "Order", path: "/cart", icon: ShoppingBag, count: cartCount },
  ];

  if (pathname?.startsWith('/book')) return null;

  return (
    <nav className="sm:hidden fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2.5rem)] max-w-sm z-150">
      <div className="bg-background/80 backdrop-blur-3xl border border-border/50 rounded-full h-16 flex items-center justify-around px-2 shadow-[0_20px_50px_rgba(0,0,0,0.3)] relative overflow-hidden group">
        {/* Subtle Glow Background */}
        <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        {tabs.map((tab) => {
          const isActive = pathname === tab.path;
          const Icon = tab.icon;

          return (
            <Link
              key={tab.name}
              href={tab.path}
              className="relative flex flex-col items-center justify-center p-2 rounded-full transition-all active:scale-90"
            >
              <div
                className={`
                relative w-12 h-10 flex items-center justify-center rounded-full transition-all duration-500
                ${isActive ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20 scale-105" : "text-foreground/30"}
              `}
              >
                <Icon
                  className={`w-5 h-5 ${isActive ? "stroke-[2.5px]" : "stroke-2"}`}
                />

                {tab.count > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[8px] font-black text-white shadow-lg border-2 border-background animate-pulse">
                    {tab.count}
                  </span>
                )}
              </div>

              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute -bottom-1.5 w-1 h-1 bg-primary rounded-full"
                />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
