"use client";

import * as React from "react";
import { useGetUserProfileQuery } from "@/redux/apiSlices/authSlice";
import { useEffect } from "react";

const checklist = [
  "Estimation gratuit, calculé automatiquement et sans engagement.",
  "You can later validate the estimation with a ENR SERVICES.",
  'By clicking on "See my estimation," you agree to our terms and conditions and data protection policy.',
  "Your personal data is protected; we never share it with third parties.",
];

type Props = {
  firstName: string;
  setFirstName: (v: string) => void;
  lastName: string;
  setLastName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  postalCode: string;
  setPostalCode: (v: string) => void;
  phone: string;
  setPhone: (v: string) => void;
  agree: boolean;
  setAgree: (v: boolean) => void;
};

const Step5Ready: React.FC<Props> = ({
  firstName,
  setFirstName,
  lastName,
  setLastName,
  email,
  setEmail,
  postalCode,
  setPostalCode,
  phone,
  setPhone,
  agree,
  setAgree,
}) => {
  const { data: getUserProfile } = useGetUserProfileQuery(undefined);

  useEffect(() => {
    const userDetails = getUserProfile?.data;
    if (userDetails) {
      if (userDetails.firstName) setFirstName(String(userDetails.firstName));
      if (userDetails.lastName) setLastName(String(userDetails.lastName));
      if (userDetails.email) setEmail(String(userDetails.email));
      if (userDetails.postalCode) setPostalCode(String(userDetails.postalCode));
      if (userDetails.phone) setPhone(String(userDetails.phone));
    }
  }, [
    getUserProfile,
    setFirstName,
    setLastName,
    setEmail,
    setPostalCode,
    setPhone,
  ]);

  return (
    <div>
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900">
          Your estimation is ready!
        </h2>
        <p className="mt-2 text-xs sm:text-sm text-gray-600">
          To complete and view your estimations, please fill in the information
          below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#EFF9FF] rounded-2xl py-20 p-6 ring-1 ring-black/5">
        <div className="space-y-6 md:pr-6">
          {checklist.map((item) => (
            <label key={item} className="flex items-start gap-3">
              <input
                type="checkbox"
                defaultChecked
                className="mt-0.5 h-4 w-4 rounded border border-blue-500 accent-blue-600"
              />
              <span className="text-sm text-gray-700">{item}</span>
            </label>
          ))}
        </div>

        <div className="md:border-l md:border-black/10 md:pl-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white border rounded-md px-3 py-2">
              <label className="text-[11px] text-gray-600">First Name*</label>
              <input
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="mt-1 w-full outline-none text-sm"
                placeholder="Ali"
              />
            </div>
            <div className="bg-white border rounded-md px-3 py-2">
              <label className="text-[11px] text-gray-600">Last Name*</label>
              <input
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                className="mt-1 w-full outline-none text-sm"
                placeholder="Tufan"
              />
            </div>
          </div>
          <div className="mt-3 bg-white border rounded-md px-3 py-2">
            <label className="text-[11px] text-gray-600">Email*</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full outline-none text-sm"
              placeholder="example@gmail.com"
            />
          </div>
          <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-white border rounded-md px-3 py-2">
              <label className="text-[11px] text-gray-600">Postal code</label>
              <input
                value={postalCode}
                onChange={(e) => setPostalCode(e.target.value)}
                className="mt-1 w-full outline-none text-sm"
                placeholder="75001"
              />
            </div>
            <div className="bg-white border rounded-md px-3 py-2">
              <label className="text-[11px] text-gray-600">Phone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1 w-full outline-none text-sm"
                placeholder="+33 06 12 34 56 78"
              />
            </div>
          </div>
          <div className="mt-3 flex items-start gap-2 text-xs text-gray-700">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="mt-0.5 h-4 w-4 text-blue-600"
            />
            <span>
              By continuing, you agree to Enr Services data
              <a href="#" className="text-blue-700 underline ml-1">
                protection policy
              </a>
              .
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Step5Ready;
