import React from "react";
import { Calendar, User, Phone, Info, Minus, Plus } from "lucide-react";
import { TIME_SLOTS, VEHICLES } from "../booking.constants";
import styles from "../booking.module.css";
import { StepHeading, InputRow, Label, HorizontalScroll } from "./CommonComponents";

export default function Step1({
  daysList,
  selDate,
  selTime,
  name,
  phone,
  guests,
  vehicle,
  onDate,
  onTime,
  onName,
  onPhone,
  onGuests,
  onVehicle,
  T,
  bg,
}) {
  return (
    <>
      <StepHeading
        icon={Calendar}
        title="When are you visiting?"
        sub="Pick a date and time for your reservation, then tell us about your group."
        T={T}
      />

      <Label text="SELECT DATE" color={T.subtext} />
      <HorizontalScroll T={T}>
        {daysList.map((d, i) => {
          const sel =
            selDate.getDate() === d.date.getDate() &&
            selDate.getMonth() === d.date.getMonth();
          return (
            <button
              key={i}
              onClick={() => onDate(d.date)}
              className={styles.dayPill}
              style={{
                borderColor: sel ? T.tint : T.border,
                backgroundColor: sel ? T.tint : "transparent",
                flexShrink: 0,
                cursor: "pointer",
              }}
            >
              <div className={styles.dayName} style={{ color: sel ? "#000" : T.subtext }}>
                {d.dayName}
              </div>
              <div className={styles.dayNum} style={{ color: sel ? "#000" : T.text }}>
                {d.dayNum}
              </div>
              <div className={styles.dayMon} style={{ color: sel ? "#000" : T.subtext }}>
                {d.month}
              </div>
            </button>
          );
        })}
      </HorizontalScroll>

      <Label text="SELECT TIME SLOT" color={T.subtext} />
      <HorizontalScroll T={T}>
        {TIME_SLOTS.map((t, i) => {
          const sel = selTime === t;
          return (
            <button
              key={i}
              onClick={() => onTime(t)}
              className={styles.timePill}
              style={{
                borderColor: sel ? T.tint : T.border,
                backgroundColor: sel ? T.tint : "transparent",
                flexShrink: 0,
                cursor: "pointer",
              }}
            >
              <div className={styles.timeText} style={{ color: sel ? "#000" : T.text }}>
                {t}
              </div>
            </button>
          );
        })}
      </HorizontalScroll>

      <div className={styles.divider} style={{ backgroundColor: T.border }} />

      <Label text="FULL NAME" color={T.subtext} />
      <InputRow icon={User} border={T.border}>
        <input
          className={styles.input}
          style={{ color: T.text, backgroundColor: "transparent", border: "none", outline: "none", width: "100%" }}
          placeholder="Your full name"
          value={name}
          onChange={(e) => onName(e.target.value)}
        />
      </InputRow>

      <Label text="PHONE NUMBER" color={T.subtext} />
      <InputRow icon={Phone} border={T.border}>
        <div
          className={styles.prefix}
          style={{ borderRightColor: T.border, borderRightWidth: 1, borderRightStyle: "solid" }}
        >
          <span className={styles.prefixTxt} style={{ color: T.text }}>+91</span>
        </div>
        <input
          className={styles.input}
          style={{ color: T.text, backgroundColor: "transparent", border: "none", outline: "none", width: "100%", paddingLeft: 10 }}
          placeholder="000 000 0000"
          type="tel"
          value={phone}
          onChange={(e) => onPhone(e.target.value)}
        />
      </InputRow>

      <Label text="NO. OF GUESTS" color={T.subtext} />
      <div className={styles.counter} style={{ backgroundColor: bg, marginBottom: 20 }}>
        <button className={styles.cBtn} onClick={() => onGuests(-1)} style={{ cursor: "pointer", background: "none", border: "none" }}>
          <Minus size={18} color={T.text} />
        </button>
        <span className={styles.cVal} style={{ color: T.text }}>{guests}</span>
        <button className={styles.cBtn} onClick={() => onGuests(1)} style={{ cursor: "pointer", background: "none", border: "none" }}>
          <Plus size={18} color={T.text} />
        </button>
      </div>

      <Label text="VEHICLE" color={T.subtext} />
      <HorizontalScroll T={T}>
        {VEHICLES.map((v) => {
          const sel = vehicle === v;
          return (
            <button
              key={v}
              onClick={() => onVehicle(v)}
              className={styles.chip}
              style={{
                borderColor: sel ? T.tint : T.border,
                backgroundColor: sel ? T.tint : "transparent",
                flexShrink: 0,
                cursor: "pointer",
              }}
            >
              <div className={styles.chipTxt} style={{ color: sel ? "#000" : T.text }}>
                {v}
              </div>
            </button>
          );
        })}
      </HorizontalScroll>

      {(!name.trim() || !phone.trim()) && (
        <div
          className={styles.hint}
          style={{ backgroundColor: T.tint + "12", borderColor: T.tint + "30" }}
        >
          <Info size={16} color={T.tint} style={{ flexShrink: 0 }} />
          <div className={styles.hintTxt} style={{ color: T.subtext }}>
            Please fill your name and phone number to continue.
          </div>
        </div>
      )}
    </>
  );
}
