"use client";

import * as React from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useOtpVerifyMutation } from "@/redux/apiSlices/authSlice";

const Page = () => {
  const [otp, setOtp] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [verify, { isLoading }] = useOtpVerifyMutation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get("email") || "";

  const onSubmit = async () => {
    if (!otp.trim()) {
      setError("Enter the OTP sent to your email.");
      return;
    }
    if (!emailParam) {
      setError("Missing email in URL.");
      return;
    }
    setError(null);
    try {
      const res = await verify({
        email: emailParam,
        oneTimeCode: Number(otp),
      }).unwrap();
      const token = (res as any)?.data;
      localStorage.setItem("forgetOtpMatchToken", token as string);
      router.push("/reset-password");
    } catch (e: any) {
      setError(e?.data?.message || "Invalid OTP.");
    }
  };

  return (
    <div className="rounded-2xl bg-white/10 backdrop-blur-md shadow-2xl ring-1 ring-white/30 p-6 sm:p-8">
      <h2 className="text-2xl font-semibold text-white text-center mb-6">
        Verify OTP
      </h2>
      <div className="space-y-2">
        <label className="text-xs text-white">Verification Code</label>
        <input
          type="text"
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          placeholder="Enter the 6-digit code"
          className="w-full rounded-full bg-white/90 px-4 py-3 text-sm outline-none ring-1 ring-white/40 placeholder:text-gray-400"
        />
      </div>
      <button
        type="button"
        onClick={onSubmit}
        disabled={isLoading}
        className="mt-5 w-full rounded-full bg-[#2941A1] cursor-pointer px-4 py-3 text-sm font-medium text-white shadow-md hover:bg-[#2941A1]/90 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? "Verifying..." : "Verify"}
      </button>
      {error && (
        <p className="mt-2 text-center text-xs text-red-200">{error}</p>
      )}
    </div>
  );
};

export default Page;
