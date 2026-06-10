"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "./ui/button";
import { ArrowRight, ChevronRight, Sparkles, Zap } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { selectActiveRestaurant } from "@/features/restaurant/restaurantSlice";
import { OFFERS_AND_ANNOUNCEMENTS } from "@/lib/offersData";

const OFFER_ITEMS = [
  {
    id: '1',
    name: 'Shahi Biryani',
    offer: 'Free Drinks',
    price: 280,
    originalPrice: 350,
    image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=800&auto=format&fit=crop',
    tag: 'Family Dine-in'
  },
  {
    id: '2',
    name: 'Galouti Kebab',
    offer: 'Quick Serve',
    price: 280,
    originalPrice: 560,
    image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=800&auto=format&fit=crop',
    tag: 'Traveler\'s Combo'
  },
  {
    id: '3',
    name: 'Nihari Gosht',
    offer: 'Local Favorite',
    price: 420,
    originalPrice: 420,
    image: 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?q=80&w=800&auto=format&fit=crop',
    tag: 'Highway Special'
  }
];

export default function HeroSection() {
   const [activeIndex, setActiveIndex] = useState(0);
   const [bannerIndex, setBannerIndex] = useState(0);
   const activeRestaurant = useSelector(selectActiveRestaurant);

   const nextOffer = () => {
      setActiveIndex((prev) => (prev + 1) % OFFER_ITEMS.length);
   };

   useEffect(() => {
      const interval = setInterval(() => {
         setBannerIndex((prev) => (prev + 1) % OFFERS_AND_ANNOUNCEMENTS.length);
      }, 6000);
      return () => clearInterval(interval);
   }, []);

   const currentBanner = OFFERS_AND_ANNOUNCEMENTS[bannerIndex];

   return (
      <section className="relative min-h-[85vh] flex flex-col justify-center pt-32 pb-20 overflow-hidden bg-background">
         {/* Background Decor */}
         <div className="absolute top-0 right-0 w-[50%] h-full bg-slate-50 dark:bg-slate-900/50 -skew-x-6 translate-x-20 -z-10 hidden md:block" />
         
         <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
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
                        {activeRestaurant ? `Open Daily: ${activeRestaurant.opening_hours.Monday}` : "Open 24/7 For You"}
                     </span>
                  </div>

                  <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.9] tracking-tighter font-heading text-foreground uppercase">
                     The Perfect <br />
                     <span className="text-gradient">Highway</span> <br />
                     {activeRestaurant ? activeRestaurant.name.split(" ")[0] : "Oasis"}.
                  </h1>
               </motion.div>

               <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.1 }}
                  className="text-lg text-foreground/40 font-medium max-w-md leading-relaxed"
               >
                  Whether you're a weary traveler seeking rest or a local craving authentic flavors. Book your table or pre-order to save time on your journey.
               </motion.p>

               <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="flex flex-col sm:flex-row items-center gap-4"
               >
                  <Link href="#menu-archive" className="w-full sm:w-auto">
                     <Button size="lg" className="w-full sm:w-auto h-16 px-10 rounded-2xl sm:rounded-full text-base font-black tracking-widest uppercase shadow-2xl group flex items-center justify-center gap-3">
                        Pre-order Food <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-2" />
                     </Button>
                  </Link>
                  <Link href="/book" className="w-full sm:w-auto">
                     <Button variant="outline" size="lg" className="w-full sm:w-auto h-16 px-10 rounded-2xl sm:rounded-full text-base font-black tracking-widest uppercase shadow-xl hover:bg-primary/5 flex items-center justify-center gap-3 border-2 border-primary/20">
                        Book a Table
                     </Button>
                  </Link>
                  <button onClick={nextOffer} className="flex items-center gap-3 group ml-2 mt-4 sm:mt-0">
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
                        const diff = (idx - activeIndex + OFFER_ITEMS.length) % OFFER_ITEMS.length;
                        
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
                                 zIndex: OFFER_ITEMS.length - diff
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
                                       <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-primary-foreground">{item.offer}</span>
                                    </div>
                                    <div className="w-10 h-10 rounded-full glass border border-white/20 flex items-center justify-center text-white">
                                       <Sparkles className="w-4 h-4" />
                                    </div>
                                 </div>

                                 {/* Bottom Metadata */}
                                 <div className="absolute bottom-6 left-6 right-6 space-y-3">
                                    <div className="space-y-1">
                                       <p className="text-primary font-black uppercase tracking-[0.3em] text-[8px] md:text-[10px]">{item.tag}</p>
                                       <h3 className="text-white text-3xl md:text-5xl font-black font-heading leading-tight tracking-tighter">{item.name}</h3>
                                    </div>
                                    <div className="flex items-center gap-4">
                                       <span className="text-white text-2xl md:text-3xl font-black font-mono tracking-tighter">₹{item.price}</span>
                                       {item.originalPrice > item.price && (
                                          <span className="text-white/40 text-sm md:text-lg line-through font-medium">₹{item.originalPrice}</span>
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

         {/* Special Offers & Announcements Banner Section */}
         <div className="container mx-auto px-6 mt-16 md:mt-24 border-t border-foreground/10 pt-10">
            <div className="flex items-center gap-2 mb-6">
               <Sparkles className="w-4 h-4 text-primary animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">Special Offers & Announcements</span>
            </div>
            
            {/* Banner Slider Container */}
            <div className="relative overflow-hidden rounded-[2rem] border border-foreground/10 bg-slate-500/5 dark:bg-white/5 backdrop-blur-md min-h-[160px] md:min-h-[140px] flex flex-col md:flex-row items-center justify-between p-8 gap-6 shadow-xl shadow-black/10 transition-all duration-500">
               {/* Background Glow */}
               <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-primary/5 blur-[100px] rounded-full -z-10" />
               
               {/* Left/Content Side */}
               <div className="flex-1 space-y-2 text-left w-full">
                  <div className="flex items-center gap-3">
                     <span className="text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-primary/15 text-primary border border-primary/20">
                        {currentBanner.tag}
                     </span>
                     <span className="text-[10px] font-bold text-foreground/40 uppercase tracking-wider">{currentBanner.date}</span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-black font-heading uppercase tracking-tight text-foreground">{currentBanner.title}</h3>
                  <p className="text-sm text-foreground/60 max-w-3xl font-medium leading-relaxed">{currentBanner.brief}</p>
               </div>

               {/* Right/CTA Button Side */}
               <div className="flex items-center gap-6 shrink-0 w-full md:w-auto justify-between md:justify-end">
                  {/* Slider Dots */}
                  <div className="flex gap-2">
                     {OFFERS_AND_ANNOUNCEMENTS.map((_, idx) => (
                        <button 
                           key={idx}
                           onClick={() => setBannerIndex(idx)}
                           className={`h-2.5 rounded-full transition-all duration-300 ${idx === bannerIndex ? 'w-6 bg-primary' : 'w-2.5 bg-foreground/20'}`}
                        />
                     ))}
                  </div>
                  
                  <Link href={`/offers/${currentBanner.id}`}>
                     <Button size="lg" className="h-12 px-6 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-2 group shadow-lg shadow-primary/10">
                        View Details <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                     </Button>
                  </Link>
               </div>
            </div>
         </div>
         
         <style jsx global>{`
           .font-heading { font-family: 'Syne', sans-serif; }
         `}</style>
      </section>
   );
}
