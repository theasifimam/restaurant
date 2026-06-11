import React from "react";
import { CheckCircle, Barcode, Home, Utensils, PlusCircle } from "lucide-react";
import { MENU_ITEMS } from "../booking.constants";
import styles from "../booking.module.css";

export default function SuccessScreen({
  bookingRef,
  selTable,
  selDate,
  selTime,
  guests,
  cart,
  grandTotal,
  T,
  isDark,
  onHome,
  onMenu,
  onNew,
}) {
  const tickBg = isDark ? "#161616" : "#FFFDF5";
  return (
    <div style={{ paddingTop: 16 }}>
      {/* Check */}
      <div className={styles.successTop}>
        <div
          className={styles.checkCircle}
          style={{ borderColor: "#10b981", backgroundColor: "rgba(16,185,129,0.1)" }}
        >
          <CheckCircle size={64} color="#10b981" />
        </div>
        <h2 className={styles.successTitle} style={{ color: T.text }}>
          Booking Confirmed!
        </h2>
        <p className={styles.successSub} style={{ color: T.subtext }}>
          Your table is reserved. Show this ticket at the entrance.
        </p>
      </div>

      {/* Digital Ticket */}
      <div className={styles.ticket} style={{ backgroundColor: tickBg, position: "relative", overflow: "hidden" }}>
        <div
          className={styles.tickBand}
          style={{ background: "linear-gradient(to right, #E6B325, #C99A1A)" }}
        />
        <div
          className={styles.cutL}
          style={{ backgroundColor: isDark ? "#0A0A0A" : "#F0EBE0" }}
        />
        <div
          className={styles.cutR}
          style={{ backgroundColor: isDark ? "#0A0A0A" : "#F0EBE0" }}
        />

        <div className={styles.tickHead}>
          <div className={styles.tickRest}>✦ MUGHL DINING ✦</div>
          <div className={styles.tickTable} style={{ color: "#E6B325" }}>
            TABLE {selTable}
          </div>
          <div className={styles.tickRef}>{bookingRef}</div>
        </div>

        <div
          className={styles.tickDash}
          style={{ borderColor: isDark ? "#2A2A2A" : "#E0D8C8" }}
        />

        <div className={styles.tickGrid}>
          {[
            {
              lbl: "DATE",
              val: selDate.toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }),
              hi: false,
            },
            { lbl: "TIME", val: selTime, hi: false },
            { lbl: "GUESTS", val: `${guests} Pax`, hi: false },
            { lbl: "STATUS", val: "CONFIRMED", hi: true },
          ].map((r) => (
            <div key={r.lbl} className={styles.tickCell}>
              <div className={styles.tickCellLbl}>{r.lbl}</div>
              <div
                className={styles.tickCellVal}
                style={{ color: r.hi ? "#10b981" : isDark ? "#FFF" : "#111" }}
              >
                {r.val}
              </div>
            </div>
          ))}
        </div>

        {cart.length > 0 && (
          <>
            <div
              className={styles.tickDash}
              style={{ borderColor: isDark ? "#2A2A2A" : "#E0D8C8" }}
            />
            <div className={styles.tickMealHdr}>PRE-ORDERED MEALS</div>
            {cart.map((c) => {
              const item = MENU_ITEMS.find((m) => m.id === c.id);
              return item ? (
                <div key={c.id} className={styles.tickMealRow}>
                  <div
                    className={styles.tickMealName}
                    style={{ color: isDark ? "#CCC" : "#555" }}
                  >
                    {item.name} × {c.qty}
                  </div>
                  <div
                    className={styles.tickMealPx}
                    style={{ color: isDark ? "#888" : "#777" }}
                  >
                    ${(item.price * c.qty).toFixed(2)}
                  </div>
                </div>
              ) : null;
            })}
          </>
        )}

        <div
          className={styles.tickDash}
          style={{ borderColor: isDark ? "#2A2A2A" : "#E0D8C8" }}
        />

        <div className={styles.tickTotal}>
          <div className={styles.tickTotalLbl} style={{ color: isDark ? "#777" : "#999" }}>
            TOTAL PAID
          </div>
          <div className={styles.tickTotalAmt} style={{ color: "#E6B325" }}>
            ${grandTotal.toFixed(2)}
          </div>
        </div>

        <div
          className={styles.tickBarArea}
          style={{ borderTopColor: isDark ? "#2A2A2A" : "#E0D8C8" }}
        >
          <Barcode size={72} color={isDark ? "#444" : "#CCC"} strokeWidth={1} />
          <div className={styles.tickBarRef} style={{ color: isDark ? "#444" : "#CCC" }}>
            {bookingRef}
          </div>
        </div>
      </div>

      {/* Action buttons */}
      <button className={styles.primaryBtn} onClick={onHome} style={{ cursor: "pointer", width: "100%" }}>
        <Home size={18} color="#000" />
        <span className={styles.primaryBtnTxt}>Return Home</span>
      </button>
      {cart.length === 0 && (
        <button
          className={styles.secondBtn}
          style={{ borderColor: T.border, cursor: "pointer", width: "100%", backgroundColor: "transparent" }}
          onClick={onMenu}
        >
          <Utensils size={18} color={T.text} />
          <span className={styles.secondBtnTxt} style={{ color: T.text }}>
            Browse Full Menu
          </span>
        </button>
      )}
      <button
        className={styles.secondBtn}
        style={{ borderColor: T.border, cursor: "pointer", width: "100%", backgroundColor: "transparent" }}
        onClick={onNew}
      >
        <PlusCircle size={18} color={T.text} />
        <span className={styles.secondBtnTxt} style={{ color: T.text }}>
          Make Another Booking
        </span>
      </button>
    </div>
  );
}
