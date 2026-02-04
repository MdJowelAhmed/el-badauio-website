"use client";

import * as React from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import Logo from "@/assets/auth/loginLogo.png";
import { isValidEmail } from "@/utils";
import { useForgetPasswordMutation } from "@/redux/apiSlices/authSlice";
import toast from "react-hot-toast";

const Page = () => {
  const [email, setEmail] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [forgetPassword, { isLoading }] = useForgetPasswordMutation();
  const router = useRouter();

  const onSubmit = async () => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setError("Enter a valid email address.");
      return;
    }
    setError(null);
    try {
      const res = await forgetPassword({ email: trimmedEmail }).unwrap();
      const token = (res as any)?.oneTimeToken || (res as any)?.token;
      if (token) localStorage.setItem("oneTimeToken", token as string);
      toast.success(res?.message || "Verification code sent successfully.");
      router.push(
        `/verify-otp-forget?email=${encodeURIComponent(trimmedEmail)}`
      );
    } catch (e: any) {
      setError(e?.data?.message || "Failed to send verification code.");
    }
  };

  return (
    <div className="rounded-2xl bg-white/10 backdrop-blur-md shadow-2xl ring-1 ring-white/30 p-6 sm:p-8">
      <div className="mb-6 text-center">
        <div className="mb-3 flex justify-center">
          <Image
            width={98989797}
            height={98989797}
            src={Logo}
            alt="Enr Services"
            className="h-auto w-[130px]"
            priority
          />
        </div>
        <h2 className="text-2xl font-semibold text-white">Forgot Password</h2>
        <p className="mt-2 text-xs text-white/80">
          Enter your email to receive a verification code.
        </p>
      </div>

      <div className="space-y-2">
        <label className="text-xs text-white">Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="w-full rounded-full bg-white/90 px-4 py-3 text-sm outline-none ring-1 ring-white/40 placeholder:text-gray-400"
        />
      </div>

      <button
        type="button"
        onClick={onSubmit}
        disabled={isLoading}
        className="mt-5 w-full rounded-full bg-[#2941A1] cursor-pointer px-4 py-3 text-sm font-medium text-white shadow-md hover:bg-[#2941A1]/90 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isLoading ? "Sending..." : "Send verification code"}
      </button>

      {error && (
        <p className="mt-2 text-center text-xs text-red-200">{error}</p>
      )}
    </div>
  );
};

export default Page;
