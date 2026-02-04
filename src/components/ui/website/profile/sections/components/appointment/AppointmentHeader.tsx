import { X } from "lucide-react";

interface AppointmentHeaderProps {
  onClose: () => void;
}

export default function AppointmentHeader({ onClose }: AppointmentHeaderProps) {
  return (
    <div className="flex items-center justify-between px-6 py-6 border-b border-gray-100">
      <div className="flex flex-col items-center w-full">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-12 h-12 bg-linear-to-br from-orange-500 via-red-500 to-blue-500 rounded-full flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              className="w-8 h-8 text-white"
              fill="currentColor"
            >
              <path d="M12 2C10.9 2 10 2.9 10 4C10 4.4 10.1 4.7 10.3 5L9 7.4C8.7 7.3 8.4 7.2 8 7.2C6.9 7.2 6 8.1 6 9.2C6 9.6 6.1 9.9 6.3 10.2L4 13.8C3.7 13.7 3.4 13.6 3 13.6C1.9 13.6 1 14.5 1 15.6C1 16.7 1.9 17.6 3 17.6C4.1 17.6 5 16.7 5 15.6C5 15.2 4.9 14.9 4.7 14.6L7 11C7.3 11.1 7.6 11.2 8 11.2C9.1 11.2 10 10.3 10 9.2C10 8.8 9.9 8.5 9.7 8.2L11 5.8C11.3 5.9 11.6 6 12 6C13.1 6 14 5.1 14 4C14 2.9 13.1 2 12 2M16 7C14.9 7 14 7.9 14 9C14 10.1 14.9 11 16 11C17.1 11 18 10.1 18 9C18 7.9 17.1 7 16 7M21 13C19.9 13 19 13.9 19 15C19 16.1 19.9 17 21 17C22.1 17 23 16.1 23 15C23 13.9 22.1 13 21 13Z" />
            </svg>
          </div>
        </div>
        <h3 className="text-lg font-semibold text-gray-900">Enr Services</h3>
      </div>
      <button
        type="button"
        className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100"
        onClick={onClose}
        aria-label="Close"
      >
        <X className="h-5 w-5 text-gray-700" />
      </button>
    </div>
  );
}
