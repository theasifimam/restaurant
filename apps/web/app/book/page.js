"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Bike, ArrowLeft, ArrowRight, Lock } from "lucide-react";
import styles from "./booking.module.css";

import {
  TABLE_LAYOUT,
  STEP_LABELS,
  RESERVATION_FEE,
  makeDaysList,
  genRef,
} from "./booking.constants";
import { ProgressBar } from "./components/CommonComponents";
import Step1 from "./components/Step1";
import Step2 from "./components/Step2";
import Step3 from "./components/Step3";
import Step4 from "./components/Step4";
import SuccessScreen from "./components/SuccessScreen";

export default function BookingPage() {
  const [mounted, setMounted] = useState(false);
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    setMounted(true);
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };
    checkTheme();

    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  const T = {
    text: isDark ? "#FFFFFF" : "#000000",
    subtext: isDark ? "#A3A3A3" : "#666666",
    tint: "#E6B325",
    border: isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)",
    glass: isDark ? "rgba(25,25,25,0.8)" : "rgba(255,255,255,0.8)",
  };
  const bg = isDark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.05)";

  const router = useRouter();

  const [step, setStep] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  // ── Step 1 ───────────────────────────────────────────────────────
  const daysList = useMemo(() => makeDaysList(), []);
  const [selDate, setSelDate] = useState(new Date());
  const [selTime, setSelTime] = useState("6:00 PM");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(2);
  const [vehicle, setVehicle] = useState("Car");

  // ── Step 2 ───────────────────────────────────────────────────────
  const [selTable, setSelTable] = useState(null);

  // ── Step 3 ───────────────────────────────────────────────────────
  const [cart, setCart] = useState([]);

  // ── Step 4 ───────────────────────────────────────────────────────
  const [payMethod, setPayMethod] = useState("card");
  const [cardNum, setCardNum] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [upiId, setUpiId] = useState("");
  const [bookingRef, setBookingRef] = useState("");

  // ── Derived ──────────────────────────────────────────────────────
  const bookedTables = useMemo(() => {
    const hash =
      selDate.getDate() +
      selTime.length +
      parseInt(selTime.replace(/\D/g, "") || "0");
    return TABLE_LAYOUT.filter((_, i) => (i + hash) % 3 === 0).map((t) => t.id);
  }, [selDate, selTime]);

  const cartMap = useMemo(() => {
    const m = {};
    cart.forEach((c) => {
      m[c.id] = c.qty;
    });
    return m;
  }, [cart]);

  // Helper lookup
  function MENU_ITEMS_LOOKUP(id) {
    const lookup = {
      m1: 18.99,
      m2: 14.99,
      m3: 3.99,
      m4: 9.99,
      m5: 12.99,
      m6: 3.49,
      m7: 4.99,
      m8: 5.99,
      m9: 2.99,
      m10: 16.99,
    };
    return lookup[id] ? { price: lookup[id] } : null;
  }

  const mealTotal = useMemo(
    () =>
      cart.reduce((s, c) => {
        const item = MENU_ITEMS_LOOKUP(c.id);
        return s + (item ? item.price * c.qty : 0);
      }, 0),
    [cart],
  );

  const grandTotal = RESERVATION_FEE + mealTotal;

  // ── Validation ───────────────────────────────────────────────────
  const step0Valid = name.trim().length > 0 && phone.trim().length > 0;
  const step1Valid = !!selTable;
  const step3Valid =
    payMethod === "card"
      ? cardNum.trim().length >= 16 &&
        expiry.trim().length >= 4 &&
        cvv.trim().length >= 3
      : upiId.trim().includes("@");

  // ── Navigation ───────────────────────────────────────────────────
  const goNext = () => setStep((s) => Math.min(3, s + 1));
  const goBack = () => setStep((s) => Math.max(0, s - 1));

  // ── Cart handler ─────────────────────────────────────────────────
  const setQty = (id, delta) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id);
      if (!existing) {
        return delta > 0 ? [...prev, { id, qty: 1 }] : prev;
      }
      const nq = existing.qty + delta;
      if (nq <= 0) return prev.filter((c) => c.id !== id);
      return prev.map((c) => (c.id === id ? { ...c, qty: nq } : c));
    });
  };

  // ── Confirm ──────────────────────────────────────────────────────
  const handlePay = () => {
    setBookingRef(genRef(selTable || "XX", selTime));
    setIsSuccess(true);
  };

  const handleReset = () => {
    setIsSuccess(false);
    setStep(0);
    setSelDate(new Date());
    setSelTime("6:00 PM");
    setName("");
    setPhone("");
    setGuests(2);
    setVehicle("Car");
    setSelTable(null);
    setCart([]);
    setCardNum("");
    setExpiry("");
    setCvv("");
    setUpiId("");
  };

  const canNext = [step0Valid, step1Valid, true, step3Valid][step] ?? true;

  return (
    <div
      className={styles.root}
      style={{ backgroundColor: isDark ? "#111" : "#FAFAFA", color: T.text }}
    >
      {/* Background Gradient */}
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background: isDark
            ? "linear-gradient(to bottom, #333 0%, #111 80%, #000 100%)"
            : "linear-gradient(to bottom, #FFF 0%, #FAFAFA 80%, #F0F0F0 100%)",
          zIndex: -2,
        }}
      />
      <div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          background:
            "linear-gradient(to right, rgba(230,179,37,0.09) 0%, transparent 70%)",
          zIndex: -1,
        }}
      />

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          maxWidth: 720,
          margin: "0 auto",
          width: "100%",
          height: "100%",
          paddingTop: 50,
        }}
      >
        {isSuccess ? (
          <div className={styles.scroll} style={{ paddingBottom: 60 }}>
            <SuccessScreen
              bookingRef={bookingRef}
              selTable={selTable}
              selDate={selDate}
              selTime={selTime}
              guests={guests}
              cart={cart}
              grandTotal={grandTotal}
              T={T}
              isDark={isDark}
              onHome={() => router.push("/")}
              onMenu={() => router.push("/menu")}
              onNew={handleReset}
            />
          </div>
        ) : (
          <>
            {/* FIXED HEADER */}
            <div
              className={styles.topBar}
              style={{ borderBottomColor: T.border, paddingTop: 16 }}
            >
              <div className={styles.topBarInner}>
                <div>
                  <h1 className={styles.topTitle} style={{ color: T.text }}>
                    Reserve A Table
                  </h1>
                  <div className={styles.topSub} style={{ color: T.subtext }}>
                    Step {step + 1} of {STEP_LABELS.length} —{" "}
                    {STEP_LABELS[step]}
                  </div>
                </div>
                <button
                  className={styles.skipBtn}
                  style={{
                    borderColor: T.border,
                    cursor: "pointer",
                    background: "none",
                  }}
                  onClick={() => router.push("/menu")}
                >
                  <Bike size={14} color={T.tint} />
                  <span
                    className={styles.skipBtnText}
                    style={{ color: T.subtext }}
                  >
                    Order Home
                  </span>
                </button>
              </div>
              <div className={styles.progressWrap}>
                <ProgressBar step={step} colors={T} />
              </div>
            </div>

            {/* STEP CONTENT */}
            <div className={styles.stepBody}>
              <div className={styles.scroll}>
                {step === 0 && (
                  <Step1
                    daysList={daysList}
                    selDate={selDate}
                    selTime={selTime}
                    name={name}
                    phone={phone}
                    guests={guests}
                    vehicle={vehicle}
                    onDate={(d) => {
                      setSelDate(d);
                      setSelTable(null);
                    }}
                    onTime={(t) => {
                      setSelTime(t);
                      setSelTable(null);
                    }}
                    onName={setName}
                    onPhone={setPhone}
                    onGuests={(d) =>
                      setGuests((g) => Math.max(1, Math.min(12, g + d)))
                    }
                    onVehicle={setVehicle}
                    T={T}
                    bg={bg}
                  />
                )}
                {step === 1 && (
                  <Step2
                    bookedTables={bookedTables}
                    selTable={selTable}
                    guests={guests}
                    onSelect={(id, cap) => {
                      setSelTable((prev) => (prev === id ? null : id));
                      setGuests(cap);
                    }}
                    T={T}
                    isDark={isDark}
                  />
                )}
                {step === 2 && (
                  <Step3
                    cartMap={cartMap}
                    mealTotal={mealTotal}
                    onQty={setQty}
                    T={T}
                    isDark={isDark}
                  />
                )}
                {step === 3 && (
                  <Step4
                    selDate={selDate}
                    selTime={selTime}
                    selTable={selTable}
                    guests={guests}
                    cart={cart}
                    mealTotal={mealTotal}
                    grandTotal={grandTotal}
                    payMethod={payMethod}
                    cardNum={cardNum}
                    expiry={expiry}
                    cvv={cvv}
                    upiId={upiId}
                    onPayMethod={setPayMethod}
                    onCardNum={setCardNum}
                    onExpiry={setExpiry}
                    onCvv={setCvv}
                    onUpiId={setUpiId}
                    T={T}
                    isDark={isDark}
                  />
                )}
                <div style={{ height: 20 }} />
              </div>
            </div>

            {/* FIXED BOTTOM NAV */}
            <div
              className={styles.bottomBar}
              style={{
                borderTopColor: "transparent",
                backgroundColor: "transparent",
                paddingBottom: 16,
              }}
            >
              <div className={styles.navRow}>
                {step > 0 ? (
                  <button
                    className={styles.backBtn}
                    style={{
                      borderColor: T.border,
                      cursor: "pointer",
                      background: "none",
                    }}
                    onClick={goBack}
                  >
                    <ArrowLeft size={18} color={T.text} />
                    <span
                      className={styles.backBtnTxt}
                      style={{ color: T.text }}
                    >
                      Back
                    </span>
                  </button>
                ) : (
                  <div style={{ flex: 0.4 }} />
                )}

                {step < 3 ? (
                  <button
                    className={`${styles.nextBtn} ${!canNext ? styles.nextBtnDisabled : ""}`}
                    onClick={canNext ? goNext : undefined}
                    style={{
                      cursor: canNext ? "pointer" : "not-allowed",
                      opacity: canNext ? 1 : 0.5,
                      border: "none",
                    }}
                  >
                    <span className={styles.nextBtnTxt}>
                      {step === 2
                        ? cart.length > 0
                          ? "Review & Pay"
                          : "Skip & Pay"
                        : "Continue"}
                    </span>
                    <ArrowRight size={18} color="#000" />
                  </button>
                ) : (
                  <button
                    className={`${styles.nextBtn} ${!canNext ? styles.nextBtnDisabled : ""}`}
                    onClick={canNext ? handlePay : undefined}
                    style={{
                      cursor: canNext ? "pointer" : "not-allowed",
                      opacity: canNext ? 1 : 0.5,
                      border: "none",
                    }}
                  >
                    <Lock size={16} color="#000" />
                    <span className={styles.nextBtnTxt}>
                      Pay ${grandTotal.toFixed(2)}
                    </span>
                  </button>
                )}
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
