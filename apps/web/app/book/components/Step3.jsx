import React from "react";
import { Utensils, Info, Minus, Plus } from "lucide-react";
import { MENU_ITEMS, MENU_CATEGORIES } from "../booking.constants";
import styles from "../booking.module.css";
import { StepHeading } from "./CommonComponents";

export default function Step3({ cartMap, mealTotal, onQty, T, isDark }) {
  return (
    <>
      <StepHeading
        icon={Utensils}
        title="What meals shall we serve?"
        sub="Pre-order dishes and they'll be ready the moment you arrive. This step is optional — you can always order at the table."
        T={T}
      />

      <div
        className={styles.optionalNote}
        style={{
          backgroundColor: isDark
            ? "rgba(255,255,255,0.05)"
            : "rgba(0,0,0,0.04)",
          borderColor: T.border,
        }}
      >
        <Info size={16} color={T.subtext} style={{ flexShrink: 0, marginTop: 2 }} />
        <div className={styles.optionalNoteTxt} style={{ color: T.subtext }}>
          Meals are <span style={{ fontWeight: "800" }}>optional</span>. You can
          click &quot;Skip &amp; Pay&quot; to proceed without pre-ordering.
        </div>
      </div>

      {MENU_CATEGORIES.map((cat) => {
        const items = MENU_ITEMS.filter((m) => m.category === cat);
        if (items.length === 0) return null;
        return (
          <div key={cat} className={styles.menuCatBlock}>
            <div className={styles.menuCatLbl} style={{ color: T.tint }}>
              {cat.toUpperCase()}
            </div>
            <div
              className={styles.sectionInner}
              style={{ backgroundColor: T.glass, borderColor: T.border }}
            >
              {items.map((item, index) => {
                const qty = cartMap[item.id] || 0;
                return (
                  <React.Fragment key={item.id}>
                    {index > 0 && (
                      <div className={styles.menuDivider} style={{ backgroundColor: T.border }} />
                    )}
                    <div className={styles.menuItemRow}>
                      <img src={item.image} className={styles.menuImage} alt={item.name} />
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                        <div className={styles.menuName} style={{ color: T.text }}>
                          {item.name}
                        </div>
                        <div className={styles.menuPrice} style={{ color: T.tint }}>
                          ${item.price.toFixed(2)}
                        </div>
                      </div>
                      <div className={styles.qtyCtrl}>
                        {qty > 0 ? (
                          <>
                            <button
                              className={styles.qBtn}
                              style={{ borderColor: T.border, cursor: "pointer", background: "none" }}
                              onClick={() => onQty(item.id, -1)}
                            >
                              <Minus size={15} color={T.text} />
                            </button>
                            <span className={styles.qVal} style={{ color: T.text }}>{qty}</span>
                            <button
                              className={styles.qBtn}
                              style={{ backgroundColor: T.tint, borderColor: T.tint, cursor: "pointer" }}
                              onClick={() => onQty(item.id, 1)}
                            >
                              <Plus size={15} color="#000" />
                            </button>
                          </>
                        ) : (
                          <button
                            className={styles.addBtn}
                            style={{ borderColor: T.tint, cursor: "pointer", background: "none" }}
                            onClick={() => onQty(item.id, 1)}
                          >
                            <Plus size={16} color={T.tint} />
                            <span className={styles.addBtnTxt} style={{ color: T.tint }}>
                              Add
                            </span>
                          </button>
                        )}
                      </div>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        );
      })}

      {mealTotal > 0 && (
        <div
          className={styles.mealSubCard}
          style={{ backgroundColor: T.tint + "10", borderColor: T.tint + "30" }}
        >
          <div>
            <div className={styles.mealSubLbl} style={{ color: T.subtext }}>
              Meals subtotal
            </div>
            <div className={styles.mealSubNote} style={{ color: T.subtext }}>
              Paid when you arrive or at checkout
            </div>
          </div>
          <div className={styles.mealSubVal} style={{ color: T.tint }}>
            ${mealTotal.toFixed(2)}
          </div>
        </div>
      )}
    </>
  );
}
