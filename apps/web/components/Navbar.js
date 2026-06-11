"use client";

import Link from "next/link";
import {
  ShoppingBag,
  Menu,
  Crown,
  Sun,
  Moon,
  ArrowRight,
  User,
} from "lucide-react";
import { useSelector } from "react-redux";
import { selectCartCount } from "@/features/cart/cartSlice";
import { selectActiveRestaurant } from "@/features/restaurant/restaurantSlice";
import { Button } from "./ui/button";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import AuthModal from "./AuthModal";

export default function Navbar() {
  const cartCount = useSelector(selectCartCount);
  const activeRestaurant = useSelector(selectActiveRestaurant);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const [theme, setTheme] = useState("dark");
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState(null);
  const pathname = usePathname();

  useEffect(() => {
    setMounted(true);
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.add("light");
    }

    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  useEffect(() => {
    if (activeRestaurant) {
      document.title = `${activeRestaurant.name} | Premium Dining & Table Booking`;
      
      const primaryColor = theme === "dark" ? activeRestaurant.colors.dark : activeRestaurant.colors.light;
      document.documentElement.style.setProperty('--primary', primaryColor);
      document.documentElement.style.setProperty('--ring', primaryColor);
    }
  }, [activeRestaurant, theme]);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
      document.documentElement.classList.remove("light");
    } else {
      document.documentElement.classList.add("light");
      document.documentElement.classList.remove("dark");
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openAuth = (mode) => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  const navLinkClass = (path) => `
    text-[11px] font-black tracking-[0.2em] uppercase transition-all duration-300
    ${pathname === path ? "text-primary" : "text-foreground/40 hover:text-foreground hover:scale-105"}
  `;

  if (!mounted) return null;

  return (
    <>
      <header
        className={`fixed top-0 w-full z-100 transition-all duration-500 px-4 py-2 md:px-8 md:py-4`}
      >
        <nav
          className={`
            container mx-auto max-w-6xl h-12 md:h-16 px-4 md:px-6 flex items-center justify-between rounded-full border border-border/50 transition-all duration-500
            ${isScrolled ? "bg-background/80 backdrop-blur-2xl shadow-2xl scale-[0.98] md:scale-100" : "bg-transparent border-transparent"}
          `}
        >
          {/* Brand - Scaled for Mobile */}
          <Link href="/" className="group flex items-center gap-2">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-primary rounded-xl flex items-center justify-center rotate-12 group-hover:rotate-0 transition-transform shadow-lg shadow-primary/20">
              <Crown className="w-4 h-4 md:w-5 md:h-5 text-primary-foreground" />
            </div>
            <span className="text-sm md:text-lg font-black tracking-tighter text-foreground group-hover:tracking-tight transition-all duration-500 font-heading uppercase">
              <span className="text-primary tracking-tighter">
                {activeRestaurant ? activeRestaurant.name : "MUGHL"}
              </span>
            </span>
          </Link>

          {/* Desktop Nav Only */}
          <div className="hidden lg:flex items-center gap-10">
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link href="/menu" className={navLinkClass("/menu")}>
              Menu
            </Link>
            <Link href="/book" className={navLinkClass("/book")}>
              Book Table
            </Link>
            <Link href="#about" className={navLinkClass("#about")}>
              Our Story
            </Link>
          </div>

          {/* Actions - Cleaned for Mobile */}
          <div className="flex items-center gap-2">
            <button
              onClick={toggleTheme}
              className="w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-foreground/40 hover:text-primary transition-all"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
            <div className="w-px h-4 bg-border mx-1 hidden sm:block" />

            {/* Native-like Mobile Profile Icon */}
            {user ? (
              <Link href="/profile">
                <div className="w-8 h-8 rounded-full border border-primary overflow-hidden flex items-center justify-center">
                  <img src="https://i.pravatar.cc/100" alt="Avatar" className="w-full h-full object-cover" />
                </div>
              </Link>
            ) : (
              <button
                onClick={() => openAuth("login")}
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center md:hidden text-foreground/40"
              >
                <User className="w-4 h-4" />
              </button>
            )}

            <div className="hidden sm:flex items-center gap-2">
              {user ? (
                <>
                  <Link href="/profile">
                    <button className="text-[9px] font-black uppercase tracking-widest text-primary hover:text-amber-500 px-3 transition-all font-heading">
                      {user.name}
                    </button>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-[9px] font-black uppercase tracking-widest text-red-500 hover:text-red-600 px-3 transition-all font-heading"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <button
                  onClick={() => openAuth("login")}
                  className="text-[9px] font-black uppercase tracking-widest text-foreground/40 hover:text-primary px-3 transition-all font-heading"
                >
                  Login
                </button>
              )}

              <Link href="/cart">
                <div className="relative w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all group">
                  <ShoppingBag
                    className="w-4 h-4 md:w-5 md:h-5"
                    strokeWidth={2}
                  />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-4 w-4 md:h-5 md:w-5 items-center justify-center rounded-full bg-primary text-[8px] md:text-[10px] font-black text-primary-foreground shadow-lg border-2 border-background">
                      {cartCount}
                    </span>
                  )}
                </div>
              </Link>

              {!user && (
                <Button
                  onClick={() => openAuth("signup")}
                  className="hidden md:flex h-12 px-8 rounded-full text-xs font-black tracking-widest uppercase group"
                >
                  Join Us{" "}
                  <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              )}
            </div>
          </div>
        </nav>
      </header>

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onLoginSuccess={(userData) => {
          setUser(userData);
          localStorage.setItem("user", JSON.stringify(userData));
        }}
      />
    </>
  );
}
