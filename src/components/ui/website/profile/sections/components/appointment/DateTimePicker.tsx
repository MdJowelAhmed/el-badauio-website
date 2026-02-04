"use client";

import { Calendar } from "lucide-react";
import { useState } from "react";
import CalendarView from "./CalendarView";
import SlotsView from "./SlotsView";
import { useGetBookingSlotByDateQuery } from "../../../../../../../redux/apiSlices/projectSlice";

interface DateTimePickerProps {
  selectedDateTime: string;
  selectedDate: string | null;
  onDateChange: (date: string) => void;
  onDateTimeChange: (dateTime: string) => void;
}

export default function DateTimePicker({
  selectedDateTime,
  selectedDate,
  onDateChange,
  onDateTimeChange,
}: DateTimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [view, setView] = useState<"calendar" | "slots">("calendar");

  const { data: slotsData, isLoading: slotsLoading } =
    useGetBookingSlotByDateQuery(selectedDate, {
      skip: !selectedDate,
    });

  const handleDateSelect = (dateStr: string) => {
    onDateChange(dateStr);
    setView("slots");
  };

  const handleSlotSelect = (slotStart: string) => {
    onDateTimeChange(slotStart);
    setIsOpen(false);
  };

  const displayValue = selectedDateTime
    ? new Date(selectedDateTime).toLocaleString([], {
        dateStyle: "medium",
        timeStyle: "short",
        hour12: true,
      })
    : "-";

  return (
    <div>
      <label className="block text-sm font-medium text-gray-900 mb-2">
        Select the date & time
      </label>
      <div className="relative">
        <label className="block text-xs font-medium text-blue-600 mb-2">
          Select Date & Time
        </label>
        <div className="relative">
          <input
            type="text"
            value={displayValue}
            readOnly
            placeholder="Click calendar to select date"
            className="w-full border-b-2 border-gray-200 focus:border-blue-500 outline-none px-0 py-2 text-sm text-gray-900 bg-transparent cursor-pointer"
            onClick={() => setIsOpen(!isOpen)}
          />
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="absolute right-0 top-1/2 -translate-y-1/2 hover:bg-gray-100 rounded p-1 transition-colors"
          >
            <Calendar className="h-4 w-4 text-blue-600" />
          </button>
        </div>

        {/* Custom Datepicker Overlay */}
        {isOpen && (
          <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
            <div
              className="absolute inset-0 bg-black/10 backdrop-blur-[1px]"
              onClick={() => setIsOpen(false)}
            />
            <div className="relative w-full max-w-[320px] bg-white rounded-xl shadow-2xl ring-1 ring-black/10 p-3">
              {view === "calendar" ? (
                <CalendarView
                  currentMonth={currentMonth}
                  selectedDate={selectedDate}
                  onMonthChange={setCurrentMonth}
                  onDateSelect={handleDateSelect}
                />
              ) : (
                <SlotsView
                  selectedDate={selectedDate || ""}
                  slots={slotsData?.data || []}
                  isLoading={slotsLoading}
                  selectedSlot={selectedDateTime}
                  onBack={() => setView("calendar")}
                  onSlotSelect={handleSlotSelect}
                />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
