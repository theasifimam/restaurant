import React from "react";
import { CreditCard, Calendar, Clock, LayoutGrid, Users, Smartphone, AtSign, ShieldCheck } from "lucide-react";
import { RESERVATION_FEE, MENU_ITEMS } from "../booking.constants";
import styles from "../booking.module.css";
import { StepHeading, InputRow, Label } from "./CommonComponents";

export default function Step4({
  selDate,
  selTime,
  selTable,
  guests,
  cart,
  mealTotal,
  grandTotal,
  payMethod,
  cardNum,
  expiry,
  cvv,
  upiId,
  onPayMethod,
  onCardNum,
  onExpiry,
  onCvv,
  onUpiId,
  T,
  isDark,
}) {
  return (
    <>
      <StepHeading
        icon={CreditCard}
        title="Confirm & Pay"
        sub="Review your booking summary and complete the reservation fee to secure your table."
        T={T}
      />

      {/* Summary card */}
      <div
        className={styles.sumCard}
        style={{ backgroundColor: T.glass, borderColor: T.border }}
      >
        <div className={styles.sumTitle} style={{ color: T.subtext }}>BOOKING SUMMARY</div>

        {[
          {
            icon: Calendar,
            label: "Date",
            val: selDate.toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
            }),
          },
          { icon: Clock, label: "Time", val: selTime },
          { icon: LayoutGrid, label: "Table", val: `Table ${selTable}` },
          { icon: Users, label: "Guests", val: `${guests} guests` },
        ].map((r) => {
          const Icon = r.icon;
          return (
            <div key={r.label} className={styles.sumRow}>
              <Icon size={15} color={T.subtext} />
              <div className={styles.sumLbl} style={{ color: T.subtext }}>{r.label}</div>
              <div className={styles.sumVal} style={{ color: T.text }}>{r.val}</div>
            </div>
          );
        })}

        {cart.length > 0 && (
          <>
            <div className={styles.dash} style={{ borderColor: T.border }} />
            <div className={styles.sumMealsTitle} style={{ color: T.subtext }}>
              PRE-ORDERED MEALS
            </div>
            {cart.map((c) => {
              const item = MENU_ITEMS.find((m) => m.id === c.id);
              return item ? (
                <div key={c.id} className={styles.sumMealRow}>
                  <div className={styles.sumMealName} style={{ color: T.text }}>
                    {item.name} × {c.qty}
                  </div>
                  <div className={styles.sumMealPx} style={{ color: T.subtext }}>
                    ${(item.price * c.qty).toFixed(2)}
                  </div>
                </div>
              ) : null;
            })}
          </>
        )}

        <div className={styles.dash} style={{ borderColor: T.border }} />

        <div className={styles.sumTotals}>
          <div>
            <div className={styles.sumFeeNote} style={{ color: T.subtext }}>
              Reservation fee (refundable)
            </div>
            {mealTotal > 0 && (
              <div className={styles.sumFeeNote} style={{ color: T.subtext }}>
                Meals pre-order
              </div>
            )}
            <div className={styles.sumGrandLbl} style={{ color: T.text }}>
              Total Due Now
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <div className={styles.sumFeeAmt} style={{ color: T.subtext }}>
              ${RESERVATION_FEE.toFixed(2)}
            </div>
            {mealTotal > 0 && (
              <div className={styles.sumFeeAmt} style={{ color: T.subtext }}>
                ${mealTotal.toFixed(2)}
              </div>
            )}
            <div className={styles.sumGrandAmt} style={{ color: T.tint }}>
              ${grandTotal.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Payment method */}
      <Label text="PAYMENT METHOD" color={T.subtext} />
      <div className={styles.payRow}>
        {[
          { key: "card", icon: CreditCard, label: "Credit / Debit Card" },
          { key: "upi", icon: Smartphone, label: "UPI / Wallet" },
        ].map((m) => {
          const sel = payMethod === m.key;
          const Icon = m.icon;
          return (
            <button
              key={m.key}
              className={styles.payBtn}
              style={{
                borderColor: sel ? T.tint : T.border,
                backgroundColor: sel ? T.tint + "14" : "transparent",
                cursor: "pointer",
              }}
              onClick={() => onPayMethod(m.key)}
            >
              <Icon size={20} color={sel ? T.tint : T.subtext} />
              <div className={styles.payBtnLbl} style={{ color: sel ? T.text : T.subtext }}>
                {m.label}
              </div>
            </button>
          );
        })}
      </div>

      {payMethod === "card" ? (
        <>
          <Label text="CARD NUMBER" color={T.subtext} />
          <InputRow icon={CreditCard} border={T.border}>
            <input
              className={styles.input}
              style={{ color: T.text, backgroundColor: "transparent", border: "none", outline: "none", width: "100%" }}
              placeholder="0000 0000 0000 0000"
              type="text"
              maxLength={16}
              value={cardNum}
              onChange={(e) => onCardNum(e.target.value.replace(/\D/g, ''))}
            />
          </InputRow>
          <div className={styles.twoCol}>
            <div style={{ flex: 1 }}>
              <Label text="EXPIRY" color={T.subtext} />
              <div className={styles.inputRow} style={{ borderBottomColor: T.border }}>
                <input
                  className={styles.input}
                  style={{ color: T.text, backgroundColor: "transparent", border: "none", outline: "none", width: "100%" }}
                  placeholder="MM / YY"
                  maxLength={5}
                  value={expiry}
                  onChange={(e) => onExpiry(e.target.value)}
                />
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <Label text="CVV" color={T.subtext} />
              <div className={styles.inputRow} style={{ borderBottomColor: T.border }}>
                <input
                  className={styles.input}
                  style={{ color: T.text, backgroundColor: "transparent", border: "none", outline: "none", width: "100%" }}
                  placeholder="• • •"
                  type="password"
                  maxLength={3}
                  value={cvv}
                  onChange={(e) => onCvv(e.target.value.replace(/\D/g, ''))}
                />
              </div>
            </div>
          </div>
        </>
      ) : (
        <>
          <Label text="UPI ID" color={T.subtext} />
          <InputRow icon={AtSign} border={T.border}>
            <input
              className={styles.input}
              style={{ color: T.text, backgroundColor: "transparent", border: "none", outline: "none", width: "100%" }}
              placeholder="yourname@bank"
              autoCapitalize="none"
              value={upiId}
              onChange={(e) => onUpiId(e.target.value)}
            />
          </InputRow>
        </>
      )}

      {/* Secure badge */}
      <div className={styles.secureBadge}>
        <ShieldCheck size={14} color="#10b981" />
        <div className={styles.secureTxt} style={{ color: T.subtext }}>
          Payment info is encrypted and never stored on our servers.
        </div>
      </div>
    </>
  );
}
