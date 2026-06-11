import React from "react";
import { MapPin, Clock, CheckCircle, Info, Hand } from "lucide-react";
import { TABLE_LAYOUT } from "../booking.constants";
import styles from "../booking.module.css";
import { StepHeading } from "./CommonComponents";

export default function Step2({
  bookedTables,
  selTable,
  guests,
  onSelect,
  T,
  isDark,
}) {
  const zones = [
    {
      row: 1,
      label: "HIGHWAY VIEW",
      sub: "2-seaters",
      tables: TABLE_LAYOUT.filter((t) => t.row === 1),
    },
    {
      row: 2,
      label: "CENTER HALL",
      sub: "4-seaters",
      tables: TABLE_LAYOUT.filter((t) => t.row === 2),
    },
    {
      row: 3,
      label: "FAMILY BOOTHS",
      sub: "6-seaters",
      tables: TABLE_LAYOUT.filter((t) => t.row === 3),
    },
  ];

  return (
    <>
      <StepHeading
        icon={MapPin}
        title="Where would you like to sit?"
        sub="Click any available table on the floor plan below."
        T={T}
      />

      {/* Legend */}
      <div
        className={styles.legend}
        style={{
          backgroundColor: isDark
            ? "rgba(255,255,255,0.04)"
            : "rgba(0,0,0,0.03)",
          borderColor: T.border,
        }}
      >
        {[
          { c: "#10b981", bg: "rgba(16,185,129,0.15)", lbl: "Available" },
          { c: "#EF4444", bg: "rgba(239,68,68,0.12)", lbl: "Booked" },
          { c: T.tint, bg: T.tint + "28", lbl: "Selected" },
        ].map((l) => (
          <div key={l.lbl} className={styles.legendItem}>
            <div
              className={styles.legendDot}
              style={{ borderColor: l.c, backgroundColor: l.bg }}
            />
            <span className={styles.legendLbl} style={{ color: T.subtext }}>{l.lbl}</span>
          </div>
        ))}
      </div>

      {/* Floor entrance banner */}
      <div
        className={styles.entranceBanner}
        style={{
          backgroundColor: isDark
            ? "rgba(255,255,255,0.04)"
            : "rgba(0,0,0,0.03)",
          borderColor: T.border,
        }}
      >
        <div className={styles.entranceTxt} style={{ color: T.subtext }}>
          ⬆ ENTRANCE / MAIN DOOR
        </div>
      </div>

      {zones.map((zone) => (
        <div key={zone.row} className={styles.zoneBlock}>
          <div className={styles.zoneHeader}>
            <span className={styles.zoneLabel} style={{ color: T.tint }}>{zone.label}</span>
            <span className={styles.zoneSub} style={{ color: T.subtext }}>{zone.sub}</span>
          </div>
          <div className={styles.tableRow} style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
            {zone.tables.map((table) => {
              const booked = bookedTables.includes(table.id);
              const selected = selTable === table.id;
              
              const tW = table.row === 1 ? "calc(20% - 6.4px)" : table.row === 2 ? "calc(25% - 6px)" : "calc(33.33% - 5.33px)";
              const tH = table.row === 1 ? 52 : table.row === 2 ? 58 : 64;

              return (
                <button
                  key={table.id}
                  disabled={booked}
                  className={styles.tableBtn}
                  style={{
                    width: tW,
                    height: tH,
                    borderColor: selected
                      ? T.tint
                      : booked
                        ? "#EF4444"
                        : "#10b981",
                    backgroundColor: selected
                      ? T.tint
                      : booked
                        ? "rgba(239,68,68,0.08)"
                        : "rgba(16,185,129,0.07)",
                    cursor: booked ? "not-allowed" : "pointer",
                    opacity: booked ? 0.7 : 1,
                  }}
                  onClick={() => onSelect(table.id, table.capacity)}
                >
                  <div
                    className={styles.tableLbl}
                    style={{
                      color: selected
                        ? "#000"
                        : booked
                          ? "#EF4444"
                          : "#10b981",
                    }}
                  >
                    {table.id}
                  </div>
                  <div
                    className={styles.tableCap}
                    style={{
                      color: selected
                        ? "#00000099"
                        : booked
                          ? "#EF444466"
                          : "#10b98166",
                    }}
                  >
                    {table.capacity}p
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Availability notice */}
      <div
        className={styles.availNote}
        style={{ backgroundColor: T.tint + "10", borderColor: T.tint + "30" }}
      >
        <Clock size={15} color={T.tint} style={{ flexShrink: 0 }} />
        <div className={styles.availNoteTxt} style={{ color: T.subtext }}>
          Availability shown is based on your selected date & time slot.
        </div>
      </div>

      {/* Selection banner */}
      {selTable ? (
        <div
          className={styles.selAlert}
          style={{ backgroundColor: "#10b98115", borderColor: "#10b98140" }}
        >
          <CheckCircle size={20} color="#10b981" style={{ flexShrink: 0 }} />
          <div className={styles.selAlertTxt} style={{ color: T.text }}>
            <span style={{ fontWeight: "900" }}>Table {selTable}</span> selected
            — seats up to{" "}
            {TABLE_LAYOUT.find((t) => t.id === selTable)?.capacity} guests.
          </div>
        </div>
      ) : (
        <div
          className={styles.hint}
          style={{ backgroundColor: T.tint + "10", borderColor: T.tint + "28" }}
        >
          <Hand size={15} color={T.tint} style={{ flexShrink: 0 }} />
          <div className={styles.hintTxt} style={{ color: T.subtext }}>
            Click a green table to select your spot.
          </div>
        </div>
      )}
    </>
  );
}
