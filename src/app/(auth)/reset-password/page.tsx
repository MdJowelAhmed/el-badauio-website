"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { useResetPasswordMutation } from "@/redux/apiSlices/authSlice";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import toast from "react-hot-toast";

const Page = () => {
  const [password, setPassword] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [show, setShow] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [reset, { isLoading }] = useResetPasswordMutation();
  const router = useRouter();

  const onSubmit = async () => {
    if (!password) {
      setError("Enter a new password.");
      return;
    }
    if (password !== confirm) {
      setError("Passwords do not match.");
      return;
    }
    const token = localStorage.getItem("forgetOtpMatchToken");
    if (!token) {
      setError("OTP not verified.");
      return;
    }
    setError(null);
    try {
      const res = await reset({
        newPassword: password,
        confirmPassword: confirm,
      }).unwrap();
      if (res?.success) {
        localStorage.removeItem("forgetOtpMatchToken");
        localStorage.removeItem("oneTimeToken");
        toast.success(res?.message || "Password reset successfully.");
        router.push("/login");
      } else {
        toast.error(res?.message || "Failed to reset password.");
      }
    } catch (e: any) {
      setError(e?.data?.message || "Failed to reset password.");
    }
  };

  return (
    <div className="rounded-2xl bg-white/10 backdrop-blur-md shadow-2xl ring-1 ring-white/30 p-6 sm:p-8">
      <h2 className="text-2xl font-semibold text-white text-center mb-6">
        Reset Password
      </h2>
      <div className="space-y-2">
        <label className="text-xs text-white">New Password</label>
        <div className="relative">
          <input
            type={show ? "text" : "password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter new password"
            className="w-full rounded-full bg-white/90 px-4 py-3 pr-10 text-sm outline-none ring-1 ring-white/40 placeholder:text-gray-400"
          />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/80 text-gray-600 hover:bg-white"
          >
            {show ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>
      <div className="mt-4 space-y-2">
        <label className="text-xs text-white">Confirm Password</label>
        <div className="relative">
          <input
            type={showConfirm ? "text" : "password"}
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            placeholder="Re-enter password"
            className="w-full rounded-full bg-white/90 px-4 py-3 pr-10 text-sm outline-none ring-1 ring-white/40 placeholder:text-gray-400"
          />
          <button
            type="button"
            onClick={() => setShowConfirm((v) => !v)}
            className="absolute right-2 top-1/2 -translate-y-1/2 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/80 text-gray-600 hover:bg-white"
          >
            {showConfirm ? <FaEyeSlash /> : <FaEye />}
          </button>
        </div>
      </div>
      <button
        type="button"
        onClick={onSubmit}
        disabled={isLoading}
        className="mt-5 w-full rounded-full bg-[#2941A1] cursor-pointer px-4 py-3 text-sm font-medium text-white shadow-md hover:bg-[#2941A1]/90 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? "Resetting..." : "Reset Password"}
      </button>
      {error && (
        <p className="mt-2 text-center text-xs text-red-200">{error}</p>
      )}
    </div>
  );
};

export default Page;
