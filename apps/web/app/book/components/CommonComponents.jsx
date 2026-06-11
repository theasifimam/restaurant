import React from "react";
import { Calendar, MapPin, Utensils, CreditCard, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import { STEP_LABELS } from "../booking.constants";
import styles from "../booking.module.css";

export function ProgressBar({ step, colors }) {
  const IconComponents = [Calendar, MapPin, Utensils, CreditCard];
  
  return (
    <div className={styles.row} style={{ paddingHorizontal: 4 }}>
      {STEP_LABELS.map((lbl, i) => {
        const done = i < step;
        const active = i === step;
        const IconComponent = IconComponents[i];
        
        let circleBg = "transparent";
        let circleBorder = colors.border;
        let iconColor = colors.subtext;
        let lblColor = colors.subtext;
        
        if (done) {
            circleBg = "#10b981";
            circleBorder = "#10b981";
            iconColor = "#fff";
            lblColor = "#10b981";
        } else if (active) {
            circleBg = colors.tint;
            circleBorder = colors.tint;
            iconColor = "#000";
            lblColor = colors.tint;
        }

        return (
          <React.Fragment key={i}>
            <div className={styles.col}>
              <div
                className={styles.circle}
                style={{
                  backgroundColor: circleBg,
                  borderColor: circleBorder,
                }}
              >
                {done ? (
                  <Check size={12} color={iconColor} strokeWidth={3} />
                ) : (
                  <IconComponent size={12} color={iconColor} />
                )}
              </div>
              <span className={styles.lbl} style={{ color: lblColor }}>
                {lbl}
              </span>
            </div>
            {i < STEP_LABELS.length - 1 && (
              <div
                className={styles.line}
                style={{ backgroundColor: i < step ? "#10b981" : colors.border }}
              />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function StepHeading({ icon: Icon, title, sub, T }) {
  return (
    <div className={styles.stepHead}>
      <div
        className={styles.stepIconCircle}
        style={{ backgroundColor: T.tint + "20", borderColor: T.tint + "40" }}
      >
        <Icon size={22} color={T.tint} />
      </div>
      <h2 className={styles.stepTitle} style={{ color: T.text }}>{title}</h2>
      <p className={styles.stepSub} style={{ color: T.subtext }}>{sub}</p>
    </div>
  );
}

export function InputRow({ icon: Icon, children, border }) {
  return (
    <div className={styles.inputRow} style={{ borderBottomColor: border }}>
      {Icon && (
        <Icon size={18} color="#888" style={{ marginRight: 10 }} />
      )}
      {children}
    </div>
  );
}

export const Label = ({ text, color }) => (
  <div className={styles.label} style={{ color }}>{text}</div>
);

export function HorizontalScroll({ children, T }) {
  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const checkScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setShowLeft(scrollLeft > 0);
      setShowRight(Math.ceil(scrollLeft) < scrollWidth - clientWidth - 2);
    }
  };

  useEffect(() => {
    checkScroll();
    window.addEventListener("resize", checkScroll);
    return () => window.removeEventListener("resize", checkScroll);
  }, [children]);

  const scroll = (offset) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  return (
    <div
      style={{ position: "relative" }}
      onMouseEnter={() => { setIsHovered(true); checkScroll(); }}
      onMouseLeave={() => setIsHovered(false)}
    >
      {isHovered && showLeft && (
        <button
          onClick={() => scroll(-200)}
          style={{
            position: "absolute",
            left: -12,
            top: "35%",
            transform: "translateY(-50%)",
            zIndex: 10,
            background: T.glass,
            border: `1px solid ${T.border}`,
            borderRadius: 20,
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
          }}
        >
          <ChevronLeft size={18} color={T.text} />
        </button>
      )}

      <div
        ref={scrollRef}
        onScroll={checkScroll}
        className={styles.hideScrollbar}
        style={{ display: "flex", overflowX: "auto", gap: 10, paddingBottom: 22 }}
      >
        {children}
      </div>

      {isHovered && showRight && (
        <button
          onClick={() => scroll(200)}
          style={{
            position: "absolute",
            right: -12,
            top: "35%",
            transform: "translateY(-50%)",
            zIndex: 10,
            background: T.glass,
            border: `1px solid ${T.border}`,
            borderRadius: 20,
            width: 32,
            height: 32,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)"
          }}
        >
          <ChevronRight size={18} color={T.text} />
        </button>
      )}
    </div>
  );
}
