"use client";

import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { addToCart } from "@/features/cart/cartSlice";
import { Plus, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function FoodCard({ dish }) {
  const dispatch = useDispatch();

  const handleAdd = (e) => {
    e.preventDefault();
    dispatch(addToCart(dish));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white/[0.02] rounded-[2rem] p-3 transition-all duration-500 hover:bg-white/[0.04] border border-white/5 hover:border-primary/20 overflow-hidden"
    >
      <Link href={`/product/${dish.id}`} className="flex flex-col sm:flex-row gap-6 p-2">
        {/* Left/Top: Image Exhibit */}
        <div className="relative w-full sm:w-[50%] aspect-square sm:aspect-auto sm:h-52 overflow-hidden rounded-[2rem] bg-neutral-900 shadow-2xl">
          <Image
            src={dish.image}
            alt={dish.name}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
            sizes="(max-width: 768px) 100vw, 300px"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-60" />
          
          {/* Status Label */}
          <div className="absolute top-4 left-4 bg-primary/90 text-primary-foreground px-2 py-0.5 rounded-lg text-[7px] font-black tracking-widest uppercase">
            Signature
          </div>

          {/* Quick Add Overlay */}
          <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
             <button 
               onClick={handleAdd}
               className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center shadow-2xl hover:scale-110 transition-transform"
             >
                <Plus className="w-6 h-6" />
             </button>
          </div>
        </div>

        {/* Right/Bottom: Archive Identity */}
        <div className="flex-1 flex flex-col justify-center py-2">
          <div className="space-y-1 mb-4">
            <div className="flex items-center gap-2">
               <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">{dish.category}</span>
               <div className="h-px w-6 bg-primary/20" />
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-foreground font-heading tracking-tighter leading-tight group-hover:text-primary transition-colors">
              {dish.name}
            </h3>
          </div>

          <p className="text-[11px] text-foreground/40 line-clamp-2 leading-relaxed font-medium mb-6 max-w-[200px]">
            {dish.description}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex flex-col">
               <span className="text-[8px] font-black text-foreground/20 uppercase tracking-widest">Archive Price</span>
               <span className="text-xl font-black text-foreground tracking-tighter">₹{dish.price}</span>
            </div>
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-foreground/20 group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all">
               <ArrowUpRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </Link>

      {/* Background ID Number */}
      <div className="absolute bottom-[-10px] right-2 text-[6rem] font-black text-foreground/[0.02] select-none pointer-events-none font-heading leading-none">
         {dish.id.toString().padStart(2, '0')}
      </div>
    </motion.div>
  );
}
