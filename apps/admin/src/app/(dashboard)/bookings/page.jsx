"use client";

import React, { useState, useMemo } from "react";
import {
  Calendar as CalendarIcon,
  Search,
  Users,
  Clock,
  Car,
  Utensils,
  CheckCircle2,
  XCircle,
  Activity,
  TrendingUp,
  Download,
  Eye,
  Loader2,
  User,
  Check,
  Info,
  ChevronLeft,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";
import {
  useGetAllBookingsQuery,
  useUpdateBookingStatusMutation,
  useCancelBookingMutation,
} from "@/store/bookingApi";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { DUMMY_BOOKINGS } from "@/lib/dummyData";

// Table layouts matching customer frontend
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

const statusStyles = {
  confirmed: "bg-primary/10 text-primary border-primary/20",
  completed: "bg-green-500/10 text-green-600 border-green-500/20",
  cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  pending: "bg-orange-500/10 text-orange-600 border-orange-500/20",
};

const statusIcons = {
  confirmed: CheckCircle2,
  completed: CheckCircle2,
  cancelled: XCircle,
  pending: Clock,
};

export default function BookingsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [selectedDate, setSelectedDate] = useState(
    new Date().toISOString().split("T")[0],
  ); // YYYY-MM-DD
  const [selectedTimeSlot, setSelectedTimeSlot] = useState("19:00");

  const [selectedBooking, setSelectedBooking] = useState(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [page, setPage] = useState(1);

  // Queries & Mutations
  const {
    data: response,
    isLoading: apiLoading,
    refetch,
  } = useGetAllBookingsQuery({
    page,
    limit: 50,
    status: filterStatus,
    date: selectedDate,
    search: searchTerm,
  });

  const [updateBookingStatus, { isLoading: isUpdating }] =
    useUpdateBookingStatusMutation();
  const [cancelBooking, { isLoading: isCancelling }] =
    useCancelBookingMutation();

  const bookings = useMemo(() => {
    const hasBookings =
      response?.data?.bookings && response.data.bookings.length > 0;
    const rawBookings = hasBookings
      ? response.data.bookings
      : DUMMY_BOOKINGS.map((b) => ({ ...b, date: selectedDate }));

    let filtered = rawBookings;

    // If using dummy data, apply status and search filters client side
    if (!hasBookings) {
      if (filterStatus !== "All") {
        filtered = filtered.filter(
          (b) => b.bookingStatus.toLowerCase() === filterStatus.toLowerCase(),
        );
      }
      if (searchTerm) {
        const lowSearch = searchTerm.toLowerCase();
        filtered = filtered.filter(
          (b) =>
            b.name.toLowerCase().includes(lowSearch) ||
            b.phone.toLowerCase().includes(lowSearch),
        );
      }
    }

    return filtered;
  }, [response, filterStatus, selectedDate, searchTerm]);

  const isLoading = apiLoading && !response;

  // Compute occupied tables for the floor plan visualizer based on selected date & time
  const occupiedTables = useMemo(() => {
    return bookings
      .filter((b) => {
        const matchesStatus = b.bookingStatus === "confirmed";
        const matchesTime = b.time === selectedTimeSlot;
        return matchesStatus && matchesTime;
      })
      .map((b) => b.tableId);
  }, [bookings, selectedTimeSlot]);

  // Quick metrics calculations
  const totalBookingsCount = response?.data?.pagination?.total || 0;
  const activeGuestsVolume = useMemo(() => {
    return bookings
      .filter((b) => b.bookingStatus === "confirmed")
      .reduce((sum, b) => sum + b.guests, 0);
  }, [bookings]);

  const activeTablesCount = occupiedTables.length;
  const tableOccupancyRate = Math.round((activeTablesCount / 12) * 100);

  const stats = useMemo(
    () => [
      {
        label: "Active Reservations",
        value: totalBookingsCount.toString(),
        icon: CalendarIcon,
        color: "orange",
        desc: "For selected filters",
      },
      {
        label: "Occupancy (Today)",
        value: `${tableOccupancyRate}%`,
        icon: Activity,
        color: "primary",
        desc: `${activeTablesCount} / 12 Tables Active`,
      },
      {
        label: "Expected Diners",
        value: activeGuestsVolume.toString(),
        icon: Users,
        color: "purple",
        desc: "Seated & arriving guests",
      },
      {
        label: "Pre-ordered Meals",
        value:
          bookings.filter((b) => b.preOrder && b.bookingStatus === "confirmed")
            .length + " Orders",
        icon: Utensils,
        color: "blue",
        desc: "Kitchen prep needed",
      },
    ],
    [
      totalBookingsCount,
      tableOccupancyRate,
      activeTablesCount,
      activeGuestsVolume,
      bookings,
    ],
  );

  // Booking action handlers
  const handleConfirm = async (id) => {
    try {
      await updateBookingStatus({ id, bookingStatus: "confirmed" }).unwrap();
      toast.success("Reservation confirmed");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to update status");
    }
  };

  const handleComplete = async (id) => {
    try {
      await updateBookingStatus({
        id,
        bookingStatus: "completed",
        paymentStatus: "paid",
      }).unwrap();
      toast.success("Reservation completed");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to complete reservation");
    }
  };

  const handleCancel = async (id) => {
    try {
      await cancelBooking(id).unwrap();
      toast.success("Reservation cancelled");
      refetch();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to cancel reservation");
    }
  };

  if (isLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center">
        <Loader2 className="h-10 w-10 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="space-y-8 md:space-y-12 pb-10 animate-in fade-in duration-700">
      <PageHeader
        badgeIcon={CalendarIcon}
        badgeText="Dining Control Console"
        titleMain="Table"
        titleAccent="Reservations"
        description="Overseeing the layout and reservations of Mughl Highway Oasis. Synchronizing kitchen prep with table arrivals."
        showAction={false}
      >
        {/* Date Selector in Header */}
        <div className="h-16 md:h-20 px-6 md:px-8 rounded-2xl md:rounded-[2rem] bg-card/80 backdrop-blur-md border-2 border-primary/10 shadow-sm flex flex-col justify-center gap-0.5 min-w-[200px] hover:border-primary/30 transition-all duration-500">
          <p className="text-[8px] md:text-[9px] font-black uppercase tracking-[0.2em] text-muted-foreground whitespace-nowrap">
            Selected Control Date
          </p>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-transparent border-none outline-none text-base font-black italic cursor-pointer focus:ring-0 text-foreground"
          />
        </div>
      </PageHeader>

      {/* Booking Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 px-4 md:px-0">
        {stats.map((stat, i) => (
          <div
            key={i}
            className="group p-5 md:p-6 rounded-[1.5rem] md:rounded-[2rem] bg-card border shadow-sm border-primary/5 flex items-center gap-4 hover:border-primary/20 transition-all"
          >
            <div
              className={cn(
                "h-10 w-10 md:h-12 md:w-12 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110",
                stat.color === "primary"
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground",
              )}
            >
              <stat.icon className="h-4 w-4 md:h-5 md:w-5" />
            </div>
            <div>
              <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">
                {stat.label}
              </p>
              <h4 className="text-lg md:text-xl font-black italic">
                {stat.value}
              </h4>
              <p className="text-[8px] text-muted-foreground/60 tracking-wider font-medium">
                {stat.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Floor Plan Visualizer */}
      <div className="rounded-[3rem] bg-card border shadow-md border-primary/5 p-6 md:p-10 mx-4 md:mx-0">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6 mb-8 border-b border-primary/5 pb-6">
          <div>
            <h3 className="text-lg md:text-xl font-black tracking-tight uppercase">
              Interactive Floor Occupancy
            </h3>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">
              Real-time table status checker
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2 bg-muted/30 px-4 py-2 rounded-xl border border-primary/5">
              <Clock className="w-4 h-4 text-primary" />
              <select
                value={selectedTimeSlot}
                onChange={(e) => setSelectedTimeSlot(e.target.value)}
                className="bg-transparent border-none outline-none font-bold text-xs uppercase cursor-pointer"
              >
                {[
                  "12:00",
                  "13:00",
                  "14:00",
                  "15:00",
                  "16:00",
                  "17:00",
                  "18:00",
                  "19:00",
                  "19:30",
                  "20:00",
                  "20:30",
                  "21:00",
                  "22:00",
                ].map((t) => (
                  <option key={t} value={t}>
                    {t} HRS
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-wider text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-green-500/20 border border-green-500/50" />
                <span className="text-[9px]">Available</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded bg-red-500/20 border border-red-500/50" />
                <span className="text-[9px]">Booked</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floor Map Layout */}
        <div className="bg-muted/10 border border-primary/5 rounded-[2rem] p-6 overflow-x-auto">
          <div className="min-w-[500px] flex flex-col gap-8 items-center pb-4">
            {/* Windows Row */}
            <div className="w-full text-center border-t-2 border-primary/10 pt-4 relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-card px-4 text-[9px] font-black uppercase tracking-widest text-primary/50">
                Highway Windows
              </span>
              <div className="flex justify-center gap-6 mt-4">
                {TABLE_LAYOUT.filter((t) => t.row === 1).map((table) => {
                  const isBooked = occupiedTables.includes(table.id);
                  return (
                    <div
                      key={table.id}
                      className={cn(
                        "w-14 h-14 rounded-2xl flex flex-col items-center justify-center border-2 transition-all duration-300 relative group cursor-help",
                        isBooked
                          ? "bg-red-500/10 border-red-500/50 text-red-500 shadow-md shadow-red-500/5"
                          : "bg-green-500/10 border-green-500/30 text-green-600 hover:bg-green-500/20",
                      )}
                    >
                      <span className="font-black text-xs">{table.label}</span>
                      <span className="text-[8px] opacity-60">2 Pax</span>

                      {/* Hover Info Tooltip */}
                      <div className="absolute bottom-full mb-2 bg-card border text-foreground text-[9px] font-black uppercase tracking-widest py-1.5 px-3 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border-primary/20 z-10 flex items-center gap-1.5">
                        <Users className="w-3 h-3 text-primary" />
                        Capacity: {table.capacity} •{" "}
                        {isBooked ? "Booked" : "Available"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Center Hall */}
            <div className="w-full text-center border-t border-primary/5 pt-4 relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-card px-4 text-[9px] font-black uppercase tracking-widest text-muted-foreground/50">
                Center Hall
              </span>
              <div className="flex justify-center gap-8 mt-4">
                {TABLE_LAYOUT.filter((t) => t.row === 2).map((table) => {
                  const isBooked = occupiedTables.includes(table.id);
                  return (
                    <div
                      key={table.id}
                      className={cn(
                        "w-20 h-14 rounded-2xl flex flex-col items-center justify-center border-2 transition-all duration-300 relative group cursor-help",
                        isBooked
                          ? "bg-red-500/10 border-red-500/50 text-red-500 shadow-md shadow-red-500/5"
                          : "bg-green-500/10 border-green-500/30 text-green-600 hover:bg-green-500/20",
                      )}
                    >
                      <span className="font-black text-xs">{table.label}</span>
                      <span className="text-[8px] opacity-60">4 Pax</span>

                      <div className="absolute bottom-full mb-2 bg-card border text-foreground text-[9px] font-black uppercase tracking-widest py-1.5 px-3 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border-primary/20 z-10 flex items-center gap-1.5">
                        <Users className="w-3 h-3 text-primary" />
                        Capacity: {table.capacity} •{" "}
                        {isBooked ? "Booked" : "Available"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Booths Row */}
            <div className="w-full text-center border-t border-primary/5 pt-4 relative">
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-card px-4 text-[9px] font-black uppercase tracking-widest text-muted-foreground/50">
                Family Booths
              </span>
              <div className="flex justify-center gap-12 mt-4">
                {TABLE_LAYOUT.filter((t) => t.row === 3).map((table) => {
                  const isBooked = occupiedTables.includes(table.id);
                  return (
                    <div
                      key={table.id}
                      className={cn(
                        "w-28 h-16 rounded-2xl flex flex-col items-center justify-center border-2 transition-all duration-300 relative group cursor-help",
                        isBooked
                          ? "bg-red-500/10 border-red-500/50 text-red-500 shadow-md shadow-red-500/5"
                          : "bg-green-500/10 border-green-500/30 text-green-600 hover:bg-green-500/20",
                      )}
                    >
                      <span className="font-black text-xs">{table.label}</span>
                      <span className="text-[8px] opacity-60">6 Pax</span>

                      <div className="absolute bottom-full mb-2 bg-card border text-foreground text-[9px] font-black uppercase tracking-widest py-1.5 px-3 rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-lg border-primary/20 z-10 flex items-center gap-1.5">
                        <Users className="w-3 h-3 text-primary" />
                        Capacity: {table.capacity} •{" "}
                        {isBooked ? "Booked" : "Available"}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bookings Search & List Tab */}
      <div className="space-y-4">
        {/* Filters Bar */}
        <div className="flex flex-col lg:flex-row items-center gap-4 p-4 rounded-[2rem] bg-card/50 border border-primary/5 backdrop-blur-md mx-4 md:mx-0">
          <div className="relative flex-1 w-full group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
            <Input
              placeholder="Search bookings by customer name or phone..."
              className="h-12 w-full pl-12 pr-4 bg-muted/20 border-none rounded-xl font-bold text-sm focus-visible:ring-2 focus-visible:ring-primary/20"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="flex gap-2 w-full lg:w-auto overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {["All", "Confirmed", "Completed", "Cancelled"].map((status) => (
              <button
                key={status}
                onClick={() => setFilterStatus(status)}
                className={cn(
                  "px-5 h-12 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap border-2",
                  filterStatus === status
                    ? "bg-primary text-primary-foreground border-primary shadow-lg shadow-primary/20"
                    : "bg-muted/20 border-transparent text-muted-foreground hover:bg-muted/40",
                )}
              >
                {status}
              </button>
            ))}
          </div>
        </div>

        {/* Reservations Table */}
        <div className="rounded-[3rem] bg-card border shadow-md border-primary/5 overflow-hidden relative mx-4 md:mx-0">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b bg-muted/10">
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
                    Table ID
                  </th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
                    Customer
                  </th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 text-center">
                    Reservation Time
                  </th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 text-center">
                    Guests
                  </th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 text-center">
                    Pre-Order
                  </th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
                    Status
                  </th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60">
                    Payment
                  </th>
                  <th className="p-8 text-[10px] font-black uppercase tracking-[0.3em] text-muted-foreground/60 text-right">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-primary/5">
                {bookings.length > 0 ? (
                  bookings.map((booking) => {
                    const StatusIcon =
                      statusIcons[booking.bookingStatus] || Clock;
                    return (
                      <tr
                        key={booking._id}
                        className="group hover:bg-primary/3 transition-all duration-500"
                      >
                        {/* Table Label */}
                        <td className="p-8">
                          <span className="px-4 py-2 bg-primary/10 border border-primary/20 text-primary font-black text-xs rounded-xl">
                            Table {booking.tableId}
                          </span>
                        </td>

                        {/* Customer Info */}
                        <td className="p-8">
                          <div className="flex items-center gap-4">
                            <div className="h-10 w-10 rounded-2xl bg-linear-to-br from-muted to-muted/50 flex items-center justify-center shrink-0 border border-white/10 shadow-sm relative overflow-hidden group-hover:scale-110 transition-transform">
                              <span className="font-black text-primary capitalize">
                                {booking.name[0]}
                              </span>
                            </div>
                            <div>
                              <p className="font-black text-[12px] uppercase tracking-tight leading-none mb-1">
                                {booking.name}
                              </p>
                              <p className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest opacity-60">
                                {booking.phone}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Time */}
                        <td className="p-8 text-center text-xs font-bold text-muted-foreground whitespace-nowrap">
                          <span className="block font-black text-foreground">
                            {booking.time} HRS
                          </span>
                          <span className="text-[10px] opacity-60">
                            {new Date(booking.date).toLocaleDateString()}
                          </span>
                        </td>

                        {/* Guests Count */}
                        <td className="p-8 text-center font-black text-xs">
                          {booking.guests} Diners
                        </td>

                        {/* Pre Order indicator */}
                        <td className="p-8 text-center">
                          {booking.preOrder ? (
                            <div className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-green-500/10 text-green-500 border border-green-500/20">
                              <Utensils className="h-4 w-4" />
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground/40 font-bold">
                              -
                            </span>
                          )}
                        </td>

                        {/* Status */}
                        <td className="p-8">
                          <div
                            className={cn(
                              "inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em] border",
                              statusStyles[booking.bookingStatus],
                            )}
                          >
                            <StatusIcon className="h-3 w-3" />
                            {booking.bookingStatus}
                          </div>
                        </td>

                        {/* Payment */}
                        <td className="p-8">
                          <div className="flex items-center gap-2">
                            <div
                              className={cn(
                                "h-2 w-2 rounded-full",
                                booking.paymentStatus === "paid"
                                  ? "bg-green-500 shadow-[0_0_8px_rgba(34,197,94,1)]"
                                  : "bg-orange-500",
                              )}
                            />
                            <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground opacity-70">
                              {booking.paymentMethod} (₹{booking.bookingFee})
                            </span>
                          </div>
                        </td>

                        {/* Action buttons */}
                        <td className="p-8 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-10 w-10 rounded-xl hover:bg-primary/10 hover:text-primary border border-transparent hover:border-primary/20 transition-all"
                              onClick={() => {
                                setSelectedBooking(booking);
                                setIsDialogOpen(true);
                              }}
                            >
                              <Eye className="h-4 w-4" />
                            </Button>

                            {booking.bookingStatus === "confirmed" && (
                              <>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-10 w-10 rounded-xl text-green-600 hover:bg-green-500/10 border-green-500/20"
                                  onClick={() => handleComplete(booking._id)}
                                  disabled={isUpdating}
                                >
                                  <Check className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="outline"
                                  size="icon"
                                  className="h-10 w-10 rounded-xl text-destructive hover:bg-destructive/10 border-destructive/20"
                                  onClick={() => handleCancel(booking._id)}
                                  disabled={isCancelling}
                                >
                                  <XCircle className="h-4 w-4" />
                                </Button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td
                      colSpan={8}
                      className="p-20 text-center font-black uppercase tracking-widest text-muted-foreground/40 text-xs"
                    >
                      No table bookings registered.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Ticket Details Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-[500px] bg-background/95 backdrop-blur-xl border-primary/20">
          <DialogHeader>
            <DialogTitle className="text-xl font-black uppercase tracking-widest text-primary flex items-center gap-2">
              Reservation Voucher
            </DialogTitle>
            <DialogDescription>
              Details of table ticket reservation and vehicle status.
            </DialogDescription>
          </DialogHeader>

          {selectedBooking && (
            <div className="space-y-6 pt-4">
              {/* Ticket Visual */}
              <div className="w-full max-w-sm mx-auto bg-card border-2 border-dashed border-primary/40 rounded-3xl p-6 relative shadow-lg overflow-hidden">
                <div className="absolute -left-6 top-1/2 w-10 h-10 bg-background rounded-full border-r-2 border-dashed border-primary/40 -translate-y-1/2"></div>
                <div className="absolute -right-6 top-1/2 w-10 h-10 bg-background rounded-full border-l-2 border-dashed border-primary/40 -translate-y-1/2"></div>

                <div className="text-center space-y-2 border-b border-dashed border-primary/20 pb-6">
                  <p className="text-[9px] font-black uppercase tracking-[0.3em] text-primary">
                    MUGHL Table Pass
                  </p>
                  <p className="text-5xl font-black tracking-tighter text-foreground font-mono">
                    T-{selectedBooking.tableId}
                  </p>
                  <div
                    className={cn(
                      "inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest border mt-2",
                      statusStyles[selectedBooking.bookingStatus],
                    )}
                  >
                    {selectedBooking.bookingStatus}
                  </div>
                </div>

                <div className="pt-6 grid grid-cols-2 gap-4 text-xs font-medium px-2">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">
                      Customer
                    </p>
                    <p className="font-bold truncate">{selectedBooking.name}</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">
                      Phone
                    </p>
                    <p className="font-bold">{selectedBooking.phone}</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">
                      Reservation Date
                    </p>
                    <p className="font-bold">
                      {new Date(selectedBooking.date).toLocaleDateString()}
                    </p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">
                      Arrival Time
                    </p>
                    <p className="font-bold">{selectedBooking.time} HRS</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">
                      Guest Volume
                    </p>
                    <p className="font-bold">{selectedBooking.guests} PAX</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">
                      Vehicle Type
                    </p>
                    <p className="font-bold flex items-center gap-1">
                      <Car className="w-3.5 h-3.5 text-primary" />
                      {selectedBooking.vehicle}
                    </p>
                  </div>
                </div>

                <div className="border-t border-dashed border-primary/20 mt-6 pt-4 px-2 space-y-2 text-xs">
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground mb-0.5">
                      Special Requests
                    </p>
                    <p className="text-foreground/70 italic">
                      {selectedBooking.specialRequests ||
                        "No special requests submitted."}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <div>
                      <p className="text-[8px] font-black uppercase tracking-widest text-muted-foreground">
                        Pre-order Menu Status
                      </p>
                      <p className="font-bold">
                        {selectedBooking.preOrder
                          ? "Meal Pre-order Requested"
                          : "None"}
                      </p>
                    </div>
                    {selectedBooking.preOrder && (
                      <Utensils className="w-5 h-5 text-green-500 animate-pulse" />
                    )}
                  </div>
                </div>
              </div>

              {/* Action Buttons inside Dialog */}
              {selectedBooking.bookingStatus === "confirmed" && (
                <div className="flex gap-4 pt-4 border-t border-primary/10">
                  <Button
                    className="flex-1 font-black uppercase tracking-widest bg-green-600 hover:bg-green-700 text-white h-12 rounded-xl"
                    onClick={() => {
                      handleComplete(selectedBooking._id);
                      setIsDialogOpen(false);
                    }}
                    disabled={isUpdating}
                  >
                    Mark As Seated/Completed
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 font-black uppercase tracking-widest border-destructive text-destructive hover:bg-destructive/10 h-12 rounded-xl"
                    onClick={() => {
                      handleCancel(selectedBooking._id);
                      setIsDialogOpen(false);
                    }}
                    disabled={isCancelling}
                  >
                    Cancel Booking
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
