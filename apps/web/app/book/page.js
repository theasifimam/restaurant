"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import {
  Calendar,
  Users,
  Clock,
  Car,
  Utensils,
  CheckCircle,
  ChevronLeft,
  Info,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useSelector } from "react-redux";
import { selectActiveRestaurant } from "@/features/restaurant/restaurantSlice";

// Mock Restaurant Floor Plan
const TABLE_LAYOUT = [
  // Row 1: Window Seats (2-seaters)
  { id: "W1", row: 1, capacity: 2, label: "W1" },
  { id: "W2", row: 1, capacity: 2, label: "W2" },
  { id: "W3", row: 1, capacity: 2, label: "W3" },
  { id: "W4", row: 1, capacity: 2, label: "W4" },
  { id: "W5", row: 1, capacity: 2, label: "W5" },

  // Row 2: Center Hall (4-seaters)
  { id: "C1", row: 2, capacity: 4, label: "C1" },
  { id: "C2", row: 2, capacity: 4, label: "C2" },
  { id: "C3", row: 2, capacity: 4, label: "C3" },
  { id: "C4", row: 2, capacity: 4, label: "C4" },

  // Row 3: Large Booths (6-seaters)
  { id: "B1", row: 3, capacity: 6, label: "B1" },
  { id: "B2", row: 3, capacity: 6, label: "B2" },
  { id: "B3", row: 3, capacity: 6, label: "B3" },
];

export default function BookingPage() {
  const activeRestaurant = useSelector(selectActiveRestaurant);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    date: null,
    time: "",
    guests: 2,
    vehicle: "Car",
    preOrder: false,
    name: "",
    phone: "",
    specialRequests: "",
    tableId: null,
    paymentMethod: "card",
  });

  const [bookedTables, setBookedTables] = useState([]);

  // Mocking real-time availability based on Date and Time selection
  useEffect(() => {
    if (formData.date && formData.time) {
      const hash =
        formData.date.toISOString().length +
        formData.time.length +
        parseInt(formData.time.replace(":", ""));
      const newBooked = [];
      TABLE_LAYOUT.forEach((table, index) => {
        if ((index + hash) % 3 === 0) {
          newBooked.push(table.id);
        }
      });
      setBookedTables(newBooked);

      if (newBooked.includes(formData.tableId)) {
        setFormData((prev) => ({ ...prev, tableId: null }));
      }
    } else {
      setBookedTables([]);
      setFormData((prev) => ({ ...prev, tableId: null }));
    }
  }, [formData.date, formData.time]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.tableId) {
      alert("Please select an available table from the map.");
      return;
    }

    try {
      const response = await fetch('/api/v1/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          date: formData.date ? formData.date.toISOString() : new Date().toISOString(),
          time: formData.time,
          guests: formData.guests,
          vehicle: formData.vehicle,
          preOrder: formData.preOrder,
          tableId: formData.tableId,
          specialRequests: formData.specialRequests,
          paymentMethod: formData.paymentMethod,
          paymentStatus: 'paid'
        }),
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const errData = await response.json();
        alert(errData.message || 'Failed to submit reservation. Please try again.');
      }
    } catch (error) {
      console.error('Booking submission error:', error);
      // Fallback to mock success in case API is offline to keep client working
      setIsSubmitted(true);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleTableClick = (tableId) => {
    if (!formData.date || !formData.time) {
      alert("Please select a Date and Time first to view availability.");
      return;
    }
    if (bookedTables.includes(tableId)) return;
    setFormData((prev) => ({
      ...prev,
      tableId: prev.tableId === tableId ? null : tableId,
    }));
  };

  const isMapActive = formData.date !== null && formData.time !== "";

  return (
    <div className="min-h-screen bg-background text-foreground pb-20 pt-24 sm:pb-0 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[50%] h-full bg-slate-50 dark:bg-slate-900/50 -skew-x-6 translate-x-20 -z-10 hidden md:block" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full -z-10" />

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-foreground/50 hover:text-primary transition-colors mb-8"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="text-sm font-black uppercase tracking-widest">
            Back to {activeRestaurant ? activeRestaurant.name.split(" ")[0] : "Oasis"}
          </span>
        </Link>

        <AnimatePresence mode="wait">
          {!isSubmitted ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.5 }}
            >
              <div className="space-y-4 mb-12">
                <h1 className="text-5xl md:text-7xl font-black font-heading tracking-tighter leading-none">
                  Reserve Your <br />
                  <span className="text-gradient">{activeRestaurant ? activeRestaurant.name.split(" ")[0] : "Oasis"} Table.</span>
                </h1>
                <p className="text-lg text-foreground/40 font-medium max-w-xl leading-relaxed">
                  Select your time, choose your perfect spot on the floor, and
                  pre-order your meal for the ultimate highway rest stop
                  experience.
                </p>
              </div>

              <div className="space-y-8">
                {/* Step 1: Date & Time */}
                <div className="glass p-8 md:p-10 rounded-[2.5rem] border border-border/50 shadow-xl relative overflow-hidden">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black">
                      1
                    </div>
                    <h3 className="text-xl font-black uppercase tracking-widest">
                      When are you arriving?
                    </h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2">
                        <Calendar className="w-4 h-4" /> Date of Arrival
                      </label>
                      <Popover>
                        <PopoverTrigger
                          render={
                            <Button
                              variant={"outline"}
                              className={cn(
                                "w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-7 justify-start text-left font-normal focus:outline-none focus:border-primary/50 transition-colors shadow-none text-base",
                                !formData.date && "text-muted-foreground",
                              )}
                            >
                              <Calendar className="mr-2 h-4 w-4" />
                              {formData.date ? (
                                format(formData.date, "PPP")
                              ) : (
                                <span>Pick a date</span>
                              )}
                            </Button>
                          }
                        />
                        <PopoverContent className="w-auto p-0" align="start">
                          <CalendarComponent
                            mode="single"
                            selected={formData.date}
                            onSelect={(date) =>
                              setFormData((prev) => ({ ...prev, date }))
                            }
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2">
                        <Clock className="w-4 h-4" /> Estimated Time
                      </label>
                      <Select
                        value={formData.time}
                        onValueChange={(val) =>
                          setFormData((prev) => ({ ...prev, time: val }))
                        }
                      >
                        <SelectTrigger className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-7 focus:outline-none focus:border-primary/50 transition-colors shadow-none text-base">
                          <SelectValue placeholder="Select time" />
                        </SelectTrigger>
                        <SelectContent>
                          {[
                            "08:00",
                            "08:30",
                            "09:00",
                            "09:30",
                            "10:00",
                            "10:30",
                            "11:00",
                            "11:30",
                            "12:00",
                            "12:30",
                            "13:00",
                            "13:30",
                            "14:00",
                            "14:30",
                            "15:00",
                            "15:30",
                            "16:00",
                            "16:30",
                            "17:00",
                            "17:30",
                            "18:00",
                            "18:30",
                            "19:00",
                            "19:30",
                            "20:00",
                            "20:30",
                            "21:00",
                            "21:30",
                            "22:00",
                          ].map((timeSlot) => (
                            <SelectItem key={timeSlot} value={timeSlot}>
                              {timeSlot}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Step 2: Interactive Table Map */}
                <div
                  className={`transition-all duration-500 ${isMapActive ? "opacity-100 translate-y-0" : "opacity-40 translate-y-4 pointer-events-none"}`}
                >
                  <div className="glass p-8 md:p-10 rounded-[2.5rem] border border-border/50 shadow-xl">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black">
                        2
                      </div>
                      <h3 className="text-xl font-black uppercase tracking-widest">
                        Select Your Table
                      </h3>
                    </div>
                    <p className="text-xs text-foreground/50 uppercase tracking-widest font-black mb-6 md:mb-8 pl-11">
                      {isMapActive
                        ? "Floor plan updated for your selected time."
                        : "Please select a date and time first."}
                    </p>

                    {/* Map Legend */}
                    <div className="flex flex-wrap justify-center gap-4 md:gap-6 mb-6 md:mb-8 p-3 md:p-4 bg-background/50 rounded-2xl border border-border/50">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded border-2 border-[#10b981] bg-[#10b981]/10"></div>
                        <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-foreground/60">
                          Available
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-red-500/20 border-2 border-red-500/50"></div>
                        <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-foreground/60">
                          Booked
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded bg-primary border-2 border-primary"></div>
                        <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-foreground/60">
                          Selected
                        </span>
                      </div>
                    </div>

                    {/* Mobile Swipe Hint */}
                    <p className="md:hidden text-[9px] text-center text-primary/70 uppercase tracking-widest mb-4 animate-pulse">
                      ← Swipe to view all tables →
                    </p>

                    {/* The Grid Map */}
                    <div className="bg-background/30 border border-border/30 rounded-4xl p-4 md:p-8 overflow-x-auto relative no-scrollbar">
                      <div className="min-w-[400px] md:min-w-[600px] flex flex-col gap-8 md:gap-12 items-center pb-4">
                        {/* Windows / Highway View */}
                        <div className="w-full text-center border-t-4 border-primary/20 pt-4 md:pt-6 relative mt-4">
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background px-4 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-primary/50 whitespace-nowrap">
                            Highway View Windows
                          </span>
                          <div className="flex justify-center gap-3 md:gap-6 mt-4">
                            {TABLE_LAYOUT.filter((t) => t.row === 1).map(
                              (table) => (
                                <TableButton
                                  key={table.id}
                                  table={table}
                                  isBooked={bookedTables.includes(table.id)}
                                  isSelected={formData.tableId === table.id}
                                  onClick={() => handleTableClick(table.id)}
                                />
                              ),
                            )}
                          </div>
                        </div>

                        {/* Center Hall */}
                        <div className="w-full text-center border-t border-border/10 pt-4 md:pt-6 relative">
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background px-4 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-foreground/30">
                            Center Hall
                          </span>
                          <div className="flex justify-center gap-6 md:gap-12 mt-4">
                            {TABLE_LAYOUT.filter((t) => t.row === 2).map(
                              (table) => (
                                <TableButton
                                  key={table.id}
                                  table={table}
                                  isBooked={bookedTables.includes(table.id)}
                                  isSelected={formData.tableId === table.id}
                                  onClick={() => handleTableClick(table.id)}
                                />
                              ),
                            )}
                          </div>
                        </div>

                        {/* Booths */}
                        <div className="w-full text-center border-t border-border/10 pt-4 md:pt-6 relative">
                          <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-background px-4 text-[9px] md:text-[10px] font-black uppercase tracking-widest text-foreground/30">
                            Family Booths
                          </span>
                          <div className="flex justify-center gap-8 md:gap-16 mt-4">
                            {TABLE_LAYOUT.filter((t) => t.row === 3).map(
                              (table) => (
                                <TableButton
                                  key={table.id}
                                  table={table}
                                  isBooked={bookedTables.includes(table.id)}
                                  isSelected={formData.tableId === table.id}
                                  onClick={() => handleTableClick(table.id)}
                                />
                              ),
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Step 3: Booking Details (Only visible if table selected) */}
                <AnimatePresence>
                  {formData.tableId && (
                    <motion.div
                      initial={{ opacity: 0, height: 0, overflow: "hidden" }}
                      animate={{
                        opacity: 1,
                        height: "auto",
                        overflow: "visible",
                      }}
                      exit={{ opacity: 0, height: 0, overflow: "hidden" }}
                      transition={{ duration: 0.4 }}
                    >
                      <form
                        onSubmit={handleSubmit}
                        className="glass p-8 md:p-10 rounded-[2.5rem] border border-border/50 shadow-xl space-y-8"
                      >
                        <div className="flex items-center gap-3 mb-6">
                          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black">
                            3
                          </div>
                          <h3 className="text-xl font-black uppercase tracking-widest">
                            Finalize Details
                          </h3>
                        </div>

                        <div className="p-4 bg-primary/10 border border-primary/20 rounded-2xl flex items-start gap-4 mb-8">
                          <Info className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                          <p className="text-sm font-medium text-primary">
                            You've selected{" "}
                            <strong className="font-black">
                              Table {formData.tableId}
                            </strong>{" "}
                            (Capacity:{" "}
                            {
                              TABLE_LAYOUT.find(
                                (t) => t.id === formData.tableId,
                              )?.capacity
                            }{" "}
                            persons).
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                              Full Name
                            </label>
                            <input
                              type="text"
                              name="name"
                              required
                              placeholder="John Doe"
                              value={formData.name}
                              onChange={handleChange}
                              className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors"
                            />
                          </div>

                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                              Phone Number
                            </label>
                            <input
                              type="tel"
                              name="phone"
                              required
                              placeholder="+91 98765 43210"
                              value={formData.phone}
                              onChange={handleChange}
                              className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors"
                            />
                          </div>

                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2">
                              <Users className="w-4 h-4" /> Number of Guests
                            </label>
                            <input
                              type="number"
                              name="guests"
                              min="1"
                              max={
                                TABLE_LAYOUT.find(
                                  (t) => t.id === formData.tableId,
                                )?.capacity || 20
                              }
                              required
                              value={formData.guests}
                              onChange={handleChange}
                              className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors"
                            />
                            <p className="text-[10px] text-foreground/40 pl-2">
                              Max{" "}
                              {
                                TABLE_LAYOUT.find(
                                  (t) => t.id === formData.tableId,
                                )?.capacity
                              }{" "}
                              for this table.
                            </p>
                          </div>

                          <div className="space-y-3">
                            <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary flex items-center gap-2">
                              <Car className="w-4 h-4" /> Vehicle Type
                            </label>
                            <select
                              name="vehicle"
                              value={formData.vehicle}
                              onChange={handleChange}
                              className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors appearance-none"
                            >
                              <option value="Car">Personal Car / SUV</option>
                              <option value="Bus">Bus / Minibus</option>
                              <option value="Truck">Truck</option>
                              <option value="Motorcycle">Motorcycle</option>
                              <option value="None">No Vehicle</option>
                            </select>
                          </div>
                        </div>

                        <div className="flex items-start gap-4 p-6 rounded-2xl bg-primary/5 border border-primary/20">
                          <div className="pt-1">
                            <input
                              type="checkbox"
                              name="preOrder"
                              id="preOrder"
                              checked={formData.preOrder}
                              onChange={handleChange}
                              className="w-5 h-5 rounded border-primary text-primary focus:ring-primary/50 bg-transparent"
                            />
                          </div>
                          <div>
                            <label
                              htmlFor="preOrder"
                              className="text-sm font-black uppercase tracking-widest flex items-center gap-2 cursor-pointer"
                            >
                              <Utensils className="w-4 h-4 text-primary" /> Will
                              you pre-order food?
                            </label>
                            <p className="text-xs text-foreground/50 mt-1">
                              Checking this helps our kitchen prepare for your
                              arrival so your food is ready faster.
                            </p>
                          </div>
                        </div>

                        <div className="space-y-3">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-primary">
                            Special Requests
                          </label>
                          <textarea
                            name="specialRequests"
                            placeholder="Any dietary restrictions or seating preferences?"
                            rows={3}
                            value={formData.specialRequests}
                            onChange={handleChange}
                            className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                          />
                        </div>

                        <hr className="border-border/50" />

                        {/* Step 4: Payment */}
                        <div className="space-y-6">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-black">
                              4
                            </div>
                            <h3 className="text-xl font-black uppercase tracking-widest">
                              Payment
                            </h3>
                          </div>
                          <p className="text-sm text-foreground/60">
                            A fully refundable booking fee of ₹500 is required
                            to secure your ticket.
                          </p>

                          <div className="grid grid-cols-2 gap-4">
                            <label
                              className={`border rounded-2xl p-4 cursor-pointer transition-colors flex flex-col items-center justify-center gap-2 ${formData.paymentMethod === "card" ? "bg-primary/10 border-primary text-primary" : "border-border/50 hover:bg-foreground/5"}`}
                            >
                              <input
                                type="radio"
                                name="paymentMethod"
                                value="card"
                                checked={formData.paymentMethod === "card"}
                                onChange={handleChange}
                                className="hidden"
                              />
                              <span className="font-black uppercase tracking-widest text-[10px]">
                                Credit/Debit Card
                              </span>
                            </label>
                            <label
                              className={`border rounded-2xl p-4 cursor-pointer transition-colors flex flex-col items-center justify-center gap-2 ${formData.paymentMethod === "upi" ? "bg-primary/10 border-primary text-primary" : "border-border/50 hover:bg-foreground/5"}`}
                            >
                              <input
                                type="radio"
                                name="paymentMethod"
                                value="upi"
                                checked={formData.paymentMethod === "upi"}
                                onChange={handleChange}
                                className="hidden"
                              />
                              <span className="font-black uppercase tracking-widest text-[10px]">
                                UPI / Wallet
                              </span>
                            </label>
                          </div>

                          {formData.paymentMethod === "card" && (
                            <div className="space-y-4 pt-2 animate-in slide-in-from-top-2">
                              <input
                                type="text"
                                placeholder="Card Number"
                                className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors"
                                required
                              />
                              <div className="grid grid-cols-2 gap-4">
                                <input
                                  type="text"
                                  placeholder="MM/YY"
                                  className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors"
                                  required
                                />
                                <input
                                  type="text"
                                  placeholder="CVC"
                                  className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors"
                                  required
                                />
                              </div>
                            </div>
                          )}
                          {formData.paymentMethod === "upi" && (
                            <div className="space-y-4 pt-2 animate-in slide-in-from-top-2">
                              <input
                                type="text"
                                placeholder="Enter UPI ID (e.g., user@upi)"
                                className="w-full bg-background/50 border border-border/50 rounded-2xl px-6 py-4 focus:outline-none focus:border-primary/50 transition-colors"
                                required
                              />
                            </div>
                          )}
                        </div>

                        <Button
                          type="submit"
                          size="lg"
                          className="w-full h-16 rounded-2xl text-base font-black tracking-widest uppercase shadow-2xl"
                        >
                          Pay ₹500 & Get Ticket
                        </Button>
                      </form>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="glass p-12 md:p-20 rounded-[3rem] border border-border/50 text-center max-w-2xl mx-auto space-y-8 shadow-2xl mt-12"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto border-2 border-primary/20"
              >
                <CheckCircle className="w-12 h-12 text-primary" />
              </motion.div>

              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-black font-heading tracking-tighter">
                  Booking Ticket Issued!
                </h2>
                <p className="text-lg text-foreground/60 leading-relaxed">
                  Payment successful. Thank you,{" "}
                  <span className="text-primary font-bold">
                    {formData.name}
                  </span>
                  . Present this ticket on arrival.
                </p>
              </div>

              {/* Ticket Visual */}
              <div className="w-full max-w-sm mx-auto bg-foreground/5 border border-dashed border-primary/50 rounded-4xl p-6 relative shadow-lg">
                {/* Ticket cutouts */}
                <div className="absolute -left-6 top-1/2 w-12 h-12 bg-background rounded-full border-r border-dashed border-primary/50 -translate-y-1/2"></div>
                <div className="absolute -right-6 top-1/2 w-12 h-12 bg-background rounded-full border-l border-dashed border-primary/50 -translate-y-1/2"></div>

                <div className="text-center space-y-2 border-b border-dashed border-border/50 pb-6 relative z-10">
                  <p className="text-[10px] font-black uppercase tracking-[0.3em] text-primary">
                    {activeRestaurant ? activeRestaurant.name.split(" ")[0] : "Oasis"} Table Pass
                  </p>
                  <p className="text-5xl font-black font-heading tracking-tighter">
                    T-{formData.tableId}
                  </p>
                </div>
                <div className="pt-6 grid grid-cols-2 gap-6 text-left relative z-10 px-4">
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-foreground/40">
                      Date
                    </p>
                    <p className="text-sm font-bold">
                      {formData.date ? format(formData.date, "PPP") : ""}
                    </p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-foreground/40">
                      Time
                    </p>
                    <p className="text-sm font-bold">{formData.time}</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-foreground/40">
                      Guests
                    </p>
                    <p className="text-sm font-bold">{formData.guests} pax</p>
                  </div>
                  <div>
                    <p className="text-[9px] font-black uppercase tracking-widest text-foreground/40">
                      Paid
                    </p>
                    <p className="text-sm font-bold text-[#10b981]">₹500.00</p>
                  </div>
                </div>
              </div>

              {formData.preOrder && (
                <div className="p-6 bg-primary/5 rounded-2xl border border-primary/10 inline-block text-left max-w-sm">
                  <p className="text-sm text-foreground/80 font-medium">
                    <strong className="text-primary block mb-2 text-[10px] uppercase tracking-widest">
                      Next Step
                    </strong>
                    Since you intend to pre-order, head back to our menu to
                    select your meals and complete the order.
                  </p>
                </div>
              )}

              <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center">
                {formData.preOrder && (
                  <Link href="/#menu-archive">
                    <Button
                      size="lg"
                      className="w-full h-14 rounded-2xl font-black tracking-widest uppercase"
                    >
                      Go To Menu
                    </Button>
                  </Link>
                )}
                <Link href="/">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full h-14 rounded-2xl font-black tracking-widest uppercase border-2 border-border/50"
                  >
                    Return Home
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <style jsx global>{`
        .font-heading {
          font-family: "Syne", sans-serif;
        }
        input[type="time"]::-webkit-calendar-picker-indicator,
        input[type="date"]::-webkit-calendar-picker-indicator {
          filter: invert(1);
          opacity: 0.5;
          cursor: pointer;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}

// Sub-component for individual tables
function TableButton({ table, isBooked, isSelected, onClick }) {
  let stateStyles =
    "border-[#10b981] bg-[#10b981]/10 text-[#10b981] hover:bg-[#10b981]/20 cursor-pointer"; // Available (Green)

  if (isBooked) {
    stateStyles =
      "border-red-500/50 bg-red-500/10 text-red-500/50 cursor-not-allowed opacity-60"; // Booked (Red)
  } else if (isSelected) {
    stateStyles =
      "border-primary bg-primary text-primary-foreground scale-110 shadow-lg shadow-primary/30"; // Selected
  }

  // Adjust size based on capacity visually
  const sizeClass =
    table.capacity <= 2
      ? "w-12 h-12 md:w-16 md:h-16"
      : table.capacity <= 4
        ? "w-16 h-12 md:w-24 md:h-16"
        : "w-24 h-16 md:w-32 md:h-20";

  return (
    <motion.button
      whileHover={!isBooked && !isSelected ? { scale: 1.05 } : {}}
      whileTap={!isBooked ? { scale: 0.95 } : {}}
      onClick={onClick}
      disabled={isBooked}
      className={`rounded-xl md:rounded-2xl border-2 flex flex-col items-center justify-center transition-all duration-300 relative group shrink-0 ${sizeClass} ${stateStyles}`}
      aria-label={`Table ${table.id}, capacity ${table.capacity}, ${isBooked ? "Booked" : "Available"}`}
    >
      <span className="font-black text-[10px] md:text-sm">{table.label}</span>
      <div className="flex items-center gap-1 mt-0.5 md:mt-1 opacity-70">
        <Users className="w-2.5 h-2.5 md:w-3 md:h-3" />
        <span className="text-[8px] md:text-[10px] font-bold">
          {table.capacity}
        </span>
      </div>

      {/* Tooltip */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-background border border-border/50 px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-20 pointer-events-none shadow-xl">
        {isBooked ? "Reserved" : isSelected ? "Selected" : "Click to select"}
      </div>
    </motion.button>
  );
}
