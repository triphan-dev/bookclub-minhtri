"use client";

import { eventConfig } from "@/lib/config";
import { motion } from "framer-motion";

// Parse date from config (format: DD/MM/YYYY)
function parseEventDate() {
  const [day, month, year] = eventConfig.date.split("/").map(Number);
  return { day, month, year };
}

// Get Vietnamese month name
function getVietnameseMonthName(month: number): string {
  const months = [
    "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4",
    "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8",
    "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"
  ];
  return months[month - 1];
}

// Get days in month
function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month, 0).getDate();
}

// Get first day of month (0 = Sunday, 1 = Monday, etc.)
function getFirstDayOfMonth(year: number, month: number): number {
  return new Date(year, month - 1, 1).getDay();
}

// Day names in Vietnamese (starting from Monday)
const dayNames = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

export default function EventCalendar() {
  const { day: eventDay, month, year } = parseEventDate();
  const monthName = getVietnameseMonthName(month);
  const daysInMonth = getDaysInMonth(year, month);

  // Get first day (convert to Monday-based: 0=Mon, 6=Sun)
  let firstDay = getFirstDayOfMonth(year, month);
  firstDay = firstDay === 0 ? 6 : firstDay - 1; // Convert Sunday=0 to Monday-based

  // Generate calendar grid
  const calendarDays: (number | null)[] = [];

  // Add empty cells for days before the 1st
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }

  // Add all days of the month
  for (let i = 1; i <= daysInMonth; i++) {
    calendarDays.push(i);
  }

  return (
    <motion.div
      initial={{ scale: 0.9, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="relative"
    >
      {/* Calendar container - desk calendar style */}
      <div className="w-full max-w-sm md:w-72 bg-white rounded-xl md:rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
        {/* Calendar stand effect */}
        <div className="absolute -bottom-2 left-4 right-4 h-4 bg-gray-200 rounded-b-xl -z-10" />
        <div className="absolute -bottom-3 left-8 right-8 h-3 bg-gray-300 rounded-b-lg -z-20" />

        {/* Calendar header - Month & Year */}
        <div className="bg-gradient-to-r from-[#3949AB] to-[#5C6BC0] px-5 py-4 text-center relative overflow-hidden">
          {/* Decorative pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-20 h-20 bg-white rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-16 h-16 bg-white rounded-full translate-y-1/2 -translate-x-1/2" />
          </div>

          <p className="text-white/70 text-xs uppercase tracking-wider font-medium relative z-10">
            {year}
          </p>
          <p className="text-white text-xl font-bold tracking-wide relative z-10">
            {monthName}
          </p>
        </div>

        {/* Day names header */}
        <div className="grid grid-cols-7 gap-0 bg-gray-50 border-b border-gray-100">
          {dayNames.map((dayName, index) => (
            <div
              key={dayName}
              className={`py-2.5 md:py-2 text-center text-xs font-semibold uppercase tracking-wider ${
                index === 6 ? "text-red-400" : "text-gray-400"
              }`}
            >
              {dayName}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-0 p-2">
          {calendarDays.map((day, index) => {
            const isEventDay = day === eventDay;
            const isSunday = (index + 1) % 7 === 0;

            return (
              <div
                key={index}
                className="aspect-square flex items-center justify-center p-1"
              >
                {day !== null ? (
                  isEventDay ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                      className="relative"
                    >
                      {/* Selected day circle */}
                      <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="relative w-9 h-9 md:w-9 md:h-9 bg-gradient-to-br from-[#3949AB] to-[#5C6BC0] rounded-full flex items-center justify-center"
                      >
                        <span className="text-white font-bold text-sm">{day}</span>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <span
                      className={`text-sm font-medium ${
                        isSunday ? "text-red-400" : "text-gray-600"
                      } hover:text-[#3949AB] transition-colors`}
                    >
                      {day}
                    </span>
                  )
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Calendar footer - Time info */}
        <div className="bg-gradient-to-r from-[#3949AB]/5 to-[#5C6BC0]/5 px-4 py-3 border-t border-gray-100">
          <div className="flex items-center justify-center gap-3">
            <div className="flex items-center gap-2">
              <svg className="w-4 h-4 text-[#3949AB]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-[#3949AB] font-semibold text-sm">
                {eventConfig.time}
              </span>
            </div>
            <div className="w-px h-4 bg-gray-300" />
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full bg-[#3949AB] animate-pulse" />
              <span className="text-gray-500 text-xs font-medium">
                Ngày {eventDay}/{month}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative calendar rings */}
      <div className="absolute -top-1 left-8 w-4 h-4 bg-gray-400 rounded-full shadow-md border-2 border-white" />
      <div className="absolute -top-1 right-8 w-4 h-4 bg-gray-400 rounded-full shadow-md border-2 border-white" />
    </motion.div>
  );
}
