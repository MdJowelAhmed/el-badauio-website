"use client";

import { useGetUserProfileQuery } from "@/redux/apiSlices/authSlice";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { useAppointmentProjectMutation } from "../../../../../../redux/apiSlices/projectSlice";
import toast from "react-hot-toast";

// Sub-components
import AppointmentHeader from "./appointment/AppointmentHeader";
import AppointmentInfo from "./appointment/AppointmentInfo";
import AppointmentFormFields, {
  AppointmentFormData,
} from "./appointment/AppointmentFormFields";
import DateTimePicker from "./appointment/DateTimePicker";

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const initialFormData: AppointmentFormData = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dateTime: "",
};

export default function AppointmentModal({
  isOpen,
  onClose,
}: AppointmentModalProps) {
  const [formData, setFormData] =
    useState<AppointmentFormData>(initialFormData);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const { data: userData } = useGetUserProfileQuery(undefined);
  const [appointmentProject, { isLoading: isBooking }] =
    useAppointmentProjectMutation();

  useEffect(() => {
    if (userData?.data) {
      setTimeout(() => {
        setFormData((prev) => {
          const user = userData.data;
          const newData = { ...prev };
          let hasChanges = false;

          const updateIfEmpty = (
            field: keyof AppointmentFormData,
            value: string
          ) => {
            if (!newData[field] && value) {
              newData[field] = value;
              hasChanges = true;
            }
          };

          if (user.name) {
            const parts = user.name.split(" ");
            updateIfEmpty("firstName", parts[0] || "");
            updateIfEmpty("lastName", parts.slice(1).join(" ") || "");
          }
          if (user.firstName) updateIfEmpty("firstName", user.firstName);
          if (user.lastName) updateIfEmpty("lastName", user.lastName);
          if (user.email) updateIfEmpty("email", user.email);

          const phone = user.phoneNumber || user.phone;
          if (phone) updateIfEmpty("phone", phone);

          return hasChanges ? newData : prev;
        });
      }, 0);
    }
  }, [userData]);

  const validateForm = (): string | null => {
    if (!formData.firstName.trim()) return "Please enter your first name";
    if (!formData.lastName.trim()) return "Please enter your last name";
    if (!formData.email.trim() || !formData.email.includes("@"))
      return "Please enter a valid email";
    if (!formData.phone.trim()) return "Please enter your phone number";
    if (!formData.dateTime || !selectedDate)
      return "Please select a date and time slot";
    return null;
  };

  const handleSubmit = async () => {
    const error = validateForm();
    if (error) {
      toast.error(error);
      return;
    }

    const payload = {
      firstName: formData.firstName,
      lastName: formData.lastName,
      email: formData.email,
      phone: formData.phone,
      date: selectedDate,
      startTime: formData.dateTime,
    };

    try {
      const res = await appointmentProject(payload).unwrap();
      if (res?.success) {
        toast.success(res?.message || "Appointment booked successfully!");
        setFormData(initialFormData);
        setSelectedDate(null);
        onClose();
      }
    } catch (error: any) {
      toast.error(
        error?.data?.message || error?.message || "Failed to book appointment"
      );
    }
  };

  const handleDateTimeChange = (dateTime: string) => {
    setFormData({ ...formData, dateTime });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-3xl rounded-3xl bg-white shadow-2xl">
        {/* Header */}
        <AppointmentHeader onClose={onClose} />

        {/* Content */}
        <div className="px-6 py-6 max-h-[600px] overflow-y-auto">
          {/* Info Section */}
          <AppointmentInfo />

          {/* Form */}
          <form className="space-y-6">
            {/* Form Fields */}
            <AppointmentFormFields data={formData} onChange={setFormData} />

            {/* Date & Time Picker */}
            <DateTimePicker
              selectedDateTime={formData.dateTime}
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
              onDateTimeChange={handleDateTimeChange}
            />
          </form>
        </div>

        {/* Footer Buttons */}
        <div className="flex items-center justify-center gap-4 px-6 py-6 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="px-8 py-2.5 rounded-lg border border-gray-300 hover:bg-gray-50 text-gray-700 font-medium transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isBooking}
            className="px-8 py-2.5 rounded-lg bg-[#4F46E5] hover:bg-[#4F46E5]/90 text-white font-medium transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isBooking && <Loader2 className="w-4 h-4 animate-spin" />}
            {isBooking ? "Booking..." : "Book Appointment"}
          </button>
        </div>
      </div>
    </div>
  );
}
