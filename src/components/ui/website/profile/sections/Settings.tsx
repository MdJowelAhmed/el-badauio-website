"use client";

import { useRef, useState } from "react";
import { useChangePasswordMutation } from "@/redux/apiSlices/authSlice";
import { toast } from "react-hot-toast";
import { Eye, EyeOff } from "lucide-react";

export default function Settings() {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const currentPassword = String(data.get("currentPassword") || "");
    const newPassword = String(data.get("newPassword") || "");
    const confirmPassword = String(data.get("confirmPassword") || "");

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast.error("Please fill all fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }
    try {
      const res = await changePassword({
        currentPassword,
        newPassword,
        confirmPassword,
      }).unwrap();
      if (res?.success) {
        toast.success(res?.message || "Password changed successfully.");
        formRef.current?.reset();
      } else {
        toast.error(res?.message || "Failed to change password.");
      }
    } catch (err: any) {
      const msg = err?.data?.message || "Failed to change password.";
      toast.error(msg);
    }
  };

  const baseInput =
    "w-full bg-transparent border-b border-yellow-300 py-2 outline-none focus:border-yellow-400";
  const labelText = "text-xs text-gray-500 mb-2";

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-800 mb-6">Settings</h1>

      <div className="rounded-2xl border border-gray-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-gray-800">Change Password</h2>
        <p className="text-xs text-gray-500 mt-1">
          Update your account password
        </p>

        <form
          ref={formRef}
          onSubmit={onSubmit}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6"
        >
          <div>
            <p className={labelText}>Current Password</p>
            <div className="relative">
              <input
                name="currentPassword"
                className={baseInput}
                placeholder="Enter current password"
                type={showCurrent ? "text" : "password"}
              />
              <button
                type="button"
                onClick={() => setShowCurrent((v) => !v)}
                className="absolute right-0 top-1 text-gray-500"
              >
                {showCurrent ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <p className={labelText}>New Password</p>
            <div className="relative">
              <input
                name="newPassword"
                className={baseInput}
                placeholder="Enter new password"
                type={showNew ? "text" : "password"}
              />
              <button
                type="button"
                onClick={() => setShowNew((v) => !v)}
                className="absolute right-0 top-1 text-gray-500"
              >
                {showNew ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div>
            <p className={labelText}>Confirm New Password</p>
            <div className="relative">
              <input
                name="confirmPassword"
                className={baseInput}
                placeholder="Confirm new password"
                type={showConfirm ? "text" : "password"}
              />
              <button
                type="button"
                onClick={() => setShowConfirm((v) => !v)}
                className="absolute right-0 top-1 text-gray-500"
              >
                {showConfirm ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>

          <div className="md:col-span-2 flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-3 bg-[#F22542] text-white rounded-lg font-medium hover:shadow-lg transition-shadow disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isLoading ? "Changing..." : "Change Password"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
