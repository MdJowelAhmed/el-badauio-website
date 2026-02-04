import { ChevronLeft, Loader2 } from "lucide-react";

interface Slot {
  start: string;
  end: string;
}

interface SlotsViewProps {
  selectedDate: string;
  slots: Slot[];
  isLoading: boolean;
  selectedSlot: string;
  onBack: () => void;
  onSlotSelect: (slotStart: string) => void;
}

export default function SlotsView({
  selectedDate,
  slots,
  isLoading,
  selectedSlot,
  onBack,
  onSlotSelect,
}: SlotsViewProps) {
  return (
    <div className="flex flex-col h-[300px]">
      <div className="flex items-center gap-2 mb-4 pb-2 border-b border-gray-100">
        <button
          type="button"
          onClick={onBack}
          className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft className="w-4 h-4 text-gray-600" />
        </button>
        <span className="text-sm font-semibold text-gray-900">
          Available Slots ({selectedDate})
        </span>
      </div>

      <div className="flex-1 overflow-y-auto min-h-0">
        {isLoading ? (
          <div className="flex flex-col items-center justify-center h-full gap-2 text-gray-500">
            <Loader2 className="w-6 h-6 animate-spin text-blue-600" />
            <span className="text-xs">Loading slots...</span>
          </div>
        ) : slots?.length > 0 ? (
          <div className="grid grid-cols-2 gap-2 pr-1">
            {slots.map((slot, idx) => {
              const startTime = new Date(slot.start);
              const timeStr = startTime.toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
                hour12: true,
              });

              const isSelectedSlot = selectedSlot === slot.start;

              // Check if selected date is today (in local timezone)
              const now = new Date();
              const todayStr = `${now.getFullYear()}-${String(
                now.getMonth() + 1
              ).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
              const isToday = selectedDate === todayStr;

              // Parse slot time to get hours and minutes
              const slotTime = new Date(slot.start);

              // Only disable if it's today AND the slot time has passed
              // We compare only the TIME portion since the date in slot.start
              // may not match the actual selectedDate
              let isPast = false;
              if (isToday) {
                const slotHours = slotTime.getHours();
                const slotMinutes = slotTime.getMinutes();
                const nowHours = now.getHours();
                const nowMinutes = now.getMinutes();

                // Compare hours first, then minutes
                isPast =
                  slotHours < nowHours ||
                  (slotHours === nowHours && slotMinutes < nowMinutes);
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isPast}
                  onClick={() => onSlotSelect(slot.start)}
                  className={`p-2 text-xs font-medium text-center rounded-lg border transition-all ${
                    isPast
                      ? "text-gray-300 bg-gray-50 border-gray-100 cursor-not-allowed"
                      : isSelectedSlot
                      ? "bg-blue-600 text-white border-blue-600"
                      : "text-gray-700 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 border-gray-100 hover:border-blue-200"
                  }`}
                >
                  {timeStr}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <span className="text-xs">No slots available</span>
          </div>
        )}
      </div>
    </div>
  );
}
