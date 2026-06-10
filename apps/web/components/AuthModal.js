"use client";

import React, { useState } from "react";
import { X, Crown, Mail, Lock, User, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "./ui/button";

export default function AuthModal({ isOpen, onClose, initialMode = "login" }) {
   const [mode, setMode] = useState(initialMode);

   return (
      <AnimatePresence>
         {isOpen && (
            <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center sm:p-6">
               {/* Backdrop */}
               <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={onClose}
                  className="absolute inset-0 bg-background/60 backdrop-blur-3xl"
               />

               {/* Modal/Bottom Sheet Content */}
               <motion.div
                  initial={{ 
                    opacity: 0, 
                    y: typeof window !== 'undefined' && window.innerWidth < 640 ? "100%" : 30,
                    scale: typeof window !== 'undefined' && window.innerWidth < 640 ? 1 : 0.9 
                  }}
                  animate={{ 
                    opacity: 1, 
                    y: 0, 
                    scale: 1 
                  }}
                  exit={{ 
                    opacity: 0, 
                    y: typeof window !== 'undefined' && window.innerWidth < 640 ? "100%" : 30,
                    scale: typeof window !== 'undefined' && window.innerWidth < 640 ? 1 : 0.9 
                  }}
                  transition={{ type: "spring", damping: 25, stiffness: 300 }}
                  className="relative w-full max-w-md bg-background border border-border/50 rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-[0_80px_160px_-40px_rgba(0,0,0,0.3)] overflow-hidden"
               >
                  {/* Pull Handle for Native Mobile Feel */}
                  <div className="sm:hidden w-12 h-1.5 bg-foreground/10 rounded-full mx-auto mt-4 mb-2" />

                  {/* Header Area */}
                  <div className="relative pt-10 sm:pt-14 px-8 sm:px-10 pb-6 text-center border-b border-border/50">
                     <button
                        onClick={onClose}
                        className="hidden sm:flex absolute top-6 right-6 w-10 h-10 rounded-full glass border border-border items-center justify-center text-foreground/40 hover:text-primary transition-all z-20"
                     >
                        <X className="w-5 h-5" />
                     </button>

                     <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/5 border border-primary/20 mb-4">
                        <Crown className="w-3.5 h-3.5 text-primary" />
                        <span className="text-[9px] font-black uppercase tracking-[0.2em] text-primary">Master Access</span>
                     </div>

                     <h2 className="text-3xl sm:text-4xl font-black font-heading tracking-tighter mb-2">
                        {mode === "login" ? "Welcome." : "Join us."}
                     </h2>
                     <p className="text-[9px] font-black text-foreground/30 uppercase tracking-[0.2em]">
                        {mode === "login" ? "Identifying culinary digital authority" : "Creating your imperial archive credentials"}
                     </p>
                  </div>

                  <div className="p-8 sm:p-10 space-y-6">
                     <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                        {mode === "signup" && (
                           <div className="relative group">
                              <div className="absolute left-5 top-1/2 -translate-y-1/2 text-foreground/20 group-focus-within:text-primary transition-colors">
                                 <User className="w-4 h-4" />
                              </div>
                              <input
                                 type="text"
                                 placeholder="FULL NAME"
                                 className="w-full h-14 bg-foreground/[0.03] border border-transparent rounded-2xl pl-12 pr-6 outline-none focus:border-primary/40 focus:bg-background transition-all text-[10px] font-black tracking-widest placeholder:text-foreground/20"
                              />
                           </div>
                        )}

                        <div className="relative group">
                           <div className="absolute left-5 top-1/2 -translate-y-1/2 text-foreground/20 group-focus-within:text-primary transition-colors">
                              <Mail className="w-4 h-4" />
                           </div>
                           <input
                              type="email"
                              placeholder="EMAIL ARCHIVE"
                              className="w-full h-14 bg-foreground/[0.03] border border-transparent rounded-2xl pl-12 pr-6 outline-none focus:border-primary/40 focus:bg-background transition-all text-[10px] font-black tracking-widest placeholder:text-foreground/20"
                           />
                        </div>

                        <div className="relative group">
                           <div className="absolute left-5 top-1/2 -translate-y-1/2 text-foreground/20 group-focus-within:text-primary transition-colors">
                              <Lock className="w-4 h-4" />
                           </div>
                           <input
                              type="password"
                              placeholder="SECURITY KEY"
                              className="w-full h-14 bg-foreground/[0.03] border border-transparent rounded-2xl pl-12 pr-6 outline-none focus:border-primary/40 focus:bg-background transition-all text-[10px] font-black tracking-widest placeholder:text-foreground/20"
                           />
                        </div>

                        <div className="pt-2">
                           <Button className="w-full h-16 rounded-2xl text-[11px] font-black tracking-[0.2em] uppercase shadow-xl group flex items-center justify-center gap-3">
                              {mode === "login" ? "Begin Experience" : "Confirm Archives"}
                              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                           </Button>
                        </div>
                     </form>

                     <div className="text-center pb-2">
                        <p className="text-[9px] font-black uppercase tracking-[0.2em] text-foreground/20">
                           {mode === "login" ? "New to the archive?" : "Already an artisan?"}
                        </p>
                        <button
                           onClick={() => setMode(mode === "login" ? "signup" : "login")}
                           className="mt-2 text-[10px] font-black text-primary hover:text-amber-500 transition-colors uppercase tracking-widest"
                        >
                           {mode === "login" ? "Request Membership" : "Entry Access"}
                        </button>
                     </div>
                  </div>
               </motion.div>
            </div>
         )}

         <style jsx global>{`
           .font-heading { font-family: 'Syne', sans-serif; }
         `}</style>
      </AnimatePresence>
   );
}
