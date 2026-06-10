"use client";

import { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  ArrowLeft,
  Sparkles,
  Calendar,
  Tag,
  ChevronRight,
  Check,
} from "lucide-react";
import { OFFERS_AND_ANNOUNCEMENTS } from "@/lib/offersData";
import { motion } from "framer-motion";

export default function OfferDetailPage({ params }) {
  const unwrappedParams = use(params);
  const offerId = unwrappedParams.id;

  const offer = OFFERS_AND_ANNOUNCEMENTS.find((o) => o.id === offerId);
  const [copied, setCopied] = useState(false);

  const handleCopyCoupon = () => {
    if (offer?.coupon) {
      navigator.clipboard.writeText(offer.coupon);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!offer) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center space-y-6">
          <h1 className="text-6xl font-black font-heading opacity-20 uppercase tracking-tighter">
            OFFER NOT FOUND
          </h1>
          <Link href="/">
            <Button
              variant="outline"
              className="rounded-full px-10 h-14 font-black uppercase tracking-widest text-xs"
            >
              Return Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-32 pb-40 relative overflow-hidden">
      <div className="absolute inset-0 bg-grain pointer-events-none opacity-[0.03]" />

      {/* Dynamic Background Blur */}
      <div className="absolute top-[20%] right-[-10%] w-[60vw] h-[60vw] bg-primary/5 rounded-full blur-[140px] -z-10 animate-pulse" />

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-foreground/40 hover:text-primary transition-all mb-12 font-black uppercase tracking-widest text-[10px] group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1" /> Return
          Home
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          {/* Left Side: Premium Image Container */}
          <div className="lg:col-span-5 relative aspect-square w-full max-w-lg mx-auto rounded-[3rem] overflow-hidden border-8 border-background bg-slate-100 dark:bg-slate-900 shadow-2xl">
            <Image
              src={offer.image}
              alt={offer.title}
              fill
              className="object-cover"
              priority
            />
            {/* Ambient vignette */}
            <div className="absolute inset-0 bg-linear-to-t from-black/50 via-transparent to-transparent" />
          </div>

          {/* Right Side: Narrative & Details */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                  {offer.tag}
                </span>
              </div>

              <h1 className="text-4xl md:text-6xl font-black font-heading tracking-tighter leading-tight uppercase text-foreground">
                {offer.title}
              </h1>

              <div className="flex items-center gap-3 text-foreground/40 text-xs font-bold uppercase tracking-wider">
                <Calendar className="w-4 h-4 text-primary" />
                <span>{offer.date}</span>
              </div>
            </div>

            <p className="text-xl md:text-2xl text-foreground/60 leading-relaxed font-light font-serif italic">
              "{offer.brief}"
            </p>

            <div className="h-px w-full bg-foreground/10" />

            <div className="space-y-6 text-sm md:text-base text-foreground/50 leading-relaxed font-medium">
              <p>{offer.description}</p>
            </div>

            {/* If there's a coupon, render a copy card */}
            {offer.coupon && (
              <div className="p-6 rounded-3xl border-2 border-dashed border-primary/20 bg-primary/5 flex flex-col sm:flex-row items-center justify-between gap-4 max-w-md">
                <div className="space-y-1 text-center sm:text-left">
                  <span className="text-[8px] font-black uppercase tracking-widest text-primary/60">
                    Promo Code
                  </span>
                  <div className="flex items-center gap-2 justify-center sm:justify-start">
                    <Tag className="w-4 h-4 text-primary" />
                    <span className="font-mono text-xl font-black tracking-wider text-foreground">
                      {offer.coupon}
                    </span>
                  </div>
                </div>
                <Button
                  onClick={handleCopyCoupon}
                  className={`h-12 px-6 rounded-xl font-black uppercase tracking-widest text-[10px] w-full sm:w-auto ${copied ? "bg-green-600 hover:bg-green-700" : "bg-primary"}`}
                >
                  {copied ? (
                    <span className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5" /> Copied!
                    </span>
                  ) : (
                    <span>Copy Promo Code</span>
                  )}
                </Button>
              </div>
            )}

            <div className="pt-4">
              <Link href={offer.link}>
                <Button
                  size="xl"
                  className="h-16 px-10 rounded-2xl font-black uppercase tracking-widest text-xs flex items-center justify-center gap-3 group shadow-2xl shadow-primary/20 w-full sm:w-auto"
                >
                  {offer.actionText}{" "}
                  <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .font-heading {
          font-family: "Syne", sans-serif;
        }
      `}</style>
    </div>
  );
}
